import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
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
    console.log(form); // replaced by real login later
  };

  return (
    <main className="auth">
      <div className="auth-card">
        <Link to="/" className="mono">← Back to Mkulima</Link>
        <h1 className="disp">Log in</h1>
        <p className="sub">Welcome back. Log in to your Mkulima account.</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" onChange={handleChange} required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" onChange={handleChange} required />
          </div>
          {error && <p className="err">{error}</p>}
          <button type="submit" className="btn">Log in</button>
        </form>
        <p className="sub" style={{ marginTop: 20, marginBottom: 0 }}>
          New here? <Link to="/farmer-signup">Create an account</Link>
        </p>
      </div>
    </main>
  );
}