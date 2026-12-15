"use client";

export default function RootError({
  unstable_retry,
}: {
  unstable_retry: () => void;
}) {
  return (
    <main
      data-root-error="true"
      style={{ minHeight: "70vh", display: "grid", placeItems: "center", padding: "3rem 1rem", background: "#f2f0e8", color: "#1f2933", fontFamily: "Arial, sans-serif" }}
    >
      <section style={{ maxWidth: "34rem", border: "1px solid #b8bec8", background: "#fffefa", padding: "2rem", textAlign: "center" }}>
        <p style={{ color: "#46505a", fontSize: ".75rem", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>Temporary problem</p>
        <h1 style={{ marginTop: ".5rem", color: "#1f2933", fontSize: "1.875rem" }}>That page did not load.</h1>
        <p style={{ marginTop: ".75rem", color: "#46505a" }}>Try again after the site recovers.</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: ".75rem", marginTop: "1.5rem" }}>
          <button type="button" onClick={() => unstable_retry()}>Try again</button>
        </div>
      </section>
    </main>
  );
}
