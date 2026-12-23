//# allFunctionsCalledOnLoad
import{Rn as e,ft as t,tr as n,zi as r}from"./three.core-DYovrwfO.js";import{r as i}from"./command-hud-CK50ETio.js";import"./cinder-threat-BaFG1eMU.js";import{n as a}from"./cinder-vents-QN4qwSnC.js";import{a as o,c as s}from"./world-ws7XyjKq.js";import{n as c,t as l}from"./threat-fire-B0Y-67Pg.js";import{i as u}from"./dom-write-IOeSzFWA.js";function d(e){return e.kind===`kilnback`?`miniboss`:`ordinary`}function f(e){let t=e.level;return t!=null&&Number.isFinite(t)&&t>=1?Math.floor(t):e.kind===`kilnback`?10:1}var p={nest:3,muster:1.9,blister:1.9,rim:2.3,spitter:1.7,tar:1.9,shroud:1.8,bladder:2.1,seedpit:2.1,sling:2.3,kiln:2.6,smalldome:3,mediumdome:4.5,largedome:6,broodpod:1.5,watchpod:1.2,seeppod:1.6,crustpod:1.6},m={ordinary:{ink:4,span:1},miniboss:{ink:5,span:1.78},boss:{ink:6,span:2.56}},h=[0,3.4,1.2,3,1.8,1.8,1.8,-1.8,1.2,-3,0,-3.4,-1.2,-3,-1.8,-1.8,-1.8,1.8,-1.2,3,0,3.4],g=[1.4,3.1,.3,3.4,-1,2.9,-1.75,1.4,-1.75,-1.9,-1.15,-3,0,-3.4,1.2,-3,1.75,-2,1.75,-1,1.1,0,0,.35,-1.65,-.3],_=[[h],[[-1.45,2.2,.35,3.35,.35,-3.35],[-1.4,-3.35,1.95,-3.35]],[[-1.7,2.1,-1,3.1,.15,3.4,1.25,3,1.77,1.95,1.6,.9,-1.72,-2.58,-1.72,-3.3,1.85,-3.3]],[[-1.68,2.72,-.6,3.36,.84,3.24,1.68,2.35,1.58,1.05,.6,.24,-.48,.16,.6,.16,1.75,-.86,1.75,-2.2,.8,-3.23,-.58,-3.36,-1.75,-2.69]],[[1.07,-3.4,1.07,3.36,.56,3.36,-2.18,-.8,-2.18,-1.21,2.05,-1.21]],[[1.61,3.3,-1.45,3.3,-1.71,.23,-.13,.64,1.16,.32,1.78,-.84,1.7,-2.23,.81,-3.21,-.52,-3.38,-1.74,-2.7]],[g],[[-1.8,3.3,1.86,3.3,1.86,2.91,-.99,-3.34]],[[0,.15,1.55,1.14,1.58,2.43,.74,3.32,-.74,3.32,-1.58,2.43,-1.55,1.14,0,.15,1.72,-.88,1.75,-2.28,.78,-3.32,-.78,-3.32,-1.75,-2.28,-1.72,-.88,0,.15]],[g.map(e=>-e)],[[0,-1.95,0,1.95],[-1.95,0,1.95,0]]];function v(){let i=24*_.length,a=new Uint8Array(i*36);for(let[e,t]of _.entries())for(let r=0;r<36;r++)for(let o=0;o<24;o++){let s=(o+.5)/3-4,c=(r+.5)/3-6,l=9;for(let e of t)for(let t=2;t<e.length;t+=2){let r=s-e[t-2],i=c-e[t-1],a=e[t]-e[t-2],o=e[t+1]-e[t-1],u=n.clamp((r*a+i*o)/(a*a+o*o),0,1);l=Math.min(l,(r-a*u)**2+(i-o*u)**2)}a[r*i+e*24+o]=Math.round(255*n.clamp(.5+(.83-Math.sqrt(l))/4,0,1))}let o=new t(a,i,36,r);return o.minFilter=o.magFilter=e,o.needsUpdate=!0,o}var y=`
  uniform float cinderViewport;
  varying vec4 gauge;
  vec4 projectBar(inout vec2 p,float grade){
    vec4 at=modelViewMatrix*instanceMatrix[3];
    float viewHeight=2.*max(.01,-at.z)/projectionMatrix[1][1];
    float scale=clamp(.087*cinderViewport/viewHeight,1.,1.25)*(1.+.14*grade);
    float unit=viewHeight*scale/cinderViewport;
    float level=instanceMatrix[2].z;
    float slots=1.+step(10.,level)+step(100.,level)+step(1000.,level);
    // Level 0: a goo structure, which has no level, so no badge.
    float badge=level<.5?0.:6.7+3.25*(slots-1.);
    float span=21.*instanceMatrix[0].x;
    float elite=step(.5,grade);
    float halfWidth=badge+.5*span+2.+3.*elite;
    p*=vec2(halfWidth,9.+6.*elite);
    gauge=vec4(badge,span,level,slots);
    at.y+=instanceMatrix[1].y+9.*unit;
    at.xy+=p*unit;
    p.x+=halfWidth-badge-1.;
    return projectionMatrix*at;
  }
`,b=`
  uniform sampler2D cinderAtlas;
  varying vec4 gauge;
  float bevel(vec2 p,vec2 halfSize,float cut){
    vec2 q=abs(p)-halfSize;
    return max(max(q.x,q.y),(q.x+q.y+cut)*.7071);
  }
  float digitsAt(vec2 p,float level,float slots){
    float index=clamp(floor(p.x/6.5+.5*slots),0.,slots-1.);
    float place=slots-index-1.-step(1000.,level);
    float div=place>1.5?100.:place>.5?10.:1.;
    float digit=place<0.?10.:mod(floor(min(level,999.)/div),10.);
    float x=clamp(p.x-6.5*(index-.5*(slots-1.)),-3.75,3.75);
    vec2 uv=vec2((digit+.5+x/8.)/11.,.5+clamp(p.y,-5.75,5.75)/12.);
    return 4.*(.5-texture2D(cinderAtlas,uv).r);
  }
  vec4 paintBar(vec2 p,vec3 data){
    float aa=.56*fwidth(p.x);
    float grade=data.r-4.,elite=step(.5,grade);
    float badge=gauge.x,span=gauge.y;
    vec3 night=vec3(.008,.004,.022);
    vec3 silver=vec3(.53,.72,.92),gold=vec3(1.,.53,.055);
    vec3 trim=grade>1.5?gold:grade>.5?silver:vec3(.72,.245,.074);
    float bevelLight=.44+.5*smoothstep(-4.,2.,p.y)+.37*smoothstep(2.,5.,p.y);
    vec3 metal=trim*bevelLight+vec3(.24,.22,.16)*smoothstep(2.,5.,p.y);
    // The trough tucks under the badge. A dark outer keyline separates
    // the warm fill from both black goo and bright grass.
    float x=p.x-badge;
    float halfTrack=1.74+.86*elite+.28*grade;
    float track=bevel(vec2(x-.5*span,p.y),vec2(.5*span,halfTrack),1.);
    float edge=span*data.g;
    float fill=1.-smoothstep(edge-aa,edge+aa,x);
    float stepSize=span/(4.+2.*grade);
    float tick=abs(fract(x/stepSize+.5)-.5)*stepSize;
    vec3 ruby=mix(vec3(1.,.026,.052),vec3(1.,.39,.028),smoothstep(.16,.92,data.g));
    ruby*=.98+.34*p.y/halfTrack;
    ruby+=vec3(.52,.41,.26)*data.b*(1.-smoothstep(.45,2.,abs(x-edge)));
    vec3 color=mix(vec3(.13,.035,.059),ruby,fill);
    color*=1.-.54*(1.-smoothstep(.12,.12+aa,tick));
    float outside=track-1.38-2.05*elite;
    vec3 frame=night;
    if(elite>.5){
      float rail=1.-smoothstep(1.-aa,1.+aa,abs(track-1.92));
      frame=mix(night,metal,rail);
      // A jewel closes the far end of the silver or gold rail.
      float stone=abs(x-span-3.)+abs(p.y);
      outside=min(outside,(stone-4.5)*.7071);
      frame=mix(frame,metal,1.-smoothstep(3.-aa,3.+aa,stone));
      frame=mix(frame,night,1.-smoothstep(1.5-aa,1.5+aa,stone));
    }
    color=mix(color,frame,smoothstep(-aa,aa,track));

    // Enamel number shield. Leave the same dark field behind the digits
    // for every rank so changing the trim never reduces text contrast.
    float shield=badge<.5?1e3:bevel(p,vec2(badge,6.97),3.);
    outside=min(outside,shield);
    vec3 face=mix(night,vec3(.034,.031,.08),smoothstep(-4.,5.,p.y));
    float rim=1.-smoothstep(.58-aa,.58+aa,abs(shield+1.55));
    face=mix(face,metal,rim);
    if(abs(p.x)<badge&&abs(p.y)<5.3){
      // Restore integer values after interpolation before extracting tens.
      float pen=digitsAt(p,floor(gauge.z+.5),floor(gauge.w+.5));
      face=mix(face,vec3(1.12,1.08,.95),1.-smoothstep(-aa,aa,pen));
    }
    color=mix(color,face,1.-smoothstep(-aa,aa,shield));
    if(elite>.5){
      // Broad three-point crown with an embossed band and inset gem.
      float dx=abs(p.x);
      float top=max(12.9-1.68*dx,6.25+.92*dx);
      float crown=max(max(6.55-p.y,p.y-top),dx-4.7-.23*(p.y-6.55));
      outside=min(outside,crown-1.);
      vec3 crest=trim*(.71+.52*smoothstep(7.,10.,p.y))+.15;
      crest=mix(crest,night,.58*(1.-smoothstep(.22,.22+aa,abs(p.y-7.92))));
      crest=mix(crest,night,1.-smoothstep(1.-aa,1.+aa,dx+abs(p.y-9.34)));
      vec3 cap=mix(crest,night,smoothstep(-aa,aa,crown));
      color=mix(color,cap,1.-smoothstep(1.-aa,1.+aa,crown));
    }
    return vec4(color,1.-smoothstep(-aa,aa,outside));
  }
`;function x(e){let t=new Map;for(let n of e?.enemies??[]){let e=d(n);if(n.motion===`burst`||n.health<=0||n.health>=1&&e===`ordinary`)continue;let r=n.kind===`kilnback`?`Kilnback miniboss`:n.kind===`pip`?`Pip`:`Plug`,i=Math.max(1,Math.floor(n.health*100)),a=r+` level `+f(n)+`, `+i+`% health`;t.set(a,(t.get(a)??0)+1)}return Array.from(t,([e,t])=>t===1?e:t+` at `+e).join(`. `)}function S(){let e=document.createElement(`div`);e.className=`q-meteor-warning`,e.hidden=!0,e.innerHTML=`
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path fill="#ff734d" d="M5 19 24 3l-4 9L37 2 26 21l10-6-14 19A12 12 0 0 1 5 19Z"/>
      <path fill="#ffe267" d="M8 21 26 10l-5 11 7-3-8 13A9 9 0 0 1 8 21Z"/>
      <circle cx="14" cy="26" r="6.3" fill="#4d2333"/>
      <path fill="#fff5c8" d="m9 25 3-4 4 1-3 1-2 4Z"/>
    </svg>
    <strong role="alert">Incoming meteor warning</strong>
    <div class="q-meteor-timers"></div>`,document.body.append(e);let t=e.querySelector(`.q-meteor-timers`),n=e.querySelector(`strong`);function r(){let e=document.createElement(`span`);return e.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="21" pathLength="100" stroke-dasharray="100"/>
      </svg><time role="timer"></time>`,t.append(e),{face:e,timer:e.querySelector(`time`),ring:e.querySelector(`circle`)}}let i=[],o=[],s=0;return(t,c)=>{if(o.length=0,t)for(let e of t)e!==null&&e>c+1e-8&&e-c<=a+1e-8&&o.push(e-c);if(o.length>1&&o.sort((e,t)=>e-t),s!==o.length){for(s=o.length,e.hidden=!s,e.classList.toggle(`multiple`,s>1),n.setAttribute(`aria-label`,s>1?s+` incoming meteors`:`Incoming meteor warning`);i.length<s;)i.push(r());for(let[e,{face:t,timer:n}]of i.entries())t.hidden=e>=s,n.setAttribute(`aria-label`,`Meteor `+(e+1)+` of `+s)}if(s){e.classList.toggle(`urgent`,o[0]<=5+1e-8);for(let e=0;e<s;e++){let t=o[e],n=Math.ceil(t-1e-8),{timer:r,ring:s,face:c}=i[e];r.textContent!==n+`s`&&(u(r,n+`s`),r.dateTime=`PT`+n+`S`,c.classList.toggle(`urgent`,n<=5));let l=(100*(1-t/a)).toFixed(2);s.style.strokeDashoffset!==l&&(s.style.strokeDashoffset=l)}}}}var C={meteor:`<svg viewBox="0 0 24 24" aria-hidden="true"><path class="q-icon-trail" d="M13.5 7.5 20.5 2M15.8 10.4l5.7-3.6M11.2 5.3 14.6 2"/><circle cx="9.6" cy="14.4" r="6.6"/><circle class="q-icon-cut" cx="7.4" cy="13.1" r="1.7"/><circle class="q-icon-cut" cx="11.6" cy="17.1" r="1.25"/><circle class="q-icon-cut" cx="11.4" cy="11.6" r=".95"/></svg>`,kilnbacks:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.6 18.6c0-5 1.8-9.1 5-9.1s4.9 4.1 4.9 9.1c-.8.7-1.6.7-2.4 0-.8.7-1.6.7-2.4 0-.8.7-1.6.7-2.4 0-.9.7-1.8.7-2.7 0z" opacity=".78"/><path d="M17 9.7V7.4h2v2.9z" opacity=".78"/><path d="M1.6 21c0-6.6 2.6-11.7 6.6-11.7s6.6 5.1 6.6 11.7c-1 .9-2.1.9-3.2 0-1 .9-2.1.9-3.2 0-1 .9-2.1.9-3.2 0-1 .9-2.2.9-3.6 0z"/><path d="M6.4 10V6.6h2.8v3.7z"/><circle class="q-icon-cut" cx="6.3" cy="15" r="1.15"/><circle class="q-icon-cut" cx="10.3" cy="15" r="1.15"/><circle class="q-icon-cut" cx="17" cy="14" r=".9"/><circle class="q-icon-cut" cx="19.9" cy="14" r=".9"/></svg>`,enraged:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.4 1.6c.6 3.6 6.4 6.3 6.4 12.3a6.8 6.8 0 0 1-13.6 0c0-2.6 1.3-4.6 2.7-5.9.1 2.2 1 3.6 2.4 4-.4-4 .3-7.4 2.1-10.4z"/><path class="q-icon-core" d="M12.1 11c.4 2 3.3 3.4 3.3 6.2a3.4 3.4 0 0 1-6.8 0c0-1.3.6-2.3 1.4-3 .1 1 .5 1.7 1.2 1.9-.2-1.9.1-3.6.9-5.1z"/></svg>`,waves:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 19c0-3.6 1.4-6.2 3.6-6.2s3.6 2.6 3.6 6.2zM8.4 19c0-4.6 1.6-7.8 3.6-7.8s3.6 3.2 3.6 7.8zM14.3 19c0-3.6 1.4-6.2 3.6-6.2s3.6 2.6 3.6 6.2z"/><path class="q-icon-trail" d="M12 2.5v5.2M9.6 5.4 12 7.8l2.4-2.4"/></svg>`},w=[``,`A`,`Two`,`Three`,`Four`,`Five`],T=`Waves get bigger`,E=.85;function D(e){let t=o.filter(t=>t.arrivalThreat===e).length;return t?t===1?`A meteorite lands`:(w[t]??String(t))+` meteorites land`:``}function O(){return[1,2,3].map(e=>{let t=D(e),n=e===3?`The goo is enraged`:e===2&&!s?`Two Kilnbacks come`:t||T,r=[e===3?`It spreads twice as fast`:``,n===t?``:t,n===T?``:T].filter(Boolean),i=e===3?`enraged`:e===2&&!s?`kilnbacks`:t?`meteor`:`waves`;return{tip:n+(r.length?`
`+r.join(`. `)+`.`:``),icon:i,name:n}})}function k(){let e=e=>{let t=document.createElement(`canvas`);return t.className=e,t.setAttribute(`aria-hidden`,`true`),t},t=e(`q-threat-goo`),n=e(`q-threat-fire`),r=null,i=null;try{r=c(t)}catch{}try{i=l(n)}catch{}return{canvas:t,goo:r,fireCanvas:n,fire:i}}var A;function j(){A=k()}function M(){A?.goo?.ready(),A?.fire?.ready()}function N(e){let t=document.createElement(`div`);t.className=`q-cinder-meter`,t.dataset.level=`0`,t.dataset.flame=`off`;let n=O();t.innerHTML=`
    ${i?`<span class="command-mission-label">Mission</span><time class="command-mission-clock">0:00</time>`:``}
    <div class="q-cinder-bulb" data-tip="Next wave">
      <svg viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r="20.5" class="q-cinder-track"/>
        <circle cx="26" cy="26" r="20.5" class="q-cinder-sweep" pathLength="100" stroke-dasharray="100 100"/>
      </svg>
      <time></time>
    </div>
    <div class="q-kilnback-arrival" role="status" aria-atomic="true" hidden></div>`;let r=document.createElement(`div`);r.className=`q-cinder-tube`,r.setAttribute(`role`,`meter`),r.setAttribute(`aria-label`,`Threat`),r.setAttribute(`aria-valuemin`,`0`),r.setAttribute(`aria-valuemax`,`100`),r.innerHTML=`<div class="q-cinder-rail"><i></i></div>`+n.map((e,t)=>`<div class="q-threat-mark" data-n="${t+1}" data-icon="${e.icon}" data-state="ahead">${C[e.icon]}</div>`).join(``);let{canvas:a,goo:o,fireCanvas:s,fire:c}=A??k();A=void 0,t.insertBefore(s,t.querySelector(`.q-cinder-bulb`)),r.insertBefore(a,r.querySelector(`.q-threat-mark`)),t.insertBefore(r,t.querySelector(`.q-kilnback-arrival`)),e.insertBefore(t,e.querySelector(`.q-build-status`));let l=document.createElement(`span`);l.className=`q-cinder-levels`,t.insertBefore(l,null);let u=[...r.querySelectorAll?.(`.q-threat-mark`)??[]];u.forEach((e,t)=>{if(e.dataset.tip=n[t].tip,e.style.setProperty(`--at`,String((t+1)/3)),i){let n=Math.PI*(t+1)/3;e.style.setProperty(`--cmd-mark-x`,String(90-62*Math.cos(n))+`px`),e.style.setProperty(`--cmd-mark-y`,String(72-62*Math.sin(n))+`px`)}}),t.dataset.goo=o?`live`:`flat`,t.dataset.fire=c?`live`:`flat`;let d={fill:0,vel:0,real:-1,drawn:-1,burnt:-1,rage:0,fed:0,splash:null,surgeAt:-1e9,enragedAt:-1e9};return(o||c)&&typeof ResizeObserver==`function`&&(d.watch=new ResizeObserver(()=>{d.layout=void 0,d.fireLayout=void 0}),d.watch.observe(r),d.watch.observe(t)),{meter:t,tube:r,bars:l,marks:u,tips:n,goo:o,canvas:a,fire:c,fireCanvas:s,anim:d,readAt:-1,enemyCount:-1,warning:S(),arrival:t.querySelector(`.q-kilnback-arrival`),bulb:t.querySelector(`.q-cinder-bulb`),ring:t.querySelector(`.q-cinder-sweep`),flat:r.querySelector(`i`),clock:t.querySelector(i?`.q-cinder-bulb time`:`time`),lastEvent:0,lastUntil:-1,level:-1,flame:`off`}}var P=new WeakMap;function F(e,t){return parseFloat(e.getPropertyValue(t))||0}function I(e){if(i){let t=e.canvas.style;return t.left=`0px`,t.top=`0px`,t.width=`180px`,t.height=`88px`,{width:180,height:88,chan:[0,32,Math.PI*62,42],arc:[90,72,62]}}let t=getComputedStyle(e.meter),n=F(t,`--rail-l`),r=F(t,`--rail-r`),a=F(t,`--rail-t`),o=F(t,`--rail-h`),s=F(t,`--flame`),c=Math.max(30,r+10),l=Math.max(1,e.tube.clientWidth-n-r),u=6+l+c,d=s+a+o+4,f=e.canvas.style;f.left=n-6+`px`,f.top=-s+`px`,f.width=u+`px`,f.height=d+`px`;let p=s+a-2;return{width:u,height:d,chan:[6,p,6+l,p+o]}}function L(e){if(i){let t=e.fireCanvas.style;t.left=`-20px`,t.top=`-18px`,t.width=`220px`,t.height=`110px`;let n=Math.PI*62;return{width:220,height:110,arc:[110,90,62],bulb:[20,47,5],tube:[20,41,20+n,53],marks:[1,2,3].map(e=>[20+n*e/3,47,e===3?15:11])}}let{meter:t,tube:n,bulb:r,marks:a,fireCanvas:o}=e,s=t.offsetWidth,c=t.offsetHeight,l=s+18+30,u=c+40+14,d=o.style;d.left=`-18px`,d.top=`-40px`,d.width=l+`px`,d.height=u+`px`;let f=18+n.offsetLeft+n.clientLeft,p=40+n.offsetTop+n.clientTop;return{width:l,height:u,bulb:[18+r.offsetLeft+r.offsetWidth/2,40+r.offsetTop+r.offsetHeight/2,r.offsetWidth/2],tube:[18+n.offsetLeft,40+n.offsetTop,18+n.offsetLeft+n.offsetWidth,40+n.offsetTop+n.offsetHeight],marks:a.map((e,t)=>[f+e.offsetLeft,p+e.offsetTop,e.offsetWidth*(t===a.length-1?.74:.7)*Math.SQRT1_2+1.5])}}var R=()=>typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;function z(e,t,n){let{anim:r,goo:i}=e,a=typeof performance<`u`?performance.now():Date.now(),o=R(),s=Math.min(1,Math.max(0,t.progress)),c=r.real<0?1:Math.min(.1,(a-r.real)/1e3);if(r.real=a,s<r.fed||c>=1?r.fed=s:s-r.fed>.006&&a-r.surgeAt>1100&&(r.fed=s,r.surgeAt=a),o||s<r.fill-.02||c>=1?(r.fill=s,r.vel=0):(r.vel+=(60*(s-r.fill)-9*r.vel)*c,r.fill+=r.vel*c),r.rage=t.surge?Math.min(1,r.rage+c*2.5):0,o&&t.surge&&(r.rage=1),i?.broken&&(e.meter.dataset.goo=`flat`),!i||i.broken){e.flat.style.clipPath=`inset(0 `+((1-r.fill)*100).toFixed(2)+`% 0 0 round 9px)`;return}if(e.meter.hidden||typeof document<`u`&&document.hidden||a-r.drawn<24)return;r.drawn=a;let l=r.layout??=I(e),u=r.splash?(a-r.splash.at)/1e3:9,d=Math.min(1,Math.max(0,r.fill));i.draw({fill:d,heat:d,rage:r.rage,reach:t.level<3?(t.level+1)/3:-1,surge:o?0:Math.max(0,1-(a-r.surgeAt)/700),splash:[r.splash?.x??0,o?9:u,+!o],time:o?12.5:a/1e3%600},l,Math.min(2,typeof devicePixelRatio==`number`?devicePixelRatio:1))}function B(e,t){let{anim:n,fire:r,meter:i}=e;if(r?.broken&&(i.dataset.fire=`flat`),!r||r.broken||!t.surge||n.rage<=0||i.hidden||typeof document<`u`&&document.hidden)return;let a=typeof performance<`u`?performance.now():Date.now();if(a-n.burnt<24)return;n.burnt=a;let o=R();r.draw({rage:n.rage,ignite:o?9:(a-n.enragedAt)/1e3,time:o?12.5:a/1e3%600},n.fireLayout??=L(e),Math.min(2,typeof devicePixelRatio==`number`?devicePixelRatio:1))}function V(e,t,n,r){let a=P.get(e);if(!t){a&&(a.meter.hidden=!0,a.meter.dataset.flame=a.flame=`off`,a.warning(void 0,n));return}a||(a=N(e),P.set(e,a));let o=r?.enemies.length??0;if(a.enemyCount!==o||n<a.readAt||n-a.readAt>=.25){let e=x(r);u(a.bars,e),a.readAt=n,a.enemyCount=o}a.warning(t.meteorLandings,n);let s=r?.kilnbacks?.find(e=>e.id!==void 0&&e.arrivedAt!==void 0&&n>=e.arrivedAt&&n-e.arrivedAt<3.2),c=s?`Wave `+s.wave+` · Kilnback arrived`:``;a.arrival.textContent!==c&&(a.arrival.hidden=!s,a.arrival.textContent=c);let{meter:l,tube:d,marks:f,tips:p,ring:m,clock:h,bulb:g,anim:_}=a;if(i){let e=l.querySelector(`.command-mission-clock`);e&&u(e,Math.floor(n/60)+`:`+String(Math.floor(n%60)).padStart(2,`0`)),l.style.setProperty(`--cmd-fill`,Math.max(0,Math.min(1,t.progress))*180+`deg`)}l.hidden&&=!1,a.level!==t.level&&(a.level=t.level,l.dataset.level=String(t.level),f.forEach((e,n)=>{let r=t.level>n?`passed`:t.level===n?`next`:`ahead`;e.dataset.state!==r&&(e.dataset.state=r)}));let v=t.level<3&&(t.level+1)/3-t.progress<.05?`1`:`0`;l.dataset.near!==v&&(l.dataset.near=v);let y=t.surge?t.events.find(e=>e.kind===`threshold`&&e.level===3)?.time??n:void 0,b=y===void 0?`off`:!R()&&n-y<E&&n>=y?`ignite`:`burn`;a.flame!==b&&(a.flame===`off`&&b!==`off`&&(_.enragedAt=(typeof performance<`u`?performance.now():Date.now())-Math.max(0,n-(y??n))*1e3),a.flame=b,l.dataset.flame=b);let S=Math.ceil(t.untilWave-1e-8),C=Math.floor(S/60)+`:`+String(S%60).padStart(2,`0`);u(h,C),m.style.strokeDashoffset=(100*(1-t.untilWave/(t.waveGap??90))).toFixed(2);let w=S<=5?`1`:``;(g.dataset.urgent??``)!==w&&(g.dataset.urgent=w),a.lastUntil>=0&&t.untilWave>a.lastUntil+1&&!R()&&(g.dataset.thump=g.dataset.thump===`a`?`b`:`a`),a.lastUntil=t.untilWave;let T=t.waveSize,D=t.nextWave,O=(D?`Wave `+D+` in `+C:`Next wave`)+(T?`
`+T+(T===1?` minion`:` minions`):``);g.dataset.tip!==O&&(g.dataset.tip=O);let k=String(Math.floor(100*Math.min(1,Math.max(0,t.progress))+1e-8));if(d.getAttribute(`aria-valuenow`)!==k||d.dataset.wave!==C){d.dataset.wave=C,d.setAttribute(`aria-valuenow`,k);let e=p[t.level]?.name;d.setAttribute(`aria-valuetext`,t.level+` of 3 thresholds passed`+(e?`. Next: `+e:``)+`. Wave `+(D?D+` `:``)+`in `+S+` seconds.`)}let A=t.events.at(-1)?.id??0;if(A<a.lastEvent&&(a.lastEvent=0),a.lastEvent!==A){let e=t.events.filter(e=>e.id>a.lastEvent&&n-e.time<1.5&&n>=e.time);a.lastEvent=A;let r=typeof performance<`u`?performance.now():Date.now(),i=e.filter(e=>e.kind===`threshold`).at(-1);if(i&&i.kind===`threshold`){let e=f[i.level-1];e&&!R()&&(e.dataset.pop=e.dataset.pop===`a`?`b`:`a`),_.splash={at:r-Math.max(0,n-i.time)*1e3,x:i.level/3}}e.length&&(_.surgeAt=r)}z(a,t,n),B(a,t)}export{b as a,m as c,p as d,V as i,y as l,M as n,f as o,O as r,d as s,j as t,v as u};