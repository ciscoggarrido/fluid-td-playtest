//# allFunctionsCalledOnLoad
import{d as e,s as t}from"./level-catalog-Kz_3MJmo.js";import{n,r,t as i}from"./squares-BRvLTPzg.js";import{r as a}from"./frame-DhaAksmx.js";import{n as o,t as s}from"./look-DLGP5bGD.js";import{t as c}from"./tokens-U7Gae36u.js";import{a as l,i as u,n as d}from"./writing-CH_MurHo.js";import{t as f}from"./boot-cover-BCMnKiDp.js";import{c as p,s as m}from"./out-of-sight-BPyYUnom.js";/* empty css              */var h=3.4,g=4,_=24;function v(e,t,n=1){let r=Math.max(2,Math.round(Math.max(2,e/620)*n))/n;return{cell:r,cols:Math.ceil(e/r),rows:Math.ceil(t/r)}}var y=e=>`vec3(${[0,2,4].map(t=>(parseInt(e.slice(t,t+2),16)/255).toFixed(4)).join(`,`)})`;`#version 300 es
precision highp float;precision highp sampler2D;
uniform sampler2D map,swell;uniform vec2 size,off,span;uniform vec3 eye,cx,cy,cz,sun;uniform float focal,t,done,begin,top;uniform vec4 box[${_}],wide[${_}],gate[${g}],hq;out vec4 o;
float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}
float order(vec2 a){return (b2(a*.25)*.25+b2(a*.5))*.25+b2(a)+.0078;}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float soft(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
vec4 at(vec2 p){return textureLod(map,p/span+.5,0.);}
vec4 gloom(vec2 p){return textureLod(swell,p/span+.5,0.);}
/** The land with what lies on it. Gloom never lies on the sea. */
float ground(vec2 p){float z=at(p).r;return z*${h}+(z>.02?gloom(p).r:0.);}
/** The nearest box on a ray: how far, which side of it, and which one. */
float boxes(vec3 a,vec3 d,out vec3 n,out float who){float best=1e9;n=vec3(0);who=-1.;vec3 inv=1./d;for(int i=0;i<${_};i++){if(wide[i].x<=0.)break;vec3 u=(box[i].xyz-wide[i].xyz-a)*inv,v=(box[i].xyz+wide[i].xyz-a)*inv,lo=min(u,v),hi=max(u,v);float x=max(lo.x,max(lo.y,lo.z)),y=min(hi.x,min(hi.y,hi.z));if(x<y&&x>0.&&x<best){best=x;who=box[i].w;n=-sign(d)*step(lo.yzx,lo.xyz)*step(lo.zxy,lo.xyz);}}return best;}
vec3 five(vec3 a,vec3 b,vec3 c,vec3 d,vec3 e,float light,float th){float i=min(floor(clamp(light,0.,.9999)*4.+th),4.);return i<.5?a:i<1.5?b:i<2.5?c:i<3.5?d:e;}
void main(){
  vec2 px=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);float th=order(px);
  vec2 q=(px-off)/focal;vec3 rd=normalize(cz+cx*q.x+cy*q.y);
  // from over the highest land down to the sea in even steps, then halve the last one
  float t0=max(0.,(top-eye.z)/rd.z),t1=-eye.z/rd.z,far=t1,s0=t0;bool land=false;
  for(int i=1;i<=84;i++){float s=mix(t0,t1,float(i)/84.);vec3 p=eye+rd*s;if(p.z<ground(p.xy)){land=true;far=s;break;}s0=s;}
  if(land)for(int j=0;j<6;j++){float m=(s0+far)*.5;vec3 k=eye+rd*m;if(k.z<ground(k.xy))far=m;else s0=m;}
  vec3 side;float who;float hit=boxes(eye,rd,side,who);bool solid=hit<far;if(solid)far=hit;
  vec3 p=eye+rd*far;vec4 s=at(p.xy),g=gloom(p.xy);float up=s.r,thick=(solid||up<=.02)?0.:g.g,L=0.;vec3 n=vec3(0,0,1);
  if(solid)n=side;else if(land){float e=.28,h=ground(p.xy);n=normalize(vec3(h-ground(p.xy+vec2(e,0)),h-ground(p.xy+vec2(0,e)),e));}
  // is anything in the sun's way? Clouds pass over too
  float shade=1.;vec3 a=p+n*.12+vec3(0,0,.05);
  for(int i=1;i<=26;i++){float k=.35*float(i)+.028*float(i*i);vec3 r=a+sun*k;if(r.z>top)break;shade=min(shade,1.-smoothstep(-.12,.35,ground(r.xy)-r.z));}
  {vec3 x;float w;if(boxes(a,sun,x,w)<60.)shade=0.;}
  shade*=1.-.55*smoothstep(.50,.72,soft(p.xy*.035+vec2(t*.05,-t*.02))*.65+soft(p.xy*.09+vec2(t*.08,0.))*.35);
  float lam=max(0.,dot(n,sun)),open=clamp(1.-(s.g-s.r)*.55,.25,1.1),lip=clamp((s.r-s.g)*.9,0.,1.),steep=1.-n.z;
  vec3 look=-rd,hv=normalize(sun+look),a0,a1,a2,a3,a4;bool sea=false,own=solid,dark=false;
  if(solid){L=.10+.80*lam*shade+.22*max(0.,n.z);
    if(who<.5){a0=C(3a1a10);a1=C(8a3e12);a2=C(e0781e);a3=C(ffa848);a4=C(fff0d8);}
    else if(who<1.5){a0=C(1a223c);a1=C(4a587c);a2=C(9caecc);a3=C(e2eaf2);a4=C(ffffff);}
    else{a0=a1=C(1fc8ff);a2=a3=C(9cecff);a4=C(ffffff);L=1.;}}
  else if(thick>.02){dark=true;vec2 w=p.xy*.34;vec3 gn=normalize(n+1.1*vec3(soft(w+vec2(t*.12,3.))-.5,soft(w*1.1+vec2(7.,-t*.10))-.5,0.));
    L=.05+pow(max(0.,dot(gn,hv)),22.)*1.3*shade+pow(1.-max(0.,dot(gn,look)),3.)*.75+.18*smoothstep(.12,.0,thick);a0=C(02030a);a1=C(0a1234);a2=C(243888);a3=C(78a0ff);a4=C(f0f6ff);}
  else if(land&&up>.02){float strata=steep>.45?.10*step(.5,fract(p.z*.62+.15*sin(p.x*.7))):0.;
    L=.05+.60*lam*shade+.14*open+.20*lip*shade-strata+.07*(soft(p.xy*.9)-.5)+.022*min(s.r,7.)-.0016*dot(p.xy,vec2(1.,.8))*shade;
    if(s.b>.35){a0=C(0c2a2e);a1=C(175a44);a2=C(2f8f4a);a3=C(7cc443);a4=C(e2f28a);}
    else if(steep>.45){a0=C(2e162c);a1=C(7a3634);a2=C(c06840);a3=C(eca868);a4=C(ffe6b8);}
    else if(up<.55){a0=C(4a384a);a1=C(a8785c);a2=C(e8b878);a3=C(ffe2a3);a4=C(fffae4);}
    else{a0=C(123834);a1=C(2c723e);a2=C(6ab03c);a3=C(b4d957);a4=C(f6fab4);}}
  else{sea=true;float deep=clamp(-up*1.05,0.,1.),out_=length(p.xy*vec2(.0086,.0125)),foam=smoothstep(.72,.98,sin(-up*26.-t*.9+soft(p.xy*.5)*2.4))*smoothstep(.34,.03,-up)+smoothstep(.05,.015,-up);
    vec2 w=p.xy*vec2(.55,1.5);vec3 wn=normalize(vec3(soft(w+vec2(t*.5,0.))-.5,soft(w*1.3+vec2(9.,-t*.6))-.5,1.6));float glit=pow(max(0.,dot(wn,hv)),60.)*smoothstep(1.5,.3,length(p.xy*vec2(.0086,.0125)-vec2(-.35,-.45)));
    L=.64-.30*smoothstep(0.,.30,deep)-.20*smoothstep(.25,.95,deep)+.05*sin(p.x*.22+p.y*.31+t*.6)+glit*.85*shade+foam*.8-.13*(1.-shade)-.34*smoothstep(.75,1.7,out_);
    a0=C(050d2a);a1=C(0c2c78);a2=C(176cc4);a3=C(3cccdc);a4=C(f2ffff);}
  // square rings round the landing place, as on the ground in a match
  vec2 d=abs(p.xy-hq.xy);float ring=max(d.x,d.y);bool mark=false;
  if(!solid){for(int i=0;i<2;i++){float k=fract(t*.4+float(i)*.5);if(abs(ring-4.5-k*15.)<.42&&1.-k>th*.9)mark=true;}if(abs(ring-4.6)<.38)mark=true;}
  // the print gets its own colours from the landing place outward, behind a bright edge
  float rough=soft(p.xy*.11)*13.,from=length(p.xy-hq.xy)+rough,reach=done*150.-2.-from,edge=smoothstep(1.,.93,done)*(sea?.45:1.)*exp(-pow(reach/1.9,2.));vec3 c;
  if(own||smoothstep(-10.,10.,reach)>th)c=five(a0,a1,a2,a3,a4,L,th);
  else if(dark)c=five(C(02030a),C(0a1848),C(1c46a8),C(62d4ff),C(eefbff),L*.9,th);
  else c=five(C(040b26),C(123496),C(2b74e6),C(62d4ff),C(eefbff),sea?L*.62:.10+L*.86,th);
  if(edge>th&&!own)c=sea?C(62d4ff):C(ffffff);
  // an ember in every breach
  if(dark&&g.b>th)c=g.b>.9?C(ffd28a):C(ff5a2b);
  if(mark)c=C(ff9c36);
  // it comes out of the dark square by square
  float come=begin*95.-from;if(!solid){if(come<0.)c=C(050f2c);else if(come<5.&&1.-come/5.>th)c=sea?C(2b74e6):C(ffffff);}
  // the light on the Gates, and the ship's flame
  for(int i=0;i<${g};i++){if(gate[i].w<=0.)break;vec3 w=gate[i].xyz-eye;float z=dot(w,cz);vec2 v=vec2(dot(w,cx),dot(w,cy))/z*focal+off;float k=focal/z,x=abs(px.x-v.x)/(k*2.3),y=(v.y-px.y)/(k*34.);if(y>0.&&y<1.&&x<1.&&z-1.<far&&(1.-x*x)*pow(1.-y,1.4)*(.75+.35*sin(y*22.-t*5.))*min(1.,begin)>th*1.05)c=x<.35?C(eefbff):C(62d4ff);}
  if(done<.995&&!solid){vec3 w=hq.xyz-eye;float z=dot(w,cz);vec2 v=vec2(dot(w,cx),dot(w,cy))/z*focal+off;float k=focal/z,x=abs(px.x-v.x)/(k*1.7),y=(px.y-v.y)/(k*(9.+2.*sin(t*31.)));if(y>0.&&y<1.&&x<1.-y*.7&&pow(1.-y,.8)*1.1>th)c=y<.3?C(ffffff):y<.6?C(9cecff):C(1fc8ff);}
  // it goes out in squares at the foot and at the left, where the words stand
  {vec2 w=px/size;float v=smoothstep(.70,1.0,w.y+.13*(1.-w.x)-.05)+smoothstep(.16,-.06,w.x)*.5+smoothstep(.10,-.05,w.y)*.35;if(v>th&&!own)c=C(040b22);}
  o=vec4(c,1);
}`.replace(/\bC\((\w{6})\)/g,(e,t)=>y(t));function b(e){let n=document.getElementById(`boot-cover`);if(!n)return;let{still:r}=o();n.classList.add(`skinned`);let a=document.createElement(`div`);a.className=`cover-map`,n.querySelector(`img`).replaceWith(a);let p=n.querySelector(`.boot-card`),m=n.querySelector(`.boot-bar`),h=n.querySelector(`h1`),g=document.createElement(`output`);g.textContent=`0`,p.append(g),m.innerHTML=`<b><svg aria-hidden="true"></svg></b>`;let _=m.children[0].firstElementChild,v=``,y=.04,b;function x(){let e=s(),t=innerWidth,r=l(v),i=Math.min(7*e,t*.5/Math.max(1,u(r))),a=24*e,o=60*e;n.style.setProperty(`--k`,e.toFixed(3)),_.setAttribute(`width`,String(t)),_.setAttribute(`height`,String(a*2));let f=new d(-10,a).to(o,a).write(r,i).to(t+10,a).d;_.innerHTML=`<path d="${f}" stroke="${c.ghostRed}" transform="translate(-2 0)" opacity=".5"/><path d="${f}" stroke="${c.ghostBlue}" transform="translate(2 0)" opacity=".5"/><path class="lit" d="${f}" stroke="${c.line}"/>`,m.style.setProperty(`--faint`,`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${a*2}"><path d="${f}" fill="none" stroke="${c.line}" stroke-opacity=".17" stroke-width="2.4"/></svg>`)}")`)}function D(e){e!==v&&(v=e,h.textContent=e,h.toggleAttribute(`data-long`,e.length>16),x())}function O(e){y=Math.max(y,e),g.textContent=String(Math.round(y*100)),m.style.setProperty(`--at`,(y*100).toFixed(1)+`%`),b?.postMessage({done:y})}D(t(e)?.title??`Training Cove`),O(.04),addEventListener(`resize`,x),addEventListener(`resize`,()=>{let e=a.querySelector(`.cover-land`);e&&(w(e),b?.postMessage({w:innerWidth,h:innerHeight}))});let k=S(n);`transferControlToOffscreen`in HTMLCanvasElement.prototype?T(e,a,k,r).then(e=>{b=e,b?.postMessage({done:y})}):(E(e,a),C(k)),f({name:D,step:O,lift(){r||i().open(.7),b?.terminate(),n.remove()}}),r||i().open(.6)}var x=[[`.....#..... ....###.... ....###.... ...#####... ..#######.. ..#######.. .#########. .##.######. .##..#####. ..##.####.. ....###....`,`Water is what stops Gloom. Keep every Tower on a line.`],[`......###.. .....###... ....###.... ...###..... ..#######.. .....###... ....###.... ...###..... ..###...... .##........ .#.........`,`A white bolt over a building means it has no energy.`],[`........... ...#####... ..##...##.. .##..#..##. ##..###..## #..#####..# ##..###..## .##..#..##. ..##...##.. ...#####... ...........`,`A powered Radar dish sees thirty blocks, over cliffs too.`],[`###.....### ###.....### ###.....### .#.......#. .#..###..#. .#######.#. ....###..#. ....###..#. .....#...#. .....#####. ...........`,`Press V to see every line of your network at once.`],[`...#####... ..#######.. .###...###. .##.....##. .##..#..##. .##.###.##. .##.###.##. .##..#..##. .##.....##. .##.....##. #####.#####`,e.note]];function S(e){let[t,n]=x[Math.floor(Math.random()*x.length)],r=document.createElement(`aside`);r.className=`cover-note`,r.innerHTML=`<header><b>Field note</b></header><i class="sign"><canvas width="264" height="264" aria-hidden="true"></canvas></i><p>${n}</p>`,e.append(r);let i=r.querySelector(`canvas`);return a(r,{kind:`file`,word:`fieldnote`,still:matchMedia(`(prefers-reduced-motion: reduce)`).matches,delay:500,way:`left`}),{canvas:i,sign:t}}function C({canvas:e,sign:t}){let n=e.getContext(`2d`);n.fillStyle=`#0a1222`,t.split(` `).forEach((e,t)=>[...e].forEach((e,r)=>{let i=e===`#`?15:3;n.globalAlpha=e===`#`?1:.22,n.fillRect(33+r*18+(18-i)/2,33+t*18+(18-i)/2,i,i)}))}function w(e){let{cell:t,cols:n,rows:r}=v(innerWidth,innerHeight,devicePixelRatio||1);e.style.width=n*t+`px`,e.style.height=r*t+`px`}async function T(e,t,r,i){let a=await n(e);if(!a){C(r);return}let o;try{o=new Worker(new URL(new URL(`cover-thread-BoZ7LvB8.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`cover`})}catch{C(r),E(e,t);return}let s=document.createElement(`canvas`),c=document.createElement(`canvas`),l=innerWidth,u=innerHeight,d=Math.min(devicePixelRatio||1,Math.max(1,1920/l));s.width=Math.round(l*d),s.height=Math.round(u*d),s.className=`cover-model`,c.className=`cover-land`,w(c),t.append(s,c);let f=c.transferControlToOffscreen(),h=s.transferControlToOffscreen(),g=r.canvas.transferControlToOffscreen(),_={land:f,map:h,sign:g,says:r.sign,heights:a.heights,spots:a.spots,w:l,h:u,dpr:devicePixelRatio||1,still:i,sight:!p(),want:new URLSearchParams(location.search).get(`cover`)};return o.onmessage=()=>c.remove(),o.postMessage(_,[f,h,g]),_.sight||m().then(()=>o.postMessage({sight:!0})),o}async function E(e,t){let n=Math.max(innerWidth,1200),i=Math.max(innerHeight,700),a=document.createElement(`canvas`),o=Math.min(devicePixelRatio||1,2);a.width=n*o,a.height=i*o;let s=a.getContext(`2d`);s.scale(o,o);let c=n*.64,l=i*.43,u=await r(s,e,{w:n,h:i,x:c,y:l,zoom:n/215,step:8});a.style.width=n+`px`,a.style.height=i+`px`,t.append(a),t.style.setProperty(`--x`,c+`px`),t.style.setProperty(`--y`,l+`px`);for(let e of u){if(e.kind===`goo`||e.x<0||e.x>n||e.y<0||e.y>i)continue;let r=document.createElement(`i`);r.className=`cover-`+e.kind,r.style.cssText=`left:${e.x}px;top:${e.y}px`,t.append(r)}}export{b as mountCover};