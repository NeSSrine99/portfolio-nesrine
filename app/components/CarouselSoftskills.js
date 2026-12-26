"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { CiCircleChevLeft, CiCircleChevRight } from "react-icons/ci";
import SoftSkillsCard from "./SoftSkills";
import softSkillsData from "../data/page";
import { useLanguage } from "../i18n/LanguageProvider";

const Carousel = () => {
  const { t } = useLanguage();
  const softSkills = softSkillsData.map((skill, index) => ({
    ...skill,
    ...t.softSkills[index],
  }));

  return (
    <div className="soft-skills-carousel relative mx-auto w-full max-w-[500px] overflow-hidden rounded-lg border-2 border-gray-200 bg-white px-2 py-4 shadow-lg sm:px-4">
      {/* Custom Navigation Buttons */}
      <button
        type="button"
        aria-label={t.softSkillsPrevious}
        className="soft-skills-prev absolute left-1 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-1 shadow transition hover:scale-110 sm:left-2"
      >
        <CiCircleChevLeft size={24} className="text-gray-600" />
      </button>
      <button
        type="button"
        aria-label={t.softSkillsNext}
        className="soft-skills-next absolute right-1 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-1 shadow transition hover:scale-110 sm:right-2"
      >
        <CiCircleChevRight size={24} className="text-gray-600" />
      </button>

      {/* Swiper */}
      <Swiper
        modules={[Navigation]}
        navigation={{
          prevEl: ".soft-skills-carousel .soft-skills-prev",
          nextEl: ".soft-skills-carousel .soft-skills-next",
        }}
        loop={true}
        breakpoints={{
          0: {
            slidesPerView: 1,
            spaceBetween: 8,
            centeredSlides: true,
          },
          480: {
            slidesPerView: 1.5,
            spaceBetween: 10,
            centeredSlides: true,
          },
          640: {
            slidesPerView: 2,
            spaceBetween: 10,
            centeredSlides: true,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 12,
            centeredSlides: true,
          },
        }}
        className="px-8 sm:px-10"
      >
        {softSkills.map((skill) => (
          <SwiperSlide key={skill.id}>
            {({ isActive }) => (
              <div
                className={`my-4 transition-all duration-300 relative ${
                  isActive
                    ? "scale-105 sm:scale-110 z-20"
                    : "scale-95 sm:scale-90 opacity-70 z-10"
                }`}
              >
                <SoftSkillsCard skill={skill} />
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Carousel;
