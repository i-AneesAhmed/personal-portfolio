"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Linkedin, Github, Send, CheckCircle, AlertCircle, Twitter } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      showToast("success", "Message sent successfully! I'll get back to you soon.");
      setFormState({ name: "", email: "", message: "" });
    }, 2000);
  };

  const socials = [
    { icon: Github, href: "https://github.com/anees-ai", label: "GitHub", color: "hover:bg-white hover:text-black" },
    { icon: Linkedin, href: "https://linkedin.com/in/anees-ai", label: "LinkedIn", color: "hover:bg-[#0077b5] hover:text-white" },
    { icon: Twitter, href: "https://twitter.com/anees_ai", label: "Twitter", color: "hover:bg-[#1da1f2] hover:text-white" },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[120px]" />
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-neon-cyan font-mono text-sm mb-4 block">&lt;contact&gt;</span>
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-blue">Touch</span>
          </h2>
          <p className="text-slate-400">Have a project in mind or want to collaborate on research?</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold font-display text-white mb-6">Let&apos;s Connect</h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities 
              to be part of your visions. Drop me a message and I&apos;ll get back to you within 24 hours.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-slate-900 rounded-xl text-neon-blue border border-slate-800 group-hover:border-neon-blue/30 transition-all">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">Email Me</h4>
                  <p className="text-slate-500 text-sm">anees.ai.dev@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-slate-900 rounded-xl text-neon-purple border border-slate-800 group-hover:border-neon-purple/30 transition-all">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">Location</h4>
                  <p className="text-slate-500 text-sm">Islamabad, Pakistan</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <p className="text-slate-600 text-xs font-mono mb-3">// find me on</p>
              <div className="flex gap-3">
                {socials.map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-3 bg-slate-900 rounded-xl text-slate-400 border border-slate-800 ${social.color} transition-all`}
                      aria-label={social.label}
                    >
                      <Icon size={20} />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-slate-500 mb-2 font-mono">name</label>
                <input
                  type="text"
                  id="contact-name"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-neon-blue focus:shadow-neon-blue/10 text-white transition-all text-sm placeholder:text-slate-700"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-slate-500 mb-2 font-mono">email</label>
                <input
                  type="email"
                  id="contact-email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-neon-blue focus:shadow-neon-blue/10 text-white transition-all text-sm placeholder:text-slate-700"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-500 mb-2 font-mono">message</label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-neon-blue focus:shadow-neon-blue/10 text-white transition-all resize-none text-sm placeholder:text-slate-700"
                  placeholder="Tell me about your project or idea..."
                />
              </div>
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-neon-blue to-neon-cyan text-black font-bold rounded-xl hover:shadow-neon-blue transition-all flex items-center justify-center gap-2 disabled:opacity-70 text-sm"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <>Send Message <Send size={16} /></>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <span className="text-neon-cyan font-mono text-sm">&lt;/contact&gt;</span>
        </motion.div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            className={`fixed bottom-8 right-8 z-[60] px-5 py-3.5 rounded-xl font-medium text-sm flex items-center gap-3 ${
              toast.type === "success"
                ? "bg-slate-900 border border-neon-cyan/30 text-neon-cyan"
                : "bg-slate-900 border border-red-500/30 text-red-400"
            }`}
          >
            {toast.type === "success" ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
