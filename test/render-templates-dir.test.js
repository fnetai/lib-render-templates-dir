import { test, expect, beforeEach, afterEach } from 'bun:test';
import { mkdtempSync, rmSync, writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import renderTemplatesDir from '../.workspace/bun/dist/default/esm/index.js';

// A folder of templates in a folder of its own: two .njk files (one in a subfolder, one that
// includes a partial), a plain file, a dot file, and a folder to ignore.
let root, dir, outDir;
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'render-templates-dir-'));
  dir = join(root, 'templates');
  outDir = join(root, 'out');
  mkdirSync(join(dir, 'sub'), { recursive: true });
  mkdirSync(join(dir, 'skip'));
  writeFileSync(join(dir, 'readme.md.njk'), '# {{ title }}\n');
  writeFileSync(join(dir, 'sub', 'page.html.njk'), '{% include "partials/head.html" %}<p>{{ title }}</p>\n');
  mkdirSync(join(dir, 'partials'));
  writeFileSync(join(dir, 'partials', 'head.html'), '<h1>{{ title }}</h1>');
  writeFileSync(join(dir, 'style.css'), 'body {}\n');
  writeFileSync(join(dir, '.env.example'), 'A=1\n');
  writeFileSync(join(dir, 'skip', 'note.txt'), 'no\n');
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

const sorted = (list) => list.map(({ from, to }) => `${from} -> ${to}`).sort();

test('renders each .njk file into outDir without its .njk', async () => {
  const result = await renderTemplatesDir({ dir, outDir, context: { title: 'Hello' } });
  expect(sorted(result.files)).toEqual(['readme.md.njk -> readme.md', 'sub/page.html.njk -> sub/page.html']);
  expect(result.unmatched).toEqual([]);
  expect(readFileSync(join(outDir, 'readme.md'), 'utf8')).toBe('# Hello\n');
  // An include is found from dir
  expect(readFileSync(join(outDir, 'sub', 'page.html'), 'utf8')).toBe('<h1>Hello</h1><p>Hello</p>\n');
  expect(existsSync(join(outDir, 'style.css'))).toBe(false);
});

test('copies the other files too with unmatched, dot files included, ignore left out', async () => {
  const result = await renderTemplatesDir({ dir, outDir, context: { title: 'Hi' }, unmatched: true, ignore: ['skip/**'] });
  // A folder that is not in outDir yet is listed too (sub/ is there already: a template made it)
  expect(sorted(result.unmatched)).toEqual([
    '.env.example -> .env.example', 'partials -> partials', 'partials/head.html -> partials/head.html', 'style.css -> style.css'
  ]);
  expect(readFileSync(join(outDir, 'style.css'), 'utf8')).toBe('body {}\n');
  expect(existsSync(join(outDir, 'skip', 'note.txt'))).toBe(false);
});

test('keeps a file that is already there, unless overwriteExisting', async () => {
  await renderTemplatesDir({ dir, outDir, context: { title: 'First' } });
  const again = await renderTemplatesDir({ dir, outDir, context: { title: 'Second' } });
  expect(again.files).toEqual([]);
  expect(readFileSync(join(outDir, 'readme.md'), 'utf8')).toBe('# First\n');

  const forced = await renderTemplatesDir({ dir, outDir, context: { title: 'Second' }, overwriteExisting: true });
  expect(forced.files.length).toBe(2);
  expect(readFileSync(join(outDir, 'readme.md'), 'utf8')).toBe('# Second\n');
});

test('throws when dir does not exist', async () => {
  await expect(renderTemplatesDir({ dir: join(root, 'none'), outDir })).rejects.toThrow('Templates directory does not exist');
});
