import { CurriculumPhase, WorkshopFeature, FAQItem, Testimonial } from './types';

export const WORKSHOP_META = {
  brand: 'EDUNURA',
  titleLine1: 'AI',
  titleLine2: 'DESIGN',
  titleLine3: 'MASTERY',
  date: 'JULY 11, 2026',
  dateShort: 'JULY 11TH',
  time: '7:00 PM IST (90 MIN INTENSIVE)',
  duration: '90',
  durationUnit: 'MIN',
  capacity: '50',
  capacityUnit: 'SLOTS',
  spotsRemaining: 12,
  priceINR: '₹499',
  originalPriceINR: '₹4,999',
  discountPercentage: '90% OFF',
  tagline: 'An exclusive intensive session bridging the gap between human creativity and generative intelligence.',
};

export const CURRICULUM_PHASES: CurriculumPhase[] = [
  {
    id: 'phase-1',
    number: '01',
    title: 'Phase One',
    subtitle: 'Generative Prompt Engineering for High-End Graphics & UI',
    description: 'Deconstruct commercial aesthetics. Learn multi-parameter prompting in Midjourney v6 & Flux to generate pixel-perfect brand identities, UI hero visuals, and hyper-realistic editorial fashion imagery without AI artifacts.',
    tools: ['Midjourney v6.1', 'Flux.1 Pro', 'Magnific AI', 'Figma AI'],
    duration: '35 MIN',
  },
  {
    id: 'phase-2',
    number: '02',
    title: 'Phase Two',
    subtitle: 'AI Video Workflows: From Static Concepts to Cinematic Motion',
    description: 'Master camera control, physics consistency, and character continuity. Turn static design assets into breathtaking 4K 60fps cinematic commercials using state-of-the-art video diffusion models.',
    tools: ['Runway Gen-3 Alpha', 'Luma Dream Machine', 'Kling AI', 'Topaz Video AI'],
    duration: '35 MIN',
  },
  {
    id: 'phase-3',
    number: '03',
    title: 'Phase Three',
    subtitle: 'Commercial Monetization & Client Workflow Integration',
    description: 'How to charge premium rates ($2k-$10k) for AI creative direction. Learn how to package AI assets for high-ticket clients, legal copyright clarity, and instant workflow automation blueprints.',
    tools: ['Client Pitch Templates', 'Workflow Frameworks', 'Pricing Strategies'],
    duration: '20 MIN',
  },
];

export const WORKSHOP_FEATURES: WorkshopFeature[] = [
  {
    id: 'feat-1',
    title: 'Zero Stock Photography',
    category: 'Commercial Production',
    description: 'Generate bespoke 8K product photography with exact studio lighting, focal lengths, and reflection mapping in under 45 seconds.',
    iconName: 'Camera',
  },
  {
    id: 'feat-2',
    title: 'Cinematic Motion Graphics',
    category: 'AI Video Production',
    description: 'Transform storyboards into dynamic cinematic trailers with seamless scene transitions and custom AI voiceovers.',
    iconName: 'Film',
  },
  {
    id: 'feat-3',
    title: 'Precision Brand Consistency',
    category: 'Design Systems',
    description: 'Learn character reference codes and style weight parameters to maintain 100% brand aesthetic across 100+ campaign deliverables.',
    iconName: 'Layers',
  },
  {
    id: 'feat-4',
    title: 'Lifetime Workshop Access',
    category: 'Deliverables Included',
    description: 'Receive full access to the high-quality session recording, exclusive WhatsApp community, and client contract boilerplates.',
    iconName: 'DownloadCloud',
  },
];

export const MENTOR_INFO = {
  name: 'T Ram Rathan Reddy',
  role: 'Co-founder of Vollywide Media',
  bio: 'Co-founder of Vollywide Media. Worked for various top brands, bringing years of experience in high-end commercial media production. Transitioned visual workflows to generative AI pipelines and directed AI campaigns.',
  credentials: [
    'Co-founder of Vollywide Media',
    'Directed Campaigns for Various Brands',
    'Creative Workflow Pioneer',
  ],
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80', // Editorial high contrast portrait
};

export const FAQ_LIST: FAQItem[] = [
  {
    question: 'Do I need prior experience with AI tools or advanced GPUs?',
    answer: 'No prior AI coding or advanced hardware is needed. All tools demonstrated (Midjourney, Runway, Luma) run completely in standard web browsers. Basic graphic design understanding is helpful but not required.',
  },
  {
    question: 'Why should I join this workshop?',
    answer: 'Join 25+ creators in mastering high-end generative AI production. You will unlock the exact workflows and prompt engineering secrets to produce agency-grade graphics and cinematic video. The value you get from this single session will elevate your creative output and monetization potential indefinitely.',
  },
  {
    question: 'Will I get access to a session recording if I miss the live call?',
    answer: 'Yes! A high-quality video recording of the entire session will be provided to all registered attendees. You will receive lifetime access to the replay, audio transcript, and session resources within 12 hours of completion.',
  },
  {
    question: 'What specific deliverables do I get upon registering?',
    answer: 'You get instant calendar invites, access to the exclusive Edunura WhatsApp Community, live Q&A priority with Arjun Vance, and lifetime access to the workshop recording.',
  },
  {
    question: 'How does the secure payment and ticket verification work?',
    answer: 'Clicking "Reserve My Spot" opens our encrypted checkout. Upon successful payment of ₹499, you immediately receive a unique Edunura Digital Access Pass with QR code and direct live stream coordinates.',
  },
];

export const MARQUEE_ITEMS = [
  'Limited Space Only',
  '90 Minute Advanced Session',
  'Exclusive Edunura Workshop',
  'July 11th Live Stream',
  '₹499 Investment Lock',
  'AI Graphic Design & Video Mastery',
  'Midjourney v6 & Runway Gen-3',
  'Members Only Access',
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sneha Reddy',
    role: 'Art Director, Hyderabad',
    content: '"This workshop completely rewired how I approach commercial campaigns. The Midjourney workflow alone saved me weeks of production time on my last project."',
    avatarUrl: 'https://ui-avatars.com/api/?name=Sneha+Reddy&background=FF6B00&color=fff&bold=true'
  },
  {
    id: 't2',
    name: 'Aditya Rao',
    role: 'Motion Designer, HITEC City',
    content: '"The cinematic video modules were mind-blowing. Converting static AI images into fluid 60fps commercials using Runway is going to double my freelance rates."',
    avatarUrl: 'https://ui-avatars.com/api/?name=Aditya+Rao&background=FF6B00&color=fff&bold=true'
  },
  {
    id: 't3',
    name: 'Kavya Sharma',
    role: 'Creative Agency Founder, Jubilee Hills',
    content: '"I sent my entire design team to this intensive. The resources and workflow frameworks gave us a unified AI system we deployed the very next morning."',
    avatarUrl: 'https://ui-avatars.com/api/?name=Kavya+Sharma&background=FF6B00&color=fff&bold=true'
  },
  {
    id: 't4',
    name: 'Vikram Goud',
    role: 'Freelance Illustrator, Banjara Hills',
    content: '"Finally, a class that strips away the fluff. Pure execution, high-end aesthetics, and practical monetization strategies for AI art."',
    avatarUrl: 'https://ui-avatars.com/api/?name=Vikram+Goud&background=FF6B00&color=fff&bold=true'
  },
  {
    id: 't5',
    name: 'Anjali Desai',
    role: 'UI/UX Designer, Madhapur',
    content: '"The precision I can achieve with Flux.1 now is incredible. The techniques for maintaining brand consistency changed how I deliver mockups entirely."',
    avatarUrl: 'https://ui-avatars.com/api/?name=Anjali+Desai&background=FF6B00&color=fff&bold=true'
  }
];
