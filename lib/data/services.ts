
export interface Service {
  id: string;
  title: string;
  shortTitle: string;
  slug: string;
  href: string;
  category: string;
  description: string;
  overview: string;
  capabilities: string[];
  technologies: string[];
  outcomes: string[];
}

export const services: Service[] = [
  {
    id: "web-development",
    title: "Web Development",
    shortTitle: "Web Development",
    slug: "web-development",
    href: "/services/web-development",
    category: "DIGITAL EXPERIENCES",
    description:
      "High-performance websites and digital platforms designed to strengthen your online presence.",
    overview:
      "We design and develop modern web experiences that combine thoughtful interfaces, reliable engineering and performance. From business websites to complex web applications, we build digital platforms around your goals.",
    capabilities: [
      "Business and corporate websites",
      "Custom web applications",
      "E-commerce development",
      "Landing pages and campaign websites",
      "Website redesign and optimization",
      "CMS integration",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Modern CSS",
    ],
    outcomes: [
      "A stronger digital presence",
      "Improved user experience",
      "Responsive experiences across devices",
      "Maintainable and scalable architecture",
    ],
  },
  {
    id: "software-engineering",
    title: "Software & Product Engineering",
    shortTitle: "Software Engineering",
    slug: "software-engineering",
    href: "/services/software-engineering",
    category: "ENGINEERED SOLUTIONS",
    description:
      "Custom software and digital products engineered to solve practical business challenges.",
    overview:
      "We turn business requirements into dependable software. Our approach combines product thinking, structured engineering and practical technology choices to create solutions that can evolve with your business.",
    capabilities: [
      "Custom software development",
      "SaaS product development",
      "API development and integration",
      "Database architecture",
      "Internal business applications",
      "Product modernization",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Python",
      "Java",
      "PostgreSQL",
    ],
    outcomes: [
      "Software aligned with business needs",
      "Streamlined operations",
      "Reliable application architecture",
      "Room for future product growth",
    ],
  },
  {
    id: "app-development",
    title: "Mobile App Development",
    shortTitle: "App Development",
    slug: "app-development",
    href: "/services/app-development",
    category: "CONNECTED PRODUCTS",
    description:
      "Mobile applications that make digital services accessible, useful and intuitive.",
    overview:
      "We create mobile experiences that help businesses connect with their customers and teams. From planning and interface design to development and integration, we focus on usability and dependable functionality.",
    capabilities: [
      "Android application development",
      "Cross-platform applications",
      "Mobile UI implementation",
      "Backend and API integration",
      "Authentication and user management",
      "Application maintenance",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "React Native",
      "Firebase",
      "REST APIs",
      "Node.js",
    ],
    outcomes: [
      "Accessible mobile experiences",
      "Consistent user journeys",
      "Connected digital services",
      "Maintainable mobile applications",
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    slug: "ui-ux-design",
    href: "/services/ui-ux-design",
    category: "DESIGN & EXPERIENCE",
    description:
      "Purposeful digital interfaces that make complex interactions feel simple.",
    overview:
      "We approach design as a balance of clarity, usability and visual identity. By understanding users and business objectives, we shape digital experiences that are intuitive, consistent and engaging.",
    capabilities: [
      "User interface design",
      "User experience design",
      "Wireframing and prototyping",
      "Website and app redesign",
      "Design systems",
      "Responsive interface design",
    ],
    technologies: [
      "Figma",
      "Design systems",
      "Prototyping",
      "Responsive design",
      "Interaction design",
    ],
    outcomes: [
      "Clearer user journeys",
      "Consistent visual language",
      "Improved usability",
      "Development-ready design systems",
    ],
  },
  {
    id: "ai-automation",
    title: "AI & Intelligent Automation",
    shortTitle: "AI & Automation",
    slug: "ai-automation",
    href: "/services/ai-automation",
    category: "INTELLIGENT TECHNOLOGY",
    description:
      "Practical intelligent systems and automation that help reduce repetitive work.",
    overview:
      "We explore and implement intelligent technology where it creates meaningful value. From workflow automation to AI-powered application features, our focus is on practical use cases and responsible implementation.",
    capabilities: [
      "AI-powered application features",
      "Workflow automation",
      "Intelligent data processing",
      "Conversational interfaces",
      "Document processing solutions",
      "AI service integration",
    ],
    technologies: [
      "Python",
      "Machine Learning",
      "LLM APIs",
      "Node.js",
      "REST APIs",
      "Data Processing",
    ],
    outcomes: [
      "Reduced repetitive tasks",
      "More efficient workflows",
      "Better access to information",
      "Technology aligned with real use cases",
    ],
  },
  {
    id: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    shortTitle: "Cloud & Infrastructure",
    slug: "cloud-infrastructure",
    href: "/services/cloud-infrastructure",
    category: "DIGITAL FOUNDATIONS",
    description:
      "Dependable deployment and infrastructure foundations for modern digital products.",
    overview:
      "We help establish the technical foundations behind digital products. From deployment and hosting to backend services and integrations, we focus on reliability, maintainability and operational clarity.",
    capabilities: [
      "Cloud deployment",
      "Application hosting",
      "Backend infrastructure",
      "Database setup and integration",
      "Third-party service integration",
      "Performance and deployment optimization",
    ],
    technologies: [
      "Vercel",
      "Firebase",
      "Supabase",
      "PostgreSQL",
      "Cloudflare",
      "GitHub",
    ],
    outcomes: [
      "Reliable deployment workflows",
      "Connected backend services",
      "Maintainable infrastructure",
      "A foundation for future growth",
    ],
  },
];

export const getServiceBySlug = (slug: string): Service | undefined => {
  return services.find((service) => service.slug === slug);
};
