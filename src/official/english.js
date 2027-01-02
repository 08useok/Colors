// English mode for the official game screens. The game code keeps writing Korean; this file swaps the text
// on the way to the screen (page text, labels and words drawn on canvases). Korean mode does nothing here.
import { englishText } from '../wiki-data/official-english.js?v=3';

export const LANGUAGE_KEY = 'skullCreekLang'; // shared with the wiki and the season 8 archive
const HANGUL = /[가-힣]/, NUMBER = /\d(?:[\d,.]*\d)?/g, TOKEN = /[\uE000-\uEFFF]/g;
const token = i => String.fromCharCode(0xE000 + i);
const hangulCount = text => (text.match(/[가-힣]/g) ?? []).length;

export function createTranslator(entries) {
  const exact = new Map(Object.entries(entries)), pairs = new Map(), cache = new Map(), sources = [];
  const templates = [...exact].filter(([key]) => key.includes('§')).map(([key, english]) => ({
    english, weight: hangulCount(key),
    pattern: new RegExp('^' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/#/g, '([\\uE000-\\uEFFF])').replace(/ §$/, ' ?§').replace(/§/g, '([\\s\\S]*?)') + '$'), // a button may stand in place of the last piece
  })).sort((a, b) => b.weight - a.weight);
  const fill = (english, parts) => english.replace(/\{(\d+)\}/g, (_, i) => parts[i] ?? '');
  let numbers = [], literal = false; // literal: the answer already holds real numbers, so it must not be cached
  const real = text => text.replace(TOKEN, c => numbers[c.charCodeAt(0) - 0xE000]);
  function ready(text) {
    const plain = real(text), english = pairs.get(plain) ?? englishText(plain);
    if (english) literal = true;
    return english;
  }
  // Works on text whose numbers are tokens, so a changing timer or damage number is looked up only once.
  function lookup(text, depth = 0) {
    if (!HANGUL.test(text)) return text;
    const plain = text.trim(), pad = text.match(/^\s*/)[0], tail = text.match(/\s*$/)[0];
    if (plain !== text) return pad + lookup(plain, depth) + tail;
    const known = exact.get(plain.replace(TOKEN, '#'));
    if (known != null) return fill(known, plain.match(TOKEN) ?? []);
    const written = ready(plain);
    if (written) return written;
    if (depth > 4) return text;
    let best = text, left = hangulCount(text);
    for (const { pattern, english, weight } of templates) {
      if (weight > hangulCount(text)) continue;
      const match = pattern.exec(plain);
      if (!match) continue;
      const result = fill(english, match.slice(1).map(part => lookup(part, depth + 1))).trim(), rest = hangulCount(result);
      if (!rest) return result;
      if (rest < left && weight > rest) { best = result; left = rest; }
    }
    const [, before, core, after] = /^([^가-힣]*)([\s\S]*[가-힣])([\s\S]*)$/.exec(plain); // icons and marks around the words
    if (before || after) {
      const inner = lookup(core, depth + 1);
      if (!HANGUL.test(inner)) return before + inner + after;
    }
    for (const separator of [/(\s*·\s*)/, /(\s*[/|]\s*)/, /(, )/, /(: )/, /(\. )/, /( \+ )/, /(\s*[()]\s*)/, /(\s*[「」]\s*)/, /( )/]) {
      const parts = plain.split(separator);
      if (parts.length < 2) continue;
      const result = parts.map(part => lookup(part, depth + 1)).join(''), rest = hangulCount(result);
      if (!rest) return result;
      if (rest < left && !separator.test(' ')) { best = result; left = rest; }
    }
    return best;
  }
  function loadPairs() { // descriptions whose English already sits next to the Korean in the game data
    for (const source of sources.splice(0)) (function walk(value, seen) {
      if (!value || typeof value !== 'object' || seen.has(value)) return;
      seen.add(value);
      for (const [key, item] of Object.entries(value)) {
        if (typeof item === 'string') { if (typeof value[key + 'En'] === 'string') pairs.set(item.replace(/\s+/g, ' ').trim(), value[key + 'En']); }
        else walk(item, seen);
      }
    })(source(), new Set());
  }
  function translate(text) {
    if (typeof text !== 'string' || !HANGUL.test(text)) return text;
    if (text.trim().includes('\n')) { // tooltips: one sentence per line
      const lines = text.split('\n').map(translate).join('\n');
      if (!HANGUL.test(lines)) return lines;
    }
    numbers = [];
    const flat = text.replace(/\s+/g, ' '), key = flat.replace(NUMBER, n => token(numbers.push(n) - 1));
    if (numbers.length > 4000) return text;
    let result = cache.get(key);
    if (result == null) {
      loadPairs();
      literal = false;
      result = lookup(key);
      if (cache.size > 4000) cache.clear();
      if (!literal) cache.set(key, result);
    }
    return real(result);
  }
  return { translate, addSource: source => sources.push(source) };
}

let active = null;
const ATTRIBUTES = ['title', 'aria-label', 'placeholder', 'alt', 'label'], SKIP = 'script,style,textarea,.patch-log,[data-korean]';
function translateNode(node) {
  if (node.nodeType === 3) {
    if (!HANGUL.test(node.data) || node.parentElement?.closest(SKIP)) return;
    const english = active.translate(node.data);
    if (english !== node.data) node.data = english;
  } else if (node.nodeType === 1 && !node.closest(SKIP)) {
    for (const name of ATTRIBUTES) translateAttribute(node, name);
    for (const child of node.childNodes) translateNode(child);
  }
}
function translateAttribute(node, name) {
  const value = node.getAttribute(name);
  if (!value || !HANGUL.test(value)) return;
  const english = active.translate(value);
  if (english !== value) node.setAttribute(name, english);
}
function start() {
  document.documentElement.lang = 'en';
  translateNode(document.documentElement);
  new MutationObserver(records => {
    for (const { type, target, addedNodes, attributeName } of records) {
      if (type === 'attributes') { if (!target.closest(SKIP)) translateAttribute(target, attributeName); }
      else if (type === 'characterData') translateNode(target);
      else for (const node of addedNodes) translateNode(node);
    }
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES });
  const canvas = globalThis.CanvasRenderingContext2D?.prototype;
  if (canvas) for (const name of ['fillText', 'strokeText', 'measureText']) {
    const draw = canvas[name];
    canvas[name] = function (text, ...rest) { return draw.call(this, active.translate(String(text)), ...rest); };
  }
  for (const name of ['toLocaleDateString', 'toLocaleTimeString', 'toLocaleString']) {
    const format = Date.prototype[name];
    Date.prototype[name] = function (locale, options) { return format.call(this, locale === 'ko-KR' ? 'en-US' : locale, options); };
  }
}

export const isEnglish = () => active != null;
export const toEnglish = text => active ? active.translate(text) : text;
export const addEnglishSource = source => active?.addSource(source);
export function setLanguage(language) {
  localStorage.setItem(LANGUAGE_KEY, language);
  location.reload();
}

if (typeof document !== 'undefined') {
  let language = null;
  try { language = localStorage.getItem(LANGUAGE_KEY); } catch { /* Storage may be unavailable: stay in Korean. */ }
  if (language === 'en') {
    try { active = createTranslator((await import('../LANGS/official-en.js?v=14')).EN); start(); }
    catch (error) { active = null; console.warn('English text could not be loaded', error); }
  }
}
