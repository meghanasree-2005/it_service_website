import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, Clock, MapPin, Send, CheckCircle, AlertCircle, MessageCircle } from "lucide-react";
import { QuoteRequest } from "../types";

export default function ContactUs() {
  const [formData, setFormData] = useState<QuoteRequest>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "web-dev",
    message: ""
  });

  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsError(false);

    // Basic real-time constraints check
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setIsError(true);
      setErrorMsg("Please fill in all required fields (Name, Email, Phone, and Message).");
      return;
    }

    if (!formData.email.includes("@")) {
      setIsError(true);
      setErrorMsg("Please enter a valid business email address.");
      return;
    }

    // Success response simulation
    setIsSuccess(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "web-dev",
      message: ""
    });

    setTimeout(() => {
      setIsSuccess(false);
    }, 6000);
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-white dark:bg-slate-900 transition-colors relative"
    >
      {/* Absolute Ambient WhatsApp Floating Button */}
      <a
        href="https://wa.me/919876543210?text=Hello%20Mehak%20Solutions,%20I'm%20interested%20in%20scaling%20my%20business%20digital%20footprint!"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-40 w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20 hover:scale-105 hover:bg-emerald-600 transition-all cursor-pointer group focus:ring-4 focus:ring-emerald-500/30"
        title="Chat in real-time on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute left-16 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-md border border-slate-100 dark:border-slate-800 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:inline-block">
          WhatsApp Online Support
        </span>
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="text-xs font-mono font-bold text-secondary dark:text-teal-400 uppercase tracking-widest">
            CONNECT WITH US
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Let's Build Something Amazing Together
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          <p className="text-xs text-slate-500 max-w-xl mx-auto font-sans">
            Have an app idea or core marketing automation sprint? Contact our lead consultants, or request an official audit budget today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form Section (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-50/50 dark:bg-slate-850 p-6 sm:p-10 rounded-3xl border border-slate-100 dark:border-slate-755 text-left relative overflow-hidden">
            
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-green-500 text-white rounded-2xl p-6 mb-6 flex gap-4 items-start shadow-md"
                >
                  <CheckCircle className="w-6 h-6 shrink-0 mt-0.5 text-white" />
                  <div className="space-y-1.5">
                    <h4 className="font-display font-bold text-sm">Message Transmitted Successfully!</h4>
                    <p className="text-xs text-white/90 leading-relaxed font-sans">
                      Thank you! Your inquiries have been received by Mehak Solutions core planning group. One of our lead IT technicians will analyze your project scale and contact you within 2 business hours.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {isError && (
              <div className="bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border border-red-200/50 rounded-2xl p-4 mb-6 flex gap-3 text-xs font-sans font-semibold">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="form-name" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                    Full Name <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    id="form-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Pradeep Kumar"
                    className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-secondary/50"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="form-email" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                    Business Email <span className="text-accent">*</span>
                  </label>
                  <input
                    type="email"
                    id="form-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="pkumar@enterprise.com"
                    className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-secondary/50"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Phone */}
                <div className="space-y-1.5">
                  <label htmlFor="form-phone" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                    Phone Number <span className="text-accent">*</span>
                  </label>
                  <input
                    type="tel"
                    id="form-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-secondary/50"
                    required
                  />
                </div>

                {/* Company Name */}
                <div className="space-y-1.5">
                  <label htmlFor="form-company" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="form-company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Apex Technologies Co."
                    className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-secondary/50"
                  />
                </div>
              </div>

              {/* Service Selection dropdown */}
              <div className="space-y-1.5">
                <label htmlFor="form-service" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Service Required
                </label>
                <select
                  id="form-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-secondary/50 cursor-pointer"
                >
                  <option value="web-dev">Web Development & Apps</option>
                  <option value="digital-marketing">Digital Marketing / GA4</option>
                  <option value="ui-ux">UI/UX Interface Design</option>
                  <option value="ecommerce">E-commerce Headless Store</option>
                  <option value="branding">Corporate Logo & Branding Bundle</option>
                  <option value="automation">CRM & Business Slack Automations</option>
                </select>
              </div>

              {/* Message block */}
              <div className="space-y-1.5">
                <label htmlFor="form-message" className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Project Description <span className="text-accent">*</span>
                </label>
                <textarea
                  id="form-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Outline your project scope, core technology parameters, and ideal timelines..."
                  className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl text-xs sm:text-sm text-slate-805 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-secondary/50 resize-y"
                  required
                />
              </div>

              <button
                type="submit"
                id="btn-contact-submit"
                className="w-full py-4 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs font-bold tracking-wide shadow-md shadow-accent/20 hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Send Secure Inquiry <Send className="w-4 h-4" />
              </button>
            </form>

          </div>

          {/* Right Column: Address and Interactive Map Grid (5 Cols) */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            {/* Meta Information list */}
            <div className="space-y-5 bg-slate-50/50 dark:bg-slate-850 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-755">
              <h3 className="font-display font-extrabold text-lg text-slate-850 dark:text-white">
                Corporate Headquarters
              </h3>
              
              <div className="space-y-4">
                {/* Email info */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-700 rounded-xl flex items-center justify-center text-primary dark:text-teal-400 shrink-0 select-none">
                    <Mail className="w-4.5 h-4.5 text-secondary" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Email Address</span>
                    <a href="mailto:info@mehaksolutions.com" className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-teal-400 hover:underline">
                      info@mehaksolutions.com
                    </a>
                  </div>
                </div>

                {/* Phone info */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-700 rounded-xl flex items-center justify-center text-primary dark:text-teal-400 shrink-0 select-none">
                    <Phone className="w-4.5 h-4.5 text-secondary" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Consultant Line</span>
                    <a href="tel:+919876543210" className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-teal-400 hover:underline">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                {/* Map/Address info */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-700 rounded-xl flex items-center justify-center text-primary dark:text-teal-400 shrink-0 select-none">
                    <MapPin className="w-4.5 h-4.5 text-secondary" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Corporate Address</span>
                    <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white leading-tight">
                      Mehat Tower, Floor 4, MG Road, Bangalore, KA, 560001, India
                    </p>
                  </div>
                </div>

                {/* Hours info */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-700 rounded-xl flex items-center justify-center text-primary dark:text-teal-400 shrink-0 select-none">
                    <Clock className="w-4.5 h-4.5 text-secondary" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Standard Business Hours</span>
                    <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white leading-tight">
                      Monday &mdash; Saturday: 09:30 AM &mdash; 06:30 PM (IST)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Interactive Vector Google Maps Integration placeholder */}
            <div className="relative rounded-3xl overflow-hidden aspect-video border border-slate-150 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 shadow-md">
              {/* Retro/Minimal Map Graphics representation using CSS */}
              <div className="absolute inset-0 bg-slate-100 dark:bg-slate-900/60 p-6 flex flex-col items-center justify-center relative select-none">
                
                {/* Decorative Map Roads Lines */}
                <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-slate-200 dark:bg-slate-800 transform -translate-y-1/2" />
                <div className="absolute top-0 bottom-0 left-1/3 w-1.5 bg-slate-200 dark:bg-slate-800" />
                <div className="absolute top-0 bottom-0 left-2/3 w-1.5 bg-slate-200 dark:bg-slate-800" />

                {/* Map Center Coordinate Pins */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white shadow-lg animate-bounce duration-1000">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="bg-slate-900 text-white dark:bg-slate-800 dark:text-teal-400 text-[10px] font-mono px-3 py-1 rounded-sm shadow-md mt-1 font-bold">
                    MEHAK HQ (BANGALORE)
                  </div>
                </div>

                <span className="absolute bottom-3 right-3 text-[9px] font-mono text-slate-400">
                  © 2026 OpenStreetMap contributors / Leaflet vector map engine
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
