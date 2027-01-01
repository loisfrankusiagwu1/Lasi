const sampleListings = [
  { crop: "Fresh maize", location: "Kaduna State", detail: "Harvest-ready produce", tag: "Grains" },
  { crop: "Soybeans", location: "Benue State", detail: "Bulk supply enquiries welcome", tag: "Oilseeds" },
  { crop: "Cassava", location: "Ogun State", detail: "Fresh farm produce", tag: "Roots & tubers" },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none">
        <path d="M22 36V18" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M22 24C10 24 7 16 8 8c9 0 17 4 17 13" fill="currentColor" opacity=".95" />
        <path d="M22 18C22 8 29 5 37 6c0 9-4 16-15 16" fill="currentColor" opacity=".72" />
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="LASI home">
          <BrandMark />
          <span className="brand-copy">
            <strong>LASI</strong>
            <small>LOIVORA AGRICULTURAL SUPER INTELLIGENCE</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="/marketplace">Marketplace</a>
          <a href="#about">About LASI</a>
        </nav>
        <div className="header-actions">
          <a className="login-link" href="/login">Log in</a>
          <a className="button button-small button-purple" href="/register">Get started <span>↗</span></a>
        </div>
      </header>

      <section className="hero" id="about">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> INTELLIGENCE FOR A GROWING AFRICA</div>
          <h1>Growing agriculture.<br /><span>Connecting opportunity.</span></h1>
          <p className="hero-description">
            A smarter way for farmers and buyers to connect, discover opportunities
            and move agriculture forward.
          </p>
          <div className="hero-actions" id="account">
            <a className="button button-green" href="/register?role=farmer">I’m a farmer <span>↗</span></a>
            <a className="button button-outline" href="/register?role=buyer">I’m a buyer <span>↗</span></a>
          </div>
          <div className="hero-note"><span className="note-check">✓</span> Built to connect Nigeria’s agricultural community</div>
        </div>
        <div className="hero-visual" aria-label="Illustration of connected agricultural growth">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-card visual-card-top">
            <span className="mini-icon green-icon">↗</span>
            <span><strong>New opportunities</strong><small>Connections that move agriculture</small></span>
          </div>
          <div className="field-art">
            <div className="sun" />
            <div className="field-hill hill-back" />
            <div className="field-hill hill-front" />
            <div className="field-lines"><i /><i /><i /><i /><i /></div>
            <div className="plant plant-one"><b /><b /></div>
            <div className="plant plant-two"><b /><b /></div>
            <div className="plant plant-three"><b /><b /></div>
          </div>
          <div className="visual-card visual-card-bottom">
            <span className="mini-icon purple-icon">✳</span>
            <span><strong>Powered by intelligence</strong><small>People · Produce · Possibility</small></span>
          </div>
          <div className="visual-label">A NEW PERSPECTIVE ON AGRICULTURE</div>
        </div>
      </section>

      <section className="trust-strip" aria-label="LASI focus areas">
        <span>ONE CONNECTED AGRICULTURAL ECOSYSTEM</span>
        <div><b>01</b> Farmers</div>
        <div><b>02</b> Buyers</div>
        <div><b>03</b> Opportunities</div>
        <div><b>04</b> Intelligence</div>
      </section>

      <section className="section marketplace-section" id="marketplace">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE LASI MARKETPLACE</div>
            <h2>Discover what’s <span>growing.</span></h2>
            <p>A preview of the kinds of produce and connections the LASI marketplace is being built to support.</p>
          </div>
          <span className="preview-label">SAMPLE PREVIEW · NOT LIVE LISTINGS</span>
        </div>
        <div className="listing-grid">
          {sampleListings.map((item) => (
            <article className="listing-card" key={item.crop}>
              <div className="listing-art">
                <span className="listing-tag">{item.tag}</span>
                <span className="crop-symbol" aria-hidden="true">{item.crop === "Fresh maize" ? "🌽" : item.crop === "Soybeans" ? "🫘" : "🌱"}</span>
              </div>
              <div className="listing-info">
                <h3>{item.crop}</h3>
                <p className="listing-location">⌖ {item.location}</p>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section pathways-section" id="how-it-works">
        <div className="section-heading centered-heading">
          <div className="eyebrow">YOUR PLACE IN THE ECOSYSTEM</div>
          <h2>Different roles. <span>Shared growth.</span></h2>
          <p>Whether you grow produce or source it, LASI is being designed to give you a clear place to start.</p>
        </div>
        <div className="pathway-grid">
          <article className="pathway-card farmer-card" id="farmer">
            <div className="pathway-icon">♧</div>
            <p className="pathway-kicker">FOR FARMERS</p>
            <h3>Bring your farm<br />closer to opportunity.</h3>
            <p>Create a profile, showcase your produce and connect with people looking to buy.</p>
            <a href="/register?role=farmer">Explore the farmer experience <span>↗</span></a>
          </article>
          <article className="pathway-card buyer-card" id="buyer">
            <div className="pathway-icon">↗</div>
            <p className="pathway-kicker">FOR BUYERS</p>
            <h3>Find produce.<br />Build connections.</h3>
            <p>Discover agricultural supply, connect with farmers and manage your sourcing interests.</p>
            <a href="/register?role=buyer">Explore the buyer experience <span>↗</span></a>
          </article>
        </div>
      </section>

      <section className="closing-banner">
        <div className="closing-spark">✳</div>
        <div>
          <p className="eyebrow">THE FUTURE IS GROWING</p>
          <h2>Let’s move agriculture forward.</h2>
          <p>LASI — Loivora Agricultural Super Intelligence.</p>
        </div>
        <a className="button button-white" href="/register">Join the ecosystem <span>↗</span></a>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#">
          <BrandMark />
          <span className="brand-copy"><strong>LASI</strong><small>BY LOIVORA</small></span>
        </a>
        <p>Intelligence for a more connected agricultural future.</p>
        <span className="copyright">© 2027 LASI. A Loivora venture.</span>
      </footer>
    </main>
  );
}
