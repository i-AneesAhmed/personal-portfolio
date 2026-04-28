"use client";

import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Programming",
    skills: [
      { name: "Python", level: 90 },
      { name: "C++", level: 75 },
      { name: "Java", level: 70 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    category: "AI & Machine Learning",
    skills: [
      { name: "Machine Learning", level: 85 },
      { name: "Deep Learning", level: 80 },
      { name: "NLP", level: 75 },
      { name: "Computer Vision", level: 70 },
    ],
  },
  {
    category: "Frameworks & Tools",
    skills: [
      { name: "TensorFlow", level: 80 },
      { name: "PyTorch", level: 75 },
      { name: "Scikit-Learn", level: 90 },
      { name: "OpenCV", level: 70 },
    ],
  },
  {
    category: "Data Science",
    skills: [
      { name: "Pandas & NumPy", level: 95 },
      { name: "Matplotlib / Seaborn", level: 85 },
      { name: "Power BI", level: 60 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical <span className="text-neon-purple">Skills</span></h2>
          <p className="text-slate-400">My technical proficiency and tools stack.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {skillsData.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-neon-blue/30 transition-all"
            >
              <h3 className="text-xl font-bold mb-6 text-neon-cyan border-b border-slate-800 pb-2">{category.category}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300 font-medium">{skill.name}</span>
                      <span className="text-slate-500 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        className="h-2.5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        viewport={{ once: true }}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
