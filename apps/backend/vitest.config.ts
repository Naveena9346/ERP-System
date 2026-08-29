import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@erp/shared': path.resolve(__dirname, '../../packages/shared/src/index.ts')
    }
  }
});
