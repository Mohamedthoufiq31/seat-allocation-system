import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { User, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

const Login = () => {
    const location = useLocation();
    const [role, setRole] = useState(location.state?.role || 'student'); // student | admin
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            if (role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/seat-slip'); // Redirect to seat slip for student flow
            }
        }, 1500);
    };

    return (
        <div className="page-transition">
            <Navbar />
            <div className="container flex-center" style={{ minHeight: 'calc(100vh - 80px)', padding: '2rem 1rem' }}>

                <div className="card" style={{ maxWidth: '450px', width: '100%', padding: '2.5rem' }}>
                    <div className="text-center" style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Welcome Back</h2>
                        <p className="text-muted">Please sign in to continue</p>
                    </div>

                    <div style={{ background: '#F3F4F6', padding: '0.25rem', borderRadius: 'var(--radius-md)', display: 'flex', marginBottom: '2rem' }}>
                        <button
                            className={`w-full ${role === 'student' ? 'btn-primary' : ''}`}
                            style={{ borderRadius: 'var(--radius-sm)', padding: '0.5rem', fontWeight: '500', color: role === 'student' ? 'white' : 'var(--text-muted)' }}
                            onClick={() => setRole('student')}
                        >
                            Student
                        </button>
                        <button
                            className={`w-full ${role === 'admin' ? 'btn-primary' : ''}`}
                            style={{ borderRadius: 'var(--radius-sm)', padding: '0.5rem', fontWeight: '500', color: role === 'admin' ? 'white' : 'var(--text-muted)' }}
                            onClick={() => setRole('admin')}
                        >
                            Admin
                        </button>
                    </div>

                    <form onSubmit={handleLogin}>
                        <div className="input-group">
                            <label className="label">{role === 'student' ? 'Register Number' : 'Admin ID'}</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder={role === 'student' ? 'e.g., 91234567' : 'e.g., ADM001'}
                                    required
                                    style={{ paddingLeft: '2.5rem' }}
                                />
                                <div style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                                    {role === 'student' ? <User size={18} /> : <ShieldCheck size={18} />}
                                </div>
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="label">Password</label>
                            <input type="password" className="input" placeholder="••••••••" required />
                        </div>

                        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} style={{ marginRight: '0.5rem', animation: 'spin 1s linear infinite' }} />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign In <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                                </>
                            )}
                        </button>

                        {role === 'student' && (
                            <p className="text-center text-muted" style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
                                New student? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: '500' }}>Register for Exam</Link>
                            </p>
                        )}
                    </form>

                    <style>{`
            @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          `}</style>
                </div>

            </div>
        </div>
    );
};

export default Login;
