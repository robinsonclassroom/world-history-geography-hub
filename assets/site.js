function show(){
const $ = s => document.querySelector(s);
const main=$("#content"); main.textContent=""; $("nav.top").textContent="";
function el(tag, text, cls){const e=document.createElement(tag); if(text)e.textContent=text; if(cls)e.className=cls; return e;}
function link(href, text, cls){const a=el("a",text,cls); a.href=href; return a;}
const forceCopy = u => u.replace(/(docs\.google\.com\/(?:document|spreadsheets|presentation)\/d\/[^\/?#]+).*$/,"$1/copy");
const aid = a => "a-"+a.key;
const h = location.hash.slice(1) || "home";
const current = ACTIVITIES.find(a=>aid(a)===h);
const kind = current?"activity":"home";
document.body.dataset.page=kind;
const unit = kind==="activity"?String(current.unit):null;
const unitsInUse = Object.keys(UNITS).filter(n=>ACTIVITIES.some(a=>String(a.unit)===n));
$("nav.top").append(link("#home","Home"));
for (const n of unitsInUse){const first=ACTIVITIES.find(x=>String(x.unit)===n); const a=link("#"+aid(first),UNITS[n]); if(n===unit) a.setAttribute("aria-current","true"); $("nav.top").append(a);}
const TYPES={read:"Read",watch:"Watch",map:"Maps and photos"};
const chip=t=>el("span",TYPES[t],"chip t-"+t);
function button(label,url,type,blank){const b=link(url,"","btn"); b.append(el("span",label,"ttl")); if(blank!==false){b.target="_blank"; b.rel="noopener";} if(type){b.classList.add("t-"+type); b.prepend(el("span",TYPES[type],"kind"));} return b;}
function card(a){
  const c=link("#"+aid(a),"","card");
  if(a.required){c.classList.add("req"); c.append(el("span","REQUIRED","badge"));}
  c.append(el("h3",a.title), el("div",a.about,"more"));
  return c;
}
function introBlock(i){
  if(!i) return;
  main.append(el("p",i.text,"intro"));
  if(i.qs){const q=el("ul","","qs"); i.qs.forEach(t=>q.append(el("li",t)));
    const box=el("div","","qbox"); box.append(el("strong","Questions to think about:"), q,
    el("p","Questions from the Utah Core State Standards for Social Studies, World History (Utah State Board of Education).","src")); main.append(box);}
}
if(kind==="home"){
  for (const n of unitsInUse){
    const hd=el("h2",UNITS[n]); main.append(hd);
    const grid=el("div","","grid"); if(String(nextUnit)===n) hd.id="up";
    ACTIVITIES.filter(a=>String(a.unit)===n).forEach(a=>{const c=card(a); if(String(nextUnit)===n) c.classList.add("up"); grid.append(c);}); main.append(grid);
  }
  if(nextUnit!==null){const t=document.getElementById("up"); nextUnit=null; if(t){t.scrollIntoView();}}
} else {
  const a=current;
  document.title=a.title+" | Classical Societies";
  const back=()=>link("#home","← Back to all sections","btn back");
  main.append(back(), el("h2",UNITS[a.unit])); introBlock(INTROS[a.unit]);
  main.append(el("h3",a.title,"section"));
  if(a.required) main.append(el("span","REQUIRED","badge"));
  main.append(el("div","Standard "+a.std,"tag"));
  if(a.bullets){const box=el("div",null,"callout"), ul=el("ul"); for(const t of a.bullets) ul.append(el("li",t)); box.append(el("p",a.lead), ul); main.append(box);}
  if(a.video){
    const small=(t)=>{const l=el("a",t); l.href=a.video; l.target="_blank"; l.rel="noopener"; return l;};
    if(location.hostname.endsWith(".github.io")){
      const f=el("iframe",null,"player"); f.src="https://www.youtube-nocookie.com/embed/"+a.embed+"?rel=0&playsinline=1"; f.title="Video: do we need art?"; f.allow="encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen=true; f.referrerPolicy="strict-origin-when-cross-origin";
      const n=el("p",null,"tag"); n.append(small("Video not playing? Open it on YouTube.")); main.append(f,n);
    } else { const v=small(""); v.className="vid"; v.setAttribute("aria-label","Play the video on YouTube"); v.append(el("span","▶","play"), el("span","Tap to watch (opens YouTube)")); main.append(v); }
  }
  if(a.prompt) main.append(el("p",a.prompt));
  if(a.vids){
    const third=a.key==="society"?"map":"read";
    const box=el("div","","rule"), list=el("ul"); box.append(el("strong","Instructions"));
    const li=(t,txt)=>{const x=el("li"); x.append(chip(t)," "+txt); list.append(x);};
    li("read","Make your copy. Read, then answer questions 1 and 2."); li("watch","Watch both videos. Answer questions 3 and 4 about one."); li(third,a.stept.replace(/^Step 3: /,"")+". Answer questions 5 and 6."); box.append(list, el("p","Do the steps in order. All six answers go on your question sheet.","sub")); main.append(box);
    {const x=el("h3"); x.append(chip("read"),": Make your copy and answer questions 1 and 2"); main.append(x);}
    for (const [label,url] of a.docs) main.append(button(label,forceCopy(url),"read"));
    {const x=el("h3"); x.append(chip("watch"),": Watch both videos"); main.append(x, el("p","Then answer questions 3 and 4 about one of them.","sub"));}
    for(const [v,t] of a.vids){
      main.append(el("p",t,"vt")); const url="https://www.youtube.com/watch?v="+v;
      if(location.hostname.endsWith(".github.io")){
        const f=el("iframe",null,"wide"); f.src="https://www.youtube-nocookie.com/embed/"+v+"?rel=0&playsinline=1"; f.title=t; f.allow="encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen=true; f.referrerPolicy="strict-origin-when-cross-origin";
        const m=el("a","Video not playing? Open it on YouTube.","tag"); m.href=url; m.target="_blank"; m.rel="noopener"; main.append(f,m);
      } else { const b=el("a",null,"wide tile"); b.href=url; b.target="_blank"; b.rel="noopener"; b.setAttribute("aria-label","Play on YouTube: "+t); b.append(el("span","▶","play"), el("span","Tap to watch (opens YouTube)")); main.append(b); }
    }
    {const x=el("h3"); x.append(chip(third),": "+a.stept.replace(/^Step 3: /,"")); main.append(x, el("p",a.steph,"sub"));}
    for(const [n,html,sum] of a.choices){ const c=el("details",null,"choice"), s=el("summary"), r=el("div",null,"reading"); s.append(el("h4",n), el("p",sum)); r.innerHTML=html; c.append(s,r); main.append(c); }
    main.append(el("p","Share one answer with a neighbor. Then turn in your question sheet on Google Classroom."));
  } else {
    for (const [label,url] of a.docs) main.append(button(label,forceCopy(url),"read"));
    if(a.key==="exam") main.append(el("p","Work on your own. Turn in your copy on Google Classroom."));
    else if(a.docs.length) main.append(el("p","Share one answer and your evidence with a neighbor. Then turn in your copy on Google Classroom."));
  }
  main.append(back());
  const i=ACTIVITIES.indexOf(a), prev=ACTIVITIES[i-1], bar=el("nav",null,"nav"), inner=el("div"); bar.setAttribute("aria-label","Activity navigation");
  const bk=el(prev?"a":"span","← Back"); if(prev) bk.href="#"+aid(prev); else bk.setAttribute("aria-disabled","true");
  const section=SAME[a.key]?a.unit:a.unit+1;
  const nx=el("a",a.key==="exam"?"Finished: Return Home →":"Next: "+(SAME[a.key]||STEP[section])+" →"); nx.href="#home";
  nx.addEventListener("click",()=>{nextUnit=a.key==="exam"?null:section;});
  inner.append(bk,nx); bar.append(inner); main.append(bar);
}
document.querySelector(".how").hidden = kind!=="home";
main.className = kind==="activity"?"page":"";
if(kind!=="home") window.scrollTo(0,0);
}
const STEP={1:"Meet the Societies",2:"Explore Beliefs and Big Ideas",3:"Analyze People, Art and Trade",4:"Show What You Know"};
const SAME={why:null,rule:"Take the Unit Exam"};
let nextUnit=null;
addEventListener("hashchange",show); show();
