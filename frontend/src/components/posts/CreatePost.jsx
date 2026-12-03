
import { useState } from "react";
import { TOPICS } from "./topics";
import { useAuth } from "../../context/AuthContext";
import "./postStyles.css";

const MAX = 500;

export default function CreatePost({ onPost }) {
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);

  const handleSubmit = () => {
    if (!text.trim()) return;

    onPost(text.trim(), topic);
    setText("");
  };

  const name = user?.name || "You";
  const initial = name.charAt(0).toUpperCase();

  return (
    <section className="post-composer">
      <div className="post-composer__header">
        <div className="post-avatar">{initial}</div>
        <div>
          <strong>{name}</strong>
          <p>Share with your MamaCare community</p>
        </div>
      </div>

      <label className="post-composer__label" htmlFor="post-content">
        What's on your mind?
      </label>

      <textarea
        id="post-content"
        className="post-composer__textarea"
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, MAX))}
        placeholder="Share your experience, ask a question, or encourage another mother..."
        rows={4}
      />

      <div className="post-composer__footer">
        <div className="post-composer__options">
          <label htmlFor="post-topic">Topic</label>
          <select
            id="post-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            {TOPICS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="post-composer__submit">
          <span className={text.length >= MAX ? "limit-reached" : ""}>
            {text.length}/{MAX}
          </span>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!text.trim()}
          >
            Share post
          </button>
        </div>
      </div>
    </section>
  );
}
