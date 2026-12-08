// @ts-check
import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Local dev and production builds serve from "/". The GitHub Pages preview build sets
// PAGES_BASE (for example "/curricommercial-site") because a project site lives under a sub-path.
const base = process.env.PAGES_BASE || '/';

// Pages use root-relative links ("/designs/a/", "/img/logo.png", url('/img/x.jpg')).
// When a base is set, prefix them in the built HTML and CSS so they resolve under the sub-path.
function prefixRootLinks() {
  return {
    name: 'prefix-root-links',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (base === '/') return;
        const prefix = base.replace(/\/$/, '');
        const already = new RegExp(`^${prefix}(/|$)`);
        const fix = (url) => (already.test(url) ? url : `${prefix}${url}`);
        const walk = async (d) => {
          for (const entry of await readdir(d, { withFileTypes: true })) {
            const p = join(d, entry.name);
            if (entry.isDirectory()) await walk(p);
            else if (p.endsWith('.html') || p.endsWith('.css')) {
              const src = await readFile(p, 'utf8');
              const out = src
                .replace(/(\s(?:href|src|poster|action)=")(\/(?!\/)[^"]*)"/g, (m, attr, url) => `${attr}${fix(url)}"`)
                .replace(/url\((['"]?)(\/(?!\/)[^'")]*)\1\)/g, (m, q, url) => `url(${q}${fix(url)}${q})`);
              if (out !== src) await writeFile(p, out);
            }
          }
        };
        await walk(fileURLToPath(dir));
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://curricommercial.com',
  base,
  // Match the WordPress URLs exactly (/about-us/ etc.) so existing links and rankings carry over.
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [prefixRootLinks()],
});
