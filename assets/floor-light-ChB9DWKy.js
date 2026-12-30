//# allFunctionsCalledOnLoad
import{n as e,r as t}from"./three.module-Ba7bXTEe.js";import{s as n}from"./goo-look-BdFvHigt.js";import{A as r,M as i,_ as a,a as o,b as s,c,i as l,j as u,k as d,l as f,o as p,r as m,s as h,v as ee}from"./coverage-view-BbMkkpQo.js";import{$n as te,$r as ne,Dt as re,E as ie,Lt as ae,Rt as oe,T as se,U as g,an as ce,ar as _,ft as v,in as le,io as y,ir as ue,j as de,jr as fe,mr as pe,no as me,qi as he,qt as ge,ro as b,rr as _e,sn as x,ta as S,tr as ve,ua as ye,x as be}from"./three.core-DYovrwfO.js";import{O as xe,_ as Se,c as Ce,j as we,m as Te}from"./camps-BodV-XGF.js";import{d as Ee,n as De}from"./vents-DSo7tWvm.js";import{$ as C,Q as w,at as T,et as E,ft as Oe,g as ke,i as Ae,it as D,pt as je,st as O}from"./placement-BetD5RJX.js";import{n as Me,r as Ne}from"./rect-pads-zZjOm6Oz.js";import{a as k,t as Pe}from"./mortar-footprint-5uLRjqjf.js";import{c as Fe}from"./island-contact-CGvN3osu.js";import{L as Ie,R as Le,g as Re,t as A}from"./world-BLW_YpnW.js";import{f as ze}from"./surface-q3IH6K6p.js";import{t as Be}from"./art-pass-BnT88r0_.js";import{_ as Ve}from"./roster-Cm5RPCFT.js";import{t as He}from"./room-CmCkUEw_.js";var Ue=1.7,We=(e=Ue)=>`{vec4 near=projectionMatrix*vec4(mvPosition.xyz*(1.-${e.toFixed(2)}/length(mvPosition.xyz)),1.);gl_Position.z=near.z/near.w*gl_Position.w;}`,Ge=We(),Ke=new fe(1,1).rotateX(-Math.PI/2);function qe(){return new S({transparent:!0,depthWrite:!1,vertexShader:`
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
        ${Ge}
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
    `})}var Je={good:`#a1ffe7`,warn:`#ffc669`,bad:`#ff806f`,water:`#5fe0ff`,holo:`#a98bff`},j={good:{hue:u.reach,edge:[.62,1.66,1.16]},warn:{hue:[1.5,.8,.16],edge:[1.72,1.3,.62]},bad:{hue:u.coral,edge:[1.7,.62,.48]},water:{hue:[.12,.92,1.42],edge:[.62,1.42,1.7]},holo:{hue:[.52,.34,1.36],edge:[1.1,.86,1.86]}},Ye=e=>Object.keys(Je).find(t=>Je[t]===e)??`good`,Xe=`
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
    ${We(1)}
  }
`,Ze=class extends S{constructor(e=`good`){super({uniforms:{hue:{value:new b},edge:{value:new b}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:Xe,fragmentShader:`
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
      `}),this.name=`Placement ghost`,this.tone=e}set tone(e){let{hue:t,edge:n}=j[e];this.uniforms.hue.value.fromArray(t),this.uniforms.edge.value.fromArray(n)}},M=new S({name:`Placement ghost, depth`,colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:Xe,fragmentShader:`void main(){gl_FragColor=vec4(0.);}`});function Qe(e,t){let n=[];e.traverse(e=>{e instanceof _&&n.push(e)});for(let e of n){e.material=t,e.castShadow=e.receiveShadow=!1,e.renderOrder=2;let n;if(e instanceof x){let t=n=new x(e.geometry,M,0);t.instanceMatrix=e.instanceMatrix,t.count=e.count,t.frustumCulled=e.frustumCulled}else n=new _(e.geometry,M);Object.defineProperty(n,"geometry",{get:()=>e.geometry}),n.renderOrder=1,n.raycast=()=>{},e.add(n)}}function $e(e){let{position:t,normal:n}=e.attributes,r=new de;return r.name=e.name,r.setAttribute(`position`,t),n&&r.setAttribute(`normal`,n),r.setIndex(e.index),r.drawRange={...e.drawRange},r}function et(e){let t=new Map,n=new Map,r=e=>{let t=n.get(e);return t||n.set(e,t=$e(e)),t},i=e=>{let n;if(e instanceof _){let t=e.geometry;if(e instanceof ye||e instanceof be||t.isInstancedBufferGeometry)return null;if(e instanceof x){let i=new x(r(t),M,0);i.instanceMatrix=e.instanceMatrix,i.count=e.count,n=i}else n=new _(r(t),M)}else if(e.isSprite||e.isPoints||e.isLine||e.isLight)return null;else n=new ge;n.name=e.name,n.visible=e.visible,n.layers.mask=e.layers.mask,n.frustumCulled=e.frustumCulled,n.position.copy(e.position),n.rotation.copy(e.rotation),n.scale.copy(e.scale),n.matrixAutoUpdate=e.matrixAutoUpdate,e.matrixAutoUpdate||n.matrix.copy(e.matrix),t.set(e,n);for(let t of e.children){let e=i(t);if(!e)return null;n.add(e)}return n},a=i(e);return a&&{root:a,of:e=>t.get(e)}}function tt(e){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new ue,r=new ue,i=new _e,a=new b,o=[],s=[],c=[],l=(e,t)=>{let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),l=o.length/3;if(!n||!r)return;i.getNormalMatrix(t);for(let e=0;e<n.count;e++)o.push(...a.fromBufferAttribute(n,e).applyMatrix4(t).toArray()),s.push(...a.fromBufferAttribute(r,e).applyMatrix3(i).normalize().toArray());let u=e.index?.count??n.count,d=e.drawRange.start,f=Math.min(u,d+e.drawRange.count),p=t.determinant()<0;for(let t=d;t+2<f;t+=3)for(let n of p?[0,2,1]:[0,1,2])c.push(l+(e.index?e.index.getX(t+n):t+n))},u=i=>{if(!(i!==e&&!i.visible||i instanceof _&&i.material===M)){if(i instanceof _){if(n.multiplyMatrices(t,i.matrixWorld),i instanceof x)for(let e=0;e<i.count;e++)i.getMatrixAt(e,r),l(i.geometry,r.premultiply(n));else l(i.geometry,n)}i.children.forEach(u)}};u(e);let d=new de;return d.setAttribute(`position`,new ae(o,3)),d.setAttribute(`normal`,new ae(s,3)),d.setIndex(c),d}var nt=25e3,rt=class{texture;data;memory;changed;gap;from=1/0;to=0;box=new se;constructor(e){let{data:t,width:n,height:r}=e.image;this.texture=e,this.data=t,this.memory=new v(t,n,r,e.format,e.type),this.changed=new Uint8Array(r),this.gap=nt/(this.data.byteLength/r),e.needsUpdate=!0}mark(e){this.changed[e]=1,e<this.from&&(this.from=e),e>=this.to&&(this.to=e+1)}send(e){let{texture:t,changed:n,gap:r,box:i,to:a}=this;if(!(this.from>=a)){if(!e)t.needsUpdate=!0;else for(let o=this.from;o<a;){let s=o+1;for(let e=s;e<a&&e-s<r;e++)n[e]&&(s=e+1);for(i.min.set(0,o),i.max.set(t.image.width,s),e.copyTextureToTexture(this.memory,t,i,i.min),o=s;o<a&&!n[o];)o++}n.fill(0,this.from,a),this.from=1/0,this.to=0}}},it={MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshBasicMaterial:`basic`,MeshToonMaterial:`toon`,MeshMatcapMaterial:`matcap`},at=4,N=16,P={float:1,vec2:2,vec3:3,vec4:4},F=[{name:`diffuse`,type:`vec3`,at:0,props:[`color`]},{name:`opacity`,type:`float`,at:3,props:[`opacity`]},{name:`emissive`,type:`vec3`,at:4,props:[`emissive`,`emissiveIntensity`]},{name:`roughness`,type:`float`,at:7,props:[`roughness`]},{name:`metalness`,type:`float`,at:8,props:[`metalness`]}],ot=e=>`roughness`in e||`metalness`in e?9:7,st=/\b(?:modelMatrix|modelViewMatrix|normalMatrix)\b|gl_Position/g,ct=/\bnormalMatrix\s*\*\s*position\b/g,lt=`normalMatrix * ( rigShear ? transpose( inverse( bm ) ) * position : bm * ( position / vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) ) ) )`,ut=n(`uFoot`),dt=`
        vec3 turned = normal;
        #ifdef USE_INSTANCING
          turned = mat3(instanceMatrix) * turned;
        #endif
        #ifdef USE_BATCHING
          turned = transpose(inverse(mat3(batchingMatrix))) * turned;
        #endif
        turned = normalize(normalMatrix * turned);`,ft=`
        vec4 stands = vec4(position, 1.);
        #ifdef USE_BATCHING
          stands = batchingMatrix * stands;
        #endif
        stands = modelMatrix * stands;`,pt=new WeakSet,I=e=>(pt.add(e),e),L=e=>e.replace(ut,``).replace(`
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
        stands = modelMatrix * stands;`,``).match(st)?.length??0,mt=`#include <defaultnormal_vertex>`,ht=`#include <lights_pars_begin>`,gt=`uniform bool receiveShadow;`,R=/void\s+main\s*\(\s*(?:void)?\s*\)\s*\{/,_t=/transformedNormal \/= vec3\([^;]*\);\s*transformedNormal = bm \* transformedNormal;/,vt=()=>e.defaultnormal_vertex.replace(_t,e=>`if ( rigShear ) transformedNormal = transpose( inverse( bm ) ) * transformedNormal;\n\telse { ${e} }`),yt=new Map;function z(e,t=`uniform`){let n=new Map;for(let[,r,i]of e.matchAll(RegExp(`\\b${t}\\s+(?:(?:lowp|mediump|highp)\\s+)?(\\w+)\\s+([^;]+);`,`g`)))for(let e of i.split(`,`))n.set(e.trim(),r);return n}function bt(n,r,i){let a=`${n}\n${r}\n${i}`,o=yt.get(a);if(!o){let s=t[n],c=[...z(r,`attribute`)].map(([e,t])=>({name:e,size:P[t]})),l=r.includes(mt)&&_t.test(e.defaultnormal_vertex),u=l&&n!==`basic`?r.replace(ct,(e,t)=>t>r.indexOf(mt)?``:e):r;for(let e of[`uv`,`uv1`,`uv2`,`uv3`])RegExp(`\\b${e}\\b`).test(r)&&c.push({name:e,size:2});yt.set(a,o={vertex:z(r),fragment:z(i),attributes:c,fits:L(u)===L(s.vertexShader)&&L(i)===L(s.fragmentShader)&&R.test(r)&&R.test(i)&&c.every(e=>e.size>0)&&!/\[/.test(c.map(e=>e.name).join())&&(!i.includes(ht)||e.lights_pars_begin.includes(gt)),shears:l})}return o}function xt(e,t){return e.replace(/\buniform\s+((?:(?:lowp|mediump|highp)\s+)?\w+)\s+([^;]+);/g,(e,n,r)=>{let i=r.split(`,`).map(e=>e.trim()),a=i.filter(e=>t.has(e)),o=i.filter(e=>!t.has(e));return a.length?`${n} ${a.join(`, `)};${o.length?` uniform ${n} ${o.join(`, `)};`:``}`:e})}var St=new WeakMap,Ct=1;function wt(e){let t=St.get(e);return t||St.set(e,t=Ct++),t}function B(e){if(e==null)return``;if(typeof e!=`object`&&typeof e!=`function`)return String(e);let t=e;return t.isColor?`${t.r},${t.g},${t.b}`:t.isVector2?`${t.x},${t.y}`:t.isEuler?`${t.x},${t.y},${t.z}`:Array.isArray(e)?`[${e.map(B).join(`;`)}]`:`${wt(e)}`}var Tt=new Set([`uuid`,`name`,`version`,`userData`,`_listeners`,`onBeforeCompile`,`customProgramCacheKey`,`defines`,`visible`,`transparent`]),Et=new Set([`uniforms`,`onBeforeRender`,...F.flatMap(e=>e.props)]);function Dt(e){let t=e=>e?.constructor===Object?JSON.stringify(e):B(e),n=[e.type,e.customProgramCacheKey(),JSON.stringify(e.defines??null),String(e.transparent)];for(let r of Object.keys(e))!Tt.has(r)&&!Et.has(r)&&n.push(`${r}=${t(e[r])}`);return n.join(`|`)}function Ot(e,t){if(e===`float`)return typeof t==`number`;let n=t;return e in P&&typeof n==`object`&&!!n&&(typeof n.x==`number`||e===`vec3`&&typeof n.r==`number`)}function kt(e,n){let{vertexShader:r,fragmentShader:i}=t[n],a={vertexShader:r,fragmentShader:i,uniforms:{},defines:{}};return e.onBeforeCompile(a,void 0),a}function V(e){let t=it[e.type],n=e;if(!t||!e.visible||e.transparent&&e.side===2&&!e.forceSinglePass||e.transmission>0||e.alphaTest>0||e.alphaToCoverage||n.alphaMap||n.displacementMap||e.clippingPlanes?.length||n.wireframe||e.onBeforeRender!==te.prototype.onBeforeRender)return null;let r=e.onBeforeCompile!==te.prototype.onBeforeCompile,i,a;try{i=kt(e,t),a=r?kt(e,t):i}catch{return null}let{vertex:o,fragment:s,attributes:c,fits:l,shears:u}=bt(t,i.vertexShader,i.fragmentShader);if(!l)return null;let d=F.filter(t=>s.get(t.name)===t.type&&t.props.every(t=>t in e)),f=new Set(d.flatMap(e=>e.props)),p=[],m=[],h=ot(e);for(let e of Object.keys(i.uniforms).sort()){let t=i.uniforms[e],n=s.get(e)??o.get(e)??``;pt.has(t)?m.push(`${e}=common ${wt(t)}`):Ot(n,t.value)&&h+P[n]<=N?(p.push({name:e,type:n,at:h,holder:t}),h+=P[n]):m.push(`${e}=${a.uniforms[e]===t?`${wt(t)}`:B(t.value)}`)}let ee=[],ne=!1;for(let t of Object.keys(e).sort())n[t]?.isTexture&&(ne=!0),!Tt.has(t)&&!f.has(t)&&ee.push(`${t}=${B(n[t])}`);return{key:[e.type,...e.transparent?[`through`]:[],e.customProgramCacheKey(),JSON.stringify(e.defines??{}),p.map(e=>`${e.name}:${e.type}`).join(),d.map(e=>e.name).join(),...m,...ee].join(`|`),extras:p,own:d.map(e=>e.name),shears:u,rare:i.vertexShader.includes(dt),through:e.transparent,attributes:ne?[...new Map([...[`uv`,`uv1`,`uv2`,`uv3`].map(e=>({name:e,size:2})),...c].map(e=>[e.name,e])).values()]:c}}function At({type:e,at:t}){let n=Array.from({length:P[e]},(e,n)=>`rig${t+n>>2}.${`xyzw`[t+n&3]}`);return e===`float`?n[0]:`${e}( ${n.join(`, `)} )`}function jt(e,t){return[...new Set(e.flatMap(e=>Array.from({length:P[e.type]},(t,n)=>e.at+n>>2)))].sort().map(e=>`\n\tvec4 rig${e} = texelFetch( rigRows, ivec2( ${e}, ${t} ), 0 );`).join(``)+e.map(e=>`\n\t${e.name} = ${At(e)};`).join(``)}function Mt(t,n){let r=z(t.vertexShader),i=z(t.fragmentShader),a=n.extras.filter(e=>r.has(e.name)),o=[...F.filter(e=>n.own.includes(e.name)),...n.extras.filter(e=>i.has(e.name))],s=t.fragmentShader.includes(ht);t.vertexShader=`uniform highp sampler2D rigParts;\n${a.length?`uniform highp sampler2D rigRows;
`:``}varying float vRigPart;\nbool rigShear;\n`+xt(t.vertexShader,new Set(a.map(e=>e.name))).replace(mt,vt).replace(ct,lt).replace(R,e=>`${e}
	int rigId = int( getIndirectIndex( gl_DrawID ) ), rigSize = textureSize( rigParts, 0 ).x;
	vec2 rigPart = texelFetch( rigParts, ivec2( rigId % rigSize, rigId / rigSize ), 0 ).xy;
	vRigPart = rigPart.x;
	rigShear = rigPart.y > .5;${jt(a,`int( rigPart.x ) >> 1`)}
`),t.fragmentShader=`uniform highp sampler2D rigRows;
varying float vRigPart;
`+xt(t.fragmentShader,new Set(o.map(e=>e.name))).replace(ht,()=>e.lights_pars_begin.replace(gt,`bool receiveShadow;`)).replace(R,e=>`${e}
	int rigPart = int( vRigPart + .5 );${s?`
	receiveShadow = ( rigPart & 1 ) == 1;`:``}${jt(o,`rigPart >> 1`)}
`)}var Nt=0;function Pt(e,t,n,r){let i=Object.assign(Object.create(e),e,{_listeners:void 0,uuid:ve.generateUUID(),userData:{},version:0});return Object.defineProperty(i,"id",{value:1-1/(2+Nt++)}),i.onBeforeCompile=(i,a)=>{e.onBeforeCompile(i,a),i.uniforms.rigRows=n,i.uniforms.rigParts=r,Mt(i,t)},i.customProgramCacheKey=()=>`${e.customProgramCacheKey()}|rig-rows|${t.own.join()}|${t.extras.map(e=>e.name).join()}`,i}var Ft=(e,t)=>2*e+ +!!t,It=60,Lt=3,H=e=>e.visible?e.transparent?2:1:0,Rt=class{holder;lines;uses=new Map;rested=[];restless=[];free=[];rows=0;data;frame=0;constructor(){this.lines=zt(128),this.holder={value:this.lines.texture},this.data=this.lines.data}take(e){let t=this.uses.get(e);if(!t){if(this.uses.set(e,t={material:e,plan:V(e),row:this.free.pop()??this.rows++,users:0,version:e.version,side:e.side,seen:H(e),calm:0}),this.rows*N>this.data.length){let e=this.lines;this.lines=zt(2*e.texture.image.height),this.holder.value=this.lines.texture,this.data=this.lines.data,this.data.set(e.data),e.texture.dispose()}this.restless.push(t),this.write(t)}return t.users++,t}drop(e){--e.users||(this.free.push(e.row),this.uses.delete(e.material),this.rested[e.row]===e&&(this.rested[e.row]=void 0))}refresh(e,t=!1){let{restless:n,rested:r}=this,i=0;for(let t=0;t<n.length;t++){let a=n[t];a.users&&(this.look(a,e),a.calm<It?n[i++]=a:r[a.row]=a)}n.length=i;let a=t?Lt:1;for(let t=this.frame++%a;t<r.length;t+=a){let i=r[t];i&&(this.look(i,e),i.calm<It&&i.users&&(r[t]=void 0,n.push(i)))}}look(e,t){let n=e.material;if(e.calm++,n.version!==e.version||n.side!==e.side||H(n)!==e.seen){e.version=n.version,e.side=n.side,e.seen=H(n),e.calm=0;let r=e.plan?.key;e.plan=V(n),e.plan?.key!==r&&t(e)}e.plan&&this.write(e)}write(e){let t=e.material,n=e.row*N,r=this.data,{color:i,emissive:a}=t,{fround:o}=Math,s=!0;if(i){let e=o(i.r),t=o(i.g),a=o(i.b);(r[n]!==e||r[n+1]!==t||r[n+2]!==a)&&(r[n]=e,r[n+1]=t,r[n+2]=a,s=!1)}let c=o(t.opacity);if(r[n+3]!==c&&(r[n+3]=c,s=!1),a){let e=t.emissiveIntensity,i=o(a.r*e),c=o(a.g*e),l=o(a.b*e);(r[n+4]!==i||r[n+5]!==c||r[n+6]!==l)&&(r[n+4]=i,r[n+5]=c,r[n+6]=l,s=!1)}if(t.roughness!==void 0){let e=o(t.roughness);r[n+7]!==e&&(r[n+7]=e,s=!1)}if(t.metalness!==void 0){let e=o(t.metalness);r[n+8]!==e&&(r[n+8]=e,s=!1)}let l=e.plan?.extras;if(l)for(let e=0;e<l.length;e++){let{type:t,at:i,holder:a}=l[e],c=n+i;if(t===`float`){let e=o(a.value);r[c]!==e&&(r[c]=e,s=!1);continue}let u=a.value,d=o(u.isColor?u.r:u.x),f=o(u.isColor?u.g:u.y);if((r[c]!==d||r[c+1]!==f)&&(r[c]=d,r[c+1]=f,s=!1),t===`vec2`)continue;let p=o(u.isColor?u.b:u.z);if(r[c+2]!==p&&(r[c+2]=p,s=!1),t!==`vec4`||u.isColor)continue;let m=o(u.w);r[c+3]!==m&&(r[c+3]=m,s=!1)}s||(this.lines.mark(e.row),e.calm=0)}send(e){this.lines.send(e)}get size(){return this.uses.size}};function zt(e){let t=new v(new Float32Array(N*e),at,e,ne,oe);return t.name=`Rig paints`,new rt(t)}var Bt=`
uniform vec4 buildBody[8]; // world centre X, foot Y, centre Z, width
uniform vec4 buildWave[8]; // height, delivered front, local light, motion
`,Vt=`
// mvPosition already includes instancing, mirroring and the batched part transform.
vec3 buildWorld = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
int siteIndex = int(buildSlot + .5);
vec4 bodyAt = buildBody[siteIndex], waveAt = buildWave[siteIndex];
vBuildPoint = (buildWorld - bodyAt.xyz) / max(vec3(bodyAt.w, waveAt.x, bodyAt.w),vec3(.001));
vBuildWave = waveAt.yzw;
`,Ht=Bt+`
uniform float buildSlot;
varying vec3 vBuildPoint;
varying vec3 vBuildWave;
`,Ut=`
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
`,Wt=`{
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
}`,Gt=Bt+`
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
`,Kt=`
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
`,qt=`
// Only a working, projected site sets bit 16 beside the build flag. Keep
// the reticle ink, shelf nibble and every other status independent.
    if(code>=144.) {
      float spill=1.-smoothstep(.26,.84,length(v));
      lit+=vec3(.003,.149,.432)*spill*spill*(1.-line);
    }`;function Jt(e){let t=new URLSearchParams(e).getAll(`constructionLight`);return t.length===0||t.length===1&&t[0]===`1`}var Yt=typeof location<`u`&&Jt(location.search);function Xt(e){return!!e.site&&!e.waterTower&&!e.joint&&e.kind!==`water`&&e.kind!==`connector`&&e.kind!==`belt`&&e.kind!==`wall`&&e.kind!==`platform`&&e.kind!==`hq`}function Zt(e){return Xt(e)&&e.root.visible&&e.progress<1}function Qt(e,t){if(!(e instanceof _)||e instanceof ye||e instanceof x||e instanceof be||!e.geometry.attributes.position)return!1;let n=e.material;return n instanceof pe&&n!==t.lamp.material&&!n.transparent&&n.visible&&!n.alphaTest&&!n.wireframe&&n.depthWrite}var $t=`/construction-light/`;function en(e,t=!1){for(let n of e.info.programs??[])if(n.cacheKey.includes($t)){if(t&&n.cacheKey.endsWith($t+`solid`))continue;n.getUniforms(),n.getAttributes()}}function tn(e,t,n,r,i){let a=r/1.2*3.5;return e.set(i.x,i.y+i.w,t/(a*i.z),n/(a*i.w))}var nn=()=>Array.from({length:8},()=>new y(0,0,0,0)),rn=`#include <project_vertex>`,an=`#include <tonemapping_fragment>`,on=class{landed=new WeakSet;active=new Map;free=Array.from({length:8},(e,t)=>7-t);body=nn();wave=nn();grid=new y(0,1,1,1);cells=new me(1,1);uniforms={buildGrid:I({value:this.grid}),buildBody:I({value:this.body}),buildWave:I({value:this.wave})};bounds=new ie;part=new ie;centre=new b;vp=new y;glow;pieces;constructor(e){let t=new fe(1,1),n=new ce;n.setIndex(t.index),n.setAttribute(`position`,t.getAttribute(`position`)),this.pieces=new le(new Float32Array(128),2).setUsage(re),n.setAttribute(`buildPart`,this.pieces),n.instanceCount=0;let r=new S({uniforms:{...this.uniforms,buildCells:{value:this.cells}},vertexShader:Gt,fragmentShader:Kt,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201});r.customProgramCacheKey=()=>$t+`glow`,this.glow=new _(n,r),this.glow.name=`Construction spill`,this.glow.visible=!1,this.glow.frustumCulled=!1,this.glow.renderOrder=2,this.glow.raycast=()=>{},e.add(this.glow)}get size(){return this.active.size}viewport(e){if(!this.active.size)return;let t=e,n=e.getRenderTarget(),r=t.getCurrentViewport?.(this.vp)??n?.viewport??this.vp.set(0,0,e.domElement.width,e.domElement.height);if(r.z<=0||r.w<=0)return;let i=parseFloat(document.documentElement.style.getPropertyValue(`--k`))||1.2;tn(this.grid,innerWidth,innerHeight,i,r),this.cells.set(r.z*this.grid.z,r.w*this.grid.w)}coat(e,t){let n=e.clone(),r={value:t},i=this.uniforms;return n.customProgramCacheKey=()=>e.customProgramCacheKey()+`/construction-light/solid`,n.onBeforeCompile=(t,n)=>{e.onBeforeCompile(t,n),t.vertexShader.includes(rn)&&t.fragmentShader.includes(an)&&(Object.assign(t.uniforms,i,{buildSlot:r}),t.vertexShader=Ht+t.vertexShader.replace(rn,rn+`
`+Vt),t.fragmentShader=Ut+t.fragmentShader.replace(an,Wt+`
#include <tonemapping_fragment>`))},n}warmed=new Set;rehearse(e,t,n){if(!Xt(e))return;let r=new ge,i=new ge,a=new Map,o=new Map,s=(e,t)=>{let o=e.geometry,s=a.get(t);if(!s){let e=this.coat(t,0),r=n?V(e):null;s=Dt(e)+`|`+(r?r.own.join()+`:`+r.extras.map(e=>e.name).join():`loose`),e.dispose(),a.set(t,s)}let c=o.attributes,l=[s,!!c.normal,!!c.tangent,c.color?.itemSize,e.castShadow,Object.values(o.morphAttributes).map(e=>e?.length).join()].join(`|`);if(this.warmed.has(l))return;this.warmed.add(l);let u=new _(o,this.coat(t,0));u.castShadow=e.castShadow,u.receiveShadow=e.receiveShadow,u.renderOrder=e.renderOrder,r.add(u),n&&i.add(u.clone(!1))};e.assembly.traverse(t=>{if(!Qt(t,e))return;let n=t.material;if(s(t,n),n.emissiveIntensity>0&&n.emissive.getHex()){let e=o.get(n);e||o.set(n,e=n.clone()),s(t,e)}}),r.children.length&&t.add(r),n&&i.children.length&&(t.add(i),n.add(i,e.kind))}enter(e,t){let n=this.free.pop();if(n===void 0)return;let r=new Map,i=[],a=e.assembly.scale.y;e.assembly.scale.y=1,e.root.updateWorldMatrix(!0,!0);let o=this.bounds.makeEmpty();if(e.assembly.traverse(t=>{if(!Qt(t,e))return;let a=t.material,s=r.get(a);s||(s=this.coat(a,n),r.set(a,s)),i.push({mesh:t,original:a,temporary:s}),t.geometry.boundingBox||t.geometry.computeBoundingBox(),t.visible&&t.geometry.boundingBox&&o.union(this.part.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld))}),o.isEmpty()||o.max.y-o.min.y<.12){for(let e of r.values())e.dispose();this.free.push(n),e.assembly.scale.y=a;return}for(let{mesh:e,temporary:t}of i)e.material=t;let s=o.getCenter(this.centre),c=e.root.matrixWorld.elements,l=Math.max(.45,o.max.x-o.min.x,o.max.z-o.min.z);this.body[n].set(s.x,o.min.y,s.z,l),this.wave[n].set(o.max.y-o.min.y,Math.min(e.shownProgress,e.progress),0,0);let u={index:n,samples:i,paints:new Set(r.values()),seen:!0,dx:s.x-c[12],dz:s.z-c[14],foot:o.min.y-c[13]};return this.active.set(e,u),t?.measure(e.root),u}begin(){for(let e of this.active.values())e.seen=!1}show(e,t,n,r,i){if(!Zt(e))return this.active.size&&this.active.has(e)&&(e.progress>=1&&this.landed.add(e),this.drop(e,r)),!1;if(this.landed.delete(e),i){let t=this.centre.copy(e.root.position);if(e.root.parent&&t.applyMatrix4(e.root.parent.matrixWorld),t.y+=.5*e.site.height,t.project(i),Math.abs(t.x)>1.28||Math.abs(t.y)>1.35||Math.abs(t.z)>1)return!1}let a=this.active.get(e)??this.enter(e,r);if(!a)return!1;a.seen=!0;let o=this.wave[a.index],s=this.body[a.index],c=e.root.matrixWorld.elements;s.x=c[12]+a.dx,s.y=c[13]+a.foot,s.z=c[14]+a.dz;let l=e.stall===`none`&&e.online;if(!n&&l&&!e.danger)return t&&(o.w=0),!0;let u=Math.max(0,Math.min(e.shownProgress,e.progress));(l||u<o.y)&&(o.y=u);let d=Math.min(1,o.y*16,(1-o.y)*14);return o.z=l&&!e.danger?d:0,o.w=t?0:o.z,!0}handingOver(e,t){return this.landed.has(e)?e.shownProgress<.999||t>.04||(this.landed.delete(e),!1):!1}end(e){let t=0,n=!1;for(let[r,i]of this.active){if(!i.seen){this.drop(r,e);continue}let a=this.wave[i.index];if(!(a.z<=0))for(let e=0;e<(a.w>0?8:2);e++,t++)(this.pieces.getX(t)!==i.index||this.pieces.getY(t)!==e)&&(this.pieces.setXY(t,i.index,e),n=!0)}n&&(this.pieces.needsUpdate=!0),this.glow.geometry.instanceCount=t,this.glow.visible=t>0}drop(e,t){let n=this.active.get(e);if(n){for(let{mesh:e,original:t,temporary:r}of n.samples)e.material===r&&(e.material=t);for(let e of n.paints)e.dispose();this.active.delete(e),this.free.push(n.index),this.wave[n.index].set(0,0,0,0),t?.measure(e.root)}}dispose(e){for(let t of this.active.keys())this.drop(t,e);this.glow.removeFromParent(),this.glow.geometry.dispose(),this.glow.material.dispose()}},sn=!!Re.sculpt?.voxels,U=new Float64Array(w).fill(1/0),cn=new Uint8Array(w);function ln(e){if(U[e]===1/0){let t=T(e),n=O(e);U[e]=Ae(`turret`,t,n)?.base??NaN,cn[e]=Fe(t,n)===void 0?0:1}return U[e]}var un=1,dn=2,W=3,fn=class{tiles;known=new Uint8Array(w);all;kind;rotation;offX;offZ;cols;rows;constructor(e,t){this.kind=e,this.rotation=t;let n=k(e),r=Me(e,t),i=Pe(e);this.offX=i||n&&t%2==1||r&&r.w%2==0?1:0,this.offZ=i||n&&t%2==0||r&&r.d%2==0?1:0;let a=Math.floor(C/2)*E+Math.floor(E/2),o=T(a),s=O(a),c=Oe(e,o-this.offX,s-this.offZ,t),l=c.map(e=>Math.round((e.x-o)/2)),u=c.map(e=>Math.round((e.z-s)/2));this.tiles=c.map((e,t)=>u[t]*E+l[t]),this.cols=[Math.min(...l),Math.max(...l)],this.rows=[Math.min(...u),Math.max(...u)],this.raised()}at(e){return this.known[e]||(this.known[e]=this.look(e))}everywhere(){if(!this.all){let e=[];for(let t=0;t<w;t++)this.at(t)!==W&&e.push(t);this.all=Int32Array.from(e)}return this.all}inside(e){let{x:t,z:n}=e,r=e.radius*2,i=[],a=Math.max(0,Math.floor((t-r)/2)),o=Math.min(E-1,Math.floor((t+r)/2)),s=Math.max(0,Math.floor((n-r)/2)),c=Math.min(C-1,Math.floor((n+r)/2));for(let t=s;t<=c;t++)e:for(let n=t*E+a;n<=t*E+o;n++)if(this.known[n]!==W){for(let t of this.tiles)if(!je(e,T(n+t),O(n+t)))continue e;this.at(n)!==W&&i.push(n)}return i}forget(e){this.all=void 0;for(let{col:t,row:n}of e)for(let e of this.tiles)for(let r=n-1;r<=n+1;r++)for(let n=t-1;n<=t+1;n++)this.known[r*E+n-e]=0;this.raised()}raised(){for(let{col:e,row:t}of Ie())for(let n of this.tiles){let r=t*E+e-n;r>=0&&r<w&&(this.known[r]=this.ask(r))}}look(e){let t=e%E,n=Math.floor(e/E),{tiles:r,cols:i,rows:a,kind:o,rotation:s}=this;if(t+i[0]<0||t+i[1]>=E||n+a[0]<0||n+a[1]>=C)return W;if(!sn)return this.ask(e);let c=T(e)-this.offX,l=O(e)-this.offZ,u=r.length===1,d=NaN,f=!1;for(let t of r){let n=ln(e+t);if(cn[e+t]&&!u)f=!0;else if(n!==n||d===d&&n!==d)return W;else d=n}return f||!u&&Fe(c,l)!==void 0?this.ask(e):ke(o,c,l,s)?un:W}ask(e){let t=Ae(this.kind,T(e)-this.offX,O(e)-this.offZ,this.rotation);return t?t.high-t.low>.045?dn:un:W}},pn=new Map,mn=Le,hn=Ie();function gn(e,t){if(mn!==Le){mn=Le;let e=[...hn,...hn=Ie()];for(let{col:t,row:n}of e)U[n*E+t]=1/0;for(let t of pn.values())t.forget(e)}let n=e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||k(e)||Ne(e)?t%2:0,r=e+`:`+n,i=pn.get(r);return i||pn.set(r,i=new fn(e,n)),i}function _n({depth:e,w:t,spacing:n}){let r=new Int8Array(w).fill(-1),i=Int32Array.from({length:t},(e,t)=>Math.floor((t+.5)*n/2));for(let a=0,o=0;o<e.length;a++){let s=Math.floor((a+.5)*n/2)*E;for(let n=0;n<t;n++,o++)e[o]>0&&(r[s+i[n]]=0)}for(let e=0,t=0;e<C;e++)for(let n=0;n<E;n++,t++)if(!r[t])for(let t=Math.max(0,e-1);t<=Math.min(C-1,e+1);t++)for(let e=Math.max(0,n-1);e<=Math.min(E-1,n+1);e++)r[t*E+e]===-1&&(r[t*E+e]=2);for(let e=0;e<w;e++)r[e]===2&&(r[e]=0);return r}function vn(e,t,n,r,i,a=new Int8Array(w)){let o=gn(e,t),{tiles:s}=o,c=new Uint8Array(w);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<E*2&&t.z<C*2&&(c[D(t.x,t.z)]=1);for(let{x:e,z:t}of xe())for(let n=-2;n<=2;n+=2)for(let r=-2;r<=2;r+=2){let i=D(e+r,t+n);we(T(i),O(i),.94)&&(c[i]=1)}let l=Se();e===`uplink`&&c.fill(1);for(let t of l){let n=(e,t,n)=>{for(let r=-t;r<=t;r+=2)for(let i=-t;i<=t;i+=2)c[D(e.x+i,e.z+r)]=n};for(let e of t.homes)for(let t of Te(e))n(t,0,1);for(let r of t.pads)e===`uplink`?!t.lost&&r.uplink===null&&n(r,1,0):n(r,1,1)}for(let{x:e,z:t}of Ce())c[D(e,t)]=1;if(e===`alternator`){let e=De().filter(e=>!c[D(e.x+1,e.z+1)]);c.fill(1);for(let t of e)for(let e of[-1,1])for(let n of[-1,1])c[D(t.x+e,t.z+n)]=0}else for(let e of Ee())c[D(e.x,e.z)]=1;let u=new Uint8Array(w),d=0,f=0;e:for(let e of i&&i.progress<1?o.inside(i):o.everywhere()){for(let t of s){let n=e+t;if(c[n]||(a[n]||=r(T(n),O(n))?1:-1)===1)continue e}let t=o.at(e);u[e]=t,d++,t===dn&&f++}return{field:u,available:d,leveling:f,dots:Pe(e)||e===`heliport`||k(e)||Ne(e)}}var G=0,yn={step(){if(!sn)return!1;let e=performance.now()+1.5,t=gn(`turret`,0);do for(let e=Math.min(w,G+32);G<e;)t.at(G++);while(G<w&&performance.now()<e);return G<w}},bn={value:0},xn={value:new me};function Sn(e,t,n=0){let i=t?Me(t,n):null;bn.value=e?i?i.w%2?i.d%2?2:4:i.d%2?5:3:e.dots?t===`heliport`?2:k(t??``)?4+n%2:3:1:0;let a=bn.value;xn.value.set(a===3||a===5?.5:0,a===3||a===4?.5:0),e&&r(e.field)}var Cn=`
uniform float surveyShape;
uniform vec2 surveySeam;
void paintBuildSurvey(inout vec3 lit, vec3 world, vec2 wide){
  vec2 p=world.xz, at=p+surveySeam, tile=floor(at);
  const vec2 last=vec2(${E-1}.,${C-1}.);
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
`,wn=120,Tn=104;function En(e,t){return Number.isFinite(t)&&t>=(e?Tn:wn)}function Dn(e,t,n){let r=[],i=new Map,a=(e,t,n)=>JSON.stringify([e,t,n]);for(let o of e){if(o.key===null||!Number.isFinite(o.x)||!Number.isFinite(o.y)){r.push({members:[o]});continue}let e=Math.floor(o.x/t),s=Math.floor(o.y/n),c=-1,l=1/0;for(let u=e-1;u<=e+1;u++)for(let e=s-1;e<=s+1;e++){let s=i.get(a(o.key,u,e));if(s)for(let e of s){let i=r[e].members[0],a=((o.x-i.x)/t)**2+((o.y-i.y)/n)**2;a<=1&&(a<l||a===l&&e<c)&&(c=e,l=a)}}if(c>=0){r[c].members.push(o);continue}let u=a(o.key,e,s),d=i.get(u);d?d.push(r.length):i.set(u,[r.length]),r.push({members:[o]})}return r}var On=.67;function kn(e,t,n,r,i){return!i&&t===`warn`&&n>=0&&[`dry`,`reactor`,`burner`,`belt`,`full`].includes(e)?e+`
`+r:null}function An(e,t){return t<=1?e:e.startsWith(`Dry · `)?t+` dry`+e.slice(3):e+` ×`+t}var jn=326,Mn=184,Nn=26,Pn=1.18,Fn=e=>JSON.stringify([e.key,e.id]),In=e=>e.key!==null&&e.id>=0&&[e.x,e.y,e.worldX,e.worldZ].every(Number.isFinite),Ln=class{previous=new Map;clear(){this.previous.clear()}group(e){let t=[],n=new Map,r=new Map,i=Nn*Pn,a=(e,t,n)=>JSON.stringify([e,t,n]),o=this.previous,s=e.filter(In).sort((e,t)=>Number(o.get(Fn(t))===t.id)-Number(o.get(Fn(e))===e.id)||e.id-t.id);for(let n of e)In(n)||t.push({members:[n]});for(let e of s){let s=Fn(e),c=o.get(s),l=Math.floor(e.worldX/i),u=Math.floor(e.worldZ/i),d=-1,f=1/0;for(let r=l-1;r<=l+1;r++)for(let i=u-1;i<=u+1;i++)for(let o of n.get(a(e.key,r,i))??[]){let n=t[o].members[0],r=Math.abs(n.x-e.x)/jn,i=Math.abs(n.y-e.y)/Mn,a=Math.hypot(n.worldX-e.worldX,n.worldZ-e.worldZ)/Nn,s=c===n.id?Pn:1;if(r>s||i>s||a>s)continue;let l=r*r+i*i+a*a-(c===n.id?4:0);(l<f||l===f&&o<d)&&(d=o,f=l)}if(d===-1){d=t.length,t.push({members:[e]});let r=a(e.key,l,u),i=n.get(r);i?i.push(d):n.set(r,[d])}else t[d].members.push(e);r.set(s,t[d].members[0].id)}this.previous=r,t.sort((e,t)=>e.members[0].priority-t.members[0].priority||t.members.length-e.members.length);let c=[],l=[],u=new Set;for(let e of t){let{key:t,priority:n}=e.members[0];n<2||t===null||!u.has(t)?(c.push(e),t!==null&&u.add(t)):l.push(e)}return[...c,...l]}static grounds(e){if(e.length===1)return[e[0]];let t={x:e.reduce((e,t)=>e+t.x,0)/e.length,y:e.reduce((e,t)=>e+t.y,0)/e.length},n=e=>(e.x-t.x)**2+(e.y-t.y)**2;return[t,...[...e].sort((e,t)=>n(e)-n(t))]}},Rn=(e,t,n=0)=>e.left<t.right+n&&e.right>t.left-n&&e.top<t.bottom+n&&e.bottom>t.top-n;function zn(e,t,n,r,i,a,o,s,c){let l=a<2?[[0,0]]:[[0,0],[0,-26],[0,26],[0,-52],[0,52],[-38,0],[38,0],[-38,-26],[38,-26],[-38,26],[38,26],[0,-78],[0,78],[-76,0],[76,0]];for(let[u,d]of l){let l=e.y+d,f=Math.min(Math.max(e.x+u-t/2,8),r-8-t),p={left:f,right:f+t,top:l-n,bottom:l};if(!(l<110||l>i-170||o.some(e=>Rn(p,e)))&&!(a===2&&(s.some(e=>Rn(p,e,4))||c&&Rn(p,c,5))))return p}}function Bn(e,t){let n=e.split(` · `,1)[0];return t<=1?n:n===`Dry`?t+` dry`:n+` ×`+t}function Vn(e,t,n,r,i,a){return!r&&!t&&!n&&(e===i||e===a)?String(e):null}var K={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},Hn=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:Ve(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=K.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=K.starved),this.offline||this.dry){let n=this.offline?K.offline:K.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=K.paused:t&&(e.z=K.paused):e.x=K.paused),!e.x&&this.waiting&&(e.x=K.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},q={queued:new g(`#ffc367`),building:new g(`#71f6e1`),powered:new g(`#5ed3b3`),offline:new g(`#abc5e2`),damage:new g(`#ff866a`),starved:new g(`#e3e9f1`)},Un=new g(`#fff4bf`);function Wn(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var Gn=`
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
`,Kn=`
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
`;function qn(e){return{dial:{shown:!1,signs:new b,lift:0,raised:!1,delivered:0},height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new Hn}}var Jn=Gn.replace(`attribute vec3 signs;`,`attribute vec3 signs; attribute float prominence; flat varying float clarityProminence;`).replace(`glyphs=signs;`,`glyphs=signs; clarityProminence=prominence;`).replace(`top.xy+=scale*vec2(mark.x-.5*count,mark.y+.71+.5*raised);`,`top.xy+=scale*vec2(prominence*(mark.x-.5*count),prominence*(mark.y+.71)+.5*raised);`),Yn=Kn.replace(`varying vec2 mark;`,`varying vec2 mark; flat varying float clarityProminence;`).replace(`gl_FragColor=vec4(color,alpha);`,`gl_FragColor=vec4(color,alpha*clarityProminence);`),J=new b,Y=new b;function Xn(e,t,n,r){let{lift:i,raised:a}=e.site.dial;J.setFromMatrixPosition(e.root.matrixWorld),Y.copy(J).addScaledVector(Qn.setFromMatrixColumn(e.root.matrixWorld,1).normalize(),i),J.applyMatrix4(t.matrixWorldInverse),Y.applyMatrix4(t.matrixWorldInverse);let o=J.z<-.01&&Y.z<-.01,s=2*Math.max(.01,-Y.z)/t.projectionMatrix.elements[5],c=ve.clamp(1.23,.028*s,.065*s);return Y.x=J.x*Y.z/Math.min(J.z,-.01),Y.y+=c*(.71+.5*Number(a)),Y.applyMatrix4(t.projectionMatrix),{x:(Y.x+1)*n/2,y:(1-Y.y)*r/2,inside:o&&Math.abs(Y.x)<.98&&Math.abs(Y.y)<.98&&Y.z>=-1&&Y.z<=1}}var Zn=64,Qn=new b,X=new b,$n=class extends _{on=[];clarity;constructor(e=Be(`hud`)){let t=new fe(1,1),n=new ce;n.setIndex(t.index);for(let e of[`position`,`uv`])n.setAttribute(e,t.attributes[e]);for(let[e,t]of[[`foot`,4],[`head`,4],[`signs`,3]])n.setAttribute(e,new le(new Float32Array(t*Zn),t).setUsage(re));e&&n.setAttribute(`prominence`,new le(new Float32Array(Zn),1).setUsage(re)),n.instanceCount=0,super(n,new S({transparent:!0,depthWrite:!1,vertexShader:e?Jn:Gn,fragmentShader:e?Yn:Kn})),this.clarity=e,i.reserve?.(this.material),this.name=`Dials over machines`,this.frustumCulled=!1,this.renderOrder=3}raycast(){}sync(e,t,n){let{on:r,geometry:i}=this,a=t.matrixWorldInverse.elements,o=0;for(let t of e)if(t.site?.dial.shown&&t.root.visible){let e=t.root.matrixWorld.elements,n=r[o++]??={m:t,away:0};n.m=t,n.away=-(a[2]*e[12]+a[6]*e[13]+a[10]*e[14])}r.length=o,r.sort((e,t)=>t.away-e.away);let s=this.clarity&&n&&o>1?new Set:void 0;if(s&&n){let e=[];for(let i=o-1;i>=0;i--){let a=r[i].m,{signs:o,raised:s}=a.site.dial,c=a===n.selected||a===n.hovered||!!a.danger||(a.damageHit??0)>.05||s||!!a.site?.state?.critical,l=Vn(o.x,o.y,o.z,c,K.offline,K.dry);if(l===null)continue;let u=Xn(a,t,n.width,n.height);u.inside&&e.push({...u,i,key:l})}for(let t of Dn(e,52,40))for(let e of t.members.slice(1))s.add(e.i)}for(let e=0;e<o;e++){He(i,`signs`,e);let{root:t,site:n}=r[e].m,{signs:a,lift:o,raised:c,delivered:l}=n.dial;X.setFromMatrixPosition(t.matrixWorld),Qn.setFromMatrixColumn(t.matrixWorld,1).normalize(),Z(i.attributes.foot,e,X.x,X.y,X.z,Number(c)),X.addScaledVector(Qn,o),Z(i.attributes.head,e,X.x,X.y,X.z,l),Z(i.attributes.signs,e,a.x,a.y,a.z),this.clarity&&Z(i.attributes.prominence,e,s?.has(e)?On:1)}i.instanceCount=o}dispose(){this.geometry.dispose(),this.material.dispose()}};function Z(e,t,...n){let{array:r,itemSize:i}=e;for(let a=0;a<i;a++){let o=Math.fround(n[a]);r[t*i+a]!==o&&(r[t*i+a]=o,e.needsUpdate=!0)}}var er={place:q.queued,ready:q.building,damage:q.damage,offline:q.offline,loss:q.damage},tr=new he(.68,1.14,40);function nr(e){let t=new S({uniforms:{tint:{value:er[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),n=new _(tr,t);return n.rotation.x=-Math.PI*.5,n}var rr={value:1},ir={value:0},ar=e=>{rr.value=+e},Q=A.cols+1,$=A.rows+1;function or(e){let t=e?.pixels??new Uint8Array(Q*$*4),n=new Uint8Array(t.length),r=e?.texture??new v(t,Q,$);r.generateMipmaps=!1,r.needsUpdate=!0;let i={value:0},a=!1;function o({x:e,y:t,z:r},i,o=!1){let s=Math.floor(e/2),c=Math.floor(r/2);if(s<0||s>=A.cols||c<0||c>=A.rows||t<0)return;let l=4*(c*Q+s),u=i===`damage`?64:i===`offline`?32:i===`building`?128:0,d=1+Math.round(t/(2*ze))+u+(o&&u===128?16:0);n[l]=n[l+4+1]=n[l+Q*4+2]=n[l+(Q+1)*4+3]=d,a=!0}function s(){if(a||i.value){i.value=Number(a);for(let e=0;e<t.length;e++)if(t[e]!==n[e]){t.set(n),r.needsUpdate=!0;break}n.fill(0),a=!1}}return{texture:r,visible:i,stamp:o,finish:s}}var sr=or(d),cr=I({value:0}),lr={value:1},ur={value:new y(0,0,0,0)};function dr(e,t=[]){let n=0,r=lr.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3||r===6){let t=r/3*2,a=Math.floor((i.x-e.x)/t)+3,o=Math.floor((i.z-e.z)/t)+3,s=o===-1?a:o===6?6+a:a===-1?12+o:18+o;n|=1<<s;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?ur.value.set(e.x/2,e.y/2,e.z/2,n):ur.value.w=0,n}var fr={value:new y},pr={value:new b(.5,.5,.42)},mr={value:new b},hr={value:new b};function gr(e,t,n,r=!1){if(!e||!t){fr.value.w=0;return}let{hue:i,edge:a}=j[Ye(t)],o=n?n.x/2:.5,s=n?n.z/2:.5;fr.value.set(e.x/2,e.y/2,e.z/2,r?.6:1),pr.value.set(o,s,Math.min(.42,.6*Math.min(o,s)+.12)),mr.value.fromArray(i),hr.value.fromArray(a)}var _r=e=>`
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
  vec4 codes=floor(texelFetch(planField,ivec2(nth%${E},${C}+nth/${E}),0)*255.+.5);`:`vec4 codes=floor(textureLod(siteCorners,(k+.5)/vec2(${Q}.,${$}.),0.)*255.+.5);`}
  ${e?``:`// Reject a different shelf, even a blade overlapping a lower ledge.
  codes*=step(abs((mod(codes,16.)-1.)*${ze}-shelf),vec4(.03));`}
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
    lit*=1.-bloom*.24;${Yt?qt:``}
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
`;function vr(e,t=!1,n=!1){Object.assign(e.uniforms,{grid:rr,lensFloorGrid:ir,harvestField:p,harvestStyle:c,harvestClock:o,harvestVisible:f,claimLook:m,claimShine:l,...s,...d?{}:{siteCorners:{value:sr.texture}},siteVisible:sr.visible,siteClock:cr,siteMint:{value:q.building},siteAmber:{value:q.queued},cursorPad:fr,cursorHalf:pr,cursorHue:mr,cursorEdge:hr,shore:ur,shoreSize:lr,siteLost:{value:q.offline},siteDamage:{value:q.damage}}),n&&Object.assign(e.uniforms,{surveyShape:bn,surveySeam:xn});let r=n&&!t?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=_r(n)+(n?Cn:``)+e.fragmentShader.replace(r,`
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
    `),i.project?.(e)}export{dt as A,tt as B,Sn as C,Yt as D,en as E,rt as F,Ge as G,Qe as H,Ze as I,et as L,I as M,Ft as N,Rt as O,Dt as P,M as R,yn as S,on as T,qe as U,Ye as V,Ke as W,Bn as _,vr as a,En as b,sr as c,Un as d,q as f,An as g,Ln as h,dr as i,Pt as j,ft as k,$n as l,qn as m,ir as n,ar as o,nr as p,gr as r,cr as s,rr as t,Wn as u,kn as v,_n as w,vn as x,zn as y,j as z};