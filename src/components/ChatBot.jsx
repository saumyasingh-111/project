import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getBotReply } from '../data/mockData';
import { supabase } from '../supabaseClient';

export default function ChatBot() {
  // ── Chat state ───────────────────────────────────────────────────────────────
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
    setChatMessages(prev => [...prev, { from: 'user', text: msg }, { from: 'bot', text: getBotReply(msg) }]);
    setChatInput('');
  };

  // ── List Item modal state ────────────────────────────────────────────────────
  const [listOpen, setListOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', category: 'Electronics', condition: 'Brand New',
    location: '', contact_number: '', security_deposit: '', daily_price: ''
  });

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleListSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from('assets').insert([{
      title: form.title,
      description: form.description,
      category: form.category,
      condition: form.condition,
      location: form.location,
      contact_number: form.contact_number,
      security_deposit: Number(form.security_deposit) || 0,
      daily_price: Number(form.daily_price) || 0,
    }]);
    setLoading(false);
    if (error) {
      alert('Failed to list item. Check your Supabase connection.');
    } else {
      setListOpen(false);
      setForm({ title: '', description: '', category: 'Electronics', condition: 'Brand New', location: '', contact_number: '', security_deposit: '', daily_price: '' });
    }
  };

  return (
    <>
      {/* ── Floating button cluster (bottom-right) ── */}
      <div className="chatbot-fab-wrap">
        <AnimatePresence>
          {chatOpen && (
            <motion.div className="chatbot-window"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.2 }}>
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

        {/* FAB row: List Item + Chat */}
        <div className="fab-row">
          <button
            className="fab-list-btn"
            onClick={() => setListOpen(true)}
            title="List a new item"
          >
            ➕
          </button>
          <button className="chatbot-fab" onClick={() => setChatOpen(v => !v)} title="AuraBot">
            {chatOpen ? '✕' : '💬'}
          </button>
        </div>
      </div>

      {/* ── List Item Modal ── */}
      {listOpen && (
        <div className="modal-backdrop">
          <div className="modal-surface inline-form-modal">
            <div className="modal-title-row">
              <h2>List Your Asset</h2>
              <button className="modal-close-x" onClick={() => setListOpen(false)}>✕</button>
            </div>
            <form className="lender-form" onSubmit={handleListSubmit}>
              <label>Asset Title *</label>
              <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="e.g. DSLR Camera" required />
              <label>Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Features, condition notes..." rows="3" required />
              <div className="form-row-two">
                <div>
                  <label>Category</label>
                  <select name="category" value={form.category} onChange={handleChange}>
                    <option>Electronics</option><option>Wardrobe</option><option>Notes</option>
                    <option>Tools</option><option>Utensils</option><option>Gaming</option>
                    <option>Speakers</option><option>Vehicles</option>
                  </select>
                </div>
                <div>
                  <label>Condition</label>
                  <select name="condition" value={form.condition} onChange={handleChange}>
                    <option>Brand New</option><option>Good</option><option>Fairly Used</option>
                  </select>
                </div>
              </div>
              <label>Location (Hostel/Block) *</label>
              <input type="text" name="location" value={form.location} onChange={handleChange} placeholder="e.g. Block C, Room 204" required />
              <label>Contact Number *</label>
              <input type="tel" name="contact_number" value={form.contact_number} onChange={handleChange} placeholder="+91 XXXXXXXXXX" required />
              <div className="form-row-two">
                <div>
                  <label>Daily Price (₹)</label>
                  <input type="number" name="daily_price" value={form.daily_price} onChange={handleChange} placeholder="100" />
                </div>
                <div>
                  <label>Security Deposit (₹)</label>
                  <input type="number" name="security_deposit" value={form.security_deposit} onChange={handleChange} placeholder="500" />
                </div>
              </div>
              <div className="modal-actions" style={{ marginTop: '8px' }}>
                <button type="button" className="cancel-btn" onClick={() => setListOpen(false)}>Cancel</button>
                <button type="submit" className="confirm-btn" disabled={loading}>{loading ? 'Listing...' : 'Add to Marketplace'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
