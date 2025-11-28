import React, { useState } from 'react';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';

export default function RecipeForm({ initial = {}, onSuccess }) {
  const [title, setTitle] = useState(initial.title || '');
  const [description, setDescription] = useState(initial.description || '');
  const [ingredients, setIngredients] = useState(initial.ingredients ? initial.ingredients.join('\n') : '');
  const [steps, setSteps] = useState(initial.steps ? initial.steps.join('\n') : '');
  const [category, setCategory] = useState(initial.category || '');
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append('title', title);
    form.append('description', description);
    form.append('ingredients', JSON.stringify(ingredients.split('\n').map(s => s.trim()).filter(Boolean)));
    form.append('steps', JSON.stringify(steps.split('\n').map(s => s.trim()).filter(Boolean)));
    form.append('category', category);
    images.forEach(img => form.append('images', img));

    try {
      const res = await api.post('/recipes', form, { headers: { 'Content-Type': 'multipart/form-data' } });
      if (onSuccess) onSuccess(res.data);
      navigate('/');
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || 'Error creating recipe');
    }
  };

  return (
    <form onSubmit={submit}>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" required />
      <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Short description" rows={3} />
      <label>Ingredients (one per line)</label>
      <textarea value={ingredients} onChange={e=>setIngredients(e.target.value)} rows={4} />
      <label>Steps (one per line)</label>
      <textarea value={steps} onChange={e=>setSteps(e.target.value)} rows={4} />
      <input value={category} onChange={e=>setCategory(e.target.value)} placeholder="Category (e.g. dessert)" />
      <input type="file" multiple accept="image/*" onChange={e=>setImages(Array.from(e.target.files))} />
      <button type="submit">Save</button>
    </form>
  );
}
