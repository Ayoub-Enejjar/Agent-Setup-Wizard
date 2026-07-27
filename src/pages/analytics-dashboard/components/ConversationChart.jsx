import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ConversationChart = ({ data, timeRange }) => {
  const formatXAxisLabel = (tickItem) => {
    const date = new Date(tickItem);
    if (timeRange === '7d') return date?.toLocaleDateString('en-US', { weekday: 'short' });
    if (timeRange === '30d') return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return date?.toLocaleDateString('en-US', { month: 'short' });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: '#13132a', border: '1px solid rgba(139,92,246,0.25)', borderRadius: 10, padding: '0.75rem 1rem', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
        <p style={{ fontSize: '0.72rem', color: 'rgba(245,243,239,0.45)', marginBottom: '0.5rem', fontWeight: 500 }}>{label}</p>
        {payload.map(p => (
          <div key={p.dataKey} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, flexShrink: 0 }} />
            <span style={{ fontSize: '0.85rem', color: '#f5f3ef', fontWeight: 700 }}>{p.value}</span>
            <span style={{ fontSize: '0.72rem', color: 'rgba(245,243,239,0.4)' }}>
              {p.dataKey === 'conversations' ? 'conversations' : 'AI responses'}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Conversation Volume</h3>
          <p className="text-sm text-muted-foreground">Daily activity over the selected period</p>
        </div>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div style={{ width: 10, height: 3, borderRadius: 2, background: '#8b5cf6' }}></div>
            <span className="text-muted-foreground" style={{ fontSize: '0.78rem' }}>Conversations</span>
          </div>
          <div className="flex items-center space-x-2">
            <div style={{ width: 10, height: 3, borderRadius: 2, background: '#a8ff3e' }}></div>
            <span className="text-muted-foreground" style={{ fontSize: '0.78rem' }}>AI Responses</span>
          </div>
        </div>
      </div>

      <div style={{ height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 16, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="date"
              tickFormatter={formatXAxisLabel}
              tick={{ fill: 'rgba(139,138,168,0.55)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'rgba(139,138,168,0.55)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={30}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(139,92,246,0.2)', strokeWidth: 1 }} />
            <Line
              type="monotone"
              dataKey="conversations"
              stroke="#8b5cf6"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: '#8b5cf6', strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="responses"
              stroke="#a8ff3e"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: '#a8ff3e', strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ConversationChart;