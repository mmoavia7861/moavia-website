import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const dist=join(process.cwd(),'dist'), base='https://moaviaseo.com';
const routes=[
 '/guides/seo-aeo-geo-explained/','/guides/technical-seo-checklist/',
 '/about/','/privacy-policy/','/terms-and-conditions/','/blog/',
 '/blog/technical-seo-playbook-2026/','/blog/ai-generated-websites-human-engineering/',
 '/blog/mastering-meta-ads-capi-cro/','/blog/local-seo-google-maps-3pack/',
 '/blog/image-video-resolution-cro/','/blog/google-search-console-discovered-vs-indexed/',
 '/blog/seo-aeo-geo-small-business-guide/','/web-development/','/android-development/','/ai-automations/','/projects/','/projects/ranknova/','/projects/dark-agency/','/projects/agency-multipage/','/projects/umm-e-aiman/','/projects/moavia-app/','/projects/mealverse/','/projects/toolscresta/','/projects/draliwellness/','/hire-me/','/seo-services/','/contact/',

];
const read=path=>readFileSync(join(dist,path),'utf8');
const check=(ok,err)=>{if(!ok)throw Error('Site build check failed: '+err)};
const sitemap=read('sitemap.xml'),root=read('index.html');
const adminHtml=read('admin/index.html');
check(adminHtml.includes('name="robots" content="noindex,nofollow,noarchive"'), 'private admin page must be noindex');
check(adminHtml.includes('id="admin-root"'), 'admin app mount missing');
check(adminHtml.includes('/assets/'), 'admin app JS bundle missing');
check(!sitemap.includes('/admin/'), 'private admin URL must not appear in sitemap');
for (const asset of ['cursor-effect.js', 'cursor-effect.css', 'theme-init.js', 'theme-switcher.js', 'theme.css', 'portfolio-premium.css', 'preview-home.css', 'preview-home.js', 'preview-pack.css', 'preview-pack.js', 'llms.txt']) {
 check(existsSync(join(dist, asset)), 'cursor asset missing: ' + asset);
}
const effectJs = read('cursor-effect.js');
const effectCss = read('cursor-effect.css');
check(effectJs.includes("prefers-reduced-motion: reduce"), 'cursor must respect reduced-motion preference');
const visualCss=read('portfolio-premium.css');
check(visualCss.includes('prefers-reduced-motion:reduce'),'portfolio transitions must respect reduced motion');
check(visualCss.includes('.premium-hero') && visualCss.includes('.premium-skills-grid'),'portfolio visual system missing');
check(root.includes('href="/preview-home.css?v=20261219c"'),'homepage preview stylesheet missing');
check(effectJs.includes("pointerType !== 'mouse'"), 'cursor must ignore touch input');
check(effectJs.includes("pointer-events: none") || effectCss.includes('pointer-events: none'), 'cursor must not intercept clicks');
check(!effectCss.includes('cursor: none'), 'native cursor must remain accessible');
check(root.includes('src="/preview-home.js?v=20261219c"'), 'preview animation pack missing on homepage');
check(!read('theme.css').includes('data-theme="dark"'), 'dark mode must stay removed (remake decision)');
check(read('theme.css').includes('#F7F3EA') && read('theme.css').includes('#20241D') && read('theme.css').includes('#8A6D1F'), 'bone/olive/ochre palette missing');
check(read('preview-home.js').includes('prefers-reduced-motion') && read('preview-pack.js').includes('prefers-reduced-motion'), 'preview animations must respect reduced motion');
check(!/chat-widget|chat-btn|chat-panel|AI Assistant Demo/.test(read('preview-pack.js')+read('preview-home.js')+read('preview-pack.css')+read('preview-home.css')), 'AI assistant widget must stay removed');
check(read('preview-home.css').includes('.footer-big') && read('preview-home.css').includes('.badge-rot') && read('preview-home.js').includes('canvas wireframe globe') && !read('preview-home.js').includes('three@'), 'preview-exact homepage features missing (footer-big/badge/canvas-globe, no Three.js)');
check(!/islamabad|pakistan/i.test(read('preview-home.js')+read('preview-pack.js')), 'removed location words in preview packs');

check(read('robots.txt').includes('Sitemap: '+base+'/sitemap.xml'),'missing sitemap rule');
for(const og of ['og-home.png','og-web.png','og-android.png','og-ai.png','og-seo.png','og-projects.png','og-blog.png','og-contact.png','og-about.png','og-guides.png','og-project-mealverse.png','og-project-toolscresta.png']){const b=readFileSync(join(dist,og));check(b.readUInt32BE(16)===1200&&b.readUInt32BE(20)===630,'OG not 1200x630: '+og);}
check(existsSync(join(dist,'inner-bundle.css'))&&existsSync(join(dist,'inner-bundle.js')),'inner bundle missing');
check(!existsSync(join(dist,'assets/aistudio/ChatGPT_Image_Apr_12__2026__04_13_21_PM_7c49c572.png')),'unused PNG must not deploy');
const social=readFileSync(join(dist,'social-preview.png'));
check(social.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')),'social image not PNG');
check(social.readUInt32BE(16)===1200&&social.readUInt32BE(20)===630,'social image not 1200x630');
check(root.includes('<link rel="canonical" href="'+base+'/"'),'missing homepage canonical');
check(root.includes('<h1>Websites, apps &amp; AI that bring customers.</h1>'),'wrong homepage fallback H1');
check(root.includes('Web, Android, AI & SEO Expert | Moavia Hassan'),'wrong site title');
check(root.includes('https://moaviaseo.com/#person'),'person schema missing');
check(root.includes('https://www.fiverr.com/moavia_seopro'),'Fiverr missing from homepage person schema');
check(root.includes('https://www.upwork.com/freelancers/~01c3735023b2f296fa'),'Upwork missing from homepage person schema');
check(root.includes('mailto:hello@moaviaseo.com'),'public homepage must use verified domain email');
check(root.includes('href="/hire-me/">Services</a>'),'homepage Services navigation missing');
check(readFileSync(join(process.cwd(),'src/App.tsx'),'utf8').includes("title: 'SEO · AEO · GEO', href: '/seo-services/'"),'homepage SEO card must link to SEO services');
check(readFileSync(join(process.cwd(),'src/App.tsx'),'utf8').includes('Web/App Projects'),'React projects branding missing');
check(readFileSync(join(process.cwd(),'src/App.tsx'),'utf8').includes('className="phone"') && readFileSync(join(process.cwd(),'src/App.tsx'),'utf8').includes('badge-rot') && readFileSync(join(process.cwd(),'src/App.tsx'),'utf8').includes('footer-big'),'preview-exact hero phone/badge/footer missing');
check(readFileSync(join(process.cwd(),'src/App.tsx'),'utf8').includes('pv-menu-btn'),'accessible mobile navigation missing');
check(readFileSync(join(process.cwd(),'src/data/githubProjects.json'),'utf8').includes('"id": "moavia-app"'),'Android app project missing from React data');
check(existsSync(join(dist,'moavia-hassan-portrait.webp')),'Professional photo asset missing');
check(!root.includes('Moavia SEO Pro'),'old agency branding still in homepage');
check(root.includes('name="twitter:card"'),'homepage twitter card missing');
check(root.includes('https://moaviaseo.com/og-home.png'),'homepage OG image missing');
check(readFileSync(join(process.cwd(),'src/App.tsx'),'utf8').includes('href="/about/"'),'homepage About link must open About page');
check(readFileSync(join(process.cwd(),'src/App.tsx'),'utf8').includes('href="/contact/"'),'homepage Contact link must open Contact page');
check(!root.includes('moaviahassan124@gmail.com'),'legacy personal email should not appear on public homepage');
check(!/islamabad|pakistan/i.test(root),'removed location words must not appear on homepage');
check(!/\$\s?\d[\d,]*/.test(root),'no prices may appear on homepage');
check(root.includes('ProfessionalService') && root.includes('FAQPage'),'homepage service/FAQ schema missing');
for(const href of ['/projects/','/about/','/contact/','/hire-me/']){
 check(root.includes('href="'+href+'"'),'homepage link missing: '+href);
}
for(const asset of ['favicon.png','site-logo.png','apple-touch-icon.png','site.webmanifest'])check(existsSync(join(dist,asset)),'asset missing: '+asset);
check(sitemap.includes('<loc>'+base+'/</loc>'),'homepage missing from sitemap');
check((sitemap.match(/<lastmod>/g)||[]).length===(sitemap.match(/<loc>/g)||[]).length,'every sitemap URL needs lastmod');
check((sitemap.match(/<loc>/g)||[]).length===routes.length+1,'unexpected sitemap route count');
const rootMap=readFileSync(join(process.cwd(),'sitemap.xml'),'utf8'),rootRobots=readFileSync(join(process.cwd(),'robots.txt'),'utf8');
const urls=x=>[...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).sort().join('\n');
check(urls(rootMap)===urls(sitemap),'repository root sitemap out of sync with generated sitemap');
check(rootRobots.trim()===read('robots.txt').trim(),'repository root robots.txt differs from deployed robots.txt');
for(const route of routes){
 const f=join(dist,route.replace(/^\/|\/$/g,''),'index.html');
 check(existsSync(f),'page missing: '+route);
 const html=readFileSync(f,'utf8');
 check(html.includes('href="'+base+route+'"'),'canonical missing: '+route);
 check(html.includes('href="/hire-me/">Services</a>'),'Services link missing: '+route);
 check(html.includes('src="/theme-init.js"'),'theme init missing on page: '+route);
 check(html.includes('src="/inner-bundle.js?v=20261219c"') && html.includes('href="/inner-bundle.css?v=20261219c"'),'bundled inner pack missing on page: '+route);
 check(!/islamabad|pakistan/i.test(html),'removed location words on page: '+route);
 if(route==='/projects/') {
  check(!html.includes('href="/projects/ranknova/"'),'RankNova must be hidden from the project directory');
  check(html.includes('href="/projects/moavia-app/"'),'Android starter missing from projects directory');
  check(html.includes('href="/projects/mealverse/"'),'MealVerse Android project missing from directory');
  check(html.includes('https://github.com/mmoavia7861/mobile-application'),'MealVerse GitHub source link missing');
  check(html.includes('View GitHub source'),'Android source link missing from projects directory');
  check(html.includes('Web &amp; App Projects'),'Web/App project directory heading missing');
 }
 if(route.startsWith('/blog/')||route.startsWith('/guides/')){
  check(!html.includes('href="/tools/"'),'retired tools navigation remains: '+route);
  check(!html.includes('href="/services/seo/"'),'old SEO agency page linked: '+route);
  check(!html.includes('href="/#contact"'),'old contact anchor found: '+route);
  check(!html.includes('About the team'),'old agency byline found: '+route);
 }
 if(route.startsWith('/projects/')){
  check(html.includes('project-case-study-page'),'project design marker missing: '+route);
  check(html.includes('property="og:image"'),'project social image missing: '+route);
  check(html.includes('name="twitter:card"'),'project Twitter card missing: '+route);
  if(route==='/projects/moavia-app/'){
   for(const label of ['Source-based app illustration','My portfolio role','Technology stack','Results and verification','View Android source repository','No live app or store download']){
    check(html.includes(label),'Android prototype disclosure missing '+label+': '+route);
   }
   check(html.includes('Hello Android!'),'actual current Android starter screen not described');
   check(html.includes('app/src/main/java/com/example/MainActivity.kt'),'Android code reference missing');
   check(html.includes('SoftwareSourceCode'),'Android software source JSON-LD missing');
   check(!html.includes('image.thum.io/get/'),'Android prototype should not use a fabricated live screenshot');
  } else if(route==='/projects/mealverse/'){
   for(const label of ['Source-based app illustration','My portfolio role','Technology stack','Results and verification','View Android source repository','No live app or store download']){
    check(html.includes(label),'MealVerse source disclosure missing '+label);
   }
   check(html.includes('MealVerse') && html.includes('Customer / Shopkeeper'),'MealVerse illustrated source summary missing');
   check(html.includes('app/src/main/java/com/example/ui/navigation/MealVerseApp.kt'),'MealVerse verified source link missing');
   check(html.includes('SoftwareSourceCode'),'MealVerse source JSON-LD missing');
   check(!html.includes('data-portfolio-shot'),'Do not fabricate MealVerse emulator screenshots');
  } else if(route!=='/projects/'){
   for(const label of ['Project screenshot','My portfolio role','Technology stack','Results and verification','View live project']){
    check(html.includes(label),'project section missing '+label+': '+route);
   }
   check(html.includes('/project-captures/'+route.split('/')[2]+'.jpg'),'local project screenshot source missing: '+route);
   check(html.includes('data-fallback-src='),'project screenshot failure fallback missing: '+route);
  }
 } 
 check(!/islamabad|pakistan/i.test(html),'removed location words must not appear on page: '+route);
 check(!/\$\s?\d[\d,]*/.test(html),'no prices may appear on page: '+route);
 check((html.match(/<h1(?:\s[^>]*)?>/g)||[]).length===1 && html.includes('</h1>'),'page H1 missing or duplicated: '+route);
 const dm=html.match(/<meta name="description" content="([^"]*)"/);check(dm&&dm[1].length>=70&&dm[1].length<=165,'meta description length '+ (dm?dm[1].length:0) +' on '+route);
 check(html.includes('application/ld+json'),'schema missing: '+route);
 check(html.includes('property="og:image"'),'social preview image missing: '+route);
 check(/https:\/\/moaviaseo\.com\/og-[a-z-]+\.png/.test(html),'per-page OG image missing: '+route);
 check(html.includes('content="1200"')&&html.includes('content="630"'),'social preview dimensions missing: '+route);
 check(html.includes('name="twitter:card"'),'Twitter card missing: '+route);
 check(sitemap.includes('<loc>'+base+route+'</loc>'),'sitemap missing: '+route);
 check(html.includes('href="/favicon.png"'),'favicon missing: '+route);
 if(route==='/privacy-policy/'){
   check(html.includes('Portfolio pages and external project links'),'updated portfolio privacy policy missing');
   check(html.includes('Cloudflare Web Analytics'),'analytics privacy policy missing');
   check(!html.includes('Google advertising disclosures'),'old ad boilerplate remains');
 }
 if(route==='/hire-me/')check(html.includes('alt="Moavia Hassan logo"'),'Hire Me logo alt missing');
 if(route==='/hire-me/')check(html.includes('SEO, Website &amp; Project Services'),'Hire Me Services copy missing');
 if(route==='/hire-me/')check(html.includes('href="https://www.fiverr.com/moavia_seopro"'),'Hire Me Fiverr contact option missing');
 if(route==='/hire-me/')check(html.includes('href="https://www.upwork.com/freelancers/~01c3735023b2f296fa"'),'Hire Me Upwork contact option missing');
 if(route==='/about/') {
  check(html.includes('https://github.com/mmoavia7861'),'About missing GitHub');
  check(html.includes('/moavia-hassan-portrait.webp'),'About portrait missing');
  check(html.includes('https://www.linkedin.com/in/moavia-hassan-seo/'),'About missing LinkedIn');
  check(html.includes('href="https://www.fiverr.com/moavia_seopro"'),'About missing Fiverr freelancer profile');
  check(html.includes('href="https://www.upwork.com/freelancers/~01c3735023b2f296fa"'),'About missing Upwork freelancer profile');
  check(!html.includes('Illustrative founder portrait'),'Unverified portrait still shown');
  check(html.includes('src="/moavia-hassan-portrait.webp"'),'About portrait not rendered');
  check(html.includes('href="https://github.com/mmoavia7861"'),'GitHub profile not linked');
  check(html.includes('href="https://www.linkedin.com/in/moavia-hassan-seo/"'),'LinkedIn profile not linked');
 }
  if(['/about/','/privacy-policy/','/terms-and-conditions/','/contact/','/hire-me/'].includes(route)) {
    check(html.includes('hello@moaviaseo.com'),'domain email missing: '+route);
    check(!html.includes('moaviahassan124@gmail.com'),'old personal email remains: '+route);
  }
 const matched=html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
 check(Boolean(matched),'schema script missing: '+route);JSON.parse(matched[1]);
 if(route.startsWith('/blog/')&&route!=='/blog/')check(/<time datetime="\d{4}-\d{2}-\d{2}">/.test(html),'blog date missing: '+route);
}
for(const route of ['/web-development/','/android-development/','/ai-automations/']) {
 const html=read(join(route.slice(1,-1),'index.html'));
 check(html.includes('href="/projects/"'),'portfolio page missing projects link: '+route);
}
for(const route of ['/web-development/','/android-development/','/ai-automations/']) {
 const html=read(join(route.slice(1,-1),'index.html'));
 check(html.includes('portfolio-detail-page'),'portfolio layout marker missing on '+route);
 check(html.includes('inner-bundle.css'),'bundled premium stylesheet not loaded on '+route);
}
check(!existsSync(join(dist,'certificates','index.html')),'Certificates page must stay removed');
check(!sitemap.includes('/certificates'),'Certificates must not be in sitemap');
check(read('_redirects').includes('/certificates/ /about/ 301'),'Certificates redirect missing');
// Retired public details guard: no phone/WhatsApp number, wa.me link or
// Certificates link anywhere in built public HTML.
const htmlFiles=[];
const walk=dir=>{for(const e of readdirSync(dir,{withFileTypes:true})){const f=join(dir,e.name);if(e.isDirectory())walk(f);else if(e.name.endsWith('.html'))htmlFiles.push(f);}};
walk(dist);
for(const f of htmlFiles){
 const html=readFileSync(f,'utf8');
 check(!/\+92|323[\s-]?4313869|wa\.me/i.test(html),'retired phone/WhatsApp found in '+f);
 check(!/href="\/certificates\/?"/i.test(html),'Certificates link found in '+f);
}
for(const route of ['/services/','/services/seo/','/services/google-ads/','/services/meta-ads/']){
 const html=read(join(route.replace(/^\/|\/$/g,''),'index.html'));
 check(html.includes('noindex')&&html.includes('/hire-me/'),'retired route not redirected: '+route);
 check(!sitemap.includes('<loc>'+base+route+'</loc>'),'retired route in sitemap: '+route);
}
check(read('_redirects').includes('/services/meta-ads/ /hire-me/ 301'),'Cloudflare redirect missing');
check(existsSync(join(dist,'404.html')),'404 missing');
for(const old of ['/tools/','/tools/meta-title-description-checker/','/tools/json-ld-schema-generator/','/tools/robots-txt-sitemap-generator/']){
 check(!sitemap.includes('<loc>'+base+old+'</loc>'),'retired tool still indexed: '+old);
 check(!existsSync(join(dist,old.replace(/^\/|\/$/g,''),'index.html')),'retired tool page still exists: '+old);
}
for(const asset of ['tools/toolkit.js','tools/toolkit.css'])
 check(!existsSync(join(dist,asset)),'retired tool asset still deployed: '+asset);
check(!root.includes('href="/tools/"') && !root.includes('id="tools"'),'homepage still advertises removed tools');
console.log('Validated '+routes.length+' canonical pages and verified retired tools are absent.');
