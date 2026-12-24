// 申命記第二十三章：四幕。耶和華的會 → 營中行走 → 逃來的人 → 鄰舍的葡萄園
import { Actor, G, P2, altarOn, bg, carry, field, fly, onUpdate, people, petals, play, presence, room, setMood, tally, tweenEnv, vanish, wait } from './kit.js';
import { faceEveryone, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { tentsBehind } from './moab.js';
import { grainField, inHands, vineyard } from './land.js';
import { bonfire, cityGate, village } from './town.js';
import { pilgrims, sanctuary } from './sanctuary.js';
import { mountainPath } from './heights.js';
import { approach, footprints, highlight, hold, reachEach, sparkle } from './deeds.js';

import { splash } from './stagecraft.js';

async function theAssemblyOfTheLord() {
  const place = sanctuary({ ...SKY.dawn, stars: 0.2 }, { centre: 12, priests: 3 }), inside = pilgrims(P2() ? 4 : 6, 9.4, { laden: false }); faceEveryone(inside, 'up'); await arrive(10, '走到會眾聚集的地方');
  await tell(1, 3, { '耶和華的會': () => { bg(place.glory.to(1.2, 1.4)); play('harp'); }, '直到十代': () => bg(tally('', 1, 10, '代', 2.4)), '亞捫人': 'low' }); await close(1);
  // 山頂上的巴蘭：咒詛變成祝福
  await changeScene(() => { const hill = mountainPath({ ...SKY.dusk }); return hill; }, { dark: 0.1 }); const seer = people([['balaam', 9.4, -1.4, 'royal'], ['kingA', 7.4, -1.6, 'plum']], { sp: 1.4 }), altars = [12.4, 15].map(x => altarOn(x, -2.2)); altars.forEach(altar => bg(altar.burn(0.8))); standBy(10, { lane: 1.2 });
  await tell(4, 6, { '食物和水': () => { const water = glimpse('jar', 9, pictureHeight(), { size: 2.2 }); glimpse('bread', 11.2, pictureHeight(), { size: 1.8 }); play('low'); return water; }, '雇了': () => { glimpse('trove:gold', 10, pictureHeight(), { size: 2.4 }); play('clang'); }, '咒詛你們': () => { seer[0].face('pray'); bg(tweenEnv({ ...SKY.storm }, 2)); play('thunder'); }, '變為祝福': () => { bg(tweenEnv({ ...SKY.glory, stars: 0 }, 2.4)); sparkle(9.4, 2.6, -1.2, '#ffe2a0', 40); petals(30, 10, 14); play('rise'); }, '神愛你': () => { glimpse('heart', 10, pictureHeight(), { size: 2.6, seconds: 4 }); play('heart'); }, '求他們的平安': 'low' }); await close(1);
  const gate = await changeScene(() => cityGate({ ...SKY.morning }, { centre: 12, elders: 2 }), { dark: 0.1 }), guests = people([['stranger', 6, -0.8, 'clay'], ['egyptian', 7.6, -1, 'linen']], { sp: 1.6 }), child = people([['boy', 8.8, -0.4, 'linen', 0.7]], { sp: 1.6 })[0]; standBy(10); await tell(7, 8, { '以東人': () => { highlight(guests[0], 3); play('chime'); }, '埃及人': () => { highlight(guests[1], 3); play('chime'); }, '第三代': () => { bg(tally('第', 1, 3, '代', 1)); bg(walkTo(child, 12, -3)).then(() => bg(vanish(child, 0.8))); play('rise'); } }, { endHold: 2.2 }); await close(); return gate;
}

async function heWalksInYourCamp() {
  field({ ...SKY.dusk, place: 'moabplain' }, { x0: -34, w: 120, hill: 0.6, n: 420, fl: 0.05, cr: 0, sun: [0.12, 0.06] }); setMood('night'); tentsBehind(14, { count: P2() ? 6 : 8, spread: 4.4, z: -4.4 }); const flames = [8.6, 17.4].map(x => bonfire(x, -1.6, 0.8)), guards = people([['soldier', 6.4, -1.2, 'clay'], ['soldier', 20.4, -1.2, 'ochre']]), washer = people([['man', 3, -0.4, 'dim']], { sp: 1.5 })[0], basin = new Actor('jar', 4.2, -0.2, { scale: 0.8 }); guards.forEach(person => carry('spear', person, 0.42, 0.1, { scale: 0.84, sink: 0 })); await arrive(10, '走到傍晚的軍營');
  await tell(9, 13, { '遠避諸惡': 'low', '出到營外': () => { bg(walkTo(washer, 1.6, -0.4, true)); play('step'); }, '用水洗澡': () => { splash(4.2, 0, 14, 0.7); play('splash'); }, '日落了': () => { bg(tweenEnv({ ...SKY.night, stars: 1 }, 5)); bg(walkTo(washer, 7.4, -0.8)); play('step'); }, '一把鍬': () => { glimpse('spade', 10, pictureHeight(), { size: 2.6 }); play('clang'); }, '鏟土': 'low' });
  const walking = presence(6, -3, 0.6, 9); bg(walking.to(1.5, 2)); play('light'); let step = 0; const steps = onUpdate(() => { const x = 6 + ((G.time * 0.9) % 14); if (Math.floor(x) !== step) { step = Math.floor(x); footprints(x, -0.2); } }); await tell(14, 14, { '常在你營中行走': () => { bg(walking.to(2, 2)); play('harp'); }, '救護你': 'rise', '理當聖潔': 'light', '離開你': () => { bg(walking.to(0.5, 2)); play('low'); } }, { endHold: 2.8 }); steps(); await close(); return [flames, basin];
}

async function theOneWhoEscaped() {
  const homes = village({ ...SKY.night, place: 'hebron' }, { houses: 5, well: 15, spacing: 6 }), runaway = people([['steward', 5.6, -0.8, 'dim']], { sp: 2.2 })[0]; runaway.face('glum'); homes.light(1); await arrive(10, '夜裡有人逃到城裡，走過去'); const bread = hold('bread', { scale: 0.8 });
  await tell(15, 16, { '脫了主人的手': () => { glimpse('fetters', 10, pictureHeight(), { size: 2.6 }); play('clang'); }, '不可將他交付': 'thud', '與你同住': () => { runaway.face('down'); play('harp'); }, '選擇一個': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0 }, 5)); bg(walkTo(runaway, 12, -1.6)).then(() => { runaway.wear('sky'); highlight(runaway, 4); runaway.face('down'); }); play('light'); }, '不可欺負他': 'low' }); await approach(runaway, '把餅分給他', 1.6); bread.off(); bg(fly(bread, () => [runaway.p.x + 0.3, 1.5, runaway.p.z + 0.1], 0.6, 0.6).then(() => { bread.remove(); inHands(runaway, 'bread', { scale: 0.7 }); })); play('chime'); await wait(1.2); await close(0.8);
  const place = await changeScene(() => sanctuary({ ...SKY.morning }, { centre: 12, priests: 1 }), { dark: 0.1 }); standBy(10); await tell(17, 18, { '不可有': 'low', '不可帶入': () => { bg(place.glory.to(0.6, 1)); play('thud'); }, '所憎惡': 'low' }); await close(0.8);
  await changeScene(() => cityGate({ ...SKY.gold, place: 'bethel' }, { centre: 12, elders: 0 }), { dark: 0.1 }); const lender = people([['merchant', 10.6, -1, 'teal']], { sp: 1.6 })[0], brother = people([['man', 7.6, -0.8, 'dim']], { sp: 1.6 })[0]; lender.face('side', true); brother.face('side'); standBy(10); await tell(19, 20, { '或是錢財': () => { const purse = new Actor('pouch', 10.4, -0.4, { scale: 0.8 }); bg(fly(purse, () => [8, 0.8, -0.2], 0.8, 1)); play('clang'); }, '或是糧食': () => { const sack = new Actor('sack:1', 11, -0.4, { scale: 0.7 }); bg(fly(sack, () => [6.8, 0.8, -0.1], 0.8, 1.2)); play('pop'); }, '不可取利': () => { lender.face('down'); play('harp'); }, '賜福與你': () => { petals(24, 10, 14); play('rise'); } }, { endHold: 2 }); await close();
}

async function yourNeighboursVineyard() {
  // 許的願
  const lampRoom = room({ hemiI: 0.6, keyI: 0.5, hemi: '#c8b8c0' }, { door: 18, x1: 25, warmK: 26, lampsAt: [7, 13] }); setMood('night'); const woman = people([['wife', 10, -1.6, 'linen']], { sp: 1.2 })[0]; woman.face('pray'); await arrive(10, '走進有人禱告的屋子', { up: [3.2, 2.6] }); await tell(21, 23, { '許願': () => { bg(presence(10, -2.2, 0.45, 5).to(1, 2)); play('light'); }, '不可遲延': 'low', '若不許願': 'harp', '嘴裡所出的': () => { woman.face('down'); play('chime'); }, '謹守遵行': 'harp' }); await close(1);
  const vines = await changeScene(() => vineyard({ ...SKY.harvest }), { dark: 0.1 }), neighbour = people([['father', 13.8, -0.8, 'ochre']], { sp: 1.6 })[0]; neighbour.face('side', true); standBy(10); const grapes = [[8.2, 0.9], [10.6, 1.5], [12.8, 0.8]].map(([x, z]) => new Actor('cluster', x, z, { scale: 0.5 })); await tell(24, 24, { '進了鄰舍': () => { neighbour.face('down'); play('chime'); }, '吃飽了葡萄': () => { grapes.forEach(cluster => highlight(cluster, 3)); play('pop'); }, '不可裝在器皿': () => { glimpse('basketwide', 10, pictureHeight(), { size: 2.6, colour: '#a8a0b8' }); play('thud'); } }, { endHold: 0.4 }); await reachEach(grapes, '摘葡萄吃', cluster => { sparkle(cluster.p.x, 1.4, cluster.p.z, '#c8a0ff', 10); cluster.remove(); }, 1.2); await close(0.8);
  await changeScene(() => grainField({ ...SKY.gold }, { wheat: [[2, 36]] }), { dark: 0.1 }); const children = people([['boy', 8.4, -0.6, 'sky', 0.72], ['girl', 10.4, -0.4, 'rose', 0.72], ['mother', 12.4, -0.8, 'teal']], { sp: 1.6 }); standBy(10); await tell(25, 25, { '用手摘穗子': () => { children.forEach(person => inHands(person, 'grainear', { scale: 0.4 })); children.forEach(person => sparkle(person.p.x, 1.5, person.p.z + 0.2, '#ffd860', 8)); play('chime'); }, '不可用鐮刀': 'clang' }, { endHold: 2.4 }); await close(); return [lampRoom, vines];
}

export const SCENES = [theAssemblyOfTheLord, heWalksInYourCamp, theOneWhoEscaped, yourNeighboursVineyard];
