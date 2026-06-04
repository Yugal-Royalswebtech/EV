import React, { useState } from 'react';
import Overview from './Overview';
import SalesTrend from './SalesTrend';
import ChargingBattery from './ChargingBattery';
import VehicleSpecs from './VehicleSpecs';
import Geography from './Geography';
import Models from './Models';

const TABS = [
  { id: 'overview',  label: 'Overview',          icon: '◈' },
  { id: 'sales',     label: 'Sales Trend',        icon: '↗' },
  { id: 'charging',  label: 'Charging & Battery', icon: '⚡' },
  { id: 'specs',     label: 'Vehicle Specs',      icon: '🛡' },
  { id: 'geo',       label: 'Geography',          icon: '🌍' },
  { id: 'models',    label: 'Top Models',         icon: '🚗' },
];

export default function Dashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':  return <Overview />;
      case 'sales':     return <SalesTrend />;
      case 'charging':  return <ChargingBattery />;
      case 'specs':     return <VehicleSpecs />;
      case 'geo':       return <Geography />;
      case 'models':    return <Models />;
      default:          return <Overview />;
    }
  };

  const currentTab = TABS.find(t => t.id === activeTab);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body { overflow-x: hidden; }

        /* ── Shell ── */
        .db-shell {
          display: flex;
          min-height: 100vh;
          min-height: 100dvh;
          background: #080f1e;
          font-family: 'DM Sans', sans-serif;
          color: #fff;
        }

        /* ── Sidebar (desktop) ── */
        .db-sidebar {
          width: 230px;
          background: rgba(255,255,255,0.03);
          border-right: 1px solid rgba(255,255,255,0.07);
          display: flex;
          flex-direction: column;
          padding: 28px 16px;
          position: sticky;
          top: 0;
          height: 100vh;
          flex-shrink: 0;
          z-index: 100;
          transition: transform 0.25s ease;
        }

        .db-sidebar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 36px;
          padding-left: 8px;
        }

        .db-logo-icon { font-size: 24px; }

        .db-logo-text {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 800;
          color: #00f0b4;
          letter-spacing: 4px;
        }

        .db-nav {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
        }

        .db-nav-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 14px;
          background: transparent;
          border: none;
          border-radius: 10px;
          color: rgba(255,255,255,0.45);
          font-size: 14px;
          cursor: pointer;
          text-align: left;
          transition: all 0.15s;
          font-family: 'DM Sans', sans-serif;
          width: 100%;
          touch-action: manipulation;
        }

        .db-nav-btn:hover { background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.7); }

        .db-nav-btn.active {
          background: rgba(0,240,180,0.1);
          color: #00f0b4;
          font-weight: 600;
        }

        .db-nav-icon { font-size: 16px; width: 20px; text-align: center; flex-shrink: 0; }

        .db-sidebar-bottom {
          border-top: 1px solid rgba(255,255,255,0.07);
          padding-top: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .db-user-info {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 4px 8px;
        }

        .db-avatar {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, #00f0b4, #00a8ff);
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; font-weight: 700; color: #050d1a;
          flex-shrink: 0;
        }

        .db-user-name { font-size: 13px; font-weight: 600; color: #fff; }
        .db-user-role { font-size: 11px; color: rgba(255,255,255,0.35); }

        .db-logout-btn {
          background: rgba(255,107,107,0.1);
          border: 1px solid rgba(255,107,107,0.2);
          border-radius: 8px;
          color: #ff6b6b;
          font-size: 13px;
          padding: 8px 14px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          text-align: left;
          width: 100%;
          touch-action: manipulation;
        }

        /* ── Main ── */
        .db-main {
          flex: 1;
          overflow: auto;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        /* ── Top bar ── */
        .db-topbar {
          padding: 20px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          background: rgba(255,255,255,0.015);
          gap: 12px;
          flex-wrap: wrap;
          position: sticky;
          top: 0;
          z-index: 50;
        }

        .db-page-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(17px, 4vw, 22px);
          font-weight: 700;
          color: #fff;
        }

        .db-page-subtitle {
          font-size: clamp(10px, 2.5vw, 12px);
          color: rgba(255,255,255,0.35);
          margin-top: 3px;
          letter-spacing: 0.5px;
        }

        .db-topbar-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .db-stats-chip {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(0,240,180,0.08);
          border: 1px solid rgba(0,240,180,0.2);
          border-radius: 20px;
          padding: 6px 14px;
          font-size: clamp(11px, 2.8vw, 13px);
          color: #00f0b4;
          font-weight: 600;
          white-space: nowrap;
        }

        .db-stats-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #00f0b4;
          box-shadow: 0 0 8px #00f0b4;
          flex-shrink: 0;
          animation: dbPulse 2s infinite;
        }

        @keyframes dbPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        /* Mobile hamburger */
        .db-hamburger {
          display: none;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          color: #fff;
          font-size: 18px;
          padding: 7px 10px;
          cursor: pointer;
          touch-action: manipulation;
          line-height: 1;
          flex-shrink: 0;
        }

        /* ── Content area ── */
        .db-content {
          padding: clamp(16px, 4vw, 28px) clamp(12px, 4vw, 32px);
          flex: 1;
        }

        /* ── Mobile overlay sidebar ── */
        .db-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          z-index: 200;
          backdrop-filter: blur(2px);
        }

        /* ── Bottom nav (mobile) ── */
        .db-bottom-nav {
          display: none;
          position: fixed;
          bottom: 0; left: 0; right: 0;
          background: rgba(8,15,30,0.97);
          border-top: 1px solid rgba(255,255,255,0.09);
          z-index: 300;
          padding: 6px 4px;
          padding-bottom: max(6px, env(safe-area-inset-bottom));
          justify-content: space-around;
          align-items: center;
          gap: 2px;
        }

        .db-bottom-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
          background: transparent;
          border: none;
          color: rgba(255,255,255,0.4);
          font-size: 10px;
          cursor: pointer;
          padding: 6px 4px;
          border-radius: 10px;
          flex: 1;
          max-width: 70px;
          touch-action: manipulation;
          font-family: 'DM Sans', sans-serif;
          transition: color 0.15s;
        }

        .db-bottom-btn.active { color: #00f0b4; }

        .db-bottom-btn-icon { font-size: 18px; line-height: 1; }
        .db-bottom-btn-label { font-size: 9px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 58px; }

        /* ── Responsive breakpoints ── */

        /* Tablet (≤ 900px): narrower sidebar */
        @media (max-width: 900px) {
          .db-sidebar { width: 190px; }
        }

        /* Mobile (≤ 640px): hide sidebar, show overlay + bottom nav */
        @media (max-width: 640px) {
          .db-sidebar {
            position: fixed;
            top: 0; left: 0;
            height: 100%;
            height: 100dvh;
            width: 240px;
            transform: translateX(-100%);
            z-index: 250;
          }

          .db-sidebar.open {
            transform: translateX(0);
            box-shadow: 4px 0 40px rgba(0,0,0,0.6);
          }

          .db-overlay.open { display: block; }

          .db-hamburger { display: flex; align-items: center; }

          .db-bottom-nav { display: flex; }

          .db-content {
            padding-bottom: calc(72px + env(safe-area-inset-bottom));
          }

          .db-stats-chip .chip-label { display: none; }
        }

        @media (max-width: 400px) {
          .db-stats-chip { display: none; }
        }
      `}</style>

      <div className="db-shell">
        {/* Overlay for mobile sidebar */}
        <div
          className={`db-overlay${sidebarOpen ? ' open' : ''}`}
          onClick={() => setSidebarOpen(false)}
        />

        {/* Sidebar */}
        <aside className={`db-sidebar${sidebarOpen ? ' open' : ''}`}>
          <div className="db-sidebar-logo">
            <span className="db-logo-icon">⚡</span>
            <span className="db-logo-text">VOLTIQ</span>
          </div>

          <nav className="db-nav">
            {TABS.map(tab => (
              <button
                key={tab.id}
                className={`db-nav-btn${activeTab === tab.id ? ' active' : ''}`}
                onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
              >
                <span className="db-nav-icon">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>

          <div className="db-sidebar-bottom">
            <div className="db-user-info">
              <div className="db-avatar">A</div>
              <div>
                <div className="db-user-name">Admin</div>
                <div className="db-user-role">EV Analyst</div>
              </div>
            </div>
            <button className="db-logout-btn" onClick={onLogout}>⏻ Logout</button>
          </div>
        </aside>

        {/* Main */}
        <main className="db-main">
          <div className="db-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button className="db-hamburger" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
                ☰
              </button>
              <div>
                <div className="db-page-title">{currentTab?.label}</div>
                <div className="db-page-subtitle">Global EV Market Analytics · 2024 Data</div>
              </div>
            </div>
            <div className="db-topbar-right">
              <div className="db-stats-chip">
                <span className="db-stats-dot" />
                <span className="chip-label">30.8M Total Vehicles</span>
              </div>
              {/* Logout for tablet+ */}
              <button
                onClick={onLogout}
                style={{ display: 'none' }}
                className="db-logout-btn-topbar"
              />
            </div>
          </div>

          <div className="db-content">
            {renderContent()}
          </div>
        </main>

        {/* Bottom nav (mobile only) */}
        <nav className="db-bottom-nav">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`db-bottom-btn${activeTab === tab.id ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="db-bottom-btn-icon">{tab.icon}</span>
              <span className="db-bottom-btn-label">{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}