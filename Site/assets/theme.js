(() => {
 const media=matchMedia('(prefers-color-scheme: dark)')
 const key='meunlockee-color'
 let preference
 try{preference=localStorage.getItem(key)}catch{}
 function apply(){
  const mode=['dark','light'].includes(preference)?preference:(media.matches?'dark':'light')
  document.documentElement.dataset.bsTheme=mode
  const toggle=document.getElementById('theme')
  if(toggle){
   toggle.setAttribute('aria-pressed',String(mode==='dark'))
   toggle.title=mode==='dark'?'Switch to light mode':'Switch to dark mode'
  }
 }
 apply()
 media.addEventListener('change',apply)
 addEventListener('storage',e=>{if(e.key===key){preference=e.newValue;apply()}})
 document.addEventListener('DOMContentLoaded',()=>{
  apply()
  document.getElementById('theme').onclick=()=>{
   preference=document.documentElement.dataset.bsTheme==='dark'?'light':'dark'
   try{localStorage.setItem(key,preference)}catch{}
   apply()
  }
 })
})()
