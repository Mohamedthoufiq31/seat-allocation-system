import React, { useState } from 'react';
import { GraduationCap, HelpCircle, X, Mail, Phone, Home, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <>
      <nav style={{ backgroundColor: 'var(--primary)', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '1rem 0' }}>
        <div className="container flex-center" style={{ justifyContent: 'space-between' }}>
          <Link to="/" className="flex-center" style={{ gap: '0.75rem', textDecoration: 'none' }}>
            <div style={{ padding: '0.5rem', backgroundColor: 'white', borderRadius: '8px', color: 'var(--primary)' }}>
              <GraduationCap size={24} />
            </div>
            <div>
              <h2 style={{
                fontSize: '1.5rem',
                color: 'white',
                fontWeight: '800',
                letterSpacing: '-0.02em',
                textTransform: 'uppercase',
                fontStyle: 'italic',
                lineHeight: '1'
              }}>Hexaware</h2>
              <h2 style={{
                fontSize: '1.5rem',
                color: 'white',
                fontWeight: '800',
                letterSpacing: '-0.02em',
                textTransform: 'uppercase',
                fontStyle: 'italic',
                lineHeight: '1',
                marginTop: '-2px'
              }}>Institute</h2>
            </div>
          </Link>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Link
              to="/"
              style={{
                color: 'white',
                textDecoration: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                fontWeight: '500',
                transition: 'background 0.2s',
                display: 'flex',
                alignItems: 'center'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'white'; e.currentTarget.style.color = 'var(--primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'white'; }}
            >
              <Home size={18} style={{ marginRight: '0.5rem' }} />
              Home
            </Link>
            <Link
              to="/login"
              style={{
                color: 'white',
                textDecoration: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                fontWeight: '500',
                transition: 'background 0.2s',
                display: 'flex',
                alignItems: 'center'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'white'; e.currentTarget.style.color = 'var(--primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'white'; }}
            >
              <LogIn size={18} style={{ marginRight: '0.5rem' }} />
              Login
            </Link>
            <button
              onClick={() => setShowHelp(true)}
              style={{
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'transparent',
                color: 'white',
                cursor: 'pointer',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                transition: 'background 0.2s',
                fontWeight: '500',
                fontSize: '1rem'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'white'; e.currentTarget.style.color = 'var(--primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'white'; }}
            >
              <HelpCircle size={18} />
              Help
            </button>
          </div>
        </div>
      </nav>

      {/* Help Modal */}
      {showHelp && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          animation: 'fadeIn 0.3s ease'
        }}>
          <div className="card" style={{
            maxWidth: '500px',
            width: '90%',
            position: 'relative'
          }}>
            <button
              onClick={() => setShowHelp(false)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <X size={24} />
            </button>

            <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Need Help?</h2>

            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Contact Administrator</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ padding: '0.5rem', backgroundColor: '#EFF6FF', borderRadius: '8px', color: 'var(--primary)' }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Email</p>
                    <a href="mailto:admin@hexaware.edu" style={{ color: 'var(--primary)', fontWeight: '500' }}>
                      admin@hexaware.edu
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ padding: '0.5rem', backgroundColor: '#EFF6FF', borderRadius: '8px', color: 'var(--primary)' }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Phone</p>
                    <a href="tel:+911234567890" style={{ color: 'var(--primary)', fontWeight: '500' }}>
                      +91 123 456 7890
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div style={{
              padding: '1rem',
              backgroundColor: '#F9FAFB',
              borderRadius: '8px',
              borderLeft: '4px solid var(--primary)'
            }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <strong>Office Hours:</strong><br />
                Monday - Friday: 9:00 AM - 5:00 PM<br />
                Saturday: 9:00 AM - 1:00 PM
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
