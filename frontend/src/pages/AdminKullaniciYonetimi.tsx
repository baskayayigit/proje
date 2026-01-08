import React, { useEffect, useState } from 'react';
import { rolesApi, usersApi } from '../api/client';
import { Role, User } from '../types';

export const AdminKullaniciYonetimi = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [form, setForm] = useState({ name: '', email: '', password: '', roleId: 0 });
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = async () => {
    setUsers(await usersApi.list());
    setRoles(await rolesApi.list());
  };

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await usersApi.update(editingId, {
        name: form.name,
        email: form.email,
        password: form.password || undefined,
        roleId: Number(form.roleId),
      } as any);
    } else {
      await usersApi.create({ ...form, roleId: Number(form.roleId) } as any);
    }
    setForm({ name: '', email: '', password: '', roleId: 0 });
    setEditingId(null);
    load();
  };

  const startEdit = (u: User) => {
    setEditingId(u.id);
    setForm({ name: u.name, email: u.email, password: '', roleId: u.role?.id || 0 });
  };

  const remove = async (id: string) => {
    await usersApi.remove(id);
    load();
  };

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="card">
        <h2>Kullanıcılar</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Ad</th>
              <th>E-posta</th>
              <th>Rol</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role?.name}</td>
                <td>
                  <button className="btn secondary" onClick={() => startEdit(u)} style={{ marginRight: 6 }}>Düzenle</button>
                  <button className="btn secondary" onClick={() => remove(u.id)}>Sil</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ maxWidth: 480 }}>
        <h3>{editingId ? 'Kullanıcıyı Güncelle' : 'Yeni Kullanıcı'}</h3>
        <form className="grid" style={{ gap: 10 }} onSubmit={submit}>
          <input className="input" placeholder="Ad Soyad" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input className="input" type="email" placeholder="E-posta" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input className="input" type="password" placeholder="Şifre" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required={!editingId} />
          <select className="input" value={form.roleId} onChange={(e) => setForm({ ...form, roleId: Number(e.target.value) })} required>
            <option value={0}>Rol seçin</option>
            {roles.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn" type="submit">{editingId ? 'Güncelle' : 'Ekle'}</button>
            {editingId && (
              <button className="btn secondary" type="button" onClick={() => { setEditingId(null); setForm({ name: '', email: '', password: '', roleId: 0 }); }}>İptal</button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};



