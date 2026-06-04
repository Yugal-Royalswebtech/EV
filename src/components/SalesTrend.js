import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { salesTrend } from '../data';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#0d1b2e', border: '1px solid rgba(0,240,180,0.2)', borderRadius: 8, padding: '10px 14px' }}>
        <div style={{ color: '#00f0b4', fontWeight: 700 }}>{label}</div>
        <div style={{ color: '#fff', fontSize: 13 }}>{(payload[0].value / 1000000).toFixed(2)}M units</div>
      </div>
    );
  }
  return null;
};

export default function SalesTrend() {
  const maxYear = salesTrend.reduce((a, b) => b.units > a.units ? b : a);
  const minYear = salesTrend.reduce((a, b) => b.units < a.units ? b : a);
  const total   = salesTrend.reduce((s, d) => s + d.units, 0);
  const growth  = (((salesTrend[salesTrend.length - 1].units - salesTrend[0].units) / salesTrend[0].units) * 100).toFixed(1);

  const kpis = [
    { label: 'Total (2015–2025)', value: (total / 1000000).toFixed(1) + 'M', sub: 'Cumulative units', color: '#00f0b4' },
    { label: 'Peak Year',         value: maxYear.year, sub: `${(maxYear.units / 1000000).toFixed(2)}M units`, color: '#00a8ff' },
    { label: 'Lowest Year',       value: minYear.year, sub: `${(minYear.units / 1000000).toFixed(2)}M units`, color: '#f59e0b' },
    { label: 'Overall Growth',    value: `+${growth}%`, sub: '2015 → 2025', color: '#7c3aed' },
  ];

  return (
    <>
      <style>{`
        .st-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 22px;
        }
        .st-kpi-card {
          background: rgba(255,255,255,0.03);
          border-radius: 14px;
          padding: 16px 18px;
          border-top: 3px solid;
        }
        .st-kpi-val {
          font-family: 'Syne', sans-serif;
          font-size: clamp(18px, 3.5vw, 26px);
          font-weight: 800;
          color: #fff;
        }
        .st-kpi-label {
          font-size: clamp(10px, 2vw, 12px);
          color: rgba(255,255,255,0.45);
          margin-top: 4px;
        }
        .st-kpi-sub {
          font-size: clamp(9px, 1.8vw, 11px);
          color: rgba(255,255,255,0.25);
          margin-top: 2px;
        }

        .st-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          padding: clamp(16px, 4vw, 24px) clamp(14px, 4vw, 28px);
          margin-bottom: 22px;
          overflow: hidden;
        }
        .st-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(13px, 2.8vw, 15px);
          font-weight: 700;
          color: #fff;
          margin: 0 0 18px;
        }

        .st-table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
        .st-table {
          width: 100%;
          border-collapse: collapse;
          font-size: clamp(11px, 2.5vw, 14px);
          min-width: 380px;
        }
        .st-th {
          padding: 10px 14px;
          text-align: left;
          color: rgba(255,255,255,0.4);
          font-size: clamp(9px, 2vw, 11px);
          letter-spacing: 1px;
          text-transform: uppercase;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          white-space: nowrap;
        }
        .st-td { padding: 9px 14px; border-bottom: 1px solid rgba(255,255,255,0.04); }

        @media (max-width: 900px) {
          .st-kpi-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 480px) {
          .st-kpi-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
        }
        @media (max-width: 340px) {
          .st-kpi-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      {/* KPIs */}
      <div className="st-kpi-grid">
        {kpis.map(k => (
          <div key={k.label} className="st-kpi-card" style={{ borderTopColor: k.color, border: `1px solid ${k.color}30`, borderTopWidth: 3 }}>
            <div className="st-kpi-val">{k.value}</div>
            <div className="st-kpi-label">{k.label}</div>
            <div className="st-kpi-sub">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Area chart */}
      <div className="st-card">
        <h3 className="st-title">EV Sales Trend (2015–2025) — Area Chart</h3>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={salesTrend} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#00f0b4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00f0b4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="year" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} tickFormatter={v => (v / 1000000).toFixed(1) + 'M'} width={42} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="units" stroke="#00f0b4" strokeWidth={2.5}
              fill="url(#salesGrad)" dot={{ fill: '#00f0b4', r: 4 }} activeDot={{ r: 6 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bar chart */}
      <div className="st-card">
        <h3 className="st-title">Year-by-Year Comparison — Bar Chart</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={salesTrend} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="year" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} tickFormatter={v => (v / 1000000).toFixed(1) + 'M'} width={42} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="units" radius={[5, 5, 0, 0]}>
              {salesTrend.map((entry, i) => (
                <Cell key={i} fill={
                  entry.year === maxYear.year ? '#00f0b4'
                  : entry.year === minYear.year ? '#f59e0b'
                  : '#00a8ff80'
                } />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="st-card">
        <h3 className="st-title">Annual Sales Data</h3>
        <div className="st-table-wrap">
          <table className="st-table">
            <thead>
              <tr>
                {['Year', 'Units Sold', 'YoY Change', 'vs Peak'].map(h => (
                  <th key={h} className="st-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {salesTrend.map((row, i) => {
                const prev  = i > 0 ? salesTrend[i - 1].units : null;
                const yoy   = prev ? ((row.units - prev) / prev * 100).toFixed(1) : '—';
                const vsPeak = ((row.units / maxYear.units) * 100).toFixed(1);
                const isPos  = prev && row.units > prev;
                return (
                  <tr key={row.year} style={{ background: i % 2 === 0 ? 'rgba(255,255,255,0.015)' : 'transparent' }}>
                    <td className="st-td" style={{ fontWeight: 700, color: row.year === maxYear.year ? '#00f0b4' : '#fff' }}>{row.year}</td>
                    <td className="st-td" style={{ color: 'rgba(255,255,255,0.8)' }}>{row.units.toLocaleString()}</td>
                    <td className="st-td" style={{ color: yoy === '—' ? 'rgba(255,255,255,0.3)' : isPos ? '#00f0b4' : '#ff6b6b' }}>
                      {yoy === '—' ? '—' : `${isPos ? '+' : ''}${yoy}%`}
                    </td>
                    <td className="st-td">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: `${vsPeak}%`, maxWidth: 100, height: 6, background: 'linear-gradient(90deg,#00f0b4,#00a8ff)', borderRadius: 3 }} />
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{vsPeak}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}