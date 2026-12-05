import {defineConfig} from 'vitest/config';
import codspeedPlugin from '@codspeed/vitest-plugin';

export default defineConfig({
  plugins: [codspeedPlugin()],
  test: {
    // Each test file runs several benchmarks, and CPU simulation runs them
    // much slower than native execution.
    testTimeout: 600_000,
  },
});
