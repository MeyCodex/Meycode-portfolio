import { useTheme } from "@context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import { RiMenuLine, RiSunLine, RiMoonLine, RiCloseLine } from "react-icons/ri";
import { useState } from "react";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleThemeToggleAndCloseMenu = () => {
    toggleTheme();
    toggleMenu();
  };

  const menuVariants = {
    hidden: { x: "100%" },
    visible: { x: 0, transition: { duration: 0.3, ease: "easeInOut" } },
    exit: { x: "100%", transition: { duration: 0.3, ease: "easeInOut" } },
  };

  const baseHeaderClasses =
    "fixed top-0 left-0 w-full z-30 transition-colors duration-300";

  const themeClasses =
    theme === "light"
      ? "bg-card border-b border-border"
      : "bg-background/80 backdrop-blur-sm border-b border-border";

  return (
    <>
      <header className={`${baseHeaderClasses} ${themeClasses}`}>
        <nav className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-24 flex justify-between items-center h-20">
          <a href="/" className="text-accent font-bold text-2xl tracking-wider">
            {"MeyCode/>"}
          </a>

          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-8">
              <li>
                <a
                  href="#projects"
                  className="font-medium text-foreground hover:text-accent transition-colors"
                >
                  Proyectos
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="font-medium text-foreground hover:text-accent transition-colors"
                >
                  Tecnologías
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="font-medium text-foreground hover:text-accent transition-colors"
                >
                  Contacto
                </a>
              </li>
            </ul>
            <button
              onClick={toggleTheme}
              className="text-foreground hover:text-accent transition-colors"
              aria-label="Cambiar tema"
            >
              {theme === "light" ? (
                <RiMoonLine className="h-6 w-6" />
              ) : (
                <RiSunLine className="h-6 w-6" />
              )}
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-foreground">
              <RiMenuLine className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* Menu movil */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="md:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-lg flex flex-col items-center justify-center"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <button
              onClick={toggleMenu}
              className="absolute top-7 right-6 text-foreground"
            >
              <RiCloseLine className="h-8 w-8" />
            </button>

            <ul className="flex flex-col items-center gap-8">
              <li>
                <a
                  href="#projects"
                  onClick={toggleMenu}
                  className="text-2xl text-foreground hover:text-accent"
                >
                  Proyectos
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  onClick={toggleMenu}
                  className="text-2xl text-foreground hover:text-accent"
                >
                  Tecnologías
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  onClick={toggleMenu}
                  className="text-2xl text-foreground hover:text-accent"
                >
                  Contacto
                </a>
              </li>
              <li>
                <button
                  onClick={handleThemeToggleAndCloseMenu}
                  className="text-foreground hover:text-accent"
                  aria-label="Cambiar tema"
                >
                  {theme === "light" ? (
                    <RiMoonLine className="h-8 w-8" />
                  ) : (
                    <RiSunLine className="h-8 w-8" />
                  )}
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
