export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: "40px 5vw" }}>
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/character/ul.svg" alt="" width={220} height={220} style={{ borderRadius: "50%", background: "var(--peach)" }} />
        <p className="eyebrow" style={{ marginTop: 26 }}>404</p>
        <h1 className="h2" style={{ margin: "0 auto 16px" }}>Hmm, this page doesn&apos;t <em>exist.</em></h1>
        <p style={{ color: "var(--muted)", marginBottom: 28 }}>Even I&apos;m looking around for it.</p>
        <a href="/" className="btn btn-primary">Back to home</a>
      </div>
    </main>
  );
}
