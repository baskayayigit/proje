import React, { useEffect, useMemo, useRef, useState } from 'react';
import { clientsApi, programsApi, sessionsApi, tagsApi } from '../api/client';
import { Client, Program, Session, Tag } from '../types';
import { useAuth } from '../components/KimlikSaglayici';

export const SeansYonetimi = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const { user } = useAuth();

  const [form, setForm] = useState({
    scheduledAt: '',
    notes: '',
    clientId: '',
    programId: '',
    tagIds: [] as string[],
  });
  const [editing, setEditing] = useState<string | null>(null);
  const [dateOnly, setDateOnly] = useState('');
  const [timeOnly, setTimeOnly] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const dateInputRef = useRef<HTMLInputElement | null>(null);

  const slotTimes = ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
  const todayIso = useMemo(() => new Date().toISOString().substring(0, 10), []);
  const maxIso = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().substring(0, 10);
  }, []);

  const load = async () => {
    setSessions(await sessionsApi.list());
    if (user?.role.name !== 'CLIENT') {
      setClients(await clientsApi.list());
      setPrograms(await programsApi.list());
    }
    setTags(await tagsApi.list());
  };

  useEffect(() => {
    load().catch(console.error);
  }, [user?.role.name]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    let scheduledAt = form.scheduledAt;
    if (user?.role.name === 'CLIENT') {
      if (!dateOnly || !timeOnly) return;
      scheduledAt = `${dateOnly}T${timeOnly}:00`;
    }
    const payload =
      user?.role.name === 'CLIENT'
        ? { scheduledAt, notes: form.notes, tagIds: form.tagIds, mode: form.mode || 'in-person' }
        : form;
    if (editing) await sessionsApi.update(editing, payload);
    else await sessionsApi.create(payload);
    setForm({ scheduledAt: '', notes: '', clientId: '', programId: '', tagIds: [] });
    setEditing(null);
    setDateOnly('');
    setTimeOnly('');
    if (user?.role.name === 'CLIENT') setShowSuccess(true);
    load();
  };

  const edit = (s: Session) => {
    setEditing(s.id);
    setForm({
      scheduledAt: s.scheduledAt.substring(0, 16),
      notes: s.notes || '',
      clientId: s.client?.id,
      programId: s.program?.id || '',
      tagIds: s.tags?.map((t) => t.id) || [],
    });
  };

  const remove = async (id: string) => {
    await sessionsApi.remove(id);
    load();
  };

  const toggleTag = (tagId: string) => {
    setForm((prev) => ({
      ...prev,
      tagIds: prev.tagIds.includes(tagId)
        ? prev.tagIds.filter((id) => id !== tagId)
        : [...prev.tagIds, tagId],
    }));
  };

  const visibleSessions =
    user?.role.name === 'CLIENT'
      ? sessions
          .filter((s) => s.client?.email === user.email)
          .sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime())
      : [...sessions].sort((a, b) => new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime());

  const bookedForDate = useMemo(() => {
    if (!dateOnly) return new Set<string>();
    const set = new Set<string>();
    sessions.forEach((s) => {
      const d = new Date(s.scheduledAt);
      const isoDate = d.toISOString().substring(0, 10);
      if (isoDate === dateOnly) {
        const t = d.toTimeString().substring(0, 5);
        set.add(t);
      }
    });
    return set;
  }, [sessions, dateOnly]);

  const isSunday = useMemo(() => {
    if (!dateOnly) return false;
    const day = new Date(dateOnly).getDay();
    return day === 0;
  }, [dateOnly]);

  const isPastSlot = (slot: string) => {
    if (dateOnly !== todayIso) return false;
    const now = new Date();
    const current = now.toTimeString().substring(0, 5);
    return slot <= current;
  };

  const clientView = (
    <>
      <div className="card">
        <h3>Seans Planla</h3>
        <form className="grid" style={{ gap: 10 }} onSubmit={submit}>
          <label>
            Tarih / Saat
            <div className="grid" style={{ gap: 8 }}>
              <input
                className="input"
                type="date"
                value={dateOnly}
                min={todayIso}
                max={maxIso}
                ref={dateInputRef}
                onChange={(e) => setDateOnly(e.target.value)}
                onClick={() => dateInputRef.current?.showPicker?.()}
                onFocus={() => dateInputRef.current?.showPicker?.()}
                onKeyDown={(e) => e.preventDefault()}
                required
              />
              {isSunday && <div className="pill" style={{ color: '#f48fb1' }}>Pazar gününe seans alınamaz.</div>}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {slotTimes.map((slot) => {
                  const booked = bookedForDate.has(slot) || isPastSlot(slot);
                  const disabled = !dateOnly || booked || isSunday;
                  const active = timeOnly === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      className="pill"
                      style={{
                        borderColor: booked ? '#e57373' : active ? 'var(--accent)' : undefined,
                        color: booked ? '#e57373' : active ? 'var(--accent)' : 'var(--muted)',
                        cursor: disabled ? 'not-allowed' : 'pointer',
                      }}
                      disabled={disabled}
                      onClick={() => setTimeOnly(slot)}
                    >
                      {slot} {booked ? '(dolu)' : ''}
                    </button>
                  );
                })}
              </div>
            </div>
          </label>
          <label>
            Etiketler
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {tags.map((t) => {
                const active = form.tagIds.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    className="pill"
                    style={{
                      borderColor: active ? 'var(--accent)' : undefined,
                      color: active ? 'var(--accent)' : 'var(--muted)',
                      cursor: 'pointer',
                    }}
                    onClick={() => toggleTag(t.id)}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </label>
          <textarea
            className="input"
           placeholder="Notlar"
           value={form.notes}
           onChange={(e) => setForm({ ...form, notes: e.target.value })}
         />
          <label>
            Seans Türü
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="pill"
                style={{ borderColor: form.mode === 'online' ? 'var(--accent)' : undefined, color: form.mode === 'online' ? 'var(--accent)' : 'var(--muted)', cursor: 'pointer' }}
                onClick={() => setForm({ ...form, mode: 'online' as any })}
              >
                Online
              </button>
              <button
                type="button"
                className="pill"
                style={{ borderColor: form.mode !== 'online' ? 'var(--accent)' : undefined, color: form.mode !== 'online' ? 'var(--accent)' : 'var(--muted)', cursor: 'pointer' }}
                onClick={() => setForm({ ...form, mode: 'in-person' as any })}
              >
                Yüz yüze
              </button>
            </div>
          </label>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn" type="submit">Seans Planla</button>
          </div>
        </form>
      </div>

      <div className="card">
        <h3>Seanslarım</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Tarih</th>
              <th>Tür</th>
              <th>Not</th>
            </tr>
          </thead>
          <tbody>
            {visibleSessions.map((s) => (
              <tr key={s.id}>
                <td>{new Date(s.scheduledAt).toLocaleString()}</td>
                <td>{s.mode === 'online' ? 'Online' : 'Yüz yüze'}</td>
                <td>{s.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showSuccess && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="card" style={{ maxWidth: 420, textAlign: 'center' }}>
            <h3>Seansınız planlandı</h3>
            <p style={{ color: 'var(--muted)' }}>“Seanslarım” bölümünden görüntüleyebilirsiniz.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 12 }}>
              <button className="btn" type="button" onClick={() => setShowSuccess(false)}>Tamam</button>
              <button className="btn secondary" type="button" onClick={() => setShowSuccess(false)}>✕</button>
            </div>
          </div>
        </div>
      )}
    </>
  );

  const adminView = (
    <>
      <div className="card">
        <h2>Seanslar</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Tarih</th>
              <th>Danışan</th>
              <th>Program</th>
              <th>Etiketler</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {visibleSessions.map((s) => (
              <tr key={s.id}>
                <td>{new Date(s.scheduledAt).toLocaleString()}</td>
                <td>{s.client?.fullName}</td>
                <td>{s.program?.title}</td>
                <td>
                  {s.tags?.map((t) => (
                    <span key={t.id} className="tag">{t.label}</span>
                  ))}
                </td>
                <td>
                  <button className="btn secondary" onClick={() => edit(s)} style={{ marginRight: 6 }}>Düzenle</button>
                  <button className="btn secondary" onClick={() => remove(s.id)}>Sil</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>{editing ? 'Seans Güncelle' : 'Yeni Seans'}</h3>
        <form className="grid" style={{ gap: 10 }} onSubmit={submit}>
          <label>
            Tarih / Saat
            <input
              className="input"
              type="datetime-local"
              value={form.scheduledAt}
              onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
              required
            />
          </label>
          <label>
            Danışan
            <select
              className="input"
              value={form.clientId}
              onChange={(e) => setForm({ ...form, clientId: e.target.value })}
              required
            >
              <option value="">Seçin</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>{c.fullName}</option>
              ))}
            </select>
          </label>
          <label>
            Program (opsiyonel)
            <select
              className="input"
              value={form.programId}
              onChange={(e) => setForm({ ...form, programId: e.target.value })}
            >
              <option value="">Seçin</option>
              {programs.map((p) => (
                <option key={p.id} value={p.id}>{p.title}</option>
              ))}
            </select>
          </label>
          <label>
            Etiketler
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {tags.map((t) => {
                const active = form.tagIds.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    className="pill"
                    style={{
                      borderColor: active ? 'var(--accent)' : undefined,
                      color: active ? 'var(--accent)' : 'var(--muted)',
                      cursor: 'pointer',
                    }}
                    onClick={() => toggleTag(t.id)}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </label>
          <textarea
            className="input"
            placeholder="Notlar"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn" type="submit">{editing ? 'Güncelle' : 'Ekle'}</button>
            {editing && (
              <button className="btn secondary" type="button" onClick={() => { setEditing(null); setForm({ scheduledAt: '', notes: '', clientId: '', programId: '', tagIds: [] }); }}>İptal</button>
            )}
          </div>
        </form>
      </div>
    </>
  );

  return (
    <div className="grid" style={{ gap: 18 }}>
      {user?.role.name === 'CLIENT' ? clientView : adminView}
    </div>
  );
};



