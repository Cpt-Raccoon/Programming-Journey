// Ověří vzorová řešení všech lekcí (C++, Python, Git) proti serveru se skutečným g++, Pythonem a gitem.
// Kontroluje testy, povinné konstrukce (must) a že výchozí kód sám neprojde.
// Použití: node check-server.js [http://localhost:8080]
const KURZY=[['cpp',require('./lessons.js')],['python',require('./lessons-py.js')],['git',require('./lessons-git.js')]];
const base=(process.argv[2]||'http://localhost:8080').replace(/\/$/,'');
const norm=s=>s.replace(/\r/g,'').split('\n').map(l=>l.replace(/\s+$/,'')).join('\n').replace(/\n+$/,'');
let lang='cpp';
// U gitu se neporovnává výpis, ale výsledný stav složky (state).
const run=(code,input,l)=>fetch(base+'/api/run',{method:'POST',body:JSON.stringify({lang,code,input,setup:l.setup,check:l.check})}).then(r=>r.json()).then(r=>lang==='git'?{...r,log:r.out,out:r.state}:r);
(async()=>{let bad=0,n=0;const ids=new Set();
for(const [lg,C] of KURZY){lang=lg;for(const w of C)for(const l of w.lessons){
 if(ids.has(l.id)){bad++;console.log('DUPLICITNÍ ID',l.id);}ids.add(l.id);
 if(l.type==='quiz')continue;n++;
 for(const t of l.tests){const r=await run(l.solution,t.in,l);
  if(!r.ok||norm(r.out)!==norm(t.out)){bad++;console.log('FAIL',l.id,JSON.stringify(t.in),JSON.stringify(r.out),r.err||'',r.log||'');}}
 for(const m of (l.must||[])) if(!new RegExp(m).test(lang==='python'?l.solution.replace(/#.*$/gm,''):lang==='git'?l.solution.replace(/^\s*#.*$/gm,''):l.solution)){bad++;console.log('MUST',l.id,m);}
 let starterAll=true;
 for(const t of l.tests){const r=await run(l.starter,t.in,l);if(!r.ok||norm(r.out)!==norm(t.out)){starterAll=false;break;}}
 if(starterAll){bad++;console.log('VÝCHOZÍ KÓD UŽ PROJDE',l.id);}
}}
console.log('lessons',n,'bad',bad);process.exit(bad?1:0);})();
