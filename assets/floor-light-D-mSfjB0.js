//# allFunctionsCalledOnLoad
import{A as e,_ as t,a as n,b as r,c as i,i as a,j as o,k as s,l as c,o as l,r as u,s as d,v as f}from"./coverage-view-C2bID_nQ.js";import{Lt as p,U as m,ar as h,ft as ee,io as g,ir as _,j as te,jr as ne,no as re,qi as ie,ro as v,rr as ae,sn as y,ta as b}from"./three.core-DYovrwfO.js";import{M as oe,c as se,h as ce,k as le,v as ue}from"./camps-Bo0hLfQO.js";import{D as de,G as fe,K as x,M as pe,W as me,Z as S,c as C,d as w,h as he,i as T,l as E,mt as ge,n as D,r as O,z as _e}from"./coverage-DFffjfUo.js";import{S as ve,x as ye}from"./network-BXMeSVJx.js";import{d as be}from"./solid-index-C88I5PnQ.js";import{L as k,R as A,g as xe,t as j}from"./world-C7pSp6yn.js";import{f as Se}from"./surface-BmPaMeOa.js";var M=!!xe.sculpt?.voxels,N=new Float64Array(D).fill(1/0),P=new Uint8Array(D);function Ce(e){if(N[e]===1/0){let t=E(e),n=w(e);N[e]=he(`turret`,t,n)?.base??NaN,P[e]=be(t,n)===void 0?0:1}return N[e]}var F=1,I=2,L=3,we=class{tiles;known=new Uint8Array(D);all;kind;rotation;offX;offZ;cols;rows;constructor(e,t){this.kind=e,this.rotation=t;let n=S(e),r=ye(e,t),i=x(e);this.offX=i||n&&t%2==1||r&&r.w%2==0?1:0,this.offZ=i||n&&t%2==0||r&&r.d%2==0?1:0;let a=Math.floor(O/2)*T+Math.floor(T/2),o=E(a),s=w(a),c=me(e,o-this.offX,s-this.offZ,t),l=c.map(e=>Math.round((e.x-o)/2)),u=c.map(e=>Math.round((e.z-s)/2));this.tiles=c.map((e,t)=>u[t]*T+l[t]),this.cols=[Math.min(...l),Math.max(...l)],this.rows=[Math.min(...u),Math.max(...u)],this.raised()}at(e){return this.known[e]||(this.known[e]=this.look(e))}everywhere(){if(!this.all){let e=[];for(let t=0;t<D;t++)this.at(t)!==L&&e.push(t);this.all=Int32Array.from(e)}return this.all}inside(e){let{x:t,z:n}=e,r=e.radius*2,i=[],a=Math.max(0,Math.floor((t-r)/2)),o=Math.min(T-1,Math.floor((t+r)/2)),s=Math.max(0,Math.floor((n-r)/2)),c=Math.min(O-1,Math.floor((n+r)/2));for(let t=s;t<=c;t++)e:for(let n=t*T+a;n<=t*T+o;n++)if(this.known[n]!==L){for(let t of this.tiles)if(!fe(e,E(n+t),w(n+t)))continue e;this.at(n)!==L&&i.push(n)}return i}forget(e){this.all=void 0;for(let{col:t,row:n}of e)for(let e of this.tiles)for(let r=n-1;r<=n+1;r++)for(let n=t-1;n<=t+1;n++)this.known[r*T+n-e]=0;this.raised()}raised(){for(let{col:e,row:t}of k())for(let n of this.tiles){let r=t*T+e-n;r>=0&&r<D&&(this.known[r]=this.ask(r))}}look(e){let t=e%T,n=Math.floor(e/T),{tiles:r,cols:i,rows:a,kind:o,rotation:s}=this;if(t+i[0]<0||t+i[1]>=T||n+a[0]<0||n+a[1]>=O)return L;if(!M)return this.ask(e);let c=E(e)-this.offX,l=w(e)-this.offZ,u=r.length===1,d=NaN,f=!1;for(let t of r){let n=Ce(e+t);if(P[e+t]&&!u)f=!0;else if(n!==n||d===d&&n!==d)return L;else d=n}return f||!u&&be(c,l)!==void 0?this.ask(e):de(o,c,l,s)?F:L}ask(e){let t=he(this.kind,E(e)-this.offX,w(e)-this.offZ,this.rotation);return t?t.high-t.low>.045?I:F:L}},R=new Map,z=A,B=k();function V(e,t){if(z!==A){z=A;let e=[...B,...B=k()];for(let{col:t,row:n}of e)N[n*T+t]=1/0;for(let t of R.values())t.forget(e)}let n=e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||S(e)||ve(e)?t%2:0,r=e+`:`+n,i=R.get(r);return i||R.set(r,i=new we(e,n)),i}function Te({depth:e,w:t,spacing:n}){let r=new Int8Array(D).fill(-1),i=Int32Array.from({length:t},(e,t)=>Math.floor((t+.5)*n/2));for(let a=0,o=0;o<e.length;a++){let s=Math.floor((a+.5)*n/2)*T;for(let n=0;n<t;n++,o++)e[o]>0&&(r[s+i[n]]=0)}for(let e=0,t=0;e<O;e++)for(let n=0;n<T;n++,t++)if(!r[t])for(let t=Math.max(0,e-1);t<=Math.min(O-1,e+1);t++)for(let e=Math.max(0,n-1);e<=Math.min(T-1,n+1);e++)r[t*T+e]===-1&&(r[t*T+e]=2);for(let e=0;e<D;e++)r[e]===2&&(r[e]=0);return r}function Ee(e,t,n,r,i,a=new Int8Array(D)){let o=V(e,t),{tiles:s}=o,c=new Uint8Array(D);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<T*2&&t.z<O*2&&(c[C(t.x,t.z)]=1);for(let{x:e,z:t}of le())for(let n=-2;n<=2;n+=2)for(let r=-2;r<=2;r+=2){let i=C(e+r,t+n);oe(E(i),w(i),.94)&&(c[i]=1)}let l=ue();e===`uplink`&&c.fill(1);for(let t of l){let n=(e,t,n)=>{for(let r=-t;r<=t;r+=2)for(let i=-t;i<=t;i+=2)c[C(e.x+i,e.z+r)]=n};for(let e of t.homes)for(let t of ce(e))n(t,0,1);for(let r of t.pads)e===`uplink`?!t.lost&&r.uplink===null&&n(r,1,0):n(r,1,1)}for(let{x:e,z:t}of se())c[C(e,t)]=1;if(e===`alternator`){let e=pe().filter(e=>!c[C(e.x+1,e.z+1)]);c.fill(1);for(let t of e)for(let e of[-1,1])for(let n of[-1,1])c[C(t.x+e,t.z+n)]=0}else for(let e of _e())c[C(e.x,e.z)]=1;let u=new Uint8Array(D),d=0,f=0;e:for(let e of i&&i.progress<1?o.inside(i):o.everywhere()){for(let t of s){let n=e+t;if(c[n]||(a[n]||=r(E(n),w(n))?1:-1)===1)continue e}let t=o.at(e);u[e]=t,d++,t===I&&f++}return{field:u,available:d,leveling:f,dots:x(e)||e===`heliport`||S(e)||ve(e)}}var H=0,De={step(){if(!M)return!1;let e=performance.now()+1.5,t=V(`turret`,0);do for(let e=Math.min(D,H+32);H<e;)t.at(H++);while(H<D&&performance.now()<e);return H<D}},U={value:0},Oe={value:new re};function ke(e,t,n=0){let r=t?ye(t,n):null;U.value=e?r?r.w%2?r.d%2?2:4:r.d%2?5:3:e.dots?t===`heliport`?2:S(t??``)?4+n%2:3:1:0;let i=U.value;Oe.value.set(i===3||i===5?.5:0,i===3||i===4?.5:0),e&&s(e.field)}var Ae=`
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
`,W={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},je=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:ge(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=W.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=W.starved),this.offline||this.dry){let n=this.offline?W.offline:W.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=W.paused:t&&(e.z=W.paused):e.x=W.paused),!e.x&&this.waiting&&(e.x=W.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},G={queued:new m(`#ffc367`),building:new m(`#71f6e1`),powered:new m(`#5ed3b3`),offline:new m(`#abc5e2`),damage:new m(`#ff866a`),starved:new m(`#e3e9f1`)},Me=new m(`#fff4bf`);function Ne(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var Pe=new ne(1,1),Fe=`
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
    vec3 hue=glyph==${W.starved}.?vec3(.78,.84,.94):
             glyph==${W.offline}.?vec3(.38,.65,1.):
             glyph==${W.dry}.?vec3(.08,.74,.85):vec3(1.,.60,.13);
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
    if(glyph==${W.waiting}.) {
      // The unfilled arcs and three dots are still legible with motion off.
      accent=.11+.89*soft(.134-abs(fract(arc*4.+.5)-.5),aa);
      vec2 dotAt=vec2(abs(p.x)-.132,p.y);
      icon=soft(min(r,length(dotAt))-.044-.008*wide,aa);
    }else if(glyph==${W.paused}.){
      icon=stroke(vec2(abs(p.x),p.y),vec2(.079,-.102),vec2(.079,.102),.046,aa);
    }else if(glyph==${W.dry}.){
      // An empty water feed can still have power. Draw a hollow drop.
      vec2 q=p+vec2(0.,.062);
      float drop=q.y<.065?length(q)-.136:.88*abs(q.x)+.48*q.y-.137;
      icon=soft(abs(drop)-.035,aa);
    }else if(glyph==${W.offline}.){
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
`;function Le(e){let t={signs:{value:new v},lift:{value:0},raised:{value:0},delivered:{value:0}},n=new h(Pe,new b({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:Fe,fragmentShader:Ie}));return o.reserve?.(n.material),n.visible=!1,n.frustumCulled=!1,n.renderOrder=3,{badge:n,meter:t,height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new je}}var Re={place:G.queued,ready:G.building,damage:G.damage,offline:G.offline,loss:G.damage},ze=new ie(.68,1.14,40);function Be(e){let t=new b({uniforms:{tint:{value:Re[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),n=new h(ze,t);return n.rotation.x=-Math.PI*.5,n}var Ve=1.7,He=(e=Ve)=>`{vec4 near=projectionMatrix*vec4(mvPosition.xyz*(1.-${e.toFixed(2)}/length(mvPosition.xyz)),1.);gl_Position.z=near.z/near.w*gl_Position.w;}`,Ue=He(),We=new ne(1,1).rotateX(-Math.PI/2);function Ge(){return new b({transparent:!0,depthWrite:!1,vertexShader:`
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
        ${Ue}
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
    `})}var Ke={good:`#a1ffe7`,warn:`#ffc669`,bad:`#ff806f`,water:`#5fe0ff`,holo:`#a98bff`},K={good:{hue:e.reach,edge:[.62,1.66,1.16]},warn:{hue:[1.5,.8,.16],edge:[1.72,1.3,.62]},bad:{hue:e.coral,edge:[1.7,.62,.48]},water:{hue:[.12,.92,1.42],edge:[.62,1.42,1.7]},holo:{hue:[.52,.34,1.36],edge:[1.1,.86,1.86]}},qe=e=>Object.keys(Ke).find(t=>Ke[t]===e)??`good`,Je=`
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
    ${He(1)}
  }
`,Ye=class extends b{constructor(e=`good`){super({uniforms:{hue:{value:new v},edge:{value:new v}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:Je,fragmentShader:`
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
      `}),this.name=`Placement ghost`,this.tone=e}set tone(e){let{hue:t,edge:n}=K[e];this.uniforms.hue.value.fromArray(t),this.uniforms.edge.value.fromArray(n)}},q=new b({name:`Placement ghost, depth`,colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:Je,fragmentShader:`void main(){gl_FragColor=vec4(0.);}`});function Xe(e,t){let n=[];e.traverse(e=>{e instanceof h&&n.push(e)});for(let e of n){e.material=t,e.castShadow=e.receiveShadow=!1,e.renderOrder=2;let n;if(e instanceof y){let t=n=new y(e.geometry,q,0);t.instanceMatrix=e.instanceMatrix,t.count=e.count,t.frustumCulled=e.frustumCulled}else n=new h(e.geometry,q);Object.defineProperty(n,"geometry",{get:()=>e.geometry}),n.renderOrder=1,n.raycast=()=>{},e.add(n)}}function Ze(e){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new _,r=new _,i=new ae,a=new v,o=[],s=[],c=[],l=(e,t)=>{let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),l=o.length/3;if(!n||!r)return;i.getNormalMatrix(t);for(let e=0;e<n.count;e++)o.push(...a.fromBufferAttribute(n,e).applyMatrix4(t).toArray()),s.push(...a.fromBufferAttribute(r,e).applyMatrix3(i).normalize().toArray());let u=e.index?.count??n.count,d=e.drawRange.start,f=Math.min(u,d+e.drawRange.count),p=t.determinant()<0;for(let t=d;t+2<f;t+=3)for(let n of p?[0,2,1]:[0,1,2])c.push(l+(e.index?e.index.getX(t+n):t+n))},u=i=>{if(!(i!==e&&!i.visible||i instanceof h&&i.material===q)){if(i instanceof h){if(n.multiplyMatrices(t,i.matrixWorld),i instanceof y)for(let e=0;e<i.count;e++)i.getMatrixAt(e,r),l(i.geometry,r.premultiply(n));else l(i.geometry,n)}i.children.forEach(u)}};u(e);let d=new te;return d.setAttribute(`position`,new p(o,3)),d.setAttribute(`normal`,new p(s,3)),d.setIndex(c),d}var J={value:1},Qe={value:0},$e=e=>{J.value=+e},Y=j.cols+1,X=j.rows+1;function et(){let e=new Uint8Array(Y*X*4),t=new Uint8Array(e.length),n=new ee(e,Y,X);n.generateMipmaps=!1,n.needsUpdate=!0;let r={value:0},i=!1;function a({x:e,y:n,z:r},a){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=j.cols||s<0||s>=j.rows||n<0)return;let c=4*(s*Y+o),l=a===`damage`?64:a===`offline`?32:a===`building`?128:0,u=1+Math.round(n/(2*Se))+l;t[c]=t[c+4+1]=t[c+Y*4+2]=t[c+(Y+1)*4+3]=u,i=!0}function o(){if(i||r.value){r.value=Number(i);for(let r=0;r<e.length;r++)if(e[r]!==t[r]){e.set(t),n.needsUpdate=!0;break}t.fill(0),i=!1}}return{texture:n,visible:r,stamp:a,finish:o}}var Z=et(),tt={value:0},nt={value:1},Q={value:new g(0,0,0,0)};function rt(e,t=[]){let n=0,r=nt.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3||r===6){let t=r/3*2,a=Math.floor((i.x-e.x)/t)+3,o=Math.floor((i.z-e.z)/t)+3,s=o===-1?a:o===6?6+a:a===-1?12+o:18+o;n|=1<<s;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?Q.value.set(e.x/2,e.y/2,e.z/2,n):Q.value.w=0,n}var $={value:new g},it={value:new v(.5,.5,.42)},at={value:new v},ot={value:new v};function st(e,t,n,r=!1){if(!e||!t){$.value.w=0;return}let{hue:i,edge:a}=K[qe(t)],o=n?n.x/2:.5,s=n?n.z/2:.5;$.value.set(e.x/2,e.y/2,e.z/2,r?.6:1),it.value.set(o,s,Math.min(.42,.6*Math.min(o,s)+.12)),at.value.fromArray(i),ot.value.fromArray(a)}var ct=e=>`
${f}
${t}
uniform float grid, lensFloorGrid;
${d}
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
  vec4 codes=floor(textureLod(siteCorners,(k+.5)/vec2(${Y}.,${X}.),0.)*255.+.5);
  ${e?``:`// Reject a different shelf, even a blade overlapping a lower ledge.
  codes*=step(abs((mod(codes,16.)-1.)*${Se}-shelf),vec4(.03));`}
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
`;function lt(e,t=!1,s=!1){Object.assign(e.uniforms,{grid:J,lensFloorGrid:Qe,harvestField:l,harvestStyle:i,harvestClock:n,harvestVisible:c,claimLook:u,claimShine:a,...r,siteCorners:{value:Z.texture},siteVisible:Z.visible,siteClock:tt,siteMint:{value:G.building},siteAmber:{value:G.queued},cursorPad:$,cursorHalf:it,cursorHue:at,cursorEdge:ot,shore:Q,shoreSize:nt,siteLost:{value:G.offline},siteDamage:{value:G.damage}}),s&&Object.assign(e.uniforms,{surveyShape:U,surveySeam:Oe});let d=s&&!t?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=ct(s)+(s?Ae:``)+e.fragmentShader.replace(d,`
      ${d}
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
        ${s?`if(surveyShape>.5)paintBuildSurvey(outgoingLight, here, fwidth(here.xz)); if(shelf>=.04)`:``}castFloorLight(outgoingLight, receiver, shelf, wide);
        if(claimLook.x>0.)paintClaim(outgoingLight, receiver, clamp(max(length(receiverX),length(receiverY))*.55,.009,.095), step(-.01,shelf));
        paintRange(outgoingLight, receiver, receiverX, receiverY, step(-.01,shelf));
      }
      #include <opaque_fragment>
    `),o.project?.(e)}export{Le as C,Te as D,ke as E,Be as S,De as T,Ue as _,lt as a,Me as b,Z as c,K as d,Ze as f,We as g,Ge as h,rt as i,Ye as l,Xe as m,Qe as n,$e as o,qe as p,st as r,tt as s,J as t,q as u,Pe as v,Ee as w,G as x,Ne as y};