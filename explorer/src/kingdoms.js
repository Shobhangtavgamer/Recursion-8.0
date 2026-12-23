import * as THREE from 'three';
import { KINGDOM_DEFS, getTerrainHeight } from './terrain_math.js';

function createKingdomAxis(k) {
  const dx = k.center.x - k.gatePosition.x;
  const dz = k.center.z - k.gatePosition.z;
  const len = Math.hypot(dx, dz) || 1;
  const ux = dx / len;
  const uz = dz / len;
  // Perpendicular vector matching buildWorldColliders() in terrain_math.js
  const px = -uz;
  const pz = ux;
  const yaw = Math.atan2(ux, uz);
  return { ux, uz, px, pz, yaw, len };
}

export function createKingdoms(scene) {
  const root = new THREE.Group();
  root.name = 'FiveKingdomsArchitecture';
  scene.add(root);

  const emissiveMaterials = [];
  const animatedSpinners = [];
  const animatedTurbines = [];
  const animatedFloaters = [];
  const animatedPillars = [];
  const animatedParticles = [];
  const relicRegistry = new Map();

  let currentEmissiveBoost = 1.35;

  function registerEmissive(mat, baseIntensity) {
    mat.userData.baseEmissiveIntensity = baseIntensity;
    mat.emissiveIntensity = baseIntensity * currentEmissiveBoost;
    emissiveMaterials.push(mat);
    return mat;
  }

  // Shared non-gold, non-grey dark-fantasy stone & glass materials
  const matObsidianStone = new THREE.MeshStandardMaterial({
    color: '#091226',
    roughness: 0.78,
    metalness: 0.18,
  });
  const matNavyMasonry = new THREE.MeshStandardMaterial({
    color: '#0F1E3A',
    roughness: 0.72,
    metalness: 0.22,
  });
  const matIndigoSlate = new THREE.MeshStandardMaterial({
    color: '#16284F',
    roughness: 0.65,
    metalness: 0.28,
  });
  const matAlpineStone = new THREE.MeshStandardMaterial({
    color: '#193454',
    roughness: 0.52,
    metalness: 0.18,
  });
  const matIcyMarble = new THREE.MeshStandardMaterial({
    color: '#C7E6FA',
    roughness: 0.32,
    metalness: 0.12,
  });
  const matEcoFoliage = new THREE.MeshStandardMaterial({
    color: '#0F766E',
    emissive: '#064E3B',
    emissiveIntensity: 0.25,
    roughness: 0.75,
    metalness: 0.08,
  });
  const matEmeraldCanopy = new THREE.MeshStandardMaterial({
    color: '#10B981',
    emissive: '#065F46',
    emissiveIntensity: 0.3,
    roughness: 0.7,
    metalness: 0.06,
  });

  // Shared reusable geometries (octagonal/chamfered architectural profiles)
  const geoOctColumn = new THREE.CylinderGeometry(1, 1.12, 1, 8);
  const geoHexSpire = new THREE.ConeGeometry(1, 1, 6);
  const geoBox = new THREE.BoxGeometry(1, 1, 1);
  const geoCrystal = new THREE.OctahedronGeometry(1, 0);

  function createAccentMaterial(hex, baseIntensity = 1.1, opacity = 1) {
    const mat = new THREE.MeshStandardMaterial({
      color: hex,
      emissive: hex,
      emissiveIntensity: baseIntensity,
      roughness: 0.25,
      metalness: 0.35,
      transparent: opacity < 1,
      opacity,
    });
    return registerEmissive(mat, baseIntensity);
  }

  function addGroundedCylinder(parent, x, z, radius, height, mat, yOffset = 0) {
    const base = getTerrainHeight(x, z);
    const mesh = new THREE.Mesh(geoOctColumn, mat);
    mesh.scale.set(radius, height + 3.5, radius);
    mesh.position.set(x, base + (height - 3.5) * 0.5 + yOffset, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return { mesh, topY: base + height + yOffset, baseY: base };
  }

  function addGroundedBox(parent, x, z, sx, sy, sz, yaw, mat, yOffset = 0) {
    const base = getTerrainHeight(x, z);
    const mesh = new THREE.Mesh(geoBox, mat);
    mesh.scale.set(sx, sy + 3.0, sz);
    mesh.position.set(x, base + (sy - 3.0) * 0.5 + yOffset, z);
    mesh.rotation.y = yaw;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return { mesh, topY: base + sy + yOffset, baseY: base };
  }

  function addFloorConduit(parent, ax, az, bx, bz, width, mat) {
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < 0.2) return;
    const mx = (ax + bx) * 0.5;
    const mz = (az + bz) * 0.5;
    const my = Math.max(getTerrainHeight(ax, az), getTerrainHeight(mx, mz), getTerrainHeight(bx, bz)) + 0.09;
    const strip = new THREE.Mesh(geoBox, mat);
    strip.scale.set(width, 0.12, len);
    strip.position.set(mx, my, mz);
    strip.rotation.y = Math.atan2(dx, dz);
    parent.add(strip);
  }

  function addAtmosphericParticles(parent, cx, cz, baseY, colorHex, count = 65, spread = 26, maxRise = 26) {
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 * 3.7;
      const rad = 4 + ((i * 19.37) % 1) * spread;
      positions[i * 3] = cx + Math.cos(ang) * rad;
      positions[i * 3 + 1] = baseY + ((i * 7.13) % 1) * maxRise;
      positions[i * 3 + 2] = cz + Math.sin(ang) * rad;
      phases[i] = (i * 0.618) % 1;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: colorHex,
      size: 0.72,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const points = new THREE.Points(geo, mat);
    parent.add(points);
    animatedParticles.push({
      points,
      baseY,
      maxRise,
      phases,
      speed: 1.8,
    });
  }

  // Build Discovery Relic crystalline obelisk at exact k.relicPosition
  function buildRelic(parent, k, matPrimaryGlow, matSecondaryGlow) {
    const rx = k.relicPosition.x;
    const rz = k.relicPosition.z;
    const base = getTerrainHeight(rx, rz);

    const relicGroup = new THREE.Group();
    relicGroup.name = `Relic_${k.id}`;
    relicGroup.position.set(rx, base, rz);
    parent.add(relicGroup);

    // Grounded octagonal stone pedestal
    const pedestal = new THREE.Mesh(geoOctColumn, matNavyMasonry);
    pedestal.scale.set(1.55, 2.8, 1.55);
    pedestal.position.y = -0.5;
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;
    relicGroup.add(pedestal);

    const trimRing = new THREE.Mesh(geoOctColumn, matPrimaryGlow);
    trimRing.scale.set(1.68, 0.16, 1.68);
    trimRing.position.y = 0.92;
    relicGroup.add(trimRing);

    // Floating crystalline angular obelisk
    const crystalMat = createAccentMaterial(k.colorSecondary, 1.55, 0.94);
    const crystal = new THREE.Mesh(geoCrystal, crystalMat);
    crystal.scale.set(0.75, 1.85, 0.75);
    crystal.position.y = 3.2;
    relicGroup.add(crystal);

    // Outer chamfered architectural frame
    const frameMat = createAccentMaterial(k.colorPrimary, 1.15, 0.82);
    const frame = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.32, 0),
      new THREE.MeshStandardMaterial({
        color: k.colorPrimary,
        emissive: k.colorPrimary,
        emissiveIntensity: 1.1,
        wireframe: true,
      })
    );
    registerEmissive(frame.material, 1.1);
    frame.scale.set(1, 1.65, 1);
    frame.position.y = 3.2;
    relicGroup.add(frame);

    // Vertical light beacon spire
    const beaconMat = new THREE.MeshBasicMaterial({
      color: k.colorSecondary,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.65, 18, 6, 1, true), beaconMat);
    beacon.position.y = 10.2;
    relicGroup.add(beacon);

    relicRegistry.set(k.id, {
      id: k.id,
      group: relicGroup,
      crystal,
      crystalMat,
      frame,
      frameMat,
      beacon,
      beaconMat,
      collected: false,
      phase: Math.abs(rx * 0.13 + rz * 0.07),
    });
  }

  // =========================================================================
  // KINGDOM 01 — THE REALM OF INTELLIGENCE (AGENTIC AI & AUTOMATION)
  // =========================================================================
  function buildKingdom01(k) {
    const group = new THREE.Group();
    group.name = 'Kingdom01_RealmOfIntelligence';
    root.add(group);

    const { ux, uz, px, pz, yaw } = createKingdomAxis(k);
    const matCyan = createAccentMaterial('#22D3EE', 1.35);
    const matBlue = createAccentMaterial('#2563EB', 1.15);
    const matDeepStone = new THREE.MeshStandardMaterial({
      color: '#101538',
      roughness: 0.68,
      metalness: 0.26,
    });

    // Twin Cyber-Gothic Gatehouse Pylons (matching colliders at gate ± 11.5 * perp)
    const glx = k.gatePosition.x + px * 11.5;
    const glz = k.gatePosition.z + pz * 11.5;
    const grx = k.gatePosition.x - px * 11.5;
    const grz = k.gatePosition.z - pz * 11.5;

    const leftGate = addGroundedCylinder(group, glx, glz, 2.7, 17, matObsidianStone);
    const rightGate = addGroundedCylinder(group, grx, grz, 2.7, 17, matObsidianStone);

    // Pointed Gothic Spires + Cyan Energy Conduits on Gate Towers
    for (const tower of [leftGate, rightGate]) {
      const spire = new THREE.Mesh(geoHexSpire, matIndigoSlate);
      spire.scale.set(2.8, 9.5, 2.8);
      spire.position.set(tower.mesh.position.x, tower.topY + 4.7, tower.mesh.position.z);
      group.add(spire);

      const conduit = new THREE.Mesh(geoBox, matCyan);
      conduit.scale.set(0.42, 14.5, 0.42);
      conduit.position.set(tower.mesh.position.x, tower.baseY + 8.5, tower.mesh.position.z + 2.45);
      group.add(conduit);
    }

    // Overhead Gothic Gateway Archway Lintel (elevated well above walk clearance)
    const gateBaseY = getTerrainHeight(k.gatePosition.x, k.gatePosition.z);
    const lintel = new THREE.Mesh(geoBox, matDeepStone);
    lintel.scale.set(25.5, 2.4, 3.2);
    lintel.position.set(k.gatePosition.x, gateBaseY + 13.8, k.gatePosition.z);
    lintel.rotation.y = yaw;
    group.add(lintel);

    const lintelGlow = new THREE.Mesh(geoBox, matCyan);
    lintelGlow.scale.set(22.0, 0.45, 3.5);
    lintelGlow.position.set(k.gatePosition.x, gateBaseY + 13.8, k.gatePosition.z);
    lintelGlow.rotation.y = yaw;
    group.add(lintelGlow);

    // Grand Central Astrolabe Citadel Keep (at center + 21.5 * dir, matching keep collider)
    const kx = k.center.x + ux * 21.5;
    const kz = k.center.z + uz * 21.5;
    const keep = addGroundedCylinder(group, kx, kz, 4.3, 27, matDeepStone);
    addGroundedCylinder(group, kx, kz, 5.4, 9, matObsidianStone);

    // Glowing vertical neural conduit ribs around the main keep
    for (let r = 0; r < 6; r++) {
      const ang = (r / 6) * Math.PI * 2;
      const rib = new THREE.Mesh(geoBox, r % 2 === 0 ? matCyan : matBlue);
      rib.scale.set(0.38, 24, 0.55);
      rib.position.set(
        kx + Math.cos(ang) * 4.4,
        keep.baseY + 13.5,
        kz + Math.sin(ang) * 4.4
      );
      rib.rotation.y = -ang;
      group.add(rib);
    }

    // Counter-Rotating Mechanical/Neural Astrolabe Spire Apex
    const astrolabeRoot = new THREE.Group();
    astrolabeRoot.position.set(kx, keep.topY + 7.5, kz);
    group.add(astrolabeRoot);

    const ringGeoA = new THREE.TorusGeometry(6.8, 0.34, 6, 8);
    const ringA = new THREE.Mesh(ringGeoA, matCyan);
    astrolabeRoot.add(ringA);
    animatedSpinners.push({ mesh: ringA, rx: 0.35, ry: 0.65, rz: 0.15 });

    const ringGeoB = new THREE.TorusGeometry(4.8, 0.28, 6, 8);
    const ringB = new THREE.Mesh(ringGeoB, matBlue);
    astrolabeRoot.add(ringB);
    animatedSpinners.push({ mesh: ringB, rx: -0.55, ry: -0.45, rz: 0.4 });

    const coreCrystal = new THREE.Mesh(geoCrystal, matCyan);
    coreCrystal.scale.set(2.1, 3.2, 2.1);
    astrolabeRoot.add(coreCrystal);
    animatedSpinners.push({ mesh: coreCrystal, rx: 0, ry: 1.1, rz: 0 });

    // Flanking Rear Bastion Towers (matching colliders at center + 16.5*dir ± 18*perp)
    for (const side of [1, -1]) {
      const bx = k.center.x + ux * 16.5 + px * 18.0 * side;
      const bz = k.center.z + uz * 16.5 + pz * 18.0 * side;
      const tower = addGroundedCylinder(group, bx, bz, 3.3, 21, matNavyMasonry);
      const spire = new THREE.Mesh(geoHexSpire, matIndigoSlate);
      spire.scale.set(3.5, 11, 3.5);
      spire.position.set(bx, tower.topY + 5.4, bz);
      group.add(spire);

      const beaconRing = new THREE.Mesh(geoOctColumn, matCyan);
      beaconRing.scale.set(3.6, 0.45, 3.6);
      beaconRing.position.set(bx, tower.topY - 1.5, bz);
      group.add(beaconRing);
    }

    // Illuminated neural floor conduits linking Gate -> Center -> Relic & Keep
    addFloorConduit(group, k.gatePosition.x, k.gatePosition.z, k.center.x, k.center.z, 1.0, matBlue);
    addFloorConduit(group, k.center.x, k.center.z, kx, kz, 0.75, matCyan);
    addFloorConduit(group, k.center.x, k.center.z, k.relicPosition.x, k.relicPosition.z, 0.55, matCyan);

    // Local Kingdom atmospheric light
    const light = new THREE.PointLight('#22D3EE', 32, 65, 1.7);
    light.position.set(k.center.x, getTerrainHeight(k.center.x, k.center.z) + 16, k.center.z);
    group.add(light);

    addAtmosphericParticles(group, k.center.x, k.center.z, getTerrainHeight(k.center.x, k.center.z) + 2, '#22D3EE', 65, 25, 28);
    buildRelic(group, k, matBlue, matCyan);
  }

  // =========================================================================
  // KINGDOM 02 — THE GREEN METROPOLIS (SMART MUMBAI – URBAN & CLIMATE)
  // =========================================================================
  function buildKingdom02(k) {
    const group = new THREE.Group();
    group.name = 'Kingdom02_GreenMetropolis';
    root.add(group);

    const { ux, uz, px, pz, yaw } = createKingdomAxis(k);
    const matEmerald = createAccentMaterial('#10B981', 1.25);
    const matTeal = createAccentMaterial('#14B8A6', 1.15);
    const matForestBlue = new THREE.MeshStandardMaterial({
      color: '#0B2942',
      roughness: 0.58,
      metalness: 0.25,
    });

    // Bandra-Worli Sea-Link Inspired Cable-Stayed Gateway Pylons
    const glx = k.gatePosition.x + px * 11.5;
    const glz = k.gatePosition.z + pz * 11.5;
    const grx = k.gatePosition.x - px * 11.5;
    const grz = k.gatePosition.z - pz * 11.5;

    const leftPylon = addGroundedCylinder(group, glx, glz, 2.5, 22, matForestBlue);
    const rightPylon = addGroundedCylinder(group, grx, grz, 2.5, 22, matForestBlue);

    // Sea-Link overhead arch & fanned glowing teal suspension cables
    const gateY = getTerrainHeight(k.gatePosition.x, k.gatePosition.z);
    const skyArch = new THREE.Mesh(geoBox, matForestBlue);
    skyArch.scale.set(24, 1.8, 2.6);
    skyArch.position.set(k.gatePosition.x, gateY + 18.5, k.gatePosition.z);
    skyArch.rotation.y = yaw;
    group.add(skyArch);

    const archStrip = new THREE.Mesh(geoBox, matTeal);
    archStrip.scale.set(22.5, 0.45, 2.8);
    archStrip.position.set(k.gatePosition.x, gateY + 18.5, k.gatePosition.z);
    archStrip.rotation.y = yaw;
    group.add(archStrip);

    // Suspension cables fanning from pylon peaks down along the promenade
    for (const [pylonX, pylonZ, topY] of [
      [glx, glz, leftPylon.topY],
      [grx, grz, rightPylon.topY],
    ]) {
      for (let c = 1; c <= 4; c++) {
        const anchorX = pylonX + ux * (c * 4.2);
        const anchorZ = pylonZ + uz * (c * 4.2);
        const anchorY = getTerrainHeight(anchorX, anchorZ) + 0.5;
        const p1 = new THREE.Vector3(pylonX, topY - c * 1.4, pylonZ);
        const p2 = new THREE.Vector3(anchorX, anchorY, anchorZ);
        const dist = p1.distanceTo(p2);
        const cable = new THREE.Mesh(geoBox, matTeal);
        cable.scale.set(0.14, 0.14, dist);
        cable.position.copy(p1).lerp(p2, 0.5);
        cable.lookAt(p2);
        group.add(cable);
      }
    }

    // Futuristic Sustainable Mumbai Skyline: Vertical Green Terraced Eco-Towers
    const kx = k.center.x + ux * 21.5;
    const kz = k.center.z + uz * 21.5;
    const mainEco = addGroundedBox(group, kx, kz, 8.2, 28, 8.2, yaw, matForestBlue);

    // Stepped Emerald Sky-Garden Terraces wrapping the main tower
    for (let tier = 0; tier < 4; tier++) {
      const yLevel = mainEco.baseY + 5.5 + tier * 5.8;
      const ledge = new THREE.Mesh(geoBox, matEmeraldCanopy);
      ledge.scale.set(9.4 - tier * 0.45, 1.15, 9.4 - tier * 0.45);
      ledge.position.set(kx, yLevel, kz);
      ledge.rotation.y = yaw;
      group.add(ledge);

      const glassBand = new THREE.Mesh(geoBox, matTeal);
      glassBand.scale.set(8.6 - tier * 0.4, 0.35, 8.6 - tier * 0.4);
      glassBand.position.set(kx, yLevel + 1.1, kz);
      glassBand.rotation.y = yaw;
      group.add(glassBand);
    }

    // Flanking Vertical Garden Towers (matching bastion colliders)
    for (const side of [1, -1]) {
      const bx = k.center.x + ux * 16.5 + px * 18.0 * side;
      const bz = k.center.z + uz * 16.5 + pz * 18.0 * side;
      const height = side > 0 ? 22 : 19;
      const t = addGroundedBox(group, bx, bz, 6.2, height, 6.2, yaw, matForestBlue);
      for (let g = 0; g < 3; g++) {
        const garden = new THREE.Mesh(geoBox, matEcoFoliage);
        garden.scale.set(7.0, 1.0, 7.0);
        garden.position.set(bx, t.baseY + 5 + g * 5.4, bz);
        garden.rotation.y = yaw;
        group.add(garden);
      }
      const crown = new THREE.Mesh(geoBox, matEmerald);
      crown.scale.set(5.4, 0.6, 5.4);
      crown.position.set(bx, t.topY + 0.3, bz);
      crown.rotation.y = yaw;
      group.add(crown);
    }

    // 3 Animated Clean-Energy Wind Turbines along the eastern coastal seawall
    const turbineOffsets = [
      { fwd: 26, lat: -10 },
      { fwd: 28, lat: 10 },
      { fwd: 22, lat: 24 },
    ];
    for (let i = 0; i < turbineOffsets.length; i++) {
      const o = turbineOffsets[i];
      const tx = k.center.x + ux * o.fwd + px * o.lat;
      const tz = k.center.z + uz * o.fwd + pz * o.lat;
      const mast = addGroundedCylinder(group, tx, tz, 0.55, 19, matIcyMarble);

      const hub = new THREE.Group();
      hub.position.set(tx, mast.topY, tz);
      hub.rotation.y = yaw;
      group.add(hub);

      const nacelle = new THREE.Mesh(geoBox, matTeal);
      nacelle.scale.set(1.1, 1.1, 2.2);
      hub.add(nacelle);

      const rotor = new THREE.Group();
      rotor.position.z = -1.2;
      hub.add(rotor);

      for (let b = 0; b < 3; b++) {
        const bladePivot = new THREE.Group();
        bladePivot.rotation.z = (b / 3) * Math.PI * 2;
        const blade = new THREE.Mesh(geoBox, matIcyMarble);
        blade.scale.set(0.42, 6.8, 0.14);
        blade.position.y = 3.4;
        bladePivot.add(blade);
        rotor.add(bladePivot);
      }
      animatedTurbines.push({ rotor, speed: 1.45 + i * 0.22 });
    }

    addFloorConduit(group, k.gatePosition.x, k.gatePosition.z, k.center.x, k.center.z, 1.0, matEmerald);
    addFloorConduit(group, k.center.x, k.center.z, k.relicPosition.x, k.relicPosition.z, 0.55, matTeal);

    const light = new THREE.PointLight('#10B981', 32, 65, 1.7);
    light.position.set(k.center.x, getTerrainHeight(k.center.x, k.center.z) + 16, k.center.z);
    group.add(light);

    addAtmosphericParticles(group, k.center.x, k.center.z, getTerrainHeight(k.center.x, k.center.z) + 2, '#14B8A6', 55, 24, 22);
    buildRelic(group, k, matEmerald, matTeal);
  }

  // =========================================================================
  // KINGDOM 03 — THE CITADEL OF VALUE (FINTECH & DIGITAL PAYMENTS)
  // =========================================================================
  function buildKingdom03(k) {
    const group = new THREE.Group();
    group.name = 'Kingdom03_CitadelOfValue';
    root.add(group);

    const { ux, uz, px, pz, yaw } = createKingdomAxis(k);
    const matCrimson = createAccentMaterial('#E11D48', 1.35);
    const matViolet = createAccentMaterial('#7C3AED', 1.15);
    const matElectricBlue = createAccentMaterial('#3B82F6', 1.15);

    // Monumental Vault Gatehouse Pylons (matching colliders at gate ± 11.5 * perp)
    const glx = k.gatePosition.x + px * 11.5;
    const glz = k.gatePosition.z + pz * 11.5;
    const grx = k.gatePosition.x - px * 11.5;
    const grz = k.gatePosition.z - pz * 11.5;

    addGroundedBox(group, glx, glz, 5.2, 16.5, 5.2, yaw, matObsidianStone);
    addGroundedBox(group, grx, grz, 5.2, 16.5, 5.2, yaw, matObsidianStone);

    const gateY = getTerrainHeight(k.gatePosition.x, k.gatePosition.z);
    const vaultLintel = new THREE.Mesh(geoBox, matObsidianStone);
    vaultLintel.scale.set(26.5, 3.0, 4.2);
    vaultLintel.position.set(k.gatePosition.x, gateY + 14.5, k.gatePosition.z);
    vaultLintel.rotation.y = yaw;
    group.add(vaultLintel);

    const crimsonBeam = new THREE.Mesh(geoBox, matCrimson);
    crimsonBeam.scale.set(24.0, 0.52, 4.5);
    crimsonBeam.position.set(k.gatePosition.x, gateY + 14.5, k.gatePosition.z);
    crimsonBeam.rotation.y = yaw;
    group.add(crimsonBeam);

    // Monumental Stepped Geometric Vault Monolith Keep (matching fintech-keep-vault box collider)
    const kx = k.center.x + ux * 21.5;
    const kz = k.center.z + uz * 21.5;
    const vaultKeep = addGroundedBox(group, kx, kz, 9.0, 26.0, 9.0, yaw, matObsidianStone);

    // Embedded ledger/network light pathways across the obsidian vault monolith
    for (let h = 0; h < 5; h++) {
      const stripMat = h % 3 === 0 ? matCrimson : h % 3 === 1 ? matViolet : matElectricBlue;
      const band = new THREE.Mesh(geoBox, stripMat);
      band.scale.set(9.35, 0.36, 9.35);
      band.position.set(kx, vaultKeep.baseY + 4.5 + h * 4.5, kz);
      band.rotation.y = yaw;
      group.add(band);
    }

    // Crown diamond prism atop the Vault Citadel (NO coins!)
    const vaultCrown = new THREE.Mesh(geoCrystal, matCrimson);
    vaultCrown.scale.set(2.4, 4.6, 2.4);
    vaultCrown.position.set(kx, vaultKeep.topY + 4.5, kz);
    group.add(vaultCrown);
    animatedSpinners.push({ mesh: vaultCrown, rx: 0, ry: 0.55, rz: 0 });

    // Flanking Ledger Bastions & Abstract Vertical Financial Data Light Pillars
    for (const side of [1, -1]) {
      const bx = k.center.x + ux * 16.5 + px * 18.0 * side;
      const bz = k.center.z + uz * 16.5 + pz * 18.0 * side;
      const bastion = addGroundedBox(group, bx, bz, 6.4, 20, 6.4, yaw, matNavyMasonry);

      const stripe = new THREE.Mesh(geoBox, side > 0 ? matCrimson : matElectricBlue);
      stripe.scale.set(6.7, 0.45, 6.7);
      stripe.position.set(bx, bastion.topY - 2.0, bz);
      stripe.rotation.y = yaw;
      group.add(stripe);
    }

    // Abstract vertical financial data light pillars along the rear perimeter (pulsing smoothly)
    const pillarMats = [matCrimson, matViolet, matElectricBlue];
    for (let p = -3; p <= 3; p++) {
      if (p === 0) continue;
      const lat = p * 5.2;
      const fwd = 25.5;
      const pxPos = k.center.x + ux * fwd + px * lat;
      const pzPos = k.center.z + uz * fwd + pz * lat;
      const baseY = getTerrainHeight(pxPos, pzPos);
      const baseH = 9 + (Math.abs(p) % 3) * 4.5;
      const pillar = new THREE.Mesh(geoBox, pillarMats[Math.abs(p) % 3]);
      pillar.scale.set(0.75, baseH, 0.75);
      pillar.position.set(pxPos, baseY + baseH * 0.5, pzPos);
      pillar.rotation.y = yaw;
      group.add(pillar);
      animatedPillars.push({
        mesh: pillar,
        baseY,
        baseH,
        phase: p * 0.9,
      });
    }

    // Embedded Illuminated Ledger Network Pathways across courtyard stone
    addFloorConduit(group, k.gatePosition.x, k.gatePosition.z, k.center.x, k.center.z, 1.1, matCrimson);
    addFloorConduit(group, k.center.x, k.center.z, kx, kz, 0.8, matViolet);
    addFloorConduit(group, k.center.x, k.center.z, k.relicPosition.x, k.relicPosition.z, 0.6, matElectricBlue);

    const light = new THREE.PointLight('#E11D48', 32, 65, 1.7);
    light.position.set(k.center.x, getTerrainHeight(k.center.x, k.center.z) + 16, k.center.z);
    group.add(light);

    addAtmosphericParticles(group, k.center.x, k.center.z, getTerrainHeight(k.center.x, k.center.z) + 2, '#E11D48', 55, 24, 24);
    buildRelic(group, k, matCrimson, matViolet);
  }

  // =========================================================================
  // KINGDOM 04 — THE SANCTUARY OF LIFE (HEALTHTECH)
  // =========================================================================
  function buildKingdom04(k) {
    const group = new THREE.Group();
    group.name = 'Kingdom04_SanctuaryOfLife';
    root.add(group);

    const { ux, uz, px, pz, yaw } = createKingdomAxis(k);
    const matIceCyan = createAccentMaterial('#38BDF8', 1.25);
    const matTurquoise = createAccentMaterial('#2DD4BF', 1.2);
    const matCoolGlass = createAccentMaterial('#0284C7', 0.85, 0.72);

    // Serene Crystalline Sanctuary Gatehouse Pillars
    const glx = k.gatePosition.x + px * 11.5;
    const glz = k.gatePosition.z + pz * 11.5;
    const grx = k.gatePosition.x - px * 11.5;
    const grz = k.gatePosition.z - pz * 11.5;

    const lGate = addGroundedCylinder(group, glx, glz, 2.5, 15, matAlpineStone);
    const rGate = addGroundedCylinder(group, grx, grz, 2.5, 15, matAlpineStone);

    for (const pillar of [lGate, rGate]) {
      const cap = new THREE.Mesh(geoCrystal, matTurquoise);
      cap.scale.set(1.6, 3.0, 1.6);
      cap.position.set(pillar.mesh.position.x, pillar.topY + 2.2, pillar.mesh.position.z);
      group.add(cap);
    }

    const gateY = getTerrainHeight(k.gatePosition.x, k.gatePosition.z);
    const sanctuaryArch = new THREE.Mesh(geoBox, matIcyMarble);
    sanctuaryArch.scale.set(24.5, 1.6, 2.4);
    sanctuaryArch.position.set(k.gatePosition.x, gateY + 13.5, k.gatePosition.z);
    sanctuaryArch.rotation.y = yaw;
    group.add(sanctuaryArch);

    const archGlow = new THREE.Mesh(geoBox, matIceCyan);
    archGlow.scale.set(22.0, 0.4, 2.65);
    archGlow.position.set(k.gatePosition.x, gateY + 13.5, k.gatePosition.z);
    archGlow.rotation.y = yaw;
    group.add(archGlow);

    // Clean Crystalline Bio-Research Sanctuary Hall at keepPos
    const kx = k.center.x + ux * 21.5;
    const kz = k.center.z + uz * 21.5;
    const hall = addGroundedCylinder(group, kx, kz, 4.6, 17, matAlpineStone);

    // Crystalline Faceted Atrium Dome & Rotating Double-Helix Beacon Spire
    const atrium = new THREE.Mesh(geoHexSpire, matCoolGlass);
    atrium.scale.set(5.4, 12.0, 5.4);
    atrium.position.set(kx, hall.topY + 5.8, kz);
    group.add(atrium);

    const helixGroup = new THREE.Group();
    helixGroup.position.set(kx, hall.topY + 11.5, kz);
    group.add(helixGroup);

    for (let step = 0; step < 10; step++) {
      const a = step * 0.65;
      const y = step * 0.9;
      for (const sign of [1, -1]) {
        const node = new THREE.Mesh(geoCrystal, sign > 0 ? matIceCyan : matTurquoise);
        node.scale.set(0.45, 0.45, 0.45);
        node.position.set(Math.cos(a) * 1.9 * sign, y, Math.sin(a) * 1.9 * sign);
        helixGroup.add(node);
      }
    }
    animatedSpinners.push({ mesh: helixGroup, rx: 0, ry: 0.75, rz: 0 });

    // Flanking Alpine Research Pavilions (matching bastion colliders)
    for (const side of [1, -1]) {
      const bx = k.center.x + ux * 16.5 + px * 18.0 * side;
      const bz = k.center.z + uz * 16.5 + pz * 18.0 * side;
      const wing = addGroundedCylinder(group, bx, bz, 3.4, 15, matIcyMarble);
      const roof = new THREE.Mesh(geoHexSpire, matCoolGlass);
      roof.scale.set(4.0, 8.0, 4.0);
      roof.position.set(bx, wing.topY + 3.9, bz);
      group.add(roof);
    }

    // Cascading Alpine Mountain Waterfall Stream pouring down the high cliff behind the Sanctuary
    const wx = k.center.x + ux * 34;
    const wz = k.center.z + uz * 34;
    const wfBaseY = getTerrainHeight(k.center.x + ux * 26, k.center.z + uz * 26);
    const waterfallMat = createAccentMaterial('#38BDF8', 1.05, 0.76);
    const waterfall = new THREE.Mesh(geoBox, waterfallMat);
    waterfall.scale.set(5.2, 22.0, 1.4);
    waterfall.position.set(wx, wfBaseY + 10.5, wz);
    waterfall.rotation.y = yaw;
    group.add(waterfall);

    const pool = new THREE.Mesh(geoOctColumn, matTurquoise);
    pool.scale.set(6.2, 0.35, 6.2);
    pool.position.set(wx - ux * 3.5, wfBaseY + 0.15, wz - uz * 3.5);
    group.add(pool);

    // Tranquil bioluminescent cyan pathways
    addFloorConduit(group, k.gatePosition.x, k.gatePosition.z, k.center.x, k.center.z, 1.0, matIceCyan);
    addFloorConduit(group, k.center.x, k.center.z, k.relicPosition.x, k.relicPosition.z, 0.6, matTurquoise);

    const light = new THREE.PointLight('#38BDF8', 32, 65, 1.7);
    light.position.set(k.center.x, getTerrainHeight(k.center.x, k.center.z) + 16, k.center.z);
    group.add(light);

    addAtmosphericParticles(group, wx - ux * 3, wz - uz * 3, wfBaseY + 1.0, '#E0F2FE', 60, 12, 18);
    buildRelic(group, k, matIceCyan, matTurquoise);
  }

  // =========================================================================
  // KINGDOM 05 — THE FRONTIER OF IDEAS (OPEN INNOVATION)
  // =========================================================================
  function buildKingdom05(k) {
    const group = new THREE.Group();
    group.name = 'Kingdom05_FrontierOfIdeas';
    root.add(group);

    const { ux, uz, px, pz, yaw } = createKingdomAxis(k);
    const matViolet = createAccentMaterial('#8B5CF6', 1.3);
    const matPurple = createAccentMaterial('#A855F7', 1.35);
    const matRoyalBlue = createAccentMaterial('#3B82F6', 1.15);

    // Twin Canted Obelisk Gateway (matching gate colliders)
    const glx = k.gatePosition.x + px * 11.5;
    const glz = k.gatePosition.z + pz * 11.5;
    const grx = k.gatePosition.x - px * 11.5;
    const grz = k.gatePosition.z - pz * 11.5;

    const lObelisk = addGroundedCylinder(group, glx, glz, 2.5, 18, matObsidianStone);
    const rObelisk = addGroundedCylinder(group, grx, grz, 2.5, 18, matObsidianStone);
    for (const ob of [lObelisk, rObelisk]) {
      const tip = new THREE.Mesh(geoHexSpire, matPurple);
      tip.scale.set(2.5, 7.5, 2.5);
      tip.position.set(ob.mesh.position.x, ob.topY + 3.7, ob.mesh.position.z);
      group.add(tip);
    }

    const gateY = getTerrainHeight(k.gatePosition.x, k.gatePosition.z);
    const frontierBeam = new THREE.Mesh(geoBox, matViolet);
    frontierBeam.scale.set(23.5, 0.7, 1.4);
    frontierBeam.position.set(k.gatePosition.x, gateY + 15.2, k.gatePosition.z);
    frontierBeam.rotation.y = yaw;
    group.add(frontierBeam);

    // Grand Innovation Spire Monument at keepPos + Physically Grounded Canted Monoliths
    const kx = k.center.x + ux * 21.5;
    const kz = k.center.z + uz * 21.5;
    const spireBase = addGroundedCylinder(group, kx, kz, 4.2, 24, matIndigoSlate);

    // 4 Grounded Canted Stone Monoliths leaning inward around the Spire Apex
    for (let m = 0; m < 4; m++) {
      const ang = (m / 4) * Math.PI * 2 + Math.PI * 0.25;
      const mx = kx + Math.cos(ang) * 7.2;
      const mz = kz + Math.sin(ang) * 7.2;
      const mBase = getTerrainHeight(mx, mz);
      const monolith = new THREE.Mesh(geoBox, matObsidianStone);
      monolith.scale.set(2.2, 18.0, 2.2);
      monolith.position.set(mx, mBase + 7.5, mz);
      monolith.lookAt(kx, mBase + 22, kz);
      monolith.rotateX(Math.PI * 0.5);
      group.add(monolith);
    }

    // Suspended Angular Stone & Amethyst Shards orbiting above the Innovation Spire
    const shardPivot = new THREE.Group();
    shardPivot.position.set(kx, spireBase.topY + 9.5, kz);
    group.add(shardPivot);

    const centralShard = new THREE.Mesh(geoCrystal, matPurple);
    centralShard.scale.set(2.3, 4.8, 2.3);
    shardPivot.add(centralShard);
    animatedFloaters.push({ mesh: centralShard, baseY: 0, amp: 1.1, speed: 1.6, phase: 0 });

    for (let s = 0; s < 6; s++) {
      const a = (s / 6) * Math.PI * 2;
      const shard = new THREE.Mesh(geoCrystal, s % 2 === 0 ? matObsidianStone : matRoyalBlue);
      shard.scale.set(1.1, 2.4, 1.1);
      shard.position.set(Math.cos(a) * 6.2, (s % 2 === 0 ? 1.4 : -1.2), Math.sin(a) * 6.2);
      shard.rotation.set(0.35, a, 0.25);
      shardPivot.add(shard);
    }
    animatedSpinners.push({ mesh: shardPivot, rx: 0, ry: 0.42, rz: 0 });

    // Ancient Spire Libraries (matching rear bastion colliders)
    for (const side of [1, -1]) {
      const bx = k.center.x + ux * 16.5 + px * 18.0 * side;
      const bz = k.center.z + uz * 16.5 + pz * 18.0 * side;
      const lib = addGroundedCylinder(group, bx, bz, 3.4, 21, matNavyMasonry);
      const steepRoof = new THREE.Mesh(geoHexSpire, matObsidianStone);
      steepRoof.scale.set(4.1, 13.0, 4.1);
      steepRoof.position.set(bx, lib.topY + 6.4, bz);
      group.add(steepRoof);

      const lancet = new THREE.Mesh(geoBox, matViolet);
      lancet.scale.set(0.45, 11.5, 3.8);
      lancet.position.set(bx, lib.baseY + 10.5, bz);
      lancet.rotation.y = yaw;
      group.add(lancet);
    }

    // Swirling violet/blue floor energy conduits
    addFloorConduit(group, k.gatePosition.x, k.gatePosition.z, k.center.x, k.center.z, 1.0, matViolet);
    addFloorConduit(group, k.center.x, k.center.z, kx, kz, 0.8, matPurple);
    addFloorConduit(group, k.center.x, k.center.z, k.relicPosition.x, k.relicPosition.z, 0.55, matRoyalBlue);

    const light = new THREE.PointLight('#A855F7', 34, 65, 1.7);
    light.position.set(k.center.x, getTerrainHeight(k.center.x, k.center.z) + 16, k.center.z);
    group.add(light);

    addAtmosphericParticles(group, k.center.x, k.center.z, getTerrainHeight(k.center.x, k.center.z) + 2, '#A855F7', 65, 25, 28);
    buildRelic(group, k, matViolet, matPurple);
  }

  // Construct all 5 distinct Kingdoms
  const builders = {
    'agentic-ai': buildKingdom01,
    'smart-mumbai': buildKingdom02,
    fintech: buildKingdom03,
    healthtech: buildKingdom04,
    'open-innovation': buildKingdom05,
  };

  for (let i = 0; i < KINGDOM_DEFS.length; i++) {
    const k = KINGDOM_DEFS[i];
    if (builders[k.id]) {
      builders[k.id](k);
    }
  }

  function setEmissiveBoost(boost) {
    const safeBoost = Number.isFinite(boost) ? Math.max(0.25, Math.min(2.5, boost)) : 1.0;
    currentEmissiveBoost = safeBoost;
    for (let i = 0; i < emissiveMaterials.length; i++) {
      const mat = emissiveMaterials[i];
      const base = mat.userData.baseEmissiveIntensity ?? 1.0;
      mat.emissiveIntensity = base * safeBoost;
    }
  }

  function markRelicCollected(id) {
    const entry = relicRegistry.get(id);
    if (!entry || entry.collected) return;
    entry.collected = true;

    // Transform relic visually into calm attuned pale-icy resonance
    entry.crystalMat.color.set('#E0F2FE');
    entry.crystalMat.emissive.set('#38BDF8');
    entry.crystalMat.userData.baseEmissiveIntensity = 0.45;
    entry.crystalMat.emissiveIntensity = 0.45 * currentEmissiveBoost;

    entry.frame.material.emissiveIntensity = 0.3 * currentEmissiveBoost;
    entry.frame.material.userData.baseEmissiveIntensity = 0.3;
    entry.beaconMat.opacity = 0.05;
  }

  function update(dt = 0.016, elapsed = 0) {
    const safeDt = Number.isFinite(dt) ? Math.min(0.1, Math.max(0, dt)) : 0.016;
    const safeElapsed = Number.isFinite(elapsed) ? elapsed : 0;

    for (let i = 0; i < animatedSpinners.length; i++) {
      const s = animatedSpinners[i];
      s.mesh.rotation.x += s.rx * safeDt;
      s.mesh.rotation.y += s.ry * safeDt;
      s.mesh.rotation.z += s.rz * safeDt;
    }

    for (let i = 0; i < animatedTurbines.length; i++) {
      const t = animatedTurbines[i];
      t.rotor.rotation.z -= t.speed * safeDt;
    }

    for (let i = 0; i < animatedFloaters.length; i++) {
      const f = animatedFloaters[i];
      f.mesh.position.y =
        f.baseY + Math.sin(safeElapsed * f.speed + f.phase) * f.amp;
    }

    for (let i = 0; i < animatedPillars.length; i++) {
      const p = animatedPillars[i];
      const pulse = 0.78 + 0.32 * Math.sin(safeElapsed * 2.1 + p.phase);
      const h = p.baseH * pulse;
      p.mesh.scale.y = h;
      p.mesh.position.y = p.baseY + h * 0.5;
    }

    for (let i = 0; i < animatedParticles.length; i++) {
      const ps = animatedParticles[i];
      const posAttr = ps.points.geometry.getAttribute('position');
      for (let j = 0; j < posAttr.count; j++) {
        let y = posAttr.getY(j) + ps.speed * safeDt;
        if (y > ps.baseY + ps.maxRise) {
          y = ps.baseY;
        }
        posAttr.setY(j, y);
      }
      posAttr.needsUpdate = true;
    }

    relicRegistry.forEach((entry) => {
      if (entry.collected) {
        entry.crystal.position.y += (2.15 - entry.crystal.position.y) * Math.min(1, safeDt * 4);
        entry.crystal.rotation.y += 0.35 * safeDt;
        entry.frame.position.y = entry.crystal.position.y;
        entry.frame.rotation.y -= 0.25 * safeDt;
      } else {
        const bob = Math.sin(safeElapsed * 2.2 + entry.phase) * 0.35;
        entry.crystal.position.y = 3.25 + bob;
        entry.crystal.rotation.y += 1.25 * safeDt;
        entry.frame.position.y = 3.25 + bob;
        entry.frame.rotation.y -= 0.85 * safeDt;
        entry.frame.rotation.x = Math.sin(safeElapsed * 1.1 + entry.phase) * 0.25;
      }
    });
  }

  return {
    kingdoms: KINGDOM_DEFS,
    markRelicCollected,
    setEmissiveBoost,
    update,
  };
}
