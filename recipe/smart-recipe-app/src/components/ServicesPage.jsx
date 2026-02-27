import { useTheme } from "../context/ThemeContext";

export default function ServicesPage({ onNavigate }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const services = [
    {
      title: "Regional Recipe Discovery",
      text: "Browse recipes across Nigerian, African, and international categories with structured organization.",
    },
    {
      title: "AI Recipe Generation",
      text: "Generate practical recipes with clear ingredients, measurements, and step-by-step cooking instructions.",
    },
    {
      title: "Smart Cooking Tools",
      text: "Use favorites, voice input, and read-aloud responses for a smoother hands-on cooking workflow.",
    },
  ];

  return (
    <div style={{ minHeight: "100vh", background: isDark ? "#0b1220" : "#f3f6fb", padding: "2rem 1rem", fontFamily: "'Merriweather', Georgia, serif" }}>
      <style>{`
        .services-wrap { max-width: 980px; margin: 0 auto; }
        .services-card {
          background: ${isDark ? "#111827" : "#fff"};
          border: 1px solid ${isDark ? "#334155" : "#dbe3ee"};
          border-radius: 16px;
          box-shadow: 0 18px 40px rgba(15,23,42,0.07);
          overflow: hidden;
        }
        .services-header {
          padding: 1.2rem 1.3rem;
          border-bottom: 1px solid ${isDark ? "#1f2937" : "#e2e8f0"};
          background: ${isDark ? "linear-gradient(180deg, #111827, #0f172a)" : "linear-gradient(180deg, #ffffff, #f8fafc)"};
        }
        .services-title {
          margin: 0;
          font-size: clamp(1.5rem, 3.5vw, 2rem);
          color: ${isDark ? "#f8fafc" : "#0f172a"};
          line-height: 1.2;
        }
        .services-sub {
          margin: 0.6rem 0 0;
          color: ${isDark ? "#cbd5e1" : "#475569"};
          font-size: 0.95rem;
          line-height: 1.7;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.9rem;
          padding: 1.1rem 1.3rem 1.3rem;
        }
        .service-item {
          border: 1px solid ${isDark ? "#334155" : "#e2e8f0"};
          border-radius: 12px;
          padding: 0.9rem;
          background: ${isDark ? "#0f172a" : "#f8fafc"};
        }
        .service-item h3 {
          margin: 0 0 0.45rem;
          color: ${isDark ? "#f8fafc" : "#0f172a"};
          font-size: 0.95rem;
        }
        .service-item p {
          margin: 0;
          color: ${isDark ? "#cbd5e1" : "#475569"};
          line-height: 1.65;
          font-size: 0.86rem;
        }
        .services-actions {
          border-top: 1px solid ${isDark ? "#1f2937" : "#e2e8f0"};
          padding: 1rem 1.3rem;
          display: flex;
          gap: 0.7rem;
          flex-wrap: wrap;
          justify-content: flex-end;
          background: ${isDark ? "#111827" : "#fff"};
        }
        .btn-primary,
        .btn-secondary {
          border-radius: 10px;
          padding: 0.74rem 0.95rem;
          font-family: inherit;
          font-size: 0.88rem;
          font-weight: 700;
          cursor: pointer;
        }
        .btn-primary {
          background: #1d4ed8;
          border: 1px solid #1d4ed8;
          color: #fff;
        }
        .btn-primary:hover {
          background: #1e40af;
          border-color: #1e40af;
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
        @media (max-width: 900px) {
          .services-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .services-actions { justify-content: stretch; }
          .services-actions button { width: 100%; }
        }
      `}</style>

      <div className="services-wrap">
        <section className="services-card">
          <div className="services-header">
            <h1 className="services-title">Our Services</h1>
            <p className="services-sub">
              Here is what Smart Recipe Finder offers. To continue, please sign in or create an account.
            </p>
          </div>

          <div className="services-grid">
            {services.map((s) => (
              <article key={s.title} className="service-item">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>

          <div className="services-actions">
            <button className="btn-secondary" onClick={() => onNavigate("landing")}>
              Back
            </button>
            <button className="btn-secondary" onClick={() => onNavigate("login")}>
              Login
            </button>
            <button className="btn-primary" onClick={() => onNavigate("signup")}>
              Create Account
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
