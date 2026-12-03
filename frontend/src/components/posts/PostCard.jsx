import { useState } from "react";
import CommentSection from "../CommentSection";
import "./postStyles.css";

function timeAgo(dateString) {
  const seconds = Math.floor(
    (Date.now() - new Date(dateString)) / 1000
  );

  if (Number.isNaN(seconds) || seconds < 0) return "Just now";
  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  }

  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}

export default function PostCard({
  post,
  currentUser,
  onDelete,
  onEdit,
}) {
  const [showComments, setShowComments] = useState(false);

  const author = post.author || "Community member";
  const initial = author.charAt(0).toUpperCase();
  const commentsId = `post-comments-${post.id}`;

  const isOwner = author === currentUser;

  const handleEdit = () => {
    const updatedContent = prompt("Edit your post", post.content);

    if (updatedContent && updatedContent.trim()) {
      onEdit(post.id, updatedContent.trim());
    }
  };

  return (
    <article className="post-card">
      {/* Post header */}
      <div className="post-card__header">
        <div className="post-card__author">
          <div className="post-card__avatar">
            {initial}
          </div>

          <div className="post-card__author-info">
            <strong>{author}</strong>
            <span>{timeAgo(post.createdAt)}</span>
          </div>
        </div>

        {isOwner && (
          <div className="post-card__owner-actions">
            <button type="button" onClick={handleEdit}>
              Edit
            </button>

            <button
              type="button"
              className="post-card__delete"
              onClick={() => onDelete(post.id)}
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Topic */}
      {post.topic && (
        <span className="post-card__topic">
          {post.topic}
        </span>
      )}

      {/* Post content */}
      <p className="post-card__content">
        {post.content}
      </p>

      {/* Post actions */}
      <div className="post-card__actions">
        <button
          type="button"
          className={showComments ? "active" : ""}
          onClick={() => setShowComments((previous) => !previous)}
          aria-expanded={showComments}
          aria-controls={commentsId}
        >
          <span>💬</span>
          <span>
            {showComments ? "Hide comments" : "Comment"}
          </span>
        </button>
      </div>

      {/* Comments appear only after clicking Comment */}
      {showComments && (
        <div
          className="post-card__comments"
          id={commentsId}
        >
          <CommentSection postId={post.id} />
        </div>
      )}
    </article>
  );
}