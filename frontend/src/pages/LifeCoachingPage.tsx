import React, { useEffect, useState } from 'react';
import { useAuth } from '../components/KimlikSaglayici';

const STORAGE_KEY = 'lifeCoachingContent';
const defaultText = 'Yaşam koçluğu; hedef belirleme, güçlü yönleri açığa çıkarma ve sürdürülebilir alışkanlıklarla bireyin kendi çözümlerini bulmasına yardımcı olan yapılandırılmış bir süreçtir.';

export const LifeCoachingPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role.name === 'ADMIN';
  const [content, setContent] = useState(defaultText);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setContent(saved);
  }, []);

  const save = () => {
    localStorage.setItem(STORAGE_KEY, content);
  };

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card">
        <h2>Yaşam Koçluğu Nedir?</h2>
        <p style={{ color: 'var(--muted)' }}>Filiz’in koçluk yaklaşımına kısa bir giriş.</p>
        <div style={{ marginTop: 12, whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
          {content}
        </div>
      </div>

      {isAdmin && (
        <div className="card" style={{ maxWidth: 800 }}>
          <h3>Metni Düzenle</h3>
          <textarea
            className="input"
            style={{ minHeight: 160 }}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button className="btn" style={{ marginTop: 10 }} onClick={save}>Kaydet</button>
        </div>
      )}
    </div>
  );
};

