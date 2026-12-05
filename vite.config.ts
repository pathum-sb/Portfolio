import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (
    env.VITE_SITE_URL ||
    process.env.VITE_SITE_URL ||
    'https://pathum-sanjaya-bandara.vercel.app'
  ).replace(/\/+$/, '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'seo-url-and-crawler-files',
        transformIndexHtml(html: string): string {
          return html.replace(/%SITE_URL%/g, siteUrl);
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(import.meta.dirname, 'dist');
          if (!fs.existsSync(distDir)) return;

          const today = new Date().toISOString().split('T')[0];

          const robotsTxt = [
            'User-agent: *',
            'Allow: /',
            'Disallow: /assets/aistudio/',
            '',
            `Sitemap: ${siteUrl}/sitemap.xml`,
            '',
          ].join('\n');

          const sitemapXml = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            '  <url>',
            `    <loc>${siteUrl}/</loc>`,
            `    <lastmod>${today}</lastmod>`,
            '    <changefreq>monthly</changefreq>',
            '    <priority>1.0</priority>',
            '  </url>',
            '  <url>',
            `    <loc>${siteUrl}/projects/teddy-mobile</loc>`,
            `    <lastmod>${today}</lastmod>`,
            '    <changefreq>monthly</changefreq>',
            '    <priority>0.9</priority>',
            '  </url>',
            '  <url>',
            `    <loc>${siteUrl}/projects/clearfix-mobile</loc>`,
            `    <lastmod>${today}</lastmod>`,
            '    <changefreq>monthly</changefreq>',
            '    <priority>0.9</priority>',
            '  </url>',
            '  <url>',
            `    <loc>${siteUrl}/projects/coco-care</loc>`,
            `    <lastmod>${today}</lastmod>`,
            '    <changefreq>monthly</changefreq>',
            '    <priority>0.9</priority>',
            '  </url>',
            '  <url>',
            `    <loc>${siteUrl}/projects/altera</loc>`,
            `    <lastmod>${today}</lastmod>`,
            '    <changefreq>monthly</changefreq>',
            '    <priority>0.9</priority>',
            '  </url>',
            '  <url>',
            `    <loc>${siteUrl}/projects/smart-helmet</loc>`,
            `    <lastmod>${today}</lastmod>`,
            '    <changefreq>monthly</changefreq>',
            '    <priority>0.9</priority>',
            '  </url>',
            '</urlset>',
            '',
          ].join('\n');

          fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
          fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
