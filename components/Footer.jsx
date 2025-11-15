// components/Footer.jsx
export default function Footer() {
    return (
      <footer className="footer">
        <div className="footer-inner">
          <span>© {new Date().getFullYear()} NextSite. Built with Next.js.</span>
          <div className="footer-links">
            <a href="https://nextjs.org" target="_blank" rel="noreferrer">
              Next.js
            </a>
            <a href="https://vercel.com" target="_blank" rel="noreferrer">
              Vercel
            </a>
          </div>
        </div>
      </footer>
    );
  }
  