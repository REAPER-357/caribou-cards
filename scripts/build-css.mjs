import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const cli = createRequire(import.meta.url).resolve('tailwindcss/lib/cli.js');
execFileSync(process.execPath, [cli, '-i', 'src/tailwind.css', '-o', 'www/css/app.css', '--minify'], { cwd: root, stdio: 'inherit' });
