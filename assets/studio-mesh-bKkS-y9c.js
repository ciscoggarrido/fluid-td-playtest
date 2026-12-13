import{$ as e,A as t,At as n,B as r,Bt as i,E as a,Et as o,F as s,H as c,Ht as l,I as u,It as d,J as f,L as p,Lt as m,M as h,O as g,Ot as _,P as v,Q as y,R as b,Rt as x,S,Tt as C,U as w,Ut as T,Vt as E,Wt as D,Y as O,Z as k,bt as A,ct as j,dt as M,et as N,g as P,ht as F,i as I,it as ee,k as te,kt as ne,l as re,p as ie,rt as L,s as ae,u as R,ut as oe,w as se,x as ce,xt as le,yt as ue,z as de,zt as fe}from"./three.module-BKGZN9D_.js";import{t as pe}from"./RoundedBoxGeometry-BT9iqql2.js";import{C as me,D as he,F as ge,I as _e,M as ve,P as ye,c as be,d as xe,m as Se,o as Ce,p as we,x as Te,y as Ee}from"./lake-site-PfOIOlck.js";import{A as De,C as Oe,L as ke,S as Ae,_ as je,b as Me,c as Ne,g as Pe,h as Fe,k as z,r as Ie,v as Le,w as Re}from"./sky-D7-D3W0I.js";import{p as ze}from"./playtest-nyKiLkil.js";var Be={queued:new P(`#ffc367`),building:new P(`#71f6e1`),powered:new P(`#5ed3b3`),offline:new P(`#abc5e2`),damage:new P(`#ff866a`)},Ve=new P(`#fff4bf`);function He(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var Ue=new M(1,1),We=`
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
`,Ge=`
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
`;function Ke(t){let n={hue:{value:Be.queued},lift:{value:0},glyph:{value:0},delivered:{value:0},inbound:{value:0},hit:{value:0},clock:{value:0}},r=new e(Ue,new C({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:We,fragmentShader:Ge}));return r.visible=!1,r.frustumCulled=!1,r.renderOrder=3,{badge:r,meter:n,height:t===`heliport`?2.98:t===`turret`?1.24:t===`water`?1.86:t===`mortar`?3.28:t===`powercell`?2.46:t===`booster`?3.91:t===`pole`?3.38:2.08}}var qe={place:Be.queued,ready:Be.building,damage:Be.damage,offline:Be.offline,loss:Be.damage},Je=new le(.68,1.14,40);function Ye(t){let n=new C({uniforms:{tint:{value:qe[t]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),r=new e(Je,n);return r.rotation.x=-Math.PI*.5,r}var Xe=new Uint8Array(Pe*4),Ze=new S(Xe,Le,je,F,E);Ze.minFilter=Ze.magFilter=ee,Ze.generateMipmaps=!1,Ze.needsUpdate=!0;var Qe={value:Ze},$e={value:0},et={value:new D(0,0,6,0)};function tt(e,t,n=12){if($e.value=Number(!!e),e){et.value.set((t?.x??0)/2,(t?.z??0)/2,n/2,Number(!!t));for(let t=0;t<e.length;t++)if(Xe[t]!==e[t]){Xe.set(e),Ze.needsUpdate=!0;break}}}var nt=`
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
`;function rt(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`|quarry-placement-fire`,e.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,{planVisible:$e,planField:Qe}),e.fragmentShader=`uniform sampler2D planField; uniform float planVisible;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        if(planVisible>.5){
          vec2 inkP=vBoxPos.xz/2.0;
          vec2 inkSize=vec2(${Le}.0,${je}.0);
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
      `)}}var it=new Uint8Array(Pe*4),at=new S(it,Le,je,F,E);at.minFilter=at.magFilter=f,at.generateMipmaps=!1,at.needsUpdate=!0;var ot={value:at},st={value:0},ct=[`Claimed Turf`,`Survey Mesh`,`Signal Seeds`,`Stitched Border`],lt={value:0},ut={value:0};function dt(e){let t=ct.indexOf(e);t>=0&&(lt.value=t)}var ft=new Uint8Array(Pe),pt,mt=new Uint8Array(Pe),ht=new Float32Array(Pe).fill(-10),gt=new Float32Array(Pe).fill(-10),_t=1.8,vt=0,yt=0,bt=new Uint8Array(Pe);function xt(e){let t=new Float32Array(Pe).fill(Math.SQRT2*Fe);for(let n of e.nodes)if(n.kind===`pylon`&&n.online&&n.progress===1)for(let e of Me(n.x,n.z))t[e]=Math.min(t[e],Math.hypot(Ae(e)-n.x,Oe(e)-n.z));return t}function St(e,t){gt[e]<-9&&yt++,gt[e]=vt+t*.09,ht[e]=vt}function Ct(){if(!pt)return;let e=xt(pt);for(let t=0;t<Pe;t++)mt[t]&&St(t,e[t]);Et()}function wt(e){pt=e;let t=!1,n;for(let r=0;r<Pe;r++){let i=e.wetTiles[r];ft[r]!==i&&(ft[r]=i,t=!0);let a=e.claimedTiles[r];mt[r]!==a&&(a&&vt-ht[r]>_t&&St(r,(n??=xt(e))[r]),!a&&gt[r]>-9&&(gt[r]=-10,yt--),mt[r]=a,t=!0)}t&&Et()}function Tt(e){vt+=e,ut.value=vt,yt>0&&Et()}function Et(){st.value=Number(mt.includes(1)||bt.includes(1));for(let e=0;e<Pe;e++){let t=vt-gt[e],n=e*4,r=.83;gt[e]>-9&&t>=r&&(gt[e]=-10,yt--),it[n]=mt[e]*255,it[n+1]=bt[e]*255,it[n+2]=mt[e]&&t>=0&&t<r?Math.round(255*Math.sin(t/r*Math.PI)**1.65):0,it[n+3]=ft[e]*255}at.needsUpdate=!0}var Dt={warmth:`vec3 warm=turf*vec3(1.34,1.10,.64)+vec3(.118,.045,.009);
          turf=mix(turf,warm,area*.72);`,survey:`turf=mix(turf,vec3(.67,.77,.25),area*.14);`,seed:`turf=mix(turf,turf*vec3(1.18,1.075,.73)+vec3(.035,.025,0.),area*.58);`,pulse:`turf+=vec3(.119,.083,.012)*glint*area;`},Ot=`
      // Visuals are filtered in world space; all four share one authoritative mask.
      vec2 sizeClaim=vec2(${Le}.0,${je}.0);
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
          ${Dt.warmth}
          turf=mix(turf,amber,outline*.23);
          ${Dt.pulse}
        } else if(harvestStyle<1.5){
          // Matte chalk grid, with brighter corner pins and a sweep on capture.
          ${Dt.survey}
          turf=mix(turf,vec3(.84,.9,.48),gridInk*area*.27);
          turf=mix(turf,amber,tipMarks*outline*.76+outline*.11);
          float scan=sin(p.y*4.8+harvestClock*3.1)*.5+.5;
          turf+=vec3(.28,.28,.09)*area*gridInk*pow(scan,9.)*glint;
        } else if(harvestStyle<2.5){
          // Orderly ground-level seeds, not airborne particles; a wider traveling pulse.
          ${Dt.seed}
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
        ${nt}
        diffuseColor.rgb=turf;
      }
`,kt={value:1},At=z.cols+1,jt=z.rows+1;function Mt(){let e=new Uint8Array(At*jt*4),t=new Uint8Array(e.length),n=new S(e,At,jt);n.generateMipmaps=!1,n.needsUpdate=!0;let r={value:0},i=!1;function a({x:e,y:n,z:r},a){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=z.cols||s<0||s>=z.rows||n<0)return;let c=4*(s*At+o),l=a===`damage`?64:a===`offline`?32:a===`building`?128:0,u=1+Math.round(n/(2*Se))+l;t[c]=t[c+4+1]=t[c+At*4+2]=t[c+(At+1)*4+3]=u,i=!0}function o(){if(i||r.value){r.value=Number(i);for(let r=0;r<e.length;r++)if(e[r]!==t[r]){e.set(t),n.needsUpdate=!0;break}t.fill(0),i=!1}}return{texture:n,visible:r,stamp:a,finish:o}}var Nt=Mt(),Pt={value:0},Ft={value:new D(0,0,0,0)};function It(e,t=[]){let n=0;if(e)for(let r of t){let t=2+Math.floor((r.x-e.x)/2),i=2+Math.floor((r.z-e.z)/2);t>=0&&t<4&&i>=0&&i<4&&(n|=1<<t+4*i)}return e?Ft.value.set(e.x/2,e.y/2,e.z/2,n):Ft.value.w=0,n}var Lt={value:new D},Rt={value:new P};function zt(e,t){!e||!t?Lt.value.w=0:(Lt.value.set(e.x/2,e.y/2,e.z/2,1),Rt.value.set(t))}var Bt=`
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
    vec4 codes=floor(texture2D(siteCorners,(k+.5)/vec2(${At}.,${jt}.))*255.+.5);
    // Reject a different shelf, even a blade overlapping a lower ledge.
    vec4 tier=(mod(codes,16.)-1.)*${Se};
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
`;function Vt(e,t=!1){Object.assign(e.uniforms,{grid:kt,harvestField:ot,harvestStyle:lt,harvestClock:ut,harvestVisible:st,planField:Qe,planVisible:$e,planCable:et,siteCorners:{value:Nt.texture},siteVisible:Nt.visible,siteClock:Pt,siteMint:{value:Be.building},siteAmber:{value:Be.queued},cursorPad:Lt,cursorHue:Rt,shore:Ft,siteLost:{value:Be.offline},siteDamage:{value:Be.damage}}),e.fragmentShader=Bt+e.fragmentShader.replace(`#include <alphamap_fragment>`,`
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
          ${Ot}
        }
      }
    `).replace(`#include <opaque_fragment>`,`
      castFloorLight(outgoingLight, receiver, shelf);
      #include <opaque_fragment>
    `)}var Ht=-1.35;function Ut(e){kt.value=Number(e)}var Wt=`      float wave=sin(p.x*1.6+p.y*.8)*sin(p.y*2.3)+.6*sin(p.x*4.3-p.y);
      float grain=fract(52.982*fract(dot(floor(p*12.),vec2(.06711,.005837))));
      diffuseColor.rgb*=1.+.026*wave+.045*(grain-.5);
      if(here.y<-.1) {
        diffuseColor.rgb*=1.+.12*sin(p.y*4.+.4*wave)+.08*wave;
        diffuseColor.rgb+=.28*smoothstep(.95,1.,sin(p.y*8.+wave*.4))*smoothstep(.72,1.,sin(p.x*3.4+p.y));
      }`;function Gt(e,t){let n=new L({vertexColors:!0,roughness:.92,side:2});return(e||t)&&(n.customProgramCacheKey=()=>(e?.key??`quarry`)+(t?`-recess`:``)),n.onBeforeCompile=n=>{t&&(n.uniforms.recess={value:t}),e&&(n.uniforms.finishMask={value:e.mask}),e?.pigment&&(n.uniforms.groundPigment={value:e.pigment}),e?.footprint&&(n.uniforms.footprint={value:e.footprint}),n.vertexShader=`varying vec3 here;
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
      ${e?.paint??Wt}
    `),Vt(n)},n}var Kt=Gt(),qt=new L({vertexColors:!0,side:2,roughness:1}),B=(e,t)=>new T(e[0],t,e[1]),Jt=e=>new P(e).toArray(),Yt=class{positions=[];colours=[];tri(e,t,n,r){this.positions.push(...e.toArray(),...t.toArray(),...n.toArray());let i=Jt(r);this.colours.push(...i,...i,...i)}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}mesh(n){let r=new R;r.setAttribute(`position`,new t(this.positions,3)),r.setAttribute(`color`,new t(this.colours,3)),r.computeVertexNormals();let i=new e(r,n);return i.receiveShadow=!0,i.castShadow=!0,i}},Xt=[`#995044`,`#cc6540`,`#e78443`,`#f8ac5c`,`#f6c27b`,`#d87a44`,`#f49a54`,`#ffc47c`];function Zt(e,t,n,r,i,a){let o=[Ht,-.88,-.47,-.23,.14,.25,.66,1,1.38,1.82,2,2.56,2.78,3.2,3.65,3.85,4.3,4.66,4.93,5.42,5.87,6.1,6.6],s=.22,c=Ht,l=Ht;for(let a=1;a<o.length&&(c<r-s||l<i-s);a++){let u=Math.min(r-s,o[a]),d=Math.min(i-s,o[a]);e.quad(B(t,c),B(n,l),B(n,d),B(t,u),Xt[(a-1)%Xt.length]),c=u,l=d}e.quad(B(t,r-s),B(n,i-s),B(n,i-.11),B(t,r-.11),r>0?`#955730`:`#c78451`),e.quad(B(t,r-.11),B(n,i-.11),B(n,i),B(t,r),a)}function Qt(e,n=qt,r=!1){let i=new Yt,a=[],o=()=>{for(;a.length/2<i.positions.length/3;)a.push(-1,-1)};for(let t=1;t<e.length;t++){let n=e[t-1],s=e[t],c=(e,t)=>B(e.left,e.y).lerp(B(e.right,e.y),t),l=(e,t,l)=>{r&&(o(),a.push(e,n.t,e,s.t,t,s.t,e,n.t,t,s.t,t,n.t)),i.quad(c(n,e),c(s,e),c(s,t),c(n,t),l)};l(0,.045,`#ad6140`),l(.045,.095,`#fff1ab`),l(.095,.905,`#f8b955`),l(.905,.955,`#fff1ab`),l(.955,1,`#ad6140`),Zt(i,n.left,s.left,n.y,s.y,`#ffcd77`),Zt(i,n.right,s.right,n.y,s.y,`#ffcd77`)}let s=Math.sign(e.at(-1).y-e[0].y),c=Math.max(1,Math.round(e.length/Math.max(2,Math.round(e.length/22))));if(s&&e.length>18)for(let t=c;t<e.length-5;t+=c){let n=e[t],r=B(n.right,0).sub(B(n.left,0)).multiplyScalar(.5),a=B(e[t+1].centre,e[t+1].y).sub(B(e[t-1].centre,e[t-1].y)).normalize().multiplyScalar(s*Math.min(1,r.length())),o=(e,t)=>B(n.centre,n.y+.035).addScaledVector(r,e).addScaledVector(a,t);for(let e of[-1,1]){let t=[o(0,.08),o(e*.38,-.32),o(e*.38,-.08),o(0,.32)];e*s>0&&t.reverse(),i.quad(...t,`#fff5ce`)}}for(let t of[e[0],e.at(-1)])Zt(i,t.left,t.right,t.y,t.y,`#ffcd77`);let l=i.mesh(n);return r&&(o(),l.geometry.setAttribute(`uv`,new t(a,2))),l}function $t(e,t,n){let r=new h,i=new Yt,a=new Yt,o=e.ramps.map(t=>ve(e,t)),s=Re(e,o.map(Ee));for(let e of s){let t=me(e.tier),n=e.polygons,r=e.tier===-1?`#17c7d1`:e.tier===0?`#edc692`:[`#94d659`,`#78cb55`,`#a2db4e`,`#8dd752`,`#76ca51`,`#a3d84a`,`#91d647`,`#89da52`,`#afe25a`][e.tier-1];for(let o of n){let n=o.map(e=>e.slice(0,-1).map(([e,t])=>new l(e,t))),s=_.triangulateShape(n[0],n.slice(1)),c=n.flat().map(e=>new T(e.x,t,e.y));for(let[e,t,n]of s)i.tri(c[e],c[n],c[t],r);for(let n of o)for(let i=1;i<n.length;i++)Zt(a,n[i-1],n[i],t,t,e.tier>0?`#57ac3d`:r)}}let c=i.mesh(t||n?Gt(t,n):Kt),u=a.mesh(t?.walls??qt);u.name=`Quarry wall faces`,r.add(c,u),o.forEach((e,n)=>{let i=Qt(e,t?.road,t?.laneUV);i.userData.ramp=n,r.add(i)});let d=xe(e);if(d.length){let e=new Yt;for(let{a:t,b:n,c:r}of d)e.tri(B(t.p,t.y),B(n.p,n.y),B(r.p,r.y),`#9e5746`);let n=e.mesh(t?.walls??qt);n.userData.flareStamps=d.map(e=>e.stamp),r.add(n)}return t?.detail&&r.add(t.detail(s,o)),r}function en(t){t.traverse(t=>{(t instanceof e||t instanceof c)&&t.geometry.dispose()}),t.clear()}function tn(e,t,n){let r=t-1,{min:i,max:a,abs:o,ceil:s,floor:c}=Math,l=(n,i,a,o)=>{let s=4*((i&r)*t+(n&r))+2;e[s]+=(a-e[s])*o+.5};for(let[e,r,o,u]of[[158,154,57,38],[521,72,21,48],[1210,31,8,56],[3600,12,2.4,72]])for(let d=0;d<e;d++){let e=c(n()*t),d=n()*t,f=n()<.83?.21+.31*n():-.66-.51*n(),p=r*(.46+.76*n()),m=o*(.41+.84*n()),h=.12+.62*n(),g=.24+.57*n(),_=128+u*(2*n()-1),v=m*(.03+.072*n())+.55,y=36+40*n();for(let t=0;t+.5<p;t++){let n=(t+.5)/p,r=m*i(1,n/h,(1-n)/(1-h)),o=d+t*f+.41*m*i(n/g,(1-n)/(1-g)),c=1/a(1,.34*r);for(let u=s(o-r);u<=o;u++){let s=o-u,d=a(0,1-s/v)*i(1,6*n,5*(1-n));l(e+t,u,i(250,_+y*d),.87*i(1,(r-s)*c,s+.51))}}}function u(e,t,r,d,f,p,m){let h=t,g=d,_=1,v=0;for(let t=0;t<r;t++){let y=t/r;t>=v&&(v=t+6+c(n()*r*.24),g=d+.63*(n()-.5),_=.37+.63*n(),m&&y>.17&&y<.74&&n()<.21&&u(h,e+t,12+r*n()*.46,-.63+.58*n(),.65*f,!p,!1)),h+=g;let b=i(1,y*7,(1-y)*4),x=f*b*(.77+.23*_),S=x*2.6+.64;for(let n=s(h-S);n<=h+S;n++){let r=h-n,s=a(0,i(1,x+.5-o(r))),u=a(0,i(1,x*1.35+.5-o(r-1.63*x))),d=p?n:c(e+t),f=p?c(e+t):n;u>0&&l(d,f,254,b*u*_*.92),s>0&&l(d,f,7,b*s*.74)}}}for(let e=0;e<78;e++){let e=n()<.32,r=29+160*n()**2;u(n()*t,n()*t,r,e?-.81+.65*n():.22+.32*n(),.56+.78*n(),e,!0)}for(let e=0;e<287;e++){let e=n()*t,r=n()*t,a=.18+n()*.37,u=3+c(8*n());for(let t=0;t<u;t++){let t=32*n(),u=c(e+t),d=r+a*t+13*n(),f=2+7*n(),p=.92+1.51*n();for(let e=0;e<f;e++){let t=d+e*a,n=p*(1-e/f);for(let r=s(t-n);r<=t+n;r++)l(u+e,r,251,.78*i(1,n-o(r-t)))}}}}var{cols:nn,rows:rn}=z;function V(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function an(e,t,n,r=!1){let i=new S(e,t,n);return i.magFilter=f,i.minFilter=O,i.generateMipmaps=!0,i.anisotropy=4,r&&(i.wrapS=i.wrapT=A),i.needsUpdate=!0,i}var on;function sn(){if(on)return on;let e=1024,t=1023,n=V(65123),r=new Uint8Array(e*e*4).fill(128),i=(n,i,a,o,s,c,l,u)=>{let d=l===0?2.75:1.55,f=Math.round(u);for(let p=0;p<a;p++){let m=p/a,h=4*m*(1-m),g=o*Math.min(1,.52+6*m)*(1-m*m)+.47,_=i+s*p-c*h,v=(n+p&t)*4+l,y=d/g;for(let n=Math.ceil(_-g);n<=_+g;n++){let i=(n&t)*e*4+v,a=d-y*Math.abs(_-n);r[i]=a>=1?f:r[i]+(u-r[i])*a+.5}}};for(let t=0;t<2700;t++){let t=Math.floor(e*n()),r=Math.floor(e*n()),a=-.38+.21*Math.sin((t+r)*Math.PI/256)+.26*(n()-.5),o=28+201*n();for(let e=0;e<4;e++)i(t+Math.floor(18*n()),r+8*e,30+n()*76,6+n()*14,a,n()*8,1,o+24*(n()-.5))}for(let t=0;t<14800;t++){let t=Math.floor(e*n()),r=Math.floor(e*n()),a=-.38+.23*Math.sin((t+r)*Math.PI/256)+.4*(n()-.5),o=28+201*n();for(let e=0;e<3;e++)i(t+Math.floor(6*n()),r+3.2*e,6+n()*28,.96+n()*2.5,a,n()*2.8,0,o+24*(n()-.5))}tn(r,e,V(55635));for(let t=0;t<2e4;t++){let r=Math.floor(e*n()),a=Math.floor(e*n()),o=n()**5,s=t<11800?1:.46;i(r,a,s*(2+8*o),s*(1.2+2*o),-.24,0,3,41+n()*68),o>.2&&i(r,a-2*s,s*(2+4*o),s*(.9+2*o),-.25,0,3,159+n()*95)}return on=an(r,e,e,!0),on.name=`Whistlepine / pulled brush and sandstone flecks`,on}function cn(e){let t=nn*12,n=rn*12,r=new Float32Array(t*n),i=new Uint8ClampedArray(t*n*4);for(let i=0;i<n;i++)for(let n=0;n<t;n++)r[n+t*i]=e((n+.5)*2/12,(i+.5)*2/12)/2;for(let e=0;e<n;e++)for(let a=0;a<t;a++){let o=e*t+a,s=r[o],c=0,l=0,u=0;for(let i=1;i<=16;i*=2){let d=a>=i?r[o-i]:-1.35,f=a+i<t?r[o+i]:-1.35,p=e>=i?r[o-i*t]:-1.35,m=e+i<n?r[o+i*t]:-1.35,h=s-Math.min(d,f,p,m),g=Math.max(d,f,p,m)-s;h>.18+.024*i&&(c+=i===16?22:i===8?47:62),g>.16+.024*i&&(l+=Math.min(1,g*.89)*(i===16?82:78)),i<=8&&g>.18&&(u+=92)}let d=o*4;i[d]=c,i[d+1]=l,i[d+2]=u,i[d+3]=255}let a=new Uint8Array(i.buffer);for(let e of[4,t*4]){let n=a.slice();for(let r=e*2;r<a.length-e*2;r++)e===4&&(r%(4*t)<8||r%(4*t)>=4*t-8)||(a[r]=(n[r-2*e]+2*n[r-e]+3*n[r]+2*n[r+e]+n[r+2*e])/9)}let o=an(a,t,n);o.name=`Whistlepine / windward and sheltered edges`;let s=(e,a,o,s,c)=>{let l=e*12-.5,u=a*12-.5,d=s*12,f=Math.max(0,Math.ceil(l-d)),p=Math.min(t-1,Math.floor(l+d)),m=Math.max(0,Math.ceil(u-d)),h=Math.min(n-1,Math.floor(u+d));for(let e=m;e<=h;e++)for(let n=f;n<=p;n++){let a=e*t+n;if(Math.abs(r[a]-o)>.023)continue;let s=1-((l-n)**2+(u-e)**2)/(d*d);s>0&&(i[a*4+3]=Math.min(i[a*4+3],255-c*s*s))}},c;return{tex:o,contact:s,shadeProps:(r,a)=>{if(c)for(let e=0;e<c.length;e++)i[4*e+3]=c[e];else{if(!r.length)return;c=new Uint8Array(t*n);for(let e=0;e<c.length;e++)c[e]=i[4*e+3]}for(let{kind:t,at:[n,i],lift:o,scale:c,yaw:l}of r){if(n<0||n>=nn||i<0||i>=rn)continue;let r=e(n*2,i*2)/2,u=1-k.smoothstep(o/c,0,.54);if(r<0||!u)continue;let d=k.degToRad(l),f=c/2,p=Math.cos(d)*f,m=-Math.sin(d)*f;for(let[e,o,c,l]of ln[t]??[])s(n+e*p,i+e*m,r,o*f,c*u),l||a?.(n+e*p,i+e*m,r,o*f,c*u)}o.needsUpdate=!0},floorAt:(e,n)=>r[Math.floor(e*12)+Math.floor(n*12)*t]}}var ln={tree:[[0,4.14,102,1],[0,2.1,221]],rock:[[-.55,2.49,206],[.84,2.17,191]],bush:[[0,1.85,175]],aqueduct:[-8.34,-2.78,2.78,8.34].map(e=>[e,2.94,221]),arch:[[-5.49,2.88,212],[5.49,2.88,212]],crescent:[[-2.67,2.98,205],[.62,1.42,154]],column:[[0,3.12,208]],seawall:[-3,-1,1,3].map(e=>[e,2.52,195]),turf:[[-.9,2.45,204],[.93,2.46,204]],buoy:[[0,1.89,182]]};function un(e=!1){return`
  vec4 boundary = texture2D(finishMask, p/vec2(${nn}.,${rn}.));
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
`}function dn(e,t=!1){let n=new L({vertexColors:!0,roughness:1,side:2});return n.name=(t?`Orchard Jade / `:`Whistlepine / `)+(e?`packed ochre`:`stone backing`),n.customProgramCacheKey=()=>n.name,n.onBeforeCompile=n=>{n.uniforms.pigment={value:sn()},n.vertexShader=`varying vec3 rockP; varying vec2 grade; varying float onLane;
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
    `)},n}var{hypot:fn,floor:pn,min:mn,max:hn}=Math,gn=T,H=e=>new P(e),_n,vn;function yn(e){let t=new N({vertexColors:!0,side:2});return t.name=e?`Whistlepine / split facets`:`Whistlepine / silk`,t.customProgramCacheKey=()=>t.name,t.onBeforeCompile=e?e=>{e.uniforms.pigment={value:sn()},e.vertexShader=`varying vec2 shale;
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
    `)}:e=>{e.uniforms.pigment={value:sn()},e.vertexShader=`varying vec3 sodP;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
sodP=position;`),e.fragmentShader=`varying vec3 sodP; uniform sampler2D pigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Fine marks roll down the front of a lock rather than ending at
      // the horizontal surface. Same mip chain as the painted sward.
      vec2 uv = vec2(sodP.x+.35*sodP.z, sodP.z-.71*sodP.y);
      vec4 ink=texture2D(pigment,uv*vec2(.18,.29));
      diffuseColor.rgb *= 1.+(ink.r-.5)*.37 + (ink.g-.5)*.27;
    `)},t}function bn(e){let t=new Float32Array(e.length*2);return t.set(e),t}var xn=class{mineral;verts=0;count=0;pos=new Float32Array(12288);col=new Float32Array(12288);idx=new Uint32Array(12288);uv;jade;constructor(e=!1,t=!1){this.jade=t,this.mineral=e,e&&(this.uv=new Float32Array(8192))}push(e,t,n,r=0,i=0){let a=this.verts++,o=a*3;return o===this.pos.length&&(this.pos=bn(this.pos),this.col=bn(this.col),this.uv&&=bn(this.uv)),this.uv&&(this.uv[2*a]=n??e.x-.78*e.z,this.uv[2*a+1]=e.y+.51*r+i),this.pos[o]=e.x,this.pos[o+1]=e.y,this.pos[o+2]=e.z,this.col[o]=t.r,this.col[o+1]=t.g,this.col[o+2]=t.b,a}tri(e,t,n){if(this.count===this.idx.length){let e=this.idx;this.idx=new Uint32Array(e.length*2),this.idx.set(e)}this.idx[this.count++]=e,this.idx[this.count++]=t,this.idx[this.count++]=n}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}mesh(){let t=this.mineral,n=new R;n.setAttribute(`position`,new re(this.pos.subarray(0,this.verts*3),3)),n.setAttribute(`color`,new re(this.col.subarray(0,this.verts*3),3)),this.uv&&n.setAttribute(`uv`,new re(this.uv.subarray(0,this.verts*2),2));let r=this.idx.subarray(0,this.count);n.setIndex(new re(this.verts<=65535?new Uint16Array(r):r,1)),n.computeBoundingSphere();let i=t?vn??=yn(!0):_n??=yn(!1),a=new e(n,i);return a.name=t?`Whistlepine / slab mantle`:`Whistlepine / wind-combed hem`,a.raycast=()=>{},a}},Sn=class{path;length;constructor(e){let t=e[0].s;this.path=e.map(e=>({...e,s:e.s-t})),this.length=this.path.at(-1).s}at(e){let t=this.path,n=0,r=t.length-1;for(e=mn(this.length,hn(0,e));r-n>1;){let i=pn((n+r)*.5);t[i].s>e?r=i:n=i}let i=t[n],a=t[r],o=(e-i.s)/(a.s-i.s||1),s=i.nx+(a.nx-i.nx)*o,c=i.nz+(a.nz-i.nz)*o,l=fn(s,c)||1;return{x:i.x+(a.x-i.x)*o,z:i.z+(a.z-i.z)*o,nx:s/l,nz:c/l,s:e,y:i.y+(a.y-i.y)*o,floor:i.floor+(a.floor-i.floor)*o}}};function U(e,t,n,r=0){return new gn(e.x+e.nx*t-e.nz*r,e.y+n,e.z+e.nz*t+e.nx*r)}var{cols:Cn,rows:wn}=z,{sin:Tn,abs:En,min:W,max:Dn,hypot:On,ceil:kn}=Math,{lerp:An,clamp:jn,smoothstep:G}=k;function Mn(e,t){let n=[],r=[],i=e.at(-1),a=t(i);for(let o of e){let e=t(o);if(a*e<0){let t=a/(a-e),s=[An(i[0],o[0],t),An(i[1],o[1],t)];n.push(s),r.push(s)}e>=0&&n.push(o),e<=0&&r.push(o),i=o,a=e}for(let t of[n,r]){let n=0;for(let e=0,r=t.length-1;e<t.length;r=e++)n+=(t[e][0]-t[r][0])*(t[e][1]+t[r][1]);if(En(n)<.074)return[e]}return[n,r]}var Nn={recess:H(`#532e42`),shale:H(`#7a4d66`),iron:H(`#b35646`),coral:H(`#f2824b`),apricot:H(`#ffb666`),quartz:H(`#ffdda5`)},Pn={recess:H(`#766657`),shale:H(`#ae9b8b`),iron:H(`#d8b697`),coral:H(`#ffe0ba`),apricot:H(`#fff0d3`),quartz:H(`#fff9ec`)};function Fn(e,t,n,r=0){let i=e.x+e.nx*n-e.nz*r,a=e.z+e.nz*n+e.nx*r;return i>.01&&i<Cn-.01&&a>.01&&a<wn-.01&&En(t.heightAt(i*2,a*2)/2-e.floor)<.012}function In(e,t,n){let r=kn(e.length/.17),i=new Float32Array(r+1);for(let a=0;a<=r;a++){let o=e.at(e.length*a/r),s=t([o.x,o.z],[o.nx,o.nz],o.floor),c=.43;if(!n)c=.14;else if(o.floor<-.99)c=.095;else if(o.floor>0&&En(o.floor/.75-Math.round(o.floor/.75))>.002)c=.032;else if(s>.01)c=W(.42,s+.03);else for(let e of[.105,.21,.33,.495])if(!Fn(o,n,e)){c=Dn(.018,e-.136);break}i[a]=c}return t=>{let n=jn(t*r/e.length,0,r),a=W(r-1,Math.floor(n));return An(i[a],i[a+1],n-a)}}function Ln(e,t,n,r,i=!1){let{batch:a,rim:o,offset:s,rng:c,limit:l,site:u}=e,{recess:d,shale:f,iron:p,coral:m,apricot:h,quartz:g}=a.jade?Pn:Nn,_=0,v=0;for(let[e,n]of t)_+=e,v+=n;_/=t.length,v/=t.length;let y=o.at(_),b=y.y-y.floor,x=(c()-.26)*.236,S=(c()-.5)*.17,C=jn(.26+.44*(.57*y.nz-.72*y.nx)+r+.28*(c()-.5),0,1),w=G(C,.147,.88),T=f.clone().lerp(p,.18+.44*C).lerp(m,.81*w).multiplyScalar(.83+.224*c()),E=y.x*.47-y.z*.56+2.89*Tn(_*2.7+v*4.8),D=2.27*Tn(y.z*1.52+y.x*.72+v*7.37+_*.42),O=_+v*1.6,k=(e,t)=>{let r=o.at(e),a=r.y-r.floor,c=.031*Tn(e*3.1+t*5.6)+.012*Tn(e*9.68-t*4.6),u=An(r.y-W(.054,a*.17),r.floor-.003,t)+c*t*(1-t)*4*W(1,a),d=i?.068*(t-v)-.025*(e-_):jn((t-v)*x+(e-_)*S,-.079,.079),f=G(W(e,o.length-e),0,.46),p=G(r.y-u,.07,W(.36,.99*a)),m=Dn(.025,n+d+.075*(t-.34))*(.36+.64*f)*(.18+.82*p),h=s([r.x,r.z],[r.nx,r.nz],u),g=W(m,l(e),r.floor<-.99?.004+.095*(1-G(t,.32,1)):i?.43:.312),y=1-.984*G(h,0,.35)*G(t,.63,.988),b=.032*G(h,.04,.48)*G(t,.48,.93);return{at:e=>U(r,h+b+e*y,u-r.y),raise:g,u:E+e,slope:G(h,0,.71)*(1-.59*t)}},A=e=>{let t=.8*(1-G(e,.025,.31))+.55*G(e,.72,1);return T.clone().lerp(d,t).multiplyScalar(1-.12*e)},j=k(_,v),M=j.at(j.raise);T.lerp(h,.25*j.slope);let N=t.at(-1);for(let e of t){let t=e[0]-N[0],r=e[1]-N[1],o=On(t,r*b);if(o<1e-4){N=e;continue}let s=jn(t/o,-1,1),l=s>.47&&N[1]+e[1]>.17,x=l?G(n,.179,.31)*G(s,.46,.91):0,S=jn(.57*C+.24*s+.13*r,.03,.95),E=Dn(x*(.13+.84*w),l?.23*S:.052*S),P=d.clone().lerp(p,.15+.24*E).lerp(m,.31*E),F=T.clone().lerp(f,.36*(1-S)).lerp(h,E*.86),I=F.clone().lerp(g,E*(.48+.38*w));N[1]>.99&&e[1]>.99&&(F.lerp(d,.64),I.lerp(d,.55));let ee=.89+.114*s+.17*r+c()*.129,te=a.push(M,A(v).multiplyScalar(.982+.018*ee),j.u,j.raise,D),ne=j.slope>0&&Dn(N[1],e[1])>.72,re=Dn(o>.57?3:1,kn(Dn(En(t)/(ne?.223:.48),En(r)*b/.79))),ie=.049+.021*v,L=-1,ae=-1,R=-1;for(let t=0;t<=re;t++){let n=W(.28,.164/o),r=re<3||t===0||t===re?t/re:An(n,1-n,(t-1)/(re-2)),s=An(N[0],e[0],r),c=An(N[1],e[1],r),l=k(s,c),d=.5+.5*Tn(s*9.3+c*17.4+O),f=+(t===0||t===re)*(.59+.41*d),p=ie*(.41+.71*d+1.37*f),m=An(c,v,p),h=k(An(s,_,p),m),g=W(i?.044:.084,h.raise*.38)*f,b=W(l.raise*.74,.017+(.019+.005*x)*d+g),S=a.push(l.at(-.008),P,l.u,0,D),C=a.push(l.at(l.raise-b),F.clone().multiplyScalar(.74+.29*d),l.u,.51*l.raise,D),w=h.at(h.raise-g),T=a.push(w,I.clone().multiplyScalar(.72+.5*d-.31*f),h.u,h.raise,D),E=A(m).multiplyScalar(ee-.135*f).lerp(I,x*.16+.043),j=a.push(w,E,h.u,h.raise,D),M=k(An(s,_,.47),An(c,v,.47)),ne=a.push(M.at(M.raise),A(An(c,v,.47)).multiplyScalar(.69+.31*ee),M.u,M.raise,D);if(t&&(a.quad(L,S,C,ae),a.quad(ae,C,T,R),a.quad(j-5,j,ne,ne-5),a.tri(te,ne-5,ne)),u&&c>=.999&&y.floor>=0&&l.raise>.16){let e=l.at(l.raise);u.contact(e.x,e.z,y.floor,.38,151)}L=S,ae=C,R=T}N=e}}function Rn(e,t,n){let{site:r,batch:i}=e,{recess:a,shale:o,iron:s,coral:c,apricot:l,quartz:u}=i.jade?Pn:Nn;if(!r||t.floor<0||t.y-t.floor<.85||!Bn(t,e))return;for(let e of[-.61,-.3,0,.3,.61])for(let n of[.14,.39,.61])if(!Fn(t,r,n,e))return;let d=V(Math.round(t.x*17683+t.z*72787+t.s*103)),f=.24+d()*.117;for(let e=0;e<3;e++){let p=e===0?f:(.32+.26*d())*f,m=p*(.6+.43*d()),h=e===0?0:(e===1?-.34:.279)*n,g=e===0?.267:.41+.05*d(),_=(e,n,r)=>U(t,g+n*p,r*m-(t.y-t.floor),h+e*p),v=s.clone().lerp(l,.174+.26*d()),y=s.clone().lerp(o,.06+.36*d()),b=y.clone().lerp(a,.65),x=_(0,0,0);r.contact(x.x,x.z,t.floor,p*1.63+.13,196);let S=i.push(_(-.13,0,1.05),v),C=[[-1,-.38],[.49,-.55],[.95,-.22],[.88,.41],[-.61,.62],[-1,.29]],w=-1;for(let e=0;e<=C.length;e++){let[t,r]=C[e%C.length],a=.81-.28*t*n+.15*r,o=v.clone().multiplyScalar(.86+.14*t+.15*r),s=y.clone().lerp(c,.19+.17*t),l=_(t*.63+.13,r*.67,a),d=i.push(_(t,r,-.11),b);i.push(_(t*.88+.09,r*.97,a-.12),s),i.push(l,v.clone().lerp(u,.43)),i.push(l,o),e&&(i.quad(w,d,d+1,w+1),i.quad(w+1,d+1,d+2,w+2),i.tri(S,d+3,w+3)),w=d}}}function zn(e,t,n,r,i){let a=t.length;if(a<.11)return;let o={batch:e,rim:t,offset:n,rng:r,site:i,limit:In(t,n,i)},s=r()*9,c=e=>.5+.109*Tn(s+e*.78)+.09*Tn(2*s-.28*e),l=0,u=0,d=2.1+r()*4,f=1.2+s*.18;for(;l<a-1e-4;){let e=t.at(l),n=e.y-e.floor,p=.94+.31*W(n,2.4)+r()**1.14*1.94,m=W(a,l+p);for(let n=l+.66;n<m;n+=.18){let r=t.at(n);if(r.nx*e.nx+r.nz*e.nz<.812){m=n;break}}a-m<.57&&(m=a);let h=Tn(s+.59*m),g=jn((.38+.35*h+.45*(r()-.5))*n,Dn(-.19*(m-l),u-m+.26),W(.46*(m-l),.51*(a-m))),_=m===a?m:W(a-.25,m+g),v=(l+m)*.5,y=[[l,0],[m,0],[_,1],[u,1]],b=.237*Tn(s+l*.89)+.09*Tn(m*3.1),x=jn(.46+.95*(c(v)-.5)+.38*(r()-.5),.18,.79),S=(c(m)-c(l))/(m-l)+(.134+.54*(r()-.52))/Dn(1,n),C=n>.74&&m-l>.5&&(r()<.74||n>2.42)?Mn(y,([e,t])=>t-x-(e-v)*S):[y],w=Vn(n)*(.226+r()*.121),T=.079+r()*.091,E=C.length===2&&r()<.57,D=v+(r()-.5)*(m-l)*.49;for(let[e,t]of C.entries()){let i=e===0,a=E?i?w:T:i?.079+.182*r():.114+.098*r(),s=m-l>.97&&n>1.25&&r()<.52,c=i?.19:-.226,u=s?n>2.02&&r()<.58?Mn(t,([e,t])=>t-(x+c)-(e-v)*(S-.041)):Mn(t,([e,t])=>e-D-(.55+.24*h)*(t-.5)):[t];for(let[e,t]of u.entries())Ln(o,t,a*(1-e*.34),b+.134*(.5-e))}if(v>f&&m-l>1.28&&n>=1.15&&i){let e=t.at(v),r=(m-l)*.468;if(e.floor>=0&&[l,v-r*.5,v,v+r*.5,m].every(e=>{let n=t.at(e);return Fn(n,i,.09)&&Bn(n,o)})){let t=.232+.406*(.5+.5*Tn(v*3.1+s)),i=.04+.13*En(h),a=[[v-r,t+.035],[v-r*.84,t-i],[v+.36*r,t+.018],[v+r*.63,t+.108],[v+r*1.05,1],[v-r*.54,1]],c={...o,rng:V(Math.round(e.x*73727+e.z*29873))},l=.036+.274*Tn(v*1.86+s),u=r>1.17&&n>1.4&&h>.02?Mn(a,([e,t])=>e-v-r*(.6*t-.16)):[a];for(let[e,t]of u.entries())Ln(c,t,.415-e*.041,l-.166*e,!0);f=v+2.4+3.06*En(h)}}v>d&&v<a-.83&&(Rn(o,t.at(v),r()<.5?-1:1),d=v+3.8+5.4*r()),l=m,u=_}}function Bn(e,t){return t.limit(e.s)>.414&&t.offset([e.x,e.z],[e.nx,e.nz],e.floor)<.001}function Vn(e){return .34+.66*G(e,.31,1.41)}var{cols:Hn,rows:Un}=z,{sin:K,cos:Wn,min:Gn,max:Kn}=Math,{clamp:qn}=k,Jn=T,Yn={under:H(`#41401a`),ivy:H(`#64751d`),moss:H(`#9ca926`),grass:H(`#b6bf39`),reed:H(`#d8bf34`),tip:H(`#ecda53`)},Xn={under:H(`#285633`),ivy:H(`#518d39`),moss:H(`#77b043`),grass:H(`#90cf52`),reed:H(`#a8dd5d`),tip:H(`#c5ed76`)};function Zn(e){return qn(.295+.39*K(e.x*1.42+e.z*.66)+.29*Wn(e.z*2.7-e.x*.74)+.31*K(e.x*.62-e.z*.89)+.11*Kn(0,e.nz-e.nx*.4),0,1)}function Qn(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c}=e.jade?Xn:Yn,l=Math.ceil(t.length/n),u=-1;for(let n=0;n<=l;n++){let d=t.at(n/l*t.length),f=d.s,p=Zn(d),m=.096+.061*p+.047*K(f*5)+.011*r(),h=Gn(.91*(d.y-d.floor),.148+.044*K(f*12.7)+.077*K(f*4.4)+r()*.064),g=o.clone().lerp(a,.44-.33*p).multiplyScalar(.82+.26*r()),_=s.clone().lerp(c,p*p*.61).multiplyScalar(.66+.26*r()),v=e.push(U(d,-.12-r()*.062,-.01),g);if(e.push(U(d,.013+.052*K(f*4.1),.009+p*.013+.019*K(f*4.85)),_),e.push(U(d,m,-.022-r()*.042),g),e.push(U(d,m+.014,-h*.83),g.multiplyScalar(.55)),e.push(U(d,.004,-h),i),n>0)for(let t=0;t<4;t++)e.quad(u+t,v+t,v+t+1,u+t+1);u=v}}function $n(e,t,n,r,i,a,o,s){let c=i.clone().multiplyScalar(.73),l=e.push(t.clone().sub(i),a),u=e.push(t.clone().add(i),a),d=e.push(n.clone().sub(c),o),f=e.push(n.clone().add(c),o),p=e.push(r,s);e.quad(l,u,f,d),e.tri(d,f,p)}function er(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c,tip:l}=e.jade?Xn:Yn,u=Zn(t),d=K(t.x*3.47-t.z*2.35+.7*Wn(t.x*5.2+t.z*6.4)),f=.5+.5*Wn(t.z*5.91+t.x*5.19+1.15*K(t.z*5.6-t.x*1.83)),p=u**1.5,m=.24+.76*f,h=.108+.043*m+.044*u+.026*n(),g=K(5.9*t.s+2.7*d+1.6*f),_=K(21.3*t.s+2.8*g),v=.057*g+.027*_,y=(.64+.47*n())*(.097+.232*m+.061*u),b=Gn(.89*(t.y-t.floor),y),x=.128*d-.039-.147*t.nz-.089*t.nx+.117*(n()-.5)+.101*g,S=.029+.06*f+.044*u+.046*(n()-.3)+.014*_,C=(.057+n()*.039)*(.96+.17*u+.06*_),w=a.clone().lerp(o,.28+.44*u),T=s.clone().lerp(l,p*(e.jade?.61:.67)).multiplyScalar(.67+.34*n()+.114*u),E=w.clone().lerp(s,.7).multiplyScalar(.76+n()*.25),D=w.clone().lerp(T,.15+.31*p),O=i.clone().lerp(w,.33+.19*u),k=(n,r,i,a,o)=>{let s=e.push(U(t,n,r-C*.15,i-a),o);return e.push(U(t,n+C*.17,r+.008,i+a),o.clone().multiplyScalar(.88+.21*u)),s},A=k(-.146-n()*.24,-.018,-x*.22,C*.84,E);k(-.006+v,S,.16*x+.027*_,C,T),k(h+.052+.41*v,-b*.2,x*.55+.035*_,C*.69,D),e.push(U(t,h+.071+.046*K(t.s*16),-b,x+.046*g),O),e.quad(A,A+1,A+3,A+2),e.quad(A+2,A+3,A+5,A+4),e.tri(A+4,A+5,A+6);let j=.41+.24*d+.25*(n()-.5)+.29*g,M=Wn(j),N=-K(j),P=.14+.36*p+.14*n(),F=(r,i,a)=>{let s=U(t,-r,-.014),l=P*(.65+.54*n())*i,d=(.032+n()*.033)*i,f=.095*_+.076*g,m=s.clone().add(new Jn(l*(M*.45-N*f),S*.67,l*(N*.45+M*f))),h=s.clone().add(new Jn(M*l,.041+u*.128*n(),N*l)),v=o.clone().lerp(c,p*.79).multiplyScalar(.81+.3*n());$n(e,s,m,h,new Jn(-N*d,a*d,M*d),E,v.lerp(T,.56),T)};F(.12+.22*n(),1,.35),n()<.94*r*p&&F(.21+.51*n(),.82,.21);let I=.5+.5*K(t.s*27.4+t.x*11-t.z*7),ee=T.clone().lerp(l,.104+.17*I);for(let n of[-1,1]){if(n===1?I>.78*r:I<1-.61*r)continue;let i=(.72+.35*I)*n,a=new Jn(-t.nz*C*.29,.009,t.nx*C*.29),o=.52+.43*I+.235*i,s=w.clone().lerp(T,.11+.27*I);$n(e,U(t,-.036+v,S*1.12,.032*i),U(t,h+.078+.4*v,-.064*b,x*.48+.055*i+.036*_),U(t,h+.122+.033*i,-b*o,x*1.07+.082*i+.05*g),a,ee,T.clone().lerp(D,.24),s)}if(f>.48){let r=new Jn(-t.nz*C*.45,.032,t.nx*C*.45);$n(e,U(t,.042+v,S*1.14,.018),U(t,h+.107,-.109*b,x*.49+.024*_),U(t,h+.143,-b*(.45+.56*n()),x*1.21+.085*d+.025*g),r,T,D,w.clone().lerp(i,.19))}}function tr(e,t,n,r){let i=U(t,.074,-.039),a=H(e.jade?`#aff063`:`#c6d637`),o=H(e.jade?`#489437`:`#79a52a`),s=H(e.jade?`#204f25`:`#304418`);for(let c=0;c<5;c++){let l=(c-2)*.49+n()*.11-.04,u=r*(1.03-.42*l*l)*(.73+.49*n()),d=Math.sin(l*1.32),f=new Jn(t.nx,0,t.nz),p=new Jn(-t.nz,0,t.nx),m=f.clone().multiplyScalar(.65-.2*Math.abs(l)).addScaledVector(p,d*.83),h=p.clone().multiplyScalar(.93).addScaledVector(f,-d).normalize(),g=e=>i.clone().addScaledVector(m,u*(e+.36*K(e*Math.PI))).addScaledVector(p,l*u*e*e*.31).add(new Jn(.047*e*e,u*(.59*e-1.42*e*e),0)),_=s.clone().lerp(o,.38+.32*n()),v=-1,y=-1;for(let t=0;t<=10;t++){let r=.9*(t/10)**.8,i=g(r),c=.017*u*(1-r*.79),l=e.push(i.clone().addScaledVector(h,-c),_),d=e.push(i.clone().addScaledVector(h,c),_);if(t&&e.quad(v,l,d,y),v=l,y=d,!(t<1||t===10))for(let t of[-1,1]){let i=g(r+(t>0?.022:0)),c=(.028+.175*K((r+.1)*2.83))*(1-.22*r)*u,l=g(r+.104).addScaledVector(h,c*t),d=g(r+.064).addScaledVector(h,c*.67*t);d.y+=c*.22,l.y-=c*.069,d.addScaledVector(f,c*.28),l.addScaledVector(f,c*.18);let p=o.clone().lerp(a,.06+.71*n()).multiplyScalar((1-.56*r)*(.75+.17*t)),m=g(r+.052).sub(g(r)).normalize().multiplyScalar(u*(.062+.016*r)),v=e.push(i.clone().addScaledVector(m,-.42),s);e.push(d.clone().sub(m),p.clone().multiplyScalar(.52)),e.push(l,p.clone().multiplyScalar(.64)),e.push(d.clone().add(m),p.clone().multiplyScalar(.62)),e.push(i.clone().addScaledVector(m,.7),_),e.push(d.addScaledVector(f,.025*u),p.clone().multiplyScalar(1.38)),e.tri(v,v+1,v+5),e.tri(v+1,v+2,v+5),e.tri(v+2,v+3,v+5),e.tri(v+3,v+4,v+5),e.tri(v+4,v,v+5)}}}}function nr(e,t,n,r,i,a,o){let{ivy:s,moss:c}=e.jade?Xn:Yn,l=H(e.jade?`#817a71`:`#553d3e`),u=H(e.jade?`#235331`:`#344522`),d=H(e.jade?`#ffedcd`:`#ffa261`),f=H(e.jade?`#fffef4`:`#ffa51f`),p=H(e.jade?`#fff5ce`:`#fbd656`);for(let m=.8+3.1*n();m<t.length-.51;m+=(3.1+4*n())/r){let r=t.at(m),h=r.y-r.floor;if(h<.71||r.floor<-.01||r.x<.6||r.z<.6||r.x>Hn-.6||r.z>Un-.6)continue;let g=a([r.x,r.z],[r.nx,r.nz],r.floor),_=.13*qn(g/.38,0,1),v=(e,t,n)=>U(r,g+n-_,t-h,e),y=(e,t)=>{let n=v(e,0,t);return n.x>.05&&n.z>.05&&n.x<Hn-.05&&n.z<Un-.05&&Math.abs(i(n.x*2,n.z*2)/2-r.floor)<.012};if(![-.53,0,.53].every(e=>y(e,.24)&&y(e,.62)))continue;let b=n()<.5?-1:1,x=.106+.081*n();for(let t=0;t<3;t++){let i=t===0?0:t===1?-.22*b:.255*b,a=.3+.066*n(),s=x*(t===0?1:.4+.27*n()),c=v(i,0,a);o(c.x,c.z,r.floor,.165+1.57*s,187);let u=l.clone().lerp(d,.21+n()*.33),f=e.push(v(i-.046,s*1.14,a),u.clone().lerp(d,.44)),p=-1;for(let t=0;t<=6;t++){let n=t*Math.PI/3,r=Wn(n)*s*1.32,o=K(n)*s,c=u.clone().lerp(l,.24+.22*K(n*2)),d=e.push(v(i+r,-.03,a+o),l);e.push(v(i+.78*r-.025,s*(.77+.22*Wn(n*3)),a+.81*o),c),t&&(e.quad(p,d,d+1,p+1),e.tri(f,d+1,p+1)),p=d}}let S=-.19*b,C=v(S,0,.4);o(C.x,C.z,r.floor,.51,154);for(let t=0;t<17;t++){let t=S+.48*(n()-.5),i=(n()-.5)*.51,a=(.11+.22*n())*(1-Math.abs(i)),o=v(t+i*.54,.76*a,.42),l=v(t+i,.97*a,.415+.091*n()),d=new Jn(-r.nz,.29,r.nx).multiplyScalar(.034+n()*.027);$n(e,v(t,-.018,.27),o,l,d,u,s,c.clone().multiplyScalar(.58+n()*.61))}if(n()<.66)for(let t=0;t<3;t++){let i=S+.16*(t-1),a=v(i,.16+.126*n(),.49),o=new Jn(-r.nz,0,r.nx),c=e.push(v(i-.016,-.014,.39),u);e.push(v(i+.016,-.014,.39),u),e.push(a.clone().addScaledVector(o,.011),s),e.push(a.clone().addScaledVector(o,-.011),s),e.quad(c,c+1,c+2,c+3);let l=e.push(a,p),d=new Jn(-r.nx*.75,.67,-r.nz*.75);for(let n=0;n<=10;n++){let r=n*Math.PI*.2+1.7*t,i=n%2?.031:.057,s=a.clone().addScaledVector(o,Wn(r)*i).addScaledVector(d,K(r)*i);s.y+=n%2?0:.012,e.push(s,n%2?f:p),n&&e.tri(l,l+n,l+n+1)}}}}function rr(e,t,n,r){Qn(e,t,.117/r,n);for(let i=.021;i<t.length;i+=(.062+n()*.081)/r)er(e,t.at(i),n,r);for(let i=.73+n()*3.8;i<t.length-.41;i+=(6.8+n()*9.1)/r){let a=t.at(i);a.floor<-.97||Gn(a.x,Hn-a.x,a.z,Un-a.z)<1.36||a.y-a.floor<.72||n()>.88*r||tr(e,a,n,Gn((a.y-a.floor)*.87,.77+n()*.56))}}var{cols:ir,rows:ar}=z,{abs:or,ceil:sr,floor:cr,max:lr,min:ur,sqrt:dr,round:fr}=Math,q=4,pr=ir*q,mr=ar*q,hr=pr*mr,{smoothstep:gr}=k,_r=1.65;function vr(e,t){return`(1.+vec3(.144,.102,.018)*${e}.r*(.5+.5*dot(${t},vec2(.78,-.62))))
         *(1.-vec3(.51,.42,.27)*${e}.g)`}function yr(){let e=new Uint8Array(hr*4),t=new Uint8Array(e.length);for(let t=0;t<e.length;t+=4)e[t+2]=e[t+3]=128;t.set(e);let n=new S(e,pr,mr,F);n.name=`Whistlepine / pressure and nap`,n.magFilter=n.minFilter=f,n.needsUpdate=!0;let r=new Uint16Array(hr),i=new Uint8Array(hr),a=0;function o(e){i[e]||(i[e]=1,r[a++]=e)}function s(){let t=new Uint8Array(e.length),n=new Uint16Array(hr),r=0;function i(){for(;r;){let e=n[--r];t[e*4]=t[e*4+1]=0,o(e)}}function a(e,i,a,s,c,l,u,d,f){if(a<0)return;let p=lr(0,cr((e-s-u)*q)),m=ur(pr,sr((e+s+u)*q)),h=lr(0,cr((i-c-u)*q)),g=ur(mr,sr((i+c+u)*q));for(let _=h;_<g;_++)for(let h=p;h<m;h++){let p=_*pr+h,m=p*4;if(b&&or(b((h+.5)/q,(_+.5)/q)-a)>.12)continue;let g=(h+.5)/q-e,v=(_+.5)/q-i,y=or(g)-s+l,x=or(v)-c+l,S=lr(y,0),C=lr(x,0),w=dr(S*S+C*C),T=ur(0,lr(y,x))+w-l,E=fr(255*d*(1-gr(T,-.045,u)));if(E<1||(t[m]||(n[r++]=p,o(p)),t[m+1]=lr(t[m+1],fr(f*(1-gr(T,-.23,.29)))),E<=t[m]))continue;t[m]=E;let D=ur(1,E/136)*127/lr(.01,w);t[m+2]=128+fr((g<0?-S:S)*D),t[m+3]=128+fr((v<0?-C:C)*D)}}return{bytes:t,clear:i,stamp:a}}let c=s(),l=s(),u=s(),d=s(),p=[c,l,u,d],m=new Uint16Array(hr),h=new Float32Array(hr),g=new Uint8Array(e.length),_=0;function v(){let o=!1;for(;a;){let n=r[--a],s=n*4;i[n]=0;let c=0,l=0,u=128,d=128;for(let{bytes:e}of p)l=lr(l,e[s+1]),e[s]>c&&(c=e[s],u=e[s+2],d=e[s+3]);(c!==t[s]||u!==t[s+2]||d!==t[s+3]||l!==e[s+1])&&(o=!0,e[s+1]=t[s+1]=l,t[s]=c,t[s+2]=u,t[s+3]=d,c<e[s]?(h[n]||(m[_++]=n),h[n]=_r,g[s]=e[s],g[s+2]=e[s+2],g[s+3]=e[s+3]):(e[s]=c,e[s+2]=u,e[s+3]=d,h[n]&&(h[n]=-1)))}o&&(n.needsUpdate=!0)}function y(r){if(!_||r<=0)return;let i=!1;for(let n=_-1;n>=0;n--){let a=m[n],o=a*4,s=h[a]=lr(0,h[a]-r);s||(m[n]=m[--_]);let c=s/_r,l=c*c*(2-c);for(let n=o;n<=o+3;n++)if(n!==o+1){let r=fr(t[n]+(g[n]-t[n])*l);e[n]!==r&&(e[n]=r,i=!0)}}i&&(n.needsUpdate=!0)}let b,x=(e,t)=>b?.(ur(ir-.001,lr(0,e)),ur(ar-.001,lr(0,t)))??0,C=[];function w(e){C=e,c.clear();for(let{kind:e,at:[t,n]}of C){if(e===`Lake`)continue;let[r,i]=e===`Base`?[ge,ge]:be(e)??[.75,.75];c.stamp(t,n,x(t,n),r/2,i/2,.2,.53,1,247)}v()}let T=[],E=0,D=!1;function O(e){let t=!1,n=0,r=0;for(let i of e){if(i.motion?.phase===`jump`)continue;if(i.motion&&i.motion.lift>.03){r++;continue}let e=fr(i.x*q/2)+fr(i.z*q/2)*(pr+1);T[n]!==e&&(T[n]=e,t=!0),n++}if(r!==E&&(E=r,D=!0),t||n!==T.length){T.length=n,u.clear();for(let e of T){let t=e%(pr+1)/q,n=cr(e/(pr+1))/q;u.stamp(t,n,x(t,n),.465,.465,.17,.51,1,242)}v()}}let k=!1,A=!1,j={bind(e){b=e,w(C),y(1/0)},begin:l.clear,prop(e,t,n,r,i){let a=r*.51;l.stamp(e,t,n,a,a,a,ur(.51,.28+.16*a),ur(1,i/178),0)},end:v,step(e,t,n,r){k||=(d.clear(),!0);let i=.125+.075*r;d.stamp(e/2,t/2,n/2,i,i,i,.31+.12*r,.84+.16*r,31+29*r)}};function M(){d.clear(),A=k=!1,D=E>0,v(),y(1/0)}let N=e=>e>0||D?j.step:void 0;function P(e,t=!1){return(e>0||D)&&(k||A)&&(k||d.clear(),A=k,k=!1,v()),D=!1,y(t?1/0:e),_>0}return{texture:n,pins:w,occupy:O,advance:P,sole:j,sampleFeet:N,reset:M}}var br=`
  uniform sampler2D flood;
  uniform float floodTime;
  const vec2 uBox=vec2(${De.w}.,${De.d}.);
  const vec2 uTexel=1./(uBox*2.);
  #define uField flood
  #define uTime floodTime
  ${Ie}
  ${Ne}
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
`,{cols:xr,rows:Sr}=z,{max:Cr,min:wr,sin:J,cos:Tr,floor:Er}=Math,Dr=class{roots=[];shapes=[];phases=[];bounds=new ae;plant(e,t,n,r,i,a,o,s){this.roots.push(e,t,n,r),this.shapes.push(i,a,o,s);let c=1.12*e-.37*n+.66*J(n*1.67+e*.69),l=1.87*c+n*1.72;this.phases.push(J(c)*32767,Tr(c)*32767,J(l)*32767,Tr(l)*32767);let{min:u,max:d}=this.bounds;u.set(wr(u.x,e),wr(u.y,t),wr(u.z,n)),d.set(Cr(d.x,e),Cr(d.y,t),Cr(d.z,n))}batch(n,r,i){let a=new p;a.setIndex(n.idx),a.setAttribute(`position`,new t(n.pos,3)),a.setAttribute(`color`,new t(n.colour,3)),a.setAttribute(`normal`,new t(n.normals,3)),a.setAttribute(`tier`,new fe(n.tiers,1)),a.setAttribute(`foot`,new t(n.feet,2)),a.setAttribute(`gustPhase`,new u(new Int16Array(this.phases),4,!0)),a.instanceCount=this.roots.length/4,a.setAttribute(`tuft`,new u(new Float32Array(this.roots),4)),a.setAttribute(`sweep`,new u(new Float32Array(this.shapes),4)),a.boundingBox=this.bounds.expandByScalar(1.3),a.boundingSphere=a.boundingBox.getBoundingSphere(new ne);let o=new e(a,r);return o.name=i,o.receiveShadow=!0,o.raycast=()=>{},o}},Or=class{pos=[];colour=[];normals=[];idx=[];tier=0;tiers=[];feet=[];footX=0;footZ=0;point(e,t,n,r,i,a){return this.feet.push(this.footX,this.footZ),this.tiers.push(this.tier),this.pos.push(e,t,n),this.colour.push(r,i,a),this.normals.push(-.05*r,1,.08*(i-.5)*r),this.pos.length/3-1}leaf(e,t,n,r,i,a,o,s){this.footX=e,this.footZ=t;let c=this.point(e,-.055,t-r*.79,0,0,o);this.point(e+.14*n,.12*i,t+r*.9,.1,1,o),s&&(this.point(e+.34*n,.68*i,t+.29*a-r*.94,.48,0,o),this.point(e+.43*n,.76*i,t+.33*a+r*.84,.58,1,o),this.idx.push(c,c+1,c+2,c+2,c+1,c+3));let l=this.point(e+n,i,t+a,1,.58,o);this.idx.push(l-2,l-1,l)}};function kr(){let e=new Or,t=V(230167);for(let[n,r]of[[0,6,9,15],[3,12,5,10],[8,14,1,7],[2,4,11,13]].entries()){e.tier=n;for(let n of r){let r=Er(n/4),i=(n%4-1.5+.7*(t()-.5))*.46-.23,a=(r-1.5+.73*(t()-.5))*.46;e.leaf(i,a,.72+.55*t(),.072+.038*t(),.68+.46*t(),(t()-.5)*.27,.1+.81*t(),n===0||n===10)}}return e}function Ar(){let e=new Or;function t(t,n,r,i,a){let o=e=>({x:t+r*e*(.24+.76*e),y:i*(1.75*e-.75*e*e)-.014,z:n+a*e}),s=-1;for(let t=0;t<=10;t++){let n=t*.1,r=o(n),i=.016-.009*n,a=e.point(r.x-i,r.y+i*.3,r.z,n,.24,2);if(e.point(r.x+i*.62,r.y-i*.6,r.z-i,n,.54,2),e.point(r.x+i*.62,r.y-i*.6,r.z+i,n,.9,2),s>=0)for(let t=0;t<3;t++){let n=(t+1)%3;e.idx.push(s+t,s+n,a+t,a+t,s+n,a+n)}if(s=a,t<7)continue;let c=t%2==0?1:-1,l=t===10?.84:1,u=c*l*(t===10?.033:.113),d=(t,i,a,o)=>e.point(r.x+t*l,r.y+i*l,r.z+u*a,n,o,3),f=d(0,0,0,.4);d(.084,.024,.72,.26),d(.108,.06,.48,1),d(.12,.022,.13,.73),d(.209,.025,.97,.61),e.idx.push(f,f+1,f+2,f,f+2,f+3,f+1,f+4,f+2,f+2,f+4,f+3)}}t(-.18,-.086,.81,.98,-.161),t(.014,.103,.9,.72,.122);for(let t=0;t<7;t++)e.leaf((t%3-1)*.14,(t-3)*.06,.54+.21*J(t*4.4),.04,.42+.14*Tr(t*2),.12*J(t),.72,!0);return e}function jr(e,t,n){let r=new Dr,i=new Dr;for(let a=0;a<75;a++)for(let o=0;o<112;o++){let s=a*112+o,c=Math.imul(s+66,0x9e3779b1),l=V(Math.imul(c^c>>>16,569420461)),u=(o+.5+.38*(l()-.5))*xr/112,d=(a+.5+.38*(l()-.5))*Sr/75,f=e(u*2,d*2);if(f<=0||f/2%.75!=0||t(u*2,d*2)!==`shelf`)continue;let p=f/2,m=(n,r)=>n>=0&&n<xr&&r>=0&&r<Sr&&e(n*2,r*2)===f&&t(n*2,r*2)===`shelf`,h=e=>m(u-e,d-e)&&m(u+e,d-e)&&m(u-e,d+e)&&m(u+e,d+e);if(!h(.21))continue;let g=.42*J(.74*u+.4*d)+.27*Tr(1.59*d-.5*u)+.38*Tr(.65*d-.52*u),_=.5+.24*J(.67*u+.84*d+2*g)+.26*Tr(1.44*d-.57*u),v=.5+.5*J(3.2*(d+.4*u+g)+.56*J(1.8*u-d)),y=.49*_+.51*v,b=(.045+.038*y)*(.9+.2*l()),x=-.36+.245*g+.2*(l()-.5)+.07*J(u*2.7+d),S=(.91+.18*l())*(l()<.5?1:-1),C=h(.54)?.216+.021*y:h(.37)?.164:.099,w=Tr(x),T=J(x);r.plant(u,p,d,b,C*w,C*T,S,y*.83+.17*l());let E=Er(a/8)*14+Er(o/8),D=Math.imul(E+141,0x7183bba3)>>>0;if(o%8!=1+D%6||a%8!=1+(D>>>8)%6||!h(.44)||h(1.62)&&l()>.135)continue;let O=.4+.23*l(),k=.47+.27*l(),A=u+O*1.27*w,j=d+O*1.27*T;m(A,j)&&m(A+.34*T,j-.34*w)&&m(A-.34*T,j+.34*w)&&(i.plant(u,p,d,k,O*w,O*T,S,.35+.65*l()),n(u,d,p,.33,82))}return{lawn:r,oats:i}}function Mr(e,t){let n=t.matrixWorld.elements,r=e.matrixWorld.elements,i=t.projectionMatrix.elements,a=Math.abs(i[0]*r[0]);if(i[15]===1)return a;let o=Math.abs(n[13]-r[13]);return a*Math.abs(n[9])/Cr(.01,o)}var Nr=`
  vec2 fieldSize=vec2(${xr}.,${Sr}.);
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
  contactLight=${vr(`pad`,`push`)};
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
`,Pr=`
  #include <project_vertex>
  // Use the vertex already projected by Three, not a second MVP product.
  float span=projectionMatrix[0][0]*length(modelMatrix[0].xyz)*length(sweep.xy)/max(gl_Position.w,.1);
  // Judge the pair of seedheads by their husks rather than their
  // much longer stems, or they look like lit pixels in the wide shot.
  fidelity=smoothstep(.003,.020,span*(tuft.w>.3 ? .49 : 1.))*clip*detail;
`;function Fr(e,t){return`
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
`}function Ir(e,t,n=!1,r=un(n)){let i=yr();i.pins(e.pins);let a={value:0},o={value:null},s={value:0},c=new L({roughness:.92,side:2,vertexColors:!0}),u={value:new D},d={value:new l},f={value:4};c.name=`Whistlepine / velvet sward`+(n?` / jade`:``),c.customProgramCacheKey=()=>c.name,c.onBeforeCompile=e=>{Object.assign(e.uniforms,{air:u,crosswind:d,pileLevel:f,flood:o,floodTime:s,pads:{value:i.texture},finishMask:{value:t},groundPigment:{value:sn()}});let a=`varying vec3 here; varying vec4 fiber; varying float fidelity; varying vec3 contactLight; varying float rootY;
`;e.vertexShader=a+br+`attribute vec4 tuft, sweep, gustPhase; attribute float tier; uniform vec4 air; uniform vec2 crosswind;
attribute vec2 foot; uniform float pileLevel; uniform sampler2D pads;
`+e.vertexShader.replace(`#include <begin_vertex>`,Nr).replace(`#include <project_vertex>`,Pr),e.fragmentShader=a+`uniform sampler2D finishMask, groundPigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,Fr(n,r)).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),Vt(e,!0)};function p(e,t,n){let{lawn:r,oats:i}=jr(e,t,n);if(!r.roots.length)return;let o=r.batch(kr(),c,c.name),s=NaN;function l(e,t,n){let r=a.value;r!==s&&(u.value.set(.66*Tr(1.95*r),-.66*J(1.95*r),.34*Tr(3.2*r),-.34*J(3.2*r)),d.value.set(.073*Tr(.8*r),.073*J(.8*r)),s=r);let i=Mr(o,n),c=f.value=1+k.clamp((i-.043)/.019,0,3);o.geometry.setDrawRange(0,c<=1?18:c<=2?36:c<=3?48:60)}if(o.onBeforeRender=l,i.roots.length){let e=i.batch(Ar(),c,`Whistlepine / seedheads`);e.onBeforeRender=l,o.add(e)}return o}return{plant:p,clock:a,flood:o,floodTime:s,footprint:i.texture,occupy:i.occupy,pins:i.pins,advance:i.advance,sole:i.sole,sampleFeet:i.sampleFeet,reset:i.reset,dispose:()=>{c.dispose(),i.texture.dispose()}}}var{cols:Lr,rows:Rr}=z,{cos:zr,sin:Br,round:Vr,max:Hr,min:Ur,PI:Wr}=Math,Gr={arch:[-5.49,5.49].map(e=>[e,0,1.24,1.3,.09]),aqueduct:[-8.34,-2.78,2.78,8.34].map(e=>[e,0,1.05,1.25,.09]),column:[[0,0,1.58,1.36,.1]],crescent:[[-2.67,0,1.46,1.38,.1],[.96,.44,.77,.71,.67],[-.24,.12,.52,.56,.47]],seawall:[[-.045,0,4.135,1.09,.1],[4.13,.32,.6,.77,.58]],turf:[[0,0,1.97,1.425,.14]],rock:[[-.48,-.22,1.16,.94,.87],[.88,.37,.9,.72,.68],[-1.34,.66,.48,.5,.46]],tree:[[0,0,.4,.4,.4],[-.65,.14,.53,.51,.5],[.68,.1,.414,.43,.4]],bush:[[-.65,-.26,.53,.4,.39],[.12,.39,.35,.3,.3]],buoy:[[-.33,0,.71,.68,.67],[.61,.12,.51,.51,.5]]},Kr={Base:[0,0,ge,ge,.092],"Evac pylon":[0,0,1.45,1.05,.06],pylon:[0,0,1.025*.84,1.025*.84,.026],turret:[0,0,.8645,.8645,.023]},qr=.32,Jr=.4,Yr=12;function Xr(e){let n=[],i=[],o=[],s=[],c=[];function l(e,t,r,a,s){n.push(e,t,r),o.push(0,1,0),i.push(a,s,0)}for(let[e,t,r,i,a,o]of[[-.083,.036,.51,.019,-.026,.24],[-.061,.014,.66,.022,-.003,.79],[-.031,.019,.88,.025,.022,.62],[.003,.008,1.1,.023,.024,.94],[.036,.021,.89,.028,.044,.48],[.077,.047,.55,.018,.051,.37]]){let u=n.length/3,d=.089-.034*o;l(e-i*.46,-.013,d,0,o),l(e+i*.54,-.007,d+.005,0,o),l(e+.21*a-i*.81,.52*r,.016+.54*t,.5,o-.18),l(e+.27*a+i*.78,.6*r,.02+.59*t,.56,o+.1),l(e+a,r,t,1,o),c.push(u,u+1,u+4),s.push(u,u+1,u+2,u+2,u+1,u+3,u+2,u+3,u+4)}let u=new p;u.setIndex([...c,...s]),u.setDrawRange(c.length,s.length),u.setAttribute(`position`,new t(n,3)),u.setAttribute(`color`,new t(i,3)),u.setAttribute(`normal`,new t(o,3));let d=new b(new Float32Array(Yr*e),Yr);return d.setUsage(a),u.setAttribute(`bunch`,new r(d,4,0)),u.setAttribute(`comb`,new r(d,4,4)),u.setAttribute(`age`,new r(d,4,8)),u.instanceCount=0,u.boundingBox=new ae(new T,new T(Lr,8,Rr)),u.boundingSphere=u.boundingBox.getBoundingSphere(new ne),{g:u,data:d,wide:c.length,near:s.length}}var Zr=`
  vec2 normalOut=comb.xy;
  vec2 along=vec2(-normalOut.y,normalOut.x);
  float tip=color.r;
  float t=clamp((seatTime-age.x)/${qr},0.,1.);
  float spring=t*(1.-t);
  float contact=age.y<0.?1.:1.-smoothstep(0.,${Jr},seatTime-age.y);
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
`;function Qr(e,t,n,r,i){let a=new L({roughness:.92,side:2,vertexColors:!0});return a.name=`Whistlepine / gathered velvet`+(r?` / jade`:``),a.customProgramCacheKey=()=>a.name,a.onBeforeCompile=a=>{Object.assign(a.uniforms,{breeze:e.clock,flood:e.flood,floodTime:e.floodTime,seatTime:i,finishMask:{value:t},groundPigment:{value:sn()},pads:{value:e.footprint}}),a.vertexShader=`varying vec3 here; varying vec2 fleece; varying float rootY;
`+br+`
      attribute vec4 bunch, comb, age;
      uniform float seatTime, breeze;
    `+a.vertexShader.replace(`#include <begin_vertex>`,Zr),a.fragmentShader=`varying vec3 here; varying vec2 fleece; varying float rootY;

      uniform sampler2D finishMask, groundPigment, pads;
    `+a.fragmentShader.replace(`#include <color_fragment>`,`
      vec2 p=here.xz;
      ${n}
      vec2 uvPad=p/vec2(${Lr}.,${Rr}.);
      vec4 pressure=texture2D(pads,uvPad);
      vec2 napDir=(pressure.ba*255.-128.)/127.;
      float raised=smoothstep(.03,.93,fleece.x);
      vec3 turf=diffuseColor.rgb*${vr(`pressure`,`napDir`)};
      turf*=1.+raised*(.38*(fleece.y-.58)-.19);
      turf=mix(turf,${r?`vec3(.42,.82,.16)`:`vec3(.46,.69,.047)`},raised*(.12+.31*fleece.y));
      diffuseColor.rgb=turf;
    `).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),Vt(a,!0)},a}function $r(e,t,n,r,i,a,o,s){let c=e(r*2,i*2)/2,l=[];if(c<=0||r<0||i<0||r>=Lr||i>=Rr)return l;let u=zr(a),d=Br(a),f=(n,r)=>n>=0&&n<Lr&&r>=0&&r<Rr&&t(n*2,r*2)===`shelf`&&e(n*2,r*2)===c*2,p=V(Math.imul(Vr(r*311),40777)^Vr(i*1293));for(let[e,t,a,m,h]of n){let n=r+(e*u+t*d)*o,g=i+(t*u-e*d)*o,_=(a-h)*o,v=(m-h)*o,y=h*o,b=y*Wr*.5;for(let e=0;e<4;e++){let t=[1,0,-1,0][e],r=[0,1,0,-1][e],i=e%2?_:v,a=e%2?v:_,o=2*i+b;if(o<.01)continue;let m=Hr(1,Vr(o/.176)),h=o/m;for(let e=0;e<m;e++){let o=h*(e+.37+.26*p()),m=Hr(0,o-2*i)/y,_=t*zr(m)-r*Br(m),v=r*zr(m)+t*Br(m),b=Ur(o,2*i)-i,x=a*t-b*r+_*y,S=a*r+b*t+v*y,C=n+x*u+S*d,w=g+S*u-x*d,T=_*u+v*d,E=v*u-_*d,D=p()*Wr*2,O=.79+.35*p(),k=(p()-.5)*.088+.058*(-E-.36*T),A=.36+.56*(.5+.24*Br(C*8.92+w*5.7)+.26*Br(w*9.7-C*11.3))+.29*p(),j=s*A*(1+.3*(1.3-A));f(C,w)&&f(C+.16*T,w+.16*E)&&f(C+.14*T-.14*E,w+.14*E+.14*T)&&f(C+.14*T+.14*E,w+.14*E-.14*T)&&l.push(C,c,w,j,T,E,Ur(1.13,h/.18)*(.84+.32*p()),k,0,-1,D,O)}}}return l}function ei(t,n,r,i,a,o,s){let c={value:0},l=Qr(t,r,s,o,c),u=Xr(512),d=!1,f=1/0,p=0,m=!0,h=new e(u.g,l);h.name=l.name,h.receiveShadow=!0,h.visible=!1,h.raycast=()=>{},h.onBeforeRender=(e,t,n)=>{let{g:r,wide:i,near:a}=u;Mr(h,n)<.055?r.setDrawRange(0,i):r.setDrawRange(i,a)};let g=new Map,_=new Map,v=new Map,y=[v,g,_];function b(e,t){let n=new Set,r=c.value;t((t,o,s,c,l,u,f)=>{if(!o)return;n.add(t);let h=e.get(t);if(h&&h.until<0)return;let g=h?.sites??$r(i,a,o,s,c,l,u,f);e.set(t,{sites:g,since:m?r-qr:r,until:-1}),m||(p=r+qr),d=!0});for(let[t,i]of e)i.until<0&&!n.has(t)&&(m?e.delete(t):(i.until=r,f=Ur(f,r+Jr)),d=!0)}function x(e){t.pins(e),b(g,t=>{for(let{kind:n,at:[r,i]}of e)(n===`Base`||n===`Evac pylon`)&&t(n+`:`+r+`:`+i,[Kr[n]],r,i,0,.5,n===`Base`?.174:.127)})}function S(e){b(_,t=>{for(let{kind:n,at:[r,i],yaw:a,lift:o,scale:s}of e)!Gr[n]||o>.035*s||o<-.22*s||t([n,r,i,a,s].join(`:`),Gr[n],r,i,a*Wr/180,s/2,Ur(.175,.145*s))})}let C=[];function w(e){t.occupy(e);let n=0,r=!1;for(let t of e){if(t.kind===`hq`||t.motion&&(t.motion.phase===`jump`||t.motion.lift>.03))continue;let e=(t.x+Lr*2*t.z)*2+Number(t.kind===`turret`||t.kind===`water`);C[n]!==e&&(C[n]=e,r=!0),n++}(r||n!==C.length)&&(C.length=n,b(v,e=>{for(let t of C){let n=Math.floor(t/2),r=t%2?`turret`:`pylon`;e(String(t),[Kr[r]],n%(Lr*2)/2,Math.floor(n/(Lr*2))/2,0,.5,r===`turret`?.118:.133)}}))}function T(){let e=0;for(let t of y)for(let n of t.values())e+=n.sites.length/Yr;e>u.data.count&&(u.g.dispose(),u=Xr(2**Math.ceil(Math.log2(e))),h.geometry=u.g);let{g:t,data:n}=u,r=0;for(let e of y)for(let t of e.values()){n.array.set(t.sites,r);for(let e=r;e<r+t.sites.length;e+=Yr)n.array[e+8]=t.since,n.array[e+9]=t.until;r+=t.sites.length}h.visible=e>0,t.instanceCount=e,n.clearUpdateRanges(),r&&(n.addUpdateRange(0,r),n.needsUpdate=!0),d=!1}function E(e,t=!1){if(t||f<=e){f=1/0;for(let n of y)for(let[r,i]of n)i.until>=0?t||e>=i.until+Jr?(n.delete(r),d=!0):f=Ur(f,i.until+Jr):t&&i.since>e-qr&&(i.since=e-qr,d=!0);t&&(p=0)}d&&T()}function D(e,n=!1){let r=t.advance(e,n),i=c.value+=Hr(0,e);return m=n||e<=0,E(i,m&&d||n&&(p>0||f<1/0)),r||p>i||f<1/0}return x(n),{...t,mesh:h,pins:x,place:S,occupy:w,advance:D,reset:()=>{t.reset(),E(c.value,!0)},dispose:()=>{l.dispose(),t.dispose()}}}var{cols:ti,rows:ni}=z,{hypot:ri,ceil:ii,min:ai,max:oi}=Math,si=()=>0;function ci(e,t,n,r){let i=me(n),a=[],o=0;function s(){a.length>1&&r.push({rim:new Sn(a),tier:n}),a=[]}for(let n=1;n<t.length;n++){let r=t[n-1],c=t[n],l=Te(r,c);if(l<1e-5)continue;let u=(c[1]-r[1])/l,d=(r[0]-c[0])/l,f=ii(l/.14);for(let t=0;t<f;t++){let[n,p]=he(r,c,(t+.5)/f),m=n+.043*u,h=p+.043*d,g=m<0||m>ti||h<0||h>ni?-1.35:e(m*2,h*2)/2,_=e=>{let[t,n]=he(r,c,e/f);return{x:t,z:n,nx:u,nz:d,y:i,floor:g,s:o+l*e/f}},v=a.at(-1);if(v&&(v.nx*u+v.nz*d<.83||Math.abs(v.floor-g)>.39)&&s(),i-g<.19)s();else{if(!a.length)a.push(_(t));else if(v){let e=ri(v.nx+u,v.nz+d);v.nx=(v.nx+u)/e,v.nz=(v.nz+d)/e}a.push(_(t+1))}}o+=l}s()}function li(e,t,n,r){let i=H(`#ffedc8`),a=H(n.jade?`#9b7955`:`#954f38`),o=H(n.jade?`#e7c696`:`#e99b67`),s=H(`#fff9dc`).multiplyScalar(1.16);for(let c of[`left`,`right`]){let l=c===`left`?`right`:`left`,u=[0];for(let e=1;e<t.length;e++){let n=Te(t[e-1][c],t[e][c]);u.push(u[e-1]+n)}let d=u.at(-1);if(d<1e-4)continue;let f=d/oi(1,Math.round(d/1.44)),p=[],m=-1,h=()=>{p.length>1&&r.push({rim:new Sn(p),tier:0,road:!0}),p=[]};for(let r=0;r<t.length;r++){let g=t[r],_=g[c],v=g[l],y=Te(_,v);if(y<.001){h(),m=-1;continue}let[b,x]=_,S=(b-v[0])/y,C=(x-v[1])/y,w=me(ye(e,[b+S*.04,x+C*.04]));g.y-w>.12?p.push({s:u[r],x:b,z:x,nx:S,nz:C,y:g.y,floor:w}):h();let E=t[r-1]??g,D=u[r-1]??0,O=e=>{let t=(e-D)/(u[r]-D||1),p=he(E[c],_,t),h=he(E[l],v,t),b=E.y+(g.y-E.y)*t,x=(t,r,i)=>{let[a,o]=he(p,h,t);return n.push(new T(a,b+r,o),i,e,t*y)},S=ai(e,d-e),C=k.smoothstep(S,0,.62),w=Math.abs(e-f*Math.round(e/f)),O=1-k.smoothstep(w,.005,ai(.032,.19*f)),A=.006+C*ai(.146,.039*y)*(1-.26*O),j=.973+.044*Math.sin(37*Math.floor(e/f)),M=i.clone().multiplyScalar(j).lerp(a,.63*O),N=s.clone().lerp(o,.79*O),P=o.clone().multiplyScalar(c===`right`?.93:.75).lerp(a,.58*O),F=x(.031,.002,a);if(x(.035,A*.8,P),x(.043,A*.972,N),x(.048,A,M),x(.082,A,M),x(.09,A*.955,N),x(.096,A*.78,P),x(.099,.002,a),m>=0)for(let e=0;e<7;e++)n.quad(m+e,F+e,F+e+1,m+e+1);m=F};for(let e=Math.max(1,Math.floor(D/f));e*f<u[r]+.032&&e*f<d-.001;e++){let t=ai(.032,f*.19);for(let n of[e*f-t,e*f,e*f+t])n>D+1e-4&&n<u[r]-1e-4&&O(n)}(!r||u[r]>D+1e-4)&&O(u[r])}h()}}function ui(e,t,n=Ce(e).quarryShelf,r=!1){let i=e.stamps.some(e=>e.flare),a=i?Ce(e,!1,!1).quarryHeight:t,o=i?we(e):void 0,{tex:s,contact:c,shadeProps:l,floorAt:u}=cn(t),d=un(r),f=ei(Ir(e,s,r,d),e.pins,s,t,n,r,d);return f.sole.bind(u),{key:r?`orchard-jade-v1`:`whistlepine-v4`,mask:s,pigment:sn(),footprint:f.footprint,turf:f,shadeProps:e=>{f.sole.begin(),l(e,f.sole.prop),f.sole.end(),f.place(e)},paint:d+`
      vec4 pressure=texture2D(footprint,p/vec2(${ti}.,${ni}.));
      // A soft change of sheen, not a second shadow. It remains readable
      // when the individual blades recede at the strategy camera distance.
      if(here.y>.01){
        vec2 napDir=(pressure.ba*255.-128.)/127.;
        diffuseColor.rgb *= ${vr(`pressure`,`napDir`)};
      } else diffuseColor.rgb *= 1.-vec3(.51,.42,.27)*pressure.g;
    `,walls:dn(!1,r),road:dn(!0,r),laneUV:!0,detail(i,s){let l=new h,u=new xn(!0,r),d=new xn(!1,r);l.name=(r?`Orchard Jade`:`Whistlepine`)+` / contour relief`;let p=[];for(let{tier:e,polygons:t}of i)if(!(e<=0))for(let n of t)for(let t of n)ci(a,t,e,p);for(let t of s)li(e,t,u,p);let m=oi(.12,ai(1,370/(p.reduce((e,t)=>e+t.rim.length,0)||1)));for(let{rim:e,tier:n,road:r}of p){let i=e.path[0],a=Math.round(i.x*18223+i.z*52089+n*78897),s=o&&!r?(e,t,r)=>o(e,t,n,r):si;if(zn(u,e,s,V(a),r?void 0:{heightAt:t,contact:c}),!r){if(rr(d,e,V(a+2297),m),o)for(let t=.08;t<e.length;t+=.18){let n=e.at(t);if(n.floor<-.01)continue;let r=s([n.x,n.z],[n.nx,n.nz],n.floor);r>.03&&c(n.x+n.nx*r,n.z+n.nz*r,n.floor,.57,ai(111,r*131))}nr(d,e,V(a+5327),m,t,s,c)}}u.count&&l.add(u.mesh()),d.count&&l.add(d.mesh());let g=f.plant(t,n,c);return g&&(g.add(f.mesh),l.add(g)),l}}}var di=()=>new T(-.62,1.15,.5).normalize();function fi(e){return e?9889005:0xb9c9ed}function pi(e,t=!1,n=!1){let r=new se,i=new v;e.add(r,r.target,i);function a(e,t=!1){let n=e&&t;r.color.setHex(n?0xfff6df:e?0xffefc6:0xfff1dc),r.intensity=n?2.48:e?2.8:2.6,r.shadow.radius=e?1.75:1,i.color.setHex(n?0xb7e6ff:e?0xb8c8ff:0xcfe6ff),i.groundColor.setHex(n?0xa2c8a9:e?0xf0bc9d:8363850),i.intensity=n?1.37:e?1.42:.7}return a(t,n),{sun:r,setWhistlepine:a}}var mi=-1.05,hi=256,gi=208,_i=8,vi=hi*_i,yi=1664,bi=3,xi=4,Si=10.625;function Ci(t,n=mi,r=-80,i=-104){let a=new Uint8Array(vi*yi).fill(255);function o(e,t){let n=(e.x-r)*_i-.5,o=(e.z-i)*_i-.5,s=(t.x-e.x)*_i,c=(t.z-e.z)*_i,l=Math.ceil(Math.max(Math.abs(s),Math.abs(c))/3);if(!l)return;let u=1/(s*s+c*c);for(let e=0;e<=l;e++){let t=Math.round(n+e/l*s),r=Math.round(o+e/l*c);for(let e=Math.max(1,r-3);e<=Math.min(1662,r+3);e++)for(let r=Math.max(1,t-3);r<=Math.min(2046,t+3);r++){let t=Math.max(0,Math.min(1,((r-n)*s+(e-o)*c)*u)),i=r-n-s*t,l=e-o-c*t,d=e*vi+r;a[d]=Math.min(a[d],Math.round(Math.sqrt(i*i+l*l)*bi))}}}let s=new T,c=new T,l=new T,u=new T,d=new T;function p(e,t){let{index:r,attributes:{position:i}}=e.geometry;if(!i)return;let a=r?.count??i.count;for(let e=0;e+2<a;e+=3){s.fromBufferAttribute(i,r?r.getX(e):e).applyMatrix4(t),c.fromBufferAttribute(i,r?r.getX(e+1):e+1).applyMatrix4(t),l.fromBufferAttribute(i,r?r.getX(e+2):e+2).applyMatrix4(t);let a=s.y>=n,f=c.y>=n,p=l.y>=n;if(a===f&&f===p)continue;let m=a===f?l:a===p?c:s,h=m===s?c:s,g=m===l?c:l;u.lerpVectors(m,h,(n-m.y)/(h.y-m.y)),d.lerpVectors(m,g,(n-m.y)/(g.y-m.y)),o(u,d)}}function m(t,n){if(!t.visible)return;let r=new y;if(t.matrixAutoUpdate?r.compose(t.position,t.quaternion,t.scale):r.copy(t.matrix),r.premultiply(n),t instanceof de){let e=new y;for(let n=0;n<t.count;n++)t.getMatrixAt(n,e),p(t,e.premultiply(r))}else t instanceof e&&p(t,r);for(let e of t.children)m(e,r)}for(let e of t)m(e,new y);for(let e of[1,-1]){let t=e*vi;for(let n=e===1?1:1662;n>=1&&n<1663;n+=e)for(let r=e===1?1:2046;r>=1&&r<2047;r+=e){let i=n*vi+r;a[i]=Math.min(a[i],a[i-e]+bi,a[i-t]+bi,a[i-t-1]+xi,a[i-t+1]+xi)}}let h=new S(a,vi,yi,ue);return h.name=`Tidecut · cliff waterline`,h.minFilter=h.magFilter=f,h.needsUpdate=!0,{texture:h,rect:new D(r,i,hi,gi)}}function wi(){return new C({name:`Tidecut · mineral wash`,fog:!0,uniforms:i.clone(I.fog),vertexShader:`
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
    `})}var{sin:Y,cos:Ti,PI:Ei}=Math,{lerp:Di,smoothstep:Oi}=k,ki=Ei*2,Ai=-2.8,ji=(e,t)=>Math.sign(e)*Math.abs(e)**+t,Mi={x:8.5,y:9,z:-10,width:7.5},Ni=class{xyz=[];bed=[];tris=[];add(e,t,n,r,i=!1){let a=this.xyz.length/3;for(let o=0;o<e;o++)for(let e=0;e<t;e++){let[s,c,l,u,d,f]=r(o,e*ki/t);if(this.xyz.push(s,c,l),this.bed.push(u,d,n,f),!o)continue;let p=a+(o-1)*t+e,m=a+(o-1)*t+(e+1)%t;i?this.tris.push(p,m,p+t,m,m+t,p+t):this.tris.push(p,p+t,m,m,p+t,m+t)}if(!i){let n=a+(e-1)*t;for(let e=1;e<t-1;e++)this.tris.push(n,n+e+1,n+e)}}mesh(n,r){let i=new R;i.setAttribute(`position`,new t(this.xyz,3)),i.setAttribute(`bed`,new t(this.bed,4)),i.setIndex(this.tris),i.computeVertexNormals(),i.computeBoundingSphere();let a=new e(i,r);return a.name=n,a}},Pi=[[8,-3,21.2,-3,-14.1,3.8],[9,2.5,21.5,.4,-14,3.6],[11,6.7,23.8,4,-13.6,3.5],[15,10.2,26.4,7.3,-13.2,3.7],[19,12.6,29.5,9.7,-12.9,3.5],[24,15.1,33.2,11.9,-12.4,3.4],[31,17.5,37,13.3,-12.1,3.1],[39,19.5,41,13.9,-11.4,3],[45,19.6,45,13.3,-11.1,2.95],[50,18.3,48,11.8,-10.9,3.1],[53,15.7,50,9.5,-11,3.3],[55,11.7,51,6.4,-12.1,3.2],[55,6.8,50,3.1,-13.4,3.1],[56,1.8,48,-.6,-14.1,3.35],[58,-3,45,-3,-14.4,3.9]],Fi=[[90,-3,96,-3,-17,2.5],[90.5,1.9,96,.1,-17,2.4],[92,4.9,97,3.1,-17,2.3],[95,6.4,98,4.4,-16.5,2.1],[99,7.9,100,4.9,-16,1.9],[103,9.1,102,4.2,-16,1.8],[105,8.5,103,3.1,-16.2,1.95],[106,4,104,.5,-16.6,2.05],[108,-3,104,-3,-17.2,2.35]];function Ii(e,t,n,r){let i=(t.length-1)*4,a=t===Pi,o=a?36:24,s=e=>new ie(t.map(t=>new T(t[e],t[e+1],t[4]))).getPoints(i),c=s(0),l=s(2);e.add(i+1,o,n,(e,n)=>{let o=e/i,s=Math.min(t.length-2,Math.floor(e/4)),u=Di(t[s][5],t[s+1][5],e/4-s),d=.5+.5*ji(Ti(n),.84),f=ji(Y(n),.81),p=.45*Y(o*27+f*1.6)+.29*Y(11*o-2*n)+.26*Y(47*o+n),m=.29*p+.14*Ti(o*23-4*n),{x:h,y:g,z:_}=l[e].clone().lerp(c[e],d),v=Oi(o,.145,.255)*(1-Oi(o,.68,.81)),y=.142+.046*p-.203*Math.exp(-((o-.41)**2)/.0048),b=d-1+y-(1-v)*.5,x=Oi(b,-.042,.016),S=.27*x-.09*Math.exp(-((b+.054)**2)*450),C=.97*d+.126*Ti(11*o-2.7*d)+.056*p+.063*f+.046*Y(33*o+3*d),w=.765+.235*Oi(d,.09,.43)-.17*Math.exp(-((b+.039)**2)*700),T=a?Math.max(0,g-4):0,E=r?h*r.span+r.east:h,D=g+m+x*.21-.35*T,O=_+(u+m+S)*f-.15*(1-d)-.53*T;return[E+m,r?(D-mi)*r.rise+mi:D,O+(r?.forward??0)*T,C,b,w*(a?Ri(E,g,_,void 0,r?.cliffs):1)]},!0)}var Li=[[-1,1.14],[.02,1.07],[.18,1.01],[.3,.99],[.53,.968],[.61,.96],[.76,.901],[.85,.87],[.89,.873],[.925,.925],[.964,.904],[1,.821],[1.035,.63],[1.054,.31],[1.057,.07]];function Ri(e,t,n,r,i=Vi){let a=0;for(let o of i){if(o===r||t>=o[4])continue;let i=(e-o[0])/o[2],s=(n-o[1])/o[3],c=1-Oi(i*i+s*s,.69,1.58);a=Math.max(a,c*Oi(o[4]-t,0,3.4))}return 1-.225*a}function zi(e,t,n=Vi){let[r,i,a,o,s,c,l,u=0,d=`grass`]=t,f=r*.63+i*.93,p=Math.min(1,a/3,o/3),m=Ti(c),h=Y(c),g=d===`grass`,_=p<.8?12:u>.3?20:32,v=g?Li:[[-1,1.24],[.03,1.01],[.42,.85],[.79,.65],[.96,.43],[1,.09]];e.add(v.length,_,u,(e,c)=>{let[p,_]=v[e],y=.08*Y(3*c+f)+.038*Y(5*c+f*2+p*.65)+.021*Y(7*c-1.6*p),b=.022*Y(8*c+f)*Y(9*p+f),x=g&&s<5?.3:0,S=_*(1+y+b)*(1-x*Math.max(0,p)),C=a*S*ji(Ti(c),.83),w=o*S*ji(Y(c),.83),T=C/a,E=.5*Y(5*c+f)+.3*Y(7*c-f)+.2*Ti(11*c),D=.102*Y(c*2+p*1.5+f)-.04*Y(c*4+p*2),O=Oi(p,.72,1.04),k=p+p*(T*l+.053*Y(3*c+f)*_+(1-O)*D-O*_*.027*E),A=(g?1-.22*Math.exp(-((p-.865)**2)*470):1)+.033*E,j=g?p-.918+.032*E:d===`pebble`?3:-1,M=r+C*m-w*h+.045*a*p*Y(f),N=e===0?Ai:-1.05+(s+1.05)*k,P=i+C*h+w*m+.06*o*p*Ti(f);return[M,N,P,p+.124*T+.094*Y(2*c+f+p*1.5)+.025*E,j,A*(u>.2?1:Ri(M,N,P,t,n))]})}function Bi(e,t){let{x:n,y:r,z:i,width:a}=t,o=a/2+.24,s=r-.15,c=[[Ai,.8,1.06],[1,.07,1.04],[s-.5,-.35,1],[s-.15,-.32,1],[s,-.35,.97],[s,-.63,.93]];e.add(c.length,16,0,(e,t)=>{let[r,a,l]=c[e],u=ji(Ti(t),.12),d=ji(Y(t),.12);return[n+u*o*l,r,i+a+(d-1)*9*.5,r/s-.1,-1,.86]})}var Vi=[[-5.65,-17.75,9.33,8.35,12.3,.12,-.05],[1.52,-14.4,3.26,5.85,9.54,-.07,-.06],[14.9,-15.1,2.8,6,10.2,.09,-.06],[5,-25.5,17,7.3,15.2,.12,-.16],[-15.6,-13.9,11.7,10.3,17,.14,-.29],[-13.65,-2.6,6.45,10.6,9.5,-.17,-.27],[-18.3,9,10.4,13.1,12.9,-.08,.02],[-17.2,20.2,8.4,11.5,9.25,.25,-.086],[-27.5,4.2,11.5,24.5,18.7,-.18,.12],[-20.5,28.2,8.6,8.4,4.75,.29,-.16],[57.9,-15.9,3.3,3.9,5.1,-.2,-.25,.04],[51.96,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[55.4,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[58.9,-13.6,2,2.1,1.6,-.2,-.2,.05,`stone`]],Hi=[[79,-17.5,3.15,2.85,2.45,.19,-.24,.32],[81.1,-17.1,1.91,2.11,1.25,-.15,-.13,.32,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[35.3,-27.1,3.48,2.93,1.84,.15,.13,.41],[59,-37,6.1,4.1,3.1,.02,-.21,.43],[87,-37,2.9,3.25,2.4,.1,-.11,.48],[20.4,-31,9.6,6.8,6,-.19,-.22,.39],[-19,-34,24,16,21,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]];function Ui(e){let t=[[Ai,1.06],[-1.05,1],[-.93,.958],[-.74,.905],[-.51,.844],[-.15,.713],[.42,.51],[.72,.34],[.86,.09]];e.add(t.length,80,0,(e,n)=>{let[r,i]=t[e],a=55+29*Y(n);return[-27+(14.36+1.08*Ti((a-42)*.38)+9.5*Oi(a,59,80))*ji(Ti(n),.54)*i,r,55+(a-55)*i,1-i,2,1]})}var Wi=[[-24,68.9,10.7,8.1,3.76,.18,-.15],[-9.9,43,1.16,1.18,-.19,.31,.16,0,`pebble`],[-8.35,48.6,2.19,1.65,.43,.6,-.21,0,`pebble`],[-8.23,53.3,1.14,.91,-.36,-.23,.04,0,`pebble`],[-10.19,55.8,.74,.56,-.58,.54,-.27,0,`pebble`],[-7.74,61.1,1.66,1.3,.06,.62,.18,0,`pebble`]];function Gi(e=wi(),t){let n=new h;n.name=`Tidecut coast`;let r=t?.lip??Mi;n.userData.tidecutLip={...r};let i=new Ni;Ii(i,Pi,0,t),n.add(i.mesh(`Great arch`,e));let a=new Ni;Bi(a,r);let o=t?.cliffs??Vi;for(let e of o)zi(a,e,o);n.add(a.mesh(`Cascade cliffs`,e));let s=new Ni;Ii(s,Fi,.36);for(let e of t?.islands??Hi)zi(s,e,o);n.add(s.mesh(`Distant arcades`,e));let c=new Ni;Ui(c);for(let e of Wi)zi(c,e,o);return n.add(c.mesh(`Golden strand`,e)),n}function Ki(e){for(let t of e){let e;if(t.traverse(t=>{let n=t.userData.tidecutLip;n&&!e&&[n.x,n.z,n.y,n.width].every(Number.isFinite)&&n.width>0&&n.y>-1.05&&(e=n)}),e)return e}return null}function qi(e){let n=new ie([[-.02,-8.75],[.06,-3],[.08,-.8],[.02,-.05],[-.15,.45],[-.55,.7],[-1.4,.95],[-4,1.2],[-7,1.35],[-10.65,1.55]].map(([t,n])=>new T(e.x,e.y+t*(e.y-mi+.6)/10.65,e.z+n))),r=[],i=[],a=[];for(let t=0;t<=54;t++){let o=t/54,s=n.getPointAt(o),c=n.getTangentAt(o);for(let n=0;n<=42;n++){let l=n/42*2-1,u=l*(e.width/2+.05+.14*o+.25*o**6+.07*Math.cos(o*10)),d=.082*Math.cos(13*l+o*3)+.038*Math.sin(29*l-o*4)-.078*l*l-.51*l**20;if(r.push(s.x+u,s.y+d*c.z,s.z-d*c.y),i.push(n/42,o),t&&n){let e=t*43+n,r=e-42-2;a.push(r,e-1,e,r,e,r+1)}}}let o=new R;return o.setAttribute(`position`,new t(r,3)),o.setAttribute(`uv`,new t(i,2)),o.setIndex(a),o}var Ji=`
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
}`,Yi=`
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
}`;function Xi(e,t,r){let a=new C({fog:!0,uniforms:{...i.clone(I.fog),clock:e},vertexShader:`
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
      }`}),o=new n(1,12,8),s=new de(o,a,62),c=new u(new Float32Array(248),4),l=new y,d=e=>k.euclideanModulo(Math.sin(e*83.03+16)*11487,1);for(let e=0;e<62;e++){let t=e>=34,n=e>=12&&!t,i=t?d(e+80):n?(e-12)/21:e/11,a=t?.045+.064*d(e):n?.22+.42*d(e):.56+.59*d(e),o=(i-.5)*(r+1.52)+.36*(d(e+8)-.5);l.makeScale(a,a*(t?1.32:n?.66:1.03),a*.88),l.setPosition(o,t?-.18:(n?.03:.19)+.43*d(e+70),(n?.72:.05)+d(e+40)*.66),s.setMatrixAt(e,l),c.setXYZW(e,d(e+2),(t?.89:.44)+.35*d(e+1),t?1.2+1.55*d(e+7):0,o*.28)}return o.setAttribute(`beat`,c),s.name=`Tidecut · tumbling spray`,s.position.set(t.x,mi,t.y),s.computeBoundingSphere(),s.boundingSphere.radius+=3,s}function Zi(t,n,r){let a=Ki(r);if(!a)return null;let o=new l(a.x,a.z+1.55),s=new e(qi(a),new C({fog:!0,side:2,uniforms:{...i.clone(I.fog),clock:t,ink:n},vertexShader:Ji,fragmentShader:Yi}));return s.name=`Tidecut · arcade falls`,{curtain:s,spray:Xi(t,o,a.width),pool:o}}function Qi(){let e=new Uint8Array(262144),t=12341,n=e=>e*e*(3-2*e);for(let r=0;r<3;r++){let i=16<<r,a=Uint8Array.from({length:i*i},()=>(t=Math.imul(t,1664525)+0x3c6ef35f|0,t>>>24));for(let t=0;t<256;t++){let o=t*i/256,s=Math.floor(o)*i,c=(s+i)%(i*i),l=n(o-Math.floor(o));for(let o=0;o<256;o++){let u=o*i/256,d=Math.floor(u),f=(d+1)%i,p=n(u-d),m=a[s+d]*(1-p)+a[s+f]*p,h=a[c+d]*(1-p)+a[c+f]*p;e[(t*256+o)*4+r]=Math.round(m*(1-l)+h*l)}}}let r=new S(e,256,256);return r.name=`Tidecut · ripples`,r.wrapS=r.wrapT=A,r.minFilter=O,r.magFilter=f,r.generateMipmaps=r.needsUpdate=!0,r}var $i=`
#include <fog_pars_vertex>
varying vec2 p;
varying vec2 eye;
void main(){
  p = position.xz;
  eye = cameraPosition.xz - (modelMatrix * vec4(position,1.)).xz;
  vec4 mvPosition = modelViewMatrix * vec4(position,1.);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,ea=`
#include <fog_pars_fragment>
uniform float clock;
uniform sampler2D ink;
uniform sampler2D coastline;
uniform vec4 bounds;
uniform vec2 boardHalf;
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
  float offshore = smoothstep(9.,75.,length(max(abs(p-boardHalf)-boardHalf,vec2(0.))) + (roll-.5)*13.);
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
}`;function ta(...e){return ra(e,mi,48,30)}function na(e,t,n){let r=e.getObjectByName(`Quarry wall faces`),i=new h;return i.scale.copy(e.scale),i.add(r.clone(!1)),ra([i],-.34,t/2,n/2)}function ra(t,n,r,a){let o=new h;o.name=`Tidecut · sea`;let s={value:0},c={value:Qi()},{texture:u,rect:d}=Ci(t,n,r-128,a-104),f=Zi(s,c,t),p=new e(new M(1600,1600).rotateX(-Math.PI/2).translate(r,n,a),new C({fog:!0,uniforms:{...i.clone(I.fog),clock:s,ink:c,boardHalf:{value:new l(r,a)},bounds:{value:d},coastline:{value:u},impact:{value:f?.pool??new l},span:{value:Si}},defines:f?{TIDECUT_FALL:1}:{},vertexShader:$i,fragmentShader:ea}));p.name=`Tidecut · sheltered shelf`,p.renderOrder=10;let m=f?[p,f.curtain,f.spray]:[p];for(let e of m)e.raycast=()=>{},o.add(e);return{group:o,surface:p,update(e){s.value=e},dispose(){u.dispose(),c.value.dispose(),f?.spray.dispose();for(let e of m)e.geometry.dispose(),e.material.dispose()}}}var{sin:ia,cos:aa,min:oa,max:sa,hypot:ca,PI:la}=Math,{lerp:ua,clamp:da}=k,fa=[[0,6,9,20,26,34,37,44,55,60],[0,10,14,21,30,34,44,51,60,64,69,82,88,96],[0,9,14,19,30,33,40,52,60],[0,7,18,23,37,44,48,55,65,68,76,80,89,96]],pa=[[[8,7.2,2.1],[29,13,2.9],[42,4,1.52],[53,8,2.2]],[[8.9,10,2.36],[19,4.7,1.23],[27,10.45,3.07],[33,4.9,2.15],[48,18.75,3.22],[57.5,7.2,1.07],[71,8.5,2.87],[85,5.6,1.5]],[[5,5,1.51],[16,8,2.28],[34,13,2.68],[51,6,1.61]],[[8,11,2.1],[26,7.3,2.74],[42,4.9,1.53],[57,14,3.19],[70,6,1.46],[82,9,2.42]]],ma=[[16,45],[14,36.5,65,88.4],[23,47],[16,33,72]];function ha(e,t,n,r){let i=(e,n)=>new P(t?n:e),a=i(6369090,8416349),o=i(8602713,0xb19982),s=i(0xb75b40,0xd3b697),c=i(0xe17a46,0xf0d8bc),l=i(0xffb978,0xfff2d6),u=i(0xffda90,0xfffaeb),d=i(7832358,4363052),f=i(0xdac547,0x9aca34),p=i(5329186,1925168),m=i(0xffe682,0xfffbed).multiplyScalar(1.47),{w:h,d:g}=De,_=[[0,0],[0,g],[h,g],[h,0]];for(let[t,i]of fa.entries()){let[h,g]=_[t],[v,y]=_[(t+1)%4],b=new T(v-h,0,y-g).normalize(),x=new T(-b.z,0,b.x),S=(e,t,n)=>new T(h+b.x*e+x.x*t,n,g+b.z*e+x.z*t),C=x.dot(r),w=b.dot(r),E=V(58614+t*214751),D=E()*la*2,O=(t,n,r)=>e.point(t,n,.016,-2-r),k=i.map((e,t)=>t===0||t===i.length-1?0:oa((e-i[t-1])*.64,1.25+1.57*E()+.54*ia(e+D))),A=e=>1.06+.38*ia(.32*e+D)+.27*ia(.61*e+1.39),j=(e,t)=>S(e,ua(-.13,A(e),t),-.556-3.98*t-.24*(.52+.47*ia(.46*e+D))*(1-t));function M(t,n,r,i){let d=t[0],f=t[3],p=(d[0]+f[0]+t[1][0]+t[2][0])*.25,m=(d[1]+f[1]+t[1][1]+t[2][1])*.25,h=E(),g=da(.65+.45*C+r*.51+.22*(E()-.5),.065,1),_=o.clone().lerp(s,da(g*1.35,0,1)).lerp(c,g**2).multiplyScalar(.82+.26*E()),v=e=>_.clone().lerp(o,.55*sa(0,(e-.44)/.56)).lerp(a,.35*sa(0,1-e*6)),y=.17*(E()-.41),b=(e,t)=>n+.18*t+da(y*(e-p),-.27,.27),S=O(j(p,m).addScaledVector(x,b(p,m)+.084),v(m),h);for(let n=0;n<4;n++){let[r,c]=t[n],[d,f]=t[(n+1)%4],y=(f-c)*3.98,C=d-r,T=ca(C,y),D=da((C*.89-w*y)/T,0,1),k=n===0,A=k?.74+.22*g:D*.54,M=da(.89+.22*(C-y*w)/T+.12*(E()-.42),.46,1.32),N=k?_.clone().lerp(l,A).multiplyScalar(1.02):o.clone().lerp(s,.34+D*.6),P=T>2.65?[0,.28+.44*E(),1]:[0,1],F=-1;for(let t of P){let n=t===0||t===1,o=ua(r,d,t),g=ua(c,f,t),_=.5+.5*ia(o*26.7+g*7.9+h*3.1),y=(n?.064:.052)+.052*_,C=ua(o,p,y),w=ua(g,m,y),T=(n?.154:.035)*(.36+.84*_),E=j(C,w).addScaledVector(x,b(C,w)-T),D=j(o,g),k=D.clone().addScaledVector(x,sa(.045,b(o,g)-.18-T)),P=O(D,(g===0?s:a).clone().multiplyScalar(.82),h);O(k,N.clone().multiplyScalar(.79+.17*_),h),O(E,N.clone().lerp(u,A*(n?.47:.82)).multiplyScalar(.9+.15*_),h),O(E,v(w).multiplyScalar(M*(n?.93:1.04)).lerp(l,(i?.25:.12)*A),h),F!==-1&&(e.join(F,P,P+1,F+1),e.join(F+1,P+1,P+2,F+2),e.tris.push(S,F+3,P+3)),F=P}}}for(let t=1;t<i.length;t++){let r=i[t-1],o=i[t],c=O(S(r,0,-.55),s,0);O(S(o,0,-.55),s,0),O(S(o,.39,n-1.6),a,0),O(S(r,.39,n-1.6),a,0),e.join(c,c+1,c+2,c+3);let l=e=>[r-e*k[t-1],e],u=e=>[o-e*k[t],e],d=1.04+.48*ia(D+t*1.62)+.48*E(),f=.56*ia(r*.47+D)+.18*(E()-.5);if(o-r<4.2||E()<.34)M([l(0),u(0),u(1),l(1)],d,f,!1);else{let e=.29+.42*E(),t=(E()-.32)*.65,n=da(e+t,.19,.85),r=da(e-t,.16,.84),i=E()<.72;M([l(0),u(0),u(r),l(n)],d*(i?.53:1),f-.35,!1),M([l(n),u(r),u(1),l(1)],d*(i?1.18:.57),f+.32,!0)}}let N=V(t*93+9158);for(let t=1;t<i.length;t++){let n=i[t-1],r=i[t]-n,a=N(),d=r*(.45+.53*N()),f=n+d*.43+(r-d)*N(),p=.72+N()*1.08,m=N()-.34,h=s.clone().lerp(c,.46+.49*N()),g=0;for(let t of[0,.16,.53,.9,1]){let n=f+(t-.5)*d,r=t===0||t===1,i=p*(r?.18:.75+.22*N()),s=.57+.23*N()+.43*(1-t)*m+(r?.37:0),_=O(S(n+.17,-.05,-.563),h,a);if(O(S(n+.08,i,-s),h.clone().lerp(l,r?.05:.54),a),O(S(n,i+.04,-s-.054),c.clone().lerp(u,r?.07:.66),a),O(S(n-.115,i+.13,-s-.177),h,a),O(S(n-.81,.23,-s-1.04),o,a),g)for(let t=0;t<4;t++)e.join(g+t,_+t,_+t+1,g+t+1);g=_}}function P(t,i,a,d,f,p){let m=E(),h=.79+.23*E(),g=.36*E(),_=f-n>1.3?1.26:.14+.13*E(),v=s.clone().lerp(l,.29),y=l.clone().lerp(c,.64).multiplyScalar(h),b=[[-.78,-.91],[.41,-1],[1,-.38],[.94,.37],[.61,.71],[-.35,1],[-.88,.78],[-1,.35]].map(([e,r])=>{e+=.096*(E()-.5),r+=.14*(E()-.5);let o=oa(-.57,f+p*e-.23*r+.09*(E()-.5)),s=t+a*.5*e,c=i+d*r;return{cap:S(s,c,o),lip:S(s-a*.012,c+.046*d,o-.084),root:S(s-_,c+g*d,n-.68)}}),x=O(S(t,i,oa(-.56,f+.11)),y,m);for(let[t,n]of b.entries()){let i=b[(t+1)%b.length],a=i.cap.clone().sub(n.cap).setY(0).normalize(),s=da(.76+(a.z*r.x-a.x*r.z),.1,1),c=v.clone().lerp(o,1-s).multiplyScalar(h),l=y.clone().lerp(u,s*.86),d=e=>{let t=O(e.root,o.clone().multiplyScalar(.72*h),m);return O(e.lip,c,m),O(e.cap,l,m),O(e.cap,y.clone().multiplyScalar(.9+.19*E()),m),t},f=d(n),p=d(i);e.join(f,p,p+1,f+1),e.join(f+1,p+1,p+2,f+2),e.tris.push(x,f+3,p+3)}}function F(t,r,i){let d=r>14,f=r<6,p=d?4:r>9?3:f?1:2,m=.36+.61*E(),h=d?3.4:f?2.84:2.63+.58*E(),g=0,_=[0];for(let e=1;e<p;e++)_.push((e+.57*(E()-.5))/p);_.push(1);let v=_.map((e,a)=>{let o=d?.45+2.84*e:i*(.72+.41*e)+.55*(E()-.5),s=d?.23:m*.77,c=4*e*(1-e),l=t+r*(e-.5),u=h+(.42+.64*m)*c-(d?1.32:.67)*e+.77*(E()-.5),f=d?.46-.12*e:da(u-.65-1.07*m,.23,1.2),g=d?.32:1,_=(a>0&&a<p?.91:.58)+.39*E();return{back:S(l+_,f,oa(-.567,n+o+s)),lip:S(l,u,oa(-.63,n+o-.27*g)),foot:S(l-1.53*_,u+.64,n-.69)}});for(let t=1;t<=p;t++){let r=v[t-1],i=v[t],f=E(),m=t===1||t===p,h=d?.23:1,_=.84+.26*E(),y=.91+.18*E(),b=c.clone().lerp(l,(d?.84:.46)+.14*E()).multiplyScalar(y),S=s.clone().lerp(c,.27+.58*E()).multiplyScalar(y),C=b.clone().lerp(u,.8),w=S.clone().lerp(o,.66),T=(E()-.33)*.57;for(let[t,l]of[0,.068,.26+.46*E(),.925,1].entries()){let u=l===0||l===1,d=t===2,p=(d?.29:u?-.1:.12)+.13*E(),v=r.lip.clone().lerp(i.lip,l).addScaledVector(x,p+T);v.y=oa(-.605,v.y+.16*(E()-.51)+(u?-.11:0));let y=r.back.clone().lerp(i.back,l),D=v.clone().addScaledVector(x,.041+.057*E());D.y-=.023+.083*E();let k=r.foot.clone().lerp(i.foot,l).addScaledVector(x,d?.28:u?-.47:.02),A=D.clone().lerp(k,.65+.21*(E()-.5)).addScaledVector(x,.09),j=(u?.65:d?1.15:1.07)*_,M=O(y,b.clone().multiplyScalar(u?.78:.97),f);if(O(y.clone().lerp(v,.47+.26*(E()-.5)).addScaledVector(x,u?0:.081),b.clone().multiplyScalar((u?.95:1.09)*_),f),O(v,b.clone().multiplyScalar(u?.91:1.02),f),O(v,C.clone().multiplyScalar(u?.69:d?1.07:.93),f),O(D,C.clone().lerp(c,.42),f),O(D,S.clone().multiplyScalar(j),f),O(A,S.clone().lerp(w,.37*h).multiplyScalar(j),f),O(k,o,f),t)for(let t of[0,1,3,5,6])e.join(g+t,M+t,M+t+1,g+t+1);if(u){let t=O(y.clone().addScaledVector(x,-1.14).setY(n-.81),a,f),r=w.clone().lerp(c,l===1?.06:.32),i=O(y,r,f);O(v,m?S:s,f),O(D,r,f),O(A,o,f),O(k,o,f);for(let n=0;n<4;n++)e.tris.push(t,i+n,i+n+1)}g=M}}}for(let[e,n,r]of pa[t])F(e,n,r);for(let r of ma[t]){let t=2.19+E()*.68,i=2.6+2.7*E();P(r,t,i,1.47,n+.46,.17);for(let e of[-1,1])P(r+e*(.39*i+E()*.42),t+.42+.52*E(),.83+1.24*E(),.41+.36*E(),n+.19+.4*E(),-.16);let a=r===36.5||r===45||r===23||r===72,o=a?1.24:r===65?.84:1;for(let s=0;s<6;s++){let c=r+(E()-.5)*i*.64*o,l=t+.32+.41*E(),h=n+.39,g=(.57+.49*E())*o,_=e.point(S(c,l,h),p,.035,.43);for(let t=0;t<8;t++){let n=t*la*.25+E()*.19,r=g*(.67+.55*E()),i=aa(n)*r,o=ia(n)*r,s=r*(.54+.73*E())*(a?.54:1),u=d.clone().lerp(f,.16+.71*E()),p=e.point(S(c+i*.48-o*.28,l+o*.48+i*.28,h+s*.54),d,.025,.5);if(e.point(S(c+i*.47+o*.32,l+o*.47-i*.32,h+s*.55),u,.025,.5),e.point(S(c+i,l+o,h+s),u,.025,.5),e.tris.push(_,p,p+1),a){let t=u.clone().lerp(f,.21);e.point(S(c+.78*i-.24*o,l+.78*o+.24*i,h+s*.96),t,.025,.49),e.point(S(c+.78*i+.25*o,l+.78*o-.25*i,h+s*.81),t,.025,.49),e.join(p,p+1,p+4,p+3),e.tris.push(p+3,p+4,p+2)}else e.tris.push(p,p+1,p+2)}if(s%2==0||a&&s===3){let t=e.point(S(c+.068,l,h-.03),d,.028,.4),n=h+(a?1.29:1.55)*g,r=e.point(S(c+.081,l,n),f,.027,.31);e.tris.push(_,t,r);let i=e.point(S(c+.081,l+.012,n-.014),u,.027,.31);for(let t=0;t<10;t++){let r=t*la*.2,a=g*(t%2?.089:.181);e.point(S(c+.081+a*aa(r),l+.75*a*ia(r),n-.67*a*ia(r)),m,.027,.31),t&&e.tris.push(i,i+t,i+t+1)}e.tris.push(i,i+10,i+1)}}}t===1&&(P(47.94,3.87,3.58,.81,n+2.18,.32),P(52.4,3.28,5.12,.74,n+.94,.69),P(23.86,3.51,2.47,.73,n+.88,.53),P(61.64,2.83,2.72,.94,n+.47,.21),P(34.15,3.61,1.23,.54,n+.31,.13),P(33.54,3.19,.86,.54,n+.21,.13))}}var{sin:ga,cos:_a,max:va,min:ya,PI:ba}=Math,{lerp:xa}=k,Sa=ba*2,Ca=De.w/2,wa=De.d/2,Ta=-3.8,Ea=T,Da=e=>new P(e);function Oa(e,t){let n=(t,n)=>Da(e?n:t);return{inland:t,sunk:n(9655116,9016977),shadow:n(9191757,0xaa988a),face:n(0xd86b44,0xe6c9aa),cap:n(0xffb275,0xfff5dc),sod:n(0x98983b,6532194),sun:n(0xe0c959,0xadce5b),brush:n(6378542,2578753),bark:n(7422251,7426626),leaf:n(7437857,2261573),leafTip:n(0xb3bc30,7717701),ridge:n(0xa886a4,7386786),haze:n(0xf3c3a2,0xb0e9dd),sky:n(0xb2c6ed,8969462),horizon:n(0xfce1d4,0xe0fff5),deep:n(4286338,556418),shallow:n(9677744,4311472),reflection:n(0xe8a166,0xf5dfb9),foam:n(0xffebcc,0xf0ffff)}}var ka=896,Aa=class{shadows;shadow(e,t,n,r){let i=this.shadows??=new Uint8Array(ka*ka),a=(e.x+48)*ka/192,o=(e.z+44)*ka/148,s=t*ka/192,c=n*ka/148;for(let e=va(0,Math.floor(o-c));e<=ya(895,o+c);e++)for(let t=va(0,Math.floor(a-s));t<=ya(895,a+s);t++){let n=((e-o)/c)**2+((t-a)/s)**2,l=e*ka+t;n<1&&(i[l]=va(i[l],r*255*(1-n*n)))}}xyz=[];rgb=[];wash=[];tris=[];point(e,t,n,r){return n<.1&&(e.y=ya(e.y,-.54)),this.xyz.push(e.x,e.y,e.z),this.rgb.push(t.r,t.g,t.b),this.wash.push(n,r),this.xyz.length/3-1}join(e,t,n,r){this.tris.push(e,t,n,e,n,r)}close(e,t){for(let n=0;n<t;n++){let r=e+n,i=e+(n+1)%t;this.join(r,i,i+t,r+t)}}geometry(){let e=new R;return e.setAttribute(`position`,new t(this.xyz,3)),e.setAttribute(`color`,new t(this.rgb,3)),e.setAttribute(`uv`,new t(this.wash,2)),e.setIndex(this.tris),e.computeBoundingSphere(),e}};function ja(e,t){let n=new Aa,r=V(0x927c548f),i=new Ea(-.62,1.15,.5).normalize(),a=(e,a,o,s,c,l,u)=>{let d=new Ea(-a.z,0,a.x),f=c+l,p=(r()-.18)*o*.81,m=(r()-.42)*l*.4,h=.63+r()*.43;n.shadow(e,o*.83+s*.5,s*1.53,.61);let g=[[-.82,-.81],[.63,-.83],[1,-.38],[.94,.69],[.43,1],[-.65,.91],[-1,.55],[-1,-.42]].map(([e,t])=>[e*(.87+.28*r()),t*(.9+.2*r())]),_=t.cap.clone().multiplyScalar(h),v=n.point(new Ea(e.x+a.x*p,f+.035,e.z+a.z*p),_,u,-1);for(let r=0;r<8;r++){let l=g[r],y=g[(r+1)%8],b=a.clone().multiplyScalar((y[1]-l[1])*s).addScaledVector(d,-(y[0]-l[0])*o).normalize(),x=t.shadow.clone().lerp(t.face,.47+.91*b.dot(i)).multiplyScalar(h*(.91+.1*ga(r*3.1+p))),S=(t,r,i,l)=>{let h=e.clone().addScaledVector(a,t[0]*o*i+p*r).addScaledVector(d,t[1]*s*i+s*.45*(1-r));return h.y=xa(c,f,r)+m*t[0]*r,n.point(h,l,u,-1)},C=t.shadow.clone().multiplyScalar(.39*h),w=S(l,0,1.04,C),T=S(y,0,1.04,C),E=S(l,.69,.94,x.clone().multiplyScalar(.77)),D=S(y,.69,.94,x),O=x.clone().lerp(_,.55).multiplyScalar(1+.21*b.dot(i)),k=S(l,.925,.8,O),A=S(y,.925,.8,O),j=S(l,1,.63,_.clone().multiplyScalar(.86)),M=S(y,1,.63,_);n.join(w,T,D,E),n.join(E,D,A,k),n.join(k,A,M,j),n.tris.push(j,M,v)}};function o(e,t,i,a,o,s){e.y<1&&t>.3&&n.shadow(e,t*1.42,t*1.04,.45);let c=t<.39?4:a>.38?5:7,l=r()*Sa,u=0;for(let[d,f]of[[-.7,.46],[-.13,1],[.51,.79],[.94,.34]]){let p=n.xyz.length/3;for(let u=0;u<c;u++){let p=u*Sa/c+l,m=_a(p),h=ga(p),g=f*t*(.91+.19*r()),_=new Ea(e.x+g*m,e.y+i*(d+r()*.13),e.z+g*h*.83),v=va(0,ya(1,.15+d*.94-m*.24+h*.17));n.point(_,o.clone().lerp(s,v),a,.7)}u&&n.close(u,c),u=p}for(let e=1;e<c-1;e++)n.tris.push(u,u+e,u+e+1)}function s(e,r,a,o){let s=r.clone().sub(e).normalize(),c=s.clone().cross(new Ea(0,0,1)).normalize(),l=s.clone().cross(c),u=n.xyz.length/3;for(let s of[e,r])for(let r=0;r<5;r++){let u=c.clone().multiplyScalar(_a(Sa*r/5)).addScaledVector(l,ga(Sa*r/5));n.point(s.clone().addScaledVector(u,s===e?a:a*.54),t.bark.clone().multiplyScalar(.85+.6*u.dot(i)),o,0)}n.close(u,5)}function c(i,a,c){let l=e?.6:1.11,u=(e,t,n)=>new Ea(i.x+e*a,i.y+t*a,i.z+n*a),d=u(l*.24,1.19,.08),f=u(l*1.52,2.38,.22);s(u(0,-.52,0),d,.37*a,c),s(d,f,.27*a,c);let p=e?.81:.54;n.shadow(i,a*1.17,a*.89,.93),n.shadow(u(1.7,-.5,-1),a*2.7,a*1.94,.76),n.shadow(u(2.86,-.5,-1.7),a*2.4,a*1.45,.65);for(let[e,n,i,m]of[[-1.09,1.86,.42,.98],[1.37,2.06,0,1.18],[.77,2.34,-.89,1.13],[-.72,2.59,-.41,1.36],[.12,2.53,.81,1.07],[.54,3.06,.02,1.24]]){let h=u(e+l*1.44,n+.14*r(),i);s(n<2.1?d:f,h,.15*a,c);let g=t.leaf.clone().lerp(t.leafTip,.19+.62*r());o(h,a*m,a*m*p,c,t.brush,g)}o(u(.25,.23,-.27),a*.92,a*.48,c,t.brush,t.leaf)}if(ha(n,e,Ta,i),!t.inland)return Ma(n);let l=t=>{let n=_a(t),r=ga(t),i=(n**8+r**8)**(-1/8),a=e?.92:0,o=ga(t*5+a)+.6*_a(t*8-.4)+.43*ga(t*13)+.18*_a(t*22),s=va(0,_a(t*3+1.86))**18,c=va(0,_a(t*3+1.86))**170,l=9.4+o*1.42+s*3.1+(e?1.56+1.1*_a(t*4):0);return{point:(e,a)=>{let o=ya(1,va(0,e*.055)),s=3.31*ga(t*4+e*.33)*o,u=c*ya(8,va(0,5.9+.18*e))*va(0,1-.0049*e*e);return new Ea(Ca+n*i*(Ca+l+e)+s*r,a-u,wa+r*i*(wa+l+e)-s*n)},mouth:s,cliff:1.53+1.18*(.5+.5*ga(t*7+a))+.52*o,crown:1.5+1.4*_a(t*5+a)+1.2*ga(t*3+1.41)+.68*ga(t*13),sweep:1.35*ga(t*9+1.91)+1.2*ga(t*4+.28),channel:c}},u=0,d=0;for(let e=0;e<=288;e++){let r=Sa*e/288,{point:i,mouth:a,cliff:o,crown:s,sweep:c}=l(r),f=Ta+o,p=f+2.54+.92*s-1.4*a,m=n.xyz.length/3,h=(e,t,a,o,s=1)=>{let c=i(e,t),l=.83+.11*ga(2*r+.19*e)+.087*_a(11*r+.7*e)+.059*ga(31*r);n.point(c,a.clone().multiplyScalar(l),o,s)};if(h(-1.22,-5.8,t.sunk,.13,-1),h(-.42,f-.27,t.face,.17,-1),h(.13,f,t.sun,.15),h(1.33,f+.35,t.sun,.14),h(3.49,f+.58+.17*s,t.sod,.18),h(4.44+.25*c,f+.73+.22*s,t.brush,.23),h(4.78+.25*c,p-.48,t.face,.21,-1),h(5.41+.25*c,p,t.cap,.22,-1),h(5.66+.25*c,p+.08,t.sun,.23),h(7.85+.32*c,p+.34,t.sun,.29),h(10.24+.4*c,p+.84+.32*s,t.sod,.35),h(12.51+.7*c,p+.75+.59*s,t.sun,.42),h(15.82+c,p+.61*s,t.sod,.47),h(19.76+c,.78*c-.28*s,t.sod,.53),h(20.37+c,2+.98*c-.28*s,t.face,.54,-1),h(20.94+c,2.52+c-.28*s,t.sun,.54),h(23.12+c,2+s+c,t.sun,.56),h(28.35+c,1.67*c+3,t.sod,.61),h(36,1.23*s+2,t.sun,.67),h(48,4+c,t.sod,.72),h(68,6+s,t.ridge,.87),h(250,11,t.ridge,1),d=n.xyz.length/3-m,e)for(let e=1;e<d;e++)n.join(u+e-1,u+e,m+e,m+e-1);u=m}let f=(e,t)=>{let n=0,i=e*.42;for(let a=0;a<288;a++){let o=a*Sa/288,s=Sa/288,c=l(o+s).point(0,0).sub(l(o).point(0,0)),u=c.length();for(;i<n+u;){let a=e*(.67+.79*r());t(o+s*(i-n)/u,c.clone().normalize(),a),i+=a}n+=u}};return f(4.3,(e,n,i)=>{let{point:s,cliff:u,crown:d,mouth:f,sweep:p,channel:m}=l(e);if(m>.13)return;let h=Ta+u,g=h+2.54+.92*d-1.4*f;if(a(s(-.34,0),n,i*.68,.95+r()*.91,-4.58,u+.85+r()*.38,.15),d>-.13&&r()<.91&&a(s(5.16+p*.25,0),n,i*.67,1.22,h-.4,2.89+.88*d-1.35*f,.24),r()<.47){let e=s(2,h+.46);for(let i=0;i<4;i++)o(e.clone().addScaledVector(n,i*.63),.56+r()*.53,.49+r()*.55,.18,t.brush,t.leafTip)}if(r()<.48)for(let e=0;e<7;e++)o(s(1.42+r()*1.91,h+.48).addScaledVector(n,r()*2.2),.13+r()*.13,.18,.16,t.sod,t.foam);d>.88&&r()<.54&&c(s(7.2+.33*p,g+.19),.82+r()*.65,.22)}),f(e?9.8:12.4,(t,n)=>{let{point:i,cliff:a,crown:o,mouth:s}=l(t);if(s>.58)return;let u=i(2.94,Ta+a+.58+.15*o);c(u,.83+r()*.67,.15),r()<(e?.78:.41)&&c(u.clone().addScaledVector(n,3.21),.69+r()*.35,.17)}),f(13.5,(e,i)=>{let{point:a,mouth:c,crown:u,sweep:d}=l(e);if(c>.45)return;let f=a(22.7+d,2+u+d-.19),p=Math.floor(2+r()*3);for(let e=0;e<p;e++){let a=f.clone().addScaledVector(i,1.46*e),c=.62+r()*.58;n.shadow(a,1.94*c,c,.65);let l=a.clone().add(new Ea(.58*c,1.39*c,0));s(a.clone().add(new Ea(0,-1.62,0)),l,.25*c,.54),o(l,1.42*c,.92*c,.54,t.brush,t.leaf)}}),Ma(n)}function Ma(e){let t=e.shadows?ka:1,n=new S(e.shadows??new Uint8Array(1),t,t,ue);return n.magFilter=f,n.generateMipmaps=!!e.shadows,n.minFilter=e.shadows?O:f,n.needsUpdate=!0,{geometry:e.geometry(),shade:n}}var Na=`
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
}`;function La(t,n=!1){let r=Oa(t,n),i={value:sn()},{geometry:a,shade:o}=ja(t,r),s=new e(a,new C({side:2,uniforms:{ink:i,shade:{value:o},ridge:{value:r.ridge},haze:{value:r.haze},sky:{value:r.sky},horizon:{value:r.horizon}},vertexShader:Na,fragmentShader:Pa}));return s.name=n?`Whistlepine / uplands`:`Whistlepine / wave-cut banks`,s.renderOrder=9,s.raycast=()=>{},{banks:s,p:r,ink:i,shade:o}}function Ra(t=!1){let n=new h,r={value:0};n.name=t?`Orchard Jade / valley`:`Apricot Daylight / valley`;let{banks:i,p:a,ink:o,shade:s}=La(t,!0),{texture:c,rect:l}=Ci([i],Ta),u=new e(new M(192,148).rotateX(-ba*.5).translate(Ca,Ta,wa),new C({uniforms:{ink:o,clock:r,rect:{value:l},span:{value:Si},line:{value:c},deep:{value:a.deep},shallow:{value:a.shallow},foam:{value:a.foam},reflection:{value:a.reflection}},vertexShader:Fa,fragmentShader:Ia}));return u.name=`Whistlepine / river`,u.renderOrder=10,u.raycast=()=>{},n.add(i,u),{group:n,update(e){r.value=e},dispose(){n.removeFromParent(),n.clear();for(let e of[i,u])e.geometry.dispose(),e.material.dispose();c.dispose(),s.dispose()}}}function za(e){return new C({name:e?`Orchard / chalk headland`:`Apricot / red sandstone headland`,fog:!0,defines:e?{LIMESTONE:1}:{},uniforms:{...i.clone(I.fog),pigment:{value:sn()}},vertexShader:`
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
      }`})}function Ba(n,r){let i=[],a=[],o=[],s=[],c=V(53443),{lerp:l}=k,u=new T,d=new T,f=new T,p=new T;function m(e){let t=d.distanceTo(u),n=Math.floor(t*5.7+c());for(let t=0;t<n;t++){p.lerpVectors(u,d,(t+.17+.66*c())/n);let r=.5+.5*Math.sin(p.x*2.7+p.z*2.1),l=.11+.115*c(),m=-.228+.12*r+.19*c(),h=.156+.14*r+.137*c(),g=.74+.25*c(),_=i.length/3;function v(t,n,r,s){i.push(p.x+t*f.z+r*f.x,p.y+n,p.z-t*f.x+r*f.z),a.push(f.x*.45,.9,f.z*.45),o.push(1,.17,e,s*g)}v(-l,.022,-.042,.87),v(l,.022,-.042,.87),v(m*.42-l*.61,h*.26,.15,1.21),v(m*.42+l*.61,h*.26,.15,1.21),v(m,-h,.256,.61),s.push(_,_+2,_+1,_+1,_+2,_+3,_+2,_+4,_+3)}}for(let t of n.children){if(!(t instanceof e))continue;let n=t.geometry,{position:r,normal:i,bed:a}=n.attributes,o=n.index;for(let e=0;e<o.count;e+=3){let t=o.getX(e),n=a.getZ(t);if(n>.18||a.getY(t)>1.5)continue;let s=0;f.set(0,0,0);for(let t=0;t<3;t++){let n=o.getX(e+t),c=o.getX(e+(t+1)%3);f.x+=i.getX(n),f.z+=i.getZ(n);let p=a.getY(n),m=a.getY(c);if(p<0==m<0)continue;let h=-p/(m-p);(s++===0?u:d).set(l(r.getX(n),r.getX(c),h),l(r.getY(n),r.getY(c),h),l(r.getZ(n),r.getZ(c),h))}s!==2||f.lengthSq()<.04||(f.normalize(),m(n))}}let h=new R;h.setAttribute(`position`,new t(i,3)),h.setAttribute(`normal`,new t(a,3)),h.setAttribute(`bed`,new t(o,4)),h.setIndex(s);let g=new e(h,r);return g.name=`Whistlepine / sea cliff velvet`,g}var Va={east:29,span:.9,rise:.68,forward:.526,lip:{x:32,y:6.03,z:-13.65,width:7.5},cliffs:[[17.6,-22,9.33,8.35,9.72,.12,-.05],[25,-18.05,3.26,5.85,7.36,-.07,-.06],[38.4,-18.75,2.8,6,7.42,.09,-.06],[28.5,-29.3,17,7.3,12.6,.12,-.16],[3.1,-19.5,11.4,9.5,7.34,-.03,.22],[7.6,-15.1,7.1,4.7,3.4,.15,-.14],[-13.7,-16,11.7,10.3,11.4,.14,-.29],[-15.6,-2.6,6.45,10.6,7.8,-.17,-.27],[-20.3,9,10.4,13.1,9.1,-.08,.02],[-18.8,20.2,8.4,11.5,6.25,.25,-.086],[-27.5,4.2,11.5,24.5,12.7,-.18,.12],[-20.5,28.2,8.6,8.4,3.75,.29,-.16],[81.4,-15.9,3.3,3.9,4.6,-.2,-.25,.04],[75.4,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[78.9,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[82.5,-13.6,2.5,2.1,1.6,-.2,-.2,.05,`stone`],[84.9,-13.1,1.32,1.1,.42,.3,-.24,.05,`stone`],[20.4,-13.4,3.3,2.22,2.25,.28,.42,0,`stone`],[23.9,-14.1,2.56,1.56,1.21,.06,-.25,0,`stone`],[40.7,-10.65,2.59,1.54,1.11,-.26,.24,0,`stone`],[-10.65,3,2.6,4.3,2.76,.18,-.21,0,`stone`],[-11.2,6.3,2.45,2.57,3.41,-.49,-.41,0,`stone`],[-10.2,8.3,1.31,1.63,.65,-.27,-.23,0,`stone`],[-11.4,17.3,2.86,3.51,2.64,.51,.22,0,`stone`],[-9.88,20.6,1.31,2.32,1.48,.45,-.11,0,`stone`]],islands:[[61.4,-15.75,2.76,2.31,1.42,.19,-.24,.29],[63.4,-15.1,1.49,1.41,.63,-.15,-.13,.29,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[91,-26.3,2.9,3.25,2.4,.1,-.11,.38],[82,-35,6.1,4.1,3.1,.02,-.21,.43],[-19,-34,24,16,19,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]]};function Ha(t=!1,n=null){if(n===`valley`)return Ra(t);let r=new h,i=new h;r.name=t?`Orchard Jade / coast`:`Apricot Daylight / coast`;let{banks:a,shade:o}=La(t),s=za(t),c=Gi(s,Va);c.add(Ba(c,s));for(let e of c.children)e.raycast=()=>{};i.position.y=Ta-mi,a.position.y=-i.position.y;let l=ta(a,c);return t&&(l.surface.material.defines.ORCHARD_WATER=1),i.add(a,c,l.group),r.add(i),{group:r,update:l.update,dispose(){r.removeFromParent(),r.clear(),a.geometry.dispose(),a.material.dispose(),o.dispose(),s.dispose();for(let t of c.children)t instanceof e&&t.geometry.dispose();l.dispose()}}}var Ua=0,Wa=1,Ga=new T,Ka=new w,qa=new oe,Ja=new T,Ya=new m,Xa=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new eo,this.unassigned=new eo,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new $a(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new T;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,Ga)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===Ua){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new T,t=new T,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,Ka.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){Ka.closestPointToPoint(n.point,!0,Ja);let e=Ja.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,qa.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(qa.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(qa.distanceToPoint(l.point)<0){u.push(Za.create(o,s,c),Za.create(l,s,o),Za.create(l,c,s),Za.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(Za.create(o,c,s),Za.create(l,o,s),Za.create(l,s,c),Za.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===Ua&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=Wa;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===Ua&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=Za.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},Za=class e{constructor(){this.normal=new T,this.midpoint=new T,this.area=0,this.constant=0,this.outside=null,this.mark=Ua,this.edge=null}static create(t,n,r){let i=new e,a=new Qa(t,i),o=new Qa(n,i),s=new Qa(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return Ya.set(e.point,t.point,n.point),Ya.getNormal(this.normal),Ya.getMidpoint(this.midpoint),this.area=Ya.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},Qa=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},$a=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},eo=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},to=class extends R{constructor(e=[]){super();let n=[],r=[],i=new Xa().setFromPoints(e).faces;for(let e=0;e<i.length;e++){let t=i[e],a=t.edge;do{let e=a.head().point;n.push(e.x,e.y,e.z),r.push(t.normal.x,t.normal.y,t.normal.z),a=a.next}while(a!==t.edge)}this.setAttribute(`position`,new t(n,3)),this.setAttribute(`normal`,new t(r,3))}},no=Math.PI*2,ro=2.47;function io(){let e=[],n=[],r=[];function i(t,i,a,o,s,c){let l=t*Math.PI/180,u=Math.cos(l),d=Math.sin(l),f=(e,t,n)=>new T(u*e-d*t*o,n,d*e+u*t*o),p=s-Math.abs(c),m=new to([f(i-.09,-.42,-.22),f(i-.12,.49,-.25),f(a-.34,-.44,-.16),f(a-.22,.39,-.13),f(a,-.27,.3*p),f(a-.06,.37,.45*p),f(a-.31,-.48,.67*p-.47*c),f(a-.38,.46,.74*p+.45*c),f(i+.23,-.52,.86*p-.75*c),f(i+.13,.34,p+c),f(i-.03,-.21,p-.85*c),f(i-.18,.16,.53*p)]),h=m.getAttribute(`position`),g=m.getAttribute(`normal`);for(let t=0;t<h.count;t++){let o=h.getX(t),c=h.getY(t),l=h.getZ(t);e.push(o,c,l),n.push(g.getX(t),g.getY(t),g.getZ(t));let f=-(g.getX(t)*u+g.getZ(t)*d);r.push(.03+.22*f+.47*(a-Math.hypot(o,l))/(a-i)-.23*c/s)}m.dispose()}i(211,1.31,2.44,1.77,3.82,-.5),i(184,1.39,2.53,1.19,3.12,.33),i(160,1.49,2.5,1.15,2.65,.2),i(139,1.38,2.27,.99,1.75,.15),i(243,1.13,2.1,.96,1.32,-.17),i(-37,1.23,2.19,1.37,1.66,.08),i(-10,1.42,2.46,1.37,2.66,-.42),i(17,1.4,2.4,1.09,2.18,-.22),i(40,1.23,2.21,1.15,1.94,.27),i(69,1.22,2.21,1.12,1.55,-.14),i(174,1.92,2.59,.66,.72,-.06),i(144,1.95,2.57,.54,.52,.11),i(124,1.6,2.3,.65,.82,.08),i(57,1.91,2.41,.84,.42,-.05),i(25,1.84,2.5,.66,.72,.15);let a=new s(1,1).scale(1.95,.28,1.87).translate(0,-.058,0);a.computeVertexNormals();let o=a.getAttribute(`position`),c=a.getAttribute(`normal`);for(let t=0;t<o.count;t++){let i=o.getX(t),a=o.getZ(t);e.push(i,o.getY(t),a),n.push(c.getX(t),c.getY(t),c.getZ(t)),r.push(.46-.18*Math.hypot(i,a))}a.dispose();let l=new R;return l.setAttribute(`position`,new t(e,3)),l.setAttribute(`normal`,new t(n,3)),l.setAttribute(`aHeat`,new t(r,1)),l}function ao(e){let n=[],r=[];function i(t,i){let a=n.length/3;for(let o=0;o<=t;o++){let s=o===0||o===t?1:e,c=n.length/3;for(let r=0;r<s;r++)n.push(...i(o/t,r*no/e));if(o>0)for(let n=0;n<e;n++){let i=(n+1)%e,s=a+(o===1?0:n),l=c+(o===t?0:n);o>1&&r.push(s,l,a+i),o<t&&r.push(l,c+i,o===1?a:a+i)}a=c}}function a(){let e=new R;return e.setIndex(r),e.setAttribute(`position`,new t(n,3)),e.computeVertexNormals(),e}return{strand:i,finish:a}}function oo(){let e=ao(32);return e.strand(24,(e,t)=>{let n=.838*Math.sin(Math.PI*e**.68)**.85;return[n*Math.cos(t)+.08*e*e,e*ro,n*Math.sin(t)-.27*e*e]}),e.finish()}function so(){let e=ao(20);for(let t of[-1,1])e.strand(22,(e,n)=>{let r=(1-e)**6,i=e===0||e===1?0:.072+.95*r+.195*e**7+.015*Math.cos(8*e),a=t*(.47+.14*Math.sin(e*3.1))+(t<0?.29*r:.35*(1-e)**2),o=t<0?.29+.72*(1-e)**2+.51*r:.17-.17*(1-e)**2-.32*r;return[a+i*Math.cos(n),e,o+i*Math.sin(n)]});return e.finish()}function co(e,t){return new C({uniforms:{uTime:e},defines:t===`basalt`?{BASALT:1}:t===`ink`?{INK:1}:{},vertexShader:`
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
      }`})}function lo(){let t=new h;t.name=`Cinder Heart`;let n={value:0},r=new e(io(),co(n,`basalt`)),i=new e(oo(),co(n,`core`)),a=new e(so(),co(n,`ink`));r.name=`Broken basalt`,i.name=`Heart`,a.name=`Goo tethers`,t.add(r,i,a);function o(e,r){n.value=e;let o=Math.min(1.44,Math.max(0,r/t.scale.y)),s=Math.sin(e*1.17);i.position.y=1.46+o*.55+.105*s,i.scale.set(1-.009*s,1+.018*s,1-.009*s),a.position.y=o-.155,a.scale.y=i.position.y+.5*i.scale.y-a.position.y,a.rotation.y=.065*Math.sin(e*1.17-.7)}return o(0,0),{group:t,update:o}}function uo(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new R;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=fo(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=fo(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function fo(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new re(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var po=(e,t=.43,n=.17)=>new L({color:e,roughness:t,metalness:n}),mo=po(`#fff4df`),ho=po(`#c9c4b8`),go=po(`#dc443a`),_o=po(`#922d2a`),vo=po(`#ff9c33`),yo=po(`#ffc269`),X=po(`#374857`,.47,.26),bo=po(`#23364e`,.38,.22),xo=po(`#2469be`,.29,.34),So=po(`#4caffb`,.34,.2);xo.emissive.setHex(469856);var Co=new L({color:`#ffbb42`,emissive:`#ff8d0e`,emissiveIntensity:1.04}),wo=new L({color:`#76f5d2`,emissive:`#43d7a4`,emissiveIntensity:.75}),To=new P(`#ffb344`),Eo=2.59,Do=.54,Oo=1.08,ko=-.8,Ao=new L({vertexColors:!0,roughness:.43,metalness:.17}),jo=.33,Mo=1.04,No=`Dockrunner jet `;function Po(e){let t=k.smootherstep(e,2.52,3.57),n=k.smootherstep(e,3.42,4.35),r=k.smootherstep(e,3.55,4.32);return{arm:1.067*t,travel:jo+Mo*n,height:.64+.57*r,pitch:-.14*r}}function Fo(e,t,n,r=0){let i=k.smootherstep(n,3.68,4.42);e.position.y=1.06-.45*k.smootherstep(n,3.55,4.32),e.rotation.x=-.44*(1-i)-.2*r,e.rotation.z=(t===0?-1:1)*(.18*(1-i)+.035*i)-.13*r}var Io=[{x:-1.32,z:Eo,dx:0,dz:1,tint:Co},{x:1.32,z:Eo,dx:0,dz:1,tint:wo},{x:Eo,z:.35,dx:1,dz:0,tint:wo},{x:-2.59,z:.35,dx:-1,dz:0,tint:Co},{x:0,z:-2.59,dx:0,dz:-1,tint:Co}];function Lo(e,t){let n=-1/0,r=Io[0];for(let i of Io){let a=i.dx*e+i.dz*t;(a>n||a===n&&i.x*e>r.x*e)&&(r=i,n=a)}return{x:(r.x+r.dx*.17)*_e,y:Do*_e,z:(r.z+r.dz*.17)*_e}}function Ro(t){let n=new Map;function r(e,t,r=0,i=0,a=0,o=0,s=0,c=0){let l=e.index?e.toNonIndexed():e;if(l!==e&&e.dispose(),(o||s||c)&&l.applyMatrix4(new y().makeRotationFromEuler(new g(o,s,c))),l.translate(r,i,a),t instanceof L&&t!==xo&&t!==Co&&t!==wo){let e=new Float32Array(l.attributes.position.count*3);for(let n=0;n<e.length;n+=3)t.color.toArray(e,n);l.setAttribute(`color`,new re(e,3)),t=Ao}let u=n.get(t);u?u.push(l):n.set(t,[l])}return{box:(e,t,n,i,a=0,o=0,s=0,c=0,l=0,u=0)=>r(new pe(e,t,n,1,Math.min(.15,.23*Math.min(e,t,n))),i,a,o,s,c,l,u),cylinder:(e,t,n,i,a=0,o=0,s=0,c=0,l=0,u=0)=>r(new ce(e,t,n,16),i,a,o,s,c,l,u),add:r,finish:()=>{for(let[r,i]of n){let n=i.length===1?i[0]:uo(i);if(i.length>1)for(let e of i)e.dispose();let a=new e(n,r);a.castShadow=a.receiveShadow=!0,t.add(a)}}}}function zo(e){let n=e.map(({z:e,w:t,bottom:n,top:r})=>{let i=r-n;return[[-.63*t,n,e],[.63*t,n,e],[t,n+.32*i,e],[.95*t,r-.24*i,e],[.62*t,r,e],[-.62*t,r,e],[-.95*t,r-.24*i,e],[-t,n+.32*i,e]]}),r=[],i=[];function a(e,t,n){r.push(...e,...t,...n),i.push(e[0],e[2],t[0],t[2],n[0],n[2])}for(let e=0;e<n.length-1;e++)for(let t=0;t<8;t++){let r=n[e],i=n[e+1],o=(t+1)%8;a(r[t],r[o],i[t]),a(r[o],i[o],i[t])}let o=n[0],s=n.at(-1);for(let e=1;e<7;e++)a(o[0],o[e+1],o[e]),a(s[0],s[e],s[e+1]);let c=new R;return c.setAttribute(`position`,new t(r,3)),c.setAttribute(`uv`,new t(i,2)),c.computeVertexNormals(),c}function Bo(t,n){t.scale.setScalar(_e),n.name=`Dockrunner command ship`;let r=Ro(t);r.box(5.18,.37,5.18,X,0,.185),r.box(5.04,.34,4.96,go,0,.43),r.box(3.43,.22,4.63,ho,0,.64,.04),r.box(2.46,.08,4.62,bo,0,.773,.07),r.box(.66,.34,1.26,X,0,.973,.89),r.box(.43,.11,.08,yo,0,1.012,1.51);for(let e of[-.9,.9])r.box(.34,.18,4.22,X,e,.8,.24),r.box(.135,.035,3.95,yo,e,.91,.24),r.box(.06,.018,2.86,Co,e,.933,.3);for(let e of[-1,1]){let t=e*2.08;r.box(.81,.4,3.36,_o,t,.66,.65),r.box(.66,.24,2.77,X,t,.88,.57),r.box(.75,.37,.45,mo,t,.84,2.09),r.box(.54,.17,.13,Co,t,1.05,2.22),r.box(.72,1.81,1.16,ho,t,1.5,-1.74),r.box(.79,.85,1.25,X,t,1.87,-1.74),r.box(.71,.81,1.03,mo,t,2.57,-1.82,-.12),r.box(.46,.19,.59,X,t,3,-1.81);for(let t of[-1.57,-1.91])r.box(.08,.47,.14,Co,e*2.48,1.9,t);r.cylinder(.48,.48,.73,X,t,Oo,ko,0,0,Math.PI/2),r.cylinder(.35,.35,.13,yo,e*2.46,Oo,ko,0,0,Math.PI/2),r.cylinder(.22,.22,.11,bo,e*2.52,Oo,ko,0,0,Math.PI/2)}let i=-1.87;r.box(2.42,1.23,1.31,bo,0,1.33,i),r.box(2.16,.83,.14,ho,0,1.38,-1.19);for(let e of[1.18,1.42,1.66])r.box(1.33,.115,.16,X,0,e,-1.16);r.cylinder(.91,.97,.45,X,0,2.12,i),r.cylinder(.84,.93,.12,yo,0,2.39,i),r.cylinder(.88,.9,.16,X,0,3.53,i),r.cylinder(.66,.74,.19,ho,0,3.7,i),r.box(.93,.38,.55,X,0,3.8,i),r.box(.58,.14,.59,Co,0,3.83,i),r.box(.5,.07,.29,yo,0,4.01,i);for(let e of[-1,1]){let t=new ie([[.4,3.82],[.96,3.82],[1.29,3.6],[1.35,3.26],[1.35,1.62]].map(([t,n])=>new T(t*e,n,i)));r.add(new x(t,16,.146,10,!1),yo),r.box(.41,.7,.58,X,e*1.35,1.85,i);for(let t of[2.28,3.04])r.cylinder(.196,.196,.16,ho,e*1.35,t,i);r.cylinder(.18,.18,.13,mo,e*.59,3.82,i,0,0,Math.PI/2),r.box(.095,1.11,.15,yo,e*.72,2.94,-1.53)}for(let e of Io){let t=Math.atan2(e.dx,e.dz),n=(n,i,a,o,s,c,l,u=0)=>{let d=new T(s,c,l).applyAxisAngle(new T(0,1,0),t);r.box(n,i,a,o,e.x+d.x,Do+d.y,e.z+d.z,0,t,u)};if(n(.77,.69,.36,mo,0,0,-.099),n(.57,.48,.1,bo,0,0,.103),e.tint===Co)n(.236,.236,.026,Co,0,0,.158,Math.PI/4);else for(let e of[-.11,.1])for(let t of[-1,1])n(.085,.2,.026,wo,e,t*.057,.158,t*.69)}r.finish();let a=new e(new ce(.8,.8,1.04,24),Co);a.position.set(0,2.95,i),a.receiveShadow=!0,t.add(a);let o=[-1,1].map(e=>{let n=new h;n.name=`Dockrunner cradle arm`,n.position.set(e*2.08,Oo,ko),t.add(n);let r=Ro(n);r.box(.72,2.17,.73,_o,0,.86,.48,.49),r.box(.77,1.7,.69,go,0,1.11,.6,.49),r.box(.81,.68,.78,go,0,1.78,.98,.46),r.cylinder(.27,.27,.87,X,0,1.78,.98,0,0,Math.PI/2),r.cylinder(.17,.17,.9,ho,0,1.78,.98,0,0,Math.PI/2),r.finish();let i=new h;i.name=`Dockrunner sliding sleeve`,t.add(i);let a=Ro(i);a.box(.62,.42,1,_o,0,-.054,.5),a.box(.71,.46,.88,go,0,.072,.44),a.box(.19,.035,.23,_o,0,.306,.23),a.box(.105,.04,.16,X,0,.315,.23);for(let e of[.61,.71])a.box(.51,.04,.049,mo,0,.31,e);return a.finish(),{arm:n,sleeve:i}}),s=Ro(n);s.add(zo([{z:-1.3,w:.95,bottom:.83,top:1.91},{z:-1.18,w:1.32,bottom:.65,top:2.17},{z:-.44,w:1.44,bottom:.65,top:2.32},{z:.33,w:1.43,bottom:.67,top:2.18},{z:1.05,w:1.23,bottom:.7,top:1.67},{z:1.75,w:.97,bottom:.81,top:1.35},{z:1.9,w:.66,bottom:.91,top:1.25}]),mo),s.add(zo([{z:-.36,w:1.12,bottom:1.96,top:2.315},{z:.4,w:1.13,bottom:1.83,top:2.232},{z:1.025,w:.95,bottom:1.565,top:1.84},{z:1.155,w:.825,bottom:1.49,top:1.64}]),xo),s.box(.105,.026,.68,So,-.42,2.11,.58,.575),s.add(zo([{z:-1.28,w:.85,bottom:1.75,top:2.005},{z:-.89,w:1.026,bottom:1.97,top:2.371},{z:-.33,w:.95,bottom:2.04,top:2.414},{z:.29,w:.81,bottom:1.97,top:2.286}]),vo);for(let e of[-1,1]){let t=e*1.16;s.box(.31,.28,1.95,vo,t,1.2,.03,.105,e*.155),s.box(.24,.56,.87,vo,e*1.38,1.34,-.67,0,e*.09),s.box(.05,.2,.55,bo,e*1.515,1.37,-.67,0,e*.09),s.box(.77,.54,.49,bo,e*.392,1.1,1.79,.035,-e*.11),s.box(.29,.4,.87,vo,e*1.22,1.27,.64,.22,-e*.22),s.box(.46,.046,.16,mo,e*.34,2.387,-.22,.1)}s.box(.73,.18,1.02,X,0,.59,.53),s.box(1.37,.44,.28,bo,0,1.09,1.82),s.finish();let c=[-1,1].map((e,t)=>{let r=new h;r.name=No+t,r.position.set(e*.78,.61,-.3),n.add(r);let i=Ro(r);return i.cylinder(.38,.47,.22,X,0,-.015),i.cylinder(.45,.43,.35,ho,0,-.23),i.cylinder(.465,.48,.12,vo,0,-.43),i.cylinder(.337,.335,.043,Co,0,-.509),i.cylinder(.215,.215,.047,bo,0,-.524),i.finish(),r}),l=e=>{let t=Po(e);n.position.set(0,t.height,t.travel),n.rotation.x=t.pitch;for(let{arm:e,sleeve:n}of o){e.rotation.x=t.arm;let r=Math.cos(t.arm),i=Math.sin(t.arm);n.position.set(e.position.x,Oo+1.78*r-.98*i,ko+1.78*i+.98*r);let a=n.position.y-1.1,o=2.1-n.position.z;n.rotation.x=Math.atan2(a,o),n.scale.z=Math.hypot(a,o)}c.forEach((t,n)=>Fo(t,n,e))};return l(0),{lamp:a,pose:l}}var{cos:Vo,sin:Ho,PI:Uo}=Math,Wo=96,Go=Uo*2,Ko=-.105,qo=new l(-.82,-.67);function Jo(n,r,i,a={value:0}){let o=[],s=[],c=[],l=[],u=(e,t,n,r,i=1,a=0)=>(o.push(e,t,n),s.push(r.r,r.g,r.b),c.push(i,a),o.length/3-1);function d(e,t,n){for(let r=0;r<n;r++){let i=(r+1)%n;l.push(e+r,t+r,t+i,e+r,t+i,e+i)}}let f=(e,t)=>new P(i?t:e),p=f(0xd38f4e,0xe6be82),m=f(0xffdf8b,0xffebb5),h=f(7557166,7821378),g=f(8225824,6132262),_=f(0xb7d336,0x99dc3f),v=new P(0xfffcde),y=Array.from({length:Wo},(e,t)=>r(Go*t/Wo)),b=Math.min(...y)-.05,x=new T(n.x/2,n.z/2,b/2),S=(e,t)=>Math.min(b-.044,e*.85+.031*Ho(4*t+.24)),w=u(0,Ko,0,v,0,0);for(let e=0;e<Wo;e++){let t=Go*e/Wo,n=S(y[e],t),r=u(Vo(t)*n,Ko,Ho(t)*n,v,0,1);l.push(w,r,e===95?1:r+1)}let E=o.length/3;for(let e=0;e<Wo;e++){let t=Go*e/Wo,n=Vo(t),r=Ho(t),i=y[e],a=S(i,t),o=.77+.19*n-.16*r+.042*Vo(5*t),s=p.clone().lerp(m,.45+.25*Ho(3*t+.9)),c=Math.min(b-.012,a+(i-a)*(.32+.15*Ho(5*t))),l=Math.max(c+.025,a+(i-a)*(.65+.16*Ho(4*t)+.15*Vo(9*t))),d=(e,t,i,a)=>u(n*e,t,r*e,i.clone().multiplyScalar(a));d(a,Ko,h,.9),d(a+(c-a)*.52,-.054,p,o),d(c,.013,s,o+.07),d(l,.016+.006*Ho(6*t),m,o+.1),d(l+(i-l)*.42,.022,g,.69),d(i,.011,_,.78)}for(let e=0;e<Wo;e++){let t=E+e*6,n=E+(e+1)%Wo*6;for(let e=0;e<5;e++)l.push(t+e,n+e,t+e+1,n+e,n+e+1,t+e+1)}let D=new P(1472897),O=new P(1198939),k=new P(0xf4af42),A=o.length/3;for(let[e,t,n]of[[.16,-.042,O],[.219,.018,D],[.21,.078,v],[.186,.104,v],[.131,.105,k],[.109,.091,O]]){let r=o.length/3;for(let r=0;r<24;r++){let i=r/24*Go;u(qo.x+Vo(i)*e,Ko+t,qo.y+Ho(i)*e,n.clone().multiplyScalar(.88+.21*Ho(i)-.17*Vo(i)),2)}r>A&&d(r-24,r,24)}let j=u(qo.x,-.013999999999999999,qo.y,O,2);for(let e=0;e<24;e++)l.push(j,j-24+e,j-24+(e+1)%24);for(let e of[-.052,0,.052]){let t=o.length/3;for(let t of[-.088,.088])for(let n of[-.012,.012])u(qo.x+e+n,-.007999999999999993,qo.y+t,k,2);l.push(t,t+1,t+2,t+2,t+1,t+3)}let M=V(33968);for(let e of[-1.04,2.38])for(let t=0;t<15;t++){let t=e+.32*M(),n=Vo(t),i=Ho(t),a=r(t)-.068,o=.023+.031*M(),s=.13+.33*M(),c=.104+M()*.15,d=(e,t,r,a)=>u(n*e-i*t,r,i*e+n*t,a),f=d(a,-o,.016,g);d(a,o,.016,g),d(a-c*.26,-o*.82,s*.69,_),d(a-c*.26,o*.82,s*.69,_),d(a-c,.079*(M()-.5),s,_.clone().lerp(m,.38)),l.push(f,f+1,f+2,f+1,f+2,f+3,f+2,f+3,f+4)}for(let e=0;e<31;e++){let e=Go*M(),t=Vo(e),n=Ho(e),i=.4+.6*M();for(let a=0;a<6;a++){let a=r(e)-.031+.072*M(),o=.01+.018*M(),s=.18*(M()-.5),c=(.042+.088*M())*i,d=.031+M()*.086,f=u(t*a-n*(s+o),.014,n*a+t*(s+o),g);u(t*a-n*(s-o),.014,n*a+t*(s-o),_.clone().multiplyScalar(.62)),u(t*(a-d)-n*s+.062,c,n*(a-d)+t*s-.04,_.clone().lerp(m,.28*M())),l.push(f,f+1,f+2)}}let N=new R;N.setAttribute(`position`,new t(o,3)),N.setAttribute(`color`,new t(s,3)),N.setAttribute(`uv`,new t(c,2)),N.setIndex(l);let F=new C({side:2,uniforms:{clock:a,eye:{value:qo},ink:{value:sn()},shallows:{value:f(6744270,7795392)},deep:{value:f(553889,556434)},body:{value:f(1359056,1557688)},glint:{value:f(0xfff8d7,0xf2ffff)}},vertexShader:Yo,fragmentShader:Xo}),I=new e(N,F);return I.name=`Quarry / spring intake`,I.position.set(n.x,n.y,n.z).divideScalar(2),I.scale.setScalar(.5),I.raycast=()=>{},{mesh:I,cut:x}}var Yo=`
uniform float clock;
attribute vec3 color;
varying vec3 tint;
varying vec2 p,band;
void main(){
  vec3 q=position;
  if(uv.x>1.5)q.y+=.015*sin(clock*2.7+.3);
  tint=color;
  p=q.xz;
  band=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
}`,Xo=`
uniform float clock;
uniform vec3 deep,body,shallows,glint;
uniform sampler2D ink;
uniform vec2 eye;
varying vec3 tint;
varying vec2 p,band;
void main(){
  vec3 c=tint;
  vec2 drift=vec2(-.017,.014)*clock;
  vec3 stroke=texture2D(ink,p*vec2(.111,.16)+drift).rga;
  float aa=clamp(fwidth(band.y),.004,.088);
  if(band.x<.5) {
    float wave=.021*sin(7.*p.y+3.*p.x-clock*1.22)+.028*(stroke.g-.5);
    float r=band.y+wave;
    float depth=length(p+vec2(.09,.11))*.61+wave;
    c=mix(deep,body,smoothstep(.04,.77,depth));
    c=mix(c,shallows,smoothstep(.61,.95,r));
    c*=1.+.20*(stroke.g-.5)+.08*(stroke.r-.5);
    c*=1.-.19*smoothstep(.83,1.,r)*smoothstep(-.4,.86,-p.y+.42*p.x);
    vec2 d=p-eye;
    c*=1.-.54*(1.-smoothstep(.15,.43,length(d-vec2(.095,-.054))));
    // Faint concentric draw and a narrow, broken catchlight; never a
    // caustic web. Use the actual radius, not the four block edges.
    float fall=length(d);
    float phase=fract(fall*1.92+clock*.46+.06*stroke.r);
    float draw=1.-smoothstep(.014,.032+.9*aa,abs(phase-.5));
    float foam=1.-smoothstep(.006,.026+aa,abs(1.-band.y-.37*wave));
    float inner=1.-smoothstep(.002,.011+aa,abs(r-.926));
    // Compress the broad, soft comb channel along the horizon. Keep
    // the bristle pattern on the bank, not on the surface of the water.
    vec2 slip=vec2(.114*p.x,.19*p.y+wave*.26)+drift*.61;
    float gleam=smoothstep(.64,.86,.61*texture2D(ink,slip).g+.39*stroke.g);
    float shine=.65*foam+.49*inner*smoothstep(.37,.69,stroke.r)+
      .4*draw*(1.-smoothstep(.23,1.1,fall))+.51*gleam;
    c=mix(c,glint,clamp(shine,0.,.94));
  } else if(band.x<1.5) {
    vec3 dry=texture2D(ink,p*.074).rga;
    c*=1.+.68*(dry.b-.5)+.24*(dry.g-.5);
  }
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Zo(n=!1){let{w:r,d:i}=De,{smoothstep:a}=k,o=[],s=[],c=[],l=Math.PI*2,u=[[0,0,0,0],[.29,.69,.01,.07],[.47,1,.035,.165],[.62,.96,.13,.26],[.72,1,.3,.41],[.83,1,.56,.64],[.9,1,.84,.83],[1,1,1.15,1],[1.12,1,2.9,1.5]];function d(e,t,r,i){let o=e+r*1.6,s=t+i*1.6,l=.61*Math.sin(.31*o-.19*s)+.43*Math.sin(.12*o+.46*s),d=.29*Math.cos(.82*o+.67*s)+.19*Math.sin(1.47*o-1.11*s),f=1-.5*(1-a(t,0,3))*(1-a(Math.abs(e-9),5,12)),p=a(i,0,1),m=Math.cos(.27*o-.39*s)+.36*Math.sin(.67*o+.81*s),h=(2.71+l+d)*f+p*(1.71+.56*m),g=.91*a(e,66,70),_=p*Math.min(.28*h,1.34+.42*m+.23*d),v=1.05+g+_,y=u.map(([a,c,l],u)=>{let f=Math.sin(u*1.14+.42*o-.37*s)*.039+Math.sin(.78*u)*m*.051,p=a+Math.min(a,.8)*(f+.04*d),y=l+Math.min(l,.42)*(.16*Math.sin(.41*o+.45*s+u*.83)+.18*d)+.12*Math.sin(Math.min(1,l)*Math.PI)*m;return new T(e+r*h*p,n&&u===0?0:g+_*c-v*y,t+i*h*p)});c.push(y)}let f=[[0,0],[r,0],[r,i],[0,i]];for(let e=0;e<4;e++){let[t,n]=f[e],[r,i]=f[(e+1)%4],a=Math.round(Math.hypot(r-t,i-n)/1.12),o=l*(e-1)/4;for(let e=0;e<a;e++)d(t+(r-t)*e/a,n+(i-n)*e/a,Math.cos(o),Math.sin(o));for(let e=0;e<7;e++){let t=o+l*e/28;d(r,i,Math.cos(t),Math.sin(t))}}for(let e=0;e<c.length;e++){let t=c[e],r=c[(e+1)%c.length],i=1+.11*Math.sin(e*.47)+.095*Math.cos(e*1.22),a=(e,t)=>{o.push(e[t].x,e[t].y,e[t].z),s.push(u[t][3],i)};if(n&&!t[0].equals(r[0])){let e=t[0].x,n=t[0].z,a=r[0].x,c=r[0].z;o.push(e,-.44,n,a,-.44,c,a,0,c,e,-.44,n,a,0,c,e,0,n);for(let e=0;e<6;e++)s.push(0,i)}for(let e=0;e<u.length-1;e++)t[e].equals(r[e])||(a(t,e),a(r,e),a(r,e+1)),a(t,e),a(r,e+1),a(t,e+1)}let p=new R;p.setAttribute(`position`,new t(o,3)),p.setAttribute(`sediment`,new t(s,2)),p.computeVertexNormals();let m=p.getAttribute(`normal`);for(let e=0;e<m.count;e++)s[e*2]===0&&m.setXYZ(e,0,1,0);let h=new L({roughness:1});h.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 sediment; varying vec2 bed; varying vec3 stone;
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
    `)};let g=new e(p,h);return g.name=`Tidecut shoreline`,g.receiveShadow=!0,g}function Qo(e){let t=z.cols*12,n=z.rows*12,r=new Float32Array(t*n),i=new Uint8Array(t*n*4);for(let i=0;i<n;++i)for(let n=0;n<t;++n)r[i*t+n]=e((n+.5)*2/12,(i+.5)*2/12);let a=79834,o=[1,2,4,8,14],s=()=>(a=Math.imul(1664525,a)+0x3c6ef35f>>>0)>>>24;for(let e=0;e<n;++e)for(let a=0;a<t;++a){let c=e*t+a,l=r[c],u=0,d=0;for(let i of o){let o=a>=i?r[c-i]:-1,s=e>=i?r[c-i*t]:-1,f=a+i<t?r[c+i]:-1,p=e+i<n?r[c+i*t]:-1;i<=4&&l-Math.min(o,s,f,p)>.55&&(u+=i===1?142:i===2?80:33);let m=Math.max(o,s,f,p)-l;m>Math.max(.45,i*.06)&&(d+=Math.min(1,m*.65)*(i<4?72:37))}i[c*4]=u,i[c*4+1]=Math.min(255,d),i[c*4+2]=s(),i[c*4+3]=128}let c=(e,r,a,o,s)=>{let c=Math.max(0,Math.floor(6*(e-a))),l=Math.min(t,6*(e+a)),u=Math.max(0,Math.floor(6*(r-a))),d=Math.min(n,6*(r+a)),f=Math.cos(o),p=Math.sin(o);for(let n=u;n<d;n++)for(let o=c;o<l;o++){let c=((o+.5)/6-e)/a,l=((n+.5)/6-r)/a,u=c*f+l*p,d=l*f-c*p+.11*u*u,m=1-k.smoothstep(u*u+d*d*6.4,.15,1),h=(n*t+o)*4+3;i[h]=Math.round(k.clamp(i[h]+s*m,0,255))}};for(let[e,t,n,r,i]of[[10,11,6.6,-.42,-1],[32,15,5.6,-.47,1],[9,32,8.7,-.29,1],[30,35,7,.28,-1],[46,24,7,-.93,-1],[20,45,7,-.48,-1],[35,52,5,-.51,1],[4,53,4,-.14,-1],[85,11,4,.34,1],[72,53,6,-.51,-1],[90,50,5,.36,1]])c(e,t,n,r,i*103),c(e+n*.36,t+n*.39,n*.52,r-.13,i*82);let l=new S(i,t,n);return l.generateMipmaps=!0,l.minFilter=O,l.magFilter=f,l.needsUpdate=!0,l}var $o=`
  vec2 lawnUV = p/vec2(${z.cols}.0, ${z.rows}.0);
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
`;function es(e){let t=new L({vertexColors:!0,roughness:.94,side:2});return t.customProgramCacheKey=()=>e?`tidecut-lane`:`tidecut-deck`,t.onBeforeCompile=t=>{t.vertexShader=`varying vec3 cut; varying float lane;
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
    `)},t}var ts;function ns(){return ts??=rs(ke)}function rs(e){return{key:`tidecut-turf-v1`,mask:Qo(e),paint:$o,walls:es(!1),road:es(!0)}}var is=class{positions=[];normals=[];colors=[];pose=new y;at(e,t,n,r,i=1){this.pose.makeRotationY(r).scale(new T(i,i,i)).setPosition(e,t,n)}part(e,t,n,r,i,a=0){let o=this.pose.clone().multiply(new y().makeRotationZ(a).setPosition(t,n,r));e.applyMatrix4(o);let{index:s,attributes:{position:c,normal:l}}=e,u=new P(i);for(let e=0;e<(s?.count??c.count);e++){let t=s?s.getX(e):e,n=.91+.09*l.getY(t);this.positions.push(c.getX(t),c.getY(t),c.getZ(t)),this.normals.push(l.getX(t),l.getY(t),l.getZ(t)),this.colors.push(n*u.r,n*u.g,n*u.b)}e.dispose()}cake(e,t,n,r,i,a,o,s,c=0){this.part(new pe(r,i,a,2,o),e,t,n,s,c)}fruit(e,t,r,i,a,o,s,c=0){this.part(new n(1,9,6).scale(i,a,o),e,t,r,s,c)}finish(n){let r=new R;for(let[e,n]of[[`position`,this.positions],[`normal`,this.normals],[`color`,this.colors]])r.setAttribute(e,new t(n,3));let i=new e(r,new L({vertexColors:!0,roughness:.89}));return i.name=n,i.castShadow=i.receiveShadow=!0,i}};function as(e){let t=new o;t.moveTo(-8.68,0),t.lineTo(8.68,0),t.lineTo(8.46,8.94),t.lineTo(-8.46,8.94),t.closePath();let n=1.81,r=5.56;for(let e of[-5.47,0,5.47]){let i=new j;i.moveTo(e-n,2.88),i.lineTo(e-n,r),i.absarc(e,r,n,Math.PI,0,!0),i.lineTo(e+n,2.88),i.closePath(),t.holes.push(i)}e.part(new te(t,{depth:1.75,curveSegments:11,bevelSegments:3,bevelSize:.146,bevelThickness:.14}),0,0,-.875,0xffac65),e.cake(0,1.3,0,17.92,2.85,2.36,.27,0xd97540),e.cake(0,2.61,0,17.89,.52,2.42,.18,0xffc778);for(let t of[-5.47,0,5.47]){let i=new o;i.moveTo(-2.39,2.86),i.lineTo(-2.39,r),i.absarc(0,r,2.39,Math.PI,0,!0),i.lineTo(2.39,2.86),i.lineTo(n,2.86),i.lineTo(n,r),i.absarc(0,r,n,0,Math.PI,!1),i.lineTo(-1.81,2.86),i.closePath(),e.part(new te(i,{depth:.12,curveSegments:9,bevelSegments:2,bevelSize:.055,bevelThickness:.07}),t,0,.98,0xffdd9b),e.cake(t,7.77,1.19,.88,.86,.37,.11,0xf88642)}for(let t of[-8.11,-2.735,2.735,8.11])e.cake(t,5.49,1.15,1.42,.4,.42,.13,0xffca79),e.cake(t,3.21,1.14,1.6,.65,.51,.12,0xffb56b);e.cake(0,8.57,0,17.5,.4,2.38,.13,0xe4753c),e.cake(0,8.92,0,17.8,.38,2.52,.12,0xffd989),e.cake(0,9.28,0,17.96,.58,2.68,.22,8830759),e.cake(0,9.54,0,17.89,.39,2.64,.18,0xbce638)}function os(e){e.cake(0,-.62,0,8.57,2.1,2.88,.75,0xcc6c45),e.cake(0,.64,0,8.48,1.67,2.76,.71,0xf19658),e.cake(0,1.43,0,8.29,.49,2.43,.22,0xffc282);let t=(t,n,r,i)=>{let a=new o;a.absarc(0,0,n,-.06,2.78,!1),a.absarc(0,0,t,2.78,-.06,!0),a.closePath(),e.part(new te(a,{depth:i*2,bevelSegments:2,bevelSize:.082,bevelThickness:.07,curveSegments:15}),0,1.58,-i,r)};t(2.25,3.35,0xf89543,.74),t(2.71,3.05,0xffcb72,.8),t(3.35,3.77,9819957,.91),e.cake(3.01,1.87,0,1.89,.8,1.95,.28,0xffc37b)}function ss(e,t){if(e.fruit(0,.01,0,1.18,.24,.71,7843377),e.fruit(-.42,.37,-.08,.32,.68,.26,7713572,.78),e.fruit(.02,.53,-.19,.28,.7,.25,0x9aca25,.22),e.fruit(.41,.44,-.06,.31,.64,.26,6728993,-.74),t){for(let t=0;t<5;t++){let n=t*Math.PI*.4;e.fruit(.25*Math.sin(n)-.11,.48+.19*Math.cos(n),.33+.13*Math.cos(n),.171,.162,.148,0xfffaeb)}e.fruit(-.11,.521,.401,.159,.156,.154,0xffb324)}}function cs(e,t,n){n&&e.cake(0,-.91,0,1.99,2.1,1.88,.72,0xe58747),e.fruit(0,.03,0,1.13,.37,1.03,9484587),e.part(new ce(.161,.294,1.68,9),0,.87,0,9916458,-.06),e.cake(0,1.86,0,2.03,1.55,1.88,.69,5414434,-.064),e.cake(-.21,2.55,-.03,1.62,1.31,1.47,.61,8244004,.09),e.fruit(.64,2.22,.36,.53,.49,.59,6929699),e.fruit(-.21,3.19,.03,.33,.13,.16,0xb1de31,.51),t&&(e.fruit(-.36,2.26,.76,.211,.216,.214,0xffb32d),e.fruit(.32,1.93,.89,.158,.171,.16,0xffd650))}function ls(e){let t=(t,n,r,i)=>{let a=new o,s=2.48;a.moveTo(-n,0),a.lineTo(-n,s),a.absarc(0,s,n,Math.PI,0,!0),a.lineTo(n,0),a.lineTo(t,0),a.lineTo(t,s),a.absarc(0,s,t,0,Math.PI,!1),a.lineTo(-t,0),a.closePath(),e.part(new te(a,{depth:r,bevelSegments:2,bevelSize:.082,bevelThickness:.085,curveSegments:18}),0,0,-r*.5,i)};t(4.49,6.51,2.1,0xf2914f),t(4.46,5.08,2.32,0xffdb94),t(5.89,6.32,2.22,0xffb76b);for(let t of[-1,1]){let n=5.58*t;e.cake(n,.37,0,2.56,1.08,2.69,.29,0xd97540),e.cake(n,1,0,2.44,.47,2.61,.14,0xffb769),e.cake(n,2.43,0,2.43,.44,2.67,.17,0xffcf86)}let n=new o;n.absarc(0,0,6.91,.73,2.48,!1),n.absarc(0,0,6.48,2.48,.73,!0),n.closePath(),e.part(new te(n,{depth:2.26,curveSegments:18,bevelSegments:3,bevelSize:.18,bevelThickness:.18}),0,2.48,-1.13,0xace12e),e.cake(0,7.63,0,1.34,1.46,2.82,.25,0xffae51);for(let t of[-1,1])e.cake(0,7.68,1.426*t,.61,.61,.154,.09,0xffedb5,Math.PI*.25)}function us(e){e.cake(0,.12,0,2.65,.88,2.56,.28,0xd97540),e.cake(0,.6,0,2.48,.47,2.42,.16,0xffbc68),e.cake(0,1.5,0,2.05,1.87,2.03,.22,0xf08a48);for(let t of[-1,1])e.cake(0,1.51,t,.46,1.41,.2,.08,0xffac65),e.cake(t,1.51,0,.2,1.41,.46,.08,0xffac65);e.cake(0,2.36,0,2.36,.41,2.32,.14,0xdf7039),e.cake(0,2.74,0,2.64,.52,2.63,.18,0xffd989)}function ds(e){e.cake(0,.29,0,8.29,1.52,2.03,.31,0xcb6840),e.cake(0,1.17,0,8.14,.42,1.84,.16,0xffb96d),e.cake(0,1.84,0,8.02,1.13,1.65,.25,0xf88d4c);for(let t of[-3.24,0,3.24])e.cake(t,1.29,0,.78,2.45,2.11,.22,0xe57941),e.cake(t,2.25,0,1.03,.46,2.32,.13,0xffac65);e.cake(0,2.68,0,8.28,.58,2.28,.19,0xffd989)}function fs(e){e.cake(0,.03,0,3.17,.73,3.03,.3,0xe57d41),e.cake(0,.38,0,3.24,.39,3.14,.17,0xffbf78),e.cake(0,.56,0,3.44,.46,3.29,.21,7911458),e.cake(0,.79,0,3.39,.51,3.24,.25,0xbce638)}function ps(e){for(let[t,n,r,i,a,o,s,c]of[[-.45,.21,-.16,2.24,2.26,1.86,.24,0xd47e53],[.76,.02,.29,1.69,1.63,1.83,-.23,0xee9a60],[-1.21,.06,.65,1.21,.94,1.06,-.31,0xffc478],[1.71,-.02,-.43,.83,1.09,.86,.27,0xd37f4b]])e.cake(t,n,r,i,a,o,Math.min(i,a,o)*.38,c,s)}function ms(e){let t=(t,n,r,i,a)=>e.part(new ce(r,n,i,20),0,t,0,a);t(-.06,.53,.86,.67,1473923),t(.42,.85,.66,.33,0xff5e31),t(.71,.66,.57,.27,0xfff0cc),t(.98,.57,.44,.28,0xed431f),e.part(new d(.87,.098,7,24).rotateX(Math.PI/2),0,.26,0,0xffe6a3);for(let t of[-.32,.32])e.cake(t,1.56,0,.12,.98,.15,.06,1466738);e.cake(0,2,0,.84,.18,.27,.08,1466738),t(1.69,.24,.13,.39,0xffbc26),e.fruit(0,1.46,0,.1,.11,.1,0xfa7a1f),e.part(new d(.156,.052,6,16),0,2.21,0,0xffcf4d)}function hs(e){return e.kind===`tree`?Number(e.scale>1)+2*Number(e.at[0]>48):e.kind===`bush`?Number(e.scale>.7):0}function gs(e,t){switch(t.kind){case`aqueduct`:return as(e);case`crescent`:return os(e);case`tree`:return cs(e,!!(hs(t)&1),!!(hs(t)&2));case`bush`:return ss(e,!!hs(t));case`arch`:return ls(e);case`column`:return us(e);case`seawall`:return ds(e);case`turf`:return fs(e);case`rock`:return ps(e);case`buoy`:return ms(e);default:throw Error(`Unknown Tidecut kit piece.`)}}var _s;function vs(){if(_s)return _s;let{image:e}=sn(),t=e.data,n=e.width/2,r=n-1,i=new Float32Array(n*n).fill(.77),a=21752,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;for(let[e,t,a,s]of[[95,62,40,.17],[660,32,12,.22],[1700,18,7.6,.26],[2700,12,3.8,.27],[5200,6,1.4,.15]])for(let c=0;c<e;++c){let e=o()*n,c=o()*n,l=a*(.62+o()*.6),u=t*(.56+.61*o()),d=(o()-.51)*s,f=.34*Math.sin(6*Math.PI*e/n-4*Math.PI*c/n)+.26*(o()-.5);for(let t=Math.floor(e-u);t<=e+u;++t){let a=(t-e)/u,o=1-a*a;if(o<=0)continue;let s=c+a*u*f+.24*l*o,p=l*Math.sqrt(o)*(.92-.22*a);for(let e=Math.floor(s-p);e<=s+p;++e){let a=(e-s)/p,o=Math.min(1,Math.max(0,2.4*(1-a*a)));i[(e&r)*n+(t&r)]+=d*o}}}let s=new Uint8Array(n*n*4),c=4*e.width,l=e=>t[e]+t[e+4]+t[e+c]+t[e+c+4]+2>>2;for(let e=0;e<i.length;e++){let t=Math.min(1,Math.max(.39,.765+.73*(i[e]-.765)+.076*(o()-.5))),a=8*(e&r)+2*c*Math.floor(e/n);s[e*4]=Math.round(255*t),s[e*4+1]=l(a+2),s[e*4+2]=l(a+3),s[e*4+3]=255}return _s=new S(s,n,n,F),_s.name=`Whistlepine dry brush`,_s.wrapS=_s.wrapT=A,_s.magFilter=f,_s.minFilter=O,_s.anisotropy=4,_s.generateMipmaps=!0,_s.needsUpdate=!0,_s}var ys=Math.PI*2,bs={0xdd806e:0xd9c4a4,0xe68c72:0xead6b9,0xe1786a:0xe9ceac,0xcb6c68:0xc9bca6,0xe28b7a:0xe6d5bd,0xe58a70:0xe8cda9,0xf59a75:0xfff6df,0xe29260:0xf5c996,0xcb7162:0xb8a789,0xe59a6b:0xe7be96,8934241:8747636,0xab625e:0xb39c89,0xd58464:0xead6be,0xcc6c5a:0xd8bc9c,0xf5ab77:0xf7e5cd,7691361:7498087,9532537:0x9d958b,0xbb9483:0xc3b9ab,0xf1c5a1:0xf2e5d1,0xe7bf99:0xebdfcc,0xc1bd2a:7850043,0xf5ce34:0xb7e44c,0xe7b82a:9818950,0x9db520:7058986,0xcacb22:9359407,8691228:5939503,0xffce33:0xb2ef42,0xc9d034:8508728,4215586:1985579,7967014:4425e3,9940257:6600502,0xb0c527:8769840,9808674:5747762,0xa9bb23:7390517,0xcadc39:9886771,8953113:5282353,5071138:2711590,9872678:6073145,9215777:5678648,0xcad536:9492292,0xadc52b:7916853,9218604:5810993,6984488:3247674,7247403:3969329,7444014:5805368,7571992:3306798,0x9bae24:6005044,3432277:1068601,3569754:1665094,4491080:2652727,6396982:4230450,9416745:6337064,0xb9c737:8768043,0xdacb41:0x9cdb39,0xdbce45:0xa4db39,0xa9bf35:7912493,6788667:3443002,0xbcbe35:9488690,8363823:4757288,0xffbe24:0xffe6de,0xfffadc:0xfffcef},xs=class extends L{onBeforeCompile(e){e.vertexShader=`attribute float finishType; varying float mediumID;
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
    `)}},Ss=class{jade;constructor(e=!1){this.jade=e}grain=`leaves`;medium=[];uv=[];positions=[];colors=[];indices=[];palette=new Map;seed=742;rand(){return this.seed=Math.imul(this.seed,1664525)+0x3c6ef35f>>>0,this.seed/4294967296}vertex(e,t,n,r,i=1){let a=this.palette.get(r);return a||this.palette.set(r,a=new P(this.jade?bs[r]??r:r)),this.medium.push(this.grain===`satin`?2:+(this.grain===`stone`)),this.grain===`leaves`?this.uv.push(.53*e+.12*t,.57*n-.34*t+.1*e):this.grain===`wood`?this.uv.push(2.1*e+.99*n,.27*t+.06*e):this.uv.push(.148*e+.104*n,.193*t+.143*n-.019*e),i*=1.33,this.colors.push(a.r*i,a.g*i,a.b*i),this.positions.push(e,t,n),this.positions.length/3-1}face(e,t,n){this.indices.push(e,t,n)}band(e,t){for(let n=0;n<e.length;n++){let r=(n+1)%e.length;this.face(e[n],t[n],e[r]),this.face(e[r],t[n],t[r])}}cap(e,t,n=!1){for(let r=0;r<e.length;++r){let i=e[r],a=e[(r+1)%e.length];this.face(t,n?a:i,n?i:a)}}finish(n){let r=new R;r.setAttribute(`position`,new t(this.positions,3)),r.setAttribute(`color`,new t(this.colors,3)),r.setAttribute(`uv`,new t(this.uv,2)),r.setAttribute(`finishType`,new fe(this.medium,1)),r.setIndex(this.indices),r.computeVertexNormals(),r.computeBoundingBox(),r.computeBoundingSphere();let i=new e(r,new xs({vertexColors:!0,map:vs(),roughness:.92}));return i.name=n,i.receiveShadow=i.castShadow=!0,i}};function Cs(e,t,n,r=!0){let i=e.grain;r&&(e.grain=`wood`);let a=t.map(([e,t,n])=>new T(e,t,n)),o=new T(0,0,1),s=r?8864553:7444014,c=[];for(let i=0;i<a.length;++i){let l=a[Math.min(i+1,a.length-1)].clone().sub(a[Math.max(i-1,0)]).normalize();Math.abs(o.dot(l))>.96&&o.set(1,0,0);let u=l.clone().cross(o).normalize();o.crossVectors(u,l);let d=[];for(let c=0;c<n;c++){let l=ys*c/n+i*.145,f=t[i][3]*(1+.082*Math.cos(c*2.7+i*.26)),p=a[i].clone().addScaledVector(u,Math.cos(l)*f).addScaledVector(o,Math.sin(l)*f),m=r?[7682607,0xb36a44,5383715,0xc17a45,7684403][c%5]:s;d.push(e.vertex(p.x,p.y,p.z,m,i===0?.73:r?1.18:1))}i?e.band(c,d):e.cap(d,e.vertex(...a[i].toArray(),s)),i===a.length-1&&e.cap(d,e.vertex(...a[i].toArray(),s),!0),c=d}e.grain=i}function ws(e,t,n,r,i){let[a,o,s]=t,[c,l,u]=n,[d,f,p]=r,m=new T(a*.41+c*.59,o*.41+l*.59,s*.41+u*.59),h=new T(...r).cross(new T(c-a,l-o,u-s)).normalize().multiplyScalar(Math.hypot(d,f,p)*.46);h.y<0&&h.negate();let g=e.vertex(a,o,s,i,.61),_=e.vertex(m.x+d,m.y+f,m.z+p,i,1.02),v=e.vertex(c,l,u,i,1.15),y=e.vertex(m.x-d,m.y-f,m.z-p,i),b=e.vertex(m.x+h.x,m.y+h.y,m.z+h.z,i,1.07),x=p*(c-a)-d*(u-s)>=0;e.cap(x?[g,_,v,y]:[g,y,v,_],b);let S=e.vertex(a,o,s,i,.6),C=e.vertex(m.x+d,m.y+f,m.z+p,i,.86),w=e.vertex(c,l,u,i),E=e.vertex(m.x-d,m.y-f,m.z-p,i,.92);e.face(S,x?w:C,x?C:w),e.face(w,x?S:E,x?E:S)}var Ts=[0xdd806e,0xe68c72,0xe1786a,0xcb6c68,0xe28b7a,0xe58a70];function Z(e,t,n,r){let i=e.grain;i!==`satin`&&(e.grain=`stone`);let a=r??Ts[Math.floor(e.rand()*Ts.length)],o=t.reduce((e,t)=>e+t[0],0)/t.length,s=t.reduce((e,t)=>e+t[1],0)/t.length,c=n+e.rand()*.052,l=[];for(let[n,[r,i]]of t.entries()){let a=.041+e.rand()*.071;for(let e of[-1,1]){let[o,s]=t[(n+t.length+e)%t.length],c=Math.min(.18,a/Math.hypot(o-r,s-i));l.push([r+(o-r)*c,i+(s-i)*c])}}let u=[];for(let[t,[n,r,i]]of[[-c,.072,.97],[-c+.087,0,.79],[c-.095,0,.79],[c,.082,1.09]].entries()){let d=l.map(([t,c])=>{let l=(c-s)*.26-.09*(t-o),u=l>.11&&r?0xf59a75:a;return e.vertex(t+(o-t)*r,c+(s-c)*r,n,u,i*(1.1+l+e.rand()*.068))});t===0?e.cap(d,e.vertex(o,s,-c,a,.92),!0):e.band(d,u),u=d}e.cap(u,e.vertex(o,s,c+.008,a,.97)),e.grain=i}function Q(e,t,n,r,i,a){Z(e,[[t,n],[t+r,n],[t+r,n+i],[t,n+i]],a)}function Es(e,t,n,r,i,a){let o=(e,r)=>[t+Math.cos(e)*r,n+Math.sin(e)*r];for(let t=0;t<a;++t){let n=t*Math.PI/a,s=(t+1)*Math.PI/a,c=t===(a-1)/2,l=c?r-.085:r,u=c?i+.12:i;Z(e,[o(n,l),o(n,u),o(s,u),o(s,l)],c?1.26:1.13,c?0xe29260:void 0)}}function Ds(e,t,n,r,i,a,o){let s=.29+.42*e.rand()+.17*a,c=.15+.36*e.rand(),l=.056+.07*e.rand(),u=.83+.32*e.rand(),d=o?[0xc1bd2a,0xf5ce34,0xe7b82a]:[0x9db520,0xcacb22,8691228],f=[[t-.23,n-.055,r*.64,l*.56],[t-.08,n+.03+.11*e.rand(),r*(.81+.14*e.rand()),l],[t+.34*c,n-.072,r+.1,l*.74]],p=0,m=0;for(let[t,[n,r,a,o]]of f.entries()){let s=e.vertex(n-i*o,r-.023,i*a,d[t],u*.92),c=e.vertex(n+i*o,r,i*a,d[t],u);t&&(e.face(p,s,m),e.face(s,c,m)),p=s,m=c}let h=e.vertex(t+c,n-s,i*(r+.18+.23*e.rand()),o?0xffce33:0xc9d034,u);e.face(p,h,m)}function Os(e,t,n,r){e.grain=`leaves`;let i=[];for(let a=0;a<=n;++a){let o=a/n,[s,c]=t(o),l=.095*Math.sin(16*o)+.068*Math.sin(31*o)+.025*Math.cos(95*o),u=c+.45+l,d=r+.044*Math.sin(44*o),f=[e.vertex(s,c-.19,-d*.84,4215586),e.vertex(s,c+.075,-d,7967014),e.vertex(s,u-.14,-d,9940257),e.vertex(s,u+.03,-d*.8,0xb0c527),e.vertex(s,u+.096,0,9808674),e.vertex(s,u,d*.74,0xa9bb23),e.vertex(s,u-.11,d,0xcadc39),e.vertex(s,c+.024,d,8953113),e.vertex(s,c-.19,d*.84,5071138)];a?e.band(f,i):e.cap(f,e.vertex(s,c+.15,0,9872678),!0),a===n&&e.cap(f,e.vertex(s,c+.15,0,9215777)),i=f;for(let t of[-1,1]){let n=Math.sin(23*o+t),r=Math.cos(27*o-8*t)>.66&&n>-.33;if(Ds(e,s,u,d,t,n,r),n>-.79&&Ds(e,s+.114,u+.04,d+.06,t,n,r),n>.44&&Ds(e,s-.096,u+.019,d+.13,t,n,r),e.rand()>.65){let n=(.18+.65*e.rand())*t;ws(e,[s-.27,u-.035,n],[s+.52+e.rand()*.23,u+.044+.15*e.rand(),n+.18*t],[-.041,.083,t*.17],e.rand()>.5?0xcad536:0xadc52b)}}}}function ks(e,t,n,r,i){let a=Math.sign(r);for(let[o,s]of[[-.73,1.18],[.16,1.89],[.72,.96]]){let c=e=>[t+o*i*Math.sin(1.48*e),n-s*i*e**1.48,r+a*i*(.32*Math.sin(2.42*e)+.07*e)];Cs(e,[[...c(0),.043*i],[...c(.4),.036*i],[...c(.88),.018*i]],4,!1);for(let t=0;t<7;++t){let n=t/8,[r,s,l]=c(n),u=(.3-.16*n)*i;for(let n of[-1,1])ws(e,[r,s,l],[r+n*u+o*.13*i,s-1.42*u,l+a*.075],[.085*i,n*.053*i,.056],t%3==0?9218604:6984488)}}}function As(e){let t=5.56,n=4.22,r=2.61;for(let n of[-1.5,-.5,.5,1.5]){let r=n*t;for(let[t,n,i,a]of[[-.12,.78,2.1,1.23],[.66,.94,1.84,1.11],[1.6,.91,1.78,1.08],[2.51,.94,1.8,1.07],[3.45,.7699999999999996,1.94,1.15]])Q(e,r-i/2,t,i,n,a)}for(let i of[-5.56,0,t])Es(e,i,n,1.89,r,9);for(let[i,a]of[[-1/0,-5.56],[-5.56,0],[0,t],[t,1/0]]){let t=n,o=Math.max(i+r,-9.24),s=Math.min(a-r,9.24);for(let c=1;c<=4;++c){let l=c*Math.PI/9,u=n+r*Math.sin(l),d=Math.max(-9.24,i+r*Math.cos(l)),f=Math.min(9.24,a-r*Math.cos(l));if(c<3)Z(e,[[o,t],[s,t],[f,u],[d,u]],1.03);else{let n=(o+s)*.5+(c===3?.24:-.34);Z(e,[[o,t],[n,t],[n,u],[d,u]],.99),Z(e,[[n,t],[s,t],[f,u],[n,u]],1.015)}t=u,o=d,s=f}}for(let t=0;t<7;++t)Q(e,-9.24+2.64*t,n+r*Math.sin(4*Math.PI/9),2.64,.42,1.04);for(let t=0;t<9;++t)Q(e,-9.27+2.06*t,7.21,2.06,.81,1.11);for(let t=0;t<7;++t)Q(e,-9.45+2.7*t,8.02,2.7,.54,1.25);Os(e,e=>[-9.46+e*18.92,8.5+.17*Math.sin(8*e)],84,1.46);for(let t of[-9.1,-3.06,2.52,8.52])for(let n=0;n<5;++n){let r=(n-2)*.11;ws(e,[t+r,.73,1.18],[t+.39*r+.11,.8099999999999999+.18*e.rand(),1.42+.2*e.rand()],[.1,.05,-.015],n%2?0xa9bb23:7247403)}for(let[t,n]of[[-8.99,1.39],[-8.26,.94],[-6.84,.49],[-1.28,.49],[7.38,.63],[8.65,1.61],[9.24,.92]])ks(e,t,8.71,1.42,n);ks(e,-8.59,8.72,-1.45,1.32),ks(e,7.88,8.76,-1.4,1.17)}function js(e){for(let t of[-1,1]){let n=t*5.49;Q(e,n-1.24,-.12,2.48,.89,1.27),Q(e,n-.99,.77,1.98,.93,1.13),Q(e,n-1.09,1.7,2.18,.78,1.18)}Es(e,0,2.48,4.49,6.48,15);let t=e=>[6.39*Math.sin(2*e-1.06),2.48+6.39*Math.cos(2*e-1.06)];Os(e,t,52,1.29);for(let[n,r]of[[.13,.91],[.24,.63],[.85,1.15]]){let[i,a]=t(n);ks(e,i,a+.21,1.3,r)}}function Ms(e,t,n,r,i,a,o,s,c){e.grain=`leaves`,e.jade&&(a*=1.24,i*=.94,o*=1.05,c*=.61);let l=e.rand()*ys,u=[[-.79,.65,3432277],[-.42,.94,3569754],[-.04,1,4491080],[.37,.94,6396982],[.7,.73,9416745],[.92,.41,0xb9c737],[.99,.2,0xdacb41]],d=[];for(let[f,[p,m,h]]of u.entries()){let u=[];for(let d=0;d<24;d++){let g=d*ys/24,_=g+l+p*.065,v=.086*Math.cos(5*_)+.048*Math.sin(9*_)+.011*Math.sin(13*_),y=Math.sin(11*_+1.36*Math.sin(3*g)+.18*f),b=m*(1+v+.064*Math.sin(3*g-l)),x=Math.cos(g)*b,S=Math.sin(g)*b,C=p+m*(1.15*v+.101*Math.sin(2*g+l)+.13*y),w=(.99+m*(v*1.91+.2*y-.095*x))*s;u.push(e.vertex(t+i*(x+.19*p),n+a*C+c*x,r+o*S,h,w))}f?e.band(d,u):e.cap(u,e.vertex(t-.1*i,n-a,r,2310950)),d=u}e.cap(d,e.vertex(t+.2*i,n+a,r,0xdbce45,s),!0);let f=e.jade?6:10;for(let u=0;u<f;u++){let d=l+u*ys/f,p=Math.cos(d),m=Math.sin(d),h=(e.jade?.985:1.04)+.095*Math.sin(5*d+l);for(let l of[-1,1]){let u=d+l*.072,f=Math.cos(u)*h,g=Math.sin(u)*h,_=.22+.14*Math.cos(u*7);ws(e,[t+(.58*f+.11)*i,n+.45*a+c*p,r+.56*o*g],[t+(f+.08)*i,n+_*a+c*p,r+o*g],[-.095*i*m,.103*a,.095*o*p],l===-1?s>.97?0xa9bf35:6788667:s>.97?0xbcbe35:8363823)}}e.grain=`leaves`}function $(e,t,n,r,i,a){let o=e.grain;e.grain=`stone`;let s=e.rand()*ys,c=[];for(let t=0;t<7;t++){let n=s+ys*(t+.23*e.rand())/7,i=.84+e.rand()*.27;c.push([r*i*Math.cos(n),.68+.19*e.rand()+.12*Math.cos(n),a*i*Math.sin(n)])}let l=.84+e.rand()*.32,u=e.vertex(t-.13*r,i,n+.14*a,0xe7bf99,l);for(let o=0;o<7;++o){let s=.79+.34*e.rand(),[d,f]=[c[o],c[(o+1)%7]].map(([o,c,u])=>[e.vertex(t+o*.88,-i*.23,n+u*.88,7691361,l),e.vertex(t+o,i*c*.58,n+u,9532537,s*l),e.vertex(t+o*.79-.12*r,i*c,n+u*.79+.06*a,0xbb9483,s*l),e.vertex(t+o*.69-.12*r,i*(c+.07),n+u*.69+.06*a,0xf1c5a1,l)]);for(let t=0;t<3;++t)e.face(d[t],d[t+1],f[t]),e.face(f[t],d[t+1],f[t+1]);e.face(u,f[3],d[3])}e.grain=o}function Ns(e,t,n,r,i){let a=r*(1+.45*e.rand()),o=r*.35;Cs(e,[[t-.1,0,n,.023],[t,a,n,.018]],4,!1);for(let r=0;r<5;++r){let s=r*ys/5+.33,c=Math.sin(s)*o,l=Math.cos(s)*o;ws(e,[t,a,n],[t+c,a+l*.82,n-l*.57+.12*o],[.41*l,-.31*c,.22*c],i?0xffbe24:0xfffadc)}let s=e.vertex(t,a+o*.24,n+o*.32,0xffdb40),c=[];for(let r=0;r<6;++r){let i=r*ys/6;c.push(e.vertex(t+.33*o*Math.cos(i),a+.23*o*Math.sin(i),n-.23*o*Math.sin(i),0xf98a0a))}e.cap(c,s)}function Ps(e,t,n,r){for(let i=0;i<7;++i){let a=i*ys/7,o=Math.cos(a),s=Math.sin(a),c=r*(.68+.46*e.rand());ws(e,[t,0,n],[t+o*c*.62,c*(.63+.32*Math.sin(i*3.94)),n+s*c*.68],[-s*c*.14,c*.03,o*c*.14],i%2==0?7571992:0x9bae24)}}function Fs(e,t){for(let[n,r,i]of[[-.43,.12,.87],[.22,.04,.69],[.64,-.25,.84]])Ps(e,n,r,i),Ns(e,n,r,i*1.02,t),Ns(e,n+.25,r+.15,i*.68,!t);$(e,.12,.39,.39,.31,.32),$(e,-.65,-.26,.59,.56,.45)}function Is(e){$(e,-.48,-.22,1.31,1.38,1.05),$(e,.88,.37,1.01,.92,.78),$(e,-1.34,.66,.54,.48,.56),$(e,.04,.78,.42,.49,.4),Ps(e,-.58,.85,.7),Ps(e,1.37,-.43,.68),Ns(e,-.68,1.06,.72,!0),Ns(e,-.44,1,.48,!1)}function Ls(e,t){let n=t?1:-.8;for(let t of[-2.7,-.85,.75,2.4]){let n=Math.cos(t),r=Math.sin(t);Cs(e,[[-.09,.46,0,.19],[.32*n,.19,.3*r,.15],[.78*n,.025,.79*r,.059]],6)}Cs(e,[[0,-.06,0,.43],[-.12*n,.37,0,.34],[-.08*n,.66,.02,.28],[.39*n,1.09,.05,.255],[.52*n,1.28,.01,.215],[.55*n,1.61,0,.18],[.93*n,1.96,-.09,.125],[1.02*n,2.39,-.06,.09]],13),Cs(e,[[.27*n,1.06,.04,.16],[-.11*n,1.28,0,.124],[-.59*n,1.31,.08,.105],[-.96*n,1.52,.17,.086],[-1.1*n,1.85,.12,.067]],7),Cs(e,[[.46*n,1.32,0,.135],[.98*n,1.47,.12,.121],[1.38*n,1.37,.14,.088],[1.73*n,1.55,.09,.067],[1.91*n,1.99,.12,.045]],7),Cs(e,[[.64*n,1.71,0,.105],[.14*n,1.94,-.11,.085],[-.23*n,2.34,-.24,.059]],7),Cs(e,[[.52*n,1.5,0,.12],[.48*n,1.81,.42,.089],[.4*n,1.87,.65,.065],[.25*n,2.12,.82,.055]],6);for(let[t,r,i,a]of[[-.67,1.351,.04,.39],[1.39,1.43,.15,.4],[.88,1.98,-.1,.37],[-1.01,1.53,.1,.4],[1.72,1.55,.09,.38]])for(let o of[-1,1])Cs(e,[[t*n,r,i,.072],[(t+a*o)*n,r+.16,i+o*.29,.044],[(t+a*o*1.28)*n,r+.53,i+o*.54,.025]],5);let r=t?.145:-.091;Ms(e,-.94*n,1.99,.1,1.12,.43,.84,.82,r),Ms(e,1.77*n,1.94,.11,1.11,.418,.85,.84,r),Ms(e,.92*n,2.44,-.69,1.09,.52,.8,.93,r),Ms(e,-.22*n,2.47,-.32,1.24,.49,.86,.98,r),Ms(e,.37*n,2.36,.7,1.04,.47,.74,.93,r),Ms(e,.92*n,t?3.08:2.93,.06,t?1.31:1.04,.58,.97,1.17,r),$(e,-.65,.14,.57,.45,.56),$(e,.68,.1,.45,.36,.48),$(e,.38,.55,.31,.3,.32),$(e,-.31,.65,.25,.23,.26),$(e,.85,.66,.16,.15,.15),$(e,-.53,.81,.11,.14,.16),Ps(e,-.98,.49,.51),Ps(e,.04,.57,.3),Ps(e,.73,.6,.36),Ps(e,.89,.23,.54),Ns(e,.98,.46,.47,!0),Ns(e,.77,.79,.27,!0),Ns(e,1.19,.28,.36,!0),Ns(e,-.84,.62,.39,!1)}function Rs(e){Q(e,-4.13,-.2,2.92,.91,1.36),Q(e,-3.76,.71,2.25,1.06,1.07),Q(e,-3.87,1.77,2.57,.56,1.25);let t=(e,t)=>[1.71-t*Math.cos(e),2.33+t*Math.sin(e)];for(let n=0;n<9;n++){let r=n*.205,i=r+.205;Z(e,[t(r,5.38),t(r,3.28),t(i,3.28),t(i,5.38)],1.04)}Z(e,[t(1.845,5.38),t(1.845,3.28),t(1.97,3.28),t(2.07,4.2),t(2.01,5.26)],1.03,0xcb7162),Os(e,e=>t(.62+1.26*e,5.37),35,1.24),ks(e,2.52,7.94,1.18,1.45),ks(e,2.91,7.61,-1.13,.93),ks(e,-1.69,6.63,1.2,.58),$(e,.96,.44,.85,.55,.81),$(e,-.24,.12,.58,.69,.65),Ps(e,-.62,.68,.68)}function zs(e){Q(e,-1.58,-.21,3.16,.86,1.34),Z(e,[[-1.42,.65],[1.42,.65],[1.21,1.56],[-1.21,1.56]],1.18),Q(e,-1.43,1.56,2.86,.36,1.26);for(let t of[-1.22,.59])Q(e,t,1.92,.63,.82,.93),Q(e,t,2.74,.63,.85,.91);Z(e,[[-1.25,3.59],[1.25,3.59],[1.57,4.11],[-1.57,4.11]],1.15,0xe59a6b),Q(e,-1.68,4.11,3.36,.44,1.34),Os(e,e=>[3.39*e-1.7,4.52+.08*e],16,1.44),ks(e,-.99,4.73,1.41,.83),ks(e,1.3,4.77,-1.33,.71),$(e,1.44,.98,.58,.53,.58),Ps(e,1.35,1.56,.64)}function Bs(e){for(let[t,n,r,i]of[[-.4,.94,1.06,[-4.18,-1.89,.13,2.38,4.09]],[.54,.82,.97,[-4.09,-2.61,-.87,1.28,3.04]],[1.36,.77,.94,[-4.04,-1.8,.14,1.87]],[2.13,.61,1.06,[-4.17,-2.33,-.41]]])for(let a=1;a<i.length;a++)Q(e,i[a-1],t,i[a]-i[a-1],n,r);Os(e,e=>[-4.17+3.75*e,2.73-.12*e],19,1.2),ks(e,-1.23,2.86,1.17,.77),ks(e,-3.39,2.95,-1.11,1.13),$(e,3.19,.97,.74,.92,.72),$(e,4.13,.32,.67,.68,.91),Ps(e,2.72,1.29,.79),Ns(e,2.71,1.44,.68,!0)}function Vs(e){Z(e,[[-1.86,-.38],[.65,-.28],[.28,.47],[-2.1,.71]],1.37,8934241),Z(e,[[.65,-.28],[1.87,-.23],[2.12,.32],[.28,.47]],1.42,0xab625e),Z(e,[[-2.19,.7],[-.65,.53],[-.34,1.21],[-2.04,1.32]],1.55,0xd58464),Z(e,[[-.65,.53],[2.09,.31],[2.36,.88],[-.34,1.21]],1.58,0xcc6c5a),Z(e,[[-2.13,1.32],[2.39,.86],[2.2,1.29],[1.52,1.48],[-2.29,1.87]],1.62,0xf5ab77),Os(e,e=>[-2.26+4.49*e,1.85-.52*e],21,1.73),ks(e,-1.76,1.97,1.66,.72),ks(e,1.32,1.57,-1.68,.64),$(e,1.74,1.68,.68,.43,.58),Ps(e,1.04,1.68,.63)}function Hs(e,t,n){let r=[];for(let[i,[a,o,s]]of n.entries()){let c=[];for(let n=0;n<16;n++){let r=n*ys/16;c.push(e.vertex(t+Math.cos(r)*o,a,Math.sin(r)*o,s,1-.16*Math.cos(2*r)))}i?e.band(r,c):e.cap(c,e.vertex(t,a,0,s)),i===n.length-1&&e.cap(c,e.vertex(t,a,0,s),!0),r=c}}function Us(e){$(e,-.33,0,.78,.82,.77),$(e,.61,.12,.58,.52,.57),$(e,.12,.56,.42,.39,.45),Cs(e,[[-.48,.21,.03,.19],[-.41,1.67,.02,.14],[-.54,2.68,0,.15],[-.34,3.23,0,.1]],9),Cs(e,[[-.91,2.52,0,.13],[.03,2.74,0,.11],[.88,2.68,0,.09],[1.15,2.85,0,.058]],7),Cs(e,[[-.49,1.82,.02,.087],[.04,2.41,0,.081],[.31,2.72,0,.062]],6),e.grain=`satin`,Hs(e,.68,[[1.27,.05,0xdc7044],[1.38,.13,0xff9632],[1.57,.04,0x9c5c37],[1.71,.04,5451835],[1.57,.38,7683635],[1.51,.44,0xffbd3d],[1.6,.45,0xffda73],[1.71,.35,0xd17927],[2.18,.27,0xffc241],[2.26,.09,0xffdb74],[2.68,.044,8931883]]),Hs(e,.68,[[2.04,.42,1394521],[2.1,.44,2192238],[2.29,.21,4103307],[2.32,.08,0xffc241]]),Z(e,[[-1.63,2.31],[-1.05,2.58],[-.59,2.86],[-.56,3.14],[-1.15,2.99],[-1.84,2.89],[-1.38,2.66]],.11,0xd74732),e.grain=`leaves`,Ps(e,-.69,.55,.72),Ns(e,-.71,.59,.78,!1),Ns(e,-.95,.43,.58,!0)}function Ws(e,t,n=!1){let r=new Ss(n);switch(e){case`aqueduct`:As(r);break;case`arch`:js(r);break;case`tree`:Ls(r,!!(t&1));break;case`rock`:Is(r);break;case`bush`:Fs(r,!!(t&1));break;case`crescent`:Rs(r);break;case`column`:zs(r);break;case`seawall`:Bs(r);break;case`turf`:Vs(r);break;case`buoy`:Us(r);break;default:return null}return r.finish((n?`Orchard Jade `:`Whistlepine `)+e)}var Gs=new WeakMap;function Ks(e,t=!1,n=ze()){let r=new h;r.name=t?`Orchard Jade grove`:`Whistlepine grove`;let i=new Map;for(let e of n){let t=e.kind+`:`+hs(e);i.has(t)||i.set(t,[]),i.get(t).push(e)}let a=[];for(let n of i.values()){let i=Ws(n[0].kind,hs(n[0]),t),o=new de(i.geometry,i.material,n.length);o.name=i.name,o.receiveShadow=o.castShadow=!0,o.raycast=()=>{};let s=i.geometry.boundingBox,c=n.map((t,n)=>{let{at:[r,i],lift:a,yaw:c,scale:l}=t,u=r*2,d=i*2,f=k.degToRad(c),p=new y().makeRotationY(f).scale(new T(l,l,l)).setPosition(u,e(u,d)+a*2,d);o.setMatrixAt(n,p);let m=s.getCenter(new T).applyMatrix4(p),h=s.getSize(new T).multiplyScalar(l*.5),g=Math.cos(f),_=Math.sin(f),v=Math.abs(g)+Math.abs(_)+.1;return{prop:t,matrix:p,x:m.x,z:m.z,cos:g,sin:_,halfX:h.x+v,halfZ:h.z+v,visible:!0}});o.computeBoundingSphere(),r.add(o),a.push({mesh:o,pieces:c})}return Gs.set(r,a),r}function qs(e,t,n){let r=Gs.get(e);if(!r)return;let i=!1;for(let{mesh:e,pieces:n}of r){let r=!1;for(let e of n){let n=!0;for(let r of t){if(r.motion?.phase===`jump`)continue;let t=r.x-e.x,i=r.z-e.z;if(Math.abs(e.cos*t-e.sin*i)<=e.halfX&&Math.abs(e.sin*t+e.cos*i)<=e.halfZ){n=!1;break}}e.visible!==n&&(e.visible=n,r=!0)}if(r){i=!0,e.count=0;for(let t of n)t.visible&&e.setMatrixAt(e.count++,t.matrix);e.instanceMatrix.needsUpdate=!0}}if(i&&n){let e=[];for(let{pieces:t}of r)for(let n of t)n.visible&&e.push(n.prop);n(e)}}var Js=new Map,Ys=new WeakMap;function Xs(e,t,n=2,r=!1,i=!1){let a=(r?i?`jade:`:`pine:`:``)+e.kind+`:`+hs(e),o=Js.get(a);if(!o){let t=r?Ws(e.kind,hs(e),i):null;if(!t){let n=new is;gs(n,e),t=n.finish(e.kind)}o={mesh:t,refs:0},Js.set(a,o)}let s=new h,c=o.mesh.clone();return c.material=o.mesh.material.clone(),s.name=(r?i?`Orchard Jade `:`Whistlepine `:`Tidecut `)+e.kind,s.userData.studioPropId=e.id,c.userData.studioPropId=e.id,s.position.set(e.at[0]*n,t+e.lift*n,e.at[1]*n),s.rotation.y=k.degToRad(e.yaw),s.scale.setScalar(e.scale*n/2),s.add(c),o.refs++,Ys.set(s,{template:o,material:c.material}),s}function Zs(e){let t=Ys.get(e);t&&(Ys.delete(e),t.material.dispose(),--t.template.refs===0&&t.template.mesh.geometry.dispose())}export{$t as A,rt as B,Gi as C,ui as D,fi as E,ct as F,Be as G,Ue as H,Tt as I,Ye as K,Ct as L,It as M,Pt as N,en as O,Nt as P,dt as R,ta as S,pi as T,He as U,tt as V,Ve as W,Fo as _,is as a,Ha as b,rs as c,Jo as d,No as f,Po as g,Lo as h,Ks as i,zt as j,Ut as k,ns as l,To as m,Zs as n,hs as o,Bo as p,Ke as q,qs as r,gs as s,Xs as t,Zo as u,uo as v,di as w,na as x,lo as y,wt as z};