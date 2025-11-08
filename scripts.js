
(function initTheme(){
  const saved = localStorage.getItem('theme-pedro');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.setAttribute('data-theme', saved || (prefersDark ? 'dark' : 'light'));
})();
const themeToggle = document.getElementById('themeToggle');
const iconSun = document.getElementById('iconSun');
const iconMoon = document.getElementById('iconMoon');
function updateThemeIcon(){
  const mode = document.documentElement.getAttribute('data-theme');
  if(!iconSun || !iconMoon) return;
  iconSun.style.display = (mode === 'dark') ? 'none' : 'block';
  iconMoon.style.display = (mode === 'dark') ? 'block' : 'none';
}
updateThemeIcon();
themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme-pedro', next);
  updateThemeIcon();
});


const typingEl = document.getElementById('typing');
const words = ['interfaces responsivas', 'código limpo', 'bancos bem modelados'];
let i = 0, j = 0, del = false;
(function type(){
  const w = words[i % words.length];
  if(typingEl) typingEl.textContent = w.slice(0, j);
  if(!del && j < w.length) j++;
  else if(!del && j === w.length) del = true;
  else if(del && j > 0) j--;
  else { del = false; i++; }
  setTimeout(type, del ? 50 : 110);
})();


const revealObs = new IntersectionObserver((entries)=>{
  entries.forEach((e)=>{ if(e.isIntersecting){ e.target.classList.add('is-visible'); revealObs.unobserve(e.target);} });
},{threshold:0.14});
document.querySelectorAll('.reveal').forEach(el=>revealObs.observe(el));


function addTilt(el){
  const max = 8; let rq;
  el.addEventListener('pointermove', (e)=>{
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(rq);
    rq = requestAnimationFrame(()=>{ el.style.transform = `skewX(-8deg) rotateX(${(-py*max).toFixed(2)}deg) rotateY(${(px*max).toFixed(2)}deg)`; });
  });
  el.addEventListener('pointerleave', ()=>{ el.style.transform = `skewX(-8deg)`; });
}
document.querySelectorAll('.cap.tilt, .proj.tilt').forEach(addTilt);

(function(){
  const el = document.querySelector('.portrait.tilt .frame');
  if(!el) return;
  const max = 8; let rq;
  el.addEventListener('pointermove', (e)=>{
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(rq);
    rq = requestAnimationFrame(()=>{ el.style.transform = `rotateX(${(-py*max).toFixed(2)}deg) rotateY(${(px*max).toFixed(2)}deg)`; });
  });
  el.addEventListener('pointerleave', ()=>{ el.style.transform = ``; });
})();


document.querySelectorAll('.ripple').forEach(el=>{
  el.addEventListener('click', function(e){
    const circle = document.createElement('span');
    const d = Math.max(this.clientWidth, this.clientHeight);
    circle.style.width = circle.style.height = `${d}px`;
    const rect = this.getBoundingClientRect();
    circle.style.left = `${e.clientX - rect.left - d/2}px`;
    circle.style.top  = `${e.clientY - rect.top  - d/2}px`;
    circle.className = 'r'; this.appendChild(circle);
    setTimeout(()=>circle.remove(), 550);
  }, { passive: true });
});
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `.r{position:absolute;border-radius:50%;transform:scale(0);animation:rip .55s linear;opacity:.35;background:currentColor}@keyframes rip{to{transform:scale(4);opacity:0}}`;
document.head.appendChild(rippleStyle);


const overlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const DETAILS = {
  1: { title: 'CRUD — Em breve', body: 'CRUD com validações, paginação e MySQL. Responsivo e organizado.' },
  2: { title: 'Landing — Em breve', body: 'Landing rápida com SEO básico e medição de eventos.' }
};
function openModal(id){
  const d = DETAILS[id] || { title: 'Projeto', body: 'Detalhes em breve.' };
  modalTitle.textContent = d.title; modalBody.textContent  = d.body;
  overlay.style.display = 'flex'; document.body.style.overflow = 'hidden';
}
function closeModal(){ overlay.style.display = 'none'; document.body.style.overflow = ''; }
document.getElementById('modalClose')?.addEventListener('click', closeModal);
overlay?.addEventListener('click', (e)=>{ if(e.target === overlay) closeModal(); });
window.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeModal(); });
document.querySelectorAll('[data-open-modal]').forEach(btn=>{
  btn.addEventListener('click', (e)=>{ e.preventDefault(); openModal(btn.getAttribute('data-open-modal')); });
});


const form = document.getElementById('contactForm');
const nome = document.getElementById('nome');
const tel  = document.getElementById('telefone');
const email= document.getElementById('email');
const msg  = document.getElementById('mensagem');
const count= document.getElementById('count');
const btn  = document.getElementById('submitBtn');

nome?.addEventListener('input', ()=>{ nome.value = nome.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s]/g, ''); });
tel?.addEventListener('input', ()=>{
  const d = tel.value.replace(/\D/g,'').slice(0,11);
  tel.value = (d.length <= 10)
    ? d.replace(/(\d{0,2})(\d{0,4})(\d{0,4})/, (m,a,b,c)=>[a?`(${a}`+(a.length===2?") ":""):'', b, c?'-'+c:''].join(''))
    : d.replace(/(\d{0,2})(\d{0,5})(\d{0,4})/, (m,a,b,c)=>[a?`(${a}`+(a.length===2?") ":""):'', b, c?'-'+c:''].join(''));
});
email?.addEventListener('blur', ()=>{
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value);
  document.getElementById('err-email').style.display = ok ? 'none' : 'block';
});
msg?.addEventListener('input', ()=>{
  const max = 300; if(msg.value.length > max) msg.value = msg.value.slice(0,max);
  count && (count.textContent = msg.value.length);
});
form?.addEventListener('submit', (e)=>{
  e.preventDefault();
  let ok = true;

  if(nome.value.trim().length < 2){ document.getElementById('err-nome').style.display = 'block'; ok = false; }
  else document.getElementById('err-nome').style.display = 'none';

  const telDigits = tel.value.replace(/\D/g, '');
  if(!(telDigits.length === 10 || telDigits.length === 11)){ document.getElementById('err-telefone').style.display = 'block'; ok = false; }
  else document.getElementById('err-telefone').style.display = 'none';

  const mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value);
  if(!mailOk){ document.getElementById('err-email').style.display = 'block'; ok = false; }
  else document.getElementById('err-email').style.display = 'none';

  if(msg.value.trim().length < 10){ document.getElementById('err-mensagem').style.display = 'block'; ok = false; }
  else document.getElementById('err-mensagem').style.display = 'none';

  if(!ok) return;

  btn.disabled = true;
  btn.querySelector('.btn-label').textContent = 'Enviando...';
  btn.querySelector('.btn-loader').style.display = 'inline-block';

  setTimeout(()=>{
    btn.disabled = false;
    btn.querySelector('.btn-label').textContent = 'Enviar';
    btn.querySelector('.btn-loader').style.display = 'none';
    form.reset(); count && (count.textContent = '0');
    alert('Mensagem enviada! (simulação)');
  }, 900);
});


const sections=[...document.querySelectorAll('main section[id]')];
const dots=[...document.querySelectorAll('.rail-nav a')];
function setActive(){
  const offset=window.scrollY+(window.innerHeight*0.35);
  let current=sections[0]?.id;
  for(const s of sections) if(s.offsetTop<=offset) current=s.id;
  dots.forEach(d=> d.classList.toggle('active', d.getAttribute('href')===`#${current}`));
}
window.addEventListener('scroll', setActive);
window.addEventListener('load', ()=>{
  setActive(); document.getElementById('year').textContent = new Date().getFullYear();
});
