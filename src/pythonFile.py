with open(r'G:\nyayAi_project\nyayai_frontend_code\src\App.js', 'r', encoding='utf-8') as f:
    s = f.read()


# import os
# print(os.path.exists(r'G:\nyayAi_project\nyayai_frontend_code\src\App.jsx'))

old = '''function useData(fn){
  const[data,setData]=useState(null);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState(null);
  const[tick,setTick]=useState(0);
  const reload=useCallback(()=>setTick(t=>t+1),[]);
  const ref=useRef(fn);
  ref.current=fn; /* always latest fn, no stale closure */
  useEffect(()=>{
    let alive=true;
    setLoading(true);setError(null);
    ref.current()
      .then(d=>{if(alive)setData(d);})
      .catch(e=>{if(alive)setError(e.message);})
      .finally(()=>{if(alive)setLoading(false);});
    return()=>{alive=false;};
  },[tick]);
  return{data,loading,error,reload};
}'''

new = '''function useData(fn,deps=[]){
  const[data,setData]=useState(null);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState(null);
  const[tick,setTick]=useState(0);
  const reload=useCallback(()=>setTick(t=>t+1),[]);
  const ref=useRef(fn);
  ref.current=fn; /* always latest fn, no stale closure */
  useEffect(()=>{
    let alive=true;
    setLoading(true);setError(null);setData(null);
    ref.current()
      .then(d=>{if(alive)setData(d);})
      .catch(e=>{if(alive){setError(e.message);setData(null);}})
      .finally(()=>{if(alive)setLoading(false);});
    return()=>{alive=false;};
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[tick,...deps]);
  return{data,loading,error,reload};
}'''
s = s.replace(old, new)
