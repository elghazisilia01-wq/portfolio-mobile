"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ExternalLink, Award, Calendar, Building } from "lucide-react"

const certifications = [
  {
    title: "Master Microservices with Spring Boot and Spring Cloud",
    description:
      "Spring Boot, Microservices, Spring Cloud, Docker, Kubernetes, Eureka, API Gateway, Resilience4J, Zipkin, Open API, Feign Client",
    issuedBy: "Udemy",
    date: "May 2025",
    image: "/microservices.jpg",
    link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-11c6250f-d5d6-40ac-80d3-608c499779f0.pdf",
  },
  {
    title: "Docker Advanced",
    description:
      "Docker networking, Docker container orchestration, Docker Compose, Docker Swarm, Docker container storage, Docker volumes, Docker security, container security, authentication.",
    issuedBy: "Coursera",
    date: "April 2025",
    image: "/docker.jpg",
    link: "https://www.coursera.org/account/accomplishments/certificate/6LZPKOQO9Z7G",
  },
  {
    title: "Cloud Computing Fundamentals",
    description:
      "Cloud Computing, Cloud Infrastructure, Cloud Migration, Cloud Security, Computing Services, Containers, Docker, Hybrid Cloud, (IaaS), (PaaS), Private Cloud, Public Cloud, Software As A Service (SaaS), Virtualization.",
    issuedBy: "Microsoft",
    date: "Mai 2025",
    image: "/cloud.jpg",
    link: "https://skills.yourlearning.ibm.com/certificate/PLAN-2EC3A305F2C3",
  },
  {
    title: "Hands-on Machine Learning Deployment: A Practical Guide to Docker, Kubernetes, and KubeFlow Pipeline.",
    description:
      "Machine Learning Deployment, Docker, Kubernetes, KubeFlow Pipeline, MLOps, MLFlow, Containerization, Orchestration, Automated Workflows, Scalable ML Models",
    issuedBy: "Professeur Abdelhak Tali - Code 212 / Ensa Tanger ",
    date: "Mai 2025",
    image: "/hands.png",
    link: "https://drive.google.com/file/d/1qaQonzcfdAtPwSC0jrhHkxdNK_jU7-DR/view?usp=drive_link",
  },
  {
    title: "C intermediate",
    description:
      "Pointers, memory management, data structures, file I/O, dynamic allocation, modular programming, error handling, linked lists, recursion, advanced functions",
    issuedBy: "Sololearn",
    date: "August 2023",
    image: "/C .jpg",
    link: "https://drive.google.com/file/d/1lZlHX30wGHuOkR4mhNwSwHijhd4cAApH/view?usp=drive_link",
  },
  {
    title: "SQL intermediate",
    description:
      "SQL Intermediate, multi-table queries, data integrity, data manipulation, joins, subqueries, data relationships, complex queries, database optimization, data analysis",
    issuedBy: "Sololearn",
    date: "August 2023",
    image: "/SQL.jpg",
    link: "https://drive.google.com/file/d/1ZtVfyLZbqOWiyjDyccqZPqRYaShBCe-i/view?usp=drive_link",
  },
  {
    title: "PHP",
    description:
      "Object-oriented programming, sessions, file handling, form validation, error handling, database integration, APIs, authentication, security, MVC pattern",
    issuedBy: "Sololearn",
    date: "August 2023",
    image: "/PHP.jpg",
    link: "https://drive.google.com/file/d/13T9lMcqdRxySITLs8YtEroOEXb-3NG-D/view?usp=drive_link",
  },
]

export default function Certifications() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="certifications"
      className="relative overflow-hidden py-16 sm:py-20"
    >
      {/* Background layers, sécurisés pour mobile (pas d’overflow) */}
      <div className="absolute inset-0 z-0 bg-gray-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,69,0,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(220,38,38,0.1),transparent_50%)]" />
      <div className="pointer-events-none absolute left-6 top-16 h-32 w-32 rounded-full bg-orange-500/5 blur-3xl sm:h-64 sm:w-64" />
      <div className="pointer-events-none absolute bottom-16 right-6 h-40 w-40 rounded-full bg-red-600/5 blur-3xl sm:h-80 sm:w-80" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.03]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Titre */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ amount: 0.25, once: false }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-16"
        >
          <h2 className="mb-3 bg-gradient-to-r from-white via-orange-100 to-orange-300 bg-clip-text text-[clamp(2rem,8vw,3.5rem)] font-extrabold text-transparent">
            Certifications
          </h2>
          <div className="mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-orange-500 to-red-600 sm:w-32" />
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Professional credentials that validate my expertise and continuous learning
          </p>
        </motion.div>

        {/* Grille responsive (1 col mobile → 2 cols md) */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
          {certifications.map((certification, index) => (
            <motion.div
              key={certification.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ amount: 0.2, once: false }}
              transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : index * 0.06 }}
              whileHover={prefersReducedMotion ? {} : { y: -4 }}
              className="group relative overflow-hidden rounded-xl border border-gray-700/50 bg-gradient-to-br from-gray-800 to-gray-900 shadow-lg transition-all duration-300 hover:shadow-orange-500/10"
            >
              {/* Décorations, limitées au conteneur */}
              <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 -translate-y-12 translate-x-12 rounded-bl-full bg-gradient-to-bl from-orange-500/10 to-transparent transition-transform duration-700 group-hover:translate-x-6 group-hover:-translate-y-6 sm:h-32 sm:w-32" />
              <div className="pointer-events-none absolute bottom-0 left-0 h-20 w-20 translate-y-10 -translate-x-10 rounded-tr-full bg-gradient-to-tr from-red-600/10 to-transparent transition-transform duration-700 group-hover:translate-y-5 group-hover:-translate-x-5 sm:h-24 sm:w-24" />

              <div className="relative z-10 flex flex-col gap-5 p-5 sm:flex-row sm:p-6">
                {/* Texte */}
                <div className="min-w-0 flex-1">
                  <motion.h3
                    className="mb-2 text-[17px] font-bold text-white transition-colors duration-300 group-hover:text-orange-300 sm:text-lg"
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.06 + 0.15 }}
                  >
                    {certification.title}
                  </motion.h3>

                  <motion.p
                    className="mb-3 text-[13.5px] leading-relaxed text-gray-300 sm:text-sm"
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.06 + 0.22 }}
                  >
                    {certification.description}
                  </motion.p>

                  <div className="mb-4 flex flex-col gap-2">
                    <motion.div
                      className="flex items-center text-xs text-gray-400"
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                      whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
                      transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.06 + 0.28 }}
                    >
                      <Building size={14} className="mr-2 text-orange-500" />
                      <span className="truncate">{certification.issuedBy}</span>
                    </motion.div>

                    <motion.div
                      className="flex items-center text-xs text-gray-400"
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                      whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
                      transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.06 + 0.34 }}
                    >
                      <Calendar size={14} className="mr-2 text-orange-500" />
                      <span>{certification.date}</span>
                    </motion.div>
                  </div>

                  {/* Lien certificat (tap-target confortable) */}
                  {certification.link && (
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                      whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.06 + 0.4 }}
                    >
                      <a
                        href={certification.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-lg border border-orange-500/30 bg-gradient-to-r from-orange-500/20 to-red-600/20 px-4 py-2 text-sm text-orange-400 transition-all duration-300 hover:text-white hover:from-orange-500 hover:to-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70"
                      >
                        <ExternalLink size={14} className="mr-2" />
                        View Certificate
                      </a>
                    </motion.div>
                  )}
                </div>

                {/* Visuel (dimensionné pour mobile, pas d’overflow) */}
                <div className="shrink-0">
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.06 + 0.22 }}
                    className="relative h-[104px] w-[176px] overflow-hidden rounded-lg border-2 border-gray-700/70 shadow-lg transition-all duration-500 group-hover:shadow-orange-500/20 sm:h-[110px] sm:w-[200px]"
                  >
                    <img
                      src={certification.image || "/placeholder.svg"}
                      alt={certification.title}
                      width={400}
                      height={220}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent opacity-60" />
                    <div
                      className="-translate-x-full absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
                      style={{ width: "200%" }}
                    />
                    <div className="absolute -right-2 -top-2 rotate-12 rounded-full bg-gradient-to-r from-orange-500 to-red-600 p-2 shadow-lg transition-transform duration-300 group-hover:rotate-0">
                      <Award size={16} className="text-white" />
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Ligne décorative basse */}
              <motion.div className="absolute left-0 right-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
