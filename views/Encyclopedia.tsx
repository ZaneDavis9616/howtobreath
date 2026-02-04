import React, { useState } from 'react';
import { ENCYCLOPEDIA_CONTENT } from '../constants';
import { Bot, ChevronDown, ChevronRight, Search, Sparkles } from 'lucide-react';
import { sendMessageToCoach } from '../services/geminiService';
import clsx from 'clsx';
import { useLanguage } from '../LanguageContext';

export const Encyclopedia: React.FC = () => {
  const [activeSection, setActiveSection] = useState<number>(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'model', text: string}[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { t, language } = useLanguage();

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMsg = query;
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setQuery('');
    setIsLoading(true);

    const historyForApi = chatHistory.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
    }));

    const response = await sendMessageToCoach(userMsg, historyForApi);
    
    setChatHistory(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  const content = ENCYCLOPEDIA_CONTENT[language];

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6">
      {/* Content Area */}
      <div className="flex-1 overflow-y-auto pr-2 pb-20">
        <header className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">{t('encyclopediaTitle')}</h1>
            <p className="text-slate-400">{t('encyclopediaSubtitle')}</p>
        </header>

        <div className="space-y-6">
          {content.map((section, index) => {
             const isOpen = activeSection === index;
             return (
               <div key={index} className="bg-[#0f172a] border border-slate-800 rounded-xl overflow-hidden transition-all duration-300">
                 <button 
                  onClick={() => setActiveSection(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-800/50"
                 >
                   <h3 className="text-xl font-semibold text-slate-200">{section.title}</h3>
                   {isOpen ? <ChevronDown className="text-cyan-400"/> : <ChevronRight className="text-slate-500"/>}
                 </button>
                 
                 {isOpen && (
                   <div className="p-6 pt-0 border-t border-slate-800/50 bg-slate-900/50">
                     <div className="prose prose-invert prose-slate max-w-none mt-4 whitespace-pre-line leading-relaxed text-slate-300">
                       {/* Simple parser for bolding **text** */}
                       {section.content.split('\n').map((line, i) => (
                         <p key={i} className="mb-4">
                            {line.split(/(\*\*.*?\*\*)/).map((part, j) => 
                              part.startsWith('**') && part.endsWith('**') 
                              ? <strong key={j} className="text-cyan-200">{part.slice(2, -2)}</strong> 
                              : part
                            )}
                         </p>
                       ))}
                     </div>
                   </div>
                 )}
               </div>
             );
          })}
        </div>
      </div>

      {/* AI Assistant Sidebar */}
      <div className={clsx(
          "fixed bottom-0 right-0 lg:relative w-full lg:w-96 bg-[#172033] border-l border-slate-800 flex flex-col transition-all duration-300 shadow-2xl z-30",
          chatOpen ? "h-[600px]" : "h-14 lg:h-auto lg:rounded-2xl lg:border lg:mb-6"
      )}>
        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className="flex items-center justify-between p-4 bg-cyan-900/20 border-b border-slate-700 lg:hidden cursor-pointer"
        >
           <div className="flex items-center gap-2 text-cyan-400 font-semibold">
             <Sparkles size={18} />
             <span>{t('aiCoach')}</span>
           </div>
           <ChevronDown className={clsx("transition-transform", chatOpen ? "rotate-0" : "rotate-180")} />
        </button>

        {/* Desktop Header */}
        <div className="hidden lg:flex items-center gap-2 p-4 border-b border-slate-700 bg-cyan-950/30">
            <Sparkles size={18} className="text-cyan-400" />
            <span className="font-semibold text-white">{t('aiCoach')}</span>
        </div>

        <div className={clsx("flex-1 flex flex-col overflow-hidden", !chatOpen && "hidden lg:flex")}>
           <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatHistory.length === 0 && (
                <div className="text-center text-slate-500 mt-10">
                  <Bot size={40} className="mx-auto mb-3 opacity-50" />
                  <p className="text-sm">{t('askPlaceholder')}</p>
                </div>
              )}
              {chatHistory.map((msg, i) => (
                <div key={i} className={clsx("flex flex-col max-w-[85%]", msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start")}>
                  <div className={clsx(
                    "px-4 py-2 rounded-2xl text-sm",
                    msg.role === 'user' ? "bg-cyan-600 text-white rounded-br-none" : "bg-slate-700 text-slate-200 rounded-bl-none"
                  )}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && <div className="text-xs text-slate-500 animate-pulse ml-2">Coach is thinking...</div>}
           </div>

           <form onSubmit={handleChatSubmit} className="p-3 border-t border-slate-700 bg-slate-900">
              <div className="relative">
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('askPlaceholder')}
                  className="w-full bg-slate-800 text-white text-sm rounded-full pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 border border-slate-700"
                />
                <button type="submit" disabled={isLoading} className="absolute right-2 top-1.5 p-1 bg-cyan-500 rounded-full text-slate-900 hover:bg-cyan-400 disabled:opacity-50">
                  <Search size={14} />
                </button>
              </div>
           </form>
        </div>
      </div>
    </div>
  );
};