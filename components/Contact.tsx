'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { InboxIcon as EnvelopeIcon, LinkedinIcon } from 'lucide-react'

export default function Contact() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="contact" className="bg-black py-16 sm:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <motion.h2
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ amount: 0.25, once: false }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center text-[clamp(1.75rem,6vw,2.5rem)] font-extrabold text-white sm:mb-12"
        >
          Contact
        </motion.h2>

        <div className="mx-auto max-w-md">
          <motion.ul
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ amount: 0.2, once: false }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4 sm:space-y-6"
          >
            {/* Email */}
            <li>
              <a
                href="mailto:elghazisilia@gmail.com"
                aria-label="Send email to elghazisilia@gmail.com"
                className={[
                  "group flex items-center gap-3 rounded-xl border border-white/10",
                  "bg-white/5 px-4 py-3 sm:px-5 sm:py-3.5",
                  "text-gray-200 transition-colors hover:bg-white/10 focus:outline-none",
                  "focus-visible:ring-2 focus-visible:ring-red-500/70",
                  "break-words",
                ].join(' ')}
              >
                <EnvelopeIcon className="h-5 w-5 shrink-0 text-red-500 sm:h-6 sm:w-6" />
                <span className="min-w-0 break-words">
                  elghazisilia@gmail.com
                </span>
              </a>
            </li>

            {/* LinkedIn */}
            <li>
              <a
                href="https://linkedin.com/in/silia-el-ghazi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open LinkedIn profile silia-el-ghazi"
                className={[
                  "group flex items-center gap-3 rounded-xl border border-white/10",
                  "bg-white/5 px-4 py-3 sm:px-5 sm:py-3.5",
                  "text-gray-200 transition-colors hover:bg-white/10 focus:outline-none",
                  "focus-visible:ring-2 focus-visible:ring-red-500/70",
                  "break-words",
                ].join(' ')}
              >
                <LinkedinIcon className="h-5 w-5 shrink-0 text-red-500 sm:h-6 sm:w-6" />
                <span className="min-w-0 break-words">
                  linkedin.com/in/silia-el-ghazi
                </span>
              </a>
            </li>
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
