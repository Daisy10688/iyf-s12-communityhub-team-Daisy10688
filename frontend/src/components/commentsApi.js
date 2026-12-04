const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function toComment(raw) {
  return {
    id: raw._id,
    author: raw.author?.name || "Unknown",
    content: raw.content,
    createdAt: raw.createdAt,
  };
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.message || "Request failed");
  }
  return body.data;
}

export async function getComments(postId) {
  const data = await request(`/posts/${postId}/comments`);
  return data.map(toComment);
}

export async function createComment(postId, content, token) {
  const data = await request(`/posts/${postId}/comments`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ content }),
  });
  return toComment(data);
}