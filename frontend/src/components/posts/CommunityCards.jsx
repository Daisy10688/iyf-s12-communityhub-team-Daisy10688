import { TOPICS } from "./topics";

const btn = {
  padding: "4px 12px",
  borderRadius: 14,
  border: "1px solid #d6336c",
  background: "#fff",
  color: "#d6336c",
  cursor: "pointer",
  fontSize: 13,
};
const btnOn = { ...btn, background: "#d6336c", color: "#fff" };
const list = { listStyle: "none", padding: 0, margin: 0 };

export function YourCommunities({ joined, onView }) {
  if (joined.length === 0) {
    return <p>Communities you join will appear here.</p>;
  }
  return (
    <ul style={list}>
      {joined.map((c) => (
        <li key={c} style={{ marginBottom: 6 }}>
          <button type="button" style={btn} onClick={() => onView(c)}>
            {c}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function DiscoverCommunities({ joined, onToggle, onView }) {
  return (
    <ul style={list}>
      {TOPICS.map((c) => (
        <li
          key={c}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 8,
            marginBottom: 8,
          }}
        >
          <span>{c}</span>
          <span style={{ display: "flex", gap: 6 }}>
            <button type="button" style={btn} onClick={() => onView(c)}>
              View
            </button>
            <button
              type="button"
              style={joined.includes(c) ? btnOn : btn}
              onClick={() => onToggle(c)}
            >
              {joined.includes(c) ? "Joined" : "Join"}
            </button>
          </span>
        </li>
      ))}
    </ul>
  );
}
