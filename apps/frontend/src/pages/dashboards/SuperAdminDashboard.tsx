import React from 'react';
import { StatCard } from '../../components/ui/StatCard.js';
import { Shield, Server, Users, Activity, HardDrive } from 'lucide-react';

export const SuperAdminDashboard: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Super Admin System Control Center</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Global tenant operations, platform health, audit trail, and security governance.</p>
      </div>

      <div className="grid-4">
        <StatCard title="Total System Users" value="1,248" trend="+12.4% this month" isPositive={true} icon={<Users size={20} />} />
        <StatCard title="Active Server Nodes" value="8 / 8" trend="100% Uptime" isPositive={true} icon={<Server size={20} />} />
        <StatCard title="Audit Logs Recorded" value="48,920" trend="+3,200 today" isPositive={true} icon={<Shield size={20} />} />
        <StatCard title="Database Storage" value="4.2 GB / 20 GB" trend="21% Capacity" isPositive={true} icon={<HardDrive size={20} />} />
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '16px' }}>System Health & Infrastructure</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
              <span>REST API Latency:</span>
              <span style={{ color: 'var(--success)', fontWeight: 600 }}>24 ms (Optimal)</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
              <span>Database Connection Pool:</span>
              <span style={{ color: 'var(--primary)', fontWeight: 600 }}>18 / 50 Active Connections</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
              <span>JWT Authentication Engine:</span>
              <span style={{ color: 'var(--success)', fontWeight: 600 }}>Active (Bcrypt 12 Salt Rounds)</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px' }}>Real-time Audit Trail Feed</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
            <div style={{ padding: '10px', borderRadius: '6px', background: 'var(--bg-input)', borderLeft: '3px solid var(--primary)' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>[SUPER_ADMIN]</span> Updated System Settings (Default Tax Rate: 10%)
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>2 mins ago • IP: 127.0.0.1</div>
            </div>
            <div style={{ padding: '10px', borderRadius: '6px', background: 'var(--bg-input)', borderLeft: '3px solid var(--success)' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>[ACCOUNTANT]</span> Executed Monthly Payroll Run for August 2026
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>15 mins ago • IP: 192.168.1.45</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
