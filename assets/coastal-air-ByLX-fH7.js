import{c as e,d as t,f as n,n as r}from"./island-light-BavDB96c.js";import{E as i,Hn as a,Qr as o,Rn as s,St as c,Wi as l,Xt as u,ar as d,ft as f,mr as p,no as m,ro as h,sn as g,sr as _,ut as v,zi as y}from"./three.core-DYovrwfO.js";import{g as b,i as x,x as S}from"./voxels-t2KfAnYj.js";function C(e,t,n){let r=t-1,{min:i,max:a,abs:o,ceil:s,floor:c}=Math,l=(n,i,a,o)=>{let s=4*((i&r)*t+(n&r))+2;e[s]+=(a-e[s])*o+.5};for(let[e,r,o,u]of[[158,154,57,38],[521,72,21,48],[1210,31,8,56],[3600,12,2.4,72]])for(let d=0;d<e;d++){let e=c(n()*t),d=n()*t,f=n()<.83?.21+.31*n():-.66-.51*n(),p=r*(.46+.76*n()),m=o*(.41+.84*n()),h=.12+.62*n(),g=.24+.57*n(),_=128+u*(2*n()-1),v=m*(.03+.072*n())+.55,y=36+40*n();for(let t=0;t+.5<p;t++){let n=(t+.5)/p,r=m*i(1,n/h,(1-n)/(1-h)),o=d+t*f+.41*m*i(n/g,(1-n)/(1-g)),c=1/a(1,.34*r);for(let u=s(o-r);u<=o;u++){let s=o-u,d=a(0,1-s/v)*i(1,6*n,5*(1-n));l(e+t,u,i(250,_+y*d),.87*i(1,(r-s)*c,s+.51))}}}function u(e,t,r,d,f,p,m){let h=t,g=d,_=1,v=0;for(let t=0;t<r;t++){let y=t/r;t>=v&&(v=t+6+c(n()*r*.24),g=d+.63*(n()-.5),_=.37+.63*n(),m&&y>.17&&y<.74&&n()<.21&&u(h,e+t,12+r*n()*.46,-.63+.58*n(),.65*f,!p,!1)),h+=g;let b=i(1,y*7,(1-y)*4),x=f*b*(.77+.23*_),S=x*2.6+.64;for(let n=s(h-S);n<=h+S;n++){let r=h-n,s=a(0,i(1,x+.5-o(r))),u=a(0,i(1,x*1.35+.5-o(r-1.63*x))),d=p?n:c(e+t),f=p?c(e+t):n;u>0&&l(d,f,254,b*u*_*.92),s>0&&l(d,f,7,b*s*.74)}}}for(let e=0;e<78;e++){let e=n()<.32,r=29+160*n()**2;u(n()*t,n()*t,r,e?-.81+.65*n():.22+.32*n(),.56+.78*n(),e,!0)}for(let e=0;e<287;e++){let e=n()*t,r=n()*t,a=.18+n()*.37,u=3+c(8*n());for(let t=0;t<u;t++){let t=32*n(),u=c(e+t),d=r+a*t+13*n(),f=2+7*n(),p=.92+1.51*n();for(let e=0;e<f;e++){let t=d+e*a,n=p*(1-e/f);for(let r=s(t-n);r<=t+n;r++)l(u+e,r,251,.78*i(1,n-o(r-t)))}}}}function w(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function T(e,t,n,r=!1){let i=new f(e,t,n);return i.magFilter=s,i.minFilter=a,i.generateMipmaps=!0,i.anisotropy=4,r&&(i.wrapS=i.wrapT=l),i.needsUpdate=!0,i}var E;function D(){if(E)return E;let e=1024,t=1023,n=w(65123),r=new Uint8Array(e*e*4).fill(128),i=(n,i,a,o,s,c,l,u)=>{let d=l===0?2.75:1.55,f=Math.round(u);for(let p=0;p<a;p++){let m=p/a,h=4*m*(1-m),g=o*Math.min(1,.52+6*m)*(1-m*m)+.47,_=i+s*p-c*h,v=(n+p&t)*4+l,y=d/g;for(let n=Math.ceil(_-g);n<=_+g;n++){let i=(n&t)*e*4+v,a=d-y*Math.abs(_-n);r[i]=a>=1?f:r[i]+(u-r[i])*a+.5}}};for(let t=0;t<2700;t++){let t=Math.floor(e*n()),r=Math.floor(e*n()),a=-.38+.21*Math.sin((t+r)*Math.PI/256)+.26*(n()-.5),o=28+201*n();for(let e=0;e<4;e++)i(t+Math.floor(18*n()),r+8*e,30+n()*76,6+n()*14,a,n()*8,1,o+24*(n()-.5))}for(let t=0;t<14800;t++){let t=Math.floor(e*n()),r=Math.floor(e*n()),a=-.38+.23*Math.sin((t+r)*Math.PI/256)+.4*(n()-.5),o=28+201*n();for(let e=0;e<3;e++)i(t+Math.floor(6*n()),r+3.2*e,6+n()*28,.96+n()*2.5,a,n()*2.8,0,o+24*(n()-.5))}C(r,e,w(55635));for(let t=0;t<2e4;t++){let r=Math.floor(e*n()),a=Math.floor(e*n()),o=n()**5,s=t<11800?1:.46;i(r,a,s*(2+8*o),s*(1.2+2*o),-.24,0,3,41+n()*68),o>.2&&i(r,a-2*s,s*(2+4*o),s*(.9+2*o),-.25,0,3,159+n()*95)}return E=T(r,e,e,!0),E.name=`Whistlepine / pulled brush and sandstone flecks`,E}function O(e,t,n=`here.y`){return`
  vec4 boundary = ${t};
  vec2 comb = p + .21*vec2(sin(p.y*1.6+p.x*.18),sin(p.x*.92-p.y*.17))
                + .51*vec2(sin(p.x*.29+p.y*.46),sin(p.y*.51+p.x*.41));
  vec4 stroke = texture2D(groundPigment,comb*.074);
  vec4 bloom = texture2D(groundPigment,comb*.028+.19);
  // High frequency nap runs in the same +X,-Z direction as the blades;
  // the mipped value stands in for subpixel tips when the camera pulls out.
  vec2 pile = .18*comb + .82*p;
  vec4 stubble = texture2D(groundPigment,pile*vec2(.151,.182)+.29);
  // Keep the coarse comb, but let actual tips carry the brightest
  // accents instead of superimposing a fourth set of tiny strokes.
  float weather = .51*sin(.76*p.x+.47*p.y) + .28*cos(.67*p.y-.32*p.x) + .18*sin(2.2*comb.y+comb.x);
  float gust = mix(stroke.g,bloom.g,.58);
  float bristle = (stroke.r-.5)*.226 + (stubble.r-.5)*.223 + (stroke.g-.5)*.137;
  float shelter = min(pow(boundary.g,.8)*.58 + boundary.b*.26,.82);
  if(here.y>.01){
    // Broad breaks in the light across several build tiles. They stay put
    // under an orbit and sit below the brush relief and the placement ink.
    // The lee end of each patch turns leaf-green before it loses value.
    float wash = sin(.23*comb.x+.44*comb.y+.88*weather) + .61*cos(.32*p.x-.21*p.y);
    float gold = clamp(.4 + .156*weather + .28*(gust-.5) + .111*wash + ${n}*.018,0.,1.);
    vec3 mass = ${e?`mix(vec3(.055,.269,.079),vec3(.258,.691,.086),gold)`:`mix(vec3(.184,.289,.039),vec3(.583,.622,.051),gold)`};
    mass += ${e?`vec3(.163,.342,.084)`:`vec3(.36,.345,.056)`}*(bristle+(bloom.r-.5)*.127);
    // A few hand-sized whisked shapes emerge at inspection zoom. Footprint
    // filtering in the atlas, not a screen-locked detail layer, handles minification.
    float fleck = smoothstep(.57,.84,stroke.r+.25*(stubble.g-.5));
    mass = mix(mass,${e?`vec3(.415,.824,.154)`:`vec3(.78,.716,.11)`},fleck*(.068+.047*gust));
    float wind = clamp(.295+.39*sin(p.x*1.42+p.y*.66)+.29*cos(p.y*2.7-p.x*.74)
       +.31*sin(p.x*.62-p.y*.89),0.,1.);
    float brush = .42*(stubble.r-.5)+.78*(stroke.r-.5)+.57*(stroke.g-.5);
    float rim = clamp((boundary.r+.18*(gust-.5))*(.56+.9*wind+brush),0.,1.);
    vec3 fringe = mix(${e?`vec3(.192,.55,.084),vec3(.44,.846,.143)`:`vec3(.435,.541,.052),vec3(.79,.730,.093)`},clamp(.09+wind*.8+bristle,0.,1.));
    mass = mix(mass,fringe,min(1.,rim*(.66+bristle)));
    #ifdef MEADOW_MACRO
    // E1 (try 03E): broad cool and warm patches several tiers across, on
    // the ground and the blades alike. Defined by meadow/weather.ts.
    mass *= meadowMacro(p);
    #endif
    // Protect the cool hue in double shade (under the bank AND out of the
    // sun): otherwise the tone mapper crushes it almost to the goo's black.
    diffuseColor.rgb = mix(mass, ${e?`vec3(.032,.162,.083)`:`vec3(.085,.124,.044)`},shelter);
  } else if (here.y<-.1) {
    float wake = smoothstep(.83,1.,sin(p.y*8.+sin(2.4*p.x)+.31*cos(4.2*p.y)));
    vec3 basin = mix(vec3(.006,.50,.61),vec3(.039,.82,.78),boundary.g);
    diffuseColor.rgb = mix(basin + .058*wake,vec3(.82,1.,.989),smoothstep(.42,.82,boundary.g+.12*bristle));
  } else {
    vec4 chip = texture2D(groundPigment, p*.181);
    float fine=sin(p.x*3.1+14.*p.y+weather*3.4+bristle);
    float grit = .39*(chip.a-.5)+.26*(chip.b-.5)+bristle*.85+weather*.108+.05*fine;
    vec3 sand = ${e?`vec3(1.082,.777,.512)`:`vec3(1.07,.542,.267)`}*(1.+grit);
    diffuseColor.rgb = mix(sand, ${e?`vec3(.438,.336,.252)`:`vec3(.443,.225,.262)`},shelter);
  }
  diffuseColor.rgb *= mix(vec3(.21,.21,.53), vec3(1.),boundary.a);
`}var k=new WeakMap;function A(e){let{cols:t,rows:n}=S(e),r=new Uint8Array(t*n*4);e.cells.forEach((e,t)=>{e.h&&(r[t*4+x.indexOf(b(e,e.shape===`ramp`||e.beach?`ramp`:`cap`))]=255)});let i=new f(r,t,n);return i.name=`Fused Shelves / surface families`,i.minFilter=i.magFilter=s,i.needsUpdate=!0,i}var j;function M(){if(j)return j;let e=new Uint8Array(1048576).fill(128),t=12258,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296;C(e,512,n);for(let[t,r,i]of[[0,6100,18],[1,2800,40],[3,9600,5]])for(let a=0;a<r;a++){let r=Math.floor(n()*512),a=Math.floor(n()*512),o=(.5+n())*i,s=Math.floor(34+190*n());for(let n=0;n<o;n++){let c=a-.35*n+.04*n*n/o,l=.62+.1*i*Math.sin(Math.PI*n/o);for(let i=Math.ceil(c-l);i<=c+l;i++)e[((i&511)*512+(r+n&511))*4+t]=s}}return j=new f(e,512,512),j.minFilter=a,j.magFilter=s,j.wrapS=j.wrapT=l,j.generateMipmaps=j.needsUpdate=!0,j}var N=`
  varying vec3 here;
  varying vec4 fsFace;
  varying vec2 fsEdge;
  varying float fsIndigo;
`,P=`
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
`,F=`
  vec2 p=here.xz;
  vec4 boundary=vec4(0.,0.,0.,1.);
  float fsWash=sin(.27*p.x+.41*p.y)+.42*sin(.87*p.x-.52*p.y);
  vec4 fsMarks=texture2D(groundPigment,p*.078+.018*fsWash);
  vec3 velvet=mix(vec3(.193,.331,.025),vec3(.53,.65,.066),.5+.19*fsWash+.21*(fsMarks.g-.5));
  velvet*=1.+.22*(fsMarks.r-.5)+.15*(fsMarks.g-.5);
  // SPILLWAY_BANK_MATERIAL
`,I=`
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
`;function L(e,t,n,r){let i=new p({roughness:.94}),a={value:0},o=A(e);return i.name=`Fused Shelves / velvet, apricot, tide`,i.customProgramCacheKey=()=>[`fused-2`,r?.key??`studio`,!!t,!!n].join(`:`),i.onBeforeCompile=s=>{s.uniforms.uSectionGrid=a,s.uniforms.fsPalette={value:o};let{cols:c,rows:l}=S(e);if(s.uniforms.fsBoard={value:new m(c,l)},s.vertexShader=N+`attribute vec4 facies; attribute vec2 contour; attribute float indigoDepth;
`+s.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position; fsFace=facies; fsEdge=contour; fsIndigo=indigoDepth;`),s.fragmentShader=N+P+s.fragmentShader,t&&(s.uniforms.uPoolCut={value:t},s.fragmentShader=`uniform vec3 uPoolCut;
`+s.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
if(length(here.xz-uPoolCut.xy)<uPoolCut.z) discard;`)),!r||r.keepTurf){let e=k.get(i);s.uniforms.groundPigment={value:(e?.pigment??M)()},s.fragmentShader=`uniform sampler2D groundPigment;
`+s.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+(e?.glsl??F))}r?.compile(s),s.fragmentShader=s.fragmentShader.replace(`// SPILLWAY_BANK_MATERIAL`,I).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float mineralEdge=sin(here.x*21.+here.z*18.+here.y*14.);
totalEmissiveRadiance+=vec3(.18,.032,.46)*smoothstep(.13,.5,fsIndigo)*(1.-smoothstep(.61,.96,fsIndigo))*(.21+.23*mineralEdge*mineralEdge);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=fsRelief(normal,-vViewPosition,fsBump*2.);`),n?.(s)},{material:i,setGrid:e=>{a.value=+e},dispose:()=>{o.dispose(),i.dispose()}}}var R=512,z;function B(){let e=new Uint8Array(R*R*4),{min:t,max:n,floor:r,ceil:i,abs:a,sin:o,cos:s,sqrt:c}=Math,l=0x75d146a7;function u(){return l=Math.imul(l,1664525)+0x3c6ef35f>>>0,l/4294967296}function d(l,u,d,f,p,m,h){let g=s(p),_=o(p),v=a(d*g)+a(f*_)+1,y=a(d*_)+a(f*g)+1;for(let a=r(u-y);a<=i(u+y);a++)for(let o=r(l-v);o<=i(l+v);o++){let r=o-l,i=a-u,s=(r*g+i*_)/d,p=(i*g-r*_)/f,v=1-c(s*s+p*p);if(v<-.5)continue;let y=4*((a&511)*R+(o&511))+m;e[y]=n(e[y],Math.round(h*t(1,n(0,v*t(d,f)+.5))))}}for(let e=0;e<190;e++){let t=u()*R,n=u()*R,i=-.44+.4*(u()-.5),a=3+r(13*u());for(let r=0;r<a;r++){let r=t+56*(u()-.5),a=n+22*(u()-.5)-.38*(r-t),c=2+u()*3.2;d(r-1,a+1,c*1.7,2.4,i,0,180);for(let e=0;e<3;e++){let t=i+(e-1)*.52+.22*(u()-.5),n=c*(.52+.5*u());d(r+n*s(t),a+n*o(t),n,1.22,t,1,125+130*u())}if(!(e%4||u()<.52)){for(let e=0;e<3;e++){let t=e*2.0944+.3;d(r+1.6*s(t),a-1.6+1.6*o(t),1.6,1.19,t,2,245)}d(r,a-1.5,1.46,1.4,0,3,255)}}}return e}function V(){let e=new f(z??=B(),R,R);return e.name=`Island grass and flowers`,e.generateMipmaps=!0,e.wrapS=e.wrapT=l,e.minFilter=a,e.magFilter=s,e.needsUpdate=!0,e}var H=`
  vec2 caLee=vec2(.92,-.39);
  float caAlong=dot(caWorld,caLee);
  float caAcross=dot(caWorld,vec2(.39,.92));
  float caFront=.55*caAlong+.56*sin(.48*caAcross+caGround.x)-1.51*caClock+1.13*caGround.y;
  float caGust=smoothstep(.35,1.06,sin(caFront)+.32*sin(.83*caAcross-.72*caClock)+.42*fsMeadow.x);
  float caDriftMask=smoothstep(-.12,.29,fsMeadow.y+.42*caGround.x+.17*fsLow.x);
  float caBent=caDriftMask*(.6+.4*caGust)*(1.-caWall);
  vec2 caLocks=caWorld+caGround*.83+.12*fsLow+.06*caLee*caGust;
  vec4 caBlades=texture2D(caBladeMap,caLocks/24.);
  // Under the fur coat (island-turf.ts) the painted blades, weeds and
  // flowers stay out of the ground and its bake: the coat draws its own
  // flowers (D415), and painted marks only showed through as blotches.
  #ifdef GRASS_COAT
    caBlades*=1.-grassCoat(here.xz);
  #endif
  #ifdef GRASS_BAKE
    caBlades*=1.-grassBake;
  #endif
  float caLavish=(.22+.78*caDriftMask)*(1.-caWall);
  fsGreen*=1.+(.135*caGust-.043)*caDriftMask;
  fsGreen*=1.-caLavish*.51*caBlades.r;
  fsGreen+=vec3(.385,.31,.043)*caBlades.g*caBent;
  vec3 caFloret=mix(vec3(1.11,.434,.049),vec3(1.24,1.09,.609),smoothstep(-.21,.2,caGround.y));
  fsGreen=mix(fsGreen,caFloret,caLavish*caBlades.b);
  fsGreen=mix(fsGreen,vec3(1.08,.361,.013),caBlades.a*caLavish);
`;function U(e){let t=new i,n=[];for(let r of[`Spring run and falling sheets`,`Watercourse and falls`,`Spring basin`]){let a=e?.getObjectByName(r);if(!(a instanceof d))continue;let o=a.geometry.getAttribute(`position`);o?.count&&(t.union(new i().setFromBufferAttribute(o)),n.push(o))}let r=new h(1,1,1),a=new h;t.isEmpty()||(t.expandByScalar(2.4),a.copy(t.min),t.getSize(r));let o=n.length?Math.min(5,96/Math.max(...r.toArray())):1,[c,l,u]=r.clone().multiplyScalar(o).ceil().clampScalar(1,96).toArray();r.set(c,l,u).divideScalar(o);let f=new Uint8Array(c*l*u),p=new Set,m=o*1.93,{min:g,max:_,ceil:b,round:x}=Math;for(let e of n)for(let t=0;t<e.count;t++){let n=(e.getX(t)-a.x)*o-.5,r=(e.getY(t)-a.y)*o-.5,i=(e.getZ(t)-a.z)*o-.5,s=x(n*2)+256*x(r*2)+65536*x(i*2);if(!p.has(s)){p.add(s);for(let e=_(0,b(i-m));e<=g(u-1,i+m);e++){let t=(e-i)**2;for(let i=_(0,b(r-m));i<=g(l-1,r+m);i++){let a=t+1.24*(i-r)**2;if(a>m*m)continue;let o=c*(i+l*e);for(let e=_(0,b(n-m));e<=g(c-1,n+m);e++){let t=1-(a+(e-n)**2)/(m*m);t>0&&(f[o+e]=_(f[o+e],x(255*t)))}}}}}let S=new v(f,c,l,u);return S.format=y,S.minFilter=S.magFilter=s,S.generateMipmaps=!1,S.needsUpdate=!0,{texture:S,origin:a,span:r}}var W={pigment:D,glsl:`
    vec2 p=here.xz+caOrigin;
    ${O(!1,`vec4(smoothstep(.15,.80,fsEdge.x),.39*smoothstep(.1,.8,fsEdge.y),0.,1.)`,`min(here.y,9.)`)}
    vec3 velvet=diffuseColor.rgb;
    // SPILLWAY_BANK_MATERIAL
  `},G=`
  uniform vec2 caOrigin,caBedSize;
  uniform sampler2D caBed,caHorizon,caBladeMap;
  uniform float caClock, caIsland, caPaintedClouds;
  uniform highp sampler3D caSpray;
  uniform vec3 caMin, caExtent;
`,K=`
  vec2 caWorld=here.xz+caOrigin;
  vec3 caCoord=(here-caMin)/caExtent;
  float caField=texture(caSpray,caCoord).r;
  if(any(greaterThan(abs(caCoord-.5),vec3(.5))))caField=0.;
  float caRain=smoothstep(.03,.93,caField+.31*fsWarp.y)*smoothstep(.0,.32,caField);
  float caWall=step(.5,fsKind);
  float caChip=fsGrain.r*.34+fsRough.g*.38+fsSpeck.a*.28;
  // The same pigments across the biome, with local mineral and moisture
  // fields. Atlas locations stay fixed when the player opens another crop.
  vec2 caGround=fsDye(caWorld*vec2(.082,.109)+fsLow*.18);
  float caHigh=smoothstep(3.,11.,here.y+1.6*caGround.x);
  float caSalt=1.-smoothstep(.65,3.8,here.y+.38*fsLow.x);
  float caLush=clamp(.65+.28*caGround.x+.27*fsMeadow.y-.075*caHigh
    -.08*caSalt+.44*caRain,.30,1.);
  float caLeaf=smoothstep(-.23,.37,caGround.y+.38*fsLow.x+.15*fsSwell+.36*(caChip-.5));
  vec3 caGrass=mix(vec3(1.13,.913,.91),vec3(.462,.91,1.78),caLush);
  caGrass+=vec3(.045,.047,.09)*(caLeaf-.5);
  fsGreen*=caGrass;
  fsGreen+=vec3(.0,.022,.031)*caLush;
  // Sheltered pockets carry a cooler understory. Work in the grass
  // pigment so even the feathered edges of the sandy trails stay sandy.
  float caHollow=smoothstep(-.28,.25,caGround.x+.54*fsMeadow.y-.27*caGround.y
    +.19*fsWarp.y+.12*(caChip-.5));
  float caHay=smoothstep(.03,.46,caGround.y+.42*fsMeadow.x-.38*caGround.x)
    *smoothstep(.2,.8,caLeaf+.17*fsSwell);
  fsGreen*=mix(vec3(.92,.99,1.08),vec3(.47,.80,1.18),caHollow);
  fsGreen+=vec3(.002,.019,.036)*caHollow;
  fsGreen+=vec3(.058,.034,.003)*caHay*(1.-caHollow);
  ${H}
  fsGreen=mix(fsGreen,vec3(.019,.183,.095)*(1.+fsMoss*.45),caRain*.71);
  fsSand*=vec3(1.,.988,1.012);
  // Broken, wind-swept ridges recede at distance rather than aliasing.
  float caDune=dot(caWorld,vec2(4.4,8.05))+.84*fsLow.x+2.9*caGround.x
    +.68*sin(.77*caWorld.x-.39*caWorld.y)+.16*fsSwell;
  float caRidge=smoothstep(.35,1.,sin(caDune))*(1.-smoothstep(.72,2.38,fwidth(caDune)))
    *smoothstep(-.17,.26,caGround.y+.24*fsMeadow.x);
  fsSand*=1.+.095*(caRidge-.17)+.08*caGround.x+.05*fsFlints;
  fsClay*=mix(vec3(1.02,.985,.98),vec3(.82,.99,1.14),caLush*.66);
  fsSun*=vec3(1.03,.96,.91);
  vec2 caStoryDrift=caWorld+3.1*fsWarp+2.7*caGround;
  float caSpring=(1.-step(.5,caIsland))*(1.-smoothstep(4.,22.,distance(caStoryDrift,vec2(46.,10.))));
  // A warm mineral apron ties the lagoon to its fired ceremonial pieces.
  float caKiln=step(.5,caIsland)*(1.-step(1.5,caIsland))
    *(1.-smoothstep(6.,29.,distance(caStoryDrift,vec2(77.,79.))));
  // The dry crater catches iron-rich volcanic dust between colder black
  // courses. Keep the warm floor matte and granular, never a lava cue.
  float caCrater=step(.5,caIsland)*(1.-step(1.5,caIsland))
    *(1.-smoothstep(8.,13.5,length((caWorld-vec2(94.,25.))*vec2(1.,1.14)+.75*caGround)));
  float caScree=smoothstep(.15,.83,fsGrain.r*.62+fsRough.g*.38+.15*fsErode.y);
  float caWarmRock=caCrater*step(4.5,fsId);
  vec3 caIron=vec3(.225,.096,.067)*(1.+.61*caScree+.16*fsFlints);
  vec3 caDust=vec3(.33,.188,.132)*(1.+.26*caScree);
  fsStone=mix(fsStone,mix(caIron,caDust,caScree),caWarmRock*.71);
  float caBasalt=caCrater*step(3.5,fsId)*(1.-step(4.5,fsId));
  fsStone=mix(fsStone,fsStone*vec3(.98,1.04,1.12)+vec3(.019,.026,.032)*caScree,caBasalt*.72);
  float caArch=step(1.5,caIsland);
  float caBowl=caArch*(1.-smoothstep(5.,31.,distance(caStoryDrift,vec2(124.,158.))));
  float caBluff=caArch*(1.-smoothstep(7.,38.,distance(caStoryDrift,vec2(393.,280.))))*caHigh;
  float caPass=caArch*(1.-smoothstep(5.,25.,distance(caStoryDrift,vec2(419.,227.))));
  fsGreen*=mix(vec3(1.),vec3(.69,1.08,1.24),max(caSpring,caBowl));
  fsGreen*=mix(vec3(1.),vec3(1.13,.91,.77),max(caBluff,caKiln*.67));
  fsSand*=mix(vec3(1.),vec3(1.15,.93,.80),max(caBluff,caKiln));
  fsClay*=mix(vec3(1.),vec3(.89,.79,.78),caKiln*.71);
  if(fsId<3.5){
    fsStone*=mix(vec3(1.),vec3(.88,.96,1.12),caPass);
    fsStone*=mix(vec3(1.),vec3(1.17,.94,.79),max(caBluff,caKiln*.85));
    float caSlate=.18+.26*caHigh;
    fsStone*=mix(vec3(1.02,.98,.99),vec3(.78,.93,1.14),caSlate);
    fsStone+=vec3(.005,.011,.016)*caSlate;
  }
`,q=`
  // A warm dry line recedes into wet umber sand. Water bounce follows
  // the measured foot of the wall and fades within the first two tiers.
  float caEdge=here.y+.12*fsWarp.x+.048*fsSwell;
  float caTide=1.-smoothstep(-.06,.21+.04*sin(caClock*1.1+fsSwell),caEdge);
  float caSurf=(1.-smoothstep(.1,1.64,caEdge))*smoothstep(-.28,.0,here.y);
  float caDrip=smoothstep(-.09,.60,fsErode.x+.41*fsShale.y+.34*caChip);
  float caWet=max(caTide,.94*caRain);
  // Interrupt damp seams with mineral grain rather than drawing a
  // constant green stripe. Keep resource pockets entirely free of moss.
  float caShelf=clamp((1.-smoothstep(.12,.85,fsFoot))*(1.-smoothstep(.5,1.35,fsKind-1.)),0.,1.);
  float caPatina=caWall*(.08*caShelf*caLush+.46*caRain)*smoothstep(.18,.67,caDrip+.28*fsFleck)
    *(1.-smoothstep(.0,.12,fsIndigo))*(1.-step(4.5,fsId));
  vec3 caMat=diffuseColor.rgb;
  caMat*=mix(vec3(1.),vec3(.77,.74,.71),caTide);
  caMat*=mix(vec3(1.),vec3(.52,.69,.78),caRain*.94);
  caMat=mix(caMat,vec3(.078,.181,.074)*(.63+caChip+.36*fsFleck),caPatina);
  caMat+=vec3(.002,.030,.037)*(caRain+.36*caSurf);
  vec2 caDrift=caWorld+vec2(-.43,.18)*caClock;
  float caSky=fsDye(caDrift*vec2(.047,.063)+.064*fsLow).x;
  float caShade=smoothstep(-.02,.4,caSky+.11*caGround.y);
  caMat*=mix(vec3(1.105,1.083,1.016),vec3(.567,.72,.971),caShade);
  // Broken glints on wet ledges and cliff feet.
  float caGlimmer=sin(4.1*here.y+caWorld.x*1.24+caWorld.y*.92+caClock*1.61+fsErode.x*3.);
  caMat+=vec3(.032,.067,.067)*max(caSurf,caRain)*smoothstep(.66,1.,caGlimmer)*caDrip;
  ${t}
  // Finite skylight makes a pocket below a shelf cooler than an exposed
  // crest. The high side of a cliff gets a fine, sun-bleached grass edge.
  vec4 caBasin=texture2D(caHorizon,(here.xz+.067*fsWarp)/fsBoard);
  float caUnder=clamp(caBasin.r*1.89,0.,.94);
  float caApron=caUnder*(1.-caWall)+caWall*caUnder*caShelf*.79;
  float caSeed=smoothstep(.04,.31,fsMeadow.x-.27*fsWarp.y+.36*fsErode.x);
  float caLip=caBasin.a*smoothstep(.05,.63,fsRim)*caSeed*(1.-caWall)*(1.-step(.5,fsId));
  caMat*=1.+vec3(.22,.094,-.074)*caLip;
  caMat*=mix(vec3(1.),vec3(.39,.54,.73),caApron);
  caMat+=vec3(.004,.012,.022)*caApron;
  // Reflected sky gathers at the base of sun-warmed sediment. Use
  // continuous height across joints, with small chips in the pale beds.
  float caToe=caWall*(1.-step(3.5,fsId));
  float caGorge=caToe*clamp(.24+.43*caUnder+.38*caShelf+.13*caShade-.21*caHigh,0.,1.);
  float caCalcite=caToe*smoothstep(.63,.98,caChip+.31*fsFleck+.21*fsShale.y)
    *smoothstep(.14,.41,fsRim)*(1.-caGorge);
  caMat*=mix(vec3(1.),vec3(.51,.73,1.19),caGorge);
  caMat+=vec3(.013,.031,.063)*caGorge+vec3(.20,.117,.07)*caCalcite;
  caMat+=vec3(.003,.060,.08)*caSurf*caToe*(.36+.64*caDrip);
  caMat*=mix(vec3(1.),vec3(.84,.91,1.15),caApron*caShade);
  // Broad thin cloud shadows stay below combat contrast. Reduced motion
  // freezes them via the existing scene clock.
  vec2 caWindFront=caWorld*vec2(.049,.035)-vec2(.018,.012)*caClock;
  // The mission's E1 weather casts real cloud shadows on Preview maps, so
  // these painted ones stand down there (caPaintedClouds 0).
  float caCloud=caPaintedClouds*smoothstep(.03,.46,fsDye(caWindFront+vec2(.71,.22)).x+.088*caGround.y);
  caMat*=mix(vec3(1.),vec3(.931,.954,.984),caCloud*(1.-.54*caRain));
  diffuseColor.rgb=mix(caMat,diffuseColor.rgb,smoothstep(.0,.15,fsIndigo));
  roughnessFactor=mix(roughnessFactor,.49,caWet*.87);
  fsBump+=.005*caRidge*step(abs(fsId-2.),.49)*(1.-caWall);
  fsBump+=.003*caRain*(fsFleck+.65*fsFlints);
`,J=`
  #ifdef USE_INSTANCING
    vec2 root=caOrigin+instanceMatrix[3].xz;
    float bend=smoothstep(.03,1.45,position.y);
    float wave=.071*sin(dot(root,vec2(.61,.43))-1.91*caClock)
      +.032*sin(dot(root,vec2(1.64,-.91))-3.01*caClock+position.y);
    vec3 draft=vec3(.92,0.,-.39);
    vec2 axis=vec2(dot(normalize(instanceMatrix[0].xyz),draft),
      dot(normalize(instanceMatrix[2].xyz),draft));
    transformed.xz+=axis*(bend*wave);
  #endif
`,Y={value:1};function X(t,i,a,s,l){let f=a.getObjectByName(`Quarry wall faces`);if(!(f instanceof d)||!(f.material instanceof p))return;let h=f.material,v=[];for(let e of i.children){if(e instanceof c){let t=e.color.clone(),n=e.intensity,r=e.shadow.radius;e.color.setHex(0xffedcc),e.intensity=2.73,e.shadow.radius=1.86,v.push(()=>{e.color.copy(t),e.intensity=n,e.shadow.radius=r})}if(e instanceof u){let t=e.color.clone(),n=e.groundColor.clone(),r=e.intensity;e.color.setHex(0xb2deff),e.groundColor.setHex(0xe0b9a2),e.intensity=1.31,v.push(()=>{e.color.copy(t),e.groundColor.copy(n),e.intensity=r})}}let y=U(l),b={value:new m(t.x,t.z)},x={value:0},S={value:t.map===`small`?0:t.map===`crown`?1:2},C={value:y.texture},w={value:y.origin},T={value:y.span},E=e(h),D={value:V()};v.push(()=>D.value.dispose()),k.set(h,W),v.push(()=>{n.delete(h),k.delete(h)});let O=h.onBeforeCompile,A=h.customProgramCacheKey;h.customProgramCacheKey=()=>A.call(h)+`-coastal-air-6`,h.onBeforeCompile=function(e,t){O.call(this,e,t),Object.assign(e.uniforms,{caBladeMap:D,caHorizon:r(h),caBed:E.map,caBedSize:E.size,caOrigin:b,caClock:x,caIsland:S,caSpray:C,caMin:w,caExtent:T,caPaintedClouds:Y}),e.fragmentShader=G+e.fragmentShader.replace(`// COAST_PIGMENT`,K).replace(`// COAST_WEATHER`,q)},h.needsUpdate=!0,v.push(()=>{h.dispose(),h.onBeforeCompile=O,h.customProgramCacheKey=A,h.needsUpdate=!0});for(let e of s.children){if(!(e instanceof g)||!/(oat|jade|iris)$/.test(e.name))continue;let t=new _({depthPacking:o,side:2}),n=e.customDepthMaterial;e.customDepthMaterial=t;for(let n of[e.material,t]){let e=n.customProgramCacheKey,t=n.onBeforeCompile;v.push(()=>{n.customProgramCacheKey=e,n.onBeforeCompile=t,n.needsUpdate=!0}),n.customProgramCacheKey=()=>`waterside-breeze`,n.onBeforeCompile=e=>{Object.assign(e.uniforms,{caOrigin:b,caClock:x}),e.vertexShader=`uniform vec2 caOrigin;uniform float caClock;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+J)},n.needsUpdate=!0}v.push(()=>{t.dispose(),e.customDepthMaterial=n})}return{get spray(){return y},update(e,t){x.value=e,t!==l&&(l=t,y.texture.dispose(),y=U(l),C.value=y.texture,w.value=y.origin,T.value=y.span)},dispose(){y.texture.dispose();for(let e of v.splice(0))e()}}}export{O as a,D as i,Y as n,T as o,L as r,w as s,X as t};