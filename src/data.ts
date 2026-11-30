export const resumeUrl =
  "https://drive.google.com/uc?export=download&id=18Ub4Bd7lns51zF1FMtQwfHiWMb8JYivt";

export const socials = [
  { label: "GitHub", href: "https://github.com/Biruk-bejiga" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/biruk-b-456b72289",
  },
  { label: "X", href: "https://x.com/biruk2094566534" },
] as const;

export const stats = [
  { value: "5+", label: "Years experience" },
  { value: "50+", label: "Projects completed" },
  { value: "30+", label: "Happy clients" },
  { value: "99%", label: "Success rate" },
] as const;

export const principles = [
  {
    title: "Clean code",
    copy: "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    title: "Design-focused",
    copy: "Creating interfaces people enjoy using, not just screens that work.",
  },
  {
    title: "Performance first",
    copy: "Optimizing every millisecond for experiences that feel immediate.",
  },
  {
    title: "User-centric",
    copy: "Building solutions that solve real problems for real people.",
  },
] as const;

export type Project = {
  index: string;
  name: string;
  summary: string;
  stack: string[];
  image?: string;
  cover: "photo" | "moss" | "ink";
  coverLine: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    index: "01",
    name: "FreshMart",
    summary:
      "A modern grocery e-commerce platform with fresh produce delivery, organic product filtering, and real-time inventory management.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Stripe"],
    image: "/images/freshmart.png",
    cover: "photo",
    coverLine: "Groceries, delivered.",
    links: [
      {
        label: "Live site",
        href: "https://pantry-palace-platform.vercel.app/",
      },
      {
        label: "Source",
        href: "https://github.com/Biruk-bejiga/pantry-palace-platform",
      },
    ],
  },
  {
    index: "02",
    name: "PricePerUnit",
    summary:
      "Smart price comparison tool helping people find the best value on everyday products with unit price calculations and deal tracking.",
    stack: ["React", "Python", "AWS", "Web scraping"],
    image: "/images/priceperunit.png",
    cover: "photo",
    coverLine: "The real price, per unit.",
    links: [
      {
        label: "Live site",
        href: "https://price-per-unit-finder.vercel.app/",
      },
      {
        label: "Source",
        href: "https://github.com/Biruk-bejiga/price-per-unit-finder",
      },
    ],
  },
  {
    index: "03",
    name: "Harambee E-Student",
    summary:
      "Mobile student portal for managing grades, payments, course registration, and academic slips with a clean, intuitive interface.",
    stack: ["React Native", "Node.js", "MongoDB"],
    cover: "moss",
    coverLine: "Grades, payments, and registration in one place.",
    links: [
      {
        label: "Source",
        href: "https://github.com/Biruk-bejiga/harambee-mobile-app-1",
      },
    ],
  },
  {
    index: "04",
    name: "Calendra",
    summary:
      "Scheduling and meeting management platform with public profiles, event booking, and calendar integrations.",
    stack: ["React", "TypeScript", "Supabase"],
    cover: "ink",
    coverLine: "A public page. A booked hour.",
    links: [
      { label: "Live site", href: "https://calendra-clone.vercel.app/" },
    ],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Vue.js", level: 80 },
      { name: "Framer Motion", level: 85 },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", level: 90 },
      { name: "Python", level: 85 },
      { name: "PostgreSQL", level: 88 },
      { name: "GraphQL", level: 82 },
      { name: "Redis", level: 75 },
    ],
  },
  {
    title: "Tools & DevOps",
    items: [
      { name: "Git / GitHub", level: 95 },
      { name: "Docker", level: 85 },
      { name: "AWS / Vercel", level: 80 },
      { name: "CI/CD", level: 82 },
      { name: "Figma", level: 78 },
    ],
  },
] as const;

export const toolbox = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Vue.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "GraphQL",
  "REST APIs",
  "Docker",
  "Kubernetes",
  "AWS",
  "Vercel",
  "Git",
  "Tailwind CSS",
  "Prisma",
  "Supabase",
  "Firebase",
  "Stripe",
] as const;

export const nav = [
  { href: "#about", id: "about", label: "About" },
  { href: "#work", id: "work", label: "Work" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#contact", id: "contact", label: "Contact" },
] as const;
