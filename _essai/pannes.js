// pannes.js <cours> : on casse une chose à la fois dans une copie du dépôt, et l'on attend le bon message. Les pannes sont dans <dossier>/pannes.json : [nom, fichier, de, vers, épisode, attendu]
const fs=require("fs"),path=require("path"),{spawnSync}=require("child_process"); const [COURS,LISTE]=process.argv.slice(2),R=process.env.R||"/home/claude/formation",C="/tmp/pannes-"+COURS;
fs.rmSync(C,{recursive:true,force:true}); for(const d of ["_outils",COURS]) fs.cpSync(path.join(R,d),path.join(C,d),{recursive:true}); for(const f of fs.readdirSync(R)) if(/\.(js|css|md|html)$/.test(f)) fs.copyFileSync(path.join(R,f),path.join(C,f));
let bons=0,mauvais=0;
for(const [nom,fichier,de,vers,ep,attendu="n'a pas l'effet annoncé"] of require(LISTE)){ const f=fichier||COURS+"/jeu"+ep+".js",p=path.join(C,f),avant=fs.readFileSync(p,"utf8"); if(!avant.includes(de)){ console.log("✗ motif absent : "+nom); mauvais++; continue; }
 fs.writeFileSync(p,avant.replace(de,()=>vers)); const r=spawnSync("node",["_verify_jeu.js",COURS+"/jeu"+ep+".js"],{cwd:C,encoding:"utf8",env:process.env}),dit=r.stdout+r.stderr,l=dit.split("\n").find(x=>x.includes(attendu)); fs.writeFileSync(p,avant); const ok=r.status!==0&&l; ok?bons++:mauvais++; console.log((ok?"✓ ":"✗ ")+nom+"\n      → "+(l||dit.slice(-400)).trim().slice(0,260)); }
console.log(bons+" vus en échec, "+mauvais+" à revoir");
