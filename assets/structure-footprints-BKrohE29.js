//# allFunctionsCalledOnLoad
import{$r as e,Dt as t,Ja as n,Rn as r,Rt as i,U as a,_r as o,ar as s,ft as c,in as l,io as u,ir as d,jr as f,no as p,qi as ee,ro as m,sn as h,ta as g,tr as te}from"./three.core-DYovrwfO.js";import{$ as _,D as v,Q as ne,R as re,U as ie,Z as ae,at as oe,b as se,c as y,d as b,f as ce,i as x,j as le,l as S,lt as C,n as w,nt as ue,r as T,rt as de,s as fe,ut as pe,vt as me}from"./coverage-w8AYJt-8.js";import{f as he}from"./surface-D8_465zG.js";import{i as ge}from"./headquarters-CTFghMrd.js";import{s as _e}from"./island-contact-C565a_7o.js";import{D as ve,O as ye,d as be,t as E}from"./world-C0KXy1sc.js";import{f as xe,l as Se,s as Ce}from"./camps-Dotyxk-7.js";import{_ as we,m as Te}from"./network-w2rZNu1B.js";var D={},Ee=`
const float rangeTau=6.28318530718;

// An ornament is made of strokes of light and beads. Each kind only says where its own are, and one piece of code draws
// them, four at a time. Direct3D's compiler works for every stroke that is drawn by itself, and a first visit waits.
struct RangeFlair{
  vec4 away,width,share;  // the strokes: the distance to their spines, their widths, how bright they are
  vec3 pearl,size;        // the beads: the distance to their middles, their radii
  float aa,film;          // the size of a pixel, and what light there is besides
};
RangeFlair noFlair(float aa){return RangeFlair(vec4(9.),vec4(0.),vec4(1.),vec3(9.),vec3(0.),aa,0.);}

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

// 60. Three cushions of light, each with a much finer inside echo.
void pulseCrescents(inout RangeFlair f,float angle,float gap,float radius){
  float arc=max(0.,(-cos(3.*angle)-.14)/.86);
  float depth=min(radius*.12,1.25);
  float crest=gap-depth*(.46+.33*(1.-arc));
  f.away.xy=vec2(crest,crest-depth*(.45+.45*arc));
  f.width.xy=vec2(.41,.085)*depth*arc;
  f.share.xy=vec2(.88,.57);
}

// 61. Water beads held between the threshold and a soft, triple wave.
void waterCrests(inout RangeFlair f,float angle,float gap,float radius){
  float depth=min(radius*.14,1.4);
  float wave=.5+.5*cos(4.*angle);
  f.away.xyz=gap-depth*(.31+.47*wave)-depth*vec3(0.,.27,.55);
  f.width.xyz=vec3(.071,.062,.054)*depth;
  f.share.xyz=.76*vec3(1.,.49,.31);
  float arc=(fract(4.*angle/rangeTau+.5)-.5)*1.57079633*radius;
  vec2 q=vec2(arc,gap-.375*depth);
  f.pearl=vec3(length(q*vec2(.73,1.)),length(q-vec2(.369,-.048)*depth),length(q+vec2(.36,.03)*depth));
  f.size=vec3(.149,.082,.066)*depth;
}

// 62. Opposing drops with tapered tails. The inner pair curls the other
// way, outside the blind edge. Their width stays small on map-wide ranges.
// x: the outer pair, y: the inner one.
void mortarDrops(inout RangeFlair f,float angle,vec2 gap,vec2 radius){
  vec2 turn=vec2(angle+.92,.88-angle),scale=min(radius*.16,1.42);
  vec2 x=(fract(turn/3.14159265+.5)-.5)*3.14159265*radius;
  vec2 t=clamp(1.+x/(3.2*scale),0.,1.);
  vec2 over=max(vec2(0.),x),y=gap-(.19+.27*t)*scale;
  f.away.xy=sqrt(over*over+y*y);
  f.width.xy=scale*.225*t*t*step(gap,vec2(1.4))*step(vec2(0.),radius);
}

// The four broad lens reflections from 67 now follow the circular dome.
void fieldFilm(inout RangeFlair f,float angle,float gap,float radius){
  float lens=smoothstep(-.38,1.,cos(4.*angle));
  float sag=min(.65,radius*.14)*lens;
  f.away.x=gap-sag;
  f.width.x=.024+radius*.006;
  f.share.x=lens*.46;
  f.film=lens*.25*(1.-smoothstep(.0,.08+f.aa+2.*sag,abs(gap-sag)*2.));
}

// The far end of a cone, u from -1 to 1 across it.
void coneFlair(inout RangeFlair f,float u,float gap,float span,bool turns){
  float unit=min(2.45,span*.38);
  vec2 q=vec2(abs(u)*span,gap),middle=vec2(.78,.68);
  if(turns){
    unit=min(1.,span/3.5);
    q.x=(u-.48)*span;
    middle=vec2(0.,.78);
  }
  q/=unit;
  f.aa/=unit;
  vec2 bend=q-middle;
  float along=atan(bend.x,-bend.y);
  if(turns){
    // 63. A rolling lip of water. Its tail hugs the true front arc. Only
    // the fill changes at the radial limits, even while the nozzle turns.
    float t=clamp(1.+q.x/2.5,0.,1.);
    // Continue the bend through its crown, then dissolve the inward tip.
    along+=rangeTau*step(along,-1.57);
    f.away.xy=vec2(q.y-(.235+.16*t*t),length(bend)-.385);
    f.width.xy=vec2(.13*t*t,(.13+.052*sin(along))*(1.-smoothstep(2.17,3.55,along)));
    f.share.xy=vec2(1.-smoothstep(-.05,.08,q.x),smoothstep(-.08,.04,along));
    f.pearl.xy=vec2(length(q+vec2(2.78,-.31)),length(q+vec2(3.13,-.39)));
    f.size.xy=vec2(.103,.072);
  }else{
    // 64. Mirror two round clasps at the far end of the fixed sector.
    float a=clamp(along,0.,2.62);
    f.away.x=length(bend-.46*vec2(sin(a),-cos(a)));
    f.width.x=.135+.067*sin(a);
    f.pearl.x=length(q*vec2(.79,1.)-vec2(0.,.43));
    f.size.x=.173;
  }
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
`,{smoothstep:De}=te,O={mint:[.2,1.31,.92],sky:[.33,.86,1.48],primrose:[1.54,1.29,.33],coral:[1.38,.18,.124]},k={none:0,crescents:1,crests:2,drops:3,film:4,curl:5,clasps:6},Oe={rangeRim:{value:new u},rangeFill:{value:new u},rangeShade:{value:new p},rangeGrow:{value:new u},rangeGlint:{value:new u},rangeSweep:{value:new m(0,1,0)},crestAt:{value:new m},crestLight:{value:new m},rangeHue:{value:new m},crestHue:{value:new m},rangeKind:{value:0}};function ke({kind:e,shape:t}){let n=e===`shield`||e===`bulwark`,r=e===`repair`,i=n||r?``:t.type;return{shield:n,field:r||i===`field`,roam:r||i===`roam`,spot:i===`spot`,ring:i===`ring`,close:i===`close`,round:i===`round`||i===`cone`}}var Ae=({shape:e})=>e.type===`cone`&&!e.locked?(e.turn??0)*we:0;function je(e,t,n){let{shape:r}=t,i=t.reach/2,a=r.blind/2,o=(r.width??0)*we*.5,s=Ae(t),{shield:c,field:l,roam:u,spot:d,ring:f,close:p,round:ee}=ke(t),m=e===`view`,h=e===`hover`,g=e===`invalid`,te=n>=0,_=te?1-(1-Math.min(1,n/.33))**3:1,v=Oe,ne=m?`mint`:g?`coral`:c?`primrose`:l?`sky`:`mint`;if(v.rangeHue.value.fromArray(O[ne]),v.rangeRim.value.set(m||h||d||c?.036:.058,m||h?1:1.38,m?.61:.72,m?.87:.96),v.rangeShade.value.set(m||h?0:.24,+!m),v.rangeFill.value.set(m?.071:g?.05:h?0:d?.022:u||c?.047:.105,g?.12:0,m||h||g||d?0:.22,Math.min(1.32,.22+i*.09)),v.rangeGlint.value.set(0,0,0,g?Math.max(8,Math.floor(i*5)):0),v.rangeSweep.value.set(0,1,0),v.crestAt.value.setScalar(0),v.crestLight.value.setScalar(0),v.crestHue.value.fromArray(c?O.primrose:[1.13,1.32,1.27]),te&&!g&&!m){let e=Math.min(5,2.6+t.reach/30),r=Math.max(0,n-.24)/e;if(!h||r<1){let t=r%1;[0,.13,.26].forEach((n,r)=>{let o=t/.885-n/e;o<0||o>1||(v.crestAt.value.setComponent(r,a+(i-a)*o),v.crestLight.value.setComponent(r,(1-o*.87)*[1,.4,p?.25:0][r]))}),v.rangeGlint.value.x=.32*(1-De(Math.abs(t-.885),0,.095))}h||(v.rangeGlint.value.y=.24,v.rangeGlint.value.z=.8975979*n%(2*Math.PI),s>0&&v.rangeSweep.value.set(Math.abs(n*s%(4*o)-2*o)-o,.38*o,.155/i))}let re=o>0?s>0?`curl`:`clasps`:c?`film`:f?`drops`:p?`crests`:ee?`crescents`:`none`;v.rangeKind.value=k[re],v.rangeGrow.value.set(h?0:(1-_)*(i-a),h&&_<1?_:2,m||h||g||re===`none`||_<=.65?0:De(_,.65,1),{none:0,crescents:2.5,crests:2.3,drops:1e3,film:1e3,curl:3.6,clasps:3.6}[re])}var Me=128,A=64,Ne=-999,j=new Uint8Array(w*4),M=new Uint8Array(w*4),N=new c(j,x,T),Pe=0,P={value:0},Fe=new Float32Array(Math.ceil(w/A)*A*8),Ie=new c(Fe,128,Fe.length/A/8,e,i);for(let e of[N,Ie])e.minFilter=e.magFilter=o,e.generateMipmaps=!1,e.needsUpdate=!0;var Le={idle:0,pylon:1,place:2,selected:3,hover:4,view:5,invalid:6},Re={value:0},ze={value:0},Be={value:0},Ve={value:0},He={value:new u(0,0,0,0)},Ue={value:new m},We={value:new m},Ge={value:new p(12,0)},Ke={value:new m},qe={value:new u(0,0,0,0)};function Je(e){e?qe.value.set(e.x/2,e.z/2,e.radius,e.opacity):qe.value.set(0,0,0,0)}var Ye={deploymentRing:qe,planVisible:Re,planField:{value:N},rangeAtlas:{value:Ie},rangeMode:ze,rangeCount:Be,rangeClock:Ve,rangeTarget:He,targetStatus:Ue,targetHue:We,targetDots:Ge,gateLink:Ke,sightOn:P,...Oe};function Xe(e){e?Ke.value.set(e.x/2,e.z/2,6):Ke.value.set(0,0,0)}var Ze=32,Qe=.045;function $e(e,t=0,n=0,r=-1,i=!0,a=!1){He.value.set((e?.x??0)/2,(e?.z??0)/2,t/2,n/2),Ue.value.set(r,+i,+a),We.value.fromArray(O[i?`mint`:`coral`]),Ge.value.set(Math.max(12,Math.floor(n/2*11)),+(n>0))}var F=`idle`,et=``,I=!1,L=0,R=[],tt,nt=()=>!I&&(F===`place`||F===`selected`||F===`hover`);function rt(e,t){I=t,L=nt()?L+e:0,Ve.value=nt()?L:-1,R[0]&&je(F,R[0],Ve.value)}function it(e){let t=!1;for(let n=0;n<w;n++){let r=4*n+3,i=j[r]&Me|e[n];j[r]!==i&&(j[r]=i,t=!0)}t&&(N.needsUpdate=!0)}var at;function ot(e,t=``){if(P.value=e&&(F===`place`||F===`selected`||F===`hover`)?1:0,e&&P.value&&t!==at){at=t,Pe=0;for(let t=0;t<w;t++){let n=4*t+3;j[n]=j[n]&-129|(e[t]?Me:0),e[t]&&Pe++}N.needsUpdate=!0}}function st(e,t,n){z(e,[],n),ot(t,n)}function ct(){return{on:P.value,tiles:P.value?Pe:0}}function z(e,t,n){P.value=0,(F!==e||et!==n)&&(L=0),et=n,F=e,R=t,Re.value=Number(e!==`idle`),ze.value=Le[e],Be.value=t.length,rt(0,I)}function lt(){z(`idle`,[],``)}function ut(e){tt=void 0;let t=!1;for(let n=0;n<e.length;n+=4)(j[n]!==e[n]||j[n+1]!==e[n+1]||j[n+2]!==e[n+2])&&(j[n]=e[n],j[n+1]=e[n+1],j[n+2]=e[n+2],t=!0);t&&(N.needsUpdate=!0)}function dt(e){z(`pylon`,[],``),ut(e)}function ft(e,t,n=``,r){if(!t.length){lt();return}z(e,t,n);let i=t[0].hidden;if(e===`place`&&r){ze.value=Le.pylon;for(let e=0;e<r.length;e+=4)M[e]=r[e],M[e+1]=r[e+1],M[e+2]=0;for(let e of i)M[e*4+2]=255;ut(M)}else if(e!==`view`&&tt!==i){tt=i;for(let e=0;e<j.length;e+=4)j[e]=j[e+1]=j[e+2]=0;for(let e of i)j[e*4+2]=255;N.needsUpdate=!0}let a=0,o=!1,s=e=>{let t=Math.fround(e);Fe[a]!==t&&(Fe[a]=t,o=!0),a++};for(let n of t){let{x:t,z:r,reach:i,facing:a,shape:o}=n,{field:c,shield:l}=ke(n);s(t/2),s(r/2),s(i/2),s(o.blind>0?o.blind/2:Ne),s(a),s((o.width??0)*we*.5),s(+(e===`view`&&c)),s(+(e===`view`&&l))}o&&(Ie.needsUpdate=!0)}function pt(){let e=Be.value,{x:t,y:n,z:r,w:i}=He.value;return{planVisible:Re.value,mode:F,count:e,reduced:I,animated:nt(),elapsed:L,target:F===`selected`&&r>0?{x:t*2,z:n*2,radius:r*2,hunt:i*2,reload:Ue.value.x}:null,ring:0,wash:F===`view`?e:0,focus:F===`selected`||F===`place`?e:0,blind:R.filter(e=>e.shape.blind>0).length,strong:0,hidden:R[0]?.hidden.length??0,outline:F===`hover`?e:0,field:R.filter(e=>e.shape.type===`field`).length,sight:ct(),ranges:R.map(({kind:e,x:t,z:n,reach:r,facing:i,shape:a})=>({kind:e,x:t,z:n,reach:r,facing:i,blind:a.blind,width:a.width??0,turn:a.type===`cone`&&!a.locked?a.turn??0:0}))}}var mt=Le.pylon,ht=`
// The Pylons' forecast. claimed: what the ground is worth already. mark, on: the corner brackets, and whether it is ground.
void paintPlan(inout vec3 turf, vec2 p, vec2 cell, vec2 f, vec2 seam, float claimed, float mark, float on){
  const vec2 size=vec2(${x}.,${T}.);
  vec2 at=(cell+.5)/size, next=(step(.5,f)*2.-1.)/size;
  vec2 ink=textureLod(planField,at,0.).rg;
  // The nearer tile of either side, and both hatches.
  vec4 thin=1.-smoothstep(vec4(.055,.055,.035,.035),vec4(.105,.105,.115,.115),vec4(seam,abs(fract(vec2(p.x+p.y,p.x-p.y))-.5)));
  vec2 lip=max(step(.2,ink-textureLod(planField,at+vec2(next.x,0.),0.).rg)*thin.x,
               step(.2,ink-textureLod(planField,at+vec2(0.,next.y),0.).rg)*thin.y);
  // Ground it would claim, by itself or as one of several; new ground, and where it overlaps.
  vec4 is=step(vec4(.22,.8,.29,.60),ink.rrgg);
  float stitch=lip.r*step(.24,fract((p.x+p.y)*2.8)), cross=.31*(1.-is.w)*thin.w, alone=.22*is.y*thin.w;
  vec3 gold=vec3(.99,.74,.28);
  turf=mix(turf,gold,claimed);
  turf=mix(turf,mix(gold,vec3(.99,.60,.34),is.y),is.x*min(1.,.16+.40*thin.z+alone+.67*stitch));
  turf=mix(turf,mix(vec3(.64,.82,1.),vec3(.44,1.,.88),is.w),is.z*min(1.,.19+.66*lip.g+.41*mark+cross));
  GUIDE_STROKE(on*max(is.x*max(stitch,max(.4*thin.z,alone)),is.z*max(max(lip.g,mark),cross)));
}
`,gt=e=>`vec3(${O[e].map(e=>e.toFixed(3)).join()})`,_t=`
// Keep the lines sharp while the world behind a translucent wash
// still receives depth haze and lens effects.
#ifdef DISPLAY_GUIDES
  float guideCoverage=0.;
  #define GUIDE_STROKE(x) guideCoverage=max(guideCoverage,(x))
#else
  #define GUIDE_STROKE(x)
#endif
uniform float planVisible, sightOn, rangeClock;
uniform int rangeCount, rangeMode, rangeKind;
uniform sampler2D planField, rangeAtlas;
uniform vec4 rangeTarget, deploymentRing;
uniform vec3 targetStatus, targetHue, gateLink;
uniform vec2 targetDots;
// How a range by itself is lit in this frame: range-look.ts says what is what.
uniform vec4 rangeRim, rangeFill, rangeGrow, rangeGlint;
uniform vec3 rangeSweep, rangeHue, crestHue, crestAt, crestLight;
uniform vec2 rangeShade;
${Ee}

const vec3 navy=vec3(.009,.029,.078);

// Two circles of light that belong to no range: the HQ's deployment edge, one narrow mint line with no wash over the
// playable terrain, and a Gate's reach to its artifacts, a dashed one.
void paintLinks(inout vec3 lit, vec2 p, float on){
  vec2 v=p-gateLink.xy;
  vec2 rim=vec2(length(p-deploymentRing.xy)-deploymentRing.z,abs(length(v)-gateLink.z));
  vec2 aa=clamp(fwidth(rim)*.55,vec2(.012,.009),vec2(.14,.12));
  float width=max(${Qe},aa.y);
  float phase=abs(fract(atan(v.x,v.y)*${Ze}./6.28318531)-.5);
  float dash=(1.-smoothstep(.29-aa.y,.29+aa.y,phase))*step(.0001,gateLink.z);
  // The edge's light and its shadow, the dashes' shadow and their light.
  vec4 line=1.-smoothstep(vec4(.034,.04,width,width-aa.y),vec4(.034+aa.x,.13+aa.x,width+aa.y*2.+.045,width+aa.y),abs(rim).xxyy);
  line*=on*vec4(vec2(deploymentRing.w),vec2(dash));
  GUIDE_STROKE(max(.52*line.x,line.z));
  lit=mix(lit,vec3(.025,.14,.16),.26*line.y);
  lit=mix(lit,vec3(.42,1.,.83),.67*line.x);
  lit=mix(lit,vec3(.035,.025,.12),.78*line.z);
  lit=mix(lit,vec3(1.18,.85,1.63),line.w);
}
// D448 sight: a dotted pale line round the blocks it sees, with no fill:
// the fog itself already shows what is seen. du and dv: a pixel's step across and up, wide: the longer one, squared.
void paintSight(inout vec3 lit, vec2 p, float aa, vec2 du, vec2 dv, float wide){
  // Only on the ground: on a cliff face the map position barely moves up the
  // screen, so a face standing on a block edge would light up in stripes.
  float flatness=smoothstep(.18,.4,abs(du.x*dv.y-du.y*dv.x)/(wide+1e-8));
  ivec2 last=ivec2(${x-1},${T-1}), tile=ivec2(floor(p));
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
  float shade=textureLod(planField,p/vec2(${x}.,${T}.),0.).b;
  float stroke=max(rangeRim.x,aa*rangeRim.y);
  vec4 site, shape;
  vec2 v;
  float d, dist;
  // How far a point is inside, on the rim's shadow and on the rim; the rims that are the sky's and the Shield's.
  vec3 cover=vec3(0.);
  vec2 kin=vec2(0.);
  for(int i=0;i<rangeCount;i++){
    ivec2 cell=ivec2((i&63)*2,i>>${Math.log2(A)});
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
    float side=dot(v,vec2(s.x,c.x))*s.y-abs(dot(v,vec2(c.x,-s.x)))*c.y+999.*step(shape.y,0.);
    vec4 t=smoothstep(vec4(-aa,-aa,stroke,stroke-aa),vec4(aa,aa,stroke+aa*2.+.046,stroke+aa),vec4(side,dist,vec2(abs(dist))));
    vec3 one=vec3(t.y,1.-t.zw)*t.x*step(-.35,dist);
    cover=max(cover,one);
    kin=max(kin,one.z*shape.zw);
  }
  if(cover.x+cover.y>0.){
    float angle=atan(v.x,v.y+1e-9), cycle=fract(.5+angle/rangeTau);
    float bearing=mod(angle-shape.x+3.14159265,rangeTau)-3.14159265;
    // How far round the rim is drawn, the glow in from it, a turning cone's sweep, the hatch of a wrong place.
    vec4 soft=1.-smoothstep(vec4(rangeGrow.y-.02,0.,0.,.055),vec4(rangeGrow.y,rangeFill.w,rangeSweep.y,.13),
      vec4(cycle,max(0.,dist),abs(bearing-rangeSweep.x),abs(fract((p.x+p.y)*1.45)-.5)));
    // The shine that goes round, and the gaps between the dashes.
    vec2 turn=smoothstep(vec2(.76,.56),vec2(1.,.69),vec2(cos(angle-rangeGlint.z),fract(cycle*rangeGlint.w)));
    vec3 crest=abs(d-crestAt);
    float ripple=dot(crestLight,.41*(1.-smoothstep(.023,.06+aa,crest))+.17*(1.-smoothstep(.04,.38+aa,crest)));
    float glint=rangeGlint.x+rangeGlint.y*turn.x;
    float area=cover.x*(1.-shade*rangeShade.y);
    float fill=rangeFill.x+rangeFill.y*soft.w+rangeFill.z*soft.y*soft.y+rangeSweep.z*soft.z*d;
    lit=mix(lit,navy,cover.x*shade*rangeShade.x);
    lit=mix(lit,rangeHue,fill*area);
    lit=mix(lit,crestHue,ripple*area);
    // Apply the approved accents before the crisp threshold. Clip every
    // shape to the true footprint, including both sides of the blind edge.
    float reach=site.z-rangeGrow.x, gap=reach-d;
    if(rangeGrow.z>0. && cover.x>0. && gap<rangeGrow.w){
      RangeFlair f=noFlair(aa);
      bool curl=rangeKind==${k.curl};
      if(rangeKind==${k.crescents})pulseCrescents(f,angle,gap,reach);
      else if(rangeKind==${k.crests})waterCrests(f,angle,gap,reach);
      else if(rangeKind==${k.drops})mortarDrops(f,angle,vec2(gap,d-site.w),vec2(reach,site.w));
      else if(rangeKind==${k.film})fieldFilm(f,angle,gap,reach);
      else coneFlair(f,bearing/shape.y,gap,reach*shape.y,curl);
      vec4 silk, pearl;
      rangeShine(f,silk,pearl);
      // Where the lip of water meets its tail, the brighter of the two.
      float light=dot(silk+pearl,vec4(1.))+f.film-float(curl)*min(silk.x,silk.y);
      // Like the threshold, the ornament survives a terrain shadow. The
      // fill and ripples stay absent there so the shadow is still readable.
      light*=cover.x*(1.-.25*shade)*smoothstep(.03,.13,dist)*rangeGrow.z;
      GUIDE_STROKE(light);
      lit=rangeLight(lit,rangeHue,light);
    }
    vec2 rim=cover.yz*soft.x;
    GUIDE_STROKE(rim.x);
    lit=mix(lit,navy,rangeRim.z*rim.x);
    vec3 hue=mix(mix(rangeHue,${gt(`sky`)},kin.x),${gt(`primrose`)},kin.y);
    lit=mix(lit,mix(hue,vec3(1.65),glint),rangeRim.w*rim.y*(1.-turn.y));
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
      if(rangeMode==${Le.selected} && rangeTarget.z>0.)paintTarget(lit,p,aa);
    }
  }
}
`;function vt(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`|quarry-range-v7`,e.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,Ye),e.fragmentShader=_t+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec2 rangeAt=vBoxPos.xz/2.;
      paintRange(outgoingLight,rangeAt,dFdx(rangeAt),dFdy(rangeAt),1.);
      #include <opaque_fragment>
    `),D.project?.(e)}}var yt=!!be.sculpt?.voxels,B=new Float64Array(w).fill(1/0),bt=new Uint8Array(w);function xt(e){if(B[e]===1/0){let t=S(e),n=b(e);B[e]=se(`turret`,t,n)?.base??NaN,bt[e]=_e(t,n)===void 0?0:1}return B[e]}var St=1,Ct=2,V=3,wt=class{tiles;known=new Uint8Array(w);all;kind;rotation;offX;offZ;cols;rows;constructor(e,t){this.kind=e,this.rotation=t;let n=C(e),r=ue(e,t),i=_(e);this.offX=i||n&&t%2==1||r&&r.w%2==0?1:0,this.offZ=i||n&&t%2==0||r&&r.d%2==0?1:0;let a=Math.floor(T/2)*x+Math.floor(x/2),o=S(a),s=b(a),c=ae(e,o-this.offX,s-this.offZ,t),l=c.map(e=>Math.round((e.x-o)/2)),u=c.map(e=>Math.round((e.z-s)/2));this.tiles=c.map((e,t)=>u[t]*x+l[t]),this.cols=[Math.min(...l),Math.max(...l)],this.rows=[Math.min(...u),Math.max(...u)],this.raised()}at(e){return this.known[e]||(this.known[e]=this.look(e))}everywhere(){if(!this.all){let e=[];for(let t=0;t<w;t++)this.at(t)!==V&&e.push(t);this.all=Int32Array.from(e)}return this.all}inside(e){let{x:t,z:n}=e,r=e.radius*2,i=[],a=Math.max(0,Math.floor((t-r)/2)),o=Math.min(x-1,Math.floor((t+r)/2)),s=Math.max(0,Math.floor((n-r)/2)),c=Math.min(T-1,Math.floor((n+r)/2));for(let t=s;t<=c;t++)e:for(let n=t*x+a;n<=t*x+o;n++)if(this.known[n]!==V){for(let t of this.tiles)if(!ne(e,S(n+t),b(n+t)))continue e;this.at(n)!==V&&i.push(n)}return i}forget(e){this.all=void 0;for(let{col:t,row:n}of e)for(let e of this.tiles)for(let r=n-1;r<=n+1;r++)for(let n=t-1;n<=t+1;n++)this.known[r*x+n-e]=0;this.raised()}raised(){for(let{col:e,row:t}of ve())for(let n of this.tiles){let r=t*x+e-n;r>=0&&r<w&&(this.known[r]=this.ask(r))}}look(e){let t=e%x,n=Math.floor(e/x),{tiles:r,cols:i,rows:a,kind:o,rotation:s}=this;if(t+i[0]<0||t+i[1]>=x||n+a[0]<0||n+a[1]>=T)return V;if(!yt)return this.ask(e);let c=S(e)-this.offX,l=b(e)-this.offZ,u=r.length===1,d=NaN,f=!1;for(let t of r){let n=xt(e+t);if(bt[e+t]&&!u)f=!0;else if(n!==n||d===d&&n!==d)return V;else d=n}return f||!u&&_e(c,l)!==void 0?this.ask(e):v(o,c,l,s)?St:V}ask(e){let t=se(this.kind,S(e)-this.offX,b(e)-this.offZ,this.rotation);return t?t.high-t.low>.045?Ct:St:V}},Tt=new Map,Et=ye,Dt=ve();function Ot(e,t){if(Et!==ye){Et=ye;let e=[...Dt,...Dt=ve()];for(let{col:t,row:n}of e)B[n*x+t]=1/0;for(let t of Tt.values())t.forget(e)}let n=e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||C(e)||de(e)?t%2:0,r=e+`:`+n,i=Tt.get(r);return i||Tt.set(r,i=new wt(e,n)),i}function kt({depth:e,w:t,spacing:n}){let r=new Int8Array(w).fill(-1),i=Int32Array.from({length:t},(e,t)=>Math.floor((t+.5)*n/2));for(let a=0,o=0;o<e.length;a++){let s=Math.floor((a+.5)*n/2)*x;for(let n=0;n<t;n++,o++)e[o]>0&&(r[s+i[n]]=0)}return r}function At(e,t,n,r,i,a=new Int8Array(w)){let o=Ot(e,t),{tiles:s}=o,c=new Uint8Array(w);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<x*2&&t.z<T*2&&(c[y(t.x,t.z)]=1);for(let{x:e,z:t}of Se())for(let n=-2;n<=2;n+=2)for(let r=-2;r<=2;r+=2){let i=y(e+r,t+n);xe(S(i),b(i),.94)&&(c[i]=1)}let l=ie();e===`uplink`&&c.fill(1);for(let t of l){let n=(e,t,n)=>{for(let r=-t;r<=t;r+=2)for(let i=-t;i<=t;i+=2)c[y(e.x+i,e.z+r)]=n};for(let e of t.homes)n(e,0,1);for(let r of t.pads)e===`uplink`?!t.lost&&r.uplink===null&&n(r,1,0):n(r,1,1)}for(let{x:e,z:t}of Ce())c[y(e,t)]=1;if(e===`alternator`){let e=le().filter(e=>!c[y(e.x+1,e.z+1)]);c.fill(1);for(let t of e)for(let e of[-1,1])for(let n of[-1,1])c[y(t.x+e,t.z+n)]=0}else for(let e of re())c[y(e.x,e.z)]=1;let u=new Uint8Array(w),d=0,f=0;e:for(let e of i&&i.progress<1?o.inside(i):o.everywhere()){for(let t of s){let n=e+t;if(c[n]||(a[n]||=r(S(n),b(n))?1:-1)===1)continue e}let t=o.at(e);u[e]=t,d++,t===Ct&&f++}return{field:u,available:d,leveling:f,dots:_(e)||e===`heliport`||C(e)||de(e)}}var H=0,jt={step(){if(!yt)return!1;let e=performance.now()+1.5,t=Ot(`turret`,0);do for(let e=Math.min(w,H+32);H<e;)t.at(H++);while(H<w&&performance.now()<e);return H<w}},Mt={value:0},Nt={value:new p};function Pt(e,t,n=0){let r=t?ue(t,n):null;Mt.value=e?r?r.w%2?r.d%2?2:4:r.d%2?5:3:e.dots?t===`heliport`?2:C(t??``)?4+n%2:3:1:0;let i=Mt.value;Nt.value.set(i===3||i===5?.5:0,i===3||i===4?.5:0),e&&it(e.field)}var Ft=`
uniform float surveyShape;
uniform vec2 surveySeam;
void paintBuildSurvey(inout vec3 lit, vec3 world, vec2 wide){
  vec2 p=world.xz, at=p+surveySeam, tile=floor(at);
  const vec2 last=vec2(${x-1}.,${T-1}.);
  vec2 inside=step(vec2(0.),tile)*step(tile,last);
  // Low two bits of plan alpha: level ground or a plinth. Ignore the independent sight flag.
  int info=int(texelFetch(planField,ivec2(clamp(tile,vec2(0.),last)),0).a*255.+.5)&3;
  float on=float(min(info,1))*inside.x*inside.y*step(.04,world.y), support=float(info>>1);
  vec2 local=abs(at-tile-.5);
  float aa=clamp(max(wide.x,wide.y),.015,.13), edge=max(local.x,local.y);
  // The tile's border, a pin in its middle, a diamond.
  vec3 soft=1.-smoothstep(vec3(.032,.085,.18),vec3(.038,.105,.19)+aa,vec3(.5-edge,edge,local.x+local.y));
  float tiles=1.-step(1.5,surveyShape), band=step(.65,fract((p.x+p.y)*2.6))*support;
  GUIDE_STROKE(on*mix(soft.z,max(soft.x,soft.y),tiles));
  lit=mix(lit,mix(vec3(.085,.55,.44),vec3(.85,.47,.105),support),on*tiles*(.23+.06*band));
  lit=mix(lit,mix(vec3(.51,1.0,.87),vec3(1.,.82,.48),support),on*mix(.82*soft.z,.44*soft.x+.22*soft.y,tiles));
}
`,U={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},It=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:Te(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=U.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=U.starved),this.offline||this.dry){let n=this.offline?U.offline:U.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=U.paused:t&&(e.z=U.paused):e.x=U.paused),!e.x&&this.waiting&&(e.x=U.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},W={queued:new a(`#ffc367`),building:new a(`#71f6e1`),powered:new a(`#5ed3b3`),offline:new a(`#abc5e2`),damage:new a(`#ff866a`),starved:new a(`#e3e9f1`)},Lt=new a(`#fff4bf`);function Rt(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var zt=new f(1,1),Bt=`
  uniform float lift, raised;
  uniform vec3 signs;
  varying vec2 mark;
  void main(){
    vec4 origin=modelViewMatrix[3];
    vec4 top=origin+modelViewMatrix[1]*(lift/length(modelViewMatrix[1].xyz));
    float viewHeight=2.*max(.01,-top.z)/projectionMatrix[1][1];
    float scale=clamp(1.23,.028*viewHeight,.065*viewHeight);
    float count=1.+step(.5,signs.y)+step(.5,signs.z);
    mark=vec2(uv.x*count,uv.y*1.37-.87);
    top.x=origin.x*top.z/min(origin.z,-.01);
    top.xy+=scale*vec2(mark.x-.5*count,mark.y+.71+.5*raised);
    gl_Position=projectionMatrix*top;
  }
`,Vt=`
  uniform vec3 signs;
  uniform float delivered;
  varying vec2 mark;
  float soft(float d,float w){return 1.-smoothstep(-w,w,d);}
  float stroke(vec2 p,vec2 a,vec2 b,float radius,float w){
    vec2 v=b-a;
    vec2 near=a+v*clamp(dot(p-a,v)/dot(v,v),0.,1.);
    return soft(length(p-near)-radius,w);
  }
  void main(){
    float glyph=mark.x<1.?signs.x:mark.x<2.?signs.y:signs.z;
    vec2 p=vec2(fract(mark.x)-.5, mark.y);
    float r=length(p);
    float px=clamp(fwidth(mark.x),.004,.105);
    float aa=.63*px;
    vec3 hue=glyph==${U.starved}.?vec3(.78,.84,.94):
             glyph==${U.offline}.?vec3(.38,.65,1.):
             glyph==${U.dry}.?vec3(.08,.74,.85):vec3(1.,.60,.13);
    float wide=smoothstep(.03,.085,px);
    float arc=fract(atan(p.x,p.y+.00001)/6.2831853+1.);
    float line=.031+.022*wide;
    float core=soft(abs(r-.345)-line,aa);
    float glass=soft(r-.39,aa);
    float halo=soft(abs(r-.345)-.044,.105);
    vec3 pearl=mix(hue,vec3(1.),.66);
    // Faint tapered column, brightest where it meets the projector.
    float fall=clamp((p.y+.71)/.37,0.,1.);
    float stem=soft(abs(p.x)-mix(.027,.22,fall),aa+.028)*step(p.y,-.34)*step(-.71,p.y);
    float ray=soft(abs(p.x)-.011,aa+.012)*stem;
    float seat=length((p+vec2(0.,.684))*vec2(1.,2.));
    float well=soft(seat-.054,aa+.024);
    float disk=soft(abs(seat-.155)-.019,aa+.007);
    float accent=1., icon=0.;
    if(glyph==${U.waiting}.) {
      // The unfilled arcs and three dots are still legible with motion off.
      accent=.11+.89*soft(.134-abs(fract(arc*4.+.5)-.5),aa);
      vec2 dotAt=vec2(abs(p.x)-.132,p.y);
      icon=soft(min(r,length(dotAt))-.044-.008*wide,aa);
    }else if(glyph==${U.paused}.){
      icon=stroke(vec2(abs(p.x),p.y),vec2(.079,-.102),vec2(.079,.102),.046,aa);
    }else if(glyph==${U.dry}.){
      // An empty water feed can still have power. Draw a hollow drop.
      vec2 q=p+vec2(0.,.062);
      float drop=q.y<.065?length(q)-.136:.88*abs(q.x)+.48*q.y-.137;
      icon=soft(abs(drop)-.035,aa);
    }else if(glyph==${U.offline}.){
      // Match the broken link on an isolated foundation.
      icon=max(stroke(p,vec2(-.197,-.113),vec2(-.062,.026),.043,aa),
               stroke(p,vec2(.062,-.026),vec2(.197,.113),.043,aa));
      icon=max(icon,stroke(vec2(p.x*sign(p.y),abs(p.y)),vec2(.019,.10),vec2(-.024,.197),.032,aa));
      accent=.26+.67*soft(abs(p.y)-.19,aa);
    } else {
      // D282: the bolt stays white as the debuff drains its ring.
      accent=mix(.23,1.,soft(arc-clamp(delivered,0.,1.),aa*.47));
      icon=max(stroke(p,vec2(.075,.19),vec2(-.07,.0),.043,aa),stroke(p,vec2(-.07,.0),vec2(.07,.0),.043,aa));
      icon=max(icon,stroke(p,vec2(.07,.0),vec2(-.075,-.19),.043,aa));
    }
    vec3 ink=vec3(.009,.027,.049)+hue*(.012+.048*smoothstep(-.19,.34,p.y));
    vec3 color=mix(hue,ink,glass);
    color=mix(color,hue*1.24,core*accent);
    color=mix(color,pearl*1.08,icon);
    color+=hue*(.72*disk+.68*ray)+pearl*.72*well;
    float alpha=max(glass*.97,max(halo*.26,.18*stem+.16*ray+.71*well+.69*disk));
    gl_FragColor=vec4(color,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Ht(e){let t={signs:{value:new m},lift:{value:0},raised:{value:0},delivered:{value:0}},n=new s(zt,new g({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:Bt,fragmentShader:Vt}));return D.reserve?.(n.material),n.visible=!1,n.frustumCulled=!1,n.renderOrder=3,{badge:n,meter:t,height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new It}}var Ut={place:W.queued,ready:W.building,damage:W.damage,offline:W.offline,loss:W.damage},Wt=new ee(.68,1.14,40);function Gt(e){let t=new g({uniforms:{tint:{value:Ut[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 pos;
      void main(){pos=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      uniform vec3 tint; uniform float fade;
      varying vec2 pos;
      void main(){
        float d=abs(length(pos)-.93);
        float px=clamp(fwidth(d),.012,.11);
        float edge=1.-smoothstep(.032-px,.058+px,d);
        float glow=1.-smoothstep(.016,.195,d);
        gl_FragColor=vec4(tint*(1.+.22*edge),fade*(.74*edge+.24*glow));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),n=new s(Wt,t);return n.rotation.x=-Math.PI*.5,n}var G=new Uint8Array(w*4),K=new c(G,x,T,e,n);K.minFilter=K.magFilter=r,K.generateMipmaps=!1,K.needsUpdate=!0;var Kt={value:K},qt={value:0},Jt=[`Claimed Turf`,`Survey Mesh`,`Signal Seeds`,`Stitched Border`],Yt={value:0},Xt={value:0};function Zt(e){let t=Jt.indexOf(e);t>=0&&(Yt.value=t)}var q=new Uint8Array(w),Qt,J=new Uint8Array(w),$t=new Float32Array(w).fill(-10),Y=new Float32Array(w).fill(-10),en=1.8,tn=.83,X=0,Z=0,nn=new Uint8Array(w),rn=0;function an(e){let t=X-Y[e],n=e*4;Y[e]>-9&&t>=tn&&(Y[e]=-10,Z--),G[n]=J[e]*255,G[n+1]=nn[e]*255,G[n+2]=J[e]&&t>=0&&t<tn?Math.round(255*Math.sin(t/tn*Math.PI)**1.65):0,G[n+3]=q[e]*255}function on(){qt.value=Number(rn>0),K.needsUpdate=!0}function sn(e){let t=new Float32Array(w).fill(1/0);for(let n of e.nodes)if(ce(n.kind)&&n.online&&n.progress===1)for(let e of fe(n.x,n.z,n.kind))t[e]=Math.min(t[e],Math.hypot(S(e)-n.x,b(e)-n.z));return t}function cn(e,t){Y[e]<-9&&Z++,Y[e]=X+(Number.isFinite(t)?t:0)*.09,$t[e]=X}function ln(){if(!Qt)return;let e=sn(Qt);for(let t=0;t<w;t++)J[t]&&(cn(t,e[t]),an(t));on()}var un=w>>2,Q=e=>e.byteOffset&3?void 0:new Uint32Array(e.buffer,e.byteOffset,un),dn=Q(q),fn=Q(J);function pn(e){Qt=e;let t=!1,n,r=r=>{let i=e.wetTiles[r],a=e.claimedTiles[r];(q[r]!==i||J[r]!==a)&&(q[r]=i,t=!0,J[r]!==a&&(a&&X-$t[r]>en&&cn(r,(n??=sn(e))[r]),!a&&Y[r]>-9&&(Y[r]=-10,Z--),rn+=Number(a===1)-Number(J[r]===1),J[r]=a),an(r))},i=Q(e.wetTiles),a=Q(e.claimedTiles);if(i&&a){for(let e=0;e<un;e++)if(dn[e]!==i[e]||fn[e]!==a[e])for(let t=4*e;t<4*e+4;t++)r(t);for(let e=4*un;e<w;e++)r(e)}else for(let e=0;e<w;e++)r(e);t&&on()}function mn(e){if(X+=e,Xt.value=X,Z){for(let e=0;e<w;e++)Y[e]>-9&&an(e);on()}}var hn=`
uniform float harvestStyle, harvestClock, harvestVisible;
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
    const vec2 size=vec2(${x}.,${T}.);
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
    vec2 soft=fwidth(vec2(bled,edge));
    float footprint=max(length(dx),length(dy)), pixel=clamp(footprint,.012,.15);
    // Inside the claim, goo near by, off the grid's lines, off the claim's edge.
    vec4 a=smoothstep(vec4(.43,.08,.023,.032),vec4(.64,.47,.055+min(.045,max(wide.x,wide.y)),.096+max(soft.x,.017)),
      vec4(bled,field.a,edge,abs(bled-.51)));
    // Out of a tile's corner for the pins and for the brackets, off the brackets' line, too far away for dew.
    vec4 b=1.-smoothstep(vec4(.105,.17,.07,.128),vec4(.207,.30,.12+min(.035,soft.y),.25),vec4(corner,corner,edge,footprint));
    float area=a.x*dry, outline=(1.-a.w)*dry, gridInk=1.-a.z;
    vec3 amber=mix(vec3(1.,.84,.32),vec3(1.,.36,.1),a.y);
    if(harvestStyle<.5){
      // Sunlit grass rather than an additive overlay. A very fine straw lip defines the union.
      turf=mix(turf,turf*vec3(1.34,1.10,.64)+vec3(.118,.045,.009),area*.72);
      turf=mix(turf,amber,outline*.23);
      turf+=vec3(.119,.083,.012)*glint*area;
    }else paintTestStyle(turf,p,cell,f,area,outline,gridInk,b.x,glint,a.y,amber,lean);
    // Keep placement forecasting distinct from existing income, in any style: it
    // uses cool corner brackets while established territory stays warm.
    float future=tile.g*dry*(1.-tile.r), bracket=b.z*b.y;
    GUIDE_STROKE(ground*future*bracket);
    turf=mix(turf,vec3(.51,.96,.89),future*(.09+.13*gridInk+.61*bracket));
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
    float dewOn=step(.5,tile.r)*dry*(1.-min(1.,dot(miss,miss)))*b.w*breathe;
    turf=mix(turf,mix(vec3(.94,1.,.72),vec3(1.,.90,.57),rand.z),dewOn*(max(dew.z*.79,dew.x*dew.y*.61)+dew.w*.20));
    if(rangeMode==${mt})paintPlan(turf,p,cell,f,seam,area*.08+outline*.34,bracket,ground);
    turf=mix(bare,turf,ground);
  }
}
`,gn={value:1},_n={value:0},vn=e=>{gn.value=+e},$=E.cols+1,yn=E.rows+1;function bn(){let e=new Uint8Array($*yn*4),t=new Uint8Array(e.length),n=new c(e,$,yn);n.generateMipmaps=!1,n.needsUpdate=!0;let r={value:0},i=!1;function a({x:e,y:n,z:r},a){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=E.cols||s<0||s>=E.rows||n<0)return;let c=4*(s*$+o),l=a===`damage`?64:a===`offline`?32:a===`building`?128:0,u=1+Math.round(n/(2*he))+l;t[c]=t[c+4+1]=t[c+$*4+2]=t[c+($+1)*4+3]=u,i=!0}function o(){if(i||r.value){r.value=Number(i);for(let r=0;r<e.length;r++)if(e[r]!==t[r]){e.set(t),n.needsUpdate=!0;break}t.fill(0),i=!1}}return{texture:n,visible:r,stamp:a,finish:o}}var xn=bn(),Sn={value:0},Cn={value:1},wn={value:new u(0,0,0,0)};function Tn(e,t=[]){let n=0,r=Cn.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3){let t=Math.floor((i.x-e.x)/2)+r,a=Math.floor((i.z-e.z)/2)+r,o=a===-1?t:a===6?6+t:t===-1?12+a:18+a;n|=1<<o;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?wn.value.set(e.x/2,e.y/2,e.z/2,n):wn.value.w=0,n}var En={value:new u},Dn={value:new a};function On(e,t){!e||!t?En.value.w=0:(En.value.set(e.x/2,e.y/2,e.z/2,1),Dn.value.set(t))}var kn=e=>`
${_t}
${ht}
uniform float grid, lensFloorGrid;
${hn}
uniform sampler2D siteCorners;
uniform float siteVisible, siteClock;
uniform vec4 cursorPad, shore;
uniform float shoreSize;
uniform vec3 cursorHue, siteMint, siteAmber, siteLost, siteDamage;

// Soft brackets on the pads round a spring.
void lightPads(inout vec3 lit, vec2 p, float shelf, float aa){
  vec2 v=p-shore.xz, a=abs(v), side=step(vec2(shoreSize),a), cell=floor(v)+shoreSize;
  // The pad's place in the mask: a row of four, or six along each side.
  float along=18.+cell.y-6.*step(cell.x,-1.);
  along=mix(mix(along,6.+cell.x,step(6.,cell.y)),cell.x,step(cell.y,-1.));
  float index=mix(cell.x+1.+4.*(cell.y+1.),along,step(1.001,shoreSize));
  float on=mod(floor(shore.w/exp2(clamp(index,0.,23.))),2.)*abs(side.x-side.y)*(1.-step(.03,abs(shelf-shore.y)));
  if(on>.5 && max(a.x,a.y)<shoreSize+1.){
    // Four soft brackets, not a second selection ring. The hover
    // cursor takes over as soon as the player picks a pad.
    vec2 b=abs(fract(v)-.5);
    float edge=max(b.x,b.y);
    vec3 soft=smoothstep(vec3(.15-aa,.013-aa,.28),vec3(.24+aa,.033+aa,.44),vec3(min(b.x,b.y),abs(edge-.36),edge));
    float idle=1.-step(.5,cursorPad.w)*(1.-step(.71,length(p-cursorPad.xz))), corner=idle*soft.x*(1.-soft.y);
    GUIDE_STROKE(corner);
    lit=mix(lit,vec3(.245,1.19,1.24),.056*idle*(1.-soft.z)+.69*corner);
  }
}
// The building sites.
void lightSites(inout vec3 lit, vec2 p, float shelf, float aa){
  vec2 k=floor(p+.5), q=p-k;
  vec4 codes=floor(textureLod(siteCorners,(k+.5)/vec2(${$}.,${yn}.),0.)*255.+.5);
  ${e?``:`// Reject a different shelf, even a blade overlapping a lower ledge.
  codes*=step(abs((mod(codes,16.)-1.)*${he}-shelf),vec4(.03));`}
  if(dot(codes,vec4(1.))>0.){
    vec2 side=step(vec2(0.),q);
    codes=mix(codes.yxwz,codes,side.x);
    codes=mix(codes.zwxy,codes,side.y);
    // Our cell first, then the closer of the two edge neighbours,
    // then the diagonally opposite one.
    vec4 used=step(vec4(.5),codes);
    float beside=used.g*max(1.-used.b,1.-step(abs(q.y),abs(q.x))), behind=(1.-beside)*used.b;
    vec4 its=mix(vec4(0.,beside,behind,1.-beside-behind),vec4(1.,0.,0.,0.),used.r);
    float code=dot(codes,its);
    vec2 v=q-(side-.5)*(1.-2.*(its.gb+its.a)), a=abs(v);
    // A softly focused reticle projected through the pile, with no solid
    // backing. Broaden the strokes at strategy distance instead of letting
    // the dots beat against pixel centres when the camera moves.
    float edge=abs(length(max(a-.387,vec2(0.)))-.124), tick=abs(fract(mix(v.y,v.x,step(a.x,a.y))*5.+.5)-.5);
    // Corners, dots, line, bloom.
    vec4 soft=smoothstep(vec4(.285,.115-aa*2.,.018-aa*.5,.018),vec4(.39,.18+aa*2.,.030+aa,.119+aa),vec4(min(a.x,a.y),tick,edge,edge));
    vec2 view=smoothstep(vec2(.015,.27),vec2(.039,.65),vec2(aa,dot(lit,vec3(.33,.56,.11))));
    vec3 is=step(vec3(32.,64.,128.),vec3(code)), hue=mix(mix(mix(siteAmber,siteLost,is.x),siteDamage,is.y),siteMint,is.z);
    float corner=soft.x, line=1.-soft.z, bloom=1.-soft.w;
    float pulse=is.z*(.5+.5*cos((v.x+v.y)*7.-siteClock*3.1));
    float weight=mix(mix(.19+.76*mix(1.-soft.y,.52,view.x),.71+.20*pulse,is.z),1.,corner);
    // Retain some luminance contrast where amber lands on sunlit grass.
    float nap=.84+.24*view.y;
    GUIDE_STROKE(line);
    lit*=1.-bloom*.24;
    lit+=hue*bloom*(.08+.21*weight);
    lit=mix(lit,nap*mix(hue,vec3(1.),.14*corner+.12*pulse)*1.48,line*weight*.89);
  }
}
void lightPointer(inout vec3 lit, vec2 p, float shelf, float aa){
  float away=abs(length(p-cursorPad.xz)-.466);
  vec2 ring=(1.-smoothstep(vec2(.033-aa,.03),vec2(.049+aa,.121),vec2(away)))*(1.-step(${e?`.28`:`.04`},abs(shelf-cursorPad.y)));
  GUIDE_STROKE(ring.x);
  lit+=cursorHue*ring.y*.23;
  lit=mix(lit,cursorHue*1.14,.77*ring.x);
}
void castFloorLight(inout vec3 lit, vec2 p, float shelf, vec2 wide){
  float aa=clamp(max(wide.x,wide.y)*.58,.005,.044);
  if(shore.w>.5)lightPads(lit,p,shelf,aa);
  if(siteVisible>.5)lightSites(lit,p,shelf,aa);
  if(cursorPad.w>.5)lightPointer(lit,p,shelf,aa);
}
// The network's grid lives on receivers, not an X-ray plane. Paint after lighting,
// as range ink does, so the top of the grass reads as clearly as soil. up: how flat the ground lies.
void paintLensGrid(inout vec3 lit, vec2 p, vec2 wide, float up){
  vec2 size=max(wide,vec2(.0001)), f=fract(p), ink=min(f,1.-f)/size;
  vec3 soft=smoothstep(vec3(.20,.075,.25),vec3(1.15,.21,.68),vec3(min(ink.x,ink.y),max(size.x,size.y),up));
  lit=mix(lit,lit*.63+vec3(.11,.18,.24),(1.-soft.x)*(1.-soft.y)*soft.z*lensFloorGrid*.60);
}
`;function An(e,t=!1,n=!1){Object.assign(e.uniforms,{grid:gn,lensFloorGrid:_n,harvestField:Kt,harvestStyle:Yt,harvestClock:Xt,harvestVisible:qt,...Ye,siteCorners:{value:xn.texture},siteVisible:xn.visible,siteClock:Sn,siteMint:{value:W.building},siteAmber:{value:W.queued},cursorPad:En,cursorHue:Dn,shore:wn,shoreSize:Cn,siteLost:{value:W.offline},siteDamage:{value:W.damage}}),n&&Object.assign(e.uniforms,{surveyShape:Mt,surveySeam:Nt});let r=n&&!t?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=kn(n)+(n?Ft:``)+e.fragmentShader.replace(r,`
      ${r}
      float shelf=${t?`rootY`:`here.y`};
      vec2 receiver=here.xz;
      ${t?`
        if(lensFloorGrid>.001 || deploymentRing.w>0. || grid+harvestVisible+planVisible+siteVisible+cursorPad.w+shore.w+gateLink.z>.5) {
          vec3 ray=vViewPosition*mat3(viewMatrix);
          receiver-=ray.xz*(max(0.,here.y-shelf)/max(ray.y,.30*length(ray)));
        }
      `:``}
      // Asked for here, once for all marks: see harvestGLSL.
      vec2 receiverX=dFdx(receiver), receiverY=dFdy(receiver);
      if(grid+harvestVisible+planVisible>.5)paintTurf(diffuseColor.rgb, receiver, receiverX, receiverY, shelf);
    `).replace(`#include <opaque_fragment>`,`
      {
        vec2 wide=abs(receiverX)+abs(receiverY);
        if(lensFloorGrid>.001 && shelf>=-.01)paintLensGrid(outgoingLight, receiver, wide, ${t?`1.`:`abs(dot(normal,vec3(viewMatrix[1])))`});
        ${n?`if(surveyShape>.5)paintBuildSurvey(outgoingLight, here, fwidth(here.xz)); if(shelf>=.04)`:``}castFloorLight(outgoingLight, receiver, shelf, wide);
        paintRange(outgoingLight, receiver, receiverX, receiverY, step(-.01,shelf));
      }
      #include <opaque_fragment>
    `),D.project?.(e)}function jn(e,t){let{itemSize:n,normalized:r,usage:i}=e,a=new e.array.constructor(n*t);return a.set(e.array),new l(a,n,r).setUsage(i)}function Mn(e){let{instanceMatrix:t,instanceColor:n,count:r}=e;r<t.count||(e.dispose(),e.instanceMatrix=jn(t,2*t.count),n&&(e.instanceColor=jn(n,2*t.count)))}function Nn(e,t,n){if(!(n<e.attributes[t].count)){e.dispose();for(let[t,n]of Object.entries(e.attributes))n instanceof l&&e.setAttribute(t,jn(n,2*n.count))}}function Pn(e,t){if(e===`hq`)return{x:ge,z:ge};if(de(e))return oe(e,t);if(e===`heliport`)return me(t);if(C(e))return pe(t);let n=_(e)?2:1;return{x:n,z:n}}var Fn=[new Map,new Map];function In(e,t=0){let n=Fn[t%2],r=n.get(e);return r||(r=Pn(e,t),n.set(e,r)),r}function Ln(e){let t=In(e);return e===`hq`?1.26:.7+.06*(Math.max(t.x,t.z)-1)}var Rn=8,zn=class{lost=new Map;lastId=0;matrix=new d;fade=new a;mesh;ownHqRuin;constructor(e,n=!1){this.ownHqRuin=n;let r=new g({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 edge;
        varying float alpha;
        void main(){
          edge=position.xz;
          alpha=instanceColor.r;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 edge;
        varying float alpha;
        void main(){
          vec2 d=(1.-abs(edge))/max(fwidth(edge),vec2(.0001));
          float dist=min(d.x,d.y);
          float rim=1.-smoothstep(.8,2.,abs(dist-2.));
          vec3 ink=mix(vec3(.01,.04,.08),vec3(.86,.84,.72),smoothstep(2.,3.,dist));
          gl_FragColor=vec4(ink,alpha*(.36*rim+.09));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),i=this.mesh=new h(new f(2,2).rotateX(-Math.PI/2),r,32);i.setColorAt(0,this.fade.setScalar(0)),i.instanceMatrix.setUsage(t),i.instanceColor.setUsage(t),i.count=0,i.visible=i.frustumCulled=!1,i.raycast=()=>{},i.name=`Lost foundations`,i.renderOrder=2,e.add(i)}set(e,t,n,r=!1){r&&(this.lost.clear(),this.lastId=0);for(let n of t??[]){if(n.id<=this.lastId||(this.lastId=n.id,n.kind===`pipe`||this.ownHqRuin&&n.kind===`hq`))continue;let{x:t,y:r,z:i}=n,a=In(n.kind,n.rotation);this.lost.set(n.id,{x:t,y:r,z:i,halfX:a.x,halfZ:a.z,start:e-n.age+Ln(n.kind)})}let i=this.mesh;i.count=0;for(let[t,r]of this.lost){let a=e-r.start;a>=Rn||n.some(e=>{if(e.health<=0||e.motion)return!1;let t=In(e.kind,e.rotation);return Math.abs(e.x-r.x)<r.halfX+t.x&&Math.abs(e.z-r.z)<r.halfZ+t.z})?this.lost.delete(t):a<0||(this.matrix.makeScale(r.halfX,1,r.halfZ).setPosition(r.x,r.y+.085,r.z),Mn(i),i.setMatrixAt(i.count,this.matrix),i.setColorAt(i.count++,this.fade.setScalar(Math.min(1,Rn-a))))}if(i.visible=i.count>0,i.visible)for(let e of[i.instanceMatrix,i.instanceColor])e.clearUpdateRanges(),e.addUpdateRange(0,i.count*e.itemSize),e.needsUpdate=!0}};export{vt as A,D as B,Gt as C,Pt as D,jt as E,Xe as F,dt as I,ft as L,pt as M,$e as N,kt as O,Je as P,ot as R,W as S,At as T,Zt as _,Mn as a,Rt as b,On as c,vn as d,Sn as f,ln as g,mn as h,Nn as i,lt as j,rt as k,Tn as l,Jt as m,Ln as n,gn as o,xn as p,In as r,_n as s,zn as t,An as u,pn as v,Ht as w,Lt as x,zt as y,st as z};