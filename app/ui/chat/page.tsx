'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';
import { SendHorizonal } from 'lucide-react';
import { DefaultChatTransport } from 'ai';

export default function Chat() {
  const [input, setInput] = useState('');
  const { messages, sendMessage, status, error } = useChat({
      transport: new DefaultChatTransport({
      api: '/api/chat',
    }),
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage({ text: input });
    setInput('');
  };

  return (
    <div className="max-w-7xl mx-auto flex flex-col h-screen bg-gradient-to-b from-slate-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800 p-4 shadow-sm">
        <h1 className="text-lg font-semibold text-center text-zinc-800 dark:text-zinc-200">AI Chat</h1>
      </header>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {error && (
          <div className="p-3 rounded-md bg-red-100 text-red-700 text-sm">
            <p>Error: {error.message}</p>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex w-full ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl shadow-sm text-sm ${
                message.role === 'user'
                  ? 'bg-blue-500 text-white rounded-br-none'
                  : 'bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-200 rounded-bl-none'
              }`}
            >
              {message.parts.map((part, index) => {
                switch (part.type) {
                  case 'text':
                    return <p key={index}>{part.text}</p>;
                  default:
                    return null;
                }
              })}
            </div>
          </div>
        ))}

        {(status === 'submitted' || status === 'streaming') && (
          <div className="flex justify-start">
            <div className="px-4 py-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-zinc-500 text-sm animate-pulse">
              Typing...
            </div>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="sticky bottom-0 w-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 p-3"
      >
        <div className="flex items-center gap-2 max-w-2xl mx-auto">
          <input
            className="flex-1 p-3 text-sm border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
            value={input}
            placeholder="Type your message..."
            onChange={(e) => setInput(e.currentTarget.value)}
          />
          <button
            type="submit"
            className="p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-sm transition-all flex items-center justify-center"
          >
            <SendHorizonal size={18} />
          </button>
        </div>
      </form>
    </div>
  );
}
