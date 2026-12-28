//# allFunctionsCalledOnLoad
import{A as e,M as t,_ as n,a as r,b as i,c as a,i as o,j as s,k as c,l,o as u,r as d,s as f,v as ee}from"./coverage-view-CaVZiDiX.js";import{Dt as te,Lt as p,U as m,an as ne,ar as h,ft as re,in as ie,io as ae,ir as oe,j as se,jr as ce,no as le,qi as ue,ro as g,rr as de,sn as _,ta as v}from"./three.core-DYovrwfO.js";import{M as fe,S as pe,c as me,k as he,y as ge}from"./camps-BEnjs9gI.js";import{d as _e,n as ve}from"./vents-DyOHW4DL.js";import{D as y,Q as ye,T as b,U as be,Z as xe,a as Se,b as x,j as S,v as C,w,y as T}from"./starvation-BeHx24kp.js";import{n as E,r as Ce}from"./rect-pads-GQeYtCYk.js";import{o as D,t as we}from"./mortar-footprint-Dk-VlwSJ.js";import{d as Te}from"./solid-index-DNo0CLVS.js";import{L as O,R as k,g as Ee,t as A}from"./world-CXZRpMuY.js";import{f as De}from"./surface-vw92-PEJ.js";import{t as Oe}from"./room-CmCkUEw_.js";var j=!!Ee.sculpt?.voxels,M=new Float64Array(C).fill(1/0),N=new Uint8Array(C);function ke(e){if(M[e]===1/0){let t=b(e),n=y(e);M[e]=S(`turret`,t,n)?.base??NaN,N[e]=Te(t,n)===void 0?0:1}return M[e]}var P=1,F=2,I=3,Ae=class{tiles;known=new Uint8Array(C);all;kind;rotation;offX;offZ;cols;rows;constructor(e,t){this.kind=e,this.rotation=t;let n=D(e),r=E(e,t),i=we(e);this.offX=i||n&&t%2==1||r&&r.w%2==0?1:0,this.offZ=i||n&&t%2==0||r&&r.d%2==0?1:0;let a=Math.floor(T/2)*x+Math.floor(x/2),o=b(a),s=y(a),c=xe(e,o-this.offX,s-this.offZ,t),l=c.map(e=>Math.round((e.x-o)/2)),u=c.map(e=>Math.round((e.z-s)/2));this.tiles=c.map((e,t)=>u[t]*x+l[t]),this.cols=[Math.min(...l),Math.max(...l)],this.rows=[Math.min(...u),Math.max(...u)],this.raised()}at(e){return this.known[e]||(this.known[e]=this.look(e))}everywhere(){if(!this.all){let e=[];for(let t=0;t<C;t++)this.at(t)!==I&&e.push(t);this.all=Int32Array.from(e)}return this.all}inside(e){let{x:t,z:n}=e,r=e.radius*2,i=[],a=Math.max(0,Math.floor((t-r)/2)),o=Math.min(x-1,Math.floor((t+r)/2)),s=Math.max(0,Math.floor((n-r)/2)),c=Math.min(T-1,Math.floor((n+r)/2));for(let t=s;t<=c;t++)e:for(let n=t*x+a;n<=t*x+o;n++)if(this.known[n]!==I){for(let t of this.tiles)if(!ye(e,b(n+t),y(n+t)))continue e;this.at(n)!==I&&i.push(n)}return i}forget(e){this.all=void 0;for(let{col:t,row:n}of e)for(let e of this.tiles)for(let r=n-1;r<=n+1;r++)for(let n=t-1;n<=t+1;n++)this.known[r*x+n-e]=0;this.raised()}raised(){for(let{col:e,row:t}of O())for(let n of this.tiles){let r=t*x+e-n;r>=0&&r<C&&(this.known[r]=this.ask(r))}}look(e){let t=e%x,n=Math.floor(e/x),{tiles:r,cols:i,rows:a,kind:o,rotation:s}=this;if(t+i[0]<0||t+i[1]>=x||n+a[0]<0||n+a[1]>=T)return I;if(!j)return this.ask(e);let c=b(e)-this.offX,l=y(e)-this.offZ,u=r.length===1,d=NaN,f=!1;for(let t of r){let n=ke(e+t);if(N[e+t]&&!u)f=!0;else if(n!==n||d===d&&n!==d)return I;else d=n}return f||!u&&Te(c,l)!==void 0?this.ask(e):be(o,c,l,s)?P:I}ask(e){let t=S(this.kind,b(e)-this.offX,y(e)-this.offZ,this.rotation);return t?t.high-t.low>.045?F:P:I}},L=new Map,R=k,z=O();function je(e,t){if(R!==k){R=k;let e=[...z,...z=O()];for(let{col:t,row:n}of e)M[n*x+t]=1/0;for(let t of L.values())t.forget(e)}let n=e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||D(e)||Ce(e)?t%2:0,r=e+`:`+n,i=L.get(r);return i||L.set(r,i=new Ae(e,n)),i}function Me({depth:e,w:t,spacing:n}){let r=new Int8Array(C).fill(-1),i=Int32Array.from({length:t},(e,t)=>Math.floor((t+.5)*n/2));for(let a=0,o=0;o<e.length;a++){let s=Math.floor((a+.5)*n/2)*x;for(let n=0;n<t;n++,o++)e[o]>0&&(r[s+i[n]]=0)}for(let e=0,t=0;e<T;e++)for(let n=0;n<x;n++,t++)if(!r[t])for(let t=Math.max(0,e-1);t<=Math.min(T-1,e+1);t++)for(let e=Math.max(0,n-1);e<=Math.min(x-1,n+1);e++)r[t*x+e]===-1&&(r[t*x+e]=2);for(let e=0;e<C;e++)r[e]===2&&(r[e]=0);return r}function Ne(e,t,n,r,i,a=new Int8Array(C)){let o=je(e,t),{tiles:s}=o,c=new Uint8Array(C);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<x*2&&t.z<T*2&&(c[w(t.x,t.z)]=1);for(let{x:e,z:t}of he())for(let n=-2;n<=2;n+=2)for(let r=-2;r<=2;r+=2){let i=w(e+r,t+n);fe(b(i),y(i),.94)&&(c[i]=1)}let l=pe();e===`uplink`&&c.fill(1);for(let t of l){let n=(e,t,n)=>{for(let r=-t;r<=t;r+=2)for(let i=-t;i<=t;i+=2)c[w(e.x+i,e.z+r)]=n};for(let e of t.homes)for(let t of ge(e))n(t,0,1);for(let r of t.pads)e===`uplink`?!t.lost&&r.uplink===null&&n(r,1,0):n(r,1,1)}for(let{x:e,z:t}of me())c[w(e,t)]=1;if(e===`alternator`){let e=ve().filter(e=>!c[w(e.x+1,e.z+1)]);c.fill(1);for(let t of e)for(let e of[-1,1])for(let n of[-1,1])c[w(t.x+e,t.z+n)]=0}else for(let e of _e())c[w(e.x,e.z)]=1;let u=new Uint8Array(C),d=0,f=0;e:for(let e of i&&i.progress<1?o.inside(i):o.everywhere()){for(let t of s){let n=e+t;if(c[n]||(a[n]||=r(b(n),y(n))?1:-1)===1)continue e}let t=o.at(e);u[e]=t,d++,t===F&&f++}return{field:u,available:d,leveling:f,dots:we(e)||e===`heliport`||D(e)||Ce(e)}}var B=0,Pe={step(){if(!j)return!1;let e=performance.now()+1.5,t=je(`turret`,0);do for(let e=Math.min(C,B+32);B<e;)t.at(B++);while(B<C&&performance.now()<e);return B<C}},V={value:0},Fe={value:new le};function Ie(t,n,r=0){let i=n?E(n,r):null;V.value=t?i?i.w%2?i.d%2?2:4:i.d%2?5:3:t.dots?n===`heliport`?2:D(n??``)?4+r%2:3:1:0;let a=V.value;Fe.value.set(a===3||a===5?.5:0,a===3||a===4?.5:0),t&&e(t.field)}var Le=`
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
`,H={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},Re=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:Se(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=H.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=H.starved),this.offline||this.dry){let n=this.offline?H.offline:H.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=H.paused:t&&(e.z=H.paused):e.x=H.paused),!e.x&&this.waiting&&(e.x=H.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},U={queued:new m(`#ffc367`),building:new m(`#71f6e1`),powered:new m(`#5ed3b3`),offline:new m(`#abc5e2`),damage:new m(`#ff866a`),starved:new m(`#e3e9f1`)},ze=new m(`#fff4bf`);function Be(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var Ve=`
  attribute vec4 foot, head;
  attribute vec3 signs;
  varying vec2 mark;
  flat varying vec3 glyphs;
  flat varying float delivered;
  void main(){
    float raised=foot.w;
    glyphs=signs;
    delivered=head.w;
    vec4 origin=viewMatrix*vec4(foot.xyz,1.);
    vec4 top=viewMatrix*vec4(head.xyz,1.);
    float viewHeight=2.*max(.01,-top.z)/projectionMatrix[1][1];
    float scale=clamp(1.23,.028*viewHeight,.065*viewHeight);
    float count=1.+step(.5,signs.y)+step(.5,signs.z);
    mark=vec2(uv.x*count,uv.y*1.37-.87);
    top.x=origin.x*top.z/min(origin.z,-.01);
    top.xy+=scale*vec2(mark.x-.5*count,mark.y+.71+.5*raised);
    gl_Position=projectionMatrix*top;
  }
`,He=`
  flat varying vec3 glyphs;
  flat varying float delivered;
  varying vec2 mark;
  float soft(float d,float w){return 1.-smoothstep(-w,w,d);}
  float stroke(vec2 p,vec2 a,vec2 b,float radius,float w){
    vec2 v=b-a;
    vec2 near=a+v*clamp(dot(p-a,v)/dot(v,v),0.,1.);
    return soft(length(p-near)-radius,w);
  }
  void main(){
    float glyph=mark.x<1.?glyphs.x:mark.x<2.?glyphs.y:glyphs.z;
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
`;function Ue(e){return{dial:{shown:!1,signs:new g,lift:0,raised:!1,delivered:0},height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new Re}}var We=64,Ge=new g,W=new g,Ke=class extends h{on=[];constructor(){let e=new ce(1,1),n=new ne;n.setIndex(e.index);for(let t of[`position`,`uv`])n.setAttribute(t,e.attributes[t]);for(let[e,t]of[[`foot`,4],[`head`,4],[`signs`,3]])n.setAttribute(e,new ie(new Float32Array(t*We),t).setUsage(te));n.instanceCount=0,super(n,new v({transparent:!0,depthWrite:!1,vertexShader:Ve,fragmentShader:He})),t.reserve?.(this.material),this.name=`Dials over machines`,this.frustumCulled=!1,this.renderOrder=3}raycast(){}sync(e,t){let{on:n,geometry:r}=this,i=t.matrixWorldInverse.elements,a=0;for(let t of e)if(t.site?.dial.shown&&t.root.visible){let e=t.root.matrixWorld.elements,r=n[a++]??={m:t,away:0};r.m=t,r.away=-(i[2]*e[12]+i[6]*e[13]+i[10]*e[14])}n.length=a,n.sort((e,t)=>t.away-e.away);for(let e=0;e<a;e++){Oe(r,`signs`,e);let{root:t,site:i}=n[e].m,{signs:a,lift:o,raised:s,delivered:c}=i.dial;W.setFromMatrixPosition(t.matrixWorld),Ge.setFromMatrixColumn(t.matrixWorld,1).normalize(),G(r.attributes.foot,e,W.x,W.y,W.z,Number(s)),W.addScaledVector(Ge,o),G(r.attributes.head,e,W.x,W.y,W.z,c),G(r.attributes.signs,e,a.x,a.y,a.z)}r.instanceCount=a}dispose(){this.geometry.dispose(),this.material.dispose()}};function G(e,t,...n){let{array:r,itemSize:i}=e;for(let a=0;a<i;a++){let o=Math.fround(n[a]);r[t*i+a]!==o&&(r[t*i+a]=o,e.needsUpdate=!0)}}var qe={place:U.queued,ready:U.building,damage:U.damage,offline:U.offline,loss:U.damage},Je=new ue(.68,1.14,40);function Ye(e){let t=new v({uniforms:{tint:{value:qe[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),n=new h(Je,t);return n.rotation.x=-Math.PI*.5,n}var Xe=1.7,Ze=(e=Xe)=>`{vec4 near=projectionMatrix*vec4(mvPosition.xyz*(1.-${e.toFixed(2)}/length(mvPosition.xyz)),1.);gl_Position.z=near.z/near.w*gl_Position.w;}`,Qe=Ze(),$e=new ce(1,1).rotateX(-Math.PI/2);function et(){return new v({transparent:!0,depthWrite:!1,vertexShader:`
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
        ${Qe}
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
    `})}var tt={good:`#a1ffe7`,warn:`#ffc669`,bad:`#ff806f`,water:`#5fe0ff`,holo:`#a98bff`},K={good:{hue:s.reach,edge:[.62,1.66,1.16]},warn:{hue:[1.5,.8,.16],edge:[1.72,1.3,.62]},bad:{hue:s.coral,edge:[1.7,.62,.48]},water:{hue:[.12,.92,1.42],edge:[.62,1.42,1.7]},holo:{hue:[.52,.34,1.36],edge:[1.1,.86,1.86]}},nt=e=>Object.keys(tt).find(t=>tt[t]===e)??`good`,rt=`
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
    ${Ze(1)}
  }
`,it=class extends v{constructor(e=`good`){super({uniforms:{hue:{value:new g},edge:{value:new g}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:rt,fragmentShader:`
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
      `}),this.name=`Placement ghost`,this.tone=e}set tone(e){let{hue:t,edge:n}=K[e];this.uniforms.hue.value.fromArray(t),this.uniforms.edge.value.fromArray(n)}},q=new v({name:`Placement ghost, depth`,colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:rt,fragmentShader:`void main(){gl_FragColor=vec4(0.);}`});function at(e,t){let n=[];e.traverse(e=>{e instanceof h&&n.push(e)});for(let e of n){e.material=t,e.castShadow=e.receiveShadow=!1,e.renderOrder=2;let n;if(e instanceof _){let t=n=new _(e.geometry,q,0);t.instanceMatrix=e.instanceMatrix,t.count=e.count,t.frustumCulled=e.frustumCulled}else n=new h(e.geometry,q);Object.defineProperty(n,"geometry",{get:()=>e.geometry}),n.renderOrder=1,n.raycast=()=>{},e.add(n)}}function ot(e){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new oe,r=new oe,i=new de,a=new g,o=[],s=[],c=[],l=(e,t)=>{let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),l=o.length/3;if(!n||!r)return;i.getNormalMatrix(t);for(let e=0;e<n.count;e++)o.push(...a.fromBufferAttribute(n,e).applyMatrix4(t).toArray()),s.push(...a.fromBufferAttribute(r,e).applyMatrix3(i).normalize().toArray());let u=e.index?.count??n.count,d=e.drawRange.start,f=Math.min(u,d+e.drawRange.count),ee=t.determinant()<0;for(let t=d;t+2<f;t+=3)for(let n of ee?[0,2,1]:[0,1,2])c.push(l+(e.index?e.index.getX(t+n):t+n))},u=i=>{if(!(i!==e&&!i.visible||i instanceof h&&i.material===q)){if(i instanceof h){if(n.multiplyMatrices(t,i.matrixWorld),i instanceof _)for(let e=0;e<i.count;e++)i.getMatrixAt(e,r),l(i.geometry,r.premultiply(n));else l(i.geometry,n)}i.children.forEach(u)}};u(e);let d=new se;return d.setAttribute(`position`,new p(o,3)),d.setAttribute(`normal`,new p(s,3)),d.setIndex(c),d}var J={value:1},st={value:0},ct=e=>{J.value=+e},Y=A.cols+1,X=A.rows+1;function lt(e){let t=e?.pixels??new Uint8Array(Y*X*4),n=new Uint8Array(t.length),r=e?.texture??new re(t,Y,X);r.generateMipmaps=!1,r.needsUpdate=!0;let i={value:0},a=!1;function o({x:e,y:t,z:r},i){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=A.cols||s<0||s>=A.rows||t<0)return;let c=4*(s*Y+o),l=i===`damage`?64:i===`offline`?32:i===`building`?128:0,u=1+Math.round(t/(2*De))+l;n[c]=n[c+4+1]=n[c+Y*4+2]=n[c+(Y+1)*4+3]=u,a=!0}function s(){if(a||i.value){i.value=Number(a);for(let e=0;e<t.length;e++)if(t[e]!==n[e]){t.set(n),r.needsUpdate=!0;break}n.fill(0),a=!1}}return{texture:r,visible:i,stamp:o,finish:s}}var Z=lt(c),ut={value:0},dt={value:1},Q={value:new ae(0,0,0,0)};function ft(e,t=[]){let n=0,r=dt.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3||r===6){let t=r/3*2,a=Math.floor((i.x-e.x)/t)+3,o=Math.floor((i.z-e.z)/t)+3,s=o===-1?a:o===6?6+a:a===-1?12+o:18+o;n|=1<<s;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?Q.value.set(e.x/2,e.y/2,e.z/2,n):Q.value.w=0,n}var $={value:new ae},pt={value:new g(.5,.5,.42)},mt={value:new g},ht={value:new g};function gt(e,t,n,r=!1){if(!e||!t){$.value.w=0;return}let{hue:i,edge:a}=K[nt(t)],o=n?n.x/2:.5,s=n?n.z/2:.5;$.value.set(e.x/2,e.y/2,e.z/2,r?.6:1),pt.value.set(o,s,Math.min(.42,.6*Math.min(o,s)+.12)),mt.value.fromArray(i),ht.value.fromArray(a)}var _t=e=>`
${ee}
${n}
uniform float grid, lensFloorGrid;
${f}
${c?``:`uniform sampler2D siteCorners;
`}uniform float siteVisible, siteClock;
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
  ${c?`// They lie under the plan's tiles (range-ink.ts).
  ivec2 at=clamp(ivec2(k),ivec2(0),ivec2(${Y-1},${X-1}));
  int nth=at.y*${Y}+at.x;
  vec4 codes=floor(texelFetch(planField,ivec2(nth%${x},${T}+nth/${x}),0)*255.+.5);`:`vec4 codes=floor(textureLod(siteCorners,(k+.5)/vec2(${Y}.,${X}.),0.)*255.+.5);`}
  ${e?``:`// Reject a different shelf, even a blade overlapping a lower ledge.
  codes*=step(abs((mod(codes,16.)-1.)*${De}-shelf),vec4(.03));`}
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
`;function vt(e,n=!1,s=!1){Object.assign(e.uniforms,{grid:J,lensFloorGrid:st,harvestField:u,harvestStyle:a,harvestClock:r,harvestVisible:l,claimLook:d,claimShine:o,...i,...c?{}:{siteCorners:{value:Z.texture}},siteVisible:Z.visible,siteClock:ut,siteMint:{value:U.building},siteAmber:{value:U.queued},cursorPad:$,cursorHalf:pt,cursorHue:mt,cursorEdge:ht,shore:Q,shoreSize:dt,siteLost:{value:U.offline},siteDamage:{value:U.damage}}),s&&Object.assign(e.uniforms,{surveyShape:V,surveySeam:Fe});let f=s&&!n?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=_t(s)+(s?Le:``)+e.fragmentShader.replace(f,`
      ${f}
      float shelf=${n?`rootY`:`here.y`};
      vec2 receiver=here.xz;
      ${n?`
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
        if(lensFloorGrid>.001 && shelf>=-.01)paintLensGrid(outgoingLight, receiver, wide, ${n?`1.`:`abs(dot(normal,vec3(viewMatrix[1])))`});
        ${s?`if(surveyShape>.5)paintBuildSurvey(outgoingLight, here, fwidth(here.xz)); if(shelf>=.04)`:``}castFloorLight(outgoingLight, receiver, shelf, wide);
        if(claimLook.x>0.)paintClaim(outgoingLight, receiver, clamp(max(length(receiverX),length(receiverY))*.55,.009,.095), step(-.01,shelf));
        paintRange(outgoingLight, receiver, receiverX, receiverY, step(-.01,shelf));
      }
      #include <opaque_fragment>
    `),t.project?.(e)}export{Ue as C,Me as D,Ie as E,Ye as S,Pe as T,Qe as _,vt as a,ze as b,Z as c,K as d,ot as f,$e as g,et as h,ft as i,it as l,at as m,st as n,ct as o,nt as p,gt as r,ut as s,J as t,q as u,Ke as v,Ne as w,U as x,Be as y};