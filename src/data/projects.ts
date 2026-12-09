import type { LucideIcon } from "lucide-react";

import {
  Stethoscope,
  Layers,
  Sprout,
  Calculator,
  Globe,
  Shapes,
} from "lucide-react";

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  icon: LucideIcon;
  featured: boolean;
  accent: string;
  link: string;
  linkLabel: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Naval Doctors HCI",
    category: "Healthcare Web Application",
    description:
      "A healthcare web application that supports the pre-diagnosis of pulmonary infections and patient appointment scheduling.",
    technologies: ["Next.js", "JavaScript", "TypeScript", "Appwrite", "Tailwind CSS"],
    icon: Stethoscope,
    featured: true,
    accent: "from-blue-500/20 via-indigo-500/10 to-transparent",
    link: "https://navaldoctors.vercel.app/",
    linkLabel: "View Web Application",
  },
  {
    number: "02",
    title: "Rocks and the Rock Cycle",
    category: "Educational Desktop Application",
    description:
      "An commissioned educational desktop application that introduces learners to different types of rocks and the processes involved in the rock cycle.",
    technologies: ["Flutter", "Dart", "Inno Setup"],
    icon: Layers,
    featured: true,
    accent: "from-violet-500/20 via-purple-500/10 to-transparent",
    link: "https://drive.google.com/file/d/1hERvgXcN1gdNN7ezN5LEFU5Qxxs-YO0v/view?usp=sharing",
    linkLabel: "Download .exe for Windows",
  },
   {
    number: "03",
    title: "Xplore Pre-Calculus",
    category: "Educational Mobile Application",
    description:
      "A commissioned Geometry interactive content and quiz application for Senior High School students.",
    technologies: ["Flutter", "Dart"],
    icon: Shapes,
    featured: false,
    accent: "from-rose-500/20 via-pink-500/10 to-transparent",
    link: "https://drive.google.com/file/d/1iBQ1AY_N7lMz9VO0QmQg6fko48S8go5W/view?usp=sharing",
    linkLabel: "Download .apk for Android",
  },
   {
    number: "04",
    title: "Biocycle",
    category: "Educational Mobile Application",
    description:
      "A commissioned interactive plant life cycle learning application with four progressive quiz levels, from pretest to posttest.",
    technologies: ["Flutter", "Dart"],
    icon: Sprout,
    featured: false,
    accent: "from-emerald-500/20 via-green-500/10 to-transparent",
    link: "https://drive.google.com/file/d/1huSKsZ_YwSiVZIkWOmxxRjIkmuX_Q6dC/view?usp=sharing",
    linkLabel: "Download .apk for Android",
  },
  {
    number: "05",
    title: "STCS Announcement System",
    category: "Web Development",
    description:
      "A Django-based web development project built with Python, HTML, and CSS.",
    technologies: ["Python", "Django", "HTML", "CSS"],
    icon: Globe,
    featured: false,
    accent: "from-cyan-500/20 via-sky-500/10 to-transparent",
    link: "https://nnelle.pythonanywhere.com/",
    linkLabel: "View Web Application",
  },
{
    number: "06",
    title: "Four G's Pag-Bahin-Bahin",
    category: "Educational Mobile Application",
    description:
      "A commissioned educational application using Division operations designed to assess Grade 3 pupils.",
    technologies: ["Flutter", "Dart"],
    icon: Calculator,
    featured: false,
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
    link: "https://drive.google.com/file/d/1mqD7PmjeHuKCfcbgeKk0PFBIkehP-tY2/view?usp=sharing",
    linkLabel: "Download .apk for Android",
  },
];