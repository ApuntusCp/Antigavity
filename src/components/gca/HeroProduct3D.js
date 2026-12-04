'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { ThreeMFLoader } from 'three/examples/jsm/loaders/3MFLoader.js';

function detectFormat(buffer, hint = '') {
  const clean = String(hint || '').toLowerCase().split('?')[0].split('#')[0];
  if (buffer && buffer.byteLength >= 4) {
    const u8 = new Uint8Array(buffer, 0, Math.min(buffer.byteLength, 128));
    if (u8[0] === 0x50 && u8[1] === 0x4b && u8[2] === 0x03 && u8[3] === 0x04) return '3mf';
    if (u8[0] === 0x67 && u8[1] === 0x6c && u8[2] === 0x54 && u8[3] === 0x46) return 'glb';
    const ascii = String.fromCharCode(...u8.slice(0, 16)).toLowerCase();
    if (ascii.startsWith('solid')) return 'stl';
    if (ascii.trimStart().startsWith('{')) return 'gltf';
  }
  if (clean.endsWith('.3mf')) return '3mf';
  if (clean.endsWith('.stl')) return 'stl';
  if (clean.endsWith('.obj')) return 'obj';
  if (clean.endsWith('.gltf')) return 'gltf';
  if (clean.endsWith('.glb')) return 'glb';
  if (buffer && buffer.byteLength > 84) {
    const view = new DataView(buffer);
    if (84 + view.getUint32(80, true) * 50 === buffer.byteLength) return 'stl';
  }
  return 'glb';
}

async function parse3DGroup(url, fileName, chassisColor) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buffer = await res.arrayBuffer();
  const headerName = res.headers.get('x-gca-model-filename') || '';
  const fmt = detectFormat(buffer, fileName || headerName || url);

  if (fmt === '3mf') {
    return new ThreeMFLoader().parse(buffer);
  }
  if (fmt === 'stl') {
    const geom = new STLLoader().parse(buffer);
    geom.computeVertexNormals();
    const mesh = new THREE.Mesh(
      geom,
      new THREE.MeshStandardMaterial({ color: new THREE.Color(chassisColor), roughness: 0.38, metalness: 0.25 })
    );
    const g = new THREE.Group();
    g.add(mesh);
    return g;
  }
  if (fmt === 'obj') {
    const bytes = new Uint8Array(buffer);
    let enc = 'utf-8';
    if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) enc = 'utf-16le';
    else if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) enc = 'utf-16be';
    const text = new TextDecoder(enc).decode(buffer).replace(/^\uFEFF/, '');
    const group = new OBJLoader().parse(text);
    group.traverse((c) => {
      if (c.isMesh && c.geometry && !c.geometry.attributes.normal) {
        c.geometry.computeVertexNormals();
      }
    });
    return group;
  }
  const gltf = await new Promise((resolve, reject) => {
    new GLTFLoader().parse(buffer, '', resolve, reject);
  });
  return gltf.scene;
}

function applyCmfAndNormalize(rawGroup, { chassisColor, accentColor, targetScale = 2.65 }) {
  const chassisMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(chassisColor || '#131714'),
    roughness: 0.36,
    metalness: 0.26,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentColor || '#dfbe7d'),
    roughness: 0.24,
    metalness: 0.82,
  });

  const allMeshes = [];
  const accentMeshes = [];
  const baseMeshes = [];
  let hasVertexColors = false;

  rawGroup.traverse((child) => {
    if (!child.isMesh) return;
    child.castShadow = true;
    child.receiveShadow = true;
    allMeshes.push(child);

    if (child.geometry?.attributes?.color) {
      hasVertexColors = true;
      child.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.45 });
      accentMeshes.push(child);
      return;
    }

    const name = `${child.name || ''} ${child.parent?.name || ''}`.toLowerCase();
    const matName = Array.isArray(child.material)
      ? child.material.map((m) => m?.name || '').join(' ').toLowerCase()
      : (child.material?.name || '').toLowerCase();

    if (/qr|logo|relieve|relief|accent|gold|dorad|amarill|cuerpo58|cuerpo68/.test(`${name} ${matName}`)) {
      child.material = accentMat;
      accentMeshes.push(child);
      return;
    }

    const orig = Array.isArray(child.material) ? child.material[0]?.color : child.material?.color;
    if (orig) {
      const lum = 0.299 * orig.r + 0.587 * orig.g + 0.114 * orig.b;
      const isNeutralWhite = Math.abs(orig.r - orig.g) < 0.06 && Math.abs(orig.g - orig.b) < 0.06 && lum > 0.72;
      if (!isNeutralWhite && (lum > 0.26 || (orig.r > 0.32 && orig.g > 0.22))) {
        child.material = accentMat;
        accentMeshes.push(child);
        return;
      }
    }

    child.material = chassisMat;
    baseMeshes.push(child);
  });

  if (allMeshes.length > 1 && accentMeshes.length === 0 && !hasVertexColors) {
    let largest = allMeshes[0];
    let largestVol = -1;
    allMeshes.forEach((m) => {
      const s = new THREE.Box3().setFromObject(m).getSize(new THREE.Vector3());
      const v = Math.max(s.x, 0.001) * Math.max(s.y, 0.001) * Math.max(s.z, 0.001);
      if (v > largestVol) {
        largestVol = v;
        largest = m;
      }
    });
    allMeshes.forEach((m) => {
      if (m === largest) return;
      m.material = accentMat;
      accentMeshes.push(m);
    });
  } else if (allMeshes.length === 1 && accentMeshes.length === 0 && !hasVertexColors) {
    const m = allMeshes[0];
    const box = new THREE.Box3().setFromObject(m);
    const size = box.getSize(new THREE.Vector3());
    const minD = Math.min(size.x, size.y, size.z);
    const maxD = Math.max(size.x, size.y, size.z);
    if (minD > 0 && maxD / minD >= 3.0 && m.geometry?.attributes?.position) {
      const thin = size.x <= size.y && size.x <= size.z ? 0 : size.y <= size.z ? 1 : 2;
      const aIdx = (thin + 1) % 3;
      const bIdx = (thin + 2) % 3;
      const axisMin = thin === 0 ? box.min.x : thin === 1 ? box.min.y : box.min.z;
      const axisSpan = thin === 0 ? size.x : thin === 1 ? size.y : size.z;
      const geom = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry;
      m.geometry = geom;
      const pos = geom.attributes.position;
      const n = pos.count;
      const getC = (i, ax) => (ax === 0 ? pos.getX(i) : ax === 1 ? pos.getY(i) : pos.getZ(i));
      let lMinA = Infinity, lMaxA = -Infinity, lMinB = Infinity, lMaxB = -Infinity;
      let hMinA = Infinity, hMaxA = -Infinity, hMinB = Infinity, hMaxB = -Infinity;
      for (let i = 0; i < n; i++) {
        const t = (getC(i, thin) - axisMin) / axisSpan;
        const a = getC(i, aIdx), b = getC(i, bIdx);
        if (t <= 0.18) { lMinA = Math.min(lMinA, a); lMaxA = Math.max(lMaxA, a); lMinB = Math.min(lMinB, b); lMaxB = Math.max(lMaxB, b); }
        if (t >= 0.82) { hMinA = Math.min(hMinA, a); hMaxA = Math.max(hMaxA, a); hMinB = Math.min(hMinB, b); hMaxB = Math.max(hMaxB, b); }
      }
      const lowArea = isFinite(lMaxA - lMinA) ? (lMaxA - lMinA) * (lMaxB - lMinB) : 0;
      const highArea = isFinite(hMaxA - hMinA) ? (hMaxA - hMinA) * (hMaxB - hMinB) : 0;
      const reliefHigh = highArea <= lowArea;
      const colArr = new Float32Array(n * 3);
      const cAcc = new THREE.Color(accentColor || '#dfbe7d');
      const cDark = new THREE.Color(chassisColor || '#131714');
      for (let i = 0; i + 2 < n; i += 3) {
        const t = ((getC(i, thin) + getC(i + 1, thin) + getC(i + 2, thin)) / 3 - axisMin) / axisSpan;
        const col = (reliefHigh ? t > 0.68 : t < 0.32) ? cAcc : cDark;
        for (let k = 0; k < 3; k++) {
          colArr[(i + k) * 3] = col.r;
          colArr[(i + k) * 3 + 1] = col.g;
          colArr[(i + k) * 3 + 2] = col.b;
        }
      }
      geom.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
      m.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.45 });
    }
  }

  const preBox = new THREE.Box3().setFromObject(rawGroup);
  const preSize = preBox.getSize(new THREE.Vector3());
  const orientation = new THREE.Group();
  // Si el modelo viene acostado (eje Y es el espesor más delgado) o Z-up, pararlo de frente (+Z)
  if (preSize.y < preSize.x && preSize.y < preSize.z) {
    orientation.rotation.x = -Math.PI / 2;
  } else if (preSize.x < preSize.y && preSize.x < preSize.z) {
    orientation.rotation.y = Math.PI / 2;
  }
  const preCenter = preBox.getCenter(new THREE.Vector3());
  rawGroup.position.set(-preCenter.x, -preCenter.y, -preCenter.z);
  orientation.add(rawGroup);
  orientation.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(orientation);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);
  const s = maxDim > 0 ? targetScale / maxDim : 1;

  const wrapper = new THREE.Group();
  orientation.position.set(-center.x, -center.y, -center.z);
  wrapper.add(orientation);
  wrapper.scale.setScalar(s);
  return wrapper;
}

export default function HeroProduct3D({
  products = [],
  initialHeroSku = 'placa-nfc-teca',
  plateCaption = '',
  heroModelConfig = {},
}) {
  const mountRef = useRef(null);
  const [heroSku, setHeroSku] = useState(initialHeroSku);
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);

  const autoRotateRef = useRef(true);
  const zoomRef = useRef(1);
  const hoveredRef = useRef(false);
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, velX: 0, velY: 0 });
  const rotRef = useRef({ x: 0.08, y: -0.32, targetX: 0.08, targetY: -0.32 });
  const pointerTiltRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setHeroSku(initialHeroSku);
  }, [initialHeroSku]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    zoomRef.current = zoomLevel;
  }, [zoomLevel]);

  useEffect(() => {
    hoveredRef.current = isHovered;
  }, [isHovered]);

  const matchedProduct = products.find((p) => p.sku === heroSku || p.id === heroSku);
  const activeProduct = matchedProduct || (heroSku
    ? {
        sku: heroSku,
        name: plateCaption || heroSku,
        price: 0,
        productType: heroSku.toLowerCase().includes('sub') ? 'digital' : 'physical',
        universe: heroSku.toLowerCase().includes('sub') ? 'Digital' : 'Físico',
      }
    : products[0] || {
        sku: 'placa-nfc-teca',
        name: 'Placa Inteligente NFC + QR Madera Teca',
        price: 89000,
        productType: 'physical',
        universe: 'Físico',
      });

  const modelUrl = heroModelConfig?.modelUrl || matchedProduct?.modelGlbUrl || '';
  const modelFileName = heroModelConfig?.fileName || '';
  const chassisColor = heroModelConfig?.chassisColor || '#131714';
  const accentColor = heroModelConfig?.accentColor || '#dfbe7d';
  const adminRotX = Number(heroModelConfig?.rotationX ?? 0);
  const adminRotY = Number(heroModelConfig?.rotationY ?? 0);
  const adminRotZ = Number(heroModelConfig?.rotationZ ?? 0);
  const adminScale = Number(heroModelConfig?.scale ?? 1);
  const adminOffsetY = Number(heroModelConfig?.offsetY ?? 0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let alive = true;
    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 5.4);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Iluminación estudio Trópico Neón
    const ambient = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe6a3, 2.5);
    keyLight.position.set(3.5, 4.5, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xc8ff2e, 4.2, 16);
    rimLight.position.set(-2.8, -1.2, 2.6);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xe8b931, 2.2, 14);
    fillLight.position.set(2.5, 1.8, -2.5);
    scene.add(fillLight);

    // Escenario sutil con partículas (sin arcos sobre el producto)
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Partículas flotantes sutiles
    const pCount = 28;
    const pPositions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const ang = (i / pCount) * Math.PI * 2;
      const rad = 1.6 + Math.random() * 1.1;
      pPositions[i * 3] = Math.cos(ang) * rad;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 2.2;
      pPositions[i * 3 + 2] = Math.sin(ang) * rad;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0xdfbe7d, size: 0.045, transparent: true, opacity: 0.65 })
    );
    stageGroup.add(particles);

    // Contenedor de interacción del usuario + transformaciones del admin
    const userRig = new THREE.Group();
    scene.add(userRig);

    const adminRig = new THREE.Group();
    adminRig.rotation.set(
      THREE.MathUtils.degToRad(adminRotX),
      THREE.MathUtils.degToRad(adminRotY),
      THREE.MathUtils.degToRad(adminRotZ)
    );
    adminRig.scale.setScalar(adminScale || 1);
    adminRig.position.y = adminOffsetY || 0;
    userRig.add(adminRig);

    let revealScale = reducedMotion ? 1 : 0.68;

    const addProceduralFallback = () => {
      const isAcrylic = (activeProduct.sku || '').toLowerCase().includes('acrilico');
      const isDigital = activeProduct.productType === 'digital';
      const bodyGeo = isDigital ? new THREE.BoxGeometry(2.0, 2.55, 0.14) : new THREE.BoxGeometry(2.2, 2.2, 0.22);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: isAcrylic ? 0x0b0e0c : isDigital ? 0x111710 : new THREE.Color(chassisColor),
        roughness: 0.38,
        metalness: 0.28,
      });
      const mesh = new THREE.Mesh(bodyGeo, bodyMat);
      adminRig.add(mesh);

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(bodyGeo),
        new THREE.LineBasicMaterial({ color: isDigital ? 0xe8b931 : 0xc8ff2e, transparent: true, opacity: 0.85 })
      );
      adminRig.add(edges);

      const core = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.95, 0.26),
        new THREE.MeshStandardMaterial({ color: new THREE.Color(accentColor), roughness: 0.28, metalness: 0.78 })
      );
      adminRig.add(core);
    };

    (async () => {
      setModelLoaded(false);
      const urlToLoad = modelUrl || '/models/placa-gca.glb';
      try {
        const raw = await parse3DGroup(urlToLoad, modelFileName || urlToLoad, chassisColor);
        if (!alive) return;
        const normalized = applyCmfAndNormalize(raw, { chassisColor, accentColor, targetScale: 2.7 });
        adminRig.add(normalized);
        setModelLoaded(true);
      } catch {
        if (!alive) return;
        if (urlToLoad !== '/models/placa-gca.glb') {
          try {
            const raw2 = await parse3DGroup('/models/placa-gca.glb', 'placa-gca.glb', chassisColor);
            if (!alive) return;
            adminRig.add(applyCmfAndNormalize(raw2, { chassisColor, accentColor, targetScale: 2.7 }));
            setModelLoaded(true);
            return;
          } catch {}
        }
        addProceduralFallback();
        setModelLoaded(true);
      }
    })();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!alive) return;
      const t = clock.getElapsedTime();

      // Entrada suave
      revealScale += (1 - revealScale) * 0.085;
      const hoverBoost = hoveredRef.current && !dragRef.current.active ? 1.05 : 1.0;
      const currentZoom = zoomRef.current;
      userRig.scale.lerp(new THREE.Vector3(revealScale * hoverBoost * currentZoom, revealScale * hoverBoost * currentZoom, revealScale * hoverBoost * currentZoom), 0.12);

      // Rotación continua + inercia de arrastre
      if (!reducedMotion) {
        if (dragRef.current.active) {
          dragRef.current.velX *= 0.8;
          dragRef.current.velY *= 0.8;
        } else {
          rotRef.current.targetY += dragRef.current.velY;
          rotRef.current.targetX += dragRef.current.velX;
          dragRef.current.velX *= 0.92;
          dragRef.current.velY *= 0.92;

          if (autoRotateRef.current) {
            rotRef.current.targetY += 0.0055;
          }
        }
        // Limitar inclinación X
        rotRef.current.targetX = Math.max(-1.2, Math.min(1.2, rotRef.current.targetX));

        const tiltX = hoveredRef.current && !dragRef.current.active ? pointerTiltRef.current.y * 0.16 : 0;
        const tiltY = hoveredRef.current && !dragRef.current.active ? pointerTiltRef.current.x * 0.22 : 0;

        rotRef.current.x += (rotRef.current.targetX + tiltX - rotRef.current.x) * 0.1;
        rotRef.current.y += (rotRef.current.targetY + tiltY - rotRef.current.y) * 0.1;

        userRig.rotation.x = rotRef.current.x;
        userRig.rotation.y = rotRef.current.y;
        userRig.position.y = Math.sin(t * 1.45) * 0.11;

        particles.rotation.y = t * 0.12;
        rimLight.position.x = -2.5 + pointerTiltRef.current.x * 2.2;
        rimLight.position.y = -1.0 + pointerTiltRef.current.y * 1.8;
      }

      renderer.render(scene, camera);
      if (!reducedMotion) rafId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [modelUrl, modelFileName, chassisColor, accentColor, adminRotX, adminRotY, adminRotZ, adminScale, adminOffsetY, activeProduct.sku, activeProduct.productType]);

  const handlePointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY, velX: 0, velY: 0 };
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerTiltRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };

    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    const vy = dx * 0.011;
    const vx = dy * 0.009;
    rotRef.current.targetY += vy;
    rotRef.current.targetX += vx;
    dragRef.current.velY = vy;
    dragRef.current.velX = vx;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const handleResetView = () => {
    rotRef.current.targetX = 0.08;
    rotRef.current.targetY = -0.32;
    setZoomLevel(1);
    setAutoRotate(true);
  };

  return (
    <div className="relative w-full select-none">
      {/* Halo ambiental interactivo */}
      <div
        className={`pointer-events-none absolute inset-4 rounded-full blur-3xl transition-opacity duration-500 ${
          isHovered ? 'opacity-80' : 'opacity-45'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(200,255,46,0.22), rgba(232,185,49,0.14) 45%, transparent 72%)',
        }}
      />

      {/* Escenario 3D interactivo 360° */}
      <div
        ref={mountRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => {
          setIsHovered(false);
          handlePointerUp();
        }}
        className={`relative h-[340px] w-full sm:h-[420px] touch-none transition-transform duration-300 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        title="Arrastra para girar el modelo 3D en 360°"
      />
    </div>
  );
}
