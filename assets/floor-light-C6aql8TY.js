//# allFunctionsCalledOnLoad
import{n as e,r as t}from"./three.module-CZOQEqxN.js";import{s as n}from"./goo-look-BdFvHigt.js";import{A as r,M as i,_ as a,a as o,b as s,c,i as l,j as u,k as d,l as f,o as p,r as m,s as h,v as ee}from"./coverage-view-BQNdWqQv.js";import{$n as te,$r as ne,Dt as re,E as ie,Lt as ae,Rt as oe,U as g,an as se,ar as _,ft as ce,in as v,io as y,ir as le,j as ue,jr as b,mr as de,no as fe,qi as pe,qt as me,ro as x,rr as he,sn as S,ta as C,tr as ge,ua as _e,x as ve}from"./three.core-DYovrwfO.js";import{O as ye,_ as be,c as xe,j as Se,m as Ce}from"./camps-Bedax6hK.js";import{d as we,n as Te}from"./vents-CXAdRfDR.js";import{S as Ee,a as De,at as w,dt as T,it as E,ot as D,pt as O,u as Oe,ut as k,vt as ke,yt as Ae}from"./starvation-CCmhG3i5.js";import{n as je,r as Me}from"./rect-pads-CdvFgyZX.js";import{a as A,t as Ne}from"./mortar-footprint-CBbFpLxm.js";import{c as Pe}from"./island-contact-CoxTXKye.js";import{L as Fe,R as Ie,g as Le,t as j}from"./world-Bys_RkEW.js";import{f as Re}from"./surface-xKHZPBA4.js";import{t as ze}from"./art-pass-BnT88r0_.js";import{t as Be}from"./room-CmCkUEw_.js";var Ve=1.7,He=(e=Ve)=>`{vec4 near=projectionMatrix*vec4(mvPosition.xyz*(1.-${e.toFixed(2)}/length(mvPosition.xyz)),1.);gl_Position.z=near.z/near.w*gl_Position.w;}`,Ue=He(),We=new b(1,1).rotateX(-Math.PI/2);function Ge(){return new C({transparent:!0,depthWrite:!1,vertexShader:`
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
        ${Ue}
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
    `})}var Ke={good:`#a1ffe7`,warn:`#ffc669`,bad:`#ff806f`,water:`#5fe0ff`,holo:`#a98bff`},qe={good:{hue:u.reach,edge:[.62,1.66,1.16]},warn:{hue:[1.5,.8,.16],edge:[1.72,1.3,.62]},bad:{hue:u.coral,edge:[1.7,.62,.48]},water:{hue:[.12,.92,1.42],edge:[.62,1.42,1.7]},holo:{hue:[.52,.34,1.36],edge:[1.1,.86,1.86]}},Je=e=>Object.keys(Ke).find(t=>Ke[t]===e)??`good`,Ye=`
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
    ${He(1)}
  }
`,Xe=class extends C{constructor(e=`good`){super({uniforms:{hue:{value:new x},edge:{value:new x}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:Ye,fragmentShader:`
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
      `}),this.name=`Placement ghost`,this.tone=e}set tone(e){let{hue:t,edge:n}=qe[e];this.uniforms.hue.value.fromArray(t),this.uniforms.edge.value.fromArray(n)}},M=new C({name:`Placement ghost, depth`,colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:Ye,fragmentShader:`void main(){gl_FragColor=vec4(0.);}`});function Ze(e,t){let n=[];e.traverse(e=>{e instanceof _&&n.push(e)});for(let e of n){e.material=t,e.castShadow=e.receiveShadow=!1,e.renderOrder=2;let n;if(e instanceof S){let t=n=new S(e.geometry,M,0);t.instanceMatrix=e.instanceMatrix,t.count=e.count,t.frustumCulled=e.frustumCulled}else n=new _(e.geometry,M);Object.defineProperty(n,"geometry",{get:()=>e.geometry}),n.renderOrder=1,n.raycast=()=>{},e.add(n)}}function Qe(e){let{position:t,normal:n}=e.attributes,r=new ue;return r.name=e.name,r.setAttribute(`position`,t),n&&r.setAttribute(`normal`,n),r.setIndex(e.index),r.drawRange={...e.drawRange},r}function $e(e){let t=new Map,n=new Map,r=e=>{let t=n.get(e);return t||n.set(e,t=Qe(e)),t},i=e=>{let n;if(e instanceof _){let t=e.geometry;if(e instanceof _e||e instanceof ve||t.isInstancedBufferGeometry)return null;if(e instanceof S){let i=new S(r(t),M,0);i.instanceMatrix=e.instanceMatrix,i.count=e.count,n=i}else n=new _(r(t),M)}else if(e.isSprite||e.isPoints||e.isLine||e.isLight)return null;else n=new me;n.name=e.name,n.visible=e.visible,n.layers.mask=e.layers.mask,n.frustumCulled=e.frustumCulled,n.position.copy(e.position),n.rotation.copy(e.rotation),n.scale.copy(e.scale),n.matrixAutoUpdate=e.matrixAutoUpdate,e.matrixAutoUpdate||n.matrix.copy(e.matrix),t.set(e,n);for(let t of e.children){let e=i(t);if(!e)return null;n.add(e)}return n},a=i(e);return a&&{root:a,of:e=>t.get(e)}}function et(e){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new le,r=new le,i=new he,a=new x,o=[],s=[],c=[],l=(e,t)=>{let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),l=o.length/3;if(!n||!r)return;i.getNormalMatrix(t);for(let e=0;e<n.count;e++)o.push(...a.fromBufferAttribute(n,e).applyMatrix4(t).toArray()),s.push(...a.fromBufferAttribute(r,e).applyMatrix3(i).normalize().toArray());let u=e.index?.count??n.count,d=e.drawRange.start,f=Math.min(u,d+e.drawRange.count),p=t.determinant()<0;for(let t=d;t+2<f;t+=3)for(let n of p?[0,2,1]:[0,1,2])c.push(l+(e.index?e.index.getX(t+n):t+n))},u=i=>{if(!(i!==e&&!i.visible||i instanceof _&&i.material===M)){if(i instanceof _){if(n.multiplyMatrices(t,i.matrixWorld),i instanceof S)for(let e=0;e<i.count;e++)i.getMatrixAt(e,r),l(i.geometry,r.premultiply(n));else l(i.geometry,n)}i.children.forEach(u)}};u(e);let d=new ue;return d.setAttribute(`position`,new ae(o,3)),d.setAttribute(`normal`,new ae(s,3)),d.setIndex(c),d}var tt={MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshBasicMaterial:`basic`,MeshToonMaterial:`toon`,MeshMatcapMaterial:`matcap`},nt=4,N=16,P={float:1,vec2:2,vec3:3,vec4:4},rt=[{name:`diffuse`,type:`vec3`,at:0,props:[`color`]},{name:`opacity`,type:`float`,at:3,props:[`opacity`]},{name:`emissive`,type:`vec3`,at:4,props:[`emissive`,`emissiveIntensity`]},{name:`roughness`,type:`float`,at:7,props:[`roughness`]},{name:`metalness`,type:`float`,at:8,props:[`metalness`]}],it=e=>`roughness`in e||`metalness`in e?9:7,at=/\b(?:modelMatrix|modelViewMatrix|normalMatrix)\b|gl_Position/g,ot=/\bnormalMatrix\s*\*\s*position\b/g,st=`normalMatrix * ( rigShear ? transpose( inverse( bm ) ) * position : bm * ( position / vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) ) ) )`,ct=n(`uFoot`),lt=`
        vec3 turned = normal;
        #ifdef USE_INSTANCING
          turned = mat3(instanceMatrix) * turned;
        #endif
        #ifdef USE_BATCHING
          turned = transpose(inverse(mat3(batchingMatrix))) * turned;
        #endif
        turned = normalize(normalMatrix * turned);`,ut=`
        vec4 stands = vec4(position, 1.);
        #ifdef USE_BATCHING
          stands = batchingMatrix * stands;
        #endif
        stands = modelMatrix * stands;`,dt=new WeakSet,F=e=>(dt.add(e),e),I=e=>e.replace(ct,``).replace(`
        vec3 turned = normal;
        #ifdef USE_INSTANCING
          turned = mat3(instanceMatrix) * turned;
        #endif
        #ifdef USE_BATCHING
          turned = transpose(inverse(mat3(batchingMatrix))) * turned;
        #endif
        turned = normalize(normalMatrix * turned);`,``).replace(`
        vec4 stands = vec4(position, 1.);
        #ifdef USE_BATCHING
          stands = batchingMatrix * stands;
        #endif
        stands = modelMatrix * stands;`,``).match(at)?.length??0,ft=`#include <defaultnormal_vertex>`,pt=`#include <lights_pars_begin>`,mt=`uniform bool receiveShadow;`,L=/void\s+main\s*\(\s*(?:void)?\s*\)\s*\{/,ht=/transformedNormal \/= vec3\([^;]*\);\s*transformedNormal = bm \* transformedNormal;/,gt=()=>e.defaultnormal_vertex.replace(ht,e=>`if ( rigShear ) transformedNormal = transpose( inverse( bm ) ) * transformedNormal;\n\telse { ${e} }`),_t=new Map;function R(e,t=`uniform`){let n=new Map;for(let[,r,i]of e.matchAll(RegExp(`\\b${t}\\s+(?:(?:lowp|mediump|highp)\\s+)?(\\w+)\\s+([^;]+);`,`g`)))for(let e of i.split(`,`))n.set(e.trim(),r);return n}function vt(n,r,i){let a=`${n}\n${r}\n${i}`,o=_t.get(a);if(!o){let s=t[n],c=[...R(r,`attribute`)].map(([e,t])=>({name:e,size:P[t]})),l=r.includes(ft)&&ht.test(e.defaultnormal_vertex),u=l&&n!==`basic`?r.replace(ot,(e,t)=>t>r.indexOf(ft)?``:e):r;for(let e of[`uv`,`uv1`,`uv2`,`uv3`])RegExp(`\\b${e}\\b`).test(r)&&c.push({name:e,size:2});_t.set(a,o={vertex:R(r),fragment:R(i),attributes:c,fits:I(u)===I(s.vertexShader)&&I(i)===I(s.fragmentShader)&&L.test(r)&&L.test(i)&&c.every(e=>e.size>0)&&!/\[/.test(c.map(e=>e.name).join())&&(!i.includes(pt)||e.lights_pars_begin.includes(mt)),shears:l})}return o}function yt(e,t){return e.replace(/\buniform\s+((?:(?:lowp|mediump|highp)\s+)?\w+)\s+([^;]+);/g,(e,n,r)=>{let i=r.split(`,`).map(e=>e.trim()),a=i.filter(e=>t.has(e)),o=i.filter(e=>!t.has(e));return a.length?`${n} ${a.join(`, `)};${o.length?` uniform ${n} ${o.join(`, `)};`:``}`:e})}var bt=new WeakMap,xt=1;function St(e){let t=bt.get(e);return t||bt.set(e,t=xt++),t}function z(e){if(e==null)return``;if(typeof e!=`object`&&typeof e!=`function`)return String(e);let t=e;return t.isColor?`${t.r},${t.g},${t.b}`:t.isVector2?`${t.x},${t.y}`:t.isEuler?`${t.x},${t.y},${t.z}`:Array.isArray(e)?`[${e.map(z).join(`;`)}]`:`${St(e)}`}var Ct=new Set([`uuid`,`name`,`version`,`userData`,`_listeners`,`onBeforeCompile`,`customProgramCacheKey`,`defines`,`visible`,`transparent`]),wt=new Set([`uniforms`,`onBeforeRender`,...rt.flatMap(e=>e.props)]);function Tt(e){let t=e=>e?.constructor===Object?JSON.stringify(e):z(e),n=[e.type,e.customProgramCacheKey(),JSON.stringify(e.defines??null),String(e.transparent)];for(let r of Object.keys(e))!Ct.has(r)&&!wt.has(r)&&n.push(`${r}=${t(e[r])}`);return n.join(`|`)}function Et(e,t){if(e===`float`)return typeof t==`number`;let n=t;return e in P&&typeof n==`object`&&!!n&&(typeof n.x==`number`||e===`vec3`&&typeof n.r==`number`)}function Dt(e,n){let{vertexShader:r,fragmentShader:i}=t[n],a={vertexShader:r,fragmentShader:i,uniforms:{},defines:{}};return e.onBeforeCompile(a,void 0),a}function B(e){let t=tt[e.type],n=e;if(!t||!e.visible||e.transparent&&e.side===2&&!e.forceSinglePass||e.transmission>0||e.alphaTest>0||e.alphaToCoverage||n.alphaMap||n.displacementMap||e.clippingPlanes?.length||n.wireframe||e.onBeforeRender!==te.prototype.onBeforeRender)return null;let r=e.onBeforeCompile!==te.prototype.onBeforeCompile,i,a;try{i=Dt(e,t),a=r?Dt(e,t):i}catch{return null}let{vertex:o,fragment:s,attributes:c,fits:l,shears:u}=vt(t,i.vertexShader,i.fragmentShader);if(!l)return null;let d=rt.filter(t=>s.get(t.name)===t.type&&t.props.every(t=>t in e)),f=new Set(d.flatMap(e=>e.props)),p=[],m=[],h=it(e);for(let e of Object.keys(i.uniforms).sort()){let t=i.uniforms[e],n=s.get(e)??o.get(e)??``;dt.has(t)?m.push(`${e}=common ${St(t)}`):Et(n,t.value)&&h+P[n]<=N?(p.push({name:e,type:n,at:h,holder:t}),h+=P[n]):m.push(`${e}=${a.uniforms[e]===t?`${St(t)}`:z(t.value)}`)}let ee=[],ne=!1;for(let t of Object.keys(e).sort())n[t]?.isTexture&&(ne=!0),!Ct.has(t)&&!f.has(t)&&ee.push(`${t}=${z(n[t])}`);return{key:[e.type,...e.transparent?[`through`]:[],e.customProgramCacheKey(),JSON.stringify(e.defines??{}),p.map(e=>`${e.name}:${e.type}`).join(),d.map(e=>e.name).join(),...m,...ee].join(`|`),extras:p,own:d.map(e=>e.name),shears:u,rare:i.vertexShader.includes(lt),through:e.transparent,attributes:ne?[...new Map([...[`uv`,`uv1`,`uv2`,`uv3`].map(e=>({name:e,size:2})),...c].map(e=>[e.name,e])).values()]:c}}function Ot({type:e,at:t}){let n=Array.from({length:P[e]},(e,n)=>`rig${t+n>>2}.${`xyzw`[t+n&3]}`);return e===`float`?n[0]:`${e}( ${n.join(`, `)} )`}function kt(e,t){return[...new Set(e.flatMap(e=>Array.from({length:P[e.type]},(t,n)=>e.at+n>>2)))].sort().map(e=>`\n\tvec4 rig${e} = texelFetch( rigRows, ivec2( ${e}, ${t} ), 0 );`).join(``)+e.map(e=>`\n\t${e.name} = ${Ot(e)};`).join(``)}function At(t,n){let r=R(t.vertexShader),i=R(t.fragmentShader),a=n.extras.filter(e=>r.has(e.name)),o=[...rt.filter(e=>n.own.includes(e.name)),...n.extras.filter(e=>i.has(e.name))],s=t.fragmentShader.includes(pt);t.vertexShader=`uniform highp sampler2D rigParts;\n${a.length?`uniform highp sampler2D rigRows;
`:``}varying float vRigPart;\nbool rigShear;\n`+yt(t.vertexShader,new Set(a.map(e=>e.name))).replace(ft,gt).replace(ot,st).replace(L,e=>`${e}
	int rigId = int( getIndirectIndex( gl_DrawID ) ), rigSize = textureSize( rigParts, 0 ).x;
	vec2 rigPart = texelFetch( rigParts, ivec2( rigId % rigSize, rigId / rigSize ), 0 ).xy;
	vRigPart = rigPart.x;
	rigShear = rigPart.y > .5;${kt(a,`int( rigPart.x ) >> 1`)}
`),t.fragmentShader=`uniform highp sampler2D rigRows;
varying float vRigPart;
`+yt(t.fragmentShader,new Set(o.map(e=>e.name))).replace(pt,()=>e.lights_pars_begin.replace(mt,`bool receiveShadow;`)).replace(L,e=>`${e}
	int rigPart = int( vRigPart + .5 );${s?`
	receiveShadow = ( rigPart & 1 ) == 1;`:``}${kt(o,`rigPart >> 1`)}
`)}var jt=0;function Mt(e,t,n,r){let i=Object.assign(Object.create(e),e,{_listeners:void 0,uuid:ge.generateUUID(),userData:{},version:0});return Object.defineProperty(i,"id",{value:1-1/(2+jt++)}),i.onBeforeCompile=(i,a)=>{e.onBeforeCompile(i,a),i.uniforms.rigRows=n,i.uniforms.rigParts=r,At(i,t)},i.customProgramCacheKey=()=>`${e.customProgramCacheKey()}|rig-rows|${t.own.join()}|${t.extras.map(e=>e.name).join()}`,i}var Nt=(e,t)=>2*e+ +!!t,Pt=60,Ft=3,V=e=>e.visible?e.transparent?2:1:0,It=class{holder;uses=new Map;rested=[];restless=[];free=[];rows=0;data;dirty=!1;frame=0;constructor(){this.holder={value:Lt(128)},this.data=this.holder.value.image.data}take(e){let t=this.uses.get(e);if(!t){if(this.uses.set(e,t={material:e,plan:B(e),row:this.free.pop()??this.rows++,users:0,version:e.version,side:e.side,seen:V(e),calm:0}),this.rows*N>this.data.length){let e=this.holder.value;this.holder.value=Lt(2*e.image.height),this.data=this.holder.value.image.data,this.data.set(e.image.data),e.dispose()}this.restless.push(t),this.write(t),this.flush()}return t.users++,t}drop(e){--e.users||(this.free.push(e.row),this.uses.delete(e.material),this.rested[e.row]===e&&(this.rested[e.row]=void 0))}refresh(e,t=!1){let{restless:n,rested:r}=this,i=0;for(let t=0;t<n.length;t++){let a=n[t];a.users&&(this.look(a,e),a.calm<Pt?n[i++]=a:r[a.row]=a)}n.length=i;let a=t?Ft:1;for(let t=this.frame++%a;t<r.length;t+=a){let i=r[t];i&&(this.look(i,e),i.calm<Pt&&i.users&&(r[t]=void 0,n.push(i)))}this.flush()}look(e,t){let n=e.material;if(e.calm++,n.version!==e.version||n.side!==e.side||V(n)!==e.seen){e.version=n.version,e.side=n.side,e.seen=V(n),e.calm=0;let r=e.plan?.key;e.plan=B(n),e.plan?.key!==r&&t(e)}e.plan&&this.write(e)}write(e){let t=e.material,n=e.row*N,r=this.data,{color:i,emissive:a}=t,{fround:o}=Math,s=!0;if(i){let e=o(i.r),t=o(i.g),a=o(i.b);(r[n]!==e||r[n+1]!==t||r[n+2]!==a)&&(r[n]=e,r[n+1]=t,r[n+2]=a,s=!1)}let c=o(t.opacity);if(r[n+3]!==c&&(r[n+3]=c,s=!1),a){let e=t.emissiveIntensity,i=o(a.r*e),c=o(a.g*e),l=o(a.b*e);(r[n+4]!==i||r[n+5]!==c||r[n+6]!==l)&&(r[n+4]=i,r[n+5]=c,r[n+6]=l,s=!1)}if(t.roughness!==void 0){let e=o(t.roughness);r[n+7]!==e&&(r[n+7]=e,s=!1)}if(t.metalness!==void 0){let e=o(t.metalness);r[n+8]!==e&&(r[n+8]=e,s=!1)}let l=e.plan?.extras;if(l)for(let e=0;e<l.length;e++){let{type:t,at:i,holder:a}=l[e],c=n+i;if(t===`float`){let e=o(a.value);r[c]!==e&&(r[c]=e,s=!1);continue}let u=a.value,d=o(u.isColor?u.r:u.x),f=o(u.isColor?u.g:u.y);if((r[c]!==d||r[c+1]!==f)&&(r[c]=d,r[c+1]=f,s=!1),t===`vec2`)continue;let p=o(u.isColor?u.b:u.z);if(r[c+2]!==p&&(r[c+2]=p,s=!1),t!==`vec4`||u.isColor)continue;let m=o(u.w);r[c+3]!==m&&(r[c+3]=m,s=!1)}s||(this.dirty=!0,e.calm=0)}flush(){this.dirty&&(this.holder.value.needsUpdate=!0),this.dirty=!1}get size(){return this.uses.size}};function Lt(e){let t=new ce(new Float32Array(N*e),nt,e,ne,oe);return t.name=`Rig paints`,t.needsUpdate=!0,t}var Rt=`
uniform vec4 buildBody[8]; // world centre X, foot Y, centre Z, width
uniform vec4 buildWave[8]; // height, delivered front, local light, motion
`,zt=`
// mvPosition already includes instancing, mirroring and the batched part transform.
vec3 buildWorld = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
int siteIndex = int(buildSlot + .5);
vec4 bodyAt = buildBody[siteIndex], waveAt = buildWave[siteIndex];
vBuildPoint = (buildWorld - bodyAt.xyz) / max(vec3(bodyAt.w, waveAt.x, bodyAt.w),vec3(.001));
vBuildWave = waveAt.yzw;
`,Bt=Rt+`
uniform float buildSlot;
varying vec3 vBuildPoint;
varying vec3 vBuildWave;
`,Vt=`
varying vec3 vBuildPoint;
varying vec3 vBuildWave;
uniform vec4 buildGrid;
int buildRank(ivec2 p) {
  ivec2 b = p & ivec2(1);
  return 2 * (b.x ^ b.y) + b.y;
}
// Exactly menu/glass/pixels.ts order(x,y). First subdivision of the table is the low bit.
float buildOrder(ivec2 p) {
  return (float(16*buildRank(p) + 4*buildRank(p>>1) + buildRank(p>>2)) + .5) / 64.;
}
`,Ht=`{
  vec3 q = vBuildPoint;
  float p = vBuildWave.x;
  float a = q.y + .061*sin(8.6*q.x + 3.1*q.z) + .019*sin(19.*q.x - 7.*q.z) - p;
  ivec2 at = ivec2(floor((gl_FragCoord.xy - buildGrid.xy) * vec2(buildGrid.z,-buildGrid.w)));
  if (buildOrder(at) > smoothstep(-.043,.037,-a)) {
    float crest = exp(-510.*(a-.015)*(a-.015));
    float tail = exp(-205.*(a-.086)*(a-.086));
    float edge = 1.-clamp(abs(dot(normal, normalize(vViewPosition))),0.,1.);
    float facet = clamp(.19+.59*dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722))+.23*edge*edge,0.,1.);
    float wave = .5+.5*sin(q.y*15.+.8*sin(q.x*9.+q.z*3.)-p*8.);
    float cut = buildOrder(at+ivec2(3,5));
    float ink = buildOrder(at+ivec2(0,2));
    float band = min(1.,crest+.33*tail);
    float hot = crest * vBuildWave.y;
    float lit = clamp(.31+.42*facet+.09*wave+.14*tail,.32,.84);
    // The brightest front survives even where the shell's cutout would have fallen.
    bool core = hot>.38 && ink<.56;
    if (!core && cut>mix(.51+.19*facet+.06*wave,.96,band)) discard;
    vec3 cobalt = mix(vec3(.003,.021,.28),vec3(.006,.099,1.13),.18+.82*facet);
    vec3 cyan = mix(vec3(.003,.26,1.50),vec3(.008,1.11,2.12),.07+.93*facet);
    vec3 white = vec3(1.12,1.96,2.46);
    vec3 projected = ink < lit*.19 ? white : (ink < lit ? cyan : cobalt);
    if (core) projected = mix(cyan,white,.43+.57*hot);
    else if (ink<lit) projected += vec3(.13,.56,.71) * hot;
    gl_FragColor.rgb = projected * (.73+.27*vBuildWave.y);
  }
}`,Ut=Rt+`
attribute vec2 buildPart;
uniform vec2 buildCells;
varying vec2 vLocal;
varying vec3 vMode;
void main() {
  int i = int(buildPart.x);
  float part = buildPart.y + 1.;
  vec4 body = buildBody[i], wave = buildWave[i];
  vec3 world = body.xyz;
  float radius = clamp(body.w*.5,.42,3.55);
  vec2 q = position.xy * 2.;
  vLocal = q;
  float arc = wave.y;
  {
    bool mote = part>2.5;
    float n = part-3.;
    float life = fract(arc*4.35+n*.173+float(i)*.081);
    float theta = n*2.399963+arc*.61;
    world.y += wave.x*(arc+.022);
    vec4 eye = viewMatrix * vec4(world,1.);
    if (mote) {
      world.xz += vec2(cos(theta),sin(theta))*radius*(.86+.98*(1.-life));
      world.y += (.14+.62*(1.-life))*min(wave.x,2.);
      vec4 clip = projectionMatrix * viewMatrix * vec4(world,1.);
      float cells = n<.5 || n>4.5 ? 2. : 1.;
      // Top-left UI grid in actual viewport pixels. Preserve true clip-space depth.
      vec2 centre = (.5+.5*vec2(1.,-1.)*clip.xy/clip.w)*buildCells;
      centre = floor(centre)+vec2(cells==1. ? .5 : 0.);
      vec2 pixel = centre + vec2(q.x,-q.y)*(cells*1.72); // Keep the front face after the Y flip.
      clip.xy = (pixel/buildCells*2.-1.) * vec2(1.,-1.) * clip.w;
      gl_Position = clip;
      vMode = vec3(2.,sin(3.14159265*life)*wave.w,0.);
    } else {
      // A pair of short glints rides the wave on the camera-facing side.
      float side = part<1.5 ? -1. : 1.;
      eye.xy += vec2(side*radius*.57,wave.x*.037*sin(arc*13.+part));
      eye.z += radius*.78;
      eye.xy += q*clamp(radius*.51,.32,.96);
      gl_Position = projectionMatrix*eye;
      vMode = vec3(1.,wave.z*(.52+wave.w*.32*sin(arc*21.+part*3.)),side);
    }
  }
}
`,Wt=`
varying vec2 vLocal;
varying vec3 vMode;
void main() {
  vec2 q = vLocal;
  float r = dot(q,q);
  vec3 c;
  if (vMode.x < 1.5) {
    float glint = exp(-9.*q.x*q.x-105.*q.y*q.y);
    c = vec3(.007,.47,1.14)*exp(-5.4*r) + vec3(1.16,1.87,2.26)*(exp(-51.*r)+.17*glint);
  } else {
    float square = 1.-step(.5/1.72,max(abs(q.x),abs(q.y)));
    c = vec3(.77,2.06,2.46)*square + vec3(.007,.28,.61)*exp(-4.5*r);
  }
  gl_FragColor = vec4(c*vMode.y,0.);
}
`,Gt=`
// Only a working, projected site sets bit 16 beside the build flag. Keep
// the reticle ink, shelf nibble and every other status independent.
    if(code>=144.) {
      float spill=1.-smoothstep(.26,.84,length(v));
      lit+=vec3(.003,.149,.432)*spill*spill*(1.-line);
    }`;function Kt(e){let t=new URLSearchParams(e).getAll(`constructionLight`);return t.length===0||t.length===1&&t[0]===`1`}var qt=typeof location<`u`&&Kt(location.search);function Jt(e){return!!e.site&&!e.waterTower&&!e.joint&&e.kind!==`water`&&e.kind!==`connector`&&e.kind!==`belt`&&e.kind!==`wall`&&e.kind!==`platform`&&e.kind!==`hq`}function Yt(e){return Jt(e)&&e.root.visible&&e.progress<1}function Xt(e,t){if(!(e instanceof _)||e instanceof _e||e instanceof S||e instanceof ve||!e.geometry.attributes.position)return!1;let n=e.material;return n instanceof de&&n!==t.lamp.material&&!n.transparent&&n.visible&&!n.alphaTest&&!n.wireframe&&n.depthWrite}var Zt=`/construction-light/`;function Qt(e){for(let t of e.info.programs??[])t.cacheKey.includes(Zt)&&(t.getUniforms(),t.getAttributes())}function $t(e,t,n,r,i){let a=r/1.2*3.5;return e.set(i.x,i.y+i.w,t/(a*i.z),n/(a*i.w))}var en=()=>Array.from({length:8},()=>new y(0,0,0,0)),H=`#include <project_vertex>`,tn=`#include <tonemapping_fragment>`,nn=class{landed=new WeakSet;active=new Map;free=Array.from({length:8},(e,t)=>7-t);body=en();wave=en();grid=new y(0,1,1,1);cells=new fe(1,1);uniforms={buildGrid:F({value:this.grid}),buildBody:F({value:this.body}),buildWave:F({value:this.wave})};bounds=new ie;part=new ie;centre=new x;vp=new y;glow;pieces;constructor(e){let t=new b(1,1),n=new se;n.setIndex(t.index),n.setAttribute(`position`,t.getAttribute(`position`)),this.pieces=new v(new Float32Array(128),2).setUsage(re),n.setAttribute(`buildPart`,this.pieces),n.instanceCount=0;let r=new C({uniforms:{...this.uniforms,buildCells:{value:this.cells}},vertexShader:Ut,fragmentShader:Wt,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201});r.customProgramCacheKey=()=>Zt+`glow`,this.glow=new _(n,r),this.glow.name=`Construction spill`,this.glow.visible=!1,this.glow.frustumCulled=!1,this.glow.renderOrder=2,this.glow.raycast=()=>{},e.add(this.glow)}get size(){return this.active.size}viewport(e){if(!this.active.size)return;let t=e,n=e.getRenderTarget(),r=t.getCurrentViewport?.(this.vp)??n?.viewport??this.vp.set(0,0,e.domElement.width,e.domElement.height);if(r.z<=0||r.w<=0)return;let i=parseFloat(document.documentElement.style.getPropertyValue(`--k`))||1.2;$t(this.grid,innerWidth,innerHeight,i,r),this.cells.set(r.z*this.grid.z,r.w*this.grid.w)}coat(e,t){let n=e.clone(),r={value:t},i=this.uniforms;return n.customProgramCacheKey=()=>e.customProgramCacheKey()+`/construction-light/solid`,n.onBeforeCompile=(t,n)=>{e.onBeforeCompile(t,n),t.vertexShader.includes(H)&&t.fragmentShader.includes(tn)&&(Object.assign(t.uniforms,i,{buildSlot:r}),t.vertexShader=Bt+t.vertexShader.replace(H,H+`
`+zt),t.fragmentShader=Vt+t.fragmentShader.replace(tn,Ht+`
#include <tonemapping_fragment>`))},n}warmed=new Set;rehearse(e,t,n){if(!Jt(e))return;let r=new me,i=new me,a=new Map,o=new Map,s=(e,t)=>{let o=e.geometry,s=a.get(t);if(!s){let e=this.coat(t,0),r=n?B(e):null;s=Tt(e)+`|`+(r?r.own.join()+`:`+r.extras.map(e=>e.name).join():`loose`),e.dispose(),a.set(t,s)}let c=o.attributes,l=[s,!!c.normal,!!c.tangent,c.color?.itemSize,e.castShadow,Object.values(o.morphAttributes).map(e=>e?.length).join()].join(`|`);if(this.warmed.has(l))return;this.warmed.add(l);let u=new _(o,this.coat(t,0));u.castShadow=e.castShadow,u.receiveShadow=e.receiveShadow,u.renderOrder=e.renderOrder,r.add(u),n&&i.add(u.clone(!1))};e.assembly.traverse(t=>{if(!Xt(t,e))return;let n=t.material;if(s(t,n),n.emissiveIntensity>0&&n.emissive.getHex()){let e=o.get(n);e||o.set(n,e=n.clone()),s(t,e)}}),r.children.length&&t.add(r),n&&i.children.length&&(t.add(i),n.add(i,e.kind))}enter(e,t){let n=this.free.pop();if(n===void 0)return;let r=new Map,i=[],a=e.assembly.scale.y;e.assembly.scale.y=1,e.root.updateWorldMatrix(!0,!0);let o=this.bounds.makeEmpty();if(e.assembly.traverse(t=>{if(!Xt(t,e))return;let a=t.material,s=r.get(a);s||(s=this.coat(a,n),r.set(a,s)),i.push({mesh:t,original:a,temporary:s}),t.geometry.boundingBox||t.geometry.computeBoundingBox(),t.visible&&t.geometry.boundingBox&&o.union(this.part.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld))}),o.isEmpty()||o.max.y-o.min.y<.12){for(let e of r.values())e.dispose();this.free.push(n),e.assembly.scale.y=a;return}for(let{mesh:e,temporary:t}of i)e.material=t;let s=o.getCenter(this.centre),c=e.root.matrixWorld.elements,l=Math.max(.45,o.max.x-o.min.x,o.max.z-o.min.z);this.body[n].set(s.x,o.min.y,s.z,l),this.wave[n].set(o.max.y-o.min.y,Math.min(e.shownProgress,e.progress),0,0);let u={index:n,samples:i,paints:new Set(r.values()),seen:!0,dx:s.x-c[12],dz:s.z-c[14],foot:o.min.y-c[13]};return this.active.set(e,u),t?.measure(e.root),u}begin(){for(let e of this.active.values())e.seen=!1}show(e,t,n,r,i){if(!Yt(e))return this.active.size&&this.active.has(e)&&(e.progress>=1&&this.landed.add(e),this.drop(e,r)),!1;if(this.landed.delete(e),i){let t=this.centre.copy(e.root.position);if(e.root.parent&&t.applyMatrix4(e.root.parent.matrixWorld),t.y+=.5*e.site.height,t.project(i),Math.abs(t.x)>1.28||Math.abs(t.y)>1.35||Math.abs(t.z)>1)return!1}let a=this.active.get(e)??this.enter(e,r);if(!a)return!1;a.seen=!0;let o=this.wave[a.index],s=this.body[a.index],c=e.root.matrixWorld.elements;s.x=c[12]+a.dx,s.y=c[13]+a.foot,s.z=c[14]+a.dz;let l=e.stall===`none`&&e.online;if(!n&&l&&!e.danger)return t&&(o.w=0),!0;let u=Math.max(0,Math.min(e.shownProgress,e.progress));(l||u<o.y)&&(o.y=u);let d=Math.min(1,o.y*16,(1-o.y)*14);return o.z=l&&!e.danger?d:0,o.w=t?0:o.z,!0}handingOver(e,t){return this.landed.has(e)?e.shownProgress<.999||t>.04||(this.landed.delete(e),!1):!1}end(e){let t=0,n=!1;for(let[r,i]of this.active){if(!i.seen){this.drop(r,e);continue}let a=this.wave[i.index];if(!(a.z<=0))for(let e=0;e<(a.w>0?8:2);e++,t++)(this.pieces.getX(t)!==i.index||this.pieces.getY(t)!==e)&&(this.pieces.setXY(t,i.index,e),n=!0)}n&&(this.pieces.needsUpdate=!0),this.glow.geometry.instanceCount=t,this.glow.visible=t>0}drop(e,t){let n=this.active.get(e);if(n){for(let{mesh:e,original:t,temporary:r}of n.samples)e.material===r&&(e.material=t);for(let e of n.paints)e.dispose();this.active.delete(e),this.free.push(n.index),this.wave[n.index].set(0,0,0,0),t?.measure(e.root)}}dispose(e){for(let t of this.active.keys())this.drop(t,e);this.glow.removeFromParent(),this.glow.geometry.dispose(),this.glow.material.dispose()}},rn=!!Le.sculpt?.voxels,U=new Float64Array(E).fill(1/0),an=new Uint8Array(E);function on(e){if(U[e]===1/0){let t=T(e),n=O(e);U[e]=Oe(`turret`,t,n)?.base??NaN,an[e]=Pe(t,n)===void 0?0:1}return U[e]}var sn=1,cn=2,W=3,ln=class{tiles;known=new Uint8Array(E);all;kind;rotation;offX;offZ;cols;rows;constructor(e,t){this.kind=e,this.rotation=t;let n=A(e),r=je(e,t),i=Ne(e);this.offX=i||n&&t%2==1||r&&r.w%2==0?1:0,this.offZ=i||n&&t%2==0||r&&r.d%2==0?1:0;let a=Math.floor(w/2)*D+Math.floor(D/2),o=T(a),s=O(a),c=ke(e,o-this.offX,s-this.offZ,t),l=c.map(e=>Math.round((e.x-o)/2)),u=c.map(e=>Math.round((e.z-s)/2));this.tiles=c.map((e,t)=>u[t]*D+l[t]),this.cols=[Math.min(...l),Math.max(...l)],this.rows=[Math.min(...u),Math.max(...u)],this.raised()}at(e){return this.known[e]||(this.known[e]=this.look(e))}everywhere(){if(!this.all){let e=[];for(let t=0;t<E;t++)this.at(t)!==W&&e.push(t);this.all=Int32Array.from(e)}return this.all}inside(e){let{x:t,z:n}=e,r=e.radius*2,i=[],a=Math.max(0,Math.floor((t-r)/2)),o=Math.min(D-1,Math.floor((t+r)/2)),s=Math.max(0,Math.floor((n-r)/2)),c=Math.min(w-1,Math.floor((n+r)/2));for(let t=s;t<=c;t++)e:for(let n=t*D+a;n<=t*D+o;n++)if(this.known[n]!==W){for(let t of this.tiles)if(!Ae(e,T(n+t),O(n+t)))continue e;this.at(n)!==W&&i.push(n)}return i}forget(e){this.all=void 0;for(let{col:t,row:n}of e)for(let e of this.tiles)for(let r=n-1;r<=n+1;r++)for(let n=t-1;n<=t+1;n++)this.known[r*D+n-e]=0;this.raised()}raised(){for(let{col:e,row:t}of Fe())for(let n of this.tiles){let r=t*D+e-n;r>=0&&r<E&&(this.known[r]=this.ask(r))}}look(e){let t=e%D,n=Math.floor(e/D),{tiles:r,cols:i,rows:a,kind:o,rotation:s}=this;if(t+i[0]<0||t+i[1]>=D||n+a[0]<0||n+a[1]>=w)return W;if(!rn)return this.ask(e);let c=T(e)-this.offX,l=O(e)-this.offZ,u=r.length===1,d=NaN,f=!1;for(let t of r){let n=on(e+t);if(an[e+t]&&!u)f=!0;else if(n!==n||d===d&&n!==d)return W;else d=n}return f||!u&&Pe(c,l)!==void 0?this.ask(e):Ee(o,c,l,s)?sn:W}ask(e){let t=Oe(this.kind,T(e)-this.offX,O(e)-this.offZ,this.rotation);return t?t.high-t.low>.045?cn:sn:W}},un=new Map,dn=Ie,fn=Fe();function pn(e,t){if(dn!==Ie){dn=Ie;let e=[...fn,...fn=Fe()];for(let{col:t,row:n}of e)U[n*D+t]=1/0;for(let t of un.values())t.forget(e)}let n=e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||A(e)||Me(e)?t%2:0,r=e+`:`+n,i=un.get(r);return i||un.set(r,i=new ln(e,n)),i}function mn({depth:e,w:t,spacing:n}){let r=new Int8Array(E).fill(-1),i=Int32Array.from({length:t},(e,t)=>Math.floor((t+.5)*n/2));for(let a=0,o=0;o<e.length;a++){let s=Math.floor((a+.5)*n/2)*D;for(let n=0;n<t;n++,o++)e[o]>0&&(r[s+i[n]]=0)}for(let e=0,t=0;e<w;e++)for(let n=0;n<D;n++,t++)if(!r[t])for(let t=Math.max(0,e-1);t<=Math.min(w-1,e+1);t++)for(let e=Math.max(0,n-1);e<=Math.min(D-1,n+1);e++)r[t*D+e]===-1&&(r[t*D+e]=2);for(let e=0;e<E;e++)r[e]===2&&(r[e]=0);return r}function hn(e,t,n,r,i,a=new Int8Array(E)){let o=pn(e,t),{tiles:s}=o,c=new Uint8Array(E);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<D*2&&t.z<w*2&&(c[k(t.x,t.z)]=1);for(let{x:e,z:t}of ye())for(let n=-2;n<=2;n+=2)for(let r=-2;r<=2;r+=2){let i=k(e+r,t+n);Se(T(i),O(i),.94)&&(c[i]=1)}let l=be();e===`uplink`&&c.fill(1);for(let t of l){let n=(e,t,n)=>{for(let r=-t;r<=t;r+=2)for(let i=-t;i<=t;i+=2)c[k(e.x+i,e.z+r)]=n};for(let e of t.homes)for(let t of Ce(e))n(t,0,1);for(let r of t.pads)e===`uplink`?!t.lost&&r.uplink===null&&n(r,1,0):n(r,1,1)}for(let{x:e,z:t}of xe())c[k(e,t)]=1;if(e===`alternator`){let e=Te().filter(e=>!c[k(e.x+1,e.z+1)]);c.fill(1);for(let t of e)for(let e of[-1,1])for(let n of[-1,1])c[k(t.x+e,t.z+n)]=0}else for(let e of we())c[k(e.x,e.z)]=1;let u=new Uint8Array(E),d=0,f=0;e:for(let e of i&&i.progress<1?o.inside(i):o.everywhere()){for(let t of s){let n=e+t;if(c[n]||(a[n]||=r(T(n),O(n))?1:-1)===1)continue e}let t=o.at(e);u[e]=t,d++,t===cn&&f++}return{field:u,available:d,leveling:f,dots:Ne(e)||e===`heliport`||A(e)||Me(e)}}var G=0,gn={step(){if(!rn)return!1;let e=performance.now()+1.5,t=pn(`turret`,0);do for(let e=Math.min(E,G+32);G<e;)t.at(G++);while(G<E&&performance.now()<e);return G<E}},_n={value:0},vn={value:new fe};function yn(e,t,n=0){let i=t?je(t,n):null;_n.value=e?i?i.w%2?i.d%2?2:4:i.d%2?5:3:e.dots?t===`heliport`?2:A(t??``)?4+n%2:3:1:0;let a=_n.value;vn.value.set(a===3||a===5?.5:0,a===3||a===4?.5:0),e&&r(e.field)}var bn=`
uniform float surveyShape;
uniform vec2 surveySeam;
void paintBuildSurvey(inout vec3 lit, vec3 world, vec2 wide){
  vec2 p=world.xz, at=p+surveySeam, tile=floor(at);
  const vec2 last=vec2(${D-1}.,${w-1}.);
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
`,xn=120,Sn=104;function Cn(e,t){return Number.isFinite(t)&&t>=(e?Sn:xn)}function wn(e,t,n){let r=[],i=new Map,a=(e,t,n)=>JSON.stringify([e,t,n]);for(let o of e){if(o.key===null||!Number.isFinite(o.x)||!Number.isFinite(o.y)){r.push({members:[o]});continue}let e=Math.floor(o.x/t),s=Math.floor(o.y/n),c=-1,l=1/0;for(let u=e-1;u<=e+1;u++)for(let e=s-1;e<=s+1;e++){let s=i.get(a(o.key,u,e));if(s)for(let e of s){let i=r[e].members[0],a=((o.x-i.x)/t)**2+((o.y-i.y)/n)**2;a<=1&&(a<l||a===l&&e<c)&&(c=e,l=a)}}if(c>=0){r[c].members.push(o);continue}let u=a(o.key,e,s),d=i.get(u);d?d.push(r.length):i.set(u,[r.length]),r.push({members:[o]})}return r}var Tn=.67;function En(e,t,n,r,i){return!i&&t===`warn`&&n>=0&&[`dry`,`reactor`,`burner`,`belt`,`full`].includes(e)?e+`
`+r:null}function Dn(e,t){return t<=1?e:e.startsWith(`Dry · `)?t+` dry`+e.slice(3):e+` ×`+t}var On=326,kn=184,An=26,jn=1.18,Mn=e=>JSON.stringify([e.key,e.id]),Nn=e=>e.key!==null&&e.id>=0&&[e.x,e.y,e.worldX,e.worldZ].every(Number.isFinite),Pn=class{previous=new Map;clear(){this.previous.clear()}group(e){let t=[],n=new Map,r=new Map,i=An*jn,a=(e,t,n)=>JSON.stringify([e,t,n]),o=this.previous,s=e.filter(Nn).sort((e,t)=>Number(o.get(Mn(t))===t.id)-Number(o.get(Mn(e))===e.id)||e.id-t.id);for(let n of e)Nn(n)||t.push({members:[n]});for(let e of s){let s=Mn(e),c=o.get(s),l=Math.floor(e.worldX/i),u=Math.floor(e.worldZ/i),d=-1,f=1/0;for(let r=l-1;r<=l+1;r++)for(let i=u-1;i<=u+1;i++)for(let o of n.get(a(e.key,r,i))??[]){let n=t[o].members[0],r=Math.abs(n.x-e.x)/On,i=Math.abs(n.y-e.y)/kn,a=Math.hypot(n.worldX-e.worldX,n.worldZ-e.worldZ)/An,s=c===n.id?jn:1;if(r>s||i>s||a>s)continue;let l=r*r+i*i+a*a-(c===n.id?4:0);(l<f||l===f&&o<d)&&(d=o,f=l)}if(d===-1){d=t.length,t.push({members:[e]});let r=a(e.key,l,u),i=n.get(r);i?i.push(d):n.set(r,[d])}else t[d].members.push(e);r.set(s,t[d].members[0].id)}this.previous=r,t.sort((e,t)=>e.members[0].priority-t.members[0].priority||t.members.length-e.members.length);let c=[],l=[],u=new Set;for(let e of t){let{key:t,priority:n}=e.members[0];n<2||t===null||!u.has(t)?(c.push(e),t!==null&&u.add(t)):l.push(e)}return[...c,...l]}static grounds(e){if(e.length===1)return[e[0]];let t={x:e.reduce((e,t)=>e+t.x,0)/e.length,y:e.reduce((e,t)=>e+t.y,0)/e.length},n=e=>(e.x-t.x)**2+(e.y-t.y)**2;return[t,...[...e].sort((e,t)=>n(e)-n(t))]}},Fn=(e,t,n=0)=>e.left<t.right+n&&e.right>t.left-n&&e.top<t.bottom+n&&e.bottom>t.top-n;function In(e,t,n,r,i,a,o,s,c){let l=a<2?[[0,0]]:[[0,0],[0,-26],[0,26],[0,-52],[0,52],[-38,0],[38,0],[-38,-26],[38,-26],[-38,26],[38,26],[0,-78],[0,78],[-76,0],[76,0]];for(let[u,d]of l){let l=e.y+d,f=Math.min(Math.max(e.x+u-t/2,8),r-8-t),p={left:f,right:f+t,top:l-n,bottom:l};if(!(l<110||l>i-170||o.some(e=>Fn(p,e)))&&!(a===2&&(s.some(e=>Fn(p,e,4))||c&&Fn(p,c,5))))return p}}function Ln(e,t){let n=e.split(` · `,1)[0];return t<=1?n:n===`Dry`?t+` dry`:n+` ×`+t}function Rn(e,t,n,r,i,a){return!r&&!t&&!n&&(e===i||e===a)?String(e):null}var K={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},zn=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:De(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=K.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=K.starved),this.offline||this.dry){let n=this.offline?K.offline:K.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=K.paused:t&&(e.z=K.paused):e.x=K.paused),!e.x&&this.waiting&&(e.x=K.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},q={queued:new g(`#ffc367`),building:new g(`#71f6e1`),powered:new g(`#5ed3b3`),offline:new g(`#abc5e2`),damage:new g(`#ff866a`),starved:new g(`#e3e9f1`)},Bn=new g(`#fff4bf`);function Vn(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var Hn=`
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
`,Un=`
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
    vec3 hue=glyph==${K.starved}.?vec3(.78,.84,.94):
             glyph==${K.offline}.?vec3(.38,.65,1.):
             glyph==${K.dry}.?vec3(.08,.74,.85):vec3(1.,.60,.13);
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
    if(glyph==${K.waiting}.) {
      // The unfilled arcs and three dots are still legible with motion off.
      accent=.11+.89*soft(.134-abs(fract(arc*4.+.5)-.5),aa);
      vec2 dotAt=vec2(abs(p.x)-.132,p.y);
      icon=soft(min(r,length(dotAt))-.044-.008*wide,aa);
    }else if(glyph==${K.paused}.){
      icon=stroke(vec2(abs(p.x),p.y),vec2(.079,-.102),vec2(.079,.102),.046,aa);
    }else if(glyph==${K.dry}.){
      // An empty water feed can still have power. Draw a hollow drop.
      vec2 q=p+vec2(0.,.062);
      float drop=q.y<.065?length(q)-.136:.88*abs(q.x)+.48*q.y-.137;
      icon=soft(abs(drop)-.035,aa);
    }else if(glyph==${K.offline}.){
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
`;function Wn(e){return{dial:{shown:!1,signs:new x,lift:0,raised:!1,delivered:0},height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new zn}}var Gn=Hn.replace(`attribute vec3 signs;`,`attribute vec3 signs; attribute float prominence; flat varying float clarityProminence;`).replace(`glyphs=signs;`,`glyphs=signs; clarityProminence=prominence;`).replace(`top.xy+=scale*vec2(mark.x-.5*count,mark.y+.71+.5*raised);`,`top.xy+=scale*vec2(prominence*(mark.x-.5*count),prominence*(mark.y+.71)+.5*raised);`),Kn=Un.replace(`varying vec2 mark;`,`varying vec2 mark; flat varying float clarityProminence;`).replace(`gl_FragColor=vec4(color,alpha);`,`gl_FragColor=vec4(color,alpha*clarityProminence);`),J=new x,Y=new x;function qn(e,t,n,r){let{lift:i,raised:a}=e.site.dial;J.setFromMatrixPosition(e.root.matrixWorld),Y.copy(J).addScaledVector(Yn.setFromMatrixColumn(e.root.matrixWorld,1).normalize(),i),J.applyMatrix4(t.matrixWorldInverse),Y.applyMatrix4(t.matrixWorldInverse);let o=J.z<-.01&&Y.z<-.01,s=2*Math.max(.01,-Y.z)/t.projectionMatrix.elements[5],c=ge.clamp(1.23,.028*s,.065*s);return Y.x=J.x*Y.z/Math.min(J.z,-.01),Y.y+=c*(.71+.5*Number(a)),Y.applyMatrix4(t.projectionMatrix),{x:(Y.x+1)*n/2,y:(1-Y.y)*r/2,inside:o&&Math.abs(Y.x)<.98&&Math.abs(Y.y)<.98&&Y.z>=-1&&Y.z<=1}}var Jn=64,Yn=new x,X=new x,Xn=class extends _{on=[];clarity;constructor(e=ze(`hud`)){let t=new b(1,1),n=new se;n.setIndex(t.index);for(let e of[`position`,`uv`])n.setAttribute(e,t.attributes[e]);for(let[e,t]of[[`foot`,4],[`head`,4],[`signs`,3]])n.setAttribute(e,new v(new Float32Array(t*Jn),t).setUsage(re));e&&n.setAttribute(`prominence`,new v(new Float32Array(Jn),1).setUsage(re)),n.instanceCount=0,super(n,new C({transparent:!0,depthWrite:!1,vertexShader:e?Gn:Hn,fragmentShader:e?Kn:Un})),this.clarity=e,i.reserve?.(this.material),this.name=`Dials over machines`,this.frustumCulled=!1,this.renderOrder=3}raycast(){}sync(e,t,n){let{on:r,geometry:i}=this,a=t.matrixWorldInverse.elements,o=0;for(let t of e)if(t.site?.dial.shown&&t.root.visible){let e=t.root.matrixWorld.elements,n=r[o++]??={m:t,away:0};n.m=t,n.away=-(a[2]*e[12]+a[6]*e[13]+a[10]*e[14])}r.length=o,r.sort((e,t)=>t.away-e.away);let s=this.clarity&&n&&o>1?new Set:void 0;if(s&&n){let e=[];for(let i=o-1;i>=0;i--){let a=r[i].m,{signs:o,raised:s}=a.site.dial,c=a===n.selected||a===n.hovered||!!a.danger||(a.damageHit??0)>.05||s||!!a.site?.state?.critical,l=Rn(o.x,o.y,o.z,c,K.offline,K.dry);if(l===null)continue;let u=qn(a,t,n.width,n.height);u.inside&&e.push({...u,i,key:l})}for(let t of wn(e,52,40))for(let e of t.members.slice(1))s.add(e.i)}for(let e=0;e<o;e++){Be(i,`signs`,e);let{root:t,site:n}=r[e].m,{signs:a,lift:o,raised:c,delivered:l}=n.dial;X.setFromMatrixPosition(t.matrixWorld),Yn.setFromMatrixColumn(t.matrixWorld,1).normalize(),Z(i.attributes.foot,e,X.x,X.y,X.z,Number(c)),X.addScaledVector(Yn,o),Z(i.attributes.head,e,X.x,X.y,X.z,l),Z(i.attributes.signs,e,a.x,a.y,a.z),this.clarity&&Z(i.attributes.prominence,e,s?.has(e)?Tn:1)}i.instanceCount=o}dispose(){this.geometry.dispose(),this.material.dispose()}};function Z(e,t,...n){let{array:r,itemSize:i}=e;for(let a=0;a<i;a++){let o=Math.fround(n[a]);r[t*i+a]!==o&&(r[t*i+a]=o,e.needsUpdate=!0)}}var Zn={place:q.queued,ready:q.building,damage:q.damage,offline:q.offline,loss:q.damage},Qn=new pe(.68,1.14,40);function $n(e){let t=new C({uniforms:{tint:{value:Zn[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),n=new _(Qn,t);return n.rotation.x=-Math.PI*.5,n}var er={value:1},tr={value:0},nr=e=>{er.value=+e},Q=j.cols+1,$=j.rows+1;function rr(e){let t=e?.pixels??new Uint8Array(Q*$*4),n=new Uint8Array(t.length),r=e?.texture??new ce(t,Q,$);r.generateMipmaps=!1,r.needsUpdate=!0;let i={value:0},a=!1;function o({x:e,y:t,z:r},i,o=!1){let s=Math.floor(e/2),c=Math.floor(r/2);if(s<0||s>=j.cols||c<0||c>=j.rows||t<0)return;let l=4*(c*Q+s),u=i===`damage`?64:i===`offline`?32:i===`building`?128:0,d=1+Math.round(t/(2*Re))+u+(o&&u===128?16:0);n[l]=n[l+4+1]=n[l+Q*4+2]=n[l+(Q+1)*4+3]=d,a=!0}function s(){if(a||i.value){i.value=Number(a);for(let e=0;e<t.length;e++)if(t[e]!==n[e]){t.set(n),r.needsUpdate=!0;break}n.fill(0),a=!1}}return{texture:r,visible:i,stamp:o,finish:s}}var ir=rr(d),ar=F({value:0}),or={value:1},sr={value:new y(0,0,0,0)};function cr(e,t=[]){let n=0,r=or.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3||r===6){let t=r/3*2,a=Math.floor((i.x-e.x)/t)+3,o=Math.floor((i.z-e.z)/t)+3,s=o===-1?a:o===6?6+a:a===-1?12+o:18+o;n|=1<<s;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?sr.value.set(e.x/2,e.y/2,e.z/2,n):sr.value.w=0,n}var lr={value:new y},ur={value:new x(.5,.5,.42)},dr={value:new x},fr={value:new x};function pr(e,t,n,r=!1){if(!e||!t){lr.value.w=0;return}let{hue:i,edge:a}=qe[Je(t)],o=n?n.x/2:.5,s=n?n.z/2:.5;lr.value.set(e.x/2,e.y/2,e.z/2,r?.6:1),ur.value.set(o,s,Math.min(.42,.6*Math.min(o,s)+.12)),dr.value.fromArray(i),fr.value.fromArray(a)}var mr=e=>`
${ee}
${a}
uniform float grid, lensFloorGrid;
${h}
${d?``:`uniform sampler2D siteCorners;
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
  ${d?`// They lie under the plan's tiles (range-ink.ts).
  ivec2 at=clamp(ivec2(k),ivec2(0),ivec2(${Q-1},${$-1}));
  int nth=at.y*${Q}+at.x;
  vec4 codes=floor(texelFetch(planField,ivec2(nth%${D},${w}+nth/${D}),0)*255.+.5);`:`vec4 codes=floor(textureLod(siteCorners,(k+.5)/vec2(${Q}.,${$}.),0.)*255.+.5);`}
  ${e?``:`// Reject a different shelf, even a blade overlapping a lower ledge.
  codes*=step(abs((mod(codes,16.)-1.)*${Re}-shelf),vec4(.03));`}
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
    lit*=1.-bloom*.24;${qt?Gt:``}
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
`;function hr(e,t=!1,n=!1){Object.assign(e.uniforms,{grid:er,lensFloorGrid:tr,harvestField:p,harvestStyle:c,harvestClock:o,harvestVisible:f,claimLook:m,claimShine:l,...s,...d?{}:{siteCorners:{value:ir.texture}},siteVisible:ir.visible,siteClock:ar,siteMint:{value:q.building},siteAmber:{value:q.queued},cursorPad:lr,cursorHalf:ur,cursorHue:dr,cursorEdge:fr,shore:sr,shoreSize:or,siteLost:{value:q.offline},siteDamage:{value:q.damage}}),n&&Object.assign(e.uniforms,{surveyShape:_n,surveySeam:vn});let r=n&&!t?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=mr(n)+(n?bn:``)+e.fragmentShader.replace(r,`
      ${r}
      float shelf=${t?`rootY`:`here.y`};
      vec2 receiver=here.xz;
      ${t?`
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
        if(lensFloorGrid>.001 && shelf>=-.01)paintLensGrid(outgoingLight, receiver, wide, ${t?`1.`:`abs(dot(normal,vec3(viewMatrix[1])))`});
        ${n?`if(surveyShape>.5)paintBuildSurvey(outgoingLight, here, fwidth(here.xz)); if(shelf>=.04)`:``}castFloorLight(outgoingLight, receiver, shelf, wide);
        if(claimLook.x>0.)paintClaim(outgoingLight, receiver, clamp(max(length(receiverX),length(receiverY))*.55,.009,.095), step(-.01,shelf));
        paintRange(outgoingLight, receiver, receiverX, receiverY, step(-.01,shelf));
      }
      #include <opaque_fragment>
    `),i.project?.(e)}export{lt as A,Ze as B,yn as C,qt as D,Qt as E,$e as F,We as H,M as I,qe as L,Nt as M,Tt as N,It as O,Xe as P,et as R,gn as S,nn as T,Ue as U,Ge as V,Ln as _,hr as a,Cn as b,ir as c,Bn as d,q as f,Dn as g,Pn as h,cr as i,Mt as j,ut as k,Xn as l,Wn as m,tr as n,nr as o,$n as p,pr as r,ar as s,er as t,Vn as u,En as v,mn as w,hn as x,In as y,Je as z};