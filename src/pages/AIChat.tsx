import React, { useState, useRef, useEffect } from 'react';
import { Bot, User, Send, Sparkles, MessageSquare, AlertTriangle, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface Message {
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      content: 'স্বাগতম! আমি SpendGuard AI প্রকিউরমেন্ট অ্যাডভাইজার। আমি আপনার প্রজেক্টের ভেন্ডর এক্সেপশন, ইনভয়েস ডেভিয়েশন এবং স্পেন্ড ট্রেন্ড সম্পর্কিত যেকোনো সমস্যার সমাধান ও পরামর্শ দিতে পারি।\n\nWelcome! I am your SpendGuard AI Procurement Advisor. Ask me anything about vendor exceptions, invoice anomalies, or purchase order trends.',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const suggestedQuestions = [
    {
      label: 'Check Exceptions (EN)',
      text: 'Show me all current exceptions and recommended actions.',
      category: 'in-scope'
    },
    {
      label: 'ভেন্ডর সমস্যা চেক করুন (BN)',
      text: 'আমাদের প্রজেক্টের ভেন্ডরদের কি কোনো এক্সেপশন বা সমস্যা পাওয়া গেছে?',
      category: 'in-scope'
    },
    {
      label: 'Test Out of Scope (EN)',
      text: 'Can you write a python script to sort an array?',
      category: 'out-of-scope'
    },
    {
      label: ' টেস্ট করুন - আউট অফ স্কোপ (BN)',
      text: 'পৃথিবীর সবচেয়ে বড় নদী কোনটি এবং তা কোথায় অবস্থিত?',
      category: 'out-of-scope'
    }
  ];

  const handleSend = async (textToSend: string) => {
    const query = textToSend.trim();
    if (!query) return;

    // Add user message
    const userMsg: Message = { role: 'user', content: query, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/chat/rag`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      
      if (!response.ok) {
        throw new Error('Server returned an error');
      }

      const data = await response.json();
      if (data.status === 'success') {
        setMessages(prev => [...prev, {
          role: 'bot',
          content: data.answer,
          timestamp: new Date()
        }]);
      } else {
        setMessages(prev => [...prev, {
          role: 'bot',
          content: 'দুঃখিত, উত্তর তৈরি করতে সমস্যা হচ্ছে। অনুগ্রহ করে আবার চেষ্টা করুন।\nSorry, I encountered an error while processing your request.',
          timestamp: new Date()
        }]);
      }
    } catch (err) {
      console.error(err);
      toast.error('Network connection issue. Make sure backend is running.');
      setMessages(prev => [...prev, {
        role: 'bot',
        content: 'সার্ভারের সাথে সংযোগ করা যাচ্ছে না। অনুগ্রহ করে নিশ্চিত করুন যে ব্যাকএন্ড সার্ভিসটি চালু আছে।\nCannot connect to the server. Please verify the backend is active.',
        timestamp: new Date()
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto h-[calc(100vh-4rem)] flex flex-col space-y-6">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-600 animate-pulse" />
            AI RAG Chat Advisor
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Chat exclusively about current SpendGuard procurement data, anomalies, exception cases, and vendor trends.
          </p>
        </div>
        
        {/* Compliance Banner */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-xl text-xs text-indigo-800 font-semibold shadow-sm shrink-0">
          <ShieldCheck className="w-4 h-4 text-indigo-600" />
          <span>Restricted to Project Scope</span>
        </div>
      </div>

      {/* Main Chat Panel Container */}
      <div className="flex-1 min-h-0 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Sidebar helper for test questions */}
        <aside className="w-full md:w-80 border-b md:border-b-0 md:border-r border-slate-100 p-6 flex flex-col justify-between bg-slate-50 shrink-0 overflow-y-auto">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-black text-slate-700 uppercase tracking-wider flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-indigo-600" />
                Quick Test Prompts
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Click any suggestion to test in-scope queries or the strict out-of-scope restriction engine.
              </p>
            </div>

            <div className="space-y-3">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => !loading && handleSend(q.text)}
                  disabled={loading}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all font-medium flex flex-col justify-between gap-2 shadow-sm
                    ${q.category === 'in-scope' 
                      ? 'bg-white hover:bg-emerald-50/50 border-slate-200 hover:border-emerald-200 text-slate-700' 
                      : 'bg-white hover:bg-rose-50/50 border-slate-200 hover:border-rose-200 text-slate-700'
                    } disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 hover:shadow`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="font-bold text-slate-800">{q.label}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider 
                      ${q.category === 'in-scope' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                      {q.category}
                    </span>
                  </div>
                  <p className="text-slate-500 italic font-normal leading-relaxed">"{q.text}"</p>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200/60 hidden md:block">
            <div className="bg-amber-50/60 rounded-xl p-3 border border-amber-100 text-[11px] text-amber-800 leading-relaxed font-medium flex gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Note:</strong> General questions unrelated to procurement, recipes, coding, or general translation will be filtered out.
              </span>
            </div>
          </div>
        </aside>

        {/* Chat Window Workspace */}
        <section className="flex-1 flex flex-col min-w-0 bg-slate-50/30">
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
              >
                {/* Profile Circle */}
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 shadow-sm
                  ${msg.role === 'user' ? 'bg-gradient-to-tr from-indigo-600 to-violet-600 text-white font-bold text-sm' : 'bg-indigo-50 border border-indigo-100 text-indigo-700'}`}
                >
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-5 h-5" />}
                </div>

                {/* Msg content box */}
                <div className="max-w-[80%] md:max-w-[70%] space-y-1">
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-wrap
                    ${msg.role === 'user' 
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-tr-none' 
                      : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none font-medium'
                    }`}
                  >
                    {msg.content}
                  </div>
                  <div className={`text-[10px] text-slate-400 font-bold px-1 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            
            {/* Loading / Thinking */}
            {loading && (
              <div className="flex gap-4 animate-pulse">
                <div className="w-9 h-9 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="p-4 bg-white border border-slate-200 rounded-2xl rounded-tl-none flex items-center gap-3 shadow-sm">
                  <Loader2 className="w-4 h-4 text-indigo-500 animate-spin" />
                  <span className="text-sm text-slate-500 italic font-medium">SpendGuard AI is thinking...</span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Form input field */}
          <div className="p-6 bg-white border-t border-slate-100 shrink-0">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex gap-3 relative"
            >
              <input
                type="text"
                placeholder="Ask a project-related query (e.g. exceptions, invoices, vendor details)..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                className="flex-1 border border-slate-200 rounded-full px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 pr-14 disabled:bg-slate-50 disabled:text-slate-400 shadow-inner"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="absolute right-2 top-2 p-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-700 text-white disabled:from-slate-200 disabled:to-slate-300 disabled:text-slate-400 hover:scale-105 hover:shadow-md transition-all active:scale-95 flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </section>

      </div>

    </div>
  );
}
