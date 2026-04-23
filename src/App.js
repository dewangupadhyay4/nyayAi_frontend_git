import{useState,useEffect,useCallback,createContext,useContext,useRef}from"react";
const B="http://localhost:8118/api";
const G={nv:"#0B1437",nl:"#1E2D6B",sf:"#FF9933",sd:"#E07800",gd:"#C8963E",wh:"#FFFFFF",of:"#F7F6F2",tx:"#1A1A2E",mu:"#6B7280",bd:"#E5E7EB",gn:"#059669",gb:"#ECFDF5",rd:"#DC2626",rb:"#FEF2F2",bl:"#2563EB",bb:"#EFF6FF",or:"#D97706",ob:"#FFFBEB",pu:"#7C3AED",pb:"#F5F3FF"};
const CSS=()=>(<style>{`
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&family=DM+Mono&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:'DM Sans',sans-serif;background:#F7F6F2;color:#1A1A2E}
h1,h2,h3{font-family:'Playfair Display',serif}
input,textarea,select,button{font-family:'DM Sans',sans-serif}button{cursor:pointer}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes slide{from{transform:translateX(110%);opacity:0}to{transform:translateX(0);opacity:1}}
.fu{animation:fadeUp .4s ease forwards}.spin{animation:spin 1s linear infinite}
.card{background:#fff;border-radius:14px;box-shadow:0 1px 4px rgba(0,0,0,.05),0 4px 16px rgba(11,20,55,.06);border:1px solid #E5E7EB}
.btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:10px;border:none;font-size:14px;font-weight:600;transition:all .2s;line-height:1;cursor:pointer}
.bp{background:#0B1437;color:#fff}.bp:hover{background:#1E2D6B;transform:translateY(-1px);box-shadow:0 4px 14px rgba(11,20,55,.3)}
.bs{background:#FF9933;color:#fff}.bs:hover{background:#E07800;transform:translateY(-1px)}
.bo{background:transparent;color:#0B1437;border:1.5px solid #0B1437}.bo:hover{background:#0B1437;color:#fff}
.bg_{background:transparent;color:#6B7280;border:none}.bg_:hover{background:#E5E7EB;color:#1A1A2E}
.brd{background:#DC2626;color:#fff}.brd:hover{background:#b91c1c}
.bgn{background:#059669;color:#fff}.bgn:hover{background:#047857}
.sm{padding:6px 14px;font-size:13px;border-radius:8px}.lg{padding:14px 28px;font-size:16px;border-radius:12px}
.btn:disabled{opacity:.5;cursor:not-allowed;pointer-events:none}
.inp{width:100%;padding:11px 14px;border-radius:10px;border:1.5px solid #E5E7EB;background:#fff;font-size:14px;color:#1A1A2E;outline:none;transition:border-color .2s}
.inp:focus{border-color:#0B1437;box-shadow:0 0 0 3px rgba(11,20,55,.1)}.inp::placeholder{color:#6B7280}
.sel{width:100%;padding:11px 14px;border-radius:10px;border:1.5px solid #E5E7EB;background:#fff;font-size:14px;color:#1A1A2E;outline:none}
.sel:focus{border-color:#0B1437;box-shadow:0 0 0 3px rgba(11,20,55,.1)}
.lbl{display:block;font-size:13px;font-weight:600;color:#1A1A2E;margin-bottom:6px}
.bdg{display:inline-flex;align-items:center;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600}
.bcr{background:#FEF2F2;color:#DC2626}.bhi{background:#FFFBEB;color:#D97706}
.bno{background:#EFF6FF;color:#2563EB}.blo{background:#ECFDF5;color:#059669}
.bok{background:#ECFDF5;color:#059669}.bwa{background:#FFFBEB;color:#D97706}
.ber{background:#FEF2F2;color:#DC2626}.bin{background:#EFF6FF;color:#2563EB}
.bnv{background:#162050;color:#fff}
.tw{overflow-x:auto;border-radius:12px;border:1px solid #E5E7EB}
table{width:100%;border-collapse:collapse}
th{padding:11px 15px;text-align:left;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:#6B7280;background:#F7F6F2;border-bottom:1px solid #E5E7EB}
td{padding:12px 15px;font-size:14px;border-bottom:1px solid #E5E7EB44;vertical-align:middle}
tr:last-child td{border-bottom:none}tr:hover td{background:#F7F6F2}
.sl{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:10px;font-size:14px;font-weight:500;color:#6B7280;transition:all .15s;cursor:pointer;border:none;background:none;width:100%;text-align:left}
.sl:hover{background:#F7F6F2;color:#1A1A2E}.sl.act{background:#0B1437;color:#fff;font-weight:600}
.ov{position:fixed;inset:0;background:rgba(0,0,0,.5);backdrop-filter:blur(4px);z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn .2s}
.mdl{background:#fff;border-radius:18px;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;box-shadow:0 24px 80px rgba(0,0,0,.22);animation:fadeUp .25s}
.tc{position:fixed;top:20px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:10px}
.tst{display:flex;align-items:center;gap:12px;padding:14px 18px;border-radius:12px;min-width:280px;box-shadow:0 8px 32px rgba(0,0,0,.15);animation:slide .3s;font-size:14px;font-weight:500}
.tok{background:#fff;border-left:4px solid #059669}.ter{background:#fff;border-left:4px solid #DC2626}
.tin{background:#fff;border-left:4px solid #2563EB}.twa{background:#fff;border-left:4px solid #D97706}
.es{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 20px;gap:12px;color:#6B7280}
.es h3{font-family:'DM Sans',sans-serif;font-size:16px;font-weight:600;color:#1A1A2E}
`}</style>);

/* ── Contexts ── */
const TC=createContext(null),AC=createContext(null),NC=createContext(null);

function ToastProv({children}){
  const[ts,setTs]=useState([]);
  const add=useCallback((m,t="info")=>{const id=Date.now();setTs(p=>[...p,{id,m,t}]);setTimeout(()=>setTs(p=>p.filter(x=>x.id!==id)),4000);},[]);
  const ic={success:"✓",error:"✕",info:"ℹ",warning:"⚠"};
  return(<TC.Provider value={add}>{children}<div className="tc">{ts.map(t=><div key={t.id} className={`tst t${t.t[0]==="s"?"ok":t.t[0]==="e"?"er":t.t[0]==="w"?"wa":"in"}`}><span style={{fontSize:18,fontWeight:700}}>{ic[t.t]}</span><span>{t.m}</span></div>)}</div></TC.Provider>);
}
const useToast=()=>useContext(TC);

function AuthProv({children}){
  const[user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem("ny_u"));}catch{return null;}});
  const[tok,setTok]=useState(()=>localStorage.getItem("ny_t")||null);
  const login=useCallback((u,t)=>{setUser(u);setTok(t);localStorage.setItem("ny_u",JSON.stringify(u));localStorage.setItem("ny_t",t);},[]);
  const logout=useCallback(()=>{setUser(null);setTok(null);localStorage.removeItem("ny_u");localStorage.removeItem("ny_t");},[]);
  return<AC.Provider value={{user,tok,login,logout,ok:!!tok}}>{children}</AC.Provider>;
}
const useAuth=()=>useContext(AC);

/* Nav: uses ref so params are ALWAYS fresh on render */
function NavProv({children}){
  const[pg,setPg]=useState("land");
  const parRef=useRef({});
  const[par,setPar]=useState({});
  const go=useCallback((p,ps={})=>{parRef.current=ps;setPar({...ps});setPg(p);window.scrollTo(0,0);},[]);
  return<NC.Provider value={{pg,par:parRef.current,go}}>{children}</NC.Provider>;
}
const useNav=()=>useContext(NC);

/* ── API hook: stable, unwraps ApiResponse.data ── */
function useApi(){
  const{tok,logout}=useAuth();
  return useCallback(async(path,opts={})=>{
    const h={...(tok?{Authorization:`Bearer ${tok}`}:{}),...(opts.headers||{})};
    if(!(opts.body instanceof FormData))h["Content-Type"]="application/json";
    const r=await fetch(`${B}${path}`,{...opts,headers:h});
    const d=await r.json().catch(()=>({}));
    if(r.status===401){logout();throw new Error("Session expired. Please login.");}
    if(!r.ok)throw new Error(d.message||`Error ${r.status}`);
    /* Backend always wraps: {success,message,data} - unwrap here */
    return d.data!==undefined?d.data:d;
  },[tok,logout]);
}

/* ── Icons ── */
const IP={
  scale:"M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  home:"M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  file:"M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8M16 17H8M10 9H8",
  users:"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75",
  bell:"M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 01-3.46 0",
  logout:"M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4 M16 17l5-5-5-5 M21 12H9",
  plus:"M12 5v14M5 12h14",check:"M20 6L9 17l-5-5",x:"M18 6L6 18M6 6l12 12",
  search:"M11 17a6 6 0 100-12 6 6 0 000 12z M21 21l-4.35-4.35",
  cal:"M8 7V3M16 7V3M3 11h18M5 5h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z",
  alert:"M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z M12 9v4M12 17h.01",
  chart:"M18 20V10M12 20V4M6 20v-6",
  folder:"M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z",
  dl:"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",
  up:"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12",
  eye:"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 12a3 3 0 100-6 3 3 0 000 6z",
  edit:"M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7 M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
  clk:"M12 2a10 10 0 100 20 10 10 0 000-20z M12 6v6l4 2",
  bag:"M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2",
  shd:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  rfs:"M23 4v6h-6 M1 20v-6h6 M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",
  snd:"M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
  awd:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  msg:"M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
  zap:"M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  usr:"M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z",
  inf:"M12 2a10 10 0 100 20 10 10 0 000-20z M12 16v-4M12 8h.01",
  menu:"M3 12h18M3 6h18M3 18h18",
};
const Ic=({n,s=18,c,st={}})=>(<svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={st}>{(IP[n]||"").split(" M").map((d,i)=><path key={i} d={i===0?d:"M"+d}/>)}</svg>);
const Sp=({s=20})=>(<div style={{width:s,height:s,border:`2px solid #E5E7EB`,borderTopColor:"#0B1437",borderRadius:"50%"}} className="spin"/>);

/* ── Badges ── */
function SB({v}){
  const m={TRIAGE:"bin ⏳ Triage",FILED:"bnv 📄 Filed",HEARING_SCHEDULED:"bin 📅 Scheduled",
    ADJOURNED:"bwa ⏸ Adjourned",ODR_IN_PROGRESS:"bwa 🤝 ODR Active",ODR_SETTLED:"bok ✅ ODR Settled",
    DISPOSED:"bok ✔ Disposed",CLOSED:"bok 🔒 Closed",PENDING_HEARING:"bin ⌛ Pending",
    JUDGMENT_RESERVED:"bnv ⚖ Reserved",LEGAL_NOTICE_SENT:"bwa 📨 Notice",APPEALED:"ber ↑ Appealed"};
  const t=(m[v]||"bin "+(v||"—")).split(" "),cl=t[0],lb=t.slice(1).join(" ");
  return<span className={`bdg ${cl}`}>{lb}</span>;
}
function PB({v}){
  const m={CRITICAL:"bcr 🔴 CRITICAL",HIGH:"bhi 🟠 HIGH",NORMAL:"bno 🔵 NORMAL",LOW:"blo 🟢 LOW"};
  const t=(m[v]||"bno "+(v||"—")).split(" "),cl=t[0],lb=t.slice(1).join(" ");
  return<span className={`bdg ${cl}`}>{lb}</span>;
}

/* ── Shared UI ── */
const Fld=({label,req,ch})=>(<div style={{marginBottom:16}}><label className="lbl">{label}{req&&<span style={{color:"#DC2626"}}>*</span>}</label>{ch}</div>);

function Mdl({title,onClose,children,footer}){
  return(<div className="ov" onClick={e=>e.target===e.currentTarget&&onClose()}><div className="mdl">
    <div style={{padding:"18px 22px",borderBottom:"1px solid #E5E7EB",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <h2 style={{fontSize:17,fontWeight:700,color:"#0B1437"}}>{title}</h2>
      <button className="btn bg_ sm" onClick={onClose} style={{padding:6}}><Ic n="x" s={15}/></button>
    </div>
    <div style={{padding:22}}>{children}</div>
    {footer&&<div style={{padding:"14px 22px",borderTop:"1px solid #E5E7EB",display:"flex",justifyContent:"flex-end",gap:10}}>{footer}</div>}
  </div></div>);
}

function SC({icon,label,value,color="#0B1437"}){
  return(<div className="card" style={{padding:22}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
      <div>
        <div style={{fontSize:13,color:"#6B7280",fontWeight:500,marginBottom:5}}>{label}</div>
        <div style={{fontSize:28,fontWeight:800,color,lineHeight:1}}>{value!=null?value:<Sp s={22}/>}</div>
      </div>
      <div style={{width:42,height:42,borderRadius:11,background:color+"18",display:"flex",alignItems:"center",justifyContent:"center"}}><Ic n={icon} s={20} c={color}/></div>
    </div>
  </div>);
}

function PH({title,subtitle,actions}){
  return(<div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26}}>
    <div><h1 style={{fontSize:25,fontWeight:700,color:"#0B1437",marginBottom:4}}>{title}</h1>
    {subtitle&&<p style={{fontSize:14,color:"#6B7280"}}>{subtitle}</p>}</div>
    {actions&&<div style={{display:"flex",gap:10,flexWrap:"wrap"}}>{actions}</div>}
  </div>);
}

/* ── TopBar ── */
function TopBar(){
  const{user,logout}=useAuth();const{go}=useNav();const api=useApi();
  const[unread,setUnread]=useState(0);
  useEffect(()=>{
    if(!user)return;
    let dead=false;
    const fn=()=>api("/notifications/unread-count").then(n=>{if(!dead)setUnread(n||0);}).catch(()=>{});
    fn();const t=setInterval(fn,30000);
    return()=>{dead=true;clearInterval(t);};
  },[user]);// eslint-disable-line
  return(<div style={{position:"fixed",top:0,left:0,right:0,height:62,zIndex:100,background:"#fff",borderBottom:"1px solid #E5E7EB",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 22px",boxShadow:"0 1px 6px rgba(0,0,0,.06)"}}>
    <div style={{display:"flex",alignItems:"center",gap:9,cursor:"pointer"}} onClick={()=>go(user?"dash":"land")}>
      <div style={{width:32,height:32,borderRadius:9,background:`linear-gradient(135deg,${G.nv},${G.nl})`,display:"flex",alignItems:"center",justifyContent:"center"}}><Ic n="scale" s={17} c="#fff"/></div>
      <span style={{fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:17,color:G.nv}}>NyayAI</span>
    </div>
    {user&&(<div style={{display:"flex",alignItems:"center",gap:8}}>
      <button className="btn bg_ sm" style={{position:"relative",padding:"8px 9px"}} onClick={()=>go("notifs")}>
        <Ic n="bell" s={17}/>
        {unread>0&&<span style={{position:"absolute",top:4,right:4,width:15,height:15,borderRadius:"50%",background:G.rd,color:"#fff",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>{unread>9?"9+":unread}</span>}
      </button>
      <div style={{display:"flex",alignItems:"center",gap:9,padding:"5px 12px",borderRadius:9,background:G.of,cursor:"pointer"}} onClick={()=>go("profile")}>
        <div style={{width:28,height:28,borderRadius:7,background:`linear-gradient(135deg,${G.sf},${G.sd})`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:12,fontWeight:700}}>{(user.fullName||user.username||"U")[0].toUpperCase()}</div>
        <div><div style={{fontSize:13,fontWeight:600,lineHeight:1.2}}>{(user.fullName||"").split(" ")[0]||user.username}</div><div style={{fontSize:11,color:G.mu,lineHeight:1.2}}>{user.role}</div></div>
      </div>
      <button className="btn bg_ sm" onClick={()=>{logout();go("land");}} style={{padding:7}}><Ic n="logout" s={17} c={G.mu}/></button>
    </div>)}
  </div>);
}

/* ── Sidebar ── */
function Sidebar({role}){
  const{go,pg}=useNav();
  const M={
    CITIZEN:[{p:"dash",i:"home",l:"Dashboard"},{p:"my-cases",i:"bag",l:"My Cases"},{p:"file",i:"plus",l:"File New Case"},{p:"triage",i:"zap",l:"AI Triage"},{p:"notifs",i:"bell",l:"Notifications"},{p:"profile",i:"usr",l:"Profile"}],
    LAWYER:[{p:"dash",i:"home",l:"Dashboard"},{p:"my-cases",i:"bag",l:"My Cases"},{p:"file",i:"plus",l:"File New Case"},{p:"adj-list",i:"cal",l:"Adjournments"},{p:"notifs",i:"bell",l:"Notifications"},{p:"profile",i:"usr",l:"Profile"}],
    JUDGE:[{p:"j-dash",i:"home",l:"Dashboard"},{p:"cause-list",i:"awd",l:"Cause List"},{p:"j-cases",i:"bag",l:"My Cases"},{p:"flagged",i:"alert",l:"Abuse Flags"},{p:"notifs",i:"bell",l:"Notifications"},{p:"profile",i:"usr",l:"Profile"}],
    MEDIATOR:[{p:"m-dash",i:"home",l:"Dashboard"},{p:"odr-list",i:"msg",l:"ODR Sessions"},{p:"notifs",i:"bell",l:"Notifications"},{p:"profile",i:"usr",l:"Profile"}],
    ADMIN:[{p:"a-dash",i:"chart",l:"Dashboard"},{p:"all-cases",i:"bag",l:"All Cases"},{p:"flagged",i:"alert",l:"Abuse Flags"},{p:"users",i:"users",l:"Users"},{p:"notifs",i:"bell",l:"Notifications"},{p:"profile",i:"usr",l:"Profile"}],
    COURT_STAFF:[{p:"a-dash",i:"home",l:"Dashboard"},{p:"all-cases",i:"bag",l:"All Cases"},{p:"notifs",i:"bell",l:"Notifications"},{p:"profile",i:"usr",l:"Profile"}],
  };
  const items=M[role]||M.CITIZEN;
  return(<div style={{width:234,flexShrink:0,background:"#fff",borderRight:"1px solid #E5E7EB",height:"calc(100vh - 62px)",position:"sticky",top:62,padding:"14px 10px",display:"flex",flexDirection:"column",gap:3,overflowY:"auto"}}>
    <div style={{padding:"6px 14px 12px",borderBottom:"1px solid #E5E7EB",marginBottom:6}}><div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:1,color:G.mu}}>Menu</div></div>
    {items.map(({p,i,l})=><button key={p} className={`sl${pg===p?" act":""}`} onClick={()=>go(p)}><Ic n={i} s={15}/>{l}</button>)}
  </div>);
}

function AL({children}){
  const{user}=useAuth();
  return(<div style={{paddingTop:62}}><TopBar/><div style={{display:"flex"}}><Sidebar role={user?.role}/><main style={{flex:1,minHeight:"calc(100vh - 62px)",padding:"26px 28px",overflowX:"hidden"}}>{children}</main></div></div>);
}

/* ── useFetch: safe hook, auto-unwraps backend ApiResponse ── */
function useFetch(apiFn,deps=[]){
  const[data,setData]=useState(null);
  const[ld,setLd]=useState(true);
  const[err,setErr]=useState(null);
  const[rev,setRev]=useState(0);
  const reload=useCallback(()=>setRev(r=>r+1),[]);
  const fnRef=useRef(apiFn);
  useEffect(()=>{fnRef.current=apiFn;});
  useEffect(()=>{
    let dead=false;setLd(true);setErr(null);
    fnRef.current().then(d=>{if(!dead)setData(d);}).catch(e=>{if(!dead)setErr(e.message);}).finally(()=>{if(!dead)setLd(false);});
    return()=>{dead=true;};
  // eslint-disable-next-line
  },[rev,...deps]);
  return{data,ld,err,reload};
}

/* ════════════════════════════════════════════════════════
   PAGES
════════════════════════════════════════════════════════ */

/* ── Landing ── */
function Land(){
  const{go}=useNav();const{ok}=useAuth();
  const feats=[
    {i:"zap",c:G.sf,t:"AI Case Triage",d:"Describe your problem in plain language. AI classifies it and recommends the fastest resolution path."},
    {i:"msg",c:G.gn,t:"Online Dispute Resolution",d:"Resolve civil disputes online with a neutral mediator. 30–40% of cases settled without ever going to court."},
    {i:"awd",c:G.bl,t:"AI Priority Engine",d:"Every case scores 0–100. Urgent bail and long-pending cases automatically rise to top of the cause list."},
    {i:"cal",c:G.pu,t:"Adjournment Control",d:"Hard limits on postponements. Abuse auto-flagged. Judges alerted instantly. Years of delay eliminated."},
    {i:"folder",c:G.or,t:"Digital Case Flow",d:"E-filing, document upload, hearing reminders — fully digital. No more counter queues."},
    {i:"chart",c:G.nv,t:"Judge Dashboard",d:"Real-time cause list, backlog analytics, disposal targets. Judges see what matters most, first."},
  ];
  return(<div style={{minHeight:"100vh",background:"#fff"}}>
    <TopBar/>
    <div style={{background:`linear-gradient(135deg,${G.nv},${G.nl})`,padding:"118px 36px 72px",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,opacity:.03,backgroundImage:"radial-gradient(circle,#fff 1px,transparent 1px)",backgroundSize:"48px 48px"}}/>
      <div style={{maxWidth:720,margin:"0 auto",position:"relative"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:7,padding:"5px 14px",borderRadius:20,background:G.sf+"22",border:`1px solid ${G.sf}44`,color:"#FFB366",fontSize:13,fontWeight:600,marginBottom:26}}><Ic n="zap" s={13} c="#FFB366"/> AI-Powered Justice System</div>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(40px,6vw,64px)",fontWeight:900,color:"#fff",lineHeight:1.1,marginBottom:22}}>NyayAI<span style={{display:"block",background:`linear-gradient(90deg,${G.sf},${G.gd})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Justice. Faster.</span></h1>
        <p style={{fontSize:17,color:"#ffffffcc",lineHeight:1.7,marginBottom:36,maxWidth:500,margin:"0 auto 36px"}}>India has 50 million pending court cases. NyayAI uses AI to resolve disputes faster, prioritize urgently, and stop unnecessary filings.</p>
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          <button className="btn bs lg" onClick={()=>go("triage")}><Ic n="zap" s={17}/> Try AI Triage — Free</button>
          {ok?<button className="btn bo lg" onClick={()=>go("dash")} style={{color:"#fff",borderColor:"#ffffff66"}}><Ic n="home" s={17}/> My Dashboard</button>:<button className="btn bo lg" onClick={()=>go("register")} style={{color:"#fff",borderColor:"#ffffff66"}}><Ic n="users" s={17}/> Register Now</button>}
        </div>
        <div style={{display:"flex",gap:32,justifyContent:"center",marginTop:48,flexWrap:"wrap"}}>
          {[["50M+","Pending Cases"],["30-40%","Reduction Target"],["6","User Roles"],["AI","Powered"]].map(([v,l])=>(
            <div key={l} style={{textAlign:"center"}}><div style={{fontSize:26,fontWeight:800,color:G.sf}}>{v}</div><div style={{fontSize:13,color:"#ffffff88"}}>{l}</div></div>
          ))}
        </div>
      </div>
    </div>
    <div style={{padding:"64px 36px",maxWidth:1160,margin:"0 auto"}}>
      <div style={{textAlign:"center",marginBottom:44}}><h2 style={{fontSize:32,fontWeight:800,color:G.nv,marginBottom:10}}>How NyayAI Works</h2></div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:20}}>
        {feats.map((f,i)=>(<div key={i} className="card" style={{padding:26,transition:"transform .2s,box-shadow .2s",cursor:"default"}} onMouseOver={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 32px rgba(11,20,55,.12)";}} onMouseOut={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
          <div style={{width:46,height:46,borderRadius:13,background:f.c+"18",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:14}}><Ic n={f.i} s={22} c={f.c}/></div>
          <h3 style={{fontSize:16,fontWeight:700,color:G.nv,marginBottom:8}}>{f.t}</h3>
          <p style={{fontSize:14,color:G.mu,lineHeight:1.7}}>{f.d}</p>
        </div>))}
      </div>
    </div>
    <div style={{background:G.of,padding:"50px 36px",textAlign:"center"}}>
      <h2 style={{fontSize:26,fontWeight:800,color:G.nv,marginBottom:10}}>Ready to get started?</h2>
      <p style={{fontSize:15,color:G.mu,marginBottom:22}}>AI Triage is free — no login needed.</p>
      <div style={{display:"flex",gap:12,justifyContent:"center"}}>
        {ok?<button className="btn bp lg" onClick={()=>go("dash")}>Go to Dashboard →</button>:<><button className="btn bp lg" onClick={()=>go("login")}>Login</button><button className="btn bs lg" onClick={()=>go("register")}>Register</button></>}
      </div>
    </div>
  </div>);
}

/* ── Login ── */
function Login(){
  const{go}=useNav();const{login}=useAuth();const toast=useToast();
  const[f,setF]=useState({username:"",password:""});const[ld,setLd]=useState(false);
  const sub=()=>{
    if(!f.username||!f.password){toast("Fill all fields","warning");return;}
    setLd(true);
    fetch(`${B}/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)})
      .then(r=>r.json().then(d=>({ok:r.ok,d})))
      .then(({ok,d})=>{
        if(!ok)throw new Error(d.message||"Login failed");
        /* d.data contains JwtResponse */
        const u=d.data;
        login(u,u.token);
        toast("Welcome, "+u.fullName,"success");
        const role=u.role;
        go(role==="JUDGE"?"j-dash":role==="ADMIN"||role==="COURT_STAFF"?"a-dash":role==="MEDIATOR"?"m-dash":"dash");
      })
      .catch(e=>toast(e.message,"error")).finally(()=>setLd(false));
  };
  return(<div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:`linear-gradient(135deg,${G.nv},${G.nl})`,padding:18}}>
    <div className="card fu" style={{width:"100%",maxWidth:400,padding:36}}>
      <div style={{textAlign:"center",marginBottom:28}}>
        <div style={{width:52,height:52,borderRadius:14,background:`linear-gradient(135deg,${G.nv},${G.nl})`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}><Ic n="scale" s={26} c="#fff"/></div>
        <h1 style={{fontSize:24,fontWeight:800,color:G.nv}}>Welcome Back</h1>
        <p style={{color:G.mu,fontSize:14,marginTop:5}}>Sign in to NyayAI</p>
      </div>
      <Fld label="Username" req ch={<input className="inp" placeholder="Enter username" value={f.username} onChange={e=>setF(p=>({...p,username:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&sub()}/>}/>
      <Fld label="Password" req ch={<input className="inp" type="password" placeholder="Enter password" value={f.password} onChange={e=>setF(p=>({...p,password:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&sub()}/>}/>
      <button className="btn bp" style={{width:"100%",justifyContent:"center",padding:13,marginTop:4}} onClick={sub} disabled={ld}>{ld?<Sp s={17}/>:"Sign In"}</button>
      <div style={{textAlign:"center",marginTop:18,fontSize:14,color:G.mu}}>No account? <span style={{color:G.bl,cursor:"pointer",fontWeight:600}} onClick={()=>go("register")}>Register</span></div>
      <div style={{marginTop:18,padding:13,background:G.of,borderRadius:9,fontSize:12}}>
        <div style={{fontWeight:700,marginBottom:5}}>Quick Test Logins:</div>
        {[["admin","Admin@123","Admin"],["judge1","Judge@123","Judge"],["citizen1","Citizen@123","Citizen"],["mediator1","Med@123","Mediator"]].map(([u,p,r])=>(
          <div key={u} style={{cursor:"pointer",padding:"2px 0",color:G.bl}} onClick={()=>setF({username:u,password:p})}>{r}: {u}/{p}</div>
        ))}
      </div>
    </div>
  </div>);
}

/* ── Register ── */
function Register(){
  const{go}=useNav();const toast=useToast();
  const[f,setF]=useState({username:"",email:"",password:"",fullName:"",phoneNumber:"",role:"CITIZEN",aadhaarNumber:"",barRegistrationNumber:""});
  const[ld,setLd]=useState(false);
  const sub=()=>{
    if(!f.username||!f.email||!f.password||!f.fullName){toast("Fill required fields","warning");return;}
    setLd(true);
    fetch(`${B}/auth/register`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)})
      .then(r=>r.json().then(d=>({ok:r.ok,d}))).then(({ok,d})=>{if(!ok)throw new Error(d.message||"Failed");toast("Account created!","success");go("login");}).catch(e=>toast(e.message,"error")).finally(()=>setLd(false));
  };
  return(<div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:`linear-gradient(135deg,${G.nv},${G.nl})`,padding:18}}>
    <div className="card fu" style={{width:"100%",maxWidth:490,padding:36}}>
      <div style={{textAlign:"center",marginBottom:24}}><h1 style={{fontSize:22,fontWeight:800,color:G.nv}}>Create Account</h1><p style={{color:G.mu,fontSize:14,marginTop:5}}>Join NyayAI — access justice digitally</p></div>
      <Fld label="Full Name" req ch={<input className="inp" placeholder="As per Aadhaar" value={f.fullName} onChange={e=>setF(p=>({...p,fullName:e.target.value}))}/>}/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Fld label="Username" req ch={<input className="inp" placeholder="Login ID" value={f.username} onChange={e=>setF(p=>({...p,username:e.target.value}))}/>}/>
        <Fld label="Phone" ch={<input className="inp" placeholder="Mobile" value={f.phoneNumber} onChange={e=>setF(p=>({...p,phoneNumber:e.target.value}))}/>}/>
      </div>
      <Fld label="Email" req ch={<input className="inp" type="email" placeholder="your@email.com" value={f.email} onChange={e=>setF(p=>({...p,email:e.target.value}))}/>}/>
      <Fld label="Password" req ch={<input className="inp" type="password" placeholder="Min 6 chars" value={f.password} onChange={e=>setF(p=>({...p,password:e.target.value}))}/>}/>
      <Fld label="Register As" ch={<select className="sel" value={f.role} onChange={e=>setF(p=>({...p,role:e.target.value}))}>{["CITIZEN","LAWYER","MEDIATOR","JUDGE"].map(r=><option key={r}>{r}</option>)}</select>}/>
      {f.role==="CITIZEN"&&<Fld label="Aadhaar Number" ch={<input className="inp" placeholder="12-digit" value={f.aadhaarNumber} onChange={e=>setF(p=>({...p,aadhaarNumber:e.target.value}))}/>}/>}
      {f.role==="LAWYER"&&<Fld label="Bar Reg. No." req ch={<input className="inp" placeholder="e.g., MH/1234/2010" value={f.barRegistrationNumber} onChange={e=>setF(p=>({...p,barRegistrationNumber:e.target.value}))}/>}/>}
      <button className="btn bp" style={{width:"100%",justifyContent:"center",padding:13}} onClick={sub} disabled={ld}>{ld?<Sp s={17}/>:"Create Account"}</button>
      <div style={{textAlign:"center",marginTop:12,fontSize:14,color:G.mu}}>Already registered? <span style={{color:G.bl,cursor:"pointer",fontWeight:600}} onClick={()=>go("login")}>Sign In</span></div>
    </div>
  </div>);
}

/* ── Triage ── */
function Triage(){
  const api=useApi();const toast=useToast();const{go}=useNav();
  const[desc,setDesc]=useState("");const[cat,setCat]=useState("");const[ld,setLd]=useState(false);const[res,setRes]=useState(null);
  const run=()=>{
    if(desc.trim().length<20){toast("Describe in at least 20 characters","warning");return;}
    setLd(true);
    api("/triage/analyze",{method:"POST",body:JSON.stringify({issueDescription:desc,issueCategory:cat||undefined})})
      .then(d=>setRes(d)).catch(e=>toast(e.message,"error")).finally(()=>setLd(false));
  };
  const RM={SELF_RESOLUTION:{bg:G.gb,c:G.gn,i:"check",l:"Self Resolution"},MEDIATION:{bg:G.bb,c:G.bl,i:"users",l:"Mediation"},LEGAL_NOTICE:{bg:G.ob,c:G.or,i:"snd",l:"Legal Notice"},ODR:{bg:G.pb,c:G.pu,i:"msg",l:"Online Dispute Resolution"},COURT_FILING:{bg:G.of,c:G.nv,i:"bag",l:"Court Filing"},EMERGENCY_COURT:{bg:G.rb,c:G.rd,i:"alert",l:"EMERGENCY COURT"}};
  return(<div style={{paddingTop:62,minHeight:"100vh",background:G.of}}>
    <div style={{maxWidth:720,margin:"0 auto",padding:"38px 22px"}}>
      <div style={{textAlign:"center",marginBottom:32}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:7,padding:"5px 14px",borderRadius:20,background:G.sf+"18",color:G.sd,fontSize:13,fontWeight:600,marginBottom:14}}><Ic n="zap" s={13} c={G.sd}/> Free — No Login Required</div>
        <h1 style={{fontSize:30,fontWeight:800,color:G.nv,marginBottom:8}}>AI Legal Triage</h1>
        <p style={{fontSize:15,color:G.mu,maxWidth:440,margin:"0 auto"}}>Describe your issue. AI will classify it and recommend the fastest resolution path.</p>
      </div>
      <div className="card" style={{padding:28,marginBottom:20}}>
        <Fld label="Describe your legal issue" req ch={<textarea className="inp" rows={5} placeholder='Example: "My employer has not paid my salary for 3 months. Amount owed Rs 1,20,000. I have salary slips and contract."' value={desc} onChange={e=>setDesc(e.target.value)} style={{resize:"vertical",minHeight:105}}/>}/>
        <div style={{fontSize:12,color:G.mu,textAlign:"right",marginTop:"-10px",marginBottom:14}}>{desc.length} chars</div>
        <Fld label="Category (optional)" ch={<select className="sel" value={cat} onChange={e=>setCat(e.target.value)}><option value="">— Select —</option>{["Property","Employment","Family","Consumer","Criminal","Finance","Landlord-Tenant","Contract","Other"].map(c=><option key={c}>{c}</option>)}</select>}/>
        <button className="btn bs lg" style={{width:"100%",justifyContent:"center"}} onClick={run} disabled={ld}>{ld?<><Sp s={17}/> Analyzing…</>:<><Ic n="zap" s={17}/> Analyze My Case</>}</button>
      </div>
      {res&&(<div className="card fu" style={{padding:28}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:20}}>
          <h2 style={{fontSize:19,fontWeight:700,color:G.nv}}>Analysis Complete</h2>
          <div style={{textAlign:"right"}}><div style={{fontSize:11,color:G.mu}}>Confidence</div><div style={{fontSize:21,fontWeight:800,color:G.gn}}>{Math.round((res.confidenceScore||0)*100)}%</div></div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11,marginBottom:16}}>
          {[["Case Type",(res.classifiedCaseType||"").replace(/_/g," ")],["Est. Resolution",`${res.estimatedResolutionDays||0} days`]].map(([l,v])=>(
            <div key={l} style={{padding:13,background:G.of,borderRadius:10}}><div style={{fontSize:11,color:G.mu,fontWeight:700,textTransform:"uppercase"}}>{l}</div><div style={{fontSize:16,fontWeight:700,color:G.nv,marginTop:3}}>{v}</div></div>
          ))}
        </div>
        {res.recommendation&&(()=>{const m=RM[res.recommendation]||{bg:G.of,c:G.nv,i:"inf",l:res.recommendation};return(<div style={{padding:16,background:m.bg,borderRadius:11,border:`2px solid ${m.c}33`,marginBottom:16}}><div style={{display:"flex",alignItems:"center",gap:9,marginBottom:7}}><Ic n={m.i} s={19} c={m.c}/><div style={{fontSize:15,fontWeight:700,color:m.c}}>Recommendation: {m.l}</div></div><div style={{fontSize:14,color:G.tx,lineHeight:1.7}}>{res.recommendationReason}</div></div>);})()}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11,marginBottom:16}}>
          <div style={{padding:13,background:G.of,borderRadius:10}}><div style={{fontSize:13,fontWeight:700,color:G.nv,marginBottom:7}}>📁 Documents Needed</div>{(res.documentsNeeded||"").split(",").map((d,i)=><div key={i} style={{fontSize:13,padding:"2px 0"}}>✓ {d.trim()}</div>)}</div>
          <div style={{padding:13,background:G.of,borderRadius:10}}><div style={{fontSize:13,fontWeight:700,color:G.nv,marginBottom:7}}>➤ Next Steps</div>{(res.nextSteps||"").split("\n").filter(Boolean).map((s,i)=><div key={i} style={{fontSize:13,padding:"2px 0"}}>{s.trim()}</div>)}</div>
        </div>
        <div style={{display:"flex",gap:10}}>
          <button className="btn bp" onClick={()=>go("file")}><Ic n="file" s={15}/> File Case Now</button>
          <button className="btn bo" onClick={()=>{setRes(null);setDesc("");}}>Analyze Another</button>
        </div>
      </div>)}
    </div>
  </div>);
}

/* ── Citizen Dashboard ── */
function CDash(){
  const api=useApi();const{go}=useNav();const{user}=useAuth();
  const{data,ld}=useFetch(()=>api("/dashboard/citizen"));
  if(ld)return<AL><div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div></AL>;
  return(<AL>
    <PH title={`Welcome, ${(user?.fullName||"").split(" ")[0]||user?.username}!`} subtitle="Your case overview"
      actions={[<button key="t" className="btn bo sm" onClick={()=>go("triage")}><Ic n="zap" s={13}/> AI Triage</button>,<button key="f" className="btn bp sm" onClick={()=>go("file")}><Ic n="plus" s={13}/> File Case</button>]}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(155px,1fr))",gap:14,marginBottom:24}}>
      <SC icon="bag" label="Total Cases" value={data?.myCases} color={G.nv}/>
      <SC icon="cal" label="Upcoming Hearings" value={data?.pendingHearings??0} color={G.bl}/>
      <SC icon="msg" label="ODR Sessions" value={data?.odrSessions??0} color={G.pu}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
      <div className="card" style={{padding:20}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}><h3 style={{fontSize:15,fontWeight:700}}>Recent Cases</h3><button className="btn bg_ sm" style={{color:G.bl}} onClick={()=>go("my-cases")}>View All →</button></div>
        {data?.recentCases?.length?data.recentCases.map((c)=>(
          <div key={c.id} style={{padding:"10px 0",borderBottom:"1px solid #E5E7EB",cursor:"pointer"}} onClick={()=>go("case",{id:c.id})}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div><div style={{fontSize:14,fontWeight:600,color:G.nv}}>{c.title}</div><div style={{fontSize:12,color:G.mu,marginTop:2}}>{c.caseNumber}</div></div>
              <SB v={c.caseStatus}/>
            </div>
          </div>
        )):<div className="es"><Ic n="bag" s={38}/><p>No cases yet. File your first!</p></div>}
      </div>
      <div className="card" style={{padding:20}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}><h3 style={{fontSize:15,fontWeight:700}}>Recent Notifications</h3><button className="btn bg_ sm" style={{color:G.bl}} onClick={()=>go("notifs")}>View All →</button></div>
        {data?.recentNotifications?.length?data.recentNotifications.map(n=>(
          <div key={n.id} style={{padding:"10px 0",borderBottom:"1px solid #E5E7EB"}}>
            <div style={{fontSize:14,fontWeight:n.isRead?400:600,color:n.isRead?G.tx:G.nv}}>{n.title}</div>
            <div style={{fontSize:12,color:G.mu,marginTop:2}}>{n.message?.slice(0,72)}</div>
          </div>
        )):<div className="es"><Ic n="bell" s={38}/><p>No notifications yet</p></div>}
      </div>
    </div>
  </AL>);
}

/* ── File Case ── */
function FileCase(){
  const api=useApi();const toast=useToast();const{go}=useNav();
  const[f,setF]=useState({title:"",description:"",caseType:"",respondentId:"",petitionerLawyerId:"",courtName:"",courtLocation:"",isUrgent:false});
  const[ld,setLd]=useState(false);
  const TYPES=["LANDLORD_TENANT","SALARY_DISPUTE","PROPERTY_DISPUTE","FAMILY_MATTER","CONSUMER_COMPLAINT","MOTOR_ACCIDENT","CRIMINAL","CIVIL_DEBT","CONTRACT_DISPUTE","LABOUR_DISPUTE","CHEQUE_BOUNCE","DIVORCE","MAINTENANCE","OTHER"];
  const sub=()=>{
    if(!f.title||!f.description||!f.caseType){toast("Title, description and type required","warning");return;}
    setLd(true);
    const body={...f,respondentId:f.respondentId?parseInt(f.respondentId):undefined,petitionerLawyerId:f.petitionerLawyerId?parseInt(f.petitionerLawyerId):undefined};
    api("/cases",{method:"POST",body:JSON.stringify(body)})
      .then(c=>{toast("Case filed! No: "+c.caseNumber,"success");go("case",{id:c.id});})
      .catch(e=>toast(e.message,"error")).finally(()=>setLd(false));
  };
  return(<AL>
    <PH title="File New Case" subtitle="Submit your case for judicial review"/>
    <div style={{maxWidth:660}}>
      <div className="card" style={{padding:28,marginBottom:16}}>
        <div style={{fontSize:12,fontWeight:700,color:G.mu,textTransform:"uppercase",letterSpacing:.5,marginBottom:16}}>Case Details</div>
        <Fld label="Title" req ch={<input className="inp" placeholder="Brief case title" value={f.title} onChange={e=>setF(p=>({...p,title:e.target.value}))}/>}/>
        <Fld label="Case Type" req ch={<select className="sel" value={f.caseType} onChange={e=>setF(p=>({...p,caseType:e.target.value}))}><option value="">— Select type —</option>{TYPES.map(t=><option key={t} value={t}>{t.replace(/_/g," ")}</option>)}</select>}/>
        <Fld label="Full Description" req ch={<textarea className="inp" rows={6} placeholder="Describe the issue in detail..." value={f.description} onChange={e=>setF(p=>({...p,description:e.target.value}))} style={{resize:"vertical"}}/>}/>
      </div>
      <div className="card" style={{padding:28,marginBottom:16}}>
        <div style={{fontSize:12,fontWeight:700,color:G.mu,textTransform:"uppercase",letterSpacing:.5,marginBottom:16}}>Parties & Court (Optional)</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:13}}>
          <Fld label="Respondent User ID" ch={<input className="inp" type="number" placeholder="(optional)" value={f.respondentId} onChange={e=>setF(p=>({...p,respondentId:e.target.value}))}/>}/>
          <Fld label="Lawyer User ID" ch={<input className="inp" type="number" placeholder="(optional)" value={f.petitionerLawyerId} onChange={e=>setF(p=>({...p,petitionerLawyerId:e.target.value}))}/>}/>
          <Fld label="Court Name" ch={<input className="inp" placeholder="e.g., District Court, Pune" value={f.courtName} onChange={e=>setF(p=>({...p,courtName:e.target.value}))}/>}/>
          <Fld label="Court Location" ch={<input className="inp" placeholder="City / State" value={f.courtLocation} onChange={e=>setF(p=>({...p,courtLocation:e.target.value}))}/>}/>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:11,padding:13,background:G.rb,borderRadius:9,cursor:"pointer",marginTop:8}} onClick={()=>setF(p=>({...p,isUrgent:!p.isUrgent}))}>
          <div style={{width:19,height:19,borderRadius:5,border:`2px solid ${f.isUrgent?G.rd:G.bd}`,background:f.isUrgent?G.rd:"#fff",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{f.isUrgent&&<Ic n="check" s={11} c="#fff"/>}</div>
          <div><div style={{fontSize:14,fontWeight:600,color:G.rd}}>Mark as URGENT</div><div style={{fontSize:12,color:G.mu}}>Bail, domestic violence, child custody — rises to top of cause list</div></div>
        </div>
      </div>
      <div style={{display:"flex",gap:11}}><button className="btn bp lg" onClick={sub} disabled={ld}>{ld?<Sp s={17}/>:<><Ic n="file" s={17}/> File Case</>}</button><button className="btn bo lg" onClick={()=>go("my-cases")}>Cancel</button></div>
    </div>
  </AL>);
}

/* ── My Cases ── */
function MyCases(){
  const api=useApi();const{go}=useNav();
  const[q,setQ]=useState("");
  const{data:raw,ld,reload}=useFetch(()=>api("/cases/my?size=100&page=0"));
  const cases=raw?.content||[];
  const filt=cases.filter(c=>!q||c.title?.toLowerCase().includes(q.toLowerCase())||c.caseNumber?.toLowerCase().includes(q.toLowerCase()));
  return(<AL>
    <PH title="My Cases" subtitle={`${cases.length} total`} actions={[<button key="f" className="btn bp sm" onClick={()=>go("file")}><Ic n="plus" s={13}/> New Case</button>]}/>
    <div style={{marginBottom:13}}><div style={{position:"relative",maxWidth:270}}><Ic n="search" s={15} c={G.mu} st={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)"}}/><input className="inp" placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} style={{paddingLeft:36}}/></div></div>
    {ld?<div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div>:(
      <div className="tw"><table>
        <thead><tr><th>Case Number</th><th>Title</th><th>Type</th><th>Status</th><th>Priority</th><th>Next Hearing</th><th></th></tr></thead>
        <tbody>{filt.length?filt.map(c=>(
          <tr key={c.id} style={{cursor:"pointer"}} onClick={()=>go("case",{id:c.id})}>
            <td><span style={{fontFamily:"'DM Mono',monospace",fontSize:12,color:G.bl}}>{c.caseNumber}</span></td>
            <td style={{fontSize:13,fontWeight:600,maxWidth:190}}>{c.title}</td>
            <td><span className="bdg bin">{c.caseType?.replace(/_/g," ")}</span></td>
            <td><SB v={c.caseStatus}/></td><td><PB v={c.priorityLevel}/></td>
            <td style={{fontSize:12,color:G.mu}}>{c.nextHearingDate||"—"}</td>
            <td><button className="btn bg_ sm" onClick={e=>{e.stopPropagation();go("case",{id:c.id});}}><Ic n="eye" s={13}/> View</button></td>
          </tr>
        )):<tr><td colSpan={7}><div className="es"><Ic n="bag" s={38}/><h3>No cases found</h3></div></td></tr>}</tbody>
      </table></div>
    )}
  </AL>);
}

/* ── Case Detail ── */
function CaseDetail(){
  const api=useApi();const toast=useToast();const{go,par}=useNav();
  const id=par?.id;
  const tok=useAuth().tok;
  const[tab,setTab]=useState("overview");
  const[sAdj,setSAdj]=useState(false);const[sOdr,setSOdr]=useState(false);
  const[af,setAf]=useState({reason:"",originalDate:"",newDate:""});const[ot,setOt]=useState("CHAT");
  const fr=useRef(null);const[dt,setDt]=useState("PETITION");const[ddc,setDdc]=useState("");

  const{data:cd,ld,reload}=useFetch(()=>id?api(`/cases/${id}`):Promise.resolve(null),[id]);
  const{data:docs,reload:rdocs}=useFetch(()=>id?api(`/documents/case/${id}`):Promise.resolve([]),[id]);
  const{data:hrs}=useFetch(()=>id?api(`/hearings/case/${id}`):Promise.resolve([]),[id]);
  const{data:adjs,reload:radj}=useFetch(()=>id?api(`/adjournments/case/${id}`):Promise.resolve([]),[id]);

  if(!id)return<AL><div className="es card" style={{padding:60}}><Ic n="alert" s={38} c={G.rd}/><h3>No case selected</h3><button className="btn bp" style={{marginTop:10}} onClick={()=>go("my-cases")}>Go to My Cases</button></div></AL>;
  if(ld)return<AL><div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div></AL>;
  if(!cd)return<AL><div className="es card" style={{padding:60}}><Ic n="alert" s={38} c={G.rd}/><h3>Case not found</h3><button className="btn bp" style={{marginTop:10}} onClick={()=>go("my-cases")}>Go to My Cases</button></div></AL>;

  const docList=Array.isArray(docs)?docs:[];
  const hrList=Array.isArray(hrs)?hrs:[];
  const adjList=Array.isArray(adjs)?adjs:[];

  const subAdj=()=>{
    if(!af.reason||!af.originalDate||!af.newDate){toast("All fields required","warning");return;}
    api("/adjournments/request",{method:"POST",body:JSON.stringify({caseId:parseInt(id),...af})})
      .then(()=>{toast("Adjournment request submitted","success");setSAdj(false);radj();}).catch(e=>toast(e.message,"error"));
  };
  const subOdr=()=>{
    api("/odr/initiate",{method:"POST",body:JSON.stringify({caseId:parseInt(id),sessionType:ot})})
      .then(()=>{toast("ODR initiated!","success");setSOdr(false);reload();}).catch(e=>toast(e.message,"error"));
  };
  const upDoc=(file)=>{
    const fd=new FormData();fd.append("file",file);fd.append("documentType",dt);if(ddc)fd.append("description",ddc);
    fetch(`${B}/documents/upload/${id}`,{method:"POST",headers:{Authorization:`Bearer ${tok}`},body:fd})
      .then(r=>{if(!r.ok)throw new Error("Upload failed");return r.json();}).then(()=>{toast("Uploaded","success");rdocs();}).catch(e=>toast(e.message,"error"));
  };

  return(<AL>
    <div className="card" style={{padding:24,marginBottom:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:13}}>
        <div style={{flex:1}}>
          <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:7,flexWrap:"wrap"}}>
            <span style={{fontFamily:"'DM Mono',monospace",fontSize:12,color:G.bl,background:G.bb,padding:"3px 9px",borderRadius:6}}>{cd.caseNumber}</span>
            {cd.isUrgent&&<span className="bdg bcr">🔴 URGENT</span>}
          </div>
          <h1 style={{fontSize:20,fontWeight:800,color:G.nv,marginBottom:9}}>{cd.title}</h1>
          <div style={{display:"flex",gap:7,flexWrap:"wrap"}}><SB v={cd.caseStatus}/><PB v={cd.priorityLevel}/><span className="bdg bin">{cd.caseType?.replace(/_/g," ")}</span></div>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {cd.odrEligible&&["TRIAGE","FILED"].includes(cd.caseStatus)&&<button className="btn bo sm" onClick={()=>setSOdr(true)}><Ic n="msg" s={13}/> Initiate ODR</button>}
          <button className="btn bo sm" onClick={()=>setSAdj(true)}><Ic n="cal" s={13}/> Request Adjournment</button>
        </div>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:11,marginBottom:16}}>
      {[{l:"Priority Score",v:`${cd.priorityScore||0}/100`,co:cd.priorityScore>=85?G.rd:cd.priorityScore>=65?G.or:G.bl},{l:"Adjournments",v:`${cd.adjournmentCount||0}/${cd.maxAdjournments||3}`,co:(cd.adjournmentCount||0)>=(cd.maxAdjournments||3)?G.rd:G.gn},{l:"Filed",v:cd.filingDate||"—",co:G.nv},{l:"Next Hearing",v:cd.nextHearingDate||"TBD",co:G.pu}].map(s=>(
        <div key={s.l} className="card" style={{padding:13,textAlign:"center"}}><div style={{fontSize:17,fontWeight:800,color:s.co}}>{s.v}</div><div style={{fontSize:11,color:G.mu,marginTop:3}}>{s.l}</div></div>
      ))}
    </div>
    <div style={{display:"flex",gap:4,marginBottom:16,background:"#fff",padding:4,borderRadius:11,width:"fit-content",border:"1px solid #E5E7EB"}}>
      {["overview","documents","hearings","adjournments"].map(t=>(
        <button key={t} onClick={()=>setTab(t)} style={{padding:"7px 15px",borderRadius:8,border:"none",cursor:"pointer",fontSize:13,fontWeight:600,background:tab===t?G.nv:"transparent",color:tab===t?"#fff":G.mu,transition:"all .15s"}}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>
      ))}
    </div>

    {tab==="overview"&&(<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <div className="card" style={{padding:20}}><h3 style={{fontSize:14,fontWeight:700,marginBottom:11}}>Description</h3><p style={{fontSize:14,color:G.tx,lineHeight:1.8}}>{cd.description}</p></div>
      <div className="card" style={{padding:20}}>
        <h3 style={{fontSize:14,fontWeight:700,marginBottom:11}}>Parties</h3>
        {[["Petitioner",cd.petitioner],["Respondent",cd.respondent],["P. Lawyer",cd.petitionerLawyer],["Judge",cd.assignedJudge],["Mediator",cd.mediator]].filter(([,d])=>d).map(([l,d])=>(
          <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #E5E7EB"}}><span style={{fontSize:13,color:G.mu,fontWeight:600}}>{l}</span><span style={{fontSize:13,fontWeight:600,color:G.nv}}>{d?.fullName}</span></div>
        ))}
        <div style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #E5E7EB"}}><span style={{fontSize:13,color:G.mu,fontWeight:600}}>Court</span><span style={{fontSize:13,color:G.nv}}>{cd.courtName||"—"}</span></div>
      </div>
      {cd.aiRecommendation&&(<div className="card" style={{padding:20,gridColumn:"1/-1",background:G.sf+"06",borderColor:G.sf+"33"}}>
        <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:7}}><Ic n="zap" s={17} c={G.sd}/><h3 style={{fontSize:14,fontWeight:700,color:G.sd}}>AI Recommendation</h3></div>
        <p style={{fontSize:14,color:G.tx,lineHeight:1.7}}>{cd.aiRecommendation}</p>
      </div>)}
    </div>)}

    {tab==="documents"&&(<div>
      <div className="card" style={{padding:18,marginBottom:13}}>
        <div style={{fontSize:13,fontWeight:700,marginBottom:11}}>Upload Document</div>
        <div style={{display:"flex",gap:11,flexWrap:"wrap",alignItems:"flex-end"}}>
          <div style={{minWidth:150}}><label className="lbl">Type</label><select className="sel" value={dt} onChange={e=>setDt(e.target.value)}>{["PETITION","REPLY","EVIDENCE","AFFIDAVIT","ORDER","JUDGMENT","NOTICE","CONTRACT","ID_PROOF","OTHER"].map(t=><option key={t}>{t}</option>)}</select></div>
          <div style={{flex:1,minWidth:170}}><label className="lbl">Description</label><input className="inp" placeholder="Brief description..." value={ddc} onChange={e=>setDdc(e.target.value)}/></div>
          <div><input type="file" ref={fr} style={{display:"none"}} onChange={e=>{if(e.target.files[0])upDoc(e.target.files[0]);}}/><button className="btn bp sm" onClick={()=>fr.current?.click()}><Ic n="up" s={13}/> Upload</button></div>
        </div>
      </div>
      <div className="tw"><table>
        <thead><tr><th>File</th><th>Type</th><th>Description</th><th>Date</th><th>Action</th></tr></thead>
        <tbody>{docList.length?docList.map(d=>(
          <tr key={d.id}><td style={{fontSize:13}}>{d.originalName}</td><td><span className="bdg bin">{d.documentType}</span></td><td style={{fontSize:13,color:G.mu}}>{d.description||"—"}</td><td style={{fontSize:12}}>{d.uploadedAt?.split("T")[0]}</td>
          <td><a href={`${B}/documents/download/${d.id}`} target="_blank" rel="noreferrer"><button className="btn bg_ sm"><Ic n="dl" s={13}/> Download</button></a></td></tr>
        )):<tr><td colSpan={5}><div className="es"><Ic n="folder" s={38}/><p>No documents yet</p></div></td></tr>}</tbody>
      </table></div>
    </div>)}

    {tab==="hearings"&&(<div className="tw"><table>
      <thead><tr><th>Date</th><th>Time</th><th>Room</th><th>Type</th><th>Status</th><th>Outcome</th></tr></thead>
      <tbody>{hrList.length?hrList.map(h=>(
        <tr key={h.id}><td style={{fontWeight:600}}>{h.hearingDate}</td><td>{h.hearingTime||"—"}</td><td>{h.courtRoom||"—"}</td>
        <td><span className="bdg bin">{h.hearingType}</span></td>
        <td><span className={`bdg ${h.status==="COMPLETED"?"bok":h.status==="ADJOURNED"?"bwa":"bin"}`}>{h.status}</span></td>
        <td style={{fontSize:13,color:G.mu}}>{h.outcome||"—"}</td></tr>
      )):<tr><td colSpan={6}><div className="es"><Ic n="cal" s={38}/><p>No hearings scheduled</p></div></td></tr>}</tbody>
    </table></div>)}

    {tab==="adjournments"&&(<div className="tw"><table>
      <thead><tr><th>Reason</th><th>Original</th><th>New Date</th><th>Status</th><th>Flagged?</th><th>Remarks</th></tr></thead>
      <tbody>{adjList.length?adjList.map(a=>(
        <tr key={a.id}><td style={{fontSize:13,maxWidth:190}}>{a.reason}</td><td style={{fontSize:13}}>{a.originalDate}</td><td style={{fontSize:13}}>{a.newDate}</td>
        <td><span className={`bdg ${a.status==="APPROVED"?"bok":a.status==="REJECTED"?"ber":a.status==="AUTO_FLAGGED"?"bcr":"bwa"}`}>{a.status}</span></td>
        <td>{a.isAbuseFlagged?<span className="bdg bcr">⚠ YES</span>:<span className="bdg bok">✓ No</span>}</td>
        <td style={{fontSize:13,color:G.mu}}>{a.judgeRemarks||"—"}</td></tr>
      )):<tr><td colSpan={6}><div className="es"><Ic n="cal" s={38}/><p>No adjournments</p></div></td></tr>}</tbody>
    </table></div>)}

    {sAdj&&(<Mdl title="Request Adjournment" onClose={()=>setSAdj(false)} footer={[<button key="c" className="btn bo" onClick={()=>setSAdj(false)}>Cancel</button>,<button key="s" className="btn bp" onClick={subAdj}><Ic n="snd" s={13}/> Submit</button>]}>
      {(cd.adjournmentCount||0)>=(cd.maxAdjournments||3)&&<div style={{padding:11,background:G.rb,borderRadius:9,marginBottom:13,fontSize:13,color:G.rd}}>⚠️ Abuse warning: Case exceeded max limit. Will be auto-flagged.</div>}
      <Fld label="Reason" req ch={<textarea className="inp" rows={3} value={af.reason} onChange={e=>setAf(p=>({...p,reason:e.target.value}))}/>}/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:13}}>
        <Fld label="Current Date" req ch={<input className="inp" type="date" value={af.originalDate} onChange={e=>setAf(p=>({...p,originalDate:e.target.value}))}/>}/>
        <Fld label="New Date" req ch={<input className="inp" type="date" value={af.newDate} onChange={e=>setAf(p=>({...p,newDate:e.target.value}))}/>}/>
      </div>
    </Mdl>)}
    {sOdr&&(<Mdl title="Initiate Online Dispute Resolution" onClose={()=>setSOdr(false)} footer={[<button key="c" className="btn bo" onClick={()=>setSOdr(false)}>Cancel</button>,<button key="s" className="btn bp" onClick={subOdr}><Ic n="snd" s={13}/> Initiate</button>]}>
      <Fld label="Session Type" ch={<select className="sel" value={ot} onChange={e=>setOt(e.target.value)}>{["CHAT","VIDEO","HYBRID"].map(t=><option key={t}>{t}</option>)}</select>}/>
      <div style={{padding:11,background:G.gb,borderRadius:9,fontSize:13,color:G.gn,marginTop:8}}>✓ ODR eligible. Mediator auto-assigned. Both parties receive session link.</div>
    </Mdl>)}
  </AL>);
}

/* ── Judge Dashboard ── */
function JDash(){
  const api=useApi();const{go}=useNav();const{user}=useAuth();
  const{data,ld}=useFetch(()=>api("/dashboard/judge"));
  if(ld)return<AL><div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div></AL>;
  return(<AL>
    <PH title="Judge Dashboard" subtitle={`${user?.fullName} — ${new Date().toDateString()}`} actions={[<button key="cl" className="btn bp sm" onClick={()=>go("cause-list")}><Ic n="awd" s={13}/> Full Cause List</button>]}/>
    {(data?.abuseAdjournmentFlags||0)>0&&(<div style={{background:G.rb,border:`1px solid ${G.rd}33`,borderRadius:11,padding:13,marginBottom:16,display:"flex",alignItems:"center",gap:11}}>
      <Ic n="alert" s={19} c={G.rd}/>
      <div style={{flex:1}}><div style={{fontWeight:700,color:G.rd}}>⚠️ {data.abuseAdjournmentFlags} Adjournment Abuse Alert{data.abuseAdjournmentFlags>1?"s":""}</div><div style={{fontSize:13,color:G.mu}}>Immediate review needed</div></div>
      <button className="btn brd sm" onClick={()=>go("flagged")}>Review Now</button>
    </div>)}
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(145px,1fr))",gap:13,marginBottom:24}}>
      <SC icon="bag" label="Active Cases" value={data?.totalActiveCases} color={G.nv}/>
      <SC icon="cal" label="Hearings Today" value={data?.hearingsTodayCount} color={G.bl}/>
      <SC icon="clk" label="Pending Adj." value={data?.pendingAdjournmentRequests} color={G.or}/>
      <SC icon="alert" label="Abuse Flags" value={data?.abuseAdjournmentFlags} color={G.rd}/>
      <SC icon="check" label="Disposed/Month" value={data?.disposedThisMonth} color={G.gn}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
      <div className="card" style={{padding:20}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:13}}><h3 style={{fontSize:15,fontWeight:700}}>Today's Cause List (Top Priority)</h3><button className="btn bg_ sm" style={{color:G.bl}} onClick={()=>go("cause-list")}>Full List →</button></div>
        <div className="tw" style={{borderRadius:8}}><table>
          <thead><tr><th>#</th><th>Case No.</th><th>Title</th><th>Priority</th><th>Hearing</th><th></th></tr></thead>
          <tbody>{data?.todaysCauseList?.length?data.todaysCauseList.slice(0,8).map((c,i)=>(
            <tr key={c.id||i}><td style={{fontWeight:700,color:G.mu}}>{i+1}</td>
            <td><span style={{fontFamily:"'DM Mono',monospace",fontSize:11}}>{c.caseNumber}</span></td>
            <td style={{fontSize:13,maxWidth:150}}>{c.title?.slice(0,34)}{c.isUrgent&&<span className="bdg bcr" style={{marginLeft:5,fontSize:10}}>URGENT</span>}</td>
            <td><PB v={c.priorityLevel}/></td><td style={{fontSize:12}}>{c.nextHearingDate||"—"}</td>
            <td>{c.id&&<button className="btn bg_ sm" onClick={()=>go("case",{id:c.id})}><Ic n="eye" s={13}/></button>}</td></tr>
          )):<tr><td colSpan={6}><div className="es" style={{padding:18}}><p>No active cases assigned yet</p></div></td></tr>}</tbody>
        </table></div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:16}}>
        <div className="card" style={{padding:20}}>
          <h3 style={{fontSize:14,fontWeight:700,marginBottom:11}}>🔴 Urgent Cases</h3>
          {data?.urgentCases?.length?data.urgentCases.slice(0,4).map(c=>(<div key={c.id} style={{padding:"8px 0",borderBottom:"1px solid #E5E7EB",cursor:"pointer"}} onClick={()=>c.id&&go("case",{id:c.id})}><div style={{fontSize:13,fontWeight:600,color:G.nv}}>{c.title?.slice(0,38)}</div><div style={{fontSize:11,color:G.mu,marginTop:2}}>{c.caseNumber}</div></div>)):<div style={{fontSize:13,color:G.gn}}>✓ No urgent cases</div>}
        </div>
        <div className="card" style={{padding:20}}>
          <h3 style={{fontSize:14,fontWeight:700,marginBottom:11}}>Cases by Status</h3>
          {data?.casesByStatus&&Object.keys(data.casesByStatus).length?Object.entries(data.casesByStatus).slice(0,6).map(([s,n])=>(<div key={s} style={{display:"flex",justifyContent:"space-between",padding:"5px 0"}}><span style={{fontSize:12,color:G.mu}}>{s.replace(/_/g," ")}</span><span style={{fontSize:13,fontWeight:700,color:G.nv}}>{n}</span></div>)):<div style={{fontSize:13,color:G.mu}}>No data yet</div>}
        </div>
      </div>
    </div>
  </AL>);
}

/* ── Cause List ── */
function CauseList(){
  const api=useApi();const{go}=useNav();
  const[date,setDate]=useState(new Date().toISOString().split("T")[0]);
  const{data,ld}=useFetch(()=>api(`/dashboard/cause-list?date=${date}`),[date]);
  const list=Array.isArray(data)?data:[];
  return(<AL>
    <PH title="Daily Cause List" subtitle="AI-prioritized — highest priority heard first" actions={[<input key="d" className="inp" type="date" value={date} onChange={e=>setDate(e.target.value)} style={{width:155}}/>]}/>
    {ld?<div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div>:(
      <div className="tw"><table>
        <thead><tr><th>#</th><th>Case No.</th><th>Title</th><th>Time</th><th>Stage</th><th>Score</th><th>Urgency</th><th></th></tr></thead>
        <tbody>{list.length?list.map((c,i)=>(
          <tr key={i}><td style={{fontWeight:700,color:G.mu}}>{c.serialNumber||i+1}</td>
          <td><span style={{fontFamily:"'DM Mono',monospace",fontSize:12,color:G.bl}}>{c.caseNumber}</span></td>
          <td style={{fontSize:13,fontWeight:600,maxWidth:170}}>{(c.caseTitle||"")?.slice(0,42)}</td>
          <td style={{fontSize:13}}>{c.hearingTime||"—"}</td>
          <td><span className="bdg bin">{c.stage||"—"}</span></td>
          <td><div style={{display:"flex",alignItems:"center",gap:7}}><div style={{width:55,height:5,background:G.bd,borderRadius:2}}><div style={{height:"100%",borderRadius:2,background:(c.priorityScore||0)>=85?G.rd:(c.priorityScore||0)>=65?G.or:G.bl,width:`${c.priorityScore||0}%`}}/></div><span style={{fontSize:13,fontWeight:700}}>{c.priorityScore||0}</span></div></td>
          <td>{c.urgencyFlag?<span className="bdg bcr">{c.urgencyFlag}</span>:"—"}</td>
          <td>{c.id&&<button className="btn bg_ sm" onClick={()=>go("case",{id:c.id})}><Ic n="eye" s={13}/></button>}</td></tr>
        )):<tr><td colSpan={8}><div className="es"><Ic n="cal" s={38}/><h3>No cases for {date}</h3></div></td></tr>}</tbody>
      </table></div>
    )}
  </AL>);
}

/* ── Judge Cases ── */
function JCases(){
  const api=useApi();const{go}=useNav();
  const{data:raw,ld}=useFetch(()=>api("/cases/judge?size=100&page=0"));
  const cases=raw?.content||[];
  return(<AL>
    <PH title="My Assigned Cases" subtitle={`${cases.length} cases`}/>
    {ld?<div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div>:(
      <div className="tw"><table>
        <thead><tr><th>Case No.</th><th>Title</th><th>Type</th><th>Status</th><th>Score</th><th>Adj.</th><th>Hearing</th><th></th></tr></thead>
        <tbody>{cases.length?cases.map(c=>(
          <tr key={c.id} style={{background:c.isUrgent?G.rd+"04":"#fff",cursor:"pointer"}} onClick={()=>go("case",{id:c.id})}>
            <td><span style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:G.bl}}>{c.caseNumber}</span>{c.isUrgent&&<span className="bdg bcr" style={{marginLeft:5,fontSize:10}}>URGENT</span>}</td>
            <td style={{fontSize:13,fontWeight:600}}>{c.title?.slice(0,40)}</td>
            <td><span className="bdg bin" style={{fontSize:11}}>{c.caseType?.replace(/_/g," ")}</span></td>
            <td><SB v={c.caseStatus}/></td>
            <td><div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:46,height:4,background:G.bd,borderRadius:2}}><div style={{height:"100%",borderRadius:2,background:(c.priorityScore||0)>=85?G.rd:(c.priorityScore||0)>=65?G.or:G.bl,width:`${c.priorityScore||0}%`}}/></div><span style={{fontSize:12,fontWeight:700}}>{c.priorityScore||0}</span></div></td>
            <td style={{color:(c.adjournmentCount||0)>=(c.maxAdjournments||3)?G.rd:G.tx,fontWeight:600,fontSize:13}}>{c.adjournmentCount||0}/{c.maxAdjournments||3}</td>
            <td style={{fontSize:12}}>{c.nextHearingDate||"—"}</td>
            <td><button className="btn bg_ sm" onClick={e=>{e.stopPropagation();go("case",{id:c.id});}}><Ic n="eye" s={13}/></button></td>
          </tr>
        )):<tr><td colSpan={8}><div className="es"><Ic n="bag" s={38}/><h3>No cases assigned yet</h3></div></td></tr>}</tbody>
      </table></div>
    )}
  </AL>);
}

/* ── Flagged Adjournments ── */
function Flagged(){
  const api=useApi();const toast=useToast();const{go}=useNav();
  const{data,ld,reload}=useFetch(()=>api("/adjournments/flagged"));
  const[mdl,setMdl]=useState(null);
  const items=Array.isArray(data)?data:[];
  const decide=()=>{
    api(`/adjournments/${mdl.id}/decision`,{method:"PUT",body:JSON.stringify({status:mdl.type,judgeRemarks:mdl.r||""})})
      .then(()=>{toast(`${mdl.type==="APPROVED"?"Approved":"Rejected"}!`,"success");setMdl(null);reload();}).catch(e=>toast(e.message,"error"));
  };
  return(<AL>
    <PH title="⚠️ Flagged Adjournments" subtitle="Adjournment abuse — exceeding maximum allowed limits"/>
    {ld?<div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div>:
      items.length===0?<div className="es card" style={{padding:60}}><Ic n="check" s={46} c={G.gn}/><h3>No abuse flags!</h3><p>All adjournments are within limits.</p></div>:
      <div style={{display:"flex",flexDirection:"column",gap:13}}>
        {items.map(a=>(<div key={a.id} className="card" style={{padding:22,border:`1px solid ${G.rd}33`,background:G.rd+"02"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:11}}>
            <div style={{flex:1}}>
              <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:7}}><span className="bdg bcr">⚠ AUTO FLAGGED</span><span style={{fontFamily:"'DM Mono',monospace",fontSize:12,color:G.bl}}>{a.caseNumber}</span></div>
              <div style={{fontSize:14,fontWeight:700,color:G.nv,marginBottom:4}}>Reason: {a.reason}</div>
              <div style={{fontSize:13,color:G.rd,marginBottom:4}}>{a.abuseReason}</div>
              <div style={{fontSize:12,color:G.mu}}>Original: {a.originalDate} → New: {a.newDate} · Filed: {a.createdAt?.split("T")[0]}</div>
            </div>
            <div style={{display:"flex",gap:7}}>{a.caseId&&<button className="btn bg_ sm" onClick={()=>go("case",{id:a.caseId})}><Ic n="eye" s={13}/> Case</button>}<button className="btn brd sm" onClick={()=>setMdl({id:a.id,type:"REJECTED",r:""})}>Reject</button><button className="btn bgn sm" onClick={()=>setMdl({id:a.id,type:"APPROVED",r:""})}>Approve</button></div>
          </div>
        </div>))}
      </div>
    }
    {mdl&&(<Mdl title={`${mdl.type==="APPROVED"?"Approve":"Reject"} Adjournment`} onClose={()=>setMdl(null)} footer={[<button key="c" className="btn bo" onClick={()=>setMdl(null)}>Cancel</button>,<button key="s" className={`btn ${mdl.type==="APPROVED"?"bgn":"brd"}`} onClick={decide}>Confirm</button>]}>
      <Fld label="Judge Remarks" ch={<textarea className="inp" rows={3} placeholder="Enter remarks..." onChange={e=>setMdl(m=>({...m,r:e.target.value}))}/>}/>
    </Mdl>)}
  </AL>);
}

/* ── Admin Dashboard ── */
function ADash(){
  const api=useApi();
  const{data,ld}=useFetch(()=>api("/dashboard/admin"));
  if(ld)return<AL><div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div></AL>;
  return(<AL>
    <PH title="Admin Dashboard" subtitle="System-wide analytics"/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(145px,1fr))",gap:13,marginBottom:24}}>
      <SC icon="bag" label="Total Cases" value={data?.totalCases} color={G.nv}/>
      <SC icon="clk" label="Active" value={data?.activeCases} color={G.bl}/>
      <SC icon="check" label="Disposed" value={data?.disposedCases} color={G.gn}/>
      <SC icon="msg" label="ODR Settled" value={data?.odrSettledCases} color={G.pu}/>
      <SC icon="zap" label="Triage Today" value={data?.triageRequestsToday} color={G.sd}/>
      <SC icon="alert" label="Abuse Flags" value={data?.totalAdjournmentAbuses} color={G.rd}/>
      <SC icon="users" label="Total Users" value={data?.totalUsers} color={G.nv}/>
      <SC icon="shd" label="ODR Reduction" value={data?.caseReductionPercentage!=null?`${Number(data.caseReductionPercentage).toFixed(1)}%`:"0%"} color={G.gn}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
      <div className="card" style={{padding:20}}>
        <h3 style={{fontSize:15,fontWeight:700,marginBottom:14}}>Cases by Type</h3>
        {data?.casesByType&&Object.keys(data.casesByType).length?Object.entries(data.casesByType).slice(0,8).map(([t,n])=>(
          <div key={t} style={{marginBottom:9}}><div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:3}}><span style={{fontWeight:600}}>{t.replace(/_/g," ")}</span><span style={{color:G.mu}}>{n}</span></div><div style={{height:5,background:G.bd,borderRadius:2}}><div style={{height:"100%",background:G.nv,borderRadius:2,width:`${Math.min(100,(Number(n)/(data?.totalCases||1))*100*6)}%`,transition:"width .6s"}}/></div></div>
        )):<div style={{fontSize:14,color:G.mu}}>No data yet</div>}
      </div>
      <div className="card" style={{padding:20}}>
        <h3 style={{fontSize:15,fontWeight:700,marginBottom:14}}>Cases by Status</h3>
        {data?.casesByStatus&&Object.keys(data.casesByStatus).length?Object.entries(data.casesByStatus).map(([s,n])=>(<div key={s} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #E5E7EB"}}><SB v={s}/><span style={{fontSize:15,fontWeight:800,color:G.nv}}>{n}</span></div>)):<div style={{fontSize:14,color:G.mu}}>No data yet</div>}
      </div>
    </div>
  </AL>);
}

/* ── All Cases (Admin) ── */
function AllCases(){
  const api=useApi();const{go}=useNav();
  const[q,setQ]=useState("");const[sf,setSf]=useState("");
  const{data:raw,ld}=useFetch(()=>api(`/cases?${sf?`status=${sf}&`:""}size=100&page=0`),[sf]);
  const cases=(raw?.content||[]).filter(c=>!q||c.title?.toLowerCase().includes(q.toLowerCase())||c.caseNumber?.toLowerCase().includes(q.toLowerCase()));
  return(<AL>
    <PH title="All Cases" subtitle={`${cases.length} cases`}/>
    <div style={{display:"flex",gap:11,marginBottom:14,flexWrap:"wrap"}}>
      <div style={{position:"relative"}}><Ic n="search" s={15} c={G.mu} st={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)"}}/><input className="inp" placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} style={{paddingLeft:35,width:230}}/></div>
      <select className="sel" value={sf} onChange={e=>setSf(e.target.value)} style={{width:190}}><option value="">All Statuses</option>{["TRIAGE","FILED","HEARING_SCHEDULED","ADJOURNED","ODR_IN_PROGRESS","ODR_SETTLED","DISPOSED","CLOSED"].map(s=><option key={s}>{s}</option>)}</select>
    </div>
    {ld?<div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div>:(
      <div className="tw"><table>
        <thead><tr><th>Case No.</th><th>Title</th><th>Type</th><th>Status</th><th>Priority</th><th>Petitioner</th><th>Judge</th><th>Hearing</th><th></th></tr></thead>
        <tbody>{cases.length?cases.map(c=>(
          <tr key={c.id} style={{cursor:"pointer"}} onClick={()=>go("case",{id:c.id})}>
            <td><span style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:G.bl}}>{c.caseNumber}</span></td>
            <td style={{fontSize:13,fontWeight:600,maxWidth:150}}>{c.title?.slice(0,38)}</td>
            <td><span className="bdg bin" style={{fontSize:11}}>{c.caseType?.replace(/_/g," ")}</span></td>
            <td><SB v={c.caseStatus}/></td><td><PB v={c.priorityLevel}/></td>
            <td style={{fontSize:12}}>{c.petitioner?.fullName||"—"}</td>
            <td style={{fontSize:12}}>{c.assignedJudge?.fullName||<span style={{color:G.or,fontSize:11}}>Unassigned</span>}</td>
            <td style={{fontSize:12}}>{c.nextHearingDate||"—"}</td>
            <td><button className="btn bg_ sm" onClick={e=>{e.stopPropagation();go("case",{id:c.id});}}><Ic n="eye" s={13}/></button></td>
          </tr>
        )):<tr><td colSpan={9}><div className="es"><Ic n="bag" s={38}/><h3>No cases found</h3></div></td></tr>}</tbody>
      </table></div>
    )}
  </AL>);
}

/* ── Mediator Dashboard ── */
function MDash(){
  const api=useApi();const{user}=useAuth();const{go}=useNav();
  const{data:raw,ld}=useFetch(()=>api("/odr/mediator/sessions?size=100&page=0"));
  const ss=raw?.content||[];
  const act=ss.filter(s=>["INITIATED","IN_PROGRESS","AWAITING_CONFIRMATION"].includes(s.status));
  const set=ss.filter(s=>s.status==="SETTLED");
  return(<AL>
    <PH title="Mediator Dashboard" subtitle={user?.fullName}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:22}}>
      <SC icon="msg" label="Active Sessions" value={act.length} color={G.bl}/>
      <SC icon="check" label="Settled" value={set.length} color={G.gn}/>
      <SC icon="bag" label="Total Assigned" value={ss.length} color={G.nv}/>
    </div>
    {ld?<div style={{display:"flex",justifyContent:"center",padding:40}}><Sp s={38}/></div>:(
      <div className="card" style={{padding:22}}>
        <h3 style={{fontSize:15,fontWeight:700,marginBottom:14}}>My ODR Sessions</h3>
        <div className="tw"><table>
          <thead><tr><th>Case No.</th><th>Type</th><th>Status</th><th>Agreement</th><th>Next Session</th><th>Action</th></tr></thead>
          <tbody>{ss.length?ss.map(s=>(
            <tr key={s.id}><td><span style={{fontFamily:"'DM Mono',monospace",fontSize:12,color:G.bl}}>{s.caseNumber}</span></td>
            <td><span className="bdg bin">{s.sessionType}</span></td>
            <td><span className={`bdg ${s.status==="SETTLED"?"bok":s.status==="FAILED"?"ber":"bwa"}`}>{s.status}</span></td>
            <td style={{fontSize:12}}>P1:{s.partyOneAgreed?"✅":"❌"} P2:{s.partyTwoAgreed?"✅":"❌"}</td>
            <td style={{fontSize:12}}>{s.nextSessionAt?new Date(s.nextSessionAt).toLocaleDateString():"—"}</td>
            <td><button className="btn bg_ sm" onClick={()=>go("odr",{id:s.caseId||s.id})}><Ic n="eye" s={13}/> Manage</button></td></tr>
          )):<tr><td colSpan={6}><div className="es" style={{padding:28}}><p>No sessions assigned</p></div></td></tr>}</tbody>
        </table></div>
      </div>
    )}
  </AL>);
}

/* ── ODR Detail ── */
function ODRDetail(){
  const api=useApi();const toast=useToast();const{par}=useNav();
  const id=par?.id;
  const[form,setForm]=useState({status:"",sessionNotes:"",settlementTerms:"",nextSessionAt:""});
  const{data:s,ld,reload}=useFetch(()=>id?api(`/odr/case/${id}`):Promise.resolve(null),[id]);
  useEffect(()=>{if(s){setForm({status:s.status||"",sessionNotes:s.sessionNotes||"",settlementTerms:s.settlementTerms||"",nextSessionAt:s.nextSessionAt?.slice(0,16)||""});};},[s?.id]);// eslint-disable-line
  const save=()=>{if(!s)return;api(`/odr/session/${s.id}`,{method:"PUT",body:JSON.stringify(form)}).then(()=>{toast("Saved","success");reload();}).catch(e=>toast(e.message,"error"));};
  if(!id)return<AL><div className="es card" style={{padding:60}}><h3>No session selected</h3></div></AL>;
  if(ld)return<AL><div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div></AL>;
  if(!s)return<AL><div className="es card" style={{padding:60}}><h3>Session not found</h3></div></AL>;
  return(<AL>
    <PH title="ODR Session Management" subtitle={`Case: ${s.caseNumber}`}/>
    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:18}}>
      <div style={{display:"flex",flexDirection:"column",gap:18}}>
        <div className="card" style={{padding:22}}>
          <h3 style={{fontSize:14,fontWeight:700,marginBottom:14}}>Session Info</h3>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11,marginBottom:14}}>
            {[["Type",s.sessionType],["Status",s.status],["Started",s.startedAt?.split("T")[0]||"—"],["Ended",s.endedAt?.split("T")[0]||"—"]].map(([l,v])=>(
              <div key={l} style={{padding:12,background:G.of,borderRadius:9}}><div style={{fontSize:11,color:G.mu,fontWeight:700,textTransform:"uppercase"}}>{l}</div><div style={{fontSize:14,fontWeight:700,color:G.nv,marginTop:3}}>{v}</div></div>
            ))}
          </div>
          {s.sessionLink&&<div style={{padding:12,background:G.bb,borderRadius:9}}><div style={{fontSize:12,fontWeight:700,color:G.bl,marginBottom:3}}>Session Link</div><a href={s.sessionLink} target="_blank" rel="noreferrer" style={{fontSize:13,color:G.bl,wordBreak:"break-all"}}>{s.sessionLink}</a></div>}
        </div>
        <div className="card" style={{padding:22}}>
          <h3 style={{fontSize:14,fontWeight:700,marginBottom:14}}>Update Session</h3>
          <Fld label="Status" ch={<select className="sel" value={form.status} onChange={e=>setForm(p=>({...p,status:e.target.value}))}>{["INITIATED","IN_PROGRESS","AWAITING_CONFIRMATION","SETTLED","FAILED","ESCALATED_TO_COURT"].map(ss=><option key={ss}>{ss}</option>)}</select>}/>
          <Fld label="Session Notes" ch={<textarea className="inp" rows={3} value={form.sessionNotes} onChange={e=>setForm(p=>({...p,sessionNotes:e.target.value}))}/>}/>
          <Fld label="Settlement Terms" ch={<textarea className="inp" rows={3} value={form.settlementTerms} onChange={e=>setForm(p=>({...p,settlementTerms:e.target.value}))}/>}/>
          <Fld label="Next Session" ch={<input className="inp" type="datetime-local" value={form.nextSessionAt} onChange={e=>setForm(p=>({...p,nextSessionAt:e.target.value}))}/>}/>
          <button className="btn bp" onClick={save}><Ic n="check" s={13}/> Save Changes</button>
        </div>
      </div>
      <div className="card" style={{padding:22,height:"fit-content"}}>
        <h3 style={{fontSize:14,fontWeight:700,marginBottom:14}}>Party Agreement</h3>
        {[["Party 1 (Petitioner)",s.partyOneAgreed],["Party 2 (Respondent)",s.partyTwoAgreed]].map(([l,a])=>(
          <div key={l} style={{padding:13,background:a?G.gb:G.of,borderRadius:9,border:`1px solid ${a?G.gn:G.bd}`,marginBottom:10}}>
            <div style={{fontWeight:600,color:a?G.gn:G.tx}}>{a?"✅":"⬜"} {l}</div>
            <div style={{fontSize:12,color:G.mu,marginTop:3}}>{a?"Has agreed to terms":"Awaiting agreement"}</div>
          </div>
        ))}
        {s.partyOneAgreed&&s.partyTwoAgreed&&(<div style={{padding:14,background:G.gb,borderRadius:9,border:`2px solid ${G.gn}`,textAlign:"center"}}><div style={{fontSize:26}}>🎉</div><div style={{fontWeight:700,color:G.gn,marginTop:4}}>CASE SETTLED!</div></div>)}
      </div>
    </div>
  </AL>);
}

/* ── ODR Sessions List ── */
function OdrList(){
  const api=useApi();const{go}=useNav();
  const{data:raw,ld}=useFetch(()=>api("/cases/my?size=100&page=0"));
  const cases=(raw?.content||[]).filter(c=>c.caseStatus?.includes("ODR"));
  return(<AL>
    <PH title="ODR Sessions" subtitle="Your Online Dispute Resolution cases"/>
    {ld?<div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div>:(
      <div className="tw"><table>
        <thead><tr><th>Case No.</th><th>Title</th><th>Status</th><th></th></tr></thead>
        <tbody>{cases.length?cases.map(c=>(
          <tr key={c.id}><td><span style={{fontFamily:"'DM Mono',monospace",fontSize:12}}>{c.caseNumber}</span></td><td style={{fontSize:13,fontWeight:600}}>{c.title}</td><td><SB v={c.caseStatus}/></td>
          <td><button className="btn bg_ sm" onClick={()=>go("case",{id:c.id})}><Ic n="eye" s={13}/> View</button></td></tr>
        )):<tr><td colSpan={4}><div className="es" style={{padding:28}}><p>No ODR sessions</p></div></td></tr>}</tbody>
      </table></div>
    )}
  </AL>);
}

/* ── Adj List ── */
function AdjList(){
  const api=useApi();const{go}=useNav();
  const{data:raw,ld}=useFetch(()=>api("/cases/my?size=100&page=0"));
  const cases=raw?.content||[];
  return(<AL>
    <PH title="Adjournments" subtitle="Manage adjournments for your cases"/>
    {ld?<div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div>:(
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {cases.map(c=>(<div key={c.id} className="card" style={{padding:18,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div><div style={{fontSize:14,fontWeight:700,color:G.nv}}>{c.title}</div><div style={{fontSize:12,color:G.mu,marginTop:2}}>{c.caseNumber} · Adj: <span style={{color:(c.adjournmentCount||0)>=(c.maxAdjournments||3)?G.rd:G.tx,fontWeight:700}}>{c.adjournmentCount||0}/{c.maxAdjournments||3}</span></div></div>
          <button className="btn bo sm" onClick={()=>go("case",{id:c.id})}><Ic n="cal" s={13}/> Manage</button>
        </div>))}
        {cases.length===0&&<div className="es card" style={{padding:56}}><h3>No cases found</h3></div>}
      </div>
    )}
  </AL>);
}

/* ── Notifications ── */
function Notifs(){
  const api=useApi();const toast=useToast();
  const{data:raw,ld,reload}=useFetch(()=>api("/notifications?size=100&page=0"));
  const ns=raw?.content||[];
  const mark=(nid)=>{api(`/notifications/${nid}/read`,{method:"PUT"}).catch(()=>{});reload();};
  const markAll=()=>{api("/notifications/read-all",{method:"PUT"}).catch(()=>{});toast("All marked as read","success");reload();};
  const TI={CASE_UPDATE:"bag",HEARING_REMINDER:"cal",ADJOURNMENT_ALERT:"alert",ODR_INVITATION:"msg",SETTLEMENT_READY:"check",DOCUMENT_UPLOAD:"folder",JUDGMENT_AVAILABLE:"awd",SYSTEM_ALERT:"inf"};
  return(<AL>
    <PH title="Notifications" subtitle={`${ns.filter(n=>!n.isRead).length} unread`} actions={[<button key="m" className="btn bo sm" onClick={markAll}><Ic n="check" s={13}/> Mark All Read</button>]}/>
    {ld?<div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div>:(
      <div style={{display:"flex",flexDirection:"column",gap:7}}>
        {ns.length?ns.map(n=>(<div key={n.id} className="card" style={{padding:16,display:"flex",alignItems:"flex-start",gap:13,opacity:n.isRead?.7:1,cursor:"pointer",borderLeft:`3px solid ${n.isRead?G.bd:G.bl}`}} onClick={()=>mark(n.id)}>
          <div style={{width:36,height:36,borderRadius:9,background:n.isRead?G.of:G.bb,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Ic n={TI[n.notificationType]||"bell"} s={17} c={n.isRead?G.mu:G.bl}/></div>
          <div style={{flex:1}}><div style={{fontSize:14,fontWeight:n.isRead?500:700,color:G.nv}}>{n.title}</div><div style={{fontSize:13,color:G.mu,marginTop:2,lineHeight:1.5}}>{n.message}</div><div style={{fontSize:11,color:G.mu,marginTop:5}}>{n.createdAt?.replace("T"," ").split(".")[0]}</div></div>
          {!n.isRead&&<div style={{width:8,height:8,borderRadius:"50%",background:G.bl,flexShrink:0,marginTop:5}}/>}
        </div>)):<div className="es card" style={{padding:60}}><Ic n="bell" s={46}/><h3>No notifications</h3><p>You're all caught up!</p></div>}
      </div>
    )}
  </AL>);
}

/* ── Profile ── */
function Profile(){
  const api=useApi();const toast=useToast();
  const{data:p,ld,reload}=useFetch(()=>api("/users/me"));
  const[f,setF]=useState({fullName:"",phoneNumber:"",email:""});
  const[ed,setEd]=useState(false);
  useEffect(()=>{if(p)setF({fullName:p.fullName||"",phoneNumber:p.phoneNumber||"",email:p.email||""});},[p?.id]);// eslint-disable-line
  const save=()=>{api("/users/me",{method:"PUT",body:JSON.stringify(f)}).then(()=>{toast("Profile updated","success");setEd(false);reload();}).catch(e=>toast(e.message,"error"));};
  if(ld)return<AL><div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div></AL>;
  return(<AL>
    <PH title="My Profile"/>
    <div style={{maxWidth:500}}>
      <div className="card" style={{padding:30}}>
        <div style={{display:"flex",alignItems:"center",gap:18,marginBottom:26}}>
          <div style={{width:68,height:68,borderRadius:18,background:`linear-gradient(135deg,${G.nv},${G.sf})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,fontWeight:700,color:"#fff"}}>{(p?.fullName||p?.username||"U")[0].toUpperCase()}</div>
          <div><h2 style={{fontSize:20,fontWeight:700,color:G.nv}}>{p?.fullName}</h2><span className="bdg bnv" style={{marginTop:7,display:"inline-flex"}}>{p?.role}</span></div>
        </div>
        {ed?(<div>
          <Fld label="Full Name" ch={<input className="inp" value={f.fullName} onChange={e=>setF(p=>({...p,fullName:e.target.value}))}/>}/>
          <Fld label="Phone" ch={<input className="inp" value={f.phoneNumber} onChange={e=>setF(p=>({...p,phoneNumber:e.target.value}))}/>}/>
          <Fld label="Email" ch={<input className="inp" type="email" value={f.email} onChange={e=>setF(p=>({...p,email:e.target.value}))}/>}/>
          <div style={{display:"flex",gap:9}}><button className="btn bp" onClick={save}><Ic n="check" s={13}/> Save</button><button className="btn bo" onClick={()=>setEd(false)}>Cancel</button></div>
        </div>):(<div>
          {[["Username",p?.username],["Email",p?.email],["Phone",p?.phoneNumber||"—"],["Member Since",p?.createdAt?.split("T")[0]],...(p?.barRegistrationNumber?[["Bar Reg. No.",p.barRegistrationNumber]]:[])].map(([l,v])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"11px 0",borderBottom:"1px solid #E5E7EB"}}><span style={{fontSize:14,color:G.mu,fontWeight:500}}>{l}</span><span style={{fontSize:14,fontWeight:600}}>{v}</span></div>
          ))}
          <button className="btn bp" style={{marginTop:18}} onClick={()=>setEd(true)}><Ic n="edit" s={13}/> Edit Profile</button>
        </div>)}
      </div>
    </div>
  </AL>);
}

/* ── Users ── */
function Users(){
  const api=useApi();
  const{data:med,ld:l1}=useFetch(()=>api("/users/mediators"));
  const{data:jud,ld:l2}=useFetch(()=>api("/users/judges"));
  const m=Array.isArray(med)?med:[];const j=Array.isArray(jud)?jud:[];
  if(l1||l2)return<AL><div style={{display:"flex",justifyContent:"center",padding:80}}><Sp s={38}/></div></AL>;
  return(<AL>
    <PH title="Users" subtitle="Platform users by role"/>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:22}}>
      {[[j,"Judges",G.or],[m,"Mediators",G.gn]].map(([list,title,color])=>(
        <div key={title} className="card" style={{padding:22}}>
          <h3 style={{fontSize:15,fontWeight:700,marginBottom:14}}>{title} ({list.length})</h3>
          {list.map(u=>(<div key={u.id} style={{padding:"9px 0",borderBottom:"1px solid #E5E7EB",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div><div style={{fontSize:14,fontWeight:600}}>{u.fullName}</div><div style={{fontSize:12,color:G.mu}}>{u.email}</div></div>
            <span className="bdg" style={{background:color+"18",color}}>{u.role}</span>
          </div>))}
          {list.length===0&&<div style={{fontSize:14,color:G.mu}}>No {title.toLowerCase()} registered yet.</div>}
        </div>
      ))}
    </div>
  </AL>);
}

/* ════════════════════════════════════════════════════════
   ROUTER
════════════════════════════════════════════════════════ */
const PROT=new Set(["dash","my-cases","file","case","j-dash","cause-list","j-cases","a-dash","all-cases","m-dash","odr-list","odr","flagged","notifs","profile","users","adj-list"]);

function Router(){
  const{pg}=useNav();const{ok,user}=useAuth();
  if(PROT.has(pg)&&!ok)return<Login/>;
  if((pg==="land"||pg==="dash")&&ok){
    const r=user?.role;
    if(r==="JUDGE")return<JDash/>;
    if(r==="ADMIN"||r==="COURT_STAFF")return<ADash/>;
    if(r==="MEDIATOR")return<MDash/>;
    return<CDash/>;
  }
  switch(pg){
    case"land":return<Land/>;case"login":return<Login/>;case"register":return<Register/>;
    case"triage":return<Triage/>;case"j-dash":return<JDash/>;case"a-dash":return<ADash/>;
    case"m-dash":return<MDash/>;case"my-cases":return<MyCases/>;case"all-cases":return<AllCases/>;
    case"j-cases":return<JCases/>;case"file":return<FileCase/>;case"case":return<CaseDetail/>;
    case"cause-list":return<CauseList/>;case"flagged":return<Flagged/>;case"notifs":return<Notifs/>;
    case"profile":return<Profile/>;case"odr-list":return<OdrList/>;case"odr":return<ODRDetail/>;
    case"users":return<Users/>;case"adj-list":return<AdjList/>;
    default:return<Land/>;
  }
}

export default function App(){
  return(<NavProv><AuthProv><ToastProv><CSS/><Router/></ToastProv></AuthProv></NavProv>);
}