import React from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { Layers, CheckCircle, AlertCircle } from 'lucide-react';

const SeatInfo = () => {
    const allocations = [
        { id: 1, hall: 'Block A - 101', totalSeats: 60, allocated: 60, status: 'Full' },
        { id: 2, hall: 'Block A - 102', totalSeats: 60, allocated: 45, status: 'Partial' },
        { id: 3, hall: 'Block B - 201', totalSeats: 40, allocated: 0, status: 'Empty' },
        { id: 4, hall: 'Block B - 202', totalSeats: 40, allocated: 40, status: 'Full' },
    ];

    return (
        <div style={{ display: 'flex', backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
            <AdminSidebar />
            <main style={{ marginLeft: '260px', width: 'calc(100% - 260px)', padding: '2rem' }}>

                <header style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Seat Allocation</h1>
                    <p className="text-muted">Monitor and manage exam hall arrangements.</p>
                </header>

                <div style={{ marginBottom: '2rem' }}>
                    <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'end', gap: '1rem' }}>
                        <div className="input-group" style={{ marginBottom: 0, flex: 1 }}>
                            <label className="label">Select Examination</label>
                            <select className="input">
                                <option>End Semester Scrutiny - May 2024</option>
                                <option>Mid Term I - March 2024</option>
                            </select>
                        </div>
                        <button className="btn btn-primary">
                            Load Allocation
                        </button>
                    </div>
                </div>

                <div className="grid-2" style={{ marginBottom: '2rem' }}>
                    {allocations.map((hall) => (
                        <div key={hall.id} className="card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem' }}>{hall.hall}</h3>
                                    <p className="text-muted" style={{ fontSize: '0.875rem' }}>Science Block • First Floor</p>
                                </div>
                                <div style={{
                                    padding: '0.5rem',
                                    borderRadius: '50%',
                                    background: hall.status === 'Full' ? '#DEF7EC' : hall.status === 'Partial' ? '#FEF3C7' : '#F3F4F6'
                                }}>
                                    {hall.status === 'Full' ? <CheckCircle size={20} color="#03543F" /> : <Layers size={20} color="#92400E" />}
                                </div>
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                                    <span>{hall.allocated} / {hall.totalSeats} seats booked</span>
                                    <span style={{ fontWeight: 'bold' }}>{Math.round((hall.allocated / hall.totalSeats) * 100)}%</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: '#F3F4F6', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${(hall.allocated / hall.totalSeats) * 100}%`,
                                        background: hall.status === 'Full' ? 'var(--primary)' : 'var(--accent-yellow)',
                                        borderRadius: '4px'
                                    }}></div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="btn btn-secondary" style={{ flex: 1, padding: '0.5rem' }}>View Layout</button>
                                <button className="btn btn-outline" style={{ flex: 1, padding: '0.5rem' }}>Download List</button>
                            </div>
                        </div>
                    ))}
                </div>

            </main>
        </div>
    );
};

export default SeatInfo;
