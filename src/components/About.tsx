"use client";

import { motion } from "framer-motion";
import { BookOpen, Brain, Target, Coffee } from "lucide-react";

const highlights = [
  {
    icon: BookOpen,
    title: "Education",
    desc: "Pursuing BS in Artificial Intelligence — 6th Semester",
    color: "text-neon-purple",
    borderColor: "hover:border-neon-purple/50",
  },
  {
    icon: Brain,
    title: "Interests",
    desc: "Deep Learning, NLP, Computer Vision, Edge AI",
    color: "text-neon-blue",
    borderColor: "hover:border-neon-blue/50",
  },
  {
    icon: Target,
    title: "Goal",
    desc: "Building AI systems that solve real-world problems",
    color: "text-neon-cyan",
    borderColor: "hover:border-neon-cyan/50",
  },
  {
    icon: Coffee,
    title: "Fun Fact",
    desc: "Fueled by coffee and research papers",
    color: "text-neon-purple",
    borderColor: "hover:border-neon-purple/50",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-neon-purple/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-neon-blue/5 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-neon-blue font-mono text-sm mb-4 block">&lt;about&gt;</span>
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-16 max-w-6xl mx-auto">
          {/* Avatar Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/5 flex justify-center"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute inset-[-8px] rounded-2xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-cyan opacity-30 animate-spin-slow blur-sm" />
              
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-slate-700/50">
                {/* Gradient avatar background */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-neon-blue/30 to-neon-purple/30 flex items-center justify-center mb-4 border border-slate-700">
                        <span className="text-4xl font-bold font-display text-white">A</span>
                      </div>
                      <p className="text-slate-400 font-mono text-sm">Anees</p>
                      <p className="text-slate-600 font-mono text-xs mt-1">AI Researcher</p>
                    </div>
                  </div>
                </div>
                
                {/* Overlay grid */}
                <div className="absolute inset-0 grid-bg opacity-20" />
              </div>

              {/* Floating badges */}
              <motion.div
                className="absolute -top-4 -right-4 glass px-3 py-1.5 rounded-full text-xs font-mono text-neon-cyan"
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                Python 🐍
              </motion.div>
              <motion.div
                className="absolute -bottom-4 -left-4 glass px-3 py-1.5 rounded-full text-xs font-mono text-neon-purple"
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 3, delay: 1 }}
              >
                TensorFlow 🧠
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-3/5"
          >
            <h3 className="text-2xl md:text-3xl font-bold font-display mb-6 text-white">
              AI Student & <span className="text-neon-cyan">Future Innovator</span>
            </h3>
            <p className="text-slate-400 mb-4 leading-relaxed text-lg">
              I am a <span className="text-neon-cyan font-medium">6th Semester Artificial Intelligence student</span> with 
              a deep passion for data and algorithms. My journey involves exploring the depths of Machine Learning, 
              Deep Learning, and Natural Language Processing.
            </p>
            <p className="text-slate-500 mb-8 leading-relaxed">
              I believe in the transformative power of AI to solve humanity&apos;s most pressing challenges. 
              From optimizing healthcare diagnostics to building smarter educational tools, I&apos;m committed 
              to creating technology that makes a meaningful impact.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.4 }}
                    viewport={{ once: true }}
                    className={`group bg-slate-900/50 p-4 rounded-xl border border-slate-800 ${item.borderColor} transition-all hover:bg-slate-900`}
                  >
                    <Icon className={`${item.color} mb-2 group-hover:scale-110 transition-transform`} size={22} />
                    <h4 className="font-semibold text-white text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <span className="text-neon-blue font-mono text-sm">&lt;/about&gt;</span>
        </motion.div>
      </div>
    </section>
  );
}
