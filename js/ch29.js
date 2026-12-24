// 申命記第二十九章：五幕。四十年 → 立約 → 苦菜和茵蔯 → 硫磺與鹽鹵 → 隱祕的事
import { Actor, P, P2, bg, enter, field, fire, glow, later, me, people, play, presence, refs, rig, setMood, tally, tween, tweenEnv, vanish, wind } from './kit.js';
import { faceEveryone, nameTag, showName } from './troupe.js';
import { giveStaff } from './signs.js';
import { SKY } from './skies.js';
import { LANE, arrive, changeScene, close, tell, walkAndListen } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { assembly, tentsBehind } from './moab.js';
import { march } from './journey.js';
import { PLACES_ON_MAP, mapOfCanaan } from './landmap.js';
import { inHands } from './land.js';
import { highlight, sparkle } from './deeds.js';

async function fortyYears() {
  const camp = assembly({ ...SKY.dusk }, { count: P2() ? 14 : 20, offset: 4, fires: true, river: true, leaders: true }); await arrive(10, '眾人都來了，走到前面'); await tell(1, 3, { '摩押地': () => { camp.voice.on = true; play('horn'); }, '何烈山所立': () => { glimpse('mountain:horeb', 10, pictureHeight() - 0.4, { size: 4 }); play('rumble'); }, '在埃及地': () => { glimpse('pyramid', 10, pictureHeight(), { size: 3.4 }); play('low'); }, '大試驗和神蹟': 'thunder' });
  await tell(4, 4, { '心能明白': () => { const signs = pictureRow(['heart', 'eye', 'ear'], 10, pictureHeight(), { size: 2, colour: '#b8b4c4' }); signs.show(0.8); later(4, () => signs.hide()); play('low'); } }); await close(1);
  // 四十年：衣服沒有穿破，鞋沒有穿壞
  const column = await changeScene(() => march({ ...SKY.scorch, place: 'paran' }, { count: P2() ? 11 : 16, start: 6 }), { dark: 0.1 }); enter(5, LANE, 0, 90, 2.4); await walkAndListen([[13, '跟著雲柱走', 5, 6, { '四十年': () => { bg(tally('在曠野', 0, 40, '年', 4)); play('step'); }, '沒有穿破': () => { glimpse('mantle', me.p.x + 3, pictureHeight(), { size: 3 }); play('chime'); }, '沒有穿壞': () => { glimpse('sandals', me.p.x + 3, pictureHeight(), { size: 2.6 }); play('chime'); }, '沒有吃餅': 'low', '使你們知道': 'light' }]]); column.stop('side'); await close(1);
  // 約旦河東
  const { heshbon } = PLACES_ON_MAP, map = await changeScene(() => mapOfCanaan([[35.8, 31.48], [35.8, 31.8], [35.85, 32.3], [35.95, 32.75]], { sky: SKY.morning, travellers: 5, names: {} }), { dark: 0.1 }); bg(map.to(1, 10)); await tell(7, 9, { '希實本王西宏': () => { map.shine([heshbon]); play('clang'); }, '巴珊王噩': () => { map.shine([[35.95, 32.75]]); play('clang'); }, '為業': () => { map.shine([[35.75, 31.6], [35.75, 32.1], [35.85, 32.7]], '#a8e0a0'); play('rise'); }, '亨通': 'harp' }, { endHold: 2.2 }); await close();
}

async function allOfYouStandingHere() {
  // 每一種人都點到名字
  field({ ...SKY.dawn, stars: 0, place: 'moabplain' }, { x0: -34, w: 110, hill: 0.8, n: 620, fl: 0.14, cr: 0.02, sun: [0.12, 0.1] }); setMood('light'); tentsBehind(10, { count: 7 }); const rows = [['elder', 5.8, -2.2, 'royal', 1, '首領'], ['elder', 7.4, -2.4, 'wool', 1, '族長'], ['judge', 9, -2.2, 'plum', 1, '長老'], ['officer', 10.6, -2.4, 'clay', 1, '官長'], ['man', 12.2, -2.2, 'ochre', 1, '男丁'], ['wife', 6.6, -0.6, 'rose', 1, '妻子'], ['girl', 7.8, -0.4, 'sky', 0.7, '兒女'], ['boy', 8.6, -0.5, 'moss', 0.7, ''], ['stranger', 10, -0.6, 'ash', 1, '寄居的'], ['steward', 11.6, -0.4, 'dim', 1, '劈柴的'], ['woman', 13.2, -0.6, 'teal', 1, '挑水的']], everyone = people(rows.map(row => row.slice(0, 5))); inHands(everyone[9], 'bundle', { scale: 0.6 }); inHands(everyone[10], 'jar', { scale: 0.5 }); const call = (...names) => () => names.forEach((name, index) => later(index * 0.5, () => { const person = everyone[rows.findIndex(row => row[5] === name)]; highlight(person, 2.6); showName(nameTag(person, name, person.kind === 'girl' ? 1.8 : 2.35), 1.8); person.face('up'); play('pop'); })); await arrive(10, '走進眾人中間');
  await tell(10, 11, { '你們的首領': call('首領', '族長', '長老', '官長'), '男丁': call('男丁'), '妻子兒女': call('妻子', '兒女'), '寄居的': call('寄居的'), '劈柴挑水': call('劈柴的', '挑水的'), '面前': () => { faceEveryone(everyone, 'up'); play('harp'); } }); const light = presence(10, -3.4, 0.55, 9); await tell(12, 13, { '所立的約': () => { bg(light.to(1.6, 2)); play('light'); }, '亞伯拉罕': () => { const fathers = pictureRow(['human:abraham:down:wool', 'human:isaac:down:ochre', 'human:israel:down:wool'], 10, pictureHeight(), { size: 2.8 }); fathers.show(1); later(7, () => fathers.hide()); play('harp'); }, '作他的子民': 'rise' });
  // 今日不在這裡的人：還沒有出生的，站在光裡
  const later2 = people(Array.from({ length: P2() ? 6 : 10 }, (_, index) => [['girl', 'man', 'woman', 'boy', 'youth'][index % 5], 5.6 + index * (P2() ? 1.5 : 1.3), 0.7, ['sky', 'moss', 'rose', 'teal', 'ochre'][index % 5], [0.72, 1, 1, 0.72, 0.9][index % 5]]), { birth: 0.001 }); later2.forEach(person => { Object.assign(person.a.mat, { transparent: true, opacity: 0.45 }); person.a.mat.color.set('#ffe8b0'); }); await tell(14, 15, { '不但與你們': 'chime', '今日不在我們這裡': () => { later2.forEach((person, index) => later(index * 0.16, () => { bg(person.a.birth(1.6)); sparkle(person.p.x, 1.6, 0.8, '#ffe2a0', 8); })); play('star'); }, '也與他們立這約': () => { faceEveryone(later2, 'up'); bg(light.to(2.2, 2)); play('rise'); } }, { endHold: 3.4 }); await close();
}

async function aBitterRoot() {
  // 夜裡，營地最邊上的一頂帳棚
  field({ ...SKY.night, place: 'moabplain' }, { x0: -34, w: 110, hill: 0.9, n: 260, fl: 0.02, cr: 0, moon: [-0.12, 0.34] }); setMood('night'); new Actor('tent:3', 12, -3.4, { scale: 1.1 }); [-2, -7, 22].forEach((x, index) => new Actor('tent:' + (index + 1), x, -6.4, { scale: 0.8 })); const man = people([['merchant', 10, -1.2, 'plum']], { sp: 1.2 })[0], images = ['carvedimage:wood', 'heap', 'carvedimage:silver', 'idol']; man.face('up'); await arrive(10, '走到營地最邊上的帳棚');
  await tell(16, 18, { '列國經過': 'step', '木、石、金、銀': () => { const row = pictureRow(images, 10, pictureHeight(), { size: 1.9, colour: '#b0a8c0' }); row.show(0.8); later(4, () => row.hide()); play('low'); }, '心裡偏離': () => { man.face('side'); glimpse('heart', 10, pictureHeight() - 1, { size: 2.2, colour: '#a898b8' }); play('heart'); }, '惡根': () => { const root = new Actor('thornbush', 8.2, -0.6, { scale: 0.7, birth: 0.001 }); bg(root.birth(3)); play('low'); }, '茵蔯': () => { const second = new Actor('thornbush', 12, -0.4, { scale: 0.56, birth: 0.001 }); bg(second.birth(2.4)); } });
  const smoke = fire(10, -2, 0.8, 0.01, 1); await tell(19, 21, { '還是平安': () => { man.face('down'); play('chime'); }, '必不饒恕': 'thunder', '如煙冒出': () => { smoke.smoke = true; bg(tweenEnv({ ...SKY.storm, stars: 0 }, 3)); P().burst(50, (_, random) => ({ x: 10 + (random() - 0.5) * 3, y: 1 + random() * 2, z: -1.6, vy: 1.2 + random(), vx: 0.4, life: 3.4, size: 0.16, color: '#6c6670', bright: 0.6, solid: 0.7 })); play('rumble'); }, '塗抹他的名': () => { man.face('glum'); bg(vanish(man, 2.6)); play('wind'); }, '分別出來': 'low' }, { endHold: 2.4 }); await close();
}

async function brimstoneAndSalt() {
  // 許多年以後，遠方來的人站在這裡
  field({ ...SKY.ash, place: 'sulphur' }, { x0: -34, w: 120, hill: 1.1, n: 20, fl: 0, cr: 0, sun: null }); setMood('grief'); [5.4, 12.6, 18].forEach((x, index) => { const vent = fire(x, -3.6 - index % 2, 0.8, 0.5, 0.7); vent.smoke = true; }); new Actor('ruin:2', 14.6, -4.4, { scale: 1 }); new Actor('ruin:1', 7.6, -5, { scale: 0.9 }); const visitors = people([['stranger', 8.4, -0.8, 'clay'], ['youth', 7.2, -0.5, 'sky'], ['egyptian', 9.8, -1, 'linen']], { sp: 1.4 }); giveStaff(visitors[0]); await arrive(10, '跟著遠方來的人走進這地方');
  await tell(22, 23, { '後代': () => highlight(visitors[1], 3), '遠方來的外人': () => highlight(visitors[0], 3), '遍地有硫磺': () => { bg(tweenEnv({ ...SKY.bronze, hemiI: 0.9 }, 3)); play('low'); }, '有鹽鹵': () => { for (let index = 0; index < 5; index++) later(index * 0.2, () => sparkle(5 + index * 2.6, 0.9, 0.4, '#f0ece0', 10)); play('chime'); }, '連草都不生長': () => { visitors.forEach(person => person.face('down')); play('wind'); }, '所多瑪': 'rumble' }, { endHold: 1.2 });
  await tell(24, 26, { '都必問說': () => { visitors.forEach(person => person.face('up')); play('low'); }, '為何向此地': 'wind', '是甚麼意思': 'heart', '人必回答': () => { visitors[0].face('down'); play('chime'); }, '離棄了': 'low', '別神': () => { glimpse('idol!', 10, pictureHeight(), { size: 2.6 }); } }); await tell(27, 28, { '這地發作': 'thunder', '拔出來': () => { bg(tween(0.8, t => { rig.shake = 0.14 * (1 - t); })); wind(60); play('rumble'); }, '別的地上': 'wind' }, { endHold: 2.8 }); await close();
}

async function theSecretThings() {
  // 只有一節：頭頂的星空看不透，手裡的書卷是亮的
  field({ ...SKY.deepnight, place: 'highland', stars: 1.8 }, { x0: -34, w: 100, hill: 0.4, n: 420, fl: 0.04, cr: 0, moon: null }); refs.sky.u.moonOn.value = 0; setMood('sky'); const book = new Actor('scroll', 11.4, -0.8, { y: 1, scale: 0.8, sink: 0, birth: 0.001, edge: '#ffe2a0' }), father = people([['father', 9.6, -0.9, 'ochre']])[0], child = people([['girl', 8.6, -0.5, 'rose', 0.72]])[0]; father.face('up'); child.face('up'); let shine = 0; glow(11.4, 2.4, 0.2, () => shine, { c: '#ffe0a0', dist: 12, k: 12 }); await arrive(10, '走到看星星的人旁邊', { up: [4.4, 3.4] });
  await tell(29, 29, { '隱祕的事': () => { bg(tweenEnv({ stars: 2.4 }, 4)); play('star'); }, '惟有明顯的事': () => { bg(book.birth(1.6)); bg(tween(3, t => { shine = t; })); father.face('side'); child.face('side'); play('light'); }, '我們子孫': () => { highlight(child, 4); play('harp'); }, '一切話': 'rise' }, { hold: 1, endHold: 4 }); await close(2);
}

export const SCENES = [fortyYears, allOfYouStandingHere, aBitterRoot, brimstoneAndSalt, theSecretThings];
