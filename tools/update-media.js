#!/usr/bin/env node
/*
 * Збирає assets/img/cases/manifest.json зі вмісту папок із фото.
 *
 *   node tools/update-media.js
 *
 * Папки знаходяться автоматично (нові кейси додавати в скрипт не треба):
 *   assets/img/cases/case-01, case-02, ... case-NN  ->  ключ "case-NN"        (головна)
 *   assets/img/creo/<назва>                          ->  ключ "creo-<назва>"   (сторінка CREO)
 *
 * Правила:
 *   - обкладинка = файл cover.* (якщо є), інакше ПЕРШИЙ файл за назвою
 *   - далі фото в галереї за назвою: 01-..., 02-..., 10-...
 *   - формати: jpg, jpeg, png, webp, avif, gif
 *   - порожня або видалена папка -> ключ прибирається, сайт бере фото з HTML
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'img', 'cases', 'manifest.json');
const EXT = /\.(jpe?g|png|webp|avif|gif)$/i;
const COVER = /^cover\./i;
const nat = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });

const GROUPS = [
  { dir: 'assets/img/cases', match: /^case-\d+$/i, key: (n) => n.toLowerCase() },
  { dir: 'assets/img/creo', match: /^[^.]/, key: (n) => 'creo-' + n.toLowerCase() }
];

const manifest = {};
GROUPS.forEach((g) => {
  const base = path.join(ROOT, g.dir);
  let dirs = [];
  try {
    dirs = fs.readdirSync(base, { withFileTypes: true })
      .filter((d) => d.isDirectory() && g.match.test(d.name))
      .map((d) => d.name).sort(nat);
  } catch (e) { /* папки немає */ }

  dirs.forEach((name) => {
    const rel = g.dir + '/' + name;
    const files = fs.readdirSync(path.join(base, name))
      .filter((f) => EXT.test(f))
      .sort((a, b) => (COVER.test(b) - COVER.test(a)) || nat(a, b));
    const key = g.key(name);
    if (!files.length) { console.log('—  ' + key + ': папка порожня, пропущено'); return; }
    manifest[key] = files.map((f) => rel + '/' + encodeURIComponent(f));
    console.log('✔  ' + key.padEnd(20) + files.length + ' фото, обкладинка: ' + files[0]);
  });
});

fs.writeFileSync(OUT, JSON.stringify(manifest, null, 2) + '\n');
console.log('\nmanifest.json оновлено (' + Object.keys(manifest).length + ' галерей).');
