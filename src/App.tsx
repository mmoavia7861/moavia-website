import React, { useEffect, useState } from 'react';
import { SITE_DEFAULTS, mergeSiteSettings, safeHref, type PublicSiteSettings } from './siteConfig';
import {
  postFirestore,
  firestoreStringFields,
  firestoreDocumentPath,
  firestoreEmailDocumentId,
} from './services/firestoreRest';
import { isValidNewsletterEmail } from './utils/newsletter';

/*
 * Homepage ported to match the approved preview exactly
 * (workspace/moaviaseo/remake/preview/index.html, approved 2026-12-16).
 * Layout, copy and animation hooks (.hero, .phone, .marquee, .row, .card,
 * .manifesto, #dots, #chat-widget …) mirror the preview; links, email and
 * the contact form are the real live ones (Firestore leads, CMS settings).
 * Styles: public/preview-home.css · Animations: public/preview-home.js
 */

const services = [
  { num: '01', title: 'Web Development', href: '/web-development/', text: 'Fast business and e-commerce websites for international clients, built to rank from day one.' },
  { num: '02', title: 'Android Apps', href: '/android-development/', text: 'Kotlin Android apps with real screens, honest labels and Play Store delivery.' },
  { num: '03', title: 'AI Automation', href: '/ai-automations/', text: 'WhatsApp AI chatbots and workflow automation that reply in seconds, day and night.' },
  { num: '04', title: 'SEO · AEO · GEO', href: '/hire-me/', text: 'Visibility on Google, in featured answers and inside generative AI responses.' },
];

const work = [
  { cat: 'ai', label: 'AI Automation · Demo', title: 'WhatsApp AI Chatbot', href: '/ai-automations/', text: 'Challenge: customers wait hours for replies. Solution: an AI chatbot answering from real prices and policies. Result: instant replies, captured leads.', metric: 'Replies in seconds, 24/7' },
  { cat: 'android', label: 'Android · Prototype', title: 'MealVerse', href: '/projects/mealverse/', text: 'Challenge: food ordering needs a fast, simple flow. Solution: Kotlin app with real screens for browsing, cart and checkout.', metric: 'Kotlin · Jetpack Compose' },
  { cat: 'seo', label: 'SEO / AEO / GEO · Live', title: 'ToolsCresta', href: '/projects/toolscresta/', text: 'Challenge: a tools website invisible in search. Solution: technical SEO, FAQ schema and answer-first content across every tool page.', metric: '80 Q&As · FAQ schema · Sitemap' },
  { cat: 'web', label: 'E-commerce · Live', title: 'Health & Wellness Store', href: '/projects/draliwellness/', text: 'Challenge: selling supplements with cash on delivery. Solution: store with cart, COD checkout, order tracking and admin dashboard.', metric: 'Cart · COD · Order tracking' },
  { cat: 'web', label: 'Web · Live', title: 'MoaviaSEO.com', href: '/', text: 'Challenge: one site for four services. Solution: this remake — bone, olive and ochre design, 3D motion, keyword-mapped pages.', metric: '98–100 PageSpeed' },
  { cat: 'android', label: 'Android · Source', title: 'Moavia SEO Pro', href: '/projects/moavia-app/', text: 'Challenge: SEO tools on mobile. Solution: Android starter, labelled honestly as source-only while features are built.', metric: 'Honest prototype label' },
];

const faqs: Array<[string, string]> = [
  ['Who is Moavia Hassan?', 'Moavia Hassan is a web developer, Android developer, AI automation builder and SEO expert working with clients worldwide.'],
  ['What services does Moavia offer?', 'Four services: web development, Android app development, AI automation including WhatsApp chatbots, and SEO with AEO and GEO for AI-answer visibility.'],
  ['How do I start a project?', 'Send the contact form below or email directly. You will get a reply within 24 hours with honest next steps — no prices are quoted before your project is understood.'],
  ['What is AEO and GEO?', 'AEO (Answer Engine Optimization) helps your content become the direct answer in search. GEO (Generative Engine Optimization) helps AI systems like ChatGPT cite your business in their answers.'],
];

const posts = [
  { label: 'AEO Guide', title: 'SEO, AEO and GEO for small businesses', href: '/blog/seo-aeo-geo-small-business-guide/', text: 'What generative engines cite, and how a small business earns those citations.' },
  { label: 'SEO Guide', title: 'Technical SEO playbook 2026', href: '/blog/technical-seo-playbook-2026/', text: 'The checks that separate real SEO from promises, step by step.' },
  { label: 'Guide', title: 'Google Search Console: discovered vs indexed', href: '/blog/google-search-console-discovered-vs-indexed/', text: 'Why pages get stuck, and how to get them indexed properly.' },
];

function PreviewContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Web Development');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (!name.trim() || !isValidNewsletterEmail(normalizedEmail)) {
      setStatus('Please add your name and a valid email address.');
      return;
    }
    setBusy(true);
    setStatus('');
    try {
      // Same atomic create-only Firestore lead write as the contact page.
      const leadId = await firestoreEmailDocumentId(normalizedEmail);
      await postFirestore(':commit', {
        writes: [{
          update: {
            name: firestoreDocumentPath('leads', leadId),
            fields: firestoreStringFields({
              fullName: name.trim(),
              email: normalizedEmail,
              whatsapp: '',
              businessName: '',
              websiteUrl: '',
              service,
              budget: 'Flexible timeline',
              description: message.trim(),
              status: 'New',
              assignedManager: 'Moavia Hassan',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }),
          },
          currentDocument: { exists: false },
        }],
      });
      setStatus('Message received — Moavia will reply within 24 hours.');
      setName(''); setEmail(''); setMessage('');
    } catch {
      setStatus('Could not confirm sending. Please email hello@moaviaseo.com instead.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <input type="text" placeholder="Your name" aria-label="Your name" required value={name} onChange={e => setName(e.target.value)} />
      <input type="email" placeholder="Your email" aria-label="Your email" required value={email} onChange={e => setEmail(e.target.value)} />
      <select aria-label="Service" value={service} onChange={e => setService(e.target.value)}>
        <option>Web Development</option>
        <option>Android App</option>
        <option>AI Automation</option>
        <option>SEO / AEO / GEO</option>
      </select>
      <textarea rows={5} placeholder="Your project in a few lines" aria-label="Your project" value={message} onChange={e => setMessage(e.target.value)} />
      <button className="btn" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send Message'}</button>
      {status && <p className="pv-form-status" role="status">{status}</p>}
    </form>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [siteSettings, setSiteSettings] = useState<PublicSiteSettings>(SITE_DEFAULTS);

  useEffect(() => {
    const controller = new AbortController();
    void fetch('/api/public-site', { signal: controller.signal })
      .then(response => { if (!response.ok) throw Error('Public content unavailable'); return response.json(); })
      .then((payload: { settings?: Partial<PublicSiteSettings> }) => {
        if (!controller.signal.aborted) setSiteSettings(mergeSiteSettings(payload.settings));
      })
      .catch(() => { /* Keep verified static fallback copy when the CMS is offline. */ });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (siteSettings.seoTitle) document.title = siteSettings.seoTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && siteSettings.seoDescription) meta.setAttribute('content', siteSettings.seoDescription);
  }, [siteSettings.seoTitle, siteSettings.seoDescription]);

  const email = siteSettings.contactEmail || 'hello@moaviaseo.com';

  return (
    <div className="pv-home">
      <div id="loader"><div><div className="lname">Moavia <span>Hassan</span></div><div className="lpct" id="lpct">0%</div></div></div>
      <div id="progress"></div>
      <div className="cursor-dot" id="cdot"></div>
      <div className="cursor-ring" id="cring"></div>
      <div id="svc-preview"></div>
      <div className="cursor-glow" id="glow"></div>

      <header className="nav">
        <a className="logo" href="/">Moavia <span>Hassan</span></a>
        <button type="button" className="pv-menu-btn" aria-expanded={mobileOpen} aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMobileOpen(!mobileOpen)}>Menu</button>
        <nav className={'menu' + (mobileOpen ? ' pv-open' : '')} aria-label="Primary">
          <a href="#work" onClick={() => setMobileOpen(false)}>Work</a>
          <a href="#services" onClick={() => setMobileOpen(false)}>Services</a>
          <a href="#process" onClick={() => setMobileOpen(false)}>Process</a>
          <a href="/blog/">Blog</a>
          <a className="btn" href="/contact/">Contact</a>
        </nav>
      </header>

      {siteSettings.announcementEnabled && siteSettings.announcementText.trim() &&
        <div role="status" style={{ background: '#20241D', color: '#F7F3EA', textAlign: 'center', padding: '12px 20px', fontWeight: 700 }}>{siteSettings.announcementText}</div>}

      <main>
        <section className="hero">
          <div className="bigword" aria-hidden="true">Moavia</div>
          <canvas id="thread" aria-hidden="true"></canvas>
          <canvas id="gl" aria-hidden="true"></canvas>
          <div className="ring ring1" aria-hidden="true"></div>
          <div className="cube-wrap cube-a" aria-hidden="true"><div className="cube"><i>🌐</i><i>📱</i><i>🤖</i><i>🔍</i><i>✦</i><i>✦</i></div></div>
          <div className="cube-wrap cube-b" aria-hidden="true"><div className="cube"><i>✦</i><i>SEO</i><i>AI</i><i>✦</i><i>✦</i><i>✦</i></div></div>
          <div className="ring ring2" aria-hidden="true"></div>
          <svg className="badge-rot" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs><text fontSize="11.5" letterSpacing="3" fill="#5c6b3c"><textPath href="#circ">WEB · ANDROID · AI · SEO · AEO · GEO · </textPath></text><text x="60" y="68" textAnchor="middle" fontSize="26" fill="#8a6d1f">↓</text></svg>
          <div>
            <div className="avail"><i></i> Available for new projects</div>
            <div className="tag">Web · Android · AI Automation · SEO </div>
            <h1 id="homepage-title">
              <span className="word">Websites,</span>{' '}
              <span className="word" style={{ animationDelay: '.12s' }}>apps</span>{' '}
              <span className="word" style={{ animationDelay: '.24s' }}>&amp;</span>{' '}
              <span className="word" style={{ animationDelay: '.36s' }}>AI</span>{' '}
              <span className="word" style={{ animationDelay: '.48s' }}>that</span>{' '}
              <i><span className="word" style={{ animationDelay: '.6s' }}>bring</span>{' '}
              <span className="word" style={{ animationDelay: '.72s' }}>customers.</span></i>
            </h1>
            <p className="lead">I am Moavia Hassan, a web developer, Android developer, AI automation builder and SEO expert. I build the product and the visibility together — so your website, app and chatbot are found on Google, in AI answers, and by real customers worldwide.</p>
            <p className="lead" style={{ marginTop: 18 }}>I help businesses get <span className="rot-wrap"><span id="rot-word">more customers.</span></span></p>
            <div className="cta"><a className="btn" href="#work">See Selected Work</a><a className="ghost" href="#contact">Start a Project</a></div>
            <div className="stats">
              <div className="stat"><b>8+</b><span>Projects shipped</span></div>
              <div className="stat"><b>98–100</b><span>PageSpeed scores</span></div>
              <div className="stat"><b>4</b><span>Services, one expert</span></div>
              <div className="stat"><b>24 hrs</b><span>Reply time</span></div>
            </div>
          </div>
          <div className="stage" aria-hidden="true">
            <div className="phone"><div className="screen">
              <div className="tag">Moavia&apos;s Work</div><h3>Tap a project</h3>
              <div className="apps">
                <div><div className="icon">🛒</div>Store</div><div><div className="icon">🍔</div>MealVerse</div><div><div className="icon">🤖</div>AI Bot</div><div><div className="icon">🔍</div>SEO</div>
                <div><div className="icon">🧰</div>Tools</div><div><div className="icon">📱</div>Android</div><div><div className="icon">🌐</div>Web</div><div><div className="icon">✉️</div>Contact</div>
              </div>
              <div className="chat"><b>WhatsApp AI:</b> Assalam-o-Alaikum! Price aur delivery ki maloomat chahiye? Main abhi bata deta hoon — din ho ya raat.</div>
              <div className="chat" id="chat-typing"><span className="typing-dot"></span><span className="typing-dot"></span><span className="typing-dot"></span></div>
              <div className="chat"><b>SEO:</b> Your page now answers the question Google and ChatGPT are asking.</div>
            </div></div>
          </div>
        </section>

        <div className="marquee"><div className="marquee-track">
          {['Web Development', 'Android Apps', 'WhatsApp AI Chatbots', 'SEO', 'AEO', 'GEO', 'Worldwide', 'Web Development', 'Android Apps', 'WhatsApp AI Chatbots', 'SEO', 'AEO', 'GEO', 'Worldwide'].map((item, i) => (
            <span key={i}>{item} <b>✦</b></span>
          ))}
        </div></div>

        <section id="services" className="reveal">
          <div className="tag">Services</div>
          <h2>Four services. <i>One pair of hands.</i></h2>
          <p className="sub">Every service has its own page, its own keywords and its own proof — built for Google rankings, AI Overviews and ChatGPT-style answers at the same time.</p>
          <div className="services">
            {services.map(service => (
              <a className="row" href={service.href} key={service.num}>
                <div className="num">{service.num}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <div className="arrow">→</div>
              </a>
            ))}
          </div>
        </section>

        <section id="work" className="work reveal"><div className="inner">
          <div className="tag">Selected Work</div>
          <h2>Proof first, <i>promises later.</i></h2>
          <p className="sub">Every project gets its own case study: the problem, what was built, the stack, and the result — labelled honestly as live, demo or prototype.</p>
          <div className="filters">
            <span className="on" data-filter="all">All</span><span data-filter="web">Web</span><span data-filter="android">Android</span><span data-filter="ai">AI</span><span data-filter="seo">SEO</span>
          </div>
          <div className="cards">
            {work.map(item => (
              <article className="card" data-cat={item.cat} key={item.title}>
                <div className="label">{item.label}</div>
                <h3><a href={item.href}>{item.title}</a></h3>
                <p>{item.text}</p>
                <p className="metric">{item.metric}</p>
              </article>
            ))}
          </div>
          <p className="sub" style={{ marginTop: 28 }}><a className="btn" href="/projects/">View all Web/App Projects</a></p>
        </div></section>

        <section id="about" className="reveal"><div className="about-grid">
          <div className="about-photo"><img src="/moavia-hassan-portrait.webp" alt="Moavia Hassan" width="280" height="280" loading="eager" decoding="async" onError={(e)=>{const i=e.currentTarget;if(!i.dataset.fb){i.dataset.fb="1";i.src="/site-logo.png"}}} /></div>
          <div>
            <div className="tag">About</div>
            <h2>Assalam-o-Alaikum, <i>I am Moavia.</i></h2>
            <p className="sub">Web developer, Android developer, AI automation builder and SEO expert. When you hire me, you talk to the person who designs, builds and ranks your project — no salesperson, no handover chain, no invented numbers. Just clear work, honest labels and proof you can click.</p>
            <p className="sub"><a className="btn" href="/about/">More About Me</a></p>
          </div>
        </div></section>

        <section className="why reveal">
          <div className="tag">Why Moavia</div>
          <h2>One expert vs <i>the agency queue.</i></h2>
          <table>
            <tbody>
              <tr><th></th><th>Typical agency</th><th>Working with Moavia</th></tr>
              <tr><td><b>You talk to</b></td><td>Account manager</td><td>The builder himself</td></tr>
              <tr><td><b>SEO</b></td><td>Separate department, later</td><td>Built into every page from day one</td></tr>
              <tr><td><b>Proof</b></td><td>Slide decks</td><td>Live links, real screens, speed scores</td></tr>
              <tr><td><b>Reply time</b></td><td>Days</td><td>Within 24 hours</td></tr>
            </tbody>
          </table>
          <div className="tag" style={{ marginTop: 26 }}>Tools of the Trade</div>
          <div className="stack">
            {['React', 'Next.js', 'Kotlin', 'Jetpack Compose', 'Firebase', 'Cloudflare', 'WordPress', 'n8n', 'WhatsApp API', 'Google Search Console', 'Schema / JSON-LD', 'Three.js', 'GSAP'].map(tool => <span key={tool}>{tool}</span>)}
          </div>
        </section>

        <section className="manifesto">
          <p id="manifesto-text">Most websites are brochures. Mine are <span className="hl">machines</span> — built to be found on Google, quoted by AI, and remembered by the customer who finally clicks <span className="hl">contact.</span></p>
        </section>

        <section id="process" className="reveal">
          <div className="tag">Process</div>
          <h2>Clear steps, <i>no surprises.</i></h2>
          <div className="process">
            <div className="step"><b>1</b><h3>Understand</h3><p>Your business, customers and the searches that bring them.</p></div>
            <div className="step"><b>2</b><h3>Research</h3><p>Keyword research and competitor checks before anything is built.</p></div>
            <div className="step"><b>3</b><h3>Build</h3><p>Design, development and content with SEO, AEO and GEO inside.</p></div>
            <div className="step"><b>4</b><h3>Prove</h3><p>Live checks, speed scores and a case study you can show anyone.</p></div>
          </div>
        </section>

        <section className="faq reveal">
          <div className="tag">Questions, Answered</div>
          <h2>Before you <i>ask.</i></h2>
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </section>

        <section id="blog" className="reveal">
          <div className="tag">Blog</div>
          <h2>Answers, <i>written down.</i></h2>
          <div className="blog">
            {posts.map(post => (
              <article className="post" key={post.href}>
                <div className="label">{post.label}</div>
                <h3><a href={post.href}>{post.title}</a></h3>
                <p>{post.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact reveal">
          <div>
            <div className="tag">Contact</div>
            <h2>Tell me about <i>your project.</i></h2>
            <p className="sub">Website, Android app, AI chatbot or rankings — write a few lines and I will reply within 24 hours. Prefer email? Write directly and I will answer the same way.</p>
            <p className="sub"><b>Email:</b> <span className="copy-email" id="copy-email">{email}</span> (click to copy)<br /><b>Clients:</b> Worldwide</p>
          </div>
          <PreviewContactForm />
        </section>
      </main>

      <div className="footer-big">MOAVIA HASSAN</div>
      <footer>
        <div>
          <div className="logo">Moavia <span>Hassan</span></div>
          <p>Web · Android · AI Automation · SEO/AEO/GEO<br />Working worldwide.</p>
        </div>
        <div><p>
          <a href="#services">Services</a><br />
          <a href="#work">Work</a><br />
          <a href="/blog/">Blog</a><br />
          <a href="/about/">About</a><br />
          <a href="/contact/">Contact</a>
        </p></div>
        <div><p>
          <a href={safeHref(siteSettings.socialGithub) ? siteSettings.socialGithub : SITE_DEFAULTS.socialGithub} target="_blank" rel="noopener noreferrer">GitHub</a> ·{' '}
          <a href="https://www.upwork.com/freelancers/~01c3735023b2f296fa" target="_blank" rel="noopener noreferrer">Upwork</a> ·{' '}
          <a href="https://www.fiverr.com/moavia_seopro" target="_blank" rel="noopener noreferrer">Fiverr</a> ·{' '}
          <a href={safeHref(siteSettings.socialLinkedin) ? siteSettings.socialLinkedin : SITE_DEFAULTS.socialLinkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <br />© {new Date().getFullYear()} Moavia Hassan
          <br /><a href="/privacy-policy/">Privacy Policy</a> · <a href="/terms-and-conditions/">Terms &amp; Conditions</a> · <a href="/admin/">Admin</a>
        </p></div>
      </footer>

      <nav id="dots" aria-label="Page sections"></nav>
      <div id="toast">Email copied</div>
      <div id="chat-widget">
        <div id="chat-panel">
          <header>Moavia AI Assistant<small>Demo — asal website par aap ke business ke jawab dega</small></header>
          <div id="chat-log"><div className="msg bot">Assalam-o-Alaikum! Main Moavia ka AI assistant demo hoon. Website, Android app, AI chatbot ya SEO — kis baray mein poochna hai?</div></div>
          <form id="chat-form"><input id="chat-input" placeholder="Apna sawal likhen…" autoComplete="off" aria-label="Ask the AI assistant demo" /><button type="submit">➤</button></form>
        </div>
        <button id="chat-btn" title="AI Assistant Demo">🤖</button>
      </div>
      <div id="wipe">Moavia Hassan</div>
      <button id="totop" title="Back to top">↑</button>
    </div>
  );
}
