// 申命記第十六章：四幕。逾越節 → 七七節 → 住棚節 → 至公至義
import { Actor, P2, age, altarOn, bg, carry, field, flash, fly, glow, lampV, later, people, petals, play, setMood, tally, tween, tweenEnv, veil } from './kit.js';
import { faceEveryone } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, picture, pictureHeight } from './visions.js';
import { PLACES_ON_MAP, mapOfCanaan } from './landmap.js';
import { grainField, inHands, reapers, sheaves, spreadOut } from './land.js';
import { cityGate } from './town.js';
import { pilgrims, rejoice, sanctuary } from './sanctuary.js';
import { highlight, reachEach, sparkle } from './deeds.js';


async function passover() {
  // 夜裡出埃及：門框上的血、急忙吃的無酵餅
  field({ ...SKY.deepnight, place: 'goshen' }, { x0: -34, w: 120, hill: 0.3, n: 320, fl: 0.06, cr: 0, moon: [-0.1, 0.34] }); setMood('night'); [4, 12, 20, 28].forEach((x, index) => new Actor('doorway:marked', x, -4.4 - (index % 2) * 0.5, { scale: 1 })); const family = people([['father', 9, -0.8, 'ochre'], ['mother', 10.4, -1.1, 'teal'], ['boy', 11.6, -0.5, 'sky', 0.7], ['elder', 7.8, -1.1, 'wool']], { sp: 2.6 }); family.forEach(person => carry('staff', person, 0.42, 0.1, { scale: person.kind === 'boy' ? 0.5 : 0.76, sink: 0 })); await arrive(10, '走進那一夜');
  await tell(1, 3, { '亞筆月': () => bg(tweenEnv({ stars: 1.6 }, 2)), '守逾越節': () => { play('light'); [4, 12].forEach(x => sparkle(x, 3, -4, '#ff9080')); }, '夜間領你出埃及': 'step', '牛群羊群': 'sheep', '有酵的餅': 'low', '無酵餅': () => { family.forEach(person => inHands(person, 'bread', { scale: 0.7, dx: -0.36 })); play('chime'); }, '急忙出了埃及': () => { family.forEach((person, index) => { person.rest = ['side', false]; bg(person.go(person.p.x + 2.4 - index * 0.2, person.p.z)); }); play('step'); }, '一生一世記念': () => { glimpse('heart', 10, pictureHeight(), { size: 2.4 }); play('harp'); } }); await close(1);
  const place = await changeScene(() => sanctuary({ ...SKY.dusk }, { centre: 11 }), { dark: 0.1 }), guests = pilgrims(P2() ? 5 : 8, 7.4, { laden: false }); standBy(10); await tell(4, 8, { '不可見麵酵': 'low', '獻逾越節的祭': 'light', '日落的時候': () => { bg(tweenEnv({ ...SKY.night, stars: 0.8 }, 4)); bg(place.altar.burn(1)); play('fire'); }, '烤了吃': () => { guests.forEach(person => person.face('sit')); play('fire'); }, '次日早晨': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0 }, 3)); faceEveryone(guests, 'side', true); play('chime'); }, '無酵餅六日': () => bg(tally('吃無酵餅', 0, 6, '日', 2)), '第七日': () => { bg(tally('', 6, 7, '日', 0.4)); faceEveryone(guests, 'pray'); play('harp'); } }, { endHold: 2.2 }); await close();
}

async function weeks() {
  const wheat = grainField({ ...SKY.harvest }, { wheat: [[2, 34]] }), workers = reapers([[6.4, -1.4], [9.4, -1.8], [12.6, -1.3]]); await arrive(10, '走進開鐮的麥田'); const bundles = []; await tell(9, 9, { '計算七七日': () => { bg(tally('從開鐮算起', 0, 49, '日', 5)); play('harp'); }, '開鐮收割': () => { play('clang'); wheat.filter(stand => stand.p.x > 4 && stand.p.x < 16).forEach((stand, index) => later(index * 0.14, () => { stand.setArt('stubble'); stand.mesh.scale.setScalar(0.9); if (index % 4 === 0) bundles.push(...sheaves([[stand.p.x, -1 + (index % 3) * 0.6, 0.7]])); })); } }); await reachEach(bundles.slice(0, 3), '拿幾捆作甘心祭', bundle => { sparkle(bundle.p.x, 1.6, bundle.p.z); bundle.remove(); }, 1.3); await close(1);
  const place = await changeScene(() => sanctuary({ ...SKY.morning }, { centre: 11 }), { dark: 0.1 }), guests = people([['father', 7.6, -0.4, 'ochre'], ['mother', 8.8, -0.8, 'teal'], ['steward', 10, -0.3, 'dim'], ['levi', 11.2, -0.8, 'linen'], ['stranger', 12.4, -0.3, 'ash'], ['orphan', 13.4, -0.6, 'dim', 0.7], ['widow', 14.4, -0.3, 'plum']]); inHands(guests[0], 'sheaf', { scale: 0.6 }); standBy(10);
  await tell(10, 12, { '甘心祭': () => { play('light'); bg(place.altar.burn(0.8)); }, '兒女、僕婢': () => highlight(guests[2], 2.4), '利未人': () => highlight(guests[3], 2.4), '寄居的': () => highlight(guests[4], 2.4), '孤兒寡婦': () => guests.slice(5).forEach(person => highlight(person, 2.4)), '面前歡樂': () => { rejoice(guests, { centre: 11 }); bg(place.glory.to(1.4, 1.4)); }, '作過奴僕': 'low', '這些律例': 'chime' }, { endHold: 2.4 }); await close(); return workers;
}

async function booths() {
  field({ ...SKY.night, place: 'goodland' }, { x0: -34, w: 110, hill: 0.8, n: 620, fl: 0.24, cr: 0.03, moon: [0.12, 0.34] }); setMood('rest'); const huts = [3.4, 8.6, 13.8, 19, 24.2].map((x, index) => new Actor('booth', x, -3.8 - (index % 2) * 0.8, { scale: 1.2 })), lamps = [6, 11.2, 16.4].map(x => lampV(x, -2.4)), guests = people([['father', 7.4, -1.2, 'ochre'], ['mother', 8.8, -1.6, 'teal'], ['girl', 9.6, -0.8, 'rose', 0.7], ['levi', 11, -1.4, 'linen'], ['stranger', 12.4, -1, 'ash'], ['widow', 13.6, -1.4, 'plum'], ['orphan', 14.6, -0.9, 'dim', 0.7]]); glow(10.6, 3.6, 0.4, () => 1, { c: '#ffb060', dist: 20, k: 26 }); await arrive(10, '走到樹枝搭的棚中間');
  await tell(13, 15, { '禾場的穀': () => { spreadOut([['grainheap', 5.6, -0.8, 0.7], ['wineskin', 6.6, -0.5, 0.8], ['basketwide', 15.8, -0.7, 0.8]]); play('pop'); }, '住棚節七日': () => { bg(tally('住棚', 0, 7, '日', 2.6)); play('chime'); }, '都要歡樂': () => { age(); rejoice(guests, { centre: 10.6 }); }, '守節七日': 'harp', '非常地歡樂': () => { play('rise'); petals(36, 10.6, 16); bg(tweenEnv({ stars: 1.8 }, 2)); } }); await close(1);
  // 一年三次
  const { hebron, shechem } = PLACES_ON_MAP, map = await changeScene(() => mapOfCanaan([[35.1, 32.7], [35.25, 32.3], [35.22, 31.95]], { sky: SKY.gold, travellers: 5, names: {} }), { dark: 0.1 }); bg(map.to(1, 9)); await tell(16, 17, { '除酵節': () => { map.shine([[35.22, 31.9]]); play('chime'); }, '七七節': () => { map.shine([hebron]); play('chime'); }, '住棚節': () => { map.shine([shechem]); play('chime'); }, '一年三次': () => bg(tally('一年', 0, 3, '次', 1.2)), '空手朝見': () => { age(); play('low'); }, '奉獻禮物': 'rise' }, { endHold: 2 }); await close(); return [huts, lamps];
}

async function justiceAndOnlyJustice() {
  const gate = cityGate({ ...SKY.morning }, { centre: 10, elders: 3 }), pair = people([['man', 5.4, -0.6, 'dim'], ['merchant', 6.6, -0.9, 'royal']], { sp: 1.8 }), height = pictureHeight() + (P2() ? 0.8 : 0.8), scales = picture('scales:tilt', 10, height, { size: 3 }); await arrive(10, '走到城門口的審判官那裡');
  await tell(18, 20, { '審判官和官長': () => { gate.elders.forEach(person => { person.face('down'); highlight(person, 2.6); }); play('chime'); }, '公義的審判': 'light', '屈枉正直': () => { bg(scales.form(1)); play('low'); }, '受賄賂': () => { const purse = new Actor('pouch', 6.6, 0.2, { scale: 0.9 }); bg(fly(purse, () => [12, 0.9, -1.8], 0.9, 1.4)); play('clang'); later(3, () => bg(fly(purse, () => [4, 0.9, 0.4], 0.8, 1).then(() => purse.remove()))); }, '眼變瞎': () => { bg(tween(1, t => { flash.black = 0.4 * Math.sin(t * Math.PI); })); play('low'); }, '至公至義': () => { scales.shape.setArt('scales:even'); play('rise'); sparkle(10, height + 1.4, -2.8); }, '存活': 'harp' });
  bg(scales.fade(1)); const altar = altarOn(5.6, -2.2), post = new Actor('asherah', 8, -2.4, { scale: 0.9, birth: 0.001 }), pillar1 = new Actor('pillar', 3.4, -2.6, { scale: 0.8, birth: 0.001 }); await tell(21, 22, { '築壇': () => { bg(altar.burn(1)); play('light'); }, '作為木偶': () => { bg(post.birth(1)); later(1.6, () => { bg(veil(post, 0.001, 1)); play('thud'); }); }, '設立柱像': () => { bg(pillar1.birth(1)); later(1.6, () => { bg(veil(pillar1, 0.001, 1)); play('thud'); }); }, '恨惡': 'low' }, { endHold: 2 }); await close();
}

export const SCENES = [passover, weeks, booths, justiceAndOnlyJustice];
