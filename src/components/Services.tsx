import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as Icons from "lucide-react";
import { SERVICES } from "../data";
import { ServiceItem } from "../types";

export default function Services() {
  const [activeTab, setActiveTab] = useState<string>("web-dev");
  const [expandedService, setExpandedService] = useState<string | null>(null);

  // Helper to map string to actual Lucide component
  const renderIcon = (name: string, className: string = "w-6 h-6") => {
    switch (name) {
      case "Globe":
        return <Icons.Globe className={className} />;
      case "Megaphone":
        return <Icons.Megaphone className={className} />;
      case "Figma":
        // Fallback for Figma to Layout or Compass
        return <Icons.Compass className={className} />;
      case "ShoppingCart":
        return <Icons.ShoppingCart className={className} />;
      case "Palette":
        return <Icons.Palette className={className} />;
      case "Sliders":
        return <Icons.Sliders className={className} />;
      default:
        return <Icons.Laptop className={className} />;
    }
  };

  const selectedServiceData = SERVICES.find((s) => s.id === activeTab) || SERVICES[0];

  return (
    <section
      id="services"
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
            OUR EXPERTISE
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white"
          >
            Surgical IT & Technology Services
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto">
            We provide end-to-end engineering, beautiful user interfaces, dynamic automated CRM nodes, and result-oriented marketing optimization campaigns to drive modern growth.
          </p>
        </div>

        {/* 1. Main Grid of 6 Core Services with individual "Learn More" Expandable states */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {SERVICES.map((serv, index) => {
            const isExpanded = expandedService === serv.id;
            return (
              <motion.div
                key={serv.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className={`bg-white dark:bg-slate-850 p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                  isExpanded 
                    ? "border-secondary/50 shadow-lg shadow-secondary/5 ring-1 ring-secondary/20" 
                    : "border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-slate-205 dark:hover:border-slate-700"
                }`}
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-primary/10 to-secondary/10 dark:from-teal-450/20 dark:to-accent/20 text-primary dark:text-teal-400 flex items-center justify-center">
                    {renderIcon(serv.iconName, "w-6 h-6 text-primary dark:text-teal-400")}
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2 text-left">
                    <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white leading-tight">
                      {serv.title}
                    </h3>
                    <p className="text-xs text-slate-550 dark:text-slate-350 leading-relaxed font-sans">
                      {serv.shortDescription}
                    </p>
                  </div>

                  {/* Inlined details if expanded */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden pt-3 border-t border-slate-100 dark:border-slate-750 text-left space-y-3"
                      >
                        <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
                          {serv.fullDescription}
                        </p>
                        <div className="space-y-1.5">
                          {serv.subServices.map((sub) => (
                            <div key={sub.id} className="flex gap-2">
                              <Icons.Check className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                              <div className="text-[11px]">
                                <span className="font-bold text-slate-800 dark:text-slate-100">{sub.title}: </span>
                                <span className="text-slate-500 dark:text-slate-400">{sub.description}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="pt-6">
                  <button
                    id={`btn-service-learn-${serv.id}`}
                    onClick={() => {
                      setExpandedService(isExpanded ? null : serv.id);
                      // Fallback: update active tab for the secondary section as well
                      setActiveTab(serv.id);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary dark:text-teal-400 hover:text-primary dark:hover:text-white transition-colors cursor-pointer group"
                  >
                    {isExpanded ? "Collapse Details" : "Learn More"}
                    <Icons.ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 2. Interactive Service Inclusions Blueprint - tabbed section */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl text-left">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-5 mb-8">
            <h4 className="font-display font-bold text-xl text-slate-800 dark:text-white">
              Deconstruct Core Deliverables
            </h4>
            <p className="text-xs text-slate-500 mt-1">Select a category below to browse the exact technical specifications included in our digital agreements</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Nav menu buttons for tabs */}
            <div className="lg:col-span-4 space-y-1.5 flex flex-col">
              {SERVICES.map((s) => (
                <button
                  key={`tab-${s.id}`}
                  id={`btn-service-tab-${s.id}`}
                  onClick={() => {
                    setActiveTab(s.id);
                    // Scroll down slightly to make sure the view updates intuitively
                  }}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-semibold tracking-wider uppercase text-left transition-all cursor-pointer ${
                    activeTab === s.id
                      ? "bg-primary text-white shadow-md shadow-primary/10"
                      : "bg-slate-50/50 dark:bg-slate-850 hover:bg-slate-50 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {renderIcon(s.iconName, `w-4 h-4 shrink-0 ${activeTab === s.id ? "text-secondary" : "text-slate-400"}`)}
                  {s.title}
                </button>
              ))}
            </div>

            {/* Right details drawer dynamic view */}
            <div className="lg:col-span-8 bg-slate-50/50 dark:bg-slate-850 p-6 rounded-2xl border border-slate-100 dark:border-slate-750 min-h-[300px] flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-secondary/15 flex items-center justify-center text-secondary">
                    {renderIcon(selectedServiceData.iconName, "w-4 h-4")}
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white">
                    {selectedServiceData.title} Inclusions
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-650 dark:text-slate-350 leading-relaxed font-sans">
                  {selectedServiceData.fullDescription}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-slate-750">
                  {selectedServiceData.subServices.map((sub, index) => (
                    <motion.div
                      key={`sub-detail-${sub.id}`}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-3.5 rounded-xl space-y-1 hover:border-secondary/20 dark:hover:border-teal-400/20 transition-all shadow-xs"
                    >
                      <h4 className="font-display font-bold text-xs text-slate-850 dark:text-white leading-tight flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        {sub.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal font-sans">
                        {sub.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Get estimate dynamic link */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-750 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
                <span className="text-[11px] font-mono text-slate-500">
                  * All Mehak Solutions deliverables include SEO Semantic Markup and Responsive optimization templates.
                </span>
                <a
                  href="#contact"
                  className="px-4 py-2 bg-gradient-to-tr from-primary to-secondary text-white text-xs font-bold text-center rounded-lg hover:shadow-md cursor-pointer"
                >
                  Estimate this Service
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
