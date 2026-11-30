#!/usr/bin/env node
'use strict';
/**
 * Builds the page: bundles src/ into one script and drops it into app/src/page.html.
 *
 *   app/artifact.html   the page as a fragment (title, style, markup, scripts): what gets published
 *   app/index.html      the same page as a complete document: open it from disk, no server needed
 *
 * The bundler is deliberately small: it follows relative require() calls from src/index.js and
 * wraps each CommonJS module in a function. No dependencies, no transforms.
 *
 *   node scripts/build.js           write both files
 *   node scripts/build.js --check   exit 1 if the files on disk are out of date
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const ENTRY = 'src/index.js';
const TEMPLATE = 'app/src/page.html';
const BUNDLE_SLOT = '<!--BUNDLE-->';
const REQUIRE = /require\('(\.[^']+)'\)/g;

/** The head the publisher wraps a fragment in; the standalone file carries its own copy. */
const DOCUMENT_HEAD = [
  '<!doctype html>',
  '<html lang="en">',
  '<head>',
  '<meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
  '<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>',
  '</head>',
  '<body>',
].join('\n');

function resolveModule(fromId, request) {
  const base = path.posix.join(path.posix.dirname(fromId), request);
  for (const candidate of [base, `${base}.js`, `${base}/index.js`]) {
    if (fs.existsSync(path.join(ROOT, candidate)) && fs.statSync(path.join(ROOT, candidate)).isFile()) return candidate;
  }
  throw new Error(`build: cannot resolve "${request}" from ${fromId}`);
}

/** @returns {Map<string, string>} module id -> source with its require() calls rewritten to module ids */
function collectModules(entry) {
  const modules = new Map();
  const visit = (id) => {
    if (modules.has(id)) return;
    modules.set(id, ''); // reserve: guards against cycles
    const source = fs.readFileSync(path.join(ROOT, id), 'utf8');
    if (/require\('node:|require\("/.test(source)) throw new Error(`build: ${id} requires something a browser cannot load`);
    const rewritten = source.replace(REQUIRE, (_, request) => {
      const dependency = resolveModule(id, request);
      visit(dependency);
      return `require('${dependency}')`;
    });
    modules.set(id, rewritten);
  };
  visit(entry);
  return modules;
}

function bundle(entry = ENTRY) {
  const definitions = [...collectModules(entry)]
    .map(([id, source]) => `'${id}': function (module, exports, require) {\n${source}\n}`)
    .join(',\n');
  const script = `(function () {
var definitions = {\n${definitions}\n};
var cache = {};
function load(id) {
  if (cache[id]) return cache[id].exports;
  var module = (cache[id] = { exports: {} });
  definitions[id](module, module.exports, load);
  return module.exports;
}
window.SunoForge = load('${entry}');
})();`;
  if (/<\/script/i.test(script)) throw new Error('build: the bundle contains a closing script tag');
  return script;
}

function build() {
  const template = fs.readFileSync(path.join(ROOT, TEMPLATE), 'utf8');
  if (!template.includes(BUNDLE_SLOT)) throw new Error(`build: ${TEMPLATE} has no ${BUNDLE_SLOT} slot`);
  const fragment = template.replace(BUNDLE_SLOT, () => `<script>\n${bundle()}\n</script>`);
  return {
    'app/artifact.html': fragment,
    'app/index.html': `${DOCUMENT_HEAD}\n${fragment}\n</body>\n</html>\n`,
  };
}

function main() {
  const outputs = build();
  if (process.argv.includes('--check')) {
    const stale = Object.entries(outputs).filter(([file, text]) => !fs.existsSync(path.join(ROOT, file)) || fs.readFileSync(path.join(ROOT, file), 'utf8') !== text);
    if (stale.length) {
      console.error(`Out of date: ${stale.map(([file]) => file).join(', ')}. Run: npm run build`);
      process.exitCode = 1;
    }
    return;
  }
  for (const [file, text] of Object.entries(outputs)) {
    fs.writeFileSync(path.join(ROOT, file), text);
    console.log(`${file}  ${(text.length / 1024).toFixed(1)} KB`);
  }
}

if (require.main === module) main();

module.exports = { build, bundle };
