import{$ as e,Bt as t,C as n,Dt as r,F as i,Ft as a,H as o,Ht as s,I as c,It as l,J as u,L as d,N as f,O as p,Ot as m,P as h,Q as g,R as _,Rt as v,T as y,Tt as b,Ut as x,V as S,Vt as C,X as w,Z as T,b as E,bt as D,f as O,h as k,i as A,j,k as M,kt as N,l as P,lt as F,mt as I,nt as L,q as ee,rt as te,s as ne,st as re,u as R,ut as ie,vt as ae,wt as oe,x as se,yt as ce,z as le,zt as ue}from"./three.module-D3U_njfX.js";import{t as de}from"./RoundedBoxGeometry-BVJMyY7f.js";import{E as fe,a as pe,c as me,f as he,g as ge,m as _e,n as ve,r as ye,s as be,t as xe,w as Se,y as Ce}from"./surface-BNsTvmnL.js";import{C as we,P as Te,_ as Ee,c as De,g as Oe,r as ke,u as Ae,v as je,w as Me,x as Ne,y as Pe}from"./sky-DvxMnmiU.js";import{d as Fe}from"./playtest-BUk5cThy.js";var Ie={queued:new k(`#ffc367`),building:new k(`#71f6e1`),powered:new k(`#5ed3b3`),offline:new k(`#abc5e2`),damage:new k(`#ff866a`)},Le=new k(`#fff4bf`);function Re(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/.43;`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float radius=length(iris.xz);
        float aa=clamp(fwidth(radius)*.6,.02,.23);
        float rim=1.-smoothstep(.064-aa,.09+aa,abs(radius-.725));
        float beam=1.-smoothstep(.18,.58,radius);
        float glint=1.-smoothstep(.025,.19,length(iris.xz+vec2(.34,.30)));
        outgoingLight*=.35+.68*beam;
        outgoingLight+=(rim+.55*beam)*totalEmissiveRadiance+glint*vec3(.69,.84,.83);
        #include <opaque_fragment>
      `)}}var ze=new ie(1,1),Be=`
  uniform float lift;
  varying vec2 mark;
  void main(){
    vec4 origin=modelViewMatrix[3];
    vec4 top=origin+modelViewMatrix[1]*(lift/length(modelViewMatrix[1].xyz));
    float viewHeight=2.*max(.01,-top.z)/projectionMatrix[1][1];
    float scale=clamp(1.23,.024*viewHeight,.072*viewHeight);
    mark=vec2(uv.x-.5,uv.y*1.37-.87);
    top.x=origin.x*top.z/min(origin.z,-.01);
    top.xy+=scale*vec2(mark.x,mark.y+.71);
    gl_Position=projectionMatrix*top;
  }
`,Ve=`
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
`;function He(e){let t={hue:{value:Ie.queued},lift:{value:0},glyph:{value:0},delivered:{value:0},inbound:{value:0},hit:{value:0},clock:{value:0}},n=new g(ze,new oe({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:Be,fragmentShader:Ve}));return n.visible=!1,n.frustumCulled=!1,n.renderOrder=3,{badge:n,meter:t,height:e===`turret`?1.24:e===`water`?1.86:e===`pole`?3.38:2.08}}var Ue={place:Ie.queued,ready:Ie.building,damage:Ie.damage,offline:Ie.offline,loss:Ie.damage},We=new D(.68,1.14,40);function Ge(e){let t=new oe({uniforms:{tint:{value:Ue[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),n=new g(We,t);return n.rotation.x=-Math.PI*.5,n}var Ke=new Uint8Array(Ee*4),qe=new se(Ke,Pe,je,I,t);qe.minFilter=qe.magFilter=te,qe.generateMipmaps=!1,qe.needsUpdate=!0;var Je={value:qe},Ye={value:0},Xe={value:new x(0,0,6,0)};function Ze(e,t,n=12){if(Ye.value=Number(!!e),e){Xe.value.set((t?.x??0)/2,(t?.z??0)/2,n/2,Number(!!t));for(let t=0;t<e.length;t++)if(Ke[t]!==e[t]){Ke.set(e),qe.needsUpdate=!0;break}}}var Qe=`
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
`;function $e(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`|quarry-placement-fire`,e.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,{planVisible:Ye,planField:Je}),e.fragmentShader=`uniform sampler2D planField; uniform float planVisible;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        if(planVisible>.5){
          vec2 inkP=vBoxPos.xz/2.0;
          vec2 inkSize=vec2(${Pe}.0,${je}.0);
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
      `)}}var et=new Uint8Array(Ee*4),tt=new se(et,Pe,je,I,t);tt.minFilter=tt.magFilter=ee,tt.generateMipmaps=!1,tt.needsUpdate=!0;var nt={value:tt},rt={value:0},it=[`Claimed Turf`,`Survey Mesh`,`Signal Seeds`,`Stitched Border`],at={value:0},ot={value:0};function st(e){let t=it.indexOf(e);t>=0&&(at.value=t)}var ct=new Uint8Array(Ee),lt,ut=new Uint8Array(Ee),dt=new Float32Array(Ee).fill(-10),ft=new Float32Array(Ee).fill(-10),pt=1.8,mt=0,ht=0,gt=new Uint8Array(Ee);function _t(e){let t=new Float32Array(Ee).fill(Math.SQRT2*Oe);for(let n of e.nodes)if(n.kind===`pylon`&&n.online&&n.progress===1)for(let e of Ne(n.x,n.z))t[e]=Math.min(t[e],Math.hypot(we(e)-n.x,Me(e)-n.z));return t}function vt(e,t){ft[e]<-9&&ht++,ft[e]=mt+t*.09,dt[e]=mt}function yt(){if(!lt)return;let e=_t(lt);for(let t=0;t<Ee;t++)ut[t]&&vt(t,e[t]);St()}function bt(e){lt=e;let t=!1,n;for(let r=0;r<Ee;r++){let i=e.wetTiles[r];ct[r]!==i&&(ct[r]=i,t=!0);let a=e.claimedTiles[r];ut[r]!==a&&(a&&mt-dt[r]>pt&&vt(r,(n??=_t(e))[r]),!a&&ft[r]>-9&&(ft[r]=-10,ht--),ut[r]=a,t=!0)}t&&St()}function xt(e){mt+=e,ot.value=mt,ht>0&&St()}function St(){rt.value=Number(ut.includes(1)||gt.includes(1));for(let e=0;e<Ee;e++){let t=mt-ft[e],n=e*4,r=.83;ft[e]>-9&&t>=r&&(ft[e]=-10,ht--),et[n]=ut[e]*255,et[n+1]=gt[e]*255,et[n+2]=ut[e]&&t>=0&&t<r?Math.round(255*Math.sin(t/r*Math.PI)**1.65):0,et[n+3]=ct[e]*255}tt.needsUpdate=!0}var Ct={warmth:`vec3 warm=turf*vec3(1.34,1.10,.64)+vec3(.118,.045,.009);
          turf=mix(turf,warm,area*.72);`,survey:`turf=mix(turf,vec3(.67,.77,.25),area*.14);`,seed:`turf=mix(turf,turf*vec3(1.18,1.075,.73)+vec3(.035,.025,0.),area*.58);`,pulse:`turf+=vec3(.119,.083,.012)*glint*area;`},wt=`
      // Visuals are filtered in world space; all four share one authoritative mask.
      vec2 sizeClaim=vec2(${Pe}.0,${je}.0);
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
          ${Ct.warmth}
          turf=mix(turf,amber,outline*.23);
          ${Ct.pulse}
        } else if(harvestStyle<1.5){
          // Matte chalk grid, with brighter corner pins and a sweep on capture.
          ${Ct.survey}
          turf=mix(turf,vec3(.84,.9,.48),gridInk*area*.27);
          turf=mix(turf,amber,tipMarks*outline*.76+outline*.11);
          float scan=sin(p.y*4.8+harvestClock*3.1)*.5+.5;
          turf+=vec3(.28,.28,.09)*area*gridInk*pow(scan,9.)*glint;
        } else if(harvestStyle<2.5){
          // Orderly ground-level seeds, not airborne particles; a wider traveling pulse.
          ${Ct.seed}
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
        ${Qe}
        diffuseColor.rgb=turf;
      }
`,Tt={value:1},Et=49,Dt=31;function Ot(){let e=new Uint8Array(Et*Dt*4),t=new Uint8Array(e.length),n=new se(e,Et,Dt);n.generateMipmaps=!1,n.needsUpdate=!0;let r={value:0},i=!1;function a({x:e,y:n,z:r},a){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=48||s<0||s>=30||n<0)return;let c=4*(s*Et+o),l=a===`damage`?64:a===`offline`?32:a===`building`?128:0,u=1+Math.round(n/(2*me))+l;t[c]=t[c+4+1]=t[c+Et*4+2]=t[c+(Et+1)*4+3]=u,i=!0}function o(){if(i||r.value){r.value=Number(i);for(let r=0;r<e.length;r++)if(e[r]!==t[r]){e.set(t),n.needsUpdate=!0;break}t.fill(0),i=!1}}return{texture:n,visible:r,stamp:a,finish:o}}var kt=Ot(),At={value:0},jt={value:new x(0,0,0,0)};function Mt(e,t=[]){let n=0;if(e)for(let r of t){let t=2+Math.floor((r.x-e.x)/2),i=2+Math.floor((r.z-e.z)/2);t>=0&&t<4&&i>=0&&i<4&&(n|=1<<t+4*i)}return e?jt.value.set(e.x/2,e.y/2,e.z/2,n):jt.value.w=0,n}var Nt={value:new x},Pt={value:new k};function Ft(e,t){!e||!t?Nt.value.w=0:(Nt.value.set(e.x/2,e.y/2,e.z/2,1),Pt.value.set(t))}var It=`
uniform float grid, harvestStyle, harvestClock, harvestVisible, planVisible;
uniform sampler2D harvestField, planField;
uniform vec4 planCable;
uniform sampler2D siteCorners;
uniform float siteVisible, siteClock;
uniform vec4 cursorPad, shore;
uniform vec3 cursorHue, siteMint, siteAmber, siteLost, siteDamage;

void castFloorLight(inout vec3 lit, vec2 p, float shelf) {
  if(siteVisible + cursorPad.w + shore.w < .5) return;
  vec2 du=fwidth(p);
  float aa=clamp(max(du.x,du.y)*.58,.005,.044);
  if(shore.w>.5 && abs(shelf-shore.y)<.03) {
    vec2 v=p-shore.xz;
    if(max(abs(v.x),abs(v.y))<2.) {
      vec2 cell=floor(v)+2.;
      float bit=exp2(cell.x+4.*cell.y);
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
    vec4 codes=floor(texture2D(siteCorners,(k+.5)/vec2(${Et}.,${Dt}.))*255.+.5);
    // Reject a different shelf, even a blade overlapping a lower ledge.
    vec4 tier=(mod(codes,16.)-1.)*${me};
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
`;function Lt(e,t=!1){Object.assign(e.uniforms,{grid:Tt,harvestField:nt,harvestStyle:at,harvestClock:ot,harvestVisible:rt,planField:Je,planVisible:Ye,planCable:Xe,siteCorners:{value:kt.texture},siteVisible:kt.visible,siteClock:At,siteMint:{value:Ie.building},siteAmber:{value:Ie.queued},cursorPad:Nt,cursorHue:Pt,shore:jt,siteLost:{value:Ie.offline},siteDamage:{value:Ie.damage}}),e.fragmentShader=It+e.fragmentShader.replace(`#include <alphamap_fragment>`,`
      #include <alphamap_fragment>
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
          ${wt}
        }
      }
    `).replace(`#include <opaque_fragment>`,`
      castFloorLight(outgoingLight, receiver, shelf);
      #include <opaque_fragment>
    `)}var Rt=-1.35;function zt(e){Tt.value=Number(e)}var Bt=`      float wave=sin(p.x*1.6+p.y*.8)*sin(p.y*2.3)+.6*sin(p.x*4.3-p.y);
      float grain=fract(52.982*fract(dot(floor(p*12.),vec2(.06711,.005837))));
      diffuseColor.rgb*=1.+.026*wave+.045*(grain-.5);
      if(here.y<-.1) {
        diffuseColor.rgb*=1.+.12*sin(p.y*4.+.4*wave)+.08*wave;
        diffuseColor.rgb+=.28*smoothstep(.95,1.,sin(p.y*8.+wave*.4))*smoothstep(.72,1.,sin(p.x*3.4+p.y));
      }`;function Vt(e,t){let n=new L({vertexColors:!0,roughness:.92,side:2});return(e||t)&&(n.customProgramCacheKey=()=>(e?.key??`quarry`)+(t?`-recess`:``)),n.onBeforeCompile=n=>{t&&(n.uniforms.recess={value:t}),e&&(n.uniforms.finishMask={value:e.mask}),e?.pigment&&(n.uniforms.groundPigment={value:e.pigment}),e?.footprint&&(n.uniforms.footprint={value:e.footprint}),n.vertexShader=`varying vec3 here;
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
      ${e?.paint??Bt}
    `),Lt(n)},n}var Ht=Vt(),Ut=new L({vertexColors:!0,side:2,roughness:1}),z=(e,t)=>new s(e[0],t,e[1]),Wt=e=>new k(e).toArray(),Gt=class{positions=[];colours=[];tri(e,t,n,r){this.positions.push(...e.toArray(),...t.toArray(),...n.toArray());let i=Wt(r);this.colours.push(...i,...i,...i)}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}mesh(e){let t=new R;t.setAttribute(`position`,new M(this.positions,3)),t.setAttribute(`color`,new M(this.colours,3)),t.computeVertexNormals();let n=new g(t,e);return n.receiveShadow=!0,n.castShadow=!0,n}},Kt=[`#995044`,`#cc6540`,`#e78443`,`#f8ac5c`,`#f6c27b`,`#d87a44`,`#f49a54`,`#ffc47c`];function qt(e,t,n,r,i,a){let o=[Rt,-.88,-.47,-.23,.14,.25,.66,1,1.38,1.82,2,2.56,2.78,3.2,3.65,3.85,4.3,4.66,4.93,5.42,5.87,6.1,6.6],s=.22,c=Rt,l=Rt;for(let a=1;a<o.length&&(c<r-s||l<i-s);a++){let u=Math.min(r-s,o[a]),d=Math.min(i-s,o[a]);e.quad(z(t,c),z(n,l),z(n,d),z(t,u),Kt[(a-1)%Kt.length]),c=u,l=d}e.quad(z(t,r-s),z(n,i-s),z(n,i-.11),z(t,r-.11),r>0?`#955730`:`#c78451`),e.quad(z(t,r-.11),z(n,i-.11),z(n,i),z(t,r),a)}function Jt(e,t=Ut,n=!1){let r=new Gt,i=[],a=()=>{for(;i.length/2<r.positions.length/3;)i.push(-1,-1)};for(let t=1;t<e.length;t++){let o=e[t-1],s=e[t],c=(e,t)=>z(e.left,e.y).lerp(z(e.right,e.y),t),l=(e,t,l)=>{n&&(a(),i.push(e,o.t,e,s.t,t,s.t,e,o.t,t,s.t,t,o.t)),r.quad(c(o,e),c(s,e),c(s,t),c(o,t),l)};l(0,.045,`#ad6140`),l(.045,.095,`#fff1ab`),l(.095,.905,`#f8b955`),l(.905,.955,`#fff1ab`),l(.955,1,`#ad6140`),qt(r,o.left,s.left,o.y,s.y,`#ffcd77`),qt(r,o.right,s.right,o.y,s.y,`#ffcd77`)}let o=Math.sign(e.at(-1).y-e[0].y),s=Math.max(1,Math.round(e.length/Math.max(2,Math.round(e.length/22))));if(o&&e.length>18)for(let t=s;t<e.length-5;t+=s){let n=e[t],i=z(n.right,0).sub(z(n.left,0)).multiplyScalar(.5),a=z(e[t+1].centre,e[t+1].y).sub(z(e[t-1].centre,e[t-1].y)).normalize().multiplyScalar(o*Math.min(1,i.length())),s=(e,t)=>z(n.centre,n.y+.035).addScaledVector(i,e).addScaledVector(a,t);for(let e of[-1,1]){let t=[s(0,.08),s(e*.38,-.32),s(e*.38,-.08),s(0,.32)];e*o>0&&t.reverse(),r.quad(...t,`#fff5ce`)}}for(let t of[e[0],e.at(-1)])qt(r,t.left,t.right,t.y,t.y,`#ffcd77`);let c=r.mesh(t);return n&&(a(),c.geometry.setAttribute(`uv`,new M(i,2))),c}function Yt(e,t,n){let i=new j,a=new Gt,o=new Gt,c=e.ramps.map(t=>Se(e,t)),l=Ae(e,c.map(he));for(let e of l){let t=ge(e.tier),n=e.polygons,i=e.tier===-1?`#17c7d1`:e.tier===0?`#edc692`:[`#94d659`,`#78cb55`,`#a2db4e`,`#8dd752`,`#76ca51`,`#a3d84a`,`#91d647`,`#89da52`,`#afe25a`][e.tier-1];for(let c of n){let n=c.map(e=>e.slice(0,-1).map(([e,t])=>new C(e,t))),l=r.triangulateShape(n[0],n.slice(1)),u=n.flat().map(e=>new s(e.x,t,e.y));for(let[e,t,n]of l)a.tri(u[e],u[n],u[t],i);for(let n of c)for(let r=1;r<n.length;r++)qt(o,n[r-1],n[r],t,t,e.tier>0?`#57ac3d`:i)}}let u=a.mesh(t||n?Vt(t,n):Ht);i.add(u,o.mesh(t?.walls??Ut)),c.forEach((e,n)=>{let r=Jt(e,t?.road,t?.laneUV);r.userData.ramp=n,i.add(r)});let d=pe(e);if(d.length){let e=new Gt;for(let{a:t,b:n,c:r}of d)e.tri(z(t.p,t.y),z(n.p,n.y),z(r.p,r.y),`#9e5746`);let n=e.mesh(t?.walls??Ut);n.userData.flareStamps=d.map(e=>e.stamp),i.add(n)}return t?.detail&&i.add(t.detail(l,c)),i}function Xt(e){e.traverse(e=>{(e instanceof g||e instanceof S)&&e.geometry.dispose()}),e.clear()}function Zt(e,t,n){let r=t-1,{min:i,max:a,abs:o,ceil:s,floor:c}=Math,l=(n,i,a,o)=>{let s=4*((i&r)*t+(n&r))+2;e[s]+=(a-e[s])*o+.5};for(let[e,r,o,u]of[[158,154,57,38],[521,72,21,48],[1210,31,8,56],[3600,12,2.4,72]])for(let d=0;d<e;d++){let e=c(n()*t),d=n()*t,f=n()<.83?.21+.31*n():-.66-.51*n(),p=r*(.46+.76*n()),m=o*(.41+.84*n()),h=.12+.62*n(),g=.24+.57*n(),_=128+u*(2*n()-1),v=m*(.03+.072*n())+.55,y=36+40*n();for(let t=0;t+.5<p;t++){let n=(t+.5)/p,r=m*i(1,n/h,(1-n)/(1-h)),o=d+t*f+.41*m*i(n/g,(1-n)/(1-g)),c=1/a(1,.34*r);for(let u=s(o-r);u<=o;u++){let s=o-u,d=a(0,1-s/v)*i(1,6*n,5*(1-n));l(e+t,u,i(250,_+y*d),.87*i(1,(r-s)*c,s+.51))}}}function u(e,t,r,d,f,p,m){let h=t,g=d,_=1,v=0;for(let t=0;t<r;t++){let y=t/r;t>=v&&(v=t+6+c(n()*r*.24),g=d+.63*(n()-.5),_=.37+.63*n(),m&&y>.17&&y<.74&&n()<.21&&u(h,e+t,12+r*n()*.46,-.63+.58*n(),.65*f,!p,!1)),h+=g;let b=i(1,y*7,(1-y)*4),x=f*b*(.77+.23*_),S=x*2.6+.64;for(let n=s(h-S);n<=h+S;n++){let r=h-n,s=a(0,i(1,x+.5-o(r))),u=a(0,i(1,x*1.35+.5-o(r-1.63*x))),d=p?n:c(e+t),f=p?c(e+t):n;u>0&&l(d,f,254,b*u*_*.92),s>0&&l(d,f,7,b*s*.74)}}}for(let e=0;e<78;e++){let e=n()<.32,r=29+160*n()**2;u(n()*t,n()*t,r,e?-.81+.65*n():.22+.32*n(),.56+.78*n(),e,!0)}for(let e=0;e<287;e++){let e=n()*t,r=n()*t,a=.18+n()*.37,u=3+c(8*n());for(let t=0;t<u;t++){let t=32*n(),u=c(e+t),d=r+a*t+13*n(),f=2+7*n(),p=.92+1.51*n();for(let e=0;e<f;e++){let t=d+e*a,n=p*(1-e/f);for(let r=s(t-n);r<=t+n;r++)l(u+e,r,251,.78*i(1,n-o(r-t)))}}}}function B(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function Qt(e,t,n,r=!1){let i=new se(e,t,n);return i.magFilter=ee,i.minFilter=u,i.generateMipmaps=!0,i.anisotropy=4,r&&(i.wrapS=i.wrapT=ce),i.needsUpdate=!0,i}var $t;function en(){if($t)return $t;let e=1024,t=1023,n=B(65123),r=new Uint8Array(e*e*4).fill(128),i=(n,i,a,o,s,c,l,u)=>{let d=l===0?2.75:1.55,f=Math.round(u);for(let p=0;p<a;p++){let m=p/a,h=4*m*(1-m),g=o*Math.min(1,.52+6*m)*(1-m*m)+.47,_=i+s*p-c*h,v=(n+p&t)*4+l,y=d/g;for(let n=Math.ceil(_-g);n<=_+g;n++){let i=(n&t)*e*4+v,a=d-y*Math.abs(_-n);r[i]=a>=1?f:r[i]+(u-r[i])*a+.5}}};for(let t=0;t<2700;t++){let t=Math.floor(e*n()),r=Math.floor(e*n()),a=-.38+.21*Math.sin((t+r)*Math.PI/256)+.26*(n()-.5),o=28+201*n();for(let e=0;e<4;e++)i(t+Math.floor(18*n()),r+8*e,30+n()*76,6+n()*14,a,n()*8,1,o+24*(n()-.5))}for(let t=0;t<14800;t++){let t=Math.floor(e*n()),r=Math.floor(e*n()),a=-.38+.23*Math.sin((t+r)*Math.PI/256)+.4*(n()-.5),o=28+201*n();for(let e=0;e<3;e++)i(t+Math.floor(6*n()),r+3.2*e,6+n()*28,.96+n()*2.5,a,n()*2.8,0,o+24*(n()-.5))}Zt(r,e,B(55635));for(let t=0;t<2e4;t++){let r=Math.floor(e*n()),a=Math.floor(e*n()),o=n()**5,s=t<11800?1:.46;i(r,a,s*(2+8*o),s*(1.2+2*o),-.24,0,3,41+n()*68),o>.2&&i(r,a-2*s,s*(2+4*o),s*(.9+2*o),-.25,0,3,159+n()*95)}return $t=Qt(r,e,e,!0),$t.name=`Whistlepine / pulled brush and sandstone flecks`,$t}function tn(e){let t=new Float32Array(207360),n=new Uint8ClampedArray(829440);for(let n=0;n<360;n++)for(let r=0;r<576;r++)t[r+576*n]=e((r+.5)*2/12,(n+.5)*2/12)/2;for(let e=0;e<360;e++)for(let r=0;r<576;r++){let i=e*576+r,a=t[i],o=0,s=0,c=0;for(let n=1;n<=16;n*=2){let l=r>=n?t[i-n]:-1.35,u=r+n<576?t[i+n]:-1.35,d=e>=n?t[i-n*576]:-1.35,f=e+n<360?t[i+n*576]:-1.35,p=a-Math.min(l,u,d,f),m=Math.max(l,u,d,f)-a;p>.18+.024*n&&(o+=n===16?22:n===8?47:62),m>.16+.024*n&&(s+=Math.min(1,m*.89)*(n===16?82:78)),n<=8&&m>.18&&(c+=92)}let l=i*4;n[l]=o,n[l+1]=s,n[l+2]=c,n[l+3]=255}let r=new Uint8Array(n.buffer);for(let e of[4,2304]){let t=r.slice();for(let n=e*2;n<r.length-e*2;n++)e===4&&(n%2304<8||n%2304>=2296)||(r[n]=(t[n-2*e]+2*t[n-e]+3*t[n]+2*t[n+e]+t[n+2*e])/9)}let i=Qt(r,576,360);i.name=`Whistlepine / windward and sheltered edges`;let a=(e,r,i,a,o)=>{let s=e*12-.5,c=r*12-.5,l=a*12,u=Math.max(0,Math.ceil(s-l)),d=Math.min(575,Math.floor(s+l)),f=Math.max(0,Math.ceil(c-l)),p=Math.min(359,Math.floor(c+l));for(let e=f;e<=p;e++)for(let r=u;r<=d;r++){let a=e*576+r;if(Math.abs(t[a]-i)>.023)continue;let u=1-((s-r)**2+(c-e)**2)/(l*l);u>0&&(n[a*4+3]=Math.min(n[a*4+3],255-o*u*u))}},o;return{tex:i,contact:a,shadeProps:(t,r)=>{if(o)for(let e=0;e<o.length;e++)n[4*e+3]=o[e];else{if(!t.length)return;o=new Uint8Array(207360);for(let e=0;e<o.length;e++)o[e]=n[4*e+3]}for(let{kind:n,at:[i,o],lift:s,scale:c,yaw:l}of t){if(i<0||i>=48||o<0||o>=30)continue;let t=e(i*2,o*2)/2,u=1-w.smoothstep(s/c,0,.54);if(t<0||!u)continue;let d=w.degToRad(l),f=c/2,p=Math.cos(d)*f,m=-Math.sin(d)*f;for(let[e,s,c,l]of nn[n]??[])a(i+e*p,o+e*m,t,s*f,c*u),l||r?.(i+e*p,o+e*m,t,s*f,c*u)}i.needsUpdate=!0},floorAt:(e,n)=>t[Math.floor(e*12)+Math.floor(n*12)*576]}}var nn={tree:[[0,4.14,102,1],[0,2.1,221]],rock:[[-.55,2.49,206],[.84,2.17,191]],bush:[[0,1.85,175]],aqueduct:[-8.34,-2.78,2.78,8.34].map(e=>[e,2.94,221]),arch:[[-5.49,2.88,212],[5.49,2.88,212]],crescent:[[-2.67,2.98,205],[.62,1.42,154]],column:[[0,3.12,208]],seawall:[-3,-1,1,3].map(e=>[e,2.52,195]),turf:[[-.9,2.45,204],[.93,2.46,204]],buoy:[[0,1.89,182]]};function rn(e=!1){return`
  vec4 boundary = texture2D(finishMask, p/vec2(48.,30.));
  vec2 comb = p + .21*vec2(sin(p.y*1.6+p.x*.18),sin(p.x*.92-p.y*.17))
                + .51*vec2(sin(p.x*.29+p.y*.46),sin(p.y*.51+p.x*.41));
  vec4 stroke = texture2D(groundPigment,comb*.074);
  vec4 bloom = texture2D(groundPigment,comb*.028+.19);
  // High frequency nap runs in the same +X,-Z direction as the blades;
  // the mipped value stands in for subpixel tips when the camera pulls out.
  vec2 pile = .18*comb + .82*p;
  vec4 stubble = texture2D(groundPigment,pile*vec2(.151,.182)+.29);
  // Keep the coarse comb, but let actual tips carry the brightest
  // accents instead of superimposing a fourth set of tiny strokes.
  float weather = .51*sin(.76*p.x+.47*p.y) + .28*cos(.67*p.y-.32*p.x) + .18*sin(2.2*comb.y+comb.x);
  float gust = mix(stroke.g,bloom.g,.58);
  float bristle = (stroke.r-.5)*.226 + (stubble.r-.5)*.223 + (stroke.g-.5)*.137;
  float shelter = min(pow(boundary.g,.8)*.58 + boundary.b*.26,.82);
  if(here.y>.01){
    // Broad breaks in the light across several build tiles. They stay put
    // under an orbit and sit below the brush relief and the placement ink.
    // The lee end of each patch turns leaf-green before it loses value.
    float wash = sin(.23*comb.x+.44*comb.y+.88*weather) + .61*cos(.32*p.x-.21*p.y);
    float gold = clamp(.4 + .156*weather + .28*(gust-.5) + .111*wash + here.y*.018,0.,1.);
    vec3 mass = ${e?`mix(vec3(.055,.269,.079),vec3(.258,.691,.086),gold)`:`mix(vec3(.184,.289,.039),vec3(.583,.622,.051),gold)`};
    mass += ${e?`vec3(.163,.342,.084)`:`vec3(.36,.345,.056)`}*(bristle+(bloom.r-.5)*.127);
    // A few hand-sized whisked shapes emerge at inspection zoom. Footprint
    // filtering in the atlas, not a screen-locked detail layer, handles minification.
    float fleck = smoothstep(.57,.84,stroke.r+.25*(stubble.g-.5));
    mass = mix(mass,${e?`vec3(.415,.824,.154)`:`vec3(.78,.716,.11)`},fleck*(.068+.047*gust));
    float wind = clamp(.295+.39*sin(p.x*1.42+p.y*.66)+.29*cos(p.y*2.7-p.x*.74)
       +.31*sin(p.x*.62-p.y*.89),0.,1.);
    float brush = .42*(stubble.r-.5)+.78*(stroke.r-.5)+.57*(stroke.g-.5);
    float rim = clamp((boundary.r+.18*(gust-.5))*(.56+.9*wind+brush),0.,1.);
    vec3 fringe = mix(${e?`vec3(.192,.55,.084),vec3(.44,.846,.143)`:`vec3(.435,.541,.052),vec3(.79,.730,.093)`},clamp(.09+wind*.8+bristle,0.,1.));
    mass = mix(mass,fringe,min(1.,rim*(.66+bristle)));
    // Protect the cool hue in double shade (under the bank AND out of the
    // sun): otherwise the tone mapper crushes it almost to the goo's black.
    diffuseColor.rgb = mix(mass, ${e?`vec3(.032,.162,.083)`:`vec3(.085,.124,.044)`},shelter);
  } else if (here.y<-.1) {
    float wake = smoothstep(.83,1.,sin(p.y*8.+sin(2.4*p.x)+.31*cos(4.2*p.y)));
    vec3 basin = mix(vec3(.006,.50,.61),vec3(.039,.82,.78),boundary.g);
    diffuseColor.rgb = mix(basin + .058*wake,vec3(.82,1.,.989),smoothstep(.42,.82,boundary.g+.12*bristle));
  } else {
    vec4 chip = texture2D(groundPigment, p*.181);
    float fine=sin(p.x*3.1+14.*p.y+weather*3.4+bristle);
    float grit = .39*(chip.a-.5)+.26*(chip.b-.5)+bristle*.85+weather*.108+.05*fine;
    vec3 sand = ${e?`vec3(1.082,.777,.512)`:`vec3(1.07,.542,.267)`}*(1.+grit);
    diffuseColor.rgb = mix(sand, ${e?`vec3(.438,.336,.252)`:`vec3(.443,.225,.262)`},shelter);
  }
  diffuseColor.rgb *= mix(vec3(.21,.21,.53), vec3(1.),boundary.a);
`}function an(e,t=!1){let n=new L({vertexColors:!0,roughness:1,side:2});return n.name=(t?`Orchard Jade / `:`Whistlepine / `)+(e?`packed ochre`:`stone backing`),n.customProgramCacheKey=()=>n.name,n.onBeforeCompile=n=>{n.uniforms.pigment={value:en()},n.vertexShader=`varying vec3 rockP; varying vec2 grade; varying float onLane;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
rockP=position; grade=uv; onLane=abs(normal.y);`),n.fragmentShader=`varying vec3 rockP; varying vec2 grade; varying float onLane; uniform sampler2D pigment;
`+n.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 q = vec2(rockP.x-rockP.z,rockP.y);
      vec4 chip = texture2D(pigment,q*vec2(.24,.29));
      if (${e?`onLane>.01`:`false`}) {
        vec4 grit = texture2D(pigment,rockP.xz*.147);
        vec4 scratch = texture2D(pigment, rockP.xz*.076);
        float lane=min(grade.x,1.-grade.x);
        float ends=smoothstep(.0,.114,min(grade.y,1.-grade.y));
        float wheel=lane-.258-.027*(grit.g-.5)-.007*sin(grade.y*21.);
        float sweep=1.-smoothstep(.0,.13,abs(wheel));
        float dust = .74*(grit.a-.5) + .39*(grit.b-.5)+.38*(scratch.a-.5)
          + .18*(scratch.g-.5) + .21*(grit.g-.5)+.044*sin(rockP.x*1.6+rockP.z*3.6);
        float chalk=.18*sweep+.078*scratch.g+.18*(1.-ends)+.13*(scratch.b-.5);
        // Rolled clay: sun-bleached sweeps between quieter banks of fines.
        // Leave the marker and dressed curb independent from these marks.
        dust += .049*(scratch.g-.5) + .093*(1.-smoothstep(.07,.41,lane))*(grit.r-.5);
        vec3 amber=mix(${t?`vec3(1.31,.689,.215),vec3(1.64,.976,.39)`:`vec3(1.26,.473,.084),vec3(1.60,.91,.274)`},chalk);
        // Keep the embedded uphill marker separate from the packed bed.
        // Narrow contact shadow below each lip opens out at the landing.
        float seam=1.-smoothstep(.085,.157,lane+.007*(grit.a-.5));
        if(grade.x<0.) diffuseColor.rgb=vec3(1.22,1.,.75)*(1.+dust*.33);
        else if(lane<.095) diffuseColor.rgb=${t?`vec3(.57,.423,.244)`:`vec3(.55,.21,.076)`}*(1.+dust*.64);
        else diffuseColor.rgb=amber*(1.+dust)*(1.-seam*(.21+.42*ends));
      } else {
        vec3 seam = ${t?`vec3(.284,.245,.21)`:`vec3(.244,.061,.071)`};
        vec3 stone = mix(seam,${t?`vec3(.62,.496,.364)`:`vec3(.43,.11,.087)`},chip.g);
        if(diffuseColor.g>diffuseColor.r && diffuseColor.g>diffuseColor.b) stone=${t?`vec3(.042,.151,.034)`:`vec3(.104,.164,.015)`};
        if(rockP.y<0.) {
          float sun=smoothstep(-1.35,.045,rockP.y+.12*(chip.g-.5));
          float vein=q.x*.384-.22*rockP.y;
          float fault=abs(fract(vein+.104*sin(q.x*.62)+.025*chip.g)-.5);
          float cleft=1.-smoothstep(.0,.017+.4*fwidth(vein),fault);
          float bias=floor(vein+.104*sin(q.x*.62)+.025*chip.g+.5);
          float seamDepth=.045+.26*fract(sin(bias*1.73)*17.12);
          float strata=.64+.18*sin(2.6*bias)+.09*(chip.g-.4);
          strata += .12*smoothstep(-seamDepth,.0,rockP.y-.058*fract(vein));
          stone=mix(seam,${t?`vec3(.99,.78,.56)`:`vec3(.85,.31,.108)`},
              sun*strata*(1.-.49*cleft));
        }
        diffuseColor.rgb = stone*(.85+.22*chip.r+.56*(chip.b-.5));
      }
    `).replace(`#include <opaque_fragment>`,`
      if (${e?`onLane<=.01`:`true`}) outgoingLight+=diffuseColor.rgb*vec3(.41,.37,.57);
      #include <opaque_fragment>
    `)},n}var{hypot:on,floor:sn,min:cn,max:ln}=Math,un=s,V=e=>new k(e),dn,fn;function pn(t){let n=new e({vertexColors:!0,side:2});return n.name=t?`Whistlepine / split facets`:`Whistlepine / silk`,n.customProgramCacheKey=()=>n.name,n.onBeforeCompile=t?e=>{e.uniforms.pigment={value:en()},e.vertexShader=`varying vec2 shale;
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
    `)}:e=>{e.uniforms.pigment={value:en()},e.vertexShader=`varying vec3 sodP;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
sodP=position;`),e.fragmentShader=`varying vec3 sodP; uniform sampler2D pigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Fine marks roll down the front of a lock rather than ending at
      // the horizontal surface. Same mip chain as the painted sward.
      vec2 uv = vec2(sodP.x+.35*sodP.z, sodP.z-.71*sodP.y);
      vec4 ink=texture2D(pigment,uv*vec2(.18,.29));
      diffuseColor.rgb *= 1.+(ink.r-.5)*.37 + (ink.g-.5)*.27;
    `)},n}function mn(e){let t=new Float32Array(e.length*2);return t.set(e),t}var hn=class{mineral;verts=0;count=0;pos=new Float32Array(12288);col=new Float32Array(12288);idx=new Uint32Array(12288);uv;jade;constructor(e=!1,t=!1){this.jade=t,this.mineral=e,e&&(this.uv=new Float32Array(8192))}push(e,t,n,r=0,i=0){let a=this.verts++,o=a*3;return o===this.pos.length&&(this.pos=mn(this.pos),this.col=mn(this.col),this.uv&&=mn(this.uv)),this.uv&&(this.uv[2*a]=n??e.x-.78*e.z,this.uv[2*a+1]=e.y+.51*r+i),this.pos[o]=e.x,this.pos[o+1]=e.y,this.pos[o+2]=e.z,this.col[o]=t.r,this.col[o+1]=t.g,this.col[o+2]=t.b,a}tri(e,t,n){if(this.count===this.idx.length){let e=this.idx;this.idx=new Uint32Array(e.length*2),this.idx.set(e)}this.idx[this.count++]=e,this.idx[this.count++]=t,this.idx[this.count++]=n}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}mesh(){let e=this.mineral,t=new R;t.setAttribute(`position`,new P(this.pos.subarray(0,this.verts*3),3)),t.setAttribute(`color`,new P(this.col.subarray(0,this.verts*3),3)),this.uv&&t.setAttribute(`uv`,new P(this.uv.subarray(0,this.verts*2),2));let n=this.idx.subarray(0,this.count);t.setIndex(new P(this.verts<=65535?new Uint16Array(n):n,1)),t.computeBoundingSphere();let r=e?fn??=pn(!0):dn??=pn(!1),i=new g(t,r);return i.name=e?`Whistlepine / slab mantle`:`Whistlepine / wind-combed hem`,i.raycast=()=>{},i}},gn=class{path;length;constructor(e){let t=e[0].s;this.path=e.map(e=>({...e,s:e.s-t})),this.length=this.path.at(-1).s}at(e){let t=this.path,n=0,r=t.length-1;for(e=cn(this.length,ln(0,e));r-n>1;){let i=sn((n+r)*.5);t[i].s>e?r=i:n=i}let i=t[n],a=t[r],o=(e-i.s)/(a.s-i.s||1),s=i.nx+(a.nx-i.nx)*o,c=i.nz+(a.nz-i.nz)*o,l=on(s,c)||1;return{x:i.x+(a.x-i.x)*o,z:i.z+(a.z-i.z)*o,nx:s/l,nz:c/l,s:e,y:i.y+(a.y-i.y)*o,floor:i.floor+(a.floor-i.floor)*o}}};function H(e,t,n,r=0){return new un(e.x+e.nx*t-e.nz*r,e.y+n,e.z+e.nz*t+e.nx*r)}var{sin:_n,abs:vn,min:U,max:yn,hypot:bn,ceil:xn}=Math,{lerp:Sn,clamp:Cn,smoothstep:W}=w;function wn(e,t){let n=[],r=[],i=e.at(-1),a=t(i);for(let o of e){let e=t(o);if(a*e<0){let t=a/(a-e),s=[Sn(i[0],o[0],t),Sn(i[1],o[1],t)];n.push(s),r.push(s)}e>=0&&n.push(o),e<=0&&r.push(o),i=o,a=e}for(let t of[n,r]){let n=0;for(let e=0,r=t.length-1;e<t.length;r=e++)n+=(t[e][0]-t[r][0])*(t[e][1]+t[r][1]);if(vn(n)<.074)return[e]}return[n,r]}var Tn={recess:V(`#532e42`),shale:V(`#7a4d66`),iron:V(`#b35646`),coral:V(`#f2824b`),apricot:V(`#ffb666`),quartz:V(`#ffdda5`)},En={recess:V(`#766657`),shale:V(`#ae9b8b`),iron:V(`#d8b697`),coral:V(`#ffe0ba`),apricot:V(`#fff0d3`),quartz:V(`#fff9ec`)};function Dn(e,t,n,r=0){let i=e.x+e.nx*n-e.nz*r,a=e.z+e.nz*n+e.nx*r;return i>.01&&i<47.99&&a>.01&&a<29.99&&vn(t.heightAt(i*2,a*2)/2-e.floor)<.012}function On(e,t,n){let r=xn(e.length/.17),i=new Float32Array(r+1);for(let a=0;a<=r;a++){let o=e.at(e.length*a/r),s=t([o.x,o.z],[o.nx,o.nz],o.floor),c=.43;if(!n)c=.14;else if(o.floor<-.99)c=.095;else if(o.floor>0&&vn(o.floor/.75-Math.round(o.floor/.75))>.002)c=.032;else if(s>.01)c=U(.42,s+.03);else for(let e of[.105,.21,.33,.495])if(!Dn(o,n,e)){c=yn(.018,e-.136);break}i[a]=c}return t=>{let n=Cn(t*r/e.length,0,r),a=U(r-1,Math.floor(n));return Sn(i[a],i[a+1],n-a)}}function kn(e,t,n,r,i=!1){let{batch:a,rim:o,offset:s,rng:c,limit:l,site:u}=e,{recess:d,shale:f,iron:p,coral:m,apricot:h,quartz:g}=a.jade?En:Tn,_=0,v=0;for(let[e,n]of t)_+=e,v+=n;_/=t.length,v/=t.length;let y=o.at(_),b=y.y-y.floor,x=(c()-.26)*.236,S=(c()-.5)*.17,C=Cn(.26+.44*(.57*y.nz-.72*y.nx)+r+.28*(c()-.5),0,1),w=W(C,.147,.88),T=f.clone().lerp(p,.18+.44*C).lerp(m,.81*w).multiplyScalar(.83+.224*c()),E=y.x*.47-y.z*.56+2.89*_n(_*2.7+v*4.8),D=2.27*_n(y.z*1.52+y.x*.72+v*7.37+_*.42),O=_+v*1.6,k=(e,t)=>{let r=o.at(e),a=r.y-r.floor,c=.031*_n(e*3.1+t*5.6)+.012*_n(e*9.68-t*4.6),u=Sn(r.y-U(.054,a*.17),r.floor-.003,t)+c*t*(1-t)*4*U(1,a),d=i?.068*(t-v)-.025*(e-_):Cn((t-v)*x+(e-_)*S,-.079,.079),f=W(U(e,o.length-e),0,.46),p=W(r.y-u,.07,U(.36,.99*a)),m=yn(.025,n+d+.075*(t-.34))*(.36+.64*f)*(.18+.82*p),h=s([r.x,r.z],[r.nx,r.nz],u),g=U(m,l(e),r.floor<-.99?.004+.095*(1-W(t,.32,1)):i?.43:.312),y=1-.984*W(h,0,.35)*W(t,.63,.988),b=.032*W(h,.04,.48)*W(t,.48,.93);return{at:e=>H(r,h+b+e*y,u-r.y),raise:g,u:E+e,slope:W(h,0,.71)*(1-.59*t)}},A=e=>{let t=.8*(1-W(e,.025,.31))+.55*W(e,.72,1);return T.clone().lerp(d,t).multiplyScalar(1-.12*e)},j=k(_,v),M=j.at(j.raise);T.lerp(h,.25*j.slope);let N=t.at(-1);for(let e of t){let t=e[0]-N[0],r=e[1]-N[1],o=bn(t,r*b);if(o<1e-4){N=e;continue}let s=Cn(t/o,-1,1),l=s>.47&&N[1]+e[1]>.17,x=l?W(n,.179,.31)*W(s,.46,.91):0,S=Cn(.57*C+.24*s+.13*r,.03,.95),E=yn(x*(.13+.84*w),l?.23*S:.052*S),P=d.clone().lerp(p,.15+.24*E).lerp(m,.31*E),F=T.clone().lerp(f,.36*(1-S)).lerp(h,E*.86),I=F.clone().lerp(g,E*(.48+.38*w));N[1]>.99&&e[1]>.99&&(F.lerp(d,.64),I.lerp(d,.55));let L=.89+.114*s+.17*r+c()*.129,ee=a.push(M,A(v).multiplyScalar(.982+.018*L),j.u,j.raise,D),te=j.slope>0&&yn(N[1],e[1])>.72,ne=yn(o>.57?3:1,xn(yn(vn(t)/(te?.223:.48),vn(r)*b/.79))),re=.049+.021*v,R=-1,ie=-1,ae=-1;for(let t=0;t<=ne;t++){let n=U(.28,.164/o),r=ne<3||t===0||t===ne?t/ne:Sn(n,1-n,(t-1)/(ne-2)),s=Sn(N[0],e[0],r),c=Sn(N[1],e[1],r),l=k(s,c),d=.5+.5*_n(s*9.3+c*17.4+O),f=+(t===0||t===ne)*(.59+.41*d),p=re*(.41+.71*d+1.37*f),m=Sn(c,v,p),h=k(Sn(s,_,p),m),g=U(i?.044:.084,h.raise*.38)*f,b=U(l.raise*.74,.017+(.019+.005*x)*d+g),S=a.push(l.at(-.008),P,l.u,0,D),C=a.push(l.at(l.raise-b),F.clone().multiplyScalar(.74+.29*d),l.u,.51*l.raise,D),w=h.at(h.raise-g),T=a.push(w,I.clone().multiplyScalar(.72+.5*d-.31*f),h.u,h.raise,D),E=A(m).multiplyScalar(L-.135*f).lerp(I,x*.16+.043),j=a.push(w,E,h.u,h.raise,D),M=k(Sn(s,_,.47),Sn(c,v,.47)),te=a.push(M.at(M.raise),A(Sn(c,v,.47)).multiplyScalar(.69+.31*L),M.u,M.raise,D);if(t&&(a.quad(R,S,C,ie),a.quad(ie,C,T,ae),a.quad(j-5,j,te,te-5),a.tri(ee,te-5,te)),u&&c>=.999&&y.floor>=0&&l.raise>.16){let e=l.at(l.raise);u.contact(e.x,e.z,y.floor,.38,151)}R=S,ie=C,ae=T}N=e}}function An(e,t,n){let{site:r,batch:i}=e,{recess:a,shale:o,iron:s,coral:c,apricot:l,quartz:u}=i.jade?En:Tn;if(!r||t.floor<0||t.y-t.floor<.85||!Mn(t,e))return;for(let e of[-.61,-.3,0,.3,.61])for(let n of[.14,.39,.61])if(!Dn(t,r,n,e))return;let d=B(Math.round(t.x*17683+t.z*72787+t.s*103)),f=.24+d()*.117;for(let e=0;e<3;e++){let p=e===0?f:(.32+.26*d())*f,m=p*(.6+.43*d()),h=e===0?0:(e===1?-.34:.279)*n,g=e===0?.267:.41+.05*d(),_=(e,n,r)=>H(t,g+n*p,r*m-(t.y-t.floor),h+e*p),v=s.clone().lerp(l,.174+.26*d()),y=s.clone().lerp(o,.06+.36*d()),b=y.clone().lerp(a,.65),x=_(0,0,0);r.contact(x.x,x.z,t.floor,p*1.63+.13,196);let S=i.push(_(-.13,0,1.05),v),C=[[-1,-.38],[.49,-.55],[.95,-.22],[.88,.41],[-.61,.62],[-1,.29]],w=-1;for(let e=0;e<=C.length;e++){let[t,r]=C[e%C.length],a=.81-.28*t*n+.15*r,o=v.clone().multiplyScalar(.86+.14*t+.15*r),s=y.clone().lerp(c,.19+.17*t),l=_(t*.63+.13,r*.67,a),d=i.push(_(t,r,-.11),b);i.push(_(t*.88+.09,r*.97,a-.12),s),i.push(l,v.clone().lerp(u,.43)),i.push(l,o),e&&(i.quad(w,d,d+1,w+1),i.quad(w+1,d+1,d+2,w+2),i.tri(S,d+3,w+3)),w=d}}}function jn(e,t,n,r,i){let a=t.length;if(a<.11)return;let o={batch:e,rim:t,offset:n,rng:r,site:i,limit:On(t,n,i)},s=r()*9,c=e=>.5+.109*_n(s+e*.78)+.09*_n(2*s-.28*e),l=0,u=0,d=2.1+r()*4,f=1.2+s*.18;for(;l<a-1e-4;){let e=t.at(l),n=e.y-e.floor,p=.94+.31*U(n,2.4)+r()**1.14*1.94,m=U(a,l+p);for(let n=l+.66;n<m;n+=.18){let r=t.at(n);if(r.nx*e.nx+r.nz*e.nz<.812){m=n;break}}a-m<.57&&(m=a);let h=_n(s+.59*m),g=Cn((.38+.35*h+.45*(r()-.5))*n,yn(-.19*(m-l),u-m+.26),U(.46*(m-l),.51*(a-m))),_=m===a?m:U(a-.25,m+g),v=(l+m)*.5,y=[[l,0],[m,0],[_,1],[u,1]],b=.237*_n(s+l*.89)+.09*_n(m*3.1),x=Cn(.46+.95*(c(v)-.5)+.38*(r()-.5),.18,.79),S=(c(m)-c(l))/(m-l)+(.134+.54*(r()-.52))/yn(1,n),C=n>.74&&m-l>.5&&(r()<.74||n>2.42)?wn(y,([e,t])=>t-x-(e-v)*S):[y],w=Nn(n)*(.226+r()*.121),T=.079+r()*.091,E=C.length===2&&r()<.57,D=v+(r()-.5)*(m-l)*.49;for(let[e,t]of C.entries()){let i=e===0,a=E?i?w:T:i?.079+.182*r():.114+.098*r(),s=m-l>.97&&n>1.25&&r()<.52,c=i?.19:-.226,u=s?n>2.02&&r()<.58?wn(t,([e,t])=>t-(x+c)-(e-v)*(S-.041)):wn(t,([e,t])=>e-D-(.55+.24*h)*(t-.5)):[t];for(let[e,t]of u.entries())kn(o,t,a*(1-e*.34),b+.134*(.5-e))}if(v>f&&m-l>1.28&&n>=1.15&&i){let e=t.at(v),r=(m-l)*.468;if(e.floor>=0&&[l,v-r*.5,v,v+r*.5,m].every(e=>{let n=t.at(e);return Dn(n,i,.09)&&Mn(n,o)})){let t=.232+.406*(.5+.5*_n(v*3.1+s)),i=.04+.13*vn(h),a=[[v-r,t+.035],[v-r*.84,t-i],[v+.36*r,t+.018],[v+r*.63,t+.108],[v+r*1.05,1],[v-r*.54,1]],c={...o,rng:B(Math.round(e.x*73727+e.z*29873))},l=.036+.274*_n(v*1.86+s),u=r>1.17&&n>1.4&&h>.02?wn(a,([e,t])=>e-v-r*(.6*t-.16)):[a];for(let[e,t]of u.entries())kn(c,t,.415-e*.041,l-.166*e,!0);f=v+2.4+3.06*vn(h)}}v>d&&v<a-.83&&(An(o,t.at(v),r()<.5?-1:1),d=v+3.8+5.4*r()),l=m,u=_}}function Mn(e,t){return t.limit(e.s)>.414&&t.offset([e.x,e.z],[e.nx,e.nz],e.floor)<.001}function Nn(e){return .34+.66*W(e,.31,1.41)}var{sin:G,cos:Pn,min:Fn,max:In}=Math,{clamp:Ln}=w,Rn=s,zn={under:V(`#41401a`),ivy:V(`#64751d`),moss:V(`#9ca926`),grass:V(`#b6bf39`),reed:V(`#d8bf34`),tip:V(`#ecda53`)},Bn={under:V(`#285633`),ivy:V(`#518d39`),moss:V(`#77b043`),grass:V(`#90cf52`),reed:V(`#a8dd5d`),tip:V(`#c5ed76`)};function Vn(e){return Ln(.295+.39*G(e.x*1.42+e.z*.66)+.29*Pn(e.z*2.7-e.x*.74)+.31*G(e.x*.62-e.z*.89)+.11*In(0,e.nz-e.nx*.4),0,1)}function Hn(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c}=e.jade?Bn:zn,l=Math.ceil(t.length/n),u=-1;for(let n=0;n<=l;n++){let d=t.at(n/l*t.length),f=d.s,p=Vn(d),m=.096+.061*p+.047*G(f*5)+.011*r(),h=Fn(.91*(d.y-d.floor),.148+.044*G(f*12.7)+.077*G(f*4.4)+r()*.064),g=o.clone().lerp(a,.44-.33*p).multiplyScalar(.82+.26*r()),_=s.clone().lerp(c,p*p*.61).multiplyScalar(.66+.26*r()),v=e.push(H(d,-.12-r()*.062,-.01),g);if(e.push(H(d,.013+.052*G(f*4.1),.009+p*.013+.019*G(f*4.85)),_),e.push(H(d,m,-.022-r()*.042),g),e.push(H(d,m+.014,-h*.83),g.multiplyScalar(.55)),e.push(H(d,.004,-h),i),n>0)for(let t=0;t<4;t++)e.quad(u+t,v+t,v+t+1,u+t+1);u=v}}function Un(e,t,n,r,i,a,o,s){let c=i.clone().multiplyScalar(.73),l=e.push(t.clone().sub(i),a),u=e.push(t.clone().add(i),a),d=e.push(n.clone().sub(c),o),f=e.push(n.clone().add(c),o),p=e.push(r,s);e.quad(l,u,f,d),e.tri(d,f,p)}function Wn(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c,tip:l}=e.jade?Bn:zn,u=Vn(t),d=G(t.x*3.47-t.z*2.35+.7*Pn(t.x*5.2+t.z*6.4)),f=.5+.5*Pn(t.z*5.91+t.x*5.19+1.15*G(t.z*5.6-t.x*1.83)),p=u**1.5,m=.24+.76*f,h=.108+.043*m+.044*u+.026*n(),g=G(5.9*t.s+2.7*d+1.6*f),_=G(21.3*t.s+2.8*g),v=.057*g+.027*_,y=(.64+.47*n())*(.097+.232*m+.061*u),b=Fn(.89*(t.y-t.floor),y),x=.128*d-.039-.147*t.nz-.089*t.nx+.117*(n()-.5)+.101*g,S=.029+.06*f+.044*u+.046*(n()-.3)+.014*_,C=(.057+n()*.039)*(.96+.17*u+.06*_),w=a.clone().lerp(o,.28+.44*u),T=s.clone().lerp(l,p*(e.jade?.61:.67)).multiplyScalar(.67+.34*n()+.114*u),E=w.clone().lerp(s,.7).multiplyScalar(.76+n()*.25),D=w.clone().lerp(T,.15+.31*p),O=i.clone().lerp(w,.33+.19*u),k=(n,r,i,a,o)=>{let s=e.push(H(t,n,r-C*.15,i-a),o);return e.push(H(t,n+C*.17,r+.008,i+a),o.clone().multiplyScalar(.88+.21*u)),s},A=k(-.146-n()*.24,-.018,-x*.22,C*.84,E);k(-.006+v,S,.16*x+.027*_,C,T),k(h+.052+.41*v,-b*.2,x*.55+.035*_,C*.69,D),e.push(H(t,h+.071+.046*G(t.s*16),-b,x+.046*g),O),e.quad(A,A+1,A+3,A+2),e.quad(A+2,A+3,A+5,A+4),e.tri(A+4,A+5,A+6);let j=.41+.24*d+.25*(n()-.5)+.29*g,M=Pn(j),N=-G(j),P=.14+.36*p+.14*n(),F=(r,i,a)=>{let s=H(t,-r,-.014),l=P*(.65+.54*n())*i,d=(.032+n()*.033)*i,f=.095*_+.076*g,m=s.clone().add(new Rn(l*(M*.45-N*f),S*.67,l*(N*.45+M*f))),h=s.clone().add(new Rn(M*l,.041+u*.128*n(),N*l)),v=o.clone().lerp(c,p*.79).multiplyScalar(.81+.3*n());Un(e,s,m,h,new Rn(-N*d,a*d,M*d),E,v.lerp(T,.56),T)};F(.12+.22*n(),1,.35),n()<.94*r*p&&F(.21+.51*n(),.82,.21);let I=.5+.5*G(t.s*27.4+t.x*11-t.z*7),L=T.clone().lerp(l,.104+.17*I);for(let n of[-1,1]){if(n===1?I>.78*r:I<1-.61*r)continue;let i=(.72+.35*I)*n,a=new Rn(-t.nz*C*.29,.009,t.nx*C*.29),o=.52+.43*I+.235*i,s=w.clone().lerp(T,.11+.27*I);Un(e,H(t,-.036+v,S*1.12,.032*i),H(t,h+.078+.4*v,-.064*b,x*.48+.055*i+.036*_),H(t,h+.122+.033*i,-b*o,x*1.07+.082*i+.05*g),a,L,T.clone().lerp(D,.24),s)}if(f>.48){let r=new Rn(-t.nz*C*.45,.032,t.nx*C*.45);Un(e,H(t,.042+v,S*1.14,.018),H(t,h+.107,-.109*b,x*.49+.024*_),H(t,h+.143,-b*(.45+.56*n()),x*1.21+.085*d+.025*g),r,T,D,w.clone().lerp(i,.19))}}function Gn(e,t,n,r){let i=H(t,.074,-.039),a=V(e.jade?`#aff063`:`#c6d637`),o=V(e.jade?`#489437`:`#79a52a`),s=V(e.jade?`#204f25`:`#304418`);for(let c=0;c<5;c++){let l=(c-2)*.49+n()*.11-.04,u=r*(1.03-.42*l*l)*(.73+.49*n()),d=Math.sin(l*1.32),f=new Rn(t.nx,0,t.nz),p=new Rn(-t.nz,0,t.nx),m=f.clone().multiplyScalar(.65-.2*Math.abs(l)).addScaledVector(p,d*.83),h=p.clone().multiplyScalar(.93).addScaledVector(f,-d).normalize(),g=e=>i.clone().addScaledVector(m,u*(e+.36*G(e*Math.PI))).addScaledVector(p,l*u*e*e*.31).add(new Rn(.047*e*e,u*(.59*e-1.42*e*e),0)),_=s.clone().lerp(o,.38+.32*n()),v=-1,y=-1;for(let t=0;t<=10;t++){let r=.9*(t/10)**.8,i=g(r),c=.017*u*(1-r*.79),l=e.push(i.clone().addScaledVector(h,-c),_),d=e.push(i.clone().addScaledVector(h,c),_);if(t&&e.quad(v,l,d,y),v=l,y=d,!(t<1||t===10))for(let t of[-1,1]){let i=g(r+(t>0?.022:0)),c=(.028+.175*G((r+.1)*2.83))*(1-.22*r)*u,l=g(r+.104).addScaledVector(h,c*t),d=g(r+.064).addScaledVector(h,c*.67*t);d.y+=c*.22,l.y-=c*.069,d.addScaledVector(f,c*.28),l.addScaledVector(f,c*.18);let p=o.clone().lerp(a,.06+.71*n()).multiplyScalar((1-.56*r)*(.75+.17*t)),m=g(r+.052).sub(g(r)).normalize().multiplyScalar(u*(.062+.016*r)),v=e.push(i.clone().addScaledVector(m,-.42),s);e.push(d.clone().sub(m),p.clone().multiplyScalar(.52)),e.push(l,p.clone().multiplyScalar(.64)),e.push(d.clone().add(m),p.clone().multiplyScalar(.62)),e.push(i.clone().addScaledVector(m,.7),_),e.push(d.addScaledVector(f,.025*u),p.clone().multiplyScalar(1.38)),e.tri(v,v+1,v+5),e.tri(v+1,v+2,v+5),e.tri(v+2,v+3,v+5),e.tri(v+3,v+4,v+5),e.tri(v+4,v,v+5)}}}}function Kn(e,t,n,r,i,a,o){let{ivy:s,moss:c}=e.jade?Bn:zn,l=V(e.jade?`#817a71`:`#553d3e`),u=V(e.jade?`#235331`:`#344522`),d=V(e.jade?`#ffedcd`:`#ffa261`),f=V(e.jade?`#fffef4`:`#ffa51f`),p=V(e.jade?`#fff5ce`:`#fbd656`);for(let m=.8+3.1*n();m<t.length-.51;m+=(3.1+4*n())/r){let r=t.at(m),h=r.y-r.floor;if(h<.71||r.floor<-.01||r.x<.6||r.z<.6||r.x>47.4||r.z>29.4)continue;let g=a([r.x,r.z],[r.nx,r.nz],r.floor),_=.13*Ln(g/.38,0,1),v=(e,t,n)=>H(r,g+n-_,t-h,e),y=(e,t)=>{let n=v(e,0,t);return n.x>.05&&n.z>.05&&n.x<47.95&&n.z<29.95&&Math.abs(i(n.x*2,n.z*2)/2-r.floor)<.012};if(![-.53,0,.53].every(e=>y(e,.24)&&y(e,.62)))continue;let b=n()<.5?-1:1,x=.106+.081*n();for(let t=0;t<3;t++){let i=t===0?0:t===1?-.22*b:.255*b,a=.3+.066*n(),s=x*(t===0?1:.4+.27*n()),c=v(i,0,a);o(c.x,c.z,r.floor,.165+1.57*s,187);let u=l.clone().lerp(d,.21+n()*.33),f=e.push(v(i-.046,s*1.14,a),u.clone().lerp(d,.44)),p=-1;for(let t=0;t<=6;t++){let n=t*Math.PI/3,r=Pn(n)*s*1.32,o=G(n)*s,c=u.clone().lerp(l,.24+.22*G(n*2)),d=e.push(v(i+r,-.03,a+o),l);e.push(v(i+.78*r-.025,s*(.77+.22*Pn(n*3)),a+.81*o),c),t&&(e.quad(p,d,d+1,p+1),e.tri(f,d+1,p+1)),p=d}}let S=-.19*b,C=v(S,0,.4);o(C.x,C.z,r.floor,.51,154);for(let t=0;t<17;t++){let t=S+.48*(n()-.5),i=(n()-.5)*.51,a=(.11+.22*n())*(1-Math.abs(i)),o=v(t+i*.54,.76*a,.42),l=v(t+i,.97*a,.415+.091*n()),d=new Rn(-r.nz,.29,r.nx).multiplyScalar(.034+n()*.027);Un(e,v(t,-.018,.27),o,l,d,u,s,c.clone().multiplyScalar(.58+n()*.61))}if(n()<.66)for(let t=0;t<3;t++){let i=S+.16*(t-1),a=v(i,.16+.126*n(),.49),o=new Rn(-r.nz,0,r.nx),c=e.push(v(i-.016,-.014,.39),u);e.push(v(i+.016,-.014,.39),u),e.push(a.clone().addScaledVector(o,.011),s),e.push(a.clone().addScaledVector(o,-.011),s),e.quad(c,c+1,c+2,c+3);let l=e.push(a,p),d=new Rn(-r.nx*.75,.67,-r.nz*.75);for(let n=0;n<=10;n++){let r=n*Math.PI*.2+1.7*t,i=n%2?.031:.057,s=a.clone().addScaledVector(o,Pn(r)*i).addScaledVector(d,G(r)*i);s.y+=n%2?0:.012,e.push(s,n%2?f:p),n&&e.tri(l,l+n,l+n+1)}}}}function qn(e,t,n,r){Hn(e,t,.117/r,n);for(let i=.021;i<t.length;i+=(.062+n()*.081)/r)Wn(e,t.at(i),n,r);for(let i=.73+n()*3.8;i<t.length-.41;i+=(6.8+n()*9.1)/r){let a=t.at(i);a.floor<-.97||Fn(a.x,48-a.x,a.z,30-a.z)<1.36||a.y-a.floor<.72||n()>.88*r||Gn(e,a,n,Fn((a.y-a.floor)*.87,.77+n()*.56))}}var{abs:Jn,ceil:Yn,floor:Xn,max:Zn,min:Qn,sqrt:$n,round:er}=Math,K=4,tr=48*K,nr=30*K,rr=tr*nr,{smoothstep:ir}=w,ar=1.65;function or(e,t){return`(1.+vec3(.144,.102,.018)*${e}.r*(.5+.5*dot(${t},vec2(.78,-.62))))
         *(1.-vec3(.51,.42,.27)*${e}.g)`}function sr(){let e=new Uint8Array(rr*4),t=new Uint8Array(e.length);for(let t=0;t<e.length;t+=4)e[t+2]=e[t+3]=128;t.set(e);let n=new se(e,tr,nr,I);n.name=`Whistlepine / pressure and nap`,n.magFilter=n.minFilter=ee,n.needsUpdate=!0;let r=new Uint16Array(rr),i=new Uint8Array(rr),a=0;function o(e){i[e]||(i[e]=1,r[a++]=e)}function s(){let t=new Uint8Array(e.length),n=new Uint16Array(rr),r=0;function i(){for(;r;){let e=n[--r];t[e*4]=t[e*4+1]=0,o(e)}}function a(e,i,a,s,c,l,u,d,f){if(a<0)return;let p=Zn(0,Xn((e-s-u)*K)),m=Qn(tr,Yn((e+s+u)*K)),h=Zn(0,Xn((i-c-u)*K)),g=Qn(nr,Yn((i+c+u)*K));for(let _=h;_<g;_++)for(let h=p;h<m;h++){let p=_*tr+h,m=p*4;if(y&&Jn(y((h+.5)/K,(_+.5)/K)-a)>.12)continue;let g=(h+.5)/K-e,v=(_+.5)/K-i,b=Jn(g)-s+l,x=Jn(v)-c+l,S=Zn(b,0),C=Zn(x,0),w=$n(S*S+C*C),T=Qn(0,Zn(b,x))+w-l,E=er(255*d*(1-ir(T,-.045,u)));if(E<1||(t[m]||(n[r++]=p,o(p)),t[m+1]=Zn(t[m+1],er(f*(1-ir(T,-.23,.29)))),E<=t[m]))continue;t[m]=E;let D=Qn(1,E/136)*127/Zn(.01,w);t[m+2]=128+er((g<0?-S:S)*D),t[m+3]=128+er((v<0?-C:C)*D)}}return{bytes:t,clear:i,stamp:a}}let c=s(),l=s(),u=s(),d=s(),f=[c,l,u,d],p=new Uint16Array(rr),m=new Float32Array(rr),h=new Uint8Array(e.length),g=0;function _(){let o=!1;for(;a;){let n=r[--a],s=n*4;i[n]=0;let c=0,l=0,u=128,d=128;for(let{bytes:e}of f)l=Zn(l,e[s+1]),e[s]>c&&(c=e[s],u=e[s+2],d=e[s+3]);(c!==t[s]||u!==t[s+2]||d!==t[s+3]||l!==e[s+1])&&(o=!0,e[s+1]=t[s+1]=l,t[s]=c,t[s+2]=u,t[s+3]=d,c<e[s]?(m[n]||(p[g++]=n),m[n]=ar,h[s]=e[s],h[s+2]=e[s+2],h[s+3]=e[s+3]):(e[s]=c,e[s+2]=u,e[s+3]=d,m[n]&&(m[n]=-1)))}o&&(n.needsUpdate=!0)}function v(r){if(!g||r<=0)return;let i=!1;for(let n=g-1;n>=0;n--){let a=p[n],o=a*4,s=m[a]=Zn(0,m[a]-r);s||(p[n]=p[--g]);let c=s/ar,l=c*c*(2-c);for(let n=o;n<=o+3;n++)if(n!==o+1){let r=er(t[n]+(h[n]-t[n])*l);e[n]!==r&&(e[n]=r,i=!0)}}i&&(n.needsUpdate=!0)}let y,b=(e,t)=>y?.(Qn(47.999,Zn(0,e)),Qn(29.999,Zn(0,t)))??0,x=[];function S(e){x=e,c.clear();for(let{kind:e,at:[t,n]}of x){let[r,i]=ye(e)??[.75,.75];c.stamp(t,n,b(t,n),r/2,i/2,.2,.53,1,247)}_()}let C=[],w=0,T=!1;function E(e){let t=!1,n=0,r=0;for(let i of e){if(i.motion?.phase===`jump`)continue;if(i.motion&&i.motion.lift>.03){r++;continue}let e=er(i.x*K/2)+er(i.z*K/2)*(tr+1);C[n]!==e&&(C[n]=e,t=!0),n++}if(r!==w&&(w=r,T=!0),t||n!==C.length){C.length=n,u.clear();for(let e of C){let t=e%(tr+1)/K,n=Xn(e/(tr+1))/K;u.stamp(t,n,b(t,n),.465,.465,.17,.51,1,242)}_()}}let D=!1,O=!1,k={bind(e){y=e,S(x),v(1/0)},begin:l.clear,prop(e,t,n,r,i){let a=r*.51;l.stamp(e,t,n,a,a,a,Qn(.51,.28+.16*a),Qn(1,i/178),0)},end:_,step(e,t,n,r){D||=(d.clear(),!0);let i=.125+.075*r;d.stamp(e/2,t/2,n/2,i,i,i,.31+.12*r,.84+.16*r,31+29*r)}};function A(){d.clear(),O=D=!1,T=w>0,_(),v(1/0)}let j=e=>e>0||T?k.step:void 0;function M(e,t=!1){return(e>0||T)&&(D||O)&&(D||d.clear(),O=D,D=!1,_()),T=!1,v(t?1/0:e),g>0}return{texture:n,pins:S,occupy:E,advance:M,sole:k,sampleFeet:j,reset:A}}var cr=`
  uniform sampler2D flood;
  uniform float floodTime;
  const vec2 uBox=vec2(${xe.w}.,${xe.d}.);
  const vec2 uTexel=1./(uBox*2.);
  #define uField flood
  #define uTime floodTime
  ${ke}
  ${De}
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
`,{max:lr,min:ur,sin:q,cos:dr,floor:fr}=Math,pr=class{roots=[];shapes=[];phases=[];bounds=new ne;plant(e,t,n,r,i,a,o,s){this.roots.push(e,t,n,r),this.shapes.push(i,a,o,s);let c=1.12*e-.37*n+.66*q(n*1.67+e*.69),l=1.87*c+n*1.72;this.phases.push(q(c)*32767,dr(c)*32767,q(l)*32767,dr(l)*32767);let{min:u,max:d}=this.bounds;u.set(ur(u.x,e),ur(u.y,t),ur(u.z,n)),d.set(lr(d.x,e),lr(d.y,t),lr(d.z,n))}batch(e,t,n){let r=new c;r.setIndex(e.idx),r.setAttribute(`position`,new M(e.pos,3)),r.setAttribute(`color`,new M(e.colour,3)),r.setAttribute(`normal`,new M(e.normals,3)),r.setAttribute(`tier`,new v(e.tiers,1)),r.setAttribute(`foot`,new M(e.feet,2)),r.setAttribute(`gustPhase`,new i(new Int16Array(this.phases),4,!0)),r.instanceCount=this.roots.length/4,r.setAttribute(`tuft`,new i(new Float32Array(this.roots),4)),r.setAttribute(`sweep`,new i(new Float32Array(this.shapes),4)),r.boundingBox=this.bounds.expandByScalar(1.3),r.boundingSphere=r.boundingBox.getBoundingSphere(new m);let a=new g(r,t);return a.name=n,a.receiveShadow=!0,a.raycast=()=>{},a}},mr=class{pos=[];colour=[];normals=[];idx=[];tier=0;tiers=[];feet=[];footX=0;footZ=0;point(e,t,n,r,i,a){return this.feet.push(this.footX,this.footZ),this.tiers.push(this.tier),this.pos.push(e,t,n),this.colour.push(r,i,a),this.normals.push(-.05*r,1,.08*(i-.5)*r),this.pos.length/3-1}leaf(e,t,n,r,i,a,o,s){this.footX=e,this.footZ=t;let c=this.point(e,-.055,t-r*.79,0,0,o);this.point(e+.14*n,.12*i,t+r*.9,.1,1,o),s&&(this.point(e+.34*n,.68*i,t+.29*a-r*.94,.48,0,o),this.point(e+.43*n,.76*i,t+.33*a+r*.84,.58,1,o),this.idx.push(c,c+1,c+2,c+2,c+1,c+3));let l=this.point(e+n,i,t+a,1,.58,o);this.idx.push(l-2,l-1,l)}};function hr(){let e=new mr,t=B(230167);for(let[n,r]of[[0,6,9,15],[3,12,5,10],[8,14,1,7],[2,4,11,13]].entries()){e.tier=n;for(let n of r){let r=fr(n/4),i=(n%4-1.5+.7*(t()-.5))*.46-.23,a=(r-1.5+.73*(t()-.5))*.46;e.leaf(i,a,.72+.55*t(),.072+.038*t(),.68+.46*t(),(t()-.5)*.27,.1+.81*t(),n===0||n===10)}}return e}function gr(){let e=new mr;function t(t,n,r,i,a){let o=e=>({x:t+r*e*(.24+.76*e),y:i*(1.75*e-.75*e*e)-.014,z:n+a*e}),s=-1;for(let t=0;t<=10;t++){let n=t*.1,r=o(n),i=.016-.009*n,a=e.point(r.x-i,r.y+i*.3,r.z,n,.24,2);if(e.point(r.x+i*.62,r.y-i*.6,r.z-i,n,.54,2),e.point(r.x+i*.62,r.y-i*.6,r.z+i,n,.9,2),s>=0)for(let t=0;t<3;t++){let n=(t+1)%3;e.idx.push(s+t,s+n,a+t,a+t,s+n,a+n)}if(s=a,t<7)continue;let c=t%2==0?1:-1,l=t===10?.84:1,u=c*l*(t===10?.033:.113),d=(t,i,a,o)=>e.point(r.x+t*l,r.y+i*l,r.z+u*a,n,o,3),f=d(0,0,0,.4);d(.084,.024,.72,.26),d(.108,.06,.48,1),d(.12,.022,.13,.73),d(.209,.025,.97,.61),e.idx.push(f,f+1,f+2,f,f+2,f+3,f+1,f+4,f+2,f+2,f+4,f+3)}}t(-.18,-.086,.81,.98,-.161),t(.014,.103,.9,.72,.122);for(let t=0;t<7;t++)e.leaf((t%3-1)*.14,(t-3)*.06,.54+.21*q(t*4.4),.04,.42+.14*dr(t*2),.12*q(t),.72,!0);return e}function _r(e,t,n){let r=new pr,i=new pr;for(let a=0;a<75;a++)for(let o=0;o<112;o++){let s=a*112+o,c=Math.imul(s+66,0x9e3779b1),l=B(Math.imul(c^c>>>16,569420461)),u=(o+.5+.38*(l()-.5))*48/112,d=(a+.5+.38*(l()-.5))*30/75,f=e(u*2,d*2);if(f<=0||f/2%.75!=0||t(u*2,d*2)!==`shelf`)continue;let p=f/2,m=(n,r)=>n>=0&&n<48&&r>=0&&r<30&&e(n*2,r*2)===f&&t(n*2,r*2)===`shelf`,h=e=>m(u-e,d-e)&&m(u+e,d-e)&&m(u-e,d+e)&&m(u+e,d+e);if(!h(.21))continue;let g=.42*q(.74*u+.4*d)+.27*dr(1.59*d-.5*u)+.38*dr(.65*d-.52*u),_=.5+.24*q(.67*u+.84*d+2*g)+.26*dr(1.44*d-.57*u),v=.5+.5*q(3.2*(d+.4*u+g)+.56*q(1.8*u-d)),y=.49*_+.51*v,b=(.045+.038*y)*(.9+.2*l()),x=-.36+.245*g+.2*(l()-.5)+.07*q(u*2.7+d),S=(.91+.18*l())*(l()<.5?1:-1),C=h(.54)?.216+.021*y:h(.37)?.164:.099,w=dr(x),T=q(x);r.plant(u,p,d,b,C*w,C*T,S,y*.83+.17*l());let E=fr(a/8)*14+fr(o/8),D=Math.imul(E+141,0x7183bba3)>>>0;if(o%8!=1+D%6||a%8!=1+(D>>>8)%6||!h(.44)||h(1.62)&&l()>.135)continue;let O=.4+.23*l(),k=.47+.27*l(),A=u+O*1.27*w,j=d+O*1.27*T;m(A,j)&&m(A+.34*T,j-.34*w)&&m(A-.34*T,j+.34*w)&&(i.plant(u,p,d,k,O*w,O*T,S,.35+.65*l()),n(u,d,p,.33,82))}return{lawn:r,oats:i}}function vr(e,t){let n=t.matrixWorld.elements,r=e.matrixWorld.elements,i=t.projectionMatrix.elements,a=Math.abs(i[0]*r[0]);if(i[15]===1)return a;let o=Math.abs(n[13]-r[13]);return a*Math.abs(n[9])/lr(.01,o)}var yr=`
  vec2 fieldSize=vec2(48.,30.);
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
  contactLight=${or(`pad`,`push`)};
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
`,br=`
  #include <project_vertex>
  // Use the vertex already projected by Three, not a second MVP product.
  float span=projectionMatrix[0][0]*length(modelMatrix[0].xyz)*length(sweep.xy)/max(gl_Position.w,.1);
  // Judge the pair of seedheads by their husks rather than their
  // much longer stems, or they look like lit pixels in the wide shot.
  fidelity=smoothstep(.003,.020,span*(tuft.w>.3 ? .49 : 1.))*clip*detail;
`;function xr(e,t){return`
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
`}function Sr(e,t,n=!1,r=rn(n)){let i=sr();i.pins(e.pins);let a={value:0},o={value:null},s={value:0},c=new L({roughness:.92,side:2,vertexColors:!0}),l={value:new x},u={value:new C},d={value:4};c.name=`Whistlepine / velvet sward`+(n?` / jade`:``),c.customProgramCacheKey=()=>c.name,c.onBeforeCompile=e=>{Object.assign(e.uniforms,{air:l,crosswind:u,pileLevel:d,flood:o,floodTime:s,pads:{value:i.texture},finishMask:{value:t},groundPigment:{value:en()}});let a=`varying vec3 here; varying vec4 fiber; varying float fidelity; varying vec3 contactLight; varying float rootY;
`;e.vertexShader=a+cr+`attribute vec4 tuft, sweep, gustPhase; attribute float tier; uniform vec4 air; uniform vec2 crosswind;
attribute vec2 foot; uniform float pileLevel; uniform sampler2D pads;
`+e.vertexShader.replace(`#include <begin_vertex>`,yr).replace(`#include <project_vertex>`,br),e.fragmentShader=a+`uniform sampler2D finishMask, groundPigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,xr(n,r)).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),Lt(e,!0)};function f(e,t,n){let{lawn:r,oats:i}=_r(e,t,n);if(!r.roots.length)return;let o=r.batch(hr(),c,c.name),s=NaN;function f(e,t,n){let r=a.value;r!==s&&(l.value.set(.66*dr(1.95*r),-.66*q(1.95*r),.34*dr(3.2*r),-.34*q(3.2*r)),u.value.set(.073*dr(.8*r),.073*q(.8*r)),s=r);let i=vr(o,n),c=d.value=1+w.clamp((i-.043)/.019,0,3);o.geometry.setDrawRange(0,c<=1?18:c<=2?36:c<=3?48:60)}if(o.onBeforeRender=f,i.roots.length){let e=i.batch(gr(),c,`Whistlepine / seedheads`);e.onBeforeRender=f,o.add(e)}return o}return{plant:f,clock:a,flood:o,floodTime:s,footprint:i.texture,occupy:i.occupy,pins:i.pins,advance:i.advance,sole:i.sole,sampleFeet:i.sampleFeet,reset:i.reset,dispose:()=>{c.dispose(),i.texture.dispose()}}}var{cos:Cr,sin:wr,round:Tr,max:Er,min:Dr,PI:Or}=Math,kr={arch:[-5.49,5.49].map(e=>[e,0,1.24,1.3,.09]),aqueduct:[-8.34,-2.78,2.78,8.34].map(e=>[e,0,1.05,1.25,.09]),column:[[0,0,1.58,1.36,.1]],crescent:[[-2.67,0,1.46,1.38,.1],[.96,.44,.77,.71,.67],[-.24,.12,.52,.56,.47]],seawall:[[-.045,0,4.135,1.09,.1],[4.13,.32,.6,.77,.58]],turf:[[0,0,1.97,1.425,.14]],rock:[[-.48,-.22,1.16,.94,.87],[.88,.37,.9,.72,.68],[-1.34,.66,.48,.5,.46]],tree:[[0,0,.4,.4,.4],[-.65,.14,.53,.51,.5],[.68,.1,.414,.43,.4]],bush:[[-.65,-.26,.53,.4,.39],[.12,.39,.35,.3,.3]],buoy:[[-.33,0,.71,.68,.67],[.61,.12,.51,.51,.5]]},Ar={Base:[0,0,2.625,2.625,.092],"Evac pylon":[0,0,1.45,1.05,.06],pylon:[0,0,1.025*.84,1.025*.84,.026],turret:[0,0,.8645,.8645,.023]},jr=.32,Mr=.4,Nr=12;function Pr(e){let t=[],n=[],r=[],i=[],a=[];function o(e,i,a,o,s){t.push(e,i,a),r.push(0,1,0),n.push(o,s,0)}for(let[e,n,r,s,c,l]of[[-.083,.036,.51,.019,-.026,.24],[-.061,.014,.66,.022,-.003,.79],[-.031,.019,.88,.025,.022,.62],[.003,.008,1.1,.023,.024,.94],[.036,.021,.89,.028,.044,.48],[.077,.047,.55,.018,.051,.37]]){let u=t.length/3,d=.089-.034*l;o(e-s*.46,-.013,d,0,l),o(e+s*.54,-.007,d+.005,0,l),o(e+.21*c-s*.81,.52*r,.016+.54*n,.5,l-.18),o(e+.27*c+s*.78,.6*r,.02+.59*n,.56,l+.1),o(e+c,r,n,1,l),a.push(u,u+1,u+4),i.push(u,u+1,u+2,u+2,u+1,u+3,u+2,u+3,u+4)}let l=new c;l.setIndex([...a,...i]),l.setDrawRange(a.length,i.length),l.setAttribute(`position`,new M(t,3)),l.setAttribute(`color`,new M(n,3)),l.setAttribute(`normal`,new M(r,3));let u=new d(new Float32Array(Nr*e),Nr);return u.setUsage(y),l.setAttribute(`bunch`,new le(u,4,0)),l.setAttribute(`comb`,new le(u,4,4)),l.setAttribute(`age`,new le(u,4,8)),l.instanceCount=0,l.boundingBox=new ne(new s,new s(48,8,30)),l.boundingSphere=l.boundingBox.getBoundingSphere(new m),{g:l,data:u,wide:a.length,near:i.length}}var Fr=`
  vec2 normalOut=comb.xy;
  vec2 along=vec2(-normalOut.y,normalOut.x);
  float tip=color.r;
  float t=clamp((seatTime-age.x)/${jr},0.,1.);
  float spring=t*(1.-t);
  float contact=age.y<0.?1.:1.-smoothstep(0.,${Mr},seatTime-age.y);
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
`;function Ir(e,t,n,r,i){let a=new L({roughness:.92,side:2,vertexColors:!0});return a.name=`Whistlepine / gathered velvet`+(r?` / jade`:``),a.customProgramCacheKey=()=>a.name,a.onBeforeCompile=a=>{Object.assign(a.uniforms,{breeze:e.clock,flood:e.flood,floodTime:e.floodTime,seatTime:i,finishMask:{value:t},groundPigment:{value:en()},pads:{value:e.footprint}}),a.vertexShader=`varying vec3 here; varying vec2 fleece; varying float rootY;
`+cr+`
      attribute vec4 bunch, comb, age;
      uniform float seatTime, breeze;
    `+a.vertexShader.replace(`#include <begin_vertex>`,Fr),a.fragmentShader=`varying vec3 here; varying vec2 fleece; varying float rootY;

      uniform sampler2D finishMask, groundPigment, pads;
    `+a.fragmentShader.replace(`#include <color_fragment>`,`
      vec2 p=here.xz;
      ${n}
      vec2 uvPad=p/vec2(48.,30.);
      vec4 pressure=texture2D(pads,uvPad);
      vec2 napDir=(pressure.ba*255.-128.)/127.;
      float raised=smoothstep(.03,.93,fleece.x);
      vec3 turf=diffuseColor.rgb*${or(`pressure`,`napDir`)};
      turf*=1.+raised*(.38*(fleece.y-.58)-.19);
      turf=mix(turf,${r?`vec3(.42,.82,.16)`:`vec3(.46,.69,.047)`},raised*(.12+.31*fleece.y));
      diffuseColor.rgb=turf;
    `).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),Lt(a,!0)},a}function Lr(e,t,n,r,i,a,o,s){let c=e(r*2,i*2)/2,l=[];if(c<=0||r<0||i<0||r>=48||i>=30)return l;let u=Cr(a),d=wr(a),f=(n,r)=>n>=0&&n<48&&r>=0&&r<30&&t(n*2,r*2)===`shelf`&&e(n*2,r*2)===c*2,p=B(Math.imul(Tr(r*311),40777)^Tr(i*1293));for(let[e,t,a,m,h]of n){let n=r+(e*u+t*d)*o,g=i+(t*u-e*d)*o,_=(a-h)*o,v=(m-h)*o,y=h*o,b=y*Or*.5;for(let e=0;e<4;e++){let t=[1,0,-1,0][e],r=[0,1,0,-1][e],i=e%2?_:v,a=e%2?v:_,o=2*i+b;if(o<.01)continue;let m=Er(1,Tr(o/.176)),h=o/m;for(let e=0;e<m;e++){let o=h*(e+.37+.26*p()),m=Er(0,o-2*i)/y,_=t*Cr(m)-r*wr(m),v=r*Cr(m)+t*wr(m),b=Dr(o,2*i)-i,x=a*t-b*r+_*y,S=a*r+b*t+v*y,C=n+x*u+S*d,w=g+S*u-x*d,T=_*u+v*d,E=v*u-_*d,D=p()*Or*2,O=.79+.35*p(),k=(p()-.5)*.088+.058*(-E-.36*T),A=.36+.56*(.5+.24*wr(C*8.92+w*5.7)+.26*wr(w*9.7-C*11.3))+.29*p(),j=s*A*(1+.3*(1.3-A));f(C,w)&&f(C+.16*T,w+.16*E)&&f(C+.14*T-.14*E,w+.14*E+.14*T)&&f(C+.14*T+.14*E,w+.14*E-.14*T)&&l.push(C,c,w,j,T,E,Dr(1.13,h/.18)*(.84+.32*p()),k,0,-1,D,O)}}}return l}function Rr(e,t,n,r,i,a,o){let s={value:0},c=Ir(e,n,o,a,s),l=Pr(512),u=!1,d=1/0,f=0,p=!0,m=new g(l.g,c);m.name=c.name,m.receiveShadow=!0,m.visible=!1,m.raycast=()=>{},m.onBeforeRender=(e,t,n)=>{let{g:r,wide:i,near:a}=l;vr(m,n)<.055?r.setDrawRange(0,i):r.setDrawRange(i,a)};let h=new Map,_=new Map,v=new Map,y=[v,h,_];function b(e,t){let n=new Set,a=s.value;t((t,o,s,c,l,d,m)=>{if(!o)return;n.add(t);let h=e.get(t);if(h&&h.until<0)return;let g=h?.sites??Lr(r,i,o,s,c,l,d,m);e.set(t,{sites:g,since:p?a-jr:a,until:-1}),p||(f=a+jr),u=!0});for(let[t,r]of e)r.until<0&&!n.has(t)&&(p?e.delete(t):(r.until=a,d=Dr(d,a+Mr)),u=!0)}function x(t){e.pins(t),b(h,e=>{for(let{kind:n,at:[r,i]}of t)(n===`Base`||n===`Evac pylon`)&&e(n+`:`+r+`:`+i,[Ar[n]],r,i,0,.5,n===`Base`?.174:.127)})}function S(e){b(_,t=>{for(let{kind:n,at:[r,i],yaw:a,lift:o,scale:s}of e)!kr[n]||o>.035*s||o<-.22*s||t([n,r,i,a,s].join(`:`),kr[n],r,i,a*Or/180,s/2,Dr(.175,.145*s))})}let C=[];function w(t){e.occupy(t);let n=0,r=!1;for(let e of t){if(e.kind===`hq`||e.motion&&(e.motion.phase===`jump`||e.motion.lift>.03))continue;let t=(e.x+96*e.z)*2+Number(e.kind===`turret`||e.kind===`water`);C[n]!==t&&(C[n]=t,r=!0),n++}(r||n!==C.length)&&(C.length=n,b(v,e=>{for(let t of C){let n=Math.floor(t/2),r=t%2?`turret`:`pylon`;e(String(t),[Ar[r]],n%96/2,Math.floor(n/96)/2,0,.5,r===`turret`?.118:.133)}}))}function T(){let e=0;for(let t of y)for(let n of t.values())e+=n.sites.length/Nr;e>l.data.count&&(l.g.dispose(),l=Pr(2**Math.ceil(Math.log2(e))),m.geometry=l.g);let{g:t,data:n}=l,r=0;for(let e of y)for(let t of e.values()){n.array.set(t.sites,r);for(let e=r;e<r+t.sites.length;e+=Nr)n.array[e+8]=t.since,n.array[e+9]=t.until;r+=t.sites.length}m.visible=e>0,t.instanceCount=e,n.clearUpdateRanges(),r&&(n.addUpdateRange(0,r),n.needsUpdate=!0),u=!1}function E(e,t=!1){if(t||d<=e){d=1/0;for(let n of y)for(let[r,i]of n)i.until>=0?t||e>=i.until+Mr?(n.delete(r),u=!0):d=Dr(d,i.until+Mr):t&&i.since>e-jr&&(i.since=e-jr,u=!0);t&&(f=0)}u&&T()}function D(t,n=!1){let r=e.advance(t,n),i=s.value+=Er(0,t);return p=n||t<=0,E(i,p&&u||n&&(f>0||d<1/0)),r||f>i||d<1/0}return x(t),{...e,mesh:m,pins:x,place:S,occupy:w,advance:D,reset:()=>{e.reset(),E(s.value,!0)},dispose:()=>{c.dispose(),e.dispose()}}}var{hypot:zr,ceil:Br,min:Vr,max:Hr}=Math,Ur=()=>0;function Wr(e,t,n,r){let i=ge(n),a=[],o=0;function s(){a.length>1&&r.push({rim:new gn(a),tier:n}),a=[]}for(let n=1;n<t.length;n++){let r=t[n-1],c=t[n],l=_e(r,c);if(l<1e-5)continue;let u=(c[1]-r[1])/l,d=(r[0]-c[0])/l,f=Br(l/.14);for(let t=0;t<f;t++){let[n,p]=Ce(r,c,(t+.5)/f),m=n+.043*u,h=p+.043*d,g=m<0||m>48||h<0||h>30?-1.35:e(m*2,h*2)/2,_=e=>{let[t,n]=Ce(r,c,e/f);return{x:t,z:n,nx:u,nz:d,y:i,floor:g,s:o+l*e/f}},v=a.at(-1);if(v&&(v.nx*u+v.nz*d<.83||Math.abs(v.floor-g)>.39)&&s(),i-g<.19)s();else{if(!a.length)a.push(_(t));else if(v){let e=zr(v.nx+u,v.nz+d);v.nx=(v.nx+u)/e,v.nz=(v.nz+d)/e}a.push(_(t+1))}}o+=l}s()}function Gr(e,t,n,r){let i=V(`#ffedc8`),a=V(n.jade?`#9b7955`:`#954f38`),o=V(n.jade?`#e7c696`:`#e99b67`),c=V(`#fff9dc`).multiplyScalar(1.16);for(let l of[`left`,`right`]){let u=l===`left`?`right`:`left`,d=[0];for(let e=1;e<t.length;e++){let n=_e(t[e-1][l],t[e][l]);d.push(d[e-1]+n)}let f=d.at(-1);if(f<1e-4)continue;let p=f/Hr(1,Math.round(f/1.44)),m=[],h=-1,g=()=>{m.length>1&&r.push({rim:new gn(m),tier:0,road:!0}),m=[]};for(let r=0;r<t.length;r++){let _=t[r],v=_[l],y=_[u],b=_e(v,y);if(b<.001){g(),h=-1;continue}let[x,S]=v,C=(x-y[0])/b,T=(S-y[1])/b,E=ge(fe(e,[x+C*.04,S+T*.04]));_.y-E>.12?m.push({s:d[r],x,z:S,nx:C,nz:T,y:_.y,floor:E}):g();let D=t[r-1]??_,O=d[r-1]??0,k=e=>{let t=(e-O)/(d[r]-O||1),m=Ce(D[l],v,t),g=Ce(D[u],y,t),x=D.y+(_.y-D.y)*t,S=(t,r,i)=>{let[a,o]=Ce(m,g,t);return n.push(new s(a,x+r,o),i,e,t*b)},C=Vr(e,f-e),T=w.smoothstep(C,0,.62),E=Math.abs(e-p*Math.round(e/p)),k=1-w.smoothstep(E,.005,Vr(.032,.19*p)),A=.006+T*Vr(.146,.039*b)*(1-.26*k),j=.973+.044*Math.sin(37*Math.floor(e/p)),M=i.clone().multiplyScalar(j).lerp(a,.63*k),N=c.clone().lerp(o,.79*k),P=o.clone().multiplyScalar(l===`right`?.93:.75).lerp(a,.58*k),F=S(.031,.002,a);if(S(.035,A*.8,P),S(.043,A*.972,N),S(.048,A,M),S(.082,A,M),S(.09,A*.955,N),S(.096,A*.78,P),S(.099,.002,a),h>=0)for(let e=0;e<7;e++)n.quad(h+e,F+e,F+e+1,h+e+1);h=F};for(let e=Math.max(1,Math.floor(O/p));e*p<d[r]+.032&&e*p<f-.001;e++){let t=Vr(.032,p*.19);for(let n of[e*p-t,e*p,e*p+t])n>O+1e-4&&n<d[r]-1e-4&&k(n)}(!r||d[r]>O+1e-4)&&k(d[r])}g()}}function Kr(e,t,n=ve(e).quarryShelf,r=!1){let i=e.stamps.some(e=>e.flare),a=i?ve(e,!1,!1).quarryHeight:t,o=i?be(e):void 0,{tex:s,contact:c,shadeProps:l,floorAt:u}=tn(t),d=rn(r),f=Rr(Sr(e,s,r,d),e.pins,s,t,n,r,d);return f.sole.bind(u),{key:r?`orchard-jade-v1`:`whistlepine-v4`,mask:s,pigment:en(),footprint:f.footprint,turf:f,shadeProps:e=>{f.sole.begin(),l(e,f.sole.prop),f.sole.end(),f.place(e)},paint:d+`
      vec4 pressure=texture2D(footprint,p/vec2(48.,30.));
      // A soft change of sheen, not a second shadow. It remains readable
      // when the individual blades recede at the strategy camera distance.
      if(here.y>.01){
        vec2 napDir=(pressure.ba*255.-128.)/127.;
        diffuseColor.rgb *= ${or(`pressure`,`napDir`)};
      } else diffuseColor.rgb *= 1.-vec3(.51,.42,.27)*pressure.g;
    `,walls:an(!1,r),road:an(!0,r),laneUV:!0,detail(i,s){let l=new j,u=new hn(!0,r),d=new hn(!1,r);l.name=(r?`Orchard Jade`:`Whistlepine`)+` / contour relief`;let p=[];for(let{tier:e,polygons:t}of i)if(!(e<=0))for(let n of t)for(let t of n)Wr(a,t,e,p);for(let t of s)Gr(e,t,u,p);let m=Hr(.12,Vr(1,370/(p.reduce((e,t)=>e+t.rim.length,0)||1)));for(let{rim:e,tier:n,road:r}of p){let i=e.path[0],a=Math.round(i.x*18223+i.z*52089+n*78897),s=o&&!r?(e,t,r)=>o(e,t,n,r):Ur;if(jn(u,e,s,B(a),r?void 0:{heightAt:t,contact:c}),!r){if(qn(d,e,B(a+2297),m),o)for(let t=.08;t<e.length;t+=.18){let n=e.at(t);if(n.floor<-.01)continue;let r=s([n.x,n.z],[n.nx,n.nz],n.floor);r>.03&&c(n.x+n.nx*r,n.z+n.nz*r,n.floor,.57,Vr(111,r*131))}Kn(d,e,B(a+5327),m,t,s,c)}}u.count&&l.add(u.mesh()),d.count&&l.add(d.mesh());let h=f.plant(t,n,c);return h&&(h.add(f.mesh),l.add(h)),l}}}var qr=()=>new s(-.62,1.15,.5).normalize();function Jr(e){return e?9889005:0xb9c9ed}function Yr(e,t=!1,r=!1){let i=new n,a=new f;e.add(i,i.target,a);function o(e,t=!1){let n=e&&t;i.color.setHex(n?0xfff6df:e?0xffefc6:0xfff1dc),i.intensity=n?2.48:e?2.8:2.6,i.shadow.radius=e?1.75:1,a.color.setHex(n?0xb7e6ff:e?0xb8c8ff:0xcfe6ff),a.groundColor.setHex(n?0xa2c8a9:e?0xf0bc9d:8363850),a.intensity=n?1.37:e?1.42:.7}return o(t,r),{sun:i,setWhistlepine:o}}var Xr=-1.05,Zr=-80,Qr=-104,$r=256,ei=208,ti=8,ni=$r*ti,ri=1664,ii=3,ai=4,oi=10.625;function si(e,t=Xr){let n=new Uint8Array(ni*ri).fill(255);function r(e,t){let r=(e.x-Zr)*ti-.5,i=(e.z-Qr)*ti-.5,a=(t.x-e.x)*ti,o=(t.z-e.z)*ti,s=Math.ceil(Math.max(Math.abs(a),Math.abs(o))/3);if(!s)return;let c=1/(a*a+o*o);for(let e=0;e<=s;e++){let t=Math.round(r+e/s*a),l=Math.round(i+e/s*o);for(let e=Math.max(1,l-3);e<=Math.min(1662,l+3);e++)for(let s=Math.max(1,t-3);s<=Math.min(2046,t+3);s++){let t=Math.max(0,Math.min(1,((s-r)*a+(e-i)*o)*c)),l=s-r-a*t,u=e-i-o*t,d=e*ni+s;n[d]=Math.min(n[d],Math.round(Math.sqrt(l*l+u*u)*ii))}}}let i=new s,a=new s,o=new s,c=new s,l=new s;function u(e,n){let{index:s,attributes:{position:u}}=e.geometry;if(!u)return;let d=s?.count??u.count;for(let e=0;e+2<d;e+=3){i.fromBufferAttribute(u,s?s.getX(e):e).applyMatrix4(n),a.fromBufferAttribute(u,s?s.getX(e+1):e+1).applyMatrix4(n),o.fromBufferAttribute(u,s?s.getX(e+2):e+2).applyMatrix4(n);let d=i.y>=t,f=a.y>=t,p=o.y>=t;if(d===f&&f===p)continue;let m=d===f?o:d===p?a:i,h=m===i?a:i,g=m===o?a:o;c.lerpVectors(m,h,(t-m.y)/(h.y-m.y)),l.lerpVectors(m,g,(t-m.y)/(g.y-m.y)),r(c,l)}}function d(e,t){if(!e.visible)return;let n=new T;if(e.matrixAutoUpdate?n.compose(e.position,e.quaternion,e.scale):n.copy(e.matrix),n.premultiply(t),e instanceof _){let t=new T;for(let r=0;r<e.count;r++)e.getMatrixAt(r,t),u(e,t.premultiply(n))}else e instanceof g&&u(e,n);for(let t of e.children)d(t,n)}for(let t of e)d(t,new T);for(let e of[1,-1]){let t=e*ni;for(let r=e===1?1:1662;r>=1&&r<1663;r+=e)for(let i=e===1?1:2046;i>=1&&i<2047;i+=e){let a=r*ni+i;n[a]=Math.min(n[a],n[a-e]+ii,n[a-t]+ii,n[a-t-1]+ai,n[a-t+1]+ai)}}let f=new se(n,ni,ri,ae);return f.name=`Tidecut · cliff waterline`,f.minFilter=f.magFilter=ee,f.needsUpdate=!0,{texture:f,rect:new x(Zr,Qr,$r,ei)}}function ci(){return new oe({name:`Tidecut · mineral wash`,fog:!0,uniforms:ue.clone(A.fog),vertexShader:`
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
    `})}var{sin:J,cos:li,PI:ui}=Math,{lerp:di,smoothstep:fi}=w,pi=ui*2,mi=-2.8,hi=(e,t)=>Math.sign(e)*Math.abs(e)**+t,gi={x:8.5,y:9,z:-10,width:7.5},_i=class{xyz=[];bed=[];tris=[];add(e,t,n,r,i=!1){let a=this.xyz.length/3;for(let o=0;o<e;o++)for(let e=0;e<t;e++){let[s,c,l,u,d,f]=r(o,e*pi/t);if(this.xyz.push(s,c,l),this.bed.push(u,d,n,f),!o)continue;let p=a+(o-1)*t+e,m=a+(o-1)*t+(e+1)%t;i?this.tris.push(p,m,p+t,m,m+t,p+t):this.tris.push(p,p+t,m,m,p+t,m+t)}if(!i){let n=a+(e-1)*t;for(let e=1;e<t-1;e++)this.tris.push(n,n+e+1,n+e)}}mesh(e,t){let n=new R;n.setAttribute(`position`,new M(this.xyz,3)),n.setAttribute(`bed`,new M(this.bed,4)),n.setIndex(this.tris),n.computeVertexNormals(),n.computeBoundingSphere();let r=new g(n,t);return r.name=e,r}},vi=[[8,-3,21.2,-3,-14.1,3.8],[9,2.5,21.5,.4,-14,3.6],[11,6.7,23.8,4,-13.6,3.5],[15,10.2,26.4,7.3,-13.2,3.7],[19,12.6,29.5,9.7,-12.9,3.5],[24,15.1,33.2,11.9,-12.4,3.4],[31,17.5,37,13.3,-12.1,3.1],[39,19.5,41,13.9,-11.4,3],[45,19.6,45,13.3,-11.1,2.95],[50,18.3,48,11.8,-10.9,3.1],[53,15.7,50,9.5,-11,3.3],[55,11.7,51,6.4,-12.1,3.2],[55,6.8,50,3.1,-13.4,3.1],[56,1.8,48,-.6,-14.1,3.35],[58,-3,45,-3,-14.4,3.9]],yi=[[90,-3,96,-3,-17,2.5],[90.5,1.9,96,.1,-17,2.4],[92,4.9,97,3.1,-17,2.3],[95,6.4,98,4.4,-16.5,2.1],[99,7.9,100,4.9,-16,1.9],[103,9.1,102,4.2,-16,1.8],[105,8.5,103,3.1,-16.2,1.95],[106,4,104,.5,-16.6,2.05],[108,-3,104,-3,-17.2,2.35]];function bi(e,t,n,r){let i=(t.length-1)*4,a=t===vi,o=a?36:24,c=e=>new O(t.map(t=>new s(t[e],t[e+1],t[4]))).getPoints(i),l=c(0),u=c(2);e.add(i+1,o,n,(e,n)=>{let o=e/i,s=Math.min(t.length-2,Math.floor(e/4)),c=di(t[s][5],t[s+1][5],e/4-s),d=.5+.5*hi(li(n),.84),f=hi(J(n),.81),p=.45*J(o*27+f*1.6)+.29*J(11*o-2*n)+.26*J(47*o+n),m=.29*p+.14*li(o*23-4*n),{x:h,y:g,z:_}=u[e].clone().lerp(l[e],d),v=fi(o,.145,.255)*(1-fi(o,.68,.81)),y=.142+.046*p-.203*Math.exp(-((o-.41)**2)/.0048),b=d-1+y-(1-v)*.5,x=fi(b,-.042,.016),S=.27*x-.09*Math.exp(-((b+.054)**2)*450),C=.97*d+.126*li(11*o-2.7*d)+.056*p+.063*f+.046*J(33*o+3*d),w=.765+.235*fi(d,.09,.43)-.17*Math.exp(-((b+.039)**2)*700),T=a?Math.max(0,g-4):0,E=r?h*r.span+r.east:h,D=g+m+x*.21-.35*T,O=_+(c+m+S)*f-.15*(1-d)-.53*T;return[E+m,r?(D-Xr)*r.rise+Xr:D,O+(r?.forward??0)*T,C,b,w*(a?Si(E,g,_,void 0,r?.cliffs):1)]},!0)}var xi=[[-1,1.14],[.02,1.07],[.18,1.01],[.3,.99],[.53,.968],[.61,.96],[.76,.901],[.85,.87],[.89,.873],[.925,.925],[.964,.904],[1,.821],[1.035,.63],[1.054,.31],[1.057,.07]];function Si(e,t,n,r,i=Ti){let a=0;for(let o of i){if(o===r||t>=o[4])continue;let i=(e-o[0])/o[2],s=(n-o[1])/o[3],c=1-fi(i*i+s*s,.69,1.58);a=Math.max(a,c*fi(o[4]-t,0,3.4))}return 1-.225*a}function Ci(e,t,n=Ti){let[r,i,a,o,s,c,l,u=0,d=`grass`]=t,f=r*.63+i*.93,p=Math.min(1,a/3,o/3),m=li(c),h=J(c),g=d===`grass`,_=p<.8?12:u>.3?20:32,v=g?xi:[[-1,1.24],[.03,1.01],[.42,.85],[.79,.65],[.96,.43],[1,.09]];e.add(v.length,_,u,(e,c)=>{let[p,_]=v[e],y=.08*J(3*c+f)+.038*J(5*c+f*2+p*.65)+.021*J(7*c-1.6*p),b=.022*J(8*c+f)*J(9*p+f),x=g&&s<5?.3:0,S=_*(1+y+b)*(1-x*Math.max(0,p)),C=a*S*hi(li(c),.83),w=o*S*hi(J(c),.83),T=C/a,E=.5*J(5*c+f)+.3*J(7*c-f)+.2*li(11*c),D=.102*J(c*2+p*1.5+f)-.04*J(c*4+p*2),O=fi(p,.72,1.04),k=p+p*(T*l+.053*J(3*c+f)*_+(1-O)*D-O*_*.027*E),A=(g?1-.22*Math.exp(-((p-.865)**2)*470):1)+.033*E,j=g?p-.918+.032*E:d===`pebble`?3:-1,M=r+C*m-w*h+.045*a*p*J(f),N=e===0?mi:-1.05+(s+1.05)*k,P=i+C*h+w*m+.06*o*p*li(f);return[M,N,P,p+.124*T+.094*J(2*c+f+p*1.5)+.025*E,j,A*(u>.2?1:Si(M,N,P,t,n))]})}function wi(e,t){let{x:n,y:r,z:i,width:a}=t,o=a/2+.24,s=r-.15,c=[[mi,.8,1.06],[1,.07,1.04],[s-.5,-.35,1],[s-.15,-.32,1],[s,-.35,.97],[s,-.63,.93]];e.add(c.length,16,0,(e,t)=>{let[r,a,l]=c[e],u=hi(li(t),.12),d=hi(J(t),.12);return[n+u*o*l,r,i+a+(d-1)*9*.5,r/s-.1,-1,.86]})}var Ti=[[-5.65,-17.75,9.33,8.35,12.3,.12,-.05],[1.52,-14.4,3.26,5.85,9.54,-.07,-.06],[14.9,-15.1,2.8,6,10.2,.09,-.06],[5,-25.5,17,7.3,15.2,.12,-.16],[-15.6,-13.9,11.7,10.3,17,.14,-.29],[-13.65,-2.6,6.45,10.6,9.5,-.17,-.27],[-18.3,9,10.4,13.1,12.9,-.08,.02],[-17.2,20.2,8.4,11.5,9.25,.25,-.086],[-27.5,4.2,11.5,24.5,18.7,-.18,.12],[-20.5,28.2,8.6,8.4,4.75,.29,-.16],[57.9,-15.9,3.3,3.9,5.1,-.2,-.25,.04],[51.96,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[55.4,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[58.9,-13.6,2,2.1,1.6,-.2,-.2,.05,`stone`]],Ei=[[79,-17.5,3.15,2.85,2.45,.19,-.24,.32],[81.1,-17.1,1.91,2.11,1.25,-.15,-.13,.32,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[35.3,-27.1,3.48,2.93,1.84,.15,.13,.41],[59,-37,6.1,4.1,3.1,.02,-.21,.43],[87,-37,2.9,3.25,2.4,.1,-.11,.48],[20.4,-31,9.6,6.8,6,-.19,-.22,.39],[-19,-34,24,16,21,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]];function Di(e){let t=[[mi,1.06],[-1.05,1],[-.93,.958],[-.74,.905],[-.51,.844],[-.15,.713],[.42,.51],[.72,.34],[.86,.09]];e.add(t.length,80,0,(e,n)=>{let[r,i]=t[e],a=55+29*J(n);return[-27+(14.36+1.08*li((a-42)*.38)+9.5*fi(a,59,80))*hi(li(n),.54)*i,r,55+(a-55)*i,1-i,2,1]})}var Oi=[[-24,68.9,10.7,8.1,3.76,.18,-.15],[-9.9,43,1.16,1.18,-.19,.31,.16,0,`pebble`],[-8.35,48.6,2.19,1.65,.43,.6,-.21,0,`pebble`],[-8.23,53.3,1.14,.91,-.36,-.23,.04,0,`pebble`],[-10.19,55.8,.74,.56,-.58,.54,-.27,0,`pebble`],[-7.74,61.1,1.66,1.3,.06,.62,.18,0,`pebble`]];function ki(e=ci(),t){let n=new j;n.name=`Tidecut coast`;let r=t?.lip??gi;n.userData.tidecutLip={...r};let i=new _i;bi(i,vi,0,t),n.add(i.mesh(`Great arch`,e));let a=new _i;wi(a,r);let o=t?.cliffs??Ti;for(let e of o)Ci(a,e,o);n.add(a.mesh(`Cascade cliffs`,e));let s=new _i;bi(s,yi,.36);for(let e of t?.islands??Ei)Ci(s,e,o);n.add(s.mesh(`Distant arcades`,e));let c=new _i;Di(c);for(let e of Oi)Ci(c,e,o);return n.add(c.mesh(`Golden strand`,e)),n}function Ai(e){for(let t of e){let e;if(t.traverse(t=>{let n=t.userData.tidecutLip;n&&!e&&[n.x,n.z,n.y,n.width].every(Number.isFinite)&&n.width>0&&n.y>-1.05&&(e=n)}),e)return e}return null}function ji(e){let t=new O([[-.02,-8.75],[.06,-3],[.08,-.8],[.02,-.05],[-.15,.45],[-.55,.7],[-1.4,.95],[-4,1.2],[-7,1.35],[-10.65,1.55]].map(([t,n])=>new s(e.x,e.y+t*(e.y-Xr+.6)/10.65,e.z+n))),n=[],r=[],i=[];for(let a=0;a<=54;a++){let o=a/54,s=t.getPointAt(o),c=t.getTangentAt(o);for(let t=0;t<=42;t++){let l=t/42*2-1,u=l*(e.width/2+.05+.14*o+.25*o**6+.07*Math.cos(o*10)),d=.082*Math.cos(13*l+o*3)+.038*Math.sin(29*l-o*4)-.078*l*l-.51*l**20;if(n.push(s.x+u,s.y+d*c.z,s.z-d*c.y),r.push(t/42,o),a&&t){let e=a*43+t,n=e-42-2;i.push(n,e-1,e,n,e,n+1)}}}let a=new R;return a.setAttribute(`position`,new M(n,3)),a.setAttribute(`uv`,new M(r,2)),a.setIndex(i),a}var Mi=`
#include <fog_pars_vertex>
uniform float clock;
varying vec2 vUV;
void main(){
  vUV = uv;
  vec3 p = position;
  // A tiny flutter, not a flapping ribbon; pin the current to its ledge.
  float s = smoothstep(.40,.58,uv.y);
  p.z += s * (.051*sin(uv.x*22. - uv.y*14. + clock*4.) + .037*sin(uv.x*31. + uv.y*27. - clock*7.));
  p.x += s * .068*sin(uv.y*13. + uv.x*7. - clock*3.1);
  vec4 mvPosition = modelViewMatrix * vec4(p,1.);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Ni=`
#include <fog_pars_fragment>
uniform float clock;
uniform sampler2D ink;
varying vec2 vUV;
void main(){
  float v = vUV.y;
  // Compression of this coordinate as the stream falls stretches and
  // accelerates the individual white ribbons through the lower curtain.
  float run = 1.6*v - .70*v*v;
  float x = vUV.x + .010*sin(28.*vUV.x - 6.*v + clock*1.3) + .005*sin(14.*vUV.x + 19.*v - clock*4.);
  vec3 broad = texture2D(ink,vec2(.55*x,run*.28-clock*.074)).rgb;
  vec3 streaks = texture2D(ink,vec2(x*2.,run*.76-clock*.215)).rgb;
  float flow = .52*broad.r + .27*broad.b + .21*streaks.r;
  float edge = smoothstep(.425,.505,abs(vUV.x-.5));
  float ridge = abs(v-.435 + .068*(broad.g-.5)+.028*(streaks.b-.5));
  float crest = (1.-smoothstep(.004,.056,ridge)) * (.34+.73*streaks.r);
  float foot = smoothstep(.77,1.,v+.12*(broad.r-.5));
  float thin = smoothstep(.62,.81,streaks.r*.78+streaks.b*.22);
  float thick = smoothstep(.57,.74,flow);
  // Long, broken specular threads give the bright sheet its sense of speed.
  float ridgeA = sin(x*119. + 2.8*sin(x*17.) + .42*sin(16.*v-clock*2.7));
  float ridgeB = sin(x*63. + 1.4*cos(x*23.) - .39*sin(13.*v-clock*3.));
  float filament = smoothstep(.68,.994,ridgeA)*smoothstep(.24,.76,streaks.g) +
    .84*smoothstep(.72,.987,ridgeB)*smoothstep(.28,.65,broad.g);
  float froth = clamp(.11*thin + .28*thick + .44*filament + (.25+.39*broad.g)*edge + .43*crest + .52*foot
    + .72*smoothstep(.70,.89,streaks.g) * smoothstep(.36,.65,broad.g),0.,1.);
  vec3 clear = mix(vec3(.012,.33,.41),vec3(.082,.83,.88),smoothstep(.19,.75,flow));
  clear *= .88 + .13*cos(x*9.-v*4.) + .12*smoothstep(.4,.6,v);
  clear += vec3(.024,.068,.071)*smoothstep(.11,.36,v);
  gl_FragColor = vec4(mix(clear,vec3(1.08,1.28,1.34),froth),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function Pi(e,t,n){let r=new oe({fog:!0,uniforms:{...ue.clone(A.fog),clock:e},vertexShader:`
      #include <fog_pars_vertex>
      uniform float clock;
      attribute vec4 beat;
      varying vec3 tint;
      void main(){
        float phase = fract(clock * beat.y + beat.x);
        float arc = 4.*phase*(1.-phase);
        float drop = step(1.,beat.z);
        vec3 p = position;
        float crest = sin(6.283*phase);
        float whorl = sin(4.*p.x+3.*p.y+5.*p.z+6.283*phase);
        p *= mix(1.+.14*crest+.125*whorl,.38+.66*arc,drop);
        p = (instanceMatrix * vec4(p,1.)).xyz;
        p.y += mix(.22*crest,arc*beat.z,drop);
        p.xz += vec2(beat.w,1.21) * phase * drop;
        p.z += .14*(1.-drop)*cos(6.283*phase);
        vec4 mvPosition = modelViewMatrix * vec4(p,1.);
        gl_Position = projectionMatrix * mvPosition;
        float light = smoothstep(-.25,.84,dot(normal,vec3(-.54,.8,.18)) + .11*whorl);
        tint = mix(vec3(.17,.57,.83),vec3(1.11,1.17,1.20),.80*light+.20*drop);
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec3 tint;
      void main(){
        gl_FragColor=vec4(tint,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`}),a=new N(1,12,8),o=new _(a,r,62),s=new i(new Float32Array(248),4),c=new T,l=e=>w.euclideanModulo(Math.sin(e*83.03+16)*11487,1);for(let e=0;e<62;e++){let t=e>=34,r=e>=12&&!t,i=t?l(e+80):r?(e-12)/21:e/11,a=t?.045+.064*l(e):r?.22+.42*l(e):.56+.59*l(e),u=(i-.5)*(n+1.52)+.36*(l(e+8)-.5);c.makeScale(a,a*(t?1.32:r?.66:1.03),a*.88),c.setPosition(u,t?-.18:(r?.03:.19)+.43*l(e+70),(r?.72:.05)+l(e+40)*.66),o.setMatrixAt(e,c),s.setXYZW(e,l(e+2),(t?.89:.44)+.35*l(e+1),t?1.2+1.55*l(e+7):0,u*.28)}return a.setAttribute(`beat`,s),o.name=`Tidecut · tumbling spray`,o.position.set(t.x,Xr,t.y),o.computeBoundingSphere(),o.boundingSphere.radius+=3,o}function Fi(e,t,n){let r=Ai(n);if(!r)return null;let i=new C(r.x,r.z+1.55),a=new g(ji(r),new oe({fog:!0,side:2,uniforms:{...ue.clone(A.fog),clock:e,ink:t},vertexShader:Mi,fragmentShader:Ni}));return a.name=`Tidecut · arcade falls`,{curtain:a,spray:Pi(e,i,r.width),pool:i}}function Ii(){let e=new Uint8Array(262144),t=12341,n=e=>e*e*(3-2*e);for(let r=0;r<3;r++){let i=16<<r,a=Uint8Array.from({length:i*i},()=>(t=Math.imul(t,1664525)+0x3c6ef35f|0,t>>>24));for(let t=0;t<256;t++){let o=t*i/256,s=Math.floor(o)*i,c=(s+i)%(i*i),l=n(o-Math.floor(o));for(let o=0;o<256;o++){let u=o*i/256,d=Math.floor(u),f=(d+1)%i,p=n(u-d),m=a[s+d]*(1-p)+a[s+f]*p,h=a[c+d]*(1-p)+a[c+f]*p;e[(t*256+o)*4+r]=Math.round(m*(1-l)+h*l)}}}let r=new se(e,256,256);return r.name=`Tidecut · ripples`,r.wrapS=r.wrapT=ce,r.minFilter=u,r.magFilter=ee,r.generateMipmaps=r.needsUpdate=!0,r}var Li=`
#include <fog_pars_vertex>
varying vec2 p;
varying vec2 eye;
void main(){
  p = position.xz;
  eye = cameraPosition.xz - (modelMatrix * vec4(position,1.)).xz;
  vec4 mvPosition = modelViewMatrix * vec4(position,1.);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Ri=`
#include <fog_pars_fragment>
uniform float clock;
uniform sampler2D ink;
uniform sampler2D coastline;
uniform vec4 bounds;
uniform vec2 impact;
uniform float span;
varying vec2 p;
varying vec2 eye;

float shore(vec2 at) {
  return texture2D(coastline, (at - bounds.xy) / bounds.zw).r * span;
}
float line(float d, float halfWidth, float aa) {
  return 1. - smoothstep(halfWidth, halfWidth + aa, abs(d));
}
void main() {
  // Long lazy shapes painted across a faster, narrow wind ripple.
  vec3 swell = texture2D(ink, p * vec2(.0038,.0055) + clock * vec2(.0013,-.0017)).rgb;
  vec2 q = p + (swell.gb-.5)*vec2(1.7,1.10) + .12*sin(p.yx*1.6 + clock*.45);
  vec3 strokes = texture2D(ink, q * vec2(.010,.033) + clock * vec2(-.0038,.0066)).rgb;
  vec3 ripples = texture2D(ink, (q + .22*strokes.rg) * vec2(.027,.098) - clock*vec2(.007,.017)).rgb;
  float roll = .61*swell.r + .39*swell.g;
  float chop = dot(strokes-.5,vec3(.48,.27,.25)) + dot(ripples-.5,vec3(.30,.16,.12));
  float d = shore(p);
  float aa = max(.032, fwidth(d)*.8);

  // The sheltered south-west shelf is the only broad sand flat. At the
  // exposed rock edges the water turns turquoise and then deep teal again.
  float cove = 1.-smoothstep(.42,1.03,length((p-vec2(-20.,55.))/vec2(21.,29.)) + (roll-.5)*.24);
  float beach = 1.-smoothstep(-12.2,-7.2,p.x + .7*chop + .76*sin(p.y*.51));
  float sand = cove * beach * (1.-smoothstep(0.,4.8,d + chop*.72 + (swell.b-.5)*.8));
  float stones = cove * (1.-beach);
  float shallows = 1.-smoothstep(2.4,9.8,d + (roll-.5)*3.2 + 1.4*chop);
  float offshore = smoothstep(9.,75.,length(max(abs(p-vec2(48.,30.))-vec2(48.,30.),vec2(0.))) + (roll-.5)*13.);
  vec3 water = mix(vec3(.006,.327,.437),vec3(.013,.286,.546),offshore);
  water = mix(water, vec3(.019,.71,.504), .70*shallows);
  #ifdef ORCHARD_WATER
  // Green reflected light below limestone without grading the white surf.
  water *= vec3(.84,1.08,.82);
  #endif
  water = mix(water, vec3(.081,.793,.568), cove*.81);
  water = mix(water, vec3(.93,.801,.324), pow(sand,.76));
  water *= 1. + .22*(roll-.5) + .19*chop;

  // View-relative, softly broken reflection under the cliffs. Reflected
  // openings are driven by the very same waterline as the foam.
  vec2 view = eye/max(length(eye),.01);
  float waviness = chop*1.63 + (ripples.r-.5)*.45;
  float reflected = shore(p - view*(2.35 + waviness) + .47*(strokes.gb-.5));
  float occlusion = 1.-smoothstep(.05,3.8,d + .48*chop);
  float mirror = (1.-smoothstep(.2,4.7,reflected)) * (1.-smoothstep(2.,6.5,d));
  water *= 1.-(.37*occlusion + .23*mirror)*(1.-.75*cove);
  water += vec3(.17,.089,.059)*mirror*smoothstep(.48,.89,roll + .9*chop);

  // Sparse bright reflections. No caustic web or particle field.
  float sky = .50*strokes.r + .35*swell.b + .15*ripples.g;
  water += vec3(.042,.10,.135) * smoothstep(.49,.85,sky);
  float sun = .49*ripples.r + .29*ripples.g + .22*strokes.g;
  float sheen = smoothstep(.48,.82,strokes.r*.74+strokes.g*.26);
  water += vec3(.11,.18,.21)*sheen*smoothstep(.54,.84,sun);
  float tip = 1.-smoothstep(.04,.44,abs(ripples.b-.54));
  float glint = smoothstep(.68,.884,sun) * smoothstep(.39,.73,swell.b) * (.17+.94*tip);
  water += vec3(1.65,1.83,1.77) * glint;

  // Distinct white contact, a broken outer lace and a quiet receding wave.
  vec3 breakUp = texture2D(ink, p*.071 + clock*vec2(.033,.016)).rgb;
  float surge = .5+.5*sin(clock*1.43 + swell.r*6. + p.x*.38 + p.y*.24);
  float ragged = .42*breakUp.r + .36*breakUp.g + .22*breakUp.b;
  float surf = d + .23*chop + .23*(ragged-.5);
  float contact = 1.-smoothstep(.03,.16+aa+.63*surge*ragged,surf);
  float curl = .18 + .62*surge*(.24+.92*ragged);
  float wash = line(surf - curl,.013+.054*breakUp.r,aa) *
    smoothstep(.31,.82,ragged + .23*chop);
  float thread = line(surf - .68 - .94*surge - .23*strokes.r,.016,aa) *
    smoothstep(.48,.89,strokes.r + chop*.32) * smoothstep(.29,.64,breakUp.r);
  float beads = smoothstep(.62,.85,ripples.b*.60+breakUp.b*.40)*(1.-smoothstep(.30,1.39,surf));
  float foam = contact*(.31+.64*ragged) + .76*wash + .44*thread + .85*beads;
  foam *= 1.-.94*stones;
  water += vec3(.081,.174,.21)*smoothstep(.47,.67,ragged+.1*chop)*(1.-smoothstep(.05,1.1,surf));

  #ifdef TIDECUT_FALL
  // Whitewater under the falling sheet and ripples radiating out of it.
  float hit = length((p-impact)*vec2(.31,1.)) + chop*.42 + .17*(ragged-.5);
  float ring = fract(.74*hit - clock*.49);
  float plume = 1.-smoothstep(.67,2.95,hit+.22*ragged);
  water += vec3(.17,.30,.34)*plume;
  float froth = smoothstep(.44,.78,ragged + .32*chop)*(1.-smoothstep(1.3,2.93,hit));
  foam = max(foam, plume + .71*froth + (.19+.48*chop)*line(ring-.5,.012,.052)*(1.-smoothstep(1.,4.6,hit)));
  #endif
  water = mix(water, vec3(.97,1.09,1.13), clamp(foam,0.,1.));
  gl_FragColor = vec4(water,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function zi(...e){let t=new j;t.name=`Tidecut · sea`;let n={value:0},r={value:Ii()},{texture:i,rect:a}=si(e),o=Fi(n,r,e),s=new g(new ie(1600,1600).rotateX(-Math.PI/2).translate(48,Xr,30),new oe({fog:!0,uniforms:{...ue.clone(A.fog),clock:n,ink:r,bounds:{value:a},coastline:{value:i},impact:{value:o?.pool??new C},span:{value:oi}},defines:o?{TIDECUT_FALL:1}:{},vertexShader:Li,fragmentShader:Ri}));s.name=`Tidecut · sheltered shelf`,s.renderOrder=10;let c=o?[s,o.curtain,o.spray]:[s];for(let e of c)e.raycast=()=>{},t.add(e);return{group:t,surface:s,update(e){n.value=e},dispose(){i.dispose(),r.value.dispose(),o?.spray.dispose();for(let e of c)e.geometry.dispose(),e.material.dispose()}}}var{sin:Bi,cos:Vi,min:Hi,max:Ui,hypot:Wi,PI:Gi}=Math,{lerp:Ki,clamp:qi}=w,Ji=[[0,6,9,20,26,34,37,44,55,60],[0,10,14,21,30,34,44,51,60,64,69,82,88,96],[0,9,14,19,30,33,40,52,60],[0,7,18,23,37,44,48,55,65,68,76,80,89,96]],Yi=[[[8,7.2,2.1],[29,13,2.9],[42,4,1.52],[53,8,2.2]],[[8.9,10,2.36],[19,4.7,1.23],[27,10.45,3.07],[33,4.9,2.15],[48,18.75,3.22],[57.5,7.2,1.07],[71,8.5,2.87],[85,5.6,1.5]],[[5,5,1.51],[16,8,2.28],[34,13,2.68],[51,6,1.61]],[[8,11,2.1],[26,7.3,2.74],[42,4.9,1.53],[57,14,3.19],[70,6,1.46],[82,9,2.42]]],Xi=[[16,45],[14,36.5,65,88.4],[23,47],[16,33,72]];function Zi(e,t,n,r){let i=(e,n)=>new k(t?n:e),a=i(6369090,8416349),o=i(8602713,0xb19982),c=i(0xb75b40,0xd3b697),l=i(0xe17a46,0xf0d8bc),u=i(0xffb978,0xfff2d6),d=i(0xffda90,0xfffaeb),f=i(7832358,4363052),p=i(0xdac547,0x9aca34),m=i(5329186,1925168),h=i(0xffe682,0xfffbed).multiplyScalar(1.47),{w:g,d:_}=xe,v=[[0,0],[0,_],[g,_],[g,0]];for(let[t,i]of Ji.entries()){let[g,_]=v[t],[y,b]=v[(t+1)%4],x=new s(y-g,0,b-_).normalize(),S=new s(-x.z,0,x.x),C=(e,t,n)=>new s(g+x.x*e+S.x*t,n,_+x.z*e+S.z*t),w=S.dot(r),T=x.dot(r),E=B(58614+t*214751),D=E()*Gi*2,O=(t,n,r)=>e.point(t,n,.016,-2-r),k=i.map((e,t)=>t===0||t===i.length-1?0:Hi((e-i[t-1])*.64,1.25+1.57*E()+.54*Bi(e+D))),A=e=>1.06+.38*Bi(.32*e+D)+.27*Bi(.61*e+1.39),j=(e,t)=>C(e,Ki(-.13,A(e),t),-.556-3.98*t-.24*(.52+.47*Bi(.46*e+D))*(1-t));function M(t,n,r,i){let s=t[0],f=t[3],p=(s[0]+f[0]+t[1][0]+t[2][0])*.25,m=(s[1]+f[1]+t[1][1]+t[2][1])*.25,h=E(),g=qi(.65+.45*w+r*.51+.22*(E()-.5),.065,1),_=o.clone().lerp(c,qi(g*1.35,0,1)).lerp(l,g**2).multiplyScalar(.82+.26*E()),v=e=>_.clone().lerp(o,.55*Ui(0,(e-.44)/.56)).lerp(a,.35*Ui(0,1-e*6)),y=.17*(E()-.41),b=(e,t)=>n+.18*t+qi(y*(e-p),-.27,.27),x=O(j(p,m).addScaledVector(S,b(p,m)+.084),v(m),h);for(let n=0;n<4;n++){let[r,s]=t[n],[l,f]=t[(n+1)%4],y=(f-s)*3.98,C=l-r,w=Wi(C,y),D=qi((C*.89-T*y)/w,0,1),k=n===0,A=k?.74+.22*g:D*.54,M=qi(.89+.22*(C-y*T)/w+.12*(E()-.42),.46,1.32),N=k?_.clone().lerp(u,A).multiplyScalar(1.02):o.clone().lerp(c,.34+D*.6),P=w>2.65?[0,.28+.44*E(),1]:[0,1],F=-1;for(let t of P){let n=t===0||t===1,o=Ki(r,l,t),g=Ki(s,f,t),_=.5+.5*Bi(o*26.7+g*7.9+h*3.1),y=(n?.064:.052)+.052*_,C=Ki(o,p,y),w=Ki(g,m,y),T=(n?.154:.035)*(.36+.84*_),E=j(C,w).addScaledVector(S,b(C,w)-T),D=j(o,g),k=D.clone().addScaledVector(S,Ui(.045,b(o,g)-.18-T)),P=O(D,(g===0?c:a).clone().multiplyScalar(.82),h);O(k,N.clone().multiplyScalar(.79+.17*_),h),O(E,N.clone().lerp(d,A*(n?.47:.82)).multiplyScalar(.9+.15*_),h),O(E,v(w).multiplyScalar(M*(n?.93:1.04)).lerp(u,(i?.25:.12)*A),h),F!==-1&&(e.join(F,P,P+1,F+1),e.join(F+1,P+1,P+2,F+2),e.tris.push(x,F+3,P+3)),F=P}}}for(let t=1;t<i.length;t++){let r=i[t-1],o=i[t],s=O(C(r,0,-.55),c,0);O(C(o,0,-.55),c,0),O(C(o,.39,n-1.6),a,0),O(C(r,.39,n-1.6),a,0),e.join(s,s+1,s+2,s+3);let l=e=>[r-e*k[t-1],e],u=e=>[o-e*k[t],e],d=1.04+.48*Bi(D+t*1.62)+.48*E(),f=.56*Bi(r*.47+D)+.18*(E()-.5);if(o-r<4.2||E()<.34)M([l(0),u(0),u(1),l(1)],d,f,!1);else{let e=.29+.42*E(),t=(E()-.32)*.65,n=qi(e+t,.19,.85),r=qi(e-t,.16,.84),i=E()<.72;M([l(0),u(0),u(r),l(n)],d*(i?.53:1),f-.35,!1),M([l(n),u(r),u(1),l(1)],d*(i?1.18:.57),f+.32,!0)}}let N=B(t*93+9158);for(let t=1;t<i.length;t++){let n=i[t-1],r=i[t]-n,a=N(),s=r*(.45+.53*N()),f=n+s*.43+(r-s)*N(),p=.72+N()*1.08,m=N()-.34,h=c.clone().lerp(l,.46+.49*N()),g=0;for(let t of[0,.16,.53,.9,1]){let n=f+(t-.5)*s,r=t===0||t===1,i=p*(r?.18:.75+.22*N()),c=.57+.23*N()+.43*(1-t)*m+(r?.37:0),_=O(C(n+.17,-.05,-.563),h,a);if(O(C(n+.08,i,-c),h.clone().lerp(u,r?.05:.54),a),O(C(n,i+.04,-c-.054),l.clone().lerp(d,r?.07:.66),a),O(C(n-.115,i+.13,-c-.177),h,a),O(C(n-.81,.23,-c-1.04),o,a),g)for(let t=0;t<4;t++)e.join(g+t,_+t,_+t+1,g+t+1);g=_}}function P(t,i,a,s,f,p){let m=E(),h=.79+.23*E(),g=.36*E(),_=f-n>1.3?1.26:.14+.13*E(),v=c.clone().lerp(u,.29),y=u.clone().lerp(l,.64).multiplyScalar(h),b=[[-.78,-.91],[.41,-1],[1,-.38],[.94,.37],[.61,.71],[-.35,1],[-.88,.78],[-1,.35]].map(([e,r])=>{e+=.096*(E()-.5),r+=.14*(E()-.5);let o=Hi(-.57,f+p*e-.23*r+.09*(E()-.5)),c=t+a*.5*e,l=i+s*r;return{cap:C(c,l,o),lip:C(c-a*.012,l+.046*s,o-.084),root:C(c-_,l+g*s,n-.68)}}),x=O(C(t,i,Hi(-.56,f+.11)),y,m);for(let[t,n]of b.entries()){let i=b[(t+1)%b.length],a=i.cap.clone().sub(n.cap).setY(0).normalize(),s=qi(.76+(a.z*r.x-a.x*r.z),.1,1),c=v.clone().lerp(o,1-s).multiplyScalar(h),l=y.clone().lerp(d,s*.86),u=e=>{let t=O(e.root,o.clone().multiplyScalar(.72*h),m);return O(e.lip,c,m),O(e.cap,l,m),O(e.cap,y.clone().multiplyScalar(.9+.19*E()),m),t},f=u(n),p=u(i);e.join(f,p,p+1,f+1),e.join(f+1,p+1,p+2,f+2),e.tris.push(x,f+3,p+3)}}function F(t,r,i){let s=r>14,f=r<6,p=s?4:r>9?3:f?1:2,m=.36+.61*E(),h=s?3.4:f?2.84:2.63+.58*E(),g=0,_=[0];for(let e=1;e<p;e++)_.push((e+.57*(E()-.5))/p);_.push(1);let v=_.map((e,a)=>{let o=s?.45+2.84*e:i*(.72+.41*e)+.55*(E()-.5),c=s?.23:m*.77,l=4*e*(1-e),u=t+r*(e-.5),d=h+(.42+.64*m)*l-(s?1.32:.67)*e+.77*(E()-.5),f=s?.46-.12*e:qi(d-.65-1.07*m,.23,1.2),g=s?.32:1,_=(a>0&&a<p?.91:.58)+.39*E();return{back:C(u+_,f,Hi(-.567,n+o+c)),lip:C(u,d,Hi(-.63,n+o-.27*g)),foot:C(u-1.53*_,d+.64,n-.69)}});for(let t=1;t<=p;t++){let r=v[t-1],i=v[t],f=E(),m=t===1||t===p,h=s?.23:1,_=.84+.26*E(),y=.91+.18*E(),b=l.clone().lerp(u,(s?.84:.46)+.14*E()).multiplyScalar(y),x=c.clone().lerp(l,.27+.58*E()).multiplyScalar(y),C=b.clone().lerp(d,.8),w=x.clone().lerp(o,.66),T=(E()-.33)*.57;for(let[t,s]of[0,.068,.26+.46*E(),.925,1].entries()){let u=s===0||s===1,d=t===2,p=(d?.29:u?-.1:.12)+.13*E(),v=r.lip.clone().lerp(i.lip,s).addScaledVector(S,p+T);v.y=Hi(-.605,v.y+.16*(E()-.51)+(u?-.11:0));let y=r.back.clone().lerp(i.back,s),D=v.clone().addScaledVector(S,.041+.057*E());D.y-=.023+.083*E();let k=r.foot.clone().lerp(i.foot,s).addScaledVector(S,d?.28:u?-.47:.02),A=D.clone().lerp(k,.65+.21*(E()-.5)).addScaledVector(S,.09),j=(u?.65:d?1.15:1.07)*_,M=O(y,b.clone().multiplyScalar(u?.78:.97),f);if(O(y.clone().lerp(v,.47+.26*(E()-.5)).addScaledVector(S,u?0:.081),b.clone().multiplyScalar((u?.95:1.09)*_),f),O(v,b.clone().multiplyScalar(u?.91:1.02),f),O(v,C.clone().multiplyScalar(u?.69:d?1.07:.93),f),O(D,C.clone().lerp(l,.42),f),O(D,x.clone().multiplyScalar(j),f),O(A,x.clone().lerp(w,.37*h).multiplyScalar(j),f),O(k,o,f),t)for(let t of[0,1,3,5,6])e.join(g+t,M+t,M+t+1,g+t+1);if(u){let t=O(y.clone().addScaledVector(S,-1.14).setY(n-.81),a,f),r=w.clone().lerp(l,s===1?.06:.32),i=O(y,r,f);O(v,m?x:c,f),O(D,r,f),O(A,o,f),O(k,o,f);for(let n=0;n<4;n++)e.tris.push(t,i+n,i+n+1)}g=M}}}for(let[e,n,r]of Yi[t])F(e,n,r);for(let r of Xi[t]){let t=2.19+E()*.68,i=2.6+2.7*E();P(r,t,i,1.47,n+.46,.17);for(let e of[-1,1])P(r+e*(.39*i+E()*.42),t+.42+.52*E(),.83+1.24*E(),.41+.36*E(),n+.19+.4*E(),-.16);let a=r===36.5||r===45||r===23||r===72,o=a?1.24:r===65?.84:1;for(let s=0;s<6;s++){let c=r+(E()-.5)*i*.64*o,l=t+.32+.41*E(),u=n+.39,g=(.57+.49*E())*o,_=e.point(C(c,l,u),m,.035,.43);for(let t=0;t<8;t++){let n=t*Gi*.25+E()*.19,r=g*(.67+.55*E()),i=Vi(n)*r,o=Bi(n)*r,s=r*(.54+.73*E())*(a?.54:1),d=f.clone().lerp(p,.16+.71*E()),m=e.point(C(c+i*.48-o*.28,l+o*.48+i*.28,u+s*.54),f,.025,.5);if(e.point(C(c+i*.47+o*.32,l+o*.47-i*.32,u+s*.55),d,.025,.5),e.point(C(c+i,l+o,u+s),d,.025,.5),e.tris.push(_,m,m+1),a){let t=d.clone().lerp(p,.21);e.point(C(c+.78*i-.24*o,l+.78*o+.24*i,u+s*.96),t,.025,.49),e.point(C(c+.78*i+.25*o,l+.78*o-.25*i,u+s*.81),t,.025,.49),e.join(m,m+1,m+4,m+3),e.tris.push(m+3,m+4,m+2)}else e.tris.push(m,m+1,m+2)}if(s%2==0||a&&s===3){let t=e.point(C(c+.068,l,u-.03),f,.028,.4),n=u+(a?1.29:1.55)*g,r=e.point(C(c+.081,l,n),p,.027,.31);e.tris.push(_,t,r);let i=e.point(C(c+.081,l+.012,n-.014),d,.027,.31);for(let t=0;t<10;t++){let r=t*Gi*.2,a=g*(t%2?.089:.181);e.point(C(c+.081+a*Vi(r),l+.75*a*Bi(r),n-.67*a*Bi(r)),h,.027,.31),t&&e.tris.push(i,i+t,i+t+1)}e.tris.push(i,i+10,i+1)}}}t===1&&(P(47.94,3.87,3.58,.81,n+2.18,.32),P(52.4,3.28,5.12,.74,n+.94,.69),P(23.86,3.51,2.47,.73,n+.88,.53),P(61.64,2.83,2.72,.94,n+.47,.21),P(34.15,3.61,1.23,.54,n+.31,.13),P(33.54,3.19,.86,.54,n+.21,.13))}}var{sin:Y,cos:Qi,max:$i,min:ea,PI:ta}=Math,{lerp:na}=w,ra=ta*2,ia=xe.w/2,aa=xe.d/2,oa=-3.8,sa=s,ca=e=>new k(e);function la(e,t){let n=(t,n)=>ca(e?n:t);return{inland:t,sunk:n(9655116,9016977),shadow:n(9191757,0xaa988a),face:n(0xd86b44,0xe6c9aa),cap:n(0xffb275,0xfff5dc),sod:n(0x98983b,6532194),sun:n(0xe0c959,0xadce5b),brush:n(6378542,2578753),bark:n(7422251,7426626),leaf:n(7437857,2261573),leafTip:n(0xb3bc30,7717701),ridge:n(0xa886a4,7386786),haze:n(0xf3c3a2,0xb0e9dd),sky:n(0xb2c6ed,8969462),horizon:n(0xfce1d4,0xe0fff5),deep:n(4286338,556418),shallow:n(9677744,4311472),reflection:n(0xe8a166,0xf5dfb9),foam:n(0xffebcc,0xf0ffff)}}var ua=896,da=class{shadows;shadow(e,t,n,r){let i=this.shadows??=new Uint8Array(ua*ua),a=(e.x+48)*ua/192,o=(e.z+44)*ua/148,s=t*ua/192,c=n*ua/148;for(let e=$i(0,Math.floor(o-c));e<=ea(895,o+c);e++)for(let t=$i(0,Math.floor(a-s));t<=ea(895,a+s);t++){let n=((e-o)/c)**2+((t-a)/s)**2,l=e*ua+t;n<1&&(i[l]=$i(i[l],r*255*(1-n*n)))}}xyz=[];rgb=[];wash=[];tris=[];point(e,t,n,r){return n<.1&&(e.y=ea(e.y,-.54)),this.xyz.push(e.x,e.y,e.z),this.rgb.push(t.r,t.g,t.b),this.wash.push(n,r),this.xyz.length/3-1}join(e,t,n,r){this.tris.push(e,t,n,e,n,r)}close(e,t){for(let n=0;n<t;n++){let r=e+n,i=e+(n+1)%t;this.join(r,i,i+t,r+t)}}geometry(){let e=new R;return e.setAttribute(`position`,new M(this.xyz,3)),e.setAttribute(`color`,new M(this.rgb,3)),e.setAttribute(`uv`,new M(this.wash,2)),e.setIndex(this.tris),e.computeBoundingSphere(),e}};function fa(e,t){let n=new da,r=B(0x927c548f),i=new sa(-.62,1.15,.5).normalize(),a=(e,a,o,s,c,l,u)=>{let d=new sa(-a.z,0,a.x),f=c+l,p=(r()-.18)*o*.81,m=(r()-.42)*l*.4,h=.63+r()*.43;n.shadow(e,o*.83+s*.5,s*1.53,.61);let g=[[-.82,-.81],[.63,-.83],[1,-.38],[.94,.69],[.43,1],[-.65,.91],[-1,.55],[-1,-.42]].map(([e,t])=>[e*(.87+.28*r()),t*(.9+.2*r())]),_=t.cap.clone().multiplyScalar(h),v=n.point(new sa(e.x+a.x*p,f+.035,e.z+a.z*p),_,u,-1);for(let r=0;r<8;r++){let l=g[r],y=g[(r+1)%8],b=a.clone().multiplyScalar((y[1]-l[1])*s).addScaledVector(d,-(y[0]-l[0])*o).normalize(),x=t.shadow.clone().lerp(t.face,.47+.91*b.dot(i)).multiplyScalar(h*(.91+.1*Y(r*3.1+p))),S=(t,r,i,l)=>{let h=e.clone().addScaledVector(a,t[0]*o*i+p*r).addScaledVector(d,t[1]*s*i+s*.45*(1-r));return h.y=na(c,f,r)+m*t[0]*r,n.point(h,l,u,-1)},C=t.shadow.clone().multiplyScalar(.39*h),w=S(l,0,1.04,C),T=S(y,0,1.04,C),E=S(l,.69,.94,x.clone().multiplyScalar(.77)),D=S(y,.69,.94,x),O=x.clone().lerp(_,.55).multiplyScalar(1+.21*b.dot(i)),k=S(l,.925,.8,O),A=S(y,.925,.8,O),j=S(l,1,.63,_.clone().multiplyScalar(.86)),M=S(y,1,.63,_);n.join(w,T,D,E),n.join(E,D,A,k),n.join(k,A,M,j),n.tris.push(j,M,v)}};function o(e,t,i,a,o,s){e.y<1&&t>.3&&n.shadow(e,t*1.42,t*1.04,.45);let c=t<.39?4:a>.38?5:7,l=r()*ra,u=0;for(let[d,f]of[[-.7,.46],[-.13,1],[.51,.79],[.94,.34]]){let p=n.xyz.length/3;for(let u=0;u<c;u++){let p=u*ra/c+l,m=Qi(p),h=Y(p),g=f*t*(.91+.19*r()),_=new sa(e.x+g*m,e.y+i*(d+r()*.13),e.z+g*h*.83),v=$i(0,ea(1,.15+d*.94-m*.24+h*.17));n.point(_,o.clone().lerp(s,v),a,.7)}u&&n.close(u,c),u=p}for(let e=1;e<c-1;e++)n.tris.push(u,u+e,u+e+1)}function s(e,r,a,o){let s=r.clone().sub(e).normalize(),c=s.clone().cross(new sa(0,0,1)).normalize(),l=s.clone().cross(c),u=n.xyz.length/3;for(let s of[e,r])for(let r=0;r<5;r++){let u=c.clone().multiplyScalar(Qi(ra*r/5)).addScaledVector(l,Y(ra*r/5));n.point(s.clone().addScaledVector(u,s===e?a:a*.54),t.bark.clone().multiplyScalar(.85+.6*u.dot(i)),o,0)}n.close(u,5)}function c(i,a,c){let l=e?.6:1.11,u=(e,t,n)=>new sa(i.x+e*a,i.y+t*a,i.z+n*a),d=u(l*.24,1.19,.08),f=u(l*1.52,2.38,.22);s(u(0,-.52,0),d,.37*a,c),s(d,f,.27*a,c);let p=e?.81:.54;n.shadow(i,a*1.17,a*.89,.93),n.shadow(u(1.7,-.5,-1),a*2.7,a*1.94,.76),n.shadow(u(2.86,-.5,-1.7),a*2.4,a*1.45,.65);for(let[e,n,i,m]of[[-1.09,1.86,.42,.98],[1.37,2.06,0,1.18],[.77,2.34,-.89,1.13],[-.72,2.59,-.41,1.36],[.12,2.53,.81,1.07],[.54,3.06,.02,1.24]]){let h=u(e+l*1.44,n+.14*r(),i);s(n<2.1?d:f,h,.15*a,c);let g=t.leaf.clone().lerp(t.leafTip,.19+.62*r());o(h,a*m,a*m*p,c,t.brush,g)}o(u(.25,.23,-.27),a*.92,a*.48,c,t.brush,t.leaf)}if(Zi(n,e,oa,i),!t.inland)return pa(n);let l=t=>{let n=Qi(t),r=Y(t),i=(n**8+r**8)**(-1/8),a=e?.92:0,o=Y(t*5+a)+.6*Qi(t*8-.4)+.43*Y(t*13)+.18*Qi(t*22),s=$i(0,Qi(t*3+1.86))**18,c=$i(0,Qi(t*3+1.86))**170,l=9.4+o*1.42+s*3.1+(e?1.56+1.1*Qi(t*4):0);return{point:(e,a)=>{let o=ea(1,$i(0,e*.055)),s=3.31*Y(t*4+e*.33)*o,u=c*ea(8,$i(0,5.9+.18*e))*$i(0,1-.0049*e*e);return new sa(ia+n*i*(ia+l+e)+s*r,a-u,aa+r*i*(aa+l+e)-s*n)},mouth:s,cliff:1.53+1.18*(.5+.5*Y(t*7+a))+.52*o,crown:1.5+1.4*Qi(t*5+a)+1.2*Y(t*3+1.41)+.68*Y(t*13),sweep:1.35*Y(t*9+1.91)+1.2*Y(t*4+.28),channel:c}},u=0,d=0;for(let e=0;e<=288;e++){let r=ra*e/288,{point:i,mouth:a,cliff:o,crown:s,sweep:c}=l(r),f=oa+o,p=f+2.54+.92*s-1.4*a,m=n.xyz.length/3,h=(e,t,a,o,s=1)=>{let c=i(e,t),l=.83+.11*Y(2*r+.19*e)+.087*Qi(11*r+.7*e)+.059*Y(31*r);n.point(c,a.clone().multiplyScalar(l),o,s)};if(h(-1.22,-5.8,t.sunk,.13,-1),h(-.42,f-.27,t.face,.17,-1),h(.13,f,t.sun,.15),h(1.33,f+.35,t.sun,.14),h(3.49,f+.58+.17*s,t.sod,.18),h(4.44+.25*c,f+.73+.22*s,t.brush,.23),h(4.78+.25*c,p-.48,t.face,.21,-1),h(5.41+.25*c,p,t.cap,.22,-1),h(5.66+.25*c,p+.08,t.sun,.23),h(7.85+.32*c,p+.34,t.sun,.29),h(10.24+.4*c,p+.84+.32*s,t.sod,.35),h(12.51+.7*c,p+.75+.59*s,t.sun,.42),h(15.82+c,p+.61*s,t.sod,.47),h(19.76+c,.78*c-.28*s,t.sod,.53),h(20.37+c,2+.98*c-.28*s,t.face,.54,-1),h(20.94+c,2.52+c-.28*s,t.sun,.54),h(23.12+c,2+s+c,t.sun,.56),h(28.35+c,1.67*c+3,t.sod,.61),h(36,1.23*s+2,t.sun,.67),h(48,4+c,t.sod,.72),h(68,6+s,t.ridge,.87),h(250,11,t.ridge,1),d=n.xyz.length/3-m,e)for(let e=1;e<d;e++)n.join(u+e-1,u+e,m+e,m+e-1);u=m}let f=(e,t)=>{let n=0,i=e*.42;for(let a=0;a<288;a++){let o=a*ra/288,s=ra/288,c=l(o+s).point(0,0).sub(l(o).point(0,0)),u=c.length();for(;i<n+u;){let a=e*(.67+.79*r());t(o+s*(i-n)/u,c.clone().normalize(),a),i+=a}n+=u}};return f(4.3,(e,n,i)=>{let{point:s,cliff:u,crown:d,mouth:f,sweep:p,channel:m}=l(e);if(m>.13)return;let h=oa+u,g=h+2.54+.92*d-1.4*f;if(a(s(-.34,0),n,i*.68,.95+r()*.91,-4.58,u+.85+r()*.38,.15),d>-.13&&r()<.91&&a(s(5.16+p*.25,0),n,i*.67,1.22,h-.4,2.89+.88*d-1.35*f,.24),r()<.47){let e=s(2,h+.46);for(let i=0;i<4;i++)o(e.clone().addScaledVector(n,i*.63),.56+r()*.53,.49+r()*.55,.18,t.brush,t.leafTip)}if(r()<.48)for(let e=0;e<7;e++)o(s(1.42+r()*1.91,h+.48).addScaledVector(n,r()*2.2),.13+r()*.13,.18,.16,t.sod,t.foam);d>.88&&r()<.54&&c(s(7.2+.33*p,g+.19),.82+r()*.65,.22)}),f(e?9.8:12.4,(t,n)=>{let{point:i,cliff:a,crown:o,mouth:s}=l(t);if(s>.58)return;let u=i(2.94,oa+a+.58+.15*o);c(u,.83+r()*.67,.15),r()<(e?.78:.41)&&c(u.clone().addScaledVector(n,3.21),.69+r()*.35,.17)}),f(13.5,(e,i)=>{let{point:a,mouth:c,crown:u,sweep:d}=l(e);if(c>.45)return;let f=a(22.7+d,2+u+d-.19),p=Math.floor(2+r()*3);for(let e=0;e<p;e++){let a=f.clone().addScaledVector(i,1.46*e),c=.62+r()*.58;n.shadow(a,1.94*c,c,.65);let l=a.clone().add(new sa(.58*c,1.39*c,0));s(a.clone().add(new sa(0,-1.62,0)),l,.25*c,.54),o(l,1.42*c,.92*c,.54,t.brush,t.leaf)}}),pa(n)}function pa(e){let t=e.shadows?ua:1,n=new se(e.shadows??new Uint8Array(1),t,t,ae);return n.magFilter=ee,n.generateMipmaps=!!e.shadows,n.minFilter=e.shadows?u:ee,n.needsUpdate=!0,{geometry:e.geometry(),shade:n}}var ma=`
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
}`,ha=`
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
}`,ga=`
varying vec2 site;
void main(){
  site = position.xz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}`,_a=`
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
}`;function va(e,t=!1){let n=la(e,t),r={value:en()},{geometry:i,shade:a}=fa(e,n),o=new g(i,new oe({side:2,uniforms:{ink:r,shade:{value:a},ridge:{value:n.ridge},haze:{value:n.haze},sky:{value:n.sky},horizon:{value:n.horizon}},vertexShader:ma,fragmentShader:ha}));return o.name=t?`Whistlepine / uplands`:`Whistlepine / wave-cut banks`,o.renderOrder=9,o.raycast=()=>{},{banks:o,p:n,ink:r,shade:a}}function ya(e=!1){let t=new j,n={value:0};t.name=e?`Orchard Jade / valley`:`Apricot Daylight / valley`;let{banks:r,p:i,ink:a,shade:o}=va(e,!0),{texture:s,rect:c}=si([r],oa),l=new g(new ie(192,148).rotateX(-ta*.5).translate(ia,oa,aa),new oe({uniforms:{ink:a,clock:n,rect:{value:c},span:{value:oi},line:{value:s},deep:{value:i.deep},shallow:{value:i.shallow},foam:{value:i.foam},reflection:{value:i.reflection}},vertexShader:ga,fragmentShader:_a}));return l.name=`Whistlepine / river`,l.renderOrder=10,l.raycast=()=>{},t.add(r,l),{group:t,update(e){n.value=e},dispose(){t.removeFromParent(),t.clear();for(let e of[r,l])e.geometry.dispose(),e.material.dispose();s.dispose(),o.dispose()}}}function ba(e){return new oe({name:e?`Orchard / chalk headland`:`Apricot / red sandstone headland`,fog:!0,defines:e?{LIMESTONE:1}:{},uniforms:{...ue.clone(A.fog),pigment:{value:en()}},vertexShader:`
      #include <fog_pars_vertex>
      attribute vec4 bed;
      varying vec3 p, axis;
      varying vec4 layer;
      void main() {
        p=position;
        axis=normal;
        layer=bed;
        // Only non-playable tops recede at Studio's shallowest pitch.
        // Leave the actual waterline and the complete spillway pinned.
        vec2 delta=max(abs(p.xz-vec2(48.,30.))-vec2(48.,30.),vec2(0.));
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
        float damp=1.-smoothstep(-.84,.93,p.y+.19*(fleck.g-.5));
        stone=mix(stone,stone*vec3(.42,.49,.59)+vec3(.032,.067,.089),damp);
        moss*=layer.w*(.88+.14*warmth+.37*(silk.r-.5)+.43*(silk.g-.5));
        vec3 face=mix(stone,moss,turf);
        vec3 strand=mix(vec3(.709,.354,.083),vec3(.988,.751,.366),smoothstep(.012,.148,strata));
        strand*=1.+.39*tooth;
        face=mix(face,strand,sand);
        face=mix(face,stone,step(2.5,layer.y));
        face=mix(face,mist,layer.z*.76);
        gl_FragColor=vec4(face,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`})}function xa(e,t){let n=[],r=[],i=[],a=[],o=B(53443),{lerp:c}=w,l=new s,u=new s,d=new s,f=new s;function p(e){let t=u.distanceTo(l),s=Math.floor(t*5.7+o());for(let t=0;t<s;t++){f.lerpVectors(l,u,(t+.17+.66*o())/s);let c=.5+.5*Math.sin(f.x*2.7+f.z*2.1),p=.11+.115*o(),m=-.228+.12*c+.19*o(),h=.156+.14*c+.137*o(),g=.74+.25*o(),_=n.length/3;function v(t,a,o,s){n.push(f.x+t*d.z+o*d.x,f.y+a,f.z-t*d.x+o*d.z),r.push(d.x*.45,.9,d.z*.45),i.push(1,.17,e,s*g)}v(-p,.022,-.042,.87),v(p,.022,-.042,.87),v(m*.42-p*.61,h*.26,.15,1.21),v(m*.42+p*.61,h*.26,.15,1.21),v(m,-h,.256,.61),a.push(_,_+2,_+1,_+1,_+2,_+3,_+2,_+4,_+3)}}for(let t of e.children){if(!(t instanceof g))continue;let e=t.geometry,{position:n,normal:r,bed:i}=e.attributes,a=e.index;for(let e=0;e<a.count;e+=3){let t=a.getX(e),o=i.getZ(t);if(o>.18||i.getY(t)>1.5)continue;let s=0;d.set(0,0,0);for(let t=0;t<3;t++){let o=a.getX(e+t),f=a.getX(e+(t+1)%3);d.x+=r.getX(o),d.z+=r.getZ(o);let p=i.getY(o),m=i.getY(f);if(p<0==m<0)continue;let h=-p/(m-p);(s++===0?l:u).set(c(n.getX(o),n.getX(f),h),c(n.getY(o),n.getY(f),h),c(n.getZ(o),n.getZ(f),h))}s!==2||d.lengthSq()<.04||(d.normalize(),p(o))}}let m=new R;m.setAttribute(`position`,new M(n,3)),m.setAttribute(`normal`,new M(r,3)),m.setAttribute(`bed`,new M(i,4)),m.setIndex(a);let h=new g(m,t);return h.name=`Whistlepine / sea cliff velvet`,h}var Sa={east:29,span:.9,rise:.68,forward:.526,lip:{x:32,y:6.03,z:-13.65,width:7.5},cliffs:[[17.6,-22,9.33,8.35,9.72,.12,-.05],[25,-18.05,3.26,5.85,7.36,-.07,-.06],[38.4,-18.75,2.8,6,7.42,.09,-.06],[28.5,-29.3,17,7.3,12.6,.12,-.16],[3.1,-19.5,11.4,9.5,7.34,-.03,.22],[7.6,-15.1,7.1,4.7,3.4,.15,-.14],[-13.7,-16,11.7,10.3,11.4,.14,-.29],[-15.6,-2.6,6.45,10.6,7.8,-.17,-.27],[-20.3,9,10.4,13.1,9.1,-.08,.02],[-18.8,20.2,8.4,11.5,6.25,.25,-.086],[-27.5,4.2,11.5,24.5,12.7,-.18,.12],[-20.5,28.2,8.6,8.4,3.75,.29,-.16],[81.4,-15.9,3.3,3.9,4.6,-.2,-.25,.04],[75.4,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[78.9,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[82.5,-13.6,2.5,2.1,1.6,-.2,-.2,.05,`stone`],[84.9,-13.1,1.32,1.1,.42,.3,-.24,.05,`stone`],[20.4,-13.4,3.3,2.22,2.25,.28,.42,0,`stone`],[23.9,-14.1,2.56,1.56,1.21,.06,-.25,0,`stone`],[40.7,-10.65,2.59,1.54,1.11,-.26,.24,0,`stone`],[-10.65,3,2.6,4.3,2.76,.18,-.21,0,`stone`],[-11.2,6.3,2.45,2.57,3.41,-.49,-.41,0,`stone`],[-10.2,8.3,1.31,1.63,.65,-.27,-.23,0,`stone`],[-11.4,17.3,2.86,3.51,2.64,.51,.22,0,`stone`],[-9.88,20.6,1.31,2.32,1.48,.45,-.11,0,`stone`]],islands:[[61.4,-15.75,2.76,2.31,1.42,.19,-.24,.29],[63.4,-15.1,1.49,1.41,.63,-.15,-.13,.29,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[91,-26.3,2.9,3.25,2.4,.1,-.11,.38],[82,-35,6.1,4.1,3.1,.02,-.21,.43],[-19,-34,24,16,19,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]]};function Ca(e=!1,t=null){if(t===`valley`)return ya(e);let n=new j,r=new j;n.name=e?`Orchard Jade / coast`:`Apricot Daylight / coast`;let{banks:i,shade:a}=va(e),o=ba(e),s=ki(o,Sa);s.add(xa(s,o));for(let e of s.children)e.raycast=()=>{};r.position.y=oa-Xr,i.position.y=-r.position.y;let c=zi(i,s);return e&&(c.surface.material.defines.ORCHARD_WATER=1),r.add(i,s,c.group),n.add(r),{group:n,update:c.update,dispose(){n.removeFromParent(),n.clear(),i.geometry.dispose(),i.material.dispose(),a.dispose(),o.dispose();for(let e of s.children)e instanceof g&&e.geometry.dispose();c.dispose()}}}var wa=0,Ta=1,Ea=new s,Da=new o,Oa=new F,ka=new s,Aa=new l,ja=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new Fa,this.unassigned=new Fa,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new Pa(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new s;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,Ea)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===wa){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new s,t=new s,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,Da.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){Da.closestPointToPoint(n.point,!0,ka);let e=ka.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,Oa.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(Oa.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(Oa.distanceToPoint(l.point)<0){u.push(Ma.create(o,s,c),Ma.create(l,s,o),Ma.create(l,c,s),Ma.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(Ma.create(o,c,s),Ma.create(l,o,s),Ma.create(l,s,c),Ma.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===wa&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=Ta;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===wa&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=Ma.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},Ma=class e{constructor(){this.normal=new s,this.midpoint=new s,this.area=0,this.constant=0,this.outside=null,this.mark=wa,this.edge=null}static create(t,n,r){let i=new e,a=new Na(t,i),o=new Na(n,i),s=new Na(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return Aa.set(e.point,t.point,n.point),Aa.getNormal(this.normal),Aa.getMidpoint(this.midpoint),this.area=Aa.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},Na=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},Pa=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},Fa=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},Ia=class extends R{constructor(e=[]){super();let t=[],n=[],r=new ja().setFromPoints(e).faces;for(let e=0;e<r.length;e++){let i=r[e],a=i.edge;do{let e=a.head().point;t.push(e.x,e.y,e.z),n.push(i.normal.x,i.normal.y,i.normal.z),a=a.next}while(a!==i.edge)}this.setAttribute(`position`,new M(t,3)),this.setAttribute(`normal`,new M(n,3))}},La=Math.PI*2,Ra=2.47;function za(){let e=[],t=[],n=[];function r(r,i,a,o,c,l){let u=r*Math.PI/180,d=Math.cos(u),f=Math.sin(u),p=(e,t,n)=>new s(d*e-f*t*o,n,f*e+d*t*o),m=c-Math.abs(l),h=new Ia([p(i-.09,-.42,-.22),p(i-.12,.49,-.25),p(a-.34,-.44,-.16),p(a-.22,.39,-.13),p(a,-.27,.3*m),p(a-.06,.37,.45*m),p(a-.31,-.48,.67*m-.47*l),p(a-.38,.46,.74*m+.45*l),p(i+.23,-.52,.86*m-.75*l),p(i+.13,.34,m+l),p(i-.03,-.21,m-.85*l),p(i-.18,.16,.53*m)]),g=h.getAttribute(`position`),_=h.getAttribute(`normal`);for(let r=0;r<g.count;r++){let o=g.getX(r),s=g.getY(r),l=g.getZ(r);e.push(o,s,l),t.push(_.getX(r),_.getY(r),_.getZ(r));let u=-(_.getX(r)*d+_.getZ(r)*f);n.push(.03+.22*u+.47*(a-Math.hypot(o,l))/(a-i)-.23*s/c)}h.dispose()}r(211,1.31,2.44,1.77,3.82,-.5),r(184,1.39,2.53,1.19,3.12,.33),r(160,1.49,2.5,1.15,2.65,.2),r(139,1.38,2.27,.99,1.75,.15),r(243,1.13,2.1,.96,1.32,-.17),r(-37,1.23,2.19,1.37,1.66,.08),r(-10,1.42,2.46,1.37,2.66,-.42),r(17,1.4,2.4,1.09,2.18,-.22),r(40,1.23,2.21,1.15,1.94,.27),r(69,1.22,2.21,1.12,1.55,-.14),r(174,1.92,2.59,.66,.72,-.06),r(144,1.95,2.57,.54,.52,.11),r(124,1.6,2.3,.65,.82,.08),r(57,1.91,2.41,.84,.42,-.05),r(25,1.84,2.5,.66,.72,.15);let i=new h(1,1).scale(1.95,.28,1.87).translate(0,-.058,0);i.computeVertexNormals();let a=i.getAttribute(`position`),o=i.getAttribute(`normal`);for(let r=0;r<a.count;r++){let i=a.getX(r),s=a.getZ(r);e.push(i,a.getY(r),s),t.push(o.getX(r),o.getY(r),o.getZ(r)),n.push(.46-.18*Math.hypot(i,s))}i.dispose();let c=new R;return c.setAttribute(`position`,new M(e,3)),c.setAttribute(`normal`,new M(t,3)),c.setAttribute(`aHeat`,new M(n,1)),c}function Ba(e){let t=[],n=[];function r(r,i){let a=t.length/3;for(let o=0;o<=r;o++){let s=o===0||o===r?1:e,c=t.length/3;for(let n=0;n<s;n++)t.push(...i(o/r,n*La/e));if(o>0)for(let t=0;t<e;t++){let i=(t+1)%e,s=a+(o===1?0:t),l=c+(o===r?0:t);o>1&&n.push(s,l,a+i),o<r&&n.push(l,c+i,o===1?a:a+i)}a=c}}function i(){let e=new R;return e.setIndex(n),e.setAttribute(`position`,new M(t,3)),e.computeVertexNormals(),e}return{strand:r,finish:i}}function Va(){let e=Ba(32);return e.strand(24,(e,t)=>{let n=.838*Math.sin(Math.PI*e**.68)**.85;return[n*Math.cos(t)+.08*e*e,e*Ra,n*Math.sin(t)-.27*e*e]}),e.finish()}function Ha(){let e=Ba(20);for(let t of[-1,1])e.strand(22,(e,n)=>{let r=(1-e)**6,i=e===0||e===1?0:.072+.95*r+.195*e**7+.015*Math.cos(8*e),a=t*(.47+.14*Math.sin(e*3.1))+(t<0?.29*r:.35*(1-e)**2),o=t<0?.29+.72*(1-e)**2+.51*r:.17-.17*(1-e)**2-.32*r;return[a+i*Math.cos(n),e,o+i*Math.sin(n)]});return e.finish()}function Ua(e,t){return new oe({uniforms:{uTime:e},defines:t===`basalt`?{BASALT:1}:t===`ink`?{INK:1}:{},vertexShader:`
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
          float h=p.y/${Ra};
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
      }`})}function Wa(){let e=new j;e.name=`Cinder Heart`;let t={value:0},n=new g(za(),Ua(t,`basalt`)),r=new g(Va(),Ua(t,`core`)),i=new g(Ha(),Ua(t,`ink`));n.name=`Broken basalt`,r.name=`Heart`,i.name=`Goo tethers`,e.add(n,r,i);function a(n,a){t.value=n;let o=Math.min(1.44,Math.max(0,a/e.scale.y)),s=Math.sin(n*1.17);r.position.y=1.46+o*.55+.105*s,r.scale.set(1-.009*s,1+.018*s,1-.009*s),i.position.y=o-.155,i.scale.y=r.position.y+.5*r.scale.y-i.position.y,i.rotation.y=.065*Math.sin(n*1.17-.7)}return a(0,0),{group:e,update:a}}function Ga(e=!1){let{w:t,d:n}=xe,{smoothstep:r}=w,i=[],a=[],o=[],c=Math.PI*2,l=[[0,0,0,0],[.29,.69,.01,.07],[.47,1,.035,.165],[.62,.96,.13,.26],[.72,1,.3,.41],[.83,1,.56,.64],[.9,1,.84,.83],[1,1,1.15,1],[1.12,1,2.9,1.5]];function u(t,n,i,a){let c=t+i*1.6,u=n+a*1.6,d=.61*Math.sin(.31*c-.19*u)+.43*Math.sin(.12*c+.46*u),f=.29*Math.cos(.82*c+.67*u)+.19*Math.sin(1.47*c-1.11*u),p=1-.5*(1-r(n,0,3))*(1-r(Math.abs(t-9),5,12)),m=r(a,0,1),h=Math.cos(.27*c-.39*u)+.36*Math.sin(.67*c+.81*u),g=(2.71+d+f)*p+m*(1.71+.56*h),_=.91*r(t,66,70),v=m*Math.min(.28*g,1.34+.42*h+.23*f),y=1.05+_+v,b=l.map(([r,o,l],d)=>{let p=Math.sin(d*1.14+.42*c-.37*u)*.039+Math.sin(.78*d)*h*.051,m=r+Math.min(r,.8)*(p+.04*f),b=l+Math.min(l,.42)*(.16*Math.sin(.41*c+.45*u+d*.83)+.18*f)+.12*Math.sin(Math.min(1,l)*Math.PI)*h;return new s(t+i*g*m,e&&d===0?0:_+v*o-y*b,n+a*g*m)});o.push(b)}let d=[[0,0],[t,0],[t,n],[0,n]];for(let e=0;e<4;e++){let[t,n]=d[e],[r,i]=d[(e+1)%4],a=Math.round(Math.hypot(r-t,i-n)/1.12),o=c*(e-1)/4;for(let e=0;e<a;e++)u(t+(r-t)*e/a,n+(i-n)*e/a,Math.cos(o),Math.sin(o));for(let e=0;e<7;e++){let t=o+c*e/28;u(r,i,Math.cos(t),Math.sin(t))}}for(let t=0;t<o.length;t++){let n=o[t],r=o[(t+1)%o.length],s=1+.11*Math.sin(t*.47)+.095*Math.cos(t*1.22),c=(e,t)=>{i.push(e[t].x,e[t].y,e[t].z),a.push(l[t][3],s)};if(e&&!n[0].equals(r[0])){let e=n[0].x,t=n[0].z,o=r[0].x,c=r[0].z;i.push(e,-.44,t,o,-.44,c,o,0,c,e,-.44,t,o,0,c,e,0,t);for(let e=0;e<6;e++)a.push(0,s)}for(let e=0;e<l.length-1;e++)n[e].equals(r[e])||(c(n,e),c(r,e),c(r,e+1)),c(n,e),c(r,e+1),c(n,e+1)}let f=new R;f.setAttribute(`position`,new M(i,3)),f.setAttribute(`sediment`,new M(a,2)),f.computeVertexNormals();let p=f.getAttribute(`normal`);for(let e=0;e<p.count;e++)a[e*2]===0&&p.setXYZ(e,0,1,0);let m=new L({roughness:1});m.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 sediment; varying vec2 bed; varying vec3 stone;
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
    `)};let h=new g(f,m);return h.name=`Tidecut shoreline`,h.receiveShadow=!0,h}function Ka(e){let t=new Float32Array(207360),n=new Uint8Array(829440);for(let n=0;n<360;++n)for(let r=0;r<576;++r)t[n*576+r]=e((r+.5)*2/12,(n+.5)*2/12);let r=79834,i=[1,2,4,8,14],a=()=>(r=Math.imul(1664525,r)+0x3c6ef35f>>>0)>>>24;for(let e=0;e<360;++e)for(let r=0;r<576;++r){let o=e*576+r,s=t[o],c=0,l=0;for(let n of i){let i=r>=n?t[o-n]:-1,a=e>=n?t[o-n*576]:-1,u=r+n<576?t[o+n]:-1,d=e+n<360?t[o+n*576]:-1;n<=4&&s-Math.min(i,a,u,d)>.55&&(c+=n===1?142:n===2?80:33);let f=Math.max(i,a,u,d)-s;f>Math.max(.45,n*.06)&&(l+=Math.min(1,f*.65)*(n<4?72:37))}n[o*4]=c,n[o*4+1]=Math.min(255,l),n[o*4+2]=a(),n[o*4+3]=128}let o=(e,t,r,i,a)=>{let o=Math.max(0,Math.floor(6*(e-r))),s=Math.min(576,6*(e+r)),c=Math.max(0,Math.floor(6*(t-r))),l=Math.min(360,6*(t+r)),u=Math.cos(i),d=Math.sin(i);for(let i=c;i<l;i++)for(let c=o;c<s;c++){let o=((c+.5)/6-e)/r,s=((i+.5)/6-t)/r,l=o*u+s*d,f=s*u-o*d+.11*l*l,p=1-w.smoothstep(l*l+f*f*6.4,.15,1),m=(i*576+c)*4+3;n[m]=Math.round(w.clamp(n[m]+a*p,0,255))}};for(let[e,t,n,r,i]of[[10,11,6.6,-.42,-1],[32,15,5.6,-.47,1],[9,32,8.7,-.29,1],[30,35,7,.28,-1],[46,24,7,-.93,-1],[20,45,7,-.48,-1],[35,52,5,-.51,1],[4,53,4,-.14,-1],[85,11,4,.34,1],[72,53,6,-.51,-1],[90,50,5,.36,1]])o(e,t,n,r,i*103),o(e+n*.36,t+n*.39,n*.52,r-.13,i*82);let s=new se(n,576,360);return s.generateMipmaps=!0,s.minFilter=u,s.magFilter=ee,s.needsUpdate=!0,s}var qa=`
  vec2 lawnUV = p/vec2(48.0, 30.0);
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
`;function Ja(e){let t=new L({vertexColors:!0,roughness:.94,side:2});return t.customProgramCacheKey=()=>e?`tidecut-lane`:`tidecut-deck`,t.onBeforeCompile=t=>{t.vertexShader=`varying vec3 cut; varying float lane;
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
    `)},t}var Ya;function Xa(){return Ya??=Za(Te)}function Za(e){return{key:`tidecut-turf-v1`,mask:Ka(e),paint:qa,walls:Ja(!1),road:Ja(!0)}}var Qa=class{positions=[];normals=[];colors=[];pose=new T;at(e,t,n,r,i=1){this.pose.makeRotationY(r).scale(new s(i,i,i)).setPosition(e,t,n)}part(e,t,n,r,i,a=0){let o=this.pose.clone().multiply(new T().makeRotationZ(a).setPosition(t,n,r));e.applyMatrix4(o);let{index:s,attributes:{position:c,normal:l}}=e,u=new k(i);for(let e=0;e<(s?.count??c.count);e++){let t=s?s.getX(e):e,n=.91+.09*l.getY(t);this.positions.push(c.getX(t),c.getY(t),c.getZ(t)),this.normals.push(l.getX(t),l.getY(t),l.getZ(t)),this.colors.push(n*u.r,n*u.g,n*u.b)}e.dispose()}cake(e,t,n,r,i,a,o,s,c=0){this.part(new de(r,i,a,2,o),e,t,n,s,c)}fruit(e,t,n,r,i,a,o,s=0){this.part(new N(1,9,6).scale(r,i,a),e,t,n,o,s)}finish(e){let t=new R;for(let[e,n]of[[`position`,this.positions],[`normal`,this.normals],[`color`,this.colors]])t.setAttribute(e,new M(n,3));let n=new g(t,new L({vertexColors:!0,roughness:.89}));return n.name=e,n.castShadow=n.receiveShadow=!0,n}};function $a(e){let t=new b;t.moveTo(-8.68,0),t.lineTo(8.68,0),t.lineTo(8.46,8.94),t.lineTo(-8.46,8.94),t.closePath();let n=1.81,r=5.56;for(let e of[-5.47,0,5.47]){let i=new re;i.moveTo(e-n,2.88),i.lineTo(e-n,r),i.absarc(e,r,n,Math.PI,0,!0),i.lineTo(e+n,2.88),i.closePath(),t.holes.push(i)}e.part(new p(t,{depth:1.75,curveSegments:11,bevelSegments:3,bevelSize:.146,bevelThickness:.14}),0,0,-.875,0xffac65),e.cake(0,1.3,0,17.92,2.85,2.36,.27,0xd97540),e.cake(0,2.61,0,17.89,.52,2.42,.18,0xffc778);for(let t of[-5.47,0,5.47]){let i=new b;i.moveTo(-2.39,2.86),i.lineTo(-2.39,r),i.absarc(0,r,2.39,Math.PI,0,!0),i.lineTo(2.39,2.86),i.lineTo(n,2.86),i.lineTo(n,r),i.absarc(0,r,n,0,Math.PI,!1),i.lineTo(-1.81,2.86),i.closePath(),e.part(new p(i,{depth:.12,curveSegments:9,bevelSegments:2,bevelSize:.055,bevelThickness:.07}),t,0,.98,0xffdd9b),e.cake(t,7.77,1.19,.88,.86,.37,.11,0xf88642)}for(let t of[-8.11,-2.735,2.735,8.11])e.cake(t,5.49,1.15,1.42,.4,.42,.13,0xffca79),e.cake(t,3.21,1.14,1.6,.65,.51,.12,0xffb56b);e.cake(0,8.57,0,17.5,.4,2.38,.13,0xe4753c),e.cake(0,8.92,0,17.8,.38,2.52,.12,0xffd989),e.cake(0,9.28,0,17.96,.58,2.68,.22,8830759),e.cake(0,9.54,0,17.89,.39,2.64,.18,0xbce638)}function eo(e){e.cake(0,-.62,0,8.57,2.1,2.88,.75,0xcc6c45),e.cake(0,.64,0,8.48,1.67,2.76,.71,0xf19658),e.cake(0,1.43,0,8.29,.49,2.43,.22,0xffc282);let t=(t,n,r,i)=>{let a=new b;a.absarc(0,0,n,-.06,2.78,!1),a.absarc(0,0,t,2.78,-.06,!0),a.closePath(),e.part(new p(a,{depth:i*2,bevelSegments:2,bevelSize:.082,bevelThickness:.07,curveSegments:15}),0,1.58,-i,r)};t(2.25,3.35,0xf89543,.74),t(2.71,3.05,0xffcb72,.8),t(3.35,3.77,9819957,.91),e.cake(3.01,1.87,0,1.89,.8,1.95,.28,0xffc37b)}function to(e,t){if(e.fruit(0,.01,0,1.18,.24,.71,7843377),e.fruit(-.42,.37,-.08,.32,.68,.26,7713572,.78),e.fruit(.02,.53,-.19,.28,.7,.25,0x9aca25,.22),e.fruit(.41,.44,-.06,.31,.64,.26,6728993,-.74),t){for(let t=0;t<5;t++){let n=t*Math.PI*.4;e.fruit(.25*Math.sin(n)-.11,.48+.19*Math.cos(n),.33+.13*Math.cos(n),.171,.162,.148,0xfffaeb)}e.fruit(-.11,.521,.401,.159,.156,.154,0xffb324)}}function no(e,t,n){n&&e.cake(0,-.91,0,1.99,2.1,1.88,.72,0xe58747),e.fruit(0,.03,0,1.13,.37,1.03,9484587),e.part(new E(.161,.294,1.68,9),0,.87,0,9916458,-.06),e.cake(0,1.86,0,2.03,1.55,1.88,.69,5414434,-.064),e.cake(-.21,2.55,-.03,1.62,1.31,1.47,.61,8244004,.09),e.fruit(.64,2.22,.36,.53,.49,.59,6929699),e.fruit(-.21,3.19,.03,.33,.13,.16,0xb1de31,.51),t&&(e.fruit(-.36,2.26,.76,.211,.216,.214,0xffb32d),e.fruit(.32,1.93,.89,.158,.171,.16,0xffd650))}function ro(e){let t=(t,n,r,i)=>{let a=new b,o=2.48;a.moveTo(-n,0),a.lineTo(-n,o),a.absarc(0,o,n,Math.PI,0,!0),a.lineTo(n,0),a.lineTo(t,0),a.lineTo(t,o),a.absarc(0,o,t,0,Math.PI,!1),a.lineTo(-t,0),a.closePath(),e.part(new p(a,{depth:r,bevelSegments:2,bevelSize:.082,bevelThickness:.085,curveSegments:18}),0,0,-r*.5,i)};t(4.49,6.51,2.1,0xf2914f),t(4.46,5.08,2.32,0xffdb94),t(5.89,6.32,2.22,0xffb76b);for(let t of[-1,1]){let n=5.58*t;e.cake(n,.37,0,2.56,1.08,2.69,.29,0xd97540),e.cake(n,1,0,2.44,.47,2.61,.14,0xffb769),e.cake(n,2.43,0,2.43,.44,2.67,.17,0xffcf86)}let n=new b;n.absarc(0,0,6.91,.73,2.48,!1),n.absarc(0,0,6.48,2.48,.73,!0),n.closePath(),e.part(new p(n,{depth:2.26,curveSegments:18,bevelSegments:3,bevelSize:.18,bevelThickness:.18}),0,2.48,-1.13,0xace12e),e.cake(0,7.63,0,1.34,1.46,2.82,.25,0xffae51);for(let t of[-1,1])e.cake(0,7.68,1.426*t,.61,.61,.154,.09,0xffedb5,Math.PI*.25)}function io(e){e.cake(0,.12,0,2.65,.88,2.56,.28,0xd97540),e.cake(0,.6,0,2.48,.47,2.42,.16,0xffbc68),e.cake(0,1.5,0,2.05,1.87,2.03,.22,0xf08a48);for(let t of[-1,1])e.cake(0,1.51,t,.46,1.41,.2,.08,0xffac65),e.cake(t,1.51,0,.2,1.41,.46,.08,0xffac65);e.cake(0,2.36,0,2.36,.41,2.32,.14,0xdf7039),e.cake(0,2.74,0,2.64,.52,2.63,.18,0xffd989)}function ao(e){e.cake(0,.29,0,8.29,1.52,2.03,.31,0xcb6840),e.cake(0,1.17,0,8.14,.42,1.84,.16,0xffb96d),e.cake(0,1.84,0,8.02,1.13,1.65,.25,0xf88d4c);for(let t of[-3.24,0,3.24])e.cake(t,1.29,0,.78,2.45,2.11,.22,0xe57941),e.cake(t,2.25,0,1.03,.46,2.32,.13,0xffac65);e.cake(0,2.68,0,8.28,.58,2.28,.19,0xffd989)}function oo(e){e.cake(0,.03,0,3.17,.73,3.03,.3,0xe57d41),e.cake(0,.38,0,3.24,.39,3.14,.17,0xffbf78),e.cake(0,.56,0,3.44,.46,3.29,.21,7911458),e.cake(0,.79,0,3.39,.51,3.24,.25,0xbce638)}function so(e){for(let[t,n,r,i,a,o,s,c]of[[-.45,.21,-.16,2.24,2.26,1.86,.24,0xd47e53],[.76,.02,.29,1.69,1.63,1.83,-.23,0xee9a60],[-1.21,.06,.65,1.21,.94,1.06,-.31,0xffc478],[1.71,-.02,-.43,.83,1.09,.86,.27,0xd37f4b]])e.cake(t,n,r,i,a,o,Math.min(i,a,o)*.38,c,s)}function co(e){let t=(t,n,r,i,a)=>e.part(new E(r,n,i,20),0,t,0,a);t(-.06,.53,.86,.67,1473923),t(.42,.85,.66,.33,0xff5e31),t(.71,.66,.57,.27,0xfff0cc),t(.98,.57,.44,.28,0xed431f),e.part(new a(.87,.098,7,24).rotateX(Math.PI/2),0,.26,0,0xffe6a3);for(let t of[-.32,.32])e.cake(t,1.56,0,.12,.98,.15,.06,1466738);e.cake(0,2,0,.84,.18,.27,.08,1466738),t(1.69,.24,.13,.39,0xffbc26),e.fruit(0,1.46,0,.1,.11,.1,0xfa7a1f),e.part(new a(.156,.052,6,16),0,2.21,0,0xffcf4d)}function lo(e){return e.kind===`tree`?Number(e.scale>1)+2*Number(e.at[0]>48):e.kind===`bush`?Number(e.scale>.7):0}function uo(e,t){switch(t.kind){case`aqueduct`:return $a(e);case`crescent`:return eo(e);case`tree`:return no(e,!!(lo(t)&1),!!(lo(t)&2));case`bush`:return to(e,!!lo(t));case`arch`:return ro(e);case`column`:return io(e);case`seawall`:return ao(e);case`turf`:return oo(e);case`rock`:return so(e);case`buoy`:return co(e);default:throw Error(`Unknown Tidecut kit piece.`)}}var fo;function po(){if(fo)return fo;let{image:e}=en(),t=e.data,n=e.width/2,r=n-1,i=new Float32Array(n*n).fill(.77),a=21752,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;for(let[e,t,a,s]of[[95,62,40,.17],[660,32,12,.22],[1700,18,7.6,.26],[2700,12,3.8,.27],[5200,6,1.4,.15]])for(let c=0;c<e;++c){let e=o()*n,c=o()*n,l=a*(.62+o()*.6),u=t*(.56+.61*o()),d=(o()-.51)*s,f=.34*Math.sin(6*Math.PI*e/n-4*Math.PI*c/n)+.26*(o()-.5);for(let t=Math.floor(e-u);t<=e+u;++t){let a=(t-e)/u,o=1-a*a;if(o<=0)continue;let s=c+a*u*f+.24*l*o,p=l*Math.sqrt(o)*(.92-.22*a);for(let e=Math.floor(s-p);e<=s+p;++e){let a=(e-s)/p,o=Math.min(1,Math.max(0,2.4*(1-a*a)));i[(e&r)*n+(t&r)]+=d*o}}}let s=new Uint8Array(n*n*4),c=4*e.width,l=e=>t[e]+t[e+4]+t[e+c]+t[e+c+4]+2>>2;for(let e=0;e<i.length;e++){let t=Math.min(1,Math.max(.39,.765+.73*(i[e]-.765)+.076*(o()-.5))),a=8*(e&r)+2*c*Math.floor(e/n);s[e*4]=Math.round(255*t),s[e*4+1]=l(a+2),s[e*4+2]=l(a+3),s[e*4+3]=255}return fo=new se(s,n,n,I),fo.name=`Whistlepine dry brush`,fo.wrapS=fo.wrapT=ce,fo.magFilter=ee,fo.minFilter=u,fo.anisotropy=4,fo.generateMipmaps=!0,fo.needsUpdate=!0,fo}var mo=Math.PI*2,ho={0xdd806e:0xd9c4a4,0xe68c72:0xead6b9,0xe1786a:0xe9ceac,0xcb6c68:0xc9bca6,0xe28b7a:0xe6d5bd,0xe58a70:0xe8cda9,0xf59a75:0xfff6df,0xe29260:0xf5c996,0xcb7162:0xb8a789,0xe59a6b:0xe7be96,8934241:8747636,0xab625e:0xb39c89,0xd58464:0xead6be,0xcc6c5a:0xd8bc9c,0xf5ab77:0xf7e5cd,7691361:7498087,9532537:0x9d958b,0xbb9483:0xc3b9ab,0xf1c5a1:0xf2e5d1,0xe7bf99:0xebdfcc,0xc1bd2a:7850043,0xf5ce34:0xb7e44c,0xe7b82a:9818950,0x9db520:7058986,0xcacb22:9359407,8691228:5939503,0xffce33:0xb2ef42,0xc9d034:8508728,4215586:1985579,7967014:4425e3,9940257:6600502,0xb0c527:8769840,9808674:5747762,0xa9bb23:7390517,0xcadc39:9886771,8953113:5282353,5071138:2711590,9872678:6073145,9215777:5678648,0xcad536:9492292,0xadc52b:7916853,9218604:5810993,6984488:3247674,7247403:3969329,7444014:5805368,7571992:3306798,0x9bae24:6005044,3432277:1068601,3569754:1665094,4491080:2652727,6396982:4230450,9416745:6337064,0xb9c737:8768043,0xdacb41:0x9cdb39,0xdbce45:0xa4db39,0xa9bf35:7912493,6788667:3443002,0xbcbe35:9488690,8363823:4757288,0xffbe24:0xffe6de,0xfffadc:0xfffcef},go=class extends L{onBeforeCompile(e){e.vertexShader=`attribute float finishType; varying float mediumID;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
mediumID=finishType;`),e.fragmentShader=`varying float mediumID;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 wear=texture2D(map,vMapUv).rgb;
      float flake=max(.23,.76+.34*(wear.r-.75)+1.15*(wear.g-.51)+.33*(wear.b-.5));
      float satin=step(1.5,mediumID);
      float organic=mix(wear.r,flake,step(.5,mediumID));
      diffuseColor.rgb *= mix(organic,.76,satin);
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.33,satin);
    `)}},_o=class{jade;constructor(e=!1){this.jade=e}grain=`leaves`;medium=[];uv=[];positions=[];colors=[];indices=[];palette=new Map;seed=742;rand(){return this.seed=Math.imul(this.seed,1664525)+0x3c6ef35f>>>0,this.seed/4294967296}vertex(e,t,n,r,i=1){let a=this.palette.get(r);return a||this.palette.set(r,a=new k(this.jade?ho[r]??r:r)),this.medium.push(this.grain===`satin`?2:+(this.grain===`stone`)),this.grain===`leaves`?this.uv.push(.53*e+.12*t,.57*n-.34*t+.1*e):this.grain===`wood`?this.uv.push(2.1*e+.99*n,.27*t+.06*e):this.uv.push(.148*e+.104*n,.193*t+.143*n-.019*e),i*=1.33,this.colors.push(a.r*i,a.g*i,a.b*i),this.positions.push(e,t,n),this.positions.length/3-1}face(e,t,n){this.indices.push(e,t,n)}band(e,t){for(let n=0;n<e.length;n++){let r=(n+1)%e.length;this.face(e[n],t[n],e[r]),this.face(e[r],t[n],t[r])}}cap(e,t,n=!1){for(let r=0;r<e.length;++r){let i=e[r],a=e[(r+1)%e.length];this.face(t,n?a:i,n?i:a)}}finish(e){let t=new R;t.setAttribute(`position`,new M(this.positions,3)),t.setAttribute(`color`,new M(this.colors,3)),t.setAttribute(`uv`,new M(this.uv,2)),t.setAttribute(`finishType`,new v(this.medium,1)),t.setIndex(this.indices),t.computeVertexNormals(),t.computeBoundingBox(),t.computeBoundingSphere();let n=new g(t,new go({vertexColors:!0,map:po(),roughness:.92}));return n.name=e,n.receiveShadow=n.castShadow=!0,n}};function vo(e,t,n,r=!0){let i=e.grain;r&&(e.grain=`wood`);let a=t.map(([e,t,n])=>new s(e,t,n)),o=new s(0,0,1),c=r?8864553:7444014,l=[];for(let i=0;i<a.length;++i){let s=a[Math.min(i+1,a.length-1)].clone().sub(a[Math.max(i-1,0)]).normalize();Math.abs(o.dot(s))>.96&&o.set(1,0,0);let u=s.clone().cross(o).normalize();o.crossVectors(u,s);let d=[];for(let s=0;s<n;s++){let l=mo*s/n+i*.145,f=t[i][3]*(1+.082*Math.cos(s*2.7+i*.26)),p=a[i].clone().addScaledVector(u,Math.cos(l)*f).addScaledVector(o,Math.sin(l)*f),m=r?[7682607,0xb36a44,5383715,0xc17a45,7684403][s%5]:c;d.push(e.vertex(p.x,p.y,p.z,m,i===0?.73:r?1.18:1))}i?e.band(l,d):e.cap(d,e.vertex(...a[i].toArray(),c)),i===a.length-1&&e.cap(d,e.vertex(...a[i].toArray(),c),!0),l=d}e.grain=i}function yo(e,t,n,r,i){let[a,o,c]=t,[l,u,d]=n,[f,p,m]=r,h=new s(a*.41+l*.59,o*.41+u*.59,c*.41+d*.59),g=new s(...r).cross(new s(l-a,u-o,d-c)).normalize().multiplyScalar(Math.hypot(f,p,m)*.46);g.y<0&&g.negate();let _=e.vertex(a,o,c,i,.61),v=e.vertex(h.x+f,h.y+p,h.z+m,i,1.02),y=e.vertex(l,u,d,i,1.15),b=e.vertex(h.x-f,h.y-p,h.z-m,i),x=e.vertex(h.x+g.x,h.y+g.y,h.z+g.z,i,1.07),S=m*(l-a)-f*(d-c)>=0;e.cap(S?[_,v,y,b]:[_,b,y,v],x);let C=e.vertex(a,o,c,i,.6),w=e.vertex(h.x+f,h.y+p,h.z+m,i,.86),T=e.vertex(l,u,d,i),E=e.vertex(h.x-f,h.y-p,h.z-m,i,.92);e.face(C,S?T:w,S?w:T),e.face(T,S?C:E,S?E:C)}var bo=[0xdd806e,0xe68c72,0xe1786a,0xcb6c68,0xe28b7a,0xe58a70];function X(e,t,n,r){let i=e.grain;i!==`satin`&&(e.grain=`stone`);let a=r??bo[Math.floor(e.rand()*bo.length)],o=t.reduce((e,t)=>e+t[0],0)/t.length,s=t.reduce((e,t)=>e+t[1],0)/t.length,c=n+e.rand()*.052,l=[];for(let[n,[r,i]]of t.entries()){let a=.041+e.rand()*.071;for(let e of[-1,1]){let[o,s]=t[(n+t.length+e)%t.length],c=Math.min(.18,a/Math.hypot(o-r,s-i));l.push([r+(o-r)*c,i+(s-i)*c])}}let u=[];for(let[t,[n,r,i]]of[[-c,.072,.97],[-c+.087,0,.79],[c-.095,0,.79],[c,.082,1.09]].entries()){let d=l.map(([t,c])=>{let l=(c-s)*.26-.09*(t-o),u=l>.11&&r?0xf59a75:a;return e.vertex(t+(o-t)*r,c+(s-c)*r,n,u,i*(1.1+l+e.rand()*.068))});t===0?e.cap(d,e.vertex(o,s,-c,a,.92),!0):e.band(d,u),u=d}e.cap(u,e.vertex(o,s,c+.008,a,.97)),e.grain=i}function Z(e,t,n,r,i,a){X(e,[[t,n],[t+r,n],[t+r,n+i],[t,n+i]],a)}function xo(e,t,n,r,i,a){let o=(e,r)=>[t+Math.cos(e)*r,n+Math.sin(e)*r];for(let t=0;t<a;++t){let n=t*Math.PI/a,s=(t+1)*Math.PI/a,c=t===(a-1)/2,l=c?r-.085:r,u=c?i+.12:i;X(e,[o(n,l),o(n,u),o(s,u),o(s,l)],c?1.26:1.13,c?0xe29260:void 0)}}function So(e,t,n,r,i,a,o){let s=.29+.42*e.rand()+.17*a,c=.15+.36*e.rand(),l=.056+.07*e.rand(),u=.83+.32*e.rand(),d=o?[0xc1bd2a,0xf5ce34,0xe7b82a]:[0x9db520,0xcacb22,8691228],f=[[t-.23,n-.055,r*.64,l*.56],[t-.08,n+.03+.11*e.rand(),r*(.81+.14*e.rand()),l],[t+.34*c,n-.072,r+.1,l*.74]],p=0,m=0;for(let[t,[n,r,a,o]]of f.entries()){let s=e.vertex(n-i*o,r-.023,i*a,d[t],u*.92),c=e.vertex(n+i*o,r,i*a,d[t],u);t&&(e.face(p,s,m),e.face(s,c,m)),p=s,m=c}let h=e.vertex(t+c,n-s,i*(r+.18+.23*e.rand()),o?0xffce33:0xc9d034,u);e.face(p,h,m)}function Co(e,t,n,r){e.grain=`leaves`;let i=[];for(let a=0;a<=n;++a){let o=a/n,[s,c]=t(o),l=.095*Math.sin(16*o)+.068*Math.sin(31*o)+.025*Math.cos(95*o),u=c+.45+l,d=r+.044*Math.sin(44*o),f=[e.vertex(s,c-.19,-d*.84,4215586),e.vertex(s,c+.075,-d,7967014),e.vertex(s,u-.14,-d,9940257),e.vertex(s,u+.03,-d*.8,0xb0c527),e.vertex(s,u+.096,0,9808674),e.vertex(s,u,d*.74,0xa9bb23),e.vertex(s,u-.11,d,0xcadc39),e.vertex(s,c+.024,d,8953113),e.vertex(s,c-.19,d*.84,5071138)];a?e.band(f,i):e.cap(f,e.vertex(s,c+.15,0,9872678),!0),a===n&&e.cap(f,e.vertex(s,c+.15,0,9215777)),i=f;for(let t of[-1,1]){let n=Math.sin(23*o+t),r=Math.cos(27*o-8*t)>.66&&n>-.33;if(So(e,s,u,d,t,n,r),n>-.79&&So(e,s+.114,u+.04,d+.06,t,n,r),n>.44&&So(e,s-.096,u+.019,d+.13,t,n,r),e.rand()>.65){let n=(.18+.65*e.rand())*t;yo(e,[s-.27,u-.035,n],[s+.52+e.rand()*.23,u+.044+.15*e.rand(),n+.18*t],[-.041,.083,t*.17],e.rand()>.5?0xcad536:0xadc52b)}}}}function Q(e,t,n,r,i){let a=Math.sign(r);for(let[o,s]of[[-.73,1.18],[.16,1.89],[.72,.96]]){let c=e=>[t+o*i*Math.sin(1.48*e),n-s*i*e**1.48,r+a*i*(.32*Math.sin(2.42*e)+.07*e)];vo(e,[[...c(0),.043*i],[...c(.4),.036*i],[...c(.88),.018*i]],4,!1);for(let t=0;t<7;++t){let n=t/8,[r,s,l]=c(n),u=(.3-.16*n)*i;for(let n of[-1,1])yo(e,[r,s,l],[r+n*u+o*.13*i,s-1.42*u,l+a*.075],[.085*i,n*.053*i,.056],t%3==0?9218604:6984488)}}}function wo(e){let t=5.56,n=4.22,r=2.61;for(let n of[-1.5,-.5,.5,1.5]){let r=n*t;for(let[t,n,i,a]of[[-.12,.78,2.1,1.23],[.66,.94,1.84,1.11],[1.6,.91,1.78,1.08],[2.51,.94,1.8,1.07],[3.45,.7699999999999996,1.94,1.15]])Z(e,r-i/2,t,i,n,a)}for(let i of[-5.56,0,t])xo(e,i,n,1.89,r,9);for(let[i,a]of[[-1/0,-5.56],[-5.56,0],[0,t],[t,1/0]]){let t=n,o=Math.max(i+r,-9.24),s=Math.min(a-r,9.24);for(let c=1;c<=4;++c){let l=c*Math.PI/9,u=n+r*Math.sin(l),d=Math.max(-9.24,i+r*Math.cos(l)),f=Math.min(9.24,a-r*Math.cos(l));if(c<3)X(e,[[o,t],[s,t],[f,u],[d,u]],1.03);else{let n=(o+s)*.5+(c===3?.24:-.34);X(e,[[o,t],[n,t],[n,u],[d,u]],.99),X(e,[[n,t],[s,t],[f,u],[n,u]],1.015)}t=u,o=d,s=f}}for(let t=0;t<7;++t)Z(e,-9.24+2.64*t,n+r*Math.sin(4*Math.PI/9),2.64,.42,1.04);for(let t=0;t<9;++t)Z(e,-9.27+2.06*t,7.21,2.06,.81,1.11);for(let t=0;t<7;++t)Z(e,-9.45+2.7*t,8.02,2.7,.54,1.25);Co(e,e=>[-9.46+e*18.92,8.5+.17*Math.sin(8*e)],84,1.46);for(let t of[-9.1,-3.06,2.52,8.52])for(let n=0;n<5;++n){let r=(n-2)*.11;yo(e,[t+r,.73,1.18],[t+.39*r+.11,.8099999999999999+.18*e.rand(),1.42+.2*e.rand()],[.1,.05,-.015],n%2?0xa9bb23:7247403)}for(let[t,n]of[[-8.99,1.39],[-8.26,.94],[-6.84,.49],[-1.28,.49],[7.38,.63],[8.65,1.61],[9.24,.92]])Q(e,t,8.71,1.42,n);Q(e,-8.59,8.72,-1.45,1.32),Q(e,7.88,8.76,-1.4,1.17)}function To(e){for(let t of[-1,1]){let n=t*5.49;Z(e,n-1.24,-.12,2.48,.89,1.27),Z(e,n-.99,.77,1.98,.93,1.13),Z(e,n-1.09,1.7,2.18,.78,1.18)}xo(e,0,2.48,4.49,6.48,15);let t=e=>[6.39*Math.sin(2*e-1.06),2.48+6.39*Math.cos(2*e-1.06)];Co(e,t,52,1.29);for(let[n,r]of[[.13,.91],[.24,.63],[.85,1.15]]){let[i,a]=t(n);Q(e,i,a+.21,1.3,r)}}function Eo(e,t,n,r,i,a,o,s,c){e.grain=`leaves`,e.jade&&(a*=1.24,i*=.94,o*=1.05,c*=.61);let l=e.rand()*mo,u=[[-.79,.65,3432277],[-.42,.94,3569754],[-.04,1,4491080],[.37,.94,6396982],[.7,.73,9416745],[.92,.41,0xb9c737],[.99,.2,0xdacb41]],d=[];for(let[f,[p,m,h]]of u.entries()){let u=[];for(let d=0;d<24;d++){let g=d*mo/24,_=g+l+p*.065,v=.086*Math.cos(5*_)+.048*Math.sin(9*_)+.011*Math.sin(13*_),y=Math.sin(11*_+1.36*Math.sin(3*g)+.18*f),b=m*(1+v+.064*Math.sin(3*g-l)),x=Math.cos(g)*b,S=Math.sin(g)*b,C=p+m*(1.15*v+.101*Math.sin(2*g+l)+.13*y),w=(.99+m*(v*1.91+.2*y-.095*x))*s;u.push(e.vertex(t+i*(x+.19*p),n+a*C+c*x,r+o*S,h,w))}f?e.band(d,u):e.cap(u,e.vertex(t-.1*i,n-a,r,2310950)),d=u}e.cap(d,e.vertex(t+.2*i,n+a,r,0xdbce45,s),!0);let f=e.jade?6:10;for(let u=0;u<f;u++){let d=l+u*mo/f,p=Math.cos(d),m=Math.sin(d),h=(e.jade?.985:1.04)+.095*Math.sin(5*d+l);for(let l of[-1,1]){let u=d+l*.072,f=Math.cos(u)*h,g=Math.sin(u)*h,_=.22+.14*Math.cos(u*7);yo(e,[t+(.58*f+.11)*i,n+.45*a+c*p,r+.56*o*g],[t+(f+.08)*i,n+_*a+c*p,r+o*g],[-.095*i*m,.103*a,.095*o*p],l===-1?s>.97?0xa9bf35:6788667:s>.97?0xbcbe35:8363823)}}e.grain=`leaves`}function $(e,t,n,r,i,a){let o=e.grain;e.grain=`stone`;let s=e.rand()*mo,c=[];for(let t=0;t<7;t++){let n=s+mo*(t+.23*e.rand())/7,i=.84+e.rand()*.27;c.push([r*i*Math.cos(n),.68+.19*e.rand()+.12*Math.cos(n),a*i*Math.sin(n)])}let l=.84+e.rand()*.32,u=e.vertex(t-.13*r,i,n+.14*a,0xe7bf99,l);for(let o=0;o<7;++o){let s=.79+.34*e.rand(),[d,f]=[c[o],c[(o+1)%7]].map(([o,c,u])=>[e.vertex(t+o*.88,-i*.23,n+u*.88,7691361,l),e.vertex(t+o,i*c*.58,n+u,9532537,s*l),e.vertex(t+o*.79-.12*r,i*c,n+u*.79+.06*a,0xbb9483,s*l),e.vertex(t+o*.69-.12*r,i*(c+.07),n+u*.69+.06*a,0xf1c5a1,l)]);for(let t=0;t<3;++t)e.face(d[t],d[t+1],f[t]),e.face(f[t],d[t+1],f[t+1]);e.face(u,f[3],d[3])}e.grain=o}function Do(e,t,n,r,i){let a=r*(1+.45*e.rand()),o=r*.35;vo(e,[[t-.1,0,n,.023],[t,a,n,.018]],4,!1);for(let r=0;r<5;++r){let s=r*mo/5+.33,c=Math.sin(s)*o,l=Math.cos(s)*o;yo(e,[t,a,n],[t+c,a+l*.82,n-l*.57+.12*o],[.41*l,-.31*c,.22*c],i?0xffbe24:0xfffadc)}let s=e.vertex(t,a+o*.24,n+o*.32,0xffdb40),c=[];for(let r=0;r<6;++r){let i=r*mo/6;c.push(e.vertex(t+.33*o*Math.cos(i),a+.23*o*Math.sin(i),n-.23*o*Math.sin(i),0xf98a0a))}e.cap(c,s)}function Oo(e,t,n,r){for(let i=0;i<7;++i){let a=i*mo/7,o=Math.cos(a),s=Math.sin(a),c=r*(.68+.46*e.rand());yo(e,[t,0,n],[t+o*c*.62,c*(.63+.32*Math.sin(i*3.94)),n+s*c*.68],[-s*c*.14,c*.03,o*c*.14],i%2==0?7571992:0x9bae24)}}function ko(e,t){for(let[n,r,i]of[[-.43,.12,.87],[.22,.04,.69],[.64,-.25,.84]])Oo(e,n,r,i),Do(e,n,r,i*1.02,t),Do(e,n+.25,r+.15,i*.68,!t);$(e,.12,.39,.39,.31,.32),$(e,-.65,-.26,.59,.56,.45)}function Ao(e){$(e,-.48,-.22,1.31,1.38,1.05),$(e,.88,.37,1.01,.92,.78),$(e,-1.34,.66,.54,.48,.56),$(e,.04,.78,.42,.49,.4),Oo(e,-.58,.85,.7),Oo(e,1.37,-.43,.68),Do(e,-.68,1.06,.72,!0),Do(e,-.44,1,.48,!1)}function jo(e,t){let n=t?1:-.8;for(let t of[-2.7,-.85,.75,2.4]){let n=Math.cos(t),r=Math.sin(t);vo(e,[[-.09,.46,0,.19],[.32*n,.19,.3*r,.15],[.78*n,.025,.79*r,.059]],6)}vo(e,[[0,-.06,0,.43],[-.12*n,.37,0,.34],[-.08*n,.66,.02,.28],[.39*n,1.09,.05,.255],[.52*n,1.28,.01,.215],[.55*n,1.61,0,.18],[.93*n,1.96,-.09,.125],[1.02*n,2.39,-.06,.09]],13),vo(e,[[.27*n,1.06,.04,.16],[-.11*n,1.28,0,.124],[-.59*n,1.31,.08,.105],[-.96*n,1.52,.17,.086],[-1.1*n,1.85,.12,.067]],7),vo(e,[[.46*n,1.32,0,.135],[.98*n,1.47,.12,.121],[1.38*n,1.37,.14,.088],[1.73*n,1.55,.09,.067],[1.91*n,1.99,.12,.045]],7),vo(e,[[.64*n,1.71,0,.105],[.14*n,1.94,-.11,.085],[-.23*n,2.34,-.24,.059]],7),vo(e,[[.52*n,1.5,0,.12],[.48*n,1.81,.42,.089],[.4*n,1.87,.65,.065],[.25*n,2.12,.82,.055]],6);for(let[t,r,i,a]of[[-.67,1.351,.04,.39],[1.39,1.43,.15,.4],[.88,1.98,-.1,.37],[-1.01,1.53,.1,.4],[1.72,1.55,.09,.38]])for(let o of[-1,1])vo(e,[[t*n,r,i,.072],[(t+a*o)*n,r+.16,i+o*.29,.044],[(t+a*o*1.28)*n,r+.53,i+o*.54,.025]],5);let r=t?.145:-.091;Eo(e,-.94*n,1.99,.1,1.12,.43,.84,.82,r),Eo(e,1.77*n,1.94,.11,1.11,.418,.85,.84,r),Eo(e,.92*n,2.44,-.69,1.09,.52,.8,.93,r),Eo(e,-.22*n,2.47,-.32,1.24,.49,.86,.98,r),Eo(e,.37*n,2.36,.7,1.04,.47,.74,.93,r),Eo(e,.92*n,t?3.08:2.93,.06,t?1.31:1.04,.58,.97,1.17,r),$(e,-.65,.14,.57,.45,.56),$(e,.68,.1,.45,.36,.48),$(e,.38,.55,.31,.3,.32),$(e,-.31,.65,.25,.23,.26),$(e,.85,.66,.16,.15,.15),$(e,-.53,.81,.11,.14,.16),Oo(e,-.98,.49,.51),Oo(e,.04,.57,.3),Oo(e,.73,.6,.36),Oo(e,.89,.23,.54),Do(e,.98,.46,.47,!0),Do(e,.77,.79,.27,!0),Do(e,1.19,.28,.36,!0),Do(e,-.84,.62,.39,!1)}function Mo(e){Z(e,-4.13,-.2,2.92,.91,1.36),Z(e,-3.76,.71,2.25,1.06,1.07),Z(e,-3.87,1.77,2.57,.56,1.25);let t=(e,t)=>[1.71-t*Math.cos(e),2.33+t*Math.sin(e)];for(let n=0;n<9;n++){let r=n*.205,i=r+.205;X(e,[t(r,5.38),t(r,3.28),t(i,3.28),t(i,5.38)],1.04)}X(e,[t(1.845,5.38),t(1.845,3.28),t(1.97,3.28),t(2.07,4.2),t(2.01,5.26)],1.03,0xcb7162),Co(e,e=>t(.62+1.26*e,5.37),35,1.24),Q(e,2.52,7.94,1.18,1.45),Q(e,2.91,7.61,-1.13,.93),Q(e,-1.69,6.63,1.2,.58),$(e,.96,.44,.85,.55,.81),$(e,-.24,.12,.58,.69,.65),Oo(e,-.62,.68,.68)}function No(e){Z(e,-1.58,-.21,3.16,.86,1.34),X(e,[[-1.42,.65],[1.42,.65],[1.21,1.56],[-1.21,1.56]],1.18),Z(e,-1.43,1.56,2.86,.36,1.26);for(let t of[-1.22,.59])Z(e,t,1.92,.63,.82,.93),Z(e,t,2.74,.63,.85,.91);X(e,[[-1.25,3.59],[1.25,3.59],[1.57,4.11],[-1.57,4.11]],1.15,0xe59a6b),Z(e,-1.68,4.11,3.36,.44,1.34),Co(e,e=>[3.39*e-1.7,4.52+.08*e],16,1.44),Q(e,-.99,4.73,1.41,.83),Q(e,1.3,4.77,-1.33,.71),$(e,1.44,.98,.58,.53,.58),Oo(e,1.35,1.56,.64)}function Po(e){for(let[t,n,r,i]of[[-.4,.94,1.06,[-4.18,-1.89,.13,2.38,4.09]],[.54,.82,.97,[-4.09,-2.61,-.87,1.28,3.04]],[1.36,.77,.94,[-4.04,-1.8,.14,1.87]],[2.13,.61,1.06,[-4.17,-2.33,-.41]]])for(let a=1;a<i.length;a++)Z(e,i[a-1],t,i[a]-i[a-1],n,r);Co(e,e=>[-4.17+3.75*e,2.73-.12*e],19,1.2),Q(e,-1.23,2.86,1.17,.77),Q(e,-3.39,2.95,-1.11,1.13),$(e,3.19,.97,.74,.92,.72),$(e,4.13,.32,.67,.68,.91),Oo(e,2.72,1.29,.79),Do(e,2.71,1.44,.68,!0)}function Fo(e){X(e,[[-1.86,-.38],[.65,-.28],[.28,.47],[-2.1,.71]],1.37,8934241),X(e,[[.65,-.28],[1.87,-.23],[2.12,.32],[.28,.47]],1.42,0xab625e),X(e,[[-2.19,.7],[-.65,.53],[-.34,1.21],[-2.04,1.32]],1.55,0xd58464),X(e,[[-.65,.53],[2.09,.31],[2.36,.88],[-.34,1.21]],1.58,0xcc6c5a),X(e,[[-2.13,1.32],[2.39,.86],[2.2,1.29],[1.52,1.48],[-2.29,1.87]],1.62,0xf5ab77),Co(e,e=>[-2.26+4.49*e,1.85-.52*e],21,1.73),Q(e,-1.76,1.97,1.66,.72),Q(e,1.32,1.57,-1.68,.64),$(e,1.74,1.68,.68,.43,.58),Oo(e,1.04,1.68,.63)}function Io(e,t,n){let r=[];for(let[i,[a,o,s]]of n.entries()){let c=[];for(let n=0;n<16;n++){let r=n*mo/16;c.push(e.vertex(t+Math.cos(r)*o,a,Math.sin(r)*o,s,1-.16*Math.cos(2*r)))}i?e.band(r,c):e.cap(c,e.vertex(t,a,0,s)),i===n.length-1&&e.cap(c,e.vertex(t,a,0,s),!0),r=c}}function Lo(e){$(e,-.33,0,.78,.82,.77),$(e,.61,.12,.58,.52,.57),$(e,.12,.56,.42,.39,.45),vo(e,[[-.48,.21,.03,.19],[-.41,1.67,.02,.14],[-.54,2.68,0,.15],[-.34,3.23,0,.1]],9),vo(e,[[-.91,2.52,0,.13],[.03,2.74,0,.11],[.88,2.68,0,.09],[1.15,2.85,0,.058]],7),vo(e,[[-.49,1.82,.02,.087],[.04,2.41,0,.081],[.31,2.72,0,.062]],6),e.grain=`satin`,Io(e,.68,[[1.27,.05,0xdc7044],[1.38,.13,0xff9632],[1.57,.04,0x9c5c37],[1.71,.04,5451835],[1.57,.38,7683635],[1.51,.44,0xffbd3d],[1.6,.45,0xffda73],[1.71,.35,0xd17927],[2.18,.27,0xffc241],[2.26,.09,0xffdb74],[2.68,.044,8931883]]),Io(e,.68,[[2.04,.42,1394521],[2.1,.44,2192238],[2.29,.21,4103307],[2.32,.08,0xffc241]]),X(e,[[-1.63,2.31],[-1.05,2.58],[-.59,2.86],[-.56,3.14],[-1.15,2.99],[-1.84,2.89],[-1.38,2.66]],.11,0xd74732),e.grain=`leaves`,Oo(e,-.69,.55,.72),Do(e,-.71,.59,.78,!1),Do(e,-.95,.43,.58,!0)}function Ro(e,t,n=!1){let r=new _o(n);switch(e){case`aqueduct`:wo(r);break;case`arch`:To(r);break;case`tree`:jo(r,!!(t&1));break;case`rock`:Ao(r);break;case`bush`:ko(r,!!(t&1));break;case`crescent`:Mo(r);break;case`column`:No(r);break;case`seawall`:Po(r);break;case`turf`:Fo(r);break;case`buoy`:Lo(r);break;default:return null}return r.finish((n?`Orchard Jade `:`Whistlepine `)+e)}var zo=new WeakMap;function Bo(e,t=!1){let n=new j;n.name=t?`Orchard Jade grove`:`Whistlepine grove`;let r=new Map;for(let e of Fe()){let t=e.kind+`:`+lo(e);r.has(t)||r.set(t,[]),r.get(t).push(e)}let i=[];for(let a of r.values()){let r=Ro(a[0].kind,lo(a[0]),t),o=new _(r.geometry,r.material,a.length);o.name=r.name,o.receiveShadow=o.castShadow=!0,o.raycast=()=>{};let c=r.geometry.boundingBox,l=a.map((t,n)=>{let{at:[r,i],lift:a,yaw:l,scale:u}=t,d=r*2,f=i*2,p=w.degToRad(l),m=new T().makeRotationY(p).scale(new s(u,u,u)).setPosition(d,e(d,f)+a*2,f);o.setMatrixAt(n,m);let h=c.getCenter(new s).applyMatrix4(m),g=c.getSize(new s).multiplyScalar(u*.5),_=Math.cos(p),v=Math.sin(p),y=Math.abs(_)+Math.abs(v)+.1;return{prop:t,matrix:m,x:h.x,z:h.z,cos:_,sin:v,halfX:g.x+y,halfZ:g.z+y,visible:!0}});o.computeBoundingSphere(),n.add(o),i.push({mesh:o,pieces:l})}return zo.set(n,i),n}function Vo(e,t,n){let r=zo.get(e);if(!r)return;let i=!1;for(let{mesh:e,pieces:n}of r){let r=!1;for(let e of n){let n=!0;for(let r of t){if(r.motion?.phase===`jump`)continue;let t=r.x-e.x,i=r.z-e.z;if(Math.abs(e.cos*t-e.sin*i)<=e.halfX&&Math.abs(e.sin*t+e.cos*i)<=e.halfZ){n=!1;break}}e.visible!==n&&(e.visible=n,r=!0)}if(r){i=!0,e.count=0;for(let t of n)t.visible&&e.setMatrixAt(e.count++,t.matrix);e.instanceMatrix.needsUpdate=!0}}if(i&&n){let e=[];for(let{pieces:t}of r)for(let n of t)n.visible&&e.push(n.prop);n(e)}}var Ho=new Map,Uo=new WeakMap;function Wo(e,t,n=2,r=!1,i=!1){let a=(r?i?`jade:`:`pine:`:``)+e.kind+`:`+lo(e),o=Ho.get(a);if(!o){let t=r?Ro(e.kind,lo(e),i):null;if(!t){let n=new Qa;uo(n,e),t=n.finish(e.kind)}o={mesh:t,refs:0},Ho.set(a,o)}let s=new j,c=o.mesh.clone();return c.material=o.mesh.material.clone(),s.name=(r?i?`Orchard Jade `:`Whistlepine `:`Tidecut `)+e.kind,s.userData.studioPropId=e.id,c.userData.studioPropId=e.id,s.position.set(e.at[0]*n,t+e.lift*n,e.at[1]*n),s.rotation.y=w.degToRad(e.yaw),s.scale.setScalar(e.scale*n/2),s.add(c),o.refs++,Uo.set(s,{template:o,material:c.material}),s}function Go(e){let t=Uo.get(e);t&&(Uo.delete(e),t.material.dispose(),--t.template.refs===0&&t.template.mesh.geometry.dispose())}export{yt as A,He as B,Yt as C,kt as D,At as E,ze as F,Re as I,Le as L,bt as M,$e as N,it as O,Ze as P,Ie as R,zt as S,Mt as T,Jr as _,Qa as a,B as b,Za as c,Wa as d,Ca as f,Yr as g,qr as h,Bo as i,st as j,xt as k,Xa as l,ki as m,Go as n,lo as o,zi as p,Vo as r,uo as s,Wo as t,Ga as u,Kr as v,Ft as w,Xt as x,en as y,Ge as z};