// 摩押平原：摩西站在高處，以色列眾人坐在他面前聽。整卷書大部分的話都是在這裡說的
import { Actor, P2, R, field, fire, glow, later, onUpdate, people, plant, presence, setMood } from './kit.js';
import { israelites, nameTag, showName } from './troupe.js';
import { giveStaff } from './signs.js';
import { onPhrase } from './narrate.js';
import { SKY } from './skies.js';

const LISTENERS = [['man', 'ochre'], ['woman', 'rose'], ['elder', 'wool'], ['girl', 'sun', 0.74], ['man', 'clay'], ['mother', 'teal'], ['youth', 'moss'], ['boy', 'sky', 0.7], ['crone', 'plum'], ['man', 'sky'], ['wife', 'clay'], ['youth', 'ochre'], ['elder', 'moss'], ['woman', 'moss'], ['boy', 'clay', 0.7], ['father', 'plum'], ['woman', 'sun'], ['man', 'ash']];

// 坐著的人：分在左右兩邊，中間留一條路給旅人
export function seatedCrowd(count, centre, { inner = 2.2, spacing = 0.98, z = 0.5, rows = 3, depth = 0.95, offset = 0, standing = false, sides = [-1, 1] } = {}) {
  const spots = []; for (let index = 0; index < count; index++) { const side = sides[index % sides.length], order = Math.floor(index / sides.length), row = order % rows, column = Math.floor(order / rows); spots.push([side, centre + side * (inner + column * spacing + row * 0.32), z - row * depth]); }
  const crowd = people(spots.map(([, x, depthAt], index) => { const [kind, garb, scale = 1] = LISTENERS[(index * 5 + offset) % LISTENERS.length]; return [kind, x, depthAt, garb, scale]; }), { sp: 2.2 });
  crowd.home = spots.map(([side]) => side); crowd.rest = standing ? 'side' : 'sit'; crowd.settle = () => crowd.forEach((person, index) => standing ? person.face('side', crowd.home[index] > 0) : person.face('sit')); crowd.settle();
  // 有人抬頭、有人低頭：respond 讓大家一起做一個動作，過一會兒再坐好
  crowd.respond = (pose = 'up', seconds = 2.6, share = 1) => crowd.forEach((person, index) => { if (R() > share) return; later(index * 0.05 + R() * 0.2, () => person.face(pose, crowd.home[index] > 0)); later(seconds + R() * 0.6, () => { if (!person.to) person.face(crowd.rest, crowd.home[index] > 0); }); });
  let wait = 2; onUpdate(dt => { wait -= dt; if (wait > 0) return; wait = 1.6 + R() * 2.4; const index = Math.floor(R() * crowd.length), person = crowd[index]; if (person.to || person.d !== crowd.rest) return; person.face(standing ? 'down' : 'side', crowd.home[index] > 0); later(1.4, () => { if (!person.to) person.face(crowd.rest, crowd.home[index] > 0); }); }); return crowd;
}
// 摩西說話時的動作：轉向兩邊、舉手
export function speaking(moses, { lively = true } = {}) {
  const poses = ['down', 'side', 'down', 'side-left', 'down', 'pray'], state = { on: true }; let step = 0;
  if (lively) onPhrase(() => { if (!state.on || moses.to) return; const pose = poses[step++ % poses.length]; pose === 'side-left' ? moses.face('side', true) : moses.face(pose); }); return state;
}
export function tentsBehind(centre, { count = 6, z = -7.4, spread = 5.2, scale = 0.84 } = {}) { return Array.from({ length: count }, (_, index) => new Actor('tent:' + (1 + index % 4), centre + (index - (count - 1) / 2) * spread, z - (index % 3) * 1.7, { scale: scale - (index % 3) * 0.05 })); }

// 聚集聽律法的地方。tents 帳棚；river 後面是約旦河；fires 夜裡的營火；mound 摩西站的高處
export function assembly(sky, { centre = 10, count = P2() ? 14 : 20, tents = true, river = false, fires = false, mound = 1, leaders = true, mood = 'land', standing = false, offset = 0, terrain = {}, trees = true } = {}) {
  const place = sky.place || (river ? 'jordanbank' : 'moabplain'), height = (x, z) => {
    const step = Math.abs(x - centre) < 2.1 && z < -1.7 && z > -4.4 ? mound : Math.abs(x - centre) < 3 && z < -1.3 && z > -4.8 ? mound * 0.5 : 0;
    if (river) { const bank = z + 6.4 + Math.sin(x * 0.3) * 0.5; if (bank < 0 && bank > -8) return -1.6; }
    return 0.75 + step; };
  const ground = field({ ...SKY.morning, ...sky, place }, { x0: centre - 40, w: 96, hill: 1.2, n: 760, fl: 0.16, cr: 0.03, sun: sky.stars > 0.1 ? [-0.13, 0.08] : [0.13, 0.22], water: river, h: height, ...terrain }); setMood(mood);
  if (tents && !river) tentsBehind(centre); if (trees) plant([[centre - 13, -5.4, 'olive'], [centre + 13.4, -5.8, 'olive'], [centre - 7.4, 4.9, 'bush:1', 0.6], [centre + 7.6, 5, 'rock:1', 0.55]]);
  const moses = giveStaff(people([['moses', centre, -2.7, 'fine']], { sp: 2 })[0]), crowd = seatedCrowd(count, centre, { offset, standing }), side = leaders ? people([['joshua', centre + 1.5, -2.2, 'clay'], ['eleazar', centre - 1.5, -2.2, 'linen']], { sp: 2.2 }) : []; side.forEach((person, index) => person.face('side', index === 0));
  const glory = presence(centre, -3.4, 0.4, 7), voice = speaking(moses), tag = nameTag(moses, '摩西');
  if (fires) [centre - 6.4, centre + 6.4].forEach(x => { fire(x, -1.9, 0.75, 0.8, 1); }), glow(centre, 3.4, 0.4, () => 1, { c: '#ffa850', dist: 18, k: 24 });
  return { centre, ground, moses, crowd, joshua: side[0], eleazar: side[1], leaders: side, glory, voice, tag, name: () => showName(tag, 2.4), all: [...crowd, ...side] };
}
// 站著的百姓（按支派排開）
export function standingPeople(count, startX, options = {}) { const crowd = israelites(count, startX, options); crowd.forEach(person => person.face(options.pose || 'down')); return crowd; }

