// 🔓 Mở tính năng theo cấp (0.29) — LOGIC THUẦN. Số liệu: data/unlocks.js
// save.feat = { seen: { [id]: 1 } } (tạo lười, không tăng SAVE_VERSION). Save cũ: lần đầu coi như đã xem mọi tính năng đang mở (không dồn bảng).
import { FEATURES } from '../../data/unlocks.js';

export const featureOf = (id) => FEATURES.find((f) => f.id === id);
export const isOpen = (save, f, has = () => true) => (!f.flag || has(f.flag)) && ((save.player?.level || 1) >= f.level || !!save.feat?.keep?.[f.id]);

export function F(save, has) {
  if (!save.feat) {
    save.feat = { seen: {}, keep: {} };
    // save đã chơi trước bản 0.29 (khi mọi nút đều hiện sẵn): giữ nguyên mọi tính năng, không khóa lại
    const old = (save.player?.level || 1) > 1 || (save.player?.xp || 0) > 0;
    for (const f of FEATURES) {
      if (old && !f.flag) save.feat.keep[f.id] = 1;
      if (isOpen(save, f, has)) save.feat.seen[f.id] = 1;
    }
  }
  save.feat.keep = save.feat.keep || {};
  save.feat.seen = save.feat.seen || {};
  return save.feat;
}

/** Tính năng vừa mở mà người chơi chưa xem giới thiệu */
export function fresh(save, has) {
  const st = F(save, has);
  return FEATURES.filter((f) => isOpen(save, f, has) && !st.seen[f.id]);
}
export function markSeen(save, id, has) { F(save, has).seen[id] = 1; }

/** data-act bị khóa: { act: tính năng } */
export function lockedActs(save, has) {
  const out = {};
  for (const f of FEATURES) if (!isOpen(save, f, has)) for (const a of f.acts || []) out[a] = f;
  return out;
}
export const openList = (save, has) => FEATURES.filter((f) => isOpen(save, f, has));
/** Tính năng sắp mở tiếp theo (theo cấp) */
export const nextUp = (save) => FEATURES.filter((f) => !f.flag && f.level > (save.player?.level || 1)).sort((a, b) => a.level - b.level)[0] || null;
