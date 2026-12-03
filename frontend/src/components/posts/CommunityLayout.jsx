
import "./community.css";
import { TOPICS } from "./topics";


export default function CommunityLayout({ children, activeTopic, onTopicSelect }) {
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
            <p>Communities you join will appear here.</p>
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
            <p>Find a supportive community to join.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
