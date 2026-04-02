'use client';

import React, { useState } from 'react';
import { Search, Bell, User, Settings, Plus, LayoutDashboard } from 'lucide-react';
import TableCard from '@/components/TableCard';
import OrderMenu from '@/components/OrderMenu';
import AIAssistant from '@/components/AIAssistant';
import { AnimatePresence } from 'framer-motion';

const tables = [
  { id: '04', status: 'occupied', amount: '64.50', guests: 3, time: '45M' },
  { id: '08', status: 'empty' },
  { id: '02', status: 'bill-printed', amount: '120.00', guests: 2, time: '1H 20M' },
  { id: '10', status: 'reserved', guests: 4, reservedName: 'Smith Party', time: '7:30 PM' },
  { id: '01', status: 'empty' },
  { id: '03', status: 'occupied', amount: '24.00', guests: 2, time: '12M' },
  { id: '05', status: 'empty' },
  { id: '12', status: 'empty' },
];

export default function Home() {
  const [selectedTable, setSelectedTable] = useState(null);

  return (
    <div>
      <AnimatePresence>
        {selectedTable && (
          <OrderMenu 
            tableId={selectedTable} 
            onClose={() => setSelectedTable(null)} 
          />
        )}
      </AnimatePresence>

      <AIAssistant dashboardData={tables} />

      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div style={{ position: 'relative', width: '300px' }}>
          <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search tables or guest..." 
            style={{ 
              width: '100%', 
              padding: '12px 12px 12px 48px', 
              borderRadius: '12px', 
              border: 'none', 
              backgroundColor: '#E2E8F0',
              fontSize: '14px',
              outline: 'none'
            }} 
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '14px', fontWeight: 'bold' }}>Monday, Oct 24</p>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>12:45 PM • Shift #42</p>
          </div>
          <button style={{ color: 'var(--text-main)' }}><Bell size={20} /></button>
          <button style={{ color: 'var(--text-main)' }}><User size={20} /></button>
          <button style={{ color: 'var(--text-main)' }}><Settings size={20} /></button>
        </div>
      </header>

      {/* Main Dining Room Section */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '32px', fontWeight: '800', margin: 0 }}>Main Dining Room</h2>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '4px' }}>12/24 Tables Active</p>
          </div>
          <div style={{ display: 'flex', gap: '16px', fontSize: '12px', fontWeight: 'bold' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ display: 'block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#E2E8F0' }}></span> EMPTY</div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ display: 'block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--primary-mint)' }}></span> OCCUPIED</div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ display: 'block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--secondary-yellow)' }}></span> BILL PRINTED</div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ display: 'block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--tertiary-coral)' }}></span> RESERVED</div>
          </div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '24px',
          marginBottom: '40px'
        }}>
          {tables.map(table => (
            <div key={table.id} onClick={() => setSelectedTable(table.id)}>
              <TableCard {...table} />
            </div>
          ))}
        </div>
      </section>

      {/* Summary Footer */}
      <div style={{ display: 'flex', gap: '24px' }}>
        <div style={{ 
          flex: 1, 
          backgroundColor: '#FFFFFF', 
          padding: '24px', 
          borderRadius: '20px',
          boxShadow: 'var(--card-shadow)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h4 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '4px' }}>Floor Overview</h4>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Real-time status of all dining zones</p>
            
            <div style={{ display: 'flex', gap: '32px', marginTop: '20px' }}>
              <div>
                <p style={{ fontSize: '10px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Turnover Rate</p>
                <p style={{ fontSize: '20px', fontWeight: '800' }}>1.4h <span style={{ fontSize: '12px', color: 'var(--primary-mint)' }}>avg</span></p>
              </div>
              <div>
                <p style={{ fontSize: '10px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Waitlist</p>
                <p style={{ fontSize: '20px', fontWeight: '800' }}>4 Parties</p>
              </div>
              <div>
                <p style={{ fontSize: '10px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Revenue</p>
                <p style={{ fontSize: '20px', fontWeight: '800' }}>$1,280</p>
              </div>
            </div>
          </div>
          <button style={{ 
            backgroundColor: '#006B5E', 
            color: '#FFFFFF', 
            padding: '16px 24px', 
            borderRadius: '12px', 
            fontWeight: 'bold',
            fontSize: '14px'
          }}>
            TRANSFER TABLE
          </button>
        </div>

        <div style={{ 
          width: '300px', 
          backgroundColor: '#E2E8F0', 
          padding: '24px', 
          borderRadius: '20px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '12px'
        }}>
           <LayoutDashboard size={24} style={{ color: 'var(--text-muted)' }} />
           <p style={{ fontWeight: '800', fontSize: '16px' }}>Switch View</p>
           <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Patio & Bar Deck</p>
           <div style={{ display: 'flex', gap: '4px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--text-muted)' }}></div>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--primary-mint)' }}></div>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--text-muted)' }}></div>
           </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button style={{
        position: 'fixed',
        bottom: '40px',
        right: '40px',
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        backgroundColor: '#006B5E',
        color: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 8px 30px rgba(0, 107, 94, 0.3)',
        zIndex: 100
      }}>
        <Plus size={32} strokeWidth={3} />
      </button>
    </div>
  );
}

// Helper to make the code run
const LayoutDashboard = ({ size, style }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={style}
  >
    <rect width="7" height="9" x="3" y="3" rx="1"/>
    <rect width="7" height="5" x="14" y="3" rx="1"/>
    <rect width="7" height="9" x="14" y="12" rx="1"/>
    <rect width="7" height="5" x="3" y="15" rx="1"/>
  </svg>
);
