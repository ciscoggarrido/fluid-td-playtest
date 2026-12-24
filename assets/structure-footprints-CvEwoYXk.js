//# allFunctionsCalledOnLoad
import{Dt as e,U as t,ar as n,ft as r,io as i,ir as a,jr as o,no as s,qi as c,ro as l,sn as u,ta as d}from"./three.core-DYovrwfO.js";import{f}from"./surface-Ejy_l9LR.js";import{i as p}from"./headquarters-CTFghMrd.js";import{s as m}from"./island-contact-BoaF1ucH.js";import{D as h,O as g,d as ee,t as _}from"./world-xCQkh9Uv.js";import{$ as v,D as te,Q as ne,R as re,U as ie,Z as ae,at as oe,b as y,c as b,d as x,i as S,j as se,l as C,lt as w,n as T,nt as ce,r as E,rt as D,ut as le,vt as ue}from"./coverage-1-JxYcQ3.js";import{p as de,s as fe,u as pe}from"./camps-C4FiSP3W.js";import{m as me}from"./network-CJ4GpYj1.js";import{D as he,_ as ge,a as _e,c as ve,g as ye,k as O,l as be,n as xe,o as Se,s as Ce,y as we}from"./room-DAz0ZJeI.js";var k=!!ee.sculpt?.voxels,A=new Float64Array(T).fill(1/0),j=new Uint8Array(T);function Te(e){if(A[e]===1/0){let t=C(e),n=x(e);A[e]=y(`turret`,t,n)?.base??NaN,j[e]=m(t,n)===void 0?0:1}return A[e]}var M=1,N=2,P=3,Ee=class{tiles;known=new Uint8Array(T);all;kind;rotation;offX;offZ;cols;rows;constructor(e,t){this.kind=e,this.rotation=t;let n=w(e),r=ce(e,t),i=v(e);this.offX=i||n&&t%2==1||r&&r.w%2==0?1:0,this.offZ=i||n&&t%2==0||r&&r.d%2==0?1:0;let a=Math.floor(E/2)*S+Math.floor(S/2),o=C(a),s=x(a),c=ae(e,o-this.offX,s-this.offZ,t),l=c.map(e=>Math.round((e.x-o)/2)),u=c.map(e=>Math.round((e.z-s)/2));this.tiles=c.map((e,t)=>u[t]*S+l[t]),this.cols=[Math.min(...l),Math.max(...l)],this.rows=[Math.min(...u),Math.max(...u)],this.raised()}at(e){return this.known[e]||(this.known[e]=this.look(e))}everywhere(){if(!this.all){let e=[];for(let t=0;t<T;t++)this.at(t)!==P&&e.push(t);this.all=Int32Array.from(e)}return this.all}inside(e){let{x:t,z:n}=e,r=e.radius*2,i=[],a=Math.max(0,Math.floor((t-r)/2)),o=Math.min(S-1,Math.floor((t+r)/2)),s=Math.max(0,Math.floor((n-r)/2)),c=Math.min(E-1,Math.floor((n+r)/2));for(let t=s;t<=c;t++)e:for(let n=t*S+a;n<=t*S+o;n++)if(this.known[n]!==P){for(let t of this.tiles)if(!ne(e,C(n+t),x(n+t)))continue e;this.at(n)!==P&&i.push(n)}return i}forget(e){this.all=void 0;for(let{col:t,row:n}of e)for(let e of this.tiles)for(let r=n-1;r<=n+1;r++)for(let n=t-1;n<=t+1;n++)this.known[r*S+n-e]=0;this.raised()}raised(){for(let{col:e,row:t}of h())for(let n of this.tiles){let r=t*S+e-n;r>=0&&r<T&&(this.known[r]=this.ask(r))}}look(e){let t=e%S,n=Math.floor(e/S),{tiles:r,cols:i,rows:a,kind:o,rotation:s}=this;if(t+i[0]<0||t+i[1]>=S||n+a[0]<0||n+a[1]>=E)return P;if(!k)return this.ask(e);let c=C(e)-this.offX,l=x(e)-this.offZ,u=r.length===1,d=NaN,f=!1;for(let t of r){let n=Te(e+t);if(j[e+t]&&!u)f=!0;else if(n!==n||d===d&&n!==d)return P;else d=n}return f||!u&&m(c,l)!==void 0?this.ask(e):te(o,c,l,s)?M:P}ask(e){let t=y(this.kind,C(e)-this.offX,x(e)-this.offZ,this.rotation);return t?t.high-t.low>.045?N:M:P}},F=new Map,I=g,L=h();function R(e,t){if(I!==g){I=g;let e=[...L,...L=h()];for(let{col:t,row:n}of e)A[n*S+t]=1/0;for(let t of F.values())t.forget(e)}let n=e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||w(e)||D(e)?t%2:0,r=e+`:`+n,i=F.get(r);return i||F.set(r,i=new Ee(e,n)),i}function De({depth:e,w:t,spacing:n}){let r=new Int8Array(T).fill(-1),i=Int32Array.from({length:t},(e,t)=>Math.floor((t+.5)*n/2));for(let a=0,o=0;o<e.length;a++){let s=Math.floor((a+.5)*n/2)*S;for(let n=0;n<t;n++,o++)e[o]>0&&(r[s+i[n]]=0)}for(let e=0,t=0;e<E;e++)for(let n=0;n<S;n++,t++)if(!r[t])for(let t=Math.max(0,e-1);t<=Math.min(E-1,e+1);t++)for(let e=Math.max(0,n-1);e<=Math.min(S-1,n+1);e++)r[t*S+e]===-1&&(r[t*S+e]=2);for(let e=0;e<T;e++)r[e]===2&&(r[e]=0);return r}function Oe(e,t,n,r,i,a=new Int8Array(T)){let o=R(e,t),{tiles:s}=o,c=new Uint8Array(T);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<S*2&&t.z<E*2&&(c[b(t.x,t.z)]=1);for(let{x:e,z:t}of pe())for(let n=-2;n<=2;n+=2)for(let r=-2;r<=2;r+=2){let i=b(e+r,t+n);de(C(i),x(i),.94)&&(c[i]=1)}let l=ie();e===`uplink`&&c.fill(1);for(let t of l){let n=(e,t,n)=>{for(let r=-t;r<=t;r+=2)for(let i=-t;i<=t;i+=2)c[b(e.x+i,e.z+r)]=n};for(let e of t.homes)n(e,0,1);for(let r of t.pads)e===`uplink`?!t.lost&&r.uplink===null&&n(r,1,0):n(r,1,1)}for(let{x:e,z:t}of fe())c[b(e,t)]=1;if(e===`alternator`){let e=se().filter(e=>!c[b(e.x+1,e.z+1)]);c.fill(1);for(let t of e)for(let e of[-1,1])for(let n of[-1,1])c[b(t.x+e,t.z+n)]=0}else for(let e of re())c[b(e.x,e.z)]=1;let u=new Uint8Array(T),d=0,f=0;e:for(let e of i&&i.progress<1?o.inside(i):o.everywhere()){for(let t of s){let n=e+t;if(c[n]||(a[n]||=r(C(n),x(n))?1:-1)===1)continue e}let t=o.at(e);u[e]=t,d++,t===N&&f++}return{field:u,available:d,leveling:f,dots:v(e)||e===`heliport`||w(e)||D(e)}}var z=0,ke={step(){if(!k)return!1;let e=performance.now()+1.5,t=R(`turret`,0);do for(let e=Math.min(T,z+32);z<e;)t.at(z++);while(z<T&&performance.now()<e);return z<T}},B={value:0},V={value:new s};function Ae(e,t,n=0){let r=t?ce(t,n):null;B.value=e?r?r.w%2?r.d%2?2:4:r.d%2?5:3:e.dots?t===`heliport`?2:w(t??``)?4+n%2:3:1:0;let i=B.value;V.value.set(i===3||i===5?.5:0,i===3||i===4?.5:0),e&&he(e.field)}var je=`
uniform float surveyShape;
uniform vec2 surveySeam;
void paintBuildSurvey(inout vec3 lit, vec3 world, vec2 wide){
  vec2 p=world.xz, at=p+surveySeam, tile=floor(at);
  const vec2 last=vec2(${S-1}.,${E-1}.);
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
`,H={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},Me=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:me(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=H.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=H.starved),this.offline||this.dry){let n=this.offline?H.offline:H.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=H.paused:t&&(e.z=H.paused):e.x=H.paused),!e.x&&this.waiting&&(e.x=H.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},U={queued:new t(`#ffc367`),building:new t(`#71f6e1`),powered:new t(`#5ed3b3`),offline:new t(`#abc5e2`),damage:new t(`#ff866a`),starved:new t(`#e3e9f1`)},Ne=new t(`#fff4bf`);function Pe(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var W=new o(1,1),Fe=`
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
`,Ie=`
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
    vec3 hue=glyph==${H.starved}.?vec3(.78,.84,.94):
             glyph==${H.offline}.?vec3(.38,.65,1.):
             glyph==${H.dry}.?vec3(.08,.74,.85):vec3(1.,.60,.13);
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
    if(glyph==${H.waiting}.) {
      // The unfilled arcs and three dots are still legible with motion off.
      accent=.11+.89*soft(.134-abs(fract(arc*4.+.5)-.5),aa);
      vec2 dotAt=vec2(abs(p.x)-.132,p.y);
      icon=soft(min(r,length(dotAt))-.044-.008*wide,aa);
    }else if(glyph==${H.paused}.){
      icon=stroke(vec2(abs(p.x),p.y),vec2(.079,-.102),vec2(.079,.102),.046,aa);
    }else if(glyph==${H.dry}.){
      // An empty water feed can still have power. Draw a hollow drop.
      vec2 q=p+vec2(0.,.062);
      float drop=q.y<.065?length(q)-.136:.88*abs(q.x)+.48*q.y-.137;
      icon=soft(abs(drop)-.035,aa);
    }else if(glyph==${H.offline}.){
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
`;function Le(e){let t={signs:{value:new l},lift:{value:0},raised:{value:0},delivered:{value:0}},r=new n(W,new d({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:Fe,fragmentShader:Ie}));return O.reserve?.(r.material),r.visible=!1,r.frustumCulled=!1,r.renderOrder=3,{badge:r,meter:t,height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new Me}}var Re={place:U.queued,ready:U.building,damage:U.damage,offline:U.offline,loss:U.damage},ze=new c(.68,1.14,40);function Be(e){let t=new d({uniforms:{tint:{value:Re[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),r=new n(ze,t);return r.rotation.x=-Math.PI*.5,r}var G={value:1},Ve={value:0},He=e=>{G.value=+e},K=_.cols+1,q=_.rows+1;function Ue(){let e=new Uint8Array(K*q*4),t=new Uint8Array(e.length),n=new r(e,K,q);n.generateMipmaps=!1,n.needsUpdate=!0;let i={value:0},a=!1;function o({x:e,y:n,z:r},i){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=_.cols||s<0||s>=_.rows||n<0)return;let c=4*(s*K+o),l=i===`damage`?64:i===`offline`?32:i===`building`?128:0,u=1+Math.round(n/(2*f))+l;t[c]=t[c+4+1]=t[c+K*4+2]=t[c+(K+1)*4+3]=u,a=!0}function s(){if(a||i.value){i.value=Number(a);for(let r=0;r<e.length;r++)if(e[r]!==t[r]){e.set(t),n.needsUpdate=!0;break}t.fill(0),a=!1}}return{texture:n,visible:i,stamp:o,finish:s}}var J=Ue(),We={value:0},Ge={value:1},Y={value:new i(0,0,0,0)};function Ke(e,t=[]){let n=0,r=Ge.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3){let t=Math.floor((i.x-e.x)/2)+r,a=Math.floor((i.z-e.z)/2)+r,o=a===-1?t:a===6?6+t:t===-1?12+a:18+a;n|=1<<o;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?Y.value.set(e.x/2,e.y/2,e.z/2,n):Y.value.w=0,n}var X={value:new i},Z={value:new t};function qe(e,t){!e||!t?X.value.w=0:(X.value.set(e.x/2,e.y/2,e.z/2,1),Z.value.set(t))}var Je=e=>`
${ge}
${ye}
uniform float grid, lensFloorGrid;
${Ce}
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
  vec4 codes=floor(textureLod(siteCorners,(k+.5)/vec2(${K}.,${q}.),0.)*255.+.5);
  ${e?``:`// Reject a different shelf, even a blade overlapping a lower ledge.
  codes*=step(abs((mod(codes,16.)-1.)*${f}-shelf),vec4(.03));`}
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
`;function Ye(e,t=!1,n=!1){Object.assign(e.uniforms,{grid:G,lensFloorGrid:Ve,harvestField:Se,harvestStyle:ve,harvestClock:_e,harvestVisible:be,...we,siteCorners:{value:J.texture},siteVisible:J.visible,siteClock:We,siteMint:{value:U.building},siteAmber:{value:U.queued},cursorPad:X,cursorHue:Z,shore:Y,shoreSize:Ge,siteLost:{value:U.offline},siteDamage:{value:U.damage}}),n&&Object.assign(e.uniforms,{surveyShape:B,surveySeam:V});let r=n&&!t?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=Je(n)+(n?je:``)+e.fragmentShader.replace(r,`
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
    `),O.project?.(e)}function Xe(e,t){if(e===`hq`)return{x:p,z:p};if(D(e))return oe(e,t);if(e===`heliport`)return ue(t);if(w(e))return le(t);let n=v(e)?2:1;return{x:n,z:n}}var Ze=[new Map,new Map];function Q(e,t=0){let n=Ze[t%2],r=n.get(e);return r||(r=Xe(e,t),n.set(e,r)),r}function Qe(e){let t=Q(e);return e===`hq`?1.26:.7+.06*(Math.max(t.x,t.z)-1)}var $=8,$e=class{lost=new Map;lastId=0;matrix=new a;fade=new t;mesh;ownHqRuin;constructor(t,n=!1){this.ownHqRuin=n;let r=new d({transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}),i=this.mesh=new u(new o(2,2).rotateX(-Math.PI/2),r,32);i.setColorAt(0,this.fade.setScalar(0)),i.instanceMatrix.setUsage(e),i.instanceColor.setUsage(e),i.count=0,i.visible=i.frustumCulled=!1,i.raycast=()=>{},i.name=`Lost foundations`,i.renderOrder=2,t.add(i)}set(e,t,n,r=!1){r&&(this.lost.clear(),this.lastId=0);for(let n of t??[]){if(n.id<=this.lastId||(this.lastId=n.id,n.kind===`pipe`||this.ownHqRuin&&n.kind===`hq`))continue;let{x:t,y:r,z:i}=n,a=Q(n.kind,n.rotation);this.lost.set(n.id,{x:t,y:r,z:i,halfX:a.x,halfZ:a.z,start:e-n.age+Qe(n.kind)})}let i=this.mesh;i.count=0;for(let[t,r]of this.lost){let a=e-r.start;a>=$||n.some(e=>{if(e.health<=0||e.motion)return!1;let t=Q(e.kind,e.rotation);return Math.abs(e.x-r.x)<r.halfX+t.x&&Math.abs(e.z-r.z)<r.halfZ+t.z})?this.lost.delete(t):a<0||(this.matrix.makeScale(r.halfX,1,r.halfZ).setPosition(r.x,r.y+.085,r.z),xe(i),i.setMatrixAt(i.count,this.matrix),i.setColorAt(i.count++,this.fade.setScalar(Math.min(1,$-a))))}if(i.visible=i.count>0,i.visible)for(let e of[i.instanceMatrix,i.instanceColor])e.clearUpdateRanges(),e.addUpdateRange(0,i.count*e.itemSize),e.needsUpdate=!0}};export{Le as _,Ve as a,Ae as b,Ye as c,J as d,W as f,Be as g,U as h,G as i,He as l,Ne as m,Qe as n,qe as o,Pe as p,Q as r,Ke as s,$e as t,We as u,Oe as v,De as x,ke as y};