import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Bot, ChevronUp, Github, Linkedin, Facebook, Sparkles } from "lucide-react";

// Section imports
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Timeline from "./components/Timeline";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import AIAssistant from "./components/AIAssistant";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scrolls for dynamic navbar updates & progress tracking
  useEffect(() => {
    const handleScroll = () => {
      // Navbar threshold
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Scroll to top button threshold
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Progress bar calculation
      const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (windowHeight > 0) {
        const progress = (window.scrollY / windowHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "about" },
    { name: "Skills", href: "skills" },
    { name: "Credentials", href: "education" },
    { name: "Projects", href: "projects" },
    { name: "Contact", href: "contact" }
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for sticky navbar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
    }
  };

  const triggerAITwin = () => {
    window.dispatchEvent(new CustomEvent("open-ai-twin"));
  };

  return (
    <div className="min-h-screen bg-[#07080b] text-gray-200 antialiased selection:bg-teal-500/30 selection:text-teal-300">
      
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-teal-500 via-emerald-500 to-yellow-500 z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
        id="scroll-progress-indicator"
      />

      {/* Header / Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? "bg-[#07080b]/80 border-b border-gray-900/80 backdrop-blur-md py-4" 
            : "bg-transparent py-6"
        }`}
        id="navbar-header"
      >
        <div className="mx-auto max-w-5xl px-4 flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 group cursor-pointer"
            id="navbar-logo"
          >
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-teal-400 transition-colors">
              Nasrullah Hasib<span className="text-teal-500">.</span>
            </span>
            <span className="hidden sm:inline-block font-mono text-[9px] border border-gray-800 text-gray-500 px-1.5 py-0.5 rounded">
              AI & TECH + RESEARCH
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm" id="desktop-nav">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="font-medium text-gray-400 hover:text-white hover:text-glow transition-all duration-200 text-xs uppercase tracking-wider cursor-pointer"
              >
                {link.name}
              </button>
            ))}
            
            {/* AI Assistant Callout */}
            <button
              onClick={triggerAITwin}
              className="flex items-center gap-1.5 rounded-lg bg-teal-950/40 border border-teal-500/30 text-teal-400 hover:bg-teal-500 hover:text-white hover:border-teal-500 px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer"
              id="ai-twin-nav-btn"
            >
              <Bot className="h-3.5 w-3.5" />
              <span>AI Twin</span>
            </button>
          </nav>

          {/* Mobile Navigation Toggle */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={triggerAITwin}
              className="flex p-2 items-center justify-center rounded-lg bg-teal-950/30 border border-teal-500/20 text-teal-400"
              aria-label="Ask AI Twin"
              id="ai-twin-mobile-nav-btn"
            >
              <Bot className="h-4 w-4 animate-pulse" />
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Toggle Menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[65px] bg-[#07080b]/98 z-35 backdrop-blur-lg flex flex-col justify-between p-6 border-b border-gray-900 md:hidden"
            id="mobile-nav-drawer"
          >
            <nav className="flex flex-col gap-6 py-6">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="text-left font-display text-xl font-bold text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </button>
              ))}
              <div className="h-px bg-gray-900 my-2"></div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  triggerAITwin();
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 p-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/10"
              >
                <Bot className="h-4 w-4" />
                <span>Chat with Nasrullah Hasib AI Twin</span>
              </button>
            </nav>

            <div className="flex flex-col gap-3 text-center border-t border-gray-900 pt-6">
              <p className="text-xs text-gray-500 font-mono">Mirpur, Dhaka, Bangladesh</p>
              <div className="flex justify-center gap-4 text-gray-400">
                <a href="https://github.com/nasrullahhasib27" target="_blank" referrerPolicy="no-referrer" className="hover:text-white"><Github className="h-4 w-4" /></a>
                <a href="https://linkedin.com/in/md-nasrullah" target="_blank" referrerPolicy="no-referrer" className="hover:text-white"><Linkedin className="h-4 w-4" /></a>
                <a href="https://facebook.com/nasrullahhasib27" target="_blank" referrerPolicy="no-referrer" className="hover:text-white"><Facebook className="h-4 w-4" /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Sections */}
      <main className="relative">
        <Hero 
          onExploreWork={() => scrollToSection("projects")} 
          onTalkWithAI={triggerAITwin} 
        />
        <About />
        <Skills />
        <Timeline />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="py-12 bg-[#050608] border-t border-gray-950 px-4 text-center text-sm text-gray-500 space-y-6" id="footer-section">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="font-display font-extrabold text-white tracking-wide">
              Nasrullah Hasib<span className="text-teal-500">.</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              AI Specialist | Web Developer | Researcher in Islamic Studies
            </p>
          </div>

          {/* Quick Shortcuts */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-mono">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="hover:text-teal-400 transition-colors uppercase tracking-wider cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-gray-950 max-w-5xl mx-auto"></div>

        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between text-xs font-mono gap-4">
          <p>© {new Date().getFullYear()} Nasrullah Hasib. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5 justify-center text-gray-600">
            <Sparkles className="h-3 w-3 text-teal-500" />
            Synthesizing Tradition & Innovation
          </p>
        </div>
      </footer>

      {/* Floating AI Assistant Panel */}
      <AIAssistant />

      {/* Back to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-24 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-gray-800 bg-[#0d0f14]/80 text-gray-400 hover:text-white hover:border-gray-700 backdrop-blur-sm cursor-pointer shadow-lg"
            aria-label="Back to top"
            id="back-to-top-btn"
          >
            <ChevronUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
