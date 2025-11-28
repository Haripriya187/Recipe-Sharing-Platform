import React from 'react';
import LoginForm from '../components/LoginForm';

export default function Login() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(to right, #6a11cb, #2575fc)',
        padding: '20px',
      }}
    >
      <div
        style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
          padding: '40px',
          width: '100%',
          maxWidth: '400px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ marginBottom: '24px', color: '#333' }}>Welcome Back</h2>
        <p style={{ marginBottom: '24px', color: '#666' }}>
          Login to your account to continue
        </p>
        <LoginForm />
        <p style={{ marginTop: '20px', color: '#888' }}>
          Don't have an account? <a href="/register" style={{ color: '#2575fc' }}>Sign Up</a>
        </p>
      </div>
    </div>
  );
}

