import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        // Keep the first paint cheap: libraries a visitor does not need until
        // they scroll to the map or open a case file must not share a chunk with
        // React, or the browser downloads them before it can render anything.
        manualChunks: (id) => {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('i18next')) return 'i18n';
          if (id.includes('leaflet')) return 'maps';
          if (id.includes('@blueprintjs/table') || id.includes('@blueprintjs/datetime')) {
            return 'table';
          }
          if (id.includes('@blueprintjs')) return 'blueprint';
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react';
          return 'vendor';
        },
      },
    },
  },
});
