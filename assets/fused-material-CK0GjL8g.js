//# allFunctionsCalledOnLoad
import{Hn as e,Rn as t,Wi as n,ft as r,mr as i,no as a}from"./three.core-DYovrwfO.js";import{a as o,v as s,w as c}from"./voxels-pESDGknV.js";import{t as l}from"./veins-DrbY3LBh.js";var u=new WeakMap;function d(e){let{cols:n,rows:i}=c(e),a=new Uint8Array(n*i*4);e.cells.forEach((e,t)=>{e.h&&(a[t*4+o.indexOf(s(e,e.shape===`ramp`||e.beach?`ramp`:`cap`))]=255)});let l=new r(a,n,i);return l.name=`Fused Shelves / surface families`,l.minFilter=l.magFilter=t,l.needsUpdate=!0,l}var f;function p(){if(f)return f;let i=new Uint8Array(1048576).fill(128),a=12258,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;l(i,512,o);for(let[e,t,n]of[[0,6100,18],[1,2800,40],[3,9600,5]])for(let r=0;r<t;r++){let t=Math.floor(o()*512),r=Math.floor(o()*512),a=(.5+o())*n,s=Math.floor(34+190*o());for(let o=0;o<a;o++){let c=r-.35*o+.04*o*o/a,l=.62+.1*n*Math.sin(Math.PI*o/a);for(let n=Math.ceil(c-l);n<=c+l;n++)i[((n&511)*512+(t+o&511))*4+e]=s}}return f=new r(i,512,512),f.minFilter=e,f.magFilter=t,f.wrapS=f.wrapT=n,f.generateMipmaps=f.needsUpdate=!0,f}var m=`
  varying vec3 here;
  varying vec4 fsFace;
  varying vec2 fsEdge;
  varying float fsIndigo;
`,h=`
  uniform sampler2D fsPalette;
  uniform vec2 fsBoard;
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
`,g=`
  vec2 p=here.xz;
  vec4 boundary=vec4(0.,0.,0.,1.);
  float fsWash=sin(.27*p.x+.41*p.y)+.42*sin(.87*p.x-.52*p.y);
  vec4 fsMarks=texture2D(groundPigment,p*.078+.018*fsWash);
  vec3 velvet=mix(vec3(.193,.331,.025),vec3(.53,.65,.066),.5+.19*fsWash+.21*(fsMarks.g-.5));
  velvet*=1.+.22*(fsMarks.r-.5)+.15*(fsMarks.g-.5);
  // SPILLWAY_BANK_MATERIAL
`,_=`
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
  if(fsKind<-.5){
    // Wet sand darkens at the actual grade. Return to the ordinary dry
    // palette where the beach meets an untouched level-one shelf.
    float y=here.y+.11*fsWarp.x+.05*fsSwell;
    float damp=1.-smoothstep(.02,.47,y);
    float dry=smoothstep(.04,.44,y)*(1.-smoothstep(.60,.97,y));
    fsSand*=mix(vec3(1.),vec3(.57,.68,.76),damp)+dry*vec3(.03,.13,.29);
  }
  vec3 fsStone=mix(vec3(.248,.216,.235),vec3(.65,.525,.43),.37+.42*fsBed.z+.32*fsErode.y);
  fsStone*=fsBlocks*(1.+fsFleck-.29*fsBed.x);
  if(fsId>3.5){
    vec3 basalt=mix(vec3(.052,.047,.061),vec3(.30,.277,.294),.26+.44*fsBed.z+.43*fsErode.y);
    vec3 scoria=mix(vec3(.36,.044,.023),vec3(1.31,.277,.047),.43+.58*fsBed.z+.7*fsErode.x);
    fsStone=(fsId<4.5?basalt:scoria)*fsBlocks*(1.+fsFleck-.38*fsBed.x+.17*fsFlints);
  }
  vec3 fsClay=mix(vec3(.66,.264,.096),vec3(1.10,.634,.30),.69+fsLow.y*.61+fsWarp.x*.35);
  fsClay*=1.+.19*fsWarp.y+.21*(fsBrush.a-.5)+.24*(fsSpeck.b-.5)+.27*fsFlints;
  fsClay*=mix(1.,fsBlocks-.24*fsBed.x,.64);
  vec3 fsSun=mix(vec3(.65,.182,.081),vec3(1.17,.525,.185),.46+.56*fsErode.x+.28*fsBed.w);
  fsSun*=fsBlocks*(1.+fsFleck-.31*fsBed.x+.091*fsFlints);
  vec2 fsMeadow=fsDye(p*vec2(.194,.249)+.33*fsLow);
  float fsGold=clamp(.37+fsMeadow.x+.52*fsLow.y+.25*fsFines.x,0.,1.);
  vec3 fsGreen=velvet*mix(vec3(.66,.927,.98),vec3(1.35,1.253,.91),fsGold);
  float fsMoss=smoothstep(-.10,.37,fsMeadow.y+.38*fsLow.x+.24*fsWarp.y);

  // COAST_PIGMENT
  float fsBump=.001*fsSpeck.b;
  if(fsKind<.5){
    vec2 fsTexel=1./fsBoard;
    vec2 fsAt=(here.xz+.85*fsWarp)*fsTexel;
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
    if(fsId>3.5&&fsFace.z<0.)fsCrest=mix(fsStone,fsSand,.17);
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
      if(fsId>3.5&&fsFace.z<0.)fsLip=mix(fsStone,fsSand,.16);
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
      vec4 fsLowland=texture2D(fsPalette,(here.xz+.52*fsWarp)/fsBoard);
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
  // COAST_WEATHER
  vec2 fsLine=abs(fract(here.xz+.5)-.5)/max(fwidth(here.xz),vec2(.0001));
  if(fsKind<.5)diffuseColor.rgb*=1.-.31*uSectionGrid*(1.-smoothstep(.12,1.,min(fsLine.x,fsLine.y)));
`;function v(e,t,n,r){let o=new i({roughness:.94}),s={value:0},l=d(e);return o.name=`Fused Shelves / velvet, apricot, tide`,o.customProgramCacheKey=()=>[`fused-2`,r?.key??`studio`,!!t,!!n].join(`:`),o.onBeforeCompile=i=>{i.uniforms.uSectionGrid=s,i.uniforms.fsPalette={value:l};let{cols:d,rows:f}=c(e);if(i.uniforms.fsBoard={value:new a(d,f)},i.vertexShader=m+`attribute vec4 facies; attribute vec2 contour; attribute float indigoDepth;
`+i.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position; fsFace=facies; fsEdge=contour; fsIndigo=indigoDepth;`),i.fragmentShader=m+h+i.fragmentShader,t&&(i.uniforms.uPoolCut={value:t},i.fragmentShader=`uniform vec3 uPoolCut;
`+i.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
if(length(here.xz-uPoolCut.xy)<uPoolCut.z) discard;`)),!r||r.keepTurf){let e=u.get(o);i.uniforms.groundPigment={value:(e?.pigment??p)()},i.fragmentShader=`uniform sampler2D groundPigment;
`+i.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+(e?.glsl??g))}r?.compile(i),i.fragmentShader=i.fragmentShader.replace(`// SPILLWAY_BANK_MATERIAL`,_).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float mineralEdge=sin(here.x*21.+here.z*18.+here.y*14.);
totalEmissiveRadiance+=vec3(.18,.032,.46)*smoothstep(.13,.5,fsIndigo)*(1.-smoothstep(.61,.96,fsIndigo))*(.21+.23*mineralEdge*mineralEdge);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=fsRelief(normal,-vViewPosition,fsBump*2.);`),n?.(i)},{material:o,setGrid:e=>{s.value=+e},dispose:()=>{l.dispose(),o.dispose()}}}export{u as n,v as t};