// Live web projects: the only place on the site with long-form case copy.
// Descriptions are reserved for web projects, experience and honors.

export type Project = {
  slug: string;
  name: string;
  url: string;
  year: string;
  kind: "Solo Project" | "Team Project";
  team?: string;
  role?: string;
  summary: string;
  detail?: string;
  award?: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "invesphere",
    name: "InveSphere",
    url: "https://invesphere.vercel.app/",
    year: "2024",
    kind: "Solo Project",
    summary:
      "An investment analytics web app built as a solo project: portfolio tracking, market data and clear visual reporting in one interface.",
    award: "Best Winner — Applied Math Expo 2024 (First Semester | Applied Mathematics)",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Data Visualization"],
  },
  {
    slug: "machazen",
    name: "Machazen",
    url: "https://machazen.vercel.app/login",
    year: "2025",
    kind: "Solo Project",
    summary:
      "A web-based UMKM business management system for Machazen: inventory, orders, and day-to-day operations in a single dashboard.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
  },
  {
    slug: "ridly",
    name: "Ridly",
    url: "https://devonsl.my.id/",
    year: "2025",
    kind: "Team Project",
    team: "4-Person Group",
    role: "UI/UX Designer · Backend Integration Support",
    summary:
      "A digital product marketplace for gaming credits and platform top-ups, built for the 4th-semester Web Design & Development course.",
    detail:
      "Mapped user flows and designed the interfaces, then supported backend integration, resolving the customer page issues that surfaced during the build.",
    stack: ["Figma", "Laravel", "PHP", "MySQL", "Tailwind CSS"],
  },
];
