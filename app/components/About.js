"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "./Button";
import { useLanguage } from "../i18n/LanguageProvider";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  const { t } = useLanguage();
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="flex flex-col text-center items-center justify-center gap-10 lg:px-16 px-4 py-12 mb-10"
      id="about"
    >
      <motion.h1
        variants={item}
        className="text-black text-4xl font-bold font-['Roboto']"
      >
        {t.about.title}<span className="text-Primary">{t.about.titleAccent}</span>
      </motion.h1>

      <motion.p
        variants={item}
        className="text-neutral-600 text-base sm:text-lg font-normal font-['Roboto'] leading-8 text-justify max-w-5xl"
      >
        {t.about.description}
      </motion.p>
    </motion.div>
  );
};

export default About;
