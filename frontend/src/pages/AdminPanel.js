import { useState, useEffect } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { Users, Activity, BookOpen, Trash2, Plus, X } from 'lucide-react';
import './AdminPanel.css';

export default function AdminPanel() {
  const [tab, setTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [detections, setDetections] = useState([]);
  const [diseases, setDiseases] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', plantType: '', category: 'general', causes: '', symptoms: '', prevention: '', treatment: '', climateAdvice: '' });

  useEffect(() => {
    api.get('/admin/stats').then(({ data }) => setStats(data.stats));
  }, []);

  useEffect(() => {
    if (tab === 'users') api.get('/admin/users').then(({ data }) => setUsers(data.users));
    if (tab === 'detections') api.get('/admin/detections').then(({ data }) => setDetections(data.detections));
    if (tab === 'diseases') api.get('/admin/diseases').then(({ data }) => setDiseases(data.diseases));
  }, [tab]);

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    await api.delete(`/admin/users/${id}`);
    setUsers(prev => prev.filter(u => u._id !== id));
    toast.success('User deleted');
  };

  const deleteDisease = async (id) => {
    await api.delete(`/admin/diseases/${id}`);
    setDiseases(prev => prev.filter(d => d._id !== id));
    toast.success('Deleted');
  };

  const submitDisease = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        causes: form.causes.split('\n').filter(Boolean),
        symptoms: form.symptoms.split('\n').filter(Boolean),
        prevention: form.prevention.split('\n').filter(Boolean),
        treatment: form.treatment.split('\n').filter(Boolean),
      };
      const { data } = await api.post('/admin/diseases', payload);
      setDiseases(prev => [data.disease, ...prev]);
      setShowForm(false);
      setForm({ name: '', plantType: '', category: 'general', causes: '', symptoms: '', prevention: '', treatment: '', climateAdvice: '' });
      toast.success('Disease added');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="section-title">🛡️ Admin Panel</h1>

        {stats && (
          <div className="stats-row">
            <StatCard icon={<Users size={28} />} label="Total Users" value={stats.users} />
            <StatCard icon={<Activity size={28} />} label="Total Detections" value={stats.detections} />
            <StatCard icon={<BookOpen size={28} />} label="Disease Entries" value={stats.diseases} />
          </div>
        )}

        <div className="admin-tabs">
          {['users', 'detections', 'diseases'].map(t => (
            <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {tab === 'users' && (
          <div className="card">
            <table className="admin-table">
              <thead><tr><th>Name</th><th>Email</th><th>Joined</th><th>Action</th></tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td><button className="btn btn-danger" style={{padding:'6px 12px'}} onClick={() => deleteUser(u._id)}><Trash2 size={14} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'detections' && (
          <div className="card">
            <table className="admin-table">
              <thead><tr><th>User</th><th>Plant</th><th>Disease</th><th>Date</th></tr></thead>
              <tbody>
                {detections.map(d => (
                  <tr key={d._id}>
                    <td>{d.user?.name || 'N/A'}</td>
                    <td>{d.plantName}</td>
                    <td><span className={`badge ${d.isHealthy ? 'badge-healthy' : 'badge-disease'}`}>{d.diseaseName}</span></td>
                    <td>{new Date(d.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'diseases' && (
          <>
            <div style={{marginBottom:16}}>
              <button className="btn btn-primary" onClick={() => setShowForm(true)}><Plus size={18} /> Add Disease</button>
            </div>

            {showForm && (
              <div className="modal-overlay">
                <div className="modal card">
                  <div className="modal-header">
                    <h3>Add Disease Entry</h3>
                    <button onClick={() => setShowForm(false)}><X size={20} /></button>
                  </div>
                  <form onSubmit={submitDisease}>
                    <div className="grid-2">
                      <div className="form-group"><label>Disease Name</label><input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required /></div>
                      <div className="form-group"><label>Plant Type</label><input value={form.plantType} onChange={e => setForm({...form, plantType: e.target.value})} required /></div>
                    </div>
                    <div className="form-group">
                      <label>Category</label>
                      <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                        {['crop','vegetable','fruit','flower','general'].map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    {['causes','symptoms','prevention','treatment'].map(field => (
                      <div key={field} className="form-group">
                        <label>{field.charAt(0).toUpperCase() + field.slice(1)} (one per line)</label>
                        <textarea rows={3} value={form[field]} onChange={e => setForm({...form, [field]: e.target.value})} />
                      </div>
                    ))}
                    <div className="form-group"><label>Climate Advice</label><input value={form.climateAdvice} onChange={e => setForm({...form, climateAdvice: e.target.value})} /></div>
                    <button type="submit" className="btn btn-primary">Save Disease</button>
                  </form>
                </div>
              </div>
            )}

            <div className="disease-grid-admin">
              {diseases.map(d => (
                <div key={d._id} className="card disease-admin-card">
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <h4>{d.name}</h4>
                    <button className="btn btn-danger" style={{padding:'6px 10px'}} onClick={() => deleteDisease(d._id)}><Trash2 size={14} /></button>
                  </div>
                  <p style={{color:'var(--gray)', fontSize:14}}>🌿 {d.plantType} • <span className="badge badge-disease">{d.category}</span></p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="card stat-card">
      <div className="stat-icon">{icon}</div>
      <div>
        <div className="stat-value">{value ?? '...'}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}
