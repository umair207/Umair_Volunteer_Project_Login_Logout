import React from 'react';
import { X } from 'lucide-react';

export function CreateOpportunityModal({ onClose, onCreate, title, setTitle, org, setOrg, description, setDescription }) {
  return <div className="modal-backdrop" onClick={onClose}>
    <div className="modal" onClick={e => e.stopPropagation()}>
      <div className="modal-head"><div><h3>Create opportunity</h3><p>Share a new way to make an impact.</p></div><button className="icon-btn" onClick={onClose}><X /></button></div>
      <label>Opportunity title<input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Community food drive" /></label>
      <label>Organization name<input value={org} onChange={e => setOrg(e.target.value)} placeholder="Your organization" /></label>
      <label>Description<textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="What will volunteers do?" /></label>
      <div className="modal-actions"><button className="outline-btn" onClick={onClose}>Cancel</button><button className="primary-btn" onClick={onCreate}>Publish opportunity</button></div>
    </div>
  </div>;
}

export function ProfileModal({ onClose, onSignOut }) {
  return <div className="modal-backdrop" onClick={onClose}><div className="modal profile-modal" onClick={e => e.stopPropagation()}>
    <button className="icon-btn close-modal" onClick={onClose}><X /></button>
    <div className="avatar large">U</div><h3>Umair</h3><p>user@umair.app</p><span className="pill mint">Volunteer account</span>
    <button className="outline-btn full logout" onClick={onSignOut}>Log out</button>
  </div></div>;
}
