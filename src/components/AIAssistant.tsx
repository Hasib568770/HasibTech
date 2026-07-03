import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Sparkles, Bot, CornerDownLeft, AlertCircle } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  
  useEffect(() => {
    const handleOpenTwin = () => setIsOpen(true);
    window.addEventListener("open-ai-twin", handleOpenTwin);
    return () => window.removeEventListener("open-ai-twin", handleOpenTwin);
  }, []);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: "আসসালামু আলাইকুম! (Peace be upon you!) I am Nasrullah Hasib's AI Twin. I can answer questions about his expertise in Artificial Intelligence, his web development projects, and his academic research in Islamic Studies. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    { text: "তাঁর ইসলামিক পড়াশোনার ব্যাকগ্রাউন্ড কী?", label: "Islamic Studies Background" },
    { text: "What are his core AI & Web skills?", label: "Tech Stack" },
    { text: "How does he blend technology and religion?", label: "Tech + Tradition" },
    { text: "How can I contact him?", label: "Contact Info" }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setError(null);
    const userMessage: ChatMessage = {
      id: Math.random().toString(36).substring(7),
      role: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      // Map history format for server side API
      const history = messages.map(msg => ({
        role: msg.role,
        text: msg.text
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: textToSend,
          history
        })
      });

      if (!response.ok) {
        throw new Error("Failed to connect with AI Twin server.");
      }

      const data = await response.json();
      
      const modelMessage: ChatMessage = {
        id: Math.random().toString(36).substring(7),
        role: "model",
        text: data.reply,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, modelMessage]);
    } catch (err: any) {
      console.error("Chat API Error:", err);
      setError("Unable to reach the AI Twin. Please make sure the server is fully running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="ai-assistant-container">
      {/* Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-[0_0_20px_rgba(20,184,166,0.4)] transition-shadow hover:shadow-[0_0_25px_rgba(20,184,166,0.6)] cursor-pointer"
        aria-label="Ask Nasrullah Hasib's AI Assistant"
        id="ai-assistant-fab"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <Bot className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Pane */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="absolute bottom-18 right-0 flex h-[580px] w-[360px] sm:w-[420px] flex-col overflow-hidden rounded-2xl border border-gray-800 bg-[#0d0f14]/95 text-gray-200 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl"
            id="ai-assistant-pane"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-gray-950 to-[#0e121a] px-5 py-4 border-b border-gray-800">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 border border-teal-500/30">
                  <Bot className="h-5 w-5 text-teal-400 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-white flex items-center gap-1.5">
                    Nasrullah Hasib AI Twin <Sparkles className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                  </h3>
                  <p className="font-mono text-[10px] text-teal-400/80 uppercase tracking-widest flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Online • Gemini 3.5
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800/40 transition-colors"
                id="close-chat-btn"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 bg-grid-pattern/30">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-teal-600 to-emerald-700 text-white rounded-tr-none shadow-[0_4px_12px_rgba(20,184,166,0.2)]"
                        : "bg-gray-900/95 border border-gray-800 text-gray-200 rounded-tl-none"
                    }`}
                  >
                    <p className="whitespace-pre-line text-[13px]">{msg.text}</p>
                    <span className="mt-1 block text-[9px] text-right opacity-60 font-mono">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-900/95 border border-gray-800 rounded-2xl rounded-tl-none px-4 py-3.5 flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-teal-400 animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="h-2 w-2 rounded-full bg-teal-400 animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="h-2 w-2 rounded-full bg-teal-400 animate-bounce"></div>
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl border border-red-900/40 bg-red-950/20 text-red-400 text-xs">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions (Only shows when chat has few messages) */}
            {messages.length <= 2 && !isLoading && (
              <div className="px-5 py-2 bg-gray-950/40 border-t border-gray-900">
                <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider mb-2">Suggested Topics:</p>
                <div className="flex flex-wrap gap-1.5">
                  {suggestedQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q.text)}
                      className="text-[11px] bg-gray-900 border border-gray-800 hover:border-teal-500/50 hover:bg-teal-950/20 text-gray-300 rounded-lg px-2.5 py-1.5 text-left transition-all cursor-pointer"
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-4 bg-gray-950 border-t border-gray-900 flex gap-2 items-center"
              id="ai-assistant-form"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about Nasrullah Hasib's skills or studies..."
                disabled={isLoading}
                className="flex-1 bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/30 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="p-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                id="send-message-btn"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
