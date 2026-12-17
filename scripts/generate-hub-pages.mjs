import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { contactHero, contactContent } from './contact-premium-template.mjs';
import { hireHero, hireContent } from './hire-premium-template.mjs';
const origin='https://moaviaseo.com';
const root=join(process.cwd(),'public');
const clean=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const nav='<nav aria-label="Main navigation"><a href="/web-development/">Web</a><a href="/android-development/">Android</a><a href="/ai-automations/">AI</a><a href="/seo-services/">SEO</a><a href="/hire-me/">Services</a><a href="/projects/">Projects</a><a href="/about/">About</a><a href="/contact/">Contact</a></nav>';
function page(path,title,description,body,kind){
 const url=origin+path;
 const isContact=kind==='contact';
 const isHire=kind==='hire';
 const schema={'@context':'https://schema.org','@graph':[
  ...(kind==='seo'?[
   {'@type':'Service',name:'SEO, AEO and GEO Services',serviceType:'Search engine optimization',description,url,areaServed:'Worldwide',provider:{'@type':'Person',name:'Moavia Hassan',url:origin+'/about/'}},
   {'@type':'FAQPage',mainEntity:[
    {'@type':'Question',name:'What does an SEO service include?',acceptedAnswer:{'@type':'Answer',text:'Technical SEO audit, on-page optimization, internal linking, structured data, content planning and Search Console monitoring, scoped to your website and goals.'}},
    {'@type':'Question',name:'What is AEO and GEO?',acceptedAnswer:{'@type':'Answer',text:'AEO helps your content become the direct answer in search results. GEO helps AI systems understand and cite your business in generated answers.'}},
    {'@type':'Question',name:'How long does SEO take?',acceptedAnswer:{'@type':'Answer',text:'Technical fixes can help within weeks, but meaningful ranking growth usually takes months of consistent work. No honest SEO expert can guarantee a specific ranking.'}}
   ]}
  ]:[{'@type':kind==='hire'?'WebPage':'ContactPage',name:title,description,url}]),
  {'@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:'Home',item:origin+'/'},
   {'@type':'ListItem',position:2,name:kind==='hire'?'Hire Me':kind==='seo'?'SEO Services':'Contact',item:url}
  ]}
 ]};
 const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
 +'<title>'+clean(title)+'</title><meta name="description" content="'+clean(description)+'">'
 +'<meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="'+url+'">'
 +'<meta property="og:site_name" content="Moavia Hassan"><meta property="og:title" content="'+clean(title)+'">'
 +'<meta property="og:description" content="'+clean(description)+'"><meta property="og:url" content="'+url+'">'
 +'<meta property="og:image" content="'+origin+(kind==='contact'?'/og-contact.png':'/og-seo.png')+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+origin+(kind==='contact'?'/og-contact.png':'/og-seo.png')+'"><link rel="icon" type="image/png" href="/favicon.png">'
 +'<link rel="stylesheet" href="/seo/pages.css">'
 +(isContact?'<link rel="stylesheet" href="/contact-premium.css">':'')
 +(isHire?'<link rel="stylesheet" href="/hire-premium.css"><script src="/web-showcase.js" defer></script>':'')
 +'<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\u003c')+'</script>'
 +'</head><body'+(isContact?' class="contact-premium-page"':(isHire?' class="hire-premium-page"':''))+'><header><div class="wrap"><a class="brand" href="/"><img src="/site-logo.png" width="42" height="42" alt="Moavia Hassan logo">Moavia Hassan</a>'
 +nav+'</div></header>'
 +'<main><div class="wrap subnav"><a href="/">Home</a> / '+(kind==='hire'?'Hire Me':kind==='seo'?'SEO Services':'Contact')+'</div>'
 +(isHire?hireHero():(isContact?contactHero():'<div class="hero"><div class="wrap"><span class="pill">SEO · AEO · GEO Services Worldwide</span><h1>SEO Services That Help Customers Find You</h1><p>'+clean(description)+'</p><p><a href="/contact/">Start with a free discussion</a> · <a href="/guides/technical-seo-checklist/">Technical SEO checklist</a></p></div></div>'))
 +'<div class="wrap'+(isContact?' contact-premium-content':(isHire?' hire-premium-content':''))+'">'+body+'</div></main>'
 +'<footer><div class="wrap"><div><strong>Moavia Hassan</strong><p>worldwide</p></div>'
 +'<div><a href="/seo-services/">SEO Services</a> · <a href="/hire-me/">Services</a> · <a href="/projects/">Projects</a> · <a href="/about/">About</a> · <a href="/contact/">Contact</a> · <a href="/privacy-policy/">Privacy Policy</a> · <a href="/terms-and-conditions/">Terms</a></div>'
 +'<div><a href="mailto:hello@moaviaseo.com">Email</a></div></div></footer></body></html>\n';
 const dir=join(root,path.replace(/^\/|\/$/g,''));mkdirSync(dir,{recursive:true});
 writeFileSync(join(dir,'index.html'),html,'utf8');
}
page('/hire-me/','Hire Moavia Hassan | Web, Android, AI & SEO',
'Hire Moavia Hassan for web development, Android apps, AI automation and SEO services worldwide. One expert, honest project labels, reply within 24 hours.',
hireContent(),
'hire');
page('/contact/','Contact Moavia Hassan | Website, SEO & Automation Projects',
 'Contact Moavia Hassan about website development, technical SEO, online tools or automation ideas. Reach out by email or the project enquiry form.',
 contactContent(),
 'contact');

page('/seo-services/','Freelance SEO Consultant | Moavia Hassan',
'Hire a freelance SEO consultant for technical SEO, on-page SEO and AEO/GEO visibility in Google and AI answers. Honest audits and clear, evidence-based fixes.',
`<section><h2>What SEO services include</h2><p>Moavia Hassan provides technical SEO, on-page SEO, internal linking, structured data (schema), content planning and Google Search Console monitoring for businesses worldwide. The goal is simple: help the right customers find your website on Google and in AI answers.</p></section>
<section><h2>Technical SEO audit</h2><p>Indexing, crawlability, canonical URLs, sitemaps, redirects, mobile usability, Core Web Vitals and structured data are checked first, because content cannot rank well if search engines cannot crawl and understand the site. Start with the <a href="/guides/technical-seo-checklist/">technical SEO checklist</a> or read the <a href="/blog/technical-seo-playbook-2026/">technical SEO audit playbook</a>.</p></section>
<section><h2>On-page SEO and content</h2><p>Keyword research mapped one primary keyword per page, search-intent titles and meta descriptions, heading structure, helpful content depth and descriptive internal links. See <a href="/blog/seo-aeo-geo-small-business-guide/">SEO, AEO and GEO for small businesses</a>.</p></section>
<section><h2>AEO and GEO: AI search visibility</h2><p>Answer Engine Optimization (AEO) makes your content the direct answer. Generative Engine Optimization (GEO) helps AI systems cite your business. Direct-answer intros, FAQ schema, clear entities and an llms.txt file support both. Read <a href="/guides/seo-aeo-geo-explained/">SEO vs AEO vs GEO explained</a>.</p></section>
<section><h2>Proof, not promises</h2><p>Explore real projects with honest live, demo and prototype labels on the <a href="/projects/">projects page</a>, including <a href="/projects/toolscresta/">ToolsCresta</a>. No ranking, traffic or revenue claim is made without evidence.</p></section>
<section><h2>Frequently asked questions</h2><h3>What does an SEO service include?</h3><p>Technical SEO audit, on-page optimization, internal linking, structured data, content planning and Search Console monitoring, scoped to your website and goals.</p><h3>What is AEO and GEO?</h3><p>AEO helps your content become the direct answer in search results. GEO helps AI systems understand and cite your business in generated answers.</p><h3>How long does SEO take?</h3><p>Technical fixes can help within weeks, but meaningful ranking growth usually takes months of consistent work. No honest SEO expert can guarantee a specific ranking.</p></section>
<section><h2>Start your SEO project</h2><p><a href="/contact/">Contact Moavia</a> or compare all <a href="/hire-me/">services</a>: <a href="/web-development/">web development</a>, <a href="/android-development/">Android apps</a> and <a href="/ai-automations/">AI automation</a>.</p></section>`,
'seo');

const old='/services/';
const target='/hire-me/';
const d=join(root,'services');mkdirSync(d,{recursive:true});
writeFileSync(join(d,'index.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url='+target+'"><link rel="canonical" href="'+origin+target+'"><title>Page moved | Moavia Hassan</title></head><body><main><h1>Page moved</h1><p>Visit <a href="'+target+'">Hire Me</a>.</p></main></body></html>\n','utf8');
const moved=[old,'/services/local-seo-islamabad/','/services/seo/','/services/local-seo/','/services/aeo-geo-optimization/','/services/ai-website-development/','/services/wordpress-development/','/services/google-ads/','/services/meta-ads/'];
writeFileSync(join(root,'_redirects'),moved.map(p=>p+' '+target+' 301').join('\n')+'\n/certificates/ /about/ 301\n/certificates /about/ 301\n','utf8');
const sitemapFile=join(root,'sitemap.xml');let xml=readFileSync(sitemapFile,'utf8');
if(!xml.includes('</urlset>')||xml.includes('<loc>'+origin+'/hire-me/</loc>'))throw Error('Sitemap generator ordering invalid');
xml=xml.replace('</urlset>','  <url><loc>'+origin+'/hire-me/</loc><lastmod>2026-12-17</lastmod></url>\n  <url><loc>'+origin+'/seo-services/</loc><lastmod>2026-12-17</lastmod></url>\n  <url><loc>'+origin+'/contact/</loc><lastmod>2026-12-17</lastmod></url>\n</urlset>');
writeFileSync(sitemapFile,xml,'utf8');
console.log('Generated Hire Me and Contact pages with redirects for retired service URLs.');
