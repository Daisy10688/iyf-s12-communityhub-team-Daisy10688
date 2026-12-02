import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getProfile, updateProfile } from '../services/profileService';
import ProfileForm from '../components/ProfileForm';

export default function Profile() {
  const { token } = useContext(AuthContext); // match Daisy's context shape
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProfile(token).then(setProfile).catch((e) => setError(e.message));
  }, [token]);

  const handleSave = async (data) => {
    setSaving(true);
    setError('');
    setMessage('');
    try {
      setProfile(await updateProfile(token, data));
      setMessage('Profile updated.');
    } catch (e) {
      setError(e.message);
    }
    setSaving(false);
  };

  if (error && !profile) return <p role="alert">{error}</p>;
  if (!profile) return <p>Loading…</p>;

  return (
    <main>
      <h1>My MamaCare profile</h1>
      {error && <p role="alert">{error}</p>}
      {message && <p role="status">{message}</p>}
      <ProfileForm profile={profile} onSave={handleSave} saving={saving} />
    </main>
  );
}