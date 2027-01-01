// 정식 시즌 1-3: 직접 움직이거나 적에게 거는 가젯은 쓰면 궁극기를 바로 30% 채운다. 효과만 붙는 가젯과 1-2까지는 채우지 않는다.
import assert from 'node:assert/strict';
import { season9Definitions } from './simulate-beta9-team-modes.mjs';
import { applyOfficialBalance, applyOfficial12Balance, applyOfficial13Balance, GADGET_CHARGE_1_3 } from '../src/config/beta9-balance.js';
import { BLACK_WHITE_CHARACTERS } from '../src/config/black-white.js';
import { BEIGE } from '../src/config/beige.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';
import { englishText } from '../src/wiki-data/official-english.js';
const make = () => applyOfficial12Balance(applyOfficialBalance({ ...structuredClone(season9Definitions()), ...structuredClone(BLACK_WHITE_CHARACTERS) }));
const s12 = make(), s13 = applyOfficial13Balance(applyOfficial13Balance(make())), active = [...GADGET_CHARGE_1_3.ids], close = (a, b, m) => assert(Math.abs(a - b) < 1e-9, `${m}: ${a} / ${b}`);
const use = (defs, id, charge = 0) => { const w = createBeta6Combat(defs, { bounds: 60, gadgets: true, aimError: 0 }), a = w.add(id, { automatic: false, next: 0, team: 'a', charge }); a.charge = charge; w.add('red', { automatic: false, next: 99, x: 3, team: 'b' }); assert(w.gadget(a, { angle: 0 }), id + ' used'); return a; };
for (const id of Object.keys(s13)) { if (!s13[id].gadget || ['salmon', 'hacienda', 'tan', 'brown', 'maroon'].includes(id)) continue;
  const on = active.includes(id), a = use(s13, id); close(a.charge, on ? a.u.chargeRequired * .3 : 0, id); close(use(s12, id).charge, 0, id + ' 1-2');
  assert.equal(s13[id].gadget.summary.split('쓰면 궁극기를 바로 30% 충전합니다.').length - 1, on ? 1 : 0, id + ' text once'); assert(!s12[id].gadget.summary.includes('쓰면 궁극기를')); if (on) assert(/charges 30% of your ultimate\.$/.test(englishText(s13[id].gadget.summary)), id + ' English'); }
{ const a = use(s13, 'gold', 5.5); assert.equal(a.charge, a.u.chargeRequired, 'never over full'); }
close(use(s13, 'salmon').charge, 20 * .3, 'salmon keeps its own 30%');
assert.equal(BEIGE.gadget.instantCharge, .3); assert(BEIGE.gadget.summary.includes('30%'));
console.log('PASS 1-3 gadget charge: ' + active.join(', ') + ' + beige 30%, passive gadgets and 1-2 unchanged');
