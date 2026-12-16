(function(){
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const root=document.documentElement;
  const UI=JSON.parse($('#ui-data').textContent);
  const D=JSON.parse($('#i18n-data').textContent);
  let lang='es', allOpen=false;

  /* ---------- tema ---------- */
  const savedTheme=localStorage.getItem('pca-theme'); if(savedTheme)root.dataset.theme=savedTheme;
  $('#theme').addEventListener('click',()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;localStorage.setItem('pca-theme',t);});

  /* ---------- idioma ---------- */
  const origHTML=new Map();
  function setLang(l){
    if(!UI[l])l='es'; lang=l; root.lang=l; localStorage.setItem('pca-lang',l); $('#lang').value=l;
    const dict=D[l]||{t:{},a:{}};
    $$('[data-i]').forEach(el=>{
      if(!origHTML.has(el))origHTML.set(el,el.innerHTML);
      const t=l==='es'?null:(dict.t||{})[el.dataset.i];
      el.innerHTML=t!=null?t:origHTML.get(el);
    });
    $$('[data-ia]').forEach(el=>el.dataset.ia.split('|').forEach(p=>{
      const k=p.indexOf(':'),at=p.slice(0,k),id=p.slice(k+1),ok='data-o-'+at;
      if(!el.hasAttribute(ok))el.setAttribute(ok,el.getAttribute(at));
      const t=l==='es'?null:(dict.a||{})[id];
      el.setAttribute(at,t!=null?t:el.getAttribute(ok));
    }));
    // navegación lateral: usa el data-title traducido de cada capítulo
    $$('.sidebar nav a').forEach(a=>{const s=document.getElementById(a.dataset.nav);if(s)a.querySelector('.t').textContent=s.getAttribute('data-title');});
    // textos de interfaz
    const u=UI[l];
    $$('[data-ui]').forEach(el=>{const k=el.dataset.ui;if(k==='expand')el.textContent=allOpen?u.collapse:u.expand;else if(u[k])el.textContent=u[k];});
    $$('[data-ui-ph]').forEach(el=>el.placeholder=u[el.dataset.uiPh]);
    $$('[data-ui-title]').forEach(el=>{el.title=u[el.dataset.uiTitle];el.setAttribute('aria-label',u[el.dataset.uiTitle]);});
    $('#lang').setAttribute('aria-label',u.lang+' / Language');
    document.title=u.title;
    runSearch();
  }
  $('#lang').addEventListener('change',e=>setLang(e.target.value));

  /* ---------- menú móvil ---------- */
  const side=$('.sidebar');
  $('.menu-btn').addEventListener('click',()=>side.classList.toggle('open'));
  $$('.sidebar nav a').forEach(a=>a.addEventListener('click',()=>side.classList.remove('open')));

  /* ---------- scrollspy ---------- */
  const links=$$('.sidebar nav a');
  const secs=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id));}})},{rootMargin:'-20% 0px -70% 0px'});
  secs.forEach(s=>io.observe(s));

  /* ---------- búsqueda ---------- */
  const input=$('#q');
  const blocks=$$('.chapter .card,.chapter .callout,.chapter .table-wrap,.chapter details.qa,.chapter figure');
  function runSearch(){
    const q=input.value.trim().toLowerCase();
    blocks.forEach(b=>b.classList.toggle('hidden-by-search',q.length>1&&!b.textContent.toLowerCase().includes(q)));
    $$('.chapter').forEach(c=>c.classList.toggle('hidden-by-search',!!q&&q.length>1&&!c.textContent.toLowerCase().includes(q)));
  }
  input.addEventListener('input',runSearch);

  /* ---------- expandir/colapsar ---------- */
  $('#toggleAll').addEventListener('click',()=>{
    const ds=$$('details');allOpen=ds.some(d=>!d.open);ds.forEach(d=>d.open=allOpen);
    $('#toggleAll').textContent=allOpen?UI[lang].collapse:UI[lang].expand;
  });

  /* ---------- progreso y volver arriba ---------- */
  const bar=$('#progress'),top=$('#totop');
  const upd=()=>{const h=root;const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);bar.style.width=(p*100)+'%';top.classList.toggle('show',h.scrollTop>600)};
  addEventListener('scroll',upd,{passive:true});upd();
  top.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

  /* ---------- idioma inicial: ?lang= > guardado > navegador ---------- */
  const q=new URLSearchParams(location.search).get('lang');
  const nav=(navigator.language||'es').slice(0,2).toLowerCase();
  const initial=q||localStorage.getItem('pca-lang')||(UI[nav]?nav:'es');
  if(initial!=='es')setLang(initial);else $('#lang').value='es';
})();
