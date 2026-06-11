import React from "react";
import { motion } from "motion/react";
import { Award, Layers, DollarSign, Cpu, Clock, HeartHandshake, ShieldCheck, Flame } from "lucide-react";
import { REASONS_CHOOSE_US } from "../data";

export default function WhyChooseUs() {
  const selectIcon = (title: string, className: string = "w-5 h-5") => {
    if (title.includes("Experienced")) return <Award className={className} />;
    if (title.includes("Customized")) return <Layers className={className} />;
    if (title.includes("Pricing")) return <DollarSign className={className} />;
    if (title.includes("Technologies")) return <Cpu className={className} />;
    if (title.includes("Timely")) return <Clock className={className} />;
    return <HeartHandshake className={className} />;
  };

  return (
    <section
      id="why-choose-us"
      className="py-20 md:py-28 bg-white dark:bg-slate-900 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end mb-16 border-b border-slate-100 dark:border-slate-800 pb-10">
          <div className="text-left space-y-3">
            <div className="text-xs font-mono font-bold text-secondary dark:text-teal-400 uppercase tracking-widest">
              OUR SEPARATORS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Why Global Businesses Partner with Us
            </h2>
            <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </div>
          <div className="text-left">
            <p className="text-sm text-slate-550 dark:text-slate-350 max-w-lg leading-relaxed font-sans">
              Unlike generic templates or unreliable freelance contractors, Mehak Solutions functions as an integrated software consultant, ensuring fully optimized clean code, predictable schedules, and SLA-guaranteed support lifecycles.
            </p>
          </div>
        </div>

        {/* Infographics Cards Grid - 6 Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {REASONS_CHOOSE_US.map((reason, idx) => (
            <motion.div
              key={`choose-${idx}`}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="bg-slate-50/50 dark:bg-slate-850 p-6 sm:p-8 rounded-2xl border border-slate-100 dark:border-slate-750 text-left space-y-4 hover:border-secondary/20 dark:hover:border-teal-400/25 transition-all shadow-xs hover:shadow-md"
            >
              {/* Header Icon container */}
              <div className="w-11 h-11 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-700/80 rounded-xl flex items-center justify-center text-primary dark:text-teal-400 shadow-2xs">
                {selectIcon(reason.title, "w-5 h-5 text-secondary")}
              </div>

              {/* Text content */}
              <div className="space-y-2">
                <h3 className="font-display font-bold text-base text-slate-800 dark:text-white leading-tight">
                  {reason.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-350 leading-relaxed font-sans">
                  {reason.description}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Additional Interactive Highlights / Trust Banner */}
        <div className="bg-gradient-to-br from-primary via-primary to-secondary/80 dark:from-slate-950 dark:to-slate-850 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl border border-white/5 text-left">
          {/* Accent decoration overlay */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center相对">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-[10px] font-mono tracking-widest uppercase">
                <Flame className="w-3.5 h-3.5 text-accent" /> High Performance Guarantee
              </div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                Ready to Supercharge Your Business Efficiency?
              </h3>
              <p className="text-slate-200 text-xs sm:text-sm max-w-xl font-sans leading-relaxed">
                Connect with our certified business architects to map out a clear technical workflow, analyze bottleneck processes, and draft an absolute, itemized milestone quote—completely free of obligation.
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end gap-4">
              <a
                href="#contact"
                className="px-6 py-3.5 bg-accent hover:bg-accent-hover text-white text-xs font-bold rounded-xl shadow-lg transition-all text-center shrink-0 cursor-pointer"
              >
                Schedule Free Consulation
              </a>
              <a
                href="#services"
                className="px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/10 text-xs font-bold rounded-xl transition-all text-center shrink-0 cursor-pointer"
              >
                Browse Standard Services
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
