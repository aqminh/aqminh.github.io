{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const m=$('#menu'),n=$('nav');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('ab'));
n.addEventListener('click',e=>{if(e.target.closest('a')){n.classList.remove('ab');m.setAttribute('aria-expanded',false)}});
// Con teclado: Escape cierra el menú y devuelve el foco al botón
addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('ab')){n.classList.remove('ab');m.setAttribute('aria-expanded',false);m.focus()}});
// Congreso: días, horas y minutos que faltan para el 9 de septiembre de 2027 en Honduras. Se actualiza cada minuto, sin segundero
const h=new Date(),rel=$('.reloj'),cta=$('.cuenta');
if(cta){
  const ini=Date.UTC(2027,8,9,6),fin=Date.UTC(2027,8,12,6);let t;
  const pinta=()=>{
    const f=Math.ceil((ini-Date.now())/6e4);
    if(f<=0){if(rel)rel.hidden=true;cta.hidden=false;cta.textContent=Date.now()<fin?'En curso':'Gracias por acompañarnos';clearInterval(t);return}
    if(!rel){const d=Math.floor(f/1440);cta.textContent=d>1?`Faltan ${d} días`:d?'Falta 1 día':'Falta menos de un día';return}
    const v=[[Math.floor(f/1440),'día','días'],[Math.floor(f/60)%24,'hora','horas'],[f%60,'minuto','minutos']].map(([n,u,p])=>[n,n===1?u:p]);
    rel.innerHTML='<p aria-hidden="true">Faltan</p>'+v.map(([n,u])=>`<div aria-hidden="true"><b>${n}</b>${u}</div>`).join('');
    rel.setAttribute('aria-label','Faltan '+v.map(x=>x.join(' ')).join(', ')+' para el congreso');rel.hidden=false};
  pinta();setTimeout(()=>{pinta();t=setInterval(pinta,6e4)},6e4-Date.now()%6e4);
}
// Próxima sesión: se elige con la fecha del visitante. Sin JavaScript queda la del día en que se generó el sitio
const hoy=[h.getFullYear(),h.getMonth()+1,h.getDate()].map(x=>String(x).padStart(2,'0')).join('-'),px=[...new Set($$('[data-ses]').map(e=>e.dataset.ses))].sort().find(f=>f>=hoy);
if(px){$$('[data-ses]').forEach(e=>e.hidden=e.dataset.ses!==px);$$('[data-no]').forEach(e=>e.hidden=e.dataset.no===px);$$('.meses').forEach(o=>{let k=0;$$('[data-sig]',o).forEach(e=>e.hidden=!(e.dataset.sig>px&&k++<3));o.hidden=!k})}
// Biblioteca: búsqueda en PubMed
const q=$('#q'),ir=$('#ir');
if(q){
  const arma=()=>{const f=$('#rev').checked?' AND (Practice Guideline[pt] OR Meta-Analysis[pt] OR Systematic Review[pt])':'';ir.href='https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent((q.value.trim()||'minimally invasive surgery')+f)+'&sort=date'};
  q.oninput=$('#rev').onchange=arma;arma();
  $('#fb').onsubmit=e=>{e.preventDefault();arma();ir.click()};
  $$('.chips button').forEach(b=>b.onclick=()=>{$$('.chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('#guias li').forEach(l=>l.hidden=b.dataset.t!=='todas'&&!l.dataset.t.split(' ').includes(b.dataset.t))});
}
// Formularios: sin destino configurado no se envía nada, y se dice
$$('form[data-envio]').forEach(f=>f.onsubmit=async e=>{
  e.preventDefault();const o=$('output',f),u=f.dataset.envio;o.hidden=false;
  if(!u){o.textContent='Vista previa: el formulario se activa al publicar el sitio.';return}
  o.textContent='Enviando…';
  try{const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});if(!r.ok||!(await r.json()).ok)throw 0;o.textContent=f.dataset.ok||'Recibimos tu solicitud. La Junta Directiva te escribirá al correo que indicaste.';f.reset()}
  catch{o.textContent='No pudimos enviar tus datos. Revisa tu conexión e inténtalo de nuevo.'}
});
}
