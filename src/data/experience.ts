export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  date: string;
  description: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "Project-Based Experience",
    date: "2024 – Present",
    description: [
      "Built 15+ real-world projects using React.js, Next.js, TypeScript, and Tailwind CSS.",
      "Developed responsive, accessible, and SEO-friendly web applications.",
      "Integrated multiple REST APIs & Firebase services.",
      "Built full e-commerce features: cart system, filtering, search, pagination.",
      "Worked with Redux Toolkit & Context API for complex state management.",
      "Implemented animations using Framer Motion to enhance UX.",
      "Completed training programs at ITI and several online courses focused on modern frontend tools.",
    ],
  },
  {
    id: 2,
    role: "Backend Developer",
    company: "Training Experience (PHP & Laravel)",
    date: "2025",
    description: [
      "Completed a backend course in PHP and Laravel, learning MVC architecture, REST APIs, routing, middlewares, and database management using MySQL.",
      "Built multiple backend projects including: Authentication & User Management System, E-commerce backend, and Blog system with CRUD operations.",
      "Integrated Laravel APIs with frontend applications built in React and Next.js.",
      "Worked with Postman, JWT authentication, and API security best practices.",
    ],
  },
  {
    id: 3,
    role: "Full Stack Developer",
    company: "Personal Projects",
    date: "2024 - 2025",
    description: [
      "Built full-stack apps combining Next.js + Supabase (frontend + database + auth).",
      "Developed complete systems using React + Laravel API.",
      "Implemented secure authentication, data handling, and real-time updates.",
    ],
  },
];
