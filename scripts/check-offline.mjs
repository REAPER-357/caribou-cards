// Fails the build if anything in www/ would load from the internet.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const www = fileURLToPath(new URL('../www', import.meta.url));
const bad = /(?:\ssrc=|<link[^>]*\shref=|url\(|@import\s+|fetch\(|import\s*\(?|from\s)\s*["'`]?https?:\/\//i;
const found = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(html|js|css|json)$/.test(name))
      readFileSync(path, 'utf8').split('\n').forEach((line, i) => { if (bad.test(line)) found.push(path + ':' + (i + 1)); });
  }
})(www);
if (found.length) { console.error('Network loads found:\n' + found.join('\n')); process.exit(1); }
console.log('offline check passed');
