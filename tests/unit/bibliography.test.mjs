// The annotated bibliography: every work is really among the sources of the lessons to which it leads, and the drawing
// of the years says what the list says.
import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from '../support/files.mjs';
import { drawn, FIRST, LAST, works } from '../../tools/bibliography.mjs';
import { MODULES } from '../../site/assets/lab/modules.mjs';

const html = read('bibliografia.html');
const ITEMS = [
  ...html.matchAll(/<li id="([^"]+)" data-year="(\d+)" data-kind="(\w+)">([\s\S]*?)<\/li>/g),
].map(([, id, year, kind, text]) => ({ id, year: Number(year), kind, text }));
const lessons = module => JSON.parse(read(`content/it/lessons/${module}/indice.json`));
const plain = text => text.replace(/<[^>]+>/g, '');

test('la bibliografia comprende ogni parte del sito, nell’ordine del menu', () => {
  const parts = [...html.matchAll(/<h2><a href="lab\.html\?modulo=(\w+)">/g)].map(([, id]) => id);
  assert.deepEqual(
    parts,
    MODULES.map(({ id }) => id),
  );
  assert.ok(Object.values(works(html)).every(list => list.length >= 4));
});
test('ogni opera è fra le fonti delle lezioni a cui rinvia', () => {
  assert.equal(new Set(ITEMS.map(({ id }) => id)).size, ITEMS.length);
  for (const { id, year, text } of ITEMS) {
    assert.ok(year >= FIRST && year <= LAST, id);
    const cited = plain(/<p class="work">([\s\S]*?)<\/p>/.exec(text)[1]);
    assert.ok(cited.includes(String(year)), id + ': ' + cited);
    const surname = cited.split(',')[0].replace(' e altri', '').split(' ').at(-1);
    const places = [...text.matchAll(/modulo=(\w+)&amp;lezione=([\w-]+)" title="([^"]+)">/g)];
    if (!places.length) assert.match(text, /Le lezioni non lo citano/, id);
    for (const [, module, lesson, title] of places) {
      const found = lessons(module).find(({ file }) => file === lesson + '.md');
      assert.equal(found?.titolo, title, id);
      const whole = found.fonti.some(one => one.includes(surname) && one.includes(String(year)));
      // The books that the lessons cite by paragraph: «Mermin, §2.2».
      const short = found.fonti.some(one => one.startsWith(surname + ', ') && /§|\bapp\.|\bpp\./.test(one));
      assert.ok(whole || short, `${id}: ${module}/${lesson} non la cita`);
    }
  }
});
test('gli anni disegnati sono quelli dell’elenco, e la pagina di ingresso dichiara quante opere sono', () => {
  assert.equal(drawn(html), html, 'node tools/bibliography.mjs');
  assert.equal((html.match(/<svg class="strip"/g) ?? []).length, Object.keys(works(html)).length);
  const marks = html.match(/<(?:circle class="fonte"|path class="(?:studio|manuale)")/g).length;
  assert.equal(marks, ITEMS.length);
  assert.ok(read('index.html').includes(`${ITEMS.length} opere da leggere accanto alle lezioni`));
});
