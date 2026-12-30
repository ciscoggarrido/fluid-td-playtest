//# allFunctionsCalledOnLoad
import"./surface-q3IH6K6p.js";import{Dt as e,Hn as t,L as n,Lt as r,U as i,an as a,ar as o,in as s,no as c,ta as l}from"./three.core-DYovrwfO.js";import{x as u}from"./credits-BcuWpBEF.js";import{t as d}from"./room-CmCkUEw_.js";import{n as f}from"./rect-pads-BtUmmthC.js";import{u as p}from"./world-BLW_YpnW.js";import{_ as m,a as ee,c as h,d as te,h as g,t as _}from"./mortar-footprint-zv_gfJNw.js";import{lt as v,ut as y,yt as b}from"./roster-aeE2PMrt.js";import{A as ne,B as x,F as re,U as S,j as ie,w as ae,z as oe}from"./placement-CsNbJSap.js";import{g as se,h as ce,v as le}from"./network-Tn5OIK56.js";import{Bt as C}from"./turrets-DBKIu8fk.js";import{U as w,rt as T}from"./power-DLTsji9U.js";import{o as E,t as D}from"./icons-DcKKDSwZ.js";import{c as ue,i as de,o as fe,s as pe}from"./water-budget-CE0pJLqZ.js";var O={length:[0,46,64,112,152,192],cells:[0,3,4,8,12,16],blockPixels:68,nearPixels:90,farPixels:28},me={none:0,plan:1,link:2,energy:3,off:4};function he(e,t=0){let n=f(e,t),r=n?{x:n.w*2/2,z:n.d*2/2}:e===`heliport`?m(t):ee(e)?h(t):_(e)?{x:2,z:2}:{x:1,z:1};return{blocks:Math.max(1,Math.min(5,Math.round(Math.min(r.x,r.z)*2/2))),halfDepth:r.z}}function ge(e){let t,n=0;for(let r of e){if(r.kind===`hq`||r.progress>=1||!r.online)continue;let e=r.buildInTransit??0;(!t||e>1e-4&&n<=1e-4||e>1e-4==n>1e-4&&r.progress>t.progress)&&(t=r,n=e)}return t?.id??null}function k(e,t){let n=Math.ceil(t-1e-6),r=Math.min(n,Math.max(0,Math.floor(e*n+1e-6)));return{delivered:r,total:n,label:r+`/`+n}}var A=`0123456789/`,j={w:38,h:64},M=14,N=29,P=406/j.h,F=`700 54px "Barlow Semi Condensed"`;function I(e,t){let n=e.getContext(`2d`);if(n){n.clearRect(0,0,e.width,e.height),n.font=t?F+`, sans-serif`:`700 50px system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.lineJoin=`round`;for(let e=0;e<11;e++){let t=(e+.5)*j.w,r=j.h*.53;n.lineWidth=7,n.strokeStyle=`#000`,n.strokeText(A[e],t,r),n.fillStyle=`#fff`,n.fillText(A[e],t,r)}}}var L;function _e(){if(L)return L;let e=document.createElement(`canvas`);return e.width=j.w*11,e.height=j.h,I(e,!1),L=new n(e),L.minFilter=t,L.anisotropy=4,document.fonts?.load(F,A).then(t=>{t.some(e=>e.status===`loaded`)&&(I(e,!0),L.needsUpdate=!0)}).catch(()=>{}),L}var R=e=>{let t=new i(e);return`vec3(${t.r.toFixed(4)},${t.g.toFixed(4)},${t.b.toFixed(4)})`},ve=O.length.map(e=>e.toFixed(1)).join(`,`),ye=O.cells.map(e=>e.toFixed(1)).join(`,`),z=e=>e.toFixed(4),be=`
  uniform float screenHeight;
  attribute vec4 anchor;   // x y z, lift
  attribute vec4 reading;  // fill, inbound, price, delivered
  attribute vec4 state;    // stall, delivery kick, blocks, count wanted
  attribute vec4 frame;    // half depth, health, damage flash
  varying vec2 p;
  varying vec4 bar;        // half length, half height, rim pad, cell gap
  varying vec4 cells;      // count, width, text scale, far
  varying vec4 tab;        // half width (0: none), centre y, half height, content start
  varying vec4 meter;
  varying vec4 flags;      // stall, kick, delivered figures (0: no count), show icon
  varying vec4 extra;      // health, damage flash, digits, count start
  const float LENGTHS[6]=float[6](${ve});
  const float CELLS[6]=float[6](${ye});
  void main(){
    vec4 origin=modelViewMatrix*vec4(anchor.xyz,1.);
    // Over the site's frame: whichever is higher on screen, the top of the
    // rising machine or the far edge of its footprint.
    vec4 lifted=origin+modelViewMatrix[1]*anchor.w;
    vec4 back=origin-modelViewMatrix[2]*frame.x+modelViewMatrix[1]*.2;
    vec4 ca=projectionMatrix*lifted, cb=projectionMatrix*back;
    vec4 top=cb.y/cb.w>ca.y/ca.w?back:lifted;
    float height=2.*max(.01,-top.z)/projectionMatrix[1][1];
    float px=height/screenHeight;
    top.x=origin.x*top.z/min(origin.z,-.01);
    float blocks=clamp(floor(state.z+.5),1.,5.);
    // How wide the frame is on screen sets the bar's scale and detail.
    float blockView=${z(2)}*length(modelViewMatrix[0].xyz);
    float framePx=blocks*blockView/px;
    float s=clamp(framePx/(blocks*${z(O.blockPixels)}),.5,1.22);
    float ts=clamp(s,.9,1.22);
    bool far=framePx<${z(O.farPixels)};
    float L=LENGTHS[int(blocks)]*.5*s;
    float H=(far?2.5:4.)*ts, pad=(far?2.:2.5)*ts;
    float n=CELLS[int(blocks)];
    if(far)n=ceil(n*.5);
    float gap=(far?1.:blocks>2.5?1.4:1.8)*ts;
    float cw=(2.*L-(n-1.)*gap)/n;
    // The tab: an icon for a stall, then the count.
    float stall=floor(state.x+.5);
    bool iconOn=(stall>1.5&&!far)||abs(stall-2.)<.5;
    bool countOn=state.w>.5||(framePx>${z(O.nearPixels)}&&!far);
    float digits=floor(log(max(reading.z,1.))/log(10.)+1.0001);
    // Delivered prints without leading blanks, so the count stays centred.
    float shown=floor(log(max(reading.w,1.))/log(10.)+1.0001);
    float adv=${z(P)}*ts;
    float iconW=(far?9.:13.)*ts;
    float content=(iconOn?iconW:0.)+(iconOn&&countOn?3.*ts:0.)+(countOn?adv*(shown+digits+1.):0.);
    float tabHalf=(iconOn||countOn)?content*.5+(far?4.:6.)*ts:0.;
    float tabHalfH=(far?6.:8.5)*ts;
    float barTop=H+pad;
    tab=vec4(tabHalf,barTop+tabHalfH-1.,tabHalfH,-content*.5);
    extra=vec4(frame.y,frame.z,digits,-content*.5+(iconOn?iconW+(countOn?3.*ts:0.):0.));
    // Quad: the bar, the tab, a health strip above and a soft shadow below.
    float hx=max(L+pad,tabHalf)+4.;
    float ceiling=barTop+(tabHalf>0.?2.*tabHalfH:0.)+(frame.y<.999?12.*ts:2.);
    vec2 corner=position.xy*.5+.5;
    p=vec2(mix(-hx,hx,corner.x),mix(-barTop-5.,ceiling,corner.y));
    bar=vec4(L,H,pad,gap);
    cells=vec4(n,cw,ts,far?1.:0.);
    meter=reading;
    flags=vec4(stall,state.y,countOn?shown:0.,iconOn?1.:0.);
    top.y+=(barTop+3.)*px;
    top.xy+=p*px;
    gl_Position=projectionMatrix*top;
  }
`,xe=`
  uniform sampler2D glyphs;
  uniform float clock;
  varying vec2 p;
  varying vec4 bar;
  varying vec4 cells;
  varying vec4 tab;
  varying vec4 meter;
  varying vec4 flags;
  varying vec4 extra;
  float soft(float d,float aa){return 1.-smoothstep(-aa,aa,d);}
  float box(vec2 q,vec2 b,float r){vec2 d=abs(q)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
  float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
  float seg(vec2 q,vec2 a,vec2 b){vec2 pa=q-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));}
  // The outline: bar casing, with the tab grown out of its middle.
  float shape(vec2 q){
    float L=bar.x,H=bar.y,pad=bar.z,ts=cells.z;
    float d=box(q,vec2(L+pad,H+pad),(cells.w>.5?2.5:3.5)*ts);
    if(tab.x>0.)d=smin(d,box(q-vec2(0.,tab.y),vec2(tab.x,tab.z),min(tab.z,5.*ts)),4.*ts);
    return d;
  }
  // Icons in a 10 x 10 box: no link, no energy, Build off.
  float icon(vec2 q,float kind){
    if(kind<2.5)return min(min(seg(q,vec2(-4.,-2.),vec2(-1.2,.8)),seg(q,vec2(1.2,-.8),vec2(4.,2.))),
      min(seg(q,vec2(-.6,3.4),vec2(.6,1.6)),seg(q,vec2(-.6,-1.6),vec2(.6,-3.4))))-.8;
    if(kind<3.5)return min(min(seg(q,vec2(1.5,4.3),vec2(-1.7,.2)),seg(q,vec2(-1.7,.2),vec2(1.7,-.2))),seg(q,vec2(1.7,-.2),vec2(-1.5,-4.3)))-.85;
    return min(box(q-vec2(-1.6,0.),vec2(.9,3.),.3),box(q-vec2(1.6,0.),vec2(.9,3.),.3));
  }
  // One figure of a right-aligned count: blank for leading zeros.
  float figure(float n,float slot,float width){
    float power=pow(10.,width-1.-slot);
    if(slot<width-1.&&n<power-.5)return -1.;
    return mod(floor((n+.5)/power),10.);
  }
  void main(){
    float aa=.65*fwidth(p.x);
    float L=bar.x,H=bar.y,gap=bar.w,ts=cells.z;
    float stall=floor(flags.x+.5);
    bool stalled=stall>.5;
    float fill=clamp(meter.x,0.,1.);
    float flight=clamp(fill+meter.y,0.,1.);
    float d=shape(p);
    // Soft drop shadow, then the dark casing.
    float shadow=.45*(1.-smoothstep(-1.,4.5*ts,shape(p+vec2(0.,1.3*ts))));
    vec3 ink=${R(`#0b1420`)};
    vec3 color=ink;
    float alpha=max(soft(d,aa),shadow);
    color=mix(vec3(0.),ink,soft(d,aa)/max(alpha,.001));
    // Rim: dashed for a plan or a missing link, coral while hit.
    float rim=soft(abs(d+.55)-.5,aa);
    float dash=step(.45,fract((p.x+p.y*.7)/(4.*ts)));
    vec3 rimColor=vec3(1.);
    float rimAlpha=.16;
    if(abs(stall-1.)<.5){rimAlpha=.55*dash;}
    else if(abs(stall-2.)<.5){rimAlpha=.3*dash;}
    float flash=clamp(extra.y,0.,1.);
    rimColor=mix(rimColor,${R(`#ff7a62`)},flash);rimAlpha=mix(rimAlpha,1.,flash);
    color=mix(color,rimColor,rim*rimAlpha);
    // Cells: empty track, lime fill, energy on its way, a bright head.
    float n=floor(cells.x+.5),cw=cells.y;
    float idx=clamp(floor((p.x+L)/(cw+gap)),0.,n-1.);
    float cx=-L+idx*(cw+gap)+cw*.5;
    float inCell=soft(box(p-vec2(cx,0.),vec2(cw*.5,H),1.4*ts),aa);
    float edge=-L+2.*L*fill, lead=-L+2.*L*flight;
    float up=clamp((p.y+H)/(2.*H),0.,1.);
    vec3 track=${R(`#1c2a3b`)};
    vec3 lime=stalled?mix(${R(`#5b7a35`)},${R(`#9aa8b6`)},up):mix(${R(`#93dc1f`)},${R(`#f1ffb8`)},up);
    vec3 c=track;
    if(!stalled&&p.x>edge&&p.x<lead){
      c=mix(c,${R(`#c8ff5a`)},.28);
      float stripe=fract((p.x-p.y*.6-clock*24.*ts)/(6.*ts));
      c=mix(c,${R(`#c8ff5a`)},.34*step(stripe,.38));
    }
    float kick=clamp(flags.y,0.,1.);
    c=mix(c,lime*(1.+.35*kick),soft(p.x-edge,aa));
    if(!stalled&&fill>.001&&fill<.999)c=mix(c,vec3(1.),.9*soft(abs(p.x-edge)-.8*ts,aa));
    color=mix(color,c,inCell);
    // Tab contents: the stall icon, then delivered/price.
    if(tab.x>0.){
      float ty=tab.y;
      if(flags.w>.5){
        float iconW=(cells.w>.5?9.:13.)*ts;
        vec2 q=(p-vec2(tab.w+iconW*.5,ty))/((cells.w>.5?.8:1.15)*ts);
        float glyph=soft(icon(q,stall),aa/((cells.w>.5?.8:1.15)*ts));
        vec3 hue=stall>3.5?${R(`#e8eef7`)}:${R(`#f2b84b`)};
        color=mix(color,hue,glyph);
      }
      if(flags.z>.5){
        float digits=floor(extra.z+.5);
        float adv=${z(P)}*ts;
        vec2 q=p-vec2(extra.w,ty);
        float shown=floor(flags.z+.5);
        float slots=shown+digits+1.;
        float slot=floor(q.x/adv);
        float lx=q.x/adv-slot;
        float ly=q.y/(${z(M)}*ts);
        if(slot>=0.&&slot<slots&&abs(ly)<.5){
          float g=slot<shown?figure(meter.w,slot,shown):slot<shown+.5?10.:figure(meter.z,slot-shown-1.,digits);
          if(g>=0.){
            // Sample the middle of the figure's atlas cell; gradients come from
            // the unbroken coordinate so slot edges don't blur.
            float squeeze=${z(N/j.w)};
            vec2 uv=vec2((g+.5+(lx-.5)*squeeze)/11.,ly+.5);
            vec2 ramp=vec2(q.x/adv*squeeze/11.,ly);
            vec4 s=textureGrad(glyphs,uv,dFdx(ramp),dFdy(ramp));
            vec3 tint=slot<shown?vec3(1.):${R(`#b9d98a`)};
            if(stalled)tint=slot<shown?${R(`#c9d2dc`)}:${R(`#8796a6`)};
            color=mix(color,mix(ink,tint,s.r),s.a*soft(d,aa));
          }
        }
      }
    }
    // Health, only while hurt, above everything.
    float health=extra.x;
    if(health<.999){
      float hw=clamp(L,13.,30.)*ts;
      float hy=(tab.x>0.?tab.y+tab.z:H+bar.z)+5.5*ts;
      float frameD=box(p-vec2(0.,hy),vec2(hw+1.5*ts,3.*ts),2.*ts);
      float shell=soft(frameD,aa);
      // Revealing construction details must keep the same injury colour.
      vec3 hp=health>=.6?${R(`#5ed3b3`)}:health>=.3?${R(`#f2b84b`)}:${R(`#ff7a62`)};
      float inside=soft(box(p-vec2(0.,hy),vec2(hw,1.5*ts),.5),aa)*step(p.x,-hw+2.*hw*clamp(health,0.,1.));
      color=mix(color,mix(ink,hp,inside),shell);
      alpha=max(alpha,shell);
    }
    gl_FragColor=vec4(color,alpha);
    #include <colorspace_fragment>
  }
`;function Se(){return new s(new Float32Array(256),4).setUsage(e)}var B=[`anchor`,`reading`,`state`,`frame`],Ce=class{mesh;clock={value:0};count=0;changed=!1;get visible(){return this.count}constructor(e){let t=new a;t.setIndex([0,1,2,0,2,3]),t.setAttribute(`position`,new r([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));for(let e of B)t.setAttribute(e,Se());t.instanceCount=0;let n=new c,i={value:900},s=new l({uniforms:{screenHeight:i,clock:this.clock,glyphs:{value:_e()}},vertexShader:be,fragmentShader:xe,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1});s.onBeforeRender=e=>{i.value=Math.max(1,e.getSize(n).y)};let u=this.mesh=new o(t,s);u.name=`Quarry build progress`,u.visible=u.frustumCulled=!1,u.raycast=()=>{},u.renderOrder=6,e.add(u)}begin(){this.count=0,this.changed=!1}site(e){if(!(e.cost>0))return;let{delivered:t,total:n}=k(e.progress,e.cost),r=this.count++,{geometry:i}=this.mesh;d(i,`anchor`,r);let a=[[`anchor`,e.at.x,e.at.y,e.at.z,e.lift],[`reading`,e.fill,e.inbound,n,t],[`state`,me[e.stall],e.kick,e.blocks,Number(e.showCount)],[`frame`,e.halfDepth,e.health,e.flash,0]];for(let[e,t,n,o,s]of a){let a=i.attributes[e];(a.getX(r)!==Math.fround(t)||a.getY(r)!==Math.fround(n)||a.getZ(r)!==Math.fround(o)||a.getW(r)!==Math.fround(s))&&(a.setXYZW(r,t,n,o,s),this.changed=!0)}}finish(){if(this.mesh.visible=this.count>0,this.mesh.geometry.instanceCount=this.count,this.changed)for(let e of B){let t=this.mesh.geometry.attributes[e];t.clearUpdateRanges(),t.addUpdateRange(0,this.count*4),t.needsUpdate=!0}}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.begin(),this.finish()}},V=e=>`<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,H=e=>V(`<g stroke="currentColor" fill="none" stroke-width="2.25">${e}</g>`),U=e=>V(`<path fill="currentColor" fill-rule="evenodd" d="${e}"/>`),we=`M10 2h10l-6 8h7.5L6 22l3-8H2.5Z`,Te=`M12 2C10 5.5 4 10 4 14a8 8 0 0 0 16 0C20 10 14 5.5 12 2Z`,W=`M12 2 21 5v6q0 7-9 11Q3 18 3 11V5Z`,Ee={lock:H(`<rect x="4" y="10" width="16" height="12" rx="3" fill="#182a41"/><path d="M7 10V7a5 5 0 0 1 10 0v3m-5 5v2"/>`),menu:H(`<path d="M3 5.5h18M3 12h18M3 18.5h18" stroke-width="2.75"/>`),back:H(`<path d="m11 4-8 8 8 8M4 12h17" stroke-width="2.75"/>`),undo:H(`<path d="M9 3 3 9l6 6M4 9h9a8 8 0 0 1 8 8v2" stroke-width="2.6"/>`),cancel:H(`<path d="m5 5 14 14M5 19 19 5" stroke-width="3"/>`),reset:H(`<path d="M3 4v6h6M3.5 10a9 9 0 1 1 1 7" stroke-width="2.5"/>`),rotate:H(`<path d="M21 4v6h-6m5.5 0a9 9 0 1 0-1.4 7"/><rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" stroke="none"/>`),info:H(`<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="7.5" r="1.5" fill="currentColor" stroke="none"/><path d="M10.5 11.5H12V17m-2 0h4"/>`),check:H(`<path d="m3 12 6 6L21 5" stroke-width="3"/>`),clock:H(`<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>`),warning:H(`<path d="M10.5 3.5q1.5-2.5 3 0l8.5 15q1 2-1.5 2h-17Q1 20.5 2 18.5Z"/><path d="M12 9v4m0 3.5v.1" stroke-width="2.6"/>`),boost:U(`M2 3h5l7 9-7 9H2l7-9ZM11 3h5l7 9-7 9h-5l7-9Z`),target:H(`<circle cx="12" cy="12" r="7.5"/><path d="M2 12h5m10 0h5M12 2v5m0 10v5"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>`),zone:H(`<path d="M18 8c0 4-6 9-6 9S6 12 6 8a6 6 0 0 1 12 0ZM5 15c-7 3 0 6.5 7 6.5s14-3.5 7-6.5"/><circle cx="12" cy="8" r="2" fill="currentColor" stroke="none"/>`),radar:H(`<path d="M12 2.5a9.5 9.5 0 1 0 9.5 9.5M12 7a5 5 0 1 0 5 5M12 12l8-8"/><circle cx="12" cy="12" r="1"/>`),defend:H(`<path d="${W}"/><path d="m8 11.5 3 3 5-6"/>`),carpet:H(`<path d="M4 5h16M5 9v2m7-2v4m7-4v2"/><path d="M4 16h2m5 2h2m5-2h2" stroke-width="3.25"/>`),dive:H(`<path d="M12 3v13m-7-7 7 7 7-7M5 21h14" stroke-width="2.6"/>`),pause:V(`<g fill="currentColor"><rect x="5" y="3" width="5" height="18" rx="1.5"/><rect x="14" y="3" width="5" height="18" rx="1.5"/></g>`),energy:U(D.bolt),water:U(D.drop),crystal:U(`M3.5 6 12 1.5 20.5 6 12 10.5ZM2.5 8 11 12.5v10L2.5 18ZM21.5 8 13 12.5v10l8.5-4.5Z`),pyro:U(`M10 1q6 3 6 10l3-3c5 8-1 14-7 14S1 16 5 9l2 3q5-5 3-11ZM12 12c-1 3-3 4-3 6a3 3 0 0 0 6 0q0-3-3-6Z`),cryo:H(`<path d="M12 2v20M3.5 7l17 10M3.5 17l17-10M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-2-1-4m12 14-1-4 4-2M3 13l4 2-1 4m12-14-1 4 4 2" stroke-width="1.9"/>`),electro:H(`<path d="M2 13h5l3-10 4 18 3-10h5" stroke-width="2.8"/>`)},G=(e,t,n)=>V(`<path d="${e}" fill="${t}" stroke="#101f39" stroke-width="2"/>${n}`),De=(e,t=``)=>V(`
  <path d="${we}" fill="${e}" stroke="#101f39" stroke-width="3" paint-order="stroke"/>
  <path fill="#fff6c8" d="M10.5 2.5h8l-2 2h-5l-5 7.5H5Z"/>
  <path fill="#ed882b" d="M10 13 20 10.5 7 21Z"/>${t}`),Oe=V(E(`credits`)),ke={energy:V(E(`power`)),water:V(E(`water`)),crystal:V(E(`vesper`))},K=`<ellipse cx="12" cy="12" rx="10.5" ry="4.6" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="10.5" ry="4.6" transform="rotate(-45 12 12)"/>`,Ae={army:H(`<path d="M3 16h18v4H3zM6 16V9h12v7M9 9V5h6v4M15 5h6"/><path d="M7 20v2m10-2v2"/>`),energy:De(`currentColor`,`<path fill="#ffad26" d="M10 10h3l-2 3H6Z"/>`),water:G(Te,`currentColor`,`<path fill="#1786df" d="M5.5 15q6 4 13-3a6.75 6.75 0 0 1-13 3Z"/><path d="M8 14q0-2 3-5" stroke="#f5ffff" stroke-width="2.5"/><path d="M10 18q3 1 6-2" stroke="#76eeff" stroke-width="1.75"/>`),defense:G(W,`currentColor`,`
    <path fill="#dd444f" d="M12 3 20 6v5q0 6-8 10Z"/>
    <path fill="#ffdbb5" d="M4 6 12 3V5L6 7v5l-2-1Z"/>
    <path d="m7 13 5-4 5 4" stroke="#162844" stroke-width="2.6"/>`),science:V(`
    <g stroke="#101f39" stroke-width="4">${K}</g>
    <g stroke="currentColor" stroke-width="1.8">${K}</g>
    <circle cx="12" cy="12" r="3.6" fill="#ffd259" stroke="#101f39" stroke-width="1.75"/>
    <circle cx="11" cy="11" r="1.15" fill="#fff9d9"/>`)},q=[null,`energy`,`liquids`,`indigo`];function je(e,t=!0){let n=t?q:q.filter(e=>e!==`indigo`);return n[(n.indexOf(e)+1)%n.length]}var Me=e=>ce(e)||se(e)||le(e)||e===`booster`||e===`alternator`||e===`burner`,Ne=e=>e===`belt`||b(e);function J(e){return Me(e)?`energy`:C(e)?`liquids`:Ne(e)?`indigo`:null}function Pe(e){if(!e)return null;if(e===`extractor`||e===`connector`)return`liquids`;let t=J(e);return t===`liquids`?null:t}var Fe=(e,t)=>t===`hq`||J(t)===e||t===`alternator`&&e===`liquids`,Ie={energy:{name:`Energy`,color:`#ffd35c`,legend:`Packets: yellow raw energy in · blue energy out · green build · orange ammo · orchid Gate`},liquids:{name:`Liquids`,color:`#5fe0ff`,legend:`Water and gel: Extractors and pumps feed every line they join`},indigo:{name:`Vesper`,color:`#b18cff`,legend:`Vesper: Lifts load cubes, belts carry them to the HQ bank`}},Le=[`Water`,`Pyro`,`Electro`,`Cryo`],Y=(e,t,n=t+`s`)=>e+` `+(e===1?t:n),Re={water:[`Tower`,`Towers`],mortar:[`Mortar`,`Mortars`],pyro:[`reactor`,`reactors`],cryo:[`reactor`,`reactors`],electro:[`reactor`,`reactors`]};function ze(e){let t=new Map;for(let n of e){let[e,r]=Re[n]??[`machine`,`machines`],i=t.get(e)??{n:0,one:e,many:r};i.n++,t.set(e,i)}return[...t.values()].sort((e,t)=>t.n-e.n).map(e=>Y(e.n,e.one,e.many)).join(`, `)}function Be(e,t){if(!e||!t||e===`energy`)return[];let n=t.nodes.filter(e=>e.health>0&&e.progress>=1);return e===`liquids`?Ve(n,t.pipes??[],t.pump):He(n)}function Ve(e,t,n){let r=e.filter(e=>C(e.kind)),i=new Set(r.map(e=>e.id)),a=t.filter(e=>e.built&&i.has(e.from)&&i.has(e.to)),o=new Set,s=[],c=de({nodes:e,pipes:a,pump:n}).filter(e=>e.short);for(let e of r){if(o.has(e.id))continue;let t=ue(r,a,e.id);for(let e of t)o.add(e.id);let n=t.filter(pe),i=t.filter(e=>fe(e.kind));if(!n.length&&!i.length)continue;if(!n.length){for(let e of i)s.push({x:e.x,z:e.z,text:ae?`Dry · not on a water line`:`Dry · no Extractor in reach`,tone:`warn`});continue}let l=Ue(t);if(!i.length){s.push({...l,text:`Feeds nothing yet`,tone:`warn`});continue}let u=c.find(t=>t.ids.has(e.id)),d=n.find(e=>e.liquid)?.liquid??0,f=n.filter(e=>e.kind===`alternator`).length,p=n.length-f,m=d?Y(p,`pump`):[p?Y(p,`Extractor`):``,f?Y(f,`Alternator`):``].filter(Boolean).join(`, `);s.push({...l,text:Le[d]+` line · `+m+` → `+ze(i.map(e=>e.kind))+(u?` · needs `+u.wants:``),tone:u?`warn`:`ok`})}return s}function He(e){let t=e.filter(e=>e.kind===`belt`),n=new Map(t.map(e=>[S(e.x,e.z),e])),r=new Set(t.map(e=>{let t=ne(e);return S(t.x,t.z)}).filter(e=>n.has(e))),i=e.filter(oe),a=new Map(e.filter(e=>b(e.kind)).map(e=>{let t=x(e,`out`);return[S(t.x,t.z),e]})),o=[];for(let n of t){if(r.has(S(n.x,n.z)))continue;let t=ie(e,n),i=a.get(S(n.x,n.z)),s=(n.x+t.end.x)/2,c=(n.z+t.end.z)/2,l=i?`Lift → `:``,u=Y(t.tiles,`belt`);t.toHq?o.push({x:s,z:c,text:l+u+` → HQ`,tone:`ok`}):o.push({x:t.end.x,z:t.end.z,text:l+u+` · dead end`+(t.gap>0&&t.gap<=2?`, `+Y(t.gap,`tile`)+` short`:``),tone:`warn`})}for(let[e,t]of a){let r=x(t,`out`);!n.has(e)&&!re(r,i)&&o.push({x:t.x,z:t.z,text:`Lift · no belt way to the HQ`,tone:`warn`})}return o}var Ue=e=>({x:e.reduce((e,t)=>e+t.x,0)/e.length,z:e.reduce((e,t)=>e+t.z,0)/e.length}),We={swarmer:`Crawler swarms`,drones:`Repair drones`,tankbay:`Big tank`,barracks:`Marines`,swarm:`Spider swarms`,repair:`Repair drones`,heavy:`Tanks`,mech:`Mech`,heliport:`Drone squad`,bomber:`Bomber`},Ge=e=>T(e)&&(e!==`heliport`||p),X=`Send the drone to a spot
Explores again after `+w.hold+` s including travel`;function Ke(e,t){let n=t?.silos?.find(t=>t.id===e.id)?.drone;return{disabled:e.progress>=1&&(!n||n.state===`down`),status:e.progress<1?`Building`:e.online?n?n.state===`down`?`Rebuilding`:n.state===`launch`?`Launching`:n.goal?.sent?n.state===`hover`?`Holding position`:`Drone sent`:`Exploring`:`Waiting`:`No power`}}function qe(e,t){if(t===`t`)return e===`bomber`?`carpet`:`target`;if(t===(u?`g`:`d`))return e===`bomber`?`dive`:`defend`;if(t===`p`)return`pause`}var Z={docked:`Ready`,spin:`Starting`,lift:`Launching`,outbound:`Outbound`,drop:`Run`,return:`Returning`,land:`Landing`},Q=e=>Math.max(0,Math.min(100,Math.round(e*100))),$=e=>e[0].toUpperCase()+e.slice(1);function Je(e,t){let n=[],r=1,i=1,a,o=`Waiting`;if(e.kind===`heliport`){let i=t.heliports?.find(t=>t.id===e.id);r=i?.cap??g(e),a=i?.rebuild?.progress;for(let e of i?.craft??[]){let t=te.salvosPerCraft;n.push({label:e.state===`docked`&&e.ammo<t?`Reloading`:Z[e.state],health:e.hp&&e.maxHp?e.hp/e.maxHp:void 0,ammo:e.ammo,capacity:t,...e.relayShield!==void 0&&{relayShield:e.relayShield}})}}else if(e.kind===`bomber`){let r=t.strikes?.find(t=>t.id===e.id),i=r?.craft;if(a=r?.rebuild?.progress,i){let t=e.charge/v.bomber.energyPerShot;n.push({label:i.state===`docked`&&t<1?`Reloading`:Z[i.state],charge:t,health:i.hp&&i.maxHp?i.hp/i.maxHp:void 0,...i.relayShield!==void 0&&{relayShield:i.relayShield}})}}else{let s=t.support?.find(t=>t.id===e.id),c=e.kind,l=c===`mech`?1:c===`swarmer`||c===`barracks`||c===`tankbay`||c===`drones`||c===`heavy`?y[c].limit:y.swarm.limit;i=c===`barracks`?y.barracks.marines:s?.individual?c===`swarmer`?y.swarmer.crawlers:y.swarm.spiders:1,r=s?.cap??(l+(e.capBonus??0))*i,a=s?.rebuild,e.kind===`mech`&&s&&(o=s.status);for(let r of s?.units??[]){let i=r.lock===void 0?void 0:t.cinder?.enemies.find(e=>e.id===r.lock),a=e.spot&&Math.hypot(r.x-e.spot.x,r.z-e.spot.z)<=12,o=r.kind===`drone`&&s?.shots.some(e=>e.unit===r.id&&e.kind===`repair`),c=r.launch===void 0?r.refit?`Refit `+Math.ceil(r.refit)+` s`:r.dry?`Needs liquid`:o?`Repairing`:i?`Locked · `+$(i.kind):r.cooldown&&r.cooldown>0?r.repair?`Repairing`:`Fighting`:e.mode===`target`?a?`Patrolling`:r.kind===`drone`?`Flying`:`Marching`:`Defending`:`Launching`;n.push({label:c,health:r.hp/r.maxHp,...r.relayShield!==void 0&&{relayShield:r.relayShield},...r.kind===`mech`&&r.launch===void 0&&{cooldown:r.cooldown??0,attack:r.attack}})}}if(n.length<r){let t=e.paused?`Paused`:a===void 0?o:`Building `+Q(a)+`%`;for(let e=0;e<i&&n.length<r;e++)n.push({label:t,rebuild:a});for(;n.length<r;)n.push({label:`Queued`})}return n}export{ge as S,Oe as _,qe as a,k as b,Ge as c,Fe as d,J as f,ke as g,Ee as h,Ke as i,Ie as l,je as m,Q as n,We as o,Be as p,X as r,Je as s,$ as t,Pe as u,Ae as v,he as x,Ce as y};