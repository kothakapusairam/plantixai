import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { Upload, CheckCircle, AlertTriangle, ShoppingCart, Leaf } from 'lucide-react';
import './Detect.css';

export default function Detect() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const onDrop = useCallback((files) => {
    const file = files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] }, maxFiles: 1
  });

  const handleDetect = async () => {
    if (!image) return toast.error('Please upload an image first');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', image);
      const { data } = await api.post('/detect', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setResult(data.detection);
      setError(null);
      toast.success('Analysis complete!');
    } catch (err) {
      setResult(null);
      setError(err.response?.data?.message || 'Detection failed');
      toast.error(err.response?.data?.message || 'Detection failed');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setImage(null); setPreview(null); setResult(null); setError(null); };

  return (
    <div className="page">
      <div className="container">
        <h1 className="section-title">🔍 Plant Disease Detection</h1>
        <p className="section-subtitle">Upload a clear photo of your plant leaf, fruit, or stem for instant AI diagnosis</p>

        <div className="detect-layout">
          {/* Upload Panel */}
          <div className="card">
            <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''} ${preview ? 'has-image' : ''}`}>
              <input {...getInputProps()} />
              {preview ? (
                <img src={preview} alt="Plant" className="preview-img" />
              ) : (
                <div className="dropzone-placeholder">
                  <Upload size={48} color="#4caf50" />
                  <p>Drag & drop your plant photo here</p>
                  <span>or click to browse — JPG, PNG, WEBP (max 5MB)</span>
                </div>
              )}
            </div>
            <div className="detect-actions">
              <button className="btn btn-primary" onClick={handleDetect} disabled={!image || loading}>
                {loading ? <><div className="spinner-sm" /> Analyzing...</> : <><Leaf size={18} /> Detect Disease</>}
              </button>
              {preview && <button className="btn btn-secondary" onClick={reset}>Clear</button>}
            </div>
            <div className="tips">
              <strong>📸 Tips for best results:</strong>
              <ul>
                <li>Use clear, well-lit photos</li>
                <li>Focus on the affected area</li>
                <li>Avoid blurry or dark images</li>
              </ul>
            </div>
          </div>

          {/* Results Panel */}
          <div>
            {loading && (
              <div className="card result-loading">
                <div className="spinner" />
                <p>AI is analyzing your plant...</p>
              </div>
            )}
            {error && !loading && (
              <div className="card result-error">
                <div style={{fontSize:64}}>🚫</div>
                <h3>Not a Plant Image</h3>
                <p>{error}</p>
                <button className="btn btn-secondary" onClick={reset} style={{marginTop:16}}>Try Another Image</button>
              </div>
            )}
            {result && !loading && !error && <ResultCard result={result} />}
            {!result && !loading && !error && (
              <div className="card result-placeholder">
                <div style={{fontSize:80}}>🌿</div>
                <h3>Your diagnosis will appear here</h3>
                <p>Upload a plant image and click "Detect Disease" to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultCard({ result }) {
  return (
    <div className="card result-card">
      <div className={`result-header ${result.isHealthy ? 'healthy' : 'diseased'}`}>
        {result.isHealthy ? <CheckCircle size={32} /> : <AlertTriangle size={32} />}
        <div>
          <h2>{result.diseaseName}</h2>
          <p>{result.plantName} • Confidence: {result.confidence}%</p>
        </div>
      </div>

      {!result.isHealthy && (
        <>
          <Section title="🦠 Causes" items={result.causes} />
          <Section title="🛡️ Prevention" items={result.prevention} />
          <Section title="💊 Treatment" items={result.treatment} />

          {result.climateAdvice && (
            <div className="result-section">
              <h4>🌤️ Climate Advice</h4>
              <p>{result.climateAdvice}</p>
            </div>
          )}

          {result.fertilizers?.length > 0 && (
            <div className="result-section">
              <h4>🛒 Recommended Products</h4>
              <div className="fertilizer-list">
                {result.fertilizers.map((f, i) => (
                  <a key={i} href={f.buyLink} target="_blank" rel="noreferrer" className="fertilizer-item">
                    <ShoppingCart size={16} /> {f.name}
                  </a>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {result.isHealthy && (
        <div className="healthy-msg">
          <div className="healthy-icon">🌿</div>
          <h3>Your plant is healthy!</h3>
          <p>No disease detected. Confidence: <strong>{result.confidence}%</strong></p>
          <ul>
            <li>✅ Continue regular watering at the base of the plant</li>
            <li>✅ Ensure 6–8 hours of sunlight daily</li>
            <li>✅ Apply balanced NPK fertilizer monthly</li>
            <li>✅ Inspect weekly for early signs of pests or disease</li>
            <li>✅ Keep leaves dry and maintain good air circulation</li>
          </ul>
        </div>
      )}
    </div>
  );
}

function Section({ title, items }) {
  if (!items?.length) return null;
  return (
    <div className="result-section">
      <h4>{title}</h4>
      <ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
    </div>
  );
}
