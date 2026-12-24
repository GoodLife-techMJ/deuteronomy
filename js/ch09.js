// 申命記第九章：五幕。亞衲族 → 四十晝夜 → 摔碎 → 細如灰塵 → 俯伏
import { Actor, P2, R, age, bg, carry, dustUp, field, fire, fly, later, people, play, presence, rain, rig, setMood, tally, tween, tweenEnv, vanish, veil } from './kit.js';
import { faceEveryone, israelites, nameTag, showName, tremble, walkTo } from './troupe.js';
import { pillar } from './signs.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, each, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, picture, pictureHeight, skyPictures } from './visions.js';
import { march } from './journey.js';
import { burningMountain } from './horeb.js';
import { bonfire } from './town.js';
import { rejoice } from './sanctuary.js';
import { highlight, sparkle } from './deeds.js';

async function sonsOfAnak() {
  field({ ...SKY.morning, place: 'jordanbank' }, { x0: -34, w: 110, hill: 0.6, n: 560, fl: 0.1, cr: 0.02, sun: [0.12, 0.2], water: true, h: (x, z) => { const bank = z + 5.8; return bank < 0 && bank > -6 ? -1.4 : 0.75; } }); setMood('sky'); const walls = [[4, 1], [10.6, 1.12], [17.2, 1]].map(([x, scale]) => new Actor(x === 10.6 ? 'citywall:gate' : 'citywall:x', x, -13, { scale: scale * 1.5, shadow: false })), towers = [7, 14].map(x => new Actor('tower:1', x, -13.6, { scale: 1.6, shadow: false })), crowd = israelites(P2() ? 7 : 11, 5, { spacing: 1, z: -1 }); faceEveryone(crowd, 'up'); await arrive(10, '走到河邊往對面看', { up: [4.4, 3.6] }); const giants = people([['enemy', 7.4, -10, 'ash', 2.2], ['foreignking', 10.4, -10.4, 'plum', 2.4], ['enemy', 13.4, -10, 'ash', 2.2]], { birth: 0.001 }), flame = pillar(10, -7, { width: 3.6, height: 14, y: 0.2, heat: 1 });
  await tell(1, 3, { '你當聽': 'light', '高得頂天': () => { play('rumble'); bg(tween(1.6, t => { rig.shake = 0.12 * Math.sin(t * Math.PI); })); }, '亞衲族的人': () => { each(giants, 0.3, person => bg(person.a.birth(1.4))); play('low'); }, '站立得住': () => tremble(crowd), '如同烈火': () => { bg(flame.to(1.1, 1)); play('fire'); play('light'); }, '制伏在你面前': () => { giants.forEach(person => bg(vanish(person, 1.6))); play('rise'); } });
  const good = picture('human:father:down:ochre', 7.4, P2() ? 6.6 : 5, { size: 2.4 }), mark = skyPictures(10, { except: ['子孫'] }); good.height = 0; await tell(4, 6, { '是因我的義': () => { bg(flame.to(0, 1.6)); crowd.forEach(person => person.face('side')); play('low'); }, '並不是因你的義': () => { faceEveryone(crowd, 'glum'); play('thud'); }, '堅定他': () => { play('harp'); faceEveryone(crowd, 'up'); }, '硬著頸項': 'low' }, { endHold: 2 }); mark.on = false; await close(); return [walls, towers];
}

async function fortyDaysOnTheMount() {
  const fire = burningMountain({}, { centre: 11, blaze: 0.7, crowd: P2() ? 7 : 11 }); await arrive(11, '回到何烈山', { up: [5, 4.2], reach: [6.6, 11, 10] }); await tell(7, 8, { '記念不忘': 'low', '悖逆耶和華': () => faceEveryone(fire.people, 'side'), '又惹耶和華發怒': () => { bg(fire.lightning()); bg(fire.burn(1.2, 1)); } }); await close(1);
  // 山上：雲裡，只有摩西
  await changeScene(() => { field({ ...SKY.mist, place: 'horeb', top: '#8c94b0', mid: '#c8b8b8', bot: '#f0dcc0', stars: 0 }, { x0: -34, w: 90, hill: 2, n: 40, fl: 0, cr: 0, sun: null }); setMood('light'); [[3, 1.4], [17, 1.6], [20, 1.2]].forEach(([x, scale]) => new Actor('veg:red:1', x, -4.6, { scale })); }, { dark: 0.1 }); const moses = people([['mosesmid', 9.4, -1, 'dim']], { sp: 1.2 })[0], light = presence(11.4, -2.2, 0.7, 12), stones = new Actor('tablets:blank', 11.4, -2, { scale: 1, y: 1.5, birth: 0.001, edge: '#ffe2a0' }); bg(light.to(1, 2)); moses.face('bow'); standBy(10);
  await tell(9, 10, { '四十晝夜': () => { bg(tally('在山上', 0, 40, '晝夜', 4)); for (let i = 0; i < 4; i++) later(i * 1.1, () => bg(tweenEnv(i % 2 ? { hemiI: 1.3, keyI: 1.3, stars: 0 } : { hemiI: 0.6, keyI: 0.5, stars: 0.8 }, 1))); }, '兩塊石版交給我': () => { age(); bg(stones.birth(1.4)); moses.face('up'); play('light'); }, '指頭寫的': () => { play('star'); sparkle(11.4, 3, -1.8, '#ffe2a0', 30); stones.setArt('tablets'); bg(light.to(2, 1.4)); }, '從火中': 'rumble' });
  await tell(11, 12, { '約版': () => { bg(fly(stones, () => [moses.p.x + 0.3, 1.5, -0.8], 1.2, 0.8).then(() => { stones.remove(); moses.stones = carry('tablets', moses, 0.1, 0.62, { scale: 0.56, sink: 0 }); })); play('chime'); }, '趕快下去': () => { play('thunder'); moses.face('down'); bg(light.to(0.3, 1)); bg(tweenEnv({ ...SKY.storm }, 2)); }, '鑄成了偶像': () => { glimpse('goldcalf!', 10, pictureHeight() - 0.6, { size: 3 }); play('low'); } }, { endHold: 2 }); await close();
}

async function brokenStones() {
  const fire = burningMountain({ ...SKY.ember }, { centre: 11, blaze: 0.6, crowd: 0, lamp: 26 }), calf = new Actor('goldcalf', 13.4, -2.4, { scale: 1.3 }), dancers = israelites(P2() ? 7 : 11, 9.4, { spacing: 1.05, z: -0.9, offset: 1 }), moses = people([['mosesmid', 4.4, -1, 'dim']], { sp: 1.8 })[0], stones = carry('tablets', moses, 0.1, 0.62, { scale: 0.6, sink: 0 }); bonfire(16.6, -1.8, 0.8); let dancing = rejoice(dancers, { centre: 12, colours: ['#ffb060', '#ff8a50'] }); moses.face('side'); await arrive(11, '跟著摩西下山', { mark: 5.4, up: [5, 4], reach: [6.6, 11, 10] });
  await tell(13, 15, { '硬著頸項': 'low', '從天下塗抹': 'thunder', '更大更強': 'wind', '轉身下山': () => { bg(walkTo(moses, 7.6, -0.8)); play('step'); }, '被火燒著': () => { bg(fire.burn(1.2, 1.4)); play('fire'); }, '兩手之中': () => highlight(moses, 3) });
  await tell(16, 17, { '我一看見': () => { dancing.on = false; dancers.forEach(person => { person.a.mesh.rotation.z = 0; person.face('side', true); }); play('low'); }, '鑄成了牛犢': () => sparkle(13.4, 2.6, -2, '#ffd860'), '扔下去': () => { stones.off(); moses.face('pray'); bg(fly(stones, () => [9.4, 0.8, 0.2], 0.7, 1.6).then(() => { stones.setArt('tabletsbroken'); play('crack'); play('thud'); dustUp(9.4, 2.4, 34); bg(tween(0.9, t => { rig.shake = 0.3 * (1 - t); })); tremble(dancers, 0.1); })); }, '摔碎了': () => { dancers.forEach(person => person.face('bow')); play('low'); } }, { endHold: 2.8 }); await close(); dancing = null;
}

async function fineAsDust() {
  field({ ...SKY.night, place: 'horeb' }, { x0: -34, w: 100, hill: 1.6, n: 60, fl: 0, cr: 0, water: true, h: (x, z) => { const bank = z + 4.6 + Math.sin(x * 0.3) * 0.4; return bank < 0 && bank > -2.6 ? -1 : 0.75; } }); setMood('grief'); new Actor('mountain:horeb', 6, -17, { scale: 1, shadow: false }); const moses = people([['mosesmid', 9.6, -1.2, 'dim']], { sp: 1.6 })[0], aaron = people([['aaron', 13.6, -1, 'linen']], { sp: 1.4 })[0], light = presence(9.6, -2, 0.44, 7); moses.face('bow'); aaron.face('glum'); await arrive(10, '走到俯伏的摩西旁邊');
  await tell(18, 20, { '俯伏': () => { bg(tally('俯伏', 0, 40, '晝夜', 3.6)); play('low'); }, '甚害怕': () => { age(); tremble([moses]); play('thunder'); }, '應允了我': () => { bg(light.to(1.2, 2)); moses.face('up'); play('harp'); }, '亞倫': () => { showName(nameTag(aaron, '亞倫'), 3); aaron.face('bow'); }, '為亞倫祈禱': () => { bg(walkTo(moses, 12.4, -1)).then(() => moses.face('pray')); play('harp'); } });
  const calf = new Actor('goldcalf', 7, -1.8, { scale: 1.1 }), blaze = fire(7, -1.6, 0.9, 1.5, 0); bg(walkTo(moses, 8.8, -1, true)); await tell(21, 21, { '用火焚燒': () => { bg(tween(1, t => { blaze.k = t; })); play('fire'); }, '搗碎磨得很細': () => { bg(veil(calf, 0.001, 1.8)); play('crack'); }, '細如灰塵': () => { new Actor('ash', 7, -1.4, { scale: 1.2 }); bg(tween(1, t => { blaze.k = 1 - t; })); }, '撒在': () => { moses.face('up'); rain(70, () => ({ x: 7 + R() * 2, y: 1.8, z: -1.6, vx: 0.6 + R(), vz: -2, vy: 0.4, life: 1.8, size: 0.05, color: R() < 0.5 ? '#c8b060' : '#8c8478', bright: 1, g: 1.4 })); play('splash'); } }, { endHold: 3 }); await close();
}

async function lyingBeforeHim() {
  const walk = march({ ...SKY.dust, place: 'paran' }, { count: 12, speed: 1.1 }); await setOut(0); await walkAndListen([[15, '走過他備拉、瑪撒、基博羅‧哈他瓦', 22, 24, { '他備拉': () => { play('fire'); walk.crowd.slice(0, 5).forEach(person => person.face('glum')); }, '瑪撒': 'splash', '基博羅': 'low', '加低斯': 'step', '不信服他': 'low', '常常悖逆': () => bg(tweenEnv({ ...SKY.dusk }, 3)) }]]); await close(1);
  await changeScene(() => { field({ ...SKY.deepnight, place: 'horeb' }, { x0: -34, w: 100, hill: 1.6, n: 50, fl: 0, cr: 0 }); setMood('night'); new Actor('mountain:horeb', 15, -17, { scale: 1, shadow: false }); }, { dark: 0.1 }); const moses = people([['mosesmid', 10, -1, 'dim']])[0], light = presence(10, -2, 0.5, 9); moses.face('bow'); standBy(10); skyPictures(10, { except: ['埃及', '大能的手'] });
  await tell(25, 29, { '照舊俯伏': 'low', '求你不要滅絕': () => { moses.face('pray'); play('harp'); bg(light.to(0.6, 2)); }, '大力救贖': 'light', '亞伯拉罕': () => { bg(light.to(1, 1.4)); play('chime'); }, '頑梗': () => moses.face('bow'), '在曠野殺他們': 'wind', '是你的百姓': () => { moses.face('pray'); play('rise'); bg(light.to(1.8, 2)); bg(tweenEnv({ ...SKY.dawn, stars: 0.4 }, 6)); }, '伸出來的膀臂': () => glimpse('hand', 10, pictureHeight(), { size: 3.4 }) }, { endHold: 2.8 }); await close();
}

export const SCENES = [sonsOfAnak, fortyDaysOnTheMount, brokenStones, fineAsDust, lyingBeforeHim];
