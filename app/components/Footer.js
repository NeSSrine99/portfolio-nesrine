"use client";

import { useLanguage } from "../i18n/LanguageProvider";
import { FaLocationArrow, FaGithub, FaLinkedin, FaGitlab } from "react-icons/fa6";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/NeSSrine99",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nesrine-nasri-b6a348244/",
    Icon: FaLinkedin,
  },
  {
    label: "GitLab",
    href: "https://gitlab.com/nesrinasri99",
    Icon: FaGitlab,
  },
];

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-gray-100 bg-white px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl bg-gray-50 px-6 py-12 text-center sm:px-10 sm:py-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            {t.contact.footerTitle}
            <span className="text-Primary">{t.contact.footerAccent}</span>
            {t.contact.footerTitleEnd}
          </h2>
          <p className="mx-auto my-5 max-w-xl text-base leading-7 text-gray-600">
            {t.contact.footerDescription}
          </p>
          <a
            href="mailto:nesrinasri99@gmail.com"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-Primary px-6 py-3 font-medium text-white transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-Primary"
          >
            {t.contact.getInTouch}
            <FaLocationArrow aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-gray-100 pt-6 text-sm text-gray-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Nesrin Nasri</p>
          <nav aria-label="Social media">
            <ul className="flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:border-Primary hover:text-Primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-Primary"
                  >
                    <Icon aria-hidden="true" size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
