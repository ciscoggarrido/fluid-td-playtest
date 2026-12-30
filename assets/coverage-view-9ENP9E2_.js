//# allFunctionsCalledOnLoad
import{at as e,dt as t,it as n,lt as r,ot as i,pt as a,xt as o}from"./starvation-Csje-DPr.js";import"./surface-xKHZPBA4.js";import{t as s}from"./glsl-Ca--Ohoe.js";import"./world-Bys_RkEW.js";import{a as c,h as l,n as u}from"./network-BZlcqu_d.js";import{m as d}from"./big-small-Bpqolwmc.js";import{$r as f,Ja as p,Rn as m,Rt as h,_r as g,ft as _,io as v,no as y,ro as b,tr as ee}from"./three.core-DYovrwfO.js";var te={},{smoothstep:ne}=ee,x={mint:[.2,1.31,.92],sky:[.33,.86,1.48],primrose:[1.54,1.29,.33],coral:[1.38,.18,.124],gold:[1.72,1.02,.07],reach:[.14,1.36,.7]},re={rangeRim:{value:new v},rangeFill:{value:new b},rangeShade:{value:new y},rangeGrow:{value:new v},rangeGlint:{value:new v},rangeSweep:{value:new b(0,1,0)},crestAt:{value:new b},crestLight:{value:new b},rangeHue:{value:new b},crestHue:{value:new b}};function ie({kind:e,shape:t}){let n=e===`shield`||e===`bulwark`,r=e===`repair`,i=n||r?``:t.type;return{shield:n,field:r||i===`field`,roam:r||i===`roam`,spot:i===`spot`,cone:i===`cone`}}var ae=({shape:e})=>e.type===`cone`&&!e.locked?(e.turn??0)*o:0;function oe(e,t,n){let{shape:r}=t,i=t.reach/2,a=r.blind/2,s=(r.width??0)*o*.5,c=ae(t),{shield:l,field:u,roam:d,spot:f,cone:p}=ie(t),m=d||l||f,h=e===`view`,g=e===`hover`,_=e===`invalid`,v=n>=0,y=v?1-(1-Math.min(1,n/.33))**3:1,b=re,ee=h?`mint`:_?`coral`:l?`primrose`:u?`sky`:`reach`;if(b.rangeHue.value.fromArray(x[ee]),b.rangeRim.value.set(h?.036:g||m?.05:.065,h?1:g?1.4:1.5,h?.61:g?.6:.34,h?.87:1),b.rangeShade.value.set(h||g?0:.1,h?0:.6),b.rangeFill.value.set(h?.071:_?.02:g?0:f?.03:m?.04:p?.09:.05,h||g?0:_?.16:f?.1:m?.16:p?.34:.22,Math.max(.6,(i-a)*(p?.85:.45))),b.rangeGlint.value.set(0,0,0,_?Math.max(8,Math.floor(i*5)):0),b.rangeSweep.value.set(0,1,0),b.crestAt.value.setScalar(0),b.crestLight.value.setScalar(0),b.crestHue.value.fromArray(l?x.primrose:[.62,1.36,1.02]),v&&!_&&!h){let r=Math.min(5,2.6+t.reach/30),o=Math.max(0,n-.24)/r;if(!g||o<1){let e=o%1;[0,.13,.26].forEach((t,n)=>{let o=e/.885-t/r;o<0||o>1||(b.crestAt.value.setComponent(n,a+(i-a)*o),b.crestLight.value.setComponent(n,(1-o*.8)*[.8,.3,0][n]))}),b.rangeGlint.value.x=.32*(1-ne(Math.abs(e-.885),0,.095))}g||(b.rangeGlint.value.y=.2,b.rangeGlint.value.z=.8975979*n%(2*Math.PI),c>0&&e===`selected`&&b.rangeSweep.value.set(Math.abs(n*c%(4*s)-2*s)-s,.38*s,.155/i))}b.rangeGrow.value.set(g?0:(1-y)*(i-a),g&&y<1?y:2,p&&!h&&!g&&!_?ne(y,.65,1):0,Math.max(1.2,i/6))}var se=`
const float rangeTau=6.28318530718;

// An ornament is made of strokes of light and beads. Each kind only says where its own are, and one piece of code draws
// them, four at a time. Direct3D's compiler works for every stroke that is drawn by itself, and a first visit waits.
struct RangeFlair{
  vec4 away,width,share;  // the strokes: the distance to their spines, their widths, how bright they are
  vec3 pearl,size;        // the beads: the distance to their middles, their radii
  float aa;               // the size of a pixel
};
RangeFlair noFlair(float aa){return RangeFlair(vec4(9.),vec4(0.),vec4(1.),vec3(9.),vec3(0.),aa);}

// A soft shoulder and a narrow, bright centre. Suppress sub-pixel tails
// gradually instead of expanding a faint point into a solid stroke.
vec4 rangeSilk(vec4 away,vec4 width,float aa){
  vec4 w=max(vec4(.001),width),d=abs(away);
  vec4 core=1.-smoothstep(max(vec4(0.),w-aa),w+aa,d);
  vec4 halo=1.-smoothstep(vec4(0.),w*2.9+aa,d);
  return (.72*core+.28*halo)*clamp(width/aa,0.,1.);
}
void rangeShine(RangeFlair f,out vec4 silk,out vec4 pearl){
  vec4 away=vec4(f.pearl,9.),size=vec4(f.size,0.);
  silk=rangeSilk(f.away,f.width,f.aa)*f.share;
  pearl=rangeSilk(away,size,f.aa)+.46*(1.-smoothstep(vec4(0.),size+.5*f.aa,away));
}

// 65. Show charge inside the impact disk. End caps are round and the
// arc occupies exactly the available fraction, including at the seam.
void spotPearl(inout RangeFlair f,vec2 v,float angle,float d,float r,float progress){
  float bead=min(.18,.087*r);
  f.pearl.x=d;
  f.size.x=bead;
  float a=progress*rangeTau*.5;
  float mid=.54+a;
  float relative=mod(-angle-mid,rangeTau)-3.14159265;
  float theta=mid+clamp(relative,-a,a);
  f.away.xy=vec2(d-2.8*bead,length(v-.872*r*vec2(sin(theta),-cos(theta))));
  f.width.xy=vec2(.047,min(.124,.035*r)*step(.5*r,d)*step(.00001,progress));
  f.share.xy=vec2(.28,.74+.26*cos(relative));
}

// 66. Two opposing wakes follow the actual patrol pool. The third, shorter
// one orbits inside it. The glints describe movement, not a unit count.
void patrolWakes(inout RangeFlair f,float angle,float d,float r,float clock){
  float width=min(.17,r*.032);
  float orbit=angle-clock*.52;
  float t=fract(orbit/3.14159265+.5)-.5;
  float s=clamp(1.+t*2.9,0.,1.);
  float b=fract(orbit/rangeTau+.23)-.5;
  f.away.xy=vec2(d-r*(.71+.14*s),d-.52*r);
  f.width.xy=width*vec2(.65*s,.47*clamp(1.+b*6.,0.,1.));
  f.share.xy=1.-smoothstep(vec2(-.018,-.02),vec2(.006,.0),vec2(t,b));
  f.pearl.xy=vec2(length(vec2(t*3.14159265*r,d-r*.85)),length(vec2(b*rangeTau*.52*r,d-.52*r)));
  f.size.xy=vec2(width,width*.8);
}

vec3 rangeLight(vec3 ground,vec3 hue,float light){
  vec3 highlight=mix(hue,vec3(1.53,1.72,1.68),.54*smoothstep(.35,1.08,light));
  return mix(ground,highlight,clamp(light,0.,1.));
}
`,ce=128,S=64,le=-999,ue=s?(i+1)*(e+1):0,de=Math.ceil(ue/i),fe=new Uint8Array(i*(e+de)*4),C=fe.subarray(0,n*4),w=new Uint8Array(n*4),T=new _(fe,i,e+de),pe=s?{pixels:fe.subarray(n*4,(n+ue)*4),texture:T}:void 0,me=0,E={value:0},D=new Float32Array(Math.ceil(n/S)*S*8),he=new _(D,128,D.length/S/8,f,h);for(let e of[T,he])e.minFilter=e.magFilter=g,e.generateMipmaps=!1,e.needsUpdate=!0;var O={idle:0,pylon:1,place:2,selected:3,hover:4,view:5,invalid:6},ge={value:0},_e={value:0},ve={value:0},ye={value:0},k={value:new v(0,0,0,0)},A={value:new b},be={value:new b},xe={value:new y(12,0)},Se={value:new b},Ce={value:new v(0,0,0,0)};function we(e){e?Ce.value.set(e.x/2,e.z/2,e.radius,e.opacity):Ce.value.set(0,0,0,0)}var Te={deploymentRing:Ce,planVisible:ge,planField:{value:T},rangeAtlas:{value:he},rangeMode:_e,rangeCount:ve,rangeClock:ye,rangeTarget:k,targetStatus:A,targetHue:be,targetDots:xe,gateLink:Se,sightOn:E,...re};function Ee(e){De=e,Ae()}var De,Oe;function ke(e){d&&e!==Oe&&(Oe=e,Ae())}function Ae(){let e=De??Oe;e?Se.value.set(e.x/2,e.z/2,De?u:c):Se.value.set(0,0,0)}var je=1.2;function Me(e,t=0,n=0,r=-1,i=!0,a=!1){k.value.set((e?.x??0)/2,(e?.z??0)/2,t/2,n/2),A.value.set(r,+i,+a),be.value.fromArray(x[i?`mint`:`coral`]),xe.value.set(Math.max(12,Math.floor(n/2*11)),+(n>0))}var j=`idle`,Ne=``,M=!1,N=0,P=[],Pe,Fe=()=>!M&&(j===`place`||j===`selected`||j===`hover`);function Ie(e,t){M=t,N=Fe()?N+e:0,ye.value=Fe()?N:-1,P[0]&&oe(j,P[0],ye.value)}function Le(e){let t=!1;for(let r=0;r<n;r++){let n=4*r+3,i=C[n]&ce|e[r];C[n]!==i&&(C[n]=i,t=!0)}t&&(T.needsUpdate=!0)}var Re;function ze(e,t=``){if(E.value=e&&(j===`place`||j===`selected`||j===`hover`)?1:0,e&&E.value&&t!==Re){Re=t,me=0;for(let t=0;t<n;t++){let n=4*t+3;C[n]=C[n]&-129|(e[t]?ce:0),e[t]&&me++}T.needsUpdate=!0}}function Be(e,t,n){F(e,[],n),ze(t,n)}function Ve(){return{on:E.value,tiles:E.value?me:0}}function F(e,t,n){E.value=0,ke(),(j!==e||Ne!==n)&&(N=0),Ne=n,j=e,P=t,ge.value=Number(e!==`idle`),_e.value=O[e],ve.value=t.length,Ie(0,M)}function He(){F(`idle`,[],``)}function Ue(e){Pe=void 0;let t=!1;for(let n=0;n<e.length;n+=4)(C[n]!==e[n]||C[n+1]!==e[n+1]||C[n+2]!==e[n+2])&&(C[n]=e[n],C[n+1]=e[n+1],C[n+2]=e[n+2],t=!0);t&&(T.needsUpdate=!0)}function We(e){F(`pylon`,[],``),Ue(e)}function Ge(e,t,n=``,r){if(!t.length){He();return}F(e,t,n);let i=t[0].hidden;if(e===`place`&&r){_e.value=O.pylon;for(let e=0;e<r.length;e+=4)w[e]=r[e],w[e+1]=r[e+1],w[e+2]=0;for(let e of i)w[e*4+2]=255;Ue(w)}else if(e!==`view`&&Pe!==i){Pe=i;for(let e=0;e<C.length;e+=4)C[e]=C[e+1]=C[e+2]=0;for(let e of i)C[e*4+2]=255;T.needsUpdate=!0}let a=0,s=!1,c=e=>{let t=Math.fround(e);D[a]!==t&&(D[a]=t,s=!0),a++};for(let n of t){let{x:t,z:r,reach:i,facing:a,shape:s}=n,{field:l,shield:u}=ie(n);c(t/2),c(r/2),c(i/2),c(s.blind>0?s.blind/2:le),c(a),c((s.width??0)*o*.5),c(+(e===`view`&&l)),c(+(e===`view`&&u))}s&&(he.needsUpdate=!0)}function Ke(){let e=ve.value,{x:t,y:n,z:r,w:i}=k.value;return{planVisible:ge.value,mode:j,count:e,reduced:M,animated:Fe(),elapsed:N,target:j===`selected`&&r>0?{x:t*2,z:n*2,radius:r*2,hunt:i*2,reload:A.value.x}:null,ring:0,wash:j===`view`?e:0,focus:j===`selected`||j===`place`?e:0,blind:P.filter(e=>e.shape.blind>0).length,strong:0,hidden:P[0]?.hidden.length??0,outline:j===`hover`?e:0,field:P.filter(e=>e.shape.type===`field`).length,sight:Ve(),ranges:P.map(({kind:e,x:t,z:n,reach:r,facing:i,shape:a})=>({kind:e,x:t,z:n,reach:r,facing:i,blind:a.blind,width:a.width??0,turn:a.type===`cone`&&!a.locked?a.turn??0:0}))}}var qe=O.pylon,Je=`
// With a Pylon in hand: the ground there is claimed already comes forward, and what other Pylons that are planned will claim
// has a soft gold wash, warmer where nothing would feed them. claimed: how much of that ground is here. on: whether it is ground.
void paintPlan(inout vec3 turf, vec2 p, float claimed, float on){
  ivec2 last=ivec2(${i-1},${e-1}), cell=ivec2(floor(p-.5));
  vec2 ease=smoothstep(0.,1.,fract(p-.5));
  // The four blocks around, eased into each other.
  vec4 four=vec4(texelFetch(planField,clamp(cell,ivec2(0),last),0).r,texelFetch(planField,clamp(cell+ivec2(1,0),ivec2(0),last),0).r,
    texelFetch(planField,clamp(cell+ivec2(0,1),ivec2(0),last),0).r,texelFetch(planField,clamp(cell+1,ivec2(0),last),0).r);
  vec4 there=step(.22,four), apart=step(.8,four);
  vec4 side=mix(vec4(there.xz,apart.xz),vec4(there.yw,apart.yw),ease.x);
  vec2 is=mix(side.xz,side.yw,ease.y);
  float lip=1.-smoothstep(.07,.2,abs(is.x-.5));
  vec3 gold=vec3(.99,.74,.28);
  turf=mix(turf,gold,claimed);
  turf=mix(turf,mix(gold,vec3(.99,.60,.34),is.y),.17*is.x+.33*lip);
  GUIDE_STROKE(on*.33*lip);
}
`,Ye=e=>`vec3(${x[e].map(e=>e.toFixed(3)).join()})`,Xe=`
// Keep the lines sharp while the world behind a translucent wash
// still receives depth haze and lens effects.
#ifdef DISPLAY_GUIDES
  float guideCoverage=0.;
  #define GUIDE_STROKE(x) guideCoverage=max(guideCoverage,(x))
#else
  #define GUIDE_STROKE(x)
#endif
uniform float planVisible, sightOn, rangeClock;
uniform int rangeCount, rangeMode;
uniform sampler2D planField, rangeAtlas;
uniform vec4 rangeTarget, deploymentRing;
uniform vec3 targetStatus, targetHue, gateLink;
uniform vec2 targetDots;
// How a range by itself is lit in this frame: range-look.ts says what is what.
uniform vec4 rangeRim, rangeGrow, rangeGlint;
uniform vec3 rangeFill, rangeSweep, rangeHue, crestHue, crestAt, crestLight;
uniform vec2 rangeShade;
${se}

const vec3 navy=vec3(.009,.029,.078);
// The middle of the brightest lines and beads.
const vec3 edgeLight=vec3(.62,1.66,1.16);

// Two circles of light that belong to no range: the HQ's deployment edge, one narrow mint line with no wash over the
// playable terrain, and how far a Gate or a Pylon links: beads on a breath of light, as down the sides of a cone.
void paintLinks(inout vec3 lit, vec2 p, float on){
  vec2 v=p-gateLink.xy;
  vec2 rim=vec2(length(p-deploymentRing.xy)-deploymentRing.z,abs(length(v)-gateLink.z));
  vec2 aa=clamp(fwidth(rim)*.55,vec2(.012,.009),vec2(.14,.12));
  float beads=max(1.,floor(6.28318531*gateLink.z/${je}));
  float along=abs(fract(atan(v.x,v.y)*beads/6.28318531)-.5)*6.28318531*gateLink.z/beads, bead=length(vec2(rim.y,along));
  float core=max(.075,aa.y*1.7);
  // The edge's light and its shadow; a bead's middle, its shadow, its glow and the breath of light between two.
  vec2 edge=1.-smoothstep(vec2(.034,.04),vec2(.034,.13)+aa.x,abs(rim.xx));
  vec4 soft=1.-smoothstep(vec4(core-aa.y,core,0.,0.),vec4(core+aa.y,core+.13+aa.y,.52,.5),vec4(bead,bead,bead,rim.y));
  edge*=on*deploymentRing.w;
  soft*=on*step(.0001,gateLink.z);
  float glow=.9*soft.z*soft.z+.20*soft.w*soft.w;
  GUIDE_STROKE(max(edge.x,soft.x));
  lit=mix(lit,vec3(.025,.14,.16),.26*edge.y);
  lit=mix(lit,vec3(.42,1.,.83),.67*edge.x);
  lit=mix(lit,vec3(.035,.025,.12),.30*soft.y);
  lit=mix(lit,lit*.7+vec3(.42,.16,.80),min(1.,glow));
  lit=mix(lit,vec3(1.42,1.16,1.78),soft.x);
}
// D448 sight: a dotted pale line round the blocks it sees, with no fill:
// the fog itself already shows what is seen. du and dv: a pixel's step across and up, wide: the longer one, squared.
void paintSight(inout vec3 lit, vec2 p, float aa, vec2 du, vec2 dv, float wide){
  // Only on the ground: on a cliff face the map position barely moves up the
  // screen, so a face standing on a block edge would light up in stripes.
  float flatness=smoothstep(.18,.4,abs(du.x*dv.y-du.y*dv.x)/(wide+1e-8));
  ivec2 last=ivec2(${i-1},${e-1}), tile=ivec2(floor(p));
  vec2 f=fract(p);
  ivec2 next=ivec2(step(.5,f))*2-1;
  float here=step(.5,texelFetch(planField,clamp(tile,ivec2(0),last),0).a);
  vec2 there=step(.5,vec2(texelFetch(planField,clamp(tile+ivec2(next.x,0),ivec2(0),last),0).a,
    texelFetch(planField,clamp(tile+ivec2(0,next.y),ivec2(0),last),0).a));
  float w=max(.05,aa*1.1);
  vec2 line=here*(1.-there)*(1.-smoothstep(w,w+aa,min(f,1.-f)))*step(.42,fract(p.yx*2.));
  float eye=max(line.x,line.y)*flatness;
  GUIDE_STROKE(eye);
  lit=mix(lit,navy,.45*eye);
  lit=mix(lit,vec3(.92,1.02,1.45),.9*eye);
}
// The ranges. Only the view of all of them (held C) draws more than one: each then adds to the same few sums. What
// there is besides, ripples and ornaments, belongs to a range by itself and comes after the loop.
void paintReach(inout vec3 lit, vec2 p, float aa){
  float stroke=max(rangeRim.x,aa*rangeRim.y);
  vec4 site, shape;
  vec2 v;
  float d, dist, side;
  // How far a point is inside, on the rim's shadow and on the rim; the rims that are the sky's and the Shield's.
  vec3 cover=vec3(0.);
  vec2 kin=vec2(0.);
  for(int i=0;i<rangeCount;i++){
    ivec2 cell=ivec2((i&63)*2,i>>${Math.log2(S)});
    site=texelFetch(rangeAtlas,cell,0);
    shape=texelFetch(rangeAtlas,cell+ivec2(1,0),0);
    v=p-site.xy;
    d=length(v);
    // Both edge glows are clipped to the hittable annulus. Even during
    // growth the interior of the blind radius stays clear.
    dist=min(site.z-rangeGrow.x-d,d-site.w);
    // atan2(dx,dz) is the game bearing. Clip the fill on the true angular
    // planes, with no bright rails along them.
    vec2 s=sin(shape.xy), c=cos(shape.xy);
    side=dot(v,vec2(s.x,c.x))*s.y-abs(dot(v,vec2(c.x,-s.x)))*c.y+999.*step(shape.y,0.);
    vec4 t=smoothstep(vec4(-aa,-aa,stroke,stroke-aa),vec4(aa,aa,stroke+aa*2.+.046,stroke+aa),vec4(side,dist,vec2(abs(dist))));
    vec3 one=vec3(t.y,1.-t.zw)*t.x*step(-.35,dist);
    cover=max(cover,one);
    kin=max(kin,one.z*shape.zw);
  }
  if(cover.x+cover.y>0.){
    // What terrain hides, a block a texel, without its corners: the four blocks around, eased into each other.
    ivec2 last=ivec2(${i-1},${e-1}), cell=ivec2(floor(p-.5));
    vec2 ease=smoothstep(0.,1.,fract(p-.5));
    vec4 four=vec4(texelFetch(planField,clamp(cell,ivec2(0),last),0).b,texelFetch(planField,clamp(cell+ivec2(1,0),ivec2(0),last),0).b,
      texelFetch(planField,clamp(cell+ivec2(0,1),ivec2(0),last),0).b,texelFetch(planField,clamp(cell+1,ivec2(0),last),0).b);
    vec2 pair=mix(four.xz,four.yw,ease.x);
    float shade=mix(pair.x,pair.y,ease.y);
    float angle=atan(v.x,v.y+1e-9), cycle=fract(.5+angle/rangeTau);
    float bearing=mod(angle-shape.x+3.14159265,rangeTau)-3.14159265;
    // How far round the rim is drawn, the glow in from it, a turning cone's sweep.
    vec3 soft=1.-smoothstep(vec3(rangeGrow.y-.02,0.,0.),vec3(rangeGrow.y,rangeFill.z,rangeSweep.y),
      vec3(cycle,max(0.,dist),abs(bearing-rangeSweep.x)));
    // The shine that goes round.
    float turn=smoothstep(.76,1.,cos(angle-rangeGlint.z));
    vec3 crest=abs(d-crestAt);
    float ripple=dot(crestLight,.41*(1.-smoothstep(.023,.06+aa,crest))+.17*(1.-smoothstep(.04,.38+aa,crest)));
    float glint=rangeGlint.x+rangeGlint.y*turn;
    // A cone's light fades toward its sides, so they don't cut the ground like a ruler.
    float area=cover.x*(1.-shade*rangeShade.y)*(1.-rangeGrow.z*.75*(1.-smoothstep(0.,min(1.6,.6*d*shape.y),side)));
    // Close to the edge the light is at its strongest.
    float lip=1.-smoothstep(0.,1.2,dist);
    float fill=rangeFill.x+rangeFill.y*(soft.y*soft.y+1.5*lip*lip)+rangeSweep.z*soft.z*d;
    lit=mix(lit,navy,cover.x*shade*rangeShade.x);
    GUIDE_STROKE(fill*area);
    lit=mix(lit,rangeHue,fill*area);
    lit=mix(lit,crestHue,ripple*area);
    // The sides of a cone: no lines, a breath of light and a row of beads, counted from the far edge.
    if(rangeGrow.z>0.){
      float far=site.z-rangeGrow.x, along=sqrt(max(0.,d*d-side*side));
      float bead=length(vec2(side-.1,(fract((far-along)/rangeGrow.w+.5)-.5)*rangeGrow.w));
      vec3 glow=1.-smoothstep(vec3(.055-aa,0.,0.),vec3(.085+aa,.42,.8),vec3(bead,bead,side));
      glow*=cover.x*rangeGrow.z*smoothstep(1.2,2.8,along);
      float breath=.14*glow.z*glow.z+.55*glow.y*glow.y;
      GUIDE_STROKE(max(glow.x,breath));
      lit=mix(lit,rangeHue,breath);
      lit=mix(lit,edgeLight,glow.x);
    }
    // The edge of a wrong place is no line, but a row of beads.
    float pegs=step(.5,rangeGlint.w), peg=length(vec2(dist-.13,(fract(cycle*rangeGlint.w)-.5)*rangeTau*d/max(1.,rangeGlint.w)));
    vec2 pearl=(1.-smoothstep(vec2(.10-aa,0.),vec2(.12+aa,.6),vec2(peg)))*pegs*smoothstep(-aa,aa,side);
    GUIDE_STROKE(pearl.x);
    lit=mix(lit,rangeHue,.5*pearl.y*pearl.y);
    lit=mix(lit,mix(rangeHue,vec3(1.65),.22),pearl.x);
    vec2 rim=cover.yz*soft.x*(1.-pegs);
    GUIDE_STROKE(rim.x);
    lit=mix(lit,navy,rangeRim.z*rim.x);
    vec3 hue=mix(mix(rangeHue,${Ye(`sky`)},kin.x),${Ye(`primrose`)},kin.y);
    lit=mix(lit,mix(mix(hue,edgeLight,.45*step(.0001,rangeFill.y)),vec3(1.65),glint),rangeRim.w*rim.y);
    lit+=rangeHue*glint*soft.y*area;
  }
}
// Where a chosen gun aims, or a Roam unit's patrol, inside its range.
void paintTarget(inout vec3 lit, vec2 p, float aa){
  vec2 v=p-rangeTarget.xy;
  float d=length(v), r=rangeTarget.z, hunt=rangeTarget.w;
  float angle=atan(v.x,v.y+1e-9), cycle=fract(.5+angle/rangeTau);
  // The search ring is a row of dots.
  float along=abs(fract(cycle*targetDots.x)-.5)*rangeTau*hunt/targetDots.x;
  // The search disk, a dot, the target's disk and the shadow of its rim.
  vec4 soft=1.-smoothstep(vec4(hunt-aa,.058,r-aa,.09),vec4(hunt+aa,.081+aa,r+aa,.14+aa),vec4(d,length(vec2(d-hunt,along)),d,abs(d-r)));
  soft.xy*=targetDots.y;
  GUIDE_STROKE(max(soft.y,soft.w));
  lit=mix(lit,targetHue,.043*soft.x);
  lit=mix(lit,vec3(1.23),.78*soft.y);
  lit=mix(lit,targetHue,.14*soft.z);
  lit=mix(lit,navy,.66*soft.w);
  lit=mix(lit,targetHue,1.-smoothstep(.043,.062+aa,abs(d-r)));
  if(targetStatus.y>.5 && d<r){
    RangeFlair f=noFlair(aa);
    float patrol=step(.5,targetStatus.z);
    if(patrol>0.)patrolWakes(f,cycle*rangeTau,d,r,max(0.,rangeClock));
    else spotPearl(f,v,angle,d,r,targetStatus.x);
    vec4 silk, pearl;
    rangeShine(f,silk,pearl);
    // A wake and its head: the brighter of the two.
    vec2 both=min(silk.xy,pearl.xy)*patrol;
    float light=(dot(silk+pearl,vec4(1.))-both.x-both.y)*smoothstep(.04,.13,r-d);
    GUIDE_STROKE(light);
    lit=rangeLight(lit,targetHue,light);
  }
}
// du, dv: a pixel's step in p, across and up. on: 1, or 0 for what lies too low.
void paintRange(inout vec3 lit, vec2 p, vec2 du, vec2 dv, float on){
  if(deploymentRing.w+gateLink.z>0.)paintLinks(lit,p,on);
  if(sightOn+float(rangeCount)>0. && on>0.){
    float wide=max(dot(du,du),dot(dv,dv)), aa=clamp(sqrt(wide)*.55,.009,.095);
    if(sightOn>.5)paintSight(lit,p,aa,du,dv,wide);
    if(rangeCount>0){
      paintReach(lit,p,aa);
      if(rangeMode==${O.selected} && rangeTarget.z>0.)paintTarget(lit,p,aa);
    }
  }
}
`;function Ze(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`|quarry-range-v9`,e.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,Te),e.fragmentShader=Xe+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec2 rangeAt=vBoxPos.xz/2.;
      paintRange(outgoingLight,rangeAt,dFdx(rangeAt),dFdy(rangeAt),1.);
      #include <opaque_fragment>
    `),te.project?.(e)}}var I=new Uint8Array(n*4),L=new _(I,i,e,f,p);L.minFilter=L.magFilter=m,L.generateMipmaps=!1,L.needsUpdate=!0;var Qe={value:L},$e={value:0},et=[`Claimed Turf`,`Survey Mesh`,`Signal Seeds`,`Stitched Border`],tt={value:0},nt={value:0},rt={value:new v},R={value:new b};function it(e){let t=et.indexOf(e);t>=0&&(tt.value=t)}var z=new Uint8Array(n),B,V=new Uint8Array(n),at=new Float32Array(n).fill(-10),H=new Float32Array(n).fill(-10),ot=1.8,st=.83,U=0,W=0,G=new Uint8Array(n),K=0;function q(e){let t=U-H[e],n=e*4;H[e]>-9&&t>=st&&(H[e]=-10,W--),I[n]=V[e]*255,I[n+1]=G[e],I[n+2]=V[e]&&t>=0&&t<st?Math.round(255*Math.sin(t/st*Math.PI)**1.65):0,I[n+3]=z[e]*255}function J(){$e.value=Number(K>0),L.needsUpdate=!0}var ct=32,lt=128;function ut(t){let n=new Set(t),r=new Map,a=e=>Math.max(0,Math.abs(e)-.5),o=(t,r,o)=>{let s=t%i,c=Math.floor(t/i),l=r+.5;for(let u=-r;u<=r;u++)for(let d=-r;d<=r;d++)(s+d>=0&&s+d<i&&c+u>=0&&c+u<e&&n.has(t+u*i+d))!==o&&(l=Math.min(l,Math.hypot(a(d),a(u))));return l};for(let t of n){r.set(t,o(t,4,!0));let a=t%i,s=Math.floor(t/i);for(let c=-2;c<=2;c++)for(let l=-2;l<=2;l++){let u=t+c*i+l;a+l>=0&&a+l<i&&s+c>=0&&s+c<e&&!n.has(u)&&!r.has(u)&&r.set(u,-o(u,2,!1))}}return r}var Y=``,X=0,Z=0,Q=new Map;function dt(e=[]){let t=e.join();if(t===Y)return;Y=t;let n=Q;Q=e.length?ut(e):new Map;for(let e of new Set([...n.keys(),...Q.keys()])){let t=Q.get(e),n=t===void 0?0:Math.max(1,Math.min(255,Math.round(lt+t*ct)));G[e]!==n&&(K+=Number(n>0)-Number(G[e]>0),G[e]=n,q(e))}if(Z=Math.max(0,...Q.values()),e.length){let t=e.map(e=>e%i),n=e.map(e=>Math.floor(e/i));R.value.set((Math.min(...t)+Math.max(...t)+1)/2,(Math.min(...n)+Math.max(...n)+1)/2,R.value.z)}ft(),J()}function ft(e=!1){if(!Y){rt.value.set(0,0,0,0);return}let t=e?1:1-(1-Math.min(1,X/.33))**3,n=e?1:Math.max(0,X-.24)/3%1/.885;rt.value.set(Math.max(.9,Z*.72),Z*(1-n),e||n>=1?0:.8*(1-n*.8),(1-t)*Z),R.value.z=e?-9:.8975979*X%(2*Math.PI)}function pt(e){let i=new Float32Array(n).fill(1/0);for(let n of e.nodes)if(l(n.kind)&&n.online&&n.progress===1)for(let e of r(n.x,n.z,n.kind))i[e]=Math.min(i[e],Math.hypot(t(e)-n.x,a(e)-n.z));return i}function mt(e,t){H[e]<-9&&W++,H[e]=U+(Number.isFinite(t)?t:0)*.09,at[e]=U}function ht(){if(!B)return;let e=pt(B);for(let t=0;t<n;t++)V[t]&&(mt(t,e[t]),q(t));J()}var gt=n>>2,$=e=>e.byteOffset&3?void 0:new Uint32Array(e.buffer,e.byteOffset,gt),_t=$(z),vt=$(V);function yt(e){B=e;let t=!1,r,i=n=>{let i=e.wetTiles[n],a=e.claimedTiles[n];(z[n]!==i||V[n]!==a)&&(z[n]=i,t=!0,V[n]!==a&&(a&&U-at[n]>ot&&mt(n,(r??=pt(e))[n]),!a&&H[n]>-9&&(H[n]=-10,W--),K+=Number(a===1)-Number(V[n]===1),V[n]=a),q(n))},a=$(e.wetTiles),o=$(e.claimedTiles);if(a&&o){for(let e=0;e<gt;e++)if(_t[e]!==a[e]||vt[e]!==o[e])for(let t=4*e;t<4*e+4;t++)i(t);for(let e=4*gt;e<n;e++)i(e)}else for(let e=0;e<n;e++)i(e);t&&J()}function bt(e,t=!1){if(U+=e,nt.value=U,Y?(X+=e,ft(t)):X=0,W){for(let e=0;e<n;e++)H[e]>-9&&q(e);J()}}var xt=`
uniform float harvestStyle, harvestClock, harvestVisible;
uniform vec4 claimLook;
uniform vec3 claimShine;
uniform sampler2D harvestField;
/** The three that are only for tests. lean: which way the claim's edge runs. */
void paintTestStyle(inout vec3 turf, vec2 p, vec2 cell, vec2 f, float area, float outline, float gridInk, float pins, float glint, float danger, vec3 amber, vec2 lean){
  if(harvestStyle<1.5){
    // Matte chalk grid, with brighter corner pins and a sweep on capture.
    turf=mix(turf,vec3(.67,.77,.25),area*.14);
    turf=mix(turf,vec3(.84,.9,.48),gridInk*area*.27);
    turf=mix(turf,amber,gridInk*pins*outline*.76+outline*.11);
    float scan=sin(p.y*4.8+harvestClock*3.1)*.5+.5;
    turf+=vec3(.28,.28,.09)*area*gridInk*pow(scan,9.)*glint;
  }else if(harvestStyle<2.5){
    // Orderly ground-level seeds, not airborne particles; a wider traveling pulse.
    turf=mix(turf,turf*vec3(1.18,1.075,.73)+vec3(.035,.025,0.),area*.58);
    float d=length(f-.5-vec2(.07*sin(cell.y*3.),.055*cos(cell.x*2.)));
    vec2 seed=(1.-smoothstep(vec2(.032,.04),vec2(.079+min(.04,fwidth(d)),.185),vec2(d)))*area;
    float breathe=.87+.13*sin(cell.x*.81+cell.y*1.17+harvestClock*1.6);
    turf=mix(turf,vec3(1.,.91,.54),seed.x*(.71+.20*glint)*breathe);
    turf+=vec3(.55,.38,.07)*seed.y*glint;
  }else{
    // A dashed thread without fill. Switch to the longer tangent axis at bends.
    float tangent=mix(p.y,p.x,step(abs(lean.x),abs(lean.y)));
    float phase=fract(tangent*2.03+.09);
    vec2 ends=smoothstep(vec2(.065,.7),vec2(.14,.82),vec2(phase));
    float dash=outline*ends.x*(1.-ends.y), threat=mix(1.,step(.27,fract(tangent*3.13)),danger);
    turf=mix(turf,turf*.58,dash*.24);
    turf=mix(turf,amber,dash*threat*(.78+.18*glint));
  }
}
/** The build grid, claimed ground, what a building would claim, and the Pylons' forecast. dx, dy: a pixel's step in p. */
void paintTurf(inout vec3 turf, vec2 p, vec2 dx, vec2 dy, float shelf){
  vec2 wide=abs(dx)+abs(dy), cell=floor(p), f=p-cell, seam=min(f,1.-f);
  float edge=min(seam.x,seam.y), corner=max(seam.x,seam.y);
  vec2 ruler=seam/max(wide,vec2(.0001));
  float line=grid*(1.-smoothstep(.1,1.,min(ruler.x,ruler.y)));
  GUIDE_STROKE(line);
  turf*=1.-line*(.22-.08*abs(sign(shelf)));
  if(harvestVisible>.5 || (planVisible>.5 && rangeCount==0)){
    float ground=step(-.01,shelf);
    vec3 bare=turf;
    const vec2 size=vec2(${i}.,${e}.);
    vec4 tile=textureLod(harvestField,(cell+.5)/size,0.), field=textureLod(harvestField,p/size,0.)*harvestVisible;
    // Most receivers are inside or outside a solid patch. Only where
    // bilinear coverage straddles a claim boundary can this short filter
    // change its contour.
    float bled=field.r;
    vec2 lean=vec2(0.);
    if(field.r>0. && field.r<1.){
      vec4 about=vec4(textureLod(harvestField,(p-vec2(.31,0.))/size,0.).r,textureLod(harvestField,(p-vec2(0.,.31))/size,0.).r,
        textureLod(harvestField,(p+vec2(.31,0.))/size,0.).r,textureLod(harvestField,(p+vec2(0.,.31))/size,0.).r);
      bled=field.r*.58+dot(about,vec4(.105));
      lean=about.zw-about.xy;
    }
    float dry=1.-step(.55,tile.a), glint=field.b;
    float soft=fwidth(bled);
    float footprint=max(length(dx),length(dy)), pixel=clamp(footprint,.012,.15);
    // Inside the claim, goo near by, off the grid's lines, off the claim's edge.
    vec4 a=smoothstep(vec4(.43,.08,.023,.032),vec4(.64,.47,.055+min(.045,max(wide.x,wide.y)),.096+max(soft,.017)),
      vec4(bled,field.a,edge,abs(bled-.51)));
    // Out of a tile's corner for the pins, too far away for dew.
    vec2 b=1.-smoothstep(vec2(.105,.128),vec2(.207,.25),vec2(corner,footprint));
    float area=a.x*dry, outline=(1.-a.w)*dry, gridInk=1.-a.z;
    vec3 amber=mix(vec3(1.,.84,.32),vec3(1.,.36,.1),a.y);
    if(harvestStyle<.5){
      // Sunlit grass rather than an additive overlay. A very fine straw lip defines the union.
      turf=mix(turf,turf*vec3(1.34,1.10,.64)+vec3(.118,.045,.009),area*.72);
      turf=mix(turf,amber,outline*.23);
      turf+=vec3(.119,.083,.012)*glint*area;
    }else paintTestStyle(turf,p,cell,f,area,outline,gridInk,b.x,glint,a.y,amber,lean);
    // Dew-like pinpricks on earned territory. One subtly jittered candidate per
    // 3 x 2 patch, with independent slow breaths to avoid a whole field blinking.
    vec2 bed=floor(cell/vec2(3.,2.));
    vec3 rand=fract(vec3(16.719,37.137,71.231)*fract(dot(bed+vec2(9.4,2.1),vec2(.12731,.14863))));
    vec2 miss=cell-bed*vec2(3.,2.)-floor(rand.xy*vec2(3.,2.));
    float phase=fract(harvestClock/(4.1+rand.z*2.7)+rand.x+.38*rand.y);
    vec2 breath=smoothstep(vec2(.02,.19),vec2(.14,.41),vec2(phase));
    float breathe=breath.x*(1.-breath.y);
    vec2 at=abs(f-.5-(rand.yz-.5)*.24);
    float across=max(at.x,at.y), far=length(at), ray=.162+.068*breathe;
    // Its four rays, along and across, the core and the halo.
    vec4 dew=1.-smoothstep(vec4(ray-pixel*.23,.028,.036,.041),vec4(ray+pixel*.44,.028+pixel*.45,.054+pixel*.40,.20+pixel*.37),
      vec4(across,min(at.x,at.y)+across*.22,far,far));
    // Use the nearest tile's authoritative bits, never the filtered visual
    // union or the cursor mask, so there is no seepage over a goo/claim boundary.
    float dewOn=step(.5,tile.r)*dry*(1.-min(1.,dot(miss,miss)))*b.y*breathe;
    turf=mix(turf,mix(vec3(.94,1.,.72),vec3(1.,.90,.57),rand.z),dewOn*(max(dew.z*.79,dew.x*dew.y*.61)+dew.w*.20));
    if(rangeMode==${qe})paintPlan(turf,p,area*.08+outline*.34,ground);
    turf=mix(bare,turf,ground);
  }
}
// What a building in hand would harvest, in the ranges' light (concept 558, D683): one fine bright edge, rounded as claimed
// ground is, and a soft fill that gathers toward it. Ground that is claimed already keeps a third of it. Painted after the
// lights of the world, as the ranges are, so it glows. aa: half a pixel. on: 0 for what lies too low.
void paintClaim(inout vec3 lit, vec2 p, float aa, float on){
  const vec2 size=vec2(${i}.,${e}.);
  vec2 here=textureLod(harvestField,p/size,0.).rg;
  vec4 about=vec4(textureLod(harvestField,(p-vec2(.42,0.))/size,0.).g,textureLod(harvestField,(p-vec2(0.,.42))/size,0.).g,
    textureLod(harvestField,(p+vec2(.42,0.))/size,0.).g,textureLod(harvestField,(p+vec2(0.,.42))/size,0.).g);
  float dist=((here.g*.2+dot(about,vec4(.2)))*255.-${lt}.)/${ct}.-claimLook.w;
  if(on*here.g>0. && dist>-1.1){
    float stroke=max(.05,aa*1.4), fresh=1.-.68*smoothstep(.3,.7,here.r), crest=abs(dist-claimLook.y);
    const vec3 claimHue=vec3(${x.reach.map(e=>e.toFixed(3)).join()});
    vec2 v=p-claimShine.xy;
    // Off the rim's shadow, off the rim, inside, the light round it.
    vec4 t=smoothstep(vec4(stroke,stroke-aa,-aa,-.6),vec4(stroke+aa*2.+.046,stroke+aa,aa,0.),vec4(vec2(abs(dist)),vec2(dist)));
    // The glow in from the rim, its strongest part, the ripple and its trail, the shine that goes round.
    vec4 g=1.-smoothstep(vec4(0.,0.,.023,.04),vec4(claimLook.x,1.2,.06+aa,.38+aa),vec4(vec2(max(0.,dist)),vec2(crest)));
    float glint=.2*smoothstep(.76,1.,cos(atan(v.x,v.y+1e-9)-claimShine.z))*step(-5.,claimShine.z);
    float fill=fresh*t.z*(.05+.22*g.x*g.x+.30*g.y*g.y), halo=fresh*t.w*t.w*(1.-t.z), ripple=fresh*t.z*claimLook.z*(.41*g.z+.17*g.w);
    vec2 rim=fresh*(1.-t.xy);
    // Only the rim: the grass inside lives on under the light (a mark takes it away).
    GUIDE_STROKE(rim.y);
    lit=mix(lit,claimHue,fill);
    lit+=claimHue*halo*.22;
    lit=mix(lit,vec3(.62,1.36,1.02),ripple);
    lit=mix(lit,navy,.34*rim.x);
    lit=mix(lit,mix(mix(claimHue,edgeLight,.45),vec3(1.65),glint),rim.y);
    lit+=claimHue*glint*g.x*t.z*fresh;
  }
}
`;export{Le as A,Ee as C,ze as D,Ge as E,te as M,Be as O,we as S,ke as T,Je as _,nt as a,Te as b,tt as c,dt as d,it as f,He as g,Ze as h,R as i,x as j,pe as k,$e as l,Ie as m,bt as n,Qe as o,yt as p,rt as r,xt as s,et as t,ht as u,Xe as v,We as w,Me as x,Ke as y};