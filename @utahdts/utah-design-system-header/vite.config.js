import { resolve } from 'path';
import { defineConfig } from 'vite';
import eslintPlugin from 'vite-plugin-eslint';
import pkg from './package.json' with { type: 'json' };


export default defineConfig(({ mode }) => {
  // throw new Error(`header mode: '${mode}'`);
  return {
    build: {
      emptyOutDir: false,
      lib: {
        // Could also be a dictionary or array of multiple entry points
        name: '@utahdts/utah-design-system-header',
        entry: (
          ['development-local', 'production-website'].includes(mode)
            ? [resolve(import.meta.dirname, 'src/index.js'), resolve(import.meta.dirname, 'dist/utah-design-system-header.es.js'), resolve(import.meta.dirname, 'dist/utah-design-system-header.umd.js')]
            : [resolve(import.meta.dirname, 'src/index.js')]
        ),
        // the proper extensions will be added
        formats: ['es', 'umd'],
        fileName: (format) => `utah-design-system-header.${format}.js`,
      },
      sourceMap: 'inline',
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern'
        }
      }
    },
    plugins: [
      eslintPlugin(),
    ],
    define: {
      'process.env': {},
      'import.meta.env.UTDS_VERSION': JSON.stringify(pkg.version),
    },
    preview : {
      port: 5550,
      cors: true
    }
  };
});
