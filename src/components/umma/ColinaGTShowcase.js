'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// Visor del vehículo original "Colina GT" (asset propio de GCA, ver docs/colina-gt/PROVENANCE.md).
// Giro automático suave; arrastrar para rotar; rueda para acercar/alejar.
export default function ColinaGTShowcase({ url = '/models/colina-gt.glb' }) {
  const mountRef = useRef(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return undefined;
    let disposed = false;
    let raf = 0;

    const width = el.clientWidth || 480;
    const height = el.clientHeight || 300;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.cursor = 'grab';

    scene.add(new THREE.HemisphereLight(0xfff4d6, 0x0d1510, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 6, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xc8ff2e, 1.4);
    rim.position.set(-5, 3, -4);
    scene.add(rim);

    // Piso circular tipo plano arquitectónico
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.9, 3.0, 96),
      new THREE.MeshBasicMaterial({ color: 0xe8b931, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.001;
    scene.add(ring);

    const pivot = new THREE.Group();
    scene.add(pivot);

    let yaw = -0.6;
    let pitch = 0.22;
    let dist = 7.2;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let idle = 0;

    new GLTFLoader().load(
      url,
      (gltf) => {
        if (disposed) return;
        pivot.add(gltf.scene);
        setStatus('ready');
      },
      undefined,
      () => !disposed && setStatus('error')
    );

    const onDown = (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; renderer.domElement.style.cursor = 'grabbing'; };
    const onMove = (e) => {
      if (!dragging) return;
      yaw += (e.clientX - lastX) * 0.01;
      pitch = Math.min(0.9, Math.max(0.02, pitch + (e.clientY - lastY) * 0.005));
      lastX = e.clientX; lastY = e.clientY; idle = 0;
    };
    const onUp = () => { dragging = false; renderer.domElement.style.cursor = 'grab'; };
    const onWheel = (e) => { e.preventDefault(); dist = Math.min(11, Math.max(4.5, dist + e.deltaY * 0.004)); };
    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = clock.getDelta();
      idle += dt;
      if (!dragging && !reduce && idle > 1.2) yaw += dt * 0.35;
      pivot.position.y = 0.04 + Math.sin(clock.elapsedTime * 1.4) * 0.025;
      camera.position.set(Math.sin(yaw) * Math.cos(pitch) * dist, Math.sin(pitch) * dist + 0.6, Math.cos(yaw) * Math.cos(pitch) * dist);
      camera.lookAt(0, 0.6, 0);
      renderer.render(scene, camera);
    };
    tick();

    const ro = new ResizeObserver(() => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    ro.observe(el);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('wheel', onWheel);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, [url]);

  return (
    <div className="relative mb-5 h-[260px] w-full overflow-hidden rounded-none border border-[var(--glass-border)] bg-[var(--moss)] sm:h-[300px]">
      <div ref={mountRef} className="absolute inset-0" aria-label="Vehículo Colina GT en 3D, arrastra para rotar" role="img" />
      {status === 'loading' && (
        <p className="absolute inset-0 flex items-center justify-center font-mono text-xs text-[var(--text-muted)]">Cargando Colina GT…</p>
      )}
      {status === 'error' && (
        <p className="absolute inset-0 flex items-center justify-center font-mono text-xs text-[var(--text-muted)]">No se pudo cargar el modelo.</p>
      )}
      <span className="pointer-events-none absolute bottom-2 left-3 font-mono text-[10px] uppercase tracking-widest text-[var(--accent-gold)]">
        Colina GT · diseño original GCA
      </span>
    </div>
  );
}
