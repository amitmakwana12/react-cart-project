import React from 'react';
import { Link } from 'react-router-dom';
import './User.css';

const User = ({ user, handleLogout }) => {
  return (
    <div className="user-container container">
      {user ? (
        <div className="user-profile">

        </div>
      ) : (
        <div className="login-prompt">
          <h2>You are not logged in.</h2>
          <p>Please log in to access your account and order history.</p>
          <Link to="/login" className="login-link-btn">Go to Login</Link>
        </div>
      )}
    </div>
  );
};

export default User;


