// 申命記第二十一章：五幕。流水的山谷 → 被擄的女子 → 長子的名分 → 城門的長老 → 日落以前
import { Actor, Beast, P2, bg, field, flash, lampV, later, people, plant, play, presence, refs, room, setMood, tally, tween, tweenEnv, vanish } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse } from './visions.js';
import { inHands, pastureLand, spreadOut } from './land.js';
import { cityGate } from './town.js';
import { highlight, sparkle } from './deeds.js';
import { splash } from './stagecraft.js';

async function handsWashedClean() {
  const night = field({ ...SKY.mist, place: 'judea' }, { x0: -34, w: 100, hill: 1.2, n: 260, fl: 0.03, cr: 0, sun: null }); setMood('grief'); const cloth = new Actor('mantle', 10.4, -1.2, { scale: 0.9 }), lamp = lampV(11.8, -1.4), elders = people([['elder', 4.8, -0.8, 'wool'], ['judge', 3.6, -1.1, 'royal'], ['elder', 15.6, -1, 'plum']], { sp: 1.6 }), towns = [[1, 1], [20, 3]].map(([x, kind]) => new Actor('tower:' + kind, x, -9, { scale: 0.9, shadow: false })); await arrive(10, '走到田野裡的燈旁邊');
  await tell(1, 2, { '倒在田野': () => { highlight(cloth, 4, '#c8d4ff'); play('low'); }, '不知道是誰': 'wind', '長老和審判官': () => { elders.forEach((person, index) => bg(walkTo(person, 8 + index * 2.2, person.p.z))); play('step'); }, '量到四圍的城邑': () => { for (let i = 0; i < 12; i++) later(i * 0.14, () => { sparkle(9 - i * 0.7, 0.9, -2 - i * 0.5, '#ffe2a0', 4); sparkle(11.6 + i * 0.7, 0.9, -2 - i * 0.5, '#ffe2a0', 4); }); bg(tally('量到城邑', 0, 2, '城', 1.6)); } }); await close(1);
  await changeScene(() => { field({ ...SKY.dusk, place: 'wadi' }, { x0: -34, w: 100, hill: 1.8, n: 180, fl: 0.02, cr: 0, sun: [-0.12, 0.08], water: true, h: (x, z) => { const bank = z + 1.2 + Math.sin(x * 0.4) * 0.3; return bank < 0 && bank > -2.6 ? -0.8 : 0.75; } }); refs.water.u.wob.value = 0.6; setMood('sky'); plant([[2.6, -4.6, 'rock:1', 1], [18, -4.8, 'rock:2', 1.1]]); }, { dark: 0.1 }); const heifer = new Beast('cowfat', 13.6, 0.4, { s: 0.8, sp: 1.2 }), council = people([['elder', 7.4, 0.2, 'wool'], ['judge', 8.6, 0.5, 'royal'], ['elder', 9.8, 0.2, 'plum'], ['levi', 11.4, 0.6, 'linen']], { sp: 1.4 }); council.forEach(person => person.face('up')); standBy(10);
  await tell(3, 6, { '母牛犢': () => { highlight(heifer, 3); play('sheep'); }, '流水': 'splash', '打折': () => { bg(tween(2, t => { flash.black = 0.7 * Math.sin(t * Math.PI); })); later(1, () => heifer.a.remove()); play('low'); }, '祭司利未的子孫': () => highlight(council[3], 3), '洗手': () => { council.slice(0, 3).forEach(person => { person.face('bow'); splash(person.p.x + 0.3, -1.2, 10, 0.6); }); play('splash'); } });
  await tell(7, 9, { '我們的手': () => { council.slice(0, 3).forEach(person => person.face('pray')); play('harp'); }, '求你赦免': () => { bg(presence(10, -2.6, 0.5, 9).to(1.2, 2)); play('light'); }, '必得赦免': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0 }, 5)); play('rise'); } }, { endHold: 2.6 }); await close(); return [night, lamp, towns];
}

async function theCaptiveWoman() {
  const house = room({ hemiI: 0.6, keyI: 0.5, hemi: '#b8b8d8' }, { door: 16, x1: 26, warmK: 22, lampsAt: [5] }); setMood('grief'); const woman = people([['widow', 9, -1.4, 'ash']], { sp: 1.4 })[0], keeper = people([['father', 13.4, -1.8, 'ochre']], { sp: 1.6 })[0]; woman.face('sit'); keeper.face('side', true); await arrive(10, '走進安靜的屋子', { up: [3.2, 2.6] });
  await tell(10, 12, { '仇敵爭戰': 'low', '被擄的人': () => { highlight(woman, 3, '#c8d4ff'); play('low'); }, '領她到你家裡': 'step' }); await tell(13, 13, { '所穿的衣服': () => { woman.wear('linen'); play('chime'); }, '哀哭父母': () => { weep(woman, 6); bg(tally('哀哭', 0, 30, '日', 5)); play('low'); }, '作她的丈夫': () => { woman.face('down'); play('harp'); } });
  await tell(14, 14, { '隨意出去': () => { house.D.set(true); bg(tweenEnv({ hemiI: 0.95 }, 2)); bg(walkTo(woman, 16, -2)).then(() => woman.face('up')); play('light'); }, '不可為錢賣她': () => { glimpse('ingots:silver', 10, P2() ? 5 : 4, { size: 2.2, colour: '#a8b0c0' }); play('thud'); }, '當婢女待她': 'low' }, { endHold: 2.4 }); await close();
}

async function theFirstbornsRight() {
  const flock = pastureLand({ ...SKY.harvest }, { sheep: 6, centre: 15 }), father = people([['elder', 9.8, -1.2, 'royal']], { sp: 1.4 })[0], sons = people([['youth', 7, -0.6, 'dim'], ['youth', 12.6, -0.6, 'sky', 0.86]], { sp: 1.6 }), wives = people([['widow', 5.6, -1.4, 'ash'], ['wife', 14.2, -1.4, 'rose']]); await arrive(10, '走到分產業的那一家');
  await tell(15, 17, { '一為所愛': () => { highlight(wives[1], 2.6); play('chime'); }, '一為所惡': () => { highlight(wives[0], 2.6, '#c8d4ff'); play('low'); }, '長子是所惡之妻生的': () => highlight(sons[0], 3), '分給兒子': () => { play('sheep'); father.face('side'); }, '不可將所愛之妻': () => { father.face('down'); play('thud'); }, '為長子': 'harp', '多加一分': () => { spreadOut([['sack:1', 6, 0.2, 0.7], ['basketwide', 7, 0.4, 0.7], ['sack:1', 12.6, 0.3, 0.7]]); father.face('side', true); play('pop'); }, '本當歸他': () => { bg(walkTo(sons[0], 8.6, -1)); highlight(sons[0], 4); play('light'); } }, { endHold: 2.4 }); await close(); return flock;
}

async function atTheEldersGate() {
  const gate = cityGate({ ...SKY.ember, place: 'ephrath' }, { centre: 10, elders: 3 }), parents = people([['father', 6, -0.8, 'ochre'], ['mother', 4.8, -1.1, 'teal']], { sp: 1.4 }), son = people([['youth', 7.2, -0.6, 'plum']], { sp: 1.4 })[0]; inHands(son, 'wineskin', { scale: 0.7 }); son.face('side', true); parents.forEach(person => person.face('side')); await arrive(10, '走到傍晚的城門口');
  await tell(18, 20, { '不聽從父母': () => { son.face('up'); play('low'); }, '帶到本地的城門': () => { bg(walkTo(son, 9.4, -0.8)); parents.forEach((person, index) => bg(walkTo(person, 8 - index * 1.1, person.p.z))); play('step'); }, '頑梗悖逆': 'low', '貪食好酒': () => son.face('glum') }); parents.forEach(person => weep(person, 9)); await tell(21, 21, { '眾人': () => { bg(tweenEnv({ ...SKY.deepnight, stars: 0.4 }, 3)); gate.city.lit(1.6); parents.forEach(person => person.face('glum')); play('low'); }, '那惡': () => bg(vanish(son, 3)), '聽見害怕': () => { parents.forEach(person => person.face('bow')); play('wind'); } }, { endHold: 2.6 }); await close();
}

async function beforeSunset() {
  field({ ...SKY.dusk, place: 'ephrath' }, { x0: -34, w: 100, hill: 1.4, n: 180, fl: 0, cr: 0, sun: [0.1, 0.1] }); setMood('grief'); new Actor('tree:olive:2', 12.6, -4.4, { scale: 1.1 }); const mourners = people([['man', 7, -1, 'ash'], ['elder', 8.2, -1.3, 'wool']], { sp: 1.4 }), stoneAt = new Actor('headstone', 9.8, -1.6, { scale: 1.1, birth: 0.001 }); mourners.forEach(person => person.face('glum')); await arrive(10, '趕在日落以前走到那裡');
  await tell(22, 23, { '掛在木頭上': () => { bg(tweenEnv({ hemiI: 0.8, keyI: 1.16 }, 2)); play('low'); }, '過夜': () => { bg(tweenEnv({ ...SKY.night, stars: 0.9, keyI: 1.02, hemiI: 0.84 }, 5)); play('wind'); }, '當日將他葬埋': () => { bg(stoneAt.birth(1.6)); mourners.forEach((person, index) => bg(walkTo(person, 8.4 + index * 2.6, -0.8, index === 1))); play('thud'); }, '玷污了': 'low', '受咒詛的': () => { mourners.forEach(person => person.face('bow')); const lamp = lampV(11.6, -1.7); bg(lamp.to(1, 1)); play('harp'); } }, { endHold: 3 }); await close(2);
}

export const SCENES = [handsWashedClean, theCaptiveWoman, theFirstbornsRight, atTheEldersGate, beforeSunset];
