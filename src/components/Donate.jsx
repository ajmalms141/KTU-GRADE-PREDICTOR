import React, { useState } from 'react';
import { Coffee, Heart } from 'lucide-react';

export default function Donate({ show }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!show) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '2rem', marginBottom: '2rem', width: '100%' }}>
      {!isOpen ? (
        <button 
          className="donate-tab animate-fade-in stagger-3"
          onClick={() => setIsOpen(true)}
        >
          <Coffee size={20} />
          <span>Buy Creator a Coffee</span>
        </button>
      ) : (
        <div className="donate-card animate-fade-in">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--accent-pink)' }}>
            <Heart size={24} /> Support the Creator
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
            If you found this helpful, consider buying me a coffee to keep this project alive!
          </p>
          
          <div style={{ background: 'white', padding: '1rem', borderRadius: '16px', marginBottom: '1.5rem', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
            <p style={{ color: '#666', fontSize: '0.8rem', textAlign: 'center', marginBottom: '0.5rem', fontWeight: '500' }}>Click the QR to Pay</p>
            <a href="upi://pay?pa=ajmal.51@superyes&pn=AJMAL%20M%20S" style={{ display: 'block', textDecoration: 'none' }} title="Tap to Pay using UPI App">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=ajmal.51@superyes&pn=AJMAL%20M%20S`} 
                alt="UPI QR Code" 
                style={{ width: '200px', height: '200px', objectFit: 'contain', display: 'block', margin: '0 auto' }}
              />
            </a>
          </div>
          
          <p style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '0.25rem', color: 'white' }}>AJMAL M S</p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>UPI ID: ajmal.51@superyes</p>
          
          <button 
            className="primary-btn" 
            style={{ width: '100%', background: 'rgba(255,255,255,0.1)' }}
            onClick={() => setIsOpen(false)}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
