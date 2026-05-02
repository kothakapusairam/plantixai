import { useState, useEffect } from 'react';
import api from '../utils/api';
import './Knowledge.css';

const TIPS = [
  { emoji: '💧', title: 'Watering', tip: 'Water plants at the base, not on leaves. Morning watering is best to prevent fungal growth.' },
  { emoji: '☀️', title: 'Sunlight', tip: 'Most crops need 6-8 hours of direct sunlight. Shade-loving plants need filtered light.' },
  { emoji: '🌱', title: 'Soil Health', tip: 'Test soil pH regularly. Most plants thrive in pH 6.0–7.0. Add compost to improve fertility.' },
  { emoji: '🔄', title: 'Crop Rotation', tip: 'Rotate crops every season to prevent soil depletion and reduce disease buildup.' },
  { emoji: '🐛', title: 'Pest Control', tip: 'Use neem oil spray as a natural pesticide. Inspect plants weekly for early pest detection.' },
  { emoji: '✂️', title: 'Pruning', tip: 'Remove dead or diseased branches promptly. Prune in dry weather to prevent infection.' },
];

const CATEGORIES = ['all', 'crop', 'vegetable', 'fruit', 'flower', 'general'];

export default function Knowledge() {
  const [diseases, setDiseases] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (category !== 'all') params.category = category;
    api.get('/diseases', { params }).then(({ data }) => setDiseases(data.diseases)).finally(() => setLoading(false));
  }, [search, category]);

  return (
    <div className="page">
      <div className="container">
        <h1 className="section-title">📚 Farming Knowledge Base</h1>
        <p className="section-subtitle">Expert tips, disease information, and best practices for every farmer</p>

        {/* Farming Tips */}
        <h2 className="sub-heading">🌾 Essential Farming Tips</h2>
        <div className="tips-grid">
          {TIPS.map(t => (
            <div key={t.title} className="card tip-card">
              <span className="tip-emoji">{t.emoji}</span>
              <h4>{t.title}</h4>
              <p>{t.tip}</p>
            </div>
          ))}
        </div>

        {/* Disease Database */}
        <h2 className="sub-heading" style={{marginTop:48}}>🦠 Disease Database</h2>
        <div className="disease-filters">
          <input type="text" placeholder="🔍 Search diseases..." value={search}
            onChange={e => setSearch(e.target.value)} className="search-input" />
          <div className="category-tabs">
            {CATEGORIES.map(c => (
              <button key={c} className={`tab ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner" /></div>
        ) : diseases.length === 0 ? (
          <div className="card" style={{textAlign:'center', padding:'40px'}}>
            <p style={{color:'var(--gray)'}}>No diseases found. The admin can add disease data from the Admin Panel.</p>
          </div>
        ) : (
          <div className="disease-grid">
            {diseases.map(d => (
              <div key={d._id} className="card disease-card">
                <div className="disease-header">
                  <h4>{d.name}</h4>
                  <span className="badge badge-disease">{d.category}</span>
                </div>
                <p className="disease-plant">🌿 {d.plantType}</p>
                {d.symptoms?.length > 0 && (
                  <div className="disease-symptoms">
                    {d.symptoms.slice(0, 2).map((s, i) => <span key={i} className="tag">{s}</span>)}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
