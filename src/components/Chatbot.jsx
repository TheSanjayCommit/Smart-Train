import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, User, Bot } from 'lucide-react';
import { trains } from '../data/trainData';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hello! I am your Smart Train Assistant. How can I help you today?' },
    { id: 2, type: 'bot', text: 'You can ask about delays, platform numbers, or train schedules.' }
  ]);
  
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const processInput = (text) => {
    const lower = text.toLowerCase();
    let response = "I'm sorry, I don't understand. Could you try asking about 'delay', 'platform', or 'arrival time'?";

    if (lower.includes('delay')) {
      const train = trains[0]; // For demo, use first train
      response = `Currently, the ${train.name} (#${train.number}) is delayed by ${train.delay} minutes.`;
    } else if (lower.includes('platform')) {
      const train = trains[0];
      response = `The ${train.name} is scheduled to arrive on Platform ${train.platform}.`;
    } else if (lower.includes('arrival') || lower.includes('time')) {
      const train = trains[0];
      response = `${train.name} is expected to arrive at ${train.destination} by ${train.arrivalTime}.`;
    } else if (lower.includes('food') || lower.includes('pantry')) {
      response = "Yes, major trains like Rajdhani and Tejas have catering services onboard.";
    } else if (lower.includes('help')) {
      response = "I can help you track trains, check platform numbers, and get estimated arrival times.";
    }

    return response;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate thinking
    setTimeout(() => {
      const botResponse = { id: Date.now() + 1, type: 'bot', text: processInput(input) };
      setMessages(prev => [...prev, botResponse]);
    }, 600);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 gradient-bg text-white rounded-full shadow-2xl hover:scale-110 active:scale-90 transition-all z-50"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-24 right-6 w-[350px] max-h-[500px] flex flex-col glass-card rounded-2xl overflow-hidden z-50 shadow-2xl border border-gray-200 dark:border-gray-800"
          >
            <div className="p-4 gradient-bg text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-white/20 rounded-lg">
                  <Bot className="h-5 w-5" />
                </div>
                <h3 className="font-bold">Train Pilot</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-lg">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50 dark:bg-gray-900/50 scroll-smooth"
              style={{ minHeight: '300px' }}
            >
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-2 max-w-[80%] ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`mt-auto p-1.5 rounded-lg ${msg.type === 'user' ? 'bg-primary-100 text-primary-700' : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                      {msg.type === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm ${
                      msg.type === 'user' 
                        ? 'bg-primary-600 text-white rounded-tr-none shadow-sm' 
                        : 'bg-white dark:bg-gray-800 rounded-tl-none border border-gray-100 dark:border-gray-700 shadow-sm'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
              <div className="relative">
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask something..."
                  className="w-full pl-4 pr-12 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none border-none text-sm transition-all"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-primary-600 hover:scale-110 active:scale-95 transition-all"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
