import{$r as e,Dt as t,Ja as n,Rn as r,Rt as i,U as a,_r as o,ar as s,ft as c,io as l,ir as u,jr as d,qi as ee,ro as te,sn as ne,ta as re,zi as ie}from"./three.core-DYovrwfO.js";import{f as ae}from"./surface-C9_i2PwL.js";import{i as oe}from"./headquarters-CTFghMrd.js";import{t as f}from"./world-BQ_UR_Jy.js";import{A as se,D as p,E as ce,F as m,G as le,I as ue,L as de,M as fe,W as pe,_ as me,c as h,d as he,f as ge,j as _e,k as ve,m as ye,o as g,p as be,s as _,t as xe,w as Se}from"./variant-network-CXyRMKFu.js";import{d as Ce,m as we}from"./network-DS1lU1WL.js";var v={},Te=new Map;function Ee(e,t=0){let n=m(e),r=ce(e,t),i=e+`:`+(e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||n||r?t%2:0),a=Te.get(i);if(a)return a;let o=[],s=_e(e);for(let i=0;i<g;i++){let a=be(i)-(s||n&&t%2==1||r&&r.w%2==0?1:0),c=ye(i)-(s||n&&t%2==0||r&&r.d%2==0?1:0),l=me(e,a,c,0,[],()=>!1,t);if(l.reason||l.pad?.x!==a||l.pad.z!==c)continue;let u=Se(e,a,c,t),d=p(e)?se(e,a,c,t):e===`heliport`?le(a,c,t):n?de(a,c,t):s?fe(a,c):[{x:a,z:c}];o.push({i,foot:d.map(e=>ge(e.x,e.z)),ink:u&&u.high-u.low>.045?2:1})}return Te.set(i,o),o}function De(e,t,n,r){let i=new Uint8Array(g);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<h*2&&t.z<_*2&&(i[ge(t.x,t.z)]=1);let a=new Int8Array(g),o=new Uint8Array(g),s=0,c=0;for(let{i:n,foot:l,ink:u}of Ee(e,t))l.some(e=>i[e]||(a[e]||=r(be(e),ye(e))?1:-1)===1)||(o[n]=u,s++,u===2&&c++);return{field:o,available:s,leveling:c,dots:_e(e)||e===`heliport`||m(e)||p(e)}}var y=new Uint8Array(g),b=new c(y,h,_,ie,n);b.minFilter=b.magFilter=o,b.generateMipmaps=!1,b.needsUpdate=!0;var Oe={value:b},ke={value:0};function Ae(e,t,n=0){let r=t?ce(t,n):null;if(ke.value=e?r?r.w%2?r.d%2?2:4:r.d%2?5:3:e.dots?t===`heliport`?2:m(t??``)?4+n%2:3:1:0,e)for(let t=0;t<g;t++){let n=e.field[t]*105;if(y[t]!==n){for(let n=t;n<g;n++)y[n]=e.field[n]*105;b.needsUpdate=!0;break}}}var je=`
uniform sampler2D surveyInk;
uniform float surveyShape;
void paintBuildSurvey(inout vec3 lit,vec3 world){
  if(surveyShape<.5||world.y<.04)return;
  vec2 p=world.xz;
  vec2 extent=vec2(${h}.,${_}.);
  vec2 seam=surveyShape>4.5?vec2(.5,0.):surveyShape>3.5?vec2(0.,.5):surveyShape>2.5?vec2(.5):vec2(0.);
  vec2 tile=floor(p+seam);
  if(any(lessThan(tile,vec2(0.)))||any(greaterThanEqual(tile,extent)))return;
  float info=texture2D(surveyInk,(tile+.5)/extent).r;
  if(info<.2)return;
  vec2 local=abs(p-tile-vec2(.5)+seam);
  float aa=clamp(max(fwidth(p.x),fwidth(p.y)),.015,.13);
  float support=step(.6,info);
  vec3 tone=mix(vec3(.085,.55,.44),vec3(.85,.47,.105),support);
  vec3 rim=mix(vec3(.51,1.0,.87),vec3(1.,.82,.48),support);
  float edge=max(local.x,local.y);
  float border=1.-smoothstep(.032,.038+aa,.5-edge);
  float pin=1.-smoothstep(.085,.105+aa,max(local.x,local.y));
  float band=step(.65,fract((p.x+p.y)*2.6))*support;
  if(surveyShape<1.5){
    #ifdef DISPLAY_GUIDES
      guideCoverage=max(guideCoverage,max(border,pin));
    #endif
    lit=mix(lit,tone,.23+.06*band);
    lit=mix(lit,rim,border*.44+pin*.22);
  }else{
    float diamond=1.-smoothstep(.18,.19+aa,local.x+local.y);
    #ifdef DISPLAY_GUIDES
      guideCoverage=max(guideCoverage,diamond);
    #endif
    lit=mix(lit,rim,diamond*.82);
  }
}
`,x={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},Me=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:Ce(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=x.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=x.starved),this.offline||this.dry){let n=this.offline?x.offline:x.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=x.paused:t&&(e.z=x.paused):e.x=x.paused),!e.x&&this.waiting&&(e.x=x.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},S={queued:new a(`#ffc367`),building:new a(`#71f6e1`),powered:new a(`#5ed3b3`),offline:new a(`#abc5e2`),damage:new a(`#ff866a`),starved:new a(`#e3e9f1`)},Ne=new a(`#fff4bf`);function Pe(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var Fe=new d(1,1),Ie=`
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
`,Le=`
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
    vec3 hue=glyph==${x.starved}.?vec3(.78,.84,.94):
             glyph==${x.offline}.?vec3(.38,.65,1.):
             glyph==${x.dry}.?vec3(.08,.74,.85):vec3(1.,.60,.13);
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
    if(glyph==${x.waiting}.) {
      // The unfilled arcs and three dots are still legible with motion off.
      accent=.11+.89*soft(.134-abs(fract(arc*4.+.5)-.5),aa);
      vec2 dotAt=vec2(abs(p.x)-.132,p.y);
      icon=soft(min(r,length(dotAt))-.044-.008*wide,aa);
    }else if(glyph==${x.paused}.){
      icon=stroke(vec2(abs(p.x),p.y),vec2(.079,-.102),vec2(.079,.102),.046,aa);
    }else if(glyph==${x.dry}.){
      // An empty water feed can still have power. Draw a hollow drop.
      vec2 q=p+vec2(0.,.062);
      float drop=q.y<.065?length(q)-.136:.88*abs(q.x)+.48*q.y-.137;
      icon=soft(abs(drop)-.035,aa);
    }else if(glyph==${x.offline}.){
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
`;function Re(e){let t={signs:{value:new te},lift:{value:0},raised:{value:0},delivered:{value:0}},n=new s(Fe,new re({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:Ie,fragmentShader:Le}));return v.reserve?.(n.material),n.visible=!1,n.frustumCulled=!1,n.renderOrder=3,{badge:n,meter:t,height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new Me}}var ze={place:S.queued,ready:S.building,damage:S.damage,offline:S.offline,loss:S.damage},Be=new ee(.68,1.14,40);function Ve(e){let t=new re({uniforms:{tint:{value:ze[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),n=new s(Be,t);return n.rotation.x=-Math.PI*.5,n}var He=`
const float rangeTau=6.28318530718;

// A soft shoulder and a narrow, bright centre. Suppress sub-pixel tails
// gradually instead of expanding a faint point into a solid stroke.
float rangeSilk(float distanceToSpine,float width,float aa){
  float w=max(.001,width);
  float core=1.-smoothstep(max(0.,w-aa),w+aa,abs(distanceToSpine));
  float halo=1.-smoothstep(0.,w*2.9+aa,abs(distanceToSpine));
  return (.72*core+.28*halo)*clamp(width/aa,0.,1.);
}
float rangePearl(vec2 v,float radius,float aa){
  float d=length(v);
  return rangeSilk(d,radius,aa)+.46*(1.-smoothstep(0.,radius+.5*aa,d));
}

// 60. Three cushions of light, each with a much finer inside echo.
float pulseCrescents(float angle,float gap,float radius,float aa){
  float arc=max(0.,(-cos(3.*angle)-.14)/.86);
  float depth=min(radius*.12,1.25);
  float crest=gap-depth*(.46+.33*(1.-arc));
  return .88*rangeSilk(crest,.41*depth*arc,aa)
        +.57*rangeSilk(crest-depth*(.45+.45*arc),.085*depth*arc,aa);
}

// 61. Water beads held between the threshold and a soft, triple wave.
float waterCrests(float angle,float gap,float radius,float aa){
  float depth=min(radius*.14,1.4);
  float wave=.5+.5*cos(4.*angle);
  float spine=gap-depth*(.31+.47*wave);
  float light=rangeSilk(spine,.071*depth,aa)
             +.49*rangeSilk(spine-depth*.27,.062*depth,aa)
             +.31*rangeSilk(spine-depth*.55,.054*depth,aa);
  float arc=(fract(4.*angle/rangeTau+.5)-.5)*1.57079633*radius;
  vec2 q=vec2(arc,gap-.375*depth);
  return .76*light+rangePearl(q*vec2(.73,1.),.149*depth,aa)
          +rangePearl(q-vec2(.369,-.048)*depth,.082*depth,aa)
          +rangePearl(q+vec2(.36,.03)*depth,.066*depth,aa);
}

// 62. Opposing drops with tapered tails. The inner pair curls the other
// way, outside the blind edge. Their width stays small on map-wide ranges.
float mortarDrops(float angle,float gap,float radius,float aa){
  float scale=min(radius*.16,1.42);
  float x=(fract(angle/3.14159265+.5)-.5)*3.14159265*radius;
  float t=clamp(1.+x/(3.2*scale),0.,1.);
  float y=gap-(.19+.27*t)*scale;
  return rangeSilk(length(vec2(max(0.,x),y)),scale*.225*t*t,aa);
}

// 63. A rolling lip of water. Its tail hugs the true front arc. Only
// the fill changes at the radial limits, even while the nozzle turns.
float turningCurl(float u,float gap,float span,float aa){
  float size=min(1.,span/3.5);
  vec2 q=vec2((u-.48)*span,gap)/size;
  float px=aa/size;
  float t=clamp(1.+q.x/2.5,0.,1.);
  float y=.235+.16*t*t;
  float tail=rangeSilk(q.y-y,.13*t*t,px)*(1.-smoothstep(-.05,.08,q.x));
  vec2 bend=q-vec2(0.,.78);
  float along=atan(bend.x,-bend.y);
  // Continue the bend through its crown, then dissolve the inward tip.
  if(along< -1.57)along+=rangeTau;
  float hook=rangeSilk(length(bend)-.385,(.13+.052*sin(along))*(1.-smoothstep(2.17,3.55,along)),px);
  hook*=smoothstep(-.08,.04,along);
  float beads=rangePearl(q+vec2(2.78,-.31),.103,px)+rangePearl(q+vec2(3.13,-.39),.072,px);
  return max(tail,hook)+beads;
}

// 64. Mirror two round clasps at the far end of the fixed sector.
float fixedClasps(float u,float gap,float span,float aa){
  float unit=min(2.45,span*.38);
  vec2 p=vec2(abs(u)*span,gap)/unit;
  float px=aa/unit;
  vec2 q=p-vec2(.78,.68);
  float a=clamp(atan(q.x,-q.y),0.,2.62);
  float hook=rangeSilk(length(q-.46*vec2(sin(a),-cos(a))),.135+.067*sin(a),px);
  return hook+rangePearl(p*vec2(.79,1.)-vec2(0.,.43),.173,px);
}

// The four broad lens reflections from 67 now follow the circular dome.
float fieldFilm(float angle,float gap,float radius,float aa){
  float lens=smoothstep(-.38,1.,cos(4.*angle));
  float sag=min(.65,radius*.14)*lens;
  return lens*(.46*rangeSilk(gap-sag,.024+radius*.006,aa)
              +.25*(1.-smoothstep(.0,.08+aa+2.*sag,abs(gap-sag)*2.)));
}

// 65. Show charge inside the impact disk. End caps are round and the
// arc occupies exactly the available fraction, including at the seam.
float spotPearl(vec2 v,float d,float r,float progress,float aa){
  float bead=min(.18,.087*r);
  float light=rangePearl(v,bead,aa)+.28*rangeSilk(d-2.8*bead,.047,aa);
  if(progress<=0. || d<.5*r)return light;
  float a=progress*rangeTau*.5;
  float mid=.54+a;
  float relative=mod(atan(v.x,-v.y)-mid+3.14159265,rangeTau)-3.14159265;
  float theta=mid+clamp(relative,-a,a);
  vec2 p=v-.872*r*vec2(sin(theta),-cos(theta));
  float thickness=min(.124,.035*r);
  return light+rangeSilk(length(p),thickness,aa)*(.74+.26*cos(relative));
}

// 66. Two opposing wakes follow the actual patrol pool. The third, shorter
// one orbits inside it. The glints describe movement, not a unit count.
float patrolWakes(float angle,float d,float r,float clock,float aa){
  float width=min(.17,r*.032);
  float orbit=angle-clock*.52;
  float t=fract(orbit/3.14159265+.5)-.5;
  float s=clamp(1.+t*2.9,0.,1.);
  float wake=rangeSilk(d-r*(.71+.14*s),width*.65*s,aa)*(1.-smoothstep(-.018,.006,t));
  float head=rangePearl(vec2(t*3.14159265*r,d-r*.85),width,aa);
  float b=fract(orbit/rangeTau+.23)-.5;
  float inner=rangeSilk(d-.52*r,width*.47*clamp(1.+b*6.,0.,1.),aa)*(1.-smoothstep(-.02,.0,b));
  return max(wake,head)+max(inner,rangePearl(vec2(b*rangeTau*.52*r,d-.52*r),width*.8,aa));
}

vec3 rangeLight(vec3 ground,vec3 hue,float light){
  vec3 highlight=mix(hue,vec3(1.53,1.72,1.68),.54*smoothstep(.35,1.08,light));
  return mix(ground,highlight,clamp(light,0.,1.));
}
`,C=new Uint8Array(g*4),w=new Uint8Array(g*4),T=new c(C,h,_),E=new Uint8Array(g),D=new c(E,h,_,ie);D.minFilter=D.magFilter=o,D.generateMipmaps=!1,D.needsUpdate=!0;var O={value:0},k=new Float32Array(g*8),A=new c(k,h*2,_,e,i);for(let e of[T,A])e.minFilter=e.magFilter=o,e.generateMipmaps=!1,e.needsUpdate=!0;var j={idle:0,pylon:1,place:2,selected:3,hover:4,view:5,invalid:6},M={round:0,cone:0,shield:1,field:2,close:3,roam:4,spot:5,repair:6,ring:7},N={value:0},P={value:0},F={value:0},Ue={value:0},I={value:new l(0,0,0,0)},L={value:new te},R={value:new te},We={planVisible:N,planField:{value:T},rangeAtlas:{value:A},rangeMode:P,rangeCount:F,rangeClock:Ue,rangeTarget:I,targetStatus:L,gateLink:R,sightField:{value:D},sightOn:O};function Ge(e){e?R.value.set(e.x/2,e.z/2,6):R.value.set(0,0,0)}var Ke=32,qe=.045;function Je(e,t=0,n=0,r=-1,i=!0,a=!1){I.value.set((e?.x??0)/2,(e?.z??0)/2,t/2,n/2),L.value.set(r,+i,+a)}var z=`idle`,Ye=``,B=!1,V=0,H=[],Xe,Ze=()=>!B&&(z===`place`||z===`selected`||z===`hover`);function Qe(e,t){B=t,V=Ze()?V+e:0,Ue.value=Ze()?V:-1}var $e=``;function et(e,t=``){O.value=e&&(z===`place`||z===`selected`||z===`hover`)?1:0,e&&O.value&&t!==$e&&($e=t,E.set(e),D.needsUpdate=!0)}function tt(e,t,n){U(e,[],n),et(t,n)}function nt(){return{on:O.value,tiles:O.value?E.reduce((e,t)=>e+ +!!t,0):0}}function U(e,t,n){O.value=0,(z!==e||Ye!==n)&&(V=0),Ye=n,z=e,H=t,N.value=Number(e!==`idle`),P.value=j[e],F.value=t.length,Qe(0,B)}function rt(){U(`idle`,[],``)}function it(e){Xe=void 0;for(let t=0;t<e.length;t++)if(e[t]!==C[t]){C.set(e),T.needsUpdate=!0;break}}function at(e){U(`pylon`,[],``),it(e)}function ot(e,t,n=``,r){if(!t.length){rt();return}U(e,t,n);let i=t[0].hidden;if(e===`place`&&r){P.value=j.pylon;for(let e=0;e<r.length;e+=4)w[e]=r[e],w[e+1]=r[e+1],w[e+2]=0;for(let e of i)w[e*4+2]=255;it(w)}else if(e!==`view`&&Xe!==i){Xe=i,C.fill(0);for(let e of i)C[e*4+2]=255;T.needsUpdate=!0}let a=0,o=!1,s=e=>{let t=Math.fround(e);k[a]!==t&&(k[a]=t,o=!0),a++};for(let{kind:e,x:n,z:r,reach:i,facing:a,shape:o}of t)s(n/2),s(r/2),s(i/2),s(o.blind/2),s(a),s((o.width??0)*we*.5),s(o.type===`cone`&&!o.locked?(o.turn??0)*we:0),s(M[e===`bulwark`?`shield`:e===`shield`||e===`repair`?e:o.type]);o&&(A.needsUpdate=!0)}function st(){let e=F.value,{x:t,y:n,z:r,w:i}=I.value;return{planVisible:N.value,mode:z,count:e,reduced:B,animated:Ze(),elapsed:V,target:z===`selected`&&r>0?{x:t*2,z:n*2,radius:r*2,hunt:i*2,reload:L.value.x}:null,ring:0,wash:z===`view`?e:0,focus:z===`selected`||z===`place`?e:0,blind:H.filter(e=>e.shape.blind>0).length,strong:0,hidden:H[0]?.hidden.length??0,outline:z===`hover`?e:0,field:H.filter(e=>e.shape.type===`field`).length,sight:nt(),ranges:H.map(({kind:e,x:t,z:n,reach:r,facing:i,shape:a})=>({kind:e,x:t,z:n,reach:r,facing:i,blind:a.blind,width:a.width??0,turn:a.type===`cone`&&!a.locked?a.turn??0:0}))}}var ct=`
  if(rangeMode==${j.pylon}){
    vec2 ink=texture2D(planField,cellUV).rg;
    vec2 nearX=texture2D(planField,cellUV+vec2(f.x<.5?-1.:1.,0.)/sizeClaim).rg;
    vec2 nearY=texture2D(planField,cellUV+vec2(0.,f.y<.5?-1.:1.)/sizeClaim).rg;
    vec2 lip=max(step(vec2(.2),ink-nearX)*(1.-smoothstep(.055,.105,seam.x)),
                 step(vec2(.2),ink-nearY)*(1.-smoothstep(.055,.105,seam.y)));
    float thinHatch=1.-smoothstep(.035,.115,abs(fract(p.x+p.y)-.5));
    float crossHatch=1.-smoothstep(.035,.115,abs(fract(p.x-p.y)-.5));
    float stitch=step(.24,fract((p.x+p.y)*2.8));
    float survey=step(.22,ink.r);
    float isolated=step(.8,ink.r);
    vec3 goldInk=vec3(.99,.74,.28);
    turf=mix(turf,goldInk,area*.08+outline*.34);
    vec3 honey=mix(goldInk,vec3(.99,.60,.34),isolated);
    turf=mix(turf,honey,survey*min(1.,.16+.40*thinHatch+.22*isolated*crossHatch+.67*lip.r*stitch));
    GUIDE_STROKE(survey*max(lip.r*stitch,max(.4*thinHatch,.22*isolated*crossHatch)));
    float overlap=1.-step(.60,ink.g);
    float newGround=step(.29,ink.g);
    GUIDE_STROKE(newGround*max(max(lip.g,bracket),.31*overlap*crossHatch));
    vec3 cyan=mix(vec3(.44,1.,.88),vec3(.64,.82,1.),overlap);
    turf=mix(turf,cyan,newGround*min(1.,.19+.66*lip.g+.41*bracket+.31*overlap*crossHatch));
  }
`,lt=`
// Keep the lines sharp while the world behind a translucent wash
// still receives depth haze and lens effects.
#ifdef DISPLAY_GUIDES
  float guideCoverage=0.;
  #define GUIDE_STROKE(x) guideCoverage=max(guideCoverage,(x))
#else
  #define GUIDE_STROKE(x)
#endif
uniform float planVisible, rangeClock;
uniform int rangeCount, rangeMode;
uniform sampler2D planField, rangeAtlas, sightField;
uniform float sightOn;
uniform vec4 rangeTarget;
uniform vec3 targetStatus, gateLink;
${He}

float rangeCrest(float t,float d,float span,float aa){
  if(t<0. || t>1.)return 0.;
  float e=abs(d-span*t);
  return (1.-t*.87)*(.41*(1.-smoothstep(.023,.06+aa,e))+.17*(1.-smoothstep(.04,.38+aa,e)));
}
// D448 sight: a dotted pale line round the blocks it sees, with no fill:
// the fog itself already shows what is seen.
void paintSight(inout vec3 lit, vec2 p){
  vec2 du=dFdx(p), dv=dFdy(p);
  float aa=clamp(max(length(du),length(dv))*.55,.009,.095);
  // Only on the ground: on a cliff face the map position barely moves up the
  // screen, so a face standing on a block edge would light up in stripes.
  float reach=max(length(du),length(dv));
  float flatness=smoothstep(.18,.4,abs(du.x*dv.y-du.y*dv.x)/(reach*reach+1e-8));
  if(flatness<=0.)return;
  ivec2 tile=ivec2(floor(p));
  ivec2 size=ivec2(${h},${_});
  vec2 f=fract(p);
  ivec2 sx=clamp(tile+ivec2(f.x<.5?-1:1,0),ivec2(0),size-1), sy=clamp(tile+ivec2(0,f.y<.5?-1:1),ivec2(0),size-1);
  float here=step(.5,texelFetch(sightField,clamp(tile,ivec2(0),size-1),0).r);
  float nx=step(.5,texelFetch(sightField,sx,0).r), ny=step(.5,texelFetch(sightField,sy,0).r);
  float ex=min(f.x,1.-f.x), ey=min(f.y,1.-f.y);
  float w=max(.05,aa*1.1);
  float lx=here*(1.-nx)*(1.-smoothstep(w,w+aa,ex))*step(.42,fract(p.y*2.));
  float ly=here*(1.-ny)*(1.-smoothstep(w,w+aa,ey))*step(.42,fract(p.x*2.));
  float eye=max(lx,ly)*flatness;
  GUIDE_STROKE(eye);
  lit=mix(lit,vec3(.009,.029,.078),.45*eye);
  lit=mix(lit,vec3(.92,1.02,1.45),.9*eye);
}
void paintRange(inout vec3 lit, vec2 p){
  if(gateLink.z>0.){
    vec2 v=p-gateLink.xy;
    float rim=abs(length(v)-gateLink.z);
    float aa=clamp(fwidth(rim)*.55,.009,.12);
    if(rim<.5){
      float phase=abs(fract(atan(v.x,v.y)*${Ke}./6.28318531)-.5);
      float dash=1.-smoothstep(.29-aa,.29+aa,phase);
      float width=max(${qe},aa);
      float edge=(1.-smoothstep(width,width+aa*2.+.045,rim))*dash;
      float strip=(1.-smoothstep(width-aa,width+aa,rim))*dash;
      GUIDE_STROKE(edge);
      lit=mix(lit,vec3(.035,.025,.12),.78*edge);
      lit=mix(lit,vec3(1.18,.85,1.63),strip);
    }
  }
  if(sightOn>.5)paintSight(lit,p);
  if(rangeCount==0)return;
  bool view=rangeMode==${j.view}, hover=rangeMode==${j.hover}, invalid=rangeMode==${j.invalid};
  bool animate=rangeClock>=0.;
  float grow=animate?1.-pow(1.-min(1.,rangeClock/.33),3.):1.;
  float aa=clamp(max(length(dFdx(p)),length(dFdy(p)))*.55,.009,.095);
  const vec3 navy=vec3(.009,.029,.078);
  const vec3 mint=vec3(.20,1.31,.92);
  const vec3 sky=vec3(.33,.86,1.48);
  const vec3 primrose=vec3(1.54,1.29,.33);
  const vec3 coral=vec3(1.38,.18,.124);
  float wash=0.,edge=0.,under=0.,skyEdge=0.,shieldEdge=0.;
  // Read once, outside the loop: a texture read with derivatives inside a loop of varying length is
  // undefined on Direct3D (HLSL warning X3595), and the read doesn't depend on the range.
  float shade=texture2D(planField,p/vec2(${h}.,${_}.)).b;
  for(int i=0;i<rangeCount;i++){
    ivec2 cell=ivec2(2*(i%${h}),i/${h});
    vec4 site=texelFetch(rangeAtlas,cell,0);
    vec4 shape=texelFetch(rangeAtlas,cell+ivec2(1,0),0);
    vec2 v=p-site.xy;
    bool shield=shape.w==${M.shield}.;
    bool field=shape.w==${M.field}.||shape.w==${M.repair}.;
    bool roam=shape.w==${M.roam}.||shape.w==${M.repair}., spot=shape.w==${M.spot}.;
    float d=length(v);
    float blind=site.w;
    float reach=hover?site.z:mix(blind,site.z,grow);
    // Both edge glows are clipped to the hittable annulus. Even during
    // growth the interior of the blind radius stays clear.
    float dist=reach-d;
    if(blind>0.)dist=min(dist,d-blind);
    if(dist<-.35)continue;
    float side=999., across=0., forward=0.;
    if(shape.y>0.){
      // atan2(dx,dz) is the game bearing. Clip the fill on the true angular
      // planes, with no bright rails along them.
      vec2 axis=vec2(sin(shape.x),cos(shape.x));
      forward=dot(v,axis);
      across=dot(v,vec2(axis.y,-axis.x));
      side=forward*sin(shape.y)-abs(across)*cos(shape.y);
      if(side<-.2)continue;
    }
    float sector=smoothstep(-aa,aa,side);
    float inside=smoothstep(-aa,aa,dist)*sector;
    float rim=abs(dist);
    float stroke=max(view||hover||spot||shield?.031:.054,aa*(view||hover?.84:1.28));
    float line=(1.-smoothstep(stroke-aa,stroke+aa,rim))*sector;
    float dark=(1.-smoothstep(stroke,stroke+aa*2.+.046,rim))*sector;
    if(view){
      GUIDE_STROKE(dark);
      // A shared tint independent of overlap count, thin stationary rims.
      wash=max(wash,inside);
      under=max(under,dark);
      edge=max(edge,line);
      if(field)skyEdge=max(skyEdge,line);
      if(shield)shieldEdge=max(shieldEdge,line);
      continue;
    }
    vec3 hue=invalid?coral:shield?primrose:field?sky:mint;
    float angle=d>.0001?atan(v.x,v.y):0.;
    float cycle=fract(.5+angle/6.28318531);
    float reveal=hover&&grow<1.?1.-smoothstep(grow-.02,grow,cycle):1.;
    float activeArea=inside*(1.-shade);
    float glow=1.-smoothstep(.0,min(1.32,.22+site.z*.09),max(0.,dist));
    float tint=hover?0.:spot?.022:roam||shield?.047:.105;
    float glint=0., ripple=0., sweep=0.;
    if(invalid){
      float dash=fract(cycle*max(8.,floor(site.z*5.)));
      line*=1.-smoothstep(.56,.69,dash);
      tint=.05+.12*(1.-smoothstep(.055,.13,abs(fract((p.x+p.y)*1.45)-.5)));
    }else if(animate){
      float period=min(5.,2.6+site.z*2./30.);
      float t=max(0.,rangeClock-.24)/period;
      if(!hover||t<1.){
        float phase=fract(t);
        float span=site.z-blind;
        float travel=phase/.885;
        ripple=rangeCrest(travel,d-blind,span,aa)+.4*rangeCrest(travel-.13/period,d-blind,span,aa);
        if(shape.w==${M.close}.)ripple+=.25*rangeCrest(travel-.26/period,d-blind,span,aa);
        glint=.32*(1.-smoothstep(.0,.095,abs(phase-.885)));
      }
      if(!hover){
        float shine=cos(angle-.8975979*rangeClock);
        glint+=.24*smoothstep(.76,1.,shine);
        if(shape.z>0.){
          float offset=abs(mod(rangeClock*shape.z,4.*shape.y)-2.*shape.y)-shape.y;
          float bearing=atan(across,max(.001,forward));
          sweep=.155*(1.-smoothstep(0.,.38*shape.y,abs(bearing-offset)))*d/site.z;
        }
      }
    }
    float fog=(hover||invalid||spot)?0.:.22*glow*glow;
    lit=mix(lit,navy,inside*shade*(hover?0.:.24));
    lit=mix(lit,hue,(tint+fog+sweep)*activeArea);
    lit=mix(lit,shield?primrose:vec3(1.13,1.32,1.27),ripple*activeArea);
    // Apply the approved accents before the crisp threshold. Clip every
    // shape to the true footprint, including both sides of the blind edge.
    if(!hover && !invalid && inside>0. && grow>.65){
      float gap=reach-d;
      float light=0.;
      if(shape.y>0.){
        if(gap<3.6){
          float u=atan(across,max(.001,forward))/shape.y;
          float span=reach*shape.y;
          light=shape.z>0.?turningCurl(u,gap,span,aa):fixedClasps(u,gap,span,aa);
        }
      }else if(shield)light=fieldFilm(angle,gap,reach,aa);
      else if(shape.w==${M.ring}.){
        if(gap<1.4)light=mortarDrops(angle+.92,gap,reach,aa);
        if(blind>0. && d-blind<1.4)light+=mortarDrops(.88-angle,d-blind,blind,aa);
      }else if(shape.w==${M.close}. && gap<2.3)light=waterCrests(angle,gap,reach,aa);
      else if(shape.w==${M.round}. && gap<2.5)light=pulseCrescents(angle,gap,reach,aa);
      // Like the threshold, the ornament survives a terrain shadow. The
      // fill and ripples stay absent there so the shadow is still readable.
      float mask=inside*(1.-.25*shade)*smoothstep(.03,.13,dist)*smoothstep(.65,1.,grow);
      GUIDE_STROKE(light*mask);
      lit=rangeLight(lit,hue,light*mask);
    }
    GUIDE_STROKE(dark*reveal);
    lit=mix(lit,navy,.63*dark*reveal);
    lit=mix(lit,mix(hue,vec3(1.65),glint),.96*line*reveal);
    lit+=hue*glint*glow*activeArea;
  }
  if(view){
    lit=mix(lit,mint,.071*wash);
    lit=mix(lit,navy,.53*under);
    lit=mix(lit,mix(mix(mint,sky,skyEdge),primrose,shieldEdge),.87*edge);
  }
  if(rangeMode==${j.selected} && rangeTarget.z>0.){
    vec2 v=p-rangeTarget.xy;
    float d=length(v),r=rangeTarget.z;
    vec3 hue=targetStatus.y>.5?mint:coral;
    float cycle=d>.0001?fract(.5+atan(v.x,v.y)/6.28318531):0.;
    if(rangeTarget.w>0.){
      float hunt=rangeTarget.w;
      float dots=max(12.,floor(hunt*11.));
      float along=abs(fract(cycle*dots)-.5)*6.28318531*hunt/dots;
      float dotRadius=length(vec2(d-hunt,along));
      lit=mix(lit,hue,.043*(1.-smoothstep(hunt-aa,hunt+aa,d)));
      GUIDE_STROKE(1.-smoothstep(.058,.081+aa,dotRadius));
      lit=mix(lit,vec3(1.23),.78*(1.-smoothstep(.058,.081+aa,dotRadius)));
    }
    lit=mix(lit,hue,.14*(1.-smoothstep(r-aa,r+aa,d)));
    GUIDE_STROKE(1.-smoothstep(.09,.14+aa,abs(d-r)));
    lit=mix(lit,navy,.66*(1.-smoothstep(.09,.14+aa,abs(d-r))));
    lit=mix(lit,hue,1.-smoothstep(.043,.062+aa,abs(d-r)));
    if(targetStatus.y>.5 && d<r){
      float light=targetStatus.z>.5
        ?patrolWakes(cycle*rangeTau,d,r,max(0.,rangeClock),aa)
        :spotPearl(v,d,r,targetStatus.x,aa);
      GUIDE_STROKE(light*smoothstep(.04,.13,r-d));
      lit=rangeLight(lit,hue,light*smoothstep(.04,.13,r-d));
    }
  }
}
`;function ut(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`|quarry-range-v5`,e.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,We),e.fragmentShader=lt+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      paintRange(outgoingLight,vBoxPos.xz/2.);
      #include <opaque_fragment>
    `),v.project?.(e)}}var W=new Uint8Array(g*4),G=new c(W,h,_,e,n);G.minFilter=G.magFilter=r,G.generateMipmaps=!1,G.needsUpdate=!0;var dt={value:G},ft={value:0},pt=[`Claimed Turf`,`Survey Mesh`,`Signal Seeds`,`Stitched Border`],mt={value:0},ht={value:0};function gt(e){let t=pt.indexOf(e);t>=0&&(mt.value=t)}var _t=new Uint8Array(g),vt,K=new Uint8Array(g),yt=new Float32Array(g).fill(-10),q=new Float32Array(g).fill(-10),bt=1.8,J=0,Y=0,xt=new Uint8Array(g);function St(e){let t=new Float32Array(g).fill(1/0);for(let n of e.nodes)if(xe(n.kind)&&n.online&&n.progress===1)for(let e of he(n.x,n.z,n.kind))t[e]=Math.min(t[e],Math.hypot(be(e)-n.x,ye(e)-n.z));return t}function Ct(e,t){q[e]<-9&&Y++,q[e]=J+(Number.isFinite(t)?t:0)*.09,yt[e]=J}function wt(){if(!vt)return;let e=St(vt);for(let t=0;t<g;t++)K[t]&&Ct(t,e[t]);Dt()}function Tt(e){vt=e;let t=!1,n;for(let r=0;r<g;r++){let i=e.wetTiles[r];_t[r]!==i&&(_t[r]=i,t=!0);let a=e.claimedTiles[r];K[r]!==a&&(a&&J-yt[r]>bt&&Ct(r,(n??=St(e))[r]),!a&&q[r]>-9&&(q[r]=-10,Y--),K[r]=a,t=!0)}t&&Dt()}function Et(e){J+=e,ht.value=J,Y>0&&Dt()}function Dt(){ft.value=Number(K.includes(1)||xt.includes(1));for(let e=0;e<g;e++){let t=J-q[e],n=e*4,r=.83;q[e]>-9&&t>=r&&(q[e]=-10,Y--),W[n]=K[e]*255,W[n+1]=xt[e]*255,W[n+2]=K[e]&&t>=0&&t<r?Math.round(255*Math.sin(t/r*Math.PI)**1.65):0,W[n+3]=_t[e]*255}G.needsUpdate=!0}var X={warmth:`vec3 warm=turf*vec3(1.34,1.10,.64)+vec3(.118,.045,.009);
          turf=mix(turf,warm,area*.72);`,survey:`turf=mix(turf,vec3(.67,.77,.25),area*.14);`,seed:`turf=mix(turf,turf*vec3(1.18,1.075,.73)+vec3(.035,.025,0.),area*.58);`,pulse:`turf+=vec3(.119,.083,.012)*glint*area;`},Ot=`
      // Visuals are filtered in world space; all four share one authoritative mask.
      vec2 sizeClaim=vec2(${h}.0,${_}.0);
      vec2 cellUV=(floor(p)+.5)/sizeClaim;
      if(shelf>=-.01){
        vec2 uv=p/sizeClaim;
        // Most receivers are inside or outside a solid patch. Only where
        // bilinear coverage straddles a claim boundary can this short filter
        // change its contour. These are level-zero, non-mipmapped fields.
        vec4 claimTile=texture2D(harvestField,cellUV);
        vec4 field=harvestVisible>.5 ? texture2D(harvestField,uv) : vec4(0.);
        float left=field.r, right=field.r, back=field.r, front=field.r;
        if(field.r>0. && field.r<1.){
          left=textureLod(harvestField,uv-vec2(.31,0.)/sizeClaim,0.).r;
          right=textureLod(harvestField,uv+vec2(.31,0.)/sizeClaim,0.).r;
          back=textureLod(harvestField,uv-vec2(0.,.31)/sizeClaim,0.).r;
          front=textureLod(harvestField,uv+vec2(0.,.31)/sizeClaim,0.).r;
        }
        float bled=field.r*.58+(left+right+back+front)*.105;
        float dry=1.-step(.55,claimTile.a);
        float area=smoothstep(.43,.64,bled)*dry;
        float edgeWidth=max(fwidth(bled),.017);
        float outline=(1.-smoothstep(.032,.096+edgeWidth,abs(bled-.51)))*dry;
        float dangerNear=smoothstep(.08,.47,field.a);
        vec3 amber=mix(vec3(1.,.84,.32),vec3(1.,.36,.1),dangerNear);
        vec3 turf=diffuseColor.rgb;
        vec2 f=fract(p);
        vec2 seam=min(f,1.-f);
        float edge=min(seam.x,seam.y);
        float gridInk=1.-smoothstep(.023,.055+min(.045,max(fwidth(p.x),fwidth(p.y))),edge);
        float tipMarks=gridInk*(1.-smoothstep(.105,.207,max(seam.x,seam.y)));
        float glint=field.b;
        if(harvestStyle<.5){
          // Sunlit grass rather than an additive overlay. A very fine straw lip defines the union.
          ${X.warmth}
          turf=mix(turf,amber,outline*.23);
          ${X.pulse}
        } else if(harvestStyle<1.5){
          // Matte chalk grid, with brighter corner pins and a sweep on capture.
          ${X.survey}
          turf=mix(turf,vec3(.84,.9,.48),gridInk*area*.27);
          turf=mix(turf,amber,tipMarks*outline*.76+outline*.11);
          float scan=sin(p.y*4.8+harvestClock*3.1)*.5+.5;
          turf+=vec3(.28,.28,.09)*area*gridInk*pow(scan,9.)*glint;
        } else if(harvestStyle<2.5){
          // Orderly ground-level seeds, not airborne particles; a wider traveling pulse.
          ${X.seed}
          vec2 offset=vec2(.07*sin(floor(p.y)*3.),.055*cos(floor(p.x)*2.));
          float d=length(f-(.5+offset));
          float seed=(1.-smoothstep(.032,.079+min(.04,fwidth(d)),d))*area;
          float halo=(1.-smoothstep(.04,.185,d))*area*glint;
          float breathe=.87+.13*sin(floor(p.x)*.81+floor(p.y)*1.17+harvestClock*1.6);
          turf=mix(turf,vec3(1.,.91,.54),seed*(.71+.20*glint)*breathe);
          turf+=vec3(.55,.38,.07)*halo;
        } else {
          // A dashed thread without fill. Switch to the longer tangent axis at bends.
          vec2 grad=vec2(right-left,front-back);
          float tangent=abs(grad.x)>abs(grad.y)?p.y:p.x;
          float dashPhase=fract(tangent*2.03+.09);
          float dash=smoothstep(.065,.14,dashPhase)*(1.-smoothstep(.7,.82,dashPhase));
          float threatBreak=mix(1.,step(.27,fract(tangent*3.13)),dangerNear);
          turf=mix(turf,turf*.58,outline*dash*.24);
          turf=mix(turf,amber,outline*dash*threatBreak*(.78+.18*glint));
        }
        // Keep placement forecasting distinct from existing income, in any style.
        float future=claimTile.g*dry*(1.-claimTile.r);
        float forecastLine=1.-smoothstep(.07,.12+min(.035,fwidth(edge)),edge);
        // Placement preview uses cool corner brackets while established territory stays warm.
        float bracket=forecastLine*(1.-smoothstep(.17,.30,max(seam.x,seam.y)));
        GUIDE_STROKE(future*bracket);
        turf=mix(turf,vec3(.51,.96,.89),future*(.09+.13*gridInk+.61*bracket));
        // Dew-like pinpricks on earned territory. One subtly jittered candidate per
        // 3 x 2 patch, with independent slow breaths to avoid a whole field blinking.
        // Derivatives stay outside the per-tile eligibility test to keep the tiny
        // four-point silhouettes stable when the camera moves across tile edges.
        vec2 dewCell=floor(p);
        vec2 dewPatch=floor(dewCell/vec2(3.,2.));
        vec3 dewRand=fract(vec3(16.719,37.137,71.231)*fract(dot(dewPatch+vec2(9.4,2.1),vec2(.12731,.14863))));
        vec2 dewSite=floor(dewRand.xy*vec2(3.,2.));
        float dewEligible=1.-step(.5,length(dewCell-dewPatch*vec2(3.,2.)-dewSite));
        vec2 dewCenter=vec2(.5)+(dewRand.yz-.5)*.24;
        float dewFootprint=max(length(dFdx(p)),length(dFdy(p)));
        float dewPixel=clamp(dewFootprint,.012,.15);
        float dewPhase=fract(harvestClock/(4.1+dewRand.z*2.7)+dewRand.x+.38*dewRand.y);
        float dewBreathe=smoothstep(.02,.14,dewPhase)*(1.-smoothstep(.19,.41,dewPhase));
        float dewZoom=1.-smoothstep(.128,.25,dewFootprint);
        vec2 dewPos=abs(f-dewCenter);
        float dewLong=max(dewPos.x,dewPos.y);
        float dewThin=min(dewPos.x,dewPos.y);
        float dewLen=.162+.068*dewBreathe;
        float dewRays=(1.-smoothstep(dewLen-dewPixel*.23,dewLen+dewPixel*.44,dewLong))
          *(1.-smoothstep(.028,.028+dewPixel*.45,dewThin+dewLong*.22));
        float dewCore=1.-smoothstep(.036,.054+dewPixel*.40,length(dewPos));
        float dewHalo=1.-smoothstep(.041,.20+dewPixel*.37,length(dewPos));
        // Use the nearest tile's authoritative bits, never the filtered visual
        // union or the cursor mask, so there is no seepage over a goo/claim boundary.
        float dewOn=step(.5,claimTile.r)*dry*dewEligible*dewZoom*dewBreathe;
        float dewAmount=dewOn*(max(dewCore*.79,dewRays*.61)+dewHalo*.20);
        vec3 dewTint=mix(vec3(.94,1.,.72),vec3(1.,.90,.57),dewRand.z);
        turf=mix(turf,dewTint,dewAmount);
        ${ct}
        diffuseColor.rgb=turf;
      }
`,kt={value:1},At=e=>{kt.value=+e},Z=f.cols+1,jt=f.rows+1;function Mt(){let e=new Uint8Array(Z*jt*4),t=new Uint8Array(e.length),n=new c(e,Z,jt);n.generateMipmaps=!1,n.needsUpdate=!0;let r={value:0},i=!1;function a({x:e,y:n,z:r},a){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=f.cols||s<0||s>=f.rows||n<0)return;let c=4*(s*Z+o),l=a===`damage`?64:a===`offline`?32:a===`building`?128:0,u=1+Math.round(n/(2*ae))+l;t[c]=t[c+4+1]=t[c+Z*4+2]=t[c+(Z+1)*4+3]=u,i=!0}function o(){if(i||r.value){r.value=Number(i);for(let r=0;r<e.length;r++)if(e[r]!==t[r]){e.set(t),n.needsUpdate=!0;break}t.fill(0),i=!1}}return{texture:n,visible:r,stamp:a,finish:o}}var Nt=Mt(),Pt={value:0},Ft={value:1},It={value:new l(0,0,0,0)};function Lt(e,t=[]){let n=0,r=Ft.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3){let t=Math.floor((i.x-e.x)/2)+r,a=Math.floor((i.z-e.z)/2)+r,o=a===-1?t:a===6?6+t:t===-1?12+a:18+a;n|=1<<o;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?It.value.set(e.x/2,e.y/2,e.z/2,n):It.value.w=0,n}var Q={value:new l},Rt={value:new a};function zt(e,t){!e||!t?Q.value.w=0:(Q.value.set(e.x/2,e.y/2,e.z/2,1),Rt.value.set(t))}var Bt=`
${lt}
uniform float grid, harvestStyle, harvestClock, harvestVisible;
uniform sampler2D harvestField;
uniform sampler2D siteCorners;
uniform float siteVisible, siteClock;
uniform vec4 cursorPad, shore;
uniform float shoreSize;
uniform vec3 cursorHue, siteMint, siteAmber, siteLost, siteDamage;

void castFloorLight(inout vec3 lit, vec2 p, float shelf) {
  if(siteVisible + cursorPad.w + shore.w < .5) return;
  vec2 du=fwidth(p);
  float aa=clamp(max(du.x,du.y)*.58,.005,.044);
  if(shore.w>.5 && abs(shelf-shore.y)<.03) {
    vec2 v=p-shore.xz;
    vec2 cell=floor(v)+shoreSize;
    vec2 side=step(vec2(shoreSize),abs(v));
    if(max(abs(v.x),abs(v.y))<shoreSize+1. && side.x+side.y==1.) {
      float index=cell.x+1.+4.*(cell.y+1.);
      if(shoreSize>1.)index=cell.y<0.?cell.x:cell.y>=6.?6.+cell.x:cell.x<0.?12.+cell.y:18.+cell.y;
      float bit=exp2(index);
      if(mod(floor(shore.w/bit),2.)>.5) {
        // Four soft brackets, not a second selection ring. The hover
        // cursor takes over as soon as the player picks a pad.
        vec2 a=abs(fract(v)-.5);
        float edge=max(a.x,a.y);
        float foot=smoothstep(.15-aa,.24+aa,min(a.x,a.y));
        float corner=foot*(1.-smoothstep(.013-aa,.033+aa,abs(edge-.36)));
        float fill=1.-smoothstep(.28,.44,edge);
        float idle=cursorPad.w>.5 && length(p-cursorPad.xz)<.71 ? 0. : 1.;
        GUIDE_STROKE(idle*corner);
        lit=mix(lit,vec3(.245,1.19,1.24),idle*(.056*fill+.69*corner));
      }
    }
  }
  if(siteVisible>.5) {
    vec2 k=floor(p+.5);
    vec4 codes=floor(texture2D(siteCorners,(k+.5)/vec2(${Z}.,${jt}.))*255.+.5);
    // Reject a different shelf, even a blade overlapping a lower ledge.
    vec4 tier=(mod(codes,16.)-1.)*${ae};
    codes*=step(abs(tier-shelf),vec4(.03));
    if(dot(codes,vec4(1.))>0.) {
      vec2 q=p-k;
      if(q.x<0.) codes=codes.yxwz;
      if(q.y<0.) codes=codes.zwxy;
      // Our cell first, then the closer of the two edge neighbours,
      // then the diagonally opposite one.
      vec2 side=step(vec2(0.),q)-.5;
      float code=codes.r;
      if(code<.5) {
        if(codes.g>.5 && (codes.b<.5 || abs(q.x)<abs(q.y))) {
          side.x=-side.x; code=codes.g;
        } else if(codes.b>.5) {
          side.y=-side.y; code=codes.b;
        } else {
          side=-side; code=codes.a;
        }
      }
      vec2 v=q-side;
      vec2 a=abs(v);
      // A softly focused reticle projected through the pile, with no solid
      // backing. Broaden the strokes at strategy distance instead of letting
      // the dots beat against pixel centres when the camera moves.
      float edge=length(max(a-.387,vec2(0.)))-.124;
      float corner=smoothstep(.285,.39,min(a.x,a.y));
      float tangent=a.x>a.y?v.y:v.x;
      float tick=abs(fract(tangent*5.+.5)-.5);
      float dots=1.-smoothstep(.115-aa*2.,.18+aa*2.,tick);
      float farView=smoothstep(.015,.039,aa);
      float building=step(128.,code);
      vec3 hue=code>=128.?siteMint:code>=64.?siteDamage:code>=32.?siteLost:siteAmber;
      float line=1.-smoothstep(.018-aa*.5,.030+aa,abs(edge));
      float bloom=1.-smoothstep(.018,.119+aa,abs(edge));
      float pulse=building*(.5+.5*cos((v.x+v.y)*7.-siteClock*3.1));
      float weight=mix(.19+.76*mix(dots,.52,farView),.71+.20*pulse,building);
      weight=mix(weight,1.,corner);
      float nap=.84+.24*smoothstep(.27,.65,dot(lit,vec3(.33,.56,.11)));
      // Retain some luminance contrast where amber lands on sunlit grass.
      GUIDE_STROKE(line);
      lit*=1.-bloom*.24;
      lit+=hue*bloom*(.08+.21*weight);
      lit=mix(lit,nap*mix(hue,vec3(1.),.14*corner+.12*pulse)*1.48,line*weight*.89);
    }
  }
  if(cursorPad.w>.5 && abs(shelf-cursorPad.y)<.04) {
    float radius=abs(length(p-cursorPad.xz)-.466);
    float ring=1.-smoothstep(.033-aa,.049+aa,radius);
    GUIDE_STROKE(ring);
    lit+=cursorHue*(1.-smoothstep(.03,.121,radius))*.23;
    lit=mix(lit,cursorHue*1.14,.77*ring);
  }
}
`;function Vt(e,t=!1,n=!1){Object.assign(e.uniforms,{grid:kt,harvestField:dt,harvestStyle:mt,harvestClock:ht,harvestVisible:ft,...We,siteCorners:{value:Nt.texture},siteVisible:Nt.visible,siteClock:Pt,siteMint:{value:S.building},siteAmber:{value:S.queued},cursorPad:Q,cursorHue:Rt,shore:It,shoreSize:Ft,siteLost:{value:S.offline},siteDamage:{value:S.damage}}),n&&Object.assign(e.uniforms,{surveyInk:Oe,surveyShape:ke});let r=n&&!t?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=(n?Bt.replace(`codes*=step(abs(tier-shelf),vec4(.03));`,``).replace(`abs(shelf-cursorPad.y)<.04`,`abs(shelf-cursorPad.y)<.28`)+je:Bt)+e.fragmentShader.replace(r,`
      ${r}
      float shelf=${t?`rootY`:`here.y`};
      vec2 receiver=here.xz;
      ${t?`
        if(grid+harvestVisible+planVisible+siteVisible+cursorPad.w+shore.w+gateLink.z>.5) {
          vec3 ray=vViewPosition*mat3(viewMatrix);
          receiver-=ray.xz*(.923*clamp(here.y-shelf,0.,.20)/max(ray.y,.25*length(ray)));
        }
      `:``}
      if(grid+harvestVisible+planVisible>.5) {
        vec2 p=receiver;
        vec2 a=abs(fract(p-.5)-.5)/max(fwidth(p),vec2(.0001));
        float line=1.-smoothstep(.1,1.,min(a.x,a.y));
        GUIDE_STROKE(grid*line);
        diffuseColor.rgb*=1.-grid*line*(shelf==0.?.22:.14);
        if(harvestVisible>.5 || (planVisible>.5 && rangeCount==0)) {
          ${Ot}
        }
      }
    `).replace(`#include <opaque_fragment>`,`
      ${n?`paintBuildSurvey(outgoingLight, here); if(shelf>=.04)`:``}castFloorLight(outgoingLight, receiver, shelf);
      if(shelf>=-.01)paintRange(outgoingLight,receiver);
      #include <opaque_fragment>
    `),v.project?.(e)}function Ht(e,t){if(e===`hq`)return{x:oe,z:oe};if(p(e))return ve(e,t);if(e===`heliport`)return pe(t);if(m(e))return ue(t);let n=_e(e)?2:1;return{x:n,z:n}}var Ut=[new Map,new Map];function $(e,t=0){let n=Ut[t%2],r=n.get(e);return r||(r=Ht(e,t),n.set(e,r)),r}function Wt(e){let t=$(e);return e===`hq`?1.26:.7+.06*(Math.max(t.x,t.z)-1)}var Gt=8,Kt=class{lost=new Map;lastId=0;matrix=new u;fade=new a;mesh;ownHqRuin;constructor(e,n=!1){this.ownHqRuin=n;let r=new re({transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}),i=this.mesh=new ne(new d(2,2).rotateX(-Math.PI/2),r,f.cols*f.rows);i.setColorAt(0,this.fade.setScalar(0)),i.instanceColor.setUsage(t),i.count=0,i.visible=i.frustumCulled=!1,i.raycast=()=>{},i.name=`Lost foundations`,i.renderOrder=2,e.add(i)}set(e,t,n,r=!1){r&&(this.lost.clear(),this.lastId=0);for(let n of t??[]){if(n.id<=this.lastId||(this.lastId=n.id,n.kind===`pipe`||this.ownHqRuin&&n.kind===`hq`))continue;let{x:t,y:r,z:i}=n,a=$(n.kind,n.rotation);this.lost.set(n.id,{x:t,y:r,z:i,halfX:a.x,halfZ:a.z,start:e-n.age+Wt(n.kind)})}let i=this.mesh;i.count=0;for(let[t,r]of this.lost){let a=e-r.start;a>=Gt||n.some(e=>{if(e.health<=0||e.motion)return!1;let t=$(e.kind,e.rotation);return Math.abs(e.x-r.x)<r.halfX+t.x&&Math.abs(e.z-r.z)<r.halfZ+t.z})?this.lost.delete(t):a<0||i.count>=i.instanceMatrix.count||(this.matrix.makeScale(r.halfX,1,r.halfZ).setPosition(r.x,r.y+.085,r.z),i.setMatrixAt(i.count,this.matrix),i.setColorAt(i.count++,this.fade.setScalar(Math.min(1,Gt-a))))}if(i.visible=i.count>0,i.visible)for(let e of[i.instanceMatrix,i.instanceColor])e.clearUpdateRanges(),e.addUpdateRange(0,i.count*e.itemSize),e.needsUpdate=!0}};export{Ve as A,ot as C,Pe as D,Fe as E,De as M,Ae as N,Ne as O,v as P,at as S,tt as T,ut as _,zt as a,Je as b,At as c,pt as d,Et as f,Qe as g,Tt as h,kt as i,Re as j,S as k,Pt as l,gt as m,Wt as n,Lt as o,wt as p,$ as r,Vt as s,Kt as t,Nt as u,rt as v,et as w,Ge as x,st as y};