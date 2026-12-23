import React from 'react';
import { Sparkles } from 'lucide-react';

export default function StatCard({ icon: Icon = Sparkles, label, value, trend, tone = 'green' }) {
  return <div className="stat-card">
    <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
    <div className="stat-label">{label}</div>
    <div className="stat-value">{value}</div>
    <div className="stat-trend"><span /> {trend}</div>
  </div>;
}
