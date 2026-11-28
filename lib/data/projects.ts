
export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  overview: string;
  image: string;
  services: string[];
  technologies: string[];
  challenge: string;
  approach: string;
  outcome: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "project-01",
    title: "Digital Business Platform",
    slug: "digital-business-platform",
    category: "WEB DEVELOPMENT",
    description:
      "A modern digital platform designed to strengthen a business's online presence.",
    overview:
      "A web experience focused on presenting services, communicating value and creating a clear path for customer engagement.",
    image: "/images/projects/project-01.jpg",
    services: ["Web Development", "UI/UX Design"],
    technologies: ["Next.js", "React", "TypeScript", "CSS"],
    challenge:
      "Create a structured digital presence that communicates a business's offerings clearly and makes it easy for visitors to take the next step.",
    approach:
      "Combine a considered visual system, responsive layouts and a clear content structure with a maintainable frontend architecture.",
    outcome:
      "A polished digital experience with a consistent interface and a foundation that can grow alongside the business.",
    featured: true,
  },
  {
    id: "project-02",
    title: "Intelligent Business Solution",
    slug: "intelligent-business-solution",
    category: "SOFTWARE ENGINEERING",
    description:
      "A software concept focused on simplifying workflows through connected digital tools.",
    overview:
      "A solution concept that brings application interfaces, data and automated processes together to address practical operational needs.",
    image: "/images/projects/project-02.jpg",
    services: ["Software Engineering", "AI & Automation"],
    technologies: ["Python", "TypeScript", "REST APIs", "PostgreSQL"],
    challenge:
      "Address repetitive operational tasks and fragmented information through a more connected software experience.",
    approach:
      "Identify the core workflow, structure the data and application layers, and develop features around clearly defined user needs.",
    outcome:
      "A modular solution concept designed to support more organized workflows and future feature expansion.",
    featured: true,
  },
  {
    id: "project-03",
    title: "Connected Mobile Experience",
    slug: "connected-mobile-experience",
    category: "PRODUCT DEVELOPMENT",
    description:
      "A mobile product concept built around accessible features and intuitive interactions.",
    overview:
      "A mobile experience designed to make essential product features accessible through a consistent interface and connected services.",
    image: "/images/projects/project-03.jpg",
    services: ["Mobile App Development", "UI/UX Design"],
    technologies: ["Flutter", "Dart", "Firebase", "REST APIs"],
    challenge:
      "Create a mobile experience that makes important features easy to discover and use across common device sizes.",
    approach:
      "Structure the user journey, design reusable interface elements and connect the application to its supporting backend services.",
    outcome:
      "A cohesive mobile product concept with a clear user experience and a foundation for continued development.",
    featured: true,
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured
);

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find((project) => project.slug === slug);
};
