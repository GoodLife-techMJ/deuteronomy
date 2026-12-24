// 空中的圖畫：經文說到什麼，天上就亮起什麼。字典放在這裡，每一章都會用到
import { P2, bg, env, figure, later, onUpdate, tween } from './kit.js';
import { onPhrase } from './narrate.js';

const person = (kind, garb, pose = 'down') => `human:${kind}:${pose}:${garb}`;
const PICTURES = {
  '天上的星': ['star', 'star', 'star'], '日月星': ['sun', 'moon', 'star'], '日頭': ['sun'], '太陽': ['sun'], '月亮': ['moon'], '雨水': ['raincloud'], '降雨': ['raincloud'], '甘霖': ['raincloud'], '甘露': ['raincloud'], '秋雨': ['raincloud'],
  '亞伯拉罕': [person('abraham', 'wool')], '以撒': [person('isaacm', 'moss')], '雅各': [person('israel', 'ochre')], '法老': [person('pharaoh', 'royal')], '埃及': ['pyramid'], '約書亞': [person('joshua', 'clay')], '迦勒': [person('caleb', 'moss')],
  '利未人': [person('levi', 'linen')], '祭司': [person('eleazar', 'linen')], '寄居的': [person('stranger', 'ash')], '寄居者': [person('stranger', 'ash')], '孤兒': [person('orphan', 'dim')], '寡婦': [person('widow', 'plum')], '子子孫孫': [person('youth', 'ochre'), person('boy', 'sky'), person('girl', 'sun')], '子孫': [person('youth', 'ochre'), person('girl', 'sun')], '兒女': [person('boy', 'sky'), person('girl', 'rose')], '兒子': [person('youth', 'ochre')], '女兒': [person('girl', 'rose')], '僕婢': [person('steward', 'dim'), person('zilpah', 'dim')], '奴僕': [person('man', 'dim')],
  '審判官': [person('judge', 'royal')], '長老': [person('elder', 'royal')], '先知': [person('prophet', 'fur')], '亞衲族': [person('kingB', 'ash')], '亞衲人': [person('kingB', 'ash')],
  '牛羊': ['beast:ox', 'beast:sheep'], '牛群': ['beast:ox'], '羊群': ['beast:sheep'], '牛犢': ['beast:cowfat'], '羊羔': ['lamb'], '綿羊': ['beast:sheep'], '山羊': ['beast:goat'], '公牛': ['beast:ox'], '牲畜': ['beast:ox', 'beast:sheep'], '馬匹': ['beast:horse'], '車輛': ['chariot'], '驢': ['beast:donkey'],
  '五穀': ['sheaf'], '新酒': ['wineskin'], '葡萄酒': ['wineskin'], '新油': ['oilhorn'], '脂油': ['oilhorn'], '小麥': ['sheaf'], '大麥': ['stalk:1'], '葡萄樹': ['cluster'], '葡萄園': ['wallvine'], '無花果樹': ['figs'], '石榴樹': ['pomegranates'], '橄欖樹': ['olives'], '橄欖園': ['tree:olive:1'], '流奶與蜜': ['milkbowl', 'honeycomb'], '和蜜': ['honeycomb'], '嗎哪': ['bread'], '磐石': ['rock:1'], '泉': ['basin'], '水井': ['well'], '筐子': ['basketwide'], '摶麵盆': ['kneadingbowl'], '餅': ['bread'],
  '房屋': ['house:3'], '堅固的高牆': ['citywall:x'], '城邑': ['tower:1', 'house:3'], '帳棚': ['tent:2'], '曠野': ['veg:thistle:1'], '祭壇': ['altar:1'], '柱像': ['pillar'],
  '金銀': ['ingots:gold', 'ingots:silver'], '銀子': ['ingots:silver'], '石頭是鐵': ['ingots:iron'], '挖銅': ['ingots:bronze'], '鐵爐': ['ironfurnace'], '兵器': ['swordblade', 'shield'], '刀劍': ['swordblade'], '盾牌': ['shield'],
  '兩塊石版': ['tablets'], '石版': ['tablets'], '法版': ['tablets'], '約櫃': ['covenantark'], '會幕': ['tabernacle'], '律法書': ['scroll'], '律例典章': ['scroll'], '誡命': ['tablets'], '書上': ['scroll'],
  '盡心': ['heart'], '記在心上': ['heart'], '心裡': ['heart'], '心靈': ['heart'], '大能的手': ['hand'], '火焰': ['flame'], '烈火': ['flame'],
  '雕刻的偶像': ['idol!'], '雕刻偶像': ['idol!'], '別神': ['idol!'], '偶像': ['idol!'], '木偶': ['asherah!'], '牛犢！': ['goldcalf!'],
};
const ONCE = new Set(['律例典章', '誡命', '律法書', '心裡', '埃及', '子孫', '兒女', '曠野', '兒子', '城邑', '帳棚', '牲畜', '長老']); // 常常出現的詞，一幕只畫一次
const WORDS = Object.keys(PICTURES).sort((a, b) => b.length - a.length);
const FALSE_GOD = { idol: 'carvedimage' };

function picturesIn(phrase, used, except) {
  const found = []; let rest = phrase.replace(/[，。；：！？、「」『』（）─]/g, '');
  for (const word of WORDS) { const at = rest.indexOf(word); if (at < 0) continue; rest = rest.replace(word, '＊'.repeat(word.length)); if (except.includes(word) || used.has(word)) continue; if (ONCE.has(word)) used.add(word); found.push([at, PICTURES[word]]); }
  return found.sort((a, b) => a[0] - b[0]).flatMap(([, pictures]) => pictures);
}
// 一張圖畫：太大的縮小，太小的放大一點，都差不多高
export function picture(name, x, y, { size = 1.8, colour = '#ffe2a0', depth = -3.1, flip = false } = {}) {
  const idol = name.endsWith('!'), art = idol ? name.slice(0, -1) : name, shape = figure(FALSE_GOD[art] || art, x, y, depth, { k: 1, color: idol ? '#8c94a8' : colour, flip }), biggest = Math.max(shape.shape.w, shape.shape.h), scale = Math.min(1.7, size / biggest); shape.shape.mesh.scale.setScalar(scale); shape.height = shape.shape.h * scale; shape.shape.u.uLit.value = env.hemiI > 1.15 ? 0.06 : 0.45; if (env.hemiI > 1.15 && !idol) shape.shape.mat.color.set('#fff8ec');
  if (idol) { const form = shape.form; shape.form = seconds => form(seconds).then(() => later(1.6, () => { const start = shape.shape.mesh.rotation; bg(tween(1.2, t => { start.z = 0.5 * t; })); bg(shape.fade(1.2)); })); } // 偶像站不住
  return shape;
}
// 亮一下就淡掉的圖畫
export function glimpse(name, x, y, { seconds = 3, ...options } = {}) { const shape = picture(name, x, y, options); bg(shape.form(0.8)); later(seconds + 0.8, () => bg(shape.fade(1))); return shape; }
// 一排圖畫，由程式排好位置
export function pictureRow(names, centre, height, { spacing, size, colour, gap = 0.16, depth } = {}) {
  const perRow = P2() ? 4 : 8, step = spacing ?? (P2() ? 2.55 : 2.5), shapes = names.map((name, index) => { const row = Math.floor(index / perRow), inRow = Math.min(perRow, names.length - row * perRow); return picture(name, centre + (index % perRow - (inRow - 1) / 2) * step, height + row * (P2() ? 2.3 : 2.1), { size: size ?? (P2() ? (names.length < 3 ? 2.6 : 2.15) : names.length < 4 ? 2.3 : 2), colour, depth }); });
  shapes.show = (seconds = 0.9) => shapes.forEach((shape, index) => later(index * gap, () => bg(shape.form(seconds)))); shapes.hide = (seconds = 0.9) => shapes.forEach(shape => bg(shape.fade(seconds))); return shapes;
}
// 跟著經文自動亮起的圖畫
export const pictureHeight = () => P2() ? 6.5 : 5;
export function skyPictures(centre, { height = pictureHeight(), except = [], colour, limit = P2() ? 6 : 8, depth } = {}) {
  let shown = [], plan = [], quiet = 0; const used = new Set(), sky = { on: true, centre, clear(seconds = 0.7) { shown.forEach(shape => bg(shape.fade(seconds))); shown = []; } };
  onPhrase((phrase, number, index, phrases) => {
    if (!sky.on) return;
    if (index === 0) { plan = phrases.flatMap((text, at) => picturesIn(text, used, except).map(name => ({ name, at }))).slice(0, limit); if (plan.length) { sky.clear(); quiet = 0; plan.row = pictureRow(plan.map(item => item.name), sky.centre, height, { colour, depth }); } else if (++quiet > 1) sky.clear(1.2); }
    plan.forEach((item, order) => { if (item.at === index && plan.row) { const shape = plan.row[order]; shown.push(shape); bg(shape.form(0.9)); } });
  });
  return sky;
}
// 大老鷹：翅膀一上一下
export function eagleFlight(x, y, z, { scale = 1, speed = 3.4 } = {}) {
  const eagle = figure('greateagle:level', x, y, z, { k: scale, color: '#fff0d0' }); let beat = 0; eagle.shape.mat.color.set('#ffffff'); eagle.shape.u.uLit.value = 0.25;
  onUpdate(dt => { beat += dt * speed; eagle.shape.setArt('greateagle:' + ['up', 'level', 'down', 'level'][Math.floor(beat) % 4]); }); eagle.move = (nextX, nextY, seconds) => { const startX = eagle.shape.p.x; return tween(seconds, t => { eagle.shape.p.x = startX + (nextX - startX) * t; }); }; return eagle;
}
