"use client";

import React, { useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";

const CertifCard = ({
  image = "",
  title = "Front-End",
  platform = "Coursera",
  date = "12/06/2024",
  onView,
}) => {
  const [showInfo, setShowInfo] = useState(false);
  const { t } = useLanguage();

  const handleToggle = (e) => {
    if (e.target.closest("button")) return;

    if (window.innerWidth < 768) {
      setShowInfo((prev) => !prev);
    }
  };

  return (
    <div
      onClick={handleToggle}
      className="
        relative mx-auto aspect-[4/3] w-full max-w-[260px] overflow-hidden group 
        hover:shadow-xl transition-shadow duration-300 
       border-2 border-gray-400 ring-2 ring-Primary cursor-pointer select-none
      "
    >
      {/* Certificate image */}
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Info overlay */}
      <div
        className={`
          absolute inset-0 bg-Primary bg-opacity-90 text-white 
          flex flex-col justify-center items-center text-center p-4 space-y-2 
          transition-opacity duration-300
          ${showInfo ? "opacity-90" : "opacity-0"} 
          md:opacity-0 md:group-hover:opacity-90
        `}
      >
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm">{platform}</p>
        <p className="text-xs">{date}</p>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onView();
          }}
          className="z-10 flex items-center gap-1 text-sm text-blue-300 underline hover:text-blue-400"
        >
          {t.certificates.view}
        </button>
      </div>
    </div>
  );
};

export default CertifCard;
