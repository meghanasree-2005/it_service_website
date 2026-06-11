import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, ArrowRight, Sparkles } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    
    // Simulate receipt
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  const servicesLinks = [
    { label: "Web Development", href: "#services" },
    { label: "Digital Marketing", href: "#services" },
    { label: "UI/UX Design", href: "#services" },
    { label: "E-commerce Solutions", href: "#services" },
    { label: "Branding", href: "#services" },
    { label: "Workflow Automation", href: "#services" }
  ];

  const quickLinks = [
    { label: "Home Base", href: "#home" },
    { label: "About Our Story", href: "#about" },
    { label: "Our Capabilities", href: "#services" },
    { label: "Portfolio Gallery", href: "#portfolio" },
    { label: "Customer Reviews", href: "#testimonials" },
    { label: "Latest Resources", href: "#blog" }
  ];

  return (
    <footer
      id="corporate-footer"
      className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800 transition-colors select-none text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Links Columns Grid (4 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-slate-800">
          
          {/* Column 1: Company Logo / About Block (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-secondary rounded-xl flex items-center justify-center text-white font-display font-extrabold text-inner">
                M
              </div>
              <div>
                <h4 className="font-display font-extrabold text-white text-base tracking-tight leading-tight">
                  Mehak Solutions
                </h4>
                <p className="text-[9px] text-teal-400 font-mono tracking-wider uppercase">IT Digital Engineers</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-sm">
              We engineer enterprise-grade React codebases, secure headless e-commerce store engines, fully synchronized automated CRMs, and performance-based marketing campaigns helping global enterprises scale.
            </p>

            {/* Social handles mockup icons */}
            <div className="flex gap-2.5 pt-2">
              {["facebook", "twitter", "linkedin", "instagram"].map((soc) => (
                <a
                  key={soc}
                  href={`#${soc}`}
                  className="w-8.5 h-8.5 bg-slate-800 hover:bg-secondary hover:text-white rounded-lg flex items-center justify-center text-xs text-slate-400 transition-all font-mono uppercase font-bold"
                  title={`View corporate ${soc} page`}
                >
                  {soc.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="font-display font-extrabold text-xs text-white uppercase tracking-wider">
              Quick Links
            </h5>
            <div className="flex flex-col space-y-2.5">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs hover:text-secondary transition-colors font-sans"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Services (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="font-display font-extrabold text-xs text-white uppercase tracking-wider">
              Our Services
            </h5>
            <div className="flex flex-col space-y-2.5">
              {servicesLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-teal-400 hover:to-accent transition-all font-sans"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Newsletter Signup Form (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h5 className="font-display font-extrabold text-xs text-white uppercase tracking-wider">
              Subscribe to Insights
            </h5>
            <p className="text-xs text-slate-400 leading-normal font-sans">
              Sign up to receive our monthly technical newsletters outlining performance metrics and e-commerce trends.
            </p>

            <AnimatePresence>
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl p-3 text-[11px] font-sans flex items-center gap-2 font-semibold"
                >
                  <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse shrink-0" />
                  Successfully Subscribed to Insights!
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 items-center">
                  <input
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-slate-800 border border-slate-750 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:ring-1 focus:ring-secondary/50 font-sans"
                    required
                  />
                  <button
                    type="submit"
                    id="btn-footer-subscribe"
                    className="p-2.5 bg-secondary text-white rounded-xl shadow-xs hover:bg-secondary/90 transition-all cursor-pointer flex items-center justify-center shrink-0"
                    title="Subscribe to Mehak newsletters"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </AnimatePresence>

            <span className="text-[10px] text-slate-500 block leading-tight font-mono">
              * We respect user privacy constraints. Your business email is never shared with third-party networks.
            </span>
          </div>

        </div>

        {/* Bottom copyright segment row */}
        <div className="mt-8 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono tracking-wide">
          <p>© 2026 Mehak Solutions. All Rights Reserved.</p>
          
          <div className="flex gap-6 text-slate-500">
            <a href="#terms-of-service" className="hover:text-white transition-colors">
              Terms of Agreement
            </a>
            <a href="#privacy-policy" className="hover:text-white transition-colors">
              Data Privacy Node
            </a>
            <a href="#cookie-consent" className="hover:text-white transition-colors">
              Cookie Registers
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
