
import "./community.css";
import { TOPICS } from "./topics";
import { useState } from "react";
import { YourCommunities, DiscoverCommunities } from "./CommunityCards";


export default function CommunityLayout({ children, activeTopic, onTopicSelect }) {
  const [joined, setJoined] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("mamcare_joined") || "[]");
    } catch {
      return [];
    }
  });
  const toggleJoin = (c) => {
    const next = joined.includes(c) ? joined.filter((x) => x !== c) : [...joined, c];
    setJoined(next);
    try {
      localStorage.setItem("mamcare_joined", JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  };
  return (
    <div className="community-page">
      {/* Community welcome banner */}
      <section className="community-hero">
        <div className="community-hero__content">
          <p className="community-hero__eyebrow">
            <span></span>
            MAMACARE COMMUNITY
            <span></span>
          </p>

          <h1>A space to grow together 💗</h1>

          <p className="community-hero__description">
            Connect, share experiences, and support other mothers
            through every stage of motherhood.
          </p>

          <div className="community-hero__welcome">
            Every mother has a story. You belong here.
          </div>
        </div>

        <div
          className="community-hero__art"
          aria-hidden="true"
        >
          <div className="community-hero__circle"></div>
          <div className="community-hero__heart">♡</div>
          <div className="community-hero__mother">🤱🏽</div>
          <div className="community-hero__sparkle">✦</div>
        </div>
      </section>

      {/* Main three-column community layout */}
      <div className="community-layout">
        <aside className="community-sidebar community-left">
          <section className="community-panel">
            <h2>Explore topics</h2>

            <nav className="community-categories">
              {TOPICS.map((category) => (
                <button key={category} type="button" onClick={() => onTopicSelect?.(category)} className={activeTopic === category ? "is-active" : ""}>
                  {category}
                </button>
              ))}
            </nav>
          </section>

          <section className="community-panel">
            <h2>Your communities</h2>
            <YourCommunities joined={joined} onView={(c) => onTopicSelect?.(c)} />
          </section>
        </aside>

        <main className="community-feed">
          {children}
        </main>

        <aside className="community-sidebar community-right">
          <section className="community-panel">
            <h2>Suggested mothers</h2>
            <p>Meet mothers who share your journey.</p>
          </section>

          <section className="community-panel">
            <h2>Trending discussions</h2>
            <p>Popular conversations will appear here.</p>
          </section>

          <section className="community-panel">
            <h2>Discover communities</h2>
            <DiscoverCommunities joined={joined} onToggle={toggleJoin} onView={(c) => onTopicSelect?.(c)} />
          </section>
        </aside>
      </div>
    </div>
  );
}
