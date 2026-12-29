import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('downloads.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('index.html', import.meta.url), 'utf8');
const release = (version, published_at, prerelease = false) => ({
    tag_name: `v${version}`, published_at, prerelease,
    assets: [`greenflame-${version}-win-x64.exe`, 'greenflame.exe'].map(name => ({
        name, browser_download_url: `https://github.com/greenflamehq/greenflame/releases/download/v${version}/${name}`,
    })),
});
async function check(releases, ok = true) {
    const nodes = Object.fromEntries(['installer', 'portable', 'release-version', 'bottom-release-version']
        .map(id => [id, { href: 'fallback', textContent: 'fallback' }]));
    await runInNewContext(script, {
        fetch: async () => ({ ok, status: 403, json: async () => releases }),
        document: { getElementById: id => nodes[id], querySelectorAll: selector => [nodes[selector.match(/"(.+)"/)[1]]] }, console: { warn() {} },
    });
    return nodes;
}
const older = release('1.0.0', '2026-09-01');
const latest = release('1.1.0-rc1', '2026-09-12', true);
const draft = { ...release('2.0.0', '2026-09-13'), draft: true };
const updated = await check([older, draft, latest]);
assert.equal(updated['release-version'].textContent, 'v1.1.0-rc1 · pre-release');
assert.equal(updated['bottom-release-version'].textContent, updated['release-version'].textContent);
assert.equal(updated.installer.href, latest.assets[0].browser_download_url);
assert.equal(updated.portable.href, latest.assets[1].browser_download_url);
assert.equal((await check([older]))['release-version'].textContent, 'v1.0.0');
for (const nodes of [await check([], false), await check([]), await check([{ ...latest, assets: [] }])]) {
    assert.ok(Object.values(nodes).every(node => node.href === 'fallback' && node.textContent === 'fallback'));
}
const links = kind => [...html.matchAll(new RegExp(`data-download="${kind}" href="([^"]+)"`, 'g'))].map(match => match[1]);
const base = 'https://github.com/greenflamehq/greenflame/releases/download/v2.0.0/';
assert.equal(links('installer').length, 4, 'Header, hero, closing CTA, and the phone fallback');
assert.ok(links('installer').every(href => href === `${base}greenflame-2.0.0-win-x64.exe`));
assert.equal(links('portable').length, 2, 'Hero and closing CTA portable links');
assert.ok(links('portable').every(href => href === `${base}greenflame.exe`));
assert.match(html, /"downloadUrl": "https:\/\/github\.com\/greenflamehq\/greenflame\/releases\/download\/v2\.0\.0\/greenflame-2\.0\.0-win-x64\.exe"/);
assert.equal((html.match(/release-version">v2\.0\.0</g) ?? []).length, 2);
// Every page shares one header, apart from the current-page mark and how it links to the guide.
const header = file => readFileSync(new URL(file, import.meta.url), 'utf8').match(/<header class="top">[\s\S]*?<\/header>/)[0]
    .replace(/<(a|span) class="top-link"[^>]*>the guide<\/\1>/, 'GUIDE');
for (const file of ['guide.html', '404.html']) assert.equal(header(file), header('index.html'), `${file}: header differs from the homepage`);
console.log('Homepage download checks passed.');
