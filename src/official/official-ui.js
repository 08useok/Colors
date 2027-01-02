// Official Season 1 screens: battle pass, gem shop (with daily gems and exchanges), ranked, and the power
// block on character cards, leftover Christmas gifts and the season events. The page passes its save, modal and match starter; this file owns no game state.
import * as P from './progression.js?v=33';
import * as F from './factory-event.js?v=1';
import * as D from './duo-opening.js?v=1';
import * as M from './spring-event.js?v=2';
import * as B from './color-box.js?v=3';
import { modeOpen } from '../config/mode-rotation.js?v=1';

const num = v => Number(v || 0).toLocaleString('ko-KR');
const rewardText = r => r.label ?? [r.coins ? `코인 ${num(r.coins)}` : '', r.credits ? `크레딧 ${num(r.credits)}` : '', r.gems ? `💎 ${num(r.gems)}` : ''].filter(Boolean).join(' + ');
const KST_DATE = t => new Date(t + 9 * 3600e3);
// 다음 날 0시(한국 시간)
const nextKstDay = time => { const d = KST_DATE(time); return Date.parse(d.toISOString().slice(0, 10) + 'T00:00:00+09:00') + 24 * 3600e3; };
const until = ms => { const m = Math.max(0, Math.ceil(ms / 60000)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); return d ? `${d}일 ${h}시간` : h ? `${h}시간 ${m % 60}분` : `${m % 60}분`; };
const MODE_LABEL = { gemGrab: '젬 그랩', knockout: '녹아웃', hotZone: '핫 존' };

export function createOfficialUi({ state, save, title, content, toast, characters, startRanked, openDuoRing = null, boxGadgets = [], boxSkins = [], skinName = skin => skin.name, onChange = () => {}, now = () => Date.now() }) {
  const official = () => state.official;
  // Korean display names for the official screens (several characters still carry English names in CHARACTERS).
  const KO_NAMES = { red: '레드', green: '그린', blue: '블루', orange: '오렌지', yellow: '옐로', cyan: '시안', purple: '퍼플', pink: '핑크',
    crimson: '크림슨', gold: '골드', ivory: '아이보리', chartreuse: '샤르트뢰즈', mint: '민트', azure: '애저', crystal: '크리스탈', maroon: '마룬', brown: '브라운', tan: '탄', hacienda: '하시엔다', beige: '베이지', cream: '크림', clover: '클로버', olive: '올리브' };
  const name = id => KO_NAMES[id] ?? characters.find(c => c.id === id)?.name ?? id;
  let current = null, rankedPick = null;
  const rerender = () => { onChange(); current?.(); };

  // Gadget rollout stage as shown to players, e.g. 「2차 공개 · 12월 15일」 (dates in KST). Ordinals keep it apart from the
  // season segments (정식 시즌 1-1-1, 정식 시즌 1-2); the internal stage ids ('1-2') stay as they are.
  const stageName = s => `${P.GADGET_ROLLOUT.indexOf(s) + 1}차 공개`;
  const stageLabel = s => s ? `${stageName(s)} · ${KST_DATE(s.at).getUTCMonth() + 1}월 ${KST_DATE(s.at).getUTCDate()}일` : '공개 예정';
  function gadgetRolloutHtml() {
    const next = testBuild ? null : P.nextGadgetStage(now());
    return next ? `<p>🧰 다음 가젯 공개: <strong>${stageLabel(next)}</strong> — ${next.characters.map(name).join(' · ')}</p>` : '';
  }

  // ── Character card: power line + upgrade button ────────────────────────
  function powerHtml(id) {
    const power = P.powerOf(official(), id), cost = P.nextPowerCost(official(), id);
    const released = P.gadgetReleased(id, now(), testBuild), stage = P.gadgetStage(id);
    const gadget = P.gadgetEarly(id, now()) ? '챔피언스 우승 선행 해금 (시즌 1 동안 무료)' : !released ? stageLabel(stage) : P.gadgetOwned(official(), id) ? '보유' : power >= P.GADGET_POWER ? '구매 가능' : `파워 ${P.GADGET_POWER}부터 구매`;
    const canBuyGadget = released && state.ownedCharacters.includes(id) && power >= P.GADGET_POWER && !P.gadgetOwned(official(), id);
    const unlocks = [`가젯 ${gadget}`, `변신 ${power >= P.TRANSFORM_POWER ? '해금' : `파워 ${P.TRANSFORM_POWER}에 해금`}`].join(' · ');
    return `<p class="official-power"><strong>⚡ 파워 ${power} / ${P.POWER_MAX}</strong> · 체력·피해 +${Math.round((P.powerMultiplier(power) - 1) * 100)}%<br><small>${unlocks}</small></p>`
      + (state.ownedCharacters.includes(id) ? `<button data-official-upgrade="${id}" ${cost == null ? 'disabled' : ''}>${cost == null ? '최대 파워' : `파워 업 · 코인 ${num(cost)}`}</button>` : '')
      + (canBuyGadget ? ` <button data-official-gadget="${id}">가젯 구매 · 코인 ${num(P.GADGET_COST)}</button>` : '')
      + (!released && state.ownedCharacters.includes(id) ? ` <button disabled>🔒 가젯 ${stageLabel(stage)}</button>` : '');
  }
  function upgrade(id) {
    const result = P.upgradePower(state, id);
    if (!result.ok) return toast(result.reason === 'coins' ? `코인이 부족합니다 (필요 ${num(result.cost)}).` : '이미 최대 파워입니다.');
    save(); toast(`${name(id)} 파워 ${result.power} 달성!${result.power === P.GADGET_POWER ? ' 가젯 구매 가능' : result.power === P.TRANSFORM_POWER ? ' 변신 해금' : ''}`);
    onChange();
  }

  function buyGadget(id) {
    const result = P.buyGadget(state, id, now(), testBuild);
    if (!result.ok) return toast(result.reason === 'unreleased' ? `가젯은 ${stageLabel(result.stage)}에 살 수 있습니다.` : result.reason === 'coins' ? `코인이 부족합니다 (필요 ${num(result.cost)}).` : result.reason === 'power' ? `파워 ${P.GADGET_POWER}부터 살 수 있습니다.` : '이미 보유한 가젯입니다.');
    save(); toast(`${name(id)} 가젯을 구매했습니다!`);
    onChange();
  }

  // Black · White on the public page: 30-win challenge (pick one) and credit sale from 12/8. The test page gives both free.
  const testBuild = !!content.ownerDocument?.documentElement?.hasAttribute('data-official-test');
  const blackWhiteRules = () => !testBuild && P.BLACK_WHITE.every(id => characters.some(c => c.id === id));
  // New characters on the public page: locked until their release (00:00 KST), then sold for credits. Free on the test page.
  function newCharactersHtml() {
    if (testBuild) return '';
    return Object.entries(P.NEW_CHARACTERS).map(([id, { price, day }]) => {
      const owned = state.ownedCharacters.includes(id), open = P.newCharacterReleased(id, now());
      const action = owned ? '✓ 보유' : open ? `<button data-official-new-buy="${id}">크레딧 ${num(price)}으로 해금</button>` : `🔒 ${day} 00:00 출시 · 크레딧 ${num(price)}`;
      return `<h3>신규 캐릭터 · ${name(id)}</h3><p>${action}</p>`;
    }).join('');
  }
  function buyNewCharacter(id) {
    const result = P.buyNewCharacter(state, id, now());
    if (!result.ok) return toast({ credits: `크레딧이 부족합니다 (필요 ${num(result.cost)}).`, locked: `${P.NEW_CHARACTERS[id]?.day} 00:00부터 살 수 있습니다.`, owned: '이미 보유한 캐릭터입니다.' }[result.reason]);
    save(); toast(characters.some(c => c.id === id) ? `${name(id)} 해금!` : `${name(id)} 해금! 새로고침하면 선택할 수 있습니다.`); rerender();
  }
  function blackWhiteHtml() {
    if (!blackWhiteRules()) return '';
    const bw = official().blackWhite, ready = P.blackWhiteChallengeReady(official()), forSale = P.blackWhiteForSale(now());
    const reward = P.BLACK_WHITE_CHALLENGE_REWARD, rewardOwned = state.ownedCharacters.includes(reward);
    const challenge = bw.claimed ? `${name(reward)} 받음` : rewardOwned ? `${name(reward)} 이미 보유` : ready ? `<button data-official-bw-claim="${reward}">${name(reward)} 받기</button>`
      : `<strong>${bw.wins} / ${P.BLACK_WHITE_CHALLENGE_WINS}승</strong>${now() < P.BLACK_WHITE_CHALLENGE_START ? ' (12월 1일 00:00부터 집계)' : ''}`;
    const sale = P.BLACK_WHITE.map(id => state.ownedCharacters.includes(id) ? `${name(id)} ✓ 보유`
      : forSale ? `<button data-official-bw-buy="${id}">${name(id)} · 크레딧 ${num(P.BLACK_WHITE_PRICE)}</button>` : `${name(id)} 🔒`).join(' · ')
      + (forSale ? '' : ` (12월 8일 00:00부터 각 크레딧 ${num(P.BLACK_WHITE_PRICE)})`);
    return `<h3>블랙·화잇</h3><p>30승 도전 — 정식에서 승리 30번(모드 무관)을 채우면 ${name(reward)}을 받습니다: ${challenge}</p><p>크레딧 구매: ${sale}</p>`;
  }
  function claimBlackWhite() {
    const id = P.BLACK_WHITE_CHALLENGE_REWARD, result = P.claimBlackWhite(state);
    if (!result.ok) return toast({ claimed: '이미 30승 보상을 받았습니다.', locked: `승리 ${P.BLACK_WHITE_CHALLENGE_WINS}번을 먼저 채우세요.`, owned: '이미 보유한 캐릭터입니다.' }[result.reason] ?? '받을 수 없습니다.');
    save(); toast(`${name(id)} 획득!`); rerender();
  }
  function buyBlackWhite(id) {
    const result = P.buyBlackWhite(state, id, now());
    if (!result.ok) return toast({ credits: `크레딧이 부족합니다 (필요 ${num(result.cost)}).`, locked: '12월 8일 00:00부터 살 수 있습니다.', owned: '이미 보유한 캐릭터입니다.' }[result.reason] ?? '살 수 없습니다.');
    save(); toast(`${name(id)} 해금!`); rerender();
  }

  // ── Character Road: characters in a fixed order, bought with credits one after another ──
  function renderCharacterRoad() {
    current = renderCharacterRoad;
    const next = P.roadNext(state);
    title.textContent = '🛣️ 캐릭터 로드';
    content.innerHTML = `<section><p>크레딧 <strong>${num(state.credits)}</strong> · ${next ? `다음 해금: <strong>${name(next.id)}</strong> · 크레딧 ${num(next.price)}` : '모든 캐릭터를 해금했습니다!'}</p>
      <p><small>앞 칸의 캐릭터를 사야 다음 칸이 열립니다.</small></p>${gadgetRolloutHtml()}
      <ol class="official-road">${P.CHARACTER_ROAD.map((step, i) => {
        const owned = state.ownedCharacters.includes(step.id), isNext = next?.id === step.id;
        const action = owned ? '✓ 보유' : isNext ? `<button data-official-road="${step.id}">크레딧 ${num(step.price)}으로 해금</button>` : `🔒 크레딧 ${num(step.price)}`;
        return `<li class="${owned ? 'owned' : isNext ? 'next' : 'locked'}"><strong>${i + 1}. ${name(step.id)}</strong><span>${action}</span></li>`;
      }).join('')}</ol>${blackWhiteHtml()}${newCharactersHtml()}</section>`;
  }
  function buyRoad(id) {
    const result = P.buyRoadCharacter(state, id);
    if (!result.ok) return toast({ credits: `크레딧이 부족합니다 (필요 ${num(result.cost)}).`, locked: '앞 칸의 캐릭터를 먼저 해금하세요.', owned: '이미 보유한 캐릭터입니다.', done: '모든 캐릭터를 해금했습니다.' }[result.reason]);
    save(); toast(`${name(id)} 해금!`); rerender();
  }

  // ── Battle pass ─────────────────────────────────────────────────────────
  function renderBattlePass() {
    current = renderBattlePass;
    const o = official(), tier = P.passTier(o), xpInTier = (o.pass.xp % P.PASS_XP_PER_TIER), max = tier >= P.PASS_TIERS;
    title.textContent = '🎄 배틀 패스 · 정식 시즌 1';
    content.innerHTML = `<section class="official-pass-head"><p><strong>${tier}단계</strong> / ${P.PASS_TIERS} · ${max ? '최대 단계' : `다음 단계까지 ${xpInTier} / ${P.PASS_XP_PER_TIER} XP`}</p>
      <p>판마다 경험치: 승리 40 · 무승부 25 · 패배 20 (중도 이탈 0)</p>
      <p>💎 보유 ${num(o.gems)} · ${o.pass.premium ? '<strong>프리미엄 패스 보유</strong>' : `<button data-official-premium>프리미엄 패스 구매 · 💎 ${P.PASS_PREMIUM_COST}</button>`}</p>${passBonusHtml(o)}</section>
      <div class="official-pass-grid">${P.PASS_REWARDS.map(r => {
        const reached = r.tier <= tier;
        const cell = track => {
          const claimed = o.pass.claimed[track].includes(r.tier), locked = !reached || (track === 'premium' && !o.pass.premium);
          return `<div class="official-pass-cell ${track}${claimed ? ' claimed' : ''}"><small>${track === 'free' ? '무료' : '프리미엄'}</small><span>${rewardText(r[track])}</span><button data-official-claim="${r.tier}" data-track="${track}" ${claimed || locked ? 'disabled' : ''}>${claimed ? '받음' : locked ? '잠김' : '받기'}</button></div>`;
        };
        return `<article class="official-pass-tier${reached ? ' reached' : ''}"><b>${r.tier}</b>${cell('free')}${cell('premium')}</article>`;
      }).join('')}</div>${o.pendingRewards.length ? `<p>지급 대기: ${o.pendingRewards.length}개 (스킨은 출시되면 지급됩니다)</p>` : ''}`;
  }
  function passBonusHtml(o) {
    const { xp: step, max, gems: each } = P.PASS_BONUS, earned = P.passBonusEarned(o), ready = P.passBonusReady(o), gems = (ready.free + ready.premium) * each;
    const reached = P.passTier(o) >= P.PASS_TIERS, xp = o.pass.xp - P.PASS_TIERS * P.PASS_XP_PER_TIER - earned * step;
    const progress = !reached ? '50단계를 채우면 시작됩니다.' : earned >= max ? '추가 보상을 모두 채웠습니다.' : `다음 보상까지 ${xp} / ${step} XP`;
    if (B.colorBoxOpen(now(), testBuild)) {
      const boxes = B.colorBoxCount(o);
      return `<p>50단계 추가 보상 · ${step} XP마다 컬러 상자 1개 (프리미엄 패스는 2개) · ${earned} / ${max}번<br>${progress} <button data-official-box-view>${boxes ? `컬러 상자 ${boxes}개 열러 가기` : '컬러 상자 보기'}</button></p>`;
    }
    return `<p>50단계 추가 보상 · ${step} XP마다 💎 ${each} (프리미엄 패스는 💎 ${each * 2}) · ${earned} / ${max}번<br>${progress} ${reached ? `<button data-official-pass-bonus ${gems ? '' : 'disabled'}>${gems ? `💎 ${gems} 받기` : '받을 보상 없음'}</button>` : ''}</p>`;
  }
  // ── 컬러 상자 ───────────────────────────────────────────────────────────
  let boxResults = [], boxBusy = false;
  const boxOptions = () => ({ gadgetIds: boxGadgets, skins: boxSkins, now: now(), allOpen: testBuild });
  const boxExtraText = e => e.kind === 'gadget' ? '내 캐릭터의 가젯 1개' : e.kind === 'skin' ? '초희귀 스킨 1개' : rewardText(e);
  const boxResultText = r => r.gadget ? `${name(r.gadget)} 가젯` : r.skin ? `${skinName(boxSkins.find(s => s.id === r.skin))} 스킨` : rewardText(r.reward);
  function renderColorBox(opening = false) {
    current = renderColorBox;
    const count = B.colorBoxCount(official()), C = B.COLOR_BOX_COINS, last = boxResults.length === 1 ? boxResults[0] : null;
    const total = boxResults.reduce((s, r) => ({ coins: s.coins + r.coins + (r.reward.coins || 0), credits: s.credits + (r.reward.credits || 0), gems: s.gems + (r.reward.gems || 0) }), { coins: 0, credits: 0, gems: 0 });
    const items = boxResults.filter(r => r.gadget || r.skin).map(boxResultText);
    const note = last?.replaced ? '<br><small>더 받을 것이 없어 대신 드렸습니다.</small>' : '';
    title.textContent = '컬러 상자';
    content.innerHTML = `<section class="color-box-view"><p><button data-official-box-back ${opening ? 'disabled' : ''}>배틀 패스로 돌아가기</button></p>
      <div class="color-box${opening ? ' opening' : boxResults.length ? ' opened' : ''}" aria-hidden="true"><i></i></div>
      <p class="color-box-result" aria-live="polite">${opening ? '상자를 여는 중…' : last ? `${rewardText({ coins: last.coins })} + <strong>${boxResultText(last)}</strong>${note}`
        : boxResults.length ? `상자 ${boxResults.length}개: ${[rewardText(total), ...items].join(', ')}` : count ? '상자를 열어 보세요.' : '가진 상자가 없습니다.'}</p>
      <p>가진 상자 ${count}개 <button data-official-box-open="1" ${count && !opening ? '' : 'disabled'}>1개 열기</button>${count > 1 ? ` <button data-official-box-open="all" ${opening ? 'disabled' : ''}>모두 열기</button>` : ''}${testBuild ? ` <button data-official-box-open="try" ${opening ? 'disabled' : ''}>시험으로 열기 (지급 없음)</button>` : ''}</p>
      <h3>나오는 보상</h3><p>상자마다 코인 ${C.min}~${C.max}개가 항상 나오고, 아래에서 하나가 더 나옵니다.</p>
      <table class="color-box-odds"><tbody>${B.COLOR_BOX_EXTRAS.map(e => `<tr><td>${boxExtraText(e)}</td><td>${e.chance}%</td><td>${e.fallback ? `모두 가졌으면 ${rewardText(e.fallback)}` : ''}</td></tr>`).join('')}</tbody></table>
      <p><small>가젯은 공개된 것, 스킨은 상점에서 파는 것 중 내 캐릭터가 쓰고 아직 없는 것만 나옵니다. 가젯은 파워 ${P.GADGET_POWER}부터 쓸 수 있습니다.</small></p></section>`;
  }
  // 보상은 누르는 순간 저장하고, 여는 모습은 그 뒤에 보여 준다(도중에 닫아도 잃지 않는다).
  function openBoxes(how) {
    if (boxBusy) return;
    const results = [];
    if (how === 'try') { if (testBuild) results.push(B.rollColorBox(structuredClone(JSON.parse(JSON.stringify(state))), boxOptions())); }
    else for (let left = how === 'all' ? Infinity : 1; left > 0; left--) { const r = B.openColorBox(state, boxOptions()); if (!r) break; results.push(r); }
    if (!results.length) return toast('가진 상자가 없습니다.');
    if (how !== 'try') save();
    boxBusy = true; boxResults = []; renderColorBox(true);
    setTimeout(() => { boxBusy = false; boxResults = results; onChange(); if (current === renderColorBox) renderColorBox(); }, 900);
  }
  function claimBonus() {
    if (B.colorBoxOpen(now(), testBuild)) return rerender(); // 화면을 열어 둔 채 1-4가 시작됐다.
    const gems = P.claimPassBonus(official());
    if (!gems) return toast('받을 추가 보상이 없습니다.');
    save(); toast(`추가 보상: 보석 ${gems}개`); rerender();
  }
  function claim(tier, track) {
    const result = P.claimPassReward(state, tier, track);
    if (!result.ok) return toast({ locked: '아직 도달하지 않은 단계입니다.', premium: '프리미엄 패스가 필요합니다.', claimed: '이미 받았습니다.' }[result.reason] ?? '받을 수 없습니다.');
    save(); toast(`${tier}단계 보상: ${rewardText(result.reward)}`); rerender();
  }
  function buyPremium() {
    const result = P.buyPremiumPass(official());
    if (!result.ok) return toast(result.reason === 'gems' ? `보석이 부족합니다 (💎 ${P.PASS_PREMIUM_COST} 필요).` : '이미 보유 중입니다.');
    save(); toast('프리미엄 패스를 구매했습니다!'); rerender();
  }

  // ── Gem shop ────────────────────────────────────────────────────────────
  function renderGemShop() {
    current = renderGemShop;
    const o = official(), ready = P.dailyGemsReady(o);
    title.textContent = '💎 보석 상점';
    content.innerHTML = `<section><p>💎 보유 <strong>${num(o.gems)}</strong> · 코인 ${num(state.coins)} · 크레딧 ${num(state.credits)}</p>
      <p><button data-official-daily ${ready ? '' : 'disabled'}>${ready ? `오늘의 보석 받기 · 💎 ${P.DAILY_GEMS}` : '오늘의 보석 받음 (내일 다시)'}</button></p></section>
      <h3>보석 교환</h3><div class="beta-grid">${P.GEM_EXCHANGES.map(e => `<article class="beta-card"><h3>${e.coins ? `코인 ${num(e.coins)}` : `크레딧 ${num(e.credits)}`}</h3><button data-official-exchange="${e.id}" ${o.gems < e.gems ? 'disabled' : ''}>💎 ${e.gems}으로 교환</button></article>`).join('')}</div>
      <h3>보석 패키지</h3><p>결제 기능은 아직 준비 중입니다. 가격은 결제를 붙일 때 확정됩니다.</p>
      <div class="beta-grid">${P.GEM_PACKAGES.map(g => `<article class="beta-card"><h3>💎 ${num(g)}</h3><button disabled>결제 준비 중</button></article>`).join('')}</div>`;
  }
  function daily() { const got = P.claimDailyGems(official()); if (!got) return toast('오늘은 이미 받았습니다.'); save(); toast(`보석 ${got}개를 받았습니다.`); rerender(); }
  function exchange(id) {
    const result = P.exchangeGems(state, id);
    if (!result.ok) return toast('보석이 부족합니다.');
    save(); toast(`교환 완료: ${result.exchange.coins ? `코인 ${num(result.exchange.coins)}` : `크레딧 ${num(result.exchange.credits)}`}`); rerender();
  }

  // ── Leftover Christmas gift rewards (until 1-3 starts) ──────────────────
  function renderChristmas() {
    current = renderChristmas;
    const left = P.leftoverGiftRewards(official(), now());
    title.textContent = '🎁 크리스마스 선물 보상';
    content.innerHTML = `<section class="xmas-head"><p>크리스마스 이벤트가 끝났습니다. 아직 받지 않은 보상은 1월 30일까지 받을 수 있습니다.</p></section>
      ${left.length ? `<div class="xmas-track">${left.map(r => `<article class="xmas-stop open"><b>🎁 ${r.gifts}</b><span>${rewardText(r)}</span><button data-xmas-track="${r.gifts}">받기</button></article>`).join('')}</div>` : '<p>받을 보상이 없습니다.</p>'}`;
  }
  function claimTrack(gifts) {
    const reward = P.claimLeftoverGift(state, gifts, now());
    if (!reward) return toast('받을 수 없는 보상입니다.');
    save(); toast(`선물 ${gifts}개 보상: ${rewardText(reward)}`); rerender();
  }
  // The lobby button shows only while something is left to claim.
  const christmasReady = () => P.leftoverGiftRewards(official(), now()).length > 0;

  // ── Factory event 「공장 가동」 (정식 시즌 1-3) ─────────────────────────────
  const FACTORY_MODE_LABEL = { knockout: '녹아웃', soccer: '사커 킥', goldRush: '골드 러쉬', showdown: '쇼다운' };
  const orderText = o => o.id === 'play' ? `경기 ${o.goal}판 완료` : o.id === 'win' ? `${o.goal}번 승리` : `${FACTORY_MODE_LABEL[o.mode]} ${o.goal}판 완료`;
  function renderFactory() {
    current = renderFactory;
    const t = now(), event = official().factory, phase = F.factoryPhase(t), parts = F.partsLeft(event), today = F.kstDay(t);
    const status = phase === 'before' ? `1월 31일 0시에 시작합니다 (${until(F.FACTORY_START - t)} 남음)`
      : phase === 'open' ? `진행 중 · 종료까지 ${until(F.FACTORY_END - t)}` : '이벤트가 끝났습니다. 남은 부품으로 계속 만들 수 있습니다.';
    const made = F.productsMade(event), full = event.earned >= F.PARTS_MAX, ready = F.masterpieceReady(event);
    title.textContent = '🏭 공장 가동';
    content.innerHTML = `<section class="factory-head"><p><strong>1.31 ~ 3.15</strong> · ${status}</p>
        <p class="factory-parts"><b>🔩 부품 ${num(parts)}개</b> <span>지금까지 ${num(event.earned)} / ${num(F.PARTS_MAX)}</span></p>
        ${phase === 'ended' ? '' : `<p>${full ? '모든 제품을 만들 만큼 부품을 모았습니다.' : '판을 하면 부품을 받습니다: 승리 3 · 무승부 2 · 패배 1 (중도 이탈 0)'}</p>`}</section>
      ${t < F.SEOLLAL_END && t >= F.SEOLLAL_START ? `<h3>🧧 설날 선물</h3>
      <p>2월 6일부터 9일까지 하루에 하나씩, 그날에만 받을 수 있습니다.</p>
      <div class="factory-grid factory-seollal">${F.SEOLLAL_GIFTS.map(g => {
        const claimed = event.seollal.includes(g.day), isToday = g.day === today;
        return `<article class="factory-card${g.special ? ' special' : ''}${claimed ? ' claimed' : isToday ? ' ready' : ''}"><b>${g.date} ${g.name}</b><span>${rewardText(g)}</span><button data-factory-seollal="${g.day}" ${isToday && !claimed ? '' : 'disabled'}>${claimed ? '✓ 받음' : isToday ? '받기' : g.day < today ? '지남' : '🔒'}</button></article>`;
      }).join('')}</div>` : ''}
      ${phase === 'open' ? `<h3>📋 오늘의 작업 지시</h3>
      <p>끝내면 부품이 바로 들어옵니다. ${until(nextKstDay(t) - t)} 뒤에 새 지시로 바뀝니다.</p>
      <div class="factory-grid">${F.todayOrders(event, t).map(o => `<article class="factory-card${o.done ? ' claimed' : ''}"><b>${orderText(o)}</b><span>🔩 부품 +${o.parts}</span><em>${o.done ? '✓ 완료' : `${o.progress} / ${o.goal}${o.mode && o.mode !== 'showdown' ? modeOpen(o.mode, t) ? ' · 지금 열림' : ' · 지금은 닫힘(로테이션)' : ''}`}</em></article>`).join('')}</div>` : ''}
      <h3>⚙️ 생산 라인</h3>
      <p>부품을 넣을 기계를 골라 가동하세요. 기계마다 제품을 5개까지 만들고, 만들수록 부품이 더 들지만 보상도 커집니다.</p>
      <div class="factory-grid">${F.MACHINES.map(m => {
        const level = event.levels[m.id], next = F.nextProduct(event, m.id), ok = next && parts >= next.cost && phase !== 'before';
        return `<article class="factory-card factory-machine${!next ? ' claimed' : ok ? ' ready' : ''}"><div class="factory-belt" aria-hidden="true"><i>⚙️</i><span>${m.icon}</span></div><b>${m.name}</b>
          <ol>${m.products.map((p, i) => `<li class="${i < level ? 'made' : i === level ? 'next' : ''}">${rewardText(p)}<small>${i < level ? '✓' : `🔩 ${p.cost}`}</small></li>`).join('')}</ol>
          <button data-factory-produce="${m.id}" ${ok ? '' : 'disabled'}>${!next ? '생산 완료' : ok || phase === 'before' ? `가동 (부품 ${next.cost})` : `부품 ${next.cost - parts}개 부족`}</button></article>`;
      }).join('')}</div>
      <article class="factory-card factory-masterpiece${event.masterpiece ? ' claimed' : ready ? ' ready' : ''}"><b>🏆 최종 완성품 · 제품 ${made} / ${F.PRODUCTS_TOTAL}</b><span>세 기계의 제품을 모두 만들면: ${rewardText(F.MASTERPIECE)}</span>
        <button data-factory-masterpiece ${ready ? '' : 'disabled'}>${event.masterpiece ? '✓ 받음' : ready ? '받기' : '잠김'}</button></article>`;
  }
  function produceFactory(id) {
    const result = F.produce(state, id, now());
    if (!result.ok) return toast({ parts: `부품이 ${result.missing}개 더 필요합니다.`, complete: '이 기계의 제품을 모두 만들었습니다.', before: '아직 시작하지 않은 이벤트입니다.' }[result.reason]);
    save(); toast(`생산 완료: ${rewardText(result.reward)}`); rerender();
  }
  function claimFactoryMasterpiece() {
    const result = F.claimMasterpiece(state);
    if (!result.ok) return toast(result.reason === 'claimed' ? '이미 받았습니다.' : '모든 제품을 먼저 만들어야 합니다.');
    save(); toast(`최종 완성품: ${rewardText(result.reward)}`); rerender();
  }
  function claimSeollalGift(day) {
    const result = F.claimSeollal(state, day, now());
    if (!result.ok) return toast({ claimed: '이미 받았습니다.', missed: '지난 날의 선물은 받을 수 없습니다.', locked: '아직 받을 수 없는 선물입니다.' }[result.reason] ?? '받을 수 없습니다.');
    save(); toast(`설날 선물: ${rewardText(result.reward)}`); rerender();
  }
  const factoryReady = () => F.factoryReady(official().factory, now());
  const factoryVisible = () => F.factoryVisible(official().factory, now());

  // ── 듀오 링 개막전 (정식 시즌 1-3-2, duo-opening.js) ──────────────────────
  const duoOptions = { test: testBuild };
  function renderDuoOpening() {
    current = renderDuoOpening;
    const t = now(), event = official().duoOpening, phase = D.duoOpeningPhase(t), stamps = event.stamps;
    const status = phase === 'before' ? `3월 2일 0시에 시작합니다 (${until(D.DUO_OPENING_START - t)} 남음)`
      : phase === 'open' ? `진행 중 · 종료까지 ${until(D.DUO_OPENING_END - t)}` : '이벤트가 끝났습니다. 도장을 모아 둔 보상은 계속 받을 수 있습니다.';
    title.textContent = '👥 듀오 링 개막전';
    content.innerHTML = `<section class="factory-head"><p><strong>3.2 ~ 3.15</strong> · ${status}</p>
        <p class="factory-parts"><b>🥊 도장 ${stamps} / ${D.STAMPS_MAX}</b></p>
        ${phase === 'ended' ? '' : `<p>${stamps >= D.STAMPS_MAX ? '도장을 모두 모았습니다.' : '듀오 링을 하면 도장을 받습니다: 승리 2 · 무승부 1 · 패배 1 (중도 이탈 0)'}</p>`}
        <div class="duo-stamps" aria-hidden="true">${Array.from({ length: D.STAMPS_MAX }, (_, i) => `<i class="${i < stamps ? 'on' : ''}">🥊</i>`).join('')}</div>
        ${phase === 'open' && openDuoRing ? '<button type="button" data-duo-opening-play>👥 듀오 링 하러 가기</button>' : ''}</section>
      <h3>🎁 도장 보상</h3>
      <div class="factory-grid">${D.DUO_REWARDS.map(r => {
        const claimed = event.claimed.includes(r.stamps), ready = !claimed && stamps >= r.stamps;
        return `<article class="factory-card${claimed ? ' claimed' : ready ? ' ready' : ''}"><b>도장 ${r.stamps}개</b><span>${rewardText(r)}</span><button data-duo-opening-claim="${r.stamps}" ${ready ? '' : 'disabled'}>${claimed ? '✓ 받음' : ready ? '받기' : `도장 ${r.stamps - stamps}개 부족`}</button></article>`;
      }).join('')}</div>`;
  }
  function claimDuoOpening(stamps) {
    const result = D.claimDuoReward(state, stamps);
    if (!result.ok) return toast(result.reason === 'claimed' ? '이미 받았습니다.' : '도장이 더 필요합니다.');
    save(); toast(`도장 ${stamps}개 보상: ${rewardText(result.reward)}`); rerender();
  }
  const duoOpeningReady = () => D.duoOpeningReady(official().duoOpening, duoOptions);
  const duoOpeningVisible = () => D.duoOpeningVisible(official().duoOpening, now(), duoOptions);

  // ── 장터 도장 (정식 시즌 1-4, spring-event.js) ─────────────────────────────
  const SPRING_MODE_LABEL = { gemGrab: '젬 그랩', hotZone: '핫 존', chopWood: '찹 우드', knockout: '녹아웃' };
  const errandText = (shop, mode) => ({ play: '경기 3판 완료', win: '1번 승리', mode: `${SPRING_MODE_LABEL[mode]} 1판 완료`, fighters: '서로 다른 캐릭터 2명으로 1판씩' })[shop.errand];
  function renderSpring() {
    current = renderSpring;
    const t = now(), event = official().spring, phase = M.springPhase(t), full = M.cardsFull(event), grand = M.grandReady(event);
    const total = M.SHOPS.reduce((sum, shop) => sum + event.stamps[shop.id], 0), size = M.SHOPS.reduce((sum, shop) => sum + M.cardSize(shop), 0);
    const status = phase === 'before' ? `3월 16일 0시에 시작합니다 (${until(M.SPRING_START - t)} 남음)`
      : phase === 'open' ? `진행 중 · 종료까지 ${until(M.SPRING_END - t)}` : '이벤트가 끝났습니다. 도장을 모아 둔 보상은 계속 받을 수 있습니다.';
    title.textContent = '🌸 장터 도장';
    content.innerHTML = `<section class="factory-head spring-head"><p><strong>3.16 ~ 4.26</strong> · ${status}</p>
        <p class="factory-parts"><b>🌸 도장 ${total} / ${size}</b></p>
        ${phase === 'open' ? `<p>가게마다 하루에 한 번 부탁을 들어주면 도장을 하나 받습니다. ${until(nextKstDay(t) - t)} 뒤에 새 부탁이 나옵니다.</p>` : ''}</section>
      <div class="spring-shops">${M.errandsToday(event, t).map(({ shop, open, mode, progress, done }) => {
        const stamps = event.stamps[shop.id], cells = M.cardSize(shop), cardFull = stamps >= cells;
        const errand = !open ? '4월 6일에 문을 엽니다' : cardFull ? '도장을 모두 모았습니다' : phase === 'open' ? errandText(shop, mode) : '';
        const note = !open || cardFull || phase !== 'open' ? '' : done ? '✓ 오늘 도장을 받았습니다' : `${progress} / ${shop.goal}${mode ? modeOpen(mode, t) ? ' · 지금 열림' : ' · 지금은 닫힘(로테이션)' : ''}`;
        return `<article class="factory-card spring-shop spring-${shop.id}${open ? '' : ' closed'}"><div class="spring-awning" aria-hidden="true"></div><b>${shop.icon} ${shop.name}</b>
          ${errand ? `<span>${errand}</span>` : ''}${note ? `<em>${note}</em>` : ''}
          <div class="spring-stamps" aria-hidden="true">${Array.from({ length: cells }, (_, i) => `<i class="${i < stamps ? 'on' : ''}">${shop.icon}</i>`).join('')}</div>
          <ol>${shop.rewards.map(r => {
            const claimed = event.claimed[shop.id].includes(r.stamps), ready = !claimed && stamps >= r.stamps;
            return `<li class="${claimed ? 'made' : ready ? 'next' : ''}"><span>${r.stamps}칸 · ${rewardText(r)}</span>${claimed ? '<small>✓ 받음</small>' : ready ? `<button data-spring-claim="${shop.id}:${r.stamps}">받기</button>` : '<small>🔒</small>'}</li>`;
          }).join('')}</ol></article>`;
      }).join('')}</div>
      <article class="factory-card factory-masterpiece${event.grand ? ' claimed' : grand ? ' ready' : ''}"><b>🏆 장터 단골손님</b><span>네 가게의 도장을 모두 채우면: ${rewardText(M.GRAND_PRIZE)}</span>
        <button data-spring-grand ${grand ? '' : 'disabled'}>${event.grand ? '✓ 받음' : full ? '받기' : '잠김'}</button></article>`;
  }
  function claimSpringReward(key) {
    const [shop, stamps] = key.split(':'), result = M.claimSpring(state, shop, Number(stamps));
    if (!result.ok) return toast(result.reason === 'claimed' ? '이미 받았습니다.' : '도장이 더 필요합니다.');
    save(); toast(`장터 도장 보상: ${rewardText(result.reward)}`); rerender();
  }
  function claimSpringGrand() {
    const result = M.claimGrand(state);
    if (!result.ok) return toast(result.reason === 'claimed' ? '이미 받았습니다.' : '도장이 더 필요합니다.');
    save(); toast(`장터 단골손님 보상: ${rewardText(result.reward)}`); rerender();
  }
  const springReady = () => M.springReady(official().spring);
  const springVisible = () => M.springVisible(official().spring, now());

  // ── Ranked ──────────────────────────────────────────────────────────────
  function renderRanked(selected = state.selectedCharacter) {
    current = () => renderRanked(selected); rankedPick = selected;
    const r = official().ranked, rank = P.rankOf(r.points), next = P.RANKS[P.RANKS.indexOf(rank) + 1];
    const eligible = state.ownedCharacters.filter(id => P.rankedEligible(state, id) && !characters.find(c => c.id === id)?.rankedLocked);
    const ok = eligible.includes(selected);
    title.textContent = '🏅 경쟁전 · 시즌 ' + P.RANKED_SEASON;
    content.innerHTML = `<section><p><strong>${rank.name}</strong> · ${num(r.points)}점${next ? ` (다음 ${next.name}까지 ${num(next.min - r.points)}점)` : ''} · 최고 ${num(r.best)}점</p>
      <p>${r.wins}승 ${r.losses}패 ${r.draws}무 · 승리 +${P.RANKED_WIN} · 패배 -${P.RANKED_LOSS} · 시즌마다 초기화</p>
      <p><strong>파워 11 캐릭터만</strong> 출전할 수 있습니다. 모두 파워 11(가젯·변신 해금)로 겨룹니다.</p>
      <p>같은 모드를 고른, 점수가 비슷한 플레이어와 매칭합니다(처음 ±150점, 기다릴수록 넓어짐). 20초 안에 6명이 모이지 않으면 빈자리는 봇이 채웁니다.</p></section>
      <h3>출전 캐릭터 (현재: ${name(selected)} ${ok ? '✅' : '— 파워 11 아님'})</h3>
      <p>${eligible.length ? eligible.map(id => `<button data-official-ranked-pick="${id}" ${id === selected ? 'disabled' : ''}>${name(id)}</button>`).join(' ') : '파워 11 캐릭터가 없습니다. 캐릭터 화면에서 파워를 올려 주세요.'}</p>
      <h3>모드</h3><p>${P.RANKED_MODES.map(m => `<button data-official-ranked-start="${m}" ${ok ? '' : 'disabled'}>${MODE_LABEL[m]} 매칭 시작</button>`).join(' ')}</p>`;
  }

  content.addEventListener('click', event => {
    const b = event.target.closest('button'); if (!b || !content.contains(b)) return;
    if (b.dataset.officialUpgrade) upgrade(b.dataset.officialUpgrade);
    else if (b.dataset.officialGadget) buyGadget(b.dataset.officialGadget);
    else if (b.dataset.officialRoad) buyRoad(b.dataset.officialRoad);
    else if (b.dataset.officialBwClaim) claimBlackWhite();
    else if (b.dataset.officialBwBuy) buyBlackWhite(b.dataset.officialBwBuy);
    else if (b.dataset.officialNewBuy) buyNewCharacter(b.dataset.officialNewBuy);
    else if (b.dataset.officialPassBonus !== undefined) claimBonus();
    else if (b.hasAttribute('data-official-box-view')) { boxResults = []; renderColorBox(); }
    else if (b.hasAttribute('data-official-box-back')) renderBattlePass();
    else if (b.dataset.officialBoxOpen) openBoxes(b.dataset.officialBoxOpen);
    else if (b.dataset.officialClaim) claim(Number(b.dataset.officialClaim), b.dataset.track);
    else if (b.hasAttribute('data-official-premium')) buyPremium();
    else if (b.hasAttribute('data-official-daily')) daily();
    else if (b.dataset.officialExchange) exchange(b.dataset.officialExchange);
    else if (b.dataset.xmasTrack) claimTrack(Number(b.dataset.xmasTrack));
    else if (b.dataset.factoryProduce) produceFactory(b.dataset.factoryProduce);
    else if (b.hasAttribute('data-factory-masterpiece')) claimFactoryMasterpiece();
    else if (b.dataset.factorySeollal) claimSeollalGift(b.dataset.factorySeollal);
    else if (b.dataset.duoOpeningClaim) claimDuoOpening(Number(b.dataset.duoOpeningClaim));
    else if (b.dataset.springClaim) claimSpringReward(b.dataset.springClaim);
    else if (b.hasAttribute('data-spring-grand')) claimSpringGrand();
    else if (b.hasAttribute('data-duo-opening-play')) openDuoRing?.();
    else if (b.dataset.officialRankedPick) renderRanked(b.dataset.officialRankedPick);
    else if (b.dataset.officialRankedStart) {
      const id = rankedPick || state.selectedCharacter;
      if (!P.rankedEligible(state, id)) return toast('파워 11 캐릭터만 경쟁전에 나갈 수 있습니다.');
      startRanked(b.dataset.officialRankedStart, id);
    }
  });

  // Public page: take back gadgets whose rollout stage has not opened yet (refund once) and say so.
  if (!testBuild) {
    const rollout = P.applyGadgetRollout(state, now()), taken = [...rollout.refunded, ...rollout.locked];
    if (taken.length) {
      save();
      const stages = [...new Set(taken.map(id => P.gadgetStage(id)).filter(Boolean))].sort((a, b) => a.at - b.at).map(stageName).join(' · ');
      setTimeout(() => toast(`가젯 ${taken.length}개가 공개 일정에 맞춰 잠겼어요${rollout.coins ? `. 코인 ${num(rollout.coins)}을 돌려드렸어요` : ''}. ${stages}에 다시 살 수 있어요.`), 1500);
    }
  }

  return {
    powerHtml, renderCharacterRoad, renderBattlePass, renderGemShop, renderRanked, renderChristmas, christmasReady,
    renderFactory, factoryReady, factoryVisible, renderDuoOpening, duoOpeningReady, duoOpeningVisible, renderSpring, springReady, springVisible,
    stopRendering() { current = null; },
    // Called by the page when a match ends: battle pass XP, event parts, and rank points for ranked matches.
    matchEnded({ won, draw, abandoned, ranked, mode, character }) {
      const xp = P.passXpForMatch({ won, draw, abandoned });
      const bonusBefore = P.passBonusEarned(official()), before = P.passTier(official()), after = P.addPassXp(official(), xp);
      const factory = F.recordFactoryMatch(official(), { won, draw, abandoned, mode }, now());
      const stamps = D.recordDuoOpeningMatch(official(), { won, abandoned, mode }, now(), duoOptions);
      const springShops = M.recordSpringMatch(official(), { won, abandoned, mode, character }, now());
      const rankedResult = ranked ? P.recordRanked(official(), { won, draw, abandoned }) : null;
      const bwCounted = blackWhiteRules() && P.recordBlackWhiteWin(official(), { won, abandoned }, now());
      save(); onChange();
      const parts = [xp ? `패스 +${xp} XP${after > before ? ` (${after}단계!)` : P.passBonusEarned(official()) > bonusBefore ? ' (추가 보상 도착!)' : ''}` : '',
        factory.parts ? `🔩 부품 +${factory.parts}${factory.orders.length ? ` (작업 지시 ${factory.orders.length}개 완료)` : ''}` : '', stamps ? `🥊 도장 +${stamps}` : '', springShops.length ? `🌸 도장 ${springShops.map(shop => shop.icon).join('')}` : ''];
      if (bwCounted) parts.push(`블랙·화잇 도전 ${official().blackWhite.wins}/${P.BLACK_WHITE_CHALLENGE_WINS}승`);
      if (rankedResult) parts.push(`경쟁전 ${rankedResult.delta >= 0 ? '+' : ''}${rankedResult.delta}점 · ${rankedResult.rank.name}${rankedResult.promoted ? ' 승급!' : ''}`);
      return parts.filter(Boolean).join(' · ');
    },
  };
}
