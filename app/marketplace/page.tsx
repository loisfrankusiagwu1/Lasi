const categories = ["All produce", "Grains", "Roots & tubers", "Oilseeds", "Vegetables"];

const examples = [
  { name: "Maize", category: "Grains", location: "Kaduna State", note: "Sample produce listing", symbol: "🌽" },
  { name: "Soybeans", category: "Oilseeds", location: "Benue State", note: "Sample produce listing", symbol: "🫘" },
  { name: "Cassava", category: "Roots & tubers", location: "Ogun State", note: "Sample produce listing", symbol: "🌱" },
  { name: "Rice", category: "Grains", location: "Kebbi State", note: "Sample produce listing", symbol: "🌾" },
  { name: "Tomatoes", category: "Vegetables", location: "Plateau State", note: "Sample produce listing", symbol: "🍅" },
  { name: "Yam", category: "Roots & tubers", location: "Nasarawa State", note: "Sample produce listing", symbol: "🥔" },
];

export default function MarketplacePage() {
  return (
    <main className="inner-page">
      <header className="site-header inner-header">
        <a className="brand" href="/"><span className="brand-mark">✳</span><span className="brand-copy"><strong>LASI</strong><small>LOIVORA AGRICULTURAL SUPER INTELLIGENCE</small></span></a>
        <nav className="desktop-nav"><a href="/">Home</a><a href="/marketplace">Marketplace</a><a href="/#about">About LASI</a></nav>
        <div className="header-actions"><a className="login-link" href="/login">Log in</a><a className="button button-small button-purple" href="/register">Create account ↗</a></div>
      </header>
      <section className="marketplace-hero">
        <p className="eyebrow">THE LASI MARKETPLACE</p>
        <h1>Good connections<br/><span>start with good produce.</span></h1>
        <p>Explore the agricultural marketplace LASI is building to bring farmers and buyers closer together.</p>
        <div className="marketplace-search">
          <span>⌕</span><input aria-label="Search produce" placeholder="Search crops or produce (preview only)" disabled/><button disabled>Search</button>
        </div>
        <div className="sample-notice">PREVIEW CONTENT — THESE ARE EXAMPLES, NOT VERIFIED LIVE OFFERS.</div>
      </section>
      <section className="marketplace-content">
        <div className="marketplace-title"><div><p className="eyebrow">EXPLORE PRODUCE</p><h2>Marketplace preview</h2></div><span>6 example categories & listings</span></div>
        <div className="category-row">{categories.map((c, i) => <span className={i === 0 ? "category-pill active" : "category-pill"} key={c}>{c}</span>)}</div>
        <div className="marketplace-grid">{examples.map((item) => <article className="market-card" key={item.name}><div className="market-card-art"><span>{item.symbol}</span><small>{item.category}</small></div><div className="market-card-body"><h3>{item.name}</h3><p>⌖ {item.location}</p><small>{item.note}</small><a href="/register?role=buyer">Create a buyer account to enquire ↗</a></div></article>)}</div>
        <div className="marketplace-cta"><div><h2>Looking to buy or sell?</h2><p>Create an account to be part of the LASI agricultural community.</p></div><div><a className="button button-green" href="/register?role=farmer">Join as a farmer ↗</a><a className="button button-outline" href="/register?role=buyer">Join as a buyer ↗</a></div></div>
      </section>
      <footer className="site-footer"><a className="brand footer-brand" href="/"><span className="brand-mark">✳</span><span className="brand-copy"><strong>LASI</strong><small>BY LOIVORA</small></span></a><p>Intelligence for a more connected agricultural future.</p><span className="copyright">© 2027 LASI. A Loivora venture.</span></footer>
    </main>
  );
}
