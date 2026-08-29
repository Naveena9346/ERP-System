import React from 'react';
import { useAuth } from '../../context/AuthContext.js';
import { UserRole } from '@erp/shared';
import { Bell, ShieldCheck, User as UserIcon, LogOut } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, activeRole, setActiveRole, logout } = useAuth();

  return (
    <header className="top-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-main)' }}>
          Enterprise ERP System Platform
        </h2>
        <span className="badge active" style={{ fontSize: '0.7rem' }}>
          Production v1.0
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Interactive Role Switcher for Testing 8 Dashboards */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-card)', padding: '6px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
          <ShieldCheck size={16} color="var(--primary)" />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Role Switcher:</span>
          <select
            value={activeRole}
            onChange={(e) => setActiveRole(e.target.value as UserRole)}
            style={{
              background: 'transparent',
              color: 'var(--text-main)',
              border: 'none',
              fontWeight: 600,
              fontSize: '0.82rem',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            {Object.values(UserRole).map((role) => (
              <option key={role} value={role} style={{ background: 'var(--bg-card)', color: '#fff' }}>
                {role.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>

        {/* Notifications Icon */}
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <Bell size={20} color="var(--text-muted)" />
          <span style={{ position: 'absolute', top: '-4px', right: '-4px', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--danger)' }}></span>
        </div>

        {/* User Avatar & Logout */}
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
              {user.firstName[0]}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
                {user.firstName} {user.lastName}
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{user.email}</span>
            </div>
            <button onClick={logout} className="btn btn-outline" style={{ padding: '6px 10px', marginLeft: '8px' }} title="Logout">
              <LogOut size={16} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
