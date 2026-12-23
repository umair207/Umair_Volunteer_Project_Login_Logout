import React from 'react';
import { Bell, Clock3, CalendarCheck, Users, ShieldCheck, QrCode, CheckCircle2, AlertCircle, Download } from 'lucide-react';
import StatCard from '../components/StatCard.jsx';
import DataTable from '../components/DataTable.jsx';
import { demoHours } from '../data/mockData.js';

export function HoursPage({ notify }) {
  return <><div className="stats-grid">
    <StatCard icon={Clock3} label="Total verified hours" value="24.5" trend="Since joining" tone="green" />
    <StatCard icon={CalendarCheck} label="This month" value="8.0" trend="+2 hours" tone="purple" />
    <StatCard icon={Users} label="Events completed" value="8" trend="Great work!" tone="orange" />
    <StatCard icon={ShieldCheck} label="Verification status" value="Verified" trend="All records up to date" tone="blue" />
  </div><section className="panel"><div className="panel-head"><div><h3>Hours history</h3><p>Your completed volunteering activities</p></div><button className="outline-btn" onClick={() => notify('Your hours report is ready to export.')}><Download size={15} /> Export CSV</button></div><DataTable rows={demoHours} /></section></>;
}

export function NotificationsPage({ notifications, notify }) {
  return <section className="panel"><div className="panel-head"><div><h3>Notifications</h3><p>Updates about your volunteering activity.</p></div><button className="text-btn" onClick={() => notify('All notifications marked as read.')}>Mark all as read</button></div>
    {notifications.map((n, i) => <div className="notification" key={i}><div className="notif-icon"><Bell size={17} /></div><div><b>{n[0]}</b><p>{n[1]}</p><small>{n[2]}</small></div>{i === 0 && <i className="unread" />}</div>)}
  </section>;
}

export function OrganizationPage({ opportunities, onCreate }) {
  return <><div className="stats-grid">
    <StatCard icon={CalendarCheck} label="Active opportunities" value={opportunities.length} trend="Currently published" tone="green" />
    <StatCard icon={Users} label="Volunteer sign-ups" value="48" trend="+12 this week" tone="purple" />
    <StatCard icon={Clock3} label="Hours contributed" value="186" trend="Across all events" tone="orange" />
    <StatCard icon={ShieldCheck} label="Organization status" value="Verified" trend="Profile approved" tone="blue" />
  </div><section className="panel"><div className="panel-head"><div><h3>Opportunity management</h3><p>Create and manage your volunteer opportunities.</p></div><button className="primary-btn small" onClick={onCreate}>+ New opportunity</button></div><DataTable rows={opportunities.map(item => [item.title, item.date, item.org, `${item.joined} / ${item.spots + item.joined}`, 'Published'])} /></section></>;
}

export function CheckinPage({ checked, setChecked, notify }) {
  return <div className="checkin-layout"><section className="panel scanner-panel"><div className="scanner-icon"><QrCode size={42} /></div><h3>Volunteer check-in</h3><p>Scan a volunteer's unique QR code to record their attendance.</p>
    <div className={`scan-frame ${checked ? 'success' : ''}`}>{checked ? <CheckCircle2 size={54} /> : <QrCode size={70} />}</div>
    <button className="primary-btn" onClick={() => { setChecked(!checked); notify(!checked ? 'Demo QR token validated. Attendance recorded.' : 'Scanner reset.'); }}>{checked ? 'Scan another code' : 'Simulate QR scan'}</button>
    <small className="demo-note">Demo mode · No camera or backend connected</small>
  </section><section className="panel"><h3>Check-in rules</h3><ul className="rule-list">
    <li><CheckCircle2 /> QR token must be valid and unique.</li><li><ShieldCheck /> Slot must belong to your organization.</li><li><AlertCircle /> Duplicate scans are rejected.</li><li><Clock3 /> Verified hours are credited after check-in.</li>
  </ul></section></div>;
}

export function ReportsPage({ notify }) {
  return <section className="panel"><div className="panel-head"><div><h3>Impact reports</h3><p>Summary of community volunteering activity.</p></div><button className="outline-btn" onClick={() => notify('Report export prepared (demo).')}><Download size={15} /> Export report</button></div>
    <div className="report-bars">{[['Community support','72%'],['Environment','58%'],['Education','44%']].map(([label,value]) => <div key={label}><span>{label}</span><b>{value}</b><div><i style={{width:value}} /></div></div>)}</div>
    <DataTable rows={[['Total volunteers','48','Across all activities','—','Active'],['Volunteer hours','186','Verified hours','—','Updated'],['Completed events','12','Phase 1 activities','—','Complete']]} />
  </section>;
}

export function SettingsPage({ notify }) {
  return <section className="panel settings-panel"><h3>Account settings</h3><p>Manage your profile and preferences.</p>
    <label>Full name<input defaultValue="Alex Johnson" /></label><label>Email address<input defaultValue="alex.j@email.com" /></label>
    <label>Preferred language<select defaultValue="English"><option>English</option><option>Urdu</option></select></label>
    <button className="primary-btn" onClick={() => notify('Settings saved successfully.')}>Save changes</button>
  </section>;
}
