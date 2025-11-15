// components/Features.jsx
export default function Features() {
    const items = [
      {
        icon: "⚡",
        title: "Fast by default",
        text: "Next.js optimizes your pages automatically with static generation and server-side rendering.",
      },
      {
        icon: "🎯",
        title: "Developer friendly",
        text: "Enjoy file-based routing, API routes, and hot reloading for a smooth DX.",
      },
      {
        icon: "📱",
        title: "Responsive design",
        text: "This layout is responsive out of the box, ready for mobile, tablet, and desktop.",
      },
      {
        icon: "🔍",
        title: "SEO optimized",
        text: "Use metadata, semantic HTML, and fast performance to rank better in search engines.",
      },
      {
        icon: "🧱",
        title: "Modular components",
        text: "Split your UI into small components you can reuse throughout your project.",
      },
      {
        icon: "☁️",
        title: "Ready to deploy",
        text: "Deploy easily to Vercel or any Node-friendly hosting provider.",
      },
    ];
  
    return (
      <section className="section features" id="features">
        <div className="section-inner">
          <header className="section-header">
            <p className="section-eyebrow">Why Next.js</p>
            <h2 className="section-title">Everything you need for a modern web app.</h2>
            <p className="section-subtitle">
              Use this page as a starting point. Replace the copy, tweak the colors, and plug in your own
              backend or APIs.
            </p>
          </header>
  
          <div className="features-grid">
            {items.map((item) => (
              <article key={item.title} className="feature-card">
                <div className="feature-icon">{item.icon}</div>
                <h3 className="feature-title">{item.title}</h3>
                <p className="feature-text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }
  