// Unfazed P&L — presentational components. Exports to window at bottom.

const fmtUSD = (n) => {
  const v = Math.round(Number(n) || 0);
  return "$" + v.toLocaleString("en-US");
};
const fmtPct = (n) => (Number.isFinite(n) ? n.toFixed(1) + "%" : "—");
const fmtCompact = (n) => {
  const v = Math.round(Number(n) || 0);
  if (Math.abs(v) >= 1000) return "$" + (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + "k";
  return "$" + v;
};

// ---- live calc helpers ----
function sumGroup(items) {
  return (items || []).reduce((a, b) => a + (Number(b.amount) || 0), 0);
}
function computeTotals(ev) {
  const r = ev.revenue, c = ev.costs;
  const vendor = sumGroup(r.vendor);
  const ticket = sumGroup(r.ticket);
  const sponsorship = sumGroup(r.sponsorship);
  const venue = sumGroup(c.venue);
  const host = sumGroup(c.host);
  const marketing = sumGroup(c.marketing);
  const totalRevenue = vendor + ticket + sponsorship;
  const totalCost = venue + host + marketing;
  const net = totalRevenue - totalCost;
  const margin = totalRevenue ? (net / totalRevenue) * 100 : 0;
  return { vendor, ticket, sponsorship, venue, host, marketing, totalRevenue, totalCost, net, margin };
}

// ---- editable currency input ----
function EditableAmount({ value, onChange, strong }) {
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const display = editing ? draft : fmtUSD(value);
  return (
    <input
      className={"amt-input" + (strong ? " amt-strong" : "")}
      value={display}
      inputMode="numeric"
      onFocus={(e) => { setEditing(true); setDraft(String(Math.round(value))); requestAnimationFrame(() => e.target.select()); }}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={() => {
        const parsed = Number(String(draft).replace(/[^0-9.\-]/g, ""));
        onChange(Number.isFinite(parsed) ? parsed : 0);
        setEditing(false);
      }}
      onKeyDown={(e) => { if (e.key === "Enter") e.target.blur(); }}
      spellCheck={false}
    />
  );
}

// ---- sidebar event item ----
function EventListItem({ ev, active, onClick }) {
  const t = computeTotals(ev);
  const pos = t.net >= 0;
  return (
    <button className={"ev-item" + (active ? " ev-item--active" : "")} onClick={onClick}>
      <div className="ev-item__date">
        <span className="ev-item__mo">{ev.monthLabel}</span>
        <span className="ev-item__yr">{ev.yearLabel}</span>
      </div>
      <div className="ev-item__body">
        <div className="ev-item__host">{ev.host}</div>
        <div className="ev-item__city">{ev.city}</div>
      </div>
      <div className={"ev-item__net " + (pos ? "is-pos" : "is-neg")}>{fmtCompact(t.net)}</div>
    </button>
  );
}

// ---- metric card ----
function MetricCard({ label, value, sub, tone }) {
  return (
    <div className={"metric metric--" + (tone || "neutral")}>
      <div className="metric__label">{label}</div>
      <div className="metric__value">{value}</div>
      {sub != null && <div className="metric__sub">{sub}</div>}
    </div>
  );
}

// ---- composition bar (revenue or cost split) ----
function CompositionBar({ segments, total }) {
  return (
    <div className="compbar">
      <div className="compbar__track">
        {segments.map((s, i) => {
          const pct = total ? (s.value / total) * 100 : 0;
          if (pct <= 0) return null;
          return <div key={i} className="compbar__seg" style={{ width: pct + "%", background: s.color }} title={`${s.label} ${fmtPct(pct)}`} />;
        })}
      </div>
      <div className="compbar__legend">
        {segments.map((s, i) => s.value > 0 && (
          <span key={i} className="compbar__lg">
            <i style={{ background: s.color }} /> {s.label}
            <em>{fmtUSD(s.value)}</em>
          </span>
        ))}
      </div>
    </div>
  );
}

// ---- a single P&L line item row ----
function LineRow({ item, onEdit, totalRevenue, showPct, isCost, readOnly }) {
  return (
    <div className="row row--line">
      <div className="row__label">
        <span className="row__name">{item.label}</span>
        {item.note ? <span className="row__note">{item.note}</span> : null}
      </div>
      {showPct && <div className="row__pct">{item.tbd ? "—" : (totalRevenue ? fmtPct((item.amount / totalRevenue) * 100) : "—")}</div>}
      <div className={"row__amt" + (isCost ? " row__amt--cost" : "")}>
        {item.tbd
          ? <span className="amt-tbd">TBD</span>
          : readOnly
            ? <span className="amt-static">{fmtUSD(item.amount)}</span>
            : <EditableAmount value={item.amount} onChange={onEdit} />}
      </div>
    </div>
  );
}

// ---- a P&L group (Vendor, Ticket, Venue, Host, Sponsorship) ----
function PnLGroup({ title, items, subtotal, totalRevenue, showPct, detailed, isCost, tbd, readOnly, onEditItem }) {
  return (
    <div className="group">
      <div className="row row--grouphead">
        <div className="row__label"><span className="group__title">{title}</span></div>
        {showPct && <div className="row__pct">{tbd ? "—" : (totalRevenue ? fmtPct((subtotal / totalRevenue) * 100) : "—")}</div>}
        {tbd
          ? <div className="row__amt row__amt--subtotal"><span className="amt-tbd">TBD</span></div>
          : <div className={"row__amt row__amt--subtotal" + (isCost ? " row__amt--cost" : "")}>{fmtUSD(subtotal)}</div>}
      </div>
      {detailed && items.map((it, i) => (
        <LineRow key={i} item={it} totalRevenue={totalRevenue} showPct={showPct} isCost={isCost} readOnly={readOnly} onEdit={(v) => onEditItem(i, v)} />
      ))}
    </div>
  );
}

Object.assign(window, {
  fmtUSD, fmtPct, fmtCompact, sumGroup, computeTotals,
  EditableAmount, EventListItem, MetricCard, CompositionBar, LineRow, PnLGroup,
});
