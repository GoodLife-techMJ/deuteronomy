// 申命記第六章：六幕。流奶與蜜之地 → 你要聽 → 坐在家裡 → 非你所建造 → 留意遵守 → 兒子問你
import { Actor, Glows, P2, R, bg, field, flash, later, look, onUpdate, people, petals, plant, play, presence, setMood, stars, tail, tween, tweenEnv, waterfall, word } from './kit.js';
import { faceEveryone, israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { picture, pictureHeight, pictureRow, skyPictures } from './visions.js';
import { assembly } from './moab.js';
import { PLACES_ON_MAP, mapOfCanaan } from './landmap.js';
import { pastureLand } from './land.js';
import { home, village } from './town.js';
import { highlight, sparkle } from './deeds.js';
import { splash } from './stagecraft.js';

async function milkAndHoney() {
  const flock = pastureLand({ ...SKY.morning, place: 'goodland' }, { sheep: 7, centre: 12 }), family = people([['elder', 1.2, 0.2, 'wool'], ['father', 0.4, 0.7, 'ochre'], ['boy', -0.3, 1, 'sky', 0.68]], { sp: 3.4 }); tail(family, 1.3, 0.8); skyPictures(12, { except: ['子孫', '兒子'] }).on = true; await setOut(0);
  await walkAndListen([[8, '祖父、父親和孩子一起走', 1, 2, { '誡命、律例、典章': 'harp', '子子孫孫': () => { play('chime'); family.forEach(person => highlight(person, 3)); }, '得以長久': 'rise' }]]); look(12, [6.1, 10, 8.2], { turn: 'side' }); await tell(3, 3, { '你要聽': () => { family.forEach(person => { person.stay(); person.face('up'); }); play('light'); }, '流奶與蜜': () => { petals(24, 12, 15); play('chime'); }, '極其增多': 'sheep' }, { endHold: 2 }); await close(); return flock;
}

async function hearOIsrael() {
  const camp = assembly({ ...SKY.night }, { fires: true, count: P2() ? 16 : 24, mood: 'night', leaders: false, offset: 4 }), gw = new Glows(260); stars(gw, 160, 10, 50, { y: 7, h: 15, t: 1 }); camp.voice.on = false; camp.moses.face('down'); await arrive(10, '走到營火中間，安靜下來聽', { mark: 7.6, reach: [6.1, 10, 9.4], up: [5, 3.8] }); const letters = word('聽', 10, P2() ? 6.4 : 4.6, -4.4, { size: P2() ? 0.26 : 0.24 });
  await tell(4, 4, { '以色列啊': () => { camp.crowd.respond('up', 14); play('low'); }, '你要聽': () => { letters.form(1.6); play('light'); }, '獨一的主': () => { bg(camp.glory.to(2.2, 2.4)); play('rise'); bg(tweenEnv({ stars: 2 }, 2)); } }, { endHold: 2.6 }); letters.fade(1);
  const height = P2() ? 6.4 : 4.6, hearts = pictureRow(['heart', 'flame', 'hand'], 10, height, { size: 2.4, spacing: 3 }); await tell(5, 5, { '盡心': () => { bg(hearts[0].form(0.8)); play('heart'); }, '盡性': () => { bg(hearts[1].form(0.8)); play('fire'); }, '盡力': () => { bg(hearts[2].form(0.8)); play('rise'); }, '愛耶和華': () => { camp.crowd.respond('pray', 5); play('light'); petals(26, 10, 15); } }, { endHold: 3 }); await close();
}

async function atHomeAndOnTheWay() {
  const evening = home({}, { centre: 9 }), sky = skyPictures(9, { height: P2() ? 6 : 4.6, except: ['兒女'] }); await arrive(9, '走進亮著燈的家'); await tell(6, 6, { '記在心上': () => { evening.father.face('down'); play('heart'); } }); sky.on = false;
  bg(walkTo(evening.boy, 7.4, -0.8, true)); await tell(7, 7, { '教訓你的兒女': () => { evening.father.face('sit'); evening.girl.face('sit'); evening.boy.face('sit'); evening.mother.face('sit'); play('harp'); }, '坐在家裡': 'chime', '行在路上': () => { evening.father.face('side'); bg(walkTo(evening.father, 12, -0.2)); bg(walkTo(evening.boy, 11, 0.1)); play('step'); }, '躺下': () => { bg(tween(1.4, t => { evening.house.lit.k = 1 - 0.7 * t; })); evening.girl.face('lie'); play('low'); }, '起來': () => { bg(tween(1.4, t => { evening.house.lit.k = 0.3 + 0.9 * t; })); evening.girl.face('down'); play('chime'); } }); await close(1);
  // 門框和城門上的字
  await changeScene(() => { field({ ...SKY.dusk, place: 'hebron' }, { x0: -34, w: 100, hill: 0.6, n: 260, fl: 0.14, cr: 0.02, sun: [-0.3, 0.12] }); setMood('rest'); }, { dark: 0.1 }); const door = new Actor('doorway', 7.6, -4, { scale: 1 }), gate = new Actor('citywall:gate', 15, -4.4, { scale: 1.14 }), writer = people([['father', 5.4, -2, 'ochre'], ['boy', 4.4, -1.4, 'sky', 0.7]], { sp: 1.8 }); [21.5, 28].forEach(x => new Actor('citywall:x', x, -4.4, { scale: 1.14 })); writer.forEach(person => person.face('up')); standBy(9.6);
  await tell(8, 9, { '繫在手上': () => { play('chime'); highlight(writer[0], 3); }, '戴在額上': 'chime', '門框上': () => { bg(walkTo(writer[0], 6.2, -2.8)).then(() => writer[0].face('up')); later(0.9, () => { door.setArt('writtendoor'); play('light'); sparkle(7.6, 3, -3.6); }); }, '城門上': () => { bg(walkTo(writer[0], 13.4, -2.4)).then(() => { writer[0].face('up'); sparkle(15, 3, -3.8); play('light'); }); } }, { endHold: 3 }); await close(); return gate;
}

async function notYourOwnBuilding() {
  const homes = village({ ...SKY.harvest, place: 'hebron' }, { houses: 4, well: 18 }), family = people([['father', 1, 0.2, 'ochre'], ['mother', 0.2, 0.7, 'teal'], ['girl', -0.5, 1, 'rose', 0.7]], { sp: 3.4 }); for (const x of [26, 31.6, 37]) new Actor('wallvine', x, -3.8, { scale: 0.9 }); plant([[43, -4.4, 'tree:olive:1'], [48, -5, 'tree:olive:2'], [53, -4.4, 'tree:olive:3']]); [12, 13.4].forEach((x, index) => new Actor(index ? 'jar' : 'basketwide', x, -2.4, { scale: 0.8 })); tail(family, 1.3, 0.8); await setOut(0);
  await walkAndListen([[11, '走進又大又美的城邑', 10, 10, { '亞伯拉罕': 'harp', '又大又美': () => { homes.light(1); play('chime'); } }], [30, '看看井和葡萄園', 11, 11, { '各樣美物': 'pop', '鑿成的水井': 'splash', '葡萄園': 'chime', '橄欖園': 'chime', '吃了而且飽足': () => { play('harp'); family.forEach(person => person.face('down')); } }]]); family.forEach(person => person.stay()); look(32, [6.1, 10, 8.2], { turn: 'side' }); skyPictures(32, { except: ['子孫'] });
  await tell(12, 15, { '免得你忘記': () => { play('low'); bg(tweenEnv({ ...SKY.dusk }, 4)); }, '為奴之家': () => { const chain = picture('fetters', 32, pictureHeight() - 1.4, { size: 2.4 }); bg(chain.form(1)); later(3, () => bg(chain.fade(1))); }, '敬畏耶和華': () => { faceEveryone(family, 'pray'); play('light'); }, '不可隨從': 'low', '向你發作': () => { play('thunder'); bg(tween(0.8, t => { flash.white = 0.16 * (1 - t); })); } }); await close();
}

async function doWhatIsRight() {
  // 瑪撒：百姓試探耶和華的地方，水從磐石裡出來
  field({ ...SKY.scorch, place: 'horeb' }, { x0: -34, w: 110, hill: 1.5, n: 70, fl: 0, cr: 0, sun: [0.1, 0.32] }); setMood('dust'); const cliff = [[9.2, 2.1], [11.4, 2.5], [13.4, 1.9]].map(([x, scale]) => new Actor('rock:1', x, -4.2, { scale })), thirsty = israelites(P2() ? 6 : 10, 3.4, { spacing: 1, z: -0.5 }); thirsty.forEach(person => person.face('glum')); await arrive(10, '走到瑪撒', { up: [3.8, 3] });
  await tell(16, 17, { '試探他': () => { play('low'); tremble(thirsty); }, '留意遵守': () => { const spring = waterfall(11.4, -3.9, 1.6, 3); bg(tween(1.6, t => { spring.u.k.value = t; })); play('bigsplash'); thirsty.forEach(person => person.face('up')); onUpdate(dt => { if (R() < dt * 20) splash(11.4, -3.4, 2, 0.6); }); } }); await close(1);
  const { plains, jericho, hebron, shechem } = PLACES_ON_MAP, map = await changeScene(() => mapOfCanaan([plains, jericho, [35.25, 31.9], shechem, [35.25, 31.7], hebron], { sky: SKY.gold, names: { '耶利哥': jericho } }), { dark: 0.1 }); bg(map.to(1, 13)); await tell(18, 19, { '看為正': 'chime', '那美地': () => { play('rise'); map.shine([[35.2, 31.9], [35.2, 32.2], [35.1, 31.55]]); }, '一切仇敵': 'light' }, { endHold: 2.4 }); await close(); return cliff;
}

async function whenYourSonAsks() {
  const evening = home({ hemiI: 0.8, keyI: 0.6 }, { centre: 9, mood: 'night' }), height = P2() ? 6 : 4.4; evening.father.face('sit'); evening.mother.face('sit'); evening.girl.face('sit'); await arrive(9, '坐到燈旁邊'); const show = (list, seconds = 4, options = {}) => { const row = pictureRow(list, 9, height, { size: 2.4, ...options }); row.show(); later(seconds, () => row.hide()); return row; };
  await tell(20, 21, { '你的兒子問你': () => { bg(walkTo(evening.boy, 7.6, -0.6, true)); play('pop'); }, '是甚麼意思': () => { highlight(evening.boy, 3); play('chime'); }, '告訴你的兒子': () => { evening.father.face('down'); evening.boy.face('sit'); }, '法老的奴僕': () => { show(['human:pharaoh:down:royal', 'brick:raw', 'human:man:glum:dim'], 5); play('low'); }, '大能的手': () => { later(1.2, () => show(['hand'], 4, { size: 3 })); play('light'); } });
  await tell(22, 25, { '神蹟奇事': () => { show(['frog', 'locust', 'hailstone:3', 'flame'], 5, { size: 1.8 }); play('rumble'); }, '從那裡領出來': () => { show(['human:moses:side:fine', 'human:mother:side:teal', 'human:boy:side:sky', 'beast:donkey'], 5); play('step'); }, '這地賜給我們': () => { later(1.4, () => show(['cluster', 'sheaf', 'olives'], 4)); play('chime'); }, '保全我們的生命': () => { evening.family.forEach(person => person.face('pray')); play('harp'); }, '我們的義了': () => { play('rise'); bg(presence(9, -2.6, 0.4, 0).to(1, 1.6)); } }, { endHold: 2.6 }); await close();
}

export const SCENES = [milkAndHoney, hearOIsrael, atHomeAndOnTheWay, notYourOwnBuilding, doWhatIsRight, whenYourSonAsks];
