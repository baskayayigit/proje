import React, { useEffect, useState } from 'react';
import { useAuth } from '../components/KimlikSaglayici';

const STORAGE_KEY = 'contactInfo';
const defaultData = {
  phone: '+90 555 000 00 00',
  instagram: 'instagram.com/filizcengiz',
  whatsapp: '+90 555 000 00 00',
};

export const ContactPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role.name === 'ADMIN';
  const [data, setData] = useState(defaultData);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch {
        setData(defaultData);
      }
    }
  }, []);

  const save = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card">
        <h2>İletişim</h2>
        <div className="grid" style={{ gap: 10, marginTop: 10 }}>
          <div className="pill" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span role="img" aria-label="telefon">📞</span>
            <span>{data.phone}</span>
          </div>
          <div className="pill" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span role="img" aria-label="instagram">📸</span>
            <span>{data.instagram}</span>
          </div>
          <div className="pill" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span role="img" aria-label="whatsapp">💬</span>
            <span>{data.whatsapp}</span>
          </div>
        </div>
      </div>

      {isAdmin && (
        <div className="card" style={{ maxWidth: 520 }}>
          <h3>Bilgileri Düzenle</h3>
          <div className="grid" style={{ gap: 10 }}>
            <input className="input" placeholder="Telefon" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} />
            <input className="input" placeholder="Instagram" value={data.instagram} onChange={(e) => setData({ ...data, instagram: e.target.value })} />
            <input className="input" placeholder="WhatsApp" value={data.whatsapp} onChange={(e) => setData({ ...data, whatsapp: e.target.value })} />
            <button className="btn" onClick={save}>Kaydet</button>
          </div>
        </div>
      )}
    </div>
  );
};

