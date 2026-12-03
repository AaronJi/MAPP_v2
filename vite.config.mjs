import { cp, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

function staticAtlas() {
  return {
    name: 'mapp-static-atlas',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return {
          // Keep the legacy, versioned URLs and classic script order.
          html: html.replace(
            /<(script|link|img|a)(\s[^>]*\b(?:src|href)="assets\/[^"]+"[^>]*>)/g,
            '<$1 vite-ignore$2',
          ),
          tags: [{
            tag: 'script',
            attrs: { type: 'module', src: '/src/main.jsx' },
            injectTo: 'body',
          }],
        };
      },
    },
    async writeBundle({ dir }) {
      await Promise.all([
        cp(resolve(root, 'assets'), resolve(dir, 'assets'), { recursive: true }),
        cp(resolve(root, 'data'), resolve(dir, 'data'), { recursive: true }),
        copyFile(resolve(root, '.nojekyll'), resolve(dir, '.nojekyll')),
      ]);
    },
  };
}

export default defineConfig({
  base: '/MAPP_v2/',
  build: { assetsDir: '_app' },
  plugins: [staticAtlas()],
});
