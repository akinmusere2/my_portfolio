"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useApp } from "@/components/providers/AppProviders";

export function HeroWebGLCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme, konamiActive } = useApp();
  const themeRef = useRef(theme);
  const konamiRef = useRef(konamiActive);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    konamiRef.current = konamiActive;
  }, [konamiActive]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.z = 8.5;

    // Vibrant luminous multi-hue particle field
    const count = 420;
    const positions = new Float32Array(count * 3);
    const basePositions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#FF5A2A"), // Coral orange
      new THREE.Color("#2548FF"), // Royal cobalt
      new THREE.Color("#7C3AED"), // Electric violet
      new THREE.Color("#F59E0B"), // Amber gold
      new THREE.Color("#10B981"), // Fresh emerald
      new THREE.Color("#E11D48"), // Crimson berry
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 18;
      const y = (Math.random() - 0.5) * 11;
      const z = (Math.random() - 0.5) * 6;
      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;
      basePositions[i3] = x;
      basePositions[i3 + 1] = y;
      basePositions[i3 + 2] = z;

      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.068,
      vertexColors: true,
      transparent: true,
      opacity: themeRef.current === "dark" ? 0.65 : 0.45,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Sculptural colorful luminous wireframe rings
    const ringGeo = new THREE.TorusGeometry(2.85, 0.011, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff5a2a,
      transparent: true,
      opacity: themeRef.current === "dark" ? 0.22 : 0.14,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(1.6, 0.2, -1.5);
    ring.rotation.x = 0.85;
    ring.rotation.y = 0.32;
    scene.add(ring);

    const ring2Geo = new THREE.TorusGeometry(3.65, 0.009, 12, 140);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x2548ff,
      transparent: true,
      opacity: themeRef.current === "dark" ? 0.2 : 0.12,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.position.set(-2.4, -0.5, -2.5);
    ring2.rotation.x = 1.15;
    ring2.rotation.y = -0.45;
    scene.add(ring2);

    const target = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };

    const handlePointerMove = (e: MouseEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mouse.x += (target.x - mouse.x) * 0.045;
      mouse.y += (target.y - mouse.y) * 0.045;

      const isDark = themeRef.current === "dark";
      const isKonami = konamiRef.current;

      particleMat.opacity = isKonami ? 0.85 : isDark ? 0.62 : 0.42;
      ringMat.color.setHex(isKonami ? 0xf59e0b : 0xff5a2a);
      ringMat.opacity = isKonami ? 0.38 : isDark ? 0.2 : 0.13;
      ring2Mat.color.setHex(isKonami ? 0x10b981 : 0x2548ff);
      ring2Mat.opacity = isKonami ? 0.34 : isDark ? 0.18 : 0.11;

      const posAttr = particleGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const bx = basePositions[i3];
        const by = basePositions[i3 + 1];
        posAttr.array[i3 + 1] = by + Math.sin(t * 0.35 + bx * 0.45) * 0.16;
      }
      posAttr.needsUpdate = true;

      particles.rotation.y = mouse.x * 0.12 + t * 0.015;
      particles.rotation.x = -mouse.y * 0.08;

      ring.rotation.z = t * 0.08;
      ring.position.x = 1.6 + mouse.x * 0.45;
      ring.position.y = 0.2 + mouse.y * 0.32;

      ring2.rotation.z = -t * 0.055;
      ring2.position.x = -2.4 - mouse.x * 0.3;
      ring2.position.y = -0.5 - mouse.y * 0.22;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      particleGeo.dispose();
      particleMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
      aria-hidden="true"
    />
  );
}
