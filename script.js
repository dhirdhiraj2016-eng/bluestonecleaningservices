
const menu=document.querySelector('.menu'),nav=document.querySelector('.header nav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
document.querySelectorAll('.service-card,.feature-row article,.steps article,.cards-3 article,.industry-list article').forEach(el=>{el.classList.add('reveal')});
const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');ob.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.reveal').forEach(el=>ob.observe(el));
const wizard=document.getElementById('wizard');
if(wizard){
 const steps=[...wizard.querySelectorAll('.form-step')],bars=[...wizard.querySelectorAll('.progress span')];let current=0;
 const show=i=>{steps.forEach((s,n)=>s.classList.toggle('active',n===i));bars.forEach((b,n)=>b.classList.toggle('active',n<=i));current=i;window.scrollTo({top:wizard.offsetTop-100,behavior:'smooth'})};
 wizard.querySelectorAll('.next').forEach(btn=>btn.addEventListener('click',()=>{const required=[...steps[current].querySelectorAll('[required]')];let ok=true;required.forEach(f=>{if((f.type==='radio'&&!steps[current].querySelector('input[type=radio]:checked'))||(!f.value&&f.type!=='radio')){ok=false;f.reportValidity()}});if(ok&&current<steps.length-1)show(current+1)}));
 wizard.querySelectorAll('.back').forEach(btn=>btn.addEventListener('click',()=>{if(current>0)show(current-1)}));
}
