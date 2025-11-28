import React from 'react';
import { Link } from 'react-router-dom';

export default function RecipeCard({ recipe }) {
  return (
    <div className="card">
      <Link to={`/recipes/${recipe._id}`}>
        {recipe.images && recipe.images[0] ? (
          <img src={recipe.images[0].url} alt={recipe.title} className="thumbnail" />
        ) : (
          <div style={{ height:150, background:'#eee', borderRadius:6 }} />
        )}
      </Link>
      <h3>{recipe.title}</h3>
      <p style={{ color:'#555' }}>{recipe.description?.slice(0,120)}</p>
      <small>By: {recipe.author?.name || 'Unknown'}</small>
    </div>
  );
}
