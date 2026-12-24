// 申命記第二十七章：四幕。墁上石灰 → 默默靜聽 → 兩座山上 → 阿們
import { Actor, P2, altarOn, bg, flash, lampV, later, people, petals, play, rig, setMood, tally, tween, tweenEnv, wait } from './kit.js';
import { faceEveryone, nameTag, showName } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, picture, pictureHeight } from './visions.js';
import { assembly } from './moab.js';
import { covenantArk } from './horeb.js';
import { twoMountains } from './heights.js';
import { buildFrom, highlight, sparkle, stones } from './deeds.js';

async function plasteredStones() {
  const camp = assembly({ ...SKY.dawn, stars: 0 }, { count: P2() ? 12 : 18, offset: 8, river: true, leaders: true }); await arrive(10, '走到摩西和長老那裡'); const stone = picture('plasterstone:1', 10, pictureHeight() - 0.4, { size: 4 }); await tell(1, 3, { '眾長老吩咐': () => { camp.voice.on = true; play('chime'); }, '過約旦河': 'splash', '幾塊大石頭': () => { bg(stone.form(1.2)); play('thud'); }, '寫在石頭上': 'light', '流奶與蜜': 'harp' }); await close(1);
  const hills = await changeScene(() => twoMountains({ ...SKY.gold }, { centre: 12, crowd: false }), { dark: 0.1 }); standBy(12); const rocks = stones([[9, 1.2], [11, 2], [13.4, 1.2], [15.2, 1.9], [17, 1.1]]); await tell(4, 6, { '以巴路山': () => { highlight({ p: { x: hills.ebal.p.x, z: -6 } }, 4); play('chime'); }, '築一座石壇': 'thud', '不可動鐵器': () => { glimpse('axehead', 12, pictureHeight() + 0.6, { size: 2.4, colour: '#a8b0c0' }); play('clang'); }, '沒有鑿過': 'low', '燔祭': 'light' }, { endHold: 0.3 });
  await buildFrom(rocks, '搬沒有鑿過的石頭，築一座壇', index => [[10.6, 0.8, -1.4], [12, 0.8, -1.4], [13.2, 0.8, -1.4], [11.2, 1.4, -1.4], [12.6, 1.4, -1.4]][index]); await wait(1.4); rocks.forEach(rock => rock.remove()); const altar = altarOn(12, -1.4); bg(altar.burn(1.2)); play('light'); const steles = [16.6, 18.4].map((x, index) => new Actor('plasterstone:' + (index + 1), x, -1.8, { scale: 0.86, birth: 0.001 }));
  await tell(7, 8, { '獻平安祭': 'harp', '歡樂': () => { petals(26, 12, 15); play('chime'); }, '明明地寫': () => { steles.forEach((stele, index) => later(index * 0.4, () => bg(stele.birth(1.2)))); play('rise'); sparkle(17.4, 2.6, -1.4, '#ffe2a0', 30); } }, { endHold: 2.6 }); await close();
}

async function beSilentAndListen() {
  const camp = assembly({ ...SKY.night, stars: 1.6 }, { fires: true, count: P2() ? 14 : 22, offset: 3, leaders: true, mood: 'night' }); camp.voice.on = false; await arrive(10, '安靜地走到眾人中間'); await tell(9, 10, { '默默靜聽': () => { setMood('sky'); camp.crowd.respond('down', 8); bg(tweenEnv({ stars: 2 }, 3));  }, '神的百姓了': () => { bg(camp.glory.to(1.4, 2.4)); play('light'); }, '聽從': 'harp', '今日所吩咐': 'chime' }, { hold: 1.2, endHold: 3 }); await close();
}

async function onTheTwoMountains() {
  const hills = twoMountains({ ...SKY.noon }, { centre: 10 }); await arrive(10, '走進兩座山中間的山谷'); const tribe = (group, names) => names.forEach((name, index) => later(index * 0.55, () => { const person = group[Math.min(group.length - 1, Math.floor(index * (group.length - 1) / names.length))]; showName(nameTag(person, name, 2.3 + (index % 2) * 0.66), 1.3); person.face('up'); play('pop'); }));
  await tell(11, 13, { '囑咐百姓': 'chime', '西緬': () => tribe(hills.blessing, ['西緬', '利未', '猶大', '以薩迦', '約瑟', '便雅憫']), '基利心山': () => { bg(hills.blessLight.to(1.6, 1.6)); petals(20, 6, 6); play('rise'); }, '流便': () => tribe(hills.curse, ['流便', '迦得', '亞設', '西布倫', '但', '拿弗他利']), '以巴路山': () => { play('thunder'); bg(tweenEnv({ hemiI: 1, keyI: 1.4, sat: 0.9 }, 2)); } });
  const levites = people([['priest', 9.2, -0.7, 'linen'], ['levi', 10.4, -0.9, 'linen'], ['eleazar', 11.6, -0.7, 'linen']], { birth: 1 }), ark = covenantArk(10.4, -2, { scale: 0.7 }); await tell(14, 14, { '高聲說': () => { levites.forEach(person => person.face('pray')); play('horn'); } }, { endHold: 2.4 }); await close(); return ark;
}

async function amen() {
  // 十二句，每一句全山谷答應一次「阿們」；畫面跟著每一句換
  const hills = twoMountains({ ...SKY.storm }, { centre: 10, mood: 'void' }), levites = people([['priest', 9.6, -0.6, 'linen'], ['levi', 10.8, -0.8, 'linen']]), all = [...hills.blessing, ...hills.curse], height = pictureHeight() + (P2() ? 1.4 : 1); levites.forEach(person => person.face('up')); await arrive(10, '站在兩座山中間'); let count = 0;
  const answer = () => { count++; faceEveryone(all, 'pray'); levites.forEach(person => person.face('down')); play('rumble'); play('chime'); [all[1], all[Math.floor(all.length / 2)], all.at(-2)].forEach((person, index) => later(index * 0.16, () => showName(nameTag(person, '阿們'), 1.5))); bg(tween(0.9, t => { rig.shake = 0.05 * (1 - t); flash.white = 0.08 * (1 - t); })); bg(tally('阿們', count - 1, count, '／12', 0.2)); later(2, () => { faceEveryone(all, 'down'); levites.forEach(person => person.face('up')); }); };
  const show = (name, options) => () => { glimpse(name, 10, height, { size: 2.8, seconds: 2.6, ...options }); play('low'); };
  await tell(15, 15, { '雕刻，或鑄造': show('carvedimage:silver!'), '在暗中設立': 'low', '阿們': answer }, { endHold: 1 }); await tell(16, 16, { '輕慢父母': show('human:elder:down:wool'), '阿們': answer }, { endHold: 1 }); await tell(17, 17, { '挪移鄰舍': show('landmark'), '阿們': answer }, { endHold: 1 }); await tell(18, 18, { '使瞎子': show('human:man:side:dim'), '阿們': answer }, { endHold: 1 });
  await tell(19, 19, { '寄居的': show('human:orphan:down:dim'), '阿們': answer }, { endHold: 1 }); bg(tweenEnv({ ...SKY.deepnight, stars: 0.3 }, 3)); const lamp = lampV(10.2, -1.4); await tell(20, 23, { '20:阿們': answer, '21:阿們': answer, '22:阿們': answer, '23:阿們': answer }, { hold: 1.1, endHold: 1 });
  await tell(24, 24, { '暗中殺人': 'low', '阿們': answer }, { endHold: 1 }); await tell(25, 25, { '受賄賂': show('pouch'), '阿們': answer }, { endHold: 1 }); bg(lamp.to?.(0, 1)); bg(tweenEnv({ ...SKY.mist, stars: 0 }, 3)); await tell(26, 26, { '不堅守遵行': show('tabletsbroken'), '言語的': () => { const steles = picture('tablets', 10, height, { size: 3.4 }); later(3, () => bg(steles.form(1.2))); }, '阿們': answer }, { endHold: 3.4 }); await close(2);
}

export const SCENES = [plasteredStones, beSilentAndListen, onTheTwoMountains, amen];
