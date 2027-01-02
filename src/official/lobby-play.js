// Official Season 1 public lobby (12.1): one Play button with the chosen mode card above it, and a mode screen with
// a normal tab (rotation cards, open ones bright, closed ones grey, time left) and a ranked tab. Maps follow the
// rotation clock so everyone plays the same map in the same 6-hour block. See specs/lobby-play-button.md.
import { ROTATION, activeRotation, modeOpen, showdownPlusOpen, MODE_NAMES } from '../config/mode-rotation.js?v=1';
import { EVENT_MAPS } from '../config/event-maps.js?v=6';
import { DRAWN_EVENT_MAPS, drawnMapInSeason } from '../config/drawn-event-maps.js?v=5';
import { PLAZA_LAYOUTS } from './plaza-maps.js?v=1';
import * as P from './progression.js?v=33';

const BLOCK = ROTATION.hours * 3600e3, HOUR = 3600e3, MINUTE = 60e3, DAY = 86400e3;
export const LOBBY_MODES = Object.freeze(['showdown', 'showdownPlus', 'gemGrab', 'knockout', 'hotZone', 'soccer', 'goldRush', 'chopWood']);
export const LOBBY_ICONS = Object.freeze({ showdown: '☠️', showdownPlus: '⚔️', gemGrab: '💎', knockout: '🥊', hotZone: '🔥', soccer: '⚽', goldRush: '🪙', chopWood: '🪓' });
const RANKED_LABEL = { gemGrab: '젬 그랩', knockout: '녹아웃', hotZone: '핫 존' };
// Expected season reward by best rank (specs/official-season-1.md 경쟁전 시즌 보상; paid after the season, not here).
export const RANKED_SEASON_REWARDS = Object.freeze({ bronze: [1000, 200, 0], silver: [2000, 400, 5], gold: [3000, 600, 10], diamond: [5000, 1000, 20],
  mythic: [7000, 1400, 35], legendary: [10000, 2000, 60], master: [15000, 3000, 100] });

// Map numbers of each mode (the old 맵 유형 list): the three shared layouts plus the drawn maps made for that mode.
// Showdown+ shares Showdown's drawn map, as the arena code does.
// Seasonal maps (정식 시즌 1-3 factory) are listed only on their dates.
export function rotationMaps(mode, now = Date.now()) {
  const drawnMode = mode === 'showdownPlus' ? 'showdown' : mode;
  return [0, 1, 2, ...DRAWN_EVENT_MAPS.filter(m => m.modes.includes(drawnMode) && drawnMapInSeason(m, now)).map(m => m.index)];
}
export function mapName(mode, index) {
  const drawn = DRAWN_EVENT_MAPS.find(m => m.index === index && m.modes.includes(mode === 'showdownPlus' ? 'showdown' : mode));
  if (drawn) return drawn.label.split('·').pop().trim();
  if (['gemGrab', 'knockout', 'hotZone'].includes(mode)) return PLAZA_LAYOUTS[index]?.name ?? '';
  return EVENT_MAPS[mode]?.[index]?.name ?? '';
}
// The map of a mode in the 6-hour block containing `now`, the same for everyone: the mode's maps in order.
// Rotation modes open every other block (3 of 6 modes per block), so they step once per opening (block / 2) and go
// through all their maps; Showdown and Showdown+ are open every block and step every block.
export function rotationMap(mode, now = Date.now()) {
  const block = Math.floor(now / BLOCK), step = ['showdown', 'showdownPlus'].includes(mode) ? block : Math.floor(block / 2);
  const maps = rotationMaps(mode, now), index = maps[step % maps.length];
  return { index, name: mapName(mode, index) };
}

// When a mode closes (open) or opens (closed); Showdown is always open.
export function modeWindow(mode, now = Date.now()) {
  if (mode === 'showdown') return { open: true, always: true };
  if (mode === 'showdownPlus') {
    const d = new Date(now), y = d.getFullYear(), m = d.getMonth();
    const open = showdownPlusOpen(now), lastDay = month => new Date(y, month + 1, 0).getDate();
    if (open) return { open, until: new Date(y, m + 1, 1).getTime() };
    return { open, until: new Date(y, m, lastDay(m) - 6).getTime() };
  }
  const open = modeOpen(mode, now);
  let t = activeRotation(now).endsAt;
  for (let i = 0; i < 48 && modeOpen(mode, t) === open; i++) t += BLOCK;
  return { open, until: t };
}
const span = ms => {
  const m = Math.max(1, Math.ceil(ms / MINUTE)), h = Math.floor(m / 60);
  return h ? `${h}시간 ${m % 60}분` : `${m}분`;
};
// 「2시간 13분」 / 「42분」 while open, 「4시간 뒤 열림」 when closed, 「상시」 for Showdown; days for Showdown+.
export function timeLabel(mode, now = Date.now()) {
  const w = modeWindow(mode, now);
  if (w.always) return '상시';
  const left = w.until - now;
  if (mode === 'showdownPlus' && left >= DAY) {
    const days = w.open ? Math.floor(left / DAY) : Math.ceil(left / DAY);
    return w.open ? `${days}일 ${Math.floor(left % DAY / HOUR)}시간` : `${days}일 뒤 열림`;
  }
  if (w.open) return span(left);
  const h = Math.ceil(left / HOUR);
  return left >= HOUR ? `${h}시간 뒤 열림` : `${span(left)} 뒤 열림`;
}
const LAST_MODE_KEY = 'colorsOfficialLobbyMode';
// The remembered mode while it is open, else Showdown (always open).
export function pickMode(saved, now = Date.now()) {
  return LOBBY_MODES.includes(saved) && modeWindow(saved, now).open ? saved : 'showdown';
}

export function createLobbyPlay({ state, characters, title, content, toast, now = () => Date.now(), storage = localStorage,
  isInMatch, isRanked, startMode, leaveMatch, openModes, closeModal, selectCharacter, startRanked, openCharacters }) {
  let mode = pickMode(storage.getItem(LAST_MODE_KEY), now()), tab = 'normal', lastStarted = null, current = null;
  const name = id => characters.find(c => c.id === id)?.name ?? id;
  const color = id => '#' + (characters.find(c => c.id === id)?.color ?? 0x888888).toString(16).padStart(6, '0');

  const root = document.createElement('div');
  root.id = 'lobby-play'; root.className = 'lobby-play';
  root.innerHTML = `<div class="lobby-play-row" data-lobby="lobby">
      <button type="button" class="lobby-character" data-lobby-character><i></i><span></span></button>
      <button type="button" class="lobby-mode-card" data-lobby-open><b></b><span><strong></strong><small></small></span><em></em></button>
    </div>
    <button type="button" class="lobby-play-button" data-lobby="lobby" data-lobby-play>플레이</button>
    <div class="lobby-match-row" data-lobby="match" hidden>
      <button type="button" data-lobby-restart>다시 하기</button>
      <button type="button" data-lobby-leave>나가기</button>
    </div>`;
  document.body.append(root);
  const $ = s => root.querySelector(s);

  function setMode(next) {
    mode = next; storage.setItem(LAST_MODE_KEY, next); refresh();
  }
  function play(target = mode) {
    if (!modeWindow(target, now()).open) {
      toast(`${MODE_NAMES[target]}은(는) 지금 열려 있지 않습니다. 쇼다운을 선택했습니다.`);
      setMode('showdown'); return;
    }
    lastStarted = target;
    startMode(target, rotationMap(target, now()).index);
  }
  function refresh() {
    const t = now(), inMatch = !!isInMatch();
    if (!modeWindow(mode, t).open && !inMatch) mode = 'showdown';
    root.classList.toggle('in-match', inMatch);
    for (const el of root.querySelectorAll('[data-lobby="lobby"]')) el.hidden = inMatch;
    $('[data-lobby="match"]').hidden = !inMatch;
    $('[data-lobby-restart]').hidden = !!isRanked();
    const id = state.selectedCharacter;
    $('.lobby-character i').style.background = color(id);
    $('.lobby-character span').textContent = name(id);
    $('.lobby-mode-card b').textContent = LOBBY_ICONS[mode];
    $('.lobby-mode-card strong').textContent = MODE_NAMES[mode];
    $('.lobby-mode-card small').textContent = rotationMap(mode, t).name;
    $('.lobby-mode-card em').textContent = timeLabel(mode, t);
  }

  // ── Mode screen ─────────────────────────────────────────────────────────
  function renderModes() {
    current = renderModes;
    const t = now();
    title.textContent = '모드 선택';
    const tabs = `<div class="lobby-tabs"><button data-lobby-tab="normal" ${tab === 'normal' ? 'aria-pressed="true"' : ''}>일반</button><button data-lobby-tab="ranked" ${tab === 'ranked' ? 'aria-pressed="true"' : ''}>🏅 경쟁전</button></div>`;
    if (tab === 'normal') {
      const cards = LOBBY_MODES.map(m => {
        const open = modeWindow(m, t).open, map = rotationMap(m, t);
        return `<button type="button" class="lobby-mode-option${open ? '' : ' closed'}${m === mode ? ' selected' : ''}" data-lobby-mode="${m}" ${open ? '' : 'disabled'}>
          <b>${LOBBY_ICONS[m]}</b><strong>${MODE_NAMES[m]}</strong><small>${map.name}</small><em>${timeLabel(m, t)}</em></button>`;
      }).join('');
      content.innerHTML = `${tabs}<p class="lobby-note">맵은 6시간마다 바뀌는 로테이션을 따라 모든 플레이어가 같습니다. 3대3 모드는 AI 팀원과 바로 시작합니다.</p><div class="lobby-mode-grid">${cards}</div>`;
      return;
    }
    const o = state.official, r = o.ranked, rank = P.rankOf(r.points), next = P.RANKS[P.RANKS.indexOf(rank) + 1], best = P.rankOf(r.best);
    const [coins, credits, gems] = RANKED_SEASON_REWARDS[best.id] ?? [0, 0, 0];
    const id = state.selectedCharacter, ok = P.rankedEligible(state, id);
    const eligible = state.ownedCharacters.filter(c => P.rankedEligible(state, c));
    const num = v => Number(v || 0).toLocaleString('ko-KR');
    const cards = P.RANKED_MODES.map(m => `<button type="button" class="lobby-mode-option" data-lobby-ranked="${m}" ${ok ? '' : 'disabled'}>
      <b>${LOBBY_ICONS[m]}</b><strong>${RANKED_LABEL[m]}</strong><small>경쟁전 · 매칭 시작</small><em>항상 열림</em></button>`).join('');
    content.innerHTML = `${tabs}<section class="lobby-ranked-head">
        <p><strong>${rank.name}</strong> · ${num(r.points)}점${next ? ` · 다음 ${next.name}까지 ${num(next.min - r.points)}점` : ''}</p>
        <p>시즌 최고 등급 <strong>${best.name}</strong> · 예상 보상 코인 ${num(coins)} · 크레딧 ${num(credits)}${gems ? ` · 💎 ${gems}` : ''} (시즌이 끝나면 지급)</p>
        <p>출전 캐릭터: <strong>${name(id)}</strong> ${ok ? '✅ 파워 11' : '— 파워 11 캐릭터만 출전할 수 있어요'}</p>
        ${ok ? '' : `<p>${eligible.length ? eligible.map(c => `<button type="button" data-lobby-ranked-pick="${c}">${name(c)}</button>`).join(' ') : '파워 11 캐릭터가 없습니다. 캐릭터 화면에서 파워를 올려 주세요.'}</p>`}
      </section><div class="lobby-mode-grid">${cards}</div>`;
  }
  content.addEventListener('click', event => {
    const b = event.target.closest('button'); if (!b || !content.contains(b) || current !== renderModes) return;
    if (b.dataset.lobbyTab) { tab = b.dataset.lobbyTab; renderModes(); }
    else if (b.dataset.lobbyMode) { setMode(b.dataset.lobbyMode); closeModal(); }
    else if (b.dataset.lobbyRankedPick) { selectCharacter(b.dataset.lobbyRankedPick); refresh(); renderModes(); }
    else if (b.dataset.lobbyRanked) {
      if (!P.rankedEligible(state, state.selectedCharacter)) return toast('파워 11 캐릭터만 출전할 수 있어요.');
      closeModal(); startRanked(b.dataset.lobbyRanked, state.selectedCharacter);
    }
  });
  root.addEventListener('click', event => {
    const b = event.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-lobby-play')) play();
    else if (b.hasAttribute('data-lobby-open')) { tab = 'normal'; openModes(); }
    else if (b.hasAttribute('data-lobby-character')) openCharacters();
    else if (b.hasAttribute('data-lobby-restart')) play(lastStarted ?? mode);
    else if (b.hasAttribute('data-lobby-leave')) leaveMatch();
  });
  refresh(); setInterval(refresh, 1000);
  return { renderModes, stopRendering() { current = null; }, refresh, get mode() { return mode; } };
}
