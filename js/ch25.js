// 申命記第二十五章：四幕。踹穀的牛 → 脫鞋之家 → 法碼升斗 → 亞瑪力
import { Actor, P2, bg, field, flash, fly, lampV, later, me, people, petals, play, presence, setMood, tally, tween, tweenEnv, vanish, veil, wait, wind } from './kit.js';
import { nameTag, showName, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, picture, pictureHeight } from './visions.js';
import { assembly } from './moab.js';
import { march } from './journey.js';
import { grainField, inHands, threshingFloor } from './land.js';
import { cityGate, passersBy, village } from './town.js';
import { approach, highlight, hold, reachEach, sparkle } from './deeds.js';

async function theTreadingOx() {
  const gate = cityGate({ ...SKY.dawn, stars: 0, place: 'salem' }, { centre: 10, elders: 2 }), judge = people([['judge', 8.6, -2.4, 'royal']])[0], pair = people([['man', 5.6, -0.6, 'dim'], ['merchant', 7, -0.9, 'plum']], { sp: 1.6 }); judge.face('down'); await arrive(10, '走到審判官面前');
  await tell(1, 3, { '定義人有理': () => { pair[0].face('down'); highlight(pair[0], 3); play('light'); }, '定惡人有罪': () => { pair[1].face('glum'); play('thud'); }, '伏在地上': () => { pair[1].face('bow'); play('low'); }, '四十下': () => { bg(tally('不可過', 0, 40, '下', 2)); play('clang'); }, '輕賤你的弟兄': () => { bg(walkTo(judge, 7.8, -1.6)).then(() => judge.face('down')); pair[1].face('down'); play('harp'); } }); await close(1);
  const floor = await changeScene(() => { grainField({ ...SKY.harvest }, { wheat: [[-12, 0], [22, 44]] }); return threshingFloor(11, -1.6, { oxen: 2 }); }, { dark: 0.1 }), farmer = people([['reaper', 6.6, -0.4, 'moss']], { sp: 1.6 })[0]; new Actor('grainheap', 15.8, -0.8, { scale: 0.9 }); farmer.face('side'); standBy(10);
  await tell(4, 4, { '踹穀的時候': () => { play('sheep'); highlight(floor.oxen[0], 5); }, '籠住牠的嘴': () => { floor.on = false; floor.oxen.forEach(ox => ox.jump?.()); sparkle(11, 1.4, -0.6, '#ffd860', 24); later(2, () => { floor.on = true; }); play('chime'); } }, { endHold: 0.4 }); const straw = hold('sheaf', { scale: 0.6 }); await approach(floor.oxen[0], '抓一把麥子給牛吃', 2.4); floor.on = false; straw.off(); const lucky = floor.oxen.reduce((best, ox) => Math.hypot(ox.p.x - me.p.x, ox.p.z - me.p.z) < Math.hypot(best.p.x - me.p.x, best.p.z - me.p.z) ? ox : best); bg(fly(straw, () => [lucky.p.x, 1, lucky.p.z + 0.4], 0.7, 0.8).then(() => { straw.remove(); sparkle(lucky.p.x, 1.6, lucky.p.z + 0.4, '#ffd860', 24); play('sheep'); })); await wait(2.6); await close(); return gate;
}

async function theHouseOfTheUnsandalled() {
  village({ ...SKY.dusk, place: 'ephrath' }, { houses: 3, well: null, spacing: 8.4 }); const widow = people([['widow', 9.6, -1, 'ash']], { sp: 1.4 })[0], brother = people([['man', 12.4, -1.2, 'ochre']], { sp: 1.4 })[0], stone = new Actor('headstone', 6.8, -2, { scale: 0.9 }); widow.face('glum'); brother.face('side', true); await arrive(10, '走到那一家');
  await tell(5, 6, { '死了一個': () => { highlight(stone, 4, '#c8d4ff'); play('low'); }, '弟兄的本分': () => { brother.face('down'); play('harp'); }, '長子必歸': () => { glimpse('human:boy:down:sky', 10, pictureHeight() - 0.6, { size: 2.2 }); play('light'); }, '免得他的名': 'chime' }); await close(1);
  await changeScene(() => cityGate({ ...SKY.morning }, { centre: 11, elders: 3 }), { dark: 0.1 }); const woman = people([['widow', 5.4, -0.8, 'plum']], { sp: 1.6 })[0], man = people([['man', 14.6, -0.4, 'ochre']], { sp: 1.6 })[0], shoe = new Actor('shoeoff', 9.8, 0.3, { scale: 0.7, birth: 0.001 }); standBy(10); await tell(7, 10, { '到城門長老': () => { bg(walkTo(woman, 8.2)); play('step'); }, '召那人來': () => { bg(walkTo(man, 10, -0.8, true)); play('step'); }, '不願意': () => { man.face('up'); play('low'); }, '脫了他的鞋': () => { man.face('glum'); bg(shoe.birth(0.8)); play('thud'); }, '家室的': () => { woman.face('down'); play('harp'); }, '脫鞋之家': () => { showName(nameTag(man, '脫鞋之家'), 3.4); play('clang'); } }); await close(1);
  // 第 11、12 節只有燈和經文
  const lamp = await changeScene(() => { field({ ...SKY.deepnight, place: 'ephrath' }, { x0: -34, w: 90, hill: 0.8, n: 200, fl: 0, cr: 0, moon: [0.1, 0.32] }); setMood('grief'); return lampV(10, -1.6); }, { dark: 0.1 }); standBy(10); await tell(11, 12, { '二人爭鬥': 'low', '砍斷': () => { bg(tween(1.6, t => { flash.black = 0.4 * Math.sin(t * Math.PI); })); play('low'); }, '不可顧惜': 'wind' }, { endHold: 2 }); await close(); return lamp;
}

async function honestWeights() {
  field({ ...SKY.noon, place: 'bethel' }, { x0: -34, w: 100, hill: 0.8, n: 360, fl: 0.06, cr: 0, sun: [0.12, 0.3] }); setMood('city'); [3, 10.4, 17.8].forEach((x, index) => { new Actor('stall', x, -3.4 - (index % 2) * 0.4, { scale: 1 }); new Actor(['sack:1', 'jar', 'basketwide'][index], x + 1.8, -2, { scale: 0.76 }); }); [[-2, 2], [7, 5], [14.6, 3], [22, 6]].forEach(([x, kind]) => new Actor('house:' + kind, x, -7.4, { scale: 0.94 })); passersBy([['woman', 4, -1.6, 'rose'], ['elder', 16, -1.8, 'wool'], ['youth', 19, -1.5, 'sky']]);
  const seller = people([['merchant', 10.4, -2.2, 'teal']])[0], buyer = people([['mother', 8.2, -1.2, 'rose']], { sp: 1.4 })[0], scale = new Actor('scales:tilt', 11.8, -1.2, { scale: 0.86 }), big = new Actor('weights', 6.6, 0.4, { scale: 0.7 }); seller.face('down'); buyer.face('side'); await arrive(10, '走進市集'); const cups = picture('measures', 10, pictureHeight() + 0.4, { size: 3 });
  await tell(13, 14, { '兩樣的法碼': () => { highlight(big, 4); play('clang'); }, '兩樣的升斗': () => { bg(cups.form(1)); play('low'); later(3.4, () => bg(cups.fade(1))); } }, { endHold: 0.3 }); await reachEach([big], '把假的那一份法碼拿掉', weight => { sparkle(weight.p.x, 1.4, weight.p.z, '#ff9080'); play('thud'); bg(veil(weight, 0.001, 0.5).then(() => weight.remove())); }, 1.3); scale.setArt('scales:even'); highlight(scale, 5); play('chime'); const sky = picture('scales:even', 10, pictureHeight() + 0.4, { size: 3.4 });
  await tell(15, 16, { '公平的法碼': () => { bg(sky.form(1.2)); play('light'); }, '公平的升斗': 'chime', '日子就可以長久': () => { petals(20, 10, 14); play('harp'); }, '所憎惡': 'low' }, { endHold: 2.4 }); await close();
}

async function rememberAmalek() {
  // 走在隊伍最後面的人
  const column = march({ ...SKY.dust, place: 'paran' }, { count: P2() ? 9 : 14, animals: ['donkey', 'goat'], start: 6, speed: 1, cloud: false }), stragglers = people([['crone', 5.4, -0.4, 'wool'], ['elder', 4.2, -0.7, 'dim'], ['orphan', 3.2, -0.2, 'dim', 0.7]], { sp: 0.7 }); inHands(stragglers[0], 'staff', { scale: 0.7 }); const raiders = people([['enemy', -8, -2.2, 'ash'], ['enemy', -9.6, -2.6, 'ash'], ['enemy', -11, -2.1, 'ash']], { sp: 2.6 }); stragglers.forEach(person => { person.rest = ['glum', false]; }); await arrive(10, '走到落在最後面的人旁邊', { from: 0, mark: 6 });
  await tell(17, 18, { '出埃及的時候': 'step', '亞瑪力人': () => { raiders.forEach((person, index) => bg(walkTo(person, 1.4 - index * 1, person.p.z))); play('low'); showName(nameTag(raiders[0], '亞瑪力'), 3); }, '疲乏困倦': () => { stragglers.forEach(person => person.face('sit')); play('wind'); }, '儘後邊軟弱的人': () => { bg(tween(1.8, t => { flash.black = 0.5 * Math.sin(t * Math.PI); })); wind(40); play('rumble'); later(1.6, () => raiders.forEach(person => bg(vanish(person, 1)))); }, '不敬畏': 'thunder' }); column.stop?.('side'); await close(1);
  await changeScene(() => assembly({ ...SKY.night }, { fires: true, count: P2() ? 12 : 18, offset: 3, mood: 'night' }), { dark: 0.1 }); standBy(10); await tell(19, 19, { '不被四圍': 'light', '享平安': () => { bg(presence(10, -3, 0.5, 10).to(1.2, 2)); play('harp'); }, '塗抹了': () => { wind(40); play('wind'); }, '不可忘記': () => { bg(tweenEnv({ stars: 1.8 }, 2)); play('rise'); } }, { endHold: 2.8 }); await close();
}

export const SCENES = [theTreadingOx, theHouseOfTheUnsandalled, honestWeights, rememberAmalek];
