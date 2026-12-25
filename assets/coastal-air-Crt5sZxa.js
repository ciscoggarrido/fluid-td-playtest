//# allFunctionsCalledOnLoad
import{E as e,Hn as t,Qr as n,Rn as r,St as i,Wi as a,Xt as o,ar as s,ft as c,mr as l,no as u,ro as d,sn as f,sr as p,ut as m,zi as h}from"./three.core-DYovrwfO.js";import{c as g,i as _,n as v,s as y}from"./island-light-BC8izL1f.js";import{n as b,t as x}from"./ground-pigment-DsVEMf45.js";import{n as S}from"./fused-material-CJnsSy80.js";var C=512,w;function T(){let e=new Uint8Array(C*C*4),{min:t,max:n,floor:r,ceil:i,abs:a,sin:o,cos:s,sqrt:c}=Math,l=0x75d146a7;function u(){return l=Math.imul(l,1664525)+0x3c6ef35f>>>0,l/4294967296}function d(l,u,d,f,p,m,h){let g=s(p),_=o(p),v=a(d*g)+a(f*_)+1,y=a(d*_)+a(f*g)+1;for(let a=r(u-y);a<=i(u+y);a++)for(let o=r(l-v);o<=i(l+v);o++){let r=o-l,i=a-u,s=(r*g+i*_)/d,p=(i*g-r*_)/f,v=1-c(s*s+p*p);if(v<-.5)continue;let y=4*((a&511)*C+(o&511))+m;e[y]=n(e[y],Math.round(h*t(1,n(0,v*t(d,f)+.5))))}}for(let e=0;e<190;e++){let t=u()*C,n=u()*C,i=-.44+.4*(u()-.5),a=3+r(13*u());for(let r=0;r<a;r++){let r=t+56*(u()-.5),a=n+22*(u()-.5)-.38*(r-t),c=2+u()*3.2;d(r-1,a+1,c*1.7,2.4,i,0,180);for(let e=0;e<3;e++){let t=i+(e-1)*.52+.22*(u()-.5),n=c*(.52+.5*u());d(r+n*s(t),a+n*o(t),n,1.22,t,1,125+130*u())}if(!(e%4||u()<.52)){for(let e=0;e<3;e++){let t=e*2.0944+.3;d(r+1.6*s(t),a-1.6+1.6*o(t),1.6,1.19,t,2,245)}d(r,a-1.5,1.46,1.4,0,3,255)}}}return e}function E(){let e=new c(w??=T(),C,C);return e.name=`Island grass and flowers`,e.generateMipmaps=!0,e.wrapS=e.wrapT=a,e.minFilter=t,e.magFilter=r,e.needsUpdate=!0,e}var D=`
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
`;function O(t){let n=new e,i=[];for(let r of[`Spring run and falling sheets`,`Watercourse and falls`,`Spring basin`]){let a=t?.getObjectByName(r);if(!(a instanceof s))continue;let o=a.geometry.getAttribute(`position`);o?.count&&(n.union(new e().setFromBufferAttribute(o)),i.push(o))}let a=new d(1,1,1),o=new d;n.isEmpty()||(n.expandByScalar(2.4),o.copy(n.min),n.getSize(a));let c=i.length?Math.min(5,96/Math.max(...a.toArray())):1,[l,u,f]=a.clone().multiplyScalar(c).ceil().clampScalar(1,96).toArray();a.set(l,u,f).divideScalar(c);let p=new Uint8Array(l*u*f),g=new Set,_=c*1.93,{min:v,max:y,ceil:b,round:x}=Math;for(let e of i)for(let t=0;t<e.count;t++){let n=(e.getX(t)-o.x)*c-.5,r=(e.getY(t)-o.y)*c-.5,i=(e.getZ(t)-o.z)*c-.5,a=x(n*2)+256*x(r*2)+65536*x(i*2);if(!g.has(a)){g.add(a);for(let e=y(0,b(i-_));e<=v(f-1,i+_);e++){let t=(e-i)**2;for(let i=y(0,b(r-_));i<=v(u-1,r+_);i++){let a=t+1.24*(i-r)**2;if(a>_*_)continue;let o=l*(i+u*e);for(let e=y(0,b(n-_));e<=v(l-1,n+_);e++){let t=1-(a+(e-n)**2)/(_*_);t>0&&(p[o+e]=y(p[o+e],x(255*t)))}}}}}let S=new m(p,l,u,f);return S.format=h,S.minFilter=S.magFilter=r,S.generateMipmaps=!1,S.needsUpdate=!0,{texture:S,origin:o,span:a}}var k={pigment:x,glsl:`
    vec2 p=here.xz+caOrigin;
    ${b(!1,`vec4(smoothstep(.15,.80,fsEdge.x),.39*smoothstep(.1,.8,fsEdge.y),0.,1.)`,`min(here.y,9.)`)}
    vec3 velvet=diffuseColor.rgb;
    // SPILLWAY_BANK_MATERIAL
  `},A=`
  #define CLOUDS_ANYWHERE
  uniform vec2 caOrigin,caBedSize;
  uniform sampler2D caBed,caHorizon,caBladeMap;
  uniform float caClock, caIsland, caPaintedClouds;
  uniform highp sampler3D caSpray;
  uniform vec3 caMin, caExtent;
`,j=`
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
  ${D}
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
`,M=`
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
  ${y}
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
`,N=`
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
`,P={value:1};function F(e,t,r,a,c){let d=r.getObjectByName(`Quarry wall faces`);if(!(d instanceof s)||!(d.material instanceof l))return;let m=d.material,h=[];for(let e of t.children){if(e instanceof i){let t=e.color.clone(),n=e.intensity,r=e.shadow.radius;e.color.setHex(0xffedcc),e.intensity=2.73,e.shadow.radius=1.86,h.push(()=>{e.color.copy(t),e.intensity=n,e.shadow.radius=r})}if(e instanceof o){let t=e.color.clone(),n=e.groundColor.clone(),r=e.intensity;e.color.setHex(0xb2deff),e.groundColor.setHex(0xe0b9a2),e.intensity=1.31,h.push(()=>{e.color.copy(t),e.groundColor.copy(n),e.intensity=r})}}let y=O(c),b={value:new u(e.x,e.z)},x={value:0},C={value:e.map===`small`?0:e.map===`crown`?1:2},w={value:y.texture},T={value:y.origin},D={value:y.span},F=_(m),I={value:E()};h.push(()=>I.value.dispose()),S.set(m,k),h.push(()=>{g.delete(m),S.delete(m)});let L=m.onBeforeCompile,R=m.customProgramCacheKey;m.customProgramCacheKey=()=>R.call(m)+`-coastal-air-7`,m.onBeforeCompile=function(e,t){L.call(this,e,t),Object.assign(e.uniforms,{caBladeMap:I,caHorizon:v(m),caBed:F.map,caBedSize:F.size,caOrigin:b,caClock:x,caIsland:C,caSpray:w,caMin:T,caExtent:D,caPaintedClouds:P}),e.fragmentShader=A+e.fragmentShader.replace(`// COAST_PIGMENT`,j).replace(`// COAST_WEATHER`,M)},m.needsUpdate=!0,h.push(()=>{m.dispose(),m.onBeforeCompile=L,m.customProgramCacheKey=R,m.needsUpdate=!0});for(let e of a.children){if(!(e instanceof f)||!/(oat|jade|iris)$/.test(e.name))continue;let t=new p({depthPacking:n,side:2}),r=e.customDepthMaterial;e.customDepthMaterial=t;for(let n of[e.material,t]){let e=n.customProgramCacheKey,t=n.onBeforeCompile;h.push(()=>{n.customProgramCacheKey=e,n.onBeforeCompile=t,n.needsUpdate=!0});let r=e.call(n)+`waterside-breeze`;n.customProgramCacheKey=()=>r,n.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,{caOrigin:b,caClock:x}),e.vertexShader=`uniform vec2 caOrigin;uniform float caClock;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+N)},n.needsUpdate=!0}h.push(()=>{t.dispose(),e.customDepthMaterial=r})}return{get spray(){return y},update(e,t){x.value=e,t!==c&&(c=t,y.texture.dispose(),y=O(c),w.value=y.texture,T.value=y.origin,D.value=y.span)},dispose(){y.texture.dispose();for(let e of h.splice(0))e()}}}export{P as n,F as t};