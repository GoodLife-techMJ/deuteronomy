// 申命記第十五章：四幕。豁免年 → 窮乏的弟兄 → 第七年 → 頭生的
import { Actor, Beast, P2, R, age, bg, carry, fly, input, later, look, me, people, petals, play, presence, rain, release, tally, toMarker, tweenEnv, work } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { LANE, arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, picture, pictureHeight } from './visions.js';
import { inHands, pastureLand } from './land.js';
import { cityGate, passersBy, village } from './town.js';
import { feast, sanctuary } from './sanctuary.js';
import { approach, highlight, hold, lead, reachEach, sparkle } from './deeds.js';


async function yearOfRelease() {
  const homes = village({ ...SKY.dawn, place: 'hebron' }, { houses: 4, well: null, spacing: 7 }), lender = people([['merchant', 12.4, -1.4, 'teal']], { sp: 1.8 })[0], debtors = people([['man', 6.6, -0.8, 'dim'], ['widow', 7.8, -1.2, 'plum'], ['youth', 9, -0.7, 'moss']], { sp: 1.8 }), bonds = debtors.map(person => { person.bond = carry('bookroll', person, 0.3, 1, { scale: 0.62, sink: 0 }); return person; }); new Actor('spread', 13.6, -2.2, { scale: 0.8 }); debtors.forEach(person => person.face('glum')); await arrive(10, '走到債主門前');
  await tell(1, 2, { '七年末一年': () => { bg(tally('第', 1, 7, '年', 3)); play('chime'); }, '施行豁免': () => { play('rise'); const horn = picture('shofar', 10, pictureHeight() - 1, { size: 2.8 }); bg(horn.form(0.8)); later(4, () => bg(horn.fade(1))); }, '豁免的定例': () => age(), '不可向鄰舍': 'low', '已經宣告': 'light' });
  input.lock = false; await reachEach(bonds, '把借據一張一張鬆開', person => { person.bond.off(); bg(fly(person.bond, () => [person.p.x + 1, 4.6, person.p.z], 1.2, 0.6).then(() => { sparkle(person.p.x + 1, 4.4, person.p.z); person.bond.remove(); })); person.face('pray'); highlight(person, 3); play('chime'); }, 1.6); look(10, [6.1, 10, 8.2], { turn: 'side' });
  await tell(3, 6, { '外邦人': 'step', '鬆手豁免': () => { lender.face('down'); play('harp'); }, '沒有窮人': () => { homes.light(1); petals(22, 10, 14); play('rise'); }, '借給許多國民': () => { sparkle(12.4, 2.2, -1.2, '#ffd860'); play('chime'); }, '管轄許多國民': 'light' }, { endHold: 2.2 }); await close(); return homes;
}

async function openYourHand() {
  const gate = cityGate({ ...SKY.storm, place: 'bethel' }, { centre: 10, elders: 0 }), poor = people([['stranger', 8.6, -0.6, 'dim']], { sp: 1.2 })[0], rich = people([['father', 11.4, -0.8, 'royal']], { sp: 1.6 })[0], passing = passersBy([['man', 3, -1.8, 'clay'], ['woman', 15, -1.9, 'rose']]); poor.face('sit'); rich.face('side'); rain(20, () => ({ x: 2 + R() * 16, y: 8, z: -3 + R() * 6, vy: -5, vx: 0.4, life: 1.8, size: 0.04, color: '#c8d8f0', bright: 0.9, floor: 0.8 })); await arrive(10, '走到坐在路邊的弟兄那裡');
  const fist = picture('hand', 10, pictureHeight(), { size: 3.4 }); await tell(7, 9, { '一個窮人': () => { highlight(poor, 3); play('low'); }, '忍著心': () => rich.face('side'), '揝著手': 'thud', '鬆開手': () => { bg(fist.form(1.4)); play('light'); }, '補他的不足': 'harp', '起惡念': () => { bg(fist.fade(1)); play('low'); }, '豁免年快到': 'low', '甚麼都不給': () => { bg(walkTo(rich, 14)); play('step'); }, '求告耶和華': () => { poor.face('pray'); play('wind'); } });
  const loaf = hold('bread', { scale: 0.8 }); await approach(poor, '把餅交給他', 1.5); loaf.off(); bg(fly(loaf, () => [poor.p.x + 0.4, 1.4, poor.p.z + 0.1], 0.6, 0.7).then(() => { loaf.remove(); inHands(poor, 'bread', { scale: 0.7 }); poor.face('down'); })); play('chime'); bg(walkTo(rich, 10.4, -0.8, true)); look(10, [6.1, 10, 8.2], { turn: 'side' });
  await tell(10, 11, { '總要給他': () => { bg(tweenEnv({ ...SKY.gold }, 5)); play('harp'); inHands(poor, 'mantle:folded', { dx: -0.3, scale: 0.5 }); }, '賜福與你': () => { petals(18, 10, 13); play('rise'); }, '永不斷絕': 'low', '鬆開手': () => { const again = picture('hand', 10, pictureHeight(), { size: 3.8 }); bg(again.form(1.2)); play('light'); rich.face('side', true); } }, { endHold: 2.8 }); await close(); return [gate, passing];
}

async function theSeventhYear() {
  const homes = village({ ...SKY.morning, place: 'goodland' }, { houses: 2, well: null, spacing: 13 }), servant = people([['man', 8.6, -1, 'dim']], { sp: 1.6 })[0], master = people([['father', 11.6, -1.2, 'ochre']], { sp: 1.6 })[0], gifts = []; work(servant, 'walk', 5); await arrive(10, '走到做工的人旁邊');
  await tell(12, 13, { '服事你六年': () => { bg(tally('服事', 0, 6, '年', 3)); play('step'); }, '到第七年': () => { bg(tally('服事', 6, 7, '年', 0.6)); play('chime'); }, '自由出去': () => { age(); servant.face('up'); servant.rest = ['up', false]; play('light'); bg(presence(8.6, -2.2, 0.5, 8).to(1.2, 1.6)); }, '空手而去': 'low' });
  const give = (art, x) => () => { const gift = new Actor(art, 11.6, -0.8, { scale: 0.72 }); bg(fly(gift, () => [x, 0.75, -0.2], 0.8, 1.2)); gifts.push(gift); play('pop'); }; await tell(14, 15, { '羊群': () => { const sheep = new Beast('sheep', 14, -0.4, { sp: 2 }); bg(sheep.go(6.6, 0.2, true)); play('sheep'); }, '禾場': give('sack:1', 7.6), '酒醡': give('wineskin', 9.6), '多多地給他': give('basketwide', 10.4), '作過奴僕': () => { glimpse('fetters', 10, pictureHeight(), { size: 2.6 }); play('clang'); }, '將你救贖': 'harp' });
  await tell(16, 18, { '不願意離開': () => { bg(walkTo(servant, 10.6, -1)); play('harp'); }, '愛你和你的家': () => { glimpse('heart', 10, pictureHeight() - 0.6, { size: 2.4 }); play('heart'); }, '拿錐子': () => { master.face('side', true); play('clang'); highlight(servant, 3); }, '永為你的奴僕': () => { servant.face('down'); play('chime'); }, '為難事': 'low', '賜福與你': () => { homes.light(1); petals(18, 10, 13); play('rise'); } }, { endHold: 2.2 }); await close();
}

async function theFirstborn() {
  const flock = pastureLand({ ...SKY.gold }, { sheep: P2() ? 5 : 8, centre: 13 }), calf = new Beast('ox', 8.4, -0.6, { s: 0.66, sp: 2 }), lamb = new Beast('sheep', 9.8, 0.2, { s: 0.7, sp: 2 }), herder = people([['herdsman', 7, -1, 'moss']], { sp: 2 })[0]; await arrive(10, '走進羊群');
  await tell(19, 19, { '頭生的': () => { [calf, lamb].forEach(beast => { highlight(beast, 4); beast.jump(); }); play('sheep'); }, '分別為聖': 'light', '耕地': 'low', '剪毛': 'low' }); lead([calf, lamb], { gap: 1.4 }); input.lock = false; release(); me.bounds[1] = 50; await toMarker(18, LANE, '領著頭生的往前走'); await close(1);
  const place = await changeScene(() => sanctuary({ ...SKY.dusk }, { centre: 10 }), { dark: 0.1 }), family = people([['father', 8.6, -0.2, 'ochre'], ['mother', 9.8, -0.5, 'teal'], ['boy', 11, 0, 'sky', 0.7]]), lame = new Beast('goat', 14, -0.2, { s: 0.9, sp: 0.6 }), pure = new Beast('ox', 7.2, -1, { s: 0.7 }); standBy(10);
  await tell(20, 23, { '每年要在': () => { feast(10.4, -1.2, 1); bg(place.glory.to(1.2, 1.4)); play('harp'); }, '殘疾': () => { bg(lame.go(16, -0.2)); play('low'); }, '都不可獻': 'thud', '羚羊與鹿': 'chime', '不可吃牠的血': 'low', '如同倒水': () => { const spill = new Actor('puddle:water', 12.6, 0.6, { scale: 0.8, birth: 0.001, shadow: false }); bg(spill.birth(1)); play('splash'); } }, { endHold: 2.2 }); await close(); return [flock, pure, family];
}

export const SCENES = [yearOfRelease, openYourHand, theSeventhYear, theFirstborn];
