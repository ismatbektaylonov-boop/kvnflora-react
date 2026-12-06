import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => {
  const { PORT, VITE_API_URL } = loadEnv(mode, process.cwd(), ['PORT', 'VITE_API_URL']);

  return {
    plugins: [react()],
    server: {
      port: PORT ? Number(PORT) : undefined,
      strictPort: true,
      proxy: VITE_API_URL
        ? {
            '/api/': {
              target: VITE_API_URL,
              changeOrigin: true,
              rewrite: (requestPath) => requestPath.replace(/^\/api\//, '/'),
            },
          }
        : undefined,
    },
    build: { outDir: 'build' },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/setupTests.ts'],
    },
  };
});
