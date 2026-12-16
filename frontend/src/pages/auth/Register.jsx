
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
    phone_number: '',
    business_name: '',
    shipping_address: ''
  });

  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  function change(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(form);
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page login-page">

      {/* LEFT SIDE - SAMA DENGAN LOGIN */}
      <div className="auth-aside login-aside">
        <div className="auth-aside-content">

          <div className="section-kicker">
            MITRA DISTRIBUSI
          </div>

          <h2>
            Rasa tradisi,
            <br />
            <em>kemitraan berkelanjutan.</em>
          </h2>

          <p>
            Daftarkan usaha Anda menjadi mitra distributor
            Brem Suling Gading Renata dan nikmati kemudahan
            pemesanan produk secara grosir.
          </p>

          <div className="auth-aside-bottom">
            <ShieldCheck size={17} />
            Bergabung bersama mitra Brem Suling Gading Renata
          </div>

        </div>
      </div>

      {/* RIGHT SIDE - FORM REGISTER */}
      <div className="auth-main login-main">
        <div className="auth-form-wrap wide">

          {/* LOGO BRAND */}
          <div className="auth-brand">
            <img
              src="/img/logo%20brem.png"
              alt="Logo Brem Suling Gading Renata"
            />

            <span>
              Brem Suling Gading Renata
              <small>Madiun · Jawa Timur</small>
            </span>
          </div>

          <Link to="/" className="back-link">
            ← Kembali ke Beranda
          </Link>

          <div className="section-kicker">
            PENDAFTARAN MITRA
          </div>

          <h1>Buat akun distributor.</h1>

          <p className="auth-intro">
            Lengkapi informasi berikut. Akun akan langsung aktif
            setelah pendaftaran berhasil.
          </p>

          {done ? (
            <div className="success-panel">
              <h3>Pendaftaran berhasil!</h3>

              <p>
                Akun distributor Anda sudah dibuat.
                Silakan masuk untuk mulai memesan.
              </p>

              <button
                className="btn btn-primary"
                onClick={() => navigate('/masuk')}
              >
                Lanjut ke halaman masuk
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (

            <form
              onSubmit={submit}
              className="form-stack two-col-form"
            >

              <label>
                Nama lengkap
                <input
                  name="full_name"
                  value={form.full_name}
                  onChange={change}
                  required
                  placeholder="Nama lengkap"
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={change}
                  required
                  placeholder="nama@email.com"
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={change}
                  required
                  minLength="8"
                  placeholder="Minimal 8 karakter"
                />
              </label>

              <label>
                Nomor telepon
                <input
                  type="tel"
                  name="phone_number"
                  value={form.phone_number}
                  onChange={change}
                  required
                  placeholder="08xxxxxxxxxx"
                />
              </label>

              <label className="full-span">
                Nama usaha
                <input
                  name="business_name"
                  value={form.business_name}
                  onChange={change}
                  required
                  placeholder="Nama usaha Anda"
                />
              </label>

              <label className="full-span">
                Alamat pengiriman
                <textarea
                  name="shipping_address"
                  rows="3"
                  value={form.shipping_address}
                  onChange={change}
                  required
                  placeholder="Masukkan alamat lengkap pengiriman"
                />
              </label>

              {error && (
                <div className="notice error full-span">
                  {error}
                </div>
              )}

              <button
                className="btn btn-primary btn-block full-span"
                disabled={loading}
              >
                {loading ? 'Mendaftarkan...' : 'Daftar Distributor'}
                <ArrowRight size={17} />
              </button>

            </form>
          )}

          <p className="auth-switch">
            Sudah memiliki akun?
            {' '}
            <Link to="/masuk">
              Masuk di sini
            </Link>
          </p>

        </div>
      </div>

    </main>
  );
}
