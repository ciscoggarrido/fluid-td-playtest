//# allFunctionsCalledOnLoad
import{a as e}from"./big-small-CfzY1TYF.js";import{M as t,N as n}from"./curved-land-sdywK6uw.js";import"./surface-DyXZc0-4.js";import{t as r}from"./fused-level-CQOlIkwM.js";import{Dt as i,E as a,Lt as o,Pt as s,Qt as c,U as l,ar as u,fa as d,ir as f,j as p,mr as m,or as h,qt as g,ra as _,ro as v,sn as y,ta as b,tr as x,z as S}from"./three.core-DYovrwfO.js";import{o as C}from"./polish-BIcbsQXk.js";import{r as w}from"./far-shapes-CzCnHRA4.js";import{t as T}from"./rounded-box-B1ZhUrcu.js";import{i as E,t as D}from"./shader-noise-BpngFJIe.js";import{n as O,t as k}from"./waterside-plan-B1TQw9Bf.js";import{o as A}from"./withered-B-ujHndh.js";import{t as j}from"./studio-kit-C-rWu7YG.js";import{a as M,i as N,o as P,r as F,t as I}from"./fused-cascade-BPsaeza0.js";import{t as L}from"./coastal-air-AwGcU6YO.js";var R=-.17,z=5.4,B=21.2,V=C?8746876:4605268,H=C?`vec3(.80,.86,.94)`:`vec3(.54,.63,.75)`;function U(e){let t=new j,n=152,i=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,a=e=>e[Math.floor(i()*e.length)],o=[0xe6c6a4,0xf4d6b4,0xe4c8aa,0xffdfb3,0xe6c8b1],l=[0xffebcb,0xffddb7,0xffe6c0,0xf7d4b7],u=[9209486,9800579,8287351,9733507],d=new c(1),f=new c(1,1),p=(e,n,r,i,a,o,s,c=.054,l=0)=>t.part(new T(i,a,o,1,c),e,n,r,s,l);function m(e,n,r,o,s){let c=(e,n,r,i,a,o,s)=>t.part(d.clone().scale(i,a,i*.85),e,n,r,o,s);for(let t=0;t<5;t++){let l=e+(t/4-.5)*s,u=o*(t===2?1:.28+.54*i()),d=Math.ceil(u/.155);for(let e=0;e<d;e++){let o=e/d,s=(.12+.06*i())*(1-.74*o);c(l+.064*Math.sin(8*o+t),n-u*o,r+.035*Math.sin(9*o)-.06*o,s,.19,a(e<2?[0xa8c13c,9611561]:[4744990,7046434,5469735]),e%2?.32:-.32)}for(let e=0;e<4;e++)c(l+.2*(i()-.5),n+.065+i()*.08,r-e*.14,.14,.17,a([0xa2b52c,0xd3db4a,9546534,0xcbbd27]),i()-.5)}}let h=e/5,g=r.west[1]+.22,v=h*.469,y=h*.352,b=g+v,x=b+.46;for(let e=0;e<=5;e++){let t=(e-2.5)*h,n=e===0||e===5,r=n?1.29:h-2*y,s=(g+1)/16;for(let c=0;c<16;c++){let l=-1+c*s,d=.99+.06*i()+(n?.22:0),f=l<2?6446185:a(l<5?u:o),m=r+.024*i()+.17*Math.max(0,1-c/10);if(c%4==e%3&&l>4)for(let e of[-1,1])p(t+e*m*.25,l+s*.5,0,m/2,s,d+e*.015,f,.032);else p(t,l+s*.5,0,m,s,d,f,.041)}if(p(t,g-.22,0,r+.13,.13,1.2,0xb18e78,.025),p(t,g-.075,0,r+.27,.18,1.36,0xffdbad,.032),n){p(t,g+v*.5,0,r,v,1.21,a(o)),p(t,b+.21,0,r+.12,.48,1.32,a(l));for(let e of[-1,1])p(t+e*.307,x+.19,0,.61,.5,1.2,a(o)),p(t+e*.327,x+.5,0,.65,.22,1.34,a(l));p(t+(e?.23:-.22),x+.68,-.16,.57,.24,.88,0xeac9aa)}}for(let e=-2;e<=2;e++){let n=e*h,r=h*.5,c=new _;c.moveTo(-r,0),c.lineTo(-r,v),c.lineTo(r,v),c.lineTo(r,0),c.absarc(0,0,v-.06,0,Math.PI,!1),c.closePath(),t.part(new s(c,{depth:.86,bevelEnabled:!1,curveSegments:12}),n,g,-.43,0xceaa95);for(let e=0;e<9;e++){let r=Math.PI*(e+.045)/9,c=Math.PI*(e+.955)/9,l=e===4,u=y-(l?.079:0),d=v+(l?.07:0),f=new _;f.moveTo(Math.cos(r)*u,Math.sin(r)*u);for(let[e,t]of[[r,d],[c,d],[c,u]])f.lineTo(Math.cos(e)*t,Math.sin(e)*t);f.closePath();let p=l?1.16:1+.038*i();t.part(new s(f,{depth:p,bevelThickness:.024,bevelSize:.022,bevelSegments:1}),n,g,-p*.5,l?0xffedca:a(o))}}for(let t=0;t<13;t++){let n=e/13,r=(t-6)*n;p(r,b+.11,0,n,.24,1.09,a(o),.027),p(r,b+.34,0,n,.23,1.27,a(l),.028)}p(0,x+.001,0,e-1.05,.04,.43,6657164,.01);for(let t of[-1,1])for(let n=-5;n<=5;n++){let r=(e-1.05)/11;p(n*r,x+.06,t*.39,r,.14,.37,a(l),.021)}for(let[e,t,n]of[[-6.58,2.85,.89],[-5.66,1.29,.51],[-1.52,2.02,1.22],[3.97,1.3,.68],[4.48,2.6,.73]])m(e,x+.12,.68,t,n);function S(e,t,n,r,o,s){let c=Math.ceil((o+1)/1.6),l=-1;for(let u=0;u<c;u++){let d=(o-l)/(c-u)*(u===c-1?1:.86+i()*.28),f=.99+.07*i()+.18*(1-u/c),m=l<1.5?V:a(s?[7625834,8809331,6706021,7890539]:[0xad6245,0xcb7752,0xc57253,0xdf8d58]),h=(1-u/c)**2;p(e+(i()-.5)*.17+h*Math.sign(e)*n*.27,l+d/2,t+(i()-.5)*.19,n*f,d+.109,r*f,m,Math.min(.24,n*.26),.139*(i()-.5)),l+=d}}function C(e,n,r,o){for(let s=0;s<9;s++){let c=s*2.4,l=o*(.39+i()*.27),u=o*Math.sqrt(s/9);t.part(f.clone().scale(l,l*.79,l*.84),e+u*Math.cos(c),n+l*.42,r+u*.66*Math.sin(c),a([4089125,8034602,8892201,5799201]))}for(let s=0;s<12;s++){let s=.12*o;t.part(new c(s),e+(i()-.5)*o,n+(.52+.24*i())*o,r+.6*i()*o,a([0xf6bd36,0xe3b627,0xe2d658,0xb1c832]))}}S(1.08,-4.65,3.42,2.86,21.02,!0),S(-.75,-4.91,1.06,2.09,21.71,!0),S(-1.43,-4.48,.85,1.74,17.599999999999998,!1),S(2.83,-4.96,1.19,2.54,21.36,!0),S(3.65,-4.82,1.17,1.85,14.5,!1),S(2.91,-3.35,1.21,1.38,16.6,!0),S(-.89,-3.53,.92,.88,14.29,!0),C(-1.43,17.599999999999998,-4.45,.48),C(2.91,16.6,-3.27,.56),m(-1.46,17.59,-3.58,4.3,.61),m(2.83,16.53,-2.59,3.1,.7),S(1.14,-5.79,2.9,1.13,21.669999999999998,!0),C(2.86,21.32,-4.45,.61),C(-.65,21.7,-4.37,.45),m(-.81,21.71,-3.78,2.23,.87),m(2.9,21.36,-3.59,1.78,.69),S(.23,-.75,2.89,4.2,5.2,!0),S(-1.32,1.15,.82,1.41,5.53,!0),S(1.26,1.06,.68,1.13,5.630000000000001,!0),m(-1.38,5.53,1.92,1.72,.52),m(1.26,5.630000000000001,1.72,.89,.43),C(1.26,5.6000000000000005,1.04,.48),C(-1.41,5.5,1.31,.33),S(-2.04,.42,.94,2,3.6,!0),S(1.82,1.36,.86,1.17,2.8,!0),C(-2.04,3.55,.74,.51),m(-2.07,3.56,1.54,1.91,.55),C(1.87,2.78,1.46,.43);for(let[e,t,n,r]of[[-2.45,1.72,.8,1.4],[-1.92,2.2,.62,.88],[-2.19,3.27,.51,.24],[1.43,2.7,.77,.61],[1.24,3.37,.38,.14],[2.48,2.27,.92,1.34],[2.2,3.2,.57,.3],[1.69,4.9,.5,.15]])S(e,t,n,n*1.1,r,!0);for(let[t,n]of[[-e/2,r.west[1]],[e/2,r.east[1]]])C(t+.34,n-.02,.67,.34),C(t-.48,n-.02,.71,.27),p(t-.08,n+.08,.73,.51,.29,.42,a(o),.052,.14);let E=t.finish(`Fused Shelves / limestone arcade and spring`);return w(E),E.material.customProgramCacheKey=()=>`fused-limestone`,E.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 stoneAt;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
stoneAt=position;`),e.fragmentShader=N+`
varying vec3 stoneAt;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 plane = stoneAt.xy + stoneAt.z * vec2(.52,-.43);
      float grain = fallNoise(plane * vec2(7.,14.));
      float veil = fallNoise(plane * vec2(1.74,2.16));
      float tooth = smoothstep(.58,.81,grain) * smoothstep(.4,.72,veil);
      diffuseColor.rgb *= .87 + .18*veil + .12*grain - .19*tooth;
      diffuseColor.rgb *= mix(${H},vec3(1.),smoothstep(0.,10.,stoneAt.y));
    `).replace(`#include <opaque_fragment>`,`
      // Cool water bounce on the shaded channel wall and beneath the
      // masonry. Fade before reaching the open sunlit crowns.
      float reach=abs(stoneAt.x+.22)+.27*abs(stoneAt.z-1.42);
      float inlet=(1.-smoothstep(.58,4.38,reach))*(1.-smoothstep(2.,9.,stoneAt.y));
      float spring=1.-smoothstep(1.,5.,abs(stoneAt.x-.9)+.54*abs(stoneAt.z+3.));
      float blue=inlet+.40*spring;
      outgoingLight+=vec3(.024,.069,.104)*blue*(.8+.32*veil);
      #include <opaque_fragment>
    `)},E}function W(n){let[i,a,o]=[r.west[0]*e,r.west[1],r.west[2]*e],[s,c,l]=[r.east[0]*e,r.east[1],r.east[2]*e],u=new g,d={value:0},f={group:u,tick:e=>{d.value=e}},p=(i+s)/2,m=(o+l)/2;u.name=`Fused Shelves / high falls`;let h=Math.atan2(o-l,s-i),_=Math.sin(h),v=Math.cos(h);for(let[e,r,u]of[[i,a,o],[s,c,l]]){if(t(n,e,u)!==r)return f;for(let i of[-.62,.62])for(let a of[-.56,.84])if(t(n,e+i*v+a*_,u-i*_+a*v)!==r)return f}for(let e=p-2.75;e<p+3;e+=.5)for(let r=m-5.75;r<m+4;r+=.5)if(t(n,e,r)>=0)return f;let y=new g;return y.position.set(p,0,m),y.rotation.y=h,y.scale.set(e,1,e),u.add(y),y.add(U(Math.hypot(s-i,l-o)/e),I(d,B,z,R),F(d,z,R)),u.traverse(e=>{e.raycast=()=>{}}),f}var{sin:G,cos:K,PI:q}=Math,J=(e,t=1)=>new l(e).multiplyScalar(t);function Y(e){let t=[],n=[];function r(e,r,i,a,o=a,s=a){t.push(...e,...r,...i),n.push(...a.toArray(),...o.toArray(),...s.toArray())}function i(){let t=e===`reef`,n=e===`pebble`,i=t?6772584:n?0xcfa77a:8811128,a=[[-.88,-.36],[-.44,-.64],[.36,-.62],[.88,-.39],[1,.08],[.65,.53],[-.13,.68],[-.83,.41],[-.97,.1]],o=[[-.6,.7,0,4469564],[0,1,0,t?2180181:6307913],[.18,.94,-.02,t?3950171:i],[.43,.86,-.05,i],[.48,.84,-.07,t?9732224:0xaa8e77],[.7,.58,-.2,n?0xf0cd91:0xbba38d]],s=[];for(let[e,[t,n,i,c]]of o.entries()){let o=a.map(([r,a],o)=>{let s=1-e/5*(o===3?.24:o===6?.1:.035);return[(r*n*s+i)*.96,t+(e>=2?-.25*r+.08*a+.073*G(o*7):0),a*n*s]});if(e)for(let[t,n]of o.entries()){let i=(t+1)%o.length,a=.93+.21*G(t*13.9),l=J(c,a),u=J(c,a*(e===5?1.18:.85));r(s[t],n,o[i],u,l,l),r(s[t],o[i],s[i],u,l,u)}s=o}let c=[-.26,.83,.03],l=n?0xe5c589:t?9736860:0xc2a483;for(let e=0;e<s.length;e++)r(c,s[(e+1)%s.length],s[e],J(l,1.08),J(l),J(l));if(t)for(let[e,t,n,i]of[[-.48,.881,.04,.082],[-.36,.851,.16,.057],[-.57,.899,.15,.046]]){let a=r=>[e+i*K(r),t-.42*i*K(r),n+i*G(r)];for(let i=0;i<6;i++){let o=a(i*q/3),s=a((i+1)*q/3),c=[e,t-.21,n],l=J(0xffe6b3);r(c,o,s,J(0xa18668),l,l),r([e,t-.014,n],s,o,J(6111552),l,l)}}}function a(e,t,n,i,a,o,s){let c=K(e),l=G(e),u=(e,t,n)=>[c*e-l*n,t,l*e+c*n],d=u(.015,-.27,0),f=u(t*.46,i*.76,0),p=u(t,i-a,0),m=u(t*.47,i*.61,-n),h=u(t*.47,i*.61,n),g=J(o,.48),_=J(o,1.16),v=J(s);r(d,m,f,g,_,v),r(d,f,h,g,_,J(o)),r(m,p,f,_,v,v),r(f,p,h,_,v,J(o))}function s(e,t){let n=.46*K(e),i=.46*G(e),a=[n,t,i],o=J(9857321);r([0,-.08,0],[.052,0,.043],a,o),r([0,-.08,0],a,[n-.043,t,i-.021],o);let s=J(0xfff1bc),c=J(0xff6d22);for(let o=0;o<5;o++){let l=o*q*.4+e,u=[n+.265*K(l),t+.11,i+.265*G(l)],d=[n+.24*K(l+.9),t+.13,i+.24*G(l+.9)];r(a,u,d,c,s,s),r(a,d,[n+.13*K(l+.6),t-.06,i+.13*G(l+.6)],c,s,c)}}if(e===`reef`||e===`slate`||e===`pebble`)i();else{let t=e===`oat`,n=e===`iris`;for(let e=0;e<(t?17:11);e++){let r=e*2.3999,i=.5+.5*K(e*4.62),o=e%3/3;t?a(r,.48+.4*i,.086,1+.49*o,.62*i,7967257,0xffe382):a(r,.92-.34*o,.175+.073*i,.53+.8*o,.21*i,n?2654825:1271120,e%3==0?0xdbed63:n?0xadf341:8320687)}if(n)for(let e=0;e<3;e++)s(2.093*e,1.22+.24*e)}let c=new p;return c.setAttribute(`position`,new o(t,3)),c.setAttribute(`color`,new o(n,3)),c.computeVertexNormals(),c.computeBoundingBox(),c.computeBoundingSphere(),c}var X=(e,t,n)=>({x:e,z:t,width:n}),ee={source:X(106.23,33.66,.68),reach:[X(106.13,34.32,.68),X(105.85,34.78,.65),X(105.54,35.16,.65),X(105.39,35.49,.62),X(105.42,35.73,.54),X(105.5,35.97,.49),X(105.65,36.25,.6),X(106.72,36.88,.71),X(107.32,37.57,1),X(107.78,38.33,1.01),X(107.91,38.99,1.05),X(107.95,39.22,1.16)],lip:X(108.03,39.97,1.31),catch:X(108.29,41.73,1.23)},Z=-.17,te=.075,ne=30;function re(e,n){let{x:r,z:i,width:a}=n,o=t(e,r,i);return Array.from({length:72},(n,s)=>{let c=2*Math.PI*s/72,l=Math.cos(c),u=Math.sin(c),d=a*(2.36+.32*Math.sin(c*3-.4)+.2*Math.cos(c*5+.2)-.59*u+.13*Math.sin(c*7)),f=.01;for(;f+.025<d&&Math.abs(t(e,r+l*(f+.025),i+u*(f+.025))-o)<.04;)f+=.025;return f})}function ie(e,n){if(!(`size`in e)||!e.size)throw Error(`Use an explicitly sized terrain board.`);let{cols:r,rows:i}=e.size,a=[n.source,...n.reach,n.lip];if(a.length>32)throw Error(`Too many river handles.`);let o=e=>[e.x,e.z,e.width].every(Number.isFinite)&&e.width>0&&e.width<=4&&e.x-e.width>=0&&e.x+e.width<r&&e.z>=0&&e.z<i;if(![...a,n.catch].every(o))throw Error(`Water handle outside the terrain.`);let s=[],c=0;for(let n=1;n<a.length;n++){let r=a[n-1],i=a[n],o=Math.hypot(i.x-r.x,i.z-r.z);if(o<.1||o>40)throw Error(`Invalid river reach length.`);let l=Math.ceil(o/.045);for(let a=n===1?0:1;a<=l;a++){let n=a/l,u=r.x+(i.x-r.x)*n,d=r.z+(i.z-r.z)*n,f=r.width+(i.width-r.width)*n,p=Array.from({length:17},(n,r)=>t(e,u+f*(2*r/16-1),d)+te),m=Math.max(...p);if(m-Math.min(...p)>1.15||Math.min(...p)<0)throw Error(`River crosses an unsupported bank at `+[u,d]);s.push({x:u,z:d,width:f,y:m,heights:p,distance:c+n*o})}c+=o}for(let e=s.length-2;e>=0;e--){let t=s[e],n=s[e+1],r=Math.max(t.y,n.y);if(r-t.y>.24)throw Error(`River points uphill at `+[t.x,t.z]);t.y=r;for(let e=0;e<=16;e++)t.heights[e]=Math.max(t.heights[e],n.heights[e])}for(let e=0;e<=16;e++){let t=0,n=0,r=-1;for(let i of s){let a=i.heights[e];t-a>.45&&(r=i.distance,n=t),t=a;let o=i.distance-r;o<.4&&(i.heights[e]=Math.max(a,n-16*o*o))}}for(let e of s)e.y=Math.max(...e.heights);s[0].head=re(e,n.source);let l=s.at(-1),u=n.catch,d=Array.from({length:17},(n,r)=>t(e,u.x+u.width*(2*r/16-1),u.z)),f=Math.hypot(l.x-u.x,l.z-u.z);if(d.some(e=>e>=0)||l.y<1||f<.1||f>2)throw Error(`Fall must end in a nearby open catch below the lip.`);if(l.y-Math.min(...l.heights)>.15)throw Error(`Fall lip must be level across the channel.`);for(let n=1;n<=ne;n++){let r=n/ne,i=l.x+(u.x-l.x)*r,a=l.z+(u.z-l.z)*r,o=l.y+(-.20500000000000002-l.y)*r*r,d=l.width+(u.width-l.width)*r-.13*Math.sin(r*Math.PI)*Math.min(l.width,u.width);for(let n=0;n<=16;n++)if(t(e,i+d*(2*n/16-1),a)>o)throw Error(`Waterfall intersects its cliff.`);let f=s.at(-1);c+=Math.hypot(i-f.x,a-f.z,o-f.y),s.push({x:i,z:a,y:o,width:d,distance:c,flight:r})}return s}var ae=`
  uniform float clock;
  varying vec2 coord;
  ${D(`hash`)}
  ${E(`noise`,`hash`)}
  const vec3 spray=vec3(.84,1.,.98);
`,oe=`
  ${M}
  varying vec2 profile;
  void main(){
    float u=coord.x, flow=coord.y-clock;
    float flight=profile.x>1.5 ? profile.x-2. : profile.x;
    float fall=min(1.,flight*2.6);
    float surge=profile.y;
    // Broad travelling strokes under finer, broken streaks. Travel time
    // increases more slowly per metre as the descending sheet speeds up.
    float distortion=noise(vec2(3.*u,flow*1.7))-.5;
    float lane=u+(.072-.048*fall)*distortion;
    float film=threads(2.*lane-1.,flight,flow,distortion+.5);
    float current=noise(vec2(11.*lane+1.6*distortion,flow*1.92));
    float ribbon=smoothstep(.47,.83,current);
    float flume=noise(vec2(6.*lane,flow*3.1));
    float foam=noise(vec2(25.*lane,flow*7.));
    float fleck=noise(vec2(41.*lane,flow*17.));
    float rim=abs(u*2.-1.);
    float edge=smoothstep(.70,.98,rim+.18*distortion);
    float holes=smoothstep(.77,1.,rim+.12*(foam-.5));
    float wash=clamp(.63*surge+.38*fall+.30*edge,0.,1.);
    vec3 col=mix(vec3(.002,.102,.136),vec3(.01,.60,.58),
      clamp(.05+flume*.77+.16*edge+.23*ribbon,0.,1.));
    col=mix(col,vec3(.23,.82,.86),.25*foam+.49*wash);
    float white=smoothstep(.65,.83,.47*foam+.26*flume+.27*fleck+.21*wash);
    float curl=smoothstep(.59,.78,edge*.49+.45*foam+.25*fleck);
    col=mix(col,spray,clamp(.90*white+.63*curl+.28*wash,0.,1.));
    float thread=smoothstep(.30,.86,foam+.23*fleck);
    col=mix(col,spray,.12*thread*fall+.086*edge+.11*ribbon*thread+.51*film);
    float alpha=(.88+.09*wash)*(1.-holes)*smoothstep(0.,.52,coord.y);
    alpha*=1.-.53*fall*(1.-thread)*smoothstep(.32,.89,rim);
    // Let the last fraction of the falling sheet dissolve into the foam.
    alpha*=1.-.32*smoothstep(.87,1.,min(profile.x,1.))*fall;
    if(profile.x>1.5){
      // Narrow curling ribbons peel away from the curtain and break up
      // before reaching the catch. Their fork starts at the same lip.
      float shuttle=noise(vec2(1.7*u,flow*7.));
      float vapor=smoothstep(.04,.44,profile.x-2.);
      alpha*=vapor*smoothstep(.41,.78,shuttle)*.70;
      col=mix(col,spray,.60);
    }
    gl_FragColor=vec4(col,alpha);
    #include <colorspace_fragment>
  }`,se=`
  void main(){
    vec2 p=coord;
    float swash=noise(1.7*p+vec2(.17,-.37)*clock);
    float eddy=noise(3.12*p+vec2(.28,-.43)*clock);
    // Ripple fragments around an off-centre upwelling. UV is measured in
    // tiles, independent of the irregular cuts where rock meets the water.
    float r=length((p+vec2(.33,.51))*vec2(.79,1.08));
    float cycle=fract(r-.38*clock+.18*swash);
    float flash=smoothstep(.86,.95,cycle)*(1.-smoothstep(.95,1.,cycle));
    float glint=flash*smoothstep(.39,.8,eddy)*(1.-smoothstep(.5,1.58,r));
    float depth=1.-smoothstep(.13,2.1,r+.33*eddy);
    vec3 c=mix(vec3(.002,.106,.145),vec3(.012,.43,.39),depth*.47+swash*.36+.15*eddy);
    c=mix(c,spray,.49*glint+.12*smoothstep(.75,.91,eddy));
    gl_FragColor=vec4(c,.86);
    #include <colorspace_fragment>
  }`,ce=`
  ${P}
  void main(){
    vec2 p=coord;
    float a=atan(p.y,p.x+.00001);
    float chop=noise(5.1*p+vec2(.4,-1.4)*clock);
    // Expand with the outgoing current. Keep the impact bright and narrow,
    // with dissolving arcs and a short, translucent run into the inlet.
    float r=length(p*vec2(1.05,1.))+.024*sin(a*5.+2.*clock)+.055*(chop-.5);
    float front=fract(2.4*r-clock*.79+.032*sin(a*7.));
    float wave=smoothstep(.57,.79,front)*(1.-smoothstep(.79,.99,front));
    float breaks=smoothstep(.23,.71,noise(vec2(p.x*7.,p.y*5.-clock*.49)));
    float arcs=wave*breaks*(1.-smoothstep(.19,.62,fwidth(r)*2.4));
    float burst=1.-smoothstep(.13,.41,length((p+vec2(0.,.065))*vec2(.81,1.61))+.17*(chop-.47));
    float eddy=noise(12.*p+vec2(1.34,-1.83)*clock);
    float bubbles=smoothstep(.53,.82,eddy)*(1.-smoothstep(.21,.76,r));
    float wake=(1.-smoothstep(.09,.55,abs(p.x+.09*(chop-.5))))*smoothstep(.05,.42,p.y);
    float lace=smoothstep(.44,.8,noise(vec2(p.x*18.,p.y*5.-clock*1.6)))*wake;
    float blend=1.-smoothstep(.37,.99,r+.08*(chop-.5));
    float roller=wakes(p,clock,chop);
    float whites=clamp(burst*.91+arcs*.51+bubbles+.54*lace+.71*roller,0.,1.);
    vec3 col=mix(vec3(.016,.54,.53),spray,whites);
    float alpha=blend*clamp(.15+.19*chop+burst+.51*arcs+.76*bubbles+.38*lace+.74*roller,0.,1.);
    gl_FragColor=vec4(col,alpha);
    #include <colorspace_fragment>
  }`;function le(e){let t=new g;t.name=`Crown Lagoon spring`;let n={value:0},r=[],i=e[0],a=e.at(-1),s=e.filter(e=>e.flight);function c(e,i,a,s,c,l,d,f){let m=new p;m.setAttribute(`position`,new o(i,3)),m.setAttribute(`uv`,new o(a,2)),d&&m.setAttribute(`section`,new o(d,2)),m.setIndex(s);let h=new b({transparent:!0,depthWrite:!1,side:2,uniforms:{clock:n},vertexShader:f??`
        attribute vec2 section;
        varying vec2 profile;
        varying vec2 coord;
        void main(){
          coord=uv;
          profile=section;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:ae+c});h.forceSinglePass=!0;let g=new u(m,h);return g.name=e,g.renderOrder=l,g.raycast=()=>{},t.add(g),r.push(()=>{h.dispose(),m.dispose()}),g}if(i.head){let e=[i.x,i.y-.053,i.z],t=[0,0],n=[],r=i.head.length;i.head.forEach((a,o)=>{let s=Math.cos(2*Math.PI*o/r),c=Math.sin(2*Math.PI*o/r);e.push(i.x+s*a,i.y-.053,i.z+c*a),t.push(s*a/i.width,c*a/i.width),n.push(0,1+(o+1)%r,o+1)}),c(`Spring basin`,e,t,n,se,3)}let l=[],d=[],f=[],m=[],h=0,_=0;e.forEach((t,n)=>{let r=e[n-1]??t,i=t.flight??0,a=Math.max(0,r.y-t.y),o=t.distance-r.distance;h+=i?1/s.length:Math.hypot(o,a)/(2.65+Math.min(3,a*45)),_=Math.max(_-o*1.6,Math.min(1,a*4));for(let e=0;e<=16;e++){let r=e/16,a=t.heights?.[e]??t.y;if(l.push(t.x+(2*r-1)*t.width,a+.022*Math.sin(r*Math.PI),t.z),d.push(r,h),f.push(i,_),n&&e){let e=l.length/3-1,t=e-16-2;m.push(t,e-1,t+1,t+1,e-1,e)}}});for(let e of[-1,1]){let t=0;for(let n of s){let r=n.flight,i=n.x+e*n.width*(.79+.41*r),a=.093*n.width*(1-.38*r);for(let o of[-1,0,1])if(l.push(i+o*a,n.y,n.z+(.35+.16*e)*r),d.push((o+1)/2,h-1+r+.31*e),f.push(2+r,1),t&&o>-1){let e=l.length/3-1;m.push(e-4,e-1,e-3,e-3,e-1,e)}t++}}c(`Watercourse and falls`,l,d,m,oe,4,f);let v=a.width;c(`Tidal splash rings`,[-2*v,0,-1.84*v,2*v,0,-1.84*v,2*v,0,1.84*v,-2*v,0,1.84*v],[-1,-1,1,-1,1,1,-1,1],[0,2,1,0,3,2],ce,5).position.set(a.x,Z+.022,a.z+.22*v);let y=[],x=[],S=[],C=[];for(let e=0;e<48;e++){let t=e<16,n=t?e:e-16,r=n*2.399963;for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])y.push(a.x+.68*v*Math.sin(r),Z+.04,a.z+.16*v*Math.cos(r)),x.push(e,i),S.push(n*.617%1,(t?2:0)+(n*.391+.13)%1);let i=4*e;C.push(i,i+1,i+2,i,i+2,i+3)}let w=c(`Plunge spray`,y,x,C,`
    varying vec3 plume;
    void main(){
      float radius=length(coord);
      float opacity=.86*(1.-smoothstep(.42,1.,radius));
      vec3 color=spray;
      if(plume.x>.5){
        float wisp=noise(coord*2.1+vec2(plume.z*13.,-plume.y*2.2));
        float airy=1.-smoothstep(.08,.98,radius+.24*(wisp-.5));
        float fade=smoothstep(0.,.25,plume.y)*(1.-smoothstep(.34,1.,plume.y));
        opacity=.18*fade*airy*(.55+.70*wisp);
        color=mix(vec3(.48,.84,.91),spray,wisp);
      }
      gl_FragColor=vec4(color,opacity);
      #include <colorspace_fragment>
    }`,6,S,`
      attribute vec2 section;
      varying vec2 coord;
      varying vec3 plume;
      uniform float clock;
      void main(){
        float mist=step(1.5,section.y);
        float speed=fract(section.y);
        float t=fract(clock*mix(1.24+.83*speed,.46+.21*speed,mist)+section.x);
        float a=section.x*57.1;
        vec3 p=position;
        vec2 size;
        if(mist>.5){
          // Slow rising air, spreading away from the curtain and drifting
          // toward the open water before dissipating over the catch.
          p.x+=(.22+sin(a)*.87)*t+.13*sin(4.*t+a);
          p.y+=.13+t*(2.-t)*(1.23+.82*speed);
          p.z+=.12+t*(.63+.32*cos(a));
          size=vec2(1.22,1.04)*(.39+.61*t+.22*speed);
        }else{
          p+=vec3(sin(a)*.70*t,4.*t*(1.-t)*(.25+.86*speed),(.36+.6*cos(a))*t);
          size=vec2(.062,.134-.078*(4.*t*(1.-t)))*(.6+.52*section.x)*min(1.,9.*t*(1.-t));
        }
        vec4 v=modelViewMatrix*vec4(p,1.);
        v.xy+=uv*size;
        coord=uv;
        plume=vec3(mist,t,section.x);
        gl_Position=projectionMatrix*v;
      }`);return w.geometry.computeBoundingSphere(),w.geometry.boundingSphere.radius+=4.2,{group:t,update:e=>{n.value=e},dispose:()=>r.forEach(e=>e())}}var Q=-.17;function ue(e,r,s){let _=new g;_.name=`XL coastal springs`;let{cols:C,rows:w}=n(e),T=[],E=[],D=[],O=[],k={value:0},A=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),j=[],M=[];function N(n){let i=(e,t)=>(n?e:t)-r,a=(e,t)=>(n?t:e)-s,o=(n,r)=>t(e,i(n,r),a(n,r)),c=(e,t,n)=>i(e,t)>n&&a(e,t)>n&&i(e,t)<C-n&&a(e,t)<w-n;if(n?!c(427,236,2)||!c(440,238,3):!c(160,121,2)||!c(166,122,3))return;let l=[T.length,E.length,D.length,O.length,M.length],u=!0,d=0;function f(e,t,n,r,s,c,l=0,f=0,p=0){let m=T.length/3;for(let h=0;h<=21;h++){let g=2*h/21-1,_=Math.max(0,s),v=1-g*g,y=r*Math.sin(_*Math.PI*.86)*(.52*v+.14*Math.sin(g*5+d*2)+.08*Math.sin(g*9-d)),b=e+g*r*l+y,x=t+r*g;if(n<0&&o(b,x)>=0&&(u=!1),T.push(i(b,x),n+v*.027,a(b,x)),E.push(g,d,_,s>=0?1+p:f),c&&h<21){let e=m+h,t=e-21-1;D.push(t,e,t+1,t+1,e,e+1)}}}function p(e,t){let n=new S(t.map(e=>new v(...e))),r=(t.length-1)*7,i=n.getPoint(0);for(let a=0;a<=r;a++){let s=n.getPoint(a/r),{x:c,y:l,z:p}=s;for(let t of[-.93,-.45,0,.45,.93]){let n=o(c-(a===r?.008:0),l+p*t);Math.abs(n-e)>.13&&(u=!1)}d+=Math.hypot(c-i.x,l-i.y)/2.8;let m=x.smoothstep(c-t[t.length-1][0],-.44,0);f(c,l,e+.046,p,-1,a>0,0,m),i=s}}function m(e,t,r,s,c,l,p=0){let m=s-c,h=14+Math.ceil(m*3),g=Math.sqrt(m/9);for(let n of[-.8,0,.8]){let i=e+p*r*n,a=t+r*n;(o(i-.07,a)<s-.1||o(i+.07,a)>c+.1)&&(u=!1)}let _=d;_===0&&M.push({x:i(e,t),y:s+.046,z:a(e,t),east:n});let v=m>1.8,y=t+(n?-.045:.11),b=e+l;(c===Q?o(b,y)>0:Math.abs(o(b,y)-c)>.1)&&(u=!1);for(let n of v?[1,0]:[0])for(let i=0;i<=h;i++){let a=i/h,o=Math.sin(a*Math.PI),u=a*a*a;d=_+g*a;let v=r*(1-.24*o+.57*u),b=_===0?.077*(1-a)**3:0,x=e+l*a-b,S=t+(y-t)*a*a,C=s+.046-m*a*a-(c===Q?.12:0)*u;if(n){let e=(c===Q?-1:1)*r*(.58+.91*a+.28*o);f(x-.29*l*a,S+e,C,r*(.29-.13*o),a,i>0,0,0,n)}else f(x,S,C,v,a,i>0,p*(1-a))}O.push({x:i(b,y),y:c+.067,z:a(b,y),radius:c===Q?r*4.25:r*1.98,sea:c===Q,east:n,reach:l,height:m,width:r,airTime:g})}n?(m(427.46,236.46,.29,10.43,9,.73,1),p(9,[[428.04,236.46,.27],[428.53,236.48,.57],[429.12,236.29,.5],[429.94,235.89,.36],[430.57,235.94,.39],[431.45,236.43,.49],[432,236.5,.48]]),m(432,236.5,.48,9,5,1.03),p(5,[[432.87,236.5,.36],[433.39,236.49,.71],[434.15,236.26,.55],[434.76,235.94,.4],[435.32,236.14,.42],[436,236.55,.55]]),m(436,236.55,.55,5,3,.75),p(3,[[436.6,236.56,.36],[437.08,236.66,.65],[437.7,237.06,.53],[438.36,237.43,.38],[439,237.5,.47]]),m(439,237.5,.47,3,Q,1.73)):(m(160,121.47,.29,8.48,7,.64),p(7,[[160.51,121.46,.35],[160.96,121.4,.61],[161.55,120.93,.48],[162.1,120.46,.38],[162.67,120.58,.44],[163.51,121.34,.53],[164,121.49,.47]]),m(164,121.49,.47,7,Q,2.01)),u||([T.length,E.length,D.length,O.length,M.length]=l)}N(!1),N(!0);let P;if(O.length){let n=new p;n.setAttribute(`position`,new o(T,3)),n.setAttribute(`current`,new o(E,4)),n.setIndex(D);let g=new b({transparent:!0,depthWrite:!1,side:2,uniforms:{clock:k},vertexShader:de,fragmentShader:fe});g.forceSinglePass=!0;let x=new u(n,g);x.name=`Spring run and falling sheets`,x.renderOrder=12,_.add(x);let S=new p,C=[],w=[],A=[],N=[],F=[[-1,-1],[-1,1],[1,1],[1,-1]];for(let{x:e,y:t,z:n,radius:r,sea:i,east:a,height:o}of O){let s=C.length/3;for(let[c,l]of F)C.push(e+r*c,t,n+r*l),w.push(a?c:l,a?l:c,+!!i,s*.71),N.push(0,0,0,Math.sqrt(o/7.17));A.push(s,s+1,s+2,s,s+2,s+3)}for(let e of O){let t=Math.sqrt(e.height/7.17),n=7+Math.round(17*t);for(let r=0;r<n;r++){let n=C.length/3,i=r*2.39996+e.x*.45,a=e.height>1.8&&r%4==0,o=a?-.29*e.reach:.08,s=e.width*(a?e.sea?-1.49:1.49:1.23*Math.sin(i)),c=t*(.55+.6*Math.cos(i)),l=1.15*Math.sin(i)*t,u=t*(1.25+.81*Math.cos(i*7)),d=(r*.61803+e.z*.131)%1;for(let[n,r]of F)C.push(e.x+(e.east?o:s),e.y,e.z+(e.east?s:o)),w.push(n,-r,2,d),N.push(e.east?c:l,u,e.east?l:c,t);A.push(n,n+1,n+2,n,n+2,n+3)}}S.setAttribute(`drift`,new o(N,4)),S.setAttribute(`position`,new o(C,3)),S.setAttribute(`impact`,new o(w,4)),S.setIndex(A),S.computeBoundingSphere(),S.boundingSphere.radius+=3.8;let I=new b({transparent:!0,depthWrite:!1,uniforms:{clock:k},vertexShader:pe,fragmentShader:me}),L=new u(S,I);L.name=`Broken foam and expanding wakes`,L.renderOrder=13,_.add(L);let R=O.flatMap(e=>Array.from({length:e.sea?46:27},(t,n)=>{let r=n*2.39996+e.x*.45,i=n%3==0,a=n%4!=0,o=Math.sqrt(e.height/7.17),s=e.radius*(.24+.19*Math.sin(r*3)+(a?.38*o:0)),c=Math.sin(r)*e.width,l=e.x+(e.east?0:c),u=e.z+(e.east?c:0);if(i){let t=e.reach*(.47+.57*Math.abs(Math.cos(r*2))),i=c*(.53+.74*Math.cos(r*3));return{x:l-(e.east?e.reach:0),z:u-(e.east?0:e.reach),y:e.y+e.height,dx:e.east?t:i,dz:e.east?i:t,phase:n*.61803%1,height:.11+.045*Math.cos(r),descent:e.height*Math.min(1,(t/e.reach)**2*.91),speed:1.04/(e.airTime*t/e.reach),size:a?.022:.036}}let d=(a?.9:.15)*o*(.91+.48*Math.sin(r*7));return{x:l,z:u,y:e.y,dx:Math.cos(r)*s,dz:Math.sin(r)*s,phase:n*.61803%1,height:d,speed:Math.sqrt(9/(4*d)),descent:0,size:(a?.032:.082)*(e.sea?1.19:.84)*(.94+.26*Math.cos(r*5))}})),z=new c(1,0),B=new h({color:0xe9fffa,transparent:!0,opacity:.91,depthWrite:!1}),V=new y(z,B,R.length);V.instanceMatrix.setUsage(i),V.name=`Cliff spray`,V.renderOrder=14,_.add(V);for(let e of[x,L,V])e.raycast=()=>{};let H=new f;P=e=>{for(let t=0;t<R.length;t++){let{x:n,y:r,z:i,dx:a,dz:o,phase:s,speed:c,height:l,descent:u,size:d}=R[t],f=(e*c+s)%1,p=4*f*(1-f),m=d*Math.min(1,p*3),h=u?f:.26+.74*f;H.makeScale(m,m*(u?1+2.7*f:1.47-.77*p),m),H.setPosition(n+a*h,r+l*p-u*f*f,i+o*h),V.setMatrixAt(t,H)}V.instanceMatrix.needsUpdate=!0};let U=new a,W=new v;for(let{x:e,y:t,z:n,dx:r,dz:i,height:a,descent:o}of R)U.expandByPoint(W.set(e,t+a,n)),U.expandByPoint(W.set(e+r,t-o,n+i));V.boundingSphere=U.expandByScalar(.24).getBoundingSphere(new d);let G=[];O.some(e=>e.east)&&G.push([428.77,237.13,9,.34],[429.19,237.01,9,.16],[433.78,235.56,5,.36],[433.24,235.63,5,.24],[434.27,235.53,5,.12],[433.41,237.32,5,.22],[437.26,237.58,3,.32],[436.98,237.34,3,.14]),O.some(e=>!e.east)&&G.push([120.66,160.94,7,.31],[120.7,160.52,7,.15],[122,160.76,7,.29]);let K=Y(`reef`),q=new m({vertexColors:!0,roughness:.48}),J=[[-.42,-.03,.32,.23],[.41,-.09,.22,.19],[-.16,.19,.32,.37],[.24,.15,.25,.24]],X=new y(K,q,G.length+J.length*M.length);X.name=`Basin stones`,X.castShadow=X.receiveShadow=!0,X.count=0;for(let[n,i,a,o]of G)Math.abs(t(e,n-r,i-s)-a)>.12||(H.makeRotationY(n+i*2).scale(new v(o*1.14,o*.76,o)),H.setPosition(n-r,a+.028,i-s),X.setMatrixAt(X.count++,H));for(let e of M){let t=e.east?Math.PI*.75:0,n=Math.cos(t),r=Math.sin(t);for(let[i,a,o,s]of J)H.makeRotationY(t).scale(new v(s,.19,o)),H.setPosition(e.x+n*i,e.y+a,e.z-r*i),X.setMatrixAt(X.count,H),X.setColorAt(X.count++,new l(.55,.65,.76))}X.raycast=()=>{},_.add(X),j.push(()=>{X.dispose(),q.dispose(),K.dispose(),n.dispose(),g.dispose(),S.dispose(),I.dispose(),V.dispose(),z.dispose(),B.dispose()})}let F=-1;function I(e){let t=A?.matches?.43:Math.max(0,e);F!==t&&P&&(F=k.value=t,P(t))}return I(0),{group:_,update:I,dispose(){P=void 0,_.removeFromParent(),_.clear();for(let e of j.splice(0))e()}}}var de=`
  attribute vec4 current;
  varying vec4 v;
  void main(){
    v=current;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fe=`
  ${M}
  varying vec4 v;
  uniform float clock;
  ${D(`hash`)}
  ${E(`dab`,`hash`)}
  void main(){
    // Time of flight stretches marks as the falling water accelerates.
    float fall=min(v.w,1.),split=max(0.,v.w-1.);
    float p=v.y-clock+.22*split;
    float u=v.x+.09*(dab(vec2(2.*v.x,p*6.))-.5)+.028*sin(21.*p-v.x*5.);
    float rim=abs(u),aa=clamp(fwidth(v.x)*.75,.026,.29);
    float broad=dab(vec2(2.4*u,p*3.3));
    float sweep=dab(vec2(4.*u+.45*broad,p*5.2+.49*v.y));
    float fleck=dab(vec2(9.*u+broad,12.*p+.5*sweep));
    float shape=1.-smoothstep(.88-aa,1.+aa,rim+(fleck-.5)*.12);
    float fringe=smoothstep(.71,.95,rim);
    float crest=fall*(1.-smoothstep(.0,.28,v.z));
    float impact=smoothstep(.68,1.,v.z);
    // Wet contact at the seated edge, dark depths, then irregular blades
    // of brighter water that open towards the sea.
    vec3 stream=mix(vec3(.003,.084,.093),vec3(.021,.6,.51),
      clamp(.08+.45*broad+.41*sweep+.3*(fleck-.5),0.,1.));
    vec3 glass=mix(vec3(.002,.146,.214),vec3(.25,.78,.70),.62*broad+.38*sweep);
    float silk=threads(u,v.z,p,sweep);
    // The cleft is in shadow. Light only catches the front of the lip.
    float shade=smoothstep(.015,.18,v.y);
    vec3 water=mix(stream,glass,fall);
    water*=1.-.69*(1.-fall)*fringe-.12*split;
    float edge=smoothstep(.72-aa,.82,rim)*(1.-smoothstep(.81,.88+aa,rim));
    float glint=smoothstep(.54,.77,sweep)*smoothstep(.34,.59,fleck);
    float white=.69*silk+.64*glint+.21*edge*(.2+.8*broad)+.56*fall*fringe*sweep
      +(.44*crest+.68*impact)*(.18+.82*fleck)+.37*split;
    // The crumbling foot aerates before it reaches the pool.
    float air=impact*smoothstep(.22,.74,dab(vec2(12.*u+p,23.*p+sweep)));
    water=mix(water,vec3(.94,1.08,1.08),clamp(white+.48*air,0.,1.));
    float gaps=fall*smoothstep(.24,.9,v.z)*smoothstep(.25,.55,rim);
    shape*=1.-.92*gaps*(1.-smoothstep(.31,.53,.76*sweep+.24*fleck));
    shape*=mix(1.,smoothstep(.24,.57,fleck+.17*sweep),split);
    water*=mix(vec3(.19,.35,.47),vec3(1.),shade);
    gl_FragColor=vec4(water,shape*(.96-.08*fall-.16*split));
    #include <colorspace_fragment>
  }`,pe=`
  attribute vec4 impact;
  attribute vec4 drift;
  uniform float clock;
  varying vec4 v;
  varying vec2 plume;
  void main(){
    v=impact;
    plume=vec2(0.,drift.w);
    vec3 center=position;
    float size=0.;
    if(impact.z>1.5){
      float age=fract(impact.w+clock*(.69+.38*impact.w));
      float lift=age*(2.-age);
      center+=drift.xyz*vec3(lift,.75*lift, lift);
      center.y+=.036;
      size=drift.w*(.36+.73*age);
      plume.x=smoothstep(.0,.13,age)*(1.-smoothstep(.16,1.,age));
    }
    vec4 eye=modelViewMatrix*vec4(center,1.);
    // The local block scale differs between the Studio and Game cameras.
    eye.xy+=impact.xy*size*length(modelViewMatrix[0].xyz);
    gl_Position=projectionMatrix*eye;
  }
`,me=`
  ${P}
  varying vec4 v;
  varying vec2 plume;
  uniform float clock;
  void main(){
    float t=clock+v.w;
    if(v.z>1.5){
      vec2 p=v.xy;
      float curl=sin(5.*p.x+8.*v.w+t*2.)*cos(6.*p.y-3.*t);
      float body=1.-smoothstep(.03,.93,dot(p,p)+.13*curl);
      float feather=.5+.5*sin(p.x*11.+t)*cos(p.y*9.-t*3.);
      float alpha=(.12+.21*plume.y)*plume.x*body*body*(.59+.54*feather);
      gl_FragColor=vec4(.8+.09*curl,1.,.98,alpha);
    }else{
      // The glassy depression underneath the broken foam darkens the
      // contact. Big drops sweep longer-lived bubbles out into the sea.
      float a=atan(v.y,v.x+.00001);
      // Fade angular detail at the pole to avoid a flickering pinwheel.
      float radius=length(v.xy),polar=smoothstep(.04,.31,radius);
      float r=radius+polar*(.038*sin(a*5.+t*2.)+.025*sin(a*9.-t*3.));
      float scatter=.5+.5*polar*sin(7.*a+sin(11.*a+4.*t)+r*8.);
      vec2 d=v.xy;
      d.y*=.82;
      float lobe=min(length(d-vec2(.02,.17)),length(d+vec2(.17,.21)));
      float foam=1.-smoothstep(.10,.29+.16*scatter+.05*plume.y,lobe+.022*polar*sin(13.*a+4.*t));
      foam=max(foam,1.-smoothstep(.06,.22,radius));
      float crest=pow(.5+.5*cos(r*24.-t*6.2),7.)*smoothstep(.12,.79,scatter);
      float ring=crest*smoothstep(.14,.37,r)*(1.-smoothstep(.55,1.,r));
      ring=mix(ring,wakes(v.yx,t,scatter),.47+.38*v.z);
      float bank=1.-smoothstep(.56,.91,r);
      float bubbles=smoothstep(.68,.89,scatter)*bank*plume.y*(.48+.38*sin(42.*r-6.*t));
      vec3 deep=mix(vec3(.008,.23,.27),vec3(.012,.43,.42),smoothstep(.25,.68,r));
      vec3 col=mix(deep,vec3(.92,1.11,1.07),clamp(foam+1.24*ring+bubbles,0.,1.));
      float alpha=max(foam,max(ring+bubbles,bank*(.94-.36*v.z)));
      gl_FragColor=vec4(col,min(1.,alpha)*(1.-smoothstep(.89,.99,r)));
    }
    #include <colorspace_fragment>
  }`,{abs:he,sin:$}=Math,ge=()=>{};function _e(e){return ve(e,e.sculpt?.voxels?.version===3?e=>le(ie(e,ee)):ue)}function ve(e,t){let n=k(e);if(!n)return;let r=O(e,n),i=new g,a=new g;i.name=`Waterside`,a.name=`Surf contacts`,i.add(a);let o=t?.(e.sculpt.voxels,n.x,n.z);o&&i.add(o.group);let s=new Map;for(let e of r)s.has(e.kind)||s.set(e.kind,[]),s.get(e.kind).push(e);let c=Array.from(s,([e,t])=>{let n=e===`reef`||e===`slate`||e===`pebble`,r=Y(e),o=new m({vertexColors:!0,roughness:e===`reef`?.48:.88,side:n?0:2});n||A(o);let s=new y(r,o,t.length);s.castShadow=s.receiveShadow=!0,s.name=`Bank • `+e,s.raycast=ge;let c=t.map(({x:t,y:r,z:i,seed:a,yaw:o,r:c},u)=>{let d=n?(e===`pebble`?.45:.9)+.34*$(a):1.12+.21*$(a),p=n?.87+.19*$(a*4.63):1,m=new f().makeRotationY(-o).scale(new v(c,c*d,c*p)).setPosition(t,r,i),h=.91+.105*$(a*3.13),g=new l(1,1,1);return n&&e!==`pebble`&&(e===`reef`&&$(a*9)<-.25?g.setRGB(.69,.81,.94):$(a*9)>.28&&g.setRGB(.88,.9,.98)),s.setMatrixAt(u,m),s.setColorAt(u,g.multiplyScalar(h)),{x:t,z:i,r:c,m,colour:g}});return s.computeBoundingSphere(),(e===`reef`?a:i).add(s),{mesh:s,instances:c,wet:e===`reef`}}),u=[];function d(e){let t=u.length!==2*e.length,n=0;for(let r of e){let e=r.x/2,i=r.z/2;(e!==u[n]||i!==u[n+1])&&(t=!0),u[n++]=e,u[n++]=i}if(t){u.length=n;for(let{mesh:e,instances:t,wet:r}of c){if(r)continue;let i=0;e:for(let{x:r,z:a,r:o,m:s,colour:c}of t){for(let e=0;e<n;e+=2)if(he(u[e]-r)<o+.59&&he(u[e+1]-a)<o+.59)continue e;e.setMatrixAt(i,s),e.setColorAt(i++,c)}e.count=i,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}}let p;return{group:i,reef:a,occupy:d,bind(e,t,r){p?.dispose(),p=L(n,e,t,i,r??o?.group)},hasStream:!!o?.group.children.length,update(e,t){p?.update(e,t??o?.group),o?.update(e)},dispose:()=>{p?.dispose(),o?.dispose();for(let{mesh:e}of c)e.dispose(),e.geometry.dispose(),e.material.dispose();i.removeFromParent()}}}export{W as n,_e as t};