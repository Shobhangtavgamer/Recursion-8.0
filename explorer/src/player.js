import * as THREE from 'three';
import {
  SPAWN_POINT,
  WORLD_BOUNDS,
  clampToWorldBounds,
  getWalkableHeight as fallbackGetWalkableHeight,
  resolveHorizontalCollision as fallbackResolveHorizontalCollision,
} from './terrain_math.js';

const PLAYER_RADIUS = 0.8;
const WORLD_MARGIN = 8;
const WALK_SPEED = 10.5;
const SPRINT_SPEED = 18.5;
const GROUND_ACCEL = 18.0;
const GROUND_DECEL = 16.0;
const AIR_ACCEL = 7.5;
const AIR_DECEL = 3.2;
const GRAVITY = -34.0;
const JUMP_VELOCITY = 13.8;
const COYOTE_TIME = 0.1;
const JUMP_BUFFER_TIME = 0.11;
const STEP_SNAP_DOWN = 0.55;
const MAX_SUBSTEP_DT = 0.016;

const FOLLOW_MIN_DIST = 4.5;
const FOLLOW_MAX_DIST = 22.0;
const FOLLOW_DEFAULT_DIST = 8.4;
const FOLLOW_MIN_PITCH = -0.16;
const FOLLOW_MAX_PITCH = 0.92;
const FOLLOW_DEFAULT_PITCH = 0.27;

const ORBIT_MIN_DIST = 14.0;
const ORBIT_MAX_DIST = 26.0;
const ORBIT_DEFAULT_DIST = 19.0;
const ORBIT_MIN_PITCH = 0.08;
const ORBIT_MAX_PITCH = 1.12;
const ORBIT_DEFAULT_PITCH = 0.4;

const CAMERA_GROUND_CLEARANCE = 1.4;
const MOUSE_LOOK_SENSITIVITY = 0.0031;
const DRAG_LOOK_SENSITIVITY = 0.0044;
const TOUCH_LOOK_SENSITIVITY = 0.0048;

function damp(current, target, lambda, dt) {
  if (dt <= 0) return current;
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

function normalizeAngle(angle) {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function dampAngle(current, target, lambda, dt) {
  if (dt <= 0) return current;
  const delta = normalizeAngle(target - current);
  return normalizeAngle(current + delta * (1 - Math.exp(-lambda * dt)));
}

function isEditableTarget(target) {
  if (!target || typeof target !== 'object') return false;
  const tag = typeof target.tagName === 'string' ? target.tagName.toUpperCase() : '';
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    Boolean(target.isContentEditable)
  );
}

/**
 * Builds the articulated Horizon Warden character rig (deep midnight-navy & indigo cloak,
 * forged slate-indigo armor, electric-blue trim, violet shard crest, glowing ice-cyan visor & rune crystal).
 * Local forward faces -Z so rotation.y === 0 faces North (-Z) toward Central Overlook & Kingdom 01.
 * Soles rest accurately at local y = 0.
 */
function createExplorerCharacterMesh() {
  const root = new THREE.Group();
  root.name = 'HorizonWardenPlayer';

  const geometries = [];
  const materials = [];

  const trackGeo = (geo) => {
    geometries.push(geo);
    return geo;
  };
  const trackMat = (mat) => {
    materials.push(mat);
    return mat;
  };

  const cloakOuterMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x060d1f,
      roughness: 0.8,
      metalness: 0.16,
    })
  );
  const cloakInnerMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0c1a38,
      roughness: 0.72,
      metalness: 0.22,
    })
  );
  const armorBaseMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x112246,
      roughness: 0.48,
      metalness: 0.52,
    })
  );
  const armorPlateMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1a3366,
      roughness: 0.34,
      metalness: 0.74,
    })
  );
  const electricTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
      roughness: 0.28,
      metalness: 0.68,
    })
  );
  const cyanGlowMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.85,
      roughness: 0.16,
      metalness: 0.25,
    })
  );
  const violetCrestMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.95,
      roughness: 0.24,
      metalness: 0.35,
    })
  );
  const darkJointMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x050a16,
      roughness: 0.65,
      metalness: 0.35,
    })
  );

  const makeBox = (w, h, d, mat, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, h, d)), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  // Pelvis anchor at y = 0.92 (boot soles sit at -0.92 below pelvis => world local y = 0.00)
  const pelvisGroup = new THREE.Group();
  pelvisGroup.position.set(0, 0.92, 0);
  root.add(pelvisGroup);

  const beltCore = makeBox(0.38, 0.13, 0.25, armorPlateMat, 0, 0.02, 0);
  const beltBuckle = new THREE.Mesh(
    trackGeo(new THREE.OctahedronGeometry(0.065, 0)),
    electricTrimMat
  );
  beltBuckle.scale.set(0.9, 1.25, 0.45);
  beltBuckle.position.set(0, 0.02, -0.135);
  beltBuckle.castShadow = true;
  pelvisGroup.add(beltCore, beltBuckle);

  // Front & side angular tassets
  const leftTasset = makeBox(0.14, 0.24, 0.22, cloakInnerMat, -0.21, -0.11, 0.01);
  leftTasset.rotation.z = 0.12;
  const rightTasset = makeBox(0.14, 0.24, 0.22, cloakInnerMat, 0.21, -0.11, 0.01);
  rightTasset.rotation.z = -0.12;
  pelvisGroup.add(leftTasset, rightTasset);

  // Torso group
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 0.06, 0);
  pelvisGroup.add(torsoGroup);

  const abdomen = makeBox(0.36, 0.24, 0.23, armorBaseMat, 0, 0.12, 0);
  const cuirass = makeBox(0.46, 0.32, 0.28, armorPlateMat, 0, 0.36, -0.01);
  const collarGuard = makeBox(0.34, 0.1, 0.26, cloakInnerMat, 0, 0.53, 0.01);
  torsoGroup.add(abdomen, cuirass, collarGuard);

  // Angular chest diamond crest (faceted diamond prism)
  const chestDiamond = new THREE.Mesh(
    trackGeo(new THREE.OctahedronGeometry(0.095, 0)),
    cyanGlowMat
  );
  chestDiamond.scale.set(0.82, 1.4, 0.4);
  chestDiamond.position.set(0, 0.37, -0.158);
  torsoGroup.add(chestDiamond);

  const chestFrameLeft = makeBox(0.05, 0.22, 0.03, violetCrestMat, -0.13, 0.36, -0.145);
  chestFrameLeft.rotation.z = -0.22;
  const chestFrameRight = makeBox(0.05, 0.22, 0.03, violetCrestMat, 0.13, 0.36, -0.145);
  chestFrameRight.rotation.z = 0.22;
  torsoGroup.add(chestFrameLeft, chestFrameRight);

  // Back Rune Crystal housing (+Z side of torso)
  const runeMount = makeBox(0.22, 0.3, 0.08, darkJointMat, 0, 0.36, 0.155);
  const backRuneCrystal = new THREE.Mesh(
    trackGeo(new THREE.OctahedronGeometry(0.13, 0)),
    cyanGlowMat
  );
  backRuneCrystal.scale.set(0.62, 1.65, 0.48);
  backRuneCrystal.position.set(0, 0.38, 0.225);
  const runeAccentTop = new THREE.Mesh(
    trackGeo(new THREE.OctahedronGeometry(0.055, 0)),
    violetCrestMat
  );
  runeAccentTop.scale.set(0.6, 1.1, 0.5);
  runeAccentTop.position.set(0, 0.62, 0.21);
  torsoGroup.add(runeMount, backRuneCrystal, runeAccentTop);

  // Subtle attached ice-cyan aura light so the warden illuminates dark stonework in Starlight/Dusk
  const runeLight = new THREE.PointLight(0x22d3ee, 0.85, 6.2, 2.0);
  runeLight.position.set(0, 0.48, 0.28);
  torsoGroup.add(runeLight);

  // Layered Midnight-Navy & Indigo Cloak pivoted from upper shoulders
  const cloakPivot = new THREE.Group();
  cloakPivot.position.set(0, 0.51, 0.12);
  torsoGroup.add(cloakPivot);

  const upperMantle = makeBox(0.58, 0.22, 0.16, cloakInnerMat, 0, -0.06, -0.02);
  const mainCloakBack = makeBox(0.52, 0.72, 0.055, cloakOuterMat, 0, -0.44, 0.05);
  mainCloakBack.rotation.x = 0.08;

  const cloakLeftWing = makeBox(0.18, 0.76, 0.05, cloakInnerMat, -0.24, -0.46, 0.02);
  cloakLeftWing.rotation.set(0.07, 0.16, 0.06);
  const cloakRightWing = makeBox(0.18, 0.76, 0.05, cloakInnerMat, 0.24, -0.46, 0.02);
  cloakRightWing.rotation.set(0.07, -0.16, -0.06);

  // Lower cloak tail Group for secondary billow lag
  const cloakTailPivot = new THREE.Group();
  cloakTailPivot.position.set(0, -0.78, 0.08);
  const cloakTailCenter = makeBox(0.48, 0.42, 0.045, cloakOuterMat, 0, -0.19, 0.02);
  const cloakHemTrim = makeBox(0.5, 0.045, 0.052, electricTrimMat, 0, -0.39, 0.022);
  cloakTailPivot.add(cloakTailCenter, cloakHemTrim);

  cloakPivot.add(upperMantle, mainCloakBack, cloakLeftWing, cloakRightWing, cloakTailPivot);

  // Head & Sculpted Warden Hood (facing -Z)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.58, 0);
  torsoGroup.add(headGroup);

  const helmCore = makeBox(0.25, 0.27, 0.27, darkJointMat, 0, 0.15, -0.01);
  const hoodCrown = makeBox(0.33, 0.31, 0.34, cloakOuterMat, 0, 0.18, 0.01);
  const hoodBrowPeak = makeBox(0.29, 0.08, 0.14, cloakInnerMat, 0, 0.29, -0.13);
  hoodBrowPeak.rotation.x = 0.28;
  const hoodRidge = makeBox(0.07, 0.08, 0.34, armorPlateMat, 0, 0.34, 0.02);
  const hoodLeftCowl = makeBox(0.065, 0.26, 0.26, cloakOuterMat, -0.145, 0.15, -0.03);
  const hoodRightCowl = makeBox(0.065, 0.26, 0.26, cloakOuterMat, 0.145, 0.15, -0.03);

  // Glowing Ice-Cyan Visor Slit + angled side visor wings
  const visorCenter = makeBox(0.18, 0.038, 0.035, cyanGlowMat, 0, 0.16, -0.152);
  const visorLeft = makeBox(0.06, 0.03, 0.035, cyanGlowMat, -0.095, 0.17, -0.145);
  visorLeft.rotation.z = -0.22;
  const visorRight = makeBox(0.06, 0.03, 0.035, cyanGlowMat, 0.095, 0.17, -0.145);
  visorRight.rotation.z = 0.22;

  headGroup.add(
    helmCore,
    hoodCrown,
    hoodBrowPeak,
    hoodRidge,
    hoodLeftCowl,
    hoodRightCowl,
    visorCenter,
    visorLeft,
    visorRight
  );

  // Articulated Arms
  const buildArm = (sideSign) => {
    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.set(sideSign * 0.33, 0.45, 0);

    const pauldronMain = makeBox(0.2, 0.15, 0.24, armorPlateMat, sideSign * 0.04, 0.03, 0);
    pauldronMain.rotation.z = -sideSign * 0.24;
    const pauldronTrim = makeBox(0.21, 0.035, 0.25, electricTrimMat, sideSign * 0.045, 0.1, 0);
    pauldronTrim.rotation.z = -sideSign * 0.24;

    const upperArm = makeBox(0.125, 0.28, 0.13, armorBaseMat, sideSign * 0.02, -0.15, 0);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.set(sideSign * 0.02, -0.29, 0);

    const forearm = makeBox(0.12, 0.26, 0.135, armorPlateMat, 0, -0.13, -0.01);
    const gauntletConduit = makeBox(
      0.028,
      0.18,
      0.03,
      cyanGlowMat,
      sideSign * 0.062,
      -0.13,
      -0.015
    );
    const hand = makeBox(0.095, 0.11, 0.115, darkJointMat, 0, -0.29, -0.015);

    elbowPivot.add(forearm, gauntletConduit, hand);
    shoulderPivot.add(pauldronMain, pauldronTrim, upperArm, elbowPivot);
    torsoGroup.add(shoulderPivot);

    return { shoulderPivot, elbowPivot };
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  // Articulated Legs (hip -> knee -> boot sole at y = -0.92 relative to pelvis)
  const buildLeg = (sideSign) => {
    const hipPivot = new THREE.Group();
    hipPivot.position.set(sideSign * 0.135, 0, 0);

    const thigh = makeBox(0.155, 0.42, 0.165, armorBaseMat, 0, -0.21, 0);
    const thighPlate = makeBox(0.165, 0.26, 0.04, cloakInnerMat, sideSign * 0.01, -0.18, -0.075);

    const kneePivot = new THREE.Group();
    kneePivot.position.set(0, -0.44, 0);

    const kneeGuard = makeBox(0.145, 0.11, 0.055, armorPlateMat, 0, -0.01, -0.085);
    const kneeTrim = makeBox(0.09, 0.03, 0.06, electricTrimMat, 0, 0.02, -0.088);
    const shinGreave = makeBox(0.14, 0.36, 0.15, armorPlateMat, 0, -0.2, 0);
    const boot = makeBox(0.152, 0.12, 0.245, darkJointMat, 0, -0.42, -0.035);
    const bootToePlate = makeBox(0.14, 0.065, 0.11, armorBaseMat, 0, -0.445, -0.11);

    kneePivot.add(kneeGuard, kneeTrim, shinGreave, boot, bootToePlate);
    hipPivot.add(thigh, thighPlate, kneePivot);
    pelvisGroup.add(hipPivot);

    return { hipPivot, kneePivot };
  };

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);

  return {
    root,
    parts: {
      pelvisGroup,
      torsoGroup,
      headGroup,
      cloakPivot,
      cloakTailPivot,
      backRuneCrystal,
      chestDiamond,
      runeLight,
      cyanGlowMat,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
    },
    dispose() {
      for (const geo of geometries) geo.dispose();
      for (const mat of materials) mat.dispose();
    },
  };
}

export function createPlayerSystem({ scene, camera, domElement, world } = {}) {
  const sampleWalkableHeight = (x, z) => {
    const fn =
      world && typeof world.getWalkableHeight === 'function'
        ? world.getWalkableHeight
        : fallbackGetWalkableHeight;
    const h = fn(x, z);
    return Number.isFinite(h) ? h : 0;
  };

  const resolveCollision = (nextX, nextZ, prevX, prevZ, radius = PLAYER_RADIUS) => {
    const fn =
      world && typeof world.resolveHorizontalCollision === 'function'
        ? world.resolveHorizontalCollision
        : fallbackResolveHorizontalCollision;
    const res = fn(nextX, nextZ, prevX, prevZ, radius);
    if (res && Number.isFinite(res.x) && Number.isFinite(res.z)) {
      return res;
    }
    return { x: nextX, z: nextZ, collided: false };
  };

  const initialClamped = clampToWorldBounds(
    Number.isFinite(SPAWN_POINT?.x) ? SPAWN_POINT.x : 0,
    Number.isFinite(SPAWN_POINT?.z) ? SPAWN_POINT.z : 16,
    WORLD_MARGIN
  );
  const initialResolved = resolveCollision(
    initialClamped.x,
    initialClamped.z,
    initialClamped.x,
    initialClamped.z,
    PLAYER_RADIUS
  );
  const initialY = sampleWalkableHeight(initialResolved.x, initialResolved.z);
  const initialYaw = Number.isFinite(SPAWN_POINT?.yaw) ? SPAWN_POINT.yaw : 0;

  const position = new THREE.Vector3(initialResolved.x, initialY, initialResolved.z);
  const lastSafePosition = position.clone();
  const velocity = new THREE.Vector3(0, 0, 0);

  let characterYaw = initialYaw;
  let cameraYaw = initialYaw;
  let cameraPitch = FOLLOW_DEFAULT_PITCH;
  let smoothedCamYaw = initialYaw;
  let smoothedCamPitch = FOLLOW_DEFAULT_PITCH;

  let cameraMode = 'follow';
  let followDistance = FOLLOW_DEFAULT_DIST;
  let orbitDistance = ORBIT_DEFAULT_DIST;
  let currentCamDistance = FOLLOW_DEFAULT_DIST;
  let obstructedDistance = FOLLOW_DEFAULT_DIST;
  let antiClipLift = 0;

  let controlsEnabled = true;
  let isGrounded = true;
  let isMoving = false;
  let isSprinting = false;
  let horizontalSpeed = 0;
  let coyoteTimer = COYOTE_TIME;
  let jumpBufferTimer = 0;
  let walkCyclePhase = 0;
  let landCompression = 0;
  let jumpPoseWeight = 0;
  let turnTilt = 0;
  let idleLookElapsed = 0;
  let internalElapsed = 0;

  const baseFov = camera && Number.isFinite(camera.fov) ? camera.fov : 58;

  // Rig & scene attachment
  const rig = createExplorerCharacterMesh();
  const mesh = rig.root;
  mesh.position.copy(position);
  mesh.rotation.y = characterYaw;
  if (scene && typeof scene.add === 'function') {
    scene.add(mesh);
  }

  // Camera tracking state
  const focusPivot = new THREE.Vector3(position.x, position.y + 1.68, position.z);
  const lookAtTarget = new THREE.Vector3(position.x, position.y + 1.56, position.z);
  const shoulderOffsetVec = new THREE.Vector3();

  // Keyboard & virtual input state (NEVER binds KeyC, KeyT, KeyE, or Escape — owned by gameplay.js)
  const pressedKeys = new Set();
  const virtualInput = {
    moveX: 0,
    moveZ: 0,
    sprint: false,
    jump: false,
  };
  let prevVirtualJump = false;

  // Pointer lock + drag + touch look state
  let isDragging = false;
  let dragMovedPx = 0;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let activeTouchId = null;
  let lastTouchX = 0;
  let lastTouchY = 0;

  const applyCameraLookDelta = (dx, dy, sensitivity) => {
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
    cameraYaw = normalizeAngle(cameraYaw - dx * sensitivity);
    const minP = cameraMode === 'orbit' ? ORBIT_MIN_PITCH : FOLLOW_MIN_PITCH;
    const maxP = cameraMode === 'orbit' ? ORBIT_MAX_PITCH : FOLLOW_MAX_PITCH;
    cameraPitch = THREE.MathUtils.clamp(cameraPitch + dy * sensitivity, minP, maxP);
    idleLookElapsed = 0;
  };

  const snapCameraBehindPlayer = () => {
    smoothedCamYaw = cameraYaw;
    smoothedCamPitch = cameraPitch;
    currentCamDistance = cameraMode === 'orbit' ? orbitDistance : followDistance;
    obstructedDistance = currentCamDistance;
    antiClipLift = 0;
    focusPivot.set(
      position.x,
      position.y + (cameraMode === 'orbit' ? 1.85 : 1.68),
      position.z
    );
    lookAtTarget.copy(focusPivot);
    updateCamera(0.016, true);
  };

  const MOVEMENT_CODES = new Set([
    'KeyW',
    'KeyA',
    'KeyS',
    'KeyD',
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ShiftLeft',
    'ShiftRight',
    'Space',
  ]);

  const onKeyDown = (event) => {
    if (!controlsEnabled || isEditableTarget(event.target)) return;
    const { code } = event;
    if (!MOVEMENT_CODES.has(code)) return;

    if (
      code === 'Space' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight'
    ) {
      event.preventDefault();
    }

    if (code === 'Space' && !pressedKeys.has('Space')) {
      jumpBufferTimer = JUMP_BUFFER_TIME;
    }
    pressedKeys.add(code);
  };

  const onKeyUp = (event) => {
    pressedKeys.delete(event.code);
  };

  const onWindowBlur = () => {
    pressedKeys.clear();
    isDragging = false;
    activeTouchId = null;
  };

  const onMouseDown = (event) => {
    if (!controlsEnabled) return;
    if (event.button !== 0 && event.button !== 2) return;
    isDragging = true;
    dragMovedPx = 0;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
  };

  const onMouseMove = (event) => {
    if (!controlsEnabled) return;
    const doc = typeof document !== 'undefined' ? document : null;
    if (doc && domElement && doc.pointerLockElement === domElement) {
      applyCameraLookDelta(event.movementX || 0, event.movementY || 0, MOUSE_LOOK_SENSITIVITY);
      return;
    }
    if (!isDragging) return;
    const dx = event.clientX - lastPointerX;
    const dy = event.clientY - lastPointerY;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    dragMovedPx += Math.hypot(dx, dy);
    applyCameraLookDelta(dx, dy, DRAG_LOOK_SENSITIVITY);
  };

  const onMouseUp = (event) => {
    const wasCleanClick = isDragging && dragMovedPx < 5 && event.button === 0;
    isDragging = false;

    if (!controlsEnabled || !wasCleanClick || !domElement) return;
    if (event.target !== domElement) return;
    const doc = typeof document !== 'undefined' ? document : null;
    if (doc && !doc.pointerLockElement && typeof domElement.requestPointerLock === 'function') {
      try {
        const maybePromise = domElement.requestPointerLock();
        if (maybePromise && typeof maybePromise.catch === 'function') {
          maybePromise.catch(() => {});
        }
      } catch {
        // Click-drag fallback remains active whenever pointer lock is unavailable or declined.
      }
    }
  };

  const onWheel = (event) => {
    if (!controlsEnabled) return;
    event.preventDefault();
    const zoomStep = THREE.MathUtils.clamp(event.deltaY, -140, 140) * 0.012;
    if (cameraMode === 'orbit') {
      orbitDistance = THREE.MathUtils.clamp(
        orbitDistance + zoomStep,
        ORBIT_MIN_DIST,
        ORBIT_MAX_DIST
      );
    } else {
      followDistance = THREE.MathUtils.clamp(
        followDistance + zoomStep,
        FOLLOW_MIN_DIST,
        FOLLOW_MAX_DIST
      );
    }
    idleLookElapsed = 0;
  };

  const onContextMenu = (event) => {
    if (controlsEnabled) {
      event.preventDefault();
    }
  };

  const onTouchStart = (event) => {
    if (!controlsEnabled || activeTouchId !== null) return;
    if (event.target !== domElement) return;
    const touch = event.changedTouches && event.changedTouches[0];
    if (!touch) return;
    activeTouchId = touch.identifier;
    lastTouchX = touch.clientX;
    lastTouchY = touch.clientY;
  };

  const onTouchMove = (event) => {
    if (!controlsEnabled || activeTouchId === null) return;
    for (let i = 0; i < event.changedTouches.length; i += 1) {
      const touch = event.changedTouches[i];
      if (touch.identifier === activeTouchId) {
        const dx = touch.clientX - lastTouchX;
        const dy = touch.clientY - lastTouchY;
        lastTouchX = touch.clientX;
        lastTouchY = touch.clientY;
        applyCameraLookDelta(dx, dy, TOUCH_LOOK_SENSITIVITY);
        break;
      }
    }
  };

  const onTouchEnd = (event) => {
    if (activeTouchId === null) return;
    for (let i = 0; i < event.changedTouches.length; i += 1) {
      if (event.changedTouches[i].identifier === activeTouchId) {
        activeTouchId = null;
        break;
      }
    }
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onWindowBlur);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  }
  if (domElement && typeof domElement.addEventListener === 'function') {
    domElement.addEventListener('mousedown', onMouseDown);
    domElement.addEventListener('wheel', onWheel, { passive: false });
    domElement.addEventListener('contextmenu', onContextMenu);
    domElement.addEventListener('touchstart', onTouchStart, { passive: true });
    domElement.addEventListener('touchmove', onTouchMove, { passive: true });
    domElement.addEventListener('touchend', onTouchEnd, { passive: true });
    domElement.addEventListener('touchcancel', onTouchEnd, { passive: true });
  }

  function stepPhysics(stepDt) {
    const waterGuardY = (Number.isFinite(WORLD_BOUNDS?.waterLevel) ? WORLD_BOUNDS.waterLevel : -2.4) - 0.25;

    // 1. Gather combined movement input in camera-relative XZ space
    let rawRight = 0;
    let rawBack = 0;
    let wantSprint = false;

    if (controlsEnabled) {
      const rightKey = pressedKeys.has('KeyD') || pressedKeys.has('ArrowRight') ? 1 : 0;
      const leftKey = pressedKeys.has('KeyA') || pressedKeys.has('ArrowLeft') ? 1 : 0;
      const backKey = pressedKeys.has('KeyS') || pressedKeys.has('ArrowDown') ? 1 : 0;
      const fwdKey = pressedKeys.has('KeyW') || pressedKeys.has('ArrowUp') ? 1 : 0;

      rawRight = rightKey - leftKey + virtualInput.moveX;
      rawBack = backKey - fwdKey + virtualInput.moveZ;
      wantSprint =
        pressedKeys.has('ShiftLeft') ||
        pressedKeys.has('ShiftRight') ||
        Boolean(virtualInput.sprint);

      if (pressedKeys.has('Space') && isGrounded && jumpBufferTimer <= 0) {
        // Holding Space on landing continues responsive traversal jumps
        jumpBufferTimer = 0.04;
      }
    }

    const inputMag = Math.hypot(rawRight, rawBack);
    const clampedMag = Math.min(1, inputMag);
    const hasMoveInput = inputMag > 1e-3;

    let targetVelX = 0;
    let targetVelZ = 0;

    if (hasMoveInput) {
      const normRight = rawRight / inputMag;
      const normForward = -rawBack / inputMag;

      const camFwdX = -Math.sin(cameraYaw);
      const camFwdZ = -Math.cos(cameraYaw);
      const camRightX = Math.cos(cameraYaw);
      const camRightZ = -Math.sin(cameraYaw);

      const moveDirX = camFwdX * normForward + camRightX * normRight;
      const moveDirZ = camFwdZ * normForward + camRightZ * normRight;
      const dirLen = Math.hypot(moveDirX, moveDirZ);

      if (dirLen > 1e-6) {
        const unitX = moveDirX / dirLen;
        const unitZ = moveDirZ / dirLen;
        const maxSpeed = wantSprint ? SPRINT_SPEED : WALK_SPEED;
        const desiredSpeed = maxSpeed * clampedMag;
        targetVelX = unitX * desiredSpeed;
        targetVelZ = unitZ * desiredSpeed;

        const desiredYaw = Math.atan2(-unitX, -unitZ);
        const prevYaw = characterYaw;
        characterYaw = dampAngle(characterYaw, desiredYaw, isGrounded ? 14.5 : 8.5, stepDt);
        const yawRate = normalizeAngle(characterYaw - prevYaw) / Math.max(stepDt, 1e-4);
        turnTilt = damp(turnTilt, THREE.MathUtils.clamp(-yawRate * 0.022, -0.14, 0.14), 10, stepDt);
      }
    } else {
      turnTilt = damp(turnTilt, 0, 10, stepDt);
    }

    const rate = hasMoveInput
      ? isGrounded
        ? GROUND_ACCEL
        : AIR_ACCEL
      : isGrounded
        ? GROUND_DECEL
        : AIR_DECEL;

    velocity.x = damp(velocity.x, targetVelX, rate, stepDt);
    velocity.z = damp(velocity.z, targetVelZ, rate, stepDt);
    if (!hasMoveInput && Math.hypot(velocity.x, velocity.z) < 0.03) {
      velocity.x = 0;
      velocity.z = 0;
    }

    // 2. Horizontal movement + world bounds + collider resolution + steep-slope/water guard
    const prevX = position.x;
    const prevZ = position.z;
    const currentGroundY = sampleWalkableHeight(prevX, prevZ);

    const candidateClamped = clampToWorldBounds(
      prevX + velocity.x * stepDt,
      prevZ + velocity.z * stepDt,
      WORLD_MARGIN
    );
    const resolved = resolveCollision(
      candidateClamped.x,
      candidateClamped.z,
      prevX,
      prevZ,
      PLAYER_RADIUS
    );

    let nextX = resolved.x;
    let nextZ = resolved.z;
    let nextGroundY = sampleWalkableHeight(nextX, nextZ);

    // Steep-cliff uphill guard: block tall sheer cliffs while allowing bridge thresholds & steps (<= 1.45u)
    const horizStep = Math.hypot(nextX - prevX, nextZ - prevZ);
    const baseRefY = Math.max(position.y, currentGroundY);
    const climbDelta = nextGroundY - baseRefY;
    let tooSteepClimb = climbDelta > 1.45;
    if (!tooSteepClimb && horizStep > 1e-4 && climbDelta > 0.38 && climbDelta / horizStep > 2.5) {
      const dirStepX = (nextX - prevX) / horizStep;
      const dirStepZ = (nextZ - prevZ) / horizStep;
      const aheadGroundY = sampleWalkableHeight(prevX + dirStepX * 0.75, prevZ + dirStepZ * 0.75);
      tooSteepClimb = aheadGroundY - baseRefY > 1.55;
    }

    if (tooSteepClimb) {
      // Attempt axis-aligned slide so player glides smoothly along cliff bases
      const slideX = resolveCollision(candidateClamped.x, prevZ, prevX, prevZ, PLAYER_RADIUS);
      const slideXGround = sampleWalkableHeight(slideX.x, slideX.z);
      const slideZ = resolveCollision(prevX, candidateClamped.z, prevX, prevZ, PLAYER_RADIUS);
      const slideZGround = sampleWalkableHeight(slideZ.x, slideZ.z);

      if (slideXGround - Math.max(position.y, currentGroundY) <= 0.35) {
        nextX = slideX.x;
        nextZ = slideX.z;
        nextGroundY = slideXGround;
        velocity.z = 0;
      } else if (slideZGround - Math.max(position.y, currentGroundY) <= 0.35) {
        nextX = slideZ.x;
        nextZ = slideZ.z;
        nextGroundY = slideZGround;
        velocity.x = 0;
      } else {
        nextX = prevX;
        nextZ = prevZ;
        nextGroundY = currentGroundY;
        velocity.x = 0;
        velocity.z = 0;
      }
    }

    // Deep-water shoreline slide guard while walking near ocean/river banks
    if (isGrounded && nextGroundY < waterGuardY && currentGroundY >= waterGuardY) {
      const slideX = resolveCollision(candidateClamped.x, prevZ, prevX, prevZ, PLAYER_RADIUS);
      const slideZ = resolveCollision(prevX, candidateClamped.z, prevX, prevZ, PLAYER_RADIUS);
      if (sampleWalkableHeight(slideX.x, slideX.z) >= waterGuardY) {
        nextX = slideX.x;
        nextZ = slideX.z;
        nextGroundY = sampleWalkableHeight(nextX, nextZ);
        velocity.z = 0;
      } else if (sampleWalkableHeight(slideZ.x, slideZ.z) >= waterGuardY) {
        nextX = slideZ.x;
        nextZ = slideZ.z;
        nextGroundY = sampleWalkableHeight(nextX, nextZ);
        velocity.x = 0;
      } else {
        nextX = prevX;
        nextZ = prevZ;
        nextGroundY = currentGroundY;
        velocity.x = 0;
        velocity.z = 0;
      }
    }

    position.x = nextX;
    position.z = nextZ;

    // 3. Vertical jump, coyote-time grace (100ms), gravity & guaranteed floor landing
    if (isGrounded) {
      coyoteTimer = COYOTE_TIME;
    } else {
      coyoteTimer = Math.max(0, coyoteTimer - stepDt);
    }
    jumpBufferTimer = Math.max(0, jumpBufferTimer - stepDt);

    if (controlsEnabled && jumpBufferTimer > 0 && coyoteTimer > 0) {
      velocity.y = JUMP_VELOCITY;
      isGrounded = false;
      coyoteTimer = 0;
      jumpBufferTimer = 0;
      jumpPoseWeight = 1.0;
    }

    velocity.y += GRAVITY * stepDt;
    let nextY = position.y + velocity.y * stepDt;
    const floorY = sampleWalkableHeight(position.x, position.z);

    if (nextY <= floorY) {
      if (!isGrounded && velocity.y < -4.5) {
        landCompression = Math.min(1, Math.abs(velocity.y) / 22);
      }
      nextY = floorY;
      velocity.y = 0;
      isGrounded = true;
    } else if (isGrounded && velocity.y <= 0 && nextY - floorY <= STEP_SNAP_DOWN) {
      // Smoothly follow downhill terrain & arched bridge decks without losing ground contact
      nextY = floorY;
      velocity.y = 0;
      isGrounded = true;
    } else {
      isGrounded = false;
    }

    // Hard mathematical guarantee: never sink below walkable height
    if (!Number.isFinite(nextY) || nextY < floorY) {
      nextY = floorY;
      velocity.y = 0;
      isGrounded = true;
    }

    position.y = nextY;

    // Deep-water rescue: if airborne leap lands below waterLevel - 0.25, slide back to last safe ground
    if (position.y < waterGuardY) {
      position.copy(lastSafePosition);
      position.y = Math.max(
        lastSafePosition.y,
        sampleWalkableHeight(lastSafePosition.x, lastSafePosition.z)
      );
      velocity.set(0, 0, 0);
      isGrounded = true;
      coyoteTimer = COYOTE_TIME;
    } else if (isGrounded && position.y >= waterGuardY + 0.12) {
      lastSafePosition.copy(position);
    }

    horizontalSpeed = Math.hypot(velocity.x, velocity.z);
    isMoving = horizontalSpeed > 0.25;
    isSprinting = isMoving && wantSprint && horizontalSpeed > WALK_SPEED + 0.6;
  }

  function updateCharacterAnimation(dt, elapsed) {
    const {
      pelvisGroup,
      torsoGroup,
      headGroup,
      cloakPivot,
      cloakTailPivot,
      backRuneCrystal,
      chestDiamond,
      runeLight,
      cyanGlowMat,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
    } = rig.parts;

    mesh.position.copy(position);
    mesh.rotation.y = characterYaw;

    const speedRatio = THREE.MathUtils.clamp(horizontalSpeed / WALK_SPEED, 0, 1.85);
    const moveBlend = THREE.MathUtils.clamp(horizontalSpeed / 2.6, 0, 1);
    const sprintBlend = THREE.MathUtils.clamp(
      (horizontalSpeed - WALK_SPEED) / (SPRINT_SPEED - WALK_SPEED),
      0,
      1
    );

    if (isGrounded && horizontalSpeed > 0.15) {
      const cadence = THREE.MathUtils.lerp(7.6, 13.4, sprintBlend);
      walkCyclePhase += dt * cadence * Math.min(1.25, Math.max(0.45, speedRatio));
    }

    landCompression = damp(landCompression, 0, 11, dt);
    jumpPoseWeight = damp(jumpPoseWeight, isGrounded ? 0 : 1, 10, dt);

    const sinPhase = Math.sin(walkCyclePhase);
    const cosPhase = Math.cos(walkCyclePhase);
    const doubleBounce = Math.abs(sinPhase);

    // Idle breathing + stride bounce + landing crouch
    const idleBreath = Math.sin(elapsed * 2.3) * 0.018 * (1 - moveBlend * 0.7);
    const strideBounce = doubleBounce * THREE.MathUtils.lerp(0.042, 0.088, sprintBlend) * moveBlend;
    const crouchDrop = landCompression * 0.13;

    pelvisGroup.position.y = 0.92 + idleBreath + strideBounce * (1 - jumpPoseWeight) - crouchDrop;
    pelvisGroup.rotation.z = turnTilt;

    // Forward athletic lean during walk/sprint & subtle landing pitch
    const targetTorsoLean =
      THREE.MathUtils.lerp(0.06, 0.24, sprintBlend) * moveBlend +
      landCompression * 0.14 -
      THREE.MathUtils.clamp(velocity.y * 0.008, -0.1, 0.1) * jumpPoseWeight;
    torsoGroup.rotation.x = damp(torsoGroup.rotation.x, targetTorsoLean, 12, dt);
    torsoGroup.rotation.y = damp(
      torsoGroup.rotation.y,
      -sinPhase * 0.09 * moveBlend * (1 - jumpPoseWeight * 0.6),
      12,
      dt
    );

    // Head stabilizes horizon slightly while torso leans
    headGroup.rotation.x = damp(
      headGroup.rotation.x,
      -targetTorsoLean * 0.55 + Math.sin(elapsed * 1.7) * 0.025 * (1 - moveBlend),
      12,
      dt
    );
    headGroup.rotation.y = damp(headGroup.rotation.y, -torsoGroup.rotation.y * 0.6, 12, dt);

    // Articulated leg & knee stride + airborne jump/fall posture
    const strideAmp = THREE.MathUtils.lerp(0.58, 0.96, sprintBlend) * moveBlend;
    const groundLeftHip = sinPhase * strideAmp;
    const groundRightHip = -sinPhase * strideAmp;
    const groundLeftKnee = Math.max(0, -cosPhase) * strideAmp * 0.95 + 0.06 * moveBlend;
    const groundRightKnee = Math.max(0, cosPhase) * strideAmp * 0.95 + 0.06 * moveBlend;

    const airAscend = THREE.MathUtils.clamp(velocity.y / JUMP_VELOCITY, -1, 1);
    const airLeftHip = -0.46 - airAscend * 0.18;
    const airRightHip = 0.22 - airAscend * 0.08;
    const airLeftKnee = 0.72;
    const airRightKnee = 0.36;

    leftLeg.hipPivot.rotation.x = damp(
      leftLeg.hipPivot.rotation.x,
      THREE.MathUtils.lerp(groundLeftHip, airLeftHip, jumpPoseWeight) - landCompression * 0.25,
      16,
      dt
    );
    rightLeg.hipPivot.rotation.x = damp(
      rightLeg.hipPivot.rotation.x,
      THREE.MathUtils.lerp(groundRightHip, airRightHip, jumpPoseWeight) - landCompression * 0.25,
      16,
      dt
    );
    leftLeg.kneePivot.rotation.x = damp(
      leftLeg.kneePivot.rotation.x,
      THREE.MathUtils.lerp(groundLeftKnee, airLeftKnee, jumpPoseWeight) + landCompression * 0.45,
      16,
      dt
    );
    rightLeg.kneePivot.rotation.x = damp(
      rightLeg.kneePivot.rotation.x,
      THREE.MathUtils.lerp(groundRightKnee, airRightKnee, jumpPoseWeight) + landCompression * 0.45,
      16,
      dt
    );

    // Counter-swinging articulated arms & elbows
    const armAmp = THREE.MathUtils.lerp(0.46, 0.88, sprintBlend) * moveBlend;
    const groundLeftArmX = -sinPhase * armAmp;
    const groundRightArmX = sinPhase * armAmp;
    const groundLeftElbowX = -0.22 - Math.max(0, sinPhase) * armAmp * 0.55 - sprintBlend * 0.28;
    const groundRightElbowX = -0.22 - Math.max(0, -sinPhase) * armAmp * 0.55 - sprintBlend * 0.28;

    const airArmX = 0.34 - airAscend * 0.26;
    const airArmSplay = 0.22 * jumpPoseWeight + 0.06;

    leftArm.shoulderPivot.rotation.x = damp(
      leftArm.shoulderPivot.rotation.x,
      THREE.MathUtils.lerp(groundLeftArmX, airArmX, jumpPoseWeight),
      15,
      dt
    );
    rightArm.shoulderPivot.rotation.x = damp(
      rightArm.shoulderPivot.rotation.x,
      THREE.MathUtils.lerp(groundRightArmX, airArmX, jumpPoseWeight),
      15,
      dt
    );
    leftArm.shoulderPivot.rotation.z = damp(leftArm.shoulderPivot.rotation.z, airArmSplay, 12, dt);
    rightArm.shoulderPivot.rotation.z = damp(
      rightArm.shoulderPivot.rotation.z,
      -airArmSplay,
      12,
      dt
    );
    leftArm.elbowPivot.rotation.x = damp(
      leftArm.elbowPivot.rotation.x,
      THREE.MathUtils.lerp(groundLeftElbowX, -0.52, jumpPoseWeight),
      15,
      dt
    );
    rightArm.elbowPivot.rotation.x = damp(
      rightArm.elbowPivot.rotation.x,
      THREE.MathUtils.lerp(groundRightElbowX, -0.52, jumpPoseWeight),
      15,
      dt
    );

    // Dynamic cloak billow from travel speed, wind ripple, and vertical velocity
    const fallBillow = THREE.MathUtils.clamp(-velocity.y * 0.025, -0.14, 0.45) * jumpPoseWeight;
    const windWave =
      Math.sin(elapsed * (3.2 + sprintBlend * 5.0)) * (0.03 + moveBlend * 0.065);
    const targetCloakAngle =
      0.08 + moveBlend * THREE.MathUtils.lerp(0.24, 0.56, sprintBlend) + fallBillow + windWave;
    cloakPivot.rotation.x = damp(cloakPivot.rotation.x, targetCloakAngle, 9, dt);
    cloakPivot.rotation.z = damp(cloakPivot.rotation.z, -turnTilt * 1.4, 8, dt);
    cloakTailPivot.rotation.x = damp(
      cloakTailPivot.rotation.x,
      0.05 + moveBlend * 0.22 + windWave * 1.35,
      7,
      dt
    );

    // Glowing ice-cyan rune crystal & visor energy pulse
    const energyPulse = 1.65 + Math.sin(elapsed * 3.4) * 0.28 + sprintBlend * 0.65 + jumpPoseWeight * 0.35;
    cyanGlowMat.emissiveIntensity = energyPulse;
    runeLight.intensity = 0.75 + sprintBlend * 0.45 + Math.sin(elapsed * 3.4) * 0.12;
    backRuneCrystal.position.y = 0.38 + Math.sin(elapsed * 2.8) * 0.018;
    backRuneCrystal.rotation.y = Math.sin(elapsed * 1.6) * 0.22;
    chestDiamond.rotation.y = Math.sin(elapsed * 1.9) * 0.12;
  }

  function updateCamera(dt, instant = false) {
    if (!camera) return;

    // Gentle scenic panoramic drift in Orbit mode when user hasn't touched camera or moved recently
    idleLookElapsed += dt;
    if (cameraMode === 'orbit' && !isDragging && !isMoving && idleLookElapsed > 2.4) {
      cameraYaw = normalizeAngle(cameraYaw + dt * 0.075);
    }

    const targetDist = cameraMode === 'orbit' ? orbitDistance : followDistance;
    if (instant) {
      smoothedCamYaw = cameraYaw;
      smoothedCamPitch = cameraPitch;
      currentCamDistance = targetDist;
    } else {
      smoothedCamYaw = dampAngle(smoothedCamYaw, cameraYaw, 18, dt);
      smoothedCamPitch = damp(smoothedCamPitch, cameraPitch, 18, dt);
      currentCamDistance = damp(currentCamDistance, targetDist, 9.5, dt);
    }

    // Hero shoulder framing in follow mode; centered monumental framing in orbit mode
    const camRightX = Math.cos(smoothedCamYaw);
    const camRightZ = -Math.sin(smoothedCamYaw);
    const shoulderAmount = cameraMode === 'orbit' ? 0 : 0.34;
    shoulderOffsetVec.set(
      camRightX * shoulderAmount + velocity.x * (cameraMode === 'orbit' ? 0.02 : 0.055),
      cameraMode === 'orbit' ? 1.88 : 1.68,
      camRightZ * shoulderAmount + velocity.z * (cameraMode === 'orbit' ? 0.02 : 0.055)
    );

    const desiredPivotX = position.x + shoulderOffsetVec.x;
    const desiredPivotY = position.y + shoulderOffsetVec.y;
    const desiredPivotZ = position.z + shoulderOffsetVec.z;

    if (instant) {
      focusPivot.set(desiredPivotX, desiredPivotY, desiredPivotZ);
    } else {
      focusPivot.x = damp(focusPivot.x, desiredPivotX, 14, dt);
      focusPivot.y = damp(focusPivot.y, desiredPivotY, isGrounded ? 13 : 9, dt);
      focusPivot.z = damp(focusPivot.z, desiredPivotZ, 14, dt);
    }

    const cosPitch = Math.cos(smoothedCamPitch);
    const rayDirX = Math.sin(smoothedCamYaw) * cosPitch;
    const rayDirY = Math.sin(smoothedCamPitch);
    const rayDirZ = Math.cos(smoothedCamYaw) * cosPitch;

    // 1. Collider anti-occlusion along ray from player head pivot to camera
    let clearFraction = 1.0;
    const raySamples = 7;
    for (let i = 1; i <= raySamples; i += 1) {
      const t = i / raySamples;
      const sx = focusPivot.x + rayDirX * currentCamDistance * t;
      const sz = focusPivot.z + rayDirZ * currentCamDistance * t;
      const prevT = (i - 1) / raySamples;
      const px = focusPivot.x + rayDirX * currentCamDistance * prevT;
      const pz = focusPivot.z + rayDirZ * currentCamDistance * prevT;
      const hit = resolveCollision(sx, sz, px, pz, 0.42);
      if (hit.collided) {
        clearFraction = Math.max(0.24, t - 0.09);
        break;
      }
    }

    const targetObstructedDist = Math.max(2.1, currentCamDistance * clearFraction);
    if (instant || targetObstructedDist < obstructedDistance) {
      // Pull in quickly when blocked so camera never clips inside fortress walls
      obstructedDistance = instant
        ? targetObstructedDist
        : damp(obstructedDistance, targetObstructedDist, 24, dt);
    } else {
      obstructedDistance = damp(obstructedDistance, targetObstructedDist, 7.5, dt);
    }

    const minBoundX = (WORLD_BOUNDS?.minX ?? -240) - 10;
    const maxBoundX = (WORLD_BOUNDS?.maxX ?? 240) + 10;
    const minBoundZ = (WORLD_BOUNDS?.minZ ?? -240) - 10;
    const maxBoundZ = (WORLD_BOUNDS?.maxZ ?? 240) + 10;

    const camX = THREE.MathUtils.clamp(
      focusPivot.x + rayDirX * obstructedDistance,
      minBoundX,
      maxBoundX
    );
    const baseCamY = focusPivot.y + rayDirY * obstructedDistance;
    const camZ = THREE.MathUtils.clamp(
      focusPivot.z + rayDirZ * obstructedDistance,
      minBoundZ,
      maxBoundZ
    );

    // 2. Multi-sample terrain & bridge anti-clipping along ray + final CAMERA_GROUND_CLEARANCE >= 1.35
    let requiredLift = 0;
    const terrainSamples = 6;
    for (let i = 1; i <= terrainSamples; i += 1) {
      const t = i / terrainSamples;
      const sx = THREE.MathUtils.lerp(focusPivot.x, camX, t);
      const sz = THREE.MathUtils.lerp(focusPivot.z, camZ, t);
      const rayY = THREE.MathUtils.lerp(focusPivot.y, baseCamY, t);
      const clearance = THREE.MathUtils.lerp(0.75, CAMERA_GROUND_CLEARANCE, t);
      const groundAtSample = sampleWalkableHeight(sx, sz) + clearance;
      if (groundAtSample > rayY) {
        requiredLift = Math.max(requiredLift, groundAtSample - rayY);
      }
    }

    if (instant || requiredLift > antiClipLift) {
      antiClipLift = instant ? requiredLift : damp(antiClipLift, requiredLift, 26, dt);
    } else {
      antiClipLift = damp(antiClipLift, requiredLift, 8, dt);
    }

    const minCamFloorY = sampleWalkableHeight(camX, camZ) + CAMERA_GROUND_CLEARANCE;
    const camY = Math.max(baseCamY + antiClipLift, minCamFloorY);

    camera.position.set(camX, camY, camZ);

    // Look slightly ahead along camera sightline in follow mode, or directly at player center in orbit mode
    const lookAhead = cameraMode === 'orbit' ? 0 : 1.35;
    const desiredLookX = focusPivot.x - Math.sin(smoothedCamYaw) * lookAhead;
    const desiredLookY =
      focusPivot.y + (cameraMode === 'orbit' ? -0.12 : 0.06 - smoothedCamPitch * 0.25);
    const desiredLookZ = focusPivot.z - Math.cos(smoothedCamYaw) * lookAhead;

    if (instant) {
      lookAtTarget.set(desiredLookX, desiredLookY, desiredLookZ);
    } else {
      lookAtTarget.x = damp(lookAtTarget.x, desiredLookX, 18, dt);
      lookAtTarget.y = damp(lookAtTarget.y, desiredLookY, 16, dt);
      lookAtTarget.z = damp(lookAtTarget.z, desiredLookZ, 18, dt);
    }

    camera.lookAt(lookAtTarget);

    // Subtle sprint FOV expansion
    if (typeof camera.updateProjectionMatrix === 'function' && Number.isFinite(camera.fov)) {
      const targetFov =
        baseFov + (isSprinting && cameraMode === 'follow' ? 5.2 : cameraMode === 'orbit' ? 2.0 : 0);
      const nextFov = instant ? targetFov : damp(camera.fov, targetFov, 7.5, dt);
      if (Math.abs(nextFov - camera.fov) > 0.015) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }
  }

  // Initialize camera framing right away
  snapCameraBehindPlayer();

  return {
    mesh,

    getPosition() {
      return position.clone();
    },

    getState() {
      return {
        cameraMode,
        isMoving,
        isSprinting,
        isGrounded,
        speed: Number.isFinite(horizontalSpeed) ? horizontalSpeed : 0,
        yaw: Number.isFinite(characterYaw) ? characterYaw : 0,
      };
    },

    toggleCameraMode() {
      if (cameraMode === 'follow') {
        cameraMode = 'orbit';
        cameraPitch = THREE.MathUtils.clamp(
          Math.max(cameraPitch, ORBIT_DEFAULT_PITCH * 0.85),
          ORBIT_MIN_PITCH,
          ORBIT_MAX_PITCH
        );
      } else {
        cameraMode = 'follow';
        cameraPitch = THREE.MathUtils.clamp(cameraPitch, FOLLOW_MIN_PITCH, FOLLOW_MAX_PITCH);
      }
      idleLookElapsed = 0;
      return cameraMode;
    },

    setControlsEnabled(enabled) {
      controlsEnabled = Boolean(enabled);
      if (!controlsEnabled) {
        pressedKeys.clear();
        virtualInput.moveX = 0;
        virtualInput.moveZ = 0;
        virtualInput.sprint = false;
        virtualInput.jump = false;
        prevVirtualJump = false;
        jumpBufferTimer = 0;
        isDragging = false;
        activeTouchId = null;

        const doc = typeof document !== 'undefined' ? document : null;
        if (doc && domElement && doc.pointerLockElement === domElement) {
          if (typeof doc.exitPointerLock === 'function') {
            try {
              doc.exitPointerLock();
            } catch {
              // Ignore pointer lock exit errors.
            }
          }
        }
      }
    },

    setVirtualInput(input = {}) {
      if (!input || typeof input !== 'object') {
        virtualInput.moveX = 0;
        virtualInput.moveZ = 0;
        virtualInput.sprint = false;
        virtualInput.jump = false;
        prevVirtualJump = false;
        return;
      }

      if (typeof input.moveX === 'number' && Number.isFinite(input.moveX)) {
        virtualInput.moveX = THREE.MathUtils.clamp(input.moveX, -1, 1);
      } else if (input.moveX === undefined) {
        virtualInput.moveX = 0;
      }

      if (typeof input.moveZ === 'number' && Number.isFinite(input.moveZ)) {
        virtualInput.moveZ = THREE.MathUtils.clamp(input.moveZ, -1, 1);
      } else if (input.moveZ === undefined) {
        virtualInput.moveZ = 0;
      }

      virtualInput.sprint = Boolean(input.sprint);
      const nextJump = Boolean(input.jump);
      if (nextJump && (!prevVirtualJump || isGrounded)) {
        jumpBufferTimer = JUMP_BUFFER_TIME;
      }
      virtualInput.jump = nextJump;
      prevVirtualJump = nextJump;
    },

    teleportTo(x, z, yaw) {
      const targetX = Number.isFinite(x) ? x : position.x;
      const targetZ = Number.isFinite(z) ? z : position.z;
      const clamped = clampToWorldBounds(targetX, targetZ, WORLD_MARGIN);
      const resolved = resolveCollision(
        clamped.x,
        clamped.z,
        clamped.x,
        clamped.z,
        PLAYER_RADIUS
      );
      const groundY = sampleWalkableHeight(resolved.x, resolved.z);

      position.set(resolved.x, groundY, resolved.z);
      lastSafePosition.copy(position);
      velocity.set(0, 0, 0);
      horizontalSpeed = 0;
      isMoving = false;
      isSprinting = false;
      isGrounded = true;
      coyoteTimer = COYOTE_TIME;
      jumpBufferTimer = 0;
      landCompression = 0;
      jumpPoseWeight = 0;

      if (typeof yaw === 'number' && Number.isFinite(yaw)) {
        characterYaw = normalizeAngle(yaw);
        cameraYaw = characterYaw;
      }

      mesh.position.copy(position);
      mesh.rotation.y = characterYaw;
      snapCameraBehindPlayer();
    },

    update(dt, elapsed) {
      const safeDt = Number.isFinite(dt) && dt > 0 ? Math.min(dt, 0.05) : 0;
      internalElapsed = Number.isFinite(elapsed) ? elapsed : internalElapsed + safeDt;

      if (safeDt > 0) {
        const substeps = Math.max(1, Math.ceil(safeDt / MAX_SUBSTEP_DT));
        const stepDt = safeDt / substeps;
        for (let i = 0; i < substeps; i += 1) {
          stepPhysics(stepDt);
        }
        updateCharacterAnimation(safeDt, internalElapsed);
        updateCamera(safeDt, false);
      } else {
        mesh.position.copy(position);
        mesh.rotation.y = characterYaw;
      }
    },

    dispose() {
      if (typeof window !== 'undefined') {
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        window.removeEventListener('blur', onWindowBlur);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
      }
      if (domElement && typeof domElement.removeEventListener === 'function') {
        domElement.removeEventListener('mousedown', onMouseDown);
        domElement.removeEventListener('wheel', onWheel);
        domElement.removeEventListener('contextmenu', onContextMenu);
        domElement.removeEventListener('touchstart', onTouchStart);
        domElement.removeEventListener('touchmove', onTouchMove);
        domElement.removeEventListener('touchend', onTouchEnd);
        domElement.removeEventListener('touchcancel', onTouchEnd);
      }
      const doc = typeof document !== 'undefined' ? document : null;
      if (doc && domElement && doc.pointerLockElement === domElement) {
        if (typeof doc.exitPointerLock === 'function') {
          try {
            doc.exitPointerLock();
          } catch {
            // Ignore pointer lock exit errors.
          }
        }
      }
      if (scene && typeof scene.remove === 'function') {
        scene.remove(mesh);
      }
      rig.dispose();
    },
  };
}
