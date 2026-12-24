// 申命記第三十一章：六幕。一百二十歲 → 約書亞 → 念給他們聽 → 雲柱 → 一篇歌 → 約櫃旁
import { Actor, P, P2, bg, carry, field, fly, glow, lampV, later, people, petals, play, presence, setMood, tally, tween, tweenEnv } from './kit.js';
import { faceEveryone, israelites, walkTo } from './troupe.js';
import { giveStaff, pillar } from './signs.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, sway, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { assembly, tentsBehind } from './moab.js';
import { covenantArk } from './horeb.js';
import { inHands } from './land.js';
import { sanctuary } from './sanctuary.js';
import { highlight, sparkle } from './deeds.js';


async function aHundredAndTwenty() {
  // 清早，摩西拄著杖，慢慢走到眾人面前；約旦河就在後面
  const camp = assembly({ ...SKY.dawn, stars: 0.3 }, { count: P2() ? 12 : 18, offset: 5, river: true, leaders: false, standing: false }), moses = camp.moses; camp.voice.on = false; moses.p.x = 16; moses.sp = 0.9; moses.face('side', true); await arrive(10, '清早，走到眾人中間'); bg(walkTo(moses, 10, moses.p.z, true)).then(() => moses.face('down'));
  await tell(1, 2, { '一百二十歲': () => { bg(tally('摩西', 80, 120, '歲', 3)); play('harp'); }, '不能照常出入': 'low', '不得過這約旦河': () => { moses.face('up'); play('low'); } }); await tell(3, 6, { '引導你們過去': () => { moses.face('down'); bg(camp.glory.to(1, 2)); play('light'); }, '約書亞必': 'chime', '西宏與噩': 'low', '剛強壯膽': () => { camp.crowd.respond('up', 6); bg(tweenEnv({ ...SKY.gold, stars: 0 }, 5)); play('rise'); }, '不撇下你': () => { bg(camp.glory.to(2, 2)); play('harp'); } }, { endHold: 2.8 }); await close();
}

async function beStrongJoshua() {
  // 在眾人眼前，把手按在約書亞頭上
  field({ ...SKY.noon, place: 'moabplain' }, { x0: -34, w: 110, hill: 0.8, n: 620, fl: 0.16, cr: 0.02, sun: [0.12, 0.3] }); setMood('light'); tentsBehind(10, { count: 6 }); const moses = giveStaff(people([['moses', 9.4, -1.2, 'fine']], { sp: 1.4 })[0]), joshua = people([['joshua', 14, -1.2, 'moss']], { sp: 1.8 })[0], crowdLeft = israelites(P2() ? 3 : 6, P2() ? 5 : 2.6, { spacing: 0.94, z: -2.6 }), crowdRight = israelites(P2() ? 4 : 7, 12.4, { spacing: 0.94, z: -2.8, offset: 6 }); [...crowdLeft, ...crowdRight].forEach(person => person.face('down')); await arrive(10, '走到摩西旁邊');
  await tell(7, 7, { '召了約書亞來': () => { bg(walkTo(joshua, 10.8, -1.1, true)).then(() => joshua.face('bow')); moses.face('side'); play('step'); }, '剛強壯膽': () => { bg(presence(10.4, -2, 0.55, 10).to(1.6, 2)); sparkle(10.8, 1.8, -0.9, '#ffe2a0', 30); play('light'); }, '和這百姓一同': () => faceEveryone([...crowdLeft, ...crowdRight], 'up'), '承受那地': 'rise' });
  await tell(8, 8, { '在你前面行': () => { joshua.face('side'); const light = presence(12, -1.4, 0.5, 6); bg(light.to(1.4, 1)); bg(tween(4, t => { light.x = 12 + t * 7; })); play('harp'); }, '與你同在': () => { joshua.face('up'); highlight(joshua, 5); }, '不要懼怕': 'light', '不要驚惶': () => { joshua.face('down'); moses.face('down'); play('rise'); } }, { endHold: 3 }); await close();
}

async function readItToThemAll() {
  // 摩西把律法寫出來，交給抬約櫃的人
  field({ ...SKY.gold, place: 'moabplain' }, { x0: -34, w: 100, hill: 0.8, n: 420, fl: 0.08, cr: 0, sun: [0.12, 0.16] }); setMood('land'); new Actor('tent:1', 6.4, -4, { scale: 1.1 }); const moses = people([['moses', 8, -1.2, 'fine']], { sp: 1.2 })[0], book = new Actor('scroll', 9, -0.6, { y: 1, scale: 0.7, sink: 0, birth: 0.001 }), ark = covenantArk(14, -2.2, { scale: 0.76 }), priests = people([['priest', 11.6, -1, 'linen'], ['eleazar', 12.8, -1.3, 'linen'], ['elder', 15.8, -1, 'wool']], { sp: 1.6 }); moses.face('sit'); await arrive(10, '走到正在寫字的摩西旁邊');
  await tell(9, 9, { '將這律法寫出來': () => { bg(book.birth(2)); for (let index = 0; index < 8; index++) later(index * 0.3, () => sparkle(8.4 + index * 0.16, 2, -0.4, '#ffe9b0', 4)); play('light'); }, '交給抬': () => { moses.face('side'); bg(walkTo(priests[0], 10.6, -0.9, true)); bg(fly(book, () => [10.9, 1.2, -0.7], 1.2, 0.8)); play('chime'); }, '眾長老': () => highlight(priests[2], 2.6) }); await close(1);
  // 住棚節的夜裡，念給每一個人聽
  await changeScene(() => { field({ ...SKY.night, place: 'goodland' }, { x0: -34, w: 110, hill: 0.8, n: 520, fl: 0.12, cr: 0.02, moon: [0.12, 0.34] }); setMood('rest'); [2.6, 7.6, 12.6, 17.6].forEach((x, index) => new Actor('booth', x, -4.2 - (index % 2) * 0.8, { scale: 1.2 })); }, { dark: 0.1 }); const reader = people([['priest', 10, -2, 'linen']])[0], lights = [8.4, 11.6].map(x => lampV(x, -2.2)), listeners = people([['man', 5.8, -0.7, 'ochre'], ['woman', 7, -0.4, 'teal'], ['boy', 8.2, -0.2, 'sky', 0.7], ['girl', 9.3, -0.1, 'rose', 0.7], ['stranger', 12, -0.3, 'ash'], ['widow', 13.2, -0.6, 'plum'], ['elder', 14.4, -0.8, 'wool']]); glow(10, 4, 0.6, () => 1, { c: '#ffb860', dist: 17, k: 15 }); listeners.forEach(person => person.face('up')); reader.face('down'); inHands(reader, 'scroll', { scale: 0.36, dx: 0, dy: 0.55 }); standBy(10);
  await tell(10, 11, { '每逢七年': () => { bg(tally('第', 1, 7, '年', 2)); play('chime'); }, '住棚節': () => petals(20, 10, 14), '念給他們聽': () => { highlight(reader, 5); play('light'); } }); await tell(12, 13, { '男、女、孩子': () => [0, 1, 2, 3].forEach((index, order) => later(order * 0.4, () => { highlight(listeners[index], 2.4); play('pop'); })), '寄居的': () => { highlight(listeners[4], 3); play('chime'); }, '學習敬畏': 'harp', '兒女得以聽見': () => { [2, 3].forEach(index => { listeners[index].face('pray'); highlight(listeners[index], 4); }); play('rise'); } }, { endHold: 2.8 }); await close(); return [ark, lights];
}

async function theCloudAtTheDoor() {
  const place = sanctuary({ ...SKY.dusk, place: 'moabplain' }, { centre: 11, fireOn: false, priests: 0 }), moses = giveStaff(people([['moses', 4, -0.9, 'fine']], { sp: 1.2 })[0]), joshua = people([['joshua', 2.8, -0.7, 'moss']], { sp: 1.2 })[0], cloud = pillar(11, -3.6, { width: 3.4, height: 16, y: 0.6, heat: 0 }); await arrive(10, '走到會幕前面');
  await tell(14, 15, { '死期臨近': 'low', '約書亞來': () => { bg(walkTo(moses, 10.4, -1.6)).then(() => moses.face('up')); bg(walkTo(joshua, 11.8, -1.5)).then(() => joshua.face('up')); play('step'); }, '站在會幕裡': 'chime', '雲柱中顯現': () => { bg(cloud.to(1, 3)); bg(place.glory.to(2, 3)); play('light'); }, '停在會幕門以上': () => { moses.face('bow'); joshua.face('bow'); play('harp'); } }, { hold: 1 });
  await tell(16, 18, { '和你列祖同睡': () => { moses.face('up'); bg(tweenEnv({ ...SKY.night, stars: 1.2, keyI: 1 }, 5)); play('harp'); }, '離棄我': 'low', '掩面不顧': () => { bg(place.glory.to(0.5, 3)); bg(cloud.to(0.55, 3)); play('low'); }, '不在我們中間': 'wind', '18:掩面不顧': () => { bg(place.glory.to(0.2, 3)); play('low'); } }, { endHold: 2.8 }); await close();
}

async function aSongToRemember() {
  // 帳棚裡一盞燈，一個人寫歌；天亮時孩子已經會唱了
  field({ ...SKY.deepnight, place: 'moabplain' }, { x0: -34, w: 100, hill: 0.8, n: 260, fl: 0.03, cr: 0, moon: [-0.12, 0.32] }); setMood('night'); new Actor('tent:2', 9.4, -3.8, { scale: 1.24 }); const moses = people([['moses', 10.8, -1.2, 'fine']], { sp: 1.2 })[0], page = new Actor('scroll', 12, -0.7, { y: 1, scale: 0.6, sink: 0 }), lamp = lampV(13.2, -1.3); glow(12.4, 3.4, 0.8, () => lamp.k, { c: '#ffb868', dist: 12, k: 12 }); moses.face('sit'); await arrive(10, '夜裡還有一盞燈亮著，走過去'); const notes = colour => P().burst(12, (_, random) => ({ x: 11 + random() * 2, y: 1.6, z: -0.6, vx: (random() - 0.5) * 0.8, vy: 0.7 + random() * 0.6, life: 4, size: 0.08, color: colour, bright: 1.5, sw: 1.2 }));
  await tell(19, 21, { '寫一篇歌': () => { notes('#ffe2a0'); play('harp'); }, '流奶與蜜': () => { const good = pictureRow(['milkbowl', 'honeycomb'], 10, pictureHeight(), { size: 2.2 }); good.show(); later(4, () => good.hide()); }, '背棄我的約': 'low', '必念誦不忘': () => { notes('#ffd0a0'); play('harp'); }, '意念我都知道': 'heart' }); await close(1);
  await changeScene(() => { field({ ...SKY.dawn, stars: 0, place: 'moabplain' }, { x0: -34, w: 100, hill: 0.8, n: 620, fl: 0.2, cr: 0.02, sun: [0.12, 0.1] }); setMood('light'); tentsBehind(10, { count: 6 }); }, { dark: 0.1 }); const teacher = people([['moses', 10, -1.8, 'fine']])[0], singers = people([['boy', 7, -0.4, 'sky', 0.7], ['girl', 8.2, -0.2, 'rose', 0.7], ['youth', 9.4, -0.1, 'moss', 0.9], ['girl', 10.8, -0.1, 'teal', 0.72], ['boy', 12, -0.3, 'ochre', 0.7], ['mother', 13.2, -0.6, 'plum']]), joshua = people([['joshua', 14.8, -1.4, 'moss']])[0]; standBy(10); await tell(22, 23, { '寫了一篇歌': () => { faceEveryone(singers, 'pray'); sway(singers, 0.05); P().burst(26, (_, random) => ({ x: 7 + random() * 6.4, y: 1.4, z: 0, vx: (random() - 0.5) * 0.6, vy: 0.7 + random() * 0.6, life: 4.6, size: 0.08, color: '#ffe2a0', bright: 1.4, sw: 1.2 })); play('harp'); }, '囑咐嫩的兒子': () => { joshua.face('up'); highlight(joshua, 5); play('chime'); }, '剛強壯膽': 'light', '與你同在': () => { bg(presence(14.8, -2, 0.5, 8).to(1.4, 2)); play('rise'); } }, { endHold: 2.8 }); await close(); return [teacher, page];
}

async function besideTheArk() {
  field({ ...SKY.gold, place: 'moabplain' }, { x0: -34, w: 100, hill: 0.8, n: 420, fl: 0.08, cr: 0, sun: [-0.12, 0.14] }); setMood('light'); tentsBehind(10, { count: 5 }); const ark = covenantArk(13, -1.8, { scale: 0.96 }), moses = people([['moses', 7.4, -1, 'fine']], { sp: 1.2 })[0], levites = people([['levi', 9.4, -1.2, 'linen'], ['priest', 15.6, -1.2, 'linen']], { sp: 1.4 }), book = carry('bookroll', moses, 0.36, 0.7, { scale: 0.8, sink: 0 }); moses.face('side'); await arrive(10, '走到約櫃前面');
  await tell(24, 26, { '寫在書上': () => { highlight(moses, 4); play('light'); }, '抬耶和華約櫃': () => { levites[0].face('side', true); play('step'); }, '約櫃旁': () => { book.off(); bg(fly(book, () => [9.8, 1.4, -1], 0.9, 0.6).then(() => Promise.all([walkTo(levites[0], 11.2, -1.1), fly(book, () => [11.9, 0.9, -1.4], 1.4, 0.5)])).then(() => { sparkle(12, 1.8, -1.4, '#ffe2a0', 30); play('chime'); })); }, '見證以色列人': () => { bg(presence(12.6, -2.4, 0.5, 8).to(1.2, 2)); play('harp'); } });
  await tell(27, 29, { '硬著頸項': 'low', '何況我死後': () => { moses.face('glum'); play('low'); }, '眾長老和官長': () => { const elders = people([['elder', 1, -0.4, 'wool'], ['officer', 0, -0.8, 'clay'], ['elder', 20, -0.6, 'plum'], ['judge', 21, -0.4, 'royal']], { sp: 2.4 }); elders.forEach((person, index) => bg(walkTo(person, [5.8, 4.6, 16.8, 17.8][index], person.p.z, index > 1))); play('horn'); }, '全然敗壞': 'low', '惹他發怒': 'wind' }); await close(1);
  const camp = await changeScene(() => assembly({ ...SKY.ember }, { count: P2() ? 16 : 24, offset: 2, fires: true, river: true }), { dark: 0.1 }); standBy(10); await tell(30, 30, { '這一篇歌': () => { camp.moses.face('pray'); play('harp'); P().burst(30, (_, random) => ({ x: 7 + random() * 6, y: 2.4, z: -1, vx: (random() - 0.5) * 0.8, vy: 0.8 + random() * 0.6, life: 5, size: 0.09, color: '#ffe2a0', bright: 1.5, sw: 1.2 })); }, '全會眾聽': () => { camp.crowd.respond('up', 6); play('rise'); } }, { endHold: 3 }); await close(2); return ark;
}

export const SCENES = [aHundredAndTwenty, beStrongJoshua, readItToThemAll, theCloudAtTheDoor, aSongToRemember, besideTheArk];
