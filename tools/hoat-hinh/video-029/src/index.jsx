// Điểm vào Remotion: nạp font (Baloo 2 + Be Vietnam Pro, có dấu tiếng Việt) rồi đăng ký video
import React from 'react';
import { registerRoot, Composition, staticFile } from 'remotion';
import { loadFont } from '@remotion/fonts';
import DATA from './data.json';
import { PromoVideo, TOTAL, FPS } from './Video.jsx';

for (const f of DATA.fonts) loadFont({ family: f.family, weight: f.weight, url: staticFile(f.url), unicodeRange: f.unicodeRange });

registerRoot(() => (
  <Composition id="GioiThieu029" component={PromoVideo} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
));
