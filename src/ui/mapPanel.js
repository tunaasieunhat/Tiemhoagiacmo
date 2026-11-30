// 🗺️ Bản đồ quần đảo (0.29.6): vẽ các đảo bằng SVG (xoay theo góc nhìn của máy quay), chạm điểm để đi nhanh tới đó.
// Thay cho các nút "đi tới" ở thanh trái. Nơi chưa mở (cốt truyện / cấp) hiện mờ kèm lý do.
import * as THREE from 'three';
import { ISLAND_SHAPES, ZONES, FIELD2 } from '../render/world.js';
import { ISLAND_ZONES } from '../../data/island.js';
import { VILLAGE } from '../../data/village.js';
import { EN } from '../../data/muien.js';
import { HG } from '../../data/huong.js';
import { STORY_RULES } from '../../data/story.js';
import { FUN } from '../../data/fun.js';
import * as storySys from '../systems/story.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// máy quay nhìn từ hướng (+x, +z) ⇒ "phía trên màn hình" là hướng (-x, -z). Xoay bản đồ cho khớp hình đang thấy.
const K = Math.SQRT1_2;
const P = (x, z) => [(x - z) * K, (x + z) * K];
const CON_C = [-41, 6];

/** Các điểm trên bản đồ. act: data-act có sẵn trong HUD · focus: [x, z, zoom] · need: () => lý do chưa mở (null = đã mở) */
function places(game) {
  const s = game.save, has = (f) => storySys.has(s, f);
  const lock = (id) => (game.featureOpen(id) ? null : `Mở ở cấp ${game.featureLevel(id)}`);
  return [
    { id: 'farm', icon: '🌱', name: 'Nông trại', at: [ZONES.farm.center.x, ZONES.farm.center.z], act: 'go-farm' },
    { id: 'shop', icon: '🏪', name: 'Tiệm hoa', at: [ZONES.shop.center.x, ZONES.shop.center.z], act: 'go-shop', lb: 'r' },
    { id: 'market', icon: '🧺', name: 'Khu Chợ', at: [ZONES.market.center.x, ZONES.market.center.z], act: 'go-market' },
    { id: 'lab', icon: '🧬', name: 'Nhà Lai Tạo', at: [-8.8, -1.6], act: 'go-lab', need: () => lock('lab'), lb: 'l' },
    { id: 'home', icon: '🏡', name: 'Nhà của bạn', at: ISLAND_ZONES.home.at, focus: [ISLAND_ZONES.home.at[0], ISLAND_ZONES.home.at[1] + 1, 1.0], lb: 't' },
    { id: 'park', icon: '⛲', name: 'Công Viên', at: ISLAND_ZONES.park.at, focus: [ISLAND_ZONES.park.at[0], ISLAND_ZONES.park.at[1], 0.95], lb: 't' },
    { id: 'field2', icon: '🌾', name: 'Ruộng Ven Rừng', at: [FIELD2.x, FIELD2.z], focus: [FIELD2.x, FIELD2.z, 1.0] },
    { id: 'fun', icon: '🎡', name: 'Khu Vui Chơi', at: FUN.center, act: 'go-fun', need: () => lock('fun') },
    { id: 'bridge', icon: '🌉', name: 'Cầu Mây', at: [VILLAGE.bridge.x, (VILLAGE.bridge.z0 + VILLAGE.bridge.z1) / 2], focus: [VILLAGE.bridge.x, (VILLAGE.bridge.z0 + VILLAGE.bridge.z1) / 2, 1.2], small: true },
    { id: 'village', icon: '🏘️', name: 'Làng Hoa', at: [VILLAGE.center.x, VILLAGE.center.z], act: 'go-village' },
    { id: 'hill', icon: '⛰️', name: 'Đồi Mộng', at: STORY_RULES.hill, focus: [STORY_RULES.hill[0], STORY_RULES.hill[1], 1.0], need: () => (s.story?.done?.c3 || has('bridge') ? null : 'Mở theo cốt truyện chính') },
    { id: 'en', icon: '⛵', name: 'Mũi Én', at: EN.center, act: 'go-en', need: () => (has('boat_ready') ? null : 'Cần có thuyền (cốt truyện Mũi Én)') },
    { id: 'con', icon: '🎣', name: 'Cồn Lặng', at: CON_C, focus: [CON_C[0], CON_C[1], 0.95], need: () => (has('co_open') ? null : 'Mở theo cốt truyện Cồn Lặng') },
    { id: 'huong', icon: '🌼', name: 'Ngàn Hương', at: [HG.lobes[0].x, HG.lobes[0].z], focus: [HG.lobes[0].x, HG.lobes[0].z, 0.9], need: () => (has('hg_bridge') ? null : 'Mở theo cốt truyện Ngàn Hương') },
  ];
}

export class MapPanel {
  constructor(hud) { this.hud = hud; this.game = hud.game; }

  open() {
    const g = this.game, s = g.save, has = (f) => storySys.has(s, f);
    const list = places(g);
    // đảo: mỗi hình tròn là 1 mảnh đất; đảo chưa mở thì vẽ mờ
    const circ = [];
    ISLAND_SHAPES.forEach((c) => circ.push([c.x, c.z, c.r, '#b5e39a']));
    circ.push([VILLAGE.center.x, VILLAGE.center.z, VILLAGE.radius, '#bfe6a0']);
    circ.push([STORY_RULES.hill[0], STORY_RULES.hill[1], 9, '#c9e3b0']);
    circ.push([EN.center[0], EN.center[1], EN.radius, has('boat_ready') ? '#d8e6c4' : '#dfe6dd']);
    circ.push([CON_C[0], CON_C[1], 11, has('co_open') ? '#cfe0cf' : '#dfe6dd']);
    HG.lobes.forEach((l) => circ.push([l.x, l.z, l.r, has('hg_bridge') ? '#cfe8b0' : '#dfe6dd']));
    const pts = circ.map(([x, z]) => P(x, z));
    const xs = pts.map((p, i) => [p[0] - circ[i][2], p[0] + circ[i][2]]).flat(), ys = pts.map((p, i) => [p[1] - circ[i][2], p[1] + circ[i][2]]).flat();
    const pad = 6, minX = Math.min(...xs) - pad, minY = Math.min(...ys) - pad, W = Math.max(...xs) - minX + pad, H = Math.max(...ys) - minY + pad;
    const shore = circ.map(([x, z, r], i) => `<circle cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="${r + 1.2}" fill="#f1e2bf"/>`).join('');
    const land = circ.map(([x, z, r, c], i) => `<circle cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="${r}" fill="${c}"/>`).join('');
    const line = (a, b, color = '#d9b98f', w = 1.4, dash = '') => { const [x1, y1] = P(...a), [x2, y2] = P(...b); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`; };
    const routes = [
      line([VILLAGE.bridge.x, VILLAGE.bridge.z0], [VILLAGE.bridge.x, VILLAGE.bridge.z1], '#f6f1ea', 2.4),
      has('boat_ready') ? line(EN.homeDock || [2.6, 64], EN.dock, '#8fc4e8', 1, '2 2') : '',
      has('hg_bridge') ? line([-21.8, -20.2], [HG.lobes[0].x, HG.lobes[0].z], '#c9a27e', 1.4) : '',
      line([3, -25], STORY_RULES.hill, '#c9a27e', 1.2),
    ].join('');
    const me = g.player.root.position, [mx, my] = P(me.x, me.z);
    const cam = g.controls.target, [cx, cy] = P(cam.x, cam.z);
    const marks = list.map((p) => {
      const why = p.need?.();
      const [x, y] = P(...p.at);
      return `<g class="mp-pin ${why ? 'off' : ''} ${p.small ? 'small' : ''}" data-act="map-go" data-id="${p.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
        <circle r="${p.small ? 3.2 : 4.2}" class="mp-dot"/><text class="mp-ic" y="${p.small ? 1.2 : 1.6}">${why ? '🔒' : p.icon}</text>
        ${(() => { const o = { l: ['end', -5.5, 1.2], r: ['start', 5.5, 1.2], t: ['middle', 0, -5.6] }[p.lb] || ['middle', 0, p.small ? 6.5 : 8]; return `<text class="mp-lb" text-anchor="${o[0]}" x="${o[1]}" y="${o[2]}">${esc(p.name)}</text>`; })()}</g>`;
    }).join('');
    const btns = list.map((p) => { const why = p.need?.(); return `<button class="mp-btn ${why ? 'off' : ''}" data-act="map-go" data-id="${p.id}" title="${esc(why || '')}">${why ? '🔒' : p.icon} ${esc(p.name)}${why ? `<small>${esc(why)}</small>` : ''}</button>`; }).join('');
    this.hud.openModal('map', `<h2>🗺️ Bản đồ</h2>
      <div class="mp-wrap"><svg class="mp-svg" viewBox="${minX.toFixed(1)} ${minY.toFixed(1)} ${W.toFixed(1)} ${H.toFixed(1)}" preserveAspectRatio="xMidYMid meet">
        <rect x="${minX}" y="${minY}" width="${W}" height="${H}" fill="#a6dff2"/>
        ${shore}${land}${routes}
        <circle cx="${cx}" cy="${cy}" r="7" class="mp-view"/>
        <g transform="translate(${mx.toFixed(1)} ${my.toFixed(1)})" class="mp-me"><circle r="2.6"/><text y="-4">Bạn</text></g>
        ${marks}
      </svg>
      <div class="mp-list">${btns}</div></div>
      <p class="muted small">Chạm 1 điểm trên bản đồ (hoặc nút bên cạnh) để đi nhanh tới đó. Vòng nét đứt = chỗ bạn đang nhìn.</p>`, 'wide');
  }

  go(id) {
    const g = this.game, hud = this.hud;
    const p = places(g).find((x) => x.id === id);
    if (!p) return;
    const why = p.need?.();
    if (why) { hud.toast(`🔒 ${p.name}: ${why}`, 'warn'); return; }
    hud.closeModal();
    if (p.act) { setTimeout(() => { const b = document.createElement('button'); b.dataset.act = p.act; hud.root.appendChild(b); b.click(); b.remove(); }, 30); return; }
    const [x, z, zoom] = p.focus;
    g.select?.(null);
    g.controls.focusOn(new THREE.Vector3(x, 0, z), zoom);
  }
}
