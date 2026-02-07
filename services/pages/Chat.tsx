import React, { useState, useRef, useEffect } from 'react';
import { Layout } from '../../components/Layout';
import { Send, User, Bot, Trash2, Sparkles, Clock, ChevronDown } from 'lucide-react';
import { ChatMessage } from '../../types';
import { generateText } from '../geminiService';

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Salam! I am Iqra AI. Your digital companion for Islamic guidance, coding, and creative generation. How can I assist you today?',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom whenever messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Using Qubrid/Gemini hybrid logic from service
      const responseText = await generateText(input);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "I apologize, but I encountered a connection error. Please verify your network and try again.",
        timestamp: Date.now(),
        isError: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    if (window.confirm("Are you sure you want to clear this conversation?")) {
      setMessages([
        {
          id: 'welcome',
          role: 'model',
          text: 'Salam! Conversation history has been cleared. New session started.',
          timestamp: Date.now()
        }
      ]);
    }
  };

  return (
    <Layout>
      <div className="flex flex-col h-[calc(100vh-9rem)] md:h-[calc(100vh-8rem)] max-w-5xl mx-auto w-full relative">
        
        {/* Chat Header Card */}
        <div className="glass-card mb-4 rounded-2xl border border-gray-200 dark:border-white/10 px-4 py-3 flex items-center justify-between bg-white/50 dark:bg-dark-900/50 backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                <Bot size={22} />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-dark-950 rounded-full"></div>
            </div>
            <div>
              <h2 className="font-bold text-slate-900 dark:text-white text-sm md:text-base leading-tight">Iqra AI Assistant</h2>
              <p className="text-[10px] md:text-xs text-emerald-600 dark:text-emerald-400 font-medium uppercase tracking-wider">Online • Powered by Qubrid</p>
            </div>
          </div>
          <button 
            onClick={clearChat}
            className="p-2.5 hover:bg-red-500/10 rounded-xl text-gray-400 hover:text-red-500 transition-all active:scale-95"
            title="Clear Chat"
          >
            <Trash2 size={20} />
          </button>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto px-2 md:px-4 space-y-6 no-scrollbar pb-10">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex w-full group animate-in fade-in slide-in-from-bottom-2 duration-300 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[88%] md:max-w-[75%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                
                {/* Avatar Column */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-emerald-600 text-white'
                }`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                
                {/* Bubble Column */}
                <div className="flex flex-col space-y-1">
                  <div className={`p-4 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-tr-none' 
                      : 'bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-tl-none text-slate-800 dark:text-gray-100'
                  } ${msg.isError ? 'border-red-500/50 bg-red-500/5 text-red-200' : ''}`}>
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                  
                  {/* Timestamp/Status */}
                  <div className={`flex items-center gap-2 px-1 text-[10px] text-gray-400 uppercase font-bold tracking-tighter ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <Clock size={10} />
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex justify-start animate-in fade-in duration-300">
               <div className="flex gap-3 max-w-[80%]">
                 <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0 mt-1">
                  <Bot size={16} />
                </div>
                <div className="bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-5 py-3 rounded-2xl rounded-tl-none">
                  <div className="flex space-x-1.5 py-1">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '400ms' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={scrollRef} className="h-4" />
        </div>

        {/* Sticky Input Area */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-gray-50 dark:from-dark-950 via-gray-50/90 dark:via-dark-950/90 to-transparent">
          <div className="relative max-w-4xl mx-auto group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-indigo-500/20 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
            <div className="relative flex items-center">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Iqra AI anything..."
                className="w-full bg-white dark:bg-dark-900 border border-gray-200 dark:border-white/10 rounded-2xl py-4 pl-5 pr-14 text-slate-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500/50 shadow-xl transition-all text-sm md:text-base"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="absolute right-2 p-2.5 bg-emerald-600 text-white rounded-xl disabled:opacity-50 disabled:grayscale hover:bg-emerald-500 hover:scale-105 transition-all active:scale-95 shadow-lg shadow-emerald-500/20"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
          <p className="text-[10px] text-center text-gray-400 mt-2 font-medium tracking-wide">
            AI can produce inaccuracies. Verify important info.
          </p>
        </div>

      </div>
    </Layout>
  );
};

export default Chat;