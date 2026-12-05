import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// One library build, two independent entries. Each system's CSS stays in its own file.
export default defineConfig({
  plugins: [react()],
  build: {
    cssCodeSplit: true,
    lib: {
      entry: {
        campus: resolve(import.meta.dirname, 'campus/index.ts'),
        'ai-learn': resolve(import.meta.dirname, 'ai-learn/index.ts'),
      },
      formats: ['es'],
    },
    rollupOptions: { external: ['react', 'react-dom', 'react/jsx-runtime'] },
  },
});
