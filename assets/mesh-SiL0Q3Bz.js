import{$ as e,C as t,Ht as n,Jt as r,P as i,Tt as a,X as o,Z as s,g as c,j as l,ot as u,tt as d,u as f}from"./three.module-CsR5_zU9.js";import{$ as p,Z as m,ct as h,ht as g,it as _,lt as v,mt as y,nt as b,ot as x,pt as S}from"./lake-site-BNygLS3H.js";import{t as C}from"./veins-DrbY3LBh.js";var{cols:w,rows:T}=h;function E(e){let n=new Uint8Array(w*T*4);e.cells.forEach((e,t)=>{e.h&&(n[t*4+x.indexOf(S(e,e.shape===`ramp`?`ramp`:`cap`))]=255)});let r=new t(n,w,T);return r.name=`Fused Shelves / surface families`,r.minFilter=r.magFilter=o,r.needsUpdate=!0,r}var D;function O(){if(D)return D;let e=new Uint8Array(1048576).fill(128),n=12258,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;C(e,512,r);for(let[t,n,i]of[[0,6100,18],[1,2800,40],[3,9600,5]])for(let a=0;a<n;a++){let n=Math.floor(r()*512),a=Math.floor(r()*512),o=(.5+r())*i,s=Math.floor(34+190*r());for(let r=0;r<o;r++){let c=a-.35*r+.04*r*r/o,l=.62+.1*i*Math.sin(Math.PI*r/o);for(let i=Math.ceil(c-l);i<=c+l;i++)e[((i&511)*512+(n+r&511))*4+t]=s}}return D=new t(e,512,512),D.minFilter=s,D.magFilter=o,D.wrapS=D.wrapT=a,D.generateMipmaps=D.needsUpdate=!0,D}var k=`
  varying vec3 here;
  varying vec4 fsFace;
  varying vec2 fsEdge;
  varying float fsIndigo;
`,A=`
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
`,j=`
  vec2 p=here.xz;
  vec4 boundary=vec4(0.,0.,0.,1.);
  float fsWash=sin(.27*p.x+.41*p.y)+.42*sin(.87*p.x-.52*p.y);
  vec4 fsMarks=texture2D(groundPigment,p*.078+.018*fsWash);
  vec3 velvet=mix(vec3(.193,.331,.025),vec3(.53,.65,.066),.5+.19*fsWash+.21*(fsMarks.g-.5));
  velvet*=1.+.22*(fsMarks.r-.5)+.15*(fsMarks.g-.5);
  // SPILLWAY_BANK_MATERIAL
`,M=`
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
    vec2 fsTexel=1./vec2(${w}.,${T}.);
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
      vec4 fsLowland=texture2D(fsPalette,(p+.52*fsWarp)/vec2(${w}.,${T}.));
      vec3 fsFloor=fsLowland.r*fsGreen+fsLowland.g*fsClay+fsLowland.b*fsSand+fsLowland.a*fsStone;
      vec3 fsLoam=mix(fsClay,fsStone,.43)*(.61+.25*fsSwell*.29);
      vec3 fsToe=mix(fsLoam,fsFloor,.52+.19*fsMoss);
      fsCliff=mix(fsCliff,fsToe,smoothstep(.03,.79,fsRim+.28*fsWarp.y));
      fsCliff*=1.+.28*fsFlints-.27*fsOcclude;
    }
    float recess=clamp(fsIndigo,0.,1.);
    diffuseColor.rgb=mix(fsCliff,vec3(.034,.009,.057),smoothstep(.07,.87,recess)*.94);
    roughnessFactor=mix(.88,.56,fsDamp);
    fsBump=(.010*fsBed.y-.023*fsBed.x+.019*fsFleck+.005*fsFlints)*(strand?.1:1.);
  }
  vec2 fsLine=abs(fract(here.xz+.5)-.5)/max(fwidth(here.xz),vec2(.0001));
  if(fsKind<.5)diffuseColor.rgb*=1.-.31*uSectionGrid*(1.-smoothstep(.12,1.,min(fsLine.x,fsLine.y)));
`;function N(e,t,n,r){let i=new u({roughness:.94}),a={value:0},o=E(e);return i.name=`Fused Shelves / velvet, apricot, tide`,i.customProgramCacheKey=()=>[`fused-2`,r?.key??`studio`,!!t,!!n].join(`:`),i.onBeforeCompile=e=>{e.uniforms.uSectionGrid=a,e.uniforms.fsPalette={value:o},e.vertexShader=k+`attribute vec4 facies; attribute vec2 contour; attribute float indigoDepth;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position; fsFace=facies; fsEdge=contour; fsIndigo=indigoDepth;`),e.fragmentShader=k+A+e.fragmentShader,t&&(e.uniforms.uPoolCut={value:t},e.fragmentShader=`uniform vec3 uPoolCut;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
if(length(here.xz-uPoolCut.xy)<uPoolCut.z) discard;`)),r?r.compile(e):(e.uniforms.groundPigment={value:O()},e.fragmentShader=`uniform sampler2D groundPigment;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+j)),e.fragmentShader=e.fragmentShader.replace(`// SPILLWAY_BANK_MATERIAL`,M).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float mineralEdge=sin(here.x*21.+here.z*18.+here.y*14.);
totalEmissiveRadiance+=vec3(.18,.032,.46)*smoothstep(.13,.5,fsIndigo)*(1.-smoothstep(.61,.96,fsIndigo))*(.21+.23*mineralEdge*mineralEdge);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=fsRelief(normal,-vViewPosition,fsBump*2.);`),n?.(e)},{material:i,setGrid:e=>{a.value=+e},dispose:()=>{o.dispose(),i.dispose()}}}var{sin:P,cos:F,max:I,min:L,hypot:R}=Math,z=(e,t)=>e*8+t*8192,B=(e,t,n)=>e+(t-e)*n,V=(e,t)=>x.indexOf(S(e,t));function H(e,t,a,o,s=[]){let c=[],u=[],h=[],_=new Map,b=new Map,x=new Map(p(e,s).map(e=>[m(e.wall),e.pocket]));y(e,(e,t,n,r,i)=>{c.push(...e,...t,...n),i!==`wall`&&u.push({a:e,b:t,c:n,cell:r,face:i})},(e,t,n,r,i)=>{let a=t[0]-e[0],o=t[2]-e[2],s=R(a,o),c=[],l=o/s,u=-a/s,d=(e[0]+t[0])/2,f=(e[2]+t[2])/2,p=u<-.99?0:l>.99?1:u>.99?2:3,g=Math.floor(d-.1*l),v=Math.floor(f-.1*u),y=I(n,r),S=L(e[1],t[1]),C=(Math.abs(l)>.99||Math.abs(u)>.99)&&s>.99&&S-y>=1?x.get(m({x:g,z:v,side:p})):void 0,w=C?16:4;for(let i=0;i<=w;i++){let l=i/w,u=B(e[0],t[0],l),d=B(e[2],t[2],l),f={x:u,z:d,nx:o/s,nz:-a/s,lo:B(n,r,l),hi:B(e[1],t[1],l)},p=z(u,d);if(_.has(p)||_.set(p,[]),_.get(p).push(f),C&&(i===0||i===w)){let e=b.get(p)??new Set;for(let t=-8;t<=8;t++)e.add(C.centre+t*C.height*.19);b.set(p,e)}c.push(f)}h.push({cell:i,sections:c,pocket:C,cx:d,cz:f})});let S=[],C=[],w=[],T=[],E=[],D=[];function O(t,n,r){let i=0,a=0,o=0,s=0,c=0;for(let e of _.get(z(t,r))??[])e.hi<n||e.lo>n||e.hi===e.lo||(e.lo===n?c=1:(e.hi===n&&(s=1),i+=e.nx,a+=e.nz,o++));let l=R(i,a);l>0&&(i/=l,a/=l);let u=o?1-l/o:0,d=0,f=0;if(o&&v(e,t-.01,r-.01).shape!==`ramp`&&v(e,t+.01,r-.01).shape!==`ramp`&&v(e,t-.01,r+.01).shape!==`ramp`&&v(e,t+.01,r+.01).shape!==`ramp`){let o=.5+.29*P(2.6*t+2.1*r)+.21*F(4.9*r-3.2*t);if(f=s*(.073+.061*o),d=s?-.69*f:.03*P(3.9*n+.5*t-.63*r)+.018*F(1.83*t+2.3*r+.65*n),u>.001){let o=g(e,t-.043*a,r+.043*i)>n-.01&&g(e,t+.043*a,r-.043*i)>n-.01,c=s?.136:.13;d=I(-c,L(c,d+(o?1:-1)*u*.31))}}return{nx:i,nz:a,lip:s,toe:c,px:t+d*i,py:n-f,pz:r+d*a}}function k(e,t,n,r,i,a,o,s,c,l,u,d,f=0){let p=R(r,i,a)||1,m=S.length/3;return S.push(e,t,n),C.push(r/p,i/p,a/p),w.push(o,s,c,l),T.push(u,d),D.push(f),m}let A=new Map;function j(e,t,n){return z(e,n)+8388608*(t+1)}function M({a:e,b:t,c:n},r){for(let[i,a]of[[e,t],[t,n],[n,e]])for(let e=0;e<4;e++){let t=e/4;r(j(B(i[0],a[0],t),B(i[1],a[1],t),B(i[2],a[2],t)))}}let H=({a:e,b:t,c:i})=>n.getNormal(new r(...e),new r(...t),new r(...i),new r);for(let e of u)if(e.face===`ramp`){let t=H(e);M(e,e=>{let n=A.get(e);n?n.add(t):A.set(e,t.clone())})}for(let e of u)e.face===`cap`&&M(e,e=>{let t=A.get(e);t&&t.y++});for(let e of A.values())e.normalize();for(let e of u){let{a:t,b:n,c:r,cell:i,face:a}=e,o=O(...t),s=O(...n),c=O(...r),l=o.lip||o.toe,u=s.lip||s.toe,d=c.lip||c.toe,f=H(e),p=V(i,a),m=i.overrides?.edge?V(i,`edge`):-1;function h(e,a){let l=1-e-a,u=t[0]*l+n[0]*e+r[0]*a,d=t[1]*l+n[1]*e+r[1]*a,h=t[2]*l+n[2]*e+r[2]*a,{px:g,py:_,pz:v,nx:y,nz:b,lip:x,toe:S}=O(u,d,h),C=I(x,.53*(o.lip*l*l+s.lip*e*e+c.lip*a*a)),w=I(S,.86*(o.toe*l+s.toe*e+c.toe*a)),T=A.get(j(u,d,h))??f;return k(g,_,v,T.x+y*x*.91,T.y,T.z+b*x*.91,0,p,m,V(i,`shore`),C,w)}if(!l&&!u&&!d)E.push(h(0,0),h(1,0),h(0,1));else{let e=h(1/3,1/3);for(let e=0;e<1;e+=l||u?.25:1)h(e,0);for(let e=0;e<1;e+=u||d?.25:1)h(1-e,e);for(let e=0;e<1;e+=d||l?.25:1)h(0,1-e);let t=S.length/3;for(let n=e+1;n<t;n++)E.push(e,n,n+1===t?e+1:n+1)}}function U(e,t){let n=0,r=0;for(;n<e.length-1||r<t.length-1;){let i=e[n],a=t[r];r===t.length-1||n<e.length-1&&S[e[n+1]*3+1]<=S[t[r+1]*3+1]?E.push(i,e[++n],a):E.push(i,t[++r],a)}}function W(t,n){let{x:r,z:i,lo:a,hi:o,nx:s,nz:c}=t[2];if(o-I(0,a)<1.9||t[0].hi!==t[4].hi||t[0].lo!==t[4].lo)return;let l=e=>{let t=P(r*45.41+i*23.11+e*65.123)*83419.77;return t-Math.floor(t)},u=.5+.29*P(.82*r+.68*i)+.21*F(1.56*r-.85*i);if(l(1)>.1+.68*u)return;let d=I(.72,a+.72)+l(4)*(o-I(0,a)-1.46),f=.48+.41*l(5);for(let t of[-1,1]){let n=r-c*t*f,a=i+s*t*f;(g(e,n-.1*s,a-.1*c)<d+.56||g(e,n+.1*s,a+.1*c)>d-.56)&&(f=.45)}let p=.12+.2*l(6),m=.33+.25*l(7),h=.14*(l(8)-.5),_=[[-1,-.54],[-.68,-1],[.62,-1],[1,-.66],[1,.56],[.64,1],[-.78,1],[-1,.67]],v=S.length/3;for(let[e,t,u]of[[-.16,1.17,1.75],[p*.68,1,.72],[p,.76,.14]])for(let[p,[g,y]]of _.entries()){let _=g*(f+.085*(l(p+10)-.5)),b=d+m*y+_*h+.11*(l(p+20)-.5),x=e+.065*(l(p+30)-.5),S=k(r-c*_*t+s*x,d+(b-d)*t,i+s*_*t+c*x,s-c*g*u,u*y,c+s*g*u,1,n,-1,2,o-b,b-a),C=p===7?S-7:S+1;S>=v+8&&E.push(S-8,S,C-8,C-8,S,C)}for(let e=v+17;e<v+23;e++)E.push(v+16,e+1,e)}function G({x:e,z:t,lo:n,nx:r,nz:i}){let a=0,o=0;for(let r of _.get(z(e,t)))r.lo===n&&r.hi>n&&(a+=r.nx,o+=r.nz);let s=R(a,o);return s>.01?{dx:a/s,dz:o/s}:{dx:r,dz:i}}for(let{sections:t,cell:n,pocket:r,cx:i,cz:a}of h){let o=r||x.size>0&&t.some(e=>{let t=e.nz<-.99?0:e.nx>.99?1:e.nz>.99?2:3;return x.has(m({x:Math.floor(e.x-.11*e.nx),z:Math.floor(e.z-.11*e.nz),side:t}))}),s=V(n,`wall`),c=n.overrides?.edge?V(n,`edge`):-1,l=V(n,`shore`);o||W(t,s);let u,d,f=G(t[0]),p=G(t[t.length-1]);for(let[n,{x:o,z:m,nx:h,nz:v,lo:y,hi:x}]of t.entries()){let S=[],C=new Set([y,x,L(x,y+.25),I(y,x-.25)]);for(let e=Math.ceil(y);e<x;e++)C.add(e);for(let e of _.get(z(o,m)))for(let t of[e.lo,e.lo+.25,e.hi-.25,e.hi])t>y&&t<x&&C.add(t);let w=b.get(z(o,m));if(w)for(let e of w)e>y&&e<x&&C.add(e);if(r)for(let e=-8;e<=8;e++){let t=r.centre+e*r.height*.19;t>y&&t<x&&C.add(t)}for(let e of Array.from(C).sort((e,t)=>e-t)){let t=O(o,e,m),n=t.lip?.88:.58,u=t.lip?.95:.08*P(4.1*e+.6*o-.34*m),d=(o-i)*Math.abs(v)+(m-a)*Math.abs(h),f=r&&e>y+.025&&e<x-.025?r.depth(d,e):0,p=f?(r.depth(d+.015,e)-r.depth(d-.015,e))/.03:0,g=f?(r.depth(d,e+.015)-r.depth(d,e-.015))/.03:0;S.push(k(t.px-f*h,t.py,t.pz-f*v,B(h,t.nx,n)+p*Math.abs(v),u+g,B(v,t.nz,n)+p*Math.abs(h),1,s,c,l,x-e,e-y,f/.41))}u&&U(u,S),u=S;let T=y<0,E=[],D=n/(t.length-1),A=B(f.dx,p.dx,D),j=B(f.dz,p.dz,D),M=.5+.28*P(.77*o+.52*m)+.16*F(1.87*o-2.13*m)+.06*P(4.87*m+4.13*o),N=T?.55+1.12*M:.36+.86*M,R=T?.33+.29*M:y+L((x-y)*.43,.22+.28*M),V=g(e,o+N*A,m+N*j)===y?N:.045,H=T?-.28:y-.035;for(let[e,t,n]of[[1,H,.21],[.67,B(H,R,T?.31:.19),.37],[.31,B(H,R,.51),.87],[-.11,R,1.82]])E.push(k(o+e*V*A,t,m+e*V*j,A*n,1,j*n,T?3:2,s,c,l,e,0));d&&U(d,E),d=E}}let K=new f;K.setAttribute(`position`,new l(S,3)),K.setAttribute(`normal`,new l(C,3)),K.setAttribute(`facies`,new l(w,4)),K.setAttribute(`contour`,new l(T,2)),K.setAttribute(`indigoDepth`,new l(D,1)),K.setIndex(E);let{material:q,setGrid:J,dispose:Y}=N(e,t,a,o),X=new d(K,q);X.name=`Quarry wall faces`,X.receiveShadow=X.castShadow=!0;let Z=new f;Z.setAttribute(`position`,new l(c,3));let Q=new d(Z,q);X.raycast=(e,t)=>{Q.matrixWorld.copy(X.matrixWorld);let n=t.length;Q.raycast(e,t);for(let e=n;e<t.length;e++)t[e].object=X};let $=new i;return $.add(X),{group:$,mesh:X,setGrid:J,dispose:()=>{K.dispose(),Z.dispose(),Y()}}}function U(t,n,r,a,o=[]){let s=_(t),{cols:p,rows:m}=b;if(t.voxels)return{field:s,...H(t.voxels,n,r,a,o)};let h=s.subdivisions,g=p*h,v=m*h,y=g+1,x=[],S=[],C=[],w=new c(0xa6ad8e),T=new c(0xb9c59e),E=new c(0xb59a7d),D=new c(7837850),O=new c;for(let t=0;t<=v;t++)for(let n=0;n<=g;n++){let r=n/h,i=t/h,a=s.values[t*y+n],o=Math.hypot(s.at(r+.5,i)-s.at(r-.5,i),s.at(r,i+.5)-s.at(r,i-.5));if(O.copy(w).lerp(T,e.smoothstep(a,.1,3.8)),O.lerp(E,e.smoothstep(o,.2,.65)),O.lerp(D,1-e.smoothstep(a,-.4,.15)),x.push(r,a,i),S.push(O.r,O.g,O.b),t<v&&n<g){let e=t*y+n;C.push(e,e+y,e+1,e+1,e+y,e+y+1)}}let k=new f;k.setAttribute(`position`,new l(x,3)),k.setAttribute(`color`,new l(S,3)),k.setIndex(C),k.computeVertexNormals();let A=new u({vertexColors:!0,roughness:.94}),j={value:0};A.customProgramCacheKey=()=>[a?.key??`valley-greybox`,!!n,!!r].join(`:`),A.onBeforeCompile=e=>{e.uniforms.uSectionGrid=j,n&&(e.uniforms.uPoolCut={value:n}),e.vertexShader=`varying vec3 here;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position;`),e.fragmentShader=`varying vec3 here;
uniform float uSectionGrid;
`+(n?`uniform vec3 uPoolCut;
`:``)+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      ${n?`if(length(here.xz-uPoolCut.xy)<uPoolCut.z) discard;`:``}
      float band=1.0-smoothstep(.04,.13,abs(fract(here.y*1.6)-.5));
      diffuseColor.rgb*=1.0-.08*band;
      vec2 d=min(fract(here.xz),1.0-fract(here.xz));
      diffuseColor.rgb*=1.0-.25*uSectionGrid*(1.0-smoothstep(.0,.06,min(d.x,d.y)));
      `),a?.compile(e),r?.(e)};let M=new d(k,A);M.name=`Quarry wall faces`,M.receiveShadow=!0;let N=new i;return N.add(M),{group:N,mesh:M,field:s,setGrid:e=>{j.value=+e},dispose:()=>{k.dispose(),A.dispose()}}}export{U as t};