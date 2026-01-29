import React, { useState } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { Search, Filter, Download } from 'lucide-react';

const StudentList = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const students = [
        { id: 'REG001', name: 'Alice Johnson', dept: 'CSE', year: 'III', email: 'alice@example.com' },
        { id: 'REG002', name: 'Bob Smith', dept: 'IT', year: 'II', email: 'bob@example.com' },
        { id: 'REG003', name: 'Charlie Brown', dept: 'ECE', year: 'IV', email: 'charlie@example.com' },
        { id: 'REG004', name: 'Diana Prince', dept: 'CSE', year: 'I', email: 'diana@example.com' },
        { id: 'REG005', name: 'Evan Wright', dept: 'MECH', year: 'III', email: 'evan@example.com' },
    ];

    return (
        <div style={{ display: 'flex', backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
            <AdminSidebar />
            <main style={{ marginLeft: '260px', width: 'calc(100% - 260px)', padding: '2rem' }}>

                <header style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Student Management</h1>
                    <p className="text-muted">View and manage registered students.</p>
                </header>

                <div className="card">
                    {/* Toolbar */}
                    <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', gap: '1rem', flex: 1 }}>
                            <div style={{ position: 'relative', maxWidth: '300px', width: '100%' }}>
                                <Search size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Search students..."
                                    style={{ paddingLeft: '2.5rem' }}
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <button className="btn btn-secondary">
                                <Filter size={18} style={{ marginRight: '0.5rem' }} /> Filter
                            </button>
                        </div>
                        <button className="btn btn-outline">
                            <Download size={18} style={{ marginRight: '0.5rem' }} /> Export
                        </button>
                    </div>

                    {/* Table */}
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Reg No</th>
                                    <th>Name</th>
                                    <th>Department</th>
                                    <th>Year</th>
                                    <th>Email</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((student) => (
                                    <tr key={student.id}>
                                        <td><span style={{ fontFamily: 'monospace', fontWeight: 'bold' }}>{student.id}</span></td>
                                        <td>{student.name}</td>
                                        <td><span className="badge badge-gray">{student.dept}</span></td>
                                        <td>{student.year}</td>
                                        <td>{student.email}</td>
                                        <td>
                                            <button style={{ color: 'var(--primary)', fontWeight: '500', fontSize: '0.875rem' }}>View Details</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div style={{ padding: '1rem', borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <p className="text-muted" style={{ fontSize: '0.875rem' }}>Showing 1 to 5 of 50 entries</p>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>Previous</button>
                            <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>Next</button>
                        </div>
                    </div>

                </div>

            </main>
        </div>
    );
};

export default StudentList;
