import { cp, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

await cp('server.mjs', 'dist/server.mjs');
await writeFile('dist/package.json', JSON.stringify({ type: 'module', scripts: { 'start:prod': 'node server.mjs' } }, null, 2));
execFileSync('tar', ['-czf', 'release.tar.gz', 'dist'], { stdio: 'inherit' });
