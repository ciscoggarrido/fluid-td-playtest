//# allFunctionsCalledOnLoad
import{A as e,E as t,F as n,Fi as r,Fr as i,Gt as a,Hn as o,Lt as s,Qi as c,Rn as l,U as u,_r as d,ar as f,do as p,fa as m,j as h,lr as g,mr as _,no as v,qt as y,ro as b,tr as x}from"./three.core-DYovrwfO.js";import{t as S}from"./ahead-CHcEJPzn.js";import{t as C}from"./ray-runs-C0jpfcKp.js";import{i as w,r as T,t as E}from"./tiled-draws-D32loUvv.js";import{i as D,n as O}from"./detail-rr6SNaa4.js";import{r as k}from"./pass-warm-DvvX2k0K.js";import{n as A,r as j,t as ee}from"./fused-material-BpBNyPtO.js";import{c as M,n as N,r as P}from"./weather-DDZ1MBwG.js";import{o as F}from"./lighter-BMPF74IB.js";import{C as I,F as te,I as L,N as R,O as ne,T as z,b as B,u as V}from"./curved-land-sdywK6uw.js";import{t as H}from"./draw-order-DgQUOuvx.js";import{Q as U,et as W}from"./surface-vw92-PEJ.js";import{t as G}from"./lake-site-BB83wDY5.js";var K=[12,20,32],q=4096,J=1024,Y=`1.6`,re=(e,t)=>O(`ground`)<K.length&&!!t?.paint&&!!t.cover&&!t.keepTurf&&ne(e),ie=`
  uniform float fsPoints;
  uniform vec2 fsPlan;
  void main(){
    #include <beginnormal_vertex>
    #include <begin_vertex>
    gl_PointSize=1.;
    // From above, the higher the nearer. Or a corner to its own texel.
    gl_Position=fsPoints>.5?vec4((vec2(gl_VertexID%${J},gl_VertexID/${J})+.5)/fsPlan*2.-1.,0.,1.)
      :vec4(position.xz/fsPlan*2.-1.,-position.y*.02,1.);
  }
`,ae=`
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
    painted=vec4(diffuseColor.rgb/${Y},fsPoints<.5?paintedTurf:fsFace.x>.5&&fsFace.x<1.5&&fsFace.y<3.5?.51+.42*fsDye(here.xz*1.1).x:0.);
  }
`;function X(e,t,n,i,o){let{defines:s,put:c,dispose:l}=j(e,t,n.paint),u={vertexShader:ie,fragmentShader:ae,uniforms:{fsPoints:{value:+i},fsPlan:{value:o},paintSun:P,meadowWeather:M.meadowWeather,uSectionGrid:{value:0}}};c(u);let d=u.fragmentShader.replaceAll(`fwidth(`,`fsSpan(`).replaceAll(`texture2D(groundPigment,`,`fsPigment(`),f=new r({name:`Ground / painted once`,glslVersion:a,defines:{...s,PAINTED_ONCE:``},uniforms:u.uniforms,side:2,depthTest:!i,depthWrite:!i,vertexShader:`precision highp float;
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
${N}
`+d.replace(`uniform sampler2D finishMask, groundPigment, footprint;`,`uniform sampler2D finishMask, groundPigment;
vec4 fsPigment(vec2 at){return fsPoints>.5?textureLod(groundPigment,at,5.):texture(groundPigment,at);}
`)});return{material:f,dispose:()=>{l(),f.dispose()}}}var Z=`
  varying vec3 here;
  varying vec2 fsEdge;
  varying vec4 fsRock;
  varying float fsKind;
`,oe=Z+`
  attribute vec4 facies;
  attribute vec2 contour;
  uniform sampler2D fsCorners;
`,se=`
  here=position;fsEdge=contour;
  fsKind=facies.x;
  fsRock=facies.x>.5?texelFetch(fsCorners,ivec2(gl_VertexID%${J},gl_VertexID/${J}),0):vec4(0.);
`,ce=Z+`
  uniform sampler2D fsTops;
  uniform vec2 fsBoard;
  uniform float uSectionGrid;
  float paintedTurf=0.;
  float tuftDice(vec2 p){vec3 v=fract(p.xyx*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
  float tuftNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(tuftDice(i),tuftDice(i+vec2(1.,0.)),f.x),mix(tuftDice(i+vec2(0.,1.)),tuftDice(i+1.),f.x),f.y);
  }
`,le=e=>`
  float roughnessFactor=1.;
  bool fsCap=fsKind<.5;
  vec2 fsOut=valeNormal.xz/max(.001,length(valeNormal.xz));
  vec4 fsTop=texture2D(fsTops,here.xz/fsBoard);
  vec2 fsChart=vec2(abs(fsOut.x)>.7071?here.z:here.x,here.y);
  vec2 fsPile=here.xz*vec2(.151,.182)+.29;
  vec4 fsGrain=texture2D(groundPigment,fsCap?fsPile:fsChart*vec2(.12,.19)),fsRough=texture2D(groundPigment,fsChart*vec2(.24,.36)+.42);
  fsTop.rgb*=${Y};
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
    diffuseColor.rgb=fsRock.rgb*${Y}*(1.+.55*(fsGrain.b-.5)+.33*(fsRough.b-.5)+.27*(fsRough.a-.5));
    if(fsRock.a>.1&&fsEdge.x<1.5){
      // Turf hangs over the edge in uneven tufts, with its shadow on the rock below.
      float fsHang=fsRock.a+.24*tuftNoise(here.xz*4.7);
      diffuseColor.rgb*=1.-.55*(1.-smoothstep(fsHang,fsHang+.55,fsEdge.x));
      diffuseColor.rgb=mix(diffuseColor.rgb,fsTop.rgb*(1.-.40*smoothstep(0.,fsHang,fsEdge.x)),1.-smoothstep(fsHang-.05,fsHang+.03,fsEdge.x));
    }
  }
  // PAINTED_GROUND
  #include <metalnessmap_fragment>
`;function ue(e,t,r,a,s){let{cols:m,rows:_}=R(e),y=Math.min(K[O(`ground`)],Math.floor(q/Math.max(m,_))),b=t.getAttribute(`position`).count,x=Math.ceil(b/J),S=(e,t,n,r)=>{let i=new p(t,n,{colorSpace:c,depthBuffer:r,generateMipmaps:r,minFilter:r?o:d,magFilter:r?l:d,anisotropy:r?2:1});return i.texture.name=`Ground / `+e,i},C=S(`painted tops`,m*y,_*y,!0),w=S(`painted corners`,J,x,!1),T=new v(m,_),E={value:0},D=X(e,r,s,!1,T),k=X(e,r,s,!0,new v(J,x)),A=new h;A.attributes=t.attributes;let j=[new f(t,D.material),new i(A,k.material)];for(let e of j)e.visible=!1,e.frustumCulled=e.matrixAutoUpdate=!1,e.raycast=()=>{},e.name=`Ground / brush`;let M=new g;M.name=`Fused Shelves / painted once`,M.customProgramCacheKey=()=>[`painted-ground`,y,s.key,!!r,!!a].join(`:`),M.onBeforeCompile=e=>{Object.assign(e.uniforms,{fsTops:{value:C.texture},fsCorners:{value:w.texture},fsBoard:{value:T},uSectionGrid:E}),e.vertexShader=oe+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+se),e.fragmentShader=ce+e.fragmentShader.replace(`#include <specularmap_fragment>`,`#include <specularmap_fragment>
`+le(y)),r&&ee(e,r),s.cover(e,!0),e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,``).replace(`#include <lights_fragment_begin>`,`diffuseColor.rgb+=.012*paintedTurf;
#include <lights_fragment_begin>`),a?.(e)};let N=[[0,0,m,_]],P=!1;s.onRepaint?.(e=>{N.push(...e)});let F=new n;function I(e){if(!N.length)return;let t=e.getRenderTarget(),n=e.getClearColor(new u),r=e.getClearAlpha(),{autoClear:i,shadowMap:a}=e,{autoUpdate:o,needsUpdate:s}=a;e.autoClear=a.autoUpdate=a.needsUpdate=!1,e.setClearColor(0,0);let c=(t,n)=>{e.setRenderTarget(t),e.clear(),n.visible=!0,e.render(n,F),n.visible=!1},l=e=>y*(e<2?Math.floor(Math.min(...N.map(t=>t[e]))):Math.ceil(Math.max(...N.map(t=>t[e]))));C.scissorTest=!0,C.scissor.set(l(0),l(1),l(2)-l(0),l(3)-l(1)),c(C,j[0]),P||c(w,j[1]),P=!0,N=[],e.setRenderTarget(t),e.setClearColor(n,r),e.autoClear=i,a.autoUpdate=o,a.needsUpdate=s}return{material:M,brushes:j,paint:I,setGrid:e=>{E.value=+e},dispose:()=>{D.dispose(),k.dispose(),A.dispose(),C.dispose(),w.dispose(),M.dispose()}}}function de(e,t,n,r,i){let a=!1,o=!1,s=()=>re(t,i),c=o=>{let c=o&&s()?ue(t,e.geometry,n,r,i):{...A(t,n,r,i),brushes:[],paint:void 0};return c.setGrid(a),c},l=new Map,u=e=>{let t=l.get(e);return t||l.set(e,t=c(e)),t},d=s(),p=t=>{d=t;let{material:n,brushes:r}=u(t);e.material=n;for(let t of l.values())e.remove(...t.brushes);r.length&&e.add(...r)};p(d);let m=D(`ground`,()=>{o=s()!==d}),h=async(t,n)=>{let r=s(),{material:i,brushes:a}=u(r),o=new f(e.geometry,i);o.receiveShadow=e.receiveShadow,a.length&&o.add(...a),await k(t,o,n),s()===r&&l.size&&p(r)};return e.onBeforeRender=(t,n)=>{o&&(o=!1,queueMicrotask(()=>void h(t,n)));let{paint:r,brushes:i}=u(d);r?.(t),e.children.length&&e.remove(...i)},{setGrid(e){a=e;for(let t of l.values())t.setGrid(e)},dispose(){m();for(let e of l.values())e.dispose();l.clear()}}}function fe(t,n,r,i,a=[]){let o=S(`ground`,()=>T(w(t,a))),s=new h;s.setAttribute(`position`,new e(o.position,3)),s.setAttribute(`normal`,new e(o.normal,3)),s.setAttribute(`facies`,new e(o.facies,4)),s.setAttribute(`contour`,new e(o.contour,2)),s.setAttribute(`indigoDepth`,new e(o.indigoDepth,1)),o.blend&&s.setAttribute(`blend`,new e(o.blend,4,!0)),s.setIndex(new e(o.index,1));let c=new f(s),{setGrid:l,dispose:u}=de(c,t,n,r,i);c.name=`Quarry wall faces`,c.renderOrder=H.ground,E(c,o.tiles),c.receiveShadow=c.castShadow=!0;let d=new h;d.setAttribute(`position`,new e(o.collision,3));let p=new f(d,c.material),m=C(p);c.raycast=(e,t)=>{p.matrixWorld.copy(c.matrixWorld);let n=t.length;m(e,t);for(let e=n;e<t.length;e++)t[e].object=c};let g=new y;return g.add(c),{group:g,mesh:c,setGrid:l,dispose:()=>{s.dispose(),d.dispose(),u()}}}var Q=32,$=(e,t)=>{let n=z(e,t);return n===`stone`&&e.rock?e.rock===`basalt`?4:5:V.indexOf(n)};function pe(e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r=0;r<e.length;r++){let i=r%3;e[r]<t[i]&&(t[i]=e[r]),e[r]>n[i]&&(n[i]=e[r])}let r=t.map((e,t)=>(e+n[t])*.5),[i,a,o]=r,s=0;for(let t=0;t<e.length;t+=3){let n=i-e[t],r=a-e[t+1],c=o-e[t+2];s=Math.max(s,n*n+r*r+c*c)}return{min:t,max:n,centre:r,radius:Math.sqrt(s)}}function me(e){let{cols:t,rows:n}=R(e),r=[],i=16384,a=0,o=new Float32Array(3*i),s=new Float32Array(3*i),c=new Float32Array(4*i),l=new Float32Array(2*i);function u(e,t,n,r,u){let d=t[0]-e[0],f=t[1]-e[1],p=t[2]-e[2],m=n[0]-e[0],h=n[1]-e[1],g=n[2]-e[2],_=f*g-p*h,v=p*m-d*g,y=d*h-f*m,b=te(_,v,y);if(!b)return;a+3>i&&(i*=2,o=L(o),s=L(s),c=L(c),l=L(l));let x=$(r,u),S=r.overrides?.edge?$(r,`edge`):-1,C=$(r,`shore`),w=Math.min(e[1],t[1],n[1]),T=u===`wall`,E=Math.max(e[1],t[1],n[1]);for(let i of[e,t,n]){let e=3*a,t=4*a,n=2*a++;o[e]=i[0],o[e+1]=i[1],o[e+2]=i[2],s[e]=_/b,s[e+1]=v/b,s[e+2]=y/b,c[t]=T?1:r.beach?-1:0,c[t+1]=x,c[t+2]=S,c[t+3]=C,l[n]=T?E-i[1]:0,l[n+1]=T?i[1]-w:0}}for(let i=0;i<n;i+=Q)for(let d=0;d<t;d+=Q){a=0;for(let r=i;r<Math.min(i+Q,n);r++)for(let n=d;n<Math.min(d+Q,t);n++)B(e,n,r).h&&I(e,n,r,u);if(!a)continue;let f=o.slice(0,3*a);r.push({position:f,normal:s.slice(0,3*a),facies:c.slice(0,4*a),contour:l.slice(0,2*a),indigoDepth:new Float32Array(a),...pe(f)})}return r}function he(n,r,i,a){let{material:o,setGrid:s,dispose:c}=A(n,r,i,a),l=new y,u=new y;u.name=`XL terrain chunks`,l.add(u);let d,p=[];for(let{min:r,max:i,centre:a,radius:s,...c}of S(`ground`,()=>me(n))){let n=new h;n.setAttribute(`position`,new e(c.position,3)),n.setAttribute(`normal`,new e(c.normal,3)),n.setAttribute(`facies`,new e(c.facies,4)),n.setAttribute(`contour`,new e(c.contour,2)),n.setAttribute(`indigoDepth`,new e(c.indigoDepth,1)),n.boundingBox=new t(new b(...r),new b(...i)),n.boundingSphere=new m(new b(...a),s),p.push(n);let l=new f(n,o);l.renderOrder=H.ground,l.castShadow=l.receiveShadow=!0,d||(d=l,l.name=`Quarry wall faces`),u.add(l)}return{group:l,mesh:d,setGrid:s,dispose:()=>{for(let e of p)e.dispose();c()}}}function ge(e,t,n,r,i=[]){let a=W(e),{cols:o,rows:c}=U;if(e.voxels?.version===4)return{field:a,...he(e.voxels,t,n,r)};if(e.voxels)return{field:a,...fe(e.voxels,t,n,r,i)};let l=a.subdivisions,d=o*l,p=c*l,m=d+1,g=[],v=[],b=[],S=new u(0xa6ad8e),C=new u(0xb9c59e),w=new u(0xb59a7d),T=new u(7837850),E=new u;for(let e=0;e<=p;e++)for(let t=0;t<=d;t++){let n=t/l,r=e/l,i=a.values[e*m+t],o=Math.hypot(a.at(n+.5,r)-a.at(n-.5,r),a.at(n,r+.5)-a.at(n,r-.5));if(E.copy(S).lerp(C,x.smoothstep(i,.1,3.8)),E.lerp(w,x.smoothstep(o,.2,.65)),E.lerp(T,1-x.smoothstep(i,-.4,.15)),g.push(n,i,r),v.push(E.r,E.g,E.b),e<p&&t<d){let n=e*m+t;b.push(n,n+m,n+1,n+1,n+m,n+m+1)}}let D=new h;D.setAttribute(`position`,new s(g,3)),D.setAttribute(`color`,new s(v,3)),D.setIndex(b),D.computeVertexNormals();let O=new _({vertexColors:!0,roughness:.94}),k={value:0};O.customProgramCacheKey=()=>[r?.key??`valley-greybox`,!!t,!!n].join(`:`),O.onBeforeCompile=e=>{e.uniforms.uSectionGrid=k,t&&(e.uniforms.uPoolCut={value:t}),e.vertexShader=`varying vec3 here;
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
      `),r?.compile(e),n?.(e)};let A=new f(D,O);A.name=`Quarry wall faces`,A.renderOrder=H.ground,A.receiveShadow=!0;let j=new y;return j.add(A),{group:j,mesh:A,field:a,setGrid:e=>{k.value=+e},dispose:()=>{D.dispose(),O.dispose()}}}export{ge as t};