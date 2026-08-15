import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../supabaseClient'; // Ensure path is correct based on folder structure

export default function ListItemView() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Electronics',
    condition: 'Brand New',
    location: '',
    contact_number: '',
    security_deposit: '',
    daily_price: ''
  });

  const [price, setPrice] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePriceChange = (e) => {
    const val = Number(e.target.value);
    setPrice(val);
    setFormData(prev => ({ ...prev, daily_price: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase
      .from('assets')
      .insert([
        {
          title: formData.title,
          description: formData.description,
          category: formData.category,
          condition: formData.condition,
          location: formData.location,
          contact_number: formData.contact_number,
          security_deposit: Number(formData.security_deposit) || 0,
          daily_price: Number(formData.daily_price) || 0
        }
      ]);

    setLoading(false);

    if (error) {
      console.error('Error inserting into Supabase:', error);
      alert('Failed to list item. Please check your Supabase columns/connection.');
    } else {
      alert('Success! Your asset has been listed to Supabase.');
      // Reset form
      setFormData({
        title: '',
        description: '',
        category: 'Electronics',
        condition: 'Brand New',
        location: '',
        contact_number: '',
        security_deposit: '',
        daily_price: ''
      });
      setPrice(0);
    }
  };

  return (
    <motion.div className="view-content" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <h1>List Your Asset</h1>
      <form className="lender-form" onSubmit={handleSubmit}>
        
        <label>Asset Title</label>
        <input 
          type="text" 
          name="title" 
          value={formData.title} 
          onChange={handleChange} 
          placeholder="e.g. DSLR Camera" 
          required 
        />

        <label>Description</label>
        <textarea 
          name="description" 
          value={formData.description} 
          onChange={handleChange} 
          placeholder="Tell us about the item's features..." 
          rows="3" 
          style={{ width: '100%', padding: '10px', borderRadius: '8px' }} 
          required 
        />

        <label>Upload Image</label>
        <input type="file" accept="image/*" />

        <label>Category</label>
        <select name="category" value={formData.category} onChange={handleChange}>
          <option value="Electronics">Electronics</option>
          <option value="Wardrobe">Wardrobe</option>
          <option value="Books & Study">Books & Study</option>
        </select>

        <label>Condition</label>
        <select name="condition" value={formData.condition} onChange={handleChange}>
          <option value="Brand New">Brand New</option>
          <option value="Good">Good</option>
          <option value="Fairly Used">Fairly Used</option>
        </select>

        <label>Location (Hostel/Block)</label>
        <input 
          type="text" 
          name="location" 
          value={formData.location} 
          onChange={handleChange} 
          placeholder="e.g. Block C, Room 204" 
          required 
        />

        <label>Contact Number</label>
        <input 
          type="tel" 
          name="contact_number" 
          value={formData.contact_number} 
          onChange={handleChange} 
          placeholder="+91 XXXXXXXXXX" 
          required 
        />

        <label>🔒 Refundable Security Deposit (₹)</label>
        <input 
          type="number" 
          name="security_deposit" 
          value={formData.security_deposit} 
          onChange={handleChange} 
          placeholder="e.g. 500" 
        />

        <label>Daily Rental Price (₹)</label>
        <input 
          type="number" 
          name="daily_price" 
          value={formData.daily_price} 
          onChange={handlePriceChange} 
          placeholder="100" 
        />

        <div className="aura-preview">
          <span>Potential Aura Points Gain: </span>
          <strong>+{price * 0.1} Aura/day</strong>
        </div>

        <button type="submit" className="confirm-btn" disabled={loading}>
          {loading ? 'Submitting...' : 'Add to Marketplace'}
        </button>
      </form>
    </motion.div>
  );
}