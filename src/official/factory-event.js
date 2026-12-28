// Official Season 1-3 factory event 「공장 가동」 (1.31–3.15 KST): matches and daily work orders give parts, and the player
// chooses which of three machines to run with them. 설날 (2.6–2.9) adds one gift a day. Pure functions over the saved
// `official.factory` block so they can be tested without the page. See specs/official-season-1.md (공장 가동 이벤트).

export const FACTORY_ID = 'official1-3-factory-2027';
export const FACTORY_START = Date.parse('2027-01-31T00:00:00+09:00');
export const FACTORY_END = Date.parse('2027-03-16T00:00:00+09:00');
const DAY = 86400e3;

// Parts per match: win 3, draw 2, loss 1, abandoning 0.
export const partsForMatch = ({ won = false, draw = false, abandoned = false } = {}) => abandoned ? 0 : won ? 3 : draw ? 2 : 1;

// Each machine makes its five products in order; a product costs more parts than the one before it.
export const PRODUCT_COSTS = Object.freeze([10, 20, 30, 40, 50]);
const products = (key, amounts) => Object.freeze(amounts.map((amount, i) => Object.freeze({ cost: PRODUCT_COSTS[i], [key]: amount })));
export const MACHINES = Object.freeze([
  { id: 'coins', icon: '🪙', name: '코인 프레스', products: products('coins', [1000, 2500, 5000, 7500, 10000]) },
  { id: 'credits', icon: '🎫', name: '크레딧 인쇄기', products: products('credits', [200, 400, 700, 1000, 1300]) },
  { id: 'gems', icon: '💎', name: '보석 세공기', products: products('gems', [10, 15, 20, 25, 30]) },
].map(Object.freeze));
export const PARTS_MAX = MACHINES.length * PRODUCT_COSTS.reduce((sum, cost) => sum + cost, 0);
// Free reward once every machine has made all its products.
export const MASTERPIECE = Object.freeze({ coins: 10000, gems: 20 });

// Daily work orders (reset 00:00 KST). The third asks for one of the modes that got a factory map, in turn.
export const ORDER_MODES = Object.freeze(['knockout', 'soccer', 'goldRush', 'showdown']);
export const ORDERS = Object.freeze([
  { id: 'play', goal: 3, parts: 3 },
  { id: 'win', goal: 1, parts: 3 },
  { id: 'mode', goal: 1, parts: 4 },
].map(Object.freeze));

// 설날 2027 is 2.7; one gift per day of the holiday, opened only on its own day.
export const SEOLLAL_GIFTS = Object.freeze([
  { day: '2027-02-06', date: '2.6', name: '연휴 첫날', coins: 1000, credits: 100 },
  { day: '2027-02-07', date: '2.7', name: '설날', coins: 5000, gems: 10, special: true },
  { day: '2027-02-08', date: '2.8', name: '연휴', coins: 1000, credits: 100 },
  { day: '2027-02-09', date: '2.9', name: '연휴 마지막 날', coins: 1000, credits: 100 },
].map(Object.freeze));
export const SEOLLAL_START = Date.parse('2027-02-06T00:00:00+09:00');
export const SEOLLAL_END = Date.parse('2027-02-10T00:00:00+09:00');

export const factoryPhase = (now = Date.now()) => now < FACTORY_START ? 'before' : now >= FACTORY_END ? 'ended' : 'open';
// KST calendar day, e.g. '2027-02-07'.
export const kstDay = (now = Date.now()) => new Date(now + 9 * 3600e3).toISOString().slice(0, 10);
export const orderMode = (now = Date.now()) => ORDER_MODES[Math.max(0, Math.floor((now - FACTORY_START) / DAY)) % ORDER_MODES.length];

const n = v => Math.max(0, Math.floor(Number(v) || 0));
const goalOf = id => ORDERS.find(o => o.id === id).goal;
const emptyOrders = day => ({ day, play: 0, win: 0, mode: 0 });
const costOfLevels = levels => MACHINES.reduce((sum, m) => sum + m.products.slice(0, levels[m.id]).reduce((s, p) => s + p.cost, 0), 0);
export function normalizeFactory(saved = {}) {
  const s = saved?.id === FACTORY_ID ? saved : {};
  const levels = Object.fromEntries(MACHINES.map(m => [m.id, Math.min(m.products.length, n(s.levels?.[m.id]))]));
  const orders = emptyOrders(typeof s.orders?.day === 'string' ? s.orders.day : null);
  for (const { id, goal } of ORDERS) orders[id] = Math.min(goal, n(s.orders?.[id]));
  return { id: FACTORY_ID, earned: Math.min(PARTS_MAX, Math.max(n(s.earned), costOfLevels(levels))), levels, orders,
    masterpiece: s.masterpiece === true && costOfLevels(levels) === PARTS_MAX,
    seollal: SEOLLAL_GIFTS.map(g => g.day).filter(day => Array.isArray(s.seollal) && s.seollal.includes(day)) };
}

export const partsLeft = event => event.earned - costOfLevels(event.levels);
export const nextProduct = (event, id) => MACHINES.find(m => m.id === id)?.products[event.levels[id]] ?? null;
export const productsMade = event => MACHINES.reduce((sum, m) => sum + event.levels[m.id], 0);
export const PRODUCTS_TOTAL = MACHINES.reduce((sum, m) => sum + m.products.length, 0);
// Today's orders with their progress; a saved block from another day counts as empty.
export function todayOrders(event, now = Date.now()) {
  const saved = event.orders.day === kstDay(now) ? event.orders : emptyOrders(null);
  return ORDERS.map(o => ({ ...o, mode: o.id === 'mode' ? orderMode(now) : null, progress: saved[o.id], done: saved[o.id] >= o.goal }));
}

function grant(state, reward) {
  state.coins = (state.coins || 0) + (reward.coins || 0);
  state.credits = (state.credits || 0) + (reward.credits || 0);
  state.official.gems += reward.gems || 0;
}

// Counts a finished match: its own parts plus any order it completes. Returns the parts added and the finished orders.
export function recordFactoryMatch(official, { won = false, draw = false, abandoned = false, mode = null } = {}, now = Date.now()) {
  if (abandoned || factoryPhase(now) !== 'open') return { parts: 0, orders: [] };
  const event = official.factory, day = kstDay(now), before = event.earned;
  if (event.orders.day !== day) event.orders = emptyOrders(day);
  const counts = { play: true, win: won, mode: mode === orderMode(now) }, finished = [];
  let parts = partsForMatch({ won, draw });
  for (const order of ORDERS) {
    if (!counts[order.id] || event.orders[order.id] >= goalOf(order.id)) continue;
    event.orders[order.id]++;
    if (event.orders[order.id] >= order.goal) { finished.push(order.id); parts += order.parts; }
  }
  event.earned = Math.min(PARTS_MAX, before + parts);
  return { parts: event.earned - before, orders: finished };
}

// Parts already earned can still be used after the event ends.
export function produce(state, id, now = Date.now()) {
  const event = state.official.factory, product = nextProduct(event, id);
  if (factoryPhase(now) === 'before') return { ok: false, reason: 'before' };
  if (!product) return { ok: false, reason: 'complete' };
  if (partsLeft(event) < product.cost) return { ok: false, reason: 'parts', missing: product.cost - partsLeft(event) };
  event.levels[id]++;
  grant(state, product);
  return { ok: true, reward: product };
}
export const masterpieceReady = event => !event.masterpiece && productsMade(event) === PRODUCTS_TOTAL;
export function claimMasterpiece(state) {
  const event = state.official.factory;
  if (event.masterpiece) return { ok: false, reason: 'claimed' };
  if (!masterpieceReady(event)) return { ok: false, reason: 'locked' };
  event.masterpiece = true;
  grant(state, MASTERPIECE);
  return { ok: true, reward: MASTERPIECE };
}
export function claimSeollal(state, day, now = Date.now()) {
  const event = state.official.factory, reward = SEOLLAL_GIFTS.find(g => g.day === day), today = kstDay(now);
  if (!reward) return { ok: false, reason: 'unknown' };
  if (event.seollal.includes(day)) return { ok: false, reason: 'claimed' };
  if (day !== today) return { ok: false, reason: day < today ? 'missed' : 'locked' };
  event.seollal.push(day);
  grant(state, reward);
  return { ok: true, reward };
}

export const seollalReady = (event, now = Date.now()) => { const day = kstDay(now); return SEOLLAL_GIFTS.some(g => g.day === day) && !event.seollal.includes(day); };
const canProduce = event => MACHINES.some(m => { const p = nextProduct(event, m.id); return p && partsLeft(event) >= p.cost; });
// Something to make or claim right now (lobby button's red dot).
export const factoryReady = (event, now = Date.now()) => factoryPhase(now) !== 'before' && (canProduce(event) || masterpieceReady(event) || seollalReady(event, now));
// The lobby button shows during the event, and afterwards only while something is left to make or claim.
export const factoryVisible = (event, now = Date.now()) => factoryPhase(now) === 'open' || factoryReady(event, now);
