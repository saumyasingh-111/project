import React from 'react';
import { motion } from 'framer-motion';
import StarRating from '../components/StarRating';
import { mockLenders } from '../data/mockData';

export default function ItemDetailView({ selectedAsset, reviews, avgStars, reviewForm, setReviewForm, submitReview, navigate, setActiveModalItem, setRentStartDate, setRentEndDate, today }) {
  const lender = mockLenders.find(l => l.id === selectedAsset.lenderId);
  const itemReviews = reviews[selectedAsset.id] || [];
  const avg = avgStars(selectedAsset.id);

  return (
    <motion.div className="view-content animate-fade-in" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <button className="back-btn" onClick={() => navigate('rentals')}>← Back to Marketplace</button>
      <div className="detail-page-grid">
        <div className="detail-visual-col">
          <div className="detail-emoji-box">
            <span>{selectedAsset.emoji}</span>
            <span className="detail-category-badge">{selectedAsset.category}</span>
          </div>
        </div>
        <div className="detail-info-col">
          <h1 className="detail-title">{selectedAsset.title}</h1>
          <p className="detail-subtext-pill">{selectedAsset.subtext}</p>
          <div className="detail-rating-row">
            <StarRating value={Math.round(avg)} readOnly />
            <span className="detail-rating-text">{avg > 0 ? `${avg} out of 5` : 'No reviews yet'} {itemReviews.length > 0 && `· ${itemReviews.length} review${itemReviews.length > 1 ? 's' : ''}`}</span>
          </div>
          <p className="detail-description">{selectedAsset.description}</p>
          <div className="detail-pricing-card">
            <div className="pricing-row">
              <span className="pricing-label">Daily Rental</span>
              <span className="pricing-value">₹{selectedAsset.price}<span className="pricing-unit">/day</span></span>
            </div>
            <div className="pricing-row security">
              <span className="pricing-label">🔒 Refundable Security Deposit</span>
              <span className="pricing-value security-amount">₹{selectedAsset.security}</span>
            </div>
            <p className="security-note">The deposit is fully refundable upon return in original condition.</p>
          </div>
          <button className="confirm-btn detail-rent-btn" onClick={() => { setActiveModalItem(selectedAsset); setRentStartDate(today); setRentEndDate(today); }}>
            Request Rent
          </button>
        </div>
      </div>

      {lender && (
        <div className="lender-profile-section">
          <h2 className="section-title">About the Lender</h2>
          <div className="lender-card">
            <div className="lender-avatar-big">{lender.avatar}</div>
            <div className="lender-info">
              <h3 className="lender-name">{lender.name}</h3>
              <p className="lender-meta">📍 {lender.hostel}, {lender.room}</p>
              <p className="lender-meta">📞 {lender.phone}</p>
              <p className="lender-meta">🗓️ Member since {lender.memberSince}</p>
            </div>
            <div className="lender-stats">
              <div className="stat-box"><span className="stat-value">✨ {lender.aura}</span><span className="stat-label">Aura Points</span></div>
              <div className="stat-box"><span className="stat-value">{lender.totalRentals}</span><span className="stat-label">Total Rentals</span></div>
            </div>
          </div>
        </div>
      )}

      <div className="reviews-section">
        <h2 className="section-title">Reviews <span className="review-count-badge">{itemReviews.length}</span></h2>
        {itemReviews.length === 0 && <p className="no-reviews-msg">No reviews yet. Be the first to review after renting!</p>}
        <div className="reviews-list">
          {itemReviews.map(rev => (
            <div key={rev.id} className="review-card">
              <div className="review-header">
                <span className="reviewer-name">{rev.reviewer}</span>
                <span className="review-date">{rev.date}</span>
              </div>
              <StarRating value={rev.stars} readOnly />
              <p className="review-text">{rev.text}</p>
            </div>
          ))}
        </div>
        <div className="write-review-box">
          <h3>Write a Review</h3>
          <p className="write-review-sub">Share your experience with this item</p>
          <div className="review-stars-row">
            <span>Your Rating:</span>
            <StarRating value={reviewForm.stars} onChange={s => setReviewForm(f => ({ ...f, stars: s }))} />
          </div>
          <textarea className="review-textarea" placeholder="Describe your experience..." rows={3} value={reviewForm.text} onChange={e => setReviewForm(f => ({ ...f, text: e.target.value }))} />
          <button className="confirm-btn" style={{ marginTop: '12px', width: 'auto', padding: '10px 24px' }}
            onClick={() => submitReview(selectedAsset.id)} disabled={!reviewForm.stars || !reviewForm.text.trim()}>
            Submit Review
          </button>
        </div>
      </div>
    </motion.div>
  );
}
