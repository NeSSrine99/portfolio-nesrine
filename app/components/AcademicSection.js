"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaGraduationCap } from "react-icons/fa";
import { useLanguage } from "../i18n/LanguageProvider";

const pageSize = 2;

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function AcademicCard() {
  const [currentPage, setCurrentPage] = useState(0);
  const { locale, t } = useLanguage();
  const pageCount = Math.ceil(t.academic.items.length / pageSize);
  const currentIndex = currentPage * pageSize;
  const visibleCards = t.academic.items.slice(
    currentIndex,
    currentIndex + pageSize,
  );

  const previousEntry = () => {
    setCurrentPage((page) => Math.max(page - 1, 0));
  };

  const nextEntry = () => {
    setCurrentPage((page) => Math.min(page + 1, pageCount - 1));
  };

  return (
    <section
      className="flex flex-col items-center bg-white px-4 py-12 rounded-lg shadow-lg overflow-hidden"
      id="academic"
    >
      <div className="w-full max-w-4xl space-y-10">
        <AnimatePresence mode="wait">
          {visibleCards.map((item) => (
            <motion.div
              key={`${locale}-${item.title}`}
              className="flex w-full items-stretch"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -20 }}
              variants={cardVariants}
            >
              <div className="flex flex-col items-center">
                <FaGraduationCap className="h-10 w-10 shrink-0 text-purple-500" />
                <div className="mt-3 min-h-8 w-1 flex-1 rounded-full bg-gradient-to-b from-purple-500 to-pink-400" />
              </div>

              <div className="flex-1 py-4 px-4">
                <h2 className="text-lg font-bold text-black mb-1">
                  {item.title}
                </h2>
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
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-4 mt-10">
        <button
          type="button"
          onClick={previousEntry}
          disabled={currentPage === 0}
          aria-label={t.academic.previous}
          className="p-3 rounded-full bg-purple-100 hover:bg-purple-200 transition disabled:opacity-40"
        >
          <FaChevronLeft className="w-5 h-5 text-purple-600" />
        </button>
        <button
          type="button"
          onClick={nextEntry}
          disabled={currentPage >= pageCount - 1}
          aria-label={t.academic.next}
          className="p-3 rounded-full bg-purple-100 hover:bg-purple-200 transition disabled:opacity-40"
        >
          <FaChevronRight className="w-5 h-5 text-purple-600" />
        </button>
      </div>
    </section>
  );
}
