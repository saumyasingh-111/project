import React, { useState, useRef } from 'react';
import { supabase } from '../supabaseClient';
import StarRating from '../components/StarRating';

const CATEGORIES = [
  { id: 'All',      label: '🚀 All Items' },
  { id: 'Wardrobe', label: '🧥 Outfits' },
  { id: 'Notes',    label: '📚 Exam Notes' },
  { id: 'Tools',    label: '📐 Lab Tools' },
  { id: 'Utensils', label: '🍳 Utensils' },
  { id: 'Gaming',   label: '🎮 Gaming' },
  { id: 'Speakers', label: '🔊 Audio' },
  { id: 'Vehicles', label: '🛵 Vehicles' },
];

export default function RentalsView({
  filteredRentals, selectedRentalCategory, setSelectedRentalCategory,
  reviews, avgStars, setSelectedAsset, navigate, onAssetListed, currentUserId,
}) {
  const [showModal, setShowModal]   = useState(false);
  const [loading, setLoading]       = useState(false);
  const [imageFile, setImageFile]   = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef                = useRef(null);
  const [form, setForm] = useState({
    title: '', description: '', category: 'Wardrobe', condition: 'Brand New',
    location: '', contact_number: '', security_deposit: '', daily_price: '',
  });

  const handleChange   = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleImageChange = e => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);

    // Upload image first (if provided)
    let imageUrl = '';
    if (imageFile && currentUserId) {
      const ext  = imageFile.name.split('.').pop();
      const path = `${currentUserId}/${Date.now()}.${ext}`;
      const { error: uploadErr } = await supabase.storage.from('item-images').upload(path, imageFile);
      if (!uploadErr) {
        const { data } = supabase.storage.from('item-images').getPublicUrl(path);
        imageUrl = data.publicUrl;
      }
    }

    const { error } = await supabase.from('assets').insert([{
      lender_id:        currentUserId,
      title:            form.title,
      description:      form.description,
      category:         form.category,
      condition:        form.condition,
      location:         form.location,
      contact_number:   form.contact_number,
      security_deposit: Number(form.security_deposit) || 0,
      daily_price:      Number(form.daily_price) || 0,
      image_url:        imageUrl,
    }]);

    setLoading(false);
    if (error) {
      alert('Failed to list item. Check your Supabase connection.');
    } else {
      setShowModal(false);
      setForm({ title: '', description: '', category: 'Wardrobe', condition: 'Brand New', location: '', contact_number: '', security_deposit: '', daily_price: '' });
      setImageFile(null);
      setImagePreview(null);
      if (onAssetListed) onAssetListed();
    }
  };

  return (
    <div className="view-content animate-fade-in">
      {/* Header */}
      <div className="view-header-row unified-marketplace-header">
        <div className="view-header-inner">
          <div className="view-header">
            <h1>Campus Rental Marketplace</h1>
            <p>Peer-to-peer asset sharing network across all campus hostel blocks.</p>
          </div>
          <button className="fab-add-btn" onClick={() => setShowModal(true)} title="List a new asset">+</button>
        </div>
        <div className="category-pill-container scrollable-pills">
          {CATEGORIES.map(cat => (
            <button key={cat.id}
              className={`category-toggle-pill ${selectedRentalCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedRentalCategory(cat.id)}>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="rentals-dashboard-grid">
        {filteredRentals.map(item => {
          const avg      = avgStars(item.id);
          const revCount = (reviews[item.id] || []).length;
          const isRented = item.status === 'rented';
          return (
            <div key={item.id} className={`rental-dashboard-card ${isRented ? 'card-rented' : ''}`}
              onClick={() => !isRented && (setSelectedAsset(item), navigate('item-detail'))}>
              <div className="item-thumbnail">
                {item.image_url
                  ? <img src={item.image_url} alt={item.title} className="item-thumbnail-img" />
                  : <span className="thumbnail-emoji">{item.emoji || '📦'}</span>
                }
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
                  {isRented
                    ? <span className="unavailable-pill">Unavailable</span>
                    : <button className="request-fit-btn" onClick={e => { e.stopPropagation(); setSelectedAsset(item); navigate('item-detail'); }}>View Details</button>
                  }
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* List Asset Modal */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-surface inline-form-modal">
            <div className="modal-title-row">
              <h2>List Your Asset</h2>
              <button className="modal-close-x" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form className="lender-form" onSubmit={handleSubmit}>
              <label>Asset Title *</label>
              <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="e.g. DSLR Camera" required />

              <label>Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Features, condition, etc..." rows="3" required />

              {/* Image upload */}
              <label>Item Photo</label>
              <div className="image-upload-zone" onClick={() => fileInputRef.current?.click()}>
                {imagePreview
                  ? <img src={imagePreview} alt="Preview" className="upload-preview-img" />
                  : <div className="upload-placeholder"><span>📷</span><p>Click to upload photo</p></div>
                }
                <input type="file" accept="image/*" ref={fileInputRef} style={{ display: 'none' }} onChange={handleImageChange} />
              </div>

              <div className="form-row-two">
                <div>
                  <label>Category</label>
                  <select name="category" value={form.category} onChange={handleChange}>
                    <option>Wardrobe</option><option>Notes</option><option>Tools</option>
                    <option>Utensils</option><option>Gaming</option><option>Speakers</option>
                    <option>Vehicles</option><option>Electronics</option>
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
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="confirm-btn" disabled={loading}>{loading ? 'Listing…' : 'Add to Marketplace'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
