// 申命記第二十章：四幕。上陣以前 → 回家去 → 和睦的話 → 田間的樹木
import { Actor, P2, bg, carry, cart, field, flash, input, later, look, me, people, petals, plant, play, presence, release, setMood, toMarker, tween, tweenEnv, vanish, veil } from './kit.js';
import { faceEveryone, israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { LANE, arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { tentsBehind } from './moab.js';
import { cityGate } from './town.js';
import { highlight, reachEach, sparkle } from './deeds.js';

const lineUp = (count, startX, options = {}) => israelites(count, startX, { spacing: 1, z: -0.5, adultsOnly: true, ...options }).map(person => { person.spear = carry('spear', person, 0.42, 0.1, { scale: 0.84, sink: 0 }); return person; });
async function beforeTheBattle() {
  field({ ...SKY.dawn, place: 'dothan' }, { x0: -34, w: 110, hill: 1, n: 520, fl: 0.1, cr: 0, sun: [0.12, 0.08] }); setMood('dust'); tentsBehind(4, { count: 4, spread: 4.6 }); const troop = lineUp(P2() ? 7 : 11, 3.6), horses = [17, 20, 23].map((x, index) => cart('chariot', x, -3 - index * 0.4, { beast: 'horse', s: 0.7, flip: true, riders: [['enemy', 'ash', 0.1, 1.05]] })), priest = people([['eleazar', 0, 0.4, 'linen']], { sp: 2.2 })[0]; faceEveryone(troop, 'side'); const light = presence(9, -3, 0.5, 9); await arrive(10, '走到要上陣的人當中');
  await tell(1, 4, { '馬匹、車輛': () => { horses.forEach(item => { item.to = item.p.x - 2; }); play('rumble'); tremble(troop); }, '不要怕他們': 'light', '與你同在': () => { bg(light.to(1, 1.6)); play('harp'); }, '祭司要到': () => { bg(walkTo(priest, 9.6, 0.5)).then(() => priest.face('side', true)); play('step'); }, '你們當聽': () => faceEveryone(troop, 'up'), '不要膽怯': () => { priest.face('pray'); play('rise'); }, '與你們同去': () => { bg(light.to(2, 1.6)); faceEveryone(troop, 'side'); play('light'); } }, { endHold: 2.2 }); await close();
}

async function goHome() {
  field({ ...SKY.gold, place: 'dothan' }, { x0: -34, w: 120, hill: 0.9, n: 560, fl: 0.16, cr: 0.02, sun: [0.12, 0.2] }); setMood('land'); const house = new Actor('house:4', -6, -5.4, { scale: 0.9 }), troop = lineUp(P2() ? 7 : 10, 7), officer = people([['officer', 5.4, -1.6, 'plum']], { sp: 1.6 })[0]; troop.forEach(person => person.face('side', true)); officer.face('side'); await arrive(10, '聽官長宣告'); const height = pictureHeight(), leave = (index, art, size = 2.8) => () => { const person = troop[index]; glimpse(art, 10, height, { size, seconds: 4 }); person.spear.drop(); person.sp = 2.6; highlight(person, 3); later(0.8, () => { person.p.z = 0.6; bg(walkTo(person, -8, 0.7, true)); }); play('chime'); };
  await tell(5, 7, { '建造房屋': leave(0, 'house:3'), '6:種葡萄園': leave(2, 'wallvine', 3.4), '聘定了妻': leave(4, 'human:bride:down:linen'), '別人去娶': 'low' }); await tell(8, 9, { '懼怕膽怯': () => { tremble(troop.slice(5)); leave(5, 'heart', 2.4)(); }, '心消化': 'low', '軍長率領': () => { officer.face('down'); troop.filter((_, index) => ![0, 2, 4, 5].includes(index)).forEach(person => person.face('up')); play('rise'); } }, { endHold: 2 }); await close(); return house;
}

async function wordsOfPeaceFirst() {
  const gate = cityGate({ ...SKY.mist, place: 'shechem' }, { centre: 13, elders: 0, extras: false }), troop = lineUp(P2() ? 4 : 6, 3, { z: -0.6 }), envoy = people([['elder', 8.4, -0.8, 'wool']], { sp: 1.8 })[0], folk = people([['kingA', 13, -3.4, 'plum'], ['woman', 14.4, -3.2, 'rose'], ['boy', 11.8, -3.2, 'sky', 0.7]], { birth: 0.001 }); faceEveryone(troop, 'side'); await arrive(10, '走到城外'); const branch = carry('bough', envoy, 0.4, 0.9, { scale: 0.5, sink: 0 });
  await tell(10, 12, { '和睦的話': () => { bg(walkTo(envoy, 12.2, -1.6)).then(() => envoy.face('up')); play('harp'); }, '開了城': () => { folk.forEach((person, index) => later(index * 0.3, () => { bg(person.a.birth(1)); person.face('down'); })); play('creak'); gate.city.lit(1); }, '不肯與你和好': () => { folk.forEach(person => bg(vanish(person, 1))); play('thud'); bg(tweenEnv({ ...SKY.storm }, 2.4)); }, '圍困那城': 'rumble' }); branch.drop();
  await tell(13, 18, { '殺盡': () => { bg(tweenEnv({ ...SKY.deepnight, stars: 0 }, 2)); gate.city.dark(1.4); play('low'); }, '婦女、孩子': 'wind', '離你甚遠': 'low', '凡有氣息的': () => { bg(tween(2.4, t => { flash.black = 0.4 * Math.sin(t * Math.PI); })); play('low'); }, '教導你們學習': () => glimpse('idol!', 10, pictureHeight() + 0.6, { size: 2.6 }), '得罪耶和華': 'thunder' }, { hold: 1, endHold: 2.2 }); await close();
}

async function isTheTreeAMan() {
  field({ ...SKY.morning, place: 'orchard' }, { x0: -34, w: 110, hill: 0.8, n: 720, fl: 0.24, cr: 0.03, sun: [0.12, 0.2] }); setMood('life'); const trees = plant([[4.6, -3.4, 'tree:fig:1', 0.9], [9.4, -3.8, 'tree:pomegranate:2', 0.96], [14.2, -3.4, 'tree:olive:3', 0.92], [19, -3.8, 'tree:apple:2', 0.9]]), bareTree = new Actor('veg:pine:1', 23.6, -3.4, { scale: 0.96 }), wall = [26, 32].map(x => new Actor('citywall:x', x, -9, { scale: 1, shadow: false })), cutter = people([['soldier', 6.6, -1.4, 'clay']], { sp: 2 })[0], axe = carry('axehead', cutter, 0.4, 0.8, { scale: 0.7, sink: 0 }); cutter.face('side'); await arrive(10, '走到果樹下');
  await tell(19, 19, { '許久圍困': 'low', '舉斧子': () => { cutter.face('up'); play('clang'); later(0.5, () => { play('clang'); sparkle(8.6, 2.2, -3.4, '#d8b080', 8); }); }, '吃那樹上的果子': () => { cutter.face('side'); trees.forEach((tree, index) => later(index * 0.2, () => sparkle(tree.p.x, 4, -3, '#ff9080', 10))); play('chime'); }, '不可砍伐': () => { axe.mesh.visible = false; play('harp'); }, '豈是人': () => { petals(24, 10, 15); play('light'); } }); input.lock = false; const fruits = [[8.4, 0.4], [10.8, 1.2], [13.2, 0.6]].map(([x, z]) => new Actor('pomegranates', x, z, { scale: 0.5 })); await reachEach(fruits, '撿起樹下的果子', fruit => { sparkle(fruit.p.x, 1.4, fruit.p.z, '#ff9080', 8); fruit.remove(); }, 1.2); release(); me.bounds[1] = 44; await toMarker(20, LANE, '往前走'); look(23, [6.1, 10, 8.2], { turn: 'side' });
  axe.mesh.visible = true; cutter.p.x = 20.4; cutter.face('side'); await tell(20, 20, { '不是結果子的': () => { highlight(bareTree, 3); play('step'); }, '砍伐，用以': () => { play('crack'); bg(tween(1.2, t => { bareTree.mesh.rotation.z = -1.3 * t * t; }).then(() => { bg(veil(bareTree, 0.001, 0.8)); play('thud'); })); }, '修築營壘': () => { const fence = [24, 30].map(x => new Actor('palisade', x, -3.6, { scale: 0.94, birth: 0.001 })); fence.forEach(item => bg(item.birth(1.4))); play('clang'); }, '攻塌了': () => { play('rumble'); wall.forEach((item, index) => later(index * 0.3, () => item.setArt('rubblewall'))); } }, { endHold: 2.4 }); await close();
}

export const SCENES = [beforeTheBattle, goHome, wordsOfPeaceFirst, isTheTreeAMan];
