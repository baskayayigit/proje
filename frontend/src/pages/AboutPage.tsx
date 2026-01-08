import React, { useEffect, useState } from 'react';
import { useAuth } from '../components/KimlikSaglayici';

const STORAGE_KEY = 'aboutMeContent';
const TITLE_KEY = 'aboutTitle';
const CERTS_KEY = 'aboutCerts';
const defaultTitle = 'Ben Kimim?';
const defaultText = 'Filiz Cengiz, bütünsel koçluk yaklaşımıyla bireylerin ilişkiler, kariyer ve yaşam dengesi alanlarında netlik ve esneklik kazanmasına destek olur.';
const defaultCerts: Cert[] = [
  {
    id: 'sample-1',
    name: 'ICF Onaylı Yaşam Koçluğu',
    url: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
  },
];

type Cert = { id: string; name: string; url: string };

export const AboutPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role.name === 'ADMIN';
  const [title, setTitle] = useState(defaultTitle);
  const [content, setContent] = useState(defaultText);
  const [certs, setCerts] = useState<Cert[]>(defaultCerts);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setContent(saved);
    const savedTitle = localStorage.getItem(TITLE_KEY);
    if (savedTitle) setTitle(savedTitle);
    const savedCerts = localStorage.getItem(CERTS_KEY);
    if (savedCerts) {
      try {
        setCerts(JSON.parse(savedCerts));
      } catch {
        setCerts(defaultCerts);
      }
    }
  }, []);

  const saveAbout = () => {
    localStorage.setItem(TITLE_KEY, title);
    localStorage.setItem(STORAGE_KEY, content);
  };

  const onUpload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      const next = [...certs, { id: `${Date.now()}`, name: file.name, url }];
      setCerts(next);
      localStorage.setItem(CERTS_KEY, JSON.stringify(next));
    };
    reader.readAsDataURL(file);
  };

  const removeCert = (id: string) => {
    const next = certs.filter((c) => c.id !== id);
    setCerts(next);
    localStorage.setItem(CERTS_KEY, JSON.stringify(next));
  };

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card">
        <h2>{title}</h2>
        <p style={{ color: 'var(--muted)' }}>Filiz hakkında kısa bir tanıtım.</p>
        <div style={{ marginTop: 12, whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
          {content}
        </div>
      </div>

      {isAdmin && (
        <div className="card">
          <h3>Metni Düzenle</h3>
          <input
            className="input"
            placeholder="Başlık"
            style={{ marginBottom: 8 }}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="input"
            style={{ minHeight: 140 }}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button className="btn" style={{ marginTop: 10 }} onClick={saveAbout}>Kaydet</button>
        </div>
      )}

      <div className="card">
        <h2>Sertifikalarım</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
          {certs.length === 0 && <p style={{ color: 'var(--muted)' }}>Henüz sertifika eklenmedi.</p>}
          {certs.map((c) => (
            <div
              key={c.id}
              className="card"
              style={{
                padding: 10,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <img
                src={c.url}
                alt={c.name}
                style={{
                  width: '100%',
                  maxWidth: '360px',
                  height: 'auto',
                  objectFit: 'contain',
                  display: 'block',
                  borderRadius: 8,
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              />
              {/* filename hidden */}
              {isAdmin && (
                <button className="btn secondary" style={{ alignSelf: 'flex-start' }} onClick={() => removeCert(c.id)}>
                  Sil
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {isAdmin && (
        <div className="card">
          <h3>Sertifika Yükle</h3>
          <input
            className="input"
            type="file"
            accept="image/*"
            onChange={(e) => onUpload(e.target.files?.[0])}
          />
        </div>
      )}
    </div>
  );
};

