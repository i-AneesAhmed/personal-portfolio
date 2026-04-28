"use client";

import { motion } from "framer-motion";
import { Briefcase, Award, GraduationCap, FileText, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    type: "work",
    role: "AI Research Intern",
    org: "Tech Solutions Inc.",
    location: "Islamabad, Pakistan",
    date: "Jun 2025 — Aug 2025",
    desc: "Developed an NLP-powered chatbot that reduced customer support tickets by 35%. Built and optimized ETL data pipelines processing 10K+ records daily.",
    tags: ["NLP", "Python", "AWS"],
  },
  {
    type: "education",
    role: "BS Artificial Intelligence",
    org: "National University of Technology",
    location: "Islamabad, Pakistan",
    date: "2023 — Present (6th Semester)",
    desc: "CGPA: 3.7/4.0. Focusing on Deep Learning and Computer Vision research. Dean's List for 4 consecutive semesters. Lead of the AI Research Society.",
    tags: ["Deep Learning", "Computer Vision", "Research"],
  },
  {
    type: "work",
    role: "Machine Learning Freelancer",
    org: "Upwork & Fiverr",
    location: "Remote",
    date: "2024 — Present",
    desc: "Delivered 15+ ML projects including sentiment analysis dashboards, recommendation engines, and predictive analytics solutions for international clients.",
    tags: ["ML", "Data Science", "Freelance"],
  },
];

const certifications = [
  {
    title: "TensorFlow Developer Certificate",
    issuer: "Google",
    date: "2024",
    badge: "🏆",
  },
  {
    title: "Machine Learning Specialization",
    issuer: "Coursera (Stanford)",
    date: "2023",
    badge: "📜",
  },
  {
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    date: "2024",
    badge: "🧠",
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2025",
    badge: "☁️",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-neon-purple/5 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-neon-purple font-mono text-sm mb-4 block">&lt;experience&gt;</span>
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
            Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-blue">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-purple to-neon-blue mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Timeline */}
          <div>
            <h3 className="text-2xl font-bold font-display mb-8 flex items-center gap-3 text-white">
              <div className="p-2 rounded-lg bg-neon-blue/10">
                <Briefcase className="text-neon-blue" size={20} />
              </div>
              Professional Journey
            </h3>
            <div className="space-y-6 border-l-2 border-slate-800 ml-3 pl-8 relative">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.15, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-slate-900 border-2 border-neon-blue group-hover:bg-neon-blue/20 group-hover:shadow-neon-blue transition-all" />
                  
                  <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-800 group-hover:border-neon-blue/20 transition-all group-hover:bg-slate-900/80">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="flex items-center gap-1 text-xs text-neon-cyan font-mono">
                        <Calendar size={12} /> {exp.date}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-600">
                        <MapPin size={12} /> {exp.location}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-white">{exp.role}</h4>
                    <p className="text-slate-400 font-medium text-sm mb-2">{exp.org}</p>
                    <p className="text-slate-500 text-sm leading-relaxed mb-3">{exp.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((tag, i) => (
                        <span key={i} className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-bold font-display mb-8 flex items-center gap-3 text-white">
              <div className="p-2 rounded-lg bg-neon-purple/10">
                <Award className="text-neon-purple" size={20} />
              </div>
              Certifications & Research
            </h3>
            
            <div className="grid gap-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="group bg-slate-900/50 p-4 rounded-xl border border-slate-800 flex items-center gap-4 hover:border-neon-purple/20 hover:bg-slate-900/80 transition-all"
                >
                  <div className="text-2xl w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800 group-hover:scale-110 transition-transform">
                    {cert.badge}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-white">{cert.title}</h4>
                    <p className="text-slate-500 text-xs">{cert.issuer} • {cert.date}</p>
                  </div>
                </motion.div>
              ))}

              {/* Research Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mt-4 bg-gradient-to-br from-slate-900 to-slate-800/50 p-6 rounded-xl border border-slate-700/50 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <FileText size={80} />
                </div>
                <h4 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Current Research
                </h4>
                <p className="text-slate-400 text-sm mb-3 leading-relaxed">
                  Working on &ldquo;Optimizing Transformer Models for Edge Devices&rdquo; — 
                  exploring knowledge distillation and quantization techniques for deploying 
                  LLMs on resource-constrained hardware.
                </p>
                <p className="text-slate-500 text-xs mb-3">
                  Targeting submission to ICLR 2027.
                </p>
                <button className="text-neon-cyan text-sm font-semibold hover:underline inline-flex items-center gap-1 group/btn">
                  Read Abstract <span className="group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                </button>
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <span className="text-neon-purple font-mono text-sm">&lt;/experience&gt;</span>
        </motion.div>
      </div>
    </section>
  );
}
