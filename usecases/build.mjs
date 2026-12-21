// Renders each scene with Chrome, then annotates it with a real greenflame build.
// Usage: node usecases/build.mjs <path-to-greenflame.exe> [scene ...]
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { HEIGHT, WIDTH, scenes } from './scenes.mjs';

const [greenflame, ...only] = process.argv.slice(2);
if (!greenflame) throw new Error('Usage: node usecases/build.mjs <path-to-greenflame.exe> [scene ...]');
const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const here = fileURLToPath(new URL('.', import.meta.url));
const output = fileURLToPath(new URL('../assets/usecases/', import.meta.url));
const work = process.env.KEEP_SCENES ?? mkdtempSync(join(tmpdir(), 'greenflame-usecases-'));
mkdirSync(output, { recursive: true });
mkdirSync(work, { recursive: true });

for (const name of only.length ? only : Object.keys(scenes)) {
    const html = join(work, `${name}.html`);
    const plain = join(work, `${name}.png`);
    writeFileSync(html, scenes[name]);
    execFileSync(chrome, ['--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
        `--user-data-dir=${join(work, 'profile')}`, `--window-size=${WIDTH},${HEIGHT}`, `--screenshot=${plain}`, pathToFileURL(html).href], { stdio: 'ignore' });
    const notes = join(here, `${name}.json`);
    if (!existsSync(notes)) { console.log(`${name}: no annotations yet`); continue; }
    execFileSync(greenflame, ['--input', plain, '--annotate', notes, '--output', join(output, `${name}.png`), '--overwrite'], { stdio: 'inherit' });
    console.log(`${name}: done`);
}
if (!process.env.KEEP_SCENES) rmSync(work, { recursive: true, force: true });
