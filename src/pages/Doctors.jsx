import { useState, useEffect } from 'react';
import api from '../api';
import DoctorCard from '../components/DoctorCard';
import { Search } from 'lucide-react';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [specs, setSpecs] = useState([]);
  const [search, setSearch] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/doctors/specializations').then(r => setSpecs(r.data));
  }, []);

  useEffect(() => {
    setLoading(true);
    api.get('/doctors', { params: { search, specialization, page, limit: 9 } })
      .then(r => { setDoctors(r.data.doctors); setPages(r.data.pages); })
      .finally(() => setLoading(false));
  }, [search, specialization, page]);

  return (
    <div className="page">
      <h1 style={{ fontWeight: 700, fontSize: '1.6rem', marginBottom: '1.5rem' }}>Find a Doctor</h1>

      <div style={{ display: 'flex', gap: 12, marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
          <input style={{ paddingLeft: 32 }} placeholder="Search by name…" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        </div>
        <select style={{ width: 'auto', minWidth: 180 }} value={specialization} onChange={e => { setSpecialization(e.target.value); setPage(1); }}>
          <option value="">All Specializations</option>
          {specs.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? <div className="spinner" /> : (
        <>
          {doctors.length === 0 ? <div className="empty">No doctors found.</div> : (
            <div className="grid-3">{doctors.map(d => <DoctorCard key={d._id} doctor={d} />)}</div>
          )}
          {pages > 1 && (
            <div className="pagination">
              {Array.from({ length: pages }, (_, i) => (
                <button key={i} className={page === i + 1 ? 'active' : ''} onClick={() => setPage(i + 1)}>{i + 1}</button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
