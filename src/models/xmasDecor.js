// 🎄 Đồ trang trí Giáng Sinh (0.29.6) — khối hình đơn giản, màu ấm. Hiệu ứng động qua userData (chạy trong decorView.update):
//   twinkle: [mesh] đèn nhấp nháy · snowfall: [mesh] tuyết rơi trong quả cầu · sway: nhóm đung đưa · spinY: xoay quanh trục đứng
import * as THREE from 'three';
import { rbox, sphere, cyl, cone, at, torus, capsule } from './primitives.js';
import { basic } from './materials.js';

const RED = '#e2453c', RED2 = '#c8342e', GREEN = '#2f8f5a', GREEN2 = '#3fa86a', GOLD = '#f2c14e', WHITE = '#ffffff', WOOD = '#9a6a44';
const LIGHT_COLORS = ['#ff5a5a', '#ffd36e', '#7fd6ff', '#9be29b', '#ff9ad5'];
const bulbMat = LIGHT_COLORS.map((c) => basic(c));
const STAR = basic('#ffe27a');

/** Bóng đèn tự sáng (đưa vào userData.twinkle để nhấp nháy) */
function bulb(r, i) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 7, 5), bulbMat[i % bulbMat.length]); return m; }

/** Ngôi sao 5 cánh tự sáng */
function star(r) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? r * 0.45 : r; i ? s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: r * 0.3, bevelEnabled: false }), STAR);
  m.geometry.translate(0, 0, -r * 0.15);
  return m;
}

/** Hộp quà có ruy băng chữ thập + nơ */
function gift(w, h, color, ribbon) {
  const g = new THREE.Group();
  g.add(at(rbox(w, h, w, color, 0.03), 0, h / 2, 0));
  g.add(at(rbox(w + 0.02, h + 0.01, w * 0.18, ribbon, 0.01), 0, h / 2, 0));
  g.add(at(rbox(w * 0.18, h + 0.01, w + 0.02, ribbon, 0.01), 0, h / 2, 0));
  for (const x of [-1, 1]) { const b = sphere(w * 0.16, ribbon, 8); b.scale.set(1.3, 0.8, 0.6); b.position.set(x * w * 0.14, h + w * 0.08, 0); g.add(b); }
  return g;
}

/** Cây thông nhiều tầng + đèn + quả châu + sao trên ngọn */
function pine(h, { lights = 14, balls = 10 } = {}) {
  const g = new THREE.Group();
  g.add(at(cyl(h * 0.06, h * 0.08, h * 0.18, WOOD, 8), 0, h * 0.09, 0));
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const r = h * (0.36 - i * 0.07), y = h * (0.2 + i * 0.18);
    g.add(at(cone(r, h * 0.32, i % 2 ? GREEN : GREEN2, 10), 0, y + h * 0.14, 0));
  }
  const tw = [];
  for (let i = 0; i < lights; i++) {
    const k = i / lights, y = h * (0.25 + k * 0.62), r = h * (0.34 - k * 0.27), a = k * Math.PI * 7;
    const b = bulb(h * 0.022, i); b.position.set(Math.cos(a) * r, y, Math.sin(a) * r); g.add(b); tw.push(b);
  }
  const cols = [RED, GOLD, '#7fb8ff', '#ff9ad5'];
  for (let i = 0; i < balls; i++) {
    const k = (i + 0.5) / balls, y = h * (0.22 + k * 0.55), r = h * (0.33 - k * 0.24), a = i * 2.4;
    g.add(at(sphere(h * 0.035, cols[i % cols.length], 8), Math.cos(a) * r, y, Math.sin(a) * r));
  }
  const s = star(h * 0.08); s.position.y = h * 0.98; g.add(s); tw.push(s);
  g.userData.twinkle = tw;
  return g;
}

export const XMAS_BUILDERS = {
  // ----- bán ở Chợ (tháng 12) -----
  xtree_small() { const g = pine(1.3, { lights: 10, balls: 7 }); g.add(at(gift(0.26, 0.2, RED, GOLD), 0.35, 0, 0.25)); return g; },
  snowman() {
    const g = new THREE.Group();
    g.add(at(sphere(0.38, WHITE, 14), 0, 0.36, 0));
    g.add(at(sphere(0.28, WHITE, 14), 0, 0.88, 0));
    const head = new THREE.Group(); head.position.y = 1.3; g.add(head);
    head.add(sphere(0.2, WHITE, 12));
    for (const x of [-0.07, 0.07]) head.add(at(sphere(0.025, '#2a2222', 6), x, 0.05, 0.18));
    const nose = cone(0.035, 0.18, '#ff8a3c', 8); nose.rotation.x = Math.PI / 2; nose.position.set(0, 0, 0.26); head.add(nose);
    const hat = new THREE.Group(); hat.position.y = 0.17; head.add(hat);
    hat.add(cyl(0.2, 0.2, 0.03, '#2a2222', 14)); hat.add(at(cyl(0.13, 0.13, 0.2, '#2a2222', 14), 0, 0.11, 0)); hat.add(at(cyl(0.135, 0.135, 0.04, RED, 14), 0, 0.04, 0));
    const scarf = torus(0.2, 0.05, RED); scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.1; g.add(scarf);
    g.add(at(rbox(0.08, 0.28, 0.04, RED, 0.02), 0.12, 0.96, 0.17));
    for (const y of [0.78, 0.9, 1.0]) g.add(at(sphere(0.03, '#2a2222', 6), 0, y, 0.27));
    for (const x of [-1, 1]) { const arm = cyl(0.018, 0.018, 0.5, WOOD, 4); arm.rotation.z = x * 1.0; arm.position.set(x * 0.42, 1.0, 0); g.add(arm); }
    g.userData.sway = head; // đầu nghiêng qua lại
    return g;
  },
  giftpile() {
    const g = new THREE.Group();
    g.add(gift(0.42, 0.34, RED, GOLD));
    const b = gift(0.3, 0.26, GREEN, WHITE); b.position.set(0.38, 0, 0.1); b.rotation.y = 0.4; g.add(b);
    const c = gift(0.26, 0.22, '#7fb8ff', RED); c.position.set(0.05, 0.34, 0.02); c.rotation.y = -0.3; g.add(c);
    const d = gift(0.22, 0.18, GOLD, RED2); d.position.set(-0.32, 0, 0.18); g.add(d);
    return g;
  },
  candycane() {
    const g = new THREE.Group();
    const cane = new THREE.Group(); g.add(cane);
    for (let i = 0; i < 10; i++) cane.add(at(cyl(0.07, 0.07, 0.12, i % 2 ? RED : WHITE, 10), 0, 0.06 + i * 0.12, 0));
    const hook = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.07, 8, 12, Math.PI), basic(WHITE)); hook.material = new THREE.MeshStandardMaterial({ color: RED, roughness: 0.5 });
    hook.position.set(0.16, 1.2, 0); cane.add(hook);
    const bow = new THREE.Group(); bow.position.set(0, 0.9, 0.08); cane.add(bow);
    for (const x of [-1, 1]) { const w = sphere(0.07, GREEN, 8); w.scale.set(1.4, 0.8, 0.5); w.position.x = x * 0.08; bow.add(w); }
    return g;
  },
  wreath() {
    const g = new THREE.Group();
    g.add(at(cyl(0.04, 0.05, 1.3, WOOD, 6), 0, 0.65, 0));
    const w = new THREE.Group(); w.position.set(0, 1.25, 0.06); g.add(w);
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; const l = sphere(0.09, i % 2 ? GREEN : GREEN2, 7); l.position.set(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0); w.add(l); }
    const tw = [];
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.2; const b = bulb(0.035, i); b.position.set(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0.08); w.add(b); tw.push(b); }
    for (const x of [-1, 1]) { const r = sphere(0.08, RED, 8); r.scale.set(1.4, 0.8, 0.5); r.position.set(x * 0.09, -0.32, 0.08); w.add(r); }
    g.userData.twinkle = tw;
    return g;
  },
  xlights() { // cổng đèn dây
    const g = new THREE.Group();
    for (const x of [-0.9, 0.9]) { g.add(at(cyl(0.05, 0.06, 1.8, WHITE, 8), x, 0.9, 0)); g.add(at(sphere(0.08, RED, 8), x, 1.82, 0)); }
    const tw = [];
    for (let i = 0; i <= 14; i++) {
      const k = i / 14, x = -0.9 + k * 1.8, y = 1.7 - Math.sin(k * Math.PI) * 0.35;
      const b = bulb(0.05, i); b.position.set(x, y, 0); g.add(b); tw.push(b);
    }
    const s = star(0.16); s.position.set(0, 1.95, 0); g.add(s); tw.push(s);
    g.userData.twinkle = tw;
    return g;
  },
  // ----- chỉ có trong 🎄 Hộp Giáng Sinh -----
  xtree_big() {
    const g = pine(2.6, { lights: 26, balls: 16 });
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const p = gift(0.26 + (i % 2) * 0.08, 0.22, [RED, GREEN, GOLD, '#7fb8ff', '#ff9ad5'][i], i % 2 ? WHITE : GOLD); p.position.set(Math.cos(a) * 0.75, 0, Math.sin(a) * 0.75); p.rotation.y = a; g.add(p); }
    return g;
  },
  sleigh() {
    const g = new THREE.Group();
    for (const z of [-0.32, 0.32]) {
      g.add(at(rbox(1.5, 0.05, 0.06, GOLD, 0.02), 0, 0.06, z));
      const curl = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 6, 10, Math.PI * 1.3), new THREE.MeshStandardMaterial({ color: GOLD, roughness: 0.4 })); curl.position.set(0.78, 0.2, z); curl.rotation.z = -0.4; g.add(curl);
      for (const x of [-0.45, 0.3]) g.add(at(cyl(0.025, 0.025, 0.22, GOLD, 5), x, 0.18, z));
    }
    g.add(at(rbox(1.2, 0.32, 0.72, RED, 0.08), -0.08, 0.44, 0));
    g.add(at(rbox(0.36, 0.55, 0.72, RED2, 0.08), -0.58, 0.62, 0)); // lưng ghế
    g.add(at(rbox(1.22, 0.05, 0.74, GOLD, 0.02), -0.08, 0.6, 0));
    const p = gift(0.3, 0.26, GREEN, GOLD); p.position.set(-0.3, 0.62, 0.1); g.add(p);
    const q = gift(0.24, 0.2, '#7fb8ff', RED); q.position.set(0.05, 0.62, -0.12); q.rotation.y = 0.5; g.add(q);
    const sack = sphere(0.24, '#c8342e', 10); sack.scale.set(1, 1.2, 0.9); sack.position.set(-0.45, 0.95, -0.05); g.add(sack);
    return g;
  },
  reindeer() {
    const g = new THREE.Group();
    const B = '#a8714a', B2 = '#8a5a38';
    const body = capsule(0.2, 0.55, B); body.rotation.z = Math.PI / 2; body.position.y = 0.72; g.add(body);
    for (const [x, z] of [[-0.25, -0.12], [-0.25, 0.12], [0.25, -0.12], [0.25, 0.12]]) g.add(at(cyl(0.045, 0.04, 0.58, B2, 6), x, 0.3, z));
    g.add(at(sphere(0.07, WHITE, 7), -0.48, 0.8, 0)); // đuôi
    const head = new THREE.Group(); head.position.set(0.42, 1.05, 0); g.add(head);
    head.add(at(capsule(0.08, 0.2, B), 0, -0.1, 0));
    const hd = sphere(0.15, B, 10); hd.scale.set(1.3, 1, 1); hd.position.set(0.1, 0.05, 0); head.add(hd);
    head.add(at(sphere(0.06, '#ff3b3b', 8), 0.3, 0.03, 0)); // mũi đỏ
    for (const z of [-0.07, 0.07]) head.add(at(sphere(0.025, '#2a2222', 6), 0.18, 0.1, z));
    for (const z of [-1, 1]) {
      const a1 = capsule(0.02, 0.24, '#e9d3b0'); a1.position.set(0.02, 0.3, z * 0.08); a1.rotation.x = z * 0.5; head.add(a1);
      const a2 = capsule(0.016, 0.12, '#e9d3b0'); a2.position.set(0.08, 0.36, z * 0.16); a2.rotation.set(z * 0.8, 0, -0.6); head.add(a2);
      const ear = sphere(0.04, B, 6); ear.scale.set(0.6, 1, 0.4); ear.position.set(0, 0.16, z * 0.13); head.add(ear);
    }
    const collar = torus(0.11, 0.025, RED); collar.rotation.z = Math.PI / 2 - 0.4; collar.position.set(0.36, 0.95, 0); g.add(collar);
    g.add(at(sphere(0.045, GOLD, 8), 0.42, 0.87, 0)); // chuông
    g.userData.sway = head;
    return g;
  },
  santa_statue() {
    const g = new THREE.Group();
    g.add(at(cyl(0.45, 0.5, 0.18, '#d8d2c8', 14), 0, 0.09, 0));
    g.add(at(cone(0.42, 0.75, RED, 14), 0, 0.55, 0));
    const fur = torus(0.38, 0.06, WHITE); fur.rotation.x = Math.PI / 2; fur.position.y = 0.22; g.add(fur);
    const belt = torus(0.3, 0.04, '#2a2222'); belt.rotation.x = Math.PI / 2; belt.position.y = 0.6; g.add(belt);
    g.add(at(rbox(0.12, 0.1, 0.05, GOLD, 0.01), 0, 0.6, 0.3));
    const head = new THREE.Group(); head.position.y = 1.15; g.add(head);
    head.add(sphere(0.24, '#f6d2b8', 12));
    const beard = sphere(0.26, WHITE, 12); beard.scale.set(1, 1.1, 0.7); beard.position.set(0, -0.16, 0.08); head.add(beard);
    for (const x of [-0.08, 0.08]) head.add(at(sphere(0.028, '#2a2222', 6), x, 0.05, 0.22));
    head.add(at(sphere(0.05, '#ff9a8a', 8), 0, -0.01, 0.24));
    const hb = torus(0.24, 0.06, WHITE); hb.rotation.x = Math.PI / 2; hb.position.y = 0.16; head.add(hb);
    const hat = cone(0.24, 0.4, RED, 12); hat.position.set(0.05, 0.36, 0); hat.rotation.z = -0.35; head.add(hat);
    head.add(at(sphere(0.07, WHITE, 8), 0.2, 0.52, 0));
    const arm = new THREE.Group(); arm.position.set(0.32, 0.78, 0); g.add(arm);
    const a = capsule(0.07, 0.3, RED); a.position.y = 0.15; arm.add(a); arm.add(at(sphere(0.07, WHITE, 8), 0, 0.33, 0));
    arm.rotation.z = -0.4;
    g.add(at(capsule(0.07, 0.3, RED), -0.36, 0.62, 0));
    g.userData.wave = arm; // vẫy tay
    return g;
  },
  snowglobe() {
    const g = new THREE.Group();
    g.add(at(cyl(0.42, 0.5, 0.22, WOOD, 16), 0, 0.11, 0));
    g.add(at(cyl(0.44, 0.44, 0.04, GOLD, 16), 0, 0.23, 0));
    const inner = pine(0.6, { lights: 6, balls: 4 }); inner.position.y = 0.24; g.add(inner);
    const mini = new THREE.Group(); mini.position.set(0.18, 0.24, 0.1); mini.add(at(sphere(0.07, WHITE, 8), 0, 0.07, 0)); mini.add(at(sphere(0.05, WHITE, 8), 0, 0.17, 0)); g.add(mini);
    const glass = new THREE.Mesh(new THREE.SphereGeometry(0.48, 20, 14), new THREE.MeshStandardMaterial({ color: '#dff3ff', transparent: true, opacity: 0.25, roughness: 0.05 }));
    glass.position.y = 0.62; glass.castShadow = false; g.add(glass);
    const flakes = [];
    const fm = basic(WHITE);
    for (let i = 0; i < 26; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.018, 5, 4), fm); f.userData = { a: Math.random() * 6.28, r: Math.random() * 0.36, phase: Math.random(), base: 0.3 }; flakes.push(f); g.add(f); }
    g.userData.snowfall = flakes;
    g.userData.twinkle = inner.userData.twinkle; delete inner.userData.twinkle;
    return g;
  },
  bellarch() {
    const g = new THREE.Group();
    for (const x of [-0.85, 0.85]) { g.add(at(cyl(0.07, 0.08, 1.9, '#fffaf0', 8), x, 0.95, 0)); for (let i = 0; i < 6; i++) g.add(at(cyl(0.075, 0.075, 0.08, RED, 8), x, 0.2 + i * 0.3, 0)); }
    const top = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.08, 8, 20, Math.PI), new THREE.MeshStandardMaterial({ color: GREEN, roughness: 0.6 })); top.position.y = 1.9; g.add(top);
    const bells = new THREE.Group(); bells.position.y = 2.2; g.add(bells);
    for (const x of [-0.13, 0.13]) { const b = cone(0.14, 0.24, GOLD, 12); b.position.set(x, -0.1, 0.05); b.rotation.z = x > 0 ? 0.2 : -0.2; bells.add(b); bells.add(at(sphere(0.04, '#c99a2a', 6), x, -0.22, 0.05)); }
    for (const x of [-1, 1]) { const r = sphere(0.1, RED, 8); r.scale.set(1.4, 0.8, 0.5); r.position.set(x * 0.1, 0.06, 0.08); bells.add(r); }
    g.userData.sway = bells;
    return g;
  },
  gingerhouse() {
    const g = new THREE.Group();
    const GB = '#b87a4b';
    g.add(at(rbox(1.1, 0.75, 0.9, GB, 0.05), 0, 0.38, 0));
    for (const s of [-1, 1]) { const roof = rbox(0.66, 0.08, 1.05, WHITE, 0.03); roof.position.set(s * 0.27, 0.95, 0); roof.rotation.z = -s * 0.65; g.add(roof); }
    for (let i = 0; i < 7; i++) g.add(at(sphere(0.045, ['#ff5a5a', '#7fd6ff', '#9be29b', '#ffd36e'][i % 4], 6), -0.45 + i * 0.15, 0.76, 0.46)); // kẹo viền mái
    g.add(at(rbox(0.26, 0.4, 0.03, '#6a3f22', 0.03), 0, 0.2, 0.46));
    g.add(at(sphere(0.03, GOLD, 6), 0.08, 0.2, 0.48));
    for (const x of [-0.34, 0.34]) { g.add(at(rbox(0.2, 0.2, 0.03, '#ffe9a8', 0.02), x, 0.48, 0.46)); g.add(at(rbox(0.22, 0.03, 0.04, WHITE, 0.01), x, 0.48, 0.47)); g.add(at(rbox(0.03, 0.22, 0.04, WHITE, 0.01), x, 0.48, 0.47)); }
    for (let i = 0; i < 4; i++) { const c = cyl(0.04, 0.04, 0.3, i % 2 ? RED : WHITE, 8); c.position.set(-0.55 + (i % 2) * 1.1, 0.15, 0.45 - (i > 1 ? 0.9 : 0)); g.add(c); }
    g.add(at(rbox(0.12, 0.3, 0.12, '#8a5a38', 0.02), 0.3, 1.18, -0.1)); // ống khói
    return g;
  },
  xlantern() {
    const g = new THREE.Group();
    g.add(at(cyl(0.04, 0.05, 1.5, '#2a2a33', 6), 0, 0.75, 0));
    g.add(at(rbox(0.5, 0.04, 0.04, '#2a2a33', 0.01), 0.2, 1.48, 0));
    const lamp = new THREE.Group(); lamp.position.set(0.42, 1.3, 0); g.add(lamp);
    const s = star(0.2); lamp.add(s);
    lamp.add(at(cyl(0.01, 0.01, 0.18, '#2a2a33', 4), 0, 0.19, 0));
    g.userData.spinY = lamp;
    g.userData.twinkle = [s];
    return g;
  },
  candles_xmas() {
    const g = new THREE.Group();
    const ring = new THREE.Group(); g.add(ring);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; ring.add(at(sphere(0.12, i % 2 ? GREEN : GREEN2, 7), Math.cos(a) * 0.34, 0.1, Math.sin(a) * 0.34)); }
    const fl = [];
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      g.add(at(cyl(0.05, 0.05, 0.32, i === 3 ? '#ff9ad5' : RED, 8), Math.cos(a) * 0.34, 0.32, Math.sin(a) * 0.34));
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), basic('#ffb347')); f.scale.set(1, 1.7, 1); f.position.set(Math.cos(a) * 0.34, 0.54, Math.sin(a) * 0.34); g.add(f); fl.push(f);
    }
    for (let i = 0; i < 6; i++) { const a = i * 1.05; ring.add(at(sphere(0.04, RED, 6), Math.cos(a) * 0.4, 0.2, Math.sin(a) * 0.4)); }
    g.userData.flicker = fl;
    return g;
  },
};
