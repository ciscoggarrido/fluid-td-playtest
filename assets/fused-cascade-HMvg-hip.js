//# allFunctionsCalledOnLoad
import{i as e}from"./three.module-DywH7xFp.js";import{A as t,E as n,Gt as r,Ht as i,Lt as a,Qa as o,Qr as s,Qt as c,St as l,_r as u,ar as d,bt as f,do as p,fa as m,in as h,ir as g,j as _,jr as v,lr as y,no as b,or as x,pn as S,qa as C,qt as ee,ro as w,sn as te,sr as ne,ta as T,tr as re,wr as ie,z as ae,zi as oe}from"./three.core-DYovrwfO.js";import{a as E,d as se,y as ce}from"./big-small-CfzY1TYF.js";import{D as le,E as ue,M as de,N as fe,T as D,b as O}from"./curved-land-sdywK6uw.js";import{z as pe}from"./surface-vw92-PEJ.js";import{a as me}from"./headquarters-Cg0uv2EZ.js";import{n as he,t as ge}from"./land-sites-GfqUJhMk.js";import{G as _e,H as ve,J as ye,U as be,W as xe,q as Se}from"./world-CXZRpMuY.js";import{E as Ce,s as we}from"./camps-BEnjs9gI.js";import{u as Te}from"./vents-DyOHW4DL.js";import{a as Ee,i as De,n as Oe,o as ke,t as Ae}from"./polish-BIcbsQXk.js";import{i as je,n as Me}from"./detail-rr6SNaa4.js";import{i as Ne}from"./shader-noise-BpngFJIe.js";import{_ as k,a as A,f as Pe,g as j,h as Fe,m as Ie,o as M,p as Le,t as Re,u as N}from"./pines-DPRY7G88.js";import{a as ze,c as Be,i as Ve}from"./simple-shapes-B5oQdTf1.js";import{t as He}from"./far-shapes-CqHKmHWH.js";var{cos:Ue,sin:We,PI:Ge,sqrt:Ke,max:qe}=Math,P={well:0,limp:1,falls:2,sprouts:3,grows:4},F={tree:1.3,break:.66,sheds:[.9,3.3],falls:3.7,lies:5.1,sinks:5.7,gone:9.6,limp:2.8,grown:7},I={depth:.1,small:.5,tree:1.3,look:.2,step:1.3},Je=1e3,Ye=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],L={value:0},R=e=>e.toFixed(3),Xe=`vec3(.045,.036,.032)+fateLuma*vec3(.58,.47,.39)`,Ze={wood:Xe,petals:`vec3(.10,.055,.06)+fateLuma*vec3(.86,.62,.58)`,crowns:`mix(${Xe},vec3(.15,.092,.038)+fateLuma*vec3(1.05,.74,.36),step(2.5,mediumID))`},Qe={wood:``,petals:`#define FATE_PETAL
`,crowns:`#define FATE_CROWN
`},z={stump:[0,0,0,0,0],foot:[.25,0,0,0,0],falls:[1,0,0,0,0]},$e=`
  attribute vec3 fate; // when it began, which way it falls (in the plant's own frame), what happens to it
  #ifdef FATE_PETAL
    attribute vec4 petal; // where it grows, and when it lets go, 0 to 1
  #else
    attribute float limb; // 1 above the break, .25 a small plant at the foot
  #endif
  #ifdef FATE_CROWN
    attribute vec4 clump; // see PART
  #endif
  uniform float fateClock;
  float fateDry;
  void fateTip(inout vec3 v,vec2 way,float a){
    float off=dot(v.xz,way),up=v.y;
    v.xz+=way*(off*cos(a)+up*sin(a)-off);
    v.y=up*cos(a)-off*sin(a);
  }
  // A petal or a leaf curls, lets go of its base and sails down, rocking to the side it tips to.
  void fateSail(inout vec3 p,inout vec3 n,vec3 base,float order,float t){
    float go=mix(${R(F.sheds[0])},${R(F.sheds[1])},order),s=max(0.,t-go),own=6.283*fract(order*7.3);
    vec3 q=p-base;
    float curl=smoothstep(go-1.1,go+.5,t);
    q*=(1.-.3*curl)*(1.-smoothstep(2.7,3.5,s));
    q.y-=.13*curl*dot(q.xz,q.xz);
    float turn=.8*s*sin(own),rock=.62*sin(2.4*s)*min(1.,1.4*s);
    fateTip(q,vec2(cos(own),sin(own)),rock);fateTip(n,vec2(cos(own),sin(own)),rock);
    float c=cos(turn),d=sin(turn);
    q.xz=mat2(c,d,-d,c)*q.xz;n.xz=mat2(c,d,-d,c)*n.xz;
    p=base+q;
    p.y-=1.45*s*s/(1.+.55*s);
    p.xz+=vec2(cos(own),sin(own))*(.5*sin(2.4*s-.6)*min(1.,s)+.25*s);
  }
  void fated(inout vec3 p,inout vec3 n){
    fateDry=0.;
    #ifndef USE_INSTANCING
      return; // a study that draws them another way (small-air.ts) has plants that live
    #else
    if(fate.z<.5)return;
    float t=max(0.,fateClock-fate.x);
    if(fate.z<1.5){
      float limp=smoothstep(0.,1.5,t);
      fateDry=smoothstep(0.,.9,t);
      p*=vec3(1.+.2*limp,1.-.78*limp,1.+.2*limp);
      p.y-=.5*smoothstep(1.2,${R(F.limp)},t);
      return;
    }
    vec3 foot=vec3(0.,${R(F.break)},0.);
    if(fate.z>2.5){
      float g=smoothstep(0.,${R(F.grown)},t);
      if(fate.z<3.5){p*=g;return;}
      #ifdef FATE_PETAL
        p=petal.xyz+(p-petal.xyz)*smoothstep(.45,1.,g);
      #else
        // The dead stump turns green wood again while the new tree comes out of it.
        fateDry=(1.-limb)*(1.-g);
        if(limb<.5){if(limb>.1)p.y*=g;return;}
      #endif
      p=foot+(p-foot)*g;
      return;
    }
    t/=sqrt(max(.4,length(instanceMatrix[1].xyz)/${R(F.tree)}));
    // The life goes out of it from the root up.
    fateDry=smoothstep(0.,1.3,t-.36*max(0.,p.y));
    #ifdef FATE_PETAL
      fateSail(p,n,petal.xyz,petal.w,t);
    #else
      if(limb<.1)return;
      if(limb<.5){
        p.y=p.y*(1.-.8*smoothstep(0.,1.5,t))-.5*smoothstep(1.2,${R(F.limp)},t);
        return;
      }
      #ifdef FATE_CROWN
        if(clump.w>0.){fateSail(p,n,clump.xyz,clump.w,t);return;}
        if(clump.w<0.){
          // A head of leaves shrivels to a few dry tufts on its branch.
          float own=fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5),dry=smoothstep(0.,1.9,t-1.5*(-clump.w)-.3);
          p=clump.xyz+(p-clump.xyz)*(1.-dry*(.6+.32*own));
          p.y-=.12*dry;
        }
      #endif
      vec2 way=vec2(cos(fate.y),sin(fate.y));
      // The ribs hang once the petals are off.
      float far=length(p.xz);
      p.y-=.16*far*far*smoothstep(1.,3.6,t);
      float u=clamp((t-${R(F.falls)})/${R(F.lies-F.falls)},0.,1.);
      float a=.075*smoothstep(${R(F.falls-1)},${R(F.falls)},t)+1.44*u*u*(.3+.7*u)-.07*sin(3.1416*clamp((t-${R(F.lies)})/.55,0.,1.));
      p-=foot;fateTip(p,way,a);fateTip(n,way,a);p+=foot;
      p.y-=.42*u*u;
      float down=clamp((t-${R(F.sinks)})/${R(F.gone-F.sinks)},0.,1.);
      p.y-=2.3*down*sqrt(down);
      if(down==1.)p=vec3(0.,-1.,0.);
    #endif
    #endif
  }
`,et=e=>{e.uniforms.fateClock=L},tt=(e,t,n)=>{if(!e.includes(t))throw Error(`Plants: no `+t);return e.replace(t,n)};function nt(e,t){let n=e.onBeforeCompile,r=t===`petals`;e.onBeforeCompile=function(i,a){n.call(e,i,a),et(i),i.vertexShader=`varying float fateDead;
`+Qe[t]+$e+tt(tt(i.vertexShader,`#include <defaultnormal_vertex>`,`vec3 fatePoint=position;fated(fatePoint,objectNormal);fateDead=fateDry;
#include <defaultnormal_vertex>`),`#include <project_vertex>`,`transformed+=fatePoint-position;
#include <project_vertex>`),i.fragmentShader=`varying float fateDead;
`+tt(i.fragmentShader,`#include <metalnessmap_fragment>`,`
      float fateLuma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      diffuseColor.rgb=mix(diffuseColor.rgb,${Ze[t]},.92*fateDead*(1.-step(.5,mediumID)*step(mediumID,1.5))); // stones stay as they are
      ${r?`diffuseColor.a=mix(diffuseColor.a,1.,.7*fateDead);`:``}
      #include <metalnessmap_fragment>`)},e.customProgramCacheKey=()=>`plant fate `+t}function rt(e,t=new ne({depthPacking:s})){let n=t.onBeforeCompile;return t.onBeforeCompile=(r,i)=>{n.call(t,r,i),et(r),r.vertexShader=Qe[e]+$e+tt(r.vertexShader,`#include <project_vertex>`,`vec3 fatePoint=position,fateNormal=vec3(0.,1.,0.);fated(fatePoint,fateNormal);transformed+=fatePoint-position;
#include <project_vertex>`)},t.customProgramCacheKey=()=>`plant fate shade `+e,t}var it=`
  attribute vec3 fate; uniform float fateClock;
  float fateWell(){
    float t=fateClock-fate.x;
    return fate.z<.5?1.:fate.z>2.5?smoothstep(${R(.6*F.grown)},${R(F.grown)},t):1.-smoothstep(.2,${R(F.sheds[1]-.6)},t);
  }
`,at=e=>e.since+.2+(e.tree?F.gone*Ke(qe(.4,e.size/F.tree)):F.limp),ot=e=>e.kind===P.well?-1/0:e.kind===P.limp||e.kind===P.falls?at(e):e.since+F.grown,st=class{plants=[];at=new Map;last=NaN;shown=0;unit;constructor(e){this.unit=e}add(e){let t=e.x+` `+e.z+` `+e.tree,n=this.at.get(t);return n||(this.at.set(t,n={...e,wet:0,kind:P.well,since:0,way:0,gone:!1}),this.plants.push(n)),n}update(e,t,n,r=!1){let i=!(e>=this.last),a=e-this.last,o=t<this.shown;if(o)for(let e of this.plants)e.since=t-Je;if(this.shown=t,!i&&!o&&a<I.look)return!1;this.last=e;for(let e of this.plants){let{soaked:s,drained:c,blooms:l}=this.foot(e,n),u=e.kind===P.limp||e.kind===P.falls,d=e.kind,f=r?t-Je:t;i?(d=s||c?e.tree?P.falls:P.limp:P.well,f=t-Je,e.wet=0):u?e.gone&&l&&!s&&(d=e.tree?P.grows:P.sprouts):(e.wet=s?e.wet+a:0,e.wet>=(e.tree?I.tree:I.small)&&(d=e.tree?P.falls:P.limp)),d!==e.kind&&(e.kind=d,e.since=f,e.wet=0,d===P.falls&&(e.way=this.way(e,n)+e.yaw),o=!0);let p=(d===P.limp||d===P.falls)&&t>=at(e);p!==e.gone&&(e.gone=p,o=!0)}return o}foot(e,{goo:t,terrain:n,width:r,spacing:i,ink:a}){let{unit:o}=this,s=o*(e.tree?.25*e.size:.3),c=o*e.y,l=!1,u=!1,d=!1;for(let[f,p]of Ye){let m=Math.floor((o*e.z+p*s)/i)*r+Math.floor((o*e.x+f*s)/i);!(m>=0&&m<t.length)||Math.abs(n[m]-c)>I.step||(l||=t[m]>=I.depth,u||=a[4*m+2]>127,d||=!a[4*m+2]&&a[4*m+3]>60)}return{soaked:l,drained:u,blooms:d}}way(e,{goo:t,terrain:n,width:r,spacing:i}){let{unit:a}=this,o=1.7*e.x+2.3*e.z,s=a*e.y,c=-1/0,l=0,u=0,d=0,f=0;for(let p=0;p<12;p++){let m=o+p*Ge/6,h=0;for(let o of[1,2,3]){let c=a*e.size*o,l=Math.floor((a*e.z+c*We(m))/i)*r+Math.floor((a*e.x+c*Ue(m))/i);h+=l>=0&&l<t.length?Math.abs(n[l]-s)>I.step?-.5:Math.min(1.2,t[l]):-1}u+=h*Ue(m),d+=h*We(m),f+=Math.abs(h),h>c+1e-4&&(c=h,l=m)}return Math.hypot(u,d)>.2*f?Math.atan2(d,u):l}},{cos:B,sin:V,PI:H,hypot:ct}=Math,lt=(e,t,n)=>e+(t-e)*n,U=(e,t,n)=>[16,8,0].reduce((r,i)=>r|Math.round(lt(e>>i&255,t>>i&255,n))<<i,0),ut=(e,t)=>{let n=1;for(;n<e.length-1&&t>e[n][0];)n++;let[r,i]=e[n-1],[a,o]=e[n];return U(i,o,Math.min(1,Math.max(0,(t-r)/(a-r))))},dt=0xffe3bf,ft=6,pt=e=>B(ft*e+.6*V(2*e)),mt=([e,t,n,r,i],a,o=1)=>{let s=k*a/24+t*.12,c=o*r*(1+i*pt(s));return[e+c*B(s),t,n+c*V(s)]};function ht(e,t,n){e.grain=`wood`;let r=[],i=-1;for(let a of t){let t=[],o=a[1];for(let r=0;r<24;r++){let i=U(U(0xcfa38c,0xfff4e0,.5+.5*pt(k*r/24+o*.12)),0xf3a08c,Math.max(0,(o/n-.72)*1.5));t.push(e.vertex(...mt(a,r),i,o>-.1?1.45:1))}r.length?e.band(r,t):i=t[0],r=t}let[a,o,s]=t.at(-1);return o===n&&e.cap(r,e.vertex(a,o+.05,s,0xffd9bd),!0),e.grain=`leaves`,i}function gt(e,t,n,r,i){e.grain=`wood`;let a=i?1:-1,o=[],s=[],c=e.vertex(...t(0,0,-.35*r*a),0xc99a72,.8);for(let i=0;i<n;i++){let c=.5-.5*a*B(k*i/n-.5),l=[.9,.7,.15,.4,1,.6,.1,.3][i%8];o.push(e.vertex(...t(i,.99,0),0xdcb48e,1.2)),s.push(e.vertex(...t(i+.5,.68,a*r*(.1+l*c)),dt,1.25))}let l=(t,n,r)=>i?e.face(t,n,r):e.face(t,r,n);for(let e=0;e<n;e++){let t=(e+1)%n;l(o[e],s[e],o[t]),l(s[e],s[t],o[t]),l(c,s[t],s[e])}e.grain=`leaves`}var _t=.34,vt=e=>_t*e;function yt(e,t,n,r,i=5){e.grain=`wood`;let a=ct(n[0]-t[0],n[2]-t[2])||1,o=(n[0]-t[0])/a,s=(n[2]-t[2])/a,c=[];for(let l=0;l<=5;l++){let u=l/5,d=a*(.25*u+.75*u*u),f=lt(t[1],n[1],1-(1-u)**1.35),p=t[0]+o*d,m=t[2]+s*d,h=r*(1-.72*u),g=[],_=f+vt(s*d),v=.35+.5*u;for(let t=0;t<i;t++){let n=k*t/i,r=B(n)*h,a=V(n)*h;g.push(e.vertex(p-s*r-o*a*(1-v),_+a*v,m+o*r-s*a*(1-v),U(0xffecd2,0xf07f72,u*u),1.4+.12*V(n)))}l&&e.band(g,c),c=g}e.grain=`leaves`}var bt=[[0,0x9c0a20],[.16,0xc91f33],[.36,0xee4a4e],[.62,0xfb7a7a],[.84,0xff9c9f],[1,0xf6a3ba]];function xt(e,{alpha:t,sun:n,petal:r},i,a,o,s,c,l,u,d){let f=o>1.8?25:o>1?17:9,p=[.16,.36,.58,.78,.925,.965,1],m=[B(a),V(a)],h=(e,t)=>{let n=e/o,r=s*.2*(1-(t/s)**2),a=m[1]*e+m[0]*t;return[i[0]+m[0]*e-m[1]*t,i[1]+c*V(H*.62*n)-l*n*n*n+r*V(H*Math.min(1,n+.12))+vt(a),i[2]+a]},g=e.vertex(...h(0,0),bt[0][1],.92);t.push(1),n.push(d?0:2);let _=[];for(let[r,i]of p.entries()){let a=[];for(let c=0;c<f;c++){let l=H*(2*c/(f-1)-1),p=o*(.5+.5*B(l)),m=s*V(l)*(.62+.38*B(l*.5)),g=c%2==0,_=r>=5,v=ct(i*p/o,.5*i*m/s),y=_?0xffe9e2:g&&r>0?U(ut(bt,v),0xffe0d6,.5-.2*v):ut(bt,v);a.push(e.vertex(...h(p*i,m*i),y,_?1.3:g?1.2:1.12)),t.push(_?1:lt(1,g?Math.min(1,u+.08):u,Math.min(1,v*1.25))),n.push(d?Math.max(0,1-.5*((i*p/o-.63)/.23)**2-.5*(i*m/s/.42)**2):2)}for(let t=0;t<f-1;t++)r?(e.face(_[t],_[t+1],a[t]),e.face(a[t],_[t+1],a[t+1])):e.face(g,a[t+1],a[t]);_=a}let v=2.7*a,y=.72*(v-Math.floor(v))+.28*Math.min(1,Math.max(0,(i[1]-3.7)/.9));for(;r&&r.length<4*t.length;)r.push(...i,y)}var St=3,Ct={parasol:{top:[.16,2.5,.04],wood:[[0,-.22,0,.86,.42],[0,.02,0,.66,.4],[.02,.24,0,.47,.3],[.03,.62,.01,.35,.18],[.02,1.2,.02,.285,.1],[.07,1.86,.03,.265,.09],[.14,2.3,.04,.29,.16],[.16,2.52,.04,.2,.2]],whorls:[[5,3.96,2.5,1.3,.34,.86,.35,.88],[4,4.5,1.42,.84,.3,.44,.95,.92],[4,4.72,.46,.3,.24,-.08,.3,1]]},parasolYoung:{top:[-.07,2.55,.02],wood:[[0,-.22,0,.7,.4],[0,.02,0,.52,.36],[-.02,.26,0,.35,.26],[-.04,.7,.01,.25,.14],[-.07,1.5,.02,.2,.08],[-.08,2.2,.02,.2,.12],[-.07,2.55,.02,.15,.2]],whorls:[[4,3.72,2.25,1.4,.3,.78,.9,.88],[5,4.16,1.25,.68,.26,.38,.2,.92],[3,4.34,.4,.27,.2,-.08,.6,1]]}},wt=(e,[t,n,r,i,,,a])=>Array.from({length:t},(o,s)=>({a:a+k*s/t+.16*(e.rand()-.5),y:n+(s%2?.12:0)*r/2.4,long:r*(.9+.2*e.rand()),wide:i*(.94+.12*e.rand())})).sort((e,t)=>e.y-t.y);function Tt(e,t){let{top:[n,r,i],wood:a,whorls:o}=Ct[t],s=a.at(-1)[1],c=a[St],l=(e,t,n)=>{let[r,i,a]=mt(c,e,t);return[r,i+n,a]};ht(e,a.slice(St),s),gt(e,l,24,.4,!1);for(let[t,a]of o.slice(0,2).entries())for(let o of wt(e,a))for(let a of t?[0]:[-.5,0,.5]){let s=o.a+a*.72,c=o.long*(t?.42:a?.56:.66),l=r-(a?.36:.14);yt(e,[n+.12*B(s),l,i+.12*V(s)],[n+c*B(s),o.y+(t?.06:a?.02:.1),i+c*V(s)],t?.075:.092)}let u=ht(e,a.slice(0,4),s);return gt(e,l,24,.4,!0),u}function Et(e,t,n){let{top:[r,,i],whorls:a}=Ct[t];for(let[t,o]of a.entries())for(let a of wt(e,o))xt(e,n,[r,a.y,i],a.a,a.long,a.wide,o[4],o[5],o[7],!t)}function Dt(e,t,n,r,i,a){let o=[B(r),V(r)],s=i*.27,c=[];for(let e=0;e<4;e++){let t=e/4;c.push([-.1*i*V(H*t),i*.74*t,a*(1-.2*t)])}for(let e=0;e<=13;e++){let t=H-e/13*k*1.32,n=s*(1-.78*e/13);c.push([s+n*B(t),i*.74+n*V(t),a*(.8-.42*e/13)])}let l=[];for(let[r,[i,a,s]]of c.entries()){let[u,d]=[c[Math.max(0,r-1)],c[Math.min(c.length-1,r+1)]],f=ct(d[0]-u[0],d[1]-u[1])||1,p=-(d[1]-u[1])/f,m=(d[0]-u[0])/f,h=[];for(let l=0;l<5;l++){let u=k*l/5,d=B(u)*s,f=V(u)*s*1.15,g=i+p*d;h.push(e.vertex(t+o[0]*g-o[1]*f,a+m*d,n+o[1]*g+o[0]*f,U(6266666,0xdcee4e,.25+.75*r/c.length),(r%2?1.35:1.12)+.15*B(u)))}r&&e.band(h,l),l=h}let[u,d]=c.at(-1);e.cap(l,e.vertex(t+o[0]*u,d,n+o[1]*u,0xe6f36a,1.3))}function W(e,t,n,r,i,a=!1){e.grain=`satin`;let o=[];for(let s=0;s<=4;s++){let c=H*(.94-.86*s/4),l=[];for(let o=0;o<8;o++){let u=k*o/8;l.push(e.vertex(t+i*V(c)*B(u),n+i*.95*B(c),r+i*V(c)*V(u),U(a?0xd98f6c:0xd9566a,a?0xffedd2:0xffc9c6,s/4),1.18))}s&&e.band(o,l),o=l}e.cap(o,e.vertex(t,n+i*.96,r,a?0xfff6e4:0xffe2dc,1.2),!0),e.grain=`leaves`}function Ot(e,t,n,r,i,a){for(let o=0;o<r;o++){let s=a+k*o/r+.3*e.rand(),c=i*(.8+.4*e.rand()),l=B(s),u=V(s),d=c*.2,f=c*(.42+o%2*.2),p=[t+l*c*.55,f,n+u*c*.55];Ie(e,[t+l*.05,.02,n+u*.05],p,[-u*d,.02,l*d],3833136),Ie(e,[t+l*c*.34,f*.72,n+u*c*.34],[t+l*c,f*.42,n+u*c],[-u*d*1.15,.02,l*d*1.15],o%2?7647802:5215284)}}function kt(e){Ot(e,-.1,-.06,8,.82,.2),Ot(e,.42,.3,6,.52,1.1),Dt(e,-.16,-.16,.5,1.25,.085),Dt(e,.3,-.1,2.7,.86,.064),W(e,-.5,.16,.42,.2),W(e,-.17,.13,.58,.15,!0),W(e,.62,.12,.02,.14)}function At(e){Ot(e,.02,-.05,6,.62,.5),W(e,.24,.2,.26,.27),W(e,-.26,.15,.3,.2,!0),W(e,.02,.11,.52,.14)}function jt(e,t){for(let n=0;n<4;n++){let r=(n+.5)/4,i=e.vertex(0,.05,0,0xff8d92,1.2),a=[];for(let t=0;t<6;t++){let n=k*t/6;a.push(e.vertex(.19*B(n),0,.12*V(n),0xffb3b8,1.2))}e.cap(a,i,!0);for(let e=0;e<7;e++)t.push(r)}}var{cos:G,sin:K}=Math,Mt=e=>e-Math.floor(e),Nt=(e,t,n)=>e+(t-e)*n;function q(e,t,n,r,i,a,o){e.grain=`leaves`;let s=e.tag,c=(i,a,o)=>{s===z.falls&&(e.tag=[1,...i,a*(.05+.95*Mt(3.7*t+5.3*r+1.9*n+.618*o))])};c([t,n,r],-1,0);let l=e.rand()*k,u=i<.55,d=u?8:15,f=u?2:8,p=u?[[-.52,.85,1062458],[.22,1,3371060],[.84,.57,9547056]]:[[-.82,.6,1125430],[-.34,.98,934465],[.18,1,1989695],[.54,.84,4356924],[.86,.57,0x98b32a]],m=[];for(let[s,[c,u,f]]of p.entries()){let p=[];for(let m=0;m<d;m++){let h=k*m/d,g=l+h,_=.13*G(5*g)+.071*K(3*g)+.045*K(7*g+s*.46),v=u*(1+_),y=.17*K(5*g+.87)+.13*K(2*g);p.push(e.vertex(t+i*(v*G(h)+c*.12),n+a*(c+y*u),r+.92*i*v*K(h),f,o*(1.04+1.38*_-.19*G(h))))}s?e.band(m,p):e.cap(p,e.vertex(t,n-a,r,1060658)),m=p}e.cap(m,e.vertex(t+.16*i,n+a,r,0xe8ce48,o),!0);for(let o=0;o<f;o++){let s=l+k*o/f,u=G(s),d=K(s),p=o%2==0?.35:.77,m=p<.5?.99:.62,h=[t+u*i*m*.74,n+a*p,r+d*i*m*.72],g=[t+i*(u*m*1.09+.09),n+a*(p+.18*e.rand()),r+d*i*m*1.08];c(h,1,o+1),Ie(e,h,g,[-d*i*.131,a*.056,u*i*.132],p<.5?6922297:0xc1c737)}e.tag=s}function Pt(e,t,n,r){let[i,a]=j(e,t,n,!0,{knot:r,tag:z.falls}),[o,s,c]=t[r];for(let a of[!1,!0]){let[l,u,d]=t[a?r+1:r-1],f=[(l-o)/(u-s),(d-c)/(u-s)];e.tag=a?z.stump:z.falls,gt(e,(t,r,a)=>{let l=e.at(i[Math.floor(t)%n]),u=e.at(i[Math.ceil(t)%n]),d=t%1;return[o+r*(Nt(l[0],u[0],d)-o)+f[0]*a,s+r*(Nt(l[1],u[1],d)-s)+a,c+r*(Nt(l[2],u[2],d)-c)+f[1]*a]},n,1.1*t[r][3],a)}return e.tag=z.falls,i.map((e,t)=>[e,a[t]])}function Ft(e){e.tag=z.stump;for(let t of[.36,1.31,2.19,3.25,4.18,5.61]){let n=G(t),r=K(t);j(e,[[-.06,.82,0,.22],[.23*n,.32,.23*r,.19],[.48*n,.13,.45*r,.13],[.83*n,-.06,.8*r,.04]],6)}let t=Pt(e,[[0,-.15,0,.48],[-.11,.36,0,.33],[-.06,.68,.03,.27],[.22,1.24,.09,.22],[.43,1.65,.01,.17],[.3,2.09,-.1,.15],[.12,2.37,0,.1],[.14,2.85,.03,.067]],10,2);for(let[t,[n,r,i,a]]of[[-1.54,1.93,.16,.76],[1.58,2.05,.18,.71],[.43,2.26,-.96,.84],[-.74,2.47,-.77,.8],[-.76,2.32,.84,.81],[.78,2.46,.81,.76],[-.85,2.84,.06,.91],[1.05,2.94,-.14,.81],[.17,3.31,.27,.85]].entries()){j(e,[[t<2?-.05:.3,t<2?.56:t<6?1.25:1.87,0,.145],[.37*n,r-.97,.29*i,.115],[.81*n,r-.75,.82*i,.096],[n,r-.31,i,.058]],7);let o=.51+t*.075;q(e,n,r,i,a,a*.79,o),q(e,n-a*.64,r-.09,i+a*.36,a*.59,a*.51,o*.88),q(e,n+a*.71,r-.23,i+a*.31,a*.57,a*.53,o*.94),t>4&&q(e,n+a*.23,r+a*.29,i+a*.48,a*.53,a*.37,o*1.04);for(let o=0;o<6;o++){let s=o*k/6+2.6*t,c=G(s),l=K(s),u=[n+.78*a*c,r+.06,i+.71*a*l];e.tag=[1,...u,.05+.95*Mt(.618*(6*t+o))],Ie(e,u,[n+1.15*a*c,r-.52*a,i+1.09*a*l],[-.11*l,.026,.11*c],t<5?1466705:5735729)}e.tag=z.falls}return e.tag=z.stump,M(e,-.43,.29,.42,.32,.34),e.tag=z.foot,A(e,.47,.4,.49),Re(e,.58,.45,.36,!0),t}function It(e){e.tag=z.stump;let t=Pt(e,[[0,-.09,0,.21],[.02,.75,0,.12],[-.09,1.96,.02,.063],[.04,2.74,0,.034]],7,1);for(let t=0;t<5;t++){let n=.48+.51*t,r=.056*K(2*t),i=.7-.104*t;e.tag=[1,r,n+.45,0,-.05-.23*t];let a=[];for(let[o,[s,c,l]]of[[.06,.22,1195064],[-.02,1,1331527],[.47,.68,3438142],[.77,.36,6852908]].entries()){let u=[];for(let a=0;a<14;a++){let o=k*(a/14+.37*t),d=a%2==0?.77:1+.22*K(3*o+.3);u.push(e.vertex(r+c*i*d*G(o),n+s+.36*c*(.89-d),c*i*d*K(o),l,(.74+t*.105)*(1-.21*G(o))))}o?e.band(a,u):e.cap(u,e.vertex(r,n,0,733233)),a=u}e.cap(a,e.vertex(r-.07,n+1.23,0,t===4?0xb7bd36:8559909),!0)}return e.tag=z.foot,A(e,-.29,.22,.37),t}function J(e,t,n,r,i,a,o,s=!1){e.grain=`stone`;let c=[[-.98,-.71],[-.81,-1],[.83,-1],[1,-.74],[1,.79],[.81,1],[-.86,.94],[-1,.77]],l=e.rand()*.28-.14,u=e.rand()*.16-.08,d=.85+.23*e.rand(),f=s?[[-.42,1.26,2179671],[.07,1.19,4734284],[.26,1,8477012],[.44,1.04,0xb4674d],[.47,.946,8211013],[.49,1,0xc2724e],[.92,.91,0xe99861],[.98,.81,0xffbe82]]:[[-.36,.94,6964548],[.21,1.06,8016720],[.66,.99,0xb77852],[.88,.98,0xe09662],[.98,.77,0xffbc7b]],p=f.map(([s,d],f)=>c.map(([c,p],m)=>{let h=d*(1+.03*K(m*2+f*.2)+.03*e.rand());return[t+i*(c*h+l*s),n+a*(s+.018*p+.014*c)+c*i*.11,r+o*(p*h+u*s)]})),m=[];for(let t=0;t<8;t++){let n=0,r=0,i=d*(.91+.16*K(t*4.1+l*18));for(let[a,o]of p.entries()){let s=e.vertex(...o[t],f[a][2],i),c=e.vertex(...o[(t+1)%8],f[a][2],i*1.04);a&&(e.face(n,s,r),e.face(r,s,c)),n=s,r=c}m.push(e.vertex(...p.at(-1)[t],0xfdbc7c,d))}e.cap(m,e.vertex(t+i*l,n+a,r+o*u,0xffcf87,d),!0),e.grain=`leaves`}function Lt(e){J(e,-.21,0,-.27,.53,2.85,.64,!0),J(e,-.17,0,.47,.51,2.55,.47,!0),J(e,-.81,0,.14,.41,1.68,.62,!0),J(e,.66,0,.04,.47,2.19,.66,!0),J(e,.53,0,.68,.51,1.29,.42,!0),J(e,1.23,0,.59,.39,.73,.46,!0),J(e,-1.26,0,.4,.36,.62,.41,!0),J(e,-.37,0,1.1,.36,.73,.3,!0)}function Rt(e){J(e,-.12,0,-.07,.51,3.54,.47,!0),J(e,.25,0,.27,.24,3.09,.29,!0),J(e,-.37,0,.41,.27,1.45,.25,!0),J(e,.48,0,-.21,.29,1.84,.41,!0),J(e,.58,0,.47,.23,.58,.33,!0),j(e,[[-.18,3.34,.4,.05],[.05,2.82,.45,.07],[-.03,1.49,.52,.03]],4,!1)}function zt(e){J(e,-.11,0,-.1,.57,1.23,.5,!0),M(e,.41,.21,.33,.65,.41),M(e,-.33,.46,.31,.51,.29)}function Bt(e){e.tag=z.stump,J(e,.03,0,-.04,.66,1.37,.65),J(e,-.62,0,.07,.47,.79,.42),J(e,.47,0,.32,.33,.58,.39),M(e,-.17,.54,.24,.34,.31),e.tag=z.foot,q(e,-.54,.21,.43,.41,.23,.94),A(e,.24,.59,.28)}function Vt(e){e.tag=z.stump,N(e,-.59,-.21,1.17,.79,.46),N(e,-.57,.58,1.13,.55,.44),N(e,.58,-.13,.82,.72,.41),e.tag=z.foot,A(e,-.56,.52,.39),e.tag=z.stump,M(e,.49,.53,.32,.42,.35),e.tag=z.foot,Pe(e,-.25,1.13,.44,.27),q(e,.94,.28,.47,.43,.29,.86)}function Ht(e){e.tag=z.stump,N(e,-1.21,-.29,.84,.95,.47),N(e,-.37,-.17,.96,.86,.53),N(e,.59,-.14,.76,.63,.46),N(e,-.41,.69,1.04,.67,.46),J(e,-1.11,0,.47,.36,.42,.32),e.tag=z.foot,q(e,.82,.32,.39,.48,.27,.96),A(e,-.41,.44,.35),Re(e,-.61,.62,.39,!1)}function Ut(e){M(e,-.52,.17,.26,.29,.25),J(e,.09,0,0,.36,.39,.36),M(e,.57,.06,.21,.23,.19),M(e,-.15,.45,.17,.13,.16)}function Wt(e){q(e,-.22,.22,-.06,.44,.31,1.15),q(e,.24,.27,0,.37,.39,.97),q(e,.06,.14,.34,.28,.19,1.2)}function Gt(e){A(e,.05,.08,.84),Re(e,.08,.21,.83,!0),Re(e,.52,.05,.59,!1)}function Kt(e){q(e,.04,.03,-.08,.39,.14,1.24),q(e,.36,.04,-.09,.26,.13,.96),q(e,-.38,.02,-.14,.47,.13,1.03);for(let[t,n]of[[-.54,.52],[-.33,1.23],[-.16,1.98],[.03,1.51],[.17,.86],[.29,1.17],[.52,.38]]){let r=17*t,i=e=>[t+.104*K(e*4+r),.13-n*e,.13+.086*K(3.1*e)+.06*K(r)];j(e,[[...i(0),.04],[...i(.46),.026],[...i(.93),.014]],4,!1);let a=Math.ceil(n*5);for(let t=0;t<a;t++){let n=t/a,[r,o,s]=i(n),c=(1-.45*n)*.127,l=n<.22?0x9db520:n<.64?6586924:4880165;Ie(e,[r,o,s],[r+(t%2?.11:-.11),o-.32,s+.063],[c,.03,.04],l)}}}function qt(e){j(e,[[-.26,.02,-.78,.21],[.02,.21,-.4,.19],[.18,.19,-.03,.18],[.17,-.12,.21,.17],[.07,-.55,.29,.14],[-.4,-1.29,.26,.11],[-.58,-1.65,.19,.063],[-.71,-2.61,.16,.031]],7),j(e,[[.12,-.22,.19,.13],[.25,-.61,.16,.11],[.63,-1.12,.14,.067],[.49,-1.98,.17,.031]],6),j(e,[[.11,-.35,.31,.1],[-.39,-.78,.17,.075],[-.81,-1.08,.13,.028]],5),j(e,[[-.48,-1.47,.22,.08],[-.31,-1.68,.11,.046],[-.38,-2.25,.09,.023]],5),j(e,[[-.13,.23,-.37,.18],[-.29,.15,-.05,.17],[-.52,-.13,.23,.11],[-.79,-.56,.13,.09],[-1.14,-.99,.18,.033]],7),q(e,-.2,.15,-.26,.57,.31,.84),q(e,.43,.09,-.14,.46,.22,.83),A(e,.59,-.24,.41)}var Jt={oak:(e,t)=>{t.seam=Ft(e)},cypress:(e,t)=>{t.seam=It(e)},rubble:Vt,coping:Ht,talus:Bt,scree:Ut,sorrel:Wt,ivy:Kt,roots:qt,skerry:Lt,spire:Rt,reef:zt,bloom:Gt,chip:e=>M(e,0,0,.44,.46,.38),parasol:(e,t)=>{t.stump=Tt(e,`parasol`)},parasolYoung:(e,t)=>{t.stump=Tt(e,`parasolYoung`)},parasolPetals:(e,t)=>Et(e,`parasol`,t),parasolYoungPetals:(e,t)=>Et(e,`parasolYoung`,t),parasolLight:(e,t)=>Et(e,`parasol`,t),parasolYoungLight:(e,t)=>Et(e,`parasolYoung`,t),parasolFall:(e,t)=>jt(e,t.sun),fern:kt,pods:At},Yt;function Xt(){return Yt||(Yt=new ne({depthPacking:s}),Yt.onBeforeCompile=e=>{e.vertexShader=`attribute float sunlit;varying float falls;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
falls=sunlit;`),e.fragmentShader=`varying float falls;
`+e.fragmentShader.replace(`#include <map_fragment>`,`if(falls>.5)discard;
#include <map_fragment>`)},Yt.customProgramCacheKey=()=>`stained shade`,Yt)}var Zt,Qt;function $t(){return Zt||(Zt=new x({color:0xff7a92,transparent:!0,opacity:.36,depthWrite:!1,side:2}),Zt.onBeforeCompile=e=>{e.uniforms.sunWay={value:new w(...Ae)},e.uniforms.fateClock=L,e.vertexShader=`uniform vec3 sunWay;attribute float sunlit;varying float falls,well;
`+it+e.vertexShader.replace(`#include <project_vertex>`,`
      falls=sunlit;well=fateWell();
      // A hand over the turf, so that the grass coat doesn't swallow it.
      vec4 spot=instanceMatrix*vec4(transformed,1.);
      float ground=instanceMatrix[3].y+.32;
      spot.xyz-=sunWay*(spot.y-ground)/sunWay.y;
      vec4 mvPosition=modelViewMatrix*spot;
      gl_Position=projectionMatrix*mvPosition;`),e.fragmentShader=`varying float falls,well;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`diffuseColor.a*=well*smoothstep(.38,.62,falls)*step(falls,1.5);
#include <opaque_fragment>`)},Zt.customProgramCacheKey=()=>`light through petals`,Zt)}function en(){return Qt||(Qt=new y({vertexColors:!0,side:2}),Qt.onBeforeCompile=e=>{Object.assign(e.uniforms,{leafClock:Fe.clock,fateClock:L}),e.vertexShader=`uniform float leafClock;attribute float sunlit;
`+it+e.vertexShader.replace(`#include <begin_vertex>`,`
      float own=fract(sin(dot(instanceMatrix[3].xz,vec2(12.99,78.23))+sunlit*91.7)*43758.5);
      float hour=fract(leafClock/(13.+7.*own)+own+sunlit),turn=leafClock*(.9+own)+40.*own;
      float c=cos(turn),s=sin(turn),way=6.2832*fract(own*7.3);
      vec3 transformed=position*fateWell()*smoothstep(0.,.06,hour)*(1.-smoothstep(.95,1.,hour));
      transformed.xy=mat2(c,s,-s,c)*transformed.xy;
      transformed.yz=mat2(s,c,-c,s)*transformed.yz;
      transformed+=vec3(2.1*cos(way)-3.4*hour+.5*sin(turn*.7),3.7*(1.-hour)+.12,2.1*sin(way)+1.1*hour+.4*cos(turn*.6));`)},Qt.customProgramCacheKey=()=>`falling petals`,Qt)}function tn(e,t){let n=e.getAttribute(`normal`),r=new w,i=new w;for(let[e,a]of t)r.fromBufferAttribute(n,e).add(i.fromBufferAttribute(n,a)).normalize(),n.setXYZ(e,r.x,r.y,r.z),n.setXYZ(a,r.x,r.y,r.z)}function nn(e,t){let n=e.getAttribute(`position`),r=new w,i=new w,a=[];for(let e=0;e<24;e++)for(let o=t;o<n.count;o++)r.fromBufferAttribute(n,e).distanceToSquared(i.fromBufferAttribute(n,o))<=1e-10&&a.push([e,o]);return a}var rn=new Set([`oak`,`cypress`,`sorrel`,`bloom`,`parasol`,`parasolYoung`,`parasolPetals`,`parasolYoungPetals`,`fern`,`pods`]);function an(e){let r=new Le(e===`rubble`||e===`coping`),i={alpha:[],sun:[],petal:[]};r.sway=rn.has(e),Jt[e](r,i);let o=r.finish(`Fused Shelves / `+e),{geometry:s}=o;if(i.sun.length&&s.setAttribute(`sunlit`,new a(i.sun,1)),i.petal.length&&s.setAttribute(`petal`,new a(i.petal,4)),i.stump!==void 0){let e=s.getAttribute(`position`).count;s.setAttribute(`limb`,new a(Array.from({length:e},(e,t)=>Number(t<i.stump)),1)),tn(s,nn(s,i.stump))}let{tags:c}=r;if(c.length&&(s.setAttribute(`limb`,new a(c.filter((e,t)=>t%5==0),1)),s.setAttribute(`clump`,new a(c.filter((e,t)=>t%5>0),4))),i.seam&&tn(s,i.seam),e===`parasolFall`)o.material=en();else if(e.endsWith(`Light`))o.material=$t();else if(i.alpha.length){let e=s.getAttribute(`color`),n=new Float32Array(i.alpha.length*4);for(let t=0;t<i.alpha.length;t++)n.set([e.getX(t),e.getY(t),e.getZ(t),i.alpha[t]],t*4);s.setAttribute(`color`,new t(n,4)),s.getAttribute(`uv`).array.fill(.5),o.customDepthMaterial=Xt(),Object.assign(o.material,{transparent:!0,depthWrite:!1,shadowSide:2,roughness:.55})}return e.startsWith(`parasol`)&&(s.boundingBox=new n(new w(-1.5,-.2,-1.5),new w(1.5,4.9,1.5))),o}var on=(e,t)=>{e.customDepthMaterial&&(e.userData.shadeRests={shade:e.customDepthMaterial,rests:t})},sn=45,cn=2880,ln=30,un=120,dn=8,fn=1/8,pn=20,mn=60,hn=34,gn=e=>{let{geometry:{index:t,attributes:n,drawRange:r},count:i=1}=e;return Math.min((t??n.position).count,r.count)/3*i},_n=ie.prototype,vn=e=>e?e instanceof S?e.data.version:e.version:-1,yn=class{on=!0;copies=!1;made={pictures:0,used:0,kept:0};renderer;draw;records=new WeakMap;now=new Float64Array(hn);frame=0;still=[];rest=[];held=[];lamp=new l;sheet;lay;maps={wide:null,exact:null};box=new Float64Array(10);boxNow=new Float64Array(10);boxSince=0;from=new w;exact=!1;aimed=new w;restsSince=0;valid=!1;madeAt=-1/0;costs=0;waited=0;primed=!1;at=new w;aim=new w;way=new w;right=new w;up=new w;constructor(e,n){this.renderer=e,this.draw=n,this.lay=new T({name:`Shadows that stand still`,glslVersion:r,uniforms:{kept:{value:null},corner:{value:new b},deep:{value:new b(1,0)}},vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
        uniform highp sampler2D kept;
        uniform vec2 corner,deep;
        void main(){
          float d=texelFetch(kept,ivec2(gl_FragCoord.xy)+ivec2(corner),0).r;
          if(d>=1.)discard;
          gl_FragDepth=d*deep.x+deep.y;
        }`,colorWrite:!1,blending:0});let i=new _;i.setAttribute(`position`,new t(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.sheet=new d(i,new x({side:2})),this.sheet.name=`Shadows that stand still`,this.sheet.customDepthMaterial=this.lay,this.sheet.castShadow=!0,this.sheet.frustumCulled=!1,this.sheet.onBeforeShadow=()=>this.copy()}copy(){let{renderer:e}=this,t=e.getRenderTarget(),n=this.exact&&this.copies&&!!t?.depthTexture&&!!this.maps.exact?.depthTexture;this.sheet.geometry.setDrawRange(0,n?0:3),n&&(e.copyTextureToTexture(this.maps.exact.depthTexture,t.depthTexture),e.setRenderTarget(t))}render(e,t,n){let{renderer:r}=this,{shadowMap:i}=r;if(!this.on||!i.enabled||!i.autoUpdate&&!i.needsUpdate){this.draw(e,t,n);return}this.frame++;let[a]=e;if(e.length!==1||!a.isDirectionalLight||!this.look(a,n)){this.valid=!1,this.draw(e,t,n);return}if(this.sort(t.children),this.frame-this.boxSince<dn){if(this.valid=!1,this.draw(e,t,n),this.primed)return;this.primed=this.exact=!0,this.keep([],a,t,n),this.place(a),this.only([this.sheet,...t.children],e,t,n),this.valid=!1;return}let o=this.frame-this.restsSince>=pn;(!this.valid||!this.place(a)||o&&!this.exact)&&(this.exact=o,this.keep(this.still,a,t,n),this.sort(t.children),this.place(a)),this.made.kept?(this.only(this.rest,e,t,n),this.made.used++):this.draw(e,t,n)}look(e,t){let{box:n,boxNow:r,renderer:i}=this,{camera:a,mapSize:o}=e.shadow;this.at.setFromMatrixPosition(e.matrixWorld),this.aim.setFromMatrixPosition(e.target.matrixWorld),this.aimed.equals(this.aim)||(this.aimed.copy(this.aim),this.restsSince=this.frame),this.way.subVectors(this.at,this.aim);let s=this.way.length();if(!(s>0)||a.left!==-a.right||a.bottom!==-a.top||a.right!==a.top||o.x!==o.y)return!1;this.way.divideScalar(s),this.right.crossVectors(ie.DEFAULT_UP,this.way).normalize(),this.up.crossVectors(this.way,this.right),r[0]=a.right,r[1]=a.near,r[2]=a.far,r[3]=o.x,r[4]=Math.round(s*1e6),r[5]=Math.round(this.way.x*1e9),r[6]=Math.round(this.way.y*1e9),r[7]=Math.round(this.way.z*1e9),r[8]=t.layers.mask,r[9]=a.layers.mask;for(let e=0;e<r.length;e++)if(n[e]!==r[e]){n.set(r),this.boxSince=this.frame,this.valid=!1;break}return this.room(o.x)<=i.capabilities.maxTextureSize&&!i.state.buffers.depth.getReversed()}room(e){return e+2*Math.ceil(e*fn)}sort(e){let{still:t,rest:n,frame:r}=this,i=0,a=1,o=0,s=!1;n[0]=this.sheet;for(let c=0;c<e.length;c++){let l=e[c],u=l.castShadow;if(!l.visible||!u&&!l.children.length)continue;let d=u?this.ask(l):null;if(d&&r-d.since>=d.settles){if(t[i++]=l,d.kept){o++;continue}s=!0,this.waited+=gn(l)}n[a++]=l}t.length=i,n.length=a,(o!==this.made.kept||s&&(this.waited>=this.costs||r-this.madeAt>=un))&&(this.valid=!1)}ask(e){let t=e,n=t.geometry,r=t.material,i=e.customDepthMaterial;if(!t.isMesh||t.isBatchedMesh||t.isSkinnedMesh||Array.isArray(r)||e.children.length||t.morphTargetInfluences||t.morphTexture||n.isInstancedBufferGeometry||r.displacementMap||r.clippingPlanes?.length||e.onBeforeShadow!==_n.onBeforeShadow||e.onAfterShadow!==_n.onAfterShadow)return null;if(i){let t=e.userData.shadeRests;if(t?.shade!==i||!t.rests()){let t=this.records.get(e);return t&&this.stirs(t,!1),null}}let{now:a}=this,o=e.matrixWorld.elements,s=n.attributes.position,c=t.instanceMatrix??null;for(let e=0;e<16;e++)a[e]=o[e];a[16]=n.id,a[17]=vn(s),a[18]=vn(n.index),a[19]=n.drawRange.start,a[20]=n.drawRange.count,a[21]=c?c.version:-1,a[22]=t.count??1,a[23]=r.id,a[24]=r.side,a[25]=r.shadowSide??-1,a[26]=r.alphaTest,a[27]=+r.alphaToCoverage+2*r.visible+4*!!r.wireframe,a[28]=r.map?r.map.id:-1,a[29]=r.map?r.map.version:-1,a[30]=r.alphaMap?r.alphaMap.id:-1,a[31]=r.alphaMap?r.alphaMap.version:-1,a[32]=e.layers.mask;let l=-1;if(i){l=i.id*1e6;for(let e in n.attributes)l+=vn(n.attributes[e])}a[33]=l;let u=this.records.get(e);u||this.records.set(e,u={facts:new Float64Array(hn).fill(NaN),corners:null,order:null,places:null,since:0,met:0,settles:sn,kept:!1});let{facts:d}=u,f=u.met>=this.frame-1&&u.corners===s&&u.order===n.index&&u.places===c;for(let e=0;f&&e<hn;e++)f=d[e]===a[e];return u.met=this.frame,f||(d.set(a),u.corners=s,u.order=n.index,u.places=c,i&&(u.settles=this.frame-u.since>ln?0:sn),this.stirs(u,!i)),u}stirs(e,t=!0){e.kept&&t&&(e.settles=Math.min(cn,2*e.settles)),e.kept=!1,e.since=this.frame}keep(e,t,n,r){let{lamp:i,box:a}=this,[s,c,l,d]=a,m=this.room(d),h=i.shadow,g=h.camera,{exact:_}=this,v=_?d:m,y=_?`exact`:`wide`,b=this.maps[y];if(b?.width!==v){b?.depthTexture?.dispose(),b?.dispose();let e=new f(v,v,o);e.name=`Shadows that stand still`,b=this.maps[y]=new p(v,v,{format:oe,depthTexture:e,minFilter:u,magFilter:u})}this.lay.uniforms.kept.value=b.depthTexture,h.map=b,h.mapSize.setScalar(v),g.right=g.top=_?s:s*m/d,g.left=g.bottom=-g.right,g.near=c,g.far=_?l:l+120,g.layers.mask=t.shadow.camera.layers.mask,g.updateProjectionMatrix(),i.position.copy(this.at),_||i.position.addScaledVector(this.way,mn),i.target.position.copy(this.aim),i.updateMatrixWorld(),i.target.updateMatrixWorld(),this.from.copy(this.aim),this.only(e,[i],n,r);for(let e of this.held)e.met!==this.frame&&this.stirs(e),e.kept=!1;this.held.length=0,this.costs=this.waited=0;for(let t of e){let e=this.records.get(t);e.kept=!0,this.held.push(e),this.costs+=gn(t)}this.made.kept=e.length,this.made.pictures++,this.madeAt=this.frame,this.valid=!0}place(e){if(this.exact)return this.lay.uniforms.corner.value.set(0,0),this.lay.uniforms.deep.value.set(1,0),this.aim.equals(this.from);let{aim:t,from:n,lay:r,box:[i,a,o,s]}=this,c=2*i/s,l=(this.room(s)-s)/2,u=((t.x-n.x)*this.right.x+(t.y-n.y)*this.right.y+(t.z-n.z)*this.right.z)/c,d=((t.x-n.x)*this.up.x+(t.y-n.y)*this.up.y+(t.z-n.z)*this.up.z)/c,f=Math.round(u),p=Math.round(d);if(Math.abs(u-f)>.01||Math.abs(d-p)>.01||Math.abs(f)>l||Math.abs(p)>l)return!1;r.uniforms.corner.value.set(l+f,l+p);let m=(t.x-n.x)*this.way.x+(t.y-n.y)*this.way.y+(t.z-n.z)*this.way.z,h=e.shadow.camera.far-a;return r.uniforms.deep.value.set((o+120-a)/h,(m-mn)/h),!0}only(e,t,n,r){let i=n.children,{shadowMap:a}=this.renderer;n.children=e,a.needsUpdate=!0;try{this.draw(t,n,r)}finally{n.children=i}}},bn=5,xn=1.5,Sn=25,Cn=new WeakMap,wn=new WeakSet,Tn=e=>{wn.add(e)};function En(e,t){if(wn.has(e))return!0;let n=Cn.get(e);return!!n&&n.alone!==(n.seen.eye===t)}var Dn=new Set;function On(e,t,n,r){let i=Me(`scenery`)>3?-1:ze(`scenery`);for(let a of Dn)a.under(e)&&a.see(t,n,i,r)}function kn(e){let t=new Fn(e);return Dn.add(t),t.mesh}var An=new i,jn=new g,Mn=new w,Nn=new w,Pn=new m,Fn=class{mesh;eye=null;all;told;shapes;from=new w(NaN);look=new Float64Array(Sn);version=-1;size=0;nearest=1/0;list=new Int32Array;constructor(e){this.all=e;let t=new _,n=e.instanceMatrix.count,r=[];for(let[i,a]of Object.entries(e.geometry.attributes)){if(!(a instanceof h)){t.setAttribute(i,a);continue}let e=new h(new Float32Array(a.itemSize*n),a.itemSize);r.push({from:a,to:e}),t.setAttribute(i,e)}t.index=e.geometry.index,this.told=r,this.shapes=new He(t);let i=this.mesh=new te(t,e.material,n);i.count=0,i.name=e.name,i.boundingSphere=e.boundingSphere??(e.computeBoundingSphere(),e.boundingSphere),i.receiveShadow=e.receiveShadow,i.renderOrder=e.renderOrder,i.frustumCulled=!1,i.raycast=()=>{},Cn.set(e,{seen:this,alone:!1}),Cn.set(i,{seen:this,alone:!0})}under(e){let t=this.all;for(;t&&t!==e;)t=t.parent;return!!t}see(e,t,n,r){let{all:i,mesh:a}=this;this.eye=n<0?null:e,n<0||(this.stale(e)&&this.gather(e),a.visible=i.visible,a.layers.mask=i.layers.mask,a.material=i.material,a.count&&(a.geometry=this.shapes.at(Ve(e.projectionMatrix.elements,Math.max(0,this.nearest-bn),t,n),this.size,r)))}stale(e){let{all:t,look:n}=this,r=e.matrixWorld.elements,i=e.projectionMatrix.elements,a=t.instanceMatrix.version+t.count,o=!0;for(let{from:e}of this.told)a+=e.version;for(let e=0;e<Sn;e++){let t=e<9?r[e+Math.floor(e/3)]:i[e-9];Math.abs(n[e]-t)>1e-9&&(n[e]=t,o=!1)}return Mn.setFromMatrixPosition(e.matrixWorld),o&&a===this.version&&Mn.distanceToSquared(this.from)<=25?!1:(this.version=a,this.from.copy(Mn),!0)}gather(e){let{all:t,mesh:n,told:r}=this,{matrixWorld:i}=t,a=t.instanceMatrix.array,o=Be(i.elements),{center:s,radius:c}=t.geometry.boundingSphere??(t.geometry.computeBoundingSphere(),t.geometry.boundingSphere),l=s.length()+c+(r.length?xn:0);An.setFromProjectionMatrix(jn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem,e.reversedDepth),this.list.length<t.count&&(this.list=new Int32Array(n.instanceMatrix.count));let u=0;this.size=0,this.nearest=1/0;for(let e=0;e<t.count;e++){let t=Be(a,16*e)*o;Nn.set(a[16*e+12],a[16*e+13],a[16*e+14]).applyMatrix4(i),Pn.set(Nn,l*t+bn),this.size=Math.max(this.size,t),An.intersectsSphere(Pn)&&(this.nearest=Math.min(this.nearest,Mn.distanceTo(Nn)-l*t),this.list[u++]=e)}let d=(e,t)=>{let{itemSize:n}=e,r=e.array,i=t.array,a=!1;for(let e=0;e<u;e++)for(let t=0,o=n*this.list[e],s=n*e;t<n;t++,o++,s++)i[s]!==r[o]&&(i[s]=r[o],a=!0);a&&(t.clearUpdateRanges(),t.addUpdateRange(0,n*u),t.needsUpdate=!0)};d(t.instanceMatrix,n.instanceMatrix);for(let{from:e,to:t}of r)d(e,t);n.count=u}},In=class{group=new ee;meshes;all;constructor(e){this.all=e;let t=t=>{let n=new _,{geometry:r}=e;for(let[e,t]of Object.entries(r.attributes))n.setAttribute(e,t instanceof h?new h(new Float32Array(t.array.length),t.itemSize):t);n.index=r.index;let i=new te(n,e.material,e.instanceMatrix.count);return i.name=`${e.name}, shadows of ${t}`,i.customDepthMaterial=e.customDepthMaterial,i.boundingSphere=e.boundingSphere,i.raycast=()=>{},Tn(i),this.group.add(i),i};this.meshes=[t(`those that stand`),t(`those that move`)],on(this.meshes[0],()=>!0)}set cast(e){for(let t of this.meshes)t.castShadow=e}part(e){let{all:t,meshes:n}=this,{array:r}=t.instanceMatrix,i=[0,0],a=Object.entries(t.geometry.attributes).filter(e=>e[1]instanceof h);for(let o=0;o<t.count;o++){let t=+!!e(o),{geometry:s,instanceMatrix:c}=n[t],l=i[t]++;for(let e=0;e<16;e++)c.array[16*l+e]=r[16*o+e];for(let[e,{array:t,itemSize:n}]of a){let r=s.attributes[e];for(let e=0;e<n;e++)r.array[n*l+e]=t[n*o+e]}}n.forEach((e,t)=>{if(e.count=i[t],e.visible=i[t]>0,i[t])for(let n of[e.instanceMatrix,...a.map(([t])=>e.geometry.attributes[t])])n.clearUpdateRanges(),n.addUpdateRange(0,n.itemSize*i[t]),n.needsUpdate=!0})}},Ln=1/Math.tan(44*Math.PI/180),Rn={land:14,ways:2},zn={land:55,ways:2},Bn={land:24,ways:2},Vn={land:32,ways:2},Hn={Base:9,Lake:7,Meteor:6,Village:7,Camp:6,Vent:3,Door:5,Crystals:2.5},Un=7,Wn={parasol:[[-5.7,-.8,.8],[-5.2,-1.5,1.3],[-4.8,-1.9,2.1],[-4.4,-2.3,2.5],[-3.1,-2,2.2],[-2.75,-.8,1],[-2.3,-.35,.6],[-.8,-.9,.8],[.9,0,0]],parasolYoung:[[-5.4,-.8,.7],[-5,-1.5,1.4],[-4.5,-2.1,1.8],[-4,-2.3,1.9],[-2.75,-1.6,1.8],[-2.45,-.4,1.3],[-2.1,-.35,.15],[-.6,-.75,.6],[.8,0,0]],oak:[[-4.5,-1.4,1.6],[-3.5,-2,2],[-2.2,-2.4,2.4],[-.8,-.6,.5],[.5,0,0]],cypress:[[-3.6,-.2,.2],[-2.6,-.4,.3],[-1.6,-.6,.5],[.1,0,0]]},Gn=e=>Object.hasOwn(Wn,e);function Kn(e){let t=e.sculpt.voxels,{cols:n,rows:r}=fe(t),i=le(t),a=n*r,o=new Float64Array(a).fill(NaN),s=(e,t)=>{if(e<0||t<0||e>=n||t>=r)return-1;let a=e+t*n;return Number.isNaN(o[a])?o[a]=i(e+.5,t+.5):o[a]},c=e.pins.map(({kind:e,at:[t,n]})=>[t,n,Hn[e]??6]);for(let[t,n]of[[Ce(e.name),`Village`],[we(e.name),`Camp`],[Te(e.name),`Vent`]])for(let e of t)c.push([e.x/2,e.z/2,Hn[n]]);for(let t of e.crystalVeins??[])for(let e of pe(t))c.push([e.x+.5+e.dx,e.z+.5+e.dz,Hn.Crystals]);if(Se(t))for(let e of be)for(let t of[0,_e(e)])c.push([...xe(e,t,0),Hn.Door]);let l=new Int8Array(a).fill(-1),u=(e,t,n,r)=>{let i=0,a=s(e,t);for(;i<=Un;i++){let o=s(e+(i+1)*n,t+(i+1)*r);if(o<=0||Math.abs(o-a)>1.05)break;a=o}return i},d=(e,t,n,r)=>1+u(e,t,n,r)+u(e,t,-n,-r);function f(e,n){let r=s(e,n);if(r<=0)return 0;for(let t=1;t<16;t++)if(s(e,n+t)-r>t/Ln+.3)return 0;if(c.some(([t,r,i])=>Math.hypot(e+.5-t,n+.5-r)<i))return 3;let i=O(t,e,n);if(i.shape===`ramp`||D(i,`cap`)===`clay`)return 2;if(r<1.5)return 1;let[a,o]=[d(e,n,1,0),d(e,n,0,1)];return Math.min(a,o)<=Un&&Math.max(a,o)>14?2:1}let p=(e,t)=>{let r=e+t*n;return l[r]<0?l[r]=f(e,t):l[r]};function m(e){let t=new Set,i={land:0,ways:0,places:0};for(let{shape:a,x:o,y:c,z:l,size:u}of e){let e=Wn[a],d=l-c*Ln,f=2.6*u;for(let a=Math.max(0,Math.floor(o-f));a<=Math.min(n-1,o+f);a++)for(let f=Math.min(r-1,Math.floor(l+.9*u));f>=Math.max(0,l-6*u-c*Ln);f--){let r=s(a,f);if(r<=0||t.has(a+f*n))continue;let c=(f+.5-r*Ln-d)/u,l=(a+.5-o)/u,m=e.length-1;for(;m>=0&&e[m][0]>c;)m--;if(m<0||l<e[m][1]||l>e[m][2])continue;let h=p(a,f);h&&(t.add(a+f*n),i.land++,h===2&&i.ways++,h===3&&i.places++)}}return i}return{hides:m,open:(e,t=Rn)=>{let n=m(e);return n.ways<=t.ways&&n.land<=t.land&&n.places===0&&m(e.map(e=>({...e,size:1.1*e.size}))).places===0},worth:p}}var{cos:Y,sin:X,hypot:Z,min:qn,fround:Jn,PI:Q}=Math,Yn={oak:[`tree`,.69],cypress:[`tree`,.29],rubble:[`rock`,.46],coping:[`rock`,.63],scree:[`rock`,.41],sorrel:[`bush`,.59],bloom:[`bush`,1],talus:[`rock`,.44],chip:[`bush`,.29],parasol:[`tree`,.42],parasolYoung:[`tree`,.34],fern:[`bush`,.72],pods:[`bush`,.6]},Xn,Zn,Qn=/^(parasol|oak|cypress|sorrel|bloom|fern|pods|ivy|roots)/,$n=/^(parasol|oak|cypress)/,er=/^(rubble|coping|talus)/,tr=/(Light|Fall)$/,nr=/^(parasol|oak|cypress|rubble|coping|talus)/,rr=De?`wood`:`crowns`,ir,ar;function or(e,t){return Ee&&nt(e,t),e}var sr=8;function cr(e,t,n){let r=new ee,i=new ee;i.name=`Those in view`;let a=new Map;for(let t of e)a.has(t.shape)||a.set(t.shape,[]),a.get(t.shape).push(t);let o=Array.from(a,([e,t])=>{let a=an(e),o=tr.test(e),s=e.endsWith(`Petals`),c=a.material;s?c=Zn??=or(c,`petals`):o||(c=Xn??=or(c,rr)),s&&t.sort((e,t)=>e.z-t.z);let l=new te(a.geometry,c,t.length);a.customDepthMaterial&&(l.customDepthMaterial=a.customDepthMaterial);let u=!o&&!s&&($n.test(e)||er.test(e)),d=!!n&&(u||Qn.test(e));d&&(a.geometry.setAttribute(`fate`,new h(new Float32Array(3*t.length),3)),o||(l.customDepthMaterial=s?ar??=rt(`petals`,a.customDepthMaterial):ir??=rt(rr))),on(l,()=>!0),l.castShadow=!o,l.receiveShadow=!o&&!s,l.name=a.name,l.raycast=()=>{};let f=t.map(({x:t,y:r,z:i,yaw:o,size:s},c)=>{let f=new g().makeRotationY(o).scale(new w(s,s,s)).setPosition(t,r,i);l.setMatrixAt(c,f);let p=Yn[e],m=p?2*s*p[1]:0,h=p&&(m>.54||p[0]===`tree`)?{id:e+c,kind:p[0],at:[t,i],lift:0,yaw:o*180/Q,scale:m}:void 0;return{matrix:f,box:a.geometry.boundingBox.clone().applyMatrix4(f),visible:!0,free:!0,prop:h,fate:d?n.add({x:t,y:r,z:i,size:s,yaw:o,tree:u||$n.test(e)}):void 0,lasts:u}});return l.computeBoundingSphere(),r.add(l),i.add(kn(l)),{shape:e,mesh:l,instances:f,casts:!o,shades:void 0,parts:1/0}});r.add(i);let s=e=>{for(let t of o)tr.test(t.shape)||(t.casts=e>1||nr.test(t.shape),c(t))};function c(e){let{mesh:t,instances:n,casts:i}=e,a=n.filter(e=>e.visible),o=L.value;if(e.parts=1/0,i)for(let{fate:t}of a)t&&ot(t)>o&&(e.parts=qn(e.parts,ot(t)));!e.shades&&e.parts<1/0&&r.add((e.shades=new In(t)).group),t.castShadow=i&&!e.shades,e.shades&&(e.shades.cast=i,i&&e.shades.part(e=>ot(a[e].fate)>o))}s(Me(`scenery`)),je(`scenery`,s);let l=[];function u(e=!1){if(!t)return;l.length=0;let n=[];for(let{instances:e}of o)for(let{visible:t,prop:r}of e)t&&r&&n.push(r);t(n,e?l:void 0)}u();function d(e,t=!0){let{mesh:n,instances:r}=e,i=n.geometry.getAttribute(`fate`),a=0,o=!1;for(let{matrix:e,visible:s,fate:c}of r)if(s){if(c){let e=i.array;(e[3*a]!==Jn(c.since)||e[3*a+1]!==Jn(c.way)||e[3*a+2]!==c.kind)&&(i.setXYZ(a,c.since,c.way,c.kind),o=!0)}t&&n.setMatrixAt(a,e),a++}n.count=a,t&&(n.instanceMatrix.needsUpdate=!0),o&&(i.needsUpdate=!0),(o||t&&e.shades)&&c(e)}let f=[],p=(e,{min:t,max:n})=>{for(let r=0;r<e.length;r+=2)if(e[r]>t.x-.57&&e[r]<n.x+.57&&e[r+1]>t.z-.57&&e[r+1]<n.z+.57)return!0;return!1},m=(e,t)=>{let n=new Set,r=[];for(let e=0;e<t.length;e+=2)n.add(t[e]+`,`+t[e+1]);for(let t=0;t<e.length;t+=2)n.has(e[t]+`,`+e[t+1])||r.push(e[t],e[t+1]);return r};function _(e){let t=0,n=!0,r=[];for(let i of e){if(i.motion?.phase===`jump`)continue;let e=i.x/2,a=i.z/2;n&&=f[t]===e&&f[t+1]===a,r[t++]=e,r[t++]=a}if(n&&f.length===t)return;let i=m(r,f),a=m(f,r);if(f=r,!i.length&&!a.length)return;let s=!1;for(let e of o){let t=!1;for(let n of e.instances){let e=n.free?!p(i,n.box):p(a,n.box)&&!p(r,n.box);n.free!==e&&(n.free=e,t=v(n)||t)}t&&(d(e),s=!0)}s&&u()}let v=e=>{let t=e.free&&!(e.fate?.gone&&!e.lasts);return e.visible!==t&&(e.visible=t,!0)},y=NaN;function b(e,t,r,i=!1){if(n){if(n.update(e,t,r,i))for(let t of o){if(!t.instances[0].fate)continue;let n=!1;for(let e of t.instances)n=v(e)||n;n&&Number.isNaN(y)&&(y=e+sr),d(t,n)}for(let e of o)L.value>=e.parts&&c(e);e>=y?(y=NaN,u(!0)):l.shift()?.()}}return Object.assign(r,{updateDressing:_,updateGoo:n&&b})}var lr=ce(2),ur=e=>se?[e[0],e[1]*E,e[2]*E,e[3]*lr,e[4]]:e,dr=(e,t,n)=>t<n*E&&e>38*E&&e<54*E,fr=[[`oak`,31.91,6.22,.72,-.86],[`sorrel`,32.88,6.22,.76,.68],[`coping`,35.24,4.88,1.07,-.17],[`rubble`,37.41,5.73,1.16,-.72],[`rubble`,38.02,6.88,.85,.14],[`coping`,60.52,8.12,.77,.39],[`coping`,32.42,17.16,.83,-.17],[`rubble`,30.91,17.46,.66,-.49],[`sorrel`,32.56,18.15,.93,1.2],[`scree`,35.23,19.31,.63,-.8],[`talus`,26.17,20.85,1.17,-.1],[`sorrel`,29.13,21.18,1.21,.3],[`scree`,27.91,21.5,1,-.6],[`scree`,23.97,25.07,.54,1.48],[`rubble`,25.18,34.55,.73,.14],[`sorrel`,24.44,35.08,.64,1.19],[`talus`,28.27,35.27,.56,.42],[`scree`,26.72,36.7,.72,1.1],[`sorrel`,24.55,36.58,.89,.47],[`scree`,31.9,37.94,.64,-.67],[`rubble`,30.12,37.58,.65,-.52],[`sorrel`,28.64,37.31,.57,2],[`scree`,14.42,18.37,.33,.7],[`sorrel`,22.42,17.58,.58,.84],[`sorrel`,14.18,19.61,.91,.7],[`scree`,21.44,19.64,.61,-.34],[`rubble`,49.44,24.22,.91,.29],[`sorrel`,50.64,24.14,.92,1.3],[`rubble`,52.42,31.65,.65,.21],[`scree`,54.61,31.26,.6,-.55],[`rubble`,59.74,18.35,.89,-.48],[`sorrel`,60.13,19.13,.65,-.9],[`scree`,58.68,21.22,.74,.51],[`cypress`,54.66,49.27,.69,-.9],[`cypress`,55.27,49.44,.45,.39],[`rubble`,30.32,45.26,.79,.37],[`sorrel`,28.81,45.03,.95,-.72],[`rubble`,35.18,49.36,.75,-.14],[`oak`,6.5,16.45,1.31,-.36],[`oak`,8.51,14.11,1.01,.3],[`oak`,10.5,13.53,.76,-.69],[`oak`,5.49,15.13,.74,-.09],[`oak`,10.95,17.22,.5,.85],[`cypress`,5.2,18.93,.64,.4],[`rubble`,9.2,16.99,1.05,.22],[`sorrel`,10.4,17.15,.88,2.2],[`oak`,21.79,19.58,.65,.58],[`coping`,24.32,19.75,1.04,-.06],[`rubble`,26.1,19.79,.73,.11],[`scree`,12.48,16.64,.84,-.04],[`sorrel`,13.86,17.14,.96,.88],[`talus`,13.11,17.32,.66,.01],[`cypress`,24.83,8.5,1.08,0],[`cypress`,23.57,8.48,.65,1.3],[`cypress`,24.45,6.9,.74,1],[`oak`,30.58,4.02,.65,-.11],[`coping`,32.43,3.69,1.31,-.24],[`rubble`,34.66,4.35,1,-.24],[`rubble`,37.59,5.39,1.13,-.51],[`rubble`,29.75,14.34,.98,.33],[`sorrel`,28.72,14.2,.92,-.15],[`oak`,31.52,21.11,.49,-.19],[`sorrel`,36.31,12.77,1.04,.74],[`cypress`,54.55,5.9,.89,3],[`sorrel`,54.52,7.65,.94,1.8],[`rubble`,56.78,10.84,1.08,.85],[`oak`,65.73,8.12,.89,-.96],[`oak`,67.94,9.48,1.37,.45],[`oak`,70.46,10.53,1.06,-.18],[`oak`,70.61,13.83,.83,.19],[`coping`,67,12.95,.9,.33],[`sorrel`,65.31,12.51,.81,1.67],[`oak`,64.58,7.57,.72,.08],[`oak`,68.1,16.83,.57,-.67],[`cypress`,73.51,17.15,1.04,1.9],[`cypress`,72.4,16.49,.65,-.7],[`oak`,73.77,19.15,.71,.54],[`rubble`,69.32,16.47,1.18,.47],[`sorrel`,68,17.66,1.3,.09],[`rubble`,59.72,26.43,.8,-.78],[`oak`,48.71,21.33,.55,.27],[`rubble`,48.44,32.24,.82,1.2],[`oak`,3.67,31.4,.73,.89],[`cypress`,4.54,30.87,.85,-.05],[`coping`,6.29,32.43,1.19,.59],[`cypress`,3.86,29.98,1.08,.75],[`oak`,4.07,29.13,.52,-.18],[`oak`,8.4,40.42,.56,.53],[`cypress`,10.3,41.69,.96,0],[`cypress`,11.37,42.16,.61,1.3],[`rubble`,9.53,42.39,.87,-.45],[`coping`,22.81,47.78,.99,-.67],[`rubble`,24.9,49.45,.94,-.35],[`rubble`,26.06,50.35,.64,-.34],[`sorrel`,27.2,50.02,.96,-.04],[`coping`,34.6,37.44,.93,.46],[`rubble`,46.59,40.8,1.13,.74],[`sorrel`,41.28,35.48,.57,.22],[`coping`,44.53,34.08,.68,.75],[`talus`,50.15,39.21,.89,1],[`sorrel`,51.12,38.87,.83,.88],[`cypress`,46.91,50.57,.87,1.16],[`cypress`,48.08,50.37,1.12,3],[`cypress`,47.38,51.49,.58,-1],[`rubble`,49.55,50.81,.95,-.13],[`cypress`,64.67,46.87,.85,1.26],[`cypress`,65.9,46.21,.63,-.8],[`rubble`,68.14,39.73,.82,.59],[`oak`,71.77,38.66,1.29,-.32],[`oak`,69.16,37.8,1.03,.81],[`oak`,74.32,39.76,.86,-.91],[`oak`,69.67,40.22,.55,.08],[`coping`,71.7,43.19,1.07,-.23],[`sorrel`,69.44,41.26,1.24,-.18],[`oak`,73.23,36.96,.74,.64]];function $(e,t,n){let r=X(e*12.9898+t*78.233+n*42.62)*43758.5453;return r-Math.floor(r)}function pr(e){let t=e.sculpt.voxels,n=[],r=ge[e.name],i=r?()=>!1:dr,a=Object.hasOwn(he,e.name),o=r?[...e.pins.map(e=>a?e.at:e.kind===`Lake`?[...e.at,15]:e.kind===`Meteor`?[...e.at,11,20]:e.at),...r.villages.map(e=>[e.x,e.z]),...r.camps.map(e=>[e.x,e.z]),...r.dam?r.stones.map(e=>xe(e,_e(e),0)):[]]:[],s=(e,t)=>o.some(([n,r,i=9,a=13])=>Math.abs(e-n)<i&&t-r>-6&&t-r<a),c=r?.dam&&!a?r.stones.map(e=>xe(e,_e(e),0)):[],l=(e,n)=>{if(!r?.dam||a)return!1;let i=0,o=0;for(let r=-4;r<=4;r+=2)for(let a=3;a<=11;a+=2){let s=O(t,e+r,n-a);o++,i+=Number((s.shape===`ramp`||D(s,`cap`)!==`turf`)&&de(t,e+r,n-a)>0)}return i>.25*o||c.some(([t,r])=>Math.abs(e-t)<11&&n-r>0&&n-r<30)},u=(e,n)=>de(t,e,n),d=(e.crystalVeins??[]).flatMap(e=>pe(e).map(e=>[e.x+.5+e.dx*.71,e.z+.5+e.dz*.71])),f=(e,t,n)=>d.every(([r,i])=>Z(e-r,t-i)>=n),p=(t,n,r)=>e.pins.every(({kind:e,at:[i,a]})=>{let o=e===`Base`?.08+me/2:e===`Lake`?2.42*E:e===`Meteor`?2.58:1.8;return Z(t-i,n-a)>o+r});function m(e,n,r,i){for(let a=0;a<8;a++){let o=e+i*Y(a*Q/4),s=n+i*X(a*Q/4);if(u(o,s)!==r||O(t,o,s).shape===`ramp`)return!1}return!0}function h(e,n,r,i){let a=u(n,r),o=O(t,n,r);return a<=0||o.shape===`ramp`||D(o,`cap`)!==`turf`||!p(n,r,i)||!f(n,r,.78+i*(e===`oak`?1.9:1.55))?!1:m(n,r,a,i*(e===`oak`?.83:e===`coping`||e===`rubble`?1.34:e===`talus`||e===`scree`?1:.64))}function g(e,t,r,i,a){return h(e,t,r,i)?(n.push({shape:e,x:t,y:u(t,r),z:r,size:i,yaw:a}),!0):!1}let _=Oe?Kn(e):void 0,v=e=>e.flatMap(e=>De?mr(e,()=>!1):[e]).flatMap(e=>Gn(e.shape)?[{...e,shape:e.shape}]:[]),y=e=>v(e.map(e=>({...e,y:u(e.x,e.z)}))),b=(e,t)=>!_||_.open(y(t),e),x=(...e)=>b(Rn,e);for(let[e,t,n,i,a]of r?[]:fr.map(ur)){let r=e===`oak`||e===`cypress`;for(let o=0;o<34;o++){let s=o*2.4,c=.24*Math.sqrt(o),l=t+c*Y(s),u=n+c*X(s),d=!r||x({shape:e,x:l,z:u,size:i,yaw:a});if(g(d?e:`sorrel`,l,u,d?i:.6*i,a)){if(r||e===`rubble`||e===`coping`){let e=e=>$(t,n,e);for(let t=1;t<7;t++){let n=e(2*t)*Q*1.65+.17,r=i*(.62+e(2*t+1)*.86),a=t<3?`sorrel`:t===3?`scree`:t<6?`bloom`:`chip`,o=i*(a===`sorrel`?.45:a===`scree`?.58:.16)*(.59+e(20+t));g(a,l+Y(n)*r,u+X(n)*r,o,n)}}break}}}if(ke){let{cols:r,rows:a}=fe(t),o=n.filter(e=>e.shape===`oak`||e.shape===`cypress`).map(e=>[e.x,e.z]),c=(e,t,n,r)=>{let i=0;for(let a=0;a<12;a++)i+=Number(Math.abs(u(e+r*Y(a*Q/6),t+r*X(a*Q/6))-n)>1.5);return i},d=[];for(let e=0;e<5200;e++){let t=$(e,3,71)*r,n=$(e,5,72)*a,o=u(t,n);o>0&&!i(t,n,23)&&!s(t,n)&&c(t,n,o,3.4)&&!c(t,n,o,1.7)&&d.push([t,n])}let f=(e,t,n)=>o.some(([r,i])=>Z(r-e,i-t)<n),p=(e,t,n)=>{for(let r=0;r<11;r++){let i=6.28*$(e,t,140+r),a=.55*Math.sqrt(r)*(.8+.4*$(e,t,155+r));g(r%3==2?`bloom`:`sorrel`,e+a*Y(i),t+a*X(i),r%3==2?.6:n*(.95+.4*$(e,t,170+r)),i)}o.push([e,t])},m=0;function v(e,t,n,r,i){let a=[],c=6.28*$(e,t,75);for(let o=0;o<n.length;o++){let u=n[o]*(.92+.16*$(e,t,100+o));for(let r=0;r<(o?7:1);r++){let d=c+o*2.4+r*.9,f=o?(n[0]+u)*(.95+.35*$(e,t,90+o)):0,p={shape:`oak`,x:e+f*Y(d),z:t+f*X(d),size:u,yaw:d};if(!(a.some(e=>Z(e.x-p.x,e.z-p.z)<.75*(e.size+u))||s(p.x,p.z)||l(p.x,p.z)||!h(`oak`,p.x,p.z,u)||!b(i,[...a,p]))){a.push(p);break}}if(!a.length||a.length+n.length-o-1<r)return!1}for(let e of a)g(e.shape,e.x,e.z,e.size,e.yaw),o.push([e.x,e.z]);let u=2.2*n[0];for(let r=0;r<6+5*n[0];r++){let n=6.28*$(e,t,110+r),i=u*Math.sqrt($(e,t,130+r));g(r%3?`sorrel`:`bloom`,e+i*Y(n),t+i*X(n),r%3?.45+.4*$(e,t,150+r):.5,n)}return m+=_?_.hides(y(a)).land:0,!0}if(_){let n=[2.3,1.9,1.65,1.5,1.4,.9,.8,.7],o=[],c=0;for(let e=1;e<r;e+=2)for(let t=1;t<a;t+=2){u(e,t)>0&&(c+=4);let r=e+1.4*$(e,t,61),a=t+1.4*$(e,t,62);if(i(r,a,23)||s(r,a)||l(r,a)||!h(`oak`,r,a,n[0]))continue;let d=_.hides(y([{shape:`oak`,x:r,z:a,size:n[0],yaw:0}]));!d.places&&d.ways<=zn.ways&&d.land<=.8*zn.land&&o.push([r,a,d.land+10*$(e,t,63)])}let p=[];for(let[e,t]of o.sort((e,t)=>e[2]-t[2]))p.length<c/750&&p.every(([n,r])=>Z(n-e,r-t)>17)&&v(e,t,n,4,zn)&&p.push([e,t]);let g=(n,r)=>{if(e.pins.some(({kind:e,at:[t,i]})=>Z(t-n,i-r)<(e===`Base`?22:12)))return!1;for(let e=-4;e<=4;e+=2)for(let i=-6;i<=2;i+=2){let a=O(t,n+e,r+i);if(u(n+e,r+i)>0&&(a.shape===`ramp`||D(a,`cap`)===`clay`))return!1}return!0},b=Array.from({length:2400},(e,t)=>[$(t,7,64)*r,$(t,11,65)*a]).filter(([e,t])=>u(e,t)>0&&!i(e,t,23)&&!s(e,t)&&g(e,t)),x=(e,t,n,r,...i)=>{let a=0;for(let[o,s]of e)a<n&&m<r*c&&!l(o,s)&&!f(o,s,t)&&i.some(([e,t,n])=>v(o,s,e,t,n))&&a++},S=[[1.45,1,.8,.7,.64],4,Bn],C=[[1.05,.85,.75,.64,.64,.64],4,Bn];x(d,10,c/400,1,[...S],[...C]),x(b,14,c/600,.05,[...S],[...C],[[.95,.75,.64,.64],3,Vn])}if(!_)for(let[e,t]of d){if(o.length>=150)break;if(f(e,t,8.5))continue;if(l(e,t)){p(e,t,1);continue}let n=$(e,t,73)<.42,r=n?`cypress`:`oak`,i=(n?1.75:1.5)+.75*$(e,t,74),a=[{shape:r,x:e,z:t,size:i,yaw:6.28*$(e,t,75)}];if(x(...a)&&g(r,e,t,i,a[0].yaw)){o.push([e,t]);for(let o=0;o<(n?5:4);o++){let n=6.28*$(e,t,80+o),s=i*(.95+.8*$(e,t,90+o)),c={shape:o<3?r:`sorrel`,x:e+s*Y(n),z:t+s*X(n),size:i*(o<3?.38+.3*$(e,t,100+o):.5),yaw:n*2};o<3&&!x(...a,c)||g(c.shape,c.x,c.z,c.size,c.yaw)&&o<3&&a.push(c)}for(let n=0;n<9;n++){let r=6.28*$(e,t,110+n),a=i*(.9+1.3*$(e,t,120+n));g(n%3?`bloom`:`sorrel`,e+a*Y(r),t+a*X(r),n%3?.5:.7,r)}}}if(_)for(let[e,t]of d)o.length<260&&!f(e,t,8.5)&&p(e,t,l(e,t)?1:.5)}ue(t,()=>{},(e,r,a,o,s)=>{if(e[1]!==r[1]||a!==o||s.shape===`ramp`)return;let c=(e[0]+r[0])/2,l=(e[2]+r[2])/2,d=e[1],m=Math.atan2(r[2]-e[2],e[0]-r[0]),h=X(m),_=Y(m),v=e=>$(c,l,e),y=.5+.25*X(.71*c+.42*l)+.25*Y(.64*l-.26*c);if(!p(c,l,.76)||!f(c,l,1.27)||i(c,l,13))return;if(D(s,`cap`)===`turf`){if(d-a>2&&v(0)<.083+.18*y){let e=.69+.54*v(1),t=v(11)<.21?`roots`:`ivy`;u(c-h*.12,l-_*.12)===d&&n.push({shape:t,x:c-.06*h,y:d-.046,z:l-.06*_,size:e,yaw:m}),t===`roots`&&g(`sorrel`,c-.57*h,l-.57*_,.84*e,m)}v(2)<.079+.28*y&&(g(v(3)<.34?`scree`:v(3)<.57?`bloom`:`sorrel`,c-.62*h,l-.62*_,.28+.41*v(4),m),v(12)>.3&&g(`bloom`,c-.49*h+.42*_,l-.49*_-.42*h,.27+.17*v(13),m+2))}if(a<1||v(5)>.24+.63*y)return;let b=c+.26*h,x=l+.26*_;if(u(b,x)!==a||D(O(t,b,x),`cap`)!==`turf`)return;let S=(.61+.73*v(6))*(d-a<2?.61:1),C=v(7)<.49?`talus`:v(7)<.66?`scree`:`sorrel`;f(b,x,.96+S*1.38)&&[-1,0,1].every(e=>{let n=b+(.51*h+e*.73*_)*S,r=x+(.51*_-e*.73*h)*S;return u(n,r)===a&&O(t,n,r).shape!==`ramp`})&&n.push({shape:C,x:b,y:a,z:x,size:S,yaw:m+.43*(v(8)-.5)});for(let e=0;e<2+4*v(14);e++){let t=(v(15+e)-.5)*(1+1.65*S),n=.31+.49*v(20+e),r=v(27+e)<.38?`bloom`:v(27+e)<.81?`sorrel`:`scree`,i=(r===`bloom`?.31:.58)*(.49+.95*v(32+e));g(r,b+_*t+h*n,x-h*t+_*n,i,m+t)}});let S=Se(t);if(S&&!r)for(let[e,t,n]of[[81.2,33.4,1.75],[78.9,35.2,.95],[83.6,36.2,.8]])x({shape:`oak`,x:e,z:t,size:n,yaw:0})&&g(`oak`,e,t,n,0);if(S)for(let e of be)for(let t=1;t<_e(e)/1.7;t++){let n=1.7*(t+.7*($(t,e.r,141)-.5)),r=$(t,e.to,142)<.5?-1:1;if(!($(t,e.from,143)<.4))for(let i=0;i<3;i++){let[a,o]=xe(e,n+.8*($(t,i,144)-.5),r*(e.half+ve+.5+.55*i*$(t,i,145)));g(i===0?`sorrel`:i===1?`bloom`:$(t,i,146)<.5?`scree`:`bloom`,a,o,i===0?.62:.42,6.28*$(t,i,147))}}let C=De?n.flatMap(e=>mr(e,m)):n;return S?C.filter(e=>!ye(e.x,e.z,e.shape.startsWith(`parasol`)||e.shape===`rubble`||e.shape===`coping`||e.shape===`talus`?.55*e.size:.1)):C}function mr(e,t){let{shape:n,x:r,y:i,z:a,size:o}=e;if(n===`sorrel`)return $(r,a,131)<.3?[]:[{...e,shape:`fern`,size:o*(1.5+.7*$(r,a,132))}];if(n===`bloom`)return $(r,a,131)<.25?[]:[{...e,shape:`pods`,size:o*1.7}];if(n!==`oak`&&n!==`cypress`)return[e];let s=n===`oak`&&o>1.3,c={...e,shape:s?`parasol`:`parasolYoung`,size:s?o*(.94+.16*$(r,a,130)):Math.max(.8,o*1.25),yaw:1.1*($(r,a,133)-.5)},l=[c,{...c,shape:s?`parasolPetals`:`parasolYoungPetals`}],u=3.7*c.size/Ae[1],d=r-u*Ae[0],f=a-u*Ae[2];return t(d,f,i,1.6*c.size)&&t(d,f,i,.8*c.size)&&l.push({...c,shape:s?`parasolLight`:`parasolYoungLight`}),s&&l.push({...c,shape:`parasolFall`}),l}function hr(e,t){let n=cr(pr(e),t,Ee?new st(2):void 0);return n.name=`Fused Shelves / groves and fallen masonry`,n}var gr=(e,t)=>cr(De?e.flatMap(e=>mr(e,t)):e),_r=[[`skerry`,.8,-17.7,1.62,-.34],[`reef`,-1.7,-18.1,.92,.4],[`reef`,-3.2,-14.8,.61,.6],[`reef`,9.43,-20.2,1.48,.24],[`reef`,8.19,-19.8,.66,.09],[`spire`,83.81,-10.18,1.56,.58],[`reef`,82.94,-9.11,1.07,.25],[`reef`,85.11,-9.46,.86,-.44],[`skerry`,76.98,-19.91,.86,-.17],[`reef`,79.57,-19.2,.68,.31],[`reef`,-.84,12.9,.62,-.53],[`reef`,82.11,16.1,.81,1.27],[`reef`,.86,23.91,.8,.25],[`reef`,-.21,24.14,.45,.82],[`reef`,77.56,34.56,.9,.37],[`reef`,79.2,34.64,.51,1.15],[`spire`,6.33,48.5,1.32,-.35],[`reef`,5.71,49.06,1.2,.46],[`spire`,8.84,49.03,.7,.38],[`reef`,13.62,52.86,1.12,-.14],[`reef`,12.24,52.44,.7,-.05],[`skerry`,72.67,51.37,1.11,.4],[`reef`,71.09,52.38,.62,.43],[`spire`,68.73,53.82,.68,.56],[`reef`,62.19,52.64,.72,.49],[`reef`,40.32,55.31,.71,-.1]];function vr(e,t=()=>!0){let n=[];function r(r,i,a,o,s){let c=o*(r===`skerry`?1.83:.87);if(t(i,a,c)){for(let t=0;t<9;t++){let n=t*Q/4,r=t===8?0:c;if(de(e,i+Y(n)*r,a+X(n)*r)>=0)return}n.push({shape:r,x:i,y:-.17,z:a,size:o,yaw:s})}}for(let[e,t,n,i,a]of _r.map(ur)){r(e,t,n,i,a);for(let a=0;a<(e===`reef`?2:6);a++){let o=a*2.4+$(t,n,0)*Q,s=(e===`skerry`?1.64:.76)+$(t,n,4+a)*1.12;r(`reef`,t+Y(o)*i*s,n+X(o)*i*s,i*(.12+.41*$(t,n,15+a)),o)}}ue(e,()=>{},(e,t,n,i)=>{if(n>=0||i>=0)return;let a=(e[0]+t[0])/2,o=(e[2]+t[2])/2;if(dr(a,o,23)||$(a,o,1)>.23)return;let s=Math.atan2(t[2]-e[2],e[0]-t[0]),c=.43+.99*$(a,o,2);r(`reef`,a+c*X(s),o+c*Y(s),.23+.53*$(a,o,3),s+.66),r(`reef`,a+(c+.44)*X(s)+.56*Y(s),o+(c+.44)*Y(s)-.56*X(s),.12+.24*$(a,o,4),s-.22)});let i=cr(n);return i.name=`Fused Shelves / tidal stacks`,i.scale.setScalar(2),i}var yr=`
  float threads(float u, float flight, float travel, float eddy){
    float swept=u+.042*sin(4.7*travel+3.*u)+.09*(eddy-.5);
    float strand=33.*swept+2.7*sin(swept*8.-travel*3.1);
    // Filter in screen space as the stream shrinks to a few pixels.
    float fade=1.-smoothstep(.85,3.8,fwidth(strand));
    float ribbons=pow(.5+.5*cos(strand),4.)*fade;
    return ribbons*smoothstep(.04,.44,flight)*(.66+.34*eddy);
  }
`,br=`
  // x runs across the current. y follows the stream towards open water.
  float wakes(vec2 p,float time,float chop){
    float spread=smoothstep(.02,.85,p.y);
    float offset=.09*sin(6.5*p.y-1.6*time)+.045*(chop-.5);
    vec2 lobe=vec2(abs(p.x+offset)-(.11+.13*spread),p.y);
    float r=length(lobe*vec2(1.19,.89))+.045*(chop-.5);
    float release=6.283185*(2.76*r-.74*time+.06*chop);
    float wave=pow(.5+.5*cos(release),5.)*(1.-smoothstep(1.,3.,fwidth(release)));
    float torn=sin(24.*p.x+8.*p.y+2.*time)+sin(11.*p.y-9.*p.x-2.7*time);
    float stitch=smoothstep(-1.06,.53,torn+1.6*chop-.9);
    float edge=1.-smoothstep(.61,.96,length(p));
    return wave*edge*stitch*smoothstep(.06,.22,r)*(.56+.44*spread);
  }
`,xr=`
  float fallHash(vec2 p){
    vec3 q=fract(p.xyx*.1031);
    q+=dot(q,q.yzx+31.32);
    return fract((q.x+q.y)*q.z);
  }
  ${Ne(`fallNoise`,`fallHash`)}
`,Sr=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
`,Cr=t=>({...C.clone(e.fog),clock:t}),wr=(e,t,n,r)=>Tr(e,[[[[1.09,t,-5.38],[1.01,t,-3.46],[.95,t-.12,-2.88],[.82,t-.84,-2.45],[.65,t-3.6,-1.91],[.43,n-.05,-1.36]],t,n,-3.11,1.43],[[[.39,n,-2.15],[.19,n,-.12],[-.05,n,1.22],[-.12,n-.13,1.62],[-.24,n-.54,1.92],[-.41,n-2.18,2.38],[-.55,r-.23,2.98]],n,r,1.53,.93]]);function Tr(e,t){let n=[],r=[],i=[];function o([e,t,a,o,s]){let c=new ae(e.map(([e,t,n])=>new w(e,t,n)));for(let e=0;e<=56;e++){let l=e/56,u=c.getPointAt(l),d=c.getTangentAt(l),f=re.clamp((t-u.y)/(t-a),0,1);for(let t=0;t<=40;t++){let a=t/40*2-1,c=.048*Math.sin(a*17+2*l)+.025*Math.cos(a*38-5*l)-.25*a**12,p=s*(.92+.15*l+.25*f**5),m=n.length/3;n.push(u.x+p*a,u.y+c*d.z,u.z-c*d.y),r.push(a,l,f,u.z-o),t&&e&&i.push(m-40-2,m-1,m,m-40-2,m,m-40-1)}}}t.forEach(o);let s=new _;s.setAttribute(`position`,new a(n,3)),s.setAttribute(`flow`,new a(r,4)),s.setIndex(i);let c=new d(s,new T({uniforms:Cr(e),fog:!0,side:2,vertexShader:`
      #include <fog_pars_vertex>
      uniform float clock;
      attribute vec4 flow;
      varying vec4 stream;
      void main(){
        stream=flow;
        vec3 p=position;
        float phase=21.*flow.y-4.7*clock;
        float wave=smoothstep(.01,.39,flow.z);
        p.x+=wave*.041*sin(phase+8.*flow.x);
        p.z+=wave*.045*sin(phase+17.*flow.x);
        #ifdef COASTAL_SHELVES
          // Folds tighten over the brink and spread into separate fans
          // at impact. Stay in facade space as the camera turns.
          float peel=wave*sin(3.14159*flow.z);
          float drift=sin(14.*flow.x+.6*phase);
          p.x+=peel*(.042*drift-.13*flow.x)+.085*wave*flow.x*flow.z;
          p.z+=peel*(.21+.068*drift+.11*(1.-abs(flow.x)));
          // The upper spill lands on the recessed shelf behind the
          // arch. Turn its outer strand inward to clear the right pier.
          float upper=1.-smoothstep(-1.18,-.83,position.z);
          p.x-=.32*upper*smoothstep(.57,.94,flow.z)*smoothstep(.35,1.,flow.x);
        #endif
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float clock;
      varying vec4 stream;
      ${xr}
      #ifdef COASTAL_SHELVES
        ${yr}
      #endif
      void main(){
        float x=stream.x, v=stream.y, down=stream.z;
        float side=abs(x);
        float crest=1.-smoothstep(.02,.51,abs(stream.w));
        float run=v-.24*down*down-.29*clock;
        float u=x+.012*sin(17.*x+7.*v-2.*clock)+.011*sin(11.*x-15.*v+clock*3.);
        float deep=fallNoise(vec2(4.*u,5.*run));
        float streak=fallNoise(vec2(u*17.+deep*.64,run*8.));
        float sparks=fallNoise(vec2(u*40.+deep,run*17.));
        float edge=.855+.093*deep+.031*sparks+.061*streak;
        #ifdef COASTAL_SHELVES
          // A narrow jet breaks away on each free edge. Keep these holes
          // away from the head pool and the final tenth of each strike.
          float split=threads(u,down,run*1.93,deep);
          float peel=smoothstep(.04,.31,down)*(1.-smoothstep(.76,.97,down));
          float lane=abs(u)-.78-.07*sin(8.*run+4.*x);
          float rip=1.-smoothstep(.024,.068,abs(lane));
          float slit=peel*rip*(1.-smoothstep(.38,.72,streak));
          if(side>edge+.08*peel*(sparks-.54)||slit>.32)discard;
        #else
          if(side>edge)discard;
        #endif
        float glints=smoothstep(.53,.96,sparks)*smoothstep(.34,.77,streak);
        float ice=.18+.25*deep+.32*streak+.27*glints;
        vec3 water=mix(vec3(.008,.14,.26),vec3(.21,.59,.77),ice);
        float lace=.68*smoothstep(.43,.81,.65*streak+.35*deep)+.50*glints;
        float white=lace+.44*crest+.61*smoothstep(.68,1.,down+.15*(deep-.5))
          +.31*smoothstep(.74,.99,side);
        vec3 color=mix(water,vec3(.84,1.06,1.14),clamp(white,0.,1.));
        #ifdef COASTAL_SHELVES
          // The core stays transparent blue-green. Narrow, diverging
          // filaments aerate the edges and fan out just before impact.
          float froth=smoothstep(.22,.96,down+.12*(deep-.5));
          float comb=fallNoise(vec2(31.*u+1.25*deep,5.*run-.27*clock));
          float fibre=smoothstep(.51,.89,comb+.15*streak);
          float seaGlass=clamp(.045+.55*deep+.31*streak+.16*glints,.0,1.);
          vec3 jade=mix(vec3(.004,.109,.154),vec3(.102,.65,.59),seaGlass);
          float aeration=.31*white+.29*crest+.145*froth+.46*split
            +(.21+.39*froth+.23*side)*fibre+.20*glints+.37*slit;
          // Dense water stays translucent at the centre of a fall.
          // White tongues fork out into the mist below the lip.
          float chute=(1.-smoothstep(.11,.7,abs(u+.21*(deep-.5))))
            *smoothstep(.05,.34,down)*(1.-smoothstep(.58,.93,down));
          aeration*=1.-.56*chute;
          jade+=vec3(.0,.118,.10)*chute;
          float tongue=smoothstep(.34,.79,comb+.27*(streak-.5));
          aeration+=(.33+.36*tongue)*smoothstep(.69,.98,down+.24*(sparks-.5));
          color=mix(jade,vec3(.89,1.08,1.12),clamp(aeration,0.,1.));
        #endif
        color+=.27*glints;
        color*=.92-.17*sin(8.*x+2.*v)+.09*deep;
        gl_FragColor=vec4(color,1.);
        ${Sr}
      }`}));return c.name=`Fused Shelves / falling silk`,c}function Er(e,t,n){let r=new ee,i=new d(new v(10,13).rotateX(-Math.PI/2),new T({uniforms:Cr(e),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
        #include <fog_pars_vertex>
        varying vec2 pool;
        void main(){
          pool=position.xz;
          vec4 mvPosition=modelViewMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        #include <fog_pars_fragment>
        uniform float clock;
        varying vec2 pool;
        ${xr}
        #ifdef COASTAL_SHELVES
          ${br}
        #endif
        void main(){
          float wash=fallNoise(pool*vec2(2.,4.)-vec2(.17,.68)*clock);
          float froth=fallNoise(pool*7.+wash*.82-clock*.8);
          float radius=length(pool*vec2(.73,1.))+.45*(wash-.5);
          float hit=1.-smoothstep(.55,1.59,radius-.57*froth);
          float ring=abs(fract(radius*.94-.71*clock+.11*froth)-.5);
          float fizz=(1.-smoothstep(.02,.11,ring))*(1.-smoothstep(1.1,3.3,radius))*wash;
          float trail=length(pool*vec2(.7,.43));
          vec3 blue=mix(vec3(.006,.14,.225),vec3(.01,.56,.72),.43*wash+.56*froth);
          float foam=clamp(hit*(.61+.45*froth)+fizz,0.,1.);
          float alpha=max(.72*(1.-smoothstep(1.,2.77,trail)),foam);
          #ifdef COASTAL_SHELVES
            // The central strike folds into two interrupted wakes. Leave
            // transparent seams in the trail so the seabed shows through.
            float outflow=smoothstep(.1,2.4,pool.y);
            float fork=abs(abs(pool.x+.34*wash)-(.42+.79*outflow));
            float stream=fallNoise(pool*vec2(4.6,2.7)+wash-vec2(0.,1.03*clock));
            float lace=smoothstep(.42,.79,.64*stream+.36*froth);
            float tails=(1.-smoothstep(.0,.54,fork))*outflow*lace;
            float breakup=smoothstep(.48,.78,froth+.19*stream);
            float edge=1.-smoothstep(1.13,3.06,trail+.44*(stream-.46));
            float bubble=1.-smoothstep(.18,.97,abs(pool.y)+.41*abs(pool.x));
            float waves=wakes(pool*vec2(.315,.245),clock,stream);
            foam=clamp(hit*(.18+.48*breakup)+.56*bubble+.3*fizz+tails+.88*waves,.0,1.);
            blue=mix(vec3(.008,.20,.27),vec3(.06,.68,.62),.44*wash+.56*froth);
            alpha=edge*clamp(.23+.28*stream+foam,.0,1.);
          #endif
          gl_FragColor=vec4(mix(blue,vec3(.94,1.16,1.21),foam),alpha);
          ${Sr}
        }`}));i.position.set(-.55,n+.025,2.98),r.add(i);let a=new c(1,0),o=new te(a,new T({fog:!0,uniforms:Cr(e),vertexShader:`
      #include <fog_pars_vertex>
      uniform float clock;
      attribute vec4 seed;
      varying float light;
      void main(){
        float phase=fract(seed.x+clock*seed.y);
        float arc=4.*phase*(1.-phase);
        float drop=step(.01,seed.z);
        vec3 p=position*mix(.91+.12*sin(6.283*phase),.21+.79*arc,drop);
        #ifdef COASTAL_SHELVES
          // A low, flat raft of bubbles and the spray rebounding above
          // it share one batch. Fine drops narrow at both ends of flight.
          p*=mix(vec3(.88,.52,.86),vec3(.97,1.4-.78*arc,.97)*min(1.,4.*arc),drop);
        #endif
        p=(instanceMatrix*vec4(p,1.)).xyz;
        p.y+=mix(.082*cos(6.283*phase),arc*seed.z,drop);
        #ifdef COASTAL_SHELVES
          p.xz+=vec2(seed.w*1.39,.7+.45*seed.x)*phase*drop;
          p.y+=.36*arc*seed.z;
        #else
          p.xz+=vec2(seed.w,1.03)*phase*drop;
        #endif
        light=.55+.31*normal.y+.17*normal.x+.19*arc;
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying float light;
      void main(){
        gl_FragColor=vec4(mix(vec3(.18,.58,.76),vec3(1.33,1.51,1.57),light),1.);
        ${Sr}
      }`}),136),s=new h(new Float32Array(544),4),l=e=>re.euclideanModulo(Math.sin(e*64.09+13)*12675,1);for(let e=0;e<136;e++){let r=e<54,i=e%3!=0,a=i?.018+.034*l(e):.19+.21*l(e),c=(l(e+4)-.5)*(r?2.5:2.09),u=new g().makeScale(a,a*(i?1.54:.78),a);u.setPosition((r?.43:-.55)+c,(r?t:n)+(i?-.13:.04),(r?-1.34:2.98)+l(e+15)*.58),o.setMatrixAt(e,u),s.setXYZW(e,l(e+6),.95+l(e+11)*.48,i?.31+l(e+7)*.79:0,c*.67)}return a.setAttribute(`seed`,s),o.computeBoundingSphere(),o.boundingSphere.radius+=2,r.add(o,Dr(e,t,n)),r.name=`Fused Shelves / plunge pool and spray`,r}function Dr(e,t,n){let r=new te(new v(1,1),new T({uniforms:Cr(e),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
      #include <fog_pars_vertex>
      uniform float clock;
      varying vec2 mistUV;
      varying float density;
      void main(){
        float key=float(gl_InstanceID);
        float age=fract(key*.618+clock*(.52+.12*cos(key*7.)));
        float size=length(modelMatrix[0].xyz);
        vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        #ifdef COASTAL_SHELVES
          // The taller strike throws a higher plume. Keep the trajectories
          // in facade space as the camera turns, facing only the soft discs.
          float energy=gl_InstanceID<10?1.43:1.21;
          float lift=age*(2.-age);
          vec3 drift=vec3(age*(.85*sin(key*2.4)+.48),
            .12+lift*(1.12+.58*cos(7.*key)),age*(.61+.42*sin(4.*key)));
          mvPosition.xyz+=mat3(modelViewMatrix)*drift*energy;
          mvPosition.xy+=size*position.xy*vec2(1.93,1.47)*energy*(.56+.73*age);
          density=.41*smoothstep(.0,.13,age)*(1.-smoothstep(.28,1.,age));
        #else
          mvPosition.xy+=size*vec2(age*.49*sin(key*21.),.27+age*.88);
          mvPosition.xy+=size*position.xy*vec2(2.13,1.27)*(.65+age*.67);
          density=.29*sin(age*3.14159);
        #endif
        mistUV=position.xy;
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float clock;
      varying vec2 mistUV;
      varying float density;
      ${xr}
      void main(){
        float fog=1.-smoothstep(.02,.51,length(mistUV));
        float roll=fallNoise(mistUV*4.+vec2(.21,-.64)*clock);
        #ifdef COASTAL_SHELVES
          float wisps=fallNoise(mistUV*9.+roll+vec2(.13,-.87)*clock);
          fog*=1.24*smoothstep(.17,.64,.52*roll+.48*wisps);
        #endif
        gl_FragColor=vec4(.61,.87,1.,density*fog*(.55+.65*roll));
        ${Sr}
      }`}),24);for(let e=0;e<r.count;e++){let i=e<10;r.setMatrixAt(e,new g().makeTranslation((i?.3:-.55)+Math.sin(e*2.4)*(i?.85:1.35),i?t:n,(i?-.77:3.5)+.39*Math.cos(e*1.4)))}return r.computeBoundingSphere(),r.boundingSphere.radius+=5,r}export{yr as a,vr as c,On as d,yn as f,xr as i,gr as l,Tr as n,br as o,L as p,Er as r,hr as s,wr as t,En as u};