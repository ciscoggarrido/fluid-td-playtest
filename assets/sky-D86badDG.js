import{$ as e,C as t,E as n,Ht as r,J as i,N as a,S as o,St as s,Ut as c,Vt as l,Wt as u,Y as d,Z as f,bt as p,d as m,dt as h,g,h as _,ht as v,l as y,n as b,nt as x}from"./three.module-BKGZN9D_.js";import{A as S,C,D as w,E as T,G as E,K as D,W as ee,j as te,l as ne,o as O,t as k,u as A,y as j}from"./lake-site-CHWDDQiE.js";var M=D(),N=M?.level??te(JSON.stringify(A)),re=T(N),ie=w(N),ae=re||ie?N.name:`Quarry`,P=j(N),oe=ne(N),{quarryShelf:se,quarryHeight:ce,quarryApron:le,sampleQuarry:ue}=O(N,!M),de=N.pins.map(({kind:e,at:[t,n],arrivalThreat:r})=>({kind:e,x:t*2,z:n*2,...r?{arrivalThreat:r}:{}})),F=N.pins.filter(e=>e.kind===`Meteor`).map(({at:[e,t],arrival:n=0,arrivalThreat:r,alternateSites:i})=>({x:e*2,z:t*2,r:1.75,arrival:r?1/0:n,...r?{arrivalThreat:r}:{},...i?{sites:[[e,t],...i].map(([e,t])=>({x:e*2,z:t*2}))}:{}}));F.find(e=>!e.arrival)??F[0];var fe={x:80,z:29},{lake:pe,shore:me}=k(N,{quarryHeight:ce,quarryShelf:se});function he(e,t,n=0){let r=pe;return!!r&&e>=r.x-2-n&&e<r.x+2+n&&t>=r.z-2-n&&t<r.z+2+n}function ge(e,t){let n=Math.floor(e/2)*2+1,r=Math.floor(t/2)*2+1;return me.some(e=>e.x===n&&e.z===r)}function _e(e,t){return!t.every(([t])=>t<=e.x)&&!t.every(([t])=>t>=e.x+e.w)&&!t.every(([,t])=>t<=e.z)&&!t.every(([,t])=>t>=e.z+e.d)}function ve(e,t){let{cols:n,rows:r}=j(e),i=[{x:0,z:0,w:n,d:r,tier:0,radius:0},...e.stamps],a=i.map(e=>S(e)),o=[];for(let e=0;e<i.length;e++){let n=i[e];if(n.cut)continue;let r=t.filter(e=>_e(n,e)).map(e=>[e]),s=[];for(let t=e+1;t<a.length;t++)_e(n,a[t])&&(i[t].cut?i[t].tier<n.tier&&s.push(t):r.push([a[t]]));let c=a[e],l=r.length?ee([c],...r):[[c.concat([c[0]])]];for(let e of s.sort((e,t)=>i[e].tier-i[t].tier)){if(!l.length)break;let t=E(l,[a[e]]);t.length&&(o.push({tier:i[e].tier,polygons:t}),l=ee(l,[a[e]]))}l.length&&o.push({tier:n.tier,polygons:l})}return o}var I=P.cols,L=P.rows,R=I*L,ye=4,be=.012,xe=(e,t)=>Math.floor(t/2)*I+Math.floor(e/2),z=e=>(e%I+.5)*2,B=e=>(Math.floor(e/I)+.5)*2,V=new Uint8Array(R);for(let e=0;e<R;e++){let t=C(N,[z(e)/2,B(e)/2]);V[e]=Number(t>=0&&N.stamps[t].tier>=0&&!he(z(e),B(e)))}var Se=new Map;function Ce(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||e<0||t<0||e>=I*2||t>=L*2)return[];let n=xe(e,t);if(!V[n])return[];let r=Se.get(n);if(r)return r;let i=new Set([n]),a=[n],o=n%I,s=Math.floor(n/I);for(let e=0;e<a.length;e++){let t=a[e],n=t%I;for(let e of[t-I,t+I,n>0?t-1:-1,n<I-1?t+1:-1])!V[e]||i.has(e)||Math.max(Math.abs(e%I-o),Math.abs(Math.floor(e/I)-s))>2||(i.add(e),a.push(e))}return Se.set(n,a),a}var H=(e,t=e)=>e===`pole`||t===`pole`?18:12,we=e=>e.kind===`pole`?4:2,U=e=>e.kind!==`connector`&&e.health>0&&e.available!==!1&&Number.isFinite(e.x)&&Number.isFinite(e.z),Te=e=>e.kind!==`connector`&&e.kind!==`powercell`&&e.kind!==`booster`&&!e.motion,W=e=>e.progress>=1&&Te(e),G=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,K=(e,t)=>!t||e.square<t.square||e.square===t.square&&(e.stable===t.stable?e.from.id===t.from.id?e.to.id<t.to.id:e.from.id<t.from.id:e.stable);function Ee(e){let t=new Map,n=e.filter(U).sort((e,t)=>e.id-t.id),r=n.find(e=>e.kind===`hq`);if(!r)return t;t.set(r.id,null);let i=n.filter(e=>e.kind!==`hq`&&W(e)),a=new Map;function o(e){for(let n of i){if(t.has(n.id))continue;let r=G(e,n);if(r>H(e.kind,n.kind)**2)continue;let i={from:e,to:n,square:r,stable:n.parent===e.id||e.parent===n.id};K(i,a.get(n.id))&&a.set(n.id,i)}}for(o(r);a.size;){let e;for(let t of a.values())K(t,e)&&(e=t);if(!e)break;a.delete(e.to.id),t.set(e.to.id,e.from.id),o(e.to)}let s=[r,...i.filter(e=>t.has(e.id))];for(let e of n){if(e.kind===`hq`||W(e))continue;let n;for(let t of s){let r=G(t,e);if(r>H(t.kind,e.kind)**2)continue;let i={from:t,to:e,square:r,stable:e.parent===t.id};K(i,n)&&(n=i)}n&&t.set(e.id,n.from.id)}return t}function De(e,t){let n=e.filter(e=>t.has(e.id)),r=n.filter(W),i=[],a=new Map(n.map(e=>[e.id,new Set]));function o(e,t){a.get(e).add(t),a.get(t).add(e)}for(let[e,n]of t)n!==null&&o(e,n);let s=[];for(let e of n){let t=a.get(e.id);if(!(t.size>=we(e)))for(let n of r){if(n===e||t.has(n.id))continue;let r=G(n,e);r<=H(n.kind,e.kind)**2&&s.push({from:n,to:e,square:r,stable:!1})}}s.sort((e,t)=>e.square-t.square||e.from.id-t.from.id||e.to.id-t.to.id);for(let{to:e,from:t}of s){let n=a.get(e.id);n.size>=we(e)||n.has(t.id)||t.kind===`pole`&&a.get(t.id).size>=4||(o(e.id,t.id),i.push([e.id,t.id]))}return i}var Oe=new WeakMap,ke={hq:0,pylon:1,turret:2,water:3,extractor:4,connector:5,pole:6,heliport:7,mortar:8,powercell:9,booster:10},Ae=7;function je(e,t){let n=0;for(let r of t)if(!r.motion){if(n>=e.length||e[n]!==r.id||e[n+1]!==ke[r.kind]||e[n+2]!==r.x||e[n+3]!==r.z||e[n+4]!==Number(r.progress>=1)||e[n+5]!==Number(U(r))||e[n+6]!==(r.parent??-1/0))return!1;n+=Ae}return n===e.length}function Me(e){let t=e.filter(e=>!e.motion),n=new Float64Array(t.length*Ae),r=0;for(let e of t)n[r++]=e.id,n[r++]=ke[e.kind],n[r++]=e.x,n[r++]=e.z,n[r++]=Number(e.progress>=1),n[r++]=Number(U(e)),n[r++]=e.parent??-1/0;return{snapshot:n,parents:Ee(t)}}function Ne(e){let t=Oe.get(e);return t&&je(t.snapshot,e)||(t=Me(e),Oe.set(e,t)),t}function Pe(e,t,n){let r,i;for(let a of e){if(!W(a)||!n.has(a.id))continue;let e=G(a,t);if(e>H(a.kind,t.kind)**2)continue;let o={from:a,to:t,square:e,stable:t.parent===a.id};K(o,r)?(i=r,r=o):K(o,i)&&(i=o)}return[r?.from.id,i?.from.id]}function q(e){return Fe(e,Ne(e)).parents}function Fe(e,t,n=!1){let r=new Map(t.parents),i=[];for(let t of e){if(!t.motion||!U(t))continue;let[a,o]=Pe(e,t,r);a!==void 0&&r.set(t.id,a),n&&o!==void 0&&i.push([t.id,o])}return{parents:r,movingLinks:i}}function Ie(e){let t=Ne(e);t.spares??=De(e.filter(e=>!e.motion),t.parents);let{parents:n,movingLinks:r}=Fe(e,t,!0);return{parents:n,secondaryLinks:[...t.spares,...r]}}function Le(e){let t=e.filter(U).sort((e,t)=>e.id-t.id),n=t.find(e=>e.kind===`hq`),r=new Map;if(!n)return r;r.set(n.id,{wave:0,parent:null,span:0,retained:!1});let i=new Set,a=(e,t)=>!t||e.wave<t.wave||e.wave===t.wave&&(e.span<t.span||e.span===t.span&&(e.retained===t.retained?(e.parent??-1)<(t.parent??-1):e.retained));for(;;){let e,n;for(let o of t){let t=r.get(o.id);Te(o)&&!i.has(o.id)&&t&&a(t,n)&&(e=o,n=t)}if(!e||!n)return r;i.add(e.id);for(let o of t){if(i.has(o.id)||o.kind===`hq`)continue;let t=G(e,o);if(t>H(e.kind,o.kind)**2)continue;let s={wave:n.wave+ +(o.progress<1),parent:e.id,span:t,retained:o.parent===e.id};a(s,r.get(o.id))&&r.set(o.id,s)}}}function J(e){return e.map(e=>({...e,available:e.available??(e.online||e.kind!==`hq`)}))}function Re(e,t,n,r){let i=J(e),a=i.find(e=>e.id===t);if(!a)return[void 0,void 0];let o=i.filter(e=>e.id!==t&&!e.motion);return Pe(o,{...a,x:n,z:r},q(o))}function ze(e,t,n,r,i,a){return{graph:J(e).map(e=>({...e,progress:a?1:e.progress})),candidate:{id:t,kind:i,x:n,z:r,progress:0,online:!1,parent:null,health:1,available:!0}}}function Be(e,t){if(t.kind===`connector`)return{parent:null,buildWave:null,waitingOn:null,nearestReachable:null,missingReach:null,nearestReachBlocks:null};let n=J(e),r=Le(n),i,a=1/0,o=1/0,s,c=1/0,l=1/0;for(let e of n){let n=r.get(e.id);if(!n||!Te(e))continue;let u=G(e,t),d=H(e.kind,t.kind),f=Math.max(0,Math.sqrt(u)-d);(f<o||f===o&&(u<a||u===a&&e.id<(i?.id??1/0)))&&(i=e,a=u,o=f),u>d**2||(n.wave<c||n.wave===c&&(u<l||u===l&&e.id<(s?.id??1/0)))&&(s=e,c=n.wave,l=u)}let u=null,d=s?.id??null;for(;d!==null;){let e=n.find(e=>e.id===d);e&&e.kind!==`hq`&&e.progress<1&&(u=e.id),d=r.get(d)?.parent??null}return{parent:s?.id??null,buildWave:s?c+1:null,waitingOn:u,nearestReachable:i?.id??null,missingReach:Number.isFinite(o)?o:null,nearestReachBlocks:i?H(i.kind,t.kind)/2:null}}function Ve(e,t){let n=J(e),r=q(n).get(t);return r==null||n.some(e=>e.id===r&&e.kind===`hq`)?null:q(n.filter(e=>e.id!==r)).get(t)??null}function He(e,t,n,r){let i=Math.max(0,...e.map(e=>e.id))+1,a=ze(e,i,t,n,r,!1),o=ze(e,i,t,n,r,!0),s=[...a.graph,a.candidate],c=Ie(s),l=c.parents.get(i)??null,u=c.secondaryLinks.flatMap(([e,t])=>e===i?[t]:t===i?[e]:[]),d=Be(e,a.candidate),f=q(o.graph),p=d.parent===null?f:q([...o.graph,{...o.candidate,progress:1}]),m=e.filter(e=>p.has(e.id)&&!f.has(e.id)).map(e=>e.id).sort((e,t)=>e-t);return{liveParent:l,liveSecondary:u,plannedParent:l??d.parent,plannedBefore:f,plannedWithCandidate:p,newlyReachable:m,candidateId:i,buildWave:d.buildWave,waitingOn:d.waitingOn,nearestReachable:d.nearestReachable,missingReach:d.missingReach,nearestReachBlocks:d.nearestReachBlocks,backupParent:l===null?null:Ve(s,i)}}function Ue(e,t){e.uniforms.uEnvMin={value:t.min},e.uniforms.uEnvMax={value:t.max},e.uniforms.uEnvCentre={value:t.centre};let n=b.envmap_physical_pars_fragment.replace(`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );`,`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
     {
       vec3 rmax = ( uEnvMax - vEnvWorld ) / reflectVec;
       vec3 rmin = ( uEnvMin - vEnvWorld ) / reflectVec;
       vec3 rf = max( rmax, rmin );
       float fa = min( min( rf.x, rf.y ), rf.z );
       reflectVec = normalize( vEnvWorld + reflectVec * fa - uEnvCentre );
     }`);e.fragmentShader=`uniform vec3 uEnvMin; uniform vec3 uEnvMax; uniform vec3 uEnvCentre; varying vec3 vEnvWorld;
`+e.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,n)}var We=.36,Ge=.46,Ke=.42,Y=f.smoothstep,qe=class{texture;field;surge={value:new r};w;d;spacing;waves=[];ledges;terrain;depth;lip;displayedLip;front;edgeCount=0;dirty=!1;lastDirty=!1;constructor(e,t,n){this.w=e,this.d=t,this.spacing=n,this.lip=new Uint8Array(e*t),this.displayedLip=new Float32Array(e*t),this.front=new Int32Array(e*t),this.field=new Uint8Array(e*t*4),this.texture=new o(this.field,e,t,v,l),this.texture.magFilter=this.texture.minFilter=i,this.texture.needsUpdate=!0}drape(e,t,n,r){if(e!==this.terrain||!this.ledges){this.terrain=e;let t=[],n=(n,r)=>{e[n]>e[r]+.35&&t.push(n,r),e[r]>e[n]+.35&&t.push(r,n)};for(let t=0;t<e.length;t++)t%this.w&&n(t,t-1),t>=this.w&&n(t,t-this.w);this.ledges=new Int32Array(t)}let i=this.ledges;for(let a=0;a<i.length;a+=2){let o=i[a],s=i[a+1];if(n[o]<=.004||n[s]<=.004||r[o]<=0||r[s]<=0)continue;let c=e[o]+r[o]-e[s]-r[s],l=.82*Y(Math.min(n[o],n[s]),.004,.045);t[s]=Math.max(t[s],e[s]+c*l)}}rollFront(e,t,n,r){if(this.depth=t,this.lip.fill(0),!r)return;let{w:i,d:a,lip:o}=this,s=Math.max(1,Math.round(1.5/this.spacing));for(let r=0;r<t.length;r++){let c=n[r];if(c<=-.1||c>=.77)continue;let l=r%i,u=e[r],d=t[r],f=l>=s&&Math.abs(e[r-s]-u)<.2?t[r-s]:d,p=l+s<i&&Math.abs(e[r+s]-u)<.2?t[r+s]:d,m=r>=i*s&&Math.abs(e[r-i*s]-u)<.2?t[r-i*s]:d,h=r<i*(a-s)&&Math.abs(e[r+i*s]-u)<.2?t[r+i*s]:d,g=Y(Math.max(f,p,m,h)-Math.max(0,c),.04,.33)*(1-Y(c,.29,.77));g<.004||(o[r]=Math.round(255*g))}}presentFront(e,t){let{displayedLip:n,lip:r,front:i}=this;this.edgeCount=0;for(let a=0;a<e.length;a+=2)for(let o=e[a];o<e[a+1];o++)(n[o]=t===1?r[o]:n[o]+(r[o]-n[o])*t)>=.5&&(i[this.edgeCount++]=o)}impact(e,t,n,r){if(!(n>0)||!Number.isFinite(e+t+n))return;let{w:i,d:a,spacing:o,depth:s,terrain:c}=this,l=Math.floor(e/o),u=Math.floor(t/o),d=u*i+l;if(l<0||l>=i||u<0||u>=a)return;let f=c?.[d]??0,p=0,m=0;if(s&&s[d]<.16){let n=1/0,r=Math.ceil(2.1/o);for(let d=Math.max(0,u-r);d<=Math.min(a-1,u+r);d++)for(let a=Math.max(0,l-r);a<=Math.min(i-1,l+r);a++){let r=d*i+a;if(s[r]<.08||c&&Math.abs(c[r]-f)>.35)continue;let l=(a+.5)*o-e,u=(d+.5)*o-t,h=l*l+u*u;if(h>2.1**2)continue;let g=h+2.7*(1-Y(s[r],.08,.38));g>=n||(p=l,m=u,n=g)}if(n===1/0)return}this.waves.length>=32&&this.waves.shift(),this.waves.push({x:e,z:t,dx:p,dz:m,age:0,floor:f,amplitude:(r?.78:1)*(.67+.33*Y(n,0,6))})}reset(){this.surge.value.set(0,0),this.waves.length=this.edgeCount=0,this.lip.fill(0),this.displayedLip.fill(0),this.field.fill(0),this.dirty=this.lastDirty=!1,this.texture.needsUpdate=!0}begin(e){let{w:t,d:n,spacing:r,field:i}=this;this.lastDirty&&i.fill(0),this.dirty=this.edgeCount>0;for(let e=0;e<this.edgeCount;e++){let t=this.front[e];i[t*4+3]=Math.round(this.displayedLip[t])}let a=0;for(let o of this.waves){let s=o.age+=e;if(s>=.92)continue;this.waves[a++]=o;let c=Y(s,.16,.89),l=Y(s,0,.105),u=1-.27*Y(o.dx**2+o.dz**2,.16,3.8),d=(1.03+.7*Y(s,0,.13)-1.23*c)*u,f=.85-.36*c,p=255*o.amplitude*(1-Y(s,.17,.92)),m=(o.x+o.dx*l)/r-.5,h=(o.z+o.dz*l)/r-.5,g=(d+f)/r,_=Math.max(0,Math.ceil(m-g)),v=Math.min(t-1,Math.floor(m+g)),y=Math.max(0,Math.ceil(h-g)),b=Math.min(n-1,Math.floor(h+g));for(let e=y;e<=b;e++)for(let n=_;n<=v;n++){let a=Math.sqrt((n-m)**2+(e-h)**2)*r;if(a>d+f)continue;let s=e*t+n,c=s*4;if(this.depth&&this.depth[s]<.003||this.terrain&&Math.abs(this.terrain[s]-o.floor)>.42)continue;let l=p*(1-Y(Math.abs(a-d),0,f)),u=p*(1-Y(a,0,d));i[c+1]=Math.max(i[c+1],l),i[c+2]=Math.max(i[c+2],u)}this.dirty=!0}this.waves.length=a}crown(e,t,n,r,i){let{field:a,w:o,d:s,spacing:c}=this,l=n/c,u=e/c-.5,d=t/c-.5,f=Math.max(0,Math.ceil(u-l)),p=Math.min(o-1,Math.floor(u+l)),m=Math.max(0,Math.ceil(d-l)),h=Math.min(s-1,Math.floor(d+l));for(let e=m;e<=h;e++)for(let t=f;t<=p;t++){let n=((t-u)**2+(e-d)**2)/(l*l);if(n>=1)continue;let s=(e*o+t)*4,c=(1-n)**2;a[s]=Math.max(a[s],255*r*c*c),a[s+3]=Math.max(a[s+3],88*i*c)}this.dirty=!0}finish(){(this.lastDirty||this.dirty)&&(this.texture.needsUpdate=!0),this.lastDirty=this.dirty}displacement(e,t){let{spacing:n,w:r,d:i,field:a}=this,o=f.clamp(e/n-.5,0,r-1.001),s=f.clamp(t/n-.5,0,i-1.001),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,p=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=((l+e)*r+c+t)*4;p+=(a[n+1]*Ge-a[n+2]*Ke+a[n+3]*We)*(t?u:1-u)*(e?d:1-d)}return p/255}};function Je(e,t,n){let r=e*.36+t*.29+n*.21,i=t*.51-e*.17-n*.29,a=Math.sin(r+Math.sin(i)*1.45),o=Math.cos(i+.65*Math.cos(r*1.3)),s=Math.sin(e*.45-t*.36+a*1.38+o*.72+n*.15);return a*.068+o*.048+(Math.sqrt(s*s+.0225)-.65)*.149}function Ye(e,t,n,r,i,a,o,s){if(n<=0)return n*4;let c=s?.x??0;r+=s?.y??0;let l=Y(Math.sqrt(i*i+a*a),.03,.62),u=1-Y(n,.14,.45),d=Y(n,.07,.37),f=(1-Math.exp(-n*16))*(.11+u*(.15+.055*Math.sin(e*.96+t*.72+r*.41)+.045*l)),p=Math.min(.58,Math.max(-.58,i))*3.8,m=Math.min(.58,Math.max(-.58,a))*3.8,h=r/3.8%1,g=(h+.5)%1,_=Math.abs(2*h-1),v=Je(e-p*h,t-m*h,r)*(1-_)+Je(e-p*g,t-m*g,r)*_;return n+f*(1+.28*c*u)+d*v*(1+.64*c)+Math.max(-.7*n,o*(1+.27*c))*Y(n,0,.15)}var Xe=`
  // Warp only the last fraction of a cell. Broad, slow curls break up grid
  // symmetry. Do not bend a cliff or move visible threats to another shelf.
  vec4 bodyAt(vec2 p) {
    vec4 f=field(p);
    if(f.g<=-.15||f.g>=.40)return f;
    vec2 shift=vec2(sin(p.y*1.02+sin(p.x*.62+uTime*.41)),
                    cos(p.x*.93+sin(p.y*.54-uTime*.37)));
    shift+=vec2(.33*sin(p.y*1.63-p.x*.83+uTime*.28),.38*cos(p.x*1.68+p.y*.63+uTime*.34));
    vec4 curled=field(p+shift*.36);
    float amount=smoothstep(-.15,-.02,f.g)*(1.-smoothstep(.13,.40,f.g));
    amount*=1.-smoothstep(.04,.24,abs(curled.r-f.r));
    return mix(f,curled,amount);
  }
`,Ze=`
  uniform sampler2D uResponse;
  uniform float uTime;
  uniform vec2 uSurge;
  varying vec3 vBoxPos, vEnvWorld;
  varying float vDepth;
  varying vec2 vFlow;
  float fold(vec2 p){
    float t=uTime+uSurge.y;
    float a=dot(p,vec2(.36,.29))+t*.21;
    float b=dot(p,vec2(-.17,.51))-t*.29;
    float lobe=sin(a+sin(b)*1.45);
    float wave=cos(b+.65*cos(a*1.3));
    float dip=sin(dot(p,vec2(.45,-.36))+lobe*1.38+wave*.72+t*.15);
    return lobe*.068+wave*.048+(sqrt(dip*dip+.0225)-.65)*.149;
  }
  float skin(vec2 p, vec4 f) {
    float depth=f.g;
    if(depth<=0.)return f.r+depth*4.;
    float speed=smoothstep(.03,.62,length(f.ba));
    float rim=1.-smoothstep(.14,.45,depth);
    float body=smoothstep(.07,.37,depth);
    float t=uTime+uSurge.y;
    float rolled=(1.-exp(-depth*16.))*(.11+rim*(.15+.055*sin(dot(p,vec2(.96,.72))+t*.41)+.045*speed));
    // Dual phased displacement follows the worker's real current. Each
    // advected fold wraps only when the other one is fully visible.
    vec2 shift=clamp(f.ba,vec2(-.58),vec2(.58))*3.8;
    float a=fract(t/3.8),b=fract(a+.5);
    float motion=mix(fold(p-shift*a),fold(p-shift*b),abs(2.*a-1.));
    vec4 hit=cubicField(uResponse,p);
    float response=dot(hit.gba,vec3(${Ge},-${Ke},${We}));
    return f.r+depth+rolled*(1.+.28*uSurge.x*rim)+body*motion*(1.+.64*uSurge.x)
      +max(-.7*depth,response*(1.+.27*uSurge.x))*smoothstep(0.,.15,depth);
  }
  ${Xe}
`,Qe=`
  uniform sampler2D uResponse;
  uniform vec2 uBox;
  uniform float uTime, uCut;
  varying vec3 vBoxPos;
  varying float vDepth;
  varying vec2 vFlow;
`,$e=`
  // Let the physical sky and cliffs reflect, but don't let a grass wall
  // turn the whole pool olive. Keep an inky body even in bright sunlight.
  vec3 refl=outgoingLight;
  float y=dot(refl,vec3(.25,.62,.13));
  refl=mix(refl,vec3(.69,.78,1.06)*y,.78);
  refl*=.43/(1.+y*.67);
  vec3 n=normalize(normal);
  vec3 viewDir=normalize(vViewPosition);
  vec3 ray=reflect(-viewDir,n);
  vec3 worldN=transpose(mat3(viewMatrix))*n;
  float fres=pow(1.-clamp(dot(n,viewDir),0.,1.),2.);
  float rim=1.-smoothstep(.06,.40,vDepth);
  // Long softboxes broken into arcs by the normals, not a glowing outline.
  float tilt=length(worldN.xz);
  float sweep=dot(ray,normalize(vec3(-.26,.90,.35)));
  float band=1.-smoothstep(.006,.072,abs(sweep-.64));
  // Filter the sharpest glint in screen space; at long range the
  // highlight spans less than a pixel and otherwise sparkles on camera pans.
  float width=min(.22,.047+.52*fwidth(sweep));
  float glint=(1.-smoothstep(.003,width,abs(sweep-.65)))*sqrt(.035/width);
  float side=dot(ray,normalize(vec3(.67,.53,.52)));
  float stripe=1.-smoothstep(.01,.085,abs(side-.83));
  vec3 body=vec3(.010,.009,.019)+vec3(.004,.004,.010)*smoothstep(.0,.28,tilt);
  body*=.65+.35*smoothstep(.008,.08,vDepth);
  vec3 shine=vec3(.105,.16,.34)*(.69*band+.36*stripe)+vec3(.42,.54,.91)*glint*glint*.65;
  shine*=.06+.94*smoothstep(.075,.35,tilt)*(.23+.77*smoothstep(-.4,.74,-n.x));
  shine+=vec3(.09,.12,.21)*fres;
  shine+=vec3(.055,.078,.15)*rim*smoothstep(.17,.55,tilt)*(.21+.79*max(0.,-n.x));
  float velvet=1.-smoothstep(.0,.12,abs(tilt-.25));
  shine+=vec3(.035,.045,.080)*velvet*(.5+.5*worldN.z);
  vec4 wake=texture2D(uResponse,vBoxPos.xz/uBox);
  // Light from the hot tips is caught in short broken pools in the folds;
  // never a circular red halo painted underneath every single thorn.
  float catchLight=smoothstep(.08,.35,tilt)*(.3+.7*max(0.,-n.x));
  vec3 glow=vec3(.58,.095,.006)*wake.r*(.075+.74*catchLight+.81*glint);
  // A cool pinprick inside the strike; white sky arcs along the rim.
  // This is on the displaced black surface, not a decal over cleared ground.
  float focal=wake.b*wake.b;
  glow+=vec3(.012,.68,.94)*focal*(.57+3.1*focal*focal);
  shine+=vec3(.12,.21,.39)*wake.g*(.12+band*.69+stripe+2.*glint);
  // Softboxes break across the convex, pressure-fed bead. Let its toe
  // roll back to black to seat it against the ground.
  float bead=smoothstep(.24,.75,wake.a)*smoothstep(.018,.19,vDepth);
  float rollArc=smoothstep(-.4,.62,dot(normalize(vec2(-.84,.5)),worldN.xz));
  float cut=1.-smoothstep(.20,.45,vDepth);
  // The grazing light travels over the broad shoulder; the very front
  // is a soft black turn, not an emissive hairline around the map.
  float gloss=cut*(1.-wake.g);
  shine*=1.-.975*gloss;
  refl*=1.-.79*gloss;
  float lobe=sin(dot(vBoxPos.xz,vec2(1.14,.91))+uTime*.29+
                 .65*cos(dot(vBoxPos.xz,vec2(.51,-.85))-uTime*.21));
  float arc=abs(vDepth-(.23+.065*lobe));
  float wash=1.-smoothstep(.0,.22,arc);
  float glimmer=1.-smoothstep(.0,.084,arc);
  vec3 shoulder=vec3(.037,.068,.14)*wash*(.83+.41*lobe);
  shoulder+=vec3(.34,.32,.38)*rollArc*smoothstep(.5,.99,lobe)*glimmer;
  shine+=bead*shoulder;
  shine*=.27+.73*smoothstep(.012,.13,vDepth);
  // Moving folds catch low, cool light. Surface detail follows flow and
  // slows with it; the centres of still pools are quiet.
  float speed=length(vFlow);
  vec2 flow=vFlow/max(speed,.001);
  float rib=sin(dot(vBoxPos.xz,vec2(.78,-.31))-uTime*.67+dot(flow,worldN.xz)*3.);
  shine+=vec3(.025,.037,.07)*smoothstep(.1,.75,speed)*smoothstep(.25,1.,rib)*(.3+tilt);
  outgoingLight=body+refl+shine+glow;
  #include <opaque_fragment>
`;function et(e,t,n,r){e.uniforms.uResponse={value:t.texture},e.uniforms.uSurge=t.surge,e.vertexShader=`uniform sampler2D uField; uniform vec2 uTexel, uBox;
`+n+Ze+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
      vec2 p=position.xz;
      vec4 f=bodyAt(p);
      float h=skin(p,f);
      vDepth=f.g; vFlow=f.ba;
      vec3 objectNormal=vec3(0.,1.,0.);
      if(f.g>-.12){
        // A broad finite difference at the curved toe keeps the glint
        // from breaking up into the edges of individual grid triangles.
        vec2 e=vec2(.11+.13*(1.-smoothstep(.15,.43,f.g)),0.);
        float dx=skin(p+e.xy,bodyAt(p+e.xy))-skin(p-e.xy,bodyAt(p-e.xy));
        float dz=skin(p+e.yx,bodyAt(p+e.yx))-skin(p-e.yx,bodyAt(p-e.yx));
        objectNormal=normalize(vec3(-dx,2.*e.x,-dz));
      }`).replace(`#include <begin_vertex>`,`
      vec3 transformed=vec3(p.x,h,p.y);
      vBoxPos=transformed; vEnvWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=Qe+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
 if(vDepth<uCut)discard;`).replace(`#include <lights_fragment_end>`,`
      #include <lights_fragment_end>
      reflectedLight.directSpecular*=.032;
      #ifdef USE_CLEARCOAT
        clearcoatSpecularDirect*=.028;
      #endif`).replace(`#include <opaque_fragment>`,$e),r&&Ue(e,r)}var X=e=>e-Math.floor(1/289*e)*289,tt=e=>X((e*34+10)*e);function Z(e,t,n){let r=1/6,i=1/3,a=(e+t+n)*i,o=Math.floor(e+a),s=Math.floor(t+a),c=Math.floor(n+a),l=(o+s+c)*r,u=e-o+l,d=t-s+l,f=n-c+l,p=+(u>=d),m=+(d>=f),h=+(f>=u),g=1-p,_=1-m,v=1-h,y=Math.min(p,v),b=Math.min(m,g),x=Math.min(h,_),S=Math.max(p,v),C=Math.max(m,g),w=Math.max(h,_),T=[u,u-y+r,u-S+i,u-.5],E=[d,d-b+r,d-C+i,d-.5],D=[f,f-x+r,f-w+i,f-.5];o=X(o),s=X(s),c=X(c);let ee=[0,y,S,1],te=[0,b,C,1],ne=[0,x,w,1],O=2/7,k=.5/7-1,A=1/7,j=0;for(let e=0;e<4;e++){let t=tt(tt(tt(c+ne[e])+s+te[e])+o+ee[e]),n=t-49*Math.floor(t*A*A),r=Math.floor(n*A),i=Math.floor(n-7*r),a=r*O+k,l=i*O+k,u=1-Math.abs(a)-Math.abs(l),d=u<=0?-1:0,f=a+(Math.floor(a)*2+1)*d,p=l+(Math.floor(l)*2+1)*d,m=u,h=1/Math.sqrt(f*f+p*p+m*m);f*=h,p*=h,m*=h;let g=Math.max(.5-(T[e]*T[e]+E[e]*E[e]+D[e]*D[e]),0);g*=g,j+=g*g*(f*T[e]+p*E[e]+m*D[e])}return 105*j}var nt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)};function rt(e,t,n,r,i){let a=i*nt(n,.04,.6);return a===0?0:a*(Z(e*.2,t*.2,r*.16)+.25*Z(e*.55+7,t*.55+7,r*.27))}var it=e=>e-Math.floor(e),at=4;function ot(e,t,n){let r=Z(e*.45,t*.45,n*.05),i=Z(e*.45+11,t*.45+11,n*.05);return Z(e+r*.35,t+i*.35,n*.07)}function st(e,t,n,r,i,a=0,o=0){let s=i*nt(n,.1,.65);if(s===0)return 0;let c=e*.22,l=t*.22,u=e=>Math.max(-1.5,Math.min(1.5,e))*.22*at,d=u(a),f=u(o),p=it(r/at),m=it(r/at+.5),h=1-Math.abs(2*p-1),g=ot(c-d*p,l-f*p,r)*h+ot(c-d*m,l-f*m,r)*(1-h),_=1-Math.sqrt(g*g+.05);return s*(1-_*_-.45)}var Q=.07;function ct(e,t){return t<=0?e:e>0?Math.sqrt(e*(e+t)+Q*Q)-Q:e*t/(2*Q)}var lt=[1,-1,0,0,1,-1,1,-1],ut=[0,0,1,-1,1,1,-1,-1],dt=[7,3,6,1,0,5,2,4],ft=[1,2,1,2,2,1,2,1],pt=new WeakMap;function mt(e,t,n){let r=pt.get(n);if(r?.w===e&&r.d===t)return r;let i=e*t,a=new Int32Array(i*8).fill(-1),o=new Int32Array(i*4).fill(-1),s=new Int32Array(i*8).fill(-1),c=new Uint8Array(i),l=new Uint8Array(i);for(let r=0;r<i;r++){let i=r%e,u=Math.floor(r/e),d=n[r],f=r*8,p=r*4;c[r]=l[r]=4;for(let s=0;s<8;s++){let l=i+lt[s],m=u+ut[s];if(l<0||m<0||l>=e||m>=t)continue;let h=m*e+l;a[f+s]=h,s<4&&Math.abs(n[h]-d)<=.2&&(o[p+s]=h,c[r]++)}for(let e=0;e<8;e++){let t=a[f+dt[e]];t>=0&&Math.abs(n[t]-d)<=.2&&(s[f+e]=t,l[r]+=ft[e])}}let u={w:e,d:t,bounds:a,cardinal:o,blur:s,depthDiv:c,blurDiv:l};return pt.set(n,u),u}function ht(e,t,n){let r=e.length/t;for(let e=0;e<r;e++)n[e*2]=(e+1)*t,n[e*2+1]=e*t;for(let i=0;i<r;i++){let a=i*t,o=0,s=t;for(;o<s&&e[a+o]===0;)o++;if(o!==s){for(;e[a+s-1]===0;)s--;o=Math.max(0,o-5),s=Math.min(t,s+5);for(let e=Math.max(0,i-5);e<=Math.min(r-1,i+5);e++)n[e*2]=Math.min(n[e*2],e*t+o),n[e*2+1]=Math.max(n[e*2+1],e*t+s)}}}var gt=class{table;scratch;terrain;wetFloor;dryBase;all;constructor(e,t,n){this.terrain=n,this.table=mt(e,t,n),this.scratch=new Float32Array(e*t),this.all=Int32Array.of(0,e*t)}bake(e,t,n,r,i=this.all){let{bounds:a,cardinal:o,blur:s,depthDiv:c,blurDiv:l}=this.table,{base:u,signed:d,height:f,depth:p}=r,m=p.length,h=this.terrain;if(i!==this.all&&!t&&(ht(e,this.table.w,i),u.set(this.dryBase??=this.terrain.map(e=>e-.2)),p.fill(0),d.fill(-.2),f.fill(-1/0),this.scratch.fill(-.2)),t){if(i!==this.all)for(let e=0;e<this.table.d;e++)i[e*2]=e*this.table.w,i[e*2+1]=(e+1)*this.table.w;h=this.wetFloor??=new Float64Array(m);for(let e=0;e<m;e++)h[e]=this.terrain[e]+t[e]}let g=!1;for(let t=0;t<i.length;t+=2)for(let n=i[t],r=i[t+1];n<r;n++){let t=e[n],r=t*4;for(let t=n*4,i=t+4;t<i;t++){let n=o[t];n>=0&&(r+=e[n])}let i=r/c[n];p[n]=t>0?i:Math.min(i,0),p[n]!==0&&(g=!0)}for(let e=0;e<i.length;e+=2)for(let t=i[e],r=i[e+1];t<r;t++){let e=h[t],r=p[t];if(r>.004){u[t]=e,d[t]=r,f[t]=e+ct(r,n);continue}let i=-1/0,o=1/0,s=0;for(let e=t*8,n=e+8;e<n;e++){let t=a[e];t<0||p[t]<=.004||(i=Math.max(i,h[t]+p[t]),o=Math.min(o,h[t]),s=Math.max(s,p[t]))}i===-1/0?(u[t]=e-.2,d[t]=-.2):e>=i?(u[t]=o,d[t]=Math.max(.005,i-o-.04)):(u[t]=e,d[t]=-Math.max(s,.12)),f[t]=Math.min(e,i)-.12}let _=d,v=this.scratch;for(let e=0;e<4;e++){for(let e=0;e<i.length;e+=2)for(let t=i[e],n=i[e+1];t<n;t++){let e=_[t]*4,n=t*8;for(let t=0;t<8;t++){let r=s[n+t];r>=0&&(e+=_[r]*ft[t])}v[t]=e/l[t]}let e=_;_=v,v=e}for(let e=0;e<i.length;e+=2)for(let t=i[e],r=i[e+1];t<r;t++)d[t]>0&&(f[t]=u[t]+ct(d[t],n));return g}};function _t(e,t,r,i){let a=e.index.array,o=new y(a.slice(),1).setUsage(n),s=new Int32Array(Math.ceil(r/8)*2).fill(-1);return e.setIndex(o),n=>{let c=!1;for(let e=0,i=0;e<r;e+=8,i+=2){let a=t,o=0;for(let i=Math.max(0,e-3);i<Math.min(r,e+8+3);i++)a=Math.min(a,n[i*2]-i*t),o=Math.max(o,n[i*2+1]-i*t);a>=o?a=o=0:(a=Math.max(0,Math.floor((a-3)/8)*8),o=Math.min(t,Math.ceil((o+3)/8)*8)),(a!==s[i]||o!==s[i+1])&&(c=!0),s[i]=a,s[i+1]=o}if(!c)return;let l=0;for(let e=0,n=0;e<r;e+=8,n+=2){let c=(s[n+1]-s[n])*i*6;if(c)for(let u=e*i;u<Math.min(r,e+8)*i;u++){let e=(u*t+s[n])*i*6;o.array.set(a.subarray(e,e+c),l),l+=c}}e.setDrawRange(0,l),l&&(o.clearUpdateRanges(),o.addUpdateRange(0,l),o.needsUpdate=!0)}}var vt=class{target;rows;visible;strips;terrain;out;skin;velocity=null;remaining=0;wet=!1;constructor(e,n,r,i,a,o,s){let c=e*n;this.terrain=a,this.out=o,this.skin=s,this.strips=_t(i,e,n,r),this.target={depth:new Float32Array(c),base:new Float32Array(c),signed:new Float32Array(c),height:o.height},this.rows=new Int32Array(n*2),this.visible=new Int32Array(n*2);for(let t=0;t<n;t++)this.visible[2*t]=(t+1)*e,this.visible[2*t+1]=t*e;let l=t.toHalfFloat;for(let e=0;e<c;e++)o.base[e]=a[e]-.2,o.signed[e]=-.2,o.data[4*e]=l(o.base[e]),o.data[4*e+1]=l(o.signed[e])}accept(e,t,n,r,i,a){let{target:o,terrain:s,skin:c,rows:l,visible:u}=this;this.velocity=r,this.wet=e.bake(t,n,i,o,l),this.wet&&c.drape(s,o.base,o.depth,o.signed),c.rollFront(s,o.depth,o.signed,this.wet);for(let e=0;e<l.length;e+=2){u[e]=Math.min(u[e],l[e]),u[e+1]=Math.max(u[e+1],l[e+1]);for(let t=l[e];t<l[e+1];t++)o.depth[t]<=.004&&o.signed[t]>0&&o.base[t]===Math.fround(s[t]-.2)&&(o.signed[t]=0,o.height[t]=o.base[t])}return this.remaining=Math.min(.05,this.remaining+1/30),a&&this.wet?this.strips(u):this.advance(1/0),this.wet}advance(e){if(this.remaining<=0||!(e>0))return!1;let n=e+1e-8>=this.remaining,r=n?1:e/this.remaining;this.remaining=n?0:this.remaining-e;let{target:i,visible:a,velocity:o,out:s}=this,{base:c,signed:l,velX:u,velZ:d,data:f,depth:p}=s,m=t.toHalfFloat;for(let e=0;e<a.length;e+=2)for(let t=a[e],s=a[e+1];t<s;t++){let e=o?o[2*t]:0,a=o?o[2*t+1]:0;n?(c[t]=i.base[t],l[t]=i.signed[t],p[t]=i.depth[t],u[t]=e,d[t]=a):(c[t]+=(i.base[t]-c[t])*r,l[t]+=(i.signed[t]-l[t])*r,p[t]+=(i.depth[t]-p[t])*r,u[t]+=(e-u[t])*r,d[t]+=(a-d[t])*r),f[4*t]=m(c[t]),f[4*t+1]=m(l[t]),f[4*t+2]=m(u[t]),f[4*t+3]=m(d[t])}return this.skin.presentFront(a,r),n&&(a.set(this.rows),this.strips(a)),!0}},yt=`
vec3 _m289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 _m289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 _perm(vec4 x){return _m289(((x*34.0)+10.0)*x);}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=_m289(i);
  vec4 p=_perm(_perm(_perm(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=inversesqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`,bt=`
         // Smooth (cubic B-spline) read of the field from 4 bilinear reads (Sigg and Hadwiger). A plain
         // bilinear read bends at every sample, which shows as jagged lines in a mirror-glossy surface.
         vec4 cubicField(sampler2D map,vec2 xz){
           vec2 tex = xz / uBox / uTexel - 0.5;
           vec2 i = floor(tex);
           vec2 f = tex - i;
           vec2 f2 = f * f, f3 = f2 * f;
           vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0;
           vec2 w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0;
           vec2 w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0;
           vec2 w3 = f3 / 6.0;
           vec2 g0 = w0 + w1, g1 = w2 + w3;
           vec2 h0 = (i - 0.5 + w1 / g0) * uTexel;
           vec2 h1 = (i + 1.5 + w3 / g1) * uTexel;
           return g0.y * (g0.x * texture2D(map, h0) + g1.x * texture2D(map, vec2(h1.x, h0.y)))
                + g1.y * (g0.x * texture2D(map, vec2(h0.x, h1.y)) + g1.x * texture2D(map, h1));
         }
         vec4 field(vec2 xz){return cubicField(uField,xz);}
`,xt={color:263432,roughness:.1,clearcoat:1,envMapIntensity:2.6,opacity:1,emissive:0,emissiveIntensity:0,swell:.14,fold:.24,ripple:.06,flow:1,veins:1,cut:.012,sunGlint:.06,round:.3,res:3},St={color:1478896,roughness:.05,clearcoat:1,envMapIntensity:2.2,opacity:.78,emissive:2074879,emissiveIntensity:.12,shallow:2078962,deep:680664,foam:1,swell:.05,fold:0,ripple:.45,flow:2.2,veins:0,cut:.01,sunGlint:.3,round:0,res:2},$=null;function Ct(){if($)return $;let e=new Float32Array(65536),t=3,n=()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296,r=[];for(let e=0;e<24;e++){let e=Math.round((n()-.5)*14),t=Math.round((n()-.5)*14);(e!==0||t!==0)&&r.push([e,t,n()*Math.PI*2,1/Math.hypot(e,t)**1.2])}for(let t=0;t<256;t++)for(let n=0;n<256;n++){let i=0;for(let[e,a,o,s]of r)i+=s*Math.sin((e*n+a*t)/256*Math.PI*2+o);e[t*256+n]=i}let a=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=e[t*256+(n+1)%256]-e[t*256+(n+256-1)%256],i=e[(t+1)%256*256+n]-e[(t+256-1)%256*256+n],o=new c(-r*2,1,-i*2).normalize(),s=(t*256+n)*4;a[s]=(o.x*.5+.5)*255,a[s+1]=(o.z*.5+.5)*255,a[s+2]=(o.y*.5+.5)*255,a[s+3]=255}return $=new o(a,256,256,v),$.wrapS=$.wrapT=p,$.magFilter=i,$.minFilter=d,$.generateMipmaps=!0,$.needsUpdate=!0,$}var wt=class{w;d;spacing;terrain;mesh;field;data;height;depth;hasDepth=!1;velX;velZ;base;signed;baker;motion;uniforms;round;look;obsidian;envBox=null;constructor(t,n,s,c,l,d=null,f){this.obsidian=f,this.w=t,this.d=n,this.spacing=s,this.terrain=c,this.round=l.round,this.look=l,this.baker=new gt(t,n,c),this.velX=new Float32Array(t*n),this.velZ=new Float32Array(t*n),this.data=new Uint16Array(t*n*4),this.height=new Float32Array(t*n),this.depth=new Float32Array(t*n),this.base=new Float32Array(t*n),this.signed=new Float32Array(t*n),this.field=new o(this.data,t,n,v,a),this.field.magFilter=this.field.minFilter=i,this.field.wrapS=this.field.wrapT=_,this.field.needsUpdate=!0;let p=t*s,m=n*s,y=new h(p,m,t*l.res,n*l.res);y.rotateX(-Math.PI/2),y.translate(p/2,0,m/2),f&&(this.motion=new vt(t,n,l.res,y,c,{base:this.base,signed:this.signed,height:this.height,depth:this.depth,velX:this.velX,velZ:this.velZ,data:this.data},f));let b=new x({color:l.color,roughness:l.roughness,metalness:0,clearcoat:l.clearcoat,clearcoatRoughness:.06,envMap:d,envMapIntensity:l.envMapIntensity,transparent:l.opacity<1,opacity:l.opacity,emissive:l.emissive,emissiveIntensity:l.emissiveIntensity});this.uniforms={uField:{value:this.field},uRipple:{value:Ct()},uBox:{value:new r(p,m)},uTexel:{value:new r(1/t,1/n)},uTime:{value:0},uSwell:{value:l.swell},uFold:{value:l.fold},uRippleK:{value:l.ripple},uFlow:{value:l.flow},uVeins:{value:l.veins},uCut:{value:l.cut},uSunGlint:{value:l.sunGlint},uRound:{value:l.round},uShallow:{value:new g(l.shallow??l.color)},uDeep:{value:new g(l.deep??l.color)},uFoam:{value:l.foam??0},uJet:{value:new u(0,0,1.3,0)},uEmber:{value:new g(0xf2701f)},uEmberDeep:{value:new g(0xc2361b)}},b.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms),f?et(e,f,bt,this.envBox):(e.vertexShader=`uniform sampler2D uField; uniform vec2 uBox; uniform vec2 uTexel; uniform float uTime; uniform float uSwell; uniform float uFold; uniform float uRound;
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel; varying vec3 vEnvWorld;
         ${yt}
         float swellAt(vec2 xz, float depth){
           float a = uSwell * smoothstep(0.04, 0.6, depth);
           return a * (snoise(vec3(xz * 0.2, uTime * 0.16)) + 0.25 * snoise(vec3(xz * 0.55 + 7.0, uTime * 0.27)));
         }
         // Rolling folds: round pillows split by creases (noise.ts has the same on the CPU). They ride
         // the goo's flow: two copies drift with it, each restarting while it is faded out (a flow map).
         float foldNoise(vec2 p){
           vec2 w = vec2(snoise(vec3(p * 0.45, uTime * 0.05)), snoise(vec3(p * 0.45 + 11.0, uTime * 0.05)));
           return snoise(vec3(p + w * 0.35, uTime * 0.07));
         }
         const float FOLD_T = 4.0;
         float foldAt(vec2 xz, float depth, vec2 vel){
           if (uFold <= 0.0) return 0.0;
           float a = uFold * smoothstep(0.1, 0.65, depth);
           vec2 p = xz * 0.22;
           vec2 v = clamp(vel, vec2(-1.5), vec2(1.5)) * 0.22 * FOLD_T;
           float ph0 = fract(uTime / FOLD_T);
           float ph1 = fract(uTime / FOLD_T + 0.5);
           float w0 = 1.0 - abs(2.0 * ph0 - 1.0);
           float n = foldNoise(p - v * ph0) * w0 + foldNoise(p - v * ph1) * (1.0 - w0);
           float b = 1.0 - sqrt(n * n + 0.05); // a rounded crease, not a cusp (a cusp ruffles the normals)
           return a * (1.0 - b * b - 0.45);
         }
         const float BEAD_FOOT = ${Q.toFixed(3)};
         float bead(float s){ if (uRound <= 0.0) return s; return s > 0.0 ? sqrt(s * (s + uRound) + BEAD_FOOT * BEAD_FOOT) - BEAD_FOOT : s * uRound / (2.0 * BEAD_FOOT); }
         ${bt}
         float surfAt(vec2 xz){ vec4 f = field(xz); return f.r + bead(f.g) + swellAt(xz, f.g) + foldAt(xz, f.g, f.ba); }
        `+e.vertexShader.replace(`#include <beginnormal_vertex>`,`vec2 xz = position.xz;
             vec4 fld = field(xz);
             vDepth = fld.g; vVel = fld.ba; vBoxPos = vec3(xz.x, 0.0, xz.y);
             float e = 0.1;
             float h0 = fld.r + bead(fld.g) + swellAt(xz, fld.g) + foldAt(xz, fld.g, fld.ba);
             float hx = surfAt(xz + vec2(e, 0.0)) - h0;
             float hz = surfAt(xz + vec2(0.0, e)) - h0;
             vec3 objectNormal = normalize(vec3(-hx, e, -hz));`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(position.x, h0, position.z);
             vBoxPos.y = transformed.y;
             vEnvWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=`uniform sampler2D uRipple; uniform sampler2D uField; uniform vec2 uBox; uniform float uTime; uniform float uRippleK; uniform float uFlow; uniform float uVeins; uniform float uCut; uniform float uSunGlint;
         uniform vec3 uEmber; uniform vec3 uEmberDeep; uniform vec3 uShallow; uniform vec3 uDeep; uniform float uFoam; uniform vec4 uJet;
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel;
         ${yt}
         // Caustics: the light net on the bed of clear water (concept 01's stream). Two drifting cell
         // networks (the edges between Voronoi cells), warped so the cells are rounded, not polygons;
         // faint alone and brightest where they cross, like sunlight focused by a rippling surface.
         vec2 cHash(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
         float cellEdge(vec2 p, float t){
           vec2 i = floor(p), f = fract(p);
           float d1 = 8.0, d2 = 8.0;
           for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
             vec2 g = vec2(float(x), float(y));
             vec2 o = 0.5 + 0.42 * sin(t + 6.2831 * cHash(i + g));
             vec2 r = g + o - f;
             float d = dot(r, r);
             if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
           }
           return sqrt(d2) - sqrt(d1);
         }
         float causticAt(vec2 p, float t){
           // two octaves of warp bend the straight Voronoi edges into rounded, wobbly cells
           vec2 w = vec2(snoise(vec3(p * 0.35, t * 0.15)), snoise(vec3(p * 0.35 + 7.7, t * 0.15))) * 0.6
                  + vec2(snoise(vec3(p * 0.9 + 2.0, t * 0.25)), snoise(vec3(p * 0.9 + 5.3, t * 0.25))) * 0.22;
           float e1 = cellEdge(p * 1.25 + w, t * 0.8);
           float e2 = cellEdge(p * 1.65 - w * 0.9 + 3.1, t * 1.0 + 2.0);
           // a sharp bright core with a soft glow round it
           float l1 = exp(-e1 * 16.0) * 0.8 + exp(-e1 * 5.0) * 0.25;
           float l2 = exp(-e2 * 18.0) * 0.7 + exp(-e2 * 5.0) * 0.2;
           return l1 * 0.55 + l2 * 0.4 + l1 * l2 * 1.2;
         }
        `+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
 if (texture2D(uField, vBoxPos.xz / uBox).g < uCut) discard;`).replace(`#include <color_fragment>`,`#include <color_fragment>
             float foamK = 0.0;
             float glow = 1.0;
             float sheen = 1.0;
             float caus = 0.0;
             if (uFoam > 0.0) {
               // clear where shallow (the ground shows through, tinted), saturated and less see-through where deep
               float dk = smoothstep(0.03, 0.45, vDepth);
               diffuseColor.rgb = mix(uShallow, uDeep, dk);
               diffuseColor.a = mix(0.38, 0.88, dk) + caus * 0.2;
               glow = mix(0.25, 1.0, dk);
               // light lines on the bed where the water is clear enough to see it
               // drawn on the bed, not the surface: look down through the water to where the light lands
               vec3 toCam = transpose(mat3(viewMatrix)) * normalize(vViewPosition);
               vec2 bed = vBoxPos.xz - toCam.xz / max(toCam.y, 0.3) * max(vDepth, 0.0) * 0.75;
               caus = causticAt(bed * 0.9, uTime) * smoothstep(0.02, 0.12, vDepth) * (1.0 - smoothstep(0.5, 1.3, vDepth));
               // a thin film mirrors less of the sky than a pool, or a spill reads as milky plastic
               sheen = mix(0.4, 1.0, dk);
               // Foam only on the true edge: dry ground within a short reach. Testing thin water instead
               // turned a whole shallow spill into a white sheet with blue speckles (Cisco, 11 Dec).
               float m1 = 1e3, m2 = 1e3;
               for (int i = 0; i < 6; i++) {
                 float a = float(i) * 1.0472 + 0.3;
                 vec2 d = vec2(cos(a), sin(a));
                 m1 = min(m1, texture2D(uField, (vBoxPos.xz + d * 0.12) / uBox).g);
                 m2 = min(m2, texture2D(uField, (vBoxPos.xz + d * 0.3) / uBox).g);
               }
               float line = 1.0 - smoothstep(uCut, uCut + 0.03, m1);
               float band = 1.0 - smoothstep(uCut, uCut + 0.03, m2);
               float n = snoise(vec3(vBoxPos.xz * 3.2, uTime * 0.6)) * 0.5 + 0.5;
               // a thin bright meniscus, and a broken lace of foam just inside it
               foamK = uFoam * max(line * 0.7, band * smoothstep(0.5, 0.75, n) * 0.8);
               // white water where the jet lands (concept 02): churning foam, thickest in the middle
               if (uJet.w > 0.0) {
                 float jd = length(vBoxPos.xz - uJet.xy) / uJet.z;
                 float churn = snoise(vec3(vBoxPos.xz * 2.6, uTime * 2.2)) * 0.5 + 0.5;
                 float churn2 = snoise(vec3(vBoxPos.xz * 5.5 + 3.0, uTime * 3.1)) * 0.5 + 0.5;
                 float core = 1.0 - smoothstep(0.15, 1.0, jd);
                 float jetFoam = core * smoothstep(0.25, 0.6, churn * 0.65 + churn2 * 0.35 + core * 0.35);
                 foamK = max(foamK, uJet.w * jetFoam * 0.95);
                 caus *= 1.0 - core;
               }
               diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97, 0.99, 1.0), foamK);
               diffuseColor.a = max(diffuseColor.a, foamK * 0.9);
             }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
             // the sun on a mirror-smooth swell is hundreds of times brighter than the screen; keep a few glints, not a carpet
             reflectedLight.directSpecular *= uSunGlint;
             reflectedLight.indirectSpecular *= sheen;
             #ifdef USE_CLEARCOAT
               clearcoatSpecularDirect *= uSunGlint;
               clearcoatSpecularIndirect *= sheen;
             #endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
             {
               // ripples that drift with the flow (two phases, cross-faded)
               vec2 vel = clamp(vVel, vec2(-3.0), vec2(3.0)) * uFlow;
               float t = uTime * 0.35;
               float p0 = fract(t), p1 = fract(t + 0.5);
               vec2 uv = vBoxPos.xz * 0.12;
               vec3 r0 = texture2D(uRipple, uv - vel * p0 * 0.35).xzy * 2.0 - 1.0;
               vec3 r1 = texture2D(uRipple, uv * 1.0 + 0.37 - vel * p1 * 0.35).xzy * 2.0 - 1.0;
               vec3 r = mix(r0, r1, abs(p0 * 2.0 - 1.0));
               vec3 r2 = texture2D(uRipple, vBoxPos.xz * 0.3 + vec2(uTime * 0.013, -uTime * 0.009)).xzy * 2.0 - 1.0;
               float k = uRippleK * smoothstep(0.0, 0.25, vDepth);
               vec3 dW = vec3(r.x + r2.x * 0.4, 0.0, r.z + r2.z * 0.4) * k;
               normal = normalize(normal + (viewMatrix * vec4(dW, 0.0)).xyz);
             }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
             totalEmissiveRadiance *= (1.0 - foamK) * glow;
             totalEmissiveRadiance += vec3(0.85, 0.97, 1.0) * caus * (1.0 - foamK) * 0.62;
             if (uVeins > 0.0) {
               // faint ember veins under the surface of deep goo
               float n = snoise(vec3(vBoxPos.xz * 0.21, uTime * 0.04));
               float vein = pow(1.0 - abs(n), 40.0);
               float patchy = smoothstep(0.25, 0.7, snoise(vec3(vBoxPos.xz * 0.11 + 5.0, uTime * 0.02)));
               float deep = smoothstep(0.45, 1.2, vDepth);
               totalEmissiveRadiance += mix(uEmberDeep, uEmber, vein) * vein * patchy * deep * 0.5 * uVeins;
             }`),this.envBox&&Ue(e,this.envBox))},b.customProgramCacheKey=()=>`fluid-surface-${f?`obsidian`:l.veins>0?`goo`:`water`}${this.envBox?`-box`:``}`,this.mesh=new e(y,b),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=l.opacity<1?2:0}setEnv(e,t=null){let n=this.mesh.material;n.envMap=e,this.envBox=t,n.needsUpdate=!0}setJet(e,t,n){let r=this.uniforms.uJet.value;r.set(t,n,r.z,+!!e)}set time(e){this.uniforms.uTime.value=e}bake(e,n,r,i=!1){if(this.motion){this.hasDepth=this.motion.accept(this.baker,e,n,r,this.round,i),i&&this.hasDepth||(this.field.needsUpdate=!0);return}let{w:a,d:o,base:s,signed:c,data:l}=this;this.hasDepth=this.baker.bake(e,n,this.round,{depth:this.depth,base:s,signed:c,height:this.height});let u=t.toHalfFloat;for(let e=0;e<a*o;e++){let t=e*4;l[t]=u(s[e]),l[t+1]=u(c[e]),this.velX[e]=r?r[e*2]:0,this.velZ[e]=r?r[e*2+1]:0,l[t+2]=u(this.velX[e]),l[t+3]=u(this.velZ[e])}this.field.needsUpdate=!0}present(e){this.motion?.advance(e)&&(this.field.needsUpdate=!0)}drawnThickness(e){for(let t=0;t<e.length;t++)e[t]=this.depth[t]>.004?this.height[t]-this.terrain[t]:0;return e}topAt(e,t){let n=this.uniforms.uTime.value,r=this.sample(this.signed,e,t),i=this.sample(this.velX,e,t),a=this.sample(this.velZ,e,t);return this.obsidian?this.sample(this.base,e,t)+Ye(e,t,r,n,i,a,this.obsidian.displacement(e,t),this.obsidian.surge.value):this.sample(this.height,e,t)+rt(e,t,r,n,this.look.swell)+st(e,t,r,n,this.look.fold,i,a)}flowAt(e,t,n){return n.set(this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}foldShare(e,t){return this.look.fold<=0?0:st(e,t,1,this.uniforms.uTime.value,1,this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}sample(e,t,n){let r=Math.min(Math.max(t/this.spacing-.5,0),this.w-1.001),i=Math.min(Math.max(n/this.spacing-.5,0),this.d-1.001),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*this.w+a;return e[l]*(1-s)*(1-c)+e[l+1]*s*(1-c)+e[l+this.w]*(1-s)*c+e[l+this.w+1]*s*c}},Tt=new c(-.45,1.25,-.55).normalize();function Et(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function Dt(e=Tt){let t=2048,n=1024,r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=i.createLinearGradient(0,0,0,n);a.addColorStop(0,`#01030a`),a.addColorStop(.25,`#020a22`),a.addColorStop(.38,`#0a2f78`),a.addColorStop(.46,`#3a7fd6`),a.addColorStop(.5,`#cfe6ff`),a.addColorStop(.52,`#3a3f47`),a.addColorStop(1,`#16181c`),i.fillStyle=a,i.fillRect(0,0,t,n);let o=Et(11),c=(e,t,n,r)=>{let a=i.createRadialGradient(e,t-n*.25,n*.1,e,t,n);a.addColorStop(0,`rgba(255,255,255,${r})`),a.addColorStop(.6,`rgba(250,252,255,${r*.85})`),a.addColorStop(1,`rgba(235,243,255,0)`),i.fillStyle=a,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()};for(let e=0;e<38;e++){let e=8+o()**1.2*67,r=n*(.5-e/180),a=o()*t,s=(1-e/90)*(22+o()*40),l=5+Math.floor(o()*7);for(let e=0;e<l;e++){let e=(o()-.5)*s*3.2,n=-o()*s*.8,i=s*(.5+o()*.7);for(let o of[0,t,-2048])c(a+e+o,r+n,i,.95)}i.fillStyle=`rgba(160,185,215,0.18)`,i.fillRect(a-s*1.6,r-s*.15,s*3.2,s*.2)}let l=Math.atan2(e.z,e.x),u=Math.asin(e.y),d=t*(.5+l/(2*Math.PI)),f=n*(.5-u/Math.PI),p=i.createRadialGradient(d,f,0,d,f,60);p.addColorStop(0,`rgba(255,255,250,1)`),p.addColorStop(.12,`rgba(255,253,240,0.9)`),p.addColorStop(.4,`rgba(255,250,225,0.2)`),p.addColorStop(1,`rgba(255,250,225,0)`),i.fillStyle=p,i.fillRect(d-70,f-70,140,140);let h=new m(r);return h.mapping=303,h.colorSpace=s,h}export{oe as A,se as B,B as C,he as D,pe as E,ie as F,M as H,N as I,ae as L,de as M,F as N,ge as O,re as P,le as R,z as S,me as T,ue as V,L as _,xt as a,Ce as b,Xe as c,Le as d,Ie as f,R as g,ye as h,wt as i,fe as j,P as k,Ze as l,He as m,Dt as n,St as o,Re as p,bt as r,qe as s,Tt as t,H as u,I as v,ve as w,xe as x,be as y,ce as z};