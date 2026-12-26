"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { useLanguage } from "../i18n/LanguageProvider";


const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};


const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const ListProjectCard = () => {
  const [projects, setProjects] = useState([]);
  const { t } = useLanguage();

  useEffect(() => {
    fetch("/api/projects")
      .then((response) => response.json())
      .then((data) => setProjects(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div
      className="flex w-full flex-col items-center justify-center px-4 py-10 sm:px-6 lg:px-20"
      id="projects"
    >
      <motion.h1
        className="text-4xl font-semibold text-black text-center my-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {t.projects.title} <span className="text-Primary">{t.projects.titleAccent} </span>
      </motion.h1>

      <motion.p
        className="text-center text-gray-500 max-w-xl mx-auto mb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {t.projects.description}
      </motion.p>

      <motion.div
        className="grid w-full max-w-5xl grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={itemVariants}
            className="h-full"
          >
            <ProjectCard
              {...project}
              role={t.projects.items[project.id - 1]?.role ?? project.role}
              desc={t.projects.items[project.id - 1]?.description ?? project.desc}
              skills={project.skills}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ListProjectCard;
