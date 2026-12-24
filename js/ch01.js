// 申命記第一章：七幕。摩押平原 → 起行 → 分擔重任 → 美地的果子 → 帳棚裡的怨言 → 不得見 → 擅自上山
import { Actor, Glows, P2, bg, carry, enter, field, input, later, me, men, people, plant, play, presence, rig, setMood, stars, sunTo, tentroom, tween, tweenEnv, wait } from './kit.js';
import { faceEveryone, israelites, nameTag, showName, tremble, walkEveryone, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, moveOn, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { pictureHeight, pictureRow, skyPictures } from './visions.js';
import { assembly } from './moab.js';
import { march } from './journey.js';
import { PLACES_ON_MAP, mapOfCanaan } from './landmap.js';
import { highlight, reachEach } from './deeds.js';

const KINGS = ['human:sihon:down:plum', 'human:og:down:ash'];

async function plainOfMoab() {
  const camp = assembly({ ...SKY.dawn }, { count: P2() ? 14 : 22 }), sky = skyPictures(10, { except: ['曠野'] }), kings = pictureRow(KINGS, 10, pictureHeight(), { size: 2.2, colour: '#ffd0a0' });
  await arrive(10, '走到聽摩西說話的人當中');
  await tell(1, 5, { '摩西': camp.name, '曠野': 'wind', '以色列眾人': () => camp.crowd.respond('up'), '2': () => { play('step'); bg(sunTo(0.1, 0.24, 6)); }, '第四十年': () => bg(tweenEnv({ ...SKY.morning }, 5)), '都曉諭他們': () => { play('light'); bg(camp.glory.to(0.7, 1.6)); }, '西宏': () => { kings.show(); play('low'); }, '4+': () => kings.hide(), '5': () => { camp.moses.face('down'); camp.crowd.respond('up', 4); }, '講律法說': () => { play('harp'); bg(camp.glory.to(1.3, 1.6)); } });
  sky.on = false; await close();
}

async function longEnough() {
  // 何烈山下拔營，跟著雲柱往前走
  const walk = march({ ...SKY.gold, place: 'horeb' }, { animals: ['donkey', 'ox', 'sheep', 'goat', 'sheep'] }); await setOut(0); play('step');
  await walkAndListen([[13, '跟著雲柱起行', 6, 6, { '何烈山': 'light', '夠了': () => { play('rumble'); walk.crowd.slice(0, 4).forEach(person => person.face('up')); } }]]); await close(1);
  const { horeb, kadesh, hebron, shechem, lebanon } = PLACES_ON_MAP, map = await changeScene(() => mapOfCanaan([horeb, [34.1, 29.6], kadesh, [34.9, 31.3], hebron, shechem, [35.4, 32.9], lebanon], { names: { '何烈山': [33.95, 28.4], '加低斯‧巴尼亞': kadesh } }), { dark: 0.1 }), shine = (points, colour) => () => { play('star'); map.shine(points, colour); };
  bg(map.to(0.52, 12)); await tell(7, 8, { '亞拉巴': shine([[35.45, 32.1], [35.3, 30.8]]), '山地、': shine([[35.15, 31.7], [35.25, 32.3]]), '南地': shine([[34.8, 31.2]], '#ffd080'), '沿海一帶': shine([[34.75, 31.8], [34.95, 32.5]], '#a8e0ff'), '黎巴嫩山': () => { shine([[35.95, 33.9]], '#c8ffb0')(); bg(map.to(0.98, 8)); }, '幼發拉底': 'rise', '擺在你們面前': () => { play('light'); map.following = false; bg(map.lookAt(35.2, 32, 5)); bg(map.zoom(P2() ? 11 : 17, 5)); }, '亞伯拉罕': 'harp', '為業之地': () => { play('rise'); shine([[35.1, 31.4], [35.2, 31.95], [35.3, 32.55], [35.4, 33.05]])(); } }); await close();
}

async function theBurden() {
  const camp = assembly({ ...SKY.night }, { fires: true, leaders: false, count: P2() ? 12 : 18, mood: 'night', standing: true }), light = new Glows(420); camp.voice.on = false; camp.moses.face('glum'); camp.moses.sp = 1.6; const sky = skyPictures(10, { except: ['天上的星', '審判官'] });
  await arrive(10, '走到營火旁邊'); await tell(9, 12, { '重任': () => { camp.moses.face('sit'); play('low'); }, '多起來': () => { camp.moses.face('up'); play('harp'); }, '天上的星': () => { stars(light, P2() ? 150 : 230, 10, 44, { y: 7, h: 15, t: 2.6 }); play('star'); camp.crowd.respond('up', 5); bg(tweenEnv({ stars: 1.6 }, 2)); }, '千倍': () => { stars(light, 150, 10, 46, { y: 6, h: 16, t: 3 }); play('rise'); }, '爭訟': () => { play('low'); tremble(camp.crowd.slice(0, 6)); }, '擔當得起': () => camp.moses.face('glum') });
  // 選出首領：旅人走到誰面前，誰就被立為首領
  const chosen = camp.crowd.filter((person, index) => ['man', 'elder', 'father', 'youth'].includes(person.kind) && index % 2 === 0).slice(0, 4); input.lock = false; let appointed = false;
  bg(tell(13, 14, { '有智慧': 'chime', '首領': () => camp.moses.face('down'), '行了為妙': () => camp.crowd.respond('pray') }).then(() => { appointed = true; }));
  await reachEach(chosen, '選出有智慧、有見識的人', person => { play('light'); person.face('up'); carry('staff', person, 0.42, 0.1, { scale: 0.76, sink: 0, birth: 0.001 }).birth(0.6); highlight(person, 3); }, 1.7);
  while (!appointed) await wait(0.2);
  await tell(15, 18, { '15': () => { chosen.forEach((person, index) => bg(walkTo(person, 7.6 + index * 1.6, -1.6))); }, '千夫長': 'step', '百夫長': 'step', '五十夫長': 'step', '十夫長': 'step', '審判官': () => { chosen.forEach(person => person.face('down')); play('chime'); }, '按公義判斷': () => { bg(pictureRow(['scales:even'], 10, pictureHeight(), { size: 2.6 })[0].form(1)); play('light'); }, '不可看人的外貌': 'low', '屬乎': () => { play('rise'); bg(camp.glory.to(1.4, 1.6)); }, '18': () => camp.crowd.respond('pray', 4) }); sky.on = false; await close();
}

async function fruitOfTheLand() {
  const walk = march({ ...SKY.scorch, place: 'paran' }, { animals: ['donkey', 'sheep', 'goat', 'donkey'] }); await setOut(0);
  await walkAndListen([[14, '走過大而可怕的曠野', 19, 19, { '可怕的曠野': () => { play('wind'); bg(tweenEnv({ ...SKY.dust }, 3)); }, '到了加低斯': () => bg(tweenEnv({ ...SKY.scorch }, 2)) }]]); await close(1);
  // 加低斯：北邊就是亞摩利人的山地
  const scene = await changeScene(() => { field({ ...SKY.morning, place: 'negev' }, { x0: -34, w: 100, hill: 2.4, n: 260, fl: 0.04, cr: 0, sun: [0.2, 0.3] }); setMood('sky'); plant([[-9, -5.4, 'rock:1', 0.9], [22, -5.6, 'olive']]); const moses = people([['moses', 9.4, -1.6, 'fine']])[0], crowd = israelites(P2() ? 7 : 11, 1, { spacing: 1, z: -0.8 }), scouts = men(['man', 'father', 'joshua', 'caleb', 'youth', 'man', 'elder', 'dan', 'gad', 'asher', 'levi', 'naph'].map((kind, index) => [kind, 11 + (index % 6) * 0.9, -0.2 - Math.floor(index / 6) * 0.9, ['ochre', 'clay', 'clay', 'moss', 'sky', 'plum'][index % 6]]), { sp: 2.6 }); faceEveryone(scouts, 'side', true); faceEveryone(crowd, 'side'); return { moses, crowd, scouts }; }, { dark: 0.1 }); const { moses, crowd, scouts } = scene, sky = skyPictures(9);
  standBy(9); await tell(20, 24, { '20': () => moses.face('down'), '擺在你面前': () => { moses.face('side'); faceEveryone(crowd, 'up'); play('light'); }, '不要懼怕': 'harp', '就近我來': () => { bg(walkEveryone(crowd, 2.2, { spacing: 0.94 })); play('step'); }, '十二個人': () => { faceEveryone(scouts, 'down'); play('chime'); }, '起身上山地去': () => { scouts.forEach((person, index) => later(index * 0.16, () => bg(walkTo(person, 30 + index * 0.4, -3.2 - (index % 3) * 0.5)))); play('step'); }, '窺探那地': 'wind' });
  // 兩個人用槓抬著一掛葡萄回來
  const bearers = scouts.slice(2, 4); scouts.forEach((person, index) => { person.to = null; person.p.x = 26 + index * 0.9; person.p.z = -0.3 - (index % 3) * 0.6; }); bearers[0].p.x = 24; bearers[1].p.x = 26; const pole = new Actor('asherahfallen', 25, 0.2, { y: 2.1, scale: 0.62, sink: 0, shadow: false }), grapes = new Actor('cluster', 25, 0.24, { y: 0.98, scale: 0.72, sink: 0, shadow: false }); bearers.forEach(person => { person.p.z = 0.1; });
  let bearing = true; bg((async () => { while (bearing) { pole.p.x = grapes.p.x = (bearers[0].p.x + bearers[1].p.x) / 2; await wait(0.01); } })()); scouts.forEach((person, index) => { if (!bearers.includes(person)) bg(walkTo(person, 13 + (index % 6) * 0.9, person.p.z, true)); }); bg(walkTo(bearers[0], 9.6, 0.1, true)); bg(walkTo(bearers[1], 11.6, 0.1, true));
  await tell(25, 25, { '那地的果子': () => { play('chime'); sky.on = false; }, '回報說': () => showName(nameTag(bearers[0], '約書亞'), 2), '是美地': () => { play('rise'); faceEveryone(crowd, 'pray'); bg(presence(10.6, -0.6, 0.4, 6).to(1, 1.4)); } }, { endHold: 2.4 }); bearing = false; await close();
}
async function murmuring() {
  tentroom({ hemiI: 0.6, keyI: 0.4 }, { warmK: 24, glowAt: 9 }); setMood('grief'); const family = people([['father', 7.4, -1.6, 'ochre'], ['mother', 9, -1.8, 'teal'], ['elder', 10.8, -1.6, 'wool'], ['youth', 12.2, -1.4, 'moss'], ['boy', 8.2, -0.5, 'sky', 0.7], ['crone', 13.4, -1.8, 'plum']]); family.forEach(person => person.face('glum')); const height = P2() ? 5.6 : 4.3, sky = skyPictures(10, { height, except: ['大又高'], colour: '#ffb890' });
  await arrive(10, '走進帳棚'); await tell(26, 28, { '不肯上去': () => { play('low'); family[0].face('side', true); }, '發怨言': () => tremble(family), '恨我們': () => { family[3].face('side', true); play('low'); }, '心消化': () => weep(family[1]), '又大又高': () => { const giant = pictureRow(['human:kingB:down:ash', 'human:kingB:down:ash'], 10, height - 1.4, { size: 4, spacing: 4, colour: '#ff9a78' }); giant.show(); later(4.6, () => giant.hide()); play('thud'); }, '高得頂天': 'rumble', '亞衲族': () => tremble(family, 0.1) }); await close(1);
  // 帳棚外面：火柱一直都在
  const night = await changeScene(() => { const walk = march({ ...SKY.night, place: 'paran' }, { night: true, count: 9, animals: ['donkey', 'sheep'], speed: 1, mood: 'night' }), father = people([['father', 3.6, 0.6, 'ochre']], { sp: 1.05 })[0], child = carry('human:boy:side:sky', father, -0.04, 1.28, { scale: 0.62, sink: 0 }); return { walk, father, child }; }, { dark: 0.1 }); const { father } = night; enter(0, 1.9, -4, 60, 3); father.sp = 3.2; father.ai = () => { const ahead = me.p.x + 1.7; if (ahead - father.p.x > 0.4) father.to = { x: ahead, z: 0.6 }; father.rest = ['side', false]; };
  await walkAndListen([[10, '跟著火柱走', 29, 31, { '不要驚恐': 'harp', '為你們爭戰': () => { play('light'); bg(tween(1.6, t => { rig.shake = 0.12 * Math.sin(t * Math.PI); })); }, '撫養兒子一般': () => { play('chime'); highlight(father, 4); } }], [19, '再往前走', 32, 33, { '不信': 'low', '火柱裡': 'fire', '雲柱裡': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0 }, 3)); bg(night.walk.column.morph(0, 2.6)); }, '指示你們': 'rise' }]]); await close();
}

async function notOneOfThem() {
  field({ ...SKY.storm, place: 'bethel' }, { x0: -34, w: 110, hill: 2, n: 200, fl: 0, cr: 0, sun: null }); setMood('grief'); plant([[-10, -5.6, 'rock:1', 1], [26, -5.4, 'olive']]); const elders = israelites(P2() ? 6 : 9, 2.6, { spacing: 1, z: -0.7, adultsOnly: true }), caleb = people([['caleb', 11.4, -0.8, 'moss'], ['joshua', 13, -0.8, 'clay']], { sp: 1.8 }), children = people([['boy', 9.6, 0.5, 'sky', 0.7], ['girl', 10.6, 0.7, 'sun', 0.7], ['boy', 11.6, 0.4, 'ochre', 0.62], ['girl', 12.6, 0.7, 'rose', 0.66], ['boy', 13.5, 0.4, 'moss', 0.7]], { sp: 1.7 }); elders.forEach(person => person.face('glum')); faceEveryone(caleb, 'down'); const goodLand = presence(20, -3.6, 0.5, 9), sky = skyPictures(10, { except: ['迦勒', '約書亞', '兒子', '兒女', '子孫'] });
  await arrive(10, '走到低著頭的人那裡'); await tell(34, 40, { '發怒': () => { play('thunder'); bg(tween(0.6, t => { rig.shake = 0.2 * (1 - t); })); tremble(elders); }, '不得見': () => { bg(goodLand.to(0.5, 2)); faceEveryone(elders, 'up'); play('low'); }, '迦勒': () => { showName(nameTag(caleb[0], '迦勒'), 3); play('light'); bg(goodLand.to(1.2, 2)); }, '踏過的': () => bg(walkTo(caleb[0], 16.4)), '必不得進入': () => { play('low'); bg(tweenEnv({ hemiI: 0.7 }, 2)); }, '約書亞': () => { showName(nameTag(caleb[1], '約書亞'), 3); play('chime'); }, '勉勵他': () => bg(walkTo(caleb[1], 17.8)), '婦人孩子': () => faceEveryone(children, 'side'), '必進入那地': () => { bg(tweenEnv({ ...SKY.dusk }, 3)); bg(goodLand.to(1.8, 2)); play('rise'); children.forEach((child, index) => bg(walkTo(child, 15 + index * 0.9))); }, '40': () => { elders.forEach((person, index) => later(index * 0.1, () => bg(walkTo(person, person.p.x - 16, person.p.z, true)))); play('wind'); } }); sky.on = false; await close();
}

async function onTheirOwn() {
  const rise = (x, z) => 0.75 + Math.min(3, Math.max(0, Math.floor((x - 9) * 0.5) * 0.25)) * (z < 3 ? 1 : 0.6); field({ ...SKY.mist, place: 'judea' }, { x0: -34, w: 100, n: 240, fl: 0.03, cr: 0, sun: null, h: rise }); setMood('dust'); plant([[-9, -5.4, 'rock:1', 1], [19, -5, 'rock:2', 1]]);
  const moses = people([['moses', 7.6, -1.9, 'fine']])[0], fighters = israelites(P2() ? 7 : 10, 2.6, { spacing: 1, z: -0.4, adultsOnly: true, speed: 2.8 }); fighters.forEach(person => { person.spear = carry('spear', person, 0.42, 0.1, { scale: 0.86, sink: 0 }); }); const sky = skyPictures(9, { except: ['兵器'] });
  await arrive(9, '走到拿兵器的人那裡'); await tell(41, 43, { '得罪了': () => faceEveryone(fighters, 'bow'), '帶著兵器': () => { faceEveryone(fighters, 'side'); play('clang'); }, '不要上去': () => { moses.face('down'); play('low'); }, '不在你們中間': () => { bg(tweenEnv({ ...SKY.storm }, 2.4)); play('wind'); }, '擅自上山地': () => { fighters.forEach((person, index) => later(index * 0.12, () => bg(walkTo(person, 16 + index * 0.9)))); play('step'); } });
  const swarm = people(Array.from({ length: 9 }, (_, index) => ['enemy', 27 + index * 0.8, -0.6 - (index % 3) * 0.7, 'ash']), { sp: 4 }); bg(moveOn(12.4, '在後面跟著看', { mark: 9.4 }));
  await tell(44, 46, { '攻擊你們': () => { play('rumble'); swarm.forEach((person, index) => bg(walkTo(person, 16 + index * 0.7, person.p.z, true))); }, '如蜂擁': () => { fighters.forEach((person, index) => { person.sp = 4.4; bg(walkTo(person, 1 + index * 0.9, person.p.z, true)); }); play('wind'); }, '何珥瑪': () => swarm.forEach(person => bg(walkTo(person, 34, person.p.z))), '哭號': () => { fighters.forEach(person => { person.spear.drop(); person.face('bow'); weep(person, 5); }); play('low'); }, '不聽你們的聲音': 'wind', '46': () => bg(tweenEnv({ ...SKY.night }, 4)) }); await close(2);
}

export const SCENES = [plainOfMoab, longEnough, theBurden, fruitOfTheLand, murmuring, notOneOfThem, onTheirOwn];
