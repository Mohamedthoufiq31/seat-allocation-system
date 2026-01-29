import React, { useRef } from 'react';
import Navbar from '../components/Navbar';
import { Download, Printer, CheckCircle } from 'lucide-react';

const SeatSlip = () => {
    const componentRef = useRef();

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="page-transition">
            <Navbar />
            <div className="container" style={{ padding: '3rem 1rem' }}>

                <div style={{ maxWidth: '700px', margin: '0 auto' }}>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }} className="no-print">
                        <div>
                            <h1 style={{ fontSize: '1.5rem' }}>Allocation Slip</h1>
                            <p className="text-muted">Generated on 24 May 2024</p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button onClick={handlePrint} className="btn btn-secondary">
                                <Printer size={18} style={{ marginRight: '0.5rem' }} /> Print
                            </button>
                            <button className="btn btn-primary">
                                <Download size={18} style={{ marginRight: '0.5rem' }} /> Download PDF
                            </button>
                        </div>
                    </div>

                    <div
                        ref={componentRef}
                        className="card"
                        style={{
                            padding: '0',
                            overflow: 'hidden',
                            border: '1px solid var(--border-light)',
                            backgroundColor: 'white'
                        }}
                    >
                        {/* Header */}
                        <div style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '2rem', textAlign: 'center' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Hexaware Institute</h2>
                            <p style={{ opacity: 0.9 }}>End Semester Examination - May 2024</p>
                        </div>

                        {/* Content */}
                        <div style={{ padding: '2.5rem' }}>

                            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                                <div style={{ width: '80px', height: '80px', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', backgroundColor: '#DEF7EC', color: '#03543F' }}>
                                    <CheckCircle size={40} />
                                </div>
                                <h3 style={{ fontSize: '1.25rem', color: '#03543F' }}>Seat Allocated Successfully</h3>
                                <p className="text-muted">Please present this slip at the examination hall.</p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                                <div>
                                    <label className="label" style={{ color: 'var(--text-muted)' }}>Student Name</label>
                                    <p style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>John Doe</p>
                                </div>
                                <div>
                                    <label className="label" style={{ color: 'var(--text-muted)' }}>Register Number</label>
                                    <p style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>910012345</p>
                                </div>
                                <div>
                                    <label className="label" style={{ color: 'var(--text-muted)' }}>Department</label>
                                    <p style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>Computer Science</p>
                                </div>
                                <div>
                                    <label className="label" style={{ color: 'var(--text-muted)' }}>Year</label>
                                    <p style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>III Year</p>
                                </div>
                            </div>

                            <div style={{ borderTop: '2px dashed var(--border-light)', margin: '1rem 0 2rem' }}></div>

                            <div style={{ backgroundColor: '#F9FAFB', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
                                <div className="grid-2">
                                    <div>
                                        <label className="label" style={{ color: 'var(--text-muted)' }}>Exam Hall</label>
                                        <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>Hall A-102</p>
                                        <p style={{ fontSize: '0.875rem' }}>Main Block, 1st Floor</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <label className="label" style={{ color: 'var(--text-muted)' }}>Seat Number</label>
                                        <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>45</p>
                                    </div>
                                </div>
                            </div>

                            <div style={{ marginTop: '2.5rem' }}>
                                <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Instructions:</p>
                                <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: '1.6' }}>
                                    <li>Reporting time is 30 minutes before the exam starts.</li>
                                    <li>Electronic gadgets are strictly prohibited inside the hall.</li>
                                    <li>Bring your ID card and this allocation slip.</li>
                                </ul>
                            </div>

                        </div>
                    </div>

                </div>
            </div>

            <style>{`
        @media print {
          .no-print { display: none !important; }
          .page-transition { padding: 0 !important; }
          .container { max-width: 100% !important; padding: 0 !important; }
          .card { box-shadow: none !important; border: 1px solid #ddd !important; }
        }
      `}</style>
        </div>
    );
};

export default SeatSlip;
