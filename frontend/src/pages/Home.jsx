import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import motherBabyIllustration from "../assets/mother-baby.svg";
import "../styles/home.css";

const benefits = [
  {
    number: "01",
    title: "Find your people",
    description: "Meet women who understand the questions, changes, and little wins that come with pregnancy and early motherhood.",
  },
  {
    number: "02",
    title: "Share at your own pace",
    description: "Start a conversation, ask the community a question, or simply read along when that is what you need.",
  },
  {
    number: "03",
    title: "Grow together",
    description: "Exchange experiences and helpful information in a welcoming space built around support and connection.",
  },
];

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <p className="home-eyebrow">A community for every step into motherhood</p>
          <h1 id="home-title">Motherhood is a journey. You don’t have to walk it alone.</h1>
          <p className="home-intro">
            MamaCare brings pregnant women and new mothers together to connect,
            share experiences, ask questions, and support one another through
            the changes of becoming a parent.
          </p>
          <div className="home-actions">
            <Link className="home-button home-button--primary" to={isAuthenticated ? "/feed" : "/register"}>
              {isAuthenticated ? "Visit the community" : "Join the community"}
            </Link>
            <a className="home-button home-button--quiet" href="#what-is-mamacare">
              Discover MamaCare <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="home-note">A welcoming space to listen, learn, and feel less alone.</p>
        </div>
        <div className="home-hero-art">
          <span className="home-art-orbit home-art-orbit--one" aria-hidden="true" />
          <span className="home-art-orbit home-art-orbit--two" aria-hidden="true" />
          <img src={motherBabyIllustration} alt="An illustration of a mother holding her baby" />
          <p className="home-art-caption">Care grows when we share it.</p>
        </div>
      </section>

      <section className="home-about" id="what-is-mamacare" aria-labelledby="about-title">
        <div>
          <p className="home-eyebrow">What is MamaCare?</p>
          <h2 id="about-title">A caring community, made for this chapter.</h2>
        </div>
        <p>
          Pregnancy and new motherhood can bring joy, uncertainty, and plenty of
          questions. MamaCare is a digital community where expectant mothers and
          new mothers can find connection, share what they are experiencing, and
          learn from one another in a supportive environment.
        </p>
      </section>

      <section className="home-benefits" aria-labelledby="benefits-title">
        <div className="home-section-heading">
          <p className="home-eyebrow">Here for one another</p>
          <h2 id="benefits-title">Support looks different for everyone.</h2>
          <p>Join in the way that feels right for you.</p>
        </div>
        <div className="home-benefit-grid">
          {benefits.map((benefit) => (
            <article className="home-benefit-card" key={benefit.number}>
              <span className="home-benefit-number">{benefit.number}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-invite" aria-labelledby="invite-title">
        <div>
          <p className="home-eyebrow">You belong here</p>
          <h2 id="invite-title">There’s room for your story.</h2>
          <p>Meet the MamaCare community and take the next step when you’re ready.</p>
        </div>
        <Link className="home-button home-button--light" to={isAuthenticated ? "/feed" : "/register"}>
          {isAuthenticated ? "Go to the community" : "Create your account"}
        </Link>
      </section>
    </div>
  );
}
