"use client";

import { motion } from "framer-motion";
import TestimonialCard from "./TestimonialCard";
import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";

const fetchTestimonials = async () => {
  const res = await fetch("/api/testimonials");
  return res.json();
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState([]);
  const { t } = useLanguage();

  useEffect(() => {
    fetchTestimonials().then(setTestimonials);
  }, []);

  return (
    <section className="py-16 px-4 bg-gray-50" id="testimonials">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {t.testimonials.title}
        </h2>
        <p className="text-gray-500">{t.testimonials.description}</p>
      </div>
      <main className="flex flex-col items-center justify-center py-10 lg:px-20">
        <motion.div
          className="grid gap-10 md:grid-cols-2 lg:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {testimonials.map((item) => (
            <motion.div key={item.id} variants={cardVariants}>
              <TestimonialCard
                {...item}
                title={t.testimonials.items[item.id - 1]?.title ?? item.title}
                testimonial={
                  t.testimonials.items[item.id - 1]?.testimonial ??
                  item.testimonial
                }
              />
            </motion.div>
          ))}
        </motion.div>
      </main>
    </section>
  );
};

export default TestimonialsSection;
