// Safe to run again and again: adds the vibrate permission, your launcher icon and splash.
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const at = (p) => fileURLToPath(new URL('../' + p, import.meta.url));
const main = at('android/app/src/main');
if (!existsSync(main)) { console.error('No android/ folder yet. Run: npm run android:add'); process.exit(1); }

const manifestPath = main + '/AndroidManifest.xml';
let manifest = readFileSync(manifestPath, 'utf8');
if (!manifest.includes('android.permission.VIBRATE')) {
  manifest = manifest.replace('</manifest>', '    <uses-permission android:name="android.permission.VIBRATE" />\n</manifest>');
  writeFileSync(manifestPath, manifest);
}

const art = await sharp(at('www/icons/emblem.png')).resize(512, 512).png().toBuffer();
const edge = await sharp(art).extract({ left: 3, top: 3, width: 1, height: 1 }).raw().toBuffer();
const pad = { r: edge[0], g: edge[1], b: edge[2] };
const hex = '#' + [edge[0], edge[1], edge[2]].map((v) => v.toString(16).padStart(2, '0')).join('');
const circle = (n) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}"><circle cx="${n / 2}" cy="${n / 2}" r="${n / 2}"/></svg>`);

for (const [density, scale] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
  const dir = `${main}/res/mipmap-${density}`;
  mkdirSync(dir, { recursive: true });
  const n = 48 * scale, full = 108 * scale, inner = 72 * scale, gap = (full - inner) / 2;
  const small = await sharp(art).resize(n, n).png().toBuffer();
  writeFileSync(dir + '/ic_launcher.png', small);
  await sharp(small).ensureAlpha().composite([{ input: circle(n), blend: 'dest-in' }]).png().toFile(dir + '/ic_launcher_round.png');
  await sharp(await sharp(art).resize(inner, inner).png().toBuffer())
    .extend({ top: gap, bottom: gap, left: gap, right: gap, background: pad }).png().toFile(dir + '/ic_launcher_foreground.png');
}
writeFileSync(main + '/res/values/ic_launcher_background.xml',
  `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">${hex}</color>\n</resources>\n`);

// splash: your emblem on black, same pixel size as each template splash
const round = await sharp(art).ensureAlpha().composite([{ input: circle(512), blend: 'dest-in' }]).png().toBuffer();
for (const folder of readdirSync(main + '/res').filter((f) => f.startsWith('drawable'))) {
  const file = `${main}/res/${folder}/splash.png`;
  if (!existsSync(file)) continue;
  const { width, height } = await sharp(readFileSync(file)).metadata();
  const logo = await sharp(round).resize(Math.round(Math.min(width, height) * 0.4)).png().toBuffer();
  const out = await sharp({ create: { width, height, channels: 3, background: '#000000' } }).composite([{ input: logo }]).png().toBuffer();
  writeFileSync(file, out);
}
console.log('android patched: vibrate permission, launcher icons, splash');
