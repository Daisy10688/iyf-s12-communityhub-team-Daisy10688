import CommentSection from "../CommentSection";
function timeAgo(dateString) {
  const seconds = Math.floor((Date.now() - new Date(dateString)) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}

export default function PostCard({ post, currentUser, onDelete, onEdit }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        background: "#fff",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "#d6336c",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
          }}
        >
          {post.author.charAt(0).toUpperCase()}
        </div>
        <div>
          <strong>{post.author}</strong>
          <div style={{ fontSize: 12, color: "#777" }}>
            {timeAgo(post.createdAt)}
          </div>
        </div>
      </div>
      {post.topic && (<span style={{ display: "inline-block", background: "#fde8f0", color: "#a61e4d", borderRadius: 12, padding: "2px 10px", fontSize: 12, marginTop: 8 }}>{post.topic}</span>)}
      <p style={{ overflowWrap: "anywhere" }}>{post.content}</p>
      {post.author === currentUser && (
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => { const t = prompt("Edit your post", post.content); if (t && t.trim()) onEdit(post.id, t.trim()); }}>Edit</button>
          <button onClick={() => onDelete(post.id)}>Delete</button>
        </div>
      )}
      <CommentSection postId={post.id} />
    </div>
  );
}
