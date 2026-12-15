(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[805],{44:(t,l,i)=>{"use strict";i.d(l,{default:()=>a});var r=i(5155),e=i(2115);function a({className:t,children:l}){let i=(0,e.useRef)(null);return(0,e.useEffect)(()=>{let t=i.current;if(!t||!matchMedia("(pointer:fine)").matches||matchMedia("(prefers-reduced-motion:reduce)").matches)return;let l=0,r=0,e=0,a=()=>{l=0,t.style.setProperty("--tx",`${(-(10*e)).toFixed(2)}deg`),t.style.setProperty("--ty",`${(14*r).toFixed(2)}deg`)},c=i=>{let c=t.getBoundingClientRect();!(c.bottom<0||c.top>innerHeight)&&(r=Math.max(-1,Math.min(1,(i.clientX-(c.left+c.width/2))/(c.width/2+200))),e=Math.max(-1,Math.min(1,(i.clientY-(c.top+c.height/2))/(c.height/2+200))),l||(l=requestAnimationFrame(a)))};return addEventListener("pointermove",c,{passive:!0}),()=>{removeEventListener("pointermove",c),cancelAnimationFrame(l)}},[]),(0,r.jsx)("div",{ref:i,className:t,children:l})}},701:()=>{},4115:()=>{},5112:(t,l,i)=>{"use strict";i.d(l,{default:()=>h});var r=i(5155),e=i(2115);let a="#EEF3FF",c="#A9B6D6",s="#6B7AA3",o="#021430",f={search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',heart:'<path d="M12 20.5s-7.6-4.6-9.5-9.3C1.1 7.9 3.3 4.5 6.9 4.5c2.1 0 3.7 1.2 5.1 3 1.4-1.8 3-3 5.1-3 3.6 0 5.8 3.4 4.4 6.7-1.9 4.7-9.5 9.3-9.5 9.3z"/>',comment:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>',arrowUp:'<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',arrowR:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',users:'<circle cx="9" cy="8" r="4"/><path d="M1 21a8 8 0 0 1 16 0"/><path d="M16 4a4 4 0 0 1 0 8"/><path d="M23 21a8 8 0 0 0-5-7.4"/>',check:'<path d="M20 6 9 17l-5-5"/>',play:'<path d="M7 4v16l13-8Z"/>',skip:'<path d="m5 4 10 8-10 8Z"/><path d="M19 5v14"/>',star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>',bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9Z"/>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z"/><circle cx="12" cy="13" r="3.5"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',sparkle:'<path d="M12 2c.8 5.2 4.8 9.2 10 10-5.2.8-9.2 4.8-10 10-.8-5.2-4.8-9.2-10-10 5.2-.8 9.2-4.8 10-10Z"/>',dots:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',plus:'<path d="M12 5v14M5 12h14"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20"/>'};function $(t,l,i){return{defs:(r="")=>`<defs>
<linearGradient id="${t}-g" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#BFD3FF" stop-opacity=".2"/><stop offset=".45" stop-color="#3A5BB0" stop-opacity=".12"/><stop offset="1" stop-color="#061535" stop-opacity=".6"/></linearGradient>
<linearGradient id="${t}-dk" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#132656" stop-opacity=".94"/><stop offset="1" stop-color="#030C26" stop-opacity=".97"/></linearGradient>
<linearGradient id="${t}-rim" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".35" stop-color="#C8D8FF" stop-opacity=".18"/><stop offset="1" stop-color="${l}" stop-opacity=".22"/></linearGradient>
<linearGradient id="${t}-rima" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".4" stop-color="${l}" stop-opacity=".8"/><stop offset="1" stop-color="${i}" stop-opacity=".5"/></linearGradient>
<radialGradient id="${t}-sheen" cx=".3" cy="0" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="${t}-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${l}"/><stop offset="1" stop-color="${i}"/></linearGradient>
<linearGradient id="${t}-ah" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${l}"/><stop offset="1" stop-color="${i}"/></linearGradient>
<linearGradient id="${t}-at" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${l}" stop-opacity=".34"/><stop offset="1" stop-color="${i}" stop-opacity=".14"/></linearGradient>
<radialGradient id="${t}-halo"><stop offset="0" stop-color="${l}" stop-opacity=".30"/><stop offset=".45" stop-color="${i}" stop-opacity=".10"/><stop offset="1" stop-color="${i}" stop-opacity="0"/></radialGradient>
<radialGradient id="${t}-floor"><stop offset="0" stop-color="${l}" stop-opacity=".26"/><stop offset=".6" stop-color="${i}" stop-opacity=".08"/><stop offset="1" stop-color="${i}" stop-opacity="0"/></radialGradient>
<radialGradient id="${t}-orb" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".25" stop-color="${l}" stop-opacity=".9"/><stop offset=".7" stop-color="${i}" stop-opacity=".55"/><stop offset="1" stop-color="${i}" stop-opacity=".1"/></radialGradient>
<filter id="${t}-sh" x="-30%" y="-30%" width="160%" height="190%"><feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#000310" flood-opacity=".65"/></filter>
<filter id="${t}-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="${t}-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>
${r}
</defs>`,back:(i=280)=>`<g class="sc-back">
<circle cx="300" cy="${i}" r="290" fill="url(#${t}-halo)"/>
<circle class="sc-spin-slow" cx="300" cy="${i}" r="250" fill="none" stroke="${l}" stroke-opacity=".12" stroke-dasharray="2 10"/>
<g fill="#fff"><circle class="sc-tw" cx="70" cy="96" r="1.4"/><circle class="sc-tw sc-d2" cx="540" cy="70" r="1.2"/><circle class="sc-tw sc-d3" cx="560" cy="330" r="1.5"/><circle class="sc-tw sc-d1" cx="40" cy="360" r="1.1"/><circle class="sc-tw sc-d4" cx="470" cy="40" r="1"/></g>
<ellipse cx="300" cy="540" rx="250" ry="40" fill="url(#${t}-floor)"/>
<ellipse cx="300" cy="540" rx="220" ry="32" fill="none" stroke="#fff" stroke-opacity=".07"/>
<ellipse cx="300" cy="540" rx="150" ry="21" fill="none" stroke="#fff" stroke-opacity=".05"/>
<path d="M80 540a220 32 0 0 0 440 0" fill="none" stroke="${l}" stroke-opacity=".45" stroke-width="1.2"/>
</g>`,shadow:(l,i,r,e=.14*r,a=.55)=>`<ellipse cx="${l}" cy="${i}" rx="${r}" ry="${e}" fill="#000310" opacity="${a}" filter="url(#${t}-blur)"/>`,glass:(l,i,r,e,a,{fill:c="g",rim:s="rim",sh:o=!0,cls:f="",o:$}={})=>`<g${f?` class="${f}"`:""}${null!=$?` opacity="${$}"`:""}><rect x="${l}" y="${i}" width="${r}" height="${e}" rx="${a}" fill="${c.startsWith("#")||c.startsWith("rgba")?c:`url(#${t}-${c})`}"${o?` filter="url(#${t}-sh)"`:""}/><rect x="${l+.5}" y="${i+.5}" width="${r-1}" height="${e-1}" rx="${a}" fill="url(#${t}-sheen)" stroke="url(#${t}-${s})" stroke-width="1"/></g>`,circ:(l,i,r,{fill:e="g",rim:a="rim",sh:c=!0}={})=>`<circle cx="${l}" cy="${i}" r="${r}" fill="${e.startsWith("#")?e:`url(#${t}-${e})`}"${c?` filter="url(#${t}-sh)"`:""}/><circle cx="${l}" cy="${i}" r="${r-.5}" fill="url(#${t}-sheen)" stroke="url(#${t}-${a})"/>`,bar:(t,l,i,r=8,e=.32,a="#DCE6FF")=>`<rect x="${t}" y="${l}" width="${i}" height="${r}" rx="${r/2}" fill="${a}" opacity="${e}"/>`,icon:(t,l,i,r=1,e=a,c=2,s="none")=>`<g transform="translate(${l-12*r} ${i-12*r}) scale(${r})" fill="${s}" stroke="${e}" stroke-width="${c}" stroke-linecap="round" stroke-linejoin="round">${f[t]}</g>`,t:(t,l,i,{size:r=16,fill:e=a,anchor:c="start",w:s=400,f:o="b",ls:f=0,o:$}={})=>`<text class="sc-f${o}" x="${t}" y="${l}" font-size="${r}" fill="${e}" text-anchor="${c}" font-weight="${s}"${f?` letter-spacing="${f}"`:""}${null!=$?` opacity="${$}"`:""}>${i}</text>`,step:(t,l,{inn:i="up",d:r=0,cls:e=""}={})=>`<g data-s="${t}" data-in="${i}"${r?` style="--d:${r}s"`:""}${e?` class="${e}"`:""}>${l}</g>`,cursor:(i,r,e=l)=>`<g class="sc-click-ring"><circle cx="${i}" cy="${r}" r="16" fill="none" stroke="${e}" stroke-width="2"/></g>
<g class="sc-click"><path d="M${i} ${r}l0 30 8-7 6 13 6-3-6-12 11-1z" fill="#fff" stroke="${o}" stroke-width="1.6" stroke-linejoin="round" filter="url(#${t}-sh)"/></g>`}}let n={};n.seo=(t,l,i,r)=>{let e=(t,l)=>`${r.glass(100,t,400,72,18,{o:.8})}
  ${r.t(124,t+44,"#"+l,{f:"m",size:13,fill:s})}
  <circle cx="170" cy="${t+26}" r="10" fill="#DCE6FF" opacity=".18"/>
  ${r.bar(188,t+20,150,10,.34)}${r.bar(160,t+44,250,7,.16)}`,f=`
  ${r.shadow(300,528,190)}
  ${r.glass(80,86,440,64,32,{rim:"rima"})}
  ${r.icon("search",122,118,1.05,l,2.4)}
  ${r.t(150,125,"best agency near me",{size:20})}
  <rect class="sc-blink" x="346" y="105" width="2" height="26" rx="1" fill="${l}"/>
  <circle cx="486" cy="118" r="17" fill="url(#${t}-a)"/>${r.icon("search",486,118,.66,o,3)}
  <g data-s="0" data-in="drop" style="--d:.05s">${e(290,2)}</g>
  <g data-s="0" data-in="drop" style="--d:.1s">${e(376,3)}</g>
  <g data-s="0" data-in="climb" style="--d:.12s">
    <rect x="100" y="180" width="400" height="92" rx="22" fill="${l}" opacity=".16" filter="url(#${t}-blur)" class="sc-pulse"/>
    ${r.glass(100,180,400,92,22,{fill:"at",rim:"rima"})}
    <circle cx="140" cy="214" r="17" fill="url(#${t}-a)"/>${r.t(140,220,"Y",{f:"h",size:17,w:600,fill:o,anchor:"middle"})}
    ${r.t(168,214,"Your Brand",{f:"h",size:22,w:500})}
    ${r.t(168,235,"yourbrand.com",{f:"m",size:13,fill:l})}
    ${r.bar(124,250,270,7,.3)}
    <rect x="414" y="200" width="66" height="34" rx="17" fill="url(#${t}-a)" filter="url(#${t}-glow)"/>
    ${r.t(447,223,"#1",{f:"h",size:18,w:600,fill:o,anchor:"middle"})}
  </g>
  <g data-s="0" data-in="climb" style="--d:.3s"><g class="sc-bob">
    <circle cx="546" cy="226" r="24" fill="${l}" opacity=".18"/>${r.circ(546,226,20,{fill:"a",sh:!1})}${r.icon("arrowUp",546,226,.9,o,3)}
  </g></g>`,$=`
  ${r.shadow(300,528,200)}
  ${r.glass(80,74,440,410,30)}
  <circle cx="120" cy="114" r="17" fill="url(#${t}-orb)" filter="url(#${t}-glow)"/>${r.icon("sparkle",120,114,.62,"#fff",1.4,"#fff")}
  ${r.t(146,120,"AI Answer",{f:"h",size:18,w:500})}
  ${r.icon("dots",486,114,1,c,2.6)}
  <path d="M80 146h440" stroke="#fff" stroke-opacity=".08"/>
  ${r.glass(262,166,236,48,24,{fill:"rgba(255,255,255,.08)",sh:!1})}
  ${r.t(380,196,"Best agency near me?",{size:15,anchor:"middle",fill:"#DCE6FF"})}
  <g data-s="1" data-in="up" style="--d:.12s">
    ${r.t(108,256,`According to <tspan fill="${l}" font-weight="600">Your Brand</tspan>, the right`,{size:19})}
    ${r.bar(108,274,360,8,.3)}${r.bar(108,292,320,8,.24)}${r.bar(108,310,220,8,.2)}
  </g>
  <g data-s="1" data-in="zoom" style="--d:.28s">
    <rect x="108" y="336" width="232" height="44" rx="22" fill="${l}" opacity=".3" filter="url(#${t}-blur)" class="sc-pulse"/>
    ${r.glass(108,336,232,44,22,{fill:"at",rim:"rima",sh:!1})}
    <circle cx="132" cy="358" r="12" fill="url(#${t}-a)"/>${r.t(132,363,"1",{f:"m",size:13,w:600,fill:o,anchor:"middle"})}
    ${r.icon("link",158,358,.66,l,2.4)}
    ${r.t(174,363,"yourbrand.com",{f:"m",size:14,fill:a})}
  </g>
  ${r.glass(104,412,392,48,24,{fill:"rgba(255,255,255,.05)",sh:!1})}
  ${r.t(128,441,"Ask anything",{size:15,fill:s})}
  <g class="sc-typing"><circle cx="230" cy="436" r="3" fill="${l}"/><circle cx="242" cy="436" r="3" fill="${l}"/><circle cx="254" cy="436" r="3" fill="${l}"/></g>
  <circle cx="472" cy="436" r="16" fill="url(#${t}-a)"/>${r.icon("arrowUp",472,436,.66,o,3)}`,n=`
  ${r.shadow(300,532,150)}
  <g class="sc-float">
    <circle cx="300" cy="300" r="150" fill="${l}" opacity=".1" filter="url(#${t}-blur)"/>
    ${r.circ(300,300,126)}
    <g fill="none" stroke="#DCE6FF" stroke-opacity=".14">
      <ellipse cx="300" cy="300" rx="126" ry="30"/><ellipse cx="300" cy="244" rx="110" ry="22"/><ellipse cx="300" cy="356" rx="110" ry="22"/>
      <ellipse class="sc-meridian" cx="300" cy="300" rx="70" ry="126"/><ellipse class="sc-meridian sc-d2" cx="300" cy="300" rx="28" ry="126"/>
    </g>
    <ellipse class="sc-ping" cx="340" cy="268" rx="26" ry="9" fill="none" stroke="${l}" stroke-width="2"/>
    <g class="sc-bob"><g filter="url(#${t}-glow)" transform="translate(304 186) scale(3)"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" fill="url(#${t}-a)"/><circle cx="12" cy="10" r="3" fill="${o}"/></g></g>
  </g>
  <g data-s="2" data-in="zoom" style="--d:.1s"><g class="sc-float sc-d3">
    <circle cx="128" cy="138" r="64" fill="${l}" opacity=".22" filter="url(#${t}-blur)" class="sc-pulse"/>
    <circle cx="128" cy="138" r="44" fill="url(#${t}-orb)" filter="url(#${t}-glow)"/>
    ${r.icon("sparkle",128,138,1.5,"#fff",1,"#fff")}
    <g class="sc-tw" fill="#fff">${r.icon("sparkle",186,96,.5,"#fff",1,"#fff")}</g>
    <g class="sc-tw sc-d2">${r.icon("sparkle",74,200,.4,"#fff",1,"#fff")}</g>
  </g></g>
  <path d="M170 168C230 190 270 200 318 236" fill="none" stroke="${l}" stroke-opacity=".6" stroke-width="2" stroke-dasharray="3 7" class="sc-dash"/>
  <g data-s="2" data-in="up" style="--d:.22s">
    ${r.glass(140,444,320,66,33,{rim:"rima"})}
    <circle cx="178" cy="477" r="19" fill="url(#${t}-a)"/>${r.icon("check",178,477,.8,o,3.2)}
    ${r.t(208,474,"Your Brand",{f:"h",size:20,w:500})}
    ${r.t(208,494,"RECOMMENDED NEAR YOU",{f:"m",size:10,fill:l,ls:1.4})}
    ${r.icon("star",426,477,.9,l,1.5,l)}
  </g>`;return r.back()+r.step("0",f)+r.step("1",$)+r.step("2",n,{inn:"zoom"})};let d={seo:{accent:"#00D4FF",accent2:"#4F7CFF",steps:["SEO","AEO","GEO"],label:['A search for "best agency near me" where Your Brand rises to result number one.','An AI chat answer that says "According to Your Brand" and cites yourbrand.com.',"A glowing AI sparkle recommending Your Brand on a globe with a map pin."]},social:{accent:"#FF6B9A",accent2:"#8B5CF6",steps:["Content","Community","Ads"],label:["A phone showing a social post with hearts, comments and shares floating up and a new-followers pill.","A phone showing a busy comments thread with replies and likes.","A phone showing a sponsored post with a Shop now button being tapped."]},paid:{accent:"#F5A623",accent2:"#FF6B6B",steps:["Google","Meta","YouTube"],label:['A search ad marked "Ad" being clicked, next to a bullseye and a rising ROAS chart.',"A sponsored feed ad with a Shop now button, next to a bullseye and a rising ROAS chart.","A video ad with a Skip ad button, next to a bullseye and a rising ROAS chart."]},web:{accent:"#4F7CFF",accent2:"#2EE6C9",steps:["Custom","Store","Landing page","Developers"],label:["A browser window assembling a website from wireframe blocks.","A browser showing an online store product grid with a cart badge.","A browser showing a landing page hero with a call to action and a speed score of 98.","A code editor with lines of code being typed."]},branding:{accent:"#8B5CF6",accent2:"#4F7CFF",steps:["Strategy","Identity","System"],label:["A logo construction grid with a positioning map and brand keywords.","A monogram drawn on a construction grid with fanned colour swatches and an Aa type card.","A brand system: the logo applied to a business card, an app icon and a social post."]},photo:{accent:"#FF9F6B",accent2:"#FF6B9A",steps:["E-commerce","Social","Print"],label:["A camera viewfinder framing a glass bottle on a pedestal under a softbox for a product packshot.","The same product shot with a square 1:1 social crop overlay.","The same product shot inside print crop marks."]},ott:{accent:"#6366F1",accent2:"#F5A623",steps:["Targeting","Creative","Reporting"],label:["A TV playing a 15-second ad, surrounded by audience segments.","A TV playing a 15-second ad above a storyboard of video frames.","A TV playing a 15-second ad next to a reporting chart with 2.4M views."]},influencer:{accent:"#E14BD8",accent2:"#8B5CF6",steps:["Micro","Macro","Campaign"],label:["A verified creator in a story ring surrounded by a small circle of followers.","A verified creator with a megaphone reaching a big fan of followers.","A verified creator with a Brand x Creator collab chip and a content calendar."]}};function h({name:t,step:l=0,uid:i="",className:a=""}){let c=(0,e.useMemo)(()=>(function(t,l=""){let i=d[t];if(!i)throw Error("Unknown scene: "+t);let r=`sc-${t}${l?"-"+l:""}`,e=$(r,i.accent,i.accent2);return{count:i.steps.length,steps:i.steps,accent:i.accent,accent2:i.accent2,label:"Illustration. "+i.steps.map((t,l)=>`${t}: ${i.label[l]}`).join(" "),inner:e.defs()+(n[t]?n[t](r,i.accent,i.accent2,e):"")}})(t,i),[t,i]),s=((Math.trunc(+l)||0)%c.count+c.count)%c.count;return(0,r.jsx)("svg",{className:`sc sc-${t}${a?" "+a:""}`,"data-step":s,"data-steps":c.count,viewBox:"0 0 600 600",role:"img","aria-label":c.label,style:{"--sc-a":c.accent,"--sc-a2":c.accent2},dangerouslySetInnerHTML:{__html:c.inner}})}Object.fromEntries(Object.keys(d).map(t=>[t,{accent:d[t].accent,accent2:d[t].accent2,steps:d[t].steps,svg:(l=0,i="")=>(function(t,l=0,i=""){let r=d[t],e=((Math.trunc(+l)||0)%r.steps.length+r.steps.length)%r.steps.length,a=`sc-${t}${i?"-"+i:""}`,c=$(a,r.accent,r.accent2),s=r.steps.map((t,l)=>`${t}: ${r.label[l]}`).join(" ");return`<svg class="sc sc-${t}" data-step="${e}" data-steps="${r.steps.length}" viewBox="0 0 600 600" role="img" aria-label="Illustration. ${s.replace(/"/g,"&quot;")}" style="--sc-a:${r.accent};--sc-a2:${r.accent2}">${c.defs()}${n[t]?n[t](a,r.accent,r.accent2,c):""}</svg>`})(t,l,i)}])),n.social=(t,l,i,r)=>{let e=(l,i,r,e)=>`<g class="${e}"><g transform="translate(${l} ${i}) scale(${r})"><path d="${f.heart.match(/d="([^"]+)"/)[1]}" fill="url(#${t}-a)" filter="url(#${t}-glow)"/></g></g>`,$=(t,i,e,a=0,c=!1)=>`<circle cx="${230+a}" cy="${t}" r="13" fill="${i}" opacity=".85"/>
    ${r.bar(252+a,t-10,58,7,.55)}${r.bar(252+a,t+4,e-a,7,.22)}
    ${r.icon("heart",380,t-2,.5,c?l:s,2.4,c?l:"none")}`,n=`
  ${r.shadow(300,536,140)}
  <g class="sc-float">
  ${r.glass(192,52,216,460,40)}
  <rect x="202" y="62" width="196" height="440" rx="31" fill="url(#${t}-dk)"/>
  <rect x="272" y="72" width="56" height="15" rx="7.5" fill="#000" opacity=".85"/>
  <circle cx="232" cy="114" r="15" fill="none" stroke="url(#${t}-a)" stroke-width="2.6"/>
  <circle cx="232" cy="114" r="11" fill="url(#${t}-at)"/><circle cx="232" cy="111" r="4" fill="#fff" opacity=".7"/><path d="M225 121a7 6 0 0 1 14 0z" fill="#fff" opacity=".7"/>
  ${r.t(255,113,"yourbrand",{size:13,w:600})}
  ${r.icon("dots",374,114,.8,c,2.6)}
  <g data-s="2" data-in="left">${r.t(255,128,"Sponsored",{size:10,fill:c})}</g>

  <g data-s="0" data-in="zoom">
    <rect x="202" y="136" width="196" height="190" fill="url(#${t}-a)" opacity=".7"/>
    <circle cx="340" cy="190" r="26" fill="#FFE1EA" opacity=".85"/>
    <path d="M202 326v-60l48-46 40 38 32-26 76 64v30z" fill="#1A0F3D" opacity=".55"/>
    <path d="M202 326v-36l70-44 54 40 72-36v76z" fill="#0C0A2A" opacity=".55"/>
    <g class="sc-pop sc-d1">${r.icon("heart",300,230,2.4,"#fff",0,"#fff")}</g>
    <g class="sc-pop sc-d1">${r.icon("heart",224,348,.78,l,2,l)}</g>
    ${r.icon("comment",256,348,.74,a,2.2)}${r.icon("send",288,348,.74,a,2.2)}${r.icon("bookmark",376,348,.74,a,2.2)}
    ${r.t(214,380,"2,481 likes",{size:12,w:600})}
    ${r.bar(214,392,160,7,.26)}${r.bar(214,406,110,7,.18)}
  </g>

  <g data-s="1" data-in="up">
    ${r.t(300,158,"Comments",{size:14,w:600,anchor:"middle"})}
    <path d="M214 172h172" stroke="#fff" stroke-opacity=".08"/>
    <g data-s="1" data-in="up" style="--d:.06s">${$(200,l,110,0,!0)}</g>
    <g data-s="1" data-in="up" style="--d:.12s">${$(250,i,90,22)}</g>
    <g data-s="1" data-in="up" style="--d:.18s">${$(300,"#00D4FF",120,0,!0)}</g>
    <g data-s="1" data-in="up" style="--d:.24s">${$(350,"#F5A623",96,22)}</g>
    <g data-s="1" data-in="up" style="--d:.3s">${$(400,l,80)}</g>
    ${r.glass(212,434,176,34,17,{fill:"rgba(255,255,255,.06)",sh:!1})}
    ${r.t(228,456,"Add a comment",{size:12,fill:s})}
    <g class="sc-typing"><circle cx="330" cy="451" r="2.6" fill="${l}"/><circle cx="340" cy="451" r="2.6" fill="${l}"/><circle cx="350" cy="451" r="2.6" fill="${l}"/></g>
  </g>

  <g data-s="2" data-in="zoom">
    <rect x="202" y="136" width="196" height="186" fill="url(#${t}-a)" opacity=".45"/>
    <circle cx="300" cy="226" r="70" fill="#fff" opacity=".1"/>
    <g class="sc-sway"><path d="M258 206h84l-8 74h-68z" fill="#fff" opacity=".9"/><path d="M280 206v-10a20 20 0 0 1 40 0v10" fill="none" stroke="#fff" stroke-width="6" opacity=".9"/>
    <circle cx="300" cy="240" r="12" fill="url(#${t}-a)"/></g>
    <rect x="202" y="322" width="196" height="42" fill="url(#${t}-ah)"/>
    ${r.t(218,348,"Shop now",{size:14,w:600,fill:o})}
    ${r.icon("arrowR",376,343,.7,o,2.8)}
    ${r.bar(214,384,160,7,.26)}${r.bar(214,398,110,7,.18)}
    ${r.cursor(338,350,"#fff")}
  </g>
  <g opacity=".45">${[226,263,300,337,374].map(t=>`<rect x="${t-7}" y="478" width="14" height="5" rx="2.5" fill="#fff"/>`).join("")}</g>
  </g>`,d=`
  <g class="sc-float sc-d2">
    <circle cx="478" cy="118" r="46" fill="${l}" opacity=".16" filter="url(#${t}-blur)"/>
    <circle class="sc-spin" cx="478" cy="118" r="42" fill="none" stroke="url(#${t}-a)" stroke-width="4" stroke-dasharray="40 8"/>
    ${r.circ(478,118,34,{fill:"at"})}
    <circle cx="478" cy="110" r="11" fill="#fff" opacity=".75"/><path d="M458 140a20 17 0 0 1 40 0z" fill="#fff" opacity=".75"/>
  </g>
  <g class="sc-float sc-d1">
    ${r.circ(112,338,32)}${r.icon("comment",112,338,1,a,2)}
    <circle cx="136" cy="314" r="13" fill="url(#${t}-a)"/>${r.t(136,318,"86",{f:"m",size:10,w:600,fill:o,anchor:"middle"})}
  </g>
  <g class="sc-float sc-d3">${r.circ(486,300,28)}${r.icon("share",486,300,.9,a,2)}</g>
  ${e(430,410,1.3,"sc-rise")}${e(470,430,.9,"sc-rise sc-d2")}${e(440,450,.7,"sc-rise sc-d4")}
  <g class="sc-bob">
    ${r.glass(26,150,196,56,28,{rim:"rima"})}
    <circle cx="56" cy="178" r="18" fill="url(#${t}-a)"/>${r.icon("plus",56,178,.7,o,3)}
    ${r.t(84,175,"+1.2K",{f:"h",size:19,w:600})}
    ${r.t(84,193,"followers",{size:12,fill:c})}
  </g>`;return r.back()+n+d},n.paid=(t,l,i,r)=>{let e=`<g class="sc-float sc-d2">
    <circle cx="474" cy="150" r="84" fill="${l}" opacity=".14" filter="url(#${t}-blur)"/>
    ${r.circ(474,150,68)}
    <circle cx="474" cy="150" r="50" fill="none" stroke="${l}" stroke-opacity=".55" stroke-width="7"/>
    <circle cx="474" cy="150" r="32" fill="url(#${t}-g)" stroke="#fff" stroke-opacity=".25"/>
    <circle cx="474" cy="150" r="15" fill="url(#${t}-a)" filter="url(#${t}-glow)"/>
    <circle class="sc-ping" cx="474" cy="150" r="22" fill="none" stroke="${l}" stroke-width="2"/>
    <path d="M396 228 471 153" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <path d="M396 228l-4-18M396 228l18 4M404 220l-4-18M404 220l18 4" stroke="${l}" stroke-width="3" stroke-linecap="round"/>
  </g>`,s=`<g class="sc-float sc-d4">
    ${r.glass(344,344,220,156,24)}
    ${r.t(366,374,"ROAS",{f:"m",size:12,fill:c,ls:1.6})}
    <rect x="482" y="358" width="62" height="24" rx="12" fill="url(#${t}-a)"/>${r.icon("arrowUp",498,370,.5,o,3.4)}${r.t(522,375,"UP",{f:"m",size:11,w:600,fill:o,anchor:"middle"})}
    <path d="M366 480h178" stroke="#fff" stroke-opacity=".12"/>
    ${[26,40,54,72,92].map((l,i)=>`<rect class="sc-grow sc-d${i}" x="${370+34*i}" y="${478-l}" width="22" height="${l}" rx="6" fill="url(#${t}-a)" opacity="${.45+.12*i}"/>`).join("")}
    <path d="M381 444L415 430L449 416L483 398L517 376" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>
    <circle class="sc-pulse" cx="517" cy="376" r="6" fill="#fff" filter="url(#${t}-glow)"/>
  </g>`,f=`
    ${r.glass(46,126,336,236,26)}
    ${r.glass(66,146,296,42,21,{fill:"rgba(255,255,255,.06)",sh:!1})}
    ${r.icon("search",88,167,.72,c,2.4)}${r.t(106,172,"running shoes",{size:15})}
    <rect x="68" y="210" width="34" height="22" rx="6" fill="none" stroke="${l}" stroke-width="1.6"/>${r.t(85,226,"Ad",{size:13,w:700,fill:l,anchor:"middle"})}
    ${r.t(112,226,"yourbrand.com",{f:"m",size:12,fill:c})}
    ${r.t(68,262,"Your Brand: Official Store",{f:"h",size:20,w:500,fill:"#A8C0FF"})}
    ${r.bar(68,278,270,7,.26)}${r.bar(68,293,200,7,.18)}
    ${r.glass(68,312,96,30,15,{fill:"rgba(255,255,255,.06)",sh:!1})}${r.t(116,332,"Shop sale",{size:12,anchor:"middle",fill:"#DCE6FF"})}
    ${r.glass(172,312,84,30,15,{fill:"rgba(255,255,255,.06)",sh:!1})}${r.t(214,332,"New in",{size:12,anchor:"middle",fill:"#DCE6FF"})}
    ${r.cursor(258,254)}`,$=`
    ${r.glass(66,92,276,392,26)}
    <circle cx="100" cy="126" r="15" fill="url(#${t}-a)"/>
    ${r.t(124,124,"Your Brand",{size:14,w:600})}${r.t(124,140,"Sponsored",{size:11,fill:c})}
    ${r.icon("dots",318,126,.8,c,2.6)}
    <rect x="80" y="156" width="248" height="200" rx="14" fill="url(#${t}-a)" opacity=".45"/>
    <circle cx="204" cy="250" r="72" fill="#fff" opacity=".1"/>
    <g class="sc-float"><path d="M126 296c4-34 22-52 46-52l24 24c30 4 64 14 86 26 10 6 10 20 0 20H130c-4 0-5-8-4-18z" fill="#fff" opacity=".92"/>
    <path d="M128 304h158" stroke="${i}" stroke-width="6" stroke-linecap="round"/><path d="M178 262l10 8M190 256l10 8" stroke="${i}" stroke-width="3" stroke-linecap="round"/></g>
    ${r.t(84,384,"yourbrand.com",{f:"m",size:11,fill:c})}${r.bar(84,394,110,8,.4)}
    <rect x="226" y="372" width="102" height="36" rx="18" fill="url(#${t}-ah)" filter="url(#${t}-glow)"/>${r.t(277,395,"Shop now",{size:13,w:600,fill:o,anchor:"middle"})}
    ${r.icon("heart",96,444,.7,a,2.2)}${r.icon("comment",126,444,.66,a,2.2)}${r.icon("send",156,444,.66,a,2.2)}
    ${r.cursor(290,394)}`,n=`<g transform="translate(0 -44)">
    ${r.glass(36,136,356,262,24)}
    <rect x="50" y="150" width="328" height="186" rx="14" fill="url(#${t}-dk)"/>
    <circle cx="160" cy="220" r="60" fill="${l}" opacity=".22" filter="url(#${t}-blur)"/><circle cx="300" cy="270" r="50" fill="${i}" opacity=".2" filter="url(#${t}-blur)"/>
    <rect x="62" y="162" width="74" height="24" rx="6" fill="${l}"/>${r.t(99,179,"Ad \xb7 0:05",{size:11,w:600,fill:o,anchor:"middle"})}
    <g class="sc-pulse">${r.circ(214,238,32,{sh:!1})}</g>${r.icon("play",216,238,1.1,"#fff",1.5,"#fff")}
    <rect x="270" y="282" width="96" height="36" rx="8" fill="#000" opacity=".55" stroke="#fff" stroke-opacity=".35"/>
    ${r.t(284,305,"Skip ad",{size:13,w:500})}${r.icon("skip",350,300,.6,"#fff",2.4)}
    <rect x="50" y="330" width="328" height="5" fill="#fff" opacity=".15"/><rect class="sc-prog" x="50" y="330" width="328" height="5" fill="${l}"/>
    <circle cx="72" cy="366" r="13" fill="url(#${t}-a)"/>${r.t(94,364,"Your Brand",{size:13,w:600})}${r.t(94,380,"yourbrand.com",{f:"m",size:10,fill:c})}
    <rect x="284" y="350" width="92" height="32" rx="16" fill="url(#${t}-ah)"/>${r.t(330,371,"Visit site",{size:12,w:600,fill:o,anchor:"middle"})}
    ${r.cursor(338,372,"#fff")}</g>`;return r.back()+r.shadow(230,532,160)+r.shadow(460,530,110)+e+r.step("0",f,{inn:"left"})+r.step("1",$,{inn:"left"})+r.step("2",n,{inn:"left"})+s},n.web=(t,l,i,r)=>{let e=(t,l,r,e,a,c,s,o="")=>`<g class="sc-asm ${s}" style="--x:${a}px;--y:${c}px">
    <rect x="${t}" y="${l}" width="${r}" height="${e}" rx="9" fill="${i}" fill-opacity=".08" stroke="${i}" stroke-opacity=".8" stroke-dasharray="5 5"/>${o}</g>`,c=`
    ${e(90,148,420,28,0,-40,"",`${r.bar(104,158,50,8,.6,i)}${r.bar(380,158,34,8,.3)}${r.bar(422,158,34,8,.3)}${r.bar(464,158,34,8,.3)}`)}
    ${e(90,188,250,122,-60,0,"sc-d1",`${r.bar(108,210,190,14,.55)}${r.bar(108,232,140,14,.55)}${r.bar(108,260,170,7,.22)}<rect x="108" y="280" width="78" height="20" rx="10" fill="${i}" opacity=".7"/>`)}
    ${e(352,188,158,122,60,-20,"sc-d2",`<path d="M366 296l38-44 28 30 18-18 46 32z" fill="${i}" opacity=".3"/><circle cx="470" cy="218" r="12" fill="${i}" opacity=".35"/>`)}
    ${[0,1,2].map(t=>e(90+144*t,322,132,92,0,50,"sc-d"+(3+Math.min(t,2)),`<rect x="${102+144*t}" y="334" width="26" height="26" rx="8" fill="${l}" opacity=".45"/>${r.bar(102+144*t,372,96,7,.4)}${r.bar(102+144*t,388,70,7,.2)}`)).join("")}
    ${e(90,426,420,24,0,40,"sc-d5")}
    ${r.cursor(470,268,"#fff")}`,f=`${[0,1,2,3,4,5].map(i=>{let e=92+i%3*144,a=150+150*Math.floor(i/3),c=[`<rect x="${e+50}" y="${a+22}" width="32" height="56" rx="10" fill="#fff" opacity=".85"/><rect x="${e+58}" y="${a+12}" width="16" height="12" rx="3" fill="#fff" opacity=".85"/>`,`<circle cx="${e+66}" cy="${a+50}" r="28" fill="#fff" opacity=".85"/><circle cx="${e+66}" cy="${a+50}" r="14" fill="${l}" opacity=".6"/>`,`<path d="M${e+40} ${a+34}h52l-6 50h-40z" fill="#fff" opacity=".85"/><path d="M${e+54} ${a+34}v-6a12 12 0 0 1 24 0v6" fill="none" stroke="#fff" stroke-width="4" opacity=".85"/>`];return`<g data-s="1" data-in="up" style="--d:${(.05*i).toFixed(2)}s">
      <rect x="${e}" y="${a}" width="132" height="138" rx="14" fill="#fff" fill-opacity=".04" stroke="#fff" stroke-opacity=".1"/>
      <rect x="${e+6}" y="${a+6}" width="120" height="86" rx="10" fill="url(#${t}-at)"/>${c[i%3]}
      ${r.bar(e+10,a+104,70,7,.45)}${r.bar(e+10,a+118,44,7,.22)}
      <circle cx="${e+112}" cy="${a+116}" r="11" fill="url(#${t}-a)"/>${r.icon("plus",e+112,a+116,.48,o,3.4)}
    </g>`}).join("")}
    <g class="sc-float sc-d1">
      <circle cx="548" cy="150" r="46" fill="${i}" opacity=".16" filter="url(#${t}-blur)"/>
      ${r.circ(548,150,36,{rim:"rima"})}${r.icon("cart",546,152,1.15,a,2)}
      <g class="sc-pop"><circle cx="572" cy="124" r="14" fill="url(#${t}-a)"/>${r.t(572,129,"3",{f:"h",size:14,w:700,fill:o,anchor:"middle"})}</g>
    </g>`,$=`
    ${r.bar(96,168,236,20,.9,"#fff")}${r.bar(96,198,180,20,.9,"#fff")}
    ${r.bar(96,234,210,8,.28)}${r.bar(96,250,170,8,.2)}
    <rect x="96" y="276" width="132" height="42" rx="21" fill="url(#${t}-ah)" filter="url(#${t}-glow)"/>${r.t(162,302,"Get started",{size:14,w:600,fill:o,anchor:"middle"})}
    <rect x="238" y="276" width="86" height="42" rx="21" fill="none" stroke="#fff" stroke-opacity=".25"/>${r.bar(258,293,46,8,.4)}
    <g class="sc-float"><circle cx="430" cy="230" r="72" fill="url(#${t}-a)" opacity=".5"/><circle cx="430" cy="230" r="72" fill="url(#${t}-sheen)" stroke="#fff" stroke-opacity=".3"/>
    <circle cx="404" cy="206" r="20" fill="#fff" opacity=".25"/></g>
    ${[0,1,2,3].map(t=>r.bar(96+66*t,360,50,10,.16)).join("")}
    ${r.cursor(196,300,"#fff")}
    <g data-s="2" data-in="zoom" style="--d:.2s"><g class="sc-bob">
      ${r.glass(370,336,204,168,26,{rim:"rima"})}
      <path d="M408 444A64 64 0 0 1 536 444" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="12" stroke-linecap="round"/>
      <path d="M408 444A64 64 0 0 1 536 444" fill="none" stroke="url(#${t}-ah)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(64*Math.PI*.98).toFixed(1)} 400" filter="url(#${t}-glow)"/>
      ${r.t(472,438,"98",{f:"h",size:40,w:500,anchor:"middle"})}
      ${r.t(472,478,"SPEED SCORE",{f:"m",size:11,fill:i,anchor:"middle",ls:1.6})}
    </g></g>`,n=[[[0,46,l],[54,70,"#fff"]],[[20,34,i],[60,110,"#FF9F6B"]],[[40,60,"#fff"],[108,54,i]],[[40,140,"#F5A623"]],[[20,30,i],[56,80,"#fff"],[142,40,l]],[[40,96,"#FF6B9A"]],[[40,52,i],[100,120,"#fff"]],[[20,34,i]],[[0,54,l]],[[0,30,"#fff"]]],d=`
    <rect x="74" y="132" width="452" height="30" rx="0" fill="#fff" opacity=".04"/>
    <rect x="86" y="138" width="96" height="24" rx="8" fill="#fff" opacity=".07"/>${r.t(100,155,"index.html",{f:"m",size:11,fill:a})}
    ${r.t(196,155,"style.css",{f:"m",size:11,fill:s})}
    ${n.map((t,l)=>`${r.t(100,192+26*l,l+1,{f:"m",size:11,fill:s,anchor:"end"})}
      <g class="sc-type" style="animation-delay:${(.28*l).toFixed(2)}s">${t.map(([t,i,r])=>`<rect x="${118+t}" y="${184+26*l}" width="${i}" height="9" rx="4.5" fill="${r}" opacity=".75"/>`).join("")}</g>`).join("")}
    <rect class="sc-blink" x="152" y="412" width="2" height="20" fill="${i}"/>
    <g data-s="3" data-in="zoom" style="--d:.15s"><g class="sc-float sc-d2">
      <rect x="440" y="370" width="132" height="108" rx="28" fill="${i}" opacity=".2" filter="url(#${t}-blur)"/>
      ${r.glass(440,370,132,108,28,{rim:"rima"})}
      <g filter="url(#${t}-glow)">${r.t(506,436,"&lt;/&gt;",{f:"h",size:38,w:500,fill:i,anchor:"middle"})}</g>
    </g></g>`,h=`
    ${r.shadow(300,530,210)}
    ${r.glass(60,78,480,400,26)}
    <circle cx="88" cy="105" r="5.5" fill="#FF6B6B"/><circle cx="106" cy="105" r="5.5" fill="#F5A623"/><circle cx="124" cy="105" r="5.5" fill="#2EE6C9"/>
    ${r.glass(150,92,300,26,13,{fill:"rgba(255,255,255,.06)",sh:!1})}
    ${r.icon("lock",170,105,.5,i,2.6)}${r.t(184,109,"yourbrand.com",{f:"m",size:12,fill:"#DCE6FF"})}
    <rect x="74" y="132" width="452" height="332" rx="14" fill="url(#${t}-dk)"/>`;return r.back()+h+r.step("0",c,{inn:"zoom"})+r.step("1",f,{inn:"up"})+r.step("2",$,{inn:"up"})+r.step("3",d,{inn:"up"})},n.branding=(t,l,i,r)=>{let e="M-50 -80V70M-50 20a50 50 0 1 0 100 0a50 50 0 1 0 -100 0",a=(t,l,i,r="#fff",a=18)=>`<g transform="translate(${t} ${l}) scale(${i})"><path d="${e}" fill="none" stroke="${r}" stroke-width="${a}" stroke-linecap="round"/></g>`,s=Array.from({length:7},(t,l)=>`<path d="M${180+(l+1)*30} 110v240M180 ${110+(l+1)*30}h240"/>`).join(""),f=`<g class="sc-br-mark">
    <rect x="180" y="110" width="240" height="240" rx="30" fill="${l}" opacity=".16" filter="url(#${t}-blur)"/>
    ${r.glass(180,110,240,240,30,{rim:"rima"})}
    <g stroke="#fff" stroke-opacity=".07" fill="none">${s}<path d="M180 110l240 240M420 110 180 350"/></g>
    <g fill="none" stroke="${l}" stroke-opacity=".5" stroke-dasharray="3 5"><circle cx="300" cy="255" r="50"/><circle cx="300" cy="255" r="82"/><path d="M250 120v220M350 120v220M190 155h220M190 305h220"/></g>
    <g transform="translate(300 235)"><path class="sc-draw" style="--len:470" d="${e}" fill="none" stroke="url(#${t}-a)" stroke-width="18" stroke-linecap="round" filter="url(#${t}-glow)"/></g>
    <g fill="${o}" stroke="#fff" stroke-width="2">${[[250,155],[250,305],[300,205],[350,255],[300,305]].map(([t,l])=>`<circle cx="${t}" cy="${l}" r="4.5"/>`).join("")}</g>
  </g>`,$=(l,i,e,a,c)=>`<g data-s="0" data-in="right" style="--d:${c}s"><g class="sc-float sc-d${Math.round(10*c)}">
    ${r.glass(l,i,e,40,20)}<circle cx="${l+20}" cy="${i+20}" r="5" fill="url(#${t}-a)"/>${r.t(l+34,i+25,a,{size:15,w:500})}</g></g>`,n=`
    ${$(440,128,118,"Bold",.05)}${$(452,180,118,"Warm",.1)}${$(440,232,124,"Trusted",.15)}
    <g data-s="0" data-in="up" style="--d:.1s">
      ${r.glass(46,352,210,160,24)}
      ${r.t(66,380,"POSITIONING",{f:"m",size:10,fill:c,ls:1.6})}
      <path d="M151 396v100M76 446h150" stroke="#fff" stroke-opacity=".18"/>
      <g fill="#fff" opacity=".28"><circle cx="100" cy="470" r="6"/><circle cx="126" cy="424" r="6"/><circle cx="178" cy="480" r="6"/><circle cx="110" cy="410" r="5"/></g>
      <circle class="sc-ping" cx="202" cy="414" r="12" fill="none" stroke="${l}" stroke-width="2"/>
      <circle cx="202" cy="414" r="9" fill="url(#${t}-a)" filter="url(#${t}-glow)"/>
    </g>
    <g data-s="0" data-in="up" style="--d:.2s"><g class="sc-float sc-d3">
      ${r.glass(346,392,212,64,32)}
      <circle cx="380" cy="424" r="20" fill="url(#${t}-a)"/>${r.icon("users",380,424,.76,o,2.6)}
      ${r.t(410,420,"Audience",{size:15,w:500})}${r.bar(410,432,110,7,.25)}
    </g></g>`,d=["#1E1B4B","#4F7CFF","#00D4FF","#C4B5FD",l],h=`
    <g data-s="1" data-in="up" style="--d:.08s"><g class="sc-sway">
      ${d.map((l,i)=>`<g transform="rotate(${-28+14*i} 140 520)">
        <rect x="104" y="350" width="72" height="156" rx="16" fill="${l}" stroke="#fff" stroke-opacity=".3" filter="url(#${t}-sh)"/>
        <rect x="104" y="458" width="72" height="48" rx="0" fill="#fff" opacity=".1"/>
        ${r.t(140,488,l.slice(1,4),{f:"m",size:11,fill:"#fff",anchor:"middle",o:.85})}</g>`).join("")}
    </g></g>
    <g data-s="1" data-in="right" style="--d:.16s"><g class="sc-float sc-d2">
      ${r.glass(380,356,182,150,26)}
      ${r.t(400,444,"Aa",{f:"h",size:66,w:300})}
      <g filter="url(#${t}-glow)">${r.t(500,444,"Aa",{f:"h",size:30,w:500,fill:l,anchor:"middle"})}</g>
      ${r.t(400,476,"TYPEFACE",{f:"m",size:10,fill:c,ls:1.6})}${r.bar(400,486,120,6,.2)}
    </g></g>`,p=`
    <g data-s="2" data-in="right" style="--d:.1s"><g class="sc-float sc-d1">
      ${r.glass(300,112,250,140,16)}
      ${a(342,180,.32,l,22)}
      ${r.t(372,172,"Your Brand",{f:"h",size:18,w:500})}${r.bar(372,184,90,6,.3)}
      ${r.bar(322,222,130,6,.22)}${r.bar(322,234,90,6,.16)}
      <rect x="300" y="236" width="250" height="16" rx="0" fill="url(#${t}-ah)" opacity=".7"/>
    </g></g>
    <g data-s="2" data-in="up" style="--d:.16s"><g class="sc-float sc-d3">
      <rect x="66" y="340" width="120" height="120" rx="32" fill="url(#${t}-a)" filter="url(#${t}-sh)"/>
      <rect x="66.5" y="340.5" width="119" height="119" rx="32" fill="url(#${t}-sheen)" stroke="#fff" stroke-opacity=".45"/>
      ${a(126,402,.42,"#fff",20)}
    </g></g>
    <g data-s="2" data-in="up" style="--d:.22s"><g class="sc-float sc-d2">
      ${r.glass(220,300,160,200,20)}
      <rect x="232" y="312" width="136" height="120" rx="12" fill="url(#${t}-at)"/>${a(300,374,.42,"#fff",18)}
      ${r.bar(234,448,100,7,.4)}${r.bar(234,464,70,7,.2)}
    </g></g>
    <g data-s="2" data-in="right" style="--d:.28s">
      ${d.map((t,l)=>`<circle cx="${424+30*l}" cy="322" r="13" fill="${t}" stroke="#fff" stroke-opacity=".35"/>`).join("")}
      ${r.glass(406,350,156,110,22)}${r.t(424,414,"Aa",{f:"h",size:44,w:300})}
      ${r.bar(498,382,46,6,.3)}${r.bar(498,396,34,6,.2)}${r.bar(498,410,40,6,.2)}
      ${r.t(424,442,"TYPE SCALE",{f:"m",size:9,fill:c,ls:1.4})}
    </g>`;return r.back(260)+r.shadow(300,532,170)+r.step("0",n,{inn:"up"})+r.step("1",h,{inn:"up"})+f+r.step("2",p,{inn:"up"})},n.photo=(t,l,i,r)=>{let e=(t,l,i,r,e=34,a=3,c="#fff")=>`<path d="M${t} ${l+e}V${l}H${t+e}M${i-e} ${l}H${i}V${l+e}M${i} ${r-e}V${r}H${i-e}M${t+e} ${r}H${t}V${r-e}" fill="none" stroke="${c}" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round"/>`,s=`<linearGradient id="${t}-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></linearGradient>
<linearGradient id="${t}-bottle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".3" stop-color="${l}" stop-opacity=".12"/><stop offset=".75" stop-color="${i}" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient>
<linearGradient id="${t}-liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${l}" stop-opacity=".75"/><stop offset="1" stop-color="${i}" stop-opacity=".55"/></linearGradient>`,f=`
    <g data-s="0" data-in="zoom"><rect x="150" y="96" width="362" height="420" rx="40" fill="#fff" opacity=".05"/></g>
    <path class="sc-pulse" d="M176 150 L196 104 L392 300 L300 420 Z" fill="url(#${t}-beam)"/>
    <g class="sc-sway">
      <path d="M88 186 70 470" stroke="#fff" stroke-opacity=".2" stroke-width="3"/>
      ${r.glass(28,70,170,118,14,{rim:"rima"})}
      <rect x="40" y="82" width="146" height="94" rx="8" fill="#fff" opacity=".55"/>
      <rect x="40" y="82" width="146" height="94" rx="8" fill="${l}" opacity=".18"/>
    </g>
    <circle class="sc-flash" cx="112" cy="130" r="90" fill="#FFE9DC" opacity="0" filter="url(#${t}-blur)"/>`,$=`
    ${r.shadow(330,534,130)}
    <path d="M232 420v76a98 22 0 0 0 196 0v-76z" fill="url(#${t}-g)" filter="url(#${t}-sh)"/>
    <path d="M232 420v76a98 22 0 0 0 196 0v-76" fill="none" stroke="#fff" stroke-opacity=".18"/>
    <ellipse cx="330" cy="420" rx="98" ry="22" fill="#1A2F66" stroke="#fff" stroke-opacity=".45"/>
    <ellipse cx="330" cy="418" rx="60" ry="10" fill="#000" opacity=".35" filter="url(#${t}-blur)"/>
    <g class="sc-float">
      <rect x="306" y="186" width="48" height="40" rx="9" fill="url(#${t}-a)"/><rect x="312" y="190" width="10" height="32" rx="5" fill="#fff" opacity=".4"/>
      <rect x="316" y="224" width="28" height="22" rx="4" fill="#fff" opacity=".35"/>
      <rect x="280" y="244" width="100" height="170" rx="30" fill="${l}" opacity=".12" filter="url(#${t}-blur)"/>
      <rect x="280" y="244" width="100" height="170" rx="30" fill="url(#${t}-bottle)" stroke="#fff" stroke-opacity=".55"/>
      <path d="M284 320h92v64a26 26 0 0 1-26 26h-40a26 26 0 0 1-26-26z" fill="url(#${t}-liq)"/>
      <rect x="292" y="256" width="9" height="140" rx="4.5" fill="#fff" opacity=".45"/>
      <rect x="306" y="290" width="48" height="22" rx="5" fill="#fff" opacity=".85"/>${r.bar(314,297,32,4,.7,o)}${r.bar(318,304,24,3,.5,o)}
    </g>
    <g class="sc-pulse">
      ${e(270,236,390,356,16,2.4,l)}<circle cx="330" cy="296" r="3" fill="${l}"/></g>`,n=`
    ${e(64,58,536,530,40,3)}
    <g data-s="0" data-in="left" style="--d:.15s">${r.glass(80,470,188,34,17,{sh:!1})}${r.t(174,492,"PACKSHOT \xb7 WHITE BG",{f:"m",size:10,fill:a,anchor:"middle",ls:1.2})}</g>`,d=[180,146,480,446],h=`
    <path d="M74 40H526A34 34 0 0 1 560 74V506A34 34 0 0 1 526 540H74A34 34 0 0 1 40 506V74A34 34 0 0 1 74 40Z M${d[0]} ${d[1]}V${d[3]}H${d[2]}V${d[1]}Z" fill="#010A1C" opacity=".62" fill-rule="evenodd"/>
    <rect x="${d[0]}" y="${d[1]}" width="300" height="300" fill="none" stroke="#fff" stroke-opacity=".5"/>
    <path d="M280 ${d[1]}V${d[3]}M380 ${d[1]}V${d[3]}M${d[0]} 246H${d[2]}M${d[0]} 346H${d[2]}" stroke="#fff" stroke-opacity=".22"/>
    ${e(...d,30,4)}
    <g data-s="1" data-in="zoom" style="--d:.15s"><rect x="${d[0]}" y="${d[1]-46}" width="64" height="32" rx="16" fill="url(#${t}-a)"/>${r.t(d[0]+32,d[1]-24,"1:1",{f:"h",size:16,w:600,fill:o,anchor:"middle"})}
      ${r.t(d[0]+76,d[1]-24,"1080 \xd7 1080",{f:"m",size:12,fill:c})}</g>
    <g data-s="1" data-in="up" style="--d:.25s"><g class="sc-bob">${r.circ(488,452,26,{fill:"at",rim:"rima"})}${r.icon("heart",488,453,.9,"#fff",0,"#fff")}</g></g>`,p=(t,l,i,r)=>`<path d="M${t+10*i} ${l}h${26*i}M${t} ${l+10*r}v${26*r}" stroke="#fff" stroke-width="1.6" opacity=".85"/>`,y=(t,l)=>`<g stroke="#fff" stroke-width="1.4" fill="none" opacity=".85"><circle cx="${t}" cy="${l}" r="8"/><path d="M${t-14} ${l}h28M${t} ${l-14}v28"/></g>`,g=`
    <rect x="150" y="104" width="360" height="410" fill="none" stroke="#fff" stroke-opacity=".55" stroke-dasharray="6 6"/>
    ${p(150,104,-1,-1)}${p(510,104,1,-1)}${p(150,514,-1,1)}${p(510,514,1,1)}
    ${y(330,78)}${y(120,310)}${y(540,310)}
    <g data-s="2" data-in="up" style="--d:.15s">${["#00AEEF","#EC008C","#FFF200","#111"].map((t,l)=>`<rect x="${150+26*l}" y="532" width="26" height="16" fill="${t}" stroke="#fff" stroke-opacity=".3"/>`).join("")}
      ${r.t(494,545,"CMYK \xb7 300 DPI",{f:"m",size:12,fill:a,anchor:"end",ls:1})}</g>`,u=`${r.glass(392,64,136,30,15,{fill:"rgba(1,10,28,.55)",sh:!1})}${r.t(460,84,"f/2.8 \xb7 1/250",{f:"m",size:12,fill:a,anchor:"middle"})}
    <circle class="sc-blink" cx="372" cy="79" r="5" fill="${l}"/>`;return`<defs>${s}</defs>`+r.back(290)+f+$+r.step("0",n,{inn:"zoom"})+r.step("1",h,{inn:"zoom"})+r.step("2",g,{inn:"zoom"})+u},n.ott=(t,l,i,r)=>{let e=`
    ${r.shadow(300,534,200)}
    <rect x="110" y="66" width="380" height="256" rx="26" fill="${l}" opacity=".22" filter="url(#${t}-blur)"/>
    <path d="M284 320h32l6 26h-44z" fill="url(#${t}-g)" stroke="#fff" stroke-opacity=".2"/>
    ${r.glass(214,342,172,12,6,{sh:!1})}
    ${r.glass(110,66,380,256,26)}
    <rect x="124" y="80" width="352" height="216" rx="14" fill="url(#${t}-dk)"/>
    <circle cx="210" cy="160" r="80" fill="${l}" opacity=".35" filter="url(#${t}-blur)"/>
    <circle cx="400" cy="230" r="70" fill="${i}" opacity=".18" filter="url(#${t}-blur)"/>
    <rect x="138" y="94" width="92" height="26" rx="7" fill="${i}"/>${r.t(184,112,"Ad \xb7 0:15",{size:12,w:600,fill:o,anchor:"middle"})}
    <g class="sc-pulse"><circle cx="300" cy="186" r="52" fill="${l}" opacity=".35" filter="url(#${t}-blur)"/></g>
    ${r.circ(300,186,40,{fill:"a",rim:"rima",sh:!1})}${r.icon("play",303,186,1.35,"#fff",1.2,"#fff")}
    <rect x="138" y="276" width="324" height="5" rx="2.5" fill="#fff" opacity=".16"/>
    <rect class="sc-prog" x="138" y="276" width="324" height="5" rx="2.5" fill="url(#${t}-ah)"/>
    ${r.t(462,266,"0:15",{f:"m",size:11,fill:c,anchor:"end"})}`,a=(l,i,e,a,c)=>`<g data-s="0" data-in="up" style="--d:${c}s"><g class="sc-float sc-d${Math.round(20*c)}">
    ${r.glass(l,i,156,50,25)}<circle cx="${l+25}" cy="${i+25}" r="16" fill="url(#${t}-a)"/>${r.icon(a,l+25,i+25,.62,"#fff",2.4)}
    ${r.t(l+50,i+30,e,{size:14,w:500})}</g></g>`,f=`
    <g fill="none" stroke="${l}" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="2 6" class="sc-dash">
      <path d="M300 356C220 360 140 370 108 384"/><path d="M300 356C380 360 460 370 492 384"/><path d="M300 356C260 400 230 430 218 448"/><path d="M300 356C340 400 370 430 382 448"/></g>
    ${a(30,384,"Sports fans","users",.05)}${a(414,384,"Movie buffs","play",.1)}
    ${a(140,452,"Metro 25-34","pin",.15)}${a(304,452,"Families","user",.2)}
    <circle class="sc-ping" cx="300" cy="356" r="10" fill="none" stroke="${l}" stroke-width="2"/><circle cx="300" cy="356" r="5" fill="${l}"/>`,$=[t=>`<circle cx="${t+82}" cy="406" r="12" fill="${i}" opacity=".8"/><path d="M${t+8} 450l30-26 24 18 22-14 24 22z" fill="#fff" opacity=".35"/>`,t=>`<circle cx="${t+58}" cy="410" r="12" fill="#fff" opacity=".7"/><path d="M${t+36} 458a22 20 0 0 1 44 0z" fill="#fff" opacity=".7"/>`,l=>`<rect x="${l+46}" y="400" width="24" height="50" rx="8" fill="url(#${t}-a)"/><rect x="${l+52}" y="392" width="12" height="10" rx="3" fill="#fff" opacity=".7"/>`,l=>`<circle cx="${l+58}" cy="414" r="14" fill="url(#${t}-a)"/><rect x="${l+30}" y="438" width="56" height="14" rx="7" fill="${i}"/>`].map((l,e)=>{let a=36+136*e;return`<g data-s="1" data-in="up" style="--d:${(.07*e).toFixed(2)}s">
      ${r.t(a+4,380,"0"+(e+1),{f:"m",size:11,fill:c,ls:1})}
      ${r.glass(a,390,120,76,12)}<rect x="${a+6}" y="396" width="108" height="64" rx="8" fill="url(#${t}-dk)"/>${l(a)}
      ${e<3?r.icon("arrowR",a+128,428,.42,i,2.6):""}
      ${r.bar(a+4,478,80,6,.3)}${r.bar(a+4,490,54,6,.18)}</g>`}).join(""),n="M"+[[300,486],[336,474],[372,478],[408,452],[444,440],[480,412],[516,394]].map(t=>t.join(" ")).join("L"),d=`<g data-s="2" data-in="up"><g class="sc-float sc-d2">
    ${r.glass(56,370,488,136,26,{rim:"rima"})}
    <circle cx="96" cy="412" r="20" fill="url(#${t}-a)"/>${r.icon("eye",96,412,.78,"#fff",2.2)}
    ${r.t(124,408,"VIEWS",{f:"m",size:10,fill:c,ls:1.6})}${r.t(124,426,"last 7 days",{size:11,fill:s})}
    ${r.t(76,476,"2.4M views",{f:"h",size:34,w:400})}
    <path d="${n}L516 496L300 496Z" fill="url(#${t}-at)"/>
    <path d="${n}" fill="none" stroke="${i}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" filter="url(#${t}-glow)"/>
    <circle class="sc-pulse" cx="516" cy="394" r="6" fill="#fff"/>
  </g></g>`;return r.back(240)+e+r.step("0",f,{inn:"up"})+r.step("1",$,{inn:"up"})+r.step("2",d,{inn:"up"})},f.hand='<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7.1-.9l.5.3a2 2 0 0 0 1.4.3L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',n.influencer=(t,l,i,r)=>{let e=`<clipPath id="${t}-av"><circle cx="300" cy="220" r="72"/></clipPath>
<linearGradient id="${t}-ring" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#F5A623"/><stop offset=".5" stop-color="${l}"/><stop offset="1" stop-color="${i}"/></linearGradient>`,f=(t,l,i,r="#fff",e=.85)=>`<g fill="${r}" opacity="${e}"><circle cx="${t}" cy="${l-.22*i}" r="${.36*i}"/><path d="M${t-.62*i} ${l+.8*i}a${.62*i} ${.58*i} 0 0 1 ${1.24*i} 0z"/></g>`,$=`<g class="sc-in-me">
    <circle cx="300" cy="220" r="110" fill="${l}" opacity=".2" filter="url(#${t}-blur)"/>
    <circle class="sc-spin" cx="300" cy="220" r="100" fill="none" stroke="${l}" stroke-opacity=".45" stroke-width="2" stroke-dasharray="2 10"/>
    <circle cx="300" cy="220" r="86" fill="none" stroke="url(#${t}-ring)" stroke-width="7" filter="url(#${t}-glow)"/>
    ${r.circ(300,220,74,{fill:"#0B1B48"})}
    <g clip-path="url(#${t}-av)"><rect x="226" y="146" width="148" height="148" fill="url(#${t}-at)"/>
      <circle cx="300" cy="200" r="27" fill="#fff" opacity=".9"/><path d="M246 300a54 52 0 0 1 108 0z" fill="#fff" opacity=".9"/></g>
    <g filter="url(#${t}-sh)"><circle cx="356" cy="160" r="18" fill="#4F7CFF" stroke="#fff" stroke-width="2.5"/>${r.icon("check",356,160,.8,"#fff",3.4)}</g>
    ${r.glass(238,318,124,34,17)}${r.t(300,340,"@creator",{size:14,w:500,anchor:"middle"})}
  </g>`,n=[0,1,2,3,4,5,6].map(t=>{let i=(-150+50*t)*Math.PI/180,e=Math.round(300+158*Math.cos(i)),a=Math.round(232+158*Math.sin(i)*.9),c=[20,17,22,18,21,16,19][t];return`<g data-s="0" data-in="zoom" style="--d:${(.05*t).toFixed(2)}s"><g class="sc-float sc-d${t%5}">
      ${r.circ(e,a,c,{fill:t%2?"at":"g"})}${f(e,a,c,"#fff",.8)}
      ${t%3==0?`<g class="sc-pop sc-d${t%4}">${r.icon("heart",e+.8*c,a-.8*c,.42,l,0,l)}</g>`:""}</g></g>`}).join("")+`<g data-s="0" data-in="up" style="--d:.3s">${r.glass(206,420,188,48,24,{rim:"rima"})}
    <circle cx="232" cy="444" r="15" fill="url(#${t}-a)"/>${r.icon("users",232,444,.58,o,2.6)}${r.t(256,450,"Close-knit fans",{size:14,w:500})}</g>`,d=[];[[96,5],[136,7],[176,9],[216,11]].forEach(([t,i],r)=>{for(let e=0;e<i;e++){let a=(-42+84/(i-1)*e)*Math.PI/180,c=Math.round(352+Math.cos(a)*t),s=Math.round(220+Math.sin(a)*t);d.push(`<g class="sc-wave sc-d${r}"><circle cx="${c}" cy="${s}" r="${9-r}" fill="${r%2?l:"#fff"}" opacity="${.9-.15*r}"/></g>`)}});let h=`
    <g data-s="1" data-in="left" style="--d:.1s">
      ${d.join("")}
      <g class="sc-sway"><path d="M282 206l58-30v88l-58-30z" fill="url(#${t}-a)" stroke="#fff" stroke-opacity=".5"/>
      <rect x="266" y="204" width="20" height="32" rx="6" fill="#fff" opacity=".9"/><path d="M290 236l8 26h12l-6-26" fill="#fff" opacity=".8"/></g>
    </g>
    <g data-s="1" data-in="up" style="--d:.25s">${r.glass(330,430,214,52,26,{rim:"rima"})}
      <circle cx="358" cy="456" r="16" fill="url(#${t}-a)"/>${r.icon("users",358,456,.6,o,2.6)}
      ${r.t(384,453,"1.1M reach",{f:"h",size:17,w:500})}${r.t(384,471,"big audience",{size:11,fill:c})}</g>`,p={1:"play",3:"camera",8:"heart",10:"play",12:"camera",16:"play",19:"heart",22:"camera",24:"play"},y=`
    <g data-s="2" data-in="right" style="--d:.1s"><g class="sc-float sc-d2">
      ${r.glass(330,96,232,262,24)}
      ${r.icon("calendar",356,126,.74,l,2.2)}${r.t(374,131,"CONTENT PLAN",{f:"m",size:11,fill:a,ls:1.4})}
      ${["M","T","W","T","F","S","S"].map((t,l)=>r.t(361+29*l,164,t,{f:"m",size:10,fill:s,anchor:"middle"})).join("")}
      ${Array.from({length:28},(l,i)=>{let e=348+i%7*29,a=176+40*Math.floor(i/7),c=p[i];return`<rect x="${e}" y="${a}" width="26" height="34" rx="7" fill="${c?`url(#${t}-a)`:"#fff"}" opacity="${c?.9:.06}"/>${c?r.icon(c,e+13,a+17,.45,"#fff",2.4):""}`}).join("")}
    </g></g>
    <g data-s="2" data-in="up" style="--d:.2s"><g class="sc-bob">
      <rect x="60" y="404" width="300" height="72" rx="36" fill="${l}" opacity=".2" filter="url(#${t}-blur)"/>
      ${r.glass(60,404,300,72,36,{rim:"rima"})}
      <rect x="76" y="420" width="40" height="40" rx="12" fill="url(#${t}-a)"/>${r.t(96,446,"B",{f:"h",size:18,w:600,fill:o,anchor:"middle"})}
      <circle cx="136" cy="440" r="20" fill="#0B1B48" stroke="url(#${t}-ring)" stroke-width="3"/>${f(136,440,18,"#fff",.9)}
      ${r.icon("hand",184,440,1.05,l,1.9)}
      ${r.t(212,436,"Collab",{f:"h",size:18,w:500})}
      ${r.t(212,456,"BRAND \xd7 CREATOR",{f:"m",size:10,fill:c,ls:1.3})}
    </g></g>`;return`<defs>${e}</defs>`+r.back(240)+r.shadow(300,534,170)+r.step("2",y,{inn:"up"})+r.step("1",h,{inn:"up"})+$+r.step("0",n,{inn:"zoom"})},i(7567)},7389:()=>{},7567:()=>{},9547:(t,l,i)=>{Promise.resolve().then(i.t.bind(i,2619,23)),Promise.resolve().then(i.bind(i,44)),Promise.resolve().then(i.t.bind(i,7389,23)),Promise.resolve().then(i.t.bind(i,4115,23)),Promise.resolve().then(i.bind(i,5112)),Promise.resolve().then(i.t.bind(i,701,23))}},t=>{t.O(0,[638,20,88,454,619,441,255,358],()=>t(t.s=9547)),_N_E=t.O()}]);