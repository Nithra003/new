import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Users, Stethoscope, Calendar } from 'lucide-react';

const links = [
  { to: '/admin', icon: <LayoutDashboard size={16} />, label: 'Dashboard', end: true },
  { to: '/admin/doctors', icon: <Stethoscope size={16} />, label: 'Doctors' },
  { to: '/admin/appointments', icon: <Calendar size={16} />, label: 'Appointments' },
  { to: '/admin/users', icon: <Users size={16} />, label: 'Users' },
];

export default function AdminLayout() {
  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 60px)' }}>
      <aside style={{ width: 220, background: '#1e293b', color: '#cbd5e1', padding: '1.5rem 0', flexShrink: 0 }}>
        <p style={{ padding: '0 1.2rem', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '0.75rem', color: '#64748b' }}>Admin Panel</p>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} end={l.end}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '0.65rem 1.2rem', fontSize: '0.9rem',
              color: isActive ? '#fff' : '#94a3b8',
              background: isActive ? 'rgba(255,255,255,.08)' : 'transparent',
              borderLeft: isActive ? '3px solid #2563eb' : '3px solid transparent',
            })}>
            {l.icon} {l.label}
          </NavLink>
        ))}
      </aside>
      <main style={{ flex: 1, padding: '2rem', overflowX: 'auto' }}>
        <Outlet />
      </main>
    </div>
  );
}
