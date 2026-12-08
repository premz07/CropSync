import React, { useState, useEffect, useMemo } from 'react';
import { MARKETPLACE_PRODUCTS } from './marketplaceData';
import { getVariantPricing } from './Marketplace';
import './homepage.css';

const HERO_SPOTLIGHTS = [
  {
    id: 'organic-tomatoes',
    photo: '/banners/pexels-davisonjoseph-34801025_580x360.jpg',
    batch: 'Batch #CS-TOM-042 · Picked 5:30 AM',
    farm: 'Green Valley Farm · Pollachi',
    title: 'Organic Desi Tomatoes',
    desc: 'Vine-ripened & residue-tested. 28% cheaper than local retail.',
    tickerCrop: 'Tomato · Koyambedu',
    tickerPrice: '₹2,260 / qtl',
    tickerDelta: '↑ 8.4% 7-day forecast',
  },
  {
    id: 'red-onions',
    photo: '/banners/pexels-kolkatarchobiwala-30682234_580x360.jpg',
    batch: 'Batch #CS-ONI-007 · Perambalur FPO',
    farm: 'Perambalur Farmers Co-op',
    title: 'Dry-Cured Red Onions',
    desc: 'Direct from Perambalur curing sheds — crisp outer skins with 30-day shelf life.',
    tickerCrop: 'Red Onion · Perambalur',
    tickerPrice: '₹2,480 / qtl',
    tickerDelta: '↑ Steady demand',
  },
  {
    id: 'daily-sabzi-box',
    photo: '/banners/pexels-shuvrasankha-14814910_580x360.jpg',
    batch: 'Batch #CS-BOX-910 · Packed Today',
    farm: 'Pollachi & Nilgiri Farms',
    title: '4-in-1 Daily Vegetable Farm Box',
    desc: 'Vendakkai, Kathirikai, Cabbage & Green Chilli in one reusable crate.',
    tickerCrop: 'Fresh Greens · Coimbatore',
    tickerPrice: '₹149 / box',
    tickerDelta: '↑ 22% weekend demand',
  },
];

const HOME_CATEGORIES = [
  { name: 'Fruit Vegetables', icon: '🍅', sub: 'Tomatoes & Brinjals' },
  { name: 'Root & Tuber', icon: '🥔', sub: 'Potatoes, Onions & Carrots' },
  { name: 'Leafy & Pods', icon: '🥬', sub: 'Cabbage & Tender Bhindi' },
  { name: 'Spices & Herbs', icon: '🌶️', sub: 'Fresh Green Chillies' },
  { name: 'Combo Baskets', icon: '🧺', sub: 'Save up to 33%' },
  { name: 'Organic Only', icon: '🌿', sub: 'NPOP & Residue-Free' },
];

export default function HomePage({
  go,
  goMarketplace,
  openProductById,
  cart,
  onAddProduct,
  onUpdateQty,
  wishlist,
  toggleWishlist,
}) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroSearch, setHeroSearch] = useState('');
  const [harvestTab, setHarvestTab] = useState('bestsellers');
  const [traceIdx, setTraceIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((i) => (i + 1) % HERO_SPOTLIGHTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const activeSpot = HERO_SPOTLIGHTS[heroIdx];

  const featuredProducts = useMemo(() => {
    if (harvestTab === 'today') {
      return MARKETPLACE_PRODUCTS.filter((p) => p.harvestedToday).slice(0, 4);
    }
    if (harvestTab === 'under45') {
      return MARKETPLACE_PRODUCTS.filter((p) => p.price <= 45).slice(0, 4);
    }
    if (harvestTab === 'combos') {
      return MARKETPLACE_PRODUCTS.filter((p) => p.category === 'Combo Baskets');
    }
    return MARKETPLACE_PRODUCTS.slice(0, 4);
  }, [harvestTab]);

  const traceBatches = useMemo(() => MARKETPLACE_PRODUCTS.slice(0, 3), []);
  const activeTrace = traceBatches[traceIdx] || traceBatches[0];

  const handleHeroSearch = (e) => {
    e.preventDefault();
    goMarketplace({ search: heroSearch.trim() });
  };

  return (
    <main className="hp-main">
      {/* 1. Extended Split Hero Banner */}
      <section className="hp-hero">
        <div className="hp-hero-inner">
          <div className="hp-hero-copy">
            <div className="hp-live-pill">
              <span className="hp-live-dot" />
              Harvested this morning · Same-day delivery before 2 PM
            </div>

            <h1 className="hp-hero-title">
              Fresh from <span>local farms.</span>
              <br />
              Fair for <em>every farmer.</em>
            </h1>

            <p className="hp-hero-sub">
              Skip multi-tier middlemen. Shop morning-harvested vegetables with QR batch
              traceability, transparent mandi-linked prices, and 30% higher payouts directly to
              partner farmers.
            </p>

            <form className="hp-search-bar" onSubmit={handleHeroSearch}>
              <input
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="Search tomatoes, Perambalur onions, organic vendakkai, or farms..."
              />
              <button type="submit">Find Produce →</button>
            </form>

            <div className="hp-trending-row">
              <span>Trending:</span>
              {['Organic Tomatoes', 'Red Onions', 'Cooking Essentials Trio', 'Green Chilli'].map(
                (term) => (
                  <button
                    key={term}
                    type="button"
                    className="hp-trending-chip"
                    onClick={() => goMarketplace({ search: term })}
                  >
                    {term}
                  </button>
                )
              )}
            </div>

            <div className="hp-hero-ctas">
              <button
                type="button"
                className="hp-cta-primary"
                onClick={() => goMarketplace({})}
              >
                Shop Fresh Marketplace →
              </button>
              <button
                type="button"
                className="hp-cta-secondary"
                onClick={() => go('prices')}
              >
                Check AI Price Forecast
              </button>
            </div>

          </div>

          {/* Right Interactive Banner Spotlight */}
          <div className="hp-spotlight">
            <div
              className="hp-spotlight-photo"
              style={{ cursor: 'pointer' }}
              onClick={() => openProductById(activeSpot.id)}
            >
              <img src={activeSpot.photo} alt={activeSpot.title} />
              <div className="hp-spotlight-gradient" />

              <div className="hp-spotlight-overlay">
                <small>{activeSpot.farm} · {activeSpot.batch}</small>
                <h3>{activeSpot.title}</h3>
                <p>{activeSpot.desc}</p>
              </div>
            </div>

            <div className="hp-spotlight-footer">
              <div
                className="hp-spotlight-ticker"
                style={{ cursor: 'pointer' }}
                onClick={() => go('prices')}
              >
                <div>
                  <span style={{ display: 'block', fontWeight: 700, color: '#0d2a1c' }}>
                    {activeSpot.tickerCrop}
                  </span>
                  <span>{activeSpot.tickerDelta}</span>
                </div>
                <strong>{activeSpot.tickerPrice}</strong>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="hp-spotlight-dots">
                  {HERO_SPOTLIGHTS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      className={heroIdx === idx ? 'active' : ''}
                      aria-label={`Spotlight ${idx + 1}`}
                      onClick={() => setHeroIdx(idx)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="mp-btn-cart"
                  style={{ flex: '0 0 auto', padding: '8px 15px', fontSize: 12 }}
                  onClick={() => openProductById(activeSpot.id)}
                >
                  View Batch →
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="hp-hero-metrics-wrap">
          <div className="hp-trust-metrics">
            <div>
              <b>2,418+</b>
              <span>Verified local farmers</span>
            </div>
            <div>
              <b>86+ FPOs</b>
              <span>Across 32 Tamil Nadu towns</span>
            </div>
            <div>
              <b>96%</b>
              <span>Same-day on-time delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category Quick-Strip */}
      <section className="hp-band tight-bottom">
        <div className="hp-container">
          <div className="hp-section-head">
            <div>
              <p className="hp-eyebrow">DIRECT FARM AISLES</p>
              <h2>Shop fresh by category</h2>
            </div>
            <button
              type="button"
              className="outline"
              onClick={() => goMarketplace({})}
            >
              Browse full catalog →
            </button>
          </div>

          <div className="hp-cat-grid">
            {HOME_CATEGORIES.map((c) => (
              <button
                key={c.name}
                type="button"
                className="hp-cat-card"
                onClick={() =>
                  c.name === 'Organic Only'
                    ? goMarketplace({ onlyOrganic: true })
                    : goMarketplace({ category: c.name })
                }
              >
                <div className="hp-cat-icon">{c.icon}</div>
                <b>{c.name}</b>
                <small>{c.sub}</small>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Today's Morning Harvest Showcase */}
      <section className="hp-band">
        <div className="hp-container">
          <div className="hp-section-head">
            <div>
              <p className="hp-eyebrow">TODAY&apos;S MORNING HARVEST</p>
              <h2>Farm-fresh picks near you</h2>
              <p className="hp-section-sub">
                Click any item for pack sizes, offers, batch traceability, and customer reviews.
              </p>
            </div>
            <div className="hp-tabs">
              {[
                ['bestsellers', 'Best Sellers'],
                ['today', 'Harvested Today'],
                ['under45', 'Under ₹45/kg'],
                ['combos', 'Combo Baskets'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`hp-tab ${harvestTab === id ? 'active' : ''}`}
                  onClick={() => setHarvestTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="hp-product-grid">
            {featuredProducts.map((product) => {
              const defaultIdx = product.variants.findIndex((v) => v.label === '1 kg');
              const vIdx = defaultIdx >= 0 ? defaultIdx : 0;
              const { variant, price, mrp, discountPct } = getVariantPricing(product, vIdx);
              const cartKey = `${product.id}__${variant.label}`;
              const inCart = cart.find((c) => c.key === cartKey);
              const saved = wishlist.includes(product.id);

              return (
                <article key={product.id} className="mp-card">
                  <div
                    className="mp-card-media"
                    onClick={() => openProductById(product.id)}
                  >
                    <span className="mp-card-badge assured">{product.badge}</span>
                    <button
                      type="button"
                      className={`mp-wish-btn ${saved ? 'saved' : ''}`}
                      aria-label="Toggle wishlist"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                    >
                      {saved ? '♥' : '♡'}
                    </button>
                    {discountPct > 0 && (
                      <span className="mp-discount-tag">{discountPct}% OFF</span>
                    )}
                    <img src={product.image} alt={product.name} />
                  </div>

                  <div className="mp-card-body">
                    <div className="mp-card-farm">
                      <span>{product.farm}</span>
                      <span>⌖ {product.distanceLabel}</span>
                    </div>
                    <h3
                      className="mp-card-title"
                      onClick={() => openProductById(product.id)}
                    >
                      {product.name} ({variant.label})
                    </h3>
                    <div className="mp-rating-row">
                      <span className="mp-fk-rating">{product.rating.toFixed(1)} ★</span>
                      <span className="mp-rating-count">({product.reviewCount})</span>
                      <span className="mp-assured-pill">✓ Assured</span>
                    </div>
                    <div className="mp-price-row">
                      <span className="mp-price-main">₹{price}</span>
                      <span className="mp-price-mrp">₹{mrp}</span>
                      <span className="mp-price-off">{discountPct}% off</span>
                    </div>
                    <div className="mp-delivery-line">
                      <b>FREE delivery</b> Today, 4–8 PM
                    </div>
                    <div className="mp-card-actions">
                      {inCart ? (
                        <div className="mp-qty-stepper">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(cartKey, inCart.qty - 1)}
                          >
                            −
                          </button>
                          <span>{inCart.qty} in cart</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(cartKey, inCart.qty + 1)}
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="mp-btn-cart"
                          onClick={() => onAddProduct(product, vIdx, 1)}
                        >
                          Add to Cart
                        </button>
                      )}
                      <button
                        type="button"
                        className="mp-btn-buy"
                        onClick={() => openProductById(product.id)}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <button
              type="button"
              className="hp-cta-secondary"
              onClick={() => goMarketplace({})}
            >
              Explore all {MARKETPLACE_PRODUCTS.length} fresh produce listings →
            </button>
          </div>
        </div>
      </section>

      {/* 4. Interactive Farm-to-Kitchen Traceability Explorer */}
      <section className="hp-trace-band">
        <div className="hp-trace-inner">
          <div>
            <p className="hp-eyebrow">100% BATCH TRACEABILITY</p>
            <h2 style={{ fontSize: 'clamp(28px, 3vw, 38px)', margin: '0 0 12px', fontWeight: 800 }}>
              Know the farm, harvest hour, and fair payout on every crate.
            </h2>
            <p style={{ color: '#475e50', fontSize: 15, lineHeight: 1.6, margin: 0 }}>
              Every CropSync order carries a live batch passport—so families verify freshness and
              farmers keep up to 84% of the consumer rupee.
            </p>

            <div className="hp-trace-steps">
              <div className="hp-trace-step">
                <span>🌱</span>
                <b>1. Dawn Harvest</b>
                <small>Picked at 5–6 AM and logged by farm/FPO partner.</small>
              </div>
              <div className="hp-trace-step">
                <span>🔬</span>
                <b>2. Residue & Grade Check</b>
                <small>Sorted for uniform grade and pesticide-free assurance.</small>
              </div>
              <div className="hp-trace-step">
                <span>🚚</span>
                <b>3. Local Cold-Chain</b>
                <small>Grouped by pincode hub for 4–8 PM same-day arrival.</small>
              </div>
              <div className="hp-trace-step">
                <span>₹</span>
                <b>4. Direct Farmer Payout</b>
                <small>Zero mandi brokers—settled directly to farmer account.</small>
              </div>
            </div>
          </div>

          <div className="hp-passport-card">
            <div className="hp-passport-tabs">
              {traceBatches.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  className={`hp-tab ${traceIdx === i ? 'active' : ''}`}
                  style={{ padding: '6px 12px', fontSize: 11.5 }}
                  onClick={() => setTraceIdx(i)}
                >
                  {b.name}
                </button>
              ))}
            </div>

            <div className="hp-passport-head">
              <img src={activeTrace.image} alt={activeTrace.name} />
              <div style={{ flex: 1 }}>
                <small style={{ color: '#166534', fontWeight: 700, fontSize: 11 }}>
                  VERIFIED BATCH PASSPORT
                </small>
                <h3 style={{ margin: '2px 0', fontSize: 18 }}>{activeTrace.name}</h3>
                <span style={{ fontSize: 12.5, color: '#566d5e' }}>
                  {activeTrace.farm} · {activeTrace.distanceLabel}
                </span>
              </div>
            </div>

            <div className="hp-passport-grid">
              <div className="hp-passport-cell">
                <small>Batch ID</small>
                <b>{activeTrace.specs.batchId}</b>
              </div>
              <div className="hp-passport-cell">
                <small>Harvested</small>
                <b>{activeTrace.specs.harvestTime}</b>
              </div>
              <div className="hp-passport-cell">
                <small>Practice</small>
                <b>{activeTrace.specs.farmingMethod}</b>
              </div>
              <div className="hp-passport-cell">
                <small>Quality Assay</small>
                <b style={{ color: '#166534' }}>✓ Passed · {activeTrace.specs.grading}</b>
              </div>
            </div>

            <div className="hp-split-bar">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <b>Value Split (₹{activeTrace.price}/kg)</b>
                <span style={{ color: '#166534', fontWeight: 700 }}>84% to Farmer</span>
              </div>
              <div className="hp-bar-track">
                <div className="hp-bar-farmer" style={{ width: '84%' }} />
                <div className="hp-bar-ops" style={{ width: '16%' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#566d5e' }}>
                <span>● Farmer Payout (₹{Math.round(activeTrace.price * 0.84)})</span>
                <span>● Cold-Chain Logistics (₹{Math.round(activeTrace.price * 0.16)})</span>
              </div>
            </div>

            <button
              type="button"
              className="mp-btn-cart"
              style={{ width: '100%', padding: '10px 14px' }}
              onClick={() => openProductById(activeTrace.id)}
            >
              Inspect & Order This Batch →
            </button>
          </div>
        </div>
      </section>

      {/* 5. Live AgroIntelligence & India Network Coverage */}
      <section className="hp-intel-band">
        <div className="hp-intel-inner">
          <div className="hp-intel-card">
            <div>
              <p className="hp-eyebrow" style={{ color: '#86efac' }}>
                AI MARKET & DEMAND INTELLIGENCE
              </p>
              <h2 style={{ margin: '0 0 10px', fontSize: 'clamp(24px, 2.5vw, 32px)', lineHeight: 1.15 }}>
                Plan harvests with live mandi signals, not guesswork.
              </h2>
              <p style={{ color: '#cde2d2', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                CropSync combines daily APMC arrival records with real-time consumer demand so
                farmers pick the optimal day and market to sell.
              </p>
            </div>

            <div className="hp-pulse-rows">
              <div className="hp-pulse-row">
                <div>
                  <small style={{ color: '#9ed1b0', display: 'block', fontSize: 11 }}>
                    7-DAY PRICE FORECAST
                  </small>
                  <b>Tomato (Hybrid Desi) · Koyambedu</b>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <b style={{ display: 'block', fontSize: 16 }}>₹2,450 / qtl</b>
                  <span className="hp-pulse-up">↑ +8.4% expected</span>
                </div>
              </div>
              <div className="hp-pulse-row">
                <div>
                  <small style={{ color: '#9ed1b0', display: 'block', fontSize: 11 }}>
                    LOCAL DEMAND SURGE
                  </small>
                  <b>Leafy Greens & Vendakkai · Coimbatore Hub</b>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <b style={{ display: 'block', fontSize: 16 }}>High Demand</b>
                  <span className="hp-pulse-up">↑ +22% weekend orders</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="hp-cta-primary"
                onClick={() => go('prices')}
              >
                Open Price Forecast →
              </button>
              <button
                type="button"
                className="hp-cta-secondary"
                style={{ background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
                onClick={() => go('demand')}
              >
                View Demand Curves
              </button>
            </div>
          </div>

          <div className="hp-intel-card hp-intel-light">
            <div className="hp-network-top">
              <div className="hp-map-thumb">
                <img src="/india-coverage-map.png" alt="CropSync Tamil Nadu Hub Coverage" />
              </div>
              <div>
                <p className="hp-eyebrow">TAMIL NADU FARM NETWORK</p>
                <h3 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 800, lineHeight: 1.2 }}>
                  Connecting rural clusters to urban tables.
                </h3>
                <p style={{ margin: 0, fontSize: 13.5, color: '#4f6659', lineHeight: 1.55 }}>
                  Local collection centres across Chennai, Coimbatore, Madurai, Salem, and Trichy
                  power fast farm-to-door routing.
                </p>
              </div>
            </div>

            <div className="hp-impact-stats">
              <div className="hp-impact-stat">
                <b>₹42L+</b>
                <small>Paid directly to farmers</small>
              </div>
              <div className="hp-impact-stat">
                <b>380+</b>
                <small>TN Uzhavar & APMC hubs</small>
              </div>
              <div className="hp-impact-stat">
                <b>18,500+</b>
                <small>Fresh baskets delivered</small>
              </div>
              <div className="hp-impact-stat">
                <b>32 Towns</b>
                <small>Active Tamil Nadu hubs</small>
              </div>
            </div>

            <div>
              <button
                type="button"
                className="hp-clear-link"
                style={{ fontSize: 13.5 }}
                onClick={() => go('about')}
              >
                Learn how CropSync works →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Dual Role Action Cards */}
      <section className="hp-band">
        <div className="hp-container">
          <div className="hp-roles-grid">
            <div className="hp-role-box">
              <div>
                <p className="hp-eyebrow">FOR FAMILIES & HOME KITCHENS</p>
                <h3 style={{ margin: '0 0 8px', fontSize: 24, fontWeight: 800 }}>
                  Order today’s morning harvest in 60 seconds.
                </h3>
                <p style={{ margin: 0, color: '#4d6457', fontSize: 14.5, lineHeight: 1.55 }}>
                  Compare farm distances, pick flexible pack sizes, apply promo codes like{' '}
                  <b>FARM10</b>, and get same-day 4–8 PM cold-chain delivery.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="hp-cta-primary"
                  onClick={() => goMarketplace({})}
                >
                  Start Shopping →
                </button>
                <button
                  type="button"
                  className="hp-cta-secondary"
                  onClick={() => go('consumer')}
                >
                  Open Consumer Dashboard
                </button>
              </div>
            </div>

            <div className="hp-role-box hp-role-farmer">
              <div>
                <p className="hp-eyebrow" style={{ color: '#86efac' }}>
                  FOR FARMERS & FPO PRODUCERS
                </p>
                <h3 style={{ margin: '0 0 8px', fontSize: 24, fontWeight: 800 }}>
                  List your harvest & earn up to 30% more per kg.
                </h3>
                <p style={{ margin: 0, color: '#cfe4d3', fontSize: 14.5, lineHeight: 1.55 }}>
                  Check 7-day AI price predictions before harvesting, schedule pickup slots, and get
                  direct settlements without intermediary cuts.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="hp-cta-primary"
                  onClick={() => go('signup')}
                >
                  Register as a Farmer →
                </button>
                <button
                  type="button"
                  className="hp-cta-secondary"
                  style={{ background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
                  onClick={() => go('prices')}
                >
                  Explore Mandi Prices
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function AppFooter({ go }) {
  return (
    <footer className="hp-footer">
      <div className="hp-footer-grid">
        <div>
          <div className="brand" style={{ color: '#fff', marginBottom: 10 }}>
            <span className="brand-mark">↗</span>Crop<span>Sync</span>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.6, color: '#b8d1bb', maxWidth: 320 }}>
            Connecting Tamil Nadu farms directly to families with transparent pricing, batch QR
            traceability, and AI-powered mandi intelligence.
          </p>
        </div>

        <div>
          <h4>Marketplace</h4>
          <div className="hp-footer-links">
            <button type="button" onClick={() => go('marketplace')}>
              All Fresh Produce
            </button>
            <button type="button" onClick={() => go('cart')}>
              Shopping Basket
            </button>
            <button type="button" onClick={() => go('consumer')}>
              Consumer Dashboard
            </button>
          </div>
        </div>

        <div>
          <h4>AgroIntelligence</h4>
          <div className="hp-footer-links">
            <button type="button" onClick={() => go('prices')}>
              AI Price Forecast
            </button>
            <button type="button" onClick={() => go('demand')}>
              7-Day Demand Signal
            </button>
            <button type="button" onClick={() => go('farmer')}>
              Farmer Dashboard
            </button>
          </div>
        </div>

        <div>
          <h4>Farmer Helpline & Hub</h4>
          <p style={{ fontSize: 13, color: '#cfe4d3', marginBottom: 6 }}>
            Toll-Free: <b>1800-108-2603</b>
          </p>
          <p style={{ fontSize: 12, color: '#9cb99f', lineHeight: 1.5 }}>
            Agronomist & FPO dispatch support: Mon–Sat, 6:00 AM – 8:00 PM IST.
          </p>
        </div>
      </div>

      <div className="hp-footer-bottom">
        <span>© 2026 CropSync Farm-to-Family Network · SIH26033</span>
        <span>Zero Middlemen · Batch Traceable · Same-Day Cold Chain</span>
      </div>
    </footer>
  );
}
