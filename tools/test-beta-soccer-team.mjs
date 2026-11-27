// Beta/official Soccer Kick: the player is on team a, so allied bots and the player never hit each other.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyBeta6Balance } from '../src/config/beta6-balance.js';
import { createBeta6Combat } from '../src/combat/beta6-combat.js';

const source = readFileSync(new URL('../src/beta-season.js', import.meta.url), 'utf8');
const teamModes = source.match(/function beta6PlayerTeam\(\) \{\s*return (\[[^\]]*\])\.includes/)?.[1];
assert(teamModes, 'beta6PlayerTeam found');
for (const mode of ['soccer', 'gemGrab', 'chopWood', 'knockout']) assert(teamModes.includes(`"${mode}"`), `${mode} puts the player on team a`);

// Engine: an allied bot next to the player attacks it only when the player has no team.
const config = applyBeta6Balance();
const playerHpAfter = playerTeam => {
  const world = createBeta6Combat(config);
  const player = world.add('red', { automatic: false, team: playerTeam, x: 0, z: 0 });
  world.add('green', { team: 'a', x: 2, z: 0 });
  for (let i = 0; i < 5 * 60; i++) world.update(1 / 60);
  return player.hp / player.d.maxHealth;
};
assert.equal(playerHpAfter('a'), 1, 'allied bot leaves a team-a player alone');
assert(playerHpAfter(null) < 1, 'without a team the allied bot attacks (the old bug)');
console.log('PASS beta Soccer Kick: player on team a, no friendly fire with allied bots.');
