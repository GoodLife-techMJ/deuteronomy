// 申命記第十一章：五幕。親眼看見 → 雨水滋潤之地 → 秋雨春雨 → 腳掌所踏 → 兩座山
import { Actor, P2, bg, dustUp, enter, field, flocks, later, makeCloud, makeRain, me, people, petals, plant, play, presence, rig, setMood, tail, talk, tween, tweenEnv, veil, wind, work } from './kit.js';
import { faceEveryone, israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { LANE, arrive, changeScene, close, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, pictureHeight, pictureRow, skyPictures } from './visions.js';
import { assembly } from './moab.js';
import { grainField } from './land.js';
import { home } from './town.js';
import { twoMountains } from './heights.js';
import { footprints, highlight, sparkle } from './deeds.js';
import { chariots, seaShore } from './redsea.js';
import { rainbow } from './world.js';
import { splash } from './stagecraft.js';

async function whatYouHaveSeen() {
  const evening = assembly({ ...SKY.night }, { fires: true, count: P2() ? 12 : 18, offset: 5, leaders: false, mood: 'night' }), height = pictureHeight(); evening.voice.on = false; await arrive(10, '坐到營火旁聽從前的事'); const show = (names, seconds = 4, size = 2.3) => { const row = pictureRow(names, 10, height, { size }); row.show(); later(seconds, () => row.hide()); };
  await tell(1, 3, { '要愛耶和華': () => { glimpse('heart', 10, height, { size: 2.6 }); play('heart'); }, '不是和你們的兒女說話': () => evening.crowd.respond('up', 3), '大能的手': () => { show(['hand'], 3.4, 3.2); play('light'); }, '埃及王法老': () => { show(['frog', 'locust', 'human:pharaoh:down:royal', 'flame'], 5); play('rumble'); } }); await close(1);
  // 紅海
  const sea = await changeScene(() => seaShore({ ...SKY.dawn, stars: 0, deep: '#1c5488', shallow: '#8cc4d0' }, { sun: [0.1, 0.08] }), { dark: 0.1 }); setMood('sea'); const horses = chariots([[4.6, -0.6], [10, -1]], { scale: 0.8 }), watchers = israelites(P2() ? 4 : 7, 13.4, { spacing: 0.95, z: -0.4 }); faceEveryone(watchers, 'side', true); sea.part(1, 0.1); standBy(10); await tell(4, 4, { '軍兵、車馬': () => { horses.forEach(item => { item.to = item.p.x + 3; }); play('rumble'); }, '紅海的水淹沒': () => { bg(sea.part(0, 2.4)); play('bigsplash'); horses.forEach(item => { [item.w, item.b.a, ...item.riders].forEach(actor => bg(veil(actor, 0.001, 1.6))); }); splash(8, -1, 60, 4); }, '直到今日': 'low' }); await close(1);
  await changeScene(() => { field({ ...SKY.dust, place: 'paran' }, { x0: -34, w: 100, hill: 1.3, n: 60, fl: 0, cr: 0, sun: [0.1, 0.24] }); setMood('dust'); }, { dark: 0.1 }); const tents = [7.4, 10, 12.6].map((x, index) => new Actor('tent:' + (index + 1), x, -3, { scale: 0.8 })), people6 = israelites(P2() ? 5 : 8, 4.6, { spacing: 1.3, z: 0.4 }); people6.forEach(person => person.face('up')); standBy(10);
  await tell(5, 7, { '曠野怎樣待你們': 'wind', '大坍': 'low', '開口': () => { play('rumble'); bg(tween(2.4, t => { rig.shake = 0.32 * Math.sin(t * Math.PI); })); dustUp(10, 9, 70); tents.forEach((tent, index) => later(0.4 + index * 0.2, () => bg(tween(1.8, t => { tent.p.y = 0.75 - 4 * t; tent.mesh.rotation.z = 0.2 * t; }).then(() => tent.remove())))); people6.forEach((person, index) => bg(walkTo(person, person.p.x + (index % 2 ? 3 : -3)))); }, '吞了他們': () => { tremble(people6, 0.1); play('low'); }, '惟有你們親眼看見': () => { faceEveryone(people6, 'down'); play('chime'); bg(tweenEnv({ ...SKY.gold }, 3)); } }, { endHold: 2.2 }); await close();
}

async function drinksTheRain() {
  // 埃及的菜園要用腳打水；應許之地喝天上的雨
  field({ ...SKY.scorch, place: 'egyptfarm' }, { x0: -34, w: 100, hill: 0.2, n: 260, fl: 0, cr: 0.2, sun: [0.12, 0.24], water: true, h: (x, z) => z < -5 && z > -8 ? -1.2 : Math.abs(((x + 60) % 4) - 2) < 0.5 && z < -0.6 && z > -5 ? 0.25 : 0.75 }); setMood('dust'); plant([[-9, -9, 'palm'], [4, -9.4, 'palm'], [21, -9, 'palm']]); for (let i = 0; i < 9; i++) new Actor('crop', 5.4 + i * 1.2, -2.4 - (i % 2), { scale: 0.8 }); const gardeners = people([['man', 7, -1, 'dim'], ['youth', 11.4, -1.2, 'clay']], { sp: 1 }); gardeners.forEach(person => work(person, 'walk', 6, frame => { if (frame === 2) { splash(person.p.x + 0.4, person.p.z - 0.4, 4, 0.5); play('wstep'); } })); await arrive(10, '走過埃及的菜園');
  await tell(8, 10, { '膽壯': 'harp', '日子': 'chime', '流奶與蜜': () => glimpse('honeycomb', 10, pictureHeight(), { size: 2.6 }), '不像你出來的埃及地': 'low', '用腳澆灌': () => gardeners.forEach(person => highlight(person, 2.6)) }); await close(1);
  await changeScene(() => { field({ ...SKY.storm, place: 'goodland', mid: '#8ca4b0', bot: '#d8dcc8', hemiI: 1.2, keyI: 1.2 }, { x0: -34, w: 110, hill: 1.8, n: 800, fl: 0.3, cr: 0.06, sun: [0.12, 0.2] }); setMood('life'); plant([[-9, -5.4, 'fig'], [18, -5.6, 'olive'], [30, -5.4, 'fig']]); }, { dark: 0.1 }); const curtain = makeRain(-3, { dens: 0.6 }), near = makeRain(3, { dens: 0.35, a: 0.4 }); bg(tween(2, t => { curtain.u.k.value = near.u.k.value = t; })); play('breath'); const child = people([['girl', 9, -0.6, 'sun', 0.7], ['boy', 11, -0.8, 'sky', 0.7]], { sp: 1.6 }); child.forEach(person => person.face('pray')); standBy(10);
  await tell(11, 12, { '有山有谷': 'wind', '雨水滋潤': () => { play('splash'); for (let i = 0; i < 8; i++) later(i * 0.3, () => { const flower = new Actor(i % 2 ? 'lily' : 'poppy', 5 + i * 1.4, -1.6 + (i % 3) * 0.6, { scale: 0.9, birth: 0.001, anim: true }); bg(flower.birth(1)); }); }, '所眷顧的': () => { bg(tween(3, t => { curtain.u.k.value = near.u.k.value = 1 - t; })); bg(tweenEnv({ ...SKY.noon }, 4)); play('light'); const bow = rainbow(10, -3, -40, 24, { w: 3, k: 0.55 }); bg(bow.form(4)); }, '從歲首到年終': 'harp', '時常看顧': () => { child.forEach(person => person.face('up')); bg(presence(10, -2.6, 0.5, 8).to(1.2, 2)); } }, { endHold: 3 }); await close();
}

async function earlyAndLatterRain() {
  const wheat = grainField({ ...SKY.mist }, { wheat: [[2, 18]] }), flock = flocks(P2() ? 4 : 7, 13, -0.2, 8, { kinds: ['ox', 'sheep', 'sheep'] }), farmer = people([['father', 7.6, -0.8, 'ochre']], { sp: 1.8 })[0], showers = makeRain(1, { dens: 0.5, a: 0.5 }); wheat.forEach(stand => stand.mesh.scale.set(1, 0.3, 1)); farmer.face('up'); await arrive(10, '走進田裡'); const sky = skyPictures(10, { except: ['降雨', '秋雨', '牲畜'] });
  await tell(13, 15, { '盡心盡性': 'heart', '秋雨春雨': () => { bg(tween(1.6, t => { showers.u.k.value = t; })); play('breath'); farmer.face('pray'); bg(tween(6, t => wheat.forEach(stand => stand.mesh.scale.set(1, 0.3 + 0.7 * t, 1)))); }, '五穀': () => { bg(tween(2, t => { showers.u.k.value = 1 - t; })); bg(tweenEnv({ ...SKY.harvest }, 3)); play('chime'); }, '吃得飽足': 'harp', '長草': 'sheep' });
  await tell(16, 17, { '心中受迷惑': () => { sky.clear(); play('low'); }, '別神': () => farmer.face('side', true), '天閉塞': () => { bg(tweenEnv({ ...SKY.bronze }, 3)); play('wind'); wheat.forEach((stand, index) => later(index * 0.05, () => stand.setArt(`wheat:${1 + index % 3}:dry`))); }, '不出產': () => { farmer.face('glum'); wind(30); }, '滅亡': 'low' }, { endHold: 2.2 }); await close(); return flock;
}

async function whereTheFootTreads() {
  const evening = home({}, { centre: 9 }); await arrive(9, '回到家裡'); await tell(18, 20, { '存在心內': () => { glimpse('heart', 9, P2() ? 5.6 : 4.4, { size: 2 }); play('heart'); }, '繫在手上': 'chime', '教訓你們的兒女': () => { evening.family.forEach(person => person.face('sit')); play('harp'); }, '行在路上': 'step', '躺下': () => bg(tween(1.2, t => { evening.house.lit.k = 1 - 0.6 * t; })), '起來': () => bg(tween(1.2, t => { evening.house.lit.k = 0.4 + 0.7 * t; })), '門框上': () => { play('light'); sparkle(18, 3, -3); } }); await close(1);
  // 走在那地上：腳踏過的地方亮起來
  await changeScene(() => { field({ ...SKY.morning, place: 'goodland' }, { x0: -34, w: 130, hill: 1.2, n: 900, fl: 0.3, cr: 0.05, sun: [0.12, 0.2] }); setMood('sky'); plant([[-9, -5.4, 'olive'], [14, -5.6, 'fig'], [32, -5.4, 'olive']]); }, { dark: 0.1 }); enter(0, LANE, -4, 60, 3.4); const family = people([['father', -1.2, 0.8, 'ochre'], ['mother', -2, 1.2, 'teal'], ['girl', -2.8, 1.3, 'rose', 0.7]], { sp: 3.6 }); tail(family, 1.3, 0.8); me.onStep = position => footprints(position.x, position.z);
  await walkAndListen([[16, '往前走', 21, 23, { '如天覆地': () => { play('light'); bg(tweenEnv({ ...SKY.noon }, 3)); }, '專靠他': 'harp', '更大更強': 'low' }], [32, '一步一步踏過去', 24, 25, { '腳掌所踏之地': () => { play('rise'); petals(16, me.p.x + 3, 12); }, '黎巴嫩': 'wind', '幼發拉底大河': 'splash', '西海': 'splash', '站立得住': 'light' }]]); me.onStep = null; await close();
}

async function blessingAndCurse() {
  const vale = twoMountains({ ...SKY.gold }, { crowd: false }); await arrive(10, '走到兩座山中間', { mark: 9, reach: [7.4, 12, 11], up: [5, 4], turn: 'up' }); const left = vale.gerizim.p.x, right = vale.ebal.p.x, green = presence(10 - (P2() ? 4 : 6.4), -5, 0.55, 8), shade = [2, 3, 4].map((seed, index) => makeCloud(seed, right - 4 + index * 3.6, P2() ? 9 : 10.4, -12.6, 1, 0.01));
  await tell(26, 28, { '祝福與咒詛': 'light', '就必蒙福': () => { bg(green.to(1.2, 2)); play('harp'); petals(22, 6, 8, ['#c8ffb0', '#fff6d8', '#ffe2a0']); }, '就必受禍': () => { shade.forEach(cloud => { cloud.tintUpd = () => { cloud.material.color.set('#4c4650'); cloud.material.opacity = cloud.base; }; bg(tween(2, t => { cloud.base = 0.85 * t; })); }); play('thunder'); } });
  const names = [['基利心山', left, P2() ? 7.4 : 9.4], ['以巴路山', right, P2() ? 7.4 : 9.4]].map(([name, x, y]) => talk(name, vector => vector.set(x, y, -12.8))); await tell(29, 32, { '基利心山': () => { names[0].on = true; play('chime'); }, '以巴路山': () => { names[1].on = true; play('low'); }, '日落之處': () => bg(tweenEnv({ ...SKY.dusk }, 4)), '摩利橡樹': () => { const oak = new Actor('veg:oak:3', 13.6, -4, { scale: 0.9, birth: 0.001 }); bg(oak.birth(1.4)); }, '過約旦河': 'splash', '謹守遵行': 'harp' }, { endHold: 2.2 }); await close();
}

export const SCENES = [whatYouHaveSeen, drinksTheRain, earlyAndLatterRain, whereTheFootTreads, blessingAndCurse];
