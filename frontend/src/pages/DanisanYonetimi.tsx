import React, { useEffect, useState } from 'react';
import { clientsApi } from '../api/client';
import { Client } from '../types';

export const DanisanYonetimi = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', goals: '' });
  const [selected, setSelected] = useState<string | null>(null);

  const load = async () => {
    const data = await clientsApi.list();
    setClients(data);
  };

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selected) {
      await clientsApi.update(selected, form as any);
    } else {
      await clientsApi.create(form as any);
    }
    setForm({ fullName: '', email: '', phone: '', goals: '' });
    setSelected(null);
    load();
  };

  const edit = (client: Client) => {
    setSelected(client.id);
    setForm({
      fullName: client.fullName,
      email: client.email,
      phone: client.phone || '',
      goals: client.goals || '',
    });
  };

  const remove = async (id: string) => {
    await clientsApi.remove(id);
    load();
  };

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="card">
        <h2>Danışanlar</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Ad</th>
              <th>E-posta</th>
              <th>Koç</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.id}>
                <td>{c.fullName}</td>
                <td>{c.email}</td>
                <td>{c.coach?.name}</td>
                <td>
                  <button className="btn secondary" onClick={() => edit(c)} style={{ marginRight: 6 }}>Düzenle</button>
                  <button className="btn secondary" onClick={() => remove(c.id)}>Sil</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>{selected ? 'Danışan Güncelle' : 'Yeni Danışan'}</h3>
        <form className="grid" style={{ gap: 10 }} onSubmit={submit}>
          <input className="input" placeholder="Ad Soyad" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
          <input className="input" placeholder="E-posta" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input className="input" placeholder="Telefon" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <textarea className="input" placeholder="Hedef / Not" value={form.goals} onChange={(e) => setForm({ ...form, goals: e.target.value })} />
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn" type="submit">{selected ? 'Güncelle' : 'Ekle'}</button>
            {selected && (
              <button className="btn secondary" type="button" onClick={() => { setSelected(null); setForm({ fullName: '', email: '', phone: '', goals: '' }); }}>İptal</button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};



