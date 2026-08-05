import React from 'react';

export default function MyRequestsView({ myRequests, navigate }) {
  return (
    <div className="view-content">
      <div className="view-header" style={{ marginBottom: '28px' }}>
        <h1>My Requests</h1>
        <p>Track all your rental requests and their current status.</p>
      </div>
      {myRequests.length === 0 && (
        <div className="empty-state">
          <span>📦</span>
          <p>No active requests yet. Browse the <button className="inline-link" onClick={() => navigate('rentals')}>Rental Marketplace</button> to get started.</p>
        </div>
      )}
      {myRequests.map(req => (
        <div key={req.reqId} className="request-card">
          <div className="request-card-left">
            <span className="request-emoji">{req.emoji}</span>
            <div>
              <p className="request-title">{req.title}</p>
              <p className="request-meta">{req.block} · {req.rentalDays || 1} day(s) · ₹{req.price * (req.rentalDays || 1)}</p>
              {req.startDate && <p className="request-meta">📅 {req.startDate} → {req.endDate}</p>}
            </div>
          </div>
          <span className={`status-pill status-${req.status || 'pending'}`}>
            {req.status === 'accepted' ? '✅ Accepted' : req.status === 'declined' ? '❌ Declined' : '⏳ Pending'}
          </span>
        </div>
      ))}
    </div>
  );
}
