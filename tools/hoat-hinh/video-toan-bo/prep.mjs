// Chuẩn bị tư liệu video dọc toàn bộ trò chơi: font, cảnh quay (khung hình → mp4), lời đọc, nhạc → PUBLIC; ghi src/data.json
// Chạy: node prep.mjs <thư mục quay (frames/ + shots_P.json + shots_L.json + lines.json + *.wav)> <PUBLIC>
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const [REC, PUB] = process.argv.slice(2);
const NM = path.resolve(import.meta.dirname, '../node_modules/@fontsource');
const sh = (...a) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a]);
for (const d of ['fonts', 'clips', 'vo']) fs.mkdirSync(path.join(PUB, d), { recursive: true });
const fonts = [];
for (const [pkg, fam, ws] of [['baloo-2', 'Baloo', [700, 800]], ['be-vietnam-pro', 'BeVN', [500, 700]]]) {
  for (const w of ws) {
    const css = fs.readFileSync(path.join(NM, pkg, `${w}.css`), 'utf8');
    for (const m of css.matchAll(/\/\* [\w-]+-(latin|latin-ext|vietnamese)-\d+-normal \*\/[\s\S]*?url\(\.\/files\/([^)]+\.woff2)\)[\s\S]*?unicode-range: ([^;]+);/g)) {
      fs.copyFileSync(path.join(NM, pkg, 'files', m[2]), path.join(PUB, 'fonts', m[2]));
      fonts.push({ family: fam, weight: String(w), url: 'fonts/' + m[2], unicodeRange: m[3] });
    }
  }
}
const shots = [];
for (const k of ['P', 'L']) {
  const f = path.join(REC, `shots_${k}.json`); if (!fs.existsSync(f)) continue;
  for (const s of JSON.parse(fs.readFileSync(f, 'utf8'))) {
    const out = path.join(PUB, 'clips', s.name + '.mp4');
    const size = k === 'P' ? '1080:1920' : '1920:1080';
    if (!fs.existsSync(out)) sh('-framerate', '30', '-i', path.join(REC, 'frames', `${s.name}_%05d.jpg`), '-vf', `scale=${size},format=yuv420p`, '-c:v', 'libx264', '-crf', '15', '-preset', 'fast', '-g', '15', out);
    s.frames = fs.readdirSync(path.join(REC, 'frames')).filter((x) => x.startsWith(s.name + '_')).length;
    shots.push(s);
  }
}
const vo = {};
for (const [k, en, vi] of JSON.parse(fs.readFileSync(path.join(REC, 'lines.json'), 'utf8'))) {
  const out = path.join(PUB, 'vo', k + '.wav');
  sh('-i', path.join(REC, k + '.wav'), '-af', 'aresample=48000,highpass=f=90,equalizer=f=3000:t=q:w=1:g=3,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-16:TP=-1.5', out);
  vo[k] = { en, vi, dur: +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]).toString() };
}
fs.copyFileSync('/home/user/Tiemhoagiacmo/public/audio/petals-at-first-light.mp3', path.join(PUB, 'music.mp3'));
fs.writeFileSync(path.join(import.meta.dirname, 'src', 'data.json'), JSON.stringify({ fonts, shots, vo }, null, 1));
console.log('xong', fonts.length, 'font,', shots.length, 'cảnh');
