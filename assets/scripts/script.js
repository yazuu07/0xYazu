/* ── DATA ── */
const certs = [
  { title: "2nd Place — BlackHat USA CTF 2025",    issuer: "BugCrowd",        date: "2025", img: "assets/images/certificates/bugcrowd.jpg" },
  { title: "VIGI Certified Security Administrator (VCSA)",            issuer: "VIGI",          date: "2026", img: "assets/images/certificates/Vigi.png" },
  { title: "1st Cybercriminology Summit 2026",            issuer: "PCCR",          date: "2026", img: "assets/images/certificates/Cybercriminology.png" },
  { title: "Certified EHE (Ethical Hacking Essentials)",            issuer: "ECCouncil",          date: "2026", img: "assets/images/certificates/EHE.png" },
  { title: "AI in Cybersecurity: Friend or Foe",            issuer: "AMA University",          date: "2026", img: "assets/images/certificates/Cyber_seminar.png" },
  { title: "Script Kiddie Rank Box",            issuer: "HackTheBox",          date: "2026", img: "assets/images/certificates/HTB_script_kiddie.png" },
  { title: "IT Helpdesk Certificate ",            issuer: "HelpDesk Simulator",          date: "2026", img: "assets/images/certificates/helpdesk.png" },
  { title: "42nd Place — Cor CTF 2025",            issuer: "Cor",              date: "2025", img: "assets/images/certificates/Cor.jpg" },
  { title: "Deadface CTF",            issuer: "Deadface",              date: "2026", img: "assets/images/certificates/Deadface.png" },
  { title: "59th Place — LA CTF 2026",             issuer: "LACTF",            date: "2026", img: "assets/images/certificates/LACTF.jpg" },
  { title: "Java Developing Certificate",           issuer: "Sololearn",        date: "2024", img: "assets/images/certificates/Java (1).jpg" },
  { title: "Java Intermediate Certificate",         issuer: "Sololearn",        date: "2024", img: "assets/images/certificates/Java Intermediate (1).jpg" },
  { title: "JavaScript Certificate",                issuer: "CISTEM & UNILAB", date: "2024", img: "assets/images/certificates/JavaScript (1).jpg" },
  { title: "Web Development Certificate",           issuer: "CISTEM & UNILAB", date: "2024", img: "assets/images/certificates/WebDev (1).jpg" },
  { title: "Generative AI in Practice",             issuer: "CISTEM & UNILAB", date: "2025", img: "assets/images/certificates/Generative AI in Practice_certificate.jpg" },
  { title: "Vibe Coding Certificate",               issuer: "CISTEM & UNILAB", date: "2025", img: "assets/images/certificates/Vibe Coding_certificate (1).jpg" },
  { title: "C++ Essentials Certificate",            issuer: "NetAcad",          date: "2026", img: "assets/images/certificates/c-essentials-1.png" },
  { title: "STEM EXPO 2024",                        issuer: "CISTEM & UNILAB", date: "2024", img: "assets/images/certificates/STEM EXPO 2024 (1).jpg" },
  { title: "SQL Certificate",                        issuer: "Sololearn", date: "2026", img: "assets/images/certificates/SQL.jpg" },
  { title: "50th Place — BDSec CTF 2025",          issuer: "BDSec",            date: "2025", img: "assets/images/certificates/BDSec CTF 2025 (1).png" },
];

const projects = [
  { title: "Hidden Investigations Website",   desc: "Bangladesh's No. 1 CTF team website. Built with HTML, CSS, and JavaScript.", img: "assets/images/projects/hi.png",         url: "https://hiddeninvestigations.net/" },
  { title: "Representative of WorldSkills Philippines",   desc: "WorldSkills Philippines in Cybersecurity, we do real life hunting of bugs and bypasses", img: "assets/images/projects/worldskills.jpg"},
  { title: "YazuCTF",   desc: "Beginner to intermidiate real life vulnerabilities to exploit and learn.", img: "assets/images/projects/YazuCTF.png", url: "https://ctf-yazu.vercel.app/"},
  { title: "Soc Analyst SIEM Platform",   desc: "A homemade SIEM project for localhost, testing, and proposing purposes", img: "assets/images/projects/soc-platform.png", url: "https://github.com/yazuu07/soc-platform"},
  { title: "AI-Based Phishing Email Analyzer",   desc: "This is a phishing analyzer that calculates of an email is suspicious and also intgrated with AI sumarization for efficient use for non-technical users.", img: 'assets/images/projects/phish.jpg', url: 'https://github.com/yazuu07/phishing-analyzer.git'},
  { title: "ReconSuite",   desc: "A URL reconnaissance detector to check vulnerabilities of a website. The tools are combination of all reconnaissance tools FFUF, WPScan, OSINT Search, and DNS Enumeration", img: "assets/images/projects/Recon.jpg", url: "https://github.com/yazuu07/ReconSuite.git"},
  { title: "A-Project", desc: "A lovestory driven game with conditional decisions", img: "assets/images/projects/A-project.png", url: "https://project-a-eta-two.vercel.app/"},
  { title: "Attendance Monitoring System",   desc: "Attendance System for Systech Integrations Inc. for their EXPO 2026", img: 'assets/images/projects/systech.jpg'},
  { title: "HI JSpider Tool",                 desc: "A tool to discover hidden APIs. I handled the full frontend build.",         img: "assets/images/projects/jspider.png",     url: "https://jspider.hiddeninvestigations.net/" },
  { title: "Ollama-based speach detector as Dr. Trayaurus",   desc: "Dr. Trayaurus is a fictional character in DanTDM's youtube videos, made spcifically for speech recognition pattern and answers freely like a common AI", img: "assets/images/projects/tray.jpg"},
  { title: "Tutored Web Development for Syntax Studios",   desc: "First online to tutor for international student", img: "assets/images/projects/tutor.jpg"},
  { title: "GTPServices",                     desc: "Portfolio for an accountancy professional. HTML, CSS, JavaScript.",           img: "assets/images/projects/gtpservices.png", url: "https://gtpservices.vercel.app/" },
  { title: "FaceSmash",                     desc: "From the movie: Social Network, inspired by Mark's program and modified it onto my cricle of friends' faces. HTML, CSS, JavaScript.",           img: "assets/images/projects/Facesmash.png", url: "https://facesmash-ashy.vercel.app/" },
  { title: "Personal Web Design",             desc: "A love letter website for a client, built with standard web tools.",         img: "assets/images/projects/jc.png",          url: "https://jc-sobrang-cute.vercel.app/" },
  { title: "Samurai Game",                    desc: "A browser samurai game adapted from an open-source GitHub template.",        img: "assets/images/projects/samurai.png",     url: "https://samurai-game-three.vercel.app/" },
  { title: "Health Awareness Website",        desc: "A health awareness site built to accompany a client's thesis presentation.", img: "assets/images/projects/health.png",      url: "https://health-webdev.vercel.app/" },
];


// Add optional `verifyUrl` to a cert record ONLY when you have an official verification URL.
// Add optional `scoreboardUrl` to a CTF result when you have an official scoreboard link.
const categoryOverrides = {
'Hidden Investigations Website':'web', 'Representative of WorldSkills Philippines':'events',
'AI-Based Phishing Email Analyzer':'security', 'ReconSuite':'security', 'A-Project':'web',
'Attendance Monitoring System':'web', 'HI JSpider Tool':'security',
'Ollama-based speach detector as Dr. Trayaurus':'ai',
'Tutored Web Development for Syntax Studios':'events', 'GTPServices':'web',
'Personal Web Design':'web', 'Samurai Game':'web', 'Health Awareness Website':'web'
};
projects.forEach(p => { p.category = categoryOverrides[p.title] || 'web'; });
const ctfResults = certs.filter(c => /(?:Place|CTF)/i.test(c.title));
const certificates = certs.filter(c => !ctfResults.includes(c));
let projectFilter = 'all';
let lastFocused = null;
const $ = id => document.getElementById(id);
function make(tag, className, content) {
const el = document.createElement(tag);
if (className) el.className = className;
if (content != null) el.textContent = content;
return el;
}
function picture(src, alt, className) {
const img = make('img', className);
img.src = src; img.alt = alt; img.loading = 'lazy'; img.decoding = 'async';
img.onerror = () => { img.style.background = '#2d2d2d'; };
const btn = make('button','preview-image-btn');
btn.type = 'button'; btn.setAttribute('aria-label', `Enlarge image: ${alt}`);
btn.append(img); btn.addEventListener('click', () => openLightbox(src, alt));
return btn;
}
function link(url, label, className) {
if (!url || !/^https:\/\//i.test(url)) return null;
const a = make('a', className, label); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
return a;
}
function certCard(c, inPanel=false) {
const card = make('article',inPanel?'panel-cert-item':'preview-card');
const body = make('div',inPanel?'panel-cert-info':'preview-card-body');
body.append(make('div',inPanel?'panel-cert-title':'preview-card-title',c.title),
  make('div',inPanel?'panel-cert-issuer':'preview-card-sub',`${c.issuer} · ${c.date}`));
const verified = link(c.verifyUrl,'Verify credential ↗','verify-link');
if (verified) body.append(verified);
else body.append(make('div','credential-note','Verification link not provided'));
if(inPanel) { const pic=picture(c.img,c.title,'panel-cert-thumb');card.append(pic,body); }
else card.append(picture(c.img,c.title,''),body);
return card;
}
function projectCard(p,inPanel=false) {
const card=make('article',inPanel?'panel-project-item':'preview-card');
const body=make('div',inPanel?'panel-project-body':'preview-card-body');
body.append(make('div',inPanel?'panel-project-title':'preview-card-title',p.title));
body.append(make('p',inPanel?'panel-project-desc':'preview-card-sub',inPanel?p.desc:(p.desc.length>95?p.desc.slice(0,95)+'…':p.desc)));
body.append(make('span','tag tag-'+p.category,p.category.toUpperCase()));
const projectLink=link(p.url,'View project ↗',inPanel?'panel-project-link':'preview-card-link');
if(projectLink) body.append(projectLink);
card.append(picture(p.img,p.title,inPanel?'panel-project-img':''),body);
return card;
}
function matchingCerts(){ const q=$('certSearch').value.trim().toLowerCase();return certificates.filter(c=>`${c.title} ${c.issuer} ${c.date}`.toLowerCase().includes(q)); }
function matchingProjects(){const q=$('projectSearch').value.trim().toLowerCase();return projects.filter(p=>(projectFilter==='all'||p.category===projectFilter)&&`${p.title} ${p.desc} ${p.category}`.toLowerCase().includes(q));}
function renderPreviews(){
const cs=matchingCerts(),ps=matchingProjects();
$('certPreviewGrid').replaceChildren(...cs.slice(0,4).map(c=>certCard(c)));
$('projPreviewGrid').replaceChildren(...ps.slice(0,4).map(p=>projectCard(p)));
$('certEmpty').hidden=cs.length!==0;$('projEmpty').hidden=ps.length!==0;
document.querySelector('#certificates-section .view-more-btn').hidden=cs.length<=4;
document.querySelector('#projects-section .view-more-btn').hidden=ps.length<=4;
}
function openPanel(type){
lastFocused=document.activeElement;
const isCert=type==='certs';
$('panelTitle').textContent=isCert?'Certificates':'Projects';
$('panelBody').replaceChildren(...(isCert?matchingCerts().map(c=>certCard(c,true)):matchingProjects().map(p=>projectCard(p,true))));
$('slidePanel').classList.add('open');$('panelOverlay').classList.add('open');
$('slidePanel').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
$('slidePanel').querySelector('.panel-close-btn').focus();
}
function closePanel(){
$('slidePanel').classList.remove('open');$('panelOverlay').classList.remove('open');
$('slidePanel').setAttribute('aria-hidden','true');
if(!$('lightbox').classList.contains('open'))document.body.style.overflow='';
if(lastFocused?.isConnected)lastFocused.focus();
}
function openLightbox(src,caption){
lastFocused=document.activeElement;
$('lightboxImg').src=src;$('lightboxImg').alt=caption;
$('lightboxCaption').textContent=caption||'';$('lightbox').classList.add('open');
$('lightbox').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
$('lightbox').querySelector('.lightbox-close').focus();
}
function closeLightbox(){
if(!$('lightbox').classList.contains('open'))return;
$('lightbox').classList.remove('open');$('lightbox').setAttribute('aria-hidden','true');
$('lightboxImg').removeAttribute('src');
if(!$('slidePanel').classList.contains('open'))document.body.style.overflow='';
if(lastFocused?.isConnected)lastFocused.focus();
}
function renderTimeline(){
const timeline=$('ctfTimeline');
timeline.replaceChildren(...ctfResults.sort((a,b)=>Number(b.date)-Number(a.date)).map(c=>{
  const item=make('li','ctf-entry');
  const imageWrap=make('div','ctf-image-wrap');
  imageWrap.append(picture(c.img, `${c.title} achievement image`, 'ctf-image'));
  const details=make('div','ctf-details');
  details.append(make('div','ctf-year',c.date),make('h3','',c.title),make('p','',`Organizer: ${c.issuer}`));
  item.append(imageWrap,details);
  const l=link(c.scoreboardUrl,'Official scoreboard ↗','verify-link');if(l)details.append(l);
  return item;
}));
}
function initAccordions(){
document.querySelectorAll('.skill-card .card-toggle').forEach((heading,i)=>{
  const list=heading.parentElement.querySelector('.skill-list');if(!list)return;
  const button=make('button','accordion-button');button.type='button';
  button.innerHTML=heading.innerHTML;heading.replaceChildren(button);
  list.id=`skill-list-${i}`;button.setAttribute('aria-controls',list.id);button.setAttribute('aria-expanded','false');
  button.addEventListener('click',()=>{
    const active=heading.parentElement.classList.toggle('active');
    button.setAttribute('aria-expanded',String(active));
  });
});
}
function initNav(){
const toggle=$('navToggle'),links=$('navLinks');
toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
}
function trapTab(e,dialog){
const focusable=[...dialog.querySelectorAll('button:not([disabled]),a[href],input:not([disabled])')].filter(el=>el.getClientRects().length);
if(!focusable.length)return;
const first=focusable[0],last=focusable.at(-1);
if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
}
document.addEventListener('keydown',e=>{
if(e.key==='Escape'){if($('lightbox').classList.contains('open'))closeLightbox();else if($('slidePanel').classList.contains('open'))closePanel();}
if(e.key==='Tab'){if($('lightbox').classList.contains('open'))trapTab(e,$('lightbox'));else if($('slidePanel').classList.contains('open'))trapTab(e,$('slidePanel'));}
});
$('projectSearch').addEventListener('input',renderPreviews);
$('certSearch').addEventListener('input',renderPreviews);
$('projectFilters').addEventListener('click',e=>{
const btn=e.target.closest('button[data-filter]');if(!btn)return;
projectFilter=btn.dataset.filter;
$('projectFilters').querySelectorAll('button').forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
renderPreviews();
});
// Enable the resume link only if the PDF is actually present on the deployed site.
fetch('assets/resume.pdf',{method:'HEAD'}).then(r=>{
if(r.ok&&r.headers.get('content-type')?.toLowerCase().includes('pdf')){
  $('resumeDownload').hidden=false;$('resumeUnavailable').hidden=true;
}
}).catch(()=>{});
function countUp(el,target){let n=0;const step=Math.max(1,Math.ceil(target/20));const t=setInterval(()=>{n=Math.min(target,n+step);el.textContent=n;if(n>=target)clearInterval(t);},40);}
function initStats(){const vals={ctf:ctfResults.length,certs:certificates.length,projects:projects.length};
document.querySelectorAll('[data-stat]').forEach(el=>countUp(el,vals[el.dataset.stat]||0));}
initNav();initAccordions();renderTimeline();renderPreviews();initStats();