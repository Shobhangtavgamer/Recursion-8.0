import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';

/**
 * Global fixed WebGL 3D scroll-rotation stage.
 * Scroll drives a smooth multi-axis rotation (with inertial easing) for a cinematic 3D feel.
 * No ribbons/curvy lines, no scattered blocks — just one cohesive crystalline form.
 */
export function OneThreadScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (prefersReduced || webglFailed || typeof window === 'undefined') return;
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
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

    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.03);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 11);

    // One cohesive 3D form (nested crystalline wireframes) — no scattered pieces
    const world = new THREE.Group();
    scene.add(world);

    const outerGeo = new THREE.IcosahedronGeometry(2.8, 0);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xd4d4d4,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const outer = new THREE.Mesh(outerGeo, outerMat);
    world.add(outer);

    const midGeo = new THREE.IcosahedronGeometry(1.9, 0);
    const midMat = new THREE.MeshBasicMaterial({
      color: 0x8a8a8a,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const mid = new THREE.Mesh(midGeo, midMat);
    world.add(mid);

    const innerGeo = new THREE.OctahedronGeometry(1.05, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xf5f5f5,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    world.add(inner);

    // Minimal angular dust for depth (diamonds, not circles) — no blocks
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const colCyan = new THREE.Color('#E5E5E5');
    const colViolet = new THREE.Color('#9E9E9E');
    const colCrimson = new THREE.Color('#6B6B6B');
    for (let i = 0; i < particleCount; i += 1) {
      const i3 = i * 3;
      const radius = 5.5 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.65;
      positions[i3 + 2] = radius * Math.cos(phi) * 0.55;
      const pick = Math.random();
      const c = pick < 0.58 ? colCyan : pick < 0.86 ? colViolet : colCrimson;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute vec3 color;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(24.0 / -mvPosition.z, 0.8, 3.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          vec2 p = abs(gl_PointCoord - vec2(0.5));
          float d = p.x + p.y;
          if (d > 0.5) discard;
          float alpha = (0.5 - d) * 1.3;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
    });
    const points = new THREE.Points(particleGeo, particleMat);
    scene.add(points);

    // Scroll + pointer state (lerped for smooth "rotating in its own way" feel)
    let targetScroll = 0;
    let smoothScroll = 0;
    let targetPtrX = 0;
    let targetPtrY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;
    let rafId = 0;
    let clock = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    updateScrollTarget();

    const onPointerMove = (e: PointerEvent) => {
      targetPtrX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPtrY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!renderer) return;
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateScrollTarget();
    };

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden || !renderer) return;

      clock += 0.008;
      // Smooth inertial follow (like the reference's eased scroll-driven motion)
      smoothScroll += (targetScroll - smoothScroll) * 0.055;
      smoothPtrX += (targetPtrX - smoothPtrX) * 0.035;
      smoothPtrY += (targetPtrY - smoothPtrY) * 0.035;

      // Primary scroll-driven rotation (multi-axis) — the main 3D rotating behavior
      const rotY = smoothScroll * Math.PI * 2.4;
      const rotX = smoothScroll * Math.PI * 0.7;
      const rotZ = Math.sin(smoothScroll * Math.PI * 1.2) * 0.18;

      world.rotation.y = rotY + smoothPtrX * 0.4;
      world.rotation.x = rotX * 0.35 - smoothPtrY * 0.2;
      world.rotation.z = rotZ;

      // Layered counter-rotation for depth (single cohesive object, different speeds)
      outer.rotation.y = rotY * 0.25 + clock * 0.04;
      outer.rotation.x = -rotX * 0.12;
      mid.rotation.y = -rotY * 0.18 + clock * 0.06;
      mid.rotation.x = rotX * 0.22;
      inner.rotation.y = rotY * 0.4 - clock * 0.05;
      inner.rotation.z = rotX * 0.15;

      // Gentle camera orbit/drift to enhance 3D rotation feel
      camera.position.x = Math.sin(smoothScroll * Math.PI * 0.5) * 1.2 + smoothPtrX * 0.7;
      camera.position.y = (smoothScroll - 0.5) * -0.8 - smoothPtrY * 0.4;
      camera.position.z = 11 - Math.sin(smoothScroll * Math.PI) * 1.1;
      camera.lookAt(0, 0, 0);

      // Subtle dust parallax rotation
      points.rotation.y = smoothScroll * Math.PI * 1.1 + clock * 0.015;
      points.rotation.x = smoothScroll * 0.25;

      renderer.render(scene, camera);
    };

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      outerGeo.dispose();
      outerMat.dispose();
      midGeo.dispose();
      midMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer?.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [prefersReduced, webglFailed]);

  if (prefersReduced || webglFailed) return null;

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}

export default OneThreadScene;
