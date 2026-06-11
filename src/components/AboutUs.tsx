import React from "react";
import { motion } from "motion/react";
import { Target, Eye, ShieldCheck, Award, Heart, Sparkles, CheckCircle } from "lucide-react";
import { CORE_VALUES } from "../data";

export default function AboutUs() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-white dark:bg-slate-900 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title / Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold text-secondary dark:text-teal-400 uppercase tracking-widest"
          >
            WHO WE ARE
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white"
          >
            About Mehak Solutions
          </motion.h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-sm sm:text-base text-slate-600 dark:text-slate-350 leading-relaxed font-sans"
          >
            Mehak Solutions is a technology-driven IT solutions company dedicated to helping businesses establish a powerful digital presence. We combine innovation, creativity, and technical expertise to deliver solutions that drive growth and success.
          </motion.p>
        </div>

        {/* Story, Mission & Vision Sub-layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          
          {/* Collage/Mock Image of Team Collaboration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl border-4 border-slate-50 dark:border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="Mehak Solutions engineering team collaborating on IT design"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10 dark:bg-slate-950/20 mix-blend-multiply" />
            </div>

            {/* Float Highlight Badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-4 bg-white dark:bg-slate-850 p-4 rounded-2xl shadow-xl max-w-[210px] border border-slate-100 dark:border-slate-750 flex items-center gap-3"
            >
              <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h4 className="font-display font-black text-slate-800 dark:text-white leading-tight text-xs uppercase">ISO STANDARD</h4>
                <p className="text-[10px] font-mono text-slate-500">Quality Assured DevOps</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Mission & Vision cards */}
          <div className="space-y-6">
            
            {/* Mission Statement */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50/50 dark:bg-slate-850 p-6 rounded-2xl border border-slate-100 dark:border-slate-750 space-y-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary dark:text-teal-400">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white">Our Mission</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-sans">
                Our mission is to engineer secure, ultra-high performance digital assets that resolve core corporate friction and establish absolute brand authority, helping startups to Fortune 500 enterprises navigate scaling.
              </p>
            </motion.div>

            {/* Vision Statement */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-50/50 dark:bg-slate-850 p-6 rounded-2xl border border-slate-100 dark:border-slate-750 space-y-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white">Our Vision</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-sans">
                To be the industry benchmark for client-aligned IT development—redefined through extreme transparency, cutting-edge automated algorithms, responsive UX models, and measurable business performance metrics.
              </p>
            </motion.div>

            {/* Highlights bullet factors */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-secondary shrink-0" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">100% Client Centered</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-secondary shrink-0" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Agile Milestone Sprints</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-secondary shrink-0" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Zero Style Bloat</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-secondary shrink-0" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Real-Time Dashboards</span>
              </div>
            </div>

          </div>
        </div>

        {/* Core Values grid cards (Innovation, Quality, Reliability, Customer Success) */}
        <div>
          <div className="text-center mb-10">
            <h3 className="font-display font-bold text-xl text-slate-850 dark:text-white uppercase tracking-wider">Our Core Corporate Values</h3>
            <p className="text-xs text-slate-500 mt-1">The fundamental benchmarks of our engineering execution</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val, idx) => (
              <motion.div
                key={`value-card-${idx}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="bg-slate-50/50 dark:bg-slate-850 p-6 rounded-2xl border border-slate-100 dark:border-slate-750 space-y-3 dark:hover:border-teal-400/30 transition-all shadow-xs hover:shadow-md"
              >
                <div className="w-9 h-9 bg-gradient-to-tr from-primary to-secondary rounded-lg flex items-center justify-center text-white font-black text-sm">
                  0{idx + 1}
                </div>
                <h4 className="font-display font-bold text-base text-slate-800 dark:text-white leading-tight">
                  {val.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-350 leading-relaxed font-sans">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
