export interface TimelineEntry {
  kind: "work" | "education" | "certification";
  role: string;
  org: string;
  location: string;
  period: string;
  bullets: string[];
}

export const experience: TimelineEntry[] = [
  {
    kind: "work",
    role: "Engineering Manager",
    org: "Smartmarine",
    location: "Istanbul, Turkey (Remote)",
    period: "Jan 2024 – Present",
    bullets: [
      "Lead 30+ developers — hiring, performance, and technical vision for the company's maritime SaaS platform.",
      "Architected RabbitMQ messaging with channel pooling and graceful shutdown handling 2M+ requests/month at 99.9% uptime.",
      "Partner with C-level + Product to translate strategy into quarterly OKRs and sprint-level execution.",
      "Reduced MTTR by 40% via a formal incident management framework (severity, on-call, post-mortems).",
      "Drove velocity up 30% through structured code reviews, pairing, and technical mentoring.",
    ],
  },
  {
    kind: "work",
    role: "Software Engineer (Node.js)",
    org: "Smartmarine",
    location: "Istanbul, Turkey (Remote)",
    period: "Sep 2022 – Jan 2024",
    bullets: [
      "Built Node.js/TypeScript services with Sequelize + PostgreSQL for ship-management portals and reporting modules.",
      "Designed REST APIs and service-to-service patterns inside a microservices architecture (10+ consumers).",
      "Cut API response times by 40% on high-traffic reporting endpoints through schema and query optimization.",
      "Improved observability with structured logging, error handling, and monitoring — MTTR down 35%.",
    ],
  },
  {
    kind: "work",
    role: "Software Engineer (Node.js)",
    org: "Ganiban Private Limited",
    location: "Mumbai, India",
    period: "Oct 2021 – Aug 2022",
    bullets: [
      "Delivered a full-stack building-management app on Node.js + Express across 50+ units, cutting manual workflows by 50%.",
      "Designed REST APIs and relational schemas for tenant, unit, and maintenance modules.",
      "Owned the full SDLC — requirements through deployment — with zero critical post-launch defects.",
    ],
  },
  {
    kind: "education",
    role: "M.Sc. in Computer Science",
    org: "University of Mumbai",
    location: "Mumbai, India",
    period: "Jul 2022 – Jun 2024",
    bullets: ["CGPA 8.88 / 10"],
  },
  {
    kind: "education",
    role: "B.Sc. in Computer Science",
    org: "University of Mumbai",
    location: "Mumbai, India",
    period: "Jun 2019 – Jun 2022",
    bullets: ["CGPA 8.23 / 10"],
  },
  {
    kind: "certification",
    role: "SAFe 6.0 POPM",
    org: "Scaled Agile, Inc.",
    location: "",
    period: "Certified",
    bullets: ["Certified Product Owner / Product Manager (Scaled Agile Framework)"],
  },
];
