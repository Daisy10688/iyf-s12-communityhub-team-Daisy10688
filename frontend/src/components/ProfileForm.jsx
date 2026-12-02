import { useState, useEffect } from 'react';

export default function ProfileForm({ profile, onSave, saving }) {
  const [form, setForm] = useState(profile);
  useEffect(() => setForm(profile), [profile]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); onSave(form); };

  return (
    <form onSubmit={submit}>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" value={form.name} onChange={change} required />

      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" value={form.email} onChange={change} required />

      <label htmlFor="motherhoodStatus">Motherhood status</label>
      <select id="motherhoodStatus" name="motherhoodStatus" value={form.motherhoodStatus || ''} onChange={change} required>
        <option value="" disabled>Select…</option>
        <option value="pregnant">Pregnant</option>
        <option value="new mother">New mother</option>
        <option value="experienced mother">Experienced mother</option>
        <option value="mother of older kids community">Mother of older kids community</option>
        <option value="angel mother">Angel mother</option>
      </select>

      <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
    </form>
  );
}