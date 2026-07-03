import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Github, Code, Globe, Bot, BookOpen, Layers, X, Sparkles } from "lucide-react";
import { ProjectItem } from "../types";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const projects: ProjectItem[] = [
    {
      id: "almarkazul-madani",
      title: "Al-Markazul Ilmi Al-Madani Website",
      subtitle: "Official Academic Madrasah Web Platform",
      description: "An elegant, highly responsive official website built for Al-Markazul Ilmi Al-Madani, integrating academic courses, circulars, and schedules.",
      longDescription: "A premium, customized educational website built for Al-Markazul Ilmi Al-Madani Madrasah. Designed with a clean layout and modern user experience to showcase course modules, admission guidelines, daily and prayer schedules, and academic news. It is fully responsive, lightweight, accessible, and fast-loading, ensuring parents, students, and scholars can access theological and academic resources seamlessly.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Web Architecture"],
      imageUrl: "bg-gradient-to-br from-[#121c24] via-[#091015] to-[#040608]",
      liveUrl: "https://almarkazulilmialmadani.com/"
    },
    {
      id: "ai-chatbot",
      title: "AI Chatbot Assistant System",
      subtitle: "Intelligent Conversational Agent & RAG",
      description: "An advanced conversational chatbot built to deliver contextual answers, powered by customized system prompts and model parameter fine-tuning.",
      longDescription: "This project showcases specialized proficiency in generative artificial intelligence. By integrating cutting-edge large language models, the chatbot optimizes response flows based on multi-shot examples and safety guards. It includes support for custom tool integrations, markdown processing, and contextual conversation memory, providing the ultimate template for smart customer engagement or personal workflow assistants.",
      tech: ["Gemini API", "Claude", "Prompt Engineering", "TypeScript", "Node.js"],
      imageUrl: "bg-gradient-to-br from-[#0c2423] via-[#091515] to-[#040909]"
    },
    {
      id: "islamic-platform",
      title: "Islamic Research Knowledge Portal",
      subtitle: "Classical Hadith & Fiqh Indexer",
      description: "A digital search and indexing system designed for researchers to analyze classical Islamic references and translations quickly.",
      longDescription: "This platform is born from Nasrullah Hasib's dual skills in theological studies and software development. It indexes classical Arabic treatises, Hadith compilations (Sihah al-Sittah), and comparative jurisprudence. The app lets researchers search keywords in both Arabic and Bengali, comparing linguistic nuances and viewing scholarly annotations, drastically speeding up theological verification processes.",
      tech: ["React.js", "D3.js", "Tailwind CSS", "Arabic NLP", "Fuzzy Search"],
      imageUrl: "bg-gradient-to-br from-[#241d0c] via-[#151209] to-[#090804]"
    },
    {
      id: "personal-blog",
      title: "Theology & Tech Chronicles",
      subtitle: "High-Performance Personal Blog",
      description: "A fast, minimal, static-first blogging application optimized for writing and sharing thoughts on AI, tech trends, and theological research.",
      longDescription: "A minimalist publication system utilizing optimized markdown parsing, lighting-fast load times, and custom-designed dark visual typography. It serves as Nasrullah Hasib's primary voice to publish bilingual articles (English and Bengali) focusing on the preservation of classical literature through AI indexing, computational linguistics, and modern workflow tools.",
      tech: ["Vite", "Markdown Parser", "Tailwind CSS", "Bilingual Support"],
      imageUrl: "bg-gradient-to-br from-[#0e1726] via-[#090e18] to-[#04060b]"
    },
    {
      id: "portfolio-portal",
      title: "Nasrullah Hasib Digital Portal",
      subtitle: "This Full-Stack Premium Portfolio",
      description: "A secure full-stack website featuring a dark mode luxury aesthetic, responsive grids, and an interactive Gemini-powered AI twin.",
      longDescription: "This very website represents Nasrullah Hasib's design sense and technical execution. Running on an Express + Vite backend, it proxies conversational requests through to the modern @google/genai SDK, allowing users to talk directly with an AI representation of Nasrullah Hasib. It utilizes modern typography, strict ESM/CJS esbuild compiling, fluid responsive layouts, and elegant framer-motion micro-interactions.",
      tech: ["React 19", "Express", "@google/genai", "Motion", "Tailwind CSS"],
      imageUrl: "bg-gradient-to-br from-[#1c1c24] via-[#111115] to-[#08080a]"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-[#07080b] px-4">
      <div className="mx-auto max-w-5xl">
        
        {/* Heading */}
        <div className="mb-16 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs text-teal-400 uppercase tracking-widest mb-3">04 / Portfolio</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Selected Works
            </h2>
            <div className="h-1 w-12 bg-gradient-to-r from-teal-500 to-emerald-500 mt-4 rounded-full mx-auto sm:mx-0"></div>
          </div>
          <p className="text-gray-500 font-mono text-xs text-center sm:text-right">
            Click on any project to explore details
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="projects-grid">
          {projects.map((proj) => (
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="group cursor-pointer rounded-2xl border border-gray-800 bg-gray-900/10 hover:border-gray-700/55 overflow-hidden flex flex-col h-full shadow-lg"
            >
              {/* Cover visual representation with custom gradients mimicking screens */}
              <div className={`h-48 ${proj.imageUrl} relative flex items-center justify-center p-6 border-b border-gray-900`}>
                <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                <div className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg bg-gray-950/80 border border-gray-800 text-gray-400 group-hover:text-teal-400 group-hover:border-teal-500/30 transition-colors">
                  <ArrowUpRight className="h-4 w-4" />
                </div>

                {/* Conceptual Vector Graphics Inside Card Covers */}
                {proj.id === "ai-chatbot" && (
                  <Bot className="h-12 w-12 text-teal-500/40 group-hover:scale-110 group-hover:text-teal-500/60 transition-all duration-300" />
                )}
                {proj.id === "islamic-platform" && (
                  <BookOpen className="h-12 w-12 text-yellow-500/40 group-hover:scale-110 group-hover:text-yellow-500/60 transition-all duration-300" />
                )}
                {proj.id === "personal-blog" && (
                  <Code className="h-12 w-12 text-blue-500/40 group-hover:scale-110 group-hover:text-blue-500/60 transition-all duration-300" />
                )}
                {proj.id === "portfolio-portal" && (
                  <Layers className="h-12 w-12 text-purple-500/40 group-hover:scale-110 group-hover:text-purple-500/60 transition-all duration-300" />
                )}
              </div>

              {/* Text details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="font-mono text-[10px] text-teal-400 uppercase tracking-widest block mb-1">
                    {proj.subtitle}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-teal-300 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[9px] font-mono bg-gray-950/80 text-gray-400 px-2 py-0.5 rounded border border-gray-900"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
              id="project-detail-modal-backdrop"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-800 bg-[#0d0f14] text-gray-200 shadow-2xl"
                id="project-detail-modal"
              >
                {/* Visual Header */}
                <div className={`h-40 ${selectedProject.imageUrl} relative flex items-center justify-center p-6`}>
                  <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg bg-gray-950/80 border border-gray-800 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    id="close-modal-btn"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="text-center">
                    <span className="font-mono text-[9px] text-teal-400 uppercase tracking-widest block mb-1">
                      {selectedProject.subtitle}
                    </span>
                    <h3 className="font-display font-bold text-xl text-white">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Body details */}
                <div className="p-6 space-y-6">
                  <div className="space-y-3">
                    <h4 className="font-mono text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-teal-500" />
                      Project Overview
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                      {selectedProject.longDescription || selectedProject.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Architectural Tech Stack</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-mono bg-teal-950/20 text-teal-400 px-3 py-1 rounded-lg border border-teal-500/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions / Status */}
                  <div className="pt-4 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-[10px] font-mono text-gray-500 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Deployment Ready / Fully Functional
                    </span>
                    <div className="flex w-full sm:w-auto items-center gap-3">
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 justify-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-xs font-semibold text-white shadow-lg shadow-teal-500/10 hover:shadow-teal-500/20 hover:brightness-110 transition-all cursor-pointer"
                        >
                          <span>Visit Live Site</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-xs font-semibold text-gray-300 hover:text-white hover:border-gray-700 transition-all cursor-pointer"
                      >
                        Return to Gallery
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
