import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import StudentList from './pages/StudentList';
import SeatInfo from './pages/SeatInfo';
import SeatSlip from './pages/SeatSlip';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<StudentList />} />
        <Route path="/admin/seats" element={<SeatInfo />} />
        <Route path="/seat-slip" element={<SeatSlip />} />
      </Routes>
    </Router>
  );
}

export default App;
