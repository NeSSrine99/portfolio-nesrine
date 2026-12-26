"use client";

import Link from "next/link";
import { useState } from "react";
import { TbDeviceDesktopCode } from "react-icons/tb";

import { FiAlignRight } from "react-icons/fi";

import { motion } from "framer-motion";
import { useLanguage } from "../i18n/LanguageProvider";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex items-center justify-between w-full text-white bg-Primary px-4 py-4"
    >
      <div className="flex items-center gap-2">
        <TbDeviceDesktopCode size={40} className="text-white" />

        <div>
          <p className="font-bold ">Nesrine Nasri</p>
          <p className="text-sm ">{t.navbar.role}</p>
        </div>
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex gap-6 items-center">
        <Link
          href="#about"
          className="transition hover:underline hover:decoration-2 hover:underline-offset-4"
        >
          {t.navbar.about}
        </Link>
        <Link
          href="#projects"
          className="transition hover:underline hover:decoration-2 hover:underline-offset-4"
        >
          {t.navbar.projects}
        </Link>
        <Link
          href="#services"
          className="transition hover:underline hover:decoration-2 hover:underline-offset-4"
        >
          {t.navbar.services}
        </Link>
        <Link
          href="#testimonials"
          className="transition hover:underline hover:decoration-2 hover:underline-offset-4"
        >
          {t.navbar.testimonials}
        </Link>
      </div>

      {/* Mobile Menu */}
      <div className="flex items-center gap-3 lg:hidden">
        <LanguageSwitcher locale={locale} setLocale={setLocale} label={t.navbar.language} />
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={t.navbar.menu}
          className="text-white cursor-pointer focus:outline"
        >
          <FiAlignRight size={28} />
        </button>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-18 right-0 left-0 bg-Primary text-white p-4 rounded-lg shadow-lg z-50 flex flex-col gap-2"
        >
          <Link
            href="#about"
            className="transition hover:underline hover:decoration-2 hover:underline-offset-4 "
          >
            {t.navbar.about}
          </Link>
          <Link
            href="#projects"
            className="transition hover:underline hover:underline-offset-4 "
          >
            {t.navbar.projects}
          </Link>
          <Link
            href="#services"
            className="transition hover:underline hover:underline-offset-4 "
          >
            {t.navbar.services}
          </Link>
          <Link
            href="#testimonials"
            className="transition hover:underline hover:underline-offset-4 "
          >
            {t.navbar.testimonials}
          </Link>
        </motion.div>
      )}
      <div className="hidden lg:block">
        <LanguageSwitcher locale={locale} setLocale={setLocale} label={t.navbar.language} />
      </div>
    </motion.nav>
  );
};

const LanguageSwitcher = ({ locale, setLocale, label }) => (
  <div
    className="flex items-center gap-1 text-sm"
    role="group"
    aria-label={label}
  >
    {["en", "fr"].map((language) => (
      <button
        key={language}
        type="button"
        onClick={() => setLocale(language)}
        aria-pressed={locale === language}
        className={`rounded px-2 py-1 transition hover:bg-white/15 ${
          locale === language ? "font-bold underline underline-offset-4" : "opacity-75"
        }`}
      >
        {language.toUpperCase()}
      </button>
    ))}
  </div>
);

export default Navbar;
