import {graph,local,serviceMeta} from './seo.mjs'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {services,towns,slug,faq} from './content.mjs'
import {icon,scene} from './art.mjs'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const c=JSON.parse(fs.readFileSync('settings.json','utf8').replace(/^\uFEFF/,''))
const live=c.live===true, root='../Site/',base='https://'+(c.domain==='meunlockee.com'?'www.':'')+c.domain
const direct=live&&c.contactMode==="phone-email"
if(direct&&(!c.verified||c.phone!=="+14174653649"||c.email!=="meunlockee@gmail.com"||c.domain!=="meunlockee.com"||c.form||c.reviews))throw Error("Unverified direct contact details")
if(live&&!direct&&(!c.verified||!/^\+1479\d{7}$/.test(c.phone)||!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(c.domain)||!/^help@/.test(c.email)||c.email!=='help@'+c.domain||!/^https:\/\/[a-z0-9.-]+\/[a-zA-Z0-9_/?=&%-]+$/.test(c.form)||c.reviews&&!/^https:\/\/(g\.page|search\.google\.com)\/[a-zA-Z0-9_/?=&%-]+$/.test(c.reviews)))throw Error('Live build requires verified 479 phone, domain, help mailbox and HTTPS hosted form. Check review URL.')
const write=(name,data)=>fs.writeFileSync(root+name,data)
write('assets/ozarks.svg',scene())
const arrow=icon('arrow'),brand='<a class="brand" aria-label="MEunlockee home" href="index.html"><span>ME</span>unlockee</a>'
const logo='<img class="mascot" width="760" height="760" fetchpriority="high" src="assets/logo.png" alt="MEunlockee raccoon locksmith. Requests 24/7, visits by availability.">'
const action=(mode,label)=>`<a class="btn ${mode}" data-mode="${mode}" href="${live?(mode==='call'?'tel:':'sms:')+c.phone:'#request'}">${icon(mode==='call'?'phone':'text')}${label}</a>`
const actions=`<div class="actions">${action('call','Call now')}${direct?'<a class="btn sms" href="mailto:'+c.email+'?subject=Locksmith%20request">'+icon('text')+'Email us</a>':action('sms','Text us')}</div>`
const link=(id,name)=>`<a href="index.html#${id}">${name}</a>`
const nav=link('services','Services')+link('areas','Service area')+link('about','About')+link('faq','FAQ')
const header=`<a class="skip" href="#main">Skip to content</a><header><div class="wrap top">${brand}<nav id="nav" aria-label="Main">${nav}</nav><a class="btn book" href="#request">Request service ${arrow}</a><button id="theme" type="button" class="btn btn-outline-secondary theme-btn rounded-circle" aria-label="Dark mode" aria-pressed="false"><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></svg><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.9 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/></svg></button><button class="menu" aria-controls="nav" aria-expanded="false" aria-label="Menu">${icon('menu')}</button></div></header>`
const serviceCards=services.map(([title,i,d])=>`<a class="card" href="${slug(title)}.html"><div class="badge">${icon(i)}</div><h3>${title}</h3><p>${d}</p><b>View services ${arrow}</b></a>`).join('')
const townLinks=towns.map(([n])=>`<a href="${slug(n)}.html">${n} ${arrow}</a>`).join('')
const bottom=`<section class="contact"><div class="wrap"><h2>Need a locksmith?</h2><p>Request help anytime. The technician confirms each visit.</p>${actions}<a href="#request">Request service ${arrow}</a></div></section>
<footer><div class="wrap">${brand}<div>Mobile locksmith · Bentonville, Arkansas<br>${live?`<a href="tel:${c.phone}">(${c.phone.slice(2,5)}) ${c.phone.slice(5,8)}-${c.phone.slice(8)}</a> · <a href="mailto:${c.email}">${c.email}</a>`:'Offline preview · Calls, texts and requests are disconnected.'}</div><div><a href="lockout-services.html">Lockout services</a> · <a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a>${live&&c.reviews?' · <a href="'+c.reviews+'">Review us</a>':''}</div></div></footer><div class="dock">${actions}</div>`
const preview=`<p class="notice alert alert-warning"><b>Offline preview.</b> No call, text or request will be sent. Use sample details only.</p>
<form method="dialog" autocomplete="off" id="sample"><label>What do you need?<select class="form-select" required name="service"><option value="">Choose a service</option>${services.map(([n])=>'<option>'+n+'</option>').join('')}<option>Other</option></select></label>
<label>Town or ZIP code<input class="form-control" required name="town" list="towns" maxlength="64" pattern=".*\\S.*"></label><datalist id="towns">${towns.map(([n])=>'<option>'+n+'</option>').join('')}</datalist>
<label>First name<input class="form-control" name="first" required maxlength="45" pattern=".*\\S.*"></label><label>Callback number<input class="form-control" name="phone" type="tel" required placeholder="(479) 555-0123" maxlength="18"></label>
<label>When?<select class="form-select" name="when"><option>As soon as available</option><option>Later today</option><option>Future appointment</option></select></label>
<label>Job details (optional)<textarea class="form-control" name="details" maxlength="300" placeholder="For example, the year, make and model"></textarea></label><small>Leave out access codes, ID photos and payment information.</small>
<button class="btn call">Preview request ${arrow}</button></form><div id="summary" hidden><p></p><button class="btn call" id="edit">Edit sample</button></div>`
const modal=`<dialog aria-labelledby="dialogTitle"><button class="close" aria-label="Close">×</button><h2 id="dialogTitle">Request service</h2>${direct?`<p>Call our AI receptionist for urgent requests. Ask for the technician at any time. A technician will confirm price and availability.</p>${actions}<p>By email, include your town, service needed and callback number. Omit access codes, payment details and ID photos.</p><p><a href="mailto:${c.email}">${c.email}</a></p>`:live?`<p>Tell us how to reach you and what you need. Our receptionist will collect your request. A visit requires technician confirmation.</p><a class="btn call" href="${c.form}" rel="noreferrer">Open service form ${arrow}</a><p>Please keep access codes, ID and payment details out of the form. <a href="privacy.html">Privacy</a></p>`:preview}</dialog>`
const tag=t=>`<div class="tag">${t}</div>`
const lockoutLink='<a class="lockout-link" href="lockout-services.html">Car, home and business lockout help '+arrow+'</a>'
const home=`<div class="hero"><div class="wrap intro"><div class="copy">${tag(icon('pin')+' Northwest Arkansas')}<h1>Locked out?<br><em>We come to you.</em><span class="visually-hidden"> Mobile locksmith in Northwest Arkansas</span></h1>
<p>Mobile locksmith based in Bentonville, Arkansas. <br>Car, home and business lockout service across Northwest Arkansas.</p>${actions}<div class="hours">${icon('clock')} 24/7 requests <span>•</span> Visits by availability</div></div>${logo}</div></div>
<section class="wrap section" id="services">${tag('Our services')}<h2>What do you need help with?</h2><div class="grid">${serviceCards}</div>${lockoutLink}</section>
<section id="areas"><div class="wrap section split"><div>${tag(icon('pin')+' Service area')}<h2>On the road from Bentonville</h2><p>We travel to you across Northwest Arkansas. Outside these towns? Ask us to check the distance and trip charge.</p></div><div class="towns">${townLinks}</div></div></section>
<section id="about" class="wrap section split"><div>${tag('About MEunlockee')}<h2>Talk to your local locksmith.</h2><p>MEunlockee is a mobile, owner-operated locksmith service. Our virtual receptionist takes requests day and night. Ask for the technician anytime.</p></div><ol><li><b>Tell us what happened.</b> Start with your town and what needs attention.</li><li><b>Confirm your visit.</b> The technician checks availability, pricing and travel time with you.</li><li><b>Meet on site.</b> Have ID and proof of authorization ready for access work.</li></ol></section>
<section id="faq"><div class="wrap section split">${tag('Frequently asked questions')}<div>${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`
const routes=[]
function page(name,title,desc,body,kind=''){
const path=name+'.html', url=base+'/'+(name==='index'?'':name)
routes.push(url)
const schema=graph({name,title,desc,url,base,c,towns,services,slug})
const rendered=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | MEunlockee</title><meta name="description" content="${desc}"><meta name="theme-color" content="#081731"><link rel="icon" href="assets/logo.png"><link rel="stylesheet" href="assets/main.css"><link rel="stylesheet" href="assets/theme.css"><script src="assets/theme.js"></script><script defer src="assets/site.js"></script>${live&&name!=='404'?`<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:site_name" content="MEunlockee"><meta property="og:type" content="website"><meta property="og:description" content="${desc}"><meta property="og:image:alt" content="MEunlockee mobile locksmith"><meta name="twitter:card" content="summary"><meta property="og:image" content="${base}/assets/logo.png"><meta property="og:title" content="${title} | MEunlockee"><script type="application/ld+json">${JSON.stringify(schema)}</script>`:'<meta name="robots" content="noindex,nofollow">'}</head><body data-kind="${kind}">${header}<main id="main">${body}</main>${bottom}${modal}</body></html>`.replace('<head>',name==='404'&&live?'<head><base href="/">':'<head>')
write(path,live?rendered.replace(/href="([a-z-]+)\.html/g,(_,key)=>'href="/'+(key==='index'?'':key)):rendered)}
page('index','Mobile Locksmith in Bentonville & Northwest Arkansas','Locked out of your car, home or business? Call MEunlockee, a mobile locksmith based in Bentonville, AR. We take requests 24/7 and confirm visits by phone.',home)
const coverage='<section class="wrap section"><h2>Where we travel from Bentonville</h2><div class="towns">'+townLinks+'</div></section>'
const inner=(label,title,desc,items,crumb)=>`<div class="inner"><div class="wrap section"><div class="crumb"><a href="index.html">MEunlockee</a> / ${crumb}</div>${tag(label)}<h1>${title}</h1><p>${desc}</p>${actions}<div class="hours">24/7 requests · Visits by availability</div></div></div><section class="wrap section prose">${items.map(([q,a])=>`<h2>${q}</h2><p>${a}</p>`).join('')}<a class="btn book" href="#request">Request service ${arrow}</a></section>`
for(const [n,i,d,intro,items] of services)page(slug(n),...serviceMeta[n],inner(icon(i)+' Mobile service',n+' locksmith in Northwest Arkansas',intro,items, n+' locksmith')+coverage,n)
for(const [n,a,b] of towns)page(slug(n),local[n].title,local[n].description,inner(icon('pin')+' Northwest Arkansas',n+' locksmith','Car, home and business locksmith service in '+n+', Arkansas. We travel to your location.',[[local[n].heading,local[n].paragraph],['Where to meet in '+n,a],['Before your visit',b]],n)+'<div class="wrap grid section">'+serviceCards+'</div>',n)
const line=live?'('+c.phone.slice(2,5)+') '+c.phone.slice(5,8)+'-'+c.phone.slice(8):''
page('lockout-services','Lockout Service in Bentonville & Northwest Arkansas','Locked out of your car, house or business in Northwest Arkansas? Call MEunlockee for mobile lockout service from Bentonville. Confirm travel time and cost.',inner(icon('pin')+' Mobile locksmith','Lockout service in Northwest Arkansas',
'MEunlockee travels from Bentonville for car, house and business lockouts. '+(live?'Call <a class="lockout-phone" href="tel:'+c.phone+'">'+line+'</a> and tell our AI receptionist your town and what you’re locked out of. ':'')+'The technician confirms availability, travel time and price before a visit.',[
['Is anyone in danger?', 'If a child, pet or anyone else is in immediate danger, call 911 first. Wait somewhere safe.'],
['Keys locked in the car or lost?', 'Tell us the year, make and model, where the vehicle is parked and whether the keys are inside. If you have lost the last key, mention that when you call so we can check <a href="automotive.html">replacement key options</a> for your vehicle.'],
['Locked out of a house or apartment?', 'Let us know whether you rent or own the home. Have photo ID and proof of occupancy ready. If they are inside, tell the technician before the trip. If the keys were stolen, ask about <a href="residential.html">rekeying your home</a> after you regain access.'],
['Locked out of a shop or office?', 'Have a manager or authorized contact available. Identify the suite and the entrance where you can meet. For multiple doors, ask about <a href="commercial.html">commercial locksmith service</a>.'],
['How much will a lockout cost?', 'Ask for the trip charge to your town, labor, parts if needed and any after-hours fees before agreeing to service. Taking requests around the clock does not guarantee an immediate visit.']
],'Lockout services')+coverage,'Lockout')
const policy=(name,title,items)=>page(name,title,'MEunlockee '+title+' for mobile locksmith service in Northwest Arkansas.',`<article class="wrap section prose"><h1>${title}</h1>${items.map(([q,a])=>'<h2>'+q+'</h2><p>'+a+'</p>').join('')}</article>`)
policy('privacy','Privacy',[
['Requests and contact details',live?'We use your name, phone number, approximate location, job details and messages to respond, arrange service and keep business records. Our virtual receptionist processes conversations through Frontdesk (Bevado). Calls may be recorded or transcribed. You can also email us.':'This offline demonstration processes sample requests in your browser only. Closing the form clears the sample. It does not send or store your entries.'],
['Backup technicians','If the owner is unavailable, we may offer a named subcontractor working under an agreement with MEunlockee. Only with your permission will we share the contact and visit details needed to complete the job. You can decline and request a callback. MEunlockee handles pricing and billing.'],
['Your choices','Use the phone option if you prefer to speak. Ask for a person at any time. For non-urgent requests, you can also email us.'],
['Data handling','Provide only the details needed to arrange help. Do not submit access codes, ID images or payment details here. We use hosting, phone and email providers to operate the service. We limit records to service, dispute and legal needs. '+(live?'For access or deletion requests, contact '+c.email+'.':'The live business inbox is pending.')]])
policy('terms','Service terms',[['Requests and estimates','A call or email requests assistance. Dispatch, timing and pricing require confirmation. Review any travel charge, parts, labor and taxes with the technician before authorizing work.'],['Access and safety','We may decline work if permission to enter cannot be verified. You must be authorized to request the work. For immediate danger, call 911.'],['Communications','Our virtual receptionist can collect details and arrange a callback. Ask to speak to a person at any time. Marketing consent is not required to request service.']])
page('404','Page unavailable','Return to MEunlockee.', '<section class="wrap section"><h1>Page not found</h1><a href="index.html">Return home</a></section>')
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+(live?routes.slice(0,-1).map(u=>'<url><loc>'+u+'</loc></url>').join(''):'')+'</urlset>')
write('robots.txt','User-agent: *\n'+(live?'Allow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nSitemap: '+base+'/sitemap.xml':'Disallow: /')+'\n')
write('_headers',`/*
  Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'none'; connect-src 'none'
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Strict-Transport-Security: max-age=15552000
${live?'':'  X-Robots-Tag: noindex, nofollow'}`)
console.log(routes.length,'pages built',live?'LIVE':'OFFLINE')


