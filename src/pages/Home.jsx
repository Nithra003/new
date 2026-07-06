import { Link } from 'react-router-dom';
import { Calendar, Shield, Clock, Star } from 'lucide-react';

const features = [
  { icon: <Calendar size={28} color="var(--primary)" />, title: 'Easy Booking', desc: 'Book appointments with top doctors in just a few clicks.' },
  { icon: <Shield size={28} color="var(--secondary)" />, title: 'Verified Doctors', desc: 'All doctors are verified and credentialed professionals.' },
  { icon: <Clock size={28} color="var(--warning)" />, title: 'Flexible Timing', desc: 'Choose from multiple available time slots that suit you.' },
  { icon: <Star size={28} color="#f59e0b" />, title: 'Rated & Reviewed', desc: 'Read real patient reviews before booking.' },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #1e40af 0%, #2563eb 60%, #3b82f6 100%)', color: '#fff', padding: '5rem 1rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800, marginBottom: '1rem' }}>
          Your Health, Our Priority
        </h1>
        <p style={{ fontSize: '1.15rem', opacity: 0.9, maxWidth: 560, margin: '0 auto 2rem' }}>
          Book appointments with the best doctors near you. Fast, easy, and reliable.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/doctors" className="btn" style={{ background: '#fff', color: 'var(--primary)', fontWeight: 600, padding: '0.7rem 1.8rem' }}>
            Find a Doctor
          </Link>
          <Link to="/register" className="btn" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.4)', padding: '0.7rem 1.8rem' }}>
            Get Started
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="page">
        <h2 style={{ textAlign: 'center', fontWeight: 700, fontSize: '1.6rem', marginBottom: '2rem' }}>Why Choose BookEase?</h2>
        <div className="grid-4">
          {features.map((f) => (
            <div key={f.title} className="card" style={{ textAlign: 'center' }}>
              <div style={{ marginBottom: 12 }}>{f.icon}</div>
              <h3 style={{ fontWeight: 600, marginBottom: 6 }}>{f.title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--primary)', color: '#fff', padding: '3rem 1rem', textAlign: 'center' }}>
        <h2 style={{ fontWeight: 700, fontSize: '1.6rem', marginBottom: '1rem' }}>Ready to book your appointment?</h2>
        <Link to="/doctors" className="btn" style={{ background: '#fff', color: 'var(--primary)', fontWeight: 600, padding: '0.7rem 2rem' }}>
          Browse Doctors
        </Link>
      </section>
    </div>
  );
}
