import { useState, useEffect } from 'react';
import api from '../../api';
import toast from 'react-hot-toast';
import { Trash2, Search } from 'lucide-react';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetch = () => {
    setLoading(true);
    api.get('/admin/users', { params: { search, page } })
      .then(r => { setUsers(r.data.users); setPages(r.data.pages); })
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetch(); }, [search, page]);

  const deleteUser = async (id) => {
    if (!confirm('Delete this user?')) return;
    try {
      await api.delete(`/admin/users/${id}`);
      toast.success('User deleted');
      fetch();
    } catch { toast.error('Error'); }
  };

  return (
    <div>
      <h1 style={{ fontWeight: 700, fontSize: '1.5rem', marginBottom: '1.5rem' }}>Users</h1>

      <div style={{ position: 'relative', maxWidth: 320, marginBottom: '1rem' }}>
        <Search size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
        <input style={{ paddingLeft: 30 }} placeholder="Search users…" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
      </div>

      {loading ? <div className="spinner" /> : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td style={{ fontWeight: 500 }}>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.phone || '—'}</td>
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => deleteUser(u._id)}><Trash2 size={13} /></button>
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
