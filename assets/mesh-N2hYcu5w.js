import{$ as e,A as t,J as n,M as r,Rt as i,S as a,Wt as o,Y as s,Z as c,g as l,rt as u,u as d,xt as f}from"./three.module-Bz5WhOuD.js";import{$ as p,Z as m,ct as h,it as g,lt as _,rt as v,tt as y,ut as b}from"./lake-site-B1BBjHuv.js";import{t as x}from"./veins-DrbY3LBh.js";var{cols:S,rows:C}=v;function w(e){let t=new Uint8Array(S*C*4);e.cells.forEach((e,n)=>{e.h&&(t[n*4+y.indexOf(h(e,e.shape===`ramp`?`ramp`:`cap`))]=255)});let r=new a(t,S,C);return r.name=`Fused Shelves / surface families`,r.minFilter=r.magFilter=n,r.needsUpdate=!0,r}var T;function E(){if(T)return T;let e=new Uint8Array(1048576).fill(128),t=12258,r=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296;x(e,512,r);for(let[t,n,i]of[[0,6100,18],[1,2800,40],[3,9600,5]])for(let a=0;a<n;a++){let n=Math.floor(r()*512),a=Math.floor(r()*512),o=(.5+r())*i,s=Math.floor(34+190*r());for(let r=0;r<o;r++){let c=a-.35*r+.04*r*r/o,l=.62+.1*i*Math.sin(Math.PI*r/o);for(let i=Math.ceil(c-l);i<=c+l;i++)e[((i&511)*512+(n+r&511))*4+t]=s}}return T=new a(e,512,512),T.minFilter=s,T.magFilter=n,T.wrapS=T.wrapT=f,T.generateMipmaps=T.needsUpdate=!0,T}var D=`
  varying vec3 here;
  varying vec4 fsFace;
  varying vec2 fsEdge;
`,O=`
  uniform sampler2D fsPalette;
  uniform float uSectionGrid;
  vec2 fsHash(vec2 p){
    vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
    v+=dot(v,v.yzx+33.33);
    return fract((v.xx+v.yz)*v.zy);
  }

  vec2 fsDye(vec2 uv){
    vec2 id=floor(uv),f=fract(uv);
    f=f*f*(3.-2.*f);
    return mix(mix(fsHash(id),fsHash(id+vec2(1,0)),f.x),
               mix(fsHash(id+vec2(0,1)),fsHash(id+vec2(1,1)),f.x),f.y)-.5;
  }

  // A scattering of short, blunt mineral chips seen through the wash.
  float fsChips(vec2 uv){
    vec2 id=floor(uv),r=fsHash(id);
    vec2 f=fract(uv)-.5-.47*(r-.5);
    float u=abs(f.x+.32*f.y),v=abs(f.y-.19*f.x);
    float d=max(.88*u+.43*v,max(v*1.35,u));
    float radius=r.x*.18+.055;
    return (1.-smoothstep(radius-.053,radius+.053,d))*smoothstep(.34,.76,r.y)*(r.x>.53?1.:-.73);
  }

  // Unequal bed lengths and widths. Joints stop at the next course, and
  // an individual slab may be split again by the veining in the atlas.
  // Result is shadow, lit shoulder, bed tint, mineral variation.
  vec4 fsBeds(vec2 uv,vec2 warp){
    float h=uv.y+.21*warp.x+.117*sin(uv.x*1.77+uv.y);
    float row=floor(h),v=fract(h);
    vec2 size=fsHash(vec2(row,13.));
    float p=uv.x*(.72+size.x*.63)+size.y*7.+.105*warp.y+.15*v;
    vec2 r=fsHash(vec2(floor(p),row));
    float u=fract(p);
    float lip=min(v,1.-v);
    float width=min(u,1.-u);
    float aa=min(.12,fwidth(h)*.5);
    float joint=1.-smoothstep(.0,.024+aa*.72,width);
    float seam=1.-smoothstep(.0,.034+aa*.74,lip);
    float fault=joint*smoothstep(.28,.72,r.y+.24*sin(v*5.)+.17*warp.x);
    float cut=max(seam*smoothstep(-.29,.49,warp.y+size.x*.46),fault);
    float ledge=smoothstep(.03,.09+aa,lip)*(1.-smoothstep(.09,.20,lip));
    return vec4(cut,ledge*v+.26*joint,r.x,size.y);
  }
  vec3 fsPaint(float id,vec3 turf,vec3 clay,vec3 sand,vec3 stone){
    return id<.5?turf:id<1.5?clay:id<2.5?sand:stone;
  }
  vec3 fsRelief(vec3 n,vec3 viewPos,float h){
    vec3 a=dFdx(viewPos),b=dFdy(viewPos);
    vec3 r1=cross(b,n),r2=cross(n,a);
    float d=dot(a,r1);
    return normalize(max(abs(d),.0000001)*n-sign(d)*(dFdx(h)*r1+dFdy(h)*r2));
  }
`,k=`
  vec2 p=here.xz;
  vec4 boundary=vec4(0.,0.,0.,1.);
  float fsWash=sin(.27*p.x+.41*p.y)+.42*sin(.87*p.x-.52*p.y);
  vec4 fsMarks=texture2D(groundPigment,p*.078+.018*fsWash);
  vec3 velvet=mix(vec3(.193,.331,.025),vec3(.53,.65,.066),.5+.19*fsWash+.21*(fsMarks.g-.5));
  velvet*=1.+.22*(fsMarks.r-.5)+.15*(fsMarks.g-.5);
  // SPILLWAY_BANK_MATERIAL
`,A=`
  float fsKind=fsFace.x,fsId=fsFace.y;
  float fsRim=fsEdge.x,fsFoot=fsEdge.y;
  vec4 fsBrush=texture2D(groundPigment,p*.112+.74);
  vec4 fsSpeck=texture2D(groundPigment,p*.25-.16);
  float fsSwell=sin(p.x*1.74+.89*p.y)+.56*sin(p.y*3.24-.76*p.x);
  vec2 fsLow=fsDye(p*.87);
  vec2 fsFines=fsDye(p*3.6+.37);
  vec2 fsWarp=.67*fsLow+.43*fsFines+.53*(fsBrush.gr-.5)+.32*(fsSpeck.rg-.5)
    +.085*vec2(fsSwell,sin(p.x*2.72-p.y*1.15));

  // On vertical faces project into the rock, across the cap project down.
  // Two charts prevent diagonal cuts from collapsing to one streak.
  vec3 fsPlane=abs(normalize(cross(dFdx(here),dFdy(here))));
  vec2 fsAxis=normalize(vec2(.001)+fsPlane.xz);
  vec2 fsChart=vec2(fsAxis.x>.80?p.y:p.x,here.y);
  if(fsKind<.5)fsChart=p;
  vec4 fsGrain=texture2D(groundPigment,fsChart*vec2(.12,.19));
  vec4 fsRough=texture2D(groundPigment,fsChart*vec2(.24,.36)+.42);
  vec2 fsFacet=fsDye(fsChart*vec2(.64,1.21));
  vec2 fsShale=fsDye(fsChart*3.1);
  vec2 fsErode=fsFacet*.73+fsShale*.37+.52*(fsGrain.gr-.5)+.31*(fsRough.gr-.5);
  float fsWave=.056*sin(fsChart.x*1.47)+.04*sin(fsChart.x*.72+fsChart.y*.85);
  vec4 fsBed=fsBeds(fsChart*vec2(.54,.768)+vec2(.05,fsWave),fsErode);
  float fsBlocks=1.+.29*(fsBed.z-.5)+.16*(fsBed.w-.5)+.22*fsBed.y;
  float fsFleck=.55*(fsGrain.b-.5)+.33*(fsRough.b-.5)+.27*(fsRough.a-.5)+.17*fsShale.y;
  float fsFlints=fsChips(fsChart*vec2(3.6,4.2))+.68*fsChips(fsChart*vec2(6.5,7.8));
  float fsSandWave=1.+.17*fsWarp.x+.04*fsSwell+.24*(fsSpeck.a-.5);
  vec3 fsSand=vec3(1.16,.745,.385)*fsSandWave;
  vec3 fsStone=mix(vec3(.248,.216,.235),vec3(.65,.525,.43),.37+.42*fsBed.z+.32*fsErode.y);
  fsStone*=fsBlocks*(1.+fsFleck-.29*fsBed.x);
  vec3 fsClay=mix(vec3(.66,.264,.096),vec3(1.10,.634,.30),.69+fsLow.y*.61+fsWarp.x*.35);
  fsClay*=1.+.19*fsWarp.y+.21*(fsBrush.a-.5)+.24*(fsSpeck.b-.5)+.27*fsFlints;
  fsClay*=mix(1.,fsBlocks-.24*fsBed.x,.64);
  vec3 fsSun=mix(vec3(.65,.182,.081),vec3(1.17,.525,.185),.46+.56*fsErode.x+.28*fsBed.w);
  fsSun*=fsBlocks*(1.+fsFleck-.31*fsBed.x+.091*fsFlints);
  vec2 fsMeadow=fsDye(p*vec2(.194,.249)+.33*fsLow);
  float fsGold=clamp(.37+fsMeadow.x+.52*fsLow.y+.25*fsFines.x,0.,1.);
  vec3 fsGreen=velvet*mix(vec3(.66,.927,.98),vec3(1.35,1.253,.91),fsGold);
  float fsMoss=smoothstep(-.10,.37,fsMeadow.y+.38*fsLow.x+.24*fsWarp.y);

  float fsBump=.001*fsSpeck.b;
  if(fsKind<.5){
    vec2 fsTexel=1./vec2(${S}.,${C}.);
    vec2 fsAt=(p+.85*fsWarp)*fsTexel;
    vec2 diagonal=fsTexel*.48;
    vec4 fsWeights=.45*texture2D(fsPalette,fsAt)+.1375*(texture2D(fsPalette,fsAt+diagonal)
      +texture2D(fsPalette,fsAt-diagonal)+texture2D(fsPalette,fsAt+diagonal*vec2(1.,-1.))
      +texture2D(fsPalette,fsAt-diagonal*vec2(1.,-1.)));
    fsWeights=smoothstep(vec4(.023),vec4(.73),fsWeights);
    float total=dot(fsWeights,vec4(1.));
    vec3 fsOwn=fsPaint(fsId,fsGreen,fsClay,fsSand,fsStone);
    vec3 surface=total<.01?fsOwn:(fsGreen*fsWeights.r+fsClay*fsWeights.g+fsSand*fsWeights.b+fsStone*fsWeights.a)/total;
    // Keep a single painted cell distinct through the soft transition.
    float fsCore=1.-smoothstep(.03,.38,length(fract(p)-.5));
    surface=mix(surface,fsOwn,fsCore*.68);
    // Weathering spreads in irregular bays along the exposed rim. The
    // crest is pale and lit, the toe is sheltered and green with grit.
    float fsLip=smoothstep(.18,.75,fsRim+.49*fsWarp.y+.092*fsSwell)*smoothstep(.0,.25,fsRim);
    float fsRoots=smoothstep(.11,.74,fsFoot+.39*fsWarp.x)*smoothstep(.0,.29,fsFoot);
    vec3 fsCrest=fsFace.z<0.?mix(fsSun,fsSand,.46):fsPaint(fsFace.z,fsGreen,fsSun,fsSand,fsStone);
    surface=mix(surface,fsCrest,fsLip*(fsFace.z<0.?(.95-.46*fsMoss):1.));
    surface=mix(surface,mix(fsClay,fsStone,.47),(.34+.21*fsMoss)*fsRoots);
    surface*=1.+fsFlints*.29*max(fsRoots,fsLip);
    surface*=mix(vec3(1.),vec3(.50,.44,.48),fsRoots);
    // Evergreen underpainting already receives contact via windFieldFor.
    diffuseColor.rgb=surface*mix(.56+.44*boundary.a,1.,fsWeights.r);
    fsBump+=.015*(fsBed.y-fsBed.x)*max(fsLip,fsWeights.g+fsWeights.a);
  }else{
    bool strand=fsKind>2.5;
    bool talus=fsKind>1.5;
    float fsUnder=talus?1.:smoothstep(.04,3.07,fsRim+.31*fsFacet.y);
    float fsOcclude=talus?1.-smoothstep(.0,.73,fsRim):1.-smoothstep(.12,1.2,fsFoot);
    float fsDamp=1.-smoothstep(-.10,.53,here.y+.087*fsErode.x);
    vec3 fsCliff=fsPaint(fsId,vec3(.32,.41,.071)*(1.+fsFleck),fsSun,fsSand*fsBlocks,fsStone);
    if(!talus){
      vec3 fsLip=fsFace.z<0.?mix(fsCliff,fsSand,.49):fsPaint(fsFace.z,fsGreen,fsSun,fsSand,fsStone);
      if(fsFace.z<0.)fsLip=mix(fsLip,vec3(.47,.53,.09),.53*fsMoss);
      fsCliff=mix(fsCliff,fsLip,1.-smoothstep(.02,.31,fsRim+.16*fsErode.x));
    }
    // Rose-coloured beds cool in deep recesses. Water staining is limited
    // to the last fraction of a block at the actual sea plane.
    float fsDeep=max(fsUnder,.83*fsOcclude);
    fsCliff*=mix(vec3(1.15,1.16,1.2),vec3(.48,.375,.45),fsDeep);
    fsCliff+=vec3(.028,.032,.072)*fsDeep;
    fsCliff*=1.-.29*fsOcclude;
    fsCliff=mix(fsCliff,vec3(.096,.091,.116)*(1.+fsFleck),.85*fsDamp);
    if(strand){
      vec3 fsBeach=fsPaint(fsFace.w,vec3(.375,.48,.067),fsClay,fsSand,fsStone);
      float fsWashline=smoothstep(.14,.55,fsRim+.19*fsWarp.y);
      fsBeach*=1.-.27*(1.-smoothstep(-.15,.014,here.y));
      fsCliff=mix(fsCliff,fsBeach,fsWashline);
    }else if(talus){
      vec4 fsLowland=texture2D(fsPalette,(p+.52*fsWarp)/vec2(${S}.,${C}.));
      vec3 fsFloor=fsLowland.r*fsGreen+fsLowland.g*fsClay+fsLowland.b*fsSand+fsLowland.a*fsStone;
      vec3 fsLoam=mix(fsClay,fsStone,.43)*(.61+.25*fsSwell*.29);
      vec3 fsToe=mix(fsLoam,fsFloor,.52+.19*fsMoss);
      fsCliff=mix(fsCliff,fsToe,smoothstep(.03,.79,fsRim+.28*fsWarp.y));
      fsCliff*=1.+.28*fsFlints-.27*fsOcclude;
    }
    diffuseColor.rgb=fsCliff;
    roughnessFactor=mix(.88,.56,fsDamp);
    fsBump=(.010*fsBed.y-.023*fsBed.x+.019*fsFleck+.005*fsFlints)*(strand?.1:1.);
  }
  vec2 fsLine=abs(fract(here.xz+.5)-.5)/max(fwidth(here.xz),vec2(.0001));
  if(fsKind<.5)diffuseColor.rgb*=1.-.31*uSectionGrid*(1.-smoothstep(.12,1.,min(fsLine.x,fsLine.y)));
`;function j(e,t,n,r){let i=new u({roughness:.94}),a={value:0},o=w(e);return i.name=`Fused Shelves / velvet, apricot, tide`,i.customProgramCacheKey=()=>[`fused-1`,r?.key??`studio`,!!t,!!n].join(`:`),i.onBeforeCompile=e=>{e.uniforms.uSectionGrid=a,e.uniforms.fsPalette={value:o},e.vertexShader=D+`attribute vec4 facies; attribute vec2 contour;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position; fsFace=facies; fsEdge=contour;`),e.fragmentShader=D+O+e.fragmentShader,t&&(e.uniforms.uPoolCut={value:t},e.fragmentShader=`uniform vec3 uPoolCut;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
if(length(here.xz-uPoolCut.xy)<uPoolCut.z) discard;`)),r?r.compile(e):(e.uniforms.groundPigment={value:E()},e.fragmentShader=`uniform sampler2D groundPigment;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+k)),e.fragmentShader=e.fragmentShader.replace(`// SPILLWAY_BANK_MATERIAL`,A).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=fsRelief(normal,-vViewPosition,fsBump*2.);`),n?.(e)},{material:i,setGrid:e=>{a.value=+e},dispose:()=>{o.dispose(),i.dispose()}}}var{sin:M,cos:N,max:P,min:F,hypot:I}=Math,L=(e,t)=>e*8+t*8192,R=(e,t,n)=>e+(t-e)*n,z=(e,t)=>y.indexOf(h(e,t));function B(n,a,s,c){let l=[],u=[],f=[],p=new Map;_(n,(e,t,n,r,i)=>{l.push(...e,...t,...n),i!==`wall`&&u.push({a:e,b:t,c:n,cell:r,face:i})},(e,t,n,r,i)=>{let a=t[0]-e[0],o=t[2]-e[2],s=I(a,o),c=[];for(let i=0;i<=4;i++){let l=i/4,u=R(e[0],t[0],l),d=R(e[2],t[2],l),f={x:u,z:d,nx:o/s,nz:-a/s,lo:R(n,r,l),hi:R(e[1],t[1],l)},m=L(u,d);p.has(m)||p.set(m,[]),p.get(m).push(f),c.push(f)}f.push({cell:i,sections:c})});let m=[],h=[],v=[],y=[],x=[];function S(e,t,r){let i=0,a=0,o=0,s=0,c=0;for(let n of p.get(L(e,r))??[])n.hi<t||n.lo>t||n.hi===n.lo||(n.lo===t?c=1:(n.hi===t&&(s=1),i+=n.nx,a+=n.nz,o++));let l=I(i,a);l>0&&(i/=l,a/=l);let u=o?1-l/o:0,d=0,f=0;if(o&&g(n,e-.01,r-.01).shape!==`ramp`&&g(n,e+.01,r-.01).shape!==`ramp`&&g(n,e-.01,r+.01).shape!==`ramp`&&g(n,e+.01,r+.01).shape!==`ramp`){let o=.5+.29*M(2.6*e+2.1*r)+.21*N(4.9*r-3.2*e);if(f=s*(.073+.061*o),d=s?-.69*f:.03*M(3.9*t+.5*e-.63*r)+.018*N(1.83*e+2.3*r+.65*t),u>.001){let o=b(n,e-.043*a,r+.043*i)>t-.01&&b(n,e+.043*a,r-.043*i)>t-.01,c=s?.136:.13;d=P(-c,F(c,d+(o?1:-1)*u*.31))}}return{nx:i,nz:a,lip:s,toe:c,px:e+d*i,py:t-f,pz:r+d*a}}function C(e,t,n,r,i,a,o,s,c,l,u,d){let f=I(r,i,a)||1,p=m.length/3;return m.push(e,t,n),h.push(r/f,i/f,a/f),v.push(o,s,c,l),y.push(u,d),p}let w=new Map;function T(e,t,n){return L(e,n)+8388608*(t+1)}function E({a:e,b:t,c:n},r){for(let[i,a]of[[e,t],[t,n],[n,e]])for(let e=0;e<4;e++){let t=e/4;r(T(R(i[0],a[0],t),R(i[1],a[1],t),R(i[2],a[2],t)))}}let D=({a:e,b:t,c:n})=>i.getNormal(new o(...e),new o(...t),new o(...n),new o);for(let e of u)if(e.face===`ramp`){let t=D(e);E(e,e=>{let n=w.get(e);n?n.add(t):w.set(e,t.clone())})}for(let e of u)e.face===`cap`&&E(e,e=>{let t=w.get(e);t&&t.y++});for(let e of w.values())e.normalize();for(let e of u){let{a:t,b:n,c:r,cell:i,face:a}=e,o=S(...t),s=S(...n),c=S(...r),l=o.lip||o.toe,u=s.lip||s.toe,d=c.lip||c.toe,f=D(e),p=z(i,a),h=i.overrides?.edge?z(i,`edge`):-1;function g(e,a){let l=1-e-a,u=t[0]*l+n[0]*e+r[0]*a,d=t[1]*l+n[1]*e+r[1]*a,m=t[2]*l+n[2]*e+r[2]*a,{px:g,py:_,pz:v,nx:y,nz:b,lip:x,toe:E}=S(u,d,m),D=P(x,.53*(o.lip*l*l+s.lip*e*e+c.lip*a*a)),O=P(E,.86*(o.toe*l+s.toe*e+c.toe*a)),k=w.get(T(u,d,m))??f;return C(g,_,v,k.x+y*x*.91,k.y,k.z+b*x*.91,0,p,h,z(i,`shore`),D,O)}if(!l&&!u&&!d)x.push(g(0,0),g(1,0),g(0,1));else{let e=g(1/3,1/3);for(let e=0;e<1;e+=l||u?.25:1)g(e,0);for(let e=0;e<1;e+=u||d?.25:1)g(1-e,e);for(let e=0;e<1;e+=d||l?.25:1)g(0,1-e);let t=m.length/3;for(let n=e+1;n<t;n++)x.push(e,n,n+1===t?e+1:n+1)}}function O(e,t){let n=0,r=0;for(;n<e.length-1||r<t.length-1;){let i=e[n],a=t[r];r===t.length-1||n<e.length-1&&m[e[n+1]*3+1]<=m[t[r+1]*3+1]?x.push(i,e[++n],a):x.push(i,t[++r],a)}}function k(e,t){let{x:r,z:i,lo:a,hi:o,nx:s,nz:c}=e[2];if(o-P(0,a)<1.9||e[0].hi!==e[4].hi||e[0].lo!==e[4].lo)return;let l=e=>{let t=M(r*45.41+i*23.11+e*65.123)*83419.77;return t-Math.floor(t)},u=.5+.29*M(.82*r+.68*i)+.21*N(1.56*r-.85*i);if(l(1)>.1+.68*u)return;let d=P(.72,a+.72)+l(4)*(o-P(0,a)-1.46),f=.48+.41*l(5);for(let e of[-1,1]){let t=r-c*e*f,a=i+s*e*f;(b(n,t-.1*s,a-.1*c)<d+.56||b(n,t+.1*s,a+.1*c)>d-.56)&&(f=.45)}let p=.12+.2*l(6),h=.33+.25*l(7),g=.14*(l(8)-.5),_=[[-1,-.54],[-.68,-1],[.62,-1],[1,-.66],[1,.56],[.64,1],[-.78,1],[-1,.67]],v=m.length/3;for(let[e,n,u]of[[-.16,1.17,1.75],[p*.68,1,.72],[p,.76,.14]])for(let[p,[m,y]]of _.entries()){let _=m*(f+.085*(l(p+10)-.5)),b=d+h*y+_*g+.11*(l(p+20)-.5),S=e+.065*(l(p+30)-.5),w=C(r-c*_*n+s*S,d+(b-d)*n,i+s*_*n+c*S,s-c*m*u,u*y,c+s*m*u,1,t,-1,2,o-b,b-a),T=p===7?w-7:w+1;w>=v+8&&x.push(w-8,w,T-8,T-8,w,T)}for(let e=v+17;e<v+23;e++)x.push(v+16,e+1,e)}function A({x:e,z:t,lo:n,nx:r,nz:i}){let a=0,o=0;for(let r of p.get(L(e,t)))r.lo===n&&r.hi>n&&(a+=r.nx,o+=r.nz);let s=I(a,o);return s>.01?{dx:a/s,dz:o/s}:{dx:r,dz:i}}for(let{sections:e,cell:t}of f){let r=z(t,`wall`),i=t.overrides?.edge?z(t,`edge`):-1,a=z(t,`shore`);k(e,r);let o,s,c=A(e[0]),l=A(e[4]);for(let[t,{x:u,z:d,nx:f,nz:m,lo:h,hi:g}]of e.entries()){let e=[],_=new Set([h,g,F(g,h+.25),P(h,g-.25)]);for(let e=Math.ceil(h);e<g;e++)_.add(e);for(let e of p.get(L(u,d)))for(let t of[e.lo,e.lo+.25,e.hi-.25,e.hi])t>h&&t<g&&_.add(t);for(let t of Array.from(_).sort((e,t)=>e-t)){let n=S(u,t,d),o=n.lip?.88:.58,s=n.lip?.95:.08*M(4.1*t+.6*u-.34*d);e.push(C(n.px,n.py,n.pz,R(f,n.nx,o),s,R(m,n.nz,o),1,r,i,a,g-t,t-h))}o&&O(o,e),o=e;let v=h<0,y=[],x=R(c.dx,l.dx,t/4),w=R(c.dz,l.dz,t/4),T=.5+.28*M(.77*u+.52*d)+.16*N(1.87*u-2.13*d)+.06*M(4.87*d+4.13*u),E=v?.55+1.12*T:.36+.86*T,D=v?.33+.29*T:h+F((g-h)*.43,.22+.28*T),k=b(n,u+E*x,d+E*w)===h?E:.045,A=v?-.28:h-.035;for(let[e,t,n]of[[1,A,.21],[.67,R(A,D,v?.31:.19),.37],[.31,R(A,D,.51),.87],[-.11,D,1.82]])y.push(C(u+e*k*x,t,d+e*k*w,x*n,1,w*n,v?3:2,r,i,a,e,0));s&&O(s,y),s=y}}let B=new d;B.setAttribute(`position`,new t(m,3)),B.setAttribute(`normal`,new t(h,3)),B.setAttribute(`facies`,new t(v,4)),B.setAttribute(`contour`,new t(y,2)),B.setIndex(x);let{material:V,setGrid:H,dispose:U}=j(n,a,s,c),W=new e(B,V);W.name=`Quarry wall faces`,W.receiveShadow=W.castShadow=!0;let G=new d;G.setAttribute(`position`,new t(l,3));let K=new e(G,V);W.raycast=(e,t)=>{K.matrixWorld.copy(W.matrixWorld);let n=t.length;K.raycast(e,t);for(let e=n;e<t.length;e++)t[e].object=W};let q=new r;return q.add(W),{group:q,mesh:W,setGrid:H,dispose:()=>{B.dispose(),G.dispose(),U()}}}function V(n,i,a,o){let s=p(n),{cols:f,rows:h}=m;if(n.voxels)return{field:s,...B(n.voxels,i,a,o)};let g=s.subdivisions,_=f*g,v=h*g,y=_+1,b=[],x=[],S=[],C=new l(0xa6ad8e),w=new l(0xb9c59e),T=new l(0xb59a7d),E=new l(7837850),D=new l;for(let e=0;e<=v;e++)for(let t=0;t<=_;t++){let n=t/g,r=e/g,i=s.values[e*y+t],a=Math.hypot(s.at(n+.5,r)-s.at(n-.5,r),s.at(n,r+.5)-s.at(n,r-.5));if(D.copy(C).lerp(w,c.smoothstep(i,.1,3.8)),D.lerp(T,c.smoothstep(a,.2,.65)),D.lerp(E,1-c.smoothstep(i,-.4,.15)),b.push(n,i,r),x.push(D.r,D.g,D.b),e<v&&t<_){let n=e*y+t;S.push(n,n+y,n+1,n+1,n+y,n+y+1)}}let O=new d;O.setAttribute(`position`,new t(b,3)),O.setAttribute(`color`,new t(x,3)),O.setIndex(S),O.computeVertexNormals();let k=new u({vertexColors:!0,roughness:.94}),A={value:0};k.customProgramCacheKey=()=>[o?.key??`valley-greybox`,!!i,!!a].join(`:`),k.onBeforeCompile=e=>{e.uniforms.uSectionGrid=A,i&&(e.uniforms.uPoolCut={value:i}),e.vertexShader=`varying vec3 here;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position;`),e.fragmentShader=`varying vec3 here;
uniform float uSectionGrid;
`+(i?`uniform vec3 uPoolCut;
`:``)+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      ${i?`if(length(here.xz-uPoolCut.xy)<uPoolCut.z) discard;`:``}
      float band=1.0-smoothstep(.04,.13,abs(fract(here.y*1.6)-.5));
      diffuseColor.rgb*=1.0-.08*band;
      vec2 d=min(fract(here.xz),1.0-fract(here.xz));
      diffuseColor.rgb*=1.0-.25*uSectionGrid*(1.0-smoothstep(.0,.06,min(d.x,d.y)));
      `),o?.compile(e),a?.(e)};let j=new e(O,k);j.name=`Quarry wall faces`,j.receiveShadow=!0;let M=new r;return M.add(j),{group:M,mesh:j,field:s,setGrid:e=>{A.value=+e},dispose:()=>{O.dispose(),k.dispose()}}}export{V as t};