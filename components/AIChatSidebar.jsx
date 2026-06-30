"use client"
import React, { useState } from 'react'
import { Bot, X, Send } from 'lucide-react'

const AI_TIPS = [
  "Track every expense, no matter how small. Small leaks sink big ships.",
  "Follow the 50/30/20 rule: 50% needs, 30% wants, 20% savings.",
  "Build an emergency fund of 3-6 months of living expenses.",
  "Automate your savings. Pay yourself first by setting up automatic transfers.",
  "Review subscriptions quarterly to cancel unused services."
];

export function AIChatSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{
    type: 'ai',
    text: "Hi! I'm your AI Financial Advisor. How can I help you today?"
  }]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { type: 'user', text: input }]);
    setInput("");
    
    // Mock response for now, in a real app this calls an API route with OpenAI
    setTimeout(() => {
      const tip = AI_TIPS[Math.floor(Math.random() * AI_TIPS.length)];
      setMessages(prev => [...prev, { type: 'ai', text: tip }]);
    }, 1000);
  }

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:shadow-xl transition-all z-50 flex items-center justify-center"
      >
        <Bot size={24} />
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-background border shadow-2xl rounded-xl flex flex-col z-50 overflow-hidden">
          <div className="bg-primary text-primary-foreground p-3 flex justify-between items-center">
            <div className="flex items-center gap-2 font-semibold">
              <Bot size={18} /> AI Advisor
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:text-primary-foreground/80">
              <X size={18} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-2 rounded-lg max-w-[85%] text-sm ${
                  m.type === 'user' ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-muted rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t bg-muted/30 flex gap-2">
            <input 
              className="flex-1 bg-background border rounded-md px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary"
              placeholder="Ask for advice..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} className="bg-primary text-primary-foreground p-2 rounded-md hover:opacity-90">
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
