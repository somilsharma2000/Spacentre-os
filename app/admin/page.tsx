"use client";

import { useMemo, useState } from "react";

const navigation = [
  { section: "WORKSPACE", items: ["Overview", "Appointments", "Customers", "Services"] },
  { section: "OPERATIONS", items: ["Team & shifts", "Rooms & resources", "Inventory", "Tasks"] },
  { section: "BUSINESS", items: ["Sales & checkout", "Finance", "Growth studio", "Reports"] },
  { section: "ADMINISTRATION", items: ["AI copilot", "Integrations", "Settings"] }
];

const descriptions: Record<string, string> = {
  Overview: "A clear view of today's work, exceptions and decisions.",
  Appointments: "Calendar, walk-ins, waitlist and booking management.",
  Customers: "Customer profiles, visit history, preferences and consent.",
  Services: "Service catalogue, durations, buffers and approved pricing.",
  "Team & shifts": "Staff roles, skills, availability, shifts and leave.",
  "Rooms & resources": "Treatment rooms, equipment, cleaning and maintenance blocks.",
  Inventory: "Stock levels, service consumption, suppliers and purchase approvals.",
  Tasks: "Opening, closing, room turnover and operational checklists.",
  "Sales & checkout": "Checkout, invoices, payment recording and refunds.",
  Finance: "Reconciliation, expenses, cash close and financial controls.",
  "Growth studio": "Brand-safe campaigns, creative approvals and content calendar.",
  Reports: "Evidence-backed operating and business reports.",
  "AI copilot": "Permission-aware answers, drafts and recommendations.",
  Integrations: "Provider connections and health checks, controlled by Super Admin.",
  Settings: "Business configuration, access, policies and audit controls."
};

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const filtered = useMemo(() => navigation.map(group => ({
    ...group,
    items: group.items.filter(item => item.toLowerCase().includes(query.toLowerCase()))
  })).filter(group => group.items.length), [query]);

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">BS</div>
          <div><div className="brand-name">BLACK SCISSOR</div><div className="brand-sub">SPA · OPERATIONS</div></div>
        </div>
        <div className="workspace-label">PREVIEW WORKSPACE</div>
        <div className="profile"><div className="avatar">O</div><div><strong>Preview workspace</strong><span>No login · Preview only</span></div><span className="chevron">⌄</span></div>
        <label className="search"><span>⌕</span><input aria-label="Search navigation" placeholder="Find a section…" value={query} onChange={e => setQuery(e.target.value)} /></label>
        <nav aria-label="Main navigation">
          {filtered.map(group => <div className="nav-group" key={group.section}>
            <div className="nav-heading">{group.section}</div>
            {group.items.map(item => <button key={item} className={active === item ? "nav-item active" : "nav-item"} onClick={() => { setActive(item); setNotice(""); }}>
              <span className="nav-dot" />{item}{item === "Appointments" && <span className="nav-count">—</span>}
            </button>)}
          </div>)}
          {filtered.length === 0 && <p className="no-results">No matching sections.</p>}
        </nav>
        <div className="sidebar-bottom"><div className="secure-dot" />Preview only · No authentication <span>v0.1</span></div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="crumb">Black Scissor Spa <span>/</span> {active}</div>
          <div className="top-actions"><span className="demo-pill">DEMO SHELL · NO LIVE DATA</span><button className="icon-button" aria-label="Notifications" onClick={() => setNotice("Notifications will appear here when event delivery is implemented.")}>♧</button><div className="avatar small">O</div></div>
        </header>

        <div className="content">
          <div className="eyebrow">WORKSPACE PREVIEW <span>•</span> CONFIGURATION PENDING</div>
          <div className="page-heading"><div><h1>{active === "Overview" ? "Workspace overview" : active}</h1><p>{descriptions[active]}</p></div><button className="primary" onClick={() => setNotice("Create actions are disabled until authentication, business configuration and backend workflows are implemented.")}>＋ Create new</button></div>
          {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice("")} aria-label="Dismiss">×</button></div>}

          {active === "Overview" ? <>
            <div className="welcome-card">
              <div><div className="card-kicker">YOUR BUSINESS, AT A GLANCE</div><h2>Clarity before<br/>the day begins.</h2><p>Once your services, team and bookings are configured, your daily priorities will appear here.</p><button className="text-action" onClick={() => setActive("Settings")}>Review workspace setup <span>→</span></button></div>
              <div className="orbital" aria-hidden="true"><div className="orbital-core">BS</div><div className="orbit orbit-one"/><div className="orbit orbit-two"/></div>
            </div>
            <div className="section-title"><div><h2>Today at the spa</h2><p>Live operational data will appear after setup.</p></div><span className="muted-tag">NOT CONNECTED TO BUSINESS DATA</span></div>
            <div className="metric-grid">
              {["Appointments","Arrivals","Sales today","Pending actions"].map((label, i) => <div className="metric-card" key={label}><div className="metric-label">{label}<span>↗</span></div><div className="metric-value">—</div><div className="metric-foot">Awaiting verified data source</div></div>)}
            </div>
            <div className="lower-grid">
              <div className="panel"><div className="panel-head"><div><h3>Daily flow</h3><p>Your schedule, without the noise.</p></div><span className="outline-tag">NO BOOKINGS YET</span></div><div className="empty-state"><div className="empty-icon">◷</div><strong>Your calendar will live here.</strong><span>Configure services, staff and rooms before accepting bookings.</span><button className="text-action" onClick={() => setActive("Appointments")}>Open appointments →</button></div></div>
              <div className="panel"><div className="panel-head"><div><h3>Needs attention</h3><p>Exceptions that may need your decision.</p></div></div><div className="empty-state compact"><div className="empty-icon">✳</div><strong>Nothing has been verified yet.</strong><span>Alerts will be created from real operational events—not sample metrics.</span></div></div>
            </div>
          </> : <div className="module-panel"><div className="module-icon">✦</div><h2>{active}</h2><p>{descriptions[active]}</p><div className="module-status">MODULE FOUNDATION · NOT IMPLEMENTED</div><p className="module-note">This navigation and page shell is the first frontend foundation. This module has no live backend, customer records or operational actions yet.</p><button className="secondary" onClick={() => setNotice("This module is currently a navigation placeholder. No business data is stored or changed.")}>View implementation status</button></div>}
          <footer className="footer"><span>BLACK SCISSOR SPA</span><span>Designed for calm, controlled operations.</span><span>Preview only · No authentication</span></footer>
        </div>
      </section>
    </main>
  );
}
