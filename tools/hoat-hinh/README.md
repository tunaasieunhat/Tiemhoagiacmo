# Bộ công cụ hoạt hình / video (không thuộc game)

Thư mục riêng, game KHÔNG import gì ở đây. Cài: `cd tools/hoat-hinh && npm install` (~670 MB, không commit node_modules).

| Nhóm | Thư viện |
|---|---|
| Video | Remotion (`remotion`, `@remotion/cli`, `@remotion/renderer`), Motion Canvas, FFmpeg (có sẵn trong máy) |
| Hoạt hình | GSAP, Anime.js, Motion, Rive (`@rive-app/canvas`), dotLottie |
| 3D | three, React Three Fiber, Drei, Rapier, Postprocessing |
| Thiết kế | SVGO, Satori |
| Âm thanh / xuất | Howler.js, Mediabunny |

Thử Remotion: `npx remotion render mau/index.jsx Thu out.mp4 --browser-executable=/opt/pw-browsers/chromium-*/chrome-linux64/chrome`
(máy của Claude không tải được Chrome riêng của Remotion ⇒ dùng Chromium có sẵn).

Lưu ý bản quyền: Remotion miễn phí cho cá nhân / nhóm ≤ 3 người; công ty lớn hơn phải mua giấy phép.
Skill Remotion, GSAP, Motion: tải bằng `bash tools/cai-skill.sh`.
