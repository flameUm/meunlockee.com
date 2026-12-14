const select=s=>document.querySelector(s)
const modal=select('dialog'), form=select('#sample'), menu=select('.menu'), nav=select('nav')
function closeMenu(){nav.classList.remove('open'); menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}})
const firstActions=select('main .actions')
if(firstActions) new IntersectionObserver(([entry])=>select('.dock').classList.toggle('hide',entry.isIntersecting)).observe(firstActions)
function request(mode){
  if(form){
    const kind=document.body.dataset.kind
    select('#dialogTitle').textContent=mode==='call'?'Call preview':mode==='sms'?'Text preview':'Request service'
    select('.notice').textContent=(mode==='call'?'The local 479 line is pending. ':mode==='sms'?'Business texting is pending. ':'')+'Offline preview. Nothing will be sent. Use sample details only.'
    if([...form.elements.service.options].some(o=>o.value===kind))form.elements.service.value=kind
    else form.elements.town.value=kind
  }
  modal.showModal()
  modal.scrollTop=0
}
document.addEventListener('click',e=>{
  if(!menu.contains(e.target))closeMenu()
  const a=e.target.closest('a')
  if(!a)return
  if(a.getAttribute('href')==='#request'){e.preventDefault();request(a.dataset.mode)}
  else if(a.dataset.mode)window.dispatchEvent(new CustomEvent('meunlockee',{detail:{event:a.dataset.mode==='call'?'call_click':'text_click'}}))
})
if(location.hash==='#request')request()
select('.close').onclick=()=>modal.close()
if(form){
  const field=form.elements.phone, summary=select('#summary')
  const edit=()=>{form.hidden=false;summary.hidden=true;summary.querySelector('p').textContent=''}
  field.oninput=()=>field.setCustomValidity('')
  form.onsubmit=e=>{
    e.preventDefault()
    if(!/^[+\d ().-]+$/.test(field.value)||!/^1?[2-9]\d{2}[2-9]\d{6}$/.test(field.value.replace(/\D/g,''))){
      field.setCustomValidity('Enter a US phone number with area code.');field.reportValidity();return
    }
    const v=Object.fromEntries(new FormData(form))
    summary.querySelector('p').textContent=[v.service+' · '+v.town,v.first+' · '+v.phone,v.when,v.details,'Preview only. No technician was contacted.'].join('\n')
    form.hidden=true;summary.hidden=false;modal.scrollTop=0;select('#edit').focus()
  }
  select('#edit').onclick=()=>{edit();form.elements.service.focus()}
  modal.onclose=()=>{form.reset();field.setCustomValidity('');edit()}
}

if(location.protocol==='file:'){
  for(const link of document.querySelectorAll('a[href^="/"]')){
    const [path,hash]=link.getAttribute('href').slice(1).split('#')
    link.setAttribute('href',(path||'index')+'.html'+(hash?'#'+hash:''))
  }
}
