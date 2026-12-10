// @ts-check
import { defineConfig } from 'astro/config';

import vercel from '@astrojs/vercel';

import sanity from '@sanity/astro';

import react from '@astrojs/react';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://autoflow-solutions.com',
  trailingSlash: 'never',
  output: 'server',
  adapter: vercel(),
  integrations: [sanity({
    projectId: '9ujde8sq',
    dataset: 'production',
    useCdn: true,
    studioBasePath: '/admin',
    studioRouterHistory: 'hash'
  }), react(), sitemap({
    filter: (page) => {
      const excluded = [
        '/admin',
        '/my/case-studies',
        '/my/seo-report',
        '/cookies',
        '/disclaimer',
        '/privacy',
        '/terms',
        '/blog/lhdn-myinvois-e-invoice-automation-malaysia-2026',
        '/blog/whatsapp-ai-automation-malaysia-smes-2026'
      ];
      return !excluded.some((path) => page.includes(path));
    }
  })],
  vite: {
    server: {
      proxy: {
        '/ingest/static': {
          target: 'https://us-assets.i.posthog.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/ingest\/static/, '/static')
        },
        '/ingest': {
          target: 'https://us.i.posthog.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/ingest/, '')
        },
        '/self-audit': {
          target: 'https://ai-self-audit.autoflow-solutions.com',
          changeOrigin: true
        }
      }
    },
    build: {
      chunkSizeWarningLimit: 2000
    }
  }
});
