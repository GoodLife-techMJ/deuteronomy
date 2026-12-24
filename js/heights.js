// 高處：基利心和以巴路兩座山、毘斯迦山頂往下看的河谷
import { Actor, P, P2, R, bg, brink, field, onUpdate, presence, rv, setMood, valley } from './kit.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';

// 兩座山中間的山谷：左邊基利心（祝福）、右邊以巴路（咒詛）。每座山上六個支派
export function twoMountains(sky = {}, { centre = 10, people: perSide = P2() ? 6 : 8, mood = 'sky', crowd = true, depth = -13 } = {}) {
  const lift = (x, z) => { const away = Math.abs(x - centre); return z < -1.6 && away > 2.2 ? Math.min(2.25, Math.floor((away - 2.2) * 0.62) * 0.25 + 0.25 + Math.max(0, -1.6 - z) * 0.16) : 0; };
  field({ ...SKY.noon, place: 'twomountains', ...sky }, { x0: centre - 44, w: 100, hill: 0.4, n: 640, fl: 0.22, cr: 0.02, sun: [0, 0.34], h: (x, z) => 0.75 + lift(x, z) }); setMood(mood);
  const gap = P2() ? 7.4 : 10.4, scale = P2() ? 0.76 : 0.96, gerizim = new Actor('mountain:gerizim', centre - gap, depth, { scale, shadow: false }), ebal = new Actor('mountain:ebal', centre + gap, depth, { scale, shadow: false });
  const left = crowd ? israelites(perSide, centre - (P2() ? 5.7 : 9.4), { spacing: P2() ? 0.72 : 0.92, z: -2.4, spread: 1.4, adultsOnly: true }) : [], right = crowd ? israelites(perSide, centre + (P2() ? 2.1 : 2.9), { spacing: P2() ? 0.72 : 0.92, z: -2.4, spread: 1.4, adultsOnly: true, offset: 5 }) : []; left.forEach?.(person => person.face('down')); right.forEach?.(person => person.face('down'));
  return { centre, gerizim, ebal, blessing: left, curse: right, blessLight: presence(centre - gap * 0.62, -6, 0.42, 6), curseShade: null };
}
// 毘斯迦山頂：腳下是約旦河谷，對面是應許之地
export function pisgah(sky = {}, { cam = {}, mood = 'sky' } = {}) { const ground = valley({ ...SKY.gold, place: 'judea', deep: '#2c6890', shallow: '#c0d0c0', refl: 0.3, ...sky }, { pitch: 15, up: 3, ...cam }); setMood(mood); return { ground, riverAt: rv, summit: 5 }; }
// 山脊：往上走的路
export function mountainPath(sky = {}, options = {}) { const ground = brink({ ...SKY.dusk, place: 'moabhills', ...sky }, { wild: 4, gr: 0.3, ...options }); setMood('sky'); return ground; }
// 從天上落下來的光點，照在一塊地上
export function landLight(x, z, { colour = '#ffe2a0', rate = 14, width = 5 } = {}) { const light = presence(x, z, 0.5, 0), state = { light, on: true }; bg(light.to(1, 1.2)); onUpdate(dt => { if (state.on && R() < dt * rate) P().emit({ x: x + (R() - 0.5) * width, y: 1 + R() * 3, z: z + (R() - 0.5) * 2, vy: 0.4, life: 2.2, size: 0.09, color: colour, bright: 1.5 }); }); state.off = () => { state.on = false; bg(light.to(0, 1)); }; return state; }

