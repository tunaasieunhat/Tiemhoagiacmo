// Lịch: năm 365 ngày, tháng, mùa theo tháng, thứ trong tuần, lễ hội theo ngày thật (thuần dữ liệu). Số liệu: data/seasons.js
import { CALENDAR, SEASONS, SEASON_EFFECT, FESTIVALS } from '../../data/seasons.js';
import { FLOWERS } from '../../data/flowers.js';

export const MIN_PER_DAY = 1440;
export const YEAR_DAYS = 365;
export const dayOf = (minutes) => Math.floor(minutes / MIN_PER_DAY) + 1;
/** phút game lúc kết thúc ngày "day" */
export const endOfDay = (day) => day * MIN_PER_DAY;

export const WEEKDAY_NAMES = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
export const WEEKDAY_SHORT = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

const MD = CALENDAR.monthDays;
const MONTH_START = MD.reduce((a, n, i) => (a.push(i ? a[i - 1] + MD[i - 1] : 0), a), []); // ngày đầu mỗi tháng (0-based trong năm)
/** số thứ tự trong năm (0..364) của ngày m/d */
export const yearIndex = (m, d) => MONTH_START[m - 1] + d - 1;
const START = yearIndex(CALENDAR.start.m, CALENDAR.start.d);
const seasonOfIdx = (yi) => CALENDAR.seasonOfMonth[monthOfIdx(yi) - 1];
function monthOfIdx(yi) { let m = 12; while (MONTH_START[m - 1] > yi) m--; return m; }

// Ngày đầu / độ dài từng mùa (mùa Đông vắt qua năm mới: T11–T1)
const SEASON_SPAN = SEASONS.map((_, si) => {
  const months = CALENDAR.seasonOfMonth.map((s, i) => (s === si ? i + 1 : 0)).filter(Boolean);
  // tháng đầu của mùa = tháng có tháng liền trước không thuộc mùa
  const first = months.find((m) => CALENDAR.seasonOfMonth[(m + 10) % 12] !== si) || months[0];
  return { first, len: months.reduce((a, m) => a + MD[m - 1], 0) };
});

export function calendarOf(day) {
  const abs = Math.max(0, day - 1) + START;      // số ngày tính từ 1/1 năm thứ 1
  const yi = abs % YEAR_DAYS;
  const year = Math.floor(abs / YEAR_DAYS) + 1;
  const month = monthOfIdx(yi);
  const date = yi - MONTH_START[month - 1] + 1;
  const seasonIndex = seasonOfIdx(yi);
  const sp = SEASON_SPAN[seasonIndex];
  const dayOfSeason = ((yi - yearIndex(sp.first, 1) + YEAR_DAYS) % YEAR_DAYS) + 1;
  const weekday = (CALENDAR.firstWeekday + abs) % 7;   // 0 = Thứ Hai … 6 = Chủ Nhật
  return {
    day, year, month, date, yi, weekday, seasonIndex, season: SEASONS[seasonIndex], dayOfSeason, seasonDays: sp.len,
    realYear: CALENDAR.firstYear + year - 1,
    text: `${date}/${month}`, weekdayName: WEEKDAY_NAMES[weekday], weekdayShort: WEEKDAY_SHORT[weekday],
  };
}
/** Tuần lịch (Thứ Hai → Chủ Nhật): số tuần tính từ đầu năm thứ 1 */
export const weekOf = (day) => Math.floor((Math.max(0, day - 1) + START + CALENDAR.firstWeekday) / 7);
/** Số ngày còn lại tới hết Chủ Nhật tuần này (tính cả hôm nay) */
export const daysLeftInWeek = (day) => 7 - calendarOf(day).weekday;
export const dateText = (day) => { const c = calendarOf(day); return `${c.weekdayName}, ${c.date}/${c.month}`; };

/** Ngày dương của lễ âm lịch trong năm (ngoài đời) realYear */
function lunarDate(kind, realYear) {
  const t = CALENDAR.lunar[kind]; if (!t) return null;
  return t[(((realYear - CALENDAR.firstYear) % t.length) + t.length) % t.length];
}
function festMatches(f, c) {
  if (f.dates) return f.dates.some(([m, d]) => m === c.month && d === c.date);
  if (f.lunar) {
    const [m, d] = lunarDate(f.lunar, c.realYear) || [];
    if (!m) return false;
    const k = c.yi - yearIndex(m, d);
    return k >= 0 && k < (f.len || 1);
  }
  if (f.range) {
    const a = yearIndex(...f.range[0]), b = yearIndex(...f.range[1]);
    const inside = a <= b ? c.yi >= a && c.yi <= b : c.yi >= a || c.yi <= b;
    return inside && (!f.weekend || c.weekday >= 5);
  }
  return false;
}

export function festivalOn(day) {
  const c = calendarOf(day);
  // nếu trùng nhiều lễ (vd 20/10 rơi vào cuối tuần mùa cưới) thì ưu tiên lễ có ngày cố định
  const list = FESTIVALS.filter((f) => festMatches(f, c));
  return list.sort((a, b) => (a.range ? 1 : 0) - (b.range ? 1 : 0))[0] || null;
}

export function inSeason(flowerId, day) {
  return (FLOWERS[flowerId]?.seasons || []).includes(calendarOf(day).season.id);
}

/** Hệ số tốc độ lớn theo mùa (nhà kính: trái mùa vẫn lớn bình thường) */
export function seasonGrowMult(flowerId, day, greenhouse = false) {
  if (inSeason(flowerId, day)) return SEASON_EFFECT.inSeasonSpeed;
  return greenhouse ? 1 : SEASON_EFFECT.outSeasonSpeed;
}

/** Các lễ hội sắp tới trong vòng 1 năm: [{festival, day, inDays}] */
export function upcomingFestivals(fromDay, count = 3) {
  const out = [];
  const seen = new Set();
  for (let d = fromDay; d < fromDay + YEAR_DAYS && out.length < count; d++) {
    const f = festivalOn(d);
    if (f && !seen.has(f.id)) { seen.add(f.id); out.push({ festival: f, day: d, inDays: d - fromDay }); }
  }
  return out;
}

export function seasonFlowers(day) {
  const id = calendarOf(day).season.id;
  return Object.keys(FLOWERS).filter((f) => !FLOWERS[f].luck && FLOWERS[f].seasons.includes(id));
}

/** Sinh nhật dân làng: { m, d } (kiểu mới) hoặc { season, day } (kiểu cũ: quy ra tháng/ngày cố định) */
export function birthdayDate(b) {
  if (!b) return null;
  if (b.m) return { m: b.m, d: b.d };
  const si = SEASONS.findIndex((s) => s.id === b.season);
  const first = SEASON_SPAN[Math.max(0, si)].first;
  const m = ((first - 1 + ((b.day - 1) % 3)) % 12) + 1;
  return { m, d: Math.min(MD[m - 1], ((b.day * 9) % 27) + 1) };
}
export function isBirthdayOn(b, day) {
  const bd = birthdayDate(b); if (!bd) return false;
  const c = calendarOf(day);
  return c.month === bd.m && c.date === bd.d;
}

/** Bảng tháng cho giao diện lịch: [{ day, date, weekday, festival, today }] của tháng chứa ngày `day` */
export function monthGrid(day) {
  const c = calendarOf(day);
  const first = day - (c.date - 1);
  const out = [];
  for (let i = 0; i < MD[c.month - 1]; i++) {
    const d = first + i;
    if (d < 1) { out.push(null); continue; }
    const cc = calendarOf(d);
    out.push({ day: d, date: cc.date, weekday: cc.weekday, festival: festivalOn(d), today: d === day });
  }
  return { month: c.month, year: c.year, lead: (c.weekday - ((c.date - 1) % 7) + 7) % 7, days: out };
}
