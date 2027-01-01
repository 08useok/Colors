export const KNOCKOUT_RULES = Object.freeze({ winsRequired: 2, countdown: 3, intermission: 3, roundSeconds: 90, poisonStarts: 45, poisonCloses: 85 });

// `rules` lets another mode (듀오 링) use the same rounds with its own times.
export function createKnockoutMatch(now = 0, rules = KNOCKOUT_RULES) {
  return { rules, round: 1, wins: { a: 0, b: 0 }, phase: "countdown", until: now + rules.countdown, startedAt: now + rules.countdown, winner: null, lastWinner: null };
}

export function knockoutSafeHalf(elapsed) {
  return 19.5 * Math.max(0, Math.min(1, (KNOCKOUT_RULES.poisonCloses - elapsed) / (KNOCKOUT_RULES.poisonCloses - KNOCKOUT_RULES.poisonStarts)));
}

// Call once after all combat events for a frame, so simultaneous KOs draw.
export function advanceKnockout(match, fighters, now) {
  const rules = match.rules ?? KNOCKOUT_RULES;
  if (match.phase === "complete") return null;
  if (match.phase === "countdown") {
    if (now < match.until) return null;
    match.phase = "fighting"; match.startedAt = now;
    return "start";
  }
  if (match.phase === "intermission") {
    if (now < match.until) return null;
    match.round++; match.phase = "countdown";
    match.until = now + rules.countdown;
    return "next-round";
  }
  const living = team => fighters.filter(f => f.team === team && !f.dead && f.health > 0);
  const a = living("a"), b = living("b"), timeout = now - match.startedAt >= rules.roundSeconds;
  // `reviving`: down, but coming back in a moment (Pink's Encore). Such a fighter keeps the round going, yet counts as down at time-up.
  const standing = (team, up) => up.length > 0 || (!timeout && fighters.some(f => f.team === team && f.reviving));
  const aUp = standing("a", a), bUp = standing("b", b);
  if (aUp && bUp && !timeout) return null;
  let winner = aUp && !bUp ? "a" : bUp && !aUp ? "b" : null;
  if (a.length && b.length && timeout) {
    const hp = list => list.reduce((total, f) => total + f.health / f.maxHealth, 0);
    winner = a.length !== b.length ? (a.length > b.length ? "a" : "b") : Math.abs(hp(a) - hp(b)) > 1e-6 ? (hp(a) > hp(b) ? "a" : "b") : null;
  }
  match.lastWinner = winner;
  match.lastReason = timeout ? "timeout" : "elimination";
  if (winner) match.wins[winner]++;
  if (winner && match.wins[winner] >= rules.winsRequired) {
    match.phase = "complete"; match.winner = winner;
    return "match-end";
  }
  match.phase = "intermission"; match.until = now + rules.intermission;
  return "round-end";
}
