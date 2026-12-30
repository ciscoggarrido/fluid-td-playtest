//# allFunctionsCalledOnLoad
import{f as e,o as t,t as n}from"./pool-cut-CsN9lCyf.js";import{D as r,N as i,f as a,k as o}from"./voxels-CT1xHnRs.js";import{Hn as s,Rn as c,Wi as l,ft as u,mr as d,no as f}from"./three.core-DYovrwfO.js";import{t as p}from"./ahead-BrBf4YDg.js";import{o as m}from"./polish-CSwFPsBQ.js";import{ct as h,it as g,nt as _,rt as v,st as y}from"./surface-q3IH6K6p.js";import{t as b}from"./art-pass-BnT88r0_.js";import{t as x}from"./nap-tone-ChVKhOSz.js";import{m as S,u as C}from"./glsl-BcxHEgWQ.js";function w(){let t=new Uint8Array(1048576).fill(128),n=12258,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;e(t,512,r);for(let[e,n,i]of[[0,6100,18],[1,2800,40],[3,9600,5]])for(let a=0;a<n;a++){let n=Math.floor(r()*512),a=Math.floor(r()*512),o=(.5+r())*i,s=Math.floor(34+190*r());for(let r=0;r<o;r++){let c=a-.35*r+.04*r*r/o,l=.62+.1*i*Math.sin(Math.PI*r/o);for(let i=Math.ceil(c-l);i<=c+l;i++)t[((i&511)*512+(n+r&511))*4+e]=s}}return t}var T=`
  vec4 fsStones(vec2 uv,float share,float edge){
    vec2 id=floor(uv),f=fract(uv);
    vec4 found=vec4(0.);
    float shade=0.;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
      vec2 to=vec2(float(i),float(j)),s=fsHash(id+to+77.);
      if(s.y>share)continue;
      vec2 r=fsHash(id+to+31.),d=f-to-.5-.62*(r-.5);
      float turn=6.283*s.x,radius=.13+.25*r.x*r.x;
      // Out of reach of the stone (1.63 of its radius) and of its shade (2.131).
      if(dot(d,d)>4.55*radius*radius)continue;
      d=vec2(cos(turn)*d.x+sin(turn)*d.y,cos(turn)*d.y-sin(turn)*d.x)*vec2(1.,1.35);
      // Not quite round: worn corners.
      float far=pow(pow(abs(d.x),2.6)+pow(abs(d.y),2.6),1./2.6)/radius;
      float mine=1.-smoothstep(1.-.35*min(1.,edge/radius),1.+.5*min(1.,edge/radius),far);
      if(mine>found.x)found=vec4(mine,sqrt(max(0.,1.-far*far)),.35+.65*r.y,0.);
      shade=max(shade,1.-smoothstep(.75,1.7,length(d-radius*vec2(.25,.35))/radius));
    }
    found.w=shade*(1.-found.x);
    return found;
  }
`,E=`
  float fsStoneHigh=0.,fsWide=fwidth(here.x)+fwidth(here.z);
  // Only where some of it shows, which is a small part of the land: this is the dearest paint there is.
  bool fsSoil=fsKind<.5&&fsKind>-.5;
  #ifdef FS_BLEND
  fsSoil=fsSoil&&(fsMix.g>0.||fsId>=.5&&fsId<1.5||fsFoot>0.);
  #endif
  if(fsSoil){
    vec2 fsT=1./fsSheet,fsAtSoil=(here.xz+.5*fsWarp)*fsT;
    float fsNear=0.;
    for(int i=0;i<8;i++){float a=.785398*float(i);fsNear+=.125*textureLod(fsPalette,fsAtSoil+vec2(cos(a),sin(a))*fsT*1.9,0.).g;}
    #ifdef FS_BLEND
    float fsMud=fsMix.g;
    #else
    float fsMud=fsNear;
    #endif
    float fsTrod=smoothstep(.62,1.,fsNear+.16*fsLow.x+.1*fsFines.y);
    float fsGritty=.5*(fsBrush.a-.5)+.5*(fsSpeck.b-.5);
    vec3 fsEarth=mix(vec3(.46,.235,.115),vec3(.88,.56,.335),.28+.62*fsTrod+.35*fsLow.y+.16*fsFines.x);
    fsEarth*=1.+.36*fsGritty+.10*fsWarp.x;${b(`terrain`)?`
    // Keep both sizes at the damp verge. Open the worn strip, leaving occasional embedded stones.
    float fsTrack=smoothstep(.12,.94,fsTrod);
    vec4 fsBig=fsStones(here.xz*1.15,mix(.42,.055,fsTrack),1.15*fsWide);
    vec4 fsSmall=fsStones(here.xz*3.1+7.3,mix(.42,.065,fsTrack),3.1*fsWide);
    // Let the earth show through fine gravel. Match the shadow and relief to its coverage.
    fsSmall*=vec4(1.-.32*fsTrack,1.,1.,1.-.32*fsTrack);`:`
    vec4 fsBig=fsStones(here.xz*1.15,mix(.42,.13,fsTrod),1.15*fsWide),fsSmall=fsStones(here.xz*3.1+7.3,mix(.42,.16,fsTrod),3.1*fsWide);`}
    vec3 fsPale=vec3(.80,.66,.55),fsDull=vec3(.40,.31,.29);
    fsEarth*=1.-.42*max(fsBig.w,.7*fsSmall.w);
    fsEarth=mix(fsEarth,mix(fsDull,fsPale,fsSmall.z)*(.72+.36*fsSmall.y),.85*fsSmall.x);
    fsEarth=mix(fsEarth,mix(fsDull,fsPale,fsBig.z)*(.70+.38*fsBig.y)*(1.+.3*fsGritty),fsBig.x);
    // Under the grass there are none.
    fsStoneHigh=smoothstep(.45,.6,fsMud)*max(fsBig.x*fsBig.y,.45*fsSmall.x*fsSmall.y);
    fsClay=fsEarth;
  }
`,D=new WeakMap,O=4;function k(e,t){let{cols:o,rows:s}=i(e),l=t?.dots,d=s+O,p=l?Math.max(o+O,l.wide):o,m=l?d+l.deep:s,h=new Uint8Array(p*m*4);if(e.cells.forEach((e,t)=>{e.h&&(h[(t%o+Math.floor(t/o)*p)*4+a.indexOf(r(e,e.shape===`ramp`||e.beach?`ramp`:`cap`))]=255)}),l){for(let e=0;e<s;e++)for(let t=o;t<o+O;t++)h.copyWithin((t+e*p)*4,(o-1+e*p)*4,(o+e*p)*4);for(let e=s;e<d;e++)h.copyWithin(e*p*4,(s-1)*p*4,s*p*4);for(let e=0;e<l.deep;e++)for(let t=0;t<l.wide;t++)h[(t+(e+d)*p)*4]=l.data[t+e*l.wide]}let g=new u(h,p,m);return g.name=`Fused Shelves / surface families`,g.minFilter=g.magFilter=c,g.needsUpdate=!0,{tex:g,size:new f(p,m),cut:l?n(l,`fsPalette`,p,m,d):t}}var A;function j(){return A||(A=new u(p(`studio brush`,w),512,512),A.minFilter=s,A.magFilter=c,A.wrapS=A.wrapT=l,A.generateMipmaps=A.needsUpdate=!0,A)}var M=`
  varying vec3 here;
  varying vec4 fsFace;
  varying vec2 fsEdge;
  varying float fsIndigo;
  #ifdef FS_BLEND
  varying vec4 fsMix;
  #endif
`,N=`
  uniform sampler2D fsPalette;
  uniform vec2 fsBoard, fsSheet;
  ${C.head}  uniform float uSectionGrid;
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
  // reach is how fast the beds' height changes from pixel to pixel.
  float fsBedHeight(vec2 uv,vec2 warp){return uv.y+.21*warp.x+.117*sin(uv.x*1.77+uv.y);}
  vec4 fsBeds(vec2 uv,vec2 warp,float reach){
    float h=fsBedHeight(uv,warp);
    float row=floor(h),v=fract(h);
    vec2 size=fsHash(vec2(row,13.));
    float p=uv.x*(.72+size.x*.63)+size.y*7.+.105*warp.y+.15*v;
    vec2 r=fsHash(vec2(floor(p),row));
    float u=fract(p);
    float lip=min(v,1.-v);
    float width=min(u,1.-u);
    float aa=min(.12,reach*.5);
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
${y?T:``}  vec3 fsRelief(vec3 n,vec3 viewPos,float h){
    vec3 a=dFdx(viewPos),b=dFdy(viewPos);
    vec3 r1=cross(b,n),r2=cross(n,a);
    float d=dot(a,r1);
    return normalize(max(abs(d),.0000001)*n-sign(d)*(dFdx(h)*r1+dFdy(h)*r2));
  }
`,P=`
  vec2 p=here.xz;
  vec4 boundary=vec4(0.,0.,0.,1.);
  float fsWash=sin(.27*p.x+.41*p.y)+.42*sin(.87*p.x-.52*p.y);
  vec4 fsMarks=texture2D(groundPigment,p*.078+.018*fsWash);
  vec3 velvet=mix(vec3(.193,.331,.025),vec3(.53,.65,.066),.5+.19*fsWash+.21*(fsMarks.g-.5));
  velvet*=1.+.22*(fsMarks.r-.5)+.15*(fsMarks.g-.5);
  // SPILLWAY_BANK_MATERIAL
`,F=`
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
  #ifdef PAINTED_ONCE
  vec3 fsPlane=abs(normalize(valeNormal));
  #else
  vec3 fsPlane=abs(normalize(cross(dFdx(here),dFdy(here))));
  #endif
  vec2 fsAxis=normalize(vec2(.001)+fsPlane.xz);
  vec2 fsChart=vec2(fsAxis.x>.80?p.y:p.x,here.y);
  if(fsKind<.5)fsChart=p;
  vec4 fsGrain=texture2D(groundPigment,fsChart*vec2(.12,.19));
  vec4 fsRough=texture2D(groundPigment,fsChart*vec2(.24,.36)+.42);
  // A weak card (meadow/lighter.ts) works the rock out only where some shows: not on a cap whose neighbours are all
  // turf, which is most of the view.
  #ifdef FS_LIGHT
  float fsReach=.768*fwidth(fsChart.y)*1.15;
  vec2 fsFacet=vec2(0.),fsShale=vec2(0.),fsErode=vec2(0.);
  vec4 fsBed=vec4(0.);
  float fsBlocks=1.,fsFleck=0.,fsFlints=0.;
  bool fsBare=true;
  if(fsKind<.5&&fsId<.5&&fsRim<=0.&&fsFoot<=0.){
    vec2 at=(here.xz+.85*fsWarp)/fsSheet,to=.48/fsSheet;
    vec4 most=max(max(textureLod(fsPalette,at,0.),max(textureLod(fsPalette,at+to,0.),textureLod(fsPalette,at-to,0.))),
      max(textureLod(fsPalette,at+to*vec2(1.,-1.),0.),textureLod(fsPalette,at-to*vec2(1.,-1.),0.)));
    fsBare=max(most.g,max(most.b,most.a))>.02;
  }
  if(fsBare){
  fsFacet=fsDye(fsChart*vec2(.64,1.21));
  fsShale=fsDye(fsChart*3.1);
  fsErode=fsFacet*.73+fsShale*.37+.52*(fsGrain.gr-.5)+.31*(fsRough.gr-.5);
  float fsWave=.056*sin(fsChart.x*1.47)+.04*sin(fsChart.x*.72+fsChart.y*.85);
  fsBed=fsBeds(fsChart*vec2(.54,.768)+vec2(.05,fsWave),fsErode,fsReach);
  fsBlocks=1.+.29*(fsBed.z-.5)+.16*(fsBed.w-.5)+.22*fsBed.y;
  fsFleck=.55*(fsGrain.b-.5)+.33*(fsRough.b-.5)+.27*(fsRough.a-.5)+.17*fsShale.y;
  fsFlints=fsChips(fsChart*vec2(3.6,4.2))+.68*fsChips(fsChart*vec2(6.5,7.8));
  }
  #else
  vec2 fsFacet=fsDye(fsChart*vec2(.64,1.21));
  vec2 fsShale=fsDye(fsChart*3.1);
  vec2 fsErode=fsFacet*.73+fsShale*.37+.52*(fsGrain.gr-.5)+.31*(fsRough.gr-.5);
  float fsWave=.056*sin(fsChart.x*1.47)+.04*sin(fsChart.x*.72+fsChart.y*.85);
  vec2 fsBedAt=fsChart*vec2(.54,.768)+vec2(.05,fsWave);
  float fsReach=fwidth(fsBedHeight(fsBedAt,fsErode));
  vec4 fsBed=vec4(0.);
  // Curved land has beds of its own for tops and cliffs, below.
  #ifdef FS_CURVED
  if(fsKind>=1.5)
  #endif
  fsBed=fsBeds(fsBedAt,fsErode,fsReach);
  float fsBlocks=1.+.29*(fsBed.z-.5)+.16*(fsBed.w-.5)+.22*fsBed.y;
  float fsFleck=.55*(fsGrain.b-.5)+.33*(fsRough.b-.5)+.27*(fsRough.a-.5)+.17*fsShale.y;
  float fsFlints=fsChips(fsChart*vec2(3.6,4.2))+.68*fsChips(fsChart*vec2(6.5,7.8));
  #endif
${v?`  vec3 fsHue=vec3(1.);
`:``}  #ifdef FS_CURVED
  // A cliff is beds of rock of uneven height, with upright cracks through several of them.
  float fsLay=0.,fsSplit=0.;
  if(fsKind>=.5&&fsKind<1.5){
    fsLay=here.y*.92+1.1*fsDye(here.xz*.13).x+.16*fsDye(here.xz*.9).y+.07*fsErode.x;
    fsSplit=abs(fsDye(here.xz*.62+vec2(floor(floor(fsLay)*.5)*.37,3.1)).x+.10*fsShale.x);
  }
  float fsLayWide=fwidth(fsLay),fsSplitWide=fwidth(fsSplit);
  // Curved land shows no slabs and no courses to count blocks by. A top is one worn face, paler the higher it lies.
  if(fsKind<.5){
    fsBed=vec4(0.,0.,.42+.5*fsLow.x+.28*fsErode.x,.5+fsWarp.y*.3);
    fsBlocks=1.+.1*fsLow.y;
  }else if(fsKind<1.5){
    float row=floor(fsLay),part=fract(fsLay);
    vec2 r=fsHash(vec2(row,7.));
    float soft=min(.2,fsLayWide),seam=1.-smoothstep(.02,.10+soft,min(part,1.-part)*(.6+r.y));
    float crack=(1.-smoothstep(.0,.028+.6*fsSplitWide,fsSplit))*smoothstep(-.25,.2,fsDye(here.xz*.31+11.).y);
    fsBed=vec4(max(.55*seam,.8*crack),.6*smoothstep(.45,.95,part),.25+.5*r.x+.35*fsErode.x,.5+.3*fsLow.y);
    fsBlocks=1.+.22*(r.x-.5)+.16*fsLow.x+.1*fsBed.y;
${v?`    // The mesh has the blocks itself (rocky.ts): here they get their tones, the dark of the grooves and finer cracks.
    float fsOwnTone=clamp(-fsFace.z-1.,0.,1.),fsFull=clamp(fsFace.w,0.,1.),fsGroove=1.-smoothstep(.10,.62,fsFull);
    float fsVein=(1.-smoothstep(.0,.03+.7*fsSplitWide,fsSplit))*smoothstep(-.1,.3,fsDye(here.xz*.31+11.).y);
    fsBed=vec4(clamp(fsGroove+.45*fsVein,0.,1.),.35*smoothstep(.6,1.,fsFull),.15+.6*fsOwnTone+.25*fsErode.x,.2+.6*fsOwnTone);
    if(fsId>.5&&fsId<1.5)fsHue=mix(vec3(.90,.70,.62),vec3(1.02,.90,.82),fsOwnTone);
    fsBlocks=(.80+.34*fsOwnTone)*(1.-.52*fsGroove)*(1.+.14*fsDye(vec2(here.x+here.z,here.y*5.)*.7).x+.12*fsShale.y);`:m?`    // Polish: columns of rock. They are cells of the land itself, so the same column stands on both sides of a
    // corner; each is broken at a height of its own, with a lit and a shaded flank, a cleft beside it and a ledge.
    // Bent any harder the cells fold over themselves, and a cliff gets patches with edges cut by a knife.
    vec2 fsCell=here.xz*.36+.2*vec2(fsDye(here.xz*.8+here.y*.21).x,fsDye(here.xz*.8+9.-here.y*.17).y),fsHome=floor(fsCell);
    float fsNear=9.,fsNext=9.;vec2 fsOff=vec2(0.),fsWho=vec2(0.);
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
      vec2 at=fsHome+vec2(float(i),float(j)),to=at+.5+.86*(fsHash(at)-.5)-fsCell;
      float far=length(to);
      if(far<fsNear){fsNext=fsNear;fsNear=far;fsOff=to;fsWho=at;}else fsNext=min(fsNext,far);
    }
    vec2 fsPick=fsHash(fsWho+17.);
    float fsTall=here.y*(.24+.2*fsPick.y)+1.7*fsPick.x+.35*fsDye(here.xz*.5).x,fsPart=fract(fsTall);
    vec2 fsTone=fsHash(fsWho+floor(fsTall)*7.3);
    float fsCleft=1.-smoothstep(.02,.15+fwidth(fsCell.x)+fwidth(fsCell.y),fsNext-fsNear);
    float fsFlank=dot(-fsOff,normalize(vec2(1.,.58)))*smoothstep(0.,.2,fsNext-fsNear);
    float fsTop=smoothstep(.80,.92,fsPart)*(1.-smoothstep(.95,1.,fsPart)),fsUnderLedge=1.-smoothstep(.0,.14,fsPart);
    fsBed=vec4(clamp(.85*fsCleft+.30*fsUnderLedge,0.,1.),.9*fsTop,.12+.62*fsTone.x+.10*fsErode.x,.35+.4*fsTone.y);
    fsBlocks=(.82+.36*fsTone.y)*(1.+.66*fsFlank)*(1.-.42*fsCleft)*(1.-.18*fsUnderLedge)+.18*fsTop;`:``}
  }
  #endif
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
${y?E:``}  vec3 fsSun=mix(vec3(.65,.182,.081),vec3(1.17,.525,.185),.46+.56*fsErode.x+.28*fsBed.w);
  fsSun*=fsBlocks*(1.+fsFleck-.31*fsBed.x+.091*fsFlints);
  vec2 fsMeadow=fsDye(p*vec2(.194,.249)+.33*fsLow);
  float fsGold=clamp(.37+fsMeadow.x+.52*fsLow.y+.25*fsFines.x,0.,1.);
  vec3 fsGreen=velvet*mix(vec3(.66,.927,.98),vec3(1.35,1.253,.91),fsGold);
  float fsMoss=smoothstep(-.10,.37,fsMeadow.y+.38*fsLow.x+.24*fsWarp.y);

  // COAST_PIGMENT
  float fsBump=.001*fsSpeck.b${y?`+.02*fsStoneHigh`:``};
  if(fsKind<.5){
    vec2 fsTexel=1./fsSheet;
    vec2 fsAt=(here.xz+.85*fsWarp)*fsTexel;
    vec2 diagonal=fsTexel*.48;
    vec4 fsWeights=.45*textureLod(fsPalette,fsAt,0.)+.1375*(textureLod(fsPalette,fsAt+diagonal,0.)
      +textureLod(fsPalette,fsAt-diagonal,0.)+textureLod(fsPalette,fsAt+diagonal*vec2(1.,-1.),0.)
      +textureLod(fsPalette,fsAt-diagonal*vec2(1.,-1.),0.));
    fsWeights=smoothstep(vec4(.023),vec4(.73),fsWeights);
    float total=dot(fsWeights,vec4(1.));
    vec3 fsOwn=fsPaint(fsId,fsGreen,fsClay,fsSand,fsStone);
    #ifdef FS_BLEND
    // Doubled land knows how much of each ground lies at a point: one runs into the next along a line of its own.
    vec4 fsShare=smoothstep(vec4(${y?`.40`:`.28`}),vec4(${y?`.60`:`.72`}),fsMix+.30*vec4(fsWarp.x,-fsWarp.x,fsWarp.y,-fsWarp.y)*fsMix*(1.-fsMix)*4.);
${y?`    // Where three grounds meet none may have enough.
    fsShare+=.02*fsMix;
`:``}    fsShare/=max(.001,dot(fsShare,vec4(1.)));
    ${y?`// The strips that close a low step carry no shares: they are what they are made of.
    if(dot(fsMix,vec4(1.))>.5)`:``}fsOwn=fsGreen*fsShare.r+fsClay*fsShare.g+fsSand*fsShare.b+fsStone*fsShare.a;
    #endif
    vec3 surface=total<.01?fsOwn:(fsGreen*fsWeights.r+fsClay*fsWeights.g+fsSand*fsWeights.b+fsStone*fsWeights.a)/total;
    // Keep a single painted cell distinct through the soft transition.
    float fsCore=1.-smoothstep(.03,.38,length(fract(p)-.5));
${y?`    surface=fsOwn;`:`    surface=mix(surface,fsOwn,fsCore*.68);`}
    #ifdef FS_CURVED
    // Beside a cliff nothing of the other side's colour shows.
    surface=mix(surface,fsOwn,clamp(fsFace.w-3.,0.,1.));
    // Every whole height has a tone of its own, warm and pale at the top, so that you can tell two shelves apart.
${m?`    {
      // One green for every height: deep and cool below, fresh in the middle, a little warmer on top.
      float fsUp=clamp((here.y-1.)/8.,0.,1.);
      float fsTurf=mix(total<.01?fsShare.r:fsWeights.r/max(total,.01),fsShare.r,clamp(fsFace.w-3.,0.,1.));
      surface*=mix(mix(vec3(.80,.74,.82),vec3(1.38,1.27,1.05),fsUp),mix(mix(vec3(.56,.84,1.12),vec3(.86,.95,.92),smoothstep(0.,.5,fsUp)),vec3(1.16,1.05,.84),smoothstep(.45,1.,fsUp)),fsTurf);
    }`:`    if(fsFace.w>2.5)surface*=mix(vec3(1.),mix(vec3(.80,.74,.82),vec3(1.38,1.27,1.05),clamp((here.y-1.)/10.,0.,1.)),fsId<.5?.35:1.);`}
    #endif
    // Weathering spreads in irregular bays along the exposed rim. The
    // crest is pale and lit, the toe is sheltered and green with grit.
    float fsLip=smoothstep(.18,.75,fsRim+.49*fsWarp.y+.092*fsSwell)*smoothstep(.0,.25,fsRim);
    float fsRoots=smoothstep(.11,.74,fsFoot+.39*fsWarp.x)*smoothstep(.0,.29,fsFoot);
    vec3 fsCrest=fsFace.z<0.?mix(fsSun,fsSand,.46):fsPaint(fsFace.z,fsGreen,fsSun,fsSand,fsStone);
    if(fsId>3.5&&fsFace.z<0.)fsCrest=mix(fsStone,fsSand,.17);
${v?`    // Turf runs on over the edge: no line of bare earth along it.
    fsLip*=1.-.92*step(fsId,.5);`:``}
    surface=mix(surface,fsCrest,fsLip*(fsFace.z<0.?(.95-.46*fsMoss):1.));
    surface=mix(surface,mix(fsClay,fsStone,.47),(.34+.21*fsMoss)*fsRoots);
    surface*=1.+fsFlints*.29*max(fsRoots,fsLip);
    surface*=mix(vec3(1.),vec3(.50,.44,.48),fsRoots);
    #ifdef FS_BLEND
    float fsGrassy=fsShare.r*(1.-fsLip)*(1.-.5*fsRoots);
    #else
    float fsGrassy=fsWeights.r/max(total,.01)*(1.-fsLip);
    #endif
    #ifdef PAINTED_ONCE
    paintedTurf=fsGrassy;
    #endif
    // Evergreen underpainting already receives contact via windFieldFor.
    diffuseColor.rgb=surface*mix(.56+.44*boundary.a,1.,fsWeights.r);
    #if defined(GRASS_BAKE)&&!defined(GRASS_COAT)
    // What is bare of turf gets it here, once the grass has taken the ground's colour. The islands' ground (island-turf.ts) has no footprints.
    if(grassBake<.5)diffuseColor.rgb*=mix(${x(`pressure`)},vec3(1.),fsGrassy);
    #endif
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
${v?`    fsCliff*=fsHue;
    #ifndef PAINTED_ONCE
    // Turf hangs over the edge in uneven tufts, with its shadow on the rock below.
    float fsHang=.30+.42*(.5+fsDye(here.xz*1.1).x)+.24*(.5+fsDye(here.xz*4.7).y);
    float fsTurfy=fsKind<1.5&&fsId<3.5?1.-smoothstep(fsHang-.05,fsHang+.03,fsRim):0.;
    fsCliff*=1.-.55*(1.-smoothstep(fsHang,fsHang+.55,fsRim))*step(fsKind,1.5);
    #endif`:``}
    // Rose-coloured beds cool in deep recesses. Water staining is limited
    // to the last fraction of a block at the actual sea plane.
    float fsDeep=max(fsUnder,.83*fsOcclude);
    fsCliff*=mix(vec3(1.15,1.16,1.2),vec3(.48,.375,.45),fsDeep);
    fsCliff+=vec3(.028,.032,.072)*fsDeep;
    fsCliff*=1.-.29*fsOcclude;
    fsCliff=mix(fsCliff,vec3(.096,.091,.116)*(1.+fsFleck),.85*fsDamp);
${v?`    #ifndef PAINTED_ONCE
    float fsHigh=clamp((here.y-1.)/8.,0.,1.);
    fsCliff=mix(fsCliff,fsGreen*mix(vec3(.80,.98,.98),vec3(1.12,1.10,.95),fsHigh)*(1.-.40*smoothstep(0.,fsHang,fsRim)),fsTurfy);
    #endif`:``}
    if(strand){
      vec3 fsBeach=fsPaint(fsFace.w,vec3(.375,.48,.067),fsClay,fsSand,fsStone);
      float fsWashline=smoothstep(.14,.55,fsRim+.19*fsWarp.y);
      fsBeach*=1.-.27*(1.-smoothstep(-.15,.014,here.y));
      fsCliff=mix(fsCliff,fsBeach,fsWashline);
    }else if(talus){
      vec4 fsLowland=textureLod(fsPalette,(here.xz+.52*fsWarp)/fsSheet,0.);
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
#ifndef PAINTED_ONCE
  // The floor of a base changes: below High it lies on top of the painted pictures, never in them (painted-ground.ts).
${C.paint(!0)}#endif
  // COAST_WEATHER
  vec2 fsLine=abs(fract(here.xz+.5)-.5)/max(fwidth(here.xz),vec2(.0001));
  if(fsKind<.5)diffuseColor.rgb*=1.-.31*uSectionGrid*(1.-smoothstep(.12,1.,min(fsLine.x,fsLine.y)));
`;function I(e,t,n){let r=k(e,t),{cols:a,rows:s}=i(e),c=o(e)&&g,l={};o(e)&&(l.FS_CURVED=``),c&&(l.FS_BLEND=``);function u(e){e.uniforms.fsPalette={value:r.tex},e.uniforms.fsSheet={value:r.size},S(e),e.uniforms.fsBoard={value:new f(a,s)},e.vertexShader=M+`attribute vec4 facies; attribute vec2 contour; attribute float indigoDepth;
`+(c?`attribute vec4 blend;
`:``)+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position; fsFace=facies; fsEdge=contour; fsIndigo=indigoDepth;`+(c?` fsMix=blend;`:``)),e.fragmentShader=M+N+e.fragmentShader,r.cut&&L(e,r.cut),n(e),e.fragmentShader=e.fragmentShader.replace(`// SPILLWAY_BANK_MATERIAL`,F)}return{defines:l,put:u,key:r.cut?.key,dispose:()=>r.tex.dispose()}}function L(e,t){Object.assign(e.uniforms,t.uniforms),e.fragmentShader=t.head+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
#if defined(GRASS_BAKE)||defined(PAINTED_ONCE)
if(grassBake<.5)
#endif
if(${t.test(`here.xz`)}) discard;`)}function R(e,n,r,i){let a=new d({roughness:.94}),o={value:0},s=I(e,n,e=>{if(!i||i.keepTurf){let t=D.get(a);e.uniforms.groundPigment={value:(t?.pigment??j)()},e.fragmentShader=`uniform sampler2D groundPigment;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+(t?.glsl??P))}i?.compile(e)});a.name=`Fused Shelves / velvet, apricot, tide`;let c=t.ground&&!!i&&!i.keepTurf;return Object.assign(a.defines??={},s.defines,c?{FS_LIGHT:``}:{}),a.customProgramCacheKey=()=>[`fused-2`+_+h,c?`light`:``,...Object.keys(s.defines),i?.key??`studio`,s.key,!!r].join(`:`),a.onBeforeCompile=e=>{e.uniforms.uSectionGrid=o,s.put(e),e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float mineralEdge=sin(here.x*21.+here.z*18.+here.y*14.);
totalEmissiveRadiance+=vec3(.18,.032,.46)*smoothstep(.13,.5,fsIndigo)*(1.-smoothstep(.61,.96,fsIndigo))*(.21+.23*mineralEdge*mineralEdge);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=fsRelief(normal,-vViewPosition,fsBump*2.);`),r?.(e)},{material:a,setGrid:e=>{o.value=+e},dispose:()=>{s.dispose(),a.dispose()}}}export{D as i,R as n,I as r,L as t};