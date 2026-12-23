import type { HouseSigilId, HouseTrack } from '../types/hackathon';

export const HOUSE_TRACKS: HouseTrack[] = [
  {
    id: 'agentic-ai',
    code: 'KINGDOM // 01',
    houseName: 'The Realm of Intelligence',
    realmTitle: 'Agentic AI & Automation',
    motto: 'Autonomous Reason Forged in Living Stone.',
    emblemName: 'The Astrolabe Spire',
    accentHex: '#22D3EE',
    bounty: null,
    summary:
      'Architect multi-agent workflows, verifiable automation pipelines, and real-time reasoning engines built for reliability.',
    lore:
      'Rising from the northern glacial crags, the Realm of Intelligence fuses gothic obsidian stone towers with luminous neural conduits and counter-rotating astrolabe spires. Build verifiable AI systems that reason across complex workflows, respect latency budgets, and act reliably in the real world.',
    problemThemes: [
      'Multi-agent orchestration workflows with verifiable tool execution and audit trails',
      'Autonomous engineering, operations, and research copilots with strict latency guardrails',
      'Multimodal perception-to-action automation and privacy-first on-device intelligence',
    ],
    recommendedStack: ['Python', 'TypeScript', 'Agent SDKs', 'RAG & Eval', 'WebGPU / Local LLMs'],
  },
  {
    id: 'smart-mumbai',
    code: 'KINGDOM // 02',
    houseName: 'The Green Metropolis',
    realmTitle: 'Smart Mumbai – Urban & Climate',
    motto: 'Resilient Tides, Living Infrastructure.',
    emblemName: 'The Emerald Sea-Link',
    accentHex: '#10B981',
    bounty: null,
    summary:
      'Engineer coastal climate resilience, monsoon intelligence, sustainable urban transit, and civic systems for Mumbai.',
    lore:
      'Anchored along the eastern tidal bay behind cable-stayed sea-link pylons, the Green Metropolis reimagines coastal Mumbai as a thriving ecological fortress. Vertical sky-garden towers, offshore wind turbines, and mangrove seawalls inspire civic and climate platforms built for millions.',
    problemThemes: [
      'Monsoon flood intelligence, coastal resilience mapping, and micro-climate early warning',
      'Multimodal transit optimization, smart grid load balancing, and zero-waste civic logistics',
      'Air-quality, water-network, and citizen infrastructure platforms grounded in real Mumbai workflows',
    ],
    recommendedStack: ['React / Next.js', 'PostGIS', 'IoT / MQTT', 'Time-Series ML', 'FastAPI'],
  },
  {
    id: 'fintech',
    code: 'KINGDOM // 03',
    houseName: 'The Citadel of Value',
    realmTitle: 'FinTech & Digital Payments',
    motto: 'Immutable Ledgers, Instant Settlement.',
    emblemName: 'The Crimson Monolith',
    accentHex: '#E11D48',
    bounty: null,
    summary:
      'Forge real-time payment rails, millisecond fraud defense, micro-merchant treasury intelligence, and transparent credit.',
    lore:
      'Carved from dark midnight monoliths inlaid with glowing crimson and violet settlement conduits, the Citadel of Value safeguards high-velocity commerce. Design financial infrastructure that empowers underserved merchants, detects anomalies in milliseconds, and simplifies complex digital payments.',
    problemThemes: [
      'Millisecond payment anomaly detection, synthetic-fraud defense, and risk scoring engines',
      'Programmable UPI & digital payment workflows, micro-merchant bookkeeping, and automated reconciliation',
      'Transparent credit underwriting, cross-border settlement rails, and verifiable financial compliance',
    ],
    recommendedStack: ['TypeScript', 'PostgreSQL', 'Kafka / Redis', 'Payment APIs', 'Python / Rust'],
  },
  {
    id: 'healthtech',
    code: 'KINGDOM // 04',
    houseName: 'The Sanctuary of Life',
    realmTitle: 'HealthTech',
    motto: 'Precision Care Where Breath Meets Crystal.',
    emblemName: 'The Alpine Caduceus',
    accentHex: '#38BDF8',
    bounty: null,
    summary:
      'Build clinical triage intelligence, accessible diagnostic workflows, and patient-first care networks for real communities.',
    lore:
      'Nestled among tranquil south-western alpine peaks beside cascading glacier waters, the Sanctuary of Life pairs crystalline research halls with bioluminescent pathways. Innovators here craft preventive health tools, multilingual patient navigation, and clinical systems that save critical minutes.',
    problemThemes: [
      'Assistive clinical triage, diagnostic imaging workflows, and longitudinal patient summaries',
      'Low-bandwidth preventive care, multilingual patient navigation, and remote vitals monitoring',
      'Hospital resource coordination, emergency response routing, and privacy-preserving health records',
    ],
    recommendedStack: ['Python', 'FHIR / HL7', 'React Native / PWA', 'Vision & Biosignal ML', 'FastAPI'],
  },
  {
    id: 'open-innovation',
    code: 'KINGDOM // 05',
    houseName: 'The Frontier of Ideas',
    realmTitle: 'Open Innovation',
    motto: 'Uncharted Horizons Beyond Every Boundary.',
    emblemName: 'The Horizon Spire',
    accentHex: '#A855F7',
    bounty: null,
    summary:
      'Ship bold category-defying creations across developer tools, spatial computing, cybersecurity, and scientific software.',
    lore:
      'Perched atop dramatic western crags where ancient spire libraries frame canted monoliths and suspended stone shards, the Frontier of Ideas welcomes fearless builders tackling unsolved engineering frontiers that transcend single-domain boundaries.',
    problemThemes: [
      'Next-generation developer tools, compilers, debugging runtimes, and collaborative workspaces',
      'Interactive 3D/spatial simulations, assistive accessibility breakthroughs, and educational engines',
      'Cybersecurity defense primitives, scientific computing engines, and radical wildcard prototypes',
    ],
    recommendedStack: ['Rust / Go', 'WebGL / Three.js', 'WebAssembly', 'TypeScript', 'Systems & Hardware'],
  },
];

/**
 * Resolves any 3D Kingdom ID, track label, number, or legacy house ID to a valid HouseSigilId.
 */
export function resolveTrackToHouseId(raw?: string | number | null): HouseSigilId {
  if (raw === null || raw === undefined) return 'agentic-ai';
  const norm = String(raw).trim().toLowerCase();
  if (
    norm === 'agentic-ai' ||
    norm === 'aethelgard' ||
    norm === '1' ||
    norm === '01' ||
    norm.includes('agentic') ||
    norm.includes('intelligence')
  ) {
    return 'agentic-ai';
  }
  if (
    norm === 'smart-mumbai' ||
    norm === 'verdant' ||
    norm === '2' ||
    norm === '02' ||
    norm.includes('mumbai') ||
    norm.includes('green') ||
    norm.includes('climate')
  ) {
    return 'smart-mumbai';
  }
  if (
    norm === 'fintech' ||
    norm === 'solarix' ||
    norm === '3' ||
    norm === '03' ||
    norm.includes('fintech') ||
    norm.includes('payment') ||
    norm.includes('value')
  ) {
    return 'fintech';
  }
  if (
    norm === 'healthtech' ||
    norm === 'vaelor' ||
    norm === '4' ||
    norm === '04' ||
    norm.includes('health') ||
    norm.includes('sanctuary') ||
    norm.includes('life')
  ) {
    return 'healthtech';
  }
  if (
    norm === 'open-innovation' ||
    norm === 'ironspire' ||
    norm === '5' ||
    norm === '05' ||
    norm.includes('open') ||
    norm.includes('frontier') ||
    norm.includes('idea')
  ) {
    return 'open-innovation';
  }
  return 'agentic-ai';
}
