// 申命記第二十六章：五幕。盛在筐子裡 → 將亡的亞蘭人 → 歡樂 → 三年一次 → 聖潔的民
import { Actor, Beast, P2, bg, face, field, fly, later, me, people, petals, plant, play, presence, release, setMood, tally, tweenEnv, wait } from './kit.js';
import { faceEveryone, israelites, procession, tremble, walkTo } from './troupe.js';
import { giveStaff, pillar } from './signs.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, picture, pictureHeight, pictureRow } from './visions.js';
import { assembly } from './moab.js';
import { wheatRows } from './land.js';
import { village } from './town.js';
import { feast, rejoice, sanctuary } from './sanctuary.js';
import { approach, highlight, hold, reachEach, sparkle } from './deeds.js';
import { buildingSite, labourers, overseers } from './egypt.js';
import { seaBed } from './redsea.js';


const FIRSTFRUITS = ['sheaf', 'cluster', 'figs', 'pomegranates', 'olives', 'honeycomb'];
async function putItInABasket() {
  field({ ...SKY.harvest, place: 'orchard' }, { x0: -34, w: 130, hill: 0.9, n: 700, fl: 0.24, cr: 0.03, sun: [0.12, 0.2] }); setMood('life'); plant([[3.4, -3.8, 'tree:fig:2', 0.94], [9, -4.2, 'tree:pomegranate:1', 0.9], [14.6, -3.8, 'tree:olive:2', 1], [20, -4.2, 'tree:palm:1', 1]]); wheatRows(22, 40); const basket = new Actor('basketwide', 7.2, 0, { scale: 0.9 }); await arrive(10, '走進初熟的園子');
  await tell(1, 1, { '為業之地': 'harp', '居住': 'light' }, { endHold: 0.2 }); const fruits = [[8.4, 0.9], [10.2, 1.6], [11.8, 0.7], [13.4, 1.5], [14.8, 0.8]].map(([x, z], index) => new Actor(FIRSTFRUITS[index], x, z, { scale: 0.52 })); const inBasket = []; await reachEach(fruits, '把初熟的土產盛進筐子', (fruit, index) => { bg(fly(fruit, () => [7 + index * 0.12, 1.15, 0.1], 0.8, 1.6).then(() => { fruit.mesh.scale.setScalar(0.34); sparkle(7.2, 1.6, 0.2, '#ffd860', 8); })); inBasket.push(fruit); }, 1.3); await wait(1);
  inBasket.forEach(fruit => fruit.remove()); basket.remove(); const carried = hold('basketwide', { scale: 0.66 }); release(); me.bounds[1] = 70; await walkAndListen([[27, '提著筐子上路', 2, 2, { '初熟的土產': 'chime', '盛在筐子裡': () => { sparkle(me.p.x, 2, me.p.z); play('light'); }, '選擇要立': 'harp' }]]); await close(1);
  const place = await changeScene(() => sanctuary({ ...SKY.gold }, { centre: 11 }), { dark: 0.1 }), priest = place.priest; standBy(10); await tell(3, 3, { '作祭司的': () => { bg(walkTo(priest, 8.8, -0.8, true)); play('step'); }, '向耶和華': () => { face('up'); play('light'); }, '我已來到': () => { bg(place.glory.to(1.4, 1.6)); play('harp'); } }, { endHold: 0.3 }); await approach(priest, '把筐子交給祭司', 1.8); carried.off(); bg(fly(carried, () => [7.6, 1, -0.6], 0.9, 0.9)); play('chime'); await tell(4, 4, { '取過筐子來': () => { priest.face('down'); }, '壇前': () => { bg(place.altar.burn(1.1)); play('light'); } }, { endHold: 2 }); await close();
}

async function aPerishingAramean() {
  // 一句話走過四個地方：曠野 → 埃及 → 苦工 → 紅海 → 流奶與蜜之地
  field({ ...SKY.dusk, place: 'steppe' }, { x0: -34, w: 110, hill: 1.2, n: 180, fl: 0.02, cr: 0, sun: [0.12, 0.06] }); setMood('dust'); const wanderer = people([['elder', 5.4, -0.6, 'dim']], { sp: 1.5 })[0], family = people([['widow', 3.8, -0.9, 'ash'], ['boy', 3, -0.4, 'dim', 0.7]], { sp: 1.5 }), goats = [new Beast('goat', 1.4, -0.7, { sp: 1.5 })]; giveStaff(wanderer); new Actor('tent:2', 1, -4.6, { scale: 0.86 }); await arrive(10, '走到那個快走不動的老人旁邊'); bg(walkTo(wanderer, 8.6)); family.forEach((person, index) => bg(walkTo(person, 7.2 - index)));
  await tell(5, 5, { '將亡的亞蘭人': () => { highlight(wanderer, 4); play('low'); }, '下到埃及': () => { [wanderer, ...family].forEach(person => bg(walkTo(person, person.p.x + 9))); bg(goats[0].go(16, -0.7)); play('step'); glimpse('pyramid', 12, pictureHeight() - 1, { size: 3.4 }); }, '人口稀少': () => bg(tally('', 1, 70, '人', 2)), '又大又強': () => { const nation = israelites(P2() ? 8 : 13, 4, { spacing: 1.06, z: -1.6 }); faceEveryone(nation, 'down'); play('rise'); } }); await close(1);
  await changeScene(() => { const site = buildingSite({ ...SKY.scorch, hemiI: 1.1 }, { stage: 2 }); return site; }, { dark: 0.1 }); const slaves = labourers(P2() ? 5 : 8, 3.6), rulers = overseers([8, 16], true), sky = presence(10, -3, 0.5, 10); standBy(10); await tell(6, 7, { '惡待我們': 'clang', '苦工加在': () => { tremble(slaves); play('clang'); }, '哀求耶和華': () => { slaves.forEach(person => { person.stop?.(); person.face?.('pray'); }); play('wind'); }, '聽見我們的聲音': () => { bg(sky.to(1.6, 2)); play('light'); }, '看見我們': () => { slaves.forEach(person => person.face?.('up')); play('harp'); } }); await close(1);
  // 海中間的乾地
  await changeScene(() => { const bed = seaBed({ ...SKY.night, place: 'redsea', stars: 1 }); setMood('sea'); const column = pillar(2, -2.8, { heat: 1, width: 2.6, height: 15 }); bg(column.to(1, 1)); bed.warm(2, 1.2); return bed; }, { dark: 0.1 }); const people2 = procession(P2() ? 9 : 14, { speed: 1.5, animals: ['donkey', 'sheep'], z: -0.8 }); standBy(10, { lane: 1.4 }); await tell(8, 8, { '大能的手': () => { const palm = picture('hand', 10, pictureHeight() + 1, { size: 4 }); bg(palm.form(1.2)); play('rise'); later(4, () => bg(palm.fade(1))); }, '神蹟奇事': 'thunder', '領我們出了埃及': 'bigsplash' }, { endHold: 1.6 }); await close(1);
  const land = await changeScene(() => { field({ ...SKY.glory, place: 'goodland' }, { x0: -34, w: 110, hill: 1, n: 700, fl: 0.34, cr: 0.03, sun: [0.12, 0.2] }); setMood('life'); return plant([[3, -4, 'tree:fig:1', 0.9], [9, -4.4, 'tree:olive:2', 0.96], [16, -4, 'tree:pomegranate:3', 0.9]]); }, { dark: 0.1 }); standBy(10); const gifts = pictureRow(['milkbowl', 'honeycomb'], 10, pictureHeight(), { size: 2.6 }); await tell(9, 9, { '領進這地方': () => { petals(30, 10, 15); play('rise'); }, '流奶與蜜': () => { gifts.show(); play('chime'); } }, { endHold: 2.8 }); await close(); return [rulers, people2, land];
}

async function bowDownAndRejoice() {
  const place = sanctuary({ ...SKY.gold }, { centre: 11 }), offering = new Actor('basketwide', 8.8, -0.6, { scale: 0.8 }), guests = people([['levi', 10.4, -0.6, 'linen'], ['stranger', 11.8, -0.9, 'clay'], ['father', 13, -0.5, 'ochre'], ['mother', 14, -0.8, 'teal'], ['girl', 14.8, -0.3, 'rose', 0.7]], { sp: 1.6 }); await arrive(10, '回到壇前的筐子旁邊');
  await tell(10, 10, { '初熟的土產': () => { highlight(offering, 5); play('light'); }, '下拜': () => { face('bow'); guests.forEach(person => person.face('bow')); bg(place.glory.to(2, 2)); play('harp'); } }, { endHold: 2.4 }); face('down'); await tell(11, 11, { '利未人': () => { faceEveryone(guests, 'down'); highlight(guests[0], 2); play('chime'); }, '寄居的': () => highlight(guests[1], 2), '一切福分歡樂': () => { rejoice(guests, { centre: 11 }); feast(11, 0.2); } }, { endHold: 2.6 }); await close();
}

async function everyThirdYear() {
  const homes = village({ ...SKY.dawn, stars: 0, place: 'hebron' }, { houses: 5, well: null, spacing: 6.4 }), store = new Actor('granary', 13.6, -3.2, { scale: 0.9 }), needy = people([['levi', 5.6, -0.5, 'linen'], ['stranger', 7.4, -0.8, 'clay'], ['orphan', 9.2, -0.4, 'dim', 0.7], ['widow', 11, -0.7, 'plum']], { sp: 1.6 }); await arrive(10, '走到城裡的倉房前'); const sacks = [];
  await tell(12, 12, { '每逢三年': () => { bg(tally('第', 1, 3, '年', 1.4)); play('chime'); }, '分給': () => { needy.forEach((person, index) => later(index * 0.4, () => { const gift = new Actor(['sack:1', 'wineskin', 'bread', 'sheaf'][index], 13.4, -1.8, { scale: 0.62 }); sacks.push(gift); bg(fly(gift, () => [person.p.x + 0.5, 0.8, person.p.z + 0.5], 0.9, 1.6).then(() => sparkle(person.p.x + 0.5, 1.4, person.p.z + 0.4))); play('pop'); })); }, '吃得飽足': () => { homes.light(1); faceEveryone(needy, 'down'); play('harp'); } }); const farmer = people([['father', 14.8, -0.7, 'ochre']], { sp: 1.6 })[0];
  await tell(13, 15, { '從我家裡拿出來': () => { bg(walkTo(farmer, 12.6, -0.6, true)); play('step'); }, '也沒有忘記': 'light', '守喪': 'low', '從天上': () => { farmer.face('pray'); bg(tweenEnv({ ...SKY.glory, stars: 0 }, 3)); play('rise'); }, '垂看': () => { bg(presence(11, -3, 0.55, 10).to(2, 2)); play('light'); }, '流奶與蜜': () => petals(26, 10, 14) }, { endHold: 2.6 }); await close(); return store;
}

async function aHolyPeople() {
  const camp = assembly({ ...SKY.deepnight, stars: 1.4 }, { fires: true, count: P2() ? 14 : 20, offset: 6, mood: 'sky' }); await arrive(10, '走到營火中間'); await tell(16, 17, { '今日吩咐你': () => { bg(camp.glory.to(0.8, 1.6)); play('light'); }, '盡心盡性': () => { glimpse('heart', 10, pictureHeight(), { size: 2.6 }); play('heart'); }, '17:今日認': () => { camp.crowd.respond('pray', 4); play('rise'); }, '聽從他的話': 'harp' }); await close(1);
  await changeScene(() => assembly({ ...SKY.glory }, { count: P2() ? 14 : 20, offset: 6, tents: true, mood: 'light' }), { dark: 0.1, tint: '#fff2d0' }).then(async bright => { standBy(10); await tell(18, 19, { '認你為他的子民': () => { bg(bright.glory.to(2, 2)); bright.crowd.respond('up', 6); play('light'); }, '稱讚、美名、尊榮': () => { const crown = picture('crown', 10, pictureHeight(), { size: 3 }); bg(crown.form(1.4)); play('rise'); }, '聖潔的民': () => { petals(44, 10, 16); play('chime'); } }, { endHold: 3 }); }); await close(2, '#fff2d0');
}

export const SCENES = [putItInABasket, aPerishingAramean, bowDownAndRejoice, everyThirdYear, aHolyPeople];
