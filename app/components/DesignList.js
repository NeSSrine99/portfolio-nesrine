"use client";

import React, { useEffect, useState } from "react";
import DesignCard from "./DesignCard";
import { useLanguage } from "../i18n/LanguageProvider";

const DesignList = () => {
  const [designs, setDesigns] = useState([]);
  const { t } = useLanguage();

  useEffect(() => {
    const fetchDesigns = async () => {
      const res = await fetch("/api/designe");
      const data = await res.json();
      setDesigns(data);
    };
    fetchDesigns();
  }, []);

  return (
    <main className="flex flex-col items-center justify-center py-10 px-4 lg:px-20 ">
      <h1 className="text-4xl font-semibold text-black text-center my-10">
        {t.design.title} <span className="text-Primary">{t.design.titleAccent}</span>{t.design.titleEnd}
      </h1>
      <p className="text-gray-500 text-center max-w-xl mx-auto mb-10">
        {t.design.description}
      </p>
      <div className="grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {designs.map((design) => (
          <DesignCard
            key={design.id}
            images={design.images}
            link={design.link}
          />
        ))}
      </div>
    </main>
  );
};

export default DesignList;
