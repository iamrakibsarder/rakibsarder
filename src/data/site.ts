// Single source of truth for all site content. Edit here, the whole site updates.

export const profile = {
  name: "Md Rakib Sarder",
  short: "Rakib Sarder",
  role: "Web Developer",
  location: "Dhaka, Bangladesh",
  email: "rakibsarder555@gmail.com",
  phone: "+8801819685176",
  resume: "assets/resume/MD_Rakib_Sarder.pdf",
  photo: "assets/images/rs-bro.jpg",
  bio: "CSE graduate with 4+ years of industry & freelance experience. I build fast, animated, conversion-focused websites in Webflow, WordPress and Shopify, and ship apps with React, Next.js and Supabase.",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/iamrakibsarder" },
    { label: "Instagram", href: "https://www.instagram.com/iamrakibsarder" },
    { label: "X / Twitter", href: "https://x.com/iamrakibsarder" },
    { label: "GitHub", href: "https://github.com/iamrakibsarder" },
  ],
  formspree: "https://formspree.io/f/xgvarjgw",
};

export const stats = [
  { value: 80, suffix: "+", label: "Websites shipped" },
  { value: 4, suffix: "+", label: "Years building" },
  { value: 3.8, suffix: "", label: "CSE CGPA", decimals: 2 },
  { value: 5, suffix: "", label: "Platforms mastered" },
];

export const tracks = [
  {
    id: "webflow",
    num: "01",
    title: "Webflow",
    tag: "Pixels to Motion",
    text: "CMS-driven, Client-First sites with GSAP and native interactions that feel alive.",
  },
  {
    id: "wordpress",
    num: "02",
    title: "WordPress",
    tag: "Builders to Brands",
    text: "Custom Elementor builds tuned for speed, SEO and editors who never want to call a dev.",
  },
  {
    id: "shopify",
    num: "03",
    title: "Shopify & Wix",
    tag: "Browsers to Buyers",
    text: "Store and landing pages designed to convert, from product page to checkout.",
  },
  {
    id: "apps",
    num: "04",
    title: "React & Automation",
    tag: "Ideas to Systems",
    text: "React / Next.js apps on Supabase, wired to Zapier, GoHighLevel funnels and CRM pipelines.",
  },
];

export type Project = {
  title: string;
  category: "wordpress" | "webflow" | "shopify" | "wix";
  image: string;
  url: string;
  featured?: boolean;
  blurb?: string;
};

export const projects: Project[] = [
  { title: "Clean Books AI", category: "webflow", image: "webflow10-min.png", url: "https://www.cleanbooks.ai/", featured: true, blurb: "AI bookkeeping SaaS marketing site with crisp product storytelling." },
  { title: "Luxtreme", category: "wordpress", image: "luxtreme-min.png", url: "https://luxtreme.net/", featured: true, blurb: "Premium brand site built in WordPress + Elementor." },
  { title: "District Media", category: "webflow", image: "webflow2-min.png", url: "https://www.districtmedia.com.au/", featured: true, blurb: "Australian digital agency, long-term partner since 2022." },
  { title: "Outwest Legal", category: "wordpress", image: "outwest-min.png", url: "https://outwestlegal.com.au/", featured: true, blurb: "Trust-first law firm website with clear enquiry paths." },
  { title: "Brutal Buddha", category: "shopify", image: "shopify2-min.png", url: "https://www.facebook.com/brutalbuddhagear/", featured: true, blurb: "Shopify product pages redesigned for a fight-gear brand." },
  { title: "TrendFeed", category: "webflow", image: "webflow1-min.png", url: "https://www.trendfeed.co.uk/" },
  { title: "Tang Media", category: "wordpress", image: "tang-media-min.png", url: "http://tangmedia.tv/" },
  { title: "Universal Fitness", category: "wordpress", image: "universal-fitness-min.png", url: "https://www.universalfitnessgroup.com.au/" },
  { title: "Hunger4More", category: "wordpress", image: "hunger4more.png", url: "https://hunger4more.com/" },
  { title: "The Smile Space", category: "wordpress", image: "smile-space.png", url: "https://thesmilespace.com.au/" },
  { title: "Aesthetik Dental", category: "wordpress", image: "aesthetik-dental.png", url: "https://aesthetik.com.au/" },
  { title: "Taking Steps", category: "wordpress", image: "taking-steps.png", url: "https://www.takingsteps.com.au/" },
  { title: "TakeMore Photos", category: "webflow", image: "webflow3-min.png", url: "https://www.takemore.photos/" },
  { title: "Moverama Philly", category: "webflow", image: "webflow4-min.png", url: "https://www.moveramaphilly.com/" },
  { title: "Your Amazon Pro", category: "webflow", image: "webflow5-min.png", url: "https://www.youramazonpro.com/" },
  { title: "Email Bounty Hunter", category: "webflow", image: "webflow6-min.png", url: "https://www.emailbountyhunter.com/" },
  { title: "Scaleup Creative", category: "webflow", image: "webflow7-min.png", url: "https://www.scaleupcreative.co/" },
  { title: "Aquaperm", category: "webflow", image: "webflow8-min.png", url: "https://aquaperm.co.za/" },
  { title: "AdSplash", category: "webflow", image: "webflow9-min.png", url: "https://adsplash.co/" },
  { title: "Air Care", category: "webflow", image: "Air-Care.png", url: "https://www.aircaretechusa.com/" },
  { title: "The Second Society", category: "webflow", image: "thesecondsociety.png", url: "https://www.thesecondsociety.org/" },
  { title: "Try Syncd", category: "webflow", image: "Syncd.png", url: "https://duwes-ultra-awesome-site.webflow.io/" },
  { title: "Revenue Labz", category: "webflow", image: "reveneu-labz.png", url: "https://www.revenuelabz.com/" },
  { title: "StartOk", category: "webflow", image: "startok.png", url: "https://jackies-exceptional-site-3ed80d.webflow.io/" },
  { title: "Seen", category: "webflow", image: "seen.png", url: "https://seen-2c0d75.webflow.io/" },
  { title: "Couples Battle", category: "webflow", image: "Couples-battle.png", url: "https://battle-of-the-couples.webflow.io/" },
  { title: "District 518", category: "shopify", image: "shopify1-min.png", url: "https://district518.com.au/" },
  { title: "Entel Projects", category: "wix", image: "entel-wix-min.png", url: "https://www.entelprojects.com.au/" },
];

export const categoryLabel: Record<Project["category"], string> = {
  wordpress: "WordPress",
  webflow: "Webflow",
  shopify: "Shopify",
  wix: "Wix",
};

export const experience = [
  { role: "Web Developer", org: "BiTechX LLC", when: "Nov 2025 — Now", mode: "Hybrid", text: "Production apps with React, Next.js & Supabase. WordPress, Webflow and Shopify builds. Automation with Zapier, GoHighLevel, funnels and CRM pipelines." },
  { role: "Webflow Developer", org: "Ovious Studio", when: "2025", mode: "Onsite", text: "Client-facing, CMS-driven Webflow sites with Client-First naming and GSAP-powered interactions." },
  { role: "Web Developer (Contract)", org: "District Media Agency", when: "2022 — Now", mode: "Remote · AU", text: "Long-term partnership with an Australian agency. SEO-optimized, responsive WordPress, Wix and Webflow sites." },
  { role: "Freelance Web Developer", org: "Fiverr & Upwork", when: "2021 — 2025", mode: "Remote", text: "80+ responsive WordPress and Webflow websites delivered with strong client communication." },
  { role: "Program Co-Ordinator", org: "IEEE CS SB, GUB", when: "2025", mode: "", text: "Organized technical events and workshops for student engagement." },
  { role: "Student Mentor", org: "Green University of Bangladesh", when: "2023 — 2025", mode: "", text: "Mentored junior students through the university mentorship program." },
];

export const education = [
  { title: "B.Sc. in Computer Science & Engineering", org: "Green University of Bangladesh", when: "2022 — 2025", note: "CGPA 3.80" },
  { title: "H.S.C, Science", org: "Govt. Science College", when: "2019", note: "GPA 4.67" },
  { title: "S.S.C, Science", org: "Satarkul School and College", when: "2017", note: "GPA 5.00" },
];

export const stack = [
  "Webflow", "WordPress", "Elementor", "Shopify", "Wix", "React", "Next.js", "Supabase",
  "GSAP", "JavaScript", "PHP", "MySQL", "Zapier", "GoHighLevel", "Figma", "Photoshop",
];

export const testimonials = [
  { name: "Daniel Lewis", via: "WordPress", text: "Rakib did an outstanding job designing our WordPress site using Elementor. His attention to detail and responsiveness made the entire process smooth and enjoyable." },
  { name: "Jessica Miller", via: "Webflow", text: "Working with Rakib on our Webflow project was a game changer. A stunning, dynamic website with smooth animations and easy CMS integration." },
  { name: "Emily Evans", via: "Wix", text: "Rakib created a beautiful interior design website for us on Wix. Elegant, easy to navigate, and delivered beyond our expectations." },
  { name: "Henry William", via: "Shopify", text: "Rakib redesigned our Shopify product pages and the results were incredible. Sales increased and the design feels far more premium." },
];

/* ------------------------------------------------------------------
 * PERSONAL SECTIONS
 * Items marked SAMPLE are placeholders — replace with your real picks.
 * ------------------------------------------------------------------ */

// "Three sides of me" — based on your real roles.
export const sides = [
  {
    id: "developer",
    name: "The Developer",
    from: "Code",
    to: "Products",
    text: "80+ websites and production apps with React, Next.js, Supabase, Webflow and WordPress, shipped for clients across three continents.",
    link: "work/",
    cta: "See the work",
  },
  {
    id: "mentor",
    name: "The Mentor",
    from: "Learning",
    to: "Leading",
    text: "Student mentor at Green University and Program Co-Ordinator at IEEE CS SB GUB, helping juniors find their footing in tech.",
    link: "#experience",
    cta: "Experience",
  },
  {
    id: "explorer",
    name: "The Explorer",
    from: "Maps",
    to: "Memories",
    text: "When the laptop closes, I chase hills, beaches and long roads. New places reset my head and feed my ideas.",
    link: "#travel",
    cta: "Places I've been",
  },
];

// "Now" card in the bento grid.
export const now = {
  building: "Production apps at BiTechX",
  learning: "System design & TypeScript patterns", // SAMPLE
  reading: "The Pragmatic Programmer", // SAMPLE
};

// SAMPLE — replace with books you actually recommend.
export const books = [
  { title: "The Pragmatic Programmer", author: "Andy Hunt & Dave Thomas", color: "#1f3a5f", why: "Taught me to own my craft and treat code like a long-term relationship." },
  { title: "Clean Code", author: "Robert C. Martin", color: "#7a2e2e", why: "Readable code is a gift to your future self and every teammate after you." },
  { title: "Atomic Habits", author: "James Clear", color: "#c9a227", why: "Small daily improvements are how 80+ projects happened, one at a time." },
  { title: "Deep Work", author: "Cal Newport", color: "#2f4f3e", why: "Focus is the real superpower for a developer in a noisy world." },
];

// SAMPLE — replace with characters you relate to.
export const characters = [
  { name: "Tony Stark", from: "Iron Man", color: "#b3261e", why: "Builds, breaks, rebuilds. Iterating fast is a lifestyle." },
  { name: "Harvey Specter", from: "Suits", color: "#1d1d1f", why: "Confidence with clients comes from preparation." },
  { name: "Ted Lasso", from: "Ted Lasso", color: "#2b4c9b", why: "Kindness and belief make teams better than talent alone." },
  { name: "Walter White", from: "Breaking Bad", color: "#3b6b4a", why: "A reminder that mastery of a craft takes obsessive precision." },
  { name: "Monica Geller", from: "Friends", color: "#7a4fa3", why: "Organised, detail-obsessed, and proud of it. Pixel-perfect energy." },
];

// SAMPLE — replace with places you've visited (add photos later via `image`).
export const travel = [
  { place: "Sajek Valley", region: "Rangamati, BD", year: "2024", hue: "#7fb069", note: "Waking up above the clouds." },
  { place: "Cox's Bazar", region: "Chattogram, BD", year: "2023", hue: "#3a86ff", note: "The world's longest natural sea beach." },
  { place: "Sreemangal", region: "Sylhet, BD", year: "2023", hue: "#2a9d8f", note: "Tea gardens and seven-layer tea." },
  { place: "Sundarbans", region: "Khulna, BD", year: "2022", hue: "#386641", note: "Mangroves, silence, and hope for a tiger." },
  { place: "Saint Martin's", region: "Teknaf, BD", year: "2022", hue: "#00b4d8", note: "Coral island, clear water, no Wi-Fi." },
];
