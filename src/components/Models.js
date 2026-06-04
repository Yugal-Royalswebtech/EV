import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { topModels } from '../data';

const COLORS = ['#00f0b4','#00d4a8','#00a8ff','#0090e8','#7c3aed','#6d28d9','#f59e0b','#ef4444','#10b981','#6366f1','#06b6d4','#84cc16','#f97316','#e11d48','#8b5cf6'];

function useBreakpoint() {
  const [width, setWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return { isMobile: width < 600, isTablet: width >= 600 && width < 960, width };
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#0d1b2e', border: '1px solid rgba(0,240,180,0.2)', borderRadius: 8, padding: '10px 14px' }}>
        <div style={{ color: '#00f0b4', fontWeight: 700, fontSize: 12 }}>{label}</div>
        <div style={{ color: '#fff', fontSize: 13 }}>{payload[0].value.toLocaleString()} units</div>
      </div>
    );
  }
  return null;
};

export default function Models() {
  const { isMobile, isTablet } = useBreakpoint();
  const [showAll, setShowAll] = useState(false);
  const sorted = [...topModels].sort((a, b) => b.value - a.value);
  const top15 = sorted.slice(0, 15);
  const total = sorted.reduce((s, m) => s + m.value, 0);

  const card = {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 16,
    padding: isMobile ? '16px 14px' : '24px 28px',
    marginBottom: 24,
  };
  const title = {
    fontFamily: "'Syne',sans-serif",
    fontSize: isMobile ? 13 : 15,
    fontWeight: 700,
    color: '#fff',
    margin: isMobile ? '0 0 14px' : '0 0 20px',
  };

  /* bar chart left margin depends on label length + viewport */
  const barLeft = isMobile ? 110 : isTablet ? 140 : 160;
  const barLabelSize = isMobile ? 10 : 12;
  const barAxisSize  = isMobile ? 9  : 11;
  const barHeight    = isMobile ? 340 : 360;

  const kpis = [
    { label: 'Models Tracked', value: String(sorted.length),                          sub: 'In dataset',            color: '#00f0b4' },
    { label: 'Best Seller',    value: sorted[0]?.model?.slice(0, isMobile ? 8 : 12), sub: `${sorted[0]?.value?.toLocaleString()} units`, color: '#00a8ff' },
    { label: 'Total Units',    value: (total / 1000000).toFixed(1) + 'M',            sub: 'All models combined',   color: '#7c3aed' },
    { label: 'Avg per Model',  value: isMobile
        ? ((total / sorted.length) >= 1000 ? ((total / sorted.length) / 1000).toFixed(0) + 'K' : (total / sorted.length).toLocaleString())
        : (total / sorted.length).toLocaleString(),                                   sub: 'Mean units sold',       color: '#f59e0b' },
  ];

  return (
    <div>
      {/* KPIs */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)',
        gap: isMobile ? 10 : 16,
        marginBottom: isMobile ? 16 : 24,
      }}>
        {kpis.map(k => (
          <div key={k.label} style={{
            background: 'rgba(255,255,255,0.03)',
            border: `1px solid ${k.color}30`,
            borderRadius: 14,
            padding: isMobile ? '12px 14px' : '18px 22px',
            borderTop: `3px solid ${k.color}`,
          }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? 18 : 22, fontWeight: 800, color: '#fff' }}>{k.value}</div>
            <div style={{ fontSize: isMobile ? 10 : 12, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>{k.label}</div>
            <div style={{ fontSize: isMobile ? 9 : 11, color: 'rgba(255,255,255,0.25)', marginTop: 2 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Bar chart — top 15 */}
      <div style={card}>
        <h3 style={title}>Top 15 Models by 2024 Sales</h3>
        <ResponsiveContainer width="100%" height={barHeight}>
          <BarChart
            data={top15}
            layout="vertical"
            margin={{ top: 5, right: isMobile ? 10 : 30, left: barLeft, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: barAxisSize }}
              tickFormatter={v => (v / 1000).toFixed(0) + 'K'}
            />
            <YAxis
              type="category"
              dataKey="model"
              tick={{ fill: 'rgba(255,255,255,0.65)', fontSize: barLabelSize }}
              width={barLeft - 4}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[0, 6, 6, 0]}>
              {top15.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Full table */}
      <div style={card}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: isMobile ? 'flex-start' : 'center',
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? 10 : 0,
          marginBottom: 16,
        }}>
          <h3 style={{ ...title, margin: 0 }}>All Models — 2024 Sales</h3>
          <button
            onClick={() => setShowAll(!showAll)}
            style={{
              background: 'rgba(0,240,180,0.1)',
              border: '1px solid rgba(0,240,180,0.25)',
              borderRadius: 8,
              color: '#00f0b4',
              padding: isMobile ? '5px 12px' : '6px 14px',
              cursor: 'pointer',
              fontSize: isMobile ? 11 : 12,
              fontFamily: "'DM Sans',sans-serif",
              alignSelf: isMobile ? 'flex-start' : 'auto',
            }}
          >
            {showAll ? 'Show Less' : 'Show All'}
          </button>
        </div>
        <div style={{ overflowX: 'auto', maxHeight: showAll ? 'none' : 400, overflowY: showAll ? 'visible' : 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: isMobile ? 11 : 13, minWidth: isMobile ? 380 : 'unset' }}>
            <thead>
              <tr>
                {['Rank', 'Model', 'Units', 'Share', 'Bar'].map(h => (
                  <th key={h} style={{
                    padding: isMobile ? '8px 10px' : '10px 14px',
                    textAlign: 'left',
                    color: 'rgba(255,255,255,0.4)',
                    fontSize: isMobile ? 9 : 11,
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                    position: 'sticky',
                    top: 0,
                    background: '#0d1b2e',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((row, i) => (
                <tr key={row.model + i} style={{ background: i % 2 === 0 ? 'rgba(255,255,255,0.015)' : 'transparent' }}>
                  <td style={{ padding: isMobile ? '7px 10px' : '9px 14px', color: i < 3 ? '#00f0b4' : 'rgba(255,255,255,0.3)', fontWeight: i < 3 ? 700 : 400 }}>#{i + 1}</td>
                  <td style={{ padding: isMobile ? '7px 10px' : '9px 14px', fontWeight: 500, color: '#fff' }}>{row.model}</td>
                  <td style={{ padding: isMobile ? '7px 10px' : '9px 14px', color: 'rgba(255,255,255,0.75)' }}>
                    {isMobile ? (row.value >= 1000 ? (row.value / 1000).toFixed(0) + 'K' : row.value) : row.value.toLocaleString()}
                  </td>
                  <td style={{ padding: isMobile ? '7px 10px' : '9px 14px', color: 'rgba(255,255,255,0.5)' }}>{(row.value / total * 100).toFixed(1)}%</td>
                  <td style={{ padding: isMobile ? '7px 10px' : '9px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{
                        width: `${(row.value / sorted[0].value * 100).toFixed(1)}%`,
                        maxWidth: isMobile ? 60 : 120,
                        height: 6,
                        background: 'linear-gradient(90deg,#00f0b4,#00a8ff)',
                        borderRadius: 3,
                      }} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}