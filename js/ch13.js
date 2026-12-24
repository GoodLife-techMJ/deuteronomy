// 申命記第十三章：三幕。做夢的 → 暗中引誘 → 荒堆。刑罰只念經文，畫面用燈和天色
import { Actor, P2, bg, field, flash, later, people, play, presence, room, setMood, tween, tweenEnv, vanish, wind } from './kit.js';
import { faceEveryone, israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cityGate, village } from './town.js';
import { highlight, sparkle } from './deeds.js';

async function theDreamer() {
  const homes = village({ ...SKY.storm, place: 'bethel' }, { houses: 5, well: 15 }), crowd = israelites(P2() ? 6 : 10, 4.6, { spacing: 1.05, z: -0.8 }), dreamer = people([['prophet', 13, -1.6, 'plum']], { sp: 1.6 })[0]; homes.light(1); faceEveryone(crowd, 'side'); dreamer.face('pray'); await arrive(10, '走到人群圍著的地方');
  await tell(1, 3, { '先知': () => { highlight(dreamer, 3, '#d8b0ff'); play('low'); }, '神蹟奇事': () => { play('crack'); bg(tween(0.8, t => { flash.white = 0.24 * (1 - t); })); sparkle(13, 3.4, -1.4, '#d8b0ff', 30); faceEveryone(crowd, 'up'); }, '別神': () => { glimpse('idol!', 10, pictureHeight(), { size: 2.8 }); play('low'); }, '不可聽': () => { faceEveryone(crowd, 'side', true); play('thud'); }, '試驗你們': 'wind', '盡心盡性': () => { glimpse('heart', 10, pictureHeight(), { size: 2.6 }); play('heart'); } });
  const light = presence(8, -2.6, 0.55, 9); await tell(4, 5, { '順從耶和華': () => { bg(light.to(1.4, 2)); bg(tweenEnv({ ...SKY.gold }, 5)); play('light'); crowd.forEach((person, index) => bg(walkTo(person, 4.6 + index * 0.8, person.p.z, true))); }, '專靠他': 'harp', '用言語叛逆': () => dreamer.face('side'), '治死': () => { dreamer.face('glum'); bg(vanish(dreamer, 3)); play('low'); }, '那惡從你們中間除掉': () => { play('breath'); faceEveryone(crowd, 'up'); } }, { endHold: 2 }); await close();
}

async function secretly() {
  const night = room({ hemiI: 0.52, keyI: 0.4 }, { door: 17, x1: 26, warmK: 24, lampsAt: [4], open: false }); setMood('hold'); const host = people([['father', 8.4, -1.4, 'ochre']], { sp: 1.6 })[0], friend = people([['youth', 11.6, -1.4, 'plum']], { sp: 1.6 })[0]; host.face('side'); friend.face('side', true); await arrive(10, '走進夜裡的屋子', { up: [3, 2.4] }); const height = P2() ? 5.4 : 4.2;
  await tell(6, 8, { '同胞弟兄': 'low', '懷中的妻': 'low', '性命的朋友': () => highlight(friend, 3), '暗中引誘': () => { bg(walkTo(friend, 9.8, -1.4, true)); bg(tween(1.6, t => { night.lit.k = 1 - 0.5 * t; })); play('breath'); }, '別神': () => glimpse('idol!', 10, height, { size: 2.6 }), '從地這邊到地那邊': 'wind', '不可依從他': () => { host.face('side', true); play('thud'); }, '不可憐恤': 'low' });
  await tell(9, 11, { '總要殺他': () => { bg(tween(2.4, t => { night.lit.k = 0.5 - 0.32 * t; })); play('low'); host.face('glum'); }, '用石頭': () => friend.face('glum'), '勾引你離開': 'low', '為奴之家': () => { glimpse('fetters', 10, height, { size: 2.6 }); play('clang'); }, '聽見害怕': () => { bg(vanish(friend, 2.4)); bg(tween(4, t => { night.lit.k = 0.18 + 0.9 * t; })); host.face('pray'); } }, { endHold: 2.2 }); await close();
}

async function heapForever() {
  const gate = cityGate({ ...SKY.dusk, place: 'bethel' }, { centre: 10, elders: 3 }), messenger = people([['youth', 2, -0.6, 'moss'], ['soldier', 16, -0.6, 'clay'], ['officer', 17.2, -0.9, 'ochre']], { sp: 2.8 }); gate.city.lit(1); await arrive(10, '走到城門口聽消息');
  await tell(12, 14, { '聽人說': () => { bg(walkTo(messenger[0], 11.6, -1.6)); play('step'); }, '勾引本城': 'low', '別神': () => glimpse('idol!', 10, pictureHeight() + (P2() ? 1.4 : 1.2), { size: 2.4 }), '探聽，查究': () => { gate.elders.forEach(person => person.face('down')); messenger.slice(1).forEach(person => bg(walkTo(person, 8 - (person.p.x - 16), -0.6, true))); play('step'); }, '細細地訪問': () => [6.4, 8, 12, 13.6].forEach((x, index) => later(index * 0.4, () => sparkle(x, 1.6, -1))), '果然是真': 'thunder' });
  await tell(15, 16, { '用刀殺': () => { gate.city.dark(1.4); bg(tweenEnv({ ...SKY.deepnight, stars: 0 }, 2)); play('low'); }, '堆積在街市上': 'low', '燒盡': () => { play('fire'); bg(tweenEnv({ bot: '#9c4024', mid: '#4c2030' }, 2)); } }); await close(1.2);
  await changeScene(() => { field({ ...SKY.ash, place: 'burnt' }, { x0: -34, w: 100, hill: 0.8, n: 60, fl: 0, cr: 0, sun: null }); setMood('grief'); [3, 8.4, 13.6, 19].forEach((x, index) => new Actor('ruin:' + (1 + index % 3), x, -3.8 - (index % 2), { scale: 1 })); }, { dark: 0.1 }); const heap = new Actor('heap', 10.6, -2, { scale: 1.1 }), wanderer = people([['father', 7.4, -0.6, 'ochre'], ['boy', 6.5, -0.2, 'sky', 0.7]], { sp: 1.6 }); wanderer.forEach(person => person.face('side')); standBy(10); wind(20);
  await tell(17, 17, { '連一點都不可粘': 'low', '聽從耶和華': 'harp', '必轉意': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0 }, 5)); play('light'); for (let i = 0; i < 7; i++) later(i * 0.4, () => { const flower = new Actor(i % 2 ? 'lily' : 'poppy', 7 + i * 1.1, -0.9 + (i % 3) * 0.6, { scale: 0.9, birth: 0.001, anim: true }); bg(flower.birth(1)); }); }, '人數增多': 'rise', '憐恤你': 'harp' }, { endHold: 2.6 }); await close(); return heap;
}

export const SCENES = [theDreamer, secretly, heapForever];
