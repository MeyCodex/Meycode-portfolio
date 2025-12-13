import { FaJava, FaPython, FaGitAlt, FaPhp } from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiDjango,
  SiPostgresql,
  SiMysql,
  SiFirebase,
  SiFigma,
  SiTailwindcss,
  SiReact,
  SiVite,
  SiSupabase,
  SiSharp,
  SiShortcut,
} from "react-icons/si";
import {
  RiHtml5Fill,
  RiCss3Fill,
  RiServerLine,
  RiBracesFill,
  RiVercelLine,
} from "react-icons/ri";

export const skillCategories = [
  "Frontend",
  "Backend",
  "Base de datos",
  "Herramientas y despliegue",
];

export const skills = [
  //FRONTEND
  { name: "React", icon: <SiReact />, category: "Frontend" },
  { name: "TypeScript", icon: <SiTypescript />, category: "Frontend" },
  { name: "JavaScript", icon: <SiJavascript />, category: "Frontend" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, category: "Frontend" },
  { name: "HTML5", icon: <RiHtml5Fill />, category: "Frontend" },
  { name: "CSS3", icon: <RiCss3Fill />, category: "Frontend" },
  { name: "Vite", icon: <SiVite />, category: "Frontend" },
  //BACKEND
  { name: "Python", icon: <FaPython />, category: "Backend" },
  { name: "Django", icon: <SiDjango />, category: "Backend" },
  { name: "Django REST", icon: <RiBracesFill />, category: "Backend" },
  { name: "C#", icon: <SiSharp />, category: "Backend" },
  { name: "Java", icon: <FaJava />, category: "Backend" },
  { name: "PHP", icon: <FaPhp />, category: "Backend" },
  { name: "API REST", icon: <RiServerLine />, category: "Backend" },

  //BASE DE DATOS
  { name: "PostgreSQL", icon: <SiPostgresql />, category: "Base de datos" },
  { name: "MySQL", icon: <SiMysql />, category: "Base de datos" },
  { name: "Firebase", icon: <SiFirebase />, category: "Base de datos" },
  { name: "Supabase", icon: <SiSupabase />, category: "Base de datos" },

  //HERRAMIENTAS Y DESPLIEGUE
  { name: "Git", icon: <FaGitAlt />, category: "Herramientas y despliegue" },
  {
    name: "Vercel",
    icon: <RiVercelLine />,
    category: "Herramientas y despliegue",
  },
  { name: "Figma", icon: <SiFigma />, category: "Herramientas y despliegue" },
  {
    name: "Shortcut",
    icon: <SiShortcut />,
    category: "Herramientas y despliegue",
  },
];
