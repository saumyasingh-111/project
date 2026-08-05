// ─── MOCK DATA ────────────────────────────────────────────────────────────────

export const mockLenders = [
  { id: 'u1', name: 'Aanya Sharma',   hostel: 'Hostel Block B', room: 'Room 214', phone: '+91 98765 43210', avatar: '👩', aura: 340, totalRentals: 18, memberSince: 'Aug 2023' },
  { id: 'u2', name: 'Rohan Mehta',    hostel: 'Hostel Block A', room: 'Room 108', phone: '+91 91234 56789', avatar: '👨', aura: 210, totalRentals: 11, memberSince: 'Jan 2024' },
  { id: 'u3', name: 'Priya Nair',     hostel: 'Hostel Block C', room: 'Room 317', phone: '+91 99887 76655', avatar: '👩', aura: 470, totalRentals: 24, memberSince: 'Jul 2022' },
];

export const mockReviewsDB = {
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

export const mockEvents = [
  { id: 1, title: "Bollywood Freshers Mixer 🎬", location: "Main Auditorium Lawn", time: "Saturday, 6:00 PM", vibe: "Chic Indo-Western", category: "Social", availableSlots: 45 },
  { id: 2, title: "Pre-Placement Mock Vivas 💼", location: "CS Block Seminar Hall", time: "Monday, 9:00 AM", vibe: "Corporate Chic", category: "Academic", availableSlots: 12 },
  { id: 3, title: "Inter-College Chess Arena ♟️", location: "Student Activity Center", time: "Wednesday, 3:00 PM", vibe: "Smart Casual", category: "Gaming", availableSlots: 8 },
];

export const mockRentals = [
  { id: 101, title: "Pastel Chikankari Kurti",               lenderId: 'u1', block: "Hostel Block B", price: 150,  security: 500,  emoji: "✨", category: "Wardrobe", subtext: "Size: M | Cleaned",                    description: "A gorgeous pastel chikankari kurti perfect for festive events. Hand-washed and dry-cleaned after every rental." },
  { id: 103, title: "Indo-Western Fusion Jacket",            lenderId: 'u1', block: "Hostel Block A", price: 200,  security: 800,  emoji: "🧥", category: "Wardrobe", subtext: "Size: L | Premium Fit",                description: "Trendy fusion jacket with a structured fit. Ideal for cultural nights and mixers." },
  { id: 201, title: "Slim-fit Navy Blazer",                  lenderId: 'u2', block: "Hostel Block C", price: 180,  security: 700,  emoji: "👔", category: "Wardrobe", subtext: "Size: L | Ironed",                     description: "A classic navy blazer, freshly ironed and lint-rolled. Placement season must-have." },
  { id: 401, title: "Discrete Mathematics Handwritten Notes", lenderId: 'u2', block: "Hostel Block A", price: 30,  security: 100,  emoji: "📚", category: "Notes",    subtext: "Full Sem | PYQs Marked",             description: "Complete semester notes with PYQs highlighted and important theorems marked. Saved my GPA!" },
  { id: 402, title: "Operating Systems Lecture Registry",    lenderId: 'u3', block: "Hostel Block B", price: 40,  security: 120,  emoji: "📝", category: "Notes",    subtext: "Unit 1-5 | Clear Diagrams",          description: "Well-organized OS notes covering all 5 units with clear diagrams and exam tips." },
  { id: 501, title: "Digital Logic Trainer Kit + Probes",    lenderId: 'u3', block: "Hostel Block C", price: 90,  security: 400,  emoji: "⚡", category: "Tools",    subtext: "IC tester included",                 description: "Full digital logic trainer with probes, IC tester, and breadboard. Great for lab practicals." },
  { id: 502, title: "Engineering Graphics Drafter & Board",  lenderId: 'u1', block: "Hostel Block A", price: 50,  security: 200,  emoji: "📐", category: "Tools",    subtext: "Perfect alignment",                  description: "Mini drafter + drawing board set with proper calibration. Ready for your next exam." },
  { id: 601, title: "Electric Induction Cooktop + Pan",      lenderId: 'u2', block: "Hostel Block B", price: 80,  security: 350,  emoji: "🍳", category: "Utensils", subtext: "Auto shut-off | 2000W",              description: "2000W induction cooktop with a non-stick pan. Perfect for late-night Maggi sessions." },
  { id: 602, title: "Maggi Kettle & Serving Bowls Set",      lenderId: 'u3', block: "Hostel Block C", price: 30,  security: 150,  emoji: "🍜", category: "Utensils", subtext: "Cleaned & Ready",                    description: "Electric kettle (1.5L) with two serving bowls. Cleaned and ready to use." },
  { id: 701, title: "PS5 Console + 2 DualSense Controllers", lenderId: 'u3', block: "Hostel Block A", price: 450, security: 3000, emoji: "🎮", category: "Gaming",   subtext: "Pre-loaded with FC26 & Mortal Kombat", description: "Full PS5 setup. Pre-loaded with the latest titles. Both controllers fully charged." },
  { id: 702, title: "Logitech G29 Racing Wheel + Pedals",    lenderId: 'u2', block: "Hostel Block C", price: 300, security: 2000, emoji: "🕹️", category: "Gaming",   subtext: "Desk-clamp ready",                   description: "The G29 racing wheel is desk-clamp ready and compatible with Gran Turismo and F1 games." },
  { id: 801, title: "JBL PartyBox 100 (160W Party Speaker)", lenderId: 'u1', block: "Hostel Block B", price: 350, security: 2500, emoji: "🔊", category: "Speakers", subtext: "Full Battery | RGB Lights",          description: "160W beast with full battery and working RGB lights. The ultimate party speaker." },
  { id: 802, title: "Boat Stone 1200 Portable Speaker",      lenderId: 'u2', block: "Hostel Block A", price: 100, security: 600,  emoji: "📻", category: "Speakers", subtext: "Waterproof | Bass Boost",            description: "Compact, waterproof bluetooth speaker. Perfect for room parties or outdoor hangouts." },
  { id: 901, title: "Gear Bicycle (Hero Sprint 21-Speed)",   lenderId: 'u3', block: "Hostel Block C", price: 60,  security: 800,  emoji: "🚲", category: "Vehicles", subtext: "With Lock & Front Light",            description: "21-speed bicycle with front light and a strong lock. Great for exploring campus." },
  { id: 902, title: "Activa 6G (With Helmet Included)",      lenderId: 'u1', block: "Hostel Block B", price: 400, security: 5000, emoji: "🛵", category: "Vehicles", subtext: "Full Tank | Bring Valid DL",         description: "Full-tank Activa 6G with a helmet. Strictly requires a valid DL. Drive safe!" },
];

export const mockSneakers = [
  { id: 'sn1', brand: 'Nike',       model: 'Air Jordan 1 Retro High OG', size: 'UK 9',  condition: 'DS',   emoji: '👟', startingBid: 8000,  description: 'Deadstock AJ1 Chicago colourway. Never worn, original box included.' },
  { id: 'sn2', brand: 'Adidas',     model: 'Yeezy Boost 350 V2 Zebra',   size: 'UK 8',  condition: 'VNDS', emoji: '👟', startingBid: 12000, description: 'Very near deadstock, worn twice indoors. Original laces + box.' },
  { id: 'sn3', brand: 'New Balance', model: '550 White Green',            size: 'UK 10', condition: 'Good', emoji: '👟', startingBid: 4500,  description: 'Minor crease on toe box. All original except insoles replaced.' },
  { id: 'sn4', brand: 'Nike',       model: 'Dunk Low Panda',              size: 'UK 8',  condition: 'DS',   emoji: '👟', startingBid: 6500,  description: 'Brand new Panda Dunks with receipt. Won raffle but not my size.' },
  { id: 'sn5', brand: 'Converse',   model: 'Chuck 70 Hi Parchment',       size: 'UK 9',  condition: 'Good', emoji: '👟', startingBid: 1800,  description: 'Light yellowing on sole edges. Still looks clean on feet.' },
  { id: 'sn6', brand: 'Adidas',     model: 'Samba OG White Black',        size: 'UK 9',  condition: 'VNDS', emoji: '👟', startingBid: 5500,  description: 'Worn 3 times on grass. Cleaned + reproofed. Original box.' },
];

// ─── CHATBOT KNOWLEDGE BASE ────────────────────────────────────────────────────
export const chatKB = [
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

export function getBotReply(msg) {
  const lower = msg.toLowerCase();
  for (const entry of chatKB) {
    if (entry.triggers.some(t => lower.includes(t))) return entry.answer;
  }
  return "Hmm, I'm not sure about that one. Try asking about renting, bidding, events, polls, or notifications — or visit the **Help Desk** page to reach our support team!";
}
