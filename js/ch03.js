// 申命記第三章：五幕。巴珊王噩 → 鐵床 → 分地 → 一同過去 → 求你容我過去
import { Actor, P2, age, bg, carry, dustUp, field, later, oaks, people, play, room, setMood, tally, title, tweenEnv, vanish } from './kit.js';
import { faceEveryone, israelites, nameTag, showName, tremble, walkTo } from './troupe.js';
import { giveStaff } from './signs.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { skyPictures } from './visions.js';
import { assembly } from './moab.js';
import { PLACES_ON_MAP, mapOfCanaan, onMap } from './landmap.js';
import { landLight, pisgah } from './heights.js';
import { highlight } from './deeds.js';

async function ogOfBashan() {
  field({ ...SKY.storm, place: 'bashan' }, { x0: -34, w: 110, hill: 1.2, n: 520, fl: 0.06, cr: 0.02, sun: null }); setMood('dust'); oaks([[-9, -5.6, 1.1, 2], [5, -7, 1.1, 1], [16, -5.8, 1.2, 3], [27, -6.4, 1.1, 2]]); const og = people([['og', 13.4, -1.8, 'ash', 1.9]], { sp: 1.4 })[0], army = people(Array.from({ length: P2() ? 5 : 8 }, (_, index) => ['enemy', 15 + index * 0.9, -0.7 - (index % 3) * 0.6, 'ash']), { sp: 2.4 }), ours = israelites(P2() ? 6 : 9, 2.2, { spacing: 0.95, z: -0.4, adultsOnly: true }); [...army, ...ours].forEach(person => { person.spear = carry('spear', person, 0.42, 0.1, { scale: 0.86, sink: 0 }); }); og.face('side', true); faceEveryone(army, 'side', true); faceEveryone(ours, 'side');
  await arrive(10, '往巴珊去'); await tell(1, 3, { '巴珊王噩': () => { showName(nameTag(og, '巴珊王噩', 4), 3); play('thud'); bg(walkTo(og, 12, -1.8, true)); }, '交戰': () => { tremble(ours); play('rumble'); }, '不要怕他': () => { play('light'); faceEveryone(ours, 'up'); bg(tweenEnv({ ...SKY.gold }, 4)); }, '交在你手中': 'rise', '西宏': 'low', '3': () => { ours.forEach((person, index) => bg(walkTo(person, 5 + index * 0.9))); dustUp(10, 9, 40); play('clang'); }, '殺了他們': () => { [og, ...army].forEach(person => bg(vanish(person, 2))); play('low'); } }); await close(1);
  const { bashan, edrei, hermon } = PLACES_ON_MAP, map = await changeScene(() => mapOfCanaan([edrei, [36.1, 32.75], bashan, [36, 33.15]], { names: { '以得來': edrei, '巴珊': bashan, '黑門山': hermon } }), { dark: 0.1 }); bg(map.to(1, 14)); let cities = 0;
  await tell(4, 7, { '六十座': () => { bg(tally('城', 0, 60, '座', 4)); for (let i = 0; i < 24; i++) later(i * 0.14, () => { cities++; map.city(35.72 + (i * 0.37 % 0.55), 32.55 + (i * 0.23 % 0.62), 0.5 + (i % 3) * 0.12); if (i % 3 === 0) play('pop'); }); }, '亞珥歌伯': () => age(), '堅固的高牆': 'thud', '有門有閂': 'creak', '鄉村': 'chime', '毀滅': 'low', '取為自己': 'sheep' }); await close(); return cities;
}

async function bedOfIron() {
  const { arnon, hermon, edrei } = PLACES_ON_MAP, map = mapOfCanaan([[35.82, 31.4], [35.85, 32], [35.9, 32.6], [35.9, 33.25]], { names: { '亞嫩谷': arnon, '黑門山': hermon, '以得來': edrei } }); await title(2); bg(map.to(1, 13));
  await tell(8, 10, { '亞嫩谷': () => map.shine([arnon]), '黑門山': () => { map.shine([[35.86, 33.3]], '#e0f0ff'); play('wind'); }, '示尼珥': 'chime', '基列全地': () => map.shine([[35.8, 32.3]]), '巴珊全地': () => map.shine([[36, 32.9]]) }); await close(1);
  await changeScene(() => { room({ hemiI: 0.72, keyI: 0.6, hemi: '#b8b0c8' }, { door: 20, x1: 26, warmK: 26, lampsAt: [3, 16] }); setMood('hold'); new Actor('ironbed', 10, -2.2, { scale: P2() ? 1.06 : 1.2 }); }, { dark: 0.1 }); const guide = people([['elder', 6, 0.2, 'ochre'], ['boy', 14.4, 0.3, 'sky', 0.7]], { sp: 1.2 }); guide.forEach(person => person.face('up')); standBy(10);
  await tell(11, 11, { '利乏音人': 'low', '鐵的': 'clang', '長九肘': () => { bg(walkTo(guide[1], 5.6, 0.3, true)); bg(tally('長', 0, 9, '肘', 2.4)); play('step'); }, '寬四肘': () => { age(); bg(tally('寬', 0, 4, '肘', 1.6)); play('step'); }, '人肘為度': () => guide[0].face('side'), '拉巴嗎': () => { age(); play('chime'); } }, { endHold: 2.4 }); await close();
}

async function sharingTheLand() {
  const { gilead, bashan, jabbok, arnon, nebo } = PLACES_ON_MAP, map = mapOfCanaan([[35.8, 31.5], [35.85, 31.9], [35.85, 32.4], [36, 32.9]], { travellers: 0, names: { '亞嫩谷': arnon } }); await title(3); bg(map.to(1, 14));
  const settle = (name, lon, lat, garbs, colour) => { map.name(name, lon, lat, 2.4); map.shine([[lon, lat]], colour); garbs.forEach((garb, index) => { const [x, z] = onMap(lon, lat), person = new Actor(`human:${['man', 'woman', 'youth'][index % 3]}:down:${garb}`, x - 1.2 + index * 1.1, z + 0.8, { scale: 0.86, birth: 0.001, shadow: false }); bg(person.birth(1)); }); play('chime'); };
  await tell(12, 15, { '基列山地的一半': 'step', '流便人和迦得人': () => { settle('流便', 35.82, 31.68, ['ochre', 'moss', 'clay'], '#ffd080'); later(1, () => settle('迦得', 35.8, 32.08, ['sky', 'rose', 'teal'], '#a8e0ff')); }, '巴珊全地': 'rise', '瑪拿西半支派': () => settle('瑪拿西半支派', 36, 32.75, ['plum', 'sun', 'moss'], '#e0b0ff'), '利乏音人之地': 'low', '睚珥': () => map.shine([bashan]), '瑪吉': () => map.shine([gilead]) });
  bg(map.lookAt(35.7, 31.9, 4)); await tell(16, 17, { '雅博河': () => map.shine([jabbok], '#a8e0ff'), '約旦河之地': () => { map.shine([[35.56, 32.3], [35.55, 32]], '#a8e0ff'); play('splash'); }, '基尼烈': () => { map.name('基尼烈', 35.6, 32.82, 1.2); }, '鹽海': () => { map.name('鹽海', 35.5, 31.5, 1.2); play('splash'); }, '毘斯迦山根': () => map.shine([nebo]) }); await close();
}

async function goOverTogether() {
  const camp = assembly({ ...SKY.morning }, { river: true, count: P2() ? 8 : 14, leaders: true, mood: 'sea' }), armed = people([['reubenm', 5.4, 0.5, 'ochre'], ['gad', 6.4, 0.1, 'sky'], ['manasseh', 7.4, 0.6, 'plum'], ['reubenm', 8.4, 0.1, 'moss']], { sp: 2 }); armed.forEach(person => { carry('spear', person, 0.42, 0.1, { scale: 0.86, sink: 0 }); person.face('up'); }); const sky = skyPictures(10, { except: ['約書亞', '兵器', '牲畜', '兒子'] });
  await arrive(10, '走到約旦河東的營裡'); await tell(18, 20, { '賜給你們為業': 'chime', '帶著兵器': () => { faceEveryone(armed, 'side'); play('clang'); }, '前面過去': () => armed.forEach((person, index) => bg(walkTo(person, 10 + index * 1.1))), '妻子、孩子': () => camp.crowd.respond('up', 3), '許多的牲畜': 'sheep', '得享平安': () => { play('harp'); bg(camp.glory.to(1.2, 1.6)); }, '回到我所賜': () => { armed.forEach(person => person.face('side', true)); play('rise'); } });
  await tell(21, 22, { '約書亞': () => { showName(nameTag(camp.joshua, '約書亞'), 3); bg(walkTo(camp.joshua, 11.4, -1.6)); play('chime'); }, '親眼看見': () => camp.joshua.face('up'), '二王': 'low', '不要怕': () => { camp.moses.face('side'); play('light'); }, '為你爭戰的': () => { bg(camp.glory.to(1.8, 1.4)); highlight(camp.joshua, 4); } }); sky.on = false; await close();
}

async function letMeGoOver() {
  const view = pisgah({ ...SKY.dusk }, {}), moses = giveStaff(people([['moses', 9.6, -1.4, 'fine']], { sp: 1.5 })[0]); moses.face('up'); await arrive(9, '走到山頂上獨自禱告的人那裡', { lane: 1.6, reach: [6.2, 10, 8.6] });
  await tell(23, 25, { '懇求': () => { moses.face('bow'); play('low'); showName(nameTag(moses, '摩西'), 2.6); }, '大力大能': () => { moses.face('pray'); play('light'); }, '在天上': 'star', '求你容我過去': () => { moses.face('up'); play('harp'); }, '美地': () => { bg(tweenEnv({ ...SKY.gold, deep: '#2c6890', shallow: '#c0d0c0' }, 5)); play('rise'); }, '黎巴嫩': 'wind' });
  await tell(26, 26, { '向我發怒': () => { play('thunder'); moses.face('glum'); bg(tweenEnv({ ...SKY.storm }, 2.4)); }, '罷了': () => { moses.face('bow'); play('low'); }, '不要向我再提': 'wind' });
  const lights = [landLight(2, -20), landLight(16, -22), landLight(22, -16), landLight(-3, -14)]; lights.forEach(light => { light.on = false; light.light.k = 0; bg(light.light.to(0, 0.05)); }); const shine = index => { lights[index].on = true; bg(lights[index].light.to(0.8, 1)); play('star'); };
  bg(tweenEnv({ ...SKY.gold, deep: '#2c6890', shallow: '#c0d0c0' }, 5)); await tell(27, 29, { '毘斯迦山頂': () => { moses.face('up'); play('rise'); }, '向東': () => { moses.face('side'); shine(2); later(0.9, () => { moses.face('side', true); shine(3); }); }, '西、南': () => { shine(1); later(1, () => shine(0)); }, '舉目觀望': () => moses.face('up'), '不能過這約旦河': 'low', '囑咐約書亞': () => { play('chime'); const joshua = people([['joshua', 17, -1.4, 'clay']], { sp: 2 })[0]; bg(walkTo(joshua, 11.4, -1.4, true)); }, '膽壯': 'light', '29': () => bg(tweenEnv({ ...SKY.night, deep: '#14305c', shallow: '#5878a8' }, 4)) }); await close(2); return view;
}

export const SCENES = [ogOfBashan, bedOfIron, sharingTheLand, goOverTogether, letMeGoOver];
