// 申命記第十七章：四幕。兩三個人的口 → 難斷的案件 → 立王 → 抄錄一本
import { Actor, Beast, P2, bg, field, later, look, people, play, room, setMood, tail, tween, tweenEnv, vanish } from './kit.js';
import { faceEveryone, israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, setOut, tell, walkAndListen } from './narrate.js';
import { glimpse, picture, pictureHeight, pictureRow } from './visions.js';
import { cityGate } from './town.js';
import { sanctuary } from './sanctuary.js';
import { highlight, sparkle } from './deeds.js';


async function twoOrThreeWitnesses() {
  const gate = cityGate({ ...SKY.dusk, place: 'salem' }, { centre: 10, elders: 3 }), lamb = new Beast('goat', 5, 0, { s: 0.9, sp: 0.6 }), witnesses = people([['man', 4, -0.7, 'ochre'], ['woman', 2.8, -1, 'rose'], ['elder', 1.8, -0.6, 'wool']], { sp: 1.8 }), accused = people([['youth', 8.8, -0.8, 'dim']])[0]; accused.face('glum'); await arrive(10, '走到傍晚的城門口');
  await tell(1, 3, { '殘疾': () => { highlight(lamb, 2.4); play('low'); }, '所憎惡': () => bg(lamb.go(-6, 0.4, true)), '違背了他的約': 'low', '日頭': () => { const lights = pictureRow(['sun', 'moon', 'star'], 10, pictureHeight() + 1, { size: 2.2, colour: '#c0c8dc' }); lights.show(); later(5, () => lights.hide()); play('star'); } });
  await tell(4, 7, { '細細地探聽': () => { gate.elders.forEach(person => person.face('down')); play('step'); }, '用石頭': () => { bg(tweenEnv({ ...SKY.deepnight, stars: 0.4 }, 3)); gate.city.lit(1); play('low'); }, '兩三個人的口': () => { witnesses.forEach((person, index) => later(index * 0.5, () => { bg(walkTo(person, 7.4 - index * 1.2, person.p.z)); highlight(person, 4); play('chime'); })); }, '一個人的口': 'thud', '先下手': () => { accused.face('bow'); play('low'); }, '那惡從你們中間除掉': () => { bg(vanish(accused, 2.4)); play('breath'); } }, { endHold: 2.2 }); await close();
}

async function tooHardForYou() {
  const place = sanctuary({ ...SKY.morning }, { centre: 26, priests: 2 }), judge = people([['judge', 25.4, -2.4, 'royal']])[0], pair = people([['man', 1, 0.2, 'clay'], ['youth', 0.2, 0.7, 'sky']], { sp: 3.4 }); tail(pair, 1.4, 0.9); judge.face('down'); await setOut(0); const knot = picture('scales:tilt', 10, pictureHeight(), { size: 2.8 });
  await walkAndListen([[10, '陪這兩個人去找祭司', 8, 8, { '爭訟的事': () => { bg(knot.form(1)); play('low'); }, '難斷的案件': 'low', '你就當起來': () => { bg(knot.fade(1)); play('step'); } }], [21, '走到審判官面前', 9, 9, { '祭司利未人': () => highlight(place.priest, 3), '審判官': () => highlight(judge, 3), '判語指示你': 'light' }]]); pair.forEach((person, index) => { person.stay(); bg(walkTo(person, 22.6 + index * 1.2, -0.4)).then(() => person.face('up')); }); look(25, [6.1, 10, 8.2], { turn: 'side' });
  await tell(10, 13, { '謹守遵行': 'harp', '偏離左右': () => { for (let i = 0; i < 8; i++) later(i * 0.16, () => sparkle(20 + i * 1.4, 0.9, 1, '#ffe2a0', 6)); }, '擅敢不聽從': () => { bg(tweenEnv({ ...SKY.storm }, 3)); play('low'); }, '必治死': 'thunder', '聽見害怕': () => { pair.forEach(person => person.face('bow')); bg(tweenEnv({ ...SKY.gold }, 4)); play('chime'); } }, { endHold: 2 }); await close();
}

async function setAKing() {
  field({ ...SKY.gold, place: 'salem' }, { x0: -34, w: 100, hill: 1, n: 560, fl: 0.18, cr: 0.02, sun: [0.12, 0.2] }); setMood('city'); const seat = new Actor('throne', 11, -3, { scale: 0.96 }), brothers = israelites(P2() ? 7 : 11, 4.8, { spacing: 1.1, z: -0.5, adultsOnly: true }), king = brothers[3]; faceEveryone(brothers, 'side'); await arrive(10, '走到空著的王座前');
  await tell(14, 15, { '立王治理我': () => { faceEveryone(brothers, 'pray'); play('rise'); }, '四圍的國': () => { const kings = pictureRow(['human:foreignking:down:plum', 'human:pharaoh:down:royal', 'human:og:down:ash'], 10, pictureHeight(), { size: 2.4 }); kings.show(); later(4, () => kings.hide()); }, '所揀選的人': () => { highlight(king, 6); play('light'); }, '弟兄中立一人': () => { bg(walkTo(king, 11, -2.1)).then(() => king.face('down')); play('step'); }, '以外的人': 'low' });
  const away = (names, y = pictureHeight()) => { const row = pictureRow(names, 10, y, { size: 2.4 }); row.show(); later(3.6, () => { row.hide(); play('thud'); }); }; await tell(16, 17, { '馬匹': () => { away(['beast:horse', 'chariot', 'beast:horse']); play('step'); }, '回埃及去': () => { later(2, () => glimpse('pyramid', 10, pictureHeight(), { size: 3 })); play('low'); }, '多立妃嬪': 'low', '偏邪': () => { glimpse('heart', 10, pictureHeight(), { size: 2.2, colour: '#a8a0b8' }); play('heart'); }, '多積金銀': () => away(['ingots:gold', 'trove:gold', 'ingots:silver']) }, { endHold: 2.4 }); await close(); return seat;
}

async function hisOwnCopy() {
  const night = room({ hemiI: 0.6, keyI: 0.5, hemi: '#c0b0c8' }, { door: 19, x1: 26, warmK: 34, lampsAt: [6, 13] }); setMood('night'); const king = people([['king', 10, -1.6, 'royal']], { sp: 1.2 })[0], desk = new Actor('woodchest', 10, -0.9, { scale: 0.9 }), book = new Actor('scroll', 10, -0.8, { y: 2, scale: 0.7, sink: 0, birth: 0.001 }), son = people([['youth', 12.8, -1.2, 'plum'], ['boy', 13.9, -0.8, 'sky', 0.7]], { sp: 1.4 }); king.face('down'); son.forEach(person => person.face('side', true)); await arrive(10, '走到燈下寫字的王那裡', { up: [3.2, 2.6] });
  await tell(18, 20, { '登了國位': () => { glimpse('crown', 10, P2() ? 5.6 : 4.4, { size: 2 }); play('chime'); }, '抄錄一本': () => { bg(book.birth(2)); play('light'); for (let i = 0; i < 8; i++) later(i * 0.5, () => sparkle(9 + i * 0.28, 2.6, -0.6, '#ffe9b0', 4)); }, '平生誦讀': () => { king.face('sit'); play('harp'); bg(tween(4, t => { night.lit.k = 1 + 0.3 * Math.sin(t * Math.PI * 2); })); }, '心高氣傲': 'low', '偏左偏右': () => { king.face('side'); later(1, () => king.face('down')); }, '年長日久': () => { son.forEach((person, index) => bg(walkTo(person, 11.4 + index * 1, -1.2, true))); play('rise'); } }, { endHold: 3 }); await close(); return desk;
}

export const SCENES = [twoOrThreeWitnesses, tooHardForYou, setAKing, hisOwnCopy];
