import React from 'react';
import RecipeForm from '../components/RecipeForm';

export default function AddRecipe() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        background: 'linear-gradient(to right, #ff9a9e, #fad0c4)',
        padding: '40px 20px',
      }}
    >
      <div
        style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          padding: '40px 30px',
          width: '100%',
          maxWidth: '600px',
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '24px', color: '#333' }}>
          Add a New Recipe
        </h2>
        <p style={{ textAlign: 'center', marginBottom: '32px', color: '#666' }}>
          Fill in the details below to add your recipe
        </p>
        <RecipeForm />
      </div>
    </div>
  );
}
