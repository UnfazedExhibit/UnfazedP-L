// Unfazed P&L — main app

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#D4FF3F",
  "detailLevel": "detailed",
  "showPct": true
}/*EDITMODE-END*/;

const ACCENTS = {
  "#D4FF3F": "Acid Lime",
  "#FF6B35": "Blaze Orange",
  "#5B8DEF": "Electric Blue",
  "#C77DFF": "Ultraviolet",
};

function deepClone(x) { return JSON.parse(JSON.stringify(x)); }

// Build a year-to-date roll-up of completed 2026 markets (excludes projected/upcoming).
function buildYTD(events) {
  const inc = events.filter((e) => e.yearLabel === "2026");
  const mk = (getter) => inc
    .map((e) => ({ label: e.host, note: e.monthLabel + " " + e.yearLabel, amount: sumGroup(getter(e)) }))
    .filter((x) => x.amount > 0);
  const sponsorship = mk((e) => e.revenue.sponsorship);
  const marketing = mk((e) => e.costs.marketing);
  const last = inc[inc.length - 1];
  return {
    id: "ytd-2026",
    ytd: true,
    host: "Year to Date",
    monthLabel: "YTD",
    yearLabel: "2026",
    dateLong: last ? "Through " + last.dateLong : "2026",
    venue: inc.length + (inc.length === 1 ? " event" : " events"),
    city: "2026 season",
    attendance: inc.reduce((a, e) => a + (e.attendance || 0), 0),
    headerNote: "Roll-up of all 2026 markets \u2014 " + inc.map((e) => e.host).join(", ") + ". Includes DDG (projected from 2025) and Quavo (upcoming \u2014 tickets still TBD, sponsorship projected).",
    revenue: {
      vendor: mk((e) => e.revenue.vendor),
      ticket: mk((e) => e.revenue.ticket),
      ...(sponsorship.length ? { sponsorship } : {}),
    },
    costs: {
      venue: mk((e) => e.costs.venue),
      host: mk((e) => e.costs.host),
      ...(marketing.length ? { marketing } : {}),
    },
  };
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [events, setEvents] = React.useState(() => deepClone(window.UNFAZED_EVENTS));
  const [sel, setSel] = React.useState(0);

  // apply accent to root
  React.useEffect(() => {
    document.documentElement.style.setProperty("--accent", t.accent);
  }, [t.accent]);

  const isYTD = sel === "ytd";
  const ytd = buildYTD(events);
  const ev = isYTD ? ytd : events[sel];
  const totals = computeTotals(ev);
  const detailed = t.detailLevel === "detailed";
  const showPct = !!t.showPct;
  const readOnly = isYTD;

  const editItem = (kind, group, idx, value) => {
    if (typeof sel !== "number") return;
    setEvents((prev) => {
      const next = deepClone(prev);
      next[sel][kind][group][idx].amount = value;
      return next;
    });
  };

  const revSegments = [
    { label: "Vendor", value: totals.vendor, color: "var(--accent)" },
    { label: "Ticket", value: totals.ticket, color: "#9AE6B4" },
    { label: "Sponsorship", value: totals.sponsorship, color: "#5B8DEF" },
  ];
  const costSegments = [
    { label: "Venue", value: totals.venue, color: "#FF8FA3" },
    { label: "Host", value: totals.host, color: "#FFB86B" },
  ];

  return (
    <div className="app">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand__mark">U</div>
          <div className="brand__txt">
            <div className="brand__name">UNFAZED</div>
            <div className="brand__sub">Streetwear Market</div>
          </div>
        </div>
        <div className="rail-label">Roll-up</div>
        <button className={"ytd-tab" + (isYTD ? " ytd-tab--active" : "")} onClick={() => setSel("ytd")}>
          <span className="ytd-tab__k">YTD</span>
          <span className="ytd-tab__y">2026</span>
          <span className={"ytd-tab__net " + (computeTotals(ytd).net >= 0 ? "is-pos" : "is-neg")}>{fmtCompact(computeTotals(ytd).net)}</span>
        </button>
        <div className="rail-label">2025–26 Season · P&amp;L</div>
        <nav className="ev-list">
          {events.map((e, i) => (
            <EventListItem key={e.id} ev={e} active={i === sel} onClick={() => setSel(i)} />
          ))}
        </nav>
        <div className="sidebar__foot">
          <div className="foot__org">Unfazed Exhibit LLC</div>
          <div className="foot__note">Figures are editable — click any number.</div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">
        <header className="ev-head">
          <div className="ev-head__left">
            <div className="ev-head__eyebrow">{isYTD ? "YTD 2026" : (ev.monthLabel + " " + ev.yearLabel)} · Profit &amp; Loss{ev.projected && <span className="proj-pill">Projected · 2025 figures</span>}{isYTD && <span className="proj-pill">Incl. projected</span>}</div>
            <h1 className="ev-head__title">{ev.host}</h1>
            <div className="ev-head__meta">
              <span>{ev.dateLong}</span><i />
              <span>{ev.venue}</span><i />
              <span>{ev.city}</span><i />
              <span>{ev.attendance ? ev.attendance.toLocaleString() + " attendees" : "Attendance TBD"}</span>
            </div>
            {ev.headerNote && <div className="ev-head__note">{ev.headerNote}</div>}
          </div>
          <div className={"ev-head__stamp " + (totals.net >= 0 ? "is-pos" : "is-neg")}>
            <span>NET</span>{fmtUSD(totals.net)}
          </div>
        </header>

        {/* METRICS */}
        <section className="metrics">
          <MetricCard label="Total Revenue" value={fmtUSD(totals.totalRevenue)} sub={isYTD ? (ev.revenue.vendor.length + " markets") : `${ev.revenue.sponsorship ? "3" : "2"} streams`} tone="rev" />
          <MetricCard label="Total Cost" value={fmtUSD(totals.totalCost)} sub={ev.costs.marketing ? "Venue + Host + Mktg" : "Venue + Host"} tone="cost" />
          <MetricCard label="Net Profit" value={fmtUSD(totals.net)} sub={totals.net >= 0 ? "Profit" : "Loss"} tone={totals.net >= 0 ? "net" : "neg"} />
          <MetricCard label="Net Margin" value={fmtPct(totals.margin)} sub="of revenue" tone="margin" />
        </section>

        {/* COMPOSITION */}
        <section className="comp-grid">
          <div className="comp-card">
            <div className="comp-card__title">Revenue mix</div>
            <CompositionBar segments={revSegments} total={totals.totalRevenue} />
          </div>
          <div className="comp-card">
            <div className="comp-card__title">Cost mix</div>
            <CompositionBar segments={costSegments} total={totals.totalCost} />
          </div>
        </section>

        {/* STATEMENT */}
        <section className="statement">
          <div className="stmt-colhead">
            <span>Line item</span>
            <span className="stmt-colhead__right">
              {showPct && <em>% of rev</em>}
              <em>Amount</em>
            </span>
          </div>

          <div className="stmt-section">
            <div className="stmt-section__head">
              <span className="stmt-section__kicker rev">Revenue</span>
              <span className="stmt-section__total">{fmtUSD(totals.totalRevenue)}</span>
            </div>
            <PnLGroup title="Vendor Revenue" items={ev.revenue.vendor} subtotal={totals.vendor}
              totalRevenue={totals.totalRevenue} showPct={showPct} detailed={detailed} readOnly={readOnly}
              onEditItem={(i, v) => editItem("revenue", "vendor", i, v)} />
            <PnLGroup title={ev.ticketTitle || "Ticket Revenue"} items={ev.revenue.ticket} subtotal={totals.ticket}
              totalRevenue={totals.totalRevenue} showPct={showPct} detailed={detailed} tbd={ev.ticketTBD} readOnly={readOnly}
              onEditItem={(i, v) => editItem("revenue", "ticket", i, v)} />
            {ev.revenue.sponsorship && (
              <PnLGroup title="Sponsorship Revenue" items={ev.revenue.sponsorship} subtotal={totals.sponsorship}
                totalRevenue={totals.totalRevenue} showPct={showPct} detailed={detailed} tbd={ev.sponsorshipTBD} readOnly={readOnly}
                onEditItem={(i, v) => editItem("revenue", "sponsorship", i, v)} />
            )}
            <div className="row row--total">
              <div className="row__label"><span>Total Revenue</span></div>
              {showPct && <div className="row__pct">100.0%</div>}
              <div className="row__amt row__amt--grand">{fmtUSD(totals.totalRevenue)}</div>
            </div>
          </div>

          <div className="stmt-section">
            <div className="stmt-section__head">
              <span className="stmt-section__kicker cost">Costs</span>
              <span className="stmt-section__total is-cost">({fmtUSD(totals.totalCost)})</span>
            </div>
            <PnLGroup title="Venue Cost" items={ev.costs.venue} subtotal={totals.venue} isCost
              totalRevenue={totals.totalRevenue} showPct={showPct} detailed={detailed} readOnly={readOnly}
              onEditItem={(i, v) => editItem("costs", "venue", i, v)} />
            <PnLGroup title="Host Cost" items={ev.costs.host} subtotal={totals.host} isCost
              totalRevenue={totals.totalRevenue} showPct={showPct} detailed={detailed} tbd={ev.hostTBD} readOnly={readOnly}
              onEditItem={(i, v) => editItem("costs", "host", i, v)} />
            {ev.costs.marketing && (
              <PnLGroup title="Marketing Cost" items={ev.costs.marketing} subtotal={totals.marketing} isCost
                totalRevenue={totals.totalRevenue} showPct={showPct} detailed={detailed} readOnly={readOnly}
                onEditItem={(i, v) => editItem("costs", "marketing", i, v)} />
            )}
            <div className="row row--total">
              <div className="row__label"><span>Total Costs</span></div>
              {showPct && <div className="row__pct">{fmtPct((totals.totalCost / totals.totalRevenue) * 100)}</div>}
              <div className="row__amt row__amt--grand row__amt--cost">({fmtUSD(totals.totalCost)})</div>
            </div>
          </div>

          <div className={"netbar " + (totals.net >= 0 ? "is-pos" : "is-neg")}>
            <div className="netbar__l">
              <span className="netbar__label">Net Profit</span>
              <span className="netbar__margin">{fmtPct(totals.margin)} margin</span>
            </div>
            <div className="netbar__amt">{fmtUSD(totals.net)}</div>
          </div>
          <div className="net-note">{isYTD ? "Year-to-date across completed 2026 markets. Click an event in the rail to edit its figures." : "Profit goes towards the next host & event set-up costs."}</div>
        </section>

        <footer className="main__foot">Unfazed Streetwear Market · {isYTD ? "YTD 2026 roll-up" : ev.host + " · " + ev.dateLong} — internal P&amp;L{isYTD ? "" : ", figures editable"}</footer>

        {ev.image && (
          <section className="source-card">
            <div className="source-card__bar">
              <span className="source-card__label">{ev.imageCaption || "Source document"}</span>
              <a className="source-card__open" href={ev.image} target="_blank" rel="noopener">Open full ↗</a>
            </div>
            <div className="source-card__media">
              <a href={ev.image} target="_blank" rel="noopener"><img className="source-card__img" src={ev.image} alt="Source ticketing report" /></a>
            </div>
          </section>
        )}
      </main>

      {/* TWEAKS */}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme" />
        <TweakColor label="Accent" value={t.accent} options={Object.keys(ACCENTS)} onChange={(v) => setTweak("accent", v)} />
        <TweakSection label="Statement" />
        <TweakRadio label="Detail" value={t.detailLevel} options={["compact", "detailed"]} onChange={(v) => setTweak("detailLevel", v)} />
        <TweakToggle label="Show % of revenue" value={t.showPct} onChange={(v) => setTweak("showPct", v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
