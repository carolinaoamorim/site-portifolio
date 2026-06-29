import type { LanguageSkill, SkillGroup } from "../types";

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["Python", "Java", "TypeScript", "Prolog", "SQL", "Swift"],
  },
  {
    title: "Web & Frameworks",
    items: ["React.js", "Django", "Flask", "Vite", "HTML", "CSS"],
  },
  {
    title: "Data & Science",
    items: ["NumPy", "pandas", "Matplotlib", "Seaborn", "Linear Algebra", "ML Fundamentals"],
  },
  {
    title: "Databases & Tools",
    items: ["MySQL", "SQLite", "MongoDB", "Git", "Qiskit", "Pygame"],
  },
  {
    title: "Focus Areas",
    items: ["Quantum Computing", "Shor's Algorithm", "QFT", "Data Science", "Game Dev"],
  },
];

export const languages: LanguageSkill[] = [
  { language: "Portuguese", level: "Native", proficiency: 100 },
  { language: "English", level: "Fluent · Duolingo 135", proficiency: 92 },
  { language: "German", level: "Beginner", proficiency: 30 },
];
