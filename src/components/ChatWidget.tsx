import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Bot, User, Sparkles, DollarSign, Globe, Check, Phone } from "lucide-react";
import { ChatMessage } from "../types";
import { FAQS, SERVICES } from "../data";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "bot",
      text: "Hello! Welcome to Mehak Solutions. 👋 I'm Amit, your digital transformation consultant. How can I assist you with your business goals today?",
      timestamp: new Date(),
      choices: [
        { text: "📊 Calculate Project Budget", action: "budget_start" },
        { text: "💻 Browse Core Services", action: "services_info" },
        { text: "💡 Simple Client FAQs", action: "faqs_view" },
        { text: "📞 Schedule Call Back", action: "callback_form" }
      ]
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [flowState, setFlowState] = useState<string>("general");
  
  // Project budget estimator state variables
  const [estimator, setEstimator] = useState({
    serviceType: "",
    pages: "",
    timeline: ""
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const addBotMessage = (text: string, choices?: { text: string; action: string }[]) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          sender: "bot",
          text,
          timestamp: new Date(),
          choices
        }
      ]);
    }, 1000);
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsgId = `user-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      {
        id: userMsgId,
        sender: "user",
        text,
        timestamp: new Date()
      }
    ]);
    setInputText("");

    // Trigger AI response based on current flowchart state & keywords
    const cleanText = text.toLowerCase().trim();

    if (flowState === "callback_waiting") {
      setFlowState("general");
      addBotMessage(
        "Thank you! Your contact request has been registered in our system. A project analyst will reach out to you within 2 working hours. Can I assist you with anything else today?",
        [
          { text: "📊 Calculate Project Budget", action: "budget_start" },
          { text: "💻 Browse Core Services", action: "services_info" },
          { text: "💡 Simple Client FAQs", action: "faqs_view" }
        ]
      );
      return;
    }

    if (flowState === "budget_pages") {
      const pageSelection = text;
      setEstimator(prev => ({ ...prev, pages: pageSelection }));
      setFlowState("budget_timeline");
      addBotMessage(
        `Got it. What is your expected timeline for the launch?`,
        [
          { text: "⚡ ASAP (1 month)", action: "timeline_fast" },
          { text: "📅 Standard (2-3 months)", action: "timeline_normal" },
          { text: "🚀 Flexible (6+ months)", action: "timeline_flex" }
        ]
      );
      return;
    }

    // Default Keyword-Based Bot Matching
    if (cleanText.includes("budget") || cleanText.includes("quote") || cleanText.includes("price") || cleanText.includes("cost")) {
      handleChoice("budget_start");
    } else if (cleanText.includes("web") || cleanText.includes("develop") || cleanText.includes("code") || cleanText.includes("react")) {
      addBotMessage(
        "We are experts in custom high-performance Web Development. We engineer lightning-fast enterprise websites and responsive SaaS application panels that load in milliseconds. Would you like a price budget for a website?",
        [
          { text: "📊 Estimate Web Cost", action: "budget_start" },
          { text: "💻 Web Services Details", action: "service_web" }
        ]
      );
    } else if (cleanText.includes("marketing") || cleanText.includes("seo") || cleanText.includes("ads") || cleanText.includes("google")) {
      addBotMessage(
        "Our digital performance team manages high-intent Google Ads, Meta campaigns, and comprehensive technical semantic SEO setups to double your sales. Learn more about Digital Marketing below.",
        [
          { text: "⭐ View Marketing Details", action: "service_marketing" },
          { text: "📞 Contact an Expert", action: "callback_form" }
        ]
      );
    } else if (cleanText.includes("faq") || cleanText.includes("question") || cleanText.includes("help")) {
      handleChoice("faqs_view");
    } else if (cleanText.includes("phone") || cleanText.includes("contact") || cleanText.includes("call") || cleanText.includes("email")) {
      handleChoice("callback_form");
    } else {
      // General fall-back
      addBotMessage(
        "That sounds interesting! Mehak Solutions provides a full suite of software development, bespoke web designs, SEO, and business automated CRM loops. How would you like us to help?",
        [
          { text: "💻 Customize Project", action: "budget_start" },
          { text: "📞 Speak to Consultant", action: "callback_form" },
          { text: "💡 Seek Frequently Asked Questions", action: "faqs_view" }
        ]
      );
    }
  };

  const handleChoice = (action: string) => {
    // Scroll chat to represent user action
    const choiceItem = messages[messages.length - 1]?.choices?.find(c => c.action === action);
    const userText = choiceItem ? choiceItem.text : "Select option";

    setMessages((prev) => [
      ...prev,
      {
        id: `user-choice-${Date.now()}`,
        sender: "user",
        text: userText,
        timestamp: new Date()
      }
    ]);

    // Handle exact branches
    switch (action) {
      case "budget_start":
        setFlowState("budget_type");
        addBotMessage(
          "Let's estimate your investment range! What is the primary service category you are interested in?",
          [
            { text: "💻 Web Development", action: "budget_web" },
            { text: "📱 Custom Mobile App", action: "budget_mobile" },
            { text: "🚀 Performance Marketing & SEO", action: "budget_marketing" },
            { text: "⚙️ CRM & Workflow Automation", action: "budget_automation" }
          ]
        );
        break;

      case "budget_web":
      case "budget_mobile":
      case "budget_marketing":
      case "budget_automation":
        const label = action.replace("budget_", "").toUpperCase();
        setEstimator(prev => ({ ...prev, serviceType: label }));
        setFlowState("budget_pages");
        addBotMessage(
          `Great choice! What is the estimated scale of this ${label} project?`,
          [
            { text: "🎯 Small (1-5 pages/views)", action: "scale_small" },
            { text: "🏢 Medium (6-15 pages/views)", action: "scale_medium" },
            { text: "🌐 Enterprise (16+ pages/complex database)", action: "scale_large" }
          ]
        );
        break;

      case "scale_small":
      case "scale_medium":
      case "scale_large":
        const scaleVal = action.replace("scale_", "").toUpperCase();
        setEstimator(prev => ({ ...prev, pages: scaleVal }));
        setFlowState("budget_timeline");
        addBotMessage(
          `Got it: ${scaleVal} complexity. What is your expected timeframe for the final launch?`,
          [
            { text: "⚡ ASAP (Under 4 weeks)", action: "time_fast" },
            { text: "📅 Standard (6-12 weeks)", action: "time_standard" },
            { text: "🚀 Flexible (No strict deadline)", action: "time_flexible" }
          ]
        );
        break;

      case "time_fast":
      case "time_standard":
      case "time_flexible":
        const timeVal = action.replace("time_", "").toUpperCase();
        const updatedEstimator = { ...estimator, timeline: timeVal };
        setEstimator(prev => ({ ...prev, timeline: timeVal }));
        setFlowState("general");
        
        // Calculate dynamic mock pricing based on selectors
        let minPrice = 1500;
        let maxPrice = 3000;

        if (updatedEstimator.serviceType === "MOBILE" || updatedEstimator.serviceType === "AUTOMATION") {
          minPrice = 3500;
          maxPrice = 8000;
        }
        
        if (updatedEstimator.pages === "MEDIUM") {
          minPrice *= 1.8;
          maxPrice *= 1.8;
        } else if (updatedEstimator.pages === "LARGE") {
          minPrice *= 3.5;
          maxPrice *= 3.5;
        }

        if (timeVal === "FAST") {
          minPrice *= 1.3;
          maxPrice *= 1.3;
        }

        const formatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
        const usdFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

        const minINR = formatter.format(minPrice * 83);
        const maxINR = formatter.format(maxPrice * 83);
        const minUSD = usdFormatter.format(minPrice);
        const maxUSD = usdFormatter.format(maxPrice);

        addBotMessage(
          `🎉 Calculation Complete! Based on your criteria:\n\n` +
          `• Project Type: ${updatedEstimator.serviceType || "Web Development"}\n` +
          `• Scope Scale: ${updatedEstimator.pages}\n` +
          `• Delivery Speed: ${timeVal}\n\n` +
          `Estimated Investment Range: ${minINR} - ${maxINR} (${minUSD} - ${maxUSD} USD).\n\n` +
          `Would you like to lock in this estimate and schedule a detailed developer scoping call?`,
          [
            { text: "📞 Schedule Expert Call", action: "callback_form" },
            { text: "🔄 Start New Estimation", action: "budget_start" }
          ]
        );
        break;

      case "services_info":
        addBotMessage(
          "We customize 6 major lines of digital engineering. Please choose a focus to inspect details:",
          SERVICES.map(s => ({ text: `💻 ${s.title}`, action: `service_${s.id}` }))
        );
        break;

      case "faqs_view":
        addBotMessage(
          "Here are our customers' top frequency queries. Click one to read the response:",
          FAQS.slice(0, 4).map((f, i) => ({ text: `💡 ${f.question.slice(0, 36)}...`, action: `faq_ans_${i}` }))
        );
        break;

      case "callback_form":
        setFlowState("callback_waiting");
        addBotMessage(
          "Excellent! Please enter your Contact Phone Number or Business Email here, and optionally your name. Our representative will match your request instantly."
        );
        break;

      default:
        // Handle services details display
        if (action.startsWith("service_")) {
          const serviceId = action.replace("service_", "");
          const matchedService = SERVICES.find(s => s.id === serviceId);
          if (matchedService) {
            addBotMessage(
              `✨ ${matchedService.title} Detail:\n\n${matchedService.fullDescription}\n\nCore inclusions:\n` +
              matchedService.subServices.slice(0, 3).map(sub => `• ${sub.title}: ${sub.description}`).join("\n"),
              [
                { text: "📊 Calculate Web Cost", action: "budget_start" },
                { text: "📞 Connect with Advisor", action: "callback_form" }
              ]
            );
          }
        } else if (action.startsWith("faq_ans_")) {
          const faqIndex = parseInt(action.replace("faq_ans_", ""), 10);
          const matchedFaq = FAQS[faqIndex];
          if (matchedFaq) {
            addBotMessage(
              `💡 FAQ: ${matchedFaq.question}\n\nAnswer: ${matchedFaq.answer}`,
              [
                { text: "💡 See Other FAQs", action: "faqs_view" },
                { text: "📞 Contact Developer", action: "callback_form" }
              ]
            );
          }
        } else {
          // General redirect fallback
          addBotMessage(
            "Understood! What else would you like to do?",
            [
              { text: "📊 Project Estimator", action: "budget_start" },
              { text: "💻 Our Digital Services", action: "services_info" },
              { text: "📞 Schedule Advisor Call", action: "callback_form" }
            ]
          );
        }
        break;
    }
  };

  return (
    <>
      {/* Floating Entry CTA */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 hidden sm:flex">
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-100 shadow-xl px-4 py-2.5 rounded-2xl flex items-center gap-3 max-w-sm pointer-events-auto"
          >
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping shrink-0" />
            <div className="text-xs">
              <span className="font-semibold block text-slate-900 dark:text-white">Mehak Live Advisor</span>
              <span className="text-slate-500">Estimates and answers in real-time</span>
            </div>
            <button
              onClick={() => setIsOpen(true)}
              className="text-xs px-2.5 py-1 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-colors cursor-pointer"
            >
              Chat
            </button>
          </motion.div>
        )}
        
        {/* Floating trigger button */}
        <motion.button
          id="btn-live-chat-trigger"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-accent p-0 flex items-center justify-center rounded-full text-white shadow-lg shadow-accent/20 cursor-pointer focus:outline-hidden focus:ring-4 focus:ring-accent/30"
          title="Open conversation with Mehak Digital Consultant"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6 animate-pulse" />}
        </motion.button>
      </div>

      {/* Floating Chat Widget Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="panel-live-chat-advisor"
            initial={{ opacity: 0, y: 80, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 80, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="fixed bottom-6 right-6 z-50 w-full sm:w-[420px] h-[580px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-primary text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-secondary">
                    <Bot className="w-5 h-5 text-teal-400" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border border-primary rounded-full" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm leading-tight text-white flex items-center gap-1.5">
                    Mehak AI Advisor <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
                  </h4>
                  <p className="text-[11px] text-white/70">Expert IT Consultant | Core Response Node</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 transition-colors text-white/80 hover:text-white"
                title="Minimize chat window"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/20">
              {messages.map((message) => (
                <div key={message.id} className="space-y-2">
                  <div className={`flex gap-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                    {message.sender === "bot" && (
                      <div className="w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center shrink-0">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                    )}
                    
                    <div
                      className={`max-w-[80%] rounded-2xl p-3.5 text-xs shadow-xs leading-relaxed whitespace-pre-wrap ${
                        message.sender === "user"
                          ? "bg-secondary text-white rounded-br-none"
                          : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-100 dark:border-slate-700/80 rounded-bl-none"
                      }`}
                    >
                      {message.text}
                    </div>

                    {message.sender === "user" && (
                      <div className="w-7 h-7 bg-secondary text-white rounded-full flex items-center justify-center shrink-0">
                        <User className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>

                  {/* Choices / Actions buttons */}
                  {message.choices && message.choices.length > 0 && (
                    <div className="pl-10 pr-4 flex flex-wrap gap-1.5 justify-start">
                      {message.choices.map((choice, i) => (
                        <button
                          key={`choice-${message.id}-${i}`}
                          onClick={() => handleChoice(choice.action)}
                          className="text-[11px] font-medium bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-primary dark:text-teal-400 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 transition-all text-left shadow-2xs hover:shadow-xs hover:-translate-y-0.5 cursor-pointer"
                        >
                          {choice.text}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Bot typing state animation indicator */}
              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-3.5 rounded-bl-none">
                    <div className="flex gap-1 items-center">
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input form footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-2 items-center"
            >
              <input
                type="text"
                placeholder={flowState === "callback_waiting" ? "Email or phone number..." : "Ask a query or select options above..."}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-secondary/50 dark:text-white"
              />
              <button
                type="submit"
                id="btn-live-chat-send"
                className="p-2.5 bg-secondary text-white rounded-xl shadow-xs hover:bg-secondary/95 transition-all text-xs cursor-pointer flex items-center justify-center shrink-0"
                title="Send messages to advisor"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
