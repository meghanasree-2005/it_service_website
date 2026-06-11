import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Sparkles, CheckCircle, AlertCircle } from "lucide-react";
import { QuoteRequest } from "./types";

// Import all modular components
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Technologies from "./components/Technologies";
import Blog from "./components/Blog";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteForm, setQuoteForm] = useState<QuoteRequest>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "web-dev",
    message: "",
    budget: "medium",
    timeline: "normal"
  });

  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [isSubmitError, setIsSubmitError] = useState(false);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitError(false);

    // Validation
    if (!quoteForm.name.trim() || !quoteForm.email.trim() || !quoteForm.phone.trim() || !quoteForm.message.trim()) {
      setIsSubmitError(true);
      return;
    }

    if (!quoteForm.email.includes("@")) {
      setIsSubmitError(true);
      return;
    }

    // Capture success state
    setIsSubmitSuccess(true);
    setQuoteForm({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "web-dev",
      message: "",
      budget: "medium",
      timeline: "normal"
    });

    setTimeout(() => {
      setIsSubmitSuccess(false);
      setIsQuoteOpen(false);
    }, 4500);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setQuoteForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300">
      
      {/* 1. Header Navigation Bar */}
      <Header onQuoteOpen={() => setIsQuoteOpen(true)} />

      {/* 2. Main Content Blocks */}
      <main>
        {/* Hero Banner Section */}
        <Hero onQuoteOpen={() => setIsQuoteOpen(true)} />

        {/* Corporate Profile Story Block */}
        <AboutUs />

        {/* Core Technical Services Grid */}
        <Services />

        {/* Brand Separators & Benefits section */}
        <WhyChooseUs />

        {/* Categorized Works Case portfolio */}
        <Portfolio />

        {/* Step-by-Step connected operational sprint timeline */}
        <Process />

        {/* Client references viewport review slider */}
        <Testimonials />

        {/* Interactive tech marquee logo stack */}
        <Technologies />

        {/* Industry insights corporate blog posts */}
        <Blog />

        {/* Standard contact validation form & map panels */}
        <ContactUs />
      </main>

      {/* 3. Global Information Footer */}
      <Footer />

      {/* 4. Live Chat Advisor bot trigger widget */}
      <ChatWidget />

      {/* 5. Custom "Get a Quote" pop-up Inquiry Modal Backdrop and sheet */}
      <AnimatePresence>
        {isQuoteOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark glass backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQuoteOpen(false)}
              className="absolute inset-0 bg-slate-950 backdrop-blur-xs"
            />

            {/* Quote Dialog Frame Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 35 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 35 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto z-10 text-left"
            >
              {/* Header block with close cross */}
              <div className="p-5 bg-primary text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4.5 h-4.5 text-accent animate-pulse shrink-0" />
                  <div>
                    <h3 className="font-display font-extrabold text-base text-white">Draft Customized Quote</h3>
                    <p className="text-[10px] text-white/70">Analyze development scope in real-time</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsQuoteOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-all cursor-pointer"
                  title="Close quote popup"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form elements / Success Panel */}
              <div className="p-6 space-y-5">
                {isSubmitSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-500 animate-bounce">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-display font-bold text-lg text-slate-850 dark:text-white">Estimate Registered!</h4>
                      <p className="text-xs text-slate-550 dark:text-slate-400 max-w-sm mx-auto leading-relaxed font-sans">
                        Your custom digital quote inquiry has been dispatched to Mehak Solutions DevOps group. One of our lead IT technicians will connect with you via email or phone within 2 business hours.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="space-y-4">
                    {isSubmitError && (
                      <div className="bg-red-50 dark:bg-red-955 text-red-700 dark:text-red-400 p-3.5 border border-red-200/50 rounded-xl text-xs flex gap-2 font-semibold">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>All fields with asterisks are strictly required to compute.</span>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label htmlFor="modal-name" className="block text-[10px] font-bold text-slate-500 uppercase">
                          Your Name <span className="text-accent">*</span>
                        </label>
                        <input
                          type="text"
                          id="modal-name"
                          name="name"
                          value={quoteForm.name}
                          onChange={handleTextChange}
                          placeholder="Rohit"
                          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-805 dark:text-white rounded-xl focus:ring-1 focus:ring-secondary focus:outline-hidden"
                          required
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1">
                        <label htmlFor="modal-email" className="block text-[10px] font-bold text-slate-500 uppercase">
                          Business Email <span className="text-accent">*</span>
                        </label>
                        <input
                          type="email"
                          id="modal-email"
                          name="email"
                          value={quoteForm.email}
                          onChange={handleTextChange}
                          placeholder="rohit@firm.com"
                          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-805 dark:text-white rounded-xl focus:ring-1 focus:ring-secondary focus:outline-hidden"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {/* Phone */}
                      <div className="space-y-1">
                        <label htmlFor="modal-phone" className="block text-[10px] font-bold text-slate-500 uppercase">
                          Phone Number <span className="text-accent">*</span>
                        </label>
                        <input
                          type="tel"
                          id="modal-phone"
                          name="phone"
                          value={quoteForm.phone}
                          onChange={handleTextChange}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-805 dark:text-white rounded-xl focus:ring-1 focus:ring-secondary focus:outline-hidden"
                          required
                        />
                      </div>

                      {/* Company */}
                      <div className="space-y-1">
                        <label htmlFor="modal-company" className="block text-[10px] font-bold text-slate-500 uppercase">
                          Company Name
                        </label>
                        <input
                          type="text"
                          id="modal-company"
                          name="company"
                          value={quoteForm.company || ""}
                          onChange={handleTextChange}
                          placeholder="Starlight Co."
                          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-805 dark:text-white rounded-xl focus:ring-1 focus:ring-secondary focus:outline-hidden"
                        />
                      </div>
                    </div>

                    {/* Service Selection */}
                    <div className="space-y-1">
                      <label htmlFor="modal-service" className="block text-[10px] font-bold text-slate-500 uppercase">
                        Service Class
                      </label>
                      <select
                        id="modal-service"
                        name="service"
                        value={quoteForm.service}
                        onChange={handleTextChange}
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-white rounded-xl cursor-pointer focus:ring-1 focus:ring-secondary focus:outline-hidden"
                      >
                        <option value="web-dev">Web Development & Custom Apps</option>
                        <option value="digital-marketing">Digital Performance Marketing & SEO</option>
                        <option value="ui-ux">UI/UX Layout Prototypes in Figma</option>
                        <option value="ecommerce">Unified Headless E-Commerce Gateway</option>
                        <option value="branding">Corporate Logo & Assets Rebrand</option>
                        <option value="automation">CRM & Backend Cloud Integration</option>
                      </select>
                    </div>

                    {/* Scale and budget */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label htmlFor="modal-budget" className="block text-[10px] font-bold text-slate-500 uppercase">
                          Approximate Budget (INR)
                        </label>
                        <select
                          id="modal-budget"
                          name="budget"
                          value={quoteForm.budget || "medium"}
                          onChange={handleTextChange}
                          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-white rounded-xl cursor-pointer focus:ring-1 focus:ring-secondary focus:outline-hidden"
                        >
                          <option value="low">₹1,00,000 - ₹2,50,000</option>
                          <option value="medium">₹2,50,000 - ₹5,000,000</option>
                          <option value="high">₹5,00,000 - ₹15,00,000</option>
                          <option value="enterprise">₹15,00,000+ Enterprise Scale</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="modal-timeline" className="block text-[10px] font-bold text-slate-500 uppercase">
                          Timeline Constraint
                        </label>
                        <select
                          id="modal-timeline"
                          name="timeline"
                          value={quoteForm.timeline || "normal"}
                          onChange={handleTextChange}
                          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-white rounded-xl cursor-pointer focus:ring-1 focus:ring-secondary focus:outline-hidden"
                        >
                          <option value="fast">⚡ Urgent (Under 1 month)</option>
                          <option value="normal">📅 Standard (2-3 months)</option>
                          <option value="flexible">🚀 Flexible / Milestone Sprints</option>
                        </select>
                      </div>
                    </div>

                    {/* Project description messages */}
                    <div className="space-y-1">
                      <label htmlFor="modal-message" className="block text-[10px] font-bold text-slate-500 uppercase">
                        Description Summary <span className="text-accent">*</span>
                      </label>
                      <textarea
                        id="modal-message"
                        name="message"
                        value={quoteForm.message}
                        onChange={handleTextChange}
                        rows={3}
                        placeholder="Detail out standard parameters, database bounds, or marketing target limits..."
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-805 dark:text-white rounded-xl focus:ring-1 focus:ring-secondary focus:outline-hidden resize-none"
                        required
                      />
                    </div>

                    {/* Submit */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        id="btn-modal-quote-submit"
                        className="w-full py-4 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs font-bold tracking-wide transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        Submit Quote Request <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
