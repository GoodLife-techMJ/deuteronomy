// 申命記第十四章：五幕。兒女 → 走獸 → 水中與天空 → 十分取一 → 三年的末一年
import { Actor, Beast, P2, age, bg, field, flock, fly, input, later, look, me, people, petals, plant, play, presence, release, river, setMood, tally, tweenEnv } from './kit.js';
import { faceEveryone, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { grainField, inHands, pastureLand, sheaves } from './land.js';
import { cityGate } from './town.js';
import { feast, rejoice, sanctuary } from './sanctuary.js';
import { highlight, hold, reachEach, sparkle } from './deeds.js';

import { fishes, splash } from './stagecraft.js';

async function childrenOfTheLord() {
  field({ ...SKY.dawn, place: 'upland' }, { x0: -34, w: 100, hill: 1, n: 620, fl: 0.3, cr: 0.02, sun: [0.12, 0.08] }); setMood('light'); plant([[-9, -5.4, 'olive'], [20, -5.6, 'olive']]); const kids = people([['boy', 8, -0.4, 'sky', 0.7], ['girl', 9.2, -0.8, 'rose', 0.7], ['youth', 10.4, -0.5, 'ochre'], ['girl', 11.6, -0.8, 'sun', 0.7], ['boy', 12.8, -0.4, 'moss', 0.66]]), mourners = people([['widow', 5.4, -1.8, 'plum'], ['elder', 14.8, -1.8, 'ash']]), light = presence(10.4, -2.4, 0.55, 9); mourners.forEach(person => person.face('glum')); await arrive(10, '走到孩子們那裡');
  await tell(1, 2, { '兒女': () => { bg(light.to(1.2, 2)); play('light'); faceEveryone(kids, 'up'); }, '為死人': () => { play('low'); mourners.forEach(person => highlight(person, 3, '#c8d4ff')); }, '聖潔的民': () => { play('harp'); mourners.forEach(person => person.face('up')); }, '自己的子民': () => { petals(24, 10, 14); play('rise'); bg(light.to(1.8, 1.4)); } }, { endHold: 2.6 }); await close();
}

async function beastsOfTheField() {
  // 牲畜一隻一隻走過來：可以吃的走到右邊，不潔淨的留在左邊
  pastureLand({ ...SKY.morning, place: 'hunt' }, { sheep: 0 }); const clean = {}, unclean = {}; await arrive(10, '看牲畜一樣一樣走過來'); const come = (group, name, kind, x, z = -1, scale = 1) => () => { const beast = group[name] = new Beast(kind, 24, z, { sp: 5, s: scale }); bg(beast.go(x, z, false)); play('pop'); };
  await tell(3, 6, { '不可吃': 'low', '就是牛': come(clean, 'ox', 'ox', 7.4, -1.8), '綿羊': come(clean, 'sheep', 'sheep', 9.4, -0.6), '、山羊': come(clean, 'goat', 'goat', 11, -0.8), '鹿、': come(clean, 'deer', 'deer', 12.6, -2.2), '羚羊': come(clean, 'doe', 'doe', 14.8, -2), '野山羊': come(clean, 'ram', 'ram', 13.4, -0.5), '分蹄成為兩瓣': () => { Object.values(clean).forEach(beast => beast.jump()); play('chime'); }, '都可以吃': 'harp' }); Object.values(clean).forEach(beast => bg(beast.go(beast.p.x - 22, beast.p.z, true)));
  const hyrax = new Actor('hyrax', 13, -0.6, { scale: 0.9, birth: 0.001 }); await tell(7, 8, { '駱駝': come(unclean, 'camel', 'camel', 7.6, -2), '兔子': come(unclean, 'rabbit', 'rabbit', 10.6, -0.5), '沙番': () => { bg(hyrax.birth(0.8)); play('pop'); }, '不潔淨': 'low', '豬─': come(unclean, 'pig', 'pig', 15, -1), '不可摸': 'thud' }, { endHold: 2 }); await close();
}

async function watersAndSky() {
  river({ ...SKY.noon, place: 'gilead', deep: '#1c6a98', shallow: '#6cc4c8' }, { sun: [0.12, 0.2] }); setMood('sea'); const swimmers = fishes(P2() ? 3 : 5); await arrive(10, '走到水邊'); await tell(9, 10, { '有翅有鱗': () => { splash(10, -7, 20, 1); play('splash'); }, '無翅無鱗': () => { glimpse('sea:jelly', 10, pictureHeight(), { size: 2.2, colour: '#a8b8c8' }); play('low'); } }); await close(1);
  await changeScene(() => { field({ ...SKY.morning, place: 'highland' }, { x0: -34, w: 100, hill: 2, n: 420, fl: 0.14, cr: 0, sun: [0.12, 0.2] }); setMood('sky'); flock('dove', 3, { y: 5, z: -9 }); }, { dark: 0.1 }); const crag = [[13.4, -3.8, 2.2], [15.6, -4.4, 1.8]].map(([x, z, scale]) => new Actor('rock:1', x, z, { scale })), child = people([['boy', 8, -0.6, 'sky', 0.7], ['elder', 9, -0.9, 'wool']]); child.forEach(person => person.face('up')); standBy(10, { up: [4.6, 3.6] });
  const height = pictureHeight() - 0.4, shown = pictureRow(['greateagle:level', 'sky:raven', 'ostrich', 'owl', 'sky:stork', 'bat'], 10, height, { size: 2.1, colour: '#b8c4d8' }), appear = index => () => { bg(shown[index].form(0.7)); play(index === 3 ? 'low' : 'bird'); };
  await tell(11, 18, { '11': 'bird', '乃是鵰': appear(0), '小鷹': 'bird', '烏鴉': appear(1), '鴕鳥': appear(2), '貓頭鷹': appear(3), '鵜鶘': 'bird', '鸛、鷺鷥': appear(4), '蝙蝠': appear(5) }, { hold: 0.4 }); shown.hide(); await tell(19, 21, { '有翅膀爬行': 'low', '潔淨的鳥': () => { flock('dove', 4, { y: 4.4, z: -7, sp: 3 }); play('bird'); }, '自死的': 'low', '聖潔的民': () => { bg(presence(9, -2.4, 0.5, 8).to(1.2, 1.6)); play('light'); }, '山羊羔母的奶': () => { glimpse('milkbowl', 8.6, height, { size: 2, seconds: 3.4 }); glimpse('beast:goat', 11.4, height, { size: 2.2, seconds: 3.4 }); play('sheep'); } }, { endHold: 2 }); await close(); return [swimmers, crag];
}

async function theTithe() {
  const wheat = grainField({ ...SKY.harvest }, { wheat: [[-10, 3], [30, 44]] }), farmer = people([['father', 8, -1, 'ochre'], ['mother', 6.6, -1.2, 'teal']], { sp: 1.8 }); let count = 0; await arrive(10, '走進收割的田'); const bundles = sheaves(Array.from({ length: 10 }, (_, index) => [5 + index * 1.1, 0.4 + (index % 2) * 0.8, 0.72])); play('chime');
  await tell(22, 22, { '撒種所產的': 'harp', '十分取一分': () => { bundles.forEach((bundle, index) => later(index * 0.16, () => { count++; play('pop'); if (index === 9) highlight(bundle, 6); })); } }); await reachEach([bundles[9]], '拿起第十捆', bundle => { sparkle(bundle.p.x, 1.8, bundle.p.z); bundle.remove(); }, 1.2); const tenth = hold('sheaf', { scale: 0.62 }); input.lock = false; release(); me.bounds[1] = 60;
  await walkAndListen([[24, '帶到耶和華選擇的居所去', 23, 24, { '五穀': 'chime', '頭生的': 'sheep', '學習時常敬畏': 'harp', '離你太遠': () => { play('wind'); bg(tweenEnv({ ...SKY.dusk }, 3)); } }]]); tenth.off(); tenth.setArt('pouch'); bg(fly(tenth, () => [me.p.x + 1, 1.2, 1.4], 0.8, 1).then(() => tenth.remove())); play('clang'); await close(1);
  const place = await changeScene(() => sanctuary({ ...SKY.gold }, { centre: 10 }), { dark: 0.1 }), family = people([['father', 9.4, -0.2, 'ochre'], ['mother', 10.8, -0.4, 'teal'], ['girl', 12, 0, 'rose', 0.7], ['levi', 13.4, -0.4, 'linen']]); standBy(10); await tell(25, 27, { '換成銀子': () => { glimpse('ingots:silver', 10, pictureHeight() + 1.6, { size: 2.4 }); play('clang'); }, '往耶和華': 'step', '或買牛羊': () => { feast(10, -1.4); play('sheep'); }, '吃喝快樂': () => { rejoice(family, { centre: 10 }); bg(place.glory.to(1.4, 1.4)); }, '利未人，你不可丟棄': () => { highlight(family[3], 3); play('harp'); } }, { endHold: 2.2 }); await close(); return wheat;
}

async function everyThirdYear() {
  const gate = cityGate({ ...SKY.gold, place: 'hebron' }, { centre: 10, elders: 0 }), stores = [['granary', 14.6, -3], ['grainheap', 12.2, -2.2], ['sack:1', 16.8, -2], ['jar', 11, -2.2]].map(([art, x, z]) => new Actor(art, x, z, { scale: 0.86 })), guests = people([['levi', 1, -0.4, 'linen'], ['stranger', 0, -0.8, 'ash'], ['orphan', -1, -0.3, 'dim', 0.72], ['orphangirl', -1.8, -0.7, 'ash', 0.7], ['widow', -2.8, -0.4, 'plum']], { sp: 2.6 }); await arrive(10, '走到城門裡的倉房');
  await tell(28, 28, { '三年的末一年': () => { bg(tally('第', 1, 3, '年', 1.6)); play('harp'); }, '都取出來': () => { age(); stores.forEach(item => sparkle(item.p.x, 2, item.p.z + 0.2)); play('chime'); } }); const loaves = hold('basket', { scale: 0.7 }); guests.forEach((person, index) => bg(walkTo(person, 6.6 + index * 1.5, person.p.z))); input.lock = false; await reachEach(guests, '把食物分給每一個人', person => { person.to = null; inHands(person, 'bread', { scale: 0.8 }); person.face('down'); play('pop'); }, 1.7); loaves.drop(); look(10, [6.1, 10, 8.2], { turn: 'side' });
  await tell(29, 29, { '利未人': () => highlight(guests[0], 2.6), '寄居的': () => highlight(guests[1], 2.6), '孤兒寡婦': () => guests.slice(2).forEach(person => highlight(person, 2.6)), '吃得飽足': () => { guests.forEach(person => person.face('sit')); play('harp'); }, '賜福與你': () => { petals(24, 10, 14); play('rise'); gate.city.lit(1); } }, { endHold: 2.6 }); await close(); return stores;
}

export const SCENES = [childrenOfTheLord, beastsOfTheField, watersAndSky, theTithe, everyThirdYear];
