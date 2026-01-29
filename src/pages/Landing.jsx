import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { User, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing = () => {
    const [hoveredCard, setHoveredCard] = useState(null);

    return (
        <div className="page-transition">
            <Navbar />

            <main className="container" style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center', paddingBottom: '4rem' }}>
                <div className="grid-2" style={{ alignItems: 'center', gap: '4rem' }}>

                    <div>
                        <h1 style={{
                            fontSize: '4rem',
                            marginBottom: '1.5rem',
                            color: 'var(--primary)',
                            lineHeight: '1.05',
                            fontWeight: '900',
                            letterSpacing: '-0.04em',
                            fontFamily: "'Montserrat', sans-serif"
                        }}>
                            Exam Seat <br /> <span style={{ color: 'var(--text-main)', fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>Allocation System</span>
                        </h1>
                        <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '500px' }}>
                            Streamlined examination management for Hexaware Institute.
                            Check seat allocations, hall numbers, and exam schedules instantly.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            {/* Student Login Card */}
                            <Link
                                to="/login"
                                state={{ role: 'student' }}
                                className="card"
                                style={{
                                    padding: '1.5rem',
                                    minWidth: '200px',
                                    cursor: 'pointer',
                                    border: hoveredCard === 'student' ? '2px solid var(--primary)' : '1px solid var(--border-light)',
                                    textDecoration: 'none',
                                    borderRadius: '2rem',
                                    transition: 'all 0.3s ease',
                                    boxShadow: hoveredCard === 'student' ? '0 12px 24px rgba(8, 66, 152, 0.3)' : '0 2px 8px rgba(0,0,0,0.08)',
                                    backgroundColor: hoveredCard === 'student' ? 'var(--primary)' : 'white',
                                    color: hoveredCard === 'student' ? 'white' : 'inherit'
                                }}
                                onMouseEnter={() => setHoveredCard('student')}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <div style={{
                                    padding: '0.75rem',
                                    background: hoveredCard === 'student' ? 'white' : '#EFF6FF',
                                    borderRadius: '1.5rem',
                                    width: 'fit-content',
                                    marginBottom: '1rem',
                                    color: hoveredCard === 'student' ? 'var(--primary)' : 'var(--primary)',
                                    transition: 'all 0.3s ease'
                                }}>
                                    <User size={24} />
                                </div>
                                <h3 style={{
                                    marginBottom: '0.5rem',
                                    color: hoveredCard === 'student' ? 'white' : 'var(--text-main)',
                                    transition: 'color 0.3s ease'
                                }}>Student Login</h3>
                                <p style={{
                                    fontSize: '0.875rem',
                                    color: hoveredCard === 'student' ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)',
                                    transition: 'color 0.3s ease'
                                }}>Check your seat & details</p>
                            </Link>

                            {/* Admin Login Card */}
                            <Link
                                to="/login"
                                state={{ role: 'admin' }}
                                className="card"
                                style={{
                                    padding: '1.5rem',
                                    minWidth: '200px',
                                    cursor: 'pointer',
                                    border: hoveredCard === 'admin' ? '2px solid var(--primary)' : '1px solid var(--border-light)',
                                    textDecoration: 'none',
                                    borderRadius: '2rem',
                                    transition: 'all 0.3s ease',
                                    boxShadow: hoveredCard === 'admin' ? '0 12px 24px rgba(8, 66, 152, 0.3)' : '0 2px 8px rgba(0,0,0,0.08)',
                                    backgroundColor: hoveredCard === 'admin' ? 'var(--primary)' : 'white',
                                    color: hoveredCard === 'admin' ? 'white' : 'inherit'
                                }}
                                onMouseEnter={() => setHoveredCard('admin')}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <div style={{
                                    padding: '0.75rem',
                                    background: hoveredCard === 'admin' ? 'white' : '#FEF2F2',
                                    borderRadius: '1.5rem',
                                    width: 'fit-content',
                                    marginBottom: '1rem',
                                    color: hoveredCard === 'admin' ? 'var(--primary)' : 'var(--accent-red)',
                                    transition: 'all 0.3s ease'
                                }}>
                                    <ShieldCheck size={24} />
                                </div>
                                <h3 style={{
                                    marginBottom: '0.5rem',
                                    color: hoveredCard === 'admin' ? 'white' : 'var(--text-main)',
                                    transition: 'color 0.3s ease'
                                }}>Admin Login</h3>
                                <p style={{
                                    fontSize: '0.875rem',
                                    color: hoveredCard === 'admin' ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)',
                                    transition: 'color 0.3s ease'
                                }}>Manage allocations</p>
                            </Link>
                        </div>
                    </div>

                    <div style={{ position: 'relative' }}>
                        {/* Abstract visual representation */}
                        <div style={{
                            background: 'linear-gradient(135deg, var(--bg-card) 0%, #EFF6FF 100%)',
                            borderRadius: '2rem',
                            padding: '2rem',
                            boxShadow: 'var(--shadow-lg)',
                            border: '1px solid white'
                        }}>
                            <div className="card" style={{ marginBottom: '1.5rem', transform: 'translateX(-20px)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <div style={{ width: '40%', height: '8px', background: '#EFF6FF', borderRadius: '4px' }}></div>
                                    <div style={{ width: '20%', height: '8px', background: '#F3F4F6', borderRadius: '4px' }}></div>
                                </div>
                                <div style={{ width: '100%', height: '4px', background: '#F3F4F6', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                                <div style={{ width: '80%', height: '4px', background: '#F3F4F6', borderRadius: '4px' }}></div>
                            </div>

                            <div className="card" style={{ transform: 'translateX(20px)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#EFF6FF' }}></div>
                                    <div>
                                        <div style={{ width: '100px', height: '8px', background: '#E5E7EB', borderRadius: '4px', marginBottom: '0.25rem' }}></div>
                                        <div style={{ width: '60px', height: '6px', background: '#F3F4F6', borderRadius: '4px' }}></div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <div style={{ flex: 1, height: '30px', background: '#F9FAFB', borderRadius: '4px' }}></div>
                                    <div style={{ flex: 1, height: '30px', background: '#F9FAFB', borderRadius: '4px' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default Landing;
