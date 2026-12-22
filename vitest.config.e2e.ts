import { setDefaultResultOrder } from 'node:dns';
import { existsSync } from 'node:fs';
import { setDefaultAutoSelectFamily } from 'node:net';
import { defineConfig } from 'vitest/config';

setDefaultAutoSelectFamily(false);
setDefaultResultOrder('ipv4first');

if (existsSync('.env')) {
  process.loadEnvFile('.env');
}
if (existsSync('.env.local')) {
  process.loadEnvFile('.env.local');
}

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
  },
});
