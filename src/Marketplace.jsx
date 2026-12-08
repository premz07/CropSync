import React, { useState, useMemo, useEffect } from 'react';
import {
  CATEGORIES,
  MARKETPLACE_PRODUCTS,
  PINCODE_DIRECTORY,
} from './marketplaceData';
import './marketplace.css';

export function getVariantPricing(product, variantIdx = 0) {
  const variant = product.variants[variantIdx] || product.variants[0];
  const price = Math.round(product.price * variant.multiplier);
  const mrp = Math.round(product.mrp * variant.multiplier);
  const discountPct = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  return { variant, price, mrp, discountPct };
}

function getDeliveryInfo(pincode) {
  const clean = (pincode || '').trim();
  if (PINCODE_DIRECTORY[clean]) return PINCODE_DIRECTORY[clean];
  return {
    city: clean ? `Area ${clean}` : 'Chennai',
    hub: 'Regional Farm Hub',
    eta: 'Today, 4 PM – 8 PM',
    sameDay: true,
  };
}

function renderStars(rating) {
  const full = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(Math.max(0, 5 - full));
}

function PincodeModal({ pincode, onApply, onClose }) {
  const [val, setVal] = useState(pincode);
  const [err, setErr] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = val.replace(/\D/g, '').slice(0, 6);
    if (cleaned.length !== 6) {
      setErr('Please enter a valid 6-digit Indian pincode.');
      return;
    }
    onApply(cleaned);
    onClose();
  };

  return (
    <div className="mp-modal-overlay" onClick={onClose}>
      <div className="mp-modal" onClick={(e) => e.stopPropagation()}>
        <div className="mp-modal-head">
          <h3>Choose your delivery location</h3>
          <button onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>
        <div className="mp-modal-body">
          <p style={{ fontSize: 13, color: '#565959', marginTop: 0 }}>
            Farm distance, same-day delivery slots, and harvest hubs adjust to your pincode.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            {Object.entries(PINCODE_DIRECTORY).map(([code, info]) => (
              <button
                key={code}
                type="button"
                className={`mp-variant-pill ${pincode === code ? 'active' : ''}`}
                onClick={() => {
                  onApply(code);
                  onClose();
                }}
              >
                {info.city} ({code})
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
            <input
              value={val}
              onChange={(e) => {
                setVal(e.target.value);
                setErr('');
              }}
              placeholder="Enter 6-digit pincode"
              maxLength={6}
              style={{
                flex: 1,
                border: '1px solid #888c8c',
                borderRadius: 6,
                padding: '9px 12px',
                fontSize: 14,
              }}
            />
            <button type="submit" className="mp-btn-cart" style={{ flex: '0 0 auto', padding: '9px 18px' }}>
              Apply
            </button>
          </form>
          {err && <p style={{ color: '#cc0c39', fontSize: 12, marginTop: 6 }}>{err}</p>}
        </div>
      </div>
    </div>
  );
}

function WishlistModal({ wishlistIds, onClose, onSelectProduct, onToggleWishlist, onAddToCart }) {
  const items = MARKETPLACE_PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  return (
    <div className="mp-modal-overlay" onClick={onClose}>
      <div className="mp-modal" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}>
        <div className="mp-modal-head">
          <h3>Saved Produce ({items.length})</h3>
          <button onClick={onClose} aria-label="Close wishlist">
            ✕
          </button>
        </div>
        <div className="mp-modal-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '24px 10px', color: '#565959' }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>♡</div>
              <p style={{ margin: 0, fontWeight: 600 }}>Your wishlist is empty</p>
              <small>Tap the heart icon on any farm listing to save it for later.</small>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 12 }}>
              {items.map((item) => {
                const defaultIdx = item.variants.findIndex((v) => v.label.includes('1 kg'));
                const vIdx = defaultIdx >= 0 ? defaultIdx : 0;
                const { variant, price, mrp, discountPct } = getVariantPricing(item, vIdx);
                return (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: 12,
                      alignItems: 'center',
                      border: '1px solid #e7e7e7',
                      borderRadius: 8,
                      padding: 10,
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: 64, height: 64, borderRadius: 6, objectFit: 'cover', cursor: 'pointer' }}
                      onClick={() => {
                        onSelectProduct(item.id);
                        onClose();
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <b
                        style={{ fontSize: 14, cursor: 'pointer', display: 'block' }}
                        onClick={() => {
                          onSelectProduct(item.id);
                          onClose();
                        }}
                      >
                        {item.name} ({variant.label})
                      </b>
                      <small style={{ color: '#565959' }}>{item.farm} · {item.distanceLabel}</small>
                      <div style={{ marginTop: 4, fontSize: 13 }}>
                        <b>₹{price}</b>{' '}
                        <del style={{ color: '#888', fontSize: 11 }}>₹{mrp}</del>{' '}
                        <span style={{ color: '#26a541', fontWeight: 700, fontSize: 11 }}>{discountPct}% off</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <button
                        className="mp-btn-cart"
                        style={{ padding: '6px 12px', fontSize: 12 }}
                        onClick={() => onAddToCart(item, vIdx, 1)}
                      >
                        Move to Cart
                      </button>
                      <button
                        className="mp-clear-link"
                        style={{ fontSize: 11 }}
                        onClick={() => onToggleWishlist(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  cart,
  onOpenProduct,
  onAddToCart,
  onUpdateQty,
  onBuyNow,
  isSaved,
  onToggleWishlist,
  deliveryInfo,
}) {
  const defaultIdx = product.variants.findIndex((v) => v.label === '1 kg');
  const [variantIdx, setVariantIdx] = useState(defaultIdx >= 0 ? defaultIdx : 0);
  const { variant, price, mrp, discountPct } = getVariantPricing(product, variantIdx);
  const cartKey = `${product.id}__${variant.label}`;
  const inCartItem = cart.find((c) => c.key === cartKey);

  return (
    <article className="mp-card">
      <div className="mp-card-media" onClick={() => onOpenProduct(product.id)}>
        <span className={`mp-card-badge ${product.badge === 'CropSync Choice' ? 'assured' : ''}`}>
          {product.badge}
        </span>
        <button
          type="button"
          className={`mp-wish-btn ${isSaved ? 'saved' : ''}`}
          aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
        >
          {isSaved ? '♥' : '♡'}
        </button>
        {discountPct > 0 && <span className="mp-discount-tag">{discountPct}% OFF</span>}
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.style.opacity = '0.25';
          }}
        />
      </div>

      <div className="mp-card-body">
        <div className="mp-card-farm">
          <span>{product.farm}</span>
          <span>⌖ {product.distanceLabel}</span>
        </div>

        <h3 className="mp-card-title" onClick={() => onOpenProduct(product.id)}>
          {product.name} — {product.subtitle.split('.')[0]}
        </h3>

        <div className="mp-rating-row">
          <span className="mp-fk-rating">{product.rating.toFixed(1)} ★</span>
          <span className="mp-rating-count">({product.reviewCount})</span>
          {product.assured && <span className="mp-assured-pill">✓ CropSync Assured</span>}
        </div>

        <div className="mp-variant-pills">
          {product.variants.map((v, idx) => (
            <button
              key={v.label}
              type="button"
              className={`mp-variant-pill ${variantIdx === idx ? 'active' : ''}`}
              onClick={() => setVariantIdx(idx)}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div className="mp-price-row">
          <span className="mp-price-main">₹{price}</span>
          <span className="mp-price-mrp">₹{mrp}</span>
          <span className="mp-price-off">{discountPct}% off</span>
        </div>

        <div className="mp-delivery-line">
          <b>FREE delivery</b> {deliveryInfo.eta}
          {product.harvestedToday ? ' · Harvested today' : ''}
        </div>

        <div className="mp-card-actions">
          {inCartItem ? (
            <div className="mp-qty-stepper">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => onUpdateQty(cartKey, inCartItem.qty - 1)}
              >
                −
              </button>
              <span>{inCartItem.qty} in cart</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => onUpdateQty(cartKey, inCartItem.qty + 1)}
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="mp-btn-cart"
              onClick={() => onAddToCart(product, variantIdx, 1)}
            >
              Add to Cart
            </button>
          )}
          <button
            type="button"
            className="mp-btn-buy"
            onClick={() => onBuyNow(product, variantIdx, 1)}
          >
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductDetailView({
  product,
  onBack,
  onOpenProduct,
  onAddToCart,
  onBuyNow,
  isSaved,
  onToggleWishlist,
  pincode,
  onChangePincode,
  onShowToast,
}) {
  const defaultIdx = product.variants.findIndex((v) => v.label === '1 kg');
  const [variantIdx, setVariantIdx] = useState(defaultIdx >= 0 ? defaultIdx : 0);
  const [activePhoto, setActivePhoto] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const [qty, setQty] = useState(1);
  const [subscribeSave, setSubscribeSave] = useState(false);

  const [pinInput, setPinInput] = useState(pincode);
  const [pinResult, setPinResult] = useState(() => getDeliveryInfo(pincode));

  // Reviews state per product view (seeded from data)
  const [reviews, setReviews] = useState(product.reviews || []);
  const [helpfulVotes, setHelpfulVotes] = useState({});
  const [reviewFilter, setReviewFilter] = useState('all');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ author: '', city: '', rating: 5, title: '', comment: '' });

  // Q&A state
  const [qnaList, setQnaList] = useState(product.qna || []);
  const [qnaInput, setQnaInput] = useState('');

  // Frequently bought together selection
  const relatedFbt = useMemo(
    () =>
      (product.frequentlyBoughtWith || [])
        .map((id) => MARKETPLACE_PRODUCTS.find((p) => p.id === id))
        .filter(Boolean),
    [product]
  );
  const [fbtChecked, setFbtChecked] = useState(() => {
    const map = { [product.id]: true };
    (product.frequentlyBoughtWith || []).forEach((id) => {
      map[id] = true;
    });
    return map;
  });

  useEffect(() => {
    const idx = product.variants.findIndex((v) => v.label === '1 kg');
    setVariantIdx(idx >= 0 ? idx : 0);
    setActivePhoto(0);
    setZoomed(false);
    setQty(1);
    setReviews(product.reviews || []);
    setQnaList(product.qna || []);
    const map = { [product.id]: true };
    (product.frequentlyBoughtWith || []).forEach((id) => {
      map[id] = true;
    });
    setFbtChecked(map);
    scrollTo(0, 0);
  }, [product]);

  const { variant, price, mrp, discountPct } = getVariantPricing(product, variantIdx);
  const effectivePrice = subscribeSave ? Math.round(price * 0.95) : price;

  const handlePinCheck = (e) => {
    e.preventDefault();
    const cleaned = pinInput.replace(/\D/g, '').slice(0, 6);
    if (cleaned.length !== 6) {
      onShowToast?.('Enter a valid 6-digit pincode to check delivery.');
      return;
    }
    onChangePincode(cleaned);
    setPinResult(getDeliveryInfo(cleaned));
  };

  const handleMouseMove = (e) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  const fbtItems = [product, ...relatedFbt];
  const fbtSelectedItems = fbtItems.filter((item) => fbtChecked[item.id]);
  const fbtTotal = fbtSelectedItems.reduce((sum, item) => {
    const idx = item.id === product.id ? variantIdx : Math.max(0, item.variants.findIndex((v) => v.label === '1 kg'));
    return sum + getVariantPricing(item, idx).price;
  }, 0);

  const similarProducts = useMemo(
    () =>
      MARKETPLACE_PRODUCTS.filter(
        (p) => p.id !== product.id && (p.category === product.category || p.farm === product.farm)
      ).slice(0, 4),
    [product]
  );

  const filteredReviews = reviews.filter((r) => {
    if (reviewFilter === '5') return r.rating === 5;
    if (reviewFilter === '4') return r.rating === 4;
    return true;
  });

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!newReview.title.trim() || !newReview.comment.trim()) return;
    const entry = {
      id: `user-${Date.now()}`,
      author: newReview.author.trim() || 'CropSync Buyer',
      city: newReview.city.trim() || pinResult.city,
      rating: Number(newReview.rating),
      title: newReview.title.trim(),
      comment: newReview.comment.trim(),
      date: 'Just now',
      verified: true,
      helpful: 0,
      tag: 'Freshness',
    };
    setReviews([entry, ...reviews]);
    setNewReview({ author: '', city: '', rating: 5, title: '', comment: '' });
    setShowReviewForm(false);
    onShowToast?.('Thank you! Your review has been published.');
  };

  const handleAskQuestion = (e) => {
    e.preventDefault();
    if (!qnaInput.trim()) return;
    const newQ = {
      id: `q-${Date.now()}`,
      question: qnaInput.trim(),
      answer: `Thanks for asking! ${product.farm} packs batch ${product.specs.batchId} fresh every morning under ${product.specs.farmingMethod}.`,
      answeredBy: `${product.farm} · Instant Farm Desk`,
      date: 'Just now',
      votes: 1,
    };
    setQnaList([newQ, ...qnaList]);
    setQnaInput('');
    onShowToast?.('Question posted and answered by farm desk.');
  };

  return (
    <div className="pdp-shell">
      <div className="pdp-breadcrumb-bar">
        <div className="pdp-crumbs">
          <button type="button" onClick={onBack}>
            Marketplace
          </button>
          <span>›</span>
          <button type="button" onClick={onBack}>
            {product.category}
          </button>
          <span>›</span>
          <span>{product.name}</span>
        </div>
        <button type="button" className="pdp-back-btn" onClick={onBack}>
          ← Back to results
        </button>
      </div>

      <div className="pdp-main-grid">
        {/* Left Column: Image Gallery + Quick CTAs */}
        <div className="pdp-gallery">
          <div className="pdp-gallery-inner">
            <div className="pdp-thumbs">
              {product.gallery.map((img, i) => (
                <button
                  key={img.label + i}
                  type="button"
                  className={`pdp-thumb ${activePhoto === i ? 'active' : ''}`}
                  onClick={() => setActivePhoto(i)}
                  title={img.label}
                >
                  <img src={img.src} alt={img.label} />
                </button>
              ))}
            </div>
            <div
              className={`pdp-main-image-box ${zoomed ? 'zoomed' : ''}`}
              onClick={() => setZoomed((z) => !z)}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoomed(false)}
            >
              <span className="mp-card-badge assured">{product.badge}</span>
              <img
                src={product.gallery[activePhoto]?.src || product.image}
                alt={product.name}
                style={{
                  transform: zoomed ? 'scale(1.85)' : 'scale(1)',
                  transformOrigin: zoomOrigin,
                }}
              />
              <span className="pdp-zoom-hint">
                {zoomed ? 'Click to reset zoom' : '🔍 Click image to zoom'}
              </span>
            </div>
          </div>

          <div className="pdp-gallery-actions">
            <button type="button" onClick={() => onToggleWishlist(product.id)}>
              {isSaved ? '♥ Saved to Wishlist' : '♡ Save to Wishlist'}
            </button>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href).catch(() => {});
                onShowToast?.(`Copied link for ${product.name}`);
              }}
            >
              ↗ Share Batch Link
            </button>
          </div>
        </div>

        {/* Center Column: Product Info, Offers, Variants, Pincode, Specs */}
        <div>
          <span className="pdp-seller-link">
            Visit {product.farm} Store · {product.farmLocation} ({product.distanceLabel})
          </span>
          <h1 className="pdp-title">{product.fullTitle}</h1>
          <p className="pdp-sub">{product.subtitle}</p>

          <div className="pdp-rating-bar">
            <span className="mp-fk-rating">{product.rating.toFixed(1)} ★</span>
            <span className="pdp-stars">{renderStars(product.rating)}</span>
            <a href="#pdp-reviews" className="pdp-seller-link">
              {product.reviewCount + reviews.length - (product.reviews?.length || 0)} ratings & reviews
            </a>
            <span className="pdp-bought-badge">{product.boughtPastWeek} bought in past week</span>
            {product.assured && <span className="mp-assured-pill">✓ CropSync Assured</span>}
          </div>

          <div className="pdp-price-block">
            <span className="pdp-deal-pill">Harvest Direct Deal</span>
            <div className="pdp-price-line">
              <span className="pdp-discount-pct">-{discountPct}%</span>
              <span className="pdp-big-price">₹{effectivePrice}</span>
              <span className="pdp-unit-note">for {variant.label}</span>
            </div>
            <div className="pdp-mrp-line">
              M.R.P.: <del>₹{mrp}</del> (Retail comparison · You save ₹{mrp - effectivePrice})
            </div>
            <div className="pdp-tax-note">
              Inclusive of all taxes · 100% direct payout to {product.farm}
            </div>
          </div>

          {/* Available Offers */}
          <div className="pdp-offers-box">
            <h3>Available offers</h3>
            <div className="pdp-offer-list">
              {product.offers.map((offer) => (
                <div key={offer.tag} className="pdp-offer-item">
                  <span className="pdp-offer-tag">🏷 {offer.tag}</span>
                  <span>{offer.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pack Size Selector */}
          <div className="pdp-variants-box">
            <h3>
              Pack Size: <span style={{ color: '#166534' }}>{variant.label}</span>
            </h3>
            <div className="pdp-variant-grid">
              {product.variants.map((v, idx) => {
                const vp = getVariantPricing(product, idx);
                return (
                  <button
                    key={v.label}
                    type="button"
                    className={`pdp-variant-card ${variantIdx === idx ? 'active' : ''}`}
                    onClick={() => setVariantIdx(idx)}
                  >
                    {v.tag && <span className="pdp-variant-tag">{v.tag}</span>}
                    <b>{v.label}</b>
                    <span>₹{vp.price}</span>
                    <small style={{ color: '#565959', fontSize: 11 }}>
                      <del>₹{vp.mrp}</del> ({vp.discountPct}% off)
                    </small>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Delivery Pincode Check */}
          <div className="pdp-pincode-box">
            <div className="pdp-pincode-row">
              <b style={{ fontSize: 13.5, minWidth: 85 }}>Delivery</b>
              <form onSubmit={handlePinCheck} className="pdp-pincode-input-wrap">
                <span>📍</span>
                <input
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  maxLength={6}
                  placeholder="Enter Pincode"
                />
                <button type="submit" className="pdp-pincode-check-btn">
                  Check
                </button>
              </form>
            </div>
            <div className="pdp-delivery-status">
              <b>{pinResult.sameDay ? 'Same-Day Delivery:' : 'Next-Day Cold-Chain:'}</b>{' '}
              Arrives <b>{pinResult.eta}</b> via <b>{pinResult.hub}</b> ({pinResult.city}). Order before 2:00 PM for today’s slot.
            </div>
          </div>

          {/* Trust Icons */}
          <div className="pdp-trust-strip">
            <div className="pdp-trust-item">
              <span>🌱</span>
              <small>Harvested Today</small>
            </div>
            <div className="pdp-trust-item">
              <span>🔬</span>
              <small>Quality Checked</small>
            </div>
            <div className="pdp-trust-item">
              <span>↩️</span>
              <small>Instant Fresh Replacement</small>
            </div>
            <div className="pdp-trust-item">
              <span>🤝</span>
              <small>Direct Farmer Payout</small>
            </div>
          </div>

          {/* Highlights */}
          <div className="pdp-highlights">
            <h3>About this produce</h3>
            <ul>
              {product.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          {/* Batch Traceability & Specifications */}
          <div className="pdp-specs">
            <h3>Batch Traceability & Farm Specifications</h3>
            <table className="pdp-spec-table">
              <tbody>
                <tr>
                  <th>Batch Traceability ID</th>
                  <td><b>{product.specs.batchId}</b></td>
                </tr>
                <tr>
                  <th>Harvest Timestamp</th>
                  <td>{product.specs.harvestTime}</td>
                </tr>
                <tr>
                  <th>Farm & FPO Origin</th>
                  <td>{product.farm} · {product.specs.fpoPartner}</td>
                </tr>
                <tr>
                  <th>Farming Practice</th>
                  <td>{product.specs.farmingMethod}</td>
                </tr>
                <tr>
                  <th>Quality Grading</th>
                  <td>{product.specs.grading}</td>
                </tr>
                <tr>
                  <th>Shelf Life & Storage</th>
                  <td>{product.specs.shelfLife} — {product.specs.storageTip}</td>
                </tr>
                <tr>
                  <th>Eco Packaging</th>
                  <td>{product.specs.packType}</td>
                </tr>
              </tbody>
            </table>

            <div className="pdp-fair-price-card">
              <b>Transparent Farm-to-Table Price Comparison (per kg)</b>
              <div className="pdp-fair-bars">
                <div>
                  <small>APMC Mandi Benchmark</small>
                  <strong>₹{product.mandiAvgPrice}</strong>
                </div>
                <div style={{ borderColor: '#166534', background: '#eaf5ed' }}>
                  <small>CropSync Direct</small>
                  <strong style={{ color: '#166534' }}>₹{product.price}</strong>
                </div>
                <div>
                  <small>Traditional Retail</small>
                  <strong>₹{product.retailAvgPrice}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Amazon-Style Buy Box */}
        <aside className="pdp-buybox">
          <div className="pdp-buybox-price">
            ₹{effectivePrice * qty}{' '}
            <span style={{ fontSize: 12, fontWeight: 500, color: '#565959' }}>
              ({qty} × {variant.label})
            </span>
          </div>
          <div className="pdp-buybox-delivery">
            <b>FREE delivery</b> <span style={{ color: '#007600', fontWeight: 700 }}>{pinResult.eta}</span>
            <br />
            <small style={{ color: '#565959' }}>
              Delivering to {pinResult.city} ({pincode}) · {product.distanceLabel}
            </small>
          </div>

          <div className="pdp-stock-ok">
            In Stock ({product.stockKg} kg ready)
          </div>

          <div className="pdp-buybox-qty">
            <label htmlFor="pdp-qty-select"><b>Quantity:</b></label>
            <select
              id="pdp-qty-select"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5, 8, 10].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'pack' : 'packs'}
                </option>
              ))}
            </select>
          </div>

          <div className="pdp-subscribe-box">
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={subscribeSave}
                onChange={(e) => setSubscribeSave(e.target.checked)}
              />
              <span>
                <b>Weekly Farm Refill:</b> Save extra 5% (₹{Math.round(price * 0.95)}/pack)
              </span>
            </label>
          </div>

          <div className="pdp-buybox-ctas">
            <button
              type="button"
              className="mp-btn-cart"
              onClick={() => onAddToCart(product, variantIdx, qty, subscribeSave)}
            >
              Add to Cart
            </button>
            <button
              type="button"
              className="mp-btn-buy"
              onClick={() => onBuyNow(product, variantIdx, qty, subscribeSave)}
            >
              Buy Now
            </button>
          </div>

          <div className="pdp-buybox-meta">
            <div>
              <span>Ships from</span>
              <b>{product.farm}</b>
            </div>
            <div>
              <span>Fulfilled by</span>
              <b>CropSync Cold-Chain</b>
            </div>
            <div>
              <span>Payment</span>
              <b>UPI, Cards, Cash on Delivery</b>
            </div>
            <div>
              <span>Replacement</span>
              <b>Instant Fresh Guarantee</b>
            </div>
          </div>
        </aside>
      </div>

      {/* Frequently Bought Together */}
      {relatedFbt.length > 0 && (
        <section className="pdp-section-wrap">
          <h2>Frequently bought together</h2>
          <div className="pdp-fbt-box">
            <div className="pdp-fbt-items">
              {fbtItems.map((item, idx) => {
                const vIdx = item.id === product.id ? variantIdx : Math.max(0, item.variants.findIndex((v) => v.label === '1 kg'));
                const vp = getVariantPricing(item, vIdx);
                return (
                  <React.Fragment key={item.id}>
                    {idx > 0 && <span style={{ fontSize: 22, color: '#565959', fontWeight: 700 }}>+</span>}
                    <label className="pdp-fbt-item" style={{ cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={!!fbtChecked[item.id]}
                        onChange={(e) =>
                          setFbtChecked({ ...fbtChecked, [item.id]: e.target.checked })
                        }
                      />
                      <img src={item.image} alt={item.name} />
                      <div>
                        <b style={{ fontSize: 13, display: 'block' }}>{item.name}</b>
                        <small style={{ color: '#565959' }}>{vp.variant.label}</small>
                        <div style={{ fontWeight: 700, color: '#b12704', fontSize: 13 }}>
                          ₹{vp.price}
                        </div>
                      </div>
                    </label>
                  </React.Fragment>
                );
              })}
            </div>
            <div className="pdp-fbt-summary">
              <div style={{ fontSize: 13, marginBottom: 8 }}>
                Total for {fbtSelectedItems.length} items:{' '}
                <b style={{ fontSize: 18, color: '#b12704' }}>₹{fbtTotal}</b>
              </div>
              <button
                type="button"
                className="mp-btn-cart"
                style={{ width: '100%' }}
                disabled={fbtSelectedItems.length === 0}
                onClick={() => {
                  fbtSelectedItems.forEach((item) => {
                    const vIdx = item.id === product.id ? variantIdx : Math.max(0, item.variants.findIndex((v) => v.label === '1 kg'));
                    onAddToCart(item, vIdx, 1);
                  });
                }}
              >
                Add {fbtSelectedItems.length} to Cart
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Customer Ratings & Reviews */}
      <section className="pdp-section-wrap" id="pdp-reviews">
        <h2>Customer Ratings & Reviews</h2>
        <div className="pdp-reviews-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span className="pdp-stars" style={{ fontSize: 20 }}>{renderStars(product.rating)}</span>
              <b style={{ fontSize: 18 }}>{product.rating} out of 5</b>
            </div>
            <p style={{ fontSize: 13, color: '#565959', margin: '0 0 14px' }}>
              {product.reviewCount} verified farm-order ratings
            </p>
            {[5, 4, 3, 2, 1].map((star) => {
              const pct = product.ratingBreakdown?.[star] || 0;
              return (
                <div key={star} className="pdp-hist-row">
                  <span>{star} star</span>
                  <div className="pdp-hist-bar">
                    <div className="pdp-hist-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span>{pct}%</span>
                </div>
              );
            })}

            <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid #eaeded' }}>
              <b style={{ display: 'block', fontSize: 14, marginBottom: 4 }}>Review this produce</b>
              <small style={{ display: 'block', color: '#565959', marginBottom: 10 }}>
                Share freshness and delivery feedback with other local families.
              </small>
              <button
                type="button"
                className="pdp-back-btn"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => setShowReviewForm((s) => !s)}
              >
                {showReviewForm ? 'Cancel review' : '✍ Write a customer review'}
              </button>
            </div>
          </div>

          <div>
            {showReviewForm && (
              <form className="pdp-review-form" onSubmit={handleSubmitReview}>
                <b style={{ fontSize: 15 }}>Write your review for {product.name}</b>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 130px', gap: 8 }}>
                  <input
                    placeholder="Your name"
                    value={newReview.author}
                    onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                  />
                  <input
                    placeholder="City (e.g. Coimbatore)"
                    value={newReview.city}
                    onChange={(e) => setNewReview({ ...newReview, city: e.target.value })}
                  />
                  <select
                    value={newReview.rating}
                    onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                  >
                    <option value={5}>5 ★ Excellent</option>
                    <option value={4}>4 ★ Good</option>
                    <option value={3}>3 ★ Average</option>
                    <option value={2}>2 ★ Fair</option>
                    <option value={1}>1 ★ Poor</option>
                  </select>
                </div>
                <input
                  required
                  placeholder="Headline (e.g. Super fresh and sweet)"
                  value={newReview.title}
                  onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                />
                <textarea
                  required
                  rows={3}
                  placeholder="How was the freshness, packaging, and delivery speed?"
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                />
                <button type="submit" className="mp-btn-cart" style={{ width: 'fit-content', padding: '8px 20px' }}>
                  Submit Review
                </button>
              </form>
            )}

            <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
              {[
                ['all', `All Reviews (${reviews.length})`],
                ['5', '5 Star Only'],
                ['4', '4 Star Only'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`mp-variant-pill ${reviewFilter === key ? 'active' : ''}`}
                  onClick={() => setReviewFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            {filteredReviews.length === 0 ? (
              <p style={{ color: '#565959', fontSize: 13 }}>
                No written reviews match this filter yet. Be the first to review!
              </p>
            ) : (
              filteredReviews.map((rev) => {
                const isHelpful = !!helpfulVotes[rev.id];
                return (
                  <article key={rev.id} className="pdp-review-card">
                    <div className="pdp-review-head">
                      <span className="mp-fk-rating">{rev.rating} ★</span>
                      <b>{rev.title}</b>
                      {rev.verified && <span className="pdp-verified">✓ Verified Purchase</span>}
                    </div>
                    <small style={{ color: '#565959', display: 'block', marginBottom: 6 }}>
                      By {rev.author} ({rev.city}) · {rev.date}
                    </small>
                    <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5 }}>{rev.comment}</p>
                    <button
                      type="button"
                      className="pdp-helpful-btn"
                      onClick={() =>
                        setHelpfulVotes({ ...helpfulVotes, [rev.id]: !isHelpful })
                      }
                    >
                      👍 Helpful ({rev.helpful + (isHelpful ? 1 : 0)})
                    </button>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Customer Questions & Answers */}
      <section className="pdp-section-wrap">
        <h2>Customer Questions & Answers</h2>
        <form
          onSubmit={handleAskQuestion}
          style={{ display: 'flex', gap: 10, maxWidth: 680, marginBottom: 16 }}
        >
          <input
            value={qnaInput}
            onChange={(e) => setQnaInput(e.target.value)}
            placeholder="Have a question about harvest time, organic certification, or delivery?"
            style={{
              flex: 1,
              border: '1px solid #cfd7d2',
              borderRadius: 6,
              padding: '9px 12px',
              fontSize: 13.5,
            }}
          />
          <button type="submit" className="mp-btn-cart" style={{ flex: '0 0 auto', padding: '9px 18px' }}>
            Ask Farm
          </button>
        </form>
        <div className="pdp-qna-box">
          {qnaList.length === 0 ? (
            <p style={{ color: '#565959', fontSize: 13, margin: 0 }}>
              No questions asked yet for this batch. Ask a question above!
            </p>
          ) : (
            qnaList.map((item) => (
              <div key={item.id} className="pdp-qna-row">
                <div style={{ fontSize: 13.5, marginBottom: 4 }}>
                  <b>Q:</b> {item.question}
                </div>
                <div style={{ fontSize: 13.5, color: '#1b3d2b' }}>
                  <b>A:</b> {item.answer}
                </div>
                <small style={{ color: '#565959', display: 'block', marginTop: 4 }}>
                  Answered by {item.answeredBy} · {item.date}
                </small>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Related Products */}
      <section className="pdp-section-wrap">
        <h2>Similar Fresh Produce Nearby</h2>
        <div className="mp-grid">
          {similarProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              cart={[]}
              onOpenProduct={onOpenProduct}
              onAddToCart={onAddToCart}
              onUpdateQty={() => {}}
              onBuyNow={onBuyNow}
              isSaved={false}
              onToggleWishlist={onToggleWishlist}
              deliveryInfo={pinResult}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function Marketplace({
  cart,
  setCart,
  go,
  selectedProductId,
  setSelectedProductId,
  wishlist,
  toggleWishlist,
  pincode,
  setPincode,
  showToast,
  marketPreset,
}) {
  const [search, setSearch] = useState(marketPreset?.search || '');
  const [searchCategory, setSearchCategory] = useState(marketPreset?.category || 'All Produce');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState(marketPreset?.category || 'All Produce');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [maxPrice, setMaxPrice] = useState(200);
  const [minRating, setMinRating] = useState(0);
  const [maxDistance, setMaxDistance] = useState(50);
  const [onlyOrganic, setOnlyOrganic] = useState(!!marketPreset?.onlyOrganic);

  useEffect(() => {
    if (!marketPreset) return;
    setSearch(marketPreset.search || '');
    setSelectedCategory(marketPreset.category || 'All Produce');
    setSearchCategory(marketPreset.category || 'All Produce');
    setOnlyOrganic(!!marketPreset.onlyOrganic);
  }, [marketPreset]);
  const [onlyHarvestToday, setOnlyHarvestToday] = useState(false);
  const [onlySameDay, setOnlySameDay] = useState(false);
  const [selectedFarms, setSelectedFarms] = useState([]);

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [pincodeModalOpen, setPincodeModalOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  const deliveryInfo = useMemo(() => getDeliveryInfo(pincode), [pincode]);
  const allFarms = useMemo(
    () => Array.from(new Set(MARKETPLACE_PRODUCTS.map((p) => p.farm))),
    []
  );

  const addToCart = (product, variantIdx = 0, qty = 1, subscribe = false) => {
    const { variant, price, mrp } = getVariantPricing(product, variantIdx);
    const unitPrice = subscribe ? Math.round(price * 0.95) : price;
    const key = `${product.id}__${variant.label}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          variantLabel: variant.label,
          farm: product.farm,
          price: unitPrice,
          mrp,
          image: product.image,
          distanceLabel: product.distanceLabel,
          qty,
          subscribe,
        },
      ];
    });
    showToast?.(`Added ${qty} × ${product.name} (${variant.label}) to basket`);
  };

  const updateCartQty = (key, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, qty: newQty } : item))
    );
  };

  const buyNow = (product, variantIdx = 0, qty = 1, subscribe = false) => {
    addToCart(product, variantIdx, qty, subscribe);
    go('cart');
  };

  const totalCartCount = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

  const activeProduct = useMemo(
    () => MARKETPLACE_PRODUCTS.find((p) => p.id === selectedProductId) || null,
    [selectedProductId]
  );

  const searchSuggestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return MARKETPLACE_PRODUCTS.filter(
      (p) =>
        (searchCategory === 'All Produce' || p.category === searchCategory) &&
        (p.name.toLowerCase().includes(q) ||
          p.farm.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [search, searchCategory]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = MARKETPLACE_PRODUCTS.filter((p) => {
      const cat = selectedCategory !== 'All Produce' ? selectedCategory : searchCategory;
      if (cat !== 'All Produce' && p.category !== cat) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.farm.toLowerCase().includes(q) &&
        !p.subtitle.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (p.price > maxPrice) return false;
      if (p.rating < minRating) return false;
      if (p.distanceKm > maxDistance) return false;
      if (onlyOrganic && !p.organic) return false;
      if (onlyHarvestToday && !p.harvestedToday) return false;
      if (onlySameDay && !p.sameDayEligible) return false;
      if (selectedFarms.length > 0 && !selectedFarms.includes(p.farm)) return false;
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'distance') list = [...list].sort((a, b) => a.distanceKm - b.distanceKm);
    else if (sortBy === 'discount') {
      list = [...list].sort(
        (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp
      );
    }
    return list;
  }, [
    search,
    searchCategory,
    selectedCategory,
    maxPrice,
    minRating,
    maxDistance,
    onlyOrganic,
    onlyHarvestToday,
    onlySameDay,
    selectedFarms,
    sortBy,
  ]);

  const clearAllFilters = () => {
    setSearch('');
    setSearchCategory('All Produce');
    setSelectedCategory('All Produce');
    setMaxPrice(200);
    setMinRating(0);
    setMaxDistance(50);
    setOnlyOrganic(false);
    setOnlyHarvestToday(false);
    setOnlySameDay(false);
    setSelectedFarms([]);
    setSortBy('featured');
  };

  const renderFilterControls = () => (
    <>
      <div className="mp-sidebar-head">
        <h2>Filters</h2>
        <button type="button" className="mp-clear-link" onClick={clearAllFilters}>
          Clear all
        </button>
      </div>

      <div className="mp-filter-group">
        <h3>Delivery & Freshness</h3>
        <label className="mp-check">
          <input
            type="checkbox"
            checked={onlySameDay}
            onChange={(e) => setOnlySameDay(e.target.checked)}
          />
          Same-Day Delivery (Before 2 PM)
        </label>
        <label className="mp-check">
          <input
            type="checkbox"
            checked={onlyHarvestToday}
            onChange={(e) => setOnlyHarvestToday(e.target.checked)}
          />
          Harvested Today
        </label>
        <label className="mp-check">
          <input
            type="checkbox"
            checked={onlyOrganic}
            onChange={(e) => setOnlyOrganic(e.target.checked)}
          />
          Organic Certified
        </label>
      </div>

      <div className="mp-filter-group">
        <h3>Category</h3>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`mp-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            <span>{cat}</span>
            <span>
              {cat === 'All Produce'
                ? MARKETPLACE_PRODUCTS.length
                : MARKETPLACE_PRODUCTS.filter((p) => p.category === cat).length}
            </span>
          </button>
        ))}
      </div>

      <div className="mp-filter-group">
        <h3>Max Price (₹{maxPrice})</h3>
        <div className="mp-price-range">
          <span style={{ fontSize: 11 }}>₹30</span>
          <input
            type="range"
            min={30}
            max={200}
            step={5}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
          <span style={{ fontSize: 11 }}>₹200</span>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
          {[40, 60, 100, 200].map((val) => (
            <button
              key={val}
              type="button"
              className={`mp-variant-pill ${maxPrice === val ? 'active' : ''}`}
              onClick={() => setMaxPrice(val)}
            >
              {val === 200 ? 'All' : `Under ₹${val}`}
            </button>
          ))}
        </div>
      </div>

      <div className="mp-filter-group">
        <h3>Customer Rating</h3>
        {[
          [4.5, '4.5 ★ & above'],
          [4, '4.0 ★ & above'],
          [0, 'All ratings'],
        ].map(([val, label]) => (
          <button
            key={label}
            type="button"
            className={`mp-filter-btn ${minRating === val ? 'active' : ''}`}
            onClick={() => setMinRating(val)}
          >
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="mp-filter-group">
        <h3>Farm Distance</h3>
        {[
          [5, 'Within 5 km'],
          [10, 'Within 10 km'],
          [15, 'Within 15 km'],
          [50, 'All distances'],
        ].map(([km, label]) => (
          <button
            key={label}
            type="button"
            className={`mp-filter-btn ${maxDistance === km ? 'active' : ''}`}
            onClick={() => setMaxDistance(km)}
          >
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="mp-filter-group">
        <h3>Verified Farms & FPOs</h3>
        {allFarms.map((farm) => (
          <label key={farm} className="mp-check">
            <input
              type="checkbox"
              checked={selectedFarms.includes(farm)}
              onChange={(e) => {
                if (e.target.checked) setSelectedFarms([...selectedFarms, farm]);
                else setSelectedFarms(selectedFarms.filter((f) => f !== farm));
              }}
            />
            {farm}
          </label>
        ))}
      </div>
    </>
  );

  return (
    <div className="mp-shell">
      {/* Sticky Amazon / Flipkart Top Utility Bar */}
      <div className="mp-topbar">
        <button
          type="button"
          className="mp-deliver-btn"
          onClick={() => setPincodeModalOpen(true)}
        >
          <span>📍</span>
          <div>
            <small>Deliver to {deliveryInfo.city}</small>
            <b>{pincode} · Change</b>
          </div>
        </button>

        <div className="mp-search-wrap">
          <select
            className="mp-search-cat"
            value={searchCategory}
            onChange={(e) => {
              setSearchCategory(e.target.value);
              setSelectedCategory(e.target.value);
            }}
            aria-label="Filter by category"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            className="mp-search-input"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setShowSuggestions(true);
              if (selectedProductId) setSelectedProductId(null);
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
            placeholder="Search CropSync for fresh tomatoes, Perambalur onions, organic vendakkai, farms..."
          />
          {search && (
            <button
              type="button"
              className="mp-search-clear"
              onClick={() => setSearch('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
          <button
            type="button"
            className="mp-search-submit"
            onClick={() => {
              setSelectedProductId(null);
              setShowSuggestions(false);
            }}
          >
            🔍 Search
          </button>

          {showSuggestions && searchSuggestions.length > 0 && (
            <div className="mp-suggestions">
              {searchSuggestions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="mp-suggestion-item"
                  onMouseDown={() => {
                    setSelectedProductId(item.id);
                    setShowSuggestions(false);
                  }}
                >
                  <img src={item.image} alt={item.name} />
                  <div>
                    <b>{item.name}</b>
                    <small>{item.farm} · {item.category} · {item.distanceLabel}</small>
                  </div>
                  <span className="mp-suggestion-price">₹{item.price}/kg</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mp-top-actions">
          <button
            type="button"
            className="mp-top-pill"
            onClick={() => go('consumer')}
          >
            👤 Account & Orders
          </button>
          <button
            type="button"
            className={`mp-top-pill ${wishlist.length ? 'active' : ''}`}
            onClick={() => setWishlistOpen(true)}
          >
            ♡ Saved <span className="mp-badge-count">{wishlist.length}</span>
          </button>
          <button type="button" className="mp-top-pill" onClick={() => go('cart')}>
            🛒 Basket <span className="mp-badge-count">{totalCartCount}</span>
          </button>
        </div>
      </div>

      {/* Category Strip */}
      <div className="mp-catbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`mp-cat-tab ${selectedCategory === cat && !activeProduct ? 'active' : ''}`}
            onClick={() => {
              setSelectedCategory(cat);
              setSelectedProductId(null);
            }}
          >
            {cat}
          </button>
        ))}
        <button
          type="button"
          className={`mp-cat-tab ${onlyOrganic ? 'active' : ''}`}
          onClick={() => {
            setOnlyOrganic((v) => !v);
            setSelectedProductId(null);
          }}
        >
          🌿 Organic Only
        </button>
        <button
          type="button"
          className={`mp-cat-tab ${maxPrice === 40 ? 'active' : ''}`}
          onClick={() => {
            setMaxPrice((v) => (v === 40 ? 200 : 40));
            setSelectedProductId(null);
          }}
        >
          💸 Under ₹40
        </button>
      </div>

      {/* PDP vs Marketplace Catalog */}
      {activeProduct ? (
        <ProductDetailView
          product={activeProduct}
          onBack={() => setSelectedProductId(null)}
          onOpenProduct={(id) => setSelectedProductId(id)}
          onAddToCart={addToCart}
          onBuyNow={buyNow}
          isSaved={wishlist.includes(activeProduct.id)}
          onToggleWishlist={toggleWishlist}
          pincode={pincode}
          onChangePincode={setPincode}
          onShowToast={showToast}
        />
      ) : (
        <>
          <div className="mp-deal-strip">
            <div>
              <b>⚡ Morning Harvest Deals:</b> Direct from {allFarms.length} verified farms & FPOs ·{' '}
              <b>FREE Same-Day Delivery</b> ({deliveryInfo.eta}) on orders above ₹199 · Use{' '}
              <b>FARM10</b> for 10% off
            </div>
            <div className="mp-deal-pills">
              <span className="mp-deal-tag">✓ 0% Middlemen</span>
              <span className="mp-deal-tag">✓ Batch QR Traceable</span>
            </div>
          </div>

          <div className="mp-container">
            <aside className="mp-sidebar">{renderFilterControls()}</aside>

            <main className="mp-main">
              <div className="mp-results-bar">
                <div className="mp-results-count">
                  Showing <b>1–{filteredProducts.length}</b> of {MARKETPLACE_PRODUCTS.length} fresh farm listings
                  {selectedCategory !== 'All Produce' ? ` in "${selectedCategory}"` : ''}
                  {search ? ` for "${search}"` : ''}
                </div>

                <div className="mp-results-controls">
                  <button
                    type="button"
                    className="mp-mobile-filter-btn"
                    onClick={() => setMobileFilterOpen(true)}
                  >
                    ☰ Filters
                  </button>

                  <select
                    className="mp-sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort produce"
                  >
                    <option value="featured">Sort by: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Avg. Customer Review</option>
                    <option value="distance">Nearest Farm First</option>
                    <option value="discount">Biggest Discount %</option>
                  </select>

                  <div className="mp-view-toggle">
                    <button
                      type="button"
                      className={viewMode === 'grid' ? 'active' : ''}
                      onClick={() => setViewMode('grid')}
                    >
                      ⊞ Grid
                    </button>
                    <button
                      type="button"
                      className={viewMode === 'list' ? 'active' : ''}
                      onClick={() => setViewMode('list')}
                    >
                      ☰ List
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filter Chips */}
              {(selectedCategory !== 'All Produce' ||
                onlyOrganic ||
                onlyHarvestToday ||
                onlySameDay ||
                maxPrice < 200 ||
                minRating > 0 ||
                maxDistance < 50 ||
                selectedFarms.length > 0 ||
                search) && (
                <div className="mp-active-chips">
                  {selectedCategory !== 'All Produce' && (
                    <span className="mp-chip">
                      {selectedCategory}
                      <button type="button" onClick={() => setSelectedCategory('All Produce')}>
                        ✕
                      </button>
                    </span>
                  )}
                  {onlyOrganic && (
                    <span className="mp-chip">
                      Organic
                      <button type="button" onClick={() => setOnlyOrganic(false)}>
                        ✕
                      </button>
                    </span>
                  )}
                  {onlyHarvestToday && (
                    <span className="mp-chip">
                      Harvested Today
                      <button type="button" onClick={() => setOnlyHarvestToday(false)}>
                        ✕
                      </button>
                    </span>
                  )}
                  {onlySameDay && (
                    <span className="mp-chip">
                      Same-Day Delivery
                      <button type="button" onClick={() => setOnlySameDay(false)}>
                        ✕
                      </button>
                    </span>
                  )}
                  {maxPrice < 200 && (
                    <span className="mp-chip">
                      Under ₹{maxPrice}
                      <button type="button" onClick={() => setMaxPrice(200)}>
                        ✕
                      </button>
                    </span>
                  )}
                  {minRating > 0 && (
                    <span className="mp-chip">
                      {minRating}★ & up
                      <button type="button" onClick={() => setMinRating(0)}>
                        ✕
                      </button>
                    </span>
                  )}
                  {maxDistance < 50 && (
                    <span className="mp-chip">
                      ≤ {maxDistance} km
                      <button type="button" onClick={() => setMaxDistance(50)}>
                        ✕
                      </button>
                    </span>
                  )}
                  {selectedFarms.map((f) => (
                    <span key={f} className="mp-chip">
                      {f}
                      <button
                        type="button"
                        onClick={() => setSelectedFarms(selectedFarms.filter((x) => x !== f))}
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                  {search && (
                    <span className="mp-chip">
                      "{search}"
                      <button type="button" onClick={() => setSearch('')}>
                        ✕
                      </button>
                    </span>
                  )}
                </div>
              )}

              {filteredProducts.length === 0 ? (
                <div
                  style={{
                    background: '#fff',
                    borderRadius: 8,
                    padding: '48px 24px',
                    textAlign: 'center',
                    border: '1px solid #e0e4e8',
                  }}
                >
                  <div style={{ fontSize: 42, marginBottom: 8 }}>🌾</div>
                  <h3 style={{ margin: '0 0 6px' }}>No produce matches these filters</h3>
                  <p style={{ color: '#565959', fontSize: 13.5, margin: '0 0 16px' }}>
                    Try widening your distance or price range to see all fresh farm harvests.
                  </p>
                  <button
                    type="button"
                    className="mp-btn-cart"
                    style={{ padding: '10px 22px' }}
                    onClick={clearAllFilters}
                  >
                    Reset all filters
                  </button>
                </div>
              ) : (
                <div className={`mp-grid ${viewMode === 'list' ? 'list' : ''}`}>
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      cart={cart}
                      onOpenProduct={(id) => setSelectedProductId(id)}
                      onAddToCart={addToCart}
                      onUpdateQty={updateCartQty}
                      onBuyNow={buyNow}
                      isSaved={wishlist.includes(product.id)}
                      onToggleWishlist={toggleWishlist}
                      deliveryInfo={deliveryInfo}
                    />
                  ))}
                </div>
              )}
            </main>
          </div>
        </>
      )}

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="mp-drawer-backdrop" onClick={() => setMobileFilterOpen(false)}>
          <div className="mp-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <b>Filter Produce</b>
              <button type="button" onClick={() => setMobileFilterOpen(false)}>
                ✕ Close
              </button>
            </div>
            {renderFilterControls()}
          </div>
        </div>
      )}

      {pincodeModalOpen && (
        <PincodeModal
          pincode={pincode}
          onApply={setPincode}
          onClose={() => setPincodeModalOpen(false)}
        />
      )}

      {wishlistOpen && (
        <WishlistModal
          wishlistIds={wishlist}
          onClose={() => setWishlistOpen(false)}
          onSelectProduct={(id) => setSelectedProductId(id)}
          onToggleWishlist={toggleWishlist}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
}

export function MarketplaceCart({ cart, setCart, go, pincode, showToast, onOrderCreated }) {
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [slot, setSlot] = useState('today');
  const [payment, setPayment] = useState('upi');
  const [orderPlaced, setOrderPlaced] = useState(null);

  const deliveryInfo = getDeliveryInfo(pincode);

  const subtotal = cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const mrpTotal = cart.reduce((sum, item) => sum + (item.mrp || item.price) * (item.qty || 1), 0);
  const retailSavings = Math.max(0, mrpTotal - subtotal);
  const promoDiscount = promoApplied ? Math.min(50, Math.round(subtotal * 0.1)) : 0;
  const deliveryFee = subtotal >= 199 || subtotal === 0 ? 0 : 25;
  const grandTotal = subtotal - promoDiscount + deliveryFee;

  const updateQty = (key, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, qty: nextQty } : item))
    );
  };

  const applyPromo = (e) => {
    e.preventDefault();
    if (promo.trim().toUpperCase() === 'FARM10') {
      setPromoApplied(true);
      showToast?.('Promo code FARM10 applied! 10% off up to ₹50.');
    } else {
      showToast?.('Try promo code FARM10 for 10% instant savings.');
    }
  };

  const handleCheckout = () => {
    const orderId = `CS-${Math.floor(100000 + Math.random() * 900000)}`;
    const chosenSlot = slot === 'today' ? deliveryInfo.eta : 'Tomorrow, 7 AM – 10 AM';
    const paymentLabel =
      payment === 'upi'
        ? 'UPI (karthik.s@okicici)'
        : payment === 'card'
          ? 'RuPay Card •••• 4821'
          : 'Cash / UPI on Delivery';
    const newOrder = {
      id: orderId,
      date: 'Just now',
      period: '30d',
      status: 'Preparing Farm Harvest',
      statusType: 'transit',
      slot: chosenSlot,
      shipTo: `Karthik Sundaram · ${deliveryInfo.city}`,
      pincode,
      hub: deliveryInfo.hub,
      paymentMethod: paymentLabel,
      courier: 'Assigning EV Cold-Chain Rider',
      deliveryOtp: String(Math.floor(1000 + Math.random() * 9000)),
      totalPaid: grandTotal,
      retailMrp: mrpTotal,
      savings: retailSavings + promoDiscount,
      farmerPayout: Math.round(grandTotal * 0.77),
      stepIndex: 1,
      items: cart.map((item) => ({
        productId: item.id,
        name: item.name,
        variantLabel: item.variantLabel,
        qty: item.qty || 1,
        price: item.price * (item.qty || 1),
        farm: item.farm,
        farmLocation: `${deliveryInfo.city} Direct Corridor`,
        batchId: `CS-LIVE-${orderId.slice(-3)}`,
        image: item.image,
      })),
      timeline: [
        { time: 'Just now', label: 'Order Confirmed & Farm Harvest Assigned', done: true },
        { time: 'Pending', label: `Grade-A Sorting & Packing at ${deliveryInfo.hub}`, done: false, current: true },
        { time: 'Upcoming', label: 'Chilled EV Crate Dispatch', done: false },
        { time: chosenSlot, label: `Delivery to ${deliveryInfo.city} (${pincode})`, done: false },
      ],
    };
    onOrderCreated?.(newOrder);
    setOrderPlaced({
      orderId,
      total: grandTotal,
      savings: retailSavings + promoDiscount,
      slot: chosenSlot,
      city: deliveryInfo.city,
    });
    setCart([]);
  };

  if (orderPlaced) {
    return (
      <div className="mp-cart-page">
        <div
          className="mp-cart-box"
          style={{ maxWidth: 640, margin: '24px auto', textAlign: 'center', padding: 36 }}
        >
          <div style={{ fontSize: 52 }}>✅</div>
          <h1 style={{ fontSize: 28, margin: '10px 0 6px', color: '#166534' }}>
            Order Confirmed! ({orderPlaced.orderId})
          </h1>
          <p style={{ color: '#565959', fontSize: 14.5, margin: '0 0 18px' }}>
            Your fresh farm basket has been dispatched to {deliveryInfo.hub}.
            <br />
            Expected arrival: <b>{orderPlaced.slot}</b> ({orderPlaced.city})
          </p>
          <div
            style={{
              background: '#f4faf5',
              border: '1px solid #cbe2cf',
              borderRadius: 8,
              padding: 14,
              marginBottom: 20,
              fontSize: 13.5,
            }}
          >
            Total Paid: <b>₹{orderPlaced.total}</b> · Direct Farm Savings:{' '}
            <b style={{ color: '#166534' }}>₹{orderPlaced.savings}</b>
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="mp-btn-cart"
              style={{ flex: '0 0 auto', padding: '10px 22px' }}
              onClick={() => go('marketplace')}
            >
              Continue Shopping
            </button>
            <button
              type="button"
              className="mp-btn-buy"
              style={{ flex: '0 0 auto', padding: '10px 22px' }}
              onClick={() => go('consumer')}
            >
              View Consumer Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mp-cart-page">
      {cart.length === 0 ? (
        <div
          className="mp-cart-box"
          style={{ maxWidth: 680, margin: '28px auto', textAlign: 'center', padding: 48 }}
        >
          <div style={{ fontSize: 54 }}>🛒</div>
          <h1 style={{ fontSize: 28, margin: '10px 0 6px' }}>Your CropSync Basket is empty</h1>
          <p style={{ color: '#565959', marginBottom: 22 }}>
            Explore morning-harvested vegetables direct from verified local farms.
          </p>
          <button
            type="button"
            className="mp-btn-cart"
            style={{ padding: '12px 26px', fontSize: 14 }}
            onClick={() => go('marketplace')}
          >
            Browse Fresh Marketplace →
          </button>
        </div>
      ) : (
        <div className="mp-cart-grid">
          <section className="mp-cart-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
              <h1 style={{ margin: 0, fontSize: 24 }}>Shopping Basket</h1>
              <span style={{ fontSize: 13, color: '#565959' }}>
                {cart.reduce((s, i) => s + (i.qty || 1), 0)} items
              </span>
            </div>
            {subtotal < 199 && (
              <div
                style={{
                  background: '#fff8e7',
                  border: '1px solid #f2d593',
                  borderRadius: 6,
                  padding: '8px 12px',
                  fontSize: 12.5,
                  marginBottom: 12,
                }}
              >
                Add <b>₹{199 - subtotal}</b> more to unlock <b>FREE Same-Day Delivery</b>!
              </div>
            )}

            {cart.map((item) => (
              <div key={item.key} className="mp-cart-item">
                <img src={item.image} alt={item.name} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                    <b style={{ fontSize: 16 }}>{item.name}</b>
                    <b style={{ fontSize: 17 }}>₹{item.price * (item.qty || 1)}</b>
                  </div>
                  <div style={{ fontSize: 12.5, color: '#565959', margin: '4px 0' }}>
                    Pack: <b>{item.variantLabel}</b> · Sold by {item.farm} ({item.distanceLabel})
                    {item.subscribe ? ' · Weekly Refill (-5%)' : ''}
                  </div>
                  <div style={{ fontSize: 12, color: '#007600', fontWeight: 600 }}>
                    In Stock · Eligible for {deliveryInfo.eta}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
                    <div className="mp-qty-stepper" style={{ flex: '0 0 120px' }}>
                      <button type="button" onClick={() => updateQty(item.key, (item.qty || 1) - 1)}>
                        −
                      </button>
                      <span>{item.qty || 1}</span>
                      <button type="button" onClick={() => updateQty(item.key, (item.qty || 1) + 1)}>
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="mp-clear-link"
                      onClick={() => updateQty(item.key, 0)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>

          <aside className="mp-cart-box">
            <h2 style={{ margin: '0 0 14px', fontSize: 18 }}>Price & Checkout Summary</h2>

            <form onSubmit={applyPromo} style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <input
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="Promo code (FARM10)"
                style={{
                  flex: 1,
                  border: '1px solid #cfd7d2',
                  borderRadius: 6,
                  padding: '8px 10px',
                  fontSize: 13,
                }}
              />
              <button
                type="submit"
                style={{
                  border: '1px solid #166534',
                  color: '#166534',
                  fontWeight: 700,
                  borderRadius: 6,
                  padding: '0 14px',
                  fontSize: 12.5,
                }}
              >
                Apply
              </button>
            </form>

            <div style={{ display: 'grid', gap: 8, fontSize: 13.5, marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Price ({cart.reduce((s, i) => s + (i.qty || 1), 0)} items)</span>
                <span>₹{mrpTotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#26a541' }}>
                <span>Direct Farm Discount</span>
                <span>− ₹{retailSavings}</span>
              </div>
              {promoDiscount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#26a541' }}>
                  <span>Coupon (FARM10)</span>
                  <span>− ₹{promoDiscount}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Cold-Chain Delivery</span>
                <span style={{ color: deliveryFee === 0 ? '#26a541' : '#0f1111', fontWeight: 700 }}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <hr style={{ border: 0, borderTop: '1px solid #eaeded', margin: '4px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 800 }}>
                <span>Order Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            <div
              style={{
                background: '#eaf5ed',
                color: '#166534',
                padding: '8px 10px',
                borderRadius: 6,
                fontSize: 12.5,
                fontWeight: 700,
                marginBottom: 14,
              }}
            >
              🎉 You save ₹{retailSavings + promoDiscount} vs retail stores!
            </div>

            <div style={{ marginBottom: 12 }}>
              <b style={{ fontSize: 12.5, display: 'block', marginBottom: 6 }}>Delivery Slot ({deliveryInfo.city})</b>
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #cfd7d2', fontSize: 13 }}
              >
                <option value="today">Same-Day ({deliveryInfo.eta})</option>
                <option value="tomorrow">Tomorrow Morning (7:00 AM – 10:00 AM)</option>
              </select>
            </div>

            <div style={{ marginBottom: 16 }}>
              <b style={{ fontSize: 12.5, display: 'block', marginBottom: 6 }}>Payment Mode</b>
              <select
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
                style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #cfd7d2', fontSize: 13 }}
              >
                <option value="upi">UPI (GPay / PhonePe / BHIM)</option>
                <option value="card">Credit / Debit / RuPay Card</option>
                <option value="cod">Cash / UPI on Delivery</option>
              </select>
            </div>

            <button
              type="button"
              className="mp-btn-buy"
              style={{ width: '100%', padding: '12px 16px', fontSize: 14 }}
              onClick={handleCheckout}
            >
              Proceed to Place Order →
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
