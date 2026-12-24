// 申命記第四章：七幕。不可加添 → 山下 → 謹慎 → 烈火 → 尋求 → 何曾有過 → 三座城
import { Actor, Glows, P2, bg, field, flash, input, later, look, people, petals, plant, play, presence, rig, setMood, stars, tail, title, tween, tweenEnv, veil } from './kit.js';
import { faceEveryone, tremble, walkTo } from './troupe.js';
import { pillar } from './signs.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, each, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, picture, pictureHeight, pictureRow, skyPictures } from './visions.js';
import { assembly } from './moab.js';
import { burningMountain, greatTablets } from './horeb.js';
import { PLACES_ON_MAP, mapOfCanaan } from './landmap.js';
import { passersBy, village } from './town.js';
import { approach } from './deeds.js';


async function neitherAddNorTake() {
  const camp = assembly({ ...SKY.morning, place: 'moabplain' }, { centre: 10, offset: 3 }), sky = skyPictures(10, { except: ['兒子'] }), scroll = picture('scroll', 10, pictureHeight() + (P2() ? 0.2 : 0), { size: P2() ? 4.4 : 4 }); sky.on = false;
  await arrive(10, '走到聽律例典章的人當中'); await tell(1, 4, { '你們要聽': () => { camp.crowd.respond('up', 4); play('harp'); }, '律例典章': () => { bg(scroll.form(1.4)); play('light'); }, '不可加添': 'thud', '也不可刪減': 'thud', '巴力‧毘珥': () => { bg(scroll.fade(1)); play('low'); }, '今日全都存活': () => { play('rise'); bg(camp.glory.to(1.2, 1.6)); camp.crowd.respond('pray', 4); } });
  const nations = people([['kingB', 3.6, -4.4, 'plum'], ['merchant', 5, -4.8, 'teal'], ['egypt', 15, -4.8, 'linen'], ['kingA', 16.4, -4.4, 'clay']], { birth: 0.001 }); await tell(5, 8, { '萬民眼前': () => { each(nations, 0.3, person => bg(person.a.birth(1.2))); play('chime'); }, '這大國的人': () => faceEveryone(nations, 'up'), '與他們相近': () => { play('light'); bg(camp.glory.to(2, 1.8)); }, '求告他': () => camp.crowd.respond('pray', 5), '公義的': () => { glimpse('scales:even', 10, pictureHeight(), { size: 2.8, seconds: 5 }); play('harp'); } }); await close();
}

async function footOfTheMountain() {
  const fire = burningMountain({}, { centre: 11, blaze: 0.35 }), moses = people([['moses', 14.6, -1.8, 'fine']], { sp: 1.6 })[0]; moses.face('up'); await arrive(11, '走到山下', { up: [5.2, 4.2], reach: [6.6, 11, 10] });
  await tell(9, 11, { '保守你的心靈': () => { glimpse('heart', 9, P2() ? 4 : 3.4, { size: 1.8 }); play('heart'); }, '子子孫孫': 'chime', '那日': () => { bg(fire.quake(0.16, 2)); }, '招聚百姓': () => { fire.people.forEach(person => bg(walkTo(person, person.p.x + 0.8))); play('step'); }, '敬畏我': () => faceEveryone(fire.people, 'bow'), '站在山下': () => faceEveryone(fire.people, 'up'), '火焰沖天': () => { bg(fire.burn(1.2, 1.6)); play('fire'); play('rumble'); }, '密雲': () => { bg(fire.lightning()); } });
  await tell(12, 14, { '從火焰中': () => { play('light'); play('rumble'); bg(tween(2.4, t => { flash.white = 0.22 * Math.sin(t * Math.PI); })); }, '只聽見聲音': () => tremble(fire.people), '沒有看見形像': 'wind', '十條誡': () => { const stones = greatTablets(11, { height: P2() ? 5.2 : 3.2 }); bg(stones.show(1.4)); each(Array.from({ length: 10 }, (_, index) => index + 1), 0.34, number => { later(1.2, () => bg(stones.write(number))); }); }, '教訓你們': () => { moses.face('down'); play('harp'); } }); await close();
}

async function takeCare() {
  // 夜裡：地上、海裡、天上的樣子一樣一樣出現，都不是上帝
  field({ ...SKY.night, place: 'moabplain' }, { x0: -34, w: 120, hill: 1, n: 420, fl: 0.1, cr: 0.02 }); setMood('night'); const gw = new Glows(300); stars(gw, 170, 20, 80, { y: 7, h: 15, t: 0.5 }); plant([[-9, -5.4, 'olive'], [18, -5.6, 'fig'], [40, -5.4, 'olive']]);
  const idols = ['carvedimage', 'goldcalf', 'carvedimage:wood', 'carvedimage:silver'].map((art, index) => new Actor(art, 11 + index * 2.1, -3, { scale: 1, birth: 0.001 })), father = people([['father', 1.4, 0.3, 'ochre'], ['boy', 0.6, 0.8, 'sky', 0.7]], { sp: 3.4 }); tail(father, 1.3, 0.8); await setOut(0);
  await walkAndListen([[9.4, '和這一家人往前走', 15, 16, { '沒有看見甚麼形像': 'low', '雕刻偶像': () => { each(idols, 0.4, idol => bg(idol.birth(1))); play('low'); }, '男像女像': 'wind' }]]); each(idols, 0.3, idol => bg(veil(idol, 0.001, 1.4)));
  const beasts = pictureRow(['beast:lion', 'sky:eagle', 'snake:crawl', 'sea:fishA'], 23, pictureHeight(), { size: 2.2, colour: '#c8d4ff' }); await walkAndListen([[19.6, '再往前走', 17, 18, { '走獸的像': () => bg(beasts[0].form(0.8)), '飛鳥的像': () => bg(beasts[1].form(0.8)), '爬物的像': () => bg(beasts[2].form(0.8)), '魚的像': () => bg(beasts[3].form(0.8)), '18+': () => beasts.hide() }]]);
  look(24, [6.1, 10, 9], { up: [5.4, 4], turn: 'up' }); father.forEach(person => { person.stay(); person.face('up'); }); await tell(19, 20, { '向天舉目': () => { play('star'); bg(tweenEnv({ stars: 1.8 }, 2)); }, '日月星': 'rise', '勾引': () => play('low'), '鐵爐': () => { const furnace = picture('ironfurnace', 24, pictureHeight() - 1, { size: 3.6, colour: '#ffb060' }); bg(furnace.form(1)); play('fire'); later(5, () => bg(furnace.fade(1))); }, '產業的子民': () => { play('light'); bg(presence(24, -2.6, 0.5, 9).to(1.3, 2)); } }); await close();
}

async function consumingFire() {
  const camp = assembly({ ...SKY.ember }, { river: true, count: P2() ? 10 : 16, leaders: true, mood: 'grief', offset: 6 }); camp.voice.on = false; camp.moses.face('side'); await arrive(10, '走到河邊'); const flame = pillar(10, -5.2, { width: 3.4, height: 12, y: 0.4, heat: 1 });
  await tell(21, 22, { '向我發怒': 'low', '不容我過約旦河': () => { camp.moses.face('up'); play('splash'); bg(walkTo(camp.moses, 11, -4.1)).then(() => camp.moses.face('up')); }, '死在這地': () => { camp.moses.face('glum'); play('low'); }, '你們必過去': () => { camp.crowd.respond('up', 4); play('harp'); } });
  camp.voice.on = true; skyPictures(10, { except: ['烈火'] }); await tell(23, 24, { '所立的約': 'chime', '雕刻偶像': 'low', '烈火': () => { bg(flame.to(1, 1)); play('fire'); play('light'); camp.crowd.respond('bow', 6); bg(tweenEnv({ mid: '#c4583c', bot: '#ff9450' }, 2)); }, '忌邪的': () => { play('rumble'); bg(tween(1.6, t => { rig.shake = 0.14 * Math.sin(t * Math.PI); })); } }, { endHold: 2.6 }); await close();
}

async function youWillFindHim() {
  // 住久了，忘記了；被趕散，又在那裡尋求
  const homes = village({ ...SKY.harvest, place: 'hebron' }, { houses: 6, well: 12 }), folk = passersBy([['father', 6, -1.4, 'plum'], ['mother', 9, -1.8, 'rose'], ['girl', 11, -0.8, 'sun', 0.7], ['youth', 14, -1.3, 'moss']]), idol = new Actor('carvedimage', 10, -3, { scale: 1.1, birth: 0.001 }); await arrive(10, '走進村子');
  await tell(25, 26, { '生子生孫': 'chime', '雕刻偶像': () => { bg(idol.birth(1.2)); folk.forEach(person => { person.halted = true; person.to = null; person.face('up'); }); play('low'); }, '惹他發怒': 'thunder', '呼天喚地': () => { bg(tweenEnv({ ...SKY.storm }, 2)); play('wind'); }, '速速滅盡': () => { homes.dark(); bg(veil(idol, 0.001, 1.4)); }, '除滅': 'low' }); await close(1);
  await changeScene(() => { field({ ...SKY.deepnight, place: 'steppe' }, { x0: -34, w: 100, hill: 0.8, n: 160, fl: 0, cr: 0 }); setMood('night'); }, { dark: 0.1 }); const exiles = people([['father', 7, -1, 'dim'], ['mother', 8.6, -1.4, 'ash'], ['boy', 9.8, -0.6, 'dim', 0.7], ['elder', 12.4, -1.2, 'ash'], ['crone', 13.8, -0.9, 'dim']], { sp: 1.4 }), light = presence(10, -2.4, 0.5, 10), wooden = [6.4, 14.6].map(x => new Actor('carvedimage:wood', x, -4, { scale: 1.2 })); exiles.forEach(person => person.face('glum')); standBy(10);
  await tell(27, 28, { '分散在萬民中': 'wind', '人數稀少': 'low', '不能看': 'low', '不能聞': () => wooden.forEach(item => { bg(tween(1.4, t => { item.mesh.rotation.z = 0.5 * t; }).then(() => veil(item, 0.001, 1))); }) }); input.lock = false; const lamp = { p: { x: 10, y: 0.75, z: 0.6 } }; await approach(lamp, '走到他們中間尋求耶和華', 1.4); look(10, [6.1, 10, 8.2], { turn: 'up' });
  await tell(29, 31, { '尋求耶和華': () => { exiles.forEach(person => person.face('pray')); bg(light.to(0.7, 2)); play('harp'); }, '就必尋見': () => { bg(light.to(1.8, 2)); play('light'); bg(tweenEnv({ ...SKY.dawn }, 6)); }, '歸回': 'rise', '憐憫的': () => { exiles.forEach(person => person.face('up')); petals(24, 10, 14); }, '所立的約': 'chime' }, { endHold: 2.4 }); await close(2, '#fff3d6');
}

async function hasItEverBeen() {
  const fire = burningMountain({ stars: 1.1 }, { centre: 11, blaze: 0.8, mood: 'sky' }), sky = skyPictures(10.4, { except: ['火焰'], height: P2() ? 9.4 : 8 }); sky.on = false; await arrive(11, '站在百姓旁邊往山上看', { up: [5.2, 4.2], reach: [6.6, 11, 10] });
  await tell(32, 34, { '造人在世': () => { play('chime'); }, '從天這邊到天那邊': () => { bg(tweenEnv({ stars: 1.8 }, 2)); play('star'); }, '在火中說話': () => { bg(fire.burn(1.2, 1.4)); play('rumble'); play('light'); }, '還能存活': () => faceEveryone(fire.people, 'pray'), '一國的人民領出來': 'step', '大能的手': () => { glimpse('hand', 11, P2() ? 4.4 : 3.6, { size: 3.6, seconds: 3.4 }); play('light'); }, '在埃及': 'splash' });
  await tell(35, 40, { '除他以外': () => { play('light'); }, '從天上使你聽見': 'rise', '他的烈火': () => { bg(fire.quake(0.14)); play('fire'); }, '愛你的列祖': 'harp', '領你進去': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0.3 }, 6)); bg(fire.burn(0.2, 5)); }, '記在心上': () => { glimpse('heart', 11, P2() ? 4 : 3.4, { size: 2 }); play('heart'); }, '再無別神': () => play('chime'), '得以長久': () => { faceEveryone(fire.people, 'down'); play('rise'); } }, { endHold: 2.2 }); await close();
}

async function threeCities() {
  const { bezer, ramoth, golan, nebo } = PLACES_ON_MAP, map = mapOfCanaan([[35.85, 31.6], [35.9, 32.1], [35.95, 32.6], [35.9, 32.9]], { kind: 'human:youth:walk:ochre', travellers: 1, sky: SKY.dawn, names: {} }); await title(7); bg(map.to(1, 14)); const found = (name, [lon, lat]) => () => { map.city(lon, lat, 1.1); map.name(name, lon, lat, 2.4); map.shine([[lon, lat]]); play('chime'); };
  await tell(41, 43, { '日出之地': () => bg(tweenEnv({ ...SKY.morning }, 4)), '三座城': 'light', '無心殺了人': 'low', '就得存活': 'harp', '比悉': found('比悉', bezer), '拉末': found('拉末', ramoth), '哥蘭': found('哥蘭', golan) }); await close(1);
  const camp = await changeScene(() => assembly({ ...SKY.gold }, { count: P2() ? 12 : 18, offset: 9 }), { dark: 0.1 }); standBy(10); skyPictures(10, { except: ['律例典章'] }); await tell(44, 49, { '陳明的律法': () => { camp.name(); play('harp'); }, '西宏': 'low', '日出之地': 'light', '黑門山': 'wind', '毘斯迦山': () => { play('rise'); camp.crowd.respond('up', 4); }, '亞拉巴海': 'splash' }, { endHold: 2.2 }); await close(); return nebo;
}

export const SCENES = [neitherAddNorTake, footOfTheMountain, takeCare, consumingFire, youWillFindHim, hasItEverBeen, threeCities];
