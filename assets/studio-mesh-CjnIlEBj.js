//# allFunctionsCalledOnLoad
import{t as e}from"./headquarters-Cg0uv2EZ.js";import{T as t,b as n}from"./curved-land-sdywK6uw.js";import{E as r,N as i,_ as a,c as o,j as s,n as c,st as l,u,x as d,y as f}from"./surface-DyXZc0-4.js";import{i as p,n as m}from"./three.module-Cl2s3u88.js";import{A as h,An as g,Dr as _,Dt as v,E as y,Fi as b,Gt as x,Hn as S,Ja as C,Lt as w,Rn as T,U as E,Wi as D,an as O,ar as k,do as A,ea as j,fa as M,ft as N,in as P,io as F,ir as I,j as L,jr as ee,mr as R,no as te,oa as ne,on as re,or as ie,pn as ae,qa as oe,qt as se,ro as z,sn as ce,ta as le,tr as B,z as ue,zi as de}from"./three.core-DYovrwfO.js";import{n as fe}from"./detail-rr6SNaa4.js";import{C as pe,n as me,t as he}from"./world-CzyW9gAy.js";import{t as ge}from"./lake-site-DwdmRqmb.js";import{t as _e}from"./shader-noise-BpngFJIe.js";import{a as ve,t as ye}from"./floor-light-Bmig8y5t.js";import{t as be}from"./footprints-DPTBphzW.js";import{h as xe,i as Se,l as Ce,r as we,t as Te}from"./glsl-BjuzJlI8.js";import{u as Ee}from"./document-g1BRFZkg.js";import{C as De,E as Oe,M as ke,S as Ae,T as je,_ as Me,a as Ne,b as Pe,c as Fe,d as Ie,f as Le,g as Re,h as ze,i as Be,k as Ve,l as He,m as Ue,n as We,o as Ge,p as Ke,r as qe,s as Je,u as Ye,v as Xe,w as Ze,x as Qe,y as $e}from"./meadow-fur-DbJddf6J.js";import{n as et,t as V}from"./noise-DF4vWvkU.js";import{a as tt}from"./lighter-BOXFtZvs.js";import{t as nt}from"./ground-pigment-CnvE_DIN.js";import{_ as rt,a as it,b as at,c as ot,d as st,f as ct,g as lt,i as ut,l as dt,n as ft,o as pt,p as mt,r as ht,s as gt,t as _t,u as vt,v as yt,y as bt}from"./pines-YE04REVF.js";import{t as xt}from"./draw-order-DgQUOuvx.js";import{a as St}from"./reacts-DZadOP4Y.js";import{d as Ct,l as wt,n as Tt,r as Et,s as Dt,t as Ot,u as kt}from"./studio-kit-B1Ni4IWL.js";var At=-1.35;function jt(e){ye.value=Number(e)}var Mt=`      float wave=sin(p.x*1.6+p.y*.8)*sin(p.y*2.3)+.6*sin(p.x*4.3-p.y);
      float grain=fract(52.982*fract(dot(floor(p*12.),vec2(.06711,.005837))));
      diffuseColor.rgb*=1.+.026*wave+.045*(grain-.5);
      if(here.y<-.1) {
        diffuseColor.rgb*=1.+.12*sin(p.y*4.+.4*wave)+.08*wave;
        diffuseColor.rgb+=.28*smoothstep(.95,1.,sin(p.y*8.+wave*.4))*smoothstep(.72,1.,sin(p.x*3.4+p.y));
      }`;function Nt(e,t){let n=new R({vertexColors:!0,roughness:.92,side:2});return(e||t)&&(n.customProgramCacheKey=()=>(e?.key??`quarry`)+(t?`-recess`:``)),n.onBeforeCompile=n=>{t&&(n.uniforms.recess={value:t}),e&&(n.uniforms.finishMask={value:e.mask}),e?.pigment&&(n.uniforms.groundPigment={value:e.pigment}),e?.footprint&&(n.uniforms.footprint={value:e.footprint}),n.vertexShader=`varying vec3 here;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position;`),n.fragmentShader=(t?`uniform vec3 recess;
`:``)+(e?.footprint?`uniform sampler2D footprint;
`:``)+(e?.pigment?`uniform sampler2D groundPigment;
`:``)+(e?`uniform sampler2D finishMask;
`:``)+`varying vec3 here;
`+n.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 p=here.xz;
      ${t?`if(${ge(`p`,`recess`)}) discard;`:``}
      ${e?.paint??Mt}
    `),e?.compile?.(n),ve(n)},n}var Pt=Nt(),Ft=new R({vertexColors:!0,side:2,roughness:1}),H=(e,t)=>new z(e[0],t,e[1]),It=e=>new E(e).toArray(),Lt=class{positions=[];colours=[];tri(e,t,n,r){this.positions.push(...e.toArray(),...t.toArray(),...n.toArray());let i=It(r);this.colours.push(...i,...i,...i)}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}mesh(e){let t=new L;t.setAttribute(`position`,new w(this.positions,3)),t.setAttribute(`color`,new w(this.colours,3)),t.computeVertexNormals();let n=new k(t,e);return n.receiveShadow=!0,n.castShadow=!0,n}},Rt=[`#995044`,`#cc6540`,`#e78443`,`#f8ac5c`,`#f6c27b`,`#d87a44`,`#f49a54`,`#ffc47c`];function zt(e,t,n,r,i,a){let o=[At,-.88,-.47,-.23,.14,.25,.66,1,1.38,1.82,2,2.56,2.78,3.2,3.65,3.85,4.3,4.66,4.93,5.42,5.87,6.1,6.6],s=.22,c=At,l=At;for(let a=1;a<o.length&&(c<r-s||l<i-s);a++){let u=Math.min(r-s,o[a]),d=Math.min(i-s,o[a]);e.quad(H(t,c),H(n,l),H(n,d),H(t,u),Rt[(a-1)%Rt.length]),c=u,l=d}e.quad(H(t,r-s),H(n,i-s),H(n,i-.11),H(t,r-.11),r>0?`#955730`:`#c78451`),e.quad(H(t,r-.11),H(n,i-.11),H(n,i),H(t,r),a)}function Bt(e,t=Ft,n=!1){let r=new Lt,i=[],a=()=>{for(;i.length/2<r.positions.length/3;)i.push(-1,-1)};for(let t=1;t<e.length;t++){let o=e[t-1],s=e[t],c=(e,t)=>H(e.left,e.y).lerp(H(e.right,e.y),t),l=(e,t,l)=>{n&&(a(),i.push(e,o.t,e,s.t,t,s.t,e,o.t,t,s.t,t,o.t)),r.quad(c(o,e),c(s,e),c(s,t),c(o,t),l)};l(0,.045,`#ad6140`),l(.045,.095,`#fff1ab`),l(.095,.905,`#f8b955`),l(.905,.955,`#fff1ab`),l(.955,1,`#ad6140`),zt(r,o.left,s.left,o.y,s.y,`#ffcd77`),zt(r,o.right,s.right,o.y,s.y,`#ffcd77`)}let o=Math.sign(e.at(-1).y-e[0].y),s=Math.max(1,Math.round(e.length/Math.max(2,Math.round(e.length/22))));if(o&&e.length>18)for(let t=s;t<e.length-5;t+=s){let n=e[t],i=H(n.right,0).sub(H(n.left,0)).multiplyScalar(.5),a=H(e[t+1].centre,e[t+1].y).sub(H(e[t-1].centre,e[t-1].y)).normalize().multiplyScalar(o*Math.min(1,i.length())),s=(e,t)=>H(n.centre,n.y+.035).addScaledVector(i,e).addScaledVector(a,t);for(let e of[-1,1]){let t=[s(0,.08),s(e*.38,-.32),s(e*.38,-.08),s(0,.32)];e*o>0&&t.reverse(),r.quad(...t,`#fff5ce`)}}for(let t of[e[0],e.at(-1)])zt(r,t.left,t.right,t.y,t.y,`#ffcd77`);let c=r.mesh(t);return n&&(a(),c.geometry.setAttribute(`uv`,new w(i,2))),c}function Vt(e,t,n){let r=new se,i=new Lt,c=new Lt,l=e.ramps.map(t=>s(e,t)),u=be(e,l.map(a));for(let e of u){let t=d(e.tier),n=e.polygons,r=e.tier===-1?`#17c7d1`:e.tier===0?`#edc692`:[`#94d659`,`#78cb55`,`#a2db4e`,`#8dd752`,`#76ca51`,`#a3d84a`,`#91d647`,`#89da52`,`#afe25a`][e.tier-1];for(let a of n){let n=a.map(e=>e.slice(0,-1).map(([e,t])=>new te(e,t))),o=ne.triangulateShape(n[0],n.slice(1)),s=n.flat().map(e=>new z(e.x,t,e.y));for(let[e,t,n]of o)i.tri(s[e],s[n],s[t],r);for(let n of a)for(let i=1;i<n.length;i++)zt(c,n[i-1],n[i],t,t,e.tier>0?`#57ac3d`:r)}}let f=i.mesh(t||n?Nt(t,n):Pt),p=c.mesh(t?.walls??Ft);p.name=`Quarry wall faces`,t?.compile&&(f.name=`Quarry grass albedo surface`),r.add(f,p),l.forEach((e,n)=>{let i=Bt(e,t?.road,t?.laneUV);i.userData.ramp=n,r.add(i)});let m=o(e);if(m.length){let e=new Lt;for(let{a:t,b:n,c:r}of m)e.tri(H(t.p,t.y),H(n.p,n.y),H(r.p,r.y),`#9e5746`);let n=e.mesh(t?.walls??Ft);n.userData.flareStamps=m.map(e=>e.stamp),r.add(n)}return t?.detail&&r.add(t.detail(u,l)),r}function Ht(e){e.traverse(e=>{(e instanceof k||e instanceof g)&&e.geometry.dispose()}),e.clear()}var{hypot:Ut,floor:Wt,min:Gt,max:Kt}=Math,qt=z,U=e=>new E(e),Jt,Yt;function Xt(e){let t=new ie({vertexColors:!0,side:2});return t.name=e?`Whistlepine / split facets`:`Whistlepine / silk`,t.customProgramCacheKey=()=>t.name,t.onBeforeCompile=e?e=>{e.uniforms.pigment={value:nt()},e.vertexShader=`varying vec2 shale;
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
    `)}:e=>{e.uniforms.pigment={value:nt()},e.vertexShader=`varying vec3 sodP;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
sodP=position;`),e.fragmentShader=`varying vec3 sodP; uniform sampler2D pigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Fine marks roll down the front of a lock rather than ending at
      // the horizontal surface. Same mip chain as the painted sward.
      vec2 uv = vec2(sodP.x+.35*sodP.z, sodP.z-.71*sodP.y);
      vec4 ink=texture2D(pigment,uv*vec2(.18,.29));
      diffuseColor.rgb *= 1.+(ink.r-.5)*.37 + (ink.g-.5)*.27;
    `)},t}function Zt(e){let t=new Float32Array(e.length*2);return t.set(e),t}var Qt=class{mineral;verts=0;count=0;pos=new Float32Array(12288);col=new Float32Array(12288);idx=new Uint32Array(12288);uv;jade;constructor(e=!1,t=!1){this.jade=t,this.mineral=e,e&&(this.uv=new Float32Array(8192))}push(e,t,n,r=0,i=0){let a=this.verts++,o=a*3;return o===this.pos.length&&(this.pos=Zt(this.pos),this.col=Zt(this.col),this.uv&&=Zt(this.uv)),this.uv&&(this.uv[2*a]=n??e.x-.78*e.z,this.uv[2*a+1]=e.y+.51*r+i),this.pos[o]=e.x,this.pos[o+1]=e.y,this.pos[o+2]=e.z,this.col[o]=t.r,this.col[o+1]=t.g,this.col[o+2]=t.b,a}tri(e,t,n){if(this.count===this.idx.length){let e=this.idx;this.idx=new Uint32Array(e.length*2),this.idx.set(e)}this.idx[this.count++]=e,this.idx[this.count++]=t,this.idx[this.count++]=n}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}mesh(){let e=this.mineral,t=new L;t.setAttribute(`position`,new h(this.pos.subarray(0,this.verts*3),3)),t.setAttribute(`color`,new h(this.col.subarray(0,this.verts*3),3)),this.uv&&t.setAttribute(`uv`,new h(this.uv.subarray(0,this.verts*2),2));let n=this.idx.subarray(0,this.count);t.setIndex(new h(this.verts<=65535?new Uint16Array(n):n,1)),t.computeBoundingSphere();let r=e?Yt??=Xt(!0):Jt??=Xt(!1),i=new k(t,r);return i.name=e?`Whistlepine / slab mantle`:`Whistlepine / wind-combed hem`,i.raycast=()=>{},i}},$t=class{path;length;constructor(e){let t=e[0].s;this.path=e.map(e=>({...e,s:e.s-t})),this.length=this.path.at(-1).s}at(e){let t=this.path,n=0,r=t.length-1;for(e=Gt(this.length,Kt(0,e));r-n>1;){let i=Wt((n+r)*.5);t[i].s>e?r=i:n=i}let i=t[n],a=t[r],o=(e-i.s)/(a.s-i.s||1),s=i.nx+(a.nx-i.nx)*o,c=i.nz+(a.nz-i.nz)*o,l=Ut(s,c)||1;return{x:i.x+(a.x-i.x)*o,z:i.z+(a.z-i.z)*o,nx:s/l,nz:c/l,s:e,y:i.y+(a.y-i.y)*o,floor:i.floor+(a.floor-i.floor)*o}}};function W(e,t,n,r=0){return new qt(e.x+e.nx*t-e.nz*r,e.y+n,e.z+e.nz*t+e.nx*r)}var{cols:en,rows:tn}=he,{sin:nn,abs:rn,min:G,max:an,hypot:on,ceil:sn}=Math,{lerp:cn,clamp:ln,smoothstep:K}=B;function un(e,t){let n=[],r=[],i=e.at(-1),a=t(i);for(let o of e){let e=t(o);if(a*e<0){let t=a/(a-e),s=[cn(i[0],o[0],t),cn(i[1],o[1],t)];n.push(s),r.push(s)}e>=0&&n.push(o),e<=0&&r.push(o),i=o,a=e}for(let t of[n,r]){let n=0;for(let e=0,r=t.length-1;e<t.length;r=e++)n+=(t[e][0]-t[r][0])*(t[e][1]+t[r][1]);if(rn(n)<.074)return[e]}return[n,r]}var dn={recess:U(`#532e42`),shale:U(`#7a4d66`),iron:U(`#b35646`),coral:U(`#f2824b`),apricot:U(`#ffb666`),quartz:U(`#ffdda5`)},fn={recess:U(`#766657`),shale:U(`#ae9b8b`),iron:U(`#d8b697`),coral:U(`#ffe0ba`),apricot:U(`#fff0d3`),quartz:U(`#fff9ec`)};function pn(e,t,n,r=0){let i=e.x+e.nx*n-e.nz*r,a=e.z+e.nz*n+e.nx*r;return i>.01&&i<en-.01&&a>.01&&a<tn-.01&&rn(t.heightAt(i*2,a*2)/2-e.floor)<.012}function mn(e,t,n){let r=sn(e.length/.17),i=new Float32Array(r+1);for(let a=0;a<=r;a++){let o=e.at(e.length*a/r),s=t([o.x,o.z],[o.nx,o.nz],o.floor),c=.43;if(!n)c=.14;else if(o.floor<-.99)c=.095;else if(o.floor>0&&rn(o.floor/.75-Math.round(o.floor/.75))>.002)c=.032;else if(s>.01)c=G(.42,s+.03);else for(let e of[.105,.21,.33,.495])if(!pn(o,n,e)){c=an(.018,e-.136);break}i[a]=c}return t=>{let n=ln(t*r/e.length,0,r),a=G(r-1,Math.floor(n));return cn(i[a],i[a+1],n-a)}}function hn(e,t,n,r,i=!1){let{batch:a,rim:o,offset:s,rng:c,limit:l,site:u}=e,{recess:d,shale:f,iron:p,coral:m,apricot:h,quartz:g}=a.jade?fn:dn,_=0,v=0;for(let[e,n]of t)_+=e,v+=n;_/=t.length,v/=t.length;let y=o.at(_),b=y.y-y.floor,x=(c()-.26)*.236,S=(c()-.5)*.17,C=ln(.26+.44*(.57*y.nz-.72*y.nx)+r+.28*(c()-.5),0,1),w=K(C,.147,.88),T=f.clone().lerp(p,.18+.44*C).lerp(m,.81*w).multiplyScalar(.83+.224*c()),E=y.x*.47-y.z*.56+2.89*nn(_*2.7+v*4.8),D=2.27*nn(y.z*1.52+y.x*.72+v*7.37+_*.42),O=_+v*1.6,k=(e,t)=>{let r=o.at(e),a=r.y-r.floor,c=.031*nn(e*3.1+t*5.6)+.012*nn(e*9.68-t*4.6),u=cn(r.y-G(.054,a*.17),r.floor-.003,t)+c*t*(1-t)*4*G(1,a),d=i?.068*(t-v)-.025*(e-_):ln((t-v)*x+(e-_)*S,-.079,.079),f=K(G(e,o.length-e),0,.46),p=K(r.y-u,.07,G(.36,.99*a)),m=an(.025,n+d+.075*(t-.34))*(.36+.64*f)*(.18+.82*p),h=s([r.x,r.z],[r.nx,r.nz],u),g=G(m,l(e),r.floor<-.99?.004+.095*(1-K(t,.32,1)):i?.43:.312),y=1-.984*K(h,0,.35)*K(t,.63,.988),b=.032*K(h,.04,.48)*K(t,.48,.93);return{at:e=>W(r,h+b+e*y,u-r.y),raise:g,u:E+e,slope:K(h,0,.71)*(1-.59*t)}},A=e=>{let t=.8*(1-K(e,.025,.31))+.55*K(e,.72,1);return T.clone().lerp(d,t).multiplyScalar(1-.12*e)},j=k(_,v),M=j.at(j.raise);T.lerp(h,.25*j.slope);let N=t.at(-1);for(let e of t){let t=e[0]-N[0],r=e[1]-N[1],o=on(t,r*b);if(o<1e-4){N=e;continue}let s=ln(t/o,-1,1),l=s>.47&&N[1]+e[1]>.17,x=l?K(n,.179,.31)*K(s,.46,.91):0,S=ln(.57*C+.24*s+.13*r,.03,.95),E=an(x*(.13+.84*w),l?.23*S:.052*S),P=d.clone().lerp(p,.15+.24*E).lerp(m,.31*E),F=T.clone().lerp(f,.36*(1-S)).lerp(h,E*.86),I=F.clone().lerp(g,E*(.48+.38*w));N[1]>.99&&e[1]>.99&&(F.lerp(d,.64),I.lerp(d,.55));let L=.89+.114*s+.17*r+c()*.129,ee=a.push(M,A(v).multiplyScalar(.982+.018*L),j.u,j.raise,D),R=j.slope>0&&an(N[1],e[1])>.72,te=an(o>.57?3:1,sn(an(rn(t)/(R?.223:.48),rn(r)*b/.79))),ne=.049+.021*v,re=-1,ie=-1,ae=-1;for(let t=0;t<=te;t++){let n=G(.28,.164/o),r=te<3||t===0||t===te?t/te:cn(n,1-n,(t-1)/(te-2)),s=cn(N[0],e[0],r),c=cn(N[1],e[1],r),l=k(s,c),d=.5+.5*nn(s*9.3+c*17.4+O),f=+(t===0||t===te)*(.59+.41*d),p=ne*(.41+.71*d+1.37*f),m=cn(c,v,p),h=k(cn(s,_,p),m),g=G(i?.044:.084,h.raise*.38)*f,b=G(l.raise*.74,.017+(.019+.005*x)*d+g),S=a.push(l.at(-.008),P,l.u,0,D),C=a.push(l.at(l.raise-b),F.clone().multiplyScalar(.74+.29*d),l.u,.51*l.raise,D),w=h.at(h.raise-g),T=a.push(w,I.clone().multiplyScalar(.72+.5*d-.31*f),h.u,h.raise,D),E=A(m).multiplyScalar(L-.135*f).lerp(I,x*.16+.043),j=a.push(w,E,h.u,h.raise,D),M=k(cn(s,_,.47),cn(c,v,.47)),R=a.push(M.at(M.raise),A(cn(c,v,.47)).multiplyScalar(.69+.31*L),M.u,M.raise,D);if(t&&(a.quad(re,S,C,ie),a.quad(ie,C,T,ae),a.quad(j-5,j,R,R-5),a.tri(ee,R-5,R)),u&&c>=.999&&y.floor>=0&&l.raise>.16){let e=l.at(l.raise);u.contact(e.x,e.z,y.floor,.38,151)}re=S,ie=C,ae=T}N=e}}function gn(e,t,n){let{site:r,batch:i}=e,{recess:a,shale:o,iron:s,coral:c,apricot:l,quartz:u}=i.jade?fn:dn;if(!r||t.floor<0||t.y-t.floor<.85||!vn(t,e))return;for(let e of[-.61,-.3,0,.3,.61])for(let n of[.14,.39,.61])if(!pn(t,r,n,e))return;let d=V(Math.round(t.x*17683+t.z*72787+t.s*103)),f=.24+d()*.117;for(let e=0;e<3;e++){let p=e===0?f:(.32+.26*d())*f,m=p*(.6+.43*d()),h=e===0?0:(e===1?-.34:.279)*n,g=e===0?.267:.41+.05*d(),_=(e,n,r)=>W(t,g+n*p,r*m-(t.y-t.floor),h+e*p),v=s.clone().lerp(l,.174+.26*d()),y=s.clone().lerp(o,.06+.36*d()),b=y.clone().lerp(a,.65),x=_(0,0,0);r.contact(x.x,x.z,t.floor,p*1.63+.13,196);let S=i.push(_(-.13,0,1.05),v),C=[[-1,-.38],[.49,-.55],[.95,-.22],[.88,.41],[-.61,.62],[-1,.29]],w=-1;for(let e=0;e<=C.length;e++){let[t,r]=C[e%C.length],a=.81-.28*t*n+.15*r,o=v.clone().multiplyScalar(.86+.14*t+.15*r),s=y.clone().lerp(c,.19+.17*t),l=_(t*.63+.13,r*.67,a),d=i.push(_(t,r,-.11),b);i.push(_(t*.88+.09,r*.97,a-.12),s),i.push(l,v.clone().lerp(u,.43)),i.push(l,o),e&&(i.quad(w,d,d+1,w+1),i.quad(w+1,d+1,d+2,w+2),i.tri(S,d+3,w+3)),w=d}}}function _n(e,t,n,r,i){let a=t.length;if(a<.11)return;let o={batch:e,rim:t,offset:n,rng:r,site:i,limit:mn(t,n,i)},s=r()*9,c=e=>.5+.109*nn(s+e*.78)+.09*nn(2*s-.28*e),l=0,u=0,d=2.1+r()*4,f=1.2+s*.18;for(;l<a-1e-4;){let e=t.at(l),n=e.y-e.floor,p=.94+.31*G(n,2.4)+r()**1.14*1.94,m=G(a,l+p);for(let n=l+.66;n<m;n+=.18){let r=t.at(n);if(r.nx*e.nx+r.nz*e.nz<.812){m=n;break}}a-m<.57&&(m=a);let h=nn(s+.59*m),g=ln((.38+.35*h+.45*(r()-.5))*n,an(-.19*(m-l),u-m+.26),G(.46*(m-l),.51*(a-m))),_=m===a?m:G(a-.25,m+g),v=(l+m)*.5,y=[[l,0],[m,0],[_,1],[u,1]],b=.237*nn(s+l*.89)+.09*nn(m*3.1),x=ln(.46+.95*(c(v)-.5)+.38*(r()-.5),.18,.79),S=(c(m)-c(l))/(m-l)+(.134+.54*(r()-.52))/an(1,n),C=n>.74&&m-l>.5&&(r()<.74||n>2.42)?un(y,([e,t])=>t-x-(e-v)*S):[y],w=yn(n)*(.226+r()*.121),T=.079+r()*.091,E=C.length===2&&r()<.57,D=v+(r()-.5)*(m-l)*.49;for(let[e,t]of C.entries()){let i=e===0,a=E?i?w:T:i?.079+.182*r():.114+.098*r(),s=m-l>.97&&n>1.25&&r()<.52,c=i?.19:-.226,u=s?n>2.02&&r()<.58?un(t,([e,t])=>t-(x+c)-(e-v)*(S-.041)):un(t,([e,t])=>e-D-(.55+.24*h)*(t-.5)):[t];for(let[e,t]of u.entries())hn(o,t,a*(1-e*.34),b+.134*(.5-e))}if(v>f&&m-l>1.28&&n>=1.15&&i){let e=t.at(v),r=(m-l)*.468;if(e.floor>=0&&[l,v-r*.5,v,v+r*.5,m].every(e=>{let n=t.at(e);return pn(n,i,.09)&&vn(n,o)})){let t=.232+.406*(.5+.5*nn(v*3.1+s)),i=.04+.13*rn(h),a=[[v-r,t+.035],[v-r*.84,t-i],[v+.36*r,t+.018],[v+r*.63,t+.108],[v+r*1.05,1],[v-r*.54,1]],c={...o,rng:V(Math.round(e.x*73727+e.z*29873))},l=.036+.274*nn(v*1.86+s),u=r>1.17&&n>1.4&&h>.02?un(a,([e,t])=>e-v-r*(.6*t-.16)):[a];for(let[e,t]of u.entries())hn(c,t,.415-e*.041,l-.166*e,!0);f=v+2.4+3.06*rn(h)}}v>d&&v<a-.83&&(gn(o,t.at(v),r()<.5?-1:1),d=v+3.8+5.4*r()),l=m,u=_}}function vn(e,t){return t.limit(e.s)>.414&&t.offset([e.x,e.z],[e.nx,e.nz],e.floor)<.001}function yn(e){return .34+.66*K(e,.31,1.41)}var{cols:bn,rows:xn}=he,{sin:q,cos:Sn,min:Cn,max:wn}=Math,{clamp:Tn}=B,En=z,Dn={under:U(`#41401a`),ivy:U(`#64751d`),moss:U(`#9ca926`),grass:U(`#b6bf39`),reed:U(`#d8bf34`),tip:U(`#ecda53`)},On={under:U(`#285633`),ivy:U(`#518d39`),moss:U(`#77b043`),grass:U(`#90cf52`),reed:U(`#a8dd5d`),tip:U(`#c5ed76`)};function kn(e){return Tn(.295+.39*q(e.x*1.42+e.z*.66)+.29*Sn(e.z*2.7-e.x*.74)+.31*q(e.x*.62-e.z*.89)+.11*wn(0,e.nz-e.nx*.4),0,1)}function An(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c}=e.jade?On:Dn,l=Math.ceil(t.length/n),u=-1;for(let n=0;n<=l;n++){let d=t.at(n/l*t.length),f=d.s,p=kn(d),m=.096+.061*p+.047*q(f*5)+.011*r(),h=Cn(.91*(d.y-d.floor),.148+.044*q(f*12.7)+.077*q(f*4.4)+r()*.064),g=o.clone().lerp(a,.44-.33*p).multiplyScalar(.82+.26*r()),_=s.clone().lerp(c,p*p*.61).multiplyScalar(.66+.26*r()),v=e.push(W(d,-.12-r()*.062,-.01),g);if(e.push(W(d,.013+.052*q(f*4.1),.009+p*.013+.019*q(f*4.85)),_),e.push(W(d,m,-.022-r()*.042),g),e.push(W(d,m+.014,-h*.83),g.multiplyScalar(.55)),e.push(W(d,.004,-h),i),n>0)for(let t=0;t<4;t++)e.quad(u+t,v+t,v+t+1,u+t+1);u=v}}function jn(e,t,n,r,i,a,o,s){let c=i.clone().multiplyScalar(.73),l=e.push(t.clone().sub(i),a),u=e.push(t.clone().add(i),a),d=e.push(n.clone().sub(c),o),f=e.push(n.clone().add(c),o),p=e.push(r,s);e.quad(l,u,f,d),e.tri(d,f,p)}function Mn(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c,tip:l}=e.jade?On:Dn,u=kn(t),d=q(t.x*3.47-t.z*2.35+.7*Sn(t.x*5.2+t.z*6.4)),f=.5+.5*Sn(t.z*5.91+t.x*5.19+1.15*q(t.z*5.6-t.x*1.83)),p=u**1.5,m=.24+.76*f,h=.108+.043*m+.044*u+.026*n(),g=q(5.9*t.s+2.7*d+1.6*f),_=q(21.3*t.s+2.8*g),v=.057*g+.027*_,y=(.64+.47*n())*(.097+.232*m+.061*u),b=Cn(.89*(t.y-t.floor),y),x=.128*d-.039-.147*t.nz-.089*t.nx+.117*(n()-.5)+.101*g,S=.029+.06*f+.044*u+.046*(n()-.3)+.014*_,C=(.057+n()*.039)*(.96+.17*u+.06*_),w=a.clone().lerp(o,.28+.44*u),T=s.clone().lerp(l,p*(e.jade?.61:.67)).multiplyScalar(.67+.34*n()+.114*u),E=w.clone().lerp(s,.7).multiplyScalar(.76+n()*.25),D=w.clone().lerp(T,.15+.31*p),O=i.clone().lerp(w,.33+.19*u),k=(n,r,i,a,o)=>{let s=e.push(W(t,n,r-C*.15,i-a),o);return e.push(W(t,n+C*.17,r+.008,i+a),o.clone().multiplyScalar(.88+.21*u)),s},A=k(-.146-n()*.24,-.018,-x*.22,C*.84,E);k(-.006+v,S,.16*x+.027*_,C,T),k(h+.052+.41*v,-b*.2,x*.55+.035*_,C*.69,D),e.push(W(t,h+.071+.046*q(t.s*16),-b,x+.046*g),O),e.quad(A,A+1,A+3,A+2),e.quad(A+2,A+3,A+5,A+4),e.tri(A+4,A+5,A+6);let j=.41+.24*d+.25*(n()-.5)+.29*g,M=Sn(j),N=-q(j),P=.14+.36*p+.14*n(),F=(r,i,a)=>{let s=W(t,-r,-.014),l=P*(.65+.54*n())*i,d=(.032+n()*.033)*i,f=.095*_+.076*g,m=s.clone().add(new En(l*(M*.45-N*f),S*.67,l*(N*.45+M*f))),h=s.clone().add(new En(M*l,.041+u*.128*n(),N*l)),v=o.clone().lerp(c,p*.79).multiplyScalar(.81+.3*n());jn(e,s,m,h,new En(-N*d,a*d,M*d),E,v.lerp(T,.56),T)};F(.12+.22*n(),1,.35),n()<.94*r*p&&F(.21+.51*n(),.82,.21);let I=.5+.5*q(t.s*27.4+t.x*11-t.z*7),L=T.clone().lerp(l,.104+.17*I);for(let n of[-1,1]){if(n===1?I>.78*r:I<1-.61*r)continue;let i=(.72+.35*I)*n,a=new En(-t.nz*C*.29,.009,t.nx*C*.29),o=.52+.43*I+.235*i,s=w.clone().lerp(T,.11+.27*I);jn(e,W(t,-.036+v,S*1.12,.032*i),W(t,h+.078+.4*v,-.064*b,x*.48+.055*i+.036*_),W(t,h+.122+.033*i,-b*o,x*1.07+.082*i+.05*g),a,L,T.clone().lerp(D,.24),s)}if(f>.48){let r=new En(-t.nz*C*.45,.032,t.nx*C*.45);jn(e,W(t,.042+v,S*1.14,.018),W(t,h+.107,-.109*b,x*.49+.024*_),W(t,h+.143,-b*(.45+.56*n()),x*1.21+.085*d+.025*g),r,T,D,w.clone().lerp(i,.19))}}function Nn(e,t,n,r){let i=W(t,.074,-.039),a=U(e.jade?`#aff063`:`#c6d637`),o=U(e.jade?`#489437`:`#79a52a`),s=U(e.jade?`#204f25`:`#304418`);for(let c=0;c<5;c++){let l=(c-2)*.49+n()*.11-.04,u=r*(1.03-.42*l*l)*(.73+.49*n()),d=Math.sin(l*1.32),f=new En(t.nx,0,t.nz),p=new En(-t.nz,0,t.nx),m=f.clone().multiplyScalar(.65-.2*Math.abs(l)).addScaledVector(p,d*.83),h=p.clone().multiplyScalar(.93).addScaledVector(f,-d).normalize(),g=e=>i.clone().addScaledVector(m,u*(e+.36*q(e*Math.PI))).addScaledVector(p,l*u*e*e*.31).add(new En(.047*e*e,u*(.59*e-1.42*e*e),0)),_=s.clone().lerp(o,.38+.32*n()),v=-1,y=-1;for(let t=0;t<=10;t++){let r=.9*(t/10)**.8,i=g(r),c=.017*u*(1-r*.79),l=e.push(i.clone().addScaledVector(h,-c),_),d=e.push(i.clone().addScaledVector(h,c),_);if(t&&e.quad(v,l,d,y),v=l,y=d,!(t<1||t===10))for(let t of[-1,1]){let i=g(r+(t>0?.022:0)),c=(.028+.175*q((r+.1)*2.83))*(1-.22*r)*u,l=g(r+.104).addScaledVector(h,c*t),d=g(r+.064).addScaledVector(h,c*.67*t);d.y+=c*.22,l.y-=c*.069,d.addScaledVector(f,c*.28),l.addScaledVector(f,c*.18);let p=o.clone().lerp(a,.06+.71*n()).multiplyScalar((1-.56*r)*(.75+.17*t)),m=g(r+.052).sub(g(r)).normalize().multiplyScalar(u*(.062+.016*r)),v=e.push(i.clone().addScaledVector(m,-.42),s);e.push(d.clone().sub(m),p.clone().multiplyScalar(.52)),e.push(l,p.clone().multiplyScalar(.64)),e.push(d.clone().add(m),p.clone().multiplyScalar(.62)),e.push(i.clone().addScaledVector(m,.7),_),e.push(d.addScaledVector(f,.025*u),p.clone().multiplyScalar(1.38)),e.tri(v,v+1,v+5),e.tri(v+1,v+2,v+5),e.tri(v+2,v+3,v+5),e.tri(v+3,v+4,v+5),e.tri(v+4,v,v+5)}}}}function Pn(e,t,n,r,i,a,o){let{ivy:s,moss:c}=e.jade?On:Dn,l=U(e.jade?`#817a71`:`#553d3e`),u=U(e.jade?`#235331`:`#344522`),d=U(e.jade?`#ffedcd`:`#ffa261`),f=U(e.jade?`#fffef4`:`#ffa51f`),p=U(e.jade?`#fff5ce`:`#fbd656`);for(let m=.8+3.1*n();m<t.length-.51;m+=(3.1+4*n())/r){let r=t.at(m),h=r.y-r.floor;if(h<.71||r.floor<-.01||r.x<.6||r.z<.6||r.x>bn-.6||r.z>xn-.6)continue;let g=a([r.x,r.z],[r.nx,r.nz],r.floor),_=.13*Tn(g/.38,0,1),v=(e,t,n)=>W(r,g+n-_,t-h,e),y=(e,t)=>{let n=v(e,0,t);return n.x>.05&&n.z>.05&&n.x<bn-.05&&n.z<xn-.05&&Math.abs(i(n.x*2,n.z*2)/2-r.floor)<.012};if(![-.53,0,.53].every(e=>y(e,.24)&&y(e,.62)))continue;let b=n()<.5?-1:1,x=.106+.081*n();for(let t=0;t<3;t++){let i=t===0?0:t===1?-.22*b:.255*b,a=.3+.066*n(),s=x*(t===0?1:.4+.27*n()),c=v(i,0,a);o(c.x,c.z,r.floor,.165+1.57*s,187);let u=l.clone().lerp(d,.21+n()*.33),f=e.push(v(i-.046,s*1.14,a),u.clone().lerp(d,.44)),p=-1;for(let t=0;t<=6;t++){let n=t*Math.PI/3,r=Sn(n)*s*1.32,o=q(n)*s,c=u.clone().lerp(l,.24+.22*q(n*2)),d=e.push(v(i+r,-.03,a+o),l);e.push(v(i+.78*r-.025,s*(.77+.22*Sn(n*3)),a+.81*o),c),t&&(e.quad(p,d,d+1,p+1),e.tri(f,d+1,p+1)),p=d}}let S=-.19*b,C=v(S,0,.4);o(C.x,C.z,r.floor,.51,154);for(let t=0;t<17;t++){let t=S+.48*(n()-.5),i=(n()-.5)*.51,a=(.11+.22*n())*(1-Math.abs(i)),o=v(t+i*.54,.76*a,.42),l=v(t+i,.97*a,.415+.091*n()),d=new En(-r.nz,.29,r.nx).multiplyScalar(.034+n()*.027);jn(e,v(t,-.018,.27),o,l,d,u,s,c.clone().multiplyScalar(.58+n()*.61))}if(n()<.66)for(let t=0;t<3;t++){let i=S+.16*(t-1),a=v(i,.16+.126*n(),.49),o=new En(-r.nz,0,r.nx),c=e.push(v(i-.016,-.014,.39),u);e.push(v(i+.016,-.014,.39),u),e.push(a.clone().addScaledVector(o,.011),s),e.push(a.clone().addScaledVector(o,-.011),s),e.quad(c,c+1,c+2,c+3);let l=e.push(a,p),d=new En(-r.nx*.75,.67,-r.nz*.75);for(let n=0;n<=10;n++){let r=n*Math.PI*.2+1.7*t,i=n%2?.031:.057,s=a.clone().addScaledVector(o,Sn(r)*i).addScaledVector(d,q(r)*i);s.y+=n%2?0:.012,e.push(s,n%2?f:p),n&&e.tri(l,l+n,l+n+1)}}}}function Fn(e,t,n,r){An(e,t,.117/r,n);for(let i=.021;i<t.length;i+=(.062+n()*.081)/r)Mn(e,t.at(i),n,r);for(let i=.73+n()*3.8;i<t.length-.41;i+=(6.8+n()*9.1)/r){let a=t.at(i);a.floor<-.97||Cn(a.x,bn-a.x,a.z,xn-a.z)<1.36||a.y-a.floor<.72||n()>.88*r||Nn(e,a,n,Cn((a.y-a.floor)*.87,.77+n()*.56))}}var In={viewThreshold:.013,chunkTiles:24,visibleChunks:12,shells:14};function Ln(e,t,n,r){return e.sculpt?r?`shelf-coat`:!n||!e.sculpt.voxels?`legacy`:e.sculpt.voxels.version===4?`atlas-coat`:`island-coat`:t?`archive-coat`:`legacy`}function Rn(e,t){return(n,r)=>t.quarryHeight(n,r)<=.22||t.quarryShelf(n,r)!==`shelf`||e.name===`Caldera Reach`&&Math.hypot(n-96,r-24)<=9?`void`:`shelf`}function zn(e,r,i){let a=n(e,r/2,i/2);return!!a.h&&!a.beach&&a.shape!==`ramp`&&t(a,`cap`)===`turf`}var{cols:Bn,rows:Vn}=he,{floor:Hn,max:Un,min:Wn,cos:Gn,sin:Kn}=Math,qn=(e,t,n)=>{let r=Wn(1,Un(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Jn(e,t){let n=.52,r=-.93,i=et((e*Gn(n)-t*Kn(n))/4.6+17.3,(e*Kn(n)+t*Gn(n))/4.6-3.1,5369127),a=et((e*Gn(r)-t*Kn(r))/2.1-8.7,(e*Kn(r)+t*Gn(r))/2.1+11.9,461845907);return .72*i+.36*a}function Yn(e,t,n){let r=Bn*4,i=Vn*4,a=new Float32Array(r*i),o=new Uint8Array(r*i),s=(e,t,r)=>{if(!n)return 0;let i=Wn(n.width-1,Un(0,Hn(e*n.width/Bn))),a=Wn(n.height-1,Un(0,Hn(t*n.height/Vn)));return n.data[(a*n.width+i)*4+r]/255};for(let n=0;n<i;n++)for(let i=0;i<r;i++){let c=(i+.5)/4,l=(n+.5)/4;if(e(c*2,l*2)<=.22||t(c*2,l*2)!==`shelf`)continue;let u=qn(.08,.62,s(c,l,0)),d=qn(.12,.55,s(c,l,1)),f=qn(.05,.43,Jn(c,l)+.34*u+.22*d);a[n*r+i]=f,o[n*r+i]=Math.round(255*f)}let c=new N(o,r,i,de,C);return c.name=`Meadow / grass height field`,c.magFilter=c.minFilter=T,c.needsUpdate=!0,{at:(e,t)=>{let n=Wn(r-1.001,Un(0,e*4-.5)),o=Wn(i-1.001,Un(0,t*4-.5)),s=Hn(n),c=Hn(o),l=n-s,u=o-c,d=c*r+s,f=a[d],p=a[d+1],m=a[d+r],h=a[d+r+1];return(f+(p-f)*l)*(1-u)+(m+(h-m)*l)*u},texture:c,dispose:()=>c.dispose()}}function Xn(e=4){let t=new A(Bn*e,Vn*e,{minFilter:T,magFilter:T,depthBuffer:!0,generateMipmaps:!1});t.texture.name=`Meadow / ground albedo under the grass`;let n={value:0},r={value:0},i=new _(0,1,0,-1,1,600);i.up.set(0,0,-1);function a(e){e.uniforms.grassBake=n,e.fragmentShader=`#define GRASS_BAKE
uniform float grassBake;
`+e.fragmentShader.replace(`#include <lights_fragment_begin>`,`
      if(grassBake>.5){ gl_FragColor=vec4(sqrt(clamp(diffuseColor.rgb,0.,1.)),1.); return; }
      #include <lights_fragment_begin>`)}function o(e,a,o,s){let c=new z(0,0,0).applyMatrix4(s),l=new z(Bn,0,Vn).applyMatrix4(s);i.position.set(0,c.y+300,0),i.lookAt(0,c.y,0),i.left=c.x,i.right=l.x,i.top=-c.z,i.bottom=-l.z,i.updateProjectionMatrix(),i.updateMatrixWorld();let u=new j;u.matrixWorldAutoUpdate=!1,u.environment=a.environment,u.fog=a.fog,a.traverseVisible(e=>{e.isLight&&u.children.push(e)}),u.children.push(...o);let d=e.getRenderTarget(),f=e.getClearColor(new E),p=e.getClearAlpha(),{autoClear:m,shadowMap:h}=e,{autoUpdate:g,needsUpdate:_}=h;e.autoClear=h.autoUpdate=h.needsUpdate=!1,n.value=1,e.setRenderTarget(t),e.setClearColor(0,0),e.clear(),e.render(u,i),n.value=0,e.setRenderTarget(d),e.setClearColor(f,p),e.autoClear=m,h.autoUpdate=g,h.needsUpdate=_,r.value=1}return{texture:t.texture,ready:r,compile:a,render:o,dispose:()=>t.dispose()}}var{cols:Zn,rows:Qn}=he,$n=.8,er=16,tr=.018,nr=.955,rr=1024,ir=128,ar=48,or=.4,sr=class{reads;paint;target=new A(rr,rr,{minFilter:S,magFilter:T,wrapS:D,wrapT:D,depthBuffer:!1,generateMipmaps:!0});quad;drawn=!1;constructor(e){this.target.texture.name=`Meadow / strands`,this.reads={furTile:{value:this.target.texture},furTileSide:{value:ir*Ie.spacing}},this.paint=new b({name:`Meadow / strands`,glslVersion:x,uniforms:e,blending:0,depthTest:!1,depthWrite:!1,vertexShader:`in vec3 position; void main(){gl_Position=vec4(position,1.);}`,fragmentShader:`
        precision highp float;
        precision highp int;
        #define texture2D texture
        ${Je}
        out vec4 strand;
        const float STRANDS=${ir}.;
        void main(){
          float spacing=furShape.y, side=STRANDS*spacing, around=floor(side/furClump.x+.5), size=side/around;
          vec2 at=gl_FragCoord.xy/${rr}.*side;
          // The clump grid, bent a little as the full coat's, in waves that fit into the picture.
          vec2 cp=at/size+.22*sin(at.yx*(6.2831853*floor(around*.43+.5)/side)+vec2(1.3,4.1)), ci=floor(cp);
          float r1=8., r2=8.;
          vec2 toCentre=vec2(0.);
          vec4 clump=vec4(0.);
          for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
            vec2 id=ci+vec2(i,j);
            vec4 own=furHash(mod(id,around),5u);
            vec2 to=id+.5+(own.xy-.5)*.8-cp;
            float r=length(to);
            if(r<r1){r2=r1;r1=r;toCentre=to;clump=own;}else r2=min(r2,r);
          }
          float clumpTop=1.-furClump.w*clump.x, seam=smoothstep(0.,.07,(r2-r1)*size);
          strand=vec4(0.,.5,.5,.5);
          int levels=${ar};
          for(int k=0;k<levels;k++){
            float h=1.-float(k)/${ar}.;
            if(h>clumpTop)continue;
            float pull=furClump.y*h, open=mix(1.,seam,furClump.z*h);
            vec2 root=at-toCentre*size*pull/(1.-pull)-(clump.zw-.5)*2.*furClump2.x*${or}*h*h, cell=root/spacing, cell2=cell+.5;
            vec4 q1=furHash(mod(floor(cell),STRANDS),1u), q2=furHash(mod(floor(cell2),STRANDS),3u);
            vec2 rank=vec2(q1.z,q2.z), tops=(1.-furShape2.x*rank*rank)*clumpTop, along=h/tops;
            vec2 radius=.5*furShape.z*mix(1.-along,sqrt(max(vec2(0.),1.-along*along)),furShape.w)*(.8+.4*vec2(q1.w,q2.w))*open;
            vec4 centre=(vec4(q1.xy,q2.xy)-.5)*.36+(fract(vec4(q1.zw,q2.zw)*7.31)-.5)*.5*along.xxyy*along.xxyy;
            vec4 o=vec4(fract(cell),fract(cell2))-.5-centre;
            vec2 r=vec2(dot(o.xy,o.xy),dot(o.zw,o.zw))/max(radius*radius,1e-5);
            bool in1=h<=tops.x&&r.x<1., in2=h<=tops.y&&r.y<1.&&(!in1||along.y>along.x);
            if(!in1&&!in2)continue;
            float best=in2?along.y:along.x, d=in2?r.y:r.x;
            vec2 off=in2?o.zw/max(radius.y,1e-3):o.xy/max(radius.x,1e-3);
            float bright=(1.+furColour.w*((in2?q2.w:q1.w)*2.-1.+.6*(clump.y*2.-1.)));
            strand=vec4(h,.5*bright,.5+.5*off*.75*sqrt(max(0.,1.-d)));
            break;
          }
        }`}),this.quad=new k(new L().setAttribute(`position`,new h(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.paint),this.quad.frustumCulled=!1}draw(e,t){this.drawn||(this.drawn=!0,Ne(this.target,e,this.quad,t))}dispose(){this.target.dispose(),this.quad.geometry.dispose(),this.paint.dispose()}},cr=e=>`
  float furHit=0.;
  vec2 furSide=vec2(0.);
  if(furLen<.012)discard;
  vec3 here;
  {
    const float H=${$n.toFixed(3)};
    float side=furTileSide;
    here=vec3(furRoot+furLeans*H*H,rootY+furRises*H).xzy;
    vec3 toEye=isOrthographic?vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z):vViewPosition*mat3(viewMatrix);
    vec2 slant=toEye.xz/max(toEye.y,.2*length(toEye)), sight=slant*furRises;
    vec2 uvRoot=furRoot/vec2(${Zn}.,${Qn}.);
    vec4 fur=texture2D(furMap,uvRoot);
    // Under a liquid the coat stays below the surface, bar a few round clumps that stand out of black shallows.
    if(furWet>.001){
      float ground=(rootY-.004)*2.;
      vec3 goo=furLiquid(flood,furRoot,ground), pool=furLiquid(furPool,furRoot,ground);
      float depth=max(goo.y,pool.y)/2.;
      if(max(goo.x,pool.x)>.98&&H*furLen>max(0.,depth*.85-.0015)){
        vec2 p=furRoot/furClump.x, id=floor(p);
        vec4 own=furHash(id,5u);
        if(depth>=.16||goo.x<pool.x||own.y>=furTrim.y||length(p-id-.5-(own.xz-.5)*.3)>.35)discard;
      }
    }
    // Which of the picture's smaller copies: by the finer of the pixel's two sides, or strands blur along the line of sight.
    vec2 rx=dFdx(furRoot), ry=dFdy(furRoot);
    float lod=.5*log2(max(1e-8,min(dot(rx,rx),dot(ry,ry))))+log2(${rr}./side);
    // From the tips down. The root of what is at height h: furRoot, moved by the lean and along the line of sight.
    vec2 foot=furRoot+furLeans*H*H-sight*H;
    float stride=clamp(${tr.toFixed(4)}/max(length(sight+furLeans),1e-3),.01,.1), h=1., above=0.;
    vec4 strand=vec4(0.);
    int steps=${er};
    for(int k=0;k<steps;k++){
      h-=stride;
      strand=textureLod(furTile,(foot+sight*h-furLeans*h*h)/side,lod-.5);
      if(strand.r>=h)break;
      above=h-strand.r;
    }
    // The last step stands within the strand that was met: that is where its own colour is, not at its edge, which mixes it
    // with those behind. How high up it was met lies between the last two steps.
    vec2 at=foot+sight*h-furLeans*h*h;
    float in1=max(0.,strand.r-h);
    h=min(1.,h+stride*in1/max(in1+above,1e-4));
    vec2 uv=at/vec2(${Zn}.,${Qn}.);
    // Where the grass ends its strands thin out.
    float thick=smoothstep(0.,.6,textureLod(furMap,uv,0.).r*furGreen(uv));
    if(strand.r<1.15*(1.-thick))discard;
    furHit=h;
    furOn=vec4(slant.x,1.,slant.y,0.)*((h-H)*furRises*2.);
    furSide=(strand.ba*2.-1.)+.55*furBend*h;
    vec3 ground=${e};
    if(albedoReady>.5){
      vec3 baked=textureLod(grassAlbedo,vec2(uv.x,1.-uv.y),0.).rgb;
      ground=baked*baked;
    }
    vec3 warm=vec3(1.+.09*furColour.z,1.+.05*furColour.z,1.-.16*furColour.z);
    float tip=smoothstep(.45,1.,h/max(strand.r,.1))*smoothstep(.25,.9,h);
    vec3 col=ground*(${nr}*2.*strand.g)*mix(vec3(1.),(1.+furColour.y)*warm,tip);
    col*=1.+furWind2.z*furGust*smoothstep(.35,1.,h);
    col*=mix(vec3(1.),vec3(1.1,1.09,.9),furTint.w*(fur.b*2.-1.));${Te?`col*=floorTint(uv);`:``}
    float turn=furTint.x, ct=cos(turn), st=sin(turn);
    vec3 axis=vec3(.57735);
    col=col*ct+cross(axis,col)*st+axis*dot(axis,col)*(1.-ct);
    float luma=dot(col,vec3(.2126,.7152,.0722));
    col=max(vec3(0.),mix(vec3(luma),col,furTint.y))*furTint.z;
    // Flowers: the full coat's, on one plane just under the tips.
    if(furLen>.6*furShape.x&&furFlower.x>0.){
      vec2 fp=(foot+sight*.95-furLeans*.9)/furFlower.z, fi=floor(fp);
      vec4 fq=furHash(fi,9u);
      vec2 fo=(fp-fi-.5-(fq.yz-.5)*.45)*furFlower.z/(.5*furFlower.y);${Se}
      float r=length(fo);
      if(r<1.){
        if(r<.62+.38*cos(5.*atan(fo.y,fo.x)+6.2832*fq.w)&&${we}>.5){
          col=${Ae}(fi,fq,r);
          furHit=.95;
        }
      }
    }
    diffuseColor.rgb=col*contactLight;
  }
`,lr=`
  uniform float furGlow;
  struct PhysicalMaterial{vec3 diffuseColor;};
  void RE_Direct_Light(const in IncidentLight light,const in vec3 at,const in vec3 n,const in vec3 toEye,const in vec3 coat,const in PhysicalMaterial material,inout ReflectedLight lit){
    float up=dot(n,light.direction), through=max(0.,dot(-toEye,light.direction));
    through*=through;
    lit.directDiffuse+=(max(0.,up)*.96+furGlow*(.5*max(0.,-up)+through*through)*smoothstep(.3,1.,furHit))*light.color*BRDF_Lambert(material.diffuseColor);
  }
  void RE_IndirectDiffuse_Light(const in vec3 irradiance,const in vec3 at,const in vec3 n,const in vec3 toEye,const in vec3 coat,const in PhysicalMaterial material,inout ReflectedLight lit){
    lit.indirectDiffuse+=(irradiance*.96+vec3(.125,.149,.224))*BRDF_Lambert(material.diffuseColor);
  }
  #define RE_Direct RE_Direct_Light
  #define RE_IndirectDiffuse RE_IndirectDiffuse_Light
`,ur=/#ifdef STANDARD(?=\s+float dotNVms)/;function dr(e){if(!ur.test(e))throw Error(`Light coat: three works its shine out elsewhere now`);return e.replace(ur,`#ifdef LIGHT_SHINES`)}function fr(e,t,n=`vec3(.16,.29,.07)`){let r=new R({roughness:1,metalness:0});return r.name=`Meadow / light coat`,r.customProgramCacheKey=()=>r.name,r.onBeforeCompile=r=>{Object.assign(r.uniforms,Re(e,t),t.blooms,t.strands);let i=l?`varying vec2 furTilts;
`:``,a=`float top=shells-float(gl_InstanceID)*furClump2.y;
  float h=top/shells;`;if(!Le.includes(a))throw Error(`Light coat: the coat's layers have moved`);r.vertexShader=(i&&`attribute vec2 furTilt;
`+i)+$e+r.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=vec3(0.,1.,0.);`+(i&&`furTilts=furTilt;`)).replace(`#include <begin_vertex>`,Le.replace(a,`float h=${$n.toFixed(3)};`)),r.fragmentShader=i+Ge+Ue+`uniform sampler2D furTile, furBlooms, flood;
uniform float furTileSide;
`+Ye+ze+r.fragmentShader.replace(`#include <envmap_common_pars_fragment>`,``).replace(`#include <envmap_physical_pars_fragment>`,``).replace(`#include <lights_physical_pars_fragment>`,`float furLit;`).replace(`#include <shadowmap_pars_fragment>`,Me.replace(`#include <shadowmap_pars_fragment>`,tt(m.shadowmap_pars_fragment))+`
float furHit;
vec4 furOn;`+lr).replace(`#include <color_fragment>`,cr(n).replace(`float furHit=0.;`,``)).replace(`#include <normal_fragment_begin>`,Ke).replace(`#include <lights_physical_fragment>`,`PhysicalMaterial material;material.diffuseColor=diffuseColor.rgb;`).replace(`#include <lights_fragment_begin>`,He.replace(`#include <lights_fragment_begin>`,dr(m.lights_fragment_begin))).replace(`#include <lights_fragment_maps>`,``),ke(r,t.damp,Zn,Qn,`1.`,`1.`,`coat`),ve(r,!0,!0)},r}var pr=class{material;strands;constructor(e,t,n,r){this.strands=new sr(t),this.material=fr(e,{...n,blooms:r.reads,strands:this.strands.reads})}get paint(){return this.strands.paint}layers(e,t,n){return this.strands.draw(t,n),1}dispose(){this.strands.dispose(),this.material.dispose()}},{cols:J,rows:Y}=he,{max:mr,min:hr,sin:X,cos:Z,floor:gr,PI:_r}=Math,vr=globalThis.location?.search?new URLSearchParams(globalThis.location.search):void 0,yr=globalThis.document?.documentElement.dataset.grass===`lab`||vr?.has(`grasslab`)===!0,br=vr?.get(`grass`),xr={clumps:br===`clumps`,fur:yr||br===`fur`||br===`light`||br!==`lawn`&&br!==`clumps`&&fe(`grass`)>1,lab:yr},Sr=yr||!!br,Cr=()=>Sr?!yr&&br===`light`:fe(`grass`)===2,wr=class e{roots=[];shapes=[];phases=[];bounds=new y;plant(e,t,n,r,i,a,o,s){this.roots.push(e,t,n,r),this.shapes.push(i,a,o,s);let c=1.12*e-.37*n+.66*X(n*1.67+e*.69),l=1.87*c+n*1.72;this.phases.push(X(c)*32767,Z(c)*32767,X(l)*32767,Z(l)*32767);let{min:u,max:d}=this.bounds;u.set(hr(u.x,e),hr(u.y,t),hr(u.z,n)),d.set(mr(d.x,e),mr(d.y,t),mr(d.z,n))}shuffle(e){let t=V(e),n=this.roots.length/4;for(let e=n-1;e>0;e--){let n=gr(t()*(e+1));for(let[t,r]of[[this.roots,4],[this.shapes,4],[this.phases,4]])for(let i=0;i<r;i++){let a=e*r+i,o=n*r+i,s=t[a];t[a]=t[o],t[o]=s}}}split(t,n){let r=Array.from({length:t*n},()=>new e),{roots:i,shapes:a}=this;for(let e=0;e<i.length;e+=4){let o=hr(t-1,gr(i[e]*t/J));r[hr(n-1,gr(i[e+2]*n/Y))*t+o].plant(i[e],i[e+1],i[e+2],i[e+3],a[e],a[e+1],a[e+2],a[e+3])}return r.filter(e=>e.roots.length)}batch(e,t,n,r){let i=new O;if(r){i.setIndex(r.index);for(let e of[`position`,`color`,`normal`,`tier`,`foot`])i.setAttribute(e,r.getAttribute(e))}else i.setIndex(e.idx),i.setAttribute(`position`,new w(e.pos,3)),i.setAttribute(`color`,new w(e.colour,3)),i.setAttribute(`normal`,new w(e.normals,3)),i.setAttribute(`tier`,new w(e.tiers,1)),i.setAttribute(`foot`,new w(e.feet,2));i.setAttribute(`gustPhase`,new P(new Int16Array(this.phases),4,!0)),i.instanceCount=this.roots.length/4,i.setAttribute(`tuft`,new P(new Float32Array(this.roots),4)),i.setAttribute(`sweep`,new P(new Float32Array(this.shapes),4)),i.boundingBox=this.bounds.expandByScalar(1.3),i.boundingSphere=i.boundingBox.getBoundingSphere(new M);let a=new k(i,t);return a.name=n,a.receiveShadow=!0,a.raycast=()=>{},a}},Tr=class{pos=[];colour=[];normals=[];idx=[];tier=0;tiers=[];feet=[];footX=0;footZ=0;point(e,t,n,r,i,a){return this.feet.push(this.footX,this.footZ),this.tiers.push(this.tier),this.pos.push(e,t,n),this.colour.push(r,i,a),this.normals.push(-.05*r,1,.08*(i-.5)*r),this.pos.length/3-1}leaf(e,t,n,r,i,a,o,s){this.footX=e,this.footZ=t;let c=this.point(e,-.055,t-r*.79,0,0,o);this.point(e+.14*n,.12*i,t+r*.9,.1,1,o),s&&(this.point(e+.34*n,.68*i,t+.29*a-r*.94,.48,0,o),this.point(e+.43*n,.76*i,t+.33*a+r*.84,.58,1,o),this.idx.push(c,c+1,c+2,c+2,c+1,c+3));let l=this.point(e+n,i,t+a,1,.58,o);this.idx.push(l-2,l-1,l)}};function Er(){let e=new Tr,t=V(230167);for(let[n,r]of[[0,6,9,15],[3,12,5,10],[8,14,1,7],[2,4,11,13]].entries()){e.tier=n;for(let n of r){let r=gr(n/4),i=(n%4-1.5+.7*(t()-.5))*.46-.23,a=(r-1.5+.73*(t()-.5))*.46;e.leaf(i,a,.72+.55*t(),.072+.038*t(),.68+.46*t(),(t()-.5)*.27,.1+.81*t(),n===0||n===10)}}return e}function Dr(){let e=new Tr;function t(t,n,r,i,a){let o=e=>({x:t+r*e*(.24+.76*e),y:i*(1.75*e-.75*e*e)-.014,z:n+a*e}),s=-1;for(let t=0;t<=10;t++){let n=t*.1,r=o(n),i=.016-.009*n,a=e.point(r.x-i,r.y+i*.3,r.z,n,.24,2);if(e.point(r.x+i*.62,r.y-i*.6,r.z-i,n,.54,2),e.point(r.x+i*.62,r.y-i*.6,r.z+i,n,.9,2),s>=0)for(let t=0;t<3;t++){let n=(t+1)%3;e.idx.push(s+t,s+n,a+t,a+t,s+n,a+n)}if(s=a,t<7)continue;let c=t%2==0?1:-1,l=t===10?.84:1,u=c*l*(t===10?.033:.113),d=(t,i,a,o)=>e.point(r.x+t*l,r.y+i*l,r.z+u*a,n,o,3),f=d(0,0,0,.4);d(.084,.024,.72,.26),d(.108,.06,.48,1),d(.12,.022,.13,.73),d(.209,.025,.97,.61),e.idx.push(f,f+1,f+2,f,f+2,f+3,f+1,f+4,f+2,f+2,f+4,f+3)}}t(-.18,-.086,.81,.98,-.161),t(.014,.103,.9,.72,.122);for(let t=0;t<7;t++)e.leaf((t%3-1)*.14,(t-3)*.06,.54+.21*X(t*4.4),.04,.42+.14*Z(t*2),.12*X(t),.72,!0);return e}function Or(){let e=new Tr,t=V(7999941),n=[],r=[],i=[0,.36,.7],a=[],o=0;for(let e=0;e<14;e++){let n=e>=4,r=n?(e-4+.15+.7*t())*2*_r/10:(e+t()*.6)*2*_r/4,s=n?.1+.17*t():.07*t(),c=n?.5+.42*t():.1+.16*t(),l=n?.66+.3*t():1.05+.2*t(),u=n?.16+.2*t():.03*t(),d=n?.27+.08*t():.23+.05*t(),f=[Z(r),X(r)],p=[s*f[0],-.05,s*f[1]],m=[p[0]+f[0]*c*.2,l*.92,p[2]+f[1]*c*.2],h=[p[0]+f[0]*c,l-u,p[2]+f[1]*c],g=e=>p.map((t,n)=>(1-e)*(1-e)*t+2*e*(1-e)*m[n]+e*e*h[n]),_=(t()-.5)*.7,v=[-f[1]*Z(_)+f[0]*X(_),0,f[0]*Z(_)+f[1]*X(_)],y=[...i.map(g),g(1)];for(let e of y)o=mr(o,e[1]);a.push({pts:y,side:v,width:[d,d*.8,d*.46],dye:t()})}for(let{pts:t,side:s,width:c,dye:l}of a){let a=e.pos.length/3,u=(e,n)=>{let r=t[e],i=t[hr(3,e+1)],a=t[mr(0,e-1)],o=[i[0]-a[0],i[1]-a[1],i[2]-a[2]],c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]];c[1]<0&&(c=c.map(e=>-e));let l=Math.hypot(...c)||1;c=c.map((e,t)=>e/l+s[t]*n*.55);let u=[r[0]*1.2,.85,r[2]*1.2],d=Math.hypot(...u);c=c.map((e,t)=>.45*e+.55*u[t]/d);let f=Math.hypot(...c);return c.map(e=>e/f)};for(let n=0;n<3;n++)for(let r of[-1,1]){let a=t[n],d=c[n]*.5*r,f=e.point(a[0]+s[0]*d,a[1]/o,a[2]+s[2]*d,i[n],r<0?0:1,l);e.normals.splice(3*f,3,...u(n,r))}let d=e.point(t[3][0],t[3][1]/o,t[3][2],1,.5,l);e.normals.splice(3*d,3,...u(3,0));let[f,p,m,h,g,_]=[0,1,2,3,4,5].map(e=>a+e);n.push(f,p,d),r.push(f,p,m,m,p,h,m,h,g,g,h,_,g,_,d)}return e.idx.push(...n,...r),{sprig:e,simple:n.length,full:r.length}}function kr(e,t,n,r=!1,i){let a=new wr,o=new wr,s=r?128:112,c=r?88:75;for(let l=0;l<c;l++)for(let u=0;u<s;u++){let d=l*s+u,f=Math.imul(d+66,0x9e3779b1),p=V(Math.imul(f^f>>>16,569420461)),m=(u+.5+.38*(p()-.5))*J/s,h=(l+.5+.38*(p()-.5))*Y/c,g=e(m*2,h*2);if(g<=(r?.22:0)||!r&&g/2%.75!=0||t(m*2,h*2)!==`shelf`)continue;let _=g/2,v=(n,i)=>n>=0&&n<J&&i>=0&&i<Y&&Math.abs(e(n*2,i*2)-g)<=(r?.127:0)&&t(n*2,i*2)===`shelf`,y=e=>v(m-e,h-e)&&v(m+e,h-e)&&v(m-e,h+e)&&v(m+e,h+e);if(!y(.21))continue;let b=.42*X(.74*m+.4*h)+.27*Z(1.59*h-.5*m)+.38*Z(.65*h-.52*m),x=.5+.24*X(.67*m+.84*h+2*b)+.26*Z(1.44*h-.57*m),S=.5+.5*X(3.2*(h+.4*m+b)+.56*X(1.8*m-h)),C=.49*x+.51*S,w=(.045+.038*C)*(.9+.2*p())*(1+1.1*(i?.at(m,h)??0)),T=-.36+.245*b+.2*(p()-.5)+.07*X(m*2.7+h),E=(.91+.18*p())*(p()<.5?1:-1),D=y(.54)?.216+.021*C:y(.37)?.164:.099,O=Z(T),k=X(T);a.plant(m,_,h,w,D*O,D*k,E,C*.83+.17*p());let A=gr(l/8)*(s/8)+gr(u/8),j=Math.imul(A+141,0x7183bba3)>>>0;if(u%8!=1+j%6||l%8!=1+(j>>>8)%6||!y(.44)||y(1.62)&&p()>(r?.21:.135))continue;let M=.4+.23*p(),N=.47+.27*p(),P=m+M*1.27*O,F=h+M*1.27*k;v(P,F)&&v(P+.34*k,F-.34*O)&&v(P-.34*k,F+.34*O)&&(o.plant(m,_,h,N,M*O,M*k,E,.35+.65*p()),n(m,h,_,.33,82))}return{lawn:a,oats:o}}function Ar(e,t,n){let r=new wr,i=.33,a=Math.ceil(J/i),o=Math.ceil(Y/i);for(let s=0;s<o;s++)for(let o=0;o<a;o++){let c=s*a+o,l=Math.imul(c+911,739982445),u=V(Math.imul(l^l>>>15,0x5bd1e995)),d=(o+.5+.84*(u()-.5))*i,f=(s+.5+.84*(u()-.5))*i;if(d<.2||f<.2||d>J-.2||f>Y-.2)continue;let p=n.at(d,f);if(u()>.035+.93*jr(.06,.5,p))continue;let m=e(d*2,f*2);if(m<=.22||t(d*2,f*2)!==`shelf`)continue;let h=(n,r)=>n>=0&&n<J&&r>=0&&r<Y&&Math.abs(e(n*2,r*2)-m)<=.127&&t(n*2,r*2)===`shelf`,g=(.16+.2*p)*(.85+.3*u()),_=g*.72;if(!h(d-_,f-_)||!h(d+_,f-_)||!h(d-_,f+_)||!h(d+_,f+_))continue;let v=(.14+.4*p)*(.78+.44*u()),y=u()*2*_r;r.plant(d,m/2,f,v,g*Z(y),g*X(y),u()<.5?1:-1,u())}return r.shuffle(0x6d2b79f5),r}var jr=(e,t,n)=>B.smoothstep(n,e,t);function Mr(e,t){let n=t.matrixWorld.elements,r=e.matrixWorld.elements,i=t.projectionMatrix.elements,a=Math.abs(i[0]*r[0]);if(i[15]===1)return a;let o=Math.abs(n[13]-r[13]);return a*Math.abs(n[9])/mr(.01,o)}var Nr=`
  vec2 fieldSize=vec2(${J}.,${Y}.);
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
  contactLight=${Ve(`pad`,`push`)};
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
  // Under tall clumps the short pile sits in their shade.
  turf*=1.-.3*texture2D(grassTall,p/vec2(${J}.,${Y}.)).r;
  diffuseColor.rgb=turf;
`}var Ir=`
  float tussockSpan(vec3 p){
    float scale=length(modelMatrix[0].xyz);
    if(projectionMatrix[2][3]==0.)return projectionMatrix[0][0]*scale;
    return projectionMatrix[0][0]*scale/max(-(modelViewMatrix*vec4(p,1.)).z,.1);
  }
`,Lr=`
  vec3 objectNormal=normal;
  {
    vec2 dir=normalize(sweep.xy);
    vec2 n=normal.xz*vec2(1.,sweep.z);
    objectNormal=vec3(mat2(dir,-dir.y,dir.x)*n,normal.y).xzy;
  }
  #ifdef USE_TANGENT
    vec3 objectTangent=vec3(tangent.xyz);
  #endif
`,Rr=`
  vec2 fieldSize=vec2(${J}.,${Y}.);
  vec2 uvRoot=tuft.xz/fieldSize;
  float t=color.r, bend=t*t;
  float near=tussockSpan(tuft.xyz);
  float density=mix(tussockLod.z,1.,smoothstep(tussockLod.x,tussockLod.y,near));
  float keep=1.-smoothstep(density-.12,density,rank);
  vec4 pad=texture2D(pads,uvRoot);
  float load=pad.r;
  float pressed=smoothstep(.015,.84,load);
  vec2 push=(pad.ba*255.-128.)/127.;
  contactLight=${Ve(`pad`,`push`)};
  float clip=1.-smoothstep(.55,.9,load);
  vec2 blade=position.xz;
  blade.y*=sweep.z;
  mat2 lay=mat2(sweep.xy,-sweep.y,sweep.x);
  vec2 reach=lay*blade;
  float rise=position.y*tuft.w;
  // The whole meadow is combed one way, like the lawn's nap, so it reads
  // as wind-swept. A gust leans the tips further; the cross breeze rocks them.
  float wind=dot(gustPhase,air);
  reach+=(vec2(.936,-.352)*(.34+.1*wind)+crosswind*1.6)*pow(t,1.5)*tuft.w;
  rise*=1.-.07*max(wind,0.)*bend;
  // Feet and foundations lay the clump down and away from them.
  reach+=push*bend*min(.34,.1+tuft.w*.6);
  rise*=1.-.9*pressed;
  // The goo's edge combs the clump outward, then the sheet mats it flat.
  vec4 front=napFront(tuft.xyz);
  if(front.z>0.){
    reach+=front.xy*bend*front.z*(.06+.3*tuft.w);
    rise*=1.-.6*front.z;
  }
  reach*=1.-.45*front.w;
  rise=mix(rise,-.02,front.w);
  float grow=keep*clip;
  vec3 transformed=tuft.xyz+grow*vec3(reach.x,rise,reach.y);
  here=transformed;
  rootY=tuft.y;
  fiber=vec4(color,sweep.w);
  vec3 soil=texture2D(grassAlbedo,vec2(tuft.x/fieldSize.x,1.-tuft.z/fieldSize.y)).rgb;
  rootColour=soil*soil;
`,zr=`
  #include <project_vertex>
  fidelity=smoothstep(.0016,.008,near*length(sweep.xy))*grow;
`;function Br(e,t){return`
  vec3 ground=rootColour;
  if(albedoReady<.5){
    vec2 p=here.xz;
    ${t}
    ground=diffuseColor.rgb;
  }
  float s=fiber.r;
  // A clump is dark at heart: the sky never reaches its roots. The shade
  // low down is cool, lit by sky; the tips are lighter and catch the sun.
  // No warm paint on the tips: the sun's own colour warms them (try 03E).
  float ao=mix(.3,1.,smoothstep(.0,.8,s));
  vec3 blade=ground*ao*mix(vec3(.84,.94,1.1),vec3(1.),smoothstep(.0,.5,s));
  float tip=smoothstep(.4,1.,s);
  vec3 sun=${e?`vec3(1.24,1.3,1.02)`:`vec3(1.3,1.32,1.)`};
  blade=mix(blade,blade*sun+vec3(.03,.035,.01),tip*(.35+.55*fiber.b));
  blade*=(.8+.4*fiber.b)*(.9+.2*fiber.a);
  diffuseColor.rgb=mix(ground,blade,.1+.9*fidelity)*contactLight;
`}function Vr(e,t,n=!1,r=at(n),i=!1,a={}){let o=!!a.atlas,s=Oe(o?1:4,St);s.pins(e.pins);let c={value:null},l={value:null},u={value:0},d={value:null},f={value:0},p=new R({roughness:.92,side:2,vertexColors:!0}),m={value:new F},h={value:new te},g={value:4},_={value:null};p.name=`Whistlepine / velvet sward`+(n?` / jade`:``),p.customProgramCacheKey=()=>p.name+(i?` / sculpted`:``),p.onBeforeCompile=e=>{Object.assign(e.uniforms,{air:m,crosswind:h,pileLevel:g,flood:d,floodTime:f,pads:{value:s.texture},finishMask:{value:t},groundPigment:{value:nt()},grassTall:_});let a=`varying vec3 here; varying vec4 fiber; varying float fidelity; varying vec3 contactLight; varying float rootY;
`;e.vertexShader=a+Ze+`attribute vec4 tuft, sweep, gustPhase; attribute float tier; uniform vec4 air; uniform vec2 crosswind;
attribute vec2 foot; uniform float pileLevel; uniform sampler2D pads;
`+e.vertexShader.replace(`#include <begin_vertex>`,Nr).replace(`#include <project_vertex>`,Pr),e.fragmentShader=a+`uniform sampler2D finishMask, groundPigment, grassTall;
`+e.fragmentShader.replace(`#include <color_fragment>`,Fr(n,r)).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),i&&(ke(e,c,J,Y,`1.`,`1.`,`grass`),e.vertexShader=`uniform sampler2D uDamp;
`+e.vertexShader.replace(`here=transformed;`,`
        float film=texture2D(uDamp,tuft.xz/vec2(${J}.,${Y}.)).g;
        transformed.y=mix(transformed.y,tuft.y-.005,film);
        here=transformed;`)),ve(e,!0,i)};let v=i&&!o&&xr.clumps,y=i&&xr.fur,b=v||y?Xn(o?1:void 0):void 0,x,S,C,w,T,E={value:new z(.02,.04,.3)},D,O=new R({roughness:.9,side:2,vertexColors:!0});O.name=`Meadow / tall clumps`+(n?` / jade`:``),O.customProgramCacheKey=()=>O.name,O.onBeforeCompile=e=>{Object.assign(e.uniforms,{air:m,crosswind:h,flood:d,floodTime:f,pads:{value:s.texture},tussockLod:E,grassAlbedo:{value:b?.texture??null},albedoReady:b?.ready??{value:0},finishMask:{value:t},groundPigment:{value:nt()}});let a=`varying vec3 here; varying vec4 fiber; varying float fidelity; varying vec3 contactLight; varying float rootY; varying vec3 rootColour;
`;e.vertexShader=a+Ze+Ir+`attribute vec4 tuft, sweep, gustPhase; attribute float rank; uniform vec4 air; uniform vec3 tussockLod;
uniform vec2 crosswind; uniform sampler2D pads, grassAlbedo; uniform sampler2D uDamp;
`+e.vertexShader.replace(`#include <beginnormal_vertex>`,Lr).replace(`#include <begin_vertex>`,Rr+`
          float film=texture2D(uDamp,uvRoot).g;
          transformed.y=mix(transformed.y,tuft.y-.005,film);
          here=transformed;`).replace(`#include <project_vertex>`,zr),e.fragmentShader=a+`uniform sampler2D finishMask, groundPigment; uniform float albedoReady;
`+e.fragmentShader.replace(`#include <color_fragment>`,Br(n,r)).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),ke(e,c,J,Y,`1.`,`1.`,`grass`),ve(e,!0,i)};let A=[],j={...s.sole,begin(){A.length=0,s.sole.begin()},prop(e,t,n,r,i){A.push(e,t,r*.51),s.sole.prop(e,t,n,r,i)},end(){s.sole.end(),x?.nearProps(A)}},M=()=>{},N,I={eligibleChunks:0,visibleChunks:0,maxShells:o?In.shells:Ie.shells,fieldPixels:0};function L(e,n,r){D?.dispose(),b&&(b.ready.value=0),D=v?Yn(e,n,t.image):void 0,_.value=D?.texture??null,x?.dispose(),S?.dispose(),C?.dispose(),w?.dispose(),C=w=T=void 0,x=y?Fe(e,De(e,n),o?Math.ceil(J/In.chunkTiles):void 0,o?Math.ceil(Y/In.chunkTiles):void 0,o?2:void 0,o?1:void 0):void 0,x&&(_.value=x.texture,x.nearProps(A),I.eligibleChunks=x.chunks.length,I.visibleChunks=o?0:x.chunks.length,I.fieldPixels=x.texture.image.width*x.texture.image.height);let{lawn:j,oats:F}=kr(e,n,r,i,D);if(!j.roots.length)return;let L=j.batch(Er(),p,p.name),ee=!!x&&!Ie.velvet&&!Ie.seedheads&&!xr.lab&&!Pe.hidden;ee&&(L.material=null,L.layers.disableAll());let R=NaN;function te(e,t,n){let r=u.value;r!==R&&(m.value.set(.66*Z(1.95*r),-.66*X(1.95*r),.34*Z(3.2*r),-.34*X(3.2*r)),h.value.set(.073*Z(.8*r),.073*X(.8*r)),R=r);let i=Mr(L,n),a=g.value=1+B.clamp((i-.043)/.019,0,3);L.geometry.setDrawRange(0,x&&!Ie.velvet&&!Pe.hidden?0:a<=1?18:a<=2?36:a<=3?48:60)}L.onBeforeRender=te;let ne=()=>{if(!F.roots.length)return;let e=F.batch(Dr(),p,`Whistlepine / seedheads`);e.onBeforeRender=(t,n,r)=>{te(t,n,r),e.geometry.setDrawRange(0,x&&!Ie.seedheads&&!Pe.hidden?0:1/0)},L.add(e)};ee||ne();let re=()=>{let e=[];return L.parent?.traverse(t=>{(o?t.name===`XL terrain chunks`:t.name===`Quarry wall faces`||t.name===`Quarry grass albedo surface`)&&e.push(t)}),e},ie=(e,t)=>{if(!b||b.ready.value)return;let n=re();n.length&&b.render(e,t,n,L.matrixWorld)},ae=[],oe=async e=>{N=void 0,await e(new k(L.geometry,p)),Pe.hidden=!0,Be(),_.value=null;for(let e of ae)e.visible=!1;L.material=p,L.layers.enable(0),ne()};if(N=void 0,x){let e={pads:s.texture,damp:c,flood:d,floodTime:f,clock:u,albedo:b,pool:l,spill:x.spill,nooks:x.nooks,paintMask:a.paintMask},t=Re(x.texture,e),n=S=new qe(t),r=x,i=()=>C??=new We(r,t,e,n,o?1:void 0),p=()=>w??=new pr(r.texture,t,e,n),m=(e,{material:t,paint:r})=>{e.name=t.name,e.material=t,e.userData.warmMaterials=[r,n.paint]};T=Cr()?p():i(),ee&&!Sr&&(N=e=>{if(fe(`grass`)<=1)return oe(e);let t=Cr()?p():i();if(t===T)return;let n=new k(ae[0].geometry,t.material);return n.receiveShadow=!0,n.userData.warmMaterials=[t.paint],Promise.resolve(e(n)).then(()=>{if(!(Pe.hidden||t!==(Cr()?p():i()))){T=t;for(let e of ae)m(e,t)}})});let h=[];for(let e of x.chunks){let t=new k(e);m(t,T),t.renderOrder=xt.grass,t.receiveShadow=!0,t.raycast=()=>{},t.onBeforeRender=(t,r,i)=>{ie(t,r);let a=Mr(L,i),s=r.overrideMaterial||Pe.hidden||o&&a<In.viewThreshold?0:Xe(a,o?In.shells:void 0);e.instanceCount=s&&T.layers(s,t,i),s&&n.draw(t,i)},o&&(t.userData.terrainGrassBudget=!0,h.push(t)),ae.push(t),L.add(t)}if(o){let e=new z,t=new z,n=new z,r=new z;M=i=>{i.updateMatrixWorld(),L.updateWorldMatrix(!0,!1);let a=Mr(L,i)>=In.viewThreshold&&!Pe.hidden;i.getWorldPosition(e),i.getWorldDirection(t),n.copy(e).addScaledVector(t,mr(0,(e.y-5)/mr(.08,-t.y))),L.worldToLocal(n);let o=a?h.map(e=>(e.geometry.boundingBox.getCenter(r),{o:e,d:(r.x-n.x)**2+(r.z-n.z)**2})).sort((e,t)=>e.d-t.d).slice(0,In.visibleChunks):[],s=new Set(o.map(e=>e.o));I.visibleChunks=s.size;for(let e of h)e.visible=s.has(e)};for(let e of h)e.visible=!1}}if(D){let t=Ar(e,n,D).split(5,4),{sprig:r,simple:i,full:a}=Or(),o;for(let e of t){let t=e.batch(r,O,O.name,o),n=t.geometry,s=n.instanceCount;o??=n,n.setAttribute(`rank`,new P(Float32Array.from({length:s},(e,t)=>(t+.5)/s),1)),t.onBeforeRender=(e,t,r)=>{ie(e,t);let o=Mr(L,r);n.setDrawRange(o>.05?i:0,o>.05?a:i);let[c,l,u]=E.value.toArray(),d=u+(1-u)*B.smoothstep(o*1.6,c,l);n.instanceCount=Math.min(s,Math.ceil(s*(d+.04)))},L.add(t)}}return L}return{plant:L,hidesLocks:()=>!!T&&T===w&&!Pe.hidden,atlasView:e=>M(e),follow:e=>N?.(e),lodStats:I,clock:u,damp:c,poolField:l,flood:d,floodTime:f,footprint:s.texture,occupy:s.occupy,lines:s.lines,pins:s.pins,advance:s.advance,sole:j,sampleFeet:s.sampleFeet,reset:s.reset,tall:_,albedo:b,groundShade:y?Qe.groundShade:{value:.34},fur:y,dispose:()=>{p.dispose(),O.dispose(),D?.dispose(),x?.dispose(),S?.dispose(),C?.dispose(),w?.dispose(),b?.dispose(),s.texture.dispose()}}}var{cols:Hr,rows:Ur}=he,{cos:Wr,sin:Gr,floor:Kr,round:qr,max:Jr,min:Yr,PI:Xr}=Math,Zr={arch:[-5.49,5.49].map(e=>[e,0,1.24,1.3,.09]),aqueduct:[-8.34,-2.78,2.78,8.34].map(e=>[e,0,1.05,1.25,.09]),column:[[0,0,1.58,1.36,.1]],crescent:[[-2.67,0,1.46,1.38,.1],[.96,.44,.77,.71,.67],[-.24,.12,.52,.56,.47]],seawall:[[-.045,0,4.135,1.09,.1],[4.13,.32,.6,.77,.58]],turf:[[0,0,1.97,1.425,.14]],rock:[[-.48,-.22,1.16,.94,.87],[.88,.37,.9,.72,.68],[-1.34,.66,.48,.5,.46]],tree:[[0,0,.4,.4,.4],[-.65,.14,.53,.51,.5],[.68,.1,.414,.43,.4]],bush:[[-.65,-.26,.53,.4,.39],[.12,.39,.35,.3,.3]],buoy:[[-.33,0,.71,.68,.67],[.61,.12,.51,.51,.5]]},Qr={Base:[0,0,e,e,.092],"Evac pylon":[0,0,1.45,1.05,.06],pylon:[0,0,1.025*.84,1.025*.84,.026],turret:[0,0,.8645,.8645,.023]},$r=.32,ei=.4,ti=12;function ni(e){let t=[],n=[],r=[],i=[],a=[];function o(e,i,a,o,s){t.push(e,i,a),r.push(0,1,0),n.push(o,s,0)}for(let[e,n,r,s,c,l]of[[-.083,.036,.51,.019,-.026,.24],[-.061,.014,.66,.022,-.003,.79],[-.031,.019,.88,.025,.022,.62],[.003,.008,1.1,.023,.024,.94],[.036,.021,.89,.028,.044,.48],[.077,.047,.55,.018,.051,.37]]){let u=t.length/3,d=.089-.034*l;o(e-s*.46,-.013,d,0,l),o(e+s*.54,-.007,d+.005,0,l),o(e+.21*c-s*.81,.52*r,.016+.54*n,.5,l-.18),o(e+.27*c+s*.78,.6*r,.02+.59*n,.56,l+.1),o(e+c,r,n,1,l),a.push(u,u+1,u+4),i.push(u,u+1,u+2,u+2,u+1,u+3,u+2,u+3,u+4)}let s=new O;s.setIndex([...a,...i]),s.setDrawRange(a.length,i.length),s.setAttribute(`position`,new w(t,3)),s.setAttribute(`color`,new w(n,3)),s.setAttribute(`normal`,new w(r,3));let c=new re(new Float32Array(ti*e),ti);return c.setUsage(v),ri(s,c,0),s.instanceCount=0,s.boundingBox=new y(new z,new z(Hr,8,Ur)),s.boundingSphere=s.boundingBox.getBoundingSphere(new M),{g:s,data:c,wide:a.length,near:i.length}}function ri(e,t,n){for(let[r,i]of[`bunch`,`comb`,`age`].entries())e.setAttribute(i,new ae(t,4,n*ti+r*4))}var ii=`
  vec2 normalOut=comb.xy;
  vec2 along=vec2(-normalOut.y,normalOut.x);
  float tip=color.r;
  float t=clamp((seatTime-age.x)/${$r},0.,1.);
  float spring=t*(1.-t);
  float contact=age.y<0.?1.:1.-smoothstep(0.,${ei},seatTime-age.y);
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
`;function ai(e,t,n,r,i,a=!1){let o=new R({roughness:.92,side:2,vertexColors:!0});return o.name=`Whistlepine / gathered velvet`+(r?` / jade`:``),o.customProgramCacheKey=()=>o.name+(a?` / sculpted`:``),o.onBeforeCompile=o=>{Object.assign(o.uniforms,{breeze:e.clock,flood:e.flood,floodTime:e.floodTime,seatTime:i,finishMask:{value:t},groundPigment:{value:nt()},pads:{value:e.footprint}}),xe(o),o.vertexShader=`varying vec3 here; varying vec2 fleece; varying float rootY;
`+Ze+`
      attribute vec4 bunch, comb, age;
      uniform float seatTime, breeze;
    `+o.vertexShader.replace(`#include <begin_vertex>`,ii),o.fragmentShader=`varying vec3 here; varying vec2 fleece; varying float rootY;

      uniform sampler2D finishMask, groundPigment, pads;
      ${Ce}
    `+o.fragmentShader.replace(`#include <color_fragment>`,`
      vec2 p=here.xz;
      ${n}
      vec2 uvPad=p/vec2(${Hr}.,${Ur}.);
      ${Te?`if(floorLeft(uvPad)<.5)discard;`:``}
      vec4 pressure=texture2D(pads,uvPad);
      vec2 napDir=(pressure.ba*255.-128.)/127.;
      float raised=smoothstep(.03,.93,fleece.x);
      vec3 turf=diffuseColor.rgb*${Ve(`pressure`,`napDir`)};
      turf*=1.+raised*(.38*(fleece.y-.58)-.19);
      turf=mix(turf,${r?`vec3(.42,.82,.16)`:`vec3(.46,.69,.047)`},raised*(.12+.31*fleece.y));
      diffuseColor.rgb=turf;
    `).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),a&&ke(o,e.damp,Hr,Ur,`1.`,`1.`,`grass`),ve(o,!0,a)},o}function oi(e,t,n,r,i,a,o,s,c=!1){let l=e(r*2,i*2)/2,u=[];if(l<=0||r<0||i<0||r>=Hr||i>=Ur)return u;let d=Wr(a),f=Gr(a),p=(n,r)=>n>=0&&n<Hr&&r>=0&&r<Ur&&t(n*2,r*2)===`shelf`&&Math.abs(e(n*2,r*2)-l*2)<=(c?.096:0),m=V(Math.imul(qr(r*311),40777)^qr(i*1293));for(let[t,a,h,g,_]of n){let n=r+(t*d+a*f)*o,v=i+(a*d-t*f)*o,y=(h-_)*o,b=(g-_)*o,x=_*o,S=x*Xr*.5;for(let t=0;t<4;t++){let r=[1,0,-1,0][t],i=[0,1,0,-1][t],a=t%2?y:b,o=t%2?b:y,h=2*a+S;if(h<.01)continue;let g=Jr(1,qr(h/.176)),_=h/g;for(let t=0;t<g;t++){let h=_*(t+.37+.26*m()),g=Jr(0,h-2*a)/x,y=r*Wr(g)-i*Gr(g),b=i*Wr(g)+r*Gr(g),S=Yr(h,2*a)-a,C=o*r-S*i+y*x,w=o*i+S*r+b*x,T=n+C*d+w*f,E=v+w*d-C*f,D=y*d+b*f,O=b*d-y*f,k=m()*Xr*2,A=.79+.35*m(),j=(m()-.5)*.088+.058*(-O-.36*D),M=.36+.56*(.5+.24*Gr(T*8.92+E*5.7)+.26*Gr(E*9.7-T*11.3))+.29*m(),N=s*M*(1+.3*(1.3-M));p(T,E)&&p(T+.16*D,E+.16*O)&&p(T+.14*D-.14*O,E+.14*O+.14*D)&&p(T+.14*D+.14*O,E+.14*O-.14*D)&&u.push(T,c?e(T*2,E*2)/2:l,E,N,D,O,Yr(1.13,_/.18)*(.84+.32*m()),j,0,-1,k,A)}}}return u}var si=32,ci=Math.ceil(Hr/si);function li(e,t,n,r,i,a,o,s=!1){let c={value:0},l=ai(e,n,o,a,c,s),u=ni(512),d=!1,f=1/0,p=0,m=!0,h=new k(u.g,l);h.name=l.name,h.receiveShadow=!0,h.visible=!1,h.raycast=()=>{};let g=(t,n,r,i)=>{let{wide:a,near:o}=u;e.hidesLocks()?i.setDrawRange(0,0):Mr(h,r)<.055?i.setDrawRange(0,a):i.setDrawRange(a,o)};h.layers.disableAll();let _=new Map;function v(e){let t=_.get(e);if(!t){let n=new k(new O,l);n.name=l.name,n.receiveShadow=!0,n.raycast=h.raycast,n.onBeforeRender=g,h.add(n),_.set(e,t={part:n,patches:[]})}return t}let b=new z,x=new Map,S=new Map,C=new Map,w=[C,x,S];function T(e,t){let n=new Set,a=c.value;t((t,o,c,l,u,f,h)=>{if(!o)return;n.add(t);let g=e.get(t);if(g&&g.until<0)return;let _=g?.sites??oi(r,i,o,c,l,u,f,h,s);e.set(t,{sites:_,since:m?a-$r:a,until:-1}),m||(p=a+$r),d=!0});for(let[t,r]of e)r.until<0&&!n.has(t)&&(m?e.delete(t):(r.until=a,f=Yr(f,a+ei)),d=!0)}function E(t){e.pins(t),T(x,e=>{for(let{kind:n,at:[r,i]}of t)(n===`Base`||n===`Evac pylon`)&&e(n+`:`+r+`:`+i,[Qr[n]],r,i,0,.5,n===`Base`?.174:.127)})}let D=new WeakMap;function A(e){let{kind:t,at:[n,r],yaw:i,scale:a}=e,o=D.get(e);if(o&&o.kind===t&&o.x===n&&o.z===r&&o.yaw===i&&o.scale===a)return o.key;let s=[t,n,r,i,a].join(`:`);return D.set(e,{kind:t,x:n,z:r,yaw:i,scale:a,key:s}),s}function j(e){T(S,t=>{for(let n of e){let{kind:e,at:[r,i],yaw:a,lift:o,scale:s}=n;!Zr[e]||o>.035*s||o<-.22*s||t(A(n),Zr[e],r,i,a*Xr/180,s/2,Yr(.175,.145*s))}})}let N=[];function P(t){e.occupy(t);let n=0,r=!1;for(let e of t){if(e.kind===`hq`||e.flat||e.motion&&(e.motion.phase===`jump`||e.motion.lift>.03))continue;let t=(e.x+Hr*2*e.z)*2+Number(e.kind===`turret`||e.kind===`water`);N[n]!==t&&(N[n]=t,r=!0),n++}(r||n!==N.length)&&(N.length=n,T(C,e=>{for(let t of N){let n=Math.floor(t/2),r=t%2?`turret`:`pylon`;e(String(t),[Qr[r]],n%(Hr*2)/2,Math.floor(n/(Hr*2))/2,0,.5,r===`turret`?.118:.133)}}))}function F(){let e=0;for(let t of w)for(let n of t.values())e+=n.sites.length/ti;if(e>u.data.count){u.g.dispose();for(let{part:e}of _.values())e.geometry.dispose(),e.geometry=new O;u=ni(2**Math.ceil(Math.log2(e))),h.geometry=u.g}let{g:t,data:n}=u,r=0;for(let{patches:e}of _.values())e.length=0;for(let e of w)for(let t of e.values())t.sites.length&&v(Kr(t.sites[0]/si)+ci*Kr(t.sites[2]/si)).patches.push(t);for(let{part:e,patches:i}of _.values()){let a=r/ti,o=e.geometry,s=o.boundingBox??=new y;s.makeEmpty();for(let e of i){n.array.set(e.sites,r);for(let t=r;t<r+e.sites.length;t+=ti)n.array[t+8]=e.since,n.array[t+9]=e.until,s.expandByPoint(b.fromArray(e.sites,t-r));r+=e.sites.length}if(e.visible=i.length>0,e.visible){o.index=t.index;for(let e of[`position`,`color`,`normal`])o.setAttribute(e,t.attributes[e]);ri(o,n,a),o.instanceCount=r/ti-a,o.boundingSphere=s.expandByScalar(.5).getBoundingSphere(o.boundingSphere??new M)}}h.visible=e>0,t.instanceCount=e,n.clearUpdateRanges(),r&&(n.addUpdateRange(0,r),n.needsUpdate=!0),d=!1}function I(e,t=!1){if(t||f<=e){f=1/0;for(let n of w)for(let[r,i]of n)i.until>=0?t||e>=i.until+ei?(n.delete(r),d=!0):f=Yr(f,i.until+ei):t&&i.since>e-$r&&(i.since=e-$r,d=!0);t&&(p=0)}d&&F()}function L(t,n=!1){let r=e.advance(t,n),i=c.value+=Jr(0,t);return m=n||t<=0,I(i,m&&d||n&&(p>0||f<1/0)),r||p>i||f<1/0}return E(t),{...e,mesh:h,pins:E,place:j,occupy:P,advance:L,reset:()=>{e.reset(),I(c.value,!0)},dispose:()=>{l.dispose();for(let{part:e}of _.values())e.geometry.dispose();e.dispose()}}}var{cols:ui,rows:di}=he,{hypot:fi,ceil:pi,min:mi,max:hi}=Math,gi=()=>0;function _i(e,t,n,i){let a=d(n),o=[],s=0;function c(){o.length>1&&i.push({rim:new $t(o),tier:n}),o=[]}for(let n=1;n<t.length;n++){let i=t[n-1],l=t[n],u=f(i,l);if(u<1e-5)continue;let d=(l[1]-i[1])/u,p=(i[0]-l[0])/u,m=pi(u/.14);for(let t=0;t<m;t++){let[n,f]=r(i,l,(t+.5)/m),h=n+.043*d,g=f+.043*p,_=h<0||h>ui||g<0||g>di?-1.35:e(h*2,g*2)/2,v=e=>{let[t,n]=r(i,l,e/m);return{x:t,z:n,nx:d,nz:p,y:a,floor:_,s:s+u*e/m}},y=o.at(-1);if(y&&(y.nx*d+y.nz*p<.83||Math.abs(y.floor-_)>.39)&&c(),a-_<.19)c();else{if(!o.length)o.push(v(t));else if(y){let e=fi(y.nx+d,y.nz+p);y.nx=(y.nx+d)/e,y.nz=(y.nz+p)/e}o.push(v(t+1))}}s+=u}c()}function vi(e,t,n,a){let o=U(`#ffedc8`),s=U(n.jade?`#9b7955`:`#954f38`),c=U(n.jade?`#e7c696`:`#e99b67`),l=U(`#fff9dc`).multiplyScalar(1.16);for(let u of[`left`,`right`]){let p=u===`left`?`right`:`left`,m=[0];for(let e=1;e<t.length;e++){let n=f(t[e-1][u],t[e][u]);m.push(m[e-1]+n)}let h=m.at(-1);if(h<1e-4)continue;let g=h/hi(1,Math.round(h/1.44)),_=[],v=-1,y=()=>{_.length>1&&a.push({rim:new $t(_),tier:0,road:!0}),_=[]};for(let a=0;a<t.length;a++){let b=t[a],x=b[u],S=b[p],C=f(x,S);if(C<.001){y(),v=-1;continue}let[w,T]=x,E=(w-S[0])/C,D=(T-S[1])/C,O=d(i(e,[w+E*.04,T+D*.04]));b.y-O>.12?_.push({s:m[a],x:w,z:T,nx:E,nz:D,y:b.y,floor:O}):y();let k=t[a-1]??b,A=m[a-1]??0,j=e=>{let t=(e-A)/(m[a]-A||1),i=r(k[u],x,t),d=r(k[p],S,t),f=k.y+(b.y-k.y)*t,_=(t,a,o)=>{let[s,c]=r(i,d,t);return n.push(new z(s,f+a,c),o,e,t*C)},y=mi(e,h-e),w=B.smoothstep(y,0,.62),T=Math.abs(e-g*Math.round(e/g)),E=1-B.smoothstep(T,.005,mi(.032,.19*g)),D=.006+w*mi(.146,.039*C)*(1-.26*E),O=.973+.044*Math.sin(37*Math.floor(e/g)),j=o.clone().multiplyScalar(O).lerp(s,.63*E),M=l.clone().lerp(c,.79*E),N=c.clone().multiplyScalar(u===`right`?.93:.75).lerp(s,.58*E),P=_(.031,.002,s);if(_(.035,D*.8,N),_(.043,D*.972,M),_(.048,D,j),_(.082,D,j),_(.09,D*.955,M),_(.096,D*.78,N),_(.099,.002,s),v>=0)for(let e=0;e<7;e++)n.quad(v+e,P+e,P+e+1,v+e+1);v=P};for(let e=Math.max(1,Math.floor(A/g));e*g<m[a]+.032&&e*g<h-.001;e++){let t=mi(.032,g*.19);for(let n of[e*g-t,e*g,e*g+t])n>A+1e-4&&n<m[a]-1e-4&&j(n)}(!a||m[a]>A+1e-4)&&j(m[a])}y()}}function yi(e,t,n=c(e).quarryShelf,r=!1,i=!1){let a=e.stamps.some(e=>e.flare),o=a?c(e,!1,!1).quarryHeight:t,s=a?u(e):void 0,{tex:l,sheet:d,contact:f,shadeProps:p,floorAt:m}=yt(t),h=at(r),g=li(Vr(e,l,r,h,i,{paintMask:i}),e.pins,l,t,n,r,h,i);return g.sole.bind(m),je(g.footprint,d),{key:(r?`orchard-jade-v1`:`whistlepine-v4`)+(i?`-e2`:``),mask:l,pigment:nt(),footprint:g.footprint,turf:g,shadeProps:e=>{g.sole.begin(),p(e,g.sole.prop),g.sole.end(),g.place(e)},...i?{compile(e){g.albedo?.compile(e),ke(e,g.damp,ui,di,`step(.01,here.y)`,`1.`)}}:{},paint:h+`
      vec4 pressure=texture2D(footprint,p/vec2(${ui}.,${di}.));
      // A soft change of sheen, not a second shadow. It remains readable
      // when the individual blades recede at the strategy camera distance.
      if(here.y>.01){
        vec2 napDir=(pressure.ba*255.-128.)/127.;
        diffuseColor.rgb *= ${Ve(`pressure`,`napDir`)};
      } else diffuseColor.rgb *= 1.-vec3(.51,.42,.27)*pressure.g;
    `,walls:bt(!1,r),road:bt(!0,r),laneUV:!0,detail(i,a){let c=new se,l=new Qt(!0,r),u=new Qt(!1,r);c.name=(r?`Orchard Jade`:`Whistlepine`)+` / contour relief`;let d=[];for(let{tier:e,polygons:t}of i)if(!(e<=0))for(let n of t)for(let t of n)_i(o,t,e,d);for(let t of a)vi(e,t,l,d);let p=hi(.12,mi(1,370/(d.reduce((e,t)=>e+t.rim.length,0)||1)));for(let{rim:e,tier:n,road:r}of d){let i=e.path[0],a=Math.round(i.x*18223+i.z*52089+n*78897),o=s&&!r?(e,t,r)=>s(e,t,n,r):gi;if(_n(l,e,o,V(a),r?void 0:{heightAt:t,contact:f}),!r){if(Fn(u,e,V(a+2297),p),s)for(let t=.08;t<e.length;t+=.18){let n=e.at(t);if(n.floor<-.01)continue;let r=o([n.x,n.z],[n.nx,n.nz],n.floor);r>.03&&f(n.x+n.nx*r,n.z+n.nz*r,n.floor,.57,mi(111,r*131))}Pn(u,e,V(a+5327),p,t,o,f)}}l.count&&c.add(l.mesh()),u.count&&c.add(u.mesh());let m=g.plant(t,n,f);return m&&(m.add(g.mesh),c.add(m)),c}}}function bi(){return new le({name:`Tidecut · mineral wash`,fog:!0,uniforms:oe.clone(p.fog),vertexShader:`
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

      ${_e(`grain`)}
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
    `})}var{sin:Q,cos:xi,PI:Si}=Math,{lerp:Ci,smoothstep:wi}=B,Ti=Si*2,Ei=-2.8,Di=(e,t)=>Math.sign(e)*Math.abs(e)**+t,Oi={x:8.5,y:9,z:-10,width:7.5},ki=class{xyz=[];bed=[];tris=[];add(e,t,n,r,i=!1){let a=this.xyz.length/3;for(let o=0;o<e;o++)for(let e=0;e<t;e++){let[s,c,l,u,d,f]=r(o,e*Ti/t);if(this.xyz.push(s,c,l),this.bed.push(u,d,n,f),!o)continue;let p=a+(o-1)*t+e,m=a+(o-1)*t+(e+1)%t;i?this.tris.push(p,m,p+t,m,m+t,p+t):this.tris.push(p,p+t,m,m,p+t,m+t)}if(!i){let n=a+(e-1)*t;for(let e=1;e<t-1;e++)this.tris.push(n,n+e+1,n+e)}}mesh(e,t){let n=new L;n.setAttribute(`position`,new w(this.xyz,3)),n.setAttribute(`bed`,new w(this.bed,4)),n.setIndex(this.tris),n.computeVertexNormals(),n.computeBoundingSphere();let r=new k(n,t);return r.name=e,r}},Ai=[[8,-3,21.2,-3,-14.1,3.8],[9,2.5,21.5,.4,-14,3.6],[11,6.7,23.8,4,-13.6,3.5],[15,10.2,26.4,7.3,-13.2,3.7],[19,12.6,29.5,9.7,-12.9,3.5],[24,15.1,33.2,11.9,-12.4,3.4],[31,17.5,37,13.3,-12.1,3.1],[39,19.5,41,13.9,-11.4,3],[45,19.6,45,13.3,-11.1,2.95],[50,18.3,48,11.8,-10.9,3.1],[53,15.7,50,9.5,-11,3.3],[55,11.7,51,6.4,-12.1,3.2],[55,6.8,50,3.1,-13.4,3.1],[56,1.8,48,-.6,-14.1,3.35],[58,-3,45,-3,-14.4,3.9]],ji=[[90,-3,96,-3,-17,2.5],[90.5,1.9,96,.1,-17,2.4],[92,4.9,97,3.1,-17,2.3],[95,6.4,98,4.4,-16.5,2.1],[99,7.9,100,4.9,-16,1.9],[103,9.1,102,4.2,-16,1.8],[105,8.5,103,3.1,-16.2,1.95],[106,4,104,.5,-16.6,2.05],[108,-3,104,-3,-17.2,2.35]];function Mi(e,t,n,r){let i=(t.length-1)*4,a=t===Ai,o=a?36:24,s=e=>new ue(t.map(t=>new z(t[e],t[e+1],t[4]))).getPoints(i),c=s(0),l=s(2);e.add(i+1,o,n,(e,n)=>{let o=e/i,s=Math.min(t.length-2,Math.floor(e/4)),u=Ci(t[s][5],t[s+1][5],e/4-s),d=.5+.5*Di(xi(n),.84),f=Di(Q(n),.81),p=.45*Q(o*27+f*1.6)+.29*Q(11*o-2*n)+.26*Q(47*o+n),m=.29*p+.14*xi(o*23-4*n),{x:h,y:g,z:_}=l[e].clone().lerp(c[e],d),v=wi(o,.145,.255)*(1-wi(o,.68,.81)),y=.142+.046*p-.203*Math.exp(-((o-.41)**2)/.0048),b=d-1+y-(1-v)*.5,x=wi(b,-.042,.016),S=.27*x-.09*Math.exp(-((b+.054)**2)*450),C=.97*d+.126*xi(11*o-2.7*d)+.056*p+.063*f+.046*Q(33*o+3*d),w=.765+.235*wi(d,.09,.43)-.17*Math.exp(-((b+.039)**2)*700),T=a?Math.max(0,g-4):0,E=r?h*r.span+r.east:h,D=g+m+x*.21-.35*T,O=_+(u+m+S)*f-.15*(1-d)-.53*T;return[E+m,r?(D-wt)*r.rise+wt:D,O+(r?.forward??0)*T,C,b,w*(a?Pi(E,g,_,void 0,r?.cliffs):1)]},!0)}var Ni=[[-1,1.14],[.02,1.07],[.18,1.01],[.3,.99],[.53,.968],[.61,.96],[.76,.901],[.85,.87],[.89,.873],[.925,.925],[.964,.904],[1,.821],[1.035,.63],[1.054,.31],[1.057,.07]];function Pi(e,t,n,r,i=Li){let a=0;for(let o of i){if(o===r||t>=o[4])continue;let i=(e-o[0])/o[2],s=(n-o[1])/o[3],c=1-wi(i*i+s*s,.69,1.58);a=Math.max(a,c*wi(o[4]-t,0,3.4))}return 1-.225*a}function Fi(e,t,n=Li){let[r,i,a,o,s,c,l,u=0,d=`grass`]=t,f=r*.63+i*.93,p=Math.min(1,a/3,o/3),m=xi(c),h=Q(c),g=d===`grass`,_=p<.8?12:u>.3?20:32,v=g?Ni:[[-1,1.24],[.03,1.01],[.42,.85],[.79,.65],[.96,.43],[1,.09]];e.add(v.length,_,u,(e,c)=>{let[p,_]=v[e],y=.08*Q(3*c+f)+.038*Q(5*c+f*2+p*.65)+.021*Q(7*c-1.6*p),b=.022*Q(8*c+f)*Q(9*p+f),x=g&&s<5?.3:0,S=_*(1+y+b)*(1-x*Math.max(0,p)),C=a*S*Di(xi(c),.83),w=o*S*Di(Q(c),.83),T=C/a,E=.5*Q(5*c+f)+.3*Q(7*c-f)+.2*xi(11*c),D=.102*Q(c*2+p*1.5+f)-.04*Q(c*4+p*2),O=wi(p,.72,1.04),k=p+p*(T*l+.053*Q(3*c+f)*_+(1-O)*D-O*_*.027*E),A=(g?1-.22*Math.exp(-((p-.865)**2)*470):1)+.033*E,j=g?p-.918+.032*E:d===`pebble`?3:-1,M=r+C*m-w*h+.045*a*p*Q(f),N=e===0?Ei:-1.05+(s+1.05)*k,P=i+C*h+w*m+.06*o*p*xi(f);return[M,N,P,p+.124*T+.094*Q(2*c+f+p*1.5)+.025*E,j,A*(u>.2?1:Pi(M,N,P,t,n))]})}function Ii(e,t){let{x:n,y:r,z:i,width:a}=t,o=a/2+.24,s=r-.15,c=[[Ei,.8,1.06],[1,.07,1.04],[s-.5,-.35,1],[s-.15,-.32,1],[s,-.35,.97],[s,-.63,.93]];e.add(c.length,16,0,(e,t)=>{let[r,a,l]=c[e],u=Di(xi(t),.12),d=Di(Q(t),.12);return[n+u*o*l,r,i+a+(d-1)*9*.5,r/s-.1,-1,.86]})}var Li=[[-5.65,-17.75,9.33,8.35,12.3,.12,-.05],[1.52,-14.4,3.26,5.85,9.54,-.07,-.06],[14.9,-15.1,2.8,6,10.2,.09,-.06],[5,-25.5,17,7.3,15.2,.12,-.16],[-15.6,-13.9,11.7,10.3,17,.14,-.29],[-13.65,-2.6,6.45,10.6,9.5,-.17,-.27],[-18.3,9,10.4,13.1,12.9,-.08,.02],[-17.2,20.2,8.4,11.5,9.25,.25,-.086],[-27.5,4.2,11.5,24.5,18.7,-.18,.12],[-20.5,28.2,8.6,8.4,4.75,.29,-.16],[57.9,-15.9,3.3,3.9,5.1,-.2,-.25,.04],[51.96,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[55.4,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[58.9,-13.6,2,2.1,1.6,-.2,-.2,.05,`stone`]],Ri=[[79,-17.5,3.15,2.85,2.45,.19,-.24,.32],[81.1,-17.1,1.91,2.11,1.25,-.15,-.13,.32,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[35.3,-27.1,3.48,2.93,1.84,.15,.13,.41],[59,-37,6.1,4.1,3.1,.02,-.21,.43],[87,-37,2.9,3.25,2.4,.1,-.11,.48],[20.4,-31,9.6,6.8,6,-.19,-.22,.39],[-19,-34,24,16,21,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]];function zi(e){let t=[[Ei,1.06],[-1.05,1],[-.93,.958],[-.74,.905],[-.51,.844],[-.15,.713],[.42,.51],[.72,.34],[.86,.09]];e.add(t.length,80,0,(e,n)=>{let[r,i]=t[e],a=55+29*Q(n);return[-27+(14.36+1.08*xi((a-42)*.38)+9.5*wi(a,59,80))*Di(xi(n),.54)*i,r,55+(a-55)*i,1-i,2,1]})}var Bi=[[-24,68.9,10.7,8.1,3.76,.18,-.15],[-9.9,43,1.16,1.18,-.19,.31,.16,0,`pebble`],[-8.35,48.6,2.19,1.65,.43,.6,-.21,0,`pebble`],[-8.23,53.3,1.14,.91,-.36,-.23,.04,0,`pebble`],[-10.19,55.8,.74,.56,-.58,.54,-.27,0,`pebble`],[-7.74,61.1,1.66,1.3,.06,.62,.18,0,`pebble`]];function Vi(e=bi(),t,n=!0){let r=new se;r.name=`Tidecut coast`;let i=t?.lip??Oi;r.userData.tidecutLip={...i};let a=new ki;Mi(a,Ai,0,t),r.add(a.mesh(`Great arch`,e));let o=new ki;Ii(o,i);let s=t?.cliffs??Li;for(let e of s)Fi(o,e,s);r.add(o.mesh(`Cascade cliffs`,e));let c=new ki;n&&Mi(c,ji,.36);for(let e of t?.islands??Ri)Fi(c,e,s);if(r.add(c.mesh(`Distant arcades`,e)),n){let t=new ki;zi(t);for(let e of Bi)Fi(t,e,s);r.add(t.mesh(`Golden strand`,e))}return r}var{sin:Hi,cos:Ui,min:Wi,max:Gi,hypot:Ki,PI:qi}=Math,{lerp:Ji,clamp:Yi}=B,Xi=[[0,6,9,20,26,34,37,44,55,60],[0,10,14,21,30,34,44,51,60,64,69,82,88,96],[0,9,14,19,30,33,40,52,60],[0,7,18,23,37,44,48,55,65,68,76,80,89,96]],Zi=[[[8,7.2,2.1],[29,13,2.9],[42,4,1.52],[53,8,2.2]],[[8.9,10,2.36],[19,4.7,1.23],[27,10.45,3.07],[33,4.9,2.15],[48,18.75,3.22],[57.5,7.2,1.07],[71,8.5,2.87],[85,5.6,1.5]],[[5,5,1.51],[16,8,2.28],[34,13,2.68],[51,6,1.61]],[[8,11,2.1],[26,7.3,2.74],[42,4.9,1.53],[57,14,3.19],[70,6,1.46],[82,9,2.42]]],Qi=[[16,45],[14,36.5,65,88.4],[23,47],[16,33,72]];function $i(e,t,n,r){let i=(e,n)=>new E(t?n:e),a=i(6369090,8416349),o=i(8602713,0xb19982),s=i(0xb75b40,0xd3b697),c=i(0xe17a46,0xf0d8bc),l=i(0xffb978,0xfff2d6),u=i(0xffda90,0xfffaeb),d=i(7832358,4363052),f=i(0xdac547,0x9aca34),p=i(5329186,1925168),m=i(0xffe682,0xfffbed).multiplyScalar(1.47),{w:h,d:g}=me,_=[[0,0],[0,g],[h,g],[h,0]];for(let[t,i]of Xi.entries()){let[h,g]=_[t],[v,y]=_[(t+1)%4],b=new z(v-h,0,y-g).normalize(),x=new z(-b.z,0,b.x),S=(e,t,n)=>new z(h+b.x*e+x.x*t,n,g+b.z*e+x.z*t),C=x.dot(r),w=b.dot(r),T=V(58614+t*214751),E=T()*qi*2,D=(t,n,r)=>e.point(t,n,.016,-2-r),O=i.map((e,t)=>t===0||t===i.length-1?0:Wi((e-i[t-1])*.64,1.25+1.57*T()+.54*Hi(e+E))),k=e=>1.06+.38*Hi(.32*e+E)+.27*Hi(.61*e+1.39),A=(e,t)=>S(e,Ji(-.13,k(e),t),-.556-3.98*t-.24*(.52+.47*Hi(.46*e+E))*(1-t));function j(t,n,r,i){let d=t[0],f=t[3],p=(d[0]+f[0]+t[1][0]+t[2][0])*.25,m=(d[1]+f[1]+t[1][1]+t[2][1])*.25,h=T(),g=Yi(.65+.45*C+r*.51+.22*(T()-.5),.065,1),_=o.clone().lerp(s,Yi(g*1.35,0,1)).lerp(c,g**2).multiplyScalar(.82+.26*T()),v=e=>_.clone().lerp(o,.55*Gi(0,(e-.44)/.56)).lerp(a,.35*Gi(0,1-e*6)),y=.17*(T()-.41),b=(e,t)=>n+.18*t+Yi(y*(e-p),-.27,.27),S=D(A(p,m).addScaledVector(x,b(p,m)+.084),v(m),h);for(let n=0;n<4;n++){let[r,c]=t[n],[d,f]=t[(n+1)%4],y=(f-c)*3.98,C=d-r,E=Ki(C,y),O=Yi((C*.89-w*y)/E,0,1),k=n===0,j=k?.74+.22*g:O*.54,M=Yi(.89+.22*(C-y*w)/E+.12*(T()-.42),.46,1.32),N=k?_.clone().lerp(l,j).multiplyScalar(1.02):o.clone().lerp(s,.34+O*.6),P=E>2.65?[0,.28+.44*T(),1]:[0,1],F=-1;for(let t of P){let n=t===0||t===1,o=Ji(r,d,t),g=Ji(c,f,t),_=.5+.5*Hi(o*26.7+g*7.9+h*3.1),y=(n?.064:.052)+.052*_,C=Ji(o,p,y),w=Ji(g,m,y),T=(n?.154:.035)*(.36+.84*_),E=A(C,w).addScaledVector(x,b(C,w)-T),O=A(o,g),k=O.clone().addScaledVector(x,Gi(.045,b(o,g)-.18-T)),P=D(O,(g===0?s:a).clone().multiplyScalar(.82),h);D(k,N.clone().multiplyScalar(.79+.17*_),h),D(E,N.clone().lerp(u,j*(n?.47:.82)).multiplyScalar(.9+.15*_),h),D(E,v(w).multiplyScalar(M*(n?.93:1.04)).lerp(l,(i?.25:.12)*j),h),F!==-1&&(e.join(F,P,P+1,F+1),e.join(F+1,P+1,P+2,F+2),e.tris.push(S,F+3,P+3)),F=P}}}for(let t=1;t<i.length;t++){let r=i[t-1],o=i[t],c=D(S(r,0,-.55),s,0);D(S(o,0,-.55),s,0),D(S(o,.39,n-1.6),a,0),D(S(r,.39,n-1.6),a,0),e.join(c,c+1,c+2,c+3);let l=e=>[r-e*O[t-1],e],u=e=>[o-e*O[t],e],d=1.04+.48*Hi(E+t*1.62)+.48*T(),f=.56*Hi(r*.47+E)+.18*(T()-.5);if(o-r<4.2||T()<.34)j([l(0),u(0),u(1),l(1)],d,f,!1);else{let e=.29+.42*T(),t=(T()-.32)*.65,n=Yi(e+t,.19,.85),r=Yi(e-t,.16,.84),i=T()<.72;j([l(0),u(0),u(r),l(n)],d*(i?.53:1),f-.35,!1),j([l(n),u(r),u(1),l(1)],d*(i?1.18:.57),f+.32,!0)}}let M=V(t*93+9158);for(let t=1;t<i.length;t++){let n=i[t-1],r=i[t]-n,a=M(),d=r*(.45+.53*M()),f=n+d*.43+(r-d)*M(),p=.72+M()*1.08,m=M()-.34,h=s.clone().lerp(c,.46+.49*M()),g=0;for(let t of[0,.16,.53,.9,1]){let n=f+(t-.5)*d,r=t===0||t===1,i=p*(r?.18:.75+.22*M()),s=.57+.23*M()+.43*(1-t)*m+(r?.37:0),_=D(S(n+.17,-.05,-.563),h,a);if(D(S(n+.08,i,-s),h.clone().lerp(l,r?.05:.54),a),D(S(n,i+.04,-s-.054),c.clone().lerp(u,r?.07:.66),a),D(S(n-.115,i+.13,-s-.177),h,a),D(S(n-.81,.23,-s-1.04),o,a),g)for(let t=0;t<4;t++)e.join(g+t,_+t,_+t+1,g+t+1);g=_}}function N(t,i,a,d,f,p){let m=T(),h=.79+.23*T(),g=.36*T(),_=f-n>1.3?1.26:.14+.13*T(),v=s.clone().lerp(l,.29),y=l.clone().lerp(c,.64).multiplyScalar(h),b=[[-.78,-.91],[.41,-1],[1,-.38],[.94,.37],[.61,.71],[-.35,1],[-.88,.78],[-1,.35]].map(([e,r])=>{e+=.096*(T()-.5),r+=.14*(T()-.5);let o=Wi(-.57,f+p*e-.23*r+.09*(T()-.5)),s=t+a*.5*e,c=i+d*r;return{cap:S(s,c,o),lip:S(s-a*.012,c+.046*d,o-.084),root:S(s-_,c+g*d,n-.68)}}),x=D(S(t,i,Wi(-.56,f+.11)),y,m);for(let[t,n]of b.entries()){let i=b[(t+1)%b.length],a=i.cap.clone().sub(n.cap).setY(0).normalize(),s=Yi(.76+(a.z*r.x-a.x*r.z),.1,1),c=v.clone().lerp(o,1-s).multiplyScalar(h),l=y.clone().lerp(u,s*.86),d=e=>{let t=D(e.root,o.clone().multiplyScalar(.72*h),m);return D(e.lip,c,m),D(e.cap,l,m),D(e.cap,y.clone().multiplyScalar(.9+.19*T()),m),t},f=d(n),p=d(i);e.join(f,p,p+1,f+1),e.join(f+1,p+1,p+2,f+2),e.tris.push(x,f+3,p+3)}}function P(t,r,i){let d=r>14,f=r<6,p=d?4:r>9?3:f?1:2,m=.36+.61*T(),h=d?3.4:f?2.84:2.63+.58*T(),g=0,_=[0];for(let e=1;e<p;e++)_.push((e+.57*(T()-.5))/p);_.push(1);let v=_.map((e,a)=>{let o=d?.45+2.84*e:i*(.72+.41*e)+.55*(T()-.5),s=d?.23:m*.77,c=4*e*(1-e),l=t+r*(e-.5),u=h+(.42+.64*m)*c-(d?1.32:.67)*e+.77*(T()-.5),f=d?.46-.12*e:Yi(u-.65-1.07*m,.23,1.2),g=d?.32:1,_=(a>0&&a<p?.91:.58)+.39*T();return{back:S(l+_,f,Wi(-.567,n+o+s)),lip:S(l,u,Wi(-.63,n+o-.27*g)),foot:S(l-1.53*_,u+.64,n-.69)}});for(let t=1;t<=p;t++){let r=v[t-1],i=v[t],f=T(),m=t===1||t===p,h=d?.23:1,_=.84+.26*T(),y=.91+.18*T(),b=c.clone().lerp(l,(d?.84:.46)+.14*T()).multiplyScalar(y),S=s.clone().lerp(c,.27+.58*T()).multiplyScalar(y),C=b.clone().lerp(u,.8),w=S.clone().lerp(o,.66),E=(T()-.33)*.57;for(let[t,l]of[0,.068,.26+.46*T(),.925,1].entries()){let u=l===0||l===1,d=t===2,p=(d?.29:u?-.1:.12)+.13*T(),v=r.lip.clone().lerp(i.lip,l).addScaledVector(x,p+E);v.y=Wi(-.605,v.y+.16*(T()-.51)+(u?-.11:0));let y=r.back.clone().lerp(i.back,l),O=v.clone().addScaledVector(x,.041+.057*T());O.y-=.023+.083*T();let k=r.foot.clone().lerp(i.foot,l).addScaledVector(x,d?.28:u?-.47:.02),A=O.clone().lerp(k,.65+.21*(T()-.5)).addScaledVector(x,.09),j=(u?.65:d?1.15:1.07)*_,M=D(y,b.clone().multiplyScalar(u?.78:.97),f);if(D(y.clone().lerp(v,.47+.26*(T()-.5)).addScaledVector(x,u?0:.081),b.clone().multiplyScalar((u?.95:1.09)*_),f),D(v,b.clone().multiplyScalar(u?.91:1.02),f),D(v,C.clone().multiplyScalar(u?.69:d?1.07:.93),f),D(O,C.clone().lerp(c,.42),f),D(O,S.clone().multiplyScalar(j),f),D(A,S.clone().lerp(w,.37*h).multiplyScalar(j),f),D(k,o,f),t)for(let t of[0,1,3,5,6])e.join(g+t,M+t,M+t+1,g+t+1);if(u){let t=D(y.clone().addScaledVector(x,-1.14).setY(n-.81),a,f),r=w.clone().lerp(c,l===1?.06:.32),i=D(y,r,f);D(v,m?S:s,f),D(O,r,f),D(A,o,f),D(k,o,f);for(let n=0;n<4;n++)e.tris.push(t,i+n,i+n+1)}g=M}}}for(let[e,n,r]of Zi[t])P(e,n,r);for(let r of Qi[t]){let t=2.19+T()*.68,i=2.6+2.7*T();N(r,t,i,1.47,n+.46,.17);for(let e of[-1,1])N(r+e*(.39*i+T()*.42),t+.42+.52*T(),.83+1.24*T(),.41+.36*T(),n+.19+.4*T(),-.16);let a=r===36.5||r===45||r===23||r===72,o=a?1.24:r===65?.84:1;for(let s=0;s<6;s++){let c=r+(T()-.5)*i*.64*o,l=t+.32+.41*T(),h=n+.39,g=(.57+.49*T())*o,_=e.point(S(c,l,h),p,.035,.43);for(let t=0;t<8;t++){let n=t*qi*.25+T()*.19,r=g*(.67+.55*T()),i=Ui(n)*r,o=Hi(n)*r,s=r*(.54+.73*T())*(a?.54:1),u=d.clone().lerp(f,.16+.71*T()),p=e.point(S(c+i*.48-o*.28,l+o*.48+i*.28,h+s*.54),d,.025,.5);if(e.point(S(c+i*.47+o*.32,l+o*.47-i*.32,h+s*.55),u,.025,.5),e.point(S(c+i,l+o,h+s),u,.025,.5),e.tris.push(_,p,p+1),a){let t=u.clone().lerp(f,.21);e.point(S(c+.78*i-.24*o,l+.78*o+.24*i,h+s*.96),t,.025,.49),e.point(S(c+.78*i+.25*o,l+.78*o-.25*i,h+s*.81),t,.025,.49),e.join(p,p+1,p+4,p+3),e.tris.push(p+3,p+4,p+2)}else e.tris.push(p,p+1,p+2)}if(s%2==0||a&&s===3){let t=e.point(S(c+.068,l,h-.03),d,.028,.4),n=h+(a?1.29:1.55)*g,r=e.point(S(c+.081,l,n),f,.027,.31);e.tris.push(_,t,r);let i=e.point(S(c+.081,l+.012,n-.014),u,.027,.31);for(let t=0;t<10;t++){let r=t*qi*.2,a=g*(t%2?.089:.181);e.point(S(c+.081+a*Ui(r),l+.75*a*Hi(r),n-.67*a*Hi(r)),m,.027,.31),t&&e.tris.push(i,i+t,i+t+1)}e.tris.push(i,i+10,i+1)}}}t===1&&(N(47.94,3.87,3.58,.81,n+2.18,.32),N(52.4,3.28,5.12,.74,n+.94,.69),N(23.86,3.51,2.47,.73,n+.88,.53),N(61.64,2.83,2.72,.94,n+.47,.21),N(34.15,3.61,1.23,.54,n+.31,.13),N(33.54,3.19,.86,.54,n+.21,.13))}}var{sin:$,cos:ea,max:ta,min:na,PI:ra}=Math,{lerp:ia}=B,aa=ra*2,oa=me.w/2,sa=me.d/2,ca=-3.8,la=z,ua=e=>new E(e);function da(e,t){let n=(t,n)=>ua(e?n:t);return{inland:t,sunk:n(9655116,9016977),shadow:n(9191757,0xaa988a),face:n(0xd86b44,0xe6c9aa),cap:n(0xffb275,0xfff5dc),sod:n(0x98983b,6532194),sun:n(0xe0c959,0xadce5b),brush:n(6378542,2578753),bark:n(7422251,7426626),leaf:n(7437857,2261573),leafTip:n(0xb3bc30,7717701),ridge:n(0xa886a4,7386786),haze:n(0xf3c3a2,0xb0e9dd),sky:n(0xb2c6ed,8969462),horizon:n(0xfce1d4,0xe0fff5),deep:n(4286338,556418),shallow:n(9677744,4311472),reflection:n(0xe8a166,0xf5dfb9),foam:n(0xffebcc,0xf0ffff)}}var fa=896,pa=class{shadows;shadow(e,t,n,r){let i=this.shadows??=new Uint8Array(fa*fa),a=(e.x+48)*fa/192,o=(e.z+44)*fa/148,s=t*fa/192,c=n*fa/148;for(let e=ta(0,Math.floor(o-c));e<=na(895,o+c);e++)for(let t=ta(0,Math.floor(a-s));t<=na(895,a+s);t++){let n=((e-o)/c)**2+((t-a)/s)**2,l=e*fa+t;n<1&&(i[l]=ta(i[l],r*255*(1-n*n)))}}xyz=[];rgb=[];wash=[];tris=[];point(e,t,n,r){return n<.1&&(e.y=na(e.y,-.54)),this.xyz.push(e.x,e.y,e.z),this.rgb.push(t.r,t.g,t.b),this.wash.push(n,r),this.xyz.length/3-1}join(e,t,n,r){this.tris.push(e,t,n,e,n,r)}close(e,t){for(let n=0;n<t;n++){let r=e+n,i=e+(n+1)%t;this.join(r,i,i+t,r+t)}}geometry(){let e=new L;return e.setAttribute(`position`,new w(this.xyz,3)),e.setAttribute(`color`,new w(this.rgb,3)),e.setAttribute(`uv`,new w(this.wash,2)),e.setIndex(this.tris),e.computeBoundingSphere(),e}};function ma(e,t){let n=new pa,r=V(0x927c548f),i=new la(-.62,1.15,.5).normalize(),a=(e,a,o,s,c,l,u)=>{let d=new la(-a.z,0,a.x),f=c+l,p=(r()-.18)*o*.81,m=(r()-.42)*l*.4,h=.63+r()*.43;n.shadow(e,o*.83+s*.5,s*1.53,.61);let g=[[-.82,-.81],[.63,-.83],[1,-.38],[.94,.69],[.43,1],[-.65,.91],[-1,.55],[-1,-.42]].map(([e,t])=>[e*(.87+.28*r()),t*(.9+.2*r())]),_=t.cap.clone().multiplyScalar(h),v=n.point(new la(e.x+a.x*p,f+.035,e.z+a.z*p),_,u,-1);for(let r=0;r<8;r++){let l=g[r],y=g[(r+1)%8],b=a.clone().multiplyScalar((y[1]-l[1])*s).addScaledVector(d,-(y[0]-l[0])*o).normalize(),x=t.shadow.clone().lerp(t.face,.47+.91*b.dot(i)).multiplyScalar(h*(.91+.1*$(r*3.1+p))),S=(t,r,i,l)=>{let h=e.clone().addScaledVector(a,t[0]*o*i+p*r).addScaledVector(d,t[1]*s*i+s*.45*(1-r));return h.y=ia(c,f,r)+m*t[0]*r,n.point(h,l,u,-1)},C=t.shadow.clone().multiplyScalar(.39*h),w=S(l,0,1.04,C),T=S(y,0,1.04,C),E=S(l,.69,.94,x.clone().multiplyScalar(.77)),D=S(y,.69,.94,x),O=x.clone().lerp(_,.55).multiplyScalar(1+.21*b.dot(i)),k=S(l,.925,.8,O),A=S(y,.925,.8,O),j=S(l,1,.63,_.clone().multiplyScalar(.86)),M=S(y,1,.63,_);n.join(w,T,D,E),n.join(E,D,A,k),n.join(k,A,M,j),n.tris.push(j,M,v)}};function o(e,t,i,a,o,s){e.y<1&&t>.3&&n.shadow(e,t*1.42,t*1.04,.45);let c=t<.39?4:a>.38?5:7,l=r()*aa,u=0;for(let[d,f]of[[-.7,.46],[-.13,1],[.51,.79],[.94,.34]]){let p=n.xyz.length/3;for(let u=0;u<c;u++){let p=u*aa/c+l,m=ea(p),h=$(p),g=f*t*(.91+.19*r()),_=new la(e.x+g*m,e.y+i*(d+r()*.13),e.z+g*h*.83),v=ta(0,na(1,.15+d*.94-m*.24+h*.17));n.point(_,o.clone().lerp(s,v),a,.7)}u&&n.close(u,c),u=p}for(let e=1;e<c-1;e++)n.tris.push(u,u+e,u+e+1)}function s(e,r,a,o){let s=r.clone().sub(e).normalize(),c=s.clone().cross(new la(0,0,1)).normalize(),l=s.clone().cross(c),u=n.xyz.length/3;for(let s of[e,r])for(let r=0;r<5;r++){let u=c.clone().multiplyScalar(ea(aa*r/5)).addScaledVector(l,$(aa*r/5));n.point(s.clone().addScaledVector(u,s===e?a:a*.54),t.bark.clone().multiplyScalar(.85+.6*u.dot(i)),o,0)}n.close(u,5)}function c(i,a,c){let l=e?.6:1.11,u=(e,t,n)=>new la(i.x+e*a,i.y+t*a,i.z+n*a),d=u(l*.24,1.19,.08),f=u(l*1.52,2.38,.22);s(u(0,-.52,0),d,.37*a,c),s(d,f,.27*a,c);let p=e?.81:.54;n.shadow(i,a*1.17,a*.89,.93),n.shadow(u(1.7,-.5,-1),a*2.7,a*1.94,.76),n.shadow(u(2.86,-.5,-1.7),a*2.4,a*1.45,.65);for(let[e,n,i,m]of[[-1.09,1.86,.42,.98],[1.37,2.06,0,1.18],[.77,2.34,-.89,1.13],[-.72,2.59,-.41,1.36],[.12,2.53,.81,1.07],[.54,3.06,.02,1.24]]){let h=u(e+l*1.44,n+.14*r(),i);s(n<2.1?d:f,h,.15*a,c);let g=t.leaf.clone().lerp(t.leafTip,.19+.62*r());o(h,a*m,a*m*p,c,t.brush,g)}o(u(.25,.23,-.27),a*.92,a*.48,c,t.brush,t.leaf)}if($i(n,e,ca,i),!t.inland)return ha(n);let l=t=>{let n=ea(t),r=$(t),i=(n**8+r**8)**(-1/8),a=e?.92:0,o=$(t*5+a)+.6*ea(t*8-.4)+.43*$(t*13)+.18*ea(t*22),s=ta(0,ea(t*3+1.86))**18,c=ta(0,ea(t*3+1.86))**170,l=9.4+o*1.42+s*3.1+(e?1.56+1.1*ea(t*4):0);return{point:(e,a)=>{let o=na(1,ta(0,e*.055)),s=3.31*$(t*4+e*.33)*o,u=c*na(8,ta(0,5.9+.18*e))*ta(0,1-.0049*e*e);return new la(oa+n*i*(oa+l+e)+s*r,a-u,sa+r*i*(sa+l+e)-s*n)},mouth:s,cliff:1.53+1.18*(.5+.5*$(t*7+a))+.52*o,crown:1.5+1.4*ea(t*5+a)+1.2*$(t*3+1.41)+.68*$(t*13),sweep:1.35*$(t*9+1.91)+1.2*$(t*4+.28),channel:c}},u=0,d=0;for(let e=0;e<=288;e++){let r=aa*e/288,{point:i,mouth:a,cliff:o,crown:s,sweep:c}=l(r),f=ca+o,p=f+2.54+.92*s-1.4*a,m=n.xyz.length/3,h=(e,t,a,o,s=1)=>{let c=i(e,t),l=.83+.11*$(2*r+.19*e)+.087*ea(11*r+.7*e)+.059*$(31*r);n.point(c,a.clone().multiplyScalar(l),o,s)};if(h(-1.22,-5.8,t.sunk,.13,-1),h(-.42,f-.27,t.face,.17,-1),h(.13,f,t.sun,.15),h(1.33,f+.35,t.sun,.14),h(3.49,f+.58+.17*s,t.sod,.18),h(4.44+.25*c,f+.73+.22*s,t.brush,.23),h(4.78+.25*c,p-.48,t.face,.21,-1),h(5.41+.25*c,p,t.cap,.22,-1),h(5.66+.25*c,p+.08,t.sun,.23),h(7.85+.32*c,p+.34,t.sun,.29),h(10.24+.4*c,p+.84+.32*s,t.sod,.35),h(12.51+.7*c,p+.75+.59*s,t.sun,.42),h(15.82+c,p+.61*s,t.sod,.47),h(19.76+c,.78*c-.28*s,t.sod,.53),h(20.37+c,2+.98*c-.28*s,t.face,.54,-1),h(20.94+c,2.52+c-.28*s,t.sun,.54),h(23.12+c,2+s+c,t.sun,.56),h(28.35+c,1.67*c+3,t.sod,.61),h(36,1.23*s+2,t.sun,.67),h(48,4+c,t.sod,.72),h(68,6+s,t.ridge,.87),h(250,11,t.ridge,1),d=n.xyz.length/3-m,e)for(let e=1;e<d;e++)n.join(u+e-1,u+e,m+e,m+e-1);u=m}let f=(e,t)=>{let n=0,i=e*.42;for(let a=0;a<288;a++){let o=a*aa/288,s=aa/288,c=l(o+s).point(0,0).sub(l(o).point(0,0)),u=c.length();for(;i<n+u;){let a=e*(.67+.79*r());t(o+s*(i-n)/u,c.clone().normalize(),a),i+=a}n+=u}};return f(4.3,(e,n,i)=>{let{point:s,cliff:u,crown:d,mouth:f,sweep:p,channel:m}=l(e);if(m>.13)return;let h=ca+u,g=h+2.54+.92*d-1.4*f;if(a(s(-.34,0),n,i*.68,.95+r()*.91,-4.58,u+.85+r()*.38,.15),d>-.13&&r()<.91&&a(s(5.16+p*.25,0),n,i*.67,1.22,h-.4,2.89+.88*d-1.35*f,.24),r()<.47){let e=s(2,h+.46);for(let i=0;i<4;i++)o(e.clone().addScaledVector(n,i*.63),.56+r()*.53,.49+r()*.55,.18,t.brush,t.leafTip)}if(r()<.48)for(let e=0;e<7;e++)o(s(1.42+r()*1.91,h+.48).addScaledVector(n,r()*2.2),.13+r()*.13,.18,.16,t.sod,t.foam);d>.88&&r()<.54&&c(s(7.2+.33*p,g+.19),.82+r()*.65,.22)}),f(e?9.8:12.4,(t,n)=>{let{point:i,cliff:a,crown:o,mouth:s}=l(t);if(s>.58)return;let u=i(2.94,ca+a+.58+.15*o);c(u,.83+r()*.67,.15),r()<(e?.78:.41)&&c(u.clone().addScaledVector(n,3.21),.69+r()*.35,.17)}),f(13.5,(e,i)=>{let{point:a,mouth:c,crown:u,sweep:d}=l(e);if(c>.45)return;let f=a(22.7+d,2+u+d-.19),p=Math.floor(2+r()*3);for(let e=0;e<p;e++){let a=f.clone().addScaledVector(i,1.46*e),c=.62+r()*.58;n.shadow(a,1.94*c,c,.65);let l=a.clone().add(new la(.58*c,1.39*c,0));s(a.clone().add(new la(0,-1.62,0)),l,.25*c,.54),o(l,1.42*c,.92*c,.54,t.brush,t.leaf)}}),ha(n)}function ha(e){let t=e.shadows?fa:1,n=new N(e.shadows??new Uint8Array(1),t,t,de);return n.magFilter=T,n.generateMipmaps=!!e.shadows,n.minFilter=e.shadows?S:T,n.needsUpdate=!0,{geometry:e.geometry(),shade:n}}var ga=`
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
}`,_a=`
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
}`,va=`
varying vec2 site;
void main(){
  site = position.xz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}`,ya=`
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
}`;function ba(e,t=!1){let n=da(e,t),r={value:nt()},{geometry:i,shade:a}=ma(e,n),o=new k(i,new le({side:2,uniforms:{ink:r,shade:{value:a},ridge:{value:n.ridge},haze:{value:n.haze},sky:{value:n.sky},horizon:{value:n.horizon}},vertexShader:ga,fragmentShader:_a}));return o.name=t?`Whistlepine / uplands`:`Whistlepine / wave-cut banks`,o.renderOrder=9,o.raycast=()=>{},{banks:o,p:n,ink:r,shade:a}}function xa(e=!1){let t=new se,n={value:0};t.name=e?`Orchard Jade / valley`:`Apricot Daylight / valley`;let{banks:r,p:i,ink:a,shade:o}=ba(e,!0),{texture:s,rect:c}=Ct([r],ca),l=new k(new ee(192,148).rotateX(-ra*.5).translate(oa,ca,sa),new le({uniforms:{ink:a,clock:n,rect:{value:c},span:{value:kt},line:{value:s},deep:{value:i.deep},shallow:{value:i.shallow},foam:{value:i.foam},reflection:{value:i.reflection}},vertexShader:va,fragmentShader:ya}));return l.name=`Whistlepine / river`,l.renderOrder=10,l.raycast=()=>{},t.add(r,l),{group:t,update(e){n.value=e},dispose(){t.removeFromParent(),t.clear();for(let e of[r,l])e.geometry.dispose(),e.material.dispose();s.dispose(),o.dispose()}}}function Sa(e,t=new te(48,30),n=!1){return new le({name:e?`Orchard / chalk headland`:`Apricot / red sandstone headland`,fog:!0,defines:{...e?{LIMESTONE:1}:{},...n?{SPILLWAY_MANTLE:1}:{}},uniforms:{...oe.clone(p.fog),pigment:{value:nt()},boardHalf:{value:t}},vertexShader:`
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
      }`})}function Ca(e,t){let n=[],r=[],i=[],a=[],o=V(53443),{lerp:s}=B,c=new z,l=new z,u=new z,d=new z;function f(e){let t=l.distanceTo(c),s=Math.floor(t*5.7+o());for(let t=0;t<s;t++){d.lerpVectors(c,l,(t+.17+.66*o())/s);let f=.5+.5*Math.sin(d.x*2.7+d.z*2.1),p=.11+.115*o(),m=-.228+.12*f+.19*o(),h=.156+.14*f+.137*o(),g=.74+.25*o(),_=n.length/3;function v(t,a,o,s){n.push(d.x+t*u.z+o*u.x,d.y+a,d.z-t*u.x+o*u.z),r.push(u.x*.45,.9,u.z*.45),i.push(1,.17,e,s*g)}v(-p,.022,-.042,.87),v(p,.022,-.042,.87),v(m*.42-p*.61,h*.26,.15,1.21),v(m*.42+p*.61,h*.26,.15,1.21),v(m,-h,.256,.61),a.push(_,_+2,_+1,_+1,_+2,_+3,_+2,_+4,_+3)}}for(let t of e.children){if(!(t instanceof k))continue;let e=t.geometry,{position:n,normal:r,bed:i}=e.attributes,a=e.index;for(let e=0;e<a.count;e+=3){let t=a.getX(e),o=i.getZ(t);if(o>.18||i.getY(t)>1.5)continue;let d=0;u.set(0,0,0);for(let t=0;t<3;t++){let o=a.getX(e+t),f=a.getX(e+(t+1)%3);u.x+=r.getX(o),u.z+=r.getZ(o);let p=i.getY(o),m=i.getY(f);if(p<0==m<0)continue;let h=-p/(m-p);(d++===0?c:l).set(s(n.getX(o),n.getX(f),h),s(n.getY(o),n.getY(f),h),s(n.getZ(o),n.getZ(f),h))}d!==2||u.lengthSq()<.04||(u.normalize(),f(o))}}let p=new L;p.setAttribute(`position`,new w(n,3)),p.setAttribute(`normal`,new w(r,3)),p.setAttribute(`bed`,new w(i,4)),p.setIndex(a);let m=new k(p,t);return m.name=`Whistlepine / sea cliff velvet`,m}var wa={east:29,span:.9,rise:.68,forward:.526,lip:{x:32,y:6.03,z:-13.65,width:7.5},cliffs:[[17.6,-22,9.33,8.35,9.72,.12,-.05],[25,-18.05,3.26,5.85,7.36,-.07,-.06],[38.4,-18.75,2.8,6,7.42,.09,-.06],[28.5,-29.3,17,7.3,12.6,.12,-.16],[3.1,-19.5,11.4,9.5,7.34,-.03,.22],[7.6,-15.1,7.1,4.7,3.4,.15,-.14],[-13.7,-16,11.7,10.3,11.4,.14,-.29],[-15.6,-2.6,6.45,10.6,7.8,-.17,-.27],[-20.3,9,10.4,13.1,9.1,-.08,.02],[-18.8,20.2,8.4,11.5,6.25,.25,-.086],[-27.5,4.2,11.5,24.5,12.7,-.18,.12],[-20.5,28.2,8.6,8.4,3.75,.29,-.16],[81.4,-15.9,3.3,3.9,4.6,-.2,-.25,.04],[75.4,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[78.9,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[82.5,-13.6,2.5,2.1,1.6,-.2,-.2,.05,`stone`],[84.9,-13.1,1.32,1.1,.42,.3,-.24,.05,`stone`],[20.4,-13.4,3.3,2.22,2.25,.28,.42,0,`stone`],[23.9,-14.1,2.56,1.56,1.21,.06,-.25,0,`stone`],[40.7,-10.65,2.59,1.54,1.11,-.26,.24,0,`stone`],[-10.65,3,2.6,4.3,2.76,.18,-.21,0,`stone`],[-11.2,6.3,2.45,2.57,3.41,-.49,-.41,0,`stone`],[-10.2,8.3,1.31,1.63,.65,-.27,-.23,0,`stone`],[-11.4,17.3,2.86,3.51,2.64,.51,.22,0,`stone`],[-9.88,20.6,1.31,2.32,1.48,.45,-.11,0,`stone`]],islands:[[61.4,-15.75,2.76,2.31,1.42,.19,-.24,.29],[63.4,-15.1,1.49,1.41,.63,-.15,-.13,.29,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[91,-26.3,2.9,3.25,2.4,.1,-.11,.38],[82,-35,6.1,4.1,3.1,.02,-.21,.43],[-19,-34,24,16,19,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]]};function Ta(e=!1,t=null){if(t===`valley`)return xa(e);let n=new se,r=new se;n.name=e?`Orchard Jade / coast`:`Apricot Daylight / coast`;let{banks:i,shade:a}=ba(e),o=Sa(e),s=Vi(o,wa);s.add(Ca(s,o));for(let e of s.children)e.raycast=()=>{};r.position.y=ca-wt,i.position.y=-r.position.y;let c=Dt(i,s);return e&&(c.surface.material.defines.ORCHARD_WATER=1),r.add(i,s,c.group),n.add(r),{group:n,update:c.update,dispose(){n.removeFromParent(),n.clear(),i.geometry.dispose(),i.material.dispose(),a.dispose(),o.dispose();for(let e of s.children)e instanceof k&&e.geometry.dispose();c.dispose()}}}function Ea(e=!1){let{w:t,d:n}=me,{smoothstep:r}=B,i=[],a=[],o=[],s=Math.PI*2,c=[[0,0,0,0],[.29,.69,.01,.07],[.47,1,.035,.165],[.62,.96,.13,.26],[.72,1,.3,.41],[.83,1,.56,.64],[.9,1,.84,.83],[1,1,1.15,1],[1.12,1,2.9,1.5]];function l(t,n,i,a){let s=t+i*1.6,l=n+a*1.6,u=.61*Math.sin(.31*s-.19*l)+.43*Math.sin(.12*s+.46*l),d=.29*Math.cos(.82*s+.67*l)+.19*Math.sin(1.47*s-1.11*l),f=1-.5*(1-r(n,0,3))*(1-r(Math.abs(t-9),5,12)),p=r(a,0,1),m=Math.cos(.27*s-.39*l)+.36*Math.sin(.67*s+.81*l),h=(2.71+u+d)*f+p*(1.71+.56*m),g=.91*r(t,66,70),_=p*Math.min(.28*h,1.34+.42*m+.23*d),v=1.05+g+_,y=c.map(([r,o,c],u)=>{let f=Math.sin(u*1.14+.42*s-.37*l)*.039+Math.sin(.78*u)*m*.051,p=r+Math.min(r,.8)*(f+.04*d),y=c+Math.min(c,.42)*(.16*Math.sin(.41*s+.45*l+u*.83)+.18*d)+.12*Math.sin(Math.min(1,c)*Math.PI)*m;return new z(t+i*h*p,e&&u===0?0:g+_*o-v*y,n+a*h*p)});o.push(y)}let u=[[0,0],[t,0],[t,n],[0,n]];for(let e=0;e<4;e++){let[t,n]=u[e],[r,i]=u[(e+1)%4],a=Math.round(Math.hypot(r-t,i-n)/1.12),o=s*(e-1)/4;for(let e=0;e<a;e++)l(t+(r-t)*e/a,n+(i-n)*e/a,Math.cos(o),Math.sin(o));for(let e=0;e<7;e++){let t=o+s*e/28;l(r,i,Math.cos(t),Math.sin(t))}}for(let t=0;t<o.length;t++){let n=o[t],r=o[(t+1)%o.length],s=1+.11*Math.sin(t*.47)+.095*Math.cos(t*1.22),l=(e,t)=>{i.push(e[t].x,e[t].y,e[t].z),a.push(c[t][3],s)};if(e&&!n[0].equals(r[0])){let e=n[0].x,t=n[0].z,o=r[0].x,c=r[0].z;i.push(e,-.44,t,o,-.44,c,o,0,c,e,-.44,t,o,0,c,e,0,t);for(let e=0;e<6;e++)a.push(0,s)}for(let e=0;e<c.length-1;e++)n[e].equals(r[e])||(l(n,e),l(r,e),l(r,e+1)),l(n,e),l(r,e+1),l(n,e+1)}let d=new L;d.setAttribute(`position`,new w(i,3)),d.setAttribute(`sediment`,new w(a,2)),d.computeVertexNormals();let f=d.getAttribute(`normal`);for(let e=0;e<f.count;e++)a[e*2]===0&&f.setXYZ(e,0,1,0);let p=new R({roughness:1});p.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 sediment; varying vec2 bed; varying vec3 stone;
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
    `)};let m=new k(d,p);return m.name=`Tidecut shoreline`,m.receiveShadow=!0,m}function Da(e){let t=he.cols*12,n=he.rows*12,r=new Float32Array(t*n),i=new Uint8Array(t*n*4);for(let i=0;i<n;++i)for(let n=0;n<t;++n)r[i*t+n]=e((n+.5)*2/12,(i+.5)*2/12);let a=79834,o=[1,2,4,8,14],s=()=>(a=Math.imul(1664525,a)+0x3c6ef35f>>>0)>>>24;for(let e=0;e<n;++e)for(let a=0;a<t;++a){let c=e*t+a,l=r[c],u=0,d=0;for(let i of o){let o=a>=i?r[c-i]:-1,s=e>=i?r[c-i*t]:-1,f=a+i<t?r[c+i]:-1,p=e+i<n?r[c+i*t]:-1;i<=4&&l-Math.min(o,s,f,p)>.55&&(u+=i===1?142:i===2?80:33);let m=Math.max(o,s,f,p)-l;m>Math.max(.45,i*.06)&&(d+=Math.min(1,m*.65)*(i<4?72:37))}i[c*4]=u,i[c*4+1]=Math.min(255,d),i[c*4+2]=s(),i[c*4+3]=128}let c=(e,r,a,o,s)=>{let c=Math.max(0,Math.floor(6*(e-a))),l=Math.min(t,6*(e+a)),u=Math.max(0,Math.floor(6*(r-a))),d=Math.min(n,6*(r+a)),f=Math.cos(o),p=Math.sin(o);for(let n=u;n<d;n++)for(let o=c;o<l;o++){let c=((o+.5)/6-e)/a,l=((n+.5)/6-r)/a,u=c*f+l*p,d=l*f-c*p+.11*u*u,m=1-B.smoothstep(u*u+d*d*6.4,.15,1),h=(n*t+o)*4+3;i[h]=Math.round(B.clamp(i[h]+s*m,0,255))}};for(let[e,t,n,r,i]of[[10,11,6.6,-.42,-1],[32,15,5.6,-.47,1],[9,32,8.7,-.29,1],[30,35,7,.28,-1],[46,24,7,-.93,-1],[20,45,7,-.48,-1],[35,52,5,-.51,1],[4,53,4,-.14,-1],[85,11,4,.34,1],[72,53,6,-.51,-1],[90,50,5,.36,1]])c(e,t,n,r,i*103),c(e+n*.36,t+n*.39,n*.52,r-.13,i*82);let l=new N(i,t,n);return l.generateMipmaps=!0,l.minFilter=S,l.magFilter=T,l.needsUpdate=!0,l}var Oa=`
  vec2 lawnUV = p/vec2(${he.cols}.0, ${he.rows}.0);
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
`;function ka(e){let t=new R({vertexColors:!0,roughness:.94,side:2});return t.customProgramCacheKey=()=>e?`tidecut-lane`:`tidecut-deck`,t.onBeforeCompile=t=>{t.vertexShader=`varying vec3 cut; varying float lane;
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
    `)},t}var Aa;function ja(){return Aa??=Ma(pe)}function Ma(e){return{key:`tidecut-turf-v1`,mask:Da(e),paint:Oa,walls:ka(!1),road:ka(!0)}}function Na(e){vt(e,-4.13,-.2,2.92,.91,1.36),vt(e,-3.76,.71,2.25,1.06,1.07),vt(e,-3.87,1.77,2.57,.56,1.25);let t=(e,t)=>[1.71-t*Math.cos(e),2.33+t*Math.sin(e)];for(let n=0;n<9;n++){let r=n*.205,i=r+.205;dt(e,[t(r,5.38),t(r,3.28),t(i,3.28),t(i,5.38)],1.04)}dt(e,[t(1.845,5.38),t(1.845,3.28),t(1.97,3.28),t(2.07,4.2),t(2.01,5.26)],1.03,0xcb7162),st(e,e=>t(.62+1.26*e,5.37),35,1.24),ct(e,2.52,7.94,1.18,1.45),ct(e,2.91,7.61,-1.13,.93),ct(e,-1.69,6.63,1.2,.58),pt(e,.96,.44,.85,.55,.81),pt(e,-.24,.12,.58,.69,.65),it(e,-.62,.68,.68)}function Pa(e){vt(e,-1.58,-.21,3.16,.86,1.34),dt(e,[[-1.42,.65],[1.42,.65],[1.21,1.56],[-1.21,1.56]],1.18),vt(e,-1.43,1.56,2.86,.36,1.26);for(let t of[-1.22,.59])vt(e,t,1.92,.63,.82,.93),vt(e,t,2.74,.63,.85,.91);dt(e,[[-1.25,3.59],[1.25,3.59],[1.57,4.11],[-1.57,4.11]],1.15,0xe59a6b),vt(e,-1.68,4.11,3.36,.44,1.34),st(e,e=>[3.39*e-1.7,4.52+.08*e],16,1.44),ct(e,-.99,4.73,1.41,.83),ct(e,1.3,4.77,-1.33,.71),pt(e,1.44,.98,.58,.53,.58),it(e,1.35,1.56,.64)}function Fa(e){for(let[t,n,r,i]of[[-.4,.94,1.06,[-4.18,-1.89,.13,2.38,4.09]],[.54,.82,.97,[-4.09,-2.61,-.87,1.28,3.04]],[1.36,.77,.94,[-4.04,-1.8,.14,1.87]],[2.13,.61,1.06,[-4.17,-2.33,-.41]]])for(let a=1;a<i.length;a++)vt(e,i[a-1],t,i[a]-i[a-1],n,r);st(e,e=>[-4.17+3.75*e,2.73-.12*e],19,1.2),ct(e,-1.23,2.86,1.17,.77),ct(e,-3.39,2.95,-1.11,1.13),pt(e,3.19,.97,.74,.92,.72),pt(e,4.13,.32,.67,.68,.91),it(e,2.72,1.29,.79),_t(e,2.71,1.44,.68,!0)}function Ia(e){dt(e,[[-1.86,-.38],[.65,-.28],[.28,.47],[-2.1,.71]],1.37,8934241),dt(e,[[.65,-.28],[1.87,-.23],[2.12,.32],[.28,.47]],1.42,0xab625e),dt(e,[[-2.19,.7],[-.65,.53],[-.34,1.21],[-2.04,1.32]],1.55,0xd58464),dt(e,[[-.65,.53],[2.09,.31],[2.36,.88],[-.34,1.21]],1.58,0xcc6c5a),dt(e,[[-2.13,1.32],[2.39,.86],[2.2,1.29],[1.52,1.48],[-2.29,1.87]],1.62,0xf5ab77),st(e,e=>[-2.26+4.49*e,1.85-.52*e],21,1.73),ct(e,-1.76,1.97,1.66,.72),ct(e,1.32,1.57,-1.68,.64),pt(e,1.74,1.68,.68,.43,.58),it(e,1.04,1.68,.63)}function La(e,t,n){let r=[];for(let[i,[a,o,s]]of n.entries()){let c=[];for(let n=0;n<16;n++){let r=n*rt/16;c.push(e.vertex(t+Math.cos(r)*o,a,Math.sin(r)*o,s,1-.16*Math.cos(2*r)))}i?e.band(r,c):e.cap(c,e.vertex(t,a,0,s)),i===n.length-1&&e.cap(c,e.vertex(t,a,0,s),!0),r=c}}function Ra(e){pt(e,-.33,0,.78,.82,.77),pt(e,.61,.12,.58,.52,.57),pt(e,.12,.56,.42,.39,.45),lt(e,[[-.48,.21,.03,.19],[-.41,1.67,.02,.14],[-.54,2.68,0,.15],[-.34,3.23,0,.1]],9),lt(e,[[-.91,2.52,0,.13],[.03,2.74,0,.11],[.88,2.68,0,.09],[1.15,2.85,0,.058]],7),lt(e,[[-.49,1.82,.02,.087],[.04,2.41,0,.081],[.31,2.72,0,.062]],6),e.grain=`satin`,La(e,.68,[[1.27,.05,0xdc7044],[1.38,.13,0xff9632],[1.57,.04,0x9c5c37],[1.71,.04,5451835],[1.57,.38,7683635],[1.51,.44,0xffbd3d],[1.6,.45,0xffda73],[1.71,.35,0xd17927],[2.18,.27,0xffc241],[2.26,.09,0xffdb74],[2.68,.044,8931883]]),La(e,.68,[[2.04,.42,1394521],[2.1,.44,2192238],[2.29,.21,4103307],[2.32,.08,0xffc241]]),dt(e,[[-1.63,2.31],[-1.05,2.58],[-.59,2.86],[-.56,3.14],[-1.15,2.99],[-1.84,2.89],[-1.38,2.66]],.11,0xd74732),e.grain=`leaves`,it(e,-.69,.55,.72),_t(e,-.71,.59,.78,!1),_t(e,-.95,.43,.58,!0)}function za(e,t){e.grain=`stone`;let n=t?1.37:1.04,r=t?.89:1.04,i=[[-.7,-1],[.58,-1],[1,-.58],[1,.52],[.61,1],[-.65,1],[-1,.54],[-1,-.55]],a=[0xab625e,0xd58464,0xe29260,0xe59a6b],o=[[-.85,.61],[-.51,1.04],[.18,.98],[.52,.68]],s;for(let c=0;c<o.length;c++){let[l,u]=o[c],d=i.map(([i,o],s)=>{let d=.94+.085*Math.sin(1.37*s+(t?.9:1.7));return e.vertex(n*i*u*d+.14*l,l+.12*i-.055*o,r*o*u*d-.065*l,a[c],.91+.14*(1+Math.cos(s*.79))*.5)});s&&e.band(s,d),s=d}e.cap(s,e.vertex(.15,.55,-.11,0xf5ab77),!0),e.grain=`leaves`}function Ba(e,t,n=!1){let r=new mt(n);switch(r.sway=e===`tree`||e===`bush`,e){case`aqueduct`:gt(r);break;case`arch`:ot(r);break;case`tree`:ut(r,!!(t&1));break;case`rock`:ht(r);break;case`mesa-stone`:za(r,!!(t&1));break;case`bush`:ft(r,!!(t&1));break;case`crescent`:Na(r);break;case`column`:Pa(r);break;case`seawall`:Fa(r);break;case`turf`:Ia(r);break;case`buoy`:Ra(r);break;default:return null}return r.finish((n?`Orchard Jade `:`Whistlepine `)+e)}var Va=new WeakMap;function Ha(e,t=!1,n=Ee()){let r=new se;r.name=t?`Orchard Jade grove`:`Whistlepine grove`;let i=new Map;for(let e of n){let t=e.kind+`:`+Tt(e);i.has(t)||i.set(t,[]),i.get(t).push(e)}let a=[];for(let n of i.values()){let i=Ba(n[0].kind,Tt(n[0]),t),o=new ce(i.geometry,i.material,n.length);o.name=i.name,o.receiveShadow=o.castShadow=!0,o.raycast=()=>{};let s=i.geometry.boundingBox,c=n.map((t,n)=>{let{at:[r,i],lift:a,yaw:c,scale:l}=t,u=r*2,d=i*2,f=B.degToRad(c),p=new I().makeRotationY(f).scale(new z(l,l,l)).setPosition(u,e(u,d)+a*2,d);o.setMatrixAt(n,p);let m=s.getCenter(new z).applyMatrix4(p),h=s.getSize(new z).multiplyScalar(l*.5),g=Math.cos(f),_=Math.sin(f),v=Math.abs(g)+Math.abs(_)+.1;return{prop:t,matrix:p,x:m.x,z:m.z,cos:g,sin:_,halfX:h.x+v,halfZ:h.z+v,visible:!0}});o.computeBoundingSphere(),r.add(o),a.push({mesh:o,pieces:c})}return Va.set(r,a),r}function Ua(e,t,n){let r=Va.get(e);if(!r)return;let i=!1;for(let{mesh:e,pieces:n}of r){let r=!1;for(let e of n){let n=!0;for(let r of t){if(r.motion?.phase===`jump`)continue;let t=r.x-e.x,i=r.z-e.z;if(Math.abs(e.cos*t-e.sin*i)<=e.halfX&&Math.abs(e.sin*t+e.cos*i)<=e.halfZ){n=!1;break}}e.visible!==n&&(e.visible=n,r=!0)}if(r){i=!0,e.count=0;for(let t of n)t.visible&&e.setMatrixAt(e.count++,t.matrix);e.instanceMatrix.needsUpdate=!0}}if(i&&n){let e=[];for(let{pieces:t}of r)for(let n of t)n.visible&&e.push(n.prop);n(e)}}var Wa=new Map,Ga=new WeakMap;function Ka(e,t,n=2,r=!1,i=!1){let a=(r?i?`jade:`:`pine:`:``)+e.kind+`:`+Tt(e),o=Wa.get(a);if(!o){let t=r?Ba(e.kind,Tt(e),i):null;if(!t){let n=new Ot;Et(n,e),t=n.finish(e.kind)}o={mesh:t,refs:0},Wa.set(a,o)}let s=new se,c=o.mesh.clone();return c.material=o.mesh.material.clone(),s.name=(r?i?`Orchard Jade `:`Whistlepine `:`Tidecut `)+e.kind,s.userData.studioPropId=e.id,c.userData.studioPropId=e.id,s.position.set(e.at[0]*n,t+e.lift*n,e.at[1]*n),s.rotation.y=B.degToRad(e.yaw),s.scale.setScalar(e.scale*n/2),s.add(c),o.refs++,Ga.set(s,{template:o,material:c.material}),s}function qa(e){let t=Ga.get(e);t&&(Ga.delete(e),t.material.dispose(),--t.template.refs===0&&t.template.mesh.geometry.dispose())}export{Ln as _,Ma as a,jt as b,Ta as c,Vi as d,yi as f,Rn as g,Vr as h,Ha as i,Sa as l,xr as m,qa as n,ja as o,li as p,Ua as r,Ea as s,Ka as t,Ca as u,zn as v,Vt as x,Ht as y};