// 申命記第十八章：三幕。祭司利未人 → 不可學著行 → 像我
import { Beast, P2, bg, face, field, figure, fire, flash, me, people, play, presence, setMood, tween, tweenEnv, vanish, wind } from './kit.js';
import { faceEveryone, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight, skyPictures } from './visions.js';
import { assembly } from './moab.js';
import { burningMountain } from './horeb.js';
import { inHands } from './land.js';
import { cityGate } from './town.js';
import { feast, sanctuary } from './sanctuary.js';
import { highlight, sparkle } from './deeds.js';


async function theLevites() {
  const place = sanctuary({ ...SKY.dawn, stars: 0 }, { centre: 11, priests: 3 }), bringers = people([['father', 6.4, -0.6, 'ochre'], ['reaper', 5.2, -0.9, 'moss']], { sp: 1.8 }), ram = new Beast('ram', 7.6, 0, { sp: 1.4 }); inHands(bringers[0], 'sheaf', { scale: 0.6 }); await arrive(10, '清早走到會幕前'); const sky = skyPictures(10.6, { height: pictureHeight() + 1.4, except: ['祭司', '利未人', '子孫'] });
  await tell(1, 5, { '無分無業': () => { place.priests.forEach(person => person.face('down')); play('low'); }, '他們的產業': () => { play('light'); bg(place.glory.to(1.6, 1.6)); }, '獻牛或羊': () => { bg(ram.go(8.8, -1)); play('sheep'); }, '新酒和油': 'pop', '剪的羊毛': 'chime', '永遠奉耶和華的名': () => { bg(place.altar.burn(0.8)); play('harp'); } });
  const levite = people([['levi', 1, 0.2, 'sky']], { sp: 2.2 })[0]; await tell(6, 8, { '寄居在以色列中': () => { bg(walkTo(levite, 9, -0.4)); play('step'); }, '一心願意': () => { highlight(levite, 4); play('heart'); }, '奉耶和華─他': () => { levite.wear('linen'); play('light'); }, '與他們同吃': () => { bg(walkTo(levite, 12, -1.6)).then(() => levite.face('down')); feast(13.6, -0.6, 1); play('chime'); } }, { endHold: 2.4 }); sky.on = false; await close();
}

async function doNotLearnTheirWays() {
  field({ ...SKY.mist, place: 'nod', top: '#4c4860', mid: '#7c6c80', bot: '#b0989c', fog: '#847484', hemiI: 0.95, keyI: 0.95, stars: 0.2 }, { x0: -34, w: 110, hill: 1.2, n: 120, fl: 0, cr: 0, sun: null }); setMood('grief'); const charmers = people([['sage', 7, -1.8, 'plum'], ['sageb', 9.4, -2.2, 'ash'], ['merchant', 11.8, -2, 'plum'], ['crone', 14, -1.8, 'ash']]), smoke = [7.8, 12.8].map(x => { const brazier = fire(x, -2.2, 0.8, 0.6, 1); brazier.smoke = true; return brazier; }); charmers.forEach(person => person.face('pray')); await arrive(10, '從占卜的人旁邊走過去');
  await tell(9, 12, { '不可學著行': 'low', '使兒女經火': () => { bg(tween(1.4, t => { flash.black = 0.35 * Math.sin(t * Math.PI); })); play('low'); }, '占卜的': () => highlight(charmers[0], 2, '#c8a0ff'), '觀兆的': () => highlight(charmers[1], 2, '#c8a0ff'), '用法術的': () => highlight(charmers[2], 2, '#c8a0ff'), '交鬼的': () => { highlight(charmers[3], 2, '#c8a0ff'); play('wind'); }, '為耶和華所憎惡': () => { smoke.forEach(brazier => { brazier.smoke = false; bg(tween(1.4, t => { brazier.k = 1 - t; })); }); play('breath'); }, '面前趕出': () => { charmers.forEach(person => bg(vanish(person, 2))); wind(30); } });
  await tell(13, 14, { '作完全人': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0 }, 4)); face('up'); play('light'); bg(presence(me.p.x, -1, 0.55, 9).to(1.3, 2)); }, '觀兆的': 'low', '不許你這樣行': 'harp' }, { endHold: 2.6 }); await close();
}

async function aProphetLikeMe() {
  const camp = assembly({ ...SKY.night }, { fires: true, count: P2() ? 12 : 18, offset: 10, leaders: true, mood: 'night' }); await arrive(10, '走到營火旁'); const far = figure('human:prophet:down:fine', 10, pictureHeight() - 0.4, -4.4, { k: P2() ? 1.5 : 1.3, color: '#fff0c8' }); await tell(15, 15, { '興起一位先知': () => { bg(far.form(2.4)); play('light'); bg(tweenEnv({ stars: 1.8 }, 2)); }, '像我': () => { highlight(camp.moses, 3); play('chime'); }, '聽從他': () => { camp.crowd.respond('up', 5); play('rise'); } }, { endHold: 2.6 }); await close(1);
  const fireScene = await changeScene(() => burningMountain({}, { centre: 11, blaze: 1 }), { dark: 0.1 }), moses = people([['mosesmid', 12.4, -2.4, 'dim']], { sp: 1.6 })[0]; standBy(11, { up: [5.2, 4.2], reach: [6.6, 11, 10] }); await tell(16, 18, { '大會的日子': 'rumble', '求你不再': () => { faceEveryone(fireScene.people, 'bow'); play('low'); }, '看見這大火': () => bg(fireScene.quake(0.16)), '他們所說的是': () => { moses.face('up'); play('light'); }, '像你': () => highlight(moses, 4), '將當說的話傳給他': () => { sparkle(12.4, 2.6, -2, '#ffe2a0', 30); play('harp'); }, '都傳給他們': () => { moses.face('down'); faceEveryone(fireScene.people, 'up'); } }); await close(1);
  const again = await changeScene(() => { const gate = cityGate({ ...SKY.storm }, { centre: 10, elders: 2 }); return gate; }, { dark: 0.1 }), speaker = people([['sage', 8.6, -1.2, 'plum']], { sp: 1.6 })[0], hearers = people([['father', 12, -0.7, 'ochre'], ['mother', 13.1, -1, 'teal'], ['boy', 11, -0.4, 'sky', 0.7]]); faceEveryone(hearers, 'side', true); standBy(10); await tell(19, 22, { '不聽他': 'low', '擅敢託我的名': () => { speaker.face('pray'); play('thud'); }, '別神': () => glimpse('idol!', 10, pictureHeight() + 1, { size: 2.4 }), '怎能知道': () => { hearers[2].face('up'); play('chime'); }, '若不成就': () => { speaker.face('glum'); play('low'); }, '不要怕他': () => { bg(vanish(speaker, 2)); bg(tweenEnv({ ...SKY.morning }, 4)); faceEveryone(hearers, 'down'); play('light'); } }, { endHold: 2.4 }); await close(); return again;
}

export const SCENES = [theLevites, doNotLearnTheirWays, aProphetLikeMe];
