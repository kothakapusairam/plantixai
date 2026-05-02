import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf, LogOut, User, Shield } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <Leaf size={28} color="#4caf50" />
          <span>Plantix AI</span>
        </Link>
        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/detect">Detect Disease</Link>
          <Link to="/knowledge">Knowledge</Link>
          {user && <Link to="/history">My History</Link>}
          {user?.role === 'admin' && <Link to="/admin" className="admin-link"><Shield size={14} /> Admin</Link>}
        </div>
        <div className="navbar-auth">
          {user ? (
            <>
              <span className="user-name"><User size={16} /> {user.name}</span>
              <button className="btn btn-secondary" onClick={handleLogout}><LogOut size={16} /> Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
