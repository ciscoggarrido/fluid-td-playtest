//# allFunctionsCalledOnLoad
import{A as e,M as t,_ as n,a as r,b as i,c as a,i as o,j as s,k as c,l,o as u,r as d,s as f,v as p}from"./coverage-view-DWs4QNxl.js";import{Dt as ee,Lt as te,U as m,an as ne,ar as h,ft as re,in as ie,io as ae,ir as oe,j as se,jr as ce,no as le,qi as ue,ro as g,rr as de,sn as _,ta as v,tr as fe}from"./three.core-DYovrwfO.js";import{O as pe,_ as me,c as he,j as ge,m as _e}from"./camps-DqKLEQB5.js";import{d as ve,n as ye}from"./vents-Cdx0UKdM.js";import{H as be,N as xe,V as Se,_ as y,a as Ce,c as b,h as x,l as S,m as C,u as w,x as we}from"./starvation-CQG6eMD6.js";import{n as Te,r as Ee}from"./rect-pads-hD24m-wc.js";import{o as T,t as E}from"./mortar-footprint-DtOg8sjs.js";import{c as D}from"./island-contact-DyCwrKaQ.js";import{L as O,R as k,g as De,t as A}from"./world-CzyW9gAy.js";import{f as Oe}from"./surface-DyXZc0-4.js";import{t as ke}from"./art-pass-BnT88r0_.js";import{t as Ae}from"./room-CmCkUEw_.js";var je=1.7,Me=(e=je)=>`{vec4 near=projectionMatrix*vec4(mvPosition.xyz*(1.-${e.toFixed(2)}/length(mvPosition.xyz)),1.);gl_Position.z=near.z/near.w*gl_Position.w;}`,Ne=Me(),Pe=new ce(1,1).rotateX(-Math.PI/2);function Fe(){return new v({transparent:!0,depthWrite:!1,vertexShader:`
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
        ${Ne}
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
    `})}var Ie={good:`#a1ffe7`,warn:`#ffc669`,bad:`#ff806f`,water:`#5fe0ff`,holo:`#a98bff`},j={good:{hue:s.reach,edge:[.62,1.66,1.16]},warn:{hue:[1.5,.8,.16],edge:[1.72,1.3,.62]},bad:{hue:s.coral,edge:[1.7,.62,.48]},water:{hue:[.12,.92,1.42],edge:[.62,1.42,1.7]},holo:{hue:[.52,.34,1.36],edge:[1.1,.86,1.86]}},Le=e=>Object.keys(Ie).find(t=>Ie[t]===e)??`good`,Re=`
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
    ${Me(1)}
  }
`,ze=class extends v{constructor(e=`good`){super({uniforms:{hue:{value:new g},edge:{value:new g}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:Re,fragmentShader:`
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
      `}),this.name=`Placement ghost`,this.tone=e}set tone(e){let{hue:t,edge:n}=j[e];this.uniforms.hue.value.fromArray(t),this.uniforms.edge.value.fromArray(n)}},M=new v({name:`Placement ghost, depth`,colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:Re,fragmentShader:`void main(){gl_FragColor=vec4(0.);}`});function Be(e,t){let n=[];e.traverse(e=>{e instanceof h&&n.push(e)});for(let e of n){e.material=t,e.castShadow=e.receiveShadow=!1,e.renderOrder=2;let n;if(e instanceof _){let t=n=new _(e.geometry,M,0);t.instanceMatrix=e.instanceMatrix,t.count=e.count,t.frustumCulled=e.frustumCulled}else n=new h(e.geometry,M);Object.defineProperty(n,"geometry",{get:()=>e.geometry}),n.renderOrder=1,n.raycast=()=>{},e.add(n)}}function Ve(e){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new oe,r=new oe,i=new de,a=new g,o=[],s=[],c=[],l=(e,t)=>{let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),l=o.length/3;if(!n||!r)return;i.getNormalMatrix(t);for(let e=0;e<n.count;e++)o.push(...a.fromBufferAttribute(n,e).applyMatrix4(t).toArray()),s.push(...a.fromBufferAttribute(r,e).applyMatrix3(i).normalize().toArray());let u=e.index?.count??n.count,d=e.drawRange.start,f=Math.min(u,d+e.drawRange.count),p=t.determinant()<0;for(let t=d;t+2<f;t+=3)for(let n of p?[0,2,1]:[0,1,2])c.push(l+(e.index?e.index.getX(t+n):t+n))},u=i=>{if(!(i!==e&&!i.visible||i instanceof h&&i.material===M)){if(i instanceof h){if(n.multiplyMatrices(t,i.matrixWorld),i instanceof _)for(let e=0;e<i.count;e++)i.getMatrixAt(e,r),l(i.geometry,r.premultiply(n));else l(i.geometry,n)}i.children.forEach(u)}};u(e);let d=new se;return d.setAttribute(`position`,new te(o,3)),d.setAttribute(`normal`,new te(s,3)),d.setIndex(c),d}var He=!!De.sculpt?.voxels,N=new Float64Array(b).fill(1/0),Ue=new Uint8Array(b);function We(e){if(N[e]===1/0){let t=x(e),n=y(e);N[e]=we(`turret`,t,n)?.base??NaN,Ue[e]=D(t,n)===void 0?0:1}return N[e]}var Ge=1,Ke=2,P=3,qe=class{tiles;known=new Uint8Array(b);all;kind;rotation;offX;offZ;cols;rows;constructor(e,t){this.kind=e,this.rotation=t;let n=T(e),r=Te(e,t),i=E(e);this.offX=i||n&&t%2==1||r&&r.w%2==0?1:0,this.offZ=i||n&&t%2==0||r&&r.d%2==0?1:0;let a=Math.floor(S/2)*w+Math.floor(w/2),o=x(a),s=y(a),c=Se(e,o-this.offX,s-this.offZ,t),l=c.map(e=>Math.round((e.x-o)/2)),u=c.map(e=>Math.round((e.z-s)/2));this.tiles=c.map((e,t)=>u[t]*w+l[t]),this.cols=[Math.min(...l),Math.max(...l)],this.rows=[Math.min(...u),Math.max(...u)],this.raised()}at(e){return this.known[e]||(this.known[e]=this.look(e))}everywhere(){if(!this.all){let e=[];for(let t=0;t<b;t++)this.at(t)!==P&&e.push(t);this.all=Int32Array.from(e)}return this.all}inside(e){let{x:t,z:n}=e,r=e.radius*2,i=[],a=Math.max(0,Math.floor((t-r)/2)),o=Math.min(w-1,Math.floor((t+r)/2)),s=Math.max(0,Math.floor((n-r)/2)),c=Math.min(S-1,Math.floor((n+r)/2));for(let t=s;t<=c;t++)e:for(let n=t*w+a;n<=t*w+o;n++)if(this.known[n]!==P){for(let t of this.tiles)if(!be(e,x(n+t),y(n+t)))continue e;this.at(n)!==P&&i.push(n)}return i}forget(e){this.all=void 0;for(let{col:t,row:n}of e)for(let e of this.tiles)for(let r=n-1;r<=n+1;r++)for(let n=t-1;n<=t+1;n++)this.known[r*w+n-e]=0;this.raised()}raised(){for(let{col:e,row:t}of O())for(let n of this.tiles){let r=t*w+e-n;r>=0&&r<b&&(this.known[r]=this.ask(r))}}look(e){let t=e%w,n=Math.floor(e/w),{tiles:r,cols:i,rows:a,kind:o,rotation:s}=this;if(t+i[0]<0||t+i[1]>=w||n+a[0]<0||n+a[1]>=S)return P;if(!He)return this.ask(e);let c=x(e)-this.offX,l=y(e)-this.offZ,u=r.length===1,d=NaN,f=!1;for(let t of r){let n=We(e+t);if(Ue[e+t]&&!u)f=!0;else if(n!==n||d===d&&n!==d)return P;else d=n}return f||!u&&D(c,l)!==void 0?this.ask(e):xe(o,c,l,s)?Ge:P}ask(e){let t=we(this.kind,x(e)-this.offX,y(e)-this.offZ,this.rotation);return t?t.high-t.low>.045?Ke:Ge:P}},F=new Map,Je=k,Ye=O();function Xe(e,t){if(Je!==k){Je=k;let e=[...Ye,...Ye=O()];for(let{col:t,row:n}of e)N[n*w+t]=1/0;for(let t of F.values())t.forget(e)}let n=e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||T(e)||Ee(e)?t%2:0,r=e+`:`+n,i=F.get(r);return i||F.set(r,i=new qe(e,n)),i}function Ze({depth:e,w:t,spacing:n}){let r=new Int8Array(b).fill(-1),i=Int32Array.from({length:t},(e,t)=>Math.floor((t+.5)*n/2));for(let a=0,o=0;o<e.length;a++){let s=Math.floor((a+.5)*n/2)*w;for(let n=0;n<t;n++,o++)e[o]>0&&(r[s+i[n]]=0)}for(let e=0,t=0;e<S;e++)for(let n=0;n<w;n++,t++)if(!r[t])for(let t=Math.max(0,e-1);t<=Math.min(S-1,e+1);t++)for(let e=Math.max(0,n-1);e<=Math.min(w-1,n+1);e++)r[t*w+e]===-1&&(r[t*w+e]=2);for(let e=0;e<b;e++)r[e]===2&&(r[e]=0);return r}function Qe(e,t,n,r,i,a=new Int8Array(b)){let o=Xe(e,t),{tiles:s}=o,c=new Uint8Array(b);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<w*2&&t.z<S*2&&(c[C(t.x,t.z)]=1);for(let{x:e,z:t}of pe())for(let n=-2;n<=2;n+=2)for(let r=-2;r<=2;r+=2){let i=C(e+r,t+n);ge(x(i),y(i),.94)&&(c[i]=1)}let l=me();e===`uplink`&&c.fill(1);for(let t of l){let n=(e,t,n)=>{for(let r=-t;r<=t;r+=2)for(let i=-t;i<=t;i+=2)c[C(e.x+i,e.z+r)]=n};for(let e of t.homes)for(let t of _e(e))n(t,0,1);for(let r of t.pads)e===`uplink`?!t.lost&&r.uplink===null&&n(r,1,0):n(r,1,1)}for(let{x:e,z:t}of he())c[C(e,t)]=1;if(e===`alternator`){let e=ye().filter(e=>!c[C(e.x+1,e.z+1)]);c.fill(1);for(let t of e)for(let e of[-1,1])for(let n of[-1,1])c[C(t.x+e,t.z+n)]=0}else for(let e of ve())c[C(e.x,e.z)]=1;let u=new Uint8Array(b),d=0,f=0;e:for(let e of i&&i.progress<1?o.inside(i):o.everywhere()){for(let t of s){let n=e+t;if(c[n]||(a[n]||=r(x(n),y(n))?1:-1)===1)continue e}let t=o.at(e);u[e]=t,d++,t===Ke&&f++}return{field:u,available:d,leveling:f,dots:E(e)||e===`heliport`||T(e)||Ee(e)}}var I=0,$e={step(){if(!He)return!1;let e=performance.now()+1.5,t=Xe(`turret`,0);do for(let e=Math.min(b,I+32);I<e;)t.at(I++);while(I<b&&performance.now()<e);return I<b}},L={value:0},et={value:new le};function tt(t,n,r=0){let i=n?Te(n,r):null;L.value=t?i?i.w%2?i.d%2?2:4:i.d%2?5:3:t.dots?n===`heliport`?2:T(n??``)?4+r%2:3:1:0;let a=L.value;et.value.set(a===3||a===5?.5:0,a===3||a===4?.5:0),t&&e(t.field)}var nt=`
uniform float surveyShape;
uniform vec2 surveySeam;
void paintBuildSurvey(inout vec3 lit, vec3 world, vec2 wide){
  vec2 p=world.xz, at=p+surveySeam, tile=floor(at);
  const vec2 last=vec2(${w-1}.,${S-1}.);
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
`,rt=120,it=104;function at(e,t){return Number.isFinite(t)&&t>=(e?it:rt)}function ot(e,t,n){let r=[],i=new Map,a=(e,t,n)=>JSON.stringify([e,t,n]);for(let o of e){if(o.key===null||!Number.isFinite(o.x)||!Number.isFinite(o.y)){r.push({members:[o]});continue}let e=Math.floor(o.x/t),s=Math.floor(o.y/n),c=-1,l=1/0;for(let u=e-1;u<=e+1;u++)for(let e=s-1;e<=s+1;e++){let s=i.get(a(o.key,u,e));if(s)for(let e of s){let i=r[e].members[0],a=((o.x-i.x)/t)**2+((o.y-i.y)/n)**2;a<=1&&(a<l||a===l&&e<c)&&(c=e,l=a)}}if(c>=0){r[c].members.push(o);continue}let u=a(o.key,e,s),d=i.get(u);d?d.push(r.length):i.set(u,[r.length]),r.push({members:[o]})}return r}var st=.67;function ct(e,t,n,r,i){return!i&&t===`warn`&&n>=0&&[`dry`,`reactor`,`burner`,`belt`,`full`].includes(e)?e+`
`+r:null}function lt(e,t){return t<=1?e:e.startsWith(`Dry · `)?t+` dry`+e.slice(3):e+` ×`+t}var ut=326,dt=184,ft=26,pt=1.18,R=e=>JSON.stringify([e.key,e.id]),mt=e=>e.key!==null&&e.id>=0&&[e.x,e.y,e.worldX,e.worldZ].every(Number.isFinite),ht=class{previous=new Map;clear(){this.previous.clear()}group(e){let t=[],n=new Map,r=new Map,i=ft*pt,a=(e,t,n)=>JSON.stringify([e,t,n]),o=this.previous,s=e.filter(mt).sort((e,t)=>Number(o.get(R(t))===t.id)-Number(o.get(R(e))===e.id)||e.id-t.id);for(let n of e)mt(n)||t.push({members:[n]});for(let e of s){let s=R(e),c=o.get(s),l=Math.floor(e.worldX/i),u=Math.floor(e.worldZ/i),d=-1,f=1/0;for(let r=l-1;r<=l+1;r++)for(let i=u-1;i<=u+1;i++)for(let o of n.get(a(e.key,r,i))??[]){let n=t[o].members[0],r=Math.abs(n.x-e.x)/ut,i=Math.abs(n.y-e.y)/dt,a=Math.hypot(n.worldX-e.worldX,n.worldZ-e.worldZ)/ft,s=c===n.id?pt:1;if(r>s||i>s||a>s)continue;let l=r*r+i*i+a*a-(c===n.id?4:0);(l<f||l===f&&o<d)&&(d=o,f=l)}if(d===-1){d=t.length,t.push({members:[e]});let r=a(e.key,l,u),i=n.get(r);i?i.push(d):n.set(r,[d])}else t[d].members.push(e);r.set(s,t[d].members[0].id)}this.previous=r,t.sort((e,t)=>e.members[0].priority-t.members[0].priority||t.members.length-e.members.length);let c=[],l=[],u=new Set;for(let e of t){let{key:t,priority:n}=e.members[0];n<2||t===null||!u.has(t)?(c.push(e),t!==null&&u.add(t)):l.push(e)}return[...c,...l]}static grounds(e){if(e.length===1)return[e[0]];let t={x:e.reduce((e,t)=>e+t.x,0)/e.length,y:e.reduce((e,t)=>e+t.y,0)/e.length},n=e=>(e.x-t.x)**2+(e.y-t.y)**2;return[t,...[...e].sort((e,t)=>n(e)-n(t))]}},z=(e,t,n=0)=>e.left<t.right+n&&e.right>t.left-n&&e.top<t.bottom+n&&e.bottom>t.top-n;function gt(e,t,n,r,i,a,o,s,c){let l=a<2?[[0,0]]:[[0,0],[0,-26],[0,26],[0,-52],[0,52],[-38,0],[38,0],[-38,-26],[38,-26],[-38,26],[38,26],[0,-78],[0,78],[-76,0],[76,0]];for(let[u,d]of l){let l=e.y+d,f=Math.min(Math.max(e.x+u-t/2,8),r-8-t),p={left:f,right:f+t,top:l-n,bottom:l};if(!(l<110||l>i-170||o.some(e=>z(p,e)))&&!(a===2&&(s.some(e=>z(p,e,4))||c&&z(p,c,5))))return p}}function _t(e,t){let n=e.split(` · `,1)[0];return t<=1?n:n===`Dry`?t+` dry`:n+` ×`+t}function vt(e,t,n,r,i,a){return!r&&!t&&!n&&(e===i||e===a)?String(e):null}var B={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},yt=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:Ce(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=B.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=B.starved),this.offline||this.dry){let n=this.offline?B.offline:B.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=B.paused:t&&(e.z=B.paused):e.x=B.paused),!e.x&&this.waiting&&(e.x=B.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},V={queued:new m(`#ffc367`),building:new m(`#71f6e1`),powered:new m(`#5ed3b3`),offline:new m(`#abc5e2`),damage:new m(`#ff866a`),starved:new m(`#e3e9f1`)},bt=new m(`#fff4bf`);function xt(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var St=`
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
`,Ct=`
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
`;function wt(e){return{dial:{shown:!1,signs:new g,lift:0,raised:!1,delivered:0},height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new yt}}var Tt=St.replace(`attribute vec3 signs;`,`attribute vec3 signs; attribute float prominence; flat varying float clarityProminence;`).replace(`glyphs=signs;`,`glyphs=signs; clarityProminence=prominence;`).replace(`top.xy+=scale*vec2(mark.x-.5*count,mark.y+.71+.5*raised);`,`top.xy+=scale*vec2(prominence*(mark.x-.5*count),prominence*(mark.y+.71)+.5*raised);`),Et=Ct.replace(`varying vec2 mark;`,`varying vec2 mark; flat varying float clarityProminence;`).replace(`gl_FragColor=vec4(color,alpha);`,`gl_FragColor=vec4(color,alpha*clarityProminence);`),H=new g,U=new g;function Dt(e,t,n,r){let{lift:i,raised:a}=e.site.dial;H.setFromMatrixPosition(e.root.matrixWorld),U.copy(H).addScaledVector(W.setFromMatrixColumn(e.root.matrixWorld,1).normalize(),i),H.applyMatrix4(t.matrixWorldInverse),U.applyMatrix4(t.matrixWorldInverse);let o=H.z<-.01&&U.z<-.01,s=2*Math.max(.01,-U.z)/t.projectionMatrix.elements[5],c=fe.clamp(1.23,.028*s,.065*s);return U.x=H.x*U.z/Math.min(H.z,-.01),U.y+=c*(.71+.5*Number(a)),U.applyMatrix4(t.projectionMatrix),{x:(U.x+1)*n/2,y:(1-U.y)*r/2,inside:o&&Math.abs(U.x)<.98&&Math.abs(U.y)<.98&&U.z>=-1&&U.z<=1}}var Ot=64,W=new g,G=new g,kt=class extends h{on=[];clarity;constructor(e=ke(`hud`)){let n=new ce(1,1),r=new ne;r.setIndex(n.index);for(let e of[`position`,`uv`])r.setAttribute(e,n.attributes[e]);for(let[e,t]of[[`foot`,4],[`head`,4],[`signs`,3]])r.setAttribute(e,new ie(new Float32Array(t*Ot),t).setUsage(ee));e&&r.setAttribute(`prominence`,new ie(new Float32Array(Ot),1).setUsage(ee)),r.instanceCount=0,super(r,new v({transparent:!0,depthWrite:!1,vertexShader:e?Tt:St,fragmentShader:e?Et:Ct})),this.clarity=e,t.reserve?.(this.material),this.name=`Dials over machines`,this.frustumCulled=!1,this.renderOrder=3}raycast(){}sync(e,t,n){let{on:r,geometry:i}=this,a=t.matrixWorldInverse.elements,o=0;for(let t of e)if(t.site?.dial.shown&&t.root.visible){let e=t.root.matrixWorld.elements,n=r[o++]??={m:t,away:0};n.m=t,n.away=-(a[2]*e[12]+a[6]*e[13]+a[10]*e[14])}r.length=o,r.sort((e,t)=>t.away-e.away);let s=this.clarity&&n&&o>1?new Set:void 0;if(s&&n){let e=[];for(let i=o-1;i>=0;i--){let a=r[i].m,{signs:o,raised:s}=a.site.dial,c=a===n.selected||a===n.hovered||!!a.danger||(a.damageHit??0)>.05||s||!!a.site?.state?.critical,l=vt(o.x,o.y,o.z,c,B.offline,B.dry);if(l===null)continue;let u=Dt(a,t,n.width,n.height);u.inside&&e.push({...u,i,key:l})}for(let t of ot(e,52,40))for(let e of t.members.slice(1))s.add(e.i)}for(let e=0;e<o;e++){Ae(i,`signs`,e);let{root:t,site:n}=r[e].m,{signs:a,lift:o,raised:c,delivered:l}=n.dial;G.setFromMatrixPosition(t.matrixWorld),W.setFromMatrixColumn(t.matrixWorld,1).normalize(),K(i.attributes.foot,e,G.x,G.y,G.z,Number(c)),G.addScaledVector(W,o),K(i.attributes.head,e,G.x,G.y,G.z,l),K(i.attributes.signs,e,a.x,a.y,a.z),this.clarity&&K(i.attributes.prominence,e,s?.has(e)?st:1)}i.instanceCount=o}dispose(){this.geometry.dispose(),this.material.dispose()}};function K(e,t,...n){let{array:r,itemSize:i}=e;for(let a=0;a<i;a++){let o=Math.fround(n[a]);r[t*i+a]!==o&&(r[t*i+a]=o,e.needsUpdate=!0)}}var At={place:V.queued,ready:V.building,damage:V.damage,offline:V.offline,loss:V.damage},jt=new ue(.68,1.14,40);function Mt(e){let t=new v({uniforms:{tint:{value:At[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),n=new h(jt,t);return n.rotation.x=-Math.PI*.5,n}var q={value:1},Nt={value:0},Pt=e=>{q.value=+e},J=A.cols+1,Y=A.rows+1;function Ft(e){let t=e?.pixels??new Uint8Array(J*Y*4),n=new Uint8Array(t.length),r=e?.texture??new re(t,J,Y);r.generateMipmaps=!1,r.needsUpdate=!0;let i={value:0},a=!1;function o({x:e,y:t,z:r},i){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=A.cols||s<0||s>=A.rows||t<0)return;let c=4*(s*J+o),l=i===`damage`?64:i===`offline`?32:i===`building`?128:0,u=1+Math.round(t/(2*Oe))+l;n[c]=n[c+4+1]=n[c+J*4+2]=n[c+(J+1)*4+3]=u,a=!0}function s(){if(a||i.value){i.value=Number(a);for(let e=0;e<t.length;e++)if(t[e]!==n[e]){t.set(n),r.needsUpdate=!0;break}n.fill(0),a=!1}}return{texture:r,visible:i,stamp:o,finish:s}}var X=Ft(c),Z={value:0},It={value:1},Q={value:new ae(0,0,0,0)};function Lt(e,t=[]){let n=0,r=It.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3||r===6){let t=r/3*2,a=Math.floor((i.x-e.x)/t)+3,o=Math.floor((i.z-e.z)/t)+3,s=o===-1?a:o===6?6+a:a===-1?12+o:18+o;n|=1<<s;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?Q.value.set(e.x/2,e.y/2,e.z/2,n):Q.value.w=0,n}var $={value:new ae},Rt={value:new g(.5,.5,.42)},zt={value:new g},Bt={value:new g};function Vt(e,t,n,r=!1){if(!e||!t){$.value.w=0;return}let{hue:i,edge:a}=j[Le(t)],o=n?n.x/2:.5,s=n?n.z/2:.5;$.value.set(e.x/2,e.y/2,e.z/2,r?.6:1),Rt.value.set(o,s,Math.min(.42,.6*Math.min(o,s)+.12)),zt.value.fromArray(i),Bt.value.fromArray(a)}var Ht=e=>`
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
  ivec2 at=clamp(ivec2(k),ivec2(0),ivec2(${J-1},${Y-1}));
  int nth=at.y*${J}+at.x;
  vec4 codes=floor(texelFetch(planField,ivec2(nth%${w},${S}+nth/${w}),0)*255.+.5);`:`vec4 codes=floor(textureLod(siteCorners,(k+.5)/vec2(${J}.,${Y}.),0.)*255.+.5);`}
  ${e?``:`// Reject a different shelf, even a blade overlapping a lower ledge.
  codes*=step(abs((mod(codes,16.)-1.)*${Oe}-shelf),vec4(.03));`}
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
`;function Ut(e,n=!1,s=!1){Object.assign(e.uniforms,{grid:q,lensFloorGrid:Nt,harvestField:u,harvestStyle:a,harvestClock:r,harvestVisible:l,claimLook:d,claimShine:o,...i,...c?{}:{siteCorners:{value:X.texture}},siteVisible:X.visible,siteClock:Z,siteMint:{value:V.building},siteAmber:{value:V.queued},cursorPad:$,cursorHalf:Rt,cursorHue:zt,cursorEdge:Bt,shore:Q,shoreSize:It,siteLost:{value:V.offline},siteDamage:{value:V.damage}}),s&&Object.assign(e.uniforms,{surveyShape:L,surveySeam:et});let f=s&&!n?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=Ht(s)+(s?nt:``)+e.fragmentShader.replace(f,`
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
    `),t.project?.(e)}export{Be as A,tt as C,j as D,M as E,Pe as M,Ne as N,Ve as O,$e as S,ze as T,_t as _,Ut as a,at as b,X as c,bt as d,V as f,lt as g,ht as h,Lt as i,Fe as j,Le as k,kt as l,wt as m,Nt as n,Pt as o,Mt as p,Vt as r,Z as s,q as t,xt as u,ct as v,Ze as w,Qe as x,gt as y};