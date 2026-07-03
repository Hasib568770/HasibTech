import { motion } from "motion/react";
import { GraduationCap, Brain, Languages, Compass, FileText, CheckCircle2 } from "lucide-react";

export default function About() {
  const coreHighlights = [
    {
      icon: <Brain className="h-5 w-5 text-teal-400" />,
      title: "AI Specialist",
      desc: "Skilled in prompt engineering, workflow automations, custom AI agents, and RAG architectures."
    },
    {
      icon: <GraduationCap className="h-5 w-5 text-yellow-500" />,
      title: "Islamic Scholar",
      desc: "Advanced traditional education (Dawra-e-Hadith) combined with academic research at college level."
    },
    {
      icon: <Languages className="h-5 w-5 text-emerald-400" />,
      title: "Multilingual Researcher",
      desc: "Able to read, translate, and cross-examine texts in Bengali, Arabic, Urdu, Hindi, and English."
    }
  ];

  const languages = [
    { name: "Bengali (বাংলা)", level: "Native Proficiency", status: "Native" },
    { name: "Arabic (العربية)", level: "High Scholarly Research, Classical Script & Fusha", status: "Fluent / Academic" },
    { name: "Urdu (اردو)", level: "Fluent Speaking & Textual Comprehension", status: "Fluent" },
    { name: "Hindi (हिन्दी)", level: "Fluent Speaking & Verbal Communication", status: "Fluent" },
    { name: "English", level: "Professional Reading, Writing & Documentation", status: "Proficient" }
  ];

  return (
    <section id="about" className="py-24 bg-[#0a0b0e] border-y border-gray-900 px-4">
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mb-16 text-center sm:text-left">
          <p className="font-mono text-xs text-teal-400 uppercase tracking-widest mb-3">01 / Profile</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            About Me
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-teal-500 to-emerald-500 mt-4 rounded-full mx-auto sm:mx-0"></div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Avatar Placeholder / Visual Emblem */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div 
              whileHover={{ rotate: 1 }}
              className="relative group h-80 w-80 sm:h-96 sm:w-96 rounded-2xl overflow-hidden border border-gray-800 bg-[#0e1117] p-8 flex flex-col justify-between shadow-2xl"
              id="about-visual-avatar"
            >
              {/* Abstract decorative graphic inside */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-yellow-500/5 opacity-80 pointer-events-none"></div>
              
              {/* Outer circle glow */}
              <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-teal-500/10 blur-[40px] group-hover:bg-teal-500/15 transition-all"></div>
              <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-yellow-500/5 blur-[40px] group-hover:bg-yellow-500/10 transition-all"></div>

              {/* Emblem content */}
              <div className="z-10 flex justify-between items-start">
                <span className="font-mono text-[10px] text-gray-500">MDN // PORTFOLIO</span>
                <Compass className="h-5 w-5 text-teal-500/60 animate-spin-slow" />
              </div>

              {/* Center icon synthesis */}
              <div className="z-10 flex flex-col items-center justify-center my-auto py-6">
                <div className="relative flex items-center justify-center h-24 w-24 rounded-full bg-gradient-to-br from-[#121b22] to-[#181d12] border border-gray-800">
                  <div className="absolute inset-2 rounded-full border border-teal-500/30 animate-pulse"></div>
                  <GraduationCap className="absolute h-8 w-8 text-yellow-500/80 -translate-y-2" />
                  <Brain className="absolute h-6 w-6 text-teal-400/80 translate-y-3" />
                </div>
                <p className="mt-5 font-display font-bold text-lg text-white tracking-wide">Nasrullah Hasib</p>
                <p className="text-xs font-mono text-teal-400 mt-1">Mirpur, Dhaka, Bangladesh</p>
              </div>

              <div className="z-10 flex justify-between items-end border-t border-gray-800/60 pt-4 font-mono text-[9px] text-gray-500">
                <span>COORD: 23.8041° N, 90.3607° E</span>
                <span>STATUS: ACTIVE</span>
              </div>
            </motion.div>
          </div>

          {/* Description Text & Highlights */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
              <p>
                <strong className="text-teal-400 font-medium">Nasrullah Hasib</strong> is an AI Specialist and Web Developer with a strong academic background in Islamic Studies alongside advanced Madrasah education. He combines a deep understanding of language, hermeneutics, and classical textual research with modern skills in AI systems, prompt engineering, and full-stack web development.
              </p>
              <p>
                Having graduated with distinction from Madrasa Darur Rashad with <span className="text-yellow-400 font-medium">Dawra-e-Hadith (Master's level)</span> and <span className="text-yellow-400 font-medium">Fazilat (Hon's level)</span>, both with <span className="italic font-medium">Jaiyed Jiddan</span> grades, he is currently running his secular <span className="text-white font-medium">Bachelor of Arts (Honours) in Islamic Studies</span> at Govt. Titumir College.
              </p>
              <p>
                This rare combination of profound religious classical expertise and high-end software development allows him to build smart, culturally aware, and robust digital platforms designed for the future.
              </p>
            </div>

            {/* Grid highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {coreHighlights.map((hl, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-gray-800/60 bg-gray-900/30">
                  <div className="mb-2.5">{hl.icon}</div>
                  <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-1.5">{hl.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{hl.desc}</p>
                </div>
              ))}
            </div>

            {/* Language proficiency */}
            <div className="space-y-4 pt-4">
              <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                <Languages className="h-4 w-4 text-teal-400" />
                Linguistic Skills & Research Capability
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {languages.map((lang, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center justify-between p-3 rounded-lg bg-[#0e1116] border border-gray-900 text-xs text-gray-300"
                  >
                    <div>
                      <span className="font-medium text-white block">{lang.name}</span>
                      <span className="text-[10px] text-gray-500 block mt-0.5">{lang.level}</span>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 text-[9px] font-mono rounded bg-teal-950/40 border border-teal-500/20 text-teal-400 uppercase">
                      {lang.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
