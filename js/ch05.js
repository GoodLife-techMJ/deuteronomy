// 申命記第五章：五幕。立約 → 第一到四誡 → 第五到十誡 → 大聲曉諭 → 這樣的心
import { Actor, P2, age, bg, carry, field, flash, later, people, petals, play, presence, setMood, tally, tween, tweenEnv } from './kit.js';
import { faceEveryone, israelites, tremble, walkTo } from './troupe.js';
import { giveStaff, pillar } from './signs.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, each, standBy, tell } from './narrate.js';
import { glimpse, picture, skyPictures } from './visions.js';
import { assembly, tentsBehind } from './moab.js';
import { burningMountain, greatTablets } from './horeb.js';
import { sparkle } from './deeds.js';

const STONES = { up: [5.6, 4.5], reach: [6.6, 11, 10.4] };
async function faceToFace() {
  const camp = assembly({ ...SKY.dusk }, { fires: true, count: P2() ? 14 : 20, offset: 2 }), sky = skyPictures(10, { except: ['律例典章'] }); await arrive(10, '走到摩西召來的人當中');
  await tell(1, 3, { '以色列人哪': () => { camp.name(); camp.crowd.respond('up', 4); play('harp'); }, '與我們立約': 'light', '列祖': 'low', '今日在這裡': () => { play('chime'); camp.crowd.respond('pray', 4); bg(camp.glory.to(1.2, 1.4)); } }); sky.on = false; await close(1);
  const fire = await changeScene(() => burningMountain({}, { centre: 11, blaze: 1 }), { dark: 0.1 }), moses = people([['mosesmid', 12.6, -2.6, 'dim']], { sp: 1.6 })[0]; moses.face('up'); standBy(11, STONES); await tell(4, 5, { '從火中': () => { play('rumble'); play('light'); bg(fire.burn(1.3, 1)); }, '面對面': () => moses.face('pray'), '站在耶和華和你們中間': () => { bg(walkTo(moses, 11, -2.2)).then(() => moses.face('down')); play('step'); }, '懼怕那火': () => { tremble(fire.people); play('low'); } }); await close(0.8);
}
// 十條誡的石版在燒著的山前面，一條一條亮起來
function tabletsBefore(written = 0) { const fire = burningMountain({}, { centre: 11, blaze: 0.8, crowd: P2() ? 7 : 12, lamp: 16 }), stones = greatTablets(11, { height: P2() ? 5 : 3.2 }); stones.stone.u.uBirth.value = 1; for (let order = 1; order <= written; order++) bg(stones.write(order)); return { fire, stones }; }
const inscribe = (stones, order) => () => { bg(stones.write(order)); play('light'); play('thud'); };

async function firstFour() {
  const { fire, stones } = tabletsBefore(), below = P2() ? 3.05 : 2.5; await arrive(11, '走到山前', STONES); const show = (art, x, options) => { const shape = picture(art, x, below, { size: 1.6, depth: -2.4, ...options }); bg(shape.form(0.8)); return shape; };
  await tell(6, 10, { '6': () => { play('rumble'); play('light'); bg(fire.burn(1.2, 1)); }, '為奴之家': () => { const chain = show('fetters', 11); later(2.6, () => { play('clang'); bg(chain.fade(0.8)); }); }, '不可有別的神': inscribe(stones, 1), '雕刻偶像': inscribe(stones, 2), '8:甚麼形像': () => { show('idol!', 8.4); show('goldcalf!', 13.6); }, '跪拜那些像': 'low', '忌邪的': () => bg(fire.lightning()), '發慈愛': () => { play('harp'); glimpse('heart', 11, below, { size: 1.6, depth: -2.4, seconds: 4 }); }, '千代': 'rise' });
  await tell(11, 15, { '不可妄稱': inscribe(stones, 3), '守安息日': inscribe(stones, 4), '六日要勞碌': () => { play('step'); faceEveryone(fire.people, 'side'); bg(tally('', 1, 6, '日', 2.4)); }, '第七日': () => { bg(tally('', 6, 7, '日', 0.4)); play('chime'); faceEveryone(fire.people, 'sit'); bg(tweenEnv({ mid: '#54304c', bot: '#c47c5c' }, 3)); }, '兒女、僕婢': () => age(), '牛、驢': 'sheep', '一樣安息': 'harp', '作過奴僕': 'low', '大能的手': () => { const hand = show('hand', 11, { size: 2.4 }); later(3.4, () => bg(hand.fade(1))); play('light'); } }); await close();
}

async function lastSix() {
  const { fire, stones } = tabletsBefore(4), below = P2() ? 3.05 : 2.5, couple = people([['elder', 13.6, -0.2, 'wool'], ['crone', 14.7, -0.4, 'plum'], ['youth', 10.4, 0.2, 'moss']], { sp: 1.4 }); couple.forEach(person => person.face('down')); await arrive(11, '再走近一點', STONES); const show = (art, x, seconds = 3) => { const shape = picture(art, x, below, { size: 1.7, depth: -2.4 }); bg(shape.form(0.7)); later(seconds, () => bg(shape.fade(0.8))); };
  await tell(16, 21, { '孝敬父母': () => { inscribe(stones, 5)(); bg(walkTo(couple[2], 12.4, 0, false)); }, '得以長久': () => { play('harp'); couple[2].face('bow'); }, '不可殺人': () => { inscribe(stones, 6)(); show('swordblade', 11); }, '不可姦淫': () => { inscribe(stones, 7)(); show('lamp', 11); }, '不可偷盜': () => { inscribe(stones, 8)(); show('pouch', 11); }, '不可作假見證': () => { inscribe(stones, 9)(); show('scales:tilt', 11); }, '不可貪戀': () => { inscribe(stones, 10)(); }, '房屋': () => show('house:3', 9, 4), '田地': () => show('sheaf', 11, 4), '牛、驢': () => show('beast:ox', 13, 4) }, { hold: 1.6, endHold: 2.4 }); bg(fire.quake(0.12, 2)); await close();
}

async function outOfTheFire() {
  const fire = burningMountain({}, { centre: 11, blaze: 1.2, crowd: P2() ? 8 : 12 }), moses = people([['mosesmid', 12.4, -2.4, 'dim']], { sp: 1.8 })[0], stones = carry('tablets', moses, 0.1, 0.62, { scale: 0.56, sink: 0, birth: 0.001 }); moses.face('up'); await arrive(11, '走到離火最近的地方', { reach: [6.4, 10.6, 9.4], up: [4.6, 3.8] });
  await tell(22, 24, { '大聲曉諭': () => { play('thunder'); bg(fire.lightning()); bg(fire.quake(0.24, 2.4)); }, '兩塊石版': () => { bg(stones.birth(1)); play('light'); }, '交給我了': () => moses.face('down'), '黑暗中': 'rumble', '就近我': () => { fire.people.slice(0, 4).forEach((person, index) => bg(walkTo(person, 9.4 - index * 0.9, -1.2))); play('step'); }, '他的榮光': () => { play('light'); bg(tween(2, t => { flash.white = 0.2 * Math.sin(t * Math.PI); })); } });
  await tell(25, 27, { '燒滅我們': () => { tremble(fire.people, 0.1); play('fire'); }, '必死亡': 'low', '永生': 'rumble', '求你近前去': () => { faceEveryone(fire.people, 'pray'); play('harp'); }, '聽從遵行': () => { bg(walkTo(moses, 13.6, -4.4)).then(() => moses.face('up')); play('chime'); } }); await close();
}

async function suchAHeart() {
  const tents = field({ ...SKY.dawn, place: 'horeb' }, { x0: -34, w: 110, hill: 1.4, n: 110, fl: 0, cr: 0, sun: [0.2, 0.12] }); setMood('light'); tentsBehind(14, { count: 6, spread: 5 }); const mountain = new Actor('mountain:horeb', 4, -18, { scale: 1, shadow: false }), ember = pillar(4, -17.6, { width: 2.6, height: 7, y: mountain.h * 0.88, heat: 1 }); bg(ember.to(0.7, 1)); const crowd = israelites(P2() ? 7 : 11, 4, { spacing: 1.1, z: -0.6, speed: 1.8 }), moses = giveStaff(people([['mosesmid', 8.6, -2.2, 'dim']], { sp: 1.4 })[0]); faceEveryone(crowd, 'side'); const light = presence(10, -3, 0.5, 9);
  await arrive(10, '走到營裡'); await tell(28, 29, { '都聽見了': () => { play('light'); bg(light.to(0.8, 2)); faceEveryone(crowd, 'up'); }, '存這樣的心': () => { const hearts = crowd.slice(0, 7).map(person => picture('heart', person.p.x, person.p.y + 2.3, { size: 0.9, depth: person.p.z })); each(hearts, 0.2, heart => bg(heart.form(0.8))); play('heart'); later(6, () => hearts.forEach(heart => bg(heart.fade(1)))); }, '永遠得福': () => { play('rise'); bg(light.to(1.6, 1.6)); petals(20, 10, 14); } });
  await tell(30, 33, { '回帳棚去': () => { crowd.forEach((person, index) => later(index * 0.15, () => bg(walkTo(person, 11 + index * 1.4, -3.4 - (index % 3) * 0.8)))); play('step'); }, '站在我這裡': () => { moses.face('up'); bg(light.to(1, 1)); }, '律例、典章': 'chime', '不可偏離左右': () => { for (let i = 0; i < 9; i++) later(i * 0.18, () => sparkle(8 + i * 1.6, 0.9, 1.2, '#ffe2a0', 6)); play('harp'); }, '得以長久': () => { bg(tweenEnv({ ...SKY.morning }, 4)); play('rise'); } }, { endHold: 2.2 }); await close(); return tents;
}

export const SCENES = [faceToFace, firstFour, lastSix, outOfTheFire, suchAHeart];
