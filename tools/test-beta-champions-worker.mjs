import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BETA_CHAMPIONS as beta } from '../src/config/beta-champions-rules.js';
import * as betaStore from '../party/beta-champions-store.js';
import * as mainStore from '../party/main-champions-store.js';

// Exercise the real Worker handlers with in-memory Durable Objects.
const workerSource = readFileSync(new URL('../party/server.js', import.meta.url), 'utf8')
  .replace(/^import .*\r?\n/gm, '')
  .replaceAll('export class ', 'class ')
  .replace('export default ', 'const worker = ');
const bindings = {
  ...betaStore,
  ...mainStore,
  routePartykitRequest: async () => null,
  Server: class {},
  DurableObject: class { constructor(ctx) { this.ctx = ctx; } },
};
const { worker, LeaderboardStore } = new Function(...Object.keys(bindings),
  workerSource + '\nreturn { worker, LeaderboardStore };')(...Object.values(bindings));
const tables = new Map();
const env = { LeaderboardStore: { getByName(name) {
  if (!tables.has(name)) tables.set(name, new Map());
  const rows = tables.get(name);
  return new LeaderboardStore({ storage: { async transaction(operation) {
    const writes = new Map();
    const result = await operation({
      get: async key => structuredClone(writes.has(key) ? writes.get(key) : rows.get(key)),
      put: async (key, value) => { writes.set(key, structuredClone(value)); },
    });
    for (const [key, value] of writes) rows.set(key, value);
    return result;
  } } });
} } };
const call = (path, body) => worker.fetch(new Request(new URL(path, 'https://local.invalid/'), body ? {
  method: 'POST', body: JSON.stringify(body),
} : undefined), env);
const betaName = 'beta9-champions-global';
const mainName = 'main-champions-global';
const betaKey = 'champions:beta9-final-2026';
const originalNow = Date.now;

try {
  Date.now = () => beta.start + 1000;
  const initial = await call('/api/champions');
  assert.equal(initial.status, 200);
  assert.equal(initial.headers.get('Cache-Control'), 'no-store');
  assert.equal((await initial.json()).groups.knockout.length, 9);
  const rows = tables.get(betaName);
  const existing = rows.get(betaKey);
  delete existing.survivalStats.red.losses;
  const id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  // Deployed tickets before the roster snapshot was added must still finish.
  rows.set('champions-ticket:' + id, {
    id, phase: 'survival', round: 1, mode: 'gemGrab', character: 'red', startedAt: Date.now(),
  });
  const participants = existing.groups.gemGrab.slice(0, 6).map((character, index) => ({
    id: index === 0 ? 'player' : 'ai-' + index,
    character, team: index < 3 ? 'a' : 'b', damage: 100, kills: 0,
  }));
  const result = { won: true, draw: false, abandoned: false, damage: 100, kills: 0, participants };
  for (let attempt = 0; attempt < 2; attempt++) {
    const response = await call('/api/champions/finish', { id, result });
    assert.equal(response.status, 200);
    const saved = await response.json();
    assert.equal(saved.counted, true);
    assert.equal(saved.state.survivalStats.red.wins, 1);
    assert.equal(saved.state.survivalStats.red.losses, 0);
    assert.equal(saved.state.survivalStats.orange.losses, 1);
  }
  const started = await call('/api/champions/start', { mode: 'gemGrab', character: 'red' });
  assert.equal(started.status, 200);
  const { ticket } = await started.json();
  assert.ok(rows.has('champions-ticket:' + ticket.id));
  assert.equal((await call('/api/champions/finish')).status, 405);

  const living = beta.create();
  for (let round = 0; round < 4; round++) beta.advance(living, living.nextEliminationAt);
  assert.equal(living.phase, 'final');
  assert.equal(living.finalists.length, 10);
  assert.ok(living.swapped);
  assert.equal(living.eliminations[0].character, 'red', 'beta roster tie order');
  const oldFinal = beta.create();
  oldFinal.phase = 'final';
  oldFinal.round = 3;
  oldFinal.finalists = beta.roster.slice(0, 6);
  oldFinal.finalStats = Object.fromEntries(oldFinal.finalists.map(id => [id, oldFinal.survivalStats[id]]));
  oldFinal.nextEliminationAt = Date.parse('2026-11-29T18:10:00+09:00');
  rows.set(betaKey, oldFinal);

  for (const [time, phase, round] of [
    ['2026-11-27T18:15:00+09:00', 'tournament', 1],
    ['2026-11-28T18:15:00+09:00', 'tournament', 2],
    ['2026-11-29T18:15:00+09:00', 'complete', 2],
  ]) {
    Date.now = () => Date.parse(time);
    await worker.scheduled({}, env);
    const saved = rows.get(betaKey);
    assert.equal(saved.phase, phase);
    assert.equal(saved.round, round);
    assert.deepEqual(saved.fixes, ['fast-finish-1127']);
  }
  assert.equal(rows.get(betaKey).reward.type, 'gadget');
  assert.equal(rows.get(betaKey).reward.character, rows.get(betaKey).champion);
  assert.equal(rows.get(betaKey).reward.status, 'earlyUnlock', 'winner gadget is an Official Season 1 early unlock');
  assert.equal(rows.get(betaKey).tournament.matches.length, 3);
  assert.ok(tables.get(mainName).has('main-champions:main-s8-champions-2026'));
  assert.ok(!tables.get(mainName).has(betaKey));
  assert.equal((await call('/api/champions/start', { mode: 'duel', character: 'red' })).status, 400);
} finally {
  Date.now = originalNow;
}
console.log('PASS beta Champions Worker: deployed keys, legacy tickets, duplicate submissions, independent cron and final gadget reward');
