// 申命記的人物：頭髮、頭帶的顏色（w 女、nb 沒有鬍子、eg 項圈，祭司胸牌也用這個）
import { WHO } from './art.js';
Object.assign(WHO, {
  moses: { hair: 'white', band: '#f4e2a8' }, joshua: { hair: 'dark', band: '#f0a050' }, caleb: { hair: 'grey', band: '#a8d070' }, eleazar: { hair: 'grey', eg: 1, crown: '#f4f0e0' }, priest: { hair: 'dark', band: '#fff6e0' }, aaron: { hair: 'white', eg: 1, crown: '#f4f0e0' },
  og: { hair: 'black', crown: '#c89030' }, sihon: { hair: 'auburn', crown: '#c89030' }, balaam: { hair: 'grey', band: '#a070c0' },
  stranger: { hair: 'black', band: '#c08050' }, orphan: { hair: 'brown', nb: 1, band: '#b0a890' }, orphangirl: { w: 1, hair: 'brown', band: '#c0a8a0' }, widow: { w: 1, hair: 'veil', band: '#6c5c78' }, judge: { hair: 'white', band: '#ffd070' }, prophet: { hair: 'brown', band: '#d8a860' }, herdsman: { hair: 'brown', band: '#90b068' }, reaper: { hair: 'auburn', band: '#f0d080' }, king: { hair: 'dark', crown: '#ffd24a' },
  mother: { w: 1, hair: 'dark', band: '#a0c8f0' }, father: { hair: 'dark', band: '#ffd070' }, bride: { w: 1, hair: 'veil', band: '#ffe0f0' }, soldier: { hair: 'black', band: '#c04838' }, officer: { hair: 'grey', band: '#e0b050' }, enemy: { hair: 'black', band: '#60606c' }, foreignking: { hair: 'black', crown: '#a0a0b0' },
});
