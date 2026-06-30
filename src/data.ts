import { PortfolioItem, SocialLink } from './types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // CATEGORY 1: YOUTUBE LONG FORM (16:9 Ratio)
  {
    id: 'yt-1',
    title: 'THE SILENT REACHES OF ICELAND',
    description: 'An immersive cinematic journey exploring the emotional weight of remote glacial landscapes. Features heavy custom soundscapes and high-end thermal grading passes.',
    category: 'youtube',
    videoUrl: 'https://vimeo.com/1199266382?share=copy&fl=sv&fe=ci',
    thumbnailUrl: '/src/assets/images/regenerated_image_1782831448910.png',
    duration: '06:12',
    client: 'National Geographic Solitude',
    role: 'Lead Editor & Colorist',
    tags: ['Color Grading', 'Sound Design', '4K Cinematic']
  },
  {
    id: 'yt-2',
    title: 'RED BULL MONO-DRIFT SYMMETRY',
    description: 'A fast-paced, high-octane narrative cuts focusing on automotive symmetry. Engineered using rigorous speed-ramping and audio impact matching.',
    category: 'youtube',
    videoUrl: 'https://vimeo.com/1205829782?share=copy&fl=sv&fe=ci',
    thumbnailUrl: '/src/assets/images/regenerated_image_1782831454199.png',
    duration: '03:45',
    client: 'Red Bull Motorsports',
    role: 'Visual Editor',
    tags: ['Speed Ramping', 'Sound Design', 'Action Cut']
  },
  {
    id: 'yt-3',
    title: 'A LIVING SANCTUARY: AMALFI',
    description: 'A luxury brand campaign mapping architectural heritage against dynamic Mediterranean coordinates. Designed around serene continuity editing.',
    category: 'youtube',
    videoUrl: 'https://www.youtube.com/embed/KIsO7nE2p1s',
    thumbnailUrl: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&q=80&w=800',
    duration: '04:20',
    client: 'Aman Resorts International',
    role: 'Co-Director & Senior Editor',
    tags: ['Pacing', 'Split-Screen Contrast', 'HDR Grade']
  },

  // CATEGORY 2: REELS / SHORT FORM (9:16 Ratio)
  {
    id: 'reel-1',
    title: 'ELEGANCE DEFINED — FALL COLLECTION',
    description: 'Ultrafast social commerce edit leveraging extreme jumpcuts, chromatic aberration, and synchronized modern bass accents.',
    category: 'reel',
    videoUrl: 'https://vimeo.com/1205821307?share=copy&fl=sv&fe=ci',
    thumbnailUrl: '/src/assets/images/regenerated_image_1782839431742.png',
    duration: '00:30',
    client: 'Vogue Couture',
    role: 'Creative Editor',
    tags: ['Dynamic Jumpcuts', 'Glow Transitions', '9:16 Custom']
  },
  {
    id: 'reel-2',
    title: 'METROPOLIS CHRONOS BEAT',
    description: 'A sensory hyperlapse and match-cut experience through the glowing streets of night Tokyo. Crafted to loop seamlessly.',
    category: 'reel',
    videoUrl: 'https://vimeo.com/1205821240?share=copy&fl=sv&fe=ci',
    thumbnailUrl: '/src/assets/images/regenerated_image_1782841571851.png',
    duration: '00:15',
    client: 'Sony Alpha Global',
    role: 'Hyperlapse Designer',
    tags: ['Match Cuts', 'Seamless Loop', 'Speed Curve']
  },
  {
    id: 'reel-3',
    title: 'TIME & CRAFTSMANSHIP: MASTERPIECE',
    description: 'Micro-macro perspective lighting highlights focusing on premium luxury watches. Engineered with high-contrast matte finishes.',
    category: 'reel',
    videoUrl: 'https://vimeo.com/1199267242?share=copy&fl=sv&fe=ci',
    thumbnailUrl: '/src/assets/images/regenerated_image_1782841577328.png',
    duration: '00:45',
    client: 'Moser & Cie.',
    role: 'Lead Visual Designer',
    tags: ['Macro Lighting', 'Refined Grading', 'Ultra-Focus']
  },

  // CATEGORY 3: MOTION GRAPHICS REELS (9:16 Ratio with artistic futuristic framing)
  {
    id: 'motion-1',
    title: 'KINETIC GEOMETRY & SPACE',
    description: 'An abstract, neon-fueled exploration of gravitational fields. Engineered using bespoke After Effects physics and golden lighting.',
    category: 'motion',
    videoUrl: 'https://vimeo.com/1199267375?share=copy&fl=sv&fe=ci',
    thumbnailUrl: '/src/assets/images/regenerated_image_1782842313193.png',
    duration: '00:40',
    client: 'SXSW Creative Lab',
    role: 'Motion Lead',
    tags: ['3D Dynamics', 'Deep Glow Pass', 'Abstract Render']
  },
  {
    id: 'motion-2',
    title: 'AURUM FLUID DYNAMICS',
    description: 'Fluid simulation modeling showcasing golden waves merging with physical interfaces. Represents absolute luxury simulation.',
    category: 'motion',
    videoUrl: 'https://vimeo.com/1199267376?share=copy&fl=sv&fe=ci',
    thumbnailUrl: '/src/assets/images/regenerated_image_1782842318982.png',
    duration: '01:00',
    client: 'Caviar Tech',
    role: 'Simulation Director',
    tags: ['Fluid Simulations', 'Golden Glows', 'Metamaterials']
  },
  {
    id: 'motion-3',
    title: 'CYBERPUNK NEON INTERFACES',
    description: 'Layered retro-futuristic hologram overlays, complete with volumetric laser tracking and heavy optical glares.',
    category: 'motion',
    videoUrl: 'https://vimeo.com/1205871588?share=copy&fl=sv&fe=ci',
    thumbnailUrl: '/src/assets/images/regenerated_image_1782842323299.png',
    duration: '00:52',
    client: 'CD PROJEKT RED (Creative Tribute)',
    role: 'VFX & UI/UX motion',
    tags: ['Hologram Design', 'Volumetric Glow', 'HUD Compositing']
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'WhatsApp',
    url: 'https://wa.me/8801814856380',
    handle: '+8801814856380',
    iconName: 'MessageSquare',
    colorClass: 'border-emerald-500/30 text-emerald-400 group-hover:border-emerald-400/80 group-hover:bg-emerald-500/10'
  },
  {
    name: 'Discord',
    url: 'https://discord.gg/editedbyelite',
    handle: 'mdmehedihassan_01',
    iconName: 'Server',
    colorClass: 'border-indigo-500/30 text-indigo-400 group-hover:border-indigo-400/80 group-hover:bg-indigo-500/10'
  },
  {
    name: 'Email',
    url: 'mailto:business0161030@gmail.com',
    handle: 'business0161030@gmail.com',
    iconName: 'Mail',
    colorClass: 'border-amber-500/30 text-amber-400 group-hover:border-amber-400/80 group-hover:bg-amber-500/10'
  },
  {
    name: 'YouTube',
    url: 'https://youtube.com/c/eliteditorshowcase',
    handle: 'Cinematic Cinema Studio',
    iconName: 'Youtube',
    colorClass: 'border-red-500/30 text-red-500 group-hover:border-red-400/80 group-hover:bg-red-500/10'
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/elite_cuts',
    handle: '@elite_cuts',
    iconName: 'Instagram',
    colorClass: 'border-pink-500/30 text-pink-400 group-hover:border-pink-400/80 group-hover:bg-pink-500/10'
  }
];
