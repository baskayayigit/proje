import React, { useMemo, useState } from 'react';
import { useAuth } from '../components/KimlikSaglayici';

const defaultHoroscopes = [
  { sign: 'Koç', symbol: '♈', text: 'Enerjin yüksek; yeni başlangıçlar için cesur adımlar atma zamanı.' },
  { sign: 'Boğa', symbol: '♉', text: 'Düzen ve konfor alanı önemli; küçük rutinlerle istikrar kur.' },
  { sign: 'İkizler', symbol: '♊', text: 'İletişim trafiği artıyor; açık ve net mesajlarla pürüzleri gider.' },
  { sign: 'Yengeç', symbol: '♋', text: 'Duygusal sınırları güçlendir; kendin için güvenli bir alan yarat.' },
  { sign: 'Aslan', symbol: '♌', text: 'Parlamak istiyorsun; sahneye çık ve görünürlüğünü artır.' },
  { sign: 'Başak', symbol: '♍', text: 'Detaylarda boğulma; mükemmeliyet yerine ilerlemeye odaklan.' },
  { sign: 'Terazi', symbol: '♎', text: 'Denge arayışı; ilişkilerde adil ve şeffaf diyalog kur.' },
  { sign: 'Akrep', symbol: '♏', text: 'Derin dönüşüm dönemi; bırakman gerekenlere cesurca veda et.' },
  { sign: 'Yay', symbol: '♐', text: 'Ufku genişlet; öğrenme ve keşif için yeni bir rota belirle.' },
  { sign: 'Oğlak', symbol: '♑', text: 'Planlı ilerle; sorumluluklarını sadeleştirip net hedefler koy.' },
  { sign: 'Kova', symbol: '♒', text: 'Yaratıcı fikirlerini paylaş; topluluk içinde ilham kaynağı ol.' },
  { sign: 'Balık', symbol: '♓', text: 'Sezgilerin güçlü; iç sesine güven ve sınırlarını hatırla.' },
];

export const HoroscopesPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role.name === 'ADMIN';
  const [horoscopes, setHoroscopes] = useState(defaultHoroscopes);
  const [selected, setSelected] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const cards = useMemo(() => horoscopes, [horoscopes]);

  const startEdit = (sign: string, text: string) => {
    setSelected(sign);
    setEditText(text);
  };

  const saveEdit = () => {
    if (!selected) return;
    setHoroscopes((prev) => prev.map((h) => (h.sign === selected ? { ...h, text: editText } : h)));
    setSelected(null);
    setEditText('');
  };

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card">
        <h2>Burç Yorumları</h2>
        <p style={{ color: 'var(--muted)' }}>Filiz’in güncel sezgileriyle 12 burca kısa yorumlar.</p>
        <div className="cards-row" style={{ marginTop: 12 }}>
          {cards.map((item) => (
            <div key={item.sign} className="card" style={{ padding: 14 }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{item.symbol}</div>
              <h3 style={{ margin: '4px 0' }}>{item.sign}</h3>
              <p style={{ color: 'var(--muted)', fontSize: 14 }}>{item.text}</p>
              {isAdmin && (
                <button className="btn secondary" style={{ marginTop: 8 }} onClick={() => startEdit(item.sign, item.text)}>
                  Düzenle
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {isAdmin && selected && (
        <div className="card" style={{ maxWidth: 600 }}>
          <h3>{selected} yorumu düzenle</h3>
          <textarea
            className="input"
            style={{ minHeight: 120 }}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button className="btn" onClick={saveEdit}>Kaydet</button>
            <button className="btn secondary" onClick={() => { setSelected(null); setEditText(''); }}>İptal</button>
          </div>
        </div>
      )}
    </div>
  );
};

