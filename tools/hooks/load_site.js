/* Loads a TNMWorld tree's data/*.js the way index.html does (same order, one shared global scope)
   and returns the data globals. Used by the site guard hooks. */
const fs=require('fs'),path=require('path'),vm=require('vm');
module.exports=function loadSite(root){
  const html=fs.existsSync(path.join(root,'index.html'))?fs.readFileSync(path.join(root,'index.html'),'utf8'):'';
  const order=[...html.matchAll(/<script src="((?:data\/[a-z0-9_]+)\.js)(?:\?v=[0-9a-f]+)?"><\/script>/g)].map(m=>m[1]);
  const dir=path.join(root,'data');const all=fs.existsSync(dir)?fs.readdirSync(dir).filter(f=>f.endsWith('.js')).map(f=>'data/'+f):[];
  const files=[...order.filter(f=>all.includes(f)),...all.filter(f=>!order.includes(f)).sort()];
  const noop=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':noop,apply:()=>noop,construct:()=>noop});
  const ctx=vm.createContext({console:{log(){},warn(){},error(){}},window:{},document:noop,localStorage:{getItem:()=>null,setItem(){}},location:{href:''},navigator:{},matchMedia:()=>({matches:false})});
  vm.runInContext("const P={}, E=[], ARTICLES={}, CONTRACTS={}, FINANCE={}, SITES={}, BANNER_SVG={};",ctx);
  const names=new Set(['P','E','ARTICLES','CONTRACTS','FINANCE','SITES','BANNER_SVG']),errors=[];
  for(const f of files){const src=fs.readFileSync(path.join(root,f),'utf8');
    for(const m of src.matchAll(/^(?:const|let|var)\s+([A-Z][A-Z0-9_]+)\b/gm))names.add(m[1]);
    try{vm.runInContext(src,ctx,{filename:f,timeout:20000});}catch(e){errors.push(`${f}: ${e.message}`);}}
  const G=vm.runInContext('({'+[...names].map(n=>`${n}:typeof ${n}!=='undefined'?${n}:undefined`).join(',')+'})',ctx);
  return {G,WD:G.WORLD_DATE||'9999-12-31',files,errors};
};
