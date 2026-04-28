"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Rocket, Award, GitBranch, FileText } from "lucide-react";

const stats = [
  { label: "Projects Completed", value: 10, suffix: "+", icon: Rocket, color: "text-neon-blue" },
  { label: "Certifications", value: 5, suffix: "+", icon: Award, color: "text-neon-purple" },
  { label: "GitHub Contributions", value: 1500, suffix: "+", icon: GitBranch, color: "text-neon-cyan" },
  { label: "Research Papers", value: 3, suffix: "+", icon: FileText, color: "text-neon-blue" },
];

function AnimatedCounter({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span className="text-4xl md:text-5xl font-bold font-display tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function StatsCounter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="section-divider mb-16" />
      <div className="container mx-auto px-4" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 group-hover:border-neon-blue/30 transition-all mb-4">
                  <Icon className={`${stat.color} transition-transform group-hover:scale-110`} size={24} />
                </div>
                <div className="text-white">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} inView={isInView} />
                </div>
                <p className="text-slate-500 text-sm mt-2 font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
      <div className="section-divider mt-16" />
    </section>
  );
}
