import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon, ArrowRight, Sparkles, Check, Send } from "lucide-react";
import { QuoteRequest } from "../types";

interface HeaderProps {
  onQuoteOpen: () => void;
}

export default function Header({ onQuoteOpen }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Sync dark theme state and system preferences on mount
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    const shouldBeDark = storedTheme === "dark" || (!storedTheme && systemPrefersDark);
    
    if (shouldBeDark) {
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDarkMode(false);
    }
  }, []);

  // Track scrolling to toggle navbar glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link detector
      const sections = ["home", "about", "services", "why-choose-us", "portfolio", "process", "testimonials", "blog", "contact"];
      const currentScroll = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (currentScroll >= offsetTop && currentScroll < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync dark theme with HTML element and localStorage
  const toggleDarkMode = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const navLinks = [
    { label: "Home", href: "#home", id: "home" },
    { label: "About Us", href: "#about", id: "about" },
    { label: "Services", href: "#services", id: "services" },
    { label: "Portfolio", href: "#portfolio", id: "portfolio" },
    { label: "Testimonials", href: "#testimonials", id: "testimonials" },
    { label: "Blog", href: "#blog", id: "blog" },
    { label: "Contact Us", href: "#contact", id: "contact" }
  ];

  const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const topOffset = targetElement.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <header
        id="corporate-navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-md py-3 border-b border-slate-100 dark:border-slate-850"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleScrollClick(e, "#home")}
              className="flex items-center gap-2 group cursor-pointer focus:outline-hidden"
            >
              <div className="w-10 h-10 bg-gradient-to-tr from-primary via-primary to-secondary rounded-xl flex items-center justify-center text-white shadow-md shadow-primary/20 transform group-hover:scale-105 transition-transform">
                <span className="font-display font-extrabold text-xl text-white">M</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg tracking-tight text-primary dark:text-teal-400 group-hover:text-secondary dark:group-hover:text-white transition-colors">
                  Mehak Solutions
                </span>
                <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">IT Engineering</span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1.5" aria-label="Desktop site links">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleScrollClick(e, link.href)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium tracking-wide transition-all uppercase focus:outline-hidden focus:bg-slate-100 dark:focus:bg-slate-800 ${
                    activeSection === link.id
                      ? "text-secondary font-bold bg-secondary/5 dark:bg-secondary/10"
                      : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-teal-400"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Actions (Quote button, mobile menu, dark/light mode toggle) */}
            <div className="flex items-center gap-3">
              {/* Dark mode switch */}
              <button
                onClick={toggleDarkMode}
                id="btn-theme-toggle"
                className="w-10 h-10 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-350 transition-colors focus:outline-hidden focus:ring-2 focus:ring-secondary/50 cursor-pointer"
                title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDarkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
              </button>

              {/* Get a Quote Trigger Button */}
              <button
                id="btn-header-quote"
                onClick={onQuoteOpen}
                className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-secondary hover:bg-secondary/90 text-white rounded-xl text-xs font-semibold tracking-wide transition-all shadow-md shadow-secondary/15 hover:shadow-lg hover:shadow-secondary/25 hover:-translate-y-0.5 cursor-pointer"
              >
                Get a Quote <ArrowRight className="w-4 h-4" />
              </button>

              {/* Mobile Menu trigger */}
              <button
                id="btn-mobile-menu-trigger"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden w-10 h-10 p-0 flex items-center justify-center bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl transition-all focus:outline-hidden"
                aria-expanded={isMobileMenuOpen}
                title="Toggle mobile links index"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-nav-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1.5">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleScrollClick(e, link.href)}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeSection === link.id
                        ? "bg-secondary/10 text-secondary font-bold"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-4 px-4">
                  <button
                    id="btn-mobile-quote-trigger"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onQuoteOpen();
                    }}
                    className="w-full py-3.5 bg-secondary text-white text-center rounded-xl font-semibold text-xs tracking-wide flex items-center justify-center gap-2"
                  >
                    Get a Quote <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Floating CTA button for mobile devices */}
      <div className="fixed bottom-6 left-6 z-40 sm:hidden">
        <button
          onClick={onQuoteOpen}
          className="px-5 py-3.5 bg-secondary text-white rounded-full shadow-lg text-xs font-bold tracking-wider flex items-center gap-2"
        >
          Request Quote
        </button>
      </div>
    </>
  );
}
