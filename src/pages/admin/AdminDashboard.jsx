import { useEffect, useState } from 'react';
import api from '../../api';
import { Users, Stethoscope, Calendar, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/appointments/stats').then(r => setStats(r.data));
  }, []);

  if (!stats) return <div className="spinner" />;

  const cards = [
    { label: 'Total Users', value: stats.totalUsers, icon: <Users size={22} />, color: '#2563eb' },
    { label: 'Active Doctors', value: stats.totalDoctors, icon: <Stethoscope size={22} />, color: '#10b981' },
    { label: 'Total Appointments', value: stats.totalAppointments, icon: <Calendar size={22} />, color: '#f59e0b' },
    { label: 'Total Revenue', value: `$${stats.totalRevenue}`, icon: <DollarSign size={22} />, color: '#8b5cf6' },
  ];

  return (
    <div>
      <h1 style={{ fontWeight: 700, fontSize: '1.5rem', marginBottom: '1.5rem' }}>Dashboard</h1>

      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        {cards.map(c => (
          <div key={c.label} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ background: c.color + '18', color: c.color, borderRadius: 10, padding: 12 }}>{c.icon}</div>
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{c.label}</p>
              <p style={{ fontWeight: 700, fontSize: '1.4rem' }}>{c.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <div className="card">
          <h3 style={{ fontWeight: 600, marginBottom: '1rem' }}>Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stats.monthlyRevenue}>
              <XAxis dataKey="_id" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ fontWeight: 600, marginBottom: '1rem' }}>Quick Stats</h3>
          {[
            { label: "Today's Appointments", value: stats.todayAppointments, color: '#2563eb' },
            { label: 'Pending', value: stats.pending, color: '#f59e0b' },
            { label: 'Completed', value: stats.completed, color: '#10b981' },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{s.label}</span>
              <strong style={{ color: s.color }}>{s.value}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
