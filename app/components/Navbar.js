"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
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
        <Image
          src="/images/ProfessionalPhoto.png"
          alt="Nesrine Nasri"
          width={100}
          height={100}
          priority
          className="h-12 w-12 rounded-full bg-white object-cover"
        />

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
        <LanguageSwitcher
          locale={locale}
          setLocale={setLocale}
          label={t.navbar.language}
        />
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
        <LanguageSwitcher
          locale={locale}
          setLocale={setLocale}
          label={t.navbar.language}
        />
      </div>
    </motion.nav>
  );
};

const UKFlag = () => (
  <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden="true">
    <rect width="60" height="60" fill="#012169" />
    <path d="M0 0L60 60M60 0L0 60" stroke="#fff" strokeWidth="12" />
    <path d="M0 0L60 60M60 0L0 60" stroke="#C8102E" strokeWidth="5" />
    <path d="M30 0V60M0 30H60" stroke="#fff" strokeWidth="18" />
    <path d="M30 0V60M0 30H60" stroke="#C8102E" strokeWidth="10" />
  </svg>
);

const FranceFlag = () => (
  <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden="true">
    <rect width="20" height="60" fill="#0055A4" />
    <rect x="20" width="20" height="60" fill="#fff" />
    <rect x="40" width="20" height="60" fill="#EF4135" />
  </svg>
);

const LanguageSwitcher = ({ locale, setLocale, label }) => {
  const isFrench = locale === "fr";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isFrench}
      aria-label={`${label}: Français`}
      onClick={() => setLocale(isFrench ? "en" : "fr")}
      className="relative h-8 w-16 shrink-0 cursor-pointer rounded-full bg-white/20 transition-colors hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {/* Language text, on the side opposite the flag */}
      <span
        className={`absolute top-1/2 -translate-y-1/2 text-xs font-bold ${
          isFrench ? "left-2.5" : "right-2.5"
        }`}
      >
        {isFrench ? "FR" : "EN"}
      </span>

      {/* Sliding flag */}
      <span
        className={`absolute left-1 top-1 h-6 w-6 overflow-hidden rounded-full shadow-md ring-1 ring-white transition-transform duration-300 motion-reduce:transition-none ${
          isFrench ? "translate-x-8" : "translate-x-0"
        }`}
      >
        {isFrench ? <FranceFlag /> : <UKFlag />}
      </span>
    </button>
  );
};

export default Navbar;
