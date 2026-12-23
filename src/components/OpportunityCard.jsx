import React from 'react';
import { HandHeart, Heart, MapPin, CalendarDays, Users, Check } from 'lucide-react';

export function OpportunityCard({ item, joined, onJoin }) {
  return <article className="opp-card">
    <div className={`card-art ${item.color}`}>
      <div className="art-symbol"><HandHeart size={34} /></div>
      <span className="pill white">{item.category}</span>
      <button className="heart-btn" aria-label="Save opportunity"><Heart size={17} /></button>
    </div>
    <div className="opp-card-body">
      <div className="org-name">{item.org}</div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <div className="opp-meta">
        <span><MapPin size={14} />{item.location}</span>
        <span><CalendarDays size={14} />{item.date}</span>
      </div>
      <div className="card-bottom">
        <span><Users size={15} />{item.spots} spots left</span>
        <button className={joined ? 'joined-btn' : 'primary-btn small'} onClick={onJoin}>
          {joined ? <><Check size={15} /> Joined</> : 'Join opportunity'}
        </button>
      </div>
    </div>
  </article>;
}

export function OpportunityRow({ item, joined, onJoin, cancel = false }) {
  return <div className="opp-row">
    <div className={`opp-thumb ${item.color}`}><HandHeart size={22} /></div>
    <div className="opp-info"><b>{item.title}</b><span>{item.org} · {item.date}</span></div>
    <span className="row-spots">{item.spots} spots left</span>
    <button className={cancel ? 'text-btn danger' : 'mini-action'} onClick={onJoin}>{cancel ? 'Cancel' : joined ? 'Joined' : 'Join'}</button>
  </div>;
}
