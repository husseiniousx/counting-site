// components/CTA.jsx
export default function CTA() {
    return (
      <section className="section cta" id="cta">
        <div className="section-inner">
          <div className="cta-box">
            <h2 className="cta-title">Ready to build your own Next.js site?</h2>
            <p className="cta-text">
              Duplicate this structure, change the colors and text, and connect it to your real product
              or project. You now have a clean foundation to start from.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap" }}>
              <button className="btn btn-primary">Start now</button>
              <button
                className="btn btn-outline"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.open("https://nextjs.org/learn", "_blank");
                  }
                }}
              >
                Learn Next.js
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }
  