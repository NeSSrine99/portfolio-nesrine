"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { FaTimes, FaExternalLinkAlt } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import CertifCard from "./CertifCard";
import Certifications from "../data/certifications";
import { useLanguage } from "../i18n/LanguageProvider";

const CarouselCertif = () => {
  const [selectedCertification, setSelectedCertification] = useState(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (!selectedCertification) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedCertification(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedCertification]);

  return (
    <div className="relative mx-auto w-full max-w-[420px] rounded border-2 border-gray-200 bg-white px-4 py-4 shadow">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={5}
        slidesPerView={1.5}
        centeredSlides={true}
        // ✅ Loop only if enough slides exist
        loop={Certifications.length > 2}
        navigation={Certifications.length > 1}
        pagination={Certifications.length > 1 ? { clickable: true } : false}
        className="mySwiper custom-swiper"
        style={{ paddingBottom: "30px" }}
      >
        {Certifications.map((certification) => (
          <SwiperSlide
            key={certification.id}
            className="scale-95 transition-transform duration-300 hover:scale-100"
          >
            <div className="shadow-xl overflow-hidden">
              <CertifCard
                {...certification}
                onView={() => setSelectedCertification(certification)}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {selectedCertification && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCertification(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-dialog-title"
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center gap-4 overflow-auto rounded-xl bg-white p-4 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              autoFocus
              aria-label={t.certificates.close}
              onClick={() => setSelectedCertification(null)}
              className="absolute right-3 top-3 rounded-full p-2 text-gray-700 transition hover:bg-gray-100"
            >
              <FaTimes />
            </button>
            <h2
              id="certificate-dialog-title"
              className="pr-10 text-center text-xl font-semibold text-gray-900"
            >
              {selectedCertification.title}
            </h2>
            <img
              src={selectedCertification.image}
              alt={`${selectedCertification.title} ${t.certificates.certificate}`}
              className="max-h-[70vh] max-w-full object-contain"
            />
            <a
              href={selectedCertification.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-Primary underline hover:opacity-80"
            >
              {t.certificates.verifyOnline}
              <FaExternalLinkAlt size={12} />
            </a>
          </section>
        </div>
      )}
    </div>
  );
};

export default CarouselCertif;
