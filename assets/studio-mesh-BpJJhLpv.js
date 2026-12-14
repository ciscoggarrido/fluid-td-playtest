import{$ as e,A as t,At as n,B as r,Bt as i,E as a,Et as o,F as s,Gt as c,H as l,Ht as u,I as d,J as f,L as p,M as m,O as h,Q as g,R as _,Rt as v,S as y,St as b,U as x,Ut as S,Vt as C,Wt as w,Y as T,Z as E,bt as D,c as O,dt as k,et as A,g as j,gt as M,i as N,it as P,kt as F,l as I,p as ee,rt as te,s as ne,u as L,ut as re,x as ie,z as ae,zt as oe}from"./three.module-Bz5WhOuD.js";import{t as se}from"./RoundedBoxGeometry-DA0SUi6k.js";import{B as ce,C as le,D as ue,L as de,M as fe,T as pe,V as me,d as he,g as ge,l as _e,m as ve,v as ye,z as be}from"./lake-site-B1BBjHuv.js";import{n as xe,p as Se,t as R}from"./world-Vpkv65J-.js";import{A as Ce,B as we,E as Te,F as Ee,H as De,I as Oe,L as ke,M as Ae,N as je,O as z,P as Me,R as Ne,T as Pe,c as Fe,k as Ie,q as Le,r as Re,v as ze}from"./sky-BTiof9sS.js";import{f as Be}from"./demo-CbX7qQz1.js";import{A as Ve,C as He,M as Ue,N as We,S as Ge,T as Ke,_ as qe,a as Je,c as Ye,d as Xe,f as Ze,g as Qe,h as $e,i as et,j as B,k as tt,l as nt,n as rt,o as it,p as at,r as ot,s as st,t as ct,u as lt,v as ut,w as dt,y as ft}from"./pines-Bufvu_mb.js";var pt=new Map;function mt(e,t=0){let n=we(e),r=e+`:`+(e===`heliport`||n?t%2:0),i=pt.get(r);if(i)return i;let a=[],o=ke(e);for(let r=0;r<z;r++){let i=Me(r)-(o||n&&t%2==1?1:0),s=Ee(r)-(o||n&&t%2==0?1:0),c=ze(e,i,s,0,[],()=>!1,t);if(c.reason||c.pad?.x!==i||c.pad.z!==s)continue;let l=Pe(e,i,s,t),u=e===`heliport`?Le(i,s,t):n?De(i,s,t):o?Ne(i,s):[{x:i,z:s}];a.push({i:r,foot:u.map(e=>je(e.x,e.z)),ink:l&&l.high-l.low>.045?2:1})}return pt.set(r,a),a}function ht(e,t,n,r){let i=new Uint8Array(z);for(let e of n)e.health>0&&e.x>=0&&e.z>=0&&e.x<Ce*2&&e.z<Ie*2&&(i[je(e.x,e.z)]=1);let a=new Int8Array(z),o=new Uint8Array(z),s=0,c=0;for(let{i:n,foot:l,ink:u}of mt(e,t))l.some(e=>i[e]||(a[e]||=r(Me(e),Ee(e))?1:-1)===1)||(o[n]=u,s++,u===2&&c++);return{field:o,available:s,leveling:c,dots:ke(e)||e===`heliport`||we(e)}}var gt=new Uint8Array(z),_t=new y(gt,Ce,Ie,D,u);_t.minFilter=_t.magFilter=P,_t.generateMipmaps=!1,_t.needsUpdate=!0;var vt={value:_t},yt={value:0};function bt(e,t,n=0){if(yt.value=e?e.dots?t===`heliport`?2:we(t??``)?4+n%2:3:1:0,e)for(let t=0;t<z;t++){let n=e.field[t]*105;if(gt[t]!==n){for(let n=t;n<z;n++)gt[n]=e.field[n]*105;_t.needsUpdate=!0;break}}}var xt=`
uniform sampler2D surveyInk;
uniform float surveyShape;
void paintBuildSurvey(inout vec3 lit,vec3 world){
  if(surveyShape<.5||world.y<.04)return;
  vec2 p=world.xz;
  vec2 extent=vec2(${Ce}.,${Ie}.);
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
    lit=mix(lit,tone,.23+.06*band);
    lit=mix(lit,rim,border*.44+pin*.22);
  }else{
    float diamond=1.-smoothstep(.18,.19+aa,local.x+local.y);
    lit=mix(lit,rim,diamond*.82);
  }
}
`,St={queued:new j(`#ffc367`),building:new j(`#71f6e1`),powered:new j(`#5ed3b3`),offline:new j(`#abc5e2`),damage:new j(`#ff866a`)},Ct=new j(`#fff4bf`);function wt(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var Tt=new k(1,1),Et=`
  uniform float lift, glyph;
  varying vec2 mark;
  void main(){
    vec4 origin=modelViewMatrix[3];
    vec4 top=origin+modelViewMatrix[1]*(lift/length(modelViewMatrix[1].xyz));
    float viewHeight=2.*max(.01,-top.z)/projectionMatrix[1][1];
    float scale=clamp(1.23,.024*viewHeight,.072*viewHeight);
    mark=vec2(uv.x-.5,uv.y*1.37-.87);
    top.x=origin.x*top.z/min(origin.z,-.01);
    if(glyph>3.5){
      scale=clamp(1.82,.039*viewHeight,.095*viewHeight);
      top.xy+=scale*vec2(mark.x,mark.y+.27);
    }else top.xy+=scale*vec2(mark.x,mark.y+.71);
    gl_Position=projectionMatrix*top;
  }
`,Dt=`
  uniform vec3 hue;
  uniform float delivered, inbound, hit, glyph, clock;
  varying vec2 mark;
  float soft(float d,float w){return 1.-smoothstep(-w,w,d);}
  float stroke(vec2 p,vec2 a,vec2 b,float radius,float w){
    vec2 v=b-a;
    vec2 near=a+v*clamp(dot(p-a,v)/dot(v,v),0.,1.);
    return soft(length(p-near)-radius,w);
  }
  void main(){
    vec2 p=mark;
    float r=length(p);
    float px=clamp(fwidth(p.x),.004,.105);
    float aa=.63*px;
    if(glyph>3.5){
      // A damaged defense has a gauge, not a second disc competing with
      // its firing animation. Preserve a small pause mark for a broken link.
      float halfWidth=glyph>4.5?.377:.467;
      vec2 q=vec2(p.x+.467-halfWidth,p.y);
      float capsule=length(vec2(max(0.,abs(q.x)-halfWidth+.08),q.y));
      float ink=soft(capsule-.091,aa);
      float level=clamp(delivered,0.,1.);
      float fill=soft(capsule-.057,aa)*soft(q.x-(2.*level-1.)*(halfWidth-.027),aa);
      float tick=soft(abs(fract(2.*q.x/(halfWidth-.027)+.5)-.5)-.056,aa);
      vec3 life=mix(vec3(1.8,.081,.035),vec3(1.65,.71,.041),smoothstep(.21,.56,level));
      life=mix(life,vec3(.11,1.34,.57),smoothstep(.58,.8,level));
      vec3 color=mix(vec3(.012,.009,.031),life*(1.+p.y*4.-.34*tick+.56*hit),fill);
      color+=vec3(.6,.22,.11)*hit;
      if(glyph>4.5){
        float pause=stroke(vec2(abs(p.x-.383),p.y),vec2(.042,-.047),vec2(.042,.047),.023,aa);
        ink=max(ink,soft(length(p-vec2(.383,0.))-.101,aa));
        color=mix(color,vec3(1.9,.75,.19),pause);
      }
      gl_FragColor=vec4(color,ink);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return;
    }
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
    float accent=0., icon=0.;
    if(glyph<.5) {
      // The unfilled arcs and three dots are still legible with motion off.
      accent=.11+.89*soft(.134-abs(fract(arc*4.+.5)-.5),aa);
      // A paused or disconnected build keeps the delivered arc, in amber.
      if(delivered>0.)accent=.15+.85*soft(arc-delivered,aa*.47);
      vec2 dotAt=vec2(abs(p.x)-.132,p.y);
      icon=soft(min(r,length(dotAt))-.044-.008*wide,aa);
    } else {
      float tip=clamp(delivered,0.,1.);
      float reserve=clamp(tip+inbound,0.,1.);
      float span=soft(arc-tip,aa*.47);
      float flight=soft(arc-reserve,aa*.47);
      float glint=pow(.5+.5*cos((arc-tip)*6.2831853-clock*4.),4.);
      accent=mix(.14,.43+.28*glint,flight);
      accent=mix(accent,1.,span);
      if(glyph<1.5) {
        // Rising pair; only an actual packet can kick the leading chevron.
        vec2 u=vec2(abs(p.x),p.y-.023*hit);
        icon=stroke(u,vec2(0.,.114),vec2(.125,.021),.039,aa);
        icon=max(icon,stroke(u,vec2(0.,-.032),vec2(.125,-.125),.039,aa)*(.74+.26*hit));
      }else if(glyph<2.5) {
        icon=stroke(vec2(abs(p.x),p.y),vec2(.079,-.102),vec2(.079,.102),.042,aa);
        if(delivered==0.)accent=.26+.53*soft(abs(p.y)-.19,aa);
      }else {
        icon=max(stroke(p,vec2(0.,.141),vec2(0.,-.015),.047,aa),
                 soft(length(p+vec2(0.,.144))-.05,aa));
      }
    }
    vec3 ink=vec3(.009,.027,.049)+hue*(.012+.048*smoothstep(-.19,.34,p.y));
    vec3 color=mix(hue,ink,glass);
    color=mix(color,hue*(1.24+.34*hit),core*accent);
    color=mix(color,pearl*1.08,icon);
    color+=hue*(.72*disk+.68*ray)+pearl*.72*well;
    float alpha=max(glass*.97,max(halo*(.26+.08*hit),.18*stem+.16*ray+.71*well+.69*disk));
    gl_FragColor=vec4(color,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Ot(t){let n={hue:{value:St.queued},lift:{value:0},glyph:{value:0},delivered:{value:0},inbound:{value:0},hit:{value:0},clock:{value:0}},r=new e(Tt,new o({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:Et,fragmentShader:Dt}));return r.visible=!1,r.frustumCulled=!1,r.renderOrder=3,{badge:r,meter:n,height:t===`heliport`?2.98:t===`turret`?1.24:t===`water`?1.86:t===`mortar`?3.28:t===`powercell`?2.46:t===`booster`?3.91:t===`pole`?3.38:2.08}}var kt={place:St.queued,ready:St.building,damage:St.damage,offline:St.offline,loss:St.damage},At=new b(.68,1.14,40);function jt(t){let n=new o({uniforms:{tint:{value:kt[t]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),r=new e(At,n);return r.rotation.x=-Math.PI*.5,r}var Mt=new Uint8Array(z*4),Nt=new y(Mt,Ce,Ie,M,u);Nt.minFilter=Nt.magFilter=P,Nt.generateMipmaps=!1,Nt.needsUpdate=!0;var Pt={value:Nt},Ft={value:0},It={value:new c(0,0,6,0)};function Lt(e,t,n=12){if(Ft.value=Number(!!e),e){It.value.set((t?.x??0)/2,(t?.z??0)/2,n/2,Number(!!t));for(let t=0;t<e.length;t++)if(Mt[t]!==e[t]){Mt.set(e),Nt.needsUpdate=!0;break}}}var Rt=`
  if(planVisible>.5){
    vec4 ink=texture2D(planField,cellUV);
    vec4 nearX=texture2D(planField,cellUV+vec2(f.x<.5?-1.:1.,0.)/sizeClaim);
    vec4 nearY=texture2D(planField,cellUV+vec2(0.,f.y<.5?-1.:1.)/sizeClaim);
    vec4 lip=max(step(vec4(.2),ink-nearX)*(1.-smoothstep(.055,.105,seam.x)),
                 step(vec4(.2),ink-nearY)*(1.-smoothstep(.055,.105,seam.y)));
    // One diagonal per tile survives the wide camera. The two directions
    // distinguish a queued plan from the footprint shared with a new site.
    float thinHatch=1.-smoothstep(.035,.115,abs(fract(p.x+p.y)-.5));
    float crossHatch=1.-smoothstep(.035,.115,abs(fract(p.x-p.y)-.5));
    float stitch=step(.24,fract((p.x+p.y)*2.8));
    float survey=step(.22,ink.r);
    float isolated=step(.8,ink.r);
    vec3 goldInk=vec3(.99,.74,.28);
    turf=mix(turf,goldInk,area*.08+outline*.34);
    vec3 honey=mix(goldInk,vec3(.99,.60,.34),isolated);
    turf=mix(turf,honey,survey*min(1.,.16+.40*thinHatch+.22*isolated*crossHatch+.67*lip.r*stitch));
    float fire=step(.22,ink.b);
    float future=step(.8,ink.b);
    vec3 plum=mix(vec3(.21,.32,1.),vec3(.63,.35,1.),future);
    turf=mix(turf,plum,fire*min(1.,.18+.14*tipMarks+.27*future*thinHatch+.68*lip.b*mix(1.,stitch,future)));
    float overlap=1.-step(.60,ink.g);
    float newGround=step(.29,ink.g);
    vec3 mint=vec3(.44,1.,.88);
    vec3 cyan=mix(mint,vec3(.64,.82,1.),overlap);
    turf=mix(turf,cyan,newGround*min(1.,.19+.66*lip.g+.41*bracket+.31*overlap*crossHatch));
    float gunNow=step(.29,ink.a);
    float sharedFire=1.-step(.7,ink.a);
    turf=mix(turf,mix(mint,vec3(.52,.78,1.),sharedFire),
             gunNow*min(1.,.16+.16*tipMarks+.79*lip.a+.30*sharedFire*crossHatch));
    float reachError=abs(length(p-planCable.xy)-planCable.z);
    float reachInk=(1.-smoothstep(.034,.079+min(.06,fwidth(reachError)),reachError))*planCable.w;
    float reachDash=step(.46,fract((p.x+p.y)*2.7));
    turf=mix(turf,vec3(.84,.94,1.),reachInk*reachDash*.73);
  }
`;function zt(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`|quarry-placement-fire`,e.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,{planVisible:Ft,planField:Pt}),e.fragmentShader=`uniform sampler2D planField; uniform float planVisible;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        if(planVisible>.5){
          vec2 inkP=vBoxPos.xz/2.0;
          vec2 inkSize=vec2(${Ce}.0,${Ie}.0);
          vec2 inkUV=(floor(inkP)+.5)/inkSize;
          vec2 inkFrac=fract(inkP);
          vec2 inkSeam=min(inkFrac,1.-inkFrac);
          vec2 wetRange=texture2D(planField,inkUV).ba;
          vec2 wetX=texture2D(planField,inkUV+vec2(inkFrac.x<.5?-1.:1.,0.)/inkSize).ba;
          vec2 wetY=texture2D(planField,inkUV+vec2(0.,inkFrac.y<.5?-1.:1.)/inkSize).ba;
          vec2 wetLip=max(step(vec2(.2),wetRange-wetX)*(1.-smoothstep(.055,.105,inkSeam.x)),
                          step(vec2(.2),wetRange-wetY)*(1.-smoothstep(.055,.105,inkSeam.y)));
          float queued=step(.8,wetRange.x);
          float sharedFire=1.-step(.7,wetRange.y);
          vec2 hatch=1.-smoothstep(vec2(.035),vec2(.115),abs(fract(inkP.x+vec2(inkP.y,-inkP.y))-.5));
          outgoingLight=mix(outgoingLight,mix(vec3(.25,.33,1.),vec3(.64,.36,1.),queued),
            step(.22,wetRange.x)*(.07+.60*wetLip.x+.12*queued*hatch.x));
          outgoingLight=mix(outgoingLight,mix(vec3(.44,1.,.88),vec3(.52,.78,1.),sharedFire),
            step(.29,wetRange.y)*(.11+.68*wetLip.y+.14*sharedFire*hatch.y));
        }
        #include <opaque_fragment>
      `)}}var Bt=new Uint8Array(z*4),Vt=new y(Bt,Ce,Ie,M,u);Vt.minFilter=Vt.magFilter=f,Vt.generateMipmaps=!1,Vt.needsUpdate=!0;var Ht={value:Vt},Ut={value:0},Wt=[`Claimed Turf`,`Survey Mesh`,`Signal Seeds`,`Stitched Border`],Gt={value:0},Kt={value:0};function qt(e){let t=Wt.indexOf(e);t>=0&&(Gt.value=t)}var Jt=new Uint8Array(z),Yt,Xt=new Uint8Array(z),Zt=new Float32Array(z).fill(-10),Qt=new Float32Array(z).fill(-10),$t=1.8,en=0,tn=0,nn=new Uint8Array(z);function rn(e){let t=new Float32Array(z).fill(Math.SQRT2*Te);for(let n of e.nodes)if(n.kind===`pylon`&&n.online&&n.progress===1)for(let e of Ae(n.x,n.z))t[e]=Math.min(t[e],Math.hypot(Me(e)-n.x,Ee(e)-n.z));return t}function an(e,t){Qt[e]<-9&&tn++,Qt[e]=en+t*.09,Zt[e]=en}function on(){if(!Yt)return;let e=rn(Yt);for(let t=0;t<z;t++)Xt[t]&&an(t,e[t]);ln()}function sn(e){Yt=e;let t=!1,n;for(let r=0;r<z;r++){let i=e.wetTiles[r];Jt[r]!==i&&(Jt[r]=i,t=!0);let a=e.claimedTiles[r];Xt[r]!==a&&(a&&en-Zt[r]>$t&&an(r,(n??=rn(e))[r]),!a&&Qt[r]>-9&&(Qt[r]=-10,tn--),Xt[r]=a,t=!0)}t&&ln()}function cn(e){en+=e,Kt.value=en,tn>0&&ln()}function ln(){Ut.value=Number(Xt.includes(1)||nn.includes(1));for(let e=0;e<z;e++){let t=en-Qt[e],n=e*4,r=.83;Qt[e]>-9&&t>=r&&(Qt[e]=-10,tn--),Bt[n]=Xt[e]*255,Bt[n+1]=nn[e]*255,Bt[n+2]=Xt[e]&&t>=0&&t<r?Math.round(255*Math.sin(t/r*Math.PI)**1.65):0,Bt[n+3]=Jt[e]*255}Vt.needsUpdate=!0}var un={warmth:`vec3 warm=turf*vec3(1.34,1.10,.64)+vec3(.118,.045,.009);
          turf=mix(turf,warm,area*.72);`,survey:`turf=mix(turf,vec3(.67,.77,.25),area*.14);`,seed:`turf=mix(turf,turf*vec3(1.18,1.075,.73)+vec3(.035,.025,0.),area*.58);`,pulse:`turf+=vec3(.119,.083,.012)*glint*area;`},dn=`
      // Visuals are filtered in world space; all four share one authoritative mask.
      vec2 sizeClaim=vec2(${Ce}.0,${Ie}.0);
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
          ${un.warmth}
          turf=mix(turf,amber,outline*.23);
          ${un.pulse}
        } else if(harvestStyle<1.5){
          // Matte chalk grid, with brighter corner pins and a sweep on capture.
          ${un.survey}
          turf=mix(turf,vec3(.84,.9,.48),gridInk*area*.27);
          turf=mix(turf,amber,tipMarks*outline*.76+outline*.11);
          float scan=sin(p.y*4.8+harvestClock*3.1)*.5+.5;
          turf+=vec3(.28,.28,.09)*area*gridInk*pow(scan,9.)*glint;
        } else if(harvestStyle<2.5){
          // Orderly ground-level seeds, not airborne particles; a wider traveling pulse.
          ${un.seed}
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
        ${Rt}
        diffuseColor.rgb=turf;
      }
`,fn={value:1},pn=e=>{fn.value=+e},mn=R.cols+1,hn=R.rows+1;function gn(){let e=new Uint8Array(mn*hn*4),t=new Uint8Array(e.length),n=new y(e,mn,hn);n.generateMipmaps=!1,n.needsUpdate=!0;let r={value:0},i=!1;function a({x:e,y:n,z:r},a){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=R.cols||s<0||s>=R.rows||n<0)return;let c=4*(s*mn+o),l=a===`damage`?64:a===`offline`?32:a===`building`?128:0,u=1+Math.round(n/(2*ye))+l;t[c]=t[c+4+1]=t[c+mn*4+2]=t[c+(mn+1)*4+3]=u,i=!0}function o(){if(i||r.value){r.value=Number(i);for(let r=0;r<e.length;r++)if(e[r]!==t[r]){e.set(t),n.needsUpdate=!0;break}t.fill(0),i=!1}}return{texture:n,visible:r,stamp:a,finish:o}}var _n=gn(),vn={value:0},yn={value:1},bn={value:new c(0,0,0,0)};function xn(e,t=[]){let n=0,r=yn.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3){let t=Math.floor((i.x-e.x)/2)+r,a=Math.floor((i.z-e.z)/2)+r,o=a===-1?t:a===6?6+t:t===-1?12+a:18+a;n|=1<<o;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?bn.value.set(e.x/2,e.y/2,e.z/2,n):bn.value.w=0,n}var Sn={value:new c},Cn={value:new j};function wn(e,t){!e||!t?Sn.value.w=0:(Sn.value.set(e.x/2,e.y/2,e.z/2,1),Cn.value.set(t))}var Tn=`
uniform float grid, harvestStyle, harvestClock, harvestVisible, planVisible;
uniform sampler2D harvestField, planField;
uniform vec4 planCable;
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
        lit=mix(lit,vec3(.245,1.19,1.24),idle*(.056*fill+.69*corner));
      }
    }
  }
  if(siteVisible>.5) {
    vec2 k=floor(p+.5);
    vec4 codes=floor(texture2D(siteCorners,(k+.5)/vec2(${mn}.,${hn}.))*255.+.5);
    // Reject a different shelf, even a blade overlapping a lower ledge.
    vec4 tier=(mod(codes,16.)-1.)*${ye};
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
      lit*=1.-bloom*.24;
      lit+=hue*bloom*(.08+.21*weight);
      lit=mix(lit,nap*mix(hue,vec3(1.),.14*corner+.12*pulse)*1.48,line*weight*.89);
    }
  }
  if(cursorPad.w>.5 && abs(shelf-cursorPad.y)<.04) {
    float radius=abs(length(p-cursorPad.xz)-.466);
    float ring=1.-smoothstep(.033-aa,.049+aa,radius);
    lit+=cursorHue*(1.-smoothstep(.03,.121,radius))*.23;
    lit=mix(lit,cursorHue*1.14,.77*ring);
  }
}
`;function En(e,t=!1,n=!1){Object.assign(e.uniforms,{grid:fn,harvestField:Ht,harvestStyle:Gt,harvestClock:Kt,harvestVisible:Ut,planField:Pt,planVisible:Ft,planCable:It,siteCorners:{value:_n.texture},siteVisible:_n.visible,siteClock:vn,siteMint:{value:St.building},siteAmber:{value:St.queued},cursorPad:Sn,cursorHue:Cn,shore:bn,shoreSize:yn,siteLost:{value:St.offline},siteDamage:{value:St.damage}}),n&&Object.assign(e.uniforms,{surveyInk:vt,surveyShape:yt});let r=n&&!t?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=(n?xt+Tn.replace(`codes*=step(abs(tier-shelf),vec4(.03));`,``).replace(`abs(shelf-cursorPad.y)<.04`,`abs(shelf-cursorPad.y)<.28`):Tn)+e.fragmentShader.replace(r,`
      ${r}
      float shelf=${t?`rootY`:`here.y`};
      vec2 receiver=here.xz;
      ${t?`
        if(grid+harvestVisible+planVisible+siteVisible+cursorPad.w+shore.w>.5) {
          vec3 ray=vViewPosition*mat3(viewMatrix);
          receiver-=ray.xz*(.923*clamp(here.y-shelf,0.,.20)/max(ray.y,.25*length(ray)));
        }
      `:``}
      if(grid+harvestVisible+planVisible>.5) {
        vec2 p=receiver;
        vec2 a=abs(fract(p-.5)-.5)/max(fwidth(p),vec2(.0001));
        float line=1.-smoothstep(.1,1.,min(a.x,a.y));
        diffuseColor.rgb*=1.-grid*line*(shelf==0.?.22:.14);
        if(harvestVisible+planVisible>.5) {
          ${dn}
        }
      }
    `).replace(`#include <opaque_fragment>`,`
      ${n?`paintBuildSurvey(outgoingLight, here); if(shelf>=.04)`:``}castFloorLight(outgoingLight, receiver, shelf);
      #include <opaque_fragment>
    `)}var Dn=-1.35;function On(e){fn.value=Number(e)}var kn=`      float wave=sin(p.x*1.6+p.y*.8)*sin(p.y*2.3)+.6*sin(p.x*4.3-p.y);
      float grain=fract(52.982*fract(dot(floor(p*12.),vec2(.06711,.005837))));
      diffuseColor.rgb*=1.+.026*wave+.045*(grain-.5);
      if(here.y<-.1) {
        diffuseColor.rgb*=1.+.12*sin(p.y*4.+.4*wave)+.08*wave;
        diffuseColor.rgb+=.28*smoothstep(.95,1.,sin(p.y*8.+wave*.4))*smoothstep(.72,1.,sin(p.x*3.4+p.y));
      }`;function An(e,t){let n=new te({vertexColors:!0,roughness:.92,side:2});return(e||t)&&(n.customProgramCacheKey=()=>(e?.key??`quarry`)+(t?`-recess`:``)),n.onBeforeCompile=n=>{t&&(n.uniforms.recess={value:t}),e&&(n.uniforms.finishMask={value:e.mask}),e?.pigment&&(n.uniforms.groundPigment={value:e.pigment}),e?.footprint&&(n.uniforms.footprint={value:e.footprint}),n.vertexShader=`varying vec3 here;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position;`),n.fragmentShader=(t?`uniform vec3 recess;
`:``)+(e?.footprint?`uniform sampler2D footprint;
`:``)+(e?.pigment?`uniform sampler2D groundPigment;
`:``)+(e?`uniform sampler2D finishMask;
`:``)+`varying vec3 here;
`+n.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 p=here.xz;
      ${t?`if(dot(p-recess.xy,p-recess.xy)<recess.z*recess.z) discard;`:``}
      ${e?.paint??kn}
    `),En(n)},n}var jn=An(),Mn=new te({vertexColors:!0,side:2,roughness:1}),V=(e,t)=>new w(e[0],t,e[1]),Nn=e=>new j(e).toArray(),Pn=class{positions=[];colours=[];tri(e,t,n,r){this.positions.push(...e.toArray(),...t.toArray(),...n.toArray());let i=Nn(r);this.colours.push(...i,...i,...i)}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}mesh(n){let r=new L;r.setAttribute(`position`,new t(this.positions,3)),r.setAttribute(`color`,new t(this.colours,3)),r.computeVertexNormals();let i=new e(r,n);return i.receiveShadow=!0,i.castShadow=!0,i}},Fn=[`#995044`,`#cc6540`,`#e78443`,`#f8ac5c`,`#f6c27b`,`#d87a44`,`#f49a54`,`#ffc47c`];function In(e,t,n,r,i,a){let o=[Dn,-.88,-.47,-.23,.14,.25,.66,1,1.38,1.82,2,2.56,2.78,3.2,3.65,3.85,4.3,4.66,4.93,5.42,5.87,6.1,6.6],s=.22,c=Dn,l=Dn;for(let a=1;a<o.length&&(c<r-s||l<i-s);a++){let u=Math.min(r-s,o[a]),d=Math.min(i-s,o[a]);e.quad(V(t,c),V(n,l),V(n,d),V(t,u),Fn[(a-1)%Fn.length]),c=u,l=d}e.quad(V(t,r-s),V(n,i-s),V(n,i-.11),V(t,r-.11),r>0?`#955730`:`#c78451`),e.quad(V(t,r-.11),V(n,i-.11),V(n,i),V(t,r),a)}function Ln(e,n=Mn,r=!1){let i=new Pn,a=[],o=()=>{for(;a.length/2<i.positions.length/3;)a.push(-1,-1)};for(let t=1;t<e.length;t++){let n=e[t-1],s=e[t],c=(e,t)=>V(e.left,e.y).lerp(V(e.right,e.y),t),l=(e,t,l)=>{r&&(o(),a.push(e,n.t,e,s.t,t,s.t,e,n.t,t,s.t,t,n.t)),i.quad(c(n,e),c(s,e),c(s,t),c(n,t),l)};l(0,.045,`#ad6140`),l(.045,.095,`#fff1ab`),l(.095,.905,`#f8b955`),l(.905,.955,`#fff1ab`),l(.955,1,`#ad6140`),In(i,n.left,s.left,n.y,s.y,`#ffcd77`),In(i,n.right,s.right,n.y,s.y,`#ffcd77`)}let s=Math.sign(e.at(-1).y-e[0].y),c=Math.max(1,Math.round(e.length/Math.max(2,Math.round(e.length/22))));if(s&&e.length>18)for(let t=c;t<e.length-5;t+=c){let n=e[t],r=V(n.right,0).sub(V(n.left,0)).multiplyScalar(.5),a=V(e[t+1].centre,e[t+1].y).sub(V(e[t-1].centre,e[t-1].y)).normalize().multiplyScalar(s*Math.min(1,r.length())),o=(e,t)=>V(n.centre,n.y+.035).addScaledVector(r,e).addScaledVector(a,t);for(let e of[-1,1]){let t=[o(0,.08),o(e*.38,-.32),o(e*.38,-.08),o(0,.32)];e*s>0&&t.reverse(),i.quad(...t,`#fff5ce`)}}for(let t of[e[0],e.at(-1)])In(i,t.left,t.right,t.y,t.y,`#ffcd77`);let l=i.mesh(n);return r&&(o(),l.geometry.setAttribute(`uv`,new t(a,2))),l}function Rn(e,t,n){let r=new m,i=new Pn,a=new Pn,o=e.ramps.map(t=>de(e,t)),s=Oe(e,o.map(le));for(let e of s){let t=ue(e.tier),n=e.polygons,r=e.tier===-1?`#17c7d1`:e.tier===0?`#edc692`:[`#94d659`,`#78cb55`,`#a2db4e`,`#8dd752`,`#76ca51`,`#a3d84a`,`#91d647`,`#89da52`,`#afe25a`][e.tier-1];for(let o of n){let n=o.map(e=>e.slice(0,-1).map(([e,t])=>new S(e,t))),s=F.triangulateShape(n[0],n.slice(1)),c=n.flat().map(e=>new w(e.x,t,e.y));for(let[e,t,n]of s)i.tri(c[e],c[n],c[t],r);for(let n of o)for(let i=1;i<n.length;i++)In(a,n[i-1],n[i],t,t,e.tier>0?`#57ac3d`:r)}}let c=i.mesh(t||n?An(t,n):jn),l=a.mesh(t?.walls??Mn);l.name=`Quarry wall faces`,r.add(c,l),o.forEach((e,n)=>{let i=Ln(e,t?.road,t?.laneUV);i.userData.ramp=n,r.add(i)});let u=ve(e);if(u.length){let e=new Pn;for(let{a:t,b:n,c:r}of u)e.tri(V(t.p,t.y),V(n.p,n.y),V(r.p,r.y),`#9e5746`);let n=e.mesh(t?.walls??Mn);n.userData.flareStamps=u.map(e=>e.stamp),r.add(n)}return t?.detail&&r.add(t.detail(s,o)),r}function zn(t){t.traverse(t=>{(t instanceof e||t instanceof l)&&t.geometry.dispose()}),t.clear()}var{hypot:Bn,floor:Vn,min:Hn,max:Un}=Math,Wn=w,H=e=>new j(e),Gn,Kn;function qn(e){let t=new A({vertexColors:!0,side:2});return t.name=e?`Whistlepine / split facets`:`Whistlepine / silk`,t.customProgramCacheKey=()=>t.name,t.onBeforeCompile=e?e=>{e.uniforms.pigment={value:Ve()},e.vertexShader=`varying vec2 shale;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
shale=uv;`),e.fragmentShader=`varying vec2 shale; uniform sampler2D pigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // A single unwrapped coordinate follows the entire exposed contour.
      // A corner cannot smear the grain to zero width as a planar decal can.
      vec4 striae=texture2D(pigment,vec2(.148*shale.x,.22*shale.y+.012*shale.x));
      vec4 flaw=texture2D(pigment,shale*vec2(.36,.489)+.35);
      // Broad tilt and pigment stay visible a little longer than the small
      // flakes. Avoid printing the grass's high-contrast comb onto rock.
      float tooth = (flaw.r-.5)*.062 + (flaw.g-.5)*.075 + (flaw.a-.5)*.31 +
        (striae.b-.51)*1.23 + (flaw.b-.51)*.48 + (striae.g-.5)*.12;
      diffuseColor.rgb *= max(.26,1.+tooth);
      float lens=abs(shale.y-.17*shale.x+.32*sin(shale.x*.39)+.17*striae.g);
      float oxide=1.-smoothstep(.019,.093,abs(fract(.62*lens)-.5));
      diffuseColor.rgb *= mix(vec3(1.),vec3(.99,.83,.68),oxide*smoothstep(.22,.74,striae.g)*.42);
      diffuseColor.rgb += vec3(.34,.207,.102) * max(0.,striae.b-.60);
    `)}:e=>{e.uniforms.pigment={value:Ve()},e.vertexShader=`varying vec3 sodP;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
sodP=position;`),e.fragmentShader=`varying vec3 sodP; uniform sampler2D pigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Fine marks roll down the front of a lock rather than ending at
      // the horizontal surface. Same mip chain as the painted sward.
      vec2 uv = vec2(sodP.x+.35*sodP.z, sodP.z-.71*sodP.y);
      vec4 ink=texture2D(pigment,uv*vec2(.18,.29));
      diffuseColor.rgb *= 1.+(ink.r-.5)*.37 + (ink.g-.5)*.27;
    `)},t}function Jn(e){let t=new Float32Array(e.length*2);return t.set(e),t}var Yn=class{mineral;verts=0;count=0;pos=new Float32Array(12288);col=new Float32Array(12288);idx=new Uint32Array(12288);uv;jade;constructor(e=!1,t=!1){this.jade=t,this.mineral=e,e&&(this.uv=new Float32Array(8192))}push(e,t,n,r=0,i=0){let a=this.verts++,o=a*3;return o===this.pos.length&&(this.pos=Jn(this.pos),this.col=Jn(this.col),this.uv&&=Jn(this.uv)),this.uv&&(this.uv[2*a]=n??e.x-.78*e.z,this.uv[2*a+1]=e.y+.51*r+i),this.pos[o]=e.x,this.pos[o+1]=e.y,this.pos[o+2]=e.z,this.col[o]=t.r,this.col[o+1]=t.g,this.col[o+2]=t.b,a}tri(e,t,n){if(this.count===this.idx.length){let e=this.idx;this.idx=new Uint32Array(e.length*2),this.idx.set(e)}this.idx[this.count++]=e,this.idx[this.count++]=t,this.idx[this.count++]=n}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}mesh(){let t=this.mineral,n=new L;n.setAttribute(`position`,new I(this.pos.subarray(0,this.verts*3),3)),n.setAttribute(`color`,new I(this.col.subarray(0,this.verts*3),3)),this.uv&&n.setAttribute(`uv`,new I(this.uv.subarray(0,this.verts*2),2));let r=this.idx.subarray(0,this.count);n.setIndex(new I(this.verts<=65535?new Uint16Array(r):r,1)),n.computeBoundingSphere();let i=t?Kn??=qn(!0):Gn??=qn(!1),a=new e(n,i);return a.name=t?`Whistlepine / slab mantle`:`Whistlepine / wind-combed hem`,a.raycast=()=>{},a}},Xn=class{path;length;constructor(e){let t=e[0].s;this.path=e.map(e=>({...e,s:e.s-t})),this.length=this.path.at(-1).s}at(e){let t=this.path,n=0,r=t.length-1;for(e=Hn(this.length,Un(0,e));r-n>1;){let i=Vn((n+r)*.5);t[i].s>e?r=i:n=i}let i=t[n],a=t[r],o=(e-i.s)/(a.s-i.s||1),s=i.nx+(a.nx-i.nx)*o,c=i.nz+(a.nz-i.nz)*o,l=Bn(s,c)||1;return{x:i.x+(a.x-i.x)*o,z:i.z+(a.z-i.z)*o,nx:s/l,nz:c/l,s:e,y:i.y+(a.y-i.y)*o,floor:i.floor+(a.floor-i.floor)*o}}};function U(e,t,n,r=0){return new Wn(e.x+e.nx*t-e.nz*r,e.y+n,e.z+e.nz*t+e.nx*r)}var{cols:Zn,rows:Qn}=R,{sin:W,abs:$n,min:G,max:er,hypot:tr,ceil:nr}=Math,{lerp:K,clamp:rr,smoothstep:q}=E;function ir(e,t){let n=[],r=[],i=e.at(-1),a=t(i);for(let o of e){let e=t(o);if(a*e<0){let t=a/(a-e),s=[K(i[0],o[0],t),K(i[1],o[1],t)];n.push(s),r.push(s)}e>=0&&n.push(o),e<=0&&r.push(o),i=o,a=e}for(let t of[n,r]){let n=0;for(let e=0,r=t.length-1;e<t.length;r=e++)n+=(t[e][0]-t[r][0])*(t[e][1]+t[r][1]);if($n(n)<.074)return[e]}return[n,r]}var ar={recess:H(`#532e42`),shale:H(`#7a4d66`),iron:H(`#b35646`),coral:H(`#f2824b`),apricot:H(`#ffb666`),quartz:H(`#ffdda5`)},or={recess:H(`#766657`),shale:H(`#ae9b8b`),iron:H(`#d8b697`),coral:H(`#ffe0ba`),apricot:H(`#fff0d3`),quartz:H(`#fff9ec`)};function sr(e,t,n,r=0){let i=e.x+e.nx*n-e.nz*r,a=e.z+e.nz*n+e.nx*r;return i>.01&&i<Zn-.01&&a>.01&&a<Qn-.01&&$n(t.heightAt(i*2,a*2)/2-e.floor)<.012}function cr(e,t,n){let r=nr(e.length/.17),i=new Float32Array(r+1);for(let a=0;a<=r;a++){let o=e.at(e.length*a/r),s=t([o.x,o.z],[o.nx,o.nz],o.floor),c=.43;if(!n)c=.14;else if(o.floor<-.99)c=.095;else if(o.floor>0&&$n(o.floor/.75-Math.round(o.floor/.75))>.002)c=.032;else if(s>.01)c=G(.42,s+.03);else for(let e of[.105,.21,.33,.495])if(!sr(o,n,e)){c=er(.018,e-.136);break}i[a]=c}return t=>{let n=rr(t*r/e.length,0,r),a=G(r-1,Math.floor(n));return K(i[a],i[a+1],n-a)}}function lr(e,t,n,r,i=!1){let{batch:a,rim:o,offset:s,rng:c,limit:l,site:u}=e,{recess:d,shale:f,iron:p,coral:m,apricot:h,quartz:g}=a.jade?or:ar,_=0,v=0;for(let[e,n]of t)_+=e,v+=n;_/=t.length,v/=t.length;let y=o.at(_),b=y.y-y.floor,x=(c()-.26)*.236,S=(c()-.5)*.17,C=rr(.26+.44*(.57*y.nz-.72*y.nx)+r+.28*(c()-.5),0,1),w=q(C,.147,.88),T=f.clone().lerp(p,.18+.44*C).lerp(m,.81*w).multiplyScalar(.83+.224*c()),E=y.x*.47-y.z*.56+2.89*W(_*2.7+v*4.8),D=2.27*W(y.z*1.52+y.x*.72+v*7.37+_*.42),O=_+v*1.6,k=(e,t)=>{let r=o.at(e),a=r.y-r.floor,c=.031*W(e*3.1+t*5.6)+.012*W(e*9.68-t*4.6),u=K(r.y-G(.054,a*.17),r.floor-.003,t)+c*t*(1-t)*4*G(1,a),d=i?.068*(t-v)-.025*(e-_):rr((t-v)*x+(e-_)*S,-.079,.079),f=q(G(e,o.length-e),0,.46),p=q(r.y-u,.07,G(.36,.99*a)),m=er(.025,n+d+.075*(t-.34))*(.36+.64*f)*(.18+.82*p),h=s([r.x,r.z],[r.nx,r.nz],u),g=G(m,l(e),r.floor<-.99?.004+.095*(1-q(t,.32,1)):i?.43:.312),y=1-.984*q(h,0,.35)*q(t,.63,.988),b=.032*q(h,.04,.48)*q(t,.48,.93);return{at:e=>U(r,h+b+e*y,u-r.y),raise:g,u:E+e,slope:q(h,0,.71)*(1-.59*t)}},A=e=>{let t=.8*(1-q(e,.025,.31))+.55*q(e,.72,1);return T.clone().lerp(d,t).multiplyScalar(1-.12*e)},j=k(_,v),M=j.at(j.raise);T.lerp(h,.25*j.slope);let N=t.at(-1);for(let e of t){let t=e[0]-N[0],r=e[1]-N[1],o=tr(t,r*b);if(o<1e-4){N=e;continue}let s=rr(t/o,-1,1),l=s>.47&&N[1]+e[1]>.17,x=l?q(n,.179,.31)*q(s,.46,.91):0,S=rr(.57*C+.24*s+.13*r,.03,.95),E=er(x*(.13+.84*w),l?.23*S:.052*S),P=d.clone().lerp(p,.15+.24*E).lerp(m,.31*E),F=T.clone().lerp(f,.36*(1-S)).lerp(h,E*.86),I=F.clone().lerp(g,E*(.48+.38*w));N[1]>.99&&e[1]>.99&&(F.lerp(d,.64),I.lerp(d,.55));let ee=.89+.114*s+.17*r+c()*.129,te=a.push(M,A(v).multiplyScalar(.982+.018*ee),j.u,j.raise,D),ne=j.slope>0&&er(N[1],e[1])>.72,L=er(o>.57?3:1,nr(er($n(t)/(ne?.223:.48),$n(r)*b/.79))),re=.049+.021*v,ie=-1,ae=-1,oe=-1;for(let t=0;t<=L;t++){let n=G(.28,.164/o),r=L<3||t===0||t===L?t/L:K(n,1-n,(t-1)/(L-2)),s=K(N[0],e[0],r),c=K(N[1],e[1],r),l=k(s,c),d=.5+.5*W(s*9.3+c*17.4+O),f=+(t===0||t===L)*(.59+.41*d),p=re*(.41+.71*d+1.37*f),m=K(c,v,p),h=k(K(s,_,p),m),g=G(i?.044:.084,h.raise*.38)*f,b=G(l.raise*.74,.017+(.019+.005*x)*d+g),S=a.push(l.at(-.008),P,l.u,0,D),C=a.push(l.at(l.raise-b),F.clone().multiplyScalar(.74+.29*d),l.u,.51*l.raise,D),w=h.at(h.raise-g),T=a.push(w,I.clone().multiplyScalar(.72+.5*d-.31*f),h.u,h.raise,D),E=A(m).multiplyScalar(ee-.135*f).lerp(I,x*.16+.043),j=a.push(w,E,h.u,h.raise,D),M=k(K(s,_,.47),K(c,v,.47)),ne=a.push(M.at(M.raise),A(K(c,v,.47)).multiplyScalar(.69+.31*ee),M.u,M.raise,D);if(t&&(a.quad(ie,S,C,ae),a.quad(ae,C,T,oe),a.quad(j-5,j,ne,ne-5),a.tri(te,ne-5,ne)),u&&c>=.999&&y.floor>=0&&l.raise>.16){let e=l.at(l.raise);u.contact(e.x,e.z,y.floor,.38,151)}ie=S,ae=C,oe=T}N=e}}function ur(e,t,n){let{site:r,batch:i}=e,{recess:a,shale:o,iron:s,coral:c,apricot:l,quartz:u}=i.jade?or:ar;if(!r||t.floor<0||t.y-t.floor<.85||!fr(t,e))return;for(let e of[-.61,-.3,0,.3,.61])for(let n of[.14,.39,.61])if(!sr(t,r,n,e))return;let d=B(Math.round(t.x*17683+t.z*72787+t.s*103)),f=.24+d()*.117;for(let e=0;e<3;e++){let p=e===0?f:(.32+.26*d())*f,m=p*(.6+.43*d()),h=e===0?0:(e===1?-.34:.279)*n,g=e===0?.267:.41+.05*d(),_=(e,n,r)=>U(t,g+n*p,r*m-(t.y-t.floor),h+e*p),v=s.clone().lerp(l,.174+.26*d()),y=s.clone().lerp(o,.06+.36*d()),b=y.clone().lerp(a,.65),x=_(0,0,0);r.contact(x.x,x.z,t.floor,p*1.63+.13,196);let S=i.push(_(-.13,0,1.05),v),C=[[-1,-.38],[.49,-.55],[.95,-.22],[.88,.41],[-.61,.62],[-1,.29]],w=-1;for(let e=0;e<=C.length;e++){let[t,r]=C[e%C.length],a=.81-.28*t*n+.15*r,o=v.clone().multiplyScalar(.86+.14*t+.15*r),s=y.clone().lerp(c,.19+.17*t),l=_(t*.63+.13,r*.67,a),d=i.push(_(t,r,-.11),b);i.push(_(t*.88+.09,r*.97,a-.12),s),i.push(l,v.clone().lerp(u,.43)),i.push(l,o),e&&(i.quad(w,d,d+1,w+1),i.quad(w+1,d+1,d+2,w+2),i.tri(S,d+3,w+3)),w=d}}}function dr(e,t,n,r,i){let a=t.length;if(a<.11)return;let o={batch:e,rim:t,offset:n,rng:r,site:i,limit:cr(t,n,i)},s=r()*9,c=e=>.5+.109*W(s+e*.78)+.09*W(2*s-.28*e),l=0,u=0,d=2.1+r()*4,f=1.2+s*.18;for(;l<a-1e-4;){let e=t.at(l),n=e.y-e.floor,p=.94+.31*G(n,2.4)+r()**1.14*1.94,m=G(a,l+p);for(let n=l+.66;n<m;n+=.18){let r=t.at(n);if(r.nx*e.nx+r.nz*e.nz<.812){m=n;break}}a-m<.57&&(m=a);let h=W(s+.59*m),g=rr((.38+.35*h+.45*(r()-.5))*n,er(-.19*(m-l),u-m+.26),G(.46*(m-l),.51*(a-m))),_=m===a?m:G(a-.25,m+g),v=(l+m)*.5,y=[[l,0],[m,0],[_,1],[u,1]],b=.237*W(s+l*.89)+.09*W(m*3.1),x=rr(.46+.95*(c(v)-.5)+.38*(r()-.5),.18,.79),S=(c(m)-c(l))/(m-l)+(.134+.54*(r()-.52))/er(1,n),C=n>.74&&m-l>.5&&(r()<.74||n>2.42)?ir(y,([e,t])=>t-x-(e-v)*S):[y],w=pr(n)*(.226+r()*.121),T=.079+r()*.091,E=C.length===2&&r()<.57,D=v+(r()-.5)*(m-l)*.49;for(let[e,t]of C.entries()){let i=e===0,a=E?i?w:T:i?.079+.182*r():.114+.098*r(),s=m-l>.97&&n>1.25&&r()<.52,c=i?.19:-.226,u=s?n>2.02&&r()<.58?ir(t,([e,t])=>t-(x+c)-(e-v)*(S-.041)):ir(t,([e,t])=>e-D-(.55+.24*h)*(t-.5)):[t];for(let[e,t]of u.entries())lr(o,t,a*(1-e*.34),b+.134*(.5-e))}if(v>f&&m-l>1.28&&n>=1.15&&i){let e=t.at(v),r=(m-l)*.468;if(e.floor>=0&&[l,v-r*.5,v,v+r*.5,m].every(e=>{let n=t.at(e);return sr(n,i,.09)&&fr(n,o)})){let t=.232+.406*(.5+.5*W(v*3.1+s)),i=.04+.13*$n(h),a=[[v-r,t+.035],[v-r*.84,t-i],[v+.36*r,t+.018],[v+r*.63,t+.108],[v+r*1.05,1],[v-r*.54,1]],c={...o,rng:B(Math.round(e.x*73727+e.z*29873))},l=.036+.274*W(v*1.86+s),u=r>1.17&&n>1.4&&h>.02?ir(a,([e,t])=>e-v-r*(.6*t-.16)):[a];for(let[e,t]of u.entries())lr(c,t,.415-e*.041,l-.166*e,!0);f=v+2.4+3.06*$n(h)}}v>d&&v<a-.83&&(ur(o,t.at(v),r()<.5?-1:1),d=v+3.8+5.4*r()),l=m,u=_}}function fr(e,t){return t.limit(e.s)>.414&&t.offset([e.x,e.z],[e.nx,e.nz],e.floor)<.001}function pr(e){return .34+.66*q(e,.31,1.41)}var{cols:mr,rows:hr}=R,{sin:J,cos:gr,min:_r,max:vr}=Math,{clamp:yr}=E,br=w,xr={under:H(`#41401a`),ivy:H(`#64751d`),moss:H(`#9ca926`),grass:H(`#b6bf39`),reed:H(`#d8bf34`),tip:H(`#ecda53`)},Sr={under:H(`#285633`),ivy:H(`#518d39`),moss:H(`#77b043`),grass:H(`#90cf52`),reed:H(`#a8dd5d`),tip:H(`#c5ed76`)};function Cr(e){return yr(.295+.39*J(e.x*1.42+e.z*.66)+.29*gr(e.z*2.7-e.x*.74)+.31*J(e.x*.62-e.z*.89)+.11*vr(0,e.nz-e.nx*.4),0,1)}function wr(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c}=e.jade?Sr:xr,l=Math.ceil(t.length/n),u=-1;for(let n=0;n<=l;n++){let d=t.at(n/l*t.length),f=d.s,p=Cr(d),m=.096+.061*p+.047*J(f*5)+.011*r(),h=_r(.91*(d.y-d.floor),.148+.044*J(f*12.7)+.077*J(f*4.4)+r()*.064),g=o.clone().lerp(a,.44-.33*p).multiplyScalar(.82+.26*r()),_=s.clone().lerp(c,p*p*.61).multiplyScalar(.66+.26*r()),v=e.push(U(d,-.12-r()*.062,-.01),g);if(e.push(U(d,.013+.052*J(f*4.1),.009+p*.013+.019*J(f*4.85)),_),e.push(U(d,m,-.022-r()*.042),g),e.push(U(d,m+.014,-h*.83),g.multiplyScalar(.55)),e.push(U(d,.004,-h),i),n>0)for(let t=0;t<4;t++)e.quad(u+t,v+t,v+t+1,u+t+1);u=v}}function Tr(e,t,n,r,i,a,o,s){let c=i.clone().multiplyScalar(.73),l=e.push(t.clone().sub(i),a),u=e.push(t.clone().add(i),a),d=e.push(n.clone().sub(c),o),f=e.push(n.clone().add(c),o),p=e.push(r,s);e.quad(l,u,f,d),e.tri(d,f,p)}function Er(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c,tip:l}=e.jade?Sr:xr,u=Cr(t),d=J(t.x*3.47-t.z*2.35+.7*gr(t.x*5.2+t.z*6.4)),f=.5+.5*gr(t.z*5.91+t.x*5.19+1.15*J(t.z*5.6-t.x*1.83)),p=u**1.5,m=.24+.76*f,h=.108+.043*m+.044*u+.026*n(),g=J(5.9*t.s+2.7*d+1.6*f),_=J(21.3*t.s+2.8*g),v=.057*g+.027*_,y=(.64+.47*n())*(.097+.232*m+.061*u),b=_r(.89*(t.y-t.floor),y),x=.128*d-.039-.147*t.nz-.089*t.nx+.117*(n()-.5)+.101*g,S=.029+.06*f+.044*u+.046*(n()-.3)+.014*_,C=(.057+n()*.039)*(.96+.17*u+.06*_),w=a.clone().lerp(o,.28+.44*u),T=s.clone().lerp(l,p*(e.jade?.61:.67)).multiplyScalar(.67+.34*n()+.114*u),E=w.clone().lerp(s,.7).multiplyScalar(.76+n()*.25),D=w.clone().lerp(T,.15+.31*p),O=i.clone().lerp(w,.33+.19*u),k=(n,r,i,a,o)=>{let s=e.push(U(t,n,r-C*.15,i-a),o);return e.push(U(t,n+C*.17,r+.008,i+a),o.clone().multiplyScalar(.88+.21*u)),s},A=k(-.146-n()*.24,-.018,-x*.22,C*.84,E);k(-.006+v,S,.16*x+.027*_,C,T),k(h+.052+.41*v,-b*.2,x*.55+.035*_,C*.69,D),e.push(U(t,h+.071+.046*J(t.s*16),-b,x+.046*g),O),e.quad(A,A+1,A+3,A+2),e.quad(A+2,A+3,A+5,A+4),e.tri(A+4,A+5,A+6);let j=.41+.24*d+.25*(n()-.5)+.29*g,M=gr(j),N=-J(j),P=.14+.36*p+.14*n(),F=(r,i,a)=>{let s=U(t,-r,-.014),l=P*(.65+.54*n())*i,d=(.032+n()*.033)*i,f=.095*_+.076*g,m=s.clone().add(new br(l*(M*.45-N*f),S*.67,l*(N*.45+M*f))),h=s.clone().add(new br(M*l,.041+u*.128*n(),N*l)),v=o.clone().lerp(c,p*.79).multiplyScalar(.81+.3*n());Tr(e,s,m,h,new br(-N*d,a*d,M*d),E,v.lerp(T,.56),T)};F(.12+.22*n(),1,.35),n()<.94*r*p&&F(.21+.51*n(),.82,.21);let I=.5+.5*J(t.s*27.4+t.x*11-t.z*7),ee=T.clone().lerp(l,.104+.17*I);for(let n of[-1,1]){if(n===1?I>.78*r:I<1-.61*r)continue;let i=(.72+.35*I)*n,a=new br(-t.nz*C*.29,.009,t.nx*C*.29),o=.52+.43*I+.235*i,s=w.clone().lerp(T,.11+.27*I);Tr(e,U(t,-.036+v,S*1.12,.032*i),U(t,h+.078+.4*v,-.064*b,x*.48+.055*i+.036*_),U(t,h+.122+.033*i,-b*o,x*1.07+.082*i+.05*g),a,ee,T.clone().lerp(D,.24),s)}if(f>.48){let r=new br(-t.nz*C*.45,.032,t.nx*C*.45);Tr(e,U(t,.042+v,S*1.14,.018),U(t,h+.107,-.109*b,x*.49+.024*_),U(t,h+.143,-b*(.45+.56*n()),x*1.21+.085*d+.025*g),r,T,D,w.clone().lerp(i,.19))}}function Dr(e,t,n,r){let i=U(t,.074,-.039),a=H(e.jade?`#aff063`:`#c6d637`),o=H(e.jade?`#489437`:`#79a52a`),s=H(e.jade?`#204f25`:`#304418`);for(let c=0;c<5;c++){let l=(c-2)*.49+n()*.11-.04,u=r*(1.03-.42*l*l)*(.73+.49*n()),d=Math.sin(l*1.32),f=new br(t.nx,0,t.nz),p=new br(-t.nz,0,t.nx),m=f.clone().multiplyScalar(.65-.2*Math.abs(l)).addScaledVector(p,d*.83),h=p.clone().multiplyScalar(.93).addScaledVector(f,-d).normalize(),g=e=>i.clone().addScaledVector(m,u*(e+.36*J(e*Math.PI))).addScaledVector(p,l*u*e*e*.31).add(new br(.047*e*e,u*(.59*e-1.42*e*e),0)),_=s.clone().lerp(o,.38+.32*n()),v=-1,y=-1;for(let t=0;t<=10;t++){let r=.9*(t/10)**.8,i=g(r),c=.017*u*(1-r*.79),l=e.push(i.clone().addScaledVector(h,-c),_),d=e.push(i.clone().addScaledVector(h,c),_);if(t&&e.quad(v,l,d,y),v=l,y=d,!(t<1||t===10))for(let t of[-1,1]){let i=g(r+(t>0?.022:0)),c=(.028+.175*J((r+.1)*2.83))*(1-.22*r)*u,l=g(r+.104).addScaledVector(h,c*t),d=g(r+.064).addScaledVector(h,c*.67*t);d.y+=c*.22,l.y-=c*.069,d.addScaledVector(f,c*.28),l.addScaledVector(f,c*.18);let p=o.clone().lerp(a,.06+.71*n()).multiplyScalar((1-.56*r)*(.75+.17*t)),m=g(r+.052).sub(g(r)).normalize().multiplyScalar(u*(.062+.016*r)),v=e.push(i.clone().addScaledVector(m,-.42),s);e.push(d.clone().sub(m),p.clone().multiplyScalar(.52)),e.push(l,p.clone().multiplyScalar(.64)),e.push(d.clone().add(m),p.clone().multiplyScalar(.62)),e.push(i.clone().addScaledVector(m,.7),_),e.push(d.addScaledVector(f,.025*u),p.clone().multiplyScalar(1.38)),e.tri(v,v+1,v+5),e.tri(v+1,v+2,v+5),e.tri(v+2,v+3,v+5),e.tri(v+3,v+4,v+5),e.tri(v+4,v,v+5)}}}}function Or(e,t,n,r,i,a,o){let{ivy:s,moss:c}=e.jade?Sr:xr,l=H(e.jade?`#817a71`:`#553d3e`),u=H(e.jade?`#235331`:`#344522`),d=H(e.jade?`#ffedcd`:`#ffa261`),f=H(e.jade?`#fffef4`:`#ffa51f`),p=H(e.jade?`#fff5ce`:`#fbd656`);for(let m=.8+3.1*n();m<t.length-.51;m+=(3.1+4*n())/r){let r=t.at(m),h=r.y-r.floor;if(h<.71||r.floor<-.01||r.x<.6||r.z<.6||r.x>mr-.6||r.z>hr-.6)continue;let g=a([r.x,r.z],[r.nx,r.nz],r.floor),_=.13*yr(g/.38,0,1),v=(e,t,n)=>U(r,g+n-_,t-h,e),y=(e,t)=>{let n=v(e,0,t);return n.x>.05&&n.z>.05&&n.x<mr-.05&&n.z<hr-.05&&Math.abs(i(n.x*2,n.z*2)/2-r.floor)<.012};if(![-.53,0,.53].every(e=>y(e,.24)&&y(e,.62)))continue;let b=n()<.5?-1:1,x=.106+.081*n();for(let t=0;t<3;t++){let i=t===0?0:t===1?-.22*b:.255*b,a=.3+.066*n(),s=x*(t===0?1:.4+.27*n()),c=v(i,0,a);o(c.x,c.z,r.floor,.165+1.57*s,187);let u=l.clone().lerp(d,.21+n()*.33),f=e.push(v(i-.046,s*1.14,a),u.clone().lerp(d,.44)),p=-1;for(let t=0;t<=6;t++){let n=t*Math.PI/3,r=gr(n)*s*1.32,o=J(n)*s,c=u.clone().lerp(l,.24+.22*J(n*2)),d=e.push(v(i+r,-.03,a+o),l);e.push(v(i+.78*r-.025,s*(.77+.22*gr(n*3)),a+.81*o),c),t&&(e.quad(p,d,d+1,p+1),e.tri(f,d+1,p+1)),p=d}}let S=-.19*b,C=v(S,0,.4);o(C.x,C.z,r.floor,.51,154);for(let t=0;t<17;t++){let t=S+.48*(n()-.5),i=(n()-.5)*.51,a=(.11+.22*n())*(1-Math.abs(i)),o=v(t+i*.54,.76*a,.42),l=v(t+i,.97*a,.415+.091*n()),d=new br(-r.nz,.29,r.nx).multiplyScalar(.034+n()*.027);Tr(e,v(t,-.018,.27),o,l,d,u,s,c.clone().multiplyScalar(.58+n()*.61))}if(n()<.66)for(let t=0;t<3;t++){let i=S+.16*(t-1),a=v(i,.16+.126*n(),.49),o=new br(-r.nz,0,r.nx),c=e.push(v(i-.016,-.014,.39),u);e.push(v(i+.016,-.014,.39),u),e.push(a.clone().addScaledVector(o,.011),s),e.push(a.clone().addScaledVector(o,-.011),s),e.quad(c,c+1,c+2,c+3);let l=e.push(a,p),d=new br(-r.nx*.75,.67,-r.nz*.75);for(let n=0;n<=10;n++){let r=n*Math.PI*.2+1.7*t,i=n%2?.031:.057,s=a.clone().addScaledVector(o,gr(r)*i).addScaledVector(d,J(r)*i);s.y+=n%2?0:.012,e.push(s,n%2?f:p),n&&e.tri(l,l+n,l+n+1)}}}}function kr(e,t,n,r){wr(e,t,.117/r,n);for(let i=.021;i<t.length;i+=(.062+n()*.081)/r)Er(e,t.at(i),n,r);for(let i=.73+n()*3.8;i<t.length-.41;i+=(6.8+n()*9.1)/r){let a=t.at(i);a.floor<-.97||_r(a.x,mr-a.x,a.z,hr-a.z)<1.36||a.y-a.floor<.72||n()>.88*r||Dr(e,a,n,_r((a.y-a.floor)*.87,.77+n()*.56))}}var{cols:Ar,rows:jr}=R,{abs:Mr,ceil:Nr,floor:Pr,max:Fr,min:Ir,sqrt:Lr,round:Rr}=Math,Y=4,zr=Ar*Y,Br=jr*Y,Vr=zr*Br,{smoothstep:Hr}=E,Ur=1.65;function Wr(e,t){return`(1.+vec3(.144,.102,.018)*${e}.r*(.5+.5*dot(${t},vec2(.78,-.62))))
         *(1.-vec3(.51,.42,.27)*${e}.g)`}function Gr(){let e=new Uint8Array(Vr*4),t=new Uint8Array(e.length);for(let t=0;t<e.length;t+=4)e[t+2]=e[t+3]=128;t.set(e);let n=new y(e,zr,Br,M);n.name=`Whistlepine / pressure and nap`,n.magFilter=n.minFilter=f,n.needsUpdate=!0;let r=new(Vr>65535?Uint32Array:Uint16Array)(Vr),i=new Uint8Array(Vr),a=0;function o(e){i[e]||(i[e]=1,r[a++]=e)}function s(){let t=new Uint8Array(e.length),n=new(Vr>65535?Uint32Array:Uint16Array)(Vr),r=0;function i(){for(;r;){let e=n[--r];t[e*4]=t[e*4+1]=0,o(e)}}function a(e,i,a,s,c,l,u,d,f){if(a<0)return;let p=Fr(0,Pr((e-s-u)*Y)),m=Ir(zr,Nr((e+s+u)*Y)),h=Fr(0,Pr((i-c-u)*Y)),g=Ir(Br,Nr((i+c+u)*Y));for(let _=h;_<g;_++)for(let h=p;h<m;h++){let p=_*zr+h,m=p*4;if(x&&Mr(x((h+.5)/Y,(_+.5)/Y)-a)>.12)continue;let g=(h+.5)/Y-e,v=(_+.5)/Y-i,y=Mr(g)-s+l,b=Mr(v)-c+l,S=Fr(y,0),C=Fr(b,0),w=Lr(S*S+C*C),T=Ir(0,Fr(y,b))+w-l,E=Rr(255*d*(1-Hr(T,-.045,u)));if(E<1||(t[m]||(n[r++]=p,o(p)),t[m+1]=Fr(t[m+1],Rr(f*(1-Hr(T,-.23,.29)))),E<=t[m]))continue;t[m]=E;let D=Ir(1,E/136)*127/Fr(.01,w);t[m+2]=128+Rr((g<0?-S:S)*D),t[m+3]=128+Rr((v<0?-C:C)*D)}}return{bytes:t,clear:i,stamp:a}}let c=s(),l=s(),u=s(),d=s(),p=[c,l,u,d],m=new(Vr>65535?Uint32Array:Uint16Array)(Vr),h=new Float32Array(Vr),g=new Uint8Array(e.length),_=0;function v(){let o=!1;for(;a;){let n=r[--a],s=n*4;i[n]=0;let c=0,l=0,u=128,d=128;for(let{bytes:e}of p)l=Fr(l,e[s+1]),e[s]>c&&(c=e[s],u=e[s+2],d=e[s+3]);(c!==t[s]||u!==t[s+2]||d!==t[s+3]||l!==e[s+1])&&(o=!0,e[s+1]=t[s+1]=l,t[s]=c,t[s+2]=u,t[s+3]=d,c<e[s]?(h[n]||(m[_++]=n),h[n]=Ur,g[s]=e[s],g[s+2]=e[s+2],g[s+3]=e[s+3]):(e[s]=c,e[s+2]=u,e[s+3]=d,h[n]&&(h[n]=-1)))}o&&(n.needsUpdate=!0)}function b(r){if(!_||r<=0)return;let i=!1;for(let n=_-1;n>=0;n--){let a=m[n],o=a*4,s=h[a]=Fr(0,h[a]-r);s||(m[n]=m[--_]);let c=s/Ur,l=c*c*(2-c);for(let n=o;n<=o+3;n++)if(n!==o+1){let r=Rr(t[n]+(g[n]-t[n])*l);e[n]!==r&&(e[n]=r,i=!0)}}i&&(n.needsUpdate=!0)}let x,S=(e,t)=>x?.(Ir(Ar-.001,Fr(0,e)),Ir(jr-.001,Fr(0,t)))??0,C=[];function w(e){C=e,c.clear();for(let{kind:e,at:[t,n]}of C){if(e===`Lake`)continue;let[r,i]=e===`Base`?[ce,ce]:he(e)??[.75,.75];c.stamp(t,n,S(t,n),r/2,i/2,.2,.53,1,247)}v()}let T=[],E=0,D=!1;function O(e){let t=!1,n=0,r=0;for(let i of e){if(i.motion?.phase===`jump`)continue;if(i.motion&&i.motion.lift>.03){r++;continue}let e=Rr(i.x*Y/2)+Rr(i.z*Y/2)*(zr+1);T[n]!==e&&(T[n]=e,t=!0),n++}if(r!==E&&(E=r,D=!0),t||n!==T.length){T.length=n,u.clear();for(let e of T){let t=e%(zr+1)/Y,n=Pr(e/(zr+1))/Y;u.stamp(t,n,S(t,n),.465,.465,.17,.51,1,242)}v()}}let k=!1,A=!1,j={bind(e){x=e,w(C),b(1/0)},begin:l.clear,prop(e,t,n,r,i){let a=r*.51;l.stamp(e,t,n,a,a,a,Ir(.51,.28+.16*a),Ir(1,i/178),0)},end:v,step(e,t,n,r){k||=(d.clear(),!0);let i=.125+.075*r;d.stamp(e/2,t/2,n/2,i,i,i,.31+.12*r,.84+.16*r,31+29*r)}};function N(){d.clear(),A=k=!1,D=E>0,v(),b(1/0)}let P=e=>e>0||D?j.step:void 0;function F(e,t=!1){return(e>0||D)&&(k||A)&&(k||d.clear(),A=k,k=!1,v()),D=!1,b(t?1/0:e),_>0}return{texture:n,pins:w,occupy:O,advance:F,sole:j,sampleFeet:P,reset:N}}var Kr=`
  uniform sampler2D flood;
  uniform float floodTime;
  const vec2 uBox=vec2(${xe.w}.,${xe.d}.);
  const vec2 uTexel=1./(uBox*2.);
  #define uField flood
  #define uTime floodTime
  ${Re}
  ${Fe}
  #undef uField
  #undef uTime

  // Input: a planted foot in Studio units. XY points away from the pool,
  // Z bunches the dry pile, W lays it flat and buries it under the lip.
  vec4 napFront(vec3 foot) {
    vec3 p=foot*2.;
    vec2 uv=p.xz/uBox;
    vec2 raw=texture2D(flood,uv).rg;
    if(raw.g<=-.18 || raw.r<p.y-.31)return vec4(0.);
    float shelf=smoothstep(-.30,-.10,raw.r-p.y);
    if(raw.g>=.26)return vec4(0.,0.,0.,shelf);
    vec2 edge=bodyAt(p.xz).rg;
    // Keep an extrapolated pool below a wall from shaving the dry top.
    float seat=smoothstep(-.30,-.10,edge.r-p.y);
    float nearBand=smoothstep(-.18,-.12,raw.g)*(1.-smoothstep(.17,.26,raw.g));
    float wet=mix(shelf*smoothstep(-.004,.053,raw.g),
                  seat*smoothstep(-.004,.053,edge.g),nearBand);
    float ridge=nearBand*seat*smoothstep(-.139,-.030,edge.g)*(1.-wet);
    if(ridge<=0.)return vec4(0.,0.,0.,wet);
    // A flat remnant should only mat the grass, not stand it on end.
    vec2 e=vec2(uTexel.x,0.), n=vec2(0.,uTexel.y);
    vec2 g=vec2(texture2D(flood,uv-e).g-texture2D(flood,uv+e).g,
                texture2D(flood,uv-n).g-texture2D(flood,uv+n).g);
    float slope=length(g);
    return vec4(g/max(.045,slope),ridge*smoothstep(.024,.13,slope),wet);
  }
`,{cols:qr,rows:Jr}=R,{max:Yr,min:Xr,sin:X,cos:Zr,floor:Qr}=Math,$r=class{roots=[];shapes=[];phases=[];bounds=new ne;plant(e,t,n,r,i,a,o,s){this.roots.push(e,t,n,r),this.shapes.push(i,a,o,s);let c=1.12*e-.37*n+.66*X(n*1.67+e*.69),l=1.87*c+n*1.72;this.phases.push(X(c)*32767,Zr(c)*32767,X(l)*32767,Zr(l)*32767);let{min:u,max:d}=this.bounds;u.set(Xr(u.x,e),Xr(u.y,t),Xr(u.z,n)),d.set(Yr(d.x,e),Yr(d.y,t),Yr(d.z,n))}batch(r,a,o){let s=new p;s.setIndex(r.idx),s.setAttribute(`position`,new t(r.pos,3)),s.setAttribute(`color`,new t(r.colour,3)),s.setAttribute(`normal`,new t(r.normals,3)),s.setAttribute(`tier`,new i(r.tiers,1)),s.setAttribute(`foot`,new t(r.feet,2)),s.setAttribute(`gustPhase`,new d(new Int16Array(this.phases),4,!0)),s.instanceCount=this.roots.length/4,s.setAttribute(`tuft`,new d(new Float32Array(this.roots),4)),s.setAttribute(`sweep`,new d(new Float32Array(this.shapes),4)),s.boundingBox=this.bounds.expandByScalar(1.3),s.boundingSphere=s.boundingBox.getBoundingSphere(new n);let c=new e(s,a);return c.name=o,c.receiveShadow=!0,c.raycast=()=>{},c}},ei=class{pos=[];colour=[];normals=[];idx=[];tier=0;tiers=[];feet=[];footX=0;footZ=0;point(e,t,n,r,i,a){return this.feet.push(this.footX,this.footZ),this.tiers.push(this.tier),this.pos.push(e,t,n),this.colour.push(r,i,a),this.normals.push(-.05*r,1,.08*(i-.5)*r),this.pos.length/3-1}leaf(e,t,n,r,i,a,o,s){this.footX=e,this.footZ=t;let c=this.point(e,-.055,t-r*.79,0,0,o);this.point(e+.14*n,.12*i,t+r*.9,.1,1,o),s&&(this.point(e+.34*n,.68*i,t+.29*a-r*.94,.48,0,o),this.point(e+.43*n,.76*i,t+.33*a+r*.84,.58,1,o),this.idx.push(c,c+1,c+2,c+2,c+1,c+3));let l=this.point(e+n,i,t+a,1,.58,o);this.idx.push(l-2,l-1,l)}};function ti(){let e=new ei,t=B(230167);for(let[n,r]of[[0,6,9,15],[3,12,5,10],[8,14,1,7],[2,4,11,13]].entries()){e.tier=n;for(let n of r){let r=Qr(n/4),i=(n%4-1.5+.7*(t()-.5))*.46-.23,a=(r-1.5+.73*(t()-.5))*.46;e.leaf(i,a,.72+.55*t(),.072+.038*t(),.68+.46*t(),(t()-.5)*.27,.1+.81*t(),n===0||n===10)}}return e}function ni(){let e=new ei;function t(t,n,r,i,a){let o=e=>({x:t+r*e*(.24+.76*e),y:i*(1.75*e-.75*e*e)-.014,z:n+a*e}),s=-1;for(let t=0;t<=10;t++){let n=t*.1,r=o(n),i=.016-.009*n,a=e.point(r.x-i,r.y+i*.3,r.z,n,.24,2);if(e.point(r.x+i*.62,r.y-i*.6,r.z-i,n,.54,2),e.point(r.x+i*.62,r.y-i*.6,r.z+i,n,.9,2),s>=0)for(let t=0;t<3;t++){let n=(t+1)%3;e.idx.push(s+t,s+n,a+t,a+t,s+n,a+n)}if(s=a,t<7)continue;let c=t%2==0?1:-1,l=t===10?.84:1,u=c*l*(t===10?.033:.113),d=(t,i,a,o)=>e.point(r.x+t*l,r.y+i*l,r.z+u*a,n,o,3),f=d(0,0,0,.4);d(.084,.024,.72,.26),d(.108,.06,.48,1),d(.12,.022,.13,.73),d(.209,.025,.97,.61),e.idx.push(f,f+1,f+2,f,f+2,f+3,f+1,f+4,f+2,f+2,f+4,f+3)}}t(-.18,-.086,.81,.98,-.161),t(.014,.103,.9,.72,.122);for(let t=0;t<7;t++)e.leaf((t%3-1)*.14,(t-3)*.06,.54+.21*X(t*4.4),.04,.42+.14*Zr(t*2),.12*X(t),.72,!0);return e}function ri(e,t,n,r=!1){let i=new $r,a=new $r,o=r?128:112,s=r?88:75;for(let c=0;c<s;c++)for(let l=0;l<o;l++){let u=c*o+l,d=Math.imul(u+66,0x9e3779b1),f=B(Math.imul(d^d>>>16,569420461)),p=(l+.5+.38*(f()-.5))*qr/o,m=(c+.5+.38*(f()-.5))*Jr/s,h=e(p*2,m*2);if(h<=(r?.22:0)||!r&&h/2%.75!=0||t(p*2,m*2)!==`shelf`)continue;let g=h/2,_=(n,i)=>n>=0&&n<qr&&i>=0&&i<Jr&&Math.abs(e(n*2,i*2)-h)<=(r?.127:0)&&t(n*2,i*2)===`shelf`,v=e=>_(p-e,m-e)&&_(p+e,m-e)&&_(p-e,m+e)&&_(p+e,m+e);if(!v(.21))continue;let y=.42*X(.74*p+.4*m)+.27*Zr(1.59*m-.5*p)+.38*Zr(.65*m-.52*p),b=.5+.24*X(.67*p+.84*m+2*y)+.26*Zr(1.44*m-.57*p),x=.5+.5*X(3.2*(m+.4*p+y)+.56*X(1.8*p-m)),S=.49*b+.51*x,C=(.045+.038*S)*(.9+.2*f()),w=-.36+.245*y+.2*(f()-.5)+.07*X(p*2.7+m),T=(.91+.18*f())*(f()<.5?1:-1),E=v(.54)?.216+.021*S:v(.37)?.164:.099,D=Zr(w),O=X(w);i.plant(p,g,m,C,E*D,E*O,T,S*.83+.17*f());let k=Qr(c/8)*(o/8)+Qr(l/8),A=Math.imul(k+141,0x7183bba3)>>>0;if(l%8!=1+A%6||c%8!=1+(A>>>8)%6||!v(.44)||v(1.62)&&f()>(r?.21:.135))continue;let j=.4+.23*f(),M=.47+.27*f(),N=p+j*1.27*D,P=m+j*1.27*O;_(N,P)&&_(N+.34*O,P-.34*D)&&_(N-.34*O,P+.34*D)&&(a.plant(p,g,m,M,j*D,j*O,T,.35+.65*f()),n(p,m,g,.33,82))}return{lawn:i,oats:a}}function ii(e,t){let n=t.matrixWorld.elements,r=e.matrixWorld.elements,i=t.projectionMatrix.elements,a=Math.abs(i[0]*r[0]);if(i[15]===1)return a;let o=Math.abs(n[13]-r[13]);return a*Math.abs(n[9])/Yr(.01,o)}var ai=`
  vec2 fieldSize=vec2(${qr}.,${Jr}.);
  vec2 uvRoot=tuft.xz/fieldSize;
  float t=color.r;
  float wind=dot(gustPhase,air);
  float detail=tier<.5 ? 1. : smoothstep(tier,tier+1.,pileLevel);
  vec2 blade=position.xz;
  blade.y*=sweep.z;
  blade.x+=.085*wind*t*t;
  blade.y+=t*t*dot(gustPhase.xy,crosswind);

  // One pressure tap per vertex for the short pile. A pair of taller
  // stems can extend a further block; only those need to look ahead.
  vec4 pad=texture2D(pads,uvRoot);
  float load=pad.r;
  if(tuft.w>.3)load=max(load,texture2D(pads,uvRoot+.88*sweep.xy/fieldSize).r);
  float pressed=smoothstep(.015,.84,load);
  vec2 push=(pad.ba*255.-128.)/127.;
  contactLight=${Wr(`pad`,`push`)};
  float clip=1.-smoothstep(.67,.93,load);
  mat2 lay=mat2(sweep.xy,-sweep.y,sweep.x);
  vec2 reach=lay*blade;
  vec2 anchor=lay*(foot*vec2(1.,sweep.z));
  vec4 front=napFront(tuft.xyz+clip*vec3(anchor.x,0.,anchor.y));
  // Tip sweep follows the nearest edge; the roots remain planted. Sink
  // under the sole only at the end so we don't open holes in the fringe.
  reach+=push*t*t*min(.32,.078+tuft.w*.69);
  float rise=position.y*tuft.w*(1.-wind*.075*t)*(1.-.91*pressed);
  // First the approaching bead combs the pile out. Some stiffer blades
  // catch and climb its toe; soft ones give way. Keep roots anchored as
  // they fold under, so a retreat uncovers tips in place, not in clumps.
  if(front.z>0.) {
    float stiff=smoothstep(.05,.81,color.b+.31*(sweep.w-.5));
    float tufting=front.z*(1.-pressed);
    vec2 outward=front.xy;
    if(tuft.w<.3) {
      vec2 tangent=vec2(outward.y,-outward.x);
      float catchTip=smoothstep(.28,.92,front.z);
      float lift=tufting*catchTip*(.32+.68*stiff);
      float rake=.38*dot(tangent,sweep.xy)+.12*(sweep.w-.5)+.07*(color.b-.5);
      reach+=outward*t*tufting*(.080-.185*catchTip);
      reach+=lift*(tangent*(rake*t+(.103-.042*t)*(color.g-.5))-.78*(reach-anchor));
      rise*=1.-.50*tufting;
      rise+=lift*position.y*(.113+tuft.w);
    }else {
      reach+=tufting*t*outward*.16;
      rise*=1.-.6*tufting;
    }
    contactLight*=1.-tufting*(.28-.23*t);
  }
  reach=mix(reach,anchor,front.w);
  rise=mix(rise,-.018,front.w);
  // Newly visible fibres emerge in place instead of sliding out from
  // a patch centre as we zoom. Keep dormant leaves below the surface.
  vec3 transformed=tuft.xyz+clip*vec3(reach.x,mix(-.003,rise,detail),reach.y);
  here=transformed;
  rootY=tuft.y;
  fiber=vec4(color,clamp(sweep.w+.09*wind,0.,1.));
`,oi=`
  #include <project_vertex>
  // Use the vertex already projected by Three, not a second MVP product.
  float span=projectionMatrix[0][0]*length(modelMatrix[0].xyz)*length(sweep.xy)/max(gl_Position.w,.1);
  // Judge the pair of seedheads by their husks rather than their
  // much longer stems, or they look like lit pixels in the wide shot.
  fidelity=smoothstep(.003,.020,span*(tuft.w>.3 ? .49 : 1.))*clip*detail;
`;function si(e,t){return`
  vec2 p=here.xz;
  ${t}
  float turn=fiber.g-.5;
  float tip=fiber.r;
  float sheenTip=fiber.a;
  vec3 turf=diffuseColor.rgb;
  vec3 light=${e?`vec3(.494,.894,.222)`:`vec3(.834,.822,.134)`};
  // Start at the local pigment, not a row of dark cut ends. A muted
  // fold just above the root rolls over to a small sunlit brush tip.
  float turnUp=smoothstep(.05,.52,tip);
  float flick=smoothstep(.24,1.,tip);
  float fold=.13*turn+.17*(fiber.b-.5)+.11*(sheenTip-.5);
  vec3 blade=turf*(1.+turnUp*(fold-.072+.086*flick));
  blade=mix(blade,light,flick*(.12+.32*sheenTip));
  if(fiber.b>1.5){
    float gold=smoothstep(.05,.94,tip);
    blade=mix(turf*.55,vec3(1.31,1.07,.15),.12+.82*gold);
    if(fiber.b>2.5)blade=${e?`vec3(1.27,1.28,.61)`:`vec3(1.43,1.1,.19)`}*(.9+.74*turn);
  }
  turf=mix(turf,blade,.08+.92*fidelity)*contactLight;
  diffuseColor.rgb=turf;
`}function ci(e,t,n=!1,r=We(n),i=!1){let a=Gr();a.pins(e.pins);let o={value:0},s={value:null},l={value:0},u=new te({roughness:.92,side:2,vertexColors:!0}),d={value:new c},f={value:new S},p={value:4};u.name=`Whistlepine / velvet sward`+(n?` / jade`:``),u.customProgramCacheKey=()=>u.name+(i?` / sculpted`:``),u.onBeforeCompile=e=>{Object.assign(e.uniforms,{air:d,crosswind:f,pileLevel:p,flood:s,floodTime:l,pads:{value:a.texture},finishMask:{value:t},groundPigment:{value:Ve()}});let o=`varying vec3 here; varying vec4 fiber; varying float fidelity; varying vec3 contactLight; varying float rootY;
`;e.vertexShader=o+Kr+`attribute vec4 tuft, sweep, gustPhase; attribute float tier; uniform vec4 air; uniform vec2 crosswind;
attribute vec2 foot; uniform float pileLevel; uniform sampler2D pads;
`+e.vertexShader.replace(`#include <begin_vertex>`,ai).replace(`#include <project_vertex>`,oi),e.fragmentShader=o+`uniform sampler2D finishMask, groundPigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,si(n,r)).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),En(e,!0,i)};function m(e,t,n){let{lawn:r,oats:a}=ri(e,t,n,i);if(!r.roots.length)return;let s=r.batch(ti(),u,u.name),c=NaN;function l(e,t,n){let r=o.value;r!==c&&(d.value.set(.66*Zr(1.95*r),-.66*X(1.95*r),.34*Zr(3.2*r),-.34*X(3.2*r)),f.value.set(.073*Zr(.8*r),.073*X(.8*r)),c=r);let i=ii(s,n),a=p.value=1+E.clamp((i-.043)/.019,0,3);s.geometry.setDrawRange(0,a<=1?18:a<=2?36:a<=3?48:60)}if(s.onBeforeRender=l,a.roots.length){let e=a.batch(ni(),u,`Whistlepine / seedheads`);e.onBeforeRender=l,s.add(e)}return s}return{plant:m,clock:o,flood:s,floodTime:l,footprint:a.texture,occupy:a.occupy,pins:a.pins,advance:a.advance,sole:a.sole,sampleFeet:a.sampleFeet,reset:a.reset,dispose:()=>{u.dispose(),a.texture.dispose()}}}var{cols:li,rows:ui}=R,{cos:di,sin:fi,round:pi,max:mi,min:hi,PI:gi}=Math,_i={arch:[-5.49,5.49].map(e=>[e,0,1.24,1.3,.09]),aqueduct:[-8.34,-2.78,2.78,8.34].map(e=>[e,0,1.05,1.25,.09]),column:[[0,0,1.58,1.36,.1]],crescent:[[-2.67,0,1.46,1.38,.1],[.96,.44,.77,.71,.67],[-.24,.12,.52,.56,.47]],seawall:[[-.045,0,4.135,1.09,.1],[4.13,.32,.6,.77,.58]],turf:[[0,0,1.97,1.425,.14]],rock:[[-.48,-.22,1.16,.94,.87],[.88,.37,.9,.72,.68],[-1.34,.66,.48,.5,.46]],tree:[[0,0,.4,.4,.4],[-.65,.14,.53,.51,.5],[.68,.1,.414,.43,.4]],bush:[[-.65,-.26,.53,.4,.39],[.12,.39,.35,.3,.3]],buoy:[[-.33,0,.71,.68,.67],[.61,.12,.51,.51,.5]]},vi={Base:[0,0,ce,ce,.092],"Evac pylon":[0,0,1.45,1.05,.06],pylon:[0,0,1.025*.84,1.025*.84,.026],turret:[0,0,.8645,.8645,.023]},yi=.32,bi=.4,xi=12;function Si(e){let i=[],o=[],s=[],c=[],l=[];function u(e,t,n,r,a){i.push(e,t,n),s.push(0,1,0),o.push(r,a,0)}for(let[e,t,n,r,a,o]of[[-.083,.036,.51,.019,-.026,.24],[-.061,.014,.66,.022,-.003,.79],[-.031,.019,.88,.025,.022,.62],[.003,.008,1.1,.023,.024,.94],[.036,.021,.89,.028,.044,.48],[.077,.047,.55,.018,.051,.37]]){let s=i.length/3,d=.089-.034*o;u(e-r*.46,-.013,d,0,o),u(e+r*.54,-.007,d+.005,0,o),u(e+.21*a-r*.81,.52*n,.016+.54*t,.5,o-.18),u(e+.27*a+r*.78,.6*n,.02+.59*t,.56,o+.1),u(e+a,n,t,1,o),l.push(s,s+1,s+4),c.push(s,s+1,s+2,s+2,s+1,s+3,s+2,s+3,s+4)}let d=new p;d.setIndex([...l,...c]),d.setDrawRange(l.length,c.length),d.setAttribute(`position`,new t(i,3)),d.setAttribute(`color`,new t(o,3)),d.setAttribute(`normal`,new t(s,3));let f=new _(new Float32Array(xi*e),xi);return f.setUsage(a),d.setAttribute(`bunch`,new r(f,4,0)),d.setAttribute(`comb`,new r(f,4,4)),d.setAttribute(`age`,new r(f,4,8)),d.instanceCount=0,d.boundingBox=new ne(new w,new w(li,8,ui)),d.boundingSphere=d.boundingBox.getBoundingSphere(new n),{g:d,data:f,wide:l.length,near:c.length}}var Ci=`
  vec2 normalOut=comb.xy;
  vec2 along=vec2(-normalOut.y,normalOut.x);
  float tip=color.r;
  float t=clamp((seatTime-age.x)/${yi},0.,1.);
  float spring=t*(1.-t);
  float contact=age.y<0.?1.:1.-smoothstep(0.,${bi},seatTime-age.y);
  float wet=napFront(bunch.xyz+vec3(normalOut.x,0.,normalOut.y)*.065).w;
  float load=contact*(1.-wet);
  float wind=.008*sin(1.95*breeze+age.z);
  float drift=tip*tip*(comb.w+wind+.014*spring);
  vec2 local=normalOut*(position.z*age.w+tip*.054*(1.-contact))
           +along*(comb.z*position.x+drift);
  float rise=position.y*(.92+.14*sin(11.*color.g+age.z))*bunch.w*(.89+.11*t+.65*spring);
  vec3 transformed=bunch.xyz+vec3(local.x,mix(-.005,rise,load),local.y);
  here=transformed;
  rootY=bunch.y;
  fleece=vec2(tip,color.g+.14*cos(age.z));
`;function wi(e,t,n,r,i,a=!1){let o=new te({roughness:.92,side:2,vertexColors:!0});return o.name=`Whistlepine / gathered velvet`+(r?` / jade`:``),o.customProgramCacheKey=()=>o.name+(a?` / sculpted`:``),o.onBeforeCompile=o=>{Object.assign(o.uniforms,{breeze:e.clock,flood:e.flood,floodTime:e.floodTime,seatTime:i,finishMask:{value:t},groundPigment:{value:Ve()},pads:{value:e.footprint}}),o.vertexShader=`varying vec3 here; varying vec2 fleece; varying float rootY;
`+Kr+`
      attribute vec4 bunch, comb, age;
      uniform float seatTime, breeze;
    `+o.vertexShader.replace(`#include <begin_vertex>`,Ci),o.fragmentShader=`varying vec3 here; varying vec2 fleece; varying float rootY;

      uniform sampler2D finishMask, groundPigment, pads;
    `+o.fragmentShader.replace(`#include <color_fragment>`,`
      vec2 p=here.xz;
      ${n}
      vec2 uvPad=p/vec2(${li}.,${ui}.);
      vec4 pressure=texture2D(pads,uvPad);
      vec2 napDir=(pressure.ba*255.-128.)/127.;
      float raised=smoothstep(.03,.93,fleece.x);
      vec3 turf=diffuseColor.rgb*${Wr(`pressure`,`napDir`)};
      turf*=1.+raised*(.38*(fleece.y-.58)-.19);
      turf=mix(turf,${r?`vec3(.42,.82,.16)`:`vec3(.46,.69,.047)`},raised*(.12+.31*fleece.y));
      diffuseColor.rgb=turf;
    `).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),En(o,!0,a)},o}function Ti(e,t,n,r,i,a,o,s,c=!1){let l=e(r*2,i*2)/2,u=[];if(l<=0||r<0||i<0||r>=li||i>=ui)return u;let d=di(a),f=fi(a),p=(n,r)=>n>=0&&n<li&&r>=0&&r<ui&&t(n*2,r*2)===`shelf`&&Math.abs(e(n*2,r*2)-l*2)<=(c?.096:0),m=B(Math.imul(pi(r*311),40777)^pi(i*1293));for(let[t,a,h,g,_]of n){let n=r+(t*d+a*f)*o,v=i+(a*d-t*f)*o,y=(h-_)*o,b=(g-_)*o,x=_*o,S=x*gi*.5;for(let t=0;t<4;t++){let r=[1,0,-1,0][t],i=[0,1,0,-1][t],a=t%2?y:b,o=t%2?b:y,h=2*a+S;if(h<.01)continue;let g=mi(1,pi(h/.176)),_=h/g;for(let t=0;t<g;t++){let h=_*(t+.37+.26*m()),g=mi(0,h-2*a)/x,y=r*di(g)-i*fi(g),b=i*di(g)+r*fi(g),S=hi(h,2*a)-a,C=o*r-S*i+y*x,w=o*i+S*r+b*x,T=n+C*d+w*f,E=v+w*d-C*f,D=y*d+b*f,O=b*d-y*f,k=m()*gi*2,A=.79+.35*m(),j=(m()-.5)*.088+.058*(-O-.36*D),M=.36+.56*(.5+.24*fi(T*8.92+E*5.7)+.26*fi(E*9.7-T*11.3))+.29*m(),N=s*M*(1+.3*(1.3-M));p(T,E)&&p(T+.16*D,E+.16*O)&&p(T+.14*D-.14*O,E+.14*O+.14*D)&&p(T+.14*D+.14*O,E+.14*O-.14*D)&&u.push(T,c?e(T*2,E*2)/2:l,E,N,D,O,hi(1.13,_/.18)*(.84+.32*m()),j,0,-1,k,A)}}}return u}function Ei(t,n,r,i,a,o,s,c=!1){let l={value:0},u=wi(t,r,s,o,l,c),d=Si(512),f=!1,p=1/0,m=0,h=!0,g=new e(d.g,u);g.name=u.name,g.receiveShadow=!0,g.visible=!1,g.raycast=()=>{},g.onBeforeRender=(e,t,n)=>{let{g:r,wide:i,near:a}=d;ii(g,n)<.055?r.setDrawRange(0,i):r.setDrawRange(i,a)};let _=new Map,v=new Map,y=new Map,b=[y,_,v];function x(e,t){let n=new Set,r=l.value;t((t,o,s,l,u,d,p)=>{if(!o)return;n.add(t);let g=e.get(t);if(g&&g.until<0)return;let _=g?.sites??Ti(i,a,o,s,l,u,d,p,c);e.set(t,{sites:_,since:h?r-yi:r,until:-1}),h||(m=r+yi),f=!0});for(let[t,i]of e)i.until<0&&!n.has(t)&&(h?e.delete(t):(i.until=r,p=hi(p,r+bi)),f=!0)}function S(e){t.pins(e),x(_,t=>{for(let{kind:n,at:[r,i]}of e)(n===`Base`||n===`Evac pylon`)&&t(n+`:`+r+`:`+i,[vi[n]],r,i,0,.5,n===`Base`?.174:.127)})}function C(e){x(v,t=>{for(let{kind:n,at:[r,i],yaw:a,lift:o,scale:s}of e)!_i[n]||o>.035*s||o<-.22*s||t([n,r,i,a,s].join(`:`),_i[n],r,i,a*gi/180,s/2,hi(.175,.145*s))})}let w=[];function T(e){t.occupy(e);let n=0,r=!1;for(let t of e){if(t.kind===`hq`||t.motion&&(t.motion.phase===`jump`||t.motion.lift>.03))continue;let e=(t.x+li*2*t.z)*2+Number(t.kind===`turret`||t.kind===`water`);w[n]!==e&&(w[n]=e,r=!0),n++}(r||n!==w.length)&&(w.length=n,x(y,e=>{for(let t of w){let n=Math.floor(t/2),r=t%2?`turret`:`pylon`;e(String(t),[vi[r]],n%(li*2)/2,Math.floor(n/(li*2))/2,0,.5,r===`turret`?.118:.133)}}))}function E(){let e=0;for(let t of b)for(let n of t.values())e+=n.sites.length/xi;e>d.data.count&&(d.g.dispose(),d=Si(2**Math.ceil(Math.log2(e))),g.geometry=d.g);let{g:t,data:n}=d,r=0;for(let e of b)for(let t of e.values()){n.array.set(t.sites,r);for(let e=r;e<r+t.sites.length;e+=xi)n.array[e+8]=t.since,n.array[e+9]=t.until;r+=t.sites.length}g.visible=e>0,t.instanceCount=e,n.clearUpdateRanges(),r&&(n.addUpdateRange(0,r),n.needsUpdate=!0),f=!1}function D(e,t=!1){if(t||p<=e){p=1/0;for(let n of b)for(let[r,i]of n)i.until>=0?t||e>=i.until+bi?(n.delete(r),f=!0):p=hi(p,i.until+bi):t&&i.since>e-yi&&(i.since=e-yi,f=!0);t&&(m=0)}f&&E()}function O(e,n=!1){let r=t.advance(e,n),i=l.value+=mi(0,e);return h=n||e<=0,D(i,h&&f||n&&(m>0||p<1/0)),r||m>i||p<1/0}return S(n),{...t,mesh:g,pins:S,place:C,occupy:T,advance:O,reset:()=>{t.reset(),D(l.value,!0)},dispose:()=>{u.dispose(),t.dispose()}}}var{cols:Di,rows:Oi}=R,{hypot:ki,ceil:Ai,min:ji,max:Mi}=Math,Ni=()=>0;function Pi(e,t,n,r){let i=ue(n),a=[],o=0;function s(){a.length>1&&r.push({rim:new Xn(a),tier:n}),a=[]}for(let n=1;n<t.length;n++){let r=t[n-1],c=t[n],l=pe(r,c);if(l<1e-5)continue;let u=(c[1]-r[1])/l,d=(r[0]-c[0])/l,f=Ai(l/.14);for(let t=0;t<f;t++){let[n,p]=fe(r,c,(t+.5)/f),m=n+.043*u,h=p+.043*d,g=m<0||m>Di||h<0||h>Oi?-1.35:e(m*2,h*2)/2,_=e=>{let[t,n]=fe(r,c,e/f);return{x:t,z:n,nx:u,nz:d,y:i,floor:g,s:o+l*e/f}},v=a.at(-1);if(v&&(v.nx*u+v.nz*d<.83||Math.abs(v.floor-g)>.39)&&s(),i-g<.19)s();else{if(!a.length)a.push(_(t));else if(v){let e=ki(v.nx+u,v.nz+d);v.nx=(v.nx+u)/e,v.nz=(v.nz+d)/e}a.push(_(t+1))}}o+=l}s()}function Fi(e,t,n,r){let i=H(`#ffedc8`),a=H(n.jade?`#9b7955`:`#954f38`),o=H(n.jade?`#e7c696`:`#e99b67`),s=H(`#fff9dc`).multiplyScalar(1.16);for(let c of[`left`,`right`]){let l=c===`left`?`right`:`left`,u=[0];for(let e=1;e<t.length;e++){let n=pe(t[e-1][c],t[e][c]);u.push(u[e-1]+n)}let d=u.at(-1);if(d<1e-4)continue;let f=d/Mi(1,Math.round(d/1.44)),p=[],m=-1,h=()=>{p.length>1&&r.push({rim:new Xn(p),tier:0,road:!0}),p=[]};for(let r=0;r<t.length;r++){let g=t[r],_=g[c],v=g[l],y=pe(_,v);if(y<.001){h(),m=-1;continue}let[b,x]=_,S=(b-v[0])/y,C=(x-v[1])/y,T=ue(be(e,[b+S*.04,x+C*.04]));g.y-T>.12?p.push({s:u[r],x:b,z:x,nx:S,nz:C,y:g.y,floor:T}):h();let D=t[r-1]??g,O=u[r-1]??0,k=e=>{let t=(e-O)/(u[r]-O||1),p=fe(D[c],_,t),h=fe(D[l],v,t),b=D.y+(g.y-D.y)*t,x=(t,r,i)=>{let[a,o]=fe(p,h,t);return n.push(new w(a,b+r,o),i,e,t*y)},S=ji(e,d-e),C=E.smoothstep(S,0,.62),T=Math.abs(e-f*Math.round(e/f)),k=1-E.smoothstep(T,.005,ji(.032,.19*f)),A=.006+C*ji(.146,.039*y)*(1-.26*k),j=.973+.044*Math.sin(37*Math.floor(e/f)),M=i.clone().multiplyScalar(j).lerp(a,.63*k),N=s.clone().lerp(o,.79*k),P=o.clone().multiplyScalar(c===`right`?.93:.75).lerp(a,.58*k),F=x(.031,.002,a);if(x(.035,A*.8,P),x(.043,A*.972,N),x(.048,A,M),x(.082,A,M),x(.09,A*.955,N),x(.096,A*.78,P),x(.099,.002,a),m>=0)for(let e=0;e<7;e++)n.quad(m+e,F+e,F+e+1,m+e+1);m=F};for(let e=Math.max(1,Math.floor(O/f));e*f<u[r]+.032&&e*f<d-.001;e++){let t=ji(.032,f*.19);for(let n of[e*f-t,e*f,e*f+t])n>O+1e-4&&n<u[r]-1e-4&&k(n)}(!r||u[r]>O+1e-4)&&k(u[r])}h()}}function Ii(e,t,n=_e(e).quarryShelf,r=!1){let i=e.stamps.some(e=>e.flare),a=i?_e(e,!1,!1).quarryHeight:t,o=i?ge(e):void 0,{tex:s,contact:c,shadeProps:l,floorAt:u}=tt(t),d=We(r),f=Ei(ci(e,s,r,d),e.pins,s,t,n,r,d);return f.sole.bind(u),{key:r?`orchard-jade-v1`:`whistlepine-v4`,mask:s,pigment:Ve(),footprint:f.footprint,turf:f,shadeProps:e=>{f.sole.begin(),l(e,f.sole.prop),f.sole.end(),f.place(e)},paint:d+`
      vec4 pressure=texture2D(footprint,p/vec2(${Di}.,${Oi}.));
      // A soft change of sheen, not a second shadow. It remains readable
      // when the individual blades recede at the strategy camera distance.
      if(here.y>.01){
        vec2 napDir=(pressure.ba*255.-128.)/127.;
        diffuseColor.rgb *= ${Wr(`pressure`,`napDir`)};
      } else diffuseColor.rgb *= 1.-vec3(.51,.42,.27)*pressure.g;
    `,walls:Ue(!1,r),road:Ue(!0,r),laneUV:!0,detail(i,s){let l=new m,u=new Yn(!0,r),d=new Yn(!1,r);l.name=(r?`Orchard Jade`:`Whistlepine`)+` / contour relief`;let p=[];for(let{tier:e,polygons:t}of i)if(!(e<=0))for(let n of t)for(let t of n)Pi(a,t,e,p);for(let t of s)Fi(e,t,u,p);let h=Mi(.12,ji(1,370/(p.reduce((e,t)=>e+t.rim.length,0)||1)));for(let{rim:e,tier:n,road:r}of p){let i=e.path[0],a=Math.round(i.x*18223+i.z*52089+n*78897),s=o&&!r?(e,t,r)=>o(e,t,n,r):Ni;if(dr(u,e,s,B(a),r?void 0:{heightAt:t,contact:c}),!r){if(kr(d,e,B(a+2297),h),o)for(let t=.08;t<e.length;t+=.18){let n=e.at(t);if(n.floor<-.01)continue;let r=s([n.x,n.z],[n.nx,n.nz],n.floor);r>.03&&c(n.x+n.nx*r,n.z+n.nz*r,n.floor,.57,ji(111,r*131))}Or(d,e,B(a+5327),h,t,s,c)}}u.count&&l.add(u.mesh()),d.count&&l.add(d.mesh());let g=f.plant(t,n,c);return g&&(g.add(f.mesh),l.add(g)),l}}}function Li(){return new o({name:`Tidecut · mineral wash`,fog:!0,uniforms:C.clone(N.fog),vertexShader:`
      #include <fog_pars_vertex>
      attribute vec4 bed;
      varying vec3 p, axis;
      varying vec4 layer;
      void main() {
        p = position;
        axis = normal;
        layer = bed;
        vec4 mvPosition = modelViewMatrix * vec4(position,1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec3 p, axis;
      varying vec4 layer;

      float grain(vec2 x) {
        vec3 a = fract(x.xyx * vec3(.1031,.1030,.0973));
        a += dot(a, a.yzx + 33.33);
        return fract((a.x + a.y) * a.z);
      }
      float noise(vec2 q){
        vec2 i = floor(q), t = fract(q);
        t = t * t * (3.-2.*t);
        return mix(mix(grain(i),grain(i+vec2(1,0)),t.x),
                   mix(grain(i+vec2(0,1)),grain(i+1.),t.x), t.y) - .5;
      }

      void main(){
        vec3 nf = normalize(cross(dFdx(p),dFdy(p)));
        vec2 q = p.xz + p.y * vec2(.37,.84);
        float brush = noise(q*.63) + .36*noise(q*1.83);
        float grit = noise(q*7.) + .42*grain(floor(q*22.))-.21;
        float turf = smoothstep(-.012,.011,layer.y + .024*brush + .017*grit);
        float sand = step(1.5,layer.y); // ochre shallows and stepping stones
        turf *= 1.-sand;
        vec3 n = normalize(mix(axis,nf, .57-.51*turf));
        float sun = dot(n, normalize(vec3(-.62,1.15,.50)));
        float warmth = smoothstep(-.49,.62,sun);
        float top = smoothstep(.08,1.,n.y);

        float stratum = layer.x + .028*brush + .005*grit;
        float w = min(.08, .004 + .45*fwidth(stratum));
        float bank = smoothstep(.22-w,.22+w,stratum);
        float vein = smoothstep(.51-w,.51+w,stratum) - smoothstep(.66-w,.66+w,stratum);
        float shell = smoothstep(.50-w,.50+w,stratum) - smoothstep(.527-w,.527+w,stratum);
        float cap = smoothstep(.82-w,.82+w,stratum);
        vec3 stone = mix(vec3(.858,.419,.247),vec3(1.,.606,.325),bank);
        stone = mix(stone,vec3(1.,.796,.515),vein);
        stone = mix(stone,vec3(1.,.486,.288),cap);
        stone += shell * vec3(.063,.13,.148);
        // Keep a warm glow under the stone. Dark occlusion is carried by
        // form, particularly under the grass overhang and inside the crown.
        stone = mix(stone * vec3(.595,.496,.62) + vec3(.081,.071,.104),
          stone * vec3(1.055,1.092,1.09) + vec3(.016,.03,.021),warmth);
        stone += top * vec3(.027,.112,.129);
        stone *= layer.w + .09*brush + .05*grit;
        vec3 moss = mix(vec3(.276,.419,.068),vec3(.684,.841,.148),
            clamp(.12*warmth + .89*top,0.,1.));
        moss *= layer.w + .078*brush + .12*grit;
        vec3 face = mix(stone,moss,turf);
        float highTide = layer.x + .007*brush;
        vec3 shore = mix(vec3(.914,.637,.243),vec3(1.03,.878,.557),
                         smoothstep(.016,.14,highTide));
        shore -= vec3(.021,.083,.087)*smoothstep(.162,.188,highTide);
        shore += .051*brush+.034*grit;
        face = mix(face,shore,sand);
        float waterline = 1.-smoothstep(-.78,1.36,p.y+.13*brush);
        face = mix(face, face*vec3(.46,.51,.72) + vec3(.075,.132,.225), waterline*(1.-sand));
        vec3 pebble = mix(vec3(.212,.552,.398),vec3(.622,.602,.23),
                   smoothstep(-1.04,-.34,p.y+.13*brush));
        pebble += vec3(.354,.218,.097)*clamp(.74*sun+.26*n.y,0.,1.)+.031*brush+.046*grit;
        face = mix(face,pebble,step(2.5,layer.y));
        face = mix(face,vec3(.631,.798,.934),layer.z);
        gl_FragColor = vec4(pow(max(face,vec3(0.)),vec3(2.18)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `})}var{sin:Z,cos:Ri,PI:zi}=Math,{lerp:Bi,smoothstep:Vi}=E,Hi=zi*2,Ui=-2.8,Wi=(e,t)=>Math.sign(e)*Math.abs(e)**+t,Gi={x:8.5,y:9,z:-10,width:7.5},Ki=class{xyz=[];bed=[];tris=[];add(e,t,n,r,i=!1){let a=this.xyz.length/3;for(let o=0;o<e;o++)for(let e=0;e<t;e++){let[s,c,l,u,d,f]=r(o,e*Hi/t);if(this.xyz.push(s,c,l),this.bed.push(u,d,n,f),!o)continue;let p=a+(o-1)*t+e,m=a+(o-1)*t+(e+1)%t;i?this.tris.push(p,m,p+t,m,m+t,p+t):this.tris.push(p,p+t,m,m,p+t,m+t)}if(!i){let n=a+(e-1)*t;for(let e=1;e<t-1;e++)this.tris.push(n,n+e+1,n+e)}}mesh(n,r){let i=new L;i.setAttribute(`position`,new t(this.xyz,3)),i.setAttribute(`bed`,new t(this.bed,4)),i.setIndex(this.tris),i.computeVertexNormals(),i.computeBoundingSphere();let a=new e(i,r);return a.name=n,a}},qi=[[8,-3,21.2,-3,-14.1,3.8],[9,2.5,21.5,.4,-14,3.6],[11,6.7,23.8,4,-13.6,3.5],[15,10.2,26.4,7.3,-13.2,3.7],[19,12.6,29.5,9.7,-12.9,3.5],[24,15.1,33.2,11.9,-12.4,3.4],[31,17.5,37,13.3,-12.1,3.1],[39,19.5,41,13.9,-11.4,3],[45,19.6,45,13.3,-11.1,2.95],[50,18.3,48,11.8,-10.9,3.1],[53,15.7,50,9.5,-11,3.3],[55,11.7,51,6.4,-12.1,3.2],[55,6.8,50,3.1,-13.4,3.1],[56,1.8,48,-.6,-14.1,3.35],[58,-3,45,-3,-14.4,3.9]],Ji=[[90,-3,96,-3,-17,2.5],[90.5,1.9,96,.1,-17,2.4],[92,4.9,97,3.1,-17,2.3],[95,6.4,98,4.4,-16.5,2.1],[99,7.9,100,4.9,-16,1.9],[103,9.1,102,4.2,-16,1.8],[105,8.5,103,3.1,-16.2,1.95],[106,4,104,.5,-16.6,2.05],[108,-3,104,-3,-17.2,2.35]];function Yi(e,t,n,r){let i=(t.length-1)*4,a=t===qi,o=a?36:24,s=e=>new ee(t.map(t=>new w(t[e],t[e+1],t[4]))).getPoints(i),c=s(0),l=s(2);e.add(i+1,o,n,(e,n)=>{let o=e/i,s=Math.min(t.length-2,Math.floor(e/4)),u=Bi(t[s][5],t[s+1][5],e/4-s),d=.5+.5*Wi(Ri(n),.84),f=Wi(Z(n),.81),p=.45*Z(o*27+f*1.6)+.29*Z(11*o-2*n)+.26*Z(47*o+n),m=.29*p+.14*Ri(o*23-4*n),{x:h,y:g,z:_}=l[e].clone().lerp(c[e],d),v=Vi(o,.145,.255)*(1-Vi(o,.68,.81)),y=.142+.046*p-.203*Math.exp(-((o-.41)**2)/.0048),b=d-1+y-(1-v)*.5,x=Vi(b,-.042,.016),S=.27*x-.09*Math.exp(-((b+.054)**2)*450),C=.97*d+.126*Ri(11*o-2.7*d)+.056*p+.063*f+.046*Z(33*o+3*d),w=.765+.235*Vi(d,.09,.43)-.17*Math.exp(-((b+.039)**2)*700),T=a?Math.max(0,g-4):0,E=r?h*r.span+r.east:h,D=g+m+x*.21-.35*T,O=_+(u+m+S)*f-.15*(1-d)-.53*T;return[E+m,r?(D-He)*r.rise+He:D,O+(r?.forward??0)*T,C,b,w*(a?Zi(E,g,_,void 0,r?.cliffs):1)]},!0)}var Xi=[[-1,1.14],[.02,1.07],[.18,1.01],[.3,.99],[.53,.968],[.61,.96],[.76,.901],[.85,.87],[.89,.873],[.925,.925],[.964,.904],[1,.821],[1.035,.63],[1.054,.31],[1.057,.07]];function Zi(e,t,n,r,i=ea){let a=0;for(let o of i){if(o===r||t>=o[4])continue;let i=(e-o[0])/o[2],s=(n-o[1])/o[3],c=1-Vi(i*i+s*s,.69,1.58);a=Math.max(a,c*Vi(o[4]-t,0,3.4))}return 1-.225*a}function Qi(e,t,n=ea){let[r,i,a,o,s,c,l,u=0,d=`grass`]=t,f=r*.63+i*.93,p=Math.min(1,a/3,o/3),m=Ri(c),h=Z(c),g=d===`grass`,_=p<.8?12:u>.3?20:32,v=g?Xi:[[-1,1.24],[.03,1.01],[.42,.85],[.79,.65],[.96,.43],[1,.09]];e.add(v.length,_,u,(e,c)=>{let[p,_]=v[e],y=.08*Z(3*c+f)+.038*Z(5*c+f*2+p*.65)+.021*Z(7*c-1.6*p),b=.022*Z(8*c+f)*Z(9*p+f),x=g&&s<5?.3:0,S=_*(1+y+b)*(1-x*Math.max(0,p)),C=a*S*Wi(Ri(c),.83),w=o*S*Wi(Z(c),.83),T=C/a,E=.5*Z(5*c+f)+.3*Z(7*c-f)+.2*Ri(11*c),D=.102*Z(c*2+p*1.5+f)-.04*Z(c*4+p*2),O=Vi(p,.72,1.04),k=p+p*(T*l+.053*Z(3*c+f)*_+(1-O)*D-O*_*.027*E),A=(g?1-.22*Math.exp(-((p-.865)**2)*470):1)+.033*E,j=g?p-.918+.032*E:d===`pebble`?3:-1,M=r+C*m-w*h+.045*a*p*Z(f),N=e===0?Ui:-1.05+(s+1.05)*k,P=i+C*h+w*m+.06*o*p*Ri(f);return[M,N,P,p+.124*T+.094*Z(2*c+f+p*1.5)+.025*E,j,A*(u>.2?1:Zi(M,N,P,t,n))]})}function $i(e,t){let{x:n,y:r,z:i,width:a}=t,o=a/2+.24,s=r-.15,c=[[Ui,.8,1.06],[1,.07,1.04],[s-.5,-.35,1],[s-.15,-.32,1],[s,-.35,.97],[s,-.63,.93]];e.add(c.length,16,0,(e,t)=>{let[r,a,l]=c[e],u=Wi(Ri(t),.12),d=Wi(Z(t),.12);return[n+u*o*l,r,i+a+(d-1)*9*.5,r/s-.1,-1,.86]})}var ea=[[-5.65,-17.75,9.33,8.35,12.3,.12,-.05],[1.52,-14.4,3.26,5.85,9.54,-.07,-.06],[14.9,-15.1,2.8,6,10.2,.09,-.06],[5,-25.5,17,7.3,15.2,.12,-.16],[-15.6,-13.9,11.7,10.3,17,.14,-.29],[-13.65,-2.6,6.45,10.6,9.5,-.17,-.27],[-18.3,9,10.4,13.1,12.9,-.08,.02],[-17.2,20.2,8.4,11.5,9.25,.25,-.086],[-27.5,4.2,11.5,24.5,18.7,-.18,.12],[-20.5,28.2,8.6,8.4,4.75,.29,-.16],[57.9,-15.9,3.3,3.9,5.1,-.2,-.25,.04],[51.96,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[55.4,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[58.9,-13.6,2,2.1,1.6,-.2,-.2,.05,`stone`]],ta=[[79,-17.5,3.15,2.85,2.45,.19,-.24,.32],[81.1,-17.1,1.91,2.11,1.25,-.15,-.13,.32,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[35.3,-27.1,3.48,2.93,1.84,.15,.13,.41],[59,-37,6.1,4.1,3.1,.02,-.21,.43],[87,-37,2.9,3.25,2.4,.1,-.11,.48],[20.4,-31,9.6,6.8,6,-.19,-.22,.39],[-19,-34,24,16,21,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]];function na(e){let t=[[Ui,1.06],[-1.05,1],[-.93,.958],[-.74,.905],[-.51,.844],[-.15,.713],[.42,.51],[.72,.34],[.86,.09]];e.add(t.length,80,0,(e,n)=>{let[r,i]=t[e],a=55+29*Z(n);return[-27+(14.36+1.08*Ri((a-42)*.38)+9.5*Vi(a,59,80))*Wi(Ri(n),.54)*i,r,55+(a-55)*i,1-i,2,1]})}var ra=[[-24,68.9,10.7,8.1,3.76,.18,-.15],[-9.9,43,1.16,1.18,-.19,.31,.16,0,`pebble`],[-8.35,48.6,2.19,1.65,.43,.6,-.21,0,`pebble`],[-8.23,53.3,1.14,.91,-.36,-.23,.04,0,`pebble`],[-10.19,55.8,.74,.56,-.58,.54,-.27,0,`pebble`],[-7.74,61.1,1.66,1.3,.06,.62,.18,0,`pebble`]];function ia(e=Li(),t,n=!0){let r=new m;r.name=`Tidecut coast`;let i=t?.lip??Gi;r.userData.tidecutLip={...i};let a=new Ki;Yi(a,qi,0,t),r.add(a.mesh(`Great arch`,e));let o=new Ki;$i(o,i);let s=t?.cliffs??ea;for(let e of s)Qi(o,e,s);r.add(o.mesh(`Cascade cliffs`,e));let c=new Ki;n&&Yi(c,Ji,.36);for(let e of t?.islands??ta)Qi(c,e,s);if(r.add(c.mesh(`Distant arcades`,e)),n){let t=new Ki;na(t);for(let e of ra)Qi(t,e,s);r.add(t.mesh(`Golden strand`,e))}return r}var{sin:aa,cos:oa,min:sa,max:ca,hypot:la,PI:ua}=Math,{lerp:da,clamp:fa}=E,pa=[[0,6,9,20,26,34,37,44,55,60],[0,10,14,21,30,34,44,51,60,64,69,82,88,96],[0,9,14,19,30,33,40,52,60],[0,7,18,23,37,44,48,55,65,68,76,80,89,96]],ma=[[[8,7.2,2.1],[29,13,2.9],[42,4,1.52],[53,8,2.2]],[[8.9,10,2.36],[19,4.7,1.23],[27,10.45,3.07],[33,4.9,2.15],[48,18.75,3.22],[57.5,7.2,1.07],[71,8.5,2.87],[85,5.6,1.5]],[[5,5,1.51],[16,8,2.28],[34,13,2.68],[51,6,1.61]],[[8,11,2.1],[26,7.3,2.74],[42,4.9,1.53],[57,14,3.19],[70,6,1.46],[82,9,2.42]]],ha=[[16,45],[14,36.5,65,88.4],[23,47],[16,33,72]];function ga(e,t,n,r){let i=(e,n)=>new j(t?n:e),a=i(6369090,8416349),o=i(8602713,0xb19982),s=i(0xb75b40,0xd3b697),c=i(0xe17a46,0xf0d8bc),l=i(0xffb978,0xfff2d6),u=i(0xffda90,0xfffaeb),d=i(7832358,4363052),f=i(0xdac547,0x9aca34),p=i(5329186,1925168),m=i(0xffe682,0xfffbed).multiplyScalar(1.47),{w:h,d:g}=xe,_=[[0,0],[0,g],[h,g],[h,0]];for(let[t,i]of pa.entries()){let[h,g]=_[t],[v,y]=_[(t+1)%4],b=new w(v-h,0,y-g).normalize(),x=new w(-b.z,0,b.x),S=(e,t,n)=>new w(h+b.x*e+x.x*t,n,g+b.z*e+x.z*t),C=x.dot(r),T=b.dot(r),E=B(58614+t*214751),D=E()*ua*2,O=(t,n,r)=>e.point(t,n,.016,-2-r),k=i.map((e,t)=>t===0||t===i.length-1?0:sa((e-i[t-1])*.64,1.25+1.57*E()+.54*aa(e+D))),A=e=>1.06+.38*aa(.32*e+D)+.27*aa(.61*e+1.39),j=(e,t)=>S(e,da(-.13,A(e),t),-.556-3.98*t-.24*(.52+.47*aa(.46*e+D))*(1-t));function M(t,n,r,i){let d=t[0],f=t[3],p=(d[0]+f[0]+t[1][0]+t[2][0])*.25,m=(d[1]+f[1]+t[1][1]+t[2][1])*.25,h=E(),g=fa(.65+.45*C+r*.51+.22*(E()-.5),.065,1),_=o.clone().lerp(s,fa(g*1.35,0,1)).lerp(c,g**2).multiplyScalar(.82+.26*E()),v=e=>_.clone().lerp(o,.55*ca(0,(e-.44)/.56)).lerp(a,.35*ca(0,1-e*6)),y=.17*(E()-.41),b=(e,t)=>n+.18*t+fa(y*(e-p),-.27,.27),S=O(j(p,m).addScaledVector(x,b(p,m)+.084),v(m),h);for(let n=0;n<4;n++){let[r,c]=t[n],[d,f]=t[(n+1)%4],y=(f-c)*3.98,C=d-r,w=la(C,y),D=fa((C*.89-T*y)/w,0,1),k=n===0,A=k?.74+.22*g:D*.54,M=fa(.89+.22*(C-y*T)/w+.12*(E()-.42),.46,1.32),N=k?_.clone().lerp(l,A).multiplyScalar(1.02):o.clone().lerp(s,.34+D*.6),P=w>2.65?[0,.28+.44*E(),1]:[0,1],F=-1;for(let t of P){let n=t===0||t===1,o=da(r,d,t),g=da(c,f,t),_=.5+.5*aa(o*26.7+g*7.9+h*3.1),y=(n?.064:.052)+.052*_,C=da(o,p,y),w=da(g,m,y),T=(n?.154:.035)*(.36+.84*_),E=j(C,w).addScaledVector(x,b(C,w)-T),D=j(o,g),k=D.clone().addScaledVector(x,ca(.045,b(o,g)-.18-T)),P=O(D,(g===0?s:a).clone().multiplyScalar(.82),h);O(k,N.clone().multiplyScalar(.79+.17*_),h),O(E,N.clone().lerp(u,A*(n?.47:.82)).multiplyScalar(.9+.15*_),h),O(E,v(w).multiplyScalar(M*(n?.93:1.04)).lerp(l,(i?.25:.12)*A),h),F!==-1&&(e.join(F,P,P+1,F+1),e.join(F+1,P+1,P+2,F+2),e.tris.push(S,F+3,P+3)),F=P}}}for(let t=1;t<i.length;t++){let r=i[t-1],o=i[t],c=O(S(r,0,-.55),s,0);O(S(o,0,-.55),s,0),O(S(o,.39,n-1.6),a,0),O(S(r,.39,n-1.6),a,0),e.join(c,c+1,c+2,c+3);let l=e=>[r-e*k[t-1],e],u=e=>[o-e*k[t],e],d=1.04+.48*aa(D+t*1.62)+.48*E(),f=.56*aa(r*.47+D)+.18*(E()-.5);if(o-r<4.2||E()<.34)M([l(0),u(0),u(1),l(1)],d,f,!1);else{let e=.29+.42*E(),t=(E()-.32)*.65,n=fa(e+t,.19,.85),r=fa(e-t,.16,.84),i=E()<.72;M([l(0),u(0),u(r),l(n)],d*(i?.53:1),f-.35,!1),M([l(n),u(r),u(1),l(1)],d*(i?1.18:.57),f+.32,!0)}}let N=B(t*93+9158);for(let t=1;t<i.length;t++){let n=i[t-1],r=i[t]-n,a=N(),d=r*(.45+.53*N()),f=n+d*.43+(r-d)*N(),p=.72+N()*1.08,m=N()-.34,h=s.clone().lerp(c,.46+.49*N()),g=0;for(let t of[0,.16,.53,.9,1]){let n=f+(t-.5)*d,r=t===0||t===1,i=p*(r?.18:.75+.22*N()),s=.57+.23*N()+.43*(1-t)*m+(r?.37:0),_=O(S(n+.17,-.05,-.563),h,a);if(O(S(n+.08,i,-s),h.clone().lerp(l,r?.05:.54),a),O(S(n,i+.04,-s-.054),c.clone().lerp(u,r?.07:.66),a),O(S(n-.115,i+.13,-s-.177),h,a),O(S(n-.81,.23,-s-1.04),o,a),g)for(let t=0;t<4;t++)e.join(g+t,_+t,_+t+1,g+t+1);g=_}}function P(t,i,a,d,f,p){let m=E(),h=.79+.23*E(),g=.36*E(),_=f-n>1.3?1.26:.14+.13*E(),v=s.clone().lerp(l,.29),y=l.clone().lerp(c,.64).multiplyScalar(h),b=[[-.78,-.91],[.41,-1],[1,-.38],[.94,.37],[.61,.71],[-.35,1],[-.88,.78],[-1,.35]].map(([e,r])=>{e+=.096*(E()-.5),r+=.14*(E()-.5);let o=sa(-.57,f+p*e-.23*r+.09*(E()-.5)),s=t+a*.5*e,c=i+d*r;return{cap:S(s,c,o),lip:S(s-a*.012,c+.046*d,o-.084),root:S(s-_,c+g*d,n-.68)}}),x=O(S(t,i,sa(-.56,f+.11)),y,m);for(let[t,n]of b.entries()){let i=b[(t+1)%b.length],a=i.cap.clone().sub(n.cap).setY(0).normalize(),s=fa(.76+(a.z*r.x-a.x*r.z),.1,1),c=v.clone().lerp(o,1-s).multiplyScalar(h),l=y.clone().lerp(u,s*.86),d=e=>{let t=O(e.root,o.clone().multiplyScalar(.72*h),m);return O(e.lip,c,m),O(e.cap,l,m),O(e.cap,y.clone().multiplyScalar(.9+.19*E()),m),t},f=d(n),p=d(i);e.join(f,p,p+1,f+1),e.join(f+1,p+1,p+2,f+2),e.tris.push(x,f+3,p+3)}}function F(t,r,i){let d=r>14,f=r<6,p=d?4:r>9?3:f?1:2,m=.36+.61*E(),h=d?3.4:f?2.84:2.63+.58*E(),g=0,_=[0];for(let e=1;e<p;e++)_.push((e+.57*(E()-.5))/p);_.push(1);let v=_.map((e,a)=>{let o=d?.45+2.84*e:i*(.72+.41*e)+.55*(E()-.5),s=d?.23:m*.77,c=4*e*(1-e),l=t+r*(e-.5),u=h+(.42+.64*m)*c-(d?1.32:.67)*e+.77*(E()-.5),f=d?.46-.12*e:fa(u-.65-1.07*m,.23,1.2),g=d?.32:1,_=(a>0&&a<p?.91:.58)+.39*E();return{back:S(l+_,f,sa(-.567,n+o+s)),lip:S(l,u,sa(-.63,n+o-.27*g)),foot:S(l-1.53*_,u+.64,n-.69)}});for(let t=1;t<=p;t++){let r=v[t-1],i=v[t],f=E(),m=t===1||t===p,h=d?.23:1,_=.84+.26*E(),y=.91+.18*E(),b=c.clone().lerp(l,(d?.84:.46)+.14*E()).multiplyScalar(y),S=s.clone().lerp(c,.27+.58*E()).multiplyScalar(y),C=b.clone().lerp(u,.8),w=S.clone().lerp(o,.66),T=(E()-.33)*.57;for(let[t,l]of[0,.068,.26+.46*E(),.925,1].entries()){let u=l===0||l===1,d=t===2,p=(d?.29:u?-.1:.12)+.13*E(),v=r.lip.clone().lerp(i.lip,l).addScaledVector(x,p+T);v.y=sa(-.605,v.y+.16*(E()-.51)+(u?-.11:0));let y=r.back.clone().lerp(i.back,l),D=v.clone().addScaledVector(x,.041+.057*E());D.y-=.023+.083*E();let k=r.foot.clone().lerp(i.foot,l).addScaledVector(x,d?.28:u?-.47:.02),A=D.clone().lerp(k,.65+.21*(E()-.5)).addScaledVector(x,.09),j=(u?.65:d?1.15:1.07)*_,M=O(y,b.clone().multiplyScalar(u?.78:.97),f);if(O(y.clone().lerp(v,.47+.26*(E()-.5)).addScaledVector(x,u?0:.081),b.clone().multiplyScalar((u?.95:1.09)*_),f),O(v,b.clone().multiplyScalar(u?.91:1.02),f),O(v,C.clone().multiplyScalar(u?.69:d?1.07:.93),f),O(D,C.clone().lerp(c,.42),f),O(D,S.clone().multiplyScalar(j),f),O(A,S.clone().lerp(w,.37*h).multiplyScalar(j),f),O(k,o,f),t)for(let t of[0,1,3,5,6])e.join(g+t,M+t,M+t+1,g+t+1);if(u){let t=O(y.clone().addScaledVector(x,-1.14).setY(n-.81),a,f),r=w.clone().lerp(c,l===1?.06:.32),i=O(y,r,f);O(v,m?S:s,f),O(D,r,f),O(A,o,f),O(k,o,f);for(let n=0;n<4;n++)e.tris.push(t,i+n,i+n+1)}g=M}}}for(let[e,n,r]of ma[t])F(e,n,r);for(let r of ha[t]){let t=2.19+E()*.68,i=2.6+2.7*E();P(r,t,i,1.47,n+.46,.17);for(let e of[-1,1])P(r+e*(.39*i+E()*.42),t+.42+.52*E(),.83+1.24*E(),.41+.36*E(),n+.19+.4*E(),-.16);let a=r===36.5||r===45||r===23||r===72,o=a?1.24:r===65?.84:1;for(let s=0;s<6;s++){let c=r+(E()-.5)*i*.64*o,l=t+.32+.41*E(),h=n+.39,g=(.57+.49*E())*o,_=e.point(S(c,l,h),p,.035,.43);for(let t=0;t<8;t++){let n=t*ua*.25+E()*.19,r=g*(.67+.55*E()),i=oa(n)*r,o=aa(n)*r,s=r*(.54+.73*E())*(a?.54:1),u=d.clone().lerp(f,.16+.71*E()),p=e.point(S(c+i*.48-o*.28,l+o*.48+i*.28,h+s*.54),d,.025,.5);if(e.point(S(c+i*.47+o*.32,l+o*.47-i*.32,h+s*.55),u,.025,.5),e.point(S(c+i,l+o,h+s),u,.025,.5),e.tris.push(_,p,p+1),a){let t=u.clone().lerp(f,.21);e.point(S(c+.78*i-.24*o,l+.78*o+.24*i,h+s*.96),t,.025,.49),e.point(S(c+.78*i+.25*o,l+.78*o-.25*i,h+s*.81),t,.025,.49),e.join(p,p+1,p+4,p+3),e.tris.push(p+3,p+4,p+2)}else e.tris.push(p,p+1,p+2)}if(s%2==0||a&&s===3){let t=e.point(S(c+.068,l,h-.03),d,.028,.4),n=h+(a?1.29:1.55)*g,r=e.point(S(c+.081,l,n),f,.027,.31);e.tris.push(_,t,r);let i=e.point(S(c+.081,l+.012,n-.014),u,.027,.31);for(let t=0;t<10;t++){let r=t*ua*.2,a=g*(t%2?.089:.181);e.point(S(c+.081+a*oa(r),l+.75*a*aa(r),n-.67*a*aa(r)),m,.027,.31),t&&e.tris.push(i,i+t,i+t+1)}e.tris.push(i,i+10,i+1)}}}t===1&&(P(47.94,3.87,3.58,.81,n+2.18,.32),P(52.4,3.28,5.12,.74,n+.94,.69),P(23.86,3.51,2.47,.73,n+.88,.53),P(61.64,2.83,2.72,.94,n+.47,.21),P(34.15,3.61,1.23,.54,n+.31,.13),P(33.54,3.19,.86,.54,n+.21,.13))}}var{sin:Q,cos:_a,max:va,min:ya,PI:ba}=Math,{lerp:xa}=E,Sa=ba*2,Ca=xe.w/2,wa=xe.d/2,Ta=-3.8,Ea=w,Da=e=>new j(e);function Oa(e,t){let n=(t,n)=>Da(e?n:t);return{inland:t,sunk:n(9655116,9016977),shadow:n(9191757,0xaa988a),face:n(0xd86b44,0xe6c9aa),cap:n(0xffb275,0xfff5dc),sod:n(0x98983b,6532194),sun:n(0xe0c959,0xadce5b),brush:n(6378542,2578753),bark:n(7422251,7426626),leaf:n(7437857,2261573),leafTip:n(0xb3bc30,7717701),ridge:n(0xa886a4,7386786),haze:n(0xf3c3a2,0xb0e9dd),sky:n(0xb2c6ed,8969462),horizon:n(0xfce1d4,0xe0fff5),deep:n(4286338,556418),shallow:n(9677744,4311472),reflection:n(0xe8a166,0xf5dfb9),foam:n(0xffebcc,0xf0ffff)}}var ka=896,Aa=class{shadows;shadow(e,t,n,r){let i=this.shadows??=new Uint8Array(ka*ka),a=(e.x+48)*ka/192,o=(e.z+44)*ka/148,s=t*ka/192,c=n*ka/148;for(let e=va(0,Math.floor(o-c));e<=ya(895,o+c);e++)for(let t=va(0,Math.floor(a-s));t<=ya(895,a+s);t++){let n=((e-o)/c)**2+((t-a)/s)**2,l=e*ka+t;n<1&&(i[l]=va(i[l],r*255*(1-n*n)))}}xyz=[];rgb=[];wash=[];tris=[];point(e,t,n,r){return n<.1&&(e.y=ya(e.y,-.54)),this.xyz.push(e.x,e.y,e.z),this.rgb.push(t.r,t.g,t.b),this.wash.push(n,r),this.xyz.length/3-1}join(e,t,n,r){this.tris.push(e,t,n,e,n,r)}close(e,t){for(let n=0;n<t;n++){let r=e+n,i=e+(n+1)%t;this.join(r,i,i+t,r+t)}}geometry(){let e=new L;return e.setAttribute(`position`,new t(this.xyz,3)),e.setAttribute(`color`,new t(this.rgb,3)),e.setAttribute(`uv`,new t(this.wash,2)),e.setIndex(this.tris),e.computeBoundingSphere(),e}};function ja(e,t){let n=new Aa,r=B(0x927c548f),i=new Ea(-.62,1.15,.5).normalize(),a=(e,a,o,s,c,l,u)=>{let d=new Ea(-a.z,0,a.x),f=c+l,p=(r()-.18)*o*.81,m=(r()-.42)*l*.4,h=.63+r()*.43;n.shadow(e,o*.83+s*.5,s*1.53,.61);let g=[[-.82,-.81],[.63,-.83],[1,-.38],[.94,.69],[.43,1],[-.65,.91],[-1,.55],[-1,-.42]].map(([e,t])=>[e*(.87+.28*r()),t*(.9+.2*r())]),_=t.cap.clone().multiplyScalar(h),v=n.point(new Ea(e.x+a.x*p,f+.035,e.z+a.z*p),_,u,-1);for(let r=0;r<8;r++){let l=g[r],y=g[(r+1)%8],b=a.clone().multiplyScalar((y[1]-l[1])*s).addScaledVector(d,-(y[0]-l[0])*o).normalize(),x=t.shadow.clone().lerp(t.face,.47+.91*b.dot(i)).multiplyScalar(h*(.91+.1*Q(r*3.1+p))),S=(t,r,i,l)=>{let h=e.clone().addScaledVector(a,t[0]*o*i+p*r).addScaledVector(d,t[1]*s*i+s*.45*(1-r));return h.y=xa(c,f,r)+m*t[0]*r,n.point(h,l,u,-1)},C=t.shadow.clone().multiplyScalar(.39*h),w=S(l,0,1.04,C),T=S(y,0,1.04,C),E=S(l,.69,.94,x.clone().multiplyScalar(.77)),D=S(y,.69,.94,x),O=x.clone().lerp(_,.55).multiplyScalar(1+.21*b.dot(i)),k=S(l,.925,.8,O),A=S(y,.925,.8,O),j=S(l,1,.63,_.clone().multiplyScalar(.86)),M=S(y,1,.63,_);n.join(w,T,D,E),n.join(E,D,A,k),n.join(k,A,M,j),n.tris.push(j,M,v)}};function o(e,t,i,a,o,s){e.y<1&&t>.3&&n.shadow(e,t*1.42,t*1.04,.45);let c=t<.39?4:a>.38?5:7,l=r()*Sa,u=0;for(let[d,f]of[[-.7,.46],[-.13,1],[.51,.79],[.94,.34]]){let p=n.xyz.length/3;for(let u=0;u<c;u++){let p=u*Sa/c+l,m=_a(p),h=Q(p),g=f*t*(.91+.19*r()),_=new Ea(e.x+g*m,e.y+i*(d+r()*.13),e.z+g*h*.83),v=va(0,ya(1,.15+d*.94-m*.24+h*.17));n.point(_,o.clone().lerp(s,v),a,.7)}u&&n.close(u,c),u=p}for(let e=1;e<c-1;e++)n.tris.push(u,u+e,u+e+1)}function s(e,r,a,o){let s=r.clone().sub(e).normalize(),c=s.clone().cross(new Ea(0,0,1)).normalize(),l=s.clone().cross(c),u=n.xyz.length/3;for(let s of[e,r])for(let r=0;r<5;r++){let u=c.clone().multiplyScalar(_a(Sa*r/5)).addScaledVector(l,Q(Sa*r/5));n.point(s.clone().addScaledVector(u,s===e?a:a*.54),t.bark.clone().multiplyScalar(.85+.6*u.dot(i)),o,0)}n.close(u,5)}function c(i,a,c){let l=e?.6:1.11,u=(e,t,n)=>new Ea(i.x+e*a,i.y+t*a,i.z+n*a),d=u(l*.24,1.19,.08),f=u(l*1.52,2.38,.22);s(u(0,-.52,0),d,.37*a,c),s(d,f,.27*a,c);let p=e?.81:.54;n.shadow(i,a*1.17,a*.89,.93),n.shadow(u(1.7,-.5,-1),a*2.7,a*1.94,.76),n.shadow(u(2.86,-.5,-1.7),a*2.4,a*1.45,.65);for(let[e,n,i,m]of[[-1.09,1.86,.42,.98],[1.37,2.06,0,1.18],[.77,2.34,-.89,1.13],[-.72,2.59,-.41,1.36],[.12,2.53,.81,1.07],[.54,3.06,.02,1.24]]){let h=u(e+l*1.44,n+.14*r(),i);s(n<2.1?d:f,h,.15*a,c);let g=t.leaf.clone().lerp(t.leafTip,.19+.62*r());o(h,a*m,a*m*p,c,t.brush,g)}o(u(.25,.23,-.27),a*.92,a*.48,c,t.brush,t.leaf)}if(ga(n,e,Ta,i),!t.inland)return Ma(n);let l=t=>{let n=_a(t),r=Q(t),i=(n**8+r**8)**(-1/8),a=e?.92:0,o=Q(t*5+a)+.6*_a(t*8-.4)+.43*Q(t*13)+.18*_a(t*22),s=va(0,_a(t*3+1.86))**18,c=va(0,_a(t*3+1.86))**170,l=9.4+o*1.42+s*3.1+(e?1.56+1.1*_a(t*4):0);return{point:(e,a)=>{let o=ya(1,va(0,e*.055)),s=3.31*Q(t*4+e*.33)*o,u=c*ya(8,va(0,5.9+.18*e))*va(0,1-.0049*e*e);return new Ea(Ca+n*i*(Ca+l+e)+s*r,a-u,wa+r*i*(wa+l+e)-s*n)},mouth:s,cliff:1.53+1.18*(.5+.5*Q(t*7+a))+.52*o,crown:1.5+1.4*_a(t*5+a)+1.2*Q(t*3+1.41)+.68*Q(t*13),sweep:1.35*Q(t*9+1.91)+1.2*Q(t*4+.28),channel:c}},u=0,d=0;for(let e=0;e<=288;e++){let r=Sa*e/288,{point:i,mouth:a,cliff:o,crown:s,sweep:c}=l(r),f=Ta+o,p=f+2.54+.92*s-1.4*a,m=n.xyz.length/3,h=(e,t,a,o,s=1)=>{let c=i(e,t),l=.83+.11*Q(2*r+.19*e)+.087*_a(11*r+.7*e)+.059*Q(31*r);n.point(c,a.clone().multiplyScalar(l),o,s)};if(h(-1.22,-5.8,t.sunk,.13,-1),h(-.42,f-.27,t.face,.17,-1),h(.13,f,t.sun,.15),h(1.33,f+.35,t.sun,.14),h(3.49,f+.58+.17*s,t.sod,.18),h(4.44+.25*c,f+.73+.22*s,t.brush,.23),h(4.78+.25*c,p-.48,t.face,.21,-1),h(5.41+.25*c,p,t.cap,.22,-1),h(5.66+.25*c,p+.08,t.sun,.23),h(7.85+.32*c,p+.34,t.sun,.29),h(10.24+.4*c,p+.84+.32*s,t.sod,.35),h(12.51+.7*c,p+.75+.59*s,t.sun,.42),h(15.82+c,p+.61*s,t.sod,.47),h(19.76+c,.78*c-.28*s,t.sod,.53),h(20.37+c,2+.98*c-.28*s,t.face,.54,-1),h(20.94+c,2.52+c-.28*s,t.sun,.54),h(23.12+c,2+s+c,t.sun,.56),h(28.35+c,1.67*c+3,t.sod,.61),h(36,1.23*s+2,t.sun,.67),h(48,4+c,t.sod,.72),h(68,6+s,t.ridge,.87),h(250,11,t.ridge,1),d=n.xyz.length/3-m,e)for(let e=1;e<d;e++)n.join(u+e-1,u+e,m+e,m+e-1);u=m}let f=(e,t)=>{let n=0,i=e*.42;for(let a=0;a<288;a++){let o=a*Sa/288,s=Sa/288,c=l(o+s).point(0,0).sub(l(o).point(0,0)),u=c.length();for(;i<n+u;){let a=e*(.67+.79*r());t(o+s*(i-n)/u,c.clone().normalize(),a),i+=a}n+=u}};return f(4.3,(e,n,i)=>{let{point:s,cliff:u,crown:d,mouth:f,sweep:p,channel:m}=l(e);if(m>.13)return;let h=Ta+u,g=h+2.54+.92*d-1.4*f;if(a(s(-.34,0),n,i*.68,.95+r()*.91,-4.58,u+.85+r()*.38,.15),d>-.13&&r()<.91&&a(s(5.16+p*.25,0),n,i*.67,1.22,h-.4,2.89+.88*d-1.35*f,.24),r()<.47){let e=s(2,h+.46);for(let i=0;i<4;i++)o(e.clone().addScaledVector(n,i*.63),.56+r()*.53,.49+r()*.55,.18,t.brush,t.leafTip)}if(r()<.48)for(let e=0;e<7;e++)o(s(1.42+r()*1.91,h+.48).addScaledVector(n,r()*2.2),.13+r()*.13,.18,.16,t.sod,t.foam);d>.88&&r()<.54&&c(s(7.2+.33*p,g+.19),.82+r()*.65,.22)}),f(e?9.8:12.4,(t,n)=>{let{point:i,cliff:a,crown:o,mouth:s}=l(t);if(s>.58)return;let u=i(2.94,Ta+a+.58+.15*o);c(u,.83+r()*.67,.15),r()<(e?.78:.41)&&c(u.clone().addScaledVector(n,3.21),.69+r()*.35,.17)}),f(13.5,(e,i)=>{let{point:a,mouth:c,crown:u,sweep:d}=l(e);if(c>.45)return;let f=a(22.7+d,2+u+d-.19),p=Math.floor(2+r()*3);for(let e=0;e<p;e++){let a=f.clone().addScaledVector(i,1.46*e),c=.62+r()*.58;n.shadow(a,1.94*c,c,.65);let l=a.clone().add(new Ea(.58*c,1.39*c,0));s(a.clone().add(new Ea(0,-1.62,0)),l,.25*c,.54),o(l,1.42*c,.92*c,.54,t.brush,t.leaf)}}),Ma(n)}function Ma(e){let t=e.shadows?ka:1,n=new y(e.shadows??new Uint8Array(1),t,t,D);return n.magFilter=f,n.generateMipmaps=!!e.shadows,n.minFilter=e.shadows?T:f,n.needsUpdate=!0,{geometry:e.geometry(),shade:n}}var Na=`
attribute vec3 color;
varying vec3 paint;
varying vec4 view;
varying vec2 marks;
varying vec3 local;
void main(){
  paint = color;
  local = position;
  marks = uv;
  // At Studio's lowest 18 degree orbit keep near-side crowns beneath
  // the sightline to the lowest playable corner.
  vec3 q = position;
  vec2 outer = max(vec2(0.),abs(position.xz-vec2(48.,30.))-vec2(48.,30.));
  float slope = viewMatrix[1][2];
  q.y -= (1.-smoothstep(.31,.59,slope))*max(0.,q.y+.5-length(outer)*.28);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(q,1.);
  float span = 2.*gl_Position.w/projectionMatrix[0][0]/length(modelMatrix[0].xyz);
  view = vec4(gl_Position.xy,gl_Position.w,(1.-smoothstep(.77,.96,slope))*smoothstep(66.,108.,span));
}`,Pa=`
uniform vec3 haze, sky, horizon, ridge;
varying vec4 view;
uniform sampler2D shade;
uniform sampler2D ink;
varying vec3 paint;
varying vec2 marks;
varying vec3 local;
// A compressed horizon at game pitch. The silhouettes travel around
// the valley with yaw instead of sliding when the player drags the map.
vec3 uplands(vec2 ndc) {
  float h=.92 + (ndc.y-.92)*1.84;
  vec2 dir=vec2(viewMatrix[0][2],viewMatrix[2][2]);
  float a=atan(dir.x,dir.y)+ndc.x*.53;
  float u=a*13.;
  float cloud=.62+.18*sin(u*3.)+.09*cos(u*8.)+.16*sin(u*4.);
  vec3 c=mix(horizon,sky,smoothstep(.69,1.01,h));
  float puff=smoothstep(.828,.843,h)*(1.-smoothstep(.827,.838,h-.127*cloud));
  c=mix(c,horizon*1.21,.82*puff*smoothstep(-.4,.75,sin(a*22.)));
  float edges=.04*abs(ndc.x);
  float near=.717+edges+.069*sin(a*18.)+.018*cos(u*4.);
  float mid=.754+edges+.037*sin(u*2.)+.021*cos(u*5.)+.014*sin(u*8.);
  float far=.792+edges+.039*sin(u*3.)+.016*cos(u*6.)+.012*cos(u*12.);
  c=mix(c,mix(ridge,sky,.55),.69*(1.-smoothstep(far,far+.005,h)));
  c=mix(c,mix(ridge,sky,.21),.55*(1.-smoothstep(mid,mid+.005,h)));
  c=mix(c,mix(haze,ridge,.85),.74*(1.-smoothstep(near,near+.01,h)));
  return c;
}
void main() {
  vec2 bed = vec2(local.x-.71*local.z,local.y+.23*local.z);
  vec4 pigment = texture2D(ink,mix(local.xz*.107,bed*vec2(.107,.21),step(marks.y,-.5)));
  vec3 c = paint;
  if(marks.y < -1.5) {
    // Mineral wash follows the fault, not the camera. Narrow oxide lenses
    // under the torn upper lip; fade grain before it reaches subpixel size.
    float split=-2.-marks.y;
    float s=bed.x;
    // Two independent projections: when the wall turns over into a roof
    // the first projection would smear its grain along the top. Weight the
    // same two samples by the area of each projection on the actual facet.
    // Neither the coordinate nor the relative weight depends on view yaw.
    vec3 face=cross(dFdx(local),dFdy(local));
    float wall=abs(dot(face,vec3(.71,-.23,1.)));
    float roof=abs(dot(face,vec3(-.72,.964,1.)));
    float tilt=smoothstep(.12,.78,roof/max(1e-8,wall+roof));
    vec2 other=vec2(local.x+.72*local.z,local.y+.20*local.x-.82*local.z);
    vec4 chip=texture2D(ink,other*vec2(.079,.125)+split);
    float h=local.y+2.2-.84*(split-.5)-.38*sin(.32*s+split);
    float cut=h-.23*sin(.86*s+6.6*split)-.27*(chip.g-.5);
    float band=(1.-smoothstep(.05,.17,abs(cut)))*smoothstep(.23,.66,chip.g+.18*split);
    vec4 grain=mix(pigment,chip,tilt);
    float flex=1.36*(grain.b-.51)+.21*(grain.g-.5)+.32*(grain.a-.5);
    flex+=.081*(pigment.r-.5)+.125*(chip.g-.5)+.29*(mix(chip.b,pigment.b,tilt)-.51);
    // Warm grazed ridges and cool contact shade are baked to the stone,
    // never to the orbit camera. Only a narrow wet strip meets the surf.
    float wet=1.-smoothstep(-3.78,-3.47,local.y+.116*(chip.g-.5));
    c *= mix(vec3(1.),vec3(.69,.73,.85),wet);
    c *= max(.26,1.+flex)*mix(vec3(1.),vec3(1.05,.72,.56),.83*band);
    c += vec3(.27,.168,.077)*max(0.,grain.b-.58);
  } else {
    float tooth = dot(pigment-.5,vec4(.119,.218,.76,.19));
    c *= 1. + tooth*min(1.,abs(marks.y));
  }
  if (marks.y > .9) {
    float contact=texture2D(shade,(local.xz+vec2(48.,44.))/vec2(192.,148.)).r;
    c *= 1.-contact*vec3(.75,.68,.49);
  }
  float air = marks.x;
  c = mix(c,haze,min(.59,.54*air));
  c = mix(c,sky,smoothstep(.46,1.,air)*.78);
  vec2 ndc = view.xy / view.z;
  float veil=view.w*smoothstep(.71,.91,ndc.y);
  if(veil>0.)c=mix(c,uplands(ndc),veil*smoothstep(.08,.14,air));
  gl_FragColor = vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Fa=`
varying vec2 site;
void main(){
  site = position.xz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}`,Ia=`
uniform float clock, span;
uniform vec3 deep, shallow, foam, reflection;
uniform vec4 rect;
uniform sampler2D line, ink;
varying vec2 site;
void main() {
  float d = texture2D(line,(site-rect.xy)/rect.zw).r*span;
  float aa = max(.035,.76*fwidth(d));
  vec2 drift = vec2(-.008,.014)*clock;
  vec3 swell = texture2D(ink,site*.037 + drift).rgb;
  vec3 curl = texture2D(ink,site*vec2(.079,.174)+swell.gb*.046-drift).rga;
  float t = .5+.5*sin(clock*1.35+site.x*.31+site.y*.54+2.*swell.g);
  float nearRock = 1.-smoothstep(.05,2.4,d+.45*curl.r);
  vec3 c = mix(deep,shallow,.16+.55*swell.g+.39*nearRock);
  c = mix(c,reflection,.32*nearRock*smoothstep(.19,.62,swell.r));
  c += vec3(.1,.14,.15) * smoothstep(.44,.8,.53*curl.g+.47*curl.r);
  float bank = 1.-smoothstep(.025,.055+aa+.139*t,d+.12*(curl.g-.5));
  float ripple = 1.-smoothstep(.016,.03+aa,abs(d-.24-.33*t-.23*curl.g));
  c = mix(c,foam,min(1.,bank*(.48+.42*curl.g)+.65*ripple*smoothstep(.42,.75,swell.g)));
  gl_FragColor = vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function La(t,n=!1){let r=Oa(t,n),i={value:Ve()},{geometry:a,shade:s}=ja(t,r),c=new e(a,new o({side:2,uniforms:{ink:i,shade:{value:s},ridge:{value:r.ridge},haze:{value:r.haze},sky:{value:r.sky},horizon:{value:r.horizon}},vertexShader:Na,fragmentShader:Pa}));return c.name=n?`Whistlepine / uplands`:`Whistlepine / wave-cut banks`,c.renderOrder=9,c.raycast=()=>{},{banks:c,p:r,ink:i,shade:s}}function Ra(t=!1){let n=new m,r={value:0};n.name=t?`Orchard Jade / valley`:`Apricot Daylight / valley`;let{banks:i,p:a,ink:s,shade:c}=La(t,!0),{texture:l,rect:u}=Ke([i],Ta),d=new e(new k(192,148).rotateX(-ba*.5).translate(Ca,Ta,wa),new o({uniforms:{ink:s,clock:r,rect:{value:u},span:{value:dt},line:{value:l},deep:{value:a.deep},shallow:{value:a.shallow},foam:{value:a.foam},reflection:{value:a.reflection}},vertexShader:Fa,fragmentShader:Ia}));return d.name=`Whistlepine / river`,d.renderOrder=10,d.raycast=()=>{},n.add(i,d),{group:n,update(e){r.value=e},dispose(){n.removeFromParent(),n.clear();for(let e of[i,d])e.geometry.dispose(),e.material.dispose();l.dispose(),c.dispose()}}}function za(e,t=new S(48,30),n=!1){return new o({name:e?`Orchard / chalk headland`:`Apricot / red sandstone headland`,fog:!0,defines:{...e?{LIMESTONE:1}:{},...n?{SPILLWAY_MANTLE:1}:{}},uniforms:{...C.clone(N.fog),pigment:{value:Ve()},boardHalf:{value:t}},vertexShader:`
      #include <fog_pars_vertex>
      attribute vec4 bed;
      uniform vec2 boardHalf;
      varying vec3 p, axis;
      varying vec4 layer;
      void main() {
        p=position;
        axis=normal;
        layer=bed;
        // Only non-playable tops recede at Studio's shallowest pitch.
        // Leave the actual waterline and the complete spillway pinned.
        vec2 delta=max(abs(p.xz-boardHalf)-boardHalf,vec2(0.));
        float slope=viewMatrix[1][2];
        vec3 q=p;
        float clearance=.96*slope*inversesqrt(max(.01,1.-slope*slope));
        q.y=min(q.y,2.+length(delta)*clearance);
        vec4 mvPosition=modelViewMatrix*vec4(q,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform sampler2D pigment;
      varying vec3 p, axis;
      varying vec4 layer;

      void main() {
        vec3 nf=normalize(cross(dFdx(p),dFdy(p)));
        vec2 bed=vec2(p.x-.71*p.z,p.y+.23*p.z);
        vec4 cut=texture2D(pigment,bed*vec2(.107,.21));
        vec4 fleck=texture2D(pigment,bed*vec2(.185,.237)+.52);
        vec4 silk=texture2D(pigment,vec2(p.x+.35*p.z,p.z-.71*p.y)*vec2(.095,.153));
        float tooth=dot(cut-.5,vec4(.119,.218,.76,.19))+(fleck.b-.5)*.51;
        float turf=smoothstep(-.051,-.017,layer.y+.062*(silk.g-.5)+.043*(silk.r-.5));
        float sand=step(1.5,layer.y);
        turf*=1.-sand;
        vec3 n=normalize(mix(axis,nf,.78-.65*turf));
        float sun=dot(n,normalize(vec3(-.62,1.15,.5)));
        float warmth=smoothstep(-.61,.68,sun);
        float top=smoothstep(.02,.98,n.y);

        // A diagonal break occludes one side of the cleft and catches
        // bounced light on the other. The arch keeps its pale central vein.
        float strata=layer.x+.043*(cut.g-.5)+.014*(fleck.r-.5);
        vec2 fault=vec2(.124*bed.x-.092*p.y,.287*p.y+.039*bed.x);
        fault+=.13*sin(vec2(.26*bed.x+.24*p.y,.38*bed.x))+.055*sin(9.*strata);
        fault+=.027*(cut.gr-.5)+.011*(fleck.rg-.5);
        vec2 bevel=fract(fault);
        vec2 aa=min(vec2(.14),.57*fwidth(fault));
        vec2 fissure=1.-smoothstep(vec2(.005),vec2(.035,.025)+aa,min(bevel,1.-bevel));
        float split=.21*fissure.x*smoothstep(-.45,.64,sin(1.47*bed.y+.29*bed.x));
        split+=.142*fissure.y*smoothstep(.03,.61,cos(.73*bed.x-.41*p.y));
        float edge=smoothstep(.01,.06,bevel.x)*(1.-smoothstep(.07,.18+aa.x,bevel.x));
        float tilt=smoothstep(.03,.62,strata+.11*bevel.x);
        float vein=smoothstep(.48,.53,strata)-smoothstep(.62,.67,strata);
        #ifdef LIMESTONE
          vec3 warm=vec3(1.,.823,.615), cool=vec3(.482,.338,.29);
          vec3 lip=vec3(1.,.937,.79);
          vec3 moss=mix(vec3(.069,.234,.036),vec3(.265,.631,.059),top);
          vec3 mist=vec3(.38,.738,.756);
        #else
          vec3 warm=vec3(.945,.287,.104), cool=vec3(.257,.061,.084);
          vec3 lip=vec3(1.,.635,.315);
          vec3 moss=mix(vec3(.126,.184,.023),vec3(.528,.548,.036),top);
          vec3 mist=vec3(.46,.606,.82);
        #endif
        vec3 stone=mix(cool,warm,.59*warmth+.38*tilt);
        stone=mix(stone,lip,.27*top+.57*vein+.1*edge);
        stone*=layer.w*(.68+.12*bevel.x+.09*bevel.y+.198*warmth+tooth)*(1.-split);
        #ifdef SPILLWAY_MANTLE
          // Big oblique planes interrupt the horizontal band. Vary relief
          // from face to face rather than darkening the whole waterline.
          float plane=bed.x*.122+p.y*.21+.21*sin(.33*bed.x-.51*p.y)+.07*(cut.g-.5);
          float f=fract(plane);
          float feather=min(.21,.60*fwidth(plane));
          float hew=(1.-smoothstep(.007,.062+feather,min(f,1.-f)))*smoothstep(.23,.66,silk.g);
          float blade=smoothstep(.02,.13+feather,f)*(1.-smoothstep(.14,.46,f));
          float planeLight=.5+.5*sin(floor(plane)*2.399+.8);
          float mica=smoothstep(.69,.86,silk.r+.16*dot(cut.rgb,vec3(.2126,.7152,.0722)));
          stone*=.91+.14*planeLight+.12*blade-.31*hew;
          stone=mix(stone,lip,(.085+.15*vein)*mica+.11*blade);
        #endif
        float damp=1.-smoothstep(-.84,.93,p.y+.19*(fleck.g-.5));
        stone=mix(stone,stone*vec3(.42,.49,.59)+vec3(.032,.067,.089),damp);
        moss*=layer.w*(.88+.14*warmth+.37*(silk.r-.5)+.43*(silk.g-.5));
        vec3 face=mix(stone,moss,turf);
        vec3 strand=mix(vec3(.709,.354,.083),vec3(.988,.751,.366),smoothstep(.012,.148,strata));
        strand*=1.+.39*tooth;
        #ifdef SPILLWAY_MANTLE
          strand=mix(strand,lip,.23+.14*top)*(.85+.15*warmth);
        #endif
        face=mix(face,strand,sand);
        face=mix(face,stone,step(2.5,layer.y));
        face=mix(face,mist,layer.z*.76);
        gl_FragColor=vec4(face,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`})}function Ba(n,r){let i=[],a=[],o=[],s=[],c=B(53443),{lerp:l}=E,u=new w,d=new w,f=new w,p=new w;function m(e){let t=d.distanceTo(u),n=Math.floor(t*5.7+c());for(let t=0;t<n;t++){p.lerpVectors(u,d,(t+.17+.66*c())/n);let r=.5+.5*Math.sin(p.x*2.7+p.z*2.1),l=.11+.115*c(),m=-.228+.12*r+.19*c(),h=.156+.14*r+.137*c(),g=.74+.25*c(),_=i.length/3;function v(t,n,r,s){i.push(p.x+t*f.z+r*f.x,p.y+n,p.z-t*f.x+r*f.z),a.push(f.x*.45,.9,f.z*.45),o.push(1,.17,e,s*g)}v(-l,.022,-.042,.87),v(l,.022,-.042,.87),v(m*.42-l*.61,h*.26,.15,1.21),v(m*.42+l*.61,h*.26,.15,1.21),v(m,-h,.256,.61),s.push(_,_+2,_+1,_+1,_+2,_+3,_+2,_+4,_+3)}}for(let t of n.children){if(!(t instanceof e))continue;let n=t.geometry,{position:r,normal:i,bed:a}=n.attributes,o=n.index;for(let e=0;e<o.count;e+=3){let t=o.getX(e),n=a.getZ(t);if(n>.18||a.getY(t)>1.5)continue;let s=0;f.set(0,0,0);for(let t=0;t<3;t++){let n=o.getX(e+t),c=o.getX(e+(t+1)%3);f.x+=i.getX(n),f.z+=i.getZ(n);let p=a.getY(n),m=a.getY(c);if(p<0==m<0)continue;let h=-p/(m-p);(s++===0?u:d).set(l(r.getX(n),r.getX(c),h),l(r.getY(n),r.getY(c),h),l(r.getZ(n),r.getZ(c),h))}s!==2||f.lengthSq()<.04||(f.normalize(),m(n))}}let h=new L;h.setAttribute(`position`,new t(i,3)),h.setAttribute(`normal`,new t(a,3)),h.setAttribute(`bed`,new t(o,4)),h.setIndex(s);let g=new e(h,r);return g.name=`Whistlepine / sea cliff velvet`,g}var Va={east:29,span:.9,rise:.68,forward:.526,lip:{x:32,y:6.03,z:-13.65,width:7.5},cliffs:[[17.6,-22,9.33,8.35,9.72,.12,-.05],[25,-18.05,3.26,5.85,7.36,-.07,-.06],[38.4,-18.75,2.8,6,7.42,.09,-.06],[28.5,-29.3,17,7.3,12.6,.12,-.16],[3.1,-19.5,11.4,9.5,7.34,-.03,.22],[7.6,-15.1,7.1,4.7,3.4,.15,-.14],[-13.7,-16,11.7,10.3,11.4,.14,-.29],[-15.6,-2.6,6.45,10.6,7.8,-.17,-.27],[-20.3,9,10.4,13.1,9.1,-.08,.02],[-18.8,20.2,8.4,11.5,6.25,.25,-.086],[-27.5,4.2,11.5,24.5,12.7,-.18,.12],[-20.5,28.2,8.6,8.4,3.75,.29,-.16],[81.4,-15.9,3.3,3.9,4.6,-.2,-.25,.04],[75.4,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[78.9,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[82.5,-13.6,2.5,2.1,1.6,-.2,-.2,.05,`stone`],[84.9,-13.1,1.32,1.1,.42,.3,-.24,.05,`stone`],[20.4,-13.4,3.3,2.22,2.25,.28,.42,0,`stone`],[23.9,-14.1,2.56,1.56,1.21,.06,-.25,0,`stone`],[40.7,-10.65,2.59,1.54,1.11,-.26,.24,0,`stone`],[-10.65,3,2.6,4.3,2.76,.18,-.21,0,`stone`],[-11.2,6.3,2.45,2.57,3.41,-.49,-.41,0,`stone`],[-10.2,8.3,1.31,1.63,.65,-.27,-.23,0,`stone`],[-11.4,17.3,2.86,3.51,2.64,.51,.22,0,`stone`],[-9.88,20.6,1.31,2.32,1.48,.45,-.11,0,`stone`]],islands:[[61.4,-15.75,2.76,2.31,1.42,.19,-.24,.29],[63.4,-15.1,1.49,1.41,.63,-.15,-.13,.29,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[91,-26.3,2.9,3.25,2.4,.1,-.11,.38],[82,-35,6.1,4.1,3.1,.02,-.21,.43],[-19,-34,24,16,19,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]]};function Ha(t=!1,n=null){if(n===`valley`)return Ra(t);let r=new m,i=new m;r.name=t?`Orchard Jade / coast`:`Apricot Daylight / coast`;let{banks:a,shade:o}=La(t),s=za(t),c=ia(s,Va);c.add(Ba(c,s));for(let e of c.children)e.raycast=()=>{};i.position.y=Ta-He,a.position.y=-i.position.y;let l=Ge(a,c);return t&&(l.surface.material.defines.ORCHARD_WATER=1),i.add(a,c,l.group),r.add(i),{group:r,update:l.update,dispose(){r.removeFromParent(),r.clear(),a.geometry.dispose(),a.material.dispose(),o.dispose(),s.dispose();for(let t of c.children)t instanceof e&&t.geometry.dispose();l.dispose()}}}var Ua=0,Wa=1,Ga=new w,Ka=new x,qa=new re,Ja=new w,Ya=new v,Xa=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new eo,this.unassigned=new eo,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new $a(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new w;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,Ga)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===Ua){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new w,t=new w,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,Ka.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){Ka.closestPointToPoint(n.point,!0,Ja);let e=Ja.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,qa.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(qa.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(qa.distanceToPoint(l.point)<0){u.push(Za.create(o,s,c),Za.create(l,s,o),Za.create(l,c,s),Za.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(Za.create(o,c,s),Za.create(l,o,s),Za.create(l,s,c),Za.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===Ua&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=Wa;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===Ua&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=Za.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},Za=class e{constructor(){this.normal=new w,this.midpoint=new w,this.area=0,this.constant=0,this.outside=null,this.mark=Ua,this.edge=null}static create(t,n,r){let i=new e,a=new Qa(t,i),o=new Qa(n,i),s=new Qa(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return Ya.set(e.point,t.point,n.point),Ya.getNormal(this.normal),Ya.getMidpoint(this.midpoint),this.area=Ya.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},Qa=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},$a=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},eo=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},to=class extends L{constructor(e=[]){super();let n=[],r=[],i=new Xa().setFromPoints(e).faces;for(let e=0;e<i.length;e++){let t=i[e],a=t.edge;do{let e=a.head().point;n.push(e.x,e.y,e.z),r.push(t.normal.x,t.normal.y,t.normal.z),a=a.next}while(a!==t.edge)}this.setAttribute(`position`,new t(n,3)),this.setAttribute(`normal`,new t(r,3))}},no=Math.PI*2,ro=2.47;function io(){let e=[],n=[],r=[];function i(t,i,a,o,s,c){let l=t*Math.PI/180,u=Math.cos(l),d=Math.sin(l),f=(e,t,n)=>new w(u*e-d*t*o,n,d*e+u*t*o),p=s-Math.abs(c),m=new to([f(i-.09,-.42,-.22),f(i-.12,.49,-.25),f(a-.34,-.44,-.16),f(a-.22,.39,-.13),f(a,-.27,.3*p),f(a-.06,.37,.45*p),f(a-.31,-.48,.67*p-.47*c),f(a-.38,.46,.74*p+.45*c),f(i+.23,-.52,.86*p-.75*c),f(i+.13,.34,p+c),f(i-.03,-.21,p-.85*c),f(i-.18,.16,.53*p)]),h=m.getAttribute(`position`),g=m.getAttribute(`normal`);for(let t=0;t<h.count;t++){let o=h.getX(t),c=h.getY(t),l=h.getZ(t);e.push(o,c,l),n.push(g.getX(t),g.getY(t),g.getZ(t));let f=-(g.getX(t)*u+g.getZ(t)*d);r.push(.03+.22*f+.47*(a-Math.hypot(o,l))/(a-i)-.23*c/s)}m.dispose()}i(211,1.31,2.44,1.77,3.82,-.5),i(184,1.39,2.53,1.19,3.12,.33),i(160,1.49,2.5,1.15,2.65,.2),i(139,1.38,2.27,.99,1.75,.15),i(243,1.13,2.1,.96,1.32,-.17),i(-37,1.23,2.19,1.37,1.66,.08),i(-10,1.42,2.46,1.37,2.66,-.42),i(17,1.4,2.4,1.09,2.18,-.22),i(40,1.23,2.21,1.15,1.94,.27),i(69,1.22,2.21,1.12,1.55,-.14),i(174,1.92,2.59,.66,.72,-.06),i(144,1.95,2.57,.54,.52,.11),i(124,1.6,2.3,.65,.82,.08),i(57,1.91,2.41,.84,.42,-.05),i(25,1.84,2.5,.66,.72,.15);let a=new s(1,1).scale(1.95,.28,1.87).translate(0,-.058,0);a.computeVertexNormals();let o=a.getAttribute(`position`),c=a.getAttribute(`normal`);for(let t=0;t<o.count;t++){let i=o.getX(t),a=o.getZ(t);e.push(i,o.getY(t),a),n.push(c.getX(t),c.getY(t),c.getZ(t)),r.push(.46-.18*Math.hypot(i,a))}a.dispose();let l=new L;return l.setAttribute(`position`,new t(e,3)),l.setAttribute(`normal`,new t(n,3)),l.setAttribute(`aHeat`,new t(r,1)),l}function ao(e){let n=[],r=[];function i(t,i){let a=n.length/3;for(let o=0;o<=t;o++){let s=o===0||o===t?1:e,c=n.length/3;for(let r=0;r<s;r++)n.push(...i(o/t,r*no/e));if(o>0)for(let n=0;n<e;n++){let i=(n+1)%e,s=a+(o===1?0:n),l=c+(o===t?0:n);o>1&&r.push(s,l,a+i),o<t&&r.push(l,c+i,o===1?a:a+i)}a=c}}function a(){let e=new L;return e.setIndex(r),e.setAttribute(`position`,new t(n,3)),e.computeVertexNormals(),e}return{strand:i,finish:a}}function oo(){let e=ao(32);return e.strand(24,(e,t)=>{let n=.838*Math.sin(Math.PI*e**.68)**.85;return[n*Math.cos(t)+.08*e*e,e*ro,n*Math.sin(t)-.27*e*e]}),e.finish()}function so(){let e=ao(20);for(let t of[-1,1])e.strand(22,(e,n)=>{let r=(1-e)**6,i=e===0||e===1?0:.072+.95*r+.195*e**7+.015*Math.cos(8*e),a=t*(.47+.14*Math.sin(e*3.1))+(t<0?.29*r:.35*(1-e)**2),o=t<0?.29+.72*(1-e)**2+.51*r:.17-.17*(1-e)**2-.32*r;return[a+i*Math.cos(n),e,o+i*Math.sin(n)]});return e.finish()}function co(e,t){return new o({uniforms:{uTime:e},defines:t===`basalt`?{BASALT:1}:t===`ink`?{INK:1}:{},vertexShader:`
      #ifdef BASALT
        attribute float aHeat;
        varying float vHeat;
      #endif
      varying vec3 vLocal,vEye,vN;
      void main(){
        #ifdef BASALT
          vHeat=aHeat;
        #endif
        vec4 p=modelMatrix*vec4(position,1.);
        vLocal=position;
        vN=transpose(mat3(viewMatrix))*normalMatrix*normal;
        vEye=cameraPosition-p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform float uTime;
      #ifdef BASALT
        varying float vHeat;
      #endif
      varying vec3 vLocal,vEye,vN;

      float hash(vec3 p){
        p=fract(p*vec3(.1031,.1030,.0973));
        p+=dot(p,p.yxz+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float grain(vec3 p){
        vec3 i=floor(p),u=fract(p);
        u=u*u*(3.-2.*u);
        vec3 x=vec3(1.,0.,0.),y=x.yxz,z=x.yzx;
        return mix(mix(mix(hash(i),hash(i+x),u.x),mix(hash(i+y),hash(i+x+y),u.x),u.y),
                   mix(mix(hash(i+z),hash(i+x+z),u.x),mix(hash(i+y+z),hash(i+x+y+z),u.x),u.y),u.z);
      }
      vec3 furnace(float t){
        vec3 c=mix(vec3(.031,.009,.027),vec3(.75,.036,.003),smoothstep(.10,.56,t));
        c=mix(c,vec3(1.44,.27,.005),smoothstep(.53,.80,t));
        return mix(c,vec3(1.80,.81,.014),smoothstep(.79,1.14,t));
      }

      void main(){
        vec3 n=normalize(vN),e=normalize(vEye),p=vLocal;
        float rim=1.-clamp(dot(n,e),0.,1.);
        float pulse=.5+.5*sin(uTime*1.17);
        float fine=1.-smoothstep(.018,.083,length(fwidth(p)));
        vec3 sun=normalize(vec3(-.62,1.15,.50));
        vec3 c;
        #ifdef BASALT
          float light=clamp(.24+.78*dot(n,sun)+.21*n.y,0.,1.);
          float ash=grain(p*4.4);
          float pits=grain(p*15.);
          vec3 crust=mix(vec3(.019,.016,.036),vec3(.108,.077,.101),light);
          crust+=vec3(.032,.026,.057)*pow(rim,3.);
          crust*=.79+.31*ash+.18*fine*pits;
          crust*=1.-.47*fine*smoothstep(.756,.84,pits);
          float cut=abs(grain(2.57*p+.18*ash+.08*pits)-.50);
          float vein=1.-smoothstep(.006,.018+.4*fwidth(cut),cut);
          float heat=vHeat+.105*ash+.069*pulse+.41*vein*fine-.08*(.5+fine*(pits-.5));
          float vent=1.-smoothstep(.85,1.73,length(p.xz));
          heat+=.10*vent*(1.-smoothstep(.29,1.38,p.y));
          c=crust+furnace(heat)*smoothstep(.35,.91,heat);
        #elif defined(INK)
          // Long thin sky ribbons and a warm reflection at the hot joint.
          vec3 refl=reflect(-e,n);
          float glint=refl.x+.12*sin(10.*p.y+uTime*1.17);
          float sky=pow(max(0.,1.-abs(glint+.37)),6.);
          float line=pow(max(0.,1.-abs(glint+.37)),30.)*(.35+.65*fine);
          float band=smoothstep(.1,.60,refl.y);
          c=vec3(.009,.007,.024)+vec3(.046,.055,.17)*sky+vec3(.43,.50,.92)*line;
          c+=vec3(.13,.16,.33)*pow(rim,2.2)+vec3(.043,.047,.096)*band;
          c+=vec3(.68,.15,.008)*smoothstep(.68,.95,p.y)*(.24+.76*sky);
          c=mix(vec3(.029,.008,.024),c,smoothstep(.06,.32,p.y));
        #else
          float h=p.y/${ro};
          vec3 flow=vec3(p.x,p.y-.17*uTime,p.z);
          float warp=grain(flow*1.72);
          float ribbon=grain(p*3.+vec3(warp*1.8,-uTime*.13+warp,p.y*.84));
          float winding=sin(4.6*p.y-5.8*p.x-4.9*p.z-5.6*warp-2.8*ribbon-.46*uTime);
          float seam=smoothstep(.924,.999,winding);
          float veins=grain(9.18*p+.49*warp);
          float vein=abs(grain(4.32*p+.27*warp+.11*veins)-.50);
          float fracture=(1.-smoothstep(.007,.03+.18*fwidth(vein),vein))*fine;
          // A hot nucleus seen through a layer of cooler, viscous glass.
          float body=1.-smoothstep(.23,.89,h);
          float ray=length(cross(p-vec3(.09,.84,0.),e));
          float core=1.-smoothstep(.04,.62,ray+.38*ribbon-.15+.11*winding);
          float heat=.04+.33*body+.39*warp+.09*pulse-.34*ribbon+.15*winding;
          heat+=.10*seam+.21*rim+.31*smoothstep(.91,1.,h)+.17*fracture+.655*core+.13*fine*(veins-.5);
          // At the strategy camera, trade subpixel veins for a broader flame.
          heat+=(1.-fine)*(.088+.107*body);
          c=furnace(heat);
          c+=vec3(.61,.13,.012)*fracture*body*body;
          c+=vec3(.27,.015,.001)*fine*smoothstep(.775,.88,veins);
          // Hard glints against a broad, cool skylight reflection.
          vec3 refl=reflect(-e,n);
          float spec=max(dot(refl,sun),0.);
          c+=vec3(.052,.038,.077)*smoothstep(.38,.93,refl.y);
          c+=vec3(1.,.80,.56)*(pow(spec,295.)*2.7+.17*pow(spec,45.));
          c+=vec3(2.1,.71,.023)*pow(rim,3.45);
        #endif
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function lo(){let t=new m;t.name=`Cinder Heart`;let n={value:0},r=new e(io(),co(n,`basalt`)),i=new e(oo(),co(n,`core`)),a=new e(so(),co(n,`ink`));r.name=`Broken basalt`,i.name=`Heart`,a.name=`Goo tethers`,t.add(r,i,a);function o(e,r){n.value=e;let o=Math.min(1.44,Math.max(0,r/t.scale.y)),s=Math.sin(e*1.17);i.position.y=1.46+o*.55+.105*s,i.scale.set(1-.009*s,1+.018*s,1-.009*s),a.position.y=o-.155,a.scale.y=i.position.y+.5*i.scale.y-a.position.y,a.rotation.y=.065*Math.sin(e*1.17-.7)}return o(0,0),{group:t,update:o}}function uo(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new L;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=fo(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=fo(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function fo(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new I(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var po=(e,t=.43,n=.17)=>new te({color:e,roughness:t,metalness:n}),mo=po(`#fff4df`),ho=po(`#c9c4b8`),go=po(`#dc443a`),_o=po(`#922d2a`),vo=po(`#ff9c33`),yo=po(`#ffc269`),$=po(`#374857`,.47,.26),bo=po(`#23364e`,.38,.22),xo=po(`#2469be`,.29,.34),So=po(`#4caffb`,.34,.2);xo.emissive.setHex(469856);var Co=new te({color:`#ffbb42`,emissive:`#ff8d0e`,emissiveIntensity:1.04}),wo=new te({color:`#76f5d2`,emissive:`#43d7a4`,emissiveIntensity:.75}),To=new j(`#ffb344`),Eo=.54,Do=Eo,Oo=1.08,ko=-.8,Ao=new te({vertexColors:!0,roughness:.43,metalness:.17}),jo=.33,Mo=1.04,No=`Dockrunner jet `;function Po(e){let t=E.smootherstep(e,2.52,3.57),n=E.smootherstep(e,3.42,4.35),r=E.smootherstep(e,3.55,4.32);return{arm:1.067*t,travel:jo+Mo*n,height:.64+.57*r,pitch:-.14*r}}function Fo(e,t,n,r=0){let i=E.smootherstep(n,3.68,4.42);e.position.y=1.06-.45*E.smootherstep(n,3.55,4.32),e.rotation.x=-.44*(1-i)-.2*r,e.rotation.z=(t===0?-1:1)*(.18*(1-i)+.035*i)-.13*r}var Io=2.49,Lo=.2,Ro=[-1,1].flatMap(e=>[-1,1].map(t=>{let n=e*Math.SQRT1_2,r=t*Math.SQRT1_2,i=e*Io,a=t*Io;return{x:i,z:a,dx:n,dz:r,tip:{x:(i+n*Lo)*me,y:Do*me,z:(a+r*Lo)*me}}}));function zo(e,t){let n=1/0,r=Ro[0].tip;for(let{tip:i}of Ro){let a=(e-i.x)**2+(t-i.z)**2;a<n&&(n=a,r=i)}return r}function Bo(t){let n=new Map;function r(e,t,r=0,i=0,a=0,o=0,s=0,c=0){let l=e.index?e.toNonIndexed():e;if(l!==e&&e.dispose(),(o||s||c)&&l.applyMatrix4(new g().makeRotationFromEuler(new h(o,s,c))),l.translate(r,i,a),t instanceof te&&t!==xo&&t!==Co&&t!==wo){let e=new Float32Array(l.attributes.position.count*3);for(let n=0;n<e.length;n+=3)t.color.toArray(e,n);l.setAttribute(`color`,new I(e,3)),t=Ao}let u=n.get(t);u?u.push(l):n.set(t,[l])}return{box:(e,t,n,i,a=0,o=0,s=0,c=0,l=0,u=0)=>r(new se(e,t,n,1,Math.min(.15,.23*Math.min(e,t,n))),i,a,o,s,c,l,u),cylinder:(e,t,n,i,a=0,o=0,s=0,c=0,l=0,u=0)=>r(new ie(e,t,n,16),i,a,o,s,c,l,u),add:r,finish:()=>{for(let[r,i]of n){let n=i.length===1?i[0]:uo(i);if(i.length>1)for(let e of i)e.dispose();let a=new e(n,r);a.castShadow=a.receiveShadow=!0,t.add(a)}}}}function Vo(e){let n=e.map(({z:e,w:t,bottom:n,top:r})=>{let i=r-n;return[[-.63*t,n,e],[.63*t,n,e],[t,n+.32*i,e],[.95*t,r-.24*i,e],[.62*t,r,e],[-.62*t,r,e],[-.95*t,r-.24*i,e],[-t,n+.32*i,e]]}),r=[],i=[];function a(e,t,n){r.push(...e,...t,...n),i.push(e[0],e[2],t[0],t[2],n[0],n[2])}for(let e=0;e<n.length-1;e++)for(let t=0;t<8;t++){let r=n[e],i=n[e+1],o=(t+1)%8;a(r[t],r[o],i[t]),a(r[o],i[o],i[t])}let o=n[0],s=n.at(-1);for(let e=1;e<7;e++)a(o[0],o[e+1],o[e]),a(s[0],s[e],s[e+1]);let c=new L;return c.setAttribute(`position`,new t(r,3)),c.setAttribute(`uv`,new t(i,2)),c.computeVertexNormals(),c}function Ho(t,n){t.scale.setScalar(me),n.name=`Dockrunner command ship`;let r=Bo(t);r.box(5.18,.37,5.18,$,0,.185),r.box(5.04,.34,4.96,go,0,.43),r.box(3.43,.22,4.63,ho,0,.64,.04),r.box(2.46,.08,4.62,bo,0,.773,.07),r.box(.66,.34,1.26,$,0,.973,.89),r.box(.43,.11,.08,yo,0,1.012,1.51);for(let e of[-.9,.9])r.box(.34,.18,4.22,$,e,.8,.24),r.box(.135,.035,3.95,yo,e,.91,.24),r.box(.06,.018,2.86,Co,e,.933,.3);for(let e of[-1,1]){let t=e*2.08;r.box(.81,.4,3.36,_o,t,.66,.65),r.box(.66,.24,2.77,$,t,.88,.57),r.box(.75,.37,.45,mo,t,.84,2.09),r.box(.54,.17,.13,Co,t,1.05,2.22),r.box(.72,1.81,1.16,ho,t,1.5,-1.74),r.box(.79,.85,1.25,$,t,1.87,-1.74),r.box(.71,.81,1.03,mo,t,2.57,-1.82,-.12),r.box(.46,.19,.59,$,t,3,-1.81);for(let t of[-1.57,-1.91])r.box(.08,.47,.14,Co,e*2.48,1.9,t);r.cylinder(.48,.48,.73,$,t,Oo,ko,0,0,Math.PI/2),r.cylinder(.35,.35,.13,yo,e*2.46,Oo,ko,0,0,Math.PI/2),r.cylinder(.22,.22,.11,bo,e*2.52,Oo,ko,0,0,Math.PI/2)}let i=-1.87;r.box(2.42,1.23,1.31,bo,0,1.33,i),r.box(2.16,.83,.14,ho,0,1.38,-1.19);for(let e of[1.18,1.42,1.66])r.box(1.33,.115,.16,$,0,e,-1.16);r.cylinder(.91,.97,.45,$,0,2.12,i),r.cylinder(.84,.93,.12,yo,0,2.39,i),r.cylinder(.88,.9,.16,$,0,3.53,i),r.cylinder(.66,.74,.19,ho,0,3.7,i),r.box(.93,.38,.55,$,0,3.8,i),r.box(.58,.14,.59,Co,0,3.83,i),r.box(.5,.07,.29,yo,0,4.01,i);for(let e of[-1,1]){let t=new ee([[.4,3.82],[.96,3.82],[1.29,3.6],[1.35,3.26],[1.35,1.62]].map(([t,n])=>new w(t*e,n,i)));r.add(new oe(t,16,.146,10,!1),yo),r.box(.41,.7,.58,$,e*1.35,1.85,i);for(let t of[2.28,3.04])r.cylinder(.196,.196,.16,ho,e*1.35,t,i);r.cylinder(.18,.18,.13,mo,e*.59,3.82,i,0,0,Math.PI/2),r.box(.095,1.11,.15,yo,e*.72,2.94,-1.53)}for(let e of Ro){let t=Math.atan2(e.dx,e.dz),n=(n,i,a,o,s,c,l,u=0)=>{let d=new w(s,c,l).applyAxisAngle(new w(0,1,0),t);r.box(n,i,a,o,e.x+d.x,Do+d.y,e.z+d.z,0,t,u)};n(.72,.61,.41,mo,0,0,-.106),n(.59,.43,.12,$,0,0,.112),n(.42,.33,.06,bo,0,0,.174),n(.24,.041,.19,wo,0,.287,-.045),n(.21,.065,.027,wo,0,0,.192)}r.box(.94,.09,.26,$,0,.62,2.38),r.finish();let a=new e(new ie(.8,.8,1.04,24),Co);a.position.set(0,2.95,i),a.receiveShadow=!0,t.add(a);let o=[-1,1].map(e=>{let n=new m;n.name=`Dockrunner cradle arm`,n.position.set(e*2.08,Oo,ko),t.add(n);let r=Bo(n);r.box(.72,2.17,.73,_o,0,.86,.48,.49),r.box(.77,1.7,.69,go,0,1.11,.6,.49),r.box(.81,.68,.78,go,0,1.78,.98,.46),r.cylinder(.27,.27,.87,$,0,1.78,.98,0,0,Math.PI/2),r.cylinder(.17,.17,.9,ho,0,1.78,.98,0,0,Math.PI/2),r.finish();let i=new m;i.name=`Dockrunner sliding sleeve`,t.add(i);let a=Bo(i);a.box(.62,.42,1,_o,0,-.054,.5),a.box(.71,.46,.88,go,0,.072,.44),a.box(.19,.035,.23,_o,0,.306,.23),a.box(.105,.04,.16,$,0,.315,.23);for(let e of[.61,.71])a.box(.51,.04,.049,mo,0,.31,e);return a.finish(),{arm:n,sleeve:i}}),s=Bo(n);s.add(Vo([{z:-1.3,w:.95,bottom:.83,top:1.91},{z:-1.18,w:1.32,bottom:.65,top:2.17},{z:-.44,w:1.44,bottom:.65,top:2.32},{z:.33,w:1.43,bottom:.67,top:2.18},{z:1.05,w:1.23,bottom:.7,top:1.67},{z:1.75,w:.97,bottom:.81,top:1.35},{z:1.9,w:.66,bottom:.91,top:1.25}]),mo),s.add(Vo([{z:-.36,w:1.12,bottom:1.96,top:2.315},{z:.4,w:1.13,bottom:1.83,top:2.232},{z:1.025,w:.95,bottom:1.565,top:1.84},{z:1.155,w:.825,bottom:1.49,top:1.64}]),xo),s.box(.105,.026,.68,So,-.42,2.11,.58,.575),s.add(Vo([{z:-1.28,w:.85,bottom:1.75,top:2.005},{z:-.89,w:1.026,bottom:1.97,top:2.371},{z:-.33,w:.95,bottom:2.04,top:2.414},{z:.29,w:.81,bottom:1.97,top:2.286}]),vo);for(let e of[-1,1]){let t=e*1.16;s.box(.31,.28,1.95,vo,t,1.2,.03,.105,e*.155),s.box(.24,.56,.87,vo,e*1.38,1.34,-.67,0,e*.09),s.box(.05,.2,.55,bo,e*1.515,1.37,-.67,0,e*.09),s.box(.77,.54,.49,bo,e*.392,1.1,1.79,.035,-e*.11),s.box(.29,.4,.87,vo,e*1.22,1.27,.64,.22,-e*.22),s.box(.46,.046,.16,mo,e*.34,2.387,-.22,.1)}s.box(.73,.18,1.02,$,0,.59,.53),s.box(1.37,.44,.28,bo,0,1.09,1.82),s.finish();let c=[-1,1].map((e,t)=>{let r=new m;r.name=No+t,r.position.set(e*.78,.61,-.3),n.add(r);let i=Bo(r);return i.cylinder(.38,.47,.22,$,0,-.015),i.cylinder(.45,.43,.35,ho,0,-.23),i.cylinder(.465,.48,.12,vo,0,-.43),i.cylinder(.337,.335,.043,Co,0,-.509),i.cylinder(.215,.215,.047,bo,0,-.524),i.finish(),r}),l=e=>{let t=Po(e);n.position.set(0,t.height,t.travel),n.rotation.x=t.pitch;for(let{arm:e,sleeve:n}of o){e.rotation.x=t.arm;let r=Math.cos(t.arm),i=Math.sin(t.arm);n.position.set(e.position.x,Oo+1.78*r-.98*i,ko+1.78*i+.98*r);let a=n.position.y-1.1,o=2.1-n.position.z;n.rotation.x=Math.atan2(a,o),n.scale.z=Math.hypot(a,o)}c.forEach((t,n)=>Fo(t,n,e))},u=new ae(new O(.23,.042,.17),new A({color:0xffffff}),3);u.name=`Dockrunner dispatch gauge`;let d=new g,f=new j(`#aaffde`),p=new j(`#274655`);for(let e=0;e<3;e++)u.setMatrixAt(e,d.makeTranslation((e-1)*.28,.683,2.38));u.visible=!1,t.add(u);let h=-1;function _(e,t){if(u.visible=!!e,!e)return;let n=t?3:Math.min(3,Math.floor(e.progress*3+1e-6));if(n!==h){h=n;for(let e=0;e<3;e++)u.setColorAt(e,e<n?f:p);u.instanceColor.needsUpdate=!0}}return l(0),{lamp:a,pose:l,setLaunch:_}}function Uo(n=!1){let{w:r,d:i}=xe,{smoothstep:a}=E,o=[],s=[],c=[],l=Math.PI*2,u=[[0,0,0,0],[.29,.69,.01,.07],[.47,1,.035,.165],[.62,.96,.13,.26],[.72,1,.3,.41],[.83,1,.56,.64],[.9,1,.84,.83],[1,1,1.15,1],[1.12,1,2.9,1.5]];function d(e,t,r,i){let o=e+r*1.6,s=t+i*1.6,l=.61*Math.sin(.31*o-.19*s)+.43*Math.sin(.12*o+.46*s),d=.29*Math.cos(.82*o+.67*s)+.19*Math.sin(1.47*o-1.11*s),f=1-.5*(1-a(t,0,3))*(1-a(Math.abs(e-9),5,12)),p=a(i,0,1),m=Math.cos(.27*o-.39*s)+.36*Math.sin(.67*o+.81*s),h=(2.71+l+d)*f+p*(1.71+.56*m),g=.91*a(e,66,70),_=p*Math.min(.28*h,1.34+.42*m+.23*d),v=1.05+g+_,y=u.map(([a,c,l],u)=>{let f=Math.sin(u*1.14+.42*o-.37*s)*.039+Math.sin(.78*u)*m*.051,p=a+Math.min(a,.8)*(f+.04*d),y=l+Math.min(l,.42)*(.16*Math.sin(.41*o+.45*s+u*.83)+.18*d)+.12*Math.sin(Math.min(1,l)*Math.PI)*m;return new w(e+r*h*p,n&&u===0?0:g+_*c-v*y,t+i*h*p)});c.push(y)}let f=[[0,0],[r,0],[r,i],[0,i]];for(let e=0;e<4;e++){let[t,n]=f[e],[r,i]=f[(e+1)%4],a=Math.round(Math.hypot(r-t,i-n)/1.12),o=l*(e-1)/4;for(let e=0;e<a;e++)d(t+(r-t)*e/a,n+(i-n)*e/a,Math.cos(o),Math.sin(o));for(let e=0;e<7;e++){let t=o+l*e/28;d(r,i,Math.cos(t),Math.sin(t))}}for(let e=0;e<c.length;e++){let t=c[e],r=c[(e+1)%c.length],i=1+.11*Math.sin(e*.47)+.095*Math.cos(e*1.22),a=(e,t)=>{o.push(e[t].x,e[t].y,e[t].z),s.push(u[t][3],i)};if(n&&!t[0].equals(r[0])){let e=t[0].x,n=t[0].z,a=r[0].x,c=r[0].z;o.push(e,-.44,n,a,-.44,c,a,0,c,e,-.44,n,a,0,c,e,0,n);for(let e=0;e<6;e++)s.push(0,i)}for(let e=0;e<u.length-1;e++)t[e].equals(r[e])||(a(t,e),a(r,e),a(r,e+1)),a(t,e),a(r,e+1),a(t,e+1)}let p=new L;p.setAttribute(`position`,new t(o,3)),p.setAttribute(`sediment`,new t(s,2)),p.computeVertexNormals();let m=p.getAttribute(`normal`);for(let e=0;e<m.count;e++)s[e*2]===0&&m.setXYZ(e,0,1,0);let h=new te({roughness:1});h.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 sediment; varying vec2 bed; varying vec3 stone;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
stone=position; bed=sediment;`),e.fragmentShader=`varying vec2 bed; varying vec3 stone;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 q=stone.xz+stone.y*vec2(.72,.49);
      float grit=fract(52.982*fract(dot(floor(q*21.),vec2(.06711,.005837))))-.5;
      float fold=sin(.22*stone.x+.4*stone.z);
      float drift=.23*fold+.126*cos(.52*q.x-.49*q.y)+.017*grit;
      // Let the fossil seam ebb into and out of the gold, crossing the facets
      // rather than painting one stripe per quad. A damp tide mark follows y.
      float layer=bed.x+drift*smoothstep(.0,.24,bed.x);
      float aa=min(.062,max(.012,.43*fwidth(layer)));
      float width=.25+.11*sin(.3*stone.x-.43*stone.z);
      float shell=smoothstep(.159-aa,.18+aa,layer)-smoothstep(width-aa,width+.02+aa,layer);
      vec3 hue=mix(vec3(1.,.616,.295),vec3(1.,.295,.114),smoothstep(.13,.41,layer));
      hue=mix(hue,vec3(1.,.762,.40),max(.0,shell)*.91);
      hue=mix(hue,vec3(.81,.184,.078),smoothstep(.58-aa,.63+aa,layer));
      float wet=1.-smoothstep(-1.06,.08,stone.y+.33*drift+.04*grit);
      hue=mix(hue,vec3(.41,.172,.181),wet*.76);
      diffuseColor.rgb=hue*(mix(1.,bed.y,smoothstep(.01,.21,bed.x))+.055*grit);
    `).replace(`#include <opaque_fragment>`,`
      outgoingLight+=diffuseColor.rgb*vec3(.198,.138,.101)*smoothstep(.0,.12,bed.x)
        +vec3(.034,.083,.117)*wet;
      #include <opaque_fragment>
    `)};let g=new e(p,h);return g.name=`Tidecut shoreline`,g.receiveShadow=!0,g}function Wo(e){let t=R.cols*12,n=R.rows*12,r=new Float32Array(t*n),i=new Uint8Array(t*n*4);for(let i=0;i<n;++i)for(let n=0;n<t;++n)r[i*t+n]=e((n+.5)*2/12,(i+.5)*2/12);let a=79834,o=[1,2,4,8,14],s=()=>(a=Math.imul(1664525,a)+0x3c6ef35f>>>0)>>>24;for(let e=0;e<n;++e)for(let a=0;a<t;++a){let c=e*t+a,l=r[c],u=0,d=0;for(let i of o){let o=a>=i?r[c-i]:-1,s=e>=i?r[c-i*t]:-1,f=a+i<t?r[c+i]:-1,p=e+i<n?r[c+i*t]:-1;i<=4&&l-Math.min(o,s,f,p)>.55&&(u+=i===1?142:i===2?80:33);let m=Math.max(o,s,f,p)-l;m>Math.max(.45,i*.06)&&(d+=Math.min(1,m*.65)*(i<4?72:37))}i[c*4]=u,i[c*4+1]=Math.min(255,d),i[c*4+2]=s(),i[c*4+3]=128}let c=(e,r,a,o,s)=>{let c=Math.max(0,Math.floor(6*(e-a))),l=Math.min(t,6*(e+a)),u=Math.max(0,Math.floor(6*(r-a))),d=Math.min(n,6*(r+a)),f=Math.cos(o),p=Math.sin(o);for(let n=u;n<d;n++)for(let o=c;o<l;o++){let c=((o+.5)/6-e)/a,l=((n+.5)/6-r)/a,u=c*f+l*p,d=l*f-c*p+.11*u*u,m=1-E.smoothstep(u*u+d*d*6.4,.15,1),h=(n*t+o)*4+3;i[h]=Math.round(E.clamp(i[h]+s*m,0,255))}};for(let[e,t,n,r,i]of[[10,11,6.6,-.42,-1],[32,15,5.6,-.47,1],[9,32,8.7,-.29,1],[30,35,7,.28,-1],[46,24,7,-.93,-1],[20,45,7,-.48,-1],[35,52,5,-.51,1],[4,53,4,-.14,-1],[85,11,4,.34,1],[72,53,6,-.51,-1],[90,50,5,.36,1]])c(e,t,n,r,i*103),c(e+n*.36,t+n*.39,n*.52,r-.13,i*82);let l=new y(i,t,n);return l.generateMipmaps=!0,l.minFilter=T,l.magFilter=f,l.needsUpdate=!0,l}var Go=`
  vec2 lawnUV = p/vec2(${R.cols}.0, ${R.rows}.0);
  vec4 blade = texture2D(finishMask, lawnUV);
  float felt = blade.b-.5;
  float tuft = texture2D(finishMask, lawnUV*.26+.27).b-.5;
  float dapple = texture2D(finishMask, lawnUV*.057+.45).b-.5;
  float meadow = sin(.23*p.x+.47*p.y)+.65*cos(.41*p.x-.15*p.y);
  float sun = meadow*.013 + .034*dapple + .046*tuft + felt*.108;
  float ambient = blade.g*(.38 + tuft*.08);
  float roll = blade.r*(.81 + felt*.28);
  if (here.y > .01) {
    vec3 clip = mix(vec3(.563,.872,.034), vec3(.425,.768,.026), here.y/4.);
    clip += vec3(.018,.014,.002)*cos(.22*p.x+.12*p.y);
    clip += (blade.a-.502)*vec3(.087,.077,.003);
    diffuseColor.rgb = clip*(1.+sun)+vec3(.243,.147,.031)*roll;
  } else if (here.y < -.1) {
    // Negative-tier stamps are inset, unbuildable tidal pools, not sand.
    float glint = smoothstep(.83,1.,sin(p.y*8.+sin(2.4*p.x)+.31*cos(4.2*p.y)));
    float foam = smoothstep(.37,.84,blade.g+.09*felt);
    vec3 tide = mix(vec3(.006,.50,.61),vec3(.039,.82,.78),blade.g);
    diffuseColor.rgb = mix(tide*(1.+sun)+vec3(.029,.073,.072)*glint,vec3(.82,1.,.989),foam*.88);
    ambient = 0.;
  } else {
    diffuseColor.rgb = vec3(1.,.616,.295)*(1.+sun+.041*tuft);
  }
  diffuseColor.rgb *= 1.-ambient*vec3(1.05,.87,.54);
`;function Ko(e){let t=new te({vertexColors:!0,roughness:.94,side:2});return t.customProgramCacheKey=()=>e?`tidecut-lane`:`tidecut-deck`,t.onBeforeCompile=t=>{t.vertexShader=`varying vec3 cut; varying float lane;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>\ncut = position; lane = ${e?`abs(normal.y)`:`0.0`};`),t.fragmentShader=`varying vec3 cut; varying float lane;
`+t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float cutAxis = cut.x + cut.z*.82;
      float grain = fract(52.982*fract(dot(floor((cut.xz+cut.y)*24.),vec2(.06711,.005837))));
      float dust = (grain-.5)*.064;
      if (lane>.5) {
        diffuseColor.rgb*= vec3(1.28,1.14,1.1)*(1.+dust);
      } else if (diffuseColor.g > diffuseColor.r) {
        diffuseColor.rgb=vec3(.196,.413,.023)*(1.+2.*dust);
      } else if (abs(diffuseColor.r-.30054)<.002 && diffuseColor.g<.11) {
        diffuseColor.rgb=vec3(.48,.169,.052)*(1.+dust);
      } else {
        float s = cut.y+.075*sin(.89*cutAxis+.8*cut.y)+.058*sin(.31*cutAxis-.6*cut.y)+.014*sin(3.12*cutAxis+cut.y);
        float b = fract(.67*s+.31);
        float e = min(.08, .5*fwidth(s));
        vec3 hue = vec3(.86,.202,.084);
        hue=mix(hue,vec3(1.,.378,.135),smoothstep(.185-e,.23+e,b));
        hue=mix(hue,vec3(1.,.624,.283),smoothstep(.505-e,.54+e,b));
        hue=mix(hue,vec3(1.,.471,.178),smoothstep(.69-e,.73+e,b));
        hue=mix(hue,vec3(.86,.202,.084),smoothstep(.94-e,.99+e,b));
        diffuseColor.rgb=hue*(1.+dust+.024*sin(s*36.));
      }
    `).replace(`#include <opaque_fragment>`,`
      // Sunlit sandstone bounces warm light into its own carved sides.
      if (lane < .5) outgoingLight += diffuseColor.rgb*vec3(.32,.259,.215);
      #include <opaque_fragment>
    `)},t}var qo;function Jo(){return qo??=Yo(Se)}function Yo(e){return{key:`tidecut-turf-v1`,mask:Wo(e),paint:Go,walls:Ko(!1),road:Ko(!0)}}function Xo(e){lt(e,-4.13,-.2,2.92,.91,1.36),lt(e,-3.76,.71,2.25,1.06,1.07),lt(e,-3.87,1.77,2.57,.56,1.25);let t=(e,t)=>[1.71-t*Math.cos(e),2.33+t*Math.sin(e)];for(let n=0;n<9;n++){let r=n*.205,i=r+.205;nt(e,[t(r,5.38),t(r,3.28),t(i,3.28),t(i,5.38)],1.04)}nt(e,[t(1.845,5.38),t(1.845,3.28),t(1.97,3.28),t(2.07,4.2),t(2.01,5.26)],1.03,0xcb7162),Xe(e,e=>t(.62+1.26*e,5.37),35,1.24),Ze(e,2.52,7.94,1.18,1.45),Ze(e,2.91,7.61,-1.13,.93),Ze(e,-1.69,6.63,1.2,.58),it(e,.96,.44,.85,.55,.81),it(e,-.24,.12,.58,.69,.65),Je(e,-.62,.68,.68)}function Zo(e){lt(e,-1.58,-.21,3.16,.86,1.34),nt(e,[[-1.42,.65],[1.42,.65],[1.21,1.56],[-1.21,1.56]],1.18),lt(e,-1.43,1.56,2.86,.36,1.26);for(let t of[-1.22,.59])lt(e,t,1.92,.63,.82,.93),lt(e,t,2.74,.63,.85,.91);nt(e,[[-1.25,3.59],[1.25,3.59],[1.57,4.11],[-1.57,4.11]],1.15,0xe59a6b),lt(e,-1.68,4.11,3.36,.44,1.34),Xe(e,e=>[3.39*e-1.7,4.52+.08*e],16,1.44),Ze(e,-.99,4.73,1.41,.83),Ze(e,1.3,4.77,-1.33,.71),it(e,1.44,.98,.58,.53,.58),Je(e,1.35,1.56,.64)}function Qo(e){for(let[t,n,r,i]of[[-.4,.94,1.06,[-4.18,-1.89,.13,2.38,4.09]],[.54,.82,.97,[-4.09,-2.61,-.87,1.28,3.04]],[1.36,.77,.94,[-4.04,-1.8,.14,1.87]],[2.13,.61,1.06,[-4.17,-2.33,-.41]]])for(let a=1;a<i.length;a++)lt(e,i[a-1],t,i[a]-i[a-1],n,r);Xe(e,e=>[-4.17+3.75*e,2.73-.12*e],19,1.2),Ze(e,-1.23,2.86,1.17,.77),Ze(e,-3.39,2.95,-1.11,1.13),it(e,3.19,.97,.74,.92,.72),it(e,4.13,.32,.67,.68,.91),Je(e,2.72,1.29,.79),ct(e,2.71,1.44,.68,!0)}function $o(e){nt(e,[[-1.86,-.38],[.65,-.28],[.28,.47],[-2.1,.71]],1.37,8934241),nt(e,[[.65,-.28],[1.87,-.23],[2.12,.32],[.28,.47]],1.42,0xab625e),nt(e,[[-2.19,.7],[-.65,.53],[-.34,1.21],[-2.04,1.32]],1.55,0xd58464),nt(e,[[-.65,.53],[2.09,.31],[2.36,.88],[-.34,1.21]],1.58,0xcc6c5a),nt(e,[[-2.13,1.32],[2.39,.86],[2.2,1.29],[1.52,1.48],[-2.29,1.87]],1.62,0xf5ab77),Xe(e,e=>[-2.26+4.49*e,1.85-.52*e],21,1.73),Ze(e,-1.76,1.97,1.66,.72),Ze(e,1.32,1.57,-1.68,.64),it(e,1.74,1.68,.68,.43,.58),Je(e,1.04,1.68,.63)}function es(e,t,n){let r=[];for(let[i,[a,o,s]]of n.entries()){let c=[];for(let n=0;n<16;n++){let r=n*Qe/16;c.push(e.vertex(t+Math.cos(r)*o,a,Math.sin(r)*o,s,1-.16*Math.cos(2*r)))}i?e.band(r,c):e.cap(c,e.vertex(t,a,0,s)),i===n.length-1&&e.cap(c,e.vertex(t,a,0,s),!0),r=c}}function ts(e){it(e,-.33,0,.78,.82,.77),it(e,.61,.12,.58,.52,.57),it(e,.12,.56,.42,.39,.45),$e(e,[[-.48,.21,.03,.19],[-.41,1.67,.02,.14],[-.54,2.68,0,.15],[-.34,3.23,0,.1]],9),$e(e,[[-.91,2.52,0,.13],[.03,2.74,0,.11],[.88,2.68,0,.09],[1.15,2.85,0,.058]],7),$e(e,[[-.49,1.82,.02,.087],[.04,2.41,0,.081],[.31,2.72,0,.062]],6),e.grain=`satin`,es(e,.68,[[1.27,.05,0xdc7044],[1.38,.13,0xff9632],[1.57,.04,0x9c5c37],[1.71,.04,5451835],[1.57,.38,7683635],[1.51,.44,0xffbd3d],[1.6,.45,0xffda73],[1.71,.35,0xd17927],[2.18,.27,0xffc241],[2.26,.09,0xffdb74],[2.68,.044,8931883]]),es(e,.68,[[2.04,.42,1394521],[2.1,.44,2192238],[2.29,.21,4103307],[2.32,.08,0xffc241]]),nt(e,[[-1.63,2.31],[-1.05,2.58],[-.59,2.86],[-.56,3.14],[-1.15,2.99],[-1.84,2.89],[-1.38,2.66]],.11,0xd74732),e.grain=`leaves`,Je(e,-.69,.55,.72),ct(e,-.71,.59,.78,!1),ct(e,-.95,.43,.58,!0)}function ns(e,t){e.grain=`stone`;let n=t?1.37:1.04,r=t?.89:1.04,i=[[-.7,-1],[.58,-1],[1,-.58],[1,.52],[.61,1],[-.65,1],[-1,.54],[-1,-.55]],a=[0xab625e,0xd58464,0xe29260,0xe59a6b],o=[[-.85,.61],[-.51,1.04],[.18,.98],[.52,.68]],s;for(let c=0;c<o.length;c++){let[l,u]=o[c],d=i.map(([i,o],s)=>{let d=.94+.085*Math.sin(1.37*s+(t?.9:1.7));return e.vertex(n*i*u*d+.14*l,l+.12*i-.055*o,r*o*u*d-.065*l,a[c],.91+.14*(1+Math.cos(s*.79))*.5)});s&&e.band(s,d),s=d}e.cap(s,e.vertex(.15,.55,-.11,0xf5ab77),!0),e.grain=`leaves`}function rs(e,t,n=!1){let r=new at(n);switch(e){case`aqueduct`:st(r);break;case`arch`:Ye(r);break;case`tree`:et(r,!!(t&1));break;case`rock`:ot(r);break;case`mesa-stone`:ns(r,!!(t&1));break;case`bush`:rt(r,!!(t&1));break;case`crescent`:Xo(r);break;case`column`:Zo(r);break;case`seawall`:Qo(r);break;case`turf`:$o(r);break;case`buoy`:ts(r);break;default:return null}return r.finish((n?`Orchard Jade `:`Whistlepine `)+e)}var is=new WeakMap;function as(e,t=!1,n=Be()){let r=new m;r.name=t?`Orchard Jade grove`:`Whistlepine grove`;let i=new Map;for(let e of n){let t=e.kind+`:`+ut(e);i.has(t)||i.set(t,[]),i.get(t).push(e)}let a=[];for(let n of i.values()){let i=rs(n[0].kind,ut(n[0]),t),o=new ae(i.geometry,i.material,n.length);o.name=i.name,o.receiveShadow=o.castShadow=!0,o.raycast=()=>{};let s=i.geometry.boundingBox,c=n.map((t,n)=>{let{at:[r,i],lift:a,yaw:c,scale:l}=t,u=r*2,d=i*2,f=E.degToRad(c),p=new g().makeRotationY(f).scale(new w(l,l,l)).setPosition(u,e(u,d)+a*2,d);o.setMatrixAt(n,p);let m=s.getCenter(new w).applyMatrix4(p),h=s.getSize(new w).multiplyScalar(l*.5),_=Math.cos(f),v=Math.sin(f),y=Math.abs(_)+Math.abs(v)+.1;return{prop:t,matrix:p,x:m.x,z:m.z,cos:_,sin:v,halfX:h.x+y,halfZ:h.z+y,visible:!0}});o.computeBoundingSphere(),r.add(o),a.push({mesh:o,pieces:c})}return is.set(r,a),r}function os(e,t,n){let r=is.get(e);if(!r)return;let i=!1;for(let{mesh:e,pieces:n}of r){let r=!1;for(let e of n){let n=!0;for(let r of t){if(r.motion?.phase===`jump`)continue;let t=r.x-e.x,i=r.z-e.z;if(Math.abs(e.cos*t-e.sin*i)<=e.halfX&&Math.abs(e.sin*t+e.cos*i)<=e.halfZ){n=!1;break}}e.visible!==n&&(e.visible=n,r=!0)}if(r){i=!0,e.count=0;for(let t of n)t.visible&&e.setMatrixAt(e.count++,t.matrix);e.instanceMatrix.needsUpdate=!0}}if(i&&n){let e=[];for(let{pieces:t}of r)for(let n of t)n.visible&&e.push(n.prop);n(e)}}var ss=new Map,cs=new WeakMap;function ls(e,t,n=2,r=!1,i=!1){let a=(r?i?`jade:`:`pine:`:``)+e.kind+`:`+ut(e),o=ss.get(a);if(!o){let t=r?rs(e.kind,ut(e),i):null;if(!t){let n=new qe;ft(n,e),t=n.finish(e.kind)}o={mesh:t,refs:0},ss.set(a,o)}let s=new m,c=o.mesh.clone();return c.material=o.mesh.material.clone(),s.name=(r?i?`Orchard Jade `:`Whistlepine `:`Tidecut `)+e.kind,s.userData.studioPropId=e.id,c.userData.studioPropId=e.id,s.position.set(e.at[0]*n,t+e.lift*n,e.at[1]*n),s.rotation.y=E.degToRad(e.yaw),s.scale.setScalar(e.scale*n/2),s.add(c),o.refs++,cs.set(s,{template:o,material:c.material}),s}function us(e){let t=cs.get(e);t&&(cs.delete(e),t.material.dispose(),--t.template.refs===0&&t.template.mesh.geometry.dispose())}export{xn as A,zt as B,Ei as C,On as D,zn as E,Wt as F,St as G,Tt as H,cn as I,ht as J,jt as K,on as L,pn as M,vn as N,Rn as O,_n as P,qt as R,Ii as S,Wr as T,wt as U,Lt as V,Ct as W,bt as Y,lo as _,Yo as a,Ba as b,No as c,Ho as d,To as f,uo as g,Fo as h,as as i,En as j,wn as k,Ro as l,Po as m,us as n,Jo as o,zo as p,Ot as q,os as r,Uo as s,ls as t,Eo as u,Ha as v,ci as w,ia as x,za as y,sn as z};