import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';
import { CATEGORIES, STATUSES } from './constants.js';
import ComplaintForm from './ComplaintForm.jsx';

export default function App() {
  const [complaints, setComplaints] = useState([]);
  const [filters, setFilters] = useState({ status: '', category: '' });
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setComplaints(await api(`?${new URLSearchParams(filters)}`));
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  // Run a change, reload the list, and show any error.
  async function change(path, options) {
    try {
      await api(path, options);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  const advance = (c) =>
    change(`/${c._id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: STATUSES[STATUSES.indexOf(c.status) + 1] }),
    });

  const remove = (c) => {
    if (window.confirm(`Delete "${c.title}"?`)) change(`/${c._id}`, { method: 'DELETE' });
  };

  const filterSelect = (name, label, options) => (
    <select value={filters[name]} onChange={(e) => setFilters({ ...filters, [name]: e.target.value })}>
      <option value="">{label}</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );

  return (
    <main>
      <h1>Hostel Complaint Tracker</h1>
      <ComplaintForm onCreated={load} />

      <div className="row">
        {filterSelect('status', 'All statuses', STATUSES)}
        {filterSelect('category', 'All categories', CATEGORIES)}
      </div>

      {error && <p className="error">{error}</p>}
      {!error && complaints.length === 0 && <p>No complaints found.</p>}

      {complaints.map((c) => (
        <article key={c._id}>
          <h3>{c.title}</h3>
          <small>
            Room {c.room} · {c.category} · {c.status} · {new Date(c.createdAt).toLocaleDateString()}
          </small>
          <p>{c.description}</p>
          <div className="row">
            {c.status !== 'Resolved' && (
              <button onClick={() => advance(c)}>
                Mark {STATUSES[STATUSES.indexOf(c.status) + 1]}
              </button>
            )}
            <button className="secondary" onClick={() => remove(c)}>Delete</button>
          </div>
        </article>
      ))}
    </main>
  );
}
