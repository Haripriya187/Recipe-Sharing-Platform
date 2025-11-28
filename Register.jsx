import React from 'react';
import RegisterForm from '../components/RegisterForm';

export default function Register() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(to right, #ff7e5f, #feb47b)',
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
        <h2 style={{ marginBottom: '24px', color: '#333' }}>Create Account</h2>
        <p style={{ marginBottom: '24px', color: '#666' }}>
          Fill in your details to get started
        </p>
        <RegisterForm />
        <p style={{ marginTop: '20px', color: '#888' }}>
          Already have an account? <a href="/login" style={{ color: '#feb47b' }}>Login</a>
        </p>
      </div>
    </div>
  );
}
