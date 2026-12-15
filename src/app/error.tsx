"use client";

/* Shown if a page fails, for example when the blog database is unreachable. */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="main" className="section">
      <div className="wrap nf">
        <h1 className="h2 nf__h">This page did not load.</h1>
        <p className="lead nf__lead">The problem is on our side. Try again, or head back to the homepage.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
          <button type="button" className="btn btn--brand" onClick={reset}>
            Try again
          </button>
          <a href="/" className="btn btn--ghost">
            Go to homepage
          </a>
        </div>
      </div>
    </main>
  );
}
