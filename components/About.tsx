"use client"

import { useState, useRef } from "react"
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion"
import { Code, Lightbulb, Compass, Zap, Heart } from "lucide-react"

export default function About() {
  const [activeTab, setActiveTab] = useState("passion")
  const containerRef = useRef<HTMLDivElement | null>(null)

  // Respecte "Réduire les animations" côté OS
  const prefersReducedMotion = useReducedMotion()

  const isInView = useInView(containerRef, { once: false, margin: "-100px" })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Animations plus douces sur mobile / RRM
  const opacity = prefersReducedMotion
    ? 1
    : useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  const y = prefersReducedMotion
    ? 0
    : useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [40, 0, 0, -40])

  const tabs = [
    { id: "passion", label: "Passion", icon: Heart },
    { id: "skills", label: "Expertise", icon: Code },
    { id: "approach", label: "Approach", icon: Lightbulb },
    { id: "vision", label: "Vision", icon: Compass },
  ] as const

  const tabContent = {
    passion:
      "I don't just write code—I craft digital experiences that resonate. Every line of code I write is fueled by a deep-seated passion for solving complex problems and creating solutions that make a difference in people's lives. Technology isn't just my career; it's my canvas for innovation.",
    skills:
      "My technical arsenal spans the full development spectrum: from crafting responsive frontends with React and Next.js to building robust backends with Java and Spring Boot. I architect systems that are not just functional, but secure, scalable, and optimized for performance—where elegant code meets practical application.",
    approach:
      "I approach development as both a science and an art. The science lies in writing clean, efficient code that performs flawlessly. The art is in creating intuitive interfaces and seamless experiences that delight users. This balance of technical precision and creative energy defines my work and sets it apart.",
    vision:
      "In a rapidly evolving digital landscape, I'm committed to staying at the cutting edge. I continuously explore emerging technologies and methodologies, pushing boundaries to create solutions that aren't just current—they're forward-thinking. My goal is to build applications that stand the test of time while embracing innovation.",
  } as const

  const wordAnimation = {
    hidden: { opacity: 0, y: 16 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.035,
        duration: 0.45,
      },
    }),
  }

  const title = "Transforming Ideas into Digital Reality"
  const titleWords = title.split(" ")

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-gray-900 to-gray-800 py-16 sm:py-20"
    >
      {/* Blobs décoratifs limités au viewport pour éviter tout overflow horizontal */}
      <div className="pointer-events-none absolute inset-0 opacity-10 [mask-image:radial-gradient(closest-side,black,transparent)]">
        <div className="absolute left-6 top-16 h-28 w-28 rounded-full bg-red-500 blur-3xl sm:h-40 sm:w-40" />
        <div className="absolute bottom-16 right-6 h-40 w-40 rounded-full bg-red-500 blur-3xl sm:h-60 sm:w-60" />
      </div>

      <motion.div
        ref={containerRef}
        style={{ opacity: prefersReducedMotion ? undefined : (opacity as any), y: prefersReducedMotion ? undefined : (y as any) }}
        className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6"
      >
        {/* En-tête */}
        <div className="mb-12 flex flex-col items-center sm:mb-16">
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
            whileInView={prefersReducedMotion ? {} : { scale: 1, opacity: 1 }}
            viewport={{ amount: 0.25, once: false }}
            transition={{ duration: 0.6 }}
            className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-red-500 to-red-500 sm:h-16 sm:w-16"
            aria-hidden
          >
            <Zap size={28} className="text-white sm:size-8" />
          </motion.div>

          <div className="mb-3 text-center sm:mb-4">
            {titleWords.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                custom={i}
                initial={prefersReducedMotion ? undefined : "hidden"}
                whileInView={prefersReducedMotion ? undefined : "visible"}
                viewport={{ amount: 0.3, once: false }}
                variants={wordAnimation}
                className="mr-1.5 inline-block bg-gradient-to-r from-red-500 to-red-500 bg-clip-text text-[clamp(1.4rem,6vw,2.2rem)] font-extrabold text-transparent sm:mr-2 sm:text-[clamp(2rem,4.2vw,3rem)]"
              >
                {word}
              </motion.span>
            ))}
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { width: 0 }}
            whileInView={prefersReducedMotion ? {} : { width: "96px" }}
            viewport={{ amount: 0.25, once: false }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-6 h-[3px] w-24 bg-gradient-to-r from-red-500 to-red-500 sm:mb-8"
          />
        </div>

        {/* Contenu principal */}
        <div className="grid grid-cols-1 items-stretch gap-8 sm:gap-10 md:grid-cols-2">
          {/* Col gauche */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -40 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
            viewport={{ amount: 0.2, once: false }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-500/15 to-red-500/15 blur-xl" />
            <div className="relative rounded-xl border border-gray-700 bg-gray-800/80 p-5 shadow-xl backdrop-blur-sm sm:p-7">
              <h3 className="mb-3 text-xl font-bold text-white sm:mb-4 sm:text-2xl">
                Who I Am
              </h3>
              <p className="mb-0 text-[15px] leading-relaxed text-gray-300 sm:mb-6 sm:text-base">
                I'm a passionate Full Stack Developer who transforms ideas into
                powerful digital solutions. My journey in technology is driven
                by curiosity and a relentless pursuit of excellence.
              </p>
            </div>
          </motion.div>

          {/* Col droite : Tabs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 40 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
            viewport={{ amount: 0.2, once: false }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="overflow-hidden rounded-xl border border-gray-700 bg-gray-800/50 shadow-xl backdrop-blur-sm">
              {/* Barre d'onglets : scroll horizontal amélioré pour mobile */}
              <div
                className={[
                  "flex snap-x snap-mandatory overflow-x-auto",
                  "[-ms-overflow-style:none] [scrollbar-width:none]",
                  "[&::-webkit-scrollbar]:hidden",
                  "-mx-2 px-2", // respirations aux bords
                ].join(" ")}
                role="tablist"
                aria-label="About section tabs"
              >
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  const active = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      role="tab"
                      aria-selected={active}
                      aria-controls={`panel-${tab.id}`}
                      className={[
                        "mr-2 inline-flex snap-start items-center whitespace-nowrap rounded-lg px-4 py-3 text-sm transition-all sm:text-[15px]",
                        active
                          ? "border-b-2 border-red-500 text-white"
                          : "text-gray-300 hover:text-white",
                      ].join(" ")}
                    >
                      <Icon className="mr-2 h-4 w-4" />
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              {/* Contenu onglet */}
              <motion.div
                key={activeTab}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                id={`panel-${activeTab}`}
                role="tabpanel"
                className="p-5 sm:p-6"
              >
                <p className="text-[15px] leading-relaxed text-gray-300 sm:text-base">
                  {tabContent[activeTab as keyof typeof tabContent]}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ amount: 0.2, once: false }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center sm:mt-16"
        >
          <div className="relative inline-block">
            <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-red-500/20 to-red-500/20 blur-xl" />
            <a
              href="#contact"
              className="relative inline-block rounded-full px-6 py-3 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-red-500/20 sm:px-8 sm:py-3.5 sm:text-base bg-gradient-to-r from-red-500 to-red-500"
            >
              Let's Create Something Amazing
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Fade bas de section sécurisé (pas d’overflow) */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-gray-800 to-transparent sm:h-24" />
    </section>
  )
}
