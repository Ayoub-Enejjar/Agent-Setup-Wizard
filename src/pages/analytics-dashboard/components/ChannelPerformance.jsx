import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const CHANNEL_COLORS = {
  WhatsApp:  '#25D366',
  Instagram: '#E1306C',
  'Web Chat': '#8b5cf6',
  SMS:       '#fbbf24',
};

const ChannelPerformance = ({ data }) => {
  const getChannelIcon = (channel) => {
    switch (channel) {
      case 'WhatsApp': return 'MessageCircle';
      case 'Instagram': return 'Instagram';
      case 'Web Chat': return 'Globe';
      case 'SMS': return 'Smartphone';
      default: return 'MessageSquare';
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: '#13132a', border: '1px solid rgba(139,92,246,0.25)', borderRadius: 10, padding: '0.75rem 1rem', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
        <p style={{ fontSize: '0.72rem', color: 'rgba(245,243,239,0.45)', marginBottom: '0.5rem', fontWeight: 600 }}>{label}</p>
        {payload.map(p => (
          <div key={p.dataKey} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: p.fill, flexShrink: 0 }} />
            <span style={{ fontSize: '0.82rem', color: '#f5f3ef', fontWeight: 700 }}>{p.value?.toLocaleString()}</span>
            <span style={{ fontSize: '0.72rem', color: 'rgba(245,243,239,0.4)' }}>{p.dataKey}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Channel Performance</h3>
          <p className="text-sm text-muted-foreground">Lead generation and conversion by channel</p>
        </div>
      </div>

      {/* Channel stat pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: '1.25rem' }}>
        {data?.map((channel, index) => (
          <div key={index} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '0.3rem 0.65rem', borderRadius: 20,
            background: `${CHANNEL_COLORS[channel?.name]}18`,
            border: `1px solid ${CHANNEL_COLORS[channel?.name]}33`,
          }}>
            <Icon name={getChannelIcon(channel?.name)} size={12} style={{ color: CHANNEL_COLORS[channel?.name] }} />
            <span style={{ fontSize: '0.73rem', fontWeight: 600, color: '#f5f3ef' }}>{channel?.name}</span>
            <span style={{ fontSize: '0.7rem', color: 'rgba(245,243,239,0.4)' }}>
              {((channel?.conversions / channel?.leads) * 100)?.toFixed(1)}%
            </span>
          </div>
        ))}
      </div>

      <div style={{ height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }} barGap={4} barCategoryGap="35%">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: 'rgba(139,138,168,0.55)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'rgba(139,138,168,0.55)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={32}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="leads" radius={[4, 4, 0, 0]} name="leads" maxBarSize={24}>
              {data?.map((entry, index) => (
                <Cell key={`leads-${index}`} fill={`${CHANNEL_COLORS[entry.name]}88`} />
              ))}
            </Bar>
            <Bar dataKey="conversions" radius={[4, 4, 0, 0]} name="conversions" maxBarSize={24}>
              {data?.map((entry, index) => (
                <Cell key={`conv-${index}`} fill={CHANNEL_COLORS[entry.name]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'flex', gap: '1.25rem', marginTop: '0.75rem', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 10, height: 8, borderRadius: 2, background: 'rgba(139,92,246,0.5)' }} />
          <span style={{ fontSize: '0.72rem', color: 'rgba(139,138,168,0.6)' }}>Leads</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 10, height: 8, borderRadius: 2, background: '#8b5cf6' }} />
          <span style={{ fontSize: '0.72rem', color: 'rgba(139,138,168,0.6)' }}>Conversions</span>
        </div>
      </div>
    </div>
  );
};

export default ChannelPerformance;