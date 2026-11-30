// 🎬 Video giới thiệu bản thử 0.29 — dựng bằng Remotion trên nền gameplay thật (quay bằng đồng hồ ảo)
// Mỗi cảnh một hiệu ứng riêng, mỗi lần chuyển cảnh một kiểu riêng (không lặp).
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
const W = 1920, H = 1080;
const C = { pink: '#f6a6b9', rose: '#ea7f99', cream: '#fffaf3', ink: '#3b2a3f', gold: '#ffd36e' };
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const fr = (name) => DATA.shots.find((s) => s.name === name).frames;

// ---------- chuyển cảnh tự làm ----------
// mở tròn (iris) từ giữa màn hình
const Iris = ({ children, presentationDirection, presentationProgress }) => {
  if (presentationDirection === 'exiting') return <AbsoluteFill>{children}</AbsoluteFill>;
  const r = interpolate(presentationProgress, [0, 1], [0, 120]);
  return <AbsoluteFill style={{ clipPath: `circle(${r}% at 50% 52%)` }}>{children}</AbsoluteFill>;
};
// tan nhòe: cảnh cũ nhòe dần, cảnh mới rõ dần
const BlurDissolve = ({ children, presentationDirection, presentationProgress: p }) => (
  <AbsoluteFill style={presentationDirection === 'exiting'
    ? { filter: `blur(${p * 18}px)`, opacity: 1 }
    : { filter: `blur(${(1 - p) * 18}px)`, opacity: p }}>{children}</AbsoluteFill>
);
// lao xuyên qua: cảnh cũ phóng to biến mất, cảnh mới từ nhỏ hiện ra
const ZoomThrough = ({ children, presentationDirection, presentationProgress: p }) => (
  <AbsoluteFill style={presentationDirection === 'exiting'
    ? { scale: String(1 + p * 1.4), opacity: 1 - p }
    : { scale: String(0.7 + p * 0.3), opacity: p }}>{children}</AbsoluteFill>
);
// lia máy nhanh (whip pan): cả hai cảnh trượt ngang và nhòe mạnh ở giữa đường
const Whip = ({ children, presentationDirection, presentationProgress: p }) => {
  const b = Math.sin(p * Math.PI) * 28;
  const x = presentationDirection === 'exiting' ? -p * 100 : (1 - p) * 100;
  return <AbsoluteFill style={{ translate: `${x}% 0`, filter: `blur(${b}px)` }}>{children}</AbsoluteFill>;
};
const custom = (component) => ({ component, props: {} });

// ---------- dòng thời gian ----------
// [cảnh, kiểu chuyển cảnh VÀO cảnh này, số khung chuyển cảnh]
const PLAN = [
  ['open', null, 0],
  ['title', fade(), 20],
  ['bridge', wipe({ direction: 'from-left' }), 18],
  ['cal', custom(Whip), 14],
  ['xmas', flip({ direction: 'from-right' }), 22],
  ['luck', clockWipe({ width: W, height: H }), 22],
  ['skip', slide({ direction: 'from-bottom' }), 15],
  ['map', custom(Iris), 20],
  ['life', custom(BlurDissolve), 24],
  ['unlock', null, 0], // cắt thẳng, có vệt nắng phủ lên chỗ cắt
  ['end', custom(ZoomThrough), 18],
];
export const TIMELINE = (() => {
  let t = 0, voEnd = 0;
  return PLAN.map(([name, , tr], i) => {
    const start = i === 0 ? 0 : t - tr;
    t = start + fr(name);
    const v = DATA.vo[name];
    const len = Math.round(v.dur * FPS);
    const voStart = Math.max(start + tr + 8, voEnd + 9, 30);
    voEnd = voStart + len;
    return { name, start, end: t, voStart, voLen: len };
  });
})();
export const TOTAL = TIMELINE[TIMELINE.length - 1].end;

// ---------- tiện ích ----------
const Footage = ({ name, trim = 0, style }) => (
  <OffthreadVideo src={staticFile(`clips/${name}.mp4`)} trimBefore={trim} muted style={{ width: '100%', height: '100%', objectFit: 'cover', ...style }} />
);
const Vignette = ({ k = 0.55 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(10,4,20,${k}) 100%)`, pointerEvents: 'none' }} />
);

// Thẻ chương: số thứ tự + tên tính năng, hiện bằng mặt nạ trượt
const ChapterCard = ({ no, title, sub, delay = 10, hold = 110 }) => {
  const f = useCurrentFrame() - delay;
  const a = interpolate(f, [0, 16], [0, 100], { ...clamp, easing: ease });
  const out = interpolate(f, [hold, hold + 12], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 72, top: 64, display: 'flex', alignItems: 'stretch', gap: 18, opacity: out, filter: 'drop-shadow(0 10px 28px rgba(40,10,40,.35))' }}>
      <div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 92, lineHeight: 0.9, color: C.cream, WebkitTextStroke: `3px ${C.rose}`,
        translate: `0 ${interpolate(f, [0, 18], [40, 0], { ...clamp, easing: ease })}px`, opacity: interpolate(f, [0, 10], [0, 1], clamp) }}>{no}</div>
      <div style={{ clipPath: `inset(0 ${100 - a}% 0 0)`, background: 'rgba(255,250,243,.94)', borderRadius: 22, padding: '12px 30px 14px', borderLeft: `8px solid ${C.pink}` }}>
        <div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 54, color: C.ink, lineHeight: 1.05 }}>{title}</div>
        <div style={{ fontFamily: 'BeVN', fontWeight: 500, fontSize: 26, color: '#8a6a76' }}>{sub}</div>
      </div>
    </div>
  );
};

// Tuyết rơi (ngẫu nhiên cố định theo hạt giống)
const Snow = ({ n = 90, opacity = 1 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity }}>
      {Array.from({ length: n }, (_, i) => {
        const s = 2 + random(`s${i}`) * 6, sp = 1.2 + random(`v${i}`) * 2.2;
        const y = ((random(`y${i}`) * H + f * sp * 2) % (H + 40)) - 20;
        const x = random(`x${i}`) * W + Math.sin(f / 30 + i) * 14;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: '#fff', opacity: 0.5 + random(`o${i}`) * 0.5, filter: s > 6 ? 'blur(1.5px)' : undefined }} />;
      })}
    </AbsoluteFill>
  );
};

// ---------- các cảnh ----------
// 1. Mở đầu: viền phim + tuyết + dòng chữ đánh máy
const Open = () => {
  const f = useCurrentFrame();
  const bar = interpolate(f, [0, 24], [0, 110], { ...clamp, easing: ease });
  const txt = 'Đêm 20/12 · Đảo Mây';
  const n = Math.floor(interpolate(f, [26, 70], [0, txt.length], clamp));
  return (
    <AbsoluteFill>
      <Footage name="open" />
      <Snow n={70} />
      <AbsoluteFill style={{ background: '#0b0816', opacity: interpolate(f, [0, 40], [1, 0], clamp) }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: bar, background: '#000' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: bar, background: '#000' }} />
      <div style={{ position: 'absolute', right: 80, top: 130, fontFamily: 'BeVN', fontWeight: 500, fontSize: 30, letterSpacing: 4, color: '#e9e3ff' }}>
        {txt.slice(0, n)}<span style={{ opacity: Math.floor(f / 8) % 2 ? 0 : 1 }}>▍</span>
      </div>
    </AbsoluteFill>
  );
};

// 2. Tên game: từng chữ bật lên theo lò xo + vệt sáng lướt qua
const Title = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const word = 'Tiệm Hoa Giấc Mơ';
  const bar = interpolate(f, [60, 90], [110, 0], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Footage name="title" style={{ scale: String(interpolate(f, [0, 160], [1.04, 1.12])) }} />
      <Snow n={60} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 55% 40% at 50% 50%, rgba(30,14,46,.62), rgba(30,14,46,0))' }} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 110, scale: String(spring({ frame: f - 4, fps, config: { damping: 9 } })) }}>🌷</span>
          {[...word].map((ch, i) => {
            const s = spring({ frame: f - 8 - i * 2, fps, config: { damping: 11, stiffness: 160 } });
            const shine = interpolate(f, [40, 80], [-0.3, 1.3], clamp) * word.length;
            const lit = Math.max(0, 1 - Math.abs(i - shine) / 2.2);
            return <span key={i} style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 132, color: '#fff', whiteSpace: 'pre', display: 'inline-block',
              translate: `0 ${(1 - s) * 80}px`, opacity: s, textShadow: `0 6px 0 ${C.rose}, 0 0 ${20 + lit * 40}px rgba(255,231,168,${lit})`,
              filter: `brightness(${1 + lit * 0.25})` }}>{ch}</span>;
          })}
        </div>
        <div style={{ marginTop: 18, fontFamily: 'BeVN', fontWeight: 700, fontSize: 36, color: '#fff6ec',
          letterSpacing: interpolate(f, [30, 90], [2, 12], { ...clamp, easing: ease }), opacity: interpolate(f, [30, 50], [0, 1], clamp) }}>CÓ GÌ MỚI · BẢN THỬ 0.29</div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: bar, background: '#000' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: bar, background: '#000' }} />
    </AbsoluteFill>
  );
};

// 3. Cầu Mây: thẻ chương + vệt lóe ống kính chạy ngang
const Bridge = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [10, 120], [-300, W + 300], clamp);
  return (
    <AbsoluteFill>
      <Footage name="bridge" />
      <div style={{ position: 'absolute', left: x - 260, top: 0, width: 520, height: H, background: 'linear-gradient(100deg, rgba(255,255,255,0), rgba(255,244,214,.28), rgba(255,255,255,0))', mixBlendMode: 'screen' }} />
      <ChapterCard no="01" title="Cầu Mây" sub="Làng Hoa giờ là một đảo riêng" />
    </AbsoluteFill>
  );
};

// 4. Lịch: cảnh nghiêng 3D như màn hình nổi + số đếm 1 → 365
const Calendar = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [8, 70], [1, 365], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill style={{ background: '#2b2140' }}>
      <Footage name="cal" style={{ filter: 'blur(26px) brightness(.6)', scale: '1.1' }} />
      <AbsoluteFill style={{ perspective: 1800 }}>
        <div style={{ position: 'absolute', left: 520, top: 120, width: 1300, height: 731, borderRadius: 26, overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,.5)',
          transform: `rotateY(${interpolate(f, [0, 190], [-22, -8])}deg) rotateX(${interpolate(f, [0, 190], [6, 2])}deg)`, border: '6px solid rgba(255,255,255,.85)' }}>
          <Footage name="cal" />
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 90, top: 300, color: '#fff' }}>
        <div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 210, lineHeight: 0.9, color: C.gold, textShadow: '0 8px 0 #b9792f' }}>{n}</div>
        <div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 60 }}>ngày</div>
        <div style={{ fontFamily: 'BeVN', fontWeight: 500, fontSize: 28, opacity: 0.85, maxWidth: 360 }}>Tháng · mùa · lễ hội như ngoài đời</div>
      </div>
      <div style={{ position: 'absolute', left: 90, top: 70 }}><div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 40, color: C.pink }}>02 · Lịch 365 ngày</div></div>
    </AbsoluteFill>
  );
};

// 5. Giáng Sinh: màn hình tách chéo — sân nhà Noel | luống hoa mùa đông
const Xmas = () => {
  const f = useCurrentFrame();
  const split = interpolate(f, [70, 100], [0, 1], { ...clamp, easing: ease });
  const half = 114; // nửa sau của cảnh quay (luống hoa)
  return (
    <AbsoluteFill>
      <Footage name="xmas" />
      <AbsoluteFill style={{ clipPath: `polygon(${interpolate(split, [0, 1], [100, 54])}% 0, 100% 0, 100% 100%, ${interpolate(split, [0, 1], [100, 40])}% 100%)` }}>
        <Footage name="xmas" trim={half} style={{ scale: '1.15', translate: '120px 0' }} />
      </AbsoluteFill>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(${Math.atan2(W * 0.14, H) * 57.3 + 90}deg, transparent ${interpolate(split, [0, 1], [99, 46.6])}%, #fff ${interpolate(split, [0, 1], [99, 46.6])}%, #fff ${interpolate(split, [0, 1], [99.3, 47.1])}%, transparent ${interpolate(split, [0, 1], [99.3, 47.1])}%)`, opacity: split }} />
      <Snow n={50} opacity={0.8} />
      <ChapterCard no="03" title="Giáng Sinh 🎄" sub="1/12 – 31/12 · trang trí, trang phục, hoa hiếm" hold={190} />
    </AbsoluteFill>
  );
};

// 6. Vận May ×10: phóng "giật" + chớp sáng + tia nắng + số ×10 đập xuống
const Luck = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const hit = 77;
  const punch = 1 + 0.07 * Math.exp(-(((f - hit) / 7) ** 2));
  const flash = interpolate(f, [hit - 2, hit, hit + 14], [0, 0.85, 0], clamp);
  const s = spring({ frame: f - hit, fps, config: { damping: 8, stiffness: 220 } });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ scale: String(punch) }}><Footage name="luck" /></AbsoluteFill>
      <AbsoluteFill style={{ opacity: interpolate(f, [hit - 4, hit + 4, hit + 60], [0, 0.55, 0], clamp), rotate: `${f * 0.4}deg`, scale: '1.6',
        background: `repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,230,150,.55) 0deg 7deg, rgba(255,230,150,0) 7deg 20deg)`, mixBlendMode: 'screen' }} />
      <AbsoluteFill style={{ background: '#fff', opacity: flash }} />
      <div style={{ position: 'absolute', right: 110, top: 150, fontFamily: 'Baloo', fontWeight: 800, fontSize: 220, color: C.gold, lineHeight: 1,
        textShadow: '0 10px 0 #b9792f, 0 0 40px rgba(255,210,110,.7)', scale: String(interpolate(s, [0, 1], [3, 1])), opacity: Math.min(1, s * 2), rotate: '-8deg' }}>×10</div>
      <ChapterCard no="04" title="Vận May ×10" sub="Mở 10 gói một lần — món hiếm nhất tỏa sáng" delay={4} hold={180} />
    </AbsoluteFill>
  );
};

// 7. Bỏ qua cốt truyện: tua băng VHS (vạch quét + lệch màu + rung) rồi hiện bảng tóm tắt
const Skip = () => {
  const f = useCurrentFrame();
  const on = f >= 78 && f <= 104 ? 1 : 0;
  const j = on ? (random(`j${f}`) - 0.5) * 14 : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ translate: `${j}px 0` }}>
        <Footage name="skip" />
        {on ? <>
          <AbsoluteFill style={{ mixBlendMode: 'lighten', opacity: 0.32, translate: '12px 0', filter: 'sepia(1) saturate(6) hue-rotate(-50deg) brightness(.8)' }}><Footage name="skip" /></AbsoluteFill>
          <AbsoluteFill style={{ mixBlendMode: 'lighten', opacity: 0.32, translate: '-12px 0', filter: 'sepia(1) saturate(6) hue-rotate(170deg) brightness(.8)' }}><Footage name="skip" /></AbsoluteFill>
          <AbsoluteFill style={{ background: 'repeating-linear-gradient(0deg, rgba(0,0,0,.3) 0 2px, rgba(0,0,0,0) 2px 5px)' }} />
          <AbsoluteFill style={{ background: 'rgba(20,10,40,.18)' }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: (f * 47) % H, height: 60, background: 'rgba(255,255,255,.12)' }} />
          <div style={{ position: 'absolute', right: 80, top: 70, fontFamily: 'Baloo', fontWeight: 800, fontSize: 80, color: '#fff', textShadow: '0 0 18px #8fd8ff' }}>⏩ ×4</div>
        </> : null}
      </AbsoluteFill>
      <ChapterCard no="05" title="Tóm tắt cốt truyện" sub="Bỏ qua mà không lỡ mạch truyện" delay={120} hold={80} />
    </AbsoluteFill>
  );
};

// 8. Bản đồ: (vào bằng mở tròn) + thẻ chương
const MapScene = () => (
  <AbsoluteFill>
    <Footage name="map" />
    <ChapterCard no="06" title="Bản đồ quần đảo" sub="Chạm một điểm là tới nơi" delay={14} />
  </AbsoluteFill>
);

// 9. Đảo sống động: lấy nét dần (rack focus) + đốm sáng bay
const Life = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: `blur(${interpolate(f, [0, 40], [10, 0], { ...clamp, easing: ease })}px)`, scale: String(interpolate(f, [0, 200], [1.02, 1.1])) }}><Footage name="life" /></AbsoluteFill>
      {Array.from({ length: 16 }, (_, i) => {
        const x = random(`bx${i}`) * W, y = H - ((f * (0.6 + random(`bv${i}`)) * 2 + random(`by${i}`) * H) % (H + 100)), r = 10 + random(`br${i}`) * 26;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: '50%', background: 'rgba(255,244,200,.55)', filter: 'blur(4px)' }} />;
      })}
      <Vignette k={0.5} />
      <ChapterCard no="07" title="Đảo sống động" sub="Hải âu · bướm · cá nhảy" delay={34} />
    </AbsoluteFill>
  );
};

// 10. Mở theo cấp: huy hiệu cấp với vòng tiến độ chạy đầy
const Unlock = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const p = interpolate(f, [10, 70], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const lv = p >= 1 ? 19 : 18;
  const pop = spring({ frame: f - 70, fps, config: { damping: 7 } });
  const R = 92, L = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      <Footage name="unlock" />
      <div style={{ position: 'absolute', right: 120, bottom: 170, width: 240, height: 240, scale: String(1 + pop * 0.08) }}>
        <svg width="240" height="240" viewBox="0 0 240 240">
          <circle cx="120" cy="120" r="108" fill="rgba(255,250,243,.95)" />
          <circle cx="120" cy="120" r={R} fill="none" stroke="#f1dfe5" strokeWidth="16" />
          <circle cx="120" cy="120" r={R} fill="none" stroke={C.rose} strokeWidth="16" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} transform="rotate(-90 120 120)" />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'Baloo', fontWeight: 800, color: C.ink }}>
          <div style={{ fontSize: 30, color: '#9b7b6c' }}>CẤP</div><div style={{ fontSize: 86, lineHeight: 0.9 }}>{lv}</div>
          <div style={{ fontSize: 26, color: C.rose, opacity: pop }}>🔓 Mở mới!</div>
        </div>
      </div>
      <ChapterCard no="08" title="Mở theo cấp" sub="Mỗi cấp một điều mới, có video hướng dẫn" delay={6} />
    </AbsoluteFill>
  );
};

// 11. Kết: tên game + lời mời + tối dần
const End = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f - 14, fps, config: { damping: 14 } });
  const total = fr('end');
  return (
    <AbsoluteFill>
      <Footage name="end" style={{ filter: 'saturate(1.1)' }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 60% 45% at 50% 50%, rgba(36,16,52,.7), rgba(36,16,52,.1))', opacity: s }} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'column', opacity: s, scale: String(0.9 + s * 0.1) }}>
        <div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 124, color: '#fff', textShadow: `0 6px 0 ${C.rose}, 0 18px 40px rgba(60,10,50,.5)` }}>🌷 Tiệm Hoa Giấc Mơ</div>
        <div style={{ fontFamily: 'BeVN', fontWeight: 700, fontSize: 34, color: '#fff6ec', letterSpacing: 8 }}>BẢN THỬ 0.29.8</div>
        <div style={{ marginTop: 30, fontFamily: 'Baloo', fontWeight: 800, fontSize: 38, color: C.ink, background: C.cream, border: `4px solid ${C.pink}`, borderRadius: 999, padding: '10px 40px',
          translate: `0 ${interpolate(f, [30, 50], [30, 0], { ...clamp, easing: ease })}px`, opacity: interpolate(f, [30, 46], [0, 1], clamp) }}>Chơi thử ngay trên web & Android</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#000', opacity: interpolate(f, [total - 26, total - 2], [0, 1], clamp) }} />
    </AbsoluteFill>
  );
};

// Vệt nắng phủ chỗ cắt Đảo sống động → Mở theo cấp (tự vẽ bằng gradient, chạy cả khi không có GPU)
const LeakOverlay = () => {
  const f = useCurrentFrame(); const { durationInFrames: d } = useVideoConfig();
  const p = f / (d - 1), a = Math.sin(p * Math.PI);
  return <AbsoluteFill style={{ mixBlendMode: 'screen', opacity: a,
    background: `radial-gradient(circle at ${20 + p * 60}% ${30 + p * 20}%, rgba(255,170,90,.95), rgba(255,120,150,0) 45%), radial-gradient(circle at ${90 - p * 40}% 80%, rgba(255,110,180,.8), rgba(255,110,180,0) 40%)` }} />;
};

const SCENES = { open: Open, title: Title, bridge: Bridge, cal: Calendar, xmas: Xmas, luck: Luck, skip: Skip, map: MapScene, life: Life, unlock: Unlock, end: End };

// Phụ đề tiếng Việt: chữ sáng dần theo nhịp lời đọc
const Caption = ({ text, len }) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  const weights = words.map((w) => w.length + 2), sum = weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  const a = interpolate(f, [0, 6, len + 4, len + 12], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 56, display: 'flex', justifyContent: 'center', opacity: a, translate: `0 ${(1 - a) * 10}px` }}>
      <div style={{ maxWidth: 1500, textAlign: 'center', fontFamily: 'BeVN', fontWeight: 700, fontSize: 46, lineHeight: 1.3, padding: '10px 28px', borderRadius: 18, background: 'rgba(25,12,32,.55)' }}>
        {words.map((w, i) => {
          const at = (acc / sum) * len; acc += weights[i];
          const lit = interpolate(f, [at - 2, at + 4], [0, 1], clamp);
          return <span key={i} style={{ color: lit > 0.5 ? '#fff' : 'rgba(255,255,255,.55)', textShadow: lit > 0.5 ? '0 2px 8px rgba(0,0,0,.6)' : 'none' }}>{w} </span>;
        })}
      </div>
    </div>
  );
};

// Nhạc nền nhỏ đi khi có lời đọc
const Music = () => (
  <Audio src={staticFile('music.mp3')} volume={(f) => {
    const talk = TIMELINE.some((t) => f > t.voStart - 8 && f < t.voStart + t.voLen + 8);
    const base = talk ? 0.2 : 0.5;
    return base * interpolate(f, [0, 45, TOTAL - 75, TOTAL], [0, 1, 1, 0], clamp);
  }} />
);

export const PromoVideo = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    <TransitionSeries>
      {PLAN.flatMap(([name, pres, tr], i) => {
        const S = SCENES[name];
        const out = [];
        if (i > 0 && pres) out.push(<TransitionSeries.Transition key={`t${i}`} presentation={pres} timing={name === 'xmas' ? springTiming({ config: { damping: 200 }, durationInFrames: tr }) : linearTiming({ durationInFrames: tr, easing: Easing.inOut(Easing.cubic) })} />);
        if (name === 'unlock') out.push(<TransitionSeries.Overlay key="leak" durationInFrames={30}><LeakOverlay /></TransitionSeries.Overlay>);
        out.push(<TransitionSeries.Sequence key={name} name={name} durationInFrames={fr(name)}><S /></TransitionSeries.Sequence>);
        return out;
      })}
    </TransitionSeries>
    {TIMELINE.map((t) => (
      <Sequence key={t.name} name={`Lời: ${t.name}`} from={t.voStart} durationInFrames={t.voLen + 14}>
        <Audio src={staticFile(`vo/${t.name}.wav`)} volume={1} />
        <Caption text={DATA.vo[t.name].vi} len={t.voLen} />
      </Sequence>
    ))}
    <Music />
  </AbsoluteFill>
);
