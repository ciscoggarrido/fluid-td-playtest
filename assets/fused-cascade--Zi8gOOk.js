//# allFunctionsCalledOnLoad
import{a as e,d as t,y as n}from"./big-small-CfzY1TYF.js";import{a as r}from"./headquarters-Cg0uv2EZ.js";import{D as i,E as a,M as o,N as s,T as c,b as l}from"./curved-land-sdywK6uw.js";import{X as u}from"./surface-DyXZc0-4.js";import{i as d}from"./three.module-Cl2s3u88.js";import{A as f,E as p,Gt as m,Ht as h,Lt as g,Qa as _,Qr as v,Qt as y,St as b,_r as x,ar as S,bt as C,do as w,fa as T,in as E,ir as D,j as O,jr as ee,lr as te,no as ne,or as re,pn as ie,qa as ae,qt as oe,ro as k,sn as se,sr as ce,ta as le,tr as ue,wr as de,z as fe,zi as pe}from"./three.core-DYovrwfO.js";import{a as me,i as he,n as ge,o as _e,t as ve}from"./polish-BIcbsQXk.js";import{i as ye,n as be}from"./detail-rr6SNaa4.js";import{s as xe,x as Se}from"./camps-DUbIsofH.js";import{n as Ce,t as we}from"./land-sites-GfqUJhMk.js";import{a as Te,c as Ee,i as De}from"./simple-shapes-B5oQdTf1.js";import{t as Oe}from"./far-shapes-CqHKmHWH.js";import{G as ke,H as Ae,J as je,U as Me,W as Ne,q as Pe}from"./world-CzyW9gAy.js";import{i as Fe}from"./shader-noise-BpngFJIe.js";import{u as Ie}from"./vents-Dnp6i-iw.js";import{_ as A,a as j,f as Le,g as M,h as Re,m as ze,o as N,p as Be,t as Ve,u as P}from"./pines-YE04REVF.js";var{cos:He,sin:Ue,PI:We,sqrt:Ge,max:Ke}=Math,F={well:0,limp:1,falls:2,sprouts:3,grows:4},I={tree:1.3,break:.66,sheds:[.9,3.3],falls:3.7,lies:5.1,sinks:5.7,gone:9.6,limp:2.8,grown:7},L={depth:.1,small:.5,tree:1.3,look:.2,step:1.3},qe=1e3,Je=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],R={value:0},z=e=>e.toFixed(3),Ye=`vec3(.045,.036,.032)+fateLuma*vec3(.58,.47,.39)`,Xe={wood:Ye,petals:`vec3(.10,.055,.06)+fateLuma*vec3(.86,.62,.58)`,crowns:`mix(${Ye},vec3(.15,.092,.038)+fateLuma*vec3(1.05,.74,.36),step(2.5,mediumID))`},Ze={wood:``,petals:`#define FATE_PETAL
`,crowns:`#define FATE_CROWN
`},B={stump:[0,0,0,0,0],foot:[.25,0,0,0,0],falls:[1,0,0,0,0]},Qe=`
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
    float go=mix(${z(I.sheds[0])},${z(I.sheds[1])},order),s=max(0.,t-go),own=6.283*fract(order*7.3);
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
      p.y-=.5*smoothstep(1.2,${z(I.limp)},t);
      return;
    }
    vec3 foot=vec3(0.,${z(I.break)},0.);
    if(fate.z>2.5){
      float g=smoothstep(0.,${z(I.grown)},t);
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
    t/=sqrt(max(.4,length(instanceMatrix[1].xyz)/${z(I.tree)}));
    // The life goes out of it from the root up.
    fateDry=smoothstep(0.,1.3,t-.36*max(0.,p.y));
    #ifdef FATE_PETAL
      fateSail(p,n,petal.xyz,petal.w,t);
    #else
      if(limb<.1)return;
      if(limb<.5){
        p.y=p.y*(1.-.8*smoothstep(0.,1.5,t))-.5*smoothstep(1.2,${z(I.limp)},t);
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
      float u=clamp((t-${z(I.falls)})/${z(I.lies-I.falls)},0.,1.);
      float a=.075*smoothstep(${z(I.falls-1)},${z(I.falls)},t)+1.44*u*u*(.3+.7*u)-.07*sin(3.1416*clamp((t-${z(I.lies)})/.55,0.,1.));
      p-=foot;fateTip(p,way,a);fateTip(n,way,a);p+=foot;
      p.y-=.42*u*u;
      float down=clamp((t-${z(I.sinks)})/${z(I.gone-I.sinks)},0.,1.);
      p.y-=2.3*down*sqrt(down);
      if(down==1.)p=vec3(0.,-1.,0.);
    #endif
    #endif
  }
`,$e=e=>{e.uniforms.fateClock=R},et=(e,t,n)=>{if(!e.includes(t))throw Error(`Plants: no `+t);return e.replace(t,n)};function tt(e,t){let n=e.onBeforeCompile,r=t===`petals`;e.onBeforeCompile=function(i,a){n.call(e,i,a),$e(i),i.vertexShader=`varying float fateDead;
`+Ze[t]+Qe+et(et(i.vertexShader,`#include <defaultnormal_vertex>`,`vec3 fatePoint=position;fated(fatePoint,objectNormal);fateDead=fateDry;
#include <defaultnormal_vertex>`),`#include <project_vertex>`,`transformed+=fatePoint-position;
#include <project_vertex>`),i.fragmentShader=`varying float fateDead;
`+et(i.fragmentShader,`#include <metalnessmap_fragment>`,`
      float fateLuma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      diffuseColor.rgb=mix(diffuseColor.rgb,${Xe[t]},.92*fateDead*(1.-step(.5,mediumID)*step(mediumID,1.5))); // stones stay as they are
      ${r?`diffuseColor.a=mix(diffuseColor.a,1.,.7*fateDead);`:``}
      #include <metalnessmap_fragment>`)},e.customProgramCacheKey=()=>`plant fate `+t}function nt(e,t=new ce({depthPacking:v})){let n=t.onBeforeCompile;return t.onBeforeCompile=(r,i)=>{n.call(t,r,i),$e(r),r.vertexShader=Ze[e]+Qe+et(r.vertexShader,`#include <project_vertex>`,`vec3 fatePoint=position,fateNormal=vec3(0.,1.,0.);fated(fatePoint,fateNormal);transformed+=fatePoint-position;
#include <project_vertex>`)},t.customProgramCacheKey=()=>`plant fate shade `+e,t}var rt=`
  attribute vec3 fate; uniform float fateClock;
  float fateWell(){
    float t=fateClock-fate.x;
    return fate.z<.5?1.:fate.z>2.5?smoothstep(${z(.6*I.grown)},${z(I.grown)},t):1.-smoothstep(.2,${z(I.sheds[1]-.6)},t);
  }
`,it=e=>e.since+.2+(e.tree?I.gone*Ge(Ke(.4,e.size/I.tree)):I.limp),at=e=>e.kind===F.well?-1/0:e.kind===F.limp||e.kind===F.falls?it(e):e.since+I.grown,ot=class{plants=[];at=new Map;last=NaN;shown=0;unit;constructor(e){this.unit=e}add(e){let t=e.x+` `+e.z+` `+e.tree,n=this.at.get(t);return n||(this.at.set(t,n={...e,wet:0,kind:F.well,since:0,way:0,gone:!1}),this.plants.push(n)),n}update(e,t,n,r=!1){let i=!(e>=this.last),a=e-this.last,o=t<this.shown;if(o)for(let e of this.plants)e.since=t-qe;if(this.shown=t,!i&&!o&&a<L.look)return!1;this.last=e;for(let e of this.plants){let{soaked:s,drained:c,blooms:l}=this.foot(e,n),u=e.kind===F.limp||e.kind===F.falls,d=e.kind,f=r?t-qe:t;i?(d=s||c?e.tree?F.falls:F.limp:F.well,f=t-qe,e.wet=0):u?e.gone&&l&&!s&&(d=e.tree?F.grows:F.sprouts):(e.wet=s?e.wet+a:0,e.wet>=(e.tree?L.tree:L.small)&&(d=e.tree?F.falls:F.limp)),d!==e.kind&&(e.kind=d,e.since=f,e.wet=0,d===F.falls&&(e.way=this.way(e,n)+e.yaw),o=!0);let p=(d===F.limp||d===F.falls)&&t>=it(e);p!==e.gone&&(e.gone=p,o=!0)}return o}foot(e,{goo:t,terrain:n,width:r,spacing:i,ink:a}){let{unit:o}=this,s=o*(e.tree?.25*e.size:.3),c=o*e.y,l=!1,u=!1,d=!1;for(let[f,p]of Je){let m=Math.floor((o*e.z+p*s)/i)*r+Math.floor((o*e.x+f*s)/i);!(m>=0&&m<t.length)||Math.abs(n[m]-c)>L.step||(l||=t[m]>=L.depth,u||=a[4*m+2]>127,d||=!a[4*m+2]&&a[4*m+3]>60)}return{soaked:l,drained:u,blooms:d}}way(e,{goo:t,terrain:n,width:r,spacing:i}){let{unit:a}=this,o=1.7*e.x+2.3*e.z,s=a*e.y,c=-1/0,l=0,u=0,d=0,f=0;for(let p=0;p<12;p++){let m=o+p*We/6,h=0;for(let o of[1,2,3]){let c=a*e.size*o,l=Math.floor((a*e.z+c*Ue(m))/i)*r+Math.floor((a*e.x+c*He(m))/i);h+=l>=0&&l<t.length?Math.abs(n[l]-s)>L.step?-.5:Math.min(1.2,t[l]):-1}u+=h*He(m),d+=h*Ue(m),f+=Math.abs(h),h>c+1e-4&&(c=h,l=m)}return Math.hypot(u,d)>.2*f?Math.atan2(d,u):l}},{cos:V,sin:H,PI:U,hypot:st}=Math,ct=(e,t,n)=>e+(t-e)*n,W=(e,t,n)=>[16,8,0].reduce((r,i)=>r|Math.round(ct(e>>i&255,t>>i&255,n))<<i,0),lt=(e,t)=>{let n=1;for(;n<e.length-1&&t>e[n][0];)n++;let[r,i]=e[n-1],[a,o]=e[n];return W(i,o,Math.min(1,Math.max(0,(t-r)/(a-r))))},ut=0xffe3bf,dt=6,ft=e=>V(dt*e+.6*H(2*e)),pt=([e,t,n,r,i],a,o=1)=>{let s=A*a/24+t*.12,c=o*r*(1+i*ft(s));return[e+c*V(s),t,n+c*H(s)]};function mt(e,t,n){e.grain=`wood`;let r=[],i=-1;for(let a of t){let t=[],o=a[1];for(let r=0;r<24;r++){let i=W(W(0xcfa38c,0xfff4e0,.5+.5*ft(A*r/24+o*.12)),0xf3a08c,Math.max(0,(o/n-.72)*1.5));t.push(e.vertex(...pt(a,r),i,o>-.1?1.45:1))}r.length?e.band(r,t):i=t[0],r=t}let[a,o,s]=t.at(-1);return o===n&&e.cap(r,e.vertex(a,o+.05,s,0xffd9bd),!0),e.grain=`leaves`,i}function ht(e,t,n,r,i){e.grain=`wood`;let a=i?1:-1,o=[],s=[],c=e.vertex(...t(0,0,-.35*r*a),0xc99a72,.8);for(let i=0;i<n;i++){let c=.5-.5*a*V(A*i/n-.5),l=[.9,.7,.15,.4,1,.6,.1,.3][i%8];o.push(e.vertex(...t(i,.99,0),0xdcb48e,1.2)),s.push(e.vertex(...t(i+.5,.68,a*r*(.1+l*c)),ut,1.25))}let l=(t,n,r)=>i?e.face(t,n,r):e.face(t,r,n);for(let e=0;e<n;e++){let t=(e+1)%n;l(o[e],s[e],o[t]),l(s[e],s[t],o[t]),l(c,s[t],s[e])}e.grain=`leaves`}var gt=.34,_t=e=>gt*e;function vt(e,t,n,r,i=5){e.grain=`wood`;let a=st(n[0]-t[0],n[2]-t[2])||1,o=(n[0]-t[0])/a,s=(n[2]-t[2])/a,c=[];for(let l=0;l<=5;l++){let u=l/5,d=a*(.25*u+.75*u*u),f=ct(t[1],n[1],1-(1-u)**1.35),p=t[0]+o*d,m=t[2]+s*d,h=r*(1-.72*u),g=[],_=f+_t(s*d),v=.35+.5*u;for(let t=0;t<i;t++){let n=A*t/i,r=V(n)*h,a=H(n)*h;g.push(e.vertex(p-s*r-o*a*(1-v),_+a*v,m+o*r-s*a*(1-v),W(0xffecd2,0xf07f72,u*u),1.4+.12*H(n)))}l&&e.band(g,c),c=g}e.grain=`leaves`}var yt=[[0,0x9c0a20],[.16,0xc91f33],[.36,0xee4a4e],[.62,0xfb7a7a],[.84,0xff9c9f],[1,0xf6a3ba]];function bt(e,{alpha:t,sun:n,petal:r},i,a,o,s,c,l,u,d){let f=o>1.8?25:o>1?17:9,p=[.16,.36,.58,.78,.925,.965,1],m=[V(a),H(a)],h=(e,t)=>{let n=e/o,r=s*.2*(1-(t/s)**2),a=m[1]*e+m[0]*t;return[i[0]+m[0]*e-m[1]*t,i[1]+c*H(U*.62*n)-l*n*n*n+r*H(U*Math.min(1,n+.12))+_t(a),i[2]+a]},g=e.vertex(...h(0,0),yt[0][1],.92);t.push(1),n.push(d?0:2);let _=[];for(let[r,i]of p.entries()){let a=[];for(let c=0;c<f;c++){let l=U*(2*c/(f-1)-1),p=o*(.5+.5*V(l)),m=s*H(l)*(.62+.38*V(l*.5)),g=c%2==0,_=r>=5,v=st(i*p/o,.5*i*m/s),y=_?0xffe9e2:g&&r>0?W(lt(yt,v),0xffe0d6,.5-.2*v):lt(yt,v);a.push(e.vertex(...h(p*i,m*i),y,_?1.3:g?1.2:1.12)),t.push(_?1:ct(1,g?Math.min(1,u+.08):u,Math.min(1,v*1.25))),n.push(d?Math.max(0,1-.5*((i*p/o-.63)/.23)**2-.5*(i*m/s/.42)**2):2)}for(let t=0;t<f-1;t++)r?(e.face(_[t],_[t+1],a[t]),e.face(a[t],_[t+1],a[t+1])):e.face(g,a[t+1],a[t]);_=a}let v=2.7*a,y=.72*(v-Math.floor(v))+.28*Math.min(1,Math.max(0,(i[1]-3.7)/.9));for(;r&&r.length<4*t.length;)r.push(...i,y)}var xt=3,St={parasol:{top:[.16,2.5,.04],wood:[[0,-.22,0,.86,.42],[0,.02,0,.66,.4],[.02,.24,0,.47,.3],[.03,.62,.01,.35,.18],[.02,1.2,.02,.285,.1],[.07,1.86,.03,.265,.09],[.14,2.3,.04,.29,.16],[.16,2.52,.04,.2,.2]],whorls:[[5,3.96,2.5,1.3,.34,.86,.35,.88],[4,4.5,1.42,.84,.3,.44,.95,.92],[4,4.72,.46,.3,.24,-.08,.3,1]]},parasolYoung:{top:[-.07,2.55,.02],wood:[[0,-.22,0,.7,.4],[0,.02,0,.52,.36],[-.02,.26,0,.35,.26],[-.04,.7,.01,.25,.14],[-.07,1.5,.02,.2,.08],[-.08,2.2,.02,.2,.12],[-.07,2.55,.02,.15,.2]],whorls:[[4,3.72,2.25,1.4,.3,.78,.9,.88],[5,4.16,1.25,.68,.26,.38,.2,.92],[3,4.34,.4,.27,.2,-.08,.6,1]]}},Ct=(e,[t,n,r,i,,,a])=>Array.from({length:t},(o,s)=>({a:a+A*s/t+.16*(e.rand()-.5),y:n+(s%2?.12:0)*r/2.4,long:r*(.9+.2*e.rand()),wide:i*(.94+.12*e.rand())})).sort((e,t)=>e.y-t.y);function wt(e,t){let{top:[n,r,i],wood:a,whorls:o}=St[t],s=a.at(-1)[1],c=a[xt],l=(e,t,n)=>{let[r,i,a]=pt(c,e,t);return[r,i+n,a]};mt(e,a.slice(xt),s),ht(e,l,24,.4,!1);for(let[t,a]of o.slice(0,2).entries())for(let o of Ct(e,a))for(let a of t?[0]:[-.5,0,.5]){let s=o.a+a*.72,c=o.long*(t?.42:a?.56:.66),l=r-(a?.36:.14);vt(e,[n+.12*V(s),l,i+.12*H(s)],[n+c*V(s),o.y+(t?.06:a?.02:.1),i+c*H(s)],t?.075:.092)}let u=mt(e,a.slice(0,4),s);return ht(e,l,24,.4,!0),u}function Tt(e,t,n){let{top:[r,,i],whorls:a}=St[t];for(let[t,o]of a.entries())for(let a of Ct(e,o))bt(e,n,[r,a.y,i],a.a,a.long,a.wide,o[4],o[5],o[7],!t)}function Et(e,t,n,r,i,a){let o=[V(r),H(r)],s=i*.27,c=[];for(let e=0;e<4;e++){let t=e/4;c.push([-.1*i*H(U*t),i*.74*t,a*(1-.2*t)])}for(let e=0;e<=13;e++){let t=U-e/13*A*1.32,n=s*(1-.78*e/13);c.push([s+n*V(t),i*.74+n*H(t),a*(.8-.42*e/13)])}let l=[];for(let[r,[i,a,s]]of c.entries()){let[u,d]=[c[Math.max(0,r-1)],c[Math.min(c.length-1,r+1)]],f=st(d[0]-u[0],d[1]-u[1])||1,p=-(d[1]-u[1])/f,m=(d[0]-u[0])/f,h=[];for(let l=0;l<5;l++){let u=A*l/5,d=V(u)*s,f=H(u)*s*1.15,g=i+p*d;h.push(e.vertex(t+o[0]*g-o[1]*f,a+m*d,n+o[1]*g+o[0]*f,W(6266666,0xdcee4e,.25+.75*r/c.length),(r%2?1.35:1.12)+.15*V(u)))}r&&e.band(h,l),l=h}let[u,d]=c.at(-1);e.cap(l,e.vertex(t+o[0]*u,d,n+o[1]*u,0xe6f36a,1.3))}function G(e,t,n,r,i,a=!1){e.grain=`satin`;let o=[];for(let s=0;s<=4;s++){let c=U*(.94-.86*s/4),l=[];for(let o=0;o<8;o++){let u=A*o/8;l.push(e.vertex(t+i*H(c)*V(u),n+i*.95*V(c),r+i*H(c)*H(u),W(a?0xd98f6c:0xd9566a,a?0xffedd2:0xffc9c6,s/4),1.18))}s&&e.band(o,l),o=l}e.cap(o,e.vertex(t,n+i*.96,r,a?0xfff6e4:0xffe2dc,1.2),!0),e.grain=`leaves`}function Dt(e,t,n,r,i,a){for(let o=0;o<r;o++){let s=a+A*o/r+.3*e.rand(),c=i*(.8+.4*e.rand()),l=V(s),u=H(s),d=c*.2,f=c*(.42+o%2*.2),p=[t+l*c*.55,f,n+u*c*.55];ze(e,[t+l*.05,.02,n+u*.05],p,[-u*d,.02,l*d],3833136),ze(e,[t+l*c*.34,f*.72,n+u*c*.34],[t+l*c,f*.42,n+u*c],[-u*d*1.15,.02,l*d*1.15],o%2?7647802:5215284)}}function Ot(e){Dt(e,-.1,-.06,8,.82,.2),Dt(e,.42,.3,6,.52,1.1),Et(e,-.16,-.16,.5,1.25,.085),Et(e,.3,-.1,2.7,.86,.064),G(e,-.5,.16,.42,.2),G(e,-.17,.13,.58,.15,!0),G(e,.62,.12,.02,.14)}function kt(e){Dt(e,.02,-.05,6,.62,.5),G(e,.24,.2,.26,.27),G(e,-.26,.15,.3,.2,!0),G(e,.02,.11,.52,.14)}function At(e,t){for(let n=0;n<4;n++){let r=(n+.5)/4,i=e.vertex(0,.05,0,0xff8d92,1.2),a=[];for(let t=0;t<6;t++){let n=A*t/6;a.push(e.vertex(.19*V(n),0,.12*H(n),0xffb3b8,1.2))}e.cap(a,i,!0);for(let e=0;e<7;e++)t.push(r)}}var{cos:K,sin:q}=Math,jt=e=>e-Math.floor(e),Mt=(e,t,n)=>e+(t-e)*n;function J(e,t,n,r,i,a,o){e.grain=`leaves`;let s=e.tag,c=(i,a,o)=>{s===B.falls&&(e.tag=[1,...i,a*(.05+.95*jt(3.7*t+5.3*r+1.9*n+.618*o))])};c([t,n,r],-1,0);let l=e.rand()*A,u=i<.55,d=u?8:15,f=u?2:8,p=u?[[-.52,.85,1062458],[.22,1,3371060],[.84,.57,9547056]]:[[-.82,.6,1125430],[-.34,.98,934465],[.18,1,1989695],[.54,.84,4356924],[.86,.57,0x98b32a]],m=[];for(let[s,[c,u,f]]of p.entries()){let p=[];for(let m=0;m<d;m++){let h=A*m/d,g=l+h,_=.13*K(5*g)+.071*q(3*g)+.045*q(7*g+s*.46),v=u*(1+_),y=.17*q(5*g+.87)+.13*q(2*g);p.push(e.vertex(t+i*(v*K(h)+c*.12),n+a*(c+y*u),r+.92*i*v*q(h),f,o*(1.04+1.38*_-.19*K(h))))}s?e.band(m,p):e.cap(p,e.vertex(t,n-a,r,1060658)),m=p}e.cap(m,e.vertex(t+.16*i,n+a,r,0xe8ce48,o),!0);for(let o=0;o<f;o++){let s=l+A*o/f,u=K(s),d=q(s),p=o%2==0?.35:.77,m=p<.5?.99:.62,h=[t+u*i*m*.74,n+a*p,r+d*i*m*.72],g=[t+i*(u*m*1.09+.09),n+a*(p+.18*e.rand()),r+d*i*m*1.08];c(h,1,o+1),ze(e,h,g,[-d*i*.131,a*.056,u*i*.132],p<.5?6922297:0xc1c737)}e.tag=s}function Nt(e,t,n,r){let[i,a]=M(e,t,n,!0,{knot:r,tag:B.falls}),[o,s,c]=t[r];for(let a of[!1,!0]){let[l,u,d]=t[a?r+1:r-1],f=[(l-o)/(u-s),(d-c)/(u-s)];e.tag=a?B.stump:B.falls,ht(e,(t,r,a)=>{let l=e.at(i[Math.floor(t)%n]),u=e.at(i[Math.ceil(t)%n]),d=t%1;return[o+r*(Mt(l[0],u[0],d)-o)+f[0]*a,s+r*(Mt(l[1],u[1],d)-s)+a,c+r*(Mt(l[2],u[2],d)-c)+f[1]*a]},n,1.1*t[r][3],a)}return e.tag=B.falls,i.map((e,t)=>[e,a[t]])}function Pt(e){e.tag=B.stump;for(let t of[.36,1.31,2.19,3.25,4.18,5.61]){let n=K(t),r=q(t);M(e,[[-.06,.82,0,.22],[.23*n,.32,.23*r,.19],[.48*n,.13,.45*r,.13],[.83*n,-.06,.8*r,.04]],6)}let t=Nt(e,[[0,-.15,0,.48],[-.11,.36,0,.33],[-.06,.68,.03,.27],[.22,1.24,.09,.22],[.43,1.65,.01,.17],[.3,2.09,-.1,.15],[.12,2.37,0,.1],[.14,2.85,.03,.067]],10,2);for(let[t,[n,r,i,a]]of[[-1.54,1.93,.16,.76],[1.58,2.05,.18,.71],[.43,2.26,-.96,.84],[-.74,2.47,-.77,.8],[-.76,2.32,.84,.81],[.78,2.46,.81,.76],[-.85,2.84,.06,.91],[1.05,2.94,-.14,.81],[.17,3.31,.27,.85]].entries()){M(e,[[t<2?-.05:.3,t<2?.56:t<6?1.25:1.87,0,.145],[.37*n,r-.97,.29*i,.115],[.81*n,r-.75,.82*i,.096],[n,r-.31,i,.058]],7);let o=.51+t*.075;J(e,n,r,i,a,a*.79,o),J(e,n-a*.64,r-.09,i+a*.36,a*.59,a*.51,o*.88),J(e,n+a*.71,r-.23,i+a*.31,a*.57,a*.53,o*.94),t>4&&J(e,n+a*.23,r+a*.29,i+a*.48,a*.53,a*.37,o*1.04);for(let o=0;o<6;o++){let s=o*A/6+2.6*t,c=K(s),l=q(s),u=[n+.78*a*c,r+.06,i+.71*a*l];e.tag=[1,...u,.05+.95*jt(.618*(6*t+o))],ze(e,u,[n+1.15*a*c,r-.52*a,i+1.09*a*l],[-.11*l,.026,.11*c],t<5?1466705:5735729)}e.tag=B.falls}return e.tag=B.stump,N(e,-.43,.29,.42,.32,.34),e.tag=B.foot,j(e,.47,.4,.49),Ve(e,.58,.45,.36,!0),t}function Ft(e){e.tag=B.stump;let t=Nt(e,[[0,-.09,0,.21],[.02,.75,0,.12],[-.09,1.96,.02,.063],[.04,2.74,0,.034]],7,1);for(let t=0;t<5;t++){let n=.48+.51*t,r=.056*q(2*t),i=.7-.104*t;e.tag=[1,r,n+.45,0,-.05-.23*t];let a=[];for(let[o,[s,c,l]]of[[.06,.22,1195064],[-.02,1,1331527],[.47,.68,3438142],[.77,.36,6852908]].entries()){let u=[];for(let a=0;a<14;a++){let o=A*(a/14+.37*t),d=a%2==0?.77:1+.22*q(3*o+.3);u.push(e.vertex(r+c*i*d*K(o),n+s+.36*c*(.89-d),c*i*d*q(o),l,(.74+t*.105)*(1-.21*K(o))))}o?e.band(a,u):e.cap(u,e.vertex(r,n,0,733233)),a=u}e.cap(a,e.vertex(r-.07,n+1.23,0,t===4?0xb7bd36:8559909),!0)}return e.tag=B.foot,j(e,-.29,.22,.37),t}function Y(e,t,n,r,i,a,o,s=!1){e.grain=`stone`;let c=[[-.98,-.71],[-.81,-1],[.83,-1],[1,-.74],[1,.79],[.81,1],[-.86,.94],[-1,.77]],l=e.rand()*.28-.14,u=e.rand()*.16-.08,d=.85+.23*e.rand(),f=s?[[-.42,1.26,2179671],[.07,1.19,4734284],[.26,1,8477012],[.44,1.04,0xb4674d],[.47,.946,8211013],[.49,1,0xc2724e],[.92,.91,0xe99861],[.98,.81,0xffbe82]]:[[-.36,.94,6964548],[.21,1.06,8016720],[.66,.99,0xb77852],[.88,.98,0xe09662],[.98,.77,0xffbc7b]],p=f.map(([s,d],f)=>c.map(([c,p],m)=>{let h=d*(1+.03*q(m*2+f*.2)+.03*e.rand());return[t+i*(c*h+l*s),n+a*(s+.018*p+.014*c)+c*i*.11,r+o*(p*h+u*s)]})),m=[];for(let t=0;t<8;t++){let n=0,r=0,i=d*(.91+.16*q(t*4.1+l*18));for(let[a,o]of p.entries()){let s=e.vertex(...o[t],f[a][2],i),c=e.vertex(...o[(t+1)%8],f[a][2],i*1.04);a&&(e.face(n,s,r),e.face(r,s,c)),n=s,r=c}m.push(e.vertex(...p.at(-1)[t],0xfdbc7c,d))}e.cap(m,e.vertex(t+i*l,n+a,r+o*u,0xffcf87,d),!0),e.grain=`leaves`}function It(e){Y(e,-.21,0,-.27,.53,2.85,.64,!0),Y(e,-.17,0,.47,.51,2.55,.47,!0),Y(e,-.81,0,.14,.41,1.68,.62,!0),Y(e,.66,0,.04,.47,2.19,.66,!0),Y(e,.53,0,.68,.51,1.29,.42,!0),Y(e,1.23,0,.59,.39,.73,.46,!0),Y(e,-1.26,0,.4,.36,.62,.41,!0),Y(e,-.37,0,1.1,.36,.73,.3,!0)}function Lt(e){Y(e,-.12,0,-.07,.51,3.54,.47,!0),Y(e,.25,0,.27,.24,3.09,.29,!0),Y(e,-.37,0,.41,.27,1.45,.25,!0),Y(e,.48,0,-.21,.29,1.84,.41,!0),Y(e,.58,0,.47,.23,.58,.33,!0),M(e,[[-.18,3.34,.4,.05],[.05,2.82,.45,.07],[-.03,1.49,.52,.03]],4,!1)}function Rt(e){Y(e,-.11,0,-.1,.57,1.23,.5,!0),N(e,.41,.21,.33,.65,.41),N(e,-.33,.46,.31,.51,.29)}function zt(e){e.tag=B.stump,Y(e,.03,0,-.04,.66,1.37,.65),Y(e,-.62,0,.07,.47,.79,.42),Y(e,.47,0,.32,.33,.58,.39),N(e,-.17,.54,.24,.34,.31),e.tag=B.foot,J(e,-.54,.21,.43,.41,.23,.94),j(e,.24,.59,.28)}function Bt(e){e.tag=B.stump,P(e,-.59,-.21,1.17,.79,.46),P(e,-.57,.58,1.13,.55,.44),P(e,.58,-.13,.82,.72,.41),e.tag=B.foot,j(e,-.56,.52,.39),e.tag=B.stump,N(e,.49,.53,.32,.42,.35),e.tag=B.foot,Le(e,-.25,1.13,.44,.27),J(e,.94,.28,.47,.43,.29,.86)}function Vt(e){e.tag=B.stump,P(e,-1.21,-.29,.84,.95,.47),P(e,-.37,-.17,.96,.86,.53),P(e,.59,-.14,.76,.63,.46),P(e,-.41,.69,1.04,.67,.46),Y(e,-1.11,0,.47,.36,.42,.32),e.tag=B.foot,J(e,.82,.32,.39,.48,.27,.96),j(e,-.41,.44,.35),Ve(e,-.61,.62,.39,!1)}function Ht(e){N(e,-.52,.17,.26,.29,.25),Y(e,.09,0,0,.36,.39,.36),N(e,.57,.06,.21,.23,.19),N(e,-.15,.45,.17,.13,.16)}function Ut(e){J(e,-.22,.22,-.06,.44,.31,1.15),J(e,.24,.27,0,.37,.39,.97),J(e,.06,.14,.34,.28,.19,1.2)}function Wt(e){j(e,.05,.08,.84),Ve(e,.08,.21,.83,!0),Ve(e,.52,.05,.59,!1)}function Gt(e){J(e,.04,.03,-.08,.39,.14,1.24),J(e,.36,.04,-.09,.26,.13,.96),J(e,-.38,.02,-.14,.47,.13,1.03);for(let[t,n]of[[-.54,.52],[-.33,1.23],[-.16,1.98],[.03,1.51],[.17,.86],[.29,1.17],[.52,.38]]){let r=17*t,i=e=>[t+.104*q(e*4+r),.13-n*e,.13+.086*q(3.1*e)+.06*q(r)];M(e,[[...i(0),.04],[...i(.46),.026],[...i(.93),.014]],4,!1);let a=Math.ceil(n*5);for(let t=0;t<a;t++){let n=t/a,[r,o,s]=i(n),c=(1-.45*n)*.127,l=n<.22?0x9db520:n<.64?6586924:4880165;ze(e,[r,o,s],[r+(t%2?.11:-.11),o-.32,s+.063],[c,.03,.04],l)}}}function Kt(e){M(e,[[-.26,.02,-.78,.21],[.02,.21,-.4,.19],[.18,.19,-.03,.18],[.17,-.12,.21,.17],[.07,-.55,.29,.14],[-.4,-1.29,.26,.11],[-.58,-1.65,.19,.063],[-.71,-2.61,.16,.031]],7),M(e,[[.12,-.22,.19,.13],[.25,-.61,.16,.11],[.63,-1.12,.14,.067],[.49,-1.98,.17,.031]],6),M(e,[[.11,-.35,.31,.1],[-.39,-.78,.17,.075],[-.81,-1.08,.13,.028]],5),M(e,[[-.48,-1.47,.22,.08],[-.31,-1.68,.11,.046],[-.38,-2.25,.09,.023]],5),M(e,[[-.13,.23,-.37,.18],[-.29,.15,-.05,.17],[-.52,-.13,.23,.11],[-.79,-.56,.13,.09],[-1.14,-.99,.18,.033]],7),J(e,-.2,.15,-.26,.57,.31,.84),J(e,.43,.09,-.14,.46,.22,.83),j(e,.59,-.24,.41)}var qt={oak:(e,t)=>{t.seam=Pt(e)},cypress:(e,t)=>{t.seam=Ft(e)},rubble:Bt,coping:Vt,talus:zt,scree:Ht,sorrel:Ut,ivy:Gt,roots:Kt,skerry:It,spire:Lt,reef:Rt,bloom:Wt,chip:e=>N(e,0,0,.44,.46,.38),parasol:(e,t)=>{t.stump=wt(e,`parasol`)},parasolYoung:(e,t)=>{t.stump=wt(e,`parasolYoung`)},parasolPetals:(e,t)=>Tt(e,`parasol`,t),parasolYoungPetals:(e,t)=>Tt(e,`parasolYoung`,t),parasolLight:(e,t)=>Tt(e,`parasol`,t),parasolYoungLight:(e,t)=>Tt(e,`parasolYoung`,t),parasolFall:(e,t)=>At(e,t.sun),fern:Ot,pods:kt},Jt;function Yt(){return Jt||(Jt=new ce({depthPacking:v}),Jt.onBeforeCompile=e=>{e.vertexShader=`attribute float sunlit;varying float falls;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
falls=sunlit;`),e.fragmentShader=`varying float falls;
`+e.fragmentShader.replace(`#include <map_fragment>`,`if(falls>.5)discard;
#include <map_fragment>`)},Jt.customProgramCacheKey=()=>`stained shade`,Jt)}var Xt,Zt;function Qt(){return Xt||(Xt=new re({color:0xff7a92,transparent:!0,opacity:.36,depthWrite:!1,side:2}),Xt.onBeforeCompile=e=>{e.uniforms.sunWay={value:new k(...ve)},e.uniforms.fateClock=R,e.vertexShader=`uniform vec3 sunWay;attribute float sunlit;varying float falls,well;
`+rt+e.vertexShader.replace(`#include <project_vertex>`,`
      falls=sunlit;well=fateWell();
      // A hand over the turf, so that the grass coat doesn't swallow it.
      vec4 spot=instanceMatrix*vec4(transformed,1.);
      float ground=instanceMatrix[3].y+.32;
      spot.xyz-=sunWay*(spot.y-ground)/sunWay.y;
      vec4 mvPosition=modelViewMatrix*spot;
      gl_Position=projectionMatrix*mvPosition;`),e.fragmentShader=`varying float falls,well;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`diffuseColor.a*=well*smoothstep(.38,.62,falls)*step(falls,1.5);
#include <opaque_fragment>`)},Xt.customProgramCacheKey=()=>`light through petals`,Xt)}function $t(){return Zt||(Zt=new te({vertexColors:!0,side:2}),Zt.onBeforeCompile=e=>{Object.assign(e.uniforms,{leafClock:Re.clock,fateClock:R}),e.vertexShader=`uniform float leafClock;attribute float sunlit;
`+rt+e.vertexShader.replace(`#include <begin_vertex>`,`
      float own=fract(sin(dot(instanceMatrix[3].xz,vec2(12.99,78.23))+sunlit*91.7)*43758.5);
      float hour=fract(leafClock/(13.+7.*own)+own+sunlit),turn=leafClock*(.9+own)+40.*own;
      float c=cos(turn),s=sin(turn),way=6.2832*fract(own*7.3);
      vec3 transformed=position*fateWell()*smoothstep(0.,.06,hour)*(1.-smoothstep(.95,1.,hour));
      transformed.xy=mat2(c,s,-s,c)*transformed.xy;
      transformed.yz=mat2(s,c,-c,s)*transformed.yz;
      transformed+=vec3(2.1*cos(way)-3.4*hour+.5*sin(turn*.7),3.7*(1.-hour)+.12,2.1*sin(way)+1.1*hour+.4*cos(turn*.6));`)},Zt.customProgramCacheKey=()=>`falling petals`,Zt)}function en(e,t){let n=e.getAttribute(`normal`),r=new k,i=new k;for(let[e,a]of t)r.fromBufferAttribute(n,e).add(i.fromBufferAttribute(n,a)).normalize(),n.setXYZ(e,r.x,r.y,r.z),n.setXYZ(a,r.x,r.y,r.z)}function tn(e,t){let n=e.getAttribute(`position`),r=new k,i=new k,a=[];for(let e=0;e<24;e++)for(let o=t;o<n.count;o++)r.fromBufferAttribute(n,e).distanceToSquared(i.fromBufferAttribute(n,o))<=1e-10&&a.push([e,o]);return a}var nn=new Set([`oak`,`cypress`,`sorrel`,`bloom`,`parasol`,`parasolYoung`,`parasolPetals`,`parasolYoungPetals`,`fern`,`pods`]);function rn(e){let t=new Be(e===`rubble`||e===`coping`),n={alpha:[],sun:[],petal:[]};t.sway=nn.has(e),qt[e](t,n);let r=t.finish(`Fused Shelves / `+e),{geometry:i}=r;if(n.sun.length&&i.setAttribute(`sunlit`,new g(n.sun,1)),n.petal.length&&i.setAttribute(`petal`,new g(n.petal,4)),n.stump!==void 0){let e=i.getAttribute(`position`).count;i.setAttribute(`limb`,new g(Array.from({length:e},(e,t)=>Number(t<n.stump)),1)),en(i,tn(i,n.stump))}let{tags:a}=t;if(a.length&&(i.setAttribute(`limb`,new g(a.filter((e,t)=>t%5==0),1)),i.setAttribute(`clump`,new g(a.filter((e,t)=>t%5>0),4))),n.seam&&en(i,n.seam),e===`parasolFall`)r.material=$t();else if(e.endsWith(`Light`))r.material=Qt();else if(n.alpha.length){let e=i.getAttribute(`color`),t=new Float32Array(n.alpha.length*4);for(let r=0;r<n.alpha.length;r++)t.set([e.getX(r),e.getY(r),e.getZ(r),n.alpha[r]],r*4);i.setAttribute(`color`,new f(t,4)),i.getAttribute(`uv`).array.fill(.5),r.customDepthMaterial=Yt(),Object.assign(r.material,{transparent:!0,depthWrite:!1,shadowSide:2,roughness:.55})}return e.startsWith(`parasol`)&&(i.boundingBox=new p(new k(-1.5,-.2,-1.5),new k(1.5,4.9,1.5))),r}var an=(e,t)=>{e.customDepthMaterial&&(e.userData.shadeRests={shade:e.customDepthMaterial,rests:t})},on=45,sn=2880,cn=30,ln=120,un=8,dn=1/8,fn=20,pn=60,mn=34,hn=e=>{let{geometry:{index:t,attributes:n,drawRange:r},count:i=1}=e;return Math.min((t??n.position).count,r.count)/3*i},gn=de.prototype,_n=e=>e?e instanceof ie?e.data.version:e.version:-1,vn=class{on=!0;copies=!1;made={pictures:0,used:0,kept:0};renderer;draw;records=new WeakMap;now=new Float64Array(mn);frame=0;still=[];rest=[];held=[];lamp=new b;sheet;lay;maps={wide:null,exact:null};box=new Float64Array(10);boxNow=new Float64Array(10);boxSince=0;from=new k;exact=!1;aimed=new k;restsSince=0;valid=!1;madeAt=-1/0;costs=0;waited=0;primed=!1;at=new k;aim=new k;way=new k;right=new k;up=new k;constructor(e,t){this.renderer=e,this.draw=t,this.lay=new le({name:`Shadows that stand still`,glslVersion:m,uniforms:{kept:{value:null},corner:{value:new ne},deep:{value:new ne(1,0)}},vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
        uniform highp sampler2D kept;
        uniform vec2 corner,deep;
        void main(){
          float d=texelFetch(kept,ivec2(gl_FragCoord.xy)+ivec2(corner),0).r;
          if(d>=1.)discard;
          gl_FragDepth=d*deep.x+deep.y;
        }`,colorWrite:!1,blending:0});let n=new O;n.setAttribute(`position`,new f(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.sheet=new S(n,new re({side:2})),this.sheet.name=`Shadows that stand still`,this.sheet.customDepthMaterial=this.lay,this.sheet.castShadow=!0,this.sheet.frustumCulled=!1,this.sheet.onBeforeShadow=()=>this.copy()}copy(){let{renderer:e}=this,t=e.getRenderTarget(),n=this.exact&&this.copies&&!!t?.depthTexture&&!!this.maps.exact?.depthTexture;this.sheet.geometry.setDrawRange(0,n?0:3),n&&(e.copyTextureToTexture(this.maps.exact.depthTexture,t.depthTexture),e.setRenderTarget(t))}render(e,t,n){let{renderer:r}=this,{shadowMap:i}=r;if(!this.on||!i.enabled||!i.autoUpdate&&!i.needsUpdate){this.draw(e,t,n);return}this.frame++;let[a]=e;if(e.length!==1||!a.isDirectionalLight||!this.look(a,n)){this.valid=!1,this.draw(e,t,n);return}if(this.sort(t.children),this.frame-this.boxSince<un){if(this.valid=!1,this.draw(e,t,n),this.primed)return;this.primed=this.exact=!0,this.keep([],a,t,n),this.place(a),this.only([this.sheet,...t.children],e,t,n),this.valid=!1;return}let o=this.frame-this.restsSince>=fn;(!this.valid||!this.place(a)||o&&!this.exact)&&(this.exact=o,this.keep(this.still,a,t,n),this.sort(t.children),this.place(a)),this.made.kept?(this.only(this.rest,e,t,n),this.made.used++):this.draw(e,t,n)}look(e,t){let{box:n,boxNow:r,renderer:i}=this,{camera:a,mapSize:o}=e.shadow;this.at.setFromMatrixPosition(e.matrixWorld),this.aim.setFromMatrixPosition(e.target.matrixWorld),this.aimed.equals(this.aim)||(this.aimed.copy(this.aim),this.restsSince=this.frame),this.way.subVectors(this.at,this.aim);let s=this.way.length();if(!(s>0)||a.left!==-a.right||a.bottom!==-a.top||a.right!==a.top||o.x!==o.y)return!1;this.way.divideScalar(s),this.right.crossVectors(de.DEFAULT_UP,this.way).normalize(),this.up.crossVectors(this.way,this.right),r[0]=a.right,r[1]=a.near,r[2]=a.far,r[3]=o.x,r[4]=Math.round(s*1e6),r[5]=Math.round(this.way.x*1e9),r[6]=Math.round(this.way.y*1e9),r[7]=Math.round(this.way.z*1e9),r[8]=t.layers.mask,r[9]=a.layers.mask;for(let e=0;e<r.length;e++)if(n[e]!==r[e]){n.set(r),this.boxSince=this.frame,this.valid=!1;break}return this.room(o.x)<=i.capabilities.maxTextureSize&&!i.state.buffers.depth.getReversed()}room(e){return e+2*Math.ceil(e*dn)}sort(e){let{still:t,rest:n,frame:r}=this,i=0,a=1,o=0,s=!1;n[0]=this.sheet;for(let c=0;c<e.length;c++){let l=e[c],u=l.castShadow;if(!l.visible||!u&&!l.children.length)continue;let d=u?this.ask(l):null;if(d&&r-d.since>=d.settles){if(t[i++]=l,d.kept){o++;continue}s=!0,this.waited+=hn(l)}n[a++]=l}t.length=i,n.length=a,(o!==this.made.kept||s&&(this.waited>=this.costs||r-this.madeAt>=ln))&&(this.valid=!1)}ask(e){let t=e,n=t.geometry,r=t.material,i=e.customDepthMaterial;if(!t.isMesh||t.isBatchedMesh||t.isSkinnedMesh||Array.isArray(r)||e.children.length||t.morphTargetInfluences||t.morphTexture||n.isInstancedBufferGeometry||r.displacementMap||r.clippingPlanes?.length||e.onBeforeShadow!==gn.onBeforeShadow||e.onAfterShadow!==gn.onAfterShadow)return null;if(i){let t=e.userData.shadeRests;if(t?.shade!==i||!t.rests()){let t=this.records.get(e);return t&&this.stirs(t,!1),null}}let{now:a}=this,o=e.matrixWorld.elements,s=n.attributes.position,c=t.instanceMatrix??null;for(let e=0;e<16;e++)a[e]=o[e];a[16]=n.id,a[17]=_n(s),a[18]=_n(n.index),a[19]=n.drawRange.start,a[20]=n.drawRange.count,a[21]=c?c.version:-1,a[22]=t.count??1,a[23]=r.id,a[24]=r.side,a[25]=r.shadowSide??-1,a[26]=r.alphaTest,a[27]=+r.alphaToCoverage+2*r.visible+4*!!r.wireframe,a[28]=r.map?r.map.id:-1,a[29]=r.map?r.map.version:-1,a[30]=r.alphaMap?r.alphaMap.id:-1,a[31]=r.alphaMap?r.alphaMap.version:-1,a[32]=e.layers.mask;let l=-1;if(i){l=i.id*1e6;for(let e in n.attributes)l+=_n(n.attributes[e])}a[33]=l;let u=this.records.get(e);u||this.records.set(e,u={facts:new Float64Array(mn).fill(NaN),corners:null,order:null,places:null,since:0,met:0,settles:on,kept:!1});let{facts:d}=u,f=u.met>=this.frame-1&&u.corners===s&&u.order===n.index&&u.places===c;for(let e=0;f&&e<mn;e++)f=d[e]===a[e];return u.met=this.frame,f||(d.set(a),u.corners=s,u.order=n.index,u.places=c,i&&(u.settles=this.frame-u.since>cn?0:on),this.stirs(u,!i)),u}stirs(e,t=!0){e.kept&&t&&(e.settles=Math.min(sn,2*e.settles)),e.kept=!1,e.since=this.frame}keep(e,t,n,r){let{lamp:i,box:a}=this,[o,s,c,l]=a,u=this.room(l),d=i.shadow,f=d.camera,{exact:p}=this,m=p?l:u,h=p?`exact`:`wide`,g=this.maps[h];if(g?.width!==m){g?.depthTexture?.dispose(),g?.dispose();let e=new C(m,m,_);e.name=`Shadows that stand still`,g=this.maps[h]=new w(m,m,{format:pe,depthTexture:e,minFilter:x,magFilter:x})}this.lay.uniforms.kept.value=g.depthTexture,d.map=g,d.mapSize.setScalar(m),f.right=f.top=p?o:o*u/l,f.left=f.bottom=-f.right,f.near=s,f.far=p?c:c+120,f.layers.mask=t.shadow.camera.layers.mask,f.updateProjectionMatrix(),i.position.copy(this.at),p||i.position.addScaledVector(this.way,pn),i.target.position.copy(this.aim),i.updateMatrixWorld(),i.target.updateMatrixWorld(),this.from.copy(this.aim),this.only(e,[i],n,r);for(let e of this.held)e.met!==this.frame&&this.stirs(e),e.kept=!1;this.held.length=0,this.costs=this.waited=0;for(let t of e){let e=this.records.get(t);e.kept=!0,this.held.push(e),this.costs+=hn(t)}this.made.kept=e.length,this.made.pictures++,this.madeAt=this.frame,this.valid=!0}place(e){if(this.exact)return this.lay.uniforms.corner.value.set(0,0),this.lay.uniforms.deep.value.set(1,0),this.aim.equals(this.from);let{aim:t,from:n,lay:r,box:[i,a,o,s]}=this,c=2*i/s,l=(this.room(s)-s)/2,u=((t.x-n.x)*this.right.x+(t.y-n.y)*this.right.y+(t.z-n.z)*this.right.z)/c,d=((t.x-n.x)*this.up.x+(t.y-n.y)*this.up.y+(t.z-n.z)*this.up.z)/c,f=Math.round(u),p=Math.round(d);if(Math.abs(u-f)>.01||Math.abs(d-p)>.01||Math.abs(f)>l||Math.abs(p)>l)return!1;r.uniforms.corner.value.set(l+f,l+p);let m=(t.x-n.x)*this.way.x+(t.y-n.y)*this.way.y+(t.z-n.z)*this.way.z,h=e.shadow.camera.far-a;return r.uniforms.deep.value.set((o+120-a)/h,(m-pn)/h),!0}only(e,t,n,r){let i=n.children,{shadowMap:a}=this.renderer;n.children=e,a.needsUpdate=!0;try{this.draw(t,n,r)}finally{n.children=i}}},yn=5,bn=1.5,xn=25,Sn=new WeakMap,Cn=new WeakSet,wn=e=>{Cn.add(e)};function Tn(e,t){if(Cn.has(e))return!0;let n=Sn.get(e);return!!n&&n.alone!==(n.seen.eye===t)}var En=new Set;function Dn(e,t,n,r){let i=be(`scenery`)>3?-1:Te(`scenery`);for(let a of En)a.under(e)&&a.see(t,n,i,r)}function On(e){let t=new Pn(e);return En.add(t),t.mesh}var kn=new h,An=new D,jn=new k,Mn=new k,Nn=new T,Pn=class{mesh;eye=null;all;told;shapes;from=new k(NaN);look=new Float64Array(xn);version=-1;size=0;nearest=1/0;list=new Int32Array;constructor(e){this.all=e;let t=new O,n=e.instanceMatrix.count,r=[];for(let[i,a]of Object.entries(e.geometry.attributes)){if(!(a instanceof E)){t.setAttribute(i,a);continue}let e=new E(new Float32Array(a.itemSize*n),a.itemSize);r.push({from:a,to:e}),t.setAttribute(i,e)}t.index=e.geometry.index,this.told=r,this.shapes=new Oe(t);let i=this.mesh=new se(t,e.material,n);i.count=0,i.name=e.name,i.boundingSphere=e.boundingSphere??(e.computeBoundingSphere(),e.boundingSphere),i.receiveShadow=e.receiveShadow,i.renderOrder=e.renderOrder,i.frustumCulled=!1,i.raycast=()=>{},Sn.set(e,{seen:this,alone:!1}),Sn.set(i,{seen:this,alone:!0})}under(e){let t=this.all;for(;t&&t!==e;)t=t.parent;return!!t}see(e,t,n,r){let{all:i,mesh:a}=this;this.eye=n<0?null:e,n<0||(this.stale(e)&&this.gather(e),a.visible=i.visible,a.layers.mask=i.layers.mask,a.material=i.material,a.count&&(a.geometry=this.shapes.at(De(e.projectionMatrix.elements,Math.max(0,this.nearest-yn),t,n),this.size,r)))}stale(e){let{all:t,look:n}=this,r=e.matrixWorld.elements,i=e.projectionMatrix.elements,a=t.instanceMatrix.version+t.count,o=!0;for(let{from:e}of this.told)a+=e.version;for(let e=0;e<xn;e++){let t=e<9?r[e+Math.floor(e/3)]:i[e-9];Math.abs(n[e]-t)>1e-9&&(n[e]=t,o=!1)}return jn.setFromMatrixPosition(e.matrixWorld),o&&a===this.version&&jn.distanceToSquared(this.from)<=25?!1:(this.version=a,this.from.copy(jn),!0)}gather(e){let{all:t,mesh:n,told:r}=this,{matrixWorld:i}=t,a=t.instanceMatrix.array,o=Ee(i.elements),{center:s,radius:c}=t.geometry.boundingSphere??(t.geometry.computeBoundingSphere(),t.geometry.boundingSphere),l=s.length()+c+(r.length?bn:0);kn.setFromProjectionMatrix(An.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem,e.reversedDepth),this.list.length<t.count&&(this.list=new Int32Array(n.instanceMatrix.count));let u=0;this.size=0,this.nearest=1/0;for(let e=0;e<t.count;e++){let t=Ee(a,16*e)*o;Mn.set(a[16*e+12],a[16*e+13],a[16*e+14]).applyMatrix4(i),Nn.set(Mn,l*t+yn),this.size=Math.max(this.size,t),kn.intersectsSphere(Nn)&&(this.nearest=Math.min(this.nearest,jn.distanceTo(Mn)-l*t),this.list[u++]=e)}let d=(e,t)=>{let{itemSize:n}=e,r=e.array,i=t.array,a=!1;for(let e=0;e<u;e++)for(let t=0,o=n*this.list[e],s=n*e;t<n;t++,o++,s++)i[s]!==r[o]&&(i[s]=r[o],a=!0);a&&(t.clearUpdateRanges(),t.addUpdateRange(0,n*u),t.needsUpdate=!0)};d(t.instanceMatrix,n.instanceMatrix);for(let{from:e,to:t}of r)d(e,t);n.count=u}},Fn=class{group=new oe;meshes;all;constructor(e){this.all=e;let t=t=>{let n=new O,{geometry:r}=e;for(let[e,t]of Object.entries(r.attributes))n.setAttribute(e,t instanceof E?new E(new Float32Array(t.array.length),t.itemSize):t);n.index=r.index;let i=new se(n,e.material,e.instanceMatrix.count);return i.name=`${e.name}, shadows of ${t}`,i.customDepthMaterial=e.customDepthMaterial,i.boundingSphere=e.boundingSphere,i.raycast=()=>{},wn(i),this.group.add(i),i};this.meshes=[t(`those that stand`),t(`those that move`)],an(this.meshes[0],()=>!0)}set cast(e){for(let t of this.meshes)t.castShadow=e}part(e){let{all:t,meshes:n}=this,{array:r}=t.instanceMatrix,i=[0,0],a=Object.entries(t.geometry.attributes).filter(e=>e[1]instanceof E);for(let o=0;o<t.count;o++){let t=+!!e(o),{geometry:s,instanceMatrix:c}=n[t],l=i[t]++;for(let e=0;e<16;e++)c.array[16*l+e]=r[16*o+e];for(let[e,{array:t,itemSize:n}]of a){let r=s.attributes[e];for(let e=0;e<n;e++)r.array[n*l+e]=t[n*o+e]}}n.forEach((e,t)=>{if(e.count=i[t],e.visible=i[t]>0,i[t])for(let n of[e.instanceMatrix,...a.map(([t])=>e.geometry.attributes[t])])n.clearUpdateRanges(),n.addUpdateRange(0,n.itemSize*i[t]),n.needsUpdate=!0})}},In=1/Math.tan(44*Math.PI/180),Ln={land:14,ways:2},Rn={land:55,ways:2},zn={land:24,ways:2},Bn={land:32,ways:2},Vn={Base:9,Lake:7,Meteor:6,Village:7,Camp:6,Vent:3,Door:5,Crystals:2.5},Hn=7,Un={parasol:[[-5.7,-.8,.8],[-5.2,-1.5,1.3],[-4.8,-1.9,2.1],[-4.4,-2.3,2.5],[-3.1,-2,2.2],[-2.75,-.8,1],[-2.3,-.35,.6],[-.8,-.9,.8],[.9,0,0]],parasolYoung:[[-5.4,-.8,.7],[-5,-1.5,1.4],[-4.5,-2.1,1.8],[-4,-2.3,1.9],[-2.75,-1.6,1.8],[-2.45,-.4,1.3],[-2.1,-.35,.15],[-.6,-.75,.6],[.8,0,0]],oak:[[-4.5,-1.4,1.6],[-3.5,-2,2],[-2.2,-2.4,2.4],[-.8,-.6,.5],[.5,0,0]],cypress:[[-3.6,-.2,.2],[-2.6,-.4,.3],[-1.6,-.6,.5],[.1,0,0]]},Wn=e=>Object.hasOwn(Un,e);function Gn(e){let t=e.sculpt.voxels,{cols:n,rows:r}=s(t),a=i(t),o=n*r,d=new Float64Array(o).fill(NaN),f=(e,t)=>{if(e<0||t<0||e>=n||t>=r)return-1;let i=e+t*n;return Number.isNaN(d[i])?d[i]=a(e+.5,t+.5):d[i]},p=e.pins.map(({kind:e,at:[t,n]})=>[t,n,Vn[e]??6]);for(let[t,n]of[[Se(e.name),`Village`],[xe(e.name),`Camp`],[Ie(e.name),`Vent`]])for(let e of t)p.push([e.x/2,e.z/2,Vn[n]]);for(let t of e.crystalVeins??[])for(let e of u(t))p.push([e.x+.5+e.dx,e.z+.5+e.dz,Vn.Crystals]);if(Pe(t))for(let e of Me)for(let t of[0,ke(e)])p.push([...Ne(e,t,0),Vn.Door]);let m=new Int8Array(o).fill(-1),h=(e,t,n,r)=>{let i=0,a=f(e,t);for(;i<=Hn;i++){let o=f(e+(i+1)*n,t+(i+1)*r);if(o<=0||Math.abs(o-a)>1.05)break;a=o}return i},g=(e,t,n,r)=>1+h(e,t,n,r)+h(e,t,-n,-r);function _(e,n){let r=f(e,n);if(r<=0)return 0;for(let t=1;t<16;t++)if(f(e,n+t)-r>t/In+.3)return 0;if(p.some(([t,r,i])=>Math.hypot(e+.5-t,n+.5-r)<i))return 3;let i=l(t,e,n);if(i.shape===`ramp`||c(i,`cap`)===`clay`)return 2;if(r<1.5)return 1;let[a,o]=[g(e,n,1,0),g(e,n,0,1)];return Math.min(a,o)<=Hn&&Math.max(a,o)>14?2:1}let v=(e,t)=>{let r=e+t*n;return m[r]<0?m[r]=_(e,t):m[r]};function y(e){let t=new Set,i={land:0,ways:0,places:0};for(let{shape:a,x:o,y:s,z:c,size:l}of e){let e=Un[a],u=c-s*In,d=2.6*l;for(let a=Math.max(0,Math.floor(o-d));a<=Math.min(n-1,o+d);a++)for(let d=Math.min(r-1,Math.floor(c+.9*l));d>=Math.max(0,c-6*l-s*In);d--){let r=f(a,d);if(r<=0||t.has(a+d*n))continue;let s=(d+.5-r*In-u)/l,c=(a+.5-o)/l,p=e.length-1;for(;p>=0&&e[p][0]>s;)p--;if(p<0||c<e[p][1]||c>e[p][2])continue;let m=v(a,d);m&&(t.add(a+d*n),i.land++,m===2&&i.ways++,m===3&&i.places++)}}return i}return{hides:y,open:(e,t=Ln)=>{let n=y(e);return n.ways<=t.ways&&n.land<=t.land&&n.places===0&&y(e.map(e=>({...e,size:1.1*e.size}))).places===0},worth:v}}var{cos:X,sin:Z,hypot:Kn,min:qn,fround:Jn,PI:Q}=Math,Yn={oak:[`tree`,.69],cypress:[`tree`,.29],rubble:[`rock`,.46],coping:[`rock`,.63],scree:[`rock`,.41],sorrel:[`bush`,.59],bloom:[`bush`,1],talus:[`rock`,.44],chip:[`bush`,.29],parasol:[`tree`,.42],parasolYoung:[`tree`,.34],fern:[`bush`,.72],pods:[`bush`,.6]},Xn,Zn,Qn=/^(parasol|oak|cypress|sorrel|bloom|fern|pods|ivy|roots)/,$n=/^(parasol|oak|cypress)/,er=/^(rubble|coping|talus)/,tr=/(Light|Fall)$/,nr=/^(parasol|oak|cypress|rubble|coping|talus)/,rr=he?`wood`:`crowns`,ir,ar;function or(e,t){return me&&tt(e,t),e}var sr=8;function cr(e,t,n){let r=new oe,i=new oe;i.name=`Those in view`;let a=new Map;for(let t of e)a.has(t.shape)||a.set(t.shape,[]),a.get(t.shape).push(t);let o=Array.from(a,([e,t])=>{let a=rn(e),o=tr.test(e),s=e.endsWith(`Petals`),c=a.material;s?c=Zn??=or(c,`petals`):o||(c=Xn??=or(c,rr)),s&&t.sort((e,t)=>e.z-t.z);let l=new se(a.geometry,c,t.length);a.customDepthMaterial&&(l.customDepthMaterial=a.customDepthMaterial);let u=!o&&!s&&($n.test(e)||er.test(e)),d=!!n&&(u||Qn.test(e));d&&(a.geometry.setAttribute(`fate`,new E(new Float32Array(3*t.length),3)),o||(l.customDepthMaterial=s?ar??=nt(`petals`,a.customDepthMaterial):ir??=nt(rr))),an(l,()=>!0),l.castShadow=!o,l.receiveShadow=!o&&!s,l.name=a.name,l.raycast=()=>{};let f=t.map(({x:t,y:r,z:i,yaw:o,size:s},c)=>{let f=new D().makeRotationY(o).scale(new k(s,s,s)).setPosition(t,r,i);l.setMatrixAt(c,f);let p=Yn[e],m=p?2*s*p[1]:0,h=p&&(m>.54||p[0]===`tree`)?{id:e+c,kind:p[0],at:[t,i],lift:0,yaw:o*180/Q,scale:m}:void 0;return{matrix:f,box:a.geometry.boundingBox.clone().applyMatrix4(f),visible:!0,free:!0,prop:h,fate:d?n.add({x:t,y:r,z:i,size:s,yaw:o,tree:u||$n.test(e)}):void 0,lasts:u}});return l.computeBoundingSphere(),r.add(l),i.add(On(l)),{shape:e,mesh:l,instances:f,casts:!o,shades:void 0,parts:1/0}});r.add(i);let s=e=>{for(let t of o)tr.test(t.shape)||(t.casts=e>1||nr.test(t.shape),c(t))};function c(e){let{mesh:t,instances:n,casts:i}=e,a=n.filter(e=>e.visible),o=R.value;if(e.parts=1/0,i)for(let{fate:t}of a)t&&at(t)>o&&(e.parts=qn(e.parts,at(t)));!e.shades&&e.parts<1/0&&r.add((e.shades=new Fn(t)).group),t.castShadow=i&&!e.shades,e.shades&&(e.shades.cast=i,i&&e.shades.part(e=>at(a[e].fate)>o))}s(be(`scenery`)),ye(`scenery`,s);let l=[];function u(e=!1){if(!t)return;l.length=0;let n=[];for(let{instances:e}of o)for(let{visible:t,prop:r}of e)t&&r&&n.push(r);t(n,e?l:void 0)}u();function d(e,t=!0){let{mesh:n,instances:r}=e,i=n.geometry.getAttribute(`fate`),a=0,o=!1;for(let{matrix:e,visible:s,fate:c}of r)if(s){if(c){let e=i.array;(e[3*a]!==Jn(c.since)||e[3*a+1]!==Jn(c.way)||e[3*a+2]!==c.kind)&&(i.setXYZ(a,c.since,c.way,c.kind),o=!0)}t&&n.setMatrixAt(a,e),a++}n.count=a,t&&(n.instanceMatrix.needsUpdate=!0),o&&(i.needsUpdate=!0),(o||t&&e.shades)&&c(e)}let f=[],p=(e,{min:t,max:n})=>{for(let r=0;r<e.length;r+=2)if(e[r]>t.x-.57&&e[r]<n.x+.57&&e[r+1]>t.z-.57&&e[r+1]<n.z+.57)return!0;return!1},m=(e,t)=>{let n=new Set,r=[];for(let e=0;e<t.length;e+=2)n.add(t[e]+`,`+t[e+1]);for(let t=0;t<e.length;t+=2)n.has(e[t]+`,`+e[t+1])||r.push(e[t],e[t+1]);return r};function h(e){let t=0,n=!0,r=[];for(let i of e){if(i.motion?.phase===`jump`)continue;let e=i.x/2,a=i.z/2;n&&=f[t]===e&&f[t+1]===a,r[t++]=e,r[t++]=a}if(n&&f.length===t)return;let i=m(r,f),a=m(f,r);if(f=r,!i.length&&!a.length)return;let s=!1;for(let e of o){let t=!1;for(let n of e.instances){let e=n.free?!p(i,n.box):p(a,n.box)&&!p(r,n.box);n.free!==e&&(n.free=e,t=g(n)||t)}t&&(d(e),s=!0)}s&&u()}let g=e=>{let t=e.free&&!(e.fate?.gone&&!e.lasts);return e.visible!==t&&(e.visible=t,!0)},_=NaN;function v(e,t,r,i=!1){if(n){if(n.update(e,t,r,i))for(let t of o){if(!t.instances[0].fate)continue;let n=!1;for(let e of t.instances)n=g(e)||n;n&&Number.isNaN(_)&&(_=e+sr),d(t,n)}for(let e of o)R.value>=e.parts&&c(e);e>=_?(_=NaN,u(!0)):l.shift()?.()}}return Object.assign(r,{updateDressing:h,updateGoo:n&&v})}var lr=n(2),ur=n=>t?[n[0],n[1]*e,n[2]*e,n[3]*lr,n[4]]:n,dr=(t,n,r)=>n<r*e&&t>38*e&&t<54*e,fr=[[`oak`,31.91,6.22,.72,-.86],[`sorrel`,32.88,6.22,.76,.68],[`coping`,35.24,4.88,1.07,-.17],[`rubble`,37.41,5.73,1.16,-.72],[`rubble`,38.02,6.88,.85,.14],[`coping`,60.52,8.12,.77,.39],[`coping`,32.42,17.16,.83,-.17],[`rubble`,30.91,17.46,.66,-.49],[`sorrel`,32.56,18.15,.93,1.2],[`scree`,35.23,19.31,.63,-.8],[`talus`,26.17,20.85,1.17,-.1],[`sorrel`,29.13,21.18,1.21,.3],[`scree`,27.91,21.5,1,-.6],[`scree`,23.97,25.07,.54,1.48],[`rubble`,25.18,34.55,.73,.14],[`sorrel`,24.44,35.08,.64,1.19],[`talus`,28.27,35.27,.56,.42],[`scree`,26.72,36.7,.72,1.1],[`sorrel`,24.55,36.58,.89,.47],[`scree`,31.9,37.94,.64,-.67],[`rubble`,30.12,37.58,.65,-.52],[`sorrel`,28.64,37.31,.57,2],[`scree`,14.42,18.37,.33,.7],[`sorrel`,22.42,17.58,.58,.84],[`sorrel`,14.18,19.61,.91,.7],[`scree`,21.44,19.64,.61,-.34],[`rubble`,49.44,24.22,.91,.29],[`sorrel`,50.64,24.14,.92,1.3],[`rubble`,52.42,31.65,.65,.21],[`scree`,54.61,31.26,.6,-.55],[`rubble`,59.74,18.35,.89,-.48],[`sorrel`,60.13,19.13,.65,-.9],[`scree`,58.68,21.22,.74,.51],[`cypress`,54.66,49.27,.69,-.9],[`cypress`,55.27,49.44,.45,.39],[`rubble`,30.32,45.26,.79,.37],[`sorrel`,28.81,45.03,.95,-.72],[`rubble`,35.18,49.36,.75,-.14],[`oak`,6.5,16.45,1.31,-.36],[`oak`,8.51,14.11,1.01,.3],[`oak`,10.5,13.53,.76,-.69],[`oak`,5.49,15.13,.74,-.09],[`oak`,10.95,17.22,.5,.85],[`cypress`,5.2,18.93,.64,.4],[`rubble`,9.2,16.99,1.05,.22],[`sorrel`,10.4,17.15,.88,2.2],[`oak`,21.79,19.58,.65,.58],[`coping`,24.32,19.75,1.04,-.06],[`rubble`,26.1,19.79,.73,.11],[`scree`,12.48,16.64,.84,-.04],[`sorrel`,13.86,17.14,.96,.88],[`talus`,13.11,17.32,.66,.01],[`cypress`,24.83,8.5,1.08,0],[`cypress`,23.57,8.48,.65,1.3],[`cypress`,24.45,6.9,.74,1],[`oak`,30.58,4.02,.65,-.11],[`coping`,32.43,3.69,1.31,-.24],[`rubble`,34.66,4.35,1,-.24],[`rubble`,37.59,5.39,1.13,-.51],[`rubble`,29.75,14.34,.98,.33],[`sorrel`,28.72,14.2,.92,-.15],[`oak`,31.52,21.11,.49,-.19],[`sorrel`,36.31,12.77,1.04,.74],[`cypress`,54.55,5.9,.89,3],[`sorrel`,54.52,7.65,.94,1.8],[`rubble`,56.78,10.84,1.08,.85],[`oak`,65.73,8.12,.89,-.96],[`oak`,67.94,9.48,1.37,.45],[`oak`,70.46,10.53,1.06,-.18],[`oak`,70.61,13.83,.83,.19],[`coping`,67,12.95,.9,.33],[`sorrel`,65.31,12.51,.81,1.67],[`oak`,64.58,7.57,.72,.08],[`oak`,68.1,16.83,.57,-.67],[`cypress`,73.51,17.15,1.04,1.9],[`cypress`,72.4,16.49,.65,-.7],[`oak`,73.77,19.15,.71,.54],[`rubble`,69.32,16.47,1.18,.47],[`sorrel`,68,17.66,1.3,.09],[`rubble`,59.72,26.43,.8,-.78],[`oak`,48.71,21.33,.55,.27],[`rubble`,48.44,32.24,.82,1.2],[`oak`,3.67,31.4,.73,.89],[`cypress`,4.54,30.87,.85,-.05],[`coping`,6.29,32.43,1.19,.59],[`cypress`,3.86,29.98,1.08,.75],[`oak`,4.07,29.13,.52,-.18],[`oak`,8.4,40.42,.56,.53],[`cypress`,10.3,41.69,.96,0],[`cypress`,11.37,42.16,.61,1.3],[`rubble`,9.53,42.39,.87,-.45],[`coping`,22.81,47.78,.99,-.67],[`rubble`,24.9,49.45,.94,-.35],[`rubble`,26.06,50.35,.64,-.34],[`sorrel`,27.2,50.02,.96,-.04],[`coping`,34.6,37.44,.93,.46],[`rubble`,46.59,40.8,1.13,.74],[`sorrel`,41.28,35.48,.57,.22],[`coping`,44.53,34.08,.68,.75],[`talus`,50.15,39.21,.89,1],[`sorrel`,51.12,38.87,.83,.88],[`cypress`,46.91,50.57,.87,1.16],[`cypress`,48.08,50.37,1.12,3],[`cypress`,47.38,51.49,.58,-1],[`rubble`,49.55,50.81,.95,-.13],[`cypress`,64.67,46.87,.85,1.26],[`cypress`,65.9,46.21,.63,-.8],[`rubble`,68.14,39.73,.82,.59],[`oak`,71.77,38.66,1.29,-.32],[`oak`,69.16,37.8,1.03,.81],[`oak`,74.32,39.76,.86,-.91],[`oak`,69.67,40.22,.55,.08],[`coping`,71.7,43.19,1.07,-.23],[`sorrel`,69.44,41.26,1.24,-.18],[`oak`,73.23,36.96,.74,.64]];function $(e,t,n){let r=Z(e*12.9898+t*78.233+n*42.62)*43758.5453;return r-Math.floor(r)}function pr(t){let n=t.sculpt.voxels,i=[],d=we[t.name],f=d?()=>!1:dr,p=Object.hasOwn(Ce,t.name),m=d?[...t.pins.map(e=>p?e.at:e.kind===`Lake`?[...e.at,15]:e.kind===`Meteor`?[...e.at,11,20]:e.at),...d.villages.map(e=>[e.x,e.z]),...d.camps.map(e=>[e.x,e.z]),...d.dam?d.stones.map(e=>Ne(e,ke(e),0)):[]]:[],h=(e,t)=>m.some(([n,r,i=9,a=13])=>Math.abs(e-n)<i&&t-r>-6&&t-r<a),g=d?.dam&&!p?d.stones.map(e=>Ne(e,ke(e),0)):[],_=(e,t)=>{if(!d?.dam||p)return!1;let r=0,i=0;for(let a=-4;a<=4;a+=2)for(let s=3;s<=11;s+=2){let u=l(n,e+a,t-s);i++,r+=Number((u.shape===`ramp`||c(u,`cap`)!==`turf`)&&o(n,e+a,t-s)>0)}return r>.25*i||g.some(([n,r])=>Math.abs(e-n)<11&&t-r>0&&t-r<30)},v=(e,t)=>o(n,e,t),y=(t.crystalVeins??[]).flatMap(e=>u(e).map(e=>[e.x+.5+e.dx*.71,e.z+.5+e.dz*.71])),b=(e,t,n)=>y.every(([r,i])=>Kn(e-r,t-i)>=n),x=(n,i,a)=>t.pins.every(({kind:t,at:[o,s]})=>{let c=t===`Base`?.08+r/2:t===`Lake`?2.42*e:t===`Meteor`?2.58:1.8;return Kn(n-o,i-s)>c+a});function S(e,t,r,i){for(let a=0;a<8;a++){let o=e+i*X(a*Q/4),s=t+i*Z(a*Q/4);if(v(o,s)!==r||l(n,o,s).shape===`ramp`)return!1}return!0}function C(e,t,r,i){let a=v(t,r),o=l(n,t,r);return a<=0||o.shape===`ramp`||c(o,`cap`)!==`turf`||!x(t,r,i)||!b(t,r,.78+i*(e===`oak`?1.9:1.55))?!1:S(t,r,a,i*(e===`oak`?.83:e===`coping`||e===`rubble`?1.34:e===`talus`||e===`scree`?1:.64))}function w(e,t,n,r,a){return C(e,t,n,r)?(i.push({shape:e,x:t,y:v(t,n),z:n,size:r,yaw:a}),!0):!1}let T=ge?Gn(t):void 0,E=e=>e.flatMap(e=>he?mr(e,()=>!1):[e]).flatMap(e=>Wn(e.shape)?[{...e,shape:e.shape}]:[]),D=e=>E(e.map(e=>({...e,y:v(e.x,e.z)}))),O=(e,t)=>!T||T.open(D(t),e),ee=(...e)=>O(Ln,e);for(let[e,t,n,r,i]of d?[]:fr.map(ur)){let a=e===`oak`||e===`cypress`;for(let o=0;o<34;o++){let s=o*2.4,c=.24*Math.sqrt(o),l=t+c*X(s),u=n+c*Z(s),d=!a||ee({shape:e,x:l,z:u,size:r,yaw:i});if(w(d?e:`sorrel`,l,u,d?r:.6*r,i)){if(a||e===`rubble`||e===`coping`){let e=e=>$(t,n,e);for(let t=1;t<7;t++){let n=e(2*t)*Q*1.65+.17,i=r*(.62+e(2*t+1)*.86),a=t<3?`sorrel`:t===3?`scree`:t<6?`bloom`:`chip`,o=r*(a===`sorrel`?.45:a===`scree`?.58:.16)*(.59+e(20+t));w(a,l+X(n)*i,u+Z(n)*i,o,n)}}break}}}if(_e){let{cols:e,rows:r}=s(n),a=i.filter(e=>e.shape===`oak`||e.shape===`cypress`).map(e=>[e.x,e.z]),o=(e,t,n,r)=>{let i=0;for(let a=0;a<12;a++)i+=Number(Math.abs(v(e+r*X(a*Q/6),t+r*Z(a*Q/6))-n)>1.5);return i},u=[];for(let t=0;t<5200;t++){let n=$(t,3,71)*e,i=$(t,5,72)*r,a=v(n,i);a>0&&!f(n,i,23)&&!h(n,i)&&o(n,i,a,3.4)&&!o(n,i,a,1.7)&&u.push([n,i])}let d=(e,t,n)=>a.some(([r,i])=>Kn(r-e,i-t)<n),p=(e,t,n)=>{for(let r=0;r<11;r++){let i=6.28*$(e,t,140+r),a=.55*Math.sqrt(r)*(.8+.4*$(e,t,155+r));w(r%3==2?`bloom`:`sorrel`,e+a*X(i),t+a*Z(i),r%3==2?.6:n*(.95+.4*$(e,t,170+r)),i)}a.push([e,t])},m=0;function g(e,t,n,r,i){let o=[],s=6.28*$(e,t,75);for(let a=0;a<n.length;a++){let c=n[a]*(.92+.16*$(e,t,100+a));for(let r=0;r<(a?7:1);r++){let l=s+a*2.4+r*.9,u=a?(n[0]+c)*(.95+.35*$(e,t,90+a)):0,d={shape:`oak`,x:e+u*X(l),z:t+u*Z(l),size:c,yaw:l};if(!(o.some(e=>Kn(e.x-d.x,e.z-d.z)<.75*(e.size+c))||h(d.x,d.z)||_(d.x,d.z)||!C(`oak`,d.x,d.z,c)||!O(i,[...o,d]))){o.push(d);break}}if(!o.length||o.length+n.length-a-1<r)return!1}for(let e of o)w(e.shape,e.x,e.z,e.size,e.yaw),a.push([e.x,e.z]);let c=2.2*n[0];for(let r=0;r<6+5*n[0];r++){let n=6.28*$(e,t,110+r),i=c*Math.sqrt($(e,t,130+r));w(r%3?`sorrel`:`bloom`,e+i*X(n),t+i*Z(n),r%3?.45+.4*$(e,t,150+r):.5,n)}return m+=T?T.hides(D(o)).land:0,!0}if(T){let i=[2.3,1.9,1.65,1.5,1.4,.9,.8,.7],a=[],o=0;for(let t=1;t<e;t+=2)for(let e=1;e<r;e+=2){v(t,e)>0&&(o+=4);let n=t+1.4*$(t,e,61),r=e+1.4*$(t,e,62);if(f(n,r,23)||h(n,r)||_(n,r)||!C(`oak`,n,r,i[0]))continue;let s=T.hides(D([{shape:`oak`,x:n,z:r,size:i[0],yaw:0}]));!s.places&&s.ways<=Rn.ways&&s.land<=.8*Rn.land&&a.push([n,r,s.land+10*$(t,e,63)])}let s=[];for(let[e,t]of a.sort((e,t)=>e[2]-t[2]))s.length<o/750&&s.every(([n,r])=>Kn(n-e,r-t)>17)&&g(e,t,i,4,Rn)&&s.push([e,t]);let p=(e,r)=>{if(t.pins.some(({kind:t,at:[n,i]})=>Kn(n-e,i-r)<(t===`Base`?22:12)))return!1;for(let t=-4;t<=4;t+=2)for(let i=-6;i<=2;i+=2){let a=l(n,e+t,r+i);if(v(e+t,r+i)>0&&(a.shape===`ramp`||c(a,`cap`)===`clay`))return!1}return!0},y=Array.from({length:2400},(t,n)=>[$(n,7,64)*e,$(n,11,65)*r]).filter(([e,t])=>v(e,t)>0&&!f(e,t,23)&&!h(e,t)&&p(e,t)),b=(e,t,n,r,...i)=>{let a=0;for(let[s,c]of e)a<n&&m<r*o&&!_(s,c)&&!d(s,c,t)&&i.some(([e,t,n])=>g(s,c,e,t,n))&&a++},x=[[1.45,1,.8,.7,.64],4,zn],S=[[1.05,.85,.75,.64,.64,.64],4,zn];b(u,10,o/400,1,[...x],[...S]),b(y,14,o/600,.05,[...x],[...S],[[.95,.75,.64,.64],3,Bn])}if(!T)for(let[e,t]of u){if(a.length>=150)break;if(d(e,t,8.5))continue;if(_(e,t)){p(e,t,1);continue}let n=$(e,t,73)<.42,r=n?`cypress`:`oak`,i=(n?1.75:1.5)+.75*$(e,t,74),o=[{shape:r,x:e,z:t,size:i,yaw:6.28*$(e,t,75)}];if(ee(...o)&&w(r,e,t,i,o[0].yaw)){a.push([e,t]);for(let a=0;a<(n?5:4);a++){let n=6.28*$(e,t,80+a),s=i*(.95+.8*$(e,t,90+a)),c={shape:a<3?r:`sorrel`,x:e+s*X(n),z:t+s*Z(n),size:i*(a<3?.38+.3*$(e,t,100+a):.5),yaw:n*2};a<3&&!ee(...o,c)||w(c.shape,c.x,c.z,c.size,c.yaw)&&a<3&&o.push(c)}for(let n=0;n<9;n++){let r=6.28*$(e,t,110+n),a=i*(.9+1.3*$(e,t,120+n));w(n%3?`bloom`:`sorrel`,e+a*X(r),t+a*Z(r),n%3?.5:.7,r)}}}if(T)for(let[e,t]of u)a.length<260&&!d(e,t,8.5)&&p(e,t,_(e,t)?1:.5)}a(n,()=>{},(e,t,r,a,o)=>{if(e[1]!==t[1]||r!==a||o.shape===`ramp`)return;let s=(e[0]+t[0])/2,u=(e[2]+t[2])/2,d=e[1],p=Math.atan2(t[2]-e[2],e[0]-t[0]),m=Z(p),h=X(p),g=e=>$(s,u,e),_=.5+.25*Z(.71*s+.42*u)+.25*X(.64*u-.26*s);if(!x(s,u,.76)||!b(s,u,1.27)||f(s,u,13))return;if(c(o,`cap`)===`turf`){if(d-r>2&&g(0)<.083+.18*_){let e=.69+.54*g(1),t=g(11)<.21?`roots`:`ivy`;v(s-m*.12,u-h*.12)===d&&i.push({shape:t,x:s-.06*m,y:d-.046,z:u-.06*h,size:e,yaw:p}),t===`roots`&&w(`sorrel`,s-.57*m,u-.57*h,.84*e,p)}g(2)<.079+.28*_&&(w(g(3)<.34?`scree`:g(3)<.57?`bloom`:`sorrel`,s-.62*m,u-.62*h,.28+.41*g(4),p),g(12)>.3&&w(`bloom`,s-.49*m+.42*h,u-.49*h-.42*m,.27+.17*g(13),p+2))}if(r<1||g(5)>.24+.63*_)return;let y=s+.26*m,S=u+.26*h;if(v(y,S)!==r||c(l(n,y,S),`cap`)!==`turf`)return;let C=(.61+.73*g(6))*(d-r<2?.61:1),T=g(7)<.49?`talus`:g(7)<.66?`scree`:`sorrel`;b(y,S,.96+C*1.38)&&[-1,0,1].every(e=>{let t=y+(.51*m+e*.73*h)*C,i=S+(.51*h-e*.73*m)*C;return v(t,i)===r&&l(n,t,i).shape!==`ramp`})&&i.push({shape:T,x:y,y:r,z:S,size:C,yaw:p+.43*(g(8)-.5)});for(let e=0;e<2+4*g(14);e++){let t=(g(15+e)-.5)*(1+1.65*C),n=.31+.49*g(20+e),r=g(27+e)<.38?`bloom`:g(27+e)<.81?`sorrel`:`scree`,i=(r===`bloom`?.31:.58)*(.49+.95*g(32+e));w(r,y+h*t+m*n,S-m*t+h*n,i,p+t)}});let te=Pe(n);if(te&&!d)for(let[e,t,n]of[[81.2,33.4,1.75],[78.9,35.2,.95],[83.6,36.2,.8]])ee({shape:`oak`,x:e,z:t,size:n,yaw:0})&&w(`oak`,e,t,n,0);if(te)for(let e of Me)for(let t=1;t<ke(e)/1.7;t++){let n=1.7*(t+.7*($(t,e.r,141)-.5)),r=$(t,e.to,142)<.5?-1:1;if(!($(t,e.from,143)<.4))for(let i=0;i<3;i++){let[a,o]=Ne(e,n+.8*($(t,i,144)-.5),r*(e.half+Ae+.5+.55*i*$(t,i,145)));w(i===0?`sorrel`:i===1?`bloom`:$(t,i,146)<.5?`scree`:`bloom`,a,o,i===0?.62:.42,6.28*$(t,i,147))}}let ne=he?i.flatMap(e=>mr(e,S)):i;return te?ne.filter(e=>!je(e.x,e.z,e.shape.startsWith(`parasol`)||e.shape===`rubble`||e.shape===`coping`||e.shape===`talus`?.55*e.size:.1)):ne}function mr(e,t){let{shape:n,x:r,y:i,z:a,size:o}=e;if(n===`sorrel`)return $(r,a,131)<.3?[]:[{...e,shape:`fern`,size:o*(1.5+.7*$(r,a,132))}];if(n===`bloom`)return $(r,a,131)<.25?[]:[{...e,shape:`pods`,size:o*1.7}];if(n!==`oak`&&n!==`cypress`)return[e];let s=n===`oak`&&o>1.3,c={...e,shape:s?`parasol`:`parasolYoung`,size:s?o*(.94+.16*$(r,a,130)):Math.max(.8,o*1.25),yaw:1.1*($(r,a,133)-.5)},l=[c,{...c,shape:s?`parasolPetals`:`parasolYoungPetals`}],u=3.7*c.size/ve[1],d=r-u*ve[0],f=a-u*ve[2];return t(d,f,i,1.6*c.size)&&t(d,f,i,.8*c.size)&&l.push({...c,shape:s?`parasolLight`:`parasolYoungLight`}),s&&l.push({...c,shape:`parasolFall`}),l}function hr(e,t){let n=cr(pr(e),t,me?new ot(2):void 0);return n.name=`Fused Shelves / groves and fallen masonry`,n}var gr=(e,t)=>cr(he?e.flatMap(e=>mr(e,t)):e),_r=[[`skerry`,.8,-17.7,1.62,-.34],[`reef`,-1.7,-18.1,.92,.4],[`reef`,-3.2,-14.8,.61,.6],[`reef`,9.43,-20.2,1.48,.24],[`reef`,8.19,-19.8,.66,.09],[`spire`,83.81,-10.18,1.56,.58],[`reef`,82.94,-9.11,1.07,.25],[`reef`,85.11,-9.46,.86,-.44],[`skerry`,76.98,-19.91,.86,-.17],[`reef`,79.57,-19.2,.68,.31],[`reef`,-.84,12.9,.62,-.53],[`reef`,82.11,16.1,.81,1.27],[`reef`,.86,23.91,.8,.25],[`reef`,-.21,24.14,.45,.82],[`reef`,77.56,34.56,.9,.37],[`reef`,79.2,34.64,.51,1.15],[`spire`,6.33,48.5,1.32,-.35],[`reef`,5.71,49.06,1.2,.46],[`spire`,8.84,49.03,.7,.38],[`reef`,13.62,52.86,1.12,-.14],[`reef`,12.24,52.44,.7,-.05],[`skerry`,72.67,51.37,1.11,.4],[`reef`,71.09,52.38,.62,.43],[`spire`,68.73,53.82,.68,.56],[`reef`,62.19,52.64,.72,.49],[`reef`,40.32,55.31,.71,-.1]];function vr(e,t=()=>!0){let n=[];function r(r,i,a,s,c){let l=s*(r===`skerry`?1.83:.87);if(t(i,a,l)){for(let t=0;t<9;t++){let n=t*Q/4,r=t===8?0:l;if(o(e,i+X(n)*r,a+Z(n)*r)>=0)return}n.push({shape:r,x:i,y:-.17,z:a,size:s,yaw:c})}}for(let[e,t,n,i,a]of _r.map(ur)){r(e,t,n,i,a);for(let a=0;a<(e===`reef`?2:6);a++){let o=a*2.4+$(t,n,0)*Q,s=(e===`skerry`?1.64:.76)+$(t,n,4+a)*1.12;r(`reef`,t+X(o)*i*s,n+Z(o)*i*s,i*(.12+.41*$(t,n,15+a)),o)}}a(e,()=>{},(e,t,n,i)=>{if(n>=0||i>=0)return;let a=(e[0]+t[0])/2,o=(e[2]+t[2])/2;if(dr(a,o,23)||$(a,o,1)>.23)return;let s=Math.atan2(t[2]-e[2],e[0]-t[0]),c=.43+.99*$(a,o,2);r(`reef`,a+c*Z(s),o+c*X(s),.23+.53*$(a,o,3),s+.66),r(`reef`,a+(c+.44)*Z(s)+.56*X(s),o+(c+.44)*X(s)-.56*Z(s),.12+.24*$(a,o,4),s-.22)});let i=cr(n);return i.name=`Fused Shelves / tidal stacks`,i.scale.setScalar(2),i}var yr=`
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
  ${Fe(`fallNoise`,`fallHash`)}
`,Sr=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
`,Cr=e=>({...ae.clone(d.fog),clock:e}),wr=(e,t,n,r)=>Tr(e,[[[[1.09,t,-5.38],[1.01,t,-3.46],[.95,t-.12,-2.88],[.82,t-.84,-2.45],[.65,t-3.6,-1.91],[.43,n-.05,-1.36]],t,n,-3.11,1.43],[[[.39,n,-2.15],[.19,n,-.12],[-.05,n,1.22],[-.12,n-.13,1.62],[-.24,n-.54,1.92],[-.41,n-2.18,2.38],[-.55,r-.23,2.98]],n,r,1.53,.93]]);function Tr(e,t){let n=[],r=[],i=[];function a([e,t,a,o,s]){let c=new fe(e.map(([e,t,n])=>new k(e,t,n)));for(let e=0;e<=56;e++){let l=e/56,u=c.getPointAt(l),d=c.getTangentAt(l),f=ue.clamp((t-u.y)/(t-a),0,1);for(let t=0;t<=40;t++){let a=t/40*2-1,c=.048*Math.sin(a*17+2*l)+.025*Math.cos(a*38-5*l)-.25*a**12,p=s*(.92+.15*l+.25*f**5),m=n.length/3;n.push(u.x+p*a,u.y+c*d.z,u.z-c*d.y),r.push(a,l,f,u.z-o),t&&e&&i.push(m-40-2,m-1,m,m-40-2,m,m-40-1)}}}t.forEach(a);let o=new O;o.setAttribute(`position`,new g(n,3)),o.setAttribute(`flow`,new g(r,4)),o.setIndex(i);let s=new S(o,new le({uniforms:Cr(e),fog:!0,side:2,vertexShader:`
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
      }`}));return s.name=`Fused Shelves / falling silk`,s}function Er(e,t,n){let r=new oe,i=new S(new ee(10,13).rotateX(-Math.PI/2),new le({uniforms:Cr(e),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}));i.position.set(-.55,n+.025,2.98),r.add(i);let a=new y(1,0),o=new se(a,new le({fog:!0,uniforms:Cr(e),vertexShader:`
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
      }`}),136),s=new E(new Float32Array(544),4),c=e=>ue.euclideanModulo(Math.sin(e*64.09+13)*12675,1);for(let e=0;e<136;e++){let r=e<54,i=e%3!=0,a=i?.018+.034*c(e):.19+.21*c(e),l=(c(e+4)-.5)*(r?2.5:2.09),u=new D().makeScale(a,a*(i?1.54:.78),a);u.setPosition((r?.43:-.55)+l,(r?t:n)+(i?-.13:.04),(r?-1.34:2.98)+c(e+15)*.58),o.setMatrixAt(e,u),s.setXYZW(e,c(e+6),.95+c(e+11)*.48,i?.31+c(e+7)*.79:0,l*.67)}return a.setAttribute(`seed`,s),o.computeBoundingSphere(),o.boundingSphere.radius+=2,r.add(o,Dr(e,t,n)),r.name=`Fused Shelves / plunge pool and spray`,r}function Dr(e,t,n){let r=new se(new ee(1,1),new le({uniforms:Cr(e),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),24);for(let e=0;e<r.count;e++){let i=e<10;r.setMatrixAt(e,new D().makeTranslation((i?.3:-.55)+Math.sin(e*2.4)*(i?.85:1.35),i?t:n,(i?-.77:3.5)+.39*Math.cos(e*1.4)))}return r.computeBoundingSphere(),r.boundingSphere.radius+=5,r}export{yr as a,vr as c,Dn as d,vn as f,xr as i,gr as l,Tr as n,br as o,R as p,Er as r,hr as s,wr as t,Tn as u};