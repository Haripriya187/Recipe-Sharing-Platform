import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Navbar(){
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    localStorage.removeItem('token');
    nav('/');
  };

  return (
    <nav className="nav">
      <Link to="/" style={{ fontWeight: 'bold' }}>RecipeShare</Link>
      <div style={{ marginLeft:'auto' }}>
        <Link to="/">Home</Link>
        <Link to="/add" style={{ marginLeft: 12 }}>Add Recipe</Link>
        {user ? (
          <>
            <span style={{ marginLeft:12 }}>Hi, {user.name}</span>
            <button onClick={handleLogout} style={{ marginLeft:12 }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ marginLeft:12 }}>Login</Link>
            <Link to="/register" style={{ marginLeft:12 }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
