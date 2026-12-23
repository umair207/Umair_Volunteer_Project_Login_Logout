import React, { useMemo, useState } from 'react';
import { initialOpportunities, demoNotifications } from './data/mockData.js';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import { OpportunitiesPage, SignupsPage } from './pages/OpportunitiesPage.jsx';
import { HoursPage, NotificationsPage, OrganizationPage, CheckinPage, ReportsPage, SettingsPage } from './pages/OtherPages.jsx';
import { CreateOpportunityModal, ProfileModal } from './components/Modal.jsx';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [role, setRole] = useState('Volunteer');
  const [page, setPage] = useState('Overview');
  const [mobile, setMobile] = useState(false);
  const [opportunities, setOpportunities] = useState(initialOpportunities);
  const [joined, setJoined] = useState([2]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [notice, setNotice] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newOrg, setNewOrg] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [checked, setChecked] = useState(false);

  const handleLogin = event => {
    event.preventDefault();
    if (!loginEmail.trim() || !loginPassword.trim()) { notify('Please enter your email and password.'); return; }
    setIsLoggedIn(true);
    notify('Welcome to Umair! You are logged in.');
  };
  const handleLogout = () => {
    setShowProfile(false);
    setIsLoggedIn(false);
    setLoginPassword('');
    setPage('Overview');
  };

  const notify = message => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2800);
  };
  const navigate = nextPage => { setPage(nextPage); setMobile(false); };
  const filteredOpportunities = useMemo(() => opportunities.filter(item =>
    `${item.title} ${item.org} ${item.category}`.toLowerCase().includes(query.toLowerCase()) &&
    (filter === 'All' || item.category === filter)
  ), [opportunities, query, filter]);

  const joinOpportunity = id => {
    if (joined.includes(id)) { notify('You are already signed up for this opportunity.'); return; }
    setJoined(current => [...current, id]);
    notify('Your spot has been reserved successfully!');
  };
  const cancelSignup = id => {
    setJoined(current => current.filter(item => item !== id));
    notify('Your reservation has been cancelled.');
  };
  const createOpportunity = () => {
    if (!newTitle.trim() || !newOrg.trim()) { notify('Please enter an opportunity title and organization.'); return; }
    const item = {
      id: Date.now(), title: newTitle, org: newOrg, category: 'Community',
      location: 'Islamabad, Pakistan', date: 'Dec 05, 2026', time: '09:00 AM – 12:00 PM',
      spots: 10, joined: 0, description: newDescription || 'Join us and make a positive impact in the community.',
      color: 'mint'
    };
    setOpportunities(current => [item, ...current]);
    setShowCreate(false); setNewTitle(''); setNewOrg(''); setNewDescription('');
    notify('Opportunity published successfully.');
  };

  const pageTitle = page === 'Overview' ? 'Good morning, umair👋' : page;
  const renderPage = () => {
    switch (page) {
      case 'Overview': return <DashboardPage opportunities={opportunities} joined={joined} onJoin={joinOpportunity} onNavigate={navigate} />;
      case 'Find opportunities': return <OpportunitiesPage opportunities={filteredOpportunities} joined={joined} query={query} setQuery={setQuery} filter={filter} setFilter={setFilter} onJoin={joinOpportunity} />;
      case 'My sign-ups': return <SignupsPage opportunities={opportunities} joined={joined} onCancel={cancelSignup} />;
      case 'My hours': return <HoursPage notify={notify} />;
      case 'Notifications': return <NotificationsPage notifications={demoNotifications} notify={notify} />;
      case 'Organization': return <OrganizationPage opportunities={opportunities} onCreate={() => setShowCreate(true)} />;
      case 'QR check-in': return <CheckinPage checked={checked} setChecked={setChecked} notify={notify} />;
      case 'Reports': return <ReportsPage notify={notify} />;
      case 'Settings': return <SettingsPage notify={notify} />;
      default: return <DashboardPage opportunities={opportunities} joined={joined} onJoin={joinOpportunity} onNavigate={navigate} />;
    }
  };

  if (!isLoggedIn) return <div className="auth-screen"><form className="auth-card" onSubmit={handleLogin}><div className="auth-logo">✦</div><div className="eyebrow">WELCOME TO</div><h1>Umair</h1><p className="auth-subtitle">Volunteer community platform</p><label>Email address<input type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="you@example.com" required /></label><label>Password<input type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} placeholder="Enter your password" required /></label><button className="primary-btn auth-submit" type="submit">Log in</button><small>Demo login: enter any valid email and password.</small></form>{notice && <div className="toast">{notice}</div>}</div>;

  return <div className="app-shell">
    <Sidebar role={role} setRole={setRole} page={page} onNavigate={navigate} mobile={mobile} setMobile={setMobile} onProfile={() => setShowProfile(true)} />
    <main className="main">
      <Topbar page={page} onNavigate={navigate} onMenu={() => setMobile(true)} onProfile={() => setShowProfile(true)} />
      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow">✦ YOUR COMMUNITY IMPACT</div><h1>{pageTitle}</h1><p className="subheading">{page === 'Overview' ? 'Here’s what’s happening with your volunteering journey.' : 'Manage your volunteering activity and community impact.'}</p></div>
          {(role === 'Organization' || role === 'Admin') && <button className="primary-btn" onClick={() => setShowCreate(true)}>+ Create opportunity</button>}
        </div>
        {renderPage()}
      </div>
      <footer>© 2026 Umair <span>Built to bring good people together.</span><span className="phase">PHASE 1 · FRONTEND DEMO</span></footer>
    </main>
    {notice && <div className="toast">✓ {notice}</div>}
    {showCreate && <CreateOpportunityModal onClose={() => setShowCreate(false)} onCreate={createOpportunity} title={newTitle} setTitle={setNewTitle} org={newOrg} setOrg={setNewOrg} description={newDescription} setDescription={setNewDescription} />}
    {showProfile && <ProfileModal onClose={() => setShowProfile(false)} onSignOut={handleLogout} />}
  </div>;
}
