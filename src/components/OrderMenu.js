'use client';

import React, { useState } from 'react';
import { X, Plus, Minus, ShoppingCart, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ['All', 'Signature', 'Mains', 'Seafood', 'Drinks', 'Desserts'];

const menuItems = [
  { id: 1, name: 'Grilled Salmon', price: 24.50, category: 'Seafood', image: '🐟' },
  { id: 2, name: 'Ribeye Steak', price: 32.00, category: 'Mains', image: '🥩' },
  { id: 3, name: 'Truffle Pasta', price: 18.50, category: 'Signature', image: '🍝' },
  { id: 4, name: 'Caesar Salad', price: 12.00, category: 'Mains', image: '🥗' },
  { id: 5, name: 'Classic Burger', price: 15.50, category: 'Mains', image: '🍔' },
  { id: 6, name: 'Red Wine', price: 9.00, category: 'Drinks', image: '🍷' },
  { id: 7, name: 'Coke', price: 3.50, category: 'Drinks', image: '🥤' },
  { id: 8, name: 'Lava Cake', price: 8.50, category: 'Desserts', image: '🍰' },
];

export default function OrderMenu({ tableId, onClose }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState([]);

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'var(--neutral-bg)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Header */}
      <header style={{ 
        padding: '20px 40px', 
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button onClick={onClose} style={{ color: 'var(--text-main)' }}>
            <X size={28} />
          </button>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Table {tableId}</h2>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Ordering menu</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
           <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input type="text" placeholder="Search dish..." style={{ padding: '10px 12px 10px 40px', borderRadius: '10px', border: '1px solid var(--border-subtle)', outline: 'none' }} />
           </div>
           <button style={{ backgroundColor: 'var(--primary-mint)', color: '#FFFFFF', padding: '10px 20px', borderRadius: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
             <ShoppingCart size={18} />
             {cart.length > 0 && <span>{cart.length} Items</span>}
           </button>
        </div>
      </header>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Main Content */}
        <div style={{ flex: 1, padding: '32px 40px', overflowY: 'auto' }}>
          {/* Categories */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', overflowX: 'auto', paddingBottom: '8px' }}>
             {categories.map(cat => (
               <button 
                 key={cat}
                 onClick={() => setActiveCategory(cat)}
                 style={{
                   padding: '10px 24px',
                   borderRadius: '25px',
                   backgroundColor: activeCategory === cat ? 'var(--primary-mint)' : '#FFFFFF',
                   color: activeCategory === cat ? '#FFFFFF' : 'var(--text-muted)',
                   fontWeight: '700',
                   fontSize: '14px',
                   whiteSpace: 'nowrap',
                   boxShadow: 'var(--card-shadow)'
                 }}
               >
                 {cat}
               </button>
             ))}
          </div>

          {/* Grid of items */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '24px' }}>
             {filteredItems.map(item => (
               <div 
                 key={item.id}
                 onClick={() => addToCart(item)}
                 style={{ 
                   backgroundColor: '#FFFFFF', 
                   padding: '20px', 
                   borderRadius: '20px', 
                   boxShadow: 'var(--card-shadow)',
                   textAlign: 'center',
                   cursor: 'pointer',
                   border: '2px solid transparent',
                   transition: 'all 0.2s ease'
                 }}
                 onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary-mint)'}
                 onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
               >
                 <div style={{ fontSize: '48px', marginBottom: '12px' }}>{item.image}</div>
                 <h4 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '4px' }}>{item.name}</h4>
                 <p style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary-mint)' }}>${item.price.toFixed(2)}</p>
               </div>
             ))}
          </div>
        </div>

        {/* Cart Sidebar */}
        <div style={{ 
          width: '380px', 
          backgroundColor: '#FFFFFF', 
          borderLeft: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ padding: '24px', borderBottom: '1px solid var(--border-subtle)' }}>
             <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Current Order</h3>
          </div>
          
          <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
             {cart.length === 0 ? (
               <div style={{ textAlign: 'center', marginTop: '40px', color: 'var(--text-muted)' }}>
                 <p>Your cart is empty</p>
                 <p style={{ fontSize: '12px' }}>Choose items from the left to start ordering</p>
               </div>
             ) : (
               cart.map(item => (
                 <div key={item.id} style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'center' }}>
                    <div style={{ fontSize: '24px', width: '40px', height: '40px', backgroundColor: 'var(--neutral-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
                      {item.image}
                    </div>
                    <div style={{ flex: 1 }}>
                       <p style={{ fontSize: '14px', fontWeight: '700' }}>{item.name}</p>
                       <p style={{ fontSize: '12px', color: 'var(--primary-mint)', fontWeight: 'bold' }}>${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                       <button onClick={(e) => { e.stopPropagation(); removeFromCart(item.id); }} style={{ color: 'var(--tertiary-coral)' }}>
                         <Minus size={16} />
                       </button>
                       <span style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                       <button onClick={(e) => { e.stopPropagation(); addToCart(item); }} style={{ color: 'var(--primary-mint)' }}>
                         <Plus size={16} />
                       </button>
                    </div>
                 </div>
               ))
             )}
          </div>

          <div style={{ padding: '24px', backgroundColor: 'var(--neutral-bg)', borderRadius: '24px 24px 0 0' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Subtotal</span>
                <span style={{ fontWeight: 'bold' }}>${total.toFixed(2)}</span>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Tax (10%)</span>
                <span style={{ fontWeight: 'bold' }}>${(total * 0.1).toFixed(2)}</span>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
                <span style={{ fontWeight: '800', fontSize: '18px' }}>Total Amount</span>
                <span style={{ fontWeight: '800', fontSize: '22px', color: 'var(--primary-mint)' }}>${(total * 1.1).toFixed(2)}</span>
             </div>
             <button 
               disabled={cart.length === 0}
               style={{ 
                 width: '100%', 
                 backgroundColor: '#006B5E', 
                 color: '#FFFFFF', 
                 padding: '16px', 
                 borderRadius: '12px', 
                 fontWeight: '900', 
                 fontSize: '16px',
                 opacity: cart.length === 0 ? 0.5 : 1
               }}
             >
                SEND TO KITCHEN
             </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
