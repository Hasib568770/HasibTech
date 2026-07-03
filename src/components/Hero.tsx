import { motion } from "motion/react";
import { ArrowUpRight, Bot, BookOpen, ChevronDown } from "lucide-react";
import profilePic from "../picture/WhatsApp Image 2026-06-07 at 11.34.00 PM.jpeg";

interface HeroProps {
  onExploreWork: () => void;
  onTalkWithAI: () => void;
}

export default function Hero({ onExploreWork, onTalkWithAI }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07080b] pt-16 px-4"
    >
      {/* Dynamic Background Grids and Glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 z-0"></div>
      
      {/* Light blobs representing the duality of AI (Teal) and scholarly wisdom (Gold) */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-yellow-500/5 blur-[120px] animate-pulse-slow [animation-delay:4s]"></div>

      <div className="relative z-10 w-full max-w-5xl text-center">
        {/* Subtle Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-950/20 px-4 py-1.5 text-xs font-mono tracking-wider text-teal-400 uppercase mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
          </span>
          Welcome to the Digital Portal
        </motion.div>

        {/* Profile Picture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, type: "spring" }}
          className="mx-auto w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-4 border-teal-500/20 shadow-[0_0_40px_rgba(20,184,166,0.15)] mb-8"
        >
          <img 
            src={profilePic} 
            alt="Nasrullah Hasib" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Display Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-white mb-6"
        >
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-white to-gray-400">
            Nasrullah Hasib
          </span>
          <span className="block text-2xl sm:text-4xl md:text-5xl font-light text-teal-400 mt-2 font-sans tracking-wide">
            AI Specialist & Web Developer
          </span>
        </motion.h1>

        {/* Tagline / Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mx-auto max-w-2xl text-base sm:text-lg text-gray-400 leading-relaxed font-sans mb-12"
        >
          "Blending modern technology with deep traditional knowledge — building smart, clean, and meaningful digital experiences"
        </motion.p>

        {/* Dual Core Badges (Duality of background) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-14 text-sm font-mono text-gray-400"
        >
          <div className="flex items-center gap-2 rounded-xl bg-gray-900/60 border border-gray-800 px-4 py-2.5">
            <Bot className="h-4 w-4 text-teal-400" />
            <span>AI Systems & Web Dev</span>
          </div>
          <div className="h-px w-8 bg-gray-800 hidden sm:block"></div>
          <div className="flex items-center gap-2 rounded-xl bg-gray-900/60 border border-gray-800 px-4 py-2.5">
            <BookOpen className="h-4 w-4 text-yellow-500" />
            <span>Islamic Studies & Research</span>
          </div>
        </motion.div>

        {/* Buttons / CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row justify-center gap-4 items-center px-4"
        >
          <button
            onClick={onExploreWork}
            className="group relative flex w-full sm:w-auto items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-teal-500/10 hover:shadow-teal-500/20 active:scale-98 transition-all cursor-pointer"
            id="explore-work-btn"
          >
            <span>View My Work</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          
          <button
            onClick={onTalkWithAI}
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-gray-800 bg-gray-900/40 px-7 py-4 text-sm font-semibold text-gray-300 hover:text-white hover:bg-gray-800/60 active:scale-98 transition-all cursor-pointer"
            id="talk-with-ai-btn"
          >
            <Bot className="h-4 w-4 text-teal-400" />
            <span>Chat with AI Twin</span>
          </button>
        </motion.div>
      </div>

      {/* Floating Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[10px] font-mono tracking-widest uppercase text-gray-500">Scroll down</span>
        <ChevronDown className="h-4 w-4 text-teal-400 animate-bounce" />
      </div>
    </section>
  );
}
