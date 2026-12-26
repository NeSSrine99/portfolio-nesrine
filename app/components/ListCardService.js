"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";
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

const ListCardService = () => {
  const [services, setServices] = useState([]);
  const { t } = useLanguage();

  useEffect(() => {
    fetch("/api/services")
      .then((response) => response.json())
      .then((data) => setServices(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div className="p-4">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-semibold text-black text-center my-10"
        id="services"
      >
        {t.services.title}<span className="text-Primary">{t.services.titleAccent}</span>{t.services.titleEnd}
      </motion.h1>
      <p className="text-center text-gray-500 max-w-xl mx-auto mb-10">
        {t.services.description}
      </p>
      <main className="flex w-full flex-col items-center justify-center px-4 py-10 sm:px-6 lg:px-20">
        <motion.div
          className="grid w-full max-w-5xl grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="h-full"
            >
              <ServiceCard
                {...service}
                name={t.services.items[service.id - 1]?.name ?? service.name}
                desc={t.services.items[service.id - 1]?.description ?? service.desc}
              />
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
};

export default ListCardService;
