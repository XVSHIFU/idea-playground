import { defineConfig } from 'vite'

// The playground copies an allowlist without installing each project's dependencies.
// Keep a small, self-contained browser bundle next to the sources. The same HTML,
// relative URLs, media and CSS are served for development, local hub and Pages.
export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [{
    name: 'dev-typescript-entry',
    apply: 'serve',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replace('src="./app/main.js"', 'src="./src/main.ts"'),
    },
  }],
  build: {
    outDir: 'app',
    emptyOutDir: true,
    rollupOptions: {
      input: 'src/main.ts',
      output: { entryFileNames: 'main.js', chunkFileNames: '[name]-[hash].js' }
    },
  },
})
