  "use client";

  import React from "react";
  import Button from "./Button";

  import { motion } from "framer-motion";
  import { FiMail, FiPhone } from "react-icons/fi";
  import { useLanguage } from "../i18n/LanguageProvider";

  const Header = () => {
    const { t } = useLanguage();
    const phoneNumber = "+216 55891277";
    const email = "nesrinasri99@gmail.com";

    return (
      <header className="bg-white relative bg-[url('/images/background.jfif')] bg-cover bg-center text-white rounded-b-4xl pb-20 lg:h-[600px] sm:h-[550px] ">
        <div className="absolute inset-0 bg-black/60 rounded-b-4xl"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 flex flex-col items-start text-left gap-4 pt-32 px-4 lg:px-0 max-w-3xl mx-auto"
        >
          <p className="text-sm tracking-wide uppercase ">
            {t.header.greeting}
          </p>
          <h1 className="text-3xl lg:text-4xl font-bold leading-tight">
            {t.header.headline}
          </h1>
          <p className="lg:text-lg text-m tracking-widest font-light">
            {t.header.tagline}
          </p>
          <div className="flex flex-col items-start gap-2 text-sm sm:flex-row sm:gap-5">
            <a
              href={`tel:${phoneNumber}`}
              aria-label={`${t.header.phone}: ${phoneNumber}`}
              className="flex items-center gap-2 hover:underline"
            >
              <FiPhone aria-hidden="true" />
              <span>{phoneNumber}</span>
            </a>
            <a
              href={`mailto:${email}`}
              aria-label={`${t.header.email}: ${email}`}
              className="flex items-center gap-2 hover:underline"
            >
              <FiMail aria-hidden="true" />
              <span>{email}</span>
            </a>
          </div>
          <Button href="#projects">{t.header.button}</Button>
        </motion.div>
      </header>
    );
  };

  export default Header;
