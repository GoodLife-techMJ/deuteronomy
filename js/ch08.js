// 申命記第八章：四幕。四十年 → 那地有 → 心高氣傲 → 誰給的力量
import { Actor, Beast, P2, R, age, bg, face, field, flocks, look, onUpdate, people, petals, plant, play, presence, rain, ripple, setMood, tally, tween, tweenEnv, until, veil, waterfall } from './kit.js';
import { faceEveryone, israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, each, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { tentsBehind } from './moab.js';
import { grainField, openLand } from './land.js';
import { village } from './town.js';
import { highlight, reachEach, sparkle } from './deeds.js';

async function fortyYears() {
  // 清早的曠野：地上有嗎哪，旅人一起撿
  field({ ...SKY.dawn, place: 'paran' }, { x0: -34, w: 110, hill: 1.3, n: 90, fl: 0, cr: 0, sun: [0.12, 0.08] }); setMood('dust'); tentsBehind(12, { count: 5 }); plant([[-9, -5.4, 'rock:1', 0.9], [27, -5.6, 'olive']]); const family = people([['father', 8.6, -1, 'ochre'], ['mother', 11.4, -1.2, 'teal'], ['boy', 9.8, -0.4, 'sky', 0.7], ['girl', 12.6, -0.6, 'rose', 0.7]]); family.forEach(person => person.face('glum')); await arrive(10, '走到帳棚外面');
  await tell(1, 2, { '四十年': () => { bg(tally('曠野', 0, 40, '年', 4)); play('harp'); }, '苦煉你': 'wind', '心內如何': () => { age(); play('heart'); } }); const flakes = Array.from({ length: 9 }, (_, index) => new Actor('bread', 5.6 + index * 1.15, 0.4 + (index * 0.618 % 1) * 2.2, { scale: 0.42, birth: 0.001 })); each(flakes, 0.12, flake => bg(flake.birth(0.8))); rain(26, () => ({ x: 4 + R() * 12, y: 6, z: -2 + R() * 4, vy: -1.6, life: 3.4, size: 0.05, color: '#fff6e0', bright: 1.2, floor: 0.8 })); play('chime'); let eaten = false;
  bg(tell(3, 3, { '任你飢餓': 'low', '嗎哪': () => { family.forEach(person => person.face('bow')); play('light'); }, '不是單靠食物': 'harp', '口裡所出的': () => { family.forEach(person => person.face('up')); play('rise'); bg(presence(10, -2.6, 0.5, 8).to(1.2, 2)); } }).then(() => { eaten = true; })); await reachEach(flakes.slice(0, 6), '撿起今天的嗎哪', flake => { sparkle(flake.p.x, 1, flake.p.z, '#fff0c8', 8); flake.remove(); }, 1); await until(() => eaten); look(10, [6.1, 10, 8.2], { turn: 'side' });
  await tell(4, 6, { '沒有穿破': () => { family.forEach(person => highlight(person, 3)); play('chime'); }, '你的腳': () => glimpse('sandals', 10, pictureHeight() - 0.6, { size: 2.6 }), '管教兒子': () => { bg(walkTo(family[0], 9, -0.5)); bg(walkTo(family[2], 10, -0.4, true)); play('harp'); }, '敬畏他': () => family.forEach(person => person.face('pray')) }); await close();
}

async function aGoodLand() {
  // 沿著溪走，一樣一樣看見那地的出產
  openLand({ ...SKY.noon, place: 'goodland' }, 0, { x0: -34, w: 130, water: true, h: (x, z) => { const bank = z + 5.4 + Math.sin(x * 0.24) * 0.6; return bank < 0 && bank > -3.4 ? -1.2 : 0.75; } }); setMood('land'); const spring = [6.4, 8].map((x, index) => new Actor('rock:' + (1 + index), x, -5.2, { scale: 1.5 })), fall = waterfall(7.2, -4.7, 1.3, 1.9); fall.u.k.value = 1; await setOut(0);
  const growing = [['sheaf', 14], ['stalk:1', 17.4], ['wallvine', 21.6], ['tree:fig:1', 26.4], ['tree:pomegranate:1', 31], ['tree:olive:1', 35.6], ['honeycomb', 39.6]].map(([art, x], index) => new Actor(art, x, -2.6, { scale: [1.2, 0.9, 0.9, 1, 1, 1, 1.2][index], birth: 0.001, edge: '#ffe2a0' })), rise = index => () => { bg(growing[index].birth(1)); play('pop'); sparkle(growing[index].p.x, 2, -2.2); };
  await walkAndListen([[8, '走到水邊', 7, 7, { '有河': 'splash', '有泉': () => { play('splash'); ripple(8, -6.4, 1.4); }, '流出水來': 'bigsplash' }], [35, '一樣一樣走過去看', 8, 8, { '小麥': rise(0), '大麥': rise(1), '葡萄樹': rise(2), '無花果樹': rise(3), '石榴樹': rise(4), '橄欖樹': rise(5), '和蜜': rise(6) }]]); look(38, [6.1, 10, 8.2], { turn: 'side' }); const rocks = [[36.4, -1.4], [41, -1.6]].map(([x, z], index) => new Actor('rock:' + (2 + index), x, z, { scale: 1.2 }));
  await tell(9, 10, { '不缺食物': () => glimpse('spread', 38, pictureHeight(), { size: 3 }), '石頭是鐵': () => { rocks[0].setArt('ingots:iron'); play('clang'); sparkle(36.4, 1.4, -1.2); }, '挖銅': () => { rocks[1].setArt('ingots:bronze'); play('clang'); sparkle(41, 1.4, -1.4, '#ffb060'); }, '稱頌耶和華': () => { face('up'); play('light'); petals(30, 38, 15); bg(presence(38, -2.8, 0.5, 8).to(1.4, 2)); } }, { endHold: 2.6 }); await close(); return spring;
}

async function proudHeart() {
  const homes = village({ ...SKY.harvest, place: 'goodland' }, { houses: 3, start: 0, spacing: 8, well: null }), owner = people([['father', 10, -1.4, 'royal']])[0], goods = [['ingots:gold', 7.4, -1.8], ['ingots:silver', 6, -1.5], ['trove:gold', 12.6, -1.8], ['jar', 14, -1.5], ['grainheap', 15.6, -2.2]].map(([art, x, z]) => new Actor(art, x, z, { scale: 0.86, birth: 0.001 })), flock = flocks(4, 13, 0.4, 7, { kinds: ['ox', 'sheep'] }); await arrive(10, '走到大房子前面');
  await tell(11, 14, { '免得忘記': 'low', '美好的房屋': () => { homes.light(0.8); play('chime'); }, '牛羊加多': () => { flock.add(new Beast('ox', 8, 0.2, { s: 0.9, sp: 0.6 })); flock.add(new Beast('sheep', 15, 0.6, { s: 0.9, sp: 0.6 })); play('sheep'); }, '金銀增添': () => each(goods, 0.25, item => { bg(item.birth(0.7)); play('pop'); }), '心高氣傲': () => { owner.face('side'); bg(tweenEnv({ ...SKY.dusk }, 4)); play('low'); }, '為奴之家': () => { glimpse('fetters', 10, pictureHeight(), { size: 2.4, colour: '#c0c8d8' }); play('clang'); } }); await close(1);
  // 忘記了的從前：火蛇、蠍子，和磐石裡的水
  await changeScene(() => { field({ ...SKY.scorch, place: 'dust' }, { x0: -34, w: 100, hill: 1, n: 50, fl: 0, cr: 0, sun: [0.1, 0.24] }); setMood('dust'); }, { dark: 0.1 }); const crowd = israelites(P2() ? 5 : 8, 5, { spacing: 1, z: -0.6 }), snakes = [7.4, 12.6].map((x, index) => { const snake = new Actor('snake:crawl', x, 0.8 + index * 0.4, { scale: 0.7, anim: true }); snake.u.uTint.value.set('#5a1404'); onUpdate(dt => { snake.frame(dt); snake.p.x += dt * (index ? -0.3 : 0.3); }); return snake; }), scorpion = new Actor('scorpion', 10.4, 1, { scale: 0.7 }), rock = new Actor('rock:1', 13, -3.6, { scale: 2.4 }); faceEveryone(crowd, 'glum'); standBy(10);
  await tell(15, 16, { '可怕的曠野': 'wind', '火蛇': () => { tremble(crowd); play('low'); }, '蠍子': () => scorpion.p.x += 0.4, '使水從': () => { snakes.forEach(snake => bg(veil(snake, 0.001, 1))); bg(veil(scorpion, 0.001, 1)); const stream = waterfall(13, -3.2, 1.6, 2.6); bg(tween(1.4, t => { stream.u.k.value = t; })); play('bigsplash'); faceEveryone(crowd, 'side'); }, '嗎哪': () => { rain(30, () => ({ x: 4 + R() * 12, y: 7, z: -2 + R() * 4, vy: -1.8, life: 3.6, size: 0.06, color: '#fff6e0', bright: 1.2, floor: 0.8 })); play('chime'); faceEveryone(crowd, 'up'); }, '終久享福': () => { play('rise'); bg(tweenEnv({ ...SKY.dawn }, 4)); } }, { endHold: 2.2 }); await close(); return rock;
}

async function whoGivesTheStrength() {
  grainField({ ...SKY.gold }, { wheat: [[-10, 4], [17, 40]] }); const farmer = people([['father', 9.6, -1, 'ochre']], { sp: 2 })[0], heaps = [6.6, 12.4, 14].map((x, index) => new Actor(index ? 'sack:1' : 'grainheap', x, -1.8, { scale: 1 })), light = presence(10, -2.6, 0.5, 9); farmer.face('down'); await arrive(10, '走到收成旁邊');
  await tell(17, 18, { '是我力量': () => { farmer.face('side'); play('thud'); heaps.forEach(heap => sparkle(heap.p.x, 1.6, -1.6, '#ffd860', 8)); }, '你要記念': () => { farmer.face('up'); play('light'); bg(light.to(0.9, 2)); }, '力量是他給你的': () => { const seeds = () => ({ x: 10 + (R() - 0.5) * 9, y: 7, z: -2 + R() * 3, vy: -1.4, life: 4, size: 0.05, color: '#ffe2a0', bright: 1.5, sw: 0.4 }); rain(30, seeds); glimpse('hand', 10, pictureHeight(), { size: 3.2 }); play('harp'); }, '所立的約': 'chime' });
  await tell(19, 20, { '你若忘記': () => { bg(tweenEnv({ ...SKY.storm }, 3)); bg(light.to(0.1, 2)); play('wind'); }, '隨從別神': () => glimpse('idol!', 10, pictureHeight(), { size: 2.6 }), '必定滅亡': 'low', '照樣滅亡': () => { play('thunder'); farmer.face('glum'); }, '不聽從': () => farmer.face('bow') }, { endHold: 2.2 }); await close();
}

export const SCENES = [fortyYears, aGoodLand, proudHeart, whoGivesTheStrength];
