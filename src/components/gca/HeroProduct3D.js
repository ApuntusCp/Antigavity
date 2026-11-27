'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import * as THREE from 'three';
import { ArrowUpRight, Rotate3d, Sparkles } from 'lucide-react';

const formatCOP = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(val || 0);

export default function HeroProduct3D({ products = [], initialHeroSku = 'placa-nfc-teca' }) {
  const mountRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [heroSku, setHeroSku] = useState(initialHeroSku);

  // Sincronizar con selección guardada desde /admin?module=gca_web
  useEffect(() => {
    const syncSku = () => {
      try {
        const saved = localStorage.getItem('gca_hero_sku');
        if (saved) setHeroSku(saved);
      } catch {}
    };
    syncSku();
    window.addEventListener('gca-hero-updated', syncSku);
    return () => window.removeEventListener('gca-hero-updated', syncSku);
  }, []);

  const activeProduct =
    products.find((p) => p.sku === heroSku || p.id === heroSku) ||
    products[0] || {
      sku: 'placa-nfc-teca',
      name: 'Placa Inteligente NFC + QR Madera Teca',
      price: 89000,
      productType: 'physical',
      universe: 'Físico',
    };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 5.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Iluminación editorial Trópico Neón
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe8b931, 2.2);
    keyLight.position.set(3, 4, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xc8ff2e, 3.5, 14);
    rimLight.position.set(-2.5, -1.5, 2.5);
    scene.add(rimLight);

    // Grupo principal del producto 3D
    const group = new THREE.Group();
    scene.add(group);

    const isAcrylic = (activeProduct.sku || '').includes('acrilico');
    const isDigital = activeProduct.productType === 'digital';

    // Cuerpo principal
    const bodyGeo = isDigital
      ? new THREE.BoxGeometry(2.1, 2.7, 0.14)
      : new THREE.BoxGeometry(2.3, 2.3, 0.24);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: isAcrylic ? 0x0b0e0c : isDigital ? 0x111710 : 0x5c3a21,
      roughness: isAcrylic ? 0.18 : 0.55,
      metalness: isAcrylic ? 0.55 : 0.15,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    group.add(bodyMesh);

    // Marco / bisel luminoso
    const edges = new THREE.EdgesGeometry(bodyGeo);
    const lineMat = new THREE.LineBasicMaterial({
      color: isDigital ? 0xe8b931 : 0xc8ff2e,
      transparent: true,
      opacity: 0.9,
    });
    const wireframe = new THREE.LineSegments(edges, lineMat);
    wireframe.scale.set(1.015, 1.015, 1.05);
    group.add(wireframe);

    // Núcleo QR / Chip NFC frontal
    const coreGeo = new THREE.BoxGeometry(0.95, 0.95, 0.05);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0a0f06,
      emissive: isDigital ? 0x3b2c06 : 0x1e2e05,
      roughness: 0.3,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.z = isDigital ? 0.09 : 0.14;
    group.add(coreMesh);

    // Acentos QR / NFC en neón lima y oro
    const dotGeo = new THREE.BoxGeometry(0.24, 0.24, 0.04);
    const limaMat = new THREE.MeshStandardMaterial({
      color: 0xc8ff2e,
      emissive: 0xc8ff2e,
      emissiveIntensity: 0.7,
    });
    const oroMat = new THREE.MeshStandardMaterial({
      color: 0xe8b931,
      emissive: 0xe8b931,
      emissiveIntensity: 0.55,
    });

    const positions = [
      [-0.26, 0.26, limaMat],
      [0.26, 0.26, oroMat],
      [-0.26, -0.26, oroMat],
      [0.26, -0.26, limaMat],
    ];
    positions.forEach(([x, y, mat]) => {
      const m = new THREE.Mesh(dotGeo, mat);
      m.position.set(x, y, isDigital ? 0.12 : 0.17);
      group.add(m);
    });

    // Anillo orbital NFC
    const ringGeo = new THREE.TorusGeometry(1.75, 0.022, 16, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: isDigital ? 0xe8b931 : 0xc8ff2e,
      transparent: true,
      opacity: 0.55,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = 0.35;
    group.add(ringMesh);

    group.rotation.y = -0.35;
    group.rotation.x = 0.15;

    let rafId = 0;
    const animate = () => {
      if (!reducedMotion) {
        group.rotation.y += 0.006;
        group.rotation.x = 0.15 + pointerRef.current.y * 0.22;
        group.rotation.z = -pointerRef.current.x * 0.12;
        ringMesh.rotation.z += 0.008;
      }
      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      bodyGeo.dispose();
      bodyMat.dispose();
      edges.dispose();
      lineMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      dotGeo.dispose();
      limaMat.dispose();
      oroMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
    };
  }, [activeProduct.sku, activeProduct.productType]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className="relative flex flex-col items-center justify-between rounded-3xl border border-[var(--lima)]/30 bg-black/45 p-5 backdrop-blur-xl shadow-[0_0_60px_rgba(200,255,46,0.12)]"
    >
      <div className="flex w-full items-center justify-between text-[11px] font-bold uppercase tracking-widest">
        <span className="inline-flex items-center gap-1.5 text-[var(--lima)]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Pieza 3D Destacada</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[var(--muted)]">
          <Rotate3d className="h-3.5 w-3.5 text-[var(--oro)]" />
          <span>Interactivo</span>
        </span>
      </div>

      <div
        ref={mountRef}
        aria-label={`Modelo 3D interactivo de ${activeProduct.name || activeProduct.title}`}
        className="h-[260px] w-full sm:h-[320px] cursor-grab active:cursor-grabbing"
      />

      <div className="w-full flex items-center justify-between gap-3 border-t border-white/10 pt-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[var(--blanco)]">
            {activeProduct.name || activeProduct.title}
          </p>
          <p className="gca-font-editorial text-xs font-bold text-[var(--lima)]">
            {formatCOP(activeProduct.discountPrice || activeProduct.price)} COP
          </p>
        </div>
        <Link
          href={`/product/${encodeURIComponent(activeProduct.sku)}`}
          className="gca-font-editorial shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[var(--lima)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--tinta)] hover:bg-[var(--oro)]"
        >
          <span>Ver</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
