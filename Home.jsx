import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import RecipeCard from '../components/RecipeCard';
import { Link } from 'react-router-dom';

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');

  const fetch = async () => {
    const params = {};
    if (q) params.q = q;
    if (category) params.category = category;
    const res = await api.get('/recipes', { params });
    setRecipes(res.data);
  };

  useEffect(() => { fetch(); }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Search and Add */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '24px', alignItems: 'center' }}>
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search recipes..."
          style={{
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #ccc',
            flex: '1 1 200px',
          }}
        />
        <input
          value={category}
          onChange={e => setCategory(e.target.value)}
          placeholder="Category"
          style={{
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #ccc',
            flex: '1 1 150px',
          }}
        />
        <button
          onClick={fetch}
          style={{
            padding: '10px 16px',
            borderRadius: '8px',
            backgroundColor: '#2575fc',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Search
        </button>
        <Link to="/add" style={{ marginLeft: 'auto' }}>
          <button
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              backgroundColor: '#28a745',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Add Recipe
          </button>
        </Link>
      </div>

      {/* Recipe Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '20px',
        }}
      >
        {recipes.length === 0 ? (
          <p style={{ gridColumn: '1/-1', textAlign: 'center', color: '#888' }}>No recipes found.</p>
        ) : (
          recipes.map(r => <RecipeCard key={r._id} recipe={r} />)
        )}
      </div>
    </div>
  );
}
