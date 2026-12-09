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
    <form onSubmit={handleSubmit}>
      <h2>Create your farmer account</h2>
      <input name="name" placeholder="Full name" onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
      <input name="phone" placeholder="Phone / WhatsApp (07...)" onChange={handleChange} required />
      <input name="county" placeholder="County" onChange={handleChange} required />
      <input name="farmName" placeholder="Farm name (optional)" onChange={handleChange} />
      <input name="produce" placeholder="What do you grow or keep?" onChange={handleChange} />
      {error && <p>{error}</p>}
      <button type="submit">Sign up as a farmer</button>
    </form>
  );
}