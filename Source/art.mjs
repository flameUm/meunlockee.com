export function scene(){
let seed=941
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
return `<svg viewBox="0 0 1600 680" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
<defs><radialGradient id="sky" cx="76%" cy="60%" r="62%"><stop stop-color="#117b87"/><stop offset=".53" stop-color="#0b415b"/><stop offset="1" stop-color="#081731"/></radialGradient>
<path id="pine" d="M0 0l-10 27 5-2-12 22 9-3-16 25 13-5-18 27 26-7v16h6V84l25 7-16-27 12 5-15-26 9 4L5 24l6 3Z"/></defs>
<path fill="url(#sky)" d="M0 0h1600v680H0z"/>
${repeat(144,i=>`<circle cx="${Math.floor(rand()*1600)}" cy="${Math.floor(rand()*485)}" r="${(rand()*1.3+.25).toFixed(1)}" fill="#ecfffe" opacity="${(.1+rand()*.55).toFixed(2)}"/>`)}
${[[872,148],[1450,192],[1510,91],[942,78],[775,292],[1380,323],[82,243]].map(([x,y])=>`<path transform="translate(${x},${y})" d="M0-9 2-2 7 0 2 2 0 9-2 2-7 0-2-2Z" fill="#a4eae5"/>`).join('')}
<path fill="#116276" opacity=".55" d="M0 590 320 513 540 490 700 463 851 400 940 443 1025 409 1111 415 1250 323 1430 392 1600 300V680H0Z"/>
${['#0d465e','#0a334c','#071d37','#06142c'].map((color,j)=>{
const h=x=>Math.floor(471+j*63+Math.sin(x/136+j*2)*34+Math.sin(x/54)*8-(x>1270?(x-1270)*.22:0))
return `<g fill="${color}"><path d="M0 680 ${repeat(161,i=>'L'+i*10+' '+h(i*10))}V680Z"/>${repeat(195,i=>{const x=Math.floor(rand()*1630);const size=(rand()*.65+.24)*(.4+j*.27)*(x>1410||x<120?2:1);return `<use href="#pine" transform="translate(${x} ${Math.floor(h(x)-size*79)}) scale(${size.toFixed(2)})"/>`})}</g>`}).join('')}
<path fill="url(#shade)" d="M0 0H1600V680H0Z"/><defs><linearGradient id="shade"><stop stop-color="#081731" stop-opacity=".86"/><stop offset=".38" stop-color="#081731" stop-opacity=".77"/><stop offset=".69" stop-color="#081731" stop-opacity="0"/></linearGradient></defs></svg>`}
const paths={
pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1116 0Z"/><circle cx="12" cy="10" r="2.8"/>',
phone:'<path d="M4 3h4l2 5-3 2a16 16 0 007 7l2-3 5 2v4a2 2 0 01-2 2C10 21 3 14 2 5a2 2 0 012-2Z"/>',
text:'<path d="M21 11a9 9 0 01-13 8l-6 2 2-6A9 9 0 1121 11Z"/><path d="M8 11h.2m3.7 0h.2m3.7 0h.2" stroke-width="2.8"/>',
arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
car:'<path d="M3 11l3-7h12l3 7M3 11h18l1 2v5H2v-5ZM4 18v3h2v-3m12 0v3h2v-3M5 14h2m10 0h2M1 9h2m18 0h2"/>',
house:'<path d="M1 11 12 2l11 9M4 9v12h16V9M9 21v-8h6v8m1-16V3h3v5"/>',
building:'<path d="M2 22h20M4 22V3h11v19M15 10h5v12M8 7h.5M11 7h.5M8 11h.5m2.5 0h.5M8 15h.5m2.5 0h.5M9 22v-3h2v3"/>',
key:'<circle cx="7" cy="7" r="5"/><path d="M11 11l10 10m-4-4 3-3m-6 0 2-2"/>'}
export const icon=n=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths[n]}</svg>`
