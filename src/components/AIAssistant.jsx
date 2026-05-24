import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, Sparkles } from "lucide-react";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "REVATHI-AI neural link active. What credentials would you like to scan today, recruiter?",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const qaPairs = {
    about: {
      question: "Who is Revathi?",
      answer: "Revathi Chavatapalli is a highly motivated 3rd-year Computer Science Engineering student. She is a Full Stack Developer, creative coder, and AI/ML enthusiast focused on building visually spectacular and highly optimized applications.",
    },
    skills: {
      question: "What is her core stack?",
      answer: "Her core technical stack includes: Frontend: React.js, Angular, Javascript; Backend: Node.js, Express.js; Databases: MongoDB, MySQL, DBMS; Cloud/Ops: AWS, OCI, and Core DSA in Python.",
    },
    internship: {
      question: "Has she worked in the industry?",
      answer: "Yes, she completed an internship as an Angular Full Stack Developer Intern at Infosys Springboard, where she built responsive routing modules, interactive forms, and customizable UI components.",
    },
    status: {
      question: "Is she open for opportunities?",
      answer: "Affirmative. Revathi is actively looking for Summer 2026 Developer Internships and Full-time roles starting in 2027. You can quickly connect with her via the Contact Section or at revathichavatapalli@gmail.com.",
    },
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI thinking and typing response
    setTimeout(() => {
      let botResponse = "I've scanned the database. For specific details on that topic, I suggest reviewing Revathi's GitHub profile or sending her an email directly in the Contact dashboard!";
      
      const query = text.toLowerCase();
      if (query.includes("who") || query.includes("about") || query.includes("revathi")) {
        botResponse = qaPairs.about.answer;
      } else if (query.includes("skill") || query.includes("stack") || query.includes("languages")) {
        botResponse = qaPairs.skills.answer;
      } else if (query.includes("intern") || query.includes("experience") || query.includes("work") || query.includes("infosys")) {
        botResponse = qaPairs.internship.answer;
      } else if (query.includes("hire") || query.includes("job") || query.includes("opportunity") || query.includes("open")) {
        botResponse = qaPairs.status.answer;
      }

      setMessages((prev) => [...prev, { sender: "bot", text: botResponse }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-mono">
      {/* Floating Orb */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            onClick={() => setIsOpen(true)}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 rounded-full bg-linear-to-tr from-neon-purple via-neon-magenta to-neon-cyan p-[2px] shadow-[0_0_20px_rgba(157,78,221,0.6)] cursor-pointer"
          >
            <div className="w-full h-full rounded-full bg-[#030014] flex items-center justify-center relative overflow-hidden group">
              {/* Particle wave overlay in orb */}
              <div className="absolute inset-0 bg-radial-gradient(circle_at_center,rgba(0,240,255,0.15),transparent_60%)" />
              <div className="absolute w-20 h-20 bg-linear-to-r from-neon-cyan/20 to-neon-magenta/20 animate-spin" style={{ animationDuration: "6s" }} />
              <Bot className="w-6 h-6 text-neon-cyan group-hover:text-neon-magenta transition-colors relative z-10" />
              <Sparkles className="w-3.5 h-3.5 text-[#fff] absolute top-2 right-2 animate-bounce" />
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expanded AI Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.85 }}
            className="w-80 sm:w-96 h-[480px] rounded-lg border border-neon-purple/40 cyber-glass shadow-[0_0_35px_rgba(157,78,221,0.25)] flex flex-col overflow-hidden"
          >
            {/* AI Panel Header */}
            <div className="p-3 bg-[#0a051d] border-b border-neon-purple/20 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-neon-cyan animate-pulse shadow-[0_0_6px_#00f0ff]" />
                <span className="text-xs font-semibold text-neon-cyan font-orbitron tracking-wider">
                  REVATHI_NEURAL_LINK.EXE
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-neon-magenta transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-none bg-[#030010]/80">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-md p-2.5 text-xs ${
                      msg.sender === "user"
                        ? "bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan rounded-tr-none shadow-[0_0_10px_rgba(0,240,255,0.05)]"
                        : "bg-neon-purple/10 border border-neon-purple/20 text-slate-200 rounded-tl-none shadow-[0_0_10px_rgba(157,78,221,0.05)]"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-md p-2.5 bg-neon-purple/15 border border-neon-purple/20 text-neon-purple text-[10px] rounded-tl-none flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-purple animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-purple animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-purple animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* AI Preset Quick Prompts */}
            <div className="p-2 border-t border-neon-purple/10 bg-[#060314]/90 flex flex-wrap gap-1">
              {Object.keys(qaPairs).map((key) => (
                <button
                  key={key}
                  onClick={() => handleSend(qaPairs[key].question)}
                  className="px-2 py-1 rounded-full border border-neon-purple/20 hover:border-neon-cyan/40 bg-slate-950 text-[10px] text-slate-400 hover:text-neon-cyan transition-all cursor-pointer"
                >
                  {qaPairs[key].question}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-[#0a051d] border-t border-neon-purple/20 flex gap-2">
              <input
                type="text"
                placeholder="Ask about skills, work..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend(inputValue)}
                className="flex-1 bg-slate-950/80 border border-neon-purple/35 rounded-md px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-hidden focus:border-neon-cyan focus:shadow-[0_0_8px_rgba(0,240,255,0.25)]"
              />
              <button
                onClick={() => handleSend(inputValue)}
                className="bg-neon-purple hover:bg-neon-magenta text-[#fff] p-1.5 rounded-md transition-colors flex items-center justify-center cursor-pointer shadow-[0_0_10px_rgba(157,78,221,0.4)]"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
