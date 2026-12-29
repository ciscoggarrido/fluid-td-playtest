//# allFunctionsCalledOnLoad
import{A as e,M as t,_ as n,a as r,b as i,c as a,i as o,j as s,k as c,l,o as u,r as d,s as f,v as p}from"./coverage-view-DWs4QNxl.js";import{$n as m,$r as h,Dt as g,Lt as _,Rt as ee,U as v,an as te,ar as y,ft as ne,in as re,io as ie,ir as ae,j as oe,jr as se,no as ce,qi as le,qt as ue,ro as b,rr as de,sn as x,ta as S,tr as fe,ua as pe,x as me}from"./three.core-DYovrwfO.js";import{O as he,_ as ge,c as _e,j as ve,m as ye}from"./camps-DqKLEQB5.js";import{d as be,n as xe}from"./vents-Cdx0UKdM.js";import{H as Se,N as Ce,V as we,_ as C,a as Te,c as w,h as T,l as E,m as D,u as O,x as Ee}from"./starvation-CQG6eMD6.js";import{n as De,r as Oe}from"./rect-pads-hD24m-wc.js";import{o as k,t as ke}from"./mortar-footprint-DtOg8sjs.js";import{c as Ae}from"./island-contact-DyCwrKaQ.js";import{L as je,R as Me,g as Ne,t as A}from"./world-CzyW9gAy.js";import{f as Pe}from"./surface-DyXZc0-4.js";import{t as Fe}from"./art-pass-BnT88r0_.js";import{t as Ie}from"./room-CmCkUEw_.js";import{n as j,r as Le}from"./three.module-Cl2s3u88.js";import{s as Re}from"./goo-look-BdFvHigt.js";var ze=1.7,Be=(e=ze)=>`{vec4 near=projectionMatrix*vec4(mvPosition.xyz*(1.-${e.toFixed(2)}/length(mvPosition.xyz)),1.);gl_Position.z=near.z/near.w*gl_Position.w;}`,Ve=Be(),He=new se(1,1).rotateX(-Math.PI/2);function Ue(){return new S({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 at;
      varying vec3 hue;
      void main(){
        at=uv*2.-1.;
        hue=vec3(1.);
        #ifdef USE_INSTANCING_COLOR
          hue=instanceColor;
        #endif
        vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        ${Ve}
      }
    `,fragmentShader:`
      varying vec2 at;
      varying vec3 hue;
      void main(){
        float d=length(at), aa=clamp(fwidth(d),.02,.2);
        float core=1.-smoothstep(.20-aa,.20+aa,d), glow=1.-smoothstep(0.,1.,d);
        gl_FragColor=vec4(mix(hue,mix(hue,vec3(1.5),.45),core),max(core,.62*glow*glow));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}var We={good:`#a1ffe7`,warn:`#ffc669`,bad:`#ff806f`,water:`#5fe0ff`,holo:`#a98bff`},Ge={good:{hue:s.reach,edge:[.62,1.66,1.16]},warn:{hue:[1.5,.8,.16],edge:[1.72,1.3,.62]},bad:{hue:s.coral,edge:[1.7,.62,.48]},water:{hue:[.12,.92,1.42],edge:[.62,1.42,1.7]},holo:{hue:[.52,.34,1.36],edge:[1.1,.86,1.86]}},Ke=e=>Object.keys(We).find(t=>We[t]===e)??`good`,qe=`
  varying vec3 facing, seen;
  void main(){
    vec4 at=vec4(position,1.);
    vec3 way=normal;
    #ifdef USE_INSTANCING
      at=instanceMatrix*at;
      way=mat3(instanceMatrix)*way;
    #endif
    vec4 mvPosition=modelViewMatrix*at;
    facing=normalMatrix*way;
    seen=mvPosition.xyz;
    gl_Position=projectionMatrix*mvPosition;
    // The grass stands where a building would press it down: its foot shows all the same.
    ${Be(1)}
  }
`,Je=class extends S{constructor(e=`good`){super({uniforms:{hue:{value:new b},edge:{value:new b}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:qe,fragmentShader:`
        uniform vec3 hue, edge;
        varying vec3 facing, seen;
        void main(){
          vec3 n=normalize(facing), eye=normalize(-seen);
          float turned=1.-abs(dot(n,eye)), up=dot(n,viewMatrix[1].xyz)*.5+.5;
          // Where a face turns away the light gathers, as at a range's rim. The top is brighter than the sides.
          float rim=turned*turned*(1.6-.6*turned);
          vec3 body=hue*mix(.16,.86,up*up);
          gl_FragColor=vec4(mix(body,edge,min(1.,.95*rim)),mix(.68,.97,rim));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),this.name=`Placement ghost`,this.tone=e}set tone(e){let{hue:t,edge:n}=Ge[e];this.uniforms.hue.value.fromArray(t),this.uniforms.edge.value.fromArray(n)}},M=new S({name:`Placement ghost, depth`,colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:qe,fragmentShader:`void main(){gl_FragColor=vec4(0.);}`});function Ye(e,t){let n=[];e.traverse(e=>{e instanceof y&&n.push(e)});for(let e of n){e.material=t,e.castShadow=e.receiveShadow=!1,e.renderOrder=2;let n;if(e instanceof x){let t=n=new x(e.geometry,M,0);t.instanceMatrix=e.instanceMatrix,t.count=e.count,t.frustumCulled=e.frustumCulled}else n=new y(e.geometry,M);Object.defineProperty(n,"geometry",{get:()=>e.geometry}),n.renderOrder=1,n.raycast=()=>{},e.add(n)}}function Xe(e){let{position:t,normal:n}=e.attributes,r=new oe;return r.name=e.name,r.setAttribute(`position`,t),n&&r.setAttribute(`normal`,n),r.setIndex(e.index),r.drawRange={...e.drawRange},r}function Ze(e){let t=new Map,n=new Map,r=e=>{let t=n.get(e);return t||n.set(e,t=Xe(e)),t},i=e=>{let n;if(e instanceof y){let t=e.geometry;if(e instanceof pe||e instanceof me||t.isInstancedBufferGeometry)return null;if(e instanceof x){let i=new x(r(t),M,0);i.instanceMatrix=e.instanceMatrix,i.count=e.count,n=i}else n=new y(r(t),M)}else if(e.isSprite||e.isPoints||e.isLine||e.isLight)return null;else n=new ue;n.name=e.name,n.visible=e.visible,n.layers.mask=e.layers.mask,n.frustumCulled=e.frustumCulled,n.position.copy(e.position),n.rotation.copy(e.rotation),n.scale.copy(e.scale),n.matrixAutoUpdate=e.matrixAutoUpdate,e.matrixAutoUpdate||n.matrix.copy(e.matrix),t.set(e,n);for(let t of e.children){let e=i(t);if(!e)return null;n.add(e)}return n},a=i(e);return a&&{root:a,of:e=>t.get(e)}}function Qe(e){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new ae,r=new ae,i=new de,a=new b,o=[],s=[],c=[],l=(e,t)=>{let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),l=o.length/3;if(!n||!r)return;i.getNormalMatrix(t);for(let e=0;e<n.count;e++)o.push(...a.fromBufferAttribute(n,e).applyMatrix4(t).toArray()),s.push(...a.fromBufferAttribute(r,e).applyMatrix3(i).normalize().toArray());let u=e.index?.count??n.count,d=e.drawRange.start,f=Math.min(u,d+e.drawRange.count),p=t.determinant()<0;for(let t=d;t+2<f;t+=3)for(let n of p?[0,2,1]:[0,1,2])c.push(l+(e.index?e.index.getX(t+n):t+n))},u=i=>{if(!(i!==e&&!i.visible||i instanceof y&&i.material===M)){if(i instanceof y){if(n.multiplyMatrices(t,i.matrixWorld),i instanceof x)for(let e=0;e<i.count;e++)i.getMatrixAt(e,r),l(i.geometry,r.premultiply(n));else l(i.geometry,n)}i.children.forEach(u)}};u(e);let d=new oe;return d.setAttribute(`position`,new _(o,3)),d.setAttribute(`normal`,new _(s,3)),d.setIndex(c),d}var $e=!!Ne.sculpt?.voxels,N=new Float64Array(w).fill(1/0),et=new Uint8Array(w);function tt(e){if(N[e]===1/0){let t=T(e),n=C(e);N[e]=Ee(`turret`,t,n)?.base??NaN,et[e]=Ae(t,n)===void 0?0:1}return N[e]}var nt=1,rt=2,P=3,it=class{tiles;known=new Uint8Array(w);all;kind;rotation;offX;offZ;cols;rows;constructor(e,t){this.kind=e,this.rotation=t;let n=k(e),r=De(e,t),i=ke(e);this.offX=i||n&&t%2==1||r&&r.w%2==0?1:0,this.offZ=i||n&&t%2==0||r&&r.d%2==0?1:0;let a=Math.floor(E/2)*O+Math.floor(O/2),o=T(a),s=C(a),c=we(e,o-this.offX,s-this.offZ,t),l=c.map(e=>Math.round((e.x-o)/2)),u=c.map(e=>Math.round((e.z-s)/2));this.tiles=c.map((e,t)=>u[t]*O+l[t]),this.cols=[Math.min(...l),Math.max(...l)],this.rows=[Math.min(...u),Math.max(...u)],this.raised()}at(e){return this.known[e]||(this.known[e]=this.look(e))}everywhere(){if(!this.all){let e=[];for(let t=0;t<w;t++)this.at(t)!==P&&e.push(t);this.all=Int32Array.from(e)}return this.all}inside(e){let{x:t,z:n}=e,r=e.radius*2,i=[],a=Math.max(0,Math.floor((t-r)/2)),o=Math.min(O-1,Math.floor((t+r)/2)),s=Math.max(0,Math.floor((n-r)/2)),c=Math.min(E-1,Math.floor((n+r)/2));for(let t=s;t<=c;t++)e:for(let n=t*O+a;n<=t*O+o;n++)if(this.known[n]!==P){for(let t of this.tiles)if(!Se(e,T(n+t),C(n+t)))continue e;this.at(n)!==P&&i.push(n)}return i}forget(e){this.all=void 0;for(let{col:t,row:n}of e)for(let e of this.tiles)for(let r=n-1;r<=n+1;r++)for(let n=t-1;n<=t+1;n++)this.known[r*O+n-e]=0;this.raised()}raised(){for(let{col:e,row:t}of je())for(let n of this.tiles){let r=t*O+e-n;r>=0&&r<w&&(this.known[r]=this.ask(r))}}look(e){let t=e%O,n=Math.floor(e/O),{tiles:r,cols:i,rows:a,kind:o,rotation:s}=this;if(t+i[0]<0||t+i[1]>=O||n+a[0]<0||n+a[1]>=E)return P;if(!$e)return this.ask(e);let c=T(e)-this.offX,l=C(e)-this.offZ,u=r.length===1,d=NaN,f=!1;for(let t of r){let n=tt(e+t);if(et[e+t]&&!u)f=!0;else if(n!==n||d===d&&n!==d)return P;else d=n}return f||!u&&Ae(c,l)!==void 0?this.ask(e):Ce(o,c,l,s)?nt:P}ask(e){let t=Ee(this.kind,T(e)-this.offX,C(e)-this.offZ,this.rotation);return t?t.high-t.low>.045?rt:nt:P}},F=new Map,at=Me,ot=je();function st(e,t){if(at!==Me){at=Me;let e=[...ot,...ot=je()];for(let{col:t,row:n}of e)N[n*O+t]=1/0;for(let t of F.values())t.forget(e)}let n=e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||k(e)||Oe(e)?t%2:0,r=e+`:`+n,i=F.get(r);return i||F.set(r,i=new it(e,n)),i}function ct({depth:e,w:t,spacing:n}){let r=new Int8Array(w).fill(-1),i=Int32Array.from({length:t},(e,t)=>Math.floor((t+.5)*n/2));for(let a=0,o=0;o<e.length;a++){let s=Math.floor((a+.5)*n/2)*O;for(let n=0;n<t;n++,o++)e[o]>0&&(r[s+i[n]]=0)}for(let e=0,t=0;e<E;e++)for(let n=0;n<O;n++,t++)if(!r[t])for(let t=Math.max(0,e-1);t<=Math.min(E-1,e+1);t++)for(let e=Math.max(0,n-1);e<=Math.min(O-1,n+1);e++)r[t*O+e]===-1&&(r[t*O+e]=2);for(let e=0;e<w;e++)r[e]===2&&(r[e]=0);return r}function lt(e,t,n,r,i,a=new Int8Array(w)){let o=st(e,t),{tiles:s}=o,c=new Uint8Array(w);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<O*2&&t.z<E*2&&(c[D(t.x,t.z)]=1);for(let{x:e,z:t}of he())for(let n=-2;n<=2;n+=2)for(let r=-2;r<=2;r+=2){let i=D(e+r,t+n);ve(T(i),C(i),.94)&&(c[i]=1)}let l=ge();e===`uplink`&&c.fill(1);for(let t of l){let n=(e,t,n)=>{for(let r=-t;r<=t;r+=2)for(let i=-t;i<=t;i+=2)c[D(e.x+i,e.z+r)]=n};for(let e of t.homes)for(let t of ye(e))n(t,0,1);for(let r of t.pads)e===`uplink`?!t.lost&&r.uplink===null&&n(r,1,0):n(r,1,1)}for(let{x:e,z:t}of _e())c[D(e,t)]=1;if(e===`alternator`){let e=xe().filter(e=>!c[D(e.x+1,e.z+1)]);c.fill(1);for(let t of e)for(let e of[-1,1])for(let n of[-1,1])c[D(t.x+e,t.z+n)]=0}else for(let e of be())c[D(e.x,e.z)]=1;let u=new Uint8Array(w),d=0,f=0;e:for(let e of i&&i.progress<1?o.inside(i):o.everywhere()){for(let t of s){let n=e+t;if(c[n]||(a[n]||=r(T(n),C(n))?1:-1)===1)continue e}let t=o.at(e);u[e]=t,d++,t===rt&&f++}return{field:u,available:d,leveling:f,dots:ke(e)||e===`heliport`||k(e)||Oe(e)}}var I=0,ut={step(){if(!$e)return!1;let e=performance.now()+1.5,t=st(`turret`,0);do for(let e=Math.min(w,I+32);I<e;)t.at(I++);while(I<w&&performance.now()<e);return I<w}},L={value:0},dt={value:new ce};function ft(t,n,r=0){let i=n?De(n,r):null;L.value=t?i?i.w%2?i.d%2?2:4:i.d%2?5:3:t.dots?n===`heliport`?2:k(n??``)?4+r%2:3:1:0;let a=L.value;dt.value.set(a===3||a===5?.5:0,a===3||a===4?.5:0),t&&e(t.field)}var pt=`
uniform float surveyShape;
uniform vec2 surveySeam;
void paintBuildSurvey(inout vec3 lit, vec3 world, vec2 wide){
  vec2 p=world.xz, at=p+surveySeam, tile=floor(at);
  const vec2 last=vec2(${O-1}.,${E-1}.);
  vec2 inside=step(vec2(0.),tile)*step(tile,last);
  // Low two bits of plan alpha: level ground or a plinth. Ignore the independent sight flag.
  int info=int(texelFetch(planField,ivec2(clamp(tile,vec2(0.),last)),0).a*255.+.5)&3;
  float on=float(min(info,1))*inside.x*inside.y*step(.04,world.y), support=float(info>>1);
  vec2 local=abs(at-tile-.5);
  float aa=clamp(max(wide.x,wide.y),.015,.13), edge=max(local.x,local.y);
  // The tile's border, a pin in its middle, a diamond.
  vec3 soft=1.-smoothstep(vec3(.032,.085,.18),vec3(.038,.105,.19)+aa,vec3(.5-edge,edge,local.x+local.y));
  float tiles=1.-step(1.5,surveyShape), band=step(.65,fract((p.x+p.y)*2.6))*support;
  GUIDE_STROKE(on*mix(soft.z,max(soft.x,soft.y),tiles));
  lit=mix(lit,mix(vec3(.085,.55,.44),vec3(.85,.47,.105),support),on*tiles*(.23+.06*band));
  lit=mix(lit,mix(vec3(.51,1.0,.87),vec3(1.,.82,.48),support),on*mix(.82*soft.z,.44*soft.x+.22*soft.y,tiles));
}
`,mt=120,ht=104;function gt(e,t){return Number.isFinite(t)&&t>=(e?ht:mt)}function _t(e,t,n){let r=[],i=new Map,a=(e,t,n)=>JSON.stringify([e,t,n]);for(let o of e){if(o.key===null||!Number.isFinite(o.x)||!Number.isFinite(o.y)){r.push({members:[o]});continue}let e=Math.floor(o.x/t),s=Math.floor(o.y/n),c=-1,l=1/0;for(let u=e-1;u<=e+1;u++)for(let e=s-1;e<=s+1;e++){let s=i.get(a(o.key,u,e));if(s)for(let e of s){let i=r[e].members[0],a=((o.x-i.x)/t)**2+((o.y-i.y)/n)**2;a<=1&&(a<l||a===l&&e<c)&&(c=e,l=a)}}if(c>=0){r[c].members.push(o);continue}let u=a(o.key,e,s),d=i.get(u);d?d.push(r.length):i.set(u,[r.length]),r.push({members:[o]})}return r}var vt=.67;function yt(e,t,n,r,i){return!i&&t===`warn`&&n>=0&&[`dry`,`reactor`,`burner`,`belt`,`full`].includes(e)?e+`
`+r:null}function bt(e,t){return t<=1?e:e.startsWith(`Dry · `)?t+` dry`+e.slice(3):e+` ×`+t}var xt=326,St=184,Ct=26,wt=1.18,R=e=>JSON.stringify([e.key,e.id]),Tt=e=>e.key!==null&&e.id>=0&&[e.x,e.y,e.worldX,e.worldZ].every(Number.isFinite),Et=class{previous=new Map;clear(){this.previous.clear()}group(e){let t=[],n=new Map,r=new Map,i=Ct*wt,a=(e,t,n)=>JSON.stringify([e,t,n]),o=this.previous,s=e.filter(Tt).sort((e,t)=>Number(o.get(R(t))===t.id)-Number(o.get(R(e))===e.id)||e.id-t.id);for(let n of e)Tt(n)||t.push({members:[n]});for(let e of s){let s=R(e),c=o.get(s),l=Math.floor(e.worldX/i),u=Math.floor(e.worldZ/i),d=-1,f=1/0;for(let r=l-1;r<=l+1;r++)for(let i=u-1;i<=u+1;i++)for(let o of n.get(a(e.key,r,i))??[]){let n=t[o].members[0],r=Math.abs(n.x-e.x)/xt,i=Math.abs(n.y-e.y)/St,a=Math.hypot(n.worldX-e.worldX,n.worldZ-e.worldZ)/Ct,s=c===n.id?wt:1;if(r>s||i>s||a>s)continue;let l=r*r+i*i+a*a-(c===n.id?4:0);(l<f||l===f&&o<d)&&(d=o,f=l)}if(d===-1){d=t.length,t.push({members:[e]});let r=a(e.key,l,u),i=n.get(r);i?i.push(d):n.set(r,[d])}else t[d].members.push(e);r.set(s,t[d].members[0].id)}this.previous=r,t.sort((e,t)=>e.members[0].priority-t.members[0].priority||t.members.length-e.members.length);let c=[],l=[],u=new Set;for(let e of t){let{key:t,priority:n}=e.members[0];n<2||t===null||!u.has(t)?(c.push(e),t!==null&&u.add(t)):l.push(e)}return[...c,...l]}static grounds(e){if(e.length===1)return[e[0]];let t={x:e.reduce((e,t)=>e+t.x,0)/e.length,y:e.reduce((e,t)=>e+t.y,0)/e.length},n=e=>(e.x-t.x)**2+(e.y-t.y)**2;return[t,...[...e].sort((e,t)=>n(e)-n(t))]}},z=(e,t,n=0)=>e.left<t.right+n&&e.right>t.left-n&&e.top<t.bottom+n&&e.bottom>t.top-n;function Dt(e,t,n,r,i,a,o,s,c){let l=a<2?[[0,0]]:[[0,0],[0,-26],[0,26],[0,-52],[0,52],[-38,0],[38,0],[-38,-26],[38,-26],[-38,26],[38,26],[0,-78],[0,78],[-76,0],[76,0]];for(let[u,d]of l){let l=e.y+d,f=Math.min(Math.max(e.x+u-t/2,8),r-8-t),p={left:f,right:f+t,top:l-n,bottom:l};if(!(l<110||l>i-170||o.some(e=>z(p,e)))&&!(a===2&&(s.some(e=>z(p,e,4))||c&&z(p,c,5))))return p}}function Ot(e,t){let n=e.split(` · `,1)[0];return t<=1?n:n===`Dry`?t+` dry`:n+` ×`+t}function kt(e,t,n,r,i,a){return!r&&!t&&!n&&(e===i||e===a)?String(e):null}var B={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},At=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:Te(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=B.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=B.starved),this.offline||this.dry){let n=this.offline?B.offline:B.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=B.paused:t&&(e.z=B.paused):e.x=B.paused),!e.x&&this.waiting&&(e.x=B.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},V={queued:new v(`#ffc367`),building:new v(`#71f6e1`),powered:new v(`#5ed3b3`),offline:new v(`#abc5e2`),damage:new v(`#ff866a`),starved:new v(`#e3e9f1`)},jt=new v(`#fff4bf`);function Mt(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var Nt=`
  attribute vec4 foot, head;
  attribute vec3 signs;
  varying vec2 mark;
  flat varying vec3 glyphs;
  flat varying float delivered;
  void main(){
    float raised=foot.w;
    glyphs=signs;
    delivered=head.w;
    vec4 origin=viewMatrix*vec4(foot.xyz,1.);
    vec4 top=viewMatrix*vec4(head.xyz,1.);
    float viewHeight=2.*max(.01,-top.z)/projectionMatrix[1][1];
    float scale=clamp(1.23,.028*viewHeight,.065*viewHeight);
    float count=1.+step(.5,signs.y)+step(.5,signs.z);
    mark=vec2(uv.x*count,uv.y*1.37-.87);
    top.x=origin.x*top.z/min(origin.z,-.01);
    top.xy+=scale*vec2(mark.x-.5*count,mark.y+.71+.5*raised);
    gl_Position=projectionMatrix*top;
  }
`,Pt=`
  flat varying vec3 glyphs;
  flat varying float delivered;
  varying vec2 mark;
  float soft(float d,float w){return 1.-smoothstep(-w,w,d);}
  float stroke(vec2 p,vec2 a,vec2 b,float radius,float w){
    vec2 v=b-a;
    vec2 near=a+v*clamp(dot(p-a,v)/dot(v,v),0.,1.);
    return soft(length(p-near)-radius,w);
  }
  void main(){
    float glyph=mark.x<1.?glyphs.x:mark.x<2.?glyphs.y:glyphs.z;
    vec2 p=vec2(fract(mark.x)-.5, mark.y);
    float r=length(p);
    float px=clamp(fwidth(mark.x),.004,.105);
    float aa=.63*px;
    vec3 hue=glyph==${B.starved}.?vec3(.78,.84,.94):
             glyph==${B.offline}.?vec3(.38,.65,1.):
             glyph==${B.dry}.?vec3(.08,.74,.85):vec3(1.,.60,.13);
    float wide=smoothstep(.03,.085,px);
    float arc=fract(atan(p.x,p.y+.00001)/6.2831853+1.);
    float line=.031+.022*wide;
    float core=soft(abs(r-.345)-line,aa);
    float glass=soft(r-.39,aa);
    float halo=soft(abs(r-.345)-.044,.105);
    vec3 pearl=mix(hue,vec3(1.),.66);
    // Faint tapered column, brightest where it meets the projector.
    float fall=clamp((p.y+.71)/.37,0.,1.);
    float stem=soft(abs(p.x)-mix(.027,.22,fall),aa+.028)*step(p.y,-.34)*step(-.71,p.y);
    float ray=soft(abs(p.x)-.011,aa+.012)*stem;
    float seat=length((p+vec2(0.,.684))*vec2(1.,2.));
    float well=soft(seat-.054,aa+.024);
    float disk=soft(abs(seat-.155)-.019,aa+.007);
    float accent=1., icon=0.;
    if(glyph==${B.waiting}.) {
      // The unfilled arcs and three dots are still legible with motion off.
      accent=.11+.89*soft(.134-abs(fract(arc*4.+.5)-.5),aa);
      vec2 dotAt=vec2(abs(p.x)-.132,p.y);
      icon=soft(min(r,length(dotAt))-.044-.008*wide,aa);
    }else if(glyph==${B.paused}.){
      icon=stroke(vec2(abs(p.x),p.y),vec2(.079,-.102),vec2(.079,.102),.046,aa);
    }else if(glyph==${B.dry}.){
      // An empty water feed can still have power. Draw a hollow drop.
      vec2 q=p+vec2(0.,.062);
      float drop=q.y<.065?length(q)-.136:.88*abs(q.x)+.48*q.y-.137;
      icon=soft(abs(drop)-.035,aa);
    }else if(glyph==${B.offline}.){
      // Match the broken link on an isolated foundation.
      icon=max(stroke(p,vec2(-.197,-.113),vec2(-.062,.026),.043,aa),
               stroke(p,vec2(.062,-.026),vec2(.197,.113),.043,aa));
      icon=max(icon,stroke(vec2(p.x*sign(p.y),abs(p.y)),vec2(.019,.10),vec2(-.024,.197),.032,aa));
      accent=.26+.67*soft(abs(p.y)-.19,aa);
    } else {
      // D282: the bolt stays white as the debuff drains its ring.
      accent=mix(.23,1.,soft(arc-clamp(delivered,0.,1.),aa*.47));
      icon=max(stroke(p,vec2(.075,.19),vec2(-.07,.0),.043,aa),stroke(p,vec2(-.07,.0),vec2(.07,.0),.043,aa));
      icon=max(icon,stroke(p,vec2(.07,.0),vec2(-.075,-.19),.043,aa));
    }
    vec3 ink=vec3(.009,.027,.049)+hue*(.012+.048*smoothstep(-.19,.34,p.y));
    vec3 color=mix(hue,ink,glass);
    color=mix(color,hue*1.24,core*accent);
    color=mix(color,pearl*1.08,icon);
    color+=hue*(.72*disk+.68*ray)+pearl*.72*well;
    float alpha=max(glass*.97,max(halo*.26,.18*stem+.16*ray+.71*well+.69*disk));
    gl_FragColor=vec4(color,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Ft(e){return{dial:{shown:!1,signs:new b,lift:0,raised:!1,delivered:0},height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new At}}var It=Nt.replace(`attribute vec3 signs;`,`attribute vec3 signs; attribute float prominence; flat varying float clarityProminence;`).replace(`glyphs=signs;`,`glyphs=signs; clarityProminence=prominence;`).replace(`top.xy+=scale*vec2(mark.x-.5*count,mark.y+.71+.5*raised);`,`top.xy+=scale*vec2(prominence*(mark.x-.5*count),prominence*(mark.y+.71)+.5*raised);`),Lt=Pt.replace(`varying vec2 mark;`,`varying vec2 mark; flat varying float clarityProminence;`).replace(`gl_FragColor=vec4(color,alpha);`,`gl_FragColor=vec4(color,alpha*clarityProminence);`),H=new b,U=new b;function Rt(e,t,n,r){let{lift:i,raised:a}=e.site.dial;H.setFromMatrixPosition(e.root.matrixWorld),U.copy(H).addScaledVector(Bt.setFromMatrixColumn(e.root.matrixWorld,1).normalize(),i),H.applyMatrix4(t.matrixWorldInverse),U.applyMatrix4(t.matrixWorldInverse);let o=H.z<-.01&&U.z<-.01,s=2*Math.max(.01,-U.z)/t.projectionMatrix.elements[5],c=fe.clamp(1.23,.028*s,.065*s);return U.x=H.x*U.z/Math.min(H.z,-.01),U.y+=c*(.71+.5*Number(a)),U.applyMatrix4(t.projectionMatrix),{x:(U.x+1)*n/2,y:(1-U.y)*r/2,inside:o&&Math.abs(U.x)<.98&&Math.abs(U.y)<.98&&U.z>=-1&&U.z<=1}}var zt=64,Bt=new b,W=new b,Vt=class extends y{on=[];clarity;constructor(e=Fe(`hud`)){let n=new se(1,1),r=new te;r.setIndex(n.index);for(let e of[`position`,`uv`])r.setAttribute(e,n.attributes[e]);for(let[e,t]of[[`foot`,4],[`head`,4],[`signs`,3]])r.setAttribute(e,new re(new Float32Array(t*zt),t).setUsage(g));e&&r.setAttribute(`prominence`,new re(new Float32Array(zt),1).setUsage(g)),r.instanceCount=0,super(r,new S({transparent:!0,depthWrite:!1,vertexShader:e?It:Nt,fragmentShader:e?Lt:Pt})),this.clarity=e,t.reserve?.(this.material),this.name=`Dials over machines`,this.frustumCulled=!1,this.renderOrder=3}raycast(){}sync(e,t,n){let{on:r,geometry:i}=this,a=t.matrixWorldInverse.elements,o=0;for(let t of e)if(t.site?.dial.shown&&t.root.visible){let e=t.root.matrixWorld.elements,n=r[o++]??={m:t,away:0};n.m=t,n.away=-(a[2]*e[12]+a[6]*e[13]+a[10]*e[14])}r.length=o,r.sort((e,t)=>t.away-e.away);let s=this.clarity&&n&&o>1?new Set:void 0;if(s&&n){let e=[];for(let i=o-1;i>=0;i--){let a=r[i].m,{signs:o,raised:s}=a.site.dial,c=a===n.selected||a===n.hovered||!!a.danger||(a.damageHit??0)>.05||s||!!a.site?.state?.critical,l=kt(o.x,o.y,o.z,c,B.offline,B.dry);if(l===null)continue;let u=Rt(a,t,n.width,n.height);u.inside&&e.push({...u,i,key:l})}for(let t of _t(e,52,40))for(let e of t.members.slice(1))s.add(e.i)}for(let e=0;e<o;e++){Ie(i,`signs`,e);let{root:t,site:n}=r[e].m,{signs:a,lift:o,raised:c,delivered:l}=n.dial;W.setFromMatrixPosition(t.matrixWorld),Bt.setFromMatrixColumn(t.matrixWorld,1).normalize(),G(i.attributes.foot,e,W.x,W.y,W.z,Number(c)),W.addScaledVector(Bt,o),G(i.attributes.head,e,W.x,W.y,W.z,l),G(i.attributes.signs,e,a.x,a.y,a.z),this.clarity&&G(i.attributes.prominence,e,s?.has(e)?vt:1)}i.instanceCount=o}dispose(){this.geometry.dispose(),this.material.dispose()}};function G(e,t,...n){let{array:r,itemSize:i}=e;for(let a=0;a<i;a++){let o=Math.fround(n[a]);r[t*i+a]!==o&&(r[t*i+a]=o,e.needsUpdate=!0)}}var Ht={place:V.queued,ready:V.building,damage:V.damage,offline:V.offline,loss:V.damage},Ut=new le(.68,1.14,40);function Wt(e){let t=new S({uniforms:{tint:{value:Ht[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 pos;
      void main(){pos=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      uniform vec3 tint; uniform float fade;
      varying vec2 pos;
      void main(){
        float d=abs(length(pos)-.93);
        float px=clamp(fwidth(d),.012,.11);
        float edge=1.-smoothstep(.032-px,.058+px,d);
        float glow=1.-smoothstep(.016,.195,d);
        gl_FragColor=vec4(tint*(1.+.22*edge),fade*(.74*edge+.24*glow));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),n=new y(Ut,t);return n.rotation.x=-Math.PI*.5,n}var Gt={MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshBasicMaterial:`basic`,MeshToonMaterial:`toon`,MeshMatcapMaterial:`matcap`},Kt=4,K=16,q={float:1,vec2:2,vec3:3,vec4:4},qt=[{name:`diffuse`,type:`vec3`,at:0,props:[`color`]},{name:`opacity`,type:`float`,at:3,props:[`opacity`]},{name:`emissive`,type:`vec3`,at:4,props:[`emissive`,`emissiveIntensity`]},{name:`roughness`,type:`float`,at:7,props:[`roughness`]},{name:`metalness`,type:`float`,at:8,props:[`metalness`]}],Jt=e=>`roughness`in e||`metalness`in e?9:7,Yt=/\b(?:modelMatrix|modelViewMatrix|normalMatrix)\b|gl_Position/g,Xt=/\bnormalMatrix\s*\*\s*position\b/g,Zt=`normalMatrix * ( rigShear ? transpose( inverse( bm ) ) * position : bm * ( position / vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) ) ) )`,Qt=Re(`uFoot`),$t=`
        vec3 turned = normal;
        #ifdef USE_INSTANCING
          turned = mat3(instanceMatrix) * turned;
        #endif
        #ifdef USE_BATCHING
          turned = transpose(inverse(mat3(batchingMatrix))) * turned;
        #endif
        turned = normalize(normalMatrix * turned);`,en=new WeakSet,tn=e=>(en.add(e),e),J=e=>e.replace(Qt,``).replace(`
        vec3 turned = normal;
        #ifdef USE_INSTANCING
          turned = mat3(instanceMatrix) * turned;
        #endif
        #ifdef USE_BATCHING
          turned = transpose(inverse(mat3(batchingMatrix))) * turned;
        #endif
        turned = normalize(normalMatrix * turned);`,``).match(Yt)?.length??0,nn=`#include <defaultnormal_vertex>`,rn=`#include <lights_pars_begin>`,an=`uniform bool receiveShadow;`,Y=/void\s+main\s*\(\s*(?:void)?\s*\)\s*\{/,on=/transformedNormal \/= vec3\([^;]*\);\s*transformedNormal = bm \* transformedNormal;/,sn=()=>j.defaultnormal_vertex.replace(on,e=>`if ( rigShear ) transformedNormal = transpose( inverse( bm ) ) * transformedNormal;\n\telse { ${e} }`),cn=new Map;function X(e,t=`uniform`){let n=new Map;for(let[,r,i]of e.matchAll(RegExp(`\\b${t}\\s+(?:(?:lowp|mediump|highp)\\s+)?(\\w+)\\s+([^;]+);`,`g`)))for(let e of i.split(`,`))n.set(e.trim(),r);return n}function ln(e,t,n){let r=`${e}\n${t}\n${n}`,i=cn.get(r);if(!i){let a=Le[e],o=[...X(t,`attribute`)].map(([e,t])=>({name:e,size:q[t]})),s=t.includes(nn)&&on.test(j.defaultnormal_vertex),c=s&&e!==`basic`?t.replace(Xt,(e,n)=>n>t.indexOf(nn)?``:e):t;for(let e of[`uv`,`uv1`,`uv2`,`uv3`])RegExp(`\\b${e}\\b`).test(t)&&o.push({name:e,size:2});cn.set(r,i={vertex:X(t),fragment:X(n),attributes:o,fits:J(c)===J(a.vertexShader)&&J(n)===J(a.fragmentShader)&&Y.test(t)&&Y.test(n)&&o.every(e=>e.size>0)&&!/\[/.test(o.map(e=>e.name).join())&&(!n.includes(rn)||j.lights_pars_begin.includes(an)),shears:s})}return i}function un(e,t){return e.replace(/\buniform\s+((?:(?:lowp|mediump|highp)\s+)?\w+)\s+([^;]+);/g,(e,n,r)=>{let i=r.split(`,`).map(e=>e.trim()),a=i.filter(e=>t.has(e)),o=i.filter(e=>!t.has(e));return a.length?`${n} ${a.join(`, `)};${o.length?` uniform ${n} ${o.join(`, `)};`:``}`:e})}var dn=new WeakMap,fn=1;function pn(e){let t=dn.get(e);return t||dn.set(e,t=fn++),t}function Z(e){if(e==null)return``;if(typeof e!=`object`&&typeof e!=`function`)return String(e);let t=e;return t.isColor?`${t.r},${t.g},${t.b}`:t.isVector2?`${t.x},${t.y}`:t.isEuler?`${t.x},${t.y},${t.z}`:Array.isArray(e)?`[${e.map(Z).join(`;`)}]`:`${pn(e)}`}var mn=new Set([`uuid`,`name`,`version`,`userData`,`_listeners`,`onBeforeCompile`,`customProgramCacheKey`,`defines`,`visible`,`transparent`]),hn=new Set([`uniforms`,`onBeforeRender`,...qt.flatMap(e=>e.props)]);function gn(e){let t=e=>e?.constructor===Object?JSON.stringify(e):Z(e),n=[e.type,e.customProgramCacheKey(),JSON.stringify(e.defines??null),String(e.transparent)];for(let r of Object.keys(e))!mn.has(r)&&!hn.has(r)&&n.push(`${r}=${t(e[r])}`);return n.join(`|`)}function _n(e,t){if(e===`float`)return typeof t==`number`;let n=t;return e in q&&typeof n==`object`&&!!n&&(typeof n.x==`number`||e===`vec3`&&typeof n.r==`number`)}function vn(e,t){let{vertexShader:n,fragmentShader:r}=Le[t],i={vertexShader:n,fragmentShader:r,uniforms:{},defines:{}};return e.onBeforeCompile(i,void 0),i}function yn(e){let t=Gt[e.type],n=e;if(!t||!e.visible||e.transparent&&e.side===2&&!e.forceSinglePass||e.transmission>0||e.alphaTest>0||e.alphaToCoverage||n.alphaMap||n.displacementMap||e.clippingPlanes?.length||n.wireframe||e.onBeforeRender!==m.prototype.onBeforeRender)return null;let r=e.onBeforeCompile!==m.prototype.onBeforeCompile,i,a;try{i=vn(e,t),a=r?vn(e,t):i}catch{return null}let{vertex:o,fragment:s,attributes:c,fits:l,shears:u}=ln(t,i.vertexShader,i.fragmentShader);if(!l)return null;let d=qt.filter(t=>s.get(t.name)===t.type&&t.props.every(t=>t in e)),f=new Set(d.flatMap(e=>e.props)),p=[],h=[],g=Jt(e);for(let e of Object.keys(i.uniforms).sort()){let t=i.uniforms[e],n=s.get(e)??o.get(e)??``;en.has(t)?h.push(`${e}=common ${pn(t)}`):_n(n,t.value)&&g+q[n]<=K?(p.push({name:e,type:n,at:g,holder:t}),g+=q[n]):h.push(`${e}=${a.uniforms[e]===t?`${pn(t)}`:Z(t.value)}`)}let _=[],ee=!1;for(let t of Object.keys(e).sort())n[t]?.isTexture&&(ee=!0),!mn.has(t)&&!f.has(t)&&_.push(`${t}=${Z(n[t])}`);return{key:[e.type,...e.transparent?[`through`]:[],e.customProgramCacheKey(),JSON.stringify(e.defines??{}),p.map(e=>`${e.name}:${e.type}`).join(),d.map(e=>e.name).join(),...h,..._].join(`|`),extras:p,own:d.map(e=>e.name),shears:u,rare:i.vertexShader.includes($t),through:e.transparent,attributes:ee?[...new Map([...[`uv`,`uv1`,`uv2`,`uv3`].map(e=>({name:e,size:2})),...c].map(e=>[e.name,e])).values()]:c}}function bn({type:e,at:t}){let n=Array.from({length:q[e]},(e,n)=>`rig${t+n>>2}.${`xyzw`[t+n&3]}`);return e===`float`?n[0]:`${e}( ${n.join(`, `)} )`}function xn(e,t){return[...new Set(e.flatMap(e=>Array.from({length:q[e.type]},(t,n)=>e.at+n>>2)))].sort().map(e=>`\n\tvec4 rig${e} = texelFetch( rigRows, ivec2( ${e}, ${t} ), 0 );`).join(``)+e.map(e=>`\n\t${e.name} = ${bn(e)};`).join(``)}function Sn(e,t){let n=X(e.vertexShader),r=X(e.fragmentShader),i=t.extras.filter(e=>n.has(e.name)),a=[...qt.filter(e=>t.own.includes(e.name)),...t.extras.filter(e=>r.has(e.name))],o=e.fragmentShader.includes(rn);e.vertexShader=`uniform highp sampler2D rigParts;\n${i.length?`uniform highp sampler2D rigRows;
`:``}varying float vRigPart;\nbool rigShear;\n`+un(e.vertexShader,new Set(i.map(e=>e.name))).replace(nn,sn).replace(Xt,Zt).replace(Y,e=>`${e}
	int rigId = int( getIndirectIndex( gl_DrawID ) ), rigSize = textureSize( rigParts, 0 ).x;
	vec2 rigPart = texelFetch( rigParts, ivec2( rigId % rigSize, rigId / rigSize ), 0 ).xy;
	vRigPart = rigPart.x;
	rigShear = rigPart.y > .5;${xn(i,`int( rigPart.x ) >> 1`)}
`),e.fragmentShader=`uniform highp sampler2D rigRows;
varying float vRigPart;
`+un(e.fragmentShader,new Set(a.map(e=>e.name))).replace(rn,()=>j.lights_pars_begin.replace(an,`bool receiveShadow;`)).replace(Y,e=>`${e}
	int rigPart = int( vRigPart + .5 );${o?`
	receiveShadow = ( rigPart & 1 ) == 1;`:``}${xn(a,`rigPart >> 1`)}
`)}var Cn=0;function wn(e,t,n,r){let i=Object.assign(Object.create(e),e,{_listeners:void 0,uuid:fe.generateUUID(),userData:{},version:0});return Object.defineProperty(i,"id",{value:1-1/(2+Cn++)}),i.onBeforeCompile=(i,a)=>{e.onBeforeCompile(i,a),i.uniforms.rigRows=n,i.uniforms.rigParts=r,Sn(i,t)},i.customProgramCacheKey=()=>`${e.customProgramCacheKey()}|rig-rows|${t.own.join()}|${t.extras.map(e=>e.name).join()}`,i}var Tn=(e,t)=>2*e+ +!!t,En=60,Dn=3,On=e=>e.visible?e.transparent?2:1:0,kn=class{holder;uses=new Map;free=[];rows=0;data;dirty=!1;frame=0;constructor(){this.holder={value:An(128)},this.data=this.holder.value.image.data}take(e){let t=this.uses.get(e);if(!t){if(this.uses.set(e,t={material:e,plan:yn(e),row:this.free.pop()??this.rows++,users:0,version:e.version,side:e.side,seen:On(e),calm:0}),this.rows*K>this.data.length){let e=this.holder.value;this.holder.value=An(2*e.image.height),this.data=this.holder.value.image.data,this.data.set(e.image.data),e.dispose()}this.write(t),this.flush()}return t.users++,t}drop(e){--e.users||(this.free.push(e.row),this.uses.delete(e.material))}refresh(e,t=!1){this.frame++;for(let n of this.uses.values()){if(t&&n.calm>=En&&(this.frame+n.row)%Dn)continue;let r=n.material;if(n.calm++,r.version!==n.version||r.side!==n.side||On(r)!==n.seen){n.version=r.version,n.side=r.side,n.seen=On(r),n.calm=0;let t=n.plan?.key;n.plan=yn(r),n.plan?.key!==t&&e(n)}n.plan&&this.write(n)}this.flush()}write(e){let t=e.material,n=e.row*K,r=this.data,{color:i,emissive:a}=t,{fround:o}=Math,s=!0;if(i){let e=o(i.r),t=o(i.g),a=o(i.b);(r[n]!==e||r[n+1]!==t||r[n+2]!==a)&&(r[n]=e,r[n+1]=t,r[n+2]=a,s=!1)}let c=o(t.opacity);if(r[n+3]!==c&&(r[n+3]=c,s=!1),a){let e=t.emissiveIntensity,i=o(a.r*e),c=o(a.g*e),l=o(a.b*e);(r[n+4]!==i||r[n+5]!==c||r[n+6]!==l)&&(r[n+4]=i,r[n+5]=c,r[n+6]=l,s=!1)}if(t.roughness!==void 0){let e=o(t.roughness);r[n+7]!==e&&(r[n+7]=e,s=!1)}if(t.metalness!==void 0){let e=o(t.metalness);r[n+8]!==e&&(r[n+8]=e,s=!1)}let l=e.plan?.extras;if(l)for(let e=0;e<l.length;e++){let{type:t,at:i,holder:a}=l[e],c=n+i;if(t===`float`){let e=o(a.value);r[c]!==e&&(r[c]=e,s=!1);continue}let u=a.value,d=o(u.isColor?u.r:u.x),f=o(u.isColor?u.g:u.y);if((r[c]!==d||r[c+1]!==f)&&(r[c]=d,r[c+1]=f,s=!1),t===`vec2`)continue;let p=o(u.isColor?u.b:u.z);if(r[c+2]!==p&&(r[c+2]=p,s=!1),t!==`vec4`||u.isColor)continue;let m=o(u.w);r[c+3]!==m&&(r[c+3]=m,s=!1)}s||(this.dirty=!0,e.calm=0)}flush(){this.dirty&&(this.holder.value.needsUpdate=!0),this.dirty=!1}get size(){return this.uses.size}};function An(e){let t=new ne(new Float32Array(K*e),Kt,e,h,ee);return t.name=`Rig paints`,t.needsUpdate=!0,t}var jn={value:1},Mn={value:0},Nn=e=>{jn.value=+e},Q=A.cols+1,$=A.rows+1;function Pn(e){let t=e?.pixels??new Uint8Array(Q*$*4),n=new Uint8Array(t.length),r=e?.texture??new ne(t,Q,$);r.generateMipmaps=!1,r.needsUpdate=!0;let i={value:0},a=!1;function o({x:e,y:t,z:r},i){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=A.cols||s<0||s>=A.rows||t<0)return;let c=4*(s*Q+o),l=i===`damage`?64:i===`offline`?32:i===`building`?128:0,u=1+Math.round(t/(2*Pe))+l;n[c]=n[c+4+1]=n[c+Q*4+2]=n[c+(Q+1)*4+3]=u,a=!0}function s(){if(a||i.value){i.value=Number(a);for(let e=0;e<t.length;e++)if(t[e]!==n[e]){t.set(n),r.needsUpdate=!0;break}n.fill(0),a=!1}}return{texture:r,visible:i,stamp:o,finish:s}}var Fn=Pn(c),In=tn({value:0}),Ln={value:1},Rn={value:new ie(0,0,0,0)};function zn(e,t=[]){let n=0,r=Ln.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3||r===6){let t=r/3*2,a=Math.floor((i.x-e.x)/t)+3,o=Math.floor((i.z-e.z)/t)+3,s=o===-1?a:o===6?6+a:a===-1?12+o:18+o;n|=1<<s;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?Rn.value.set(e.x/2,e.y/2,e.z/2,n):Rn.value.w=0,n}var Bn={value:new ie},Vn={value:new b(.5,.5,.42)},Hn={value:new b},Un={value:new b};function Wn(e,t,n,r=!1){if(!e||!t){Bn.value.w=0;return}let{hue:i,edge:a}=Ge[Ke(t)],o=n?n.x/2:.5,s=n?n.z/2:.5;Bn.value.set(e.x/2,e.y/2,e.z/2,r?.6:1),Vn.value.set(o,s,Math.min(.42,.6*Math.min(o,s)+.12)),Hn.value.fromArray(i),Un.value.fromArray(a)}var Gn=e=>`
${p}
${n}
uniform float grid, lensFloorGrid;
${f}
${c?``:`uniform sampler2D siteCorners;
`}uniform float siteVisible, siteClock;
uniform vec4 cursorPad, shore;
uniform float shoreSize;
uniform vec3 cursorHalf, cursorHue, cursorEdge, siteMint, siteAmber, siteLost, siteDamage;

// Soft brackets on the pads round a spring.
void lightPads(inout vec3 lit, vec2 p, float shelf, float aa){
  vec2 v=p-shore.xz, a=abs(v), side=step(vec2(shoreSize),a), cell=floor(v/max(1.,shoreSize/3.))+min(shoreSize,3.);
  // The pad's place in the mask: a row of four, or six along each side.
  float along=18.+cell.y-6.*step(cell.x,-1.);
  along=mix(mix(along,6.+cell.x,step(6.,cell.y)),cell.x,step(cell.y,-1.));
  float index=mix(cell.x+1.+4.*(cell.y+1.),along,step(1.001,shoreSize));
  float on=mod(floor(shore.w/exp2(clamp(index,0.,23.))),2.)*abs(side.x-side.y)*(1.-step(.03,abs(shelf-shore.y)));
  if(on>.5 && max(a.x,a.y)<shoreSize+1.){
    // Four soft brackets, not a second selection ring. The hover
    // cursor takes over as soon as the player picks a pad.
    vec2 b=abs(fract(v)-.5);
    float edge=max(b.x,b.y);
    vec3 soft=smoothstep(vec3(.15-aa,.013-aa,.28),vec3(.24+aa,.033+aa,.44),vec3(min(b.x,b.y),abs(edge-.36),edge));
    float idle=1.-step(.5,cursorPad.w)*(1.-step(.71,length(p-cursorPad.xz))), corner=idle*soft.x*(1.-soft.y);
    GUIDE_STROKE(corner);
    lit=mix(lit,vec3(.245,1.19,1.24),.056*idle*(1.-soft.z)+.69*corner);
  }
}
// The building sites.
void lightSites(inout vec3 lit, vec2 p, float shelf, float aa){
  vec2 k=floor(p+.5), q=p-k;
  ${c?`// They lie under the plan's tiles (range-ink.ts).
  ivec2 at=clamp(ivec2(k),ivec2(0),ivec2(${Q-1},${$-1}));
  int nth=at.y*${Q}+at.x;
  vec4 codes=floor(texelFetch(planField,ivec2(nth%${O},${E}+nth/${O}),0)*255.+.5);`:`vec4 codes=floor(textureLod(siteCorners,(k+.5)/vec2(${Q}.,${$}.),0.)*255.+.5);`}
  ${e?``:`// Reject a different shelf, even a blade overlapping a lower ledge.
  codes*=step(abs((mod(codes,16.)-1.)*${Pe}-shelf),vec4(.03));`}
  if(dot(codes,vec4(1.))>0.){
    vec2 side=step(vec2(0.),q);
    codes=mix(codes.yxwz,codes,side.x);
    codes=mix(codes.zwxy,codes,side.y);
    // Our cell first, then the closer of the two edge neighbours,
    // then the diagonally opposite one.
    vec4 used=step(vec4(.5),codes);
    float beside=used.g*max(1.-used.b,1.-step(abs(q.y),abs(q.x))), behind=(1.-beside)*used.b;
    vec4 its=mix(vec4(0.,beside,behind,1.-beside-behind),vec4(1.,0.,0.,0.),used.r);
    float code=dot(codes,its);
    vec2 v=q-(side-.5)*(1.-2.*(its.gb+its.a)), a=abs(v);
    // A softly focused reticle projected through the pile, with no solid
    // backing. Broaden the strokes at strategy distance instead of letting
    // the dots beat against pixel centres when the camera moves.
    float edge=abs(length(max(a-.387,vec2(0.)))-.124), tick=abs(fract(mix(v.y,v.x,step(a.x,a.y))*5.+.5)-.5);
    // Corners, dots, line, bloom.
    vec4 soft=smoothstep(vec4(.285,.115-aa*2.,.018-aa*.5,.018),vec4(.39,.18+aa*2.,.030+aa,.119+aa),vec4(min(a.x,a.y),tick,edge,edge));
    vec2 view=smoothstep(vec2(.015,.27),vec2(.039,.65),vec2(aa,dot(lit,vec3(.33,.56,.11))));
    vec3 is=step(vec3(32.,64.,128.),vec3(code)), hue=mix(mix(mix(siteAmber,siteLost,is.x),siteDamage,is.y),siteMint,is.z);
    float corner=soft.x, line=1.-soft.z, bloom=1.-soft.w;
    float pulse=is.z*(.5+.5*cos((v.x+v.y)*7.-siteClock*3.1));
    float weight=mix(mix(.19+.76*mix(1.-soft.y,.52,view.x),.71+.20*pulse,is.z),1.,corner);
    // Retain some luminance contrast where amber lands on sunlit grass.
    float nap=.84+.24*view.y;
    GUIDE_STROKE(line);
    lit*=1.-bloom*.24;
    lit+=hue*bloom*(.08+.21*weight);
    lit=mix(lit,nap*mix(hue,vec3(1.),.14*corner+.12*pulse)*1.48,line*weight*.89);
  }
}
// Under a building in hand: one fine bright edge round its foot and a soft fill that gathers toward it, as in the ranges.
void lightPointer(inout vec3 lit, vec2 p, float shelf, float aa){
  vec2 q=abs(p-cursorPad.xz)-cursorHalf.xy+cursorHalf.z;
  float dist=cursorHalf.z-length(max(q,0.))-min(max(q.x,q.y),0.);
  // Off the line, inside, the light round it and the light in from it.
  vec4 soft=smoothstep(vec4(.022-aa*.4,-aa,-.42,0.),vec4(.042+aa*1.4,aa,0.,.7),vec4(abs(dist),dist,dist,dist));
  float on=1.-step(${e?`.28`:`.04`},abs(shelf-cursorPad.y));
  float line=on*(1.-soft.x)*cursorPad.w, halo=on*soft.z*soft.z*(1.-soft.y)*cursorPad.w, fill=on*soft.y*(.10+.34*(1.-soft.w)*(1.-soft.w));
  GUIDE_STROKE(line);
  lit=mix(lit,cursorHue,fill);
  lit+=cursorHue*halo*.24;
  lit=mix(lit,mix(cursorHue,cursorEdge,.55),.9*line);
}
void castFloorLight(inout vec3 lit, vec2 p, float shelf, vec2 wide){
  float aa=clamp(max(wide.x,wide.y)*.58,.005,.044);
  if(shore.w>.5)lightPads(lit,p,shelf,aa);
  if(siteVisible>.5)lightSites(lit,p,shelf,aa);
  if(cursorPad.w>.5)lightPointer(lit,p,shelf,aa);
}
// The network's grid lives on receivers, not an X-ray plane. Paint after lighting,
// as range ink does, so the top of the grass reads as clearly as soil. up: how flat the ground lies.
void paintLensGrid(inout vec3 lit, vec2 p, vec2 wide, float up){
  vec2 size=max(wide,vec2(.0001)), f=fract(p), ink=min(f,1.-f)/size;
  vec3 soft=smoothstep(vec3(.20,.075,.25),vec3(1.15,.21,.68),vec3(min(ink.x,ink.y),max(size.x,size.y),up));
  lit=mix(lit,lit*.63+vec3(.11,.18,.24),(1.-soft.x)*(1.-soft.y)*soft.z*lensFloorGrid*.60);
}
`;function Kn(e,n=!1,s=!1){Object.assign(e.uniforms,{grid:jn,lensFloorGrid:Mn,harvestField:u,harvestStyle:a,harvestClock:r,harvestVisible:l,claimLook:d,claimShine:o,...i,...c?{}:{siteCorners:{value:Fn.texture}},siteVisible:Fn.visible,siteClock:In,siteMint:{value:V.building},siteAmber:{value:V.queued},cursorPad:Bn,cursorHalf:Vn,cursorHue:Hn,cursorEdge:Un,shore:Rn,shoreSize:Ln,siteLost:{value:V.offline},siteDamage:{value:V.damage}}),s&&Object.assign(e.uniforms,{surveyShape:L,surveySeam:dt});let f=s&&!n?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=Gn(s)+(s?pt:``)+e.fragmentShader.replace(f,`
      ${f}
      float shelf=${n?`rootY`:`here.y`};
      vec2 receiver=here.xz;
      ${n?`
        if(lensFloorGrid>.001 || deploymentRing.w>0. || grid+harvestVisible+planVisible+siteVisible+cursorPad.w+shore.w+gateLink.z>.5) {
          vec3 ray=vViewPosition*mat3(viewMatrix);
          receiver-=ray.xz*(max(0.,here.y-shelf)/max(ray.y,.30*length(ray)));
        }
      `:``}
      // Asked for here, once for all marks: see harvestGLSL.
      vec2 receiverX=dFdx(receiver), receiverY=dFdy(receiver);
      if(grid+harvestVisible+planVisible>.5)paintTurf(diffuseColor.rgb, receiver, receiverX, receiverY, shelf);
    `).replace(`#include <opaque_fragment>`,`
      {
        vec2 wide=abs(receiverX)+abs(receiverY);
        if(lensFloorGrid>.001 && shelf>=-.01)paintLensGrid(outgoingLight, receiver, wide, ${n?`1.`:`abs(dot(normal,vec3(viewMatrix[1])))`});
        ${s?`if(surveyShape>.5)paintBuildSurvey(outgoingLight, here, fwidth(here.xz)); if(shelf>=.04)`:``}castFloorLight(outgoingLight, receiver, shelf, wide);
        if(claimLook.x>0.)paintClaim(outgoingLight, receiver, clamp(max(length(receiverX),length(receiverY))*.55,.009,.095), step(-.01,shelf));
        paintRange(outgoingLight, receiver, receiverX, receiverY, step(-.01,shelf));
      }
      #include <opaque_fragment>
    `),t.project?.(e)}export{Je as A,yt as C,ut as D,lt as E,Ke as F,Ye as I,Ue as L,M,Ge as N,ft as O,Qe as P,He as R,Ot as S,gt as T,V as _,Kn as a,Et as b,Fn as c,wn as d,Tn as f,jt as g,Mt as h,zn as i,Ze as j,ct as k,kn as l,Vt as m,Mn as n,Nn as o,gn as p,Wn as r,In as s,jn as t,$t as u,Wt as v,Dt as w,bt as x,Ft as y,Ve as z};