import * as THREE from 'three';
import { WORLD_BOUNDS } from './terrain_math.js';

export const SKY_PRESETS = ['STARLIGHT', 'DAYLIGHT', 'CRIMSON_DUSK'];

export const SKY_PRESET_LABELS = {
  STARLIGHT: 'Starlight',
  DAYLIGHT: 'Daylight',
  CRIMSON_DUSK: 'Crimson Dusk',
};

// Strictly non-gold, non-bronze, non-grey atmospheric palettes
const PRESET_CONFIGS = {
  STARLIGHT: {
    zenith: '#030816',
    midSky: '#0A1A3A',
    horizon: '#12315E',
    aurora: '#22D3EE',
    auroraStrength: 0.28,
    fogColor: '#061124',
    fogDensity: 0.0038,
    sunPos: new THREE.Vector3(-95, 145, -130),
    sunColor: '#93C5FD',
    sunIntensity: 1.55,
    orbColor: '#E0F2FE',
    orbGlow: '#38BDF8',
    hemiSky: '#38BDF8',
    hemiGround: '#081226',
    hemiIntensity: 0.95,
    fillColor: '#6366F1',
    fillIntensity: 0.48,
    cloudColor: '#172E54',
    cloudRim: '#38BDF8',
    cloudOpacity: 0.42,
    starOpacity: 0.96,
    waterDeep: '#041226',
    waterShallow: '#0C3B5E',
    waterCrest: '#22D3EE',
    emissiveBoost: 1.35,
  },
  DAYLIGHT: {
    zenith: '#0E387A',
    midSky: '#2563EB',
    horizon: '#BAE6FD',
    aurora: '#38BDF8',
    auroraStrength: 0.08,
    fogColor: '#7CC2F8',
    fogDensity: 0.0024,
    sunPos: new THREE.Vector3(115, 185, -95),
    sunColor: '#F0F9FF',
    sunIntensity: 2.55,
    orbColor: '#F0F9FF',
    orbGlow: '#7DD3FC',
    hemiSky: '#E0F2FE',
    hemiGround: '#173054',
    hemiIntensity: 1.35,
    fillColor: '#38BDF8',
    fillIntensity: 0.55,
    cloudColor: '#E0F2FE',
    cloudRim: '#BAE6FD',
    cloudOpacity: 0.68,
    starOpacity: 0.0,
    waterDeep: '#073B6B',
    waterShallow: '#0E7490',
    waterCrest: '#A5F3FC',
    emissiveBoost: 0.72,
  },
  CRIMSON_DUSK: {
    zenith: '#08051A',
    midSky: '#2E1065',
    horizon: '#9F1239',
    aurora: '#E11D48',
    auroraStrength: 0.34,
    fogColor: '#1A0E36',
    fogDensity: 0.0036,
    sunPos: new THREE.Vector3(-155, 58, -125),
    sunColor: '#FB7185',
    sunIntensity: 1.9,
    orbColor: '#FDA4AF',
    orbGlow: '#E11D48',
    hemiSky: '#8B5CF6',
    hemiGround: '#120B29',
    hemiIntensity: 1.05,
    fillColor: '#3B82F6',
    fillIntensity: 0.58,
    cloudColor: '#3B1366',
    cloudRim: '#E11D48',
    cloudOpacity: 0.58,
    starOpacity: 0.58,
    waterDeep: '#100826',
    waterShallow: '#3B155E',
    waterCrest: '#F43F5E',
    emissiveBoost: 1.22,
  },
};

function makeSeededRandom(seed = 8080) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function createEnvironment(scene, options = {}) {
  let currentPreset = 'STARLIGHT';
  let presetChangeCallback =
    typeof options.onPresetChange === 'function' ? options.onPresetChange : null;

  const root = new THREE.Group();
  root.name = 'FiveKingdomsEnvironment';
  scene.add(root);

  const initialCfg = PRESET_CONFIGS[currentPreset];

  // Exponential atmospheric fog & scene background
  const fog = new THREE.FogExp2(initialCfg.fogColor, initialCfg.fogDensity);
  scene.fog = fog;
  scene.background = new THREE.Color(initialCfg.fogColor);

  // Sky Dome Group (follows player XZ so horizon stays infinite)
  const skyAnchor = new THREE.Group();
  skyAnchor.name = 'SkyAnchor';
  root.add(skyAnchor);

  const skyUniforms = {
    uZenith: { value: new THREE.Color(initialCfg.zenith) },
    uMidSky: { value: new THREE.Color(initialCfg.midSky) },
    uHorizon: { value: new THREE.Color(initialCfg.horizon) },
    uAurora: { value: new THREE.Color(initialCfg.aurora) },
    uAuroraStrength: { value: initialCfg.auroraStrength },
    uSunDir: { value: initialCfg.sunPos.clone().normalize() },
    uOrbGlow: { value: new THREE.Color(initialCfg.orbGlow) },
    uTime: { value: 0 },
  };

  const skyGeo = new THREE.SphereGeometry(430, 40, 28);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: skyUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uZenith;
      uniform vec3 uMidSky;
      uniform vec3 uHorizon;
      uniform vec3 uAurora;
      uniform float uAuroraStrength;
      uniform vec3 uSunDir;
      uniform vec3 uOrbGlow;
      uniform float uTime;
      varying vec3 vWorldDir;

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, -0.15, 1.0);

        float lowerMix = smoothstep(-0.08, 0.28, h);
        float upperMix = smoothstep(0.22, 0.88, h);

        vec3 col = mix(uHorizon, uMidSky, lowerMix);
        col = mix(col, uZenith, upperMix);

        // Subtle atmospheric aurora / storm ribbons across mid-sky
        float waveA = sin(dir.x * 5.0 + dir.z * 3.0 + uTime * 0.18);
        float waveB = cos(dir.z * 7.0 - dir.x * 4.0 - uTime * 0.13);
        float ribbon = smoothstep(0.15, 0.92, (waveA * 0.5 + waveB * 0.5) * 0.5 + 0.5);
        float bandMask = smoothstep(0.04, 0.30, h) * (1.0 - smoothstep(0.38, 0.78, h));
        col += uAurora * ribbon * bandMask * uAuroraStrength;

        // Celestial sun/moon atmospheric halo
        float sunAlignment = max(dot(dir, normalize(uSunDir)), 0.0);
        col += uOrbGlow * pow(sunAlignment, 10.0) * 0.28;
        col += uOrbGlow * pow(sunAlignment, 64.0) * 0.45;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  skyDome.renderOrder = -10;
  skyAnchor.add(skyDome);

  // Faceted Celestial Sun/Moon Polyhedron (octahedral/icosahedral — crisp geometric aesthetic)
  const celestialGroup = new THREE.Group();
  const orbMat = new THREE.MeshBasicMaterial({
    color: initialCfg.orbColor,
    fog: false,
  });
  const orbMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(11, 1), orbMat);
  celestialGroup.add(orbMesh);

  const haloMat = new THREE.MeshBasicMaterial({
    color: initialCfg.orbGlow,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    fog: false,
  });
  const haloMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(18, 1), haloMat);
  celestialGroup.add(haloMesh);
  skyAnchor.add(celestialGroup);

  // Starfield Points (crisp multi-hue stars in icy white, cyan, and violet)
  const rand = makeSeededRandom(202608);
  const starCount = 1350;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const paletteStars = [
    new THREE.Color('#E6F1FF'),
    new THREE.Color('#BAE6FD'),
    new THREE.Color('#38BDF8'),
    new THREE.Color('#C4B5FD'),
  ];

  for (let i = 0; i < starCount; i++) {
    const theta = rand() * Math.PI * 2;
    const u = 0.06 + rand() * 0.94;
    const phi = Math.acos(u);
    const radius = 375 + rand() * 25;

    starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = radius * Math.cos(phi);
    starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

    const sc = paletteStars[Math.floor(rand() * paletteStars.length)];
    const brightness = 0.65 + rand() * 0.35;
    starColors[i * 3] = sc.r * brightness;
    starColors[i * 3 + 1] = sc.g * brightness;
    starColors[i * 3 + 2] = sc.b * brightness;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

  const starMat = new THREE.PointsMaterial({
    size: 2.1,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: initialCfg.starOpacity,
    depthWrite: false,
    fog: false,
  });
  const starField = new THREE.Points(starGeo, starMat);
  starField.renderOrder = -8;
  skyAnchor.add(starField);

  // Drifting Multi-Layer 3D Storm / Mist Cloud Clusters (faceted polyhedral strata)
  const cloudGroup = new THREE.Group();
  cloudGroup.name = 'DriftingCloudClusters';
  root.add(cloudGroup);

  const cloudMat = new THREE.MeshLambertMaterial({
    color: initialCfg.cloudColor,
    emissive: new THREE.Color(initialCfg.cloudRim).multiplyScalar(0.18),
    transparent: true,
    opacity: initialCfg.cloudOpacity,
    flatShading: true,
    depthWrite: false,
  });

  const puffGeo = new THREE.DodecahedronGeometry(1, 0);
  const cloudClusters = [];

  for (let c = 0; c < 22; c++) {
    const cluster = new THREE.Group();
    const angle = (c / 22) * Math.PI * 2 + (rand() - 0.5) * 0.25;
    const dist = 75 + rand() * 185;
    const baseY = 58 + rand() * 44;

    cluster.position.set(
      Math.cos(angle) * dist,
      baseY,
      Math.sin(angle) * dist
    );

    const puffCount = 3 + Math.floor(rand() * 3);
    for (let p = 0; p < puffCount; p++) {
      const puff = new THREE.Mesh(puffGeo, cloudMat);
      puff.position.set(
        (p - (puffCount - 1) * 0.5) * (8 + rand() * 4),
        (rand() - 0.5) * 3.2,
        (rand() - 0.5) * 7.5
      );
      puff.scale.set(10 + rand() * 12, 3.2 + rand() * 2.8, 7 + rand() * 8);
      puff.rotation.y = rand() * Math.PI;
      cluster.add(puff);
    }

    cloudGroup.add(cluster);
    cloudClusters.push({
      mesh: cluster,
      speedX: 1.1 + rand() * 1.6,
      speedZ: (rand() - 0.5) * 0.55,
      bobOffset: rand() * Math.PI * 2,
      baseY,
    });
  }

  // Scene Lighting: Directional Sun/Moon + Hemisphere Ambient + Cool Rim Fill
  const hemiLight = new THREE.HemisphereLight(
    initialCfg.hemiSky,
    initialCfg.hemiGround,
    initialCfg.hemiIntensity
  );
  hemiLight.position.set(0, 120, 0);
  root.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(
    initialCfg.sunColor,
    initialCfg.sunIntensity
  );
  sunLight.position.copy(initialCfg.sunPos);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 1024;
  sunLight.shadow.mapSize.height = 1024;
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 420;
  const shadowExtent = 165;
  sunLight.shadow.camera.left = -shadowExtent;
  sunLight.shadow.camera.right = shadowExtent;
  sunLight.shadow.camera.top = shadowExtent;
  sunLight.shadow.camera.bottom = -shadowExtent;
  sunLight.shadow.bias = -0.0008;
  root.add(sunLight);
  root.add(sunLight.target);

  const fillLight = new THREE.DirectionalLight(
    initialCfg.fillColor,
    initialCfg.fillIntensity
  );
  fillLight.position.set(120, 70, 130);
  root.add(fillLight);

  // Animated Ocean & River Water Surface at y = WORLD_BOUNDS.waterLevel (-2.4)
  const waterUniforms = {
    uTime: { value: 0 },
    uDeepColor: { value: new THREE.Color(initialCfg.waterDeep) },
    uShallowColor: { value: new THREE.Color(initialCfg.waterShallow) },
    uCrestColor: { value: new THREE.Color(initialCfg.waterCrest) },
    uSunDir: { value: initialCfg.sunPos.clone().normalize() },
    uFogColor: { value: new THREE.Color(initialCfg.fogColor) },
    uFogDensity: { value: initialCfg.fogDensity },
  };

  const waterGeo = new THREE.PlaneGeometry(660, 660, 96, 96);
  waterGeo.rotateX(-Math.PI / 2);

  const waterMat = new THREE.ShaderMaterial({
    transparent: true,
    uniforms: waterUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vWave;

      void main() {
        vec3 pos = position;
        float w1 = sin(pos.x * 0.14 + uTime * 1.45) * 0.11;
        float w2 = cos(pos.z * 0.17 - uTime * 1.18) * 0.09;
        float w3 = sin((pos.x + pos.z) * 0.09 + uTime * 0.9) * 0.07;
        vWave = w1 + w2 + w3;
        pos.y += vWave;

        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uCrestColor;
      uniform vec3 uSunDir;
      uniform vec3 uFogColor;
      uniform float uFogDensity;

      varying vec3 vWorldPos;
      varying float vWave;

      void main() {
        float rippleA = sin(vWorldPos.x * 0.55 + uTime * 2.1) * cos(vWorldPos.z * 0.48 - uTime * 1.7);
        float rippleB = sin((vWorldPos.x - vWorldPos.z) * 0.35 + uTime * 1.4);
        float shimmer = smoothstep(0.32, 0.95, (rippleA * 0.5 + rippleB * 0.5) * 0.5 + 0.5);

        float shallowBand = smoothstep(195.0, 95.0, length(vWorldPos.xz));
        vec3 waterCol = mix(uDeepColor, uShallowColor, shallowBand * 0.65 + (vWave + 0.25) * 0.45);

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, vec3(0.0, 1.0, 0.0)), 0.0), 3.0);
        waterCol = mix(waterCol, uCrestColor, clamp(fresnel * 0.38 + shimmer * 0.24, 0.0, 0.72));

        // Exponential squared fog matching Three.js FogExp2
        float dist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        vec3 finalCol = mix(waterCol, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(finalCol, 0.88);
      }
    `,
  });

  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.y = WORLD_BOUNDS.waterLevel;
  waterMesh.name = 'MainlandWaterSurface';
  root.add(waterMesh);

  // Smooth transition targets for preset switching
  const targetState = {
    zenith: new THREE.Color(initialCfg.zenith),
    midSky: new THREE.Color(initialCfg.midSky),
    horizon: new THREE.Color(initialCfg.horizon),
    aurora: new THREE.Color(initialCfg.aurora),
    auroraStrength: initialCfg.auroraStrength,
    fogColor: new THREE.Color(initialCfg.fogColor),
    fogDensity: initialCfg.fogDensity,
    sunPos: initialCfg.sunPos.clone(),
    sunColor: new THREE.Color(initialCfg.sunColor),
    sunIntensity: initialCfg.sunIntensity,
    orbColor: new THREE.Color(initialCfg.orbColor),
    orbGlow: new THREE.Color(initialCfg.orbGlow),
    hemiSky: new THREE.Color(initialCfg.hemiSky),
    hemiGround: new THREE.Color(initialCfg.hemiGround),
    hemiIntensity: initialCfg.hemiIntensity,
    fillColor: new THREE.Color(initialCfg.fillColor),
    fillIntensity: initialCfg.fillIntensity,
    cloudColor: new THREE.Color(initialCfg.cloudColor),
    cloudRim: new THREE.Color(initialCfg.cloudRim),
    cloudOpacity: initialCfg.cloudOpacity,
    starOpacity: initialCfg.starOpacity,
    waterDeep: new THREE.Color(initialCfg.waterDeep),
    waterShallow: new THREE.Color(initialCfg.waterShallow),
    waterCrest: new THREE.Color(initialCfg.waterCrest),
  };

  function syncCelestialPosition() {
    const dir = sunLight.position.clone().normalize();
    celestialGroup.position.copy(dir).multiplyScalar(355);
    skyUniforms.uSunDir.value.copy(dir);
    waterUniforms.uSunDir.value.copy(dir);
  }
  syncCelestialPosition();

  function blendTowardTarget(alpha) {
    const t = Math.min(1, Math.max(0, alpha));

    skyUniforms.uZenith.value.lerp(targetState.zenith, t);
    skyUniforms.uMidSky.value.lerp(targetState.midSky, t);
    skyUniforms.uHorizon.value.lerp(targetState.horizon, t);
    skyUniforms.uAurora.value.lerp(targetState.aurora, t);
    skyUniforms.uAuroraStrength.value +=
      (targetState.auroraStrength - skyUniforms.uAuroraStrength.value) * t;
    skyUniforms.uOrbGlow.value.lerp(targetState.orbGlow, t);

    fog.color.lerp(targetState.fogColor, t);
    fog.density += (targetState.fogDensity - fog.density) * t;
    if (scene.background && scene.background.isColor) {
      scene.background.copy(fog.color);
    }

    sunLight.position.lerp(targetState.sunPos, t);
    sunLight.color.lerp(targetState.sunColor, t);
    sunLight.intensity += (targetState.sunIntensity - sunLight.intensity) * t;

    orbMat.color.lerp(targetState.orbColor, t);
    haloMat.color.lerp(targetState.orbGlow, t);

    hemiLight.color.lerp(targetState.hemiSky, t);
    hemiLight.groundColor.lerp(targetState.hemiGround, t);
    hemiLight.intensity += (targetState.hemiIntensity - hemiLight.intensity) * t;

    fillLight.color.lerp(targetState.fillColor, t);
    fillLight.intensity += (targetState.fillIntensity - fillLight.intensity) * t;

    cloudMat.color.lerp(targetState.cloudColor, t);
    cloudMat.emissive.lerp(
      targetState.cloudRim.clone().multiplyScalar(0.18),
      t
    );
    cloudMat.opacity += (targetState.cloudOpacity - cloudMat.opacity) * t;

    starMat.opacity += (targetState.starOpacity - starMat.opacity) * t;
    starField.visible = starMat.opacity > 0.01;

    waterUniforms.uDeepColor.value.lerp(targetState.waterDeep, t);
    waterUniforms.uShallowColor.value.lerp(targetState.waterShallow, t);
    waterUniforms.uCrestColor.value.lerp(targetState.waterCrest, t);
    waterUniforms.uFogColor.value.copy(fog.color);
    waterUniforms.uFogDensity.value = fog.density;

    syncCelestialPosition();
  }

  function applyPreset(key) {
    const normalized =
      typeof key === 'string' && PRESET_CONFIGS[key.toUpperCase()]
        ? key.toUpperCase()
        : SKY_PRESETS[0];

    currentPreset = normalized;
    const cfg = PRESET_CONFIGS[currentPreset];

    targetState.zenith.set(cfg.zenith);
    targetState.midSky.set(cfg.midSky);
    targetState.horizon.set(cfg.horizon);
    targetState.aurora.set(cfg.aurora);
    targetState.auroraStrength = cfg.auroraStrength;
    targetState.fogColor.set(cfg.fogColor);
    targetState.fogDensity = cfg.fogDensity;
    targetState.sunPos.copy(cfg.sunPos);
    targetState.sunColor.set(cfg.sunColor);
    targetState.sunIntensity = cfg.sunIntensity;
    targetState.orbColor.set(cfg.orbColor);
    targetState.orbGlow.set(cfg.orbGlow);
    targetState.hemiSky.set(cfg.hemiSky);
    targetState.hemiGround.set(cfg.hemiGround);
    targetState.hemiIntensity = cfg.hemiIntensity;
    targetState.fillColor.set(cfg.fillColor);
    targetState.fillIntensity = cfg.fillIntensity;
    targetState.cloudColor.set(cfg.cloudColor);
    targetState.cloudRim.set(cfg.cloudRim);
    targetState.cloudOpacity = cfg.cloudOpacity;
    targetState.starOpacity = cfg.starOpacity;
    targetState.waterDeep.set(cfg.waterDeep);
    targetState.waterShallow.set(cfg.waterShallow);
    targetState.waterCrest.set(cfg.waterCrest);

    // Immediate visible shift on press + smooth atmospheric settle in update()
    blendTowardTarget(0.72);

    if (presetChangeCallback) {
      presetChangeCallback(currentPreset, cfg.emissiveBoost);
    }

    return currentPreset;
  }

  function cyclePreset() {
    const idx = SKY_PRESETS.indexOf(currentPreset);
    const nextKey = SKY_PRESETS[(idx + 1) % SKY_PRESETS.length];
    return applyPreset(nextKey);
  }

  function setOnPresetChange(fn) {
    presetChangeCallback = typeof fn === 'function' ? fn : null;
    if (presetChangeCallback) {
      presetChangeCallback(
        currentPreset,
        PRESET_CONFIGS[currentPreset].emissiveBoost
      );
    }
  }

  function update(dt = 0.016, elapsed = 0, playerPos = null) {
    const safeDt = Number.isFinite(dt) ? Math.min(0.1, Math.max(0, dt)) : 0.016;
    const safeElapsed = Number.isFinite(elapsed) ? elapsed : 0;

    skyUniforms.uTime.value = safeElapsed;
    waterUniforms.uTime.value = safeElapsed;

    blendTowardTarget(Math.min(1, safeDt * 4.2));

    if (playerPos && Number.isFinite(playerPos.x) && Number.isFinite(playerPos.z)) {
      skyAnchor.position.set(playerPos.x, 0, playerPos.z);
    }

    starField.rotation.y = safeElapsed * 0.006;

    for (let i = 0; i < cloudClusters.length; i++) {
      const cl = cloudClusters[i];
      cl.mesh.position.x += cl.speedX * safeDt;
      cl.mesh.position.z += cl.speedZ * safeDt;
      if (cl.mesh.position.x > 265) cl.mesh.position.x = -265;
      if (cl.mesh.position.z > 265) cl.mesh.position.z = -265;
      if (cl.mesh.position.z < -265) cl.mesh.position.z = 265;
      cl.mesh.position.y =
        cl.baseY + Math.sin(safeElapsed * 0.45 + cl.bobOffset) * 1.3;
    }
  }

  return {
    getPreset: () => currentPreset,
    getPresetLabel: () => SKY_PRESET_LABELS[currentPreset] || currentPreset,
    applyPreset,
    cyclePreset,
    setOnPresetChange,
    update,
  };
}
