// Run after Vite build so the same accessible pointer halo reaches every HTML page.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
// Bundle shared inner-page CSS/JS into one file each (fewer requests).
const bundleCss=['theme.css','portfolio-premium.css','cursor-effect.css','preview-pack.css'].map(f=>readFileSync(join(process.cwd(),'dist',f),'utf8')).join('\n');
writeFileSync(join(process.cwd(),'dist','inner-bundle.css'),bundleCss);
const bundleJs=['cursor-effect.js','theme-switcher.js','preview-pack.js'].map(f=>';\n'+readFileSync(join(process.cwd(),'dist',f),'utf8')).join('\n');
writeFileSync(join(process.cwd(),'dist','inner-bundle.js'),bundleJs);
import { join } from 'node:path';

const root = join(process.cwd(), 'dist');
for (const asset of ['cursor-effect.js', 'cursor-effect.css', 'theme-init.js', 'theme-switcher.js', 'theme.css', 'portfolio-premium.css', 'preview-home.css', 'preview-home.js', 'preview-pack.css', 'preview-pack.js']) {
  if (!existsSync(join(root, asset))) throw new Error('Missing shared public asset: ' + asset);
}
const snippet = '<script src="/theme-init.js"></script><link rel="stylesheet" href="/inner-bundle.css?v=20261219c"><script src="/inner-bundle.js?v=20261219c" defer></script>';
const analyticsSnippet = '<script src="/analytics-consent.js" defer></script>';
let count = 0;
function visit(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) { visit(path); continue; }
    if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
    // The private administrator route is intentionally excluded from optional
    // visitor analytics and decorative animation scripts.
    if (path === join(root, 'admin', 'index.html')) continue;
    let html = readFileSync(path, 'utf8');
    if (!/<head(?:\s[^>]*)?>/i.test(html) || !/<\/head>/i.test(html)) throw new Error('Missing head element in ' + path);
    // Add on every HTML page, including blog, tools, contact and privacy pages.
    // The external Google tag loads only after a visitor explicitly opts in.
    if (!html.includes('analytics-consent.js')) {
      html = html.replace(/<head(?:\s[^>]*)?>/i, head => head + analyticsSnippet);
    }
    // Homepage already carries the preview-exact pack from index.html.
    const isHomepage = path === join(root, 'index.html');
    if (!isHomepage && !(html.includes('theme-init.js') && html.includes('theme-switcher.js'))) {
      html = html.replace('</head>', snippet + '</head>');
      count++;
    }
    writeFileSync(path, html, 'utf8');
  }
}
visit(root);
if (count < 20) throw new Error('Cursor injection expected at least 20 site HTML pages; found ' + count);
console.log('Applied preview inner-page pack to ' + count + ' HTML pages (homepage carries preview-home pack).');
