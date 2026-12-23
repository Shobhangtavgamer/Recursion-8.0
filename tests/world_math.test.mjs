import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  WORLD_BOUNDS,
  SPAWN_POINT,
  KINGDOM_DEFS,
  getTerrainHeight,
  getBridgeHeight,
  getWalkableHeight,
  getTerrainNormal,
  isPositionWalkable,
  clampToWorldBounds,
  getColliders,
  resolveHorizontalCollision,
  findNearestKingdom,
  createDiscoveryTracker,
} from '../explorer/src/terrain_math.js';

const EXPECTED_OFFICIAL_TRACKS = [
  'AGENTIC AI & AUTOMATION',
  'SMART MUMBAI – URBAN & CLIMATE',
  'FINTECH & DIGITAL PAYMENTS',
  'HEALTHTECH',
  'OPEN INNOVATION',
];

const FORBIDDEN_GOLD_HEX = new Set([
  '#C8A45D',
  '#C9A45C',
  '#E3C580',
  '#D6B26B',
  '#9E7D3E',
  '#D4AF37',
  '#FFD700',
  '#B8860B',
]);

function parseHexRgb(hex) {
  const clean = hex.replace('#', '');
  return {
    r: Number.parseInt(clean.slice(0, 2), 16),
    g: Number.parseInt(clean.slice(2, 4), 16),
    b: Number.parseInt(clean.slice(4, 6), 16),
  };
}

function isGoldOrBronzeShade(hex) {
  const upper = hex.toUpperCase();
  if (FORBIDDEN_GOLD_HEX.has(upper)) return true;
  const { r, g, b } = parseHexRgb(upper);
  // Warm yellow-gold / bronze band: high red, medium-high green, low blue
  return r > 170 && g > 125 && g < r * 0.93 && b < g * 0.68;
}

/**
 * Verifies continuous 1.5m-step foot walkability from `start` to `goal`
 * within a bounded road/bridge corridor around the polyline `waypoints`.
 * First checks the direct polyline; if a curved road spline or bridge span
 * shifts laterally by a few meters, searches a 1.5m grid inside the corridor
 * (+/- maxLateral meters from the polyline) ensuring every step is walkable,
 * unblocked by colliders, above water, and free of sheer vertical cliffs.
 */
function verifyWalkableCorridorPath(waypoints, maxLateral = 24, stepSize = 2.0) {
  // Helper: distance from point (px, pz) to polyline segments
  function distanceToPolyline(px, pz) {
    let best = Infinity;
    for (let i = 0; i < waypoints.length - 1; i++) {
      const a = waypoints[i];
      const b = waypoints[i + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const lenSq = dx * dx + dz * dz;
      const t = lenSq > 0 ? Math.max(0, Math.min(1, ((px - a.x) * dx + (pz - a.z) * dz) / lenSq)) : 0;
      const projX = a.x + t * dx;
      const projZ = a.z + t * dz;
      const d = Math.hypot(px - projX, pz - projZ);
      if (d < best) best = d;
    }
    return best;
  }

  function isStepValid(x, z) {
    if (!isPositionWalkable(x, z)) return false;
    const wh = getWalkableHeight(x, z);
    if (!Number.isFinite(wh) || wh < WORLD_BOUNDS.waterLevel - 0.35) return false;
    const col = resolveHorizontalCollision(x, z, x, z, 0.8);
    return col.collided === false;
  }

  // Fast check: exact polyline walk at 1.5m resolution
  let exactPolylineClear = true;
  let prevH = getWalkableHeight(waypoints[0].x, waypoints[0].z);
  for (let i = 0; i < waypoints.length - 1 && exactPolylineClear; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    const segLen = Math.hypot(b.x - a.x, b.z - a.z);
    const steps = Math.max(1, Math.ceil(segLen / 1.5));
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const x = a.x + (b.x - a.x) * t;
      const z = a.z + (b.z - a.z) * t;
      if (!isStepValid(x, z)) {
        exactPolylineClear = false;
        break;
      }
      const h = getWalkableHeight(x, z);
      if (Math.abs(h - prevH) > 4.5) {
        exactPolylineClear = false;
        break;
      }
      prevH = h;
    }
  }
  if (exactPolylineClear) {
    return { reachable: true, mode: 'direct-segment' };
  }

  // Road/bridge spline corridor BFS on `stepSize` grid
  const start = waypoints[0];
  const goal = waypoints[waypoints.length - 1];
  const keyOf = (gx, gz) => `${gx},${gz}`;
  const toWorld = (gx, gz) => ({
    x: start.x + gx * stepSize,
    z: start.z + gz * stepSize,
  });

  const goalGx = Math.round((goal.x - start.x) / stepSize);
  const goalGz = Math.round((goal.z - start.z) / stepSize);

  const visited = new Set([keyOf(0, 0)]);
  const queue = [{ gx: 0, gz: 0, h: getWalkableHeight(start.x, start.z) }];
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ];

  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    if (Math.hypot(curr.gx - goalGx, curr.gz - goalGz) <= 1.5) {
      return { reachable: true, mode: 'road-corridor' };
    }

    for (const [dx, dz] of dirs) {
      const nx = curr.gx + dx;
      const nz = curr.gz + dz;
      const k = keyOf(nx, nz);
      if (visited.has(k)) continue;

      const wp = toWorld(nx, nz);
      if (distanceToPolyline(wp.x, wp.z) > maxLateral) continue;
      if (!isStepValid(wp.x, wp.z)) continue;

      const nh = getWalkableHeight(wp.x, wp.z);
      if (Math.abs(nh - curr.h) > 4.5) continue;

      visited.add(k);
      queue.push({ gx: nx, gz: nz, h: nh });
    }
  }

  return { reachable: false, mode: 'blocked' };
}

describe('Recursion 8.0 — Five Kingdoms World Math & Terrain Invariants', () => {
  it('exposes finite WORLD_BOUNDS and a walkable, unblocked SPAWN_POINT', () => {
    assert.equal(WORLD_BOUNDS.minX, -240);
    assert.equal(WORLD_BOUNDS.maxX, 240);
    assert.equal(WORLD_BOUNDS.minZ, -240);
    assert.equal(WORLD_BOUNDS.maxZ, 240);
    assert.ok(Number.isFinite(WORLD_BOUNDS.waterLevel), 'waterLevel must be finite');

    assert.ok(Number.isFinite(SPAWN_POINT.x), 'SPAWN_POINT.x must be finite');
    assert.ok(Number.isFinite(SPAWN_POINT.z), 'SPAWN_POINT.z must be finite');
    assert.ok(Number.isFinite(SPAWN_POINT.yaw), 'SPAWN_POINT.yaw must be finite');

    assert.equal(
      isPositionWalkable(SPAWN_POINT.x, SPAWN_POINT.z),
      true,
      'SPAWN_POINT must be walkable'
    );
    const spawnHeight = getWalkableHeight(SPAWN_POINT.x, SPAWN_POINT.z);
    assert.ok(
      Number.isFinite(spawnHeight) && spawnHeight > WORLD_BOUNDS.waterLevel,
      `SPAWN_POINT walkable height (${spawnHeight}) must exceed waterLevel (${WORLD_BOUNDS.waterLevel})`
    );
  });

  it('returns finite heights across a 40x40 grid [-240, 240] and clamps out-of-bounds coordinates', () => {
    const gridN = 40;
    const span = WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX;

    for (let ix = 0; ix < gridN; ix++) {
      const x = WORLD_BOUNDS.minX + (span * ix) / (gridN - 1);
      for (let iz = 0; iz < gridN; iz++) {
        const z = WORLD_BOUNDS.minZ + (span * iz) / (gridN - 1);
        const th = getTerrainHeight(x, z);
        const wh = getWalkableHeight(x, z);
        const bh = getBridgeHeight(x, z);

        assert.ok(Number.isFinite(th), `getTerrainHeight(${x}, ${z}) must be finite`);
        assert.ok(Number.isFinite(wh), `getWalkableHeight(${x}, ${z}) must be finite`);
        assert.ok(
          wh >= th - 1e-6,
          `getWalkableHeight(${x}, ${z})=${wh} must be >= terrain height ${th}`
        );

        if (bh !== null) {
          assert.ok(Number.isFinite(bh), `getBridgeHeight(${x}, ${z}) must be finite when non-null`);
          assert.ok(
            wh >= bh - 1e-6,
            `getWalkableHeight(${x}, ${z})=${wh} must include bridge deck ${bh}`
          );
        }
      }
    }

    // Verify unit surface normals at representative points
    for (const [nx, nz] of [
      [0, 0],
      [SPAWN_POINT.x, SPAWN_POINT.z],
      [-120, 80],
      [95, -35],
    ]) {
      const normal = getTerrainNormal(nx, nz);
      assert.ok(
        Number.isFinite(normal.x) && Number.isFinite(normal.y) && Number.isFinite(normal.z),
        'getTerrainNormal components must be finite'
      );
      const len = Math.hypot(normal.x, normal.y, normal.z);
      assert.ok(Math.abs(len - 1) < 1e-3, `Terrain normal must be unit length, got ${len}`);
      assert.ok(normal.y > 0, 'Terrain normal must point upward (y > 0)');
    }

    // Verify out-of-bounds clamping via clampToWorldBounds
    const clampedDefault = clampToWorldBounds(-999, 888);
    assert.equal(clampedDefault.x, WORLD_BOUNDS.minX + 8);
    assert.equal(clampedDefault.z, WORLD_BOUNDS.maxZ - 8);
    assert.ok(Number.isFinite(getTerrainHeight(clampedDefault.x, clampedDefault.z)));
    assert.ok(Number.isFinite(getWalkableHeight(clampedDefault.x, clampedDefault.z)));

    const clampedCustom = clampToWorldBounds(500, -500, 15);
    assert.equal(clampedCustom.x, WORLD_BOUNDS.maxX - 15);
    assert.equal(clampedCustom.z, WORLD_BOUNDS.minZ + 15);

    const inside = clampToWorldBounds(18, -42, 8);
    assert.equal(inside.x, 18);
    assert.equal(inside.z, -42);

    assert.equal(
      isPositionWalkable(WORLD_BOUNDS.maxX + 50, 0),
      false,
      'Out-of-bounds positions must not be walkable'
    );
  });

  it('defines all 5 Official Recursion 8.0 Kingdoms with distinct non-gold colors and walkable landmarks', () => {
    assert.ok(Array.isArray(KINGDOM_DEFS), 'KINGDOM_DEFS must be an array');
    assert.equal(KINGDOM_DEFS.length, 5, 'Must define exactly 5 kingdoms');

    const actualTracks = KINGDOM_DEFS.map((k) => k.trackLabel);
    assert.deepEqual(
      [...actualTracks].sort(),
      [...EXPECTED_OFFICIAL_TRACKS].sort(),
      `Track labels must match official Recursion 8.0 tracks verbatim. Got: ${JSON.stringify(actualTracks)}`
    );

    const primaryColors = new Set();
    const ids = new Set();

    for (const kingdom of KINGDOM_DEFS) {
      assert.ok(kingdom.id && typeof kingdom.id === 'string', 'Kingdom must have string id');
      assert.ok(!ids.has(kingdom.id), `Duplicate kingdom id: ${kingdom.id}`);
      ids.add(kingdom.id);

      assert.ok(kingdom.kingdomTitle && kingdom.kingdomTitle.length > 3, 'Missing kingdomTitle');
      assert.ok(kingdom.relicTitle && kingdom.relicTitle.length > 2, 'Missing relicTitle');
      assert.ok(kingdom.description && kingdom.description.length > 10, 'Missing description');
      assert.ok(Array.isArray(kingdom.themes) && kingdom.themes.length > 0, 'Missing themes[]');
      assert.ok(Array.isArray(kingdom.stack) && kingdom.stack.length > 0, 'Missing stack[]');

      for (const colorKey of ['colorPrimary', 'colorSecondary', 'colorDeep']) {
        const hex = kingdom[colorKey];
        assert.match(hex, /^#[0-9A-Fa-f]{6}$/, `${kingdom.id}.${colorKey} must be #RRGGBB hex`);
        assert.equal(
          isGoldOrBronzeShade(hex),
          false,
          `${kingdom.id}.${colorKey} (${hex}) violates the NO-GOLD / NO-BRONZE palette rule`
        );
      }
      primaryColors.add(kingdom.colorPrimary.toUpperCase());

      for (const landmarkKey of ['center', 'gatePosition', 'relicPosition']) {
        const pt = kingdom[landmarkKey];
        assert.ok(
          pt && Number.isFinite(pt.x) && Number.isFinite(pt.z),
          `${kingdom.id}.${landmarkKey} must have finite {x, z}`
        );
        assert.equal(
          isPositionWalkable(pt.x, pt.z),
          true,
          `${kingdom.id}.${landmarkKey} (${pt.x}, ${pt.z}) must be walkable`
        );
      }
    }

    assert.equal(
      primaryColors.size,
      5,
      'All 5 kingdoms must have distinct primary hex colors'
    );
  });

  it('keeps SPAWN_POINT, gates, centers, relics unblocked and ensures continuous walkable roads/bridges to all 5 gates', () => {
    const spawnCol = resolveHorizontalCollision(SPAWN_POINT.x, SPAWN_POINT.z);
    assert.equal(spawnCol.collided, false, 'SPAWN_POINT must not be blocked by any collider');

    const centralHub = { x: 0, z: 8 };

    for (const kingdom of KINGDOM_DEFS) {
      for (const landmarkKey of ['gatePosition', 'center', 'relicPosition']) {
        const pt = kingdom[landmarkKey];
        const col = resolveHorizontalCollision(pt.x, pt.z);
        assert.equal(
          col.collided,
          false,
          `${kingdom.id}.${landmarkKey} (${pt.x}, ${pt.z}) is blocked by a collider`
        );
      }

      // Check walkability from SPAWN_POINT to Kingdom gate (via royal road segments or direct)
      const royalRoadWalk = verifyWalkableCorridorPath([
        { x: SPAWN_POINT.x, z: SPAWN_POINT.z },
        centralHub,
        kingdom.gatePosition,
      ]);
      const directWalk = royalRoadWalk.reachable
        ? royalRoadWalk
        : verifyWalkableCorridorPath([
            { x: SPAWN_POINT.x, z: SPAWN_POINT.z },
            kingdom.gatePosition,
          ]);

      assert.equal(
        directWalk.reachable,
        true,
        `Road/bridge walk from SPAWN_POINT to ${kingdom.id} gate (${kingdom.gatePosition.x}, ${kingdom.gatePosition.z}) is blocked or crosses unbridged deep water`
      );

      // Also verify gate -> relicPosition within the kingdom plaza is reachable on foot
      const plazaWalk = verifyWalkableCorridorPath(
        [kingdom.gatePosition, kingdom.center, kingdom.relicPosition],
        28,
        1.5
      );
      assert.equal(
        plazaWalk.reachable,
        true,
        `Kingdom interior path from gate to relic in ${kingdom.id} is not walkable`
      );
    }
  });

  it('pushes out points placed inside solid wall/tower colliders via resolveHorizontalCollision', () => {
    const colliders = getColliders();
    assert.ok(Array.isArray(colliders) && colliders.length >= 5, 'Expected solid world colliders');

    let testedCount = 0;
    for (const col of colliders.slice(0, 10)) {
      assert.ok(
        col.type === 'box' || col.type === 'cylinder',
        `Invalid collider type: ${col.type}`
      );
      assert.ok(Number.isFinite(col.x) && Number.isFinite(col.z), 'Collider center must be finite');

      // Place a probe slightly offset from collider center with a safe external previous position
      const prevX = col.x + (col.type === 'cylinder' ? col.radius + 5 : col.halfX + 5);
      const prevZ = col.z;
      const probeX = col.x + 0.05;
      const probeZ = col.z + 0.02;

      const resolved = resolveHorizontalCollision(probeX, probeZ, prevX, prevZ, 0.8);
      assert.equal(
        resolved.collided,
        true,
        `Collider ${col.id || testedCount} (${col.type}) must detect interior collision`
      );
      assert.ok(
        Number.isFinite(resolved.x) && Number.isFinite(resolved.z),
        'Resolved collision coordinates must be finite'
      );

      const displacement = Math.hypot(resolved.x - probeX, resolved.z - probeZ);
      assert.ok(
        displacement > 0.25,
        `Collider ${col.id || testedCount} must deflect interior point outward (got displacement=${displacement})`
      );

      if (col.type === 'cylinder') {
        const distFromCenter = Math.hypot(resolved.x - col.x, resolved.z - col.z);
        assert.ok(
          distFromCenter >= col.radius + 0.8 - 1e-3,
          `Cylinder push-out (${distFromCenter}) must clear radius + playerRadius (${col.radius + 0.8})`
        );
      } else if (col.type === 'box') {
        const clearX = Math.abs(resolved.x - col.x) >= col.halfX + 0.8 - 1e-3;
        const clearZ = Math.abs(resolved.z - col.z) >= col.halfZ + 0.8 - 1e-3;
        assert.ok(
          clearX || clearZ,
          `Box push-out must clear half-extents + playerRadius on at least one axis`
        );
      }

      testedCount++;
    }

    assert.ok(testedCount > 0, 'Must test at least one solid collider');
  });

  it('identifies each of the 5 kingdoms at its gate via findNearestKingdom and tracks discoveries 0..5 without duplicates', () => {
    const spawnNearest = findNearestKingdom(SPAWN_POINT.x, SPAWN_POINT.z);
    assert.ok(spawnNearest && spawnNearest.kingdom, 'findNearestKingdom must return a kingdom');
    assert.equal(spawnNearest.inGateZone, false, 'SPAWN_POINT must not be inside any gate zone');

    for (const kingdom of KINGDOM_DEFS) {
      const atGate = findNearestKingdom(kingdom.gatePosition.x, kingdom.gatePosition.z);
      assert.equal(
        atGate.kingdom.id,
        kingdom.id,
        `At ${kingdom.id} gate, nearest kingdom was ${atGate.kingdom.id}`
      );
      assert.ok(atGate.distanceToGate < 1e-4, 'Distance at exact gatePosition must be ~0');
      assert.equal(atGate.inGateZone, true, `inGateZone must be true at ${kingdom.id} gate`);

      const atCenter = findNearestKingdom(kingdom.center.x, kingdom.center.z);
      assert.equal(atCenter.kingdom.id, kingdom.id);
      assert.equal(atCenter.inTerritory, true, `inTerritory must be true at ${kingdom.id} center`);
    }

    // Discovery tracker lifecycle: 0..5 + deduplication + initialIds seeding
    const tracker = createDiscoveryTracker();
    assert.equal(tracker.total, 5);
    assert.equal(tracker.count(), 0);
    assert.deepEqual(tracker.list(), []);

    let expectedCount = 0;
    for (const kingdom of KINGDOM_DEFS) {
      assert.equal(tracker.has(kingdom.id), false);
      const firstAdd = tracker.discover(kingdom.id);
      assert.equal(firstAdd, true, `First discovery of ${kingdom.id} must return true`);
      expectedCount++;
      assert.equal(tracker.count(), expectedCount);
      assert.equal(tracker.has(kingdom.id), true);

      // Duplicate discovery must return false and not increment count
      const duplicateAdd = tracker.discover(kingdom.id);
      assert.equal(duplicateAdd, false, `Duplicate discovery of ${kingdom.id} must return false`);
      assert.equal(tracker.count(), expectedCount);
    }

    assert.equal(tracker.count(), 5);
    assert.equal(tracker.list().length, 5);
    assert.deepEqual(
      [...tracker.list()].sort(),
      KINGDOM_DEFS.map((k) => k.id).sort()
    );

    // Pre-seeded tracker deduplication check
    const k0 = KINGDOM_DEFS[0].id;
    const k1 = KINGDOM_DEFS[1].id;
    const seeded = createDiscoveryTracker([k0, k0, k1]);
    assert.equal(seeded.count(), 2);
    assert.equal(seeded.has(k0), true);
    assert.equal(seeded.has(k1), true);
    assert.equal(seeded.discover(k0), false);
  });
});
