import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ListItemView() {
  const [price, setPrice] = useState(0);

  return (
    <motion.div className="view-content" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <h1>List Your Asset</h1>
      <form className="lender-form" onSubmit={e => e.preventDefault()}>
        <label>Asset Title</label>
        <input type="text" placeholder="e.g. DSLR Camera" />
        <label>Description</label>
        <textarea placeholder="Tell us about the item's features..." rows="3" style={{ width: '100%', padding: '10px', borderRadius: '8px' }} />
        <label>Upload Image</label>
        <input type="file" accept="image/*" />
        <label>Category</label>
        <select>
          <option>Electronics</option>
          <option>Wardrobe</option>
          <option>Books & Study</option>
        </select>
        <label>Condition</label>
        <select>
          <option>Brand New</option>
          <option>Good</option>
          <option>Fairly Used</option>
        </select>
        <label>Location (Hostel/Block)</label>
        <input type="text" placeholder="e.g. Block C, Room 204" />
        <label>Contact Number</label>
        <input type="tel" placeholder="+91 XXXXXXXXXX" />
        <label>🔒 Refundable Security Deposit (₹)</label>
        <input type="number" placeholder="e.g. 500" />
        <label>Daily Rental Price (₹)</label>
        <input type="number" placeholder="100" value={price} onChange={e => setPrice(Number(e.target.value))} />
        <div className="aura-preview">
          <span>Potential Aura Points Gain: </span>
          <strong>+{price * 0.1} Aura/day</strong>
        </div>
        <button type="submit" className="confirm-btn">Add to Marketplace</button>
      </form>
    </motion.div>
  );
}
