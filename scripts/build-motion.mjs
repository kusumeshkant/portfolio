// Temporary build: ships the static motion prototype (motion/index.html) as the live site.
// The React site is still built by `npm run build:react`. Revert by restoring "build" in package.json.
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';
const out = 'dist';
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const keep = ['Kusumeshkant_Sharma_Senior_Flutter_Developer_Resume.pdf', '_headers', 'favicon.ico', 'icon-192.png', 'apple-touch-icon.png', 'og-image.png', 'robots.txt', 'sitemap.xml', '3d'];
for (const f of keep) if (existsSync(`public/${f}`)) cpSync(`public/${f}`, `${out}/${f}`, { recursive: true });
cpSync('motion/index.html', `${out}/index.html`);
// single page: unknown routes go home instead of a 404
import { writeFileSync } from 'node:fs';
writeFileSync(`${out}/_redirects`, '/Kusumesh_Resume.pdf    /Kusumeshkant_Sharma_Senior_Flutter_Developer_Resume.pdf    301\n/*    /index.html    200\n');
console.log('motion build → dist/');
