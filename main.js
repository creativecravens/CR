const $=s=>document.querySelector(s),dialog=$('dialog'),email='creativecravens@gmail.com',portfolio='https://creativecravens.com/';
let es=location.hash==='#es'||localStorage.lang==='es',theme=0,angle=0;
const t=(en,sp)=>es?sp:en;
const icons={
mail:'<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/>',
file:'<path d="M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6m-6 4h6"/>',
menu:'<path d="M2 8h20M2 16h20"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
plus:'<path d="M2 12h20M12 2v20"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/>',
star:Array.from({length:6},(_,i)=>'<path stroke-width="3.3" transform="rotate('+30*i+' 12 12)" d="M12 0v24"/>').join('')
};
const icon=k=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.6">'+icons[k]+'</svg>';
function render(){
document.documentElement.lang=es?'es':'en';
const role=t('Creative Technologist','Tecnóloga creativa'),cv=t('Résumé','Currículum'),talk=t('Let’s talk','Hablemos'),work=t('Work','Proyectos'),about=t('About','Perfil'),skills=t('Expertise','Servicios');
const projects=[
['Pacific Northern','2022 – 2025',t('Luxury campaigns & retail','Campañas de lujo y exhibición'),t('Creative Marketing Specialist & Digital Creative Designer','Especialista en mercadeo creativo y diseñadora digital'),t('I designed campaigns, retail displays and sales presentations for LVMH, L’Oréal, Dior Beauty, Signet Jewelers and IWC North America through Pacific Northern. For LVMH, I took the brand into a physical space with a trade show exhibit presented at Virgin Hotels New York.','En Pacific Northern diseñé campañas, exhibidores y presentaciones para LVMH, L’Oréal, Dior Beauty, Signet Jewelers e IWC Norteamérica. Para LVMH llevé la marca al espacio físico con un stand que se presentó en Virgin Hotels Nueva York.'),portfolio+'pacific-northern.html',t('View case study','Ver caso de estudio')],
['Legacy Housing',t('2026 – Present','2026 – Actualidad'),t('Catalogs & design systems','Catálogos y sistemas de diseño'),t('Marketing Digital Designer','Diseñadora digital de mercadeo'),t('I led the product catalog redesign from the first layout through approval by sales and engineering. I photographed the plant, drew a custom icon library for print and web, and designed bilingual recruiting materials and conference displays.','Dirigí el rediseño del catálogo desde la primera propuesta hasta la aprobación de ventas e ingeniería. Fotografié la planta, creé una biblioteca de íconos para web e impresión y diseñé materiales bilingües de reclutamiento y exhibición.')],
['Apts. Centro Colón',t('2024 – Present','2024 – Actualidad'),t('Brand identity & web','Identidad de marca y web'),t('Brand Manager & Creative Technologist','Gerente de marca y tecnóloga creativa'),t('For this rental business in San José, Costa Rica, I refreshed the identity, built the website and set up a repeatable process for creating new marketing materials. I manage the brand across both the website and client communications.','Renové la identidad de esta empresa de alquileres en San José, Costa Rica. Creé el sitio web y un proceso para producir materiales de mercadeo. Gestiono la marca tanto en el sitio como en las comunicaciones con clientes.')],
['Heritage Housing','2026',t('Interactive social toolkit','Herramienta interactiva para redes'),t('Digital Design & Development','Diseño y desarrollo digital'),t('I built an interactive kit for the Heritage Housing team to explore social post concepts together. Open the live kit to see how the campaign ideas work as a collection.','Creé una herramienta interactiva para que el equipo de Heritage Housing pueda explorar propuestas de contenido para redes. Abrí el proyecto para ver las ideas de campaña en conjunto.'),'https://heritage-360.netlify.app/',t('Explore live kit','Explorar herramienta')]
];
const expertise=[
[t('Brand systems','Sistemas de marca'),t('I turn visual direction into a working set of logos, typography, icons and guidelines your team can use across print and digital.','Convierto la dirección visual en logotipos, tipografías, íconos y guías que tu equipo puede aplicar en medios impresos y digitales.')],
[t('Web design & code','Diseño web y código'),t('I map user flows, prototype in Figma and build responsive sites with HTML, CSS and JavaScript. I also work in WordPress, Squarespace and Wix.','Diseño flujos de usuario, creo prototipos en Figma y desarrollo sitios adaptables con HTML, CSS y JavaScript. También trabajo en WordPress, Squarespace y Wix.')],
[t('Campaigns & print','Campañas e impresión'),t('From photography and art direction to press-ready catalogs and trade show booths, I handle production and coordinate approvals in English or Spanish.','Desde la fotografía y la dirección de arte hasta catálogos listos para imprenta y stands de feria, me encargo de la producción y coordino aprobaciones en inglés o español.')]];
const bio=t('I’m a Dallas-based creative technologist who grew up in Costa Rica. My first medium was paint. Today I move between a sketchbook, Figma and a code editor, following a project from its first idea to the day it goes live.','Soy tecnóloga creativa en Dallas y crecí en Costa Rica. Empecé con la pintura. Hoy paso del cuaderno de bocetos a Figma y al editor de código, desde la primera idea hasta el lanzamiento.');
const legal=t('I’m fluent in English and Spanish and authorized to work in the U.S. and Costa Rica without sponsorship.','Hablo inglés y español con fluidez y tengo autorización para trabajar en Estados Unidos y Costa Rica sin patrocinio.');
const resumeBtn='<button class="cv">'+icon('file')+cv+'</button>';
$('#site').innerHTML=`
<header><div class="wrap bar"><a class="logo" href="#top" aria-label="Carolina Cravens">CC<span>.</span></a>
<nav id="nav"><a href="#work">${work}</a><a href="#expertise">${skills}</a><a href="#about">${about}</a></nav>
<div class="tools"><div class="lang"><button lang="en" aria-pressed="${!es}">EN</button> / <button lang="es" aria-pressed="${es}">ES</button></div>
<a class="pill" href="#contact">${talk} ${icon('mail')}</a><button class="menu" aria-label="Menu" aria-controls="nav" aria-expanded="false">${icon('menu')}</button></div></div></header>
<main><section class="wrap hero"><div class="intro"><div class="label">${icon('star')}${role}</div>
<h1>Carolina<br>Cravens<span>.</span></h1></div>
<div class="pitch"><p>${t('I design brands and build websites. Nine years of creative work across the U.S. and Costa Rica, in English and Spanish.','Diseño marcas y desarrollo sitios web. Nueve años de trabajo creativo entre Estados Unidos y Costa Rica, en inglés y español.')}</p>
<div class="actions"><a class="pill accent" href="#work">${t('View my work','Ver proyectos')}</a>${resumeBtn}</div></div>
<div class="art"><button class="flower" aria-label="${t('Rotate sculpture','Girar escultura')}"><img src="bloom.webp" width="1254" height="1254" draggable="false" alt=""></button>
<div class="palette">${[t('Orange','Naranja'),t('Blue','Azul'),t('Pink','Rosa')].map((name,i)=>`<button aria-label="${name}" title="${name}" aria-pressed="${i===theme}"></button>`).join('')}</div></div></section>
<section class="brands"><div class="wrap"><div class="credit">${t('Brand work via','Marcas vía')}<br>Pacific Northern</div><b>LVMH</b><b>L’ORÉAL</b><b>Dior</b><b>IWC<small>SCHAFFHAUSEN</small></b><b>SIGNET<small>JEWELERS</small></b></div></section>
<section id="work" class="wrap block"><div class="line"><h2>${t('Selected work','Proyectos destacados')}<span>.</span></h2><a class="under" href="${portfolio+(es?'es.html':'')}">${t('Full portfolio','Portafolio completo')}</a></div>
${projects.map(([name,date,cat,job,body,url,link])=>`<details><summary><strong>${name}</strong><em>${cat}</em>${icon('plus')}</summary><article><div class="meta">${job} · ${date}</div><p>${body}</p>${url?`<a class="pill" href="${url}">${link}</a>`:''}</article></details>`).join('')}</section>
<section class="dark" id="expertise"><div class="wrap block"><h2>${t('What I do','Lo que hago')}<span>.</span></h2><div class="columns">${expertise.map(([title,body],i)=>`<div><div class="glyph">${['✳','{ }','◒'][i]}</div><h3>${title}</h3><p>${body}</p></div>`).join('')}</div></div></section>
<section id="about" class="wrap block split"><h2>${t('About me','Sobre mí')}<span>.</span></h2><div><p>${bio}</p><p>${legal}</p><div class="actions">${resumeBtn}<a class="under" href="${portfolio}art.html">${t('My fine art','Mi obra artística')}</a></div></div></section></main>
<footer id="contact"><div class="wrap block"><h2>${talk}.</h2><div class="email"><a href="mailto:${email}">${email}</a><button class="copy" aria-label="${t('Copy email','Copiar correo')}">${icon('copy')}</button></div><output></output><div class="line"><a class="under" href="sms:+12084028409">${t('Text only','Solo mensajes')} · (208) 402-8409</a><a class="under" href="https://www.linkedin.com/in/carolinacravens/">LinkedIn</a><a href="#top">${t('Back to top','Volver arriba')}</a></div></div></footer>`;
dialog.innerHTML=`<div class="line"><button class="pill print">${t('Print / Save PDF','Imprimir / Guardar PDF')}</button><button class="close" aria-label="${t('Close','Cerrar')}">${icon('close')}</button></div><h2>Carolina Cravens</h2><b>${role} · Dallas–Fort Worth, TX</b><p>${email} · creativecravens.com</p><p>${legal}</p>${[1,0,2].map(i=>`<h3>${projects[i][0]}</h3><b>${projects[i][3]} · ${projects[i][1]}</b><p>${projects[i][4]}</p>`).join('')}<h3>${t('Independent consulting','Consultoría independiente')} · 2019 – ${t('Present','Actualidad')}</h3><p>${t('Brand refresh for TriVan Roofing, campaign management for OAK’D BBQ and UX/UI design as co-founder of DuoWeb Design Studio.','Renovación de marca para TriVan Roofing, gestión de campañas para OAK’D BBQ y diseño UX/UI como cofundadora de DuoWeb Design Studio.')}</p><h3>${t('Education & tools','Formación y herramientas')}</h3><p>BFA · The Art Institute of Dallas, 2020<br>Adobe Creative Cloud, Figma, HTML, CSS, JavaScript, WebGL, WordPress</p>`;
$('.menu').onclick=()=>{let open=$('nav').classList.toggle('open');$('.menu').setAttribute('aria-expanded',open);$('.menu').innerHTML=icon(open?'close':'menu')};
document.querySelectorAll('header a').forEach(a=>a.onclick=()=>{if($('.open'))$('.menu').click()});
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{es=b.lang==='es';localStorage.lang=b.lang;render();$('.lang [aria-pressed=true]').focus()});
document.querySelectorAll('.cv').forEach(b=>b.onclick=()=>dialog.showModal());
$('.close').onclick=()=>dialog.close();$('.print').onclick=()=>window.print();
$('.copy').onclick=async()=>{try{await navigator.clipboard.writeText(email);$('output').textContent=t('Email copied','Correo copiado')}catch{$('output').textContent=email}};
document.querySelectorAll('.palette button').forEach((b,i)=>b.onclick=()=>{theme=i;$('.palette [aria-pressed=true]').setAttribute('aria-pressed',false);b.setAttribute('aria-pressed',true);document.body.dataset.theme=i});
const flower=$('.flower'),rotate=()=>flower.style.rotate=angle+'deg';rotate();
flower.onclick=()=>{angle+=65;rotate()};
flower.onpointermove=e=>{if(e.pointerType==='mouse'){const r=$('.art').getBoundingClientRect();flower.style.translate=((e.clientX-r.left)/r.width-.5)*36+'px '+((e.clientY-r.top)/r.height-.5)*36+'px'}};
flower.onpointerleave=()=>flower.style.translate='0 0';
}
render();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.open'))$('.menu').click()})
