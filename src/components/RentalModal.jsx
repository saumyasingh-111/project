import React from 'react';
import { supabase } from '../supabaseClient';

export default function RentalModal({ activeModalItem, setActiveModalItem, rentStartDate, setRentStartDate, rentEndDate, setRentEndDate, rentalDays, setRentalDays, today, currentUser, setMyRequests, setAllRequests, addNotification, navigate }) {
  if (!activeModalItem) return null;

  const handleConfirm = async () => {
    const newReq = {
      ...activeModalItem,
      reqId: Date.now(),
      rentalDays,
      startDate: rentStartDate,
      endDate: rentEndDate,
      status: 'pending',
      requesterName: currentUser.name,
      requesterEmail: currentUser.email,
    };
    // Optimistic update
    setMyRequests(prev => [...prev, newReq]);
    setAllRequests(prev => [...prev, newReq]);
    addNotification(`New rental request for "${activeModalItem.title}" from ${currentUser.name}`, 'lender', 'all');
    addNotification(`Your request for "${activeModalItem.title}" is pending approval.`, 'renter', currentUser.email);
    setActiveModalItem(null);
    setRentalDays(1);
    navigate('requests');
    // Persist to Supabase
    await supabase.from('rental_requests').insert([{
      title: activeModalItem.title,
      block: activeModalItem.block,
      price: activeModalItem.price,
      security: activeModalItem.security,
      emoji: activeModalItem.emoji,
      rental_days: rentalDays,
      start_date: rentStartDate,
      end_date: rentEndDate,
      status: 'pending',
      requester_name: currentUser.name,
      requester_email: currentUser.email,
    }]);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-surface" style={{ width: '460px' }}>
        <h2>Request Rental</h2>
        <p className="modal-desc">Requesting <strong>{activeModalItem.title}</strong></p>

        <div className="calendar-section">
          <p className="calendar-label">Select Rental Period</p>
          <div className="calendar-row">
            <div className="calendar-field">
              <label>Start Date</label>
              <input type="date" className="date-input" value={rentStartDate} min={today}
                onChange={e => { setRentStartDate(e.target.value); if (e.target.value > rentEndDate) setRentEndDate(e.target.value); }} />
            </div>
            <div className="calendar-field">
              <label>End Date</label>
              <input type="date" className="date-input" value={rentEndDate} min={rentStartDate}
                onChange={e => setRentEndDate(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="invoice-breakdown">
          <div className="invoice-line"><span>Daily Rental Fee:</span> <span>₹{activeModalItem.price}</span></div>
          <div className="invoice-line"><span>Duration:</span> <span>{rentalDays} Day(s)</span></div>
          <div className="invoice-line"><span>Rental Total:</span> <span>₹{activeModalItem.price * rentalDays}</span></div>
          <div className="invoice-line security-line"><span>🔒 Security Deposit (Refundable):</span> <span>₹{activeModalItem.security}</span></div>
          <hr />
          <div className="invoice-line total"><span>Amount Payable Now:</span> <span>₹{activeModalItem.price * rentalDays + activeModalItem.security}</span></div>
        </div>

        <div className="modal-actions">
          <button className="cancel-btn" onClick={() => { setActiveModalItem(null); setRentalDays(1); }}>Cancel</button>
          <button className="confirm-btn" onClick={handleConfirm}>Confirm Request</button>
        </div>
      </div>
    </div>
  );
}
