"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Code, Sparkles } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI Image Generator",
    category: "Deep Learning",
    description: "Generates realistic images from text prompts using GANs and Diffusion models. Features style transfer and resolution upscaling.",
    tech: ["Python", "PyTorch", "React", "Diffusion"],
    github: "#",
    demo: "#",
    gradient: "from-purple-600 to-pink-500",
  },
  {
    id: 2,
    title: "Sentiment Analysis Tool",
    category: "NLP",
    description: "Analyzes social media sentiment in real-time using Transformer models with 94% accuracy on benchmark datasets.",
    tech: ["Python", "HuggingFace", "Flask", "BERT"],
    github: "#",
    demo: "#",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    id: 3,
    title: "Object Detection System",
    category: "Computer Vision",
    description: "Real-time object detection for surveillance systems using YOLOv8 with custom-trained models for 50+ object classes.",
    tech: ["Python", "OpenCV", "YOLOv8", "CUDA"],
    github: "#",
    demo: "#",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    id: 4,
    title: "Customer Churn Prediction",
    category: "Data Science",
    description: "Predicts customer churn with 92% precision using ensemble methods and feature engineering pipelines.",
    tech: ["Python", "Scikit-Learn", "Pandas", "XGBoost"],
    github: "#",
    demo: "#",
    gradient: "from-orange-500 to-amber-400",
  },
  {
    id: 5,
    title: "Speech Recognition Engine",
    category: "NLP",
    description: "End-to-end speech recognition system supporting multiple languages with attention-based encoder-decoder architecture.",
    tech: ["Python", "TensorFlow", "Whisper", "FastAPI"],
    github: "#",
    demo: "#",
    gradient: "from-rose-500 to-pink-400",
  },
  {
    id: 6,
    title: "Autonomous Drone Navigation",
    category: "Computer Vision",
    description: "Reinforcement learning based autonomous navigation system for drones using depth estimation and obstacle avoidance.",
    tech: ["Python", "PyTorch", "ROS", "OpenCV"],
    github: "#",
    demo: "#",
    gradient: "from-indigo-500 to-violet-400",
  },
];

const categories = ["All", "Deep Learning", "NLP", "Computer Vision", "Data Science"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = projects.filter(
    (project) => filter === "All" || project.category === filter
  );

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-neon-blue/5 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-neon-blue font-mono text-sm mb-4 block">&lt;projects&gt;</span>
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan">Projects</span>
          </h2>
          <p className="text-slate-400">A showcase of my research and development work.</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat
                  ? "bg-gradient-to-r from-neon-blue to-neon-cyan text-black shadow-neon-blue font-bold"
                  : "bg-slate-900/50 text-slate-400 border border-slate-800 hover:border-neon-blue/50 hover:text-white"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-slate-900/50 rounded-2xl overflow-hidden border border-slate-800 hover:border-slate-700 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Project Header with Gradient */}
                <div className={`h-44 bg-gradient-to-br ${project.gradient} relative overflow-hidden p-6 flex flex-col justify-between`}>
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute inset-0 grid-bg opacity-20" />
                  
                  <div className="relative z-10 flex justify-between items-start">
                    <span className="px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-sm text-white text-xs font-medium">
                      {project.category}
                    </span>
                    <Sparkles size={18} className="text-white/60" />
                  </div>
                  
                  <h3 className="relative z-10 text-xl font-bold text-white font-display">
                    {project.title}
                  </h3>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 z-20">
                    <a href={project.github} className="p-3 rounded-full bg-white/10 hover:bg-neon-blue hover:text-black text-white transition-all backdrop-blur-sm">
                      <Github size={20} />
                    </a>
                    <a href={project.demo} className="p-3 rounded-full bg-white/10 hover:bg-neon-purple text-white transition-all backdrop-blur-sm">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                
                <div className="p-5">
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs text-slate-500 bg-slate-950 px-2 py-1 rounded border border-slate-800 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <span className="text-neon-blue font-mono text-sm">&lt;/projects&gt;</span>
        </motion.div>
      </div>
    </section>
  );
}
