import * as THREE from 'three';
import {
  WORLD_BOUNDS,
  SPAWN_POINT,
  KINGDOM_DEFS,
  BRIDGE_SPANS,
  getTerrainHeight,
  getBridgeHeight,
  getWalkableHeight,
  getTerrainNormal,
  getRoadInfluence,
  getRiverDistance,
  resolveHorizontalCollision,
  findNearestKingdom,
} from './terrain_math.js';
import { createEnvironment } from './environment.js';
import { createKingdoms } from './kingdoms.js';

function makeSeededRandom(seed = 8808) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildTerrainMesh() {
  const size = WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX; // 480
  const segments = 208;
  const geo = new THREE.PlaneGeometry(size, size, segments, segments);
  geo.rotateX(-Math.PI / 2);

  const posAttr = geo.getAttribute('position');
  const count = posAttr.count;
  const colors = new Float32Array(count * 3);

  // Dark-fantasy cool-spectrum biome colors (ZERO gold, ZERO grey monochrome)
  const colAbyss = new THREE.Color('#040B1B');
  const colShore = new THREE.Color('#0B2A3D');
  const colValleyEmerald = new THREE.Color('#0D383D');
  const colCoastalLush = new THREE.Color('#104B44');
  const colRoadStone = new THREE.Color('#162447');
  const colRoadTrim = new THREE.Color('#213663');
  const colRockNavy = new THREE.Color('#0B152C');
  const colHighSlate = new THREE.Color('#20355B');
  const colSnowIce = new THREE.Color('#D4EAFF');
  const tmpColor = new THREE.Color();
  const kTint = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const y = getTerrainHeight(x, z);
    posAttr.setY(i, y);

    const norm = getTerrainNormal(x, z);
    const roadInf = getRoadInfluence(x, z);

    if (y < WORLD_BOUNDS.waterLevel + 0.15) {
      const depthT = Math.min(1, Math.max(0, (WORLD_BOUNDS.waterLevel - y) / 3.2));
      tmpColor.copy(colShore).lerp(colAbyss, depthT);
    } else if (y > 26.5) {
      const snowT = Math.min(1, Math.max(0, (y - 26.5) / 11.0));
      tmpColor.copy(colHighSlate).lerp(colSnowIce, snowT);
    } else if (y > 16.5) {
      const highT = Math.min(1, Math.max(0, (y - 16.5) / 10.0));
      tmpColor.copy(colRockNavy).lerp(colHighSlate, highT);
    } else {
      const eastFactor = Math.min(1, Math.max(0, (x - 45) / 110));
      tmpColor.copy(colValleyEmerald).lerp(colCoastalLush, eastFactor);

      // Steep cliff faces shift to deep midnight navy basalt
      const steepness = Math.min(1, Math.max(0, (0.9 - norm.y) * 4.2));
      tmpColor.lerp(colRockNavy, steepness);
    }

    // Subtle regional kingdom biome tinting near each plateau
    for (let kIdx = 0; kIdx < KINGDOM_DEFS.length; kIdx++) {
      const k = KINGDOM_DEFS[kIdx];
      const d = Math.hypot(x - k.center.x, z - k.center.z);
      if (d < 46) {
        const w = (1 - d / 46) * 0.28;
        kTint.set(k.colorDeep);
        tmpColor.lerp(kTint, w);
        if (d < k.plateauRadius) {
          tmpColor.lerp(colRoadStone, (1 - d / k.plateauRadius) * 0.52);
        }
      }
    }

    // Paved royal indigo stonework along roads (skip submerged riverbeds)
    if (roadInf > 0.1 && y > WORLD_BOUNDS.waterLevel + 0.3) {
      const pavedT = Math.min(1, roadInf * 1.15);
      const trim = roadInf > 0.22 && roadInf < 0.45 ? 0.35 : 0;
      tmpColor.lerp(colRoadStone, pavedT);
      if (trim > 0) tmpColor.lerp(colRoadTrim, trim);
    }

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.08,
    flatShading: false,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'MainlandTerrain';
  mesh.receiveShadow = true;
  return mesh;
}

function buildArchedBridges(root) {
  const bridgeGroup = new THREE.Group();
  bridgeGroup.name = 'RoyalArchedBridges';
  root.add(bridgeGroup);

  const matDeck = new THREE.MeshStandardMaterial({
    color: '#17264A',
    roughness: 0.72,
    metalness: 0.2,
  });
  const matStone = new THREE.MeshStandardMaterial({
    color: '#0C1730',
    roughness: 0.8,
    metalness: 0.16,
  });
  const geoBox = new THREE.BoxGeometry(1, 1, 1);
  const geoCrystal = new THREE.OctahedronGeometry(0.55, 0);

  for (let i = 0; i < BRIDGE_SPANS.length; i++) {
    const b = BRIDGE_SPANS[i];
    const vx = b.bx - b.ax;
    const vz = b.bz - b.az;
    const len = Math.hypot(vx, vz);
    const ux = vx / len;
    const uz = vz / len;
    const px = -uz;
    const pz = ux;
    const yaw = Math.atan2(ux, uz);

    const accentMat = new THREE.MeshStandardMaterial({
      color: b.accentHex,
      emissive: b.accentHex,
      emissiveIntensity: 1.3,
      roughness: 0.25,
    });

    const segments = 14;
    const segLen = len / segments;

    for (let s = 0; s < segments; s++) {
      const t0 = s / segments;
      const t1 = (s + 1) / segments;
      const tm = (t0 + t1) * 0.5;

      const x0 = b.ax + vx * t0;
      const z0 = b.az + vz * t0;
      const x1 = b.ax + vx * t1;
      const z1 = b.az + vz * t1;
      const xm = b.ax + vx * tm;
      const zm = b.az + vz * tm;

      const y0 = getBridgeHeight(x0, z0) ?? getTerrainHeight(x0, z0);
      const y1 = getBridgeHeight(x1, z1) ?? getTerrainHeight(x1, z1);
      const ym = getBridgeHeight(xm, zm) ?? getTerrainHeight(xm, zm);
      const slopePitch = Math.atan2(y1 - y0, segLen);

      // Paved arched bridge roadway slab matching getBridgeHeight() flush at top
      const slab = new THREE.Mesh(geoBox, matDeck);
      slab.scale.set(b.halfWidth * 2.0, 0.85, segLen + 0.35);
      slab.position.set(xm, ym - 0.44, zm);
      slab.rotation.set(0, yaw, 0);
      slab.rotateX(-slopePitch);
      slab.castShadow = true;
      slab.receiveShadow = true;
      bridgeGroup.add(slab);

      // Twin crenellated medieval battlements / parapets along bridge edges
      for (const side of [1, -1]) {
        const edgeX = xm + px * (b.halfWidth - 0.45) * side;
        const edgeZ = zm + pz * (b.halfWidth - 0.45) * side;
        const wallH = s % 2 === 0 ? 1.35 : 0.95;
        const parapet = new THREE.Mesh(geoBox, matStone);
        parapet.scale.set(0.7, wallH, segLen + 0.1);
        parapet.position.set(edgeX, ym + wallH * 0.5 - 0.1, edgeZ);
        parapet.rotation.set(0, yaw, 0);
        parapet.rotateX(-slopePitch);
        parapet.castShadow = true;
        bridgeGroup.add(parapet);
      }

      // Stone arch support piers at quarter & three-quarter spans anchored into riverbed
      if (s === 3 || s === segments - 4) {
        for (const side of [1, -1]) {
          const pierX = xm + px * (b.halfWidth - 1.2) * side;
          const pierZ = zm + pz * (b.halfWidth - 1.2) * side;
          const pierH = ym + 6.5;
          const pier = new THREE.Mesh(geoBox, matStone);
          pier.scale.set(1.8, pierH, 2.2);
          pier.position.set(pierX, ym - pierH * 0.5 - 0.4, pierZ);
          pier.rotation.y = yaw;
          bridgeGroup.add(pier);
        }
      }
    }

    // 4 Corner Bridge Rune Lantern Pylons
    for (const end of [
      { x: b.ax, z: b.az },
      { x: b.bx, z: b.bz },
    ]) {
      for (const side of [1, -1]) {
        const lx = end.x + px * (b.halfWidth - 0.3) * side;
        const lz = end.z + pz * (b.halfWidth - 0.3) * side;
        const ly = getWalkableHeight(lx, lz);
        const post = new THREE.Mesh(geoBox, matStone);
        post.scale.set(1.1, 3.6, 1.1);
        post.position.set(lx, ly + 1.4, lz);
        post.rotation.y = yaw;
        bridgeGroup.add(post);

        const lantern = new THREE.Mesh(geoCrystal, accentMat);
        lantern.position.set(lx, ly + 3.7, lz);
        bridgeGroup.add(lantern);
      }
    }
  }
}

function buildCrossroadsOverlook(root) {
  const hubGroup = new THREE.Group();
  hubGroup.name = 'CrossroadsCitadelOverlook';
  root.add(hubGroup);

  const hubY = getTerrainHeight(0, 0);

  const matPlaza = new THREE.MeshStandardMaterial({
    color: '#101D3B',
    roughness: 0.72,
    metalness: 0.24,
  });
  const matTrim = new THREE.MeshStandardMaterial({
    color: '#22D3EE',
    emissive: '#22D3EE',
    emissiveIntensity: 1.25,
    roughness: 0.25,
  });
  const matSentinel = new THREE.MeshStandardMaterial({
    color: '#0A1429',
    roughness: 0.75,
    metalness: 0.22,
  });

  // Flush octagonal Crossroads Compass Stone Dais at (0, 0)
  const dais = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 10.4, 0.3, 8), matPlaza);
  dais.position.set(0, hubY - 0.08, 0);
  dais.receiveShadow = true;
  hubGroup.add(dais);

  const compassRing = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.14, 6, 8), matTrim);
  compassRing.rotation.x = Math.PI / 2;
  compassRing.position.set(0, hubY + 0.08, 0);
  hubGroup.add(compassRing);

  // 5 Directional Realm Wayfinder Obelisks pointing toward each Kingdom (clear of roads & SPAWN_POINT)
  const crystals = [];
  const geoObelisk = new THREE.CylinderGeometry(0.45, 0.72, 4.2, 6);
  const geoGem = new THREE.OctahedronGeometry(0.58, 0);

  for (let i = 0; i < KINGDOM_DEFS.length; i++) {
    const k = KINGDOM_DEFS[i];
    const ang = Math.atan2(k.gatePosition.x, k.gatePosition.z);
    // Offset slightly beside each road entrance around the plaza rim so roads stay 100% open
    const offsetAng = ang + 0.26;
    const rx = Math.sin(offsetAng) * 11.2;
    const rz = Math.cos(offsetAng) * 11.2;
    const ry = getTerrainHeight(rx, rz);

    const ob = new THREE.Mesh(geoObelisk, matSentinel);
    ob.position.set(rx, ry + 1.9, rz);
    ob.castShadow = true;
    hubGroup.add(ob);

    const gemMat = new THREE.MeshStandardMaterial({
      color: k.colorSecondary,
      emissive: k.colorPrimary,
      emissiveIntensity: 1.4,
      roughness: 0.22,
    });
    const gem = new THREE.Mesh(geoGem, gemMat);
    gem.scale.set(0.8, 1.45, 0.8);
    gem.position.set(rx, ry + 4.9, rz);
    hubGroup.add(gem);
    crystals.push({ mesh: gem, baseY: ry + 4.9, phase: i * 1.15 });
  }

  // 3 Outer Monumental Crossroads Sentinel Columns matching terrain_math colliders
  const sentinels = [
    { x: 20, z: -22, r: 2.3, h: 13.5, isBox: false, color: '#22D3EE' },
    { x: -20, z: -22, r: 2.3, h: 13.5, isBox: false, color: '#8B5CF6' },
    { x: 0, z: 35, r: 2.7, h: 12.5, isBox: true, color: '#38BDF8' },
  ];
  for (let i = 0; i < sentinels.length; i++) {
    const s = sentinels[i];
    const sy = getTerrainHeight(s.x, s.z);
    const mesh = s.isBox
      ? new THREE.Mesh(new THREE.BoxGeometry(5.4, s.h + 3, 4.2), matSentinel)
      : new THREE.Mesh(new THREE.CylinderGeometry(s.r * 0.88, s.r, s.h + 3, 8), matSentinel);
    mesh.position.set(s.x, sy + (s.h - 3) * 0.5, s.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    hubGroup.add(mesh);

    const crownMat = new THREE.MeshStandardMaterial({
      color: s.color,
      emissive: s.color,
      emissiveIntensity: 1.2,
    });
    const crown = new THREE.Mesh(geoGem, crownMat);
    crown.scale.set(1.2, 2.2, 1.2);
    crown.position.set(s.x, sy + s.h + 1.8, s.z);
    hubGroup.add(crown);
    crystals.push({ mesh: crown, baseY: sy + s.h + 1.8, phase: i * 1.7 + 0.4 });
  }

  return crystals;
}

function buildInstancedFoliageAndRocks(root) {
  const rand = makeSeededRandom(202680);
  const dummy = new THREE.Object3D();

  const pineTransforms = [];
  const mangroveTransforms = [];
  const rockTransforms = [];

  function isClearForProp(x, z, allowShore = false) {
    if (Math.hypot(x, z - 8) < 26) return false;
    if (Math.hypot(x - SPAWN_POINT.x, z - SPAWN_POINT.z) < 20) return false;
    if (getRoadInfluence(x, z) > 0.08) return false;
    if (getBridgeHeight(x, z) !== null) return false;

    for (let i = 0; i < KINGDOM_DEFS.length; i++) {
      const k = KINGDOM_DEFS[i];
      if (Math.hypot(x - k.center.x, z - k.center.z) < k.plateauRadius + 8) return false;
      if (Math.hypot(x - k.gatePosition.x, z - k.gatePosition.z) < 21) return false;
    }

    const y = getTerrainHeight(x, z);
    if (allowShore) {
      return y >= WORLD_BOUNDS.waterLevel + 0.15 && y <= 5.2;
    }
    return y >= WORLD_BOUNDS.waterLevel + 1.4 && y <= 21.5 && getRiverDistance(x, z) > 9.5;
  }

  // Sample Pine Trees across valleys & foothills
  let attempts = 0;
  while (pineTransforms.length < 360 && attempts < 3600) {
    attempts++;
    const x = (rand() * 2 - 1) * 218;
    const z = (rand() * 2 - 1) * 218;
    if (!isClearForProp(x, z, false)) continue;
    if (x > 135 && z > -95 && z < 45) continue; // reserve eastern bay shore for mangroves

    const y = getTerrainHeight(x, z);
    const scale = 0.78 + rand() * 0.95;
    pineTransforms.push({ x, y, z, scale, rotY: rand() * Math.PI * 2 });
  }

  // Sample Coastal Emerald Mangroves along Eastern Bay & riverbanks
  attempts = 0;
  while (mangroveTransforms.length < 85 && attempts < 2200) {
    attempts++;
    const x = 40 + rand() * 140;
    const z = -105 + rand() * 195;
    if (!isClearForProp(x, z, true)) continue;
    const y = getTerrainHeight(x, z);
    const scale = 0.8 + rand() * 0.85;
    mangroveTransforms.push({ x, y, z, scale, rotY: rand() * Math.PI * 2 });
  }

  // Sample Angular Basalt / Slate Rock Outcrops
  attempts = 0;
  while (rockTransforms.length < 130 && attempts < 2000) {
    attempts++;
    const x = (rand() * 2 - 1) * 215;
    const z = (rand() * 2 - 1) * 215;
    if (!isClearForProp(x, z, false)) continue;
    const y = getTerrainHeight(x, z);
    rockTransforms.push({
      x,
      y,
      z,
      sx: 1.2 + rand() * 2.4,
      sy: 0.9 + rand() * 2.2,
      sz: 1.2 + rand() * 2.4,
      rotY: rand() * Math.PI * 2,
    });
  }

  // Instanced Dark-Fantasy Pines (trunk + lower tier + upper tier)
  const matTrunk = new THREE.MeshStandardMaterial({ color: '#141B2D', roughness: 0.9 });
  const matPineDark = new THREE.MeshStandardMaterial({ color: '#0B353B', roughness: 0.84 });
  const matPineMid = new THREE.MeshStandardMaterial({ color: '#0F4C52', roughness: 0.8 });

  const trunkMesh = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.24, 0.42, 2.8, 6),
    matTrunk,
    pineTransforms.length
  );
  const tier1Mesh = new THREE.InstancedMesh(
    new THREE.ConeGeometry(2.35, 5.2, 6),
    matPineDark,
    pineTransforms.length
  );
  const tier2Mesh = new THREE.InstancedMesh(
    new THREE.ConeGeometry(1.7, 4.4, 6),
    matPineMid,
    pineTransforms.length
  );

  for (let i = 0; i < pineTransforms.length; i++) {
    const t = pineTransforms[i];

    dummy.position.set(t.x, t.y + 1.2 * t.scale, t.z);
    dummy.rotation.set(0, t.rotY, 0);
    dummy.scale.setScalar(t.scale);
    dummy.updateMatrix();
    trunkMesh.setMatrixAt(i, dummy.matrix);

    dummy.position.set(t.x, t.y + 4.4 * t.scale, t.z);
    dummy.updateMatrix();
    tier1Mesh.setMatrixAt(i, dummy.matrix);

    dummy.position.set(t.x, t.y + 7.2 * t.scale, t.z);
    dummy.updateMatrix();
    tier2Mesh.setMatrixAt(i, dummy.matrix);
  }
  trunkMesh.instanceMatrix.needsUpdate = true;
  tier1Mesh.instanceMatrix.needsUpdate = true;
  tier2Mesh.instanceMatrix.needsUpdate = true;
  tier1Mesh.castShadow = true;
  root.add(trunkMesh, tier1Mesh, tier2Mesh);

  // Instanced Coastal Emerald Mangroves
  const matMangroveCanopy = new THREE.MeshStandardMaterial({
    color: '#0D7A67',
    roughness: 0.78,
    flatShading: true,
  });
  const mTrunkMesh = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.28, 0.62, 2.6, 6),
    matTrunk,
    mangroveTransforms.length
  );
  const mCanopyMesh = new THREE.InstancedMesh(
    new THREE.DodecahedronGeometry(2.2, 0),
    matMangroveCanopy,
    mangroveTransforms.length
  );

  for (let i = 0; i < mangroveTransforms.length; i++) {
    const m = mangroveTransforms[i];
    dummy.position.set(m.x, m.y + 1.1 * m.scale, m.z);
    dummy.rotation.set(0, m.rotY, 0);
    dummy.scale.setScalar(m.scale);
    dummy.updateMatrix();
    mTrunkMesh.setMatrixAt(i, dummy.matrix);

    dummy.position.set(m.x, m.y + 3.2 * m.scale, m.z);
    dummy.scale.set(m.scale * 1.25, m.scale * 0.75, m.scale * 1.25);
    dummy.updateMatrix();
    mCanopyMesh.setMatrixAt(i, dummy.matrix);
  }
  mTrunkMesh.instanceMatrix.needsUpdate = true;
  mCanopyMesh.instanceMatrix.needsUpdate = true;
  root.add(mTrunkMesh, mCanopyMesh);

  // Instanced Angular Midnight-Basalt Rocks
  const matRock = new THREE.MeshStandardMaterial({
    color: '#111D38',
    roughness: 0.88,
    metalness: 0.14,
    flatShading: true,
  });
  const rockMesh = new THREE.InstancedMesh(
    new THREE.DodecahedronGeometry(1.0, 0),
    matRock,
    rockTransforms.length
  );
  for (let i = 0; i < rockTransforms.length; i++) {
    const r = rockTransforms[i];
    dummy.position.set(r.x, r.y + r.sy * 0.28, r.z);
    dummy.rotation.set(0.2, r.rotY, 0.15);
    dummy.scale.set(r.sx, r.sy, r.sz);
    dummy.updateMatrix();
    rockMesh.setMatrixAt(i, dummy.matrix);
  }
  rockMesh.instanceMatrix.needsUpdate = true;
  rockMesh.receiveShadow = true;
  root.add(rockMesh);
}

export function createWorld(scene) {
  const worldRoot = new THREE.Group();
  worldRoot.name = 'FiveKingdomsWorld';
  scene.add(worldRoot);

  // 1. Mainland Terrain, Arched Stone Bridges, Crossroads Overlook, and Instanced Forests
  const terrainMesh = buildTerrainMesh();
  worldRoot.add(terrainMesh);
  buildArchedBridges(worldRoot);
  const crossroadsCrystals = buildCrossroadsOverlook(worldRoot);
  buildInstancedFoliageAndRocks(worldRoot);

  // 2. Sky, Clouds, Starfield, Lighting, Fog, and Animated Water
  const environment = createEnvironment(scene);

  // 3. Five Monumental Kingdoms & 5 Discovery Relics
  const kingdomsController = createKingdoms(scene);

  // Link environment sky preset switches to Kingdom emissive intensity boost
  environment.setOnPresetChange((_presetKey, emissiveBoost) => {
    kingdomsController.setEmissiveBoost(emissiveBoost);
  });

  function update(dt = 0.016, elapsed = 0, playerPos = null) {
    const safeDt = Number.isFinite(dt) ? Math.min(0.1, Math.max(0, dt)) : 0.016;
    const safeElapsed = Number.isFinite(elapsed) ? elapsed : 0;

    environment.update(safeDt, safeElapsed, playerPos);
    kingdomsController.update(safeDt, safeElapsed);

    for (let i = 0; i < crossroadsCrystals.length; i++) {
      const c = crossroadsCrystals[i];
      c.mesh.rotation.y += 0.9 * safeDt;
      c.mesh.position.y = c.baseY + Math.sin(safeElapsed * 1.9 + c.phase) * 0.25;
    }
  }

  return {
    environment,
    kingdomsController,
    getWalkableHeight,
    resolveHorizontalCollision,
    findNearestKingdom,
    update,
  };
}
