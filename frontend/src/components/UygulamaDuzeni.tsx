import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from './KimlikSaglayici';

export const UygulamaDuzeni = ({ children }: { children: React.ReactNode }) => {
  const { user, logout } = useAuth();

  return (
    <div>
      <nav className="nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link to="/" style={{ fontWeight: 800, color: 'var(--accent)' }}>
            Filiz Cengiz Ofis
          </Link>
          {user && (
            <>
              {user.role.name === 'ADMIN' && <NavLink to="/clients">Danışanlar</NavLink>}
              <NavLink to="/programs">Programlar</NavLink>
              <NavLink to="/sessions">Seanslar</NavLink>
              <NavLink to="/horoscopes">Burç Yorumları</NavLink>
              <NavLink to="/life-coaching">Yaşam Koçluğu Nedir?</NavLink>
              <NavLink to="/about">Ben Kimim?</NavLink>
              <NavLink to="/contact">İletişim</NavLink>
              {user.role.name === 'ADMIN' && <NavLink to="/admin/users">Kullanıcılar</NavLink>}
            </>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {user ? (
            <>
              <span className="pill">{user.name} · {user.role.name}</span>
              <button className="btn secondary" onClick={logout}>Çıkış</button>
            </>
          ) : (
            <Link to="/login" className="btn" style={{ textDecoration: 'none' }}>
              Giriş / Kayıt
            </Link>
          )}
        </div>
      </nav>
      <div
        style={{
          minHeight: '100vh',
          backgroundImage:
            'linear-gradient(180deg, rgba(12,10,29,0.78), rgba(12,10,29,0.9)), url(https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="container">{children}</div>
      </div>
    </div>
  );
};

