import heroDesignerImg from '../assets/images/hero_designer_desk_1790094294753.jpg';
import bloomStudioImg from '../assets/images/bloom_studio_project_1790094310022.jpg';
import maisonDigitalImg from '../assets/images/maison_digital_project_1790094322825.jpg';
import novaDashboardImg from '../assets/images/nova_dashboard_project_1790094335866.jpg';
import clientPortraitImg from '../assets/images/client_portrait_sophia_1790094348436.jpg';
import studioSwatchImg from '../assets/images/studio_detail_swatch_1790094362156.jpg';

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  tags: string[];
  description: string;
  fullOverview: string;
  deliverables: string[];
  timeline: string;
  year: string;
  image: string;
  palette: string[];
  results: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  iconName: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  timeline: string;
}

export const studioImages = {
  hero: heroDesignerImg,
  bloomStudio: bloomStudioImg,
  maisonDigital: maisonDigitalImg,
  novaDashboard: novaDashboardImg,
  clientPortrait: clientPortraitImg,
  studioSwatch: studioSwatchImg,
};

export const headerNavigationLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Contact Us', href: '#contact' },
];

export const navigationLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Work', href: '#work' },
  { name: 'Process', href: '#process' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Contact Us', href: '#contact' },
];

export const servicesData: Service[] = [
  {
    id: 'custom-frontend',
    number: '01',
    title: 'Custom Website Development',
    shortDesc: 'Hand-coded, responsive custom websites engineered around your exact goals and audience.',
    fullDesc: 'Every website is built from the ground up with clean, modern code—never generic page builders or rigid themes. We focus on smooth navigation, visual polish, and reliable cross-device performance.',
    deliverables: ['100% Custom Codebase', 'Responsive Layout System', 'Interactive Components', 'Clean Semantic Markup'],
    iconName: 'Code',
  },
  {
    id: 'responsive-web-apps',
    number: '02',
    title: 'Responsive Web Architecture',
    shortDesc: 'Mobile-first custom web interfaces engineered for clarity and speed on every screen.',
    fullDesc: 'From smartphones to wide desktop monitors, we structure responsive breakpoints, fluid grids, and accessible interactive controls so every visitor enjoys a seamless browsing experience.',
    deliverables: ['Mobile-First Breakpoints', 'Fluid Grid Architecture', 'Accessible Controls (WCAG)', 'Smooth Transitions'],
    iconName: 'Layout',
  },
  {
    id: 'bespoke-business-sites',
    number: '03',
    title: 'Tailored Business Websites',
    shortDesc: 'Purpose-built custom websites that present your work clearly and convert visitors into inquiries.',
    fullDesc: 'We build streamlined custom websites featuring validated inquiry forms, interactive showcase modals, and structured content flows tailored specifically to your business.',
    deliverables: ['Custom Page Architecture', 'Validated Lead Forms', 'Interactive Showcase Views', 'Modular React & TypeScript'],
    iconName: 'Sparkles',
  },
  {
    id: 'performance-seo',
    number: '04',
    title: 'Speed & Technical SEO Code',
    shortDesc: 'Fast-loading, search-friendly custom website builds optimized for modern web standards.',
    fullDesc: 'Clean asset loading, structured metadata, lightweight animations, and semantic HTML come standard in every Custom Website Development build so your site loads rapidly and stays index-ready.',
    deliverables: ['Fast Core Web Vitals', 'Search-Ready HTML Structure', 'Optimized Asset Delivery', 'Maintainable Code'],
    iconName: 'Palette',
  },
];

export const projectsData: Project[] = [
  {
    id: 'bloom-studio',
    number: '01',
    title: 'Bloom Studio',
    tagline: 'Custom Website Development & Online Storefront',
    category: 'Custom Website Development',
    tags: ['Custom Website', 'Responsive UI', 'Frontend Code'],
    description: 'A serene, custom-coded digital flagship built with responsive product storytelling and smooth interactive transitions.',
    fullOverview: 'Bloom Studio needed a custom-built website that captured the calm beauty of their botanical catalog with zero template bloat. We engineered a fast, responsive web architecture featuring clean typography, fluid hover states, and an intuitive browsing flow.',
    deliverables: ['Custom Frontend Build', 'Responsive Mobile & Desktop Views', 'Interactive Product Showcase', 'Performance Optimization'],
    timeline: '5 Weeks',
    year: '2026',
    image: bloomStudioImg,
    palette: ['#FFF9F8', '#F7C8D3', '#9E2A4B', '#292326'],
    results: '+140% Engagement on product pages with sub-second page transitions.',
  },
  {
    id: 'maison-digital',
    number: '02',
    title: 'Maison Digital',
    tagline: 'Custom E-Commerce Web Application',
    category: 'Custom Website Development',
    tags: ['Custom Website', 'Web Engineering', 'Mobile-First'],
    description: 'Bespoke online shopping website engineered for tactile lookbook browsing and frictionless mobile checkout.',
    fullOverview: 'For Maison Digital, the goal was to build a fast, custom website that feels effortless on both phones and laptops. We coded an interactive seasonal lookbook, instant client-side filtering, and a streamlined checkout flow.',
    deliverables: ['Modular Component Library', 'Interactive Lookbook Grid', 'Mobile-First Checkout Flow', 'Clean Semantic HTML'],
    timeline: '6 Weeks',
    year: '2026',
    image: maisonDigitalImg,
    palette: ['#FFFBF9', '#FCE5E9', '#831D3D', '#3A3236'],
    results: '2.4x Conversion uplift on mobile devices following custom launch.',
  },
  {
    id: 'nova-dashboard',
    number: '03',
    title: 'Nova Dashboard',
    tagline: 'Custom Web Platform & Client Portal',
    category: 'Custom Website Development',
    tags: ['Custom Web App', 'React & TypeScript', 'Clean Architecture'],
    description: 'Clean, calming custom web workspace built to visualize growth metrics and client pipelines without visual noise.',
    fullOverview: 'Nova wanted to replace cluttered legacy tools with a fast, custom-developed web portal. We built a responsive, modular interface using React and TypeScript with readable insight cards and smooth state transitions.',
    deliverables: ['Custom React Web App', 'Reusable UI Component System', 'Responsive Data Views', 'Clean Light Theme Code'],
    timeline: '8 Weeks',
    year: '2025',
    image: novaDashboardImg,
    palette: ['#FFFFFF', '#F7C8D3', '#756B70', '#292326'],
    results: '98% Client satisfaction rating and 40% faster onboarding.',
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    subtitle: 'Goals & Requirements',
    description: 'We review your business objectives, target audience, content structure, and functional needs for your custom website.',
    timeline: 'Week 1',
  },
  {
    number: '02',
    title: 'Plan',
    subtitle: 'Site Architecture',
    description: 'We map user journeys, organize page hierarchy, and structure responsive layouts for mobile and desktop clarity.',
    timeline: 'Week 2',
  },
  {
    number: '03',
    title: 'Build',
    subtitle: 'Custom Development',
    description: 'We hand-code your website using clean HTML, Tailwind CSS, React, and TypeScript with smooth, intentional interactions.',
    timeline: 'Weeks 3–4',
  },
  {
    number: '04',
    title: 'Launch',
    subtitle: 'Test, Polish & Deploy',
    description: 'We audit loading speed, mobile responsiveness, accessibility, and SEO tags before launching smoothly.',
    timeline: 'Weeks 5–6',
  },
];

export const whyUsPoints = [
  {
    title: '100% Custom Code',
    description: 'No cookie-cutter templates or bloated builders. Every page is cleanly coded around your exact requirements.',
    iconName: 'Compass',
  },
  {
    title: 'Clean Visual Structure',
    description: 'Balanced whitespace, warm blush tones, and crisp typography make your custom website memorable and easy to read.',
    iconName: 'Feather',
  },
  {
    title: 'Mobile & Laptop Ready',
    description: 'From compact smartphones to wide desktop screens, every button, menu, and layout adapts smoothly.',
    iconName: 'Smartphone',
  },
  {
    title: 'Fast & Detail-Focused',
    description: 'We fine-tune load performance, clean semantic tags, and smooth micro-interactions for a polished user experience.',
    iconName: 'Eye',
  },
];

export const studioStats = [
  { value: '30+', label: 'Custom Websites Built' },
  { value: '100%', label: 'Hand-Coded & Responsive' },
  { value: 'Fast', label: 'Speed & SEO Focused' },
];

export const primaryTestimonial = {
  quote:
    'Working with the studio made the whole process feel simple. Our custom website loads fast, feels effortless on mobile and desktop, and represents us properly.',
  author: 'Sophia Laurent',
  role: 'Founder & Director',
  company: "Maison L'Art",
  rating: 5,
  impact: '185% Increase in qualified website inquiries',
  image: clientPortraitImg,
};
