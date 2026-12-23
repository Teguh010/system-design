// Keep the local relay in the same terminal and lifetime as the dev server.
import './obs-relay.mjs';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const next = createRequire(import.meta.url).resolve('next/dist/bin/next');
const dev = spawn(process.execPath, [next, 'dev', ...process.argv.slice(2)], { stdio: 'inherit' });
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => dev.kill(signal));
}
dev.once('exit', code => process.exit(code ?? 0));
