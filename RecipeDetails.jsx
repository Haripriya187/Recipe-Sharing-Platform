import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axiosConfig';

export default function RecipeDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await api.get(`/recipes/${id}`);
        setRecipe(res.data);
      } catch (e) {
        console.error(e.response?.data || e);
        alert(`Failed to fetch recipe: ${e.response?.data?.message || e.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this recipe?')) return;
    try {
      await api.delete(`/recipes/${id}`);
      alert('Recipe deleted successfully!');
      nav('/');
    } catch (e) {
      console.error(e.response?.data || e);
      alert(`Delete failed: ${e.response?.data?.message || e.message}`);
    }
  };

  if (loading)
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: '#f0f0f0',
          fontSize: '18px',
          color: '#555',
        }}
      >
        Loading recipe...
      </div>
    );

  if (!recipe)
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: '#f0f0f0',
          fontSize: '18px',
          color: '#555',
        }}
      >
        Recipe not found.
      </div>
    );

  return (
    <div
      style={{
        maxWidth: '800px',
        margin: '40px auto',
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
        padding: '30px',
      }}
    >
      <h1 style={{ marginBottom: '16px', color: '#333' }}>{recipe.title}</h1>

      {recipe.images?.length > 0 && (
        <div
          style={{
            display: 'flex',
            gap: '12px',
            overflowX: 'auto',
            marginBottom: '24px',
          }}
        >
          {recipe.images.map((img, idx) => (
            <img
              key={idx}
              src={img.url}
              alt=""
              style={{
                width: '200px',
                height: '150px',
                objectFit: 'cover',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
            />
          ))}
        </div>
      )}

      <p style={{ color: '#555', lineHeight: '1.6', marginBottom: '24px' }}>{recipe.description}</p>

      <h3 style={{ color: '#333', marginBottom: '12px' }}>Ingredients</h3>
      <ul style={{ marginBottom: '24px', paddingLeft: '20px', color: '#555' }}>
        {(recipe.ingredients || []).map((ing, i) => (
          <li key={i} style={{ marginBottom: '6px' }}>
            {ing}
          </li>
        ))}
      </ul>

      <h3 style={{ color: '#333', marginBottom: '12px' }}>Steps</h3>
      <ol style={{ marginBottom: '24px', paddingLeft: '20px', color: '#555' }}>
        {(recipe.steps || []).map((step, i) => (
          <li key={i} style={{ marginBottom: '8px' }}>
            {step}
          </li>
        ))}
      </ol>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
        <Link to={`/edit/${recipe._id}`}>
          <button
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              backgroundColor: '#2575fc',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              transition: '0.3s',
            }}
            onMouseOver={e => (e.target.style.opacity = 0.8)}
            onMouseOut={e => (e.target.style.opacity = 1)}
          >
            Edit
          </button>
        </Link>

        <button
          onClick={handleDelete}
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            backgroundColor: '#e74c3c',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            transition: '0.3s',
          }}
          onMouseOver={e => (e.target.style.opacity = 0.8)}
          onMouseOut={e => (e.target.style.opacity = 1)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
