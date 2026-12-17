import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: __dirname,
  base: '/kotoba-battle/',
  plugins: [react()],
  publicDir: false,
  build: {
    outDir: path.resolve(__dirname, '../../public/kotoba-battle'),
    emptyOutDir: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/game-[hash].js',
        chunkFileNames: 'assets/chunk-[name]-[hash].js',
        assetFileNames: 'assets/game-[hash][extname]',
        manualChunks: {
          phaser: ['phaser'],
        },
      },
    },
  },
});
