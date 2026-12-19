export interface Category {
  name: string;
  slug: string;
  description: string;
  toolExamples: string;
  articleCount: number;
}

export interface ArticleMeta {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  author: string;
  publishedDate: string;
  updatedDate: string;
  updatedDateFormatted: string;
  readTime: string;
  featured: boolean;
}

export const categories: Category[] = [
  {
    name: 'Project Management',
    slug: 'project-management',
    description: 'Task boards, client delivery trackers, and team workflows built for small teams without enterprise bloat.',
    toolExamples: 'Linear, Asana, ClickUp, Basecamp',
    articleCount: 1,
  },
  {
    name: 'Note-Taking & Docs',
    slug: 'note-taking-docs',
    description: 'Connected workspaces, internal wikis, and SOP builders to organize company knowledge and creator research.',
    toolExamples: 'Notion, Craft, Obsidian, Coda',
    articleCount: 1,
  },
  {
    name: 'Time Tracking & Billing',
    slug: 'time-tracking-billing',
    description: 'Effortless timers, retainer tracking, and automated invoicing for agencies, consultants, and freelancers.',
    toolExamples: 'Toggl Track, Harvest, Clockify',
    articleCount: 1,
  },
  {
    name: 'CRM & Client Portals',
    slug: 'crm-client-portals',
    description: 'Lightweight sales pipelines and client onboarding portals that keep leads from slipping through the cracks.',
    toolExamples: 'Folk, Pipedrive, HoneyBook, Attio',
    articleCount: 0,
  },
  {
    name: 'Automation & AI Workflows',
    slug: 'automation-ai',
    description: 'No-code integrations, meeting assistants, and reliable AI tools that actually save weekly admin hours.',
    toolExamples: 'Make, Zapier, Fathom, Relay.app',
    articleCount: 0,
  },
  {
    name: 'Email Marketing',
    slug: 'email-marketing',
    description: 'Newsletter platforms, automated drip sequences, and subscriber segmentation built for creators and small businesses.',
    toolExamples: 'Kit (ConvertKit), Beehiiv, MailerLite, ActiveCampaign',
    articleCount: 2,
  },
  {
    name: 'Online Courses',
    slug: 'online-courses',
    description: 'Course hosting platforms, cohort learning spaces, and membership communities to package and teach your expertise.',
    toolExamples: 'Teachable, Thinkific, Kajabi, Podia',
    articleCount: 1,
  },
  {
    name: 'Digital Products',
    slug: 'digital-products',
    description: 'Frictionless checkouts, digital download storefronts, and licensing tools for selling templates, guides, and software.',
    toolExamples: 'Gumroad, Lemon Squeezy, Stan Store, Payhip',
    articleCount: 3,
  },
];

export const articles: ArticleMeta[] = [
  {
    slug: 'payhip-review',
    title: 'Sell Digital Products for Free: What Payhip Actually Takes From a $25 Sale (Payhip Review 2026)',
    excerpt: 'Payhip is the store we would hand a beginner who wants to sell a first ebook, template pack or download this week. Here is what Payhip actually takes from a $25 sale, how its tax handling works, and the catches to know before you open a shop.',
    category: 'Digital Products',
    categorySlug: 'digital-products',
    author: 'Productivity Software Reviews Editorial Team',
    publishedDate: '2026-12-19',
    updatedDate: '2026-12-19',
    updatedDateFormatted: 'Dec 19, 2026',
    readTime: '8 min read',
    featured: true,
  },
  {
    slug: 'payhip-vs-kofi-vs-fourthwall-vs-sellfy',
    title: 'Selling Digital Products Beyond Gumroad (2026): Payhip vs Ko-fi vs Fourthwall vs Sellfy, Honestly Compared',
    excerpt: 'Beyond the famous four there is a second shelf of digital product platforms — less written about, and at beginner volumes cheaper than every tool in the big comparison.',
    category: 'Digital Products',
    categorySlug: 'digital-products',
    author: 'Productivity Software Reviews Editorial Team',
    publishedDate: '2026-12-10',
    updatedDate: '2026-12-10',
    updatedDateFormatted: 'Dec 10, 2026',
    readTime: '12 min read',
    featured: true,
  },
  {
    slug: 'best-time-tracking-invoicing-tools-freelancers',
    title: 'Best Time Tracking & Invoicing Tools for Freelancers (2026): Bonsai vs Harvest vs Toggl vs eBillity, Honestly Compared',
    excerpt: 'There is no single best billing tool for a freelancer — there are four different answers to the same job: track the hour, send the invoice, actually get paid.',
    category: 'Time Tracking & Billing',
    categorySlug: 'time-tracking-billing',
    author: 'Productivity Software Reviews Editorial Team',
    publishedDate: '2026-12-05',
    updatedDate: '2026-12-05',
    updatedDateFormatted: 'Dec 5, 2026',
    readTime: '12 min read',
    featured: true,
  },
  {
    slug: 'best-online-course-platforms-for-beginners',
    title: 'Best Online Course Platforms for Beginners (2026): Teachable vs Podia vs Kajabi vs Thinkific, Honestly Compared',
    excerpt: 'There is no single best course platform for a beginner — there are four different answers to the same launch, at four very different prices.',
    category: 'Online Courses',
    categorySlug: 'online-courses',
    author: 'Productivity Software Reviews Editorial Team',
    publishedDate: '2026-11-28',
    updatedDate: '2026-11-28',
    updatedDateFormatted: 'Nov 28, 2026',
    readTime: '12 min read',
    featured: true,
  },
  {
    slug: 'best-platforms-to-sell-digital-products',
    title: 'Best Platforms to Sell Digital Products (2026): Gumroad vs Podia vs Lemon Squeezy vs Stan Store, Honestly Compared',
    excerpt: 'There is no single best platform for a first digital product — there are four different answers to four different fears, and one of the four can no longer be chosen at all.',
    category: 'Digital Products',
    categorySlug: 'digital-products',
    author: 'Productivity Software Reviews Editorial Team',
    publishedDate: '2026-11-21',
    updatedDate: '2026-11-21',
    updatedDateFormatted: 'Nov 21, 2026',
    readTime: '11 min read',
    featured: true,
  },
  {
    slug: 'best-email-marketing-for-beginners',
    title: 'Best Email Marketing for Beginners (2026): Kit vs Beehiiv vs MailerLite vs ActiveCampaign, Honestly Compared',
    excerpt: 'There is no single "best" beginner email tool — there are four tools built for four different first jobs. Here is how Kit, Beehiiv, MailerLite, and ActiveCampaign compare on free caps, automation paywalls, and real annual costs.',
    category: 'Email Marketing',
    categorySlug: 'email-marketing',
    author: 'Productivity Software Reviews Editorial Team',
    publishedDate: '2026-11-15',
    updatedDate: '2026-11-15',
    updatedDateFormatted: 'Nov 15, 2026',
    readTime: '10 min read',
    featured: true,
  },
  {
    slug: 'systeme-io-review',
    title: 'Systeme.io Review (2026): The Free All-in-One That Replaces Your Tool Stack',
    excerpt: 'Email, funnels, online courses, digital product checkout, a blog, and an affiliate program in one dashboard. Here is our breakdown of Systeme.io’s permanent free plan, pricing limits, and real user feedback.',
    category: 'Email Marketing',
    categorySlug: 'email-marketing',
    author: 'Productivity Software Reviews Editorial Team',
    publishedDate: '2026-11-08',
    updatedDate: '2026-11-08',
    updatedDateFormatted: 'Nov 8, 2026',
    readTime: '6 min read',
    featured: true,
  },
  {
    slug: 'notion-vs-clickup-vs-asana-small-business',
    title: 'Notion vs. ClickUp vs. Asana (2026): Which Workspace Actually Fits a Small Business?',
    excerpt: 'Based on hands-on time with free plans and trials, official documentation and pricing analysis, and aggregated user feedback, here is our breakdown of how Notion, ClickUp, and Asana compare for teams under 25 people.',
    category: 'Project Management',
    categorySlug: 'project-management',
    author: 'Productivity Software Reviews Editorial Team',
    publishedDate: '2026-10-15',
    updatedDate: '2026-11-04',
    updatedDateFormatted: 'Nov 4, 2026',
    readTime: '9 min read',
    featured: true,
  },
];
