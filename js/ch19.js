// 申命記第十九章：四幕。預備道路 → 再添三座 → 地界 → 見證
import { Actor, P2, bg, carry, enter, field, flash, fly, input, later, me, oaks, people, plant, play, setMood, title, tween, tweenEnv, wait } from './kit.js';
import { nameTag, showName, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { LANE, arrive, changeScene, close, standBy, tell, walkAndListen } from './narrate.js';
import { picture, pictureHeight, pictureRow } from './visions.js';
import { PLACES_ON_MAP, mapOfCanaan } from './landmap.js';
import { grainField } from './land.js';
import { cityGate } from './town.js';
import { highlight, reachEach, sparkle } from './deeds.js';

async function roadToRefuge() {
  // 林子裡：斧頭脫了把
  field({ ...SKY.mist, place: 'mamre' }, { x0: -34, w: 100, hill: 1.4, n: 460, fl: 0.05, cr: 0, sun: null }); setMood('dust'); oaks([[-9, -5.6, 1.1, 2], [1, -5, 1.1, 1], [8, -6.4, 1.3, 3], [15, -5, 1.2, 2], [22, -6, 1.2, 1]]); const cutters = people([['man', 8.8, -1.6, 'ochre'], ['father', 12.6, -1.4, 'moss']], { sp: 2.4 }), axe = carry('axehead', cutters[0], 0.4, 0.8, { scale: 0.7, sink: 0 }); cutters[0].face('side'); cutters[1].face('side', true); await arrive(10, '走進砍樹的林子');
  await tell(1, 3, { '分定三座城': () => { const towns = pictureRow(['tower:1', 'tower:2', 'tower:3'], 10, pictureHeight(), { size: 2.6 }); towns.show(0.9); later(5, () => towns.hide()); play('chime'); }, '預備道路': 'step', '誤殺人的': 'low' }); await tell(4, 5, { '素無仇恨': 'harp', '砍伐樹木': () => { for (let i = 0; i < 3; i++) later(i * 0.5, () => { play('clang'); sparkle(9.6, 1.8, -1.6, '#d8b080', 5); }); }, '斧頭脫了把': () => { axe.off(); play('wind'); bg(fly(axe, () => [12.2, 2.2, -1.2], 0.6, 1.6)); later(0.55, () => { bg(tween(0.5, t => { flash.black = 0.9 * Math.sin(t * Math.PI / 2); })); play('thud'); }); }, '以致於死': 'low' }, { endHold: 0.8 }); await close(0.6);
  // 逃往逃城的路：旅人陪他跑，後面有人追
  await changeScene(() => { field({ ...SKY.dusk, place: 'mizpah' }, { x0: -34, w: 130, hill: 1.2, n: 260, fl: 0.04, cr: 0, sun: [0.12, 0.08] }); setMood('dust'); [8, 18, 28].forEach(x => new Actor('stele', x, -2.6, { scale: 0.8 })); plant([[-9, -5.4, 'olive'], [13, -5.6, 'olive'], [24, -5.4, 'fig']]); }, { dark: 0.1 }); const city = [36.6, 43.3].map((x, index) => new Actor('citywall:' + (index ? 'x' : 'gate'), x, -4, { scale: 1.14 })); new Actor('tower:1', 40, -4.6, { scale: 1.1 }); const runner = people([['man', 1.4, 0.8, 'ochre']], { sp: 4.6 })[0], avenger = people([['man', -9, 0.4, 'clay']], { sp: 3.4 })[0]; enter(0, LANE, -4, 60, 4.4); runner.ai = () => { const ahead = Math.min(35, me.p.x + 1.8); if (ahead - runner.p.x > 0.4) runner.to = { x: ahead, z: 0.6 }; runner.rest = ['side', false]; }; avenger.ai = () => { const goalX = me.p.x - 5.4; if (goalX - avenger.p.x > 0.5 && goalX < 26) avenger.to = { x: goalX, z: 0.4 }; };
  await walkAndListen([[34, '陪他跑到逃城', 6, 7, { '心中火熱': () => { play('heart'); showName(nameTag(avenger, '報血仇的'), 3); }, '路遠': 'wind', '不該死': 'harp', '分定三座城': 'light' }]]); runner.stay(); bg(walkTo(runner, 36.6, -2.8)).then(() => { highlight(runner, 4); play('rise'); }); await wait(2.4); await close(); return city;
}

async function threeMore() {
  const { bezer, ramoth, golan, shechem } = PLACES_ON_MAP, map = mapOfCanaan([[35.6, 31.8], [35.5, 32.2], [35.5, 32.7]], { travellers: 0, sky: SKY.morning, reach: P2() ? 9.6 : 15 }); await title(2); bg(map.to(1, 13)); const first = [[35.12, 31.55], shechem, [35.45, 32.98]];
  await tell(8, 10, { '擴張你的境界': 'rise', '愛耶和華': 'heart', '這三座城之外': () => first.forEach(([lon, lat], index) => later(index * 0.4, () => { map.city(lon, lat, 1); map.shine([[lon, lat]]); play('pop'); })), '再添三座城': () => [bezer, ramoth, golan].forEach(([lon, lat], index) => later(index * 0.5, () => { map.city(lon, lat, 1); map.shine([[lon, lat]], '#a8e0ff'); play('chime'); })), '無辜之人': 'low' }); await close(1);
  const gate = await changeScene(() => cityGate({ ...SKY.night, place: 'mizpah' }, { centre: 10, elders: 3 }), { dark: 0.1 }), hiding = people([['enemy', 6.4, -0.8, 'dim']], { sp: 1.6 })[0]; gate.city.lit(0.6); hiding.face('side'); standBy(10); await tell(11, 13, { '埋伏著': () => { play('low'); highlight(hiding, 3, '#ff9080'); }, '逃到這些城': 'step', '打發人去': () => gate.elders.forEach(person => person.face('down')), '帶出他來': () => { bg(walkTo(hiding, 1, -0.8, true)); play('low'); }, '無辜血的罪': () => bg(tweenEnv({ ...SKY.dawn, stars: 0.3 }, 4)), '可以得福': 'harp' }, { endHold: 2 }); await close();
}

async function theLandmark() {
  grainField({ ...SKY.gold }, { wheat: [[-10, 8], [12.4, 40]] }); const marks = [[10.2, -2.6], [10.2, -0.8]].map(([x, z]) => new Actor('landmark', x, z, { scale: 1 })), moved = new Actor('landmark', 13.4, 0.6, { scale: 1 }), farmers = people([['father', 7, -1, 'ochre'], ['elder', 14.8, -1.2, 'wool']]); farmers[0].face('side'); farmers[1].face('side', true); await arrive(10, '走到兩塊田中間');
  await tell(14, 14, { '不可挪移': () => { highlight(moved, 5); play('low'); }, '先人所定': () => { marks.forEach(mark => highlight(mark, 4)); play('harp'); } }); input.lock = false; await reachEach([moved], '把被移走的地界放回去', stone => { bg(fly(stone, () => [10.2, 0.75, 1], 1, 1.4).then(() => { play('thud'); sparkle(10.2, 1.6, 1.2); farmers.forEach(person => person.face('down')); })); }, 1.3); await wait(2.6); await close();
}

async function theWitness() {
  const gate = cityGate({ ...SKY.morning }, { centre: 10, elders: 3 }), pair = people([['youth', 4.6, -0.8, 'sky'], ['merchant', 6.4, -1, 'plum']], { sp: 1.6 }), helpers = people([['woman', 15.8, 0.2, 'rose'], ['elder', 17, -0.1, 'wool']], { sp: 1.8 }), priest = people([['eleazar', 9, -2.8, 'linen']])[0]; await arrive(10, '走到審判官面前');
  await tell(15, 17, { '不可憑一個人': () => { highlight(pair[1], 2.6); play('low'); }, '兩三個人的口': () => { helpers.forEach((person, index) => bg(walkTo(person, 11.6 + index * 1.1, -0.4, true))); play('chime'); }, '凶惡的見證人': () => { pair[1].face('side', true); play('low'); }, '站在耶和華面前': () => { pair.forEach((person, index) => bg(walkTo(person, 7.4 + index * 1.4, -0.9)).then(() => person.face('up'))); play('light'); }, '祭司': () => highlight(priest, 2.4) });
  await tell(18, 21, { '細細地查究': () => { gate.elders.forEach(person => { person.face('down'); highlight(person, 2.4); }); play('step'); }, '作假見證的': () => { play('thunder'); pair[1].face('glum'); bg(tween(0.7, t => { flash.white = 0.18 * (1 - t); })); }, '想要待的弟兄': () => { pair[0].face('down'); highlight(pair[0], 3); play('harp'); }, '那惡從你們中間除掉': () => { bg(walkTo(pair[1], -4, -0.8, true)); play('breath'); }, '以命償命': () => { const even = picture('scales:even', 10, pictureHeight() + 1, { size: 3 }); bg(even.form(1)); play('clang'); } }, { endHold: 2.4 }); await close();
}

export const SCENES = [roadToRefuge, threeMore, theLandmark, theWitness];
