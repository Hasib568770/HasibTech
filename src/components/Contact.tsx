import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Github, Linkedin, Facebook, Send, CheckCircle, AlertCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const validate = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.name.trim()) {
      errors.name = "আপনার নাম বা পূর্ণ নাম লিখুন (Name is required)";
    }
    if (!formData.email.trim()) {
      errors.email = "আপনার ইমেইল অ্যাড্রেস লিখুন (Email is required)";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "একটি সঠিক ইমেইল প্রদান করুন (Invalid email format)";
    }
    if (!formData.message.trim()) {
      errors.message = "আপনার বার্তাটি লিখুন (Message is required)";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on write
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    // Simulate an elegant premium endpoint send
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0b0e] border-t border-gray-900 px-4">
      <div className="mx-auto max-w-5xl">
        
        {/* Heading */}
        <div className="mb-16 text-center sm:text-left">
          <p className="font-mono text-xs text-teal-400 uppercase tracking-widest mb-3">05 / Contact</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Get In Touch
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-teal-500 to-emerald-500 mt-4 rounded-full mx-auto sm:mx-0"></div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="font-display text-xl font-bold text-white tracking-wide">
                Let's collaborate on meaningful digital experiences
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
                Whether you need assistance with custom generative AI prompt templates, full-stack React and Express software integrations, or classical academic translations from Arabic/Urdu, feel free to reach out. Let's build something beautiful and smart.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4 py-6" id="contact-details">
              <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-900 bg-gray-900/10">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-gray-500 uppercase tracking-wider">Email Me</span>
                  <a href="mailto:nasrullahhasib27@gmail.com" className="text-sm font-medium text-white hover:text-teal-300 transition-colors">
                    nasrullahhasib27@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-900 bg-gray-900/10">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-gray-500 uppercase tracking-wider">Call Me</span>
                  <a href="tel:01407203912" className="text-sm font-medium text-white hover:text-yellow-400 transition-colors font-mono">
                    01407-203912
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-900 bg-gray-900/10">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-gray-500 uppercase tracking-wider">Location</span>
                  <span className="text-sm font-medium text-white">
                    Mirpur, Dhaka, Bangladesh
                  </span>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="space-y-3">
              <h4 className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Connect Internally</h4>
              <div className="flex gap-3">
                <a
                  href="https://github.com/nasrullahhasib27"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-800 bg-gray-900/20 text-gray-400 hover:text-white hover:border-gray-700 transition-all"
                  aria-label="GitHub Link"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="https://linkedin.com/in/md-nasrullah"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-800 bg-gray-900/20 text-gray-400 hover:text-white hover:border-gray-700 transition-all"
                  aria-label="LinkedIn Link"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://facebook.com/nasrullahhasib27"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-800 bg-gray-900/20 text-gray-400 hover:text-white hover:border-gray-700 transition-all"
                  aria-label="Facebook Link"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl border border-gray-800 bg-gray-900/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
              
              <h3 className="font-display text-lg font-bold text-white mb-6 tracking-wide z-10 relative">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5 z-10 relative" id="contact-form">
                
                {/* Status Banners */}
                <AnimatePresence mode="wait">
                  {submitStatus === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl border border-emerald-900/40 bg-emerald-950/20 text-emerald-400 text-xs sm:text-sm flex items-center gap-3"
                    >
                      <CheckCircle className="h-5 w-5 shrink-0" />
                      <div>
                        <p className="font-semibold">বার্তাটি সফলভাবে পাঠানো হয়েছে! (Message Sent Successfully)</p>
                        <p className="opacity-80 mt-0.5">Thank you! Nasrullah's AI twin or Nasrullah himself will read this message shortly.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Name Input */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-mono text-gray-400 uppercase tracking-wider">
                    Full Name / নাম
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Full Name"
                    className={`w-full bg-gray-950 border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-teal-500/30 transition-colors ${
                      formErrors.name ? "border-red-500/50 focus:border-red-500" : "border-gray-800 focus:border-teal-500"
                    }`}
                  />
                  {formErrors.name && (
                    <p className="text-[11px] text-red-400 flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {formErrors.name}
                    </p>
                  )}
                </div>

                {/* Email Input */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-mono text-gray-400 uppercase tracking-wider">
                    Email Address / ইমেইল
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@example.com"
                    className={`w-full bg-gray-950 border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-teal-500/30 transition-colors ${
                      formErrors.email ? "border-red-500/50 focus:border-red-500" : "border-gray-800 focus:border-teal-500"
                    }`}
                  />
                  {formErrors.email && (
                    <p className="text-[11px] text-red-400 flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {formErrors.email}
                    </p>
                  )}
                </div>

                {/* Message Input */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs font-mono text-gray-400 uppercase tracking-wider">
                    Your Message / বার্তা
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Type your query or collaboration request here..."
                    className={`w-full bg-gray-950 border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-teal-500/30 transition-colors resize-none ${
                      formErrors.message ? "border-red-500/50 focus:border-red-500" : "border-gray-800 focus:border-teal-500"
                    }`}
                  />
                  {formErrors.message && (
                    <p className="text-[11px] text-red-400 flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {formErrors.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:brightness-110 active:scale-98 transition-all disabled:opacity-50 cursor-pointer"
                  id="submit-contact-form-btn"
                >
                  {isSubmitting ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
