import{A as e,T as t,f as n,l as r,n as i,t as a,u,w}from"./units-Bx3JmzR8.js";var c=e=>e.map(([e,t])=>`${e.toFixed(1)},${t.toFixed(1)}`).join(` `),l=(...e)=>`<polyline class="limb" points="${c(e)}"/>`,o=(e,t,n,r=``,i=`middle`)=>`<text x="${e}" y="${t}" class="${r}" text-anchor="${i}">${n}</text>`,d=(e,t,n=`arrow`)=>`<line class="${n}" x1="${e[0]}" y1="${e[1]}" x2="${t[0]}" y2="${t[1]}" marker-end="url(#tip)"/>`,f=(e,t,n)=>`<svg viewBox="${e}" role="img" aria-label="${t}">
  <defs><marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
  <path d="M0 0 10 5 0 10z" class="tip"/></marker></defs>${n}</svg>`;function p(e,t){return`<g>${l([300,312],[286,354],[272,398])}${l([300,312],[326,352],[328,398])}
    ${l([300,312],[305,264])}${l([305,266],t,e)}
    ${l([272,398],[284,398])}${l([328,398],[341,398])}<circle class="head" cx="311" cy="237" r="13"/></g>`}var m={"fig-map":function(){let e=t.doublesWidth/2*20,n=t.singlesWidth/2*20,r=290-t.netX*20,i=r+t.serviceLineFromNet*20,a=(e,t)=>`<rect class="phone" x="${e-9}" y="${t-9}" width="18" height="18" rx="3"/>`;return f(`0 0 520 440`,`Court from above. One phone is 6 to 8 metres to your right, level with contact. The other is behind you, in the centre.`,`
    <rect class="ground" width="520" height="440"/>
    <rect class="court" x="${230-e}" y="${r}" width="${2*e}" height="${290-r}"/>
    <g class="lines"><rect x="${230-e}" y="${r}" width="${2*e}" height="${290-r}"/>
      <path d="M${230-n} ${r}V290M${230+n} ${r}V290M${230-n} ${i}H${230+n}M230 ${r}V${i}"/></g>
    <line class="net" x1="${230-e-18}" y1="${r}" x2="${230+e+18}" y2="${r}"/>
    ${o(230,r-14,`Net`)}
    <path class="cone" d="M370 286L238 228V330z"/>
    <path class="cone" d="M230 402L160 296H300z"/>
    ${d([238,278],[238,r+26])}
    ${o(248,r+52,`Hit`,`onCourt`,`start`)}${o(248,r+70,`straight`,`onCourt`,`start`)}
    <circle class="you" cx="225" cy="294" r="9"/><circle class="ball" cx="238" cy="284" r="4"/>
    ${o(210,314,`You`,`strong`,`end`)}
    ${a(378,286)}${a(230,410)}
    ${o(396,282,`Side phone`,`strong`,`start`)}
    ${o(396,300,`6 to 8 m away`,``,`start`)}
    ${o(248,408,`Back phone`,`strong`,`start`)}
    ${o(248,426,`centered, as high as is safe`,``,`start`)}`)},"fig-side":function(){let e=[357,295];return f(`0 0 800 450`,`Sample side view: whole body and feet visible, ball leaving to the right, empty space in front.`,`
    <rect class="sky" width="800" height="450"/><rect class="court" y="385" width="800" height="65"/>
    ${p([350,296],[324,292])}
    <line class="racket" x1="352" y1="282" x2="352" y2="308"/>
    <line class="flight" x1="${e[0]}" y1="${e[1]}" x2="640" y2="254"/>
    <circle class="ball" cx="${e[0]}" cy="${e[1]}" r="4.5"/>
    ${[1,2,3,4].map(e=>`<circle class="ball" cx="${357+e*60}" cy="${295-e*8.8}" r="4.5"/>`).join(``)}
    ${o(300,205,`Head to feet in the picture`)}
    ${o(500,232,`Ball leaves left to right`)}
    ${d([364,345],[358,306])}${o(368,362,`Contact`,`strong`,`start`)}
    <path class="measure" d="M357 412V424H657V412"/>${o(507,442,`2 to 3 m of space in front of contact`,`onCourt`)}
    ${o(16,28,`Phone level, about 1 m high`,``,`start`)}`)},"fig-back":function(){let e=(e,t,n)=>{let r=e+5.6;return[320-330*t/r,100+330*(2.6-n)/r]},n=(t,n)=>e(-.4,t,n),r=(e,...t)=>`<polygon class="${e}" points="${c(t)}"/>`,i=(e,t)=>`<line x1="${e[0]}" y1="${e[1]}" x2="${t[0]}" y2="${t[1]}"/>`,{length:a,netX:u,singlesWidth:w,doublesWidth:p}=t,m=p/2,h=w/2,g=u-t.serviceLineFromNet,_=u+t.serviceLineFromNet,[v,y]=n(-.12,1.63),[b,x]=e(-.1,-.98,1.05),[S,C]=n(-.92,1.05),s=n(-.98,1.05);return f(`0 0 640 320`,`Sample back view: you, the net and the far baseline all visible, with the hitting arm clear of the body.`,`
    <rect class="sky" width="640" height="320"/><rect class="ground" y="108" width="640" height="212"/>
    ${r(`court`,e(0,m,0),e(0,-m,0),e(a,-m,0),e(a,m,0))}
    <g class="lines">${i(e(0,m,0),e(0,-m,0))}${i(e(a,m,0),e(a,-m,0))}
      ${[m,h,-h,-m].map(t=>i(e(0,t,0),e(a,t,0))).join(``)}
      ${i(e(g,h,0),e(g,-h,0))}${i(e(_,h,0),e(_,-h,0))}${i(e(g,0,0),e(_,0,0))}</g>
    ${r(`netFill`,e(u,6.4,0),e(u,6.4,1.07),e(u,0,.914),e(u,-6.4,1.07),e(u,-6.4,0))}
    ${l(n(.02,.9),n(.2,.48),n(.26,0))}${l(n(.02,.9),n(-.2,.48),n(-.22,0))}
    ${l(n(.02,.9),n(-.08,1.4))}${l(n(.1,1.42),n(-.26,1.34),n(-.42,1.1),n(-.6,1.08))}
    ${l(n(.1,1.42),n(.34,1.2),n(.2,1.1))}
    <circle class="head" cx="${v}" cy="${y}" r="8"/>
    <polyline class="racket" points="${c([n(-.6,1.08),n(-.78,1.06)])}"/>
    <ellipse class="hoop" cx="${S}" cy="${C}" rx="10" ry="8"/><circle class="ball" cx="${b}" cy="${x}" r="4"/>
    ${d([s[0]+34,276],[s[0]+6,s[1]+14])}
    ${o(s[0]+40,284,`Elbow, racket and ball visible`,``,`start`)}
    ${o(320,86,`Net and far baseline in the picture`)}`)},"fig-ruler":function(){return f(`190 190 340 226`,`Sample ruler frame: racket held straight up at the contact spot, strings facing the phone.`,`
    <rect class="sky" x="190" y="190" width="340" height="226"/><rect class="court" x="190" y="385" width="340" height="31"/>
    ${p([357,300],[326,300])}
    <line class="racket" x1="357" y1="304" x2="357" y2="268"/>
    <ellipse class="hoop" cx="357" cy="252" rx="13" ry="16.5"/>
    <path class="measure" d="M380 235.5H390V304H380"/>
    ${o(398,267,`Whole racket:`,`small`,`start`)}${o(398,282,`68.5 cm if standard`,`small strong`,`start`)}
    ${o(398,330,`Same spot where`,`small`,`start`)}${o(398,345,`you make contact`,`small`,`start`)}`)},"fig-strip":function(){let t={speed:i(75),pathUp:a(30),pathSide:0,tilt:a(1),faceSide:0,height:1.05},c={speed:i(50),angle:0,topspin:0},l=r(c),o=n(t,c,e).v,d=u(t),p=[75,100],m=(e,t)=>[p[0]+e*170,p[1]-t*170];return[-3,-2,-1,0,1,2,3,4].map(e=>{let n=e/240,r=e<0?l:o,[i,a]=m(r.x*n,r.z*n),u=t.speed*n*(e>0?.7:1),c=w.radius+.012,[h,g]=m(d.x*u-c,d.z*u),_=Math.tan(t.tilt)*22.1,v=e===0?`Contact`:e<0?`${-e} before`:`${e} after`;return`<figure class="${e===0?`hitFrame`:``}">${f(`0 0 220 170`,`Frame: ${v}`,`
      <rect class="sky" width="220" height="170"/>
      <path class="guide" d="M${p[0]} 0V170M0 ${p[1]}H220"/>
      <line class="racket" x1="${h+_}" y1="${g+22.1}" x2="${h-_}" y2="${g-22.1}"/>
      <circle class="ball" cx="${i}" cy="${a}" r="${w.radius*170}"/>`)}
      <figcaption><b>Frame ${e+4}:</b> ${e===0?`contact`:v}</figcaption></figure>`}).join(``)}};for(let[e,t]of Object.entries(m)){let n=document.getElementById(e);n&&(n.innerHTML=t())}document.getElementById(`print`)?.addEventListener(`click`,()=>window.print());