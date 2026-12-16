import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {spawnSync} from 'node:child_process'
import path from 'node:path'
import os from 'node:os'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')
const settings=JSON.parse(read('Source/settings.json'))
function verify(root,c){
 const pages=fs.readdirSync(root).filter(n=>n.endsWith('.html'))
 assert.equal(pages.length,15)
 let links=0
 for(const file of pages){
 const html=read(root+file)
 const header=html.split('</header>')[0]
 assert.equal(header.split('href="https://www.tiktok.com/@meunlockee"').length-1,c.live?1:0,file)
 assert.equal(header.split('href="https://www.youtube.com/@meunlockee"').length-1,c.live?1:0,file)
 if(c.live)for(const label of ['TikTok','YouTube'])assert.ok(header.indexOf(label)>0 && header.indexOf(label)<header.indexOf('<nav'),file)
 assert.equal((html.match(/<h1>/g)||[]).length,1,file)
 for(const [,number] of html.matchAll(/(?:tel:|sms:)(\+\d+)/g))assert.equal(number,c.phone,file)
 assert.ok(html.includes('name="description"'))
 assert.equal((html.match(/id="theme"/g)||[]).length,1)
 assert.ok(html.includes('assets/theme.js')&&html.includes('assets/theme.css'))
 for(const [,href] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
 if(/^(https:|tel:|sms:|mailto:)/.test(href)){assert.ok(c.live);continue}
 let [target,section]=href.split('#')
 target=target.split('?')[0]
 if(target.startsWith('/'))target=(target.slice(1)||'index')+'.html'
 assert.ok(fs.existsSync(root+(target||file)),href)
 if(section&&section!=='request')assert.ok(read(root+(target||file)).includes('id="'+section+'"'),href)
 links++
 }
 if(!c.live){
 assert.ok(html.includes('noindex,nofollow')&&html.includes('id="sample"'))
 assert.ok(!html.includes('tel:')&&!html.includes('sms:'))
 }else{
 if(c.contactMode==='phone-email'){assert.ok(html.includes('tel:'+c.phone)&&html.includes('mailto:'+c.email)&&!html.includes('sms:')&&!html.includes('Offline preview'))}else for(const v of ['tel:'+c.phone,'sms:'+c.phone,'mailto:'+c.email,c.form])assert.ok(html.includes(v),v)
 assert.ok(!html.includes('id="sample"'))
 if(file!=='404.html')JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])
 }
 }
 for(const file of fs.readdirSync(root+'assets').filter(n=>/\.(js|css|svg)$/.test(n)))assert.ok(!/tel:\+\d{10,}/.test(read(root+'assets/'+file)))
 assert.equal(read(root+'robots.txt').includes('Disallow: /'),!c.live)
 assert.equal((read(root+'sitemap.xml').match(/<loc>/g)||[]).length,c.live?14:0)
 assert.ok(read(root+'_headers').includes("frame-ancestors 'none'"))
 console.log(c.live?'Live format':'Offline format',pages.length,'pages',links,'local references checked')
}
verify('Site/',settings)
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'meunlockee-test-'))
try{
 fs.cpSync('Source',temp+'/Source',{recursive:true})
 fs.mkdirSync(temp+'/Site/assets',{recursive:true})
 fs.cpSync('Site/assets',temp+'/Site/assets',{recursive:true})
 function build(config){
 fs.writeFileSync(temp+'/Source/settings.json',JSON.stringify(config))
 return spawnSync(process.execPath,[temp+'/Source/build.mjs'],{encoding:'utf8'})
 }
 const test={live:true,verified:true,domain:'example.com',email:'help@example.com',phone:'+14795550123',form:'https://example.com/form'}
 for(const invalid of [{verified:false},{form:'javascript:bad'},{phone:'+14175550123'},{email:'other@example.com'}])assert.notEqual(build({...test,...invalid}).status,0)
 const built=build(test)
 assert.equal(built.status,0,built.stderr)
 verify(temp+'/Site/',test)
 console.log('Live fixture passed using fictional contacts. Invalid configurations blocked. No external requests.')
}finally{fs.rmSync(temp,{recursive:true,force:true})}

if(settings.live){
 const map=read('Site/sitemap.xml')
 const urls=[...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
 const origin=new URL(urls[0]).origin
 assert.ok(urls.includes(origin+'/lockout-services'))
 assert.ok(read('Site/index.html').includes('href="/lockout-services"'))
 for(const bot of ['OAI-SearchBot','ChatGPT-User'])assert.ok(read('Site/robots.txt').includes('User-agent: '+bot+'\nAllow: /'))
 const titles=new Set(), descriptions=new Set()
 assert.equal(new Set(urls).size,14)
 assert.ok(read('Site/robots.txt').includes('Sitemap: '+origin+'/sitemap.xml'))
 for(const url of urls){
  const slug=new URL(url).pathname.slice(1)||'index'
  const html=read('Site/'+slug+'.html')
  const title=html.match(/<title>([^<]+)<\/title>/)[1]
  const desc=html.match(/name="description" content="([^"]+)"/)[1]
  titles.add(title)
  descriptions.add(desc)
  assert.equal(new URL(url).origin,origin)
  assert.ok(html.includes('<link rel="canonical" href="'+url+'">'))
  assert.ok(html.includes('property="og:url" content="'+url+'"'))
  assert.ok(!/noindex|href="[^"]+\.html/.test(html))
  const graph=JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
  const type=name=>graph.find(row=>row['@type']===name)
  assert.equal(type('WebPage').url,url)
  assert.ok(type('Locksmith').sameAs.includes('https://www.youtube.com/@meunlockee'))
  assert.equal(type('Locksmith').telephone,settings.phone)
  if(slug!=='index')assert.equal(type('BreadcrumbList').itemListElement.at(-1).item,url)
  if(!['index','terms','privacy'].includes(slug))assert.equal(type('Service').url,url)
 }
 assert.equal(titles.size,14)
 assert.equal(descriptions.size,14)
 assert.ok(read('Site/404.html').includes('noindex'))
 console.log('14 unique search listings, canonical URLs, social URLs and structured data checked')
}
