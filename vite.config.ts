import { defineConfig } from 'vite';

// Relative addresses, so the site also works inside a folder on GitHub Pages.
export default defineConfig({ base: './', build: { license: { fileName: 'licenses.md' } } });
