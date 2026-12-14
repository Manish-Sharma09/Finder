// Everything the site says about Manish lives here: contact details, stats, projects, services,
// process, experience and tools. Section headings that count things ("Six client projects…")
// update themselves. Facts come from Manish's resume; the four process steps describe how he
// plans to work, so change them if they stop matching.

import type { ShadeName } from '../lib/shades';

export interface Site {
  /** Brand used only in the footer and metadata. The page leads with `owner`. */
  name: string;
  domain: string;
  owner: string;
  role: string;
  location: string;
  timezone: string;
  title: string;
  description: string;
  email: string;
  /** WhatsApp number with country code, digits only. */
  whatsapp: string;
  phoneDisplay: string;
  linkedin: string;
}

export interface Stat {
  value: number;
  suffix?: string;
  /** Reads after the number, lower case unless it starts with a name: "websites shipped". */
  label: string;
}

export interface ProjectImage {
  /** A file in `public/`, e.g. `/work/mufti-jeans.webp` (880×550). Shown in a window on the project's chip. */
  src: string;
  alt: string;
}

export interface Project {
  name: string;
  kind: string;
  summary: string;
  stack: string[];
  /** Public URL of the live site, when the client allows sharing it. */
  url?: string;
  /** Real screenshot. Leave out until there is one; the chip shows the project's shade instead. */
  image?: ProjectImage;
  /** Paint shade for the project's chip and fan strip. Defaults to the next shade in order. */
  shade?: ShadeName;
}

export interface Service {
  /** Short name used on the selectable chips: "I need a Shopify store". */
  short: string;
  title: string;
  text: string;
  shade: ShadeName;
}

export interface Step {
  title: string;
  text: string;
}

export interface Job {
  years: string;
  role: string;
  company: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
}

export interface Content {
  site: Site;
  stats: Stat[];
  clients: string[];
  projects: Project[];
  services: Service[];
  steps: Step[];
  experience: Job[];
  stack: string[];
  testimonials: Testimonial[];
}

export const site: Site = {
  name: 'Font Finder AI',
  domain: 'fontfinderai.com',
  owner: 'Manish',
  role: 'Frontend developer',
  location: 'Faridabad, India',
  timezone: 'IST, UTC+5:30',
  title: 'Manish | Freelance frontend developer for Shopify stores, websites and React apps',
  description:
    'Manish is a freelance frontend developer in Faridabad, India. Send a Figma file or a rough idea and get a Shopify store, website or React app built exactly, fast on every phone. 4+ years, 60+ websites shipped.',
  email: 'manishsharma6501@gmail.com',
  whatsapp: '918595684896',
  phoneDisplay: '+91 85956 84896',
  linkedin: 'https://www.linkedin.com/in/manish-sharma-10a13b23a/',
};

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
];

export const content: Content = {
  site,

  stats: [
    { value: 4, suffix: '+', label: 'years in agency teams' },
    { value: 60, suffix: '+', label: 'websites shipped' },
    { value: 5, label: 'Shopify stores launched' },
  ],

  clients: ['Mufti Jeans', 'Honeywell', 'Azentio', 'VelocityX', 'WebsiteRanking.ai', 'CheckBrand'],

  projects: [
    {
      name: 'Mufti Jeans',
      kind: 'E-commerce UI',
      summary:
        'Product listings, filters and product pages for a leading Indian fashion brand, kept quick on a phone.',
      stack: ['HTML', 'CSS', 'JavaScript', 'jQuery'],
      image: {
        src: '/work/mufti-jeans.webp',
        alt: 'Mufti Jeans home page: a model in white linen in a spotlight, beside a flat 50% sitewide sale banner',
      },
      shade: 'indigo',
    },
    {
      name: 'VelocityX and DTCX',
      kind: 'Affiliate platform',
      summary:
        'Lead frontend developer on an affiliate marketing platform and its D2C sub-platform: mobile-first screens that behave the same in every browser.',
      stack: ['React', 'Tailwind CSS', 'Bootstrap'],
      shade: 'rani',
    },
    {
      name: 'WebsiteRanking.ai',
      kind: 'SaaS dashboard',
      summary: 'Dashboards and interfaces for a website optimisation tool, built in React.',
      stack: ['React', 'Material-UI', 'Webpack'],
      image: {
        src: '/work/websiteranking-ai.webp',
        alt: 'WebsiteRanking.ai dashboard with an SEO score, an organic traffic chart, Core Web Vitals and top keywords',
      },
      shade: 'turmeric',
    },
    {
      name: 'CheckBrand',
      kind: 'Branding tool',
      summary: 'The interface for an online branding and analytics tool.',
      stack: ['React', 'Material-UI'],
      shade: 'peacock',
    },
    {
      name: 'Azentio Platform',
      kind: 'B2B web app',
      summary: 'UI components for a B2B platform built around teamwork.',
      stack: ['Next.js', 'Material-UI', 'Bootstrap'],
      image: {
        src: '/work/azentio.webp',
        alt: "Azentio home page: a woman reading a tablet in front of the brand's large green lettering",
      },
      shade: 'vermilion',
    },
    {
      name: 'Honeywell Building Technologies',
      kind: 'Corporate website',
      summary: "UI features for the pages that present Honeywell's building solutions.",
      stack: ['HTML', 'CSS', 'JavaScript', 'jQuery'],
      image: {
        src: '/work/honeywell-buildings.webp',
        alt: 'Honeywell Building Technologies page header: a glass office building against a cloudy sky',
      },
      shade: 'slate',
    },
  ],

  services: [
    {
      short: 'Shopify store',
      title: 'Shopify stores',
      text: 'Theme setup, custom sections, product pages and speed fixes. I have taken five stores from an empty theme to launch.',
      shade: 'peacock',
    },
    {
      short: 'Landing page',
      title: 'Landing pages and business sites',
      text: 'Marketing pages that load fast, read well on a phone and stay easy to update after launch.',
      shade: 'rani',
    },
    {
      short: 'React or Next.js app',
      title: 'React and Next.js frontends',
      text: 'Dashboards, web apps and component libraries, in clean code the next developer can pick up.',
      shade: 'indigo',
    },
    {
      short: 'Figma to code',
      title: 'Figma to code',
      text: 'Your design built to the pixel, working on every screen size and browser.',
      shade: 'vermilion',
    },
    {
      short: 'WordPress theme',
      title: 'WordPress themes',
      text: 'Custom themes built from your design, or changes and fixes to a site you already run.',
      shade: 'slate',
    },
    {
      short: 'Animation and speed',
      title: 'Animation and speed',
      text: 'Motion that explains instead of decorating, on pages that still load quickly.',
      shade: 'turmeric',
    },
  ],

  steps: [
    {
      title: 'A short call',
      text: 'We talk about what you need, who it is for and when it has to be live.',
    },
    {
      title: 'Scope and quote',
      text: 'You get the pages, features, price and timeline in writing before any work starts.',
    },
    {
      title: 'Build in the open',
      text: 'You follow progress on a live preview link and send feedback as the pages come together.',
    },
    {
      title: 'Launch and handover',
      text: 'I test on real phones and browsers, put the site live and show you how to update it.',
    },
  ],

  experience: [
    { years: '2026 – now', role: 'UI Developer', company: 'vCommission Media' },
    { years: '2025 – 2026', role: 'UI Developer', company: 'BVC eServices' },
    { years: '2024 – 2025', role: 'HTML Developer', company: 'Hashtag Orange' },
    { years: '2023 – 2024', role: 'Frontend Developer', company: 'ADG Online Solution' },
    { years: '2022 – 2023', role: 'Frontend Developer', company: 'Web2Rise Solutions' },
  ],

  stack: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Bootstrap',
    'jQuery',
    'Material-UI',
    'GSAP',
    'Shopify',
    'WordPress',
    'Figma',
    'Git',
  ],

  // Real client feedback only. The section stays hidden while this list is empty.
  // Example: { quote: 'What the client said.', name: 'Client name', role: 'Founder, Brand' }
  testimonials: [],
};
