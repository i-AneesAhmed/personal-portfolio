import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import StatsCounter from "@/components/StatsCounter";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import ScrollToTop from "@/components/ScrollToTop";
import MouseGlow from "@/components/MouseGlow";
import LoadingScreen from "@/components/LoadingScreen";
import { Github, Linkedin, Twitter, Heart, ArrowUpRight } from "lucide-react";

const footerLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const footerSocials = [
  { icon: Github, href: "https://github.com/anees-ai", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/anees-ai", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/anees_ai", label: "Twitter" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0f1e] text-slate-200">
      <LoadingScreen />
      <MouseGlow />
      <Navbar />
      <Hero />
      
      <div className="bg-gradient-dark">
        <About />
        <StatsCounter />
        <Skills />
      </div>
      
      <Projects />
      
      <div className="bg-gradient-dark">
        <Experience />
        <Testimonials />
      </div>
      
      <Contact />

      {/* Advanced Footer */}
      <footer className="relative pt-16 pb-8 border-t border-slate-800/50">
        {/* Gradient divider */}
        <div className="section-divider absolute top-0 left-0 right-0" />
        
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <a href="#" className="text-2xl font-bold font-mono text-white inline-block mb-4">
                ANEES<span className="text-neon-blue">.AI</span>
              </a>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                AI student & researcher passionate about building intelligent systems 
                that solve real-world problems. Let&apos;s create something amazing together.
              </p>
              <div className="flex gap-3">
                {footerSocials.map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-900 text-slate-500 hover:text-white hover:bg-slate-800 transition-all border border-slate-800"
                      aria-label={social.label}
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
              <div className="grid grid-cols-2 gap-2">
                {footerLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-slate-500 hover:text-neon-cyan text-sm transition-colors flex items-center gap-1 group"
                  >
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter / CTA */}
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Let&apos;s Work Together</h4>
              <p className="text-slate-500 text-sm mb-4">
                Interested in collaboration? Feel free to reach out.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300 hover:text-neon-blue hover:border-neon-blue/30 transition-all"
              >
                Get in Touch <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-600 text-xs">
              © {new Date().getFullYear()} Anees. All rights reserved.
            </p>
            <p className="text-slate-600 text-xs flex items-center gap-1">
              Built with <Heart size={12} className="text-red-500" /> using Next.js & Tailwind CSS
            </p>
          </div>
        </div>
      </footer>

      <ScrollToTop />
    </main>
  );
}
