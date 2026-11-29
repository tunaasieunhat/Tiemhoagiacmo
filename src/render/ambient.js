// 🕊️ Sinh vật & vật thể động quanh đảo (0.29.6): hải âu bay vòng trên biển, bướm lượn quanh vườn, cá nhảy khỏi mặt nước,
// khói ống khói các nhà trong làng, cờ đuôi nheo bay trên cầu Mây. Chỉ để trang trí — không chạm được, không ảnh hưởng save.
import * as THREE from 'three';
import { sphere, cone } from '../models/primitives.js';
import { HOUSES, VILLAGE } from '../../data/village.js';
import { ISLAND_SHAPES } from './world.js';
import { EN } from '../../data/muien.js';
import { STORY_RULES } from '../../data/story.js';

// mặt biển: xa mọi mảnh đất ít nhất 3 đơn vị (cá chỉ nhảy ngoài biển)
const LAND = [...ISLAND_SHAPES, { x: VILLAGE.center.x, z: VILLAGE.center.z, r: VILLAGE.radius }, { x: EN.center[0], z: EN.center[1], r: EN.radius }, { x: -41, z: 6, r: 11 }, { x: STORY_RULES.hill[0], z: STORY_RULES.hill[1], r: 10 }];
const onSea = (x, z) => LAND.every((c) => Math.hypot(x - c.x, z - c.z) > c.r + 3);

const rnd = (() => { let s = 2911; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

function gull() {
  const g = new THREE.Group();
  const body = sphere(0.12, '#ffffff', 8); body.scale.set(1.8, 0.8, 0.8); g.add(body);
  const head = sphere(0.08, '#ffffff', 8); head.position.set(0.2, 0.05, 0); g.add(head);
  const beak = cone(0.025, 0.08, '#f2a03d', 5); beak.rotation.z = -Math.PI / 2; beak.position.set(0.3, 0.04, 0); g.add(beak);
  const wings = [];
  for (const s of [-1, 1]) {
    const w = new THREE.Group(); w.position.set(0, 0.03, s * 0.06);
    const a = sphere(0.1, '#f2f2f2', 6); a.scale.set(1.2, 0.18, 2.6); a.position.z = s * 0.22; w.add(a);
    const tip = sphere(0.06, '#5a5f6a', 6); tip.scale.set(1, 0.2, 1.8); tip.position.z = s * 0.46; w.add(tip);
    g.add(w); wings.push([w, s]);
  }
  g.userData.wings = wings;
  return g;
}

function butterfly(color) {
  const g = new THREE.Group();
  g.add(sphere(0.025, '#3b2a22', 5));
  const wings = [];
  for (const s of [-1, 1]) {
    const w = new THREE.Group();
    const a = sphere(0.07, color, 6); a.scale.set(0.9, 0.12, 1.1); a.position.set(0.02, 0, s * 0.07); w.add(a);
    const b = sphere(0.05, color, 6); b.scale.set(0.8, 0.12, 0.9); b.position.set(-0.05, 0, s * 0.05); w.add(b);
    g.add(w); wings.push([w, s]);
  }
  g.userData.wings = wings;
  return g;
}

export class AmbientLife {
  constructor(scene) {
    this.root = new THREE.Group(); scene.add(this.root);
    this.t = 0;
    // hải âu: bay vòng quanh vài tâm trên biển
    this.gulls = [];
    for (const [cx, cz, r, n] of [[0, 0, 34, 3], [40, 20, 9, 2], [-30, 40, 10, 2], [6, 46, 16, 2]]) {
      for (let i = 0; i < n; i++) { const g = gull(); g.userData.c = [cx, cz, r * (0.85 + rnd() * 0.3)]; g.userData.ph = rnd() * 6.28; g.userData.sp = 0.12 + rnd() * 0.06; g.userData.h = 6 + rnd() * 3; this.root.add(g); this.gulls.push(g); }
    }
    // bướm: lượn quanh nông trại, công viên, làng
    this.flies = [];
    const cols = ['#ffd36e', '#ff9ad5', '#9fd6ff', '#ffffff', '#c9a2ff', '#ffb36e'];
    for (const [cx, cz, n] of [[0, 3, 5], [-20, -8, 4], [VILLAGE.center.x, VILLAGE.center.z, 4], [-7, -10, 3], [21, 19, 3]]) {
      for (let i = 0; i < n; i++) { const b = butterfly(cols[(i + n) % cols.length]); b.userData.c = [cx, cz]; b.userData.ph = rnd() * 6.28; b.userData.r = 1.5 + rnd() * 3.5; b.userData.sp = 0.25 + rnd() * 0.25; this.root.add(b); this.flies.push(b); }
    }
    // cá nhảy: vòng cung trên mặt biển ở vài chỗ, nhảy lúc ngẫu nhiên
    this.fish = [];
    const fm = new THREE.MeshStandardMaterial({ color: '#8fb8d8', roughness: 0.4, metalness: 0.2 });
    for (const [x, z] of [[12, 34], [-28, 22], [44, -14], [-12, -32], [26, 46], [-18, 58], [40, 30], [10, -40]].filter(([x, z]) => onSea(x, z))) {
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), fm); f.scale.set(1.8, 0.7, 0.6); f.visible = false;
      f.userData = { x, z, next: rnd() * 8, t: -1, dir: rnd() * 6.28 };
      this.root.add(f); this.fish.push(f);
    }
    // khói ống khói nhà làng
    this.smoke = [];
    const sm = new THREE.MeshBasicMaterial({ color: '#f2efe9', transparent: true, opacity: 0.55, depthWrite: false });
    for (const id of ['tu', 'duy', 'mai', 'ba', 'su', 'cafe']) {
      const h = HOUSES[id]; if (!h) continue;
      for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.2, 7, 5), sm.clone()); s.userData = { x: h.x + 0.9, z: h.z - 0.6, ph: k / 3 }; this.root.add(s); this.smoke.push(s); }
    }
  }

  update(dt, night = 0) {
    const t = (this.t += dt);
    for (const g of this.gulls) {
      const u = g.userData, a = u.ph + t * u.sp;
      g.position.set(u.c[0] + Math.cos(a) * u.c[2], u.h + Math.sin(t * 0.7 + u.ph) * 0.6, u.c[1] + Math.sin(a) * u.c[2]);
      g.rotation.y = -a; // hướng bay theo tiếp tuyến
      g.rotation.z = 0.25;
      const flap = Math.sin(t * 6 + u.ph) * 0.55;
      u.wings.forEach(([w, s]) => { w.rotation.x = s * flap; });
      g.visible = night < 0.7;
    }
    for (const b of this.flies) {
      const u = b.userData, a = u.ph + t * u.sp;
      b.position.set(u.c[0] + Math.cos(a) * u.r + Math.sin(t * 1.3 + u.ph) * 0.4, 0.7 + Math.sin(t * 2.1 + u.ph) * 0.35, u.c[1] + Math.sin(a * 1.3) * u.r);
      b.rotation.y = -a;
      const flap = Math.sin(t * 18 + u.ph) * 0.9;
      u.wings.forEach(([w, s]) => { w.rotation.x = s * flap; });
      b.visible = night < 0.5;
    }
    for (const f of this.fish) {
      const u = f.userData;
      if (u.t < 0) { u.next -= dt; if (u.next <= 0) { u.t = 0; u.dir = rnd() * 6.28; f.visible = true; } continue; }
      u.t += dt / 1.1;
      const k = u.t, d = (k - 0.5) * 2.2;
      f.position.set(u.x + Math.cos(u.dir) * d, -1.1 + Math.sin(k * Math.PI) * 1.6, u.z + Math.sin(u.dir) * d);
      f.rotation.set(0, -u.dir, Math.cos(k * Math.PI) * 1.1);
      if (k >= 1) { u.t = -1; u.next = 4 + rnd() * 10; f.visible = false; }
    }
    for (const s of this.smoke) {
      const u = s.userData, k = (t * 0.25 + u.ph) % 1;
      s.position.set(u.x + k * 0.6, 4.2 + k * 2.2, u.z - k * 0.3);
      s.scale.setScalar(0.6 + k * 1.4);
      s.material.opacity = 0.5 * (1 - k);
    }
  }
}
