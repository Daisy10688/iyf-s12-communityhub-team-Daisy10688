const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const headers = (token) => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${token}`,
});

export async function getProfile(token) {
  const res = await fetch(`${API_URL}/users/me`, { headers: headers(token) });
  if (!res.ok) throw new Error((await res.json()).message || 'Could not load profile');
  return res.json();
}

export async function updateProfile(token, data) {
  const res = await fetch(`${API_URL}/users/me`, {
    method: 'PATCH',
    headers: headers(token),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error((await res.json()).message || 'Could not update profile');
  return res.json();
}