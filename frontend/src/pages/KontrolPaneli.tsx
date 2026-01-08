import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { clientsApi, sessionsApi } from '../api/client';
import { Client, Session } from '../types';
import { useAuth } from '../components/KimlikSaglayici';

export const KontrolPaneli = () => {
  const { user } = useAuth();
  const [clients, setClients] = useState<Client[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [dateOnly, setDateOnly] = useState('');
  const [timeOnly, setTimeOnly] = useState('');
  const [notes, setNotes] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const dateInputRef = useRef<HTMLInputElement | null>(null);
  const slotTimes = ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
  const todayIso = useMemo(() => new Date().toISOString().substring(0, 10), []);
  const maxIso = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().substring(0, 10);
  }, []);
  const isPastSlot = (slot: string) => {
    if (dateOnly !== todayIso) return false;
    const now = new Date();
    const current = now.toTimeString().substring(0, 5);
    return slot <= current;
  };

  useEffect(() => {
    (async () => {
      try {
        setClients(await clientsApi.list());
        setSessions(await sessionsApi.list());
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  const createSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dateOnly || !timeOnly) return;
    await sessionsApi.create({ scheduledAt: `${dateOnly}T${timeOnly}:00`, notes });
    setNotes('');
    setDateOnly('');
    setTimeOnly('');
    setSessions(await sessionsApi.list());
    setShowSuccess(true);
  };

  const visibleSessions =
    user?.role.name === 'CLIENT'
      ? sessions.filter((s) => s.client?.email === user.email)
      : sessions;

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

  return (
    <div className="grid" style={{ gap: 18 }}>
      <section className="card">
        <h2>Merhaba {user?.name}!</h2>
        <p style={{ color: 'var(--muted)' }}>
          Rolünüz: <strong>{user?.role.name}</strong>.
        </p>

        {user?.role.name === 'ADMIN' && (
          <div className="cards-row">
            <div className="card">
              <p style={{ color: 'var(--muted)' }}>Aktif danışan</p>
              <h2>{clients.length}</h2>
            </div>
            <div className="card">
              <p style={{ color: 'var(--muted)' }}>Planlı seans</p>
              <h2>{sessions.length}</h2>
            </div>
          </div>
        )}

        {user?.role.name === 'ADMIN' && (
          <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
            <Link to="/clients" className="btn" style={{ textDecoration: 'none' }}>Danışanları Yönet</Link>
            <Link to="/sessions" className="btn secondary" style={{ textDecoration: 'none' }}>Seans Planla</Link>
            <Link to="/admin/users" className="btn secondary" style={{ textDecoration: 'none' }}>Kullanıcıları Yönet</Link>
          </div>
        )}
      </section>

      {user?.role.name === 'CLIENT' && (
        <>
          <section className="card">
            <h3>Seans Planla</h3>
            <form className="grid" style={{ gap: 10 }} onSubmit={createSession}>
              <label>
                Tarih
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
              </label>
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
              <textarea
                className="input"
                placeholder="Not ekleyin (admin görebilir)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              <button className="btn" type="submit">Seans Planla</button>
            </form>
          </section>

          <section className="card">
            <h3>Seanslarım</h3>
            <table className="table">
              <thead>
                <tr>
                  <th>Tarih</th>
                  <th>Not</th>
                </tr>
              </thead>
              <tbody>
                {visibleSessions.map((s) => (
                  <tr key={s.id}>
                    <td>{new Date(s.scheduledAt).toLocaleString()}</td>
                    <td>{s.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          {showSuccess && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
              <div className="card" style={{ maxWidth: 420, textAlign: 'center' }}>
                <h3>Seansınız planlandı</h3>
                <p style={{ color: 'var(--muted)' }}>“Seanslarım” bölümünden görüntüleyebilirsiniz.</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 12 }}>
                  <button className="btn" onClick={() => setShowSuccess(false)}>Tamam</button>
                  <button className="btn secondary" onClick={() => setShowSuccess(false)}>✕</button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};



