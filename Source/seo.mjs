import {local} from './local.mjs'

export const youtubeUrl = 'https://www.youtube.com/@meunlockee'
export const tiktokUrl = 'https://www.tiktok.com/@meunlockee'

export const serviceMeta = {
 Automotive:['Car Lockouts & Key Replacement in Northwest Arkansas','Locked out or missing your last car key? Call MEunlockee for mobile automotive locksmith service from Bentonville. We check vehicle compatibility first.'],
 Residential:['Home Lockouts & Rekeying in Northwest Arkansas','Get help with a home lockout, rekeying, a sticking lock or a new deadbolt. MEunlockee travels from Bentonville to homes across Northwest Arkansas.'],
 Commercial:['Commercial Locksmith in Northwest Arkansas','Call MEunlockee for business lockouts, master key planning and tenant rekeying in Northwest Arkansas. Coordinate access with your property manager.']
}

export function graph({name,title,desc,url,base,c,towns,services,slug}){
 const ref=id=>({'@id':id}), business=ref(base+'/#business'),site=ref(base+'/#website')
 const city=towns.find(([town])=>slug(town)===name)?.[0]
 const service=name==='lockout-services'?'Lockout':services.find(([label])=>slug(label)===name)?.[0]
 const areas=towns.map(([town])=>({'@type':'City',name:town+', Arkansas'}))
 const company={...business,'@type':'Locksmith',name:'MEunlockee',url:base+'/',description:'Mobile locksmith based in Bentonville, Arkansas, serving Northwest Arkansas. Visits by availability.',contactPoint:{'@type':'ContactPoint',contactType:'service requests',telephone:c.phone,hoursAvailable:{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],opens:'00:00',closes:'23:59'}},telephone:c.phone,email:c.email,logo:base+'/assets/logo.png',image:base+'/assets/logo.png',areaServed:areas,sameAs:[tiktokUrl,youtubeUrl]}
 const web={...site,'@type':'WebSite',url:base+'/',name:'MEunlockee',publisher:business}
 const page={'@type':'WebPage','@id':url+'#page',url,name:title+' | MEunlockee',description:desc,isPartOf:site,about:business,inLanguage:'en-US'}
 const nodes=[company,web,page]
 if(name==='index')page.mainEntity=business
 else{
  const crumb=ref(url+'#breadcrumb')
  page.breadcrumb=crumb
  nodes.push({...crumb,'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'MEunlockee',item:base+'/'},{'@type':'ListItem',position:2,name:city||service||title,item:url}]})
 }
 if(city||service){
  const job=ref(url+'#service')
  page.mainEntity=job
  nodes.push({...job,'@type':'Service',provider:business,url,name:title,description:desc,serviceType:name==='lockout-services'?['Car lockout service','Home lockout service','Business lockout service']:service?service+' locksmith': 'Mobile locksmith',areaServed:city?areas.find(a=>a.name===city+', Arkansas'):areas})
 }
 return {'@context':'https://schema.org','@graph':nodes}
}
export {local}
