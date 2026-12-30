//# allFunctionsCalledOnLoad
import{t as e}from"./ahead-KCOsYigZ.js";import{t}from"./ray-runs-CFiUVvxb.js";import{i as n,r,t as i}from"./tiled-draws-B2dj5qQ1.js";import{A as a,E as o,F as s,Fi as c,Fr as l,Gt as u,Hn as d,Lt as f,Qi as p,Rn as m,U as h,_r as g,ar as _,do as v,fa as y,j as b,lr as x,mr as S,no as C,qt as w,ro as T,tr as E}from"./three.core-DYovrwfO.js";import{i as D,n as O}from"./detail-FA1W4rBr.js";import{d as k,i as A,n as j,y as M}from"./weather-DOfh62Ue.js";import{n as N,r as P,t as ee}from"./fused-material-B8ah_tVY.js";import{l as F}from"./pool-cut-Dl_AJeTV.js";import{C as I,N as L,O as te,T as R,b as z,u as ne}from"./curved-land-BjNspKzS.js";import{i as re,n as ie}from"./shader-noise-BpngFJIe.js";import{d as B,h as ae}from"./glsl-Ca--Ohoe.js";import{t as V}from"./draw-order-DgQUOuvx.js";import{n as oe,r as H}from"./number-lists-CPgl6NHn.js";import{V as U,z as W}from"./surface-xKHZPBA4.js";var G=[12,20,32],K=4096,q=1024,J=`1.6`,se=(e,t)=>O(`ground`)<G.length&&!!t?.paint&&!!t.cover&&!t.keepTurf&&te(e),ce=`
  uniform float fsPoints;
  uniform vec2 fsPlan;
  void main(){
    #include <beginnormal_vertex>
    #include <begin_vertex>
    gl_PointSize=1.;
    // From above, the higher the nearer. Or a corner to its own texel.
    gl_Position=fsPoints>.5?vec4((vec2(gl_VertexID%${q},gl_VertexID/${q})+.5)/fsPlan*2.-1.,0.,1.)
      :vec4(position.xz/fsPlan*2.-1.,-position.y*.02,1.);
  }
`,le=`
  uniform vec3 paintSun;
  float paintedTurf=0.;
  void main(){
    const float roughness=1.;
    vec4 diffuseColor=vec4(1.);
    #include <color_fragment>
    #include <roughnessmap_fragment>
    // The relief's light and shade, which the full ground gets from its bent normal.
    vec2 slope=2.*vec2(dFdx(fsBump),dFdy(fsBump))/max(vec2(dFdx(here.x),dFdy(here.z)),vec2(.0001));
    if(fsPoints<.5)diffuseColor.rgb*=clamp(1.-.8*dot(slope,paintSun.xz)/max(.2,paintSun.y),.5,1.5);
    // Seen from above a cliff is a rim of the turf that hangs over it, so that no top runs into the dark beside it.
    if(fsPoints<.5&&fsFace.x>.5){
      diffuseColor.rgb=fsGreen*mix(vec3(.80,.98,.98),vec3(1.12,1.10,.95),clamp((here.y-1.)/8.,0.,1.));
      paintedTurf=1.;
    }
    painted=vec4(diffuseColor.rgb/${J},fsPoints<.5?paintedTurf:fsFace.x>.5&&fsFace.x<1.5&&fsFace.y<3.5?.51+.42*fsDye(here.xz*1.1).x:0.);
  }
`;function Y(e,t,n,r,i){let{defines:a,put:o,dispose:s}=P(e,t,n.paint),l={vertexShader:ce,fragmentShader:le,uniforms:{fsPoints:{value:+r},fsPlan:{value:i},paintSun:A,meadowWeather:k.meadowWeather,uSectionGrid:{value:0}}};o(l);let d=l.fragmentShader.replaceAll(`fwidth(`,`fsSpan(`).replaceAll(`texture2D(groundPigment,`,`fsPigment(`),f=new c({name:`Ground / painted once`,glslVersion:u,defines:{...a,PAINTED_ONCE:``},uniforms:l.uniforms,side:2,depthTest:!r,depthWrite:!r,vertexShader:`precision highp float;
#define attribute in
#define varying out
attribute vec3 position,normal;
`+l.vertexShader,fragmentShader:`precision highp float;
#define varying in
#define texture2D texture
out vec4 painted;
uniform float fsPoints;
// Nobody has walked on it: as when the coat asks the full ground for its colour (grass-field.ts).
const float grassBake=1.;
float fsSpan(float at){return fsPoints>.5?.06:fwidth(at);}
vec2 fsSpan(vec2 at){return fsPoints>.5?vec2(.06):fwidth(at);}
${j}
`+d.replace(`uniform sampler2D finishMask, groundPigment, footprint;`,`uniform sampler2D finishMask, groundPigment;
vec4 fsPigment(vec2 at){return fsPoints>.5?textureLod(groundPigment,at,5.):texture(groundPigment,at);}
`)});return{material:f,dispose:()=>{s(),f.dispose()}}}var X=`
  varying vec3 here;
  varying vec2 fsEdge;
  varying vec4 fsRock;
  varying float fsKind;
`,ue=X+`
  attribute vec4 facies;
  attribute vec2 contour;
  uniform sampler2D fsCorners;
`,de=`
  here=position;fsEdge=contour;
  fsKind=facies.x;
  fsRock=facies.x>.5?texelFetch(fsCorners,ivec2(gl_VertexID%${q},gl_VertexID/${q}),0):vec4(0.);
`,fe=X+`
  uniform sampler2D fsTops;
  uniform vec2 fsBoard;
  uniform float uSectionGrid;
  float paintedTurf=0.;
  ${B.head}  ${ie(`tuftDice`)}
  ${re(`tuftNoise`,`tuftDice`)}
`,pe=e=>`
  float roughnessFactor=1.;
  bool fsCap=fsKind<.5;
  vec2 fsOut=valeNormal.xz/max(.001,length(valeNormal.xz));
  vec4 fsTop=texture2D(fsTops,here.xz/fsBoard);
  vec2 fsChart=vec2(abs(fsOut.x)>.7071?here.z:here.x,here.y);
  vec2 fsPile=here.xz*vec2(.151,.182)+.29;
  vec4 fsGrain=texture2D(groundPigment,fsCap?fsPile:fsChart*vec2(.12,.19)),fsRough=texture2D(groundPigment,fsChart*vec2(.24,.36)+.42);
  fsTop.rgb*=${J};
  float fsClose=1.-smoothstep(.5,1.,${e}.*fwidth(here.x));
  if(fsCap){
    paintedTurf=fsTop.a;
    diffuseColor.rgb=fsTop.rgb;
    // Up close, the blades and the grit that are finer than the picture.
    if(fsClose>0.){
      vec4 fsFine=fsGrain-textureLod(groundPigment,fsPile,${Math.log2(F*.165/e).toFixed(2)});
      diffuseColor.rgb*=1.+fsClose*mix(.5*fsFine.b,.45*fsFine.r,paintedTurf);
    }
    vec2 fsLine=abs(fract(here.xz+.5)-.5)/max(fwidth(here.xz),vec2(.0001));
    diffuseColor.rgb*=1.-.31*uSectionGrid*(1.-smoothstep(.12,1.,min(fsLine.x,fsLine.y)));
  }else{
    diffuseColor.rgb=fsRock.rgb*${J}*(1.+.55*(fsGrain.b-.5)+.33*(fsRough.b-.5)+.27*(fsRough.a-.5));
    if(fsRock.a>.1&&fsEdge.x<1.5){
      // Turf hangs over the edge in uneven tufts, with its shadow on the rock below.
      float fsHang=fsRock.a+.24*tuftNoise(here.xz*4.7);
      diffuseColor.rgb*=1.-.55*(1.-smoothstep(fsHang,fsHang+.55,fsEdge.x));
      diffuseColor.rgb=mix(diffuseColor.rgb,fsTop.rgb*(1.-.40*smoothstep(0.,fsHang,fsEdge.x)),1.-smoothstep(fsHang-.05,fsHang+.03,fsEdge.x));
    }
  }
  ${B.paint(!1)}  // PAINTED_GROUND
  #include <metalnessmap_fragment>
`;function me(e,t,n,r,i){let{cols:a,rows:o}=L(e),c=Math.min(G[O(`ground`)],Math.floor(K/Math.max(a,o))),u=t.getAttribute(`position`).count,f=Math.ceil(u/q),y=(e,t,n,r)=>{let i=new v(t,n,{colorSpace:p,depthBuffer:r,generateMipmaps:r,minFilter:r?d:g,magFilter:r?m:g,anisotropy:r?2:1});return i.texture.name=`Ground / `+e,i},S=y(`painted tops`,a*c,o*c,!0),w=y(`painted corners`,q,f,!1),T=new C(a,o),E={value:0},D=Y(e,n,i,!1,T),k=Y(e,n,i,!0,new C(q,f)),A=new b;A.attributes=t.attributes;let j=[new _(t,D.material),new l(A,k.material)];for(let e of j)e.visible=!1,e.frustumCulled=e.matrixAutoUpdate=!1,e.raycast=()=>{},e.name=`Ground / brush`;let M=new x;M.name=`Fused Shelves / painted once`,M.customProgramCacheKey=()=>[`painted-ground`,c,i.key,n?.key,!!r].join(`:`),M.onBeforeCompile=e=>{ae(e),Object.assign(e.uniforms,{fsTops:{value:S.texture},fsCorners:{value:w.texture},fsBoard:{value:T},uSectionGrid:E}),e.vertexShader=ue+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+de),e.fragmentShader=fe+e.fragmentShader.replace(`#include <specularmap_fragment>`,`#include <specularmap_fragment>
`+pe(c)),n&&ee(e,n),i.cover(e,!0),e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,``).replace(`#include <lights_fragment_begin>`,`diffuseColor.rgb+=.012*paintedTurf;
#include <lights_fragment_begin>`),r?.(e)};let N=[[0,0,a,o]],P=!1;i.onRepaint?.(e=>{N.push(...e)});let F=new s;function I(e){if(!N.length)return;let t=e.getRenderTarget(),n=e.getClearColor(new h),r=e.getClearAlpha(),{autoClear:i,shadowMap:a}=e,{autoUpdate:o,needsUpdate:s}=a;e.autoClear=a.autoUpdate=a.needsUpdate=!1,e.setClearColor(0,0);let l=(t,n)=>{e.setRenderTarget(t),e.clear(),n.visible=!0,e.render(n,F),n.visible=!1},u=e=>c*(e<2?Math.floor(Math.min(...N.map(t=>t[e]))):Math.ceil(Math.max(...N.map(t=>t[e]))));S.scissorTest=!0,S.scissor.set(u(0),u(1),u(2)-u(0),u(3)-u(1)),l(S,j[0]),P||l(w,j[1]),P=!0,N=[],e.setRenderTarget(t),e.setClearColor(n,r),e.autoClear=i,a.autoUpdate=o,a.needsUpdate=s}return{material:M,brushes:j,paint:I,setGrid:e=>{E.value=+e},dispose:()=>{D.dispose(),k.dispose(),A.dispose(),S.dispose(),w.dispose(),M.dispose()}}}function he(e,t,n,r,i){let a=!1,o=!1,s=()=>se(t,i),c=o=>{let c=o&&s()?me(t,e.geometry,n,r,i):{...N(t,n,r,i),brushes:[],paint:void 0};return c.setGrid(a),c},l=new Map,u=e=>{let t=l.get(e);return t||l.set(e,t=c(e)),t},d=s(),f=t=>{d=t;let{material:n,brushes:r}=u(t);e.material=n;for(let t of l.values())e.remove(...t.brushes);r.length&&e.add(...r)};f(d);let p=D(`ground`,()=>{o=s()!==d}),m=async(t,n)=>{let r=s(),{material:i,brushes:a}=u(r),o=new _(e.geometry,i);o.receiveShadow=e.receiveShadow,a.length&&o.add(...a),await M(t,o,n),s()===r&&l.size&&f(r)};return e.onBeforeRender=(t,n)=>{o&&(o=!1,queueMicrotask(()=>void m(t,n)));let{paint:r,brushes:i}=u(d);r?.(t),e.children.length&&e.remove(...i)},{setGrid(e){a=e;for(let t of l.values())t.setGrid(e)},dispose(){p();for(let e of l.values())e.dispose();l.clear()}}}function Z(o,s,c,l,u=[]){let d=e(`ground`,()=>r(n(o,u))),f=new b;f.setAttribute(`position`,new a(d.position,3)),f.setAttribute(`normal`,new a(d.normal,3)),f.setAttribute(`facies`,new a(d.facies,4)),f.setAttribute(`contour`,new a(d.contour,2)),f.setAttribute(`indigoDepth`,new a(d.indigoDepth,1)),d.blend&&f.setAttribute(`blend`,new a(d.blend,4,!0)),f.setIndex(new a(d.index,1));let p=new _(f),{setGrid:m,dispose:h}=he(p,o,s,c,l);p.name=`Quarry wall faces`,p.renderOrder=V.ground,i(p,d.tiles),p.receiveShadow=p.castShadow=!0;let g=new b;g.setAttribute(`position`,new a(d.collision,3));let v=new _(g,p.material),y=t(v);p.raycast=(e,t)=>{v.matrixWorld.copy(p.matrixWorld);let n=t.length;y(e,t);for(let e=n;e<t.length;e++)t[e].object=p};let x=new w;return x.add(p),{group:x,mesh:p,setGrid:m,dispose:()=>{f.dispose(),g.dispose(),h()}}}var Q=32,$=(e,t)=>{let n=R(e,t);return n===`stone`&&e.rock?e.rock===`basalt`?4:5:ne.indexOf(n)};function ge(e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r=0;r<e.length;r++){let i=r%3;e[r]<t[i]&&(t[i]=e[r]),e[r]>n[i]&&(n[i]=e[r])}let r=t.map((e,t)=>(e+n[t])*.5),[i,a,o]=r,s=0;for(let t=0;t<e.length;t+=3){let n=i-e[t],r=a-e[t+1],c=o-e[t+2];s=Math.max(s,n*n+r*r+c*c)}return{min:t,max:n,centre:r,radius:Math.sqrt(s)}}function _e(e){let{cols:t,rows:n}=L(e),r=[],i=16384,a=0,o=new Float32Array(3*i),s=new Float32Array(3*i),c=new Float32Array(4*i),l=new Float32Array(2*i);function u(e,t,n,r,u){let d=t[0]-e[0],f=t[1]-e[1],p=t[2]-e[2],m=n[0]-e[0],h=n[1]-e[1],g=n[2]-e[2],_=f*g-p*h,v=p*m-d*g,y=d*h-f*m,b=oe(_,v,y);if(!b)return;a+3>i&&(i*=2,o=H(o),s=H(s),c=H(c),l=H(l));let x=$(r,u),S=r.overrides?.edge?$(r,`edge`):-1,C=$(r,`shore`),w=Math.min(e[1],t[1],n[1]),T=u===`wall`,E=Math.max(e[1],t[1],n[1]);for(let i of[e,t,n]){let e=3*a,t=4*a,n=2*a++;o[e]=i[0],o[e+1]=i[1],o[e+2]=i[2],s[e]=_/b,s[e+1]=v/b,s[e+2]=y/b,c[t]=T?1:r.beach?-1:0,c[t+1]=x,c[t+2]=S,c[t+3]=C,l[n]=T?E-i[1]:0,l[n+1]=T?i[1]-w:0}}for(let i=0;i<n;i+=Q)for(let d=0;d<t;d+=Q){a=0;for(let r=i;r<Math.min(i+Q,n);r++)for(let n=d;n<Math.min(d+Q,t);n++)z(e,n,r).h&&I(e,n,r,u);if(!a)continue;let f=o.slice(0,3*a);r.push({position:f,normal:s.slice(0,3*a),facies:c.slice(0,4*a),contour:l.slice(0,2*a),indigoDepth:new Float32Array(a),...ge(f)})}return r}function ve(t,n,r,i){let{material:s,setGrid:c,dispose:l}=N(t,n,r,i),u=new w,d=new w;d.name=`XL terrain chunks`,u.add(d);let f,p=[];for(let{min:n,max:r,centre:i,radius:c,...l}of e(`ground`,()=>_e(t))){let e=new b;e.setAttribute(`position`,new a(l.position,3)),e.setAttribute(`normal`,new a(l.normal,3)),e.setAttribute(`facies`,new a(l.facies,4)),e.setAttribute(`contour`,new a(l.contour,2)),e.setAttribute(`indigoDepth`,new a(l.indigoDepth,1)),e.boundingBox=new o(new T(...n),new T(...r)),e.boundingSphere=new y(new T(...i),c),p.push(e);let t=new _(e,s);t.renderOrder=V.ground,t.castShadow=t.receiveShadow=!0,f||(f=t,t.name=`Quarry wall faces`),d.add(t)}return{group:u,mesh:f,setGrid:c,dispose:()=>{for(let e of p)e.dispose();l()}}}function ye(e,t,n,r,i=[]){let a=U(e),{cols:o,rows:s}=W;if(e.voxels?.version===4)return{field:a,...ve(e.voxels,t,n,r)};if(e.voxels)return{field:a,...Z(e.voxels,t,n,r,i)};let c=a.subdivisions,l=o*c,u=s*c,d=l+1,p=[],m=[],g=[],v=new h(0xa6ad8e),y=new h(0xb9c59e),x=new h(0xb59a7d),C=new h(7837850),T=new h;for(let e=0;e<=u;e++)for(let t=0;t<=l;t++){let n=t/c,r=e/c,i=a.values[e*d+t],o=Math.hypot(a.at(n+.5,r)-a.at(n-.5,r),a.at(n,r+.5)-a.at(n,r-.5));if(T.copy(v).lerp(y,E.smoothstep(i,.1,3.8)),T.lerp(x,E.smoothstep(o,.2,.65)),T.lerp(C,1-E.smoothstep(i,-.4,.15)),p.push(n,i,r),m.push(T.r,T.g,T.b),e<u&&t<l){let n=e*d+t;g.push(n,n+d,n+1,n+1,n+d,n+d+1)}}let D=new b;D.setAttribute(`position`,new f(p,3)),D.setAttribute(`color`,new f(m,3)),D.setIndex(g),D.computeVertexNormals();let O=new S({vertexColors:!0,roughness:.94}),k={value:0};O.customProgramCacheKey=()=>[r?.key??`valley-greybox`,t?.key,!!n].join(`:`),O.onBeforeCompile=e=>{e.uniforms.uSectionGrid=k,t&&Object.assign(e.uniforms,t.uniforms),e.vertexShader=`varying vec3 here;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position;`),e.fragmentShader=`varying vec3 here;
uniform float uSectionGrid;
`+(t?.head??``)+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      ${t?`if(${t.test(`here.xz`)}) discard;`:``}
      float band=1.0-smoothstep(.04,.13,abs(fract(here.y*1.6)-.5));
      diffuseColor.rgb*=1.0-.08*band;
      vec2 d=min(fract(here.xz),1.0-fract(here.xz));
      diffuseColor.rgb*=1.0-.25*uSectionGrid*(1.0-smoothstep(.0,.06,min(d.x,d.y)));
      `),r?.compile(e),n?.(e)};let A=new _(D,O);A.name=`Quarry wall faces`,A.renderOrder=V.ground,A.receiveShadow=!0;let j=new w;return j.add(A),{group:j,mesh:A,field:a,setGrid:e=>{k.value=+e},dispose:()=>{D.dispose(),O.dispose()}}}export{ye as t};