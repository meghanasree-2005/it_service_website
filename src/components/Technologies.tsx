import React, { useState } from "react";
import { motion } from "motion/react";
import { Cpu, Globe, Database, HelpCircle, LineChart, Star } from "lucide-react";
import { TECHNOLOGIES } from "../data";

export default function Technologies() {
  const [selectedCat, setSelectedCat] = useState<string>("All");

  const categories = [
    { label: "All Stacks", value: "All" },
    { label: "User Interface (UI)", value: "Frontend" },
    { label: "Core Engines", value: "Backend" },
    { label: "E-Commerce", value: "E-commerce" },
    { label: "Data Warehousing", value: "Database" },
    { label: "Marketing Insights", value: "Marketing/Analytics" }
  ];

  const filteredTech = selectedCat === "All"
    ? TECHNOLOGIES
    : TECHNOLOGIES.filter(t => t.category === selectedCat);

  // Helper static logos / icons mock representation
  const renderMockLogo = (iconType: string) => {
    return (
      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-teal-400 flex items-center justify-center font-mono font-bold text-xs">
        {iconType.slice(0, 3).toUpperCase()}
      </div>
    );
  };

  return (
    <section
      id="technologies"
      className="py-20 bg-white dark:bg-slate-900 overflow-hidden transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="text-xs font-mono font-bold text-secondary dark:text-teal-400 uppercase tracking-widest">
            ENGINEERING STACK
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Technologies We Use
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          <p className="text-xs text-slate-500 max-w-xl mx-auto font-sans">
            We develop secure software using fast frameworks, headless architectures, and scalable structured databases.
          </p>
        </div>

        {/* 1. Infinite Horizontal Scrolling Marquee */}
        <div className="relative w-full py-6 select-none bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100 dark:border-slate-800/80 mb-16 overflow-hidden">
          {/* Edge fades */}
          <div className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-white dark:from-slate-900 to-transparent z-10" />
          <div className="absolute top-0 bottom-0 right-0 w-20 bg-gradient-to-l from-white dark:from-slate-900 to-transparent z-10" />
          
          <div className="flex w-[200%] md:w-[150%] gap-12 animate-infinite-scroll">
            {/* First render set */}
            {TECHNOLOGIES.map((tech, idx) => (
              <div
                key={`marquee-1-${idx}`}
                className="flex items-center gap-3 shrink-0"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 dark:bg-teal-400/20 text-primary dark:text-teal-400 flex items-center justify-center font-mono font-bold text-[10px]">
                  {tech.name.slice(0, 3).toUpperCase()}
                </div>
                <span className="font-display font-bold text-sm text-slate-700 dark:text-slate-200">
                  {tech.name}
                </span>
              </div>
            ))}
            {/* Second identical set for seamless infinite loop */}
            {TECHNOLOGIES.map((tech, idx) => (
              <div
                key={`marquee-2-${idx}`}
                className="flex items-center gap-3 shrink-0"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 dark:bg-teal-400/20 text-primary dark:text-teal-400 flex items-center justify-center font-mono font-bold text-[10px]">
                  {tech.name.slice(0, 3).toUpperCase()}
                </div>
                <span className="font-display font-bold text-sm text-slate-700 dark:text-slate-200">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Interactive Segmented Grid list */}
        <div className="space-y-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                id={`btn-tech-cat-${cat.value}`}
                onClick={() => setSelectedCat(cat.value)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCat === cat.value
                    ? "bg-secondary text-white shadow-md"
                    : "bg-slate-50 dark:bg-slate-850 text-slate-650 dark:text-slate-350 border border-slate-150 dark:border-slate-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredTech.map((tech, i) => (
              <motion.div
                key={tech.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                className="bg-slate-50/50 dark:bg-slate-850 p-4 rounded-xl border border-slate-100 dark:border-slate-750 flex items-center gap-3 text-left hover:border-secondary/20 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-2xs hover:shadow-xs"
              >
                <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-primary/5 to-secondary/10 dark:from-slate-800 dark:to-teal-500/10 border border-slate-200 dark:border-slate-700/85 flex items-center justify-center font-display font-black text-xs text-primary dark:text-teal-400 shrink-0">
                  {tech.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="overflow-hidden">
                  <h4 className="font-sans font-bold text-xs text-slate-850 dark:text-white truncate">
                    {tech.name}
                  </h4>
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest truncate block">
                    {tech.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
