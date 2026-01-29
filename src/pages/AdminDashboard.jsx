import React from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { Users, GraduationCap, MapPin, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon, color }) => (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem' }}>
        <div style={{
            padding: '1rem',
            borderRadius: '50%',
            backgroundColor: `${color}20`,
            color: color
        }}>
            {icon}
        </div>
        <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>{title}</p>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{value}</h3>
        </div>
    </div>
);

const AdminDashboard = () => {
    return (
        <div style={{ display: 'flex', backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
            <AdminSidebar />
            <main style={{ marginLeft: '260px', width: 'calc(100% - 260px)', padding: '2rem' }}>

                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '1.75rem' }}>Dashboard Overview</h1>
                        <p className="text-muted">Welcome to the exam administration portal.</p>
                    </div>
                    <div className="btn btn-secondary">
                        Last updated: Today, 10:30 AM
                    </div>
                </header>

                <div className="grid-3" style={{ marginBottom: '2rem' }}>
                    <StatCard
                        title="Total Students"
                        value="1,248"
                        icon={<Users size={24} />}
                        color="#084298"
                    />
                    <StatCard
                        title="Scheduled Exams"
                        value="12"
                        icon={<GraduationCap size={24} />}
                        color="#F59E0B"
                    />
                    <StatCard
                        title="Examination Halls"
                        value="34"
                        icon={<MapPin size={24} />}
                        color="#DC2626"
                    />
                </div>

                <div className="card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3>Recent Activities</h3>
                        <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>View All</button>
                    </div>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Activity</th>
                                <th>User</th>
                                <th>Time</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Seat Allocation Generated (CSE-III)</td>
                                <td>System Admin</td>
                                <td>2 mins ago</td>
                                <td><span className="badge badge-green">Completed</span></td>
                            </tr>
                            <tr>
                                <td>New Student Registration</td>
                                <td>Student #9821</td>
                                <td>15 mins ago</td>
                                <td><span className="badge badge-gray">Pending</span></td>
                            </tr>
                            <tr>
                                <td>Hall A-102 Maintenance</td>
                                <td>Facility Mgr</td>
                                <td>1 hour ago</td>
                                <td><span className="badge badge-red">In Progress</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

            </main>
        </div>
    );
};

export default AdminDashboard;
