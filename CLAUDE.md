# CLAUDE.md — Tiệm Hoa Giấc Mơ

Game 3D chibi **online** về nông trại trồng hoa & tiệm bán hoa, chạy trên trình duyệt (điện thoại + máy tính),
sau này đóng gói Android. Three.js + JavaScript (Vite), backend Supabase.

## Người dùng & cách làm việc (quan trọng)

- Chủ dự án **không biết lập trình**. Luôn trả lời **bằng tiếng Việt**, ngắn gọn, hướng dẫn từng bước khi họ cần thao tác.
- Làm **theo giai đoạn (GĐ)**. Xong mỗi giai đoạn: **DỪNG**, tóm tắt, hướng dẫn chạy thử, **đợi đồng ý** mới làm tiếp.
- Giao diện, thông báo lỗi, chú thích code và commit message đều **tiếng Việt**.
- Số liệu cân bằng luôn để trong `data/*.js` (có chú thích tiếng Việt) để người dùng tự chỉnh.
- Không tự ý tạo Pull Request. Phát triển trên nhánh được giao (hiện tại: `ccr-845954e0-2hh7a1`).

## Tiến độ

- ✅ GĐ1–15 xong (xem `README.md`). 0.16.0 (04/11/2026): cân bằng lại theo góp ý "quá dễ" — XP mỗi việc giảm, giá Chợ tăng,
  Vận May hiếm hơn (vàng 3%, bảo hiểm 50), xỏ kim dễ hơn. **Giữ nguyên `LEVEL_XP`** vì SQL `level_from_xp` (migration GĐ8) dùng
  cùng bảng — muốn đổi phải thêm migration mới. Mô phỏng tiến độ: chạy thử với số liệu `data/*` (cấp 10 ≈ 3 giờ chơi chăm).
  ✅ GĐ16 (0.17.0) chăm sóc có kỹ năng. ✅ GĐ18 (0.18.0) mục tiêu dài hạn. ✅ GĐ17 (0.19.0) mini game hay hơn.
  ✅ GĐ20A (0.20.0) cốt truyện chính chương 1–2 + hội thoại kiểu phim + treo hoa. ✅ GĐ20B (0.21.0) chương 3–7, Nụ Mộng,
  3 kết thúc — cốt truyện chính đã trọn bộ. ✅ GĐ21 (0.22.0) đảo Mũi Én + truyện "Cơn mưa đi lạc". ✅ GĐ22 (0.23.0) Cồn Lặng + truyện "Người giữ sương" + câu cá. ✅ GĐ23 (0.24.0) Đảo Ngàn Hương + truyện "Hương để nhớ" + Tiệm Hương Nhài chế biến.
  ✅ GĐ24 (0.25.0) đảo chính mới 6 khu + rừng theo mùa + nhà người chơi + thời tiết chi tiết. Khu vui chơi: để phát triển sau.
  ✅ GĐ25 (0.26.0) "Tiệm Hoa Của Quần Đảo": Sổ quản lý (kế hoạch hôm nay, lịch tuần, tiệc, chi nhánh, nhân viên thông minh) + truyện "Người mua đảo".
  ✅ GĐ26 (0.27.0) "Lễ Hội Đảo Mây": Khu Vui Chơi + quầy ăn vặt, tủ đồ, thú cưng & trứng, Sổ thưởng mùa + điểm danh. Chưa làm: chơi cùng nhau trực tiếp (Realtime).
  Lồng tiếng: đã đề xuất miễn phí (Piper tạo sẵn trên GitHub Actions + "Phòng thu" tự thu), đang chờ người dùng chọn.
  ✅ 0.28.0 (28/11/2026) phát hành chính thức: gộp các bản thử 0.28–0.32 (câu cá mới, 8 lô đất, may đồ, đồ họa chi tiết, khách tâm sự,
  dòng giống/đất pH/cây lâu năm, giá chợ/tin đồn/chuỗi cung ứng, đời sống làng/quyết định/học trò) + video giới thiệu trong game.
  ✅ 0.29.0 (30/11/2026) phát hành chính thức: gộp bản thử 0.29.1–0.29.8 (lịch 365 ngày, khung cốt truyện, Làng đảo riêng + Cầu Mây, mở tính năng theo cấp,
  Giáng Sinh/Halloween theo ngày thật, Vận May ×10, tóm tắt khi bỏ qua truyện, bản đồ, sân nhà, sinh vật động) + video giới thiệu dựng bằng Remotion
  (`tools/hoat-hinh/video-029`, `public/promo/cap-nhat-0.29.mp4`). **Bản thử tiếp theo phải đánh số > 0.29.8** (APK beta đã ở 0.29.8) ⇒ dùng 0.30.x.
  🧪 Bản thử **0.30.0** (12/12/2026, chỉ ở Artifact + nhánh `thu-nghiem`): chống nóng máy — chờ người dùng chốt.
  Việc tiếp theo: hỏi người dùng.
  Đề xuất đã nêu: GĐ19 nuôi ong (một phần đã có ở GĐ23), điểm danh + sổ thưởng mùa, tùy biến nhân vật, hội làng (đánh số GĐ mới khi làm).
- Đưa lên mạng: Netlify (`netlify.toml`, `docs/HUONG_DAN_DUA_LEN_MANG.md`) — trang thật: https://tiem-hoa-giac-mo.netlify.app
  (Netlify đang deploy nhánh `ccr-845954e0-2hh7a1`; `main` chỉ có commit đầu tiên). APK: Capacitor + GitHub Actions
  (`.github/workflows/android.yml`, `android-keystore.yml`, `docs/HUONG_DAN_APK.md`); thư mục `android/` KHÔNG commit,
  được tạo trong CI bằng `npx cap add android` + `scripts/android-setup.mjs`. Làm giống repo Ôn Luyện Nha Khoa: 1 secret
  `ANDROID_KEYSTORE_B64` (PKCS12, mật khẩu cố định `tiemhoagiacmo`, alias `tiemhoa`); build đã ký thì tự đăng Releases
  (tag `apk-<version>-<run>`, ghi chú từ `data/changelog.js`), link tải cố định
  `releases/latest/download/TiemHoaGiacMo.apk`. Repo GitHub là **công khai**.
- Supabase đã cài (03/11/2026): project `nhwqubttbkpcuckrduij` (vùng Frankfurt), khóa publishable trong `data/online.js`,
  đã chạy 3 file SQL. `enableGoogle: false` cho tới khi người dùng bật Google. Máy chủ Supabase thật KHÔNG truy cập được
  từ môi trường của Claude (proxy chặn) ⇒ người dùng tự thử. Hướng dẫn cài: `docs/HUONG_DAN_SUPABASE.md`.

- **Công cụ video/hoạt hình** (30/11/2026): `tools/hoat-hinh/` (package riêng, game không dùng — Remotion, GSAP, Anime.js, Motion, Rive, dotLottie,
  Motion Canvas, R3F/Drei/Rapier/Postprocessing, SVGO, Satori, Howler, Mediabunny; xem README ở đó). Skill Remotion/GSAP/Motion: phiên mới chạy
  `bash tools/cai-skill.sh` (tải vào `.claude/skills`, không commit mã skill). Lồng tiếng Anh: Kokoro `af_heart` (giống repo Phim-hoat-hinh; `pip install kokoro-onnx soundfile`, model `kokoro-v1.0.onnx` + `voices-v1.0.bin` tải từ GitHub release thewh1teagle/kokoro-onnx model-files-v1.0). Edge TTS bị mạng chặn ở máy Claude.

## Lệnh

```bash
npm install
npm run dev               # máy chủ phát triển (--host để thử trên điện thoại cùng Wi-Fi)
npm run build             # build ra dist/
npm run build:functions   # đóng gói Edge Function thành 1 file supabase/functions/<tên>/index.ts
npx vite preview --port 4173   # chạy bản build (có service worker, version.json) để thử offline / thông báo cập nhật
```

Chưa có bộ test tự động trong repo (xem mục Kiểm thử).

## Cấu trúc

```
data/            Số liệu cân bằng (flowers, variants, shop, wrapping, customers, regulars, market, levels,
                 seasons, quests, automation, decor, contest, config, online, badwords)
src/main.js      Khởi động: đăng nhập → chọn save (máy/cloud) → tạo Game + Hud
src/game.js      Bộ điều khiển trung tâm: nối save ↔ systems ↔ render ↔ UI (qua Emitter)
src/systems/     LOGIC THUẦN, không import three/DOM → dùng lại được trên máy chủ
src/save/        schema.js (SAVE_VERSION + MIGRATIONS), saveManager.js, localStore.js (IndexedDB)
src/online/      supabase.js, auth.js, cloudSync.js, social*.js, ranking.js, showcase.js, errors.js
src/render/      Three.js: stage (camera trực giao isometric), world, farmView, customers, player, decorView...
src/models/      Mô hình chibi dựng từ khối hình (không dùng asset ngoài)
src/ui/          HUD + các bảng (shop, market, lab, notebook, friends, quests, rank, auth)
supabase/migrations/   SQL (chạy theo thứ tự tên file trong Supabase SQL Editor)
supabase/functions-src/ Nguồn Edge Function → build ra supabase/functions/ (KHÔNG sửa tay file build)
docs/            KIEN_TRUC.md (kiến trúc + bảng dữ liệu), HUONG_DAN_SUPABASE.md
```

## Quy ước cần giữ

- **Phát hành bản mới**: tăng `version` trong `package.json` + thêm ghi chú vào `data/changelog.js`. Build sinh
  `dist/version.json` (game hỏi định kỳ để báo "Có bản cập nhật") và `dist/sw.js` từ `src/sw-template.js`
  (chơi offline). Trong code dùng `GAME_VERSION`/`BUILD_ID` từ `src/version.js`, không ghi cứng số phiên bản.
- Máy chạy bản game cũ không được ghi đè save của bản mới: `push_save` trả `outdated`, CloudSync dừng đồng bộ
  và hiện banner yêu cầu cập nhật.
- **Trang trí tự do** (GĐ10): `save.decor = { owned, placed: [{u,id,x,z,r(độ)}], nextUid }`; logic thuần ở `src/systems/decor.js`
  (`checkPlace` theo vùng cấm `world.decorMap` = vòng tròn/hình chữ nhật/đường đi lấy từ `src/render/world.js`, lưới 0,5).
  Chế độ 🎨: `game.decorEdit` (món đang dời) + `decorView.showGhost`; kéo món nhờ `onDragStart/onDrag` của CameraControls.
  Ảnh chụp cho bạn bè: `snapshot.deco = [[id,x,z,r]]`, đọc bằng `placedFromSnapshot` (làm sạch, đọc được cả kiểu cũ
  `snapshot.decor`). Đồ sự kiện có `event` (vd 'pumpkin' chỉ bán Mùa Thu, `DECOR_EVENTS`). Mô hình ở `src/models/decor.js`;
  hiệu ứng động qua `userData` (spin, bob, float, orbit, dangle, flicker, bubbles) chạy trong `decorView.update`.
- **Làng Hoa** (GĐ11): số liệu `data/village.js` (nhà, dân làng mới Cô Mai & Ông Ba, lịch `SCHEDULES` theo giờ game,
  chỗ `SPOTS`, đường `NODES/EDGES`, câu chào `LINES`). 4 khách quen cũng sống ở làng (ẩn khi đang đứng ở tiệm;
  Bà Tư xong truyện thì lên thành phố, Tết về). Logic thuần `src/systems/village.js` (desiredState, routeTo Dijkstra,
  houseStatus); dựng bản đồ `src/render/village.js` (gọi trong buildWorld; cây cũ giữ nguyên thứ tự ngẫu nhiên, chỉ bỏ cây
  nằm trên đất/đường làng); mô hình `src/models/village.js`; dân làng `src/render/villagers.js` (cửa sổ từng nhà là
  vật liệu riêng, sáng theo `glow.window` khi có người thức). Đảo = nhiều vòng tròn: `decorMap.islands`,
  `controls.regions`. Không đổi cấu trúc save (vị trí dân làng tính từ giờ game).
- **Kết thân** (GĐ12): nội dung ở `data/stories.js` (`FRIEND` số liệu, `BONDS[id]`: birthday, gifts love/like/dislike/hate theo
  'loài' | 'loài:màu' | 'tone:x' | 'meaning:x', giftLines, rewards theo mốc tim, talks, events nhiều cảnh với lựa chọn
  `{t, fp, r, set, next}`, điều kiện `if: 'a|b&!c'`, chữ có điều kiện `{dấu?A|B}`). Save `save.village = { rel: {id: {fp,
  talkDay, giftDay, done, known, claimed, evStep}}, flags }` (SAVE_VERSION 9). Logic thuần `src/systems/relations.js`;
  sự kiện kể dở lưu `evStep` để kể tiếp (không chọn lại cảnh đầu để cày điểm). Game: `startTalk/talkChoose/giftTo/afterBond`
  (XP thưởng qua `gainXp`); HUD: `openVillager/renderTalk/openGift/showBondRewards`; Sổ tay tab `village`.
  GĐ13 (mua đất) dùng `relations.heartsOf(save, id)`.
- **Nhờ việc & mini game** (0.12.1): `data/minigames.js` (FAVOR_RULES thưởng theo 0–3⭐, FAVORS từng người, MINIGAMES độ khó,
  RHYMES câu lục bát). Logic `src/systems/favors.js` (todaysFavor cố định theo ngày bằng hash, lần đầu gặp chắc chắn có;
  finishFavor ghi `rel.favorDay`, `rel.favors[id].best`). UI `src/ui/minigames.js`: `runMiniGame(kind, opts)` → {stars, quit},
  7 game DOM/CSS (needle, hammer, fishing, pour, math, rhyme, memory), bỏ cuộc = 0⭐. Dân làng có việc nhờ hiện 🙏 trên đầu.
  Thử mini game: trang thử import `runMiniGame` + "người chơi tự động" đọc DOM (vd vị trí kim `translateX`).
  (GĐ17) Mức khó 0/1/2 = `favors.difficultyOf` theo tim (`DIFFICULTY.heartsFor`), số liệu từng mức ở `MG_LEVELS` (gán thẳng giá
  trị, `favors.scaledConfig`), thưởng × `FAVOR_RULES.diffMult`. `runMiniGame(kind, { level, record, practice })` trả thêm `combo`;
  `api.good(ev)` tính combo + pháo hoa, `api.bad(msg)` rung; kỷ lục `save.mg[kind]` qua `favors.recordMiniGame` (fillDefaults tự
  bổ sung, không tăng SAVE_VERSION). Game mới: `arrange` (cắm hoa theo mẫu), `butterfly` (bắt bướm). Sổ tay thẻ `games` chơi lại.
- **Mua đất của dân làng** (GĐ13): `data/land.js` (LAND_RULES, MOODS, PARCELS: owner, x/z tâm lô, price, minHearts, level,
  lời thoại). Lô có vị trí riêng: lô Chợ `plot.slot` (0–3 → PLOT_SLOTS), lô dân làng `plot.parcel` → dùng
  `plotPosition(plot, idx)` (world.js) / `game.plotPos(pi)`, KHÔNG dùng `PLOT_SLOTS[pi]`. `market.ownedSlots/nextPlot` tính theo slot.
  Logic `src/systems/land.js` (quote cố định theo ngày bằng hash, bargain 1 lần/ngày lưu `save.land.deals`, buyParcel).
  Bản đồ: biển + dây quanh mảnh đất `world.parcels[id]` (pick 'parcel'), vùng cấm đặt đồ; cây cũ trên mảnh đất bị bỏ khi dựng.
  Mua xong trả đồ trang trí trong mảnh đất về kho. Ảnh chụp bạn bè: plots có `sl`/`pc` (tối đa 8 lô).
- **Hoa/bệnh/thời tiết GĐ14**: thêm loài = `data/flowers.js` (+`greenhouseOnly`, `tall`) + `data/variants.js` + mô hình
  `src/models/flowers.js` (bảng `h`, hàm build riêng) + `PLANT_TOP` (farmView) + `flowerSVG` (`src/ui/bouquetPreview.js`).
  `farming.plant(..., { plot })` chặn hoa chỉ trồng nhà kính. Bệnh/thời tiết hoàn toàn theo trường số liệu trong `data/seasons.js`
  (`hour`, `onlyWeather`, `coverSafe`, `growMult`, `healthLoss`, `qPenalty`, `fertCures`, `waters`, `waterMult`, `tallOnly`,
  `blowsCover`, `spawnMult`, `bonusStarChance`, `giftHour`) — logic ở `src/systems/weather.js` / `farming.js`, không ghi cứng tên.
  Hiệu ứng `src/render/weatherFx.js` (viết lại 0.25.2 — người dùng chê "như lớp phủ"): **mọi thứ ở tọa độ thật của thế giới**, không bám
  theo màn hình: mây 3D (`clouds`, mờ khi trôi qua giữa màn hình / khi phóng to), mưa-tuyết-đá sinh dưới mây (`cloudPoint`) và rơi tới
  `groundY` (đất 0,05 · biển -1,25 qua `attach({shapes})`) rồi bắn bọt / nằm lại; cánh hoa-lá rụng từ ngọn cây rừng (`attach({trees})`);
  sương = `scene.fog` (chiều sâu); cầu vồng là cung đứng trên đảo; sao băng bay trên trời đảo. Points dùng `sizeAttenuation: false`.
  Thử hình ảnh thời tiết: quay video bằng cách chặn `requestAnimationFrame` rồi tự gọi `game.update(1/20)` + render + chụp từng khung.
- **Vận May** (GĐ15): số liệu `data/luck.js` (PACKS odds/pity/cost/coins, REWARDS theo bậc common→legend, TICKET_SOURCES,
  DUP_SHARDS, SHARD_SHOP). Logic thuần `src/systems/luck.js` (openPack, rollTier có bảo hiểm, generateReward thử loại khác
  nếu hết đồ, oddsTable cho bảng tỉ lệ công khai, exchangeShards, claimDaily theo ngày thật giờ VN). Save `save.luck`
  (SAVE_VERSION 11). Chỉ dùng vé/tiền TRONG game — không bán bằng tiền thật. UI `src/ui/luckPanel.js` (nút 🍀, `data-lk`).
  Cây Vận May = loài có `luck: true` (+ `fx`) trong `data/flowers.js`, màu rarity `legend`; KHÔNG bán ở Chợ, khách không hỏi
  (dùng `NORMAL_FLOWER_IDS`), không lai tạo. Mô hình + hiệu ứng `src/models/luckFlowers.js` (`root.userData.fx`, chạy trong
  `farmView.update`, `farmView.night`; vật liệu riêng ⇒ `disposeLuckFx` khi bỏ cây). Đồ trang trí `luck: true` (mỗi món 1 cái).
  Edge Function có thể tự deploy qua `.github/workflows/supabase-functions.yml` khi người dùng thêm secret `SUPABASE_ACCESS_TOKEN`.
- **Chăm sóc có kỹ năng** (GĐ16): số liệu `data/care.js` (FRESH, BUGS, SOIL, HARVEST_FUN) + `data/orders.js`. Ô đất thêm
  `readyFor` (phút đã nở, offline héo chậm), `soil` 0–100, `last`/`streak`/`rotation` (luân canh) — SAVE_VERSION 12. Reset ô
  phải qua `resetCrop` trong `farming.js` để GIỮ độ màu đất. `freshnessOf`, `expectedQuality`, `soilGrowMult` ở `farming.js`.
  Sâu chỉ sống trong bộ nhớ (`game.bugs`, `bugTick` khi online, `BugView` ở `src/render/bugs.js`, pick `bug` ưu tiên trong
  `pickRoots`). Đơn hàng `src/systems/orders.js` (`save.orders`; offline thì dời hạn), UI thẻ "📦 Đơn hàng" trong bảng Nhiệm vụ.
  Combo thu hoạch + hạt đột biến: `game.harvestFun`. Biểu tượng ô `golden` / `stale` ở `src/render/icons.js`.
- **Mục tiêu dài hạn** (GĐ18): số liệu `data/achievements.js` (14 thành tựu × 3 bậc, `stat` đếm trong `goals.statValue`),
  `data/events.js` (chủ đề xoay theo tuần thật `contest.roundOf`, điểm, 5 mốc, mốc cuối tặng đồ `weekly: true`),
  `data/shopTiers.js` (4 quy mô tiệm + VIP). Logic thuần `src/systems/goals.js`; save `ach`/`event`/`shopLevel` (SAVE_VERSION 13).
  Áp quy mô tiệm & VIP trong `shop.spawnCustomer`/`shopTick` (`shopTierOf`). Game: `eventPts(kind)` gọi ở thu hoạch, bán,
  bắt sâu, giao đơn, nhờ việc; `checkGoals` mỗi 3 giây; `applyShopLevel` gắn `shopUpgrades(level)` (environment.js) vào
  `world.shop`. UI: thẻ Sự kiện/Thành tựu trong `questsPanel.js`, thẻ quy mô ở `marketPanel.upgrades`. Ảnh chụp bạn bè có `ti`, `md`.
- **Cốt truyện chính** (GĐ20A): kịch bản ở `data/story.js` viết dạng mảng dòng (`['nar', …]`, `['ong_ba', 'sad', …]`,
  `['choice', [{ t, go, set, fp, remember }]]`, `label/go/if`, `title`, `cam`, `meet`, `place/walk/hide`, `emote`, `fx` sepia|dark,
  `cg` letter|sign|page|fade) + `CAST` (tên, giọng bíp, hình), `CHAPTERS` (need, steps → triggers `via` auto|villager|spot|mo),
  `STORY_LINES` (câu chào đổi theo tiến độ), `MO_LINES`. Logic thuần `src/systems/story.js` (`current`, `triggers`, `finishScene`,
  `applyChoice`, `overview`; điều kiện xét cả dấu lẫn mã cảnh đã xem). Save `save.story = { seen, flags, done, cur }`
  (SAVE_VERSION 14; `cur = { id, i, picks }` để kể tiếp chỗ dở — tua nhanh lại các lệnh dựng cảnh, không cộng điểm lần 2).
  UI `src/ui/cinema.js` (`#cine` z-index 35, `portraitSVG(look, mood)`, Bỏ qua bấm 2 lần / Tự chạy / Nhật ký); 3D:
  `src/render/director.js` (begin/end lưu & trả camera + vị trí người chơi, `meet`, `flashback` ẩn khách/dân làng) và
  `src/render/storyView.js` (điểm sáng pick `story`, bé Mơ pick `mo`, diễn viên tạm, bong bóng cảm xúc). Dân làng đang diễn có
  `v.stage` (VillagerView bỏ qua lịch), xong cảnh đặt `v.snap`. `game.cine` = đang chiếu ⇒ **thời gian game tạm dừng**, HUD ẩn
  (`#hud.cine`), camera khóa phím. `game.playScene(id, { replay })`, `refreshStory()` mỗi 0,25 giây, cảnh `auto` do
  `hud.maybeAutoStory` gọi (đợi `STORY_RULES.autoDelay`, không có bảng mở). Mơ chỉ hiện ban đêm (`time.isNight`).
  Bài thử cũ muốn bỏ qua cảnh mở đầu: đặt `save.story.seen.c1_letter = 1` trước, hoặc bấm ⏭ 2 lần.
- **Nụ Mộng & kết truyện** (GĐ20B): `BUDS` trong `data/story.js` (owner, flower, `when: { weather, night, season, water }`, hint,
  bloom, give). `save.story.buds[id] = { st: bud|bloom|kept|given, day, wait, streak, lastWater }`, `save.story.queue` = cảnh chờ tự
  chiếu (`bloom_<nụ>` dựng tự động trong `story.sceneOf`). `game.budTick` (0,25 giây) cho nở khi đúng thời tiết (không nở ngay hôm
  nhận); sang ngày mới `story.omen` đếm ngày chờ, quá `STORY_RULES.omenDays` thì **ép thời tiết ngày mai** (sửa thẳng
  `save.weather.tomorrow`) + Mơ báo. Trao = cảnh `give_*` có lệnh `['give', id]` (đặt dấu `gave_<id>`, đủ 5 ⇒ `all_given`); giữ =
  `game.budKeep` (+`budBeauty` qua `story.extraBeauty`, cộng trong `goals.statValue('beauty')`). Bước không có cảnh dùng
  `count: { buds: 'decided', n }` + `story.checkProgress(save, before)`. Điều kiện chương thêm `blooms`. Lựa chọn có `if` (kết ẩn).
  Kết thúc = dấu `end_wake|end_dream|end_all` + `done.c7` (`story.ending`); sau `wake` Mơ không hiện nữa (`moKnown`).
  3D: `src/render/dreamWorld.js` (Đồi Mộng tại `STORY_RULES.hill`, cầu gãy/lành theo dấu `bridge`, kệ nụ pick `buds` gắn vào
  `world.shop`, hoa đã trao đặt trước nhà chủ, thuyền ông Ba, đèn Mơ, bà Diệp pick `diep`) — vẽ lại bằng `game.syncStoryWorld()`.
  Điểm sáng có `cost` (góp tiền sửa cầu) đi qua `game.playTrigger`; `night: true` chỉ hiện ban đêm. `['place', id, x, z, face]`.
  Bà Tư không còn rời đảo (`LEAVES_AFTER_STORY.ba_tu.holdByStory`). UI: `hud.openBuds` (`data-bd`), thành tựu `story` (stat `chapters`).
- **Mũi Én** (GĐ21): số liệu `data/muien.js` (`EN` tọa độ đảo tại x≈62, `EN_RULES`, `EN_PLOTS` 3 lô bậc thang, `isEnPlot`).
  Lô Mũi Én là plot có `parcel: 'en1'…` (không nằm trong `PARCELS`; `plotPosition` tra cả hai; không vào ảnh chụp bạn bè).
  Hoa `salt: true` (sealavender, saltdaisy, beachglory — dùng lại mô hình qua `model`, `flowerSVG` cũng theo `model`): chỉ trồng ở
  lô Mũi Én và ngược lại (`farming.plant` với `opts.plot`), khách chỉ hỏi khi đã có lô (`game.unlockedFlowers`), đơn lớn không hỏi,
  Chợ bán hạt sau cảnh `e1_sao`. `weather.plotEnv` × `fogWater`. Dân đảo (ong_hai, trieu, ba_sao) là dân làng thường: khai trong
  `data/village.js` (HOUSES/SPOTS/SCHEDULES/NODES riêng của đảo), `BONDS`, `FAVORS`; Sổ tay ẩn họ tới khi xem `e1_boat`.
  **Mạch truyện**: chương có `arc` ('main' | 'en', `ARCS` trong `data/story.js`); `story.current(save, arc)`, `currentAll`,
  `overview(save, arc)`, `checkProgress(save, currentAll trước đó)`. `need` thêm `after: 'c5'` và `cloud`. `save.story.cloud` =
  điểm Mây về (`game.gainCloud` khi thu hoạch ở lô Mũi Én). Lệnh kịch bản mới: `['plot', 'en1']`, `['seed', vkey, n]`.
  Dấu: `boat_ready` (mở vùng camera đảo + nút ⛵ + thuyền ở cầu tàu pick `sail`), `en_truth|en_silent`, `en_sapling`, `en_rain`,
  `en_off|en_on` (đèn hải đăng). 3D `src/render/muien.js` (`game.muien.sync` trong `syncStoryWorld`). `game.sail()` chỉ là lia camera
  (`game.atEn` = camera x > 40); nhân vật ở xa ô đất > 22 thì "có mặt" ngay cạnh lô (không lội biển).
  Sửa `flowers.js`/`variants.js` ở GĐ này ⇒ đã chạy `npm run build:functions` (người dùng cần dán lại Edge Function nếu chưa bật tự deploy).
- **Bản 0.28 — phần đất/đồ họa** (từng là bản thử 0.29): `PLOT_SLOTS` 8 vị trí (4 lô mới ở Ruộng Ven Rừng `FIELD2` trong world.js, `buildField2` dùng rng riêng), `PLOT_UNLOCKS` slot 4–7,
  ảnh chụp bạn bè nhận `sl` < 8 và tối đa 12 lô. Mini game `sew` (`src/ui/sewGame.js`, kéo kim theo đường may, `window.__sew` cho bot — bot phải phát
  PointerEvent TRONG trang) thay `needle` trong việc nhờ của Bà Tư (`FAVORS.ba_tu` id `sew`). Nhân vật: `buildCharacter` thêm chi tiết + `compact()` gộp khối
  cùng màu trong từng bộ phận chuyển động (đầu/tay/chân/thân; `hand` giữ riêng). Đồ trang trí: `DETAILS[id]` thêm chi tiết + `mergeStill` gộp phần đứng yên
  (bỏ qua các nút trong userData spin/bob/...). `mergeStatic` gộp theo ô lưới `MERGE_CELL` (để bỏ qua phần ngoài màn hình) và bỏ `uv` khi vật liệu không có ảnh;
  gộp lỗi thì giữ nguyên khối cũ. Địa hình `data/terrain.js` + `src/render/terrain.js` (`TerrainView`: cliff/stack/arch/basalt, `world.terrain.update`).
  Hiệu năng: `GRAPHICS.dynamicRes` (độ nét tự co giãn trong vòng vẽ ở main.js, `stage.nudgeResolution`), `shadowEvery` (shadowMap.autoUpdate = false),
  mức `low` 60 khung + mức `battery` 30 khung, màn hình 120 Hz cũng giới hạn 60. Chạm: `QUICK_TAP_*`, kéo không hụt 12px đầu, trôi khi vuốt (`controls.vel`);
  `PLAYER.walkSpeed/runFar/actionSeconds/actionHit`.
- **Bản 0.28 — phần SVG** (từng là bản thử 0.30): hình SVG trong `src/ui/art.js` — `fishArt(id, {shiny})` (bảng `FISH_ART`: shape fish|slim|tall|flat|eel|puffer|lantern|squid|shrimp|crab|
  lobster|shell|jelly|seahorse|dragon|whale + màu/họa tiết), `seedArt(vkey)` (gói hạt dùng `flowerSVG` đã export từ bouquetPreview), `itemArt(kind, id)` (supply/bait/junk/
  pearl/chest; không có hình ⇒ null, dùng emoji). SVG có xmlns ⇒ vẽ lên canvas được (`artImage` trong fishingGame: cá nhảy khỏi mặt nước). CSS `.art` = 1em.
  Cây trồng: `buildPlant(..., { bare })` (bare = không ụ đất, dùng cho giỏ treo), gộp khối bằng `compactInto` (`src/models/mergeParts.js`; cây Vận May không gộp).
  Rừng: hình gộp `cluster()` có màu đỉnh (vertexColors) trong forest.js.
- **Bản 0.28 – chiều sâu** (từng là bản thử 0.31; A = nghề trồng hoa, B = khách tâm sự, C = kinh tế — KHÔNG ghi chữ "gói" trong game/video): mọi save mới đều lazy (`save.tales`, `save.garden`, `save.econ`, `plot.ph`, `tile.age/strain/qBonus/gMult/hardy`), KHÔNG tăng SAVE_VERSION.
  **B** `data/tales.js` (TALES: steps `{ask,tone,min,max,paths:[{m,go}],fallback,react,next}` → `end:<kết>`; STYLES/STYLE_RULES), `src/systems/tales.js`
  (`spawnTale` do `shopTick({tale})` gọi, khách có `c.tale` — không trừ uy tín, nhân viên không phục vụ; `resolve` chọn nhánh theo ý nghĩa nhiều cành nhất; thư kết cục
  `takeLetters` → `game.taleLetters` (trong checkGoals) → hud `tale-letter`; `req.allow` để ý nghĩa xấu của truyện không bị trừ điểm trong `scoreBouquet`).
  Phong cách: `styleFromSale` sau mỗi bó hoa, `stylePriceMult/TipMult`, `styleBias` → `generateRequest(ctx.styleBias)`. UI thẻ 🏷️ trong managePanel.
  **A** `data/garden.js` (GENES, STRAIN_RULES, SOIL_PH, FLOWER_PH, AMENDMENTS, INSECTS), `src/systems/garden.js` (hạt dòng giống mã `S:<id>` ⇒ ACTIONS.plant gọi
  `plantStrain`; `afterHarvest` = gen Sai hoa / giữ giống / ong; pH lô `phOf/nativePh/driftPh/amend`; `tileBonus` → `tile.qBonus` cộng trong `qualityOf`; `bugMult`).
  Cây lâu năm: `perennial` trong data/flowers.js — `farming.harvest` giữ cây (tuổi, yield), `env.dormant` (mùa nghỉ), `farming.uproot`; model `blossomtree`.
  Nhà ong/chim = MACHINES `hive`/`birdhouse` (farmView dựng `buildHive/buildBirdbox`). UI `src/ui/gardenPanel.js` (`data-gd`, nút 🌿).
  **C** `data/economy.js` (PRICE, RUMORS, SUPPLY_RULES, ISLANDS), `src/systems/economy.js` (giá & tin đồn tính từ số ngày bằng hash — không lưu; `priceIndex`,
  `wholesaleNow` → `game.wholesaleEach` dùng cho mọi chỗ bán sỉ; `ensureCycles/deliver/islandLevel/perkMult` — ưu đãi spawn/salt/fish/craft/snack).
  UI `src/ui/econPanel.js` (`data-ec`, nút 📈). Hàm hash phải có bước trộn bit (FNV trơn cho giá trị gần nhau với chuỗi gần nhau).
- **Bản 0.28 – đời sống làng** (từng là bản thử 0.32): `data/life.js` (LIFE_RULES, BOND_STEPS/ROMANCE_STEPS, PAIRS, LIFE_EVENTS, DILEMMAS a/b `{effects, result, memory}`, APPRENTICE),
  `src/systems/life.js` (`save.life` lazy: pairs aff −100..100, news, acted, dil, mods, app; `dailyTick` gọi từ `game.lifeTick` trong checkGoals khi đổi ngày;
  `act` làm mai/hòa giải bằng 1 bông hoa (ý nghĩa hợp/xấu ảnh hưởng tỉ lệ); `decide` (vĩnh viễn) + `perkMult(key: wholesale|spawn|tips)` nhân vào wholesaleEach /
  spawnMult / tiền bo; `memoryOf` hiện trong bảng dân làng (`.vg-memo`); học trò `takeApprentice/lesson/partnerGift/challenge`). UI `src/ui/lifePanel.js` (`data-lf`, nút 👪;
  buổi học chạy `runMiniGame(subjects[x].game)` rồi `game.lifeLesson`). Không ai rời làng (tránh vỡ cảnh cốt truyện) — hệ quả là tình cảm, cặp quan hệ, kinh tế.
- **Bản 0.29 (beta test 0.29.1)**: (1) **Lịch 365 ngày** — `CALENDAR` trong `data/seasons.js` (monthDays, seasonOfMonth Xuân T2–T4 · Hạ T5–T7 · Thu T8–T10 ·
  Đông T11–T1, `start` = ngày game 1 là 1/2, `firstWeekday`, bảng âm lịch `lunar.tet/trungthu` theo năm thật). `calendarOf(day)` trả thêm month/date/weekday/
  weekdayName/text/seasonDays/realYear; `weekOf`, `daysLeftInWeek`, `monthGrid` (lịch tháng trong bảng 📅), `birthdayDate/isBirthdayOn` (sinh nhật `{ m, d }`,
  kiểu cũ `{season, day}` vẫn đọc được). FESTIVALS dùng `dates: [[t,n]]` | `lunar` + `len` | `range` + `weekend`. Thứ trong tuần thật: `plan.weekdayOf` =
  `WEEKDAYS[calendarOf(day).weekday]`; nhiệm vụ tuần theo `weekOf`. Bỏ điều kiện mùa ở nụ Bà Tư và chương h18 (mùa giờ dài ~3 tháng game).
  (2) **Khung cốt truyện** `.story-track` (hud `updateStoryTrack`, chạy trong sự kiện refresh): mạch đang có việc → chương + mục tiêu; ⇄ đổi mạch, 📍 chỉ đường;
  bấm = `notebook.openStory(arc)` (bảng 'story' có thẻ theo mạch; thẻ Cốt truyện đã bỏ khỏi Sổ tay, `notebook.open('story')` tự chuyển sang bảng mới).
  (3) **Làng là đảo riêng**: mọi tọa độ làng đã dời +14 theo z (tâm (0,48)); `VILLAGE.bridge` = cầu dây văng "Cầu Mây" (`buildBridge` trong src/render/village.js),
  dân làng qua cầu bằng nút `br_n → br_s`. Thêm đồ/cảnh ở làng: dùng tọa độ mới (z ≈ 34–62).
  (4) **Nông trại theo lưới**: PARCELS Duy (-8,6; 4,5) · Cô Ngân (8,6; 4,5) · Bà Tư/Ông Ba hàng z 11,3; ô trống cho sau này `FARM_GRID_FREE` (data/land.js).
  (5) **Mở tính năng theo cấp**: `data/unlocks.js` (FEATURES id/level/flag/acts/video/try/desc), `src/systems/unlocks.js` (`save.feat.seen` lười; save cũ coi như đã
  xem các tính năng đang mở). Nút chưa mở có lớp `.feat-locked` (ẩn); mở mới ⇒ `hud.openFeature(id, true)` (video `public/features/<id>.mp4`, nút ▶ Thử ngay = bấm
  `data-act` của tính năng). Danh sách + xem lại video: ⚙️ › "🔓 Các tính năng" (`data-act="features"`). Video tính năng quay bằng đồng hồ ảo 960×540.
  (0.29.2) Giãn mốc: luck 3 · manage 5 · decor 7 · lab 9 · friends 11 · life 13 · fun 14 (cùng FUN_RULES.storyNeed & f1) · rank 15 · style 17 · garden 19 · econ 21.
  `game.featureOpen(id)` dùng cho Nhà Lai Tạo, Đời sống làng, điểm danh, vé Vận May. Save cũ (cấp > 1 hoặc có XP lúc khởi tạo `save.feat`) có `feat.keep` = giữ mọi tính năng.
  (0.29.3) **Bộ công cụ Beta** `src/ui/betaTools.js` (CHỈ khi TEST_BUILD: main.js import động, nhãn `.test-badge` là nút mở; `window.__beta`; nút `data-bt`; thẻ new/level/time/story/go/misc).
  Nhảy ngày = gán thẳng `save.time.gameMinutes` + `applyWeatherVisuals(true)` (không mô phỏng); +giờ/+ngày dùng `fastForward`. Thêm tính năng mới vào beta ⇒ thêm nút thử ở thẻ "Có gì mới".
  (0.29.4) **Thông báo cập nhật beta**: `BetaTools.maybeNotice` (localStorage `thgm:betaSeen`, bảng 'beta-new' liệt kê CHANGELOG mới hơn bản đã xem; beta không tự bật video promo).
  APK beta: `updater.checkNative` khi TEST_BUILD hỏi `ONLINE.betaReleaseApi` (tag ban-thu, số phiên bản lấy từ TÊN release, file `betaApkFile`) ⇒ banner không bắt buộc (`v.beta`).
  (0.29.5) `ONLINE.forceBetaUpdate` (mặc định true) ⇒ beta mới hơn = `app-update-required` (màn hình bắt buộc, chữ & tên file beta theo `v.beta`); xem thử bằng 🧪 › Khác (`v.preview` có nút đóng).
  Workflow android-test ghi ghi chú changelog (dòng '- ') vào release ban-thu để banner hiện được ghi chú.
  (0.29.6) **Sự kiện theo NGÀY THẬT**: `src/systems/liveEvents.js` (`inWindow({from:[t,n],to:[t,n]})`, `daysLeft`, `windowText`, `setFakeDate` — beta giả lập, lưu `thgm:fakeDate`).
  `DECOR_EVENTS[id].real` (Halloween 1/10–31/12, Giáng Sinh 1/12–31/12) ⇒ `decorSys.eventOpen`. Đồ trang trí `event: 'xmas'` (bán ở Chợ) và `xmasBox: bậc` (chỉ có trong hộp);
  mô hình ở `src/models/xmasDecor.js` (`XMAS_BUILDERS`; userData mới `twinkle` / `snowfall` / `sway` chạy trong `decorView.update`, nhớ thêm vào `mergeStill` keep).
  Vận May: `PACKS.xmas / xmasSeed` có `real` + `rewards` → `PACK_REWARDS` (kind xmasDecor | outfit | xmasSeed | coins), vé `TICKETS.xmas/xmasSeed.price` mua bằng `luck.buyTicket`.
  Tủ đồ `src: 'xmas'` + `rarity` (hatKind santa/antlers/elf, top santa/xmas, bag sack, glasses snow trong character.js + avatar.js). Hoa `xmas: true` (+ `luck: true`):
  poinsettia, xmasrose (`XMAS_FLOWER_IDS`; LUCK_FLOWER_IDS bỏ hoa xmas). Sân nhà `HOME_YARD` (models/home.js) + `inHomeYard` (world.js, bỏ cây cũ/rừng trong sân).
  `src/render/ambient.js` (AmbientLife: hải âu, bướm, cá nhảy chỉ ngoài biển `onSea`, khói ống khói làng). Bản đồ `src/ui/mapPanel.js` (`data-act="map"`, `map-go`;
  tọa độ xoay 45° theo camera `P(x,z)`; thanh trái chỉ còn 🗺️ + 🏪 cho phần đi tới; nút "Thử ngay" của tính năng bấm data-act ảo nên không cần nút trên thanh).
  (0.29.8) Vận May ×10: `luck.canOpenMulti`, `game.openLuckPackMulti`, `luckPanel.revealMulti` (nút `data-lk="open10"`). Bỏ qua cảnh: `cinema.skipFrom` ghi vị trí nhật ký khi
  bấm bỏ qua ⇒ `showSkipSummary` (trước lựa chọn / hết cảnh) chọn câu bằng `summarize()` (câu đầu, câu cuối, câu giữa ưu tiên lời kể, câu cảm thán, câu dài); lớp `.cn-sum`.
  (6) **Màn hình nhỏ**: khối CSS "(0.29) TỐI ƯU MÀN HÌNH NHỎ" cuối style.css (≤ 400px cao: chip nhỏ, cột nút cuộn được). Kiểm thêm khổ 640×360 và 568×320.
- **Chống nóng máy** (0.30.0): vòng vẽ ở `src/main.js` **vẽ theo nhu cầu** — `busyNow()` (camera đổi vị trí/zoom, `controls.vel`, nhân vật không `idle`)
  + `lastInput` (chạm/kéo/phím) ⇒ 60 khung; rảnh > `GRAPHICS.idle.after` ⇒ 30 (máy tính 60), điện thoại rảnh > `deepAfter` ⇒ 24. Cảnh truyện lúc chờ đọc coi như rảnh.
  `game.fpsCap` = trần hiện tại. Độ nét tự co giãn & đo FPS (`reportFps`) chỉ tính khi trần không đổi (`dr.cap`, `perf.cap`) để không nhầm 30 khung lúc rảnh là máy chậm.
  Điện thoại: trần độ nét `GRAPHICS.mobilePixelRatio` (Vừa 1,25), bóng vẽ lại mỗi `shadowEveryMobile` khung, `powerPreference: 'default'`, CSS bỏ `backdrop-filter`
  (`@media (pointer: coarse)` cuối style.css); FPS < `heatFps` ở mức Thấp ⇒ tự sang Tiết kiệm pin + báo. Lô đất dân làng / lô khóa gộp khối bằng
  `compactInto(g, [], { keepReceive: true })` (557 → ~355 lệnh vẽ ở nông trại). Đo: 🧪 › Khác › 📊 ô hiệu năng (khung/s thật, trần, lệnh vẽ, tam giác, độ nét).
  Đo bằng Playwright: thay `renderer.render` bằng bộ đếm để đo quyết định của vòng vẽ (swiftshader chậm, tự hạ đồ họa — không phản ánh máy thật).
- **Video quảng cáo bản mới** (0.28): `data/promo.js` (id, video/poster trong `public/promo/`, delaySeconds, newPlayers), `src/ui/promo.js`
  (`maybePromo(hud)` gọi trong sự kiện `refresh`, hiện 1 lần cho mỗi `id` — lưu `localStorage` khóa `thgm:promo`; đợi game rảnh: không có cảnh truyện/bảng/mini game;
  `openPromo({music})` tạm dừng nhạc nền qua `music.hold`). Nút "🎬 Xem video giới thiệu bản mới" trong ⚙️ Cài đặt (`data-act="promo"`).
  Video mới: nén 960×540 (`-crf 27 -b:a 96k -movflags +faststart`, ~5 MB) rồi đổi `id`. Nguồn dựng video gameplay: quay bằng đồng hồ ảo (xem lịch sử phiên).
- **Câu cá làm lại** (0.28): `src/ui/fishingGame.js` vẽ cảnh bằng canvas (`startScene/draw`, pha power → throwBob → wait → reel → result;
  thẻ kết quả `.fs-overlay` nổi trên cảnh, nút "Câu tiếp" `data-fs="quick"`). Luật/số liệu không đổi. Bot thử phải chạy TRONG trang (setInterval đọc
  `window.__fishing`) vì swiftshader chậm, gọi từ ngoài sẽ lỡ cửa sổ cắn câu.
- **Cồn Lặng & câu cá** (GĐ22): số liệu `data/fishing.js` (FISH_RULES, FISH_SPOTS, BAITS, RODS, GEAR, 40 loài `FISH`, MONG, JUNK…).
  Logic thuần `src/systems/fishing.js` (`cast` → `reelConfig` → `land`; `sellFish/tradeSeed/tradeFert`, `isLowTide`, `isFullMoon`,
  `spotOpen`); save `save.fish` (fillDefaults tự bổ sung, KHÔNG tăng SAVE_VERSION). UI `src/ui/fishingGame.js` (`#fishing`, pha
  prep → power → wait → reel → result; `window.__fishing` cho bài thử — bot đọc `phase/v/bite/tension/zc`), quầy `hud.openFishStall`
  (`data-fh`), Sổ tay thẻ `fish`. 3D `src/render/conlang.js` (`CON` tâm [-41,6]; sương theo `fogAmt`, tường sương pick `fogwall`,
  chỗ câu pick `fishspot`, quầy pick `fishstall`; `game.conlang.sync` trong `syncStoryWorld`). Mạch truyện `arc: 'lang'` (chương l1–l6,
  mở khi `done.e3` + cấp 20); bộ đếm bước `bottles|caught|rare|mong`; chai thư = cảnh động `bottle_<n>` trong `story.sceneOf`
  (**cinema phải lấy cảnh qua `storySys.sceneOf`, không tra thẳng `SCENES`**), xếp vào `story.queue`. Cá Mộng chỉ cắn ở `fogsea` đêm rằm
  khi truyện đang cần. Dấu: `co_open`, `co_fish` (biết câu), `co_wreck`, `co_told|co_kept`, `rod_khoi`, `co_clear|co_stay`, `co_lamp`.
  Kết `co_stay` ⇒ chú Lưới rời cồn (`GONE_WHEN` trong `data/village.js`). Dân cồn (`CO_PEOPLE`) ẩn trong Sổ tay tới khi xem `l1_path`.
- **Đảo Ngàn Hương & Tiệm Hương Nhài** (GĐ23): số liệu `data/huong.js` (`HG` các mũi đất hình tròn + cầu + vị trí tiệm, `INGREDIENTS`,
  `GATHER` chỗ hái: game/give theo ⭐/perDay/hours/need, `PRODUCTS` 12 công thức = 12 trang Sổ Hương, `CRAFT_RULES`, `HG_GAMES/HG_LEVELS`
  gộp vào `MINIGAMES/MG_LEVELS` ở cuối `data/minigames.js`). Logic thuần `src/systems/craft.js` (`save.craft = { ing, goods 'mã|sao', pages,
  count 'made:x'|'sold:x'|'gather:x'|'play:game', gday }` — fillDefaults, KHÔNG tăng SAVE_VERSION; hoa dùng loại ít sao trước; `shopTick`
  khách du lịch mua theo giờ, gọi trong `game.advance`). 14 engine mini game ở `src/ui/craftGames.js` (`Object.assign(ENGINES, HG_ENGINES)`
  trong minigames.js; vòng lặp dt ≤ 0,25 giây để máy chậm vẫn đúng giờ). Bài thử mini game: chặn `/src/main.js` (route trả về chỉ import CSS),
  tắt `backdrop-filter` (swiftshader vẽ blur rất chậm). 3D `src/render/huong.js` (`HuongView`, vật tĩnh gộp bằng `mergeStatic` đã export từ world.js;
  pick `gather`/`hgshop`/`hgbridge`; thân đảo y=-0,8 để mép cát không che cỏ mũi bên cạnh). Camera: hành lang đảo chính→Bến Hương + hành lang
  Đồng Hoa Sương→từng mũi (mở khi có dấu `hg_bridge`). Dân đảo: `HOUSES` có `face` (hướng cửa) và `with` (người ở chung, `homeOf` tra cả hai).
  UI: `hud.openGather` / `openHgShop` (`data-hg`, thẻ make/shelf/ing/book), Sổ tay ẩn dân đảo tới khi xem `h2_shop`, nút chỉ đường cho bước đếm.
  **Kịch bản** ở `data/storyHuong.js` (gộp vào CAST/CHAPTERS/SCENES/STORY_LINES_B/CG_TEXT.hpages ở cuối `data/story.js`), mạch `arc: 'huong'`
  h1–h18, mở khi xong `c3` + cấp 12. Thêm vào hệ truyện: `need.days` (đợi n ngày sau `after`, lưu `story.doneDay`), `need.season`, trigger
  `moon`/`weather`/`hours`, bộ đếm có ':' đọc `save.craft.count`, cảnh động `hpage_<n>` (trang Sổ Hương, xếp hàng khi làm món lần đầu),
  lệnh `['ing', id, n]`, cg `hpage`/`note`, chữ điều kiện lồng nhau `{a?A|{b?B|C}}` (`fmt` thay từ trong ra). Dấu: `hg_bridge`, `hg_shop`
  (mở bán), `hg_kept`, `hg_fair`, `hg_told|hg_silent`, `hg_adv_stay|hg_adv_go`, `hg_tree`, `hg_f_*` (bông hoa chọn), kết `hg_stay|hg_go|hg_wed`
  (kết ẩn cần `hg_told&hg_allpages&hg_quefriend` — hai dấu sau do `game.hgAutoFlags` đặt). Chương 16: quá 2 ngày không mưa thì ép mai mưa.
- **Đảo chính mới** (GĐ24): số liệu `data/island.js` (`LOBES` mũi đất mở rộng ra hướng trống — KHÔNG dời các đảo khác; `ISLAND_ZONES`
  home/park/fun/market, `ISLAND_EXITS` lối ra không trồng rừng, `FOREST`, `WEATHER_FX`). `world.js`: `ISLAND_SHAPES` (tròn gốc r25 + mũi đất,
  dùng cho `decorMap.islands`, camera, rừng); khu chợ dời sang mũi đông (`ZONES.market`), chỗ chợ cũ (`OLD_MARKET`) giờ là nhà bạn;
  **cây cũ giữ nguyên chỗ** (chuỗi ngẫu nhiên & danh sách tránh cũ không đổi, `buildZones` dùng `rng` riêng, cây đè công trình mới thì bỏ qua);
  `forestLayout` rải lưới dọc bờ + 2 khu rừng, chừa lối ra / đường / điểm cốt truyện / chỗ câu cá. Rừng: `src/render/forest.js` (InstancedMesh,
  `setSeason`, `update({snow, wind})`, `hideNear` chừa chỗ đồ trang trí cũ). `game.fixDecorForNewIsland` chạy mỗi lần mở game: ẩn cây rừng đè
  đồ đã đặt, đồ vướng đường/công trình mới thì cất về `decor.owned`. Camera: hành lang tâm đảo → từng mũi. Cầu Ngàn Hương bắt đầu từ mép công viên.
  Nhà người chơi: `data/home.js` (HOME_COLORS wall/roof/door, HOME_ITEMS), logic `src/systems/home.js` (`save.home`, fillDefaults, không tăng
  SAVE_VERSION), mô hình `src/models/home.js` (`HomeModel.apply(look)`, vật liệu riêng), pick `home` → `hud.openHome` (`data-hm`).
  Thời tiết chi tiết: `src/render/weatherDetail.js` (`wet`, `snow`, `hailCover`, vũng nước cố định, bọt nước quanh camera, bóng mây, làn sương,
  vệt nắng, `strike()` sét + `flash` làm sáng `stage.hemi`); `SeasonVisuals.setOverlay(wet, snow)` làm cỏ sẫm / trắng; `Sfx.rain(level)`, `Sfx.thunder()`.
  Ảnh thử thời tiết: đổi ngày TRƯỚC rồi mới gán `save.weather.today.type` (sang ngày mới game tự gieo thời tiết khác).
- **Tiệm Hoa Của Quần Đảo** (GĐ25): nút 🗓️ = `src/ui/managePanel.js` (`data-ql`, thẻ today/party/branch/staff; ô `select[data-ql]` nghe `change`).
  Kế hoạch: `data/plan.js` (PLAN_TASKS, WEEKDAYS theo `dayOfSeason` 1=Thứ Hai, TRADER), `src/systems/plan.js` (`save.plan`, tiến độ = bộ đếm − `base`
  lúc lập kế hoạch; `effect(day, key)` dùng ở bán sỉ/tiền bo/khách (spawnMult CHIA vì là hệ số khoảng cách)/trò chuyện/tiệc/thuyền).
  Tiệc: `data/party.js` (PARTY_ITEMS, VENUES slots `[kiểu,x,z,góc]`, OCCASIONS), `src/systems/party.js` (`save.party`, hoa chỉ trừ lúc `submit`,
  `score` 6 phần + trừ hoa ghét lấy từ BONDS.gifts; hợp đồng truyện `story: 'wedding'` ⇒ `party.story_wedding`). Chi nhánh: `data/branch.js`,
  `src/systems/branch.js` (`save.branch = { b, boats, ships }`, hàng chế biến mã `g:mã|sao`, `tick` bán theo giờ mở cửa). Tất cả fillDefaults/lazy,
  KHÔNG tăng SAVE_VERSION. 3D: `src/render/manageView.js` (pick `party`/`branch`/`trader`, `game.syncManage()`), game: `manageTick` (gọi trong
  `checkGoals` mỗi 3 giây), `branchTick` trong `advance`, `partySubmit`, `branch*`. Nhân viên: `data/automation.js` STAFF (gardener/clerk/courier,
  base+perSkill, commission, every), `src/systems/automation.js` (`A(save)` tự chuyển kiểu cũ, `candidates` theo tuần, `payWages`, `runGardener`
  theo `automation.plan[lô]` 'same'|'auto'|vkey, `due`); game `runStaff`/`runCourier`/`updateStaffModels` (mô hình theo `w.look`), sâu do người
  làm vườn bắt trong `bugTick`. Truyện: `data/storyVan.js` (mạch `van` v1–v6, gộp cuối `data/story.js`), bộ đếm `parties|branches|shipped|wedding`
  trong `src/systems/story.js`; dấu `party_open`, `branch_open`, `wedding_offer`, `party_great`/`wed_good` (game đặt khi tiệc ≥ 80 điểm), kết
  `van_win|van_join|van_home` (join/home ⇒ chi nhánh ×1,2).
- **Lễ Hội Đảo Mây** (GĐ26): tất cả save mới qua fillDefaults/lazy (`save.wardrobe`, `pets`, `fun`, `pass`, `checkin`), KHÔNG tăng SAVE_VERSION.
  Tủ đồ: `data/wardrobe.js` (SLOTS, WARDROBE `{slot, set, price, src, cost}`), `src/systems/wardrobe.js` (`lookOf(save)` = avatar gốc + món đang mặc;
  chưa mở tủ thì giữ nguyên avatar cũ). `buildCharacter` nhận thêm `hairStyle, hatKind, top, trim, shoes, bag, bagColor, glasses` (mặc định y như cũ ⇒
  dân làng không đổi); `avatarSVG` vẽ theo. Game: `applyLook/wearItem/buyOutfit`. Thú cưng: `data/pets.js` (PET_SPECIES, EGGS odds/hours, PET_RULES
  skills/drops), `src/systems/pets.js` (trứng → `incubate` → `hatchTick`, `feed/pat` 1 lần/ngày, `walkTick` theo giờ: dig/egg/mail), mô hình
  `src/models/pets.js`, 3D `src/render/petView.js` (thú đi theo `player.root`, ổ ấp trước nhà; pick `pet`/`nest`). Khu Vui Chơi: `data/fun.js` (FUN tâm
  [24,-22] hàng rào 11,5 — `ISLAND_ZONES.fun.fence` cũng 11,5; RIDES/BOOTHS vị trí tương đối; PRIZES; SNACKS/PANTRY; FUN_GAMES gộp vào MINIGAMES),
  `src/systems/fun.js`, 4 engine mini game `src/ui/funGames.js` (ringtoss/watergun/ducks/whack; quầy cắm hoa dùng `arrange`), 3D `src/render/funPark.js`
  (pick `ride|booth|snack|prize|fungate`; `rideFx` quay nhanh), UI `src/ui/funPanel.js` (`data-fn`, chạy `runMiniGame` rồi `game.boothResult`).
  Truyện `data/storyFun.js` (mạch `fun` f1–f3, dấu `fun_open`; bộ đếm `booths|rides|snacks`; quà chương có thể có `outfit`). Lễ hội = Thứ Bảy 18–22h
  (`game.isFestivalAt`). Sổ thưởng: `data/pass.js` + `src/systems/pass.js` (ngày thật giờ VN, mùa 14 ngày từ `epoch`, `add(kind)` có trần/ngày,
  `claim`, `checkin`); điểm cộng qua `game.passAdd` (gọi trong `questEvent` cho harvest/serve/order/fish/help + kế hoạch, tiệc, quầy, trò, ăn vặt, thú).
  Quà chung: `game.grantReward({coins,xu,luck,gold,seeds,egg,outfit,decor})`. UI: `src/ui/stylePanel.js` (`data-sy`, nút 🎀), thẻ "📖 Sổ mùa" trong
  managePanel (chấm đỏ `.ql-badge`). Nút menu xếp 3 cột khi `max-height: 480px`.
- **Bán hoa dễ thở** (0.26.1): số liệu `SMART` trong `data/shop.js`. A: `generateRequest` nhận `ctx.stock/growing` (`shop.stockInfo(save)`), ưu tiên loài trong kho
  + giới hạn sao/màu/số cành theo kho (`capToStock`). B: `displayedFlowers` tự treo (`isAutoDisplay`, `autoDisplayList`; `shop.autoDisp=false` = bán mọi loài;
  `game.refreshAutoDisplay` mỗi 3 giây vẽ lại giỏ). C: `evaluateDelivery` trả `exact/subOk/sub` (`ok = exact || sub`, sub chỉ khi `sel.sub`), `subPick`,
  `canServe` → 'yes'|'sub'|'no'; khách quen không nhận hoa thay thế. D: `save.shop.upcoming` (`ensureUpcoming`, `spawnCustomer` lấy khách đã báo trước),
  hết kiên nhẫn mà `canServe === 'no'` ⇒ đơn đặt trước (`comeBack`) / không trừ uy tín; nút "📝 Hẹn mai" = `game.promiseLater`.
- **Ưu tiên chạm cốt truyện** (0.23): `game.pickAt` dò `storyView.pickNear` (theo khoảng cách trên màn hình, bán kính 46px) trước, rồi
  `PRIORITY_PICKS` (story, mo, buds, sail, diep, fishspot, fishstall, fogwall) trước nhà/dân làng. `game.focusStory(scene)` = nút Chỉ đường.
- **Vùng camera** (0.22): `controls.regions` nhận hình tròn `{x,z,r}` hoặc hành lang thuôn `{x,z,r,x2,z2,r2}`; đảo chính ↔ làng và
  đảo chính ↔ Đồi Mộng dùng hành lang để mép trơn (trước đây khe hở/góc lõm làm kéo bản đồ bị khựng).
- **Treo hoa** (0.20): `save.shop.display = [loài]` (rỗng = bán tất cả), số móc `shop.displaySlots` = `DISPLAY.baseSlots` + quy mô tiệm.
  `shopTick` chỉ sinh khách hỏi loài đang treo; tỉ lệ `DISPLAY.preorderChance` sinh đơn đặt trước qua hàm `preorder` do game truyền
  (`orders.makePreorder`, đơn có `pre: true, npc`; không tính vào thành tựu/nhiệm vụ đơn hàng lớn, `orders.preDone`). Khách quen
  không bị ảnh hưởng. Giỏ treo 3D: `src/models/shopDisplay.js` (`game.applyShopDisplay`). UI: `shopPanel` view `display`.
- **Dò chạm** (0.9.7): `game.pickAt` bỏ qua vật ẩn (three.js không tự bỏ), chạm sát mặt đất / khe thì lấy ô dưới ngón tay
  (`farmView.tileNear`). (0.15.1) Vùng chạm nhà (`house`) to hơn nhà ⇒ trúng nhà thì dò tiếp, có dân làng phía sau thì ưu tiên
  dân làng; nhiều dân làng trùng tia chạm ⇒ `nearestVillagerHit` chọn người gần tia nhất. Bảng nhà: chủ nhà làm việc ngay trước
  nhà (SPOTS cách < 4,5) ⇒ nút "💬 Nói chuyện" (Cô Ngân bán cà phê trước Quán Mây cũng là nhà cô).
- **Âm thanh / intro** (bản 0.9.2): nhạc nền `public/audio/*.mp3` (đã nén 112 kbps), số liệu ở `data/audio.js`.
  (0.22.1) Nhạc theo vùng: `AUDIO.music.areas.en` (2 bài Mũi Én); `MusicPlayer.setArea(area)` nhỏ dần rồi đổi danh sách,
  `game.update` gọi khi `game.atEn` đổi. (0.27.1) Thêm vùng `village`, `night` (đảo chính 19h–5h, `AUDIO.music.nightFrom/nightTo`),
  `lang`, `huong` — chọn trong `game.musicAreaNow()` theo `controls.target` (Mũi Én → Cồn Lặng → Ngàn Hương → Làng → đêm/ngày). Thêm nhạc mới: nén bằng `ffmpeg -i in.mp3 -map 0:a -map_metadata -1 -b:a 112k`.
  Intro DREAMER GAMES (0.9.4) vẽ bằng CSS + canvas, KHÔNG dùng video (đã xóa `intro.mp4`). Code: `src/audio/audio.js` (MusicPlayer, Sfx tạo tiếng bằng Web Audio), `src/ui/tapFx.js` (cánh hoa khi
  chạm), `src/ui/intro.js` (trời đêm + chữ → bình minh + cánh hoa → tên game → tan vào nông trại; chạm để bỏ qua;
  muốn chụp từng cảnh thì đặt `AUDIO.intro.seconds` lớn trong trang thử). Lựa chọn âm thanh lưu trên máy
  (`localStorage` khóa `thgm:audio`), không nằm trong save. Service worker bỏ qua yêu cầu `Range` (nhạc/video không lưu offline trên web).
- **Chỉ màn hình ngang** (0.9.3): app Android khóa `sensorLandscape` (`scripts/android-setup.mjs`), PWA `orientation: landscape`,
  web trên máy cảm ứng dựng dọc hiện lớp phủ `#rotate` (CSS `(orientation: portrait) and (pointer: coarse)`); intro chờ xoay ngang.
  Kiểm tra giao diện ở khổ 844×390 và 740×360 (không còn cần khổ dọc 390×800 cho điện thoại).
  (0.15.2) Cột nút trái = `.nav-btns` > nút `☰` (`data-act="nav-toggle"`, lưu `localStorage` khóa `thgm:nav`) + `.nav-grid`;
  khi `max-height: 480px` nút 36px 2 cột đặt dưới ví, thanh công cụ `width: auto` nút 50×40, thanh hạt 1 hàng cuộn ngang.
  (0.15.3) Bảng: `hud.openModal` bọc nội dung thành `.m-side` (h2/.mk-wallet/.lk-wallet/.book-prog/.mk-tabs đứng đầu) +
  `.m-main`, lớp `m-<tên>`; có `.mk-tabs` ⇒ `has-side`. Màn thường 2 phần `display: contents` (như cũ); điện thoại ngang:
  cột trái thẻ + cột phải tự cuộn, `.mk-body` lưới nhiều cột (`.mk-item` không phải thẻ thì chiếm cả hàng). Giữ vị trí cuộn
  dùng `hud.scrollBox()`. Bố cục 2 cột tùy bảng: `.two-cols` (Cài đặt, Dự báo), `.comp-grid` (gói bó hoa). Đo bảng nào
  phải kéo: bài thử mở từng bảng ở 844×390 / 740×360, so `scrollHeight` với `clientHeight`.
- **App Android toàn màn hình** (0.9.5): `scripts/android-setup.mjs` viết lại `MainActivity.java` (ẩn status + navigation bar,
  `BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE`, ẩn lại khi resume/focus) + `capacitor.config.json` `SystemBars.hidden: true`.
  CSS dùng `--safe-top/bottom/left/right` = max(env(safe-area-inset-*), --safe-area-inset-* do Capacitor gửi) để né tai thỏ.
- **App Android bắt buộc cập nhật** (0.9.3): `src/online/updater.js` hỏi `ONLINE.apkReleaseApi` (GitHub Releases), APK có số
  phiên bản cao hơn ⇒ sự kiện `app-update-required` ⇒ `hud.showForceUpdate()` che toàn màn hình. Vì vậy **mỗi lần muốn app
  nhận bản mới phải tăng `version`**; đẩy code mà không tăng version thì app không bị bắt cập nhật.
- **Icon app** (0.27.3): bản vẽ gốc `assets/icon-source.svg` (mẫu A: chủ tiệm + tiệm hoa, người dùng đã duyệt). Từ đó xuất `public/icons/*`
  (web/PWA, maskable thu 82%) và `assets/icon-*.png`, `splash*.png` (CI chạy `@capacitor/assets` để tạo icon Android; foreground thu 66% cho icon tròn).
  Đổi icon phải hỏi người dùng duyệt trước.
- Code chỉ dành cho app Android nằm ở `src/online/native.js` (kiểm tra `isNative()`); trên web các hàm không làm gì.
- Đồ họa theo mức `GRAPHICS` trong `data/config.js` (`settings.quality`: auto/high/medium/low); bundle build thành
  1 file JS (`inlineDynamicImports`) để ghép được bản xem thử.
- **Save có phiên bản** (hiện `SAVE_VERSION = 14`). Đổi cấu trúc save ⇒ tăng `SAVE_VERSION` và thêm
  `MIGRATIONS[phiên_bản_cũ]` trong `src/save/schema.js`; **không bao giờ làm mất tiến độ**. `fillDefaults` tự bổ sung
  trường thiếu (vì vậy số lượng hạt về 0 thì giữ khóa với giá trị 0, không xóa khóa).
- **Mã vật phẩm**: hạt `"loài:màu"` (vd `rose:red`), hoa trong kho `"loài:màu|sao"` (vd `rose:red|3`).
  Luôn dùng helper trong `src/systems/variants.js` (`vkey`, `parseVkey`, `flowerKey`, `parseFlowerKey`).
- **Thời gian**: 1 giây thật = 1 phút game; 1 ngày game = 24 phút; 1 mùa = 7 ngày game. Lịch/mùa/lễ hội tính theo
  ngày game (`src/systems/calendar.js`). Riêng giới hạn online & mùa thi tính theo **giờ Việt Nam, ngày/tuần thật**.
- `game.advance()` chia nhỏ thời gian thành bước ≤ 30 phút để không bỏ sót mốc giờ (bão 14:00, dịch 10:00, qua ngày).
  Mô phỏng khi vắng mặt dùng `offline: true` (thiệt hại giảm, không sinh khách).
- Khi **đang thăm nhà bạn** (`game.visit`), farmView đang vẽ nông trại của bạn ⇒ cập nhật nông trại mình phải qua
  `game.refreshFarm()` (tự bỏ qua khi đang thăm), không gọi thẳng `farmView.sync(save)`.
- Vật thể chạm được trong 3D gắn `userData.pick = { kind, ... }`; danh sách gốc ở `game.pickRoots` (`updateLockedSlots`).
- UI dựng bằng chuỗi HTML: **luôn `esc()`** dữ liệu chữ; dữ liệu từ người chơi khác (ảnh chụp nông trại) phải làm sạch
  (`num()` cho số). Không dùng `confirm()/alert()` (bị chặn trong trang nhúng) — dùng nút bấm 2 lần.
- Trình duyệt **chỉ dùng khóa anon/publishable**; `src/online/supabase.js` từ chối khóa `service_role`/`sb_secret_`.
- Mọi ghi dữ liệu online đi qua **hàm SQL `SECURITY DEFINER`** có kiểm tra bạn bè/giới hạn/ngày (RLS chặn ghi thẳng);
  lỗi trả về dạng `SOCIAL: <câu tiếng Việt>` để `viError()` hiển thị. Điểm cuộc thi chỉ ghi qua Edge Function
  `contest-submit` (chấm lại bằng `src/systems/bouquet.js`, khóa service_role chỉ ở máy chủ).
- File SQL phải **chạy lại được nhiều lần** (`create or replace`, `if not exists`, `drop policy if exists`).
- Sửa luật chấm cuộc thi (`bouquet.js`, `contest.js`, `variants.js`, `wrapping.js`, `flowers.js`) ⇒ chạy `npm run build:functions`
  và báo người dùng dán lại Edge Function (hoặc nếu đã có secret `SUPABASE_ACCESS_TOKEN` thì GitHub tự đưa lên).

## Giới hạn đã biết

- Kinh tế (tiền, kho đồ) do **máy người chơi lưu**; máy chủ chỉ đối chiếu với save đã đồng bộ + giới hạn tốc độ tăng
  XP/uy tín, giới hạn quà/ngày, điểm thi ≤ 110. Người sửa được save vẫn gian lận được trong các giới hạn đó.
  Đã nói rõ với người dùng; chuyển kinh tế lên máy chủ là việc lớn, chỉ làm khi họ yêu cầu.
- Trang xem thử (Artifact) chạy trong khung bảo mật **không gọi được máy chủ ngoài** ⇒ chỉ chơi chế độ khách.

## Kiểm thử

Chưa có test tự động trong repo. Các giai đoạn trước được kiểm bằng:
- Playwright + Chromium có sẵn (`require('playwright')`, launch với
  `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`), chụp màn hình khổ ngang 844×390 (điện thoại) và 1280×760.
  Trong trang có `window.__game` để điều khiển trạng thái khi test.
- "Máy chủ Supabase giả" bằng `page.route('https://fake.supabase.co/**', ...)`, chạy dev với
  `VITE_SUPABASE_URL=https://fake.supabase.co VITE_SUPABASE_ANON_KEY=<JWT role anon giả>`.
- SQL: Postgres 16 cục bộ (`/usr/lib/postgresql/16/bin`) với schema `auth` giả (bảng `auth.users`, hàm `auth.uid()`
  đọc `request.jwt.claim.sub`, các role `anon`, `authenticated`, `service_role`).
- Edge Function: test `handleContestSubmit` trong `src/systems/contestServer.js` bằng Node với `db` giả.
- Logic thuần (`src/systems/*`, migration save) chạy được trực tiếp bằng `node --input-type=module`.

Sau mỗi thay đổi lớn: build, kiểm các luồng cũ không hỏng (trồng → bán → chợ → thời tiết → lai tạo → online).

## Bản chơi thử cho người dùng

**Quy trình từ 27/11/2026 (người dùng yêu cầu):** mọi cập nhật mới chỉ đưa lên **bản thử** = Artifact ở link dưới, build với
`VITE_TEST_BUILD=1 npm run build` (`src/testBuild.js`: save khách tự mở hết tính năng 1 lần — cấp 30, tiền, các đảo/khu, mồi, trứng…, nhãn
"🧪 BẢN THỬ"). **KHÔNG push lên nhánh `ccr-845954e0-2hh7a1`** (push = Netlify + APK phát hành) cho tới khi người dùng **chốt**; trong lúc chờ
chỉ commit ở máy (hoặc nhánh riêng nếu người dùng cho phép). Khi chốt: build thường (không cờ), push nhánh chính.

Người dùng xem game qua một Artifact riêng tư (https://claude.ai/artifact/VeiUX3dnuamNi5qF6LctGu). Cách cập nhật:
`npm run build`, ghép `dist/assets/*.js` + `*.css` thành 1 file HTML (JS inline, thay `</script` bằng `<\/script`,
font Google Fonts), rồi publish lại **cùng đường dẫn file** để giữ nguyên link.
