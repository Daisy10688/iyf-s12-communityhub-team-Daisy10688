import { useState } from "react";
import { TOPICS } from "./topics";

const MAX = 500;

export default function CreatePost({ onPost }) {
  const [text, setText] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);

  const handleSubmit = () => {
    if (!text.trim()) return;
    onPost(text.trim(), topic);
    setText("");
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <select
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        style={{ marginBottom: 8, padding: 6 }}
      >
        {TOPICS.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, MAX))}
        placeholder="Share something with the community..."
        rows={3}
        style={{ width: "100%", padding: 8, boxSizing: "border-box" }}
      />
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={handleSubmit} disabled={!text.trim()}>
          Post
        </button>
        <small style={{ color: text.length >= MAX ? "red" : "#777" }}>
          {text.length}/{MAX}
        </small>
      </div>
    </div>
  );
}
