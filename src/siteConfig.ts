export interface PublicSiteSettings {
  heroBadge: string;
  heroTitle: string;
  heroDescription: string;
  announcementEnabled: boolean;
  announcementText: string;
  ctaLabel: string;
  ctaHref: string;
  contactEmail: string;
  whatsapp: string;
  seoTitle: string;
  seoDescription: string;
  socialGithub: string;
  socialLinkedin: string;
  socialFiverr: string;
  socialUpwork: string;
  // Legacy Firestore compatibility: deployed security rules currently require these
  // persisted arrays. They are not rendered, edited or exposed as public tools.
  toolTitles: string[];
  toolDescriptions: string[];
  toolVisible: boolean[];
  updatedAt: string;
}

export const SITE_DEFAULTS: PublicSiteSettings = {
  heroBadge: 'WEB · ANDROID · AI AUTOMATION · SEO — WORLDWIDE',
  heroTitle: 'Websites, apps & AI that bring customers.',
  heroDescription: 'I am Moavia Hassan, a web developer, Android developer, AI automation builder and SEO expert working worldwide. I build the product and the visibility together — so your website, app and chatbot are found on Google, in AI answers, and by real customers.',
  announcementEnabled: false,
  announcementText: '',
  ctaLabel: 'See Selected Work',
  ctaHref: '/projects/',
  contactEmail: 'hello@moaviaseo.com',
  whatsapp: '',
  seoTitle: 'Moavia Hassan — Web Developer, Android Developer, AI Automation & SEO Expert',
  seoDescription: 'Moavia Hassan builds websites, Android apps and AI automation, and ranks them with SEO, AEO and GEO. Working with clients worldwide; reply within 24 hours.',
  socialGithub: 'https://github.com/mmoavia7861',
  socialLinkedin: 'https://www.linkedin.com/in/moavia-hassan-seo/',
  socialFiverr: 'https://www.fiverr.com/moavia_seopro',
  socialUpwork: 'https://www.upwork.com/freelancers/~01c3735023b2f296fa',
  toolTitles: [
    'Meta Title & Description Checker',
    'JSON-LD Schema Generator',
    'Robots.txt & XML Sitemap Generator',
  ],
  toolDescriptions: [
    'Check metadata and preview an illustrative search snippet.',
    'Create FAQPage, Organization and Article structured data.',
    'Create robots.txt and sitemap.xml from real URLs.',
  ],
  toolVisible: [true, true, true],
  updatedAt: '',
};

// Allow only local links or HTTPS external destinations, never javascript/data URLs.
export const safeHref = (href: string): boolean =>
  /^\/(?!\/)[a-z0-9\/#._?=&%-]*$/i.test(href) || /^https:\/\/[a-z0-9.-]+(?::443)?(?:[/?#][^\s]*)?$/i.test(href);

export function mergeSiteSettings(incoming: Partial<PublicSiteSettings> | null | undefined): PublicSiteSettings {
  if (!incoming) return SITE_DEFAULTS;
  const settings = { ...SITE_DEFAULTS };
  const strFields: (keyof PublicSiteSettings)[] = [
    'heroBadge','heroTitle','heroDescription','announcementText','ctaLabel','ctaHref',
    'contactEmail','whatsapp','seoTitle','seoDescription','socialGithub',
    'socialLinkedin','socialFiverr','socialUpwork',
  ];
  for (const key of strFields) {
    const v = incoming[key];
    if (typeof v === 'string') (settings as unknown as Record<string, unknown>)[key] = v;
  }
  settings.announcementEnabled = incoming.announcementEnabled === true;
  settings.toolTitles = Array.isArray(incoming.toolTitles) && incoming.toolTitles.length === 3
    ? incoming.toolTitles.map((v,i)=>typeof v === 'string' ? v : SITE_DEFAULTS.toolTitles[i])
    : SITE_DEFAULTS.toolTitles;
  settings.toolDescriptions = Array.isArray(incoming.toolDescriptions) && incoming.toolDescriptions.length === 3
    ? incoming.toolDescriptions.map((v,i)=>typeof v === 'string' ? v : SITE_DEFAULTS.toolDescriptions[i])
    : SITE_DEFAULTS.toolDescriptions;
  settings.toolVisible = Array.isArray(incoming.toolVisible) && incoming.toolVisible.length === 3
    ? incoming.toolVisible.map(v=>v===true)
    : SITE_DEFAULTS.toolVisible;
  // Retire legacy tool destinations and tool-oriented homepage metadata already
  // stored in Firestore. The published site never links to removed /tools/ URLs.
  if (/^\/tools(?:\/|$)/i.test(settings.ctaHref)) {
    settings.ctaHref = SITE_DEFAULTS.ctaHref;
    settings.ctaLabel = SITE_DEFAULTS.ctaLabel;
  }
  if (/(?:free|three|online|seo)\s+(?:seo\s+)?tools|\/tools\//i.test(settings.seoDescription)) {
    settings.seoDescription = SITE_DEFAULTS.seoDescription;
  }
  settings.updatedAt=typeof incoming.updatedAt==='string'?incoming.updatedAt:'';
  // Phone/WhatsApp number retired from the public site (2026-12-16):
  // never let stored CMS settings reintroduce it.
  settings.whatsapp='';
  if(/wa\.me|tel:/i.test(settings.ctaHref)){settings.ctaHref=SITE_DEFAULTS.ctaHref;settings.ctaLabel=SITE_DEFAULTS.ctaLabel;}
  // Remake rule (2026-12-16): no city/country names and no prices on the
  // public website, even if older CMS copy still contains them.
  const cleanPublic=(value:string)=>value
    .replace(/https?:\/\/(?:www\.)?wa\.me\/\S+/gi,'/contact/')
    .replace(/\+?92[\s-]?323[\s-]?4313869/g,'')
    .replace(/\bIslamabad\b/gi,'').replace(/\bPakistan\b/gi,'')
    .replace(/\$\s?\d[\d,]*(?:\.\d+)?(?:\s*[-–]\s*\$?\s?\d[\d,]*)?\+?/g,'')
    .replace(/\s{2,}/g,' ').replace(/\s+([,.;:])/g,'$1').trim();
  for (const key of strFields) {
    const v=settings[key];
    if (typeof v==='string') (settings as unknown as Record<string,unknown>)[key]=cleanPublic(v);
  }
  if(!settings.heroTitle)settings.heroTitle=SITE_DEFAULTS.heroTitle;
  if(!settings.heroDescription)settings.heroDescription=SITE_DEFAULTS.heroDescription;
  if(!settings.seoTitle)settings.seoTitle=SITE_DEFAULTS.seoTitle;
  if(!settings.seoDescription)settings.seoDescription=SITE_DEFAULTS.seoDescription;
  return settings;
}
