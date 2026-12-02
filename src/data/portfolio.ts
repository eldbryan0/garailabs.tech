export type SectionId = 'about' | 'projects' | 'work' | 'contact';

export interface ProjectMediaAsset {
  id: string;
  label: string;
  src: string;
  poster?: string;
  mediaType?: 'image' | 'video';
  alt: string;
  caption: string;
}

export interface ProjectSpecRow {
  label: string;
  value: string;
}

export interface ProjectFaqItem {
  question: string;
  answer: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  role: string;
  year: string;
  status: 'Live' | 'In Dev';
  statusColor: string;
  dotColor: string;
  domainLabel: string;
  liveUrl?: string;
  platformLabel: string;
  shortLine: string;
  storyParagraphs: string[];
  specs: ProjectSpecRow[];
  faqs: ProjectFaqItem[];
  stackSummary: string;
  heroVisual: ProjectMediaAsset;
  desktopScreens: ProjectMediaAsset[];
  mobileScreens: ProjectMediaAsset[];
}

export const PROFILE = {
  fullName: 'Ewoke Lenny Bryan',
  displayLines: ['EWOKE', 'LENNY BRYAN'] as const,
  handle: 'garailabs.tech',
  roleLine: 'KNUST Finance · Product & AI Builder',
  headlineBio:
    'Finance student at KNUST. I use AI to design and ship web and mobile products for real campus and everyday use.',
  aboutBio:
    "I'm Ewoke Lenny Bryan, founder of Gar AI Labs. I study Finance at KNUST in Ghana and design and ship web and mobile software with AI. Finance trains you to respect real constraints; I carry that into fast, quiet interfaces.",
  location: 'Kumasi & Obuasi, Ghana',
  email: 'garailabs@gmail.com',
  whatsappDisplay: '050 934 3214',
  whatsappHref: 'https://wa.me/233509343214',
  socials: [
    { label: 'GitHub', display: 'GitHub', href: 'https://github.com/dbryan-tech' },
    { label: 'LinkedIn', display: 'LinkedIn', href: 'https://www.linkedin.com/in/ewoke-lenny-bryan' },
    { label: 'X', display: '@el_dbryan', href: 'https://x.com/el_dbryan' },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campus-exchange',
    slug: 'campus-market',
    index: '01',
    title: 'CampusMarket',
    subtitle: 'KNUST Obuasi Student Marketplace',
    role: 'Creator & Developer',
    year: '2026',
    status: 'Live',
    statusColor: '#8b121b',
    dotColor: '#ef4444',
    domainLabel: 'knust.vercel.app',
    liveUrl: 'https://knust.vercel.app',
    platformLabel: 'Web & Android',
    shortLine:
      'Built for student sellers and buyers at KNUST Obuasi—listings, hostel discovery, campus news, and in-person reservations.',
    storyParagraphs: [
      'CampusMarket (CM) is my solution built for the never-ending student body constantly making efforts to sell or trade among themselves. Before CM, there was no dedicated platform serving both sides—the student offering something and the potential student buyers looking for it.',
      'I was tired and felt guilty about the constant impromptu show-ups of fellow student sellers who came around hostels trying to sell items, only for me to be unable to support their businesses because of the bad timing of when they showed up. I took it upon myself to find a solution to that guilt, which led to the creation of CM.',
      'At the start, CM was simply meant to serve both potential student sellers and buyers without the awkwardness and low market reach of door-to-door selling. As development commenced, I decided to expand it with features like hostel discovery, campus news, student organization pages, and in-person reservations. CM was built to solve my guilt, and in return it has grown into a broader benefit for students across the KNUST Obuasi Campus.',
    ],
    specs: [
      { label: 'Audience', value: 'Students & student sellers at KNUST Obuasi Campus' },
      { label: 'Platforms', value: 'Next.js 16 Web App & Expo React Native Android App' },
      { label: 'Core Flows', value: 'Student listings, 24-hour holds, hostel discovery, campus news & SRC pages' },
      { label: 'Handoff Model', value: 'Zero online payments—buyers inspect and trade in person at campus exchange points' },
    ],
    faqs: [
      {
        question: 'Who built CampusMarket for KNUST Obuasi?',
        answer:
          'CampusMarket was designed and built by Ewoke Lenny Bryan (Gar AI Labs) as a dedicated Next.js 16 web app at knust.vercel.app alongside an Expo React Native Android app for KNUST Obuasi Campus students.',
      },
      {
        question: 'How does buying and selling work on CampusMarket?',
        answer:
          'Students browse listings by category or hostel, place a 24-hour reservation, and meet in person at public campus exchange points to inspect and trade—with zero online checkout fees.',
      },
      {
        question: 'What else can students find besides marketplace listings?',
        answer:
          'CampusMarket also includes a KNUST Obuasi hostel directory with viewing requests, a campus newsroom for scholarship and student updates, and official KNUST SRC organization pages.',
      },
    ],
    stackSummary: 'Next.js 16 · Expo · React Native · Supabase · Clerk',
    heroVisual: {
      id: 'cm-welcome',
      label: 'Welcome Onboarding',
      src: '/media/cm-web/welcome.webp',
      alt: 'CampusMarket onboarding welcome screen — One campus, one marketplace',
      caption: 'One-minute onboarding introducing item reservations, hostels, and campus events.',
    },
    desktopScreens: [
      {
        id: 'cm-storefront',
        label: 'Web Storefront',
        src: '/media/cm-web/storefront.webp',
        alt: 'CampusMarket web storefront with Shop by category and Recommended listings',
        caption: 'Live category browser and personalized campus feed at knust.vercel.app.',
      },
      {
        id: 'cm-about-you',
        label: 'Profile Setup',
        src: '/media/cm-web/about-you.webp',
        alt: 'CampusMarket onboarding profile setup screen',
        caption: 'Quick student profile step collecting programme, year of study, and WhatsApp contact.',
      },
      {
        id: 'cm-hostel-pick',
        label: 'Hostel Registry',
        src: '/media/cm-web/hostel-pick.webp',
        alt: 'CampusMarket campus hostel selector during onboarding',
        caption: 'Selecting your hostel surfaces nearby listings from your own hall or hostel first.',
      },
      {
        id: 'cm-rules',
        label: 'Safe Trading Rules',
        src: '/media/cm-web/trading-rules.webp',
        alt: 'CampusMarket safe in-person trading rules onboarding step',
        caption: 'Clear ground rules: no online payments, public exchange points, and traceable reports.',
      },
      {
        id: 'cm-listing',
        label: 'Listing Detail',
        src: '/media/cm-web/listing-detail.webp',
        alt: 'CampusMarket product detail page with Reserve Now and seller trust context',
        caption: 'Dedicated listing page with direct Reserve Now, seller chat, and hostel pickup context.',
      },
      {
        id: 'cm-quickview',
        label: 'Quick View',
        src: '/media/cm-web/quick-view.webp',
        alt: 'CampusMarket laptop listing quick-view modal',
        caption: 'In-feed quick-view dialog so students can inspect items and reserve without losing scroll position.',
      },
      {
        id: 'cm-profile-web',
        label: 'Student Storefront',
        src: '/media/cm-web/seller-profile.webp',
        alt: 'CampusMarket student seller profile page with categorized listings',
        caption: 'Public seller profile grouping active listings, campus articles, and organizations.',
      },
      {
        id: 'cm-src-web',
        label: 'Campus Organizations',
        src: '/media/cm-web/src-org.webp',
        alt: 'KNUST Students Representative Council organization page on CampusMarket',
        caption: 'Official organization pages for KNUST SRC announcements, events, and student notices.',
      },
      {
        id: 'cm-news-web',
        label: 'Campus News',
        src: '/media/cm-web/news-article.webp',
        alt: 'CampusMarket News and Blog editorial article view',
        caption: 'Campus newsroom publishing verified scholarship updates and SRC announcements.',
      },
    ],
    mobileScreens: [
      {
        id: 'cm-m-scroll',
        label: 'Live Feed Scroll',
        mediaType: 'video',
        src: '/media/cm/m00-home-scroll.mp4',
        poster: '/media/cm/m01-home.webp',
        alt: 'CampusMarket Android home feed live scrolling capture',
        caption: 'Live scrolling capture of the Android marketplace feed.',
      },
      {
        id: 'cm-m-recording',
        label: 'App Walkthrough',
        mediaType: 'video',
        src: '/media/tiles/cm-recording.mp4',
        poster: '/media/tiles/cm-welcome.webp',
        alt: 'CampusMarket live Android walkthrough recording',
        caption: 'End-to-end Android flow recording from launch to browsing.',
      },
      {
        id: 'cm-m-mobile1',
        label: 'Navigation Capture',
        mediaType: 'video',
        src: '/media/cm/mobile1.mp4',
        poster: '/media/cm/m12-account.webp',
        alt: 'CampusMarket Android navigation capture',
        caption: 'Switching between campus categories, listings, and profile tabs.',
      },
      {
        id: 'cm-m-splash',
        label: 'App Launch',
        src: '/media/tiles/cm-splash.webp',
        alt: 'CampusMarket burgundy Android splash screen',
        caption: 'Native burgundy launch screen.',
      },
      {
        id: 'cm-m-welcome',
        label: 'Mobile Welcome',
        src: '/media/tiles/cm-welcome.webp',
        alt: 'CampusMarket mobile welcome screen',
        caption: 'Mobile onboarding opener.',
      },
      {
        id: 'cm-m-hostel-pick',
        label: 'Hostel Picker',
        src: '/media/tiles/cm-hostel-pick.webp',
        alt: 'CampusMarket mobile hostel selector',
        caption: 'One-tap hostel registry selector.',
      },
      {
        id: 'cm-m-all-set',
        label: 'Onboarding Complete',
        src: '/media/tiles/cm-all-set.webp',
        alt: 'CampusMarket onboarding complete screen',
        caption: 'Final setup confirmation.',
      },
      {
        id: 'cm-m-home',
        label: 'Android Home',
        src: '/media/cm/m01-home.webp',
        alt: 'CampusMarket Android home feed',
        caption: 'Home feed with hostel pill and category strip.',
      },
      {
        id: 'cm-m-electronics',
        label: 'Electronics Grid',
        src: '/media/tiles/cm-electronics.webp',
        alt: 'CampusMarket Android electronics category grid',
        caption: 'Category browsing with Reserve buttons.',
      },
      {
        id: 'cm-m-sal-hostel',
        label: 'Hostel Discovery',
        src: '/media/tiles/cm-sal-hostel.webp',
        alt: 'Sal Hostel mobile detail page',
        caption: 'Hostel rates, campus distance, and viewing requests.',
      },
      {
        id: 'cm-m-food',
        label: 'Campus Meals',
        src: '/media/tiles/cm-food-detail.webp',
        alt: 'CampusMarket mobile listing detail for campus meals',
        caption: 'Food listing detail with hostel badge and seller verification.',
      },
      {
        id: 'cm-m-src',
        label: 'SRC Notices',
        src: '/media/tiles/cm-src-notice.webp',
        alt: 'CampusMarket mobile SRC notice article',
        caption: 'Campus health and SRC updates on mobile.',
      },
      {
        id: 'cm-m-account',
        label: 'Seller Profile',
        src: '/media/cm/m12-account.webp',
        alt: 'CampusMarket mobile profile and activity dashboard',
        caption: 'Listings count, incoming requests, and hostel viewings.',
      },
    ],
  },
  {
    id: 'ksbsa-exam-portal',
    slug: 'ksbsa',
    index: '02',
    title: 'KSBSA Quiz Portal',
    subtitle: 'KNUST Obuasi Timed Exam Platform',
    role: 'Developer & Maintainer',
    year: '2026',
    status: 'Live',
    statusColor: '#004aad',
    dotColor: '#3b82f6',
    domainLabel: 'ksbsa.vercel.app',
    liveUrl: 'https://ksbsa.vercel.app',
    platformLabel: 'Web App',
    shortLine:
      'Built with the 6th KSBSA administration at KNUST Obuasi so Level 100 and 200 students can practice under real timed exam conditions.',
    storyParagraphs: [
      'In collaboration with the 6th KSBSA administration of the KNUST Obuasi Campus, we designed and built a quiz portal to help Level 100 and Level 200 students take exam-grade quizzes in a timed scenario that accurately reflects real exam conditions.',
      'I serve as the developer and maintainer of the platform—building the timed multiple-choice engine with persistent wall-clock deadlines, organizing Level 100 (Year 1) and Level 200 (Year 2) courses, syncing attempts and results, and keeping the portal reliable as students prepare for their assessments.',
    ],
    specs: [
      { label: 'Collaboration', value: '6th KSBSA Administration, KNUST Obuasi Campus' },
      { label: 'Role', value: 'Developer & Maintainer' },
      { label: 'Audience', value: 'Level 100 & Level 200 KNUST School of Business students' },
      { label: 'Exam Engine', value: 'Persistent wall-clock timers, Year 1 / Year 2 course directory, Supabase sync & score receipts' },
    ],
    faqs: [
      {
        question: 'What is the KSBSA Quiz Portal?',
        answer:
          'The KSBSA Quiz Portal (ksbsa.vercel.app) is a live timed exam practice web app built by Ewoke Lenny Bryan (Gar AI Labs) in collaboration with the 6th KSBSA administration for Level 100 and Level 200 KNUST School of Business students at KNUST Obuasi.',
      },
      {
        question: 'How do timed assessments work on the portal?',
        answer:
          'Quizzes are organized into Year 1 and Year 2 course directories and run on persistent wall-clock deadlines that simulate real exam conditions, with attempts and score receipts synced through Supabase.',
      },
      {
        question: 'Does the KSBSA Quiz Portal have an admin dashboard?',
        answer:
          'Yes — administrators can track student submissions, average and highest scores, integrity flags, individual attempt resets, and one-click CSV exports from the KSBSA admin console.',
      },
    ],
    stackSummary: 'React 19 · Vite · Tailwind 4 · Supabase',
    heroVisual: {
      id: 'ksbsa-closing',
      label: 'Split Closing Stage',
      src: '/media/ksbsa-live-closing.webp',
      alt: 'KSBSA Quiz Portal 50/50 white-to-cobalt split web footer',
      caption: '50/50 white-to-cobalt split footer with direct student support links at ksbsa.vercel.app.',
    },
    desktopScreens: [
      {
        id: 'ksbsa-admin',
        label: 'KSBSA Admin Dashboard',
        src: '/media/ksbsa-admin.webp',
        alt: 'KSBSA Admin dashboard showing student submissions, average and highest scores, flags, CSV export, and attempt resets',
        caption: 'Admin console for monitoring submissions, scores, integrity flags, attempt resets, and CSV exports.',
      },
      {
        id: 'ksbsa-hero',
        label: 'Portal Hero',
        src: '/media/ksbsa-live-hero.webp',
        alt: 'KSBSA Quiz Portal live hero screen at ksbsa.vercel.app',
        caption: 'Live homepage commissioned for the Office of the 6th KSBSA Vice President.',
      },
      {
        id: 'ksbsa-quizzes',
        label: 'Year 1 & Year 2 Directory',
        src: '/media/ksbsa-live-quizzes.webp',
        alt: 'KSBSA Quizzes directory with Year 1 and Year 2 segmented tabs',
        caption: 'Segmented Year 1 and Year 2 course switcher with question counts and timed durations.',
      },
    ],
    mobileScreens: [
      {
        id: 'ksbsa-m-hero',
        label: 'Mobile Hero',
        src: '/media/m/ksb1.webp',
        alt: 'KSBSA Quiz Portal live iOS Safari hero screen',
        caption: 'Mobile hero layout at ksbsa.vercel.app.',
      },
      {
        id: 'ksbsa-m-quizzes',
        label: 'Mobile Quizzes',
        src: '/media/m/ksb3.webp',
        alt: 'KSBSA mobile quizzes list with Year 1 and Year 2 tabs',
        caption: 'Course directory showing submitted, expired, and open quiz states.',
      },
      {
        id: 'ksbsa-m-exam',
        label: 'Timed Exam View',
        src: '/media/m/ksb4.webp',
        alt: 'KSBSA mobile timed exam question interface with live countdown',
        caption: 'Active exam question view with persistent countdown timer and navigation.',
      },
      {
        id: 'ksbsa-m-closing',
        label: 'Mobile Closing',
        src: '/media/m/ksb2.webp',
        alt: 'KSBSA mobile split cobalt closing section',
        caption: 'Mobile cobalt split footer with WhatsApp and Gmail support.',
      },
    ],
  },
  {
    id: 'kova',
    slug: 'kova',
    index: '03',
    title: 'kova',
    subtitle: 'Cross-Platform Sticker Bridge Prototype',
    role: 'Creator & Mobile Developer',
    year: 'In Dev',
    status: 'In Dev',
    statusColor: '#d97706',
    dotColor: '#f59e0b',
    domainLabel: 'Android & iOS',
    platformLabel: 'Native Mobile',
    shortLine:
      'A fun prototype built to import and transfer saved stickers between platforms—starting with TikTok to WhatsApp.',
    storyParagraphs: [
      'kova is currently a fun prototype of an app built to help people import and transfer their saved stickers from one platform to another.',
      'The birth of this project came out of the constant grumblings of friends who kept wishing for a simple way to import their TikTok stickers over to WhatsApp. To make it actually work smoothly on phones without cloud costs or gallery clutter, I am building native Android and iOS modules for on-device subject cutouts, animated WebP packing, and portable sticker packs.',
    ],
    specs: [
      { label: 'Stage', value: 'Active Prototype (Android & iOS)' },
      { label: 'Origin', value: 'Built for friends wanting a clean way to move TikTok stickers to WhatsApp' },
      { label: 'Native Modules', value: 'Custom Kotlin (Android) & Swift (iOS) Expo modules for WhatsApp sync' },
      { label: 'Processing', value: 'Offline ML Kit & Apple Vision cutouts + 512×512 WebP packing with zero gallery leaks' },
    ],
    faqs: [
      {
        question: 'What is kova and what problem does it solve?',
        answer:
          'kova is a cross-platform mobile app prototype created by Ewoke Lenny Bryan (Gar AI Labs) to import and transfer saved stickers between platforms—starting with moving TikTok stickers directly into WhatsApp.',
      },
      {
        question: 'How does kova process stickers without cloud costs or gallery clutter?',
        answer:
          'kova uses custom Kotlin (Android) and Swift (iOS) native Expo modules paired with offline Google ML Kit and Apple Vision subject cutouts to pack clean 512×512 static and animated WebP sticker packs directly on-device.',
      },
      {
        question: 'Which platforms is kova being built for?',
        answer:
          'kova is currently an active prototype in development for both Android and iOS using Expo React Native with native WhatsApp sticker-pack integration.',
      },
    ],
    stackSummary: 'Expo · React Native · Kotlin · Swift · ML Kit',
    heroVisual: {
      id: 'kova-board',
      label: 'Brand System Board',
      src: '/media/kova-brand-board.webp',
      alt: 'kova visual brand board showing mascot identity, yellow palette, and mockups',
      caption: 'Full visual identity board—Kova Yellow (#FFC107), typography, mascot expressions, and app previews.',
    },
    desktopScreens: [
      {
        id: 'kova-palette',
        label: 'Color Specification',
        src: '/media/kova-palette.webp',
        alt: 'kova brand color palette specification',
        caption: 'Clean pure-white app surfaces keeping yellow and orange reserved for key actions.',
      },
    ],
    mobileScreens: [
      {
        id: 'kova-m-splash',
        label: 'Launch Screen',
        src: '/media/m/kova2.webp',
        alt: 'kova mobile yellow splash screen with 3D mascot tile',
        caption: 'Native Kova Yellow launch screen.',
      },
      {
        id: 'kova-m-home',
        label: 'Sticker Pack Feed',
        src: '/media/m/kova1.webp',
        alt: 'kova mobile home feed showing WhatsApp sticker packs and floating navigation bar',
        caption: 'Live pack library showing static and animated packs ready to add to WhatsApp.',
      },
    ],
  },
];

export const KOVA_MASCOTS = [
  { src: '/media/kova-mascot-thumbsup.webp', label: 'Welcome' },
  { src: '/media/kova-mascot-cool.webp', label: 'Ready' },
  { src: '/media/kova-mascot-wink.webp', label: 'Bridge' },
  { src: '/media/kova-mascot-wow.webp', label: 'Cutout' },
] as const;

export const CAPABILITIES = [
  {
    index: '01',
    title: 'Interface Design',
    detail: 'Type hierarchy, mobile ergonomics, brand systems, interactive prototypes.',
    meta: 'Web & Mobile',
  },
  {
    index: '02',
    title: 'Full-Stack Web',
    detail: 'React, Vite, and Next.js interfaces backed by Supabase and Clerk.',
    meta: 'TypeScript',
  },
  {
    index: '03',
    title: 'Native Mobile',
    detail: 'Expo React Native apps paired with custom Kotlin and Swift modules.',
    meta: 'Android & iOS',
  },
  {
    index: '04',
    title: 'AI-Assisted Shipping',
    detail: 'Turning product sketches and hard constraints into live releases fast.',
    meta: 'Concept → Live',
  },
] as const;

export const FAQS = [
  {
    question: 'Who is Ewoke Lenny Bryan and what is Gar AI Labs?',
    answer:
      'Ewoke Lenny Bryan is a KNUST Finance student, product designer, and AI web/mobile builder in Ghana. Gar AI Labs (www.garailabs.tech) is his studio and portfolio for shipped software including CampusMarket, KSBSA Quiz Portal, and kova.',
  },
  {
    question: 'You study Finance, not Computer Science?',
    answer:
      'Yes — Finance at KNUST. Finance trains you to care about incentives and constraints; AI tools let me translate clear product taste into working web and mobile software.',
  },
  {
    question: 'Which projects are live right now?',
    answer:
      'CampusMarket is live at knust.vercel.app (with an Android app alongside it) and KSBSA Quiz Portal is live at ksbsa.vercel.app. kova is currently a fun prototype in active development.',
  },
  {
    question: 'Open to collaborations or design work?',
    answer:
      'Yes — landing pages, student or consumer web apps, and early product prototypes. Reach me directly by email or WhatsApp below.',
  },
] as const;
