"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import Image from "next/image"
import { GithubIcon, ExternalLinkIcon, X, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const projects = [
  {
    title: "Advanced Internship Management Platform",
    description: "Spring Boot, React.js, PostgreSQL, Python",
    image: "/Mirai2.jpg",
    github: "https://github.com/silia1/MIRAI.git",
    demo: "/A.mp4",
  },
  {
    title: "EMOVISION – Real-Time Emotion Detection with Computer Vision",
    description: "Python, OpenCV, TensorFlow, NumPy, Pandas, CNN, Matplotlib, Streamlit, Flask",
    image: "/9.png",
    github: "https://github.com/silia1/EMOVISION-MLOPS-project-.git",
  },
  {
    title: "Children's Activity Management",
    description: "Laravel, Vue.js, PL/SQL, Docker",
    image: "/A.jfif",
    github: "https://github.com/silia1/Children-s-Activity-Management-Plateform.git",
    demo: "https://youtu.be/e1oxxrIgGJA",
  },
  {
    title: "Club Activity Management",
    description: "Nest.js, SQL, Next.js",
    image: "/clubhub.png",
    github: "https://github.com/silia1/Clubhub-Project.git",
    demo: "https://youtu.be/ksEMMN1GQpQ",
  },
]

const miniProjects = [
  { title: "Deploiement sur Kubernetes avec Jenkins", description: "Docker, Jenkins, sonarqube, trivy, argo", image: "/new2.png", github: "https://github.com/silia1/Deploiement-sur-Kubernetes-avec-Jenkins.git" },
  { title: "CICD Pipeline To Deploy To Kubernetes Cluster Using Jenkins", description: "Docker, Jenkins, Kubernetes", image: "/new.png", github: "https://github.com/silia1/project-CICD-Pipeline-To-Deploy-To-Kubernetes-Cluster-Using-Jenkins.git" },
  { title: "Deployed-Java-Applications-with-Docker-and-Kubernetes", description: "Java, Docker, Kubernetes", image: "/3.png", github: "https://github.com/silia1/Deployed-Java-Applications-with-Docker-and-Kubernetes.git" },
  { title: "CI/CD Pipeline using GitHub Action's", description: "Docker, Github Actions", image: "/4.png", github: "https://github.com/silia1/CI-CD-Pipeline-using-GitHub-Action-s.git" },
  { title: "JAVAFX-application-gestion-Ecole", description: "Java, JAVAFX", image: "/5.jpeg", github: "https://github.com/silia1/JAVAFX-application-gestion-Ecole-.git" },
  { title: "Chat using websocket", description: "Spring Boot, Websocket", image: "/6.png", github: "https://github.com/silia1/auth-with-email-validation-using-Spring-boot-Spring-security.git" },
  { title: "Student System Management", description: "Spring MVC, Thymeleaf, Spring Data JPA, MySQL database", image: "/7.png", github: "https://github.com/silia1/spring-boot-student-management-.git" },
  { title: "JSP Servlet", description: "Spring MVC, Thymeleaf, Spring Data JPA, MySQL database", image: "/11.png", github: "https://github.com/silia1/une-Application-Web-en-JSP-Servlet.git" },
  { title: "Security : spring security with email validation", description: "Spring Boot, Spring Security", image: "/22.jpg", github: "https://github.com/silia1/une-Application-Web-en-JSP-Servlet.git" },
]

export default function Projects() {
  const prefersReducedMotion = useReducedMotion()
  const [showVideo, setShowVideo] = useState(false)
  const [videoUrl, setVideoUrl] = useState("")
  const [activeTab, setActiveTab] = useState<"main" | "mini">("main")
  const [currentPage, setCurrentPage] = useState(0)
  const projectsPerPage = 8
  const totalPages = Math.ceil(miniProjects.length / projectsPerPage)

  const containerRef = useRef<HTMLDivElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)

  const openVideo = (url: string) => {
    setVideoUrl(url)
    setShowVideo(true)
  }
  const closeVideo = () => {
    setShowVideo(false)
    setVideoUrl("")
  }

  const nextPage = () => setCurrentPage((p) => Math.min(p + 1, totalPages - 1))
  const prevPage = () => setCurrentPage((p) => Math.max(p - 1, 0))
  const currentMiniProjects = miniProjects.slice(currentPage * projectsPerPage, (currentPage + 1) * projectsPerPage)

  const scrollToProjects = () => {
    containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  // Bloquer le scroll quand le modal est ouvert + fermer avec ESC
  useEffect(() => {
    document.body.style.overflow = showVideo ? "hidden" : ""
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideo()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [showVideo])

  return (
    <section id="projects" className="relative bg-gradient-to-b from-gray-900 to-gray-950 py-16 sm:py-20">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6" ref={containerRef}>
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ amount: 0.25, once: false }}
          transition={{ duration: 0.8 }}
          className="mb-10 text-center sm:mb-16"
        >
          <h2 className="mb-3 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-[clamp(2rem,8vw,3rem)] font-extrabold text-transparent">
            Projects
          </h2>
          <div className="mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-orange-500 to-red-600" />
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
            A collection of my work showcasing my skills and experience in software development
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="mb-8 flex justify-center sm:mb-10">
          <div role="tablist" aria-label="Project categories" className="inline-flex rounded-lg bg-gray-800 p-1">
            <button
              onClick={() => setActiveTab("main")}
              role="tab"
              aria-selected={activeTab === "main"}
              className={cn(
                "px-5 py-2 text-sm font-medium transition-all duration-200 rounded-md sm:px-6",
                activeTab === "main"
                  ? "bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg"
                  : "text-gray-300 hover:text-white"
              )}
            >
              Main Projects
            </button>
            <button
              onClick={() => setActiveTab("mini")}
              role="tab"
              aria-selected={activeTab === "mini"}
              className={cn(
                "px-5 py-2 text-sm font-medium transition-all duration-200 rounded-md sm:px-6",
                activeTab === "mini"
                  ? "bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg"
                  : "text-gray-300 hover:text-white"
              )}
            >
              Mini Projects
            </button>
          </div>
        </div>

        {/* Main Projects */}
        <AnimatePresence mode="wait">
          {activeTab === "main" && (
            <motion.div
              key="main-projects"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? {} : { opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2"
            >
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                  viewport={{ amount: 0.2, once: false }}
                  transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : index * 0.08 }}
                  whileHover={prefersReducedMotion ? {} : { y: -5 }}
                  className="group overflow-hidden rounded-xl border border-gray-700 bg-gradient-to-br from-gray-800 to-gray-900 shadow-lg"
                >
                  <div className="relative overflow-hidden">
                    <div className="aspect-[16/9] w-full">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black to-transparent p-4 pt-10 transition-transform duration-300 group-hover:translate-y-0">
                      <p className="text-sm text-gray-300">{project.description}</p>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white sm:text-xl">{project.title}</h3>
                      <div className="flex items-center gap-3">
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open GitHub repository"
                          className="text-gray-300 transition-colors hover:text-orange-500"
                          whileHover={prefersReducedMotion ? {} : { scale: 1.15, rotate: 5 }}
                        >
                          <GithubIcon size={20} />
                        </motion.a>
                        {project.demo && (
                          <motion.button
                            onClick={() => openVideo(project.demo!)}
                            aria-label="View demo"
                            className="text-gray-300 transition-colors hover:text-orange-500"
                            whileHover={prefersReducedMotion ? {} : { scale: 1.15, rotate: -5 }}
                          >
                            <ExternalLinkIcon size={20} />
                          </motion.button>
                        )}
                      </div>
                    </div>

                    {project.demo && (
                      <button
                        onClick={() => openVideo(project.demo!)}
                        className="mt-3 transform rounded-md bg-gradient-to-r from-orange-500 to-red-600 px-4 py-2 text-sm text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:from-orange-600 hover:to-red-700"
                      >
                        View Demo
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Mini Projects */}
          {activeTab === "mini" && (
            <motion.div
              key="mini-projects"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? {} : { opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {currentMiniProjects.map((miniProject, index) => (
                  <motion.div
                    key={miniProject.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                    whileInView={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                    viewport={{ amount: 0.2, once: false }}
                    transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : index * 0.05 }}
                    whileHover={prefersReducedMotion ? {} : { y: -5 }}
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-gray-700 bg-gradient-to-br from-gray-800 to-gray-900 shadow-md"
                  >
                    <div className="relative overflow-hidden">
                      <div className="aspect-[16/10] w-full">
                        <Image
                          src={miniProject.image || "/placeholder.svg"}
                          alt={miniProject.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <motion.a
                          href={miniProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open GitHub repository"
                          className="rounded-full bg-gray-900/80 p-2 text-white transition-colors hover:text-orange-500"
                          whileHover={prefersReducedMotion ? {} : { scale: 1.2, rotate: 5 }}
                        >
                          <GithubIcon size={18} />
                        </motion.a>
                      </div>
                    </div>

                    <div className="flex grow flex-col justify-between p-4">
                      <h3 className="mb-1 line-clamp-2 text-sm font-bold text-white">{miniProject.title}</h3>
                      <p className="mt-1 text-xs text-gray-400">{miniProject.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex justify-center">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={prevPage}
                      disabled={currentPage === 0}
                      aria-label="Previous page"
                      className={cn(
                        "rounded-full p-2 transition-all duration-200",
                        currentPage === 0
                          ? "cursor-not-allowed text-gray-600"
                          : "text-gray-300 hover:bg-gray-700 hover:text-white"
                      )}
                    >
                      <ChevronLeft size={20} />
                    </button>

                    <div className="text-sm text-gray-300">
                      {currentPage + 1} / {totalPages}
                    </div>

                    <button
                      onClick={nextPage}
                      disabled={currentPage === totalPages - 1}
                      aria-label="Next page"
                      className={cn(
                        "rounded-full p-2 transition-all duration-200",
                        currentPage === totalPages - 1
                          ? "cursor-not-allowed text-gray-600"
                          : "text-gray-300 hover:bg-gray-700 hover:text-white"
                      )}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? {} : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
              // fermer au clic sur l’overlay (pas sur le contenu)
              if (e.target === e.currentTarget) closeVideo()
            }}
          >
            <motion.div
              ref={modalRef}
              initial={prefersReducedMotion ? false : { scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? {} : { scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-gray-700 bg-gray-800 shadow-2xl"
            >
              <div className="absolute right-2 top-2 z-10 p-1.5">
                <button
                  onClick={closeVideo}
                  aria-label="Close video"
                  className="rounded-full bg-gray-900/70 p-2 text-gray-300 transition-colors hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="aspect-video">
                {videoUrl.includes("youtu") ? (
                  <iframe
                    src={videoUrl
                      .replace("youtu.be/", "youtube.com/embed/")
                      .replace("youtube.com/watch?v=", "youtube.com/embed/")}
                    className="h-full w-full"
                    allowFullScreen
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                ) : (
                  <video src={videoUrl} controls autoPlay className="h-full w-full">
                    Your browser does not support the video tag.
                  </video>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating back-to-top (vers le haut de la section) */}
      <motion.button
        onClick={scrollToProjects}
        aria-label="Back to top of projects"
        className="fixed bottom-6 right-6 z-20 rounded-full bg-gradient-to-r from-orange-500 to-red-600 p-3 text-white shadow-lg transition-all duration-300 hover:shadow-xl sm:bottom-8 sm:right-8"
        whileHover={prefersReducedMotion ? {} : { scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <ChevronLeft size={24} className="rotate-90" />
      </motion.button>
    </section>
  )
}
