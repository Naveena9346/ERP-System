import React, { useState } from 'react';
import { SystemSettings } from '@erp/shared';
import { Save, Building2, DollarSign, Calendar } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [settings, setSettings] = useState<SystemSettings>({
    id: 'sett-001',
    companyName: 'Global Enterprise Resource Inc.',
    companyAddress: '100 Corporate Parkway, Suite 500, Chicago IL',
    companyPhone: '+1 (800) 555-0199',
    companyEmail: 'admin@enterprise.com',
    defaultCurrency: 'USD',
    taxRateDefault: 10.0,
    fiscalYearStartMonth: 1,
    createdAt: '2026-01-01',
    updatedAt: '2026-08-29'
  });

  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>System & Global Settings</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Enterprise profile configuration, base currency defaults, tax rate rules, and fiscal calendar.</p>
      </div>

      <div className="card" style={{ maxWidth: '700px' }}>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Company Legal Name</label>
            <input
              type="text"
              value={settings.companyName}
              onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
              style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: '#fff' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Company Address</label>
            <input
              type="text"
              value={settings.companyAddress}
              onChange={(e) => setSettings({ ...settings, companyAddress: e.target.value })}
              style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: '#fff' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Default Base Currency</label>
              <input
                type="text"
                value={settings.defaultCurrency}
                onChange={(e) => setSettings({ ...settings, defaultCurrency: e.target.value })}
                style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: '#fff' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Default Sales Tax Rate (%)</label>
              <input
                type="number"
                value={settings.taxRateDefault}
                onChange={(e) => setSettings({ ...settings, taxRateDefault: parseFloat(e.target.value) })}
                style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', color: '#fff' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '10px' }}>
            <button type="submit" className="btn btn-primary">
              <Save size={16} />
              <span>Save System Settings</span>
            </button>
            {saved && <span className="badge active">Settings Saved Successfully!</span>}
          </div>
        </form>
      </div>
    </div>
  );
};
