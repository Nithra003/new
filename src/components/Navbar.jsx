import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, LogOut, User, LayoutDashboard, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav style={{ background: '#fff', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '1.2rem', color: 'var(--primary)' }}>
          <Calendar size={22} /> BookEase
        </Link>

        <button className="btn btn-outline btn-sm" style={{ display: 'none' }} onClick={() => setOpen(!open)} id="menu-btn">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} className="nav-links">
          <Link to="/doctors" className="btn btn-outline btn-sm">Find Doctors</Link>
          {!user ? (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          ) : (
            <>
              {user.role === 'admin'
                ? <Link to="/admin" className="btn btn-outline btn-sm"><LayoutDashboard size={15} /> Admin</Link>
                : <Link to="/dashboard" className="btn btn-outline btn-sm"><User size={15} /> Dashboard</Link>
              }
              <button className="btn btn-outline btn-sm" onClick={handleLogout}><LogOut size={15} /> Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
