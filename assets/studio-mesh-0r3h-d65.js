import{$ as e,B as t,Cr as n,Dt as r,E as i,Et as a,Fr as o,Ft as s,Hn as c,K as l,Kt as u,Ln as d,N as f,Nr as p,Ot as m,Pr as h,Q as g,Y as _,Z as v,a as y,c as b,er as x,et as S,f as C,gt as w,h as T,ht as E,lt as D,on as O,qt as k,rr as A,rt as j,s as M,sr as N,ut as P,wr as F,wt as I,yr as ee}from"./three.core-D42tRjW_.js";import{i as te}from"./three.module-CjWtNW4X.js";import{h as ne}from"./voxels-llCgoCqk.js";import{E as L,N as re,_ as ie,a as ae,c as oe,j as se,n as ce,u as le,x as ue,y as de}from"./surface-CI7McjZm.js";import{m as fe,n as pe,t as R}from"./world-Cxqisj8Y.js";import{it as me}from"./variant-network-C_A_W3Ak.js";import{o as he,t as ge}from"./surface-DoeRsgM3.js";import{u as _e}from"./document-DuP55FnQ.js";import{s as ve,u as ye}from"./dockrunner-BpVwT2EZ.js";import{A as be,C as xe,D as Se,E as Ce,O as z,S as we,T as Te,_ as Ee,a as De,c as Oe,d as ke,f as Ae,g as je,h as Me,i as Ne,k as Pe,l as Fe,n as Ie,o as Le,p as Re,r as ze,s as Be,t as Ve,u as He,v as Ue,w as We,y as Ge}from"./pines-Claob5OV.js";var Ke=-1.35;function qe(e){ve.value=Number(e)}var Je=`      float wave=sin(p.x*1.6+p.y*.8)*sin(p.y*2.3)+.6*sin(p.x*4.3-p.y);
      float grain=fract(52.982*fract(dot(floor(p*12.),vec2(.06711,.005837))));
      diffuseColor.rgb*=1.+.026*wave+.045*(grain-.5);
      if(here.y<-.1) {
        diffuseColor.rgb*=1.+.12*sin(p.y*4.+.4*wave)+.08*wave;
        diffuseColor.rgb+=.28*smoothstep(.95,1.,sin(p.y*8.+wave*.4))*smoothstep(.72,1.,sin(p.x*3.4+p.y));
      }`;function Ye(e,t){let n=new s({vertexColors:!0,roughness:.92,side:2});return(e||t)&&(n.customProgramCacheKey=()=>(e?.key??`quarry`)+(t?`-recess`:``)),n.onBeforeCompile=n=>{t&&(n.uniforms.recess={value:t}),e&&(n.uniforms.finishMask={value:e.mask}),e?.pigment&&(n.uniforms.groundPigment={value:e.pigment}),e?.footprint&&(n.uniforms.footprint={value:e.footprint}),n.vertexShader=`varying vec3 here;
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
      ${e?.paint??Je}
    `),ye(n)},n}var Xe=Ye(),Ze=new s({vertexColors:!0,side:2,roughness:1}),B=(e,t)=>new h(e[0],t,e[1]),Qe=e=>new T(e).toArray(),$e=class{positions=[];colours=[];tri(e,t,n,r){this.positions.push(...e.toArray(),...t.toArray(),...n.toArray());let i=Qe(r);this.colours.push(...i,...i,...i)}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}mesh(e){let n=new b;n.setAttribute(`position`,new t(this.positions,3)),n.setAttribute(`color`,new t(this.colours,3)),n.computeVertexNormals();let i=new r(n,e);return i.receiveShadow=!0,i.castShadow=!0,i}},et=[`#995044`,`#cc6540`,`#e78443`,`#f8ac5c`,`#f6c27b`,`#d87a44`,`#f49a54`,`#ffc47c`];function tt(e,t,n,r,i,a){let o=[Ke,-.88,-.47,-.23,.14,.25,.66,1,1.38,1.82,2,2.56,2.78,3.2,3.65,3.85,4.3,4.66,4.93,5.42,5.87,6.1,6.6],s=.22,c=Ke,l=Ke;for(let a=1;a<o.length&&(c<r-s||l<i-s);a++){let u=Math.min(r-s,o[a]),d=Math.min(i-s,o[a]);e.quad(B(t,c),B(n,l),B(n,d),B(t,u),et[(a-1)%et.length]),c=u,l=d}e.quad(B(t,r-s),B(n,i-s),B(n,i-.11),B(t,r-.11),r>0?`#955730`:`#c78451`),e.quad(B(t,r-.11),B(n,i-.11),B(n,i),B(t,r),a)}function nt(e,n=Ze,r=!1){let i=new $e,a=[],o=()=>{for(;a.length/2<i.positions.length/3;)a.push(-1,-1)};for(let t=1;t<e.length;t++){let n=e[t-1],s=e[t],c=(e,t)=>B(e.left,e.y).lerp(B(e.right,e.y),t),l=(e,t,l)=>{r&&(o(),a.push(e,n.t,e,s.t,t,s.t,e,n.t,t,s.t,t,n.t)),i.quad(c(n,e),c(s,e),c(s,t),c(n,t),l)};l(0,.045,`#ad6140`),l(.045,.095,`#fff1ab`),l(.095,.905,`#f8b955`),l(.905,.955,`#fff1ab`),l(.955,1,`#ad6140`),tt(i,n.left,s.left,n.y,s.y,`#ffcd77`),tt(i,n.right,s.right,n.y,s.y,`#ffcd77`)}let s=Math.sign(e.at(-1).y-e[0].y),c=Math.max(1,Math.round(e.length/Math.max(2,Math.round(e.length/22))));if(s&&e.length>18)for(let t=c;t<e.length-5;t+=c){let n=e[t],r=B(n.right,0).sub(B(n.left,0)).multiplyScalar(.5),a=B(e[t+1].centre,e[t+1].y).sub(B(e[t-1].centre,e[t-1].y)).normalize().multiplyScalar(s*Math.min(1,r.length())),o=(e,t)=>B(n.centre,n.y+.035).addScaledVector(r,e).addScaledVector(a,t);for(let e of[-1,1]){let t=[o(0,.08),o(e*.38,-.32),o(e*.38,-.08),o(0,.32)];e*s>0&&t.reverse(),i.quad(...t,`#fff5ce`)}}for(let t of[e[0],e.at(-1)])tt(i,t.left,t.right,t.y,t.y,`#ffcd77`);let l=i.mesh(n);return r&&(o(),l.geometry.setAttribute(`uv`,new t(a,2))),l}function rt(e,t,n){let r=new l,i=new $e,a=new $e,o=e.ramps.map(t=>se(e,t)),s=me(e,o.map(ie));for(let e of s){let t=ue(e.tier),n=e.polygons,r=e.tier===-1?`#17c7d1`:e.tier===0?`#edc692`:[`#94d659`,`#78cb55`,`#a2db4e`,`#8dd752`,`#76ca51`,`#a3d84a`,`#91d647`,`#89da52`,`#afe25a`][e.tier-1];for(let o of n){let n=o.map(e=>e.slice(0,-1).map(([e,t])=>new p(e,t))),s=A.triangulateShape(n[0],n.slice(1)),c=n.flat().map(e=>new h(e.x,t,e.y));for(let[e,t,n]of s)i.tri(c[e],c[n],c[t],r);for(let n of o)for(let i=1;i<n.length;i++)tt(a,n[i-1],n[i],t,t,e.tier>0?`#57ac3d`:r)}}let c=i.mesh(t||n?Ye(t,n):Xe),u=a.mesh(t?.walls??Ze);u.name=`Quarry wall faces`,r.add(c,u),o.forEach((e,n)=>{let i=nt(e,t?.road,t?.laneUV);i.userData.ramp=n,r.add(i)});let d=oe(e);if(d.length){let e=new $e;for(let{a:t,b:n,c:r}of d)e.tri(B(t.p,t.y),B(n.p,n.y),B(r.p,r.y),`#9e5746`);let n=e.mesh(t?.walls??Ze);n.userData.flareStamps=d.map(e=>e.stamp),r.add(n)}return t?.detail&&r.add(t.detail(s,o)),r}function it(e){e.traverse(e=>{(e instanceof r||e instanceof D)&&e.geometry.dispose()}),e.clear()}var{hypot:at,floor:ot,min:st,max:ct}=Math,lt=h,V=e=>new T(e),ut,dt;function ft(e){let t=new m({vertexColors:!0,side:2});return t.name=e?`Whistlepine / split facets`:`Whistlepine / silk`,t.customProgramCacheKey=()=>t.name,t.onBeforeCompile=e?e=>{e.uniforms.pigment={value:Se()},e.vertexShader=`varying vec2 shale;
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
    `)}:e=>{e.uniforms.pigment={value:Se()},e.vertexShader=`varying vec3 sodP;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
sodP=position;`),e.fragmentShader=`varying vec3 sodP; uniform sampler2D pigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Fine marks roll down the front of a lock rather than ending at
      // the horizontal surface. Same mip chain as the painted sward.
      vec2 uv = vec2(sodP.x+.35*sodP.z, sodP.z-.71*sodP.y);
      vec4 ink=texture2D(pigment,uv*vec2(.18,.29));
      diffuseColor.rgb *= 1.+(ink.r-.5)*.37 + (ink.g-.5)*.27;
    `)},t}function pt(e){let t=new Float32Array(e.length*2);return t.set(e),t}var mt=class{mineral;verts=0;count=0;pos=new Float32Array(12288);col=new Float32Array(12288);idx=new Uint32Array(12288);uv;jade;constructor(e=!1,t=!1){this.jade=t,this.mineral=e,e&&(this.uv=new Float32Array(8192))}push(e,t,n,r=0,i=0){let a=this.verts++,o=a*3;return o===this.pos.length&&(this.pos=pt(this.pos),this.col=pt(this.col),this.uv&&=pt(this.uv)),this.uv&&(this.uv[2*a]=n??e.x-.78*e.z,this.uv[2*a+1]=e.y+.51*r+i),this.pos[o]=e.x,this.pos[o+1]=e.y,this.pos[o+2]=e.z,this.col[o]=t.r,this.col[o+1]=t.g,this.col[o+2]=t.b,a}tri(e,t,n){if(this.count===this.idx.length){let e=this.idx;this.idx=new Uint32Array(e.length*2),this.idx.set(e)}this.idx[this.count++]=e,this.idx[this.count++]=t,this.idx[this.count++]=n}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}mesh(){let e=this.mineral,t=new b;t.setAttribute(`position`,new M(this.pos.subarray(0,this.verts*3),3)),t.setAttribute(`color`,new M(this.col.subarray(0,this.verts*3),3)),this.uv&&t.setAttribute(`uv`,new M(this.uv.subarray(0,this.verts*2),2));let n=this.idx.subarray(0,this.count);t.setIndex(new M(this.verts<=65535?new Uint16Array(n):n,1)),t.computeBoundingSphere();let i=e?dt??=ft(!0):ut??=ft(!1),a=new r(t,i);return a.name=e?`Whistlepine / slab mantle`:`Whistlepine / wind-combed hem`,a.raycast=()=>{},a}},ht=class{path;length;constructor(e){let t=e[0].s;this.path=e.map(e=>({...e,s:e.s-t})),this.length=this.path.at(-1).s}at(e){let t=this.path,n=0,r=t.length-1;for(e=st(this.length,ct(0,e));r-n>1;){let i=ot((n+r)*.5);t[i].s>e?r=i:n=i}let i=t[n],a=t[r],o=(e-i.s)/(a.s-i.s||1),s=i.nx+(a.nx-i.nx)*o,c=i.nz+(a.nz-i.nz)*o,l=at(s,c)||1;return{x:i.x+(a.x-i.x)*o,z:i.z+(a.z-i.z)*o,nx:s/l,nz:c/l,s:e,y:i.y+(a.y-i.y)*o,floor:i.floor+(a.floor-i.floor)*o}}};function H(e,t,n,r=0){return new lt(e.x+e.nx*t-e.nz*r,e.y+n,e.z+e.nz*t+e.nx*r)}var{cols:gt,rows:_t}=R,{sin:U,abs:vt,min:W,max:yt,hypot:bt,ceil:xt}=Math,{lerp:G,clamp:St,smoothstep:K}=I;function Ct(e,t){let n=[],r=[],i=e.at(-1),a=t(i);for(let o of e){let e=t(o);if(a*e<0){let t=a/(a-e),s=[G(i[0],o[0],t),G(i[1],o[1],t)];n.push(s),r.push(s)}e>=0&&n.push(o),e<=0&&r.push(o),i=o,a=e}for(let t of[n,r]){let n=0;for(let e=0,r=t.length-1;e<t.length;r=e++)n+=(t[e][0]-t[r][0])*(t[e][1]+t[r][1]);if(vt(n)<.074)return[e]}return[n,r]}var wt={recess:V(`#532e42`),shale:V(`#7a4d66`),iron:V(`#b35646`),coral:V(`#f2824b`),apricot:V(`#ffb666`),quartz:V(`#ffdda5`)},Tt={recess:V(`#766657`),shale:V(`#ae9b8b`),iron:V(`#d8b697`),coral:V(`#ffe0ba`),apricot:V(`#fff0d3`),quartz:V(`#fff9ec`)};function Et(e,t,n,r=0){let i=e.x+e.nx*n-e.nz*r,a=e.z+e.nz*n+e.nx*r;return i>.01&&i<gt-.01&&a>.01&&a<_t-.01&&vt(t.heightAt(i*2,a*2)/2-e.floor)<.012}function Dt(e,t,n){let r=xt(e.length/.17),i=new Float32Array(r+1);for(let a=0;a<=r;a++){let o=e.at(e.length*a/r),s=t([o.x,o.z],[o.nx,o.nz],o.floor),c=.43;if(!n)c=.14;else if(o.floor<-.99)c=.095;else if(o.floor>0&&vt(o.floor/.75-Math.round(o.floor/.75))>.002)c=.032;else if(s>.01)c=W(.42,s+.03);else for(let e of[.105,.21,.33,.495])if(!Et(o,n,e)){c=yt(.018,e-.136);break}i[a]=c}return t=>{let n=St(t*r/e.length,0,r),a=W(r-1,Math.floor(n));return G(i[a],i[a+1],n-a)}}function Ot(e,t,n,r,i=!1){let{batch:a,rim:o,offset:s,rng:c,limit:l,site:u}=e,{recess:d,shale:f,iron:p,coral:m,apricot:h,quartz:g}=a.jade?Tt:wt,_=0,v=0;for(let[e,n]of t)_+=e,v+=n;_/=t.length,v/=t.length;let y=o.at(_),b=y.y-y.floor,x=(c()-.26)*.236,S=(c()-.5)*.17,C=St(.26+.44*(.57*y.nz-.72*y.nx)+r+.28*(c()-.5),0,1),w=K(C,.147,.88),T=f.clone().lerp(p,.18+.44*C).lerp(m,.81*w).multiplyScalar(.83+.224*c()),E=y.x*.47-y.z*.56+2.89*U(_*2.7+v*4.8),D=2.27*U(y.z*1.52+y.x*.72+v*7.37+_*.42),O=_+v*1.6,k=(e,t)=>{let r=o.at(e),a=r.y-r.floor,c=.031*U(e*3.1+t*5.6)+.012*U(e*9.68-t*4.6),u=G(r.y-W(.054,a*.17),r.floor-.003,t)+c*t*(1-t)*4*W(1,a),d=i?.068*(t-v)-.025*(e-_):St((t-v)*x+(e-_)*S,-.079,.079),f=K(W(e,o.length-e),0,.46),p=K(r.y-u,.07,W(.36,.99*a)),m=yt(.025,n+d+.075*(t-.34))*(.36+.64*f)*(.18+.82*p),h=s([r.x,r.z],[r.nx,r.nz],u),g=W(m,l(e),r.floor<-.99?.004+.095*(1-K(t,.32,1)):i?.43:.312),y=1-.984*K(h,0,.35)*K(t,.63,.988),b=.032*K(h,.04,.48)*K(t,.48,.93);return{at:e=>H(r,h+b+e*y,u-r.y),raise:g,u:E+e,slope:K(h,0,.71)*(1-.59*t)}},A=e=>{let t=.8*(1-K(e,.025,.31))+.55*K(e,.72,1);return T.clone().lerp(d,t).multiplyScalar(1-.12*e)},j=k(_,v),M=j.at(j.raise);T.lerp(h,.25*j.slope);let N=t.at(-1);for(let e of t){let t=e[0]-N[0],r=e[1]-N[1],o=bt(t,r*b);if(o<1e-4){N=e;continue}let s=St(t/o,-1,1),l=s>.47&&N[1]+e[1]>.17,x=l?K(n,.179,.31)*K(s,.46,.91):0,S=St(.57*C+.24*s+.13*r,.03,.95),E=yt(x*(.13+.84*w),l?.23*S:.052*S),P=d.clone().lerp(p,.15+.24*E).lerp(m,.31*E),F=T.clone().lerp(f,.36*(1-S)).lerp(h,E*.86),I=F.clone().lerp(g,E*(.48+.38*w));N[1]>.99&&e[1]>.99&&(F.lerp(d,.64),I.lerp(d,.55));let ee=.89+.114*s+.17*r+c()*.129,te=a.push(M,A(v).multiplyScalar(.982+.018*ee),j.u,j.raise,D),ne=j.slope>0&&yt(N[1],e[1])>.72,L=yt(o>.57?3:1,xt(yt(vt(t)/(ne?.223:.48),vt(r)*b/.79))),re=.049+.021*v,ie=-1,ae=-1,oe=-1;for(let t=0;t<=L;t++){let n=W(.28,.164/o),r=L<3||t===0||t===L?t/L:G(n,1-n,(t-1)/(L-2)),s=G(N[0],e[0],r),c=G(N[1],e[1],r),l=k(s,c),d=.5+.5*U(s*9.3+c*17.4+O),f=+(t===0||t===L)*(.59+.41*d),p=re*(.41+.71*d+1.37*f),m=G(c,v,p),h=k(G(s,_,p),m),g=W(i?.044:.084,h.raise*.38)*f,b=W(l.raise*.74,.017+(.019+.005*x)*d+g),S=a.push(l.at(-.008),P,l.u,0,D),C=a.push(l.at(l.raise-b),F.clone().multiplyScalar(.74+.29*d),l.u,.51*l.raise,D),w=h.at(h.raise-g),T=a.push(w,I.clone().multiplyScalar(.72+.5*d-.31*f),h.u,h.raise,D),E=A(m).multiplyScalar(ee-.135*f).lerp(I,x*.16+.043),j=a.push(w,E,h.u,h.raise,D),M=k(G(s,_,.47),G(c,v,.47)),ne=a.push(M.at(M.raise),A(G(c,v,.47)).multiplyScalar(.69+.31*ee),M.u,M.raise,D);if(t&&(a.quad(ie,S,C,ae),a.quad(ae,C,T,oe),a.quad(j-5,j,ne,ne-5),a.tri(te,ne-5,ne)),u&&c>=.999&&y.floor>=0&&l.raise>.16){let e=l.at(l.raise);u.contact(e.x,e.z,y.floor,.38,151)}ie=S,ae=C,oe=T}N=e}}function kt(e,t,n){let{site:r,batch:i}=e,{recess:a,shale:o,iron:s,coral:c,apricot:l,quartz:u}=i.jade?Tt:wt;if(!r||t.floor<0||t.y-t.floor<.85||!jt(t,e))return;for(let e of[-.61,-.3,0,.3,.61])for(let n of[.14,.39,.61])if(!Et(t,r,n,e))return;let d=z(Math.round(t.x*17683+t.z*72787+t.s*103)),f=.24+d()*.117;for(let e=0;e<3;e++){let p=e===0?f:(.32+.26*d())*f,m=p*(.6+.43*d()),h=e===0?0:(e===1?-.34:.279)*n,g=e===0?.267:.41+.05*d(),_=(e,n,r)=>H(t,g+n*p,r*m-(t.y-t.floor),h+e*p),v=s.clone().lerp(l,.174+.26*d()),y=s.clone().lerp(o,.06+.36*d()),b=y.clone().lerp(a,.65),x=_(0,0,0);r.contact(x.x,x.z,t.floor,p*1.63+.13,196);let S=i.push(_(-.13,0,1.05),v),C=[[-1,-.38],[.49,-.55],[.95,-.22],[.88,.41],[-.61,.62],[-1,.29]],w=-1;for(let e=0;e<=C.length;e++){let[t,r]=C[e%C.length],a=.81-.28*t*n+.15*r,o=v.clone().multiplyScalar(.86+.14*t+.15*r),s=y.clone().lerp(c,.19+.17*t),l=_(t*.63+.13,r*.67,a),d=i.push(_(t,r,-.11),b);i.push(_(t*.88+.09,r*.97,a-.12),s),i.push(l,v.clone().lerp(u,.43)),i.push(l,o),e&&(i.quad(w,d,d+1,w+1),i.quad(w+1,d+1,d+2,w+2),i.tri(S,d+3,w+3)),w=d}}}function At(e,t,n,r,i){let a=t.length;if(a<.11)return;let o={batch:e,rim:t,offset:n,rng:r,site:i,limit:Dt(t,n,i)},s=r()*9,c=e=>.5+.109*U(s+e*.78)+.09*U(2*s-.28*e),l=0,u=0,d=2.1+r()*4,f=1.2+s*.18;for(;l<a-1e-4;){let e=t.at(l),n=e.y-e.floor,p=.94+.31*W(n,2.4)+r()**1.14*1.94,m=W(a,l+p);for(let n=l+.66;n<m;n+=.18){let r=t.at(n);if(r.nx*e.nx+r.nz*e.nz<.812){m=n;break}}a-m<.57&&(m=a);let h=U(s+.59*m),g=St((.38+.35*h+.45*(r()-.5))*n,yt(-.19*(m-l),u-m+.26),W(.46*(m-l),.51*(a-m))),_=m===a?m:W(a-.25,m+g),v=(l+m)*.5,y=[[l,0],[m,0],[_,1],[u,1]],b=.237*U(s+l*.89)+.09*U(m*3.1),x=St(.46+.95*(c(v)-.5)+.38*(r()-.5),.18,.79),S=(c(m)-c(l))/(m-l)+(.134+.54*(r()-.52))/yt(1,n),C=n>.74&&m-l>.5&&(r()<.74||n>2.42)?Ct(y,([e,t])=>t-x-(e-v)*S):[y],w=Mt(n)*(.226+r()*.121),T=.079+r()*.091,E=C.length===2&&r()<.57,D=v+(r()-.5)*(m-l)*.49;for(let[e,t]of C.entries()){let i=e===0,a=E?i?w:T:i?.079+.182*r():.114+.098*r(),s=m-l>.97&&n>1.25&&r()<.52,c=i?.19:-.226,u=s?n>2.02&&r()<.58?Ct(t,([e,t])=>t-(x+c)-(e-v)*(S-.041)):Ct(t,([e,t])=>e-D-(.55+.24*h)*(t-.5)):[t];for(let[e,t]of u.entries())Ot(o,t,a*(1-e*.34),b+.134*(.5-e))}if(v>f&&m-l>1.28&&n>=1.15&&i){let e=t.at(v),r=(m-l)*.468;if(e.floor>=0&&[l,v-r*.5,v,v+r*.5,m].every(e=>{let n=t.at(e);return Et(n,i,.09)&&jt(n,o)})){let t=.232+.406*(.5+.5*U(v*3.1+s)),i=.04+.13*vt(h),a=[[v-r,t+.035],[v-r*.84,t-i],[v+.36*r,t+.018],[v+r*.63,t+.108],[v+r*1.05,1],[v-r*.54,1]],c={...o,rng:z(Math.round(e.x*73727+e.z*29873))},l=.036+.274*U(v*1.86+s),u=r>1.17&&n>1.4&&h>.02?Ct(a,([e,t])=>e-v-r*(.6*t-.16)):[a];for(let[e,t]of u.entries())Ot(c,t,.415-e*.041,l-.166*e,!0);f=v+2.4+3.06*vt(h)}}v>d&&v<a-.83&&(kt(o,t.at(v),r()<.5?-1:1),d=v+3.8+5.4*r()),l=m,u=_}}function jt(e,t){return t.limit(e.s)>.414&&t.offset([e.x,e.z],[e.nx,e.nz],e.floor)<.001}function Mt(e){return .34+.66*K(e,.31,1.41)}var{cols:Nt,rows:Pt}=R,{sin:q,cos:Ft,min:It,max:Lt}=Math,{clamp:Rt}=I,J=h,zt={under:V(`#41401a`),ivy:V(`#64751d`),moss:V(`#9ca926`),grass:V(`#b6bf39`),reed:V(`#d8bf34`),tip:V(`#ecda53`)},Bt={under:V(`#285633`),ivy:V(`#518d39`),moss:V(`#77b043`),grass:V(`#90cf52`),reed:V(`#a8dd5d`),tip:V(`#c5ed76`)};function Vt(e){return Rt(.295+.39*q(e.x*1.42+e.z*.66)+.29*Ft(e.z*2.7-e.x*.74)+.31*q(e.x*.62-e.z*.89)+.11*Lt(0,e.nz-e.nx*.4),0,1)}function Ht(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c}=e.jade?Bt:zt,l=Math.ceil(t.length/n),u=-1;for(let n=0;n<=l;n++){let d=t.at(n/l*t.length),f=d.s,p=Vt(d),m=.096+.061*p+.047*q(f*5)+.011*r(),h=It(.91*(d.y-d.floor),.148+.044*q(f*12.7)+.077*q(f*4.4)+r()*.064),g=o.clone().lerp(a,.44-.33*p).multiplyScalar(.82+.26*r()),_=s.clone().lerp(c,p*p*.61).multiplyScalar(.66+.26*r()),v=e.push(H(d,-.12-r()*.062,-.01),g);if(e.push(H(d,.013+.052*q(f*4.1),.009+p*.013+.019*q(f*4.85)),_),e.push(H(d,m,-.022-r()*.042),g),e.push(H(d,m+.014,-h*.83),g.multiplyScalar(.55)),e.push(H(d,.004,-h),i),n>0)for(let t=0;t<4;t++)e.quad(u+t,v+t,v+t+1,u+t+1);u=v}}function Ut(e,t,n,r,i,a,o,s){let c=i.clone().multiplyScalar(.73),l=e.push(t.clone().sub(i),a),u=e.push(t.clone().add(i),a),d=e.push(n.clone().sub(c),o),f=e.push(n.clone().add(c),o),p=e.push(r,s);e.quad(l,u,f,d),e.tri(d,f,p)}function Wt(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c,tip:l}=e.jade?Bt:zt,u=Vt(t),d=q(t.x*3.47-t.z*2.35+.7*Ft(t.x*5.2+t.z*6.4)),f=.5+.5*Ft(t.z*5.91+t.x*5.19+1.15*q(t.z*5.6-t.x*1.83)),p=u**1.5,m=.24+.76*f,h=.108+.043*m+.044*u+.026*n(),g=q(5.9*t.s+2.7*d+1.6*f),_=q(21.3*t.s+2.8*g),v=.057*g+.027*_,y=(.64+.47*n())*(.097+.232*m+.061*u),b=It(.89*(t.y-t.floor),y),x=.128*d-.039-.147*t.nz-.089*t.nx+.117*(n()-.5)+.101*g,S=.029+.06*f+.044*u+.046*(n()-.3)+.014*_,C=(.057+n()*.039)*(.96+.17*u+.06*_),w=a.clone().lerp(o,.28+.44*u),T=s.clone().lerp(l,p*(e.jade?.61:.67)).multiplyScalar(.67+.34*n()+.114*u),E=w.clone().lerp(s,.7).multiplyScalar(.76+n()*.25),D=w.clone().lerp(T,.15+.31*p),O=i.clone().lerp(w,.33+.19*u),k=(n,r,i,a,o)=>{let s=e.push(H(t,n,r-C*.15,i-a),o);return e.push(H(t,n+C*.17,r+.008,i+a),o.clone().multiplyScalar(.88+.21*u)),s},A=k(-.146-n()*.24,-.018,-x*.22,C*.84,E);k(-.006+v,S,.16*x+.027*_,C,T),k(h+.052+.41*v,-b*.2,x*.55+.035*_,C*.69,D),e.push(H(t,h+.071+.046*q(t.s*16),-b,x+.046*g),O),e.quad(A,A+1,A+3,A+2),e.quad(A+2,A+3,A+5,A+4),e.tri(A+4,A+5,A+6);let j=.41+.24*d+.25*(n()-.5)+.29*g,M=Ft(j),N=-q(j),P=.14+.36*p+.14*n(),F=(r,i,a)=>{let s=H(t,-r,-.014),l=P*(.65+.54*n())*i,d=(.032+n()*.033)*i,f=.095*_+.076*g,m=s.clone().add(new J(l*(M*.45-N*f),S*.67,l*(N*.45+M*f))),h=s.clone().add(new J(M*l,.041+u*.128*n(),N*l)),v=o.clone().lerp(c,p*.79).multiplyScalar(.81+.3*n());Ut(e,s,m,h,new J(-N*d,a*d,M*d),E,v.lerp(T,.56),T)};F(.12+.22*n(),1,.35),n()<.94*r*p&&F(.21+.51*n(),.82,.21);let I=.5+.5*q(t.s*27.4+t.x*11-t.z*7),ee=T.clone().lerp(l,.104+.17*I);for(let n of[-1,1]){if(n===1?I>.78*r:I<1-.61*r)continue;let i=(.72+.35*I)*n,a=new J(-t.nz*C*.29,.009,t.nx*C*.29),o=.52+.43*I+.235*i,s=w.clone().lerp(T,.11+.27*I);Ut(e,H(t,-.036+v,S*1.12,.032*i),H(t,h+.078+.4*v,-.064*b,x*.48+.055*i+.036*_),H(t,h+.122+.033*i,-b*o,x*1.07+.082*i+.05*g),a,ee,T.clone().lerp(D,.24),s)}if(f>.48){let r=new J(-t.nz*C*.45,.032,t.nx*C*.45);Ut(e,H(t,.042+v,S*1.14,.018),H(t,h+.107,-.109*b,x*.49+.024*_),H(t,h+.143,-b*(.45+.56*n()),x*1.21+.085*d+.025*g),r,T,D,w.clone().lerp(i,.19))}}function Gt(e,t,n,r){let i=H(t,.074,-.039),a=V(e.jade?`#aff063`:`#c6d637`),o=V(e.jade?`#489437`:`#79a52a`),s=V(e.jade?`#204f25`:`#304418`);for(let c=0;c<5;c++){let l=(c-2)*.49+n()*.11-.04,u=r*(1.03-.42*l*l)*(.73+.49*n()),d=Math.sin(l*1.32),f=new J(t.nx,0,t.nz),p=new J(-t.nz,0,t.nx),m=f.clone().multiplyScalar(.65-.2*Math.abs(l)).addScaledVector(p,d*.83),h=p.clone().multiplyScalar(.93).addScaledVector(f,-d).normalize(),g=e=>i.clone().addScaledVector(m,u*(e+.36*q(e*Math.PI))).addScaledVector(p,l*u*e*e*.31).add(new J(.047*e*e,u*(.59*e-1.42*e*e),0)),_=s.clone().lerp(o,.38+.32*n()),v=-1,y=-1;for(let t=0;t<=10;t++){let r=.9*(t/10)**.8,i=g(r),c=.017*u*(1-r*.79),l=e.push(i.clone().addScaledVector(h,-c),_),d=e.push(i.clone().addScaledVector(h,c),_);if(t&&e.quad(v,l,d,y),v=l,y=d,!(t<1||t===10))for(let t of[-1,1]){let i=g(r+(t>0?.022:0)),c=(.028+.175*q((r+.1)*2.83))*(1-.22*r)*u,l=g(r+.104).addScaledVector(h,c*t),d=g(r+.064).addScaledVector(h,c*.67*t);d.y+=c*.22,l.y-=c*.069,d.addScaledVector(f,c*.28),l.addScaledVector(f,c*.18);let p=o.clone().lerp(a,.06+.71*n()).multiplyScalar((1-.56*r)*(.75+.17*t)),m=g(r+.052).sub(g(r)).normalize().multiplyScalar(u*(.062+.016*r)),v=e.push(i.clone().addScaledVector(m,-.42),s);e.push(d.clone().sub(m),p.clone().multiplyScalar(.52)),e.push(l,p.clone().multiplyScalar(.64)),e.push(d.clone().add(m),p.clone().multiplyScalar(.62)),e.push(i.clone().addScaledVector(m,.7),_),e.push(d.addScaledVector(f,.025*u),p.clone().multiplyScalar(1.38)),e.tri(v,v+1,v+5),e.tri(v+1,v+2,v+5),e.tri(v+2,v+3,v+5),e.tri(v+3,v+4,v+5),e.tri(v+4,v,v+5)}}}}function Kt(e,t,n,r,i,a,o){let{ivy:s,moss:c}=e.jade?Bt:zt,l=V(e.jade?`#817a71`:`#553d3e`),u=V(e.jade?`#235331`:`#344522`),d=V(e.jade?`#ffedcd`:`#ffa261`),f=V(e.jade?`#fffef4`:`#ffa51f`),p=V(e.jade?`#fff5ce`:`#fbd656`);for(let m=.8+3.1*n();m<t.length-.51;m+=(3.1+4*n())/r){let r=t.at(m),h=r.y-r.floor;if(h<.71||r.floor<-.01||r.x<.6||r.z<.6||r.x>Nt-.6||r.z>Pt-.6)continue;let g=a([r.x,r.z],[r.nx,r.nz],r.floor),_=.13*Rt(g/.38,0,1),v=(e,t,n)=>H(r,g+n-_,t-h,e),y=(e,t)=>{let n=v(e,0,t);return n.x>.05&&n.z>.05&&n.x<Nt-.05&&n.z<Pt-.05&&Math.abs(i(n.x*2,n.z*2)/2-r.floor)<.012};if(![-.53,0,.53].every(e=>y(e,.24)&&y(e,.62)))continue;let b=n()<.5?-1:1,x=.106+.081*n();for(let t=0;t<3;t++){let i=t===0?0:t===1?-.22*b:.255*b,a=.3+.066*n(),s=x*(t===0?1:.4+.27*n()),c=v(i,0,a);o(c.x,c.z,r.floor,.165+1.57*s,187);let u=l.clone().lerp(d,.21+n()*.33),f=e.push(v(i-.046,s*1.14,a),u.clone().lerp(d,.44)),p=-1;for(let t=0;t<=6;t++){let n=t*Math.PI/3,r=Ft(n)*s*1.32,o=q(n)*s,c=u.clone().lerp(l,.24+.22*q(n*2)),d=e.push(v(i+r,-.03,a+o),l);e.push(v(i+.78*r-.025,s*(.77+.22*Ft(n*3)),a+.81*o),c),t&&(e.quad(p,d,d+1,p+1),e.tri(f,d+1,p+1)),p=d}}let S=-.19*b,C=v(S,0,.4);o(C.x,C.z,r.floor,.51,154);for(let t=0;t<17;t++){let t=S+.48*(n()-.5),i=(n()-.5)*.51,a=(.11+.22*n())*(1-Math.abs(i)),o=v(t+i*.54,.76*a,.42),l=v(t+i,.97*a,.415+.091*n()),d=new J(-r.nz,.29,r.nx).multiplyScalar(.034+n()*.027);Ut(e,v(t,-.018,.27),o,l,d,u,s,c.clone().multiplyScalar(.58+n()*.61))}if(n()<.66)for(let t=0;t<3;t++){let i=S+.16*(t-1),a=v(i,.16+.126*n(),.49),o=new J(-r.nz,0,r.nx),c=e.push(v(i-.016,-.014,.39),u);e.push(v(i+.016,-.014,.39),u),e.push(a.clone().addScaledVector(o,.011),s),e.push(a.clone().addScaledVector(o,-.011),s),e.quad(c,c+1,c+2,c+3);let l=e.push(a,p),d=new J(-r.nx*.75,.67,-r.nz*.75);for(let n=0;n<=10;n++){let r=n*Math.PI*.2+1.7*t,i=n%2?.031:.057,s=a.clone().addScaledVector(o,Ft(r)*i).addScaledVector(d,q(r)*i);s.y+=n%2?0:.012,e.push(s,n%2?f:p),n&&e.tri(l,l+n,l+n+1)}}}}function qt(e,t,n,r){Ht(e,t,.117/r,n);for(let i=.021;i<t.length;i+=(.062+n()*.081)/r)Wt(e,t.at(i),n,r);for(let i=.73+n()*3.8;i<t.length-.41;i+=(6.8+n()*9.1)/r){let a=t.at(i);a.floor<-.97||It(a.x,Nt-a.x,a.z,Pt-a.z)<1.36||a.y-a.floor<.72||n()>.88*r||Gt(e,a,n,It((a.y-a.floor)*.87,.77+n()*.56))}}var{cols:Jt,rows:Yt}=R,{abs:Xt,ceil:Zt,floor:Qt,max:Y,min:$t,sqrt:en,round:tn}=Math,X=4,nn=Jt*X,rn=Yt*X,an=nn*rn,{smoothstep:on}=I,sn=1.65;function cn(e,t){return`(1.+vec3(.144,.102,.018)*${e}.r*(.5+.5*dot(${t},vec2(.78,-.62))))
         *(1.-vec3(.51,.42,.27)*${e}.g)`}function ln(){let e=new Uint8Array(an*4),t=new Uint8Array(e.length);for(let t=0;t<e.length;t+=4)e[t+2]=e[t+3]=128;t.set(e);let n=new i(e,nn,rn,O);n.name=`Whistlepine / pressure and nap`,n.magFilter=n.minFilter=E,n.needsUpdate=!0;let r=new(an>65535?Uint32Array:Uint16Array)(an),a=new Uint8Array(an),o=0;function s(e){a[e]||(a[e]=1,r[o++]=e)}function c(){let t=new Uint8Array(e.length),n=new(an>65535?Uint32Array:Uint16Array)(an),r=0;function i(){for(;r;){let e=n[--r];t[e*4]=t[e*4+1]=0,s(e)}}function a(e,i,a,o,c,l,u,d,f){if(a<0)return;let p=Y(0,Qt((e-o-u)*X)),m=$t(nn,Zt((e+o+u)*X)),h=Y(0,Qt((i-c-u)*X)),g=$t(rn,Zt((i+c+u)*X));for(let _=h;_<g;_++)for(let h=p;h<m;h++){let p=_*nn+h,m=p*4;if(b&&Xt(b((h+.5)/X,(_+.5)/X)-a)>.12)continue;let g=(h+.5)/X-e,v=(_+.5)/X-i,y=Xt(g)-o+l,x=Xt(v)-c+l,S=Y(y,0),C=Y(x,0),w=en(S*S+C*C),T=$t(0,Y(y,x))+w-l,E=tn(255*d*(1-on(T,-.045,u)));if(E<1||(t[m]||(n[r++]=p,s(p)),t[m+1]=Y(t[m+1],tn(f*(1-on(T,-.23,.29)))),E<=t[m]))continue;t[m]=E;let D=$t(1,E/136)*127/Y(.01,w);t[m+2]=128+tn((g<0?-S:S)*D),t[m+3]=128+tn((v<0?-C:C)*D)}}return{bytes:t,clear:i,stamp:a}}let l=c(),u=c(),d=c(),f=c(),p=[l,u,d,f],m=new(an>65535?Uint32Array:Uint16Array)(an),h=new Float32Array(an),g=new Uint8Array(e.length),_=0;function v(){let i=!1;for(;o;){let n=r[--o],s=n*4;a[n]=0;let c=0,l=0,u=128,d=128;for(let{bytes:e}of p)l=Y(l,e[s+1]),e[s]>c&&(c=e[s],u=e[s+2],d=e[s+3]);(c!==t[s]||u!==t[s+2]||d!==t[s+3]||l!==e[s+1])&&(i=!0,e[s+1]=t[s+1]=l,t[s]=c,t[s+2]=u,t[s+3]=d,c<e[s]?(h[n]||(m[_++]=n),h[n]=sn,g[s]=e[s],g[s+2]=e[s+2],g[s+3]=e[s+3]):(e[s]=c,e[s+2]=u,e[s+3]=d,h[n]&&(h[n]=-1)))}i&&(n.needsUpdate=!0)}function y(r){if(!_||r<=0)return;let i=!1;for(let n=_-1;n>=0;n--){let a=m[n],o=a*4,s=h[a]=Y(0,h[a]-r);s||(m[n]=m[--_]);let c=s/sn,l=c*c*(2-c);for(let n=o;n<=o+3;n++)if(n!==o+1){let r=tn(t[n]+(g[n]-t[n])*l);e[n]!==r&&(e[n]=r,i=!0)}}i&&(n.needsUpdate=!0)}let b,x=(e,t)=>b?.($t(Jt-.001,Y(0,e)),$t(Yt-.001,Y(0,t)))??0,S=[];function C(e){S=e,l.clear();for(let{kind:e,at:[t,n]}of S){if(e===`Lake`)continue;let[r,i]=e===`Base`?[ne,ne]:ae(e)??[.75,.75];l.stamp(t,n,x(t,n),r/2,i/2,.2,.53,1,247)}v()}let w=[],T=0,D=!1;function k(e){let t=!1,n=0,r=0;for(let i of e){if(i.motion?.phase===`jump`)continue;if(i.motion&&i.motion.lift>.03){r++;continue}let e=tn(i.x*X/2)+tn(i.z*X/2)*(nn+1);w[n]!==e&&(w[n]=e,t=!0),n++}if(r!==T&&(T=r,D=!0),t||n!==w.length){w.length=n,d.clear();for(let e of w){let t=e%(nn+1)/X,n=Qt(e/(nn+1))/X;d.stamp(t,n,x(t,n),.465,.465,.17,.51,1,242)}v()}}let A=!1,j=!1,M={bind(e){b=e,C(S),y(1/0)},begin:u.clear,prop(e,t,n,r,i){let a=r*.51;u.stamp(e,t,n,a,a,a,$t(.51,.28+.16*a),$t(1,i/178),0)},end:v,step(e,t,n,r){A||=(f.clear(),!0);let i=.125+.075*r;f.stamp(e/2,t/2,n/2,i,i,i,.31+.12*r,.84+.16*r,31+29*r)}};function N(){f.clear(),j=A=!1,D=T>0,v(),y(1/0)}let P=e=>e>0||D?M.step:void 0;function F(e,t=!1){return(e>0||D)&&(A||j)&&(A||f.clear(),j=A,A=!1,v()),D=!1,y(t?1/0:e),_>0}return{texture:n,pins:C,occupy:k,advance:F,sole:M,sampleFeet:P,reset:N}}var un={cut:.01,fade:6.5,fringe:.51,step:.36},dn=class{texture;damp;ink;last=NaN;drying=!1;width;terrain;constructor(e,t,n){this.width=e,this.terrain=n,this.damp=new Float32Array(e*t),this.ink=new Uint8Array(e*t*2),this.texture=new i(this.ink,e,t,d),this.texture.magFilter=this.texture.minFilter=E,this.texture.needsUpdate=!0}update(e,t,n,r){let{damp:i,ink:a,terrain:o,width:s}=this;if(e===this.last)return;let c=e<this.last,l=!c&&Number.isFinite(this.last)?(e-this.last)/un.fade:0;if(this.last=e,c&&(i.fill(0),a.fill(0),this.drying=!1,this.texture.needsUpdate=!0),!t&&!this.drying)return;let u=e=>!!t&&t[e]>=un.cut&&!n?.[e]&&!r?.[e],d=!1;for(let e=0;e<i.length;e++){let c=u(e),f=c?1:Math.max(0,i[e]-l);if(!c&&t&&!n?.[e]&&f<un.fringe){let t=o[e];(e%s>0&&u(e-1)&&Math.abs(o[e-1]-t)<un.step||e%s<s-1&&u(e+1)&&Math.abs(o[e+1]-t)<un.step||u(e-s)&&Math.abs(o[e-s]-t)<un.step||u(e+s)&&Math.abs(o[e+s]-t)<un.step)&&(f=un.fringe)}(n?.[e]||r?.[e])&&(f=0),f>0&&(d=!0),i[e]=f,a[2*e]=Math.round(255*f),a[2*e+1]=c?255:0}this.drying=d,this.texture.needsUpdate=!0}};function fn(e,t,n,r,i=`1.`){e.uniforms.uDamp=t,e.fragmentShader=`uniform sampler2D uDamp;
`+e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      vec2 spillUV=here.xz/vec2(${n}.,${r}.);
      vec2 dampMask=texture2D(uDamp,spillUV).rg;
      float wetSoil=smoothstep(.015,.84,dampMask.r)*${i};
      diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.52,.56),wetSoil);
      roughnessFactor=mix(roughnessFactor,.32,wetSoil);
    `)}var pn=`
  uniform sampler2D flood;
  uniform float floodTime;
  const vec2 uBox=vec2(${pe.w}.,${pe.d}.);
  const vec2 uTexel=1./(uBox*2.);
  #define uField flood
  #define uTime floodTime
  ${ge}
  ${he}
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
`,{cols:mn,rows:hn}=R,{max:gn,min:_n,sin:Z,cos:vn,floor:yn}=Math,bn=class{roots=[];shapes=[];phases=[];bounds=new y;plant(e,t,n,r,i,a,o,s){this.roots.push(e,t,n,r),this.shapes.push(i,a,o,s);let c=1.12*e-.37*n+.66*Z(n*1.67+e*.69),l=1.87*c+n*1.72;this.phases.push(Z(c)*32767,vn(c)*32767,Z(l)*32767,vn(l)*32767);let{min:u,max:d}=this.bounds;u.set(_n(u.x,e),_n(u.y,t),_n(u.z,n)),d.set(gn(d.x,e),gn(d.y,t),gn(d.z,n))}batch(e,i,a){let o=new g;o.setIndex(e.idx),o.setAttribute(`position`,new t(e.pos,3)),o.setAttribute(`color`,new t(e.colour,3)),o.setAttribute(`normal`,new t(e.normals,3)),o.setAttribute(`tier`,new n(e.tiers,1)),o.setAttribute(`foot`,new t(e.feet,2)),o.setAttribute(`gustPhase`,new v(new Int16Array(this.phases),4,!0)),o.instanceCount=this.roots.length/4,o.setAttribute(`tuft`,new v(new Float32Array(this.roots),4)),o.setAttribute(`sweep`,new v(new Float32Array(this.shapes),4)),o.boundingBox=this.bounds.expandByScalar(1.3),o.boundingSphere=o.boundingBox.getBoundingSphere(new N);let s=new r(o,i);return s.name=a,s.receiveShadow=!0,s.raycast=()=>{},s}},xn=class{pos=[];colour=[];normals=[];idx=[];tier=0;tiers=[];feet=[];footX=0;footZ=0;point(e,t,n,r,i,a){return this.feet.push(this.footX,this.footZ),this.tiers.push(this.tier),this.pos.push(e,t,n),this.colour.push(r,i,a),this.normals.push(-.05*r,1,.08*(i-.5)*r),this.pos.length/3-1}leaf(e,t,n,r,i,a,o,s){this.footX=e,this.footZ=t;let c=this.point(e,-.055,t-r*.79,0,0,o);this.point(e+.14*n,.12*i,t+r*.9,.1,1,o),s&&(this.point(e+.34*n,.68*i,t+.29*a-r*.94,.48,0,o),this.point(e+.43*n,.76*i,t+.33*a+r*.84,.58,1,o),this.idx.push(c,c+1,c+2,c+2,c+1,c+3));let l=this.point(e+n,i,t+a,1,.58,o);this.idx.push(l-2,l-1,l)}};function Sn(){let e=new xn,t=z(230167);for(let[n,r]of[[0,6,9,15],[3,12,5,10],[8,14,1,7],[2,4,11,13]].entries()){e.tier=n;for(let n of r){let r=yn(n/4),i=(n%4-1.5+.7*(t()-.5))*.46-.23,a=(r-1.5+.73*(t()-.5))*.46;e.leaf(i,a,.72+.55*t(),.072+.038*t(),.68+.46*t(),(t()-.5)*.27,.1+.81*t(),n===0||n===10)}}return e}function Cn(){let e=new xn;function t(t,n,r,i,a){let o=e=>({x:t+r*e*(.24+.76*e),y:i*(1.75*e-.75*e*e)-.014,z:n+a*e}),s=-1;for(let t=0;t<=10;t++){let n=t*.1,r=o(n),i=.016-.009*n,a=e.point(r.x-i,r.y+i*.3,r.z,n,.24,2);if(e.point(r.x+i*.62,r.y-i*.6,r.z-i,n,.54,2),e.point(r.x+i*.62,r.y-i*.6,r.z+i,n,.9,2),s>=0)for(let t=0;t<3;t++){let n=(t+1)%3;e.idx.push(s+t,s+n,a+t,a+t,s+n,a+n)}if(s=a,t<7)continue;let c=t%2==0?1:-1,l=t===10?.84:1,u=c*l*(t===10?.033:.113),d=(t,i,a,o)=>e.point(r.x+t*l,r.y+i*l,r.z+u*a,n,o,3),f=d(0,0,0,.4);d(.084,.024,.72,.26),d(.108,.06,.48,1),d(.12,.022,.13,.73),d(.209,.025,.97,.61),e.idx.push(f,f+1,f+2,f,f+2,f+3,f+1,f+4,f+2,f+2,f+4,f+3)}}t(-.18,-.086,.81,.98,-.161),t(.014,.103,.9,.72,.122);for(let t=0;t<7;t++)e.leaf((t%3-1)*.14,(t-3)*.06,.54+.21*Z(t*4.4),.04,.42+.14*vn(t*2),.12*Z(t),.72,!0);return e}function wn(e,t,n,r=!1){let i=new bn,a=new bn,o=r?128:112,s=r?88:75;for(let c=0;c<s;c++)for(let l=0;l<o;l++){let u=c*o+l,d=Math.imul(u+66,0x9e3779b1),f=z(Math.imul(d^d>>>16,569420461)),p=(l+.5+.38*(f()-.5))*mn/o,m=(c+.5+.38*(f()-.5))*hn/s,h=e(p*2,m*2);if(h<=(r?.22:0)||!r&&h/2%.75!=0||t(p*2,m*2)!==`shelf`)continue;let g=h/2,_=(n,i)=>n>=0&&n<mn&&i>=0&&i<hn&&Math.abs(e(n*2,i*2)-h)<=(r?.127:0)&&t(n*2,i*2)===`shelf`,v=e=>_(p-e,m-e)&&_(p+e,m-e)&&_(p-e,m+e)&&_(p+e,m+e);if(!v(.21))continue;let y=.42*Z(.74*p+.4*m)+.27*vn(1.59*m-.5*p)+.38*vn(.65*m-.52*p),b=.5+.24*Z(.67*p+.84*m+2*y)+.26*vn(1.44*m-.57*p),x=.5+.5*Z(3.2*(m+.4*p+y)+.56*Z(1.8*p-m)),S=.49*b+.51*x,C=(.045+.038*S)*(.9+.2*f()),w=-.36+.245*y+.2*(f()-.5)+.07*Z(p*2.7+m),T=(.91+.18*f())*(f()<.5?1:-1),E=v(.54)?.216+.021*S:v(.37)?.164:.099,D=vn(w),O=Z(w);i.plant(p,g,m,C,E*D,E*O,T,S*.83+.17*f());let k=yn(c/8)*(o/8)+yn(l/8),A=Math.imul(k+141,0x7183bba3)>>>0;if(l%8!=1+A%6||c%8!=1+(A>>>8)%6||!v(.44)||v(1.62)&&f()>(r?.21:.135))continue;let j=.4+.23*f(),M=.47+.27*f(),N=p+j*1.27*D,P=m+j*1.27*O;_(N,P)&&_(N+.34*O,P-.34*D)&&_(N-.34*O,P+.34*D)&&(a.plant(p,g,m,M,j*D,j*O,T,.35+.65*f()),n(p,m,g,.33,82))}return{lawn:i,oats:a}}function Tn(e,t){let n=t.matrixWorld.elements,r=e.matrixWorld.elements,i=t.projectionMatrix.elements,a=Math.abs(i[0]*r[0]);if(i[15]===1)return a;let o=Math.abs(n[13]-r[13]);return a*Math.abs(n[9])/gn(.01,o)}var En=`
  vec2 fieldSize=vec2(${mn}.,${hn}.);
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
  contactLight=${cn(`pad`,`push`)};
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
`,Dn=`
  #include <project_vertex>
  // Use the vertex already projected by Three, not a second MVP product.
  float span=projectionMatrix[0][0]*length(modelMatrix[0].xyz)*length(sweep.xy)/max(gl_Position.w,.1);
  // Judge the pair of seedheads by their husks rather than their
  // much longer stems, or they look like lit pixels in the wide shot.
  fidelity=smoothstep(.003,.020,span*(tuft.w>.3 ? .49 : 1.))*clip*detail;
`;function On(e,t){return`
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
`}function kn(e,t,n=!1,r=be(n),i=!1){let a=ln();a.pins(e.pins);let c={value:null},l={value:null},u={value:0},d={value:null},f={value:0},m=new s({roughness:.92,side:2,vertexColors:!0}),h={value:new o},g={value:new p},_={value:4};m.name=`Whistlepine / velvet sward`+(n?` / jade`:``),m.customProgramCacheKey=()=>m.name+(i?` / sculpted`:``),m.onBeforeCompile=e=>{Object.assign(e.uniforms,{air:h,crosswind:g,pileLevel:_,flood:d,floodTime:f,pads:{value:a.texture},finishMask:{value:t},groundPigment:{value:Se()}});let o=`varying vec3 here; varying vec4 fiber; varying float fidelity; varying vec3 contactLight; varying float rootY;
`;e.vertexShader=o+pn+`attribute vec4 tuft, sweep, gustPhase; attribute float tier; uniform vec4 air; uniform vec2 crosswind;
attribute vec2 foot; uniform float pileLevel; uniform sampler2D pads;
`+e.vertexShader.replace(`#include <begin_vertex>`,En).replace(`#include <project_vertex>`,Dn),e.fragmentShader=o+`uniform sampler2D finishMask, groundPigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,On(n,r)).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),i&&(fn(e,c,mn,hn),e.vertexShader=`uniform sampler2D uDamp;
`+e.vertexShader.replace(`here=transformed;`,`
        float film=texture2D(uDamp,tuft.xz/vec2(${mn}.,${hn}.)).g;
        transformed.y=mix(transformed.y,tuft.y-.005,film);
        here=transformed;`)),ye(e,!0,i)};function v(e,t,n){let{lawn:r,oats:a}=wn(e,t,n,i);if(!r.roots.length)return;let o=r.batch(Sn(),m,m.name),s=NaN;function c(e,t,n){let r=u.value;r!==s&&(h.value.set(.66*vn(1.95*r),-.66*Z(1.95*r),.34*vn(3.2*r),-.34*Z(3.2*r)),g.value.set(.073*vn(.8*r),.073*Z(.8*r)),s=r);let i=Tn(o,n),a=_.value=1+I.clamp((i-.043)/.019,0,3);o.geometry.setDrawRange(0,a<=1?18:a<=2?36:a<=3?48:60)}if(o.onBeforeRender=c,a.roots.length){let e=a.batch(Cn(),m,`Whistlepine / seedheads`);e.onBeforeRender=c,o.add(e)}return o}return{plant:v,clock:u,damp:c,poolField:l,flood:d,floodTime:f,footprint:a.texture,occupy:a.occupy,pins:a.pins,advance:a.advance,sole:a.sole,sampleFeet:a.sampleFeet,reset:a.reset,dispose:()=>{m.dispose(),a.texture.dispose()}}}var{cols:An,rows:jn}=R,{cos:Mn,sin:Nn,round:Pn,max:Fn,min:In,PI:Ln}=Math,Rn={arch:[-5.49,5.49].map(e=>[e,0,1.24,1.3,.09]),aqueduct:[-8.34,-2.78,2.78,8.34].map(e=>[e,0,1.05,1.25,.09]),column:[[0,0,1.58,1.36,.1]],crescent:[[-2.67,0,1.46,1.38,.1],[.96,.44,.77,.71,.67],[-.24,.12,.52,.56,.47]],seawall:[[-.045,0,4.135,1.09,.1],[4.13,.32,.6,.77,.58]],turf:[[0,0,1.97,1.425,.14]],rock:[[-.48,-.22,1.16,.94,.87],[.88,.37,.9,.72,.68],[-1.34,.66,.48,.5,.46]],tree:[[0,0,.4,.4,.4],[-.65,.14,.53,.51,.5],[.68,.1,.414,.43,.4]],bush:[[-.65,-.26,.53,.4,.39],[.12,.39,.35,.3,.3]],buoy:[[-.33,0,.71,.68,.67],[.61,.12,.51,.51,.5]]},zn={Base:[0,0,ne,ne,.092],"Evac pylon":[0,0,1.45,1.05,.06],pylon:[0,0,1.025*.84,1.025*.84,.026],turret:[0,0,.8645,.8645,.023]},Bn=.32,Vn=.4,Hn=12;function Un(n){let r=[],i=[],a=[],o=[],s=[];function c(e,t,n,o,s){r.push(e,t,n),a.push(0,1,0),i.push(o,s,0)}for(let[e,t,n,i,a,l]of[[-.083,.036,.51,.019,-.026,.24],[-.061,.014,.66,.022,-.003,.79],[-.031,.019,.88,.025,.022,.62],[.003,.008,1.1,.023,.024,.94],[.036,.021,.89,.028,.044,.48],[.077,.047,.55,.018,.051,.37]]){let u=r.length/3,d=.089-.034*l;c(e-i*.46,-.013,d,0,l),c(e+i*.54,-.007,d+.005,0,l),c(e+.21*a-i*.81,.52*n,.016+.54*t,.5,l-.18),c(e+.27*a+i*.78,.6*n,.02+.59*t,.56,l+.1),c(e+a,n,t,1,l),s.push(u,u+1,u+4),o.push(u,u+1,u+2,u+2,u+1,u+3,u+2,u+3,u+4)}let l=new g;l.setIndex([...s,...o]),l.setDrawRange(s.length,o.length),l.setAttribute(`position`,new t(r,3)),l.setAttribute(`color`,new t(i,3)),l.setAttribute(`normal`,new t(a,3));let u=new e(new Float32Array(Hn*n),Hn);return u.setUsage(f),l.setAttribute(`bunch`,new j(u,4,0)),l.setAttribute(`comb`,new j(u,4,4)),l.setAttribute(`age`,new j(u,4,8)),l.instanceCount=0,l.boundingBox=new y(new h,new h(An,8,jn)),l.boundingSphere=l.boundingBox.getBoundingSphere(new N),{g:l,data:u,wide:s.length,near:o.length}}var Wn=`
  vec2 normalOut=comb.xy;
  vec2 along=vec2(-normalOut.y,normalOut.x);
  float tip=color.r;
  float t=clamp((seatTime-age.x)/${Bn},0.,1.);
  float spring=t*(1.-t);
  float contact=age.y<0.?1.:1.-smoothstep(0.,${Vn},seatTime-age.y);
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
`;function Gn(e,t,n,r,i,a=!1){let o=new s({roughness:.92,side:2,vertexColors:!0});return o.name=`Whistlepine / gathered velvet`+(r?` / jade`:``),o.customProgramCacheKey=()=>o.name+(a?` / sculpted`:``),o.onBeforeCompile=o=>{Object.assign(o.uniforms,{breeze:e.clock,flood:e.flood,floodTime:e.floodTime,seatTime:i,finishMask:{value:t},groundPigment:{value:Se()},pads:{value:e.footprint}}),o.vertexShader=`varying vec3 here; varying vec2 fleece; varying float rootY;
`+pn+`
      attribute vec4 bunch, comb, age;
      uniform float seatTime, breeze;
    `+o.vertexShader.replace(`#include <begin_vertex>`,Wn),o.fragmentShader=`varying vec3 here; varying vec2 fleece; varying float rootY;

      uniform sampler2D finishMask, groundPigment, pads;
    `+o.fragmentShader.replace(`#include <color_fragment>`,`
      vec2 p=here.xz;
      ${n}
      vec2 uvPad=p/vec2(${An}.,${jn}.);
      vec4 pressure=texture2D(pads,uvPad);
      vec2 napDir=(pressure.ba*255.-128.)/127.;
      float raised=smoothstep(.03,.93,fleece.x);
      vec3 turf=diffuseColor.rgb*${cn(`pressure`,`napDir`)};
      turf*=1.+raised*(.38*(fleece.y-.58)-.19);
      turf=mix(turf,${r?`vec3(.42,.82,.16)`:`vec3(.46,.69,.047)`},raised*(.12+.31*fleece.y));
      diffuseColor.rgb=turf;
    `).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),a&&fn(o,e.damp,An,jn),ye(o,!0,a)},o}function Kn(e,t,n,r,i,a,o,s,c=!1){let l=e(r*2,i*2)/2,u=[];if(l<=0||r<0||i<0||r>=An||i>=jn)return u;let d=Mn(a),f=Nn(a),p=(n,r)=>n>=0&&n<An&&r>=0&&r<jn&&t(n*2,r*2)===`shelf`&&Math.abs(e(n*2,r*2)-l*2)<=(c?.096:0),m=z(Math.imul(Pn(r*311),40777)^Pn(i*1293));for(let[t,a,h,g,_]of n){let n=r+(t*d+a*f)*o,v=i+(a*d-t*f)*o,y=(h-_)*o,b=(g-_)*o,x=_*o,S=x*Ln*.5;for(let t=0;t<4;t++){let r=[1,0,-1,0][t],i=[0,1,0,-1][t],a=t%2?y:b,o=t%2?b:y,h=2*a+S;if(h<.01)continue;let g=Fn(1,Pn(h/.176)),_=h/g;for(let t=0;t<g;t++){let h=_*(t+.37+.26*m()),g=Fn(0,h-2*a)/x,y=r*Mn(g)-i*Nn(g),b=i*Mn(g)+r*Nn(g),S=In(h,2*a)-a,C=o*r-S*i+y*x,w=o*i+S*r+b*x,T=n+C*d+w*f,E=v+w*d-C*f,D=y*d+b*f,O=b*d-y*f,k=m()*Ln*2,A=.79+.35*m(),j=(m()-.5)*.088+.058*(-O-.36*D),M=.36+.56*(.5+.24*Nn(T*8.92+E*5.7)+.26*Nn(E*9.7-T*11.3))+.29*m(),N=s*M*(1+.3*(1.3-M));p(T,E)&&p(T+.16*D,E+.16*O)&&p(T+.14*D-.14*O,E+.14*O+.14*D)&&p(T+.14*D+.14*O,E+.14*O-.14*D)&&u.push(T,c?e(T*2,E*2)/2:l,E,N,D,O,In(1.13,_/.18)*(.84+.32*m()),j,0,-1,k,A)}}}return u}function qn(e,t,n,i,a,o,s,c=!1){let l={value:0},u=Gn(e,n,s,o,l,c),d=Un(512),f=!1,p=1/0,m=0,h=!0,g=new r(d.g,u);g.name=u.name,g.receiveShadow=!0,g.visible=!1,g.raycast=()=>{},g.onBeforeRender=(e,t,n)=>{let{g:r,wide:i,near:a}=d;Tn(g,n)<.055?r.setDrawRange(0,i):r.setDrawRange(i,a)};let _=new Map,v=new Map,y=new Map,b=[y,_,v];function x(e,t){let n=new Set,r=l.value;t((t,o,s,l,u,d,p)=>{if(!o)return;n.add(t);let g=e.get(t);if(g&&g.until<0)return;let _=g?.sites??Kn(i,a,o,s,l,u,d,p,c);e.set(t,{sites:_,since:h?r-Bn:r,until:-1}),h||(m=r+Bn),f=!0});for(let[t,i]of e)i.until<0&&!n.has(t)&&(h?e.delete(t):(i.until=r,p=In(p,r+Vn)),f=!0)}function S(t){e.pins(t),x(_,e=>{for(let{kind:n,at:[r,i]}of t)(n===`Base`||n===`Evac pylon`)&&e(n+`:`+r+`:`+i,[zn[n]],r,i,0,.5,n===`Base`?.174:.127)})}function C(e){x(v,t=>{for(let{kind:n,at:[r,i],yaw:a,lift:o,scale:s}of e)!Rn[n]||o>.035*s||o<-.22*s||t([n,r,i,a,s].join(`:`),Rn[n],r,i,a*Ln/180,s/2,In(.175,.145*s))})}let w=[];function T(t){e.occupy(t);let n=0,r=!1;for(let e of t){if(e.kind===`hq`||e.motion&&(e.motion.phase===`jump`||e.motion.lift>.03))continue;let t=(e.x+An*2*e.z)*2+Number(e.kind===`turret`||e.kind===`water`);w[n]!==t&&(w[n]=t,r=!0),n++}(r||n!==w.length)&&(w.length=n,x(y,e=>{for(let t of w){let n=Math.floor(t/2),r=t%2?`turret`:`pylon`;e(String(t),[zn[r]],n%(An*2)/2,Math.floor(n/(An*2))/2,0,.5,r===`turret`?.118:.133)}}))}function E(){let e=0;for(let t of b)for(let n of t.values())e+=n.sites.length/Hn;e>d.data.count&&(d.g.dispose(),d=Un(2**Math.ceil(Math.log2(e))),g.geometry=d.g);let{g:t,data:n}=d,r=0;for(let e of b)for(let t of e.values()){n.array.set(t.sites,r);for(let e=r;e<r+t.sites.length;e+=Hn)n.array[e+8]=t.since,n.array[e+9]=t.until;r+=t.sites.length}g.visible=e>0,t.instanceCount=e,n.clearUpdateRanges(),r&&(n.addUpdateRange(0,r),n.needsUpdate=!0),f=!1}function D(e,t=!1){if(t||p<=e){p=1/0;for(let n of b)for(let[r,i]of n)i.until>=0?t||e>=i.until+Vn?(n.delete(r),f=!0):p=In(p,i.until+Vn):t&&i.since>e-Bn&&(i.since=e-Bn,f=!0);t&&(m=0)}f&&E()}function O(t,n=!1){let r=e.advance(t,n),i=l.value+=Fn(0,t);return h=n||t<=0,D(i,h&&f||n&&(m>0||p<1/0)),r||m>i||p<1/0}return S(t),{...e,mesh:g,pins:S,place:C,occupy:T,advance:O,reset:()=>{e.reset(),D(l.value,!0)},dispose:()=>{u.dispose(),e.dispose()}}}var{cols:Jn,rows:Yn}=R,{hypot:Xn,ceil:Zn,min:Qn,max:$n}=Math,er=()=>0;function tr(e,t,n,r){let i=ue(n),a=[],o=0;function s(){a.length>1&&r.push({rim:new ht(a),tier:n}),a=[]}for(let n=1;n<t.length;n++){let r=t[n-1],c=t[n],l=de(r,c);if(l<1e-5)continue;let u=(c[1]-r[1])/l,d=(r[0]-c[0])/l,f=Zn(l/.14);for(let t=0;t<f;t++){let[n,p]=L(r,c,(t+.5)/f),m=n+.043*u,h=p+.043*d,g=m<0||m>Jn||h<0||h>Yn?-1.35:e(m*2,h*2)/2,_=e=>{let[t,n]=L(r,c,e/f);return{x:t,z:n,nx:u,nz:d,y:i,floor:g,s:o+l*e/f}},v=a.at(-1);if(v&&(v.nx*u+v.nz*d<.83||Math.abs(v.floor-g)>.39)&&s(),i-g<.19)s();else{if(!a.length)a.push(_(t));else if(v){let e=Xn(v.nx+u,v.nz+d);v.nx=(v.nx+u)/e,v.nz=(v.nz+d)/e}a.push(_(t+1))}}o+=l}s()}function nr(e,t,n,r){let i=V(`#ffedc8`),a=V(n.jade?`#9b7955`:`#954f38`),o=V(n.jade?`#e7c696`:`#e99b67`),s=V(`#fff9dc`).multiplyScalar(1.16);for(let c of[`left`,`right`]){let l=c===`left`?`right`:`left`,u=[0];for(let e=1;e<t.length;e++){let n=de(t[e-1][c],t[e][c]);u.push(u[e-1]+n)}let d=u.at(-1);if(d<1e-4)continue;let f=d/$n(1,Math.round(d/1.44)),p=[],m=-1,g=()=>{p.length>1&&r.push({rim:new ht(p),tier:0,road:!0}),p=[]};for(let r=0;r<t.length;r++){let _=t[r],v=_[c],y=_[l],b=de(v,y);if(b<.001){g(),m=-1;continue}let[x,S]=v,C=(x-y[0])/b,w=(S-y[1])/b,T=ue(re(e,[x+C*.04,S+w*.04]));_.y-T>.12?p.push({s:u[r],x,z:S,nx:C,nz:w,y:_.y,floor:T}):g();let E=t[r-1]??_,D=u[r-1]??0,O=e=>{let t=(e-D)/(u[r]-D||1),p=L(E[c],v,t),g=L(E[l],y,t),x=E.y+(_.y-E.y)*t,S=(t,r,i)=>{let[a,o]=L(p,g,t);return n.push(new h(a,x+r,o),i,e,t*b)},C=Qn(e,d-e),w=I.smoothstep(C,0,.62),T=Math.abs(e-f*Math.round(e/f)),O=1-I.smoothstep(T,.005,Qn(.032,.19*f)),k=.006+w*Qn(.146,.039*b)*(1-.26*O),A=.973+.044*Math.sin(37*Math.floor(e/f)),j=i.clone().multiplyScalar(A).lerp(a,.63*O),M=s.clone().lerp(o,.79*O),N=o.clone().multiplyScalar(c===`right`?.93:.75).lerp(a,.58*O),P=S(.031,.002,a);if(S(.035,k*.8,N),S(.043,k*.972,M),S(.048,k,j),S(.082,k,j),S(.09,k*.955,M),S(.096,k*.78,N),S(.099,.002,a),m>=0)for(let e=0;e<7;e++)n.quad(m+e,P+e,P+e+1,m+e+1);m=P};for(let e=Math.max(1,Math.floor(D/f));e*f<u[r]+.032&&e*f<d-.001;e++){let t=Qn(.032,f*.19);for(let n of[e*f-t,e*f,e*f+t])n>D+1e-4&&n<u[r]-1e-4&&O(n)}(!r||u[r]>D+1e-4)&&O(u[r])}g()}}function rr(e,t,n=ce(e).quarryShelf,r=!1){let i=e.stamps.some(e=>e.flare),a=i?ce(e,!1,!1).quarryHeight:t,o=i?le(e):void 0,{tex:s,contact:c,shadeProps:u,floorAt:d}=Ce(t),f=be(r),p=qn(kn(e,s,r,f),e.pins,s,t,n,r,f);return p.sole.bind(d),{key:r?`orchard-jade-v1`:`whistlepine-v4`,mask:s,pigment:Se(),footprint:p.footprint,turf:p,shadeProps:e=>{p.sole.begin(),u(e,p.sole.prop),p.sole.end(),p.place(e)},paint:f+`
      vec4 pressure=texture2D(footprint,p/vec2(${Jn}.,${Yn}.));
      // A soft change of sheen, not a second shadow. It remains readable
      // when the individual blades recede at the strategy camera distance.
      if(here.y>.01){
        vec2 napDir=(pressure.ba*255.-128.)/127.;
        diffuseColor.rgb *= ${cn(`pressure`,`napDir`)};
      } else diffuseColor.rgb *= 1.-vec3(.51,.42,.27)*pressure.g;
    `,walls:Pe(!1,r),road:Pe(!0,r),laneUV:!0,detail(i,s){let u=new l,d=new mt(!0,r),f=new mt(!1,r);u.name=(r?`Orchard Jade`:`Whistlepine`)+` / contour relief`;let m=[];for(let{tier:e,polygons:t}of i)if(!(e<=0))for(let n of t)for(let t of n)tr(a,t,e,m);for(let t of s)nr(e,t,d,m);let h=$n(.12,Qn(1,370/(m.reduce((e,t)=>e+t.rim.length,0)||1)));for(let{rim:e,tier:n,road:r}of m){let i=e.path[0],a=Math.round(i.x*18223+i.z*52089+n*78897),s=o&&!r?(e,t,r)=>o(e,t,n,r):er;if(At(d,e,s,z(a),r?void 0:{heightAt:t,contact:c}),!r){if(qt(f,e,z(a+2297),h),o)for(let t=.08;t<e.length;t+=.18){let n=e.at(t);if(n.floor<-.01)continue;let r=s([n.x,n.z],[n.nx,n.nz],n.floor);r>.03&&c(n.x+n.nx*r,n.z+n.nz*r,n.floor,.57,Qn(111,r*131))}Kt(f,e,z(a+5327),h,t,s,c)}}d.count&&u.add(d.mesh()),f.count&&u.add(f.mesh());let g=p.plant(t,n,c);return g&&(g.add(p.mesh),u.add(g)),u}}}function ir(){return new x({name:`Tidecut · mineral wash`,fog:!0,uniforms:F.clone(te.fog),vertexShader:`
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
    `})}var{sin:Q,cos:ar,PI:or}=Math,{lerp:sr,smoothstep:cr}=I,lr=or*2,ur=-2.8,dr=(e,t)=>Math.sign(e)*Math.abs(e)**+t,fr={x:8.5,y:9,z:-10,width:7.5},pr=class{xyz=[];bed=[];tris=[];add(e,t,n,r,i=!1){let a=this.xyz.length/3;for(let o=0;o<e;o++)for(let e=0;e<t;e++){let[s,c,l,u,d,f]=r(o,e*lr/t);if(this.xyz.push(s,c,l),this.bed.push(u,d,n,f),!o)continue;let p=a+(o-1)*t+e,m=a+(o-1)*t+(e+1)%t;i?this.tris.push(p,m,p+t,m,m+t,p+t):this.tris.push(p,p+t,m,m,p+t,m+t)}if(!i){let n=a+(e-1)*t;for(let e=1;e<t-1;e++)this.tris.push(n,n+e+1,n+e)}}mesh(e,n){let i=new b;i.setAttribute(`position`,new t(this.xyz,3)),i.setAttribute(`bed`,new t(this.bed,4)),i.setIndex(this.tris),i.computeVertexNormals(),i.computeBoundingSphere();let a=new r(i,n);return a.name=e,a}},mr=[[8,-3,21.2,-3,-14.1,3.8],[9,2.5,21.5,.4,-14,3.6],[11,6.7,23.8,4,-13.6,3.5],[15,10.2,26.4,7.3,-13.2,3.7],[19,12.6,29.5,9.7,-12.9,3.5],[24,15.1,33.2,11.9,-12.4,3.4],[31,17.5,37,13.3,-12.1,3.1],[39,19.5,41,13.9,-11.4,3],[45,19.6,45,13.3,-11.1,2.95],[50,18.3,48,11.8,-10.9,3.1],[53,15.7,50,9.5,-11,3.3],[55,11.7,51,6.4,-12.1,3.2],[55,6.8,50,3.1,-13.4,3.1],[56,1.8,48,-.6,-14.1,3.35],[58,-3,45,-3,-14.4,3.9]],hr=[[90,-3,96,-3,-17,2.5],[90.5,1.9,96,.1,-17,2.4],[92,4.9,97,3.1,-17,2.3],[95,6.4,98,4.4,-16.5,2.1],[99,7.9,100,4.9,-16,1.9],[103,9.1,102,4.2,-16,1.8],[105,8.5,103,3.1,-16.2,1.95],[106,4,104,.5,-16.6,2.05],[108,-3,104,-3,-17.2,2.35]];function gr(e,t,n,r){let i=(t.length-1)*4,a=t===mr,o=a?36:24,s=e=>new C(t.map(t=>new h(t[e],t[e+1],t[4]))).getPoints(i),c=s(0),l=s(2);e.add(i+1,o,n,(e,n)=>{let o=e/i,s=Math.min(t.length-2,Math.floor(e/4)),u=sr(t[s][5],t[s+1][5],e/4-s),d=.5+.5*dr(ar(n),.84),f=dr(Q(n),.81),p=.45*Q(o*27+f*1.6)+.29*Q(11*o-2*n)+.26*Q(47*o+n),m=.29*p+.14*ar(o*23-4*n),{x:h,y:g,z:_}=l[e].clone().lerp(c[e],d),v=cr(o,.145,.255)*(1-cr(o,.68,.81)),y=.142+.046*p-.203*Math.exp(-((o-.41)**2)/.0048),b=d-1+y-(1-v)*.5,x=cr(b,-.042,.016),S=.27*x-.09*Math.exp(-((b+.054)**2)*450),C=.97*d+.126*ar(11*o-2.7*d)+.056*p+.063*f+.046*Q(33*o+3*d),w=.765+.235*cr(d,.09,.43)-.17*Math.exp(-((b+.039)**2)*700),T=a?Math.max(0,g-4):0,E=r?h*r.span+r.east:h,D=g+m+x*.21-.35*T,O=_+(u+m+S)*f-.15*(1-d)-.53*T;return[E+m,r?(D-xe)*r.rise+xe:D,O+(r?.forward??0)*T,C,b,w*(a?vr(E,g,_,void 0,r?.cliffs):1)]},!0)}var _r=[[-1,1.14],[.02,1.07],[.18,1.01],[.3,.99],[.53,.968],[.61,.96],[.76,.901],[.85,.87],[.89,.873],[.925,.925],[.964,.904],[1,.821],[1.035,.63],[1.054,.31],[1.057,.07]];function vr(e,t,n,r,i=xr){let a=0;for(let o of i){if(o===r||t>=o[4])continue;let i=(e-o[0])/o[2],s=(n-o[1])/o[3],c=1-cr(i*i+s*s,.69,1.58);a=Math.max(a,c*cr(o[4]-t,0,3.4))}return 1-.225*a}function yr(e,t,n=xr){let[r,i,a,o,s,c,l,u=0,d=`grass`]=t,f=r*.63+i*.93,p=Math.min(1,a/3,o/3),m=ar(c),h=Q(c),g=d===`grass`,_=p<.8?12:u>.3?20:32,v=g?_r:[[-1,1.24],[.03,1.01],[.42,.85],[.79,.65],[.96,.43],[1,.09]];e.add(v.length,_,u,(e,c)=>{let[p,_]=v[e],y=.08*Q(3*c+f)+.038*Q(5*c+f*2+p*.65)+.021*Q(7*c-1.6*p),b=.022*Q(8*c+f)*Q(9*p+f),x=g&&s<5?.3:0,S=_*(1+y+b)*(1-x*Math.max(0,p)),C=a*S*dr(ar(c),.83),w=o*S*dr(Q(c),.83),T=C/a,E=.5*Q(5*c+f)+.3*Q(7*c-f)+.2*ar(11*c),D=.102*Q(c*2+p*1.5+f)-.04*Q(c*4+p*2),O=cr(p,.72,1.04),k=p+p*(T*l+.053*Q(3*c+f)*_+(1-O)*D-O*_*.027*E),A=(g?1-.22*Math.exp(-((p-.865)**2)*470):1)+.033*E,j=g?p-.918+.032*E:d===`pebble`?3:-1,M=r+C*m-w*h+.045*a*p*Q(f),N=e===0?ur:-1.05+(s+1.05)*k,P=i+C*h+w*m+.06*o*p*ar(f);return[M,N,P,p+.124*T+.094*Q(2*c+f+p*1.5)+.025*E,j,A*(u>.2?1:vr(M,N,P,t,n))]})}function br(e,t){let{x:n,y:r,z:i,width:a}=t,o=a/2+.24,s=r-.15,c=[[ur,.8,1.06],[1,.07,1.04],[s-.5,-.35,1],[s-.15,-.32,1],[s,-.35,.97],[s,-.63,.93]];e.add(c.length,16,0,(e,t)=>{let[r,a,l]=c[e],u=dr(ar(t),.12),d=dr(Q(t),.12);return[n+u*o*l,r,i+a+(d-1)*9*.5,r/s-.1,-1,.86]})}var xr=[[-5.65,-17.75,9.33,8.35,12.3,.12,-.05],[1.52,-14.4,3.26,5.85,9.54,-.07,-.06],[14.9,-15.1,2.8,6,10.2,.09,-.06],[5,-25.5,17,7.3,15.2,.12,-.16],[-15.6,-13.9,11.7,10.3,17,.14,-.29],[-13.65,-2.6,6.45,10.6,9.5,-.17,-.27],[-18.3,9,10.4,13.1,12.9,-.08,.02],[-17.2,20.2,8.4,11.5,9.25,.25,-.086],[-27.5,4.2,11.5,24.5,18.7,-.18,.12],[-20.5,28.2,8.6,8.4,4.75,.29,-.16],[57.9,-15.9,3.3,3.9,5.1,-.2,-.25,.04],[51.96,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[55.4,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[58.9,-13.6,2,2.1,1.6,-.2,-.2,.05,`stone`]],Sr=[[79,-17.5,3.15,2.85,2.45,.19,-.24,.32],[81.1,-17.1,1.91,2.11,1.25,-.15,-.13,.32,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[35.3,-27.1,3.48,2.93,1.84,.15,.13,.41],[59,-37,6.1,4.1,3.1,.02,-.21,.43],[87,-37,2.9,3.25,2.4,.1,-.11,.48],[20.4,-31,9.6,6.8,6,-.19,-.22,.39],[-19,-34,24,16,21,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]];function Cr(e){let t=[[ur,1.06],[-1.05,1],[-.93,.958],[-.74,.905],[-.51,.844],[-.15,.713],[.42,.51],[.72,.34],[.86,.09]];e.add(t.length,80,0,(e,n)=>{let[r,i]=t[e],a=55+29*Q(n);return[-27+(14.36+1.08*ar((a-42)*.38)+9.5*cr(a,59,80))*dr(ar(n),.54)*i,r,55+(a-55)*i,1-i,2,1]})}var wr=[[-24,68.9,10.7,8.1,3.76,.18,-.15],[-9.9,43,1.16,1.18,-.19,.31,.16,0,`pebble`],[-8.35,48.6,2.19,1.65,.43,.6,-.21,0,`pebble`],[-8.23,53.3,1.14,.91,-.36,-.23,.04,0,`pebble`],[-10.19,55.8,.74,.56,-.58,.54,-.27,0,`pebble`],[-7.74,61.1,1.66,1.3,.06,.62,.18,0,`pebble`]];function Tr(e=ir(),t,n=!0){let r=new l;r.name=`Tidecut coast`;let i=t?.lip??fr;r.userData.tidecutLip={...i};let a=new pr;gr(a,mr,0,t),r.add(a.mesh(`Great arch`,e));let o=new pr;br(o,i);let s=t?.cliffs??xr;for(let e of s)yr(o,e,s);r.add(o.mesh(`Cascade cliffs`,e));let c=new pr;n&&gr(c,hr,.36);for(let e of t?.islands??Sr)yr(c,e,s);if(r.add(c.mesh(`Distant arcades`,e)),n){let t=new pr;Cr(t);for(let e of wr)yr(t,e,s);r.add(t.mesh(`Golden strand`,e))}return r}var{sin:Er,cos:Dr,min:Or,max:kr,hypot:Ar,PI:jr}=Math,{lerp:Mr,clamp:Nr}=I,Pr=[[0,6,9,20,26,34,37,44,55,60],[0,10,14,21,30,34,44,51,60,64,69,82,88,96],[0,9,14,19,30,33,40,52,60],[0,7,18,23,37,44,48,55,65,68,76,80,89,96]],Fr=[[[8,7.2,2.1],[29,13,2.9],[42,4,1.52],[53,8,2.2]],[[8.9,10,2.36],[19,4.7,1.23],[27,10.45,3.07],[33,4.9,2.15],[48,18.75,3.22],[57.5,7.2,1.07],[71,8.5,2.87],[85,5.6,1.5]],[[5,5,1.51],[16,8,2.28],[34,13,2.68],[51,6,1.61]],[[8,11,2.1],[26,7.3,2.74],[42,4.9,1.53],[57,14,3.19],[70,6,1.46],[82,9,2.42]]],Ir=[[16,45],[14,36.5,65,88.4],[23,47],[16,33,72]];function Lr(e,t,n,r){let i=(e,n)=>new T(t?n:e),a=i(6369090,8416349),o=i(8602713,0xb19982),s=i(0xb75b40,0xd3b697),c=i(0xe17a46,0xf0d8bc),l=i(0xffb978,0xfff2d6),u=i(0xffda90,0xfffaeb),d=i(7832358,4363052),f=i(0xdac547,0x9aca34),p=i(5329186,1925168),m=i(0xffe682,0xfffbed).multiplyScalar(1.47),{w:g,d:_}=pe,v=[[0,0],[0,_],[g,_],[g,0]];for(let[t,i]of Pr.entries()){let[g,_]=v[t],[y,b]=v[(t+1)%4],x=new h(y-g,0,b-_).normalize(),S=new h(-x.z,0,x.x),C=(e,t,n)=>new h(g+x.x*e+S.x*t,n,_+x.z*e+S.z*t),w=S.dot(r),T=x.dot(r),E=z(58614+t*214751),D=E()*jr*2,O=(t,n,r)=>e.point(t,n,.016,-2-r),k=i.map((e,t)=>t===0||t===i.length-1?0:Or((e-i[t-1])*.64,1.25+1.57*E()+.54*Er(e+D))),A=e=>1.06+.38*Er(.32*e+D)+.27*Er(.61*e+1.39),j=(e,t)=>C(e,Mr(-.13,A(e),t),-.556-3.98*t-.24*(.52+.47*Er(.46*e+D))*(1-t));function M(t,n,r,i){let d=t[0],f=t[3],p=(d[0]+f[0]+t[1][0]+t[2][0])*.25,m=(d[1]+f[1]+t[1][1]+t[2][1])*.25,h=E(),g=Nr(.65+.45*w+r*.51+.22*(E()-.5),.065,1),_=o.clone().lerp(s,Nr(g*1.35,0,1)).lerp(c,g**2).multiplyScalar(.82+.26*E()),v=e=>_.clone().lerp(o,.55*kr(0,(e-.44)/.56)).lerp(a,.35*kr(0,1-e*6)),y=.17*(E()-.41),b=(e,t)=>n+.18*t+Nr(y*(e-p),-.27,.27),x=O(j(p,m).addScaledVector(S,b(p,m)+.084),v(m),h);for(let n=0;n<4;n++){let[r,c]=t[n],[d,f]=t[(n+1)%4],y=(f-c)*3.98,C=d-r,w=Ar(C,y),D=Nr((C*.89-T*y)/w,0,1),k=n===0,A=k?.74+.22*g:D*.54,M=Nr(.89+.22*(C-y*T)/w+.12*(E()-.42),.46,1.32),N=k?_.clone().lerp(l,A).multiplyScalar(1.02):o.clone().lerp(s,.34+D*.6),P=w>2.65?[0,.28+.44*E(),1]:[0,1],F=-1;for(let t of P){let n=t===0||t===1,o=Mr(r,d,t),g=Mr(c,f,t),_=.5+.5*Er(o*26.7+g*7.9+h*3.1),y=(n?.064:.052)+.052*_,C=Mr(o,p,y),w=Mr(g,m,y),T=(n?.154:.035)*(.36+.84*_),E=j(C,w).addScaledVector(S,b(C,w)-T),D=j(o,g),k=D.clone().addScaledVector(S,kr(.045,b(o,g)-.18-T)),P=O(D,(g===0?s:a).clone().multiplyScalar(.82),h);O(k,N.clone().multiplyScalar(.79+.17*_),h),O(E,N.clone().lerp(u,A*(n?.47:.82)).multiplyScalar(.9+.15*_),h),O(E,v(w).multiplyScalar(M*(n?.93:1.04)).lerp(l,(i?.25:.12)*A),h),F!==-1&&(e.join(F,P,P+1,F+1),e.join(F+1,P+1,P+2,F+2),e.tris.push(x,F+3,P+3)),F=P}}}for(let t=1;t<i.length;t++){let r=i[t-1],o=i[t],c=O(C(r,0,-.55),s,0);O(C(o,0,-.55),s,0),O(C(o,.39,n-1.6),a,0),O(C(r,.39,n-1.6),a,0),e.join(c,c+1,c+2,c+3);let l=e=>[r-e*k[t-1],e],u=e=>[o-e*k[t],e],d=1.04+.48*Er(D+t*1.62)+.48*E(),f=.56*Er(r*.47+D)+.18*(E()-.5);if(o-r<4.2||E()<.34)M([l(0),u(0),u(1),l(1)],d,f,!1);else{let e=.29+.42*E(),t=(E()-.32)*.65,n=Nr(e+t,.19,.85),r=Nr(e-t,.16,.84),i=E()<.72;M([l(0),u(0),u(r),l(n)],d*(i?.53:1),f-.35,!1),M([l(n),u(r),u(1),l(1)],d*(i?1.18:.57),f+.32,!0)}}let N=z(t*93+9158);for(let t=1;t<i.length;t++){let n=i[t-1],r=i[t]-n,a=N(),d=r*(.45+.53*N()),f=n+d*.43+(r-d)*N(),p=.72+N()*1.08,m=N()-.34,h=s.clone().lerp(c,.46+.49*N()),g=0;for(let t of[0,.16,.53,.9,1]){let n=f+(t-.5)*d,r=t===0||t===1,i=p*(r?.18:.75+.22*N()),s=.57+.23*N()+.43*(1-t)*m+(r?.37:0),_=O(C(n+.17,-.05,-.563),h,a);if(O(C(n+.08,i,-s),h.clone().lerp(l,r?.05:.54),a),O(C(n,i+.04,-s-.054),c.clone().lerp(u,r?.07:.66),a),O(C(n-.115,i+.13,-s-.177),h,a),O(C(n-.81,.23,-s-1.04),o,a),g)for(let t=0;t<4;t++)e.join(g+t,_+t,_+t+1,g+t+1);g=_}}function P(t,i,a,d,f,p){let m=E(),h=.79+.23*E(),g=.36*E(),_=f-n>1.3?1.26:.14+.13*E(),v=s.clone().lerp(l,.29),y=l.clone().lerp(c,.64).multiplyScalar(h),b=[[-.78,-.91],[.41,-1],[1,-.38],[.94,.37],[.61,.71],[-.35,1],[-.88,.78],[-1,.35]].map(([e,r])=>{e+=.096*(E()-.5),r+=.14*(E()-.5);let o=Or(-.57,f+p*e-.23*r+.09*(E()-.5)),s=t+a*.5*e,c=i+d*r;return{cap:C(s,c,o),lip:C(s-a*.012,c+.046*d,o-.084),root:C(s-_,c+g*d,n-.68)}}),x=O(C(t,i,Or(-.56,f+.11)),y,m);for(let[t,n]of b.entries()){let i=b[(t+1)%b.length],a=i.cap.clone().sub(n.cap).setY(0).normalize(),s=Nr(.76+(a.z*r.x-a.x*r.z),.1,1),c=v.clone().lerp(o,1-s).multiplyScalar(h),l=y.clone().lerp(u,s*.86),d=e=>{let t=O(e.root,o.clone().multiplyScalar(.72*h),m);return O(e.lip,c,m),O(e.cap,l,m),O(e.cap,y.clone().multiplyScalar(.9+.19*E()),m),t},f=d(n),p=d(i);e.join(f,p,p+1,f+1),e.join(f+1,p+1,p+2,f+2),e.tris.push(x,f+3,p+3)}}function F(t,r,i){let d=r>14,f=r<6,p=d?4:r>9?3:f?1:2,m=.36+.61*E(),h=d?3.4:f?2.84:2.63+.58*E(),g=0,_=[0];for(let e=1;e<p;e++)_.push((e+.57*(E()-.5))/p);_.push(1);let v=_.map((e,a)=>{let o=d?.45+2.84*e:i*(.72+.41*e)+.55*(E()-.5),s=d?.23:m*.77,c=4*e*(1-e),l=t+r*(e-.5),u=h+(.42+.64*m)*c-(d?1.32:.67)*e+.77*(E()-.5),f=d?.46-.12*e:Nr(u-.65-1.07*m,.23,1.2),g=d?.32:1,_=(a>0&&a<p?.91:.58)+.39*E();return{back:C(l+_,f,Or(-.567,n+o+s)),lip:C(l,u,Or(-.63,n+o-.27*g)),foot:C(l-1.53*_,u+.64,n-.69)}});for(let t=1;t<=p;t++){let r=v[t-1],i=v[t],f=E(),m=t===1||t===p,h=d?.23:1,_=.84+.26*E(),y=.91+.18*E(),b=c.clone().lerp(l,(d?.84:.46)+.14*E()).multiplyScalar(y),x=s.clone().lerp(c,.27+.58*E()).multiplyScalar(y),C=b.clone().lerp(u,.8),w=x.clone().lerp(o,.66),T=(E()-.33)*.57;for(let[t,l]of[0,.068,.26+.46*E(),.925,1].entries()){let u=l===0||l===1,d=t===2,p=(d?.29:u?-.1:.12)+.13*E(),v=r.lip.clone().lerp(i.lip,l).addScaledVector(S,p+T);v.y=Or(-.605,v.y+.16*(E()-.51)+(u?-.11:0));let y=r.back.clone().lerp(i.back,l),D=v.clone().addScaledVector(S,.041+.057*E());D.y-=.023+.083*E();let k=r.foot.clone().lerp(i.foot,l).addScaledVector(S,d?.28:u?-.47:.02),A=D.clone().lerp(k,.65+.21*(E()-.5)).addScaledVector(S,.09),j=(u?.65:d?1.15:1.07)*_,M=O(y,b.clone().multiplyScalar(u?.78:.97),f);if(O(y.clone().lerp(v,.47+.26*(E()-.5)).addScaledVector(S,u?0:.081),b.clone().multiplyScalar((u?.95:1.09)*_),f),O(v,b.clone().multiplyScalar(u?.91:1.02),f),O(v,C.clone().multiplyScalar(u?.69:d?1.07:.93),f),O(D,C.clone().lerp(c,.42),f),O(D,x.clone().multiplyScalar(j),f),O(A,x.clone().lerp(w,.37*h).multiplyScalar(j),f),O(k,o,f),t)for(let t of[0,1,3,5,6])e.join(g+t,M+t,M+t+1,g+t+1);if(u){let t=O(y.clone().addScaledVector(S,-1.14).setY(n-.81),a,f),r=w.clone().lerp(c,l===1?.06:.32),i=O(y,r,f);O(v,m?x:s,f),O(D,r,f),O(A,o,f),O(k,o,f);for(let n=0;n<4;n++)e.tris.push(t,i+n,i+n+1)}g=M}}}for(let[e,n,r]of Fr[t])F(e,n,r);for(let r of Ir[t]){let t=2.19+E()*.68,i=2.6+2.7*E();P(r,t,i,1.47,n+.46,.17);for(let e of[-1,1])P(r+e*(.39*i+E()*.42),t+.42+.52*E(),.83+1.24*E(),.41+.36*E(),n+.19+.4*E(),-.16);let a=r===36.5||r===45||r===23||r===72,o=a?1.24:r===65?.84:1;for(let s=0;s<6;s++){let c=r+(E()-.5)*i*.64*o,l=t+.32+.41*E(),h=n+.39,g=(.57+.49*E())*o,_=e.point(C(c,l,h),p,.035,.43);for(let t=0;t<8;t++){let n=t*jr*.25+E()*.19,r=g*(.67+.55*E()),i=Dr(n)*r,o=Er(n)*r,s=r*(.54+.73*E())*(a?.54:1),u=d.clone().lerp(f,.16+.71*E()),p=e.point(C(c+i*.48-o*.28,l+o*.48+i*.28,h+s*.54),d,.025,.5);if(e.point(C(c+i*.47+o*.32,l+o*.47-i*.32,h+s*.55),u,.025,.5),e.point(C(c+i,l+o,h+s),u,.025,.5),e.tris.push(_,p,p+1),a){let t=u.clone().lerp(f,.21);e.point(C(c+.78*i-.24*o,l+.78*o+.24*i,h+s*.96),t,.025,.49),e.point(C(c+.78*i+.25*o,l+.78*o-.25*i,h+s*.81),t,.025,.49),e.join(p,p+1,p+4,p+3),e.tris.push(p+3,p+4,p+2)}else e.tris.push(p,p+1,p+2)}if(s%2==0||a&&s===3){let t=e.point(C(c+.068,l,h-.03),d,.028,.4),n=h+(a?1.29:1.55)*g,r=e.point(C(c+.081,l,n),f,.027,.31);e.tris.push(_,t,r);let i=e.point(C(c+.081,l+.012,n-.014),u,.027,.31);for(let t=0;t<10;t++){let r=t*jr*.2,a=g*(t%2?.089:.181);e.point(C(c+.081+a*Dr(r),l+.75*a*Er(r),n-.67*a*Er(r)),m,.027,.31),t&&e.tris.push(i,i+t,i+t+1)}e.tris.push(i,i+10,i+1)}}}t===1&&(P(47.94,3.87,3.58,.81,n+2.18,.32),P(52.4,3.28,5.12,.74,n+.94,.69),P(23.86,3.51,2.47,.73,n+.88,.53),P(61.64,2.83,2.72,.94,n+.47,.21),P(34.15,3.61,1.23,.54,n+.31,.13),P(33.54,3.19,.86,.54,n+.21,.13))}}var{sin:$,cos:Rr,max:zr,min:Br,PI:Vr}=Math,{lerp:Hr}=I,Ur=Vr*2,Wr=pe.w/2,Gr=pe.d/2,Kr=-3.8,qr=h,Jr=e=>new T(e);function Yr(e,t){let n=(t,n)=>Jr(e?n:t);return{inland:t,sunk:n(9655116,9016977),shadow:n(9191757,0xaa988a),face:n(0xd86b44,0xe6c9aa),cap:n(0xffb275,0xfff5dc),sod:n(0x98983b,6532194),sun:n(0xe0c959,0xadce5b),brush:n(6378542,2578753),bark:n(7422251,7426626),leaf:n(7437857,2261573),leafTip:n(0xb3bc30,7717701),ridge:n(0xa886a4,7386786),haze:n(0xf3c3a2,0xb0e9dd),sky:n(0xb2c6ed,8969462),horizon:n(0xfce1d4,0xe0fff5),deep:n(4286338,556418),shallow:n(9677744,4311472),reflection:n(0xe8a166,0xf5dfb9),foam:n(0xffebcc,0xf0ffff)}}var Xr=896,Zr=class{shadows;shadow(e,t,n,r){let i=this.shadows??=new Uint8Array(Xr*Xr),a=(e.x+48)*Xr/192,o=(e.z+44)*Xr/148,s=t*Xr/192,c=n*Xr/148;for(let e=zr(0,Math.floor(o-c));e<=Br(895,o+c);e++)for(let t=zr(0,Math.floor(a-s));t<=Br(895,a+s);t++){let n=((e-o)/c)**2+((t-a)/s)**2,l=e*Xr+t;n<1&&(i[l]=zr(i[l],r*255*(1-n*n)))}}xyz=[];rgb=[];wash=[];tris=[];point(e,t,n,r){return n<.1&&(e.y=Br(e.y,-.54)),this.xyz.push(e.x,e.y,e.z),this.rgb.push(t.r,t.g,t.b),this.wash.push(n,r),this.xyz.length/3-1}join(e,t,n,r){this.tris.push(e,t,n,e,n,r)}close(e,t){for(let n=0;n<t;n++){let r=e+n,i=e+(n+1)%t;this.join(r,i,i+t,r+t)}}geometry(){let e=new b;return e.setAttribute(`position`,new t(this.xyz,3)),e.setAttribute(`color`,new t(this.rgb,3)),e.setAttribute(`uv`,new t(this.wash,2)),e.setIndex(this.tris),e.computeBoundingSphere(),e}};function Qr(e,t){let n=new Zr,r=z(0x927c548f),i=new qr(-.62,1.15,.5).normalize(),a=(e,a,o,s,c,l,u)=>{let d=new qr(-a.z,0,a.x),f=c+l,p=(r()-.18)*o*.81,m=(r()-.42)*l*.4,h=.63+r()*.43;n.shadow(e,o*.83+s*.5,s*1.53,.61);let g=[[-.82,-.81],[.63,-.83],[1,-.38],[.94,.69],[.43,1],[-.65,.91],[-1,.55],[-1,-.42]].map(([e,t])=>[e*(.87+.28*r()),t*(.9+.2*r())]),_=t.cap.clone().multiplyScalar(h),v=n.point(new qr(e.x+a.x*p,f+.035,e.z+a.z*p),_,u,-1);for(let r=0;r<8;r++){let l=g[r],y=g[(r+1)%8],b=a.clone().multiplyScalar((y[1]-l[1])*s).addScaledVector(d,-(y[0]-l[0])*o).normalize(),x=t.shadow.clone().lerp(t.face,.47+.91*b.dot(i)).multiplyScalar(h*(.91+.1*$(r*3.1+p))),S=(t,r,i,l)=>{let h=e.clone().addScaledVector(a,t[0]*o*i+p*r).addScaledVector(d,t[1]*s*i+s*.45*(1-r));return h.y=Hr(c,f,r)+m*t[0]*r,n.point(h,l,u,-1)},C=t.shadow.clone().multiplyScalar(.39*h),w=S(l,0,1.04,C),T=S(y,0,1.04,C),E=S(l,.69,.94,x.clone().multiplyScalar(.77)),D=S(y,.69,.94,x),O=x.clone().lerp(_,.55).multiplyScalar(1+.21*b.dot(i)),k=S(l,.925,.8,O),A=S(y,.925,.8,O),j=S(l,1,.63,_.clone().multiplyScalar(.86)),M=S(y,1,.63,_);n.join(w,T,D,E),n.join(E,D,A,k),n.join(k,A,M,j),n.tris.push(j,M,v)}};function o(e,t,i,a,o,s){e.y<1&&t>.3&&n.shadow(e,t*1.42,t*1.04,.45);let c=t<.39?4:a>.38?5:7,l=r()*Ur,u=0;for(let[d,f]of[[-.7,.46],[-.13,1],[.51,.79],[.94,.34]]){let p=n.xyz.length/3;for(let u=0;u<c;u++){let p=u*Ur/c+l,m=Rr(p),h=$(p),g=f*t*(.91+.19*r()),_=new qr(e.x+g*m,e.y+i*(d+r()*.13),e.z+g*h*.83),v=zr(0,Br(1,.15+d*.94-m*.24+h*.17));n.point(_,o.clone().lerp(s,v),a,.7)}u&&n.close(u,c),u=p}for(let e=1;e<c-1;e++)n.tris.push(u,u+e,u+e+1)}function s(e,r,a,o){let s=r.clone().sub(e).normalize(),c=s.clone().cross(new qr(0,0,1)).normalize(),l=s.clone().cross(c),u=n.xyz.length/3;for(let s of[e,r])for(let r=0;r<5;r++){let u=c.clone().multiplyScalar(Rr(Ur*r/5)).addScaledVector(l,$(Ur*r/5));n.point(s.clone().addScaledVector(u,s===e?a:a*.54),t.bark.clone().multiplyScalar(.85+.6*u.dot(i)),o,0)}n.close(u,5)}function c(i,a,c){let l=e?.6:1.11,u=(e,t,n)=>new qr(i.x+e*a,i.y+t*a,i.z+n*a),d=u(l*.24,1.19,.08),f=u(l*1.52,2.38,.22);s(u(0,-.52,0),d,.37*a,c),s(d,f,.27*a,c);let p=e?.81:.54;n.shadow(i,a*1.17,a*.89,.93),n.shadow(u(1.7,-.5,-1),a*2.7,a*1.94,.76),n.shadow(u(2.86,-.5,-1.7),a*2.4,a*1.45,.65);for(let[e,n,i,m]of[[-1.09,1.86,.42,.98],[1.37,2.06,0,1.18],[.77,2.34,-.89,1.13],[-.72,2.59,-.41,1.36],[.12,2.53,.81,1.07],[.54,3.06,.02,1.24]]){let h=u(e+l*1.44,n+.14*r(),i);s(n<2.1?d:f,h,.15*a,c);let g=t.leaf.clone().lerp(t.leafTip,.19+.62*r());o(h,a*m,a*m*p,c,t.brush,g)}o(u(.25,.23,-.27),a*.92,a*.48,c,t.brush,t.leaf)}if(Lr(n,e,Kr,i),!t.inland)return $r(n);let l=t=>{let n=Rr(t),r=$(t),i=(n**8+r**8)**(-1/8),a=e?.92:0,o=$(t*5+a)+.6*Rr(t*8-.4)+.43*$(t*13)+.18*Rr(t*22),s=zr(0,Rr(t*3+1.86))**18,c=zr(0,Rr(t*3+1.86))**170,l=9.4+o*1.42+s*3.1+(e?1.56+1.1*Rr(t*4):0);return{point:(e,a)=>{let o=Br(1,zr(0,e*.055)),s=3.31*$(t*4+e*.33)*o,u=c*Br(8,zr(0,5.9+.18*e))*zr(0,1-.0049*e*e);return new qr(Wr+n*i*(Wr+l+e)+s*r,a-u,Gr+r*i*(Gr+l+e)-s*n)},mouth:s,cliff:1.53+1.18*(.5+.5*$(t*7+a))+.52*o,crown:1.5+1.4*Rr(t*5+a)+1.2*$(t*3+1.41)+.68*$(t*13),sweep:1.35*$(t*9+1.91)+1.2*$(t*4+.28),channel:c}},u=0,d=0;for(let e=0;e<=288;e++){let r=Ur*e/288,{point:i,mouth:a,cliff:o,crown:s,sweep:c}=l(r),f=Kr+o,p=f+2.54+.92*s-1.4*a,m=n.xyz.length/3,h=(e,t,a,o,s=1)=>{let c=i(e,t),l=.83+.11*$(2*r+.19*e)+.087*Rr(11*r+.7*e)+.059*$(31*r);n.point(c,a.clone().multiplyScalar(l),o,s)};if(h(-1.22,-5.8,t.sunk,.13,-1),h(-.42,f-.27,t.face,.17,-1),h(.13,f,t.sun,.15),h(1.33,f+.35,t.sun,.14),h(3.49,f+.58+.17*s,t.sod,.18),h(4.44+.25*c,f+.73+.22*s,t.brush,.23),h(4.78+.25*c,p-.48,t.face,.21,-1),h(5.41+.25*c,p,t.cap,.22,-1),h(5.66+.25*c,p+.08,t.sun,.23),h(7.85+.32*c,p+.34,t.sun,.29),h(10.24+.4*c,p+.84+.32*s,t.sod,.35),h(12.51+.7*c,p+.75+.59*s,t.sun,.42),h(15.82+c,p+.61*s,t.sod,.47),h(19.76+c,.78*c-.28*s,t.sod,.53),h(20.37+c,2+.98*c-.28*s,t.face,.54,-1),h(20.94+c,2.52+c-.28*s,t.sun,.54),h(23.12+c,2+s+c,t.sun,.56),h(28.35+c,1.67*c+3,t.sod,.61),h(36,1.23*s+2,t.sun,.67),h(48,4+c,t.sod,.72),h(68,6+s,t.ridge,.87),h(250,11,t.ridge,1),d=n.xyz.length/3-m,e)for(let e=1;e<d;e++)n.join(u+e-1,u+e,m+e,m+e-1);u=m}let f=(e,t)=>{let n=0,i=e*.42;for(let a=0;a<288;a++){let o=a*Ur/288,s=Ur/288,c=l(o+s).point(0,0).sub(l(o).point(0,0)),u=c.length();for(;i<n+u;){let a=e*(.67+.79*r());t(o+s*(i-n)/u,c.clone().normalize(),a),i+=a}n+=u}};return f(4.3,(e,n,i)=>{let{point:s,cliff:u,crown:d,mouth:f,sweep:p,channel:m}=l(e);if(m>.13)return;let h=Kr+u,g=h+2.54+.92*d-1.4*f;if(a(s(-.34,0),n,i*.68,.95+r()*.91,-4.58,u+.85+r()*.38,.15),d>-.13&&r()<.91&&a(s(5.16+p*.25,0),n,i*.67,1.22,h-.4,2.89+.88*d-1.35*f,.24),r()<.47){let e=s(2,h+.46);for(let i=0;i<4;i++)o(e.clone().addScaledVector(n,i*.63),.56+r()*.53,.49+r()*.55,.18,t.brush,t.leafTip)}if(r()<.48)for(let e=0;e<7;e++)o(s(1.42+r()*1.91,h+.48).addScaledVector(n,r()*2.2),.13+r()*.13,.18,.16,t.sod,t.foam);d>.88&&r()<.54&&c(s(7.2+.33*p,g+.19),.82+r()*.65,.22)}),f(e?9.8:12.4,(t,n)=>{let{point:i,cliff:a,crown:o,mouth:s}=l(t);if(s>.58)return;let u=i(2.94,Kr+a+.58+.15*o);c(u,.83+r()*.67,.15),r()<(e?.78:.41)&&c(u.clone().addScaledVector(n,3.21),.69+r()*.35,.17)}),f(13.5,(e,i)=>{let{point:a,mouth:c,crown:u,sweep:d}=l(e);if(c>.45)return;let f=a(22.7+d,2+u+d-.19),p=Math.floor(2+r()*3);for(let e=0;e<p;e++){let a=f.clone().addScaledVector(i,1.46*e),c=.62+r()*.58;n.shadow(a,1.94*c,c,.65);let l=a.clone().add(new qr(.58*c,1.39*c,0));s(a.clone().add(new qr(0,-1.62,0)),l,.25*c,.54),o(l,1.42*c,.92*c,.54,t.brush,t.leaf)}}),$r(n)}function $r(e){let t=e.shadows?Xr:1,n=new i(e.shadows??new Uint8Array(1),t,t,c);return n.magFilter=E,n.generateMipmaps=!!e.shadows,n.minFilter=e.shadows?w:E,n.needsUpdate=!0,{geometry:e.geometry(),shade:n}}var ei=`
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
}`,ti=`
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
}`,ni=`
varying vec2 site;
void main(){
  site = position.xz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}`,ri=`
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
}`;function ii(e,t=!1){let n=Yr(e,t),i={value:Se()},{geometry:a,shade:o}=Qr(e,n),s=new r(a,new x({side:2,uniforms:{ink:i,shade:{value:o},ridge:{value:n.ridge},haze:{value:n.haze},sky:{value:n.sky},horizon:{value:n.horizon}},vertexShader:ei,fragmentShader:ti}));return s.name=t?`Whistlepine / uplands`:`Whistlepine / wave-cut banks`,s.renderOrder=9,s.raycast=()=>{},{banks:s,p:n,ink:i,shade:o}}function ai(e=!1){let t=new l,n={value:0};t.name=e?`Orchard Jade / valley`:`Apricot Daylight / valley`;let{banks:i,p:a,ink:o,shade:s}=ii(e,!0),{texture:c,rect:u}=Te([i],Kr),d=new r(new k(192,148).rotateX(-Vr*.5).translate(Wr,Kr,Gr),new x({uniforms:{ink:o,clock:n,rect:{value:u},span:{value:We},line:{value:c},deep:{value:a.deep},shallow:{value:a.shallow},foam:{value:a.foam},reflection:{value:a.reflection}},vertexShader:ni,fragmentShader:ri}));return d.name=`Whistlepine / river`,d.renderOrder=10,d.raycast=()=>{},t.add(i,d),{group:t,update(e){n.value=e},dispose(){t.removeFromParent(),t.clear();for(let e of[i,d])e.geometry.dispose(),e.material.dispose();c.dispose(),s.dispose()}}}function oi(e,t=new p(48,30),n=!1){return new x({name:e?`Orchard / chalk headland`:`Apricot / red sandstone headland`,fog:!0,defines:{...e?{LIMESTONE:1}:{},...n?{SPILLWAY_MANTLE:1}:{}},uniforms:{...F.clone(te.fog),pigment:{value:Se()},boardHalf:{value:t}},vertexShader:`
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
      }`})}function si(e,n){let i=[],a=[],o=[],s=[],c=z(53443),{lerp:l}=I,u=new h,d=new h,f=new h,p=new h;function m(e){let t=d.distanceTo(u),n=Math.floor(t*5.7+c());for(let t=0;t<n;t++){p.lerpVectors(u,d,(t+.17+.66*c())/n);let r=.5+.5*Math.sin(p.x*2.7+p.z*2.1),l=.11+.115*c(),m=-.228+.12*r+.19*c(),h=.156+.14*r+.137*c(),g=.74+.25*c(),_=i.length/3;function v(t,n,r,s){i.push(p.x+t*f.z+r*f.x,p.y+n,p.z-t*f.x+r*f.z),a.push(f.x*.45,.9,f.z*.45),o.push(1,.17,e,s*g)}v(-l,.022,-.042,.87),v(l,.022,-.042,.87),v(m*.42-l*.61,h*.26,.15,1.21),v(m*.42+l*.61,h*.26,.15,1.21),v(m,-h,.256,.61),s.push(_,_+2,_+1,_+1,_+2,_+3,_+2,_+4,_+3)}}for(let t of e.children){if(!(t instanceof r))continue;let e=t.geometry,{position:n,normal:i,bed:a}=e.attributes,o=e.index;for(let e=0;e<o.count;e+=3){let t=o.getX(e),r=a.getZ(t);if(r>.18||a.getY(t)>1.5)continue;let s=0;f.set(0,0,0);for(let t=0;t<3;t++){let r=o.getX(e+t),c=o.getX(e+(t+1)%3);f.x+=i.getX(r),f.z+=i.getZ(r);let p=a.getY(r),m=a.getY(c);if(p<0==m<0)continue;let h=-p/(m-p);(s++===0?u:d).set(l(n.getX(r),n.getX(c),h),l(n.getY(r),n.getY(c),h),l(n.getZ(r),n.getZ(c),h))}s!==2||f.lengthSq()<.04||(f.normalize(),m(r))}}let g=new b;g.setAttribute(`position`,new t(i,3)),g.setAttribute(`normal`,new t(a,3)),g.setAttribute(`bed`,new t(o,4)),g.setIndex(s);let _=new r(g,n);return _.name=`Whistlepine / sea cliff velvet`,_}var ci={east:29,span:.9,rise:.68,forward:.526,lip:{x:32,y:6.03,z:-13.65,width:7.5},cliffs:[[17.6,-22,9.33,8.35,9.72,.12,-.05],[25,-18.05,3.26,5.85,7.36,-.07,-.06],[38.4,-18.75,2.8,6,7.42,.09,-.06],[28.5,-29.3,17,7.3,12.6,.12,-.16],[3.1,-19.5,11.4,9.5,7.34,-.03,.22],[7.6,-15.1,7.1,4.7,3.4,.15,-.14],[-13.7,-16,11.7,10.3,11.4,.14,-.29],[-15.6,-2.6,6.45,10.6,7.8,-.17,-.27],[-20.3,9,10.4,13.1,9.1,-.08,.02],[-18.8,20.2,8.4,11.5,6.25,.25,-.086],[-27.5,4.2,11.5,24.5,12.7,-.18,.12],[-20.5,28.2,8.6,8.4,3.75,.29,-.16],[81.4,-15.9,3.3,3.9,4.6,-.2,-.25,.04],[75.4,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[78.9,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[82.5,-13.6,2.5,2.1,1.6,-.2,-.2,.05,`stone`],[84.9,-13.1,1.32,1.1,.42,.3,-.24,.05,`stone`],[20.4,-13.4,3.3,2.22,2.25,.28,.42,0,`stone`],[23.9,-14.1,2.56,1.56,1.21,.06,-.25,0,`stone`],[40.7,-10.65,2.59,1.54,1.11,-.26,.24,0,`stone`],[-10.65,3,2.6,4.3,2.76,.18,-.21,0,`stone`],[-11.2,6.3,2.45,2.57,3.41,-.49,-.41,0,`stone`],[-10.2,8.3,1.31,1.63,.65,-.27,-.23,0,`stone`],[-11.4,17.3,2.86,3.51,2.64,.51,.22,0,`stone`],[-9.88,20.6,1.31,2.32,1.48,.45,-.11,0,`stone`]],islands:[[61.4,-15.75,2.76,2.31,1.42,.19,-.24,.29],[63.4,-15.1,1.49,1.41,.63,-.15,-.13,.29,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[91,-26.3,2.9,3.25,2.4,.1,-.11,.38],[82,-35,6.1,4.1,3.1,.02,-.21,.43],[-19,-34,24,16,19,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]]};function li(e=!1,t=null){if(t===`valley`)return ai(e);let n=new l,i=new l;n.name=e?`Orchard Jade / coast`:`Apricot Daylight / coast`;let{banks:a,shade:o}=ii(e),s=oi(e),c=Tr(s,ci);c.add(si(c,s));for(let e of c.children)e.raycast=()=>{};i.position.y=Kr-xe,a.position.y=-i.position.y;let u=we(a,c);return e&&(u.surface.material.defines.ORCHARD_WATER=1),i.add(a,c,u.group),n.add(i),{group:n,update:u.update,dispose(){n.removeFromParent(),n.clear(),a.geometry.dispose(),a.material.dispose(),o.dispose(),s.dispose();for(let e of c.children)e instanceof r&&e.geometry.dispose();u.dispose()}}}var ui=0,di=1,fi=new h,pi=new P,mi=new u,hi=new h,gi=new ee,_i=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new xi,this.unassigned=new xi,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new bi(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new h;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,fi)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===ui){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new h,t=new h,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,pi.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){pi.closestPointToPoint(n.point,!0,hi);let e=hi.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,mi.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(mi.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(mi.distanceToPoint(l.point)<0){u.push(vi.create(o,s,c),vi.create(l,s,o),vi.create(l,c,s),vi.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(vi.create(o,c,s),vi.create(l,o,s),vi.create(l,s,c),vi.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===ui&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=di;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===ui&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=vi.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},vi=class e{constructor(){this.normal=new h,this.midpoint=new h,this.area=0,this.constant=0,this.outside=null,this.mark=ui,this.edge=null}static create(t,n,r){let i=new e,a=new yi(t,i),o=new yi(n,i),s=new yi(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return gi.set(e.point,t.point,n.point),gi.getNormal(this.normal),gi.getMidpoint(this.midpoint),this.area=gi.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},yi=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},bi=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},xi=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},Si=class extends b{constructor(e=[]){super();let n=[],r=[],i=new _i().setFromPoints(e).faces;for(let e=0;e<i.length;e++){let t=i[e],a=t.edge;do{let e=a.head().point;n.push(e.x,e.y,e.z),r.push(t.normal.x,t.normal.y,t.normal.z),a=a.next}while(a!==t.edge)}this.setAttribute(`position`,new t(n,3)),this.setAttribute(`normal`,new t(r,3))}},Ci=Math.PI*2,wi=2.47;function Ti(){let e=[],n=[],r=[];function i(t,i,a,o,s,c){let l=t*Math.PI/180,u=Math.cos(l),d=Math.sin(l),f=(e,t,n)=>new h(u*e-d*t*o,n,d*e+u*t*o),p=s-Math.abs(c),m=new Si([f(i-.09,-.42,-.22),f(i-.12,.49,-.25),f(a-.34,-.44,-.16),f(a-.22,.39,-.13),f(a,-.27,.3*p),f(a-.06,.37,.45*p),f(a-.31,-.48,.67*p-.47*c),f(a-.38,.46,.74*p+.45*c),f(i+.23,-.52,.86*p-.75*c),f(i+.13,.34,p+c),f(i-.03,-.21,p-.85*c),f(i-.18,.16,.53*p)]),g=m.getAttribute(`position`),_=m.getAttribute(`normal`);for(let t=0;t<g.count;t++){let o=g.getX(t),c=g.getY(t),l=g.getZ(t);e.push(o,c,l),n.push(_.getX(t),_.getY(t),_.getZ(t));let f=-(_.getX(t)*u+_.getZ(t)*d);r.push(.03+.22*f+.47*(a-Math.hypot(o,l))/(a-i)-.23*c/s)}m.dispose()}i(211,1.31,2.44,1.77,3.82,-.5),i(184,1.39,2.53,1.19,3.12,.33),i(160,1.49,2.5,1.15,2.65,.2),i(139,1.38,2.27,.99,1.75,.15),i(243,1.13,2.1,.96,1.32,-.17),i(-37,1.23,2.19,1.37,1.66,.08),i(-10,1.42,2.46,1.37,2.66,-.42),i(17,1.4,2.4,1.09,2.18,-.22),i(40,1.23,2.21,1.15,1.94,.27),i(69,1.22,2.21,1.12,1.55,-.14),i(174,1.92,2.59,.66,.72,-.06),i(144,1.95,2.57,.54,.52,.11),i(124,1.6,2.3,.65,.82,.08),i(57,1.91,2.41,.84,.42,-.05),i(25,1.84,2.5,.66,.72,.15);let a=new _(1,1).scale(1.95,.28,1.87).translate(0,-.058,0);a.computeVertexNormals();let o=a.getAttribute(`position`),s=a.getAttribute(`normal`);for(let t=0;t<o.count;t++){let i=o.getX(t),a=o.getZ(t);e.push(i,o.getY(t),a),n.push(s.getX(t),s.getY(t),s.getZ(t)),r.push(.46-.18*Math.hypot(i,a))}a.dispose();let c=new b;return c.setAttribute(`position`,new t(e,3)),c.setAttribute(`normal`,new t(n,3)),c.setAttribute(`aHeat`,new t(r,1)),c}function Ei(e){let n=[],r=[];function i(t,i){let a=n.length/3;for(let o=0;o<=t;o++){let s=o===0||o===t?1:e,c=n.length/3;for(let r=0;r<s;r++)n.push(...i(o/t,r*Ci/e));if(o>0)for(let n=0;n<e;n++){let i=(n+1)%e,s=a+(o===1?0:n),l=c+(o===t?0:n);o>1&&r.push(s,l,a+i),o<t&&r.push(l,c+i,o===1?a:a+i)}a=c}}function a(){let e=new b;return e.setIndex(r),e.setAttribute(`position`,new t(n,3)),e.computeVertexNormals(),e}return{strand:i,finish:a}}function Di(){let e=Ei(32);return e.strand(24,(e,t)=>{let n=.838*Math.sin(Math.PI*e**.68)**.85;return[n*Math.cos(t)+.08*e*e,e*wi,n*Math.sin(t)-.27*e*e]}),e.finish()}function Oi(){let e=Ei(20);for(let t of[-1,1])e.strand(22,(e,n)=>{let r=(1-e)**6,i=e===0||e===1?0:.072+.95*r+.195*e**7+.015*Math.cos(8*e),a=t*(.47+.14*Math.sin(e*3.1))+(t<0?.29*r:.35*(1-e)**2),o=t<0?.29+.72*(1-e)**2+.51*r:.17-.17*(1-e)**2-.32*r;return[a+i*Math.cos(n),e,o+i*Math.sin(n)]});return e.finish()}function ki(e,t){return new x({uniforms:{uTime:e},defines:t===`basalt`?{BASALT:1}:t===`ink`?{INK:1}:{},vertexShader:`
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
          float h=p.y/${wi};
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
      }`})}function Ai(){let e=new l;e.name=`Cinder Heart`;let t={value:0},n=new r(Ti(),ki(t,`basalt`)),i=new r(Di(),ki(t,`core`)),a=new r(Oi(),ki(t,`ink`));n.name=`Broken basalt`,i.name=`Heart`,a.name=`Goo tethers`,e.add(n,i,a);function o(n,r){t.value=n;let o=Math.min(1.44,Math.max(0,r/e.scale.y)),s=Math.sin(n*1.17);i.position.y=1.46+o*.55+.105*s,i.scale.set(1-.009*s,1+.018*s,1-.009*s),a.position.y=o-.155,a.scale.y=i.position.y+.5*i.scale.y-a.position.y,a.rotation.y=.065*Math.sin(n*1.17-.7)}return o(0,0),{group:e,update:o}}function ji(e=!1){let{w:n,d:i}=pe,{smoothstep:a}=I,o=[],c=[],l=[],u=Math.PI*2,d=[[0,0,0,0],[.29,.69,.01,.07],[.47,1,.035,.165],[.62,.96,.13,.26],[.72,1,.3,.41],[.83,1,.56,.64],[.9,1,.84,.83],[1,1,1.15,1],[1.12,1,2.9,1.5]];function f(t,n,r,i){let o=t+r*1.6,s=n+i*1.6,c=.61*Math.sin(.31*o-.19*s)+.43*Math.sin(.12*o+.46*s),u=.29*Math.cos(.82*o+.67*s)+.19*Math.sin(1.47*o-1.11*s),f=1-.5*(1-a(n,0,3))*(1-a(Math.abs(t-9),5,12)),p=a(i,0,1),m=Math.cos(.27*o-.39*s)+.36*Math.sin(.67*o+.81*s),g=(2.71+c+u)*f+p*(1.71+.56*m),_=.91*a(t,66,70),v=p*Math.min(.28*g,1.34+.42*m+.23*u),y=1.05+_+v,b=d.map(([a,c,l],d)=>{let f=Math.sin(d*1.14+.42*o-.37*s)*.039+Math.sin(.78*d)*m*.051,p=a+Math.min(a,.8)*(f+.04*u),b=l+Math.min(l,.42)*(.16*Math.sin(.41*o+.45*s+d*.83)+.18*u)+.12*Math.sin(Math.min(1,l)*Math.PI)*m;return new h(t+r*g*p,e&&d===0?0:_+v*c-y*b,n+i*g*p)});l.push(b)}let p=[[0,0],[n,0],[n,i],[0,i]];for(let e=0;e<4;e++){let[t,n]=p[e],[r,i]=p[(e+1)%4],a=Math.round(Math.hypot(r-t,i-n)/1.12),o=u*(e-1)/4;for(let e=0;e<a;e++)f(t+(r-t)*e/a,n+(i-n)*e/a,Math.cos(o),Math.sin(o));for(let e=0;e<7;e++){let t=o+u*e/28;f(r,i,Math.cos(t),Math.sin(t))}}for(let t=0;t<l.length;t++){let n=l[t],r=l[(t+1)%l.length],i=1+.11*Math.sin(t*.47)+.095*Math.cos(t*1.22),a=(e,t)=>{o.push(e[t].x,e[t].y,e[t].z),c.push(d[t][3],i)};if(e&&!n[0].equals(r[0])){let e=n[0].x,t=n[0].z,a=r[0].x,s=r[0].z;o.push(e,-.44,t,a,-.44,s,a,0,s,e,-.44,t,a,0,s,e,0,t);for(let e=0;e<6;e++)c.push(0,i)}for(let e=0;e<d.length-1;e++)n[e].equals(r[e])||(a(n,e),a(r,e),a(r,e+1)),a(n,e),a(r,e+1),a(n,e+1)}let m=new b;m.setAttribute(`position`,new t(o,3)),m.setAttribute(`sediment`,new t(c,2)),m.computeVertexNormals();let g=m.getAttribute(`normal`);for(let e=0;e<g.count;e++)c[e*2]===0&&g.setXYZ(e,0,1,0);let _=new s({roughness:1});_.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 sediment; varying vec2 bed; varying vec3 stone;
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
    `)};let v=new r(m,_);return v.name=`Tidecut shoreline`,v.receiveShadow=!0,v}function Mi(e){let t=R.cols*12,n=R.rows*12,r=new Float32Array(t*n),a=new Uint8Array(t*n*4);for(let i=0;i<n;++i)for(let n=0;n<t;++n)r[i*t+n]=e((n+.5)*2/12,(i+.5)*2/12);let o=79834,s=[1,2,4,8,14],c=()=>(o=Math.imul(1664525,o)+0x3c6ef35f>>>0)>>>24;for(let e=0;e<n;++e)for(let i=0;i<t;++i){let o=e*t+i,l=r[o],u=0,d=0;for(let a of s){let s=i>=a?r[o-a]:-1,c=e>=a?r[o-a*t]:-1,f=i+a<t?r[o+a]:-1,p=e+a<n?r[o+a*t]:-1;a<=4&&l-Math.min(s,c,f,p)>.55&&(u+=a===1?142:a===2?80:33);let m=Math.max(s,c,f,p)-l;m>Math.max(.45,a*.06)&&(d+=Math.min(1,m*.65)*(a<4?72:37))}a[o*4]=u,a[o*4+1]=Math.min(255,d),a[o*4+2]=c(),a[o*4+3]=128}let l=(e,r,i,o,s)=>{let c=Math.max(0,Math.floor(6*(e-i))),l=Math.min(t,6*(e+i)),u=Math.max(0,Math.floor(6*(r-i))),d=Math.min(n,6*(r+i)),f=Math.cos(o),p=Math.sin(o);for(let n=u;n<d;n++)for(let o=c;o<l;o++){let c=((o+.5)/6-e)/i,l=((n+.5)/6-r)/i,u=c*f+l*p,d=l*f-c*p+.11*u*u,m=1-I.smoothstep(u*u+d*d*6.4,.15,1),h=(n*t+o)*4+3;a[h]=Math.round(I.clamp(a[h]+s*m,0,255))}};for(let[e,t,n,r,i]of[[10,11,6.6,-.42,-1],[32,15,5.6,-.47,1],[9,32,8.7,-.29,1],[30,35,7,.28,-1],[46,24,7,-.93,-1],[20,45,7,-.48,-1],[35,52,5,-.51,1],[4,53,4,-.14,-1],[85,11,4,.34,1],[72,53,6,-.51,-1],[90,50,5,.36,1]])l(e,t,n,r,i*103),l(e+n*.36,t+n*.39,n*.52,r-.13,i*82);let u=new i(a,t,n);return u.generateMipmaps=!0,u.minFilter=w,u.magFilter=E,u.needsUpdate=!0,u}var Ni=`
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
`;function Pi(e){let t=new s({vertexColors:!0,roughness:.94,side:2});return t.customProgramCacheKey=()=>e?`tidecut-lane`:`tidecut-deck`,t.onBeforeCompile=t=>{t.vertexShader=`varying vec3 cut; varying float lane;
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
    `)},t}var Fi;function Ii(){return Fi??=Li(fe)}function Li(e){return{key:`tidecut-turf-v1`,mask:Mi(e),paint:Ni,walls:Pi(!1),road:Pi(!0)}}function Ri(e){He(e,-4.13,-.2,2.92,.91,1.36),He(e,-3.76,.71,2.25,1.06,1.07),He(e,-3.87,1.77,2.57,.56,1.25);let t=(e,t)=>[1.71-t*Math.cos(e),2.33+t*Math.sin(e)];for(let n=0;n<9;n++){let r=n*.205,i=r+.205;Fe(e,[t(r,5.38),t(r,3.28),t(i,3.28),t(i,5.38)],1.04)}Fe(e,[t(1.845,5.38),t(1.845,3.28),t(1.97,3.28),t(2.07,4.2),t(2.01,5.26)],1.03,0xcb7162),ke(e,e=>t(.62+1.26*e,5.37),35,1.24),Ae(e,2.52,7.94,1.18,1.45),Ae(e,2.91,7.61,-1.13,.93),Ae(e,-1.69,6.63,1.2,.58),Le(e,.96,.44,.85,.55,.81),Le(e,-.24,.12,.58,.69,.65),De(e,-.62,.68,.68)}function zi(e){He(e,-1.58,-.21,3.16,.86,1.34),Fe(e,[[-1.42,.65],[1.42,.65],[1.21,1.56],[-1.21,1.56]],1.18),He(e,-1.43,1.56,2.86,.36,1.26);for(let t of[-1.22,.59])He(e,t,1.92,.63,.82,.93),He(e,t,2.74,.63,.85,.91);Fe(e,[[-1.25,3.59],[1.25,3.59],[1.57,4.11],[-1.57,4.11]],1.15,0xe59a6b),He(e,-1.68,4.11,3.36,.44,1.34),ke(e,e=>[3.39*e-1.7,4.52+.08*e],16,1.44),Ae(e,-.99,4.73,1.41,.83),Ae(e,1.3,4.77,-1.33,.71),Le(e,1.44,.98,.58,.53,.58),De(e,1.35,1.56,.64)}function Bi(e){for(let[t,n,r,i]of[[-.4,.94,1.06,[-4.18,-1.89,.13,2.38,4.09]],[.54,.82,.97,[-4.09,-2.61,-.87,1.28,3.04]],[1.36,.77,.94,[-4.04,-1.8,.14,1.87]],[2.13,.61,1.06,[-4.17,-2.33,-.41]]])for(let a=1;a<i.length;a++)He(e,i[a-1],t,i[a]-i[a-1],n,r);ke(e,e=>[-4.17+3.75*e,2.73-.12*e],19,1.2),Ae(e,-1.23,2.86,1.17,.77),Ae(e,-3.39,2.95,-1.11,1.13),Le(e,3.19,.97,.74,.92,.72),Le(e,4.13,.32,.67,.68,.91),De(e,2.72,1.29,.79),Ve(e,2.71,1.44,.68,!0)}function Vi(e){Fe(e,[[-1.86,-.38],[.65,-.28],[.28,.47],[-2.1,.71]],1.37,8934241),Fe(e,[[.65,-.28],[1.87,-.23],[2.12,.32],[.28,.47]],1.42,0xab625e),Fe(e,[[-2.19,.7],[-.65,.53],[-.34,1.21],[-2.04,1.32]],1.55,0xd58464),Fe(e,[[-.65,.53],[2.09,.31],[2.36,.88],[-.34,1.21]],1.58,0xcc6c5a),Fe(e,[[-2.13,1.32],[2.39,.86],[2.2,1.29],[1.52,1.48],[-2.29,1.87]],1.62,0xf5ab77),ke(e,e=>[-2.26+4.49*e,1.85-.52*e],21,1.73),Ae(e,-1.76,1.97,1.66,.72),Ae(e,1.32,1.57,-1.68,.64),Le(e,1.74,1.68,.68,.43,.58),De(e,1.04,1.68,.63)}function Hi(e,t,n){let r=[];for(let[i,[a,o,s]]of n.entries()){let c=[];for(let n=0;n<16;n++){let r=n*je/16;c.push(e.vertex(t+Math.cos(r)*o,a,Math.sin(r)*o,s,1-.16*Math.cos(2*r)))}i?e.band(r,c):e.cap(c,e.vertex(t,a,0,s)),i===n.length-1&&e.cap(c,e.vertex(t,a,0,s),!0),r=c}}function Ui(e){Le(e,-.33,0,.78,.82,.77),Le(e,.61,.12,.58,.52,.57),Le(e,.12,.56,.42,.39,.45),Me(e,[[-.48,.21,.03,.19],[-.41,1.67,.02,.14],[-.54,2.68,0,.15],[-.34,3.23,0,.1]],9),Me(e,[[-.91,2.52,0,.13],[.03,2.74,0,.11],[.88,2.68,0,.09],[1.15,2.85,0,.058]],7),Me(e,[[-.49,1.82,.02,.087],[.04,2.41,0,.081],[.31,2.72,0,.062]],6),e.grain=`satin`,Hi(e,.68,[[1.27,.05,0xdc7044],[1.38,.13,0xff9632],[1.57,.04,0x9c5c37],[1.71,.04,5451835],[1.57,.38,7683635],[1.51,.44,0xffbd3d],[1.6,.45,0xffda73],[1.71,.35,0xd17927],[2.18,.27,0xffc241],[2.26,.09,0xffdb74],[2.68,.044,8931883]]),Hi(e,.68,[[2.04,.42,1394521],[2.1,.44,2192238],[2.29,.21,4103307],[2.32,.08,0xffc241]]),Fe(e,[[-1.63,2.31],[-1.05,2.58],[-.59,2.86],[-.56,3.14],[-1.15,2.99],[-1.84,2.89],[-1.38,2.66]],.11,0xd74732),e.grain=`leaves`,De(e,-.69,.55,.72),Ve(e,-.71,.59,.78,!1),Ve(e,-.95,.43,.58,!0)}function Wi(e,t){e.grain=`stone`;let n=t?1.37:1.04,r=t?.89:1.04,i=[[-.7,-1],[.58,-1],[1,-.58],[1,.52],[.61,1],[-.65,1],[-1,.54],[-1,-.55]],a=[0xab625e,0xd58464,0xe29260,0xe59a6b],o=[[-.85,.61],[-.51,1.04],[.18,.98],[.52,.68]],s;for(let c=0;c<o.length;c++){let[l,u]=o[c],d=i.map(([i,o],s)=>{let d=.94+.085*Math.sin(1.37*s+(t?.9:1.7));return e.vertex(n*i*u*d+.14*l,l+.12*i-.055*o,r*o*u*d-.065*l,a[c],.91+.14*(1+Math.cos(s*.79))*.5)});s&&e.band(s,d),s=d}e.cap(s,e.vertex(.15,.55,-.11,0xf5ab77),!0),e.grain=`leaves`}function Gi(e,t,n=!1){let r=new Re(n);switch(e){case`aqueduct`:Be(r);break;case`arch`:Oe(r);break;case`tree`:Ne(r,!!(t&1));break;case`rock`:ze(r);break;case`mesa-stone`:Wi(r,!!(t&1));break;case`bush`:Ie(r,!!(t&1));break;case`crescent`:Ri(r);break;case`column`:zi(r);break;case`seawall`:Bi(r);break;case`turf`:Vi(r);break;case`buoy`:Ui(r);break;default:return null}return r.finish((n?`Orchard Jade `:`Whistlepine `)+e)}var Ki=new WeakMap;function qi(e,t=!1,n=_e()){let r=new l;r.name=t?`Orchard Jade grove`:`Whistlepine grove`;let i=new Map;for(let e of n){let t=e.kind+`:`+Ue(e);i.has(t)||i.set(t,[]),i.get(t).push(e)}let o=[];for(let n of i.values()){let i=Gi(n[0].kind,Ue(n[0]),t),s=new S(i.geometry,i.material,n.length);s.name=i.name,s.receiveShadow=s.castShadow=!0,s.raycast=()=>{};let c=i.geometry.boundingBox,l=n.map((t,n)=>{let{at:[r,i],lift:o,yaw:l,scale:u}=t,d=r*2,f=i*2,p=I.degToRad(l),m=new a().makeRotationY(p).scale(new h(u,u,u)).setPosition(d,e(d,f)+o*2,f);s.setMatrixAt(n,m);let g=c.getCenter(new h).applyMatrix4(m),_=c.getSize(new h).multiplyScalar(u*.5),v=Math.cos(p),y=Math.sin(p),b=Math.abs(v)+Math.abs(y)+.1;return{prop:t,matrix:m,x:g.x,z:g.z,cos:v,sin:y,halfX:_.x+b,halfZ:_.z+b,visible:!0}});s.computeBoundingSphere(),r.add(s),o.push({mesh:s,pieces:l})}return Ki.set(r,o),r}function Ji(e,t,n){let r=Ki.get(e);if(!r)return;let i=!1;for(let{mesh:e,pieces:n}of r){let r=!1;for(let e of n){let n=!0;for(let r of t){if(r.motion?.phase===`jump`)continue;let t=r.x-e.x,i=r.z-e.z;if(Math.abs(e.cos*t-e.sin*i)<=e.halfX&&Math.abs(e.sin*t+e.cos*i)<=e.halfZ){n=!1;break}}e.visible!==n&&(e.visible=n,r=!0)}if(r){i=!0,e.count=0;for(let t of n)t.visible&&e.setMatrixAt(e.count++,t.matrix);e.instanceMatrix.needsUpdate=!0}}if(i&&n){let e=[];for(let{pieces:t}of r)for(let n of t)n.visible&&e.push(n.prop);n(e)}}var Yi=new Map,Xi=new WeakMap;function Zi(e,t,n=2,r=!1,i=!1){let a=(r?i?`jade:`:`pine:`:``)+e.kind+`:`+Ue(e),o=Yi.get(a);if(!o){let t=r?Gi(e.kind,Ue(e),i):null;if(!t){let n=new Ee;Ge(n,e),t=n.finish(e.kind)}o={mesh:t,refs:0},Yi.set(a,o)}let s=new l,c=o.mesh.clone();return c.material=o.mesh.material.clone(),s.name=(r?i?`Orchard Jade `:`Whistlepine `:`Tidecut `)+e.kind,s.userData.studioPropId=e.id,c.userData.studioPropId=e.id,s.position.set(e.at[0]*n,t+e.lift*n,e.at[1]*n),s.rotation.y=I.degToRad(e.yaw),s.scale.setScalar(e.scale*n/2),s.add(c),o.refs++,Xi.set(s,{template:o,material:c.material}),s}function Qi(e){let t=Xi.get(e);t&&(Xi.delete(e),t.material.dispose(),--t.template.refs===0&&t.template.mesh.geometry.dispose())}export{rt as S,dn as _,Li as a,it as b,Ai as c,oi as d,si as f,kn as g,qn as h,qi as i,Si as l,rr as m,Qi as n,Ii as o,Tr as p,Ji as r,ji as s,Zi as t,li as u,fn as v,qe as x,cn as y};