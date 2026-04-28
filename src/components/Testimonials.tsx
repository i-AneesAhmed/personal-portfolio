"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Sarah Chen",
    role: "AI Research Supervisor",
    org: "University of Technology",
    text: "Anees demonstrates exceptional understanding of deep learning architectures. His research on transformer optimization is truly innovative and shows the potential to make significant contributions to the field.",
    avatar: "SC",
  },
  {
    name: "Prof. Ahmed Khan",
    role: "Machine Learning Instructor",
    org: "Department of Computer Science",
    text: "One of the most dedicated students I've supervised. Anees consistently delivers high-quality work and has a natural talent for translating complex ML concepts into practical applications.",
    avatar: "AK",
  },
  {
    name: "Maria Rodriguez",
    role: "Senior Data Scientist",
    org: "Tech Solutions Inc.",
    text: "During his internship, Anees showed remarkable initiative and technical skills. He independently built an NLP pipeline that improved our customer insights by 40%. Highly recommend him.",
    avatar: "MR",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
  };

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
            What People <span className="text-neon-cyan">Say</span>
          </h2>
          <p className="text-slate-400">Feedback from mentors, professors, and colleagues.</p>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <div className="relative min-h-[280px] flex items-center">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full"
              >
                <div className="glass rounded-2xl p-8 md:p-10 relative">
                  <Quote className="absolute top-6 right-6 text-neon-purple/20" size={48} />
                  
                  <p className="text-slate-300 text-lg leading-relaxed mb-8 relative z-10">
                    &ldquo;{testimonials[current].text}&rdquo;
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-bold text-sm">
                      {testimonials[current].avatar}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{testimonials[current].name}</h4>
                      <p className="text-slate-500 text-sm">
                        {testimonials[current].role} · {testimonials[current].org}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-full border border-slate-700 text-slate-400 hover:text-white hover:border-neon-blue transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => { setDirection(idx > current ? 1 : -1); setCurrent(idx); }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === current ? "bg-neon-blue w-6" : "bg-slate-700 hover:bg-slate-500"
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-2 rounded-full border border-slate-700 text-slate-400 hover:text-white hover:border-neon-blue transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
