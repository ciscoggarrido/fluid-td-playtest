import{A as e,Bt as t,E as n,Gt as r,Mt as i,T as a,_ as o,_n as s,at as c,bn as l,d as u,ht as d,n as f,ot as p,p as m,pt as h,qt as g,v as _,xn as v,yn as y,yt as b,z as x}from"./three.module-BPJUeKdQ.js";import{xt as S}from"./lake-site-ZIUXb6DA.js";import{J as C,K as w,c as T,st as E}from"./tuning-B3kaOMLV.js";import{n as D}from"./variant-network-LhWZicFC.js";var O=Math.PI/180,ee=(e,t)=>w(e+t*15*O),k=e=>e?.type===`spot`||e?.type===`roam`&&e.spot!==void 0;function A(e,t,n,r){return Math.abs(w(Math.atan2(n,r)-e))<=t*O*.5+1e-9}function j(e,t,n,r){if(!(n>=0&&r>=0&&n<C.w&&r<C.d))return`Pick a point on the island`;let i=n-e.x,a=r-e.z,o=Math.hypot(i,a);return o<t.blind?`Too close`:o>t.reach?`Out of range`:t.type===`cone`&&!A(e.facing??0,t.width??0,i,a)?`Outside cone`:k(t)&&E(n,r)===`void`?`Pick land or goo`:null}function M(e,t,n,r){if(`enemy`in n)return`Pick a direction or spot`;if(`facing`in n){if(t.type!==`cone`||!Number.isFinite(n.facing))return`Pick a direction`;if(e.packing)return`Packing up`;let i=w(n.facing);return Math.abs(w(i-(e.facing??e.yaw)))<1e-8&&e.facing!==void 0||(e.facing=i,r?t.locked?e.packing=3:e.turning=!0:e.yaw=i),null}if(!k(t))return`Pick a direction`;if(e.landing)return`Already launched`;let i=j(e,t,n.spot.x,n.spot.z);if(i)return i;if(e.mode===`carpet`){let r=n.lineEnd;if(!r||Math.hypot(r.x-n.spot.x,r.z-n.spot.z)<.01)return`Pick the other end`;let i=j(e,t,r.x,r.z);if(i)return i;e.lineEnd={...r}}else e.lineEnd=void 0;return e.spot={...n.spot},(e.mode===`auto`||e.mode===`hold`)&&(e.mode=`aim`),null}function N(e,t){if(!e.packing)return;let n=Math.min(t,e.packing);e.yaw=w(e.yaw+w((e.facing??e.yaw)-e.yaw)*n/e.packing),e.packing=e.packing-n<1e-8?void 0:e.packing-n}function te(e,t,n,r,i){if(e.packing||j(e,t,n,r))return!1;let a=Math.atan2(n-e.x,r-e.z);if(t.turn===0)return t.type===`cone`;let o=w(a-e.yaw),s=t.turn===void 0?1/0:t.turn*O*Math.max(0,i);return e.turning=Math.abs(o)>s+1e-9,e.yaw=e.turning?w(e.yaw+Math.sign(o)*s):a,!e.turning}var ne=.3,re=e=>1-.7*(e.starve??0),ie=e=>1-.5*(e.starve??0),ae=e=>(e.starve??0)>0,oe=e=>(e.starve??0)>=1-1e-9;function se(e,t,n){let r=e.starve??0,i=t?Math.min(1,r+n/5):Math.max(0,r-+n);i>0?e.starve=i:delete e.starve,t?e.starved=!0:delete e.starved}var ce=(e,t=e)=>D(e)||D(t)?18:12,le=e=>D(e.kind)?4:2,ue=1.3,de=()=>18*ue+(S-5),P=(e,t)=>e.hqPorts||t.hqPorts?de():ce(e.kind,t.kind),F=e=>e.kind!==`connector`&&e.kind!==`belt`&&e.health>0&&e.available!==!1&&Number.isFinite(e.x)&&Number.isFinite(e.z),I=e=>e.kind!==`connector`&&e.kind!==`belt`&&e.kind!==`booster`&&!e.motion,L=e=>(e.progress>=1||R.foundationsRelay)&&I(e),fe=(e,t)=>(e>0?2:0)+ +(t>0),pe=1.5,R={tidy:!0,minAngle:35,spares:!0,keep:.5,stickySpares:!0,foundationsHold:!0,foundationsRelay:T},z=(e,t)=>(e.x-t.x)**2+(e.z-t.z)**2,me=e=>R.keep<1&&e.stable&&(R.foundationsHold||e.to.progress>=1),B=e=>me(e)?e.square*R.keep**2:e.square,V=(e,t)=>!t||e.square<t.square||e.square===t.square&&(e.stable===t.stable?e.from.id===t.from.id?e.to.id<t.to.id:e.from.id<t.from.id:e.stable),H=(e,t)=>!t||B(e)<B(t)||B(e)===B(t)&&V(e,t);function he(e){let t=new Map,n=e.filter(F).sort((e,t)=>e.id-t.id),r=n.find(e=>e.kind===`hq`);if(!r)return t;t.set(r.id,null);let i=n.filter(e=>e.kind!==`hq`&&L(e)),a=new Map;function o(e){for(let n of i){if(t.has(n.id))continue;let r=z(e,n);if(r>P(e,n)**2)continue;let i={from:e,to:n,square:r,stable:n.parent===e.id||e.parent===n.id};H(i,a.get(n.id))&&a.set(n.id,i)}}if(r.hqPorts){let e=[0,0,0,0],a=e=>B({from:r,to:e,square:z(r,e),stable:e.parent===r.id}),s=n.filter(e=>e!==r&&z(r,e)<=P(r,e)**2).sort((e,t)=>a(e)-a(t)||Number(t.parent===r.id)-Number(e.parent===r.id)||e.id-t.id);for(let n of s){let i=fe(n.x-r.x,n.z-r.z);e[i]>=4||(e[i]++,t.set(n.id,r.id))}for(let e of i)t.has(e.id)&&o(e)}else o(r);for(;a.size;){let e;for(let t of a.values())H(t,e)&&(e=t);if(!e)break;a.delete(e.to.id),t.set(e.to.id,e.from.id),o(e.to)}if(R.keep<1){let e=new Map(n.map(e=>[e.id,e])),r=(e,t)=>z(e,t)<=P(e,t)**2;for(let n of i){let a=t.get(n.id);if(a==null)continue;let o=e.get(a),s=z(n,o),c,l=pe**2;for(let e of i){let i=t.get(e.id);if(e===n||e===o||i!==n.id&&i!==a)continue;let u=((e.x-n.x)*(o.x-n.x)+(e.z-n.z)*(o.z-n.z))/s;if(u<=.1||u>=.9)continue;let d=(e.x-n.x-u*(o.x-n.x))**2+(e.z-n.z-u*(o.z-n.z))**2;d<l&&r(n,e)&&r(e,o)&&(c=e,l=d)}c&&(t.set(c.id,a),t.set(n.id,c.id))}}let s=[...r.hqPorts?[]:[r],...i.filter(e=>t.has(e.id))];for(let e of n){if(e.kind===`hq`||L(e)||t.has(e.id))continue;let n;for(let t of s){let r=z(t,e);if(r>P(t,e)**2)continue;let i={from:t,to:e,square:r,stable:e.parent===t.id};H(i,n)&&(n=i)}n&&t.set(e.id,n.from.id)}return t}var U=(e,t,n)=>Math.sign((t.x-e.x)*(n.z-e.z)-(t.z-e.z)*(n.x-e.x));function ge(e,t,n,r){return e===n||e===r||t===n||t===r?!1:U(e,t,n)*U(e,t,r)<0&&U(n,r,e)*U(n,r,t)<0}function _e(e,t,n,r){let i=Math.cos(R.minAngle*Math.PI/180),a=t.x-e.x,o=t.z-e.z,s=Math.hypot(a,o)||1;for(let t of n){let n=r.get(t);if(!n)continue;let c=n.x-e.x,l=n.z-e.z,u=Math.hypot(c,l)||1;if((a*c+o*l)/(s*u)>i)return!0}return!1}function ve(e,t,n=[]){if(!R.spares)return[];let r=e.filter(e=>t.has(e.id)),i=r.filter(e=>L(e)&&!e.hqPorts),a=[],o=new Map(r.map(e=>[e.id,new Set]));function s(e,t){o.get(e).add(t),o.get(t).add(e)}for(let[e,n]of t)n!==null&&s(e,n);let c=[];for(let e of r){let t=o.get(e.id);if(!(t.size>=le(e)))for(let n of i){if(n===e||t.has(n.id))continue;let r=z(n,e);r<=P(n,e)**2&&c.push({from:n,to:e,square:r,stable:!1})}}let l=new Set(R.stickySpares?n.map(([e,t])=>Math.min(e,t)+`:`+Math.max(e,t)):[]),u=e=>l.has(Math.min(e.from.id,e.to.id)+`:`+Math.max(e.from.id,e.to.id));c.sort((e,t)=>Number(u(t))-Number(u(e))||e.square-t.square||e.from.id-t.from.id||e.to.id-t.to.id);let d=new Map(r.map(e=>[e.id,e])),f=[];for(let[e,n]of t)n!==null&&f.push([d.get(e),d.get(n)]);for(let{to:e,from:t}of c){let n=o.get(e.id);if(n.size>=le(e)||n.has(t.id))continue;let r=o.get(t.id);R.tidy&&([...n].some(e=>r.has(e))||f.some(([n,r])=>ge(e,t,n,r))||_e(e,t,n,d)||_e(t,e,r,d))||(f.push([e,t]),D(t.kind)&&o.get(t.id).size>=4||(s(e.id,t.id),a.push([e.id,t.id])))}return a}var ye=new WeakMap,be={swarmer:51,clone:52,drones:53,tankbay:54,barracks:55,bulwark:56,dynamo:57,foundry:58,radar:59,chorus:41,hydro:42,tempest:43,gigaton:44,experimental:45,autocannon:46,sentry:47,bastion:48,warden:49,battery:50,heavy:40,electro:37,pyro:38,cryo:39,nest:32,blunder:33,lane:34,gatling:35,carpet:36,artillerista:29,teleporter:30,repair:31,shield:24,swarm:25,mech:26,hurricane:27,solid:28,tesla:19,sprinkler:20,laser:21,rail:22,missile:23,hq:0,pylon:1,turret:2,water:3,extractor:4,connector:5,pole:6,heliport:7,mortar:8,powercell:9,booster:10,lab:11,levelling:12,bazaar:13,bloom:14,belt:15,siege:16,drift:17,bomber:18},xe=8;function Se(e,t){let n=0;for(let r of t)if(!r.motion){if(n>=e.length||e[n]!==r.id||e[n+1]!==be[r.kind]||e[n+2]!==r.x||e[n+3]!==r.z||e[n+4]!==Number(r.progress>=1)||e[n+5]!==Number(F(r))||e[n+6]!==(r.parent??-1/0)||e[n+7]!==Number(!!r.hqPorts))return!1;n+=xe}return n===e.length}function Ce(e){let t=e.filter(e=>!e.motion),n=new Float64Array(t.length*xe),r=0;for(let e of t)n[r++]=e.id,n[r++]=be[e.kind],n[r++]=e.x,n[r++]=e.z,n[r++]=Number(e.progress>=1),n[r++]=Number(F(e)),n[r++]=e.parent??-1/0,n[r++]=Number(!!e.hqPorts);return{snapshot:n,parents:he(t)}}function we(e){let t=ye.get(e);if(!t||!Se(t.snapshot,e)){let n=t?.spares??t?.before;t=Ce(e),n&&(t.before=n),ye.set(e,t)}return t}function Te(e,t,n){let r,i;for(let a of e){if(!L(a)||!n.has(a.id))continue;let e=z(a,t);if(e>P(a,t)**2)continue;let o={from:a,to:t,square:e,stable:t.parent===a.id};V(o,r)?(i=r,r=o):V(o,i)&&(i=o)}return[r?.from.id,i?.from.id]}function W(e){return Ee(e,we(e)).parents}function Ee(e,t,n=!1){let r=new Map(t.parents),i=[];for(let t of e){if(!t.motion||!F(t))continue;let[a,o]=Te(e,t,r);a!==void 0&&r.set(t.id,a),n&&o!==void 0&&i.push([t.id,o])}return{parents:r,movingLinks:i}}function De(e){let t=we(e);t.spares??=ve(e.filter(e=>!e.motion),t.parents,t.before);let{parents:n,movingLinks:r}=Ee(e,t,!0);return{parents:n,secondaryLinks:[...t.spares,...r]}}function Oe(e){let t=e.filter(F).sort((e,t)=>e.id-t.id),n=t.find(e=>e.kind===`hq`),r=new Map;if(!n)return r;r.set(n.id,{wave:0,parent:null,span:0,retained:!1});let i=new Set,a=(e,t)=>!t||e.wave<t.wave||e.wave===t.wave&&(e.span<t.span||e.span===t.span&&(e.retained===t.retained?(e.parent??-1)<(t.parent??-1):e.retained));for(;;){let e,n;for(let o of t){let t=r.get(o.id);I(o)&&!i.has(o.id)&&t&&a(t,n)&&(e=o,n=t)}if(!e||!n)return r;i.add(e.id);for(let o of t){if(i.has(o.id)||o.kind===`hq`)continue;let t=z(e,o);if(t>P(e,o)**2)continue;let s={wave:n.wave+ +(o.progress<1),parent:e.id,span:t,retained:o.parent===e.id};a(s,r.get(o.id))&&r.set(o.id,s)}}}function G(e){return e.map(e=>({...e,available:e.available??(e.online||e.kind!==`hq`)}))}function ke(e,t,n,r){let i=G(e),a=i.find(e=>e.id===t);if(!a)return[void 0,void 0];let o=i.filter(e=>e.id!==t&&!e.motion);return Te(o,{...a,x:n,z:r},W(o))}function Ae(e,t,n,r,i,a){return{graph:G(e).map(e=>({...e,progress:a?1:e.progress})),candidate:{id:t,kind:i,x:n,z:r,progress:0,online:!1,parent:null,health:1,available:!0}}}function je(e,t){if(t.kind===`connector`)return{parent:null,buildWave:null,waitingOn:null,nearestReachable:null,missingReach:null,nearestReachBlocks:null};let n=G(e),r=Oe(n),i,a=1/0,o=1/0,s,c=1/0,l=1/0;for(let e of n){let n=r.get(e.id);if(!n||!I(e))continue;let u=z(e,t),d=P(e,t),f=Math.max(0,Math.sqrt(u)-d);(f<o||f===o&&(u<a||u===a&&e.id<(i?.id??1/0)))&&(i=e,a=u,o=f),u>d**2||(n.wave<c||n.wave===c&&(u<l||u===l&&e.id<(s?.id??1/0)))&&(s=e,c=n.wave,l=u)}let u=null,d=s?.id??null;for(;d!==null;){let e=n.find(e=>e.id===d);e&&e.kind!==`hq`&&e.progress<1&&(u=e.id),d=r.get(d)?.parent??null}return{parent:s?.id??null,buildWave:s?c+1:null,waitingOn:u,nearestReachable:i?.id??null,missingReach:Number.isFinite(o)?o:null,nearestReachBlocks:i?P(i,t)/2:null}}function Me(e,t){let n=G(e),r=W(n).get(t);return r==null||n.some(e=>e.id===r&&e.kind===`hq`)?null:W(n.filter(e=>e.id!==r)).get(t)??null}function Ne(e,t,n,r){let i=Math.max(0,...e.map(e=>e.id))+1,a=Ae(e,i,t,n,r,!1),o=Ae(e,i,t,n,r,!0),s=[...a.graph,a.candidate],c=De(s),l=c.parents.get(i)??null,u=c.secondaryLinks.flatMap(([e,t])=>e===i?[t]:t===i?[e]:[]),d=je(e,a.candidate),f=W(o.graph),p=d.parent===null?f:W([...o.graph,{...o.candidate,progress:1}]),m=e.filter(e=>p.has(e.id)&&!f.has(e.id)).map(e=>e.id).sort((e,t)=>e-t);return{liveParent:l,liveSecondary:u,plannedParent:l??d.parent,plannedBefore:f,plannedWithCandidate:p,newlyReachable:m,candidateId:i,buildWave:d.buildWave,waitingOn:d.waitingOn,nearestReachable:d.nearestReachable,missingReach:d.missingReach,nearestReachBlocks:d.nearestReachBlocks,backupParent:l===null?null:Me(s,i)}}function Pe(e){let t=`
    uniform sampler2D uLiquid;
    uniform float uGoodClock;
    uniform float uGoodMotion;
    vec4 liquidWeights(vec2 xz,vec2 boxSize){return texture2D(uLiquid,xz/boxSize);}
    float goodBead(vec2 xz, float depth, vec2 boxSize){
      vec4 c=liquidWeights(xz,boxSize);
      return smoothstep(.18,.62,max(c.x,max(c.y,c.z))-c.w)
        * (sqrt(max(depth,0.)*(max(depth,0.)+.21)+.018)-.134-max(depth,0.));
    }
  `;e.vertexShader=t+e.vertexShader.replace(`f.r + bead(f.g)`,`f.r + bead(f.g) + goodBead(xz,f.g,uBox)`).replace(`fld.r + bead(fld.g)`,`fld.r + bead(fld.g) + goodBead(xz,fld.g,uBox)`),e.fragmentShader=t+e.fragmentShader.replace(`vec2 cHash`,`
      float ggHash(vec2 x){return fract(sin(dot(x,vec2(71.37,129.15)))*17251.13);}
      mat2 ggRot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
      float fern(vec2 p){
        vec2 i=floor(p),f=fract(p)-.5;
        float id=ggHash(i);
        vec2 q=ggRot(id*6.283)*f;
        q.x-=.33*q.y*q.y;
        float tip=(1.-smoothstep(.23,.32,abs(q.y)));
        float crown=max(0.,.24*(.38-q.y));
        float spine=(1.-smoothstep(.005,.013,abs(q.x)));
        float barbs=(1.-smoothstep(.035,.19,abs(fract((q.y-abs(q.x)*1.03)*27.)-.5)));
        return tip*max(spine,barbs*(1.-smoothstep(crown*.66,crown+.0001,abs(q.x))))*step(.30,id);
      }
      vec2 cHash`).replace(`if (uFoam > 0.0) {`,`
      vec2 gPos=vBoxPos.xz;
      vec4 good=liquidWeights(gPos,uBox);
      float maxGood=max(good.r,max(good.g,good.b));
      bool activeGoo=maxGood>.055 && maxGood>good.a;
      vec3 goodGlow=vec3(0.);
      if(activeGoo){
        vec2 p=gPos*.31;
        float t=uGoodClock;
        // Nested curl in world space, not in solver sample space.
        vec2 wind=vec2(snoise(vec3(p*.40,.12*t)),snoise(vec3(p*.40+9.3,.14*t)));
        vec2 fold=vec2(snoise(vec3(p*.82+wind*.82,.09*t)),snoise(vec3(p*.76-wind*1.1,23.2-.08*t)));
        float sw=snoise(vec3(vec2(.88,1.31)*(p*.83+wind*.96+fold*.43),.055*t));
        float lace=sin(sw*15.+fold.x*2.1+.27*t)*.5+.5;
        float band=smoothstep(.12,.53,sw+lace*.075);
        float ink=smoothstep(.32,.68,sw+lace*.035);
        float rim=(1.-smoothstep(.056,.20,vDepth))*(.63+.37*lace);
        if(good.r>=good.g&&good.r>=good.b){
          vec3 pink=vec3(.91,.017,.127), orange=vec3(1.,.23,.022), honey=vec3(1.,.64,.019);
          diffuseColor.rgb=mix(mix(pink,orange,band),honey,ink);
          diffuseColor.rgb=mix(diffuseColor.rgb,orange,.27*rim);
          float heat=.08*uGoodMotion*sin(9.*sw+2.7*t)*smoothstep(.17,.65,ink);
          goodGlow=diffuseColor.rgb * (.07 + .10*ink + heat);
        }else if(good.g>=good.b){
          vec3 teal=vec3(.027,.37,.31), lime=vec3(.42,.70,.043), lemon=vec3(.9,.89,.075);
          diffuseColor.rgb=mix(mix(teal,lime,band),lemon,ink);
          goodGlow=diffuseColor.rgb*(.06+.12*ink);
        }else{
          vec3 pearl=vec3(.91,.935,.995), periwinkle=vec3(.31,.43,.81), ultramarine=vec3(.013,.029,.55);
          diffuseColor.rgb=mix(mix(pearl,periwinkle,smoothstep(.015,.39,sw)),ultramarine,ink);
          float frosted=fern(ggRot(.21)*gPos*.71)*smoothstep(.065,.17,vDepth);
          diffuseColor.rgb=mix(diffuseColor.rgb,pearl,.80*max(rim,frosted));
          goodGlow=diffuseColor.rgb*.05+frosted*.10;
        }
        diffuseColor.a=.98;
        sheen=1.+.42*lace;
      }else if (uFoam > 0.0) {`).replace(`float k = uRippleK * smoothstep(0.0, 0.25, vDepth);`,`float k = uRippleK * smoothstep(0.0, 0.25, vDepth) * (activeGoo ? .43 : 1.);`).replace(`totalEmissiveRadiance *= (1.0 - foamK) * glow;`,`if(activeGoo){
        vec3 viewDir=normalize(vViewPosition);
        vec3 lightDir=normalize((viewMatrix*vec4(.47,.81,.35,0.)).xyz);
        float highlight=pow(max(0.,dot(normal,normalize(viewDir+lightDir))),26.);
        float lip=pow(1.-clamp(dot(viewDir,normal),0.,1.),3.);
        totalEmissiveRadiance=goodGlow+vec3(.92,.97,1.)*(highlight*.31+lip*.12);
      }else totalEmissiveRadiance *= (1.0 - foamK) * glow;`)}function Fe(e,t){e.uniforms.uEnvMin={value:t.min},e.uniforms.uEnvMax={value:t.max},e.uniforms.uEnvCentre={value:t.centre};let n=f.envmap_physical_pars_fragment.replace(`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );`,`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
     {
       vec3 rmax = ( uEnvMax - vEnvWorld ) / reflectVec;
       vec3 rmin = ( uEnvMin - vEnvWorld ) / reflectVec;
       vec3 rf = max( rmax, rmin );
       float fa = min( min( rf.x, rf.y ), rf.z );
       reflectVec = normalize( vEnvWorld + reflectVec * fa - uEnvCentre );
     }`);e.fragmentShader=`uniform vec3 uEnvMin; uniform vec3 uEnvMax; uniform vec3 uEnvCentre; varying vec3 vEnvWorld;
`+e.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,n)}var Ie=.36,Le=.46,Re=.42,K=h.smoothstep,ze=class{texture;field;surge={value:new y};w;d;spacing;waves=[];ledges;terrain;depth;lip;displayedLip;front;edgeCount=0;dirty=!1;lastDirty=!1;constructor(e,n,r){this.w=e,this.d=n,this.spacing=r,this.lip=new Uint8Array(e*n),this.displayedLip=new Float32Array(e*n),this.front=new Int32Array(e*n),this.field=new Uint8Array(e*n*4),this.texture=new a(this.field,e,n,t,s),this.texture.magFilter=this.texture.minFilter=c,this.texture.needsUpdate=!0}drape(e,t,n,r){if(e!==this.terrain||!this.ledges){this.terrain=e;let t=[],n=(n,r)=>{e[n]>e[r]+.35&&t.push(n,r),e[r]>e[n]+.35&&t.push(r,n)};for(let t=0;t<e.length;t++)t%this.w&&n(t,t-1),t>=this.w&&n(t,t-this.w);this.ledges=new Int32Array(t)}let i=this.ledges;for(let a=0;a<i.length;a+=2){let o=i[a],s=i[a+1];if(n[o]<=.004||n[s]<=.004||r[o]<=0||r[s]<=0)continue;let c=e[o]+r[o]-e[s]-r[s],l=.82*K(Math.min(n[o],n[s]),.004,.045);t[s]=Math.max(t[s],e[s]+c*l)}}rollFront(e,t,n,r){if(this.depth=t,this.lip.fill(0),!r)return;let{w:i,d:a,lip:o}=this,s=Math.max(1,Math.round(1.5/this.spacing));for(let r=0;r<t.length;r++){let c=n[r];if(c<=-.1||c>=.77)continue;let l=r%i,u=e[r],d=t[r],f=l>=s&&Math.abs(e[r-s]-u)<.2?t[r-s]:d,p=l+s<i&&Math.abs(e[r+s]-u)<.2?t[r+s]:d,m=r>=i*s&&Math.abs(e[r-i*s]-u)<.2?t[r-i*s]:d,h=r<i*(a-s)&&Math.abs(e[r+i*s]-u)<.2?t[r+i*s]:d,g=K(Math.max(f,p,m,h)-Math.max(0,c),.04,.33)*(1-K(c,.29,.77));g<.004||(o[r]=Math.round(255*g))}}presentFront(e,t){let{displayedLip:n,lip:r,front:i}=this;this.edgeCount=0;for(let a=0;a<e.length;a+=2)for(let o=e[a];o<e[a+1];o++)(n[o]=t===1?r[o]:n[o]+(r[o]-n[o])*t)>=.5&&(i[this.edgeCount++]=o)}impact(e,t,n,r){if(!(n>0)||!Number.isFinite(e+t+n))return;let{w:i,d:a,spacing:o,depth:s,terrain:c}=this,l=Math.floor(e/o),u=Math.floor(t/o),d=u*i+l;if(l<0||l>=i||u<0||u>=a)return;let f=c?.[d]??0,p=0,m=0;if(s&&s[d]<.16){let n=1/0,r=Math.ceil(2.1/o);for(let d=Math.max(0,u-r);d<=Math.min(a-1,u+r);d++)for(let a=Math.max(0,l-r);a<=Math.min(i-1,l+r);a++){let r=d*i+a;if(s[r]<.08||c&&Math.abs(c[r]-f)>.35)continue;let l=(a+.5)*o-e,u=(d+.5)*o-t,h=l*l+u*u;if(h>2.1**2)continue;let g=h+2.7*(1-K(s[r],.08,.38));g>=n||(p=l,m=u,n=g)}if(n===1/0)return}this.waves.length>=32&&this.waves.shift(),this.waves.push({x:e,z:t,dx:p,dz:m,age:0,floor:f,amplitude:(r?.78:1)*(.67+.33*K(n,0,6))})}reset(){this.surge.value.set(0,0),this.waves.length=this.edgeCount=0,this.lip.fill(0),this.displayedLip.fill(0),this.field.fill(0),this.dirty=this.lastDirty=!1,this.texture.needsUpdate=!0}begin(e){let{w:t,d:n,spacing:r,field:i}=this;this.lastDirty&&i.fill(0),this.dirty=this.edgeCount>0;for(let e=0;e<this.edgeCount;e++){let t=this.front[e];i[t*4+3]=Math.round(this.displayedLip[t])}let a=0;for(let o of this.waves){let s=o.age+=e;if(s>=.92)continue;this.waves[a++]=o;let c=K(s,.16,.89),l=K(s,0,.105),u=1-.27*K(o.dx**2+o.dz**2,.16,3.8),d=(1.03+.7*K(s,0,.13)-1.23*c)*u,f=.85-.36*c,p=255*o.amplitude*(1-K(s,.17,.92)),m=(o.x+o.dx*l)/r-.5,h=(o.z+o.dz*l)/r-.5,g=(d+f)/r,_=Math.max(0,Math.ceil(m-g)),v=Math.min(t-1,Math.floor(m+g)),y=Math.max(0,Math.ceil(h-g)),b=Math.min(n-1,Math.floor(h+g));for(let e=y;e<=b;e++)for(let n=_;n<=v;n++){let a=Math.sqrt((n-m)**2+(e-h)**2)*r;if(a>d+f)continue;let s=e*t+n,c=s*4;if(this.depth&&this.depth[s]<.003||this.terrain&&Math.abs(this.terrain[s]-o.floor)>.42)continue;let l=p*(1-K(Math.abs(a-d),0,f)),u=p*(1-K(a,0,d));i[c+1]=Math.max(i[c+1],l),i[c+2]=Math.max(i[c+2],u)}this.dirty=!0}this.waves.length=a}crown(e,t,n,r,i){let{field:a,w:o,d:s,spacing:c}=this,l=n/c,u=e/c-.5,d=t/c-.5,f=Math.max(0,Math.ceil(u-l)),p=Math.min(o-1,Math.floor(u+l)),m=Math.max(0,Math.ceil(d-l)),h=Math.min(s-1,Math.floor(d+l));for(let e=m;e<=h;e++)for(let t=f;t<=p;t++){let n=((t-u)**2+(e-d)**2)/(l*l);if(n>=1)continue;let s=(e*o+t)*4,c=(1-n)**2;a[s]=Math.max(a[s],255*r*c*c),a[s+3]=Math.max(a[s+3],88*i*c)}this.dirty=!0}finish(){(this.lastDirty||this.dirty)&&(this.texture.needsUpdate=!0),this.lastDirty=this.dirty}displacement(e,t){let{spacing:n,w:r,d:i,field:a}=this,o=h.clamp(e/n-.5,0,r-1.001),s=h.clamp(t/n-.5,0,i-1.001),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=((l+e)*r+c+t)*4;f+=(a[n+1]*Le-a[n+2]*Re+a[n+3]*Ie)*(t?u:1-u)*(e?d:1-d)}return f/255}};function Be(e,t,n){let r=e*.36+t*.29+n*.21,i=t*.51-e*.17-n*.29,a=Math.sin(r+Math.sin(i)*1.45),o=Math.cos(i+.65*Math.cos(r*1.3)),s=Math.sin(e*.45-t*.36+a*1.38+o*.72+n*.15);return a*.068+o*.048+(Math.sqrt(s*s+.0225)-.65)*.149}function Ve(e,t,n,r,i,a,o,s){if(n<=0)return n*4;let c=s?.x??0;r+=s?.y??0;let l=K(Math.sqrt(i*i+a*a),.03,.62),u=1-K(n,.14,.45),d=K(n,.07,.37),f=(1-Math.exp(-n*16))*(.11+u*(.15+.055*Math.sin(e*.96+t*.72+r*.41)+.045*l)),p=Math.min(.58,Math.max(-.58,i))*3.8,m=Math.min(.58,Math.max(-.58,a))*3.8,h=r/3.8%1,g=(h+.5)%1,_=Math.abs(2*h-1),v=Be(e-p*h,t-m*h,r)*(1-_)+Be(e-p*g,t-m*g,r)*_;return n+f*(1+.28*c*u)+d*v*(1+.64*c)+Math.max(-.7*n,o*(1+.27*c))*K(n,0,.15)}var He=`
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
`,Ue=`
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
    float response=dot(hit.gba,vec3(${Le},-${Re},${Ie}));
    return f.r+depth+rolled*(1.+.28*uSurge.x*rim)+body*motion*(1.+.64*uSurge.x)
      +max(-.7*depth,response*(1.+.27*uSurge.x))*smoothstep(0.,.15,depth);
  }
  ${He}
`,We=`
  uniform sampler2D uResponse;
  uniform vec2 uBox;
  uniform float uTime, uCut;
  varying vec3 vBoxPos;
  varying float vDepth;
  varying vec2 vFlow;
`,Ge=`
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
`;function Ke(e,t,n,r){e.uniforms.uResponse={value:t.texture},e.uniforms.uSurge=t.surge,e.vertexShader=`uniform sampler2D uField; uniform vec2 uTexel, uBox;
`+n+Ue+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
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
      vBoxPos=transformed; vEnvWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=We+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
 if(vDepth<uCut)discard;`).replace(`#include <lights_fragment_end>`,`
      #include <lights_fragment_end>
      reflectedLight.directSpecular*=.032;
      #ifdef USE_CLEARCOAT
        clearcoatSpecularDirect*=.028;
      #endif`).replace(`#include <opaque_fragment>`,Ge),r&&Fe(e,r)}var q=e=>e-Math.floor(1/289*e)*289,J=e=>q((e*34+10)*e);function Y(e,t,n){let r=1/6,i=1/3,a=(e+t+n)*i,o=Math.floor(e+a),s=Math.floor(t+a),c=Math.floor(n+a),l=(o+s+c)*r,u=e-o+l,d=t-s+l,f=n-c+l,p=+(u>=d),m=+(d>=f),h=+(f>=u),g=1-p,_=1-m,v=1-h,y=Math.min(p,v),b=Math.min(m,g),x=Math.min(h,_),S=Math.max(p,v),C=Math.max(m,g),w=Math.max(h,_),T=[u,u-y+r,u-S+i,u-.5],E=[d,d-b+r,d-C+i,d-.5],D=[f,f-x+r,f-w+i,f-.5];o=q(o),s=q(s),c=q(c);let O=[0,y,S,1],ee=[0,b,C,1],k=[0,x,w,1],A=2/7,j=.5/7-1,M=1/7,N=0;for(let e=0;e<4;e++){let t=J(J(J(c+k[e])+s+ee[e])+o+O[e]),n=t-49*Math.floor(t*M*M),r=Math.floor(n*M),i=Math.floor(n-7*r),a=r*A+j,l=i*A+j,u=1-Math.abs(a)-Math.abs(l),d=u<=0?-1:0,f=a+(Math.floor(a)*2+1)*d,p=l+(Math.floor(l)*2+1)*d,m=u,h=1/Math.sqrt(f*f+p*p+m*m);f*=h,p*=h,m*=h;let g=Math.max(.5-(T[e]*T[e]+E[e]*E[e]+D[e]*D[e]),0);g*=g,N+=g*g*(f*T[e]+p*E[e]+m*D[e])}return 105*N}var qe=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)};function Je(e,t,n,r,i){let a=i*qe(n,.04,.6);return a===0?0:a*(Y(e*.2,t*.2,r*.16)+.25*Y(e*.55+7,t*.55+7,r*.27))}var Ye=e=>e-Math.floor(e),X=4;function Xe(e,t,n){let r=Y(e*.45,t*.45,n*.05),i=Y(e*.45+11,t*.45+11,n*.05);return Y(e+r*.35,t+i*.35,n*.07)}function Ze(e,t,n,r,i,a=0,o=0){let s=i*qe(n,.1,.65);if(s===0)return 0;let c=e*.22,l=t*.22,u=e=>Math.max(-1.5,Math.min(1.5,e))*.22*X,d=u(a),f=u(o),p=Ye(r/X),m=Ye(r/X+.5),h=1-Math.abs(2*p-1),g=Xe(c-d*p,l-f*p,r)*h+Xe(c-d*m,l-f*m,r)*(1-h),_=1-Math.sqrt(g*g+.05);return s*(1-_*_-.45)}var Z=.07;function Qe(e,t){return t<=0?e:e>0?Math.sqrt(e*(e+t)+Z*Z)-Z:e*t/(2*Z)}var $e=[1,-1,0,0,1,-1,1,-1],et=[0,0,1,-1,1,1,-1,-1],tt=[7,3,6,1,0,5,2,4],nt=[1,2,1,2,2,1,2,1],rt=new WeakMap;function it(e,t,n){let r=rt.get(n);if(r?.w===e&&r.d===t)return r;let i=e*t,a=new Int32Array(i*8).fill(-1),o=new Int32Array(i*4).fill(-1),s=new Int32Array(i*8).fill(-1),c=new Uint8Array(i),l=new Uint8Array(i);for(let r=0;r<i;r++){let i=r%e,u=Math.floor(r/e),d=n[r],f=r*8,p=r*4;c[r]=l[r]=4;for(let s=0;s<8;s++){let l=i+$e[s],m=u+et[s];if(l<0||m<0||l>=e||m>=t)continue;let h=m*e+l;a[f+s]=h,s<4&&Math.abs(n[h]-d)<=.2&&(o[p+s]=h,c[r]++)}for(let e=0;e<8;e++){let t=a[f+tt[e]];t>=0&&Math.abs(n[t]-d)<=.2&&(s[f+e]=t,l[r]+=nt[e])}}let u={w:e,d:t,bounds:a,cardinal:o,blur:s,depthDiv:c,blurDiv:l};return rt.set(n,u),u}function at(e,t,n){let r=e.length/t;for(let e=0;e<r;e++)n[e*2]=(e+1)*t,n[e*2+1]=e*t;for(let i=0;i<r;i++){let a=i*t,o=0,s=t;for(;o<s&&e[a+o]===0;)o++;if(o!==s){for(;e[a+s-1]===0;)s--;o=Math.max(0,o-5),s=Math.min(t,s+5);for(let e=Math.max(0,i-5);e<=Math.min(r-1,i+5);e++)n[e*2]=Math.min(n[e*2],e*t+o),n[e*2+1]=Math.max(n[e*2+1],e*t+s)}}}var ot=class{table;scratch;terrain;wetFloor;dryBase;all;constructor(e,t,n){this.terrain=n,this.table=it(e,t,n),this.scratch=new Float32Array(e*t),this.all=Int32Array.of(0,e*t)}bake(e,t,n,r,i=this.all){let{bounds:a,cardinal:o,blur:s,depthDiv:c,blurDiv:l}=this.table,{base:u,signed:d,height:f,depth:p}=r,m=p.length,h=this.terrain;if(i!==this.all&&!t&&(at(e,this.table.w,i),u.set(this.dryBase??=this.terrain.map(e=>e-.2)),p.fill(0),d.fill(-.2),f.fill(-1/0),this.scratch.fill(-.2)),t){if(i!==this.all)for(let e=0;e<this.table.d;e++)i[e*2]=e*this.table.w,i[e*2+1]=(e+1)*this.table.w;h=this.wetFloor??=new Float64Array(m);for(let e=0;e<m;e++)h[e]=this.terrain[e]+t[e]}let g=!1;for(let t=0;t<i.length;t+=2)for(let n=i[t],r=i[t+1];n<r;n++){let t=e[n],r=t*4;for(let t=n*4,i=t+4;t<i;t++){let n=o[t];n>=0&&(r+=e[n])}let i=r/c[n];p[n]=t>0?i:Math.min(i,0),p[n]!==0&&(g=!0)}for(let e=0;e<i.length;e+=2)for(let t=i[e],r=i[e+1];t<r;t++){let e=h[t],r=p[t];if(r>.004){u[t]=e,d[t]=r,f[t]=e+Qe(r,n);continue}let i=-1/0,o=1/0,s=0;for(let e=t*8,n=e+8;e<n;e++){let t=a[e];t<0||p[t]<=.004||(i=Math.max(i,h[t]+p[t]),o=Math.min(o,h[t]),s=Math.max(s,p[t]))}i===-1/0?(u[t]=e-.2,d[t]=-.2):e>=i?(u[t]=o,d[t]=Math.max(.005,i-o-.04)):(u[t]=e,d[t]=-Math.max(s,.12)),f[t]=Math.min(e,i)-.12}let _=d,v=this.scratch;for(let e=0;e<4;e++){for(let e=0;e<i.length;e+=2)for(let t=i[e],n=i[e+1];t<n;t++){let e=_[t]*4,n=t*8;for(let t=0;t<8;t++){let r=s[n+t];r>=0&&(e+=_[r]*nt[t])}v[t]=e/l[t]}let e=_;_=v,v=e}for(let e=0;e<i.length;e+=2)for(let t=i[e],r=i[e+1];t<r;t++)d[t]>0&&(f[t]=u[t]+Qe(d[t],n));return g}};function st(t,n,r,i){let a=t.index.array,o=new u(a.slice(),1).setUsage(e),s=new Int32Array(Math.ceil(r/8)*2).fill(-1);return t.setIndex(o),e=>{let c=!1;for(let t=0,i=0;t<r;t+=8,i+=2){let a=n,o=0;for(let i=Math.max(0,t-3);i<Math.min(r,t+8+3);i++)a=Math.min(a,e[i*2]-i*n),o=Math.max(o,e[i*2+1]-i*n);a>=o?a=o=0:(a=Math.max(0,Math.floor((a-3)/8)*8),o=Math.min(n,Math.ceil((o+3)/8)*8)),(a!==s[i]||o!==s[i+1])&&(c=!0),s[i]=a,s[i+1]=o}if(!c)return;let l=0;for(let e=0,t=0;e<r;e+=8,t+=2){let c=(s[t+1]-s[t])*i*6;if(c)for(let u=e*i;u<Math.min(r,e+8)*i;u++){let e=(u*n+s[t])*i*6;o.array.set(a.subarray(e,e+c),l),l+=c}}t.setDrawRange(0,l),l&&(o.clearUpdateRanges(),o.addUpdateRange(0,l),o.needsUpdate=!0)}}var ct=class{target;rows;visible;strips;terrain;out;skin;velocity=null;remaining=0;wet=!1;constructor(e,t,r,i,a,o,s){let c=e*t;this.terrain=a,this.out=o,this.skin=s,this.strips=st(i,e,t,r),this.target={depth:new Float32Array(c),base:new Float32Array(c),signed:new Float32Array(c),height:o.height},this.rows=new Int32Array(t*2),this.visible=new Int32Array(t*2);for(let n=0;n<t;n++)this.visible[2*n]=(n+1)*e,this.visible[2*n+1]=n*e;let l=n.toHalfFloat;for(let e=0;e<c;e++)o.base[e]=a[e]-.2,o.signed[e]=-.2,o.data[4*e]=l(o.base[e]),o.data[4*e+1]=l(o.signed[e])}accept(e,t,n,r,i,a){let{target:o,terrain:s,skin:c,rows:l,visible:u}=this;this.velocity=r,this.wet=e.bake(t,n,i,o,l),this.wet&&c.drape(s,o.base,o.depth,o.signed),c.rollFront(s,o.depth,o.signed,this.wet);for(let e=0;e<l.length;e+=2){u[e]=Math.min(u[e],l[e]),u[e+1]=Math.max(u[e+1],l[e+1]);for(let t=l[e];t<l[e+1];t++)o.depth[t]<=.004&&o.signed[t]>0&&o.base[t]===Math.fround(s[t]-.2)&&(o.signed[t]=0,o.height[t]=o.base[t])}return this.remaining=Math.min(.05,this.remaining+1/30),a&&this.wet?this.strips(u):this.advance(1/0),this.wet}advance(e){if(this.remaining<=0||!(e>0))return!1;let t=e+1e-8>=this.remaining,r=t?1:e/this.remaining;this.remaining=t?0:this.remaining-e;let{target:i,visible:a,velocity:o,out:s}=this,{base:c,signed:l,velX:u,velZ:d,data:f,depth:p}=s,m=n.toHalfFloat;for(let e=0;e<a.length;e+=2)for(let n=a[e],s=a[e+1];n<s;n++){let e=o?o[2*n]:0,a=o?o[2*n+1]:0;t?(c[n]=i.base[n],l[n]=i.signed[n],p[n]=i.depth[n],u[n]=e,d[n]=a):(c[n]+=(i.base[n]-c[n])*r,l[n]+=(i.signed[n]-l[n])*r,p[n]+=(i.depth[n]-p[n])*r,u[n]+=(e-u[n])*r,d[n]+=(a-d[n])*r),f[4*n]=m(c[n]),f[4*n+1]=m(l[n]),f[4*n+2]=m(u[n]),f[4*n+3]=m(d[n])}return this.skin.presentFront(a,r),t&&(a.set(this.rows),this.strips(a)),!0}},lt=`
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
`,Q=`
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
`,ut={color:263432,roughness:.1,clearcoat:1,envMapIntensity:2.6,opacity:1,emissive:0,emissiveIntensity:0,swell:.14,fold:.24,ripple:.06,flow:1,veins:1,cut:.012,sunGlint:.06,round:.3,res:3},dt={color:1478896,roughness:.05,clearcoat:1,envMapIntensity:2.2,opacity:.78,emissive:2074879,emissiveIntensity:.12,shallow:2078962,deep:680664,foam:1,swell:.05,fold:0,ripple:.45,flow:2.2,veins:0,cut:.01,sunGlint:.3,round:0,res:2},$=null;function ft(){if($)return $;let e=new Float32Array(65536),n=3,i=()=>(n=n*1664525+0x3c6ef35f>>>0)/4294967296,o=[];for(let e=0;e<24;e++){let e=Math.round((i()-.5)*14),t=Math.round((i()-.5)*14);(e!==0||t!==0)&&o.push([e,t,i()*Math.PI*2,1/Math.hypot(e,t)**1.2])}for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=0;for(let[e,i,a,s]of o)r+=s*Math.sin((e*n+i*t)/256*Math.PI*2+a);e[t*256+n]=r}let s=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=e[t*256+(n+1)%256]-e[t*256+(n+256-1)%256],i=e[(t+1)%256*256+n]-e[(t+256-1)%256*256+n],a=new l(-r*2,1,-i*2).normalize(),o=(t*256+n)*4;s[o]=(a.x*.5+.5)*255,s[o+1]=(a.z*.5+.5)*255,s[o+2]=(a.y*.5+.5)*255,s[o+3]=255}return $=new a(s,256,256,t),$.wrapS=$.wrapT=r,$.magFilter=c,$.minFilter=p,$.generateMipmaps=!0,$.needsUpdate=!0,$}var pt=class{w;d;spacing;terrain;mesh;field;data;height;depth;hasDepth=!1;velX;velZ;base;signed;baker;motion;uniforms;pigment;liquidTexture;round;look;obsidian;envBox=null;constructor(e,n,r,s,l,u=null,f){this.obsidian=f,this.w=e,this.d=n,this.spacing=r,this.terrain=s,this.round=l.round,this.look=l,this.baker=new ot(e,n,s),this.velX=new Float32Array(e*n),this.velZ=new Float32Array(e*n),this.data=new Uint16Array(e*n*4),this.height=new Float32Array(e*n),this.depth=new Float32Array(e*n),this.base=new Float32Array(e*n),this.signed=new Float32Array(e*n),this.field=new a(this.data,e,n,t,x),this.field.magFilter=this.field.minFilter=c,this.field.wrapS=this.field.wrapT=o,this.field.needsUpdate=!0;let p=e*r,m=n*r,h=new i(p,m,e*l.res,n*l.res);h.rotateX(-Math.PI/2),h.translate(p/2,0,m/2),f&&(this.motion=new ct(e,n,l.res,h,s,{base:this.base,signed:this.signed,height:this.height,depth:this.depth,velX:this.velX,velZ:this.velZ,data:this.data},f));let g=new b({color:l.color,roughness:l.roughness,metalness:0,clearcoat:l.clearcoat,clearcoatRoughness:.06,envMap:u,envMapIntensity:l.envMapIntensity,transparent:l.opacity<1,opacity:l.opacity,emissive:l.emissive,emissiveIntensity:l.emissiveIntensity});this.uniforms={uField:{value:this.field},uRipple:{value:ft()},uBox:{value:new y(p,m)},uTexel:{value:new y(1/e,1/n)},uTime:{value:0},uSwell:{value:l.swell},uFold:{value:l.fold},uRippleK:{value:l.ripple},uFlow:{value:l.flow},uVeins:{value:l.veins},uCut:{value:l.cut},uSunGlint:{value:l.sunGlint},uRound:{value:l.round},uShallow:{value:new _(l.shallow??l.color)},uDeep:{value:new _(l.deep??l.color)},uFoam:{value:l.foam??0},uJet:{value:new v(0,0,1.3,0)},uEmber:{value:new _(0xf2701f)},uEmberDeep:{value:new _(0xc2361b)}},g.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms),f?Ke(e,f,Q,this.envBox):(e.vertexShader=`uniform sampler2D uField; uniform vec2 uBox; uniform vec2 uTexel; uniform float uTime; uniform float uSwell; uniform float uFold; uniform float uRound;
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel; varying vec3 vEnvWorld;
         ${lt}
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
         const float BEAD_FOOT = ${Z.toFixed(3)};
         float bead(float s){ if (uRound <= 0.0) return s; return s > 0.0 ? sqrt(s * (s + uRound) + BEAD_FOOT * BEAD_FOOT) - BEAD_FOOT : s * uRound / (2.0 * BEAD_FOOT); }
         ${Q}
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
         ${lt}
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
             }`),this.pigment&&Pe(e),this.envBox&&Fe(e,this.envBox))},g.customProgramCacheKey=()=>`fluid-surface-${f?`obsidian`:l.veins>0?`goo`:`water`}${this.envBox?`-box`:``}${this.pigment?`-friendly`:``}`,this.mesh=new d(h,g),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=l.opacity<1?2:0}colorLiquids(e,t,n,r){if(!e&&!this.pigment)return;this.pigment||(this.pigment=new Uint8Array(this.w*this.d*4),this.liquidTexture=new a(this.pigment,this.w,this.d),this.liquidTexture.magFilter=this.liquidTexture.minFilter=c,this.uniforms.uLiquid={value:this.liquidTexture},this.uniforms.uGoodClock={value:0},this.uniforms.uGoodMotion={value:1},this.mesh.material.needsUpdate=!0);let i=this.pigment;if(i.fill(0),e)for(let n=0;n<e.length;n++){let r=e[n];t[n]>.001&&(i[4*n+(r===0?3:r-1)]=255)}this.liquidTexture.needsUpdate=!0,this.uniforms.uGoodClock.value=r?0:n,this.uniforms.uGoodMotion.value=+!r}animateLiquids(e,t){this.pigment&&(this.uniforms.uGoodClock.value=t?0:e,this.uniforms.uGoodMotion.value=+!t)}setEnv(e,t=null){let n=this.mesh.material;n.envMap=e,this.envBox=t,n.needsUpdate=!0}setJet(e,t,n){let r=this.uniforms.uJet.value;r.set(t,n,r.z,+!!e)}set time(e){this.uniforms.uTime.value=e}bake(e,t,r,i=!1){if(this.motion){this.hasDepth=this.motion.accept(this.baker,e,t,r,this.round,i),i&&this.hasDepth||(this.field.needsUpdate=!0);return}let{w:a,d:o,base:s,signed:c,data:l}=this;this.hasDepth=this.baker.bake(e,t,this.round,{depth:this.depth,base:s,signed:c,height:this.height});let u=n.toHalfFloat;for(let e=0;e<a*o;e++){let t=e*4;l[t]=u(s[e]),l[t+1]=u(c[e]),this.velX[e]=r?r[e*2]:0,this.velZ[e]=r?r[e*2+1]:0,l[t+2]=u(this.velX[e]),l[t+3]=u(this.velZ[e])}this.field.needsUpdate=!0}present(e){this.motion?.advance(e)&&(this.field.needsUpdate=!0)}drawnThickness(e){for(let t=0;t<e.length;t++)e[t]=this.depth[t]>.004?this.height[t]-this.terrain[t]:0;return e}topAt(e,t){let n=this.uniforms.uTime.value,r=this.sample(this.signed,e,t),i=this.sample(this.velX,e,t),a=this.sample(this.velZ,e,t);return this.obsidian?this.sample(this.base,e,t)+Ve(e,t,r,n,i,a,this.obsidian.displacement(e,t),this.obsidian.surge.value):this.sample(this.height,e,t)+Je(e,t,r,n,this.look.swell)+Ze(e,t,r,n,this.look.fold,i,a)}flowAt(e,t,n){return n.set(this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}foldShare(e,t){return this.look.fold<=0?0:Ze(e,t,1,this.uniforms.uTime.value,1,this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}sample(e,t,n){let r=Math.min(Math.max(t/this.spacing-.5,0),this.w-1.001),i=Math.min(Math.max(n/this.spacing-.5,0),this.d-1.001),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*this.w+a;return e[l]*(1-s)*(1-c)+e[l+1]*s*(1-c)+e[l+this.w]*(1-s)*c+e[l+this.w+1]*s*c}},mt=new l(-.45,1.25,-.55).normalize();function ht(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function gt(e=mt){let t=2048,n=1024,r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=i.createLinearGradient(0,0,0,n);a.addColorStop(0,`#01030a`),a.addColorStop(.25,`#020a22`),a.addColorStop(.38,`#0a2f78`),a.addColorStop(.46,`#3a7fd6`),a.addColorStop(.5,`#cfe6ff`),a.addColorStop(.52,`#3a3f47`),a.addColorStop(1,`#16181c`),i.fillStyle=a,i.fillRect(0,0,t,n);let o=ht(11),s=(e,t,n,r)=>{let a=i.createRadialGradient(e,t-n*.25,n*.1,e,t,n);a.addColorStop(0,`rgba(255,255,255,${r})`),a.addColorStop(.6,`rgba(250,252,255,${r*.85})`),a.addColorStop(1,`rgba(235,243,255,0)`),i.fillStyle=a,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill()};for(let e=0;e<38;e++){let e=8+o()**1.2*67,r=n*(.5-e/180),a=o()*t,c=(1-e/90)*(22+o()*40),l=5+Math.floor(o()*7);for(let e=0;e<l;e++){let e=(o()-.5)*c*3.2,n=-o()*c*.8,i=c*(.5+o()*.7);for(let o of[0,t,-2048])s(a+e+o,r+n,i,.95)}i.fillStyle=`rgba(160,185,215,0.18)`,i.fillRect(a-c*1.6,r-c*.15,c*3.2,c*.2)}let c=Math.atan2(e.z,e.x),l=Math.asin(e.y),u=t*(.5+c/(2*Math.PI)),d=n*(.5-l/Math.PI),f=i.createRadialGradient(u,d,0,u,d,60);f.addColorStop(0,`rgba(255,255,250,1)`),f.addColorStop(.12,`rgba(255,253,240,0.9)`),f.addColorStop(.4,`rgba(255,250,225,0.2)`),f.addColorStop(1,`rgba(255,250,225,0)`),i.fillStyle=f,i.fillRect(u-70,d-70,140,140);let p=new m(r);return p.mapping=303,p.colorSpace=g,p}export{O as C,k as D,M as E,N as O,j as S,ee as T,ae as _,ut as a,re as b,He as c,Oe as d,fe as f,ne as g,Ne as h,pt as i,te as k,Ue as l,ke as m,gt as n,dt as o,De as p,Q as r,ze as s,mt as t,ce as u,oe as v,A as w,se as x,ie as y};