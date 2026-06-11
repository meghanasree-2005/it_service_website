import React, { useState } from "react";
import { motion } from "motion/react";
import { Search, Calendar, Landmark, Code2, ShieldAlert, MonitorUp, ChevronRight } from "lucide-react";
import { PROCESS_STEPS } from "../data";

export default function Process() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const stepIcons = (step: number, className: string = "w-5 h-5") => {
    switch (step) {
      case 1:
        return <Search className={className} />;
      case 2:
        return <Calendar className={className} />;
      case 3:
        return <Landmark className={className} />;
      case 4:
        return <Code2 className={className} />;
      case 5:
        return <ShieldAlert className={className} />;
      default:
        return <MonitorUp className={className} />;
    }
  };

  const currentStepData = PROCESS_STEPS.find(s => s.step === activeStep) || PROCESS_STEPS[0];

  return (
    <section
      id="process"
      className="py-20 md:py-28 bg-white dark:bg-slate-900 transition-colors"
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
            OUR SPRINT WORKFLOW
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white"
          >
            How We Work
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          <p className="text-xs text-slate-500 max-w-xl mx-auto font-sans">
            Our systematic 6-step project engineering approach ensures complete visibility, pixel-perfect design alignment, and clean codebase delivery.
          </p>
        </div>

        {/* Connecting Desktop Timeline Path (Step indicators) */}
        <div className="relative mb-12 hidden lg:block">
          {/* Central connecting horizontal bar */}
          <div className="absolute top-[26px] left-[5%] right-[5%] h-1 bg-slate-100 dark:bg-slate-800 z-0 rounded-full" />
          
          <div className="grid grid-cols-6 relative z-10">
            {PROCESS_STEPS.map((item) => {
              const isSelected = activeStep === item.step;
              const isPassed = activeStep > item.step;
              
              return (
                <button
                  key={`step-btn-${item.step}`}
                  id={`btn-process-step-${item.step}`}
                  onClick={() => setActiveStep(item.step)}
                  className="flex flex-col items-center gap-3 group focus:outline-hidden cursor-pointer"
                >
                  {/* Step Bubble Icon */}
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-350 border-2 ${
                      isSelected
                        ? "bg-primary border-secondary text-secondary shadow-lg shadow-primary/20 scale-110"
                        : isPassed
                        ? "bg-secondary border-secondary text-white"
                        : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {stepIcons(item.step, "w-6 h-6")}
                  </div>

                  <div className="text-center">
                    <span className="block text-[10px] font-mono tracking-widest text-slate-400 group-hover:text-secondary uppercase">
                      Step 0{item.step}
                    </span>
                    <span className={`block text-xs font-bold font-display tracking-tight mt-1 ${
                      isSelected ? "text-primary dark:text-teal-400" : "text-slate-650 dark:text-slate-350"
                    }`}>
                      {item.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile View Steps list slider tabs (only displays on smaller viewports) */}
        <div className="lg:hidden flex overflow-x-auto gap-3 pb-4 mb-8 scrollbar-hidden">
          {PROCESS_STEPS.map((item) => (
            <button
              key={`mobile-step-${item.step}`}
              id={`btn-process-mob-${item.step}`}
              onClick={() => setActiveStep(item.step)}
              className={`px-4 py-3 rounded-xl border shrink-0 text-xs font-bold font-display uppercase tracking-wider cursor-pointer ${
                activeStep === item.step
                  ? "bg-primary border-primary text-secondary"
                  : "bg-slate-50/50 dark:bg-slate-850 border-slate-150 dark:border-slate-850 text-slate-600 dark:text-slate-300"
              }`}
            >
              0{item.step}. {item.title}
            </button>
          ))}
        </div>

        {/* Detailed Selected Step Case Showcase Card */}
        <motion.div
          key={`detail-step-${activeStep}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-slate-50/50 dark:bg-slate-850 border border-slate-100 dark:border-slate-750 rounded-3xl p-6 sm:p-10 text-left grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Left Large visual layout number */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left space-y-3">
            <span className="font-display font-black text-6xl sm:text-7xl lg:text-8xl text-secondary/15 leading-none tracking-tighter">
              0{currentStepData.step}
            </span>
            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-2xl text-slate-800 dark:text-white leading-tight">
                {currentStepData.title} Phase
              </h3>
              <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                Active System Protocol Code
              </p>
            </div>
          </div>

          {/* Right Description and Bullet points */}
          <div className="lg:col-span-8 space-y-6">
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed font-sans border-l-4 border-secondary pl-4">
              {currentStepData.description}
            </p>

            {/* Sub-steps specifications list */}
            <div className="space-y-3">
              <h4 className="font-display font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider text-slate-500">
                Phase Core Deliverables:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentStepData.details.map((det, index) => (
                  <div
                    key={`det-step-${index}`}
                    className="flex gap-2.5 items-center bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-150 dark:border-slate-750 shadow-2xs"
                  >
                    <div className="w-5 h-5 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                      <ChevronRight className="w-3.5 h-3.5 text-secondary" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-750 dark:text-slate-200">
                      {det}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
