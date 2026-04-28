"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, ChevronRight, Sparkles } from "lucide-react";
import ParticleField from "./ParticleField";
import TypewriterText from "./TypewriterText";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0f1e]">
      {/* Particle Background */}
      <ParticleField />
      
      {/* Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-neon-purple/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-neon-blue/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] bg-neon-cyan/5 rounded-full blur-[100px] animate-float-slow" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      
      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay" />

      {/* Floating Code Decoration */}
      <motion.div
        className="absolute top-[15%] right-[8%] hidden lg:block opacity-20 hover:opacity-40 transition-opacity"
        animate={{ y: [0, -15, 0], rotate: [0, 2, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      >
        <pre className="text-xs text-neon-blue font-mono bg-slate-900/50 p-4 rounded-xl border border-slate-800/50">
{`class NeuralNet:
  def __init__(self):
    self.layers = []
    self.optimizer = "adam"
  
  def forward(self, x):
    for layer in self.layers:
      x = layer(x)
    return x`}
        </pre>
      </motion.div>

      {/* Floating Decoration Left */}
      <motion.div
        className="absolute bottom-[20%] left-[5%] hidden lg:block opacity-15 hover:opacity-30 transition-opacity"
        animate={{ y: [0, 10, 0], rotate: [0, -1, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
      >
        <pre className="text-xs text-neon-purple font-mono bg-slate-900/50 p-4 rounded-xl border border-slate-800/50">
{`model.compile(
  loss="categorical",
  metrics=["accuracy"]
)
model.fit(X, y, epochs=50)`}
        </pre>
      </motion.div>

      {/* Main Content */}
      <div className="z-10 text-center px-4 max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.span 
            className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full glass text-neon-cyan text-sm font-medium mb-8"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles size={14} className="animate-pulse" />
            AI Student & Researcher
          </motion.span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display tracking-tight mb-4 text-white">
            Hi, I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan animate-gradient">
              Anees
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-xl md:text-2xl lg:text-3xl font-display font-light text-slate-300 mb-4 h-[40px] md:h-[48px]"
        >
          <TypewriterText
            texts={[
              "AI Researcher",
              "ML Engineer",
              "Deep Learning Enthusiast",
              "Computer Vision Developer",
              "NLP Practitioner",
            ]}
          />
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="text-base md:text-lg text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Passionate about building intelligent systems that solve real-world problems.
          Exploring the frontiers of Neural Networks, NLP, and Computer Vision.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a 
            href="#projects" 
            className="group px-8 py-3.5 rounded-full bg-gradient-to-r from-neon-blue to-neon-cyan text-black hover:shadow-neon-blue transition-all font-bold flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            View Projects <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a 
            href="/cv.pdf" 
            className="group px-8 py-3.5 rounded-full bg-transparent border border-slate-600 hover:border-neon-purple hover:text-neon-purple transition-all font-semibold flex items-center gap-2 text-slate-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Download size={18} className="group-hover:animate-bounce" /> Download CV
          </motion.a>
          <motion.a 
            href="#contact" 
            className="group px-8 py-3.5 rounded-full glass hover:bg-slate-800/80 transition-all font-semibold flex items-center gap-2 text-slate-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Mail size={18} /> Contact Me
          </motion.a>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-600 cursor-pointer hover:text-neon-blue transition-colors"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-mono text-slate-600">Scroll Down</span>
          <ArrowDown size={24} />
        </div>
      </motion.div>
    </section>
  );
}
