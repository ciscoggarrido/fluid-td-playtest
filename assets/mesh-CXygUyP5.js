//# allFunctionsCalledOnLoad
import{t as e}from"./ahead-Ba-TC8Xv.js";import{t}from"./ray-runs-C0jpfcKp.js";import{A as n,E as r,F as i,Fi as a,Fr as o,Gt as s,Hn as c,Lt as l,Qi as u,Rn as d,U as f,_r as p,ar as m,do as h,fa as g,j as _,lr as v,mr as y,no as b,qt as x,ro as S,tr as C}from"./three.core-DYovrwfO.js";import{i as w,r as T,t as E}from"./tiled-draws-CvLKeIyC.js";import{i as D,n as O}from"./detail-rr6SNaa4.js";import{u as k}from"./cloud-layer-BMDCxWmJ.js";import{n as A,r as j,t as ee}from"./fused-material-N5carGhc.js";import{d as M,i as N,n as P}from"./weather-c17pMBFc.js";import{o as F}from"./lighter-BOXFtZvs.js";import{C as I,F as te,I as L,N as R,O as ne,T as re,b as z,u as ie}from"./curved-land-sdywK6uw.js";import{i as ae,n as B}from"./shader-noise-BpngFJIe.js";import{d as V,h as oe}from"./glsl-BjuzJlI8.js";import{t as H}from"./draw-order-DgQUOuvx.js";import{V as U,z as W}from"./surface-DyXZc0-4.js";import{t as G}from"./lake-site-DwdmRqmb.js";var K=[12,20,32],se=4096,q=1024,J=`1.6`,ce=(e,t)=>O(`ground`)<K.length&&!!t?.paint&&!!t.cover&&!t.keepTurf&&ne(e),Y=`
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
`;function X(e,t,n,r,i){let{defines:o,put:c,dispose:l}=j(e,t,n.paint),u={vertexShader:Y,fragmentShader:le,uniforms:{fsPoints:{value:+r},fsPlan:{value:i},paintSun:N,meadowWeather:M.meadowWeather,uSectionGrid:{value:0}}};c(u);let d=u.fragmentShader.replaceAll(`fwidth(`,`fsSpan(`).replaceAll(`texture2D(groundPigment,`,`fsPigment(`),f=new a({name:`Ground / painted once`,glslVersion:s,defines:{...o,PAINTED_ONCE:``},uniforms:u.uniforms,side:2,depthTest:!r,depthWrite:!r,vertexShader:`precision highp float;
#define attribute in
#define varying out
attribute vec3 position,normal;
`+u.vertexShader,fragmentShader:`precision highp float;
#define varying in
#define texture2D texture
out vec4 painted;
uniform float fsPoints;
// Nobody has walked on it: as when the coat asks the full ground for its colour (grass-field.ts).
const float grassBake=1.;
float fsSpan(float at){return fsPoints>.5?.06:fwidth(at);}
vec2 fsSpan(vec2 at){return fsPoints>.5?vec2(.06):fwidth(at);}
${P}
`+d.replace(`uniform sampler2D finishMask, groundPigment, footprint;`,`uniform sampler2D finishMask, groundPigment;
vec4 fsPigment(vec2 at){return fsPoints>.5?textureLod(groundPigment,at,5.):texture(groundPigment,at);}
`)});return{material:f,dispose:()=>{l(),f.dispose()}}}var Z=`
  varying vec3 here;
  varying vec2 fsEdge;
  varying vec4 fsRock;
  varying float fsKind;
`,ue=Z+`
  attribute vec4 facies;
  attribute vec2 contour;
  uniform sampler2D fsCorners;
`,de=`
  here=position;fsEdge=contour;
  fsKind=facies.x;
  fsRock=facies.x>.5?texelFetch(fsCorners,ivec2(gl_VertexID%${q},gl_VertexID/${q}),0):vec4(0.);
`,fe=Z+`
  uniform sampler2D fsTops;
  uniform vec2 fsBoard;
  uniform float uSectionGrid;
  float paintedTurf=0.;
  ${V.head}  ${B(`tuftDice`)}
  ${ae(`tuftNoise`,`tuftDice`)}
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
  ${V.paint(!1)}  // PAINTED_GROUND
  #include <metalnessmap_fragment>
`;function me(e,t,n,r,a){let{cols:s,rows:l}=R(e),g=Math.min(K[O(`ground`)],Math.floor(se/Math.max(s,l))),y=t.getAttribute(`position`).count,x=Math.ceil(y/q),S=(e,t,n,r)=>{let i=new h(t,n,{colorSpace:u,depthBuffer:r,generateMipmaps:r,minFilter:r?c:p,magFilter:r?d:p,anisotropy:r?2:1});return i.texture.name=`Ground / `+e,i},C=S(`painted tops`,s*g,l*g,!0),w=S(`painted corners`,q,x,!1),T=new b(s,l),E={value:0},D=X(e,n,a,!1,T),k=X(e,n,a,!0,new b(q,x)),A=new _;A.attributes=t.attributes;let j=[new m(t,D.material),new o(A,k.material)];for(let e of j)e.visible=!1,e.frustumCulled=e.matrixAutoUpdate=!1,e.raycast=()=>{},e.name=`Ground / brush`;let M=new v;M.name=`Fused Shelves / painted once`,M.customProgramCacheKey=()=>[`painted-ground`,g,a.key,!!n,!!r].join(`:`),M.onBeforeCompile=e=>{oe(e),Object.assign(e.uniforms,{fsTops:{value:C.texture},fsCorners:{value:w.texture},fsBoard:{value:T},uSectionGrid:E}),e.vertexShader=ue+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+de),e.fragmentShader=fe+e.fragmentShader.replace(`#include <specularmap_fragment>`,`#include <specularmap_fragment>
`+pe(g)),n&&ee(e,n),a.cover(e,!0),e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,``).replace(`#include <lights_fragment_begin>`,`diffuseColor.rgb+=.012*paintedTurf;
#include <lights_fragment_begin>`),r?.(e)};let N=[[0,0,s,l]],P=!1;a.onRepaint?.(e=>{N.push(...e)});let F=new i;function I(e){if(!N.length)return;let t=e.getRenderTarget(),n=e.getClearColor(new f),r=e.getClearAlpha(),{autoClear:i,shadowMap:a}=e,{autoUpdate:o,needsUpdate:s}=a;e.autoClear=a.autoUpdate=a.needsUpdate=!1,e.setClearColor(0,0);let c=(t,n)=>{e.setRenderTarget(t),e.clear(),n.visible=!0,e.render(n,F),n.visible=!1},l=e=>g*(e<2?Math.floor(Math.min(...N.map(t=>t[e]))):Math.ceil(Math.max(...N.map(t=>t[e]))));C.scissorTest=!0,C.scissor.set(l(0),l(1),l(2)-l(0),l(3)-l(1)),c(C,j[0]),P||c(w,j[1]),P=!0,N=[],e.setRenderTarget(t),e.setClearColor(n,r),e.autoClear=i,a.autoUpdate=o,a.needsUpdate=s}return{material:M,brushes:j,paint:I,setGrid:e=>{E.value=+e},dispose:()=>{D.dispose(),k.dispose(),A.dispose(),C.dispose(),w.dispose(),M.dispose()}}}function he(e,t,n,r,i){let a=!1,o=!1,s=()=>ce(t,i),c=o=>{let c=o&&s()?me(t,e.geometry,n,r,i):{...A(t,n,r,i),brushes:[],paint:void 0};return c.setGrid(a),c},l=new Map,u=e=>{let t=l.get(e);return t||l.set(e,t=c(e)),t},d=s(),f=t=>{d=t;let{material:n,brushes:r}=u(t);e.material=n;for(let t of l.values())e.remove(...t.brushes);r.length&&e.add(...r)};f(d);let p=D(`ground`,()=>{o=s()!==d}),h=async(t,n)=>{let r=s(),{material:i,brushes:a}=u(r),o=new m(e.geometry,i);o.receiveShadow=e.receiveShadow,a.length&&o.add(...a),await k(t,o,n),s()===r&&l.size&&f(r)};return e.onBeforeRender=(t,n)=>{o&&(o=!1,queueMicrotask(()=>void h(t,n)));let{paint:r,brushes:i}=u(d);r?.(t),e.children.length&&e.remove(...i)},{setGrid(e){a=e;for(let t of l.values())t.setGrid(e)},dispose(){p();for(let e of l.values())e.dispose();l.clear()}}}function ge(r,i,a,o,s=[]){let c=e(`ground`,()=>T(w(r,s))),l=new _;l.setAttribute(`position`,new n(c.position,3)),l.setAttribute(`normal`,new n(c.normal,3)),l.setAttribute(`facies`,new n(c.facies,4)),l.setAttribute(`contour`,new n(c.contour,2)),l.setAttribute(`indigoDepth`,new n(c.indigoDepth,1)),c.blend&&l.setAttribute(`blend`,new n(c.blend,4,!0)),l.setIndex(new n(c.index,1));let u=new m(l),{setGrid:d,dispose:f}=he(u,r,i,a,o);u.name=`Quarry wall faces`,u.renderOrder=H.ground,E(u,c.tiles),u.receiveShadow=u.castShadow=!0;let p=new _;p.setAttribute(`position`,new n(c.collision,3));let h=new m(p,u.material),g=t(h);u.raycast=(e,t)=>{h.matrixWorld.copy(u.matrixWorld);let n=t.length;g(e,t);for(let e=n;e<t.length;e++)t[e].object=u};let v=new x;return v.add(u),{group:v,mesh:u,setGrid:d,dispose:()=>{l.dispose(),p.dispose(),f()}}}var Q=32,$=(e,t)=>{let n=re(e,t);return n===`stone`&&e.rock?e.rock===`basalt`?4:5:ie.indexOf(n)};function _e(e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r=0;r<e.length;r++){let i=r%3;e[r]<t[i]&&(t[i]=e[r]),e[r]>n[i]&&(n[i]=e[r])}let r=t.map((e,t)=>(e+n[t])*.5),[i,a,o]=r,s=0;for(let t=0;t<e.length;t+=3){let n=i-e[t],r=a-e[t+1],c=o-e[t+2];s=Math.max(s,n*n+r*r+c*c)}return{min:t,max:n,centre:r,radius:Math.sqrt(s)}}function ve(e){let{cols:t,rows:n}=R(e),r=[],i=16384,a=0,o=new Float32Array(3*i),s=new Float32Array(3*i),c=new Float32Array(4*i),l=new Float32Array(2*i);function u(e,t,n,r,u){let d=t[0]-e[0],f=t[1]-e[1],p=t[2]-e[2],m=n[0]-e[0],h=n[1]-e[1],g=n[2]-e[2],_=f*g-p*h,v=p*m-d*g,y=d*h-f*m,b=te(_,v,y);if(!b)return;a+3>i&&(i*=2,o=L(o),s=L(s),c=L(c),l=L(l));let x=$(r,u),S=r.overrides?.edge?$(r,`edge`):-1,C=$(r,`shore`),w=Math.min(e[1],t[1],n[1]),T=u===`wall`,E=Math.max(e[1],t[1],n[1]);for(let i of[e,t,n]){let e=3*a,t=4*a,n=2*a++;o[e]=i[0],o[e+1]=i[1],o[e+2]=i[2],s[e]=_/b,s[e+1]=v/b,s[e+2]=y/b,c[t]=T?1:r.beach?-1:0,c[t+1]=x,c[t+2]=S,c[t+3]=C,l[n]=T?E-i[1]:0,l[n+1]=T?i[1]-w:0}}for(let i=0;i<n;i+=Q)for(let d=0;d<t;d+=Q){a=0;for(let r=i;r<Math.min(i+Q,n);r++)for(let n=d;n<Math.min(d+Q,t);n++)z(e,n,r).h&&I(e,n,r,u);if(!a)continue;let f=o.slice(0,3*a);r.push({position:f,normal:s.slice(0,3*a),facies:c.slice(0,4*a),contour:l.slice(0,2*a),indigoDepth:new Float32Array(a),..._e(f)})}return r}function ye(t,i,a,o){let{material:s,setGrid:c,dispose:l}=A(t,i,a,o),u=new x,d=new x;d.name=`XL terrain chunks`,u.add(d);let f,p=[];for(let{min:i,max:a,centre:o,radius:c,...l}of e(`ground`,()=>ve(t))){let e=new _;e.setAttribute(`position`,new n(l.position,3)),e.setAttribute(`normal`,new n(l.normal,3)),e.setAttribute(`facies`,new n(l.facies,4)),e.setAttribute(`contour`,new n(l.contour,2)),e.setAttribute(`indigoDepth`,new n(l.indigoDepth,1)),e.boundingBox=new r(new S(...i),new S(...a)),e.boundingSphere=new g(new S(...o),c),p.push(e);let t=new m(e,s);t.renderOrder=H.ground,t.castShadow=t.receiveShadow=!0,f||(f=t,t.name=`Quarry wall faces`),d.add(t)}return{group:u,mesh:f,setGrid:c,dispose:()=>{for(let e of p)e.dispose();l()}}}function be(e,t,n,r,i=[]){let a=U(e),{cols:o,rows:s}=W;if(e.voxels?.version===4)return{field:a,...ye(e.voxels,t,n,r)};if(e.voxels)return{field:a,...ge(e.voxels,t,n,r,i)};let c=a.subdivisions,u=o*c,d=s*c,p=u+1,h=[],g=[],v=[],b=new f(0xa6ad8e),S=new f(0xb9c59e),w=new f(0xb59a7d),T=new f(7837850),E=new f;for(let e=0;e<=d;e++)for(let t=0;t<=u;t++){let n=t/c,r=e/c,i=a.values[e*p+t],o=Math.hypot(a.at(n+.5,r)-a.at(n-.5,r),a.at(n,r+.5)-a.at(n,r-.5));if(E.copy(b).lerp(S,C.smoothstep(i,.1,3.8)),E.lerp(w,C.smoothstep(o,.2,.65)),E.lerp(T,1-C.smoothstep(i,-.4,.15)),h.push(n,i,r),g.push(E.r,E.g,E.b),e<d&&t<u){let n=e*p+t;v.push(n,n+p,n+1,n+1,n+p,n+p+1)}}let D=new _;D.setAttribute(`position`,new l(h,3)),D.setAttribute(`color`,new l(g,3)),D.setIndex(v),D.computeVertexNormals();let O=new y({vertexColors:!0,roughness:.94}),k={value:0};O.customProgramCacheKey=()=>[r?.key??`valley-greybox`,!!t,!!n].join(`:`),O.onBeforeCompile=e=>{e.uniforms.uSectionGrid=k,t&&(e.uniforms.uPoolCut={value:t}),e.vertexShader=`varying vec3 here;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position;`),e.fragmentShader=`varying vec3 here;
uniform float uSectionGrid;
`+(t?`uniform vec3 uPoolCut;
`:``)+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      ${t?`if(${G(`here.xz`,`uPoolCut`)}) discard;`:``}
      float band=1.0-smoothstep(.04,.13,abs(fract(here.y*1.6)-.5));
      diffuseColor.rgb*=1.0-.08*band;
      vec2 d=min(fract(here.xz),1.0-fract(here.xz));
      diffuseColor.rgb*=1.0-.25*uSectionGrid*(1.0-smoothstep(.0,.06,min(d.x,d.y)));
      `),r?.compile(e),n?.(e)};let A=new m(D,O);A.name=`Quarry wall faces`,A.renderOrder=H.ground,A.receiveShadow=!0;let j=new x;return j.add(A),{group:j,mesh:A,field:a,setGrid:e=>{k.value=+e},dispose:()=>{D.dispose(),O.dispose()}}}export{be as t};