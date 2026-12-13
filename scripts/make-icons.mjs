// Makes every icon size from www/icon.png (or the stand-in caribou if you have not added one).
import { existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const at = (p) => fileURLToPath(new URL('../' + p, import.meta.url));
const mine = at('www/icon.png');
const source = existsSync(mine) ? mine : at('scripts/stand-in-icon.svg');
const BG = '#0b1016'; // used to fill any transparent corners

const art = await sharp(source).resize(1024, 1024, { fit: 'contain', background: BG }).flatten({ background: BG }).png().toBuffer();
const edge = await sharp(art).extract({ left: 6, top: 6, width: 1, height: 1 }).raw().toBuffer();
const pad = { r: edge[0], g: edge[1], b: edge[2] };

mkdirSync(at('www/icons'), { recursive: true });
const size = (n) => sharp(art).resize(n, n).png();
await size(512).toFile(at('www/icons/emblem.png'));
await size(192).toFile(at('www/icons/icon-192.png'));
await size(512).toFile(at('www/icons/icon-512.png'));
await size(180).toFile(at('www/icons/apple-180.png'));
// maskable: art shrunk to the safe zone so launchers can cut any shape
await sharp(await size(410).toBuffer()).extend({ top: 51, bottom: 51, left: 51, right: 51, background: pad }).png().toFile(at('www/icons/maskable-512.png'));
console.log('icons made from ' + (source === mine ? 'www/icon.png' : 'the stand-in caribou (add www/icon.png to use yours)'));
