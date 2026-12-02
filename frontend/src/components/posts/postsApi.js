import { mockPosts } from "./mockPosts";

// Mock data is used unless VITE_USE_MOCK=false is set in frontend/.env
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

function toPost(p) {
  return {
    id: p._id,
    author: p.author?.name || "Unknown",
    topic: p.topic,
    content: p.content,
    createdAt: p.createdAt,
  };
}

async function request(path, options = {}) {
  const token = localStorage.getItem("mamacare_token");
  const res = await fetch(`${BASE_URL}/api/posts${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  const body = await res.json();
  if (!res.ok || !body.success) {
    throw new Error(body.message || "Request failed");
  }
  return body;
}

export async function getPosts() {
  if (USE_MOCK) return mockPosts;
  const body = await request("");
  return body.data.map(toPost);
}

export async function createPost(content, topic) {
  if (USE_MOCK) {
    return {
      id: Date.now(),
      author: "You",
      topic,
      content,
      createdAt: new Date().toISOString(),
    };
  }
  const body = await request("", {
    method: "POST",
    body: JSON.stringify({ content, topic }),
  });
  return toPost(body.data);
}

export async function updatePost(id, content) {
  if (USE_MOCK) return { id, content };
  const body = await request(`/${id}`, {
    method: "PUT",
    body: JSON.stringify({ content }),
  });
  return toPost(body.data);
}

export async function deletePost(id) {
  if (USE_MOCK) return id;
  await request(`/${id}`, { method: "DELETE" });
  return id;
}
