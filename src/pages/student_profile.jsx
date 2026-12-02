import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function StudentProfilePage() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const regNo = localStorage.getItem('studentRegNo');
    if (!regNo) {
      navigate('/students/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/students/profile/${regNo}`);
        const data = await response.json();

        if (response.ok) {
          setStudent(data);
        } else {
          setError(data.error || 'Failed to fetch profile.');
          if (response.status === 401) {
             // Handle unauthorized access, e.g., redirect to login
            navigate('/students/login');
          }
        }
      } catch (err) {
        setError('Could not connect to the server.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  if (loading) {
    return <div className="container text-center py-5"><div className="spinner-border" style={{ color: '#74348F' }} role="status"><span className="visually-hidden">Loading...</span></div></div>;
  }

  if (error) {
    return <div className="container text-center py-5"><div className="alert alert-danger">{error}</div></div>;
  }

  if (!student) {
    return <div className="container text-center py-5"><h2>No student data found.</h2></div>;
  }

  const DetailItem = ({ label, value }) => (
    <div className="col-md-6 mb-3">
      <p className="mb-0" style={{ color: '#9E95AD' }}>{label}</p>
      <p className="fw-bold fs-5" style={{ color: '#64267E' }}>{value || 'N/A'}</p>
    </div>
  );

  return (
    <main style={{ background: '#FFFFFF', padding: '50px 0' }}>
      <div className="container">
        <div className="card shadow-lg rounded-4 overflow-hidden" style={{ border: '1px solid #C7B6DC' }}>
          <div className="card-header text-white p-4" style={{ background: 'linear-gradient(135deg, #64267E, #74348F, #7C3899)'}}>
            <div className="d-flex justify-content-between align-items-center">
                <h2 className="mb-0">Student Dashboard</h2>
                <a href="/student/logout" className="btn fw-bold rounded-pill px-4" style={{ background: '#FFFFFF', color: '#74348F' }}>
                    <i className="fas fa-sign-out-alt me-2"></i>Logout
                </a>
            </div>
          </div>
          <div className="card-body p-4 p-sm-5">
            <div className="row align-items-center">
                <div className="col-md-3 text-center mb-4 mb-md-0">
                    <i className="fas fa-user-circle fa-7x" style={{ color: '#74348F' }}></i>
                </div>
                <div className="col-md-9">
                    <h3 className="fw-bold" style={{color: '#64267E'}}>{student.student_name}</h3>
                    <p style={{ color: '#9E95AD' }}>Registration No: <strong style={{color: '#E11D48'}}>{student.reg_no}</strong></p>
                </div>
            </div>
            <hr className="my-4" style={{ borderColor: '#DED7EC' }} />
            <h4 className="mb-4 fw-semibold" style={{color: '#74348F'}}>Personal Information</h4>
            <div className="row">
              <DetailItem label="Father's Name" value={student.father_name} />
              <DetailItem label="Date of Birth" value={new Date(student.dob).toLocaleDateString()} />
              <DetailItem label="Mobile Number" value={student.mobile} />
            </div>
            <hr className="my-4" style={{ borderColor: '#DED7EC' }} />
            <h4 className="mb-4 fw-semibold" style={{color: '#74348F'}}>Course Details</h4>
            <div className="row">
              <DetailItem label="Enrolled Course" value={student.course} />
              <DetailItem label="Admission Status" value={student.status} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}