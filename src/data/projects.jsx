import AbogadoUnoImg from "@assets/AbogadoUno.jpg";
import SubliminarteImg from "@assets/Subliminarte.png";
import emedUno from "@assets/emed/Login.png";
import emedDos from "@assets/emed/Registro.png";
import emedTres from "@assets/emed/REC.png";
import emedCuatro from "@assets/emed/EVO.png";
import emedCinco from "@assets/emed/AMB.png";

export const projects = [
  {
    title: "Subliminarte Graphic",
    year: 2025,
    featured: true,
    description:
      "Landing page responsive para Subliminarte Graphic, optimizada para captar clientes...",
    tags: ["Vite", "React", "TypeScript", "Tailwind CSS"],
    images: [SubliminarteImg],
    githubLink: "https://github.com/MeyCodex/Subliminarte-graphic",
    liveLink: "https://subliminarte-graphic.vercel.app/",
  },
  {
    title: "Emed LS - Gestor de expedientes médicos",
    year: 2020,
    featured: true,
    description:
      "Sistema web desarrollado para centralizar y organizar la información de pacientes...",
    tags: ["Django", "Python", "PostgreSQL", "JavaScript", "Sass"],

    images: [emedUno, emedDos, emedTres, emedCuatro, emedCinco],
    githubLink: "",
    liveLink: null,
  },
];
