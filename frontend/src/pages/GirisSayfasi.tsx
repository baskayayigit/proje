import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/KimlikSaglayici';

export const GirisSayfasi = () => {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register(name, email, password);
      }
      navigate('/sessions');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'İşlem başarısız');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid" style={{ maxWidth: 420, margin: '40px auto' }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
          <button className={`btn secondary ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')}>
            Giriş
          </button>
          <button className={`btn secondary ${mode === 'register' ? 'active' : ''}`} onClick={() => setMode('register')}>
            Kayıt
          </button>
        </div>
        <form className="grid" style={{ gap: 12 }} onSubmit={onSubmit}>
          {mode === 'register' && (
            <input
              className="input"
              placeholder="Adınız"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <input
            className="input"
            type="email"
            placeholder="E-posta"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="input"
            type="password"
            placeholder="Şifre (min 6 karakter)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
          {error && <div className="pill" style={{ color: '#ffb3b3' }}>{error}</div>}
          <button className="btn" type="submit" disabled={loading}>
            {loading ? '...' : mode === 'login' ? 'Giriş yap' : 'Kaydol'}
          </button>
        </form>
      </div>
    </div>
  );
};



