import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { AtmosphericCanvas } from './AtmosphericCanvas';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';

function createSoftGlowTexture(
  innerColor: string,
  outerColor: string
): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.45, outerColor);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Selective Three.js 3D atmospheric environment complementing the Hero castle video:
 * - 3D depth-distributed floating embers & twilight ash motes
 * - Subtle 3D volumetric-style drifting fog planes at staggered z-depths
 * - Mouse-driven camera parallax & subtle scroll depth drift
 * - Auto-pauses off-screen & when tab is hidden
 * - Full WebGL resource disposal on unmount & graceful Canvas 2D fallback if WebGL is unavailable
 */
export function ThreeAtmosphere() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (prefersReduced || webglFailed) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    if (!renderer.getContext()) {
      renderer.dispose();
      setWebglFailed(true);
      return;
    }

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    const canvasEl = renderer.domElement;
    canvasEl.style.width = '100%';
    canvasEl.style.height = '100%';
    canvasEl.style.display = 'block';
    canvasEl.setAttribute('aria-hidden', 'true');
    container.appendChild(canvasEl);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090a0d, 0.045);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 40);
    camera.position.set(0, 0, 10);

    // 1. 3D Floating Embers & Twilight Ash Particles
    const particleCount = 135;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    const goldColor = new THREE.Color(0xe3c580);
    const crimsonColor = new THREE.Color(0xc43138);
    const ashColor = new THREE.Color(0xaab4c2);

    for (let i = 0; i < particleCount; i += 1) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 18;
      positions[i3 + 1] = (Math.random() - 0.5) * 12;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;

      const roll = Math.random();
      const c = roll < 0.62 ? goldColor : roll < 0.84 ? crimsonColor : ashColor;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;

      speeds[i] =
        roll >= 0.84
          ? -(0.005 + Math.random() * 0.008)
          : 0.008 + Math.random() * 0.014;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const emberTexture = createSoftGlowTexture(
      'rgba(255, 240, 200, 1)',
      'rgba(201, 164, 92, 0.35)'
    );

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.24,
      map: emberTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 2. Subtle 3D Drifting Fog Planes at Staggered Depths
    const fogTexture = createSoftGlowTexture(
      'rgba(201, 164, 92, 0.14)',
      'rgba(118, 43, 50, 0.06)'
    );
    const fogGeometry = new THREE.PlaneGeometry(14, 7);
    const fogMaterialA = new THREE.MeshBasicMaterial({
      map: fogTexture,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const fogMaterialB = new THREE.MeshBasicMaterial({
      map: fogTexture,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });

    const fogPlaneA = new THREE.Mesh(fogGeometry, fogMaterialA);
    fogPlaneA.position.set(-2.5, -2.2, -3.2);
    scene.add(fogPlaneA);

    const fogPlaneB = new THREE.Mesh(fogGeometry, fogMaterialB);
    fogPlaneB.position.set(2.8, -1.5, -5.5);
    scene.add(fogPlaneB);

    // Pointer & Scroll Depth State
    let targetMouseX = 0;
    let targetMouseY = 0;
    let isVisible = true;
    let rafId = 0;
    let elapsed = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!renderer || !container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible || document.hidden || !renderer) return;

      elapsed += 0.014;

      // Update 3D ember drift
      const posAttr = particleGeometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i += 1) {
        const i3 = i * 3;
        arr[i3] += Math.sin(elapsed + phases[i]) * 0.0045;
        arr[i3 + 1] += speeds[i];

        if (arr[i3 + 1] > 6.5) {
          arr[i3 + 1] = -6.5;
          arr[i3] = (Math.random() - 0.5) * 18;
        } else if (arr[i3 + 1] < -6.5) {
          arr[i3 + 1] = 6.5;
          arr[i3] = (Math.random() - 0.5) * 18;
        }
      }
      posAttr.needsUpdate = true;

      // Gentle 3D fog drift
      fogPlaneA.position.x = -2.5 + Math.sin(elapsed * 0.28) * 1.4;
      fogPlaneB.position.x = 2.8 + Math.cos(elapsed * 0.22) * 1.6;

      // Damped camera parallax from mouse & subtle scroll depth
      const scrollRatio = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      const desiredCamX = targetMouseX * 0.55;
      const desiredCamY = -targetMouseY * 0.35 - scrollRatio * 0.45;
      camera.position.x += (desiredCamX - camera.position.x) * 0.05;
      camera.position.y += (desiredCamY - camera.position.y) * 0.05;
      camera.lookAt(0, -scrollRatio * 0.25, 0);

      renderer.render(scene, camera);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      particleGeometry.dispose();
      particleMaterial.dispose();
      emberTexture.dispose();
      fogGeometry.dispose();
      fogMaterialA.dispose();
      fogMaterialB.dispose();
      fogTexture.dispose();
      renderer?.dispose();

      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, [prefersReduced, webglFailed]);

  if (prefersReduced) {
    return null;
  }

  if (webglFailed) {
    return <AtmosphericCanvas density="hero" />;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
export default ThreeAtmosphere;
