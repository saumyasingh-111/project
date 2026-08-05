import React from 'react';

export default function HostEventView() {
  return (
    <div className="view-content">
      <h1>Host an Event</h1>
      <form className="lender-form" onSubmit={e => e.preventDefault()}>
        <label>Event Name</label>
        <input type="text" placeholder="e.g. Campus Hackathon 2026" />
        <label>Description</label>
        <textarea placeholder="What's the event about?" rows="3" />
        <label>Upload Event Poster</label>
        <input type="file" accept="image/*" />
        <label>Date & Time</label>
        <input type="datetime-local" />
        <label>Location</label>
        <input type="text" placeholder="e.g. Main Auditorium" />
        <label>Ticket Price (₹)</label>
        <input type="number" placeholder="0 if free" />
        <label>Capacity</label>
        <input type="number" placeholder="Max attendees" />
        <button type="submit" className="confirm-btn">Publish Event</button>
      </form>
    </div>
  );
}
