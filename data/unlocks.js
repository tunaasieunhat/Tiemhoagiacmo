// =============================================================
//  🔓 MỞ TÍNH NĂNG THEO CẤP (0.29) — xếp lại để người mới không bị ngợp
//  Mỗi tính năng: lên đúng cấp (và đủ dấu cốt truyện nếu có `flag`) thì nút hiện ra + bảng giới thiệu có video.
//    level : cấp mở · flag: dấu cốt truyện cần có (vd thuyền đi Mũi Én) · acts: các nút data-act bị ẩn khi chưa mở
//    video : clip ngắn trong public/ (để '' nếu không có) · try: nút "Thử ngay" bấm vào data-act nào
//  Đổi cấp ở đây là đủ — nút, Nhà Lai Tạo, Đời sống làng đều xét theo bảng này (game.featureOpen). Riêng Khu Vui Chơi đi cùng cốt truyện.
//  (0.29.2) Giãn mốc: mỗi tính năng cách nhau ~2 cấp (tới cấp 21). Save cũ (đã chơi trước 0.29) giữ mọi tính năng như trước.
// =============================================================

export const FEATURES = [
  { id: 'farm', level: 1, icon: '🌱', name: 'Nông trại', acts: ['go-farm'], video: 'features/farm.mp4', try: 'go-farm',
    desc: 'Xới đất, gieo hạt, tưới nước, bón phân rồi thu hoạch hoa. Hoa nở đúng lúc sẽ tươi và nhiều sao hơn.' },
  { id: 'shop', level: 1, icon: '🏪', name: 'Tiệm hoa', acts: ['go-shop'], video: 'features/shop.mp4', try: 'go-shop',
    desc: 'Khách tới hỏi mua cành lẻ hoặc bó hoa. Chọn đúng loài, màu, ý nghĩa để khách vui và trả thêm tiền bo.' },
  { id: 'market', level: 1, icon: '🧺', name: 'Khu Chợ', acts: ['go-market'], video: 'features/market.mp4', try: 'go-market',
    desc: 'Mua hạt giống, phân bón, đồ bảo vệ; bán sỉ hoa thừa; mua thêm lô đất và nâng cấp dụng cụ.' },
  { id: 'village', level: 1, icon: '🏘️', name: 'Làng Hoa', acts: ['go-village'], video: 'features/village.mp4', try: 'go-village',
    desc: 'Đi qua Cầu Mây sang Làng Hoa: trò chuyện, tặng hoa, nhận việc nhờ của dân làng. Cốt truyện bắt đầu từ đây.' },
  { id: 'quests', level: 1, icon: '📋', name: 'Nhiệm vụ', acts: ['quests'], video: 'features/quests.mp4', try: 'quests',
    desc: 'Mỗi ngày & mỗi tuần có nhiệm vụ mới. Làm xong nhận tiền, XP và phân bón.' },
  { id: 'luck', level: 3, icon: '🍀', name: 'Vận May', acts: ['luck'], video: 'features/luck.mp4', try: 'luck',
    desc: 'Dùng vé may mắn (nhận mỗi ngày, lên cấp, làm nhiệm vụ) để mở gói quà: hạt hiếm, đồ trang trí, Cây Vận May.' },
  { id: 'manage', level: 5, icon: '🗓️', name: 'Sổ quản lý', acts: ['manage'], video: 'features/manage.mp4', try: 'manage',
    desc: 'Kế hoạch hôm nay, lịch tuần, điểm danh & Sổ thưởng mùa. Về sau còn có tiệc, chi nhánh và nhân viên.' },
  { id: 'decor', level: 7, icon: '🎨', name: 'Trang trí', acts: ['decor-mode'], video: 'features/decor.mp4', try: 'decor-mode',
    desc: 'Đặt ghế, đèn, đài phun… khắp đảo. Đảo càng đẹp càng hút khách.' },
  { id: 'lab', level: 9, icon: '🧬', name: 'Nhà Lai Tạo', acts: ['go-lab'], video: 'features/lab.mp4', try: 'go-lab', 
    desc: 'Lai 2 cành hoa để ra màu mới hiếm hơn, bán được giá cao hơn.' },
  { id: 'friends', level: 11, icon: '👥', name: 'Bạn bè', acts: ['friends'], video: 'features/friends.mp4', try: 'friends',
    desc: 'Kết bạn, thăm nông trại của nhau, tặng quà mỗi ngày (cần đăng nhập).' },
  { id: 'life', level: 13, icon: '👪', name: 'Đời sống làng', acts: ['life'], video: 'features/life.mp4', try: 'life', 
    desc: 'Dân làng có cuộc sống riêng: làm mai, hòa giải bằng hoa, quyết định chuyện làng và nhận học trò.' },
  { id: 'rank', level: 15, icon: '🏆', name: 'Xếp hạng & Cuộc thi', acts: ['rank'], video: 'features/rank.mp4', try: 'rank',
    desc: 'Thi cắm hoa mỗi tuần với người chơi khác và leo bảng xếp hạng.' },
  { id: 'style', level: 17, icon: '🎀', name: 'Phong cách', acts: ['style'], video: 'features/style.mp4', try: 'style',
    desc: 'Tủ đồ thay trang phục, nuôi thú cưng và ấp trứng.' },
  { id: 'garden', level: 19, icon: '🌿', name: 'Vườn ươm', acts: ['garden'], video: 'features/garden.mp4', try: 'garden',
    desc: 'Giữ giống hoa 3★ thành dòng có gen riêng, lai dòng, chỉnh độ chua của đất, nuôi ong và chim.' },
  { id: 'econ', level: 21, icon: '📈', name: 'Chợ & Quần đảo', acts: ['econ'], video: 'features/econ.mp4', try: 'econ',
    desc: 'Giá hoa lên xuống mỗi ngày, tin đồn báo trước, và các đảo cần hàng — giao đều để đảo phát triển.' },
  { id: 'fun', level: 14, icon: '🎡', name: 'Khu Vui Chơi', acts: ['go-fun'], video: 'features/fun.mp4', try: 'go-fun', // (đi cùng FUN_RULES.storyNeed.level trong data/fun.js và need.level chương f1 trong data/storyFun.js)
    desc: 'Đu quay, quầy trò chơi, quầy ăn vặt — Thứ Bảy 18–22 giờ là đêm lễ hội.' },
  { id: 'sail', level: 1, flag: 'boat_ready', icon: '⛵', name: 'Ra khơi', acts: ['go-en'], video: 'features/sail.mp4', try: 'go-en',
    desc: 'Thuyền đã sẵn sàng: ra Mũi Én — hòn đảo sương mù phía đông với hoa chịu mặn.' },
];

export const UNLOCK_RULES = {
  delaySeconds: 1.5,   // lên cấp xong bao lâu thì hiện bảng giới thiệu (sau bảng "Lên cấp")
};
