import QRCode from 'qrcode';
// 🎬 Video giới thiệu TOÀN BỘ Tiệm Hoa Giấc Mơ — khung dọc 9:16 (TikTok / Reels / Shorts)
// Nền là gameplay thật quay bằng đồng hồ ảo: cảnh 3D quay dọc (phủ kín), cảnh giao diện quay ngang (đặt trong khung điện thoại).
// Mỗi cảnh một hiệu ứng riêng, 14 lần chuyển cảnh không kiểu nào lặp lại.
import React from 'react';
import {
  AbsoluteFill, Audio, Easing, interpolate, OffthreadVideo, random, Sequence, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { wipe } from '@remotion/transitions/wipe';
import { slide } from '@remotion/transitions/slide';
import { flip } from '@remotion/transitions/flip';
import { clockWipe } from '@remotion/transitions/clock-wipe';
import DATA from './data.json';

export const FPS = 30;
const W = 1080, H = 1920;
const C = { pink: '#f6a6b9', rose: '#ea7f99', cream: '#fffaf3', ink: '#3b2a3f', gold: '#ffd36e', sky: '#8fd8ff' };
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const shot = (name) => DATA.shots.find((s) => s.name === name);

// ---------- chuyển cảnh tự làm ----------
const P = ({ children, style }) => <AbsoluteFill style={style}>{children}</AbsoluteFill>;
const Iris = ({ children, presentationDirection: d, presentationProgress: p }) => (d === 'exiting' ? <P>{children}</P> : <P style={{ clipPath: `circle(${p * 120}% at 50% 45%)` }}>{children}</P>);
const BlurDissolve = ({ children, presentationDirection: d, presentationProgress: p }) => <P style={d === 'exiting' ? { filter: `blur(${p * 20}px)` } : { filter: `blur(${(1 - p) * 20}px)`, opacity: p }}>{children}</P>;
const ZoomThrough = ({ children, presentationDirection: d, presentationProgress: p }) => <P style={d === 'exiting' ? { scale: String(1 + p * 1.5), opacity: 1 - p } : { scale: String(0.7 + p * 0.3), opacity: p }}>{children}</P>;
const Whip = ({ children, presentationDirection: d, presentationProgress: p }) => <P style={{ translate: `${d === 'exiting' ? -p * 100 : (1 - p) * 100}% 0`, filter: `blur(${Math.sin(p * Math.PI) * 30}px)` }}>{children}</P>;
// vuốt lên kiểu TikTok, có nảy nhẹ
const SwipeUp = ({ children, presentationDirection: d, presentationProgress: p }) => <P style={{ translate: `0 ${d === 'exiting' ? -p * 100 : (1 - p) * 100}%`, scale: d === 'exiting' ? String(1 - p * 0.08) : '1', borderRadius: d === 'exiting' ? p * 60 : 0, overflow: 'hidden' }}>{children}</P>;
// rèm sập: cảnh mới hiện qua 8 thanh ngang
const Shutter = ({ children, presentationDirection: d, presentationProgress: p }) => {
  if (d === 'exiting') return <P>{children}</P>;
  const n = 8, poly = Array.from({ length: n }, (_, i) => { const y0 = (i / n) * 100, h = (100 / n) * Math.min(1, Math.max(0, p * 1.6 - i * 0.08)); return `0% ${y0}%, 100% ${y0}%, 100% ${y0 + h}%, 0% ${y0 + h}%, 0% ${y0}%`; }).join(', ');
  return <P style={{ clipPath: `polygon(${poly})` }}>{children}</P>;
};
// mặt nạ hình thoi nở ra
const Diamond = ({ children, presentationDirection: d, presentationProgress: p }) => {
  if (d === 'exiting') return <P>{children}</P>;
  const r = p * 150;
  return <P style={{ clipPath: `polygon(50% ${50 - r}%, ${50 + r}% 50%, 50% ${50 + r}%, ${50 - r}% 50%)` }}>{children}</P>;
};
// xoay-phóng
const SpinZoom = ({ children, presentationDirection: d, presentationProgress: p }) => <P style={d === 'exiting' ? { rotate: `${p * 25}deg`, scale: String(1 + p * 0.6), opacity: 1 - p } : { rotate: `${(p - 1) * 25}deg`, scale: String(1.6 - p * 0.6), opacity: p }}>{children}</P>;
const custom = (component) => ({ component, props: {} });

// ---------- dòng thời gian: [cảnh, chuyển cảnh vào, số khung, nhãn phần] ----------
const PLAN = [
  ['hook', null, 0, null],
  ['title', fade(), 18, null],
  ['farm', custom(SwipeUp), 16, '🌱 Trồng hoa'],
  ['shop', custom(Whip), 14, '💐 Mở tiệm hoa'],
  ['weather', wipe({ direction: 'from-top' }), 16, '🌦️ Bốn mùa'],
  ['village', custom(Iris), 20, '🏘️ Làng Hoa'],
  ['story', flip({ direction: 'from-left' }), 22, '📜 Cốt truyện'],
  ['islands', custom(BlurDissolve), 22, '⛵ Quần đảo'],
  ['fish', slide({ direction: 'from-right' }), 15, '🎣 Câu cá'],
  ['craft', custom(Shutter), 20, '🧪 Chế biến & mini game'],
  ['decor', custom(Diamond), 20, '🎄 Trang trí & sự kiện'],
  ['fun', clockWipe({ width: W, height: H }), 22, '🎡 Vui chơi & thú cưng'],
  ['luck', null, 0, '🍀 Vận May'], // cắt thẳng + vệt nắng phủ chỗ cắt
  ['manage', custom(SpinZoom), 20, '🗓️ Quản lý tiệm'],
  ['end', custom(ZoomThrough), 18, null],
];
export const TIMELINE = (() => {
  let t = 0, voEnd = 0;
  return PLAN.map(([name, , tr], i) => {
    const start = i === 0 ? 0 : t - tr;
    t = start + shot(name).frames;
    const v = DATA.vo[name], len = Math.round(v.dur * FPS);
    const voStart = Math.max(start + tr + 8, voEnd + 8, 18);
    voEnd = voStart + len;
    return { name, start, end: t, voStart, voLen: len };
  });
})();
export const TOTAL = TIMELINE[TIMELINE.length - 1].end;

// ---------- thành phần chung ----------
const Clip = ({ name, style }) => <OffthreadVideo src={staticFile(`clips/${name}.mp4`)} muted style={{ width: '100%', height: '100%', objectFit: 'cover', ...style }} />;

// Nhãn phần ở trên: chữ to, gạch chân chạy ra
const Label = ({ text, delay = 6 }) => {
  const f = useCurrentFrame() - delay; const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 14 } });
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 170, display: 'flex', justifyContent: 'center', opacity: s }}>
      <div style={{ textAlign: 'center', translate: `0 ${(1 - s) * -40}px` }}>
        <div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 84, color: '#fff', lineHeight: 1.05, textShadow: `0 6px 0 ${C.rose}, 0 14px 30px rgba(40,10,40,.55)` }}>{text}</div>
        <div style={{ margin: '8px auto 0', height: 8, borderRadius: 4, background: C.gold, width: `${interpolate(f, [6, 26], [0, 70], { ...clamp, easing: ease })}%` }} />
      </div>
    </div>
  );
};

// Cảnh giao diện (quay ngang): nền nhòe + khung điện thoại xoay ngang, hiện ra có nghiêng 3D
const PhoneShot = ({ name, children }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f - 4, fps, config: { damping: 16, stiffness: 90 } });
  const fw = 1000, fh = 562;
  return (
    <AbsoluteFill style={{ background: '#2b2140' }}>
      <Clip name={name} style={{ filter: 'blur(40px) brightness(.55) saturate(1.2)', scale: '1.6' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(40,20,60,.55), rgba(40,20,60,0) 30%, rgba(40,20,60,0) 70%, rgba(40,20,60,.6))' }} />
      <AbsoluteFill style={{ perspective: 2000 }}>
        <div style={{ position: 'absolute', left: (W - fw) / 2 - 22, top: 640, width: fw + 44, height: fh + 44, borderRadius: 54, background: '#17121f', boxShadow: '0 40px 90px rgba(0,0,0,.55), inset 0 0 0 3px #3a3047',
          transform: `rotateX(${(1 - s) * 30}deg) rotateZ(${(1 - s) * -6}deg) translateY(${(1 - s) * 260}px)`, opacity: Math.min(1, s * 1.5) }}>
          <div style={{ position: 'absolute', left: 22, top: 22, width: fw, height: fh, borderRadius: 34, overflow: 'hidden' }}><Clip name={name} /></div>
          <div style={{ position: 'absolute', right: 6, top: fh / 2 - 6, width: 12, height: 56, borderRadius: 6, background: '#2a2235' }} />
        </div>
      </AbsoluteFill>
      {children}
    </AbsoluteFill>
  );
};
const Full = ({ name, children, style }) => <AbsoluteFill><Clip name={name} style={style} />{children}</AbsoluteFill>;

// Hạt ngẫu nhiên cố định (tuyết, giấy màu, tim, bong bóng...)
const Particles = ({ n, seed, render, opacity = 1 }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity, pointerEvents: 'none' }}>{Array.from({ length: n }, (_, i) => render(i, f, (k) => random(`${seed}${k}${i}`)))}</AbsoluteFill>;
};

// ---------- các cảnh ----------
// 1. Câu mở: chữ bật lên từng từ (kinetic typography) trên cảnh bay từ trên cao xuống đảo
const Hook = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const words = ['Bạn', 'từng', 'mơ', 'có', 'một', 'tiệm', 'hoa', 'nhỏ', 'trên', 'hòn', 'đảo', 'yên', 'bình?'];
  return (
    <Full name="hook">
      <AbsoluteFill style={{ background: '#0d0818', opacity: interpolate(f, [0, 24], [1, 0], clamp) }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 80% 40% at 50% 38%, rgba(30,12,44,.55), rgba(30,12,44,0))' }} />
      <div style={{ position: 'absolute', left: 80, right: 80, top: 430, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 22px' }}>
        {words.map((w, i) => { const s = spring({ frame: f - 10 - i * 4, fps, config: { damping: 10, stiffness: 170 } });
          const big = ['tiệm', 'hoa'].includes(w);
          return <span key={i} style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: big ? 128 : 96, lineHeight: 1.1, color: big ? C.pink : '#fff', scale: String(s), opacity: s, display: 'inline-block',
            textShadow: '0 6px 18px rgba(20,6,30,.7)' }}>{w}</span>; })}
      </div>
    </Full>
  );
};

// 2. Tên game: logo nảy + lấp lánh xoay quanh
const Title = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f - 6, fps, config: { damping: 9, stiffness: 120 } });
  return (
    <Full name="title">
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 70% 30% at 50% 42%, rgba(40,16,56,.6), rgba(40,16,56,0))' }} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'column', top: -120 }}>
        <div style={{ fontSize: 190, scale: String(s), rotate: `${(1 - s) * -30}deg` }}>🌷</div>
        <div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 132, lineHeight: 1, color: '#fff', textAlign: 'center', scale: String(s), textShadow: `0 8px 0 ${C.rose}, 0 20px 40px rgba(60,10,50,.5)` }}>Tiệm Hoa<br />Giấc Mơ</div>
        <div style={{ marginTop: 26, fontFamily: 'BeVN', fontWeight: 700, fontSize: 38, letterSpacing: 6, color: '#fff6ec', opacity: interpolate(f, [24, 40], [0, 1], clamp) }}>GAME NÔNG TRẠI HOA 3D</div>
      </AbsoluteFill>
      <Particles n={14} seed="sp" render={(i, fr, r) => { const a = r('a') * 6.28 + fr / 20, d = 330 + r('d') * 120, sc = 0.5 + 0.5 * Math.sin(fr / 6 + i);
        return <div key={i} style={{ position: 'absolute', left: W / 2 + Math.cos(a) * d - 20, top: 780 + Math.sin(a) * d * 0.6, fontSize: 40, scale: String(sc), opacity: interpolate(fr, [10, 30], [0, 1], clamp) }}>✨</div>; }} />
    </Full>
  );
};

// 3. Trồng hoa: các thẻ "+1 🌹" bật lên khi hoa nở
const Farm = () => (
  <Full name="farm">
    <Label text="🌱 Trồng hoa" />
    <Particles n={7} seed="fa" render={(i, f, r) => { const at = 30 + i * 15, k = interpolate(f, [at, at + 40], [0, 1], clamp);
      return <div key={i} style={{ position: 'absolute', left: 160 + r('x') * 700, top: 900 + r('y') * 300 - k * 180, opacity: Math.sin(k * Math.PI), fontFamily: 'Baloo', fontWeight: 800, fontSize: 54, color: '#fff', textShadow: `0 4px 0 ${C.rose}` }}>+1 {['🌹', '🌷', '🌸', '🌼'][i % 4]}</div>; }} />
  </Full>
);

// 4. Tiệm hoa: khung điện thoại + nhãn
const Shop = () => <PhoneShot name="shop"><Label text="💐 Mở tiệm hoa" /></PhoneShot>;

// 5. Bốn mùa: con dấu tên mùa đập xuống ở mỗi lần cắt
const Weather = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const names = [['🌸', 'Xuân'], ['🌧️', 'Mưa rào'], ['🍁', 'Thu'], ['❄️', 'Đông']];
  const c = Math.min(3, Math.floor(f / 60)), s = spring({ frame: f - c * 60, fps, config: { damping: 8, stiffness: 200 } });
  return (
    <Full name="weather">
      <Label text="🌦️ Bốn mùa" />
      <div style={{ position: 'absolute', right: 70, top: 420, rotate: '-8deg', scale: String(interpolate(s, [0, 1], [2.4, 1])), opacity: Math.min(1, s * 2),
        border: `8px solid ${C.cream}`, borderRadius: 30, padding: '10px 34px', fontFamily: 'Baloo', fontWeight: 800, fontSize: 70, color: C.cream, background: 'rgba(40,20,60,.35)' }}>{names[c][0]} {names[c][1]}</div>
    </Full>
  );
};

// 6. Làng: trái tim bay lên (kết thân)
const Village = () => (
  <Full name="village">
    <Label text="🏘️ Làng Hoa" />
    <Particles n={16} seed="hv" render={(i, f, r) => { const y = 1500 - ((f * (2 + r('v') * 2) + r('y') * 900) % 1100), x = 120 + r('x') * 840 + Math.sin(f / 20 + i) * 30;
      return <div key={i} style={{ position: 'absolute', left: x, top: y, fontSize: 34 + r('s') * 30, opacity: 0.85 }}>{['💗', '💕', '🎁'][i % 3]}</div>; }} />
  </Full>
);

// 7. Cốt truyện: viền phim + nhuộm màu kỷ niệm
const Story = () => {
  const f = useCurrentFrame();
  const bar = interpolate(f, [4, 26], [0, 170], { ...clamp, easing: ease });
  return (
    <PhoneShot name="story">
      <AbsoluteFill style={{ background: 'rgba(120,80,40,.12)', mixBlendMode: 'multiply' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: bar, background: '#000' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: bar, background: '#000' }} />
      <Label text="📜 Cốt truyện" delay={10} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', fontFamily: 'BeVN', fontWeight: 700, fontSize: 36, color: '#ffe7c2', opacity: interpolate(f, [30, 50], [0, 1], clamp) }}>7 mạch truyện · nhiều kết thúc</div>
    </PhoneShot>
  );
};

// 8. Quần đảo: tên đảo trượt vào theo từng lần cắt + đường đi nét đứt
const Islands = () => {
  const f = useCurrentFrame(); const d = 80;
  const names = ['Mũi Én', 'Cồn Lặng', 'Đảo Ngàn Hương'];
  const c = Math.min(2, Math.floor(f / d)), k = interpolate(f - c * d, [0, 16], [0, 1], { ...clamp, easing: ease });
  return (
    <Full name="islands">
      <Label text="⛵ Quần đảo" />
      <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
        <path d="M 120 1420 C 380 1300, 640 1480, 960 1320" stroke="#fff" strokeWidth="7" strokeDasharray="20 18" strokeDashoffset={-f * 3} fill="none" opacity=".75" />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1250, textAlign: 'center', translate: `${(1 - k) * 300}px 0`, opacity: k,
        fontFamily: 'Baloo', fontWeight: 800, fontSize: 76, color: '#fff', textShadow: '0 5px 16px rgba(10,20,40,.7)' }}>📍 {names[c]}</div>
    </Full>
  );
};

// 9. Câu cá: vòng sóng lan + bộ đếm loài cá
const Fish = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [10, 70], [0, 40], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <PhoneShot name="fish">
      {[0, 1, 2].map((i) => { const k = ((f + i * 20) % 60) / 60; return <div key={i} style={{ position: 'absolute', left: W / 2 - 400 * k, top: 1420 - 90 * k, width: 800 * k, height: 180 * k, borderRadius: '50%', border: `5px solid rgba(143,216,255,${1 - k})` }} />; })}
      <Label text="🎣 Câu cá" />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center', fontFamily: 'Baloo', fontWeight: 800, fontSize: 110, color: C.sky, textShadow: '0 6px 0 #2f6f9a' }}>{n}+ <span style={{ fontSize: 56, color: '#fff' }}>loài cá</span></div>
    </PhoneShot>
  );
};

// 10. Chế biến: vòng biểu tượng mini game xoay quanh
const Craft = () => {
  const f = useCurrentFrame();
  const icons = ['🌸', '🍯', '🍵', '🧴', '🕯️', '🔨', '🧵', '🎯', '🦋', '🧩'];
  return (
    <PhoneShot name="craft">
      <Label text="🧪 Chế biến & mini game" />
      {icons.map((ic, i) => { const a = (i / icons.length) * 6.28 + f / 40; return <div key={i} style={{ position: 'absolute', left: W / 2 + Math.cos(a) * 430 - 36, top: 1420 + Math.sin(a) * 120 - 36, fontSize: 64, scale: String(0.8 + 0.3 * Math.sin(a)) }}>{ic}</div>; })}
    </PhoneShot>
  );
};

// 11. Trang trí: tuyết rơi
const Decor = () => (
  <Full name="decor">
    <Label text="🎄 Trang trí & sự kiện" />
    <Particles n={70} seed="sn" render={(i, f, r) => { const s = 4 + r('s') * 9; return <div key={i} style={{ position: 'absolute', left: r('x') * W + Math.sin(f / 25 + i) * 18, top: ((r('y') * H + f * (2 + r('v') * 3)) % (H + 40)) - 20, width: s, height: s, borderRadius: '50%', background: '#fff', opacity: 0.85 }} />; }} />
  </Full>
);

// 12. Vui chơi: pháo giấy bung
const Fun = () => (
  <Full name="fun">
    <Label text="🎡 Vui chơi & thú cưng" />
    <Particles n={60} seed="cf" render={(i, f, r) => { const t = Math.max(0, f - 12), a = r('a') * 6.28, v = 14 + r('v') * 18;
      const x = W / 2 + Math.cos(a) * v * t, y = 820 + Math.sin(a) * v * t + 0.35 * t * t;
      return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 16, height: 28, background: ['#ff8fb1', '#ffd36e', '#8fd8ff', '#b9a2ff', '#9be29b'][i % 5], rotate: `${t * 12 + i * 40}deg`, opacity: f < 12 ? 0 : interpolate(t, [60, 100], [1, 0], clamp) }} />; }} />
  </Full>
);

// 13. Vận May: chớp sáng + tia nắng xoay + "×10"
const Luck = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const hit = 80, s = spring({ frame: f - hit, fps, config: { damping: 8, stiffness: 220 } });
  return (
    <PhoneShot name="luck">
      <AbsoluteFill style={{ opacity: interpolate(f, [hit - 4, hit + 4, hit + 70], [0, 0.6, 0.2], clamp), rotate: `${f * 0.5}deg`, scale: '2.2',
        background: 'repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,230,150,.6) 0deg 7deg, rgba(255,230,150,0) 7deg 20deg)', mixBlendMode: 'screen' }} />
      <AbsoluteFill style={{ background: '#fff', opacity: interpolate(f, [hit - 2, hit, hit + 14], [0, 0.8, 0], clamp) }} />
      <Label text="🍀 Vận May" />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1270, textAlign: 'center', fontFamily: 'Baloo', fontWeight: 800, fontSize: 170, color: C.gold, textShadow: '0 10px 0 #b9792f',
        scale: String(interpolate(s, [0, 1], [3, 1])), opacity: Math.min(1, s * 2) }}>×10</div>
    </PhoneShot>
  );
};

// 14. Quản lý: 3 thẻ số liệu đếm lên lần lượt
const Manage = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const stats = [['👩‍🌾', 'Nhân viên', 3], ['🏝️', 'Chi nhánh', 4], ['🎉', 'Tiệc', 12]];
  return (
    <PhoneShot name="manage">
      <Label text="🗓️ Quản lý tiệm" />
      <div style={{ position: 'absolute', left: 60, right: 60, top: 1270, display: 'flex', gap: 24, justifyContent: 'center' }}>
        {stats.map(([ic, n, v], i) => { const s = spring({ frame: f - 20 - i * 10, fps, config: { damping: 12 } }); const num = Math.round(interpolate(f, [20 + i * 10, 60 + i * 10], [0, v], clamp));
          return <div key={i} style={{ flex: 1, background: 'rgba(255,250,243,.95)', borderRadius: 28, padding: '16px 10px', textAlign: 'center', translate: `0 ${(1 - s) * 80}px`, opacity: s }}>
            <div style={{ fontSize: 54 }}>{ic}</div><div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 66, color: C.ink, lineHeight: 1 }}>{num}</div>
            <div style={{ fontFamily: 'BeVN', fontWeight: 700, fontSize: 28, color: '#9b7b6c' }}>{n}</div></div>; })}
      </div>
    </PhoneShot>
  );
};

// Mã QR link tải app Android (luôn là bản mới nhất)
const APK_URL = 'https://github.com/tunaasieunhat/Tiemhoagiacmo/releases/latest/download/TiemHoaGiacMo.apk';
const QR = QRCode.create(APK_URL, { errorCorrectionLevel: 'M' }).modules;
const QrBox = ({ f, fps }) => {
  const s = spring({ frame: f - 44, fps, config: { damping: 13 } });
  const n = QR.size, cells = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (QR.get(x, y)) cells.push(<rect key={y * n + x} x={x} y={y} width={1.02} height={1.02} />);
  return (
    <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: s, scale: String(0.7 + s * 0.3) }}>
      <div style={{ background: '#fff', padding: 22, borderRadius: 34, border: `6px solid ${C.pink}`, boxShadow: '0 14px 40px rgba(20,6,30,.45)' }}>
        <svg width={300} height={300} viewBox={`-1 -1 ${n + 2} ${n + 2}`} shapeRendering="crispEdges"><g fill={C.ink}>{cells}</g></svg>
      </div>
      <div style={{ marginTop: 18, fontFamily: 'Baloo', fontWeight: 800, fontSize: 40, color: '#fff', textShadow: '0 4px 12px rgba(20,6,30,.7)' }}>📲 Quét mã để tải app Android</div>
    </div>
  );
};

// 15. Kết: logo + nút nền tảng + tối dần
const End = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f - 10, fps, config: { damping: 12 } });
  const total = shot('end').frames;
  return (
    <Full name="end">
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 80% 45% at 50% 42%, rgba(36,16,52,.72), rgba(36,16,52,.15))', opacity: s }} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'column', top: -160, opacity: s, scale: String(0.85 + s * 0.15) }}>
        <div style={{ fontSize: 150 }}>🌷</div>
        <div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 124, lineHeight: 1, textAlign: 'center', color: '#fff', textShadow: `0 8px 0 ${C.rose}` }}>Tiệm Hoa<br />Giấc Mơ</div>
        <div style={{ display: 'flex', gap: 22, marginTop: 40 }}>
          {['🌐 Web', '📱 Android', '💸 Miễn phí'].map((t, i) => <div key={i} style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 40, color: C.ink, background: C.cream, border: `4px solid ${C.pink}`, borderRadius: 999, padding: '8px 28px',
            translate: `0 ${interpolate(f, [24 + i * 6, 40 + i * 6], [40, 0], { ...clamp, easing: ease })}px`, opacity: interpolate(f, [24 + i * 6, 36 + i * 6], [0, 1], clamp) }}>{t}</div>)}
        </div>
        <QrBox f={f} fps={fps} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#000', opacity: interpolate(f, [total - 24, total - 2], [0, 1], clamp) }} />
    </Full>
  );
};

// Vệt nắng phủ chỗ cắt Vui chơi → Vận May
const LeakOverlay = () => {
  const f = useCurrentFrame(); const { durationInFrames: d } = useVideoConfig();
  const p = f / (d - 1);
  return <AbsoluteFill style={{ mixBlendMode: 'screen', opacity: Math.sin(p * Math.PI),
    background: `radial-gradient(circle at ${20 + p * 60}% ${25 + p * 30}%, rgba(255,170,90,.95), rgba(255,120,150,0) 45%), radial-gradient(circle at ${85 - p * 40}% 80%, rgba(255,110,180,.8), rgba(255,110,180,0) 40%)` }} />;
};

const SCENES = { hook: Hook, title: Title, farm: Farm, shop: Shop, weather: Weather, village: Village, story: Story, islands: Islands, fish: Fish, craft: Craft, decor: Decor, fun: Fun, luck: Luck, manage: Manage, end: End };

// Phụ đề 2 dòng: tiếng Anh (lời đọc) nhỏ ở trên, tiếng Việt to ở dưới — chữ Việt sáng dần theo nhịp đọc
const Caption = ({ en, vi, len }) => {
  const f = useCurrentFrame();
  const words = vi.split(' '), wts = words.map((w) => w.length + 2), sum = wts.reduce((a, b) => a + b, 0);
  let acc = 0;
  const a = interpolate(f, [0, 6, len + 4, len + 12], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 50, right: 50, bottom: 330, display: 'flex', justifyContent: 'center', opacity: a, translate: `0 ${(1 - a) * 14}px` }}>
      <div style={{ textAlign: 'center', padding: '16px 28px 18px', borderRadius: 30, background: 'rgba(25,12,32,.62)' }}>
        <div style={{ fontFamily: 'BeVN', fontWeight: 500, fontSize: 32, color: '#ffe3ec', lineHeight: 1.3, marginBottom: 6 }}>{en}</div>
        <div style={{ fontFamily: 'BeVN', fontWeight: 700, fontSize: 52, lineHeight: 1.28 }}>
          {words.map((w, i) => { const at = (acc / sum) * len; acc += wts[i]; const lit = f >= at;
            return <span key={i} style={{ color: lit ? '#fff' : 'rgba(255,255,255,.45)' }}>{w} </span>; })}
        </div>
      </div>
    </div>
  );
};

// Thanh tiến độ trên cùng (kiểu story mạng xã hội): mỗi phần một đoạn
const Progress = () => {
  const f = useCurrentFrame();
  const parts = TIMELINE.filter((t) => !['hook', 'title', 'end'].includes(t.name));
  if (f < parts[0].start || f > TIMELINE[TIMELINE.length - 1].start + 10) return null;
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 60, display: 'flex', gap: 8 }}>
      {parts.map((t) => <div key={t.name} style={{ flex: 1, height: 10, borderRadius: 5, background: 'rgba(255,255,255,.35)', overflow: 'hidden' }}>
        <div style={{ height: '100%', background: '#fff', width: `${interpolate(f, [t.start, t.end], [0, 100], clamp)}%` }} /></div>)}
    </div>
  );
};

const Music = () => (
  <Audio src={staticFile('music.mp3')} loop volume={(f) => {
    const talk = TIMELINE.some((t) => f > t.voStart - 8 && f < t.voStart + t.voLen + 8);
    return (talk ? 0.22 : 0.55) * interpolate(f, [0, 30, TOTAL - 60, TOTAL], [0, 1, 1, 0], clamp);
  }} />
);

export const FullTour = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <TransitionSeries>
      {PLAN.flatMap(([name, pres, tr], i) => {
        const S = SCENES[name], out = [];
        if (i > 0 && pres) out.push(<TransitionSeries.Transition key={`t${i}`} presentation={pres} timing={name === 'story' ? springTiming({ config: { damping: 200 }, durationInFrames: tr }) : linearTiming({ durationInFrames: tr, easing: Easing.inOut(Easing.cubic) })} />);
        if (name === 'luck') out.push(<TransitionSeries.Overlay key="leak" durationInFrames={30}><LeakOverlay /></TransitionSeries.Overlay>);
        out.push(<TransitionSeries.Sequence key={name} name={name} durationInFrames={shot(name).frames}><S /></TransitionSeries.Sequence>);
        return out;
      })}
    </TransitionSeries>
    <Progress />
    {TIMELINE.map((t) => (
      <Sequence key={t.name} name={`Lời: ${t.name}`} from={t.voStart} durationInFrames={t.voLen + 14}>
        <Audio src={staticFile(`vo/${t.name}.wav`)} />
        {t.name !== 'hook' && <Caption en={DATA.vo[t.name].en} vi={DATA.vo[t.name].vi} len={t.voLen} />}
      </Sequence>
    ))}
    <Music />
  </AbsoluteFill>
);
