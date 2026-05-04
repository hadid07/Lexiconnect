import React, { useContext } from 'react';
import LoginContext from '../Context/LoginContext';
import UserContext from '../Context/UserContext';
import { useNavigate } from 'react-router-dom';

const LogoutModal = ({ show, onClose }) => {
  const { isLogin,setIsLogin } = useContext(LoginContext);
  const { usercontext,setUsercontext } = useContext(UserContext);
  const navigate = useNavigate();

  if (!show) return null; // Don't render modal if not shown

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLogin(false);
    setUsercontext({ name: '', email: '' });
    onClose(); // Close modal
    navigate('/'); // Redirect to landing page
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '15px',
          textAlign: 'center',
          minWidth: '300px'
        }}
      >
        <h4>Are you sure you want to logout?</h4>
        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-around' }}>
          <button
            onClick={onClose} // Close modal on Cancel
            style={{
              padding: '0.5rem 1.5rem',
              borderRadius: '50px',
              border: '1px solid #33A1C1',
              backgroundColor: 'white',
              color: '#33A1C1',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleLogout} // Perform logout
            style={{
              padding: '0.5rem 1.5rem',
              borderRadius: '50px',
              border: 'none',
              backgroundColor: '#33A1C1',
              color: 'white',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
