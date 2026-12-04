'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Viewer3D({ operations = [], theme = 'nocturno' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const width = el.clientWidth || 460;
    const height = el.clientHeight || 340;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(theme === 'marfil' ? 0xf2ece0 : 0x070a07);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 5000);
    camera.position.set(180, 150, 200);
    camera.lookAt(0, 20, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const amb = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(amb);
    const dir = new THREE.DirectionalLight(0xfff4d6, 1.1);
    dir.position.set(140, 220, 120);
    scene.add(dir);

    const grid = new THREE.GridHelper(320, 16, 0x968229, theme === 'marfil' ? 0xcfc6b4 : 0x1c2a1c);
    scene.add(grid);

    const group = new THREE.Group();
    const parts = Array.isArray(operations) ? operations : [];
    const mat = new THREE.MeshStandardMaterial({
      color: theme === 'marfil' ? 0x3b4d14 : 0xc8ff2e,
      roughness: 0.45,
      metalness: 0.15,
    });
    const edgeMat = new THREE.LineBasicMaterial({ color: 0xe8b931 });

    parts.forEach((op) => {
      if (op?.action === 'delete' || op?.op === 'delete') return;
      const d = op?.dimensions || { x: 40, y: 40, z: 40 };
      const p = op?.position || { x: 0, y: 0, z: 0 };
      const sx = Number(d.x || 40);
      const sy = Number(d.z || 40);
      const sz = Number(d.y || 40);
      const geo = new THREE.BoxGeometry(sx, sy, sz);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(Number(p.x || 0) + sx / 2 - 40, Number(p.z || 0) + sy / 2, Number(p.y || 0) + sz / 2 - 25);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
      mesh.add(edges);
      group.add(mesh);
    });
    scene.add(group);

    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let theta = 0.75;
    let phi = 0.95;
    const radius = 240;

    const updateCam = () => {
      camera.position.x = radius * Math.sin(phi) * Math.cos(theta);
      camera.position.y = radius * Math.cos(phi);
      camera.position.z = radius * Math.sin(phi) * Math.sin(theta);
      camera.lookAt(0, 20, 0);
    };
    updateCam();

    const onDown = (e) => { dragging = true; prevX = e.clientX; prevY = e.clientY; };
    const onUp = () => { dragging = false; };
    const onMove = (e) => {
      if (!dragging) return;
      theta += (e.clientX - prevX) * 0.01;
      phi = Math.max(0.2, Math.min(Math.PI / 2 - 0.05, phi - (e.clientY - prevY) * 0.01));
      prevX = e.clientX;
      prevY = e.clientY;
      updateCam();
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('mousemove', onMove);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('mousemove', onMove);
      renderer.dispose();
    };
  }, [operations, theme]);

  return <div ref={mountRef} style={{ width: '100%', height: '340px', borderRadius: '6px', overflow: 'hidden', cursor: 'grab' }} />;
}
