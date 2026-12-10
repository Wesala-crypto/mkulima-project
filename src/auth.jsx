import {createContext,useContext,useState,useCallback} from 'react';
/* TEMPORARY demo accounts: stored only in this browser (localStorage). Replace with Supabase later; pages call signup/login/logout and need no changes. */
const Ctx=createContext(null),USERS='mk_users',SESSION='mk_session';
const read=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
async function hash(email,pw){const s=email+':'+pw+':mkulima';
 try{if(crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}}catch(e){}
 return 'b64:'+btoa(unescape(encodeURIComponent(s)))}
const safe=({pass,...u})=>u;
export function AuthProvider({children}){
 const [user,setUser]=useState(()=>{const id=read(SESSION,null);if(!id)return null;const u=read(USERS,[]).find(x=>x.id===id);return u?safe(u):null});
 const signup=useCallback(async f=>{const email=f.email.trim().toLowerCase(),users=read(USERS,[]);
  if(users.some(u=>u.email===email))return {ok:false,error:'An account with this email already exists. Log in instead.'};
  const u={id:'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),role:f.role,name:f.name.trim(),email,phone:f.phone.trim(),county:f.county.trim(),farmName:(f.farmName||'').trim(),produce:(f.produce||'').trim(),pass:await hash(email,f.password),created:new Date().toISOString()};
  if(!write(USERS,[...users,u])||!write(SESSION,u.id))return {ok:false,error:'Could not save your account in this browser. Turn off private browsing and try again.'};
  setUser(safe(u));return {ok:true}},[]);
 const login=useCallback(async(emailRaw,password)=>{const email=emailRaw.trim().toLowerCase(),u=read(USERS,[]).find(x=>x.email===email);
  if(!u||u.pass!==await hash(email,password))return {ok:false,error:'Wrong email or password.'};
  write(SESSION,u.id);setUser(safe(u));return {ok:true}},[]);
 const logout=useCallback(()=>{try{localStorage.removeItem(SESSION)}catch(e){}setUser(null)},[]);
 return <Ctx.Provider value={{user,signup,login,logout}}>{children}</Ctx.Provider>}
export const useAuth=()=>useContext(Ctx);
