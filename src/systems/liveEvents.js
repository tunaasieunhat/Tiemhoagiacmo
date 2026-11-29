// 🗓️ Sự kiện theo NGÀY THẬT (giờ Việt Nam) — vd bán đồ Halloween tới 31/12, Giáng Sinh 1/12–31/12. LOGIC THUẦN.
// Cửa sổ ghi dạng { from: [tháng, ngày], to: [tháng, ngày] } (tính cả 2 đầu, lặp lại mỗi năm; from > to = vắt qua năm mới).
// Bản beta có thể "giả lập ngày thật" để thử sự kiện trước (setFakeDate) — bản chính không gọi hàm này.
let fake = null; // 'YYYY-MM-DD'
export function setFakeDate(d) { fake = d || null; }
export const fakeDate = () => fake;

/** Ngày thật giờ Việt Nam: { y, m, d, text } */
export function realToday(ts = Date.now()) {
  const iso = fake || new Date(ts + 7 * 3600 * 1000).toISOString().slice(0, 10);
  const [y, m, d] = iso.split('-').map(Number);
  return { y, m, d, iso, text: `${d}/${m}/${y}` };
}
const key = (m, d) => m * 100 + d;
/** Ngày thật hôm nay có nằm trong cửa sổ không */
export function inWindow(win, ts = Date.now()) {
  if (!win) return true;
  const t = realToday(ts), k = key(t.m, t.d), a = key(...win.from), b = key(...win.to);
  return a <= b ? k >= a && k <= b : k >= a || k <= b;
}
/** Còn bao nhiêu ngày tới hết cửa sổ (0 = hôm nay là ngày cuối); null nếu không trong cửa sổ */
export function daysLeft(win, ts = Date.now()) {
  if (!inWindow(win, ts)) return null;
  const t = realToday(ts);
  let end = Date.UTC(t.y, win.to[0] - 1, win.to[1]);
  const now = Date.UTC(t.y, t.m - 1, t.d);
  if (end < now) end = Date.UTC(t.y + 1, win.to[0] - 1, win.to[1]);
  return Math.round((end - now) / 86400000);
}
export const windowText = (win) => `${win.from[1]}/${win.from[0]} – ${win.to[1]}/${win.to[0]}`;
