import { useState, useEffect } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Calendar, Download, X, RefreshCw } from 'lucide-react';

const statusBadge = (s) => <span className={`badge badge-${s.toLowerCase()}`}>{s}</span>;

function RescheduleModal({ appointment, onClose, onDone }) {
  const [form, setForm] = useState({ date: appointment.date, time: appointment.time });
  const [loading, setLoading] = useState(false);
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    api.get(`/doctors/${appointment.doctorId._id || appointment.doctorId}`).then(r => setSlots(r.data.availableTimeSlots));
  }, [appointment]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put(`/appointments/${appointment._id}/reschedule`, form);
      toast.success('Rescheduled!');
      onDone();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
      <div className="card" style={{ width: '100%', maxWidth: 380 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontWeight: 600 }}>Reschedule</h3>
          <button className="btn btn-outline btn-sm" onClick={onClose}><X size={14} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>New Date</label>
            <input type="date" required value={form.date} min={new Date().toISOString().split('T')[0]} onChange={e => setForm({ ...form, date: e.target.value })} />
          </div>
          <div className="form-group">
            <label>New Time</label>
            <select required value={form.time} onChange={e => setForm({ ...form, time: e.target.value })}>
              <option value="">Select time</option>
              {slots.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <button className="btn btn-primary btn-full" disabled={loading}>{loading ? 'Saving…' : 'Confirm'}</button>
        </form>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [reschedule, setReschedule] = useState(null);
  const [tab, setTab] = useState('appointments');

  const fetchAppointments = () => {
    setLoading(true);
    api.get('/appointments/my', { params: { status: statusFilter, page } })
      .then(r => { setAppointments(r.data.appointments); setPages(r.data.pages); })
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchAppointments(); }, [statusFilter, page]);

  const cancel = async (id) => {
    if (!confirm('Cancel this appointment?')) return;
    try {
      await api.put(`/appointments/${id}/cancel`);
      toast.success('Cancelled');
      fetchAppointments();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const downloadReceipt = (id) => {
    window.open(`/api/appointments/${id}/receipt`, '_blank');
  };

  return (
    <div className="page">
      <h1 style={{ fontWeight: 700, fontSize: '1.5rem', marginBottom: '0.5rem' }}>Welcome, {user.name}</h1>

      <div style={{ display: 'flex', gap: 8, marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: 8 }}>
        {['appointments', 'profile'].map(t => (
          <button key={t} className={`btn btn-sm ${tab === t ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === 'appointments' && (
        <>
          <div style={{ display: 'flex', gap: 8, marginBottom: '1rem', flexWrap: 'wrap' }}>
            {['', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map(s => (
              <button key={s} className={`btn btn-sm ${statusFilter === s ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => { setStatusFilter(s); setPage(1); }}>
                {s || 'All'}
              </button>
            ))}
          </div>

          {loading ? <div className="spinner" /> : appointments.length === 0 ? (
            <div className="empty">No appointments found.</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Fee</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map(a => (
                    <tr key={a._id}>
                      <td>
                        <div style={{ fontWeight: 500 }}>{a.doctorName}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{a.doctorId?.specialization}</div>
                      </td>
                      <td>{a.date}</td>
                      <td>{a.time}</td>
                      <td>{statusBadge(a.status)}</td>
                      <td>${a.fee}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {!['Completed', 'Cancelled'].includes(a.status) && (
                            <>
                              <button className="btn btn-outline btn-sm" onClick={() => setReschedule(a)} title="Reschedule"><RefreshCw size={13} /></button>
                              <button className="btn btn-danger btn-sm" onClick={() => cancel(a._id)} title="Cancel"><X size={13} /></button>
                            </>
                          )}
                          <button className="btn btn-outline btn-sm" onClick={() => downloadReceipt(a._id)} title="Receipt"><Download size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {pages > 1 && (
                <div className="pagination">
                  {Array.from({ length: pages }, (_, i) => (
                    <button key={i} className={page === i + 1 ? 'active' : ''} onClick={() => setPage(i + 1)}>{i + 1}</button>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {tab === 'profile' && <ProfileTab />}

      {reschedule && <RescheduleModal appointment={reschedule} onClose={() => setReschedule(null)} onDone={() => { setReschedule(null); fetchAppointments(); }} />}
    </div>
  );
}

function ProfileTab() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '', address: user.address || '' });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [loading, setLoading] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);

  const updateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.put('/auth/profile', form);
      login({ ...user, ...data });
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    setPwLoading(true);
    try {
      await api.put('/auth/change-password', pwForm);
      toast.success('Password changed!');
      setPwForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    } finally {
      setPwLoading(false);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
      <div className="card">
        <h3 style={{ fontWeight: 600, marginBottom: '1rem' }}>Edit Profile</h3>
        <form onSubmit={updateProfile}>
          <div className="form-group"><label>Name</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
          <div className="form-group"><label>Phone</label><input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
          <div className="form-group"><label>Address</label><input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></div>
          <button className="btn btn-primary" disabled={loading}>{loading ? 'Saving…' : 'Save Changes'}</button>
        </form>
      </div>
      <div className="card">
        <h3 style={{ fontWeight: 600, marginBottom: '1rem' }}>Change Password</h3>
        <form onSubmit={changePassword}>
          <div className="form-group"><label>Current Password</label><input type="password" value={pwForm.currentPassword} onChange={e => setPwForm({ ...pwForm, currentPassword: e.target.value })} /></div>
          <div className="form-group"><label>New Password</label><input type="password" minLength={6} value={pwForm.newPassword} onChange={e => setPwForm({ ...pwForm, newPassword: e.target.value })} /></div>
          <button className="btn btn-primary" disabled={pwLoading}>{pwLoading ? 'Saving…' : 'Change Password'}</button>
        </form>
      </div>
    </div>
  );
}
