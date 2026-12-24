// 申命記第十二章：四幕。各青翠樹下 → 往那裡去 → 不可吃血 → 不可照樣行
import { Actor, Beast, P2, bg, dustUp, field, fire, later, look, me, oaks, people, petals, play, setMood, tween, tweenEnv, veil } from './kit.js';
import { faceEveryone, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, setOut, tell, walkAndListen } from './narrate.js';
import { glimpse, picture, pictureHeight, skyPictures } from './visions.js';
import { assembly } from './moab.js';
import { inHands } from './land.js';
import { bonfire, village } from './town.js';
import { pilgrims, rejoice, sanctuary } from './sanctuary.js';
import { highlight, hold } from './deeds.js';


async function underEveryGreenTree() {
  field({ ...SKY.mist, place: 'mamre' }, { x0: -34, w: 110, hill: 1.6, n: 520, fl: 0.1, cr: 0, sun: null }); setMood('grief'); oaks([[-9, -5.6, 1.1, 2], [2, -7, 1.2, 1], [10.4, -5.8, 1.5, 3], [19, -6.8, 1.2, 2], [27, -5.8, 1.2, 1]]); const altar = new Actor('altar:2', 10.4, -2.8, { scale: 1 }), pillars = [6.6, 14.2].map(x => new Actor('pillar', x, -2.9, { scale: 0.95 })), poles = [8.2, 12.8].map(x => new Actor('asherah', x, -2.6, { scale: 1 })), workers = people([['man', 4.4, -0.4, 'ochre'], ['youth', 16.4, -0.6, 'moss']], { sp: 2.4 }); await arrive(10, '走到樹底下的高處');
  await tell(1, 4, { '1': 'low', '在高山': () => glimpse('mountain:ebal', 10, pictureHeight(), { size: 4 }), '各青翠樹下': 'wind', '都毀壞了': () => { play('thud'); workers.forEach(person => person.face('side', person.p.x > 10)); }, '拆毀他們的祭壇': () => { altar.setArt('rock:3'); dustUp(10.4, 3, 30); play('thud'); }, '打碎他們的柱像': () => pillars.forEach((item, index) => later(index * 0.4, () => { item.setArt('imagebroken'); dustUp(item.p.x, 2, 20); play('clang'); })), '用火焚燒': () => { const blaze = fire(8.2, -2.4, 0.8, 1.2, 0); bg(tween(1.2, t => { blaze.k = t; })); later(1.4, () => bg(veil(poles[0], 0.001, 1.4))); play('fire'); }, '砍下': () => { poles[1].setArt('asherahfallen'); play('crack'); }, '其名從那地方除滅': () => bg(tweenEnv({ ...SKY.morning }, 4)), '不可照他們': 'chime' }, { endHold: 2 }); await close();
}

async function thePlaceHeChooses() {
  const place = sanctuary({ ...SKY.gold }, { centre: 24, fireOn: true }), group = pilgrims(P2() ? 6 : 9, 0.6, { speed: 3.3 }); group.forEach((person, index) => person.follow(1.6 + index * 0.8)); await setOut(0); const offering = hold('basketwide', { scale: 0.56 });
  await walkAndListen([[9, '提著筐子往那裡去', 5, 6, { '立他名的居所': () => { play('light'); bg(place.glory.to(1.2, 2)); }, '十分取一': 'chime', '頭生的': 'sheep', '奉到那裡': 'step' }], [18.6, '走到祭壇前', 7, 9, { '家屬都可以吃': 'harp', '就都歡樂': () => { petals(20, me.p.x + 3, 13); play('chime'); }, '自己眼中看為正': 'low', '安息地': 'rise' }]]); bg(offering.give(19.6, 0.75, -0.6)); group.forEach((person, index) => { person.stay(); bg(walkTo(person, 18 + index * 1.3, -0.4 - (index % 3) * 0.6)); }); look(23, [6.1, 10, 8.2], { turn: 'side' }); skyPictures(23, { except: ['兒女', '別神'], limit: 6 });
  await tell(10, 14, { '約旦河': 'splash', '安然居住': 'harp', '一切美祭': () => bg(place.altar.burn(0.6)), '兒女、僕婢': () => faceEveryone(group, 'down'), '面前歡樂': () => { rejoice(group, { centre: 22 }); play('chime'); }, '看中的各處': 'low', '選擇的地方': () => { play('light'); bg(place.glory.to(1.8, 1.4)); } }, { endHold: 2.4 }); await close();
}

async function theLifeIsInTheBlood() {
  const homes = village({ ...SKY.dusk, place: 'hebron' }, { houses: 4, well: null, spacing: 7 }), blaze = bonfire(10.4, -1.6, 1.1), family = people([['father', 8, -1, 'ochre'], ['mother', 12.8, -1.2, 'teal'], ['boy', 7, -0.4, 'sky', 0.7], ['levi', 14, -0.8, 'linen'], ['stranger', 15.2, -1.2, 'ash']]), deer = [new Beast('deer', 18, -2.6, { sp: 1.2 }), new Beast('doe', 20, -3, { sp: 1.2 })]; new Actor('pot', 10.4, -1.5, { y: 1.5, scale: 0.8 }); homes.light(1); await arrive(10, '走到城裡的人家');
  await tell(15, 17, { '吃肉': () => { family.forEach(person => person.face('sit')); play('chime'); }, '羚羊與鹿': () => deer.forEach(beast => { highlight(beast, 3); beast.jump(); }), '不可吃血': 'low', '如同倒水': () => { play('splash'); const spill = new Actor('puddle:water', 7.6, 0.6, { scale: 0.8, birth: 0.001, shadow: false }); bg(spill.birth(1.2)); }, '不可在你城裡吃': () => family[0].face('side') });
  await tell(18, 21, { '所要選擇的地方': 'light', '歡樂': 'harp', '丟棄利未人': () => { highlight(family[3], 3); bg(walkTo(family[3], 11.8, -0.3, true)).then(() => family[3].face('sit')); }, '擴張你境界': 'rise', '離你太遠': 'step', '在你城裡吃': () => { inHands(family[1], 'bowl', { scale: 0.7 }); play('pop'); } });
  await tell(22, 28, { '血是生命': () => { glimpse('heart', 10, pictureHeight(), { size: 2.8, seconds: 4 }); play('heart'); bg(tweenEnv({ ...SKY.night, stars: 0.6 }, 4)); }, '24:倒在地上': 'splash', '可以得福': 'chime', '獻在耶和華': () => { play('fire'); bg(tween(1.4, t => { blaze.k = 1 + 0.6 * Math.sin(t * Math.PI); })); }, '永遠享福': () => { family.forEach(person => person.face('pray')); play('rise'); } }, { endHold: 2 }); await close();
}

async function notLikeThem() {
  const camp = assembly({ ...SKY.ember }, { count: P2() ? 12 : 18, offset: 8, mood: 'grief' }), sky = skyPictures(10, { except: ['兒女'] }); await arrive(10, '再聽摩西說'); await tell(29, 31, { '從你面前剪除': 'low', '陷入網羅': () => { tremble(camp.crowd.slice(0, 6)); play('low'); }, '照樣行': () => camp.crowd.respond('side', 3), '所憎嫌': () => { sky.on = false; sky.clear(); bg(tweenEnv({ ...SKY.deepnight, stars: 0 }, 2.4)); play('wind'); }, '甚至將自己的兒女': () => { camp.moses.face('glum'); camp.voice.on = false; camp.crowd.respond('glum', 7); play('low'); } }, { hold: 1 });
  await tell(32, 32, { '謹守遵行': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0.3 }, 4)); camp.moses.face('down'); play('harp'); bg(picture('scroll', 10, pictureHeight(), { size: 4 }).form(1.2)); }, '不可加添': 'thud', '也不可刪減': 'thud' }, { endHold: 2.6 }); await close();
}

export const SCENES = [underEveryGreenTree, thePlaceHeChooses, theLifeIsInTheBlood, notLikeThem];
