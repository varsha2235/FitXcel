import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{background: 'var(--color-surface-soft)', borderTopLeftRadius: '32px', borderTopRightRadius: '32px', marginTop: '4rem', padding: '2.5rem 0 1.5rem 0', boxShadow: '0 -4px 24px rgba(197,169,138,0.08)'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto', padding: '0 2rem'}}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.2rem'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: '0.7em'}}>
            <Heart className="h-5 w-5" style={{color: 'var(--color-primary)'}} />
            <span style={{fontSize: '1.2em', fontWeight: 700, color: 'var(--color-primary)'}}>FitXcel</span>
          </div>
          <div style={{display: 'flex', gap: '2.5em', fontSize: '1em'}}>
            <Link to="/privacy-policy" style={{color: 'var(--color-text-muted)', textDecoration: 'none', fontWeight: 500}}>Privacy Policy</Link>
            <Link to="/terms-of-service" style={{color: 'var(--color-text-muted)', textDecoration: 'none', fontWeight: 500}}>Terms of Service</Link>
          </div>
        </div>
        <div style={{marginTop: '2rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '1em'}}>
          <p>&copy; 2024 FitXcel. All rights reserved. Made with 💪 for fitness enthusiasts.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
