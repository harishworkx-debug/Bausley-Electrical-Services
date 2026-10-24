import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function prerender() {
  const distDir = path.resolve(__dirname, 'dist');
  const templatePath = path.resolve(distDir, 'index.html');
  const ssrBundlePath = path.resolve(__dirname, 'dist-ssr', 'entry-server.js');

  if (!fs.existsSync(templatePath)) {
    console.error('Error: dist/index.html not found. Run "vite build" first.');
    process.exit(1);
  }

  if (!fs.existsSync(ssrBundlePath)) {
    console.error('Error: dist-ssr/entry-server.js not found.');
    process.exit(1);
  }

  const { render } = await import(pathToFileURL(ssrBundlePath).href);

  // Extract all routes from sitemap.xml to ensure 100% parity
  const sitemapXml = fs.readFileSync(path.resolve(__dirname, 'public', 'sitemap.xml'), 'utf8');
  const locMatches = [...sitemapXml.matchAll(/<loc>https:\/\/www\.bausleyelectricalservices\.com([^<]*)<\/loc>/g)];
  
  const routes = locMatches.map(m => m[1] || '/');
  // Ensure homepage is present
  if (!routes.includes('/')) {
    routes.unshift('/');
  }

  console.log(`Prerendering ${routes.length} routes...`);

  const template = fs.readFileSync(templatePath, 'utf8');

  // Strip fallback meta tags from the head of template
  const cleanedTemplate = template
    .replace(/<title>.*?<\/title>/s, '')
    .replace(/<meta\s+name="description"[^>]*>/gi, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>/gi, '');

  let count = 0;
  for (const route of routes) {
    try {
      const { appHtml, headTags } = render(route);

      // Inject page-specific head tags and prerendered HTML
      let html = cleanedTemplate.replace(
        '</head>',
        `  ${headTags}\n  </head>`
      );

      html = html.replace(
        '<div id="root"></div>',
        `<div id="root">${appHtml}</div>`
      );

      const targetPath = route === '/'
        ? path.resolve(distDir, 'index.html')
        : path.resolve(distDir, route.replace(/^\//, ''), 'index.html');

      const targetDir = path.dirname(targetPath);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }

      fs.writeFileSync(targetPath, html, 'utf8');
      count++;
      console.log(`[${count}/${routes.length}] Prerendered: ${route}`);
    } catch (err) {
      console.error(`Failed to prerender route: ${route}`, err);
    }
  }

  // Clean up dist-ssr
  const ssrDir = path.resolve(__dirname, 'dist-ssr');
  if (fs.existsSync(ssrDir)) {
    fs.rmSync(ssrDir, { recursive: true, force: true });
  }

  console.log(`\nSuccessfully prerendered ${count} static HTML pages for SEO!`);
}

prerender();
