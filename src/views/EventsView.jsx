import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../supabaseClient';

export default function EventsView({ searchQuery, setSearchQuery, selectedVibeFilter, setSelectedVibeFilter, filteredEvents, handleRegisterEvent, setSelectedRentalCategory, navigate, onEventCreated }) {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', datetime: '', location: '', ticket_price: '', capacity: '', vibe: '', category: 'Social' });

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from('events').insert([{
      title: form.title,
      description: form.description,
      datetime: form.datetime || null,
      location: form.location,
      ticket_price: Number(form.ticket_price) || 0,
      capacity: Number(form.capacity) || 0,
      vibe: form.vibe || 'Smart Casual',
      category: form.category,
    }]);
    setLoading(false);
    if (error) {
      alert('Failed to create event. Check Supabase connection.');
    } else {
      setShowModal(false);
      setForm({ title: '', description: '', datetime: '', location: '', ticket_price: '', capacity: '', vibe: '', category: 'Social' });
      if (onEventCreated) onEventCreated();
    }
  };

  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
      <div className="view-header-row">
        <div className="view-header-inner">
          <div className="view-header">
            <h1>Upcoming Campus Events</h1>
            <p>Find what's happening on campus and plan your rentals.</p>
          </div>
          <button className="fab-add-btn" onClick={() => setShowModal(true)} title="Host an event">+</button>
        </div>
        <div className="filter-controls-bar">
          <input type="text" placeholder="🔎 Search event or vibe..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="search-input" />
          <select value={selectedVibeFilter} onChange={e => setSelectedVibeFilter(e.target.value)} className="filter-dropdown">
            <option value="All">All Categories</option>
            <option value="Social">Social</option>
            <option value="Academic">Academic</option>
            <option value="Gaming">Gaming</option>
          </select>
        </div>
      </div>

      <div className="events-grid">
        {filteredEvents.map(event => (
          <div key={event.id} className="event-dashboard-card">
            <div className="card-top">
              <span className="vibe-pill">{event.vibe}</span>
              <span className="category-tag">{event.category}</span>
            </div>
            <h3>{event.title}</h3>
            <div className="card-info">
              <p><span>📍 Location:</span> {event.location}</p>
              <p><span>⏰ Schedule:</span> {event.time}</p>
            </div>
            <div className="event-action-footer">
              <div className="slot-indicator">
                <span className="slot-dot"></span>
                {event.availableSlots > 0 ? `${event.availableSlots} seats left` : 'House Full!'}
              </div>
              <div className="footer-button-group">
                <button className="view-fits-btn" onClick={() => {
                  if (event.category === "Academic") setSelectedRentalCategory("Notes");
                  else if (event.category === "Gaming") setSelectedRentalCategory("Gaming");
                  else setSelectedRentalCategory("Wardrobe");
                  navigate('rentals');
                }}>Essentials</button>
                <button className="register-event-btn" disabled={event.availableSlots === 0} onClick={() => handleRegisterEvent(event.id)}>Book Tickets</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Inline Host Event Modal */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-surface inline-form-modal">
            <div className="modal-title-row">
              <h2>Host an Event</h2>
              <button className="modal-close-x" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form className="lender-form" onSubmit={handleSubmit}>
              <label>Event Name *</label>
              <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="e.g. Campus Hackathon 2026" required />
              <label>Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="What's the event about?" rows="3" />
              <div className="form-row-two">
                <div>
                  <label>Date & Time</label>
                  <input type="datetime-local" name="datetime" value={form.datetime} onChange={handleChange} />
                </div>
                <div>
                  <label>Category</label>
                  <select name="category" value={form.category} onChange={handleChange}>
                    <option>Social</option><option>Academic</option><option>Gaming</option><option>Sports</option>
                  </select>
                </div>
              </div>
              <label>Location *</label>
              <input type="text" name="location" value={form.location} onChange={handleChange} placeholder="e.g. Main Auditorium" required />
              <label>Vibe / Dress Code</label>
              <input type="text" name="vibe" value={form.vibe} onChange={handleChange} placeholder="e.g. Chic Indo-Western" />
              <div className="form-row-two">
                <div>
                  <label>Ticket Price (₹)</label>
                  <input type="number" name="ticket_price" value={form.ticket_price} onChange={handleChange} placeholder="0 if free" />
                </div>
                <div>
                  <label>Capacity</label>
                  <input type="number" name="capacity" value={form.capacity} onChange={handleChange} placeholder="Max attendees" />
                </div>
              </div>
              <div className="modal-actions" style={{ marginTop: '8px' }}>
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="confirm-btn" disabled={loading}>{loading ? 'Publishing...' : 'Publish Event'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
}
