/**
 * RECURSION 8.0: THE FIVE KINGDOMS — Standalone 3D Explorer Bootstrap Entry
 * Works directly in browser via ES Module Import Map (`three@0.170.0`) with zero bundler required.
 */

import * as THREE from 'three';
import { createWorld } from './world.js';
import { createPlayerSystem } from './player.js';
import { createAudioEngine } from './audio.js';
import { createGameplayController } from './gameplay.js';

function bootstrapExplorer() {
  const stage = document.getElementById('explorer-stage');
  const fallback = document.getElementById('webgl-fallback');
  if (!stage) return;

  let renderer = null;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
  } catch (err) {
    console.error('WebGLRenderer initialization failed:', err);
    fallback?.classList.add('is-visible');
    return;
  }

  if (!renderer.getContext()) {
    renderer.dispose();
    fallback?.classList.add('is-visible');
    return;
  }

  const width = Math.max(1, window.innerWidth);
  const height = Math.max(1, window.innerHeight);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x040914);

  const camera = new THREE.PerspectiveCamera(58, width / height, 0.25, 950);

  const world = createWorld(scene);
  const player = createPlayerSystem({
    scene,
    camera,
    domElement: renderer.domElement,
    world,
  });
  const audio = createAudioEngine();
  const gameplay = createGameplayController({
    world,
    player,
    audio,
  });

  // Expose live debug & verification handle for @verifier and QA tools
  window.__RECURSION_EXPLORER__ = {
    THREE,
    scene,
    camera,
    renderer,
    world,
    player,
    audio,
    gameplay,
    getState: () => gameplay.getSnapshot(),
  };

  let rafId = 0;
  let lastTime = performance.now();
  let elapsed = 0;
  let disposed = false;

  const onResize = () => {
    if (disposed) return;
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };

  const animate = (now) => {
    if (disposed) return;
    rafId = window.requestAnimationFrame(animate);

    if (document.hidden) {
      lastTime = now;
      return;
    }

    const rawDt = (now - lastTime) * 0.001;
    lastTime = now;
    const dt = Number.isFinite(rawDt) ? Math.min(0.05, Math.max(0, rawDt)) : 0.016;
    elapsed += dt;

    player.update(dt, elapsed);
    const playerPos = player.getPosition();
    world.update(dt, elapsed, { x: playerPos.x, y: playerPos.y, z: playerPos.z });
    gameplay.update(dt, elapsed);

    renderer.render(scene, camera);
  };

  window.addEventListener('resize', onResize, { passive: true });
  rafId = window.requestAnimationFrame(animate);

  window.addEventListener('beforeunload', () => {
    disposed = true;
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
    gameplay.dispose();
    player.dispose();
    audio.dispose();
    renderer.dispose();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapExplorer, { once: true });
} else {
  bootstrapExplorer();
}
