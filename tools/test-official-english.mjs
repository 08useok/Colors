// English mode of the official game: every Korean text on the official screens has English, and numbers stay in place.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createTranslator } from '../src/official/english.js';
import { EN } from '../src/LANGS/official-en.js';
import { englishText } from '../src/wiki-data/official-english.js';
import { liveConfig } from './learn-bot.mjs';

const root = path.resolve(import.meta.dirname, '..'), read = file => fs.readFileSync(path.join(root, file), 'utf8');
const HANGUL = /[가-힣]/, NUMBER = /\d(?:[\d,.]*\d)?/g;
// Files whose Korean is not shown as written: patch notes stay Korean, langs.js holds the season 8 table, and character
// files build their descriptions from pieces (checked below on the finished text instead).
const SKIP = /patch-notes\.js|src\/LANGS\/|src\/official\/english\.js|official-english\.js|src\/config\/(beta\d-balance|beta-characters|black-white|beige|brown|clover|cream|hacienda|maroon|olive|tan|salmon|raspberry|gadgets|crimson-transform)\.js/;

function strings(code) { // string and template literals; '§' marks each ${…}
  const found = [], n = code.length;
  const escape = c => c === 'n' ? '\n' : c;
  function template(i) {
    let text = ''; i++;
    while (i < n) {
      if (code[i] === '\\') { text += escape(code[i + 1]); i += 2; }
      else if (code[i] === '`') { found.push(text); return i + 1; }
      else if (code.startsWith('${', i)) { i = scan(i + 2, true); text += '§'; }
      else text += code[i++];
    }
    return i;
  }
  function scan(i, inner) {
    let depth = 0, before = '(';
    while (i < n) {
      const c = code[i];
      if (/\s/.test(c)) { i++; continue; }
      if (code.startsWith('//', i)) { const end = code.indexOf('\n', i); i = end < 0 ? n : end; continue; }
      if (code.startsWith('/*', i)) { i = code.indexOf('*/', i) + 2; continue; }
      if (c === '"' || c === "'") {
        let text = ''; i++;
        while (code[i] !== c) { if (code[i] === '\\') { text += escape(code[i + 1]); i += 2; } else text += code[i++]; }
        found.push(text); i++; before = 's'; continue;
      }
      if (c === '`') { i = template(i); before = 's'; continue; }
      if (c === '/' && /[(,=:[!&|?{};+\-*%<>~^R]/.test(before)) {
        let set = false; i++;
        while (code[i] !== '/' || set) { if (code[i] === '\\') i++; else if (code[i] === '[') set = true; else if (code[i] === ']') set = false; else if (code[i] === '\n') break; i++; }
        i++; before = 's'; continue;
      }
      if (inner) { if (c === '{') depth++; if (c === '}' && depth-- === 0) return i + 1; }
      const word = /^[\w$\u0080-\uffff]+/.exec(code.slice(i, i + 80));
      if (word) { i += word[0].length; before = /^(return|typeof|case|of|in)$/.test(word[0]) ? 'R' : 'w'; continue; }
      before = c; i++;
    }
    return i;
  }
  scan(0, false);
  return found;
}
function pieces(text) { // split markup into its visible texts and labels
  if (!/<[a-zA-Z/!]/.test(text)) return [text];
  return [...[...text.matchAll(/(?:title|aria-label|placeholder|alt|data-[\w-]+)="([^"]*)"/g)].map(m => m[1]), ...text.split(/<[^<>]*>/)];
}
const files = new Set(), queue = ['src/beta-season.js'];
while (queue.length) {
  const file = queue.pop();
  if (files.has(file) || !fs.existsSync(path.join(root, file))) continue;
  files.add(file);
  for (const [, target] of read(file).matchAll(/(?:from|import)\s*\(?\s*["'](\.[^"'?]+)/g)) queue.push(path.posix.normalize(path.posix.join(path.posix.dirname(file), target)));
}
assert.ok(files.size > 60, 'the official page modules are found');

const missing = new Map();
const need = (raw, file) => {
  const text = raw.replace(/\s+/g, ' ').trim(), key = text.replace(NUMBER, '#');
  if (HANGUL.test(text) && !(key in EN) && !englishText(text)) missing.set(key, file);
};
for (const file of files) if (!SKIP.test(file)) for (const text of strings(read(file))) if (HANGUL.test(text)) for (const piece of pieces(text)) need(piece, file);
for (const page of ['index.html', 'official.html']) for (const piece of pieces(read(page).replace(/<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<select[^>]*data-korean[\s\S]*?<\/select>/g, ''))) need(piece, page);
assert.deepEqual([...missing].filter(([key]) => key !== '언어 / Language'), [], 'add these to src/LANGS/official-en.js');

for (const [korean, english] of Object.entries(EN)) {
  assert.ok(!HANGUL.test(english), `${korean}: English has no Korean`);
  const slots = (korean.match(/[#§]/g) ?? []).length;
  for (const [, index] of english.matchAll(/\{(\d+)\}/g)) assert.ok(Number(index) < slots, `${korean}: {${index}} exists`);
}

const { translate, addSource } = createTranslator(EN), characters = liveConfig();
addSource(() => characters);
for (const [id, c] of Object.entries(characters)) for (const part of [c, c.basicAttack, c.ultimate, c.special, c.gadget]) for (const key of ['name', 'description', 'summary'])
  if (part?.[key]) assert.ok(!HANGUL.test(translate(part[key])), `${id} ${key}: ${part[key]}`);

for (const [korean, english] of [
  ['레드 해금!', 'Red unlocked!'], ['  쇼다운 시작 ', ' Start Showdown '], ['Ready', 'Ready'],
  ['로테이션: 녹아웃 · 핫 존 · 교체까지 2시간 13분', 'Rotation: Knockout · Hot Zone · Changes in 2h 13m'],
  ['처치 1회당 🏆+2 · 마지막 1명까지 생존', '🏆+2 per 1 takedown · Survive to the last 1'],
  ['🏟️ 오픈 링 ✓', '🏟️ Open Ring ✓'], ['보상: 최상위 등급 「영광」 별 보상 1개 (받음)', 'Reward: 1 top-rank "Glory" star rewards (Claimed)'],
  ['🔩 부품 +5 (작업 지시 1개 완료)', '🔩 Parts +5 (1 work orders done)'],
  ['크레딧 구매:', 'Buy with credits:'],
  ['철수 님이 나갔습니다 · 봇이 이어받습니다', '철수 left · A bot takes over'], // a Korean nickname stays as it is
]) assert.equal(translate(korean), english);
assert.equal(translate('우리 3 : 1 상대'), 'Us 3 : 1 Them');
assert.equal(translate('우리 4 : 2 상대'), 'Us 4 : 2 Them', 'a remembered line takes the new numbers');

for (const page of ['index.html', 'official.html']) {
  const html = read(page);
  assert.match(html, /<select id="beta-language" data-korean>/, `${page}: language setting`);
  const early = /official\/english\.js\?v=[\w.-]+/.exec(html)?.[0], late = /official\/english\.js\?v=[\w.-]+/.exec(read('src/beta-season.js'))?.[0];
  assert.equal(early, late, `${page}: the page and the game share one English module`);
}
// First visit: English only when the browser has no Korean and nothing is saved yet.
const choose = /First visit[\s\S]*?(try \{[\s\S]*?\} catch \{[^}]*\})/.exec(read('index.html'))[1];
const firstVisit = (languages, saved = {}) => {
  const storage = { ...saved }, document = { documentElement: { lang: 'ko' } };
  new Function('localStorage', 'navigator', 'document', choose)({ getItem: key => storage[key] ?? null, setItem: (key, value) => { storage[key] = value; } }, { languages, language: languages[0] }, document);
  return document.documentElement.lang;
};
assert.equal(firstVisit(['en-US', 'en']), 'en');
assert.equal(firstVisit(['ko-KR', 'en']), 'ko');
assert.equal(firstVisit(['en-US', 'ko']), 'ko');
assert.equal(firstVisit(['en-US'], { colorsOfficialSeason1Live: '{}' }), 'ko', 'current players keep Korean');
assert.equal(firstVisit(['en-US'], { skullCreekLang: 'ko' }), 'ko');
assert.equal(firstVisit(['ko-KR'], { skullCreekLang: 'en' }), 'en');
// The wiki opened directly follows the same first-visit rule.
const wikiChoice = /First visit[^\n]*\n([\s\S]*?)let lang =/.exec(read('src/wiki.js'))[1];
const wikiVisit = (languages, saved = {}) => {
  const storage = { ...saved };
  new Function('localStorage', 'navigator', wikiChoice)({ getItem: key => storage[key] ?? null, setItem: (key, value) => { storage[key] = value; } }, { languages, language: languages[0] });
  return storage.skullCreekLang ?? 'ko';
};
assert.equal(wikiVisit(['en-GB', 'en']), 'en');
assert.equal(wikiVisit(['ko-KR', 'en']), 'ko');
assert.equal(wikiVisit(['en-US'], { colorsOfficialSeason1Live: '{}' }), 'ko');
assert.equal(wikiVisit(['en-US'], { skullCreekLang: 'ko' }), 'ko');
console.log(`Official English: ${Object.keys(EN).length} texts, ${files.size} modules checked`);
