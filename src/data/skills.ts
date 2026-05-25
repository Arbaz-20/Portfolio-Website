import {
  Code2,
  Server,
  Database,
  Cog,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  accent: string; // tailwind gradient classes
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages & Runtimes",
    icon: Code2,
    accent: "from-violet-500 to-fuchsia-500",
    skills: [
      { name: "TypeScript", level: 95 },
      { name: "JavaScript", level: 95 },
      { name: "Node.js", level: 95 },
      { name: "SQL", level: 88 },
      { name: "Java", level: 70 },
      { name: "Python", level: 65 },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: Server,
    accent: "from-blue-500 to-cyan-500",
    skills: [
      { name: "Express.js", level: 95 },
      { name: "NestJS", level: 90 },
      { name: "REST API Design", level: 95 },
      { name: "Microservices", level: 92 },
      { name: "Swagger / OpenAPI", level: 88 },
    ],
  },
  {
    id: "messaging",
    title: "Messaging & Events",
    icon: Cog,
    accent: "from-amber-500 to-orange-500",
    skills: [
      { name: "RabbitMQ / AMQP", level: 92 },
      { name: "Event-Driven Architecture", level: 90 },
      { name: "Pub/Sub Patterns", level: 88 },
      { name: "Channel Pooling", level: 85 },
    ],
  },
  {
    id: "data",
    title: "Databases & Caching",
    icon: Database,
    accent: "from-emerald-500 to-teal-500",
    skills: [
      { name: "PostgreSQL", level: 93 },
      { name: "Sequelize ORM", level: 92 },
      { name: "Redis", level: 80 },
      { name: "MySQL", level: 82 },
      { name: "Schema & Query Design", level: 90 },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tooling",
    icon: Wrench,
    accent: "from-rose-500 to-pink-500",
    skills: [
      { name: "Docker", level: 85 },
      { name: "Git / GitHub", level: 95 },
      { name: "CI/CD Pipelines", level: 82 },
      { name: "Jest", level: 85 },
      { name: "Linux", level: 80 },
    ],
  },
];

export const techCloud = [
  "TypeScript",
  "Node.js",
  "NestJS",
  "Express",
  "PostgreSQL",
  "RabbitMQ",
  "Redis",
  "Docker",
  "Sequelize",
  "Swagger",
  "Jest",
  "Linux",
  "Git",
  "Jira",
  "SAFe 6.0",
];
