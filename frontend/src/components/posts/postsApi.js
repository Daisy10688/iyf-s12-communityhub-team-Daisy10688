
import { mockPosts } from "./mockPosts";

// Use backend posts by default; enable mock data only when explicitly requested.
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function toPost(p, userId) {
  const likes = Array.isArray(p.likes)
    ? p.likes.map((id) => String(id))
    : [];

  return {
    id: p._id || p.id,
    author: p.author?.name || p.author || "Unknown",
    topic: p.topic,
    content: p.content,
    createdAt: p.createdAt,
    likesCount: likes.length,
    likedByMe: Boolean(userId && likes.includes(String(userId))),
  };
}

async function request(path, options = {}) {
  const token = localStorage.getItem("mamcare_token");

  const res = await fetch(`${BASE_URL}/posts${path}`, {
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

export async function getPosts(userId) {
  if (USE_MOCK) {
    return mockPosts.map((post) => ({
      ...post,
      likesCount: post.likesCount || 0,
      likedByMe: post.likedByMe || false,
    }));
  }

  const body = await request("");
  return body.data.map((post) => toPost(post, userId));
}

export async function createPost(content, topic, userId) {
  if (USE_MOCK) {
    return {
      id: Date.now(),
      author: "You",
      topic,
      content,
      createdAt: new Date().toISOString(),
      likesCount: 0,
      likedByMe: false,
    };
  }

  const body = await request("", {
    method: "POST",
    body: JSON.stringify({ content, topic }),
  });

  return toPost(body.data, userId);
}

export async function updatePost(id, content, userId) {
  if (USE_MOCK) return { id, content };

  const body = await request(`/${id}`, {
    method: "PUT",
    body: JSON.stringify({ content }),
  });

  return toPost(body.data, userId);
}

export async function deletePost(id) {
  if (USE_MOCK) return id;

  await request(`/${id}`, { method: "DELETE" });
  return id;
}

export async function togglePostLike(id, likedByMe, likesCount) {
  if (USE_MOCK) {
    return {
      likesCount: Math.max(
        0,
        likesCount + (likedByMe ? -1 : 1)
      ),
      likedByMe: !likedByMe,
    };
  }

  const body = await request(`/${id}/like`, {
    method: likedByMe ? "DELETE" : "POST",
  });

  return {
    likesCount: body.data.likes?.length || 0,
    likedByMe: !likedByMe,
  };
}
