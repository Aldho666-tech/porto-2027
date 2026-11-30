// ============================================================
//  SEMUA TEKS WEBSITE ADA DI SINI — tinggal edit sesuai kamu.
//  Data diambil dari portofolio lama (portofolio-aldho.vercel.app)
// ============================================================

// Sementara file media diambil dari website lama.
// Kalau file sudah kamu salin ke public/portfolio/, ganti OLD menjadi '/portfolio'
// dan sesuaikan nama filenya.
export const OLD = 'https://portofolio-aldho.vercel.app';
// video terbaru yang sudah ada di public/portfolio
const GK = '/portfolio/gudang-kripto';

export const profile = {
  name: 'Aldho Lega',
  fullName: 'Aldho Lega Dharmawan',
  brand: 'aldho',
  since: '2022',
  location: 'Tangerang, Indonesia',
  email: 'aldolega666@gmail.com',
  phone: '+62 857 1423 0010',
  whatsapp: 'https://wa.me/6285714230010',
  avatar: `${OLD}/foto.png`,
  // Foto tanpa background (PNG transparan) untuk hero di Home.
  // Kalau file ini belum ada, hero otomatis pakai `avatar` dengan tepi dipudarkan.
  cutout: '/portfolio/aldho-cutout.png?v=2',
  cv: `${OLD}/cv.pdf`,
  socials: [
    { name: 'instagram', handle: '@dirtymarshal_', url: 'https://www.instagram.com/dirtymarshal_/' },
    { name: 'linkedin', handle: 'in/aldholega', url: 'https://www.linkedin.com/in/aldholega/' },
    { name: 'whatsapp', url: 'https://wa.me/6285714230010' },
  ],
};

// Teks pembuka di tab Home
export const intro = {
  eyebrow: 'Tangerang, Indonesia — since 2022',
  statement:
    'Marketing Communications Officer at Badak Perkasa Group. I edit short-form video, design ad creatives and build websites — 100+ projects for brands and creators.',
};

// Hero di Home
export const heroHome = {
  hi: 'Hi, I am',
  role: 'Video Editor · 3 Years Experience',
  trust: 'BNSP certified · 3+ years experience',
  tagline: ['Videos & ads that turn', 'viewers into customers'],
  cardText: '100+ projects delivered for brands, creators & property developers.',
  marquee: '3+ Years experience ✦ 100+ Projects ✦ 668K Ad views ✦ 976 Leads from Meta Ads ✦ BNSP Certified ✦',
};

// Tab di navbar (id = alamat #hash)
export const tabs = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Works', href: '#works' },
  { label: 'Experience', href: '#experience' },
];

export const topbar = [
  'Available for work',
  'Video Editing',
  'Digital Ads',
  'Graphic Design',
  'Web Development',
  'Based in Tangerang',
];

export const hero = {
  emoji1: '🎬',
  line1: 'Video Editor',
  line2: '& Digital Ads',
  emoji2: '⚡',
  rotating: ['WEB DEVELOPER', 'DESIGNER', 'CREATOR'],
  badge: '100+ Clients',
  sub: "Hi, I'm Aldho — a creative from Tangerang crafting scroll-stopping videos, ad visuals that sell, and clean websites. 3+ years turning ideas into polished digital experiences.",
};

export const stats = {
  projects: 100,
  text: 'Projects done — videos, designs & websites for brands across Indonesia.',
  years: '3+ Years Experience',
  platforms: ['instagram', 'tiktok', 'youtube', 'meta'],
};

export const skills = [
  { title: 'Video Editing', sub: 'Premiere · After Effects · DaVinci', icon: 'film' },
  { title: 'Ads & Design', sub: 'Photoshop · Illustrator · Figma', icon: 'chart' },
  { title: 'Web Development', sub: 'React · Tailwind · TypeScript', icon: 'code' },
];

export const tools = ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut', 'Photoshop', 'Illustrator', 'Figma', 'Blender', 'React', 'Tailwind', 'TypeScript'];

// Card yang berjalan melengkung di section "Content For Every Brand".
// Isi dengan video (mp4) atau gambar — urutan bebas.
export const showcase = {
  title: ['Content For', 'Every Brand'],
  // video terbaru (Gudang Kripto) diselang-seling dengan karya lama
  items: [
    { video: `${GK}/kasus-hilang-nancy.mp4`, accent: '#4fd1c5' },
    { video: `${OLD}/videos/reel-1.mp4`, accent: '#ff9a3c' },
    { video: `${GK}/david-balland.mp4`, accent: '#4fd1c5' },
    { src: `${OLD}/design/ig%20batara.PNG`, accent: '#b6f23a' },
    { video: `${GK}/mograph-referral.mp4`, accent: '#4fd1c5' },
    { video: `${OLD}/videos/reel-6.mp4`, accent: '#ff7ab6' },
    { video: `${GK}/edu-1.mp4`, accent: '#4fd1c5' },
    { src: `${OLD}/cmsschool-preview.png`, accent: '#7aa7ff' },
    { video: `${GK}/market-penasaran.mp4`, accent: '#4fd1c5' },
    { video: `${OLD}/videos/reel-2.mp4`, accent: '#ff6a1a' },
    { video: `${GK}/edu-2.mp4`, accent: '#4fd1c5' },
    { src: `${OLD}/design/ig%20kota%20cakra.PNG`, accent: '#4fd1c5' },
    { video: `${OLD}/videos/reel-4.mp4`, accent: '#8b7bff' },
    { src: `${OLD}/Triraksa%20Village%202.png`, accent: '#ffb020' },
    { video: `${OLD}/videos/reel-7.mp4`, accent: '#ff9a3c' },
    { src: `${OLD}/design/ig%20triraksa.PNG`, accent: '#3ccf4e' },
    { video: `${OLD}/videos/reel-3.mp4`, accent: '#7aa7ff' },
    { src: `${OLD}/glass%20&%20Gloww.png`, accent: '#ff7ab6' },
  ],
};

export const services = [
  {
    id: 'video',
    tags: ['Reels', 'TikTok', 'YouTube'],
    title: 'Video Editing',
    desc: 'Cinematic and engaging video content with advanced editing, motion graphics and crisp audio to tell stories that stop the scroll.',
    chip: 'Premiere · AE · DaVinci',
    accent: '#ffb020',
    video: `${OLD}/videos/reel-2.mp4`,
  },
  {
    id: 'ads',
    tags: ['Meta Ads', 'TikTok Ads', 'Content Strategy'],
    title: 'Digital Ads & Marketing',
    desc: 'Ad creatives, content planning and digital campaigns — from concept to finalization — to support marketing and branding goals.',
    chip: 'Marcomm Officer',
    accent: '#b6f23a',
    media: `${OLD}/design/ig%20triraksa.PNG`,
  },
  {
    id: 'web',
    tags: ['React', 'Next.js', 'Tailwind'],
    title: 'Web Development',
    desc: 'Interactive, high-performance websites and landing pages with modern frontend architecture and responsive design.',
    chip: '5+ Sites Live',
    accent: '#7aa7ff',
    media: `${OLD}/Triraksa%20Village%202.png`,
  },
  {
    id: 'design',
    tags: ['Photoshop', 'Illustrator', 'Branding'],
    title: 'Graphic Design',
    desc: 'Turning branding ideas into elegant visual identities and social media assets that communicate clearly across digital channels.',
    chip: 'Social & Branding',
    accent: '#ff7ab6',
    media: `${OLD}/design/ig%20kota%20cakra.PNG`,
  },
];

export const process = [
  {
    title: 'Discovery',
    desc: 'Understanding your goals, audience, and the core message you want to deliver.',
    tools: ['Brief', 'Audience', 'Goals'],
  },
  {
    title: 'Concept',
    desc: 'Drafting wireframes, mood boards or storyboards to set the visual direction.',
    tools: ['Storyboard', 'Moodboard', 'Wireframe'],
  },
  {
    title: 'Creation',
    desc: 'Bringing ideas to life through code, design tools, or video editing software.',
    tools: ['Premiere', 'Photoshop', 'React'],
  },
  {
    title: 'Delivery',
    desc: 'Polishing, testing, and handing over the final product ready for the world.',
    tools: ['Revisions', 'Export', 'Launch'],
  },
];

// Urutan = urutan di "roda" Work Experience (paling atas = paling baru)
export const experience = [
  {
    company: 'Rossy Creatives',
    type: 'Part-time · Remote · Bali',
    roles: [
      {
        title: 'Video Editor',
        period: 'Feb 2026 — Present',
        desc: 'Editing and producing high-quality video content for various creative projects.',
      },
    ],
    skills: ['Premiere Pro', 'After Effects', 'CapCut'],
  },
  {
    company: 'Badak Perkasa Group',
    type: 'Full-time · On-site · Tigaraksa, Banten',
    roles: [
      {
        title: 'Marketing Communications Officer',
        period: 'Jan 2025 — Present',
        desc: 'Fully responsible for visual creation, video production, and digital content strategy, from concept to finalization, to support company marketing and branding strategies.',
      },
      {
        title: 'Graphic Designer & Video Editor',
        period: 'Apr 2024 — Jan 2025',
        desc: 'Visual creation and digital content strategy from concept to finalization for marketing and branding.',
      },
    ],
    skills: ['Photoshop', 'Premiere Pro', 'Content Strategy'],
  },
  {
    company: 'Instagram @dirtymarshal_',
    type: 'Self-employed',
    roles: [
      {
        title: 'Automotive Content Creator',
        period: 'Sep 2023 — Present',
        desc: 'Automotive content creator & video editor — concept to post-production for motorcycle review content, including performance details.',
      },
    ],
    skills: ['Video Editing', 'CapCut', 'Content Creation'],
  },
  {
    company: 'ESI Kabupaten Tangerang',
    type: 'Freelance · Remote',
    roles: [
      {
        title: 'Freelance Graphic Designer',
        period: 'Jun 2022 — Dec 2022',
        desc: 'Esports event operations, broadcasting and branding — promotional graphics and broadcast overlays for tournaments and live streams.',
      },
    ],
    skills: ['Photoshop', 'OBS Studio'],
  },
];

export const education = [
  { school: 'Universitas Pamulang', detail: 'Bachelor of Arts — Intermedia / Multimedia', period: '2022 — 2026' },
  { school: 'SMKN 9 Kabupaten Tangerang', detail: 'Multimedia · Scout', period: '2019 — 2022' },
];

export const certification = {
  title: 'BNSP Professional Certification',
  detail: 'Adobe Premiere Pro · Adobe Photoshop',
  image: `${OLD}/BNSP.jpg`,
};

export const brands = [
  'Badak Perkasa Group',
  'Rossy Creatives',
  'Triraksa Village',
  'Batara Parkview',
  'Kota Cakra',
  'CMS School',
  'RA Al Fatin',
  'Rizqy Travel',
];

// Harga di bawah ini CONTOH — sesuaikan dengan tarif kamu.
export const pricing = [
  {
    name: 'Starter',
    price: 'Rp 2jt',
    period: '/ month',
    desc: 'Consistent content to keep your brand active and growing.',
    features: [
      '6 videos / month — 2 hard selling, 4 soft selling',
      '6 feed designs (single image, no carousel)',
      'Instagram & TikTok account management',
      'Monthly content calendar & captions',
      'Monthly performance report',
      '1 revision round per content',
    ],
    cta: 'Start a Project',
  },
  {
    name: 'Growth',
    price: 'Rp 4,5jt',
    period: '/ month',
    desc: 'Content + ads design for brands ready to scale.',
    features: [
      '12 videos / month — 5 hard selling, 7 soft selling',
      '12 feed designs (single image, no carousel)',
      'Instagram & TikTok account management',
      'Monthly content calendar & captions',
      'Meta Ads setup — campaign, audience & pixel',
      'Monthly performance report',
      '2 revision rounds per content',
      'Ad budget not included',
    ],
    cta: 'Most Popular',
    featured: true,
  },
  {
    name: 'Website',
    price: 'Custom',
    period: '',
    desc: 'Landing page, company profile or full website build.',
    features: ['React / Next.js', 'Animated & responsive', 'SEO basic setup', 'Deploy to Vercel / Netlify'],
    cta: "Let's Talk",
  },
];

// Penawaran untuk kontrak jangka panjang (tampil di bawah kartu harga).
// Silakan ubah persentase / bonusnya sesuai kebutuhan.
export const pricingOffer = {
  label: 'Long-term offer',
  title: 'Commit longer, pay less.',
  items: [
    { term: '3-month contract', perk: '10% off every month' },
    { term: '6-month contract', perk: '15% off every month' },
  ],
  note: 'Applies to the Growth package. Ask on WhatsApp to lock in the rate.',
};

// Highlight dari pengalaman kerja (bukan testimoni karangan).
// Kalau sudah punya testimoni asli dari klien, ganti isinya di sini.
export const testimonials = [
  {
    name: 'Badak Perkasa Group',
    role: 'Marketing Communications Officer',
    text: 'Leading visual creation, video production and digital content strategy for company marketing & branding.',
    result: '2 yrs in-house',
  },
  {
    name: 'Rossy Creatives',
    role: 'Video Editor · Remote, Bali',
    text: 'Editing and producing high-quality video content for creative projects across clients.',
    result: 'Premiere + AE',
  },
  {
    name: '@dirtymarshal_',
    role: 'Automotive Content Creator',
    text: 'Concept to post-production for motorcycle review content on Instagram, including performance details.',
    result: '2+ yrs creating',
  },
  {
    name: 'Triraksa Village 2',
    role: 'Landing Page · Real Estate',
    text: 'High-performance landing page for a real estate property, built with React & Next.js.',
    result: 'Live website',
  },
  {
    name: 'ESI Kab. Tangerang',
    role: 'Freelance Graphic Designer',
    text: 'Esports tournament branding, broadcast overlays and promotional graphics for live streams.',
    result: 'Esports events',
  },
  {
    name: 'BNSP Certified',
    role: 'Premiere Pro & Photoshop',
    text: 'Nationally certified professional competency in video editing and graphic design.',
    result: 'Certified',
  },
];
