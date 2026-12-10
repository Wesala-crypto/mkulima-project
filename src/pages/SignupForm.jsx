import {useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {useAuth} from '../auth.jsx';
const COPY={
 farmer:{h:'Sell on Mkulima',sub:'Create your farmer account and reach buyers across Kenya.',btn:'Create farmer account',alt:['Buying instead?','/signup','Create a buyer account']},
 buyer:{h:'Join Mkulima',sub:'Create a buyer account to see every listing and contact farmers directly.',btn:'Create buyer account',alt:['Want to sell?','/farmer-signup','Create a farmer account']}};
export default function SignupForm({role}){
 const c=COPY[role],{signup}=useAuth(),navigate=useNavigate();
 const [form,setForm]=useState({name:'',email:'',password:'',phone:'',county:'',farmName:'',produce:''});
 const [error,setError]=useState(''),[busy,setBusy]=useState(false);
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();if(busy)return;
  if(form.password.length<6){setError('Password must be at least 6 characters');return}
  setError('');setBusy(true);const r=await signup({...form,role});setBusy(false);
  if(r.ok)navigate('/');else setError(r.error)};
 const F=({id,label,type='text',ph,req=true})=><div className="field"><label htmlFor={id}>{label}</label><input id={id} name={id} type={type} placeholder={ph} value={form[id]} onChange={change} required={req}/></div>;
 return <main className="auth"><div className="auth-card">
  <Link to="/" className="mono">← Back to Mkulima</Link>
  <h1 className="disp">{c.h}</h1><p className="sub">{c.sub}</p>
  <form onSubmit={submit}>
   {F({id:'name',label:'Full name'})}{F({id:'email',label:'Email',type:'email'})}{F({id:'password',label:'Password',type:'password'})}
   <div className="frow">{F({id:'phone',label:'Phone / WhatsApp',type:'tel',ph:'07...'})}{F({id:'county',label:'County'})}</div>
   {role==='farmer'&&<div className="frow">{F({id:'farmName',label:'Farm name (optional)',req:false})}{F({id:'produce',label:'What do you grow or keep?',req:false})}</div>}
   {error&&<p className="err" role="alert">{error}</p>}
   <button type="submit" className="btn" disabled={busy}>{busy?'Creating account…':c.btn}</button>
  </form>
  <p className="links">Already have an account? <Link to="/login">Log in</Link><br/>{c.alt[0]} <Link to={c.alt[1]}>{c.alt[2]}</Link></p>
 </div></main>}
