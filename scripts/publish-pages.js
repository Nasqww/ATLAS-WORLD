import { cpSync, copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// Pages may serve this repository from either its project URL or a root URL.
// Inline the built bundle and styles so the published page has no fragile asset paths.
let html = readFileSync('dist/dev.html', 'utf8');
html = html.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/, (_, url) => {
  const file = `dist/assets/${url.split('/').pop()}`;
  return `<script type="module">${readFileSync(file, 'utf8')}</script>`;
});
html = html.replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/, (_, url) => {
  const file = `dist/assets/${url.split('/').pop()}`;
  return `<style>${readFileSync(file, 'utf8')}</style>`;
});
writeFileSync('dist/index.html', html);
writeFileSync('index.html', html);
mkdirSync('assets', { recursive: true });
cpSync('dist/assets', 'assets', { recursive: true });
writeFileSync('.nojekyll', '');
