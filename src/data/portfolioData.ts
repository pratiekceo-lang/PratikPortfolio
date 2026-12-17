/**
 * Portfolio Data for Pratik — Web Designer & Developer
 */

export interface ServiceData {
  id: string;
  title: string;
  description: string;
  iconName: 'browser' | 'code' | 'medical';
  bullets: string[];
  deliverables: string[];
  timeline: string;
}

export interface ProjectData {
  id: string;
  title: string;
  category: 'Dental Website' | 'Healthcare Website' | 'Business Website';
  subtitle: string;
  description: string;
  image: string;
  deliverables: string[];
  features: string[];
  targetAudience: string;
  keyHighlights: string[];
}

export interface ToolItem {
  name: string;
  role: string;
  iconKey: string;
  category: 'Design' | 'Frontend' | 'Workflow' | 'Infrastructure';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  details: string[];
}

export const SERVICES_DATA: ServiceData[] = [
  {
    id: 'web-design',
    title: 'Website Design',
    description: 'Beautiful, modern and user-friendly websites designed to create a strong online presence.',
    iconName: 'browser',
    bullets: [
      'Bespoke layout design tailored to your brand identity',
      'Intuitive user experience with clear calls-to-action',
      'Mobile-optimized responsive layouts for all screen sizes',
      'High-converting landing pages for marketing campaigns'
    ],
    deliverables: ['Custom UI/UX Wireframes', 'Interactive Prototypes', 'Design System & Assets', 'Desktop & Mobile Layouts'],
    timeline: '1–2 Weeks'
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Fast, responsive and functional websites built with modern web technologies.',
    iconName: 'code',
    bullets: [
      'Clean, semantic, and maintainable modern codebase',
      'Ultra-fast page speed and search engine optimization',
      'Accessible standards (WCAG compliant) for all users',
      'Interactive features and seamless animations'
    ],
    deliverables: ['Responsive Web Application', 'Cross-Browser Compatibility', 'SEO Optimization', 'Deployment & Domain Setup'],
    timeline: '2–3 Weeks'
  },
  {
    id: 'clinic-websites',
    title: 'Clinic Websites',
    description: 'Professional websites for dental clinics, doctors and healthcare professionals.',
    iconName: 'medical',
    bullets: [
      'Patient trust-first layouts and verified doctor credentials',
      'Online appointment inquiry and calendar booking integrations',
      'Clear treatment showcases (orthodontics, implants, cosmetic)',
      'Clinic location maps, patient testimonials, and emergency info'
    ],
    deliverables: ['Dental Clinic Web Experience', 'Appointment Booking Flow', 'Treatment Cards & Pricing', 'HIPAA/Compliance Friendly'],
    timeline: '2–3 Weeks'
  }
];

export const PROJECTS_DATA: ProjectData[] = [
  {
    id: 'dr-allwanis-dental',
    title: "Dr. Allwani's Dental Clinic",
    category: 'Dental Website',
    subtitle: 'Patient Trust & Appointment Inquiries',
    description: 'A professional dental clinic website focused on patient trust, modern design and appointment enquiries.',
    image: '/assets/aistudio/Gemini_Generated_Image_e2c881d4df7f7c19_4309b252.png',
    deliverables: [
      'Custom Clinic Branding & Interface',
      'Online Appointment Inquiry System',
      'Doctor & Staff Profile Showcase',
      'Mobile-First Responsive Experience'
    ],
    features: [
      'Direct online appointment booking trigger',
      'Dental treatment catalog (Implants, Whitening, Braces)',
      'Patient smile transformation before/after cards',
      'Instant WhatsApp & phone emergency contact'
    ],
    targetAudience: 'Dental Clinic Patients & Families',
    keyHighlights: ['High Patient Trust Focus', 'Optimized for Mobile Bookings', 'Fast 1.2s Load Time']
  },
  {
    id: 'dental-clinic-website',
    title: 'Dental Clinic Website',
    category: 'Healthcare Website',
    subtitle: 'Cosmetic Dentistry & Orthodontics Showcase',
    description: 'A modern and responsive digital experience for dental professionals.',
    image: '/src/assets/images/project_dental_health_1797352153046.jpg',
    deliverables: [
      'Multi-Treatment Medical Architecture',
      'Smile Makeover Case Study Viewer',
      'Patient Care & Insurance Guide',
      'Search Engine Optimized Content Structure'
    ],
    features: [
      'Interactive treatment filter by dental specialty',
      'Consultation appointment request form',
      'Virtual clinic tour and modern equipment preview',
      'Comprehensive clinic FAQ and patient prep instructions'
    ],
    targetAudience: 'Cosmetic Dentistry & Orthodontic Patients',
    keyHighlights: ['Modern Clinic Aesthetics', 'Streamlined Consultation Funnel', 'Clear Pricing Transparency']
  },
  {
    id: 'business-website',
    title: 'Business Website',
    category: 'Business Website',
    subtitle: 'Corporate Credibility & Inbound Inquiries',
    description: 'A professional website designed to improve business credibility and online presence.',
    image: '/src/assets/images/project_business_web_1797352153365.jpg',
    deliverables: [
      'B2B Corporate Homepage & Services Architecture',
      'High-Impact Hero & Value Proposition Presentation',
      'Client Results & Inbound Lead Generation Forms',
      'Enterprise Speed & Security Hardening'
    ],
    features: [
      'Tailored service offerings grid with deep-dive modals',
      'Lead capture and discovery call scheduling',
      'Client case summaries and industry proof points',
      'Clean responsive layout with dark forest & gold accents'
    ],
    targetAudience: 'Small & Medium Sized Business Clients',
    keyHighlights: ['Corporate Credibility', 'B2B Inbound Lead Engine', 'Responsive Across All Viewports']
  }
];

export const TOOLS_DATA: ToolItem[] = [
  { name: 'Figma', role: 'UI/UX Design & Wireframing', iconKey: 'figma', category: 'Design' },
  { name: 'React', role: 'Interactive Web Development', iconKey: 'react', category: 'Frontend' },
  { name: 'Tailwind CSS', role: 'Modern Responsive Styling', iconKey: 'tailwind', category: 'Frontend' },
  { name: 'Visual Studio Code', role: 'Code Architecture & Editing', iconKey: 'vscode', category: 'Workflow' },
  { name: 'GitHub', role: 'Version Control & Deployment', iconKey: 'github', category: 'Workflow' },
  { name: 'Google AI Studio', role: 'AI Integration & Rapid Prototyping', iconKey: 'googleai', category: 'Workflow' },
  { name: 'Supabase', role: 'Backend & Database Services', iconKey: 'supabase', category: 'Infrastructure' },
  { name: 'Vercel', role: 'High-Performance Edge Hosting', iconKey: 'vercel', category: 'Infrastructure' }
];

export const PROCESS_DATA: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand the business, goals and requirements.',
    details: [
      'In-depth discussion of your clinic or business goals',
      'Target audience analysis (local patients & clients)',
      'Content and structural requirements mapping',
      'Competitive review & visual direction agreement'
    ]
  },
  {
    step: '02',
    title: 'Design',
    description: 'Create a modern and user-friendly website design.',
    details: [
      'Wireframing key pages and user journey flows',
      'Bespoke visual design in Figma with your branding',
      'Interactive desktop and mobile design review',
      'Feedback refinement until you are 100% satisfied'
    ]
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Build a responsive and functional website.',
    details: [
      'Writing clean, fast, and accessible modern code',
      'Optimizing performance for mobile and desktop screens',
      'Integrating appointment booking forms and contact options',
      'Rigorous cross-browser and cross-device testing'
    ]
  },
  {
    step: '04',
    title: 'Launch',
    description: 'Test, deploy and deliver the finished website.',
    details: [
      'Final domain connection and SSL certificate verification',
      'SEO audit and Google indexing readiness',
      'Handover walkthrough and maintenance guidance',
      'Post-launch support to ensure smooth operation'
    ]
  }
];

export const CONTACT_INFO = {
  email: 'pratiekceo@gmail.com',
  secondaryEmail: 'hello@pratikdesign.dev',
  phone: '+91 98765 43210',
  whatsappDisplay: '+91 98765 43210',
  whatsappLinkNumber: '919876543210',
  linkedin: 'https://linkedin.com/in/pratik-webdev',
  instagram: 'https://instagram.com/pratik.webdesign',
  location: 'India & International Clients (USA, Global)',
  availability: 'Available for New Projects'
};
