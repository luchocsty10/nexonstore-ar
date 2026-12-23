"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";

function initTree(THREE: any, canvas: HTMLCanvasElement) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 3.8, 15.5); camera.lookAt(0, 3.1, 0);
  scene.add(new THREE.HemisphereLight(0x9fb8aa, 0x1a1208, 0.75));
  const key = new THREE.DirectionalLight(0xffe2b8, 0.8); key.position.set(5, 8, 7); scene.add(key);
  const warm = new THREE.PointLight(0xffc27a, 1.5, 11); warm.position.set(0, 3, 3); scene.add(warm);
  const tree = new THREE.Group(); scene.add(tree);
  const nc = document.createElement("canvas"); nc.width = nc.height = 128;
  const nx = nc.getContext("2d");
  if (nx) {
    nx.fillStyle = "#1a4a2e"; nx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 1000; i++) {
      nx.strokeStyle = "hsl(" + (130 + Math.random() * 25) + "," + (35 + Math.random() * 25) + "%," + (12 + Math.random() * 16) + "%)";
      const x = Math.random() * 128, y = Math.random() * 128, a = Math.random() * 6.28;
      nx.beginPath(); nx.moveTo(x, y); nx.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); nx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(nc); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(5, 2);
  const needles = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) {
    const r = 2.05 - i * 0.2, h = 1.5, g = new THREE.ConeGeometry(r, h, 28, 3, true), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const n = 1 + (Math.random() - 0.5) * 0.18, vy = p.getY(k);
      p.setX(k, p.getX(k) * n); p.setZ(k, p.getZ(k) * n);
      if (vy < 0) p.setY(k, vy - Math.random() * 0.2);
    }
    g.computeVertexNormals();
    const c = new THREE.Mesh(g, needles); c.position.y = 0.95 + i * 0.53; c.rotation.y = i * 0.9; tree.add(c);
  }
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 1.2, 12), new THREE.MeshStandardMaterial({ color: 0x4a3220, roughness: 1 }));
  trunk.position.y = 0.3; tree.add(trunk);
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.45, 0.28, 40), new THREE.MeshStandardMaterial({ color: 0x7a1a1e, roughness: 0.9 }));
  skirt.position.y = -0.1; tree.add(skirt);
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.3), new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffb347, emissiveIntensity: 1.1, roughness: 0.4 }));
  star.position.y = 5.95; star.scale.y = 1.5; tree.add(star);
  const dot = document.createElement("canvas"); dot.width = dot.height = 64;
  const dc = dot.getContext("2d");
  if (dc) {
    const g = dc.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
    dc.fillStyle = g; dc.fillRect(0, 0, 64, 64);
  }
  const dotTex = new THREE.CanvasTexture(dot);
  const pal = [[1, 0.25, 0.25], [1, 0.78, 0.3], [0.35, 1, 0.55], [0.4, 0.7, 1]];
  const B = 220, bp = new Float32Array(B * 3), bc = new Float32Array(B * 3), ph = [];
  for (let i = 0; i < B; i++) {
    const t = i / B, y = 1.1 + t * 4.3, rad = 2.0 * (1 - (y - 0.6) / 5.4) + 0.12, a = t * 48 + Math.random() * 0.3;
    bp[i * 3] = Math.cos(a) * rad; bp[i * 3 + 1] = y - 0.14 * Math.sin(((a / Math.PI) % 1) * Math.PI); bp[i * 3 + 2] = Math.sin(a) * rad;
    ph.push(Math.random() * 6.28);
  }
  const bg = new THREE.BufferGeometry();
  bg.setAttribute("position", new THREE.BufferAttribute(bp, 3)); bg.setAttribute("color", new THREE.BufferAttribute(bc, 3));
  tree.add(new THREE.Points(bg, new THREE.PointsMaterial({ size: 0.28, map: dotTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
  const mats = [0x8f1d22, 0xb8923a, 0xe9dfc8].map((c) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.45, roughness: 0.35 }));
  const ball = new THREE.SphereGeometry(0.14, 20, 20);
  for (let i = 0; i < 16; i++) {
    const y = 1.3 + Math.random() * 3.6, rad = 2.0 * (1 - (y - 0.6) / 5.4) + 0.14, a = i * 2.4;
    const b = new THREE.Mesh(ball, mats[i % 3]); b.position.set(Math.cos(a) * rad, y, Math.sin(a) * rad); tree.add(b);
  }
  const ribbon = new THREE.MeshStandardMaterial({ color: 0xe3c27a, roughness: 0.5 });
  const boxes = [[1.7, 0.9, 0.7, 0x8f1d22], [-1.6, 1.1, 0.55, 0x1d4a3a], [0.3, 1.9, 0.5, 0xe9dfc8]];
  for (let i = 0; i < boxes.length; i++) {
    const [x, z, s, c] = boxes[i], grp = new THREE.Group();
    grp.add(new THREE.Mesh(new THREE.BoxGeometry(s, s * 0.8, s), new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 })));
    grp.add(new THREE.Mesh(new THREE.BoxGeometry(s * 1.02, s * 0.82, s * 0.14), ribbon));
    grp.position.set(x, -0.1 + s * 0.4, z); grp.rotation.y = i * 1.3; tree.add(grp);
  }
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshBasicMaterial({ map: dotTex, color: 0xffb347, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.2; scene.add(floor);
  const N = 260, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 14; pos[i * 3 + 1] = Math.random() * 10 - 1; pos[i * 3 + 2] = (Math.random() - 0.5) * 8; }
  const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, map: dotTex, transparent: true, opacity: 0.7, depthWrite: false })));
  let mx = 0;
  const onMove = (e: PointerEvent) => { mx = (e.clientX / innerWidth - 0.5) * 2; };
  addEventListener("pointermove", onMove);
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();
  let raf = 0;
  const loop = (ms: number) => {
    const t = ms / 1000;
    if (!reduce) {
      tree.rotation.y = t * 0.12 + mx * 0.2;
      const a = sg.attributes.position;
      for (let i = 0; i < N; i++) { let y = a.getY(i) - 0.006; if (y < -1) y = 9; a.setY(i, y); a.setX(i, a.getX(i) + Math.sin(t * 0.5 + i) * 0.001); }
      a.needsUpdate = true;
    }
    for (let i = 0; i < B; i++) {
      const f = reduce ? 1 : 0.8 + 0.2 * Math.sin(t * 1.2 + ph[i]), q = (((i * 0.12 - (reduce ? 0 : t) * 0.6) % 4) + 4) % 4, k = Math.floor(q), m = q - k, c1 = pal[k], c2 = pal[(k + 1) % 4];
      for (let j = 0; j < 3; j++) bc[i * 3 + j] = (c1[j] + (c2[j] - c1[j]) * m) * f;
    }
    bg.attributes.color.needsUpdate = true;
    renderer.render(scene, camera); raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", onMove); ro.disconnect(); renderer.dispose(); };
}

export default function Tree() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let stop = () => {}, dead = false;
    import("three").then((THREE) => { if (!dead && ref.current) stop = initTree(THREE, ref.current); });
    return () => { dead = true; stop(); };
  }, []);
  return <canvas ref={ref} className="tree-canvas" role="img" aria-label="Árbol de Navidad 3D con luces" />;
}
