import React, { useEffect, useState } from 'react';
import RecipeForm from '../components/RecipeForm';
import api from '../api/axiosConfig';
import { useParams } from 'react-router-dom';

export default function EditRecipe() {
  const { id } = useParams();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(`/recipes/${id}`);
        setInitial(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetch();
  }, [id]);

  if (!initial)
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: 'linear-gradient(to right, #fbc2eb, #a6c1ee)',
        }}
      >
        <p style={{ color: '#fff', fontSize: '18px' }}>Loading recipe...</p>
      </div>
    );

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        background: 'linear-gradient(to right, #fbc2eb, #a6c1ee)',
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
          Edit Recipe
        </h2>
        <p style={{ textAlign: 'center', marginBottom: '32px', color: '#666' }}>
          Update the details below and save changes
        </p>
        <RecipeForm initial={initial} />
      </div>
    </div>
  );
}
