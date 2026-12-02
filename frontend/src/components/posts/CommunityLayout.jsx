
import "./community.css";

const categories = [
  "Pregnancy",
  "New Mothers",
  "Breastfeeding",
  "Baby Care",
  "Mental Wellness",
  "Parenting",
  "Experienced Mothers",
];

export default function CommunityLayout({ children }) {
  return (
    <div className="community-page">
      <div className="community-heading">
        <div>
          <p className="community-eyebrow">MAMACARE COMMUNITY</p>
          <h1>A space to grow together 💗</h1>
          <p>
            Connect, share experiences, and support other mothers
            through every stage of motherhood.
          </p>
        </div>
      </div>

      <div className="community-layout">
        <aside className="community-sidebar community-left">
          <section className="community-panel">
            <h2>Explore topics</h2>
            <nav className="community-categories">
              {categories.map((category) => (
                <button key={category} type="button">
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
