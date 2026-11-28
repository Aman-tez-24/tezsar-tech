
export interface NavigationLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavigationGroup {
  label: string;
  href: string;
  links: NavigationLink[];
}

export const serviceNavigation: NavigationGroup = {
  label: "Services",
  href: "/services",
  links: [
    {
      label: "Web Development",
      href: "/services/web-development",
      description: "Modern websites and digital experiences.",
    },
    {
      label: "Software & Product Engineering",
      href: "/services/software-engineering",
      description: "Scalable software built around your needs.",
    },
    {
      label: "Mobile App Development",
      href: "/services/app-development",
      description: "Connected experiences across mobile devices.",
    },
    {
      label: "UI/UX Design",
      href: "/services/ui-ux-design",
      description: "Thoughtful interfaces and user experiences.",
    },
    {
      label: "AI & Intelligent Automation",
      href: "/services/ai-automation",
      description: "Smarter workflows and intelligent solutions.",
    },
    {
      label: "Cloud & Infrastructure",
      href: "/services/cloud-infrastructure",
      description: "Reliable foundations for digital growth.",
    },
  ],
};

export const aboutNavigation: NavigationGroup = {
  label: "About",
  href: "/about",
  links: [
    {
      label: "About Us",
      href: "/about",
      description: "Get to know TezSar Technology.",
    },
    {
      label: "Our Process",
      href: "/process",
      description: "How we turn ideas into outcomes.",
    },
  ],
};

export const mainNavigation: NavigationLink[] = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export const footerNavigation = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Process", href: "/process" },
    { label: "Our Work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ],
  services: serviceNavigation.links,
  resources: [
    { label: "Get Started", href: "/get-started" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};
