import React from 'react';

export default function LenderPortalView({ items, toggleStatus, allRequests, acceptRequest, declineRequest }) {
  return (
    <div className="view-content">
      <div className="view-header" style={{ marginBottom: '28px' }}>
        <h1>Lender Portal</h1>
        <p>Manage your listings and review incoming rental requests.</p>
      </div>

      <h2 className="section-title">My Listings</h2>
      {items.map(item => (
        <div key={item.id} className="list-item">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '24px' }}>{item.emoji}</span>
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>{item.title}</p>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>{item.block} · ₹{item.price}/day</p>
              {item.status === 'rented' && item.rentedUntil && (
                <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#f59e0b' }}>Returns: {item.rentedUntil}</p>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className={`status-pill ${item.status === 'rented' ? 'status-rented' : 'status-available'}`}>
              {item.status === 'rented' ? '🔴 Rented Out' : '🟢 Available'}
            </span>
            <button onClick={() => toggleStatus(item.id, item.status === 'available' ? 3 : null)} className="toggle-btn">
              {item.status === 'available' ? 'Mark Rented' : 'Mark Available'}
            </button>
          </div>
        </div>
      ))}

      <h2 className="section-title" style={{ marginTop: '36px' }}>Incoming Requests</h2>
      {allRequests.length === 0 && <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No rental requests yet.</p>}
      {allRequests.map(req => (
        <div key={req.reqId} className="list-item">
          <div>
            <p style={{ margin: 0, fontWeight: 600 }}>{req.title}</p>
            <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>Requested by: {req.requesterName} · {req.rentalDays} day(s)</p>
            {req.startDate && <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--text-muted)' }}>📅 {req.startDate} → {req.endDate}</p>}
          </div>
          {req.status === 'pending' ? (
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="confirm-btn" style={{ padding: '6px 16px', fontSize: '13px' }} onClick={() => acceptRequest(req.reqId)}>Accept</button>
              <button className="cancel-btn" style={{ padding: '6px 16px', fontSize: '13px', border: '1px solid #e2e8f0' }} onClick={() => declineRequest(req.reqId)}>Decline</button>
            </div>
          ) : (
            <span className={`status-pill status-${req.status}`}>
              {req.status === 'accepted' ? '✅ Accepted' : '❌ Declined'}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
