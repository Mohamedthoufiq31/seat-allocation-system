import React from 'react';
import { LayoutDashboard, Users, Grid, LogOut, GraduationCap, FileText } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const AdminSidebar = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    const navItems = [
        { path: '/admin/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { path: '/admin/students', icon: <Users size={20} />, label: 'Student List' },
        { path: '/admin/seats', icon: <Grid size={20} />, label: 'Seat Allocation' },
    ];

    return (
        <div style={{
            width: '260px',
            backgroundColor: 'white',
            borderRight: '1px solid var(--border-light)',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            left: 0,
            top: 0
        }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-light)' }}>
                <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.75rem' }}>
                    <div style={{ padding: '0.4rem', backgroundColor: 'var(--primary)', borderRadius: '6px', color: 'white' }}>
                        <GraduationCap size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--primary)' }}>Hexaware Admin</h3>
                </div>
            </div>

            <div style={{ padding: '1.5rem', flex: 1 }}>
                <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '1rem', fontWeight: '600' }}>Menu</p>
                <ul style={{ listStyle: 'none' }}>
                    {navItems.map((item) => (
                        <li key={item.path} style={{ marginBottom: '0.5rem' }}>
                            <Link
                                to={item.path}
                                className={isActive(item.path)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.75rem 1rem',
                                    borderRadius: 'var(--radius-md)',
                                    color: isActive(item.path) ? 'white' : 'var(--text-muted)',
                                    backgroundColor: isActive(item.path) ? 'var(--primary)' : 'transparent',
                                    fontWeight: isActive(item.path) ? '500' : '400',
                                    transition: 'var(--transition)'
                                }}
                            >
                                {item.icon}
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-light)' }}>
                <Link to="/login" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    color: 'var(--accent-red)',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer'
                }}>
                    <LogOut size={20} />
                    Sign Out
                </Link>
            </div>
        </div>
    );
};

export default AdminSidebar;
