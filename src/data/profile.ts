export const profile = {
  name: "Arbaz Ayub Khan",
  shortName: "Arbaz Khan",
  title: "Engineering Manager",
  tagline: "Engineering Manager · Lead Backend Engineer · Node.js & TypeScript",
  location: "Mumbai, Maharashtra, India",
  email: "arbazkhan37015@gmail.com",
  github: "https://github.com/Arbaz-20",
  linkedin: "https://www.linkedin.com/in/arbaz-ayub-khan-3056211b5",
  resumeFile: "/Arbaz_Khan_Resume.pdf",
  // Save your headshot as `public/profile.png` — the path below will pick it up automatically.
  // (A `/profile.svg` placeholder ships in case the PNG isn't there yet.)
  photo: "/profile.png",
  summary:
    "Engineering Manager with 4+ years of experience leading backend engineering teams and delivering scalable Node.js and TypeScript microservices for enterprise maritime SaaS platforms. Architected event-driven systems with RabbitMQ processing millions of monthly requests while maintaining 99.9% uptime. Managed a team of 30+ developers, driving 30% productivity gains through structured mentoring and code review practices. SAFe 6.0 POPM certified.",
  shortSummary:
    "I lead backend teams building event-driven Node.js microservices that move millions of messages a month — with the uptime, design rigor, and developer experience to match.",
  highlights: [
    { label: "Years of experience", value: "4+" },
    { label: "Developers mentored", value: "30+" },
    { label: "Requests / month", value: "2M+" },
    { label: "System uptime", value: "99.9%" },
  ],
};

export type Profile = typeof profile;
