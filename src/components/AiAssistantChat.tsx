import React, { useState, useRef, useEffect } from "react";
import { X, Send, Sparkles, User, RefreshCw, Paperclip, GraduationCap, Library } from "lucide-react";
import { Message, UserRole } from "../types";

interface AiAssistantChatProps {
  isOpen: boolean;
  onClose: () => void;
  role: UserRole;
}

export default function AiAssistantChat({ isOpen, onClose, role }: AiAssistantChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial",
      sender: "ai",
      text: `Greetings. I am Dr. Julian Vance, Chief AI Archivist here at SmartLibrary AI. How may I guide your thesis research, catalog search synthesis, or citation structure today?`,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [assistantRole, setAssistantRole] = useState<UserRole>(role);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync assistant role with main application role on opening
  useEffect(() => {
    setAssistantRole(role);
    if (role === "Student") {
      setMessages([
        {
          id: "initial-student",
          sender: "ai",
          text: `Hey Alex! Ready to crush some reading goals today? I can help you draft abstracts, outline your Quantum Ethics paper, or check your overdue log. What are we working on?`,
          timestamp: new Date()
        }
      ]);
    } else {
      setMessages([
        {
          id: "initial-librarian",
          sender: "ai",
          text: `Greetings. I am Dr. Julian Vance, Chief AI Archivist here at SmartLibrary AI. How may I guide your thesis research, catalog search synthesis, or citation structure today?`,
          timestamp: new Date()
        }
      ]);
    }
  }, [role, isOpen]);

  // Scroll to bottom on messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    try {
      // call real Express /api/chat endpoint
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({
            sender: m.sender === "ai" ? "ai" : "user",
            text: m.text
          })),
          role: assistantRole
        })
      });

      const data = await res.json();
      
      const aiMsg: Message = {
        id: `msg-ai-${Date.now()}`,
        sender: "ai",
        text: data.text || "I am processing your query. Please hold on.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat error, using fallback offline advisor response:", error);
      
      // Fallback
      setTimeout(() => {
        const aiMsg: Message = {
          id: `msg-ai-${Date.now()}`,
          sender: "ai",
          text: `I've registered your interest regarding "${textToSend}". In our Theoretical Physics and Environmental Engineering sections, several curriculum volumes are available. Would you like me to synthesize a dynamic syllabus bibliography for you?`,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMsg]);
      }, 1000);
    } finally {
      setIsTyping(false);
    }
  };

  const quickPrompts = assistantRole === "Librarian"
    ? [
        "Draft syllabus for Quantum Ethics",
        "Explain high-demand procurement strategy",
        "Summarize Medieval Architecture records"
      ]
    : [
        "Outline my Quantum Ethics term paper",
        "Generate a study schedule for this week",
        "Help me format a BibTeX citation"
      ];

  const assistantDetails = {
    Librarian: {
      name: "Dr. Julian Vance",
      title: "Chief AI Archivist",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2BRyMiDSmaoREtm7mO1tnowxYxOa5HmtivKZhqvHVodqknfKMf87QuqOcqnb37NEzSrSRPOToYTsPm8-lgIiMiIeuJuR5kR4oznjrc_eb78jh2G8OFBuWcRqSHgco3UIhNheJtRcDHG6o1KFGuE_N1vaZdu283FA5NRjWX5CdgJtfp6fm0B2h-jqJaUfnocBm_eTBN5I-uXpPfpha1Vvgf50XRMtl4gxaWSeq2pRFiY9QJaHYBQl7gc3VjO5NPZty5YA3a2fJPkJ6"
    },
    Student: {
      name: "SmartBuddy AI",
      title: "Thesis Companion",
      avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=120&auto=format&fit=crop"
    }
  }[assistantRole];

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/35 z-[100] backdrop-blur-xs transition-opacity animate-fade-in"
      />

      {/* Slideout Chat Drawer */}
      <div className="fixed top-0 right-0 h-screen w-full sm:w-[440px] bg-white z-[110] shadow-2xl flex flex-col justify-between border-l border-slate-100 animate-slide-in">
        
        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-[#002045] text-white">
          <div className="flex items-center gap-3">
            <img 
              src={assistantDetails.avatar} 
              alt={assistantDetails.name} 
              className="w-10 h-10 rounded-full border-2 border-secondary object-cover"
            />
            <div>
              <p className="font-bold text-sm tracking-tight">{assistantDetails.name}</p>
              <p className="text-[10px] text-[#86a0cd] font-semibold flex items-center gap-1 mt-0.5">
                <Sparkles className="w-3 h-3 text-secondary-container" />
                <span>{assistantDetails.title}</span>
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Personality Role Toggle inside Assistant Chat */}
            <button 
              onClick={() => setAssistantRole(assistantRole === "Librarian" ? "Student" : "Librarian")}
              title="Toggle Assistant Personality"
              className="p-1.5 hover:bg-white/10 rounded text-[#86a0cd] hover:text-white transition-all cursor-pointer"
            >
              {assistantRole === "Librarian" ? <GraduationCap className="w-4 h-4" /> : <Library className="w-4 h-4" />}
            </button>
            <button 
              onClick={onClose}
              className="p-1.5 hover:bg-white/10 rounded text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
          {messages.map((m) => {
            const isAi = m.sender === "ai";
            return (
              <div 
                key={m.id} 
                className={`flex gap-2.5 max-w-[85%] ${isAi ? "mr-auto" : "ml-auto flex-row-reverse"}`}
              >
                {/* Avatar bubble indicator */}
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${
                  isAi ? "bg-[#002045] text-white" : "bg-secondary text-white"
                }`}>
                  {isAi ? <Sparkles className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                </div>

                {/* Bubble card wrapper */}
                <div className={`p-3.5 rounded-2xl text-xs font-medium leading-relaxed shadow-sm ${
                  isAi 
                    ? "bg-white text-slate-700 rounded-tl-none border border-slate-100" 
                    : "bg-[#002045] text-white rounded-tr-none"
                }`}>
                  <p className="whitespace-pre-wrap">{m.text}</p>
                  <p className={`text-[9px] font-bold text-right mt-1.5 ${isAi ? "text-slate-400" : "text-slate-300"}`}>
                    {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex gap-2.5 max-w-[80%] mr-auto items-center">
              <div className="w-7 h-7 rounded-full bg-[#002045] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              </div>
              <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestions list */}
        <div className="px-4 py-2 border-t border-slate-100/50 bg-white flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
          {quickPrompts.map((p, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(p)}
              className="px-3 py-1.5 border border-slate-100 hover:border-secondary hover:bg-secondary/5 rounded-full text-[10px] font-bold text-slate-500 hover:text-[#006b5f] transition-all cursor-pointer"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Chat Input Footer */}
        <div className="p-4 border-t border-slate-100 bg-white flex items-center gap-2">
          <button 
            onClick={() => alert("File attachment simulation: research paper selected.")}
            className="p-2 hover:bg-slate-50 rounded-full text-slate-400 hover:text-slate-600 cursor-pointer"
            title="Attach research files"
          >
            <Paperclip className="w-4.5 h-4.5" />
          </button>
          <input
            type="text"
            placeholder="Type your message or thesis question..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage(inputText);
            }}
            className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-xs outline-none focus:bg-white focus:ring-1 focus:ring-secondary placeholder:text-slate-400 font-medium"
          />
          <button
            onClick={() => handleSendMessage(inputText)}
            disabled={!inputText.trim()}
            className="p-2.5 bg-[#002045] text-white hover:opacity-95 rounded-xl disabled:opacity-40 transition-all cursor-pointer active:scale-95"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </>
  );
}
