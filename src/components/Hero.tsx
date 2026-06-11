import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Code, Laptop, Sparkles, TrendingUp, Users } from "lucide-react";
import { HERO_METRICS } from "../data";

interface HeroProps {
  onQuoteOpen: () => void;
}

export default function Hero({ onQuoteOpen }: HeroProps) {
  const handleScrollToPortfolio = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const targetElement = document.querySelector("#portfolio");
    if (targetElement) {
      const topOffset = targetElement.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors"
    >
      {/* Decorative ambient background drops */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Texts */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-primary/5 dark:bg-teal-500/15 text-primary dark:text-teal-400 border border-primary/10 dark:border-teal-450 rounded-full text-xs font-semibold tracking-wider uppercase font-sans"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent animate-spin" />
              Advanced IT Solutions Engineered for Scale
            </motion.div>

            {/* Title / Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight"
            >
              Transforming Businesses Through{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary dark:from-teal-400 dark:to-accent">
                Innovative Digital
              </span>{" "}
              Solutions
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-base sm:text-lg text-slate-650 dark:text-slate-350 leading-relaxed max-w-2xl font-sans"
            >
              Mehak Solutions delivers cutting-edge web development, digital marketing, and technology services that help modern businesses scale seamlessly, engage clients deeply, and drive quantifiable revenue and process efficiency.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                id="btn-hero-cta-quote"
                onClick={onQuoteOpen}
                className="px-8 py-4 bg-accent hover:bg-accent-hover text-white rounded-xl text-sm font-semibold tracking-wide shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 transition-all text-center cursor-pointer"
              >
                Get Started Today
              </button>
              <button
                id="btn-hero-portfolio"
                onClick={handleScrollToPortfolio}
                className="px-8 py-4 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-primary dark:text-teal-450 border border-slate-250 dark:border-slate-700 rounded-xl text-sm font-semibold tracking-wide hover:-translate-y-0.5 shadow-xs transition-all text-center cursor-pointer"
              >
                View Selected Portfolio
              </button>
            </motion.div>
          </div>

          {/* Right Hero Interactive Tech Illustration */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="w-full max-w-md relative"
            >
              {/* Main Illustration container representation mock-screen */}
              <div className="w-full aspect-square md:aspect-video lg:aspect-square bg-slate-100 dark:bg-slate-800 rounded-3xl p-4 shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden relative group">
                {/* Simulated window header bar */}
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3 mb-3">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 bg-red-400 rounded-full" />
                    <span className="w-3 h-3 bg-yellow-400 rounded-full" />
                    <span className="w-3 h-3 bg-green-400 rounded-full" />
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono tracking-wider">mehaksolutions_core.tsx</span>
                  <div className="w-4 h-4 bg-slate-200 dark:bg-slate-700 rounded-full" />
                </div>

                {/* Simulated code streams & dashboard elements */}
                <div className="flex-1 font-mono text-[11px] text-slate-500 space-y-3 relative overflow-hidden">
                  <div className="space-y-1 select-none">
                    <p className="text-secondary dark:text-teal-450 font-bold">import &#123; MehakEngine &#125; from "solutions";</p>
                    <p className="text-purple-500">const businessGoal = "Scale Digital Presence";</p>
                    <p className="text-slate-700 dark:text-slate-300">
                      solution.deploy(&#123; <span className="text-accent">uptime: "99.9%"</span>, <span className="text-green-500">leads: "double"</span> &#125;)
                    </p>
                  </div>

                  {/* High Quality Visual Cards within the container */}
                  <div className="grid grid-cols-2 gap-3 pt-3">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 rounded-2xl flex flex-col items-center justify-center text-center shadow-xs">
                      <Code className="w-6 h-6 text-primary dark:text-teal-400 mb-1" />
                      <span className="text-[9px] text-slate-400 font-mono">CODE OPTIMIZED</span>
                      <span className="text-xs font-bold font-sans text-slate-800 dark:text-white mt-1">100% Quality</span>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 rounded-2xl flex flex-col items-center justify-center text-center shadow-xs">
                      <TrendingUp className="w-6 h-6 text-accent mb-1" />
                      <span className="text-[9px] text-slate-400 font-mono">GROWTH AUDIT</span>
                      <span className="text-xs font-bold font-sans text-slate-800 dark:text-white mt-1">2.4x Speed</span>
                    </div>
                  </div>

                  {/* Floating Absolute Cards outside for interactive layout */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute top-12 right-4 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-750 shadow-lg flex items-center gap-2.5 max-w-[190px]"
                  >
                    <div className="w-7 h-7 bg-green-500/10 rounded-lg flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4 text-green-500" />
                    </div>
                    <div>
                      <h4 className="font-sans text-[10px] font-bold text-slate-800 dark:text-white leading-tight">ACTIVE CLIENTS</h4>
                      <p className="font-mono text-[9px] text-slate-500">50+ Global Enterprises</p>
                    </div>
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
                    className="absolute -bottom-1 left-4 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-750 shadow-lg flex items-center gap-2.5 max-w-[190px]"
                  >
                    <div className="w-7 h-7 bg-orange-500/10 rounded-lg flex items-center justify-center shrink-0">
                      <Laptop className="w-4 h-4 text-orange-500" />
                    </div>
                    <div>
                      <h4 className="font-sans text-[10px] font-bold text-slate-800 dark:text-white leading-tight">Uptime Score</h4>
                      <p className="font-mono text-[9px] text-slate-500">99.98% High SLA</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Hero Bottom - Responsive Animated Stats Section */}
        <div className="mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {HERO_METRICS.map((metric, idx) => (
              <motion.div
                key={`metric-${idx}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-primary dark:text-teal-400">
                  {metric.value}
                  <span className="text-accent">{metric.suffix}</span>
                </h3>
                <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1 uppercase tracking-wider font-sans">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
