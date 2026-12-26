//# allFunctionsCalledOnLoad
import{n as e}from"./three.module-DywH7xFp.js";import{Hn as t,Rn as n,Wi as r,ft as i,mr as a,no as o}from"./three.core-DYovrwfO.js";import{C as s,O as c,a as l,b as u}from"./voxels-g5Q24wRR.js";import{t as d}from"./veins-DrbY3LBh.js";import{a as f}from"./polish-BSWycq19.js";import{U as p}from"./surface-SZrFF5sx.js";import{t as m}from"./lake-site-CE5xGXPO.js";var h={upscale:`edges`,dip:1.15,shadowEvery:1,ground:!1};function g(e){h.upscale=e?`cubic`:`edges`}function _(e){h.shadowEvery=e?2:1}var v=/shadow = \(\s*(?:texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample\( \d, 5, phi \) \* radius, shadowCoord\.z \) \)\s*\+?\s*){5}\) \* 0\.2;/;function y(){let t=e,n=t.shadowmap_pars_fragment;if(!v.test(n))throw Error(`Missing the five shadow look-ups`);t.shadowmap_pars_fragment=n.replace(v,`shadow = texture( shadowMap, shadowCoord.xyz );`)}var b=new WeakMap;function x(e){let{cols:t,rows:r}=c(e),a=new Uint8Array(t*r*4);e.cells.forEach((e,t)=>{e.h&&(a[t*4+l.indexOf(u(e,e.shape===`ramp`||e.beach?`ramp`:`cap`))]=255)});let o=new i(a,t,r);return o.name=`Fused Shelves / surface families`,o.minFilter=o.magFilter=n,o.needsUpdate=!0,o}var S;function C(){if(S)return S;let e=new Uint8Array(1048576).fill(128),a=12258,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;d(e,512,o);for(let[t,n,r]of[[0,6100,18],[1,2800,40],[3,9600,5]])for(let i=0;i<n;i++){let n=Math.floor(o()*512),i=Math.floor(o()*512),a=(.5+o())*r,s=Math.floor(34+190*o());for(let o=0;o<a;o++){let c=i-.35*o+.04*o*o/a,l=.62+.1*r*Math.sin(Math.PI*o/a);for(let r=Math.ceil(c-l);r<=c+l;r++)e[((r&511)*512+(n+o&511))*4+t]=s}}return S=new i(e,512,512),S.minFilter=t,S.magFilter=n,S.wrapS=S.wrapT=r,S.generateMipmaps=S.needsUpdate=!0,S}var w=`
  varying vec3 here;
  varying vec4 fsFace;
  varying vec2 fsEdge;
  varying float fsIndigo;
  #ifdef FS_BLEND
  varying vec4 fsMix;
  #endif
`,T=`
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
  // reach is how fast the beds' height changes from pixel to pixel; below 0 it is asked here.
  vec4 fsBeds(vec2 uv,vec2 warp,float reach){
    float h=uv.y+.21*warp.x+.117*sin(uv.x*1.77+uv.y);
    float row=floor(h),v=fract(h);
    vec2 size=fsHash(vec2(row,13.));
    float p=uv.x*(.72+size.x*.63)+size.y*7.+.105*warp.y+.15*v;
    vec2 r=fsHash(vec2(floor(p),row));
    float u=fract(p);
    float lip=min(v,1.-v);
    float width=min(u,1.-u);
    #ifdef FS_LIGHT
    float aa=min(.12,reach*.5);
    #else
    float aa=min(.12,fwidth(h)*.5);
    #endif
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
`,E=`
  vec2 p=here.xz;
  vec4 boundary=vec4(0.,0.,0.,1.);
  float fsWash=sin(.27*p.x+.41*p.y)+.42*sin(.87*p.x-.52*p.y);
  vec4 fsMarks=texture2D(groundPigment,p*.078+.018*fsWash);
  vec3 velvet=mix(vec3(.193,.331,.025),vec3(.53,.65,.066),.5+.19*fsWash+.21*(fsMarks.g-.5));
  velvet*=1.+.22*(fsMarks.r-.5)+.15*(fsMarks.g-.5);
  // SPILLWAY_BANK_MATERIAL
`,D=`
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
  // A weak card (meadow/lighter.ts) works the rock out only where some shows: not on a cap whose neighbours are all
  // turf, which is most of the view.
  #ifdef FS_LIGHT
  float fsReach=.768*fwidth(fsChart.y)*1.15;
  vec2 fsFacet=vec2(0.),fsShale=vec2(0.),fsErode=vec2(0.);
  vec4 fsBed=vec4(0.);
  float fsBlocks=1.,fsFleck=0.,fsFlints=0.;
  bool fsBare=true;
  if(fsKind<.5&&fsId<.5&&fsRim<=0.&&fsFoot<=0.){
    vec2 at=(here.xz+.85*fsWarp)/fsBoard,to=.48/fsBoard;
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
  vec4 fsBed=fsBeds(fsChart*vec2(.54,.768)+vec2(.05,fsWave),fsErode,-1.);
  float fsBlocks=1.+.29*(fsBed.z-.5)+.16*(fsBed.w-.5)+.22*fsBed.y;
  float fsFleck=.55*(fsGrain.b-.5)+.33*(fsRough.b-.5)+.27*(fsRough.a-.5)+.17*fsShale.y;
  float fsFlints=fsChips(fsChart*vec2(3.6,4.2))+.68*fsChips(fsChart*vec2(6.5,7.8));
  #endif
  #ifdef FS_CURVED
  // Curved land shows no slabs and no courses to count blocks by. A top is one worn face, paler the higher it lies.
  if(fsKind<.5){
    fsBed=vec4(0.,0.,.42+.5*fsLow.x+.28*fsErode.x,.5+fsWarp.y*.3);
    fsBlocks=1.+.1*fsLow.y;
  }else if(fsKind<1.5){
    // A cliff is beds of rock of uneven height, with upright cracks through several of them.
    float bed=here.y*.92+1.1*fsDye(here.xz*.13).x+.16*fsDye(here.xz*.9).y+.07*fsErode.x,row=floor(bed),part=fract(bed);
    vec2 r=fsHash(vec2(row,7.));
    float soft=min(.2,fwidth(bed)),seam=1.-smoothstep(.02,.10+soft,min(part,1.-part)*(.6+r.y));
    float split=abs(fsDye(here.xz*.62+vec2(floor(row*.5)*.37,3.1)).x+.10*fsShale.x);
    float crack=(1.-smoothstep(.0,.028+.6*fwidth(split),split))*smoothstep(-.25,.2,fsDye(here.xz*.31+11.).y);
    fsBed=vec4(max(.55*seam,.8*crack),.6*smoothstep(.45,.95,part),.25+.5*r.x+.35*fsErode.x,.5+.3*fsLow.y);
    fsBlocks=1.+.22*(r.x-.5)+.16*fsLow.x+.1*fsBed.y;
${f?`    // Polish: columns of rock. They are cells of the land itself, so the same column stands on both sides of a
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
    #ifdef FS_BLEND
    // Doubled land knows how much of each ground lies at a point: one runs into the next along a line of its own.
    vec4 fsShare=smoothstep(vec4(.28),vec4(.72),fsMix+.30*vec4(fsWarp.x,-fsWarp.x,fsWarp.y,-fsWarp.y)*fsMix*(1.-fsMix)*4.);
    fsShare/=max(.001,dot(fsShare,vec4(1.)));
    fsOwn=fsGreen*fsShare.r+fsClay*fsShare.g+fsSand*fsShare.b+fsStone*fsShare.a;
    #endif
    vec3 surface=total<.01?fsOwn:(fsGreen*fsWeights.r+fsClay*fsWeights.g+fsSand*fsWeights.b+fsStone*fsWeights.a)/total;
    // Keep a single painted cell distinct through the soft transition.
    float fsCore=1.-smoothstep(.03,.38,length(fract(p)-.5));
    surface=mix(surface,fsOwn,fsCore*.68);
    #ifdef FS_CURVED
    // Beside a cliff nothing of the other side's colour shows.
    surface=mix(surface,fsOwn,clamp(fsFace.w-3.,0.,1.));
    // Every whole height has a tone of its own, warm and pale at the top, so that you can tell two shelves apart.
${f?`    {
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
`;function O(e,t,n,r){let i=new a({roughness:.94}),l={value:0},u=x(e);i.name=`Fused Shelves / velvet, apricot, tide`;let d=h.ground&&!!r&&!r.keepTurf;d&&((i.defines??={}).FS_LIGHT=``),s(e)&&((i.defines??={}).FS_CURVED=``);let f=s(e)&&p;return f&&((i.defines??={}).FS_BLEND=``),i.customProgramCacheKey=()=>[`fused-2`,d?`light`:``,s(e)?`curved`:``,f?`mixed`:``,r?.key??`studio`,!!t,!!n].join(`:`),i.onBeforeCompile=a=>{a.uniforms.uSectionGrid=l,a.uniforms.fsPalette={value:u};let{cols:s,rows:d}=c(e);if(a.uniforms.fsBoard={value:new o(s,d)},a.vertexShader=w+`attribute vec4 facies; attribute vec2 contour; attribute float indigoDepth;
`+(f?`attribute vec4 blend;
`:``)+a.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position; fsFace=facies; fsEdge=contour; fsIndigo=indigoDepth;`+(f?` fsMix=blend;`:``)),a.fragmentShader=w+T+a.fragmentShader,t&&(a.uniforms.uPoolCut={value:t},a.fragmentShader=`uniform vec3 uPoolCut;
`+a.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
if(`+m(`here.xz`,`uPoolCut`)+`) discard;`)),!r||r.keepTurf){let e=b.get(i);a.uniforms.groundPigment={value:(e?.pigment??C)()},a.fragmentShader=`uniform sampler2D groundPigment;
`+a.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+(e?.glsl??E))}r?.compile(a),a.fragmentShader=a.fragmentShader.replace(`// SPILLWAY_BANK_MATERIAL`,D).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float mineralEdge=sin(here.x*21.+here.z*18.+here.y*14.);
totalEmissiveRadiance+=vec3(.18,.032,.46)*smoothstep(.13,.5,fsIndigo)*(1.-smoothstep(.61,.96,fsIndigo))*(.21+.23*mineralEdge*mineralEdge);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=fsRelief(normal,-vViewPosition,fsBump*2.);`),n?.(a)},{material:i,setGrid:e=>{l.value=+e},dispose:()=>{u.dispose(),i.dispose()}}}export{h as a,g as i,b as n,y as o,_ as r,O as t};