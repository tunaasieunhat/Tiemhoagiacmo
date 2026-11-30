// Chuẩn bị tư liệu cho video: font, cảnh quay (khung hình → mp4), lời đọc, nhạc → thư mục PUBLIC; ghi src/data.json
// Chạy: node prep.mjs <thư mục quay (có frames/ + shots.json)> <thư mục lời đọc (lines.json + *.wav)> <PUBLIC>
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const [REC, VO, PUB] = process.argv.slice(2);
const NM = path.resolve(import.meta.dirname, '../node_modules/@fontsource');
const sh = (...a) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a]);
for (const d of ['fonts', 'clips', 'vo']) fs.mkdirSync(path.join(PUB, d), { recursive: true });
// font: lấy unicode-range từ file css của fontsource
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
// cảnh quay
const shots = JSON.parse(fs.readFileSync(path.join(REC, 'shots.json'), 'utf8'));
for (const s of shots) {
  const out = path.join(PUB, 'clips', s.name + '.mp4');
  if (!fs.existsSync(out)) sh('-framerate', '30', '-i', path.join(REC, 'frames', `${s.name}_%05d.jpg`), '-vf', 'scale=1920:1080,format=yuv420p', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-g', '15', out);
  s.frames = fs.readdirSync(path.join(REC, 'frames')).filter((f) => f.startsWith(s.name + '_')).length;
}
// lời đọc: lọc nhẹ cho ấm + rõ, đo độ dài
const lines = JSON.parse(fs.readFileSync(path.join(VO, 'lines.json'), 'utf8'));
const vo = {};
for (const [k, en, vi] of lines) {
  const out = path.join(PUB, 'vo', k + '.wav');
  sh('-i', path.join(VO, k + '.wav'), '-af', 'aresample=48000,highpass=f=90,equalizer=f=3000:t=q:w=1:g=3,acompressor=threshold=-20dB:ratio=3,aecho=0.8:0.5:45:0.1,loudnorm=I=-16:TP=-1.5', out);
  const dur = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]).toString();
  vo[k] = { en, vi, dur };
}
fs.copyFileSync('/home/user/Tiemhoagiacmo/public/audio/under-the-moonlit-petals.mp3', path.join(PUB, 'music.mp3'));
fs.writeFileSync(path.join(import.meta.dirname, 'src', 'data.json'), JSON.stringify({ fonts, shots, vo }, null, 1));
console.log('xong', fonts.length, 'font,', shots.length, 'cảnh');
