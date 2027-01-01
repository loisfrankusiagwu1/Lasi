export default function LoginPage() {
  return (
    <main className="auth-page">
      <a className="auth-brand" href="/"><span className="brand-mark">✳</span><span><strong>LASI</strong><small>LOIVORA AGRICULTURAL SUPER INTELLIGENCE</small></span></a>
      <section className="auth-card">
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Log in to LASI.</h1>
        <p className="auth-intro">Your agricultural connections, all in one place.</p>
        <div className="form-message"><strong>Login is not active yet.</strong><p>We’re building the secure account system. Once authentication is connected, farmers and buyers will be able to sign in here.</p></div>
        <a className="button button-green auth-submit" href="/register">Create an account <span>↗</span></a>
        <p className="auth-switch">Back to <a href="/">LASI homepage</a></p>
      </section>
      <p className="auth-footer">© 2027 LASI · A Loivora venture</p>
    </main>
  );
}
