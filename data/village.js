// =============================================================
//  LÀNG HOA (GĐ11) — vùng đất mới phía nam đảo, 6 ngôi nhà + trường làng
//  Dân làng đi lại theo GIỜ TRONG GAME (lịch ở mục schedule). Mưa / bão thì việc ngoài trời chuyển thành ở nhà.
//  Tọa độ: x (trái/phải), z (càng lớn càng về phía nam). Tâm làng ở (0, 48).
//  (0.29) Làng là ĐẢO RIÊNG phía nam, nối với đảo chính bằng cầu dây văng (VILLAGE.bridge). Mọi tọa độ làng đã dời +14 theo z.
// =============================================================

export const VILLAGE = {
  center: { x: 0, z: 48 },
  radius: 14,          // bán kính vùng đất làng
  camRadius: 11.5,     // camera được kéo tới đâu trong làng
  walkSpeed: 1.7,      // tốc độ đi bộ (đơn vị 3D / giây thật)
  plazaRadius: 3.4,
  bridge: { x: 0.6, z0: 22.4, z1: 35.8, width: 2.4, name: 'Cầu Mây' }, // cầu dây văng: đầu bắc (đảo chính) → đầu nam (làng)
};

// Nhà: door hướng về quảng trường. style quyết định hình dáng & màu.
//   owner: mã người ở (trùng mã khách quen trong data/regulars.js hoặc dân làng mới bên dưới)
export const HOUSES = {
  tu: { name: 'Nhà Bà Tư', owner: 'ba_tu', x: -6.5, z: 56.8, // (0.29.6) dời ra để không đè Trường làng
    style: { wall: '#fff1dd', roof: '#c79cf2', trim: '#a87458', porch: true, flowers: '#f6a6b9' } },
  duy: { name: 'Nhà Anh Duy', owner: 'anh_duy', x: -9.5, z: 45, style: { wall: '#e8f4ff', roof: '#6fb7e0', trim: '#7c6a8f', books: true } },
  mai: { name: 'Nhà Cô Mai', owner: 'co_mai', x: -5, z: 38.5, style: { wall: '#fff0f3', roof: '#f47a93', trim: '#c9926a', vines: '#e85aa6' } },
  ba: { name: 'Xưởng mộc Ông Ba', owner: 'ong_ba', x: 6, z: 38.5, style: { wall: '#f0d9b8', roof: '#a8724f', trim: '#7a5238', workshop: true } },
  su: { name: 'Nhà Bé Su', owner: 'be_su', x: 9.5, z: 45.5, style: { wall: '#fff7d6', roof: '#ff9a5c', trim: '#c9926a', swing: true } },
  cafe: { name: 'Quán cà phê Mây', owner: 'co_ngan', x: 7.5, z: 55, style: { wall: '#ffffff', roof: '#9fd6f0', trim: '#c9926a', cafe: true } },
  // (GĐ21) Mũi Én — hòn đảo phía đông
  hai: { name: 'Chòi gác đèn của Ông Hải', owner: 'ong_hai', x: 65.2, z: -3.5, style: { wall: '#f4f1ea', roof: '#c8554a', trim: '#8a6a55' } },
  sao: { name: 'Nhà Bà Sáo', owner: 'ba_sao', x: 57.5, z: 10.5, style: { wall: '#f6ead8', roof: '#b9a4c9', trim: '#a87458', flowers: '#c9b8a0' } },
  trieu: { name: 'Nhà Triều', owner: 'trieu', x: 67.5, z: 12, style: { wall: '#eaf3f5', roof: '#7fb3c9', trim: '#7c6a8f' } },
  // (GĐ22) Cồn Lặng — làng chài trong sương phía tây
  luoi: { name: 'Chòi của Chú Lưới', owner: 'chu_luoi', x: -43.5, z: 0.5, style: { wall: '#e9e4da', roof: '#6f7f8f', trim: '#7a6a5a' } },
  nhum: { name: 'Chòi cá của Nhum', owner: 'nhum', x: -36.5, z: 11, style: { wall: '#f1ede2', roof: '#8fb7b0', trim: '#8a6a55' } },
  // (GĐ23) Đảo Ngàn Hương — tây bắc. face: cửa nhà quay về điểm này. with: người ở chung
  nhai: { name: 'Nhà bà Nhài', owner: 'ba_nhai', with: ['sen'], x: -33.4, z: -36.6, face: [-37, -31], style: { wall: '#fff6ea', roof: '#e8a0b4', trim: '#a87458', flowers: '#ffffff' } },
  que: { name: 'Lán ong ông Quế', owner: 'ong_que', x: -85, z: -46.5, face: [-80, -42], style: { wall: '#efdcb8', roof: '#8a6a50', trim: '#6f5238' } },
  tra: { name: 'Nhà chị Trà', owner: 'chi_tra', with: ['be_mat'], x: -62.6, z: -68.6, face: [-56, -61], style: { wall: '#f2f7e6', roof: '#7fb36a', trim: '#8a6a55', swing: true } },
  school: { name: 'Trường làng', owner: null, x: -11.4, z: 51.6, style: { wall: '#fff3e0', roof: '#e8384f', trim: '#ffffff', school: true } },
};

// Dân làng mới (4 khách quen trong data/regulars.js cũng sống ở làng — lấy hình dáng từ đó)
export const NEW_VILLAGERS = {
  co_mai: {
    name: 'Cô Mai', self: 'cô', role: 'Cô giáo dạy văn',
    look: { skin: '#f8d4b8', hair: '#3b2a2a', outfit: '#f6a6b9', hat: null, bun: true },
    bio: 'Cô giáo dạy văn của trường làng, thích làm thơ và chăm giàn hoa giấy trước nhà. Hình như cô biết thầy Duy hay nhìn trộm mình...',
  },
  // (GĐ22) hai ông cháu ở Cồn Lặng
  chu_luoi: {
    name: 'Chú Lưới', self: 'tao', role: 'Ngư dân cuối cùng của Cồn Lặng',
    look: { skin: '#c99670', hair: '#9a9a9a', outfit: '#5f7286', hat: '#b8a888' },
    bio: 'Ít nói, câu cá giỏi nhất vùng. Đêm nào cũng ra cầu tàu vá một tấm lưới không hề rách.',
  },
  nhum: {
    name: 'Nhum', self: 'cháu', role: 'Cô bé trông quầy cá',
    look: { skin: '#f0c8a4', hair: '#4a3a30', outfit: '#f6c98a', hat: null },
    bio: 'Mười hai tuổi, lớn lên trong sương, chưa từng thấy biển xanh. Mê câu cá và ghi tên từng con vào sổ. Trên cổ lúc nào cũng đeo một con cá gỗ.',
  },
  // (GĐ23) Đảo Ngàn Hương
  ba_nhai: {
    name: 'Bà Nhài', self: 'bà', role: 'Thợ ủ hương',
    look: { skin: '#f6d6c2', hair: '#f4f1ee', outfit: '#e9d6ef', hat: null, bun: true },
    bio: 'Bảy mươi tám tuổi, từng là thợ ủ hương giỏi nhất vùng biển. Dạo này bà hay quên tên người, nhưng ngửi một lần là nhớ mãi một mùi hương.',
  },
  sen: {
    name: 'Sen', self: 'em', role: 'Cháu gái bà Nhài',
    look: { skin: '#f6d3b8', hair: '#2f2626', outfit: '#9fd0c6', hat: null },
    bio: 'Mười bảy tuổi, bỏ việc trên thành phố về trông bà. Nói năng cộc lốc, làm việc không nghỉ tay, và hay khóc một mình ở cuối cầu.',
  },
  ong_que: {
    name: 'Ông Quế', self: 'ông', role: 'Người nuôi ong',
    look: { skin: '#d9a77f', hair: '#e2e2e2', outfit: '#c9a46a', hat: '#f2ecd8' },
    bio: 'Tám mươi tuổi, nuôi ong ở bìa rừng. Bốn mươi năm nay chưa nói với bà Nhài một câu nào, nhưng chiều nào cũng ra ngồi dưới gốc đa nhìn về phía tiệm.',
  },
  chi_tra: {
    name: 'Chị Trà', self: 'chị', role: 'Người hái trà',
    look: { skin: '#e9b892', hair: '#3a2a22', outfit: '#8fc48a', hat: '#e8d9a8' },
    bio: 'Hái trà trên đồi từ năm mười tuổi. Thẳng tính, cười to, là người lớn duy nhất Sen chịu nghe lời.',
  },
  be_mat: {
    name: 'Bé Mật', self: 'em', role: 'Con gái chị Trà',
    look: { skin: '#f6d3b8', hair: '#5a3a28', outfit: '#ffd36e', hat: null },
    bio: 'Tám tuổi, chạy theo đàn ong cả ngày. Bé tin ong mang được lời nhắn lên trời, nên hay nhét giấy vào tổ ong gửi cho ba.',
  },
  // (GĐ21) ba người còn ở lại Mũi Én
  ong_hai: {
    name: 'Ông Hải', self: 'ông', role: 'Người gác đèn Mũi Én',
    look: { skin: '#dba685', hair: '#f1f1f1', outfit: '#6f8fb0', hat: '#3f5a78' },
    bio: 'Gần chín mươi tuổi, vẫn leo đủ một trăm hai mươi bậc thang mỗi tối. Ba mươi năm nay ông chưa để ngọn hải đăng tắt một đêm nào.',
  },
  trieu: {
    name: 'Triều', self: 'cháu', role: 'Cậu bé hứng sương',
    look: { skin: '#f3c9a5', hair: '#3a2f2a', outfit: '#9fd6c8', hat: null },
    bio: 'Mười lăm tuổi, chưa từng thấy một cơn mưa thật. Ngày nào cũng ghi "sổ mưa" nối tiếp cuốn sổ ông nội để lại, và hứng sương bằng mấy trăm cái hũ.',
  },
  ba_sao: {
    name: 'Bà Sáo', self: 'bà', role: 'Người bán hoa khô',
    look: { skin: '#eebd9a', hair: '#8f8a86', outfit: '#c9a8d8', hat: null, bun: true },
    bio: 'Cả đời bán hoa mà chưa bán được một bông hoa tươi. Miệng hay cằn nhằn, tay thì bó hoa khô khéo nhất vùng biển này.',
  },
  ong_ba: {
    name: 'Ông Ba', self: 'ông', role: 'Thợ mộc & câu cá',
    look: { skin: '#e0ac86', hair: '#d8d8d8', outfit: '#8fbf72', hat: '#d9b48a' },
    bio: 'Thợ mộc già khó tính mà tốt bụng. Sáng sớm đi câu cá, cả ngày đẽo gỗ. Ông là người đóng cái quầy hoa cho tiệm của bạn đấy.',
  },
};

// Vai trò hiển thị của 4 khách quen khi ở làng
export const REGULAR_ROLES = {
  ba_tu: 'Cụ bà đan len',
  anh_duy: 'Thầy giáo dạy toán',
  be_su: 'Học sinh lớp 3',
  co_ngan: 'Chủ quán cà phê Mây',
};

// Những người sẽ rời làng khi xong cốt truyện (vd Bà Tư lên thành phố) — Tết thì về chơi
// (GĐ22) Người rời đảo hẳn khi cốt truyện có dấu này (vd chú Lưới ở kết "Ở lại trong sương")
export const GONE_WHEN = { chu_luoi: { flag: 'co_stay', note: 'Thuyền của chú Lưới không còn ở bến. Chiếc áo tơi vẫn vắt trên cọc cầu tàu.' } };

export const LEAVES_AFTER_STORY = { ba_tu: { holdByStory: true, hearts: 5, back: ['tet'], note: 'Bà đã lên thành phố ở với con trai. Tết bà sẽ về thăm làng!' } };

// Việc làm: icon hiện trên đầu, outdoor = ngoài trời (trời mưa / bão thì về nhà), anim = kiểu cử động
export const ACTIVITIES = {
  sleep: { name: 'Đang ngủ', icon: '💤', indoor: true },
  home: { name: 'Đang ở nhà', icon: '🏠', indoor: true },
  teach: { name: 'Đang dạy học ở trường', icon: '📚', indoor: true },
  study: { name: 'Đang đi học', icon: '✏️', indoor: true },
  water: { name: 'Đang tưới vườn', icon: '💧', outdoor: true, anim: 'water' },
  knit: { name: 'Đang ngồi đan len', icon: '🧶', outdoor: true, anim: 'sit' },
  chat: { name: 'Đang tán gẫu bên giếng', icon: '💬', outdoor: true, anim: 'idle' },
  read: { name: 'Đang đọc sách', icon: '📖', outdoor: true, anim: 'sit' },
  coffee: { name: 'Đang uống cà phê', icon: '☕', anim: 'sit' },
  work: { name: 'Đang làm việc', icon: '🔨', anim: 'work' },
  serve: { name: 'Đang bán cà phê', icon: '☕', anim: 'idle' },
  fish: { name: 'Đang câu cá', icon: '🎣', outdoor: true, anim: 'fish' },
  play: { name: 'Đang chơi đùa', icon: '🎈', outdoor: true, anim: 'play' },
  watch: { name: 'Đang ngắm hoa', icon: '🌸', outdoor: true, anim: 'idle' },
  stroll: { name: 'Đang đi dạo ngắm biển', icon: '🌊', outdoor: true, anim: 'idle' },
  net: { name: 'Đang vá lưới', icon: '🕸️', anim: 'work' },
  fishsell: { name: 'Đang trông quầy cá', icon: '🐟', anim: 'idle' },
  lamp: { name: 'Đang trông đèn hải đăng', icon: '💡', anim: 'idle' },
  jars: { name: 'Đang hứng sương vào hũ', icon: '🫙', outdoor: true, anim: 'water' },
  sell: { name: 'Đang bán hoa khô', icon: '💐', anim: 'idle' },
  ledger: { name: 'Đang ghi sổ mưa', icon: '📒', outdoor: true, anim: 'sit' },
  // (GĐ23) Đảo Ngàn Hương
  brew: { name: 'Đang pha hương', icon: '⚗️', anim: 'work' },
  shopkeep: { name: 'Đang trông tiệm', icon: '🏪', anim: 'idle' },
  sniff: { name: 'Đang ngồi ngửi hoa', icon: '🌼', outdoor: true, anim: 'sit' },
  bees: { name: 'Đang chăm ong', icon: '🐝', outdoor: true, anim: 'work' },
  picktea: { name: 'Đang hái trà', icon: '🍃', outdoor: true, anim: 'water' },
  chase: { name: 'Đang chạy theo đàn ong', icon: '🐝', outdoor: true, anim: 'play' },
};

// Chỗ đứng / ngồi. node = điểm đường gần nhất (đi theo đường đá). rot = hướng nhìn (độ, 0 = về phía nam)
export const SPOTS = {
  well: { x: 1.3, z: 48.9, rot: 200, node: 'E' },
  bench_w: { x: -2.3, z: 49.7, rot: 60, node: 'W' },
  bench_e: { x: 2.3, z: 46.3, rot: 240, node: 'NE' },
  cafe_t: { x: 5.0, z: 53.4, rot: 230, node: 'd_cafe' },
  cafe_c: { x: 6.2, z: 52.6, rot: 230, node: 'd_cafe' },
  dock: { x: 0.4, z: 64.4, rot: 0, node: 'pier' },
  garden_tu: { x: -3.9, z: 59.1, rot: 120, node: 'd_tu' },
  porch_tu: { x: -5.1, z: 54.9, rot: 45, node: 'd_tu' },
  mai_garden: { x: -7.6, z: 40.6, rot: 100, node: 'd_mai' },
  workshop: { x: 8.4, z: 40.4, rot: 250, node: 'd_ba' },
  swing_su: { x: 11.4, z: 48.6, rot: 250, node: 'd_su' },
  plaza_s: { x: -0.6, z: 51.2, rot: 180, node: 'S' },
  fence: { x: 6.6, z: 8.2, rot: 300, node: 'm0' },
  shop_win: { x: 12.4, z: -1.3, rot: 190, node: 'e1' },
  // (GĐ22) Cồn Lặng
  co_pier: { x: -40.2, z: 16.4, rot: 0, node: 'co_pier' },
  co_pier2: { x: -41.9, z: 16.9, rot: 0, node: 'co_pier' },
  co_net: { x: -44.4, z: 9.4, rot: 120, node: 'co_c' },
  co_stall: { x: -35.2, z: 4.6, rot: 150, node: 'co_in' },
  door_luoi: { node: 'd_luoi', door: 'luoi' }, door_nhum: { node: 'd_nhum', door: 'nhum' },
  // (GĐ23) Đảo Ngàn Hương
  hg_counter: { x: -36.2, z: -29.8, rot: 55, node: 'hg_shop' },
  hg_bench: { x: -35.0, z: -34.0, rot: 60, node: 'd_nhai' },
  hg_work: { x: -40.0, z: -33.4, rot: 240, node: 'hg_shop' },
  hg_fair: { x: -45.6, z: -38.4, rot: 200, node: 'hg_neck' },
  hg_meadow: { x: -56.4, z: -45.4, rot: 90, node: 'hg_m' },
  hg_tea: { x: -53.6, z: -70.2, rot: 200, node: 'hg_t' },
  hg_tea2: { x: -57.8, z: -69.0, rot: 160, node: 'hg_t' },
  hg_hive: { x: -78.4, z: -39.4, rot: 20, node: 'hg_hv' },
  hg_hive2: { x: -76.0, z: -38.6, rot: 300, node: 'hg_hv' },
  hg_lan: { x: -74.4, z: -45.0, rot: 270, node: 'hg_fw' },
  hg_pond: { x: -72.4, z: -60.0, rot: 220, node: 'hg_pd' },
  hg_banyan: { x: -37.6, z: -61.0, rot: 180, node: 'hg_by' },
  hg_pier: { x: -30.6, z: -27.6, rot: 50, node: 'hg_b' },
  door_nhai: { node: 'd_nhai', door: 'nhai' }, door_que: { node: 'd_que', door: 'que' }, door_tra: { node: 'd_tra', door: 'tra' },
  // (GĐ21) Mũi Én
  en_light: { x: 66.6, z: -0.4, rot: 215, node: 'd_hai' },
  en_dock: { x: 52.4, z: 6.9, rot: 270, node: 'en_dock' },
  en_bench: { x: 60.2, z: 9.6, rot: 20, node: 'en_c' },
  en_stall: { x: 56.9, z: 7.4, rot: 110, node: 'd_sao' },
  en_jars: { x: 64.9, z: 9.6, rot: 150, node: 'd_trieu' },
  door_hai: { node: 'd_hai', door: 'hai' }, door_sao: { node: 'd_sao', door: 'sao' }, door_trieu: { node: 'd_trieu', door: 'trieu' },
  // cửa nhà (đi vào thì ẩn)
  door_tu: { node: 'd_tu', door: 'tu' }, door_duy: { node: 'd_duy', door: 'duy' }, door_mai: { node: 'd_mai', door: 'mai' },
  door_ba: { node: 'd_ba', door: 'ba' }, door_su: { node: 'd_su', door: 'su' }, door_cafe: { node: 'd_cafe', door: 'cafe' },
  door_school: { node: 'd_school', door: 'school' },
};

// Lịch sinh hoạt: [giờ bắt đầu, chỗ, việc]. Giờ có thể lẻ (6.5 = 6:30). Chỗ 'home' = nhà của người đó.
export const SCHEDULES = {
  ba_tu: [[0, 'home', 'sleep'], [6, 'garden_tu', 'water'], [8.5, 'porch_tu', 'knit'], [11, 'home', 'home'], [14, 'bench_w', 'knit'], [16.5, 'well', 'chat'], [18, 'home', 'home'], [21, 'home', 'sleep']],
  anh_duy: [[0, 'home', 'sleep'], [6, 'home', 'home'], [7, 'door_school', 'teach'], [11.5, 'cafe_t', 'coffee'], [13, 'door_school', 'teach'], [16.5, 'fence', 'watch'], [18, 'bench_e', 'read'], [20, 'home', 'home'], [22.5, 'home', 'sleep']],
  co_mai: [[0, 'home', 'sleep'], [6, 'mai_garden', 'water'], [7, 'door_school', 'teach'], [11.5, 'home', 'home'], [13, 'door_school', 'teach'], [16.5, 'well', 'chat'], [18.5, 'cafe_t', 'coffee'], [20, 'home', 'home'], [22, 'home', 'sleep']],
  be_su: [[0, 'home', 'sleep'], [7, 'door_school', 'study'], [11, 'home', 'home'], [13, 'swing_su', 'play'], [15.5, 'plaza_s', 'play'], [17, 'shop_win', 'watch'], [18.5, 'home', 'home'], [20.5, 'home', 'sleep']],
  co_ngan: [[0, 'home', 'sleep'], [6, 'cafe_c', 'serve'], [12, 'home', 'home'], [13.5, 'cafe_c', 'serve'], [17, 'dock', 'stroll'], [18.5, 'cafe_c', 'serve'], [21, 'home', 'home'], [22.5, 'home', 'sleep']],
  // (GĐ22) Cồn Lặng
  chu_luoi: [[0, 'home', 'sleep'], [4.5, 'co_pier', 'fish'], [9, 'co_net', 'net'], [12, 'home', 'home'], [14, 'co_net', 'net'], [17, 'co_pier', 'fish'], [20.5, 'home', 'home'], [22, 'home', 'sleep']],
  nhum: [[0, 'home', 'sleep'], [6, 'co_pier2', 'fish'], [9.5, 'co_stall', 'fishsell'], [12.5, 'home', 'home'], [14, 'co_stall', 'fishsell'], [17.5, 'co_pier2', 'fish'], [19.5, 'home', 'home'], [21, 'home', 'sleep']],
  // (GĐ23) Đảo Ngàn Hương — Sen và bé Mật ở chung nhà nên dùng cửa nhà (door_…) thay cho 'home'
  ba_nhai: [[0, 'home', 'sleep'], [6.5, 'hg_work', 'brew'], [9, 'hg_bench', 'sniff'], [12, 'home', 'home'], [14, 'hg_work', 'brew'], [16.5, 'hg_meadow', 'stroll'], [18.5, 'home', 'home'], [21, 'home', 'sleep']],
  sen: [[0, 'door_nhai', 'sleep'], [6, 'hg_counter', 'shopkeep'], [12, 'door_nhai', 'home'], [13, 'hg_counter', 'shopkeep'], [18, 'hg_pier', 'stroll'], [19.5, 'door_nhai', 'home'], [22, 'door_nhai', 'sleep']],
  ong_que: [[0, 'home', 'sleep'], [5, 'hg_hive', 'bees'], [10, 'hg_lan', 'work'], [12, 'home', 'home'], [14, 'hg_hive', 'bees'], [17, 'hg_banyan', 'watch'], [19, 'home', 'home'], [21, 'home', 'sleep']],
  chi_tra: [[0, 'home', 'sleep'], [5, 'hg_tea', 'picktea'], [11, 'home', 'home'], [13.5, 'hg_tea', 'picktea'], [17, 'hg_fair', 'chat'], [19, 'home', 'home'], [21.5, 'home', 'sleep']],
  be_mat: [[0, 'door_tra', 'sleep'], [6.5, 'hg_hive2', 'chase'], [9, 'hg_tea2', 'play'], [11.5, 'door_tra', 'home'], [13.5, 'hg_pond', 'play'], [16, 'hg_hive2', 'chase'], [18.5, 'door_tra', 'home'], [20.5, 'door_tra', 'sleep']],
  // (GĐ21) Mũi Én
  ong_hai: [[0, 'en_light', 'lamp'], [5.5, 'home', 'sleep'], [10, 'en_dock', 'fish'], [13, 'home', 'home'], [15, 'en_bench', 'read'], [17.5, 'en_light', 'lamp']],
  trieu: [[0, 'home', 'sleep'], [5.5, 'en_jars', 'jars'], [9, 'en_bench', 'ledger'], [11.5, 'home', 'home'], [13.5, 'en_dock', 'stroll'], [16.5, 'en_jars', 'jars'], [19.5, 'home', 'home'], [22, 'home', 'sleep']],
  ba_sao: [[0, 'home', 'sleep'], [6.5, 'en_stall', 'sell'], [12, 'home', 'home'], [14, 'en_stall', 'sell'], [18.5, 'en_bench', 'chat'], [20, 'home', 'home'], [21.5, 'home', 'sleep']],
  ong_ba: [[0, 'home', 'sleep'], [5, 'dock', 'fish'], [8, 'workshop', 'work'], [11.5, 'home', 'home'], [13, 'workshop', 'work'], [16, 'fence', 'watch'], [17.5, 'dock', 'fish'], [19, 'home', 'home'], [21, 'home', 'sleep']],
};

// Đường đi (các điểm nối nhau). stone: true = lát đá.
export const NODES = {
  m0: { x: 7.6, z: 9.0 }, m1: { x: 6.2, z: 16.5 }, br_n: { x: 0.6, z: 22.4 }, br_s: { x: 0.6, z: 35.8 }, entry: { x: 0.6, z: 39.8 }, // (0.29) qua cầu dây văng
  e0: { x: 12.8, z: 7.6 }, e1: { x: 13.0, z: 1.2 }, // vòng qua đất của Cô Ngân
  N: { x: 0, z: 44 }, NE: { x: 2.9, z: 45.1 }, E: { x: 4, z: 48 }, SE: { x: 2.9, z: 50.9 },
  S: { x: 0, z: 52 }, SW: { x: -2.9, z: 50.9 }, W: { x: -4, z: 48 }, NW: { x: -2.9, z: 45.1 },
  s1: { x: 0, z: 57 }, pier: { x: 0, z: 60.6 },
  d_tu: { x: -5.0, z: 55.2 }, d_duy: { x: -7.5, z: 45.6 }, d_mai: { x: -3.9, z: 40.4 }, d_ba: { x: 4.8, z: 40.3 },
  d_su: { x: 7.5, z: 46 }, d_cafe: { x: 5.9, z: 53.5 }, d_school: { x: -9.4, z: 51 },
  // (GĐ22) Cồn Lặng
  co_in: { x: -32.2, z: 6.2 }, co_c: { x: -39.6, z: 7.6 }, co_pier: { x: -41, z: 15.6 }, d_luoi: { x: -41.6, z: 2.0 }, d_nhum: { x: -34.6, z: 12.2 },
  // (GĐ23) Đảo Ngàn Hương
  hg_b: { x: -30.2, z: -27.2 }, hg_shop: { x: -35.2, z: -29.6 }, d_nhai: { x: -34.4, z: -34.6 }, hg_neck: { x: -44.4, z: -38.0 },
  hg_m: { x: -55, z: -47.2 }, hg_fw: { x: -72.4, z: -44.4 }, hg_hv: { x: -77.0, z: -40.8 }, d_que: { x: -82.6, z: -45.0 },
  hg_pd: { x: -71.4, z: -58.6 }, hg_t: { x: -55.2, z: -66.2 }, d_tra: { x: -60.6, z: -67.2 }, hg_by: { x: -38.8, z: -58.8 },
  // (GĐ21) Mũi Én
  en_dock: { x: 53.2, z: 6.2 }, en_c: { x: 60.4, z: 6.2 }, en_n: { x: 62.6, z: -1.6 },
  d_hai: { x: 64.6, z: -1.4 }, d_sao: { x: 56.4, z: 8.9 }, d_trieu: { x: 65.4, z: 11.2 },
};
export const EDGES = [
  ['m0', 'm1', true], ['m1', 'br_n', true], ['br_n', 'br_s', false], ['br_s', 'entry', true], ['entry', 'N', true], ['m0', 'e0', false], ['e0', 'e1', false],
  ['N', 'NE', true], ['NE', 'E', true], ['E', 'SE', true], ['SE', 'S', true], ['S', 'SW', true], ['SW', 'W', true], ['W', 'NW', true], ['NW', 'N', true],
  ['S', 's1', true], ['s1', 'pier', true],
  ['SW', 'd_tu', true], ['W', 'd_duy', true], ['NW', 'd_mai', true], ['entry', 'd_mai', true], ['NE', 'd_ba', true], ['entry', 'd_ba', true],
  ['E', 'd_su', true], ['SE', 'd_cafe', true], ['W', 'd_school', true], ['SW', 'd_school', false],
  // (GĐ22) Cồn Lặng
  ['co_in', 'co_c', true], ['co_c', 'co_pier', true], ['co_c', 'd_luoi', true], ['co_in', 'd_nhum', true],
  // (GĐ23) Đảo Ngàn Hương
  ['hg_b', 'hg_shop', true], ['hg_shop', 'd_nhai', true], ['hg_shop', 'hg_neck', true], ['hg_neck', 'hg_m', true], ['hg_m', 'hg_fw', true],
  ['hg_fw', 'hg_hv', false], ['hg_fw', 'd_que', false], ['hg_m', 'hg_pd', false], ['hg_m', 'hg_t', true], ['hg_t', 'd_tra', true], ['hg_m', 'hg_by', false],
  // (GĐ21) Mũi Én
  ['en_dock', 'en_c', true], ['en_c', 'en_n', true], ['en_n', 'd_hai', true], ['en_c', 'd_sao', true], ['en_c', 'd_trieu', true],
];

// Câu chào khi chạm vào dân làng — {self}: cách tự xưng của họ. Chọn ngẫu nhiên theo buổi / thời tiết.
export const LINES = {
  ba_tu: {
    any: ['Con đến chơi đấy à? Ngồi xuống đây bà kể chuyện cho nghe.', 'Hoa ở tiệm con năm nay đẹp hơn hẳn đấy!', 'Bà đang đan cái khăn cho đứa cháu ở thành phố.'],
    morning: ['Sáng sớm tưới rau xong là bà thấy khỏe cả ngày.'], evening: ['Chiều rồi, gió biển mát quá con ạ.'], rain: ['Mưa thế này bà chỉ muốn ngồi đan len uống trà gừng.'],
  },
  anh_duy: {
    any: ['Chào bạn! Hôm nay lớp mình học phân số đấy.', 'Bạn có biết... cô Mai thích hoa gì không? À, mình hỏi cho vui thôi!', 'Một bông hoa 5 cánh, mười bông là 50 cánh — toán học ở khắp nơi!'],
    morning: ['Sắp vào giờ dạy rồi, mình đi đây!'], evening: ['Đọc sách ở quảng trường lúc chiều là thích nhất.'], rain: ['Mưa rồi, học trò lại được nghỉ ra chơi trong lớp.'],
  },
  co_mai: {
    any: ['"Hoa nở trong vườn, thơ nở trong tim" — câu này mình mới nghĩ ra đó!', 'Giàn hoa giấy nhà mình năm nay nở rực luôn.', 'Thầy Duy dạo này hay mua hoa ghê... không biết tặng ai nhỉ?'],
    morning: ['Tưới hoa xong mình đi dạy đây, chúc bạn một ngày vui!'], evening: ['Cà phê chiều ở quán Mây là "đặc sản" của làng mình.'], rain: ['Trời mưa hợp để làm thơ ghê.'],
  },
  be_su: {
    any: ['Chị ơi, hoa của chị đẹp nhất đảo luôn!', 'Su đang để dành tiền mua hoa cho mẹ nè.', 'Hôm nay Su được cô Mai khen viết chữ đẹp đó!'],
    morning: ['Su đi học đây, chị ở nhà nhớ tưới hoa nha!'], evening: ['Su đứng ngắm tiệm hoa một xíu thôi rồi về.'], rain: ['Mưa rồi, Su không ra chơi xích đu được...'],
  },
  co_ngan: {
    any: ['Ghé quán Mây làm ly cà phê muối không? Cô mời!', 'Quán cô thích cắm hoa đồng nội, mộc mạc mà xinh.', 'Ngồi đây nghe sóng biển là quên hết mệt mỏi.'],
    morning: ['Mẻ cà phê đầu tiên trong ngày thơm nhất đấy.'], evening: ['Chiều nào cô cũng ra cầu tàu ngắm hoàng hôn một lúc.'], rain: ['Mưa thế này khách vào trú mưa đông lắm.'],
  },
  chu_luoi: {
    any: ['Muốn gì.', 'Cá bến này sáng với chiều mới ăn mồi. Trưa câu chỉ tổ phí.', 'Lưới phải vá hoài. Không vá là nó thủng.'],
    morning: ['Triều đang xuống. Ra rặng đá thì coi chừng trơn.'], evening: ['Tối rồi. Về bên kia đi.'], rain: ['Mưa thì cá lên. Mà mày ướt thì ráng chịu.'],
  },
  nhum: {
    any: ['Chị câu được con gì rồi? Cho cháu ghi vô sổ với!', 'Mồi cháu bán rẻ nhất vùng đó. Tại cả vùng có mình cháu bán.', 'Bên ngoài sương có gì nữa hả chị? Kể cháu nghe đi.'],
    morning: ['Sáng sớm cá ăn mồi dữ lắm, chị quăng lẹ đi!'], evening: ['Chiều rồi, cháu ra bến câu với ông đây.'], rain: ['Mưa trong sương nghe như ai rải gạo á chị.'],
  },
  ba_nhai: {
    any: ['Cháu ngửi thử cái này đi. Thơm không? Bà quên mất nó là hoa gì rồi.', 'Nhài phải hái lúc sương còn đọng, để nắng lên là bay hết hồn hoa.', 'Cháu ăn cơm chưa? Bà để phần cháu chén chè.'],
    morning: ['Sáng nào bà cũng ra vườn đếm hoa nhài. Đếm hoài mà không nhớ hôm qua bao nhiêu.'], evening: ['Chiều rồi. Hình như bà đang đợi ai đó... mà bà quên mất là ai.'], rain: ['Mưa làm hoa thơm hơn đó cháu. Mưa rửa sạch hết mùi khác đi.'],
  },
  sen: {
    any: ['Chị cần gì? Em đang bận.', 'Bà em mà có hỏi chị là ai, chị cứ trả lời lại. Ngày nào bà cũng hỏi.', 'Kệ hàng trống là em lo. Chị có nguyên liệu thì làm thêm giùm em.'],
    morning: ['Sáng nay bà dậy sớm, tưởng hôm nay là ngày đi học của em. Em mười bảy tuổi rồi.'], evening: ['Em ra cuối cầu ngồi chút. Một chút thôi.'], rain: ['Mưa thì khách ít. Em ngồi gói trà cho đỡ buồn.'],
  },
  ong_que: {
    any: ['Ong nó biết người. Ai hiền nó không đốt.', 'Mật năm nay ngọt. Hoa cà phê bên kia rừng nở sớm.', 'Đừng hỏi tôi chuyện tiệm bên đó.'],
    morning: ['Ong dậy sớm hơn người. Tôi phải dậy sớm hơn ong.'], evening: ['Chiều tôi hay ra gốc đa ngồi. Ở đó gió thổi ngược về phía bến.'], rain: ['Mưa thì ong ở trong tổ. Tôi cũng ở trong lán.'],
  },
  chi_tra: {
    any: ['Hái trà là phải nhẹ tay. Búp non như con nít, mạnh tay là dập.', 'Con Sen nó cứng đầu y như bà nó hồi trẻ.', 'Em ghé đồi chị lấy trà nè, chị để phần ngon nhất.'],
    morning: ['Trà hái sáng sớm mới thơm. Trưa nắng là lá mệt rồi.'], evening: ['Chiều chị ra chợ ngồi buôn chuyện chút cho vui.'], rain: ['Mưa thì nghỉ hái, ở nhà vò trà.'],
  },
  be_mat: {
    any: ['Chị ơi, con ong này tên Bông. Em đặt đó!', 'Em hái được ba búp trà, mẹ khen em giỏi.', 'Chị có biết ong bay cao nhất là tới đâu không?'],
    morning: ['Ong đi làm rồi, em đi theo nè!'], evening: ['Mẹ kêu em về ăn cơm mà ong chưa về tổ hết.'], rain: ['Mưa rồi, ong ở nhà, em cũng ở nhà...'],
  },
  ong_hai: {
    any: ['Thuyền từ Đảo Mây sang đấy à? Lâu lắm rồi bến này mới có thuyền lạ.', 'Đèn thì phải sáng. Người đi biển không cần biết ai thắp, chỉ cần biết còn có chỗ để về.', 'Một trăm hai mươi bậc. Ông đếm mỗi tối, chưa lần nào thiếu.'],
    morning: ['Sáng ra ông mới chợp mắt được một lúc. Đèn có người trông rồi thì mới yên tâm ngủ.'], evening: ['Sắp tới giờ lên đèn rồi.'], rain: ['Sương dày thế này, đèn càng phải sáng.'],
  },
  trieu: {
    any: ['Hôm nay cháu ghi sổ rồi: "Sương. Không mưa." Như mọi hôm.', 'Một hũ sương đầy mất ba đêm. Cháu có ba trăm mười hai cái hũ đó chị!', 'Ông nội cháu bảo mưa thật có mùi. Mùi đất. Chị ngửi bao giờ chưa?'],
    morning: ['Sáng sớm là lúc sương đậu nhiều nhất. Cháu phải đi gom hũ đây.'], evening: ['Chiều cháu hay ra bến ngồi. Biết đâu có thuyền.'], rain: ['Sương mù đặc quá, hũ nào cũng đầy nhanh hơn!'],
  },
  ba_sao: {
    any: ['Hoa khô không héo được nữa, đó là cái hay của nó. Mà cũng là cái buồn của nó.', 'Mua thì mua, không mua thì đứng ngắm cũng được. Ở đây có mấy ai đâu mà đuổi.', 'Cô từ Đảo Mây sang hả? Bên đó hoa còn nở tươi à? Hừm.'],
    morning: ['Sáng nào tôi cũng bày sạp. Thói quen thôi.'], evening: ['Dọn sạp xong ra ghế ngồi một lúc cho mát.'], rain: ['Sương ẩm thế này hoa khô dễ mốc lắm.'],
  },
  ong_ba: {
    any: ['Hừm... cái quầy hoa ông đóng cho cháu vẫn chắc chứ?', 'Gỗ tốt phải phơi đủ nắng mới bền, cũng như hoa phải đủ nước.', 'Câu cá cần kiên nhẫn. Trồng hoa cũng thế, cháu ạ.'],
    morning: ['Sáng nay cá cắn câu khá đấy.'], evening: ['Chiều chiều ông lại ra cầu tàu thả câu.'], rain: ['Mưa thì nghỉ câu, ở nhà mài đục.'],
  },
};
