import { motion } from "framer-motion";
import Section from "@components/Sections";
import { RiCodeSSlashLine } from "react-icons/ri";

function About() {
  return (
    <Section id="about">
      <h2 className="text-3xl text-foreground font-bold mb-4 text-center lg:text-left">
        Sobre Mí
      </h2>

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center lg:gap-10">
        <div className="lg:w-2/3 text-muted text-lg leading-relaxed mt-8 lg:mt-0">
          <p className="mb-6">
            Me dedico a transformar problemas complejos en soluciones digitales
            intuitivas y funcionales.
          </p>
          <p>
            Disfruto del proceso completo, construyendo tanto la lógica robusta
            del servidor como una interfaz de usuario intuitiva, siempre con el
            foco puesto en la experiencia final del producto.
          </p>
        </div>

        <div className="hidden lg:flex lg:w-1/3 justify-center lg:justify-center">
          <motion.div
            animate={{ y: ["0%", "-3%", "0%"] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          >
            <RiCodeSSlashLine
              className="
                  text-9xl lg:text-[12rem] text-accent opacity-75
                  transition-all duration-300 ease-in-out
                  hover:opacity-100 hover:scale-105 
                  hover:drop-shadow-[0_0_1px_var(--color-accent)]
                "
            />
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

export default About;
