import React, { useEffect, useState } from 'react';
import { programsApi } from '../api/client';
import { Program } from '../types';
import { useAuth } from '../components/KimlikSaglayici';

export const ProgramYonetimi = () => {
  const { user } = useAuth();
  const isAdmin = user?.role.name === 'ADMIN';

  const [programs, setPrograms] = useState<Program[]>([]);
  const [form, setForm] = useState({ title: '', description: '', startDate: '' });
  const [selected, setSelected] = useState<string | null>(null);

  const featured = [
    {
      title: 'Çift Terapisi',
      description: 'Güvenli iletişim, çatışma yönetimi ve ortak hedeflerle ilişkide şefkatli bir alan açıyoruz.',
      image: '/ciftfotosu.jpg',
    },
    {
      title: 'Stres ve Dayanıklılık',
      description: 'Duygusal regülasyon, nefes ve mikro alışkanlıklarla iş-yaşam stresini yönetme desteği.',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Kariyer Netliği',
      description: 'Değerler, güçlü yönler ve yol haritası çıkarma odaklı 4 haftalık koçluk programı.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const load = async () => setPrograms(await programsApi.list());

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selected) await programsApi.update(selected, form as any);
    else await programsApi.create(form as any);
    setForm({ title: '', description: '', startDate: '' });
    setSelected(null);
    load();
  };

  const edit = (p: Program) => {
    setSelected(p.id);
    setForm({ title: p.title, description: p.description, startDate: p.startDate || '' });
  };

  const remove = async (id: string) => {
    await programsApi.remove(id);
    load();
  };

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="card">
        <h2>Programlar</h2>
        <p style={{ color: 'var(--muted)', marginTop: 6 }}>
          Filiz’in stüdyosunda ilişkilerden kariyer netliğine kadar odaklı, uygulamaya dönük programlar.
        </p>
        <div className="cards-row" style={{ marginTop: 12 }}>
          {featured.map((item) => (
            <div key={item.title} className="card" style={{ padding: 12 }}>
              <div
                style={{
                  borderRadius: 12,
                  overflow: 'hidden',
                  marginBottom: 10,
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <img src={item.image} alt={item.title} style={{ width: '100%', display: 'block' }} />
              </div>
              <h3 style={{ margin: '6px 0' }}>{item.title}</h3>
              <p style={{ color: 'var(--muted)', fontSize: 14 }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>Program Listesi</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Başlık</th>
              <th>Koç</th>
              <th>Başlangıç</th>
              {isAdmin && <th></th>}
            </tr>
          </thead>
          <tbody>
            {programs.map((p) => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td>{p.coach?.name}</td>
                <td>{p.startDate}</td>
                {isAdmin && (
                  <td>
                    <button className="btn secondary" onClick={() => edit(p)} style={{ marginRight: 6 }}>Düzenle</button>
                    <button className="btn secondary" onClick={() => remove(p.id)}>Sil</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isAdmin && (
        <div className="card">
          <h3>{selected ? 'Program Güncelle' : 'Yeni Program'}</h3>
          <form className="grid" style={{ gap: 10 }} onSubmit={submit}>
            <input className="input" placeholder="Başlık" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <textarea className="input" placeholder="Kısa açıklama" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            <input className="input" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
            <button className="btn" type="submit">{selected ? 'Güncelle' : 'Ekle'}</button>
          </form>
        </div>
      )}
    </div>
  );
};



