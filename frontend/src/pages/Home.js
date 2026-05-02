import { Link } from 'react-router-dom';
import { Leaf, Shield, BookOpen, Zap, Users, CheckCircle } from 'lucide-react';
import './Home.css';

const features = [
  { icon: <Zap size={32} color="#4caf50" />, title: 'Instant Detection', desc: 'Upload a photo and get disease diagnosis in seconds using AI.' },
  { icon: <BookOpen size={32} color="#4caf50" />, title: 'Detailed Guidance', desc: 'Get causes, prevention, treatment, and fertilizer recommendations.' },
  { icon: <Shield size={32} color="#4caf50" />, title: 'Secure & Private', desc: 'Your data is protected with JWT auth and encrypted storage.' },
  { icon: <Users size={32} color="#4caf50" />, title: 'Farmer Friendly', desc: 'Simple language, easy steps — built for every farmer.' },
];

const crops = ['🌾 Crops', '🥦 Vegetables', '🍎 Fruits', '🌸 Flowers', '🌿 Plants'];

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <div className="hero-badge"><Leaf size={16} /> AI-Powered Plant Health</div>
            <h1>Detect Plant Diseases <span>Instantly</span></h1>
            <p>Upload a photo of your plant and get accurate disease diagnosis, treatment plans, and expert farming advice — all in one place.</p>
            <div className="hero-actions">
              <Link to="/detect" className="btn btn-primary">🔍 Detect Disease Now</Link>
              <Link to="/knowledge" className="btn btn-secondary">📚 Browse Knowledge</Link>
            </div>
            <div className="hero-crops">
              {crops.map(c => <span key={c} className="tag">{c}</span>)}
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-icon">🌱</div>
              <div className="hero-stats">
                <div><strong>500+</strong><span>Diseases Covered</span></div>
                <div><strong>99%</strong><span>Accuracy</span></div>
                <div><strong>Free</strong><span>To Use</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title" style={{textAlign:'center'}}>Why Plantix AI?</h2>
          <p className="section-subtitle" style={{textAlign:'center'}}>Everything a farmer needs in one smart platform</p>
          <div className="grid-2">
            {features.map(f => (
              <div key={f.title} className="card feature-card">
                {f.icon}
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="how-section">
        <div className="container">
          <h2 className="section-title" style={{textAlign:'center'}}>How It Works</h2>
          <div className="steps">
            {['📸 Upload Photo', '🤖 AI Analyzes', '📋 Get Results', '💊 Take Action'].map((s, i) => (
              <div key={s} className="step">
                <div className="step-num">{i + 1}</div>
                <p>{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta-content">
          <CheckCircle size={48} color="white" />
          <h2>Ready to protect your crops?</h2>
          <p>Join thousands of farmers using Plantix AI for healthier harvests.</p>
          <Link to="/signup" className="btn" style={{background:'white', color:'var(--green-dark)'}}>Get Started Free</Link>
        </div>
      </section>
    </div>
  );
}
