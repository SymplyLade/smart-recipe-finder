import { FaArrowRight } from "react-icons/fa";
import logo from "../assets/recipe-logo.svg";
import { useTheme } from "../context/ThemeContext";

const landingImages = {
  hero: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=80",
  pot: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
  plate: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
};

export default function LandingPage({ onStart, onNavigate }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: isDark ? "linear-gradient(180deg, #0b1220 0%, #0f172a 100%)" : "linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)",
        padding: 0,
        fontFamily: "'Merriweather', Georgia, serif",
      }}
    >
      <style>{`
        .landing-wrap { width: 100%; margin: 0; }
        .landing-card {
          background: ${isDark ? "#111827" : "#ffffff"};
          border: 0;
          border-radius: 0;
          box-shadow: none;
          overflow: hidden;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .landing-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 1.25rem;
          border-bottom: 1px solid ${isDark ? "#1f2937" : "#e2e8f0"};
        }
        .landing-main {
          padding: 1.4rem;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 1.2rem;
          align-items: stretch;
          flex: 1;
        }
        .hero-photo {
          position: relative;
          border-radius: 14px;
          min-height: 190px;
          overflow: hidden;
          border: 1px solid ${isDark ? "#334155" : "#cbd5e1"};
          background-size: cover;
          background-position: center;
        }
        .hero-photo::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg, rgba(15, 23, 42, 0.5), rgba(15, 23, 42, 0.12));
        }
        .hero-copy {
          position: relative;
          z-index: 1;
          color: #fff;
          padding: 1rem;
          max-width: 74%;
        }
        .landing-title {
          margin: 0;
          color: ${isDark ? "#f8fafc" : "#0f172a"};
          font-size: clamp(1.8rem, 4.2vw, 2.7rem);
          line-height: 1.08;
          letter-spacing: -0.6px;
        }
        .landing-sub {
          margin: 0.9rem 0 1.15rem;
          color: ${isDark ? "#cbd5e1" : "#475569"};
          line-height: 1.66;
          font-size: 0.95rem;
        }
        .landing-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .btn-primary,
        .btn-secondary {
          border-radius: 11px;
          padding: 0.72rem 0.95rem;
          font-family: inherit;
          font-size: 0.86rem;
          font-weight: 700;
          cursor: pointer;
          transition: 0.2s ease;
        }
        .btn-primary {
          background: #ea580c;
          border: 1px solid #ea580c;
          color: #fff;
        }
        .btn-primary:hover {
          background: #c2410c;
          border-color: #c2410c;
        }
        .btn-secondary {
          background: ${isDark ? "#111827" : "#fff"};
          border: 1px solid ${isDark ? "#475569" : "#cbd5e1"};
          color: ${isDark ? "#e2e8f0" : "#334155"};
        }
        .btn-secondary:hover {
          background: ${isDark ? "#1f2937" : "#f8fafc"};
          border-color: ${isDark ? "#64748b" : "#94a3b8"};
        }
        .media-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.9rem;
          margin-top: 0.95rem;
        }
        .media-item {
          min-height: 128px;
          border-radius: 12px;
          border: 1px solid ${isDark ? "#334155" : "#d1d9e6"};
          overflow: hidden;
          background-size: cover;
          background-position: center;
        }
        .media-item.tall {
          grid-column: span 2;
          min-height: 160px;
        }
        .landing-foot {
          border-top: 1px solid ${isDark ? "#1f2937" : "#e2e8f0"};
          padding: 0.85rem 1.2rem;
          font-size: 0.72rem;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          color: ${isDark ? "#94a3b8" : "#64748b"};
        }
        @media (max-width: 900px) {
          .landing-main {
            grid-template-columns: 1fr;
            padding: 1.2rem;
            gap: 1rem;
          }
          .hero-copy { max-width: 100%; }
        }
        @media (max-width: 640px) {
          .landing-card {
            min-height: 100vh;
            border-radius: 0;
          }
          .landing-head { padding: 0.8rem 0.9rem; }
          .landing-actions { flex-direction: column; }
          .btn-primary, .btn-secondary { width: 100%; }
          .media-grid { grid-template-columns: 1fr; }
          .media-item.tall { grid-column: span 1; min-height: 140px; }
        }
      `}</style>

      <div className="landing-wrap">
        <section className="landing-card">
          <div className="landing-head">
            <img src={logo} alt="LNC (LADENUTRICARE) logo" style={{ height: 30, width: "auto" }} />
            {onNavigate && (
              <button className="btn-secondary" onClick={() => onNavigate("about")}>
                About
              </button>
            )}
          </div>

          <div className="landing-main">
            <div>
              <div className="hero-photo" style={{ backgroundImage: `url(${landingImages.hero})` }}>
                <div className="hero-copy">
                  Fresh pots, plated meals, and practical recipes for every day.
                </div>
              </div>
              <h1 className="landing-title">Cook smarter with recipes you can trust.</h1>
              <p className="landing-sub">
                Explore Nigerian, African, and international meal ideas with clear ingredients, practical steps, and
                helpful guidance designed for everyday cooking.
              </p>

              <div className="landing-actions">
                <button onClick={onStart} className="btn-primary">
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                    Open Recipe Assistant <FaArrowRight size={12} />
                  </span>
                </button>
                {onNavigate && (
                  <button onClick={() => onNavigate("login")} className="btn-secondary">
                    Login
                  </button>
                )}
                {onNavigate && (
                  <button onClick={() => onNavigate("signup")} className="btn-secondary">
                    Create Account
                  </button>
                )}
              </div>
            </div>

            <div>
              <div className="media-grid">
                <div className="media-item" style={{ backgroundImage: `url(${landingImages.pot})` }} />
                <div className="media-item" style={{ backgroundImage: `url(${landingImages.plate})` }} />
                <div className="media-item tall" style={{ backgroundImage: `url(${landingImages.hero})` }} />
              </div>
            </div>
          </div>

          <div className="landing-foot">Powered by LadeNutriCare</div>
        </section>
      </div>
    </div>
  );
}
