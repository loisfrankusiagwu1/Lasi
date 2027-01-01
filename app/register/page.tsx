"use client";

import { useEffect, useState } from "react";

export default function RegisterPage() {
  const [role, setRole] = useState<"farmer" | "buyer">("farmer");
  useEffect(() => {
    const selectedRole = new URLSearchParams(window.location.search).get("role");
    if (selectedRole === "buyer") setRole("buyer");
  }, []);
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="auth-page">
      <a className="auth-brand" href="/"><span className="brand-mark">✳</span><span><strong>LASI</strong><small>LOIVORA AGRICULTURAL SUPER INTELLIGENCE</small></span></a>
      <section className="auth-card">
        <p className="eyebrow">JOIN THE LASI COMMUNITY</p>
        <h1>Create your account.</h1>
        <p className="auth-intro">Choose how you want to use LASI. You can explore the platform as a farmer or a buyer.</p>
        <div className="role-switch" role="group" aria-label="Account type">
          <button type="button" className={role === "farmer" ? "role-option selected" : "role-option"} onClick={() => setRole("farmer")}>♧ <span>Farmer</span></button>
          <button type="button" className={role === "buyer" ? "role-option selected" : "role-option"} onClick={() => setRole("buyer")}>↗ <span>Buyer</span></button>
        </div>
        {submitted ? <div className="form-message"><strong>Registration preview only.</strong><p>Your form has not been sent or saved. Account creation will be activated when we connect the secure database.</p><button type="button" className="text-button" onClick={() => setSubmitted(false)}>Back to form</button></div> :
        <form className="auth-form" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
          <label>{role === "farmer" ? "Full name" : "Full name or business name"}<input required placeholder={role === "farmer" ? "Enter your full name" : "Enter your name or business"} /></label>
          <label>Email address<input type="email" required placeholder="you@example.com" /></label>
          <label>Phone number<input type="tel" required placeholder="+234" /></label>
          <label>State in Nigeria<input required placeholder="e.g. Kaduna" /></label>
          {role === "farmer" ? <><label>Farm name (optional)<input placeholder="Enter your farm name" /></label><label>Main crops or produce<input required placeholder="e.g. Maize, rice, cassava" /></label></> : <><label>Buyer type<select defaultValue=""><option value="" disabled>Select buyer type</option><option>Individual buyer</option><option>Trader or wholesaler</option><option>Processor or manufacturer</option><option>Retailer</option><option>Restaurant or hospitality</option><option>Other business</option></select></label><label>Produce you are interested in<input required placeholder="e.g. Maize, soybeans, rice" /></label></>}
          <button className="button button-green auth-submit" type="submit">Continue <span>↗</span></button>
          <p className="form-disclaimer">This is an early interface preview. Your details are not being collected or stored yet.</p>
        </form>}
        <p className="auth-switch">Already have an account? <a href="/login">Log in</a></p>
      </section>
      <p className="auth-footer">© 2027 LASI · A Loivora venture</p>
    </main>
  );
}
