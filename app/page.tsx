// app/page.tsx
'use client';

import React, { useState } from 'react';

export default function HomePage() {
  const [count, setCount] = useState(0);

  const handlePrimaryClick = () => {
    alert('Welcome to my Next.js website! 🚀');
  };

  const handleCounterClick = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        margin: 0,
        padding: '0 1.5rem',
        background: 'radial-gradient(circle at top, #1f2937 0, #020617 60%)',
        color: '#e5e7eb',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* HEADER */}
      <header
        style={{
          width: '100%',
          maxWidth: '960px',
          padding: '1.5rem 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ fontWeight: 700, fontSize: '1.25rem', letterSpacing: '0.08em' }}>
          My<span style={{ color: '#38bdf8' }}>Next</span>Site
        </div>
        <nav style={{ display: 'flex', gap: '1.5rem', fontSize: '0.95rem' }}>
          <a href="#features" style={{ textDecoration: 'none', color: '#e5e7eb' }}>Features</a>
          <a href="#about" style={{ textDecoration: 'none', color: '#e5e7eb' }}>About</a>
          <a href="#contact" style={{ textDecoration: 'none', color: '#e5e7eb' }}>Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section
        style={{
          width: '100%',
          maxWidth: '960px',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
          gap: '2rem',
          alignItems: 'center',
          padding: '3rem 0',
        }}
      >
        <div>
          <h1
            style={{
              fontSize: 'clamp(2.4rem, 4vw, 3.2rem)',
              marginBottom: '1.2rem',
              lineHeight: 1.1,
            }}
          >
            Simple <span style={{ color: '#38bdf8' }}>Next.js</span> Website
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#9ca3af', marginBottom: '1.8rem' }}>
            This page is built with Next.js App Router and works as a client component,
            so all buttons and interactions work without server-component errors.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={handlePrimaryClick}
              style={{
                padding: '0.8rem 1.6rem',
                borderRadius: '999px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.95rem',
                background:
                  'linear-gradient(135deg, #0ea5e9 0%, #22c55e 50%, #a855f7 100%)',
                color: '#0b1120',
              }}
            >
              Show Welcome Message
            </button>

            <button
              onClick={handleCounterClick}
              style={{
                padding: '0.8rem 1.6rem',
                borderRadius: '999px',
                border: '1px solid #4b5563',
                background: 'transparent',
                color: '#e5e7eb',
                cursor: 'pointer',
                fontWeight: 500,
                fontSize: '0.95rem',
              }}
            >
              Click Counter: {count}
            </button>
          </div>
        </div>

        <div
          style={{
            borderRadius: '1.5rem',
            border: '1px solid #1f2937',
            background:
              'radial-gradient(circle at top left, rgba(56,189,248,0.14), transparent 55%), #020617',
            padding: '1.5rem',
            boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
          }}
        >
          <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Quick Info</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.95rem' }}>
            <li style={{ marginBottom: '0.6rem' }}>✅ Next.js App Router</li>
            <li style={{ marginBottom: '0.6rem' }}>✅ Client component for interactivity</li>
            <li style={{ marginBottom: '0.6rem' }}>✅ No “event handlers cannot be passed” error</li>
          </ul>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        style={{
          width: '100%',
          maxWidth: '960px',
          paddingBottom: '3rem',
        }}
      >
        <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>Features</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
          }}
        >
          <FeatureCard title="Fast" text="Built with Next.js for great performance." />
          <FeatureCard title="Modern" text="Uses React and TypeScript (page.tsx)." />
          <FeatureCard title="Simple" text="Easy structure you can extend for your project." />
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        style={{
          width: '100%',
          maxWidth: '960px',
          paddingBottom: '3rem',
        }}
      >
        <h2 style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>About this demo</h2>
        <p style={{ color: '#9ca3af', fontSize: '0.98rem' }}>
          You can now edit this file <code>app/page.tsx</code> and build your own layout.
          Add more sections, components, and styles – the important part is that interactive
          elements live inside client components (with <code>'use client'</code> at the top).
        </p>
      </section>

      {/* CONTACT / FOOTER */}
      <section
        id="contact"
        style={{
          width: '100%',
          maxWidth: '960px',
          paddingBottom: '2rem',
        }}
      >
        <h2 style={{ fontSize: '1.6rem', marginBottom: '0.8rem' }}>Contact</h2>
        <p style={{ color: '#9ca3af', fontSize: '0.98rem', marginBottom: '0.5rem' }}>
          Replace this section with your own contact information or a form.
        </p>
      </section>

      <footer
        style={{
          width: '100%',
          maxWidth: '960px',
          borderTop: '1px solid #1f2937',
          padding: '1rem 0 2rem',
          fontSize: '0.85rem',
          color: '#6b7280',
          textAlign: 'center',
        }}
      >
        © {new Date().getFullYear()} My Next.js Website
      </footer>
    </main>
  );
}

type FeatureCardProps = {
  title: string;
  text: string;
};

function FeatureCard({ title, text }: FeatureCardProps) {
  return (
    <div
      style={{
        borderRadius: '1rem',
        border: '1px solid #1f2937',
        padding: '1.2rem',
        background:
          'radial-gradient(circle at top left, rgba(56,189,248,0.10), transparent 55%), #020617',
      }}
    >
      <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>{title}</h3>
      <p style={{ color: '#9ca3af', fontSize: '0.95rem' }}>{text}</p>
    </div>
  );
}
