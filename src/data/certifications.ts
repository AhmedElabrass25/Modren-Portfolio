export interface Certificate {
  id: number;
  name: string;
  issuer: string;
  date: string;
  link: string; // URL to the credential
}

export const certifications: Certificate[] = [
  {
    id: 1,
    name: "Backend Development Certificate (Laravel)",
    issuer: "Route",
    date: "2025",
    link: "/Backend Certificate.pdf", 
  },
  {
    id: 2,
    name: "Frontend Workshop Certificate (React.js/Next.js)",
    issuer: "Web Master",
    date: "2025",
    link: "/workshop frontend certificate.pdf",
  },
  {
    id: 3,
    name: "Node js certificate",
    issuer: "Udemy",
    date: "2025",
    link: "/nodejs certificate.pdf",
  },

];
