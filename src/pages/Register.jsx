import React from 'react';
import Navbar from '../components/Navbar';
import { Save } from 'lucide-react';

const Register = () => {
    return (
        <div className="page-transition">
            <Navbar />
            <div className="container" style={{ padding: '3rem 1rem' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>

                    <div style={{ marginBottom: '2rem' }}>
                        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Student Registration</h1>
                        <p className="text-muted">Enter your details to register for the upcoming examinations.</p>
                    </div>

                    <div className="card">
                        <form>
                            <div className="grid-2">
                                <div className="input-group">
                                    <label className="label">Full Name</label>
                                    <input type="text" className="input" placeholder="John Doe" />
                                </div>
                                <div className="input-group">
                                    <label className="label">Register Number</label>
                                    <input type="text" className="input" placeholder="9100..." />
                                </div>
                            </div>

                            <div className="grid-2">
                                <div className="input-group">
                                    <label className="label">Department</label>
                                    <select className="input">
                                        <option>Select Department</option>
                                        <option>Computer Science</option>
                                        <option>Information Technology</option>
                                        <option>Electronics</option>
                                        <option>Mechanical</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label className="label">Year / Course</label>
                                    <select className="input">
                                        <option>Select Year</option>
                                        <option>I Year</option>
                                        <option>II Year</option>
                                        <option>III Year</option>
                                        <option>IV Year</option>
                                    </select>
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="label">Email Address</label>
                                <input type="email" className="input" placeholder="john@example.com" />
                            </div>

                            <div className="input-group">
                                <label className="label">Mobile Number</label>
                                <input type="tel" className="input" placeholder="+91 98765 43210" />
                            </div>

                            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                                <button type="button" className="btn btn-secondary">Cancel</button>
                                <button type="submit" className="btn btn-primary">
                                    <Save size={20} style={{ marginRight: '0.5rem' }} />
                                    Submit Registration
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Register;
