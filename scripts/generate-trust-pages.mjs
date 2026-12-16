import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { aboutProfileHero, aboutProfileContent } from './about-profile-template.mjs';

// Run after scripts/generate-seo-pages.mjs and before Vite.
const root = join(process.cwd(), 'public');
const host = 'https://moaviaseo.com';
const date = '2026-11-12';
const dateText = '12 November 2026';
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const par = s => '<p>'+esc(s)+'</p>';
const a = (href,name) => '<a href="'+esc(href)+'">'+esc(name)+'</a>';
const content = [
 {path:'/about/',title:'About Moavia Hassan | Web Development, SEO & AI Projects',name:'About Moavia Hassan',
 intro:'Meet Moavia Hassan, a developer building responsive websites and technical SEO projects while developing Android and AI automation skills.',
 sections:[['My background','Independent developer working with clients worldwide.'],['Current work','Responsive websites, technical SEO work and portfolio projects.']],
 extra:[['GitHub','https://github.com/mmoavia7861'],['LinkedIn','https://www.linkedin.com/in/moavia-hassan-seo/'],['Projects','/projects/'],['Contact','/contact/']]},
 {path:'/privacy-policy/',title:'Privacy Policy | Moavia Hassan',name:'Privacy Policy',
 intro:'This policy describes the information that may be processed when visiting moaviaseo.com, sending an enquiry, subscribing to updates, signing in to administrative features, or browsing the portfolio and service information. Last updated: 17 November 2026.',
 sections:[
 ['Who manages this website','Moavia Hassan works with clients worldwide. Questions about privacy, information you submitted, correction or deletion requests can be sent to hello@moaviaseo.com. I may verify requests before acting on records.'],
 ['Information you provide','The consultation form may collect your full name, work email, phone or WhatsApp number, business name, website address, chosen service, budget and project description. We use this information to respond and manage enquiries. The optional newsletter subscription collects an email address to maintain an updates list. Please do not submit passwords, payment card details or unnecessary sensitive information.'],
 ['Portfolio pages and external project links','Moaviaseo.com is a portfolio and services website. Its previous standalone SEO utilities and AI tool endpoints have been retired. Visiting public pages may involve routine hosting, security and analytics requests. Contact, newsletter and administrator features may process the details you choose to provide through Firebase, Cloudflare and relevant Google services. Do not send passwords, confidential client material or payment card details.'],
 ['Hosting, Firebase and technical information','I use Cloudflare to host and serve this website and its API requests. Firebase and other Google services support some contact, newsletter and administrative functions. These providers may process information necessary for their operations, such as network addresses, browser and request details, sign-in information or submitted records. Providers may process data outside your country.'],
 ['Cookies and similar technologies','Cloud services and authentication features may use cookies, browser storage and related identifiers for essential functionality, safety, or diagnostics. Google Analytics is optional: its Google tag is not requested until you select Allow analytics. Your choice is stored in your browser local storage and may be changed using the Manage analytics preferences link below. When allowed, Google Analytics may use cookies or similar identifiers to measure visits. Blocking site storage may affect certain features.'],
 ['Public content and admin publishing','A verified site administrator can publish new articles, project summaries, service descriptions and pages stored in Firebase Firestore. Only records marked published are intended for public viewing and search indexing. Draft content and customer enquiry records remain restricted by Firestore security rules. Public content may contain links or images hosted by third parties; opening them can involve network requests to those providers.'],
 ['Current advertising status','Google AdSense advertising is not currently displayed on the site. If third-party advertising is added later, the policy and any applicable consent controls will be updated before activation.'],
 ['Retention and security','Enquiries and newsletter subscriptions may be retained while needed to respond, operate the relevant service, address recordkeeping needs or comply with applicable requirements. I do not promise a fixed deletion schedule. Please request a review or deletion by email. I apply reasonable access safeguards but cannot promise absolute security for internet systems.'],
 ['Your choices and requests','You can choose not to fill optional fields, ask about personal information associated with your submission, request correction or deletion when applicable, or ask to stop newsletter messages through the contact email above. Your legal rights may depend on your location.'],
 ['Portfolio thumbnail previews','Project pages can request screenshots of public demo websites from Thum.io (image.thum.io). When a preview loads, the visitor’s browser may connect to that provider, which can receive network request data such as IP address and user agent. Thumbnails are only visual previews and can become outdated or unavailable.'],
 ['Analytics and measurement','Cloudflare Web Analytics is enabled for moaviaseo.com with automatic setup to measure visits, page views and site performance; Cloudflare also processes technical request information while serving and protecting pages. In addition, we offer optional Google Analytics, using Google tag GTM-P5D8P76T. The Google tag is loaded only after you choose Allow analytics in the consent banner, so Google may then receive visit and device information and use analytics cookies. Rejecting analytics prevents this optional tag from loading on subsequent pages. The removed SEO tools are no longer available on this website. Analytics metrics are not evidence of clients, purchases or SEO results.'],
 ['External sites and policy updates','Links to other websites, including WhatsApp, LinkedIn and platform documentation, have their own policies. I may revise this policy when technologies or website practices change and will update the date shown above.']
 ],extra:[['About','/about/'],['Contact','/contact/'],['Manage analytics preferences','/privacy-policy/#analytics-preferences'],['Google Privacy Policy','https://policies.google.com/privacy'],['Cloudflare Privacy Policy','https://www.cloudflare.com/privacypolicy/']]},
 {path:'/terms-and-conditions/',title:'Terms & Conditions | Moavia Hassan',name:'Terms & Conditions',
 intro:'These terms apply to your use of the public portfolio, articles and contact services on moaviaseo.com. Last updated: 12 November 2026.',
 sections:[
 ['Use of the website','You may read public content and share links for lawful activities. Do not attempt unauthorized access, interfere with security or hosting, overload the service, submit malicious content or misuse other people’s information.'],
 ['Educational information','SEO, AEO, GEO, website development and advertising explanations are general educational information, not tailored professional or regulated advice. They can be incomplete or become outdated as platforms change.'],
 ['No guaranteed outcomes','Search rankings, Google AdSense approval, AI answer citations, sales, campaign returns and PageSpeed scores depend on external systems and real conditions. Portfolio content and service descriptions do not guarantee any particular result.'],
 ['Portfolio content and enquiries','Public project descriptions are informational; external websites and AI-assisted work may have their own limitations. Only submit information you have permission to share when requesting a consultation, and do not provide passwords or confidential personal information.'],
 ['Consultations and project contracts','Sending a consultation form does not create a paid project contract. The scope, delivery plan, pricing, deadlines, payment schedule and any warranties must be separately agreed in writing before work begins.'],
 ['Content ownership and third-party links','Original site materials and branding may not be copied and presented as your own without permission. Other brands, platforms and trademarks belong to their respective owners. External links are provided for context, not as a guarantee or endorsement of everything on those sites.'],
 ['Availability and limitations','I may update this website, change features or apply usage limits. I aim for reliable content but cannot promise continuous availability or error-free third-party services. Any liability limitations apply only to the extent permitted by applicable law.'],
 ['Questions and revisions','Contact hello@moaviaseo.com for questions about using the website or a proposed paid service. I may update these general website terms and will show a revised date. They should be reviewed for the business’s actual contracting and legal needs.']
 ],extra:[['Privacy Policy','/privacy-policy/'],['About us','/about/'],['Contact','/contact/']]}
];

const articles = [
 {slug:'google-search-console-discovered-vs-indexed',published:'2026-11-11',name:'Search Console: Discovered URLs vs Indexed Pages',desc:'Understand what a successful sitemap means, why discovery is not indexing, and how to use URL Inspection responsibly.',topic:'Technical SEO',
 sections:[
 ['What does a successful sitemap mean?','A successful sitemap status means Search Console was able to read and process the submitted sitemap. The discovered URL count shows URLs identified from that file, not how many pages Google has indexed or will rank. A sitemap helps discovery, but indexing is a separate decision.','Use canonical HTTPS URLs in your sitemap. Include pages that offer distinct value, such as service descriptions, authentic company information, useful articles and contact details. Exclude admin routes, API endpoints and duplicate URLs.'],
 ['Understanding the Page Indexing report','A new Search Console property can show a processing message while Google collects and aggregates information. The message alone does not prove an SEO error. Page indexing reports can also lag behind changes on your live website.','For an important URL, run URL Inspection and distinguish the Google Index report from the live test. The live test checks whether Google can access the page now, but passing it is not a promise of indexing.'],
 ['What to check if a page is not indexed','Open the URL directly and confirm a useful response. Check robots.txt, noindex directives, redirects and canonical tags. Make sure the page contains original information and can be reached through internal links rather than only through a sitemap.','A new page may simply not have been crawled yet. Where appropriate, request indexing once after checking the page. Repeated requests cannot force Google to put the page in results.'],
 ['Use the right success measures','For a local service business, useful Search Console information includes impressions, clicks, queries, relevant landing pages and whether real enquiries arrive. These are different measurements and should not be combined into an imaginary ranking score.','Track changes over time and annotate important publications or deployments. One screenshot of a search position or a PageSpeed score cannot establish long-term business growth.'],
 ['A practical weekly checklist','Review sitemap access and the high-priority URL Inspection reports. Check for new indexing issues, look for broken links or unintended canonical changes and compare search traffic over consistent periods.','Publish a helpful answer when the website lacks information customers actually need. Avoid duplicating city pages or mass-generating similar posts just to increase the number of indexed URLs.']
 ],sources:[
 ['Google: Build and submit a sitemap','https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap'],
 ['Google: Ask Google to recrawl URLs','https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl'],
 ['Google URL Inspection tool','https://support.google.com/webmasters/answer/9012289']
 ]},
 {slug:'seo-aeo-geo-small-business-guide',published:'2026-11-11',name:'SEO, AEO and GEO: What Small Businesses Should Prioritize',desc:'A practical comparison of search engine optimization, answer-focused content and AI-assisted discovery for small businesses.',topic:'SEO, AEO and GEO',
 sections:[
 ['Start with useful SEO fundamentals','SEO helps people and search engines find, access and understand useful information about a business. For a service business, the essentials include specific service pages, truthful contact information, descriptive headings, links that work, responsive layouts and reliable website performance.','Technical tasks such as sitemaps, canonical tags and crawlable HTML matter, but these alone do not make a company the most relevant result for every query. Useful original information and real business credibility matter too.'],
 ['What does AEO add?','Answer Engine Optimization is a common term for making clear responses to real user questions. Start with a direct answer, then explain situations where the answer changes, the practical next steps and a link to relevant detail.','For example, a clinic deciding whether to create a local SEO page needs eligibility, service area and customer information—not a repetitive paragraph containing the city name. FAQ structured data must match what is visibly written on the page.'],
 ['What is GEO?','Generative Engine Optimization refers to practices intended to help AI-assisted search systems recognize credible information. It overlaps heavily with SEO: understandable content, clear brand identity, firsthand examples, useful links and independent mentions when they are earned.','AI tools may cite different sources or omit a company depending on the prompt, available search results and other factors. There is no reliable code snippet or payment that guarantees an appearance in a best-agency list.'],
 ['A realistic local example','A digital agency can first explain the services it actually offers and provide a direct contact method. Next, it can link to public website examples and write helpful articles answering genuine technical questions. If it operates exclusively online, it should not invent a storefront to gain a Google Maps listing.','A small business should choose content topics from actual customer questions instead of creating dozens of duplicate neighbourhood pages. The goal is to help someone choose a suitable service and understand the process.'],
 ['How to monitor progress','Use Search Console to track discoverability, indexing and relevant query trends over time. For AI-assisted search, keep a list of test prompts and record date, product, region and whether a real URL was cited. Treat AI outputs as variable observations, not guaranteed placements.','Revise articles when platform rules change. Real experience, documented methods and accurate updates build a more useful resource than bulk publishing content with no independent review.']
 ],sources:[
 ['Google SEO Starter Guide','https://developers.google.com/search/docs/fundamentals/seo-starter-guide'],
 ['Google AI features and websites','https://developers.google.com/search/docs/appearance/ai-features'],
 ['Google Business Profile eligibility','https://support.google.com/business/answer/13763036']
 ]},

 {slug:'technical-seo-playbook-2026',name:'Technical SEO in 2026: A Practical Audit Checklist',desc:'A practical guide to indexing, canonical URLs, sitemap checks, internal linking, mobile performance and structured data.',topic:'Technical SEO',
 sections:[
 ['Check indexing before making assumptions','Search Console URL Inspection tells you whether a URL can be accessed and whether Google has indexed it. A successful live test is not the same as an indexed page. Monitor the actual Google Index status, HTTP responses and server redirects.','Check for accidental noindex directives, blocked paths and canonical links that point to another URL. A sitemap assists discovery but does not force indexing.'],
 ['Make useful service pages discoverable','A clear service page should answer who a service helps, what it includes, how it is delivered and how the customer can contact the provider. Give genuinely different services separate URLs.','Link pages from navigational areas and related articles. Avoid creating near-identical location pages with only city names changed. Google rewards useful information rather than keyword repetition.'],
 ['Measure user experience correctly','Core Web Vitals include Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift. Good field thresholds are LCP at most 2.5 seconds, INP at most 200 milliseconds, and CLS at most 0.1 at the 75th percentile.','Reduce oversized images and render-blocking resources, reserve image dimensions and defer optional UI. Compare mobile and desktop on fresh tests and review actual field data when available.'],
 ['Use accurate structured data','Organization, Service, BreadcrumbList and BlogPosting markup can clarify content when the markup agrees with what visitors see. It cannot create legitimate reviews, rankings or guarantees out of thin air.','Test JSON-LD syntax, keep author and publication data accurate, and do not assume valid markup automatically results in a rich result.'],
 ['Create a repeatable launch routine','For each important page, verify its canonical HTTPS URL, status code, metadata, H1, internal links, sitemap inclusion and mobile experience. Document the result instead of relying on a single score.','Track search impressions, clicks and relevant enquiries over time. Improvements can take time to be crawled and reflected in search results.']
 ],sources:[['Google SEO Starter Guide','https://developers.google.com/search/docs/fundamentals/seo-starter-guide'],['Core Web Vitals','https://web.dev/articles/vitals'],['Google recrawling guidance','https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl']]},
 {slug:'ai-generated-websites-human-engineering',name:'AI-Assisted Websites: Why Human Review Still Matters',desc:'A practical guide to reviewing AI-generated website code for SEO, accessibility, privacy, security and page speed.',topic:'Web Development',
 sections:[
 ['Start with the business requirement','AI tools can draft layouts, code and content, but they do not know what is true about your business unless reliable information is supplied. Define the audience, contact pathway, required pages and intended outcomes before starting.','Remove invented case studies, customer reviews and certifications. Label demonstrations accurately and keep website claims consistent with real capabilities.'],
 ['Check technical security','Public JavaScript must not contain server API secrets or private access keys. Sensitive operations belong behind appropriate authentication and permission checks.','Validate form submissions and use rate limits where necessary. Collect only the information needed for the stated purpose and explain who processes it.'],
 ['Test accessibility beyond automation','Use an accessible name for every control. Visible labels should be associated with form inputs, dialogs should be manageable using a keyboard, and focus indicators should be clear.','Automated audits detect many problems but cannot prove that every interaction works well for keyboard and screen-reader users. Manual testing remains important.'],
 ['Protect speed and indexability','Heavy libraries, images and interactive widgets should not automatically load on the first screen when they are only needed near the bottom. Provide responsive images and reserve dimensions to avoid shifts.','Important blog articles and service pages should have distinct crawlable URLs and useful HTML. Repeated JavaScript-only modal content is less straightforward to share and discover.'],
 ['Deploy and verify','Use source control, automated build checks and a deployment rollback plan. Test real links, static files, site search previews and 404 responses after launch.','Track genuine site performance and enquiries. A fast coding workflow does not guarantee a fast or secure production website without verification.']
 ],sources:[['Google JavaScript SEO','https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics'],['Learn Accessibility','https://web.dev/learn/accessibility'],['OWASP Top 10','https://owasp.org/www-project-top-ten/']]},
 {slug:'mastering-meta-ads-capi-cro',name:'Meta Conversions API: A Practical Measurement Guide',desc:'An independent educational guide to Meta event tracking, deduplication, privacy and landing-page measurement; not a paid ad-management offer.',topic:'Advertising Education',
 sections:[
 ['Define a useful conversion','Before configuring campaigns, decide what counts as a real outcome: a qualified lead, confirmed order, booking or useful enquiry. A button click is not necessarily a business result.','Align the promise in the ad with the landing page. Clear information, working forms and realistic claims matter more than extra visual effects.'],
 ['Understand server-side event tracking','Meta Conversions API supports sending selected business or web events from server-side systems. It can complement browser tracking but cannot guarantee lower acquisition costs.','If both Pixel and Conversions API report the same event, use the platform’s documented event matching and deduplication methods. Otherwise reports may overcount results.'],
 ['Respect visitors and their data','Advertising identifiers, cookies and server-side measurement may require notices or consent depending on applicable law. Describe data collection accurately in the website privacy policy.','Avoid sending unrelated personal details, passwords or confidential content. Review the platform’s requirements rather than copying a tracking setup blindly.'],
 ['Improve landing-page experience','Test your form on a slow mobile connection, verify error handling and confirmation messages, and monitor duplicate requests. Small problems can waste expensive ad traffic.','Measure quality of leads as well as conversion counts. Test creative and page changes thoughtfully so you can understand which updates are actually helpful.'],
 ['Report performance with context','Compare outcomes against an agreed baseline, time window and budget. Cost per lead is different from cost per qualified lead or acquired customer.','Competition, offer quality, market conditions and measurement accuracy can all change results. No agency can promise a fixed return.']
 ],sources:[['Meta Conversions API documentation','https://developers.facebook.com/docs/marketing-api/conversions-api/'],['Meta Business Help','https://www.facebook.com/business/help'],['Google Ads landing page experience','https://support.google.com/google-ads/answer/2404197']]},
 {slug:'local-seo-google-maps-3pack',name:'Local SEO: Google Maps and Business Eligibility',desc:'Understand Google Business Profile eligibility, service areas, relevant local content and honest reviews.',topic:'Local SEO',
 sections:[
 ['Check Google Business Profile eligibility','Google requires an eligible business with in-person customer contact. A website operating completely online does not automatically qualify for a business profile.','Use a real location and operating model when eligible. A virtual office or mailbox that is not genuinely staffed should not be represented as a storefront.'],
 ['Understanding the Google Maps three-pack','Some location-based Google searches display a map with approximately three prominent business listings, often called the local three-pack. The design and number of results can vary by query and device.','For eligible local businesses, accurate service categories, genuine reviews, useful geographic information and appropriate customer-facing details matter. No method guarantees inclusion in the three-pack.'],
 ['Keep business facts accurate','Use the business’s actual name, appropriate category, hours, service area, website and contact method. Clear details help customers decide whether a business meets their needs.','Do not post fake photographs of premises or team members. Keep service information current as business offerings change.'],
 ['Publish useful geographic information','A local service page should explain what is available locally, which customer needs it addresses and how the business provides the service.','Avoid producing many nearly identical city pages that exist only to capture keyword variations. Visitors need more than a location name in a headline.'],
 ['Collect genuine feedback','Invite real customers to share honest experiences, within Google’s platform rules. Do not buy reviews or invent testimonials to improve perceived credibility.','Respond to useful questions professionally and keep the profile current. Review content should not be misrepresented using fabricated schema markup.'],
 ['Measure the outcome, not just a position','Local result visibility can vary by the searcher’s location, device, query and Google systems. A single screenshot is not a reliable ranking guarantee.','Where possible, monitor meaningful calls, directions, messages and qualified website enquiries in addition to search impressions.']
 ],sources:[['Google Business Profile eligibility','https://support.google.com/business/answer/13763036'],['Improve local ranking','https://support.google.com/business/answer/7091'],['Google Search Essentials','https://developers.google.com/search/docs/essentials']]},
 {slug:'image-video-resolution-cro',name:'Marketing Images and Videos: Quality Without Slow Pages',desc:'How to balance high-quality marketing visuals with responsive images, accessibility, loading speed and clear messaging.',topic:'Creative Strategy',
 sections:[
 ['Use visuals with a clear purpose','A useful product image explains a product; a service screenshot demonstrates a real process; a portrait should not pretend to be a verified real person when it is an illustration.','Do not present stock images as evidence of project outcomes or real client workplaces. Transparent captions make it easier to trust the surrounding content.'],
 ['Pick efficient dimensions and formats','A 2.5 MB image is rarely appropriate as a small mobile thumbnail. Use responsive sizes and modern formats such as WebP or AVIF when supported.','Compare the compression quality of important visuals and keep a suitable fallback. Preserve enough detail for a customer to understand the subject.'],
 ['Protect the first screen','Images above the fold may influence Largest Contentful Paint. Give important images appropriate priority and reserve their dimensions to minimize layout shifts.','Images far below the initial screen can generally load lazily, but confirm the results with a fresh PageSpeed test instead of assuming a technique works everywhere.'],
 ['Keep video accessible','Include captions or text context when appropriate and give users clear playback controls. Avoid surprising autoplay audio or unnecessarily heavy video downloads.','Test the viewing experience on a mobile connection as well as on desktop. Short, useful information may be more valuable than a long decorative animation.'],
 ['Test actual results','Compare meaningful enquiries or task completion, not just image clicks. A relevant lightweight image may convert better than an attractive but unrelated video.','Speed, clarity, credibility and a direct call to action work together. Resolution alone does not guarantee conversions.']
 ],sources:[['Responsive images','https://web.dev/learn/images/responsive-images'],['Image performance','https://web.dev/learn/performance/image-performance'],['Accessible images','https://www.w3.org/WAI/tutorials/images/']]}
];

const allPaths=[...content.map(p=>p.path),'/blog/',...articles.map(p=>'/blog/'+p.slug+'/')];
const commonLinks='<nav aria-label="Main navigation"><a href="/hire-me/">Services</a><a href="/projects/">Projects</a><a href="/about/">About</a><a href="/contact/">Contact</a></nav>';
const footer='<footer><div class="wrap"><div><strong>Moavia Hassan</strong><p>worldwide</p></div><div>'+[['About Us','/about/'],['Services','/hire-me/'],['Blog','/blog/'],['Privacy Policy','/privacy-policy/'],['Terms & Conditions','/terms-and-conditions/']].map(([name,href])=>a(href,name)).join(' · ')+'</div><div><a href="mailto:hello@moaviaseo.com">Contact by email</a></div></div></footer>';
const schemaText = x => JSON.stringify(x).replace(/</g,'\\u003c');
function layout(info,inner){
 const url=host+info.path;const article=info.type==='article';const about=info.path==='/about/';
 const published=article?(info.published||date):date;
 const displayedDate=article?new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(published+'T12:00:00Z')):dateText;
 const pageTitle=info.seoTitle || (info.name.includes('Moavia Hassan') ? info.name : info.name+' | Moavia Hassan');
 const entity=article?{'@type':'BlogPosting',headline:info.name,description:info.desc,datePublished:published,dateModified:published,
   mainEntityOfPage:url,author:{'@type':'Person',name:'Moavia Hassan',url:host+'/about/'},
   publisher:{'@type':'Person',name:'Moavia Hassan',url:host+'/'}}
   :{'@type':info.path==='/about/'?'AboutPage':info.path==='/blog/'?'CollectionPage':'WebPage',name:info.name,url,description:info.desc};
 const crumbs=[{'@type':'ListItem',position:1,name:'Home',item:host+'/'}];
 if(article)crumbs.push({'@type':'ListItem',position:2,name:'Blog',item:host+'/blog/'});
 crumbs.push({'@type':'ListItem',position:article?3:2,name:info.name,item:url});
 const graph=[entity,{'@type':'BreadcrumbList',itemListElement:crumbs}];
  if(about){entity.mainEntity={'@id':host+'/about/#person'};
    graph.push({'@type':'Person','@id':host+'/about/#person',name:'Moavia Hassan',
      url:host+'/about/',image:host+'/moavia-hassan-portrait.webp',
      knowsAbout:['Web development','Technical SEO','AI workflows','Android development'],
      sameAs:['https://github.com/mmoavia7861','https://www.linkedin.com/in/moavia-hassan-seo/']});}
  const json=schemaText({'@context':'https://schema.org','@graph':graph});
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
  +'<title>'+esc(pageTitle)+'</title><meta name="description" content="'+esc(info.desc)+'">'
  +'<meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="'+esc(url)+'">'
  +'<meta property="og:site_name" content="Moavia Hassan"><meta property="og:type" content="'+(article?'article':'website')+'">'
  +'<meta property="og:title" content="'+esc(info.name)+'"><meta property="og:description" content="'+esc(info.desc)+'">'
  +'<meta property="og:url" content="'+esc(url)+'"><meta property="og:image" content="'+host+(info.path==='/about/'?'/og-about.png':info.path.startsWith('/blog/')?'/og-blog.png':'/og-home.png')+'">'
  +'<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
   +'<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(info.name)+'"><meta name="twitter:description" content="'+esc(info.desc)+'"><meta name="twitter:image" content="'+host+(info.path==='/about/'?'/og-about.png':info.path.startsWith('/blog/')?'/og-blog.png':'/og-home.png')+'">'
  +'<link rel="stylesheet" href="/seo/pages.css">'+(about?'<link rel="stylesheet" href="/about-profile.css">':'')
  +'<link rel="icon" type="image/png" href="/favicon.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><link rel="stylesheet" href="/blog/editorial.css"><script type="application/ld+json">'+json+'</script></head><body'+(about?' class="about-profile-page"':'')+'>'
  +'<header><div class="wrap"><a class="brand" href="/"><img src="/site-logo.png" alt="Moavia Hassan logo" width="42" height="42">Moavia Hassan</a>'+commonLinks+'</div></header>'
  +'<main><div class="wrap subnav">'+a('/','Home')+' / '+(article?a('/blog/','Blog')+' / ':'')+esc(info.name)+'</div>'
  +(about ? aboutProfileHero()
     :'<div class="hero"><div class="wrap"><span class="pill">'+esc(info.topic||'Moavia Hassan')+'</span><h1>'+esc(info.name)+'</h1>'
      +(info.intro?par(info.intro):'')+(article?'<p class="note">Published <time datetime="'+published+'">'+displayedDate+'</time> · By <a href="/about/">Moavia Hassan</a></p>':'')+'</div></div>')
   +(about ? '<div class="wrap about-profile-content">'+inner+'</div>'
     : '<div class="wrap editorial-content">'+inner+'</div>')
   +'</main>'+footer+'</body></html>\n';
}
function save(path,html) {
 const d=join(root,path.replace(/^\/|\/$/g,''));mkdirSync(d,{recursive:true});writeFileSync(join(d,'index.html'),html,'utf8');
}
mkdirSync(join(root,'blog'),{recursive:true});
writeFileSync(join(root,'blog/editorial.css'),'.editorial-content{max-width:900px;margin:2.5rem auto 5rem}.editorial-content section{margin-top:2.5rem}.editorial-content p{font-size:1.04rem;color:#485872;line-height:1.85}.editorial-content h2{font-size:clamp(1.3rem,3vw,1.85rem);margin-bottom:.7rem}.editorial-content .cards{margin-top:1.3rem}.editorial-content .card{margin:0}.editorial-content .card h2{font-size:1.2rem}.editorial-content a{overflow-wrap:anywhere}footer a{margin-right:.7rem}footer p{font-size:.9rem;margin:0}.hero .note{font-size:.9rem}.hero .note a{font-size:inherit}\n','utf8');
for(const p of content){
 const inner=p.path==='/about/'?aboutProfileContent()
   :p.sections.map(([heading,...paragraphs])=>'<section><h2>'+esc(heading)+'</h2>'+paragraphs.map(par).join('')+'</section>').join('')
    +'<section class="card"><h2>Related pages</h2><ul class="clean">'+p.extra.map(([title,url])=>'<li>'+a(url,title)+'</li>').join('')+'</ul></section>';
  save(p.path,layout({path:p.path,name:p.name,seoTitle:p.title,desc:p.path==='/privacy-policy/'?'How moaviaseo.com processes enquiry, newsletter, analytics and hosting information, and how to request correction or deletion of your submitted details.':p.intro,intro:p.intro,topic:'About and policies'},inner));
}
for(const p of articles){
 const path='/blog/'+p.slug+'/';
 const sections=p.sections.map(([heading,...paragraphs])=>'<section><h2>'+esc(heading)+'</h2>'+paragraphs.map(par).join('')+'</section>').join('');
 const sources='<section class="card"><h2>Source documentation</h2><p>Check the original platform documentation for updates and detail.</p><ul class="clean">'
  +p.sources.map(([name,url])=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+'</a></li>').join('')+'</ul></section>';
 const related='<section><h2>Related pages</h2><p>'+a('/projects/','Projects')+' · '+a('/hire-me/','Hire Me')+' · '+a('/contact/','Contact me')+'</p></section>';
 save(path,layout({path,name:p.name,desc:p.desc,intro:p.desc,topic:p.topic,type:'article',published:p.published},'<article>'+sections+sources+related+'</article>'));
}
const indexBody='<section><h2>Explore practical articles</h2><p>These are independent educational notes about SEO, web tools and related technical topics. They are not client case studies or advertisements for paid campaign-management services.</p><div class="cards">'+articles.map(p=>
 '<article class="card"><span class="pill">'+esc(p.topic)+'</span><h2><a href="/blog/'+esc(p.slug)+'/">'+esc(p.name)+'</a></h2><p>'+esc(p.desc)+'</p><p class="note">Published '+(p.published?new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(p.published+'T12:00:00Z')):dateText)+'</p><a href="/blog/'+esc(p.slug)+'/">Read full article</a></article>').join('')+'</div></section>'
 +'<section><h2>More detailed guides</h2><p>'+a('/guides/technical-seo-checklist/','Technical SEO checklist')+' · '+a('/guides/seo-aeo-geo-explained/','SEO vs AEO vs GEO')+'</p></section>';
save('/blog/',layout({path:'/blog/',name:'SEO & Web Projects Blog',desc:'Practical articles on technical SEO, AEO, GEO, websites and AI-assisted development, grounded in original platform documentation and real project experience.',intro:'Learn how to make a website discoverable, usable and measurable with practical explanations grounded in original platform documentation.',topic:'SEO learning hub'},indexBody));
let sitemap=readFileSync(join(root,'sitemap.xml'),'utf8');
if(!sitemap.includes('</urlset>'))throw new Error('Core XML sitemap must run first');
for(const path of allPaths)if(sitemap.includes('<loc>'+host+path+'</loc>'))throw new Error('Duplicate sitemap URL: '+path);
sitemap=sitemap.replace('</urlset>',allPaths.map(p=>'  <url><loc>'+host+p+'</loc><lastmod>2026-12-16</lastmod></url>').join('\n')+'\n</urlset>');
writeFileSync(join(root,'sitemap.xml'),sitemap,'utf8');
console.log('Generated '+allPaths.length+' trust/blog pages and '+(sitemap.match(/<loc>/g)||[]).length+' sitemap URLs.');
