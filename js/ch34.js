// 申命記第三十四章：四幕。山頂 → 僕人摩西 → 約書亞 → 再沒有興起
import { Actor, P2, bg, clamp, enter, field, figure, flash, later, look, me, people, petals, play, presence, rig, setMood, tally, toMarker, tween, tweenEnv, vanish, wait, wind } from './kit.js';
import { faceEveryone, israelites, nameTag, procession, showName, weep } from './troupe.js';
import { giveStaff, pillar } from './signs.js';
import { SKY } from './skies.js';
import { LANE, arrive, changeScene, close, setOut, standBy, tell } from './narrate.js';
import { picture, pictureHeight, pictureRow } from './visions.js';
import { assembly } from './moab.js';
import { covenantArk } from './horeb.js';
import { PLACES_ON_MAP, mapOfCanaan } from './landmap.js';
import { sanctuary } from './sanctuary.js';
import { pisgah } from './heights.js';
import { highlight, sparkle } from './deeds.js';
import { throneHall } from './egypt.js';
import { seaBed } from './redsea.js';



const summitAt = sky => { const view = pisgah({ ...SKY.gold, ...sky }, {}), moses = giveStaff(people([['moses', 9.6, -1.4, 'fine']], { sp: 1.2 })[0]); moses.face('up'); return { ...view, moses }; };

async function onTheSummit() {
  // 天剛亮，一百二十歲的人自己往上走
  field({ ...SKY.dawn, place: 'moabhills', stars: 0.4 }, { x0: -34, w: 110, hill: 0.6, n: 260, fl: 0.03, cr: 0, sun: [0.14, 0.08], h: x => 0.75 + clamp(Math.floor((x - 5) * 0.72) * 0.25, 0, 5) }); setMood('sky'); [[2, -4.4, 'veg:red:1', 1], [12, -4, 'veg:spire:2', 0.9], [21, -4.6, 'veg:red:3', 1.1]].forEach(([x, z, art, scale]) => new Actor(art, x, z, { scale })); const climber = giveStaff(people([['moses', 4.4, -0.6, 'fine']], { sp: 2.4 })[0]); await setOut(0); climber.ai = () => { const ahead = Math.min(33, me.p.x + 3.2); if (ahead - climber.p.x > 0.5) climber.to = { x: ahead, z: -0.6 }; climber.rest = ['side', false]; }; await toMarker(29, LANE, '跟著摩西往山上走'); await close(1);
  const summit = await changeScene(() => summitAt({ ...SKY.morning }), { dark: 0.1 }); standBy(9, { lane: 1.6, reach: [6.2, 10, 8.6] }); setMood('sky'); const lights = [[2, -20], [16, -22]].map(([x, z]) => presence(x, z, 0.5, 0));
  await tell(1, 1, { '登尼波山': () => { summit.moses.face('up'); play('wind'); }, '毘斯迦山頂': () => { wind(30); play('light'); }, '基列全地': () => { bg(lights[0].to(1.6, 1.6)); play('rise'); }, '直到但': () => { bg(lights[1].to(1.6, 1.6)); play('chime'); } }, { hold: 1, endHold: 1.6 }); await close(1);
  // 全地都指給他看
  const { naphtali, ephraim, judah, westsea, beersheba, jericho, zoar } = PLACES_ON_MAP, map = await changeScene(() => mapOfCanaan([[35.4, 32.7], [35.4, 32.6]], { sky: SKY.morning, travellers: 0, names: {}, reach: P2() ? 8.6 : 13 }), { dark: 0.1 }); const see = (text, spot, colour, seconds = 2.4) => () => { bg(map.lookAt(spot[0] + 0.05, spot[1] - 0.12, seconds)); map.shine([spot], colour); map.name(text, ...spot, 1.9); play('chime'); };
  await tell(2, 3, { '拿弗他利全地': see('拿弗他利', naphtali, '#a8e0ff'), '以法蓮': see('以法蓮、瑪拿西', ephraim, '#a8e8b0'), '猶大全地': see('猶大', judah, '#ffe08c'), '西海': see('西海', [westsea[0], westsea[1] - 0.3], '#a8d0ff'), '南地': see('南地', beersheba, '#ffc890'), '耶利哥的平原': see('耶利哥', jericho, '#c8f0a0'), '瑣珥': see('瑣珥', zoar, '#ffd0c0'), '指給他看': () => { bg(map.lookAt(35.3, 31.9, 3)); bg(map.zoom(P2() ? 12 : 17, 3)); play('rise'); } }, { endHold: 2.8 }); await close(1);
  const again = await changeScene(() => summitAt({ ...SKY.gold }), { dark: 0.1 }); standBy(9, { lane: 1.6, reach: [6.2, 10, 8.6] }); await tell(4, 4, { '亞伯拉罕': () => { const fathers = pictureRow(['human:abraham:down:wool', 'human:isaac:down:ochre', 'human:israel:down:wool'], 9.4, pictureHeight() + 3.4, { size: 2.6 }); fathers.show(1); later(7, () => fathers.hide()); play('harp'); }, '賜給你的後裔': 'star', '眼睛看見了': () => { again.moses.face('pray'); bg(presence(9.6, -2, 0.5, 9).to(1.4, 2)); play('light'); }, '不得過到那裡': () => { again.moses.face('up'); play('low'); } }, { hold: 1, endHold: 3.6 }); await close(1.6);
}

async function theServantMoses() {
  const summit = summitAt({ ...SKY.dusk }), light = presence(9.6, -2.2, 0.6, 9); setMood('rest'); await arrive(9, '走到山頂，陪他坐一會兒', { lane: 1.6, reach: [6.2, 10, 8.6] }); bg(light.to(0.8, 2));
  await tell(5, 5, { '的僕人摩西': () => { summit.moses.face('down'); highlight(summit.moses, 4); play('harp'); }, '死在摩押地': () => { summit.moses.face('sit'); bg(light.to(2.4, 4)); bg(tweenEnv({ ...SKY.night, stars: 1.6, keyI: 1.02, deep: '#1c3458', shallow: '#54709c' }, 6)); play('light'); } }, { hold: 1.4, endHold: 2.4 }); summit.moses.staff?.drop?.(); bg(vanish(summit.moses, 4)); play('breath'); await wait(5); bg(light.to(0, 3)); await close(2);
  // 谷中只有草和風，沒有記號
  await changeScene(() => { field({ ...SKY.mist, place: 'gilead', stars: 0 }, { x0: -34, w: 110, hill: 2, n: 1200, fl: 0.4, cr: 0, sun: null }); setMood('still'); }, { dark: 0.4 }); standBy(10, { up: [4, 3.2] }); wind(20); await tell(6, 6, { '埋葬在摩押地': () => { petals(30, 10, 16, ['#ffffff', '#fff0d8', '#e8f0ff']); play('harp'); }, '谷中': 'wind', '沒有人知道': () => { wind(40); play('wind'); }, '墳墓': 'low' }, { hold: 1.4, endHold: 3 }); await tell(7, 7, { '一百二十歲': () => { bg(tally('', 80, 120, '歲', 3)); play('chime'); }, '眼目沒有昏花': () => { bg(tweenEnv({ ...SKY.morning, stars: 0 }, 5)); play('light'); }, '沒有衰敗': 'harp' }, { hold: 1, endHold: 2.4 }); await close(1);
  // 三十日
  const camp = await changeScene(() => assembly({ ...SKY.storm }, { count: P2() ? 16 : 24, offset: 1, tents: true, leaders: true, fires: true, mood: 'grief' }), { dark: 0.1 }); camp.voice.on = false; camp.moses.a.mesh.visible = false; camp.moses.staff && (camp.moses.staff.mesh.visible = false); camp.crowd.respond('glum', 60); standBy(10); await tell(8, 8, { '哀哭了三十日': () => { bg(tally('哀哭', 0, 30, '日', 8)); [camp.joshua, camp.eleazar].forEach(person => person && weep(person, 8)); bg(tweenEnv({ ...SKY.night, stars: 1 }, 2.6).then(() => tweenEnv({ ...SKY.storm }, 2.6)).then(() => tweenEnv({ ...SKY.dusk }, 2.6))); play('low'); }, '日子就滿了': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0 }, 4)); camp.crowd.respond('up', 8); play('harp'); } }, { hold: 1.2, endHold: 3.4 }); await close(2);
}

async function joshuaSonOfNun() {
  // 只有一節：手曾經按在他頭上
  field({ ...SKY.dawn, stars: 0, place: 'jordanbank' }, { x0: -34, w: 110, hill: 0.7, n: 620, fl: 0.2, cr: 0, sun: [0.12, 0.1] }); setMood('light'); const joshua = people([['joshua', 10, -1.6, 'moss']], { sp: 1.4 })[0], left = israelites(P2() ? 4 : 7, P2() ? 5.4 : 3, { spacing: 0.96, z: -0.7 }), right = israelites(P2() ? 4 : 7, 11.6, { spacing: 0.96, z: -0.7, offset: 5 }); [...left, ...right].forEach(person => person.face('up')); await arrive(10, '走到約書亞那裡'); const light = presence(10, -2.4, 0.55, 10), elder = figure('human:moses:side:fine', 8.7, 0.75, -1.8, { k: 1.06, color: '#ffe8b8' });
  await tell(9, 9, { '嫩的兒子': () => { joshua.face('down'); highlight(joshua, 4); play('chime'); }, '按手在他頭上': () => { joshua.face('bow'); bg(elder.form(1.8)); showName(nameTag({ p: elder.shape.p }, '摩西', 2.5), 2.6); play('harp'); }, '智慧的靈充滿': () => { bg(light.to(2.4, 2)); later(1.4, () => { bg(elder.fade(2.4)); joshua.face('up'); }); sparkle(10, 2, -1.4, '#ffe2a0', 50); play('light'); play('rise'); }, '便聽從他': () => { joshua.face('down'); faceEveryone([...left, ...right], 'pray'); play('step'); }, '吩咐摩西的行了': 'harp' }, { hold: 1, endHold: 3.6 }); await close(2);
}

async function noneLikeHim() {
  // 會幕門口，面對面
  const place = sanctuary({ ...SKY.night, place: 'horeb', stars: 1.4 }, { centre: 11, fireOn: false, priests: 0, mood: 'sky' }), moses = people([['mosesmid', 9.4, -1.2, 'dim']], { sp: 1.2 })[0], cloud = pillar(12.4, -3.4, { width: 3.2, height: 16, y: 0.6, heat: 0.3 }); moses.face('side'); bg(cloud.to(0.9, 2)); await arrive(10, '記得那些夜晚：走到會幕門口');
  await tell(10, 10, { '沒有興起先知': 'harp', '像摩西的': () => { highlight(moses, 5); play('light'); }, '面對面所認識': () => { moses.face('up'); bg(cloud.to(1.2, 2)); bg(place.glory.to(2.4, 2.4)); play('heart'); play('rise'); } }, { hold: 1.2, endHold: 3 }); await close(1);
  // 法老面前
  await changeScene(() => throneHall({}, {}), { dark: 0.1 }); const pleader = giveStaff(people([['mosesmid', 7, -0.8, 'dim']], { sp: 1.6 })[0]), brother = people([['aaron', 5.8, -1, 'linen']], { sp: 1.6 })[0]; pleader.face('side'); brother.face('side'); standBy(9, { up: [3.4, 2.8] }); await tell(11, 11, { '打發他': 'step', '法老和他': () => { play('clang'); }, '神蹟奇事': () => { bg(tween(0.8, t => { flash.white = 0.3 * (1 - t); })); play('thunder'); bg(tween(0.8, t => { rig.shake = 0.12 * (1 - t); })); pleader.face('pray'); } }, { endHold: 2 }); await close(1);
  // 海中間的路
  await changeScene(() => { const bed = seaBed({ ...SKY.night, place: 'redsea', stars: 1 }); setMood('sea'); const column = pillar(2, -2.8, { heat: 1, width: 2.6, height: 15 }); bg(column.to(1, 1)); bed.warm(2, 1.2); return bed; }, { dark: 0.1 }); procession(P2() ? 9 : 15, { speed: 1.6, animals: ['donkey', 'sheep', 'goat'], z: -0.8 }); standBy(10, { lane: 1.4 }); await tell(12, 12, { '眾人眼前': 'step', '大能的手': () => { const palm = picture('hand', 10, pictureHeight() + 1.4, { size: 4.6 }); bg(palm.form(1.6)); play('bigsplash'); play('rise'); }, '大而可畏': 'thunder' }, { hold: 1.2, endHold: 3 }); await close(1.6);
  // 天亮了。河的那一邊就是那地
  await changeScene(() => { field({ ...SKY.glory, place: 'jordanbank', stars: 0, deep: '#2c6890', shallow: '#a8d0d0' }, { x0: -40, w: 130, hill: 0.8, n: 700, fl: 0.24, cr: 0, sun: [0.12, 0.1], water: true, h: (x, z) => z < -2.6 && z > -8 ? -1 : 0.75 }); setMood('light'); }, { dark: 0.4 }); const leader = people([['joshua', 12, -1.2, 'moss']], { sp: 1.6 })[0], nation = israelites(P2() ? 8 : 14, 5.6, { spacing: P2() ? 0.9 : 0.86, z: -0.9 }), ark = covenantArk(15.4, -1.4, { scale: 0.7 }); [leader, ...nation].forEach(person => person.face('up')); enter(0, LANE, -4, 22, 3.6); await toMarker(9.4, LANE, '走到河邊，和他們站在一起'); look(10.4, [6.4, 10.4, 8.6], { up: [4.2, 3.4], turn: 'up' }); play('harp'); petals(40, 10, 16); bg(presence(12, -8, 0.6, 0).to(1.6, 4)); await wait(7); await close(3, '#fff4d8'); return ark;
}

export const SCENES = [onTheSummit, theServantMoses, joshuaSonOfNun, noneLikeHim];
