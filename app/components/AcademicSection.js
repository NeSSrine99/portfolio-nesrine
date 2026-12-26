"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa6";
import { useLanguage } from "../i18n/LanguageProvider";

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const AcademicCard = () => {
  const { t } = useLanguage();
  return (
    <section
      className="flex flex-col items-center bg-white shadow px-4 py-12 space-y-12"
      id="academic"
    >
      {t.academic.items.map((item, index) => (
        <motion.div
          key={index}
          className="relative   flex   items-start w-full max-w-3xl space-y-6 sm:space-y-0 "
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={cardVariants}
        >
          {/* Vertical Column */}
          <div className="flex flex-col items-center">
            <FaGraduationCap className="w-10 h-10 text-Primary" />
            <div className="w-1 sm:h-40 h-69  bg-gradient-to-b from-purple-500 to-pink-400 mt-3 rounded-full"></div>
          </div>

          {/* Text Content */}
          <div className="flex-1 py-4 px-2">
            <h2 className="text-lg font-bold text-black mb-1">{item.title}</h2>
            <p className="text-gray-600 text-sm italic mb-4">
              {item.institution}
            </p>
            <ul className="text-gray-700 space-y-2 text-sm list-disc list-inside">
              {item.descriptions.map((description) => (
                <li key={description}>{description}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </section>
  );
};

export default AcademicCard;
