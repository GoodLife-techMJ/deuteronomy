// 耶和華選擇的居所：會幕、祭壇、祭司、帶著供物來的人
import { Actor, P2, altarOn, bg, field, later, onUpdate, people, petals, plant, play, presence, setMood } from './kit.js';
import { SKY } from './skies.js';
import { inHands, onHead } from './land.js';

// 會幕在中間，祭壇在它前面。altar 的火用 .burn() 點著
export function sanctuary(sky = {}, { centre = 11, place = 'salem', altarX = centre - 4.4, priests = 2, mood = 'light', fireOn = true, courtyard = true, ground = {} } = {}) {
  field({ ...SKY.gold, place, ...sky }, { x0: centre - 40, w: 96, hill: 0.8, n: 620, fl: 0.2, cr: 0.03, sun: [0.13, 0.2], ...ground }); setMood(mood);
  const tent = new Actor('tabernacle', centre + 0.6, -5.8, { scale: 1.02, shadow: true }); if (courtyard) [-2, -1, 1, 2].forEach(side => new Actor('curtainwall', centre + 0.6 + side * 6 + Math.sign(side) * 1.2, -6.6, { scale: 1 })); plant([[centre - 16.4, -5.4, 'olive'], [centre + 16, -5.4, 'olive']]);
  const altar = altarOn(altarX, -2.5), basin = new Actor('basin', centre - 1.4, -3, { scale: 0.8 }), glory = presence(centre + 0.6, -5.4, 0.46, 8), ministers = people([['eleazar', centre + 1.4, -2.7, 'linen'], ['priest', centre + 2.9, -2.9, 'linen'], ['priest', altarX - 1.9, -2.6, 'linen']].slice(0, priests), { sp: 2 }); if (fireOn) bg(altar.burn(0.2)); bg(glory.to(0.6, 1.6));
  return { tent, altar, basin, glory, priests: ministers, priest: ministers[0], centre, altarX };
}
// 帶著東西來的人
const PILGRIMS = [['father', 'ochre', 'basketwide'], ['mother', 'teal', 'jar'], ['youth', 'moss', 'sheaf'], ['girl', 'rose', null, 0.72], ['elder', 'wool', null], ['woman', 'sun', 'bowl'], ['boy', 'sky', null, 0.7], ['man', 'clay', 'sack:1'], ['stranger', 'ash', 'bundle'], ['widow', 'plum', 'bread']];
export function pilgrims(count, startX, { z = -0.4, spacing = 1.15, speed = 2.2, laden = true, offset = 0 } = {}) { const group = people(Array.from({ length: count }, (_, index) => { const [kind, garb, , scale = 1] = PILGRIMS[(index + offset) % PILGRIMS.length]; return [kind, startX + index * spacing, z - (index % 3) * 0.6, garb, scale]; }), { sp: speed }); if (laden) group.forEach((person, index) => { const load = PILGRIMS[(index + offset) % PILGRIMS.length][2]; if (load) person.load = index % 2 ? inHands(person, load, { scale: load === 'basketwide' ? 0.5 : 0.6 }) : onHead(person, load, { scale: load === 'basketwide' ? 0.6 : 0.62 }); }); return group; }
// 歡樂：身子搖、舉手、花瓣
export function rejoice(group, { colours = ['#ffe2a0', '#ffd0c0', '#fff6d8'], centre } = {}) { const middle = centre ?? group.reduce((sum, person) => sum + person.p.x, 0) / group.length, state = { on: true }; play('chime'); petals(26, middle, 15, colours); let beat = 0; onUpdate(dt => { if (!state.on) return; beat += dt * 1.8; group.forEach((person, index) => { if (person.to) return; const phase = beat + (index % 2) * 0.5, turn = Math.floor(phase) % 4; person.a.mesh.rotation.z = Math.sin(phase * Math.PI) * 0.07; if (person.turn !== turn) { person.turn = turn; person.face(['down', 'side', 'pray', 'side'][turn], turn === 3); } }); }); return state; }
export const feast = (centre, z = -1.3, count = P2() ? 2 : 3) => Array.from({ length: count }, (_, index) => { const cloth = new Actor(index % 2 ? 'spread' : 'meal', centre + (index - (count - 1) / 2) * 4.6, z, { scale: 0.92, birth: 0.001 }); later(index * 0.3, () => { play('pop'); bg(cloth.birth(0.8)); }); return cloth; });
