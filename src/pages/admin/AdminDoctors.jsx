import { useState, useEffect } from 'react';
import api from '../../api';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X } from 'lucide-react';

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const SLOTS = ['09:00 AM','10:00 AM','11:00 AM','12:00 PM','01:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM'];

const empty = { name:'', email:'', qualification:'', specialization:'', experience:'', consultationFee:'', about:'', availableDays:[], availableTimeSlots:[] };

function DoctorModal({ doctor, onClose, onSave }) {
  const [form, setForm] = useState(doctor || empty);
  const [loading, setLoading] = useState(false);

  const toggleArr = (key, val) => setForm(f => ({
    ...f, [key]: f[key].includes(val) ? f[key].filter(x => x !== val) : [...f[key], val]
  }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (doctor?._id) await api.put(`/doctors/${doctor._id}`, form);
      else await api.post('/doctors', form);
      toast.success(doctor ? 'Doctor updated!' : 'Doctor added!');
      onSave();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    } finally {
      setLoading(false);
    }
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '1rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: 560, maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontWeight: 600 }}>{doctor ? 'Edit Doctor' : 'Add Doctor'}</h3>
          <button className="btn btn-outline btn-sm" onClick={onClose}><X size={14} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group"><label>Name</label><input required value={form.name} onChange={set('name')} /></div>
            <div className="form-group"><label>Email</label><input type="email" required value={form.email} onChange={set('email')} /></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label>Qualification</label><input required value={form.qualification} onChange={set('qualification')} /></div>
            <div className="form-group"><label>Specialization</label><input required value={form.specialization} onChange={set('specialization')} /></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label>Experience (yrs)</label><input type="number" required value={form.experience} onChange={set('experience')} /></div>
            <div className="form-group"><label>Consultation Fee ($)</label><input type="number" required value={form.consultationFee} onChange={set('consultationFee')} /></div>
          </div>
          <div className="form-group">
            <label>About</label>
            <textarea rows={2} value={form.about} onChange={set('about')} />
          </div>
          <div className="form-group">
            <label>Available Days</label>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {DAYS.map(d => (
                <button type="button" key={d} onClick={() => toggleArr('availableDays', d)}
                  className={`btn btn-sm ${form.availableDays.includes(d) ? 'btn-primary' : 'btn-outline'}`}>
                  {d.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label>Time Slots</label>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {SLOTS.map(t => (
                <button type="button" key={t} onClick={() => toggleArr('availableTimeSlots', t)}
                  className={`btn btn-sm ${form.availableTimeSlots.includes(t) ? 'btn-secondary' : 'btn-outline'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <button className="btn btn-primary btn-full" disabled={loading}>{loading ? 'Saving…' : 'Save Doctor'}</button>
        </form>
      </div>
    </div>
  );
}

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | doctor object

  const fetch = () => {
    setLoading(true);
    api.get('/doctors', { params: { limit: 100 } }).then(r => setDoctors(r.data.doctors)).finally(() => setLoading(false));
  };

  useEffect(() => { fetch(); }, []);

  const deleteDoctor = async (id) => {
    if (!confirm('Delete this doctor?')) return;
    try {
      await api.delete(`/doctors/${id}`);
      toast.success('Deleted');
      fetch();
    } catch { toast.error('Error'); }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontWeight: 700, fontSize: '1.5rem' }}>Doctors</h1>
        <button className="btn btn-primary btn-sm" onClick={() => setModal('add')}><Plus size={15} /> Add Doctor</button>
      </div>

      {loading ? <div className="spinner" /> : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table>
            <thead><tr><th>Doctor</th><th>Specialization</th><th>Experience</th><th>Fee</th><th>Actions</th></tr></thead>
            <tbody>
              {doctors.map(d => (
                <tr key={d._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img src={d.profilePhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(d.name)}&size=36&background=2563eb&color=fff`}
                        style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }} alt="" />
                      <div>
                        <div style={{ fontWeight: 500 }}>{d.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{d.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{d.specialization}</td>
                  <td>{d.experience} yrs</td>
                  <td>${d.consultationFee}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-outline btn-sm" onClick={() => setModal(d)}><Pencil size={13} /></button>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteDoctor(d._id)}><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && <DoctorModal doctor={modal === 'add' ? null : modal} onClose={() => setModal(null)} onSave={() => { setModal(null); fetch(); }} />}
    </div>
  );
}
