import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LogoutPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear student session from localStorage
    localStorage.removeItem('studentRegNo');
    // Redirect to home or login page
    navigate('/');
  }, [navigate]);

  return (
    <div style={{ minHeight: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFFFFF', color: '#74348F', fontWeight: 700 }}>
      Logging out...
    </div>
  );
}