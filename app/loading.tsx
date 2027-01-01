export default function Loading() {
  return (
    <main className="loading-screen" aria-label="Loading LASI">
      <div className="loading-orbit loading-orbit-one" />
      <div className="loading-orbit loading-orbit-two" />
      <div className="loading-brand">
        <div className="loading-logo">
          <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 54V27" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
            <path d="M32 36C15 36 10 24 12 12c13 0 25 6 25 19" fill="currentColor"/>
            <path d="M32 27C32 12 43 7 55 9c0 13-6 24-23 24" fill="currentColor" opacity=".72"/>
          </svg>
        </div>
        <p className="loading-kicker">WELCOME TO</p>
        <h1>LASI</h1>
        <p className="loading-fullname">LOIVORA AGRICULTURAL<br/>SUPER INTELLIGENCE</p>
        <div className="loading-progress"><span /></div>
        <p className="loading-caption">Growing a smarter agricultural future</p>
      </div>
      <div className="loading-bottom">A LOIVORA VENTURE <span>✳</span> NIGERIA</div>
    </main>
  );
}
