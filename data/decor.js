// =============================================================
//  ĐỒ TRANG TRÍ — đặt TỰ DO quanh nông trại, tiệm hoa, khu chợ (GĐ10)
//  beauty : điểm xinh xắn (bạn bè thấy khi ghé thăm)
//  size   : bán kính chỗ chiếm trên mặt đất (đơn vị 3D) — 2 món không được đè lên nhau
//  event  : đồ sự kiện, chỉ BÁN trong thời gian của sự kiện (DECOR_EVENTS bên dưới, theo NGÀY THẬT) — mua rồi thì giữ mãi
//  xmasBox: đồ chỉ có trong 🎄 Hộp Giáng Sinh (Vận May) — giá trị là bậc hiếm: uncommon | rare | legend
//  luck   : đồ chỉ có ở 🍀 Vận May (không bán ở Chợ, mỗi món chỉ có 1 cái)
//  weekly : quà sự kiện tuần (không bán ở Chợ)
// =============================================================
export const DECOR = {
  fishtank: { name: 'Bể cá cảnh', icon: '🐠', price: 4000, level: 20, beauty: 12, size: 0.8 }, // (GĐ22) cá bơi vòng quanh trong bể
  bench: { name: 'Ghế gỗ', icon: '🪑', price: 240, level: 1, beauty: 2, size: 0.8 },
  pot: { name: 'Chậu hoa to', icon: '🪴', price: 160, level: 1, beauty: 1, size: 0.45 },
  lantern: { name: 'Đèn lồng', icon: '🏮', price: 300, level: 2, beauty: 2, size: 0.55 },
  mailbox: { name: 'Hòm thư', icon: '📮', price: 200, level: 2, beauty: 1, size: 0.4 },
  birdhouse: { name: 'Nhà chim', icon: '🐦', price: 360, level: 3, beauty: 3, size: 0.45 },
  swing: { name: 'Xích đu', icon: '🎠', price: 800, level: 3, beauty: 5, size: 1.0 },
  bunny: { name: 'Tượng thỏ', icon: '🐰', price: 600, level: 4, beauty: 4, size: 0.45 },
  teaset: { name: 'Bàn trà', icon: '🍵', price: 700, level: 4, beauty: 4, size: 1.15 },
  windmill: { name: 'Cối xay gió', icon: '🌬️', price: 1400, level: 5, beauty: 7, size: 0.75 },
  fountain: { name: 'Đài phun nước', icon: '⛲', price: 1800, level: 6, beauty: 9, size: 1.15 },
  arch: { name: 'Cổng hoa hồng', icon: '💒', price: 1300, level: 5, beauty: 6, size: 1.15 },
  balloon: { name: 'Khinh khí cầu', icon: '🎈', price: 3000, level: 8, beauty: 12, size: 1.0 },

  // ---- 🎃 Lễ hội Bí Ngô (Halloween) ----
  pumpkin: { name: 'Đèn bí ngô', icon: '🎃', price: 180, level: 1, beauty: 2, size: 0.5, event: 'pumpkin' },
  candles: { name: 'Chùm nến ma', icon: '🕯️', price: 220, level: 1, beauty: 2, size: 0.4, event: 'pumpkin' },
  ghost: { name: 'Bù nhìn ma', icon: '👻', price: 440, level: 2, beauty: 3, size: 0.55, event: 'pumpkin' },
  grave: { name: 'Bia mộ dễ thương', icon: '🪦', price: 320, level: 2, beauty: 2, size: 0.5, event: 'pumpkin' },
  bats: { name: 'Cột dơi bay', icon: '🦇', price: 520, level: 3, beauty: 3, size: 0.5, event: 'pumpkin' },
  cauldron: { name: 'Nồi phù thủy', icon: '🧪', price: 760, level: 3, beauty: 4, size: 0.7, event: 'pumpkin' },
  web: { name: 'Cổng mạng nhện', icon: '🕸️', price: 900, level: 4, beauty: 5, size: 1.1, event: 'pumpkin' },
  pumpkinhouse: { name: 'Nhà bí ngô', icon: '🏚️', price: 2400, level: 5, beauty: 10, size: 1.35, event: 'pumpkin' },

  // ---- 🎄 Giáng Sinh (0.29.6): bán ở Chợ 1/12–31/12 ----
  xtree_small: { name: 'Cây thông nhỏ', icon: '🎄', price: 480, level: 1, beauty: 4, size: 0.6, event: 'xmas' },
  snowman: { name: 'Người tuyết', icon: '⛄', price: 420, level: 1, beauty: 3, size: 0.55, event: 'xmas' },
  giftpile: { name: 'Chồng hộp quà', icon: '🎁', price: 260, level: 1, beauty: 2, size: 0.55, event: 'xmas' },
  candycane: { name: 'Cột kẹo gậy', icon: '🍭', price: 220, level: 1, beauty: 2, size: 0.4, event: 'xmas' },
  wreath: { name: 'Vòng nguyệt quế có đèn', icon: '🎍', price: 380, level: 2, beauty: 3, size: 0.45, event: 'xmas' },
  xlights: { name: 'Cổng đèn dây', icon: '💡', price: 900, level: 3, beauty: 5, size: 1.1, event: 'xmas' },
  candles_xmas: { name: 'Vòng nến Giáng Sinh', icon: '🕯️', price: 320, level: 1, beauty: 2, size: 0.5, event: 'xmas' },
  // ---- 🎄 chỉ có trong Hộp Giáng Sinh ----
  xlantern: { name: 'Đèn ngôi sao xoay', icon: '🌟', price: 0, level: 1, beauty: 6, size: 0.5, xmasBox: 'uncommon' },
  bellarch: { name: 'Cổng chuông bạc', icon: '🔔', price: 0, level: 1, beauty: 8, size: 1.1, xmasBox: 'uncommon' },
  reindeer: { name: 'Tuần lộc mũi đỏ', icon: '🦌', price: 0, level: 1, beauty: 10, size: 0.8, xmasBox: 'rare' },
  sleigh: { name: 'Xe trượt tuyết', icon: '🛷', price: 0, level: 1, beauty: 10, size: 1.0, xmasBox: 'rare' },
  gingerhouse: { name: 'Nhà bánh gừng', icon: '🏠', price: 0, level: 1, beauty: 10, size: 0.9, xmasBox: 'rare' },
  snowglobe: { name: 'Quả cầu tuyết khổng lồ', icon: '🔮', price: 0, level: 1, beauty: 12, size: 0.6, xmasBox: 'rare' },
  xtree_big: { name: 'Cây thông Noel lớn', icon: '🎄', price: 0, level: 1, beauty: 18, size: 1.1, xmasBox: 'legend' },
  santa_statue: { name: 'Tượng Ông Già Noel vẫy tay', icon: '🎅', price: 0, level: 1, beauty: 18, size: 0.6, xmasBox: 'legend' },

  // ---- 🍀 Vận May (GĐ15) ----
  clover: { name: 'Tượng cỏ bốn lá', icon: '🍀', price: 0, level: 1, beauty: 8, size: 0.6, luck: true },
  luckycat: { name: 'Mèo vẫy tay', icon: '🐱', price: 0, level: 1, beauty: 8, size: 0.55, luck: true },
  starlamp: { name: 'Đèn ngôi sao', icon: '⭐', price: 0, level: 1, beauty: 10, size: 0.6, luck: true },

  // ---- 📅 Sự kiện tuần (GĐ18): quà mốc cuối, không bán ở Chợ ----
  flowercart: { name: 'Xe hoa sự kiện', icon: '🛒', price: 0, level: 1, beauty: 12, size: 0.9, weekly: true },
  trophy: { name: 'Cúp vàng sự kiện', icon: '🏆', price: 0, level: 1, beauty: 12, size: 0.55, weekly: true },
  carousel: { name: 'Đu quay hoa mini', icon: '🎠', price: 0, level: 1, beauty: 14, size: 1.0, weekly: true },
  // ---- 🎡 Khu Vui Chơi (GĐ26): đổi bằng 🪙 Xu Vui, không bán ở Chợ ----
  fun_teddy: { name: 'Gấu bông khổng lồ', icon: '🧸', price: 0, level: 1, beauty: 6, size: 0.6, fun: true },
  fun_balloons: { name: 'Chùm bóng bay', icon: '🎈', price: 0, level: 1, beauty: 5, size: 0.45, fun: true },
};

// Sự kiện bán đồ theo mùa
export const DECOR_EVENTS = {
  // real: cửa sổ bán theo NGÀY THẬT (giờ Việt Nam), lặp lại mỗi năm. Đổi ngày ở đây là đủ.
  pumpkin: { name: 'Lễ hội Bí Ngô', icon: '🎃', real: { from: [10, 1], to: [12, 31] }, desc: 'Đồ Halloween bán từ 1/10 tới hết 31/12. Mua rồi thì giữ mãi, đặt lúc nào cũng được.' },
  xmas: { name: 'Giáng Sinh', icon: '🎄', real: { from: [12, 1], to: [12, 31] }, desc: 'Đồ Giáng Sinh bán từ 1/12 tới hết 31/12. Thêm nhiều món độc quyền trong 🎄 Hộp Giáng Sinh ở 🍀 Vận May.' },
};

// Luật đặt đồ tự do
export const DECOR_RULES = {
  grid: 0.5,          // đồ bám theo lưới 0,5 ô cho thẳng hàng
  rotateStep: 45,     // mỗi lần bấm "Xoay" quay bao nhiêu độ
  maxPlaced: 60,      // tối đa bao nhiêu món đặt cùng lúc
  islandMargin: 1.6,  // cách mép đảo tối thiểu
  pathMargin: 0.55,   // cách đường đá tối thiểu (để khách và nhân vật đi lại)
};

// Vị trí cố định của bản cũ (GĐ8–9) — chỉ dùng để chuyển save cũ sang kiểu đặt tự do
export const LEGACY_SLOTS = [
  { id: 'f1', zone: 'farm', x: -7.4, z: 8.6 }, { id: 'f2', zone: 'farm', x: -3.0, z: 9.0 },
  { id: 'f3', zone: 'farm', x: 1.8, z: 9.0 }, { id: 'f4', zone: 'farm', x: 6.6, z: 8.2 },
  { id: 'f5', zone: 'farm', x: 7.2, z: 3.2 }, { id: 'f6', zone: 'farm', x: 7.0, z: -2.0 },
  { id: 'f7', zone: 'farm', x: -3.6, z: -4.6 }, { id: 'f8', zone: 'farm', x: 3.4, z: -4.8 },
  { id: 's1', zone: 'shop', x: 7.2, z: -3.4 }, { id: 's2', zone: 'shop', x: 14.6, z: -3.8 },
  { id: 's3', zone: 'shop', x: 15.2, z: -8.4 }, { id: 's4', zone: 'shop', x: 7.0, z: -8.6 },
];
