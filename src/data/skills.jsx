import { FaJava, FaPython, FaGitAlt, FaBootstrap, FaPhp } from "react-icons/fa";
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
  SiKotlin,
  SiAndroid,
} from "react-icons/si";
import {
  RiNodejsFill,
  RiGithubFill,
  RiHtml5Fill,
  RiCss3Fill,
} from "react-icons/ri";

export const skillCategories = ["Frontend", "Backend", "Móvil", "Herramientas"];

export const skills = [
  { name: "Vite", icon: <SiVite />, category: "Frontend" },
  { name: "React", icon: <SiReact />, category: "Frontend" },
  { name: "JavaScript", icon: <SiJavascript />, category: "Frontend" },
  { name: "TypeScript", icon: <SiTypescript />, category: "Frontend" },
  { name: "HTML5", icon: <RiHtml5Fill />, category: "Frontend" },
  { name: "CSS3", icon: <RiCss3Fill />, category: "Frontend" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, category: "Frontend" },
  { name: "Bootstrap", icon: <FaBootstrap />, category: "Frontend" },
  { name: "Node.js", icon: <RiNodejsFill />, category: "Backend" },
  { name: "Python", icon: <FaPython />, category: "Backend" },
  { name: "Django", icon: <SiDjango />, category: "Backend" },
  { name: "Java", icon: <FaJava />, category: "Backend" },
  { name: "PHP", icon: <FaPhp />, category: "Backend" },
  { name: "PostgreSQL", icon: <SiPostgresql />, category: "Backend" },
  { name: "MySQL", icon: <SiMysql />, category: "Backend" },
  { name: "Firebase", icon: <SiFirebase />, category: "Backend" },
  { name: "React Native", icon: <SiReact />, category: "Móvil" },
  { name: "Kotlin", icon: <SiKotlin />, category: "Móvil" },
  { name: "Android", icon: <SiAndroid />, category: "Móvil" },
  { name: "Git", icon: <FaGitAlt />, category: "Herramientas" },
  { name: "GitHub", icon: <RiGithubFill />, category: "Herramientas" },
  { name: "Figma", icon: <SiFigma />, category: "Herramientas" },
];
