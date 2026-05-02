import { useState, useEffect } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { Trash2, CheckCircle, AlertTriangle } from 'lucide-react';
import './History.css';

export default function History() {
  const [detections, setDetections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/history').then(({ data }) => setDetections(data.detections)).catch(() => toast.error('Failed to load history')).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/history/${id}`);
      setDetections(prev => prev.filter(d => d._id !== id));
      toast.success('Deleted');
    } catch { toast.error('Delete failed'); }
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;

  return (
    <div className="page">
      <div className="container">
        <h1 className="section-title">📋 Detection History</h1>
        <p className="section-subtitle">Your past plant disease analyses</p>

        {detections.length === 0 ? (
          <div className="card" style={{textAlign:'center', padding:'60px'}}>
            <div style={{fontSize:60}}>🌱</div>
            <h3 style={{marginTop:16, color:'var(--green-dark)'}}>No detections yet</h3>
            <p style={{color:'var(--gray)'}}>Upload a plant image to get started</p>
          </div>
        ) : (
          <div className="history-grid">
            {detections.map(d => (
              <div key={d._id} className="card history-card">
                <div className="history-img-wrap">
                  <img src={`${process.env.REACT_APP_API_URL?.replace('/api','') || 'http://localhost:5000'}${d.imagePath}`} alt="plant" />
                  <span className={`badge ${d.isHealthy ? 'badge-healthy' : 'badge-disease'}`}>
                    {d.isHealthy ? <CheckCircle size={12} /> : <AlertTriangle size={12} />} {d.isHealthy ? 'Healthy' : 'Diseased'}
                  </span>
                </div>
                <div className="history-info">
                  <h4>{d.diseaseName}</h4>
                  <p>{d.plantName}</p>
                  <span className="history-date">{new Date(d.createdAt).toLocaleDateString()}</span>
                </div>
                <button className="btn btn-danger history-del" onClick={() => handleDelete(d._id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
