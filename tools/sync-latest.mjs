// Moves the sibling Colors-head folder to the newest local master commit. Run by the git hooks and by launch-latest.ps1.
// Never forces: local edits there, or commits that master never had, are left alone.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const latest = resolve(dirname(fileURLToPath(import.meta.url)), '../../Colors-head');
// Inside a hook git points these at the committing folder, which would redirect the commands below.
const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_')));
const git = (...args) => execFileSync('git', ['-C', latest, ...args], { env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

if (existsSync(resolve(latest, '.git'))) try {
  const master = git('rev-parse', 'refs/heads/master'), now = git('rev-parse', 'HEAD');
  if (now !== master) {
    const known = git('merge-base', now, master) === now || git('rev-list', '-g', 'refs/heads/master').split('\n').includes(now);
    if (!known) throw new Error('Colors-head has commits of its own');
    git('checkout', '-q', '--detach', 'refs/heads/master');
    console.log(`Colors-head -> ${master.slice(0, 7)}`);
  }
} catch (error) {
  console.log(`Colors-head was not updated: ${String(error.stderr || error.message).trim().split('\n')[0]}`);
}
