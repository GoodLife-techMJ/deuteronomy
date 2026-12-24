// 申命記第二章：六幕。繞行西珥 → 往摩押的路 → 撒烈溪 → 亞捫人之地 → 希實本王 → 雅雜
import { Actor, P2, age, bg, carry, dustUp, field, later, look, me, people, petals, plant, play, presence, refs, rig, setMood, tally, title, tween, tweenEnv, vanish } from './kit.js';
import { faceEveryone, israelites, nameTag, showName, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, each, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { skyPictures } from './visions.js';
import { march } from './journey.js';
import { PLACES_ON_MAP, mapOfCanaan } from './landmap.js';
import { cityGate, passersBy, village } from './town.js';

const CARAVAN = { animals: ['donkey', 'sheep', 'ox', 'goat'], loads: [null, { art: 'sack:1' }, null, { art: 'bundle' }] };

async function aroundSeir() {
  const walk = march({ ...SKY.scorch, place: 'seir' }, CARAVAN); await setOut(0); const days = later(0, () => tally('繞行西珥山', 1, 40, '年', 9));
  await walkAndListen([[13, '繞著西珥山走', 1, 3, { '從紅海的路': 'wind', '夠了': () => { age(); play('light'); walk.crowd.slice(2, 7).forEach(person => person.face('up')); }, '轉向北去': () => bg(tweenEnv({ ...SKY.morning }, 3)) }]]); await days;
  const brothers = people([['esau', 29, -0.4, 'fur'], ['edking', 30.4, -0.7, 'clay'], ['man', 31.6, -0.3, 'ochre']], { sp: 1.6 }), market = [new Actor('sack:1', 28, -1.1, { scale: 0.8 }), new Actor('jar', 27.2, -0.9, { scale: 0.9 }), new Actor('basket', 32.6, -0.9, { scale: 0.9 })]; faceEveryone(brothers, 'side', true); skyPictures(29, { except: ['曠野'] });
  await walkAndListen([[25, '經過弟兄以掃子孫的境界', 4, 5, { '以掃的子孫': () => showName(nameTag(brothers[0], '以掃的子孫'), 3), '懼怕你們': () => tremble(brothers), '不可與他們爭戰': 'harp', '不給你們': 'low' }]]); walk.halt('down'); look(28, [6.1, 10, 8.2], { up: [3.5, 2.9], turn: 'side' });
  await tell(6, 7, { '買糧吃': () => { play('pop'); bg(walkTo(brothers[1], 28.6, 0.1, true)); }, '買水喝': 'splash', '賜福與你': () => { play('chime'); petals(20, 28, 13); }, '大曠野': 'wind', '四十年': () => play('harp'), '常與你同在': () => { play('light'); bg(presence(28, -3, 0.5, 8).to(1.3, 2)); }, '一無所缺': 'rise' }); market.length = 0; await close();
}

async function roadToMoab() {
  const { elath, seir, zered, ar } = PLACES_ON_MAP, map = mapOfCanaan([[35.2, 29.5], elath, [35.75, 30.1], [35.95, 30.6], zered, ar], { names: { '以拉他': elath, '西珥': seir, '亞珥': ar } }); await title(2); bg(map.to(0.55, 9));
  await tell(8, 9, { '離了我們弟兄': 'step', '以旬‧迦別': () => { play('splash'); map.shine([[35.02, 29.62]], '#a8e0ff'); }, '轉向摩押': () => bg(map.to(1, 9)), '不可擾害': 'low', '羅得的子孫': () => { play('chime'); map.shine([ar, [35.8, 31.38]], '#c8ffb0'); } }); await close(1);
  await changeScene(() => { field({ ...SKY.dusk, place: 'moabhills' }, { x0: -34, w: 100, hill: 1.6, n: 160, fl: 0, cr: 0, sun: [-0.3, 0.12] }); setMood('night'); plant([[-9, -5.6, 'rock:1', 1], [21, -5.4, 'rock:2', 1]]); new Actor('ruin:2', 5.4, -5, { scale: 1 }); new Actor('ruin:3', 14, -5.4, { scale: 1.1 }); }, { dark: 0.1 });
  const giants = people([['kingB', 7, -2.4, 'ash', 1.75], ['kingA', 10, -2.8, 'dim', 1.85], ['kingB', 13, -2.4, 'ash', 1.7]], { birth: 0.001 }), settlers = people([['esau', 19, -0.6, 'fur'], ['edking', 20.2, -0.9, 'clay'], ['edkingb', 21.4, -0.5, 'ochre'], ['woman', 22.5, -0.8, 'rose']], { sp: 2 }); standBy(10);
  await tell(10, 12, { '以米人': () => { each(giants, 0.4, person => bg(person.a.birth(1.6))); play('low'); }, '身體高大': 'thud', '利乏音人': 'low', '將他們除滅': () => { giants.forEach(person => bg(vanish(person, 2))); play('wind'); }, '接著居住': () => { settlers.forEach((person, index) => bg(walkTo(person, 7 + index * 1.4, person.p.z, true))); play('step'); }, '給他為業之地': 'chime' }); await close();
}

async function brookZered() {
  field({ ...SKY.dawn, place: 'jabbok' }, { x0: -34, w: 110, hill: 1.4, n: 520, fl: 0.12, cr: 0.02, water: true, sun: [0.2, 0.12], h: (x, z) => Math.abs(x - 15 - Math.sin(z * 0.4) * 0.6) < 2.6 ? -0.25 : 0.75 }); refs.water.u.wob.value = 0.5; setMood('sky'); plant([[-9, -5.4, 'olive'], [9, -5.6, 'olive'], [22, -5.6, 'fig'], [34, -5.4, 'olive']]); for (const [x, z] of [[11.4, -3], [11.8, -4.4], [19, -3.2], [18.6, -4.6]]) new Actor('reeds:' + (1 + Math.abs(Math.round(z)) % 3), x, z, { sway: 0.08 });
  const old = people([['elder', 4.6, -1.8, 'dim'], ['elder', 5.9, -2.2, 'ash'], ['elder', 7.2, -1.8, 'clay']], { sp: 1 }), young = israelites(P2() ? 7 : 11, 1, { spacing: 0.95, z: -0.2, speed: 2.4, offset: 2 }); old.forEach(person => person.face('sit')); faceEveryone(young, 'side');
  await setOut(-3); me.wade = true; await walkAndListen([[8.6, '走到溪邊', 13, 13, { '過撒烈溪': 'splash', '我們過了': () => { young.forEach((person, index) => later(index * 0.2, () => bg(walkTo(person, 21 + index * 0.95)))); play('wstep'); } }], [20.6, '過溪', 14, 16, { '三十八年': () => { bg(tally('從加低斯到撒烈溪', 0, 38, '年', 4)); play('harp'); }, '滅盡': () => { old.forEach((person, index) => later(index * 0.8, () => { bg(vanish(person, 2.2)); })); play('low'); }, '15': () => age(), '16': () => { play('wind'); bg(tweenEnv({ ...SKY.morning }, 4)); faceEveryone(young, 'down'); } }]]); await close();
}

async function ammonsLand() {
  const homes = village({ ...SKY.gold, place: 'mizpah' }, { houses: 5, well: 10 }), folk = passersBy([['man', 6.4, -1.4, 'plum'], ['woman', 11.6, -1.8, 'rose'], ['elder', 14, -1.3, 'ochre'], ['girl', 9, -0.7, 'sun', 0.7]]), walk = israelites(P2() ? 4 : 7, -3, { spacing: 1, z: 0.4, speed: 2 }); faceEveryone(walk, 'side');
  await arrive(10, '從亞捫人的地旁邊經過'); await tell(17, 19, { '亞珥經過': () => walk.forEach((person, index) => bg(walkTo(person, 5 + index * 1, 0.6))), '不可擾害': 'harp', '也不可與他們爭戰': () => faceEveryone(walk, 'down'), '羅得的子孫': () => { play('chime'); folk.forEach(person => { person.halted = true; person.face('down'); }); } });
  // 從前：高大的民離開，後來的人住下來
  bg(tweenEnv({ ...SKY.dusk }, 3)); const giants = people([['kingB', 7.4, -2.8, 'ash', 1.7], ['kingA', 12.8, -2.8, 'dim', 1.8]], { birth: 0.001 }); await tell(20, 23, { '利乏音人住在': () => { each(giants, 0.4, person => bg(person.a.birth(1.4))); play('low'); }, '身體高大': 'thud', '除滅他們': () => { giants.forEach(person => bg(vanish(person, 1.8))); play('wind'); }, '接著居住': () => { homes.light(1.6); play('chime'); }, '迦斐託': 'splash', '23+': () => folk.forEach(person => { person.halted = false; }) }); await close();
}

async function wordsOfPeace() {
  const gate = cityGate({ ...SKY.harvest, place: 'mizpah' }, { centre: 12, elders: 0, extras: true }), king = people([['sihon', 13, -3.2, 'plum', 1.08], ['enemy', 11.4, -3, 'ash'], ['enemy', 14.6, -3, 'ash']], { sp: 2 }), envoys = people([['joshua', 1.4, -0.6, 'clay'], ['elder', 0.4, -1, 'wool'], ['youth', -0.6, -0.5, 'moss']], { sp: 2.6 }); king.slice(1).forEach(person => carry('spear', person, 0.42, 0.1, { scale: 0.9, sink: 0 })); king.forEach(person => person.face('down')); faceEveryone(envoys, 'side'); const sky = skyPictures(10.6, { except: ['城邑'] });
  await arrive(10.6, '跟使者到希實本'); await tell(24, 26, { '過亞嫩谷': 'step', '西宏': () => showName(nameTag(king[0], '希實本王西宏', 2.7), 3), '驚恐懼怕': () => tremble(king), '差遣使者': () => { envoys.forEach((person, index) => bg(walkTo(person, 9 - index * 1.2, -0.7 - (index % 2) * 0.4))); play('step'); }, '和睦的話': () => { envoys[0].face('up'); play('harp'); } });
  await tell(27, 30, { '只走大道': () => envoys[0].face('up'), '不偏左右': 'chime', '賣糧給我': 'pop', '賣水給我': 'splash', '過了約旦河': 'rise', '不容我們': () => { king[0].face('side', true); play('thud'); bg(tweenEnv({ ...SKY.ember }, 3)); }, '剛硬': () => { play('low'); gate.city.lit(1); }, '頑梗': () => faceEveryone(envoys, 'glum') }); sky.on = false; await close();
}

async function jahaz() {
  field({ ...SKY.dust, place: 'moabhills' }, { x0: -34, w: 110, hill: 1.6, n: 110, fl: 0, cr: 0, sun: [0.1, 0.3] }); setMood('dust'); plant([[-9, -5.4, 'rock:1', 1], [24, -5.6, 'rock:2', 1]]); const ours = israelites(P2() ? 6 : 9, 2.6, { spacing: 0.95, z: -0.5, adultsOnly: true, speed: 3 }), theirs = people(Array.from({ length: P2() ? 6 : 8 }, (_, index) => [index ? 'enemy' : 'sihon', 17 + index * 0.95, -0.5 - (index % 3) * 0.6, index ? 'ash' : 'plum']), { sp: 3 }); [...ours, ...theirs].forEach(person => { person.spear = carry('spear', person, 0.42, 0.1, { scale: 0.86, sink: 0 }); }); faceEveryone(ours, 'side'); faceEveryone(theirs, 'side', true); const sky = skyPictures(10, { except: ['城邑', '兒子', '牲畜'] });
  await arrive(10, '到雅雜'); await tell(31, 33, { '從此起首': 'light', '出來攻擊': () => { theirs.forEach((person, index) => bg(walkTo(person, 12.4 + index * 0.8, person.p.z, true))); play('rumble'); }, '交戰': () => { play('clang'); for (let i = 0; i < 4; i++) later(i * 0.5, () => { dustUp(10.4, 8, 30); play('clang'); }); bg(tween(2.4, t => { rig.shake = 0.18 * Math.sin(t * Math.PI); })); }, '交給我們': () => { play('light'); theirs.forEach(person => { person.spear.drop(); person.face('bow'); }); }, '都擊殺了': () => { bg(tweenEnv({ hemiI: 0.7, keyI: 0.8 }, 1.4)); theirs.forEach(person => bg(vanish(person, 2))); play('low'); } }); await close(1);
  const { arnon, gilead, jabbok, ammon } = PLACES_ON_MAP, map = await changeScene(() => mapOfCanaan([[35.8, 31.3], arnon, [35.85, 31.75], jabbok, gilead], { names: { '亞嫩谷': arnon, '希實本': [35.82, 31.8], '基列': gilead, '雅博河': jabbok } }), { dark: 0.1 }); bg(map.to(1, 16)); map.shine([arnon]);
  await tell(34, 37, { '一切城邑': () => each([[35.75, 31.6], [35.9, 31.72], [35.82, 31.82], [35.9, 31.95]], 0.5, ([lon, lat]) => { map.city(lon, lat, 0.8); play('pop'); }), '盡都毀滅': 'low', '牲畜': 'sheep', '直到基列': () => { map.shine([[35.8, 31.8], [35.8, 32.1], gilead]); play('rise'); }, '不能攻取': 'light', '37': () => { map.name('亞捫人之地', 36.12, 31.95); map.shine([ammon], '#c8ffb0'); }, '沒有挨近': 'chime' }); await close();
}

export const SCENES = [aroundSeir, roadToMoab, brookZered, ammonsLand, wordsOfPeace, jahaz];
