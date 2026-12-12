// =============================================================
//  BỘ ĐIỀU KHIỂN GAME: nối dữ liệu (save) <-> logic <-> đồ họa <-> giao diện
// =============================================================
import * as THREE from 'three';
import { TIME, STARTER, GRAPHICS } from '../data/config.js';
import { FLOWERS, FLOWER_IDS, NORMAL_FLOWER_IDS } from '../data/flowers.js';
import { PAPERS, RIBBONS } from '../data/wrapping.js';
import * as shop from './systems/shop.js';
import { CustomersView } from './render/customers.js';
import * as progression from './systems/progression.js';
import * as market from './systems/market.js';
import { XP } from '../data/levels.js';
import * as weather from './systems/weather.js';
import * as calendar from './systems/calendar.js';
import { dayOf } from './systems/calendar.js';
import { WEATHER, DISEASES } from '../data/seasons.js';
import { SeasonVisuals } from './render/seasonVisuals.js';
import { WeatherFx } from './render/weatherFx.js';
import * as variants from './systems/variants.js';
import * as notebook from './systems/notebook.js';
import * as breeding from './systems/breeding.js';
import * as regulars from './systems/regulars.js';
import * as talesSys from './systems/tales.js';
import * as gardenSys from './systems/garden.js';
import * as econ from './systems/economy.js';
import * as lifeSys from './systems/life.js';
import { LIFE_RULES, DILEMMAS, APPRENTICE } from '../data/life.js';
import { ISLANDS, SUPPLY_RULES } from '../data/economy.js';
import { STRAIN_RULES, GENES } from '../data/garden.js';
import { TALES, TALE_RULES, STYLES } from '../data/tales.js';
import { REGULAR_RULES } from '../data/regulars.js';
import { MEANINGS } from '../data/variants.js';
import * as quests from './systems/quests.js';
import * as automation from './systems/automation.js';
import { STAFF, MACHINES } from '../data/automation.js';
import { DECOR, DECOR_RULES, DECOR_EVENTS } from '../data/decor.js';
import * as decorSys from './systems/decor.js';
import { DecorView } from './render/decorView.js';
import { VillagerView } from './render/villagers.js';
import { VILLAGE, HOUSES } from '../data/village.js';
import * as relations from './systems/relations.js';
import * as favors from './systems/favors.js';
import { desiredState } from './systems/village.js';
import { AmbientLife } from './render/ambient.js';
import * as unlockSys from './systems/unlocks.js';
import { submitContest } from './online/ranking.js';
import { PAPERS as WRAP_PAPERS, RIBBONS as WRAP_RIBBONS } from '../data/wrapping.js';
import * as farming from './systems/farming.js';
import { clockOf } from './systems/time.js';
import { FarmView, TILE_TOP } from './render/farmView.js';
import { Player } from './render/player.js';
import { iconMaterial } from './render/icons.js';
import { buildCharacter } from './models/character.js';
import { snapshotToFarm } from './online/showcase.js';
import { social } from './online/social.js';
import { viError } from './online/errors.js';
import { Particles, Fireflies } from './render/particles.js';
import { DayNight } from './render/dayNight.js';
import { CameraControls } from './render/cameraControls.js';
import { PLOT_SLOTS, ZONES, plotPosition } from './render/world.js';
import * as land from './systems/land.js';
import { PARCELS } from '../data/land.js';
import { createPlot } from './save/schema.js';
import * as luck from './systems/luck.js';
import * as orders from './systems/orders.js';
import { BugView } from './render/bugs.js';
import * as goals from './systems/goals.js';
import { shopUpgrades } from './models/environment.js';
import { shopDisplayBaskets, swayBaskets } from './models/shopDisplay.js';
import { DISPLAY, SMART, SHOP as SHOP_DATA } from '../data/shop.js';
import * as story from './systems/story.js';
import { StoryView } from './render/storyView.js';
import { Director } from './render/director.js';
import { DreamWorld } from './render/dreamWorld.js';
import { MuiEnView } from './render/muien.js';
import { ConLangView, CON } from './render/conlang.js';
import { HuongView } from './render/huong.js';
import * as homeSys from './systems/home.js';
import { LOBES } from '../data/island.js';
import { WeatherDetail } from './render/weatherDetail.js';
import { ISLAND_SHAPES } from './render/world.js';
import * as craft from './systems/craft.js';
import { HG, GATHER, PRODUCTS, INGREDIENTS, CRAFT_RULES } from '../data/huong.js';
import * as fishing from './systems/fishing.js';
import { FISH_SPOTS, FISH_RULES, SPOT_REWARD } from '../data/fishing.js';
import { EN, EN_RULES, EN_PLOTS, isEnPlot } from '../data/muien.js';
import { BUDS, STORY_RULES, ARCS } from '../data/story.js';
import { VIP } from '../data/shopTiers.js';
import { EVENT_MILESTONES } from '../data/events.js';
import { AUDIO } from '../data/audio.js';
import { BUGS, HARVEST_FUN, FRESH } from '../data/care.js';
// (GĐ25) Tiệm Hoa Của Quần Đảo: kế hoạch hôm nay, tiệc, chi nhánh
import * as planSys from './systems/plan.js';
import * as partySys from './systems/party.js';
import * as branchSys from './systems/branch.js';
import { ManageView } from './render/manageView.js';
import { PLAN_RULES } from '../data/plan.js';
import { BRANCHES } from '../data/branch.js';
import { OCCASIONS } from '../data/party.js';
import { villagerInfo, VILLAGER_IDS } from './systems/village.js';
import { EN_PEOPLE, CO_PEOPLE } from '../data/muien.js';
const HG_PEOPLE = ['ba_nhai', 'sen', 'ong_que', 'chi_tra', 'be_mat'];
import { ISLAND_ZONES } from '../data/island.js';
// (GĐ26) Lễ Hội Đảo Mây: tủ đồ, thú cưng, Khu Vui Chơi, Sổ thưởng mùa
import * as wardrobe from './systems/wardrobe.js';
import * as petsSys from './systems/pets.js';
import * as funSys from './systems/fun.js';
import * as passSys from './systems/pass.js';
import { PetView } from './render/petView.js';
import { FunPark } from './render/funPark.js';
import { PET_SPECIES, EGGS, PET_RULES } from '../data/pets.js';
import { RIDES, BOOTHS, SNACKS, PANTRY, FUN_RULES } from '../data/fun.js';
import { WARDROBE } from '../data/wardrobe.js';
import { VARIANTS } from '../data/variants.js';
import { TICKET_SOURCES } from '../data/luck.js';

const ACTIONS = {
  till: (t, s) => farming.till(t, s),
  plant: (t, s, o, now) => (gardenSys.isStrainKey(o.seed) ? gardenSys.plantStrain(t, s, o.seed.slice(2), now, { plot: o.plot }) : farming.plant(t, o.seed, s, now, { plot: o.plot })), // (0.31) hạt dòng giống 'S:id'
  water: (t, s) => farming.water(t, s),
  fertilize: (t, s) => farming.fertilize(t, s),
  harvest: (t, s) => farming.harvest(t, s),
  treat: (t, s, o, now) => farming.treat(t, s, now),
};
const FX = { till: 'dirt', plant: 'seed', water: 'water', fertilize: 'fert', harvest: 'sparkle', treat: 'spray' };

/** Vật chạm được ưu tiên hơn nhà / dân làng / khách / ô đất khi nằm trùng tia chạm */
const ALL_KNOWN = new Proxy({}, { get: () => true }); // (GĐ25) nhân viên bán hàng giỏi biết hết ý nghĩa hoa
const PRIORITY_PICKS = new Set(['pet', 'nest', 'ride', 'booth', 'snack', 'prize', 'fungate', 'party', 'branch', 'trader', 'home', 'story', 'mo', 'buds', 'sail', 'diep', 'fishspot', 'fishstall', 'fogwall', 'gather', 'hgshop', 'hgbridge']);

export const TUTORIAL = [
  { text: 'Chọn 🪏 Xẻng rồi chạm vào ô đất để xới đất (hoặc chạm ô đất bằng ✋ để xem).', done: (a) => a === 'till' },
  { text: 'Chọn 🌱 Gieo, chọn loại hạt rồi chạm vào ô vừa xới.', done: (a) => a === 'plant' },
  { text: 'Chọn 💧 Tưới để tưới nước cho cây. Cây khát sẽ hiện giọt nước 💧.', done: (a) => a === 'water' },
  { text: 'Chọn 🧪 Bón phân để hoa đẹp hơn (mỗi giai đoạn bón 1 lần).', done: (a) => a === 'fertilize' },
  { text: 'Chờ hoa nở ⭐ rồi dùng 🧺 Thu hoạch. Mẹo: ⚙️ Cài đặt có nút tua nhanh thời gian.', done: (a) => a === 'harvest' },
  { text: 'Khách sẽ ghé 🏪 Tiệm Hoa! Bấm nút 🏪 bên trái (hoặc chạm vào tiệm) để bán hoa cho khách.', done: (a) => a === 'sell' },
  { text: 'Có tiền rồi! Bấm 🧺 bên trái để đến Khu Chợ mua hạt giống, nâng cấp và mở rộng đất.', done: (a) => a === 'buy' },
];

export class Game {
  constructor({ stage, world, saveMgr, emitter }) {
    this.stage = stage;
    this.world = world;
    this.saveMgr = saveMgr;
    this.emitter = emitter;
    this.save = saveMgr.save;
    this.tool = 'hand';
    this.seed = Object.keys(this.save.inventory.seeds).find((k) => this.save.inventory.seeds[k] > 0) || variants.vkey('tulip');
    this.selected = null;
    this.lastMinute = -1;
    this.clockT = 0;
    this.raycaster = new THREE.Raycaster();

    this.farmView = new FarmView(stage.scene);
    this.farmView.build(this.save);
    const start = PLOT_SLOTS[0].clone().add(new THREE.Vector3(2.6, 0, 1.2));
    this.player = new Player(stage.scene, wardrobe.lookOf(this.save), start); // (GĐ26) mặc đồ trong tủ
    this.particles = new Particles(stage.scene);
    // 🐛 sâu trên luống (GĐ16) — chỉ có lúc đang chơi, không lưu vào save
    this.bugView = new BugView(stage.scene);
    this.bugs = new Map();
    this.bugSeq = 1;
    this.bugNextAt = 0;
    this.bugCombo = { n: 0, at: 0 };
    this.harvestCombo = { n: 0, at: 0 };
    this.customers = new CustomersView(stage.scene);
    this.customers.sync(this.save, true);
    this.fireflies = new Fireflies(stage.scene, world.fireflyAnchors);
    this.dayNight = new DayNight(stage, world.lampLights);
    this.ambient = new AmbientLife(stage.scene); // (0.29.6) hải âu, bướm, cá nhảy, khói ống khói
    this.seasonVisuals = new SeasonVisuals();
    this.weatherFx = new WeatherFx(stage.scene, stage.camera);
    // (GĐ24) thời tiết để lại dấu trên mặt đất: ướt, vũng nước, bọt nước, tuyết phủ, bóng mây, sét
    this.weatherDetail = new WeatherDetail(stage.scene, [...ISLAND_SHAPES, { x: VILLAGE.center.x, z: VILLAGE.center.z, r: VILLAGE.radius }]);
    this.weatherDetail.onThunder = () => { if (!this.visit) this.audio?.sfx?.thunder?.(); };
    this.weatherDetail.pickStrike = (c) => this.weatherFx.cloudPoint(c.x, c.z, 18); // sét đánh xuống từ đúng đám mây bão
    // (0.25.2) hạt thời tiết rơi từ mây 3D, chạm đúng mặt đất / biển; cánh hoa rụng từ ngọn cây rừng
    this.weatherFx.attach({ shapes: [...ISLAND_SHAPES, { x: VILLAGE.center.x, z: VILLAGE.center.z, r: VILLAGE.radius }], trees: world.forest.spots });
    weather.ensureWeather(this.save);
    this.applyWeatherVisuals(true);
    // GĐ8: trang trí, nhân viên, nhiệm vụ
    this.decorView = new DecorView(stage.scene);
    this.decorEdit = null; // món đang chọn / đang dời trong chế độ trang trí (GĐ10)
    // GĐ11: dân làng
    this.villagers = new VillagerView(stage.scene, world.village?.houses || {});
    // GĐ20: cốt truyện chính — điểm sáng, bé Mơ, đạo diễn cảnh
    this.storyView = new StoryView(stage.scene);
    this.director = new Director(this);
    this.dreamWorld = new DreamWorld(stage.scene, world.shop); // GĐ20B: Đồi Mộng, cầu, kệ Nụ Mộng...
    this.muien = new MuiEnView(stage.scene); // GĐ21: đảo Mũi Én
    this.conlang = new ConLangView(stage.scene); // GĐ22: Cồn Lặng + các điểm câu cá
    this.huong = new HuongView(stage.scene); // GĐ23: Đảo Ngàn Hương + Tiệm Hương Nhài
    this.manage = new ManageView(stage.scene); // GĐ25: đồ trang trí tiệc, quầy chi nhánh, thuyền buôn
    this.funPark = new FunPark(stage.scene); // GĐ26: Khu Vui Chơi
    this.petView = new PetView(stage.scene, ISLAND_ZONES.home.at); // GĐ26: thú cưng + ổ ấp
    this.syncStoryWorld();
    this.cine = false;
    this.storyTrig = [];
    this.storyWho = new Set();
    this.storyKey = null;
    this.fixDecorForNewIsland(); // (GĐ24) đảo mới: rừng chừa chỗ đồ cũ, đồ vướng đường mới thì cất vào kho
    this.decorView.sync(this.save.decor.placed);
    this.applyHome();
    this.staffModels = {}; // (GĐ25) dựng theo hình dáng người đang làm — xem updateStaffModels
    automation.A(this.save); // chuyển nhân viên kiểu cũ sang kiểu mới
    quests.refreshQuests(this.save, dayOf(this.save.time.gameMinutes), { online: false });
    this.updateStaffModels();
    this.controls = new CameraControls(stage.camera, stage.renderer.domElement, {
      onTap: (x, y) => this.onTap(x, y),
      onHover: (x, y) => this.onHover(x, y),
      // kéo món đồ đang dời (chế độ trang trí)
      onDragStart: (x, y) => this.decorMode && this.decorEdit && this.pickAt(x, y)?.kind === 'decorGhost',
      onDrag: (x, y) => this.moveDecorEdit(x, y),
      onDragEnd: () => {},
    });
    this.controls.regions.push({ x: VILLAGE.center.x, z: VILLAGE.center.z, r: VILLAGE.camRadius });
    // (0.22) "hành lang" thuôn nối đảo chính với làng: trước đây 2 vùng tròn để hở một khe (z 20 → 22,5) và có góc lõm ở hai bên,
    // kéo bản đồ tới đó là khựng lại, phải kéo vài lần mới qua
    this.controls.regions.push({ x: 0, z: 0, r: this.controls.regions[0].r, x2: VILLAGE.center.x, z2: VILLAGE.center.z, r2: VILLAGE.camRadius });
    this.syncStoryWorld(); // mở vùng camera Mũi Én nếu đã có thuyền
    // Đồi Mộng phía bắc + đoạn cầu nối
    this.controls.regions.push({ x: 0, z: 0, r: this.controls.regions[0].r, x2: STORY_RULES.hill[0], z2: STORY_RULES.hill[1] + 1, r2: 6.5 });
    // (GĐ24) các mũi đất của đảo chính mới: hành lang từ tâm đảo tới từng mũi (mép trơn, kéo không khựng)
    for (const l of LOBES) this.controls.regions.push({ x: 0, z: 0, r: this.controls.regions[0].r, x2: l.x, z2: l.z, r2: Math.max(5, l.r - 3) });
    // camera bắt đầu nhìn vào lô đất đầu tiên; điện thoại dọc thì zoom gần hơn
    const portrait = innerWidth < innerHeight;
    this.controls.target.copy(PLOT_SLOTS[0]).add(portrait ? new THREE.Vector3(0.7, 0, 0.7) : new THREE.Vector3(1.5, 0, -1));
    if (portrait) this.controls.zoom = 1.75;
    this.controls.apply();
    this.updateLockedSlots();
    this.applyShopLevel();
    this.applyShopDisplay();
    this.syncPets(); // (GĐ26)
    // GĐ18: thành tựu chờ nhận & sự kiện tuần (để báo khi có cái mới)
    this.achSeen = goals.claimableAch(this.save);
    this.goalCheckT = 0;
    this.applyUpgradeEffects();
    // biểu tượng "đã lai xong" trên Nhà lai tạo
    this.labIcon = new THREE.Sprite(iconMaterial('ready'));
    this.labIcon.scale.set(0.9, 0.9, 1);
    this.labIcon.position.copy(world.lab.position).setY(4.6);
    this.labIcon.renderOrder = 6;
    this.labIcon.visible = false;
    stage.scene.add(this.labIcon);
    this.labNotified = false;
    // đồ họa: 'auto' bắt đầu ở mức Cao (máy tính) / Vừa (điện thoại), tự giảm nếu chậm
    this.autoLevel = stage.isMobile ? 'medium' : 'high';
    this.applyGraphics();
  }

  // ---------------- thời gian ----------------
  get now() { return this.save.time.gameMinutes; }
  get clock() { return clockOf(this.save.time.gameMinutes); }

  /** Mô phỏng thời gian vắng mặt (khi mở lại game) */
  catchUpOffline() {
    const elapsedSec = Math.max(0, (Date.now() - (this.save.time.lastRealTs || Date.now())) / 1000);
    if (elapsedSec < 5) return null;
    const gameMin = Math.min(elapsedSec / TIME.realSecondsPerGameMinute, TIME.offlineMaxHours * 60);
    const ev = this.advance(gameMin, { offline: true });
    return { elapsedSec, gameMin, ...ev };
  }

  advance(dMin, opts = {}) {
    const ev = { ready: 0, dead: 0, disasters: [], outbreaks: [] };
    const offline = !!opts.offline;
    const s = this.save;
    // chia nhỏ để không bỏ sót các mốc giờ (bão 14:00, dịch 10:00, qua ngày mới...)
    let remaining = dMin;
    while (remaining > 0) {
      const step = Math.min(remaining, 30);
      remaining -= step;
      const from = s.time.gameMinutes;
      const to = from + step;
      s.time.gameMinutes = to;
      for (const e of weather.weatherTick(s, from, to, { offline })) this.onWeatherEvent(e, ev, offline);
      const day = dayOf(to);
      const cap = farming.waterCapacity(s);
      const seasonId = calendar.calendarOf(day).season.id;
      s.farm.plots.forEach((plot, pi) => {
        const env = weather.plotEnv(s, plot);
        gardenSys.driftPh(plot, pi, step); // (0.31) pH đất trôi dần về tự nhiên
        const ph = gardenSys.phOf(plot, pi);
        plot.tiles.forEach((tile, ti) => {
          if (env.rain && ['tilled', 'growing', 'ready'].includes(tile.state)) tile.water = Math.max(tile.water, cap);
          automation.runMachines(s, plot, tile, cap);
          // (0.31) pH đất, gen, ong, đa dạng loài; cây lâu năm nghỉ mùa
          if (tile.flower) { tile.qBonus = gardenSys.tileBonus(s, plot, pi, tile); if (tile.strain) gardenSys.applyStrain(tile, gardenSys.G(s).strains[tile.strain]); }
          const growMult = tile.flower ? calendar.seasonGrowMult(tile.flower, day, plot.greenhouse) * gardenSys.phGrowMult(tile.flower, ph) : 1;
          const dormant = tile.flower && !plot.greenhouse && gardenSys.isDormant(tile.flower, seasonId);
          const e = farming.simulateTile(tile, step, { offline, env: { growMult, waterMult: env.waterMult, dormant } });
          if (!e) return;
          ev[e]++;
          if (!offline) {
            const name = FLOWERS[tile.flower]?.name ?? 'Cây';
            if (e === 'ready') this.toast(`🌸 ${name} đã nở! Thu hoạch thôi`, 'good');
            if (e === 'dead') this.toast(`🥀 ${name} đã chết vì ${tile.sick ? 'bệnh' : 'thiếu nước'}`, 'bad');
            if (e === 'ready' && !this.visit) this.particles.spawn('sparkle', this.farmView.tileWorldPos(pi, ti));
          }
        });
      });
      // nhân viên
      this.runStaff(to, offline);
      // 🏪 chi nhánh: thuyền cập bến, quầy tự bán (GĐ25)
      this.branchTick(from, to, offline);
      // 🐾🎡 thú cưng & Khu Vui Chơi (GĐ26)
      this.festivalTick(from, to, offline);
      // 🐛 sâu & 📦 đơn hàng (GĐ16)
      if (!offline) this.bugTick(to);
      for (const e of orders.ordersTick(s, to, Math.random, { offline, dMin: step })) this.onOrderEvent(e, offline);
      // 🌸 Tiệm Hương Nhài: khách du lịch mua hàng trên kệ (GĐ23)
      const sold = craft.shopTick(s, from, to, { open: story.has(s, 'hg_shop'), offline });
      if (sold.length) {
        let coins = sold.reduce((a, x) => a + x.coins, 0);
        const extra = Math.round(coins * (econ.perkMult(s, 'craft') - 1)); // (0.31) Ngàn Hương phát triển: khách trả cao hơn
        if (extra > 0) { s.player.coins += extra; coins += extra; }
        s.stats.coinsEarned = (s.stats.coinsEarned || 0) + coins;
        if (!offline) this.toast(`🧳 Khách du lịch mua ${sold.map((x) => PRODUCTS[x.id].icon).join('')} ở Tiệm Hương Nhài: +${coins.toLocaleString('vi-VN')} 💰`, 'good');
        this.hgProgress();
      }
      // cửa hàng: khách đến / khách bỏ đi
      const shopEv = shop.shopTick(s, {
        offline, hourFloat: this.clock.hourFloat, flowerIds: this.unlockedFlowers(),
        festival: calendar.festivalOn(day), seasonal: calendar.seasonFlowers(day), day,
        spawnMult: (WEATHER[s.weather?.today?.type]?.spawnMult ?? 1) / planSys.effect(day, 'spawn') / econ.perkMult(s, 'spawn') / lifeSys.perkMult(s, 'spawn'), // (0.31) Làng Hoa phát triển: đông khách · (0.32) quyết định làng / tiệm đối thủ // Chủ Nhật đông khách (hệ số này nhân vào khoảng cách giữa 2 khách)
        preorder: (npcId, flower) => orders.makePreorder(s, to, Math.random, npcId, flower),
        // (0.31) khách tâm sự & phong cách tiệm
        tale: () => {
          if (Math.random() >= TALE_RULES.chance) return null;
          const ids = talesSys.availableTales(s, day);
          if (!ids.length) return null;
          const used = new Set(s.shop.customers.map((c) => c.spot));
          let spot = 0; while (used.has(spot)) spot++;
          return talesSys.spawnTale(s, ids[Math.floor(Math.random() * ids.length)], { spot, patience: SHOP_DATA.patience[1] });
        },
        styleBias: talesSys.styleBias(s),
      });
      for (const e of shopEv) {
        if (e.type === 'preorder') {
          // 🪴 khách muốn loài tiệm không treo ⇒ để lại đơn đặt trước
          const it = e.order.items[0];
          this.toast(`📝 ${shop.npcOf(e.order.npc).name} muốn ${it.n} cành ${FLOWERS[it.sp].name.toLowerCase()} (tiệm không treo) nên đã đặt trước. Xem ở 📋 › Đơn hàng`, 'info');
          this.emitter.emit('quests');
          this.saveMgr.markDirty();
          continue;
        }
        const npc = shop.npcOf(e.customer.npc);
        if (e.type === 'arrive') {
          this.toast(e.customer.regular ? `💌 Khách quen ${npc.name} ghé tiệm, có chuyện muốn kể!` : e.customer.tale ? `💌 ${npc.name} ghé tiệm, có chuyện muốn tâm sự… (chọn hoa theo ý nghĩa nhé)` : `🔔 ${npc.name} vừa đến tiệm hoa!`, e.customer.regular || e.customer.tale ? 'good' : 'info');
          this.customers.sync(s);
        } else if (e.type === 'timeout') {
          this.customers.leave(e.customer.id, e.customer.regular ? 'sad' : 'angry');
          if (e.customer.regular) {
            regulars.finishRegularVisit(s, e.customer.regular, false, day);
            if (!e.silent) this.toast(`${npc.name} phải về rồi, hôm khác ${npc.self} sẽ ghé lại nhé.`, 'info');
          } else if (e.customer.tale) {
            if (!e.silent) this.toast(`${npc.name} phải đi rồi, vài hôm nữa ${npc.self} ghé lại kể tiếp nhé.`, 'info');
          } else if (e.comeBack) {
            if (!e.silent) this.toast(`📝 ${npc.name}: “Tiệm chưa có hoa cô cần. Mai cô quay lại lấy ${e.comeBack.items[0].n} cành ${FLOWERS[e.comeBack.items[0].sp].name.toLowerCase()} nhé!” (xem 📋 › Đơn hàng)`, 'info');
            this.emitter.emit('quests');
          } else if (e.excused) {
            if (!e.silent) this.toast(`🙂 ${npc.name}: “Tiệm chưa có hoa cô cần, hôm khác cô ghé.” (không mất uy tín)`, 'info');
          } else if (!e.silent) this.toast(`😤 ${npc.name} chờ lâu quá nên đã bỏ đi (${shop.reactionText('timeout', e.customer.npc)})`, 'bad');
          ev.left = (ev.left || 0) + 1;
        }
        this.emitter.emit('shop');
        this.saveMgr.markDirty();
      }
    }
    if (ev.ready || ev.dead) this.saveMgr.markDirty();
    return ev;
  }

  /** Xử lý sự kiện thời tiết: ngày mới, thiên tai, dịch bệnh, nhắc nhở */
  onWeatherEvent(e, ev, offline) {
    this.saveMgr.markDirty();
    if (e.type === 'newday') {
      // 🌱 Nụ Mộng đợi thời tiết quá lâu ⇒ Mơ "gọi" đúng thời tiết đó cho ngày mai (điềm báo)
      const om = story.omen(this.save, { weather: this.save.weather.today?.type, day: e.day, seasonTomorrow: calendar.calendarOf(e.day + 1).season.id });
      if (om && e.tomorrow) {
        e.tomorrow.type = om.type; e.tomorrow.disease = null;
        if (!offline) setTimeout(() => this.toast(`✨ Mơ: “Mơ ngửi thấy rồi! Ngày mai trời sẽ có ${WEATHER[om.type].name.toLowerCase()}. Nụ của ${BUDS[om.id].who} đang cựa mình đó!”`, 'good'), 2600);
      }
      // 🌧️ (GĐ23) chương 16 cần "nước mưa đầu mùa": đợi quá 2 ngày không mưa thì ngày mai mưa
      if (e.tomorrow && story.triggers(this.save, {}).some((t) => t.scene === 'h16_rain')) {
        const cs = craft.C(this.save);
        cs.rainWait = ['rain', 'storm', 'hail', 'snow'].includes(this.save.weather.today?.type) ? 0 : (cs.rainWait || 0) + 1;
        if (cs.rainWait >= 2 && !['rain', 'snow'].includes(e.tomorrow.type)) { e.tomorrow.type = calendar.calendarOf(e.day + 1).season.id === 'dong' ? 'snow' : 'rain'; e.tomorrow.disease = null; cs.rainWait = 0; if (!offline) setTimeout(() => this.toast('🌧️ Sen: “Chị ơi, trời oi quá. Chắc mai mưa đó.”', 'info'), 3000); }
      }
      this.applyWeatherVisuals();
      this.emitter.emit('weather');
      // trả lương nhân viên + nhiệm vụ mới
      petsSys.newDay(this.save, e.day); // (GĐ26) thú không được chăm thì bớt thân
      const paid = automation.payWages(this.save);
      if (!offline) for (const w of paid) {
        if (w.quit) this.toast(`😢 ${w.name} nợ lương lâu quá nên đã nghỉ hẳn.`, 'bad');
        else if (!w.paid) this.toast(`😢 Không đủ ${w.wage} 💰 trả lương, ${w.name} tạm nghỉ. Vào 🗓️ Sổ quản lý › Nhân viên để gọi lại`, 'warn');
      }
      if (!offline && paid.some((w) => w.paid)) setTimeout(() => this.toast(`💵 Đã trả lương: ${paid.filter((w) => w.paid).map((w) => `${w.name} ${w.wage}`).join(', ')} 💰`, 'info'), 1800);
      if (quests.refreshQuests(this.save, e.day, { online: !!this.account?.session })) this.emitter.emit('quests');
      if (offline) return;
      const c = calendar.calendarOf(e.day);
      if (e.seasonChanged) this.toast(`${c.season.icon} ${c.season.name} đã đến! Hoa đúng mùa: ${calendar.seasonFlowers(e.day).map((f) => FLOWERS[f].icon).join(' ')}`, 'good');
      if (e.festival) this.toast(`${e.festival.icon} Hôm nay: ${e.festival.name}! Khách sẽ đến đông và trả giá cao`, 'good');
      const tm = e.tomorrow;
      const W = WEATHER[tm.type];
      const parts = [];
      if (W.disaster) parts.push(`${W.icon} ${W.name}`);
      if (tm.disease) parts.push(`${DISEASES[tm.disease].icon} ${DISEASES[tm.disease].name}`);
      if (W.good) parts.push(`${W.icon} ${W.name}`);
      if (e.tomorrowFestival) parts.push(`${e.tomorrowFestival.icon} ${e.tomorrowFestival.name}`);
      if (parts.length) setTimeout(() => this.toast(`📢 Dự báo ngày mai: ${parts.join(', ')}. Bấm vào đồng hồ để xem cách chuẩn bị`, W.disaster || tm.disease ? 'warn' : 'info'), 1200);
    } else if (e.type === 'disaster') {
      ev.disasters.push(e);
      this.emitter.emit('refresh');
      if (e.silent) return;
      const W = WEATHER[e.weather];
      if (e.hit) this.toast(`${W.icon} ${W.name}! ${e.hit} cây bị ảnh hưởng${e.destroyed ? `, ${e.destroyed} cây bị hỏng` : ''}${e.saved ? ` · ${e.saved} cây được che chắn an toàn` : ''}`, 'bad');
      else if (e.saved) this.toast(`${W.icon} ${W.name} đã qua. Nhờ che chắn, ${e.saved} cây đều an toàn! 👍`, 'good');
      else if (!e.blown) this.toast(`${W.icon} ${W.name} đã qua, vườn không bị hại gì 👍`, 'info');
      if (e.blown) setTimeout(() => this.toast(`${W.icon} Gió thổi bay bạt che của ${e.blown} lô! Nhớ che lại nếu sắp có thiên tai`, 'warn'), 900);
      this.refreshFarm();
    } else if (e.type === 'gift') {
      this.emitter.emit('inventory');
      if (e.silent) return;
      const { species, variant } = variants.parseVkey(e.seed);
      this.toast(`🌠 Một ngôi sao băng rơi xuống vườn... bạn nhặt được hạt ${variants.variantName(species, variant)} hiếm!`, 'good');
      if (!this.visit) this.particles.spawn('sparkle', this.player.root.position.clone().setY(1.2));
    } else if (e.type === 'outbreak') {
      ev.outbreaks.push(e);
      if (e.silent) return;
      const D = DISEASES[e.disease];
      if (e.infected) this.toast(`${D.icon} ${D.name} bùng phát: ${e.infected} cây bị bệnh! Dùng 💊 Thuốc${D.fertCures ? ' hoặc 🧪 phân bón' : ''} để chữa`, 'bad');
      else this.toast(`${D.icon} ${D.name} xuất hiện nhưng không cây nào bị${e.guarded ? ' nhờ được phòng trước' : ''} 👍`, 'good');
    } else if (e.type === 'remind') {
      const W = WEATHER[e.tomorrow.type];
      const what = [W.disaster ? W.name : '', e.tomorrow.disease ? DISEASES[e.tomorrow.disease].name : ''].filter(Boolean).join(' và ');
      const D = DISEASES[e.tomorrow.disease];
      const coverTip = W.disaster ? (W.blowsCover ? 'che bạt ⛺ cho cây thân cao (bạt đỡ xong sẽ bị gió thổi bay)' : 'che bạt ⛺') : '';
      const medTip = D ? (D.coverSafe ? 'che bạt ⛺ hoặc phun thuốc 💊' : 'phun thuốc 💊') : '';
      this.toast(`⏰ Ngày mai có ${what}! Nhớ ${coverTip}${coverTip && medTip ? ' và ' : ''}${medTip} nhé`, 'warn');
    }
  }

  /** Cập nhật màu cỏ cây theo mùa + hiệu ứng thời tiết hôm nay */
  applyWeatherVisuals(instant = false) {
    const w = weather.ensureWeather(this.save);
    const c = calendar.calendarOf(dayOf(this.save.time.gameMinutes));
    this.seasonVisuals.set(c.seasonIndex, instant);
    this.world.forest.setSeason(c.seasonIndex, instant); // (GĐ24) rừng đổi màu theo mùa
    this.weatherFx.set(w.today.type, c.seasonIndex);
    this.dayNight.setWeather(w.today.type);
    this.weatherDetail.set(w.today.type);
    if (instant) { // mở game giữa ngày mưa / tuyết: mặt đất đã ướt / trắng sẵn
      this.weatherDetail.wet = ['rain', 'storm', 'hail'].includes(w.today.type) ? 1 : 0;
      this.weatherDetail.snow = w.today.type === 'snow' ? 1 : 0;
    }
    this.farmView.wind = { storm: 1, wind: 0.85, hail: 0.5, rain: 0.25 }[w.today.type] || 0;
  }

  update(dt) {
    // dt lớn (tab bị ẩn lâu) => coi như vắng mặt
    if (dt > 3 && this.cine) dt = 0.016;
    if (dt > 3) {
      const ev = this.advance(dt / TIME.realSecondsPerGameMinute, { offline: true });
      if (ev.ready) this.toast(`Trong lúc bạn đi vắng, ${ev.ready} cây đã nở 🌸`, 'good');
      if (ev.dead) this.toast(`${ev.dead} cây bị héo vì thiếu nước 🥀`, 'bad');
      const hit = ev.disasters.reduce((a, d) => a + d.hit, 0);
      const sick = ev.outbreaks.reduce((a, d) => a + d.infected, 0);
      if (hit || sick) this.toast(`Lúc bạn vắng: ${hit ? `thiên tai ảnh hưởng ${hit} cây` : ''}${hit && sick ? ', ' : ''}${sick ? `${sick} cây bị bệnh` : ''}`, 'warn');
      dt = 0.016;
    }
    const dMin = dt / TIME.realSecondsPerGameMinute;
    if (!this.cine) this.advance(dMin); // đang xem cảnh truyện: thời gian trong game tạm dừng
    this.save.stats.playMinutes += dt / 60;
    this.save.time.lastRealTs = Date.now();

    this.clockT += dt;
    // 🏅📅 kiểm tra thành tựu mới / sang tuần sự kiện mới (mỗi 3 giây)
    this.goalCheckT += dt;
    if (this.goalCheckT > 3 && !this.visit) { this.goalCheckT = 0; this.checkGoals(); }
    if (this.shopUpg?.userData.spin) this.shopUpg.userData.spin.rotation.y += dt * 1.2;
    swayBaskets(this.shopDisp, performance.now() / 1000);
    if (this.shopUpg?.userData.flag) this.shopUpg.userData.flag.rotation.y = Math.sin(performance.now() / 400) * 0.35;
    const c = this.clock;
    if (c.minute !== this.lastMinute) {
      this.lastMinute = c.minute;
      this.emitter.emit('clock', c);
    }
    if (this.clockT > 0.25) {
      this.clockT = 0;
      if (!this.visit) {
        this.farmView.sync(this.save);
        // ✨ hoa đang trong "giờ vàng" thỉnh thoảng lấp lánh để người chơi để ý hái
        this.save.farm.plots.forEach((p, pi) => p.tiles.forEach((t, ti) => {
          if (t.state === 'ready' && (t.readyFor || 0) < FRESH.goldenHours * 60 && Math.random() < 0.05) this.particles.spawn('sparkle', this.farmView.tileWorldPos(pi, ti).clone().setY(1.0));
        }));
      }
      this.customers.sync(this.save);
      this.refreshStory();
      this.budTick();
      const ready = breeding.labReady(this.save) && !this.visit;
      this.labIcon.visible = ready;
      if (ready && !this.labNotified) { this.labNotified = true; this.toast('🧬 Nhà lai tạo đã xong! Bấm 🧬 để nhận hạt giống', 'good'); }
      if (!this.save.lab.slot) this.labNotified = false;
      this.emitter.emit('refresh');
    }

    this.controls.update(dt);
    this.player.update(dt);
    this.farmView.night = this.dayNight.night || 0;
    this.farmView.update(dt);
    // bạt che / nhà kính mờ dần khi phóng to hoặc khi chọn ô trong lô đó
    this.farmView.updateSeeThrough(dt, this.controls.zoom, !this.visit && this.selected?.kind === 'tile' ? this.selected.plot : -1);
    this.particles.update(dt);
    this.customers.update(dt);
    this.dayNight.update(c.hourFloat, this.controls.target, dt);
    const wd = this.weatherDetail;
    wd.update(dt, this.controls.target, this.clock.hourFloat, this.weatherFx.density);
    if (wd.flash > 0) { // chớp: cả đảo lóe sáng một thoáng
      this.stage.hemi.intensity *= 1 + wd.flash * 2.4;
      this.stage.scene.background.lerp(new THREE.Color('#eef2ff'), wd.flash * 0.5);
    }
    this.seasonVisuals.setOverlay(wd.wet, wd.snow);
    this.seasonVisuals.update(dt);
    this.weatherFx.update(dt, this.controls.target, this.clock.hourFloat);
    // tiếng mưa rì rào (to nhỏ theo độ mưa)
    const rainVol = this.visit ? 0 : { storm: 1, rain: 0.6, hail: 0.7 }[this.save.weather?.today?.type] || 0;
    this.audio?.sfx?.rain?.(rainVol);
    this.bugView.root.visible = !this.visit && !this.decorMode && !this.flash;
    this.storyView.root.visible = !this.visit && !this.decorMode;
    this.storyView.hideMarkers = this.cine;
    this.storyView.update(dt, this.dayNight.night || 0);
    this.dreamWorld.update(dt, { night: this.dayNight.night || 0, hour: c.hourFloat, flash: this.flash });
    this.muien.update(dt, { night: this.dayNight.night || 0 });
    this.conlang.update(dt, { night: this.dayNight.night || 0, hide: this.cine });
    this.huong.update(dt, { night: this.dayNight.night || 0, hide: this.cine });
    this.manage.update(dt);
    this.funPark.update(dt, { night: this.dayNight.night || 0, cine: this.cine });
    this.petView.root.visible = !this.visit && !this.cine;
    this.petView.update(dt, this.player.root.position, this.player.phase === 'walk');
    this.world.home.update(dt, this.dayNight.night || 0);
    this.world.forest.update(dt, { snow: this.weatherDetail.snow, wind: this.farmView.wind || 0 });
    this.world.terrain?.update(dt); // (0.29) thác nước, bọt sóng
    // 🎵 nhạc riêng Mũi Én: máy quay ở Mũi Én (hoặc đang chiếu cảnh truyện ở đó) thì phát nhạc đảo
    const area = this.musicAreaNow();
    if (area !== this.musicArea) { this.musicArea = area; this.audio?.music?.setArea?.(area); }
    this.bugView.update(dt);
    this.decorView.update(dt);
    if (!this.visit) this.ambient?.update(dt, this.dayNight.night || 0);
    this.villagers.update(dt, this.villageCtx());
    for (const m of Object.values(this.staffModels)) if (m?.visible) m.position.y = Math.abs(Math.sin(performance.now() / 400)) * 0.03;
    if (this.labIcon.visible) this.labIcon.position.y = 4.6 + Math.sin(performance.now() / 300) * 0.12;
    this.fireflies.update(performance.now() / 1000, this.dayNight.night);
  }

  // ---------------- chọn & chạm ----------------
  pickAt(x, y) {
    // (0.23) điểm sáng cốt truyện / bé Mơ: ưu tiên tuyệt đối, dò theo khoảng cách trên màn hình
    // (trước đây điểm sáng nằm trong vùng chạm của nhà hay sau lưng dân làng thì chạm mãi không được ⇒ kẹt nhiệm vụ)
    if (!this.decorMode && !this.visit) {
      const sp = this.storyView.pickNear((p) => this.toScreen(p), x, y) || this.conlang.spotNear((p) => this.toScreen(p), x, y) || this.huong.spotNear((p) => this.toScreen(p), x, y);
      if (sp) return sp;
    }
    this.raycaster.setFromCamera(this.controls.ndc(x, y), this.stage.camera);
    const hits = this.raycaster.intersectObjects(this.pickRoots, true);
    // các vật của cốt truyện / câu cá (kệ nụ, thuyền, chỗ câu, quầy cá...) cũng thắng nhà, khách, ô đất nằm trùng tia chạm
    if (!this.decorMode && !this.visit) {
      for (const h of hits) {
        if (!isShown(h.object)) continue;
        let o = h.object;
        while (o && !o.userData?.pick) o = o.parent;
        if (o && PRIORITY_PICKS.has(o.userData.pick.kind)) return o.userData.pick;
      }
    }
    // ô đất nằm ngay dưới ngón tay (chiếu xuống mặt ruộng)
    const ground = new THREE.Vector3();
    const under = !this.decorMode && this.raycaster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -TILE_TOP), ground)
      ? this.farmView.tileNear(ground.x, ground.z) : null;
    let houseHit = null;
    for (const h of hits) {
      // three.js vẫn dò trúng vật đang ẨN (biểu tượng ⭐/💧 đã tắt, khách đã đi...) => bỏ qua, nếu không sẽ chọn nhầm
      if (!isShown(h.object)) continue;
      let o = h.object;
      while (o) {
        if (o.userData?.pick) {
          const pk = o.userData.pick;
          // vùng chạm của nhà to hơn ngôi nhà => người đứng trước cửa (vd Cô Ngân bán ở Quán Mây) vẫn phải chạm được:
          // gặp nhà thì dò tiếp xem phía sau có dân làng không
          if (pk.kind === 'house') { houseHit = houseHit || pk; break; }
          if (houseHit && pk.kind !== 'villager') return houseHit;
          // trúng vách bên / mép của ô đất (sát mặt đất) => lấy ô dưới ngón tay; trúng cây, biểu tượng => giữ ô của cây đó
          if (pk.kind === 'tile' && under && h.point.y < TILE_TOP + 0.05) return under;
          if (pk.kind === 'villager') return this.nearestVillagerHit(hits, pk);
          return pk;
        }
        o = o.parent;
      }
    }
    if (houseHit) return houseHit;
    // chạm trúng khe giữa các ô đất: lấy ô gần nhất
    return under;
  }

  /** 2 dân làng đứng sát nhau (vd cùng tán gẫu ở giếng) ⇒ chọn người có thân gần tia chạm nhất */
  nearestVillagerHit(hits, first) {
    const ids = new Set();
    for (const h of hits) {
      let o = h.object;
      while (o && !o.userData?.pick) o = o.parent;
      if (o?.userData.pick.kind === 'villager' && isShown(h.object)) ids.add(o.userData.pick.id);
    }
    if (ids.size < 2) return first;
    const ray = this.raycaster.ray;
    let best = first, bestD = Infinity;
    for (const id of ids) {
      const v = this.villagers.list.find((q) => q.id === id);
      if (!v) continue;
      const c = v.g.position.clone(); c.y += 0.9;
      const d = ray.distanceToPoint(c);
      if (d < bestD) { bestD = d; best = { kind: 'villager', id }; }
    }
    return best;
  }

  onHover(x, y) {
    const pick = x == null ? null : this.pickAt(x, y);
    this.farmView.setHover(pick);
    this.stage.renderer.domElement.style.cursor = pick ? 'pointer' : 'grab';
  }

  onTap(x, y) {
    const pick = this.pickAt(x, y);
    if (this.visit) { this.onVisitTap(pick); return; }
    if (this.decorMode) { this.onDecorTap(pick, x, y); return; }
    if (!pick) { this.select(null); return; }
    if (pick.kind === 'bug') { this.catchBug(pick.id); return; }
    if (pick.kind === 'story') { this.select(null); this.playTrigger(pick.scene); return; }
    if (pick.kind === 'fishspot') { this.select(null); this.emitter.emit('fish', { id: pick.id }); return; }
    if (pick.kind === 'fishstall') { this.select(null); this.emitter.emit('fishstall'); return; }
    if (pick.kind === 'fogwall') { this.select(null); this.toast('🌫️ Sương dày quá, không thấy đường vào. Hình như ngoài đó có một hòn cồn...', 'info'); return; }
    if (pick.kind === 'sail') { this.select(null); this.sail(); return; }
    if (pick.kind === 'home') { this.select(null); this.emitter.emit('home'); return; }
    if (pick.kind === 'party') { this.select(null); this.emitter.emit('manage', { tab: 'party', slot: pick.slot }); return; }
    if (pick.kind === 'pet') { this.select(null); this.petPat(pick.id); return; }
    if (pick.kind === 'nest') { this.select(null); this.emitter.emit('style', { tab: 'eggs' }); return; }
    if (['fungate', 'ride', 'booth', 'snack', 'prize'].includes(pick.kind)) { this.select(null); this.tapFun(pick); return; }
    if (pick.kind === 'branch') { this.select(null); this.emitter.emit('manage', { tab: 'branch', id: pick.id }); return; }
    if (pick.kind === 'trader') { this.select(null); this.emitter.emit('manage', { tab: 'today' }); return; }
    if (pick.kind === 'gather') { this.select(null); this.emitter.emit('gather', { id: pick.id }); return; }
    if (pick.kind === 'hgshop') { this.select(null); this.emitter.emit('hgshop'); return; }
    if (pick.kind === 'hgbridge') { this.select(null); this.toast('🌉 Cầu mục hết rồi, đi không được. Hỏi Ông Ba xem sao.', 'info'); return; }
    if (pick.kind === 'buds') { this.select(null); this.emitter.emit('buds'); return; }
    if (pick.kind === 'diep') { this.select(null); this.toast(`🌿 Bà Diệp: “${story.diepLine()}”`, 'info'); return; }
    if (pick.kind === 'mo') { this.select(null); this.tapMo(); return; }
    if (pick.kind === 'tile') {
      if (this.tool === 'hand') this.select(pick);
      else {
        this.selected = pick;
        this.farmView.setSelected(pick);
        this.requestAction(pick, this.tool, { seed: this.seed });
      }
    } else if (pick.kind === 'customer') {
      this.select(null);
      this.emitter.emit('open-shop', { customerId: pick.id });
    } else if (pick.kind === 'zone' && pick.zone === 'lab') {
      this.select(null);
      this.emitter.emit('open-lab');
    } else if (pick.kind === 'zone') {
      this.select(null);
      const z = ZONES[pick.zone];
      this.controls.focusOn(z.center);
      if (pick.zone === 'shop') this.emitter.emit('open-shop', {});
      else this.emitter.emit('open-market', {});
    } else if (pick.kind === 'villager') {
      this.select(null);
      this.emitter.emit('villager', { id: pick.id });
    } else if (pick.kind === 'house') {
      this.select(null);
      this.emitter.emit('house', { id: pick.id });
    } else if (pick.kind === 'parcel') {
      this.select(null);
      this.emitter.emit('parcel', { id: pick.id });
    } else if (pick.kind === 'lockedPlot') {
      this.select(null);
      this.emitter.emit('open-market', { tab: 'land' });
    }
  }

  select(pick) {
    this.selected = pick;
    this.farmView.setSelected(pick);
    this.emitter.emit('select', pick);
  }

  getTile(pick) { return this.save.farm.plots[pick.plot]?.tiles[pick.tile]; }

  setTool(tool) {
    this.tool = tool;
    if (tool !== 'hand') this.select(null);
    this.emitter.emit('tool', tool);
  }

  setSeed(id) { this.seed = id; this.emitter.emit('tool', this.tool); }

  /** (0.32) 👪 Đời sống làng: sang ngày mới thì chuyện làng xảy ra, quyết định mới, quà học trò */
  lifeTick() {
    const s = this.save;
    if (this.visit || this.cine || !this.featureOpen('life')) return;
    const day = dayOf(this.now);
    if (this.lifeDay === day) return;
    this.lifeDay = day;
    const has = (f) => story.has(s, f);
    const evs = lifeSys.dailyTick(s, day, has);
    evs.slice(-2).forEach((e, i) => setTimeout(() => this.toast(`${e.icon} Chuyện làng: ${e.text}`, e.kind === 'wedding' || e.kind === 'baby' ? 'good' : 'info'), 2500 + i * 3000));
    for (const e of evs) if (e.kind === 'wedding') { talesSys.addStyle(s, 'wedding', 20); this.grantReward({ coins: 500 }, '💍 Tiệm được đặt hoa cưới'); }
    const pend = lifeSys.pendingDilemmas(s, day);
    if (pend.length && this.dilNote !== pend[0]) { this.dilNote = pend[0]; setTimeout(() => this.toast(`⚖️ Làng cần bạn quyết định: “${DILEMMAS[pend[0]].title}”. Mở 👪 › Quyết định`, 'info'), 6000); }
    const gift = lifeSys.partnerGift(s, day);
    if (gift) {
      if (gift.seed) this.grantReward({ seeds: 2 });
      setTimeout(() => this.toast(`🎓 Tiệm của ${lifeSys.nameOf(lifeSys.L(s).app.id)} gửi biếu thầy +${gift.coins} 💰${gift.seed ? ' và ít hạt giống' : ''}`, 'good'), 4000);
    }
    if (lifeSys.canChallenge(s, day)) setTimeout(() => this.toast(`😤 ${lifeSys.nameOf(lifeSys.L(s).app.id)} thách bạn thi cắm hoa hôm nay! Mở 👪 › Học trò`, 'warn'), 8000);
    this.saveMgr.markDirty();
  }
  lifeAct(pair, kind, key) {
    const r = lifeSys.act(this.save, pair, kind, key, dayOf(this.now));
    this.toast(r.msg, !r.ok ? 'warn' : r.success ? 'good' : 'bad');
    if (r.ok) { this.saveMgr.markDirty(); this.emitter.emit('inventory'); if (r.success) this.gainXp(8); }
    return r;
  }
  lifeDecide(id, opt) {
    const r = lifeSys.decide(this.save, id, opt, dayOf(this.now), { seeds: (n) => this.grantReward({ seeds: n }) });
    this.toast(r.ok ? `${DILEMMAS[id].icon} ${r.msg}` : r.msg, r.ok ? 'info' : 'warn');
    if (r.ok) { this.saveMgr.markDirty(); this.emitter.emit('inventory'); this.gainXp(15); }
    return r;
  }
  lifeTake(id) {
    const r = lifeSys.takeApprentice(this.save, id, (f) => story.has(this.save, f));
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) this.saveMgr.markDirty();
    return r;
  }
  lifeLesson(subject, style, stars) {
    const r = lifeSys.lesson(this.save, subject, style, stars, dayOf(this.now));
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.graduated) setTimeout(() => this.toast(r.outcome === 'partner' ? `🎓 ${lifeSys.nameOf(lifeSys.L(this.save).app.id)} ra nghề và thành ĐỐI TÁC của tiệm: mỗi ngày gửi quà, khách bo nhiều hơn!` : `🎓 ${lifeSys.nameOf(lifeSys.L(this.save).app.id)} ra nghề… và thành ĐỐI THỦ! Tiệm bạn bớt khách. Thắng ${APPRENTICE.rival.winsToMakeUp} cuộc thi cắm hoa để làm lành.`, r.outcome === 'partner' ? 'good' : 'warn'), 1200);
    if (r.ok) { this.saveMgr.markDirty(); this.gainXp(6); }
    return r;
  }
  lifeChallenge(stars) {
    const r = lifeSys.challenge(this.save, stars, dayOf(this.now));
    this.toast(r.msg, r.ok && r.win ? 'good' : 'warn');
    if (r.ok) this.saveMgr.markDirty();
    return r;
  }

  /** (0.31) 📈 Giá bán sỉ 1 cành hôm nay (giá chợ dao động × chợ phiên Thứ Hai) */
  wholesaleEach(key) { const d = dayOf(this.now); return Math.max(1, Math.round(econ.wholesaleNow(this.save, key, d) * planSys.effect(d, 'wholesale') * lifeSys.perkMult(this.save, 'wholesale', d))); }

  /** (0.31) Giao hàng cho đảo */
  econDeliver(id, i) {
    const r = econ.deliver(this.save, id, +i);
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) {
      if (r.levelUp) setTimeout(() => this.toast(`🎉 ${ISLANDS[id].name} lên cấp ${r.levelUp}: “${SUPPLY_RULES.levelNames[r.levelUp]}”! Ưu đãi: ${ISLANDS[id].perk.text} (+${Math.round(ISLANDS[id].perk.perLevel * r.levelUp * 100)}%)`, 'good'), 900);
      this.gainXp(5);
      this.saveMgr.markDirty(); this.emitter.emit('inventory');
    }
    return r;
  }

  /** (0.31) 🌿 Vườn ươm */
  gardenBreed(a, b) { const r = gardenSys.startBreed(this.save, a, b, this.now); this.toast(r.msg, r.ok ? 'good' : 'warn'); if (r.ok) this.saveMgr.markDirty(); return r; }
  gardenCollect() {
    const r = gardenSys.collectBreed(this.save, this.now, Math.random, this.save.player.name?.split(' ').pop() || 'Vườn');
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) { this.saveMgr.markDirty(); this.emitter.emit('tool', this.tool); }
    return r;
  }
  gardenAmend(pi, kind) {
    const r = gardenSys.amend(this.save, pi, kind);
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) { this.saveMgr.markDirty(); this.emitter.emit('inventory'); }
    return r;
  }

  /** (0.31) Nhổ cây ở ô đang chọn */
  uprootSelected() {
    const t = this.selected?.kind === 'tile' ? this.getTile(this.selected) : null;
    if (!t || this.visit) return;
    const r = farming.uproot(t);
    this.toast(r.msg, r.ok ? 'info' : 'warn');
    if (r.ok) { this.refreshFarm(); this.saveMgr.markDirty(); }
  }

  // ---------------- thao tác ----------------
  /** Kiểm tra trước rồi cho nhân vật đi tới làm */
  requestAction(pick, action, opt = {}) {
    if (this.visit) return false;
    const tile = this.getTile(pick);
    const fn = ACTIONS[action];
    if (!tile || !fn) return false;
    if (action === 'plant' && !opt.seed) opt.seed = this.seed;
    const s = this.save;
    if (action === 'plant') opt.plot = s.farm.plots[pick.plot];
    const test = fn(structuredClone(tile), structuredClone({ tools: s.tools, inventory: s.inventory, stats: s.stats, upgrades: s.upgrades, garden: s.garden, player: s.player, weather: s.weather }), opt, this.now);
    if (!test.ok) { this.toast(test.msg, 'warn'); return false; }
    const pos = this.farmView.tileWorldPos(pick.plot, pick.tile);
    // (GĐ21) ô ở đảo khác / rất xa: nhân vật có mặt ngay bên lô đó thay vì lội bộ qua biển
    if (!this.player.busy && Math.hypot(pos.x - this.player.root.position.x, pos.z - this.player.root.position.z) > 22) this.player.root.position.set(pos.x + 2.2, 0, pos.z + 2.2);
    const ok = this.player.enqueue({
      key: `${pick.plot}:${pick.tile}:${action}`,
      lookAt: pos,
      tool: action,
      run: () => this.applyAction(pick, action, opt, pos),
    });
    if (!ok && this.player.queue.length >= 9) this.toast('Nhân vật đang bận, chờ chút nhé!', 'warn');
    return ok;
  }

  applyAction(pick, action, opt, pos) {
    const tile = this.getTile(pick);
    const before = action === 'harvest' ? { ...tile } : null; // (0.31) để biết gen / dòng giống của cây vừa hái
    const res = ACTIONS[action](tile, this.save, opt, this.now);
    if (!res.ok) { this.toast(res.msg, 'warn'); return; }
    this.particles.spawn(FX[action], pos);
    if (action === 'plant') {
      const plot = this.save.farm.plots[pick.plot];
      tile.offSeason = !calendar.inSeason(tile.flower, dayOf(this.now)) && !plot.greenhouse;
      const fname = FLOWERS[tile.flower].name;
      if (tile.offSeason) setTimeout(() => this.toast(`🍂 ${fname} đang trái mùa: lớn chậm và khó đạt 3★ (trừ khi có nhà kính)`, 'warn'), 600);
    }
    if (action === 'harvest') {
      // (0.31) gen Sai hoa, giữ giống, nhà ong
      const gx = gardenSys.afterHarvest(this.save, before, res, this.save.farm.plots[pick.plot]);
      const got = (res.count || 1) + (gx.extra || 0);
      this.emitter.emit('float', { pos: pos.clone().setY(1.2), text: `+${got} ${FLOWERS[res.flower].icon} ${'★'.repeat(res.quality)}${res.bonus ? ' 🌈' : ''}${res.golden ? ' ✨' : ''}${res.stale ? ' 🥀' : ''}${gx.extra ? ' 💐' : ''}` });
      if (gx.newStrain) setTimeout(() => this.toast(`🧬 Giữ giống thành công! Cây ${'★'.repeat(3)} này thành dòng giống mới: ${gardenSys.strainName(this.save, gx.newStrain)} (${gardenSys.geneStars(gardenSys.G(this.save).strains[gx.newStrain].g)}). Xem ở 🌿 Vườn ươm`, 'good'), 900);
      if (gx.hiveSeed) setTimeout(() => this.toast('🐝 Ong thụ phấn: rơi thêm 1 hạt giống!', 'good'), 1300);
      if (res.bonus || res.golden) this.particles.spawn('sparkle', pos);
      this.harvestFun(res, pos);
      this.eventPts('harvest', { species: res.flower });
      if (isEnPlot(this.save.farm.plots[pick.plot])) this.gainCloud(EN_RULES.cloudPerHarvest + EN_RULES.cloudPerStar * (res.quality - 1), pos);
      this.particles.spawn('leaf', pos);
      if (notebook.recordHarvest(this.save, res.flower, res.variant, res.quality, dayOf(this.now))) {
        const r = variants.rarityOf(res.flower, res.variant);
        setTimeout(() => this.toast(`📖 Màu hoa mới vào Sổ tay: ${variants.variantName(res.flower, res.variant)} (${r.name})!`, 'good'), 700);
        this.checkBookMilestones();
        this.questEvent('newcolor');
        this.emitter.emit('book');
      }
    } else {
      this.emitter.emit('float', { pos: pos.clone().setY(1.0), text: res.msg, small: true });
    }
    this.refreshFarm();
    this.gainXp(action === 'harvest' ? XP.harvestPerStar * res.quality : XP[action] ?? 1);
    if (action === 'harvest') { this.questEvent('harvest'); if (res.quality === 3) this.questEvent('harvest3'); }
    if (action === 'plant' || action === 'water') this.questEvent(action);
    this.advanceTutorial(action);
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    this.emitter.emit('refresh');
  }

  advanceTutorial(action) {
    const tu = this.save.tutorial;
    if (tu.done) return;
    const step = TUTORIAL[tu.step];
    if (step?.done(action)) {
      tu.step += 1;
      if (tu.step >= TUTORIAL.length) {
        tu.done = true;
        this.toast('🎉 Bạn đã hoàn thành hướng dẫn trồng hoa!', 'good');
      }
      this.emitter.emit('tutorial');
    }
  }

  // ---------------- cửa hàng ----------------
  unlockedFlowers() {
    // hoa chịu mặn chỉ được khách hỏi khi bạn đã có lô đất ở Mũi Én (GĐ21)
    const salty = this.save.farm.plots.some(isEnPlot);
    return NORMAL_FLOWER_IDS.filter((id) => FLOWERS[id].unlockLevel <= this.save.player.level && (!FLOWERS[id].salt || salty));
  }

  /** Giao hoa cho khách. sel = { items: {"rose|3": 2}, paper, ribbon } */
  deliverToCustomer(customerId, sel) {
    const s = this.save;
    const c = s.shop.customers.find((x) => x.id === customerId);
    if (!c) return { ok: false, msg: 'Khách đã rời đi' };
    const ev = shop.evaluateDelivery(c.request, sel);
    if (!ev.ok) return { ok: false, msg: 'Chưa đúng yêu cầu của khách' };
    if (ev.sub && (c.regular || c.tale)) return { ok: false, msg: 'Khách đang chờ bó hoa cho câu chuyện của mình, không đổi hoa khác được' };
    // kiểm tra kho
    for (const [k, n] of Object.entries(sel.items)) if (n > 0 && !((s.inventory.flowers[k] || 0) >= n)) return { ok: false, msg: 'Không đủ hoa trong kho' };
    const bouquet = c.request.type === 'bouquet';
    if (bouquet) {
      if (!PAPERS[sel.paper].free && !(s.inventory.papers[sel.paper] > 0)) return { ok: false, msg: 'Hết giấy gói này' };
      if (!RIBBONS[sel.ribbon].free && !(s.inventory.ribbons[sel.ribbon] > 0)) return { ok: false, msg: 'Hết ruy băng này' };
    }
    // trừ kho
    let count = 0;
    for (const [k, n] of Object.entries(sel.items)) { if (n > 0) { s.inventory.flowers[k] -= n; count += n; if (!s.inventory.flowers[k]) delete s.inventory.flowers[k]; } }
    if (bouquet) {
      if (!PAPERS[sel.paper].free) s.inventory.papers[sel.paper] -= 1;
      if (!RIBBONS[sel.ribbon].free) s.inventory.ribbons[sel.ribbon] -= 1;
    }
    // (0.31) phong cách tiệm: bó hoa đúng phong cách tiệm nổi tiếng thì giá & tiền bo cao hơn
    const styleId = bouquet ? talesSys.styleOfBouquet(ev) : null;
    if (styleId) ev.price = Math.round(ev.price * talesSys.stylePriceMult(s, styleId));
    const tier = shop.tierOf(s.player.reputation);
    const tip = ev.sub ? 0 : Math.round(shop.tipAmount(Math.random, tier, ev) * planSys.effect(dayOf(this.now), 'tips') * talesSys.styleTipMult(s, styleId) * lifeSys.perkMult(s, 'tips')); // Thứ Bảy chợ đêm · hoa thay thế: không bo
    s.player.coins += ev.price + tip;
    const oldTier = tier;
    const vipHappy = c.vip && (ev.mood === 'perfect' || ev.mood === 'good');
    s.player.reputation = Math.max(0, s.player.reputation + ev.repDelta + (vipHappy ? VIP.repBonus : 0));
    if (vipHappy) setTimeout(() => this.toast(`👑 Khách VIP rất hài lòng! +${VIP.repBonus} 💗 uy tín`, 'good'), 1200);
    s.shop.customers.splice(s.shop.customers.indexOf(c), 1);
    Object.assign(s.stats, {
      served: s.stats.served + 1, sold: s.stats.sold + count, coinsEarned: s.stats.coinsEarned + ev.price + tip,
      tips: s.stats.tips + tip, bouquets: s.stats.bouquets + (bouquet ? 1 : 0),
    });

    const npc = shop.npcOf(c.npc);
    const pos = this.customers.positionOf(c.id).setY(2.2);
    this.customers.leave(c.id, ev.mood === 'bad' ? 'sad' : 'happy');
    // khách giải thích ý nghĩa 1 loài hoa mới (khám phá ngôn ngữ loài hoa)
    const learned = [...new Set(ev.items.map((it) => variants.vkey(it.species, it.variant)))].filter((k) => notebook.learnMeaning(s, k));
    if (learned.length) {
      const k = learned[0];
      const { species, variant } = variants.parseVkey(k);
      const ms = variants.meaningsOf(species, variant).map((m) => MEANINGS[m].name.toLowerCase()).join(', ');
      setTimeout(() => this.toast(`💬 ${npc.name}: “${variants.variantName(species, variant)} mang ý nghĩa ${ms} đó!”${learned.length > 1 ? ` (+${learned.length - 1} ý nghĩa khác vào Sổ tay)` : ''}`, 'good'), 1600);
      this.emitter.emit('book');
    }
    // (0.31) cộng điểm phong cách + khách tâm sự đi tiếp câu chuyện
    if (styleId) {
      const st = talesSys.styleFromSale(s, ev);
      if (st?.levelUp) setTimeout(() => this.toast(`🏷️ Tiệm lên cấp phong cách ${STYLES[st.id].icon} ${STYLES[st.id].name}: “${['', 'Có tiếng', 'Nổi tiếng', 'Bậc thầy', 'Huyền thoại'][st.levelUp]}”! Khách hỏi kiểu hoa này nhiều hơn, trả giá cao hơn.`, 'good'), 2400);
    }
    let taleOut = null;
    if (c.tale) taleOut = talesSys.resolve(s, c.tale, ev.items, ev.score, dayOf(this.now), this.now);
    let story = null;
    if (c.regular) {
      const ok = ev.score >= REGULAR_RULES.successScore;
      const ch = regulars.regularChapter(c.regular, s);
      story = { id: c.regular, ok, chapter: ch, ...regulars.finishRegularVisit(s, c.regular, ok, dayOf(this.now)) };
      if (story.reward?.xp) this.gainXp(story.reward.xp);
    }
    this.particles.spawn(ev.mood === 'bad' ? 'leaf' : 'sparkle', pos.clone().setY(0.5));
    this.emitter.emit('float', { pos, text: `+${ev.price + tip} 💰  ${ev.repDelta >= 0 ? '+' : ''}${ev.repDelta} 💗` });
    this.toast(ev.sub ? `🔁 ${npc.name}: “Không có đúng loài cô cần, nhưng hoa này cũng xinh. Cô lấy nhé!” (hoa thay thế: ${Math.round(SMART.sub.priceMult * 100)}% giá)` : `${npc.name}: “${shop.reactionText(ev.mood, c.npc)}”`, ev.mood === 'bad' ? 'warn' : 'good');
    if (tip) setTimeout(() => this.toast(`💝 ${npc.name} cho thêm ${tip} 💰 tiền bo!`, 'good'), 900);
    const newTier = shop.tierOf(s.player.reputation);
    if (newTier > oldTier) setTimeout(() => this.toast(`🎉 Tiệm lên bậc "${shop.tierInfo(s.player.reputation).name}"! Khách sẽ đến đông hơn.`, 'good'), 1800);
    this.gainXp(Math.floor(((ev.price + tip) / 10) * XP.sellPer10Coins) + (bouquet ? XP.bouquet : 0) + (ev.mood === 'perfect' ? XP.perfect : 0));
    this.questEvent('serve');
    this.eventPts('sell', { items: ev.items, bouquet, perfect: ev.mood === 'perfect' });
    this.questEvent('earn', ev.price + tip);
    if (bouquet) this.questEvent('bouquet');
    if (ev.mood === 'perfect') this.questEvent('perfect');
    if (story?.ok) this.questEvent('regular');
    this.advanceTutorial('sell');
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    this.emitter.emit('shop');
    if (story) setTimeout(() => this.emitter.emit('regular-story', story), 400);
    if (taleOut) setTimeout(() => this.emitter.emit('tale-story', taleOut), 400);
    return { ok: true, ev, tip, story, tale: taleOut };
  }

  declineCustomer(customerId) {
    const s = this.save;
    const c = s.shop.customers.find((x) => x.id === customerId);
    if (!c) return;
    s.shop.customers.splice(s.shop.customers.indexOf(c), 1);
    if (c.regular) regulars.finishRegularVisit(s, c.regular, false, dayOf(this.now));
    else if (c.tale) { /* khách tâm sự: hôm khác ghé lại */ }
    else s.player.reputation = Math.max(0, s.player.reputation + shop.SHOP_REP.decline);
    this.customers.leave(c.id, 'sad');
    this.toast(`${shop.npcOf(c.npc).name}: “${shop.reactionText('decline', c.npc)}”`, 'info');
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    this.emitter.emit('shop');
  }

  /** Bán sỉ cả chồng hoa (không cần khách, giá thấp) */
  sellWholesale(key, count = Infinity) {
    const s = this.save;
    const n = Math.min(count, s.inventory.flowers[key] || 0);
    if (!n) return 0;
    const flower = variants.parseFlowerKey(key).species;
    const total = this.wholesaleEach(key) * n; // Thứ Hai chợ phiên · (0.31) giá chợ dao động
    s.inventory.flowers[key] -= n;
    if (!s.inventory.flowers[key]) delete s.inventory.flowers[key];
    s.player.coins += total;
    s.stats.sold += n;
    s.stats.coinsEarned += total;
    this.toast(`📦 Đã bán sỉ ${n} cành ${FLOWERS[flower].name} được ${total} 💰`, 'good');
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    return total;
  }

  // ---------------- cấp độ & khu chợ ----------------
  gainXp(amount) {
    if (!amount) return;
    const ups = progression.addXp(this.save, amount);
    this.emitter.emit('xp');
    if (ups.length) {
      // 🍀 vé Vận May khi lên cấp
      const tk = { luck: 0, gold: 0 };
      for (const u of ups) { const r = luck.levelUpTickets(this.save, u.level); tk.luck += r.luck || 0; tk.gold += r.gold || 0; u.tickets = r; }
      if (tk.luck || tk.gold) setTimeout(() => this.toast(`🍀 Quà lên cấp: ${tk.luck ? `+${tk.luck} 🎟️ vé may mắn` : ''}${tk.luck && tk.gold ? ', ' : ''}${tk.gold ? `+${tk.gold} 🎫 vé vàng` : ''}`, 'good'), 1500);
      this.emitter.emit('luck');
      this.particles.spawn('sparkle', this.player.root.position.clone());
      this.emitter.emit('levelup', ups);
      this.emitter.emit('inventory');
      this.emitter.emit('tool', this.tool); // cập nhật danh sách hạt mới
    }
  }

  /** Mua hàng. what: 'seed' | 'supply' | 'papers' | 'ribbons' | 'upgrade' | 'plot' */
  buy(what, id, n = 1) {
    const s = this.save;
    let res;
    if (what === 'seed') res = market.buySeeds(s, id, n);
    else if (what === 'protect') res = market.buyProtection(s, id, n);
    else if (what === 'greenhouse') res = market.buyGreenhouse(s, +id);
    else if (what === 'supply') res = market.buySupply(s, id, n);
    else if (what === 'papers' || what === 'ribbons') res = market.buyWrap(s, what, id, n);
    else if (what === 'upgrade') res = market.buyUpgrade(s, id);
    else if (what === 'plot') res = market.buyPlot(s);
    else res = { ok: false, msg: 'Không rõ món hàng' };
    this.toast(res.msg, res.ok ? 'good' : 'warn');
    if (!res.ok) return res;
    if (what === 'plot') {
      if (!this.visit) this.farmView.build(s);
      this.updateLockedSlots();
      const pi = s.farm.plots.length - 1;
      this.controls.focusOn(this.plotPos(pi));
      this.particles.spawn('sparkle', this.plotPos(pi));
      this.particles.spawn('leaf', this.plotPos(pi));
    }
    if (what === 'upgrade') this.applyUpgradeEffects();
    if (what === 'greenhouse') { this.refreshFarm(true); this.controls.focusOn(this.plotPos(+id)); this.particles.spawn('sparkle', this.plotPos(+id)); }
    this.advanceTutorial('buy');
    this.saveMgr.markDirty();
    this.saveMgr.saveNow('manual');
    this.emitter.emit('inventory');
    this.emitter.emit('tool', this.tool);
    return res;
  }

  applyUpgradeEffects() {
    this.player.speedMult = progression.upgradeValue(this.save, 'shoes');
    this.player.actionMult = progression.upgradeValue(this.save, 'gloves');
  }

  /** Ẩn biển "lô bị khóa" ở những lô đã mở; cập nhật danh sách vật có thể chạm */
  updateLockedSlots() {
    const plots = (this.visit ? this.visitFarm : this.save).farm.plots;
    const own = market.ownedSlots({ farm: { plots } });
    const locked = this.world.lockedSlots.filter((g) => {
      g.visible = !own.has(g.userData.pick.slot);
      return g.visible && !this.visit;
    });
    // mảnh đất của dân làng: mua rồi thì ẩn biển & hàng rào dây
    const parcels = Object.entries(this.world.parcels || {}).filter(([id, g]) => {
      g.visible = !plots.some((p) => p.parcel === id);
      return g.visible && !this.visit;
    }).map(([, g]) => g);
    this.pickRoots = this.decorMode ? [this.decorView.root] : [this.bugView.root, this.farmView.root, this.customers.root, this.world.shop, this.world.market, this.world.lab, this.world.home.root, ...locked, ...parcels, this.villagers.root, ...this.villagers.housePick(), this.storyView.root, this.dreamWorld.root, this.muien.root, this.conlang.root, this.huong.root, this.manage.root, this.funPark.root, this.petView.root];
  }

  /** Vị trí lô thứ pi (lô của dân làng nằm ở mảnh đất riêng) */
  plotPos(pi) {
    const plots = (this.visit ? this.visitFarm : this.save).farm.plots;
    return plotPosition(plots[pi], pi);
  }

  /** Vẽ lại nông trại của mình (không làm gì khi đang thăm nhà bạn) */
  refreshFarm(instant = false) {
    if (!this.visit) this.farmView.sync(this.save, instant);
  }

  // ---------------- bạn bè (GĐ7) ----------------
  get socialMgr() { return this.account?.social || null; }

  /** Bạn bè đã tưới giúp nông trại của mình */
  receiveWaterHelp(helps) {
    const s = this.save;
    const cap = farming.waterCapacity(s);
    s.farm.plots.forEach((p) => p.tiles.forEach((t) => { if (['tilled', 'growing', 'ready'].includes(t.state)) t.water = Math.max(t.water, cap); }));
    const names = [...new Set(helps.map((h) => h.helper || 'Một người bạn'))];
    this.toast(`💧 ${names.slice(0, 3).join(', ')}${names.length > 3 ? ` và ${names.length - 3} người khác` : ''} đã tưới giúp nông trại của bạn!`, 'good');
    if (!this.visit) { s.farm.plots.forEach((_, pi) => this.particles.spawn('water', this.plotPos(pi))); this.farmView.sync(s); }
    this.saveMgr.markDirty();
  }

  /** Nhận quà từ hộp quà (đã được máy chủ đánh dấu là đã nhận) */
  receiveGifts(list) {
    const s = this.save;
    const inv = s.inventory;
    const lines = [];
    for (const g of list) {
      if (g.kind === 'flower' && /^[a-z]+:[a-z]+\|[1-3]$/.test(g.key)) { inv.flowers[g.key] = (inv.flowers[g.key] || 0) + g.qty; const f = variants.parseFlowerKey(g.key); lines.push(`${g.qty} ${variants.variantName(f.species, f.variant)} ${'★'.repeat(f.q)}`); }
      else if (g.kind === 'seed' && /^[a-z]+:[a-z]+$/.test(g.key)) { inv.seeds[g.key] = (inv.seeds[g.key] || 0) + g.qty; const v = variants.parseVkey(g.key); lines.push(`${g.qty} hạt ${variants.variantName(v.species, v.variant)}`); }
      else if (g.kind === 'item' && ['fertilizer', 'cover', 'medicine'].includes(g.key)) { inv.items[g.key] = (inv.items[g.key] || 0) + g.qty; lines.push(`${g.qty} ${{ fertilizer: 'phân bón', cover: 'bạt che', medicine: 'thuốc' }[g.key]}`); }
      else if (g.kind === 'coins') { s.player.coins += g.qty; lines.push(`${g.qty} xu`); }
    }
    this.saveMgr.markDirty();
    this.saveMgr.saveNow('manual');
    this.emitter.emit('inventory');
    this.emitter.emit('tool', this.tool);
    return lines;
  }

  /** Tưới giúp bạn (máy chủ kiểm tra 1 lần/ngày). Thưởng nhỏ cho người tốt bụng */
  async helpWaterFriend(friendId) {
    const r = await this.socialMgr?.act(() => social.helpWater(friendId));
    if (!r) return false;
    this.save.player.coins += 10;
    this.gainXp(5);
    this.toast('💧 Đã tưới giúp! +10 💰 +5 XP vì lòng tốt', 'good');
    this.questEvent('help');
    if (this.visit?.profile.id === friendId) {
      this.visit.helped_today = true;
      this.visitFarm.farm.plots.forEach((p, pi) => {
        p.tiles.forEach((t) => { if (t.state !== 'untilled') t.water = 1; });
        this.particles.spawn('water', this.plotPos(pi));
      });
      this.farmView.sync(this.visitFarm, true);
      this.emitter.emit('visit', this.visit);
    }
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    return true;
  }

  /** Tặng quà: đồng bộ trước (máy chủ đối chiếu với save trên mạng), gửi, rồi trừ trong kho */
  async sendGiftTo(friendId, kind, key, qty, message) {
    const s = this.save;
    const inv = s.inventory;
    const have = kind === 'flower' ? inv.flowers[key] : kind === 'seed' ? inv.seeds[key] : kind === 'item' ? inv.items[key] : s.player.coins;
    if (!(have >= qty)) { this.toast('Bạn không có đủ món này', 'warn'); return false; }
    const cloud = this.account?.cloud;
    await this.saveMgr.saveNow('manual');
    if (cloud && !(await cloud.flush())) { this.toast('Chưa đồng bộ được tiến độ lên mạng, thử lại sau nhé', 'warn'); return false; }
    try {
      await social.sendGift(friendId, kind, key, qty, message);
    } catch (e) {
      this.toast(viError(e), 'warn');
      return false;
    }
    if (kind === 'flower') { inv.flowers[key] -= qty; if (!inv.flowers[key]) delete inv.flowers[key]; }
    else if (kind === 'seed') inv.seeds[key] -= qty;
    else if (kind === 'item') inv.items[key] -= qty;
    else s.player.coins -= qty;
    this.gainXp(3);
    this.toast('🎁 Đã gửi quà! Bạn ấy sẽ nhận trong Hộp quà', 'good');
    if (this.visit?.profile.id === friendId) { this.visit.gifted_today = true; this.emitter.emit('visit', this.visit); }
    this.saveMgr.markDirty();
    this.saveMgr.saveNow('manual');
    this.emitter.emit('inventory');
    this.socialMgr?.poll();
    return true;
  }

  /** Vào thăm nông trại bạn bè (chỉ xem) */
  async enterVisit(friendId) {
    let data;
    try { data = await social.visit(friendId); } catch (e) { this.toast(viError(e), 'warn'); return false; }
    if (!data) { this.toast('Không tìm thấy nông trại này', 'warn'); return false; }
    this.visit = data;
    this.visitFarm = snapshotToFarm(data.snapshot);
    this.select(null);
    this.setTool('hand');
    this.player.clearQueue();
    this.farmView.build(this.visitFarm);
    this.player.root.visible = false;
    this.customers.root.visible = false;
    this.labIcon.visible = false;
    if (this.decorMode) this.setDecorMode(false);
    this.decorView.sync(decorSys.placedFromSnapshot(data.snapshot));
    this.updateStaffModels();
    this.updateLockedSlots();
    if (this.visitor) this.stage.scene.remove(this.visitor);
    this.visitor = buildCharacter({ ...data.profile.avatar }).root;
    this.visitor.position.copy(PLOT_SLOTS[0]).add(new THREE.Vector3(2.6, 0, 1.2));
    this.visitor.rotation.y = -0.6;
    this.stage.scene.add(this.visitor);
    this.controls.focusOn(PLOT_SLOTS[0].clone().add(new THREE.Vector3(1.4, 0, 0)), 1.4);
    if (!data.snapshot) this.toast(`${data.profile.name} chưa mở nông trại cho bạn bè xem (cần chơi online một lúc)`, 'info');
    this.emitter.emit('visit', data);
    return true;
  }

  exitVisit() {
    if (!this.visit) return;
    this.visit = null;
    this.visitFarm = null;
    if (this.visitor) { this.stage.scene.remove(this.visitor); this.visitor = null; }
    this.farmView.build(this.save);
    this.player.root.visible = true;
    this.customers.root.visible = true;
    this.decorView.sync(this.save.decor.placed);
    this.updateStaffModels();
    this.updateLockedSlots();
    this.controls.focusOn(PLOT_SLOTS[0].clone().add(new THREE.Vector3(1.4, 0, -0.6)));
    this.emitter.emit('visit', null);
  }

  async refreshVisit() {
    if (!this.visit) return;
    try { const d = await social.visit(this.visit.profile.id); if (d) { Object.assign(this.visit, d); this.emitter.emit('visit', this.visit); } } catch { /* bỏ qua */ }
  }

  onVisitTap(pick) {
    if (!pick) return;
    if (pick.kind === 'tile') {
      const t = this.visitFarm.farm.plots[pick.plot]?.tiles[pick.tile];
      this.farmView.setSelected(pick);
      if (!t || !t.flower) { this.toast(t?.state === 'tilled' ? 'Đất đã xới, chưa gieo hạt' : 'Ô đất trống', 'info'); return; }
      const st = t.state === 'ready' ? 'đã nở' : t.state === 'dead' ? 'đã héo' : farming.STAGE_NAMES[farming.stageOf(t)].toLowerCase();
      this.toast(`${FLOWERS[t.flower].icon} ${variants.variantName(t.flower, t.variant)} · ${st}${t.water < 0.25 && t.state !== 'dead' ? ' · đang khát nước 💧' : ''}`, 'info');
    } else {
      this.toast(`Bạn đang thăm nhà ${this.visit.profile.name}. Bấm 🏠 Về nhà để quay lại.`, 'info');
    }
  }

  // ---------------- nhiệm vụ (GĐ8) ----------------
  questEvent(event, amount = 1) {
    // (GĐ26) điểm Sổ thưởng mùa + trứng thú cưng khi câu cá
    const PK = { harvest: 'harvest', serve: 'serve', order: 'order', fish: 'fish', help: 'favor' };
    if (PK[event] && !this.visit) this.passAdd(PK[event], amount);
    if (event === 'fish') this.maybeEgg('fish');
    const done = quests.questProgress(this.save, event, amount);
    for (const d of done) this.toast(`📋 Hoàn thành nhiệm vụ: ${d.template.text.replace('{n}', d.quest.n)}! Vào 📋 để nhận thưởng`, 'good');
    this.emitter.emit('quests');
  }

  claimQuest(kind, i) {
    const rw = quests.claimQuest(this.save, kind, i);
    if (!rw) return null;
    this.gainXp(rw.xp);
    // 🍀 vé Vận May: mỗi nhiệm vụ tuần 1 vé vàng, nhận đủ nhiệm vụ ngày được 1 vé may mắn
    let tk = null;
    if (kind === 'weekly') { if ((this.save.quests.weekly || []).every((q) => q.claimed)) tk = luck.grantTickets(this.save, TICKET_SOURCES.weeklyQuestsAll); }
    else if ((this.save.quests.daily || []).length && this.save.quests.daily.every((q) => q.claimed)) tk = luck.grantTickets(this.save, TICKET_SOURCES.dailyQuestsAll);
    const tkText = tk ? `${tk.luck ? ` +${tk.luck} 🎟️` : ''}${tk.gold ? ` +${tk.gold} 🎫` : ''}` : '';
    if (tk) this.emitter.emit('luck');
    this.toast(`🎁 Nhận thưởng: +${rw.coins} 💰 +${rw.xp} XP${rw.fertilizer ? ` +${rw.fertilizer} 🧪` : ''}${tkText}`, 'good');
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    this.emitter.emit('quests');
    return rw;
  }

  // ---------------- cuộc thi hoa (GĐ8) ----------------
  /** Nộp bài: đồng bộ trước (máy chủ đối chiếu kho hoa), gửi Edge Function, rồi trừ hoa đã dự thi */
  async submitContestEntry(sel) {
    const s = this.save;
    for (const [k, n] of Object.entries(sel.items)) if (n > 0 && !((s.inventory.flowers[k] || 0) >= n)) { this.toast('Không đủ hoa trong kho', 'warn'); return null; }
    const cloud = this.account?.cloud;
    await this.saveMgr.saveNow('manual');
    if (cloud && !(await cloud.flush())) { this.toast('Chưa đồng bộ được tiến độ lên mạng, thử lại sau nhé', 'warn'); return null; }
    let r;
    try { r = await submitContest(sel); } catch (e) { this.toast(viError(e), 'warn'); return null; }
    for (const [k, n] of Object.entries(sel.items)) { if (n > 0) { s.inventory.flowers[k] -= n; if (!s.inventory.flowers[k]) delete s.inventory.flowers[k]; } }
    if (!WRAP_PAPERS[sel.paper].free) s.inventory.papers[sel.paper] -= 1;
    if (!WRAP_RIBBONS[sel.ribbon].free) s.inventory.ribbons[sel.ribbon] -= 1;
    this.gainXp(20);
    this.toast(`🏆 Đã nộp bài dự thi: ${r.score} điểm! Hạng hiện tại ${r.rank}/${r.players}`, 'good');
    this.saveMgr.markDirty();
    this.saveMgr.saveNow('manual');
    this.emitter.emit('inventory');
    return r;
  }

  // ---------------- tự động hóa (GĐ8) · nhân viên thông minh (GĐ25) ----------------
  /** Gọi mỗi bước mô phỏng: người làm vườn, bán hàng, giao hàng tới lượt thì tự làm việc */
  runStaff(now, offline) {
    const s = this.save;
    const day = dayOf(now);
    // 👨‍🌾 làm vườn: thu hoạch, xới, gieo theo kế hoạch, tưới, bón phân, chữa bệnh
    const g = automation.runGardener(s, now, { cap: farming.waterCapacity(s), day, offline });
    if (g) {
      const w = automation.workerOf(s, 'gardener');
      for (const h of g.harvested) {
        if (notebook.recordHarvest(s, h.flower, h.variant, h.quality, day) && !offline) this.toast(`📖 Màu hoa mới vào Sổ tay: ${variants.variantName(h.flower, h.variant)}!`, 'good');
        this.gainXp(XP.harvestPerStar * h.quality);
        this.questEvent('harvest');
        if (h.quality === 3) this.questEvent('harvest3');
      }
      const parts = [];
      if (g.harvested.length) parts.push(`thu ${g.harvested.length} bông`);
      if (g.planted) parts.push(`gieo ${g.planted} hạt`);
      if (g.watered) parts.push(`tưới ${g.watered} ô`);
      if (g.fed) parts.push(`bón ${g.fed} ô`);
      if (g.cured) parts.push(`chữa ${g.cured} cây`);
      if (!offline && (g.harvested.length || g.planted || g.cured)) this.toast(`👨‍🌾 ${w.name}: ${parts.join(', ')}`, 'info');
      if (!offline && g.levelUp) this.toast(`⭐ ${w.name} lên tay nghề ${w.skill}! Làm nhanh hơn, giỏi hơn (lương cứng cũng tăng theo)`, 'good');
      if (parts.length) { this.refreshFarm(); this.emitter.emit('inventory'); this.saveMgr.markDirty(); }
    }
    if (offline) { this.runCourier(now, true); return; }
    // 👩‍💼 bán hàng (0.27.2): khách tới là phục vụ ngay sau vài phút chuẩn bị (không đợi "tới lượt");
    //   mọi tay nghề đều gói được bó hoa — tay nghề 4+ rành ý nghĩa hoa, 5+ biết đưa hoa thay thế, 6+ phục vụ 2 khách mỗi lượt
    const ck = automation.workerOf(s, 'clerk');
    if (ck?.active && now >= (ck.nextAt || 0)) {
      const per = ck.skill >= 6 ? 2 : 1;
      const prep = Math.max(1, STAFF.clerk.react - ck.skill); // phút chuẩn bị trước khi ra quầy
      let served = 0, tried = false;
      // khách quen có chuyện riêng: nhân viên mời chủ tiệm ra (nhắc 1 lần)
      for (const c of s.shop.customers.filter((x) => (x.regular || x.tale) && !x.clerkNote && now - x.arrivedAt >= prep)) { c.clerkNote = 1; this.toast(`👩‍💼 ${ck.name}: “${shop.npcOf(c.npc).name} ${c.tale ? 'có chuyện muốn tâm sự' : 'là khách quen'}, muốn chính chủ tiệm gói hoa. Chủ tiệm ra quầy nhé!”`, 'info'); this.staffBubble('clerk', '💌'); }
      for (const c of s.shop.customers.filter((x) => !x.regular && !x.tale && now - x.arrivedAt >= prep)) {
        if (served >= per) break;
        tried = true;
        const known = ck.skill >= 4 ? ALL_KNOWN : s.book?.meanings;
        const sel = shop.autoPick(c.request, s.inventory, known);
        if (c.request.type === 'bouquet') { sel.paper = sel.paper || 'kraft'; sel.ribbon = sel.ribbon || 'twine'; }
        let use = sel;
        if (!shop.evaluateDelivery(c.request, sel).ok && ck.skill >= SMART.clerkSubSkill) use = shop.subPick(c.request, s.inventory, ALL_KNOWN) || sel;
        if (use.sub && use.paper == null && c.request.type === 'bouquet') { use.paper = 'kraft'; use.ribbon = 'twine'; }
        if (!shop.evaluateDelivery(c.request, use).ok) {
          // kho không có hoa hợp ý ⇒ báo chủ tiệm 1 lần cho mỗi khách (để biết vì sao nhân viên đứng yên)
          if (!c.clerkNote) {
            c.clerkNote = 1;
            const why = shop.canServe(c.request, s.inventory) === 'sub' ? ` (chỉ có hoa thay thế — nhân viên tay nghề ${SMART.clerkSubSkill}+ mới biết đưa)` : c.request.minQuality > 1 ? ` (khách cần hoa ${c.request.minQuality}★ trở lên)` : '';
            this.toast(`👩‍💼 ${ck.name}: “Kho không có hoa hợp ý ${shop.npcOf(c.npc).name}${why}, chủ tiệm xem giúp nhé!”`, 'info');
            this.staffBubble('clerk', '❓');
          }
          continue;
        }
        const r = this.deliverToCustomer(c.id, use);
        if (!r.ok) continue;
        served++;
        ck.today.earned = (ck.today.earned || 0) + r.ev.price + (r.tip || 0);
        if (automation.addJob(ck)) this.toast(`⭐ ${ck.name} lên tay nghề ${ck.skill}!${ck.skill === 4 ? ' Từ giờ rành ý nghĩa các loài hoa.' : ck.skill === 5 ? ' Từ giờ biết đưa hoa thay thế.' : ck.skill === 6 ? ' Từ giờ phục vụ 2 khách mỗi lượt.' : ''}`, 'good');
        this.toast(`👩‍💼 ${ck.name} đã ${c.request.type === 'bouquet' ? 'gói bó hoa' : 'bán hoa'} cho ${shop.npcOf(c.npc).name} (+${r.ev.price + (r.tip || 0)} 💰)`, 'info');
        this.staffBubble('clerk', c.request.type === 'bouquet' ? '💐' : '🌸');
      }
      // vừa phục vụ xong thì nghỉ một chút (tay nghề cao nghỉ ít); không có khách thì không mất lượt
      if (served) ck.nextAt = now + automation.intervalOf('clerk', ck);
      else if (tried) ck.nextAt = now + 5;
    }
    this.runCourier(now, false);
  }

  /** Bong bóng cảm xúc trên đầu nhân viên (cho thấy họ đang làm việc) */
  staffBubble(role, icon) {
    const m = this.staffModels[role];
    if (!m?.visible) return;
    const pos = m.position.clone().setY(2.2);
    this.emitter.emit('float', { pos, text: icon });
    this.particles.spawn('sparkle', pos.clone().setY(1.2));
  }

  /** 🚚 Người giao hàng: chi nhánh sắp hết hàng thì tự đóng gói & gửi thuyền */
  runCourier(now, offline) {
    const s = this.save;
    const w = automation.due(s, 'courier', now);
    if (!w) return;
    for (const id of branchSys.BRANCH_IDS) {
      const br = branchSys.branchOf(s, id);
      if (!br?.open || branchSys.stockCount(br) + branchSys.onBoat(s, id) >= branchSys.BRANCH_RULES.autoBelow) continue;
      const items = branchSys.autoPack(s, id, w.skill);
      if (!items) continue;
      const r = branchSys.ship(s, id, items, now, this.shipMult(now));
      if (!r.ok) continue;
      if (automation.addJob(w, 2) && !offline) this.toast(`⭐ ${w.name} lên tay nghề ${w.skill}!`, 'good');
      if (!offline) { this.toast(`🚚 ${w.name} gửi ${r.total} món ra ${BRANCHES[id].name}`, 'info'); this.hgProgress(); }
      this.emitter.emit('inventory');
      this.saveMgr.markDirty();
      break; // mỗi lượt 1 chuyến
    }
  }

  /** Hệ số thời gian thuyền: Thứ Ba ×0,5, người giao hàng tay nghề cao đi nhanh hơn */
  shipMult(now = this.now) {
    const w = automation.workerOf(this.save, 'courier');
    return planSys.effect(dayOf(now), 'shipTime') * (w?.active ? 1 - 0.04 * w.skill : 1);
  }

  buyMachine(kind, pi) {
    const r = automation.buyMachine(this.save, kind, pi);
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) { this.refreshFarm(true); this.particles.spawn('sparkle', this.plotPos(pi)); this.afterAutomation(); }
    return r;
  }

  /** Thuê ứng viên số idx của tuần này cho vị trí role */
  hireStaff(role, idx = 0) {
    const r = automation.hireStaff(this.save, role, idx, this.staffWeek());
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) this.afterAutomation();
    return r;
  }
  staffWeek() { return Math.floor((this.today - 1) / 7); }

  /** Việc với nhân viên: fire | pay (fixed/perf) | bonus | rehire */
  staffAction(role, act, arg) {
    const s = this.save;
    const r = act === 'fire' ? automation.fireStaff(s, role) : act === 'pay' ? automation.setPay(s, role, arg) : act === 'bonus' ? automation.bonus(s, role) : act === 'rehire' ? automation.rehire(s, role) : { ok: false, msg: 'Không rõ' };
    this.toast(r.msg, r.ok ? (act === 'fire' ? 'info' : 'good') : 'warn');
    if (r.ok) this.afterAutomation();
    return r;
  }
  fireStaff(role) { return this.staffAction(role, 'fire'); }

  /** Kế hoạch gieo cho lô pi: 'same' | 'auto' | 'loài:màu' */
  setPlotPlan(pi, plan) {
    automation.A(this.save).plan[pi] = plan;
    this.saveMgr.markDirty();
  }

  afterAutomation() {
    this.updateStaffModels();
    this.saveMgr.markDirty();
    this.saveMgr.saveNow('manual');
    this.emitter.emit('inventory');
    this.emitter.emit('manage');
  }

  /** Nhân viên đứng ở chỗ làm (hình dáng theo người đang làm; dựng lại khi đổi người) */
  updateStaffModels() {
    const POS = { gardener: [-5.0, 2.2, 1.2], clerk: [9.3, -3.8, 0.4], courier: [40.6, 3.2, -0.6] };
    for (const role of Object.keys(STAFF)) {
      const w = automation.workerOf(this.save, role);
      const key = w ? `${w.name}|${JSON.stringify(w.look)}` : '';
      let m = this.staffModels[role];
      if (m && m.userData.key !== key) { this.stage.scene.remove(m); m = this.staffModels[role] = null; }
      if (!m && w) {
        m = buildCharacter(w.look || STAFF[role].look).root;
        const [x, z, ry] = POS[role];
        m.position.set(x, 0, z);
        m.rotation.y = ry;
        m.scale.setScalar(0.92);
        m.userData.key = key;
        this.stage.scene.add(m);
        this.staffModels[role] = m;
      }
      if (m) m.visible = !this.visit && automation.staffActive(this.save, role);
    }
  }

  // ---------------- làng (GĐ11) ----------------
  villageCtx() {
    const m = this.save.time.gameMinutes;
    return { hour: (m % 1440) / 60, day: dayOf(m), weather: this.save.weather?.today?.type || null, festivalId: calendar.festivalOn(dayOf(m))?.id || null, save: this.save, storyWho: this.storyWho };
  }

  focusVillager(id) {
    const v = this.villagers.list.find((q) => q.id === id);
    if (v) this.controls.focusOn(new THREE.Vector3(v.x, 0, v.z), Math.max(this.controls.zoom, 1.5));
  }

  // ---------------- mua đất của dân làng (GĐ13) ----------------
  landQuote(id) { return land.quote(this.save, id, this.today); }

  landBargain(id) {
    const P = PARCELS[id];
    const m = this.canMeet(P.owner);
    if (!m.ok) { this.toast(m.reason, 'info'); return null; }
    const r = land.bargain(this.save, id, this.today);
    if (!r.ok) return null;
    if (r.fp) this.afterBond(P.owner, r.fp);
    this.saveMgr.markDirty();
    return r;
  }

  buyParcel(id) {
    const P = PARCELS[id];
    const m = this.canMeet(P.owner);
    if (!m.ok) { this.toast(m.reason, 'info'); return null; }
    const r = land.buyParcel(this.save, id, this.today, createPlot);
    if (!r.ok) { this.toast(r.msg, 'warn'); return r; }
    // đồ trang trí lỡ đặt trên mảnh đất => trả về kho
    const rect = land.parcelRect(id, 2.6);
    const dec = this.save.decor;
    const moved = dec.placed.filter((p) => Math.abs(p.x - rect.x) < rect.hx && Math.abs(p.z - rect.z) < rect.hz);
    if (moved.length) {
      dec.placed = dec.placed.filter((p) => !moved.includes(p));
      for (const p of moved) dec.owned[p.id] = (dec.owned[p.id] || 0) + 1;
      this.decorView.sync(dec.placed);
      setTimeout(() => this.toast(`📦 ${moved.length} món trang trí trên mảnh đất đã được cất vào kho`, 'info'), 1200);
    }
    this.afterBond(P.owner, r.fp);
    if (!this.visit) this.farmView.build(this.save);
    this.updateLockedSlots();
    const pos = this.plotPos(r.plotIndex);
    this.controls.focusOn(pos, Math.max(this.controls.zoom, 1.1));
    this.particles.spawn('sparkle', pos.clone());
    this.particles.spawn('leaf', pos.clone());
    this.toast(`🗺️ Đã mua ${P.name}! Thêm 9 ô đất để trồng hoa`, 'good');
    this.gainXp(30);
    this.saveMgr.markDirty();
    this.saveMgr.saveNow('manual');
    this.emitter.emit('inventory');
    return r;
  }

  // ---------------- kết thân (GĐ12) ----------------
  get today() { return dayOf(this.save.time.gameMinutes); }

  /** Người đó có nói chuyện được lúc này không (đang ở làng và còn thức) */
  canMeet(id) {
    const d = desiredState(id, this.villageCtx());
    if (d.absent) return { ok: false, reason: d.reason === 'shop' ? 'Người này đang ở tiệm hoa của bạn' : 'Người này đang đi xa' };
    if (d.act === 'sleep') return { ok: false, reason: 'Đang ngủ rồi, mai hãy quay lại nhé 💤' };
    return { ok: true };
  }

  /** Bắt đầu trò chuyện: trả về câu chuyện hôm nay (sự kiện tim hoặc chuyện thường) */
  startTalk(id) {
    const m = this.canMeet(id);
    if (!m.ok) { this.toast(m.reason, 'info'); return null; }
    if (!relations.canTalk(this.save, id, this.today)) { this.toast('Hôm nay đã trò chuyện rồi, mai ghé tiếp nhé!', 'info'); return null; }
    return relations.todaysTalk(this.save, id, this.today);
  }

  talkChoose(id, talk, sceneIdx, optIdx) {
    const res = relations.chooseOption(this.save, id, talk, sceneIdx, optIdx, this.today);
    if (!res) return null;
    // 💗 Thứ Năm: ngày của dân làng ⇒ thêm 50% tình thân
    const tm = planSys.effect(this.today, 'talkFp');
    if (tm > 1 && res.delta > 0) { const ex = relations.addFp(this.save, id, res.delta * (tm - 1)); res.after = ex.after; res.rewards = [...(res.rewards || []), ...ex.rewards]; }
    this.afterBond(id, res);
    if (talk.kind === 'event' && res.next == null) this.gainXp(15);
    return res;
  }

  giftTo(id, flowerKey) {
    const m = this.canMeet(id);
    if (!m.ok) { this.toast(m.reason, 'info'); return null; }
    const res = relations.giveGift(this.save, id, flowerKey, this.today);
    if (res.error) { this.toast(res.error, 'warn'); return null; }
    this.afterBond(id, res);
    this.emitter.emit('inventory');
    return res;
  }

  /** Việc dân làng nhờ hôm nay (mini game) */
  favorToday(id) { return favors.todaysFavor(this.save, id, this.today); }

  /** Xong mini game nhờ việc: stars 0–3 */
  finishFavorGame(id, favor, stars, lv = 0, combo = 0) {
    const res = favors.finishFavor(this.save, id, favor, stars, this.today, lv);
    Object.assign(res, favors.recordMiniGame(this.save, favor.game, res.stars, combo));
    if (res.stars >= 3) { res.tickets = luck.grantTickets(this.save, TICKET_SOURCES.favor3); this.emitter.emit('luck'); }
    if (res.stars >= 1) this.eventPts('favor');
    if (res.xp) this.gainXp(res.xp);
    this.afterBond(id, res);
    this.emitter.emit('inventory');
    return res;
  }

  /** Sau khi điểm tình thân thay đổi: trao quà mốc tim, lưu, báo giao diện */
  afterBond(id, res) {
    for (const { hearts, reward } of res.rewards || []) {
      relations.grantBondReward(this.save, reward);
      if (reward.xp) this.gainXp(reward.xp);
      this.emitter.emit('bond-reward', { id, hearts, reward });
    }
    if (res.after > res.before) this.particles.spawn('sparkle', this.villagerPos(id));
    this.saveMgr.markDirty();
    this.emitter.emit('bond', { id });
  }

  villagerPos(id) {
    const v = this.villagers.list.find((q) => q.id === id);
    return v ? new THREE.Vector3(v.x, 1.2, v.z) : this.player.root.position.clone();
  }

  goVillage() {
    this.select(null);
    this.controls.focusOn(new THREE.Vector3(VILLAGE.center.x, 0, VILLAGE.center.z - 1), 0.95);
  }

  // ---------------- trang trí (GĐ8, đặt tự do từ GĐ10) ----------------
  seasonId() { return calendar.calendarOf(dayOf(this.save.time.gameMinutes)).season.id; }

  buyDecor(id, n = 1) {
    const d = DECOR[id];
    const s = this.save;
    if (!d || d.luck || d.weekly) return false;
    if (d.event && !decorSys.eventOpen(d.event, this.seasonId())) { const ev = DECOR_EVENTS[d.event]; this.toast(`${ev.icon} Đồ ${ev.name} chỉ bán ${ev.real ? `từ ${ev.real.from[1]}/${ev.real.from[0]} tới ${ev.real.to[1]}/${ev.real.to[0]}` : 'trong Mùa Thu'}`, 'warn'); return false; }
    if (s.player.level < d.level) { this.toast(`Cần đạt cấp ${d.level}`, 'warn'); return false; }
    if (s.player.coins < d.price * n) { this.toast(`Không đủ tiền (cần ${d.price * n} 💰)`, 'warn'); return false; }
    s.player.coins -= d.price * n;
    s.decor.owned[id] = (s.decor.owned[id] || 0) + n;
    this.toast(`${d.icon} Đã mua ${d.name}! Bấm 🎨 để đặt ở bất kỳ đâu`, 'good');
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    return true;
  }

  beauty(placed = this.save.decor.placed) { return decorSys.beautyOf(placed) + (placed === this.save.decor.placed ? story.extraBeauty(this.save) : 0); }

  setDecorMode(on) {
    if (this.visit) return;
    if (!on && this.decorEdit) this.cancelDecorEdit();
    this.decorMode = on;
    this.decorView.setEditing(on);
    this.select(null);
    this.updateLockedSlots();
    if (on) this.controls.focusOn(new THREE.Vector3(3, 0, 1), 0.85);
    this.emitter.emit('decor-mode', on);
    this.emitter.emit('decor-edit', this.decorEdit);
  }

  /** Kiểm tra món đang dời có đặt được ở chỗ hiện tại không */
  decorCheck(e = this.decorEdit) {
    if (!e) return { ok: false, reason: '' };
    return decorSys.checkPlace(this.save.decor.placed, e.id, e.x, e.z, this.world.decorMap, e.u);
  }

  refreshDecorEdit() {
    const e = this.decorEdit;
    this.decorView.sync(this.save.decor.placed, e?.u ?? null);
    if (e) {
      const c = this.decorCheck(e);
      e.ok = c.ok; e.reason = c.reason;
      this.decorView.showGhost(e.id, e.x, e.z, e.r, c.ok);
    } else this.decorView.clearGhost();
    this.emitter.emit('decor-edit', e);
  }

  /** Lấy 1 món trong kho ra để đặt — hiện ở chỗ trống gần giữa màn hình */
  startNewDecor(id) {
    const dec = this.save.decor;
    if (!(dec.owned[id] > 0)) { this.toast('Bạn chưa có món này, mua ở Khu Chợ › Trang trí', 'warn'); return; }
    if (dec.placed.length >= DECOR_RULES.maxPlaced) { this.toast(`Đã đặt tối đa ${DECOR_RULES.maxPlaced} món — cất bớt rồi đặt tiếp nhé`, 'warn'); return; }
    if (this.decorEdit) this.cancelDecorEdit(true);
    const c = this.controls.target;
    const spot = decorSys.findFreeSpot(dec.placed, id, c.x, c.z, this.world.decorMap) || { x: decorSys.snap(c.x), z: decorSys.snap(c.z) };
    this.decorEdit = { u: null, id, x: spot.x, z: spot.z, r: 45, orig: null }; // 45° = quay mặt về phía camera
    this.refreshDecorEdit();
  }

  /** Chọn món đã đặt để dời / xoay / cất */
  selectPlacedDecor(u) {
    const p = this.save.decor.placed.find((q) => q.u === u);
    if (!p) return;
    if (this.decorEdit) { if (this.decorEdit.u === u) return; this.confirmDecorEdit(true) || this.cancelDecorEdit(true); }
    this.decorEdit = { u, id: p.id, x: p.x, z: p.z, r: p.r || 0, orig: { x: p.x, z: p.z, r: p.r || 0 } };
    this.refreshDecorEdit();
  }

  moveDecorEdit(sx, sy) {
    const e = this.decorEdit;
    if (!e) return;
    const g = this.controls.groundPoint(sx, sy);
    if (!g) return;
    const x = decorSys.snap(g.x), z = decorSys.snap(g.z);
    if (x === e.x && z === e.z) return;
    e.x = x; e.z = z;
    this.refreshDecorEdit();
  }

  rotateDecorEdit() {
    const e = this.decorEdit;
    if (!e) return;
    e.r = ((e.r || 0) + DECOR_RULES.rotateStep) % 360;
    this.refreshDecorEdit();
  }

  /** Đặt món đang dời xuống. quiet: không báo lỗi (khi tự xác nhận lúc chọn món khác) */
  confirmDecorEdit(quiet = false) {
    const e = this.decorEdit;
    if (!e) return false;
    const c = this.decorCheck(e);
    if (!c.ok) { if (!quiet) this.toast(`⛔ ${c.reason || 'Chỗ này không đặt được'}`, 'warn'); return false; }
    const dec = this.save.decor;
    if (e.u == null) {
      if (!(dec.owned[e.id] > 0)) { this.cancelDecorEdit(true); return false; }
      dec.owned[e.id] -= 1;
      dec.nextUid = Math.max(dec.nextUid || 1, ...dec.placed.map((p) => p.u + 1));
      dec.placed.push({ u: dec.nextUid++, id: e.id, x: e.x, z: e.z, r: e.r });
    } else {
      const p = dec.placed.find((q) => q.u === e.u);
      if (p) Object.assign(p, { x: e.x, z: e.z, r: e.r });
    }
    this.particles.spawn('sparkle', new THREE.Vector3(e.x, 0.3, e.z));
    this.decorEdit = null;
    this.refreshDecorEdit();
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    return true;
  }

  /** Bỏ thao tác: món mới thì trả lại kho (chưa trừ), món cũ thì về chỗ cũ */
  cancelDecorEdit(silent = false) {
    if (!this.decorEdit) return;
    this.decorEdit = null;
    this.refreshDecorEdit();
    if (!silent) this.emitter.emit('inventory');
  }

  /** Cất món đang chọn vào kho */
  storeDecorEdit() {
    const e = this.decorEdit;
    if (!e) return;
    const dec = this.save.decor;
    if (e.u != null) {
      const i = dec.placed.findIndex((q) => q.u === e.u);
      if (i >= 0) { dec.placed.splice(i, 1); dec.owned[e.id] = (dec.owned[e.id] || 0) + 1; }
      this.toast(`📦 Đã cất ${DECOR[e.id]?.name || 'đồ'} vào kho`, 'info');
      this.saveMgr.markDirty();
    }
    this.decorEdit = null;
    this.refreshDecorEdit();
    this.emitter.emit('inventory');
  }

  onDecorTap(pick, x, y) {
    if (pick?.kind === 'decor') { this.selectPlacedDecor(pick.u); return; }
    if (pick?.kind === 'decorGhost') return;
    // chạm chỗ trống: đang dời thì đưa món tới đó
    if (this.decorEdit) this.moveDecorEdit(x, y);
  }

  // ---------------- sổ tay & lai tạo ----------------
  checkBookMilestones() {
    for (const m of notebook.claimMilestones(this.save)) {
      setTimeout(() => this.toast(`🏅 Sổ tay đạt ${m.pct}%: danh hiệu "${m.text}" +${m.coins} 💰`, 'good'), 2200);
      this.emitter.emit('inventory');
    }
  }

  startBreeding(keyA, keyB) {
    const r = breeding.startBreeding(this.save, keyA, keyB);
    this.toast(r.ok ? '🧬 Đã bắt đầu lai tạo! Quay lại sau vài giờ để nhận hạt.' : r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) { this.particles.spawn('sparkle', this.world.lab.position.clone()); this.saveMgr.markDirty(); this.emitter.emit('inventory'); this.emitter.emit('lab'); }
    return r;
  }

  collectBreeding() {
    const r = breeding.collectBreeding(this.save);
    if (!r.ok) { this.toast(r.msg, 'warn'); return r; }
    const name = variants.variantName(r.species, r.variant);
    const rar = variants.rarityOf(r.species, r.variant);
    this.toast(`🧬 Lai tạo thành công: ${r.seeds} hạt ${name}${r.isNew ? ` — màu mới (${rar.name})!` : ''}`, 'good');
    this.particles.spawn('sparkle', this.world.lab.position.clone());
    this.gainXp(r.isNew ? 15 : 5);
    this.questEvent('breed');
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    this.emitter.emit('lab');
    this.emitter.emit('tool', this.tool);
    return r;
  }

  // ---------------- phòng hộ ----------------
  /** Che bạt 1 lô (đến hết ngày mai) */
  coverPlot(pi, quiet = false) {
    const s = this.save;
    const plot = s.farm.plots[pi];
    const until = weather.protectUntil(this.now);
    if (plot.greenhouse) { if (!quiet) this.toast('Lô này có nhà kính rồi, không cần che bạt', 'info'); return false; }
    if ((plot.coverUntil || 0) >= until) { if (!quiet) this.toast('Lô này đã được che bạt rồi', 'info'); return false; }
    if (!(s.inventory.items.cover > 0)) { if (!quiet) this.toast('Hết bạt che! Mua ở Khu Chợ, mục Phòng hộ', 'warn'); return false; }
    s.inventory.items.cover -= 1;
    plot.coverUntil = until;
    this.particles.spawn('sparkle', this.plotPos(pi));
    if (!quiet) this.toast(`⛺ Đã che bạt lô số ${pi + 1} đến hết ngày mai`, 'good');
    this.afterProtect();
    return true;
  }

  coverAll() {
    let n = 0;
    this.save.farm.plots.forEach((_, i) => { if (this.coverPlot(i, true)) n++; });
    this.toast(n ? `⛺ Đã che bạt ${n} lô đất đến hết ngày mai` : 'Không che thêm được lô nào (đã che, có nhà kính, hoặc hết bạt)', n ? 'good' : 'warn');
    return n;
  }

  /** Phun thuốc cho mọi cây đang sống (ưu tiên cây bệnh) */
  treatAll() {
    const s = this.save;
    const until = weather.protectUntil(this.now);
    const list = [];
    s.farm.plots.forEach((p, pi) => p.tiles.forEach((t, ti) => {
      if ((t.state === 'growing' || t.state === 'ready') && (t.sick || (t.guardUntil || 0) < until)) list.push({ t, pi, ti });
    }));
    list.sort((a, b) => !!b.t.sick - !!a.t.sick);
    let n = 0;
    for (const { t, pi, ti } of list) {
      if (!farming.treat(t, s, this.now).ok) break;
      n++;
      if (!this.visit) this.particles.spawn('spray', this.farmView.tileWorldPos(pi, ti));
    }
    if (!list.length) this.toast('Không có cây nào cần phun thuốc', 'info');
    else this.toast(n ? `💊 Đã phun thuốc cho ${n} cây${n < list.length ? ` (hết thuốc, còn ${list.length - n} cây)` : ''}` : 'Hết thuốc! Mua ở Khu Chợ, mục Phòng hộ', n ? 'good' : 'warn');
    this.afterProtect();
    return n;
  }

  afterProtect() {
    this.refreshFarm();
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    this.emitter.emit('refresh');
  }

  // ---------------- tiện ích ----------------
  // ---------------- GĐ16: sâu, combo, đột biến, đơn hàng ----------------
  /** Thả sâu lên luống (chỉ lúc đang chơi trên nông trại của mình) */
  bugTick(now) {
    if (this.visit || this.decorMode) return;
    // 👨‍🌾 (GĐ25) người làm vườn bắt sâu giúp (tay nghề càng cao bắt càng nhanh)
    const gw = automation.workerOf(this.save, 'gardener');
    if (gw?.active) for (const [id, b] of this.bugs) {
      if (now - b.born < Math.max(3, 14 - gw.skill)) continue;
      const pos = this.farmView.tileWorldPos(b.pi, b.ti).clone();
      this.removeBug(id);
      this.particles.spawn('leaf', pos);
      this.emitter.emit('float', { pos: pos.setY(1.1), text: `👨‍🌾 ${gw.name} bắt sâu` });
      if (automation.addJob(gw)) this.toast(`⭐ ${gw.name} lên tay nghề ${gw.skill}!`, 'good');
    }
    // sâu không bắt kịp: gặm cây
    for (const [id, b] of this.bugs) {
      if (now - b.born < BUGS.lifeMinutes) continue;
      const tile = this.save.farm.plots[b.pi]?.tiles[b.ti];
      this.removeBug(id);
      if (!tile || (tile.state !== 'growing' && tile.state !== 'ready')) continue;
      tile.health = Math.max(0, tile.health - BUGS.damage);
      if (tile.health <= 0) tile.state = 'dead';
      this.toast(`🐛 Sâu gặm mất một ít ${FLOWERS[tile.flower]?.name || 'hoa'}! Thấy sâu thì chạm để bắt nhé`, 'warn');
      this.refreshFarm();
      this.saveMgr.markDirty();
    }
    if (now < this.bugNextAt) return;
    this.bugNextAt = now + BUGS.everyMinutes;
    if (this.bugs.size >= BUGS.max || Math.random() > BUGS.chance) return;
    const spots = [];
    this.save.farm.plots.forEach((p, pi) => p.tiles.forEach((t, ti) => {
      // (0.31) nhà chim / trồng xen nhiều loài ⇒ lô ít sâu
      if ((t.state === 'growing' || t.state === 'ready') && (t.guardUntil || 0) < now && ![...this.bugs.values()].some((b) => b.pi === pi && b.ti === ti) && Math.random() < gardenSys.bugMult(p)) spots.push([pi, ti]);
    }));
    if (!spots.length) return;
    const [pi, ti] = spots[Math.floor(Math.random() * spots.length)];
    const id = this.bugSeq++;
    const golden = Math.random() < BUGS.goldenChance;
    this.bugs.set(id, { pi, ti, born: now, golden });
    const pos = this.farmView.tileWorldPos(pi, ti).clone().setY(TILE_TOP);
    this.bugView.add(id, pos, golden);
  }

  removeBug(id) { this.bugs.delete(id); this.bugView.remove(id); }

  catchBug(id) {
    const b = this.bugs.get(id);
    if (!b) return;
    const pos = this.farmView.tileWorldPos(b.pi, b.ti).clone();
    this.removeBug(id);
    const t = performance.now() / 1000;
    this.bugCombo.n = t - this.bugCombo.at <= BUGS.comboSeconds ? this.bugCombo.n + 1 : 1;
    this.bugCombo.at = t;
    let coins = BUGS.coins[0] + Math.floor(Math.random() * (BUGS.coins[1] - BUGS.coins[0] + 1)) + (this.bugCombo.n - 1) * BUGS.comboBonus;
    let extra = '';
    if (b.golden) {
      coins += BUGS.golden.coins;
      luck.grantTickets(this.save, { shard: BUGS.golden.shards });
      extra = ` +${BUGS.golden.shards} 🧩`;
      this.emitter.emit('luck');
      this.toast(`🐞 Bắt được bọ rùa vàng hiếm! +${coins} 💰${extra}`, 'good');
    }
    this.save.player.coins += coins;
    this.save.stats.bugs = (this.save.stats.bugs || 0) + 1;
    this.particles.spawn('sparkle', pos);
    this.emitter.emit('float', { pos: pos.setY(1.1), text: `${b.golden ? '🐞' : '🐛'} +${coins} 💰${extra}${this.bugCombo.n > 1 ? ` · Combo ×${this.bugCombo.n}!` : ''}` });
    this.audio?.sfx?.chime?.(Math.min(6, 1 + this.bugCombo.n));
    this.questEvent('bug');
    this.eventPts('bug');
    this.saveMgr.markDirty();
    this.emitter.emit('xp');
  }

  /** Combo thu hoạch nhanh + hạt đột biến */
  harvestFun(res, pos) {
    const t = performance.now() / 1000;
    const c = this.harvestCombo;
    c.n = t - c.at <= HARVEST_FUN.comboSeconds ? c.n + 1 : 1;
    c.at = t;
    if (c.n >= 3) {
      const bonus = HARVEST_FUN.comboCoins * (c.n - 2);
      this.save.player.coins += bonus;
      setTimeout(() => this.emitter.emit('float', { pos: pos.clone().setY(1.7), text: `🔥 Combo ×${c.n}! +${bonus} 💰`, small: true }), 250);
    }
    if (Math.random() < HARVEST_FUN.mutationChance) {
      const vs = Object.entries(VARIANTS[res.flower] || {}).filter(([, d]) => !d.default && d.rarity !== 'legend');
      const rare = vs.filter(([, d]) => d.rarity === 'rare'), unc = vs.filter(([, d]) => d.rarity === 'uncommon');
      const pool = (Math.random() < HARVEST_FUN.mutationRare && rare.length) ? rare : unc.length ? unc : rare;
      if (pool.length) {
        const [v] = pool[Math.floor(Math.random() * pool.length)];
        const k = `${res.flower}:${v}`;
        this.save.inventory.seeds[k] = (this.save.inventory.seeds[k] || 0) + 1;
        this.particles.spawn('sparkle', pos);
        setTimeout(() => this.toast(`🧬 Đột biến! Cây vừa hái rơi ra 1 hạt ${variants.variantName(res.flower, v)}`, 'good'), 500);
      }
    }
  }

  onOrderEvent(e, offline) {
    this.saveMgr.markDirty();
    this.emitter.emit('quests');
    if (offline) return;
    const k = orders.kindOf(e.order);
    if (e.type === 'new') this.toast(`📦 Đơn hàng mới: ${k.icon} ${k.name}! Xem ở 📋 Nhiệm vụ › Đơn hàng`, 'info');
    else if (e.type === 'expired') this.toast(k.pre ? `⌛ Lỡ hẹn đơn "${k.name}" — khách hơi buồn` : `⌛ Trễ hạn đơn "${k.name}" — tiệm mất uy tín`, 'bad');
  }

  deliverOrder(id) {
    const res = orders.deliverOrder(this.save, id);
    if (!res.ok) { this.toast(res.msg, 'warn'); return res; }
    const o = res.order, k = orders.kindOf(o);
    if (o.ticket) luck.grantTickets(this.save, { luck: 1 });
    if (o.pre) {
      // 📝 đơn đặt trước của khách vãng lai: tính như phục vụ 1 khách (không tính vào thành tựu / nhiệm vụ "đơn hàng lớn")
      const s = this.save, n = o.items.reduce((a, it) => a + it.n, 0);
      s.player.reputation = Math.max(0, s.player.reputation + DISPLAY.preorderRep);
      Object.assign(s.stats, { served: s.stats.served + 1, sold: s.stats.sold + n, coinsEarned: s.stats.coinsEarned + o.coins });
      this.questEvent('serve');
      this.questEvent('earn', o.coins);
      this.eventPts('sell', { items: o.items.map((it) => ({ species: it.sp, n: it.n })) });
    } else {
      this.questEvent('order');
      this.eventPts('order');
    }
    this.gainXp(o.xp);
    this.toast(o.pre ? `📝 Đã giao đơn đặt trước của ${k.who}: +${o.coins} 💰 +${DISPLAY.preorderRep} 💗` : `📦 Đã giao đơn ${k.icon} ${k.name}: +${o.coins} 💰 +${o.xp} XP${o.ticket ? ' +1 🎟️' : ''}`, 'good');
    this.particles.spawn('sparkle', this.player.root.position.clone().setY(1.2));
    this.audio?.sfx?.chime?.(5);
    this.saveMgr.markDirty();
    this.saveMgr.saveNow('manual');
    this.emitter.emit('inventory');
    this.emitter.emit('quests');
    this.emitter.emit('luck');
    this.emitter.emit('xp');
    this.emitter.emit('shop');
    return res;
  }

  // ---------------- 📜 cốt truyện chính (GĐ20) ----------------
  /** Bật/tắt chế độ xem cảnh: thời gian tạm dừng, ẩn nút bấm, khóa camera */
  setCine(on) {
    this.cine = on;
    this.controls.locked = on;
    this.emitter.emit('cine', on);
  }

  /** Cập nhật các điểm kích hoạt đang mở (điểm sáng, dân làng có 📜, bé Mơ ban đêm) */
  refreshStory() {
    if (this.cine) return;
    const hour = this.clock.hourFloat;
    this.hgAutoFlags();
    const all = story.currentAll(this.save);
    this.storyTrig = this.visit ? [] : story.triggers(this.save, { hour, day: this.today, weather: this.save.weather?.today?.type });
    this.storyWho = new Set(this.storyTrig.filter((t) => t.via === 'villager').map((t) => t.who));
    this.storyView.sync(this.storyTrig, story.moVisible(this.save, hour));
    const key = `${Object.values(all).map((cur) => `${cur.finished ? 'end' : cur.ch.id}:${cur.locked ? 'L' : cur.stepIdx}`).join('|')}|${this.storyTrig.map((t) => t.scene).join(',')}`;
    if (key === this.storyKey) return;
    // chương kế của mạch nào đó vừa đủ điều kiện mở (vd vừa lên cấp) ⇒ báo cho người chơi
    this.storyLocked = this.storyLocked || {};
    for (const [arc, cur] of Object.entries(all)) {
      if (this.storyKey && this.storyLocked[arc] && !cur.finished && !cur.locked) this.toast(`${ARCS[arc].icon} ${arc === 'main' ? 'Cốt truyện' : ARCS[arc].name}: mở Chương ${cur.ch.n} — “${cur.ch.title}”! ${cur.step.goal}`, 'good');
      this.storyLocked[arc] = !cur.finished && !!cur.locked;
    }
    this.storyKey = key;
    this.emitter.emit('story');
  }

  /** Sổ tay "📍 Chỉ đường": lia máy quay tới nơi làm bước truyện đó (điểm sáng, dân làng, hiên tiệm) */
  focusStory(scene) {
    const t = this.storyTrig.find((q) => q.scene === scene);
    if (!t) return false;
    if (t.via === 'villager') {
      const d = desiredState(t.who, this.villageCtx());
      const v = this.villagers.list.find((q) => q.id === t.who);
      const info = v?.info;
      if (v && (v.mode === 'at' || v.mode === 'walk')) { this.controls.focusOn(new THREE.Vector3(v.x, 0, v.z), Math.max(this.controls.zoom, 1.5)); return true; }
      const h = info?.home && HOUSES[info.home];
      if (h) { this.controls.focusOn(new THREE.Vector3(h.x, 0, h.z), Math.max(this.controls.zoom, 1.4)); this.toast(d.absent ? `${info.name} đang đi vắng, lát nữa quay lại nhé` : `${info.name} đang ở trong nhà. Chạm vào ngôi nhà để gặp.`, 'info'); return true; }
      return false;
    }
    if (t.via === 'mo') { this.controls.focusOn(new THREE.Vector3(STORY_RULES.moSpot[0], 0, STORY_RULES.moSpot[1]), 1.6); return true; }
    if (t.via === 'spot') { this.controls.focusOn(new THREE.Vector3(t.at[0], 0, t.at[2]), Math.max(this.controls.zoom, 1.4)); return true; }
    return false;
  }

  storyTrigger(via, key) { return this.storyTrig.find((t) => t.via === via && (via === 'villager' ? t.who === key : via === 'spot' ? t.scene === key : true)) || null; }

  /** Chiếu 1 cảnh. replay: xem lại từ Sổ tay (không ghi gì). Trả về kết quả finishScene. */
  async playScene(id, { replay = false } = {}) {
    if (this.cine || this.visit || !this.cinema || this.cinema.active || !story.sceneOf(id)) return null;
    if (this.decorMode) this.setDecorMode(false);
    this.emitter.emit('close-modal');
    const played = await this.cinema.play(id, { replay });
    if (!played.done) return null; // chưa chiếu được (đang bận cảnh khác) thì không tính là đã xem
    if (replay) return {};
    const res = story.finishScene(this.save, id);
    this.afterStoryProgress(res);
    if (id === 'e1_boat') this.sail('en'); // cập bến lần đầu: ở lại Mũi Én
    return res;
  }

  /** Xử lý kết quả tiến độ truyện: quà hết chương, báo mục tiêu mới, lưu game */
  afterStoryProgress(res) {
    if (res.chapterDone) {
      const rw = res.reward || {};
      if (rw.coins) this.save.player.coins += rw.coins;
      if (rw.luck || rw.gold) luck.grantTickets(this.save, { luck: rw.luck || 0, gold: rw.gold || 0 });
      if (rw.xp) this.gainXp(rw.xp);
      if (rw.outfit && wardrobe.grant(this.save, rw.outfit)) this.emitter.emit('style'); // (GĐ26) quà trang phục
      this.particles.spawn('sparkle', this.player.root.position.clone().setY(1.2));
      this.audio?.sfx?.chime?.(6);
      this.emitter.emit('story-chapter', { ch: res.chapterDone, reward: rw, next: res.next, ending: story.ending(this.save) });
      this.emitter.emit('luck');
      this.emitter.emit('inventory');
    } else if (res.stepDone && res.nextGoal) {
      this.toast(`📜 Mục tiêu mới: ${res.nextGoal}`, 'good');
    } else if (!res.already && res.next?.step && res.next.need > 1 && res.next.seen > 0) {
      this.toast(`📜 ${res.next.step.goal} (${res.next.seen}/${res.next.need})`, 'info');
    }
    this.storyKey = this.storyKey && 'x'; // buộc cập nhật lại điểm sáng (không báo "mở chương" nhầm)
    this.refreshStory();
    this.syncStoryWorld();
    this.saveMgr.markDirty();
    this.saveMgr.saveNow('manual');
  }

  /** Chạm điểm sáng: điểm có "cost" thì phải đủ tiền, trừ tiền rồi mới chiếu */
  playTrigger(sceneId) {
    const t = this.storyTrigger('spot', sceneId);
    if (!t) return;
    if (t.cost) {
      if (this.save.player.coins < t.cost) { this.toast(`Cần ${t.cost.toLocaleString('vi-VN')} 💰 để góp vật liệu (đang có ${this.save.player.coins.toLocaleString('vi-VN')})`, 'warn'); return; }
      if (this.cine || this.cinema?.active) return;
      this.save.player.coins -= t.cost;
      this.save.stats.spent = (this.save.stats.spent || 0) + t.cost;
      this.emitter.emit('inventory');
    }
    this.playScene(sceneId);
  }

  // =============================================================
  //  🗓️ (GĐ25) TIỆM HOA CỦA QUẦN ĐẢO: kế hoạch hôm nay, hợp đồng tiệc, chi nhánh
  // =============================================================
  /** Dân làng đã quen (để giao việc / làm khách đặt tiệc) */
  knownVillagers() {
    const s = this.save, has = (k) => story.has(s, k);
    return VILLAGER_IDS.filter((id) => (!EN_PEOPLE.includes(id) || has('e1_boat')) && (!CO_PEOPLE.includes(id) || has('l1_path')) && (!HG_PEOPLE.includes(id) || has('h2_shop')) && !(id === 'chu_luoi' && has('co_stay')) && villagerInfo(id));
  }
  villagerNames() { return Object.fromEntries(VILLAGER_IDS.map((id) => [id, villagerInfo(id)?.name || id])); }
  partyOpen() { return story.has(this.save, 'party_open'); }
  branchOpen() { return story.has(this.save, 'branch_open'); }

  /** Mỗi 3 giây: lập kế hoạch ngày mới, làm mới hợp đồng tiệc, xét việc đã xong */
  manageTick() {
    const s = this.save, day = this.today;
    const known = this.knownVillagers();
    const trig = story.triggers(s, {});
    const made = planSys.makePlan(s, day, {
      level: s.player.level, villagers: known, birthday: known.find((id) => relations.isBirthday(id, day)) || null,
      has: { orders: s.player.level >= 5, fishing: story.has(s, 'co_fish'), huong: story.has(s, 'hg_kept'), party: this.partyOpen(), branch: branchSys.openCount(s) > 0, story: trig.length > 0 },
    });
    if (made && this.featureOpen('manage')) {
      const wd = planSys.weekdayOf(day);
      setTimeout(() => this.toast(`🗓️ ${wd.name} · ${wd.icon} ${wd.theme}: ${wd.desc} Kế hoạch hôm nay đã sẵn sàng!`, 'info'), 2200);
      this.emitter.emit('manage');
    }
    if (this.partyOpen()) {
      const r = partySys.refresh(s, day, { clients: known.filter((id) => !CO_PEOPLE.includes(id)), extra: planSys.effect(day, 'party') > 1 ? 1 : 0 });
      if (r.expired) this.toast(`😞 Hợp đồng ${OCCASIONS[r.expired.occ].name} đã quá hạn. ${villagerInfo(r.expired.client)?.name || ''} hơi buồn.`, 'warn');
      if (story.has(s, 'wedding_offer') && s.party.story_wedding == null && partySys.addStoryOffer(s, day, { occ: 'wedding', client: 'co_mai', venue: 'beach', story: 'wedding' })) this.emitter.emit('manage');
    }
    // việc trong kế hoạch vừa xong ⇒ thưởng ngay
    const done = planSys.check(s, day, this.villagerNames());
    for (const t of done.tasks) {
      s.player.coins += t.T.reward.coins;
      this.gainXp(t.T.reward.xp);
      this.toast(`✅ Kế hoạch: ${t.text} (+${t.T.reward.coins} 💰)`, 'good');
      this.passAdd('planTask');
    }
    if (done.bonus) {
      this.passAdd('planAll');
      s.player.coins += PLAN_RULES.allDone.coins;
      if (PLAN_RULES.allDone.luck) { luck.grantTickets(s, { luck: PLAN_RULES.allDone.luck }); this.emitter.emit('luck'); }
      setTimeout(() => this.toast(`🌟 Xong hết kế hoạch hôm nay! +${PLAN_RULES.allDone.coins} 💰 +${PLAN_RULES.allDone.luck} 🎟️`, 'good'), 1200);
      this.audio?.sfx?.chime?.(6);
    }
    if (done.tasks.length) { this.saveMgr.markDirty(); this.emitter.emit('inventory'); this.emitter.emit('manage'); }
    this.syncManage();
  }

  /** Vẽ lại đồ tiệc, quầy chi nhánh, thuyền buôn */
  syncManage() {
    const s = this.save, day = this.today;
    const p = partySys.PT(s);
    const party = p.active ? { venue: p.active.venue, design: p.active.design, editing: true } : p.shown && p.shown.until >= day ? { venue: p.shown.venue, design: p.shown.design, editing: false } : null;
    const has = (k) => story.has(s, k);
    const branches = branchSys.BRANCH_IDS.map((id) => {
      const br = branchSys.branchOf(s, id);
      return { id, open: !!br?.open, lvl: br?.lvl || 1, stock: branchSys.stockCount(br), show: !!br?.open || (this.branchOpen() && (!BRANCHES[id].need || has(BRANCHES[id].need))) };
    });
    this.manage.sync({ party, colorsOf: partySys.colorsOf, branches, trader: !!planSys.effect(day, 'trader') && s.player.level >= 4, pier: ISLAND_ZONES.market.pier });
  }

  // ----- kế hoạch & thuyền buôn -----
  planView() {
    const day = this.today;
    return { day, wd: planSys.weekdayOf(day), tasks: planSys.progress(this.save, day, this.villagerNames()), bonus: planSys.P(this.save).bonus, trader: planSys.effect(day, 'trader') ? planSys.traderOffers(this.save, day, this.save.player.level) : null };
  }
  buyTrader(vk) {
    const r = planSys.buyTrader(this.save, this.today, vk, this.save.player.level);
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) { this.saveMgr.markDirty(); this.emitter.emit('inventory'); this.emitter.emit('manage'); }
    return r;
  }

  // ----- 🎉 hợp đồng tiệc -----
  partyAccept(id) {
    const r = partySys.accept(this.save, id, this.today);
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) { this.saveMgr.markDirty(); this.syncManage(); this.emitter.emit('manage'); }
    return r;
  }
  partyCancel() {
    const r = partySys.cancel(this.save);
    this.toast(r.msg, r.ok ? 'info' : 'warn');
    this.saveMgr.markDirty(); this.syncManage(); this.emitter.emit('manage');
    return r;
  }
  partySet(si, vk) {
    const r = partySys.setSlot(this.save, si, vk);
    if (!r.ok) this.toast(r.msg, 'warn');
    else { this.saveMgr.markDirty(); this.syncManage(); this.emitter.emit('manage'); }
    return r;
  }
  /** Lia máy quay tới nơi tổ chức tiệc đang làm */
  partyLook() {
    const a = partySys.PT(this.save).active || partySys.PT(this.save).shown;
    if (!a) return;
    const V = partySys.VENUES[a.venue];
    this.controls.focusOn(new THREE.Vector3(V.center[0], 0, V.center[1]), 1.5);
  }
  partySubmit() {
    const s = this.save;
    const r = partySys.submit(s, this.today, { mult: planSys.effect(this.today, 'party') });
    if (!r.ok) { this.toast(r.msg, 'warn'); return r; }
    const name = villagerInfo(r.client)?.name || 'Khách';
    const bond = relations.addFp(s, r.client, r.fp);
    this.afterBond(r.client, bond);
    this.gainXp(r.xp);
    if (r.score >= 80) story.setFlag(s, 'party_great');
    if (r.story === 'wedding' && r.score >= 80) story.setFlag(s, 'wed_good');
    const V = partySys.VENUES[r.venue];
    const pos = new THREE.Vector3(V.center[0], 1.5, V.center[1]);
    this.particles.spawn('sparkle', pos);
    this.particles.spawn('leaf', pos.clone().setY(2.5));
    this.audio?.sfx?.chime?.(r.score >= 80 ? 7 : 4);
    this.toast(`🎉 ${name}: “${r.line}” — ${r.score} điểm · +${r.coins.toLocaleString('vi-VN')} 💰 +${r.rep} 💗 +${r.fp} ❤️`, r.score >= 50 ? 'good' : 'warn');
    this.eventPts('favor');
    this.passAdd('party');
    this.hgProgress(); // bước truyện đếm số tiệc / đám cưới
    this.saveMgr.markDirty();
    this.saveMgr.saveNow('manual');
    this.syncManage();
    this.emitter.emit('inventory');
    this.emitter.emit('manage');
    return r;
  }

  // ----- 🏪 chi nhánh -----
  branchCtx() {
    const s = this.save;
    return { hearts: (id) => relations.heartsOf(s, id), has: (k) => story.has(s, k), flag: this.branchOpen() };
  }
  branchOpenAt(id) {
    const r = branchSys.openBranch(this.save, id, this.branchCtx());
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) {
      const [x, z] = BRANCHES[id].at;
      this.particles.spawn('sparkle', new THREE.Vector3(x, 2, z));
      this.audio?.sfx?.chime?.(6);
      this.afterBranch();
    }
    return r;
  }
  branchUpgrade(id) {
    const r = branchSys.upgrade(this.save, id);
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) this.afterBranch();
    return r;
  }
  branchShip(id, items) {
    const r = branchSys.ship(this.save, id, items, this.now, this.shipMult());
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) this.afterBranch();
    return r;
  }
  branchCollect(id) {
    const r = branchSys.collect(this.save, id);
    this.toast(r.msg, r.ok ? 'good' : 'info');
    if (r.ok) { this.questEvent('earn', r.coins); this.afterBranch(); }
    return r;
  }
  branchLook(id) {
    const [x, z] = BRANCHES[id].at;
    this.controls.focusOn(new THREE.Vector3(x, 0, z), 1.5);
  }
  afterBranch() {
    this.hgProgress(); // bước truyện đếm chi nhánh / chuyến hàng
    this.saveMgr.markDirty();
    this.syncManage();
    this.emitter.emit('inventory');
    this.emitter.emit('manage');
  }
  /** Thời gian trôi: thuyền cập bến + quầy tự bán */
  branchTick(from, to, offline) {
    const s = this.save;
    if (!s.branch) return;
    const join = story.has(s, 'van_join') || story.has(s, 'van_home');
    const r = branchSys.tick(s, from, to, { hearts: (id) => relations.heartsOf(s, id), offline, join });
    if (!r.arrived.length && !Object.keys(r.sold).length) return;
    if (!offline) for (const a of r.arrived) this.toast(`⛵ Thuyền hàng đã tới ${BRANCHES[a.id].name} (${a.n} món)`, 'info');
    this.saveMgr.markDirty();
    this.bSync = (this.bSync || 0) + 1;
    if (this.bSync % 4 === 0 || r.arrived.length) { this.syncManage(); this.emitter.emit('manage'); }
  }

  // =============================================================
  //  🎆 (GĐ26) LỄ HỘI ĐẢO MÂY: tủ đồ, thú cưng & trứng, Khu Vui Chơi, Sổ thưởng mùa & điểm danh
  // =============================================================
  /** Mặc lại nhân vật theo tủ đồ */
  applyLook() { this.player.setAvatar(wardrobe.lookOf(this.save)); this.emitter.emit('xp'); }
  wearItem(id) {
    const r = wardrobe.wear(this.save, id);
    if (!r.ok) { this.toast(r.msg, 'warn'); return r; }
    this.applyLook();
    this.particles.spawn('sparkle', this.player.root.position.clone().setY(1.2));
    this.saveMgr.markDirty();
    this.emitter.emit('style');
    return r;
  }
  buyOutfit(id) {
    const r = wardrobe.buy(this.save, id);
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) { this.wearItem(id); this.emitter.emit('inventory'); }
    return r;
  }
  setHairColor(c) { wardrobe.setHairColor(this.save, c); this.applyLook(); this.saveMgr.markDirty(); this.emitter.emit('style'); }

  // ----- 🐾 thú cưng -----
  syncPets() {
    const p = petsSys.PS(this.save);
    this.petView.sync({ list: p.list, active: p.active, eggs: p.eggs, incubators: p.incubators, visible: !this.visit });
  }
  /** Có thể rơi trứng (câu cá, hái, mở gói Vận May) */
  maybeEgg(src, delay = 0) {
    if (this.visit || this.save.player.level < PET_RULES.unlockLevel) return;
    if (Math.random() >= (PET_RULES.drops[src] || 0)) return;
    const kind = src === 'luckGold' ? 'rare' : 'common';
    petsSys.addEgg(this.save, kind);
    setTimeout(() => this.toast(`${EGGS[kind].icon} Nhặt được ${EGGS[kind].name}! Mang về ổ ấp ở nhà (🎀 › Trứng)`, 'good'), 900 + delay);
    this.syncPets();
    this.saveMgr.markDirty();
    this.emitter.emit('style');
  }
  claimStarterEgg() {
    const r = petsSys.claimStarter(this.save);
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) { this.syncPets(); this.saveMgr.markDirty(); this.emitter.emit('style'); }
    return r;
  }
  incubateEgg(id) {
    const r = petsSys.incubate(this.save, id, this.now);
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) { this.syncPets(); this.saveMgr.markDirty(); this.emitter.emit('style'); }
    return r;
  }
  buyIncubator() {
    const r = petsSys.buyIncubator(this.save);
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) { this.syncPets(); this.saveMgr.markDirty(); this.emitter.emit('style'); this.emitter.emit('inventory'); }
    return r;
  }
  /** Cho ăn: ưu tiên món ăn vặt (XP ×2), không có thì 1 bông hoa ít giá trị nhất */
  petFeed(id) {
    const s = this.save, pet = petsSys.petOf(s, id);
    if (!pet) return null;
    if (pet.feedDay === this.today) { this.toast(`${pet.name} no rồi, mai cho ăn tiếp nhé!`, 'info'); return null; }
    let snack = funSys.takeSnack(s), what = '';
    if (snack) what = SNACKS[snack.split('|')[0]].name;
    else {
      const keys = Object.keys(s.inventory.flowers).filter((k) => s.inventory.flowers[k] > 0 && !FLOWERS[variants.parseFlowerKey(k).species]?.luck).sort((a, b) => shop.wholesalePrice(a) - shop.wholesalePrice(b));
      if (!keys.length) { this.toast('Kho không có hoa hay món ăn vặt nào để cho ăn', 'warn'); return null; }
      s.inventory.flowers[keys[0]] -= 1; if (!s.inventory.flowers[keys[0]]) delete s.inventory.flowers[keys[0]];
      what = FLOWERS[variants.parseFlowerKey(keys[0]).species].name.toLowerCase();
    }
    const r = petsSys.feed(s, id, this.today, !!snack);
    this.toast(`${r.msg} (ăn ${what})${r.up ? ` · ⬆️ lên cấp ${pet.lvl}!` : ''}`, 'good');
    this.afterPet(id, r);
    return r;
  }
  petPat(id) {
    const r = petsSys.pat(this.save, id, this.today);
    if (!r.ok) return r;
    const pos = this.petView.posOf(id);
    if (pos) { this.particles.spawn('sparkle', pos); this.emitter.emit('float', { pos: pos.clone().setY(1.2), text: '💕' }); }
    this.audio?.sfx?.chime?.(3);
    if (!r.again) { this.toast(`${r.msg}${r.up ? ` · ⬆️ lên cấp ${petsSys.petOf(this.save, id).lvl}!` : ''}`, 'good'); this.afterPet(id, r); }
    return r;
  }
  afterPet(id, r) {
    this.passAdd('petCare');
    if (r.up) { const p = petsSys.petOf(this.save, id); const sk = Object.values(PET_RULES.skills).find((k) => k.level === p.lvl); if (sk) setTimeout(() => this.toast(`🐾 ${p.name} học được kỹ năng mới: ${sk.icon} ${sk.name}!`, 'good'), 1200); }
    this.syncPets();
    this.saveMgr.markDirty();
    this.emitter.emit('style');
    this.emitter.emit('inventory');
  }
  petSetActive(id) { petsSys.setActive(this.save, id); this.syncPets(); this.saveMgr.markDirty(); this.emitter.emit('style'); }
  petRename(id, name) { const r = petsSys.rename(this.save, id, name); this.toast(r.msg, r.ok ? 'good' : 'warn'); if (r.ok) { this.saveMgr.markDirty(); this.emitter.emit('style'); } return r; }

  /** Thời gian trôi: trứng nở, thú đi theo làm việc, quầy ăn vặt bán hàng */
  festivalTick(from, to, offline) {
    const s = this.save;
    // 🥚 trứng nở
    const born = petsSys.hatchTick(s, to);
    for (const pet of born) if (!offline) setTimeout(() => this.toast(`🐣 Trứng nở rồi! Chào ${PET_SPECIES[pet.sp].icon} ${pet.name} (${PET_SPECIES[pet.sp].name})!`, 'good'), 600);
    if (born.length) { this.syncPets(); this.emitter.emit('style'); this.saveMgr.markDirty(); }
    // 🐾 thú đi theo làm việc (chỉ khi đang chơi)
    if (!offline && !this.visit) {
      const seeds = this.unlockedFlowers().filter((id) => !FLOWERS[id].greenhouseOnly && !FLOWERS[id].salt).map((id) => variants.vkey(id));
      for (const ev of petsSys.walkTick(s, from, to, { seeds, day: dayOf(to) })) {
        const pet = ev.pet, ic = PET_SPECIES[pet.sp].icon;
        if (ev.kind === 'dig') { s.inventory.seeds[ev.seed] = (s.inventory.seeds[ev.seed] || 0) + 1; this.toast(`${ic} ${pet.name} đào được 1 hạt ${FLOWERS[ev.seed.split(':')[0]].name}!`, 'good'); }
        if (ev.kind === 'egg') { petsSys.addEgg(s, ev.egg); this.toast(`${ic} ${pet.name} tìm thấy ${EGGS[ev.egg].icon} ${EGGS[ev.egg].name} trong bụi cỏ!`, 'good'); this.syncPets(); }
        if (ev.kind === 'mail') { s.player.coins += ev.coins; const who = this.knownVillagers(); const n = who.length ? villagerInfo(who[Math.floor(Math.random() * who.length)])?.name : 'dân làng'; this.toast(`💌 ${pet.name} mang thư của ${n}: “Gửi chút quà cảm ơn tiệm nhé!” +${ev.coins} 💰`, 'good'); }
        if (ev.kind === 'level') { this.toast(`⬆️ ${pet.name} đi dạo cùng bạn nên lên cấp ${pet.lvl}!`, 'good'); this.syncPets(); }
        this.emitter.emit('inventory');
        this.saveMgr.markDirty();
      }
    }
    // 🍡 quầy ăn vặt
    const sold = funSys.snackTick(s, from, to, { open: this.funOpen(), offline, saturdayNight: (m) => this.isFestivalAt(m) });
    if (sold.length) {
      let coins = sold.reduce((a, x) => a + x.coins, 0);
      const extra = Math.round(coins * (econ.perkMult(s, 'snack') - 1)); // (0.31) Khu Vui Chơi phát triển
      if (extra > 0) { s.player.coins += extra; coins += extra; }
      if (!offline) this.toast(`🍡 Khách đi chơi mua ${sold.map((x) => SNACKS[x.id].icon).join('')} ở quầy ăn vặt: +${coins.toLocaleString('vi-VN')} 💰`, 'good');
      this.passAdd('snack', sold.length);
      this.hgProgress();
    }
  }

  // ----- 🎡 Khu Vui Chơi -----
  funOpen() { return story.has(this.save, 'fun_open'); }
  /** Đang lễ hội tối Thứ Bảy (18–22h) không */
  isFestivalAt(m) { const h = (m % 1440) / 60; return this.funOpen() && planSys.weekdayOf(dayOf(m)).name === 'Thứ Bảy' && h >= 18 && h < 22; }
  syncFun() {
    const h = this.clock?.hourFloat ?? 12;
    this.funPark.sync({ open: this.funOpen(), hours: funSys.isOpenHour(h), festival: this.isFestivalAt(this.now) });
  }
  /** (0.29) Tính năng đã mở chưa (data/unlocks.js) — save cũ giữ mọi tính năng đã có */
  featureOpen(id) { const f = unlockSys.featureOf(id); return !f || unlockSys.isOpen(this.save, f, (x) => story.has(this.save, x)); }
  featureLevel(id) { return unlockSys.featureOf(id)?.level || 1; }

  tapFun(pick) {
    if (!this.funOpen()) {
      const t = !pick.nav && story.triggers(this.save, {}).find((x) => x.scene === 'f1_gate');
      if (t) { this.playTrigger('f1_gate'); return; }
      this.toast(this.save.player.level < FUN_RULES.storyNeed.level ? `🚧 Khu Vui Chơi đang sửa. Đạt cấp ${FUN_RULES.storyNeed.level} rồi hỏi Ông Ba nhé!` : '🚧 Khu Vui Chơi đang sửa. Hỏi Ông Ba xem sao.', 'info');
      return;
    }
    if (!funSys.isOpenHour(this.clock.hourFloat) && pick.kind !== 'snack' && pick.kind !== 'prize') { this.toast('🌙 Khu Vui Chơi mở cửa 8:00 – 22:00', 'info'); return; }
    const tab = { fungate: 'rides', ride: 'rides', booth: 'booths', snack: 'snacks', prize: 'prizes' }[pick.kind];
    this.emitter.emit('fun', { tab, id: pick.id });
  }
  goFun() {
    const [x, z] = ISLAND_ZONES.fun.at;
    this.controls.focusOn(new THREE.Vector3(x, 0, z), 0.95);
  }
  /** Đi 1 trò chơi lớn */
  rideGo(id) {
    const R = RIDES[id];
    if (!this.funOpen()) return null;
    const r = funSys.ride(this.save, id);
    if (!r.ok) { this.toast(r.msg, 'warn'); return r; }
    const pos = this.funPark.worldPos(R.at);
    this.funPark.rideFx(id, R.seconds);
    this.player.clearQueue();
    this.player.root.position.set(pos.x - 2.4, 0, pos.z + 2.4);
    this.controls.focusOn(pos.clone(), id === 'wheel' ? 0.8 : 1.15);
    this.toast(`${R.icon} ${{ wheel: 'Lên cao rồi! Nhìn kìa, cả quần đảo!', carousel: 'Leng keng leng keng~', coaster: 'Áaaaa! Vui quá!', mirror: 'Ơ, mình thành người khổng lồ!' }[id]}`, 'good');
    const pet = petsSys.activePet(this.save);
    if (pet) pet.love = Math.min(100, pet.love + 4);
    this.gainXp(6);
    this.passAdd('ride');
    this.audio?.sfx?.chime?.(5);
    setTimeout(() => { this.particles.spawn('sparkle', pos.clone().setY(2)); if (pet) this.toast(`${PET_SPECIES[pet.sp].icon} ${pet.name} vui lắm! (+thân thiết)`, 'info'); }, R.seconds * 1000);
    this.hgProgress();
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    return r;
  }
  /** Trả tiền 1 lượt quầy trò chơi (UI chạy mini game rồi gọi boothResult) */
  boothPay(id) {
    const r = funSys.payBooth(this.save, id);
    if (!r.ok) this.toast(r.msg, 'warn');
    else { this.emitter.emit('inventory'); this.saveMgr.markDirty(); }
    return r;
  }
  boothResult(id, stars, combo = 0) {
    const s = this.save, B = BOOTHS[id];
    favors.recordMiniGame(s, B.game, stars, combo);
    const r = funSys.finishBooth(s, id, stars);
    this.toast(`${B.icon} ${B.name}: ${'⭐'.repeat(r.stars) || 'chưa được sao nào'} · +${r.xu} 🪙 Xu Vui${r.best ? ' · 🏆 kỷ lục mới!' : ''}`, r.stars ? 'good' : 'info');
    if (r.stars) { this.gainXp(4 + r.stars * 2); this.passAdd('booth', r.stars); }
    this.hgProgress();
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    return r;
  }
  prizeHas(kind, ref) { return kind === 'outfit' && wardrobe.owns(this.save, ref); }
  exchangePrize(prizeId) {
    const s = this.save;
    const r = funSys.exchange(s, prizeId, (k, ref) => this.prizeHas(k, ref));
    if (!r.ok) { this.toast(r.msg, 'warn'); return r; }
    this.grantReward({ [r.P.kind === 'luck' ? 'luck' : r.P.kind]: r.P.ref }, '🎁 Đổi quà');
    this.saveMgr.markDirty();
    return r;
  }
  snackBuy(id, n = 5) { const r = funSys.buyPantry(this.save, id, n); this.toast(r.msg, r.ok ? 'good' : 'warn'); if (r.ok) { this.saveMgr.markDirty(); this.emitter.emit('inventory'); } return r; }
  snackMake(id, stars) {
    const r = funSys.makeSnack(this.save, id, stars);
    this.toast(r.msg, r.ok ? 'good' : 'warn');
    if (r.ok) { this.gainXp(3 + stars); this.saveMgr.markDirty(); this.emitter.emit('inventory'); }
    return r;
  }

  // ----- 🎁 quà chung (Sổ thưởng, điểm danh, đổi quà) -----
  /** rw: { coins, xu, luck, gold, seeds (số hạt ngẫu nhiên), egg, outfit, decor } */
  grantReward(rw, label = '🎁') {
    const s = this.save, parts = [];
    if (rw.coins) { s.player.coins += rw.coins; parts.push(`+${rw.coins.toLocaleString('vi-VN')} 💰`); }
    if (rw.xu) { funSys.F(s).xu += rw.xu; parts.push(`+${rw.xu} 🪙`); }
    if (rw.luck || rw.gold) { luck.grantTickets(s, { luck: rw.luck || 0, gold: rw.gold || 0 }); this.emitter.emit('luck'); if (rw.luck) parts.push(`+${rw.luck} 🎟️`); if (rw.gold) parts.push(`+${rw.gold} 🎫`); }
    if (rw.seeds) {
      const ids = this.unlockedFlowers().filter((id) => !FLOWERS[id].salt);
      for (let i = 0; i < rw.seeds; i++) { const k = variants.vkey(ids[Math.floor(Math.random() * ids.length)]); s.inventory.seeds[k] = (s.inventory.seeds[k] || 0) + 1; }
      parts.push(`+${rw.seeds} 🌱 hạt`);
    }
    if (rw.egg) { petsSys.addEgg(s, rw.egg); this.syncPets(); parts.push(`${EGGS[rw.egg].icon} ${EGGS[rw.egg].name}`); }
    if (rw.outfit) { const isNew = wardrobe.grant(s, rw.outfit); parts.push(`👗 ${WARDROBE[rw.outfit].name}${isNew ? '' : ' (đã có)'}`); }
    if (rw.decor) { s.decor.owned[rw.decor] = (s.decor.owned[rw.decor] || 0) + 1; parts.push(`${DECOR[rw.decor].icon} ${DECOR[rw.decor].name} (vào 🎨 để đặt)`); }
    if (parts.length) this.toast(`${label}: ${parts.join(', ')}`, 'good');
    this.audio?.sfx?.chime?.(5);
    this.emitter.emit('inventory');
    this.emitter.emit('style');
    this.emitter.emit('manage');
  }

  // ----- 📖 Sổ thưởng mùa & điểm danh -----
  passAdd(kind, n = 1) {
    if (this.visit) return;
    const r = passSys.add(this.save, kind, n);
    if (r.tierUp) { this.toast(`📖 Sổ thưởng mùa lên bậc ${r.tierUp}! Vào 🗓️ › Sổ mùa để nhận quà`, 'good'); this.emitter.emit('manage'); }
  }
  passClaim(t) {
    const r = passSys.claim(this.save, t);
    if (!r.ok) { this.toast(r.msg, 'warn'); return r; }
    this.grantReward(r.rw, `📖 Quà bậc ${t}`);
    this.saveMgr.markDirty();
    return r;
  }
  doCheckin() {
    const r = passSys.checkin(this.save);
    if (!r.ok) { this.toast(r.msg, 'info'); return r; }
    this.grantReward(r.rw, `📅 Điểm danh ngày ${r.day}`);
    if (r.mile) setTimeout(() => this.grantReward(r.mile, `🎉 Mốc ${r.mile.days} ngày điểm danh`), 1400);
    this.passAdd('checkin');
    this.saveMgr.markDirty();
    this.saveMgr.saveNow('manual');
    return r;
  }

  // ---------------- 🌱 Nụ Mộng (GĐ20B) ----------------
  /** Vẽ lại Đồi Mộng, cầu, kệ nụ... theo save. extra: dấu tạm (khi xem lại cảnh, không ghi vào save) */
  syncStoryWorld(extra = {}) {
    const s = this.save, f = { ...story.S(s).flags, ...extra }, seen = s.story.seen;
    const end = story.ending(s);
    const waking = f.end_wake || f.end_all;
    this.dreamWorld.sync({
      buds: Object.fromEntries(story.BUD_IDS.map((id) => [id, story.budOf(s, id)?.st || null])),
      bridge: !!f.bridge, sleeping: !!(seen.c5_tree || f.tree_bloom) && !waking, bloom: !!f.tree_bloom,
      leaf: !!seen.c6_end, ending: end, gaveBa: !!f.gave_ba, boat: !!f.boat_ready,
    });
    // 🌫️ Mũi Én (GĐ21)
    const cloud = story.S(s).cloud;
    this.muien.sync({
      p: f.en_rain ? Math.max(0.55, cloud / EN_RULES.cloudFull) : Math.min(0.5, cloud / EN_RULES.cloudFull), rain: !!f.en_rain,
      lamp: !f.en_off, sapling: !!f.en_sapling, boat: !!f.boat_ready,
      owned: Object.fromEntries(Object.keys(EN_PLOTS).map((id) => [id, s.farm.plots.some((pl) => pl.parcel === id)])),
    });
    // 🎣 Cồn Lặng (GĐ22): sương mỏng dần theo cốt truyện; tan hẳn ở kết "Sương tan", còn lại một lớp mỏng ở kết "Ở lại trong sương"
    const d = s.story.done, over = !!d.l6;
    const fog = !f.co_open ? 1 : f.co_clear ? 0 : f.co_stay ? 0.3 : d.l5 ? 0.36 : d.l3 ? 0.46 : 0.56;
    this.conlang.sync({
      open: !!f.co_open, fog, fishing: !!f.co_fish,
      spots: Object.fromEntries(Object.entries(FISH_SPOTS).map(([id, sp]) => [id, ['pond', 'vpier'].includes(id) || (sp.need ? !!f[sp.need] : !!f.co_open)])),
      wreck: !!f.co_wreck, flower: over && !!f.co_clear, lamp: !!f.co_lamp, luoiGone: !!f.co_stay && (over || !!f.co_lamp),
    });
    if (f.co_open && this.controls && !this.coRegion) { this.coRegion = { x: 0, z: 0, r: this.controls.regions[0].r, x2: CON.center[0], z2: CON.center[1], r2: CON.camRadius }; this.controls.regions.push(this.coRegion); }
    // 🌸 Đảo Ngàn Hương (GĐ23)
    const has = (k) => !!(f[k] || seen[k]);
    this.huong.sync({
      bridge: !!f.hg_bridge, bridgeSpot: !f.hg_bridge,
      gather: Object.fromEntries(Object.entries(GATHER).map(([id, g]) => [id, !g.need || has(g.need)])),
      shop: f.hg_stay && d.h17 ? 'sen' : f.hg_kept ? 'open' : 'sale',
      fair: !!f.hg_fair, wed: !!f.hg_wed && !!d.h17, chair: !!seen.h18_epi && !f.hg_go,
    });
    if (f.hg_bridge && this.controls && !this.hgRegion) {
      const [ben, ...rest] = HG.lobes, m = HG.lobes.find((l) => l.id === 'meadow');
      this.hgRegion = [{ x: 0, z: 0, r: this.controls.regions[0].r, x2: ben.x, z2: ben.z, r2: ben.r - 2 }];
      for (const l of [ben, ...rest]) if (l !== m) this.hgRegion.push({ x: m.x, z: m.z, r: m.r - 2.5, x2: l.x, z2: l.z, r2: Math.max(4, l.r - 2.5) });
      this.controls.regions.push(...this.hgRegion);
    }
    // mở vùng camera Mũi Én khi đã có thuyền
    // (0.28) vùng quanh đảo rộng ra biển + dải biển nối từ mũi chợ phía đông của đảo chính sang Mũi Én (kéo bản đồ qua lại được)
    if (f.boat_ready && this.controls && !this.enRegion) {
      this.enRegion = [{ x: EN.center[0], z: EN.center[1], r: EN.camRadius }, { x: ISLAND_ZONES.market.at[0], z: ISLAND_ZONES.market.at[1], r: EN.seaLane, x2: EN.center[0], z2: EN.center[1], r2: EN.seaLane }];
      this.controls.regions.push(...this.enRegion);
    }
  }

  // ---------------- 🏡 Nhà của bạn & đảo chính mới (GĐ24) ----------------
  applyHome() { this.world.home.apply(homeSys.homeLook(this.save)); }

  /** Đổi màu / mua / bật tắt vật phẩm nhà. what: { part, id } hoặc { item } */
  homeAction(what) {
    const res = what.item ? homeSys.toggleItem(this.save, what.item) : homeSys.setColor(this.save, what.part, what.id);
    this.toast(res.msg, res.ok ? 'good' : 'warn');
    if (res.ok) {
      this.applyHome();
      if (res.cost) { this.save.stats.spent = (this.save.stats.spent || 0) + res.cost; this.particles.spawn('sparkle', this.world.home.root.position.clone().setY(2.5)); }
      this.saveMgr.markDirty();
      this.emitter.emit('inventory');
    }
    return res;
  }

  /**
   * (GĐ24) Đảo chính đổi hình dạng: cây rừng mới không mọc đè lên đồ trang trí người chơi đã đặt;
   * đồ nào vướng công trình / đường mới thì cất lại vào kho (không mất).
   */
  fixDecorForNewIsland() {
    const placed = this.save.decor.placed, map = this.world.decorMap;
    const near = placed.map((p) => [p.x, p.z, decorSys.sizeOf(p.id) + 0.9]);
    this.world.forest.hideNear(near);
    map.circles = map.circles.filter((c) => c.name !== 'rừng' || !near.some(([x, z, r]) => Math.hypot(c.x - x, c.z - z) < r));
    const bad = placed.filter((p) => !decorSys.checkPlace(placed, p.id, p.x, p.z, map, p.u).ok);
    if (!bad.length) return;
    for (const p of bad) this.save.decor.owned[p.id] = (this.save.decor.owned[p.id] || 0) + 1;
    this.save.decor.placed = placed.filter((p) => !bad.includes(p));
    this.saveMgr.markDirty();
    setTimeout(() => this.toast(`🏝️ Đảo đã mở rộng! ${bad.length} món đồ trang trí vướng đường / công trình mới đã được cất vào kho 🎨, bạn đặt lại nhé.`, 'info'), 4000);
  }

  // ---------------- 🌸 Đảo Ngàn Hương (GĐ23) ----------------
  hgHas(k) { return story.has(this.save, k); }

  /** Dấu tự động cho kết ẩn: đủ 12 trang Sổ Hương · thân với ông Quế (từ 5 ❤️) */
  hgAutoFlags() {
    const f = story.S(this.save).flags;
    if (!f.hg_allpages && craft.pageCount(this.save) >= 12) f.hg_allpages = 1;
    if (!f.hg_quefriend && relations.heartsOf(this.save, 'ong_que') >= 5) f.hg_quefriend = 1;
  }

  /** Cập nhật tiến độ truyện sau khi hái / làm / bán. before = currentAll lấy trước khi thay đổi (nếu có) */
  hgProgress(before = null) {
    const prog = story.checkProgress(this.save, before || story.currentAll(this.save));
    if (prog.chapterDone || prog.stepDone) this.afterStoryProgress(prog);
    else { this.storyKey = this.storyKey && 'x'; this.refreshStory(); }
    this.syncStoryWorld();
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
  }

  /** Bối cảnh để xét chỗ hái có mở không */
  hgCtx() { return { hour: this.clock.hourFloat, day: this.today, has: (k) => this.hgHas(k) }; }

  /** Ghi kết quả hái nguyên liệu sau mini game */
  hgGather(spotId, stars, combo = 0) {
    const s = this.save, g = GATHER[spotId];
    const before = story.currentAll(s);
    favors.recordMiniGame(s, g.game, stars, combo);
    const res = craft.gather(s, spotId, stars, { day: this.today });
    if (stars > 0) this.gainXp(CRAFT_RULES.xpGather + stars);
    if (stars > 0) this.maybeEgg('gather');
    const got = Object.entries(res.got || {});
    this.toast(got.length ? `${g.icon} Hái được: ${got.map(([k, n]) => `${INGREDIENTS[k].icon} ${INGREDIENTS[k].name} ×${n}`).join(', ')}` : `${g.icon} ${res.msg}`, got.length ? 'good' : 'info');
    this.hgProgress(before);
    return res;
  }

  /** Làm 1 mẻ sau mini game chế biến */
  hgMake(id, stars, combo = 0) {
    const s = this.save, p = PRODUCTS[id];
    const before = story.currentAll(s);
    favors.recordMiniGame(s, p.game, stars, combo);
    const res = craft.make(s, id, stars, (k) => this.hgHas(k));
    if (!res.ok) { this.toast(res.msg, 'warn'); return res; }
    this.gainXp(CRAFT_RULES.xpMake + stars * 3);
    this.toast(p.sell === false ? `${p.icon} Đã pha xong ${p.name}.` : `${p.icon} Làm xong ${res.made} ${p.name} ${'⭐'.repeat(res.q) || '(mẻ hơi hỏng)'} — đã bày lên kệ`, 'good');
    // trang Sổ Hương mới ⇒ chiếu hồi ức (trừ trang cuối, trang đó thuộc chương 17)
    if (res.firstPage != null && res.firstPage < 11) story.S(s).queue.push(`hpage_${res.firstPage}`);
    this.hgProgress(before);
    return res;
  }

  hgQuickSell(key) {
    const res = craft.quickSell(this.save, key);
    if (!res.ok) { this.toast(res.msg, 'warn'); return res; }
    this.toast(`💸 Bán ngay cho Sen ${res.n} món: +${res.coins.toLocaleString('vi-VN')} 💰`, 'good');
    this.hgProgress();
    return res;
  }

  hgBuy(id, n) {
    const res = craft.buyIng(this.save, id, n);
    this.toast(res.msg, res.ok ? 'good' : 'warn');
    if (res.ok) { this.saveMgr.markDirty(); this.emitter.emit('inventory'); }
    return res;
  }

  storyIng(id, n) { craft.addIng(this.save, id, n); this.saveMgr.markDirty(); }

  // ---------------- 🎣 câu cá (GĐ22) ----------------
  fishCtx() { return { hour: this.clock.hourFloat, day: this.today, weather: this.save.weather?.today?.type }; }

  /** Quăng cần ở 1 chỗ câu: trừ mồi, quyết định thứ cắn câu (cốt truyện đang cần chai thư / Cá Mộng thì có cơ hội gặp) */
  fishCast(spotId, far) {
    const c = fishing.cast(this.save, spotId, this.fishCtx(), Math.random, { far, wantBottle: story.wants(this.save, 'bottles'), wantMong: story.wants(this.save, 'mong') });
    this.saveMgr.markDirty();
    return c;
  }

  /** Kéo xong: ghi nhận, thưởng, đẩy cốt truyện */
  fishLand(c, landed) {
    const s = this.save;
    const before = story.currentAll(s);
    const res = fishing.land(s, c, landed);
    if (res.kind === 'junk') s.player.coins += res.coins;
    else if (res.kind === 'chest') { s.player.coins += res.coins; if (res.luck) { luck.grantTickets(s, { luck: 1 }); this.emitter.emit('luck'); } }
    else if (res.kind === 'bottle') { if (res.n <= 5) story.S(s).queue.push(res.n === 1 ? 'l3_bottle' : `bottle_${res.n}`); }
    else if (res.kind === 'fish') {
      s.stats.fish = (s.stats.fish || 0) + 1;
      this.gainXp(FISH_RULES.xp[res.fish.t]);
      this.questEvent('fish');
      if (res.fish.t >= 2) this.questEvent('fishrare');
      this.eventPts('fish');
      if (res.pearl) s.player.coins += res.pearl.coins;
      if (res.spotComplete) { s.player.coins += SPOT_REWARD.coins; luck.grantTickets(s, { luck: SPOT_REWARD.luck }); this.toast(`📖 Sưu tầm đủ cá ở ${FISH_SPOTS[res.spotComplete.spot].name}: +${SPOT_REWARD.coins} 💰 +${SPOT_REWARD.luck} 🎟️`, 'good'); this.emitter.emit('luck'); }
    } else if (res.kind === 'mong') this.gainXp(FISH_RULES.xp[4]);
    const prog = story.checkProgress(s, before);
    if (prog.chapterDone || prog.stepDone) this.afterStoryProgress(prog);
    else { this.storyKey = this.storyKey && 'x'; this.refreshStory(); this.saveMgr.markDirty(); }
    this.emitter.emit('inventory');
    return res;
  }

  /** Sau khi mua / đổi ở quầy cá */
  afterFishTrade(res) {
    if (!res.ok) { if (res.msg) this.toast(res.msg, 'warn'); return res; }
    if (res.coins) { const extra = Math.round(res.coins * (econ.perkMult(this.save, 'fish') - 1)); if (extra > 0) { this.save.player.coins += extra; res.coins += extra; } } // (0.31) Cồn Lặng phát triển
    if (res.msg) this.toast(res.msg, 'good');
    if (res.coins) { this.toast(`🐟 Bán ${res.n} con cá: +${res.coins.toLocaleString('vi-VN')} 💰`, 'good'); }
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    return res;
  }

  storyBait(id, n) { const st = fishing.F(this.save); st.bait[id] = (st.bait[id] || 0) + n; st.baitSel = id; this.syncStoryWorld(); this.saveMgr.markDirty(); }
  storyRod(id) { fishing.grantRod(this.save, id); story.setFlag(this.save, `rod_${id}`); this.saveMgr.markDirty(); }

  // ---------------- 🌫️ Mũi Én (GĐ21) ----------------
  get atEn() { return this.controls.target.x > 40; }

  /** (0.27.1) Vùng nhạc nền theo chỗ máy quay đang nhìn: en | lang | huong | village | night | main */
  musicAreaNow() {
    if (this.visit) return 'main';
    if (this.atEn) return 'en';
    const { x, z } = this.controls.target;
    const near = (cx, cz, r) => Math.hypot(x - cx, z - cz) < r;
    if (near(CON.center[0], CON.center[1], CON.radius + 2)) return 'lang';
    if (HG.lobes.some((l) => near(l.x, l.z, l.r + 1))) return 'huong';
    if (near(VILLAGE.center.x, VILLAGE.center.z, VILLAGE.radius - 2)) return 'village';
    const h = this.clock?.hourFloat ?? 12;
    return h >= AUDIO.music.nightFrom || h < AUDIO.music.nightTo ? 'night' : 'main';
  }

  /** Ra khơi: đang ở Đảo Mây thì sang Mũi Én và ngược lại */
  sail(to = null) {
    if (!story.has(this.save, 'boat_ready')) { this.toast('Chưa có thuyền ra khơi. Theo cốt truyện 🌫️ Mũi Én trong 📖 Sổ tay nhé!', 'info'); return; }
    if (this.cine || this.visit) return;
    this.syncStoryWorld();
    const dest = to || (this.atEn ? 'home' : 'en');
    const p = dest === 'en' ? EN.dock : EN.homeDock;
    this.controls.focusOn(new THREE.Vector3(p[0] + (dest === 'en' ? 4.5 : -1.5), 0, p[1] + (dest === 'en' ? -0.5 : -6)), 1.05);
    this.toast(dest === 'en' ? '⛵ Giong buồm sang Mũi Én...' : '⛵ Giong buồm về Đảo Mây...', 'info');
    this.audio?.sfx?.chime?.(3);
  }

  /** Nhận 1 lô bậc thang ở Mũi Én (trong cảnh truyện) */
  storyPlot(id) {
    const s = this.save;
    if (!EN_PLOTS[id] || s.farm.plots.some((p) => p.parcel === id)) return;
    s.farm.plots.push({ ...createPlot(`plot-${id}`), parcel: id });
    if (!this.visit) this.farmView.build(s);
    this.updateLockedSlots();
    this.syncStoryWorld();
    this.audio?.sfx?.chime?.(4);
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
  }

  storySeeds(key, n) {
    const inv = this.save.inventory.seeds;
    inv[key] = (inv[key] || 0) + n;
    this.emitter.emit('inventory');
    this.saveMgr.markDirty();
  }

  /** ☁️ Thu hoạch ở Mũi Én ⇒ cộng điểm "Mây về" (đảo xanh dần, mở chương kế) */
  gainCloud(n, pos) {
    const before = story.currentAll(this.save);
    const total = story.addCloud(this.save, n);
    if (pos) this.emitter.emit('float', { pos: pos.clone().setY(1.7), text: `+${n} ☁️`, small: true });
    this.syncStoryWorld();
    const res = story.checkProgress(this.save, before);
    if (res.chapterDone || res.stepDone) this.afterStoryProgress(res);
    else if (total % 20 < n) this.toast(`☁️ Mây về: ${total} điểm. Sương trên đồi Mũi Én dày thêm một chút.`, 'info');
  }

  /** Nhận 1 nụ trong cảnh truyện */
  storyBud(id) {
    if (!story.getBud(this.save, id, this.today)) return;
    this.syncStoryWorld();
    this.audio?.sfx?.chime?.(3);
    this.saveMgr.markDirty();
  }

  /** Trao hoa cho chủ (lệnh 'give' trong cảnh) */
  storyGive(id) {
    if (!story.giveBud(this.save, id)) return;
    this.syncStoryWorld();
    this.audio?.sfx?.chime?.(5);
    this.saveMgr.markDirty();
  }

  /** Mỗi 0,25 giây: nụ nào gặp đúng khoảnh khắc thì nở (cảnh nở tự chiếu ngay sau đó) */
  budTick() {
    if (this.cine || this.visit) return;
    const bloomed = story.budTick(this.save, { weather: this.save.weather?.today?.type, hour: this.clock.hourFloat, day: this.today });
    if (!bloomed.length) return;
    for (const id of bloomed) this.toast(`🌸 ${BUDS[id].flower} đã nở trên kệ Nụ Mộng!`, 'good');
    this.syncStoryWorld();
    this.storyKey = this.storyKey && 'x';
    this.refreshStory();
    this.saveMgr.markDirty();
  }

  budWater(id) {
    const r = story.waterBud(this.save, id, this.today);
    if (!r.ok) { this.toast(r.msg, 'info'); return r; }
    this.particles.spawn('sparkle', this.dreamWorld.shelfPos().setY(1.2));
    this.toast(r.streak >= r.need ? '💧 Đủ ba ngày rồi! Cái nụ đang hé ra...' : `💧 Đã tưới ${r.streak}/${r.need} ngày liền. Mai nhớ tưới tiếp nhé!`, 'good');
    this.saveMgr.markDirty();
    return r;
  }

  /** Giữ hoa ở tiệm */
  budKeep(id) {
    const before = story.currentAll(this.save);
    if (!story.keepBud(this.save, id)) return false;
    this.toast(`🌸 ${BUDS[id].flower} ở lại tiệm: +${STORY_RULES.budBeauty} điểm xinh xắn. Sau này vẫn trao lại được.`, 'good');
    this.afterStoryProgress(story.checkProgress(this.save, before));
    this.emitter.emit('quests');
    return true;
  }

  /** Trao lại cho chủ: chiếu cảnh trao */
  budGive(id) {
    const b = story.budOf(this.save, id);
    if (!b || !['bloom', 'kept'].includes(b.st)) return null;
    return this.playScene(BUDS[id].give);
  }


  /** Người chơi chọn 1 câu trong cảnh: ghi dấu, cộng điểm tình thân */
  storyChoice(opt) {
    const r = story.applyChoice(this.save, opt);
    for (const b of r.bonds) this.afterBond(b.id, b.res);
    this.syncStoryWorld(); // lựa chọn có thể đổi cảnh vật ngay (vd sương tan)
    this.saveMgr.markDirty();
    return r;
  }

  /** Chạm vào bé Mơ ban đêm: có cảnh truyện thì chiếu, không thì Mơ nói vu vơ / nhắc việc */
  tapMo() {
    const t = this.storyTrigger('mo');
    if (t) { this.playScene(t.scene); return; }
    const p = this.storyView.actorPos('mo');
    if (p) { this.storyView.emote(p.clone().setY(1.75), '🎵'); this.particles.spawn('sparkle', p.clone().setY(0.9)); }
    this.toast(`✨ Mơ: “${story.moLine(this.save)}”`, 'info');
    this.audio?.sfx?.chime?.(2);
  }

  // ---------------- 🪴 treo hoa (0.20) ----------------
  /** Treo / gỡ 1 loài ở tiệm */
  toggleDisplay(id) {
    // đang tự treo ⇒ bắt đầu chỉnh từ danh sách tự treo hiện tại
    if (shop.isAutoDisplay(this.save)) this.save.shop.display = shop.autoDisplayList(this.save, this.unlockedFlowers());
    const res = shop.toggleDisplay(this.save, id, this.unlockedFlowers());
    if (!res.ok) { this.toast(res.msg, 'warn'); return res; }
    this.applyShopDisplay();
    this.saveMgr.markDirty();
    this.emitter.emit('shop');
    return res;
  }

  /** Vẽ các giỏ hoa đang treo dưới mái hiên tiệm */
  applyShopDisplay() {
    const list = shop.displayedFlowers(this.save, this.unlockedFlowers());
    this.shopDispKey = list.join(',');
    if (this.shopDisp) this.world.shop.remove(this.shopDisp);
    this.shopDisp = shopDisplayBaskets(list);
    this.world.shop.add(this.shopDisp);
  }

  /** (0.26.1) Tự treo theo kho: kho đổi thì giỏ hoa trước tiệm đổi theo */
  refreshAutoDisplay() {
    if (!shop.isAutoDisplay(this.save)) return;
    if (shop.displayedFlowers(this.save, this.unlockedFlowers()).join(',') !== this.shopDispKey) { this.applyShopDisplay(); this.emitter.emit('shop'); }
  }

  /** Bật lại "tự treo theo kho" (gỡ hết loài tự chọn) hoặc tắt hẳn (bán mọi loài) */
  setAutoDisplay(on) {
    const sh = this.save.shop;
    sh.display = [];
    sh.autoDisp = !!on;
    sh.upcoming = [];
    this.applyShopDisplay();
    this.saveMgr.markDirty();
    this.emitter.emit('shop');
    this.toast(on ? '✨ Tiệm tự treo những loài đang có nhiều trong kho' : '🌼 Bán mọi loài: khách hỏi bất kỳ loài nào đã mở', 'info');
  }

  /** (0.26.1) Hẹn khách mai quay lại: khách để lại đơn đặt trước, không mất uy tín */
  promiseLater(customerId) {
    const s = this.save;
    const c = s.shop.customers.find((x) => x.id === customerId);
    if (!c) return;
    const order = c.request.type !== 'bouquet' ? orders.makePreorder(s, this.now, Math.random, c.npc, c.request.flower) : null;
    if (!order) { this.toast(`Đã đủ ${DISPLAY.preorderMax} đơn đặt trước (hoặc khách muốn bó hoa) — chỉ còn cách từ chối`, 'warn'); return; }
    s.shop.customers.splice(s.shop.customers.indexOf(c), 1);
    this.customers.leave(c.id, 'happy');
    this.toast(`📝 ${shop.npcOf(c.npc).name}: “Được, mai cô quay lại lấy ${order.items[0].n} cành ${FLOWERS[order.items[0].sp].name.toLowerCase()}!” (xem 📋 › Đơn hàng)`, 'good');
    this.saveMgr.markDirty();
    this.emitter.emit('shop');
    this.emitter.emit('quests');
  }

  // ---------------- GĐ18: thành tựu, sự kiện tuần, quy mô tiệm ----------------
  eventPts(kind, ctx = {}) {
    if (this.visit) return;
    const r = goals.addEventPoints(this.save, kind, ctx);
    if (!r) return;
    if (r.reachedNew) this.toast(`📅 Sự kiện tuần: đạt mốc quà mới (${this.save.event.pts} điểm)! Vào 📋 › Sự kiện để nhận`, 'good');
    this.saveMgr.markDirty();
    this.emitter.emit('quests');
  }

  /** (0.31) Thư kết cục của khách tâm sự: nhận quà + điểm phong cách, hiện thư */
  taleLetters() {
    if (this.visit || this.cine) return;
    const br = gardenSys.G(this.save).breed;
    if (br && this.now >= br.readyAt && this.breedNote !== br.readyAt) { this.breedNote = br.readyAt; this.toast('🧬 Hạt lai ở 🌿 Vườn ươm đã sẵn sàng — vào nhận nhé!', 'good'); }
    const due = talesSys.takeLetters(this.save, this.now);
    for (const l of due) {
      const rw = l.def.reward || {};
      this.grantReward({ coins: rw.coins || 0 });
      if (rw.xp) this.gainXp(rw.xp);
      if (rw.rep) this.save.player.reputation += rw.rep;
      for (const [k, v] of Object.entries(rw.style || {})) talesSys.addStyle(this.save, k, v);
      this.saveMgr.markDirty();
      setTimeout(() => this.emitter.emit('tale-letter', l), 600);
    }
  }

  checkGoals() {
    const s = this.save;
    this.manageTick(); // (GĐ25) kế hoạch hôm nay, hợp đồng tiệc mới
    this.taleLetters(); // (0.31) thư kết cục của khách tâm sự
    this.lifeTick(); // (0.32) đời sống làng
    // (0.31) chuỗi cung ứng: đảo sang chu kỳ mới
    for (const c of econ.ensureCycles(this.save, dayOf(this.now), (f) => story.has(this.save, f))) {
      if (c.decayed && !this.visit) this.toast(`${ISLANDS[c.id].icon} ${ISLANDS[c.id].name} vắng dần vì lâu không nhận hàng (−${c.decayed} phát triển). Xem 📈 › Quần đảo`, 'warn');
    }
    this.syncFun(); // (GĐ26) Khu Vui Chơi: mở cửa / lễ hội tối Thứ Bảy
    if (!this.visit && passSys.canCheckin(this.save) && this.checkinNote !== passSys.vnDate() && this.featureOpen('manage')) {
      this.checkinNote = passSys.vnDate();
      setTimeout(() => this.toast('📅 Hôm nay chưa điểm danh! Vào 🗓️ › 📖 Sổ mùa để nhận quà', 'info'), 3500);
      this.emitter.emit('manage');
    }
    this.refreshAutoDisplay(); // (0.26.1) tự treo hoa theo kho
    const { changed, theme } = goals.ensureEvent(s);
    if (changed) {
      this.saveMgr.markDirty();
      if (s.player.level >= 2) this.toast(`📅 Sự kiện tuần mới: ${theme.icon} ${theme.name}! Xem ở 📋 › Sự kiện`, 'info');
      this.emitter.emit('quests');
    }
    const n = goals.claimableAch(s);
    if (n > this.achSeen) {
      this.toast(`🏅 Đạt thành tựu mới! Vào 📋 › Thành tựu để nhận thưởng`, 'good');
      this.audio?.sfx?.chime?.(4);
      this.emitter.emit('quests');
    }
    this.achSeen = n;
  }

  claimAchievement(id) {
    const res = goals.claimAch(this.save, id);
    if (!res.ok) { this.toast(res.msg, 'warn'); return res; }
    this.toast(`🏅 ${res.a.name} — huy chương ${['Đồng', 'Bạc', 'Vàng'][res.tier]}! +${goals.rewardText(res.rw)}${res.unlockTitle ? ` · Mở danh hiệu "${res.a.title}"` : ''}`, 'good');
    this.audio?.sfx?.chime?.(4 + res.tier);
    this.particles.spawn('sparkle', this.player.root.position.clone().setY(1.2));
    this.achSeen = goals.claimableAch(this.save);
    this.afterGoalReward();
    return res;
  }

  claimEventMilestone(i) {
    const res = goals.claimEvent(this.save, i);
    if (!res.ok) { this.toast(res.msg, 'warn'); return res; }
    const decor = res.decor ? DECOR[res.decor] : null;
    this.toast(`📅 Quà sự kiện: ${goals.rewardText(res.rw) || ''}${decor ? ` + ${decor.icon} ${decor.name} (vào 🎨 để đặt)` : ''}${i === EVENT_MILESTONES.length - 1 ? ' — Về đích tuần này! 🎉' : ''}`, 'good');
    this.audio?.sfx?.chime?.(5);
    this.afterGoalReward();
    return res;
  }

  setTitle(id) {
    if (goals.setTitle(this.save, id)) { this.saveMgr.markDirty(); this.emitter.emit('xp'); this.emitter.emit('quests'); }
  }

  upgradeShop() {
    const res = goals.upgradeShop(this.save);
    if (!res.ok) { this.toast(res.msg, 'warn'); return res; }
    this.applyShopLevel();
    this.controls.focusOn(ZONES.shop.center.clone(), 1.4);
    this.particles.spawn('sparkle', ZONES.shop.center.clone().setY(3));
    this.particles.spawn('leaf', ZONES.shop.center.clone().setY(2));
    this.toast(`🏪 Tiệm đã nâng lên "${res.tier.icon} ${res.tier.name}"! ${res.tier.desc}`, 'good');
    this.audio?.sfx?.chime?.(6);
    this.afterGoalReward();
    return res;
  }

  /** Gắn phần xây thêm của tiệm theo quy mô */
  applyShopLevel() {
    if (this.shopUpg) this.world.shop.remove(this.shopUpg);
    this.shopUpg = shopUpgrades(this.save.shopLevel || 0);
    this.shopUpg.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    this.world.shop.add(this.shopUpg);
  }

  afterGoalReward() {
    this.saveMgr.markDirty();
    this.saveMgr.saveNow('manual');
    this.emitter.emit('inventory');
    this.emitter.emit('luck');
    this.emitter.emit('quests');
    this.emitter.emit('xp');
  }

  // ---------------- 🍀 Vận May (GĐ15) ----------------
  /** Vé mỗi ngày (ngày thật, giờ VN) — gọi khi vào game và định kỳ */
  claimDailyLuck() {
    if (this.visit) return null;
    const rw = luck.claimDaily(this.save);
    if (!rw) return null;
    this.saveMgr.markDirty();
    this.emitter.emit('luck');
    this.toast(`🍀 Quà hằng ngày: +${rw.luck} 🎟️ vé may mắn! ${this.featureOpen('luck') ? 'Bấm 🍀 để mở gói' : `Vận May mở khi đạt cấp ${this.featureLevel('luck')}`}`, 'good');
    return rw;
  }

  /** Mở gói. pay: 'ticket' | 'coins' */
  /** (0.29.8) Mở 10 lần liền (phải đủ vé / tiền cho cả 10 lần). Trả về { ok, list: [kết quả từng lần] } */
  openLuckPackMulti(packId, pay = 'ticket', n = 10) {
    const chk = luck.canOpenMulti(this.save, packId, pay, n);
    if (!chk.ok) { this.toast(chk.msg, 'warn'); return chk; }
    const list = [];
    for (let i = 0; i < n; i++) {
      const res = luck.openPack(this.save, packId, pay);
      if (!res.ok) break;
      if (res.reward.type === 'upgrade') this.applyUpgradeEffects();
      if (res.reward.luckFlower && res.reward.isNew) this.emitter.emit('book');
      list.push(res);
    }
    this.maybeEgg(packId === 'gold' ? 'luckGold' : 'luckNormal', 1600);
    this.saveMgr.markDirty(); this.saveMgr.saveNow('manual');
    this.emitter.emit('inventory'); this.emitter.emit('luck'); this.emitter.emit('tool', this.tool);
    return { ok: true, list };
  }

  openLuckPack(packId, pay = 'ticket') {
    const res = luck.openPack(this.save, packId, pay);
    if (!res.ok) { this.toast(res.msg, 'warn'); return res; }
    const rw = res.reward;
    if (rw.type === 'upgrade') this.applyUpgradeEffects();
    this.maybeEgg(packId === 'gold' ? 'luckGold' : 'luckNormal', 1600); // (GĐ26) trứng thú cưng kèm gói
    if (rw.luckFlower && rw.isNew) this.emitter.emit('book');
    this.saveMgr.markDirty();
    this.saveMgr.saveNow('manual');
    this.emitter.emit('inventory');
    this.emitter.emit('luck');
    this.emitter.emit('tool', this.tool);
    return res;
  }

  exchangeShards(what, id) {
    const res = luck.exchangeShards(this.save, what, id);
    this.toast(res.ok ? `🧩 Đã đổi: ${res.text}` : res.msg, res.ok ? 'good' : 'warn');
    if (!res.ok) return res;
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    this.emitter.emit('luck');
    this.emitter.emit('tool', this.tool);
    return res;
  }

  /** 🎮 Chơi mini game cho vui (Sổ tay › Mini game): chỉ ghi kỷ lục, không thưởng */
  recordPractice(kind, stars, combo) {
    const r = favors.recordMiniGame(this.save, kind, stars, combo);
    this.saveMgr.markDirty();
    return r;
  }

  claimFreeSeeds() {
    const day = this.clock.day;
    if (this.save.stats.lastFreePackDay === day) {
      this.toast('Hôm nay bạn đã nhận rồi, mai quay lại nhé!', 'warn');
      return false;
    }
    this.save.stats.lastFreePackDay = day;
    for (const [id, n] of Object.entries(STARTER.freeSeedsPack)) { const k = variants.vkey(id); this.save.inventory.seeds[k] = (this.save.inventory.seeds[k] || 0) + n; }
    this.save.inventory.items.fertilizer = (this.save.inventory.items.fertilizer || 0) + 3;
    this.toast('🎁 Đã nhận gói hạt giống + 3 phân bón!', 'good');
    this.saveMgr.markDirty();
    this.emitter.emit('inventory');
    return true;
  }

  fastForward(hours) {
    const ev = this.advance(hours * 60);
    this.refreshFarm();
    this.toast(`⏩ Đã tua nhanh ${hours} giờ game`, 'info');
    this.emitter.emit('refresh');
    return ev;
  }

  /** Mức đồ họa đang dùng thực tế */
  get graphicsLevel() {
    const q = this.save.settings.quality || 'auto';
    return q === 'auto' ? this.autoLevel : q;
  }

  applyGraphics() {
    this.graphics = this.stage.applyQuality(this.graphicsLevel);
    this.weatherFx.density = ['low', 'battery'].includes(this.graphicsLevel) ? 0.4 : 1;
    this.emitter.emit('graphics', this.graphicsLevel);
  }

  setQuality(q) {
    this.save.settings.quality = q;
    this.saveMgr.markDirty();
    this.applyGraphics();
  }

  /** Chế độ Tự động: máy chậm thì giảm 1 bậc */
  reportFps(fps) {
    if ((this.save.settings.quality || 'auto') !== 'auto' || fps >= GRAPHICS.autoMinFps) return;
    // (0.30.0) đã ở mức Thấp mà vẫn tụt khung (thường do máy nóng tự hạ xung) ⇒ chuyển Tiết kiệm pin cho máy nguội lại
    const next = { high: 'medium', medium: 'low', ...(this.stage.isMobile && fps < GRAPHICS.heatFps ? { low: 'battery' } : {}) }[this.autoLevel];
    if (!next) return;
    this.autoLevel = next;
    this.applyGraphics();
    this.toast(next === 'battery'
      ? '🔥 Máy đang nóng, đã chuyển sang "Tiết kiệm pin" cho máy nguội lại (đổi trong ⚙️ Cài đặt)'
      : `🐢 Máy hơi chậm, đã giảm đồ họa xuống "${GRAPHICS.levels[next].name}" cho mượt hơn (đổi trong ⚙️ Cài đặt)`, 'info');
  }

  toast(text, type = 'info') { this.emitter.emit('toast', { text, type }); }

  /** Chuyển tọa độ 3D -> màn hình (cho chữ bay lên) */
  toScreen(pos) {
    const v = pos.clone().project(this.stage.camera);
    const r = this.stage.renderer.domElement.getBoundingClientRect();
    return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height };
  }
}

/** Vật và mọi lớp cha đều đang hiện (three.js không tự kiểm tra khi dò chạm) */
function isShown(o) {
  while (o) { if (!o.visible) return false; o = o.parent; }
  return true;
}
