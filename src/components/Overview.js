import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { manufacturerSales } from '../data';

const COLORS = ['#00f0b4','#00d4a8','#00b89c','#009c90','#00a8ff','#0090e8','#0078d1','#0060ba','#7c3aed','#6d28d9'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#0d1b2e', border: '1px solid rgba(0,240,180,0.2)', borderRadius: 8, padding: '10px 14px' }}>
        <div style={{ color: '#00f0b4', fontWeight: 700, fontSize: 13 }}>{label}</div>
        <div style={{ color: '#fff', fontSize: 13 }}>{payload[0].value.toLocaleString()} units</div>
      </div>
    );
  }
  return null;
};

export default function Overview() {
  const top10 = [...manufacturerSales].sort((a, b) => b.value - a.value).slice(0, 10);
  const totalUnits = manufacturerSales.reduce((s, m) => s + m.value, 0);
  const topMfr = top10[0];
  const avgSales = Math.round(totalUnits / manufacturerSales.length);

  const kpis = [
    { label: 'Total Units Sold (2024)', value: '30.8M', sub: 'All manufacturers combined', accent: '#00f0b4' },
    { label: 'Top Manufacturer',        value: topMfr.name, sub: `${topMfr.value.toLocaleString()} units`, accent: '#00a8ff' },
    { label: 'Avg Sales / Brand',       value: avgSales.toLocaleString(), sub: 'Across 50+ brands', accent: '#7c3aed' },
    { label: 'Total Manufacturers',     value: '51', sub: 'Global brands tracked', accent: '#f59e0b' },
  ];

  return (
    <>
      <style>{`
        .ov-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 24px;
        }
        .ov-kpi-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid;
          border-radius: 14px;
          padding: 18px 20px;
          position: relative;
          overflow: hidden;
        }
        .ov-kpi-bar {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 3px;
          border-radius: 14px 14px 0 0;
        }
        .ov-kpi-val {
          font-family: 'Syne', sans-serif;
          font-size: clamp(18px, 3.5vw, 24px);
          font-weight: 800;
          color: #fff;
          margin-bottom: 4px;
          word-break: break-word;
        }
        .ov-kpi-label {
          font-size: clamp(10px, 2vw, 12px);
          font-weight: 600;
          color: rgba(255,255,255,0.5);
          letter-spacing: 0.3px;
          margin-bottom: 2px;
        }
        .ov-kpi-sub {
          font-size: clamp(9px, 1.8vw, 11px);
          color: rgba(255,255,255,0.3);
        }

        .ov-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          padding: clamp(16px, 4vw, 24px) clamp(14px, 4vw, 28px);
          margin-bottom: 22px;
          overflow: hidden;
        }
        .ov-card-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(13px, 2.8vw, 15px);
          font-weight: 700;
          color: #fff;
          margin: 0 0 18px;
        }
        .ov-table-wrap {
          overflow-x: auto;
          max-height: 400px;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
        }
        .ov-table {
          width: 100%;
          border-collapse: collapse;
          font-size: clamp(11px, 2.5vw, 13px);
          min-width: 460px;
        }
        .ov-th {
          padding: 10px 12px;
          text-align: left;
          color: rgba(255,255,255,0.4);
          font-weight: 600;
          font-size: clamp(9px, 2vw, 11px);
          letter-spacing: 1px;
          text-transform: uppercase;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          position: sticky;
          top: 0;
          background: #0d1b2e;
          white-space: nowrap;
        }
        .ov-td {
          padding: 9px 12px;
          color: rgba(255,255,255,0.75);
          border-bottom: 1px solid rgba(255,255,255,0.04);
        }
        .ov-bar-wrap { display: flex; align-items: center; gap: 8px; }
        .ov-bar-fill { height: 6px; background: linear-gradient(90deg,#00f0b4,#00a8ff); border-radius: 3px; min-width: 2px; }
        .ov-bar-pct { font-size: 11px; color: rgba(255,255,255,0.35); white-space: nowrap; }

        @media (max-width: 900px) {
          .ov-kpi-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 480px) {
          .ov-kpi-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
          .ov-kpi-card { padding: 14px 14px; }
        }
        @media (max-width: 340px) {
          .ov-kpi-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* KPI cards */}
      <div className="ov-kpi-grid">
        {kpis.map(k => (
          <div key={k.label} className="ov-kpi-card" style={{ borderColor: k.accent + '30' }}>
            <div className="ov-kpi-bar" style={{ background: k.accent }} />
            <div className="ov-kpi-val">{k.value}</div>
            <div className="ov-kpi-label">{k.label}</div>
            <div className="ov-kpi-sub">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Top 10 chart */}
      <div className="ov-card">
        <h3 className="ov-card-title">Top 10 Manufacturers by 2024 Sales</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={top10} margin={{ top: 10, right: 10, left: 0, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} angle={-35} textAnchor="end" interval={0} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} tickFormatter={v => (v / 1000000).toFixed(1) + 'M'} width={42} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[5, 5, 0, 0]}>
              {top10.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Full table */}
      <div className="ov-card">
        <h3 className="ov-card-title">All Manufacturers — 2024 Sales Ranking</h3>
        <div className="ov-table-wrap">
          <table className="ov-table">
            <thead>
              <tr>
                <th className="ov-th">Rank</th>
                <th className="ov-th">Manufacturer</th>
                <th className="ov-th">Units Sold</th>
                <th className="ov-th">Share</th>
              </tr>
            </thead>
            <tbody>
              {[...manufacturerSales]
                .sort((a, b) => b.value - a.value)
                .map((m, i) => (
                  <tr key={m.name} style={{ background: i % 2 === 0 ? 'rgba(255,255,255,0.015)' : 'transparent' }}>
                    <td className="ov-td" style={{ color: i < 3 ? '#00f0b4' : 'rgba(255,255,255,0.4)', fontWeight: i < 3 ? 700 : 400 }}>#{i + 1}</td>
                    <td className="ov-td" style={{ fontWeight: 500, color: '#fff' }}>{m.name}</td>
                    <td className="ov-td">{m.value.toLocaleString()}</td>
                    <td className="ov-td">
                      <div className="ov-bar-wrap">
                        <div className="ov-bar-fill" style={{ width: `${(m.value / top10[0].value * 80).toFixed(1)}%` }} />
                        <span className="ov-bar-pct">{(m.value / totalUnits * 100).toFixed(2)}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}