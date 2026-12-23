import React from 'react';
import { Bell, ChevronDown, Menu } from 'lucide-react';

export default function Topbar({ page, onNavigate, onMenu, onProfile }) {
  return <header className="topbar">
    <button className="hamburger" onClick={onMenu}><Menu /></button>
    <div className="breadcrumb">Workspace <span>/</span> <b>{page}</b></div>
    <div className="top-actions">
      <button className="icon-btn" onClick={() => onNavigate('Notifications')}><Bell size={19} /><i /></button>
      <div className="top-user" onClick={onProfile}><div className="avatar">U</div><span>Umair</span><ChevronDown size={15} /></div>
    </div>
  </header>;
}
