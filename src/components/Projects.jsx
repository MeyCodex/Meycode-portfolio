import { projects } from "@data/projects";
import { skills } from "@data/skills";
import Section from "@components/Sections";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/swiper-bundle.css";
import { RiGithubFill, RiCalendarLine } from "react-icons/ri";
import { TfiWorld } from "react-icons/tfi";

const ProjectCard = ({ project }) => {
  return (
    <div className="group project-card-wrapper bg-card rounded-lg border border-border overflow-hidden transition-transform hover:-translate-y-1 flex flex-col">
      <div className="aspect-video overflow-hidden">
        <Swiper
          modules={[Pagination, Navigation]}
          spaceBetween={0}
          slidesPerView={1}
          pagination={{ clickable: true }}
          navigation
          loop={true}
          className="h-full w-full"
        >
          {project.images.map((imgSrc, index) => (
            <SwiperSlide key={index}>
              <img
                src={imgSrc}
                alt={`${project.title} - Vista ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl text-foreground font-bold">{project.title}</h3>
          <div className="flex items-center gap-2 text-muted text-sm">
            <RiCalendarLine />
            <span>{project.year}</span>
          </div>
        </div>

        <p className="text-muted text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
          {project.description}
        </p>

        <div className="mt-auto">
          <ul className="flex flex-wrap items-center gap-2 mb-6">
            {project.tags.map((tagName) => {
              const skill = skills.find((s) => s.name === tagName);
              if (!skill) return null;

              return (
                <li
                  key={tagName}
                  className="flex items-center gap-2 bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium"
                >
                  <span className="text-base">{skill.icon}</span>
                  <span>{tagName}</span>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-4">
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label="Ver código en GitHub"
            >
              <RiGithubFill className="h-6 w-6" />
            </a>
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent transition-colors"
                aria-label="Ver demo en vivo"
              >
                <TfiWorld className="h-6 w-6" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

function Projects() {
  return (
    <Section id="projects">
      <h2 className="text-3xl text-foreground font-bold mb-12">Proyectos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}

export default Projects;
