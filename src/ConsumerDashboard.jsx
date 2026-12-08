import React, { useState, useMemo } from 'react';
import { MARKETPLACE_PRODUCTS, PINCODE_DIRECTORY } from './marketplaceData';
import './consumerDashboard.css';

export const INITIAL_CONSUMER_ORDERS = [
  {
    id: 'CS-894210',
    date: 'Today, 08:15 AM',
    period: '30d',
    status: 'Out for Delivery',
    statusType: 'transit',
    slot: 'Today, 4:00 PM – 6:00 PM',
    shipTo: 'Karthik Sundaram · Anna Nagar, Chennai',
    pincode: '600001',
    hub: 'Koyambedu Wholesale Hub',
    paymentMethod: 'UPI (karthik.s@okicici)',
    courier: 'Aravind K. · EV Van #TN-09-CS14',
    deliveryOtp: '4829',
    totalPaid: 184,
    retailMrp: 262,
    savings: 78,
    farmerPayout: 142,
    stepIndex: 3, // 0: Harvested, 1: Assay, 2: Hub Dispatched, 3: Out for Delivery
    items: [
      {
        productId: 'organic-tomatoes',
        name: 'Organic Tomatoes',
        variantLabel: '2 kg',
        qty: 1,
        price: 80,
        farm: 'Green Valley Farm',
        farmLocation: 'Pollachi Belt, Coimbatore',
        batchId: 'CS-TOM-2611-042',
        image: '/products/tomato.avif',
      },
      {
        productId: 'daily-sabzi-box',
        name: 'Daily Sabzi Farm Basket',
        variantLabel: 'Standard Box',
        qty: 1,
        price: 104,
        farm: 'Green Valley Farm',
        farmLocation: 'Pollachi & Nilgiri Farms',
        batchId: 'CS-BOX-2611-910',
        image: '/products/potato.avif',
      },
    ],
    timeline: [
      { time: '05:30 AM', label: 'Harvested at Pollachi Farm Plot #4', done: true },
      { time: '07:10 AM', label: 'Grade-A Sorting & Residue-Free Assay Passed', done: true },
      { time: '11:45 AM', label: 'Chilled Crate Dispatched from Koyambedu Hub', done: true },
      { time: '03:20 PM', label: 'Out for Delivery to Anna Nagar (ETA 4:00–6:00 PM)', done: false, current: true },
    ],
  },
  {
    id: 'CS-889104',
    date: '3 days ago',
    period: '30d',
    status: 'Delivered',
    statusType: 'delivered',
    slot: 'Delivered on time · 5:10 PM',
    shipTo: 'Karthik Sundaram · Anna Nagar, Chennai',
    pincode: '600001',
    hub: 'Koyambedu Wholesale Hub',
    paymentMethod: 'CropSync Wallet + UPI',
    courier: 'Prakash R. · Cold-Chain Rider',
    deliveryOtp: '1904',
    totalPaid: 162,
    retailMrp: 228,
    savings: 66,
    farmerPayout: 126,
    stepIndex: 4,
    rated: 5,
    items: [
      {
        productId: 'red-onions',
        name: 'Red Onions',
        variantLabel: '2 kg',
        qty: 1,
        price: 57,
        farm: 'Perambalur Farmers',
        farmLocation: 'Perambalur Curing Belt',
        batchId: 'CS-ONI-2611-007',
        image: '/products/onion.avif',
      },
      {
        productId: 'fresh-carrots',
        name: 'Fresh Carrots',
        variantLabel: '1 kg',
        qty: 1,
        price: 38,
        farm: 'Ooty Farm Co-op',
        farmLocation: 'Ketti Valley, Nilgiris',
        batchId: 'CS-CAR-2611-081',
        image: '/products/carrot.avif',
      },
      {
        productId: 'green-chilli',
        name: 'Green Chilli',
        variantLabel: '500 g',
        qty: 1,
        price: 35,
        farm: 'Theni Valley Farms',
        farmLocation: 'Cumbum Valley, Theni',
        batchId: 'CS-CHI-2611-053',
        image: '/products/chilli.avif',
      },
    ],
    timeline: [
      { time: '05:45 AM', label: 'Harvested & Cured at Perambalur & Nilgiri Hubs', done: true },
      { time: '09:15 AM', label: 'Packed in Ventilated Kraft Crate', done: true },
      { time: '02:00 PM', label: 'Arrived at Koyambedu Cold Chain Gate', done: true },
      { time: '05:10 PM', label: 'Delivered & Verified with OTP', done: true },
    ],
  },
  {
    id: 'CS-881450',
    date: '11 days ago',
    period: '30d',
    status: 'Delivered',
    statusType: 'delivered',
    slot: 'Delivered on time · 4:42 PM',
    shipTo: 'Karthik Sundaram · Tidel Park, Chennai',
    pincode: '600001',
    hub: 'Koyambedu Wholesale Hub',
    paymentMethod: 'RuPay Card •••• 4821',
    courier: 'Senthil M.',
    deliveryOtp: '7741',
    totalPaid: 192,
    retailMrp: 288,
    savings: 96,
    farmerPayout: 150,
    stepIndex: 4,
    items: [
      {
        productId: 'kitchen-essentials-trio',
        name: 'Cooking Essentials Trio',
        variantLabel: '3 kg Combo',
        qty: 2,
        price: 192,
        farm: 'Kisan Collective',
        farmLocation: 'Ottanchatram, Dindigul',
        batchId: 'CS-TRI-2610-304',
        image: '/products/potato.avif',
      },
    ],
    timeline: [
      { time: '06:00 AM', label: 'Sourced from Dindigul Kisan Collective', done: true },
      { time: '10:30 AM', label: 'Quality & Moisture Graded', done: true },
      { time: '04:42 PM', label: 'Delivered to Tidel Park Reception', done: true },
    ],
  },
  {
    id: 'CS-865309',
    date: 'Last month',
    period: '90d',
    status: 'Delivered',
    statusType: 'delivered',
    slot: 'Delivered on time · 6:05 PM',
    shipTo: 'Parents Home · RS Puram, Coimbatore',
    pincode: '641001',
    hub: 'Mettupalayam Market Yard',
    paymentMethod: 'UPI (karthik.s@okicici)',
    courier: 'Vignesh B.',
    deliveryOtp: '3318',
    totalPaid: 127,
    retailMrp: 176,
    savings: 49,
    farmerPayout: 99,
    stepIndex: 4,
    rated: 5,
    items: [
      {
        productId: 'farm-cabbage',
        name: 'Farm Cabbage',
        variantLabel: '1 kg',
        qty: 1,
        price: 35,
        farm: 'Nilgiri Greens',
        farmLocation: 'Kotagiri, Nilgiris',
        batchId: 'CS-CAB-2610-019',
        image: '/products/cabbage.avif',
      },
      {
        productId: 'ladies-finger',
        name: 'Ladies Finger',
        variantLabel: '1 kg',
        qty: 1,
        price: 48,
        farm: 'Green Valley Farm',
        farmLocation: 'Pollachi Belt, Coimbatore',
        batchId: 'CS-LAD-2610-062',
        image: '/products/tomato.avif',
      },
      {
        productId: 'purple-brinjal',
        name: 'Purple Brinjal',
        variantLabel: '1 kg',
        qty: 1,
        price: 44,
        farm: 'Theni Valley Farms',
        farmLocation: 'Cumbum Valley, Theni',
        batchId: 'CS-BRI-2610-044',
        image: '/products/tomato.avif',
      },
    ],
    timeline: [
      { time: '05:20 AM', label: 'Morning Harvest across Nilgiris & Pollachi', done: true },
      { time: '01:10 PM', label: 'Sorted at Mettupalayam Market Yard', done: true },
      { time: '06:05 PM', label: 'Delivered in Coimbatore', done: true },
    ],
  },
];

const INITIAL_SUBSCRIPTIONS = [
  {
    id: 'sub-1',
    productId: 'organic-tomatoes',
    name: 'Organic Tomatoes',
    farm: 'Green Valley Farm · Pollachi',
    variantLabel: '2 kg',
    price: 76, // 5% refill discount
    qty: 1,
    frequency: 'Every Tuesday & Friday',
    nextDate: 'Friday, 4:00 PM – 6:00 PM',
    active: true,
    image: '/products/tomato.avif',
  },
  {
    id: 'sub-2',
    productId: 'daily-sabzi-box',
    name: 'Daily Sabzi Farm Basket',
    farm: 'Green Valley Farm · Pollachi',
    variantLabel: 'Weekly Family Crate',
    price: 142,
    qty: 1,
    frequency: 'Weekly (Mondays)',
    nextDate: 'Monday, 7:00 AM – 10:00 AM',
    active: true,
    image: '/products/potato.avif',
  },
  {
    id: 'sub-3',
    productId: 'fresh-carrots',
    name: 'Fresh Carrots',
    farm: 'Ooty Farm Co-op · Nilgiris',
    variantLabel: '1 kg',
    price: 36,
    qty: 1,
    frequency: 'Bi-Weekly',
    nextDate: 'Paused for this week',
    active: false,
    image: '/products/carrot.avif',
  },
];

const INITIAL_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Home',
    fullName: 'Karthik Sundaram',
    phone: '+91 98402 51890',
    street: 'No. 42, 2nd Main Road, Anna Nagar West',
    landmark: 'Near Tower Park Metro Gate 2',
    city: 'Chennai',
    pincode: '600001',
    instructions: 'Ring bell once; leave kraft crate on shoe rack if unavailable.',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Work',
    fullName: 'Karthik Sundaram',
    phone: '+91 98402 51890',
    street: 'Tower B, 5th Floor, Tidel Park, Taramani',
    landmark: 'IT Corridor Security Desk',
    city: 'Chennai',
    pincode: '600001',
    instructions: 'Call on arrival at Gate 3 reception.',
    isDefault: false,
  },
  {
    id: 'addr-3',
    label: 'Parents',
    fullName: 'Sundaram & Lakshmi',
    phone: '+91 94431 78210',
    street: '18, DB Road Extension, RS Puram',
    landmark: 'Opposite Gandhi Park',
    city: 'Coimbatore',
    pincode: '641001',
    instructions: 'Morning 7–10 AM slot preferred.',
    isDefault: false,
  },
];

const INITIAL_PAYMENTS = [
  { id: 'pay-1', type: 'UPI', label: 'karthik.s@okicici', sub: 'Google Pay · Instant Cashback Eligible', primary: true },
  { id: 'pay-2', type: 'UPI', label: 'karthik@ybl', sub: 'PhonePe UPI', primary: false },
  { id: 'pay-3', type: 'Card', label: 'RuPay Platinum •••• 4821', sub: 'Expires 09/28 · Auto-applied 10% FARM10', primary: false },
];

const INITIAL_LEDGER = [
  { id: 'l1', title: 'FARM10 Cashback · Order #CS-894210', date: 'Today', amount: '+₹20', credit: true },
  { id: 'l2', title: 'Kraft Crate Return Bonus (3 crates)', date: '3 days ago', amount: '+₹45', credit: true },
  { id: 'l3', title: 'Wallet Partial Pay · Order #CS-889104', date: '3 days ago', amount: '−₹40', credit: false },
  { id: 'l4', title: 'Harvest Circle Joining Credit', date: 'Last month', amount: '+₹220', credit: true },
];

const MONTHLY_SAVINGS_BARS = [
  { month: 'Jul', saved: 420 },
  { month: 'Aug', saved: 510 },
  { month: 'Sep', saved: 590 },
  { month: 'Oct', saved: 640 },
  { month: 'Nov', saved: 684 },
  { month: 'Dec', saved: 745 },
];

export default function ConsumerDashboard({
  go,
  goMarketplace,
  cart = [],
  wishlist = [],
  toggleWishlist,
  pincode = '600001',
  setPincode,
  addProduct,
  openProductById,
  showToast,
  orders = INITIAL_CONSUMER_ORDERS,
  setOrders,
}) {
  const [activeTab, setActiveTab] = useState('overview');

  // Orders interactive state
  const [orderFilter, setOrderFilter] = useState('all');
  const [orderPeriod, setOrderPeriod] = useState('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [expandedTrackId, setExpandedTrackId] = useState('CS-894210');
  const [invoiceOrder, setInvoiceOrder] = useState(null);
  const [passportData, setPassportData] = useState(null);
  const [ratingOrder, setRatingOrder] = useState(null);
  const [ratingStars, setRatingStars] = useState(5);
  const [ratingNote, setRatingNote] = useState('');

  // Subscriptions state
  const [subscriptions, setSubscriptions] = useState(INITIAL_SUBSCRIPTIONS);

  // Wishlist price alert toggles
  const [priceAlerts, setPriceAlerts] = useState({ 'organic-tomatoes': true, 'fresh-carrots': true });

  // Addresses state
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [addingAddress, setAddingAddress] = useState(false);
  const [addrForm, setAddrForm] = useState({
    label: 'Home',
    fullName: 'Karthik Sundaram',
    phone: '+91 98402 51890',
    street: '',
    landmark: '',
    city: 'Chennai',
    pincode: '600001',
    instructions: '',
  });

  // Wallet & UPI state
  const [walletBalance, setWalletBalance] = useState(245);
  const [harvestPoints, setHarvestPoints] = useState(1240);
  const [payments, setPayments] = useState(INITIAL_PAYMENTS);
  const [ledger, setLedger] = useState(INITIAL_LEDGER);
  const [newUpi, setNewUpi] = useState('');

  // Profile & Support state
  const [profile, setProfile] = useState({
    name: 'Karthik Sundaram',
    email: 'karthik.sundaram@example.com',
    phone: '+91 98402 51890',
    language: 'English',
    organicFirst: true,
    kraftCrates: true,
    whatsappAlerts: true,
    priceDropSms: false,
  });
  const [ticketOrder, setTicketOrder] = useState(orders[0]?.id || 'CS-894210');
  const [ticketIssue, setTicketIssue] = useState('Quality / Freshness Check');
  const [ticketNote, setTicketNote] = useState('');
  const [tickets, setTickets] = useState([
    {
      id: 'TK-2041',
      orderId: 'CS-881450',
      issue: 'Eco Kraft Crate Pickup',
      status: 'Resolved · +₹45 Wallet Credit',
      date: '10 days ago',
    },
  ]);

  const pinInfo = PINCODE_DIRECTORY[pincode] || {
    city: 'Chennai',
    hub: 'Koyambedu Wholesale Hub',
    eta: 'Today, 4 PM – 8 PM',
  };

  const cartCount = cart.reduce((sum, i) => sum + (i.qty || 1), 0);

  const liveOrder = useMemo(
    () => orders.find((o) => o.statusType === 'transit') || orders[0],
    [orders]
  );

  const totalSavings = useMemo(() => {
    const basePreviousSavings = 3191;
    const ordersSavings = orders.reduce((s, o) => s + (o.savings || 0), 0);
    return basePreviousSavings + ordersSavings;
  }, [orders]);

  const activeSubCount = subscriptions.filter((s) => s.active).length;

  const wishlistProducts = useMemo(
    () => MARKETPLACE_PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const buyAgainProducts = useMemo(() => MARKETPLACE_PRODUCTS.slice(0, 4), []);

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => {
      if (orderFilter !== 'all' && o.statusType !== orderFilter) return false;
      if (orderPeriod === '30d' && o.period === '90d') return false;
      if (q) {
        const hitId = o.id.toLowerCase().includes(q);
        const hitItem = o.items.some(
          (it) =>
            it.name.toLowerCase().includes(q) ||
            it.farm.toLowerCase().includes(q)
        );
        if (!hitId && !hitItem) return false;
      }
      return true;
    });
  }, [orders, orderFilter, orderPeriod, orderSearch]);

  const handleReorderOrder = (order) => {
    let added = 0;
    order.items.forEach((item) => {
      const prod = MARKETPLACE_PRODUCTS.find((p) => p.id === item.productId);
      if (prod && addProduct) {
        const vIdx = Math.max(
          0,
          prod.variants.findIndex((v) => v.label === item.variantLabel)
        );
        addProduct(prod, vIdx, item.qty || 1);
        added += item.qty || 1;
      }
    });
    if (added > 0) {
      showToast?.(`Added ${added} item(s) from #${order.id} to your basket`);
    }
  };

  const handleRequestReplacement = (orderId) => {
    if (!setOrders) return;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'Instant Replacement Scheduled',
              statusType: 'replacement',
              slot: 'Tomorrow Morning, 7:00 AM – 9:30 AM (Zero Cost)',
            }
          : o
      )
    );
    showToast?.(`Freshness replacement booked for #${orderId} — Free tomorrow AM slot`);
  };

  const handleSubmitRating = (e) => {
    e.preventDefault();
    if (!ratingOrder) return;
    setOrders?.((prev) =>
      prev.map((o) => (o.id === ratingOrder.id ? { ...o, rated: ratingStars } : o))
    );
    showToast?.(`Thanks for rating #${ratingOrder.id} (${ratingStars} ★)! Shared directly with the farm.`);
    setRatingOrder(null);
    setRatingNote('');
  };

  const handleToggleSubscription = (id) => {
    setSubscriptions((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const nextActive = !s.active;
        showToast?.(nextActive ? `${s.name} weekly refill resumed` : `${s.name} refill paused`);
        return {
          ...s,
          active: nextActive,
          nextDate: nextActive ? 'Next Scheduled Morning Slot' : 'Paused by customer',
        };
      })
    );
  };

  const handleUpdateSubField = (id, field, val) => {
    setSubscriptions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: val } : s))
    );
  };

  const handleSkipNextDelivery = (id) => {
    setSubscriptions((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, nextDate: 'Skipped upcoming slot · Resumes next cycle' } : s
      )
    );
    showToast?.('Upcoming delivery skipped — no charge applied');
  };

  const handleSetDefaultAddress = (addr) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === addr.id }))
    );
    if (PINCODE_DIRECTORY[addr.pincode]) {
      setPincode?.(addr.pincode);
    }
    showToast?.(`Default delivery updated to ${addr.label} (${addr.city} ${addr.pincode})`);
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!addrForm.street.trim() || addrForm.pincode.trim().length !== 6) {
      showToast?.('Enter street details and a valid 6-digit Tamil Nadu pincode');
      return;
    }
    const newAddr = {
      ...addrForm,
      id: `addr-${Date.now()}`,
      isDefault: false,
    };
    setAddresses((prev) => [newAddr, ...prev]);
    setAddingAddress(false);
    setAddrForm({
      label: 'Home',
      fullName: profile.name,
      phone: profile.phone,
      street: '',
      landmark: '',
      city: 'Chennai',
      pincode: '600001',
      instructions: '',
    });
    showToast?.(`Saved "${newAddr.label}" address in ${newAddr.city}`);
  };

  const handleRedeemPoints = () => {
    if (harvestPoints < 500) {
      showToast?.('Collect at least 500 Harvest Points to redeem ₹50.');
      return;
    }
    setHarvestPoints((p) => p - 500);
    setWalletBalance((b) => b + 50);
    setLedger((prev) => [
      { id: `l-${Date.now()}`, title: 'Redeemed 500 Harvest Circle Points', date: 'Just now', amount: '+₹50', credit: true },
      ...prev,
    ]);
    showToast?.('Converted 500 Harvest Points into ₹50 Wallet Cash!');
  };

  const handleWalletTopUp = (amt) => {
    setWalletBalance((b) => b + amt);
    setLedger((prev) => [
      { id: `l-${Date.now()}`, title: 'Instant UPI Wallet Top-up', date: 'Just now', amount: `+₹${amt}`, credit: true },
      ...prev,
    ]);
    showToast?.(`Added ₹${amt} to CropSync Wallet`);
  };

  const handleAddUpi = (e) => {
    e.preventDefault();
    if (!newUpi.includes('@')) {
      showToast?.('Enter a valid UPI ID (example: name@okicici)');
      return;
    }
    setPayments((prev) => [
      ...prev,
      { id: `pay-${Date.now()}`, type: 'UPI', label: newUpi.trim(), sub: 'Verified UPI Handle', primary: false },
    ]);
    setNewUpi('');
    showToast?.('New UPI payment handle saved');
  };

  const handleCreateTicket = (e) => {
    e.preventDefault();
    const newTk = {
      id: `TK-${Math.floor(2100 + Math.random() * 7800)}`,
      orderId: ticketOrder,
      issue: ticketIssue,
      status: 'Assigned · SLA < 15 mins',
      date: 'Just now',
    };
    setTickets((prev) => [newTk, ...prev]);
    setTicketNote('');
    showToast?.(`Support ticket ${newTk.id} created — Freshness Desk notified`);
  };

  const navItems = [
    { id: 'overview', icon: '✨', label: 'Account Overview', pill: null },
    { id: 'orders', icon: '📦', label: 'Your Orders & Track', pill: orders.length },
    { id: 'subscriptions', icon: '🔄', label: 'Buy Again & Refills', pill: activeSubCount },
    { id: 'wishlist', icon: '❤️', label: 'Saved Wishlist', pill: wishlistProducts.length },
    { id: 'addresses', icon: '📍', label: 'Saved Addresses', pill: addresses.length },
    { id: 'wallet', icon: '💳', label: 'Wallet, UPI & Rewards', pill: `₹${walletBalance}` },
    { id: 'profile', icon: '⚙️', label: 'Profile & Support', pill: null },
  ];

  return (
    <div className="cd-shell">
      {/* 1. Executive Profile Banner */}
      <section className="cd-hero">
        <div className="cd-hero-inner">
          <div className="cd-hero-top">
            <div className="cd-profile-id">
              <div className="cd-avatar">
                {profile.name
                  .split(' ')
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join('')
                  .toUpperCase()}
              </div>
              <div>
                <div className="cd-tier-row">
                  <span className="cd-tier-badge">★ HARVEST CIRCLE PLUS</span>
                  <span className="cd-member-meta">Member ID: CS-TN-48219 · Since Oct 2025</span>
                </div>
                <h1 className="cd-hero-name">Welcome back, {profile.name.split(' ')[0]}</h1>
                <p className="cd-hero-sub">
                  <span>📍 Serving {pinInfo.city} ({pinInfo.hub})</span>
                  <span>•</span>
                  <span>Zero-Middleman Priority Delivery Enabled</span>
                </p>
              </div>
            </div>

            <div className="cd-hero-actions">
              <div className="cd-pin-chip" title="Change active delivery city">
                <span>🚚</span>
                <select
                  value={pincode}
                  onChange={(e) => {
                    setPincode?.(e.target.value);
                    showToast?.(`Switched delivery hub to ${PINCODE_DIRECTORY[e.target.value]?.city || e.target.value}`);
                  }}
                  aria-label="Select Tamil Nadu delivery pincode"
                >
                  {Object.entries(PINCODE_DIRECTORY).map(([code, info]) => (
                    <option key={code} value={code}>
                      {info.city} ({code})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="cd-hero-btn-gold"
                onClick={() => goMarketplace({})}
              >
                Shop Morning Harvest →
              </button>
              <button
                type="button"
                className="cd-hero-btn-ghost"
                onClick={() => go('cart')}
              >
                🛒 Basket ({cartCount})
              </button>
            </div>
          </div>

          <div className="cd-kpi-grid">
            <button type="button" className="cd-kpi-card" onClick={() => setActiveTab('orders')}>
              <span className="cd-kpi-label">Direct-Farm Savings</span>
              <strong className="cd-kpi-value">₹{totalSavings.toLocaleString('en-IN')}</strong>
              <span className="cd-kpi-note">Saved vs local retail stores</span>
            </button>

            <button type="button" className="cd-kpi-card" onClick={() => setActiveTab('orders')}>
              <span className="cd-kpi-label">Total Orders</span>
              <strong className="cd-kpi-value">{orders.length}</strong>
              <span className="cd-kpi-note">
                {orders.some((o) => o.statusType === 'transit')
                  ? '1 crate arriving today 4–6 PM'
                  : '100% on-time delivery record'}
              </span>
            </button>

            <button type="button" className="cd-kpi-card" onClick={() => setActiveTab('wallet')}>
              <span className="cd-kpi-label">Wallet & Harvest Points</span>
              <strong className="cd-kpi-value">₹{walletBalance} · {harvestPoints} pts</strong>
              <span className="cd-kpi-note">Redeemable on any farm basket</span>
            </button>

            <button type="button" className="cd-kpi-card" onClick={() => setActiveTab('wishlist')}>
              <span className="cd-kpi-label">Farms Backed & Wishlist</span>
              <strong className="cd-kpi-value">8 Farms · {wishlistProducts.length} Saved</strong>
              <span className="cd-kpi-note">Pollachi, Nilgiris, Theni & Perambalur</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Main Interactive Layout */}
      <div className="cd-layout">
        {/* Sidebar Rail */}
        <aside className="cd-sidebar" aria-label="Consumer dashboard navigation">
          <div className="cd-nav-section-label">Your Account</div>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`cd-nav-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="cd-nav-left">
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </span>
              {item.pill !== null && <span className="cd-nav-pill">{item.pill}</span>}
            </button>
          ))}

          <div className="cd-sidebar-promo">
            <h4>🌱 Zero-Plastic Crate Credit</h4>
            <p>
              Return empty ventilated kraft crates to your delivery rider and earn{' '}
              <b>₹15 CropSync Wallet</b> cashback per crate.
            </p>
            <button
              type="button"
              className="cd-btn-outline"
              style={{ width: '100%', fontSize: 12 }}
              onClick={() => setActiveTab('wallet')}
            >
              View Wallet Rewards →
            </button>
          </div>
        </aside>

        {/* Active View Content */}
        <main className="cd-main">
          {/* ================= OVERVIEW TAB ================= */}
          {activeTab === 'overview' && (
            <>
              {/* Live Shipment Tracker */}
              {liveOrder && (
                <section className="cd-card cd-live-shipment">
                  <div className="cd-card-head">
                    <div>
                      <div className="cd-live-badge">
                        <span className="cd-pulse-dot" />
                        {liveOrder.status.toUpperCase()} · #{liveOrder.id}
                      </div>
                      <h2 className="cd-h2" style={{ marginTop: 8 }}>
                        {liveOrder.slot}
                      </h2>
                      <p className="cd-subtext">
                        Routed via {liveOrder.hub} · Ship to {liveOrder.shipTo}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="cd-btn-outline"
                        onClick={() => setPassportData(liveOrder)}
                      >
                        🔍 Batch QR Passport
                      </button>
                      <button
                        type="button"
                        className="cd-btn-primary"
                        onClick={() => {
                          setActiveTab('orders');
                          setExpandedTrackId(liveOrder.id);
                        }}
                      >
                        Full Order Details →
                      </button>
                    </div>
                  </div>

                  <div className="cd-tracker-steps">
                    {liveOrder.timeline.map((st, idx) => (
                      <div
                        key={st.label}
                        className={`cd-step ${st.done ? 'done' : ''} ${st.current ? 'current' : ''}`}
                      >
                        <div className="cd-step-top">
                          <span className="cd-step-dot">{st.done ? '✓' : idx + 1}</span>
                          <span>{st.time}</span>
                        </div>
                        <small>{st.label}</small>
                      </div>
                    ))}
                  </div>

                  <div className="cd-courier-strip">
                    <div>
                      🚚 <b>Cold-Chain Partner:</b> {liveOrder.courier}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span>Delivery PIN:</span>
                      <span className="cd-otp-pill">{liveOrder.deliveryOtp}</span>
                    </div>
                  </div>
                </section>
              )}

              {/* Amazon / Flipkart Style "Your Account" Quick Hub */}
              <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
                  <h2 className="cd-h2">Your Account Hub</h2>
                  <span style={{ fontSize: 12.5, color: '#586d60' }}>Everything in one place</span>
                </div>
                <div className="cd-hub-grid">
                  <button type="button" className="cd-hub-tile" onClick={() => setActiveTab('orders')}>
                    <div className="cd-hub-icon">📦</div>
                    <div>
                      <h3>Your Orders</h3>
                      <p>Track farm crates, download GST invoices, rate harvests or book instant replacements.</p>
                      <span className="cd-hub-meta">{orders.length} orders · Manage →</span>
                    </div>
                  </button>

                  <button type="button" className="cd-hub-tile" onClick={() => setActiveTab('subscriptions')}>
                    <div className="cd-hub-icon">🔄</div>
                    <div>
                      <h3>Weekly Farm Refills</h3>
                      <p>Auto-schedule dawn harvests from Pollachi & Nilgiris with extra 5% savings.</p>
                      <span className="cd-hub-meta">{activeSubCount} active plans →</span>
                    </div>
                  </button>

                  <button type="button" className="cd-hub-tile" onClick={() => setActiveTab('wishlist')}>
                    <div className="cd-hub-icon">❤️</div>
                    <div>
                      <h3>Wishlist & Price Alerts</h3>
                      <p>Get notified when seasonal crops drop below your target mandi threshold.</p>
                      <span className="cd-hub-meta">{wishlistProducts.length} saved items →</span>
                    </div>
                  </button>

                  <button type="button" className="cd-hub-tile" onClick={() => setActiveTab('addresses')}>
                    <div className="cd-hub-icon">📍</div>
                    <div>
                      <h3>Your Addresses</h3>
                      <p>Switch between Home, Office & Family delivery hubs across Tamil Nadu.</p>
                      <span className="cd-hub-meta">{addresses.length} saved addresses →</span>
                    </div>
                  </button>

                  <button type="button" className="cd-hub-tile" onClick={() => setActiveTab('wallet')}>
                    <div className="cd-hub-icon">💳</div>
                    <div>
                      <h3>Wallet, UPI & Points</h3>
                      <p>Manage saved UPI handles, redeem Harvest Points & check cashback ledger.</p>
                      <span className="cd-hub-meta">₹{walletBalance} cash · {harvestPoints} pts →</span>
                    </div>
                  </button>

                  <button type="button" className="cd-hub-tile" onClick={() => setActiveTab('profile')}>
                    <div className="cd-hub-icon">🛡️</div>
                    <div>
                      <h3>Preferences & 24×7 Desk</h3>
                      <p>Organic crate rules, Tamil/English alerts & instant Freshness Guarantee desk.</p>
                      <span className="cd-hub-meta">Instant support SLA →</span>
                    </div>
                  </button>
                </div>
              </section>

              {/* Buy Again + Monthly Savings Analytics */}
              <div className="cd-two-col">
                <section className="cd-card">
                  <div className="cd-card-head">
                    <div>
                      <p className="cd-eyebrow">QUICK REORDER</p>
                      <h2 className="cd-h2">Buy Again from Your Kitchen List</h2>
                    </div>
                    <button
                      type="button"
                      className="cd-link-btn"
                      onClick={() => setActiveTab('subscriptions')}
                    >
                      All refills →
                    </button>
                  </div>

                  <div className="cd-mini-product-grid">
                    {buyAgainProducts.map((p) => (
                      <div key={p.id} className="cd-mini-item">
                        <img
                          src={p.image}
                          alt={p.name}
                          onClick={() => openProductById?.(p.id)}
                        />
                        <div className="cd-mini-item-body">
                          <b onClick={() => openProductById?.(p.id)}>{p.name}</b>
                          <small>{p.farm} · ₹{p.price}/kg</small>
                          <button
                            type="button"
                            className="cd-btn-gold"
                            style={{ padding: '5px 10px', fontSize: 11.5 }}
                            onClick={() => addProduct?.(p, 1, 1)}
                          >
                            + Add 1 kg
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="cd-card">
                  <div className="cd-card-head" style={{ marginBottom: 8 }}>
                    <div>
                      <p className="cd-eyebrow">TRANSPARENCY IMPACT</p>
                      <h2 className="cd-h2">6-Month Retail Savings</h2>
                    </div>
                    <span className="cd-tag-green">+28% Avg Cheaper</span>
                  </div>
                  <p className="cd-subtext">
                    77% of your rupee went straight to Tamil Nadu FPO farmers rather than middlemen.
                  </p>

                  <div className="cd-savings-chart" aria-label="Monthly savings bar chart">
                    {MONTHLY_SAVINGS_BARS.map((m) => (
                      <div key={m.month} className="cd-bar-col">
                        <span className="cd-bar-val">₹{m.saved}</span>
                        <div
                          className="cd-bar-fill"
                          style={{ height: `${Math.round((m.saved / 800) * 90)}px` }}
                        />
                        <span className="cd-bar-month">{m.month}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}

          {/* ================= ORDERS TAB ================= */}
          {activeTab === 'orders' && (
            <section className="cd-card">
              <div className="cd-card-head">
                <div>
                  <p className="cd-eyebrow">ORDER HISTORY & COLD-CHAIN TRACKING</p>
                  <h2 className="cd-h2">Your Orders ({filteredOrders.length})</h2>
                </div>
                <div className="cd-search-box">
                  <span>🔍</span>
                  <input
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search crop, order #CS- or farm..."
                  />
                </div>
              </div>

              <div className="cd-filter-bar">
                <div className="cd-status-pills">
                  {[
                    ['all', 'All Orders'],
                    ['transit', 'In Transit'],
                    ['delivered', 'Delivered'],
                    ['replacement', 'Replacements'],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      className={`cd-pill-tab ${orderFilter === key ? 'active' : ''}`}
                      onClick={() => setOrderFilter(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <select
                  value={orderPeriod}
                  onChange={(e) => setOrderPeriod(e.target.value)}
                  style={{
                    border: '1px solid #cad6cb',
                    borderRadius: 8,
                    padding: '7px 12px',
                    fontSize: 12.5,
                    fontWeight: 600,
                    background: '#fff',
                  }}
                >
                  <option value="all">Past 6 months</option>
                  <option value="30d">Last 30 days</option>
                </select>
              </div>

              {filteredOrders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '42px 20px', color: '#586e60' }}>
                  <p style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>No matching orders found</p>
                  <p style={{ fontSize: 13, marginBottom: 16 }}>Try clearing your search or status filter.</p>
                  <button
                    type="button"
                    className="cd-btn-primary"
                    onClick={() => {
                      setOrderFilter('all');
                      setOrderPeriod('all');
                      setOrderSearch('');
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredOrders.map((order) => (
                  <article key={order.id} className="cd-order-card">
                    <header className="cd-order-header">
                      <div className="cd-order-meta-group">
                        <div>
                          <span>Order Placed</span>
                          <b>{order.date}</b>
                        </div>
                        <div>
                          <span>Total Paid</span>
                          <b>₹{order.totalPaid}</b>
                        </div>
                        <div>
                          <span>Retail Savings</span>
                          <b style={{ color: '#166534' }}>₹{order.savings} saved</b>
                        </div>
                        <div>
                          <span>Ship To</span>
                          <b>{order.shipTo}</b>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ display: 'block', fontSize: 10.5, color: '#617468', fontWeight: 700 }}>
                          ORDER # {order.id}
                        </span>
                        <button
                          type="button"
                          className="cd-link-btn"
                          onClick={() => setInvoiceOrder(order)}
                        >
                          View GST & Farm Invoice
                        </button>
                      </div>
                    </header>

                    <div className="cd-order-body">
                      <div className="cd-order-status-row">
                        <span className={`cd-status-chip ${order.statusType}`}>
                          {order.statusType === 'transit' ? '🚚' : order.statusType === 'replacement' ? '🔄' : '✅'}{' '}
                          {order.status}
                        </span>
                        <span style={{ fontSize: 13, fontWeight: 600, color: '#395244' }}>
                          {order.slot}
                        </span>
                      </div>

                      <div className="cd-order-items">
                        {order.items.map((item) => (
                          <div key={`${order.id}-${item.productId}-${item.variantLabel}`} className="cd-order-item-row">
                            <img
                              src={item.image}
                              alt={item.name}
                              onClick={() => openProductById?.(item.productId)}
                            />
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <b
                                style={{ fontSize: 14.5, cursor: 'pointer', color: '#0d2a1c' }}
                                onClick={() => openProductById?.(item.productId)}
                              >
                                {item.name}
                              </b>
                              <div style={{ fontSize: 12.5, color: '#586e60', marginTop: 3 }}>
                                Pack: <b>{item.variantLabel}</b> × {item.qty} · Grown by <b>{item.farm}</b> ({item.farmLocation})
                              </div>
                              <div style={{ fontSize: 11.5, color: '#166534', marginTop: 3 }}>
                                Batch #{item.batchId}
                              </div>
                            </div>
                            <strong style={{ fontSize: 15 }}>₹{item.price}</strong>
                          </div>
                        ))}
                      </div>

                      <div className="cd-order-actions">
                        <button
                          type="button"
                          className="cd-btn-primary"
                          onClick={() =>
                            setExpandedTrackId(expandedTrackId === order.id ? null : order.id)
                          }
                        >
                          {expandedTrackId === order.id ? 'Hide Tracking Log' : 'Track Cold-Chain'}
                        </button>
                        <button
                          type="button"
                          className="cd-btn-gold"
                          onClick={() => handleReorderOrder(order)}
                        >
                          ↻ Buy It Again
                        </button>
                        <button
                          type="button"
                          className="cd-btn-outline"
                          onClick={() => setPassportData(order)}
                        >
                          🔍 Batch QR Passport
                        </button>
                        {order.rated ? (
                          <span className="cd-tag-green" style={{ alignSelf: 'center', padding: '7px 12px' }}>
                            ★ Rated {order.rated}/5
                          </span>
                        ) : (
                          <button
                            type="button"
                            className="cd-btn-outline"
                            onClick={() => {
                              setRatingOrder(order);
                              setRatingStars(5);
                            }}
                          >
                            ★ Rate Farm & Produce
                          </button>
                        )}
                        {order.statusType === 'delivered' && (
                          <button
                            type="button"
                            className="cd-btn-outline"
                            onClick={() => handleRequestReplacement(order.id)}
                          >
                            Instant Fresh Replacement
                          </button>
                        )}
                      </div>

                      {expandedTrackId === order.id && (
                        <div className="cd-inline-timeline">
                          <div style={{ fontSize: 12.5, fontWeight: 800, color: '#0d2a1c', marginBottom: 10 }}>
                            Cold-Chain Provenance Log · Payment: {order.paymentMethod}
                          </div>
                          <div style={{ display: 'grid', gap: 8 }}>
                            {order.timeline.map((step) => (
                              <div
                                key={step.label}
                                style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}
                              >
                                <span
                                  style={{
                                    width: 18,
                                    height: 18,
                                    borderRadius: '50%',
                                    display: 'grid',
                                    placeItems: 'center',
                                    fontSize: 10,
                                    fontWeight: 800,
                                    background: step.done ? '#166534' : '#eab308',
                                    color: '#fff',
                                    flexShrink: 0,
                                  }}
                                >
                                  {step.done ? '✓' : '•'}
                                </span>
                                <b style={{ minWidth: 74, color: '#395244' }}>{step.time}</b>
                                <span>{step.label}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                ))
              )}
            </section>
          )}

          {/* ================= SUBSCRIPTIONS & BUY AGAIN TAB ================= */}
          {activeTab === 'subscriptions' && (
            <>
              <section className="cd-card">
                <div className="cd-card-head">
                  <div>
                    <p className="cd-eyebrow">SUBSCRIBE & SAVE EXTRA 5%</p>
                    <h2 className="cd-h2">Weekly Farm Refills ({activeSubCount} Active)</h2>
                    <p className="cd-subtext">
                      Pause, skip, or adjust harvest frequency anytime before 12:00 PM cutoff.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="cd-btn-primary"
                    onClick={() => goMarketplace({})}
                  >
                    + Add New Refill Crop
                  </button>
                </div>

                <div className="cd-cards-grid">
                  {subscriptions.map((sub) => (
                    <article key={sub.id} className="cd-sub-card">
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <img
                          src={sub.image}
                          alt={sub.name}
                          style={{ width: 64, height: 64, borderRadius: 8, objectFit: 'cover', border: '1px solid #e2eae2' }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                            <b style={{ fontSize: 15 }}>{sub.name}</b>
                            <span className={sub.active ? 'cd-tag-green' : 'cd-tag-amber'}>
                              {sub.active ? 'Active Refill' : 'Paused'}
                            </span>
                          </div>
                          <small style={{ color: '#586e60', display: 'block', marginTop: 2 }}>
                            {sub.farm} · {sub.variantLabel}
                          </small>
                          <div style={{ marginTop: 4, fontSize: 14, fontWeight: 800, color: '#166534' }}>
                            ₹{sub.price * sub.qty} / delivery <small style={{ color: '#586e60', fontWeight: 500 }}>(includes 5% refill discount)</small>
                          </div>
                        </div>
                      </div>

                      <div className="cd-form-grid">
                        <label className="cd-field">
                          Frequency
                          <select
                            value={sub.frequency}
                            onChange={(e) => handleUpdateSubField(sub.id, 'frequency', e.target.value)}
                          >
                            <option>Every Tuesday & Friday</option>
                            <option>Weekly (Mondays)</option>
                            <option>Every 3 Days</option>
                            <option>Bi-Weekly</option>
                          </select>
                        </label>
                        <label className="cd-field">
                          Pack Quantity
                          <select
                            value={sub.qty}
                            onChange={(e) => handleUpdateSubField(sub.id, 'qty', Number(e.target.value))}
                          >
                            {[1, 2, 3, 4].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? 'pack' : 'packs'}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>

                      <div style={{ fontSize: 12.5, color: '#395244', background: '#f6faf6', padding: '8px 10px', borderRadius: 8 }}>
                        📅 <b>Next Slot:</b> {sub.nextDate}
                      </div>

                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="cd-btn-gold"
                          onClick={() => {
                            const prod = MARKETPLACE_PRODUCTS.find((p) => p.id === sub.productId);
                            if (prod) addProduct?.(prod, 1, sub.qty);
                          }}
                        >
                          Deliver Now
                        </button>
                        <button
                          type="button"
                          className="cd-btn-outline"
                          onClick={() => handleSkipNextDelivery(sub.id)}
                        >
                          Skip Next
                        </button>
                        <button
                          type="button"
                          className="cd-btn-outline"
                          onClick={() => handleToggleSubscription(sub.id)}
                        >
                          {sub.active ? 'Pause Plan' : 'Resume Plan'}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="cd-card">
                <div className="cd-card-head">
                  <div>
                    <p className="cd-eyebrow">FAVORITE ESSENTIALS</p>
                    <h2 className="cd-h2">One-Click Kitchen Restock</h2>
                  </div>
                </div>
                <div className="cd-mini-product-grid">
                  {MARKETPLACE_PRODUCTS.slice(0, 6).map((p) => (
                    <div key={p.id} className="cd-mini-item">
                      <img src={p.image} alt={p.name} onClick={() => openProductById?.(p.id)} />
                      <div className="cd-mini-item-body">
                        <b onClick={() => openProductById?.(p.id)}>{p.name}</b>
                        <small>{p.farm} · ₹{p.price}/kg ({p.distanceLabel})</small>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button
                            type="button"
                            className="cd-btn-gold"
                            style={{ padding: '5px 10px', fontSize: 11.5 }}
                            onClick={() => addProduct?.(p, 1, 1)}
                          >
                            + Add 1 kg
                          </button>
                          <button
                            type="button"
                            className="cd-btn-outline"
                            style={{ padding: '5px 10px', fontSize: 11.5 }}
                            onClick={() => openProductById?.(p.id)}
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* ================= WISHLIST TAB ================= */}
          {activeTab === 'wishlist' && (
            <section className="cd-card">
              <div className="cd-card-head">
                <div>
                  <p className="cd-eyebrow">SYNCED WITH MARKETPLACE</p>
                  <h2 className="cd-h2">Saved Produce & Price Drop Alerts ({wishlistProducts.length})</h2>
                </div>
                {wishlistProducts.length > 0 && (
                  <button
                    type="button"
                    className="cd-btn-gold"
                    onClick={() => {
                      wishlistProducts.forEach((p) => addProduct?.(p, 1, 1));
                      showToast?.(`Added all ${wishlistProducts.length} saved items to basket`);
                    }}
                  >
                    Move All to Basket
                  </button>
                )}
              </div>

              {wishlistProducts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '44px 20px', color: '#586e60' }}>
                  <div style={{ fontSize: 38, marginBottom: 8 }}>💚</div>
                  <h3 style={{ margin: '0 0 6px', color: '#0d2a1c' }}>Your CropSync Wishlist is empty</h3>
                  <p style={{ fontSize: 13.5, marginBottom: 18 }}>
                    Tap the heart icon on any farm batch in the Marketplace to track harvest drops & prices.
                  </p>
                  <button
                    type="button"
                    className="cd-btn-primary"
                    onClick={() => goMarketplace({})}
                  >
                    Explore Fresh Marketplace →
                  </button>
                </div>
              ) : (
                <div className="cd-cards-grid">
                  {wishlistProducts.map((p) => {
                    const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
                    const alertOn = !!priceAlerts[p.id];
                    return (
                      <article key={p.id} className="cd-wish-card">
                        <div style={{ display: 'flex', gap: 14 }}>
                          <img
                            src={p.image}
                            alt={p.name}
                            onClick={() => openProductById?.(p.id)}
                            style={{ width: 84, height: 84, borderRadius: 10, objectFit: 'cover', cursor: 'pointer', border: '1px solid #e2eae2' }}
                          />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <b
                              style={{ fontSize: 15.5, cursor: 'pointer', color: '#0d2a1c' }}
                              onClick={() => openProductById?.(p.id)}
                            >
                              {p.name}
                            </b>
                            <div style={{ fontSize: 12, color: '#586e60', margin: '3px 0' }}>
                              {p.farm} ({p.farmLocation}) · ★ {p.rating}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
                              <strong style={{ fontSize: 18, color: '#0d2a1c' }}>₹{p.price}/kg</strong>
                              <del style={{ fontSize: 12.5, color: '#7b8a80' }}>₹{p.mrp}</del>
                              <span className="cd-tag-green">{discount}% off</span>
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, background: '#f7faf7', padding: '8px 10px', borderRadius: 8 }}>
                          <span>🔔 Price Drop Alert (below ₹{Math.max(20, p.price - 4)})</span>
                          <button
                            type="button"
                            className={alertOn ? 'cd-tag-green' : 'cd-btn-outline'}
                            style={{ padding: '4px 10px', fontSize: 11.5 }}
                            onClick={() => {
                              setPriceAlerts((prev) => ({ ...prev, [p.id]: !prev[p.id] }));
                              showToast?.(
                                !alertOn
                                  ? `Price drop alert enabled for ${p.name}`
                                  : `Price alert muted for ${p.name}`
                              );
                            }}
                          >
                            {alertOn ? 'Alert ON ✓' : 'Enable'}
                          </button>
                        </div>

                        <div style={{ display: 'flex', gap: 8 }}>
                          <button
                            type="button"
                            className="cd-btn-gold"
                            style={{ flex: 1 }}
                            onClick={() => addProduct?.(p, 1, 1)}
                          >
                            Add to Basket
                          </button>
                          <button
                            type="button"
                            className="cd-btn-danger-outline"
                            onClick={() => toggleWishlist?.(p.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* ================= ADDRESSES TAB ================= */}
          {activeTab === 'addresses' && (
            <section className="cd-card">
              <div className="cd-card-head">
                <div>
                  <p className="cd-eyebrow">TAMIL NADU COLD-CHAIN HUBS</p>
                  <h2 className="cd-h2">Your Saved Addresses ({addresses.length})</h2>
                  <p className="cd-subtext">
                    Selecting a default address automatically updates farm distance & same-day slots.
                  </p>
                </div>
                <button
                  type="button"
                  className="cd-btn-primary"
                  onClick={() => setAddingAddress((v) => !v)}
                >
                  {addingAddress ? 'Cancel' : '+ Add New Address'}
                </button>
              </div>

              {addingAddress && (
                <form
                  onSubmit={handleAddAddress}
                  style={{
                    background: '#f8fbf8',
                    border: '1px solid #d2e0d3',
                    borderRadius: 12,
                    padding: 16,
                    marginBottom: 18,
                  }}
                >
                  <h3 style={{ margin: '0 0 12px', fontSize: 15 }}>Add Tamil Nadu Delivery Address</h3>
                  <div className="cd-form-grid">
                    <label className="cd-field">
                      Address Label
                      <select
                        value={addrForm.label}
                        onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })}
                      >
                        <option>Home</option>
                        <option>Work</option>
                        <option>Parents</option>
                        <option>Other</option>
                      </select>
                    </label>
                    <label className="cd-field">
                      Full Name
                      <input
                        value={addrForm.fullName}
                        onChange={(e) => setAddrForm({ ...addrForm, fullName: e.target.value })}
                        required
                      />
                    </label>
                    <label className="cd-field">
                      Mobile Number
                      <input
                        value={addrForm.phone}
                        onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })}
                        required
                      />
                    </label>
                    <label className="cd-field">
                      City / Hub
                      <select
                        value={addrForm.pincode}
                        onChange={(e) => {
                          const code = e.target.value;
                          setAddrForm({
                            ...addrForm,
                            pincode: code,
                            city: PINCODE_DIRECTORY[code]?.city || 'Chennai',
                          });
                        }}
                      >
                        {Object.entries(PINCODE_DIRECTORY).map(([code, info]) => (
                          <option key={code} value={code}>
                            {info.city} ({code})
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="cd-field" style={{ gridColumn: '1 / -1' }}>
                      House / Flat / Street Address
                      <input
                        value={addrForm.street}
                        onChange={(e) => setAddrForm({ ...addrForm, street: e.target.value })}
                        placeholder="e.g., 14/2 Greenways Lane, Adyar"
                        required
                      />
                    </label>
                    <label className="cd-field">
                      Landmark
                      <input
                        value={addrForm.landmark}
                        onChange={(e) => setAddrForm({ ...addrForm, landmark: e.target.value })}
                        placeholder="Near park or metro gate"
                      />
                    </label>
                    <label className="cd-field">
                      Delivery Instructions
                      <input
                        value={addrForm.instructions}
                        onChange={(e) => setAddrForm({ ...addrForm, instructions: e.target.value })}
                        placeholder="e.g., Leave crate with security"
                      />
                    </label>
                  </div>
                  <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
                    <button type="submit" className="cd-btn-primary">
                      Save Address
                    </button>
                    <button
                      type="button"
                      className="cd-btn-outline"
                      onClick={() => setAddingAddress(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="cd-cards-grid">
                {addresses.map((addr) => {
                  const hubInfo = PINCODE_DIRECTORY[addr.pincode];
                  return (
                    <article
                      key={addr.id}
                      className={`cd-addr-card ${addr.isDefault ? 'default' : ''}`}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ fontSize: 15 }}>📍 {addr.label}</strong>
                        {addr.isDefault && <span className="cd-tag-green">Default Delivery</span>}
                      </div>
                      <div style={{ fontSize: 13.5, lineHeight: 1.5, color: '#273c2f' }}>
                        <b>{addr.fullName}</b> · {addr.phone}
                        <br />
                        {addr.street}
                        {addr.landmark ? `, ${addr.landmark}` : ''}
                        <br />
                        {addr.city}, Tamil Nadu — <b>{addr.pincode}</b>
                      </div>
                      {hubInfo && (
                        <div style={{ fontSize: 12, color: '#166534', fontWeight: 600 }}>
                          🚚 Hub: {hubInfo.hub} ({hubInfo.eta})
                        </div>
                      )}
                      {addr.instructions && (
                        <div style={{ fontSize: 12, color: '#5c7063' }}>
                          Note: {addr.instructions}
                        </div>
                      )}
                      <div style={{ display: 'flex', gap: 8, marginTop: 'auto', flexWrap: 'wrap' }}>
                        {!addr.isDefault && (
                          <button
                            type="button"
                            className="cd-btn-primary"
                            onClick={() => handleSetDefaultAddress(addr)}
                          >
                            Set as Default
                          </button>
                        )}
                        {addresses.length > 1 && (
                          <button
                            type="button"
                            className="cd-btn-danger-outline"
                            onClick={() => {
                              setAddresses((prev) => prev.filter((a) => a.id !== addr.id));
                              showToast?.('Address removed');
                            }}
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* ================= WALLET & UPI TAB ================= */}
          {activeTab === 'wallet' && (
            <>
              <section className="cd-wallet-hero">
                <div>
                  <span className="cd-tier-badge" style={{ marginBottom: 8 }}>CROPSYNC PAY & HARVEST CIRCLE</span>
                  <h2 style={{ margin: '6px 0 4px', fontSize: 28, fontWeight: 800 }}>
                    ₹{walletBalance} <span style={{ fontSize: 14, fontWeight: 500, color: '#bfe2c6' }}>Wallet Balance</span>
                  </h2>
                  <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#d0e5d5' }}>
                    Plus <b>{harvestPoints} Harvest Circle Points</b> (worth ₹{Math.floor(harvestPoints / 10)} in direct produce).
                  </p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="cd-hero-btn-gold"
                      onClick={handleRedeemPoints}
                    >
                      Redeem 500 pts → ₹50 Cash
                    </button>
                    {[200, 500].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        className="cd-hero-btn-ghost"
                        onClick={() => handleWalletTopUp(amt)}
                      >
                        + Top Up ₹{amt}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 16, border: '1px solid rgba(255,255,255,0.18)' }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#ffd79a', marginBottom: 8 }}>
                    ACTIVE REWARDS PERKS
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.65, color: '#e4f2e7' }}>
                    <li>Code <b>FARM10</b>: 10% instant UPI cashback (up to ₹50)</li>
                    <li>Free same-day cold-chain delivery above ₹199</li>
                    <li>₹15 wallet bonus on every returned kraft crate</li>
                  </ul>
                </div>
              </section>

              <div className="cd-two-col">
                <section className="cd-card">
                  <div className="cd-card-head">
                    <div>
                      <p className="cd-eyebrow">SAVED PAYMENT MODES</p>
                      <h2 className="cd-h2">UPI & Cards</h2>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
                    {payments.map((pm) => (
                      <div
                        key={pm.id}
                        style={{
                          border: pm.primary ? '1.5px solid #166534' : '1px solid #dce5dc',
                          borderRadius: 10,
                          padding: 12,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 10,
                          background: pm.primary ? '#f7fcf8' : '#fff',
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <b style={{ fontSize: 14 }}>{pm.label}</b>
                            {pm.primary && <span className="cd-tag-green">Primary</span>}
                          </div>
                          <small style={{ color: '#5c7063' }}>{pm.sub}</small>
                        </div>
                        {!pm.primary && (
                          <button
                            type="button"
                            className="cd-btn-outline"
                            onClick={() => {
                              setPayments((prev) =>
                                prev.map((x) => ({ ...x, primary: x.id === pm.id }))
                              );
                              showToast?.(`${pm.label} set as primary checkout mode`);
                            }}
                          >
                            Set Primary
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleAddUpi} style={{ display: 'flex', gap: 8 }}>
                    <input
                      value={newUpi}
                      onChange={(e) => setNewUpi(e.target.value)}
                      placeholder="Add new UPI ID (e.g., karthik@okaxis)"
                      style={{
                        flex: 1,
                        border: '1px solid #c8d4c9',
                        borderRadius: 8,
                        padding: '8px 12px',
                        fontSize: 13,
                      }}
                    />
                    <button type="submit" className="cd-btn-primary">
                      + Add UPI
                    </button>
                  </form>
                </section>

                <section className="cd-card">
                  <div className="cd-card-head">
                    <div>
                      <p className="cd-eyebrow">CASHBACK & CREDITS</p>
                      <h2 className="cd-h2">Wallet Ledger</h2>
                    </div>
                  </div>
                  <div>
                    {ledger.map((row) => (
                      <div key={row.id} className="cd-ledger-row">
                        <div>
                          <b style={{ display: 'block', fontSize: 13.5 }}>{row.title}</b>
                          <small style={{ color: '#617468' }}>{row.date}</small>
                        </div>
                        <strong style={{ color: row.credit ? '#166534' : '#b45309', fontSize: 14.5 }}>
                          {row.amount}
                        </strong>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}

          {/* ================= PROFILE & SUPPORT TAB ================= */}
          {activeTab === 'profile' && (
            <div className="cd-two-col">
              <section className="cd-card">
                <div className="cd-card-head">
                  <div>
                    <p className="cd-eyebrow">PROFILE & PREFERENCES</p>
                    <h2 className="cd-h2">Personal Details</h2>
                  </div>
                </div>

                <div className="cd-form-grid">
                  <label className="cd-field">
                    Full Name
                    <input
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    />
                  </label>
                  <label className="cd-field">
                    Mobile Number
                    <input
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                  </label>
                  <label className="cd-field">
                    Email Address
                    <input
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    />
                  </label>
                  <label className="cd-field">
                    Preferred Language
                    <select
                      value={profile.language}
                      onChange={(e) => setProfile({ ...profile, language: e.target.value })}
                    >
                      <option>English</option>
                      <option>தமிழ் (Tamil)</option>
                    </select>
                  </label>
                </div>

                <div style={{ marginTop: 18 }}>
                  {[
                    ['organicFirst', 'Prioritize NPOP Organic & Residue-Free Lots', 'Show verified organic harvests first in search results.'],
                    ['kraftCrates', 'Zero-Plastic Reusable Kraft Crates', 'Pack deliveries in ventilated biodegradable kraft crates.'],
                    ['whatsappAlerts', 'Morning Harvest & Rider ETA Alerts', 'Get 6 AM farm pickup & delivery OTP notifications.'],
                    ['priceDropSms', 'Wishlist Price Drop SMS Alerts', 'Instant alert when mandi prices drop on saved crops.'],
                  ].map(([key, title, desc]) => (
                    <div key={key} className="cd-toggle-row">
                      <div>
                        <b style={{ display: 'block', fontSize: 13.5 }}>{title}</b>
                        <small style={{ color: '#5c7063' }}>{desc}</small>
                      </div>
                      <input
                        type="checkbox"
                        checked={!!profile[key]}
                        onChange={(e) => {
                          setProfile({ ...profile, [key]: e.target.checked });
                          showToast?.('Preference updated');
                        }}
                        style={{ width: 18, height: 18, accentColor: '#166534', cursor: 'pointer' }}
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="cd-btn-primary"
                  style={{ marginTop: 14 }}
                  onClick={() => showToast?.('Profile & kitchen preferences saved')}
                >
                  Save Profile Changes
                </button>
              </section>

              <section className="cd-card">
                <div className="cd-card-head">
                  <div>
                    <p className="cd-eyebrow">24×7 FRESHNESS GUARANTEE</p>
                    <h2 className="cd-h2">Instant Help & Support Desk</h2>
                  </div>
                </div>

                <form onSubmit={handleCreateTicket} style={{ display: 'grid', gap: 12 }}>
                  <label className="cd-field">
                    Select Order
                    <select value={ticketOrder} onChange={(e) => setTicketOrder(e.target.value)}>
                      {orders.map((o) => (
                        <option key={o.id} value={o.id}>
                          #{o.id} ({o.date} · ₹{o.totalPaid})
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="cd-field">
                    How can we help?
                    <select value={ticketIssue} onChange={(e) => setTicketIssue(e.target.value)}>
                      <option>Quality / Freshness Check</option>
                      <option>Missing or Bruised Produce Replacement</option>
                      <option>Delivery Slot Reschedule</option>
                      <option>GST Invoice / Cashback Query</option>
                    </select>
                  </label>
                  <label className="cd-field">
                    Quick Note (Optional)
                    <textarea
                      rows={3}
                      value={ticketNote}
                      onChange={(e) => setTicketNote(e.target.value)}
                      placeholder="Describe the item or delivery slot preference..."
                    />
                  </label>
                  <button type="submit" className="cd-btn-primary">
                    Submit Priority Request →
                  </button>
                </form>

                <div style={{ marginTop: 20 }}>
                  <b style={{ fontSize: 13, display: 'block', marginBottom: 8 }}>Recent Support Tickets</b>
                  {tickets.map((t) => (
                    <div
                      key={t.id}
                      style={{
                        border: '1px solid #dce5dc',
                        borderRadius: 10,
                        padding: '10px 12px',
                        marginBottom: 8,
                        fontSize: 12.5,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                        <b>#{t.id} · Order #{t.orderId}</b>
                        <span className="cd-tag-green">{t.status}</span>
                      </div>
                      <span style={{ color: '#586e60' }}>{t.issue} · {t.date}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </main>
      </div>

      {/* ================= MODALS ================= */}
      {/* Tax & Direct-Farm Breakup Invoice Modal */}
      {invoiceOrder && (
        <div className="cd-modal-backdrop" onClick={() => setInvoiceOrder(null)}>
          <div className="cd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cd-modal-head">
              <h3>Tax & Direct-Farm Invoice · #{invoiceOrder.id}</h3>
              <button type="button" onClick={() => setInvoiceOrder(null)}>✕</button>
            </div>
            <div className="cd-modal-body" style={{ fontSize: 13.5, lineHeight: 1.55 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                <div>
                  <b>CropSync Agri-Logistics (Tamil Nadu)</b>
                  <br />
                  <small style={{ color: '#586e60' }}>Hub: {invoiceOrder.hub}</small>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <b>{invoiceOrder.date}</b>
                  <br />
                  <small style={{ color: '#586e60' }}>PIN {invoiceOrder.pincode}</small>
                </div>
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 14 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #d8e2d8', textAlign: 'left', fontSize: 11.5, color: '#5c7063' }}>
                    <th style={{ padding: '6px 0' }}>Item</th>
                    <th>Farm</th>
                    <th style={{ textAlign: 'right' }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceOrder.items.map((it) => (
                    <tr key={`${it.productId}-${it.variantLabel}`} style={{ borderBottom: '1px solid #edf2ed' }}>
                      <td style={{ padding: '8px 0' }}>
                        <b>{it.name}</b> ({it.variantLabel} × {it.qty})
                      </td>
                      <td>{it.farm}</td>
                      <td style={{ textAlign: 'right', fontWeight: 700 }}>₹{it.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ background: '#f6faf6', padding: 12, borderRadius: 10, display: 'grid', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Retail Market Value (MRP)</span>
                  <span>₹{invoiceOrder.retailMrp}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#166534', fontWeight: 700 }}>
                  <span>Direct Farm Savings</span>
                  <span>− ₹{invoiceOrder.savings}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Farmer Direct Settlement (77% share)</span>
                  <b>₹{invoiceOrder.farmerPayout}</b>
                </div>
                <hr style={{ border: 0, borderTop: '1px solid #d5e2d5', margin: '4px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 800 }}>
                  <span>Net Paid ({invoiceOrder.paymentMethod})</span>
                  <span>₹{invoiceOrder.totalPaid}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 16, justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="cd-btn-outline"
                  onClick={() => {
                    showToast?.(`Invoice #${invoiceOrder.id}.pdf prepared for download`);
                    setInvoiceOrder(null);
                  }}
                >
                  ⬇ Download PDF
                </button>
                <button type="button" className="cd-btn-primary" onClick={() => setInvoiceOrder(null)}>
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Batch QR Traceability Passport Modal */}
      {passportData && (
        <div className="cd-modal-backdrop" onClick={() => setPassportData(null)}>
          <div className="cd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cd-modal-head">
              <h3>Batch QR Traceability Passport · #{passportData.id}</h3>
              <button type="button" onClick={() => setPassportData(null)}>✕</button>
            </div>
            <div className="cd-modal-body" style={{ fontSize: 13.5, lineHeight: 1.6 }}>
              <div style={{ background: '#133928', color: '#fff', borderRadius: 12, padding: 16, marginBottom: 14 }}>
                <small style={{ color: '#9fe2b4', fontWeight: 800, letterSpacing: '0.06em' }}>
                  VERIFIED FARM-TO-KITCHEN PROVENANCE
                </small>
                <h4 style={{ margin: '6px 0 4px', fontSize: 18 }}>
                  {passportData.items[0]?.farm} ({passportData.items[0]?.farmLocation})
                </h4>
                <div>
                  Batch Code: <b style={{ color: '#febd69' }}>{passportData.items[0]?.batchId}</b> · Residue Test: <b>PASSED (0 ppm)</b>
                </div>
              </div>
              <p style={{ margin: '0 0 12px', color: '#465c4f' }}>
                Every item in this crate was harvested within 14 hours of your delivery window, graded Grade-A at{' '}
                <b>{passportData.hub}</b>, and packed in zero-plastic kraft crates.
              </p>
              <button
                type="button"
                className="cd-btn-primary"
                style={{ width: '100%' }}
                onClick={() => setPassportData(null)}
              >
                Close Passport
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rate Farm Modal */}
      {ratingOrder && (
        <div className="cd-modal-backdrop" onClick={() => setRatingOrder(null)}>
          <div className="cd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cd-modal-head">
              <h3>Rate Harvest Quality · #{ratingOrder.id}</h3>
              <button type="button" onClick={() => setRatingOrder(null)}>✕</button>
            </div>
            <form className="cd-modal-body" onSubmit={handleSubmitRating}>
              <p style={{ marginTop: 0, fontSize: 13.5, color: '#4d6356' }}>
                Your feedback goes directly to <b>{ratingOrder.items[0]?.farm}</b> and helps prioritize top Tamil Nadu growers.
              </p>
              <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRatingStars(s)}
                    style={{
                      fontSize: 24,
                      color: s <= ratingStars ? '#e59200' : '#cdd6ce',
                      padding: '4px 8px',
                    }}
                  >
                    ★
                  </button>
                ))}
              </div>
              <label className="cd-field" style={{ marginBottom: 14 }}>
                Review Note
                <textarea
                  rows={3}
                  value={ratingNote}
                  onChange={(e) => setRatingNote(e.target.value)}
                  placeholder="How was freshness, firmness, and crate packaging?"
                />
              </label>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button type="button" className="cd-btn-outline" onClick={() => setRatingOrder(null)}>
                  Cancel
                </button>
                <button type="submit" className="cd-btn-primary">
                  Submit Rating
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
