import{useState,useEffect,useCallback,createContext,useContext,useRef}from"react";

/* ─── CONFIG ─── */
const API="http://localhost:8118/api";

/* ─── STYLES ─── */
const Styles=()=>(<style>{`
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&family=DM+Mono&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:'DM Sans',sans-serif;background:#F7F6F2;color:#1A1A2E}
h1,h2,h3{font-family:'Playfair Display',serif}
button,input,select,textarea{font-family:'DM Sans',sans-serif}
button{cursor:pointer}a{text-decoration:none;color:inherit}
@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes slideIn{from{transform:translateX(110%)}to{transform:translateX(0)}}
.fu{animation:fadeUp .35s ease forwards}
.spinner{width:20px;height:20px;border:2px solid #e5e7eb;border-top-color:#0B1437;border-radius:50%;animation:spin 1s linear infinite;display:inline-block}
.card{background:#fff;border-radius:14px;border:1px solid #E5E7EB;box-shadow:0 1px 4px rgba(0,0,0,.05),0 4px 16px rgba(11,20,55,.06)}
.hover-card{transition:transform .2s,box-shadow .2s}.hover-card:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(11,20,55,.12)}
.btn{display:inline-flex;align-items:center;gap:7px;padding:9px 18px;border-radius:9px;border:none;font-size:13px;font-weight:600;cursor:pointer;transition:all .18s;line-height:1}
.btn:disabled{opacity:.5;cursor:not-allowed}
.btn-navy{background:#0B1437;color:#fff}.btn-navy:hover{background:#1E2D6B;transform:translateY(-1px)}
.btn-saffron{background:#FF9933;color:#fff}.btn-saffron:hover{background:#E07800;transform:translateY(-1px)}
.btn-outline{background:transparent;color:#0B1437;border:1.5px solid #0B1437}.btn-outline:hover{background:#0B1437;color:#fff}
.btn-ghost{background:transparent;color:#6B7280;border:none}.btn-ghost:hover{background:#F3F4F6;color:#1A1A2E}
.btn-red{background:#DC2626;color:#fff}.btn-red:hover{background:#B91C1C}
.btn-green{background:#059669;color:#fff}.btn-green:hover{background:#047857}
.btn-lg{padding:13px 26px;font-size:15px;border-radius:11px}
.btn-sm{padding:6px 13px;font-size:12px;border-radius:7px}
.inp{width:100%;padding:10px 13px;border-radius:9px;border:1.5px solid #E5E7EB;font-size:14px;color:#1A1A2E;background:#fff;outline:none;transition:border-color .18s}
.inp:focus{border-color:#0B1437;box-shadow:0 0 0 3px rgba(11,20,55,.08)}
.inp::placeholder{color:#9CA3AF}
.sel{width:100%;padding:10px 13px;border-radius:9px;border:1.5px solid #E5E7EB;font-size:14px;color:#1A1A2E;background:#fff;outline:none}
.sel:focus{border-color:#0B1437}
.lbl{display:block;font-size:12px;font-weight:600;color:#374151;margin-bottom:5px}
.badge{display:inline-flex;align-items:center;padding:2px 9px;border-radius:20px;font-size:11px;font-weight:700;gap:3px}
.b-gray{background:#F3F4F6;color:#6B7280}
.b-blue{background:#EFF6FF;color:#2563EB}
.b-green{background:#ECFDF5;color:#059669}
.b-red{background:#FEF2F2;color:#DC2626}
.b-orange{background:#FFFBEB;color:#D97706}
.b-purple{background:#F5F3FF;color:#7C3AED}
.b-navy{background:#162050;color:#fff}
.b-yellow{background:#FEFCE8;color:#B45309}
table{width:100%;border-collapse:collapse}
thead tr{background:#F9FAFB;border-bottom:1px solid #E5E7EB}
th{padding:10px 14px;text-align:left;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#6B7280}
td{padding:11px 14px;font-size:13px;border-bottom:1px solid #F3F4F6;vertical-align:middle}
tr:last-child td{border-bottom:none}
tr:hover td{background:#FAFAFA}
.table-wrap{border-radius:11px;border:1px solid #E5E7EB;overflow:hidden;overflow-x:auto}
.sidebar-btn{width:100%;display:flex;align-items:center;gap:11px;padding:9px 13px;border-radius:9px;border:none;background:transparent;color:#6B7280;font-size:13px;font-weight:500;cursor:pointer;text-align:left;transition:all .15s}
.sidebar-btn:hover{background:#F3F4F6;color:#1A1A2E}
.sidebar-btn.active{background:#0B1437;color:#fff}
.modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.48);backdrop-filter:blur(4px);z-index:200;display:flex;align-items:center;justify-content:center;padding:16px}
.modal-box{background:#fff;border-radius:16px;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;box-shadow:0 24px 80px rgba(0,0,0,.22);animation:fadeUp .22s ease}
.toast-wrap{position:fixed;top:18px;right:18px;z-index:999;display:flex;flex-direction:column;gap:9px}
.toast{display:flex;align-items:center;gap:10px;padding:12px 16px;border-radius:11px;min-width:260px;box-shadow:0 6px 24px rgba(0,0,0,.13);animation:slideIn .25s ease;font-size:13px;font-weight:500;background:#fff}
.toast-ok{border-left:4px solid #059669}.toast-er{border-left:4px solid #DC2626}
.toast-in{border-left:4px solid #2563EB}.toast-wa{border-left:4px solid #D97706}
.empty{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:44px 20px;gap:10px;color:#9CA3AF;text-align:center}
.empty p{font-size:13px}.empty h3{font-size:15px;font-weight:600;color:#374151;font-family:'DM Sans',sans-serif}
.tag-input{width:100%;padding:10px 13px;border-radius:9px;border:1.5px solid #E5E7EB;font-size:14px;background:#fff;outline:none}
.field-wrap{margin-bottom:14px}
`}</style>);

/* ─── CONTEXTS ─── */
const ToastCtx=createContext(null),AuthCtx=createContext(null),NavCtx=createContext(null);

/* ─── TOAST ─── */
function ToastProvider({children}){
  const[ts,set]=useState([]);
  const add=useCallback((msg,type="info")=>{
    const id=Date.now()+Math.random();
    set(p=>[...p,{id,msg,type}]);
    setTimeout(()=>set(p=>p.filter(t=>t.id!==id)),4200);
  },[]);
  const cls={success:"toast-ok",error:"toast-er",info:"toast-in",warning:"toast-wa"};
  const ic={success:"✓",error:"✕",info:"i",warning:"!"};
  return(<ToastCtx.Provider value={add}>{children}
    <div className="toast-wrap">{ts.map(t=><div key={t.id} className={`toast ${cls[t.type]||"toast-in"}`}><b style={{fontSize:15}}>{ic[t.type]||"i"}</b><span>{t.msg}</span></div>)}</div>
  </ToastCtx.Provider>);
}
const useToast=()=>useContext(ToastCtx);

/* ─── AUTH ─── */
function AuthProvider({children}){
  const[user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem("nai_u"));}catch{return null;}});
  const[tok,setTok]=useState(()=>localStorage.getItem("nai_t")||"");
  const login=useCallback((u,t)=>{setUser(u);setTok(t);localStorage.setItem("nai_u",JSON.stringify(u));localStorage.setItem("nai_t",t);},[]);
  const logout=useCallback(()=>{setUser(null);setTok("");localStorage.removeItem("nai_u");localStorage.removeItem("nai_t");},[]);
  return<AuthCtx.Provider value={{user,tok,login,logout,isOk:!!tok}}>{children}</AuthCtx.Provider>;
}
const useAuth=()=>useContext(AuthCtx);

/* ─── NAV: ref-based so params never go stale ─── */
function NavProvider({children}){
  const[page,setPage]=useState("land");
  const paramsRef=useRef({});
  const[,forceRender]=useState(0);
  const go=useCallback((p,params={})=>{
    paramsRef.current=params;
    setPage(p);
    forceRender(n=>n+1);
    window.scrollTo(0,0);
  },[]);
  const getParams=useCallback(()=>paramsRef.current,[]);
  return<NavCtx.Provider value={{page,go,getParams,params:paramsRef.current}}>{children}</NavCtx.Provider>;
}
const useNav=()=>useContext(NavCtx);

/* ─── API CLIENT ─── Every response is ApiResponse<T> → return T directly ─── */
function useApi(){
  const{tok,logout}=useAuth();
  return useCallback(async(path,options={})=>{
    const headers={};
    if(tok)headers["Authorization"]=`Bearer ${tok}`;
    if(!(options.body instanceof FormData))headers["Content-Type"]="application/json";
    Object.assign(headers,options.headers||{});
    const res=await fetch(`${API}${path}`,{...options,headers});
    let json;
    try{json=await res.json();}catch{json={};}
    if(res.status===401){logout();throw new Error("Session expired. Please login again.");}
    if(!res.ok)throw new Error(json.message||`HTTP ${res.status}`);
    /* Backend: {success:true, message:"...", data: T}  → return T */
    return json.data!==undefined?json.data:json;
  },[tok,logout]);
}

/* ─── DATA HOOK: calls api fn once, re-calls on reload() ─── */
// function useData(fn){
//   const[data,setData]=useState(null);
//   const[loading,setLoading]=useState(true);
//   const[error,setError]=useState(null);
//   const[tick,setTick]=useState(0);
//   const reload=useCallback(()=>setTick(t=>t+1),[]);
//   const ref=useRef(fn);
//   ref.current=fn; /* always latest fn, no stale closure */
//   useEffect(()=>{
//     let alive=true;
//     setLoading(true);setError(null);
//     ref.current()
//       .then(d=>{if(alive)setData(d);})
//       .catch(e=>{if(alive)setError(e.message);})
//       .finally(()=>{if(alive)setLoading(false);});
//     return()=>{alive=false;};
//   },[tick]);
//   return{data,loading,error,reload};
// }

function useData(fn,deps=[]){
  const[data,setData]=useState(null);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState(null);
  const[tick,setTick]=useState(0);
  const reload=useCallback(()=>setTick(t=>t+1),[]);
  const ref=useRef(fn);
  ref.current=fn; /* always latest fn, no stale closure */
  useEffect(()=>{
    let alive=true;
    setLoading(true);setError(null);//setData(null);
    ref.current()
      .then(d=>{if(alive)setData(d);})
      .catch(e=>{if(alive){setError(e.message);setData(null);}})
      .finally(()=>{if(alive)setLoading(false);});
    return()=>{alive=false;};
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[tick,...deps]);
  return{data,loading,error,reload};
}

/* ─── SVG ICONS ─── */
const paths={
  home:"M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  cases:"M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2",
  plus:"M12 5v14M5 12h14",check:"M20 6L9 17l-5-5",x:"M18 6L6 18M6 6l12 12",
  search:"M11 17a6 6 0 100-12 6 6 0 000 12z M21 21l-4.35-4.35",
  cal:"M8 7V3M16 7V3M3 11h18M5 5h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z",
  bell:"M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 01-3.46 0",
  logout:"M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4 M16 17l5-5-5-5 M21 12H9",
  alert:"M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z M12 9v4M12 17h.01",
  chart:"M18 20V10M12 20V4M6 20v-6",
  folder:"M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z",
  download:"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",
  upload:"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12",
  eye:"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 12a3 3 0 100-6 3 3 0 000 6z",
  edit:"M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7 M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
  zap:"M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  users:"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75",
  user:"M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z",
  msg:"M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
  award:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  send:"M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
  shield:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  scale:"M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  info:"M12 2a10 10 0 100 20 10 10 0 000-20z M12 16v-4M12 8h.01",
  clock:"M12 2a10 10 0 100 20 10 10 0 000-20z M12 6v6l4 2",
  refresh:"M23 4v6h-6 M1 20v-6h6 M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",
};
function Icon({n,size=16,color,style={}}){
  return(<svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    {(paths[n]||"").split(" M").map((d,i)=><path key={i} d={i===0?d:"M"+d}/>)}
  </svg>);
}
const Spin=({size=18})=><div className="spinner" style={{width:size,height:size}}/>;

/* ─── STATUS / PRIORITY BADGES ─── */
function StatusBadge({status}){
  const map={
    TRIAGE:["b-blue","⏳ Triage"],FILED:["b-navy","📄 Filed"],
    HEARING_SCHEDULED:["b-purple","📅 Scheduled"],PENDING_HEARING:["b-blue","⌛ Pending"],
    ADJOURNED:["b-orange","⏸ Adjourned"],ODR_IN_PROGRESS:["b-yellow","🤝 ODR Active"],
    ODR_SETTLED:["b-green","✅ ODR Settled"],DISPOSED:["b-green","✔ Disposed"],
    CLOSED:["b-green","🔒 Closed"],JUDGMENT_RESERVED:["b-navy","⚖ Reserved"],
    LEGAL_NOTICE_SENT:["b-orange","📨 Notice"],APPEALED:["b-red","↑ Appealed"],
  };
  const[cls,label]=map[status]||["b-gray",status||"—"];
  return<span className={`badge ${cls}`}>{label}</span>;
}
function PriorityBadge({level}){
  const map={CRITICAL:["b-red","🔴 Critical"],HIGH:["b-orange","🟠 High"],NORMAL:["b-blue","🔵 Normal"],LOW:["b-green","🟢 Low"]};
  const[cls,label]=map[level]||["b-gray",level||"—"];
  return<span className={`badge ${cls}`}>{label}</span>;
}

/* ─── UI PRIMITIVES ─── */
function Field({label,req,children}){
  return(<div className="field-wrap"><label className="lbl">{label}{req&&<span style={{color:"#DC2626"}}> *</span>}</label>{children}</div>);
}
function Modal({title,onClose,children,footer}){
  return(<div className="modal-bg" onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
    <div className="modal-box">
      <div style={{padding:"16px 20px",borderBottom:"1px solid #E5E7EB",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <h3 style={{fontSize:16,fontWeight:700,color:"#0B1437"}}>{title}</h3>
        <button className="btn btn-ghost btn-sm" onClick={onClose} style={{padding:5}}><Icon n="x" size={15}/></button>
      </div>
      <div style={{padding:20}}>{children}</div>
      {footer&&<div style={{padding:"14px 20px",borderTop:"1px solid #E5E7EB",display:"flex",gap:9,justifyContent:"flex-end"}}>{footer}</div>}
    </div>
  </div>);
}
function StatCard({icon,label,value,color="#0B1437",sub}){
  return(<div className="card" style={{padding:20}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
      <div>
        <div style={{fontSize:12,color:"#6B7280",fontWeight:500,marginBottom:5}}>{label}</div>
        <div style={{fontSize:26,fontWeight:800,color,lineHeight:1}}>{value!=null?value:<Spin size={20}/>}</div>
        {sub&&<div style={{fontSize:11,color:"#9CA3AF",marginTop:5}}>{sub}</div>}
      </div>
      <div style={{width:38,height:38,borderRadius:10,background:color+"1a",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <Icon n={icon} size={18} color={color}/>
      </div>
    </div>
  </div>);
}
function PageTitle({title,sub,right}){
  return(<div style={{display:"flex",justifyContent:"space-between",alignItems:sub?"flex-start":"center",marginBottom:22}}>
    <div><h1 style={{fontSize:22,fontWeight:700,color:"#0B1437"}}>{title}</h1>{sub&&<p style={{fontSize:13,color:"#6B7280",marginTop:3}}>{sub}</p>}</div>
    {right&&<div style={{display:"flex",gap:9,flexWrap:"wrap"}}>{right}</div>}
  </div>);
}

/* ─── LAYOUT ─── */
function TopBar(){
  const{user,logout}=useAuth();const{go}=useNav();const api=useApi();
  const[unread,setUnread]=useState(0);
  useEffect(()=>{
    if(!user)return;
    let live=true;
    const fn=()=>api("/notifications/unread-count").then(n=>{if(live)setUnread(Number(n)||0);}).catch(()=>{});
    fn();const t=setInterval(fn,30000);
    return()=>{live=false;clearInterval(t);};
  },[!!user]);// eslint-disable-line
  return(<div style={{position:"fixed",top:0,left:0,right:0,height:58,zIndex:100,background:"#fff",borderBottom:"1px solid #E5E7EB",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 20px",boxShadow:"0 1px 4px rgba(0,0,0,.05)"}}>
    <div style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer"}} onClick={()=>go(user?"dash":"land")}>
      <div style={{width:30,height:30,borderRadius:8,background:"linear-gradient(135deg,#0B1437,#1E2D6B)",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <Icon n="scale" size={16} color="#fff"/>
      </div>
      <span style={{fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:16,color:"#0B1437"}}>NyayAI</span>
    </div>
    {user&&(<div style={{display:"flex",alignItems:"center",gap:7}}>
      <button className="btn btn-ghost btn-sm" style={{position:"relative",padding:"7px 8px"}} onClick={()=>go("notifs")}>
        <Icon n="bell" size={16}/>
        {unread>0&&<span style={{position:"absolute",top:3,right:3,width:14,height:14,borderRadius:"50%",background:"#DC2626",color:"#fff",fontSize:9,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>{unread>9?"9+":unread}</span>}
      </button>
      <div style={{display:"flex",alignItems:"center",gap:8,padding:"5px 11px",borderRadius:8,background:"#F9FAFB",cursor:"pointer"}} onClick={()=>go("profile")}>
        <div style={{width:26,height:26,borderRadius:7,background:"linear-gradient(135deg,#FF9933,#E07800)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11,fontWeight:700}}>{(user.fullName||user.username||"U")[0].toUpperCase()}</div>
        <div><div style={{fontSize:12,fontWeight:600,lineHeight:1.2}}>{(user.fullName||"").split(" ")[0]||user.username}</div><div style={{fontSize:10,color:"#9CA3AF",lineHeight:1.2}}>{user.role}</div></div>
      </div>
      <button className="btn btn-ghost btn-sm" onClick={()=>{logout();go("land");}} style={{padding:7}} title="Logout"><Icon n="logout" size={16} color="#9CA3AF"/></button>
    </div>)}
  </div>);
}

function Sidebar({role}){
  const{go,page}=useNav();
  const menus={
    CITIZEN:[{p:"dash",i:"home",l:"Dashboard"},{p:"my-cases",i:"cases",l:"My Cases"},{p:"file-case",i:"plus",l:"File New Case"},{p:"triage",i:"zap",l:"AI Triage"},{p:"notifs",i:"bell",l:"Notifications"},{p:"profile",i:"user",l:"Profile"}],
    LAWYER:[{p:"dash",i:"home",l:"Dashboard"},{p:"my-cases",i:"cases",l:"My Cases"},{p:"file-case",i:"plus",l:"File New Case"},{p:"adj-list",i:"cal",l:"Adjournments"},{p:"notifs",i:"bell",l:"Notifications"},{p:"profile",i:"user",l:"Profile"}],
    JUDGE:[{p:"j-dash",i:"home",l:"Dashboard"},{p:"cause-list",i:"award",l:"Cause List"},{p:"j-cases",i:"cases",l:"Assigned Cases"},{p:"flagged",i:"alert",l:"Abuse Flags"},{p:"notifs",i:"bell",l:"Notifications"},{p:"profile",i:"user",l:"Profile"}],
    MEDIATOR:[{p:"m-dash",i:"home",l:"Dashboard"},{p:"odr-sessions",i:"msg",l:"ODR Sessions"},{p:"notifs",i:"bell",l:"Notifications"},{p:"profile",i:"user",l:"Profile"}],
    ADMIN:[{p:"a-dash",i:"home",l:"Dashboard"},{p:"all-cases",i:"cases",l:"All Cases"},{p:"flagged",i:"alert",l:"Abuse Flags"},{p:"users",i:"users",l:"Users"},{p:"notifs",i:"bell",l:"Notifications"},{p:"profile",i:"user",l:"Profile"}],
    COURT_STAFF:[{p:"a-dash",i:"home",l:"Dashboard"},{p:"all-cases",i:"cases",l:"All Cases"},{p:"notifs",i:"bell",l:"Notifications"},{p:"profile",i:"user",l:"Profile"}],
  };
  const items=menus[role]||menus.CITIZEN;
  return(<div style={{width:220,flexShrink:0,background:"#fff",borderRight:"1px solid #E5E7EB",height:"calc(100vh - 58px)",position:"sticky",top:58,padding:"12px 10px",display:"flex",flexDirection:"column",gap:2,overflowY:"auto"}}>
    <div style={{padding:"6px 12px 10px",borderBottom:"1px solid #F3F4F6",marginBottom:5}}>
      <span style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1,color:"#9CA3AF"}}>Menu</span>
    </div>
    {items.map(({p,i,l})=><button key={p} className={`sidebar-btn${page===p?" active":""}`} onClick={()=>go(p)}><Icon n={i} size={14}/>{l}</button>)}
  </div>);
}

function Layout({children}){
  const{user}=useAuth();
  return(<div style={{paddingTop:58}}>
    <TopBar/>
    <div style={{display:"flex"}}>
      <Sidebar role={user?.role}/>
      <main style={{flex:1,padding:"22px 26px",minHeight:"calc(100vh - 58px)",overflow:"hidden"}}>{children}</main>
    </div>
  </div>);
}

/* ══════════════════════════════════════════════════════
   PAGES
══════════════════════════════════════════════════════ */

/* Landing */
function Landing(){
  const{go}=useNav();const{isOk}=useAuth();
  const features=[
    {i:"zap",c:"#FF9933",t:"AI Case Triage",d:"Describe your issue. AI classifies it and recommends the fastest path — no lawyer needed."},
    {i:"msg",c:"#059669",t:"Online Dispute Resolution",d:"Neutral mediator resolves disputes online. 30–40% of cases settled without going to court."},
    {i:"award",c:"#2563EB",t:"AI Priority Engine",d:"Every case scores 0–100. Urgent and old cases automatically rise to top of the cause list."},
    {i:"cal",c:"#7C3AED",t:"Adjournment Control",d:"Hard limits on postponements. Abuse auto-flagged. Judges alerted instantly."},
    {i:"folder",c:"#D97706",t:"Digital Case Flow",d:"E-filing, document upload, hearing reminders — fully digital."},
    {i:"chart",c:"#0B1437",t:"Judge Dashboard",d:"Real-time cause list, backlog analytics. Judges see what matters most, first."},
  ];
  return(<div style={{minHeight:"100vh",background:"#fff"}}>
    <TopBar/>
    <div style={{background:"linear-gradient(135deg,#0B1437 0%,#1E2D6B 100%)",padding:"110px 32px 64px",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,opacity:.04,backgroundImage:"radial-gradient(circle,#fff 1px,transparent 1px)",backgroundSize:"44px 44px"}}/>
      <div style={{maxWidth:680,margin:"0 auto",position:"relative"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:7,padding:"4px 13px",borderRadius:20,background:"rgba(255,153,51,.2)",border:"1px solid rgba(255,153,51,.4)",color:"#FFB366",fontSize:12,fontWeight:600,marginBottom:22}}><Icon n="zap" size={12} color="#FFB366"/> AI-Powered Justice System</div>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(38px,5.5vw,62px)",fontWeight:900,color:"#fff",lineHeight:1.1,marginBottom:18}}>NyayAI<span style={{display:"block",background:"linear-gradient(90deg,#FF9933,#C8963E)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Justice. Faster.</span></h1>
        <p style={{fontSize:16,color:"rgba(255,255,255,.8)",lineHeight:1.7,maxWidth:480,margin:"0 auto 32px"}}>India has 50 million pending court cases. NyayAI uses AI to resolve disputes faster, prioritize urgently, and stop unnecessary filings.</p>
        <div style={{display:"flex",gap:11,justifyContent:"center",flexWrap:"wrap"}}>
          <button className="btn btn-saffron btn-lg" onClick={()=>go("triage")}><Icon n="zap" size={16}/> Try AI Triage — Free</button>
          {isOk?<button className="btn btn-outline btn-lg" onClick={()=>go("dash")} style={{color:"#fff",borderColor:"rgba(255,255,255,.5)"}}><Icon n="home" size={16}/> My Dashboard</button>:<button className="btn btn-outline btn-lg" onClick={()=>go("register")} style={{color:"#fff",borderColor:"rgba(255,255,255,.5)"}}><Icon n="users" size={16}/> Register Now</button>}
        </div>
      </div>
    </div>
    <div style={{padding:"60px 32px",maxWidth:1100,margin:"0 auto"}}>
      <h2 style={{fontSize:28,fontWeight:800,color:"#0B1437",textAlign:"center",marginBottom:36}}>How NyayAI Works</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:18}}>
        {features.map((f,i)=><div key={i} className="card hover-card" style={{padding:24}}>
          <div style={{width:42,height:42,borderRadius:11,background:f.c+"1a",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:13}}><Icon n={f.i} size={20} color={f.c}/></div>
          <h3 style={{fontSize:15,fontWeight:700,color:"#0B1437",marginBottom:7}}>{f.t}</h3>
          <p style={{fontSize:13,color:"#6B7280",lineHeight:1.7}}>{f.d}</p>
        </div>)}
      </div>
    </div>
    <div style={{background:"#F7F6F2",padding:"44px 32px",textAlign:"center"}}>
      <h2 style={{fontSize:22,fontWeight:700,color:"#0B1437",marginBottom:9}}>Ready to get started?</h2>
      <p style={{fontSize:14,color:"#6B7280",marginBottom:20}}>AI Triage is free — no login needed.</p>
      <div style={{display:"flex",gap:11,justifyContent:"center"}}>
        {isOk?<button className="btn btn-navy btn-lg" onClick={()=>go("dash")}>Go to Dashboard →</button>:<><button className="btn btn-navy btn-lg" onClick={()=>go("login")}>Login</button><button className="btn btn-saffron btn-lg" onClick={()=>go("register")}>Register</button></>}
      </div>
    </div>
  </div>);
}

/* Login */
function Login(){
  const{go}=useNav();const{login}=useAuth();const toast=useToast();
  const[f,setF]=useState({username:"",password:""});const[ld,setLd]=useState(false);
  const submit=()=>{
    if(!f.username||!f.password){toast("Fill all fields","warning");return;}
    setLd(true);
    fetch(`${API}/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)})
      .then(r=>r.json())
      .then(json=>{
        if(!json.success)throw new Error(json.message||"Login failed");
        /* json = {success,message,data:{token,role,fullName,id,username,email}} */
        const u=json.data;
        login(u,u.token);
        toast(`Welcome, ${u.fullName}!`,"success");
        if(u.role==="JUDGE")go("j-dash");
        else if(u.role==="ADMIN"||u.role==="COURT_STAFF")go("a-dash");
        else if(u.role==="MEDIATOR")go("m-dash");
        else go("dash");
      })
      .catch(e=>toast(e.message,"error")).finally(()=>setLd(false));
  };
  return(<div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"linear-gradient(135deg,#0B1437,#1E2D6B)",padding:16}}>
    <div className="card fu" style={{width:"100%",maxWidth:390,padding:32}}>
      <div style={{textAlign:"center",marginBottom:26}}>
        <div style={{width:48,height:48,borderRadius:13,background:"linear-gradient(135deg,#0B1437,#1E2D6B)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 13px"}}><Icon n="scale" size={24} color="#fff"/></div>
        <h2 style={{fontSize:22,fontWeight:800,color:"#0B1437"}}>Welcome Back</h2>
        <p style={{color:"#6B7280",fontSize:13,marginTop:4}}>Sign in to NyayAI</p>
      </div>
      <Field label="Username" req><input className="inp" placeholder="Username" value={f.username} onChange={e=>setF(p=>({...p,username:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&submit()}/></Field>
      <Field label="Password" req><input className="inp" type="password" placeholder="Password" value={f.password} onChange={e=>setF(p=>({...p,password:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&submit()}/></Field>
      <button className="btn btn-navy" style={{width:"100%",justifyContent:"center",padding:12,marginTop:4}} onClick={submit} disabled={ld}>{ld?<Spin/>:"Sign In"}</button>
      <p style={{textAlign:"center",marginTop:16,fontSize:13,color:"#6B7280"}}>No account? <span style={{color:"#2563EB",cursor:"pointer",fontWeight:600}} onClick={()=>go("register")}>Register</span></p>
      <div style={{marginTop:16,padding:12,background:"#F9FAFB",borderRadius:8,fontSize:12,color:"#6B7280"}}>
        <b style={{color:"#374151"}}>Test accounts:</b>
        {[["citizen1","Citizen@123","Citizen"],["judge1","Judge@123","Judge"],["admin","Admin@123","Admin"],["mediator1","Med@123","Mediator"]].map(([u,p,r])=><div key={u} style={{cursor:"pointer",color:"#2563EB",padding:"2px 0"}} onClick={()=>setF({username:u,password:p})}>{r}: {u} / {p}</div>)}
      </div>
    </div>
  </div>);
}

/* Register */
function Register(){
  const{go}=useNav();const toast=useToast();
  const[f,setF]=useState({username:"",email:"",password:"",fullName:"",phoneNumber:"",role:"CITIZEN",aadhaarNumber:"",barRegistrationNumber:""});
  const[ld,setLd]=useState(false);
  const submit=()=>{
    if(!f.username||!f.email||!f.password||!f.fullName){toast("Fill required fields","warning");return;}
    setLd(true);
    fetch(`${API}/auth/register`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)})
      .then(r=>r.json()).then(json=>{if(!json.success)throw new Error(json.message||"Failed");toast("Account created! Please login.","success");go("login");}).catch(e=>toast(e.message,"error")).finally(()=>setLd(false));
  };
  return(<div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"linear-gradient(135deg,#0B1437,#1E2D6B)",padding:16}}>
    <div className="card fu" style={{width:"100%",maxWidth:480,padding:32}}>
      <h2 style={{fontSize:20,fontWeight:800,color:"#0B1437",marginBottom:4}}>Create Account</h2>
      <p style={{color:"#6B7280",fontSize:13,marginBottom:20}}>Join NyayAI — access justice digitally</p>
      <Field label="Full Name" req><input className="inp" placeholder="As per Aadhaar" value={f.fullName} onChange={e=>setF(p=>({...p,fullName:e.target.value}))}/></Field>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11}}>
        <Field label="Username" req><input className="inp" placeholder="Login ID" value={f.username} onChange={e=>setF(p=>({...p,username:e.target.value}))}/></Field>
        <Field label="Phone"><input className="inp" placeholder="Mobile" value={f.phoneNumber} onChange={e=>setF(p=>({...p,phoneNumber:e.target.value}))}/></Field>
      </div>
      <Field label="Email" req><input className="inp" type="email" placeholder="your@email.com" value={f.email} onChange={e=>setF(p=>({...p,email:e.target.value}))}/></Field>
      <Field label="Password" req><input className="inp" type="password" placeholder="Min 6 characters" value={f.password} onChange={e=>setF(p=>({...p,password:e.target.value}))}/></Field>
      <Field label="Register As">
        <select className="sel" value={f.role} onChange={e=>setF(p=>({...p,role:e.target.value}))}>
          {["CITIZEN","LAWYER","MEDIATOR","JUDGE"].map(r=><option key={r}>{r}</option>)}
        </select>
      </Field>
      {f.role==="CITIZEN"&&<Field label="Aadhaar"><input className="inp" placeholder="12-digit Aadhaar" value={f.aadhaarNumber} onChange={e=>setF(p=>({...p,aadhaarNumber:e.target.value}))}/></Field>}
      {f.role==="LAWYER"&&<Field label="Bar Reg. No." req><input className="inp" placeholder="e.g., MH/1234/2010" value={f.barRegistrationNumber} onChange={e=>setF(p=>({...p,barRegistrationNumber:e.target.value}))}/></Field>}
      <button className="btn btn-navy" style={{width:"100%",justifyContent:"center",padding:12}} onClick={submit} disabled={ld}>{ld?<Spin/>:"Create Account"}</button>
      <p style={{textAlign:"center",marginTop:12,fontSize:13,color:"#6B7280"}}>Already have account? <span style={{color:"#2563EB",cursor:"pointer",fontWeight:600}} onClick={()=>go("login")}>Sign In</span></p>
    </div>
  </div>);
}

/* AI Triage */
function Triage(){
  const api=useApi();const toast=useToast();const{go}=useNav();
  const[desc,setDesc]=useState("");const[cat,setCat]=useState("");const[ld,setLd]=useState(false);const[res,setRes]=useState(null);
  /* POST /triage/analyze → ApiResponse<TriageResult> → returns TriageResult */
  const analyze=()=>{
    if(desc.trim().length<20){toast("Describe issue in at least 20 characters","warning");return;}
    setLd(true);
    api("/triage/analyze",{method:"POST",body:JSON.stringify({issueDescription:desc,issueCategory:cat||undefined})})
      .then(r=>setRes(r)).catch(e=>toast(e.message,"error")).finally(()=>setLd(false));
  };
  const recMap={
    SELF_RESOLUTION:{bg:"#ECFDF5",c:"#059669",i:"check",l:"Self Resolution"},
    MEDIATION:{bg:"#EFF6FF",c:"#2563EB",i:"users",l:"Mediation"},
    LEGAL_NOTICE:{bg:"#FFFBEB",c:"#D97706",i:"send",l:"Legal Notice"},
    ODR:{bg:"#F5F3FF",c:"#7C3AED",i:"msg",l:"Online Dispute Resolution"},
    COURT_FILING:{bg:"#F7F6F2",c:"#0B1437",i:"cases",l:"Court Filing"},
    EMERGENCY_COURT:{bg:"#FEF2F2",c:"#DC2626",i:"alert",l:"EMERGENCY COURT"},
  };
  return(<div style={{paddingTop:58,minHeight:"100vh",background:"#F7F6F2"}}>
    <div style={{maxWidth:700,margin:"0 auto",padding:"34px 20px"}}>
      <div style={{textAlign:"center",marginBottom:28}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 13px",borderRadius:20,background:"rgba(255,153,51,.15)",color:"#E07800",fontSize:12,fontWeight:600,marginBottom:13}}><Icon n="zap" size={12} color="#E07800"/> Free — No Login Required</div>
        <h1 style={{fontSize:28,fontWeight:800,color:"#0B1437",marginBottom:7}}>AI Legal Triage</h1>
        <p style={{fontSize:14,color:"#6B7280",maxWidth:420,margin:"0 auto"}}>Describe your legal issue. Our AI will classify it and recommend the fastest resolution path.</p>
      </div>
      <div className="card" style={{padding:24,marginBottom:18}}>
        <Field label="Describe your legal issue" req>
          <textarea className="inp" rows={5} placeholder='E.g. "My employer has not paid salary for 3 months despite repeated requests. Amount owed Rs 1,20,000. I have salary slips and employment contract."' value={desc} onChange={e=>setDesc(e.target.value)} style={{resize:"vertical",minHeight:100}}/>
          <div style={{textAlign:"right",fontSize:11,color:"#9CA3AF",marginTop:3}}>{desc.length} chars</div>
        </Field>
        <Field label="Category (optional)">
          <select className="sel" value={cat} onChange={e=>setCat(e.target.value)}>
            <option value="">— Select —</option>
            {["Property","Employment","Family","Consumer","Criminal","Finance","Landlord-Tenant","Contract","Other"].map(c=><option key={c}>{c}</option>)}
          </select>
        </Field>
        <button className="btn btn-saffron btn-lg" style={{width:"100%",justifyContent:"center"}} onClick={analyze} disabled={ld}>{ld?<><Spin/> Analyzing…</>:<><Icon n="zap" size={16}/> Analyze My Case</>}</button>
      </div>
      {res&&(<div className="card fu" style={{padding:24}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
          <h2 style={{fontSize:17,fontWeight:700,color:"#0B1437"}}>Analysis Complete</h2>
          <div style={{textAlign:"right"}}><div style={{fontSize:10,color:"#9CA3AF"}}>Confidence</div><div style={{fontSize:20,fontWeight:800,color:"#059669"}}>{Math.round((res.confidenceScore||0)*100)}%</div></div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
          {[["Case Type",(res.classifiedCaseType||"").replace(/_/g," ")],["Est. Resolution",`${res.estimatedResolutionDays||0} days`]].map(([l,v])=>(
            <div key={l} style={{padding:12,background:"#F7F6F2",borderRadius:9}}><div style={{fontSize:10,color:"#9CA3AF",fontWeight:700,textTransform:"uppercase"}}>{l}</div><div style={{fontSize:15,fontWeight:700,color:"#0B1437",marginTop:3}}>{v}</div></div>
          ))}
        </div>
        {res.recommendation&&(()=>{const m=recMap[res.recommendation]||{bg:"#F7F6F2",c:"#0B1437",i:"info",l:res.recommendation};return(<div style={{padding:15,background:m.bg,borderRadius:11,border:`1.5px solid ${m.c}2a`,marginBottom:14}}><div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}><Icon n={m.i} size={17} color={m.c}/><span style={{fontSize:14,fontWeight:700,color:m.c}}>Recommendation: {m.l}</span></div><p style={{fontSize:13,color:"#374151",lineHeight:1.7}}>{res.recommendationReason}</p></div>);})()}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
          <div style={{padding:12,background:"#F7F6F2",borderRadius:9}}><div style={{fontSize:12,fontWeight:700,color:"#0B1437",marginBottom:7}}>📁 Documents Needed</div>{(res.documentsNeeded||"").split(",").map((d,i)=><div key={i} style={{fontSize:12,padding:"2px 0"}}>✓ {d.trim()}</div>)}</div>
          <div style={{padding:12,background:"#F7F6F2",borderRadius:9}}><div style={{fontSize:12,fontWeight:700,color:"#0B1437",marginBottom:7}}>➤ Next Steps</div>{(res.nextSteps||"").split("\\n").filter(Boolean).map((s,i)=><div key={i} style={{fontSize:12,padding:"2px 0"}}>{s.trim()}</div>)}</div>
        </div>
        <div style={{display:"flex",gap:9}}>
          <button className="btn btn-navy" onClick={()=>go("file-case")}><Icon n="plus" size={14}/> File Case Now</button>
          <button className="btn btn-outline" onClick={()=>{setRes(null);setDesc("");}}>Analyze Another</button>
        </div>
      </div>)}
    </div>
  </div>);
}

/* Citizen Dashboard */
function CitizenDash(){
  const api=useApi();const{go}=useNav();const{user}=useAuth();
  /* GET /dashboard/citizen → ApiResponse<CitizenDashboard> → CitizenDashboard */
  const{data,loading}=useData(()=>api("/dashboard/citizen"));
  if(loading)return<Layout><div style={{display:"flex",justifyContent:"center",padding:80}}><Spin size={36}/></div></Layout>;
  return(<Layout>
    <PageTitle title={`Welcome, ${(user?.fullName||"").split(" ")[0]||user?.username}!`} sub="Your case overview"
      right={[<button key="t" className="btn btn-outline btn-sm" onClick={()=>go("triage")}><Icon n="zap" size={13}/> AI Triage</button>,<button key="f" className="btn btn-navy btn-sm" onClick={()=>go("file-case")}><Icon n="plus" size={13}/> File Case</button>]}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:13,marginBottom:22}}>
      <StatCard icon="cases" label="Total Cases" value={data?.myCases??0} color="#0B1437"/>
      <StatCard icon="cal" label="Upcoming Hearings" value={data?.pendingHearings??0} color="#2563EB"/>
      <StatCard icon="msg" label="ODR Sessions" value={data?.odrSessions??0} color="#7C3AED"/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
      <div className="card" style={{padding:18}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:13}}>
          <h3 style={{fontSize:14,fontWeight:700}}>Recent Cases</h3>
          <button className="btn btn-ghost btn-sm" style={{color:"#2563EB"}} onClick={()=>go("my-cases")}>View All →</button>
        </div>
        {data?.recentCases?.length?(
          data.recentCases.map(c=>(
            <div key={c.id} style={{padding:"9px 0",borderBottom:"1px solid #F3F4F6",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"}}
              onClick={()=>go("case-detail",{caseId:c.id})}>
              <div>
                <div style={{fontSize:13,fontWeight:600,color:"#0B1437"}}>{c.title}</div>
                <div style={{fontSize:11,color:"#9CA3AF",marginTop:2,fontFamily:"'DM Mono',monospace"}}>{c.caseNumber}</div>
              </div>
              <StatusBadge status={c.caseStatus}/>
            </div>
          ))
        ):<div className="empty"><Icon n="cases" size={36}/><h3>No cases yet</h3><p>File your first case!</p></div>}
      </div>
      <div className="card" style={{padding:18}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:13}}>
          <h3 style={{fontSize:14,fontWeight:700}}>Recent Notifications</h3>
          <button className="btn btn-ghost btn-sm" style={{color:"#2563EB"}} onClick={()=>go("notifs")}>View All →</button>
        </div>
        {data?.recentNotifications?.length?(
          data.recentNotifications.map(n=>(
            <div key={n.id} style={{padding:"9px 0",borderBottom:"1px solid #F3F4F6"}}>
              <div style={{fontSize:13,fontWeight:n.isRead?400:600,color:n.isRead?"#374151":"#0B1437"}}>{n.title}</div>
              <div style={{fontSize:11,color:"#9CA3AF",marginTop:2}}>{(n.message||"").slice(0,70)}{(n.message||"").length>70?"…":""}</div>
            </div>
          ))
        ):<div className="empty"><Icon n="bell" size={36}/><h3>No notifications</h3></div>}
      </div>
    </div>
  </Layout>);
}

/* File Case */
function FileCase(){
  const api=useApi();const toast=useToast();const{go}=useNav();
  const[f,setF]=useState({title:"",description:"",caseType:"",respondentId:"",petitionerLawyerId:"",courtName:"",courtLocation:"",isUrgent:false});
  const[ld,setLd]=useState(false);
  const TYPES=["LANDLORD_TENANT","SALARY_DISPUTE","PROPERTY_DISPUTE","FAMILY_MATTER","CONSUMER_COMPLAINT","MOTOR_ACCIDENT","CRIMINAL","CIVIL_DEBT","CONTRACT_DISPUTE","LABOUR_DISPUTE","CHEQUE_BOUNCE","DIVORCE","MAINTENANCE","OTHER"];
  const submit=()=>{
    if(!f.title||!f.description||!f.caseType){toast("Title, description and case type are required","warning");return;}
    setLd(true);
    /* POST /cases → body: CaseDto.CreateRequest → ApiResponse<CaseDto.CaseResponse> → CaseResponse */
    const body={title:f.title,description:f.description,caseType:f.caseType,courtName:f.courtName||undefined,courtLocation:f.courtLocation||undefined,isUrgent:f.isUrgent,respondentId:f.respondentId?Number(f.respondentId):undefined,petitionerLawyerId:f.petitionerLawyerId?Number(f.petitionerLawyerId):undefined};
    api("/cases",{method:"POST",body:JSON.stringify(body)})
      .then(c=>{toast(`Case filed! ${c.caseNumber}`,"success");go("case-detail",{caseId:c.id});})
      .catch(e=>toast(e.message,"error")).finally(()=>setLd(false));
  };
  return(<Layout>
    <PageTitle title="File New Case" sub="Submit your case for judicial review"/>
    <div style={{maxWidth:640}}>
      <div className="card" style={{padding:24,marginBottom:14}}>
        <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:.5,color:"#9CA3AF",marginBottom:14}}>Case Details</div>
        <Field label="Title" req><input className="inp" placeholder="Brief case title" value={f.title} onChange={e=>setF(p=>({...p,title:e.target.value}))}/></Field>
        <Field label="Case Type" req><select className="sel" value={f.caseType} onChange={e=>setF(p=>({...p,caseType:e.target.value}))}><option value="">— Select type —</option>{TYPES.map(t=><option key={t} value={t}>{t.replace(/_/g," ")}</option>)}</select></Field>
        <Field label="Full Description" req><textarea className="inp" rows={6} placeholder="Describe the issue in detail: what happened, when, who is involved, what relief you seek..." value={f.description} onChange={e=>setF(p=>({...p,description:e.target.value}))} style={{resize:"vertical"}}/></Field>
      </div>
      <div className="card" style={{padding:24,marginBottom:14}}>
        <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:.5,color:"#9CA3AF",marginBottom:14}}>Parties & Court (Optional)</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Field label="Respondent User ID"><input className="inp" type="number" placeholder="Optional" value={f.respondentId} onChange={e=>setF(p=>({...p,respondentId:e.target.value}))}/></Field>
          <Field label="Lawyer User ID"><input className="inp" type="number" placeholder="Optional" value={f.petitionerLawyerId} onChange={e=>setF(p=>({...p,petitionerLawyerId:e.target.value}))}/></Field>
          <Field label="Court Name"><input className="inp" placeholder="e.g. District Court, Pune" value={f.courtName} onChange={e=>setF(p=>({...p,courtName:e.target.value}))}/></Field>
          <Field label="Court Location"><input className="inp" placeholder="City / State" value={f.courtLocation} onChange={e=>setF(p=>({...p,courtLocation:e.target.value}))}/></Field>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:12,background:"#FEF2F2",borderRadius:9,cursor:"pointer",marginTop:9}} onClick={()=>setF(p=>({...p,isUrgent:!p.isUrgent}))}>
          <div style={{width:18,height:18,borderRadius:5,border:`2px solid ${f.isUrgent?"#DC2626":"#E5E7EB"}`,background:f.isUrgent?"#DC2626":"#fff",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{f.isUrgent&&<Icon n="check" size={11} color="#fff"/>}</div>
          <div><div style={{fontSize:13,fontWeight:600,color:"#DC2626"}}>Mark as URGENT</div><div style={{fontSize:11,color:"#9CA3AF"}}>Bail, domestic violence, child custody — rises to top of cause list</div></div>
        </div>
      </div>
      <div style={{display:"flex",gap:10}}><button className="btn btn-navy btn-lg" onClick={submit} disabled={ld}>{ld?<Spin/>:<><Icon n="plus" size={16}/> File Case</>}</button><button className="btn btn-outline btn-lg" onClick={()=>go("my-cases")}>Cancel</button></div>
    </div>
  </Layout>);
}

/* My Cases */
function MyCases(){
  const api=useApi();const{go}=useNav();const[q,setQ]=useState("");
  /* GET /cases/my → ApiResponse<Page<CaseResponse>> → Page{content:[],totalElements,...} */
  const{data,loading}=useData(()=>api("/cases/my?size=100&page=0"));
  const cases=data?.content||[];
  const filtered=q?cases.filter(c=>(c.title||"").toLowerCase().includes(q.toLowerCase())||(c.caseNumber||"").toLowerCase().includes(q.toLowerCase())):cases;
  return(<Layout>
    <PageTitle title="My Cases" sub={`${cases.length} total case${cases.length!==1?"s":""}`} right={[<button key="n" className="btn btn-navy btn-sm" onClick={()=>go("file-case")}><Icon n="plus" size={13}/> New Case</button>]}/>
    <div style={{marginBottom:13}}>
      <div style={{position:"relative",maxWidth:260}}>
        <Icon n="search" size={14} color="#9CA3AF" style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)"}}/>
        <input className="inp" placeholder="Search cases…" value={q} onChange={e=>setQ(e.target.value)} style={{paddingLeft:34}}/>
      </div>
    </div>
    {loading?<div style={{display:"flex",justifyContent:"center",padding:60}}><Spin size={32}/></div>:(
      <div className="table-wrap">
        <table>
          <thead><tr><th>Case Number</th><th>Title</th><th>Type</th><th>Status</th><th>Priority</th><th>Next Hearing</th><th></th></tr></thead>
          <tbody>
            {filtered.length?filtered.map(c=>(
              <tr key={c.id} style={{cursor:"pointer"}} onClick={()=>go("case-detail",{caseId:c.id})}>
                <td><span style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:"#2563EB"}}>{c.caseNumber}</span></td>
                <td style={{fontWeight:600,maxWidth:190,fontSize:13}}>{c.title}</td>
                <td><span className="badge b-blue">{(c.caseType||"").replace(/_/g," ")}</span></td>
                <td><StatusBadge status={c.caseStatus}/></td>
                <td><PriorityBadge level={c.priorityLevel}/></td>
                <td style={{fontSize:12,color:"#6B7280"}}>{c.nextHearingDate||"—"}</td>
                <td><button className="btn btn-ghost btn-sm" onClick={e=>{e.stopPropagation();go("case-detail",{caseId:c.id});}}><Icon n="eye" size={13}/></button></td>
              </tr>
            )):<tr><td colSpan={7}><div className="empty" style={{padding:32}}><Icon n="cases" size={34}/><h3>No cases found</h3></div></td></tr>}
          </tbody>
        </table>
      </div>
    )}
  </Layout>);
}

/* Case Detail */
function CaseDetail(){
  const api=useApi();const toast=useToast();const{go,getParams}=useNav();
  const caseId=getParams()?.caseId;
  const tok=useAuth().tok;
  const[tab,setTab]=useState("overview");
  const[showAdj,setShowAdj]=useState(false);const[showOdr,setShowOdr]=useState(false);
  const[adjF,setAdjF]=useState({reason:"",originalDate:"",newDate:""});
  const[odrType,setOdrType]=useState("CHAT");
  const fileRef=useRef(null);const[docType,setDocType]=useState("PETITION");const[docDesc,setDocDesc]=useState("");

  /* GET /cases/{id} → ApiResponse<CaseResponse> → CaseResponse */
const{data:c,loading,error,reload:reloadCase}=useData(()=>caseId?api(`/cases/${caseId}`):Promise.resolve(null),[caseId]);  /* GET /documents/case/{id} → ApiResponse<List<Document>> → List */
  // const{data:docs,reload:reloadDocs}=useData(()=>caseId?api(`/documents/case/${caseId}`):Promise.resolve([]));
  /* GET /hearings/case/{id} → ApiResponse<List<HearingSchedule>> → List */
  // const{data:hrs}=useData(()=>caseId?api(`/hearings/case/${caseId}`):Promise.resolve([]));
  /* GET /adjournments/case/{id} → ApiResponse<List<AdjournmentResponse>> → List */
  const{data:docs,reload:reloadDocs}=useData(()=>caseId?api(`/documents/case/${caseId}`):Promise.resolve([]),[caseId]);
  const{data:hrs}=useData(()=>caseId?api(`/hearings/case/${caseId}`):Promise.resolve([]),[caseId]);
  const{data:adjs,reload:reloadAdj}=useData(()=>caseId?api(`/adjournments/case/${caseId}`):Promise.resolve([]),[caseId]);

  if(!caseId)return<Layout><div className="empty card" style={{padding:60,margin:20}}><Icon n="alert" size={40} color="#DC2626"/><h3>No case selected</h3><button className="btn btn-navy" style={{marginTop:10}} onClick={()=>go("my-cases")}>Go to My Cases</button></div></Layout>;
  if(loading)return<Layout><div style={{display:"flex",justifyContent:"center",padding:80}}><Spin size={36}/></div></Layout>;
  if(error||!c)return<Layout><div className="empty card" style={{padding:60,margin:20}}><Icon n="alert" size={40} color="#DC2626"/><h3>Case not found</h3><button className="btn btn-navy" style={{marginTop:10}} onClick={()=>go("my-cases")}>Go to My Cases</button></div></Layout>;
  if(error)return<Layout><div className="empty card" style={{padding:60,margin:20}}><Icon n="alert" size={40} color="#DC2626"/><h3>Error loading case</h3><p style={{fontSize:12}}>{error}</p><button className="btn btn-navy" style={{marginTop:10}} onClick={()=>go("my-cases")}>Go to My Cases</button></div></Layout>;  if(!c)return<Layout><div className="empty card" style={{padding:60,margin:20}}><Icon n="alert" size={40} color="#DC2626"/><h3>Case not found</h3><button className="btn btn-navy" style={{marginTop:10}} onClick={()=>go("my-cases")}>Go to My Cases</button></div></Layout>;

  const docList=Array.isArray(docs)?docs:[];
  const hrList=Array.isArray(hrs)?hrs:[];
  const adjList=Array.isArray(adjs)?adjs:[];

  const submitAdj=()=>{
    if(!adjF.reason||!adjF.originalDate||!adjF.newDate){toast("All fields required","warning");return;}
    api("/adjournments/request",{method:"POST",body:JSON.stringify({caseId:Number(caseId),...adjF})})
      .then(()=>{toast("Adjournment request submitted","success");setShowAdj(false);reloadAdj();}).catch(e=>toast(e.message,"error"));
  };
  const submitOdr=()=>{
    api("/odr/initiate",{method:"POST",body:JSON.stringify({caseId:Number(caseId),sessionType:odrType})})
      .then(()=>{toast("ODR session initiated!","success");setShowOdr(false);reloadCase();}).catch(e=>toast(e.message,"error"));
  };
  const uploadDoc=(file)=>{
    const fd=new FormData();fd.append("file",file);fd.append("documentType",docType);if(docDesc)fd.append("description",docDesc);
    fetch(`${API}/documents/upload/${caseId}`,{method:"POST",headers:{Authorization:`Bearer ${tok}`},body:fd})
      .then(r=>{if(!r.ok)throw new Error("Upload failed");return r.json();}).then(()=>{toast("Document uploaded","success");reloadDocs();}).catch(e=>toast(e.message,"error"));
  };

  const TABS=["overview","documents","hearings","adjournments"];
  return(<Layout>
    <div className="card" style={{padding:22,marginBottom:14}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
        <div style={{flex:1}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:7,flexWrap:"wrap"}}>
            <span style={{fontFamily:"'DM Mono',monospace",fontSize:12,color:"#2563EB",background:"#EFF6FF",padding:"2px 8px",borderRadius:5}}>{c.caseNumber}</span>
            {c.isUrgent&&<span className="badge b-red">🔴 URGENT</span>}
          </div>
          <h2 style={{fontSize:18,fontWeight:700,color:"#0B1437",marginBottom:8}}>{c.title}</h2>
          <div style={{display:"flex",gap:7,flexWrap:"wrap"}}><StatusBadge status={c.caseStatus}/><PriorityBadge level={c.priorityLevel}/><span className="badge b-gray">{(c.caseType||"").replace(/_/g," ")}</span></div>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {c.odrEligible&&["TRIAGE","FILED","PENDING_HEARING"].includes(c.caseStatus)&&<button className="btn btn-outline btn-sm" onClick={()=>setShowOdr(true)}><Icon n="msg" size={13}/> Initiate ODR</button>}
          <button className="btn btn-outline btn-sm" onClick={()=>setShowAdj(true)}><Icon n="cal" size={13}/> Request Adjournment</button>
        </div>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:11,marginBottom:14}}>
      {[{l:"Priority Score",v:`${c.priorityScore||0}/100`,co:(c.priorityScore||0)>=85?"#DC2626":(c.priorityScore||0)>=65?"#D97706":"#2563EB"},{l:"Adjournments",v:`${c.adjournmentCount||0}/${c.maxAdjournments||3}`,co:(c.adjournmentCount||0)>=(c.maxAdjournments||3)?"#DC2626":"#059669"},{l:"Filed Date",v:c.filingDate||"—",co:"#0B1437"},{l:"Next Hearing",v:c.nextHearingDate||"TBD",co:"#7C3AED"}].map(s=><div key={s.l} className="card" style={{padding:13,textAlign:"center"}}><div style={{fontSize:15,fontWeight:800,color:s.co}}>{s.v}</div><div style={{fontSize:10,color:"#9CA3AF",marginTop:3}}>{s.l}</div></div>)}
    </div>
    <div style={{display:"flex",gap:4,marginBottom:14,background:"#fff",padding:4,borderRadius:10,width:"fit-content",border:"1px solid #E5E7EB"}}>
      {TABS.map(t=><button key={t} onClick={()=>setTab(t)} style={{padding:"7px 14px",borderRadius:7,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:tab===t?"#0B1437":"transparent",color:tab===t?"#fff":"#6B7280",transition:"all .15s"}}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>)}
    </div>
    {tab==="overview"&&(<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
      <div className="card" style={{padding:18}}><h3 style={{fontSize:13,fontWeight:700,marginBottom:10}}>Description</h3><p style={{fontSize:13,color:"#374151",lineHeight:1.8}}>{c.description}</p></div>
      <div className="card" style={{padding:18}}>
        <h3 style={{fontSize:13,fontWeight:700,marginBottom:10}}>Parties</h3>
        {[["Petitioner",c.petitioner],["Respondent",c.respondent],["P. Lawyer",c.petitionerLawyer],["Judge",c.assignedJudge],["Mediator",c.mediator]].filter(([,d])=>d).map(([l,d])=><div key={l} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #F3F4F6"}}><span style={{fontSize:12,color:"#9CA3AF",fontWeight:600}}>{l}</span><span style={{fontSize:12,fontWeight:600,color:"#0B1437"}}>{d?.fullName}</span></div>)}
        <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0"}}><span style={{fontSize:12,color:"#9CA3AF",fontWeight:600}}>Court</span><span style={{fontSize:12,color:"#374151"}}>{c.courtName||"—"}</span></div>
      </div>
      {c.aiRecommendation&&<div className="card" style={{padding:18,gridColumn:"1/-1",background:"#FFFBEB",borderColor:"#FDE68A"}}><div style={{display:"flex",alignItems:"center",gap:8,marginBottom:7}}><Icon n="zap" size={16} color="#D97706"/><span style={{fontSize:13,fontWeight:700,color:"#D97706"}}>AI Recommendation</span></div><p style={{fontSize:13,color:"#374151",lineHeight:1.7}}>{c.aiRecommendation}</p></div>}
    </div>)}
    {tab==="documents"&&(<div>
      <div className="card" style={{padding:16,marginBottom:12}}>
        <div style={{fontSize:12,fontWeight:700,marginBottom:10}}>Upload Document</div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"flex-end"}}>
          <div style={{minWidth:140}}><label className="lbl">Type</label><select className="sel" value={docType} onChange={e=>setDocType(e.target.value)}>{["PETITION","REPLY","EVIDENCE","AFFIDAVIT","ORDER","JUDGMENT","NOTICE","CONTRACT","ID_PROOF","OTHER"].map(t=><option key={t}>{t}</option>)}</select></div>
          <div style={{flex:1,minWidth:160}}><label className="lbl">Description</label><input className="inp" placeholder="Brief description…" value={docDesc} onChange={e=>setDocDesc(e.target.value)}/></div>
          <div><input type="file" ref={fileRef} style={{display:"none"}} onChange={e=>{if(e.target.files[0])uploadDoc(e.target.files[0]);}}/><button className="btn btn-navy btn-sm" onClick={()=>fileRef.current?.click()}><Icon n="upload" size={13}/> Upload</button></div>
        </div>
      </div>
      <div className="table-wrap"><table>
        <thead><tr><th>File</th><th>Type</th><th>Description</th><th>Date</th><th></th></tr></thead>
        <tbody>{docList.length?docList.map(d=><tr key={d.id}><td style={{fontSize:12}}>{d.originalName}</td><td><span className="badge b-blue">{d.documentType}</span></td><td style={{fontSize:12,color:"#6B7280"}}>{d.description||"—"}</td><td style={{fontSize:11}}>{d.uploadedAt?.split("T")[0]}</td><td><a href={`${API}/documents/download/${d.id}`} target="_blank" rel="noreferrer"><button className="btn btn-ghost btn-sm"><Icon n="download" size={13}/> Download</button></a></td></tr>):<tr><td colSpan={5}><div className="empty" style={{padding:24}}><Icon n="folder" size={32}/><p>No documents yet</p></div></td></tr>}</tbody>
      </table></div>
    </div>)}
    {tab==="hearings"&&(<div className="table-wrap"><table>
      <thead><tr><th>Date</th><th>Time</th><th>Room</th><th>Type</th><th>Status</th><th>Outcome</th></tr></thead>
      <tbody>{hrList.length?hrList.map(h=><tr key={h.id}><td style={{fontWeight:600,fontSize:13}}>{h.hearingDate}</td><td style={{fontSize:12}}>{h.hearingTime||"—"}</td><td style={{fontSize:12}}>{h.courtRoom||"—"}</td><td><span className="badge b-purple">{h.hearingType}</span></td><td><span className={`badge ${h.status==="COMPLETED"?"b-green":h.status==="ADJOURNED"?"b-orange":"b-blue"}`}>{h.status}</span></td><td style={{fontSize:12,color:"#6B7280"}}>{h.outcome||"—"}</td></tr>):<tr><td colSpan={6}><div className="empty" style={{padding:24}}><Icon n="cal" size={32}/><p>No hearings scheduled</p></div></td></tr>}</tbody>
    </table></div>)}
    {tab==="adjournments"&&(<div className="table-wrap"><table>
      <thead><tr><th>Reason</th><th>Original</th><th>New Date</th><th>Status</th><th>Flagged?</th><th>Remarks</th></tr></thead>
      <tbody>{adjList.length?adjList.map(a=><tr key={a.id}><td style={{fontSize:12,maxWidth:180}}>{a.reason}</td><td style={{fontSize:12}}>{a.originalDate}</td><td style={{fontSize:12}}>{a.newDate}</td><td><span className={`badge ${a.status==="APPROVED"?"b-green":a.status==="REJECTED"?"b-red":a.status==="AUTO_FLAGGED"?"b-red":"b-orange"}`}>{a.status}</span></td><td>{a.isAbuseFlagged?<span className="badge b-red">⚠ YES</span>:<span className="badge b-green">✓ No</span>}</td><td style={{fontSize:12,color:"#6B7280"}}>{a.judgeRemarks||"—"}</td></tr>):<tr><td colSpan={6}><div className="empty" style={{padding:24}}><Icon n="cal" size={32}/><p>No adjournments</p></div></td></tr>}</tbody>
    </table></div>)}
    {showAdj&&(<Modal title="Request Adjournment" onClose={()=>setShowAdj(false)} footer={[<button key="c" className="btn btn-outline" onClick={()=>setShowAdj(false)}>Cancel</button>,<button key="s" className="btn btn-navy" onClick={submitAdj}><Icon n="send" size={13}/> Submit</button>]}>
      {(c.adjournmentCount||0)>=(c.maxAdjournments||3)&&<div style={{padding:10,background:"#FEF2F2",borderRadius:8,marginBottom:13,fontSize:12,color:"#DC2626"}}>⚠️ Abuse warning: Case exceeded max adjournment limit. Will be auto-flagged for judge review.</div>}
      <Field label="Reason" req><textarea className="inp" rows={3} value={adjF.reason} onChange={e=>setAdjF(p=>({...p,reason:e.target.value}))}/></Field>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Field label="Current Hearing Date" req><input className="inp" type="date" value={adjF.originalDate} onChange={e=>setAdjF(p=>({...p,originalDate:e.target.value}))}/></Field>
        <Field label="Requested New Date" req><input className="inp" type="date" value={adjF.newDate} onChange={e=>setAdjF(p=>({...p,newDate:e.target.value}))}/></Field>
      </div>
    </Modal>)}
    {showOdr&&(<Modal title="Initiate Online Dispute Resolution" onClose={()=>setShowOdr(false)} footer={[<button key="c" className="btn btn-outline" onClick={()=>setShowOdr(false)}>Cancel</button>,<button key="s" className="btn btn-navy" onClick={submitOdr}><Icon n="send" size={13}/> Initiate ODR</button>]}>
      <Field label="Session Type"><select className="sel" value={odrType} onChange={e=>setOdrType(e.target.value)}>{["CHAT","VIDEO","HYBRID"].map(t=><option key={t}>{t}</option>)}</select></Field>
      <div style={{padding:10,background:"#ECFDF5",borderRadius:8,fontSize:12,color:"#059669",marginTop:10}}>✓ ODR eligible. A neutral mediator will be auto-assigned and both parties will receive session link.</div>
    </Modal>)}
  </Layout>);
}

// /* Judge Dashboard */
// function JudgeDash(){
//   const api=useApi();const{go}=useNav();const{user}=useAuth();
//   /* GET /dashboard/judge → ApiResponse<JudgeDashboard> → JudgeDashboard */
//   const{data,loading}=useData(()=>api("/dashboard/judge"));
//   if(loading)return<Layout><div style={{display:"flex",justifyContent:"center",padding:80}}><Spin size={36}/></div></Layout>;
//   return(<Layout>
//     <PageTitle title="Judge Dashboard" sub={`${user?.fullName} — ${new Date().toDateString()}`} right={[<button key="c" className="btn btn-navy btn-sm" onClick={()=>go("/cause-list")}><Icon n="award" size={13}/> Full Cause List</button>]}/>
//     {(data?.abuseAdjournmentFlags||0)>0&&(<div style={{background:"#FEF2F2",border:"1px solid #FECACA",borderRadius:11,padding:13,marginBottom:16,display:"flex",alignItems:"center",gap:11}}>
//       <Icon n="alert" size={18} color="#DC2626"/>
//       <div style={{flex:1}}><div style={{fontWeight:700,color:"#DC2626",fontSize:13}}>⚠️ {data.abuseAdjournmentFlags} Adjournment Abuse Alert{data.abuseAdjournmentFlags>1?"s":""} detected</div><div style={{fontSize:12,color:"#6B7280"}}>Cases exceeding maximum adjournment limit — immediate review needed</div></div>
//       <button className="btn btn-red btn-sm" onClick={()=>go("flagged")}>Review Now</button>
//     </div>)}
//     <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12,marginBottom:20}}>
//       <StatCard icon="cases" label="Active Cases" value={data?.totalActiveCases} color="#0B1437"/>
//       <StatCard icon="cal" label="Hearings Today" value={data?.hearingsTodayCount} color="#2563EB"/>
//       <StatCard icon="clock" label="Pending Adj." value={data?.pendingAdjournmentRequests} color="#D97706"/>
//       <StatCard icon="alert" label="Abuse Flags" value={data?.abuseAdjournmentFlags} color="#DC2626"/>
//       <StatCard icon="check" label="Disposed/Month" value={data?.disposedThisMonth} color="#059669"/>
//     </div>
//     <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
//       <div className="card" style={{padding:18}}>
//         <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><h3 style={{fontSize:14,fontWeight:700}}>Today\'s Cause List (Top Priority)</h3><button className="btn btn-ghost btn-sm" style={{color:"#2563EB"}} onClick={()=>go("cause-list")}>Full List →</button></div>
//         <div className="table-wrap" style={{borderRadius:8}}><table>
//           <thead><tr><th>#</th><th>Case No.</th><th>Title</th><th>Priority</th><th>Hearing</th><th></th></tr></thead>
//           <tbody>{data?.todaysCauseList?.length?data.todaysCauseList.slice(0,8).map((c,i)=><tr key={c.id||i}><td style={{fontWeight:700,color:"#9CA3AF",fontSize:13}}>{i+1}</td><td style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:"#2563EB"}}>{c.caseNumber}</td><td style={{fontSize:12,maxWidth:150}}>{(c.title||"").slice(0,34)}{c.isUrgent&&<span className="badge b-red" style={{marginLeft:5,fontSize:9}}>URGENT</span>}</td><td><PriorityBadge level={c.priorityLevel}/></td><td style={{fontSize:11}}>{c.nextHearingDate||"—"}</td><td>{c.id&&<button className="btn btn-ghost btn-sm" onClick={()=>go("case-detail",{caseId:c.id})}><Icon n="eye" size={13}/></button>}</td></tr>):<tr><td colSpan={6}><div className="empty" style={{padding:18}}><p>No cases assigned yet</p></div></td></tr>}</tbody>
//         </table></div>
//       </div>
//       <div style={{display:"flex",flexDirection:"column",gap:14}}>
//         <div className="card" style={{padding:18}}>
//           <h3 style={{fontSize:13,fontWeight:700,marginBottom:10}}>🔴 Urgent Cases</h3>
//           {data?.urgentCases?.length?data.urgentCases.slice(0,4).map(c=><div key={c.id} style={{padding:"7px 0",borderBottom:"1px solid #F3F4F6",cursor:"pointer"}} onClick={()=>c.id&&go("case-detail",{caseId:c.id})}><div style={{fontSize:12,fontWeight:600,color:"#0B1437"}}>{(c.title||"").slice(0,36)}</div><div style={{fontSize:10,color:"#9CA3AF",marginTop:2,fontFamily:"'DM Mono',monospace"}}>{c.caseNumber}</div></div>):<div style={{fontSize:12,color:"#059669"}}>✓ No urgent cases</div>}
//         </div>
//         <div className="card" style={{padding:18}}>
//           <h3 style={{fontSize:13,fontWeight:700,marginBottom:10}}>Cases by Status</h3>
//           {data?.casesByStatus&&Object.keys(data.casesByStatus).length?Object.entries(data.casesByStatus).slice(0,6).map(([s,n])=><div key={s} style={{display:"flex",justifyContent:"space-between",padding:"5px 0"}}><span style={{fontSize:11,color:"#6B7280"}}>{s.replace(/_/g," ")}</span><span style={{fontSize:12,fontWeight:700,color:"#0B1437"}}>{n}</span></div>):<div style={{fontSize:12,color:"#9CA3AF"}}>No data yet</div>}
//         </div>
//       </div>
//     </div>
//   </Layout>);
// }

/* Cause List — GET /dashboard/cause-list → ApiResponse<List<CauseListEntry>> → List */
function CauseList(){
  const api=useApi();const{go}=useNav();
  const[date,setDate]=useState(new Date().toISOString().split("T")[0]);
  const{data,loading}=useData(()=>api(`/dashboard/cause-list?date=${date}`),[date]);
  const list=Array.isArray(data)?data:[];
  return(<Layout>
    <PageTitle title="Daily Cause List" sub="AI-prioritized — highest priority cases heard first" right={[<input key="d" className="inp" type="date" value={date} onChange={e=>setDate(e.target.value)} style={{width:150}}/>]}/>
    {loading?<div style={{display:"flex",justifyContent:"center",padding:60}}><Spin size={32}/></div>:(
      <div className="table-wrap"><table>
        <thead><tr><th>#</th><th>Case No.</th><th>Title</th><th>Time</th><th>Stage</th><th>Score</th><th>Urgency</th><th></th></tr></thead>
        <tbody>{list.length?list.map((c,i)=><tr key={i}><td style={{fontWeight:700,color:"#9CA3AF"}}>{c.serialNumber||i+1}</td><td style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:"#2563EB"}}>{c.caseNumber}</td><td style={{fontSize:12,fontWeight:600,maxWidth:170}}>{(c.caseTitle||"").slice(0,40)}</td><td style={{fontSize:12}}>{c.hearingTime||"—"}</td><td><span className="badge b-purple">{c.stage||"—"}</span></td><td><div style={{display:"flex",alignItems:"center",gap:6}}><div style={{width:50,height:4,background:"#E5E7EB",borderRadius:2}}><div style={{height:"100%",borderRadius:2,background:(c.priorityScore||0)>=85?"#DC2626":(c.priorityScore||0)>=65?"#D97706":"#2563EB",width:`${c.priorityScore||0}%`}}/></div><b style={{fontSize:12}}>{c.priorityScore||0}</b></div></td><td>{c.urgencyFlag?<span className="badge b-red">{c.urgencyFlag}</span>:"—"}</td><td></td></tr>):<tr><td colSpan={8}><div className="empty" style={{padding:32}}><Icon n="cal" size={34}/><h3>No cases for {date}</h3></div></td></tr>}</tbody>
      </table></div>
    )}
  </Layout>);
}

/* Judge Cases — GET /cases/judge → ApiResponse<Page<CaseResponse>> */
function JCases(){
  const api=useApi();const{go}=useNav();
  const{data,loading}=useData(()=>api("/cases/judge?size=100&page=0"));
  const cases=data?.content||[];
  return(<Layout>
    <PageTitle title="Assigned Cases" sub={`${cases.length} cases assigned to you`}/>
    {loading?<div style={{display:"flex",justifyContent:"center",padding:60}}><Spin size={32}/></div>:(
      <div className="table-wrap"><table>
        <thead><tr><th>Case No.</th><th>Title</th><th>Type</th><th>Status</th><th>Score</th><th>Adj.</th><th>Hearing</th><th></th></tr></thead>
        <tbody>{cases.length?cases.map(c=><tr key={c.id} style={{cursor:"pointer",background:c.isUrgent?"#FFF5F5":"#fff"}} onClick={()=>go("case-detail",{caseId:c.id})}><td><span style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:"#2563EB"}}>{c.caseNumber}</span>{c.isUrgent&&<span className="badge b-red" style={{marginLeft:5,fontSize:9}}>URGENT</span>}</td><td style={{fontSize:12,fontWeight:600}}>{(c.title||"").slice(0,38)}</td><td><span className="badge b-blue" style={{fontSize:10}}>{(c.caseType||"").replace(/_/g," ")}</span></td><td><StatusBadge status={c.caseStatus}/></td><td><div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:40,height:4,background:"#E5E7EB",borderRadius:2}}><div style={{height:"100%",borderRadius:2,background:(c.priorityScore||0)>=85?"#DC2626":(c.priorityScore||0)>=65?"#D97706":"#2563EB",width:`${c.priorityScore||0}%`}}/></div><b style={{fontSize:11}}>{c.priorityScore||0}</b></div></td><td style={{fontSize:12,color:(c.adjournmentCount||0)>=(c.maxAdjournments||3)?"#DC2626":"#374151",fontWeight:600}}>{c.adjournmentCount||0}/{c.maxAdjournments||3}</td><td style={{fontSize:11}}>{c.nextHearingDate||"—"}</td><td><button className="btn btn-ghost btn-sm" onClick={e=>{e.stopPropagation();go("case-detail",{caseId:c.id});}}><Icon n="eye" size={13}/></button></td></tr>):<tr><td colSpan={8}><div className="empty" style={{padding:32}}><Icon n="cases" size={34}/><h3>No cases assigned yet</h3></div></td></tr>}</tbody>
      </table></div>
    )}
  </Layout>);
}

/* Flagged Adjournments */
function Flagged(){
  const api=useApi();const toast=useToast();const{go}=useNav();
  const{data,loading,reload}=useData(()=>api("/adjournments/flagged"));
  const[modal,setModal]=useState(null);
  const items=Array.isArray(data)?data:[];
  const decide=()=>{
    api(`/adjournments/${modal.id}/decision`,{method:"PUT",body:JSON.stringify({status:modal.type,judgeRemarks:modal.remarks||""})})
      .then(()=>{toast(`Adjournment ${modal.type.toLowerCase()}!`,"success");setModal(null);reload();}).catch(e=>toast(e.message,"error"));
  };
  return(<Layout>
    <PageTitle title="⚠️ Flagged Adjournments" sub="Cases with adjournment abuse — requires immediate review"/>
    {loading?<div style={{display:"flex",justifyContent:"center",padding:60}}><Spin size={32}/></div>:
      items.length===0?<div className="empty card" style={{padding:60}}><Icon n="check" size={44} color="#059669"/><h3>No abuse flags!</h3><p>All adjournment requests are within limits.</p></div>:
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {items.map(a=><div key={a.id} className="card" style={{padding:20,border:"1px solid #FECACA",background:"#FFFAFA"}}>
          <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
            <div style={{flex:1}}>
              <div style={{display:"flex",gap:7,marginBottom:7,flexWrap:"wrap"}}><span className="badge b-red">⚠ AUTO FLAGGED</span><span style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:"#2563EB"}}>{a.caseNumber}</span></div>
              <div style={{fontSize:13,fontWeight:700,color:"#0B1437",marginBottom:4}}>Reason: {a.reason}</div>
              <div style={{fontSize:12,color:"#DC2626",marginBottom:4}}>{a.abuseReason}</div>
              <div style={{fontSize:11,color:"#9CA3AF"}}>Original: {a.originalDate} → New: {a.newDate} · Filed: {a.createdAt?.split("T")[0]}</div>
            </div>
            <div style={{display:"flex",gap:7,alignItems:"flex-start"}}>
              {a.caseId&&<button className="btn btn-ghost btn-sm" onClick={()=>go("case-detail",{caseId:a.caseId})}><Icon n="eye" size={13}/> Case</button>}
              <button className="btn btn-red btn-sm" onClick={()=>setModal({id:a.id,type:"REJECTED",remarks:""})}>Reject</button>
              <button className="btn btn-green btn-sm" onClick={()=>setModal({id:a.id,type:"APPROVED",remarks:""})}>Approve</button>
            </div>
          </div>
        </div>)}
      </div>
    }
    {modal&&<Modal title={`${modal.type==="APPROVED"?"Approve":"Reject"} Adjournment`} onClose={()=>setModal(null)} footer={[<button key="c" className="btn btn-outline" onClick={()=>setModal(null)}>Cancel</button>,<button key="s" className={`btn ${modal.type==="APPROVED"?"btn-green":"btn-red"}`} onClick={decide}>Confirm {modal.type==="APPROVED"?"Approval":"Rejection"}</button>]}>
      <Field label="Judge Remarks"><textarea className="inp" rows={3} placeholder="Enter remarks for your decision..." onChange={e=>setModal(m=>({...m,remarks:e.target.value}))}/></Field>
    </Modal>}
  </Layout>);
}

/* Judge Dashboard */
function JudgeDash(){
  const api = useApi();
  const { go } = useNav();
  const { user } = useAuth();

  const { data: res, loading } = useData(() => api("/dashboard/judge"));

  // IMPORTANT FIX
  const data = res?.data || res || {};

  if (loading) {
    return (
      <Layout>
        <div style={{display:"flex",justifyContent:"center",padding:80}}>
          <Spin size={36}/>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageTitle
        title="Judge Dashboard"
        sub={`${user?.fullName} — ${new Date().toDateString()}`}
        right={[
          <button
            key="c"
            className="btn btn-navy btn-sm"
            onClick={() => go("/cause-list")}
          >
            <Icon n="award" size={13}/> Full Cause List
          </button>
        ]}
      />

      {(data.abuseAdjournmentFlags || 0) > 0 && (
        <div style={{
          background:"#FEF2F2",
          border:"1px solid #FECACA",
          borderRadius:11,
          padding:13,
          marginBottom:16,
          display:"flex",
          alignItems:"center",
          gap:11
        }}>
          <Icon n="alert" size={18} color="#DC2626"/>

          <div style={{flex:1}}>
            <div style={{fontWeight:700,color:"#DC2626",fontSize:13}}>
              ⚠️ {data.abuseAdjournmentFlags} Adjournment Abuse Alert
              {data.abuseAdjournmentFlags > 1 ? "s" : ""} detected
            </div>

            <div style={{fontSize:12,color:"#6B7280"}}>
              Cases exceeding maximum adjournment limit — immediate review needed
            </div>
          </div>

          <button
            className="btn btn-red btn-sm"
            onClick={() => go("flagged")}
          >
            Review Now
          </button>
        </div>
      )}

      {/* Stats */}
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",
        gap:12,
        marginBottom:20
      }}>
        <StatCard icon="cases" label="Active Cases" value={data.totalActiveCases || 0} color="#0B1437"/>
        <StatCard icon="cal" label="Hearings Today" value={data.hearingsTodayCount || 0} color="#2563EB"/>
        <StatCard icon="clock" label="Pending Adj." value={data.pendingAdjournmentRequests || 0} color="#D97706"/>
        <StatCard icon="alert" label="Abuse Flags" value={data.abuseAdjournmentFlags || 0} color="#DC2626"/>
        <StatCard icon="check" label="Disposed/Month" value={data.disposedThisMonth || 0} color="#059669"/>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>

        {/* Cause List */}
        <div className="card" style={{padding:18}}>
          <div style={{
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
            marginBottom:12
          }}>
            <h3 style={{fontSize:14,fontWeight:700}}>
              Today's Cause List
            </h3>

            <button
              className="btn btn-ghost btn-sm"
              style={{color:"#2563EB"}}
              onClick={() => go("cause-list")}
            >
              Full List →
            </button>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Case No.</th>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Hearing</th>
                </tr>
              </thead>

              <tbody>
                {data.todaysCauseList?.length ? (
                  data.todaysCauseList.slice(0,8).map((c,i)=>(
                    <tr key={c.id || i}>
                      <td>{i+1}</td>
                      <td>{c.caseNumber}</td>
                      <td>{c.title}</td>
                      <td><PriorityBadge level={c.priorityLevel}/></td>
                      <td>{c.nextHearingDate || "—"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5}>
                      <div className="empty" style={{padding:20}}>
                        No cases assigned yet
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side Panels */}
        <div style={{display:"flex",flexDirection:"column",gap:14}}>

          {/* Urgent Cases */}
          <div className="card" style={{padding:18}}>
            <h3 style={{fontSize:13,fontWeight:700,marginBottom:10}}>
              🔴 Urgent Cases
            </h3>

            {data.urgentCases?.length ? (
              data.urgentCases.slice(0,4).map(c=>(
                <div
                  key={c.id}
                  style={{
                    padding:"7px 0",
                    borderBottom:"1px solid #F3F4F6",
                    cursor:"pointer"
                  }}
                  onClick={()=>go("case-detail",{caseId:c.id})}
                >
                  <div style={{fontSize:12,fontWeight:600}}>
                    {c.title}
                  </div>
                  <div style={{fontSize:10,color:"#9CA3AF"}}>
                    {c.caseNumber}
                  </div>
                </div>
              ))
            ) : (
              <div style={{fontSize:12,color:"#059669"}}>
                ✓ No urgent cases
              </div>
            )}
          </div>

          {/* Cases by Status */}
          <div className="card" style={{padding:18}}>
            <h3 style={{fontSize:13,fontWeight:700,marginBottom:10}}>
              Cases by Status
            </h3>

            {data.casesByStatus &&
            Object.keys(data.casesByStatus).length ? (
              Object.entries(data.casesByStatus).map(([k,v])=>(
                <div
                  key={k}
                  style={{
                    display:"flex",
                    justifyContent:"space-between",
                    padding:"5px 0"
                  }}
                >
                  <span>{k.replace(/_/g," ")}</span>
                  <b>{v}</b>
                </div>
              ))
            ) : (
              <div>No data yet</div>
            )}
          </div>

        </div>
      </div>
    </Layout>
  );
}

/* Admin Dashboard — GET /dashboard/admin → ApiResponse<AdminDashboard> */
function AdminDash(){
  const api=useApi();const{go}=useNav();
  const{data,loading}=useData(()=>api("/dashboard/admin"));
  if(loading)return<Layout><div style={{display:"flex",justifyContent:"center",padding:80}}><Spin size={36}/></div></Layout>;
  return(<Layout>
    <PageTitle title="Admin Dashboard" sub="System-wide analytics and management"/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12,marginBottom:20}}>
      <StatCard icon="cases" label="Total Cases" value={data?.totalCases} color="#0B1437"/>
      <StatCard icon="clock" label="Active" value={data?.activeCases} color="#2563EB"/>
      <StatCard icon="check" label="Disposed" value={data?.disposedCases} color="#059669"/>
      <StatCard icon="msg" label="ODR Settled" value={data?.odrSettledCases} color="#7C3AED"/>
      <StatCard icon="zap" label="Triage Today" value={data?.triageRequestsToday} color="#E07800"/>
      <StatCard icon="alert" label="Abuse Flags" value={data?.totalAdjournmentAbuses} color="#DC2626"/>
      <StatCard icon="users" label="Total Users" value={data?.totalUsers} color="#0B1437"/>
      <StatCard icon="shield" label="ODR Reduction" value={data?.caseReductionPercentage!=null?`${Number(data.caseReductionPercentage).toFixed(1)}%`:"0%"} color="#059669"/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <div className="card" style={{padding:18}}>
        <h3 style={{fontSize:14,fontWeight:700,marginBottom:13}}>Cases by Type</h3>
        {data?.casesByType&&Object.keys(data.casesByType).length?Object.entries(data.casesByType).slice(0,8).map(([t,n])=><div key={t} style={{marginBottom:8}}><div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:3}}><span style={{fontWeight:600}}>{t.replace(/_/g," ")}</span><span style={{color:"#6B7280"}}>{n}</span></div><div style={{height:4,background:"#F3F4F6",borderRadius:2}}><div style={{height:"100%",background:"#0B1437",borderRadius:2,width:`${Math.min(100,(Number(n)/(data?.totalCases||1))*100*5)}%`,transition:"width .5s"}}/></div></div>):<div style={{fontSize:13,color:"#9CA3AF"}}>No data yet</div>}
      </div>
      <div className="card" style={{padding:18}}>
        <h3 style={{fontSize:14,fontWeight:700,marginBottom:13}}>Cases by Status</h3>
        {data?.casesByStatus&&Object.keys(data.casesByStatus).length?Object.entries(data.casesByStatus).map(([s,n])=><div key={s} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:"1px solid #F3F4F6"}}><StatusBadge status={s}/><span style={{fontSize:14,fontWeight:800,color:"#0B1437"}}>{n}</span></div>):<div style={{fontSize:13,color:"#9CA3AF"}}>No data yet</div>}
      </div>
    </div>
  </Layout>);
}

/* All Cases (Admin) — GET /cases?size=100 → ApiResponse<Page<CaseResponse>> */
function AllCases(){
  const api=useApi();const{go}=useNav();const[q,setQ]=useState("");const[sf,setSf]=useState("");
  // const{data,loading}=useData(()=>api(`/cases?${sf?`status=${sf}&`:""}size=100&page=0`));
  const{data,loading}=useData(()=>api(`/cases?${sf?`status=${sf}&`:""}size=100&page=0`),[sf]);
  const cases=(data?.content||[]).filter(c=>!q||(c.title||"").toLowerCase().includes(q.toLowerCase())||(c.caseNumber||"").toLowerCase().includes(q.toLowerCase()));
  return(<Layout>
    <PageTitle title="All Cases" sub={`${cases.length} cases`}/>
    <div style={{display:"flex",gap:10,marginBottom:13,flexWrap:"wrap"}}>
      <div style={{position:"relative"}}><Icon n="search" size={14} color="#9CA3AF" style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)"}}/><input className="inp" placeholder="Search…" value={q} onChange={e=>setQ(e.target.value)} style={{paddingLeft:32,width:220}}/></div>
      <select className="sel" value={sf} onChange={e=>setSf(e.target.value)} style={{width:185}}><option value="">All Statuses</option>{["TRIAGE","FILED","HEARING_SCHEDULED","ADJOURNED","ODR_IN_PROGRESS","ODR_SETTLED","DISPOSED","CLOSED"].map(s=><option key={s}>{s}</option>)}</select>
    </div>
    {loading?<div style={{display:"flex",justifyContent:"center",padding:60}}><Spin size={32}/></div>:(
      <div className="table-wrap"><table>
        <thead><tr><th>Case No.</th><th>Title</th><th>Type</th><th>Status</th><th>Priority</th><th>Petitioner</th><th>Judge</th><th>Hearing</th><th></th></tr></thead>
        <tbody>{cases.length?cases.map(c=><tr key={c.id} style={{cursor:"pointer"}} onClick={()=>go("case-detail",{caseId:c.id})}><td style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:"#2563EB"}}>{c.caseNumber}</td><td style={{fontSize:12,fontWeight:600,maxWidth:150}}>{(c.title||"").slice(0,36)}</td><td><span className="badge b-blue" style={{fontSize:10}}>{(c.caseType||"").replace(/_/g," ")}</span></td><td><StatusBadge status={c.caseStatus}/></td><td><PriorityBadge level={c.priorityLevel}/></td><td style={{fontSize:11}}>{c.petitioner?.fullName||"—"}</td><td style={{fontSize:11}}>{c.assignedJudge?.fullName||<span style={{color:"#D97706"}}>Unassigned</span>}</td><td style={{fontSize:11}}>{c.nextHearingDate||"—"}</td><td><button className="btn btn-ghost btn-sm" onClick={e=>{e.stopPropagation();go("case-detail",{caseId:c.id});}}><Icon n="eye" size={13}/></button></td></tr>):<tr><td colSpan={9}><div className="empty" style={{padding:32}}><Icon n="cases" size={34}/><h3>No cases found</h3></div></td></tr>}</tbody>
      </table></div>
    )}
  </Layout>);
}

/* =========================================================
   ADMIN DASHBOARD
   GET /dashboard/admin → ApiResponse<AdminDashboard>
========================================================= */
// function AdminDash() {
//   const api = useApi();
//   const { data, loading } = useData(() => api("/dashboard/admin"));

//   /* unwrap ApiResponse */
//   const dash = data?.data || {};

//   if (loading) {
//     return (
//       <Layout>
//         <div style={{ display: "flex", justifyContent: "center", padding: 80 }}>
//           <Spin size={36} />
//         </div>
//       </Layout>
//     );
//   }

//   return (
//     <Layout>
//       <PageTitle
//         title="Admin Dashboard"
//         sub="System-wide analytics and management"
//       />

//       {/* Top Cards */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
//           gap: 12,
//           marginBottom: 20,
//         }}
//       >
//         <StatCard icon="cases" label="Total Cases" value={dash.totalCases || 0} color="#0B1437" />
//         <StatCard icon="clock" label="Active" value={dash.activeCases || 0} color="#2563EB" />
//         <StatCard icon="check" label="Disposed" value={dash.disposedCases || 0} color="#059669" />
//         <StatCard icon="msg" label="ODR Settled" value={dash.odrSettledCases || 0} color="#7C3AED" />
//         <StatCard icon="zap" label="Triage Today" value={dash.triageRequestsToday || 0} color="#E07800" />
//         <StatCard icon="alert" label="Abuse Flags" value={dash.totalAdjournmentAbuses || 0} color="#DC2626" />
//         <StatCard icon="users" label="Total Users" value={dash.totalUsers || 0} color="#0B1437" />

//         <StatCard
//           icon="shield"
//           label="ODR Reduction"
//           value={
//             dash.caseReductionPercentage != null
//               ? `${Number(dash.caseReductionPercentage).toFixed(1)}%`
//               : "0%"
//           }
//           color="#059669"
//         />
//       </div>

//       {/* Charts */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "1fr 1fr",
//           gap: 16,
//         }}
//       >
//         {/* Cases by Type */}
//         <div className="card" style={{ padding: 18 }}>
//           <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 13 }}>
//             Cases by Type
//           </h3>

//           {dash.casesByType &&
//           Object.keys(dash.casesByType).length > 0 ? (
//             Object.entries(dash.casesByType)
//               .slice(0, 8)
//               .map(([type, count]) => (
//                 <div key={type} style={{ marginBottom: 10 }}>
//                   <div
//                     style={{
//                       display: "flex",
//                       justifyContent: "space-between",
//                       fontSize: 12,
//                       marginBottom: 4,
//                     }}
//                   >
//                     <span style={{ fontWeight: 600 }}>
//                       {type.replace(/_/g, " ")}
//                     </span>
//                     <span style={{ color: "#6B7280" }}>{count}</span>
//                   </div>

//                   <div
//                     style={{
//                       height: 4,
//                       background: "#F3F4F6",
//                       borderRadius: 2,
//                     }}
//                   >
//                     <div
//                       style={{
//                         height: "100%",
//                         background: "#0B1437",
//                         borderRadius: 2,
//                         width: `${Math.min(
//                           100,
//                           (Number(count) / (dash.totalCases || 1)) * 100
//                         )}%`,
//                         transition: "width .4s",
//                       }}
//                     />
//                   </div>
//                 </div>
//               ))
//           ) : (
//             <div style={{ fontSize: 13, color: "#9CA3AF" }}>
//               No data yet
//             </div>
//           )}
//         </div>

//         {/* Cases by Status */}
//         <div className="card" style={{ padding: 18 }}>
//           <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 13 }}>
//             Cases by Status
//           </h3>

//           {dash.casesByStatus &&
//           Object.keys(dash.casesByStatus).length > 0 ? (
//             Object.entries(dash.casesByStatus).map(([status, count]) => (
//               <div
//                 key={status}
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                   padding: "8px 0",
//                   borderBottom: "1px solid #F3F4F6",
//                 }}
//               >
//                 <StatusBadge status={status} />
//                 <span
//                   style={{
//                     fontSize: 14,
//                     fontWeight: 800,
//                     color: "#0B1437",
//                   }}
//                 >
//                   {count}
//                 </span>
//               </div>
//             ))
//           ) : (
//             <div style={{ fontSize: 13, color: "#9CA3AF" }}>
//               No data yet
//             </div>
//           )}
//         </div>
//       </div>
//     </Layout>
//   );
// }

// /* =========================================================
//    ALL CASES (ADMIN)
//    GET /cases?size=100&page=0 → ApiResponse<Page<Case>>
// ========================================================= */
// function AllCases() {
//   const api = useApi();
//   const { go } = useNav();

//   const [q, setQ] = useState("");
//   const [sf, setSf] = useState("");

//   const { data, loading } = useData(
//     () => api(`/cases?${sf ? `status=${sf}&` : ""}size=100&page=0`),
//     [sf]
//   );
//   console.log(data)

//   /* unwrap ApiResponse<Page> */
//   const pageData = data || {};
//   const rawCases = pageData.content || [];

//   const cases = rawCases.filter((c) => {
//     const text = q.toLowerCase();

//     return (
//       !q ||
//       (c.title || "").toLowerCase().includes(text) ||
//       (c.caseNumber || "").toLowerCase().includes(text)
//     );
//   });

//   return (
//     <Layout>
//       <PageTitle title="All Cases" sub={`${cases.length} cases`} />

//       {/* Search + Filter */}
//       <div
//         style={{
//           display: "flex",
//           gap: 10,
//           marginBottom: 13,
//           flexWrap: "wrap",
//         }}
//       >
//         <div style={{ position: "relative" }}>
//           <Icon
//             n="search"
//             size={14}
//             color="#9CA3AF"
//             style={{
//               position: "absolute",
//               left: 10,
//               top: "50%",
//               transform: "translateY(-50%)",
//             }}
//           />

//           <input
//             className="inp"
//             placeholder="Search..."
//             value={q}
//             onChange={(e) => setQ(e.target.value)}
//             style={{ paddingLeft: 32, width: 220 }}
//           />
//         </div>

//         <select
//           className="sel"
//           value={sf}
//           onChange={(e) => setSf(e.target.value)}
//           style={{ width: 190 }}
//         >
//           <option value="">All Statuses</option>

//           {[
//             "TRIAGE",
//             "FILED",
//             "HEARING_SCHEDULED",
//             "ADJOURNED",
//             "ODR_IN_PROGRESS",
//             "ODR_SETTLED",
//             "DISPOSED",
//             "CLOSED",
//           ].map((s) => (
//             <option key={s} value={s}>
//               {s}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Table */}
//       {loading ? (
//         <div style={{ display: "flex", justifyContent: "center", padding: 60 }}>
//           <Spin size={32} />
//         </div>
//       ) : (
//         <div className="table-wrap">
//           <table>
//             <thead>
//               <tr>
//                 <th>Case No.</th>
//                 <th>Title</th>
//                 <th>Type</th>
//                 <th>Status</th>
//                 <th>Priority</th>
//                 <th>Petitioner</th>
//                 <th>Judge</th>
//                 <th>Hearing</th>
//                 <th></th>
//               </tr>
//             </thead>

//             <tbody>
//               {cases.length > 0 ? (
//                 cases.map((c) => (
//                   <tr
//                     key={c.id}
//                     style={{ cursor: "pointer" }}
//                     onClick={() =>
//                       go("case-detail", { caseId: c.id })
//                     }
//                   >
//                     <td
//                       style={{
//                         fontFamily: "'DM Mono', monospace",
//                         fontSize: 11,
//                         color: "#2563EB",
//                       }}
//                     >
//                       {c.caseNumber}
//                     </td>

//                     <td
//                       style={{
//                         fontSize: 12,
//                         fontWeight: 600,
//                         maxWidth: 160,
//                       }}
//                     >
//                       {(c.title || "").slice(0, 40)}
//                     </td>

//                     <td>
//                       <span
//                         className="badge b-blue"
//                         style={{ fontSize: 10 }}
//                       >
//                         {(c.caseType || "").replace(/_/g, " ")}
//                       </span>
//                     </td>

//                     <td>
//                       <StatusBadge status={c.caseStatus} />
//                     </td>

//                     <td>
//                       <PriorityBadge level={c.priorityLevel} />
//                     </td>

//                     <td style={{ fontSize: 11 }}>
//                       {c.petitioner?.fullName || "—"}
//                     </td>

//                     <td style={{ fontSize: 11 }}>
//                       {c.assignedJudge?.fullName || (
//                         <span style={{ color: "#D97706" }}>
//                           Unassigned
//                         </span>
//                       )}
//                     </td>

//                     <td style={{ fontSize: 11 }}>
//                       {c.nextHearingDate || "—"}
//                     </td>

//                     <td>
//                       <button
//                         className="btn btn-ghost btn-sm"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           go("case-detail", { caseId: c.id });
//                         }}
//                       >
//                         <Icon n="eye" size={13} />
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={9}>
//                     <div
//                       className="empty"
//                       style={{ padding: 32 }}
//                     >
//                       <Icon n="cases" size={34} />
//                       <h3>No cases found</h3>
//                     </div>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </Layout>
//   );
// }

/* Mediator Dashboard — GET /odr/mediator/sessions → ApiResponse<Page<OdrSessionResponse>> */
// function MediatorDash(){
//   const api=useApi();const{user}=useAuth();const{go}=useNav();
//   const{data,loading}=useData(()=>api("/odr/mediator/sessions?size=100&page=0"));
//   const sessions=data?.content||[];
//   const active=sessions.filter(s=>["INITIATED","IN_PROGRESS","AWAITING_CONFIRMATION"].includes(s.status));
//   const settled=sessions.filter(s=>s.status==="SETTLED");
function MediatorDash(){
  const api = useApi();
  const {user} = useAuth();
  const {go} = useNav();

  const {data,loading,error} = useData(
    ()=>api("/odr/mediator/sessions?size=100&page=0")
  );

  console.log("Mediator data =", data);

  const page = data || {};
  const sessions = Array.isArray(page.content) ? page.content : [];
  const total = Number(page.totalElements || sessions.length || 0);

  const active = sessions.filter(s =>
    ["INITIATED","IN_PROGRESS","AWAITING_CONFIRMATION"].includes(s.status)
  );

  const settled = sessions.filter(s => s.status === "SETTLED");
  return(<Layout>
    <PageTitle title="Mediator Dashboard" sub={user?.fullName}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20}}>
      <StatCard icon="msg" label="Active Sessions" value={active.length} color="#2563EB"/>
      <StatCard icon="check" label="Settled" value={settled.length} color="#059669"/>
      <StatCard icon="cases" label="Total Assigned" value={sessions.length} color="#0B1437"/>
    </div>
    {loading?<div style={{display:"flex",justifyContent:"center",padding:40}}><Spin size={32}/></div>:(
      <div className="card" style={{padding:18}}>
        <h3 style={{fontSize:14,fontWeight:700,marginBottom:13}}>My ODR Sessions</h3>
        <div className="table-wrap"><table>
          <thead><tr><th>Case No.</th><th>Type</th><th>Status</th><th>Agreement</th><th>Next Session</th><th>Action</th></tr></thead>
          <tbody>{sessions.length?sessions.map(s=><tr key={s.id}><td style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:"#2563EB"}}>{s.caseNumber}</td><td><span className="badge b-blue">{s.sessionType}</span></td><td><span className={`badge ${s.status==="SETTLED"?"b-green":s.status==="FAILED"?"b-red":"b-orange"}`}>{s.status}</span></td><td style={{fontSize:12}}>P1:{s.partyOneAgreed?"✅":"❌"} P2:{s.partyTwoAgreed?"✅":"❌"}</td><td style={{fontSize:11}}>{s.nextSessionAt?new Date(s.nextSessionAt).toLocaleDateString():"—"}</td><td><button className="btn btn-ghost btn-sm" onClick={()=>go("odr-detail",{sessionId:s.id,caseId:s.caseId})}><Icon n="eye" size={13}/> Manage</button></td></tr>):<tr><td colSpan={6}><div className="empty" style={{padding:28}}><p>No sessions assigned yet</p></div></td></tr>}</tbody>
        </table></div>
      </div>
    )}
  </Layout>);
}

/* ODR Detail — GET /odr/case/{caseId} → ApiResponse<OdrSessionResponse> */
function OdrDetail(){
  const api=useApi();const toast=useToast();const{getParams}=useNav();
  const{sessionId,caseId}=getParams();
  const[form,setForm]=useState({status:"",sessionNotes:"",settlementTerms:"",nextSessionAt:""});
const{data:raw,loading,error,reload}=useData(()=>caseId?api(`/odr/case/${caseId}`):Promise.resolve(null),[caseId]); const s = raw?.data || raw; useEffect(()=>{if(s)setForm({status:s.status||"",sessionNotes:s.sessionNotes||"",settlementTerms:s.settlementTerms||"",nextSessionAt:s.nextSessionAt?.slice(0,16)||""});},[s?.id]);// eslint-disable-line
  const save=()=>{if(!s)return;api(`/odr/session/${s.id}`,{method:"PUT",body:JSON.stringify({status:form.status,sessionNotes:form.sessionNotes,settlementTerms:form.settlementTerms,nextSessionAt:form.nextSessionAt||undefined})}).then(()=>{toast("Session updated","success");reload();}).catch(e=>toast(e.message,"error"));};
  if(!caseId&&!sessionId)return<Layout><div className="empty card" style={{padding:60,margin:20}}><h3>No session selected</h3></div></Layout>;
  if(loading)return<Layout><div style={{display:"flex",justifyContent:"center",padding:80}}><Spin size={36}/></div></Layout>;
  if(!s)return<Layout><div className="empty card" style={{padding:60,margin:20}}><h3>Session not found</h3></div></Layout>;
  return(<Layout>
    <PageTitle title="ODR Session Management" sub={`Case: ${s.caseNumber}`}/>
    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        <div className="card" style={{padding:18}}>
          <h3 style={{fontSize:13,fontWeight:700,marginBottom:13}}>Session Info</h3>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
            {[["Type",s.sessionType],["Status",s.status],["Started",s.startedAt?.split("T")[0]||"—"],["Ended",s.endedAt?.split("T")[0]||"—"]].map(([l,v])=><div key={l} style={{padding:11,background:"#F7F6F2",borderRadius:8}}><div style={{fontSize:10,color:"#9CA3AF",fontWeight:700,textTransform:"uppercase"}}>{l}</div><div style={{fontSize:13,fontWeight:700,color:"#0B1437",marginTop:3}}>{v}</div></div>)}
          </div>
          {s.sessionLink&&<div style={{padding:11,background:"#EFF6FF",borderRadius:8}}><div style={{fontSize:11,fontWeight:700,color:"#2563EB",marginBottom:3}}>Session Link</div><a href={s.sessionLink} target="_blank" rel="noreferrer" style={{fontSize:12,color:"#2563EB",wordBreak:"break-all"}}>{s.sessionLink}</a></div>}
        </div>
        <div className="card" style={{padding:18}}>
          <h3 style={{fontSize:13,fontWeight:700,marginBottom:13}}>Update Session</h3>
          <Field label="Status"><select className="sel" value={form.status} onChange={e=>setForm(p=>({...p,status:e.target.value}))}>{["INITIATED","IN_PROGRESS","AWAITING_CONFIRMATION","SETTLED","FAILED","ESCALATED_TO_COURT"].map(ss=><option key={ss}>{ss}</option>)}</select></Field>
          <Field label="Session Notes"><textarea className="inp" rows={3} value={form.sessionNotes} onChange={e=>setForm(p=>({...p,sessionNotes:e.target.value}))} placeholder="Notes from this session…"/></Field>
          <Field label="Settlement Terms"><textarea className="inp" rows={3} value={form.settlementTerms} onChange={e=>setForm(p=>({...p,settlementTerms:e.target.value}))} placeholder="Terms both parties agreed upon…"/></Field>
          <Field label="Next Session Date/Time"><input className="inp" type="datetime-local" value={form.nextSessionAt} onChange={e=>setForm(p=>({...p,nextSessionAt:e.target.value}))}/></Field>
          <button className="btn btn-navy" onClick={save}><Icon n="check" size={13}/> Save Changes</button>
        </div>
      </div>
      <div className="card" style={{padding:18,height:"fit-content"}}>
        <h3 style={{fontSize:13,fontWeight:700,marginBottom:13}}>Party Agreement</h3>
        {[["Party 1 (Petitioner)",s.partyOneAgreed],["Party 2 (Respondent)",s.partyTwoAgreed]].map(([l,agreed])=><div key={l} style={{padding:12,background:agreed?"#ECFDF5":"#F9FAFB",borderRadius:9,border:`1px solid ${agreed?"#6EE7B7":"#E5E7EB"}`,marginBottom:9}}><div style={{fontWeight:600,color:agreed?"#059669":"#374151",fontSize:13}}>{agreed?"✅":"⬜"} {l}</div><div style={{fontSize:11,color:"#9CA3AF",marginTop:3}}>{agreed?"Has agreed to terms":"Awaiting agreement"}</div></div>)}
        {s.partyOneAgreed&&s.partyTwoAgreed&&<div style={{padding:14,background:"#ECFDF5",borderRadius:9,border:"2px solid #059669",textAlign:"center"}}><div style={{fontSize:24}}>🎉</div><div style={{fontWeight:700,color:"#059669",marginTop:4}}>CASE SETTLED!</div></div>}
      </div>
    </div>
  </Layout>);
}

/* Notifications — GET /notifications → ApiResponse<Page<NotificationResponse>> */
function Notifs(){
  const api=useApi();const toast=useToast();
  const{data,loading,reload}=useData(()=>api("/notifications?size=100&page=0"));
  const notifs=data?.content||[];
  const markRead=id=>{api(`/notifications/${id}/read`,{method:"PUT"}).catch(()=>{});reload();};
  const markAll=()=>{api("/notifications/read-all",{method:"PUT"}).catch(()=>{});toast("All marked as read","success");reload();};
  const typeIcon={CASE_UPDATE:"cases",HEARING_REMINDER:"cal",ADJOURNMENT_ALERT:"alert",ODR_INVITATION:"msg",SETTLEMENT_READY:"check",DOCUMENT_UPLOAD:"folder",JUDGMENT_AVAILABLE:"award",SYSTEM_ALERT:"info"};
  return(<Layout>
    <PageTitle title="Notifications" sub={`${notifs.filter(n=>!n.isRead).length} unread`} right={[<button key="m" className="btn btn-outline btn-sm" onClick={markAll}><Icon n="check" size={13}/> Mark All Read</button>]}/>
    {loading?<div style={{display:"flex",justifyContent:"center",padding:60}}><Spin size={32}/></div>:(
      <div style={{display:"flex",flexDirection:"column",gap:7}}>
        {notifs.length?notifs.map(n=><div key={n.id} className="card" style={{padding:14,display:"flex",alignItems:"flex-start",gap:12,opacity:n.isRead?.8:1,cursor:"pointer",borderLeft:`3px solid ${n.isRead?"#E5E7EB":"#2563EB"}`}} onClick={()=>markRead(n.id)}>
          <div style={{width:34,height:34,borderRadius:8,background:n.isRead?"#F3F4F6":"#EFF6FF",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon n={typeIcon[n.notificationType]||"bell"} size={16} color={n.isRead?"#9CA3AF":"#2563EB"}/></div>
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:n.isRead?500:700,color:"#0B1437"}}>{n.title}</div><div style={{fontSize:12,color:"#6B7280",marginTop:2,lineHeight:1.5}}>{n.message}</div><div style={{fontSize:10,color:"#9CA3AF",marginTop:4}}>{n.createdAt?.replace("T"," ").split(".")[0]}</div></div>
          {!n.isRead&&<div style={{width:7,height:7,borderRadius:"50%",background:"#2563EB",flexShrink:0,marginTop:4}}/>}
        </div>):<div className="empty card" style={{padding:60}}><Icon n="bell" size={44}/><h3>No notifications</h3><p>You\'re all caught up!</p></div>}
      </div>
    )}
  </Layout>);
}

/* Profile — GET /users/me → ApiResponse<UserProfile> */
function Profile(){
  const api=useApi();const toast=useToast();
  const{data:profile,loading,reload}=useData(()=>api("/users/me"));
  const[editing,setEditing]=useState(false);
  const[form,setForm]=useState({fullName:"",phoneNumber:"",email:""});
  useEffect(()=>{if(profile)setForm({fullName:profile.fullName||"",phoneNumber:profile.phoneNumber||"",email:profile.email||""});},[profile?.id]);// eslint-disable-line
  const save=()=>{api("/users/me",{method:"PUT",body:JSON.stringify(form)}).then(()=>{toast("Profile updated","success");setEditing(false);reload();}).catch(e=>toast(e.message,"error"));};
  if(loading)return<Layout><div style={{display:"flex",justifyContent:"center",padding:80}}><Spin size={36}/></div></Layout>;
  return(<Layout>
    <PageTitle title="My Profile"/>
    <div style={{maxWidth:480}}>
      <div className="card" style={{padding:28}}>
        <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:24}}>
          <div style={{width:64,height:64,borderRadius:16,background:"linear-gradient(135deg,#0B1437,#FF9933)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:700,color:"#fff"}}>{(profile?.fullName||profile?.username||"U")[0].toUpperCase()}</div>
          <div><h2 style={{fontSize:18,fontWeight:700,color:"#0B1437"}}>{profile?.fullName}</h2><span className="badge b-navy" style={{marginTop:6,display:"inline-flex"}}>{profile?.role}</span></div>
        </div>
        {editing?(<div>
          <Field label="Full Name"><input className="inp" value={form.fullName} onChange={e=>setForm(p=>({...p,fullName:e.target.value}))}/></Field>
          <Field label="Phone"><input className="inp" value={form.phoneNumber} onChange={e=>setForm(p=>({...p,phoneNumber:e.target.value}))}/></Field>
          <Field label="Email"><input className="inp" type="email" value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))}/></Field>
          <div style={{display:"flex",gap:9}}><button className="btn btn-navy" onClick={save}><Icon n="check" size={13}/> Save</button><button className="btn btn-outline" onClick={()=>setEditing(false)}>Cancel</button></div>
        </div>):(<div>
          {[["Username",profile?.username],["Email",profile?.email],["Phone",profile?.phoneNumber||"—"],["Member Since",profile?.createdAt?.split("T")[0]],...(profile?.barRegistrationNumber?[["Bar Reg. No.",profile.barRegistrationNumber]]:[])].map(([l,v])=><div key={l} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid #F3F4F6"}}><span style={{fontSize:13,color:"#6B7280",fontWeight:500}}>{l}</span><span style={{fontSize:13,fontWeight:600}}>{v}</span></div>)}
          <button className="btn btn-navy" style={{marginTop:16}} onClick={()=>setEditing(true)}><Icon n="edit" size={13}/> Edit Profile</button>
        </div>)}
      </div>
    </div>
  </Layout>);
}

/* Users (Admin) */
function Users(){
  const api=useApi();
  const{data:mediators,loading:l1}=useData(()=>api("/users/mediators"));
  const{data:judges,loading:l2}=useData(()=>api("/users/judges"));
  const m=Array.isArray(mediators)?mediators:[];const j=Array.isArray(judges)?judges:[];
  if(l1||l2)return<Layout><div style={{display:"flex",justifyContent:"center",padding:80}}><Spin size={36}/></div></Layout>;
  return(<Layout>
    <PageTitle title="Users" sub="Platform users by role"/>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
      {[[j,"Judges","#D97706"],[m,"Mediators","#059669"]].map(([list,title,color])=><div key={title} className="card" style={{padding:18}}>
        <h3 style={{fontSize:14,fontWeight:700,marginBottom:12}}>{title} ({list.length})</h3>
        {list.map(u=><div key={u.id} style={{padding:"8px 0",borderBottom:"1px solid #F3F4F6",display:"flex",justifyContent:"space-between",alignItems:"center"}}><div><div style={{fontSize:13,fontWeight:600}}>{u.fullName}</div><div style={{fontSize:11,color:"#9CA3AF"}}>{u.email}</div></div><span className="badge" style={{background:color+"1a",color}}>{u.role}</span></div>)}
        {list.length===0&&<div style={{fontSize:13,color:"#9CA3AF"}}>No {title.toLowerCase()} registered yet.</div>}
      </div>)}
    </div>
  </Layout>);
}

/* Adj List */
function AdjList(){
  const api=useApi();const{go}=useNav();
  const{data,loading}=useData(()=>api("/cases/my?size=100&page=0"));
  const cases=data?.content||[];
  return(<Layout>
    <PageTitle title="Adjournments" sub="Manage adjournments for your cases"/>
    {loading?<div style={{display:"flex",justifyContent:"center",padding:60}}><Spin size={32}/></div>:(
      <div style={{display:"flex",flexDirection:"column",gap:11}}>
        {cases.length?cases.map(c=><div key={c.id} className="card" style={{padding:16,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div><div style={{fontSize:13,fontWeight:700,color:"#0B1437"}}>{c.title}</div><div style={{fontSize:11,color:"#9CA3AF",marginTop:2,fontFamily:"'DM Mono',monospace"}}>{c.caseNumber} · Adj: <span style={{color:(c.adjournmentCount||0)>=(c.maxAdjournments||3)?"#DC2626":"#374151",fontWeight:700}}>{c.adjournmentCount||0}/{c.maxAdjournments||3}</span></div></div>
          <button className="btn btn-outline btn-sm" onClick={()=>go("case-detail",{caseId:c.id})}><Icon n="cal" size={13}/> Manage</button>
        </div>):<div className="empty card" style={{padding:48}}><Icon n="cases" size={36}/><h3>No cases found</h3></div>}
      </div>
    )}
  </Layout>);
}

/* ODR Sessions List */
function OdrSessions(){
  const api=useApi();const{go}=useNav();
  const{data,loading}=useData(()=>api("/cases/my?size=100&page=0"));
  const cases=(data?.content||[]).filter(c=>c.caseStatus?.includes("ODR"));
  return(<Layout>
    <PageTitle title="ODR Sessions" sub="Your Online Dispute Resolution cases"/>
    {loading?<div style={{display:"flex",justifyContent:"center",padding:60}}><Spin size={32}/></div>:(
      <div className="table-wrap"><table>
        <thead><tr><th>Case No.</th><th>Title</th><th>Status</th><th></th></tr></thead>
        <tbody>{cases.length?cases.map(c=><tr key={c.id}><td style={{fontFamily:"'DM Mono',monospace",fontSize:11,color:"#2563EB"}}>{c.caseNumber}</td><td style={{fontSize:13,fontWeight:600}}>{c.title}</td><td><StatusBadge status={c.caseStatus}/></td><td><button className="btn btn-ghost btn-sm" onClick={()=>go("case-detail",{caseId:c.id})}><Icon n="eye" size={13}/> View</button></td></tr>):<tr><td colSpan={4}><div className="empty" style={{padding:28}}><p>No ODR sessions</p></div></td></tr>}</tbody>
      </table></div>
    )}
  </Layout>);
}

/* ══════════════════════════════════════════════════════
   ROUTER
══════════════════════════════════════════════════════ */
const PROTECTED=new Set(["dash","my-cases","file-case","case-detail","j-dash","cause-list","j-cases","a-dash","all-cases","m-dash","odr-sessions","odr-detail","flagged","notifs","profile","users","adj-list"]);

function Router(){
  const{page}=useNav();const{isOk,user}=useAuth();
  if(PROTECTED.has(page)&&!isOk)return<Login/>;
  /* Smart dashboard redirect */
  if((page==="dash"||page==="land")&&isOk){
    if(user?.role==="JUDGE")return<JudgeDash/>;
    if(user?.role==="ADMIN"||user?.role==="COURT_STAFF")return<AdminDash/>;
    if(user?.role==="MEDIATOR")return<MediatorDash/>;
    return<CitizenDash/>;
  }
  switch(page){
    case"land":return<Landing/>;
    case"login":return<Login/>;
    case"register":return<Register/>;
    case"triage":return<Triage/>;
    case"j-dash":return<JudgeDash/>;
    case"a-dash":return<AdminDash/>;
    case"m-dash":return<MediatorDash/>;
    case"my-cases":return<MyCases/>;
    case"all-cases":return<AllCases/>;
    case"j-cases":return<JCases/>;
    case"file-case":return<FileCase/>;
    case"case-detail":return<CaseDetail/>;
    case"cause-list":return<CauseList/>;
    case"flagged":return<Flagged/>;
    case"notifs":return<Notifs/>;
    case"profile":return<Profile/>;
    case"odr-sessions":return<OdrSessions/>;
    case"odr-detail":return<OdrDetail/>;
    case"users":return<Users/>;
    case"adj-list":return<AdjList/>;
    default:return<Landing/>;
  }
}

export default function App(){
  return(
    <NavProvider>
      <AuthProvider>
        <ToastProvider>
          <Styles/>
          <Router/>
        </ToastProvider>
      </AuthProvider>
    </NavProvider>
  );
}