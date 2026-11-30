// Mẫu thử Remotion: chữ "Tiệm Hoa Giấc Mơ" hiện dần (2 giây)
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from 'remotion';
const Chu = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: '#2b1d3d', justifyContent: 'center', alignItems: 'center' }}>
    <h1 style={{ color: '#fff', fontSize: 90, fontFamily: 'Inter', opacity: interpolate(f, [0, 30], [0, 1]), transform: `scale(${interpolate(f, [0, 60], [0.9, 1])})` }}>🌷 Tiệm Hoa Giấc Mơ</h1>
  </AbsoluteFill>;
};
registerRoot(() => <Composition id="Thu" component={Chu} durationInFrames={60} fps={30} width={1280} height={720} />);
