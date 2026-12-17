import type { HouseTrack } from '../types/hackathon';

export const HOUSE_TRACKS: HouseTrack[] = [
  {
    id: 'aethelgard',
    code: 'HOUSE // I',
    houseName: 'House Aethelgard',
    realmTitle: 'AI & Autonomous Systems',
    motto: 'Insight Pierces Every Shadow.',
    emblemName: 'The Silver Owl',
    accentHex: '#D6B26B',
    bounty: '₹60,000 Track Bounty',
    summary:
      'Architect agentic workflows, multimodal reasoning engines, and local-first intelligence built for reliability.',
    lore:
      'Keepers of the Astrolabe Archive, House Aethelgard values precision over spectacle. Build verifiable AI systems that reason across complex workflows, respect latency budgets, and solve tangible human bottlenecks.',
    problemThemes: [
      'Multi-agent developer, research, or incident-response copilots with verifiable audit trails',
      'Edge & on-device inference tools that operate offline with strict privacy guarantees',
      'Multimodal accessibility, clinical triage, or scientific literature synthesis engines',
    ],
    recommendedStack: ['TypeScript', 'Python', 'WebGPU', 'RAG / Eval', 'Local LLMs'],
  },
  {
    id: 'vaelor',
    code: 'HOUSE // II',
    houseName: 'House Vaelor',
    realmTitle: 'Security, Cryptography & Web3',
    motto: 'Trust Nothing Unproven.',
    emblemName: 'The Obsidian Serpent',
    accentHex: '#C43138',
    bounty: '₹60,000 Track Bounty',
    summary:
      'Forge zero-knowledge proofs, defensive security tooling, and tamper-evident decentralized protocols.',
    lore:
      'Watchers of the Perimeter Wall, House Vaelor tests every assumption under adversarial conditions. Construct cryptographic primitives, real-time threat detectors, and resilient trustless infrastructure.',
    problemThemes: [
      'Zero-knowledge identity verification and privacy-preserving credential vaults',
      'Automated vulnerability scanning, supply-chain attestation, and runtime defense',
      'Transparent public-goods coordination, programmable escrow, or verifiable provenance',
    ],
    recommendedStack: ['Rust', 'Solidity', 'ZK-SNARKs', 'Go', 'eBPF'],
  },
  {
    id: 'ironspire',
    code: 'HOUSE // III',
    houseName: 'House Ironspire',
    realmTitle: 'Systems, Cloud & DevTools',
    motto: 'Endure Every Siege.',
    emblemName: 'The Forged Anvil',
    accentHex: '#C8A45D',
    bounty: '₹60,000 Track Bounty',
    summary:
      'Engineer high-throughput distributed engines, observability platforms, and craft-obsessed developer tools.',
    lore:
      'Master smiths of the Deep Foundry, House Ironspire builds the unseen steel that holds kingdoms upright. Ship compilers, edge runtimes, deployment pipelines, and diagnostic instrumentation that engineers love using.',
    problemThemes: [
      'Distributed job schedulers, deterministic replay debuggers, or low-latency sync engines',
      'Real-time telemetry, cost-anomaly governance, and self-healing cloud infrastructure',
      'Next-generation collaborative IDEs, testing harnesses, and API contract verifiers',
    ],
    recommendedStack: ['Rust', 'Go', 'WebAssembly', 'Docker', 'OpenTelemetry'],
  },
  {
    id: 'solarix',
    code: 'HOUSE // IV',
    houseName: 'House Solarix',
    realmTitle: 'FinTech & Digital Commerce',
    motto: 'Gold Follows Discipline.',
    emblemName: 'The Gilded Phoenix',
    accentHex: '#E3C580',
    bounty: '₹50,000 Track Bounty',
    summary:
      'Reinvent real-time payments, fraud detection, personal treasury intelligence, and transparent credit rails.',
    lore:
      'Stewards of the Royal Treasury, House Solarix demands mathematical clarity and ironclad compliance. Design financial infrastructure that empowers underserved merchants, prevents fraud in milliseconds, and simplifies complex commerce.',
    problemThemes: [
      'Real-time transaction anomaly & synthetic-identity fraud prevention systems',
      'Automated micro-merchant bookkeeping, GST/tax forecasting, and cash-flow ledgers',
      'Cross-border settlement bridges and programmable subscription/revenue orchestration',
    ],
    recommendedStack: ['TypeScript', 'PostgreSQL', 'Kafka', 'UPI / Open Banking', 'Python'],
  },
  {
    id: 'verdant',
    code: 'HOUSE // V',
    houseName: 'House Verdant',
    realmTitle: 'Climate, Health & Civic Tech',
    motto: 'Protect the Living Realm.',
    emblemName: 'The Crowned Stag',
    accentHex: '#B69A64',
    bounty: '₹50,000 Track Bounty',
    summary:
      'Build resilient civic systems, environmental intelligence, and accessible healthcare tools for real communities.',
    lore:
      'Guardians of the Outer Reaches, House Verdant measures greatness by human longevity and planetary stewardship. Engineer practical tools for disaster response, grid efficiency, public infrastructure, and preventive health.',
    problemThemes: [
      'Satellite & sensor-driven urban heat, water-quality, or wildfire early-warning maps',
      'Low-bandwidth rural health diagnostics and multilingual patient-care coordination',
      'Transparent municipal grievance routing, transit optimization, and energy microgrids',
    ],
    recommendedStack: ['React', 'PostGIS', 'IoT / MQTT', 'PWA', 'FastAPI'],
  },
];
