// Điểm vào Remotion: nạp font rồi đăng ký video dọc
import React from 'react';
import { registerRoot, Composition, staticFile } from 'remotion';
import { loadFont } from '@remotion/fonts';
import DATA from './data.json';
import { FullTour, TOTAL, FPS } from './Video.jsx';
for (const f of DATA.fonts) loadFont({ family: f.family, weight: f.weight, url: staticFile(f.url), unicodeRange: f.unicodeRange });
registerRoot(() => <Composition id="ToanBoTroChoi" component={FullTour} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />);
