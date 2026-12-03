import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const clean = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : '');

/** Writes <title> and meta tags into index.html from src/data/portfolio.json. */
function portfolioMeta(): Plugin {
  return {
    name: 'portfolio-meta',
    transformIndexHtml(html) {
      const { site = {}, person = {} } = JSON.parse(readFileSync('src/data/portfolio.json', 'utf8'));
      const title = clean(site.title) || clean(person.name) || 'Portfolio';
      const description = clean(site.description);
      const url = clean(site.url);
      const image = clean(site.socialImage);
      const dark = clean(site.themeColor?.dark) || '#0A0D14';
      const light = clean(site.themeColor?.light) || '#F6F3EC';
      const tags = [
        `<title>${esc(title)}</title>`,
        description && `<meta name="description" content="${esc(description)}" />`,
        `<meta name="theme-color" content="${light}" media="(prefers-color-scheme: light)" />`,
        `<meta name="theme-color" content="${dark}" media="(prefers-color-scheme: dark)" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:title" content="${esc(title)}" />`,
        description && `<meta property="og:description" content="${esc(description)}" />`,
        url && `<meta property="og:url" content="${esc(url)}" />`,
        url && `<link rel="canonical" href="${esc(url)}" />`,
        image && `<meta property="og:image" content="${esc(image)}" />`,
        image && clean(site.socialImageAlt) && `<meta property="og:image:alt" content="${esc(clean(site.socialImageAlt))}" />`,
        `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}" />`,
        image && `<meta name="twitter:image" content="${esc(image)}" />`,
      ].filter(Boolean);
      return html
        .replace('<!--portfolio-meta-->', tags.join('\n    '))
        .replace('<html lang="en">', `<html lang="${esc(clean(site.language) || 'en')}">`);
    },
  };
}

export default defineConfig({
  plugins: [react(), portfolioMeta()],
  server: { port: 5173 },
});
