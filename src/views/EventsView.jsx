import React from 'react';
import { motion } from 'framer-motion';

export default function EventsView({ eventData, searchQuery, setSearchQuery, selectedVibeFilter, setSelectedVibeFilter, filteredEvents, handleRegisterEvent, setSelectedRentalCategory, navigate }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
      <div className="view-header-row">
        <div className="view-header">
          <h1>Upcoming Campus Events</h1>
          <p>Find what's happening on campus and plan your rentals.</p>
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
    </motion.div>
  );
}
