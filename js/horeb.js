// 何烈山：火焰沖天的山、密雲、從火中來的聲音；曠野裡的約櫃和石版
import { Actor, P, P2, R, T, bg, field, flash, glow, lerp, makeCloud, onUpdate, play, presence, rig, setMood, tween } from './kit.js';
import { pillar } from './signs.js';
import { SKY } from './skies.js';
import { standingPeople } from './moab.js';

// blaze 0 → 1：山上的火有多大
export function burningMountain(sky = {}, { centre = 11, blaze = 1, crowd = P2() ? 9 : 14, mood = 'void', terrain = {}, lamp = 60 } = {}) {
  field({ ...SKY.blaze, place: 'blazing', ...sky }, { x0: centre - 40, w: 100, hill: 0.8, n: 60, fl: 0, cr: 0, sun: null, sky: 4, ...terrain }); setMood(mood);
  const mountain = new Actor('mountain:horeb', centre + 1, -15, { scale: P2() ? 0.92 : 1.12, shadow: false }), top = mountain.h * 0.92, flames = [[0.4, 1, 3.6], [-3.4, 0.62, 2.6], [4.2, 0.66, 2.6]].map(([offset, size, width]) => pillar(centre + 1 + offset, -14.8, { width: width * 1.2, height: 11 * size, y: 0.75 + top * (size > 0.9 ? 0.86 : 0.6) }));
  const smoke = [1, 2, 3, 4, 1, 3].map((seed, index) => { const cloud = makeCloud(seed, centre - 9 + index * 4, top * 0.82 + (index % 2) * 2.4, -13.6 - index * 0.2, 1.5, 0.82); cloud.tintUpd = () => { cloud.material.color.set('#2c2028'); cloud.material.opacity = 0.84 * cloud.k * scene.k; }; onUpdate(dt => { cloud.position.x += dt * (index % 2 ? 0.3 : -0.24); }); return cloud; });
  const scene = { centre, mountain, flames, smoke, top, k: blaze, people: null,
    burn(value, seconds = 2) { const from = scene.k; flames.forEach(flame => bg(flame.to(value, seconds))); return tween(seconds, t => { scene.k = lerp(from, value, t); }); },
    lightning() { play('thunder'); return tween(0.7, t => { flash.white = t < 0.2 ? 0.34 : 0.34 * (1 - t); }); },
    quake(power = 0.2, seconds = 1.8) { play('rumble'); return tween(seconds, t => { rig.shake = power * Math.sin(t * Math.PI); }); } };
  flames.forEach(flame => bg(flame.to(blaze, 0.1))); glow(centre, 6, -4, () => scene.k, { c: '#ff7a38', dist: 34, k: lamp });
  onUpdate(dt => { if (R() < dt * 26 * scene.k) P().emit({ x: rig.x + (R() - 0.5) * 20, y: 0.6 + R() * 5, z: -7 + R() * 5, vx: (R() - 0.5) * 0.6, vy: 0.8 + R(), life: 3, size: 0.05, color: R() < 0.5 ? '#ff9a48' : '#ffd080', bright: 1.5, sw: 0.5 }); });
  if (crowd) { scene.people = standingPeople(crowd, centre - (P2() ? 4 : 6.4), { spacing: P2() ? 0.98 : 1.02, z: -0.4, spread: 1.3, pose: 'up' }); } return scene;
}
// 天上兩塊大石版，一條一條亮起來
export function greatTablets(centre, { height = P2() ? 5.4 : 3.7, scale = P2() ? 2.5 : 2.4, depth = -4.6 } = {}) {
  const stone = new Actor('tablets:blank', centre, depth, { y: height, scale, shadow: false, sink: 0, birth: 0.001, edge: '#ffe2a0' }), width = stone.w, tall = stone.h, lines = []; stone.u.uLit.value = 0.34;
  const material = () => new T.MeshBasicMaterial({ color: '#ffdf90', transparent: true, opacity: 0, depthWrite: false, fog: false });
  return { stone, lines, show: (seconds = 1.6) => { play('light'); return stone.birth(seconds); },
    write(order) { const right = order > 5, row = (order - 1) % 5, line = new T.Mesh(new T.PlaneGeometry(width * 0.3, tall * 0.06), material()); line.position.set(centre + (right ? 0.235 : -0.235) * width, height + tall * (0.74 - row * 0.14), depth + 0.06); line.renderOrder = 12; stone.mesh.parent.add(line); lines.push(line); play('star'); glint(line.position.x, line.position.y, depth + 0.3); return tween(0.8, t => { line.material.opacity = t; }); },
    fade: (seconds = 1.2) => { lines.forEach(line => bg(tween(seconds, t => { line.material.opacity = 1 - t; }))); return tween(seconds, t => { stone.u.uBirth.value = Math.max(0.001, 1 - t); }); } };
}
const glint = (x, y, z) => P().burst(16, (index, random) => ({ x: x + (random() - 0.5) * 1.4, y, z, vx: (random() - 0.5) * 1.8, vy: random() * 1.4, drag: 1.4, life: 1.2, size: 0.06, color: '#ffe9b0', bright: 1.6 }));
// 約櫃，由利未人抬著或安放在地上
export function covenantArk(x, z = -1.4, { bearers = false, scale = 0.86, people: carry } = {}) { const ark = new Actor('covenantark', x, z, { y: bearers ? 1.62 : undefined, scale, edge: '#ffe2a0' }), light = presence(x, z - 0.4, 0.34, 6); bg(light.to(0.6, 0.1)); if (bearers && carry) onUpdate(() => { ark.p.x = (carry[0].p.x + carry[1].p.x) / 2; light.x = ark.p.x; }); return { ark, light }; }

