// 申命記第十章：五幕。再鑿兩塊 → 起行 → 向你所要的 → 憐愛寄居的 → 七十人
import { Actor, Glows, P2, age, bg, carry, field, flash, fly, later, look, me, people, petals, plant, play, presence, setMood, stars, tally, tween, tweenEnv } from './kit.js';
import { faceEveryone, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, pictureHeight, skyPictures } from './visions.js';
import { assembly } from './moab.js';
import { march } from './journey.js';
import { covenantArk } from './horeb.js';
import { inHands } from './land.js';
import { cityGate } from './town.js';
import { approach, buildFrom, highlight, hold, sparkle } from './deeds.js';

async function twoMoreTablets() {
  field({ ...SKY.dawn, place: 'horeb' }, { x0: -34, w: 100, hill: 1.6, n: 80, fl: 0, cr: 0, sun: [-0.12, 0.08] }); setMood('sky'); new Actor('mountain:horeb', 16, -18, { scale: 1.05, shadow: false }); const moses = people([['mosesmid', 10, -1.2, 'dim']], { sp: 1.6 })[0], block = new Actor('tablets:blank', 11.8, -1.6, { scale: 1.1, birth: 0.001 }); moses.face('side'); await arrive(10, '走到鑿石頭的摩西旁邊'); let chips = [[6.6, 1.2], [12.8, 1.8], [8.6, 3]].map(([x, z]) => new Actor('bough', x, z, { scale: 0.7 }));
  await tell(1, 2, { '鑿出兩塊石版': () => { bg(block.birth(1.6)); for (let i = 0; i < 5; i++) later(i * 0.4, () => { play('clang'); sparkle(11.8, 1.6, -1.2, '#d8dce4', 6); }); }, '做一木櫃': () => highlight(moses, 2), '摔碎的': () => { glimpse('tabletsbroken', 10, pictureHeight(), { size: 3, colour: '#c0c8d8' }); play('crack'); }, '放在櫃中': 'chime' });
  const chest = new Actor('woodchest', 7.6, -1.6, { scale: 1, birth: 0.001 }); await buildFrom(chips, '搬皂莢木來做櫃子', () => [7.6, 0.9, -1.3], { after: index => { if (index === 2) { bg(chest.birth(0.8)); chips.forEach(chip => chip.remove()); chips = []; } } }); look(10, [6.1, 10, 8.2], { turn: 'side' });
  await tell(3, 5, { '上山去了': () => { block.remove(); moses.stones = carry('tablets:blank', moses, 0.1, 0.62, { scale: 0.56, sink: 0 }); bg(walkTo(moses, 14.6, -3.4)); play('step'); }, '從火中': () => { play('rumble'); bg(tween(1.6, t => { flash.white = 0.16 * Math.sin(t * Math.PI); })); }, '寫在這版上': () => { moses.stones.setArt('tablets'); play('light'); sparkle(moses.p.x, 2, -3.2); }, '轉身下山': () => { bg(walkTo(moses, 8.8, -1.4, true)); play('step'); }, '放在我所做的櫃中': () => { moses.stones.off(); bg(fly(moses.stones, () => [7.6, 1.1, -1.5], 0.9, 1.2).then(() => { moses.stones.remove(); play('thud'); sparkle(7.6, 1.6, -1.2); })); }, '現今還在': 'harp' }, { endHold: 2.4 }); await close();
}

async function carryingTheArk() {
  const walk = march({ ...SKY.gold, place: 'arabia' }, { count: 10, speed: 1.2 }); await setOut(0); await walkAndListen([[13, '跟著隊伍起行', 6, 7, { '起行，': 'step', '亞倫死在那裡': () => { bg(tweenEnv({ ...SKY.dusk }, 3)); play('low'); walk.crowd.slice(0, 5).forEach(person => person.face('glum')); }, '以利亞撒': 'chime', '有溪水之地': () => { play('splash'); bg(tweenEnv({ ...SKY.gold }, 3)); } }]]); walk.halt('down'); const x = me.p.x + 5, levites = people([['levi', x - 1.6, 0.3, 'linen'], ['levi', x + 1.6, 0.3, 'linen'], ['priest', x - 1.6, -0.5, 'linen'], ['priest', x + 1.6, -0.5, 'linen']], { sp: 1.2 }), chest = covenantArk(x, 0.1, { bearers: true, people: levites }); levites.forEach(person => person.face('side')); look(x, [6.1, 10, 8.2], { turn: 'side' });
  await tell(8, 9, { '利未支派': () => { play('light'); bg(chest.light.to(1.2, 1.6)); }, '抬耶和華的約櫃': () => { levites.forEach(person => bg(walkTo(person, person.p.x + 1.6))); play('step'); }, '侍立在': () => levites.forEach(person => person.face('down')), '奉他的名祝福': () => { play('harp'); petals(18, x, 12); }, '是他的產業': 'rise' }); await close(1);
  const night = await changeScene(() => { field({ ...SKY.night, place: 'horeb' }, { x0: -34, w: 100, hill: 1.6, n: 50, fl: 0, cr: 0 }); setMood('night'); new Actor('mountain:horeb', 15, -17, { scale: 1, shadow: false }); return presence(10, -2, 0.5, 9); }, { dark: 0.1 }), moses = people([['mosesmid', 10, -1, 'dim']], { sp: 1.6 })[0]; moses.face('bow'); standBy(10); await tell(10, 11, { '四十晝夜': () => bg(tally('在山上', 0, 40, '晝夜', 3)), '應允我': () => { age(); bg(night.to(1.4, 2)); play('harp'); moses.face('up'); }, '引導這百姓': () => { play('rise'); bg(walkTo(moses, 14)); bg(tweenEnv({ ...SKY.dawn, stars: 0.2 }, 5)); } }, { endHold: 2 }); await close();
}

async function whatHeAsks() {
  const camp = assembly({ ...SKY.noon }, { offset: 7, count: P2() ? 14 : 22 }), sky = skyPictures(10, { except: ['律例典章', '子孫'] }); await arrive(10, '走到聽的人當中');
  await tell(12, 13, { '所要的是甚麼呢': () => { camp.crowd.respond('up', 4); play('chime'); }, '敬畏耶和華': () => { camp.crowd.respond('bow', 3); play('low'); }, '愛他': 'harp', '盡心盡性事奉他': () => { play('heart'); bg(camp.glory.to(1, 1.4)); }, '叫你得福': () => { play('rise'); petals(20, 10, 14); } });
  await tell(14, 16, { '天和天上的天': () => { sky.on = false; bg(tweenEnv({ ...SKY.night, stars: 1.6 }, 3)); play('light'); }, '地和地上': () => { bg(tweenEnv({ ...SKY.morning, stars: 0 }, 3)); play('rise'); }, '喜悅你的列祖': 'harp', '揀選他們': () => camp.crowd.slice(0, 6).forEach(person => highlight(person, 3)), '心裡的污穢': () => { glimpse('heart', 10, pictureHeight(), { size: 2.8, seconds: 4 }); play('heart'); }, '硬著頸項': () => camp.crowd.respond('glum', 3) }, { endHold: 2 }); await close();
}

async function loveTheSojourner() {
  const gate = cityGate({ ...SKY.dusk, place: 'hebron' }, { centre: 10, elders: 2 }), poor = people([['orphan', 5.6, -0.2, 'dim', 0.72], ['orphangirl', 6.5, 0, 'ash', 0.7], ['widow', 12.4, -0.4, 'plum'], ['stranger', 14.2, -0.2, 'ash']], { sp: 1.6 }); gate.city.lit(1.4); poor.forEach(person => person.face('glum')); await arrive(10, '走到城門口');
  await tell(17, 17, { '萬神之神': () => { play('light'); bg(tweenEnv({ stars: 1 }, 2)); }, '大而可畏': 'rumble', '不以貌取人': () => gate.elders.forEach(person => person.face('down')), '不受賄賂': () => { const purse = new Actor('pouch', 11.6, -1.8, { scale: 0.9 }); later(1, () => bg(fly(purse, () => [18, 0.8, -1], 0.8, 1.2).then(() => purse.remove()))); play('clang'); } });
  const cloak = hold('mantle:folded', { dx: 0.3, dy: 0.7, scale: 0.6 }); await approach(poor[3], '把外衣拿給寄居的人'); cloak.off(); bg(fly(cloak, () => [poor[3].p.x, poor[3].p.y + 1.1, poor[3].p.z + 0.1], 0.7, 0.9).then(() => { cloak.remove(); poor[3].wear('sun'); poor[3].face('down'); })); play('chime'); look(10, [6.1, 10, 8.2], { turn: 'side' });
  await tell(18, 19, { '孤兒寡婦伸冤': () => { poor.slice(0, 3).forEach(person => { highlight(person, 3); person.face('up'); }); play('harp'); }, '賜給他衣食': () => { poor.slice(0, 3).forEach((person, index) => later(index * 0.4, () => { inHands(person, 'bread', { scale: 0.7 }); play('pop'); })); }, '也作過寄居的': () => { glimpse('pyramid', 10, pictureHeight(), { size: 3.4, colour: '#ffd8a0' }); play('low'); } }, { endHold: 2.6 }); await close();
}

async function seventyPeople() {
  field({ ...SKY.dusk, place: 'shur' }, { x0: -34, w: 120, hill: 0.8, n: 60, fl: 0, cr: 0, sun: [0.12, 0.08] }); setMood('night'); plant([[-9, -5.4, 'olive'], [22, -5.6, 'palm'], [40, -5.4, 'palm']]); const household = people([['israel', 8.4, -0.8, 'ochre'], ['judah', 9.5, -1.2, 'plum'], ['joseph', 10.6, -0.8, 'linen'], ['levi', 11.6, -1.2, 'sky'], ['benjamin', 12.6, -0.9, 'moss', 0.8], ['woman', 7.4, -1.2, 'rose'], ['girl', 13.6, -0.7, 'sun', 0.7]], { sp: 2.4 }), gw = new Glows(520); await setOut(-2); faceEveryone(household, 'side');
  await walkAndListen([[6, '走到這一家人旁邊', 20, 21, { '專靠他': 'harp', '所讚美的': () => { faceEveryone(household, 'pray'); play('light'); }, '親眼所看見': 'chime' }]]); look(10, [6.4, 10.4, 10], { up: [5.4, 4], turn: 'up' });
  await tell(22, 22, { '七十人': () => { bg(tally('下埃及的', 0, 70, '人', 2.6)); household.forEach((person, index) => bg(walkTo(person, person.p.x + 0.8))); play('step'); }, '現在': () => { age(); bg(tweenEnv({ ...SKY.night, stars: 1.8 }, 3)); play('rise'); faceEveryone(household, 'up'); }, '天上的星': () => { stars(gw, P2() ? 260 : 420, 10, 50, { y: 6, h: 17, t: 4 }); play('star'); play('light'); } }, { endHold: 4 }); await close(2);
}

export const SCENES = [twoMoreTablets, carryingTheArk, whatHeAsks, loveTheSojourner, seventyPeople];
