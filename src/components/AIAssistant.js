'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Send, X, Key } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAIInsight } from '@/lib/gemini';

export default function AIAssistant({ dashboardData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [insight, setInsight] = useState('Loading smart insights...');
  const [isConfiguring, setIsConfiguring] = useState(false);

  useEffect(() => {
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) setApiKey(savedKey);
  }, []);

  const fetchInsight = async () => {
    setInsight('AI is analyzing your restaurant data...');
    const result = await getAIInsight(apiKey, dashboardData);
    setInsight(result);
  };

  const saveKey = () => {
    localStorage.setItem('gemini_api_key', apiKey);
    setIsConfiguring(false);
    fetchInsight();
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => { setIsOpen(true); fetchInsight(); }}
        style={{
          position: 'fixed',
          bottom: '120px',
          right: '40px',
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          color: 'var(--primary-mint)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--card-shadow)',
          zIndex: 100,
          border: '2px solid var(--primary-mint)'
        }}
      >
        <Sparkles size={32} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, x: 100 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 100 }}
            style={{
              position: 'fixed',
              bottom: '200px',
              right: '40px',
              width: '350px',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
              zIndex: 1000,
              padding: '24px',
              border: '1px solid var(--border-subtle)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                 <Sparkles size={20} style={{ color: 'var(--primary-mint)' }} />
                 <h3 style={{ fontWeight: '800', margin: 0 }}>Smart Assistant</h3>
              </div>
              <button onClick={() => setIsOpen(false)}><X size={20} /></button>
            </div>

            {isConfiguring ? (
              <div>
                <p style={{ fontSize: '13px', marginBottom: '12px' }}>Enter your Gemini API Key below:</p>
                <input 
                  type="password" 
                  value={apiKey} 
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Paste your key here..."
                  style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid var(--border-subtle)', marginBottom: '12px', outline: 'none' }}
                />
                <button 
                  onClick={saveKey}
                  style={{ width: '100%', backgroundColor: 'var(--primary-mint)', color: '#FFFFFF', padding: '12px', borderRadius: '12px', fontWeight: 'bold' }}
                >
                  Save Configuration
                </button>
              </div>
            ) : (
              <div>
                <div style={{ 
                  backgroundColor: 'var(--neutral-bg)', 
                  padding: '16px', 
                  borderRadius: '16px', 
                  fontSize: '14px', 
                  lineHeight: '1.6',
                  color: 'var(--text-main)',
                  marginBottom: '20px',
                  minHeight: '100px'
                }}>
                  {insight}
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <button 
                     onClick={() => setIsConfiguring(true)}
                     style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}
                   >
                     <Key size={14} /> Configure API
                   </button>
                   <button 
                     onClick={fetchInsight}
                     style={{ backgroundColor: 'var(--primary-mint)', color: '#FFFFFF', padding: '8px 16px', borderRadius: '8px', fontWeight: 'bold', fontSize: '12px' }}
                   >
                     Refresh
                   </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
