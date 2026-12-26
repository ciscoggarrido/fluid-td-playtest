//# allFunctionsCalledOnLoad
import{Dt as e,Lt as t,U as n,ar as r,ft as i,io as a,ir as o,j as s,jr as c,no as l,qi as u,ro as d,rr as f,sn as p,ta as m}from"./three.core-DYovrwfO.js";import{f as h}from"./surface-DIIcvSqb.js";import{i as g}from"./headquarters-DyTqumYw.js";import{d as _}from"./solid-index-C_HYPHg9.js";import{Ft as v,It as y,at as b,vt as ee}from"./tuning-COBbRFf0.js";import{D as te,G as x,R as ne,U as re,W as ie,X as S,Z as ae,at as oe,c as C,d as w,h as se,i as T,j as ce,l as E,n as D,r as O}from"./coverage-BcehAcXw.js";import{O as le,_ as ue,c as de,j as fe,m as pe}from"./camps-Cxr7NIRy.js";import{u as me}from"./blight-DnElejTZ.js";import{c as k,s as he,u as ge}from"./variant-network-Dne0fll4.js";import{M as _e,N as A,S as ve,a as ye,b as be,c as xe,d as Se,j as Ce,l as we,n as Te,o as Ee,s as De,u as Oe,y as ke}from"./room-DTU8lbUC.js";var Ae=!!ee.sculpt?.voxels,j=new Float64Array(D).fill(1/0),je=new Uint8Array(D);function Me(e){if(j[e]===1/0){let t=E(e),n=w(e);j[e]=se(`turret`,t,n)?.base??NaN,je[e]=_(t,n)===void 0?0:1}return j[e]}var Ne=1,Pe=2,M=3,Fe=class{tiles;known=new Uint8Array(D);all;kind;rotation;offX;offZ;cols;rows;constructor(e,t){this.kind=e,this.rotation=t;let n=S(e),r=he(e,t),i=x(e);this.offX=i||n&&t%2==1||r&&r.w%2==0?1:0,this.offZ=i||n&&t%2==0||r&&r.d%2==0?1:0;let a=Math.floor(O/2)*T+Math.floor(T/2),o=E(a),s=w(a),c=re(e,o-this.offX,s-this.offZ,t),l=c.map(e=>Math.round((e.x-o)/2)),u=c.map(e=>Math.round((e.z-s)/2));this.tiles=c.map((e,t)=>u[t]*T+l[t]),this.cols=[Math.min(...l),Math.max(...l)],this.rows=[Math.min(...u),Math.max(...u)],this.raised()}at(e){return this.known[e]||(this.known[e]=this.look(e))}everywhere(){if(!this.all){let e=[];for(let t=0;t<D;t++)this.at(t)!==M&&e.push(t);this.all=Int32Array.from(e)}return this.all}inside(e){let{x:t,z:n}=e,r=e.radius*2,i=[],a=Math.max(0,Math.floor((t-r)/2)),o=Math.min(T-1,Math.floor((t+r)/2)),s=Math.max(0,Math.floor((n-r)/2)),c=Math.min(O-1,Math.floor((n+r)/2));for(let t=s;t<=c;t++)e:for(let n=t*T+a;n<=t*T+o;n++)if(this.known[n]!==M){for(let t of this.tiles)if(!ie(e,E(n+t),w(n+t)))continue e;this.at(n)!==M&&i.push(n)}return i}forget(e){this.all=void 0;for(let{col:t,row:n}of e)for(let e of this.tiles)for(let r=n-1;r<=n+1;r++)for(let n=t-1;n<=t+1;n++)this.known[r*T+n-e]=0;this.raised()}raised(){for(let{col:e,row:t}of v())for(let n of this.tiles){let r=t*T+e-n;r>=0&&r<D&&(this.known[r]=this.ask(r))}}look(e){let t=e%T,n=Math.floor(e/T),{tiles:r,cols:i,rows:a,kind:o,rotation:s}=this;if(t+i[0]<0||t+i[1]>=T||n+a[0]<0||n+a[1]>=O)return M;if(!Ae)return this.ask(e);let c=E(e)-this.offX,l=w(e)-this.offZ,u=r.length===1,d=NaN,f=!1;for(let t of r){let n=Me(e+t);if(je[e+t]&&!u)f=!0;else if(n!==n||d===d&&n!==d)return M;else d=n}return f||!u&&_(c,l)!==void 0?this.ask(e):te(o,c,l,s)?Ne:M}ask(e){let t=se(this.kind,E(e)-this.offX,w(e)-this.offZ,this.rotation);return t?t.high-t.low>.045?Pe:Ne:M}},N=new Map,P=y,F=v();function I(e,t){if(P!==y){P=y;let e=[...F,...F=v()];for(let{col:t,row:n}of e)j[n*T+t]=1/0;for(let t of N.values())t.forget(e)}let n=e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||S(e)||k(e)?t%2:0,r=e+`:`+n,i=N.get(r);return i||N.set(r,i=new Fe(e,n)),i}function Ie({depth:e,w:t,spacing:n}){let r=new Int8Array(D).fill(-1),i=Int32Array.from({length:t},(e,t)=>Math.floor((t+.5)*n/2));for(let a=0,o=0;o<e.length;a++){let s=Math.floor((a+.5)*n/2)*T;for(let n=0;n<t;n++,o++)e[o]>0&&(r[s+i[n]]=0)}for(let e=0,t=0;e<O;e++)for(let n=0;n<T;n++,t++)if(!r[t])for(let t=Math.max(0,e-1);t<=Math.min(O-1,e+1);t++)for(let e=Math.max(0,n-1);e<=Math.min(T-1,n+1);e++)r[t*T+e]===-1&&(r[t*T+e]=2);for(let e=0;e<D;e++)r[e]===2&&(r[e]=0);return r}function Le(e,t,n,r,i,a=new Int8Array(D)){let o=I(e,t),{tiles:s}=o,c=new Uint8Array(D);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<T*2&&t.z<O*2&&(c[C(t.x,t.z)]=1);for(let{x:e,z:t}of le())for(let n=-2;n<=2;n+=2)for(let r=-2;r<=2;r+=2){let i=C(e+r,t+n);fe(E(i),w(i),.94)&&(c[i]=1)}let l=ue();e===`uplink`&&c.fill(1);for(let t of l){let n=(e,t,n)=>{for(let r=-t;r<=t;r+=2)for(let i=-t;i<=t;i+=2)c[C(e.x+i,e.z+r)]=n};for(let e of t.homes)for(let t of pe(e))n(t,0,1);for(let r of t.pads)e===`uplink`?!t.lost&&r.uplink===null&&n(r,1,0):n(r,1,1)}for(let{x:e,z:t}of de())c[C(e,t)]=1;if(e===`alternator`){let e=ce().filter(e=>!c[C(e.x+1,e.z+1)]);c.fill(1);for(let t of e)for(let e of[-1,1])for(let n of[-1,1])c[C(t.x+e,t.z+n)]=0}else for(let e of ne())c[C(e.x,e.z)]=1;let u=new Uint8Array(D),d=0,f=0;e:for(let e of i&&i.progress<1?o.inside(i):o.everywhere()){for(let t of s){let n=e+t;if(c[n]||(a[n]||=r(E(n),w(n))?1:-1)===1)continue e}let t=o.at(e);u[e]=t,d++,t===Pe&&f++}return{field:u,available:d,leveling:f,dots:x(e)||e===`heliport`||S(e)||k(e)}}var L=0,Re={step(){if(!Ae)return!1;let e=performance.now()+1.5,t=I(`turret`,0);do for(let e=Math.min(D,L+32);L<e;)t.at(L++);while(L<D&&performance.now()<e);return L<D}},R={value:0},z={value:new l};function ze(e,t,n=0){let r=t?he(t,n):null;R.value=e?r?r.w%2?r.d%2?2:4:r.d%2?5:3:e.dots?t===`heliport`?2:S(t??``)?4+n%2:3:1:0;let i=R.value;z.value.set(i===3||i===5?.5:0,i===3||i===4?.5:0),e&&Ce(e.field)}var Be=`
uniform float surveyShape;
uniform vec2 surveySeam;
void paintBuildSurvey(inout vec3 lit, vec3 world, vec2 wide){
  vec2 p=world.xz, at=p+surveySeam, tile=floor(at);
  const vec2 last=vec2(${T-1}.,${O-1}.);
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
`,B={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},Ve=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:me(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=B.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=B.starved),this.offline||this.dry){let n=this.offline?B.offline:B.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=B.paused:t&&(e.z=B.paused):e.x=B.paused),!e.x&&this.waiting&&(e.x=B.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},V={queued:new n(`#ffc367`),building:new n(`#71f6e1`),powered:new n(`#5ed3b3`),offline:new n(`#abc5e2`),damage:new n(`#ff866a`),starved:new n(`#e3e9f1`)},He=new n(`#fff4bf`);function Ue(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var H=new c(1,1),We=`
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
`,Ge=`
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
    vec3 hue=glyph==${B.starved}.?vec3(.78,.84,.94):
             glyph==${B.offline}.?vec3(.38,.65,1.):
             glyph==${B.dry}.?vec3(.08,.74,.85):vec3(1.,.60,.13);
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
    if(glyph==${B.waiting}.) {
      // The unfilled arcs and three dots are still legible with motion off.
      accent=.11+.89*soft(.134-abs(fract(arc*4.+.5)-.5),aa);
      vec2 dotAt=vec2(abs(p.x)-.132,p.y);
      icon=soft(min(r,length(dotAt))-.044-.008*wide,aa);
    }else if(glyph==${B.paused}.){
      icon=stroke(vec2(abs(p.x),p.y),vec2(.079,-.102),vec2(.079,.102),.046,aa);
    }else if(glyph==${B.dry}.){
      // An empty water feed can still have power. Draw a hollow drop.
      vec2 q=p+vec2(0.,.062);
      float drop=q.y<.065?length(q)-.136:.88*abs(q.x)+.48*q.y-.137;
      icon=soft(abs(drop)-.035,aa);
    }else if(glyph==${B.offline}.){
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
`;function Ke(e){let t={signs:{value:new d},lift:{value:0},raised:{value:0},delivered:{value:0}},n=new r(H,new m({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:We,fragmentShader:Ge}));return A.reserve?.(n.material),n.visible=!1,n.frustumCulled=!1,n.renderOrder=3,{badge:n,meter:t,height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new Ve}}var qe={place:V.queued,ready:V.building,damage:V.damage,offline:V.offline,loss:V.damage},Je=new u(.68,1.14,40);function Ye(e){let t=new m({uniforms:{tint:{value:qe[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),n=new r(Je,t);return n.rotation.x=-Math.PI*.5,n}var Xe=1.7,U=(e=Xe)=>`{vec4 near=projectionMatrix*vec4(mvPosition.xyz*(1.-${e.toFixed(2)}/length(mvPosition.xyz)),1.);gl_Position.z=near.z/near.w*gl_Position.w;}`,Ze=U(),Qe=new c(1,1).rotateX(-Math.PI/2);function $e(){return new m({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 at;
      varying vec3 hue;
      void main(){
        at=uv*2.-1.;
        hue=vec3(1.);
        #ifdef USE_INSTANCING_COLOR
          hue=instanceColor;
        #endif
        vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        ${Ze}
      }
    `,fragmentShader:`
      varying vec2 at;
      varying vec3 hue;
      void main(){
        float d=length(at), aa=clamp(fwidth(d),.02,.2);
        float core=1.-smoothstep(.20-aa,.20+aa,d), glow=1.-smoothstep(0.,1.,d);
        gl_FragColor=vec4(mix(hue,mix(hue,vec3(1.5),.45),core),max(core,.62*glow*glow));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}var et={good:`#a1ffe7`,warn:`#ffc669`,bad:`#ff806f`,water:`#5fe0ff`,holo:`#a98bff`},W={good:{hue:_e.reach,edge:[.62,1.66,1.16]},warn:{hue:[1.5,.8,.16],edge:[1.72,1.3,.62]},bad:{hue:_e.coral,edge:[1.7,.62,.48]},water:{hue:[.12,.92,1.42],edge:[.62,1.42,1.7]},holo:{hue:[.52,.34,1.36],edge:[1.1,.86,1.86]}},tt=e=>Object.keys(et).find(t=>et[t]===e)??`good`,nt=`
  varying vec3 facing, seen;
  void main(){
    vec4 at=vec4(position,1.);
    vec3 way=normal;
    #ifdef USE_INSTANCING
      at=instanceMatrix*at;
      way=mat3(instanceMatrix)*way;
    #endif
    vec4 mvPosition=modelViewMatrix*at;
    facing=normalMatrix*way;
    seen=mvPosition.xyz;
    gl_Position=projectionMatrix*mvPosition;
    // The grass stands where a building would press it down: its foot shows all the same.
    ${U(1)}
  }
`,rt=class extends m{constructor(e=`good`){super({uniforms:{hue:{value:new d},edge:{value:new d}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:nt,fragmentShader:`
        uniform vec3 hue, edge;
        varying vec3 facing, seen;
        void main(){
          vec3 n=normalize(facing), eye=normalize(-seen);
          float turned=1.-abs(dot(n,eye)), up=dot(n,viewMatrix[1].xyz)*.5+.5;
          // Where a face turns away the light gathers, as at a range's rim. The top is brighter than the sides.
          float rim=turned*turned*(1.6-.6*turned);
          vec3 body=hue*mix(.16,.86,up*up);
          gl_FragColor=vec4(mix(body,edge,min(1.,.95*rim)),mix(.68,.97,rim));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),this.name=`Placement ghost`,this.tone=e}set tone(e){let{hue:t,edge:n}=W[e];this.uniforms.hue.value.fromArray(t),this.uniforms.edge.value.fromArray(n)}},G=new m({name:`Placement ghost, depth`,colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:nt,fragmentShader:`void main(){gl_FragColor=vec4(0.);}`});function it(e,t){let n=[];e.traverse(e=>{e instanceof r&&n.push(e)});for(let e of n){e.material=t,e.castShadow=e.receiveShadow=!1,e.renderOrder=2;let n;if(e instanceof p){let t=n=new p(e.geometry,G,0);t.instanceMatrix=e.instanceMatrix,t.count=e.count,t.frustumCulled=e.frustumCulled}else n=new r(e.geometry,G);Object.defineProperty(n,"geometry",{get:()=>e.geometry}),n.renderOrder=1,n.raycast=()=>{},e.add(n)}}function at(e){e.updateWorldMatrix(!0,!0);let n=e.matrixWorld.clone().invert(),i=new o,a=new o,c=new f,l=new d,u=[],m=[],h=[],g=(e,t)=>{let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),i=u.length/3;if(!n||!r)return;c.getNormalMatrix(t);for(let e=0;e<n.count;e++)u.push(...l.fromBufferAttribute(n,e).applyMatrix4(t).toArray()),m.push(...l.fromBufferAttribute(r,e).applyMatrix3(c).normalize().toArray());let a=e.index?.count??n.count,o=e.drawRange.start,s=Math.min(a,o+e.drawRange.count),d=t.determinant()<0;for(let t=o;t+2<s;t+=3)for(let n of d?[0,2,1]:[0,1,2])h.push(i+(e.index?e.index.getX(t+n):t+n))},_=t=>{if(!(t!==e&&!t.visible||t instanceof r&&t.material===G)){if(t instanceof r){if(i.multiplyMatrices(n,t.matrixWorld),t instanceof p)for(let e=0;e<t.count;e++)t.getMatrixAt(e,a),g(t.geometry,a.premultiply(i));else g(t.geometry,i)}t.children.forEach(_)}};_(e);let v=new s;return v.setAttribute(`position`,new t(u,3)),v.setAttribute(`normal`,new t(m,3)),v.setIndex(h),v}var K={value:1},ot={value:0},st=e=>{K.value=+e},q=b.cols+1,J=b.rows+1;function ct(){let e=new Uint8Array(q*J*4),t=new Uint8Array(e.length),n=new i(e,q,J);n.generateMipmaps=!1,n.needsUpdate=!0;let r={value:0},a=!1;function o({x:e,y:n,z:r},i){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=b.cols||s<0||s>=b.rows||n<0)return;let c=4*(s*q+o),l=i===`damage`?64:i===`offline`?32:i===`building`?128:0,u=1+Math.round(n/(2*h))+l;t[c]=t[c+4+1]=t[c+q*4+2]=t[c+(q+1)*4+3]=u,a=!0}function s(){if(a||r.value){r.value=Number(a);for(let r=0;r<e.length;r++)if(e[r]!==t[r]){e.set(t),n.needsUpdate=!0;break}t.fill(0),a=!1}}return{texture:n,visible:r,stamp:o,finish:s}}var Y=ct(),lt={value:0},ut={value:1},X={value:new a(0,0,0,0)};function dt(e,t=[]){let n=0,r=ut.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3||r===6){let t=r/3*2,a=Math.floor((i.x-e.x)/t)+3,o=Math.floor((i.z-e.z)/t)+3,s=o===-1?a:o===6?6+a:a===-1?12+o:18+o;n|=1<<s;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?X.value.set(e.x/2,e.y/2,e.z/2,n):X.value.w=0,n}var Z={value:new a},ft={value:new d(.5,.5,.42)},pt={value:new d},mt={value:new d};function ht(e,t,n,r=!1){if(!e||!t){Z.value.w=0;return}let{hue:i,edge:a}=W[tt(t)],o=n?n.x/2:.5,s=n?n.z/2:.5;Z.value.set(e.x/2,e.y/2,e.z/2,r?.6:1),ft.value.set(o,s,Math.min(.42,.6*Math.min(o,s)+.12)),pt.value.fromArray(i),mt.value.fromArray(a)}var gt=e=>`
${be}
${ke}
uniform float grid, lensFloorGrid;
${we}
uniform sampler2D siteCorners;
uniform float siteVisible, siteClock;
uniform vec4 cursorPad, shore;
uniform float shoreSize;
uniform vec3 cursorHalf, cursorHue, cursorEdge, siteMint, siteAmber, siteLost, siteDamage;

// Soft brackets on the pads round a spring.
void lightPads(inout vec3 lit, vec2 p, float shelf, float aa){
  vec2 v=p-shore.xz, a=abs(v), side=step(vec2(shoreSize),a), cell=floor(v/max(1.,shoreSize/3.))+min(shoreSize,3.);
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
  vec4 codes=floor(textureLod(siteCorners,(k+.5)/vec2(${q}.,${J}.),0.)*255.+.5);
  ${e?``:`// Reject a different shelf, even a blade overlapping a lower ledge.
  codes*=step(abs((mod(codes,16.)-1.)*${h}-shelf),vec4(.03));`}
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
// Under a building in hand: one fine bright edge round its foot and a soft fill that gathers toward it, as in the ranges.
void lightPointer(inout vec3 lit, vec2 p, float shelf, float aa){
  vec2 q=abs(p-cursorPad.xz)-cursorHalf.xy+cursorHalf.z;
  float dist=cursorHalf.z-length(max(q,0.))-min(max(q.x,q.y),0.);
  // Off the line, inside, the light round it and the light in from it.
  vec4 soft=smoothstep(vec4(.022-aa*.4,-aa,-.42,0.),vec4(.042+aa*1.4,aa,0.,.7),vec4(abs(dist),dist,dist,dist));
  float on=1.-step(${e?`.28`:`.04`},abs(shelf-cursorPad.y));
  float line=on*(1.-soft.x)*cursorPad.w, halo=on*soft.z*soft.z*(1.-soft.y)*cursorPad.w, fill=on*soft.y*(.10+.34*(1.-soft.w)*(1.-soft.w));
  GUIDE_STROKE(line);
  lit=mix(lit,cursorHue,fill);
  lit+=cursorHue*halo*.24;
  lit=mix(lit,mix(cursorHue,cursorEdge,.55),.9*line);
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
`;function _t(e,t=!1,n=!1){Object.assign(e.uniforms,{grid:K,lensFloorGrid:ot,harvestField:xe,harvestStyle:Oe,harvestClock:De,harvestVisible:Se,claimLook:ye,claimShine:Ee,...ve,siteCorners:{value:Y.texture},siteVisible:Y.visible,siteClock:lt,siteMint:{value:V.building},siteAmber:{value:V.queued},cursorPad:Z,cursorHalf:ft,cursorHue:pt,cursorEdge:mt,shore:X,shoreSize:ut,siteLost:{value:V.offline},siteDamage:{value:V.damage}}),n&&Object.assign(e.uniforms,{surveyShape:R,surveySeam:z});let r=n&&!t?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=gt(n)+(n?Be:``)+e.fragmentShader.replace(r,`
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
        if(claimLook.x>0.)paintClaim(outgoingLight, receiver, clamp(max(length(receiverX),length(receiverY))*.55,.009,.095), step(-.01,shelf));
        paintRange(outgoingLight, receiver, receiverX, receiverY, step(-.01,shelf));
      }
      #include <opaque_fragment>
    `),A.project?.(e)}function vt(e,t){if(e===`hq`)return{x:g,z:g};if(k(e))return ge(e,t);if(e===`heliport`)return oe(t);if(S(e))return ae(t);let n=x(e)?2:1;return{x:n,z:n}}var yt=[new Map,new Map];function Q(e,t=0){let n=yt[t%2],r=n.get(e);return r||(r=vt(e,t),n.set(e,r)),r}function bt(e){let t=Q(e);return e===`hq`?1.26:.7+.06*(Math.max(t.x,t.z)-1)}var $=8,xt=class{lost=new Map;lastId=0;matrix=new o;fade=new n;mesh;ownHqRuin;constructor(t,n=!1){this.ownHqRuin=n;let r=new m({transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}),i=this.mesh=new p(new c(2,2).rotateX(-Math.PI/2),r,32);i.setColorAt(0,this.fade.setScalar(0)),i.instanceMatrix.setUsage(e),i.instanceColor.setUsage(e),i.count=0,i.visible=i.frustumCulled=!1,i.raycast=()=>{},i.name=`Lost foundations`,i.renderOrder=2,t.add(i)}set(e,t,n,r=!1){r&&(this.lost.clear(),this.lastId=0);for(let n of t??[]){if(n.id<=this.lastId||(this.lastId=n.id,n.kind===`pipe`||this.ownHqRuin&&n.kind===`hq`))continue;let{x:t,y:r,z:i}=n,a=Q(n.kind,n.rotation);this.lost.set(n.id,{x:t,y:r,z:i,halfX:a.x,halfZ:a.z,start:e-n.age+bt(n.kind)})}let i=this.mesh;i.count=0;for(let[t,r]of this.lost){let a=e-r.start;a>=$||n.some(e=>{if(e.health<=0||e.motion)return!1;let t=Q(e.kind,e.rotation);return Math.abs(e.x-r.x)<r.halfX+t.x&&Math.abs(e.z-r.z)<r.halfZ+t.z})?this.lost.delete(t):a<0||(this.matrix.makeScale(r.halfX,1,r.halfZ).setPosition(r.x,r.y+.085,r.z),Te(i),i.setMatrixAt(i.count,this.matrix),i.setColorAt(i.count++,this.fade.setScalar(Math.min(1,$-a))))}if(i.visible=i.count>0,i.visible)for(let e of[i.instanceMatrix,i.instanceColor])e.clearUpdateRanges(),e.addUpdateRange(0,i.count*e.itemSize),e.needsUpdate=!0}};export{Ie as A,He as C,Le as D,Ke as E,Re as O,Ue as S,Ye as T,it as _,ot as a,Ze as b,_t as c,Y as d,rt as f,tt as g,at as h,K as i,ze as k,st as l,W as m,bt as n,ht as o,G as p,Q as r,dt as s,xt as t,lt as u,$e as v,V as w,H as x,Qe as y};