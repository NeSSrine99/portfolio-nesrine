"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGitlab, FaFileDownload } from "react-icons/fa";
import { useLanguage } from "../i18n/LanguageProvider";

const ContactCard = () => {
  const { locale, t } = useLanguage();
  const [activeLink, setActiveLink] = useState(null);
  const activeIndex =
    activeLink?.locale === locale ? activeLink.index : null;
  const collapsedOffset = 156;
  const links = [
    {
      href: "https://www.linkedin.com/in/nesrine-nasri-b6a348244/",
      icon: <FaLinkedin />,
      label: "LinkedIn",
    },
    {
      href: "https://gitlab.com/nesrinasri99",
      icon: <FaGitlab />,
      label: "GitLab",
    },
    {
      href:
        locale === "fr"
          ? "/images/CV-Nesrine-FR.pdf"
          : "/images/CV-Nesrine-EN.pdf",
      icon: <FaFileDownload />,
      label: t.contact.downloadCv,
      download: true,
    },
  ];

  return (
    <div className="fixed top-1/2 right-0 -translate-y-1/2 z-50">
      <div className="space-y-2">
        {links.map((link, index) => (
          <motion.a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            download={link.download}
            aria-label={link.label}
            initial={false}
            animate={{ x: activeIndex === index ? 0 : collapsedOffset }}
            onHoverStart={() => setActiveLink({ locale, index })}
            onHoverEnd={() => setActiveLink(null)}
            onFocus={() => setActiveLink({ locale, index })}
            onBlur={() => setActiveLink(null)}
            transition={{ type: "spring", stiffness: 300 }}
            className="flex w-52 items-center text-white px-4 py-2 rounded-l-full shadow-lg overflow-hidden"
            style={{
              background:
                "conic-gradient(from 0deg, #ec4899, #8b5cf6, #3b82f6, #ec4899)",
            }}
          >
            <div className="text-xl">{link.icon}</div>
            <motion.span
              animate={{ opacity: activeIndex === index ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className="ml-2 whitespace-nowrap"
            >
              {link.label}
            </motion.span>
          </motion.a>
        ))}
      </div>
    </div>
  );
};

export default ContactCard;
