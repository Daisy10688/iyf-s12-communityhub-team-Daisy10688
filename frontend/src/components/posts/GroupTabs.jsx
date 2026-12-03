import { TOPICS } from "./topics";

const GROUPS = ["General", ...TOPICS];

export default function GroupTabs({ active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 16 }}>
      {GROUPS.map((g) => (
        <button
          key={g}
          onClick={() => onChange(g)}
          style={{
            padding: "6px 14px",
            borderRadius: 16,
            border: "1px solid #d6336c",
            background: active === g ? "#d6336c" : "#fff",
            color: active === g ? "#fff" : "#d6336c",
            whiteSpace: "nowrap",
            cursor: "pointer",
          }}
        >
          {g}
        </button>
      ))}
    </div>
  );
}
