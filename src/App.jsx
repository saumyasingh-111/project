import React, { useState, useEffect } from 'react';
import './App.css';
import kurtiImage from './assets/blazer.jpg';
import blazerImage from './assets/kurti.jpg';
import baggyImage from './assets/baggy.jpg';
import cowboyImage from './assets/cowboy.jpg';
import skirtImage from './assets/skirt.jpg';

import { mockRentals, mockReviewsDB, mockEvents, mockSneakers } from './data/mockData';

import AuthScreen from './components/AuthScreen';
import Sidebar from './components/Sidebar';
import RentalModal from './components/RentalModal';
import ChatBot from './components/ChatBot';

import EventsView from './views/EventsView';
import RentalsView from './views/RentalsView';
import ItemDetailView from './views/ItemDetailView';
import PollsView from './views/PollsView';
import MyRequestsView from './views/MyRequestsView';
import LenderPortalView from './views/LenderPortalView';
import NotificationsView from './views/NotificationsView';
import SneakerBidsView from './views/SneakerBidsView';
import SuggestionsView from './views/SuggestionsView';
import HostEventView from './views/HostEventView';
import ListItemView from './views/ListItemView';

export default function App() {

  // ── Auth ─────────────────────────────────────────────────────────────────────
  const [currentUser, setCurrentUser] = useState(null);

  // ── Navigation ────────────────────────────────────────────────────────────────
  const [currentView, setCurrentView] = useState('events');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = (view) => {
    setCurrentView(view);
    setSidebarOpen(false);
  };

  // ── Events ────────────────────────────────────────────────────────────────────
  const [eventData, setEventData] = useState(mockEvents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVibeFilter, setSelectedVibeFilter] = useState('All');

  const filteredEvents = eventData.filter(ev => {
    const q = searchQuery.toLowerCase();
    return (ev.title.toLowerCase().includes(q) || ev.vibe.toLowerCase().includes(q)) &&
      (selectedVibeFilter === 'All' || ev.category === selectedVibeFilter);
  });

  const handleRegisterEvent = (eventId) => {
    setEventData(prev => prev.map(ev =>
      ev.id === eventId && ev.availableSlots > 0
        ? { ...ev, availableSlots: ev.availableSlots - 1 }
        : ev
    ));
  };

  // ── Rentals ───────────────────────────────────────────────────────────────────
  const [items, setItems] = useState(mockRentals.map(i => ({ ...i, status: 'available', rentedUntil: null, rentedDays: null })));
  const [selectedRentalCategory, setSelectedRentalCategory] = useState('All');
  const [selectedAsset, setSelectedAsset] = useState(null);

  const filteredRentals = items.filter(item =>
    selectedRentalCategory === 'All' || item.category === selectedRentalCategory
  );

  const toggleStatus = (id, days = null) => {
    setItems(items.map(item => {
      if (item.id !== id) return item;
      const isNowRented = item.status === 'available';
      const rentedUntil = isNowRented && days
        ? new Date(Date.now() + days * 86400000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
        : null;
      return { ...item, status: isNowRented ? 'rented' : 'available', rentedUntil, rentedDays: isNowRented ? days : null };
    }));
  };

  // ── Reviews ───────────────────────────────────────────────────────────────────
  const [reviews, setReviews] = useState(mockReviewsDB);
  const [reviewForm, setReviewForm] = useState({ stars: 0, text: '' });

  const avgStars = (itemId) => {
    const r = reviews[itemId];
    if (!r || r.length === 0) return 0;
    return (r.reduce((a, b) => a + b.stars, 0) / r.length).toFixed(1);
  };

  const submitReview = (itemId) => {
    if (!reviewForm.stars || !reviewForm.text.trim()) return;
    const newReview = {
      id: Date.now(),
      reviewer: currentUser.name,
      stars: reviewForm.stars,
      text: reviewForm.text.trim(),
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
    setReviews(prev => ({ ...prev, [itemId]: [...(prev[itemId] || []), newReview] }));
    setReviewForm({ stars: 0, text: '' });
  };

  // ── Requests ──────────────────────────────────────────────────────────────────
  const [myRequests, setMyRequests] = useState([]);
  const [allRequests, setAllRequests] = useState([]);
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [rentalDays, setRentalDays] = useState(1);

  const today = new Date().toISOString().split('T')[0];
  const [rentStartDate, setRentStartDate] = useState(today);
  const [rentEndDate, setRentEndDate] = useState(today);

  useEffect(() => {
    if (rentStartDate && rentEndDate) {
      const s = new Date(rentStartDate);
      const e = new Date(rentEndDate);
      const diff = Math.max(1, Math.round((e - s) / 86400000) + 1);
      setRentalDays(diff);
    }
  }, [rentStartDate, rentEndDate]);

  const acceptRequest = (reqId) => {
    setAllRequests(prev => prev.map(r => r.reqId === reqId ? { ...r, status: 'accepted' } : r));
    setMyRequests(prev => prev.map(r => r.reqId === reqId ? { ...r, status: 'accepted' } : r));
    const req = allRequests.find(r => r.reqId === reqId);
    if (req) {
      addNotification(`✅ Your request for "${req.title}" was accepted!`, 'renter', req.requesterEmail);
      addNotification(`You accepted a request for "${req.title}".`, 'lender', currentUser?.email);
    }
  };

  const declineRequest = (reqId) => {
    setAllRequests(prev => prev.map(r => r.reqId === reqId ? { ...r, status: 'declined' } : r));
    setMyRequests(prev => prev.map(r => r.reqId === reqId ? { ...r, status: 'declined' } : r));
    const req = allRequests.find(r => r.reqId === reqId);
    if (req) {
      addNotification(`❌ Your request for "${req.title}" was declined.`, 'renter', req.requesterEmail);
    }
  };

  // ── Notifications ─────────────────────────────────────────────────────────────
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Welcome to CampusAura! Explore rentals and events.', time: 'Just now', read: false, forUser: 'all' }
  ]);

  const addNotification = (text, role, forEmail) => {
    setNotifications(prev => [{ id: Date.now(), text, time: 'Just now', read: false, forUser: forEmail || 'all', role }, ...prev]);
  };

  const unreadCount = notifications.filter(n => !n.read && (n.forUser === 'all' || n.forUser === currentUser?.email)).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // ── Fit Polls ─────────────────────────────────────────────────────────────────
  const POLL_DURATION_MS = 24 * 60 * 60 * 1000;
  const [fitPollsState, setFitPollsState] = useState([
    {
      id: 1,
      title: "Which fit for the Mixer?",
      createdAt: Date.now(),
      options: [
        { id: 'a', name: 'Kurti',  image: kurtiImage,  vibe: 'Elegant & Traditional', votes: 4 },
        { id: 'b', name: 'Blazer', image: blazerImage, vibe: 'Sharp & Professional',  votes: 7 },
        { id: 'c', name: 'Cowboy', image: cowboyImage, vibe: 'Cowboy Fit',            votes: 2 },
        { id: 'd', name: 'Baggy',  image: baggyImage,  vibe: 'Baggy Fit',             votes: 5 },
        { id: 'e', name: 'Skirt',  image: skirtImage,  vibe: 'Elegant',               votes: 3 },
      ]
    }
  ]);
  const [pollVotes, setPollVotes] = useState({});
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  const castVote = (pollId, optionId) => {
    if (pollVotes[pollId]) return;
    setPollVotes(prev => ({ ...prev, [pollId]: optionId }));
    setFitPollsState(prev => prev.map(p =>
      p.id === pollId ? { ...p, options: p.options.map(o => o.id === optionId ? { ...o, votes: o.votes + 1 } : o) } : p
    ));
  };

  const getPollTimeLeft = (createdAt) => {
    const remaining = POLL_DURATION_MS - (now - createdAt);
    if (remaining <= 0) return null;
    const hrs = Math.floor(remaining / 3600000);
    const mins = Math.floor((remaining % 3600000) / 60000);
    return `${hrs}h ${mins}m left`;
  };

  // ── Sneaker Bidding ───────────────────────────────────────────────────────────
  const [sneakers, setSneakers] = useState(mockSneakers.map(s => ({ ...s, currentBid: s.startingBid, topBidder: null, bids: [] })));
  const [bidAmounts, setBidAmounts] = useState({});

  const placeBid = (sneakerId) => {
    const amount = Number(bidAmounts[sneakerId]);
    const sneaker = sneakers.find(s => s.id === sneakerId);
    if (!amount || amount <= sneaker.currentBid) {
      alert(`Bid must be higher than current bid of ₹${sneaker.currentBid}`);
      return;
    }
    setSneakers(prev => prev.map(s => s.id === sneakerId ? {
      ...s,
      currentBid: amount,
      topBidder: currentUser.name,
      bids: [{ bidder: currentUser.name, amount, time: new Date().toLocaleTimeString() }, ...s.bids]
    } : s));
    setBidAmounts(prev => ({ ...prev, [sneakerId]: '' }));
    addNotification(`Your bid of ₹${amount} on "${sneaker.model}" is now the highest!`, 'renter', currentUser.email);
  };

  // ── Suggestions ───────────────────────────────────────────────────────────────
  const [suggestions, setSuggestions] = useState([
    { id: 1, type: 'suggestion', text: 'Add a dark mode option!', author: 'Riya S.', time: 'Jan 20, 2025', votes: 12 },
    { id: 2, type: 'suggestion', text: 'Enable monthly rental subscriptions.', author: 'Dev M.', time: 'Feb 3, 2025', votes: 8 },
    { id: 3, type: 'helpdesk', text: 'How do I cancel a rental request?', author: 'Karan P.', time: 'Feb 10, 2025', answer: 'Go to My Requests and click "Cancel" next to the pending request.' },
  ]);
  const [suggestionForm, setSuggestionForm] = useState({ type: 'suggestion', text: '' });
  const [suggestionVotes, setSuggestionVotes] = useState({});

  const submitSuggestion = () => {
    if (!suggestionForm.text.trim()) return;
    const newEntry = {
      id: Date.now(),
      type: suggestionForm.type,
      text: suggestionForm.text.trim(),
      author: currentUser.name,
      time: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      votes: 0,
    };
    setSuggestions(prev => [newEntry, ...prev]);
    setSuggestionForm({ type: 'suggestion', text: '' });
    addNotification(`Your ${suggestionForm.type === 'helpdesk' ? 'help desk question' : 'suggestion'} was submitted!`, 'renter', currentUser.email);
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // AUTH GATE
  // ─────────────────────────────────────────────────────────────────────────────
  if (!currentUser) {
    return <AuthScreen onLogin={setCurrentUser} />;
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // MAIN DASHBOARD
  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <div className="dashboard-layout">

      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* Mobile top bar */}
      <div className="mobile-topbar">
        <button className="hamburger-btn" onClick={() => setSidebarOpen(v => !v)}>
          <span /><span /><span />
        </button>
        <span className="mobile-brand">CampusAura</span>
        <button className="notif-topbar-btn" onClick={() => navigate('notifications')}>
          🔔{unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
        </button>
      </div>

      <Sidebar
        currentUser={currentUser}
        currentView={currentView}
        sidebarOpen={sidebarOpen}
        unreadCount={unreadCount}
        myRequestsCount={myRequests.length}
        navigate={navigate}
        onLogout={() => setCurrentUser(null)}
      />

      <main className="dashboard-main">

        {currentView === 'events' && (
          <EventsView
            eventData={eventData}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedVibeFilter={selectedVibeFilter}
            setSelectedVibeFilter={setSelectedVibeFilter}
            filteredEvents={filteredEvents}
            handleRegisterEvent={handleRegisterEvent}
            setSelectedRentalCategory={setSelectedRentalCategory}
            navigate={navigate}
          />
        )}

        {currentView === 'rentals' && (
          <RentalsView
            filteredRentals={filteredRentals}
            selectedRentalCategory={selectedRentalCategory}
            setSelectedRentalCategory={setSelectedRentalCategory}
            reviews={reviews}
            avgStars={avgStars}
            setSelectedAsset={setSelectedAsset}
            navigate={navigate}
          />
        )}

        {currentView === 'item-detail' && selectedAsset && (
          <ItemDetailView
            selectedAsset={selectedAsset}
            reviews={reviews}
            avgStars={avgStars}
            reviewForm={reviewForm}
            setReviewForm={setReviewForm}
            submitReview={submitReview}
            navigate={navigate}
            setActiveModalItem={setActiveModalItem}
            setRentStartDate={setRentStartDate}
            setRentEndDate={setRentEndDate}
            today={today}
          />
        )}

        {currentView === 'polls' && (
          <PollsView
            fitPollsState={fitPollsState}
            pollVotes={pollVotes}
            getPollTimeLeft={getPollTimeLeft}
            castVote={castVote}
          />
        )}

        {currentView === 'requests' && (
          <MyRequestsView
            myRequests={myRequests}
            navigate={navigate}
          />
        )}

        {currentView === 'lender' && (
          <LenderPortalView
            items={items}
            toggleStatus={toggleStatus}
            allRequests={allRequests}
            acceptRequest={acceptRequest}
            declineRequest={declineRequest}
          />
        )}

        {currentView === 'notifications' && (
          <NotificationsView
            notifications={notifications}
            currentUser={currentUser}
            unreadCount={unreadCount}
            markAllRead={markAllRead}
          />
        )}

        {currentView === 'sneaker-bids' && (
          <SneakerBidsView
            sneakers={sneakers}
            bidAmounts={bidAmounts}
            setBidAmounts={setBidAmounts}
            placeBid={placeBid}
          />
        )}

        {currentView === 'suggestions' && (
          <SuggestionsView
            suggestions={suggestions}
            setSuggestions={setSuggestions}
            suggestionForm={suggestionForm}
            setSuggestionForm={setSuggestionForm}
            suggestionVotes={suggestionVotes}
            setSuggestionVotes={setSuggestionVotes}
            submitSuggestion={submitSuggestion}
          />
        )}

        {currentView === 'list-event' && <HostEventView />}

        {currentView === 'list-item' && <ListItemView />}

      </main>

      <RentalModal
        activeModalItem={activeModalItem}
        setActiveModalItem={setActiveModalItem}
        rentStartDate={rentStartDate}
        setRentStartDate={setRentStartDate}
        rentEndDate={rentEndDate}
        setRentEndDate={setRentEndDate}
        rentalDays={rentalDays}
        setRentalDays={setRentalDays}
        today={today}
        currentUser={currentUser}
        setMyRequests={setMyRequests}
        setAllRequests={setAllRequests}
        addNotification={addNotification}
        navigate={navigate}
      />

      <ChatBot />

    </div>
  );
}
