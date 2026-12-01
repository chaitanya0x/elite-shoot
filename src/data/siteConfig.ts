export interface ServiceItem {
  number: string;
  title: string;
  optionValue: string;
  description: string;
  deliverableNote: string;
  featured?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export const SITE_CONFIG = {
  brandName: 'ELITE SHOOT',
  tagline: 'Every Frame Has a Story.',
  instagramHandle: '@elite_shoot__8',
  instagramUrl: 'https://www.instagram.com/elite_shoot__8/',
  phoneDisplay: '+91 90143 86829',
  phoneHref: 'tel:+919014386829',
  email: 'shravantej396@gmail.com',
  logoPath: '/assets/aistudio/elite_logo_f2ee6452.jpeg',
  /**
   * Studio WhatsApp number (international digits only, no '+', spaces, or dashes).
   */
  whatsappNumber: '919014386829',
  /**
   * OPTIONAL MEDIA OVERRIDES:
   * Leave empty ('') to use the built-in cinematic canvas visuals,
   * or supply a local file path (e.g. '/videos/showreel.mp4', '/images/studio.jpg').
   */
  heroVideoUrl: '',
  aboutImageUrl: '',
  collabImageUrl: '',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Collaborations', href: '#collaborations' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Cinematic Shoots',
    optionValue: 'Cinematic Shoots',
    description:
      'Professional cinematic videography with creative camera movements, lighting, and storytelling.',
    deliverableNote: '4K Cinema Capture · Gimbal & Lighting Rig',
    featured: true,
  },
  {
    number: '02',
    title: 'Business Promotions',
    optionValue: 'Business & Store Promotions',
    description:
      'Creative promotional reels for stores, restaurants, brands, and local businesses.',
    deliverableNote: 'Store Walkthroughs · Brand Campaigns',
    featured: true,
  },
  {
    number: '03',
    title: 'Video Editing',
    optionValue: 'Video Editing',
    description:
      'Professional editing, color grading, transitions, sound design, and cinematic finishing.',
    deliverableNote: 'Color Grade · Sound Design · Rhythm Cut',
  },
  {
    number: '04',
    title: 'Personal Shoots',
    optionValue: 'Personal Shoots',
    description:
      'Creative cinematic videos and photography for individuals and creators.',
    deliverableNote: 'Portraits · Milestone & Event Reels',
  },
  {
    number: '05',
    title: 'Creator Collaborations',
    optionValue: 'Creator Collaborations',
    description:
      'Collaborations with creators and influencers to create engaging promotional content.',
    deliverableNote: 'Co-Directed Concepts · Reels Series',
  },
  {
    number: '06',
    title: 'Project Delivery',
    optionValue: 'Complete Video Project',
    description:
      'Complete project management with organized shooting, editing, revisions, and delivery within agreed deadlines.',
    deliverableNote: 'End-to-End Pipeline · On-Time Turnaround',
  },
];

export const FULL_CAPABILITIES = [
  'Cinematic Video Shooting',
  'Professional Instagram Reels Production',
  'Store & Business Promotions',
  'Product Videography',
  'Professional Video Editing',
  'Personal Cinematic Shoots',
  'Creator Collaborations',
  'Instagram Promotional Campaigns',
  'Event & Special Occasion Shoots',
  'Deadline-Driven Full Delivery',
] as const;

export const SERVICE_OPTIONS = [
  'Cinematic Shoots',
  'Instagram Reels Production',
  'Business & Store Promotions',
  'Product Videography',
  'Video Editing',
  'Personal Shoots',
  'Creator Collaborations',
  'Instagram Promotional Campaigns',
  'Event & Special Occasion Shoots',
  'Complete Video Project',
] as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discuss',
    description:
      "Understand the client's requirements, vision, and expectations.",
    detail: 'Creative brief, moodboard alignment, and shoot schedule planning.',
  },
  {
    step: '02',
    title: 'Shoot',
    description: 'Plan and capture professional cinematic footage.',
    detail: 'Controlled lighting, dynamic camera motion, and intentional framing.',
  },
  {
    step: '03',
    title: 'Edit',
    description: 'Transform raw footage into polished, engaging content.',
    detail: 'Precision pacing, filmic color grading, and layered sound design.',
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'Submit the completed project within the agreed deadline.',
    detail: 'Exported for Reels, widescreen, and multi-platform distribution.',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    index: '01',
    title: 'Creative storytelling',
    detail: 'Every cut and camera move serves a clear narrative arc.',
  },
  {
    index: '02',
    title: 'Professional shooting and editing',
    detail: 'Unified production and post-production under one studio roof.',
  },
  {
    index: '03',
    title: 'Attention to every detail',
    detail: 'Lighting contrast, framing geometry, and audio sync checked frame by frame.',
  },
  {
    index: '04',
    title: 'Reliable communication',
    detail: 'Clear milestones from initial concept briefing through final sign-off.',
  },
  {
    index: '05',
    title: 'Deadline-focused delivery',
    detail: 'Structured edit timelines built to hit your campaign launch date.',
  },
  {
    index: '06',
    title: 'Customized creative concepts',
    detail: 'Tailored visual direction matched to your brand, store, or personal style.',
  },
  {
    index: '07',
    title: 'Complete production support',
    detail: 'From pre-shoot planning to final export optimization for Instagram.',
  },
] as const;

export interface FounderProfile {
  id: string;
  label: string;
  role: string;
  focus: string;
  imagePath: string;
}

/**
 * STARTUP OWNERS / FOUNDERS:
 * Update `label` with each founder's name whenever ready.
 */
export const FOUNDERS: FounderProfile[] = [
  {
    id: 'founder-1',
    label: 'Co-Founder · ELITE SHOOT',
    role: 'Creative Direction & Cinematography',
    focus: 'Visual storytelling, camera movement, and on-set lighting direction.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_4.13.21_PM_c9b542bc.jpeg',
  },
  {
    id: 'founder-2',
    label: 'Co-Founder · ELITE SHOOT',
    role: 'Video Editing & Brand Promotions',
    focus: 'Color grading, rhythmic Reels pacing, and deadline-driven production.',
    imagePath: '/assets/aistudio/Screenshot_2026-11-30_160138_e7ecb826.png',
  },
];

