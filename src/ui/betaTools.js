// 🧪 BỘ CÔNG CỤ BETA (0.29.3) — CHỈ có trong bản beta (build VITE_TEST_BUILD=1). Bấm nhãn "🧪 Beta test" ở góc dưới để mở.
// Xem & thử nhanh các tính năng mới: có gì mới, đổi cấp / chơi như người mới, nhảy ngày lễ, đổi giờ / thời tiết, cốt truyện, đi tới các khu.
// Nút điều khiển: data-bt. Bản phát hành thật không import file này (main.js chỉ gọi khi TEST_BUILD).
import * as THREE from 'three';
import { CHANGELOG } from '../../data/changelog.js';
import { FEATURES } from '../../data/unlocks.js';
import { WEATHER } from '../../data/seasons.js';
import { VILLAGE } from '../../data/village.js';
import { STORY_RULES, ARCS } from '../../data/story.js';
import { FUN } from '../../data/fun.js';
import { EN } from '../../data/muien.js';
import * as calendar from '../systems/calendar.js';
import * as unlockSys from '../systems/unlocks.js';
import * as storySys from '../systems/story.js';
import { xpForLevel } from '../systems/progression.js';
import { ZONES } from '../render/world.js';
import { GAME_VERSION } from '../version.js';
import { newerVersion } from '../online/updater.js';
import { PROMO } from '../../data/promo.js';
import { setFakeDate, fakeDate, realToday } from '../systems/liveEvents.js';
const FAKE_KEY = 'thgm:fakeDate'; // (0.29.6) ngày thật giả lập để thử sự kiện Giáng Sinh / Halloween

const SEEN_KEY = 'thgm:betaSeen'; // phiên bản beta đã xem bảng "Có gì mới" trên máy này
const lsGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch { /* bỏ qua */ } };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const TABS = [['new', '✨ Có gì mới'], ['level', '🔓 Cấp & tính năng'], ['time', '📅 Lịch & giờ'], ['story', '📜 Cốt truyện'], ['go', '🧭 Đi tới'], ['misc', '🎒 Khác']];
const PLACES = [
  ['farm', '🌾 Nông trại (quy hoạch mới)', () => [ZONES.farm.center.x, ZONES.farm.center.z + 3, 0.8]],
  ['bridge', '🌉 Cầu Mây', () => [VILLAGE.bridge.x, (VILLAGE.bridge.z0 + VILLAGE.bridge.z1) / 2, 1.3]],
  ['village', '🏘️ Làng Hoa (đảo riêng)', () => [VILLAGE.center.x, VILLAGE.center.z - 1, 0.95]],
  ['home', '🏡 Sân nhà', () => [-7, -10.5, 1.0]],
  ['sea', '🌊 Biển phía nam (hải âu, cá nhảy)', () => [8, 30, 0.6]],
  ['shop', '🏪 Tiệm hoa', () => [ZONES.shop.center.x, ZONES.shop.center.z + 3, 1.3]],
  ['market', '🧺 Khu Chợ', () => [ZONES.market.center.x, ZONES.market.center.z + 2, 1.1]],
  ['fun', '🎡 Khu Vui Chơi', () => [FUN.center[0], FUN.center[1], 0.9]],
  ['hill', '⛰️ Đồi Mộng', () => [STORY_RULES.hill[0], STORY_RULES.hill[1], 1]],
  ['en', '🌫️ Mũi Én', () => [EN.center?.[0] ?? 62, EN.center?.[1] ?? 4, 0.85]],
  ['con', '🎣 Cồn Lặng', () => [-41, 6, 0.95]],
  ['huong', '🌼 Ngàn Hương', () => [-35, -30, 0.9]],
];
const HOURS = [6, 9, 12, 17, 19, 22];

export class BetaTools {
  constructor(hud) {
    this.hud = hud; this.game = hud.game; this.tab = 'new';
    hud.root.addEventListener('click', (e) => { const b = e.target.closest('[data-bt]'); if (b) this.onAction(b.dataset.bt, b); });
    hud.root.addEventListener('change', (e) => { const b = e.target.closest('select[data-bt]'); if (b) this.onAction(b.dataset.bt, b); });
    // bản beta có bảng "Có gì mới" riêng ⇒ không tự bật video quảng cáo bản chính (vẫn xem được trong 🧪 › Khác)
    if (lsGet('thgm:promo') == null) lsSet('thgm:promo', PROMO.id);
    this.bootAt = performance.now();
    { const d = lsGet(FAKE_KEY); if (d) setFakeDate(d); }
    this.game.emitter.on('refresh', () => this.maybeNotice());
  }

  /** (0.29.4) Thông báo cập nhật beta: lần đầu mở một bản beta mới trên máy này ⇒ bảng "Có gì mới" (các bản kể từ lần xem trước) */
  maybeNotice() {
    if (this.noticed) return;
    const seen = lsGet(SEEN_KEY);
    if (seen === GAME_VERSION) { this.noticed = true; return; }
    const g = this.game, hud = this.hud;
    if (performance.now() - this.bootAt < 4000 || g.cine || hud.modal || hud.autoBusy || document.querySelector('#promo, #minigame, #fishing, #force-update, #intro')) return;
    this.noticed = true;
    lsSet(SEEN_KEY, GAME_VERSION);
    const list = CHANGELOG.filter((c) => c.version >= '0.29' && (!seen || newerVersion(c.version, seen)));
    const shown = (list.length ? list : CHANGELOG.slice(0, 1)).slice(0, 4);
    const notes = shown.map((c, i) => `<div class="bn-ver ${i ? '' : 'cur'}"><b>${i ? '' : '🆕 '}Bản ${esc(c.version)}</b><ul>${c.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></div>`).join('');
    hud.openModal('beta-new', `<div class="bn">
      <div class="bn-head"><span>🧪</span><div><small>Bản beta đã được cập nhật</small><h2>Beta test ${esc(GAME_VERSION)}</h2>${seen ? `<small class="muted">Lần trước bạn mở bản ${esc(seen)}</small>` : ''}</div></div>
      <div class="bn-notes">${notes}</div>
      <p class="muted small">Đây là bản thử để duyệt trước khi phát hành — mọi thay đổi chưa có ở bản chính thức. Góp ý gì cứ nhắn cho đội làm game nhé!</p>
      <div class="row-btns"><button class="btn primary" data-bt="open-tools">🧪 Mở công cụ thử</button><button class="btn" data-act="close-modal">Chơi tiếp</button></div></div>`);
    g.audio?.sfx?.chime?.(3);
  }
  get save() { return this.game.save; }
  has = (f) => storySys.has(this.save, f);

  open(tab) {
    if (tab) this.tab = tab;
    const tabs = `<div class="mk-tabs">${TABS.map(([id, l]) => `<button class="${id === this.tab ? 'on' : ''}" data-bt="tab" data-id="${id}">${l}</button>`).join('')}</div>`;
    const body = { new: () => this.whatsNew(), level: () => this.levels(), time: () => this.time(), story: () => this.story(), go: () => this.go(), misc: () => this.misc() }[this.tab]();
    this.hud.openModal('beta', `<h2>🧪 Công cụ Beta</h2><p class="muted small">Chỉ có ở bản beta ${esc(GAME_VERSION)} — thay đổi ở đây không ảnh hưởng bản chính thức.</p>${tabs}<div class="mk-body bt-body">${body}</div>`, 'wide');
  }

  whatsNew() {
    const betas = CHANGELOG.filter((c) => c.version >= '0.29');
    const notes = betas.map((c) => `<div class="bt-card st-wide"><b>Bản ${esc(c.version)}</b><ul>${c.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></div>`).join('');
    const q = (act, label, extra = '') => `<button class="btn" data-bt="${act}" ${extra}>${label}</button>`;
    return `<div class="bt-card st-wide"><b>⚡ Thử nhanh</b><div class="bt-row">
      ${q('act', '📅 Lịch tháng', 'data-id="forecast"')}${q('act', '📜 Bảng cốt truyện', 'data-id="story-open"')}${q('goto', '🌉 Cầu Mây', 'data-id="bridge"')}
      ${q('goto', '🏘️ Làng (đảo riêng)', 'data-id="village"')}${q('goto', '🌾 Nông trại mới', 'data-id="farm"')}${q('act', '🔓 Danh sách tính năng', 'data-id="features"')}
      ${q('act', '🗺️ Bản đồ mới', 'data-id="map"')}${q('xmas', '🎄 Thử Giáng Sinh (giả lập 5/12)')}${q('goto', '🏡 Sân nhà rộng', 'data-id="home"')}${q('goto', '🐦 Hải âu & cá nhảy', 'data-id="sea"')}
      ${q('newbie', '🐣 Chơi như người mới')}${q('tab', '🎉 Nhảy tới ngày lễ', 'data-id="time"')}</div>
      <p class="muted small">📱 Thử màn hình nhỏ: mở trên điện thoại xoay ngang, hoặc thu nhỏ cửa sổ trình duyệt máy tính (thấp dưới 400px).</p></div>${notes}`;
  }

  levels() {
    const s = this.save, lv = s.player.level;
    const lvBtns = [1, 3, 5, 7, 9, 11, 13, 14, 15, 17, 19, 21, 30].map((n) => `<button class="btn ${n === lv ? 'primary' : ''}" data-bt="setlv" data-n="${n}">${n}</button>`).join('');
    const rows = [...FEATURES].sort((a, b) => a.level - b.level).map((f) => {
      const open = unlockSys.isOpen(s, f, this.has);
      return `<div class="bt-feat ${open ? '' : 'off'}"><span>${f.icon}</span><div><b>${esc(f.name)}</b><small>${f.flag ? 'theo cốt truyện' : `cấp ${f.level}`} · ${open ? '✅ đã mở' : '🔒 chưa mở'}${s.feat?.keep?.[f.id] ? ' · giữ từ save cũ' : ''}</small></div>
        <button class="btn sm" data-bt="feat" data-id="${f.id}" title="Xem bảng mở tính năng">🎬</button></div>`;
    }).join('');
    const nx = unlockSys.nextUp(s);
    return `<div class="bt-card st-wide"><b>⭐ Cấp hiện tại: ${lv}</b>
      <p class="small">Đặt cấp ngay (không hiện bảng lên cấp):</p><div class="bt-row">${lvBtns}</div>
      <div class="bt-row">${nx ? `<button class="btn primary" data-bt="levelup">⬆️ Lên cấp như chơi thật → cấp ${nx.level} (mở ${nx.icon} ${esc(nx.name)})</button>` : ''}
      <button class="btn" data-bt="newbie">🐣 Chơi như người mới (cấp 1, ẩn mọi tính năng)</button><button class="btn" data-bt="allopen">🔓 Mở lại tất cả (cấp 30)</button></div></div>
      <div class="bt-feats st-wide">${rows}</div>`;
  }

  time() {
    const g = this.game, day = g.today, c = calendar.calendarOf(day);
    const months = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}" ${i + 1 === c.month ? 'selected' : ''}>Tháng ${i + 1}</option>`).join('');
    const fests = calendar.upcomingFestivals(day + 1, 14).map((x) => `<button class="btn" data-bt="jump" data-day="${x.day}">${x.festival.icon} ${esc(x.festival.name)} <small>(${calendar.calendarOf(x.day).text})</small></button>`).join('');
    const wx = Object.entries(WEATHER).map(([id, w]) => `<option value="${id}" ${g.save.weather?.today?.type === id ? 'selected' : ''}>${w.icon} ${esc(w.name)}</option>`).join('');
    return `<div class="bt-card st-wide"><b>📅 Hôm nay: ${esc(c.weekdayName)} ${c.text} · năm ${c.year} · ${c.season.icon} ${esc(c.season.name)} (ngày ${c.dayOfSeason}/${c.seasonDays})</b>
      <div class="bt-row"><select data-bt="month">${months}</select><span class="small muted">← nhảy tới ngày 1 của tháng</span></div>
      <div class="bt-row"><button class="btn" data-bt="ff" data-h="1">+1 giờ</button><button class="btn" data-bt="ff" data-h="6">+6 giờ</button><button class="btn" data-bt="ff" data-h="24">+1 ngày</button><button class="btn" data-bt="skipdays" data-n="7">+7 ngày (tua nhanh)</button></div>
      <div class="bt-row">${HOURS.map((h) => `<button class="btn" data-bt="hour" data-h="${h}">${h}:00</button>`).join('')}</div>
      <div class="bt-row"><span class="small">Thời tiết hôm nay:</span><select data-bt="weather">${wx}</select></div></div>
      <div class="bt-card st-wide"><b>🗓️ Giả lập NGÀY THẬT (sự kiện Halloween / Giáng Sinh tính theo ngày ngoài đời)</b>
        <p class="small">Đang dùng: <b>${esc(realToday().text)}</b>${fakeDate() ? ' (giả lập)' : ' (ngày thật)'}</p>
        <div class="bt-row">${[['', 'Ngày thật'], ['2026-12-05', '5/12 — đang Giáng Sinh'], ['2026-12-24', '24/12 — đêm Noel'], ['2026-10-31', '31/10 — Halloween'], ['2027-01-02', '2/1 — hết sự kiện']].map(([d, l]) => `<button class="btn ${(fakeDate() || '') === d ? 'primary' : ''}" data-bt="fakedate" data-d="${d}">${l}</button>`).join('')}</div></div>
      <div class="bt-card st-wide"><b>🎉 Nhảy tới ngày lễ</b><div class="bt-row">${fests}</div><p class="muted small">Nhảy ngày không mô phỏng phần thời gian bỏ qua (cây không lớn thêm). Muốn cây lớn theo thì dùng +giờ / +ngày.</p></div>`;
  }

  story() {
    const g = this.game, s = this.save;
    const arcs = Object.keys(ARCS).map((a) => {
      const cur = storySys.current(s, a);
      const st = cur.finished ? '✔ xong' : cur.locked ? `🔒 ${esc(cur.checks?.find((x) => !x.ok)?.text || '')}` : `▶ Chương ${cur.ch.n}: ${esc(cur.ch.title)} — ${esc(cur.step?.goal || '')}`;
      const trig = g.storyTrig.filter((t) => t.arc === a).map((t) => `<button class="btn sm" data-bt="play" data-id="${t.scene}">▶ ${esc(storySys.sceneOf(t.scene)?.title || t.scene)}</button><button class="btn sm" data-bt="focus" data-id="${t.scene}">📍</button>`).join('');
      return `<div class="bt-card st-wide"><b>${ARCS[a].icon} ${esc(ARCS[a].name)}</b><p class="small">${st}</p><div class="bt-row">${trig || '<span class="muted small">Chưa có cảnh nào chiếu được ngay.</span>'}</div></div>`;
    }).join('');
    return `<div class="bt-row st-wide"><button class="btn primary" data-bt="act" data-id="story-open">📜 Mở bảng cốt truyện (xem lại cảnh)</button><button class="btn" data-bt="tracker">👁️ Bật/tắt khung cốt truyện</button></div>${arcs}`;
  }

  go() {
    return `<div class="bt-row st-wide">${PLACES.map(([id, label]) => `<button class="btn" data-bt="goto" data-id="${id}">${label}</button>`).join('')}</div>`;
  }

  /** (0.30.0) Ô đo hiệu năng: đếm khung vẽ thật qua renderer.info.render.frame mỗi 0,5 giây */
  togglePerf() {
    if (this.perfEl) { clearInterval(this.perfTimer); this.perfEl.remove(); this.perfEl = null; return; }
    const el = this.perfEl = document.createElement('div');
    el.style.cssText = 'position:fixed;top:calc(4px + var(--safe-top, 0px));left:50%;transform:translateX(-50%);z-index:90;pointer-events:none;font:11px/1.3 monospace;color:#fff;background:rgba(0,0,0,.6);padding:3px 8px;border-radius:8px;white-space:nowrap';
    document.body.appendChild(el);
    const st = this.game.stage, info = st.renderer.info;
    let last = info.render.frame, t0 = performance.now();
    this.perfTimer = setInterval(() => {
      const now = performance.now(), f = info.render.frame, fps = (f - last) * 1000 / (now - t0);
      last = f; t0 = now;
      el.textContent = `${fps.toFixed(0)} khung/s · trần ${this.game.fpsCap ?? '?'} · ${info.render.calls} lệnh vẽ · ${(info.render.triangles / 1000).toFixed(0)}k tam giác · nét ${st.renderer.getPixelRatio().toFixed(2)} · ${this.game.save.settings?.quality || 'auto'}`;
    }, 500);
  }

  misc() {
    return `<div class="bt-card st-wide"><b>🎒 Tài nguyên</b><div class="bt-row"><button class="btn" data-bt="coins">+100.000 💰</button><button class="btn" data-bt="tickets">+20 🎟️ vé may mắn</button><button class="btn" data-bt="xp">+500 XP</button></div></div>
      <div class="bt-card st-wide"><b>📊 Hiệu năng (0.30)</b><p class="small muted">Hiện ô nhỏ góc trên: khung hình/giây thật, mức giới hạn (60 khi chạm, 30/24 khi rảnh), số lệnh vẽ, tam giác, độ nét.</p><button class="btn" data-bt="perf">${this.perfEl ? '🙈 Ẩn ô đo' : '📊 Hiện ô đo hiệu năng'}</button></div>
      <div class="bt-card st-wide"><b>📣 Thông báo cập nhật</b><div class="bt-row"><button class="btn" data-bt="notice">Xem lại bảng "Có gì mới" của bản beta</button><button class="btn" data-bt="force">⛔ Xem thử màn hình bắt buộc cập nhật</button></div></div>
      <div class="bt-card st-wide"><b>🎬 Video</b><div class="bt-row"><button class="btn" data-bt="act" data-id="promo">Video giới thiệu bản 0.28</button><button class="btn" data-bt="act" data-id="features">Video từng tính năng</button></div></div>
      <div class="bt-card st-wide"><b>🗑️ Save thử</b><p class="small muted">Xóa save khách trên máy này rồi tải lại: bản beta sẽ mở sẵn mọi tính năng (cấp 30) như lần đầu.</p><button class="btn danger" data-bt="reset">🗑️ Làm lại save thử</button></div>`;
  }

  // ---------------------------------------------------------------- thao tác
  jumpTo(day, hour = 8) {
    const g = this.game, s = this.save;
    s.time.gameMinutes = (day - 1) * 1440 + hour * 60;
    g.applyWeatherVisuals?.(true);
    g.refreshFarm?.(); g.emitter.emit('clock', g.clock || { day, hourFloat: hour }); g.emitter.emit('refresh'); g.saveMgr?.markDirty();
    this.hud.toast(`📅 Đã tới ${calendar.dateText(day)}${calendar.festivalOn(day) ? ` — ${calendar.festivalOn(day).icon} ${calendar.festivalOn(day).name}` : ''}`, 'good');
  }
  setLevel(n) {
    const s = this.save;
    s.player.level = n; s.player.xp = xpForLevel(n);
    this.hud.updateFeatures?.(true); this.game.emitter.emit('xp'); this.game.emitter.emit('refresh'); this.hud.updateWallet?.();
  }
  onAction(act, b) {
    const g = this.game, s = this.save, hud = this.hud;
    const reopen = () => this.open();
    if (act === 'tab') { this.tab = b.dataset.id; reopen(); return; }
    if (act === 'open-tools') { this.open('new'); return; }
    if (act === 'xmas') { setFakeDate('2026-12-05'); lsSet(FAKE_KEY, '2026-12-05'); hud.closeModal(); hud.toast('🎄 Giả lập ngày thật 5/12: Hộp Giáng Sinh ở 🍀 Vận May, đồ Giáng Sinh ở 🧺 Chợ › Trang trí. Bỏ giả lập: 🧪 › Lịch & giờ', 'good'); setTimeout(() => { const x = document.createElement('button'); x.dataset.act = 'luck'; hud.root.appendChild(x); x.click(); x.remove(); }, 60); return; }
    if (act === 'fakedate') { const d = b.dataset.d || ''; setFakeDate(d || null); lsSet(FAKE_KEY, d); g.emitter.emit('refresh'); g.emitter.emit('luck'); hud.toast(`🗓️ Ngày thật giả lập: ${realToday().text}`, 'good'); reopen(); return; }
    if (act === 'force') { hud.closeModal(); const v = GAME_VERSION.split('.').map(Number); hud.showForceUpdate({ beta: true, preview: true, version: `${v[0]}.${v[1]}.${v[2] + 1}`, notes: CHANGELOG[0]?.notes || [], apkUrl: '' }); return; }
    if (act === 'notice') { lsSet(SEEN_KEY, ''); this.noticed = false; this.bootAt = 0; hud.closeModal(); this.maybeNotice(); return; }
    if (act === 'act') { hud.closeModal(); setTimeout(() => { const x = document.createElement('button'); x.dataset.act = b.dataset.id; hud.root.appendChild(x); x.click(); x.remove(); }, 30); return; }
    if (act === 'goto') {
      const P = PLACES.find((p) => p[0] === b.dataset.id); if (!P) return;
      hud.closeModal();
      if (b.dataset.id === 'en' && g.sail) { g.sail(); return; }
      const [x, z, zoom] = P[2](); g.controls.focusOn(new THREE.Vector3(x, 0, z), zoom); return;
    }
    if (act === 'setlv') { this.setLevel(+b.dataset.n); reopen(); return; }
    if (act === 'levelup') { const nx = unlockSys.nextUp(s); if (nx) { hud.closeModal(); g.gainXp(Math.max(1, xpForLevel(nx.level) - (s.player.xp || 0))); } return; }
    if (act === 'newbie') {
      s.feat = { seen: {}, keep: {} };
      for (const f of FEATURES) if (f.level <= 1 && !f.flag) s.feat.seen[f.id] = 1;
      this.setLevel(1);
      hud.closeModal(); hud.toast('🐣 Đã về cấp 1: chỉ còn nút cơ bản. Dùng 🧪 › Cấp & tính năng › "Lên cấp như chơi thật" để xem từng tính năng mở ra.', 'good');
      return;
    }
    if (act === 'allopen') { this.setLevel(30); for (const f of FEATURES) unlockSys.markSeen(s, f.id, this.has); reopen(); return; }
    if (act === 'feat') { hud.openFeature(b.dataset.id, true); return; }
    if (act === 'month') { const m = +b.value; let d = g.today; for (let i = 0; i < 366; i++) { const c = calendar.calendarOf(d + i); if (c.month === m && c.date === 1) { this.jumpTo(d + i); break; } } reopen(); return; }
    if (act === 'jump') { this.jumpTo(+b.dataset.day); hud.closeModal(); return; }
    if (act === 'ff') { g.fastForward(+b.dataset.h); reopen(); return; }
    if (act === 'skipdays') { g.fastForward(24 * +b.dataset.n); reopen(); return; }
    if (act === 'hour') { const h = +b.dataset.h, now = s.time.gameMinutes % 1440 / 60; g.fastForward(((h - now) + 24) % 24 || 24); reopen(); return; }
    if (act === 'weather') { s.weather.today.type = b.value; g.applyWeatherVisuals?.(true); g.emitter.emit('refresh'); hud.updateAlert?.(); return; }
    if (act === 'play') { hud.closeModal(); hud.playStory(b.dataset.id); return; }
    if (act === 'focus') { hud.closeModal(); g.focusStory(b.dataset.id); return; }
    if (act === 'tracker') { const el = hud.root.querySelector('.story-track'); el?.classList.toggle('bt-off'); return; }
    if (act === 'perf') { this.togglePerf(); reopen(); return; }
    if (act === 'coins') { s.player.coins += 100000; hud.updateWallet?.(); reopen(); return; }
    if (act === 'tickets') { s.luck = s.luck || {}; s.luck.tickets = { ...(s.luck.tickets || {}), luck: (s.luck.tickets?.luck || 0) + 20 }; g.emitter.emit('luck'); reopen(); return; }
    if (act === 'xp') { hud.closeModal(); g.gainXp(500); return; }
    if (act === 'reset') {
      if (b.dataset.armed) { g.saveMgr.reset().then(() => location.reload()); return; }
      b.dataset.armed = '1'; b.textContent = '⚠️ Bấm lần nữa để xóa save thử';
    }
  }
}
