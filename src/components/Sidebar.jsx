import React from 'react';
import { LayoutDashboard, Compass, CalendarCheck, Clock3, Bell, Settings, Menu, X, Building2, QrCode, FileText, HandHeart, ChevronDown, CircleHelp, MoreHorizontal } from 'lucide-react';

const navItems = [
  { label: 'Overview', icon: LayoutDashboard, group: 'WORKSPACE' },
  { label: 'Find opportunities', icon: Compass, group: 'WORKSPACE' },
  { label: 'My sign-ups', icon: CalendarCheck, group: 'WORKSPACE' },
  { label: 'My hours', icon: Clock3, group: 'WORKSPACE' },
  { label: 'Notifications', icon: Bell, group: 'WORKSPACE', count: 3 },
  { label: 'Organization', icon: Building2, group: 'MANAGEMENT' },
  { label: 'QR check-in', icon: QrCode, group: 'MANAGEMENT' },
  { label: 'Reports', icon: FileText, group: 'MANAGEMENT' },
  { label: 'Settings', icon: Settings, group: 'OTHER' }
];

export default function Sidebar({ role, setRole, page, onNavigate, mobile, setMobile, onProfile }) {
  const visibleItems = navItems.filter(item =>
    item.group === 'WORKSPACE' || item.group === 'OTHER' || role !== 'Volunteer'
  );

  return <>
    <aside className={`sidebar ${mobile ? 'open' : ''}`}>
      <div className="brand">
        <div className="brand-mark"><HandHeart size={23} /></div>
        <div><b>umair</b><small>VOLUNTEER COMMUNITY</small></div>
        <button className="mobile-close" onClick={() => setMobile(false)}><X /></button>
      </div>
      <div className="workspace-label">WORKSPACE</div>
      <div className="role-select">
        <div className="avatar">U</div>
        <div className="role-copy"><b>{role} space</b><small>{role === 'Volunteer' ? 'Personal account' : role === 'Organization' ? 'Hope Foundation' : 'Platform control'}</small></div>
        <ChevronDown size={16} />
        <select aria-label="Switch demo role" value={role} onChange={e => { setRole(e.target.value); onNavigate('Overview'); }}>
          <option>Volunteer</option><option>Organization</option><option>Admin</option>
        </select>
      </div>
      {visibleItems.map((item, index) => <React.Fragment key={item.label}>
        {index === 5 && <div className="nav-section">{item.group}</div>}
        <button className={`nav-item ${page === item.label ? 'active' : ''}`} onClick={() => onNavigate(item.label)}>
          <item.icon size={18} /><span>{item.label}</span>{item.count && <em>{item.count}</em>}
        </button>
      </React.Fragment>)}
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon"><CircleHelp size={18} /></div><b>Need a hand?</b><p>We're here to help you make an impact.</p><button onClick={() => window.alert('Help center is coming soon.')}>Visit help center ↗</button></div>
        <button className="profile-mini" onClick={onProfile}><div className="avatar">U</div><div><b>Umair</b><small>user@umair.app</small></div><MoreHorizontal size={18} /></button>
      </div>
    </aside>
    {mobile && <div className="scrim" onClick={() => setMobile(false)} />}
  </>;
}
