import React from 'react';

export default function SneakerBidsView({ sneakers, bidAmounts, setBidAmounts, placeBid }) {
  return (
    <div className="view-content animate-fade-in">
      <div className="view-header" style={{ marginBottom: '28px' }}>
        <h1>Sneaker Bidding</h1>
        <p>Bid on rare and limited sneakers listed by campus students.</p>
      </div>
      <div className="sneaker-grid">
        {sneakers.map(sn => (
          <div key={sn.id} className="sneaker-card">
            <div className="sneaker-thumb">
              <span style={{ fontSize: '64px' }}>👟</span>
              <span className="sneaker-condition-badge">{sn.condition}</span>
            </div>
            <div className="sneaker-body">
              <p className="sneaker-brand">{sn.brand}</p>
              <h3 className="sneaker-model">{sn.model}</h3>
              <p className="sneaker-meta">Size: {sn.size}</p>
              <p className="sneaker-desc">{sn.description}</p>
              <div className="sneaker-bid-row">
                <div>
                  <p className="bid-label">Current Bid</p>
                  <p className="bid-amount">₹{sn.currentBid.toLocaleString()}</p>
                  {sn.topBidder && <p className="bid-leader">🏆 {sn.topBidder}</p>}
                </div>
                <div className="bid-input-group">
                  <input
                    type="number"
                    className="bid-input-field"
                    placeholder={`> ₹${sn.currentBid}`}
                    value={bidAmounts[sn.id] || ''}
                    onChange={e => setBidAmounts(prev => ({ ...prev, [sn.id]: e.target.value }))}
                    onKeyDown={e => e.key === 'Enter' && placeBid(sn.id)}
                  />
                  <button className="confirm-btn" style={{ padding: '8px 16px', fontSize: '13px' }} onClick={() => placeBid(sn.id)}>
                    Place Bid
                  </button>
                </div>
              </div>
              {sn.bids.length > 0 && (
                <details className="bid-history">
                  <summary>Bid History ({sn.bids.length})</summary>
                  {sn.bids.slice(0, 4).map((b, i) => (
                    <div key={i} className="bid-history-row">
                      <span>{b.bidder}</span>
                      <span>₹{b.amount.toLocaleString()} · {b.time}</span>
                    </div>
                  ))}
                </details>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
