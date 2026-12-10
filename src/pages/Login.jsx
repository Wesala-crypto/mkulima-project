import {useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {useAuth} from '../auth.jsx';
export default function Login(){
 const {login}=useAuth(),navigate=useNavigate();
 const [form,setForm]=useState({email:'',password:''}),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();if(busy)return;setError('');setBusy(true);
  const r=await login(form.email,form.password);setBusy(false);if(r.ok)navigate('/');else setError(r.error)};
 return <main className="auth"><div className="auth-card">
  <Link to="/" className="mono">← Back to Mkulima</Link>
  <h1 className="disp">Log in</h1><p className="sub">Welcome back. Log in to see every listing and contact farmers.</p>
  <form onSubmit={submit}>
   <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" value={form.email} onChange={change} required/></div>
   <div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" value={form.password} onChange={change} required/></div>
   {error&&<p className="err" role="alert">{error}</p>}
   <button type="submit" className="btn" disabled={busy}>{busy?'Logging in…':'Log in'}</button>
  </form>
  <p className="links">New here? <Link to="/signup">Create a buyer account</Link><br/>Farmer? <Link to="/farmer-signup">Create a farmer account</Link></p>
 </div></main>}
