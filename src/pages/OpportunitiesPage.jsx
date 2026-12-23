import React from 'react';
import { Search, Filter } from 'lucide-react';
import { OpportunityCard, OpportunityRow } from '../components/OpportunityCard.jsx';

export function OpportunitiesPage({ opportunities, joined, query, setQuery, filter, setFilter, onJoin }) {
  return <>
    <div className="search-tools"><div className="search-box"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search opportunities, organizations..." /></div>
      <div className="filter-box"><Filter size={16} /><select value={filter} onChange={e => setFilter(e.target.value)}><option>All</option><option>Community</option><option>Environment</option><option>Education</option></select></div>
    </div>
    <div className="opportunity-grid">{opportunities.map(item => <OpportunityCard key={item.id} item={item} joined={joined.includes(item.id)} onJoin={() => onJoin(item.id)} />)}
      {opportunities.length === 0 && <div className="empty">No opportunities found. Try another search.</div>}
    </div>
  </>;
}

export function SignupsPage({ opportunities, joined, onCancel }) {
  const signed = opportunities.filter(item => joined.includes(item.id));
  return <section className="panel"><div className="panel-head"><div><h3>My sign-ups</h3><p>Keep track of the opportunities you've joined.</p></div><span className="pill mint">{signed.length} RESERVED</span></div>
    {signed.map(item => <OpportunityRow key={item.id} item={item} joined cancel onJoin={() => onCancel(item.id)} />)}
    {signed.length === 0 && <div className="empty">You haven't joined an opportunity yet.</div>}
  </section>;
}
