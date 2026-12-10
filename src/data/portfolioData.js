import shoosePreview from '../assets/project-shoose.svg'
import stradaPreview from '../assets/project-strada.svg'
import shopwisePreview from '../assets/project-shopwise.svg'

export const PERSONAL_INFO = {
  initials: 'RD',
  name: 'Rinkal Dholariya',
  role: 'Frontend Web Developer | Shopify Developer',
  location: 'Ahmedabad, Gujarat, India',
  experience: '6 Months',
  githubUrl: 'https://github.com/rkranpariya',
  githubHandle: '@rkranpariya',
  resumePath: '/Rinkal_Dholariya_Resume.pdf',
  heroDescription:
    'I build modern, responsive and user-friendly websites using React.js, JavaScript and Shopify Liquid.',
  aboutSummary:
    'I am a passionate Frontend Web Developer and Shopify Developer based in Ahmedabad, Gujarat, India, with 6 months of hands-on experience building responsive websites and e-commerce projects. I enjoy turning clean UI designs into fast, accessible, and interactive web experiences.',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const ANIMATED_ROLES = ['Frontend Developer', 'Shopify Developer']

export const SKILLS = [
  {
    name: 'HTML5',
    category: 'Markup & Semantics',
    description: 'Accessible, SEO-ready semantic document structures.',
    accent: 'from-orange-50 to-rose-50 border-orange-200 text-orange-600',
    glow: 'group-hover:shadow-orange-500/15',
  },
  {
    name: 'CSS3',
    category: 'Styling & Layout',
    description: 'Responsive Flexbox, Grid, animations, and modern CSS.',
    accent: 'from-sky-50 to-blue-50 border-sky-200 text-sky-600',
    glow: 'group-hover:shadow-sky-500/15',
  },
  {
    name: 'JavaScript',
    category: 'Core Language',
    description: 'Interactive DOM logic, ES6+ syntax, and clean state handling.',
    accent: 'from-amber-50 to-yellow-50 border-amber-200 text-amber-600',
    glow: 'group-hover:shadow-amber-500/15',
  },
  {
    name: 'React.js',
    category: 'UI Library',
    description: 'Reusable component architecture and responsive web apps.',
    accent: 'from-cyan-50 to-teal-50 border-cyan-200 text-cyan-700',
    glow: 'group-hover:shadow-cyan-500/15',
  },
  {
    name: 'Bootstrap',
    category: 'CSS Framework',
    description: 'Rapid responsive grids and consistent UI components.',
    accent: 'from-indigo-50 to-violet-50 border-indigo-200 text-indigo-600',
    glow: 'group-hover:shadow-indigo-500/15',
  },
  {
    name: 'Tailwind CSS',
    category: 'Utility-First CSS',
    description: 'Custom design systems, editorial themes, and sleek UI craft.',
    accent: 'from-teal-50 to-emerald-50 border-teal-200 text-teal-700',
    glow: 'group-hover:shadow-teal-500/15',
  },
  {
    name: 'Shopify Liquid',
    category: 'E-Commerce Templating',
    description: 'Custom storefront sections, dynamic templates, and theme styling.',
    accent: 'from-emerald-50 to-lime-50 border-emerald-200 text-emerald-700',
    glow: 'group-hover:shadow-emerald-500/15',
  },
]

export const EXPERIENCE_ITEMS = [
  {
    title: 'Frontend Web Development',
    duration: '6 Months Experience',
    location: 'Ahmedabad, Gujarat, India',
    summary:
      'Hands-on experience designing and developing responsive web interfaces and e-commerce storefronts with clean, maintainable frontend code.',
    highlights: [
      'Responsive website development across mobile, tablet, and desktop viewports.',
      'React.js component development with reusable UI architecture and smooth interactions.',
      'Shopify Liquid customization for tailored e-commerce storefront layouts and sections.',
      'Modern UI implementation using Tailwind CSS, Bootstrap, CSS3, and JavaScript.',
    ],
  },
]

export const PROJECTS = [
  {
    id: 'shoose',
    title: 'SHOOSE',
    subtitle: 'E-Commerce Footwear Storefront',
    description: 'Responsive shoe e-commerce website.',
    details:
      'A modern, responsive footwear e-commerce web project built with structured product showcases, size selection interfaces, and mobile-first navigation.',
    image: shoosePreview,
    accentClass: 'bg-sky-50 border-sky-200 text-sky-700',
    topBarClass: 'from-cyan-400 via-sky-400 to-teal-400',
    glowClass: 'hover:shadow-sky-500/10',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    githubUrl: 'https://github.com/rkranpariya/shoose',
    viewproject: 'https://shoose-vssv.vercel.app/',
    highlights: [
      'Mobile-first responsive layout for seamless shopping across devices',
      'Clean product showcase with focused visual hierarchy',
      'Modern interactive storefront presentation',
    ],
  },
  {
    id: 'strada',
    title: 'STRADA',
    subtitle: 'Modern Responsive Web Project',
    description: 'Modern responsive website project.',
    details:
      'A sleek responsive website project focused on structured grid layouts, contemporary typography, and adaptive breakpoints for desktop, tablet, and mobile screens.',
    image: stradaPreview,
    accentClass: 'bg-teal-50 border-teal-200 text-teal-700',
    topBarClass: 'from-teal-400 via-emerald-400 to-cyan-400',
    glowClass: 'hover:shadow-teal-500/10',
    tags: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    githubUrl: 'https://github.com/rkranpariya/strada',
    viewproject: 'https://strada-puce.vercel.app/',
    highlights: [
      'Adaptive multi-column grid and clean section pacing',
      'Polished navigation and balanced visual typography',
      'Cross-device responsive layout behavior',
    ],
  },
  {
    id: 'shopwise',
    title: 'SHOPWISE',
    subtitle: 'Modern E-Commerce Experience',
    description: 'Modern e-commerce website project.',
    details:
      'An e-commerce website project crafted for intuitive product discovery, structured product cards, and a clean storefront experience.',
    image: shopwisePreview,
    accentClass: 'bg-indigo-50 border-indigo-200 text-indigo-700',
    topBarClass: 'from-sky-400 via-indigo-400 to-cyan-400',
    glowClass: 'hover:shadow-indigo-500/10',
    tags: ['React.js', 'Tailwind CSS', 'JavaScript', 'E-Commerce UI'],
    githubUrl: 'https://github.com/rkranpariya/shopwise',
    viewproject: 'https://shopwise-wcq4.vercel.app/',
    highlights: [
      'Product catalog layout designed for fast scanning',
      'Reusable UI cards with consistent spacing and contrast',
      'Modern storefront styling patterns',
    ],
  },
]
