export const PORTFOLIO_CATEGORIES = [
  'All',
  'Store Promotions',
  'Cinematic Reels',
  'Product Videos',
  'Personal Shoots',
  'Collaborations',
  'Creative Projects',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export type VisualSceneTheme =
  | 'espresso-boutique'
  | 'midnight-street'
  | 'chronograph-macro'
  | 'golden-portrait'
  | 'creator-studio'
  | 'architectural-light';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  shortDescription: string;
  client: string;
  duration: string;
  aspectLabel: string;
  sceneTheme: VisualSceneTheme;
  featuredSpan?: boolean;
  /**
   * REPLACE WITH YOUR OWN MEDIA:
   * 1) Set thumbnailUrl to a local image path (e.g. '/images/project-1.jpg') or hosted image.
   * 2) Set videoUrl to an MP4/WebM video file path or URL for native HTML5 playback.
   * 3) Set instagramUrl to link visitors directly to the live Instagram Reel.
   */
  thumbnailUrl: string;
  videoUrl: string;
  instagramUrl: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'aurum-roastery-promo',
    title: 'Aurum Espresso & Roastery',
    category: 'Store Promotions',
    shortDescription:
      'Atmospheric store launch reel capturing warm espresso pours, ambient interior lighting, and flagship foot-traffic energy.',
    client: 'Aurum Specialty Coffee',
    duration: '00:42',
    aspectLabel: '9:16 Reel',
    sceneTheme: 'espresso-boutique',
    featuredSpan: true,
    thumbnailUrl: '',
    videoUrl: '',
    instagramUrl: 'https://www.instagram.com/elite_shoot__8/',
  },
  {
    id: 'nocturne-drive-reel',
    title: 'Nocturne Motion Sequence',
    category: 'Cinematic Reels',
    shortDescription:
      'High-tempo night cinematography pairing smooth gimbal tracking shots with rhythmic sound design for Instagram Reels.',
    client: 'ELITE SHOOT Original',
    duration: '00:28',
    aspectLabel: '9:16 Reel',
    sceneTheme: 'midnight-street',
    featuredSpan: false,
    thumbnailUrl: '',
    videoUrl: '',
    instagramUrl: 'https://www.instagram.com/elite_shoot__8/',
  },
  {
    id: 'kronos-atelier-macro',
    title: 'Kronos Brushed Steel Macro',
    category: 'Product Videos',
    shortDescription:
      'Controlled studio key-lighting and precision slider passes highlighting metallic texture and craftsmanship.',
    client: 'Kronos Goods',
    duration: '00:35',
    aspectLabel: '16:9 Cinema',
    sceneTheme: 'chronograph-macro',
    featuredSpan: false,
    thumbnailUrl: '',
    videoUrl: '',
    instagramUrl: 'https://www.instagram.com/elite_shoot__8/',
  },
  {
    id: 'solstice-personal-film',
    title: 'Solstice Portrait Film',
    category: 'Personal Shoots',
    shortDescription:
      'Golden-hour personal cinematic portrait film designed for milestone storytelling and curated visual identity.',
    client: 'Private Commission',
    duration: '00:54',
    aspectLabel: '4:5 Editorial',
    sceneTheme: 'golden-portrait',
    featuredSpan: false,
    thumbnailUrl: '',
    videoUrl: '',
    instagramUrl: 'https://www.instagram.com/elite_shoot__8/',
  },
  {
    id: 'atelier-creator-session',
    title: 'Behind the Frame × Creator Series',
    category: 'Collaborations',
    shortDescription:
      'Multi-angle creator collaboration uniting lifestyle storytelling, studio lighting setups, and dynamic transitions.',
    client: 'Creator Collective',
    duration: '00:48',
    aspectLabel: '9:16 Reel',
    sceneTheme: 'creator-studio',
    featuredSpan: true,
    thumbnailUrl: '',
    videoUrl: '',
    instagramUrl: 'https://www.instagram.com/elite_shoot__8/',
  },
  {
    id: 'monolith-light-study',
    title: 'Monolith Light & Shadow Study',
    category: 'Creative Projects',
    shortDescription:
      'Experimental visual essay exploring architectural silhouettes, anamorphic flares, and minimalist color grading.',
    client: 'ELITE SHOOT Lab',
    duration: '01:05',
    aspectLabel: '2.39:1 Scope',
    sceneTheme: 'architectural-light',
    featuredSpan: false,
    thumbnailUrl: '',
    videoUrl: '',
    instagramUrl: 'https://www.instagram.com/elite_shoot__8/',
  },
];
