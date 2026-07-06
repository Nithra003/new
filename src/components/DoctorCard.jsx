import { Link } from 'react-router-dom';
import { Star, Clock, DollarSign } from 'lucide-react';

export default function DoctorCard({ doctor }) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <img
          src={doctor.profilePhoto ? doctor.profilePhoto : `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=2563eb&color=fff`}
          alt={doctor.name}
          style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
        />
        <div>
          <h3 style={{ fontWeight: 600, fontSize: '1rem' }}>{doctor.name}</h3>
          <p style={{ color: 'var(--primary)', fontSize: '0.85rem' }}>{doctor.specialization}</p>
          <p style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>{doctor.qualification}</p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 16, fontSize: '0.83rem', color: 'var(--muted)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={13} /> {doctor.experience} yrs exp</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Star size={13} color="#f59e0b" fill="#f59e0b" /> {doctor.rating.toFixed(1)}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><DollarSign size={13} /> ${doctor.consultationFee}</span>
      </div>
      <Link to={`/doctors/${doctor._id}`} className="btn btn-primary btn-sm" style={{ marginTop: 'auto' }}>Book Appointment</Link>
    </div>
  );
}
