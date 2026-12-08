import React, { useState, useMemo } from 'react';

const COMMODITY_DATA = {
  'Tomato (Hybrid Desi)': {
    belt: 'Pollachi & Dindigul Belt',
    baseModal: 2260,
    historyOffsets: [-210, -170, -195, -135, -110, -70, -85, -35, 0],
    forecastOffsets: [0, 40, 80, 125, 155, 180, 190],
    bandSpread: 95,
    inflowChange: '-12%',
    demandChange: '+19%',
    confidence: 86,
    signalTitle: 'Upward pressure',
    signalReason:
      'Reduced Pollachi gate arrivals alongside rising Chennai & Coimbatore weekend household orders are lifting modal rates.',
    productId: 'organic-tomatoes',
  },
  'Red Onion (Samba)': {
    belt: 'Perambalur & Trichy Belt',
    baseModal: 2480,
    historyOffsets: [-120, -145, -100, -90, -60, -40, -50, -15, 0],
    forecastOffsets: [0, 25, 45, 70, 95, 115, 130],
    bandSpread: 110,
    inflowChange: '-6%',
    demandChange: '+11%',
    confidence: 89,
    signalTitle: 'Steady bullish',
    signalReason:
      'Dry-cured Perambalur arrivals remain balanced with consistent urban catering demand across Tamil Nadu hubs.',
    productId: 'red-onions',
  },
  'Ooty Carrot (Hill Grade)': {
    belt: 'Ketti Valley, Nilgiris',
    baseModal: 2940,
    historyOffsets: [160, 140, 110, 95, 65, 50, 30, 15, 0],
    forecastOffsets: [0, -25, -45, -60, -40, -15, 10],
    bandSpread: 120,
    inflowChange: '+14%',
    demandChange: '+6%',
    confidence: 83,
    signalTitle: 'Mid-week dip, weekend rebound',
    signalReason:
      'Peak Nilgiris harvest arrivals soften Tuesday–Thursday prices before rebounding cleanly for Saturday retail restocking.',
    productId: 'fresh-carrots',
  },
  'Green Chilli (Cumbum)': {
    belt: 'Cumbum Valley, Theni',
    baseModal: 4650,
    historyOffsets: [-320, -280, -240, -180, -150, -110, -70, -30, 0],
    forecastOffsets: [0, 75, 140, 210, 260, 310, 340],
    bandSpread: 165,
    inflowChange: '-15%',
    demandChange: '+24%',
    confidence: 85,
    signalTitle: 'Strong surge expected',
    signalReason:
      'Lower afternoon pickings in Theni combined with strong wholesale orders from Madurai and Chennai drive rapid gains.',
    productId: 'green-chilli',
  },
  'Fresh Potato (Table)': {
    belt: 'Ottanchatram, Dindigul',
    baseModal: 2120,
    historyOffsets: [-65, -50, -70, -45, -30, -20, -25, -10, 0],
    forecastOffsets: [0, 15, 25, 35, 45, 50, 55],
    bandSpread: 70,
    inflowChange: '+2%',
    demandChange: '+7%',
    confidence: 91,
    signalTitle: 'Stable equilibrium',
    signalReason:
      'Adequate cold-store buffer keeps price swings minimal; steady margin gain available via direct FPO packs.',
    productId: 'fresh-potatoes',
  },
  'Ladies Finger (Bhindi)': {
    belt: 'Pollachi & Erode Belt',
    baseModal: 3420,
    historyOffsets: [-180, -160, -120, -135, -90, -65, -45, -20, 0],
    forecastOffsets: [0, 45, 95, 140, 175, 205, 220],
    bandSpread: 130,
    inflowChange: '-9%',
    demandChange: '+16%',
    confidence: 84,
    signalTitle: 'Firm upward trend',
    signalReason:
      'Tender Grade-A morning harvests are seeing faster sell-outs on direct consumer baskets across Chennai & Salem.',
    productId: 'ladies-finger',
  },
};

const TN_MARKETS = {
  'Koyambedu Wholesale, Chennai': { factor: 1.04, code: 'Chennai', hubNote: 'High Metro Demand' },
  'Uzhavar Sandhai, Coimbatore': { factor: 1.0, code: 'Coimbatore', hubNote: 'Origin Belt Hub' },
  'Mattuthavani Mandi, Madurai': { factor: 0.98, code: 'Madurai', hubNote: 'South TN Gateway' },
  'Gandhi Market, Tiruchirappalli': { factor: 0.97, code: 'Trichy', hubNote: 'Delta Transit Hub' },
  'Leigh Bazaar, Salem': { factor: 0.99, code: 'Salem', hubNote: 'Central Agro Yard' },
};

const GRADES = {
  Premium: 1.08,
  Standard: 1.0,
  'Fair Average (FAQ)': 0.93,
};

const DAY_LABELS = ['Today', 'Tomorrow', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6'];

export default function PricesForecast({ showToast, go, goMarketplace }) {
  const [crop, setCrop] = useState('Tomato (Hybrid Desi)');
  const [market, setMarket] = useState('Koyambedu Wholesale, Chennai');
  const [grade, setGrade] = useState('Premium');
  const [activeDay, setActiveDay] = useState(5);
  const [volumeQtl, setVolumeQtl] = useState(5);
  const [alertSubscribed, setAlertSubscribed] = useState(false);
  const [scheduledSlot, setScheduledSlot] = useState(null);
  const [lastRefreshed, setLastRefreshed] = useState('Updated just now');

  const computed = useMemo(() => {
    const spec = COMMODITY_DATA[crop] || COMMODITY_DATA['Tomato (Hybrid Desi)'];
    const mkt = TN_MARKETS[market] || TN_MARKETS['Koyambedu Wholesale, Chennai'];
    const gradeMult = GRADES[grade] || 1.0;
    const scale = mkt.factor * gradeMult;

    const history = spec.historyOffsets.map((off) =>
      Math.round((spec.baseModal + off) * scale)
    );
    const forecastPrices = spec.forecastOffsets.map((off) =>
      Math.round((spec.baseModal + off) * scale)
    );
    const currentPrice = forecastPrices[0];
    const target7Price = forecastPrices[forecastPrices.length - 1];
    const changePct = (((target7Price - currentPrice) / currentPrice) * 100).toFixed(1);

    const spread = Math.round(spec.bandSpread * scale);
    const lowerBand = forecastPrices.map((p, idx) =>
      idx === 0 ? p : Math.round(p - spread * (0.45 + idx * 0.1))
    );
    const upperBand = forecastPrices.map((p, idx) =>
      idx === 0 ? p : Math.round(p + spread * (0.45 + idx * 0.1))
    );

    const allVals = [...history, ...lowerBand, ...upperBand];
    const minVal = Math.floor((Math.min(...allVals) - 80) / 50) * 50;
    const maxVal = Math.ceil((Math.max(...allVals) + 80) / 50) * 50;
    const range = Math.max(100, maxVal - minVal);

    // Chart coordinates inside SVG 680 x 230
    const padLeft = 18;
    const padRight = 662;
    const totalPoints = history.length + forecastPrices.length - 1; // 15 points (0..14)
    const stepX = (padRight - padLeft) / (totalPoints - 1);
    const toY = (val) => Math.round(212 - ((val - minVal) / range) * 190);

    const histCoords = history.map((val, i) => [Math.round(padLeft + i * stepX), toY(val)]);
    const splitIdx = history.length - 1;
    const foreCoords = forecastPrices.map((val, i) => [
      Math.round(padLeft + (splitIdx + i) * stepX),
      toY(val),
    ]);
    const upperCoords = upperBand.map((val, i) => [
      Math.round(padLeft + (splitIdx + i) * stepX),
      toY(val),
    ]);
    const lowerCoords = lowerBand.map((val, i) => [
      Math.round(padLeft + (splitIdx + i) * stepX),
      toY(val),
    ]);

    const historyPath = histCoords
      .map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0]} ${pt[1]}`)
      .join(' ');
    const forecastPath = foreCoords
      .map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0]} ${pt[1]}`)
      .join(' ');
    const bandAreaPath = [
      ...upperCoords.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0]} ${pt[1]}`),
      ...[...lowerCoords].reverse().map((pt) => `L${pt[0]} ${pt[1]}`),
      'Z',
    ].join(' ');

    const dailyForecast = forecastPrices.map((p, idx) => {
      const pct = (((p - currentPrice) / currentPrice) * 100).toFixed(1);
      const label = idx === 0 ? 'Baseline' : `${Number(pct) >= 0 ? '+' : ''}${pct}%`;
      return {
        day: DAY_LABELS[idx],
        price: p,
        perKg: Math.round(p / 100),
        deltaLabel: label,
      };
    });

    const bestDayIdx = forecastPrices.reduce(
      (best, p, i, arr) => (p > arr[best] ? i : best),
      0
    );

    const marketComparison = Object.entries(TN_MARKETS).map(([mktName, info]) => {
      const s = info.factor * gradeMult;
      const nowP = Math.round(spec.baseModal * s);
      const endP = Math.round((spec.baseModal + spec.forecastOffsets[6]) * s);
      const pct = (((endP - nowP) / nowP) * 100).toFixed(1);
      return {
        name: mktName,
        city: info.code,
        hubNote: info.hubNote,
        todayPrice: nowP,
        targetPrice: endP,
        delta: `${Number(pct) >= 0 ? '+' : ''}${pct}%`,
      };
    });

    return {
      spec,
      currentPrice,
      target7Price,
      changePct,
      lowerEnd: lowerBand[lowerBand.length - 1],
      upperEnd: upperBand[upperBand.length - 1],
      yTicks: [
        minVal,
        Math.round(minVal + range * 0.33),
        Math.round(minVal + range * 0.66),
        maxVal,
      ],
      historyPath,
      forecastPath,
      bandAreaPath,
      splitX: histCoords[histCoords.length - 1][0],
      splitY: histCoords[histCoords.length - 1][1],
      foreCoords,
      dailyForecast,
      bestDayIdx,
      marketComparison,
    };
  }, [crop, market, grade]);

  const selectedForecast = computed.dailyForecast[activeDay] || computed.dailyForecast[0];
  const sellTodayValue = volumeQtl * computed.currentPrice;
  const targetDayValue = volumeQtl * selectedForecast.price;
  const netGain = targetDayValue - sellTodayValue;

  const handleExportCsv = () => {
    const rows = [
      ['Day', 'Commodity', 'Tamil Nadu Mandi', 'Grade', 'Modal Price (INR/qtl)', 'Approx INR/kg', 'Change vs Today'],
      ...computed.dailyForecast.map((d) => [
        d.day,
        crop,
        market,
        grade,
        d.price,
        d.perKg,
        d.deltaLabel,
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cropsync-${crop.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-forecast.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast?.(`Exported 7-day ${crop} forecast CSV`);
  };

  return (
    <main className="price-v3" style={{ maxWidth: 1500, padding: '32px max(2.5vw, 20px) 64px' }}>
      <section className="price-v3-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <p>AI-POWERED TAMIL NADU MANDI INTELLIGENCE</p>
          <h1>Know where the price is heading before you sell.</h1>
          <span>
            Live model calibrated across Koyambedu, Coimbatore, Madurai, Trichy &amp; Salem APMC hubs · {lastRefreshed}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="outline"
            onClick={() => {
              setAlertSubscribed((v) => !v);
              showToast?.(
                !alertSubscribed
                  ? `Price alert enabled for ${crop} at ${market}`
                  : `Price alert paused for ${crop}`
              );
            }}
          >
            {alertSubscribed ? '✓ Price Alert Active' : '🔔 Set Price Alert'}
          </button>
          <button type="button" className="outline" onClick={handleExportCsv}>
            ⬇ Export CSV
          </button>
        </div>
      </section>

      {/* Interactive Controls */}
      <section className="price-v3-controls">
        <label>
          COMMODITY / VARIETY
          <select
            value={crop}
            onChange={(e) => {
              setCrop(e.target.value);
              setScheduledSlot(null);
            }}
          >
            {Object.keys(COMMODITY_DATA).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label>
          TAMIL NADU MANDI / UZHAVAR SANDHAI
          <select
            value={market}
            onChange={(e) => {
              setMarket(e.target.value);
              setScheduledSlot(null);
            }}
          >
            {Object.keys(TN_MARKETS).map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>

        <label>
          QUALITY GRADE
          <select value={grade} onChange={(e) => setGrade(e.target.value)}>
            {Object.keys(GRADES).map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() => {
            setLastRefreshed(`Refreshed at ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`);
            showToast?.(`Forecast synced for ${crop} · ${market}`);
          }}
        >
          ↻ Refresh Live Signal
        </button>
      </section>

      {/* Dynamic KPI Strip */}
      <section className="price-v3-stats">
        <article>
          <small>Current Modal Price</small>
          <b>₹{computed.currentPrice.toLocaleString('en-IN')}/q</b>
          <span>≈ ₹{Math.round(computed.currentPrice / 100)}/kg · {computed.spec.belt}</span>
        </article>
        <article>
          <small>7-Day Estimate</small>
          <b>₹{computed.target7Price.toLocaleString('en-IN')}/q</b>
          <span style={{ color: Number(computed.changePct) >= 0 ? '#166534' : '#b45309', fontWeight: 700 }}>
            {Number(computed.changePct) >= 0 ? '↑' : '↓'} {Math.abs(Number(computed.changePct))}% projected
          </span>
        </article>
        <article>
          <small>Model Confidence</small>
          <b>{computed.spec.confidence}%</b>
          <span>Trained on TN APMC arrivals &amp; demand</span>
        </article>
        <article>
          <small>Expected 85% Band</small>
          <b>
            ₹{computed.lowerEnd.toLocaleString('en-IN')}–₹{computed.upperEnd.toLocaleString('en-IN')}
          </b>
          <span>Peak window: {DAY_LABELS[computed.bestDayIdx]}</span>
        </article>
      </section>

      {/* Main Chart & Signal Insight */}
      <section className="price-v3-main">
        <article className="price-v3-chart">
          <header>
            <div>
              <h2>{crop} price trajectory</h2>
              <p>
                {market} · {grade} grade · Highlighted: <b>{selectedForecast.day} (₹{selectedForecast.price.toLocaleString('en-IN')}/q)</b>
              </p>
            </div>
            <span>● Live econometrics model</span>
          </header>

          <div className="price-v3-graph">
            <svg viewBox="0 0 680 240" aria-label={`${crop} 7-day price trend chart`}>
              <path d={computed.bandAreaPath} fill="#9ad58a55" />
              <path
                d={computed.historyPath}
                fill="none"
                stroke="#185d42"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={computed.forecastPath}
                fill="none"
                stroke="#44a35d"
                strokeWidth="4.5"
                strokeDasharray="9 7"
                strokeLinecap="round"
              />
              <line
                x1={computed.splitX}
                x2={computed.splitX}
                y1="10"
                y2="215"
                stroke="#1e704d"
                strokeDasharray="5 5"
              />
              <circle cx={computed.splitX} cy={computed.splitY} r="7" fill="#133928" />
              {computed.foreCoords[activeDay] && (
                <circle
                  cx={computed.foreCoords[activeDay][0]}
                  cy={computed.foreCoords[activeDay][1]}
                  r="8"
                  fill="#febd69"
                  stroke="#133928"
                  strokeWidth="3"
                />
              )}
            </svg>
            <div>
              {computed.yTicks.map((tick) => (
                <i key={tick}>₹{tick.toLocaleString('en-IN')}</i>
              ))}
            </div>
          </div>

          <footer style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <span>● Observed mandi price &nbsp; ╌ 7-day forecast &nbsp; ▰ 85% confidence band</span>
            <button
              type="button"
              style={{ color: '#166534', fontWeight: 700 }}
              onClick={() => goMarketplace?.({ search: crop.split(' ')[0] })}
            >
              View live farm batches in Marketplace →
            </button>
          </footer>
        </article>

        <aside className="price-v3-insight">
          <small>MARKET SIGNAL</small>
          <h2>{computed.spec.signalTitle}</h2>
          <b style={{ color: Number(computed.changePct) >= 0 ? '#1d774f' : '#b45309' }}>
            {Number(computed.changePct) >= 0 ? '+' : ''}
            {computed.changePct}%
          </b>
          <p>{computed.spec.signalReason}</p>
          <div>
            <span>
              Arrivals
              <strong>{computed.spec.inflowChange}</strong>
            </span>
            <span>
              Buyer interest
              <strong>{computed.spec.demandChange}</strong>
            </span>
            <span>
              Best window
              <strong>{DAY_LABELS[computed.bestDayIdx]}</strong>
            </span>
            <span>
              Direct retail gap
              <strong>+26% margin</strong>
            </span>
          </div>
          <button
            type="button"
            className="outline"
            style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }}
            onClick={() => go('demand')}
          >
            Inspect 7-Day Buyer Demand →
          </button>
        </aside>
      </section>

      {/* Interactive 7-Day Daily Forecast Strip */}
      <section className="price-v3-days">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 }}>
          <h2>7-Day Daily Modal Forecast (Click any day to simulate harvest value)</h2>
          <span style={{ fontSize: 12, color: '#586e60' }}>
            Peak estimate: <b>{DAY_LABELS[computed.bestDayIdx]}</b> at ₹
            {computed.dailyForecast[computed.bestDayIdx].price.toLocaleString('en-IN')}/q
          </span>
        </div>
        <div>
          {computed.dailyForecast.map((d, i) => (
            <button
              key={d.day}
              type="button"
              className={activeDay === i ? 'selected' : ''}
              onClick={() => setActiveDay(i)}
            >
              <small>
                {d.day} {i === computed.bestDayIdx ? '★ Peak' : ''}
              </small>
              <b>₹{d.price.toLocaleString('en-IN')}</b>
              <span>
                {d.deltaLabel} · ₹{d.perKg}/kg
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Cross-Tamil Nadu Mandi Comparison Matrix */}
      <section
        style={{
          marginTop: 18,
          background: '#fff',
          border: '1px solid #d7e4dc',
          borderRadius: 12,
          padding: 20,
          boxShadow: '0 2px 7px #153c2810',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 18 }}>Compare {crop} Across Tamil Nadu Mandis</h2>
            <p style={{ margin: '4px 0 0', fontSize: 12, color: '#5e7366' }}>
              Click any Tamil Nadu market row to switch your active forecast chart.
            </p>
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#166534' }}>Grade: {grade}</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #d8e5da', textAlign: 'left', color: '#586e60', fontSize: 11.5 }}>
                <th style={{ padding: '10px 8px' }}>Mandi Hub</th>
                <th style={{ padding: '10px 8px' }}>Role</th>
                <th style={{ padding: '10px 8px' }}>Today Modal</th>
                <th style={{ padding: '10px 8px' }}>7-Day Forecast</th>
                <th style={{ padding: '10px 8px' }}>Trend</th>
                <th style={{ padding: '10px 8px', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {computed.marketComparison.map((row) => {
                const isSelected = row.name === market;
                return (
                  <tr
                    key={row.name}
                    onClick={() => setMarket(row.name)}
                    style={{
                      borderBottom: '1px solid #edf2ed',
                      background: isSelected ? '#eff8f1' : 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    <td style={{ padding: '11px 8px', fontWeight: 700 }}>{row.name}</td>
                    <td style={{ padding: '11px 8px', color: '#586e60' }}>{row.hubNote}</td>
                    <td style={{ padding: '11px 8px', fontWeight: 700 }}>₹{row.todayPrice.toLocaleString('en-IN')}/q</td>
                    <td style={{ padding: '11px 8px', fontWeight: 800, color: '#166534' }}>
                      ₹{row.targetPrice.toLocaleString('en-IN')}/q
                    </td>
                    <td style={{ padding: '11px 8px', fontWeight: 700, color: '#166534' }}>{row.delta}</td>
                    <td style={{ padding: '11px 8px', textAlign: 'right' }}>
                      <span
                        style={{
                          fontSize: 11.5,
                          fontWeight: 700,
                          color: isSelected ? '#166534' : '#395244',
                        }}
                      >
                        {isSelected ? '✓ Active' : 'Select →'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Harvest Profit Calculator */}
      <section className="price-v3-action" style={{ marginTop: 18, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 420px' }}>
          <p>INTERACTIVE FARMER HARVEST CALCULATOR</p>
          <h2>Plan your harvest batch for {selectedForecast.day}</h2>
          <span>
            Volume: <b>{volumeQtl} Quintals ({volumeQtl * 100} kg)</b> · Sell today value:{' '}
            <b>₹{sellTodayValue.toLocaleString('en-IN')}</b> → {selectedForecast.day} estimate:{' '}
            <b style={{ color: '#166534' }}>₹{targetDayValue.toLocaleString('en-IN')}</b> (
            <b style={{ color: netGain >= 0 ? '#166534' : '#b45309' }}>
              {netGain >= 0 ? `+₹${netGain.toLocaleString('en-IN')}` : `-₹${Math.abs(netGain).toLocaleString('en-IN')}`}
            </b>
            )
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14, flexWrap: 'wrap' }}>
            <input
              type="range"
              min={1}
              max={25}
              value={volumeQtl}
              onChange={(e) => setVolumeQtl(Number(e.target.value))}
              aria-label="Harvest volume in quintals"
              style={{ width: 180, accentColor: '#166534' }}
            />
            {[2, 5, 10, 20].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setVolumeQtl(q)}
                style={{
                  padding: '5px 11px',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 700,
                  border: '1px solid #bdd2c1',
                  background: volumeQtl === q ? '#133928' : '#fff',
                  color: volumeQtl === q ? '#fff' : '#133928',
                }}
              >
                {q} qtl
              </button>
            ))}
          </div>

          {scheduledSlot && (
            <div
              style={{
                marginTop: 12,
                background: '#dcfce7',
                border: '1px solid #86efac',
                borderRadius: 8,
                padding: '8px 12px',
                fontSize: 12.5,
                fontWeight: 700,
                color: '#14532d',
              }}
            >
              ✓ Pickup slot reserved: {scheduledSlot}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            const msg = `${volumeQtl} qtl ${crop} for ${selectedForecast.day} via ${market}`;
            setScheduledSlot(msg);
            showToast?.(`Harvest window scheduled: ${msg}`);
          }}
        >
          Schedule harvest window →
        </button>
      </section>
    </main>
  );
}
