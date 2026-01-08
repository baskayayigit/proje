import React, { useEffect, useState } from 'react';
import { tagsApi } from '../api/client';
import { Tag } from '../types';

export const TagsPage = () => {
  const [tags, setTags] = useState<Tag[]>([]);
  const [label, setLabel] = useState('');

  const load = async () => setTags(await tagsApi.list());

  useEffect(() => {
    load().catch(console.error);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!label) return;
    await tagsApi.create(label);
    setLabel('');
    load();
  };

  const remove = async (id: string) => {
    await tagsApi.remove(id);
    load();
  };

  return (
    <div className="grid" style={{ gap: 18, maxWidth: 600 }}>
      <div className="card">
        <h2>Etiketler</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {tags.map((t) => (
            <span key={t.id} className="tag">
              {t.label}
              <button
                onClick={() => remove(t.id)}
                style={{ marginLeft: 8, background: 'transparent', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Yeni Etiket</h3>
        <form className="grid" style={{ gap: 10 }} onSubmit={submit}>
          <input className="input" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Örn: Odak, Mindfulness" />
          <button className="btn" type="submit">Ekle</button>
        </form>
      </div>
    </div>
  );
};

