'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  Utensils, 
  ChefHat, 
  CircleDollarSign, 
  MessageSquare, 
  Package,
  Settings,
  Bell,
  User
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Table Map', id: 'tables', active: true },
  { icon: Utensils, label: 'Order Menu', id: 'menu' },
  { icon: ChefHat, label: 'Kitchen KDS', id: 'kitchen' },
  { icon: CircleDollarSign, label: 'Checkout', id: 'checkout' },
  { icon: MessageSquare, label: 'Feedback', id: 'feedback' },
  { icon: Package, label: 'Inventory', id: 'inventory' },
];

export default function Sidebar() {
  return (
    <aside style={{
      width: 'var(--sidebar-width)',
      height: '100vh',
      backgroundColor: '#FFFFFF',
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 16px',
      position: 'fixed',
      left: 0,
      top: 0,
      zIndex: 100
    }}>
      <div style={{ marginBottom: '40px', paddingLeft: '12px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
          Elevated POS
        </h1>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
          Staff: Alex
        </p>
      </div>

      <nav style={{ flex: 1 }}>
        {menuItems.map((item) => (
          <button 
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '100%',
              padding: '12px 16px',
              marginBottom: '8px',
              borderRadius: '12px',
              backgroundColor: item.active ? 'var(--primary-mint)' : 'transparent',
              color: item.active ? '#FFFFFF' : 'var(--text-muted)',
              gap: '12px',
              fontSize: '14px',
              fontWeight: item.active ? '600' : '500',
            }}
          >
            <item.icon size={20} />
            {item.label}
          </button>
        ))}
      </nav>

      <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', display: 'flex', gap: '16px' }}>
         <button style={{ color: 'var(--text-muted)' }}><Settings size={20} /></button>
         <button style={{ color: 'var(--text-muted)' }}><Bell size={20} /></button>
         <button style={{ color: 'var(--text-muted)' }}><User size={20} /></button>
      </div>
    </aside>
  );
}
