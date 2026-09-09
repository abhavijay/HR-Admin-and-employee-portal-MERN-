import React, { useState } from 'react';
import Login from './pages/Login';
import HRDashboard from './pages/hr/HRDashboard';
import EmpDashboard from './pages/employee/EmpDashboard';

function App() {
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-800 font-['Plus_Jakarta_Sans',sans-serif]">
      {!user ? (
        <Login onLoginSuccess={handleLoginSuccess} />
      ) : user.role === 'hr' ? (
        <HRDashboard user={user} onLogout={handleLogout} />
      ) : (
        <EmpDashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
