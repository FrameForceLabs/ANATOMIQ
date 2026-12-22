(()=>{const D=JSON.parse(document.getElementById('D').textContent);const M=new Map(Object.entries(D));const subs=[];window.__calls=[];window.__M=M;
const ds=(p)=>({id:p.split('/')[1],exists:()=>M.has(p),data:()=>structuredClone(M.get(p))});
const q=(c,f=[],o=null,n=1e9)=>({where:(k,op,v)=>q(c,[...f,[k,v]],o,n),orderBy:(k)=>q(c,f,k,n),limit:m=>q(c,f,o,m),
 onSnapshot(cb){const run=()=>{let L=[...M.keys()].filter(p=>p.startsWith(c+'/')).filter(p=>f.every(([k,v])=>v.includes(M.get(p)[k])));if(o)L.sort((a,b)=>String(M.get(b)[o]).localeCompare(String(M.get(a)[o])));cb({metadata:{fromCache:false},docs:L.slice(0,n).map(ds)})};subs.push(run);setTimeout(run,30)},doc:id=>doc(c+'/'+id)});
const all=()=>subs.forEach(f=>f());window.__all=all;
const doc=p=>({get:async()=>ds(p),set:async d=>{M.set(p,structuredClone(d));all()},update:async d=>{M.set(p,{...M.get(p),...d});all()}});
window.claude={use:async n=>n==='db'?{collection:c=>q(c),doc}:n==='mcp'?{callTool:async(...a)=>{window.__calls.push(a);return{}}}:n==='downloads'?{save:async x=>window.__calls.push(['save',x.filename,x.data.size])}:null}})();
