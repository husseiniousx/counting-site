// app/layout.js
export const metadata = {
    title: "Next.js Demo Website",
    description: "Simple landing page built with Next.js",
  };
  
  export default function RootLayout({ children }) {
    return (
      <html lang="en">
        <body style={{ margin: 0, fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
          {children}
        </body>
      </html>
    );
  }
