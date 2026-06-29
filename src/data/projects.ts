import type { Project } from "../types";

/**
 * Projects are mapped to their public GitHub repositories where one exists.
 * Resume projects without a public repo link out to the GitHub profile.
 */
export const projects: Project[] = [
  {
    name: "QuantumFactoring",
    year: "2026",
    category: "Research",
    description:
      "Simulating quantum factoring in Qiskit — from Shor's algorithm and the Quantum Fourier Transform to Regev's 2023 multidimensional improvement.",
    tags: ["Python", "Qiskit", "Quantum Computing", "QFT"],
    repo: "https://github.com/carolinaoamorim/QuantumFactoring",
    featured: true,
  },
  {
    name: "Diet Optimization via Matrix Analysis",
    year: "2026",
    category: "Data & AI",
    description:
      "A linear-algebra approach to nutritional assessment. Inspired by the Stigler Diet problem, using matrix analysis to compare diets and identify low-cost options with high nutritional value.",
    tags: ["Python", "NumPy", "Linear Algebra"],
    repo: "https://github.com/carolinaoamorim/StiglerDiet",
    featured: true,
  },
  {
    name: "Fashion Trend Analysis",
    year: "2026",
    category: "Data & AI",
    description:
      "Analyzed a 2018–2022 fashion dataset to surface trends from units sold, ratings, and wishlist counts. Transformed raw CSV into a logical knowledge base for queries on purchasing patterns by product type, print, and season.",
    tags: ["Python", "Prolog", "Data Analysis"],
    repo: "https://github.com/carolinaoamorim/FashionTrendData",
    featured: true,
  },
  {
    name: "Student Portfolio System",
    year: "2026",
    category: "Web & Apps",
    description:
      "Social project: a portfolio platform for Gonzaguinha, a public state school serving the Heliópolis community in São Paulo.",
    tags: ["Java"],
    repo: "https://github.com/carolinaoamorim/SistemaProjetos",
    featured: true,
  },
  {
    name: "Movely",
    year: "2026",
    category: "Web & Apps",
    description:
      "A gamified fitness-tracking platform that turns movement goals into a game to keep users motivated.",
    tags: ["Java", "TypeScript"],
    repo: "https://github.com/carolinaoamorim/app_corrida",
  },
  {
    name: "mini-spotify",
    year: "2025",
    category: "Web & Apps",
    description:
      "A music-library application exploring core streaming concepts — playlists, catalogs, and playback modeling.",
    tags: ["Java"],
    repo: "https://github.com/carolinaoamorim/mini-spotify",
  },
  {
    name: "Sales Management System",
    year: "2025",
    category: "Web & Apps",
    description:
      "A marketplace-style sales application handling products, orders, and transactions.",
    tags: ["Java"],
    repo: "https://github.com/carolinaoamorim/sales_javaproject",
  },
  {
    name: "Habit Tracker",
    year: "2025",
    category: "Web & Apps",
    description:
      "An iOS habit-tracking app built to explore native mobile development with Swift.",
    tags: ["Swift", "iOS"],
    repo: "https://github.com/carolinaoamorim/habittracker_swiftproject",
  },
  {
    name: "Sono 360 — Sleep Platform",
    year: "2025",
    category: "Web & Apps",
    description:
      "A web platform around sleep tracking and wellbeing, built to learn full-stack development with Django.",
    tags: ["Python", "Django", "HTML", "CSS"],
  },
  {
    name: "'O Quebra Nozes' (The Nutcracker)",
    year: "2025",
    category: "Games",
    description:
      "A retro-style 2D game with 5 levels, built with Pygame in collaboration with Emily Britto. Includes a companion HTML/CSS showcase site.",
    tags: ["Python", "Pygame"],
    live: "https://insper-classroom.github.io/projeto-pygame-site-time-rosa-carolina-e-emily/",
  },
  {
    name: "Rocket Game",
    year: "2025",
    category: "Games",
    description:
      "A Pygame study project: a rocket that moves and shoots at meteors falling down the screen.",
    tags: ["Python", "Pygame"],
  },
];
