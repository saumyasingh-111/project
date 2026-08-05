import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getBotReply } from '../data/mockData';

export default function ChatBot() {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { from: 'bot', text: "Hi! I'm AuraBot 🤖 Ask me how to rent, bid on sneakers, use polls, or anything about this app!" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatOpen) chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, chatOpen]);

  const sendChatMessage = () => {
    const msg = chatInput.trim();
    if (!msg) return;
    const userMsg = { from: 'user', text: msg };
    const botReply = { from: 'bot', text: getBotReply(msg) };
    setChatMessages(prev => [...prev, userMsg, botReply]);
    setChatInput('');
  };

  return (
    <div className="chatbot-fab-wrap">
      <AnimatePresence>
        {chatOpen && (
          <motion.div className="chatbot-window" initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} transition={{ duration: 0.2 }}>
            <div className="chatbot-header">
              <div>
                <p className="chatbot-title">AuraBot</p>
                <p className="chatbot-subtitle">Ask me anything about CampusAura</p>
              </div>
              <button className="chatbot-close" onClick={() => setChatOpen(false)}>✕</button>
            </div>
            <div className="chatbot-messages">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`chat-bubble ${msg.from === 'user' ? 'bubble-user' : 'bubble-bot'}`}>
                  {msg.text.split('**').map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
            <div className="chatbot-input-row">
              <input className="chatbot-input" placeholder="Type a message..." value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendChatMessage()} />
              <button className="chatbot-send" onClick={sendChatMessage}>➤</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button className="chatbot-fab" onClick={() => setChatOpen(v => !v)} title="AuraBot">
        {chatOpen ? '✕' : '💬'}
      </button>
    </div>
  );
}
