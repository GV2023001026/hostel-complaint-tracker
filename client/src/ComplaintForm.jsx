import { useState } from 'react';
import { api } from './api.js';
import { CATEGORIES } from './constants.js';

const EMPTY = { title: '', room: '', category: CATEGORIES[0], description: '' };

export default function ComplaintForm({ onCreated }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await api('', { method: 'POST', body: JSON.stringify(form) });
      setForm(EMPTY);
      onCreated();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <h2>Raise a complaint</h2>
      <input name="title" placeholder="Title" value={form.title} onChange={update}
        required minLength={3} maxLength={100} />
      <input name="room" placeholder="Room number" value={form.room} onChange={update}
        required maxLength={20} />
      <select name="category" value={form.category} onChange={update}>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <textarea name="description" placeholder="Describe the problem" value={form.description}
        onChange={update} required minLength={10} maxLength={500} />
      {error && <p className="error">{error}</p>}
      <button disabled={saving}>{saving ? 'Saving...' : 'Submit'}</button>
    </form>
  );
}
