import React from 'react';
import StarRating from '../components/StarRating';

const CATEGORIES = [
  { id: 'All', label: '🚀 All Items' },
  { id: 'Wardrobe', label: '🧥 Outfits' },
  { id: 'Notes', label: '📚 Exam Notes' },
  { id: 'Tools', label: '📐 Lab Tools' },
  { id: 'Utensils', label: '🍳 Utensils' },
  { id: 'Gaming', label: '🎮 Gaming' },
  { id: 'Speakers', label: '🔊 Audio' },
  { id: 'Vehicles', label: '🛵 Vehicles' },
];

export default function RentalsView({ filteredRentals, selectedRentalCategory, setSelectedRentalCategory, reviews, avgStars, setSelectedAsset, navigate }) {
  return (
    <div className="view-content animate-fade-in">
      <div className="view-header-row unified-marketplace-header">
        <div className="view-header">
          <h1>Campus Rental Marketplace</h1>
          <p>Peer-to-peer asset sharing network across all campus hostel blocks.</p>
        </div>
        <div className="category-pill-container scrollable-pills">
          {CATEGORIES.map(cat => (
            <button key={cat.id} className={`category-toggle-pill ${selectedRentalCategory === cat.id ? 'active' : ''}`} onClick={() => setSelectedRentalCategory(cat.id)}>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rentals-dashboard-grid">
        {filteredRentals.map(item => {
          const avg = avgStars(item.id);
          const revCount = (reviews[item.id] || []).length;
          const isRented = item.status === 'rented';
          return (
            <div key={item.id} className={`rental-dashboard-card ${isRented ? 'card-rented' : ''}`}
              onClick={() => !isRented && (setSelectedAsset(item), navigate('item-detail'))}>
              <div className="item-thumbnail">
                <span className="thumbnail-emoji">{item.emoji}</span>
                <span className="item-tag-pill type-badge">{item.category}</span>
                {isRented && (
                  <div className="rented-overlay">
                    <span className="rented-overlay-text">Currently Rented</span>
                    {item.rentedUntil && <span className="rented-until">Returns: {item.rentedUntil}</span>}
                  </div>
                )}
              </div>
              <div className="item-body">
                <h3>{item.title}</h3>
                <p className="item-spec-feature">{item.subtext}</p>
                <p className="item-subtext">🏬 Hub: <strong>{item.block}</strong></p>
                {revCount > 0 && (
                  <div className="card-mini-rating">
                    <StarRating value={Math.round(avg)} readOnly />
                    <span className="mini-rating-text">{avg} ({revCount})</span>
                  </div>
                )}
                <div className="item-footer">
                  <div>
                    <span className="rate-display">₹{item.price}<span>/day</span></span>
                    <p className="security-tag">🔒 ₹{item.security} deposit</p>
                  </div>
                  {isRented ? (
                    <span className="unavailable-pill">Unavailable</span>
                  ) : (
                    <button className="request-fit-btn" onClick={e => { e.stopPropagation(); setSelectedAsset(item); navigate('item-detail'); }}>
                      View Details
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
