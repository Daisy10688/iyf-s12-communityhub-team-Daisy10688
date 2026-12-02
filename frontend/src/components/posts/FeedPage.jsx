import GroupTabs from "./GroupTabs";
import { useAuth } from "../../context/AuthContext";
import { useState, useEffect } from "react";
import { getPosts, createPost, updatePost, deletePost } from "./postsApi";
import PostCard from "./PostCard";
import CreatePost from "./CreatePost";

export default function FeedPage() {
  const { user } = useAuth();
  const [group, setGroup] = useState("General");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getPosts()
      .then(setPosts)
      .catch(() => setError("Could not load posts."))
      .finally(() => setLoading(false));
  }, []);

  const addPost = async (content, topic) => {
    try {
      const newPost = await createPost(content, topic);
      setPosts([{ ...newPost, topic, author: user?.name || "You" }, ...posts]);
      setError("");
    } catch {
      setError("Could not post, try again.");
    }
  };

  const handleDelete = async (id) => {
    await deletePost(id);
    setPosts(posts.filter((p) => p.id !== id));
  };

  const handleEdit = async (id, content) => {
    await updatePost(id, content);
    setPosts(posts.map((p) => (p.id === id ? { ...p, content } : p)));
  };

  const visiblePosts = group === "General" ? posts : posts.filter((p) => p.topic === group);
  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 16 }}>
      <h2>Community Feed</h2>
      <GroupTabs active={group} onChange={setGroup} />
      <CreatePost onPost={addPost} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading && <p>Loading posts...</p>}
      {!loading && posts.length === 0 && <p>No posts yet, be the first!</p>}
      {visiblePosts.map((post) => (
        <PostCard key={post.id} post={post} currentUser={user?.name || "You"} onDelete={handleDelete} onEdit={handleEdit} />
      ))}
    </div>
  );
}
