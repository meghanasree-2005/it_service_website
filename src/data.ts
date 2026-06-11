import { ServiceItem, ProjectItem, TestimonialItem, BlogPostItem, ProcessStep, TechnologyItem } from "./types";

export const HERO_METRICS = [
  { label: "Projects Delivered", value: 100, suffix: "+" },
  { label: "Happy Clients", value: 50, suffix: "+" },
  { label: "Years Experience", value: 5, suffix: "+" },
  { label: "Client Retention", value: 95, suffix: "%" }
];

export const CORE_VALUES = [
  {
    title: "Innovation",
    description: "Embracing cutting-edge technologies to engineer future-ready digital architectures."
  },
  {
    title: "Quality",
    description: "Upholding absolute standards of software performance, security, and aesthetics."
  },
  {
    title: "Reliability",
    description: "Engineered for 99.9% uptime and dependable digital workflow integrations."
  },
  {
    title: "Customer Success",
    description: "Aligning our technology engineering directly with measurable metrics of business growth."
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "web-dev",
    title: "Web Development",
    iconName: "Globe",
    shortDescription: "High-performance websites and custom web applications tailored for growth.",
    fullDescription: "We engineer enterprise-grade web experiences that are ultra-responsive, highly secure, and optimized for maximum organic discoverability and user monetization.",
    subServices: [
      { id: "wd-1", title: "Corporate Websites", description: "Bespoke digital headquarters showcasing your brand authority with seamless animations." },
      { id: "wd-2", title: "Custom Web Applications", description: "Scale-ready software engineered with React, NodeJS, and robust API endpoints." },
      { id: "wd-3", title: "E-commerce Development", description: "End-to-end commerce gateways optimized for fluid guest checkouts and cart conversions." },
      { id: "wd-4", title: "CMS Solutions", description: "Empower your content teams with custom Headless CMS or WordPress/Shopify models." },
      { id: "wd-5", title: "Website Maintenance", description: "Proactive speed audits, software updates, and rigorous vulnerability hot-patching." }
    ]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    iconName: "Megaphone",
    shortDescription: "Data-driven multi-channel marketing campaigns to amplify your reach.",
    fullDescription: "Our digital performance team designs highly targeted campaigns that maximize your spend efficiency (ROAS) and drive qualified marketing leads into your business funnel.",
    subServices: [
      { id: "dm-1", title: "SEO Optimization", description: "Surgical technical SEO, semantic structured data, and authoritative backlink funnels." },
      { id: "dm-2", title: "Social Media Marketing", description: "Organic audience building and paid amplify streams across Meta, LinkedIn, and YouTube." },
      { id: "dm-3", title: "Google Ads Management", description: "High-intent search, display, and performance-max campaigns built for conversion." },
      { id: "dm-4", title: "Content Marketing", description: "SEO-optimized articles, whitepapers, and micro-copy that direct visitor actions." },
      { id: "dm-5", title: "Email Marketing", description: "Automated user lifecycles, re-engagement drip funnels, and dynamic newsletter systems." }
    ]
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    iconName: "Figma",
    shortDescription: "Beautiful, responsive interfaces crafted for natural human interaction.",
    fullDescription: "We believe exceptional design is invisible. We perform systematic user research to map intuitive workflows, resulting in beautiful layouts that convert.",
    subServices: [
      { id: "ui-1", title: "Website Design", description: "Aesthetically striking layouts matching your exact corporate colors and brand books." },
      { id: "ui-2", title: "Mobile App Design", description: "Frictionless thumb-friendly design structures conforming to iOS and Android design systems." },
      { id: "ui-3", title: "User Research", description: "Rigorous quantitative surveys, heat-map reviews, and empathetic user-testing modules." },
      { id: "ui-4", title: "Wireframing", description: "Functional blueprinting to define structured informational hierachies early." },
      { id: "ui-5", title: "Prototyping", description: "High-fidelity interactive visual clickable mockups for real-world simulation." }
    ]
  },
  {
    id: "ecommerce-solutions",
    title: "E-commerce Solutions",
    iconName: "ShoppingCart",
    shortDescription: "Complete retail engineering designed to maximize conversion rates.",
    fullDescription: "We convert passive browsers into brand advocates using highly polished checkout structures, advanced search nodes, and intelligent upselling algorithms.",
    subServices: [
      { id: "ec-1", title: "Online Stores", description: "Full-scale custom Shopify, WooCommerce, or headless commerce storefronts." },
      { id: "ec-2", title: "Payment Integration", description: "Secure, global transaction systems incorporating Stripe, PayPal, and Apple Pay." },
      { id: "ec-3", title: "Product Management", description: "Intelligent inventory controls, variable-sku structures, and dynamic price systems." },
      { id: "ec-4", title: "Marketplace Development", description: "Multi-vendor systems with vendor payouts, custom commissions, and admin panels." }
    ]
  },
  {
    id: "branding-design",
    title: "Branding & Graphic Design",
    iconName: "Palette",
    shortDescription: "Striking brand identities and high-quality marketing collateral.",
    fullDescription: "We craft cohesive visual blueprints that express your underlying corporate mission. We establish strong, recognizable aesthetic benchmarks across all touchpoints.",
    subServices: [
      { id: "bg-1", title: "Logo Design", description: "Timeless vector logomarks optimized for app favicons up to giant billboard displays." },
      { id: "bg-2", title: "Brand Identity", description: "Comprehensive corporate guidelines, typography pairings, color systems, and templates." },
      { id: "bg-3", title: "Marketing Materials", description: "Social media design blocks, banners, business cards, and interactive pitch decks." },
      { id: "bg-4", title: "Creative Assets", description: "Beautiful custom SVG vectors, icons, and illustrations tailored for your IT suite." }
    ]
  },
  {
    id: "business-automation",
    title: "Business Automation",
    iconName: "Sliders",
    shortDescription: "Smarter automated operations that save time and reduce manual overhead.",
    fullDescription: "We eliminate your repetitive organizational bottlenecks. We write custom API logic to weave your platforms together, giving hours back to your operational managers.",
    subServices: [
      { id: "ba-1", title: "CRM Integration", description: "Centralized lead pipelines connecting Salesforce, HubSpot, or Zoho with your website." },
      { id: "ba-2", title: "Workflow Automation", description: "Automated data relays via Zapier, Make, or custom micro-script endpoints." },
      { id: "ba-3", title: "Custom Software Solutions", description: "Enterprise tools customized exactly to your proprietary corporate mechanics." },
      { id: "ba-4", title: "Analytics Dashboards", description: "Consolidated, clean data hubs displaying real-time business health indices." }
    ]
  }
];

export const REASONS_CHOOSE_US = [
  {
    title: "Experienced Professionals",
    description: "Our core consultants have over a decade of combined expertise delivering award-winning IT applications."
  },
  {
    title: "Customized Solutions",
    description: "No generic templates. Every script, outline, and layout is constructed exclusively to match your goals."
  },
  {
    title: "Affordable Pricing",
    description: "Fully transparent milestone budgets that ensure maximal value per dollar invested without hidden fees."
  },
  {
    title: "Latest Technologies",
    description: "We code using secure, lightweight stack architectures that ensure hyper-fast paint speeds and modular scaling."
  },
  {
    title: "Timely Delivery",
    description: "We run precise agile sprints, adhering to strict timeline coordinates and launching consistently on schedule."
  },
  {
    title: "Dedicated Support",
    description: "Ongoing SLA technical support, server health monitoring, and real-time support tickets for complete peace of mind."
  }
];

export const PORTFOLIO: ProjectItem[] = [
  {
    id: "proj-1",
    title: "Apex Cloud Enterprise",
    category: "Corporate",
    description: "A leading corporate enterprise website featuring immersive transitions, real-time service metrics, and elegant typography to position them as market leaders.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    technologies: ["React", "Framer Motion", "Tailwind CSS", "TypeScript"],
    client: "Apex Cloud Corp",
    year: "2025",
    results: "+140% Lead Generation, and 98% PageSpeed Score Improvement"
  },
  {
    id: "proj-2",
    title: "Aura Boutique Shop",
    category: "E-commerce",
    description: "Fully custom retail storefront for a high-end luxury fashion brand, engineered with an ultra-fast checkout process and instant search functionality.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    technologies: ["Shopify Headless", "Next.js", "Tailwind v4", "Stripe"],
    client: "Aura Luxury",
    year: "2025",
    results: "28% Increase in Average Order Value and 3.2s reduction in checkout lag"
  },
  {
    id: "proj-3",
    title: "Zenith Digital Launch",
    category: "Marketing",
    description: "Integrated performance marketing model and landing page structures that successfully amplified brand outreach and scaled search positioning.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
    technologies: ["Google Analytics 4", "Meta Lead Ads", "SEO Semantic Schema"],
    client: "Zenith Tech",
    year: "2026",
    results: "+240,000 Organic impressions and over 4,500 new verified sales leads"
  },
  {
    id: "proj-4",
    title: "Intellect ERP Portal",
    category: "Web Apps",
    description: "An elegant custom business automation system mapping human resource metrics, real-time analytics dashboards, and automatic invoicing relays.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    technologies: ["React Suite", "Node.js", "Express", "PostgreSQL"],
    client: "Intellect Global",
    year: "2025",
    results: "40 Hours saved per department per month by automated task cycles"
  },
  {
    id: "proj-5",
    title: "Vivid Organic Brand Studio",
    category: "Branding",
    description: "Complete visual rebranding and unified corporate guidelines, detailing vector logomarks, color sheets, and high-fidelity collateral patterns.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    technologies: ["Adobe Creative Suite", "Figma Design", "SVG Vectors"],
    client: "Vivid Organic Co.",
    year: "2024",
    results: "100% Brand identity alignment across all 12 global retail branches"
  },
  {
    id: "proj-6",
    title: "BioLife Health Platform",
    category: "Web Apps",
    description: "Highly secure healthcare administration software incorporating live booking systems, patient charts, and automated SMS appointment reminders.",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80",
    technologies: ["Next.js", "NodeJS", "Twilio API", "MongoDB"],
    client: "BioLife Healthcare",
    year: "2026",
    results: "Reduction of scheduling gaps by 72% and perfect compliance scoring"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "Consultation",
    description: "Uncovering your structural business goals, tech requirements, and project scope.",
    details: ["Requirement gathering session", "Feasibility analysis", "High-level concept framing"]
  },
  {
    step: 2,
    title: "Planning",
    description: "Constructing rigorous technical architectures, design mock scripts, and milestone timelines.",
    details: ["Detailed SRS documentation", "Agile sprint roadmap", "Cost & resource estimation"]
  },
  {
    step: 3,
    title: "Design",
    description: "Building striking user interfaces and user experience maps in Figma matching your brand.",
    details: ["Polished layout creation", "Interactive wireframing", "Iterative revision circles"]
  },
  {
    step: 4,
    title: "Development",
    description: "Converting static blueprints into responsive, type-safe, and light-weight software code.",
    details: ["Type-safe React coding", "Database schemas", "Fluid scroll animations"]
  },
  {
    step: 5,
    title: "Testing",
    description: "Subjecting the built platform to rigorous automated unit, performance, and security penetration checks.",
    details: ["Cross-browser testing", "PageSpeed optimization", "Vulnerability evaluation"]
  },
  {
    step: 6,
    title: "Launch & Support",
    description: "Deploying and managing server hosting with continuous health diagnostics and improvements.",
    details: ["99.9% Cloud deployment", "SLA helpdesk systems", "SEO indexing setup"]
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Rohan Sharma",
    role: "Chief Technology Officer",
    company: "Apex Cloud Enterprise",
    rating: 5,
    text: "The web development team at Mehak Solutions redesigned our enterprise digital portal from the ground up. Not only did they complete it weeks ahead of schedule, but our server payload speed dropped by 50% and client leads shot up by an unprecedented 140%. They are incredible engineers.",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "test-2",
    name: "Ananya Patel",
    role: "Founder & Creative Director",
    company: "Aura Boutique Shop",
    rating: 5,
    text: "We wanted a headless e-commerce store that could handle high-velocity drops safely. Mehak Solutions delivered a stunning Next.js platform integrated with Shopify and Stripe. Our average checkout speed is now under a second, leading directly to a 28% increase in catalog sales.",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "test-3",
    name: "Vikram Malhotra",
    role: "VP of Digital Marketing",
    company: "Zenith Systems",
    rating: 5,
    text: "Their digital marketing team understands deep performance metrics better than any agency we've ever met. They didn't just run ads; they restructured our search engine profiles and semantic data, resulting in over 240k positive impressions within three months. Exceptional ROI.",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "test-4",
    name: "Meera Fernandez",
    role: "Director of Operations",
    company: "Intellect Global",
    rating: 5,
    text: "Mehak Solutions built a bespoke operations dashboard that connected all our internal CRM pipelines automatically. By taking out several repetitive manual spreadsheet imports, they gave my team members back almost 40 hours of productivity every month. An absolute game changer.",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "test-5",
    name: "Arjun Verma",
    role: "Marketing Director",
    company: "Vivid Organic Co.",
    rating: 5,
    text: "Deciding to rebrand our organic health line was terrifying, but Mehak Solutions guided us gracefully through the entire process. The custom patterns, logos, and UI guidelines they generated feel premium, clean, and perfectly aligned with our target audience's core eco-friendly values.",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "test-6",
    name: "Sarah Jenkins",
    role: "Clinical Administrator",
    company: "BioLife Healthcare Group",
    rating: 5,
    text: "Healthcare software requires absolute precision, stringent database security, and reliable scheduling portals. Mehak Solutions lived up to every standard, writing perfect TypeScript schemas and setting up secure cloud portals that lowered booking gaps by an amazing 72%.",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export const TECHNOLOGIES: TechnologyItem[] = [
  { name: "HTML5", category: "Frontend", iconType: "html5" },
  { name: "CSS3", category: "Frontend", iconType: "css3" },
  { name: "JavaScript", category: "Frontend", iconType: "javascript" },
  { name: "React", category: "Frontend", iconType: "react" },
  { name: "Next.js", category: "Frontend", iconType: "nextjs" },
  { name: "Node.js", category: "Backend", iconType: "nodejs" },
  { name: "Python", category: "Backend", iconType: "python" },
  { name: "PHP", category: "Backend", iconType: "php" },
  { name: "WordPress", category: "E-commerce", iconType: "wordpress" },
  { name: "Shopify", category: "E-commerce", iconType: "shopify" },
  { name: "MySQL", category: "Database", iconType: "mysql" },
  { name: "MongoDB", category: "Database", iconType: "mongodb" },
  { name: "Google Analytics", category: "Marketing/Analytics", iconType: "googleanalytics" },
  { name: "Meta Ads", category: "Marketing/Analytics", iconType: "metaads" },
  { name: "Google Ads", category: "Marketing/Analytics", iconType: "googleads" }
];

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: "blog-1",
    title: "10 Crucial Web Development Trends Redefining 2026",
    excerpt: "From interactive reactive grids to advanced headless e-commerce architectures, learn what technical strategies will dominate the web this year.",
    content: "The landscape of web development has shifted. Traditional monolithic architectures are rapidly being decoupled in favor of Headless CMSs and lightening-fast React frameworks. Server-side rendering combined with incremental static regeneration is no longer a luxury—it is a baseline necessity to index highly on search engines and deliver a bounce-proof interactive experience. In this guide, we dive deep into edge rendering routers, native CSS variables nesting, and automated component optimizations.",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=600&q=80",
    date: "June 08, 2026",
    author: "Pradeep Mehak",
    readTime: "5 min read",
    tags: ["Development", "React", "Tech Trends"]
  },
  {
    id: "blog-2",
    title: "Maximizing ROI: High-Impact Digital Marketing Strategies",
    excerpt: "Stop wasting money on hollow display impressions. Discover how to build high-converting semantic search paths and target user-intent.",
    content: "In 2026, audience attention is fragmented across several major hubs. Building an effective growth model requires a seamless multi-channel workflow that prioritizes user intent over raw impressions. Learn why performance-max marketing campaigns, semantic query optimization, and triggered contextual hyper-personalization are out-performing legacy search layouts, yielding twice the conversion with a significantly lower cost per lead (CPL).",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    date: "May 24, 2026",
    author: "Riya Kapoor",
    readTime: "7 min read",
    tags: ["Marketing", "Growth", "Advertising"]
  },
  {
    id: "blog-3",
    title: "The Ultimate Technical SEO Roadmap for Modern Applications",
    excerpt: "Demystifying Google's Core Web Vitals, rich structural schema markup, and headless crawler configurations for the absolute top rankings.",
    content: "Beautiful design is only valuable when users can discover it naturally. Google's algorithms continue to prioritize user experience metrics—specifically focusing on Cumulative Layout Shift (CLS) and Largest Contentful Paint (LCP). We provide an absolute technical roadmap for optimizing asset streams, configuring semantic schema formats natively inside your React headers, and establishing solid cross-linking hubs.",
    image: "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?auto=format&fit=crop&w=600&q=80",
    date: "April 15, 2026",
    author: "Amit Sen",
    readTime: "6 min read",
    tags: ["SEO", "Search Engine", "Web Performance"]
  }
];

export const FAQS = [
  {
    question: "What types of services does Mehak Solutions specialize in?",
    answer: "We specialize in end-to-end IT services, specifically high-performance Web Development, SEO, Digital Marketing, custom UI/UX design, E-commerce development, and advanced Business Workflow Automation."
  },
  {
    question: "Do you build fully custom applications, or do you use ready-made templates?",
    answer: "We engineer everything entirely custom from the ground up tailored to your brand goals. This ensures your code is clean, light, secure, and has zero bloated styles or security hazards, loading virtually instantly."
  },
  {
    question: "How long does a typical custom web application take to complete?",
    answer: "A standard corporate web platform usually scales between 4 to 6 weeks. High-velocity custom web applications or headless e-commerce structures take about 8 to 12 weeks, broken into clear visual milestones."
  },
  {
    question: "What technology stack do you use most frequently?",
    answer: "For frontends, we lean into modern frameworks like React, Next.js, and Tailwind CSS. For backend databases and APIs, we use Node.js, Express, PostgreSQL, MongoDB, and secure cloud ecosystems."
  },
  {
    question: "Do you offer post-launch maintenance and technical support?",
    answer: "Absolutely. We provide dedicated SLA maintenance plans, monthly speed and performance reviews, daily server backups, security monitoring, and continuous content updates."
  }
];
