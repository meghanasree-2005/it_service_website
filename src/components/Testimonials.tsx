import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const prevTestimonial = () => {
    setIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[index];

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 bg-slate-50/50 dark:bg-slate-950/20 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold text-secondary dark:text-teal-400 uppercase tracking-widest"
          >
            CUSTOMER FEEDBACK
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white"
          >
            What Our Clients Say
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          <p className="text-xs text-slate-500 max-w-xl mx-auto font-sans">
            Read positive feedback from business administrators, corporate CTOs, and founders who have partnered with Mehak Solutions.
          </p>
        </div>

        {/* Testimonial Active Display Window Slider block */}
        <div className="max-w-4xl mx-auto relative px-4">
          <div className="absolute top-0 left-0 hidden md:block text-slate-200 dark:text-slate-800 pointer-events-none">
            <Quote className="w-24 h-24 transform -scale-x-100 opacity-20" />
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-10 md:p-12 shadow-xl hover:shadow-2xl transition-all relative z-10 text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={`testimonial-${index}`}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                {/* 5 Stars display */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={`star-${i}`}
                      className={`w-4 h-4 fill-current ${
                        i < current.rating ? "text-accent" : "text-slate-200"
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm md:text-base text-slate-700 dark:text-slate-200 font-sans italic leading-relaxed font-medium">
                  "{current.text}"
                </p>

                {/* Author Metadata Frame */}
                <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-200 dark:border-slate-850 bg-slate-100 shrink-0">
                    <img
                      src={current.photo}
                      alt={current.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-sm text-slate-850 dark:text-white leading-tight">
                      {current.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-medium">
                      {current.role} &mdash; <span className="text-secondary dark:text-teal-400 font-semibold">{current.company}</span>
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider controls buttons */}
          <div className="flex items-center justify-between mt-8 max-w-[200px] mx-auto">
            <button
              id="btn-testimonial-prev"
              onClick={prevTestimonial}
              className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-2xs hover:shadow-sm transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-secondary/50"
              title="View previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Slider Dots */}
            <div className="flex gap-2.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={`dot-${i}`}
                  id={`btn-testimonial-dot-${i}`}
                  onClick={() => setIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    i === index ? "bg-secondary w-6" : "bg-slate-200 dark:bg-slate-850"
                  }`}
                  title={`Go to testimonial index ${i + 1}`}
                />
              ))}
            </div>

            <button
              id="btn-testimonial-next"
              onClick={nextTestimonial}
              className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-2xs hover:shadow-sm transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-secondary/50"
              title="View next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
