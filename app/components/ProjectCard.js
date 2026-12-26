"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { PiFilmReel } from "react-icons/pi";
import { FaCodeBranch } from "react-icons/fa";
import { RiCodeBoxFill, RiTriangleFill } from "react-icons/ri";
import { CgFigma } from "react-icons/cg";
import { useLanguage } from "../i18n/LanguageProvider";

const ProjectCard = ({
  id,
  imageDev,
  name,
  nameSociete,
  role,
  desc,
  linkSociete,
  liveSite,
  codeGitlab,
  iconLists = ["/images/re.svg", "/images/node-js.svg"],
}) => {
  const [activeCard, setActiveCard] = useState("dev");
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.02,
        y: -4,
        boxShadow: "0px 12px 30px rgba(0,0,0,0.1)",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      className="relative h-full w-full rounded"
    >
      {/* Dev */}
      {activeCard === "dev" && (
        <div className="h-full w-full p-4 rounded-xl shadow-lg bg-white transition-all duration-300 flex flex-col">
          <div className="relative overflow-hidden rounded-md aspect-[16/9]">
            <img
              src={imageDev}
              alt="image"
              className="h-40 w-full rounded-md object-cover sm:h-[200px]"
            />
          </div>

          <div className="flex flex-1 flex-col items-center justify-start gap-4 mt-4">
            <div className="flex h-full flex-col items-start gap-2 w-full">
              <div className="flex justify-between w-full">
                <h3 className="text-left font-semibold text-lg sm:text-xl">
                  {name}
                </h3>

                {nameSociete && (
                  <Link
                    href={linkSociete}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <p className="text-sm text-Primary hover:underline">
                      {nameSociete}
                    </p>
                  </Link>
                )}
              </div>

              {nameSociete && role && (
                <p className="text-sm text-gray-500 italic">{t.projects.role}: {role}</p>
              )}
              <p className="text-sm text-gray-700">{desc}</p>

              <div className="flex items-center">
                {iconLists.map((icon, index) => (
                  <div
                    key={icon}
                    className="border border-gray-200 shadow-sm rounded-full bg-white w-10 h-10 flex justify-center items-center"
                    style={{
                      transform: `translateX(-${5 * index * 2}px)`,
                    }}
                  >
                    <img src={icon} alt={icon} className="p-2" />
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-start w-full mt-auto pt-3 gap-2">
                <Link href={liveSite}>
                  <div className="flex items-center gap-1 text-sm text-blue-600 cursor-pointer hover:underline">
                    <p>{t.projects.live}</p>
                    <PiFilmReel />
                  </div>
                </Link>
                <Link href={codeGitlab}>
                  <div className="flex items-center gap-1 text-sm text-gray-600 cursor-pointer hover:underline">
                    <p>{t.projects.code}</p>
                    <FaCodeBranch />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default ProjectCard;
