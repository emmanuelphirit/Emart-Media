import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

mkdirSync('backups', { recursive: true });
const file = `backups/emart-${new Date().toISOString().slice(0, 10)}.bundle`;
execFileSync('git', ['bundle', 'create', file, '--all'], { stdio: 'inherit' });
execFileSync('git', ['bundle', 'verify', file], { stdio: 'inherit' });
console.log(`Backup written to ${file}. Run "git fetch --all" first so it includes the latest CMS edits.`);
