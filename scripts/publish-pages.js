import { cpSync, copyFileSync, mkdirSync, writeFileSync } from 'node:fs';

// GitHub Pages is currently configured to publish the repository branch root.
// Generate a static, precompiled index there while keeping the Vite source in dev.html.
copyFileSync('dist/dev.html', 'dist/index.html');
copyFileSync('dist/index.html', 'index.html');
mkdirSync('assets', { recursive: true });
cpSync('dist/assets', 'assets', { recursive: true });
writeFileSync('.nojekyll', '');
