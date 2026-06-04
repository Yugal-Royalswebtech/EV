import React, { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend
} from 'recharts';
import { warrantyDist, autonomousLevels, safetyRatings, topColors } from '../data';

const COLORS = ['#00f0b4','#00a8ff','#7c3aed','#f59e0b','#ef4444','#10b981','#6366f1'];
const SAFETY_COLORS = ['#00f0b4','#00a8ff','#7c3aed','rgba(255,255,255,0.2)'];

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
        <div style={{ color: '#00f0b4', fontWeight: 700, fontSize: 12 }}>{label || payload[0].name}</div>
        <div style={{ color: '#fff', fontSize: 13 }}>{payload[0].value.toLocaleString()}</div>
      </div>
    );
  }
  return null;
};

export default function VehicleSpecs() {
  const { isMobile, isTablet } = useBreakpoint();
  const top12Colors = [...topColors].sort((a, b) => b.value - a.value).slice(0, 12);

  const card = {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 16,
    padding: isMobile ? '16px 14px' : '24px 28px',
  };
  const title = {
    fontFamily: "'Syne',sans-serif",
    fontSize: isMobile ? 13 : 15,
    fontWeight: 700,
    color: '#fff',
    margin: isMobile ? '0 0 14px' : '0 0 20px',
  };

  const pieRadius = isMobile ? 65 : 90;
  const pieInner  = isMobile ? 30 : 45;
  const pieHeight = isMobile ? 210 : 250;
  const axisFontSize = isMobile ? 9 : 11;
  const xFontSize    = isMobile ? 9 : 12;

  return (
    <div>
      {/* Warranty + Safety — stack on mobile */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap: isMobile ? 12 : 20,
        marginBottom: isMobile ? 12 : 24,
      }}>
        {/* Warranty Pie */}
        <div style={card}>
          <h3 style={title}>Warranty Coverage Distribution</h3>
          <ResponsiveContainer width="100%" height={pieHeight}>
            <PieChart>
              <Pie
                data={warrantyDist}
                dataKey="value"
                nameKey="years"
                cx="50%" cy="50%"
                outerRadius={pieRadius}
                innerRadius={pieInner}
                label={isMobile ? false : ({ years, percent }) => `${years}: ${(percent * 100).toFixed(1)}%`}
                labelLine={!isMobile}
              >
                {warrantyDist.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                iconType="circle"
                iconSize={isMobile ? 7 : 8}
                wrapperStyle={{ fontSize: isMobile ? 10 : 12, color: 'rgba(255,255,255,0.6)' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: isMobile ? 8 : 12, flexWrap: 'wrap', marginTop: 8 }}>
            {warrantyDist.map((w, i) => (
              <div key={w.years} style={{
                background: `${COLORS[i]}15`,
                border: `1px solid ${COLORS[i]}40`,
                borderRadius: 8,
                padding: isMobile ? '6px 10px' : '8px 14px',
                flex: 1,
                textAlign: 'center',
                minWidth: isMobile ? 60 : 'auto',
              }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? 14 : 18, fontWeight: 700, color: COLORS[i] }}>
                  {(w.value / 1000000).toFixed(2)}M
                </div>
                <div style={{ fontSize: isMobile ? 9 : 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{w.years}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Bar */}
        <div style={card}>
          <h3 style={title}>Vehicle Safety Rating Analysis</h3>
          <ResponsiveContainer width="100%" height={pieHeight}>
            <BarChart data={safetyRatings} margin={{ top: 10, right: isMobile ? 6 : 10, left: isMobile ? 0 : 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="rating" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: xFontSize }} />
              <YAxis
                tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: axisFontSize }}
                tickFormatter={v => (v / 1000000).toFixed(1) + 'M'}
                width={isMobile ? 30 : 40}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {safetyRatings.map((_, i) => <Cell key={i} fill={SAFETY_COLORS[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: isMobile ? 6 : 12, flexWrap: 'wrap', marginTop: 8 }}>
            {safetyRatings.map((s, i) => (
              <div key={s.rating} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 8,
                padding: isMobile ? '6px 10px' : '8px 14px',
                flex: 1,
                textAlign: 'center',
                minWidth: isMobile ? 56 : 'auto',
              }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? 12 : 16, fontWeight: 700, color: SAFETY_COLORS[i] }}>
                  {isMobile
                    ? (s.value >= 1000000 ? (s.value / 1000000).toFixed(1) + 'M' : (s.value / 1000).toFixed(0) + 'K')
                    : s.value.toLocaleString()}
                </div>
                <div style={{ fontSize: isMobile ? 9 : 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{s.rating}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Autonomous Driving */}
      <div style={{ ...card, marginBottom: isMobile ? 12 : 24 }}>
        <h3 style={title}>Autonomous Driving Level Distribution</h3>
        <ResponsiveContainer width="100%" height={isMobile ? 220 : 260}>
          <BarChart
            data={autonomousLevels}
            margin={{ top: 10, right: isMobile ? 8 : 20, left: isMobile ? 0 : 10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="level" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: xFontSize }} />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: axisFontSize }}
              tickFormatter={v => v.toLocaleString()}
              width={isMobile ? 36 : 50}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {autonomousLevels.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? 'repeat(4,1fr)' : 'repeat(7,1fr)',
          gap: isMobile ? 6 : 8,
          marginTop: 16,
        }}>
          {autonomousLevels.map((a, i) => (
            <div key={a.level} style={{
              background: `${COLORS[i]}10`,
              border: `1px solid ${COLORS[i]}30`,
              borderRadius: 8,
              padding: isMobile ? '6px' : '8px',
              textAlign: 'center',
            }}>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: isMobile ? 12 : 14, fontWeight: 700, color: COLORS[i] }}>
                {(a.value / 1000).toFixed(0)}K
              </div>
              <div style={{ fontSize: isMobile ? 9 : 10, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{a.level}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div style={card}>
        <h3 style={title}>Top 12 Vehicle Colors by Popularity</h3>
        <ResponsiveContainer width="100%" height={isMobile ? 240 : 280}>
          <BarChart
            data={top12Colors}
            margin={{ top: 10, right: isMobile ? 8 : 20, left: isMobile ? 0 : 10, bottom: isMobile ? 50 : 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="color"
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: isMobile ? 9 : 11 }}
              angle={-40}
              textAnchor="end"
              interval={0}
            />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: axisFontSize }}
              tickFormatter={v => v.toLocaleString()}
              width={isMobile ? 36 : 50}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {top12Colors.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}