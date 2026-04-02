'use client';

import React from 'react';
import { User, Clock, Receipt, Bookmark } from 'lucide-react';

export default function TableCard({ id, status, amount, guests, time, reservedName }) {
  const getStatusStyles = () => {
    switch (status) {
      case 'occupied':
        return {
          bg: 'var(--primary-mint)',
          color: '#FFFFFF',
          icon: <Clock size={14} />,
          badge: '45M'
        };
      case 'bill-printed':
        return {
          bg: 'var(--secondary-yellow)',
          color: 'var(--text-main)',
          icon: <Receipt size={14} />,
          badge: '1H 20M'
        };
      case 'reserved':
        return {
          bg: 'var(--tertiary-coral)',
          color: '#FFFFFF',
          icon: <Bookmark size={14} />,
          badge: '7:30 PM'
        };
      default:
        return {
          bg: '#FFFFFF',
          color: 'var(--text-muted)',
          border: '2px dashed var(--border-subtle)',
          isEmpty: true
        };
    }
  };

  const styles = getStatusStyles();

  return (
    <div style={{
      backgroundColor: styles.bg,
      borderRadius: '20px',
      padding: '24px',
      color: styles.color,
      border: styles.border || 'none',
      position: 'relative',
      boxShadow: styles.isEmpty ? 'none' : 'var(--card-shadow)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      minHeight: '160px',
      cursor: 'pointer',
      transition: 'transform 0.2s ease'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
           <h3 style={{ fontSize: '24px', fontWeight: '800', margin: 0 }}>{id}</h3>
           <p style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', opacity: 0.8 }}>Table</p>
        </div>
        {!styles.isEmpty && styles.badge && (
          <div style={{ 
            backgroundColor: 'rgba(0,0,0,0.15)', 
            padding: '4px 8px', 
            borderRadius: '12px', 
            fontSize: '11px', 
            fontWeight: 'bold' 
          }}>
            {styles.badge}
          </div>
        )}
      </div>

      <div style={{ marginTop: 'auto' }}>
        {status === 'occupied' || status === 'bill-printed' ? (
          <>
            <p style={{ fontSize: '22px', fontWeight: '700', margin: '4px 0' }}>${amount}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', opacity: 0.8, fontSize: '12px' }}>
               <User size={14} /> {guests} Guests
            </div>
            {status === 'bill-printed' && (
              <p style={{ fontSize: '11px', fontStyle: 'italic', marginTop: '4px' }}>Awaiting Payment</p>
            )}
          </>
        ) : status === 'reserved' ? (
          <>
             <p style={{ fontSize: '14px', fontWeight: 'bold', margin: '4px 0' }}>RESERVED</p>
             <p style={{ fontSize: '16px', fontWeight: '700' }}>{reservedName}</p>
             <p style={{ fontSize: '12px', opacity: 0.8 }}>{guests} pax</p>
          </>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '10px' }}>
             <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--border-subtle)' }}>
                <span style={{ fontSize: '24px' }}>+</span>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
