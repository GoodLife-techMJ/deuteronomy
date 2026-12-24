// 走路：曠野的隊伍、雲柱火柱、地圖上的路線
import { P2, bg, field, lerp, onUpdate, plant, rig, setMood } from './kit.js';
import { procession } from './troupe.js';
import { pillar } from './signs.js';
import { SKY } from './skies.js';

// 走不完的隊伍，前面有雲柱（夜裡是火柱）領路
export function march(sky, { count = 15, animals = ['donkey', 'sheep', 'goat', 'ox'], loads = [null, { art: 'sack:1' }, null, null, { art: 'bundle' }], cloud = true, night = false, speed = 1.3, start = 0, mood = 'dust', trees = true, terrain = {}, z = -0.9 } = {}) {
  field({ ...SKY.scorch, ...sky }, { x0: start - 36, w: 132, hill: 1.3, n: 110, fl: 0, cr: 0, sun: night ? null : [0.16, 0.3], ...terrain }); setMood(mood);
  if (trees) plant([[start - 9, -5.4, 'rock:1', 0.9], [start + 12, -5.8, 'olive'], [start + 27, -5.2, 'rock:2', 0.8], [start + 41, -5.8, 'olive'], [start + 55, -5.4, 'rock:1', 0.9]]);
  rig.x = start; const walkers = procession(count, { speed, animals, loads, z, spread: 1.4 }); let column = null;
  if (cloud) { column = pillar(start + 9, -9, { width: 3.6, height: 17, y: 0.4, heat: night ? 1 : 0 }); bg(column.to(night ? 1 : 0.95, 2.4)); onUpdate(dt => { column.p.x = lerp(column.p.x, rig.x + (P2() ? 3.2 : 7.6), Math.min(1, dt * 1.4)); }); }
  return { ...walkers, column, halt: walkers.halt, stop(pose) { walkers.halt(pose); } };
}
