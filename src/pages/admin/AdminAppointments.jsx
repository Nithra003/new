import { useState, useEffect } from 'react';
import api from '../../api';
import toast from 'react-hot-toast';
import { Search } from 'lucide-react';

const statusBadge = (s) => <span className={`badge badge-${s.toLowerCase()}`}>{s}</span>;

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetch = () => {
    setLoading(true);
    api.get('/appointments/all', { params: { search, status: statusFilter, page } })
      .then(r => { setAppointments(r.data.appointments); setPages(r.data.pages); })
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetch(); }, [search, statusFilter, page]);

  const updateStatus = async (id, status, paymentStatus) => {
    try {
      await api.put(`/appointments/${id}/status`, { status, paymentStatus });
      toast.success('Updated');
      fetch();
    } catch { toast.error('Error'); }
  };

  return (
    <div>
      <h1 style={{ fontWeight: 700, fontSize: '1.5rem', marginBottom: '1.5rem' }}>Appointments</h1>

      <div style={{ display: 'flex', gap: 10, marginBottom: '1rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
          <input style={{ paddingLeft: 30 }} placeholder="Search patient or doctor…" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        </div>
        <select style={{ width: 'auto', minWidth: 160 }} value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">All Statuses</option>
          {['Pending','Confirmed','Completed','Cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? <div className="spinner" /> : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table>
            <thead><tr><th>Patient</th><th>Doctor</th><th>Date</th><th>Time</th><th>Status</th><th>Payment</th><th>Fee</th><th>Actions</th></tr></thead>
            <tbody>
              {appointments.map(a => (
                <tr key={a._id}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{a.patientName}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{a.userId?.email}</div>
                  </td>
                  <td>{a.doctorName}</td>
                  <td>{a.date}</td>
                  <td>{a.time}</td>
                  <td>{statusBadge(a.status)}</td>
                  <td><span className={`badge badge-${a.paymentStatus.toLowerCase()}`}>{a.paymentStatus}</span></td>
                  <td>${a.fee}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {a.status === 'Pending' && (
                        <button className="btn btn-sm btn-secondary" onClick={() => updateStatus(a._id, 'Confirmed', a.paymentStatus)}>Confirm</button>
                      )}
                      {a.status === 'Confirmed' && (
                        <button className="btn btn-sm btn-primary" onClick={() => updateStatus(a._id, 'Completed', 'Paid')}>Complete</button>
                      )}
                      {!['Cancelled','Completed'].includes(a.status) && (
                        <button className="btn btn-sm btn-danger" onClick={() => updateStatus(a._id, 'Cancelled', a.paymentStatus)}>Cancel</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pages > 1 && (
            <div className="pagination" style={{ padding: '1rem' }}>
              {Array.from({ length: pages }, (_, i) => (
                <button key={i} className={page === i + 1 ? 'active' : ''} onClick={() => setPage(i + 1)}>{i + 1}</button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
