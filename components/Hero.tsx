"use client"

import React, { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import Image from "next/image"
import { GithubIcon, LinkedinIcon, DribbbleIcon as BehanceIcon } from "lucide-react"
import GeometricBackground from "@/components/GeometricBackground"

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const [displayText, setDisplayText] = useState("")
  const fullText =
    "Hi,\nI'm Silia\nSoftware Engineering Student, Passionate About Full Stack Development & DevOps"

  useEffect(() => {
    if (prefersReducedMotion) {
      // Accessibilité : pas d’effet machine à écrire si l’utilisateur réduit les animations
      setDisplayText(fullText)
      return
    }

    let currentIndex = 0
    let timeoutId: NodeJS.Timeout

    const typeNextChar = () => {
      if (currentIndex < fullText.length) {
        setDisplayText(fullText.substring(0, currentIndex + 1))
        currentIndex++

        const delay = Math.floor(Math.random() * 30) + 80 // 80–110ms
        if (fullText[currentIndex - 1] === "," || fullText[currentIndex - 1] === "\n") {
          timeoutId = setTimeout(typeNextChar, delay + 250)
        } else {
          timeoutId = setTimeout(typeNextChar, delay)
        }
      }
    }

    timeoutId = setTimeout(typeNextChar, 300)
    return () => clearTimeout(timeoutId)
  }, [prefersReducedMotion])

  // Mise en forme du texte (couleurs sur "Silia", "Full Stack Development", "DevOps")
  const processedText = () => {
    const parts = displayText.split("\n")

    return (
      <>
        {parts.length > 0 && (
          <>
            {parts[0]}
            <br />
          </>
        )}

        {parts.length > 1 && (
          <>
            {parts[1].substring(0, 4)}
            {parts[1].length > 4 && <span className="text-red-500">{parts[1].substring(4)}</span>}
            <br />
          </>
        )}

        {parts.length > 2 && (
          <span className="text-[clamp(1.15rem,3.6vw,1.75rem)] md:text-[clamp(1.35rem,2.5vw,2rem)]">
            {parts[2].split("Full Stack Development").map((part, index) => {
              if (index === 0) return part
              return (
                <React.Fragment key={`fsd-${index}`}>
                  <span className="text-red-500">Full Stack Development</span>
                  {part.split("DevOps").map((subPart, subIndex) => {
                    if (subIndex === 0) return subPart
                    return (
                      <React.Fragment key={`devops-${index}-${subIndex}`}>
                        <span className="text-red-500">DevOps</span>
                        {subPart}
                      </React.Fragment>
                    )
                  })}
                </React.Fragment>
              )
            })}
          </span>
        )}
      </>
    )
  }

  return (
    <>
      {/* Fond géométrique animé (déjà optimisé) */}
      <GeometricBackground />

      <section
        id="home"
        className="relative z-10 flex min-h-[100svh] items-center text-white"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between md:flex-row md:items-center md:gap-8">
            {/* LEFT — Texte */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12 w-full text-left md:mb-0 md:w-1/2"
            >
              <h1 className="mb-4 whitespace-pre-line text-[clamp(2rem,8vw,3rem)] font-extrabold leading-tight md:text-[clamp(2.25rem,5vw,3.5rem)]">
                {processedText()}
                <span
                  aria-hidden
                  className="ml-1 inline-block h-[1em] w-[2px] bg-white animate-blink"
                />
              </h1>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="rounded-full bg-red-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70 sm:px-8 sm:py-3.5 sm:text-base"
                >
                  Contact
                </a>
              </div>

              <div className="mt-10 flex items-center gap-5">
                <a
                  href="https://linkedin.com/in/silia-el-ghazi"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open LinkedIn profile"
                  className="text-white transition-colors hover:text-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                >
                  <LinkedinIcon size={24} />
                </a>
                <a
                  href="https://github.com/silia1"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open GitHub profile"
                  className="text-white transition-colors hover:text-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                >
                  <GithubIcon size={24} />
                </a>
                <a
                  href="https://silia1.github.io/portfolio/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Behance/Dribbble portfolio"
                  className="text-white transition-colors hover:text-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/70"
                >
                  <BehanceIcon size={24} />
                </a>
              </div>
            </motion.div>

            {/* RIGHT — Blob + Image */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative flex w-full justify-center md:w-1/2"
            >
              <div
                className={[
                  "relative",
                  // Tailles responsives pour éviter les débordements sur mobile
                  "h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] md:h-[480px] md:w-[480px] lg:h-[530px] lg:w-[530px]",
                  "md:translate-x-[-6%] lg:translate-x-[-10%]",
                ].join(" ")}
              >
                {/* SVG BLOB ROUGE */}
                <svg
                  viewBox="0 0 500 500"
                  className="absolute inset-0 h-full w-full"
                  style={{ filter: "drop-shadow(0px 4px 10px rgba(0, 0, 0, 0.25))" }}
                  aria-hidden
                >
                  <path
                    d="M409.5,290.8c-19.4,79.9-118.7,139.1-209.5,121.1S31.5,295.6,41.9,206.5S169.4,37.3,260.2,55.3S428.9,210.9,409.5,290.8z"
                    fill="#ef4444"
                  />
                </svg>

                {/* CLIP-PATH SVG MASQUE */}
                <svg width="0" height="0" aria-hidden>
                  <defs>
                    <clipPath id="blob" clipPathUnits="objectBoundingBox">
                      <path d="M0.82,0.57 C0.77,0.91,0.53,1,0.29,0.94 C0.06,0.88,-0.04,0.54,0.04,0.29 C0.12,0.04,0.36,-0.03,0.6,0.03 C0.83,0.08,0.87,0.22,0.82,0.57" />
                    </clipPath>
                  </defs>
                </svg>

                {/* IMAGE MASQUÉE */}
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                  <div className="relative h-[72%] w-[72%] overflow-hidden [clip-path:url(#blob)]">
                    <Image
                      src="/JJ.png"
                      alt="Silia El Ghazi"
                      fill
                      sizes="(max-width: 640px) 72vw, (max-width: 1024px) 50vw, 480px"
                      className="object-contain object-[center_0%] scale-70 translate-x-[-1px] translate-y-[-1px]"
                      priority
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
