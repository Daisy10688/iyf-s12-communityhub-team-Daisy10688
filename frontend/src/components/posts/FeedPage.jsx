
import { useAuth } from "../../context/AuthContext";
import { useState, useEffect } from "react";
import {
  getPosts,
  createPost,
  updatePost,
  deletePost,
  togglePostLike,
} from "./postsApi";
import PostCard from "./PostCard";
import CreatePost from "./CreatePost";
import CommunityLayout from "./CommunityLayout";

export default function FeedPage() {
  const { user } = useAuth();
  const userId = user?._id || user?.id;

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getPosts(userId)
      .then(setPosts)
      .catch(() => setError("Could not load posts."))
      .finally(() => setLoading(false));
  }, [userId]);

  const addPost = async (content, topic) => {
    try {
      const newPost = await createPost(content, topic, userId);

      setPosts((previous) => [
        { ...newPost, topic, author: user?.name || "You" },
        ...previous,
      ]);

      setError("");
    } catch {
      setError("Could not post, try again.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      setPosts((previous) => previous.filter((post) => post.id !== id));
    } catch {
      setError("Could not delete post.");
    }
  };

  const handleEdit = async (id, content) => {
    try {
      await updatePost(id, content, userId);

      setPosts((previous) =>
        previous.map((post) =>
          post.id === id ? { ...post, content } : post
        )
      );
    } catch {
      setError("Could not update post.");
    }
  };

  const handleToggleLike = async (post) => {
    try {
      const result = await togglePostLike(
        post.id,
        post.likedByMe,
        post.likesCount || 0
      );

      setPosts((previous) =>
        previous.map((item) =>
          item.id === post.id
            ? { ...item, ...result }
            : item
        )
      );

      setError("");
    } catch {
      setError("Could not update your reaction. Please try again.");
    }
  };

  return (
    <CommunityLayout>
      <div className="community-feed-content">
        <h2>Community Feed</h2>

        <CreatePost onPost={addPost} />

        {error && <p role="alert" style={{ color: "red" }}>{error}</p>}

        {loading && <p>Loading posts...</p>}

        {!loading && posts.length === 0 && (
          <p>No posts yet, be the first!</p>
        )}

        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUser={user?.name || "You"}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onToggleLike={handleToggleLike}
          />
        ))}
      </div>
    </CommunityLayout>
  );
}
