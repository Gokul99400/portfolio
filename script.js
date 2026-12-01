// Edit project and skill content here.
const AVAILABILITY_STATUS="OPEN TO OPPORTUNITIES";
const SKILLS={"Programming":["Python","C","Java","SQL","JavaScript","TypeScript"],
"AI, machine learning and data science":["Machine learning","Pandas","NumPy","Matplotlib","Scikit-learn","TensorFlow","Keras","Data analysis","Data visualization"],
"Backend":["Python FastAPI","REST APIs","SQLAlchemy","PostgreSQL"],
"Frontend":["HTML5","CSS3","JavaScript","React","Tailwind CSS","Vite"],
"Tools and platforms":["Git","GitHub","Docker","Google Colab","Streamlit","Plotly","VS Code","Vercel"]};
const PROJECTS=[
{name:"ThinkPlacement",cat:"AI-powered learning and placement preparation platform",status:"Live",
 image:"assets/image.png",imageAlt:"ThinkPlacement learning cycle showing learn, practice, test and improve",
 problem:"Students need structured, personalised practice to prepare for placements.",
 desc:"ThinkPlacement is an AI-powered learning and placement preparation platform designed to help students improve their technical knowledge, practice skills, and prepare for placement opportunities.",
 tech:["Python","FastAPI","React","PostgreSQL","SQLAlchemy","AI integration","Vite","Tailwind CSS"],
 feat:["AI-assisted learning","Adaptive practice","Mock assessment system","Student performance analytics","AI-powered hints and explanations","Personalised learning support","Learning progress tracking","Administrative dashboard"],
 demo:"https://think-placement.vercel.app/",repo:""},
{name:"TNEA AI Counselling Assistant",cat:"AI and data-driven recommendation system",status:"Developed, refinement ongoing",
 image:"assets/saathi_2_recommendations.png",imageAlt:"Saathi chatbot showing TNEA college recommendations",
 problem:"Students find it hard to explore engineering admission options from raw cutoff data.",
 desc:"An AI-powered counselling assistant designed to help students explore engineering admission possibilities through TNEA cutoff data. Recommendations and rankings come from dataset-based Pandas filtering; the language model handles conversation and intent only.",
 tech:["Python","Streamlit","Pandas","CSV datasets","LLM integration (OpenRouter)","Recommendation engine"],
 feat:["Community-based cutoff filtering","College recommendations","District-based filtering","Branch selection","Top college recommendations","Conversational query handling"],
 demo:"",repo:"https://github.com/Gokul99400/tnea_final"},
{name:"Road to Wealth",cat:"Educational technology and game development",status:"In development",
 problem:"Money management is rarely taught in an engaging way.",
 desc:"An interactive financial literacy game designed to help students understand money management, financial decision-making, and basic wealth-building concepts through engaging gameplay.",
 tech:["React","TypeScript","Vite","Tailwind CSS","Framer Motion","Socket.IO"],
 feat:["Interactive game board","Financial literacy quizzes","Learning activities","Wealth tracking","Knowledge points","Multiplayer (in progress)","AI computer player (in progress)"],
 demo:"",repo:""}];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$("[data-availability]").forEach(el=>el.textContent=AVAILABILITY_STATUS);
const chips=a=>`<div class="chips">${a.map(t=>`<span>${t}</span>`).join("")}</div>`;
$("#skillGrid").innerHTML=Object.entries(SKILLS).map(([k,v])=>`<div class="card"><h3>${k}</h3>${chips(v)}</div>`).join("");
$("#projGrid").innerHTML=PROJECTS.map((p,i)=>`<article class="card proj"><div class="vis">${p.image?`<img src="${p.image}" alt="${p.imageAlt}">`:p.name}</div><div class="body"><span class="tag">${p.status}</span><h3 style="font-size:22px;margin-top:6px">${p.name}</h3><p class="muted">${p.cat}</p><p><b>Problem:</b> ${p.problem}</p>${chips(p.tech)}<div class="row"><button class="btn" data-i="${i}">View details</button>${p.demo?`<a class="btn primary" href="${p.demo}" target="_blank" rel="noopener">Live demo</a>`:""}${p.repo?`<a class="btn" href="${p.repo}" target="_blank" rel="noopener">GitHub</a>`:""}</div></div></article>`).join("");
const dlg=$("#dlg");
$("#projGrid").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(!b)return;const p=PROJECTS[b.dataset.i];
 $("#dt").textContent=p.name;$("#db").innerHTML=`<p class="tag">${p.status}</p><p>${p.desc}</p><ul>${p.feat.map(f=>`<li>${f}</li>`).join("")}</ul>${chips(p.tech)}<div class="row">`+(p.demo?`<a class="btn primary" href="${p.demo}" target="_blank" rel="noopener">Live demo</a>`:"")+(p.repo?`<a class="btn" href="${p.repo}" target="_blank" rel="noopener">GitHub</a>`:`<span class="muted">Repository link not added yet.</span>`)+`</div>`;dlg.showModal()});
$("#dc").onclick=()=>dlg.close();
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
// Theme
const root=document.documentElement;
$("#theme").onclick=()=>{const n=root.dataset.theme==="light"?"dark":"light";root.dataset.theme=n;try{localStorage.setItem("theme",n)}catch(e){}};
// Mobile menu
const menu=$("#menu"),burger=$("#burger");
burger.onclick=()=>burger.setAttribute("aria-expanded",menu.classList.toggle("open"));
menu.onclick=e=>{if(e.target.tagName==="A"){menu.classList.remove("open");burger.setAttribute("aria-expanded","false")}};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){menu.classList.remove("open");burger.setAttribute("aria-expanded","false")}});
// Active section + reveal
const links=$$("#menu a");
const spy=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.hash==="#"+x.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
$$("main section").forEach(s=>spy.observe(s));
const rev=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");rev.unobserve(x.target)}}),{threshold:.08});
$$(".reveal").forEach(s=>rev.observe(s));
// Back to top, year
addEventListener("scroll",()=>$("#totop").classList.toggle("show",scrollY>600),{passive:true});
$("#totop").onclick=()=>scrollTo({top:0});
$("#year").textContent=new Date().getFullYear();
// Contact form: validate, then open the visitor's email app. No fake success message.
const rules=[["#n",v=>v.trim()?"":"Enter your name."],["#e",v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?"":"Enter a valid email address."],["#opportunity",v=>v?"":"Select an opportunity type."],["#s",v=>v.trim()?"":"Enter a subject."],["#m",v=>v.trim().length>=10?"":"Write at least 10 characters."]];
$("#cf").addEventListener("submit",e=>{e.preventDefault();let ok=true;
 rules.forEach(([id,fn])=>{const el=$(id),m=fn(el.value);el.nextElementSibling.textContent=m;el.setAttribute("aria-invalid",!!m);if(m)ok=false});
 const st=$("#fstatus");if(!ok){st.textContent="Fix the highlighted fields and try again.";return}
 st.textContent="Opening your email app. If nothing opens, write to sgokulkumar75@gmail.com.";
 location.href="mailto:sgokulkumar75@gmail.com?subject="+encodeURIComponent($("#s").value)+"&body="+encodeURIComponent("Opportunity type: "+$("#opportunity").value+"\n\n"+$("#m").value+"\n\nFrom: "+$("#n").value+" ("+$("#e").value+")");});
