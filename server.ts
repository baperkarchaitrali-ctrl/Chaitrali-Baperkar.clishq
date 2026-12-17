import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { resolveBrowserUrl } from './src/data/routes.ts';
import { DEFAULT_DEPLOYED_SITE_URL, normalizeBaseUrl } from './src/data/seoConfig.ts';
import {
  getSeoDescriptionForRoute,
  getSeoTitleForRoute,
  isIndexableRoute,
} from './src/data/seoTitles.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getConfiguredSiteOrigin(): string {
  const envUrl = process.env.SITE_URL || process.env.VITE_SITE_URL || '';
  if (envUrl && /^https:\/\//i.test(envUrl)) {
    return normalizeBaseUrl(envUrl);
  }
  const appUrl = process.env.APP_URL || '';
  if (appUrl && /^https:\/\//i.test(appUrl)) {
    return normalizeBaseUrl(appUrl);
  }
  return DEFAULT_DEPLOYED_SITE_URL;
}

function injectRouteSeoIntoHtml(
  rawHtml: string,
  title: string,
  description: string,
  canonicalUrl: string | null,
  indexable: boolean,
): string {
  const safeTitle = escapeHtmlAttr(title);
  const safeDesc = escapeHtmlAttr(description);
  const robotsValue = indexable ? 'index, follow' : 'noindex, nofollow';

  let html = rawHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${robotsValue}" />`,
    );

  // Replace or remove canonical and og:url cleanly (no duplicates)
  html = html.replace(/<link\s+rel="canonical"[^>]*\/?>\s*/gi, '');
  html = html.replace(/<meta\s+property="og:url"[^>]*\/?>\s*/gi, '');

  if (canonicalUrl) {
    const safeUrl = escapeHtmlAttr(canonicalUrl);
    html = html.replace(
      '</head>',
      `    <meta property="og:url" content="${safeUrl}" />\n    <link rel="canonical" href="${safeUrl}" />\n  </head>`,
    );
  }

  return html;
}

async function startServer() {
  const app = express();
  const distDir = path.resolve(__dirname, 'dist');
  const publicDir = path.resolve(__dirname, 'public');

  let vite: Awaited<ReturnType<typeof import('vite')['createServer']>> | null = null;
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
  }

  // Explicit robots.txt & sitemap.xml delivery with configurable SITE_URL override
  app.get('/robots.txt', (_req: Request, res: Response) => {
    const filePath = isProduction
      ? path.join(distDir, 'robots.txt')
      : path.join(publicDir, 'robots.txt');
    if (!fs.existsSync(filePath)) {
      res.status(404).type('text/plain').send('robots.txt not found');
      return;
    }
    const origin = getConfiguredSiteOrigin();
    const content = fs
      .readFileSync(filePath, 'utf8')
      .replaceAll(DEFAULT_DEPLOYED_SITE_URL, origin);
    res.status(200).type('text/plain; charset=utf-8').send(content);
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const filePath = isProduction
      ? path.join(distDir, 'sitemap.xml')
      : path.join(publicDir, 'sitemap.xml');
    if (!fs.existsSync(filePath)) {
      res.status(404).type('text/plain').send('sitemap.xml not found');
      return;
    }
    const origin = getConfiguredSiteOrigin();
    const content = fs
      .readFileSync(filePath, 'utf8')
      .replaceAll(DEFAULT_DEPLOYED_SITE_URL, origin);
    res.status(200).type('application/xml; charset=utf-8').send(content);
  });

  if (vite) {
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir, { index: false }));
  }

  // Missing static asset files inside /assets or /src/assets return HTTP 404 (not SPA HTML)
  app.use(['/assets', '/src/assets'], (_req: Request, res: Response) => {
    res.status(404).type('text/plain').send('Asset not found');
  });

  // Page route handler with HTTP 301 legacy redirects, canonical injection, and true HTTP 404
  app.get('*', async (req: Request, res: Response, next) => {
    const reqPath = req.path || '/';
    // Return 404 for unknown file requests with explicit file extensions (except .html)
    const ext = path.extname(reqPath).toLowerCase();
    if (ext && ext !== '.html') {
      res.status(404).type('text/plain').send('Not Found');
      return;
    }

    const qIdx = req.originalUrl.indexOf('?');
    const rawSearch = qIdx >= 0 ? req.originalUrl.slice(qIdx) : '';
    const resolved = resolveBrowserUrl(reqPath, rawSearch, '');

    if (resolved.needsRedirect) {
      res.redirect(301, resolved.canonicalPath);
      return;
    }

    const is404 = resolved.route.view === 'not-found';
    const indexable = isIndexableRoute(resolved.route);
    const origin = getConfiguredSiteOrigin();
    const canonicalUrl = indexable ? `${origin}${resolved.canonicalPath}` : null;
    const title = getSeoTitleForRoute(resolved.route);
    const description = getSeoDescriptionForRoute(resolved.route);

    try {
      const templatePath = isProduction
        ? path.join(distDir, 'index.html')
        : path.resolve(__dirname, 'index.html');
      let template = fs.readFileSync(templatePath, 'utf8');
      if (vite) {
        template = await vite.transformIndexHtml(req.originalUrl, template);
      }

      const finalHtml = injectRouteSeoIntoHtml(
        template,
        title,
        description,
        canonicalUrl,
        indexable,
      );

      res
        .status(is404 ? 404 : 200)
        .set('Content-Type', 'text/html; charset=utf-8')
        .send(finalHtml);
    } catch (err) {
      if (vite) {
        vite.ssrFixStacktrace(err as Error);
      }
      next(err);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CLISHQ server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
