// 開場畫面：天亮以前的尼波山頂。點一下，太陽升起，照出約旦河和對岸的應許之地；章節清單出現時，書名移到上方
import { T, rig, camera, view, tween, tweenEnv, wait, bg, onUpdate, clamp, lerp, flash, lampA, abortAll, NOISE } from './engine.js';
import { stage, shared, GLYPH, refs, groundAt } from './world.js';
import { newCanvas } from './art.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P, sky } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { people } from './kit.js';
import { giveStaff } from './signs.js';
import { pisgah } from './heights.js';
import { SKY } from './skies.js';

const TITLE = BOOK.name, { uTime } = shared, MIDDLE = 9; // 山頂的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ── 書名的格子：每一格知道自己上下左右有沒有鄰居 ──
function cells({ gap = 1.7, vertical = false } = {}) {
  const gs = [...TITLE].map(c => GLYPH[c]), W = 11, H = 11, m = gs.length - 1, out = [];
  gs.forEach((g, n) => { const ox = vertical ? 0 : (n - m / 2) * (W + gap), oy = vertical ? (m / 2 - n) * (H + gap) : 0, has = (i, j) => g[j]?.[i] === '#';
    g.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') out.push({ n, i, j, x: ox + i - (W - 1) / 2, y: oy + (H - 1) / 2 - j, l: has(i - 1, j), r: has(i + 1, j), u: has(i, j - 1), d: has(i, j + 1), dr: has(i + 1, j + 1) && !has(i + 1, j) && !has(i, j + 1), dl: has(i - 1, j + 1) && !has(i - 1, j) && !has(i, j + 1) }); })); });
  const count = gs.length, span = (size) => size * count + gap * (count - 1); out.w = vertical ? W : span(W); out.h = vertical ? span(H) : H; return out;
}
// ═════════ 尼波山頂：書名是一塊一塊的石頭，太陽出來才照亮 ═════════
const TEXEL = 7; // 書名每一格畫成幾個像素
function titleTexture() { // 每一格是一塊石頭；紅＝有石頭，綠＝石頭的明暗，藍＝從右到左被太陽照到的次序
  const grid = cells({ gap: 1.6 }), pad = 3, w = Math.ceil((grid.w + pad * 2) * TEXEL), h = Math.ceil((grid.h + pad * 2) * TEXEL), canvas = newCanvas(w, h), pen = canvas.getContext('2d');
  for (const cell of grid) { const x = Math.round((cell.x + grid.w / 2 + pad) * TEXEL - TEXEL / 2), y = Math.round((grid.h / 2 - cell.y + pad) * TEXEL - TEXEL / 2), order = Math.round((1 - (cell.x + grid.w / 2) / grid.w) * 200 + 20), tone = (cell.i * 37 + cell.j * 61 + cell.n * 23) % 34;
    for (let j = 0; j < TEXEL; j++) for (let i = 0; i < TEXEL; i++) { const edge = (j === 0 || i === TEXEL - 1 ? 238 : j === TEXEL - 1 || i === 0 ? 96 : 168) - tone + ((i * 5 + j * 3 + cell.i) % 11 === 0 ? -34 : 0); pen.fillStyle = `rgb(255,${edge},${order})`; pen.fillRect(x + i, y + j, 1, 1); } }
  const texture = new T.CanvasTexture(canvas); texture.magFilter = texture.minFilter = T.NearestFilter; texture.generateMipmaps = false; return { texture, w, h };
}
const BEFORE_DAWN = { top: '#060b26', mid: '#16245a', bot: '#4c4c82', fog: '#2c3668', hemi: '#8ea2e0', ground: '#1c2246', key: '#a4b8f4', deep: '#0a1636', shallow: '#3c5688', glow: '#cfdcff', hemiI: 0.72, keyI: 0.7, stars: 1.2, bloom: 0.5, vig: 0.56, refl: 0.7, spark: 0.4 };
const SUNRISE = { ...SKY.gold, top: '#2c4c94', mid: '#cc8878', bot: '#ffc274', fog: '#dca488', key: '#ffd08c', hemiI: 1.18, keyI: 2, stars: 0.12, bloom: 0.46, deep: '#2c6890', shallow: '#e0c0a8', refl: 0.4 };
let titleArt;
export function openingScene() {
  start(); const tall = view.portrait; titleArt ||= titleTexture(); pisgah(BEFORE_DAWN, { mood: 'sky' }); setMood('sky');
  Object.assign(sky, { sa: 0.5, se: -0.12 }); refs.sky.u.sunOn.value = 0; refs.sky.u.moonOn.value = 0;
  const moses = giveStaff(people([['moses', MIDDLE + (tall ? 0.6 : 1), -1.5, 'fine']], { sp: 1 })[0]); moses.face('up'); spawn(MIDDLE - (tall ? 1.1 : 1), -0.9, { bounds: [0, 18, -3, 4] }); face('up'); input.lock = true; const base = groundAt(MIDDLE, -1) - 0.75; cam({ y: base, half: tall ? 5.4 : 10, dist: 11, pitch: 12, up: tall ? 5.4 : 3.4 });
  // 書名：擺在對岸的天上，大小跟著畫面算
  const width = 13, height = width * titleArt.h / titleArt.w, depth = -15, y0 = base + (tall ? 8.6 : 6.4), uniforms = { map: { value: titleArt.texture }, uTime, shown: { value: 0 }, sun: { value: 0 }, texels: { value: new T.Vector2(titleArt.w, titleArt.h) } };
  const title = new T.Mesh(new T.PlaneGeometry(width, height), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, depthTest: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform sampler2D map;uniform float uTime,shown,sun;uniform vec2 texels;${NOISE}
    void main(){vec2 cell=(floor(vUv*texels)+.5)/texels;vec4 brick=texture2D(map,cell);if(brick.a<.5){float rim=0.;for(int i=0;i<8;i++){float a=float(i)*.785;rim=max(rim,texture2D(map,cell+vec2(cos(a),sin(a))*4.6/texels).a);}if(rim<.5||shown<.95)discard;gl_FragColor=vec4(mix(vec3(.02,.03,.10),vec3(.07,.02,.05),sun),.94);return;}
    float turn=clamp(shown*1.5-(1.-brick.b)*.62,0.,1.);if(turn<=0.)discard;float day=clamp(sun*1.7-brick.b*.75,0.,1.);vec3 night=mix(vec3(.30,.36,.60),vec3(.80,.86,1.),brick.g);vec3 gold=mix(vec3(.66,.28,.06),vec3(1.,.84,.42),clamp(brick.g*.9+cell.y*.35-.12,0.,1.));vec3 c=mix(night*(.5+.6*brick.g),gold*(.55+.62*brick.g),day);c+=vec3(1.,.82,.5)*smoothstep(0.,.5,day)*(1.-smoothstep(.5,1.,day))*.55;gl_FragColor=vec4(c,turn);}` }));
  title.position.set(MIDDLE, y0, depth); title.renderOrder = 6; stage.add(title);
  const top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, want = view.w * (tall ? 0.86 : 0.5); for (let i = 0; i < 9; i++) rig.half *= spot(y0, depth).u * width / want; lens.y = (top + (tall ? view.h * 0.17 : height * want / width / 2 + 6) - spot(y0, depth).py) / view.h;
  let morning = 0; onUpdate(dt => { lampA.position.set(MIDDLE + 5, 4, 1); lampA.color.set('#ffc070'); lampA.distance = 18; lampA.intensity = 14 * morning; if (R() < dt * (3 + morning * 9)) P().emit({ x: MIDDLE + (R() - 0.5) * 14, y: groundAt(MIDDLE, 0) + R() * 3, z: -3 + R() * 4, vx: -0.2, vy: 0.2, life: 4, size: 0.045, color: morning > 0.4 ? '#ffe2a0' : '#b8c8ff', bright: 1.2, sw: 0.4 }); });
  dawn(1.6); bg((async () => { await wait(0.8); play('star'); await tween(2.2, t => { uniforms.shown.value = t; }, t => t); })());
  let risen = false;
  const reveal = () => { if (risen) return; risen = true; play('light'); play('harp'); bg(tweenEnv(SUNRISE, 4)); bg(tween(4.4, t => { morning = t; uniforms.sun.value = t; refs.sky.u.sunOn.value = clamp(t * 2); sky.sa = lerp(0.42, tall ? 0.2 : 0.34, t); sky.se = lerp(-0.1, tall ? 0.1 : 0.16, t); })); };
  return { reveal, enter: () => {
    if (uniforms.shown.value < 1) bg(tween(0.6, t => { uniforms.shown.value = Math.max(uniforms.shown.value, t); }));
    reveal(); return dock({ y: y0, z: depth, w: width, h: tall ? height * 1.5 : height * 2.6 }, 1.8);
  } };
}
