import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const pages = ['index.html', ...readdirSync(join(root,'work')).filter(f => f.endsWith('.html')).map(f => 'work/' + f)];
const read = path => readFileSync(resolve(root, path), 'utf8');
const site = 'https://rndisaac.com/';
const map = read('sitemap.xml');
let links = 0;
for (const page of pages) {
  const html = read(page);
  assert(html.includes('property="og:url" content="' + site), page);
  const url = site + (page === 'index.html' ? '' : page);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, page);
  assert(html.includes('rel="canonical" href="' + url + '"'), page);
  assert(map.includes('<loc>' + url + '</loc>'), page);
  assert(html.includes('Isaac-A-Resume.pdf'), page);
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(ld.url, url);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate ID in ' + page);
  for (const [tag] of html.matchAll(/<img\s[^>]+>/g)) assert(tag.includes('alt="'), tag);
  for (const [, dest] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(dest)) continue;
    const [file, hash] = dest.split('#');
    const [path] = file.split('?');
    const pathToCheck = path ? join(dirname(page), path, path.endsWith('/') ? 'index.html' : '') : page;
    const resolved = resolve(root,pathToCheck);
    assert(!relative(root,resolved).startsWith('..') && existsSync(resolved), page + ' → ' + dest);
    if (hash) assert(read(resolved).includes('id="' + hash + '"'), page + ' → ' + dest);
    links++;
  }
}
const home = read('index.html');
assert.equal((home.match(/class="scene"/g) || []).length, 3);
assert.equal((home.match(/data-slide="/g) || []).length, 3);
assert(home.includes('id="rotation"'));
for (const [year, award] of [[2024, 'Spot'],[2025, 'Budding Star'],[2026, 'Shining Star']]) {
  assert(home.includes('>' + year + '</time><strong>' + award + ' Award</strong>'));
  assert(home.includes('"msg ' + award + ' Award ' + year + '"'));
}
assert(read('work/pothole-detection.html').includes('TIJERA001034'));
assert(read('robots.txt').includes(site+'sitemap.xml'));
assert.equal(read('Isaac-A-Resume.pdf').slice(0,5), '%PDF-');
console.log(pages.length + ' pages and ' + links + ' local references checked.');
