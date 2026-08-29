import React from 'react';
import { StatCard } from '../../components/ui/StatCard.js';
import { Boxes, Package, AlertTriangle, Truck } from 'lucide-react';

export const InventoryDashboard: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Supply Chain & Inventory Dashboard</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Multi-warehouse stock allocation, SKU health, low-stock reorder triggers, and POs.</p>
      </div>

      <div className="grid-4">
        <StatCard title="Total Product SKUs" value="45 SKUs" trend="Hardware & Electronics" isPositive={true} icon={<Package size={20} />} />
        <StatCard title="Inventory Valuation" value="$210,000.00" trend="Cost Price Basis" isPositive={true} icon={<Boxes size={20} />} />
        <StatCard title="Low Stock Trigger Alerts" value="3 SKUs" trend="Reorder Required" isPositive={false} icon={<AlertTriangle size={20} />} />
        <StatCard title="Active Purchase Orders" value="5 Open POs" trend="Delivery expected in 3 days" isPositive={true} icon={<Truck size={20} />} />
      </div>
    </div>
  );
};
