"use client";

export default function GlobalError({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "1.5rem", background: "#f2f0e8", color: "#1f2933", fontFamily: "Arial, sans-serif" }}>
          <section data-global-error="true" style={{ maxWidth: "34rem", border: "1px solid #b8bec8", background: "#fffefa", padding: "2rem", textAlign: "center" }}>
            <p style={{ color: "#46505a", fontSize: ".75rem", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>Temporary problem</p>
            <h1 style={{ color: "#1f2933" }}>That page did not load.</h1>
            <p>Try loading the page again. If the problem continues, come back after the site recovers.</p>
            <p style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: ".75rem", marginTop: "1.5rem" }}>
              <button type="button" onClick={() => unstable_retry()}>Try again</button>
            </p>
          </section>
        </main>
      </body>
    </html>
  );
}
