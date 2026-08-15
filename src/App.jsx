import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';
import { supabase } from './supabaseClient';
import kurtiImage from './assets/blazer.jpg';
import blazerImage from './assets/kurti.jpg';
import baggyImage from './assets/baggy.jpg';
import cowboyImage from './assets/cowboy.jpg';
import skirtImage from './assets/skirt.jpg';

import Sidebar from './components/Sidebar';
import RentalsView from './views/RentalsView';
import SneakerBidsView from './views/SneakerBidsView';
import EventsView from './views/EventsView';
import PollsView from './views/PollsView';
import ProfileView from './views/ProfileView';

// ─── SEED DATA (used as fallback / first-load while Supabase warms up) ────────
const SEED_LENDERS = [
  { id: 'u1', name: 'Aanya Sharma',  hostel: 'Hostel Block B', room: 'Room 214', phone: '+91 98765 43210', avatar: '👩', aura: 340, totalRentals: 18, memberSince: 'Aug 2023' },
  { id: 'u2', name: 'Rohan Mehta',   hostel: 'Hostel Block A', room: 'Room 108', phone: '+91 91234 56789', avatar: '👨', aura: 210, totalRentals: 11, memberSince: 'Jan 2024' },
  { id: 'u3', name: 'Priya Nair',    hostel: 'Hostel Block C', room: 'Room 317', phone: '+91 99887 76655', avatar: '👩', aura: 470, totalRentals: 24, memberSince: 'Jul 2022' },
];

const SEED_REVIEWS = {
  101: [
    { id: 1, reviewer: 'Simran K.', stars: 5, text: 'Absolutely beautiful kurti, exactly as described. Returned in perfect condition!', date: 'Dec 12, 2024' },
    { id: 2, reviewer: 'Meera R.',  stars: 4, text: 'Great quality, fit was a bit snug but overall wonderful.', date: 'Nov 28, 2024' },
  ],
  701: [
    { id: 1, reviewer: 'Nikhil B.', stars: 5, text: 'PS5 was in mint condition. Both controllers worked flawlessly!', date: 'Feb 1, 2025' },
  ],
};

const SEED_EVENTS = [
  { id: 1, title: 'Bollywood Freshers Mixer 🎬', location: 'Main Auditorium Lawn', time: 'Saturday, 6:00 PM', vibe: 'Chic Indo-Western', category: 'Social', availableSlots: 45 },
  { id: 2, title: 'Pre-Placement Mock Vivas 💼', location: 'CS Block Seminar Hall', time: 'Monday, 9:00 AM',   vibe: 'Corporate Chic',  category: 'Academic', availableSlots: 12 },
  { id: 3, title: 'Inter-College Chess Arena ♟️', location: 'Student Activity Center', time: 'Wednesday, 3:00 PM', vibe: 'Smart Casual', category: 'Gaming', availableSlots: 8 },
];

const SEED_RENTALS = [
  { id: 101, title: 'Pastel Chikankari Kurti',               lenderId: 'u1', block: 'Hostel Block B', price: 150,  security: 500,  emoji: '✨', category: 'Wardrobe', subtext: 'Size: M | Cleaned',           description: 'A gorgeous pastel chikankari kurti perfect for festive events.' },
  { id: 103, title: 'Indo-Western Fusion Jacket',            lenderId: 'u1', block: 'Hostel Block A', price: 200,  security: 800,  emoji: '🧥', category: 'Wardrobe', subtext: 'Size: L | Premium Fit',       description: 'Trendy fusion jacket. Ideal for cultural nights and mixers.' },
  { id: 201, title: 'Slim-fit Navy Blazer',                  lenderId: 'u2', block: 'Hostel Block C', price: 180,  security: 700,  emoji: '👔', category: 'Wardrobe', subtext: 'Size: L | Ironed',            description: 'A classic navy blazer. Placement season must-have.' },
  { id: 401, title: 'Discrete Mathematics Handwritten Notes',lenderId: 'u2', block: 'Hostel Block A', price: 30,   security: 100,  emoji: '📚', category: 'Notes',    subtext: 'Full Sem | PYQs Marked',     description: 'Complete semester notes with PYQs highlighted.' },
  { id: 501, title: 'Digital Logic Trainer Kit + Probes',    lenderId: 'u3', block: 'Hostel Block C', price: 90,   security: 400,  emoji: '⚡', category: 'Tools',    subtext: 'IC tester included',         description: 'Full digital logic trainer with probes, IC tester, and breadboard.' },
  { id: 601, title: 'Electric Induction Cooktop + Pan',      lenderId: 'u2', block: 'Hostel Block B', price: 80,   security: 350,  emoji: '🍳', category: 'Utensils', subtext: 'Auto shut-off | 2000W',      description: '2000W induction cooktop with a non-stick pan.' },
  { id: 701, title: 'PS5 Console + 2 DualSense Controllers', lenderId: 'u3', block: 'Hostel Block A', price: 450,  security: 3000, emoji: '🎮', category: 'Gaming',   subtext: 'Pre-loaded with FC26',       description: 'Full PS5 setup with latest titles. Both controllers fully charged.' },
  { id: 801, title: 'JBL PartyBox 100 (160W Party Speaker)', lenderId: 'u1', block: 'Hostel Block B', price: 350,  security: 2500, emoji: '🔊', category: 'Speakers', subtext: 'Full Battery | RGB Lights',  description: '160W beast with full battery and working RGB lights.' },
  { id: 901, title: 'Gear Bicycle (Hero Sprint 21-Speed)',   lenderId: 'u3', block: 'Hostel Block C', price: 60,   security: 800,  emoji: '🚲', category: 'Vehicles', subtext: 'With Lock & Front Light',    description: '21-speed bicycle with front light and a strong lock.' },
];

const SEED_SNEAKERS = [
  { id: 'sn1', brand: 'Nike',        model: 'Air Jordan 1 Retro High OG', size: 'UK 9',  condition: 'DS',   startingBid: 8000,  description: 'Deadstock AJ1 Chicago colourway. Never worn, original box.' },
  { id: 'sn2', brand: 'Adidas',      model: 'Yeezy Boost 350 V2 Zebra',  size: 'UK 8',  condition: 'VNDS', startingBid: 12000, description: 'Very near deadstock, worn twice indoors. Original laces + box.' },
  { id: 'sn3', brand: 'New Balance', model: '550 White Green',            size: 'UK 10', condition: 'Good', startingBid: 4500,  description: 'Minor crease on toe box. All original except insoles replaced.' },
  { id: 'sn4', brand: 'Nike',        model: 'Dunk Low Panda',             size: 'UK 8',  condition: 'DS',   startingBid: 6500,  description: 'Brand new Panda Dunks with receipt. Won raffle but not my size.' },
];

const SEED_POLLS = [
  {
    id: 1,
    title: 'Which fit for the Mixer?',
    createdAt: Date.now() - 2 * 60 * 60 * 1000, // 2 hours ago
    expiresAt: Date.now() + 22 * 60 * 60 * 1000, // expires in 22h
    options: [
      { id: 'a', name: 'Kurti',  image: kurtiImage,  vibe: 'Elegant & Traditional', votes: 4, linkedAssetId: 101 },
      { id: 'b', name: 'Blazer', image: blazerImage, vibe: 'Sharp & Professional',  votes: 7, linkedAssetId: 201 },
      { id: 'c', name: 'Cowboy', image: cowboyImage, vibe: 'Cowboy Fit',            votes: 2, linkedAssetId: null },
      { id: 'd', name: 'Baggy',  image: baggyImage,  vibe: 'Baggy Streetwear',      votes: 5, linkedAssetId: null },
      { id: 'e', name: 'Skirt',  image: skirtImage,  vibe: 'Elegant',               votes: 3, linkedAssetId: 103 },
    ],
  },
];

// ─── STAR RATING ──────────────────────────────────────────────────────────────
function StarRatingInline({ value, onChange, readOnly = false }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map(star => (
        <span key={star}
          className={`star ${star <= (hovered || value) ? 'filled' : ''} ${readOnly ? 'readonly' : ''}`}
          onMouseEnter={() => !readOnly && setHovered(star)}
          onMouseLeave={() => !readOnly && setHovered(0)}
          onClick={() => !readOnly && onChange && onChange(star)}>★</span>
      ))}
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {

  // ── Auth (Supabase) ──────────────────────────────────────────────────────────
  const [currentUser, setCurrentUser] = useState(null);
  const [profile, setProfile]         = useState(null);
  const [authMode, setAuthMode]       = useState('login');
  const [authForm, setAuthForm]       = useState({ name: '', email: '', password: '', hostel: '', room: '' });
  const [authError, setAuthError]     = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [bootstrapping, setBootstrapping] = useState(true);

  // Bootstrap: restore session on refresh
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setCurrentUser(session.user);
        fetchProfile(session.user.id);
      }
      setBootstrapping(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setCurrentUser(session.user);
        fetchProfile(session.user.id);
      } else {
        setCurrentUser(null);
        setProfile(null);
      }
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const fetchProfile = async (uid) => {
    const { data } = await supabase.from('profiles').select('*').eq('id', uid).single();
    if (data) setProfile(data);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email: authForm.email, password: authForm.password });
    if (error) setAuthError(error.message);
    setAuthLoading(false);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    const { data, error } = await supabase.auth.signUp({
      email: authForm.email,
      password: authForm.password,
      options: { data: { name: authForm.name } },
    });
    if (error) { setAuthError(error.message); setAuthLoading(false); return; }
    // Upsert extra profile fields
    if (data.user) {
      await supabase.from('profiles').upsert({
        id: data.user.id,
        name: authForm.name,
        hostel_block: authForm.hostel,
        room: authForm.room,
      });
    }
    setAuthLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
    setProfile(null);
  };

  // ── Navigation ───────────────────────────────────────────────────────────────
  const [currentView, setCurrentView] = useState('events');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useCallback((view) => {
    setCurrentView(view);
    setSidebarOpen(false);
  }, []);

  // ── Events ───────────────────────────────────────────────────────────────────
  const [eventData, setEventData]           = useState(SEED_EVENTS);
  const [searchQuery, setSearchQuery]       = useState('');
  const [selectedVibeFilter, setSelectedVibeFilter] = useState('All');

  const fetchEvents = useCallback(async () => {
    const { data } = await supabase.from('events').select('*').order('created_at', { ascending: false });
    if (data && data.length > 0) {
      setEventData(data.map(ev => ({
        ...ev,
        time: ev.datetime ? new Date(ev.datetime).toLocaleString('en-IN', { weekday: 'short', hour: '2-digit', minute: '2-digit' }) : 'TBD',
        availableSlots: (ev.capacity || 0) - (ev.slots_taken || 0),
      })));
    }
  }, []);

  useEffect(() => { if (currentUser) fetchEvents(); }, [currentUser, fetchEvents]);

  const handleRegisterEvent = async (eventId) => {
    setEventData(prev => prev.map(ev =>
      ev.id === eventId && ev.availableSlots > 0
        ? { ...ev, availableSlots: ev.availableSlots - 1, slots_taken: (ev.slots_taken || 0) + 1 }
        : ev
    ));
    await supabase.from('events').update({ slots_taken: supabase.rpc('increment', { row_id: eventId }) })
      .eq('id', eventId);
  };

  const filteredEvents = eventData.filter(ev => {
    const q = searchQuery.toLowerCase();
    return (ev.title.toLowerCase().includes(q) || (ev.vibe || '').toLowerCase().includes(q)) &&
      (selectedVibeFilter === 'All' || ev.category === selectedVibeFilter);
  });

  // ── Rentals ──────────────────────────────────────────────────────────────────
  const [items, setItems]                             = useState(SEED_RENTALS.map(i => ({ ...i, status: 'available', rentedUntil: null })));
  const [selectedRentalCategory, setSelectedRentalCategory] = useState('All');
  const [selectedAsset, setSelectedAsset]             = useState(null);

  const fetchAssets = useCallback(async () => {
    const { data } = await supabase.from('assets').select('*').order('created_at', { ascending: false });
    if (data && data.length > 0) {
      setItems(data.map(a => ({
        ...a,
        price: a.daily_price,
        security: a.security_deposit,
        block: a.location,
        emoji: getCategoryEmoji(a.category),
        subtext: `${a.condition} | ${a.category}`,
        rentedUntil: a.rented_until,
      })));
    }
  }, []);

  useEffect(() => { if (currentUser) fetchAssets(); }, [currentUser, fetchAssets]);

  function getCategoryEmoji(cat) {
    const map = { Wardrobe: '🧥', Notes: '📚', Tools: '⚡', Utensils: '🍳', Gaming: '🎮', Speakers: '🔊', Vehicles: '🛵', Electronics: '📱' };
    return map[cat] || '📦';
  }

  // ── Reviews ──────────────────────────────────────────────────────────────────
  const [reviews, setReviews]         = useState(SEED_REVIEWS);
  const [reviewForm, setReviewForm]   = useState({ stars: 0, text: '' });

  const submitReview = (itemId) => {
    if (!reviewForm.stars || !reviewForm.text.trim()) return;
    const newReview = {
      id: Date.now(), reviewer: profile?.name || currentUser?.email || 'Anonymous',
      stars: reviewForm.stars, text: reviewForm.text.trim(),
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
    setReviews(prev => ({ ...prev, [itemId]: [...(prev[itemId] || []), newReview] }));
    setReviewForm({ stars: 0, text: '' });
  };

  const avgStars = (itemId) => {
    const r = reviews[itemId];
    if (!r || r.length === 0) return 0;
    return (r.reduce((a, b) => a + b.stars, 0) / r.length).toFixed(1);
  };

  // ── Requests ─────────────────────────────────────────────────────────────────
  const [myRequests, setMyRequests]     = useState([]);
  const [allRequests, setAllRequests]   = useState([]);
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [rentalDays, setRentalDays]     = useState(1);
  const today = new Date().toISOString().split('T')[0];
  const [rentStartDate, setRentStartDate] = useState(today);
  const [rentEndDate, setRentEndDate]   = useState(today);

  useEffect(() => {
    if (rentStartDate && rentEndDate) {
      const diff = Math.max(1, Math.round((new Date(rentEndDate) - new Date(rentStartDate)) / 86400000) + 1);
      setRentalDays(diff);
    }
  }, [rentStartDate, rentEndDate]);

  const fetchMyRequests = useCallback(async () => {
    if (!currentUser) return;
    const { data } = await supabase.from('rental_requests').select('*, assets(title, daily_price, security_deposit, location, category)')
      .eq('requester_id', currentUser.id).order('created_at', { ascending: false });
    if (data) {
      setMyRequests(data.map(r => ({
        ...r, reqId: r.id,
        title: r.assets?.title || 'Unknown Item',
        price: r.assets?.daily_price || 0,
        security: r.assets?.security_deposit || 0,
        block: r.assets?.location || '',
        emoji: getCategoryEmoji(r.assets?.category),
        startDate: r.start_date, endDate: r.end_date,
      })));
    }
  }, [currentUser]);

  const fetchAllRequests = useCallback(async () => {
    if (!currentUser) return;
    const { data } = await supabase.from('rental_requests')
      .select('*, assets!inner(title, daily_price, location, lender_id)')
      .eq('assets.lender_id', currentUser.id).order('created_at', { ascending: false });
    if (data) {
      setAllRequests(data.map(r => ({
        ...r, reqId: r.id,
        title: r.assets?.title || 'Unknown Item',
        price: r.assets?.daily_price || 0,
        block: r.assets?.location || '',
        startDate: r.start_date, endDate: r.end_date,
        requesterName: r.requester_name,
      })));
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser) { fetchMyRequests(); fetchAllRequests(); }
  }, [currentUser, fetchMyRequests, fetchAllRequests]);

  const confirmRental = async () => {
    if (!activeModalItem || !currentUser) return;
    const newReq = {
      asset_id: activeModalItem.id,
      requester_id: currentUser.id,
      requester_name: profile?.name || currentUser.email,
      requester_email: currentUser.email,
      rental_days: rentalDays,
      start_date: rentStartDate,
      end_date: rentEndDate,
      status: 'pending',
    };
    const { data, error } = await supabase.from('rental_requests').insert([newReq]).select().single();
    if (!error && data) {
      setMyRequests(prev => [...prev, {
        ...newReq, reqId: data.id,
        title: activeModalItem.title, price: activeModalItem.price,
        security: activeModalItem.security, block: activeModalItem.block,
        emoji: activeModalItem.emoji, startDate: rentStartDate, endDate: rentEndDate,
      }]);
      addNotification(`Your request for "${activeModalItem.title}" is pending approval.`);
    }
    setActiveModalItem(null);
    setRentalDays(1);
    navigate('requests');
  };

  const acceptRequest = async (reqId) => {
    await supabase.from('rental_requests').update({ status: 'accepted' }).eq('id', reqId);
    setAllRequests(prev => prev.map(r => r.reqId === reqId ? { ...r, status: 'accepted' } : r));
    setMyRequests(prev => prev.map(r => r.reqId === reqId ? { ...r, status: 'accepted' } : r));
  };

  const declineRequest = async (reqId) => {
    await supabase.from('rental_requests').update({ status: 'declined' }).eq('id', reqId);
    setAllRequests(prev => prev.map(r => r.reqId === reqId ? { ...r, status: 'declined' } : r));
    setMyRequests(prev => prev.map(r => r.reqId === reqId ? { ...r, status: 'declined' } : r));
  };

  const toggleStatus = async (id) => {
    const item = items.find(i => i.id === id);
    if (!item) return;
    const newStatus = item.status === 'available' ? 'rented' : 'available';
    // For seed data (numeric ids) only update local state
    if (typeof id === 'number') {
      setItems(prev => prev.map(i => i.id === id ? { ...i, status: newStatus } : i));
      return;
    }
    await supabase.from('assets').update({ status: newStatus }).eq('id', id);
    setItems(prev => prev.map(i => i.id === id ? { ...i, status: newStatus } : i));
  };

  // ── Notifications ─────────────────────────────────────────────────────────────
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Welcome to CampusAura! Explore rentals and events.', time: 'Just now', read: false },
  ]);

  const addNotification = (text) => {
    setNotifications(prev => [{ id: Date.now(), text, time: 'Just now', read: false }, ...prev]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));

  // ── Sneaker Bidding ───────────────────────────────────────────────────────────
  const [sneakers, setSneakers] = useState(SEED_SNEAKERS.map(s => ({ ...s, currentBid: s.startingBid, topBidder: null, bids: [] })));
  const [bidAmounts, setBidAmounts] = useState({});

  const fetchSneakers = useCallback(async () => {
    const { data } = await supabase.from('sneaker_listings').select('*, sneaker_bids(bidder_name, amount, placed_at)')
      .order('created_at', { ascending: false });
    if (data && data.length > 0) {
      setSneakers(data.map(s => ({
        ...s,
        currentBid: s.current_bid,
        topBidder: s.top_bidder || null,
        bids: (s.sneaker_bids || []).map(b => ({ bidder: b.bidder_name, amount: b.amount, time: new Date(b.placed_at).toLocaleTimeString() })),
      })));
    }
  }, []);

  useEffect(() => { if (currentUser) fetchSneakers(); }, [currentUser, fetchSneakers]);

  const placeBid = async (sneakerId) => {
    const amount = Number(bidAmounts[sneakerId]);
    const sneaker = sneakers.find(s => s.id === sneakerId);
    if (!amount || amount <= (sneaker?.currentBid || 0)) {
      alert(`Bid must be higher than current bid of ₹${sneaker?.currentBid}`);
      return;
    }
    const bidderName = profile?.name || currentUser?.email || 'Anonymous';
    // Optimistic update
    setSneakers(prev => prev.map(s => s.id === sneakerId ? {
      ...s, currentBid: amount, topBidder: bidderName,
      bids: [{ bidder: bidderName, amount, time: new Date().toLocaleTimeString() }, ...s.bids],
    } : s));
    setBidAmounts(prev => ({ ...prev, [sneakerId]: '' }));
    addNotification(`Your bid of ₹${amount.toLocaleString()} on "${sneaker?.model}" is now the highest!`);
    // Persist — only for Supabase UUIDs
    if (typeof sneakerId === 'string' && sneakerId.includes('-')) {
      await supabase.from('sneaker_bids').insert([{
        listing_id: sneakerId, bidder_id: currentUser.id,
        bidder_name: bidderName, amount,
      }]);
      await supabase.from('sneaker_listings').update({
        current_bid: amount, top_bidder: bidderName, top_bidder_id: currentUser.id,
      }).eq('id', sneakerId);
    }
  };

  // ── Fit Polls ─────────────────────────────────────────────────────────────────
  const [fitPollsState, setFitPollsState] = useState(SEED_POLLS);
  const [pollVotes, setPollVotes]         = useState({});
  const [now, setNow]                     = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000); // 1-second precision
    return () => clearInterval(interval);
  }, []);

  const fetchPolls = useCallback(async () => {
    const { data } = await supabase.from('fit_polls')
      .select('*, poll_options(*)').order('created_at', { ascending: false });
    if (data && data.length > 0) {
      setFitPollsState(data.map(p => ({
        ...p,
        createdAt: new Date(p.created_at).getTime(),
        expiresAt: new Date(p.expires_at).getTime(),
        options: (p.poll_options || []).map(o => ({
          ...o, image: o.image_url || '', linkedAssetId: o.linked_asset_id,
        })),
      })));
      // Load user's votes
      const { data: voteData } = await supabase.from('poll_votes').select('poll_id, option_id').eq('voter_id', currentUser.id);
      if (voteData) {
        const voteMap = {};
        voteData.forEach(v => { voteMap[v.poll_id] = v.option_id; });
        setPollVotes(voteMap);
      }
    }
  }, [currentUser]);

  useEffect(() => { if (currentUser) fetchPolls(); }, [currentUser, fetchPolls]);

  const castVote = async (pollId, optionId) => {
    if (pollVotes[pollId]) return;
    setPollVotes(prev => ({ ...prev, [pollId]: optionId }));
    setFitPollsState(prev => prev.map(p =>
      p.id === pollId
        ? { ...p, options: p.options.map(o => o.id === optionId ? { ...o, votes: o.votes + 1 } : o) }
        : p
    ));
    // Persist for UUID poll IDs
    if (typeof pollId === 'string' && pollId.includes('-')) {
      await supabase.from('poll_votes').insert([{ poll_id: pollId, option_id: optionId, voter_id: currentUser.id }]);
      await supabase.rpc('increment_poll_votes', { option_uuid: optionId });
    }
  };

  const addPoll = async (title) => {
    const expiresAt = new Date(Date.now() + 24 * 3600 * 1000).toISOString();
    const { data, error } = await supabase.from('fit_polls').insert([{
      creator_id: currentUser.id, title, expires_at: expiresAt,
    }]).select().single();
    if (!error && data) {
      setFitPollsState(prev => [{
        ...data,
        createdAt: new Date(data.created_at).getTime(),
        expiresAt: new Date(data.expires_at).getTime(),
        options: [],
      }, ...prev]);
    } else {
      // Fallback: local only
      setFitPollsState(prev => [{
        id: Date.now(), title,
        createdAt: Date.now(),
        expiresAt: Date.now() + 24 * 3600 * 1000,
        options: [],
      }, ...prev]);
    }
  };

  const getPollTimeLeft = (expiresAt) => {
    const remaining = expiresAt - now;
    if (remaining <= 0) return null;
    const hrs  = Math.floor(remaining / 3600000);
    const mins = Math.floor((remaining % 3600000) / 60000);
    const secs = Math.floor((remaining % 60000) / 1000);
    if (hrs > 0) return `${hrs}h ${mins}m left`;
    if (mins > 0) return `${mins}m ${secs}s left`;
    return `${secs}s left`;
  };

  // ── Suggestions & Help Desk ───────────────────────────────────────────────────
  const [suggestions, setSuggestions] = useState([
    { id: 1, type: 'suggestion', text: 'Add a dark mode option!',               author: 'Riya S.', time: 'Jan 20, 2025', votes: 12 },
    { id: 2, type: 'suggestion', text: 'Enable monthly rental subscriptions.',   author: 'Dev M.',  time: 'Feb 3, 2025',  votes: 8  },
    { id: 3, type: 'helpdesk',   text: 'How do I cancel a rental request?',      author: 'Karan P.',time: 'Feb 10, 2025', answer: 'Go to My Requests and click "Cancel" next to the pending request.' },
  ]);
  const [suggestionForm, setSuggestionForm] = useState({ type: 'suggestion', text: '' });
  const [suggestionVotes, setSuggestionVotes] = useState({});

  const submitSuggestion = async () => {
    if (!suggestionForm.text.trim()) return;
    const authorName = profile?.name || currentUser?.email || 'Anonymous';
    const newEntry = {
      id: Date.now(), type: suggestionForm.type, text: suggestionForm.text.trim(),
      author: authorName, time: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), votes: 0,
    };
    setSuggestions(prev => [newEntry, ...prev]);
    setSuggestionForm({ type: 'suggestion', text: '' });
    await supabase.from('suggestions').insert([{
      author_id: currentUser.id, author: authorName,
      type: suggestionForm.type, text: suggestionForm.text.trim(),
    }]);
  };

  const filteredRentals = items.filter(item =>
    selectedRentalCategory === 'All' || item.category === selectedRentalCategory
  );

  // ─── BOOTSTRAP LOADING ──────────────────────────────────────────────────────
  if (bootstrapping) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#f5f5f4' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" />
          <p style={{ color: '#57534e', marginTop: '16px', fontSize: '14px' }}>Loading CampusAura…</p>
        </div>
      </div>
    );
  }

  // ─── AUTH SCREEN ─────────────────────────────────────────────────────────────
  if (!currentUser) {
    return (
      <div className="auth-screen">
        <motion.div className="auth-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="auth-brand">
            <div className="brand-dot-auth"></div>
            <h1>Campus<span>Aura</span></h1>
          </div>
          <p className="auth-subtitle">
            {authMode === 'login' ? 'Welcome back! Sign in to continue.' : 'Join the campus rental network.'}
          </p>
          <div className="auth-tabs">
            <button className={authMode === 'login' ? 'auth-tab active' : 'auth-tab'} onClick={() => { setAuthMode('login'); setAuthError(''); }}>Login</button>
            <button className={authMode === 'signup' ? 'auth-tab active' : 'auth-tab'} onClick={() => { setAuthMode('signup'); setAuthError(''); }}>Sign Up</button>
          </div>
          <AnimatePresence mode="wait">
            <motion.form key={authMode} className="auth-form" onSubmit={authMode === 'login' ? handleLogin : handleSignup}
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
              {authMode === 'signup' && (
                <>
                  <label>Full Name *</label>
                  <input type="text" placeholder="e.g. Aanya Sharma" value={authForm.name} onChange={e => setAuthForm({ ...authForm, name: e.target.value })} required />
                  <label>Hostel & Block</label>
                  <input type="text" placeholder="e.g. Hostel Block B" value={authForm.hostel} onChange={e => setAuthForm({ ...authForm, hostel: e.target.value })} />
                  <label>Room Number</label>
                  <input type="text" placeholder="e.g. Room 214" value={authForm.room} onChange={e => setAuthForm({ ...authForm, room: e.target.value })} />
                </>
              )}
              <label>Email *</label>
              <input type="email" placeholder="yourname@campus.in" value={authForm.email} onChange={e => setAuthForm({ ...authForm, email: e.target.value })} required />
              <label>Password *</label>
              <input type="password" placeholder="••••••••" value={authForm.password} onChange={e => setAuthForm({ ...authForm, password: e.target.value })} required />
              {authError && <p className="auth-error">{authError}</p>}
              <button type="submit" className="auth-submit-btn" disabled={authLoading}>
                {authLoading ? 'Please wait…' : authMode === 'login' ? 'Sign In →' : 'Create Account →'}
              </button>
              {authMode === 'login' && (
                <p className="auth-hint">New? Use the <strong>Sign Up</strong> tab to create your account.</p>
              )}
            </motion.form>
          </AnimatePresence>
        </motion.div>
      </div>
    );
  }

  // ─── MAIN DASHBOARD ───────────────────────────────────────────────────────────
  const displayUser = {
    name:   profile?.name   || currentUser.email,
    hostel: profile?.hostel_block || '',
    avatar: profile?.avatar_url || null,
    aura:   profile?.aura_points || 0,
  };

  return (
    <div className="dashboard-layout">

      {/* Sidebar overlay (mobile) */}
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

      {/* Sidebar */}
      <Sidebar
        currentUser={displayUser}
        currentView={currentView}
        sidebarOpen={sidebarOpen}
        unreadCount={unreadCount}
        myRequestsCount={myRequests.filter(r => r.status === 'pending').length}
        navigate={navigate}
        onLogout={handleLogout}
      />

      {/* Main content */}
      <main className="dashboard-main">

        {/* ── EVENTS VIEW ──────────────────────────────────────────────────── */}
        {currentView === 'events' && (
          <EventsView
            searchQuery={searchQuery} setSearchQuery={setSearchQuery}
            selectedVibeFilter={selectedVibeFilter} setSelectedVibeFilter={setSelectedVibeFilter}
            filteredEvents={filteredEvents}
            handleRegisterEvent={handleRegisterEvent}
            setSelectedRentalCategory={setSelectedRentalCategory}
            navigate={navigate}
            onEventCreated={fetchEvents}
          />
        )}

        {/* ── RENTALS VIEW ─────────────────────────────────────────────────── */}
        {currentView === 'rentals' && (
          <RentalsView
            filteredRentals={filteredRentals}
            selectedRentalCategory={selectedRentalCategory}
            setSelectedRentalCategory={setSelectedRentalCategory}
            reviews={reviews} avgStars={avgStars}
            setSelectedAsset={setSelectedAsset}
            navigate={navigate}
            onAssetListed={fetchAssets}
            currentUserId={currentUser.id}
          />
        )}

        {/* ── ITEM DETAIL VIEW ─────────────────────────────────────────────── */}
        {currentView === 'item-detail' && selectedAsset && (() => {
          const lender = SEED_LENDERS.find(l => l.id === selectedAsset.lenderId);
          const itemReviews = reviews[selectedAsset.id] || [];
          const avg = avgStars(selectedAsset.id);
          return (
            <motion.div className="view-content animate-fade-in" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <button className="back-btn" onClick={() => navigate('rentals')}>← Back to Marketplace</button>
              <div className="detail-page-grid">
                <div className="detail-visual-col">
                  <div className="detail-emoji-box">
                    {selectedAsset.image_url
                      ? <img src={selectedAsset.image_url} alt={selectedAsset.title} className="detail-item-img" />
                      : <span>{selectedAsset.emoji || '📦'}</span>
                    }
                    <span className="detail-category-badge">{selectedAsset.category}</span>
                  </div>
                </div>
                <div className="detail-info-col">
                  <h1 className="detail-title">{selectedAsset.title}</h1>
                  <p className="detail-subtext-pill">{selectedAsset.subtext}</p>
                  <div className="detail-rating-row">
                    <StarRatingInline value={Math.round(avg)} readOnly />
                    <span className="detail-rating-text">{avg > 0 ? `${avg} out of 5` : 'No reviews yet'}{itemReviews.length > 0 && ` · ${itemReviews.length} review${itemReviews.length > 1 ? 's' : ''}`}</span>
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
                  {selectedAsset.contact_number && (
                    <p className="detail-contact">📞 Contact: <strong>{selectedAsset.contact_number}</strong></p>
                  )}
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
                      <StarRatingInline value={rev.stars} readOnly />
                      <p className="review-text">{rev.text}</p>
                    </div>
                  ))}
                </div>
                <div className="write-review-box">
                  <h3>Write a Review</h3>
                  <p className="write-review-sub">Share your experience with this item</p>
                  <div className="review-stars-row">
                    <span>Your Rating:</span>
                    <StarRatingInline value={reviewForm.stars} onChange={s => setReviewForm(f => ({ ...f, stars: s }))} />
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
        })()}

        {/* ── SNEAKER BIDS VIEW ────────────────────────────────────────────── */}
        {currentView === 'sneaker-bids' && (
          <SneakerBidsView
            sneakers={sneakers} bidAmounts={bidAmounts}
            setBidAmounts={setBidAmounts} placeBid={placeBid}
            onSneakerListed={fetchSneakers}
            currentUserId={currentUser.id}
          />
        )}

        {/* ── POLLS VIEW ───────────────────────────────────────────────────── */}
        {currentView === 'polls' && (
          <PollsView
            fitPollsState={fitPollsState} pollVotes={pollVotes}
            getPollTimeLeft={getPollTimeLeft} castVote={castVote}
            addPoll={addPoll}
            navigate={navigate}
            setSelectedAsset={setSelectedAsset}
            rentalItems={items}
          />
        )}

        {/* ── MY REQUESTS ──────────────────────────────────────────────────── */}
        {currentView === 'requests' && (
          <div className="view-content">
            <div className="view-header" style={{ marginBottom: '28px' }}>
              <h1>My Requests</h1>
              <p>Track all your rental requests and their current status.</p>
            </div>
            {myRequests.length === 0 && (
              <div className="empty-state">
                <span>📦</span>
                <p>No active requests yet. Browse the <button className="inline-link" onClick={() => navigate('rentals')}>Rental Marketplace</button> to get started.</p>
              </div>
            )}
            {myRequests.map(req => (
              <div key={req.reqId} className="request-card">
                <div className="request-card-left">
                  <span className="request-emoji">{req.emoji || '📦'}</span>
                  <div>
                    <p className="request-title">{req.title}</p>
                    <p className="request-meta">{req.block} · {req.rental_days || req.rentalDays || 1} day(s) · ₹{(req.price || 0) * (req.rental_days || req.rentalDays || 1)}</p>
                    {req.startDate && <p className="request-meta">📅 {req.startDate} → {req.endDate}</p>}
                  </div>
                </div>
                <span className={`status-pill status-${req.status || 'pending'}`}>
                  {req.status === 'accepted' ? '✅ Accepted' : req.status === 'declined' ? '❌ Declined' : '⏳ Pending'}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* ── LENDER PORTAL ────────────────────────────────────────────────── */}
        {currentView === 'lender' && (
          <div className="view-content">
            <div className="view-header" style={{ marginBottom: '28px' }}>
              <h1>Lender Portal</h1>
              <p>Manage your listings and review incoming rental requests.</p>
            </div>
            <h2 className="section-title">My Listings</h2>
            {items.map(item => (
              <div key={item.id} className="list-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '24px' }}>{item.emoji}</span>
                  <div>
                    <p style={{ margin: 0, fontWeight: 600 }}>{item.title}</p>
                    <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>{item.block} · ₹{item.price}/day</p>
                    {item.status === 'rented' && item.rentedUntil && (
                      <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#d97706' }}>Returns: {item.rentedUntil}</p>
                    )}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className={`status-pill ${item.status === 'rented' ? 'status-rented' : 'status-available'}`}>
                    {item.status === 'rented' ? '🔴 Rented Out' : '🟢 Available'}
                  </span>
                  <button onClick={() => toggleStatus(item.id)} className="toggle-btn">
                    {item.status === 'available' ? 'Mark Rented' : 'Mark Available'}
                  </button>
                </div>
              </div>
            ))}

            <h2 className="section-title" style={{ marginTop: '36px' }}>Incoming Requests</h2>
            {allRequests.length === 0 && <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No rental requests yet.</p>}
            {allRequests.map(req => (
              <div key={req.reqId} className="list-item">
                <div>
                  <p style={{ margin: 0, fontWeight: 600 }}>{req.title}</p>
                  <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>Requested by: {req.requesterName} · {req.rental_days || 1} day(s)</p>
                  {req.startDate && <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--text-muted)' }}>📅 {req.startDate} → {req.endDate}</p>}
                </div>
                {req.status === 'pending' ? (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="confirm-btn" style={{ padding: '6px 16px', fontSize: '13px' }} onClick={() => acceptRequest(req.reqId)}>Accept</button>
                    <button className="cancel-btn" style={{ padding: '6px 16px', fontSize: '13px', border: '1px solid #e2e8f0' }} onClick={() => declineRequest(req.reqId)}>Decline</button>
                  </div>
                ) : (
                  <span className={`status-pill status-${req.status}`}>
                    {req.status === 'accepted' ? '✅ Accepted' : '❌ Declined'}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── NOTIFICATIONS ────────────────────────────────────────────────── */}
        {currentView === 'notifications' && (
          <div className="view-content animate-fade-in">
            <div className="view-header-row" style={{ marginBottom: '24px' }}>
              <div className="view-header">
                <h1>Notifications</h1>
                <p>Stay up to date with your requests and activity.</p>
              </div>
              {unreadCount > 0 && <button className="toggle-btn" onClick={markAllRead}>Mark all as read</button>}
            </div>
            {notifications.length === 0 && <div className="empty-state"><span>🔔</span><p>No notifications yet.</p></div>}
            {notifications.map(n => (
              <div key={n.id} className={`notif-item ${n.read ? 'notif-read' : 'notif-unread'}`}>
                <div className="notif-dot" />
                <div className="notif-body">
                  <p className="notif-text">{n.text}</p>
                  <span className="notif-time">{n.time}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── SUGGESTIONS & HELP DESK ──────────────────────────────────────── */}
        {currentView === 'suggestions' && (
          <div className="view-content animate-fade-in">
            <div className="view-header" style={{ marginBottom: '28px' }}>
              <h1>Suggestions & Help Desk</h1>
              <p>Suggest new features, report issues, or ask the support team a question.</p>
            </div>
            <div className="suggestion-form-box">
              <h3>Submit a Suggestion or Question</h3>
              <div className="sugg-type-tabs">
                <button className={`sugg-tab ${suggestionForm.type === 'suggestion' ? 'active' : ''}`} onClick={() => setSuggestionForm(f => ({ ...f, type: 'suggestion' }))}>💡 Suggestion</button>
                <button className={`sugg-tab ${suggestionForm.type === 'helpdesk' ? 'active' : ''}`} onClick={() => setSuggestionForm(f => ({ ...f, type: 'helpdesk' }))}>🎧 Help Desk</button>
              </div>
              <textarea className="review-textarea" style={{ marginTop: '12px' }} rows={3}
                placeholder={suggestionForm.type === 'suggestion' ? 'e.g. Add a dark mode option...' : 'e.g. How do I cancel a request?'}
                value={suggestionForm.text} onChange={e => setSuggestionForm(f => ({ ...f, text: e.target.value }))} />
              <button className="confirm-btn" style={{ marginTop: '12px', width: 'auto', padding: '10px 24px' }}
                onClick={submitSuggestion} disabled={!suggestionForm.text.trim()}>Submit</button>
            </div>
            <h2 className="section-title" style={{ marginTop: '36px' }}>💡 Suggestions</h2>
            {suggestions.filter(s => s.type === 'suggestion').map(s => (
              <div key={s.id} className="suggestion-item">
                <div className="suggestion-body">
                  <p className="suggestion-text">{s.text}</p>
                  <p className="suggestion-meta">by {s.author} · {s.time}</p>
                </div>
                <button className="upvote-btn" onClick={() => {
                  if (suggestionVotes[s.id]) return;
                  setSuggestions(prev => prev.map(x => x.id === s.id ? { ...x, votes: x.votes + 1 } : x));
                  setSuggestionVotes(prev => ({ ...prev, [s.id]: true }));
                }}>▲ {s.votes}</button>
              </div>
            ))}
            <h2 className="section-title" style={{ marginTop: '36px' }}>🎧 Help Desk</h2>
            {suggestions.filter(s => s.type === 'helpdesk').map(s => (
              <div key={s.id} className="helpdesk-item">
                <p className="helpdesk-question">Q: {s.text}</p>
                <p className="helpdesk-meta">by {s.author} · {s.time}</p>
                {s.answer
                  ? <p className="helpdesk-answer">✅ {s.answer}</p>
                  : <p className="helpdesk-pending">⏳ Awaiting response from support team.</p>}
              </div>
            ))}
          </div>
        )}

        {/* ── PROFILE VIEW ─────────────────────────────────────────────────── */}
        {currentView === 'profile' && (
          <ProfileView
            currentUser={currentUser}
            profile={profile}
            onProfileUpdated={() => fetchProfile(currentUser.id)}
          />
        )}

      </main>

      {/* ── RENTAL CHECKOUT MODAL ────────────────────────────────────────── */}
      {activeModalItem && (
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
              <button className="confirm-btn" onClick={confirmRental}>Confirm Request</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
