"use client"

import { motion, useReducedMotion } from "framer-motion"
import Image from "next/image"
import {
  SiNestjs,
  SiReact,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiKubernetes,
  SiTensorflow,
  SiNumpy,
  SiPytorch,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss3,
  SiMysql,
  SiGitlab,
  SiGithub,
  SiLinux,
  SiOracle,
  SiSpring,
  SiDotnet,
  SiJenkins,
  SiOpencv,
} from "react-icons/si"

const skills = {
  Frontend: [
    { name: "React", icon: <SiReact size={32} /> },
    { name: "TypeScript", icon: <SiTypescript size={32} /> },
    { name: "JavaScript", icon: <SiJavascript size={32} /> },
    { name: "HTML", icon: <SiHtml5 size={32} /> },
    { name: "CSS", icon: <SiCss3 size={32} /> },
  ],
  Backend: [
    { name: "NestJS", icon: <SiNestjs size={32} /> },
    { name: "Python", icon: <SiPython size={32} /> },
    { name: "Spring Boot", icon: <SiSpring size={32} /> },
    { name: ".NET", icon: <SiDotnet size={32} /> },
    // Ces trois visuels restent identiques, mais passent en <Image> pour la netteté et la perf
    {
      name: "Java",
      icon: (
        <span className="inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded">
          <Image src="/java.png" alt="Java" width={32} height={32} className="h-8 w-8 object-contain" />
        </span>
      ),
    },
    {
      name: "C",
      icon: (
        <span className="inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded">
          <Image src="/c.png" alt="C" width={32} height={32} className="h-8 w-8 object-contain" />
        </span>
      ),
    },
    {
      name: "C++",
      icon: (
        <span className="inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded">
          <Image src="/c-.png" alt="C++" width={32} height={32} className="h-8 w-8 object-contain" />
        </span>
      ),
    },
  ],
  Database: [
    { name: "MongoDB", icon: <SiMongodb size={32} /> },
    { name: "PostgreSQL", icon: <SiPostgresql size={32} /> },
    { name: "MySQL", icon: <SiMysql size={32} /> },
    { name: "Oracle", icon: <SiOracle size={32} /> },
  ],
  DevOps: [
    { name: "Docker", icon: <SiDocker size={32} /> },
    { name: "Kubernetes", icon: <SiKubernetes size={32} /> },
    { name: "GitHub", icon: <SiGithub size={32} /> },
    { name: "GitLab", icon: <SiGitlab size={32} /> },
    { name: "Linux", icon: <SiLinux size={32} /> },
    { name: "CI/CD Pipeline", icon: <span className="text-lg">🛠️</span> },
    { name: "Jenkins", icon: <SiJenkins size={32} /> },
  ],
  "Machine Learning": [
    { name: "TensorFlow", icon: <SiTensorflow size={32} /> },
    { name: "PyTorch", icon: <SiPytorch size={32} /> },
    { name: "NumPy", icon: <SiNumpy size={32} /> },
    { name: "OpenCV", icon: <SiOpencv size={32} /> },
  ],
} as const

export default function Skills() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="skills" className="bg-gray-900 py-16 text-white sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <motion.h2
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ amount: 0.25, once: false }}
          transition={{ duration: 0.8 }}
          className="mb-10 text-center text-[clamp(1.75rem,6vw,2.5rem)] font-extrabold bg-gradient-to-r from-red-500 to-red-500 bg-clip-text text-transparent sm:mb-12"
        >
          Skills
        </motion.h2>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(skills).map(([category, techs], index) => (
            <motion.div
              key={category}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ amount: 0.2, once: false }}
              transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : index * 0.08 }}
              className="rounded-2xl border border-gray-700 bg-gray-800/50 p-5 shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-red-500/40 sm:p-6"
            >
              <h3 className="mb-4 text-lg font-semibold bg-gradient-to-r from-red-500 to-red-500 bg-clip-text text-transparent sm:text-xl">
                {category}
              </h3>

              <ul className="flex flex-wrap gap-4 sm:gap-5">
                {techs.map(({ name, icon }) => (
                  <li key={name}>
                    <div
                      className={[
                        "group flex flex-col items-center",
                        "text-[13px] sm:text-sm transition-colors hover:text-red-500",
                        "focus-within:text-red-500",
                      ].join(" ")}
                    >
                      <button
                        type="button"
                        aria-label={name}
                        className={[
                          "rounded-full bg-gray-700 p-3 shadow-inner transition-all",
                          "group-hover:ring-2 group-hover:ring-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500",
                          "sm:p-3.5",
                        ].join(" ")}
                      >
                        {icon}
                      </button>
                      <span className="mt-2">{name}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
