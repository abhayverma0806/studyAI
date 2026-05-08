import React, { useState, useRef, useEffect } from 'react';
import { Send, Trash2, Bot, User, Download } from 'lucide-react';
import { useChat } from '../hooks/useChat';

import TTSControls from '../components/TTSControls';

export default function Chat() {
  const { messages, isLoading, sendMessage, clearChat } = useChat();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  const exportChat = () => {
    if (messages.length === 0) return;
    const chatText = messages.map(m => `${m.role === 'user' ? 'You' : 'Study Assistant'}:\n${m.content}`).join('\n\n---\n\n');
    const blob = new Blob([chatText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'study-chat-export.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-2rem)] md:h-[calc(100vh-5rem)] w-full py-2 md:py-0">
      <div className="flex items-center justify-between mb-4 px-2 shrink-0">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Bot className="text-primary" /> Study Assistant
        </h1>
        {messages.length > 0 && (
          <div className="flex items-center gap-4">
            <button 
              onClick={exportChat}
              className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
            >
              <Download size={16} /> Export
            </button>
            <button 
              onClick={clearChat}
              className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
            >
              <Trash2 size={16} /> Clear Chat
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 bg-white dark:bg-gray-800 md:rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col relative animate-fade-in -mx-4 md:mx-0 rounded-none border-x-0 md:border-x">
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 dark:text-gray-500 space-y-4 animate-fade-in">
              <div className="w-20 h-20 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mb-2 shadow-inner">
                <Bot size={40} className="text-primary" />
              </div>
              <p className="text-xl md:text-2xl font-medium text-gray-600 dark:text-gray-300">How can I help you study today?</p>
              <p className="text-sm md:text-base max-w-sm px-4">Ask me to explain concepts, solve math problems, or test you on any topic!</p>
            </div>
          ) : (
            messages.map((msg, idx) => {
              const isUser = msg.role === 'user';
              return (
                <div key={idx} className={`flex items-end gap-3 ${isUser ? 'justify-end' : 'justify-start'} animate-slide-in-up`}>
                  {!isUser && (
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                      <Bot size={18} className="text-primary" />
                    </div>
                  )}
                  
                  <div className={`max-w-[85%] md:max-w-[75%] flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                    <div className={`p-4 md:p-5 rounded-3xl ${isUser ? 'bg-primary dark:bg-purple-700 text-white rounded-br-sm' : 'bg-gray-100 dark:bg-gray-800/80 border border-transparent dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-sm'} shadow-sm whitespace-pre-wrap leading-relaxed text-[15px] md:text-base`}>
                      {msg.content}
                    </div>
                    {!isUser && (
                      <div className="mt-2 ml-2">
                        <TTSControls text={msg.content} />
                      </div>
                    )}
                  </div>

                  {isUser && (
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center shrink-0">
                      <User size={18} className="text-gray-600 dark:text-gray-300" />
                    </div>
                  )}
                </div>
              );
            })
          )}
          
          {isLoading && (
            <div className="flex items-end gap-3 justify-start animate-fade-in">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full skeleton-shimmer shrink-0"></div>
              <div className="bg-gray-100 dark:bg-gray-800/80 dark:border dark:border-gray-700 p-4 md:p-5 rounded-3xl rounded-bl-sm shadow-sm flex flex-col gap-2.5 w-[60%]">
                <div className="h-3 skeleton-shimmer rounded-md w-full"></div>
                <div className="h-3 skeleton-shimmer rounded-md w-5/6"></div>
                <div className="h-3 skeleton-shimmer rounded-md w-2/3"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-3 md:p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 shrink-0">
          <form onSubmit={handleSend} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.ctrlKey && e.key === 'Enter') {
                  handleSend(e);
                }
              }}
              placeholder="Message your study assistant... (Ctrl+Enter to send)"
              className="w-full pl-6 pr-14 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-[15px] md:text-base text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-500"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 p-3 bg-primary text-white rounded-full hover:bg-primary-hover disabled:opacity-50 disabled:hover:bg-primary transition-colors flex items-center justify-center shadow-md disabled:shadow-none"
            >
              <Send size={20} className={input.trim() && !isLoading ? 'transform translate-x-0.5 -translate-y-0.5 transition-transform' : ''} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
