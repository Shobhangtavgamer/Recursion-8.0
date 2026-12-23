// Pure ES Module — ZERO Three.js or DOM imports (runs natively in Node & Browser)

export const WORLD_BOUNDS = Object.freeze({
  minX: -240,
  maxX: 240,
  minZ: -240,
  maxZ: 240,
  waterLevel: -2.4,
});

export const SPAWN_POINT = Object.freeze({
  x: 0,
  z: 16,
  yaw: 0,
});

export const KINGDOM_DEFS = [
  {
    id: 'agentic-ai',
    number: '01',
    kingdomTitle: 'THE REALM OF INTELLIGENCE',
    trackLabel: 'AGENTIC AI & AUTOMATION',
    motto: 'Autonomous Reason Forged in Living Stone.',
    colorPrimary: '#2563EB',
    colorSecondary: '#22D3EE',
    colorDeep: '#1E1B4B',
    center: { x: 0, z: -135 },
    gatePosition: { x: 0, z: -100 },
    triggerRadius: 22,
    plateauRadius: 32,
    relicPosition: { x: 14, z: -124 },
    relicTitle: 'Astrolabe Prism of Autonomous Reason',
    description:
      'Rising from the northern glacial crags, the Realm of Intelligence fuses gothic obsidian stone towers with luminous neural conduits and counter-rotating astrolabe spires. Builders here architect multi-agent systems, verifiable automation pipelines, and real-time reasoning engines that act reliably in complex worlds.',
    themes: [
      'Multi-agent orchestration workflows with verifiable tool execution and audit trails',
      'Autonomous engineering, operations, and research copilots with strict latency guardrails',
      'Multimodal perception-to-action automation and privacy-first on-device intelligence',
    ],
    stack: ['Python', 'TypeScript', 'Agent SDKs', 'RAG & Eval', 'WebGPU / Local Models'],
  },
  {
    id: 'smart-mumbai',
    number: '02',
    kingdomTitle: 'THE GREEN METROPOLIS',
    trackLabel: 'SMART MUMBAI – URBAN & CLIMATE',
    motto: 'Resilient Tides, Living Infrastructure.',
    colorPrimary: '#10B981',
    colorSecondary: '#14B8A6',
    colorDeep: '#0B2942',
    center: { x: 132, z: -40 },
    gatePosition: { x: 96, z: -28 },
    triggerRadius: 22,
    plateauRadius: 32,
    relicPosition: { x: 118, z: -56 },
    relicTitle: 'Tidal Keystone of the Emerald Coast',
    description:
      'Anchored along the eastern tidal bay behind cable-stayed sea-link pylons, the Green Metropolis reimagines coastal Mumbai as a thriving ecological fortress. Vertical sky-garden towers, offshore wind turbines, and mangrove seawalls inspire civic and climate systems built for millions.',
    themes: [
      'Monsoon flood intelligence, coastal resilience mapping, and micro-climate early warning',
      'Multimodal transit optimization, smart grid load balancing, and zero-waste civic logistics',
      'Air-quality, water-network, and citizen infrastructure platforms grounded in real Mumbai workflows',
    ],
    stack: ['React / Next.js', 'PostGIS', 'IoT / MQTT', 'Time-Series ML', 'FastAPI'],
  },
  {
    id: 'fintech',
    number: '03',
    kingdomTitle: 'THE CITADEL OF VALUE',
    trackLabel: 'FINTECH & DIGITAL PAYMENTS',
    motto: 'Immutable Ledgers, Instant Settlement.',
    colorPrimary: '#E11D48',
    colorSecondary: '#7C3AED',
    colorDeep: '#3B82F6',
    center: { x: 86, z: 118 },
    gatePosition: { x: 62, z: 85 },
    triggerRadius: 22,
    plateauRadius: 32,
    relicPosition: { x: 98, z: 102 },
    relicTitle: 'Crimson Monolith of Verifiable Trust',
    description:
      'Carved from dark midnight monoliths inlaid with glowing crimson and violet settlement conduits, the Citadel of Value safeguards high-velocity commerce. Engineers here forge fraud-proof payment rails, real-time risk engines, and inclusive financial infrastructure.',
    themes: [
      'Millisecond payment anomaly detection, synthetic-fraud defense, and risk scoring engines',
      'Programmable UPI/digital payment workflows, micro-merchant treasury, and automated reconciliation',
      'Transparent credit underwriting, cross-border settlement rails, and verifiable financial compliance',
    ],
    stack: ['TypeScript', 'PostgreSQL', 'Kafka / Redis', 'Payment APIs', 'Python / Rust'],
  },
  {
    id: 'healthtech',
    number: '04',
    kingdomTitle: 'THE SANCTUARY OF LIFE',
    trackLabel: 'HEALTHTECH',
    motto: 'Precision Care Where Breath Meets Crystal.',
    colorPrimary: '#38BDF8',
    colorSecondary: '#2DD4BF',
    colorDeep: '#0284C7',
    center: { x: -88, z: 118 },
    gatePosition: { x: -64, z: 85 },
    triggerRadius: 22,
    plateauRadius: 32,
    relicPosition: { x: -102, z: 102 },
    relicTitle: 'Bioluminescent Caduceus Shard',
    description:
      'Nestled among tranquil south-western alpine peaks beside cascading glacier waters, the Sanctuary of Life pairs crystalline research halls with bioluminescent pathways. Innovators here build clinical triage intelligence, accessible diagnostics, and patient-first care networks.',
    themes: [
      'Assistive clinical triage, diagnostic imaging workflows, and longitudinal patient summaries',
      'Low-bandwidth preventive care, multilingual patient navigation, and remote vitals monitoring',
      'Hospital resource coordination, emergency response routing, and privacy-preserving health records',
    ],
    stack: ['Python', 'FHIR / HL7', 'React Native / PWA', 'Vision & Biosignal ML', 'FastAPI'],
  },
  {
    id: 'open-innovation',
    number: '05',
    kingdomTitle: 'THE FRONTIER OF IDEAS',
    trackLabel: 'OPEN INNOVATION',
    motto: 'Uncharted Horizons Beyond Every Boundary.',
    colorPrimary: '#8B5CF6',
    colorSecondary: '#A855F7',
    colorDeep: '#3B82F6',
    center: { x: -134, z: -42 },
    gatePosition: { x: -98, z: -30 },
    triggerRadius: 22,
    plateauRadius: 32,
    relicPosition: { x: -120, z: -58 },
    relicTitle: 'Horizon Spire of Unbound Invention',
    description:
      'Perched atop dramatic western crags where ancient spire libraries frame canted monoliths and suspended stone shards, the Frontier of Ideas welcomes bold category-defying creations across developer tools, spatial computing, security, accessibility, and scientific discovery.',
    themes: [
      'Next-generation developer tools, compilers, debugging runtimes, and collaborative workspaces',
      'Interactive 3D/spatial simulations, assistive accessibility breakthroughs, and educational tools',
      'Cybersecurity defense primitives, scientific computing engines, and radical wildcard prototypes',
    ],
    stack: ['Rust / Go', 'WebGL / Three.js', 'WebAssembly', 'TypeScript', 'Systems & Hardware'],
  },
];

// Royal road network radiating from the Central Crossroads Plaza (0, 8) to every Kingdom gate and plaza
export const ROAD_PATHS = [
  {
    id: 'road-north',
    kingdomId: 'agentic-ai',
    width: 6.4,
    points: [
      { x: 0, z: 18 },
      { x: 0, z: 0 },
      { x: 0, z: -100 },
      { x: 0, z: -135 },
    ],
  },
  {
    id: 'road-east',
    kingdomId: 'smart-mumbai',
    width: 6.4,
    points: [
      { x: 0, z: 8 },
      { x: 96, z: -28 },
      { x: 132, z: -40 },
    ],
  },
  {
    id: 'road-southeast',
    kingdomId: 'fintech',
    width: 6.4,
    points: [
      { x: 0, z: 8 },
      { x: 62, z: 85 },
      { x: 86, z: 118 },
    ],
  },
  {
    id: 'road-southwest',
    kingdomId: 'healthtech',
    width: 6.4,
    points: [
      { x: 0, z: 8 },
      { x: -64, z: 85 },
      { x: -88, z: 118 },
    ],
  },
  {
    id: 'road-west',
    kingdomId: 'open-innovation',
    width: 6.4,
    points: [
      { x: 0, z: 8 },
      { x: -98, z: -30 },
      { x: -134, z: -42 },
    ],
  },
];

// Five arched medieval-futuristic stone bridges spanning the two mainland rivers along each royal road
export const BRIDGE_SPANS = [
  {
    id: 'bridge-north',
    kingdomId: 'agentic-ai',
    ax: 0,
    az: -34,
    bx: 0,
    bz: -70,
    halfWidth: 7.6,
    archLift: 2.7,
    accentHex: '#22D3EE',
  },
  {
    id: 'bridge-east',
    kingdomId: 'smart-mumbai',
    ax: 51.84,
    az: -11.44,
    bx: 84.48,
    bz: -23.68,
    halfWidth: 7.8,
    archLift: 2.5,
    accentHex: '#10B981',
  },
  {
    id: 'bridge-southeast',
    kingdomId: 'fintech',
    ax: 32.24,
    az: 48.04,
    bx: 52.08,
    bz: 72.68,
    halfWidth: 7.8,
    archLift: 2.4,
    accentHex: '#E11D48',
  },
  {
    id: 'bridge-southwest',
    kingdomId: 'healthtech',
    ax: -33.28,
    az: 48.04,
    bx: -53.76,
    bz: 72.68,
    halfWidth: 7.8,
    archLift: 2.6,
    accentHex: '#38BDF8',
  },
  {
    id: 'bridge-west',
    kingdomId: 'open-innovation',
    ax: -52.92,
    az: -12.52,
    bx: -86.24,
    bz: -25.44,
    halfWidth: 7.8,
    archLift: 2.8,
    accentHex: '#A855F7',
  },
];

// Two river channels winding from the western gorges to the eastern coastal bay (crossed cleanly by BRIDGE_SPANS)
const NORTH_RIVER_POINTS = [
  { x: -245, z: -88 },
  { x: -165, z: -84 },
  { x: -112, z: -76 },
  { x: -69.58, z: -18.98 },
  { x: -35, z: -44 },
  { x: 0, z: -52 },
  { x: 36, z: -43 },
  { x: 68.16, z: -17.56 },
  { x: 112, z: 6 },
  { x: 162, z: 16 },
  { x: 245, z: 14 },
];

const SOUTH_RIVER_POINTS = [
  { x: -245, z: 68 },
  { x: -148, z: 66 },
  { x: -94, z: 56 },
  { x: -43.52, z: 60.36 },
  { x: 0, z: 72 },
  { x: 42.16, z: 60.36 },
  { x: 96, z: 44 },
  { x: 158, z: 28 },
  { x: 245, z: 22 },
];

const PLATEAU_ELEVATIONS = {
  'agentic-ai': { centerH: 9.0, gateH: 6.8 },
  'smart-mumbai': { centerH: 3.6, gateH: 4.2 },
  fintech: { centerH: 8.2, gateH: 6.4 },
  healthtech: { centerH: 11.4, gateH: 8.2 },
  'open-innovation': { centerH: 12.4, gateH: 9.0 },
};

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function hash2D(ix, iz) {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function valueNoise2D(x, z) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);

  const v00 = hash2D(ix, iz);
  const v10 = hash2D(ix + 1, iz);
  const v01 = hash2D(ix, iz + 1);
  const v11 = hash2D(ix + 1, iz + 1);

  const a = v00 + (v10 - v00) * ux;
  const b = v01 + (v11 - v01) * ux;
  return (a + (b - a) * uz) * 2 - 1;
}

function fbm2D(x, z, octaves = 4) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise2D(x * freq, z * freq);
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return sum / norm;
}

function ridgedNoise2D(x, z, octaves = 3) {
  let sum = 0;
  let amp = 0.55;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    const n = 1 - Math.abs(valueNoise2D(x * freq, z * freq));
    sum += amp * (n * n);
    norm += amp;
    amp *= 0.5;
    freq *= 2.11;
  }
  return sum / norm;
}

function distToSegment(px, pz, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const lenSq = vx * vx + vz * vz;
  if (lenSq <= 1e-8) {
    return { dist: Math.hypot(px - ax, pz - az), t: 0 };
  }
  const t = clamp01(((px - ax) * vx + (pz - az) * vz) / lenSq);
  const cx = ax + vx * t;
  const cz = az + vz * t;
  return { dist: Math.hypot(px - cx, pz - cz), t };
}

function minDistToPolyline(px, pz, points) {
  let minD = Infinity;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const { dist } = distToSegment(px, pz, a.x, a.z, b.x, b.z);
    if (dist < minD) minD = dist;
  }
  return minD;
}

export function getRiverDistance(x, z) {
  const d1 = minDistToPolyline(x, z, NORTH_RIVER_POINTS);
  const d2 = minDistToPolyline(x, z, SOUTH_RIVER_POINTS);
  return d1 < d2 ? d1 : d2;
}

export function getRoadInfluence(x, z) {
  let best = 0;

  // Central Crossroads Citadel Plaza covers (0, 0) through SPAWN_POINT (0, 16)
  const hubDist = Math.hypot(x, (z - 7) * 0.82);
  const hubWeight = 1 - smoothstep(14, 24, hubDist);
  if (hubWeight > best) best = hubWeight;

  for (let r = 0; r < ROAD_PATHS.length; r++) {
    const road = ROAD_PATHS[r];
    const d = minDistToPolyline(x, z, road.points);
    const w = 1 - smoothstep(road.width * 0.55, road.width * 1.45, d);
    if (w > best) best = w;
  }

  return best;
}

function computeRoadTargetHeight(x, z) {
  // Smooth elevation profile from Crossroads Overlook (+6.0) toward each Kingdom gate & plateau
  let weightedH = 0;
  let totalW = 0;

  const hubDist = Math.hypot(x, (z - 7) * 0.82);
  const hubW = 1 - smoothstep(12, 28, hubDist);
  if (hubW > 0) {
    const daisLift = (1 - smoothstep(0, 10, Math.hypot(x, z))) * 0.65;
    weightedH += (5.8 + daisLift) * hubW;
    totalW += hubW;
  }

  for (let i = 0; i < KINGDOM_DEFS.length; i++) {
    const k = KINGDOM_DEFS[i];
    const elev = PLATEAU_ELEVATIONS[k.id];
    const seg1 = distToSegment(x, z, 0, 8, k.gatePosition.x, k.gatePosition.z);
    const w1 = 1 - smoothstep(4, 13, seg1.dist);
    if (w1 > 0) {
      const h1 = lerp(5.8, elev.gateH, smoothstep(0.05, 0.95, seg1.t));
      weightedH += h1 * w1;
      totalW += w1;
    }

    const seg2 = distToSegment(x, z, k.gatePosition.x, k.gatePosition.z, k.center.x, k.center.z);
    const w2 = 1 - smoothstep(5, 16, seg2.dist);
    if (w2 > 0) {
      const h2 = lerp(elev.gateH, elev.centerH, smoothstep(0, 1, seg2.t));
      weightedH += h2 * w2;
      totalW += w2;
    }
  }

  return totalW > 1e-5 ? weightedH / totalW : 4.5;
}

export function getTerrainHeight(x, z) {
  const sx = Number.isFinite(x) ? x : 0;
  const sz = Number.isFinite(z) ? z : 0;

  // 1. Base continuous dark-fantasy mainland relief (always >= +2.0 inland before rivers/bay)
  const macroHills = fbm2D(sx * 0.011 + 3.7, sz * 0.011 - 5.1, 4);
  const mediumDetail = fbm2D(sx * 0.034 - 11.2, sz * 0.034 + 7.4, 3);
  let h = 3.9 + macroHills * 3.1 + mediumDetail * 0.85;

  // 2. Outer dramatic mountain amphitheater (opening eastward into the Arabian Sea bay for Smart Mumbai)
  const radialDist = Math.hypot(sx, sz);
  const eastBayOpening =
    smoothstep(95, 165, sx) * (1 - smoothstep(65, 135, Math.abs(sz + 18)));
  const mountainRingMask =
    smoothstep(148, 226, radialDist) * (1 - eastBayOpening * 0.92);

  if (mountainRingMask > 0) {
    const peaks = ridgedNoise2D(sx * 0.018 + 1.9, sz * 0.018 + 4.3, 4);
    h += mountainRingMask * (12.0 + peaks * 34.0);
  }

  // Alpine massif behind HealthTech (South-West) & North AI Citadel peaks
  const swAlpineMask = 1 - smoothstep(22, 68, Math.hypot(sx + 116, sz - 162));
  if (swAlpineMask > 0) {
    const crag = ridgedNoise2D(sx * 0.025, sz * 0.025, 3);
    h += swAlpineMask * (15.0 + crag * 20.0);
  }

  const northPeakMask = 1 - smoothstep(24, 72, Math.hypot(sx, sz + 192));
  if (northPeakMask > 0) {
    const crag = ridgedNoise2D(sx * 0.024 + 9.1, sz * 0.024, 3);
    h += northPeakMask * (16.0 + crag * 22.0);
  }

  // 3. Central Crossroads Citadel Overlook terrace around (0, 0) & SPAWN_POINT (0, 16)
  const hubRadius = Math.hypot(sx, (sz - 6) * 0.8);
  const hubFlatten = 1 - smoothstep(15, 34, hubRadius);
  if (hubFlatten > 0) {
    const overlookLift = (1 - smoothstep(0, 10, Math.hypot(sx, sz))) * 0.7;
    h = lerp(h, 5.85 + overlookLift, hubFlatten);
  }

  // 4. Five terraced Kingdom plateaus & gateway ramps
  for (let i = 0; i < KINGDOM_DEFS.length; i++) {
    const k = KINGDOM_DEFS[i];
    const elev = PLATEAU_ELEVATIONS[k.id];

    const dCenter = Math.hypot(sx - k.center.x, sz - k.center.z);
    const plateauMask = 1 - smoothstep(k.plateauRadius - 4, k.plateauRadius + 16, dCenter);
    if (plateauMask > 0) {
      const microStone = valueNoise2D(sx * 0.09, sz * 0.09) * 0.08;
      h = lerp(h, elev.centerH + microStone, plateauMask);
    }

    const gateSeg = distToSegment(
      sx,
      sz,
      k.gatePosition.x,
      k.gatePosition.z,
      k.center.x,
      k.center.z
    );
    const gateMask = 1 - smoothstep(11, 24, gateSeg.dist);
    if (gateMask > 0) {
      const targetGateH = lerp(elev.gateH, elev.centerH, smoothstep(0, 0.85, gateSeg.t));
      h = lerp(h, targetGateH, gateMask * 0.92);
    }
  }

  // 5. Royal paved stone road splines connecting Crossroads to all 5 gates
  const roadInf = getRoadInfluence(sx, sz);
  if (roadInf > 0.01) {
    const roadTarget = computeRoadTargetHeight(sx, sz);
    h = lerp(h, roadTarget, roadInf * 0.88);
  }

  // 6. Eastern Coastal Bay (Arabian Sea waterfront east of Smart Mumbai, x > 165)
  const bayCoastX =
    166 +
    Math.sin(sz * 0.032) * 8.5 +
    valueNoise2D(sx * 0.025, sz * 0.025) * 6.0;
  const bayWindowZ = 1 - smoothstep(92, 148, Math.abs(sz + 16));
  if (bayWindowZ > 0 && sx > bayCoastX - 18) {
    const oceanBlend = smoothstep(bayCoastX - 14, bayCoastX + 34, sx) * bayWindowZ;
    const seabed = -6.8 + valueNoise2D(sx * 0.04, sz * 0.04) * 0.7;
    h = lerp(h, seabed, oceanBlend);
  }

  // 7. Winding mainland river channels (carved cleanly below waterLevel = -2.4, spanned by BRIDGE_SPANS)
  const riverDist = getRiverDistance(sx, sz);
  const riverMeanderWidth = 6.2 + valueNoise2D(sx * 0.05, sz * 0.05) * 0.8;
  if (riverDist < riverMeanderWidth + 9.0) {
    const channelMask = 1 - smoothstep(riverMeanderWidth * 0.45, riverMeanderWidth + 7.5, riverDist);
    const riverbedH = -4.65 + valueNoise2D(sx * 0.08, sz * 0.08) * 0.35;
    h = lerp(h, riverbedH, channelMask);
  }

  return h;
}

export function getBridgeHeight(x, z) {
  if (!Number.isFinite(x) || !Number.isFinite(z)) return null;

  let highestDeck = null;

  for (let i = 0; i < BRIDGE_SPANS.length; i++) {
    const b = BRIDGE_SPANS[i];
    const vx = b.bx - b.ax;
    const vz = b.bz - b.az;
    const len = Math.hypot(vx, vz);
    if (len <= 1e-6) continue;

    const ux = vx / len;
    const uz = vz / len;
    const dx = x - b.ax;
    const dz = z - b.az;

    const along = dx * ux + dz * uz;
    if (along < 0 || along > len) continue;

    const lateral = Math.abs(-dx * uz + dz * ux);
    if (lateral > b.halfWidth) continue;

    const t = along / len;
    const hA = getTerrainHeight(b.ax, b.az);
    const hB = getTerrainHeight(b.bx, b.bz);
    const baseGrade = hA + (hB - hA) * t;
    const arch = Math.sin(Math.PI * t) * b.archLift;
    const deckH = baseGrade + arch;

    if (highestDeck === null || deckH > highestDeck) {
      highestDeck = deckH;
    }
  }

  return highestDeck;
}

export function getWalkableHeight(x, z) {
  const terrainH = getTerrainHeight(x, z);
  const bridgeH = getBridgeHeight(x, z);
  return bridgeH !== null && bridgeH > terrainH ? bridgeH : terrainH;
}

export function getTerrainNormal(x, z) {
  const eps = 0.5;
  const hL = getTerrainHeight(x - eps, z);
  const hR = getTerrainHeight(x + eps, z);
  const hD = getTerrainHeight(x, z - eps);
  const hU = getTerrainHeight(x, z + eps);

  const dhdx = (hR - hL) / (2 * eps);
  const dhdz = (hU - hD) / (2 * eps);
  const len = Math.hypot(dhdx, 1, dhdz) || 1;

  return {
    x: -dhdx / len,
    y: 1 / len,
    z: -dhdz / len,
  };
}

export function isPositionWalkable(x, z) {
  if (!Number.isFinite(x) || !Number.isFinite(z)) return false;
  if (
    x < WORLD_BOUNDS.minX ||
    x > WORLD_BOUNDS.maxX ||
    z < WORLD_BOUNDS.minZ ||
    z > WORLD_BOUNDS.maxZ
  ) {
    return false;
  }
  const h = getWalkableHeight(x, z);
  return h >= WORLD_BOUNDS.waterLevel - 0.35;
}

export function clampToWorldBounds(x, z, margin = 8) {
  const safeMargin = Number.isFinite(margin) ? Math.max(0, margin) : 8;
  const minX = WORLD_BOUNDS.minX + safeMargin;
  const maxX = WORLD_BOUNDS.maxX - safeMargin;
  const minZ = WORLD_BOUNDS.minZ + safeMargin;
  const maxZ = WORLD_BOUNDS.maxZ - safeMargin;

  const sx = Number.isFinite(x) ? x : 0;
  const sz = Number.isFinite(z) ? z : 0;

  return {
    x: sx < minX ? minX : sx > maxX ? maxX : sx,
    z: sz < minZ ? minZ : sz > maxZ ? maxZ : sz,
  };
}

function buildWorldColliders() {
  const list = [];

  const addCylinder = (id, x, z, radius, height = 16) => {
    const rx = Math.round(x * 100) / 100;
    const rz = Math.round(z * 100) / 100;
    const base = getTerrainHeight(rx, rz);
    list.push({
      id,
      type: 'cylinder',
      x: rx,
      z: rz,
      radius,
      minY: base - 2,
      maxY: base + height,
    });
  };

  const addBox = (id, x, z, halfX, halfZ, height = 16) => {
    const rx = Math.round(x * 100) / 100;
    const rz = Math.round(z * 100) / 100;
    const base = getTerrainHeight(rx, rz);
    list.push({
      id,
      type: 'box',
      x: rx,
      z: rz,
      halfX,
      halfZ,
      minY: base - 2,
      maxY: base + height,
    });
  };

  // Central Crossroads Sentinel Pillars (positioned in angular gaps well clear of (0,0), SPAWN_POINT (0,16), and all 5 roads)
  addCylinder('crossroads-sentinel-ne', 20, -22, 2.4, 14);
  addCylinder('crossroads-sentinel-nw', -20, -22, 2.4, 14);
  addBox('crossroads-monolith-south', 0, 35, 2.8, 2.2, 13);

  // Flanking Gateway Pylons & Rear Citadel Keep Towers for all 5 Kingdoms
  // (Mathematically aligned along each Kingdom's gate->center axis so gates, roads, centers, and relics remain 100% unobstructed)
  for (let i = 0; i < KINGDOM_DEFS.length; i++) {
    const k = KINGDOM_DEFS[i];
    const dx = k.center.x - k.gatePosition.x;
    const dz = k.center.z - k.gatePosition.z;
    const len = Math.hypot(dx, dz) || 1;
    const ux = dx / len;
    const uz = dz / len;
    const px = -uz;
    const pz = ux;

    // Twin gatehouse towers (11.5 units left & right of gatePosition, leaving a 17-unit clear ceremonial entrance!)
    addCylinder(
      `${k.id}-gate-pylon-left`,
      k.gatePosition.x + px * 11.5,
      k.gatePosition.z + pz * 11.5,
      2.8,
      18
    );
    addCylinder(
      `${k.id}-gate-pylon-right`,
      k.gatePosition.x - px * 11.5,
      k.gatePosition.z - pz * 11.5,
      2.8,
      18
    );

    // Grand Citadel Keep / Spire 21.5 units behind Kingdom center
    if (k.id === 'fintech') {
      addBox(
        `${k.id}-keep-vault`,
        k.center.x + ux * 21.5,
        k.center.z + uz * 21.5,
        4.6,
        4.6,
        28
      );
    } else {
      addCylinder(
        `${k.id}-keep-spire`,
        k.center.x + ux * 21.5,
        k.center.z + uz * 21.5,
        4.4,
        30
      );
    }

    // Rear-left and rear-right bastion towers (well behind center & far clear of relicPosition)
    addCylinder(
      `${k.id}-bastion-left`,
      k.center.x + ux * 16.5 + px * 18.0,
      k.center.z + uz * 16.5 + pz * 18.0,
      3.4,
      22
    );
    addCylinder(
      `${k.id}-bastion-right`,
      k.center.x + ux * 16.5 - px * 18.0,
      k.center.z + uz * 16.5 - pz * 18.0,
      3.4,
      22
    );
  }

  return list;
}

const WORLD_COLLIDERS = buildWorldColliders();

export function getColliders() {
  return WORLD_COLLIDERS;
}

export function resolveHorizontalCollision(
  x,
  z,
  prevX = x,
  prevZ = z,
  playerRadius = 0.8
) {
  let curX = Number.isFinite(x) ? x : 0;
  let curZ = Number.isFinite(z) ? z : 0;
  const safePrevX = Number.isFinite(prevX) ? prevX : curX;
  const safePrevZ = Number.isFinite(prevZ) ? prevZ : curZ;
  const r = Number.isFinite(playerRadius) && playerRadius >= 0 ? playerRadius : 0.8;

  let collided = false;

  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < WORLD_COLLIDERS.length; i++) {
      const c = WORLD_COLLIDERS[i];

      if (c.type === 'cylinder') {
        const minDist = (c.radius || 1) + r;
        const dx = curX - c.x;
        const dz = curZ - c.z;
        const distSq = dx * dx + dz * dz;

        if (distSq < minDist * minDist) {
          collided = true;
          if (distSq > 1e-8) {
            const dist = Math.sqrt(distSq);
            curX = c.x + (dx / dist) * minDist;
            curZ = c.z + (dz / dist) * minDist;
          } else {
            const pdx = safePrevX - c.x;
            const pdz = safePrevZ - c.z;
            const pDist = Math.hypot(pdx, pdz);
            if (pDist > 1e-6) {
              curX = c.x + (pdx / pDist) * minDist;
              curZ = c.z + (pdz / pDist) * minDist;
            } else {
              curX = c.x + minDist;
              curZ = c.z;
            }
          }
        }
      } else if (c.type === 'box') {
        const ex = (c.halfX || 1) + r;
        const ez = (c.halfZ || 1) + r;
        const dx = curX - c.x;
        const dz = curZ - c.z;
        const ox = ex - Math.abs(dx);
        const oz = ez - Math.abs(dz);

        if (ox > 0 && oz > 0) {
          collided = true;
          if (ox <= oz) {
            const signX =
              dx > 1e-6 ? 1 : dx < -1e-6 ? -1 : safePrevX >= c.x ? 1 : -1;
            curX = c.x + signX * ex;
          } else {
            const signZ =
              dz > 1e-6 ? 1 : dz < -1e-6 ? -1 : safePrevZ >= c.z ? 1 : -1;
            curZ = c.z + signZ * ez;
          }
        }
      }
    }
  }

  return { x: curX, z: curZ, collided };
}

export function findNearestKingdom(x, z) {
  const sx = Number.isFinite(x) ? x : 0;
  const sz = Number.isFinite(z) ? z : 0;

  let bestKingdom = KINGDOM_DEFS[0];
  let bestScore = Infinity;
  let bestGateDist = Infinity;
  let bestCenterDist = Infinity;

  for (let i = 0; i < KINGDOM_DEFS.length; i++) {
    const k = KINGDOM_DEFS[i];
    const dGate = Math.hypot(sx - k.gatePosition.x, sz - k.gatePosition.z);
    const dCenter = Math.hypot(sx - k.center.x, sz - k.center.z);
    const score = dGate < dCenter ? dGate : dCenter;

    if (score < bestScore) {
      bestScore = score;
      bestKingdom = k;
      bestGateDist = dGate;
      bestCenterDist = dCenter;
    }
  }

  const inGateZone = bestGateDist <= bestKingdom.triggerRadius;
  const inTerritory =
    inGateZone || bestCenterDist <= bestKingdom.plateauRadius + 8;

  return {
    kingdom: bestKingdom,
    distanceToGate: bestGateDist,
    distanceToCenter: bestCenterDist,
    inGateZone,
    inTerritory,
  };
}

export function createDiscoveryTracker(initialIds = []) {
  const discovered = new Set();

  if (Array.isArray(initialIds)) {
    for (let i = 0; i < initialIds.length; i++) {
      const id = initialIds[i];
      if (typeof id === 'string' && id.trim().length > 0) {
        discovered.add(id.trim());
      }
    }
  }

  return {
    discover(id) {
      if (typeof id !== 'string') return false;
      const clean = id.trim();
      if (!clean || discovered.has(clean)) return false;
      discovered.add(clean);
      return true;
    },
    has(id) {
      if (typeof id !== 'string') return false;
      return discovered.has(id.trim());
    },
    count() {
      return discovered.size;
    },
    total: KINGDOM_DEFS.length,
    list() {
      return Array.from(discovered);
    },
  };
}
