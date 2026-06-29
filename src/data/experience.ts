import type { ExperienceItem, ResearchItem } from "../types";

export const experience: ExperienceItem[] = [
  {
    role: "Institutional Core Member",
    organization: "Insper Fintech League",
    period: "2025",
    location: "São Paulo, Brazil",
    summary:
      "Student-led organization focused on the fintech ecosystem — learning, networking, and hands-on projects with industry partners.",
    bullets: [
      "Organized events and meetings hosting industry professionals and CEOs, including Paulo Marcelo (CEO, Solutis), Rafael Cavalcante, and Jack Cavalcante.",
      "Developed a BNPL (Buy Now, Pay Later) project in partnership with QI Tech.",
      "Conducted market analysis and strategy work for Flash — competitor mapping and product benchmarking.",
    ],
    photo: {
      src: "/img/fintech_qitech.png",
      caption: "Presenting the QI Tech BNPL project with the Insper Fintech League team",
    },
  },
];

export const research: ResearchItem[] = [
  {
    title: "Summer Research — Education Systems",
    institution: "University of Illinois",
    period: "Summer 2026",
    location: "Illinois, USA",
    bullets: [
      "Studied and simulated Shor's algorithm, with research into quantum computing and the Quantum Fourier Transform (QFT).",
      "Implemented AI-based methods to improve the efficiency of Shor's algorithm.",
    ],
    repo: "https://github.com/carolinaoamorim/QuantumFactoring",
    photos: [
      {
        src: "/img/UIUC_me.JPG",
        caption: "On the University of Illinois Urbana-Champaign campus",
      },
      {
        src: "/img/UIUC-group.JPG",
        caption: "With the summer research cohort and faculty at UIUC",
      },
    ],
  },
];
