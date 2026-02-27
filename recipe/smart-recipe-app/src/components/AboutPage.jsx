import logo from "../assets/recipe-logo.svg";
import heroImage from "../assets/hero-recipe.svg";
import { useTheme } from "../context/ThemeContext";

export default function AboutPage({ onNavigate }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <div style={{ minHeight: "100vh", background: isDark ? "#0b1220" : "#f3f6fb", padding: "2rem 1rem", fontFamily: "'Merriweather', Georgia, serif" }}>
      <style>{`
        .about-wrap { max-width: 1040px; margin: 0 auto; }
        .about-card {
          background: ${isDark ? "#111827" : "#fff"};
          border: 1px solid ${isDark ? "#334155" : "#dbe3ee"};
          border-radius: 16px;
          box-shadow: 0 18px 40px rgba(15,23,42,0.07);
          overflow: hidden;
        }
        .about-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.25rem;
          border-bottom: 1px solid ${isDark ? "#1f2937" : "#e2e8f0"};
        }
        .about-body {
          padding: 1.4rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.3rem;
          align-items: start;
        }
        .about-title {
          margin: 0;
          color: ${isDark ? "#f8fafc" : "#0f172a"};
          font-size: 1.6rem;
          line-height: 1.2;
        }
        .about-text {
          color: ${isDark ? "#cbd5e1" : "#475569"};
          line-height: 1.75;
          font-size: 0.95rem;
          margin: 0.9rem 0 0;
        }
        .about-btn {
          border: 1px solid ${isDark ? "#475569" : "#cbd5e1"};
          background: ${isDark ? "#111827" : "#fff"};
          color: ${isDark ? "#e2e8f0" : "#334155"};
          border-radius: 10px;
          font-family: inherit;
          font-weight: 700;
          font-size: 0.84rem;
          padding: 0.62rem 0.92rem;
          cursor: pointer;
        }
        .about-btn:hover {
          border-color: ${isDark ? "#64748b" : "#94a3b8"};
          background: ${isDark ? "#1f2937" : "#f8fafc"};
        }
        .about-list {
          margin: 0.9rem 0 0;
          color: ${isDark ? "#cbd5e1" : "#475569"};
          font-size: 0.92rem;
          line-height: 1.7;
          padding-left: 1.1rem;
        }
        .about-img {
          width: 100%;
          border-radius: 12px;
          border: 1px solid ${isDark ? "#334155" : "#e2e8f0"};
          display: block;
        }
        @media (max-width: 900px) {
          .about-body { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="about-wrap">
        <section className="about-card">
          <div className="about-head">
            <img src={logo} alt="LNC (LADENUTRICARE) logo" style={{ height: 30, width: "auto" }} />
            <button className="about-btn" onClick={() => onNavigate("landing")}>Back to Home</button>
          </div>

          <div className="about-body">
            <div>
              <h1 className="about-title">About Smart Recipe Finder</h1>
              <p className="about-text">
                Smart Recipe Finder helps you discover and generate recipes across Nigerian, African, and international
                categories. It is built to provide practical ingredient lists, clear cooking steps, and a simple user
                experience for everyday meal planning.
              </p>
              <ul className="about-list">
                <li>Regional recipe categories aligned to your structure</li>
                <li>AI-assisted recipe generation with clear steps</li>
                <li>Favorites, voice input, and read-aloud support</li>
              </ul>
            </div>
            <div>
              <img className="about-img" src={heroImage} alt="Recipe assistant preview" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
