// 申命記第二十二章：四幕。失迷的牛 → 鳥窩與欄杆 → 長老那裡 → 女子喊叫
import { Actor, Beast, bg, field, fly, input, later, look, me, people, plant, play, presence, release, setMood, tally, toMarker, tween, tweenEnv, vanish, wait, wind } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { LANE, arrive, changeScene, close, standBy, tell } from './narrate.js';
import { picture, pictureHeight } from './visions.js';
import { vineyard } from './land.js';
import { cityGate, roofHouse, standAt, village } from './town.js';
import { highlight, lead, reachEach, sparkle } from './deeds.js';

async function theLostOx() {
  field({ ...SKY.gold, place: 'highland' }, { x0: -34, w: 130, hill: 1.6, n: 520, fl: 0.14, cr: 0.02, sun: [0.12, 0.18] }); setMood('land'); plant([[-9, -5.4, 'olive'], [4, -4.8, 'rock:2', 0.9], [16, -5.6, 'fig'], [30, -5.4, 'olive']]); const ox = new Beast('ox', 13.4, -0.8, { s: 0.94, sp: 3 }), house = new Actor('house:5', 34, -5, { scale: 0.96 }), brother = people([['father', 32, -1.2, 'ochre']], { sp: 1.6 })[0]; brother.face('glum'); await arrive(10, '山上有一頭走丟的牛，走過去');
  await tell(1, 2, { '失迷了路': () => { highlight(ox, 4); play('sheep'); }, '佯為不見': () => { ox.a.flip = true; play('low'); }, '牽回來': 'harp', '若離你遠': 'step', '還給他': 'light' }); lead([ox], { gap: 1.7 }); release(); me.bounds[1] = 60; await toMarker(29.6, LANE, '把牛牽回去給他'); look(32, [6.1, 10, 8.2], { turn: 'side' }); bg(ox.go(33.6, -0.4, false)); brother.face('pray'); play('rise');
  const cloak = new Actor('mantle', 35.4, 0.4, { scale: 0.7 }), donkey = new Beast('donkey', 36.6, -0.2, { s: 0.94, sp: 2 }); await tell(3, 5, { '或是驢': () => { highlight(donkey, 3); play('sheep'); }, '或是衣服': () => { highlight(cloak, 3); play('chime'); }, '跌倒在路上': () => { bg(tween(0.6, t => { donkey.a.mesh.rotation.z = -0.5 * t; })); play('thud'); }, '幫助他拉起來': () => { bg(walkTo(brother, 35.4, -0.6)); bg(tween(1.6, t => { donkey.a.mesh.rotation.z = -0.5 * (1 - t); }).then(() => { sparkle(36.6, 1.8, 0); play('rise'); })); }, '婦女不可': 'low' }, { endHold: 2 }); await close(); return house;
}

async function nestAndRailing() {
  field({ ...SKY.morning, place: 'upland' }, { x0: -34, w: 100, hill: 1, n: 620, fl: 0.2, cr: 0.02, sun: [0.12, 0.2] }); setMood('life'); new Actor('tree:fig:2', 10.6, -3.4, { scale: 1.3 }); const nest = new Actor('nest', 11.2, -1.4, { scale: 0.9 }), mother = new Actor('sky:dove', 11.2, -1.2, { y: 1.5, anim: true, scale: 0.8, shadow: false }); await arrive(10, '樹下有一個鳥窩，輕輕走過去');
  await tell(6, 7, { '遇見鳥窩': () => { highlight(nest, 4); play('chirp'); }, '母鳥伏在': 'low', '總要放母': () => { bg(tween(4, t => { mother.p.x = 11.2 + t * 9; mother.p.y = 1.5 + 6.4 * t; mother.p.z = -1.2 - t * 5; })); play('light'); }, '日子得以長久': 'harp' }); await close(0.8);
  const roof = await changeScene(() => { village({ ...SKY.gold, place: 'hebron' }, { houses: 0, well: null }); return roofHouse(10.6, { railed: false, scale: 1 }); }, { dark: 0.1 }), child = standAt(people([['boy', 9.4, -4, 'sky', 0.72]], { sp: 1.2 })[0], roof.roof), father = people([['father', 7.6, -0.6, 'ochre']], { sp: 1.6 })[0]; child.face('side', true); father.face('up'); standBy(10);
  await tell(8, 8, { '房上的四圍': () => { child.face('side'); highlight(roof, 3); play('step'); }, '安欄杆': 'clang', '掉下來': () => { play('low'); child.face('down'); } }, { endHold: 0.4 }); input.lock = false; const planks = [[7.2, 1.2], [10.4, 1.9], [13.4, 1.1]].map(([x, z]) => new Actor('planks', x, z, { scale: 0.72 })); await reachEach(planks, '撿木頭，把欄杆圍起來', plank => { bg(fly(plank, () => [10.6, roof.roof - 0.3, -3.2], 0.9, 2).then(() => { play('clang'); sparkle(10.6, roof.roof, -3); plank.remove(); })); }, 1.3); await wait(1.2); roof.rail(); play('rise'); child.face('pray'); await wait(1.4); await close(0.8);
  // 葡萄園、耕地、衣服上的繸子
  await changeScene(() => vineyard({ ...SKY.dusk }), { dark: 0.1 }); const team = [new Beast('ox', 11.2, -0.4, { s: 0.94, sp: 1 }), new Beast('donkey', 13.4, -0.4, { s: 0.8, sp: 1 })], farmer = people([['reaper', 7.6, -0.7, 'moss']], { sp: 1.2 })[0], plough = new Actor('plough', 9.4, -0.3, { scale: 0.8 }); farmer.face('side'); standBy(10);
  await tell(9, 12, { '兩樣種子': () => { [6.4, 8, 9.6].forEach((x, index) => later(index * 0.2, () => sparkle(x, 1, 0.6, index % 2 ? '#ffd060' : '#b8e080', 8))); play('pop'); }, '牛、驢': () => { team.forEach(beast => highlight(beast, 3)); play('low'); bg(team[0].go(11.8, -0.4)); bg(team[1].go(13.6, 0.5)); }, '羊毛、細麻': 'low', '做繸子': () => { const fringe = picture('tassels', 10, pictureHeight(), { size: 3.2, colour: '#a8c8ff' }); bg(fringe.form(1.2)); play('light'); } }, { endHold: 2.4 }); await close(); return plough;
}

async function beforeTheElders() {
  // 只看見城門、長老、一盞燈，和站在女兒前面的父母
  const gate = cityGate({ ...SKY.dusk, place: 'ephrath' }, { centre: 10, elders: 3 }), parents = people([['father', 6.6, -0.6, 'ochre'], ['mother', 5.4, -0.9, 'teal']], { sp: 1.4 }), daughter = people([['widow', 4.2, -1.1, 'linen']], { sp: 1.4 })[0], accuser = people([['merchant', 15.8, 0.2, 'plum']], { sp: 1.6 })[0], cloth = new Actor('mantle', 9.6, -0.2, { scale: 0.8, birth: 0.001 }); daughter.face('glum'); accuser.face('side', true); await arrive(10, '走到城門口的長老那裡');
  await tell(13, 17, { '信口說她': () => { accuser.face('down'); play('low'); }, '父母就要': () => { parents.forEach((person, index) => bg(walkTo(person, 8 - index * 1.1, person.p.z))); bg(walkTo(daughter, 5.8)); play('step'); }, '對長老說': () => { parents[0].face('up'); play('light'); }, '16:恨惡她': 'low', '把那布鋪在': () => { bg(cloth.birth(1)); play('chime'); } });
  await tell(18, 21, { '拿住那人': () => { accuser.face('glum'); highlight(accuser, 3, '#ff9080'); play('thud'); }, '一百舍客勒': () => { bg(tally('罰銀', 0, 100, '舍客勒', 2)); play('clang'); }, '將醜名加在': () => { daughter.face('down'); highlight(daughter, 4); play('harp'); }, '若是真的': () => { bg(tweenEnv({ ...SKY.deepnight, stars: 0.6 }, 4)); [...parents, daughter].forEach(person => bg(vanish(person, 2))); play('wind'); }, '用石頭': 'low', '那惡': () => { gate.city.lit(2); play('breath'); } }, { endHold: 2.6 }); await close();
}

async function thereWasNoOneToSaveHer() {
  // 夜裡的田野；只有風，和一盞找到她的燈
  field({ ...SKY.deepnight, place: 'steppe', stars: 0.8 }, { x0: -34, w: 100, hill: 1.2, n: 420, fl: 0.02, cr: 0, moon: [-0.12, 0.3] }); setMood('grief'); [2, 18].forEach((x, index) => new Actor('tower:' + (index + 1), x, -9.4, { scale: 0.86, shadow: false })); const elders = people([['elder', 13.8, -1, 'wool'], ['judge', 15, -1.3, 'royal']], { sp: 1.2 }), woman = people([['widow', 9.6, -1, 'ash']], { sp: 1.2 })[0], cloak = new Actor('mantle', 8.4, -0.6, { scale: 0.7, birth: 0.001 }); woman.face('sit'); elders.forEach(person => person.face('down')); await arrive(10, '走進夜裡的田野');
  await tell(22, 24, { '行淫': 'low', '那惡從以色列中': () => wind(20), '帶到本城門': 'step', '用石頭打死': 'low', '那惡從你們中間': 'wind' }); await tell(25, 27, { '只要將那男子': () => { elders.forEach(person => person.face('side', true)); play('thud'); }, '她本沒有該死的罪': () => { highlight(woman, 8); bg(presence(9.6, -1.6, 0.55, 9).to(1.1, 2)); play('light'); }, '攻擊鄰舍': 'low', '並無人救她': () => { bg(cloak.birth(1)); weep(woman, 4); play('harp'); } });
  await tell(28, 30, { '五十舍客勒': () => { bg(tally('銀子', 0, 50, '舍客勒', 1.6)); play('clang'); }, '終身不可休她': () => { woman.face('down'); play('harp'); }, '不可娶繼母': 'low', '衣襟': () => bg(tweenEnv({ ...SKY.dawn, stars: 0.2 }, 5)) }, { endHold: 2.8 }); await close(2);
}

export const SCENES = [theLostOx, nestAndRailing, beforeTheElders, thereWasNoOneToSaveHer];
