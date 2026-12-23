import React from 'react';
import { Heart, Clock3, CalendarCheck, Users, MapPin, CalendarDays, ArrowUpRight, Sparkles, HandHeart } from 'lucide-react';
import StatCard from '../components/StatCard.jsx';
import { OpportunityRow } from '../components/OpportunityCard.jsx';

export default function DashboardPage({ opportunities, joined, onJoin, onNavigate }) {
  return <>
    <div className="hero-banner">
      <div className="hero-content"><div className="hero-tag"><Heart size={13} /> SMALL ACTIONS. BIG CHANGE.</div>
        <h2>Make a difference.<br /><i>One hour at a time.</i></h2>
        <p>Find meaningful ways to give back to your community. Your next great experience starts here.</p>
        <button className="hero-btn" onClick={() => onNavigate('Find opportunities')}>Explore opportunities <ArrowUpRight size={16} /></button>
      </div>
      <div className="hero-art"><div className="sun" /><div className="art-circle c1" /><div className="art-circle c2" /><div className="person p1">✦</div><div className="plant">♧</div><div className="art-caption">GOOD THINGS<br />GROW TOGETHER</div></div>
    </div>
    <div className="section-heading"><div><h2>Your impact at a glance</h2><p>Every little bit counts. Look how far you've come.</p></div><button className="text-btn" onClick={() => onNavigate('My hours')}>View details <ArrowUpRight size={15} /></button></div>
    <div className="stats-grid">
      <StatCard icon={Clock3} label="Hours volunteered" value="24.5" trend="+4.5 this month" tone="green" />
      <StatCard icon={CalendarCheck} label="Events attended" value="08" trend="2 upcoming" tone="purple" />
      <StatCard icon={Heart} label="People impacted" value="126" trend="Across 5 events" tone="orange" />
      <StatCard icon={Sparkles} label="Impact level" value="Rising star" trend="Keep it going!" tone="blue" />
    </div>
    <div className="two-col">
      <section className="panel"><div className="panel-head"><div><h3>Recommended for you</h3><p>Opportunities you might love</p></div><button className="text-btn" onClick={() => onNavigate('Find opportunities')}>See all <ArrowUpRight size={14} /></button></div>
        {opportunities.slice(0, 3).map(item => <OpportunityRow key={item.id} item={item} joined={joined.includes(item.id)} onJoin={() => onJoin(item.id)} />)}
      </section>
      <section className="panel upcoming"><div className="panel-head"><div><h3>Coming up next</h3><p>Your next volunteering activity</p></div><CalendarDays size={19} /></div>
        <div className="upcoming-date"><div><b>24</b><small>NOV</small></div><div><span className="pill mint">ENVIRONMENT</span><h4>Park Clean-up Day</h4><p><MapPin size={14} /> F-9 Park, Islamabad</p><p><Clock3 size={14} /> 08:30 AM – 11:30 AM</p></div></div>
        <button className="outline-btn full" onClick={() => onNavigate('My sign-ups')}>View my sign-ups</button>
      </section>
    </div>
  </>;
}
