import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, User, Clock, ArrowRight, X, ChevronRight } from "lucide-react";
import { BLOG_POSTS } from "../data";
import { BlogPostItem } from "../types";

export default function Blog() {
  const [activeArticle, setActiveArticle] = useState<BlogPostItem | null>(null);

  return (
    <section
      id="blog"
      className="py-20 md:py-28 bg-slate-50/50 dark:bg-slate-950/20 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="text-xs font-mono font-bold text-secondary dark:text-teal-400 uppercase tracking-widest">
            CORPORATE INSIGHTS
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Latest Insights & Resources
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          <p className="text-xs text-slate-500 max-w-xl mx-auto font-sans">
            Read professional insights, engineering articles, and digital marketing strategies from Mehak Solutions' leading consultants.
          </p>
        </div>

        {/* Blog Post Cards Grid - 3 items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-xl hover:border-slate-205 dark:hover:border-slate-700/80 group flex flex-col justify-between"
            >
              {/* Product Thumbnail with hover scale effect */}
              <div className="relative overflow-hidden aspect-video bg-slate-100 dark:bg-slate-950">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Category tags */}
                <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                  {post.tags.slice(0, 1).map((tag) => (
                    <span
                      key={tag}
                      className="bg-secondary text-white text-[9px] font-mono tracking-wider uppercase px-2 py-0.5 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Text content details */}
              <div className="p-5 text-left flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  {/* Meta (Date and read time) */}
                  <div className="flex items-center gap-3.5 text-[10px] text-slate-400 font-mono tracking-wider">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-800 dark:text-white line-clamp-2 leading-snug group-hover:text-secondary dark:group-hover:text-teal-400 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed font-sans">
                    {post.excerpt}
                  </p>
                </div>

                {/* Author and Read More button */}
                <div className="pt-4 border-t border-slate-50 dark:border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-slate-150 dark:bg-slate-805 flex items-center justify-center text-slate-500 shrink-0 font-display font-black text-[10px]">
                      {post.author.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-350 truncate max-w-[100px]">
                      {post.author}
                    </span>
                  </div>

                  <button
                    id={`btn-blog-read-${post.id}`}
                    onClick={() => setActiveArticle(post)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-secondary dark:text-teal-400 hover:text-primary dark:hover:text-white transition-colors cursor-pointer group-hover:translate-x-0.5 transition-transform"
                  >
                    Read More
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Detailed Full News Article Reader Popup Modal */}
        <AnimatePresence>
          {activeArticle && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveArticle(null)}
                className="absolute inset-0 bg-slate-950"
              />

              {/* Case study sheet card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 35 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 35 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto z-10"
              >
                {/* Header Image */}
                <div className="relative aspect-video">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  
                  {/* Close cross */}
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="absolute top-4 right-4 p-1.5 bg-black/50 text-white rounded-full hover:bg-black/75 transition-colors cursor-pointer"
                    title="Exit full article view"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Article core information block */}
                <div className="p-6 sm:p-8 space-y-6 text-left">
                  
                  {/* Metadata Row */}
                  <div className="flex flex-wrap gap-4 items-center border-b border-slate-100 dark:border-slate-805 pb-4">
                    <span className="text-[10px] text-slate-450 uppercase font-mono tracking-wider flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-secondary" /> Author: {activeArticle.author}
                    </span>
                    <span className="text-[10px] text-slate-450 uppercase font-mono tracking-wider flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-secondary" /> {activeArticle.date}
                    </span>
                    <span className="text-[10px] text-slate-450 uppercase font-mono tracking-wider flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-secondary" /> {activeArticle.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-850 dark:text-white leading-tight">
                    {activeArticle.title}
                  </h3>

                  {/* Content markup (rendered visually as clean HTML paragraphs) */}
                  <div className="space-y-4 text-xs sm:text-sm text-slate-650 dark:text-slate-350 leading-relaxed font-sans font-medium">
                    <p className="font-bold text-slate-800 dark:text-white">
                      {activeArticle.excerpt}
                    </p>
                    <p className="whitespace-pre-wrap">
                      {activeArticle.content}
                    </p>
                    <p>
                      As technology and customer-lifecycle integrations continue to accelerate, aligning your underlying development stacks with search semantic matrices remains one of the single highest ROI activities for corporate digital scaling.
                    </p>
                  </div>

                  {/* Tags chips footer */}
                  <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-4">
                    <div className="flex gap-1.5">
                      {activeArticle.tags.map((tag) => (
                        <span
                          key={`inspect-tag-${tag}`}
                          className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-200 border border-slate-200 dark:border-slate-750 font-mono text-[9px] px-2.5 py-1 rounded-sm"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => setActiveArticle(null)}
                      className="px-5 py-2.5 bg-slate-900 dark:bg-slate-800 text-white dark:text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      Close Reader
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
