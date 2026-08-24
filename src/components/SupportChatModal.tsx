import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, 
  X, 
  Send, 
  Sparkles, 
  Bot, 
  Headphones, 
  Truck, 
  Droplets, 
  Tag, 
  Building2 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SupportChatModal: React.FC = () => {
  const {
    isChatOpen,
    setIsChatOpen,
    chatMessages,
    sendChatMessage,
    isAgentTyping
  } = useApp();

  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isChatOpen) {
      scrollToBottom();
    }
  }, [chatMessages, isAgentTyping, isChatOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    sendChatMessage(inputMessage);
    setInputMessage('');
  };

  const handleQuickAction = (actionText: string) => {
    sendChatMessage(actionText);
  };

  return (
    <>
      {/* Floating Chat Launcher Button */}
      <button
        id="open-support-chat-btn"
        onClick={() => setIsChatOpen(!isChatOpen)}
        aria-label="Open Live Jewellery Support Chat"
        className="fixed bottom-5 right-5 z-40 p-3.5 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white rounded-full shadow-2xl flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 border-2 border-amber-400/40"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="text-xs font-bold hidden sm:inline">Ask Priya (Mohanpur Support)</span>
        <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
      </button>

      {/* Support Chat Drawer / Popup */}
      {isChatOpen && (
        <div 
          id="support-chat-window"
          className="fixed bottom-20 right-4 sm:right-6 z-50 w-[92vw] sm:w-96 bg-white rounded-2xl shadow-2xl border border-stone-200 flex flex-col h-[520px] overflow-hidden"
        >
          {/* Header */}
          <div className="p-4 bg-stone-900 text-stone-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt="Priya - Customer Support Specialist"
                  className="w-9 h-9 rounded-full object-cover border border-amber-400"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border border-stone-900 rounded-full" />
              </div>
              <div>
                <h3 className="font-serif text-xs font-bold text-amber-200 flex items-center gap-1">
                  <span>Priya • SNIRA Support</span>
                  <Sparkles className="w-3 h-3 text-amber-400" />
                </h3>
                <p className="text-[10px] text-stone-400">Mohanpur Studio • Typically replies instantly</p>
              </div>
            </div>
            <button
              id="close-support-chat-btn"
              onClick={() => setIsChatOpen(false)}
              className="p-1 rounded-full text-stone-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-stone-50/60 text-xs">
            {chatMessages.map(msg => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[82%] p-3 rounded-2xl shadow-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-amber-700 text-white rounded-br-none'
                      : 'bg-white text-stone-800 border border-stone-200 rounded-bl-none'
                  }`}
                >
                  <p className="text-xs">{msg.text}</p>
                </div>
                <span className="text-[10px] text-stone-400 mt-1 px-1">{msg.timestamp}</span>

                {/* Suggested actions if present */}
                {msg.suggestedAction && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {msg.suggestedAction.map((act, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleQuickAction(act.label)}
                        className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-200 rounded-full text-[11px] font-medium transition-colors"
                      >
                        {act.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isAgentTyping && (
              <div className="flex items-center gap-2 p-2.5 bg-white border border-stone-200 rounded-2xl w-24 text-stone-400">
                <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick FAQ Strip */}
          <div className="p-2 bg-white border-t border-stone-100 flex gap-1.5 overflow-x-auto text-[10px] scrollbar-none">
            <button
              onClick={() => handleQuickAction('How fast is dispatch from Mohanpur?')}
              className="whitespace-nowrap px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 hover:bg-stone-200 flex items-center gap-1"
            >
              <Truck className="w-3 h-3 text-amber-700" /> Dispatch time?
            </button>
            <button
              onClick={() => handleQuickAction('How to care for oxidized silver jhumkis?')}
              className="whitespace-nowrap px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 hover:bg-stone-200 flex items-center gap-1"
            >
              <Droplets className="w-3 h-3 text-amber-700" /> Care guide
            </button>
            <button
              onClick={() => handleQuickAction('Are there any active coupon codes?')}
              className="whitespace-nowrap px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 hover:bg-stone-200 flex items-center gap-1"
            >
              <Tag className="w-3 h-3 text-amber-700" /> Coupons
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-2.5 bg-white border-t border-stone-200 flex gap-2">
            <input
              id="support-chat-input"
              type="text"
              value={inputMessage}
              onChange={e => setInputMessage(e.target.value)}
              placeholder="Ask about SKU, sizing, care, bulk orders..."
              className="flex-1 text-xs px-3 py-2 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-600 bg-stone-50"
            />
            <button
              id="send-chat-msg-btn"
              type="submit"
              className="p-2 bg-amber-700 hover:bg-amber-800 text-white rounded-xl transition-colors shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
