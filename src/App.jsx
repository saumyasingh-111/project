import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';
import kurtiImage from './assets/blazer.jpg';
import blazerImage from './assets/kurti.jpg';
import baggyImage from './assets/baggy.jpg';
import cowboyImage from './assets/cowboy.jpg';
import skirtImage from './assets/skirt.jpg';

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

const mockLenders = [
  { id: 'u1', name: 'Aanya Sharma',   hostel: 'Hostel Block B', room: 'Room 214', phone: '+91 98765 43210', avatar: '👩', aura: 340, totalRentals: 18, memberSince: 'Aug 2023' },
  { id: 'u2', name: 'Rohan Mehta',    hostel: 'Hostel Block A', room: 'Room 108', phone: '+91 91234 56789', avatar: '👨', aura: 210, totalRentals: 11, memberSince: 'Jan 2024' },
  { id: 'u3', name: 'Priya Nair',     hostel: 'Hostel Block C', room: 'Room 317', phone: '+91 99887 76655', avatar: '👩', aura: 470, totalRentals: 24, memberSince: 'Jul 2022' },
];

const mockReviewsDB = {
  101: [
    { id: 1, reviewer: 'Simran K.', stars: 5, text: 'Absolutely beautiful kurti, exactly as described. Returned in perfect condition!', date: 'Dec 12, 2024' },
    { id: 2, reviewer: 'Meera R.', stars: 4, text: 'Great quality, fit was a bit snug but overall a wonderful experience.', date: 'Nov 28, 2024' },
  ],
  103: [
    { id: 1, reviewer: 'Arjun P.', stars: 5, text: 'Top-tier jacket, perfect for the cultural night. Will rent again!', date: 'Jan 5, 2025' },
  ],
  201: [
    { id: 1, reviewer: 'Dev S.', stars: 4, text: 'Clean, ironed, and ready to go. Exactly what I needed for placements.', date: 'Dec 20, 2024' },
    { id: 2, reviewer: 'Karan M.', stars: 5, text: 'Super professional lender. Highly recommend.', date: 'Jan 10, 2025' },
  ],
  701: [
    { id: 1, reviewer: 'Nikhil B.', stars: 5, text: 'PS5 was in mint condition. Both controllers worked flawlessly!', date: 'Feb 1, 2025' },
    { id: 2, reviewer: 'Aditya J.', stars: 4, text: 'Great setup. A bit pricey but worth it for the weekend.', date: 'Feb 8, 2025' },
  ],
  801: [
    { id: 1, reviewer: 'Trisha G.', stars: 5, text: 'JBL was a total party starter. Lights worked, bass was amazing!', date: 'Jan 18, 2025' },
  ],
};

const mockEvents = [
  { id: 1, title: "Bollywood Freshers Mixer 🎬", location: "Main Auditorium Lawn", time: "Saturday, 6:00 PM", vibe: "Chic Indo-Western", category: "Social", availableSlots: 45 },
  { id: 2, title: "Pre-Placement Mock Vivas 💼", location: "CS Block Seminar Hall", time: "Monday, 9:00 AM", vibe: "Corporate Chic", category: "Academic", availableSlots: 12 },
  { id: 3, title: "Inter-College Chess Arena ♟️", location: "Student Activity Center", time: "Wednesday, 3:00 PM", vibe: "Smart Casual", category: "Gaming", availableSlots: 8 },
];

const mockRentals = [
  { id: 101, title: "Pastel Chikankari Kurti",              lenderId: 'u1', block: "Hostel Block B", price: 150,  security: 500,  emoji: "✨", category: "Wardrobe", subtext: "Size: M | Cleaned",                    description: "A gorgeous pastel chikankari kurti perfect for festive events. Hand-washed and dry-cleaned after every rental." },
  { id: 103, title: "Indo-Western Fusion Jacket",           lenderId: 'u1', block: "Hostel Block A", price: 200,  security: 800,  emoji: "🧥", category: "Wardrobe", subtext: "Size: L | Premium Fit",                description: "Trendy fusion jacket with a structured fit. Ideal for cultural nights and mixers." },
  { id: 201, title: "Slim-fit Navy Blazer",                 lenderId: 'u2', block: "Hostel Block C", price: 180,  security: 700,  emoji: "👔", category: "Wardrobe", subtext: "Size: L | Ironed",                     description: "A classic navy blazer, freshly ironed and lint-rolled. Placement season must-have." },
  { id: 401, title: "Discrete Mathematics Handwritten Notes",lenderId: 'u2', block: "Hostel Block A", price: 30,  security: 100,  emoji: "📚", category: "Notes",    subtext: "Full Sem | PYQs Marked",             description: "Complete semester notes with PYQs highlighted and important theorems marked. Saved my GPA!" },
  { id: 402, title: "Operating Systems Lecture Registry",   lenderId: 'u3', block: "Hostel Block B", price: 40,  security: 120,  emoji: "📝", category: "Notes",    subtext: "Unit 1-5 | Clear Diagrams",          description: "Well-organized OS notes covering all 5 units with clear diagrams and exam tips." },
  { id: 501, title: "Digital Logic Trainer Kit + Probes",   lenderId: 'u3', block: "Hostel Block C", price: 90,  security: 400,  emoji: "⚡", category: "Tools",    subtext: "IC tester included",                 description: "Full digital logic trainer with probes, IC tester, and breadboard. Great for lab practicals." },
  { id: 502, title: "Engineering Graphics Drafter & Board", lenderId: 'u1', block: "Hostel Block A", price: 50,  security: 200,  emoji: "📐", category: "Tools",    subtext: "Perfect alignment",                  description: "Mini drafter + drawing board set with proper calibration. Ready for your next exam." },
  { id: 601, title: "Electric Induction Cooktop + Pan",     lenderId: 'u2', block: "Hostel Block B", price: 80,  security: 350,  emoji: "🍳", category: "Utensils", subtext: "Auto shut-off | 2000W",              description: "2000W induction cooktop with a non-stick pan. Perfect for late-night Maggi sessions." },
  { id: 602, title: "Maggi Kettle & Serving Bowls Set",     lenderId: 'u3', block: "Hostel Block C", price: 30,  security: 150,  emoji: "🍜", category: "Utensils", subtext: "Cleaned & Ready",                    description: "Electric kettle (1.5L) with two serving bowls. Cleaned and ready to use." },
  { id: 701, title: "PS5 Console + 2 DualSense Controllers",lenderId: 'u3', block: "Hostel Block A", price: 450, security: 3000, emoji: "🎮", category: "Gaming",   subtext: "Pre-loaded with FC26 & Mortal Kombat", description: "Full PS5 setup. Pre-loaded with the latest titles. Both controllers fully charged." },
  { id: 702, title: "Logitech G29 Racing Wheel + Pedals",   lenderId: 'u2', block: "Hostel Block C", price: 300, security: 2000, emoji: "🕹️", category: "Gaming",   subtext: "Desk-clamp ready",                   description: "The G29 racing wheel is desk-clamp ready and compatible with Gran Turismo and F1 games." },
  { id: 801, title: "JBL PartyBox 100 (160W Party Speaker)",lenderId: 'u1', block: "Hostel Block B", price: 350, security: 2500, emoji: "🔊", category: "Speakers", subtext: "Full Battery | RGB Lights",          description: "160W beast with full battery and working RGB lights. The ultimate party speaker." },
  { id: 802, title: "Boat Stone 1200 Portable Speaker",     lenderId: 'u2', block: "Hostel Block A", price: 100, security: 600,  emoji: "📻", category: "Speakers", subtext: "Waterproof | Bass Boost",            description: "Compact, waterproof bluetooth speaker. Perfect for room parties or outdoor hangouts." },
  { id: 901, title: "Gear Bicycle (Hero Sprint 21-Speed)",  lenderId: 'u3', block: "Hostel Block C", price: 60,  security: 800,  emoji: "🚲", category: "Vehicles", subtext: "With Lock & Front Light",            description: "21-speed bicycle with front light and a strong lock. Great for exploring campus." },
  { id: 902, title: "Activa 6G (With Helmet Included)",     lenderId: 'u1', block: "Hostel Block B", price: 400, security: 5000, emoji: "🛵", category: "Vehicles", subtext: "Full Tank | Bring Valid DL",         description: "Full-tank Activa 6G with a helmet. Strictly requires a valid DL. Drive safe!" },
];

const mockSneakers = [
  { id: 'sn1', brand: 'Nike',    model: 'Air Jordan 1 Retro High OG',  size: 'UK 9',  condition: 'DS',       emoji: '👟', startingBid: 8000,  description: 'Deadstock AJ1 Chicago colourway. Never worn, original box included.' },
  { id: 'sn2', brand: 'Adidas',  model: 'Yeezy Boost 350 V2 Zebra',   size: 'UK 8',  condition: 'VNDS',     emoji: '👟', startingBid: 12000, description: 'Very near deadstock, worn twice indoors. Original laces + box.' },
  { id: 'sn3', brand: 'New Balance', model: '550 White Green',         size: 'UK 10', condition: 'Good',     emoji: '👟', startingBid: 4500,  description: 'Minor crease on toe box. All original except insoles replaced.' },
  { id: 'sn4', brand: 'Nike',    model: 'Dunk Low Panda',              size: 'UK 8',  condition: 'DS',       emoji: '👟', startingBid: 6500,  description: 'Brand new Panda Dunks with receipt. Won raffle but not my size.' },
  { id: 'sn5', brand: 'Converse',model: 'Chuck 70 Hi Parchment',       size: 'UK 9',  condition: 'Good',     emoji: '👟', startingBid: 1800,  description: 'Light yellowing on sole edges. Still looks clean on feet.' },
  { id: 'sn6', brand: 'Adidas',  model: 'Samba OG White Black',        size: 'UK 9',  condition: 'VNDS',     emoji: '👟', startingBid: 5500,  description: 'Worn 3 times on grass. Cleaned + reproofed. Original box.' },
];

// ─── CHATBOT KNOWLEDGE BASE ────────────────────────────────────────────────────
const chatKB = [
  { triggers: ['hello','hi','hey','sup'], answer: "Hey! Welcome to CampusAura 👋 Ask me anything about renting, bidding, events, or how the app works!" },
  { triggers: ['rent','how to rent','rental'], answer: "Head to **Rental Marketplace** in the sidebar. Browse items, click one for full details, then hit **Request Rent**. Pick your dates on the calendar and confirm. Your request will appear in **My Requests**!" },
  { triggers: ['bid','sneaker','bidding','sneak'], answer: "Go to **Sneaker Bidding** in the sidebar. Find a pair you like, enter your bid (must beat the current highest), and submit. You'll get a notification if you're outbid or win!" },
  { triggers: ['request','my request','status'], answer: "All your rental requests live in **My Requests**. You can see if they're Pending, Accepted, or Declined. The lender reviews them from their Lender Portal." },
  { triggers: ['lender','portal','toggle'], answer: "Open **Lender Portal** in the sidebar. Every item you own is listed there. Toggle the status to **Rented** when you lend it out — it'll show as unavailable in the marketplace automatically." },
  { triggers: ['notification','notif'], answer: "Check the **Notifications** page (bell icon in the sidebar) for real-time updates. Lenders see incoming rental requests; renters see when their request is accepted or declined." },
  { triggers: ['fitcheck','poll','vote'], answer: "Visit **FitCheck Polls** to vote on outfit options for upcoming campus events. Each poll lasts 24 hours. You earn +10 Aura for every vote cast!" },
  { triggers: ['suggest','suggestion','feedback'], answer: "Got ideas or feedback? Hit **Suggestions** in the sidebar. You can submit feature requests or bug reports, and also ask questions in the Help Desk section." },
  { triggers: ['aura','points'], answer: "Aura Points are your CampusAura reputation score. You earn them by listing items, renting out gear, voting in polls, and leaving reviews. Higher aura = more trusted lender!" },
  { triggers: ['security','deposit'], answer: "Every rental requires a **refundable security deposit**. It's shown clearly on each item's detail page. The deposit is returned when the item comes back in its original condition." },
  { triggers: ['calendar','date','when'], answer: "When you click **Request Rent** on any item, a calendar pops up so you can pick your start and end dates. The total cost is calculated automatically!" },
  { triggers: ['event','host','create event'], answer: "Click **Host an Event** in the sidebar to list a new campus event. Fill in the details, set capacity, and it'll appear on the Explore Events page for everyone to register." },
  { triggers: ['list','asset','sell','upload'], answer: "Go to **List New Asset** to add an item to the marketplace. Fill in title, description, category, price, and security deposit. It goes live instantly!" },
  { triggers: ['help','support'], answer: "You can reach our support team via the **Suggestions & Help Desk** page. Post your question and the team will respond. Or keep chatting with me — I know quite a bit! 😄" },
  { triggers: ['logout','sign out'], answer: "Click the **Logout** button at the bottom of the sidebar to sign out safely." },
];

function getBotReply(msg) {
  const lower = msg.toLowerCase();
  for (const entry of chatKB) {
    if (entry.triggers.some(t => lower.includes(t))) return entry.answer;
  }
  return "Hmm, I'm not sure about that one. Try asking about renting, bidding, events, polls, or notifications — or visit the **Help Desk** page to reach our support team!";
}

// ─── STAR RATING COMPONENT ─────────────────────────────────────────────────────
function StarRating({ value, onChange, readOnly = false }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          className={`star ${star <= (hovered || value) ? 'filled' : ''} ${readOnly ? 'readonly' : ''}`}
          onMouseEnter={() => !readOnly && setHovered(star)}
          onMouseLeave={() => !readOnly && setHovered(0)}
          onClick={() => !readOnly && onChange && onChange(star)}
        >★</span>
      ))}
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {

  // ── Auth state ──────────────────────────────────────────────────────────────
  const [authMode, setAuthMode] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([
    { email: 'demo@campus.in', password: 'demo123', name: 'Demo Student', avatar: '🎓', hostel: 'Hostel Block D', room: 'Room 101' }
  ]);
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', hostel: '', room: '' });
  const [authError, setAuthError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const found = users.find(u => u.email === authForm.email && u.password === authForm.password);
    if (found) { setCurrentUser(found); setAuthError(''); }
    else setAuthError('Invalid email or password.');
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!authForm.name || !authForm.email || !authForm.password) { setAuthError('Please fill all required fields.'); return; }
    if (users.find(u => u.email === authForm.email)) { setAuthError('Email already registered.'); return; }
    const newUser = { ...authForm, avatar: '🎓' };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setAuthError('');
  };

  // ── Navigation ───────────────────────────────────────────────────────────────
  const [currentView, setCurrentView] = useState('events');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ── Events ───────────────────────────────────────────────────────────────────
  const [eventData, setEventData] = useState(mockEvents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVibeFilter, setSelectedVibeFilter] = useState('All');

  // ── Rentals ──────────────────────────────────────────────────────────────────
  const [items, setItems] = useState(mockRentals.map(i => ({ ...i, status: 'available', rentedUntil: null, rentedDays: null })));
  const [selectedRentalCategory, setSelectedRentalCategory] = useState('All');
  const [selectedAsset, setSelectedAsset] = useState(null);

  // ── Reviews ──────────────────────────────────────────────────────────────────
  const [reviews, setReviews] = useState(mockReviewsDB);
  const [reviewForm, setReviewForm] = useState({ stars: 0, text: '' });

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

  // ── Requests ─────────────────────────────────────────────────────────────────
  const [myRequests, setMyRequests] = useState([]);
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [rentalDays, setRentalDays] = useState(1);

  // ── Rental calendar ──────────────────────────────────────────────────────────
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

  // ── Lender portal: accept/decline requests ────────────────────────────────────
  const [allRequests, setAllRequests] = useState([]);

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

  // ── Lender form price ────────────────────────────────────────────────────────
  const [price, setPrice] = useState(0);

  // ── Toggle rental status (lender portal) ─────────────────────────────────────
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

  // ── Fit polls (24h expiry) ────────────────────────────────────────────────────
  const POLL_DURATION_MS = 24 * 60 * 60 * 1000;
  const [fitPollsState, setFitPollsState] = useState([
    {
      id: 1,
      title: "Which fit for the Mixer?",
      createdAt: Date.now(),
      options: [
        { id: 'a', name: 'Kurti',   image: kurtiImage,  vibe: 'Elegant & Traditional', votes: 4 },
        { id: 'b', name: 'Blazer',  image: blazerImage, vibe: 'Sharp & Professional', votes: 7 },
        { id: 'c', name: 'Cowboy',  image: cowboyImage, vibe: 'Cowboy Fit', votes: 2 },
        { id: 'd', name: 'Baggy',   image: baggyImage,  vibe: 'Baggy Fit', votes: 5 },
        { id: 'e', name: 'Skirt',   image: skirtImage,  vibe: 'Elegant', votes: 3 },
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
      p.id === pollId ? {
        ...p,
        options: p.options.map(o => o.id === optionId ? { ...o, votes: o.votes + 1 } : o)
      } : p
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

  // ── Suggestions & Help Desk ───────────────────────────────────────────────────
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

  // ── Chatbot ───────────────────────────────────────────────────────────────────
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { from: 'bot', text: "Hi! I'm AuraBot 🤖 Ask me how to rent, bid on sneakers, use polls, or anything about this app!" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatOpen) chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, chatOpen]);

  const sendChatMessage = () => {
    const msg = chatInput.trim();
    if (!msg) return;
    const userMsg = { from: 'user', text: msg };
    const botReply = { from: 'bot', text: getBotReply(msg) };
    setChatMessages(prev => [...prev, userMsg, botReply]);
    setChatInput('');
  };

  // ── Derived ───────────────────────────────────────────────────────────────────
  const filteredEvents = eventData.filter(ev => {
    const q = searchQuery.toLowerCase();
    return (ev.title.toLowerCase().includes(q) || ev.vibe.toLowerCase().includes(q)) &&
      (selectedVibeFilter === 'All' || ev.category === selectedVibeFilter);
  });

  const filteredRentals = items.filter(item =>
    selectedRentalCategory === 'All' || item.category === selectedRentalCategory
  );

  const handleRegisterEvent = (eventId) => {
    setEventData(prev => prev.map(ev =>
      ev.id === eventId && ev.availableSlots > 0
        ? { ...ev, availableSlots: ev.availableSlots - 1 }
        : ev
    ));
  };

  const avgStars = (itemId) => {
    const r = reviews[itemId];
    if (!r || r.length === 0) return 0;
    return (r.reduce((a, b) => a + b.stars, 0) / r.length).toFixed(1);
  };

  const navigate = (view) => {
    setCurrentView(view);
    setSidebarOpen(false);
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // AUTH SCREEN
  // ─────────────────────────────────────────────────────────────────────────────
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
              <button type="submit" className="auth-submit-btn">{authMode === 'login' ? 'Sign In →' : 'Create Account →'}</button>
              {authMode === 'login' && (
                <p className="auth-hint">Demo: <strong>demo@campus.in</strong> / <strong>demo123</strong></p>
              )}
            </motion.form>
          </AnimatePresence>
        </motion.div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // MAIN DASHBOARD
  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <div className="dashboard-layout">

      {/* ── SIDEBAR OVERLAY (mobile) ──────────────────────────────────────── */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* ── MOBILE TOP BAR ───────────────────────────────────────────────── */}
      <div className="mobile-topbar">
        <button className="hamburger-btn" onClick={() => setSidebarOpen(v => !v)}>
          <span /><span /><span />
        </button>
        <span className="mobile-brand">CampusAura</span>
        <button className="notif-topbar-btn" onClick={() => navigate('notifications')}>
          🔔{unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
        </button>
      </div>

      {/* ── SIDEBAR ───────────────────────────────────────────────────────── */}
      <nav className={`dashboard-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand" style={{ padding: '20px 20px 10px 20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div className="brand-dot" style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#8a8aff' }}></div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#ffffff', margin: '0' }}>CampusAura</h2>
        </div>

        <div className="sidebar-user-card">
          <span className="sidebar-user-avatar">{currentUser.avatar}</span>
          <div>
            <p className="sidebar-user-name">{currentUser.name}</p>
            <p className="sidebar-user-sub">{currentUser.hostel || 'Campus Network'}</p>
          </div>
        </div>

        <div className="nav-menu">
          <p className="sidebar-label">DISCOVER</p>
          <button className={`nav-link ${currentView === 'events' ? 'active' : ''}`} onClick={() => navigate('events')}><span>📅</span> Explore Events</button>
          <button className={`nav-link ${currentView === 'rentals' ? 'active' : ''}`} onClick={() => navigate('rentals')}><span>🛍️</span> Rental Marketplace</button>
          <button className={`nav-link ${currentView === 'sneaker-bids' ? 'active' : ''}`} onClick={() => navigate('sneaker-bids')}><span>👟</span> Sneaker Bidding</button>

          <p className="sidebar-label">CONTRIBUTE</p>
          <button className={`nav-link ${currentView === 'list-event' ? 'active' : ''}`} onClick={() => navigate('list-event')}><span>🎉</span> Host an Event</button>
          <button className={`nav-link ${currentView === 'list-item' ? 'active' : ''}`} onClick={() => navigate('list-item')}><span>➕</span> List New Asset</button>
          <button className={`nav-link ${currentView === 'polls' ? 'active' : ''}`} onClick={() => navigate('polls')}><span>✨</span> FitCheck Polls</button>

          <p className="sidebar-label">ACCOUNT</p>
          <button className={`nav-link ${currentView === 'lender' ? 'active' : ''}`} onClick={() => navigate('lender')}><span>🏪</span> Lender Portal</button>
          <button className={`nav-link ${currentView === 'requests' ? 'active' : ''}`} onClick={() => navigate('requests')}>
            <span>📦</span> My Requests {myRequests.length > 0 && <span className="nav-badge">{myRequests.length}</span>}
          </button>
          <button className={`nav-link ${currentView === 'notifications' ? 'active' : ''}`} onClick={() => navigate('notifications')}>
            <span>🔔</span> Notifications {unreadCount > 0 && <span className="nav-badge">{unreadCount}</span>}
          </button>
          <button className={`nav-link ${currentView === 'suggestions' ? 'active' : ''}`} onClick={() => navigate('suggestions')}><span>💡</span> Suggestions & Help</button>
        </div>

        <div className="sidebar-footer" style={{ padding: '16px 20px', borderTop: '1px solid #1e293b' }}>
          <button className="logout-btn" onClick={() => setCurrentUser(null)}>⏏ Logout</button>
        </div>
      </nav>

      {/* ── MAIN CONTENT ──────────────────────────────────────────────────── */}
      <main className="dashboard-main">

        {/* VIEW: EVENTS */}
        {currentView === 'events' && (
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
            <div className="view-header-row">
              <div className="view-header">
                <h1>Upcoming Campus Events</h1>
                <p>Find what's happening on campus and plan your rentals.</p>
              </div>
              <div className="filter-controls-bar">
                <input type="text" placeholder="🔎 Search event or vibe..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="search-input" />
                <select value={selectedVibeFilter} onChange={e => setSelectedVibeFilter(e.target.value)} className="filter-dropdown">
                  <option value="All">All Categories</option>
                  <option value="Social">Social</option>
                  <option value="Academic">Academic</option>
                  <option value="Gaming">Gaming</option>
                </select>
              </div>
            </div>
            <div className="events-grid">
              {filteredEvents.map(event => (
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
                        navigate('rentals');
                      }}>Essentials</button>
                      <button className="register-event-btn" disabled={event.availableSlots === 0} onClick={() => handleRegisterEvent(event.id)}>Book Tickets</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* VIEW: RENTAL MARKETPLACE */}
        {currentView === 'rentals' && (
          <div className="view-content animate-fade-in">
            <div className="view-header-row unified-marketplace-header">
              <div className="view-header">
                <h1>Campus Rental Marketplace</h1>
                <p>Peer-to-peer asset sharing network across all campus hostel blocks.</p>
              </div>
              <div className="category-pill-container scrollable-pills">
                {[
                  { id: 'All', label: '🚀 All Items' },
                  { id: 'Wardrobe', label: '🧥 Outfits' },
                  { id: 'Notes', label: '📚 Exam Notes' },
                  { id: 'Tools', label: '📐 Lab Tools' },
                  { id: 'Utensils', label: '🍳 Utensils' },
                  { id: 'Gaming', label: '🎮 Gaming' },
                  { id: 'Speakers', label: '🔊 Audio' },
                  { id: 'Vehicles', label: '🛵 Vehicles' },
                ].map(cat => (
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
        )}

        {/* VIEW: ITEM DETAIL PAGE */}
        {currentView === 'item-detail' && selectedAsset && (() => {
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
        })()}

        {/* VIEW: FIT POLLS */}
        {currentView === 'polls' && (
          <div className="view-content animate-fade-in">
            <div className="view-header">
              <h1>FitCheck Polls</h1>
              <p>Vote for the best style. Each poll expires in 24 hours.</p>
            </div>
            <div className="polls-section">
              {fitPollsState.map(poll => {
                const timeLeft = getPollTimeLeft(poll.createdAt);
                const expired = !timeLeft;
                const totalVotes = poll.options.reduce((s, o) => s + o.votes, 0);
                return (
                  <div key={poll.id} className="poll-item">
                    <div className="poll-header-row">
                      <h2 className="poll-title">{poll.title}</h2>
                      <span className={`poll-timer ${expired ? 'expired' : ''}`}>
                        {expired ? '🔒 Poll Closed' : `⏱ ${timeLeft}`}
                      </span>
                    </div>
                    <div className="poll-grid-three">
                      {poll.options.map(option => {
                        const pct = totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;
                        const voted = pollVotes[poll.id] === option.id;
                        return (
                          <div key={option.id} className={`poll-option-card ${voted ? 'voted' : ''} ${expired ? 'poll-expired-card' : ''}`}
                            onClick={() => !expired && castVote(poll.id, option.id)}>
                            <div className="poll-image-container">
                              <img src={option.image} alt={option.name} className="poll-image" />
                              <div className="poll-overlay"></div>
                              <div className="vibe-text"><h3>VIBE CHECK</h3><p>{option.vibe}</p></div>
                            </div>
                            <div className="poll-content">
                              <div className="card-labels">
                                <span className="style-tag">STYLE VOTE</span>
                                <span className="aura-tag">+10 AURA</span>
                              </div>
                              <h3>{option.name}</h3>
                              {(pollVotes[poll.id] || expired) && (
                                <div className="vote-bar-wrap">
                                  <div className="vote-bar-fill" style={{ width: `${pct}%` }}></div>
                                  <span className="vote-bar-label">{pct}% ({option.votes})</span>
                                </div>
                              )}
                              <button className={`confirm-btn ${voted ? 'voted-btn' : ''}`} disabled={expired}>
                                {expired ? (voted ? '✓ Your Vote' : `${pct}%`) : (voted ? '✓ Voted!' : `Vote for ${option.name}`)}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW: MY REQUESTS */}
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
                  <span className="request-emoji">{req.emoji}</span>
                  <div>
                    <p className="request-title">{req.title}</p>
                    <p className="request-meta">{req.block} · {req.rentalDays || 1} day(s) · ₹{req.price * (req.rentalDays || 1)}</p>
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

        {/* VIEW: LENDER PORTAL */}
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
                      <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#f59e0b' }}>Returns: {item.rentedUntil}</p>
                    )}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className={`status-pill ${item.status === 'rented' ? 'status-rented' : 'status-available'}`}>
                    {item.status === 'rented' ? '🔴 Rented Out' : '🟢 Available'}
                  </span>
                  <button onClick={() => toggleStatus(item.id, item.status === 'available' ? 3 : null)} className="toggle-btn">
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
                  <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>Requested by: {req.requesterName} · {req.rentalDays} day(s)</p>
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

        {/* VIEW: NOTIFICATIONS */}
        {currentView === 'notifications' && (
          <div className="view-content animate-fade-in">
            <div className="view-header-row" style={{ marginBottom: '24px' }}>
              <div className="view-header">
                <h1>Notifications</h1>
                <p>Stay up to date with your requests and activity.</p>
              </div>
              {unreadCount > 0 && (
                <button className="toggle-btn" onClick={markAllRead}>Mark all as read</button>
              )}
            </div>
            {notifications.filter(n => n.forUser === 'all' || n.forUser === currentUser?.email).length === 0 && (
              <div className="empty-state"><span>🔔</span><p>No notifications yet.</p></div>
            )}
            {notifications.filter(n => n.forUser === 'all' || n.forUser === currentUser?.email).map(n => (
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

        {/* VIEW: SNEAKER BIDDING */}
        {currentView === 'sneaker-bids' && (
          <div className="view-content animate-fade-in">
            <div className="view-header" style={{ marginBottom: '28px' }}>
              <h1>Sneaker Bidding</h1>
              <p>Bid on rare and limited sneakers listed by campus students.</p>
            </div>
            <div className="sneaker-grid">
              {sneakers.map(sn => (
                <div key={sn.id} className="sneaker-card">
                  <div className="sneaker-thumb">
                    <span style={{ fontSize: '64px' }}>👟</span>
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
                        <p className="bid-amount">₹{sn.currentBid.toLocaleString()}</p>
                        {sn.topBidder && <p className="bid-leader">🏆 {sn.topBidder}</p>}
                      </div>
                      <div className="bid-input-group">
                        <input
                          type="number"
                          className="bid-input-field"
                          placeholder={`> ₹${sn.currentBid}`}
                          value={bidAmounts[sn.id] || ''}
                          onChange={e => setBidAmounts(prev => ({ ...prev, [sn.id]: e.target.value }))}
                          onKeyDown={e => e.key === 'Enter' && placeBid(sn.id)}
                        />
                        <button className="confirm-btn" style={{ padding: '8px 16px', fontSize: '13px' }} onClick={() => placeBid(sn.id)}>
                          Place Bid
                        </button>
                      </div>
                    </div>
                    {sn.bids.length > 0 && (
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
          </div>
        )}

        {/* VIEW: SUGGESTIONS & HELP DESK */}
        {currentView === 'suggestions' && (
          <div className="view-content animate-fade-in">
            <div className="view-header" style={{ marginBottom: '28px' }}>
              <h1>Suggestions & Help Desk</h1>
              <p>Suggest new features, report issues, or ask the support team a question.</p>
            </div>

            {/* Submit form */}
            <div className="suggestion-form-box">
              <h3>Submit a Suggestion or Question</h3>
              <div className="sugg-type-tabs">
                <button className={`sugg-tab ${suggestionForm.type === 'suggestion' ? 'active' : ''}`} onClick={() => setSuggestionForm(f => ({ ...f, type: 'suggestion' }))}>💡 Suggestion</button>
                <button className={`sugg-tab ${suggestionForm.type === 'helpdesk' ? 'active' : ''}`} onClick={() => setSuggestionForm(f => ({ ...f, type: 'helpdesk' }))}>🎧 Help Desk</button>
              </div>
              <textarea
                className="review-textarea"
                style={{ marginTop: '12px' }}
                rows={3}
                placeholder={suggestionForm.type === 'suggestion' ? 'e.g. Add a dark mode option...' : 'e.g. How do I cancel a request?'}
                value={suggestionForm.text}
                onChange={e => setSuggestionForm(f => ({ ...f, text: e.target.value }))}
              />
              <button className="confirm-btn" style={{ marginTop: '12px', width: 'auto', padding: '10px 24px' }} onClick={submitSuggestion} disabled={!suggestionForm.text.trim()}>
                Submit
              </button>
            </div>

            {/* Suggestions list */}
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
                }}>
                  ▲ {s.votes}
                </button>
              </div>
            ))}

            {/* Help desk */}
            <h2 className="section-title" style={{ marginTop: '36px' }}>🎧 Help Desk</h2>
            {suggestions.filter(s => s.type === 'helpdesk').map(s => (
              <div key={s.id} className="helpdesk-item">
                <p className="helpdesk-question">Q: {s.text}</p>
                <p className="helpdesk-meta">by {s.author} · {s.time}</p>
                {s.answer ? (
                  <p className="helpdesk-answer">✅ {s.answer}</p>
                ) : (
                  <p className="helpdesk-pending">⏳ Awaiting response from support team.</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* VIEW: HOST AN EVENT */}
        {currentView === 'list-event' && (
          <div className="view-content">
            <h1>Host an Event</h1>
            <form className="lender-form" onSubmit={e => e.preventDefault()}>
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

        {/* VIEW: LIST NEW ASSET */}
        {currentView === 'list-item' && (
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
        )}

      </main>

      {/* ── RENTAL CHECKOUT MODAL (with calendar) ─────────────────────────── */}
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
              <button className="confirm-btn" onClick={() => {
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
                setMyRequests(prev => [...prev, newReq]);
                setAllRequests(prev => [...prev, newReq]);
                addNotification(`New rental request for "${activeModalItem.title}" from ${currentUser.name}`, 'lender', 'all');
                addNotification(`Your request for "${activeModalItem.title}" is pending approval.`, 'renter', currentUser.email);
                setActiveModalItem(null);
                setRentalDays(1);
                navigate('requests');
              }}>Confirm Request</button>
            </div>
          </div>
        </div>
      )}

      {/* ── AURABOT CHATBOX ───────────────────────────────────────────────── */}
      <div className="chatbot-fab-wrap">
        <AnimatePresence>
          {chatOpen && (
            <motion.div className="chatbot-window" initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} transition={{ duration: 0.2 }}>
              <div className="chatbot-header">
                <div>
                  <p className="chatbot-title">AuraBot</p>
                  <p className="chatbot-subtitle">Ask me anything about CampusAura</p>
                </div>
                <button className="chatbot-close" onClick={() => setChatOpen(false)}>✕</button>
              </div>
              <div className="chatbot-messages">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`chat-bubble ${msg.from === 'user' ? 'bubble-user' : 'bubble-bot'}`}>
                    {msg.text.split('**').map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
              <div className="chatbot-input-row">
                <input className="chatbot-input" placeholder="Type a message..." value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendChatMessage()} />
                <button className="chatbot-send" onClick={sendChatMessage}>➤</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <button className="chatbot-fab" onClick={() => setChatOpen(v => !v)} title="AuraBot">
          {chatOpen ? '✕' : '💬'}
        </button>
      </div>

    </div>
  );
}
