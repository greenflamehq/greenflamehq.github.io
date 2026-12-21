import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL(file, import.meta.url));
const home = read('index.html').toString();
const detail = read('screenshot.html').toString();
const images = [...home.matchAll(/<a href="screenshot\.html#([^"]+)"[^>]*><img src="([^"]+)" width="(\d+)" height="(\d+)"[^>]* alt="([^"]+)"/g)];
assert.equal(images.length, 5);
assert.equal([...home.matchAll(/data-slide="/g)].length, images.length, 'One picker button per slide');
for (const [, id, src, width, height] of images) {
    const png = read(src);
    assert.equal(png.readUInt32BE(16), Number(width), `${src}: width`);
    assert.equal(png.readUInt32BE(20), Number(height), `${src}: height`);
    assert.ok(detail.includes(`id="${id}"`) && detail.includes(src), `${id}: missing from screenshot.html`);
    assert.ok(JSON.parse(read(`usecases/${id}.json`)).annotations.length, `${id}: missing annotations`);
}
console.log('Slideshow checks passed.');
