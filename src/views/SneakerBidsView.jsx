import React, { useState, useRef } from 'react';
import { supabase } from '../supabaseClient';

const SIZES      = ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11', 'UK 12'];
const CONDITIONS = ['DS', 'VNDS', 'Good', 'Fair'];

export default function SneakerBidsView({ sneakers, bidAmounts, setBidAmounts, placeBid, onSneakerListed, currentUserId }) {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef              = useRef(null);
  const [form, setForm] = useState({
    brand: '', model: '', size: 'UK 9', condition: 'DS', starting_bid: '', description: '',
  });

  const handleChange      = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleImageChange = e => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);

    let imageUrl = '';
    if (imageFile && currentUserId) {
      const ext  = imageFile.name.split('.').pop();
      const path = `${currentUserId}/${Date.now()}.${ext}`;
      const { error: uploadErr } = await supabase.storage.from('sneaker-photos').upload(path, imageFile);
      if (!uploadErr) {
        const { data } = supabase.storage.from('sneaker-photos').getPublicUrl(path);
        imageUrl = data.publicUrl;
      }
    }

    const { error } = await supabase.from('sneaker_listings').insert([{
      seller_id:   currentUserId,
      brand:       form.brand,
      model:       form.model,
      size:        form.size,
      condition:   form.condition,
      starting_bid:Number(form.starting_bid) || 0,
      current_bid: Number(form.starting_bid) || 0,
      description: form.description,
      image_url:   imageUrl,
    }]);

    setLoading(false);
    if (error) {
      alert('Failed to list sneaker. Check your Supabase connection.');
    } else {
      setShowModal(false);
      setForm({ brand: '', model: '', size: 'UK 9', condition: 'DS', starting_bid: '', description: '' });
      setImageFile(null);
      setImagePreview(null);
      if (onSneakerListed) onSneakerListed();
    }
  };

  return (
    <div className="view-content animate-fade-in">
      {/* Header */}
      <div className="view-header-row">
        <div className="view-header-inner">
          <div className="view-header">
            <h1>Sneaker Bidding</h1>
            <p>Bid on rare and limited sneakers listed by campus students.</p>
          </div>
          <button className="fab-add-btn" onClick={() => setShowModal(true)} title="List a sneaker for bidding">+</button>
        </div>
      </div>

      {/* Sneaker grid */}
      <div className="sneaker-grid">
        {sneakers.map(sn => (
          <div key={sn.id} className="sneaker-card">
            <div className="sneaker-thumb">
              {sn.image_url
                ? <img src={sn.image_url} alt={sn.model} className="sneaker-thumb-img" />
                : <span style={{ fontSize: '64px' }}>👟</span>
              }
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
                  <p className="bid-amount">₹{(sn.currentBid || 0).toLocaleString()}</p>
                  {sn.topBidder && <p className="bid-leader">🏆 {sn.topBidder}</p>}
                </div>
                <div className="bid-input-group">
                  <input
                    type="number" className="bid-input-field"
                    placeholder={`> ₹${sn.currentBid || 0}`}
                    value={bidAmounts[sn.id] || ''}
                    onChange={e => setBidAmounts(prev => ({ ...prev, [sn.id]: e.target.value }))}
                    onKeyDown={e => e.key === 'Enter' && placeBid(sn.id)}
                  />
                  <button className="confirm-btn" style={{ padding: '8px 16px', fontSize: '13px' }} onClick={() => placeBid(sn.id)}>
                    Place Bid
                  </button>
                </div>
              </div>
              {sn.bids && sn.bids.length > 0 && (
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

      {/* List Sneaker Modal */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-surface inline-form-modal">
            <div className="modal-title-row">
              <h2>List Sneaker for Bidding</h2>
              <button className="modal-close-x" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form className="lender-form" onSubmit={handleSubmit}>
              <div className="form-row-two">
                <div>
                  <label>Brand *</label>
                  <input type="text" name="brand" value={form.brand} onChange={handleChange} placeholder="e.g. Nike" required />
                </div>
                <div>
                  <label>Model *</label>
                  <input type="text" name="model" value={form.model} onChange={handleChange} placeholder="e.g. Air Jordan 1" required />
                </div>
              </div>

              {/* Sneaker photo upload */}
              <label>Sneaker Photo</label>
              <div className="image-upload-zone" onClick={() => fileInputRef.current?.click()}>
                {imagePreview
                  ? <img src={imagePreview} alt="Preview" className="upload-preview-img" />
                  : <div className="upload-placeholder"><span>👟</span><p>Click to upload photo</p></div>
                }
                <input type="file" accept="image/*" ref={fileInputRef} style={{ display: 'none' }} onChange={handleImageChange} />
              </div>

              <div className="form-row-two">
                <div>
                  <label>Size</label>
                  <select name="size" value={form.size} onChange={handleChange}>
                    {SIZES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label>Condition</label>
                  <select name="condition" value={form.condition} onChange={handleChange}>
                    {CONDITIONS.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <label>Starting Bid (₹) *</label>
              <input type="number" name="starting_bid" value={form.starting_bid} onChange={handleChange} placeholder="e.g. 5000" required />

              <label>Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Colourway, box condition, wear details..." rows="3" />

              <div className="sneaker-condition-guide">
                <span className="condition-chip">DS</span> Deadstock &nbsp;·&nbsp;
                <span className="condition-chip">VNDS</span> Very Near DS &nbsp;·&nbsp;
                <span className="condition-chip">Good</span> Light wear &nbsp;·&nbsp;
                <span className="condition-chip">Fair</span> Visible wear
              </div>

              <div className="modal-actions" style={{ marginTop: '8px' }}>
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="confirm-btn" disabled={loading}>{loading ? 'Listing…' : 'List for Bidding'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
