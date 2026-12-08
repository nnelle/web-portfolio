export type SkillCategory = {
  title: string;
  number: string;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    number: "01",
    description:
      "Languages I've used for programming and application development.",
    skills: ["Python", "Java", "JavaScript", "Dart"],
  },
  {
    title: "Web Development",
    number: "02",
    description:
      "Technologies for developing responsive and interactive websites.",
    skills: [
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    title: "Mobile & Desktop",
    number: "03",
    description:
      "Tools for building cross-platform applications.",
    skills: ["Flutter", "Dart"],
  },
  {
    title: "Backend Development",
    number: "04",
    description:
      "Frameworks and services used to support application functionality.",
    skills: ["Django", "Appwrite"],
  },
  {
    title: "Development Tools",
    number: "05",
    description:
      "Tools I use for source control, development, and application packaging.",
    skills: ["Git", "GitHub", "VS Code", "Inno Setup"],
  },
];