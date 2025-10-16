import { useState, useEffect } from "react";
import { skillCategories, skills } from "@data/skills";
import { motion } from "framer-motion";
import Section from "@components/Sections";

const gridVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

function Skills() {
  const [activeFilter, setActiveFilter] = useState("Todas");
  const [filteredSkills, setFilteredSkills] = useState([]);

  useEffect(() => {
    if (activeFilter === "Todas") {
      setFilteredSkills(skills);
    } else {
      const filtered = skills.filter(
        (skill) => skill.category === activeFilter
      );
      setFilteredSkills(filtered);
    }
  }, [activeFilter]);

  const categories = ["Todas", ...skillCategories];

  return (
    <Section id="skills">
      <h2 className="text-3xl text-foreground font-bold text-center mb-12">
        Tecnologías principales
      </h2>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`px-4 py-2 rounded-md transition-colors text-sm font-medium ${
              activeFilter === category
                ? "bg-accent text-background"
                : "bg-card text-muted hover:bg-card hover:text-accent"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.div
          key={activeFilter}
          className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-4"
          variants={gridVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="bg-card rounded-lg p-4 flex flex-col items-center justify-center gap-2 aspect-square transition-transform hover:scale-105 hover:bg-border cursor-pointer"
            >
              <div className="text-3xl sm:text-4xl text-accent">
                {skill.icon}
              </div>
              <p className="text-xs text-foreground text-center hidden sm:block">
                {skill.name}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

export default Skills;
