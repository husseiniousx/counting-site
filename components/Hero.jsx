// components/Hero.jsx
export default function Hero() {
    return (
      <section className="hero">
        <div className="hero-inner">
          <div>
            <div className="hero-badges">
              <span className="badge">Built with Next.js</span>
              <span className="badge">Modern UI</span>
            </div>
            <h1 className="hero-title">
              Launch your <span>Next.js</span> website in minutes.
            </h1>
            <p className="hero-subtitle">
              A clean, modern starter layout you can customize for your own SaaS, portfolio, landing page,
              or documentation site.
            </p>
  
            <div className="hero-actions">
              <button className="btn btn-primary">Get Started</button>
              <button className="btn btn-outline">View Code</button>
            </div>
  
            <div className="hero-meta">
              <span>
                <strong>Blazing fast</strong>
                Powered by React & Next.js
              </span>
              <span>
                <strong>SEO ready</strong>
                Optimized for search engines
              </span>
            </div>
          </div>
  
          <aside className="hero-card">
            <h3 className="hero-card-title">Live preview</h3>
            <p className="hero-card-subtitle">
              This is what a simple, production-ready layout can look like.
            </p>
  
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>0.2s</strong>
                First contentful paint
              </div>
              <div className="hero-stat">
                <strong>100</strong>
                Lighthouse performance
              </div>
              <div className="hero-stat">
                <strong>SEO</strong>
                Meta + semantic HTML
              </div>
              <div className="hero-stat">
                <strong>Responsive</strong>
                Looks great on any screen
              </div>
            </div>
  
            <p className="hero-tagline">
              Replace this text and sections with your own content to launch a polished site quickly.
            </p>
          </aside>
        </div>
      </section>
    );
  }
  