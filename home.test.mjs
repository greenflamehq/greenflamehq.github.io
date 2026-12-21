import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL(file, import.meta.url));
const home = read('index.html').toString();
const detail = read('screenshot.html').toString();
const ids = [...home.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'IDs must be unique');
for (const [, id] of home.matchAll(/(?:href="#|for="|aria-labelledby=")([^"]+)"/g)) assert.ok(ids.includes(id), `Missing target: ${id}`);

// Every picture must exist at its declared size.
for (const [, src, width, height] of home.matchAll(/<img src="([^"]+)" width="(\d+)" height="(\d+)"/g)) {
    const png = read(src);
    assert.equal(png.readUInt32BE(16), Number(width), `${src}: width`);
    assert.equal(png.readUInt32BE(20), Number(height), `${src}: height`);
}
const examples = [...home.matchAll(/<a href="screenshot\.html#([^"]+)"[^>]*><img src="([^"]+)"[^>]* alt="[^"]+"/g)];
assert.equal(examples.length, 5);
for (const [, id, src] of examples) {
    assert.ok(home.includes(`<label for="use-${id}">`), `${id}: missing from the list`);
    assert.ok(detail.includes(`id="${id}"`) && detail.includes(src), `${id}: missing from screenshot.html`);
    assert.ok(JSON.parse(read(`usecases/${id}.json`)).annotations.length, `${id}: missing annotations`);
}
assert.equal((home.match(/<input type="radio"[^>]* checked>/g) ?? []).length, 1, 'One example starts open');

// The toolbar must keep the app's 14 buttons, and its gaps before the cursor and help buttons.
const slots = [...home.matchAll(/class="tool" style="--n:(\d+)"/g)].map(match => Number(match[1]));
const expected = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 15];
assert.deepEqual(slots, [...expected, ...expected]);
console.log('Homepage checks passed.');
