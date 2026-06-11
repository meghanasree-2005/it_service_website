import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Calendar, Award, User, Tag, HelpCircle, X } from "lucide-react";
import { PORTFOLIO } from "../data";
import { ProjectItem } from "../types";

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectItem | null>(null);

  const categories = [
    { label: "All Projects", value: "All" },
    { label: "Corporate Websites", value: "Corporate" },
    { label: "E-commerce Platforms", value: "E-commerce" },
    { label: "Marketing Campaigns", value: "Marketing" },
    { label: "Web Applications", value: "Web Apps" },
    { label: "Branding Projects", value: "Branding" }
  ];

  // Filter projects by category
  const filteredProjects = selectedCategory === "All"
    ? PORTFOLIO
    : PORTFOLIO.filter(project => project.category === selectedCategory);

  return (
    <section
      id="portfolio"
      className="py-20 md:py-28 bg-slate-50/50 dark:bg-slate-950/20 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold text-secondary dark:text-teal-400 uppercase tracking-widest"
          >
            OUR WORKS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white"
          >
            Our Recent Projects
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          <p className="text-xs text-slate-500 max-w-xl mx-auto font-sans">
            Explore our curated showcase of corporate systems, headless commerce portals, targeted ad funnels, and unified brand standards.
          </p>
        </div>

        {/* Dynamic Category Filter Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              id={`btn-portfolio-filter-${cat.value.replace(/\s+/g, "-")}`}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                selectedCategory === cat.value
                  ? "bg-secondary text-white shadow-md shadow-secondary/10"
                  : "bg-white dark:bg-slate-850 text-slate-650 dark:text-slate-350 border border-slate-150 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio Gallery Layout Box */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                className="bg-white dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-xl hover:border-slate-205 dark:hover:border-slate-700/80 group flex flex-col justify-between"
              >
                {/* Product Thumbnail with hover scale effect */}
                <div className="relative overflow-hidden aspect-video bg-slate-50 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category tag bubble in thumb margin */}
                  <div className="absolute top-3 left-3 bg-primary/90 backdrop-blur-md text-white text-[9px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-md">
                    {project.category}
                  </div>
                </div>

                {/* Info Text block */}
                <div className="p-5 text-left flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-base text-slate-800 dark:text-white group-hover:text-secondary dark:group-hover:text-teal-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-350 leading-relaxed font-sans line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Technological badges chips */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <span
                          key={`tech-${project.id}-${i}`}
                          className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono text-[9px] px-2 py-0.5 rounded-sm"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="bg-slate-100 dark:bg-slate-850 text-slate-500 font-mono text-[9px] px-2 py-0.5 rounded-sm">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Modal launcher button */}
                    <button
                      id={`btn-portfolio-view-${project.id}`}
                      onClick={() => setSelectedCaseStudy(project)}
                      className="w-full py-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-secondary dark:hover:bg-secondary text-slate-700 dark:text-slate-300 hover:text-white dark:hover:text-white border border-slate-150 dark:border-slate-750 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      View Case Study <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Case Study Inspect Modal Popup */}
        <AnimatePresence>
          {selectedCaseStudy && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCaseStudy(null)}
                className="absolute inset-0 bg-slate-950"
              />

              {/* Case study sheet card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto z-10"
              >
                {/* Image Banner */}
                <div className="relative aspect-video">
                  <img
                    src={selectedCaseStudy.image}
                    alt={selectedCaseStudy.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  
                  {/* Exit Cross */}
                  <button
                    onClick={() => setSelectedCaseStudy(null)}
                    className="absolute top-4 right-4 p-1.5 bg-black/50 text-white rounded-full hover:bg-black/75 transition-colors cursor-pointer"
                    title="Close case study modal"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="absolute bottom-5 left-5 text-left text-white space-y-1">
                    <span className="text-[10px] font-mono tracking-widest text-teal-350 uppercase bg-secondary/80 px-2 py-0.5 rounded-sm">
                      {selectedCaseStudy.category} Case
                    </span>
                    <h3 className="font-display font-extrabold text-2xl text-white leading-tightDrop shadow-md">
                      {selectedCaseStudy.title}
                    </h3>
                  </div>
                </div>

                {/* Core Case studies details sheets */}
                <div className="p-6 md:p-8 space-y-6 text-left">
                  
                  {/* Meta Specs Grid Row */}
                  <div className="grid grid-cols-3 gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1">
                        <User className="w-3.5 h-3.5" /> Client
                      </span>
                      <p className="text-xs font-bold text-slate-800 dark:text-white leading-tight">
                        {selectedCaseStudy.client}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> Launched
                      </span>
                      <p className="text-xs font-bold text-slate-800 dark:text-white leading-tight">
                        {selectedCaseStudy.year}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5" /> Tech Stack
                      </span>
                      <div className="flex flex-wrap gap-1">
                        <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 font-mono text-[9px] px-1.5 py-0.5 rounded-xs">
                          {selectedCaseStudy.technologies[0]}
                        </span>
                        {selectedCaseStudy.technologies.length > 1 && (
                          <span className="bg-slate-100 dark:bg-slate-850 text-slate-550 font-mono text-[9px] px-1.5 py-0.5 rounded-xs">
                            +{selectedCaseStudy.technologies.length - 1}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Story Context Block */}
                  <div className="space-y-2">
                    <h4 className="font-display font-bold text-sm text-slate-800 dark:text-white uppercase tracking-wider">
                      Executive Summary
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-sans">
                      {selectedCaseStudy.description}
                    </p>
                  </div>

                  {/* Measurable Project Results Block */}
                  <div className="bg-gradient-to-tr from-primary/5 to-secondary/15 dark:from-slate-800/50 dark:to-teal-500/10 border border-secondary/20 p-5 rounded-2xl space-y-2">
                    <h4 className="font-display font-extrabold text-sm text-primary dark:text-teal-400 uppercase tracking-wider flex items-center gap-2">
                      <Award className="w-4 h-4 text-accent" /> Quantifiable Outcome Metrics
                    </h4>
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-white leading-relaxed font-sans plan-highlight">
                      {selectedCaseStudy.results}
                    </p>
                  </div>

                  {/* Footer links stack */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {selectedCaseStudy.technologies.map((t, idx) => (
                        <span
                          key={`inspect-tech-${idx}`}
                          className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-300 font-mono text-[9px] px-2.5 py-1 rounded-md border border-slate-150 dark:border-slate-750/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => setSelectedCaseStudy(null)}
                      className="px-5 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Close Overview
                    </button>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
