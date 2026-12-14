// Worst-case data for the dev-only data toggle (break-ui). Never used in production builds:
// src/pages/dev/[data].astro renders these routes only under `astro dev`.
// Every value is something a real owner could type into site.ts, not random filler.
import { content, type Content } from './site';

const longQuote =
  'We came to Manish with a half-finished Shopify theme, a Figma file nobody had opened in months and a launch date six weeks away. He asked the right questions on the first call, rebuilt the product pages so they load quickly on the cheap Android phones most of our customers use, and handed over a store our own team can now update without calling a developer.';

const worst: Content = {
  site: {
    ...content.site,
    email: 'bartholomew.fitzgerald@northwind-industries-holdings.example.com',
    phoneDisplay: '+91 98765 43210 (WhatsApp only, 10 am – 7 pm)',
    location: 'Gurugram, Haryana, India',
  },
  stats: [
    { value: 12, suffix: '+', label: 'years in agency teams' },
    { value: 1284, suffix: '+', label: 'websites shipped for clients in India and abroad' },
    { value: 0, label: 'Shopify stores launched' },
  ],
  clients: [
    'Honeywell Building Technologies',
    'Jo',
    'WebsiteRanking.ai',
    'Azentio Software Private Limited',
    'Mufti Jeans',
    'CheckBrand',
    'VelocityX',
    'Ólafur & Co.',
  ],
  projects: [
    {
      name: 'Honeywell Building Technologies — Smart Commercial Buildings Partner Portal',
      kind: 'Corporate website and partner portal',
      summary:
        'Front-end for the partner portal and the public pages that present smart building solutions: product finders, region selectors, gated downloads, a dealer locator and a design system shared by four agency teams in three time zones.',
      stack: ['HTML5', 'SCSS', 'JavaScript (ES2022)', 'jQuery', 'Handlebars', 'Adobe Experience Manager', 'Webpack', 'Storybook', 'Benachrichtigungseinstellungen'],
    },
    {
      name: 'Jo',
      kind: 'App',
      summary: 'A landing page.',
      stack: ['HTML'],
      url: 'https://example.com',
    },
    content.projects[1],
    { ...content.projects[2], stack: [] },
  ],
  services: [
    {
      short: 'Shopify store, theme customisation and conversion-rate fixes',
      shade: 'peacock',
      title: 'Shopify stores, theme customisation and conversion-rate fixes',
      text: 'Theme setup, custom sections, metafields, product pages, collection filters, speed fixes and app integrations. I have taken five stores from an empty theme to launch, including one that moved 2,400 products over from WooCommerce.',
    },
    ...content.services.slice(1, 5),
    { short: 'Speed', shade: 'turmeric', title: 'Speed', text: 'Faster pages.' },
  ],
  steps: [
    {
      title: 'A short call about your goals, audience, budget and launch date',
      text: 'We talk about what you need, who it is for, what you have already (logo, copy, photos, a Figma file, an old site) and when it has to be live, so the quote is right the first time.',
    },
    { title: 'Quote', text: 'In writing.' },
    content.steps[2],
    content.steps[3],
  ],
  experience: [
    {
      years: 'Jan 2026 – now',
      role: 'Senior UI Developer, Platform and Design Systems',
      company: 'Hashtag Orange Digital Marketing Private Limited',
    },
    { years: '2025', role: 'Dev', company: 'BVC' },
    ...content.experience.slice(2),
  ],
  stack: [
    ...content.stack,
    'TypeScript',
    'Astro',
    'Liquid',
    'SCSS',
    'Webpack',
    'Vite',
    'Storybook',
    'Adobe Experience Manager',
  ],
  testimonials: [
    {
      quote: longQuote,
      name: 'Aleksandra Wiśniewska-Kowalczyk',
      role: 'Founder and Chief Executive Officer, Northwind Industries Holdings',
    },
    { quote: 'Fast and clear.', name: 'Jo' },
    {
      quote: 'He rebuilt our product pages in two weeks and the store finally feels quick on a phone.',
      name: 'Đặng Thị Ngọc Hân',
      role: 'Owner, Hân Ceramics',
    },
  ],
};

const empty: Content = {
  ...content,
  clients: [],
  projects: [],
  experience: [],
  stack: [],
  testimonials: [],
};

const one: Content = {
  ...content,
  stats: [content.stats[0]],
  clients: [content.clients[0]],
  projects: [content.projects[0]],
  services: [content.services[0]],
  steps: [content.steps[0]],
  experience: [content.experience[0]],
  stack: [content.stack[0]],
  testimonials: [{ quote: 'Clear, quick and easy to work with.', name: 'Riya Mehta', role: 'Founder, Studio Mehta' }],
};

export const fixtures: Record<string, Content> = { worst, empty, one };
export const fixtureNames = ['demo', ...Object.keys(fixtures)] as const;
