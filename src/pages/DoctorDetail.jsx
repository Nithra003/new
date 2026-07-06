import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Star, Clock, DollarSign, Calendar } from 'lucide-react';

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

export default function DoctorDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ date: '', time: '', notes: '' });
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    api.get(`/doctors/${id}`).then(r => setDoctor(r.data)).finally(() => setLoading(false));
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setBooking(true);
    try {
      await api.post('/appointments', { doctorId: id, ...form });
      toast.success('Appointment booked!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <div className="spinner" />;
  if (!doctor) return <div className="empty">Doctor not found.</div>;

  return (
    <div className="page" style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2rem', alignItems: 'start' }}>
      {/* Doctor Info */}
      <div>
        <div className="card" style={{ display: 'flex', gap: 20, marginBottom: '1.5rem' }}>
          <img
            src={doctor.profilePhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=2563eb&color=fff&size=120`}
            alt={doctor.name}
            style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
          />
          <div>
            <h1 style={{ fontWeight: 700, fontSize: '1.4rem' }}>{doctor.name}</h1>
            <p style={{ color: 'var(--primary)', fontWeight: 500 }}>{doctor.specialization}</p>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{doctor.qualification}</p>
            <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: '0.85rem', color: 'var(--muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={14} /> {doctor.experience} yrs</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Star size={14} color="#f59e0b" fill="#f59e0b" /> {doctor.rating.toFixed(1)}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><DollarSign size={14} /> ${doctor.consultationFee}</span>
            </div>
          </div>
        </div>

        {doctor.about && (
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontWeight: 600, marginBottom: 8 }}>About</h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>{doctor.about}</p>
          </div>
        )}

        <div className="card">
          <h3 style={{ fontWeight: 600, marginBottom: 12 }}>Availability</h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            {DAYS.map(d => (
              <span key={d} style={{
                padding: '4px 12px', borderRadius: 999, fontSize: '0.82rem',
                background: doctor.availableDays.includes(d) ? '#dbeafe' : '#f1f5f9',
                color: doctor.availableDays.includes(d) ? 'var(--primary)' : 'var(--muted)',
                fontWeight: doctor.availableDays.includes(d) ? 600 : 400,
              }}>{d.slice(0, 3)}</span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {doctor.availableTimeSlots.map(t => (
              <span key={t} style={{ padding: '4px 12px', borderRadius: 999, background: '#f0fdf4', color: 'var(--secondary)', fontSize: '0.82rem', fontWeight: 500 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Booking Form */}
      <div className="card" style={{ position: 'sticky', top: 80 }}>
        <h3 style={{ fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Calendar size={18} /> Book Appointment
        </h3>
        <form onSubmit={handleBook}>
          <div className="form-group">
            <label>Date</label>
            <input type="date" required value={form.date} min={new Date().toISOString().split('T')[0]}
              onChange={e => setForm({ ...form, date: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Time Slot</label>
            <select required value={form.time} onChange={e => setForm({ ...form, time: e.target.value })}>
              <option value="">Select a time</option>
              {doctor.availableTimeSlots.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Notes (optional)</label>
            <textarea rows={3} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Describe your symptoms…" />
          </div>
          <div style={{ background: 'var(--bg)', borderRadius: 8, padding: '0.75rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--muted)' }}>Consultation Fee</span>
              <strong>${doctor.consultationFee}</strong>
            </div>
          </div>
          <button className="btn btn-primary btn-full" disabled={booking}>{booking ? 'Booking…' : 'Confirm Booking'}</button>
        </form>
      </div>
    </div>
  );
}
