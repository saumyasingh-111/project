import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './App.css';
import kurtiImage from './assets/blazer.jpg';
import blazerImage from './assets/kurti.jpg';
import baggyImage from './assets/baggy.jpg';
import cowboyImage from './assets/cowboy.jpg';
import skirtImage from './assets/skirt.jpg';



const mockEvents = [
  {
    id: 1,
    title: "Bollywood Freshers Mixer 🎬",
    location: "Main Auditorium Lawn",
    time: "Saturday, 6:00 PM",
    vibe: "Chic Indo-Western",
    category: "Social",
    availableSlots: 45
  },
  {
    id: 2,
    title: "Pre-Placement Mock Vivas 💼",
    location: "CS Block Seminar Hall",
    time: "Monday, 9:00 AM",
    vibe: "Corporate Chic",
    category: "Academic",
    availableSlots: 12
  },
  {
    id: 3,
    title: "Inter-College Chess Arena ♟️",
    location: "Student Activity Center",
    time: "Wednesday, 3:00 PM",
    vibe: "Smart Casual",
    category: "Gaming",
    availableSlots: 8
  }
];

const mockRentals = [
  // --- WARDROBE ---
  { id: 101, title: "Pastel Chikankari Kurti", block: "Hostel Block B", price: 150, emoji: "✨", category: "Wardrobe", subtext: "Size: M | Cleaned" },
  { id: 103, title: "Indo-Western Fusion Jacket", block: "Hostel Block A", price: 200, emoji: "🧥", category: "Wardrobe", subtext: "Size: L | Premium Fit" },
  { id: 201, title: "Slim-fit Navy Blazer", block: "Hostel Block C", price: 180, emoji: "👔", category: "Wardrobe", subtext: "Size: L | Ironed" },

  // --- ACADEMIC NOTES ---
  { id: 401, title: "Discrete Mathematics Handwritten Notes", block: "Hostel Block A", price: 30, emoji: "📚", category: "Notes", subtext: "Full Sem | PYQs Marked" },
  { id: 402, title: "Operating Systems Lecture Registry", block: "Hostel Block B", price: 40, emoji: "📝", category: "Notes", subtext: "Unit 1-5 | Clear Diagrams" },

  // --- LAB TOOLS ---
  { id: 501, title: "Digital Logic Trainer Kit + Probes", block: "Hostel Block C", price: 90, emoji: "⚡", category: "Tools", subtext: "IC tester included" },
  { id: 502, title: "Engineering Graphics Drafter & Board", block: "Hostel Block A", price: 50, emoji: "📐", category: "Tools", subtext: "Perfect alignment" },

  // --- HOSTEL UTENSILS ---
  { id: 601, title: "Electric Induction Cooktop + Pan", block: "Hostel Block B", price: 80, emoji: "🍳", category: "Utensils", subtext: "Auto shut-off | 2000W" },
  { id: 602, title: "Maggi Kettle & Serving Bowls Set", block: "Hostel Block C", price: 30, emoji: "🍜", category: "Utensils", subtext: "Cleaned & Ready" },

  // --- GAMING SETUPS ---
  { id: 701, title: "PS5 Console + 2 DualSense Controllers", block: "Hostel Block A", price: 450, emoji: "🎮", category: "Gaming", subtext: "Pre-loaded with FC26 & Mortal Kombat" },
  { id: 702, title: "Logitech G29 Racing Wheel + Pedals", block: "Hostel Block C", price: 300, emoji: "🕹️", category: "Gaming", subtext: "Desk-clamp ready" },

  // --- AUDIO SPEAKERS ---
  { id: 801, title: "JBL PartyBox 100 (160W Party Speaker)", block: "Hostel Block B", price: 350, emoji: "🔊", category: "Speakers", subtext: "Full Battery | RGB Lights" },
  { id: 802, title: "Boat Stone 1200 Portable Bluetooth Speaker", block: "Hostel Block A", price: 100, emoji: "📻", category: "Speakers", subtext: "Waterproof | Bass Boost" },

  // --- VEHICLES ---
  { id: 901, title: "Gear Bicycle (Hero Sprint 21-Speed)", block: "Hostel Block C", price: 60, emoji: "🚲", category: "Vehicles", subtext: "With Lock & Front Light" },
  { id: 902, title: "Activa 6G (With Helmet Included)", block: "Hostel Block B", price: 400, emoji: "🛵", category: "Vehicles", subtext: "Full Tank | Bring Valid DL" }
];

export default function App() {
// Replace your fitPollsData with these aesthetic links
const fitPollsData = [
  {
    id: 1,
    title: "Which fit for the Mixer?",
    options: [
      { 
        id: 'a', name: 'Kurti', 
        image: kurtiImage, 
        vibe: 'Elegant & Traditional' 
      },
      { 
        id: 'b', name: 'Blazer', 
        image: blazerImage, 
        vibe: 'Sharp & Professional' 
      },
       { 
        id: 'c', name: 'cowboy', 
        image: cowboyImage, 
        vibe: 'cowboy fit' 
      },
       { 
        id: 'd', name: 'baggy', 
        image: baggyImage, 
        vibe: 'baggy fit' 
      },
       { 
        id: 'e', name: 'skirt', 
        image: skirtImage, 
        vibe: 'Elegant' 
      },
    ]
  }
];
  const [currentView, setCurrentView] = useState('events');
  const [eventData, setEventData] = useState(mockEvents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVibeFilter, setSelectedVibeFilter] = useState('All');
  const [items, setItems] = useState(mockRentals.map(i => ({ ...i, status: 'available' })));
  const [myRequests, setMyRequests] = useState([]);
  const [activeTab, setActiveTab] = useState('Marketplace'); // 'Marketplace', 'Bidding', 'Polls'
  const [bids, setBids] = useState({}); // Stores { itemId: bidAmount }
  const [price, setPrice] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState(null); // Keeps track of which event was clicked
const [ticketCount, setTicketCount] = useState(1);       // Keeps track of how many tickets


  const placeBid = (itemId, amount) => {
    setBids({ ...bids, [itemId]: amount });
    alert(`Bid of ₹${amount} placed successfully!`);
  };

  const toggleStatus = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, status: item.status === 'available' ? 'rented' : 'available' } : item
    ));
  };

  const handleRequest = (item) => {
    setMyRequests([...myRequests, { ...item, reqId: Date.now() }]);
    alert(`Rental request sent for ${item.title}!`);
  };

  // Marketplace Category filter state
  const [selectedRentalCategory, setSelectedRentalCategory] = useState('All');


  // Booking Transaction States
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [rentalDays, setRentalDays] = useState(1);

  const handleRegisterEvent = (eventId) => {
    setEventData(prevEvents =>
      prevEvents.map(ev => {
        if (ev.id === eventId && ev.availableSlots > 0) {
          alert(`Successfully RSVP'd for: ${ev.title}!`);
          return { ...ev, availableSlots: ev.availableSlots - 1 };
        }
        return ev;
      })
    );
  };

  const filteredEvents = eventData.filter(ev => {
    const matchesSearch = ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.vibe.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedVibeFilter === 'All' || ev.category === selectedVibeFilter;
    return matchesSearch && matchesCategory;
  });

  const filteredRentals = mockRentals.filter(item => {
    return selectedRentalCategory === 'All' || item.category === selectedRentalCategory;
  });

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR NAVIGATION */}
      <nav className="dashboard-sidebar">
  <div className="sidebar-brand" style={{ 
  padding: '20px 20px 10px 20px', 
  display: 'flex', 
  alignItems: 'center', 
  gap: '10px' 
}}>
  <div className="brand-dot" style={{ 
    width: '10px', 
    height: '10px', 
    borderRadius: '50%', 
    backgroundColor: '#8a8aff' 
  }}></div>
  <h2 style={{ 
    fontSize: '1.2rem', 
    fontWeight: '600', 
    color: '#ffffff', 
    margin: '0' 
  }}>
    MENU
  </h2>
</div>
  <div className="nav-menu">
    {/* DISCOVER SECTION */}
    <p className="sidebar-label">DISCOVER</p>
    <button className={`nav-link ${currentView === 'events' ? 'active' : ''}`} onClick={() => setCurrentView('events')}>
      <span></span> Explore Events
    </button>
    <button className={`nav-link ${currentView === 'rentals' ? 'active' : ''}`} onClick={() => setCurrentView('rentals')}>
      <span></span> Rental Marketplace
    </button>

    {/* CREATE SECTION */}
    <p className="sidebar-label">CONTRIBUTE</p>
    <button className={`nav-link ${currentView === 'list-event' ? 'active' : ''}`} onClick={() => setCurrentView('list-event')}>
      <span></span> Host an Event
    </button>
    <button className={`nav-link ${currentView === 'list-item' ? 'active' : ''}`} onClick={() => setCurrentView('list-item')}>
      <span></span> List New Asset
    </button>
    <button className={`nav-link ${currentView === 'polls' ? 'active' : ''}`} onClick={() => setCurrentView('polls')}>
      <span></span> FitCheck Polls
    </button>

    {/* ACCOUNT SECTION */}
    <p className="sidebar-label">ACCOUNT</p>
    <button className={`nav-link ${currentView === 'lender' ? 'active' : ''}`} onClick={() => setCurrentView('lender')}>
      <span></span> Lender Portal
    </button>
    <button className={`nav-link ${currentView === 'requests' ? 'active' : ''}`} onClick={() => setCurrentView('requests')}>
      <span></span> My Requests ({myRequests.length})
    </button>
  </div>

  <div className="sidebar-footer">
    <p>v2.5 Full Hub Release</p>
  </div>
</nav>
    

      {/* MAIN SYSTEM HUB */}
      <main className="dashboard-main">
        {/* VIEW 1: EVENTS */}
        {currentView === 'events' && (
          <motion.div
          initial={{ opacity: 0, scale:0.9 }}
          animate={{ opacity: 1, scale:1 }}
          transition={{ type: "tween", duration: 0.3,ease: "easeINOut" }}
        >

            <div className="view-header-row">
              <div className="view-header">
                <h1>Upcoming Campus Events</h1>
                <p>Find what's happening on campus and plan your inventory requisitions.</p>
              </div>
              <div className="filter-controls-bar">
                <input type="text" placeholder="🔎 Search event name or vibe..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="search-input" />
                <select value={selectedVibeFilter} onChange={(e) => setSelectedVibeFilter(e.target.value)} className="filter-dropdown">
                  <option value="All">All Categories</option>
                  <option value="Social">Social</option>
                  <option value="Academic">Academic</option>
                  <option value="Gaming">Gaming</option>
                </select>
              </div>
            </div>
            <div className="events-grid">
              {filteredEvents.map((event) => (
                <div key={event.id} className="event-dashboard-card">
                  <div className="card-top">
                    <span className="vibe-pill">{event.vibe}</span>
                    <span className="category-tag">{event.category}</span>
                  </div>
                  <h3>{event.title}</h3>
                  <div className="card-info">
                    <p><span>📍 Location:</span> {event.location}</p>
                    <p><span>⏰ Schedule:</span> {event.time}</p>
                  </div>

                  <div className="event-action-footer">
                    <div className="slot-indicator">
                      <span className="slot-dot"></span>
                      {event.availableSlots > 0 ? `${event.availableSlots} seats left` : 'House Full!'}
                    </div>
                    <div className="footer-button-group">
                      <button className="view-fits-btn" onClick={() => {
                        if (event.category === "Academic") setSelectedRentalCategory("Notes");
                        else if (event.category === "Gaming") setSelectedRentalCategory("Gaming");
                        else setSelectedRentalCategory("Wardrobe");
                        setCurrentView('rentals');
                      }}>Essentials</button>
                      <button className="register-event-btn" disabled={event.availableSlots === 0} onClick={() => handleRegisterEvent(event.id)}>Book Tickets</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            </motion.div>
        )}

       
    
    {/* --- PASTE THE NEW POLLS CODE HERE --- */}
    {currentView === 'polls' && (
      <div className="view-content animate-fade-in">
        <div className="view-header">
          <h1>FitCheck Polls</h1>
          <p>Vote for the best style or check the vibe.</p>
        </div>

        <div className="polls-section">
          {fitPollsData.map((poll) => (
            <div key={poll.id} className="poll-item">
              <h2 className="poll-title">{poll.title}</h2>
              <div className="poll-grid">
                {poll.options.map((option) => (
                  <div key={option.id} className="poll-option-card">
                    <div className="poll-image-container">
                      <img src={option.image} alt={option.name} className="poll-image" />
                      <div className="poll-overlay"></div>
                      <div className="vibe-text">
                        <h3>VIBE CHECK</h3>
                        <p>{option.vibe}</p>
                      </div>
                    </div>
                    <div className="poll-content">
                      <div className="card-labels">
                        <span className="style-tag">STYLE VOTE</span>
                        <span className="aura-tag">+10 AURA</span>
                      </div>
                      <h3>{option.name}</h3>
                      <button className="confirm-btn">Vote for {option.name}</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )}



        {/* VIEW 2: RENTALS */}
        {currentView === 'rentals' && (
          <div className="view-content animate-fade-in">
            <div className="view-header-row unified-marketplace-header">
              <div className="view-header">
                <h1>Campus Rental Marketplace</h1>
                <p>Peer-to-peer asset sharing network across all campus hostels blocks.</p>
              </div>
              <div className="category-pill-container scrollable-pills">
                {[
                  { id: 'All', label: '🚀 All Items' },
                  { id: 'Wardrobe', label: '🧥 Outfits' },
                  { id: 'Notes', label: '📚 Exam Notes' },
                  { id: 'Tools', label: '📐 Lab Tools' },
                  { id: 'Utensils', label: '🍳 Utensils' },
                  { id: 'Gaming', label: '🎮 Gaming Setups' },
                  { id: 'Speakers', label: '🔊 Audio Speakers' },
                  { id: 'Vehicles', label: '🛵 Vehicles' }
                ].map((cat) => (
                  <button key={cat.id} className={`category-toggle-pill ${selectedRentalCategory === cat.id ? 'active' : ''}`} onClick={() => setSelectedRentalCategory(cat.id)}>
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>


            <div className="rentals-dashboard-grid">
              {filteredRentals.map((item) => (
                <div key={item.id} className="rental-dashboard-card" onClick={()=>{
                  setSelectedAssest(item);
                  setCurrentView('assest-details');
                }}>
                  {/* Thumbnail Part */}
                  <div className="item-thumbnail">
                    <span className="thumbnail-emoji">{item.emoji}</span>
                    <span className="item-tag-pill type-badge">{item.category}</span>
                  </div>

                  {/* Body Part */}
                  <div className="item-body">
                    <h3>{item.title}</h3>
                    <p className="item-spec-feature">{item.subtext}</p>
                    <p className="item-subtext">🏬 Hub: <strong>{item.block}</strong></p>

                    <div className="item-footer">
                      <span className="rate-display">₹{item.price}<span>/day</span></span>

                      {/* Conditional Bidding or Rent Button */}
                      {item.category === 'Sneakers' ? (
                        <div className="bid-section" style={{ marginTop: '10px' }}>
                          <input
                            type="number"
                            placeholder="Bid..."
                            className="bid-input"
                            onChange={(e) => item.tempBid = e.target.value}
                            style={{ width: '60%', padding: '5px' }}
                          />
                          <button
                            className="request-fit-btn"
                            onClick={() => {
                              const bidVal = parseInt(item.tempBid);
                              if (bidVal > (bids[item.id] || item.price)) {
                                setBids({ ...bids, [item.id]: bidVal });
                              } else {
                                alert("Bid must be higher than current price!");
                              }
                            }}
                          >
                            Place Bid
                          </button>
                          <p style={{ fontSize: '11px', marginTop: '5px' }}>
                            High Bid: ₹{bids[item.id] || item.price}
                          </p>
                        </div>
                      ) : (
                        <button className="request-fit-btn" onClick={() => setActiveModalItem(item)}>
                          Request Rent
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

{/* PLACE THIS BLOCK IN YOUR APP.JSX */}
{currentView === 'asset-details' && selectedAsset && (
  <div className="view-content details-page">
    <div className="details-header">
      <h1>{selectedAsset.name}</h1>
      {/* Vibe link to event */}
      <span className="vibe-badge" onClick={() => setCurrentView('event-ticketing')}>
        ✨ Linked to: {selectedAsset.vibe}
      </span>
    </div>

    <div className="details-grid">
      <img src={selectedAsset.image} alt={selectedAsset.name} style={{width: '300px'}} />
      
      <div className="details-info">
        <h3>Description</h3>
        <p>{selectedAsset.description}</p>
        
        <div className="meta-info">
          <p>📍 Location: {selectedAsset.hostelNumber}</p>
          <p>📂 Category: {selectedAsset.category}</p>
          <p>💎 Condition: {selectedAsset.condition}</p>
        </div>

        <div className="pricing-section">
          <h3>₹{selectedAsset.rentPerDay}/day</h3>
          <p>Refundable Deposit: ₹{selectedAsset.deposit}</p>
          <p className="aura-gain">✨ Aura Points: +{selectedAsset.auraPoints}</p>
        </div>

        <button className="confirm-btn">Request Rent</button>
      </div>
    </div>
  </div>
)}


        {/* VIEW 3: MY REQUESTS */}
        {currentView === 'requests' && (
          <div className="view-content">
            <h1>My Requests</h1>
            {myRequests.map(req => (
              <div key={req.reqId} className="list-item">
                <span>{req.title}</span> <span className="status-pill">Pending Approval</span>
              </div>
            ))}
          </div>
        )}

            {/* VIEW 4: LENDER PORTAL */}
            {currentView === 'lender' && (
              <div className="view-content">
                <h1>Lender Portal</h1>
                {items.map(item => (
                  <div key={item.id} className="list-item">
                    <span>{item.title} - <strong>{item.status.toUpperCase()}</strong></span>
                    <button onClick={() => toggleStatus(item.id)}>Toggle Status</button>
                  </div>
                ))}
              </div>
            )}

{currentView === 'list-event' && (
  <div className="view-content">
    <h1>Host an Event</h1>
    <form className="lender-form" onSubmit={(e) => e.preventDefault()}>
      <label>Event Name</label>
      <input type="text" placeholder="e.g. Campus Hackathon 2026" />

      <label>Description</label>
      <textarea placeholder="What's the event about?" rows="3" />

      <label>Upload Event Poster</label>
      <input type="file" accept="image/*" />

      <label>Date & Time</label>
      <input type="datetime-local" />

      <label>Location</label>
      <input type="text" placeholder="e.g. Main Auditorium" />

      <label>Ticket Price (₹)</label>
      <input type="number" placeholder="0 if free" />

      <label>Capacity</label>
      <input type="number" placeholder="Max attendees" />

      <button type="submit" className="confirm-btn">Publish Event</button>
    </form>
  </div>
)}

            {currentView === 'list-item' && (
  <motion.div 
    className="view-content"
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
  >



    <h1>List Your Asset</h1>
    
    <form className="lender-form" onSubmit={(e) => e.preventDefault()}>
  <label>Asset Title</label>
  <input type="text" placeholder="e.g. DSLR Camera" />

  <label>Description</label>
  <textarea placeholder="Tell us about the item's features..." rows="3" style={{width: '100%', padding: '10px', borderRadius: '8px'}} />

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

  <label>Refundable Deposit (₹)</label>
  <input type="number" placeholder="500" />

  <label>Daily Rental Price (₹)</label>
  <input 
    type="number" 
    placeholder="100" 
    value={price} 
    onChange={(e) => setPrice(Number(e.target.value))} 
  />

  <div className="aura-preview">
    <span>Potential Aura Points Gain: </span>
    <strong>+{price * 0.1} Aura/day</strong>
  </div>

  <button type="submit" className="confirm-btn">Add to Marketplace</button>
</form>
  </motion.div>
)}

          </main>

      {/* CHECKOUT CALCULATION OVERLAY INVOICE MODAL */}
        {activeModalItem && (
          <div className="modal-backdrop">
            <div className="modal-surface">
              <h2>Initialize Requisition</h2>
              <p className="modal-desc">Requesting asset allocation for <strong>{activeModalItem.title}</strong>.</p>

              <div className="modal-form-row">
                <label>Select Allocation Frame (Days):</label>
                <div className="duration-counter">
                  <button onClick={() => setRentalDays(prev => Math.max(1, prev - 1))}>-</button>
                  <span>{rentalDays}</span>
                  <button onClick={() => setRentalDays(prev => prev + 1)}>+</button>
                </div>
              </div>

              <div className="invoice-breakdown">
                <div className="invoice-line"><span>Daily Rental Fee:</span> <span>₹{activeModalItem.price}</span></div>
                <div className="invoice-line"><span>Duration:</span> <span>{rentalDays} Day(s)</span></div>
                <hr />
                <div className="invoice-line total"><span>Estimated Bill:</span> <span>₹{activeModalItem.price * rentalDays}</span></div>
              </div>

              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => { setActiveModalItem(null); setRentalDays(1); }}>Cancel</button>
                <button className="confirm-btn" onClick={() => {
                  alert(`Rental request sent to ${activeModalItem.block}! Check notifications for confirmation.`);
                  setActiveModalItem(null);
                  setRentalDays(1);
                }}>Confirm Order</button>
              </div>
            </div>
          </div>
        )}

    </div>
  );
}