import { motion } from "motion/react";
import { GraduationCap, Award, Calendar, BookOpen, Clock } from "lucide-react";
import { EducationItem } from "../types";

export default function Timeline() {
  const educationTimeline: EducationItem[] = [
    {
      id: "titumir",
      degree: "Bachelor of Arts (Islamic Studies)",
      institution: "Govt. Titumir College (Affiliated with University of Dhaka)",
      status: "Running",
      period: "Present",
      description: "Undergoing a comprehensive secular academic Bachelor's degree, exploring historical Islamic developments, theological philosophy, and scientific interactions."
    },
    {
      id: "dawra",
      degree: "Dawra-e-Hadith (Master's in Islamic Studies)",
      institution: "Madrasa Darur Rashad, Mirpur, Dhaka",
      status: "Completed (Jaiyed Jiddan)",
      period: "Graduated",
      description: "An intensive study of the major books of Hadith (Sihah al-Sittah), focusing on textual analysis, chains of narrators (Isnad), jurisprudence, and theological research. Graduated with Jaiyed Jiddan (Very Good / First Class equivalent) distinction."
    },
    {
      id: "fazilat",
      degree: "Fazilat (Hon's in Islamic Studies & Arabic)",
      institution: "Madrasa Darur Rashad, Mirpur, Dhaka",
      status: "Completed (Jaiyed Jiddan)",
      period: "Graduated",
      description: "Advanced Arabic linguistics, rhetoric, comparative religious jurisprudence (Fiqh), Islamic history, and classical literature. Graduated with Jaiyed Jiddan (Very Good) grade."
    },
    {
      id: "hsc",
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Harun Mollah College",
      status: "Completed",
      period: "Completed",
      description: "Secondary collegiate education following the general national curriculum, balancing arts, language, and humanities."
    },
    {
      id: "ssc",
      degree: "Secondary School Certificate (SSC)",
      institution: "Rashid Adarsha High School",
      status: "Completed",
      period: "Completed",
      description: "General secondary school education, developing core fundamentals in English, mathematics, social sciences, and Bengali."
    }
  ];

  return (
    <section id="education" className="py-24 bg-[#0a0b0e] border-y border-gray-900 px-4">
      <div className="mx-auto max-w-5xl">
        
        {/* Heading */}
        <div className="mb-20 text-center sm:text-left">
          <p className="font-mono text-xs text-teal-400 uppercase tracking-widest mb-3">03 / Credentials</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center justify-center sm:justify-start gap-2.5">
            Academic Journey
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-teal-500 to-emerald-500 mt-4 rounded-full mx-auto sm:mx-0"></div>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="relative border-l border-gray-800 ml-4 sm:ml-32 pl-8 sm:pl-12 space-y-12">
          
          {educationTimeline.map((item, idx) => {
            const isRunning = item.status === "Running";
            return (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={item.id}
                className="relative"
              >
                {/* Timeline node icon */}
                <div className={`absolute -left-14 sm:-left-18 top-0 flex h-10 w-10 items-center justify-center rounded-xl border ${
                  isRunning 
                    ? "bg-[#091b1a] border-teal-500 text-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.3)] animate-pulse" 
                    : "bg-gray-900 border-gray-800 text-yellow-500/85"
                }`}>
                  {isRunning ? (
                    <Clock className="h-5 w-5" />
                  ) : (
                    <GraduationCap className="h-5 w-5" />
                  )}
                </div>

                {/* Left Date label for desktop */}
                <div className="absolute -left-36 top-2 hidden sm:block text-right w-24">
                  <span className="font-mono text-xs text-gray-500 uppercase tracking-wider block">
                    {item.period}
                  </span>
                  <span className={`text-[10px] font-mono uppercase mt-1 inline-block px-2 py-0.5 rounded ${
                    isRunning 
                      ? "bg-teal-950/40 text-teal-400 border border-teal-500/20" 
                      : "bg-gray-950 text-gray-400 border border-gray-900"
                  }`}>
                    {item.status.split(" ")[0]}
                  </span>
                </div>

                {/* Main Card Content */}
                <div className="p-6 rounded-2xl border border-gray-800 bg-gray-900/10 hover:bg-gray-900/20 hover:border-gray-700/55 transition-all">
                  {/* Mobile-only tags */}
                  <div className="flex sm:hidden flex-wrap items-center gap-2 mb-3 text-[10px] font-mono">
                    <span className="text-gray-400 bg-gray-950 border border-gray-900 px-2 py-0.5 rounded">
                      {item.period}
                    </span>
                    <span className={`px-2 py-0.5 rounded ${
                      isRunning 
                        ? "bg-teal-950/40 text-teal-400 border border-teal-500/20" 
                        : "bg-gray-950 text-gray-400 border border-gray-900"
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white mb-1.5 flex flex-wrap items-center gap-2">
                    {item.degree}
                    {item.status.includes("Jaiyed") && (
                      <span className="inline-flex items-center gap-1 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 font-mono text-[9px] font-semibold px-2 py-0.5 rounded uppercase tracking-wider">
                        <Award className="h-3 w-3" />
                        Jaiyed Jiddan Distinction
                      </span>
                    )}
                  </h3>
                  
                  <p className="font-sans font-medium text-xs text-teal-400 mb-3 uppercase tracking-wide">
                    {item.institution}
                  </p>
                  
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
