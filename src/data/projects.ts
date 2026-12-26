// ─────────────────────────────────────────────────────────────
// PROJECTS: each item becomes a card in "Work" and its own page at /work/<slug>/
//
// To add a project:
//   1. Put its images in public/images/work/ (WebP or JPG, about 1200px wide).
//   2. Copy one { ... } block below, paste it where you want it in the list, and edit it.
//   3. "gallery" lists image paths; "cover" decides how the card thumbnail looks:
//        { type: 'image', src }                 → one image
//        { type: 'browser', src, mobile, url }  → a website screenshot in a browser frame
//        { type: 'tees', designs: [a, b] }      → T-shirt mockups
//        { type: 'banners', images: [a, b, c] } → stacked ad banners
//        { type: 'collage', images: [...] }     → a row of images
//        { type: 'video', poster }              → a video still with a play badge
//   Videos: put .mp4 files in public/videos/ and list them in "videos" (see 'video-edits').
//   4. "cats" sets the category. The FIRST one decides which group the card appears in:
//        'multimedia' (Multimedia & Design), 'uiux' (UI/UX Design), 'web' (Web Development).
//   5. "kind" is the short type label on the card (e.g. 'Brand identity'), and "blurb" is the
//      one-line overview that appears when visitors hover over the card.
// ─────────────────────────────────────────────────────────────

export type Cover =
  | { type: 'image'; src: string; bg?: string; position?: string }
  | { type: 'browser'; src: string; mobile?: string; url: string; bg?: string; position?: string }
  | { type: 'tees'; designs: string[] }
  | { type: 'banners'; images: string[] }
  | { type: 'collage'; images: string[] }
  | { type: 'video'; poster: string };

export type Video = { src: string; poster: string; title: string; caption?: string; ratio: string };

export type Project = {
  slug: string;
  title: string;
  short: string;
  cats: ('multimedia' | 'uiux' | 'web')[];
  tags: string[];
  year: string;
  kind: string; // short type label shown on the card, e.g. 'Brand identity'
  blurb: string; // one-line overview shown when hovering over the card
  pieces?: string; // optional count label, e.g. '8 screens' (default: number of gallery images)
  label?: string; // small tag on the card, e.g. 'Mockup'
  client: string;
  role: string;
  tools: string;
  summary: string;
  did: string[];
  links?: { text: string; url: string }[];
  note?: string;
  cover: Cover;
  gallery: string[];
  videos?: Video[]; // optional videos shown on the project page
};

const w = (n: string) => `/images/work/${n}.webp`;
const mep = (n: number) => `/images/mep/mep-${String(n).padStart(2, '0')}.webp`;

export const projects: Project[] = [
  {
    slug: 'i-connect-nexus-website',
    title: 'i-Connect NEXUS Website',
    short: 'i-Connect NEXUS Website',
    kind: 'Website',
    pieces: '5 pages shown',
    blurb: 'The official org website, designed and coded: announcements, projects, transparency reports, and an officer login.',
    cats: ['web', 'uiux'],
    tags: ['Web Development', 'UI/UX'],
    year: '2026',
    client: 'i-Connect (i-CSS), URS Binangonan',
    role: 'UI design & front-end development',
    tools: 'Design and code',
    summary:
      'The official website of the i-Connect (i-CSS). It gives members one home for announcements, projects and activities, financial transparency, accomplishment reports, and the officer directory.',
    did: [
      'Designed the full interface in the NEXUS visual identity',
      'Developed and launched the site, live on Netlify',
      'Built pages for announcements, projects, transparency reports, officers, and contact',
      'Included an editor login so officers can publish updates themselves',
    ],
    links: [{ text: 'Visit live site', url: 'https://i-connect-nexus.netlify.app' }],
    cover: { type: 'browser', src: w('ic-home'), mobile: w('ic-mobile'), url: 'i-connect-nexus.netlify.app' },
    gallery: ['ic-home', 'ic-projects', 'ic-officers', 'ic-transparency', 'ic-mobile'].map(w),
  },
  {
    slug: 'smilecare',
    title: 'SMILECare Health Information System',
    short: 'SMILECare Health App',
    kind: 'Web app (PWA)',
    pieces: '6 screens shown',
    blurb: 'An installable health app prototype for the Rolling Botika service of Taytay, Rizal. TCRIS 2026 official finalist.',
    cats: ['web', 'uiux'],
    tags: ['Web App', 'PWA', 'UI/UX'],
    year: '2026',
    client: 'Prototype for the Rolling Botika services of Taytay, Rizal',
    role: 'Team project (IPv6, five members)',
    tools: 'React, TypeScript, Node.js, MySQL',
    summary:
      'SMILECare is a working prototype for the Rolling Botika mobile health service of Taytay, Rizal. Residents can book appointments, follow their E-Pila queue number, and show a QR health ID. Health staff can manage medicine inventory, dispensing, and reports. Our team, IPv6, was named an official finalist at TCRIS 2026.',
    did: [
      'Worked as part of IPv6, a team of five',
      'Edited the SMILECare product video',
      'As a team: resident app for booking, E-Pila queue tracking, and QR health ID',
      'As a team: staff dashboard for inventory, dispensing, and analytics',
    ],
    links: [{ text: 'Visit live app', url: 'https://smilecare-ig0o.onrender.com/#home' }],
    note: 'Prototype shown with sample data. The live app may take up to a minute to wake up on the first visit.',
    cover: { type: 'browser', src: w('smilecare-home'), mobile: w('smilecare-mobile'), url: 'smilecare-ig0o.onrender.com', bg: 'radial-gradient(circle at 70% 0,#8fd0f5,#1779ba 75%)' },
    gallery: ['smilecare-home', 'smilecare-dashboard', 'smilecare-inventory', 'smilecare-analytics', 'smilecare-mobile', 'smilecare-mobile-booking'].map(w),
  },
  {
    slug: 'abay-abay',
    title: 'Abay-Abay Repair Shop Website',
    short: 'Abay-Abay Repair Shop',
    kind: 'Website',
    pieces: '5 screens shown',
    blurb: 'A responsive website for a carburetor and engine repair shop serving mini cabs and multicabs in Cebu.',
    cats: ['web', 'uiux'],
    tags: ['Web Development', 'UI/UX'],
    year: '2026',
    client: 'Abay-Abay Carburador & Engine Repair Shop, Naga City, Cebu',
    role: 'Web design & front-end development',
    tools: 'HTML, CSS',
    summary:
      'A responsive website for a carburetor and engine repair shop that works on mini cabs and multicabs. Customers can browse services, look through a sample parts catalog, and find the shop’s contact details and hours. The dark and amber look is built around a photo of the shop yard.',
    did: [
      'Designed the interface in a dark and amber workshop style',
      'Built the responsive site for phone and desktop',
      'Organized services, parts, workshop, and contact information into clear sections',
    ],
    links: [{ text: 'Visit live site', url: 'https://abay-abay-repair-shop.infinityfree.io/' }],
    cover: { type: 'browser', src: w('abay-abay-home'), mobile: w('abay-abay-mobile'), url: 'abay-abay-repair-shop.infinityfree.io', bg: 'radial-gradient(circle at 70% 0,#f4b33f,#7a3d06 60%,#1a0d05)', position: 'left top' },
    gallery: ['abay-abay-home', 'abay-abay-services', 'abay-abay-parts', 'abay-abay-catalog', 'abay-abay-mobile'].map(w),
  },
  {
    slug: 'nexus-identity',
    title: 'NEXUS Identity & Launch',
    short: 'NEXUS Identity & Launch',
    kind: 'Brand identity',
    blurb: 'Logo, soft launch, and a full term of posts in one deep-blue, cosmic visual system.',
    cats: ['multimedia'],
    tags: ['Branding', 'Publication'],
    year: '2026',
    client: 'i-Connect (i-CSS)',
    role: 'Brand identity & publication design',
    tools: 'Adobe Photoshop, Canva',
    summary:
      'The visual identity for the i-Connect (i-CSS)’s NEXUS term (2026). It starts from a soft-launch logo and runs through the term’s posts: committee search, oath-taking, the IT.IS_START(); webinar, the NEXUSPATH roadmap, the Plugged-In Friday series, event highlights, greetings, the org jersey, and the printed bulletin board.',
    did: [
      'Designed the NEXUS logo and soft-launch reveal',
      'Built a consistent deep-blue, cosmic visual system for the term',
      'Produced publication materials for webinars, projects, event highlights, and greetings',
      'Designed the i-CSS org jersey, carrying the NEXUS star mark',
      'Designed the large-format printed bulletin board',
      'Co-designed the IT.IS_START(); webinar pubmat with Victor Lacanienta and Michael Sarcia',
    ],
    cover: { type: 'image', src: w('i-css-soft-launch-logo') },
    gallery: [
      'i-css-soft-launch-logo', 'icss-org-jersey', 'i-css-soft-launch-cover-page', 'nexus-it-is-start', 'nexus-nexuspath',
      'nexus-plugged-in-friday', 'nexus-teachers-day-highlights', 'nexus-welcome-icons', 'nexus-happy-halloween-2026',
      'nexus-all-saints-day-2026', 'i-css-committee-search', 'i-css-oath-taking-ceremony', 'i-css-congratulations-commitee',
      'i-css-congratulations-posting', 'i-css-happy-birthday-posting', 'copy-of-bulletin-board-5',
    ].map(w),
  },
  {
    slug: 'spark-forward',
    title: 'Spark Forward Publication Materials',
    short: 'Spark Forward Pubmats',
    kind: 'Pubmat campaign',
    blurb: 'A five-part IT Skills Competition campaign plus webinar, event, and seasonal posters.',
    cats: ['multimedia'],
    tags: ['Publication', 'Social media'],
    year: '2025 – 2026',
    client: 'i-Connect (i-CSS)',
    role: 'Graphics Committee · publication design',
    tools: 'Adobe Photoshop, Canva',
    summary:
      'Publication materials for the i-Connect (i-CSS)’s Spark Forward term (2025–2026), including a five-part IT Skills Competition campaign in a playful 3D-block style, the Google Generative AI Accelerator Program, the URS 25th Founding Anniversary, the Hello World webinar, E-Games, CCS Days, and seasonal posts.',
    did: [
      'Designed a five-piece campaign for the IT Skills Competition',
      'Created posters for the Hello World webinar and E-Games competition',
      'Designed the CCS Days DP blast frame',
      'Created the poster for the Google Generative AI Accelerator Program with SmartBridge',
      'Designed the URS 25th Founding Anniversary representatives post',
      'Kept a consistent header and footer system across every post',
    ],
    cover: { type: 'image', src: w('it-skills-competition-pubmat-8') },
    gallery: [
      'it-skills-competition-pubmat-8', 'it-skills-competition-pubmat-9', 'it-skills-competition-pubmat-10',
      'it-skills-competition-pubmat-11', 'it-skills-competition-pubmat-12', 'i-css-google-accelerator-program',
      'i-css-25th-founding-annivesrary-posting', 'webinar-hello-world-poster', 'e-games-competition-poster',
      'welcome-back-poster-icss', 'ccs-college-days-dp-blast', 'all-saints-day-all-souls-day', 'all-saints-day-all-souls-day-1',
    ].map(w),
  },
  {
    slug: '21t-social-templates',
    title: '21T Social Media Templates',
    short: '21T Social Templates',
    kind: 'Template kit',
    pieces: '4 templates shown',
    blurb: 'Reusable social media templates in one bold, arcade-inspired look: birthdays, announcements, news, and good-luck posts.',
    cats: ['multimedia'],
    tags: ['Branding', 'Social media', 'Templates'],
    year: '2026',
    client: '21T',
    role: 'Social media & template design',
    tools: 'Canva',
    summary:
      'A set of reusable social media templates for 21T, built around bright yellow, deep navy, and arcade-style graphics. Each template has clear placeholders, so anyone on the team can swap in a name, photo, or date and post without breaking the look.',
    did: [
      'Designed one consistent visual style across every post type',
      'Built editable Canva templates for birthdays, announcements, news, and good-luck posts',
      'Set clear placeholders for names, photos, dates, and details',
    ],
    cover: { type: 'image', src: w('21t-cover') },
    gallery: ['21t-cover', '21t-birthday', '21t-announcement', '21t-news', '21t-goodluck'].map(w),
  },
  {
    slug: '21t-polo-shirts',
    title: '21T Polo Shirt Designs',
    short: '21T Polo Shirts',
    kind: 'Apparel design',
    pieces: '4 designs, 2 collar styles',
    blurb: 'Four team shirt designs in navy, blue, and gold, each shown with a polo collar and a Chinese collar.',
    cats: ['multimedia'],
    tags: ['Apparel', 'Merch', 'Branding'],
    year: '2026',
    label: 'Mockup',
    client: '21T',
    role: 'Apparel & graphic design',
    tools: 'Canva',
    summary:
      'A set of team shirt concepts for 21T in navy, blue, and gold. There are four designs, from geometric patterns to sharp, circuit-style lines, and each one is shown front and back with two collar options so the team can compare them side by side.',
    did: [
      'Designed four front-and-back shirt concepts',
      'Adapted each design to a polo collar and a Chinese collar',
      'Kept the colors and lettering consistent with the 21T brand',
      'Presented every version in one matching layout for easy comparison',
    ],
    note: 'Shirt visuals are mockups.',
    cover: { type: 'image', src: w('21t-shirts-cover') },
    gallery: ['v1-polo', 'v1-chinese-collar', 'v2-polo', 'v2-chinese-collar', 'v3a-polo', 'v3a-chinese-collar', 'v3b-polo', 'v3b-chinese-collar'].map((n) => w(`21t-shirt-${n}`)),
  },
  {
    slug: 'the-phantom-merch',
    title: '"The Phantom" Merch',
    short: '"The Phantom" Merch',
    kind: 'Merch & print',
    blurb: 'Gritty fight-shirt graphics for a pro boxer, prepared for print.',
    cats: ['multimedia'],
    tags: ['Merch', 'Print'],
    year: 'Jul – Oct 2026',
    label: 'Mockup',
    client: 'Fernando "The Phantom" Diaz-Marquez, pro featherweight boxer',
    role: 'Graphic design, merch & print',
    tools: 'Canva, CapCut, GoHighLevel, Slack',
    summary:
      'Fight merchandise for a professional featherweight boxer: bold, gritty shirt graphics built around his "The Phantom" persona and fighter portraits, plus print preparation and website content updates.',
    did: [
      'Designed shirt graphics for the fighter’s merch line',
      'Prepared print-ready files for production',
      'Updated the website’s media and merch content through GoHighLevel',
      'Coordinated remotely with the team on Slack',
    ],
    links: [{ text: 'Visit thefightingphantom.com', url: 'https://thefightingphantom.com/media' }],
    note: 'Shirt visuals are mockups; the designs are the final artwork.',
    cover: { type: 'tees', designs: [w('phantom-merch-1'), w('phantom-merch-2')] },
    gallery: ['phantom-merch-1', 'phantom-merch-2'].map(w),
  },
  {
    slug: 'calori',
    title: 'Calori: Calorie Tracking App',
    short: 'Calori App UI',
    kind: 'Mobile app UI',
    pieces: '8 screens',
    blurb: 'An eight-screen calorie tracking app, from onboarding to a daily macro dashboard.',
    cats: ['uiux'],
    tags: ['UI/UX', 'Mobile app'],
    year: '2026',
    client: 'Design exercise for an application to Calori',
    role: 'UI/UX design',
    tools: 'Figma',
    summary:
      'A mobile app concept for tracking calorie intake, from onboarding and sign-up through a biometric profile, food logging by barcode, voice, or photo, meal details with macros, and a daily dashboard.',
    did: [
      'Designed eight core screens of the user flow',
      'Built a warm orange visual system with a flame mark',
      'Designed multiple quick-log methods: barcode, voice, meal scan, and quick add',
      'Showed calories and macros in a clear daily summary',
    ],
    cover: { type: 'image', src: w('calori'), bg: '#fde7df', position: 'center 30%' },
    gallery: [w('calori')],
  },
  {
    slug: 'video-edits',
    title: 'Video Editing & Motion',
    short: 'Video Edits',
    kind: 'Video editing',
    blurb: 'A health-system product video and two animated teasers for i-CSS events.',
    pieces: '3 videos',
    cats: ['multimedia'],
    tags: ['Video editing', 'Motion'],
    year: '2026',
    client: 'SMILECare · i-Connect (i-CSS)',
    role: 'Video editing & motion graphics',
    tools: 'CapCut, Alight Motion, Adobe Premiere Pro, After Effects',
    summary:
      'Edited and animated videos: a product video for SMILECare, an integrated health information system with AI-assisted inventory and scheduling, plus two teasers for the i-Connect (i-CSS): the NEXUSPATH roadmap logo reveal and a vertical Hackathon announcement.',
    did: [
      'Edited a 1:40 product video that walks through SMILECare’s mobile app, AI health assistant, and operations dashboards',
      'Animated a 24-second NEXUSPATH logo reveal with light, particle, and zoom effects for the i-CSS roadmap announcement',
      'Created a 48-second vertical Hackathon teaser (“Three destinies. Three portals will open soon.”) for social media',
      'Timed on-screen text and transitions so each message reads clearly',
    ],
    cover: { type: 'video', poster: w('smilecare-poster') },
    gallery: [w('smilecare-poster'), w('nexuspath-teaser-poster'), w('hackathon-teaser-poster')],
    videos: [
      {
        src: '/videos/smilecare-promo.mp4',
        poster: w('smilecare-poster'),
        title: 'SMILECare product video',
        caption: 'An integrated health information system with AI integration for inventory and scheduling. 1:40.',
        ratio: '16/9',
      },
      {
        src: '/videos/nexuspath-teaser.mp4',
        poster: w('nexuspath-teaser-poster'),
        title: 'NEXUSPATH teaser',
        caption: 'Logo reveal for the i-Connect (i-CSS) roadmap. 0:24.',
        ratio: '4/3',
      },
      {
        src: '/videos/hackathon-teaser.mp4',
        poster: w('hackathon-teaser-poster'),
        title: 'Hackathon teaser',
        caption: 'Vertical announcement teaser for i-Connect × NEXUS. 0:48.',
        ratio: '9/16',
      },
    ],
  },
  {
    slug: 'myeventplus-ads',
    title: 'MyEventPlus Ad Design & Resizing',
    short: 'MyEventPlus Ads',
    kind: 'Ad design & production',
    blurb: 'Ad design plus 200+ ads resized and rebuilt across 1″–8″ placements, in English and Hebrew.',
    cats: ['multimedia'],
    tags: ['Advertising', 'Ad design', 'Resizing'],
    year: 'Mar – Aug 2026',
    client: 'MyEventPlus, event planning & community platform',
    role: 'Graphic Designer, Ads Manager & Ad Resizer',
    tools: 'Canva, Figma',
    summary:
      'Ad design and production for MyEventPlus. Alongside designing ads, I resized and recreated over 200 for its advertisers, adapting them across placements from 1-inch strips to 8-inch features, including English and Hebrew layouts.',
    did: [
      'Designed ad creatives for MyEventPlus',
      'Resized and recreated 200+ ad creatives',
      'Adapted each ad across multiple placement sizes while keeping the brand consistent',
      'Handled English and Hebrew layouts',
      'Managed ad files from production through delivery',
    ],
    cover: { type: 'banners', images: [mep(5), mep(14), mep(6)] },
    // Same ad at different sizes is kept side by side to show the resizing.
    gallery: [14, 27, 39, 26, 38, 19, 37, 24, 48, 10, 12, 6, 5, 7, 8, 3, 9].map(mep),
  },
  {
    slug: 'marketing-concepts',
    title: 'Marketing Concepts',
    short: 'Marketing Concepts',
    kind: 'Ad concepts',
    blurb: 'Self-initiated ads exploring three industries and tones.',
    cats: ['multimedia'],
    tags: ['Advertising', 'Concept work'],
    year: '2026',
    label: 'Concept work',
    client: 'Self-initiated concept pieces',
    role: 'Graphic design',
    tools: 'Adobe Photoshop, Canva',
    summary:
      'Self-initiated ad concepts exploring different industries and tones: a gluten-free product ad, a creator-income course campaign, and a sweepstakes promo.',
    did: [
      'Explored very different visual languages, from bold retail to soft pastel',
      'Designed for feed formats (1:1 and 4:5)',
      'Practiced headline hierarchy and clear calls to action',
    ],
    cover: { type: 'collage', images: [w('a-1'), w('heading-1'), w('but-you-re-not-getting-paid'), w('heading-2')] },
    gallery: ['a-1', 'heading-1', 'heading-2', 'but-you-re-not-getting-paid'].map(w),
  },
];

// Groups shown in the Work section, in this order.
export const groups = [
  { id: 'multimedia', label: 'Multimedia & Design', desc: 'Publication materials, branding, merch, and ad production.' },
  { id: 'uiux', label: 'UI/UX Design', desc: 'App and interface design, from user flow to final screens.' },
  { id: 'web', label: 'Web Development', desc: 'Websites and web apps, live on the web.' },
] as const;
