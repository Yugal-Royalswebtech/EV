import React, { useState, useEffect } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { chargingTypes, batteryTypes } from '../data';

const COLORS1 = ['#00f0b4','#00d4a8','#00b89c','#00a8ff','#0090e8','#0078d1','#7c3aed','#6d28d9','#f59e0b','#d97706','#ef4444','#dc2626','#10b981','#059669','#6366f1','#4f46e5'];
const COLORS2 = ['#00f0b4','#00a8ff','#7c3aed','#f59e0b','#ef4444','#10b981','#6366f1','#06b6d4','#84cc16','#f97316','#e11d48','#8b5cf6','#14b8a6','#eab308','#64748b','#475569'];

/* ── hook: tracks viewport width ── */
function useBreakpoint() {
  const [width, setWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return {
    isMobile: width < 600,
    isTablet: width >= 600 && width < 960,
    isDesktop: width >= 960,
    width,
  };
}

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: '#0d1b2e',
        border: '1px solid rgba(0,240,180,0.2)',
        borderRadius: 8,
        padding: '10px 14px',
      }}>
        <div style={{ color: '#00f0b4', fontWeight: 700, fontSize: 12 }}>{payload[0].name}</div>
        <div style={{ color: '#fff', fontSize: 13 }}>{payload[0].value.toLocaleString()}</div>
      </div>
    );
  }
  return null;
};

export default function ChargingBattery() {
  const { isMobile, isTablet, width } = useBreakpoint();

  const topCharging = [...chargingTypes].sort((a, b) => b.value - a.value).slice(0, 8);
  const topBattery  = [...batteryTypes].sort((a, b) => b.value - a.value);

  /* ── responsive layout values ── */
  const pieRadius     = isMobile ? 70  : isTablet ? 85  : 100;
  const pieInner      = isMobile ? 35  : isTablet ? 42  : 50;
  const pieHeight     = isMobile ? 240 : 300;
  const barHeightTop  = isMobile ? 280 : 260;
  const barHeightBot  = isMobile ? 400 : 340;
  const barLeftTop    = isMobile ? 110 : isTablet ? 130 : 140;
  const barLeftBot    = isMobile ? 130 : isTablet ? 155 : 180;
  const barFontSize   = isMobile ? 10  : 12;
  const axisFontSize  = isMobile ? 9   : 11;

  /* ── responsive style helpers ── */
  const card = {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 16,
    padding: isMobile ? '16px 14px' : '24px 28px',
    marginBottom: 0,
  };

  const titleStyle = {
    fontFamily: "'Syne',sans-serif",
    fontSize: isMobile ? 13 : 15,
    fontWeight: 700,
    color: '#fff',
    margin: isMobile ? '0 0 14px' : '0 0 20px',
  };

  return (
    <div style={{ padding: isMobile ? '0 4px' : 0 }}>

      {/* ── Summary cards ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(3,1fr)' : 'repeat(3,1fr)',
        gap: isMobile ? 10 : 16,
        marginBottom: isMobile ? 16 : 24,
      }}>
        {[
          { label: 'Charging Types',  value: '16',     sub: 'Distinct technologies',     color: '#00f0b4' },
          { label: 'Top Charging',    value: 'Mobile', sub: '317,461 vehicles',           color: '#00a8ff' },
          { label: 'Battery Types',   value: '16',     sub: 'Cell chemistries tracked',   color: '#7c3aed' },
        ].map(k => (
          <div key={k.label} style={{
            background: 'rgba(255,255,255,0.03)',
            border: `1px solid ${k.color}30`,
            borderRadius: 14,
            padding: isMobile ? '14px 16px' : '18px 22px',
            borderTop: `3px solid ${k.color}`,
          }}>
            <div style={{
              fontFamily: "'Syne',sans-serif",
              fontSize: isMobile ? 22 : 28,
              fontWeight: 800,
              color: '#fff',
            }}>{k.value}</div>
            <div style={{ fontSize: isMobile ? 11 : 12, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>{k.label}</div>
            <div style={{ fontSize: isMobile ? 10 : 11, color: 'rgba(255,255,255,0.25)', marginTop: 2 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* ── Pie charts ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap: isMobile ? 12 : 20,
        marginBottom: isMobile ? 12 : 24,
      }}>
        {/* Charging Pie */}
        <div style={card}>
          <h3 style={titleStyle}>Charging Type Distribution</h3>
          <ResponsiveContainer width="100%" height={pieHeight}>
            <PieChart>
              <Pie
                data={chargingTypes}
                dataKey="value"
                nameKey="name"
                cx="50%" cy="50%"
                outerRadius={pieRadius}
                innerRadius={pieInner}
              >
                {chargingTypes.map((_, i) => (
                  <Cell key={i} fill={COLORS1[i % COLORS1.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                iconType="circle"
                iconSize={isMobile ? 6 : 8}
                wrapperStyle={{ fontSize: isMobile ? 9 : 11, color: 'rgba(255,255,255,0.6)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Battery Pie */}
        <div style={card}>
          <h3 style={titleStyle}>Battery Technology Distribution</h3>
          <ResponsiveContainer width="100%" height={pieHeight}>
            <PieChart>
              <Pie
                data={batteryTypes}
                dataKey="value"
                nameKey="name"
                cx="50%" cy="50%"
                outerRadius={pieRadius}
                innerRadius={pieInner}
              >
                {batteryTypes.map((_, i) => (
                  <Cell key={i} fill={COLORS2[i % COLORS2.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                iconType="circle"
                iconSize={isMobile ? 6 : 8}
                wrapperStyle={{ fontSize: isMobile ? 9 : 11, color: 'rgba(255,255,255,0.6)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Charging bar chart ── */}
      <div style={{ ...card, marginBottom: isMobile ? 12 : 24 }}>
        <h3 style={titleStyle}>Top 8 Charging Types — Vehicle Count</h3>
        <ResponsiveContainer width="100%" height={barHeightTop}>
          <BarChart
            data={topCharging}
            layout="vertical"
            margin={{ top: 5, right: isMobile ? 10 : 30, left: barLeftTop, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: axisFontSize }}
              tickFormatter={v => isMobile ? (v >= 1000 ? `${(v/1000).toFixed(0)}k` : v) : v.toLocaleString()}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: barFontSize }}
              width={barLeftTop - 4}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[0, 6, 6, 0]}>
              {topCharging.map((_, i) => (
                <Cell key={i} fill={COLORS1[i % COLORS1.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── Battery bar chart ── */}
      <div style={card}>
        <h3 style={titleStyle}>Battery Types — Vehicle Count</h3>
        <ResponsiveContainer width="100%" height={barHeightBot}>
          <BarChart
            data={topBattery}
            layout="vertical"
            margin={{ top: 5, right: isMobile ? 10 : 30, left: barLeftBot, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: axisFontSize }}
              tickFormatter={v => isMobile ? (v >= 1000 ? `${(v/1000).toFixed(0)}k` : v) : v.toLocaleString()}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: barFontSize }}
              width={barLeftBot - 4}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[0, 6, 6, 0]}>
              {topBattery.map((_, i) => (
                <Cell key={i} fill={COLORS2[i % COLORS2.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}