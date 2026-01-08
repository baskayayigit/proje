import React from 'react';
import { Link } from 'react-router-dom';

export const LandingPage = () => {
  return (
    <div>
      <section className="hero">
        <p style={{ letterSpacing: 3, color: '#7ae3c8', fontWeight: 700 }}>FİLİZ CENGİZ · YAŞAM KOÇU</p>
        <h1>Odak, esneklik ve güvenle dönüşüm yolculuğu</h1>
        <p>
          Filiz Cengiz, kariyer ve kişisel yaşamda netlik kazanmak isteyen profesyoneller için bütünsel
          koçluk seansları sunar. Dijital panel üzerinden randevu, program ve ilerleme takibini anında yönetin.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
          <Link to="/sessions" className="btn" style={{ textDecoration: 'none' }}>
            Seans Planla
          </Link>
          <a href="#features" className="btn secondary" style={{ textDecoration: 'none' }}>
            Özellikler
          </a>
        </div>
      </section>

    </div>
  );
};

