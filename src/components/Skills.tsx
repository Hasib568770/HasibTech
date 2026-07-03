import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Code, Globe, BookOpen, Star, Sparkles } from "lucide-react";
import { SkillItem } from "../types";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<"All" | "AI & Tech" | "Web Development" | "Languages" | "Research & Scholars">("All");

  const skillCategories = [
    { id: "All", name: "All Expertise", icon: null },
    { id: "AI & Tech", name: "AI & Automation", icon: <Cpu className="h-4 w-4" /> },
    { id: "Web Development", name: "Web Development", icon: <Code className="h-4 w-4" /> },
    { id: "Languages", name: "Languages", icon: <Globe className="h-4 w-4" /> },
    { id: "Research & Scholars", name: "Research & Scholars", icon: <BookOpen className="h-4 w-4" /> }
  ] as const;

  const skills: SkillItem[] = [
    {
      name: "Prompt Engineering & Optimization",
      level: "Expert",
      category: "AI & Tech",
      description: "Crafting highly robust system instructions, multi-shot templates, and variables optimization for LLMs.",
      iconName: "Cpu"
    },
    {
      name: "AI Agents & Custom GPTs",
      level: "Expert",
      category: "AI & Tech",
      description: "Developing custom GPT instances, conversational workflows, and AI assistants connecting via APIs.",
      iconName: "Cpu"
    },
    {
      name: "Workflow Automations (v0, Cursor, Claude)",
      level: "Expert",
      category: "AI & Tech",
      description: "Leveraging generative coding engines and automation utilities to design and prototype rapid full-stack software.",
      iconName: "Cpu"
    },
    {
      name: "React.js & TypeScript",
      level: "Proficient",
      category: "Web Development",
      description: "Building fast, declarative single-page applications and custom components with strong static typing.",
      iconName: "Code"
    },
    {
      name: "Tailwind CSS & Responsive Layouts",
      level: "Expert",
      category: "Web Development",
      description: "Designing gorgeous, premium mobile-first user interfaces using clean, high-performance tailwind utilities.",
      iconName: "Code"
    },
    {
      name: "JavaScript (ES6+) & Express Servers",
      level: "Proficient",
      category: "Web Development",
      description: "Writing modern asynchronous client-side scripts and server routes proxying database and API services.",
      iconName: "Code"
    },
    {
      name: "Classical Arabic Analysis & Research",
      level: "Native-level",
      category: "Languages",
      description: "Native-level literary understanding of classical religious scripts, poetry, syntax (Nahw/Sarf), and lexicography.",
      iconName: "Globe"
    },
    {
      name: "Bengali Writing & Composition",
      level: "Native-level",
      category: "Languages",
      description: "Native writing skill, fluent rhetoric, and translation capabilities in advanced academic and theological registers.",
      iconName: "Globe"
    },
    {
      name: "Urdu & Hindi (Verbal)",
      level: "Fluent",
      category: "Languages",
      description: "Strong verbal fluency, conversational capacity, and textual translation comprehension of classical Urdu archives.",
      iconName: "Globe"
    },
    {
      name: "Hadith Literature Methodology",
      level: "Academic",
      category: "Research & Scholars",
      description: "Deep study of narrators (Asma al-Rijal), text analysis, and historical authentication methods (Takhrij).",
      iconName: "BookOpen"
    },
    {
      name: "Islamic Law & Jurisprudence (Fiqh)",
      level: "Academic",
      category: "Research & Scholars",
      description: "Academic training in classical jurisprudence principles (Usul al-Fiqh) and comparative religious law systems.",
      iconName: "BookOpen"
    },
    {
      name: "Academic Editing & Translation",
      level: "Proficient",
      category: "Research & Scholars",
      description: "Professional translation from Arabic/Urdu to Bengali, cross-referencing references with classical standards.",
      iconName: "BookOpen"
    }
  ];

  const filteredSkills = activeCategory === "All" 
    ? skills 
    : skills.filter(sk => sk.category === activeCategory);

  // Helper to determine skill meter colors based on category
  const getCategoryTheme = (category: SkillItem["category"]) => {
    switch (category) {
      case "AI & Tech":
        return { text: "text-teal-400", bg: "bg-teal-500", border: "border-teal-500/20", glow: "shadow-[0_0_12px_rgba(20,184,166,0.3)]" };
      case "Web Development":
        return { text: "text-blue-400", bg: "bg-blue-500", border: "border-blue-500/20", glow: "shadow-[0_0_12px_rgba(59,130,246,0.3)]" };
      case "Languages":
        return { text: "text-emerald-400", bg: "bg-emerald-500", border: "border-emerald-500/20", glow: "shadow-[0_0_12px_rgba(16,185,129,0.3)]" };
      case "Research & Scholars":
        return { text: "text-yellow-500", bg: "bg-yellow-500", border: "border-yellow-500/20", glow: "shadow-[0_0_12px_rgba(234,179,8,0.3)]" };
    }
  };

  return (
    <section id="skills" className="py-24 bg-[#07080b] px-4">
      <div className="mx-auto max-w-5xl">
        
        {/* Heading */}
        <div className="mb-16 text-center sm:text-left">
          <p className="font-mono text-xs text-teal-400 uppercase tracking-widest mb-3">02 / Skillset</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center justify-center sm:justify-start gap-2.5">
            Skills & Expertise
            <Sparkles className="h-5 w-5 text-yellow-500" />
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-teal-500 to-emerald-500 mt-4 rounded-full mx-auto sm:mx-0"></div>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-10 border-b border-gray-900 pb-6">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono tracking-wider uppercase border transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-gradient-to-r from-teal-500/10 to-emerald-500/10 border-teal-500 text-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.15)]"
                  : "bg-gray-900/40 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
              }`}
              id={`skill-filter-${cat.id.toLowerCase().replace(/\s/g, "-")}`}
            >
              {cat.icon}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          id="skills-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((sk) => {
              const theme = getCategoryTheme(sk.category);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={sk.name}
                  className="p-5 rounded-2xl border border-gray-800 bg-gray-900/20 hover:bg-gray-900/40 hover:border-gray-700/60 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header line */}
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="font-display font-bold text-sm text-white tracking-wide">{sk.name}</h3>
                      <span className={`shrink-0 px-2.5 py-1 text-[9px] font-mono rounded-md border ${theme.border} ${theme.text} uppercase`}>
                        {sk.level}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-gray-400 leading-relaxed mb-6">
                      {sk.description}
                    </p>
                  </div>

                  {/* Level visual meter */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono text-gray-500">
                      <span>{sk.category}</span>
                      <span className={theme.text}>
                        {sk.level === "Expert" || sk.level === "Native-level" ? "95%" : sk.level === "Proficient" ? "85%" : "75%"}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-800/80 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ 
                          width: sk.level === "Expert" || sk.level === "Native-level" ? "95%" : sk.level === "Proficient" ? "85%" : "75%" 
                        }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={`h-full rounded-full ${theme.bg} ${theme.glow}`}
                      />
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom micro-info */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between p-4 rounded-xl border border-gray-800 bg-gray-900/10 text-xs text-gray-500 text-center gap-4">
          <span className="font-mono">Total categories mapped: 4 domains</span>
          <span className="font-mono flex items-center gap-1.5 justify-center">
            <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500 animate-pulse" />
            Synthesizing tradition & technology dynamically
          </span>
        </div>

      </div>
    </section>
  );
}
