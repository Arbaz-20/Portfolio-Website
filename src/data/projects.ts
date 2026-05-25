export interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  period: string;
  highlights: string[];
  accent: string;
}

export const projects: Project[] = [
  {
    title: "Ecommerce Backend",
    period: "2024",
    description:
      "REST API for an ecommerce platform with auth, products, cart, favourites, orders, and image uploads.",
    tech: ["Node.js", "TypeScript", "Express", "Sequelize", "PostgreSQL", "JWT"],
    github: "https://github.com/Arbaz-20/Ecommerce-Backend",
    highlights: [
      "JWT auth with role + permission middlewares",
      "Multer image uploads with static serving",
      "Full Postman collection with auto-injected token",
    ],
    accent: "from-violet-500 via-fuchsia-500 to-pink-500",
  },
  {
    title: "Training Management",
    period: "2024",
    description:
      "Backend for managing trainings, schedules, certificates, and product catalogs across companies.",
    tech: ["Node.js", "TypeScript", "Express", "Prisma", "CockroachDB", "JWT"],
    github: "https://github.com/Arbaz-20/training_management",
    highlights: [
      "Prisma migrations on CockroachDB (PostgreSQL-wire compatible)",
      "Certificate templates with file uploads via Multer",
      "Resource-scoped routers for users, roles, companies, products",
    ],
    accent: "from-cyan-500 via-blue-500 to-indigo-500",
  },
  {
    title: "Ticketing System",
    period: "2023",
    description:
      "Helpdesk backend that turns Gmail messages into tickets — agents, groups, assignments, statuses.",
    tech: ["Node.js", "Express", "PostgreSQL", "Sequelize", "Gmail OAuth", "IMAP"],
    github: "https://github.com/Arbaz-20/ticketing-System-backend-Version-1.0",
    highlights: [
      "Gmail OAuth2 + IMAP ingestion auto-creates tickets",
      "Passport session auth with group-based agent assignment",
      "Rich ticket state machine: spam, draft, starred, on-hold, resolved",
    ],
    accent: "from-amber-500 to-orange-500",
  },
  {
    title: "Hulu Clone",
    period: "2022",
    description:
      "Responsive Hulu-inspired streaming UI with genre-based browsing powered by the TMDB API.",
    tech: ["Next.js", "React", "Tailwind CSS", "TMDB API"],
    github: "https://github.com/Arbaz-20/hulu-2.0",
    highlights: [
      "SSR via getServerSideProps for instant first paint",
      "Hover-to-preview thumbnails with rating + overview",
      "11 genres mapped from a single requests config",
    ],
    accent: "from-emerald-500 via-teal-500 to-cyan-500",
  },
];
