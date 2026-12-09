import { useState } from "react";

export default function FarmerSignup() {
  const [form, setForm] = useState({
    name: "", email: "", password: "",
    phone: "", county: "", farmName: "", produce: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setError("");
    console.log({ ...form, role: "farmer" }); // replaced by signup() later
  };

   return (
    <main className="auth">
      <div className="auth-card">
        <a href="/" className="mono">← Back to Mkulima</a>
        <h1 className="disp">Sell on Mkulima</h1>
        <p className="sub">Create your farmer account and reach buyers across Kenya.</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" onChange={handleChange} required />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" onChange={handleChange} required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" onChange={handleChange} required />
          </div>
          <div className="row">
            <div className="field">
              <label htmlFor="phone">Phone / WhatsApp</label>
              <input id="phone" name="phone" type="tel" placeholder="07..." onChange={handleChange} required />
            </div>
            <div className="field">
              <label htmlFor="county">County</label>
              <input id="county" name="county" onChange={handleChange} required />
            </div>
          </div>
          <div className="row">
            <div className="field">
              <label htmlFor="farmName">Farm name (optional)</label>
              <input id="farmName" name="farmName" onChange={handleChange} />
            </div>
            <div className="field">
              <label htmlFor="produce">What do you grow or keep?</label>
              <input id="produce" name="produce" onChange={handleChange} />
            </div>
          </div>
          {error && <p className="err">{error}</p>}
          <button type="submit" className="btn">Create farmer account</button>
        </form>
      </div>
    </main>
  );
}