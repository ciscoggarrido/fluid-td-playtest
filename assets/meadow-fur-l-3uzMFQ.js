import{$r as e,Dr as t,Ja as n,Lt as r,Ni as i,Rn as a,U as o,an as s,do as c,fa as l,ft as u,io as d,mr as f,ro as p,tr as m,zi as h}from"./three.core-DYovrwfO.js";import{n as g}from"./three.module-CVRIroUv.js";import{d as _,n as v,t as y}from"./world-BxLELhTw.js";import{i as b,o as x}from"./surface-BlQnFwP9.js";import{c as S,r as C}from"./structure-footprints-skmVn-g4.js";import{t as w}from"./headquarters-CTFghMrd.js";import{r as T,t as E}from"./wind-DZHt4ymH.js";import{o as D,t as ee}from"./surface-WwdVEeGf.js";var O={cut:.01,fade:6.5,fringe:.51,step:.36},k=class{texture;damp;ink;last=NaN;drying=!1;width;terrain;wetRow;dampRow;constructor(e,t,n){this.width=e,this.terrain=n,this.damp=new Float32Array(e*t),this.wetRow=new Uint8Array(t),this.dampRow=new Uint8Array(t),this.ink=new Uint8Array(e*t*2),this.texture=new u(this.ink,e,t,i),this.texture.magFilter=this.texture.minFilter=a,this.texture.needsUpdate=!0}update(e,t,n,r){let{damp:i,ink:a,terrain:o,width:s,wetRow:c,dampRow:l}=this;if(e===this.last)return;let u=e<this.last,d=!u&&Number.isFinite(this.last)?(e-this.last)/O.fade:0;if(this.last=e,u&&(i.fill(0),a.fill(0),l.fill(0),this.drying=!1,this.texture.needsUpdate=!0),!t&&!this.drying)return;let f=e=>!!t&&t[e]>=O.cut&&!n?.[e]&&!r?.[e],p=c.length;for(let e=0;e<p;e++){let n=0;if(t){for(let t=e*s,r=t+s;t<r;t++)if(f(t)){n=1;break}}c[e]=n}let m=!1,h=!1;for(let e=0;e<p;e++){if(!l[e]&&!c[e]&&!(e>0&&c[e-1])&&!(e+1<p&&c[e+1]))continue;let u=!1;for(let c=e*s,l=c+s;c<l;c++){let e=f(c),l=e?1:Math.max(0,i[c]-d);if(!e&&t&&!n?.[c]&&l<O.fringe){let e=o[c];(c%s>0&&f(c-1)&&Math.abs(o[c-1]-e)<O.step||c%s<s-1&&f(c+1)&&Math.abs(o[c+1]-e)<O.step||f(c-s)&&Math.abs(o[c-s]-e)<O.step||f(c+s)&&Math.abs(o[c+s]-e)<O.step)&&(l=O.fringe)}(n?.[c]||r?.[c])&&(l=0),l>0&&(u=!0),i[c]=l;let p=Math.round(255*l),m=e?255:0;(a[2*c]!==p||a[2*c+1]!==m)&&(a[2*c]=p,a[2*c+1]=m,h=!0)}l[e]=+!!u,u&&(m=!0)}this.drying=m,h&&(this.texture.needsUpdate=!0)}};function A(e,t,n,r,i=`1.`){e.uniforms.uDamp=t,e.fragmentShader=`uniform sampler2D uDamp;
`+e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      vec2 spillUV=here.xz/vec2(${n}.,${r}.);
      vec2 dampMask=texture2D(uDamp,spillUV).rg;
      float wetSoil=smoothstep(.015,.84,dampMask.r)*${i};
      diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.52,.56),wetSoil);
      roughnessFactor=mix(roughnessFactor,.32,wetSoil);
    `)}var{cols:te,rows:ne}=y,{abs:j,ceil:re,floor:ie,max:M,min:N,sqrt:ae,round:P}=Math,{smoothstep:oe}=m,se=1.65;function F(e,t){return`(1.+vec3(.144,.102,.018)*${e}.r*(.5+.5*dot(${t},vec2(.78,-.62))))
         *(1.-vec3(.51,.42,.27)*${e}.g)`}function I(t=4){let n=te*t,r=ne*t,i=n*r,o=new Uint8Array(i*4),s=new Uint8Array(o.length);for(let e=0;e<o.length;e+=4)o[e+2]=o[e+3]=128;s.set(o);let c=new u(o,n,r,e);c.name=`Whistlepine / pressure and nap`,c.magFilter=c.minFilter=a,c.needsUpdate=!0;let l=new(i>65535?Uint32Array:Uint16Array)(i),d=new Uint8Array(i),f=0;function p(e){d[e]||(d[e]=1,l[f++]=e)}let m=[0,0,n,r],h=(e,i,a,o,s)=>[M(0,ie((e-a-s)*t)),M(0,ie((i-o-s)*t)),N(n,re((e+a+s)*t)),N(r,re((i+o+s)*t))];function g(){let e=new Uint8Array(o.length),r=new(i>65535?Uint32Array:Uint16Array)(i),a=0;function s(t){let i=0;for(let o=0;o<a;o++){let a=r[o];if(t){let e=a%n,o=(a-e)/n;if(e<t[0]||e>=t[2]||o<t[1]||o>=t[3]){r[i++]=a;continue}}e[a*4]=e[a*4+1]=0,p(a)}a=i}function c(i,o,s,c,l,u,d,f,g,_=!1,v=m){if(s<0)return;let y=h(i,o,c,l,d),b=M(v[0],y[0]),x=N(v[2],y[2]),S=M(v[1],y[1]),C=N(v[3],y[3]);for(let m=S;m<C;m++)for(let h=b;h<x;h++){let v=m*n+h,y=v*4,b=L?.((h+.5)/t,(m+.5)/t)??s,x=(h+.5)/t-i,S=(m+.5)/t-o,C=_&&j(x)<c&&j(S)<l;if(b<0||!C&&j(b-s)>.12)continue;let w=j(x)-c+u,T=j(S)-l+u,E=M(w,0),D=M(T,0),ee=ae(E*E+D*D),O=N(0,M(w,T))+ee-u,k=P(255*f*(1-oe(O,-.045,d)));if(k<1||(e[y]||(r[a++]=v,p(v)),e[y+1]=M(e[y+1],P(g*(1-oe(O,-.23,.29)))),k<=e[y]))continue;e[y]=k;let A=N(1,k/136)*127/M(.01,ee);e[y+2]=128+P((x<0?-E:E)*A),e[y+3]=128+P((S<0?-D:D)*A)}}function l(i,o,s,c,l,u,d,f,g=m){if(s<0)return;let _=h(i,o,c,l,d),v=M(g[0],_[0]),y=N(g[2],_[2]),b=M(g[1],_[1]),x=N(g[3],_[3]);for(let m=b;m<x;m++)for(let h=v;h<y;h++){let g=m*n+h,_=g*4;if(L&&j(L((h+.5)/t,(m+.5)/t)-s)>.12)continue;let v=(h+.5)/t-i,y=(m+.5)/t-o,b=j(v)-c+u,x=j(y)-l+u,S=M(b,0),C=M(x,0),w=1-oe(N(0,M(b,x))+ae(S*S+C*C)-u,-.1,d),T=N(255,P(f*w*Math.sqrt(w)));T<1||T<=e[_+1]||(!e[_]&&!e[_+1]&&(r[a++]=g),p(g),e[_+1]=T)}}return{bytes:e,clear:s,stamp:c,shade:l}}let _=g(),v=g(),y=g(),b=g(),S=g(),E=g(),D=g(),ee=[_,v,y,b,S,E,D],O=new(i>65535?Uint32Array:Uint16Array)(i),k=new Float32Array(i),A=new Uint8Array(o.length),F=0;function I(){let e=!1;for(;f;){let t=l[--f],n=t*4;d[t]=0;let r=0,i=0,a=128,c=128;for(let{bytes:e}of ee)i=M(i,e[n+1]),e[n]>r&&(r=e[n],a=e[n+2],c=e[n+3]);(r!==s[n]||a!==s[n+2]||c!==s[n+3]||i!==o[n+1])&&(e=!0,o[n+1]=s[n+1]=i,s[n]=r,s[n+2]=a,s[n+3]=c,r<o[n]?(k[t]||(O[F++]=t),k[t]=se,A[n]=o[n],A[n+2]=o[n+2],A[n+3]=o[n+3]):(o[n]=r,o[n+2]=a,o[n+3]=c,k[t]&&(k[t]=-1)))}e&&(c.needsUpdate=!0)}function le(e){if(!F||e<=0)return;let t=!1;for(let n=F-1;n>=0;n--){let r=O[n],i=r*4,a=k[r]=M(0,k[r]-e);a||(O[n]=O[--F]);let c=a/se,l=c*c*(2-c);for(let e=i;e<=i+3;e++)if(e!==i+1){let n=P(s[e]+(A[e]-s[e])*l);o[e]!==n&&(o[e]=n,t=!0)}}t&&(c.needsUpdate=!0)}let L,R=(e,t)=>L?.(N(te-.001,M(0,e)),N(ne-.001,M(0,t)))??0,z=[];function B(e){z=e,_.clear();for(let{kind:e,at:[t,n]}of z){if(e===`Lake`)continue;let[r,i]=e===`Base`?[w,w]:x(e)??[.75,.75];_.stamp(t,n,R(t,n),r/2,i/2,.2,.53,1,247)}I()}let V=new Set,H=(e,t)=>{let n=new T(e,t,m);return V.add(n),n},U=(e,t,n=!1)=>e.redo(t,V.delete(e)||n),W=[],ue=(e,t)=>e[t+2]>.465||e[t+3]>.465,G=(e,t)=>ue(e,t)?.3:.51,de=H(4,(e,t)=>h(e[t],e[t+1],e[t+2],e[t+3],G(e,t))),fe=0,pe=!1;function me(e){let n=!1,r=0,i=0,a=e=>{W[r]!==e&&(W[r]=e,n=!0),r++};for(let n of e){if((n.health??1)<=0||n.motion?.phase===`jump`)continue;if(n.motion&&n.motion.lift>.03){i++;continue}let e=n.kind?C(n.kind,n.rotation):void 0,r=e&&(e.x>1||e.z>1)?e:null;a(r?n.x/2:P(n.x*t/2)/t),a(r?n.z/2:P(n.z*t/2)/t),a(r?r.x/2-.025:.465),a(r?r.z/2-.025:.465)}if(i!==fe&&(fe=i,pe=!0),n||r!==W.length){W.length=r;for(let e of U(de,W)){y.clear(e);for(let t=0;t<W.length;t+=4){let n=W[t],r=W[t+1],i=ue(W,t);y.stamp(n,r,R(n,r),W[t+2],W[t+3],i?.1:.17,G(W,t),1,242,i,e)}}I()}}let K=NaN;function q(e){let t=0;for(let n of e??[])if(!((n.health??1)<=0)){t=(t*31+n.points.length)%1e9;for(let e of n.points)t=(t*17+P(e.x*8)*3+P(e.z*8)*7)%1e9}if(t!==K){K=t,E.clear();for(let t of e??[]){if((t.health??1)<=0)continue;let e=t.points;for(let t=1;t<e.length;t++){let n=e[t-1],r=e[t],i=n.x/2,a=n.z/2,o=r.x/2,s=r.z/2,c=M(1,re(Math.hypot(o-i,s-a)/.2));for(let e=t===1?0:1;e<=c;e++){let t=e/c,n=i+(o-i)*t,r=a+(s-a)*t;E.stamp(n,r,R(n,r),.2,.2,.2,.42,.9,70)}}}I()}}let he=``;function J(e,t){let n=e.map(e=>e.x+`,`+e.z).join(` `);if(n===he)return;he=n,D.clear();let r=t/2+.2;for(let t of e){let e=t.x/2,n=t.z/2;D.stamp(e,n,R(e,n),r,r,r,.25,1,250,!0)}I()}let Y=[],X=0,Z=(e,t)=>N(e[t+2],e[t+3])/2,ge=(e,t)=>.4+.45*Z(e,t),_e=H(4,(e,t)=>h(e[t]/2,e[t+1]/2,e[t+2]/2,e[t+3]/2,ge(e,t)));function ve(e,t=1){let n=t!==X,r=0,i=n;X=t;let a=e=>{Y[r]!==e&&(Y[r]=e,i=!0),r++};if(t>0)for(let t of e){if(t.health<=0||t.kind===`belt`||t.motion)continue;let e=C(t.kind,t.rotation);a(t.x),a(t.z),a(e.x),a(e.z)}if(i||r!==Y.length){Y.length=r;for(let e of U(_e,Y,n)){S.clear(e);for(let n=0;n<r;n+=4){let r=Y[n]/2,i=Y[n+1]/2,a=Z(Y,n);S.shade(r,i,R(r,i),Y[n+2]/2,Y[n+3]/2,N(.3,a*.4),ge(Y,n),t*N(215,160+16*a),e)}}I()}}let Q=!1,ye=!1,$=[],be=e=>N(.51,.28+.16*e),xe=H(5,(e,t)=>h(e[t],e[t+1],e[t+3],e[t+3],be(e[t+3]))),Se={bind(e){L=e;for(let e of[xe,de,_e])V.add(e);B(z),le(1/0)},begin(){$.length=0},prop(e,t,n,r,i){$.push(e,t,n,r*.51,i)},end(){for(let e of U(xe,$)){v.clear(e);for(let t=0;t<$.length;t+=5){let n=$[t+3];v.stamp($[t],$[t+1],$[t+2],n,n,n,be(n),N(1,$[t+4]/178),0,!1,e)}}I()},step(e,t,n,r,i=.125+.075*r){Q||=(b.clear(),!0);let a=i;b.stamp(e/2,t/2,n/2,a,a,a,.31+.12*r,.84+.16*r,31+29*r)}};function Ce(){b.clear(),ye=Q=!1,pe=fe>0,I(),le(1/0)}let we=e=>e>0||pe?Se.step:void 0;function Te(e,t=!1){return(e>0||pe)&&(Q||ye)&&(Q||b.clear(),ye=Q,Q=!1,I()),pe=!1,le(t?1/0:e),F>0}let Ee={texture:c,pins:B,occupy:me,lines:q,harden:J,shadeBuildings:ve,advance:Te,sole:Se,sampleFeet:we,reset:Ce};return ce.set(c,ve),Ee}var ce=new WeakMap;function le(e,t,n=1){e&&ce.get(e)?.(t,n)}var L=`
  uniform sampler2D flood;
  uniform float floodTime;
  const vec2 uBox=vec2(${v.w}.,${v.d}.);
  const vec2 uTexel=1./(uBox*${b(_).toFixed(2)});
  #define uField flood
  #define uTime floodTime
  ${ee}
  ${D}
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
`,{cols:R,rows:z}=y,{floor:B,max:V,min:H,cos:U,sin:W}=Math;function ue(e,t,n){let r=Math.imul(e,668265261)^Math.imul(t,374761393)^n;return r=Math.imul(r^r>>>15,0x85ebca6b),r=Math.imul(r^r>>>13,0xc2b2ae35),((r^r>>>16)>>>0)/0x80000000-1}function G(e,t,n){let r=B(e),i=B(t),a=e-r,o=t-i,s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=ue(r,i,n),u=ue(r+1,i,n),d=ue(r,i+1,n),f=ue(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}var de=(e,t,n)=>{let r=H(1,V(0,(n-e)/(t-e)));return r*r*(3-2*r)};function fe(e,t){let n=.52,r=-.93,i=G((e*U(n)-t*W(n))/4.6+17.3,(e*W(n)+t*U(n))/4.6-3.1,5369127),a=G((e*U(r)-t*W(r))/2.1-8.7,(e*W(r)+t*U(r))/2.1+11.9,461845907);return .72*i+.36*a}function pe(e,t,r){let i=R*4,o=z*4,s=new Float32Array(i*o),c=new Uint8Array(i*o),l=(e,t,n)=>{if(!r)return 0;let i=H(r.width-1,V(0,B(e*r.width/R))),a=H(r.height-1,V(0,B(t*r.height/z)));return r.data[(a*r.width+i)*4+n]/255};for(let n=0;n<o;n++)for(let r=0;r<i;r++){let a=(r+.5)/4,o=(n+.5)/4;if(e(a*2,o*2)<=.22||t(a*2,o*2)!==`shelf`)continue;let u=de(.08,.62,l(a,o,0)),d=de(.12,.55,l(a,o,1)),f=de(.05,.43,fe(a,o)+.34*u+.22*d);s[n*i+r]=f,c[n*i+r]=Math.round(255*f)}let d=new u(c,i,o,h,n);return d.name=`Meadow / grass height field`,d.magFilter=d.minFilter=a,d.needsUpdate=!0,{at:(e,t)=>{let n=H(i-1.001,V(0,e*4-.5)),r=H(o-1.001,V(0,t*4-.5)),a=B(n),c=B(r),l=n-a,u=r-c,d=c*i+a,f=s[d],p=s[d+1],m=s[d+i],h=s[d+i+1];return(f+(p-f)*l)*(1-u)+(m+(h-m)*l)*u},texture:d,dispose:()=>d.dispose()}}function me(e=4){let n=new c(R*e,z*e,{minFilter:a,magFilter:a,depthBuffer:!0,generateMipmaps:!1});n.texture.name=`Meadow / ground albedo under the grass`;let r={value:0},i={value:0},s=new t(0,1,0,-1,1,600);s.up.set(0,0,-1);function l(e){e.uniforms.grassBake=r,e.fragmentShader=`#define GRASS_BAKE
uniform float grassBake;
`+e.fragmentShader.replace(`#include <lights_fragment_begin>`,`
      if(grassBake>.5){ gl_FragColor=vec4(sqrt(clamp(diffuseColor.rgb,0.,1.)),1.); return; }
      #include <lights_fragment_begin>`)}function u(e,t,a){let c=new p(0,0,0).applyMatrix4(a),l=new p(R,0,z).applyMatrix4(a);s.position.set(0,c.y+300,0),s.lookAt(0,c.y,0),s.left=c.x,s.right=l.x,s.top=-c.z,s.bottom=-l.z,s.updateProjectionMatrix(),s.updateMatrixWorld();let u=e.getRenderTarget(),d=e.getClearColor(new o),f=e.getClearAlpha(),m=e.autoClear;e.autoClear=!1,r.value=1,e.setRenderTarget(n),e.setClearColor(0,0),e.clear();for(let n of t)e.render(n,s);r.value=0,e.setRenderTarget(u),e.setClearColor(d,f),e.autoClear=m,i.value=1}function d(e,t){let r=e.getRenderTarget();e.setRenderTarget(n);try{return Promise.all(t.map(t=>e.compileAsync(t,s)))}finally{e.setRenderTarget(r)}}return{texture:n.texture,ready:i,compile:l,render:u,warm:d,dispose:()=>n.dispose()}}var{cols:K,rows:q}=y,{floor:he,max:J,min:Y,abs:X,round:Z,cos:ge,sin:_e,PI:ve}=Math,Q=2.5,ye={length:.61,spacing:.05,thickness:1.37,fluff:.95,uneven:.8,patches:1,clumpSize:.4,tuft:.35,parting:.6,clumpVary:.2,clumpLean:.2,shells:46,rootShade:0,tipLight:.4,tipWarm:.89,hue:5,saturation:1,brightness:1,jitter:.105,drift:.9,softness:.6,groundShade:.4,glow:.4,windAngle:-21,lean:.4,gust:.52,gustSize:7,gustSpeed:3.2,sheen:.22,flutter:.35,trim:.07,peek:.12,splash:1.2,spill:1.5,flowers:.3,flowerSize:.08,flowerSpacing:.32,flowerClusters:.75,flowerNooks:.75,flowerPatch:2.2,velvet:0,seedheads:0},$={furShape:{value:new d},furShape2:{value:new d},furColour:{value:new d},furTint:{value:new d},furWind:{value:new d},furWind2:{value:new d},furClump:{value:new d},furClump2:{value:new d},furTrim:{value:new d},furFlower:{value:new d},furFlower2:{value:new d},groundShade:{value:.4},furGlow:{value:.4}},be={...ye},xe={hidden:!1};function Se(e={}){Object.assign(be,e);let t=be,n=$,r=t.windAngle*ve/180;E(t.windAngle),n.furShape.value.set(t.length,t.spacing,t.thickness,t.fluff),n.furShape2.value.set(t.uneven,t.patches,n.furShape2.value.z||t.shells,t.softness),n.furColour.value.set(t.rootShade,t.tipLight,t.tipWarm,t.jitter),n.furTint.value.set(t.hue*ve/180,t.saturation,t.brightness,t.drift),n.furWind.value.set(ge(r),_e(r),t.lean,t.gust),n.furWind2.value.set(t.gustSize,t.gustSpeed,t.sheen,t.flutter),n.furClump.value.set(t.clumpSize,Y(.7,t.tuft),t.parting,t.clumpVary),n.furClump2.value.set(t.clumpLean,0,0,0),n.furTrim.value.set(t.trim,t.peek,t.splash,t.spill),n.furFlower.value.set(t.flowers,t.flowerSize,t.flowerSpacing,0),n.furFlower2.value.set(t.flowerClusters,t.flowerNooks,t.flowerPatch,0),n.groundShade.value=xe.hidden?0:t.groundShade,n.furGlow.value=t.glow}Se();var Ce=(e,t,n)=>{let r=Y(1,J(0,(n-e)/(t-e)));return r*r*(3-2*r)};function we(t,i,o=5,c=4,d=4,f=2){let m=K*d,h=q*d,g=new Uint8Array(m*h),_=new Float32Array(m*h);for(let e=0;e<h;e++)for(let n=0;n<m;n++){let r=(n+.5)/d,a=(e+.5)/d,o=e*m+n;_[o]=t(r*2,a*2),g[o]=+!!i(r,a)}let v=new Uint8Array(m*h*4),y=(e,t,n,r)=>[(e*ge(n)-t*_e(n))/r,(e*_e(n)+t*ge(n))/r];for(let e=0;e<h;e++)for(let t=0;t<m;t++){let n=e*m+t;if(!g[n])continue;let r=0,i=0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=(2-X(o))*(2-X(a)),c=t+o,l=e+a;if(i+=s,c<0||l<0||c>=m||l>=h)continue;let u=l*m+c;g[u]&&X(_[u]-_[n])<.13&&(r+=s)}let a=(t+.5)/d,o=(e+.5)/d,[s,c]=y(a,o,.61,3.9),[l,u]=y(a,o,-1.1,1.7),[f,p]=y(a,o,2.3,8.5),b=.5+.5*(.72*G(s+5.1,c-2.7,3107613)+.38*G(l-9.3,u+4.4,7455653)),x=.5+.6*G(f+1.9,p+7.7,4973267);v[n*4]=Z(255*Ce(.6,1,r/i)),v[n*4+1]=Z(255*Y(1,J(0,b))),v[n*4+2]=Z(255*Y(1,J(0,x))),v[n*4+3]=255}let b=new u(v,m,h,e,n);b.name=`Meadow / fur map`,b.magFilter=b.minFilter=a,b.needsUpdate=!0;let x=new Uint8Array(m*h*4);for(let e=0;e<h;e++)for(let t=0;t<m;t++){let n=e*m+t,r=g[n]?_[n]:-1/0,i=0,a=0,o=0,s=0,c=0;for(let l=-2;l<=2;l++)for(let u=-2;u<=2;u++){if(!u&&!l)continue;let d=t+u,f=e+l,p=1/(u*u+l*l),v=f*m+d,y=d>=0&&f>=0&&d<m&&f<h;if(!(g[n]&&y&&_[v]>r+.13)){if(s+=p,g[n]){if(y&&g[v]&&X(_[v]-r)<.13){o+=p;continue}i+=u*p,a+=l*p}else y&&g[v]&&_[v]>=_[n]-.02&&(i-=u*p,a-=l*p,c=J(c,1-(X(u)+X(l)-1)/3))}}let l=Math.hypot(i,a);if(l<1e-6)continue;let u=g[n]?Ce(.97,.5,o/s):c;u<=0||(x[n*4]=Z(127.5+127.5*i/l),x[n*4+1]=Z(127.5+127.5*a/l),x[n*4+2]=Z(255*Y(1,u)),x[n*4+3]=255)}let S=new u(x,m,h,e,n);S.name=`Meadow / fur lip spill`,S.magFilter=S.minFilter=a,S.needsUpdate=!0;let C=new Float32Array(m*h).fill(1e9);for(let e=0;e<h;e++)for(let t=0;t<m;t++){let n=e*m+t;if(!g[n])C[n]=0;else for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=t+r,o=e+i;if(a<0||o<0||a>=m||o>=h)continue;let s=o*m+a;if(g[s]&&X(_[s]-_[n])>=.13){C[n]=0;break}}}let w=Math.SQRT2,E=(e,t,n)=>{C[t]+n<C[e]&&(C[e]=C[t]+n)};for(let e=0;e<h;e++)for(let t=0;t<m;t++){let n=e*m+t;t>0&&E(n,n-1,1),e>0&&(E(n,n-m,1),t>0&&E(n,n-m-1,w),t<m-1&&E(n,n-m+1,w))}for(let e=h-1;e>=0;e--)for(let t=m-1;t>=0;t--){let n=e*m+t;t<m-1&&E(n,n+1,1),e<h-1&&(E(n,n+m,1),t<m-1&&E(n,n+m+1,w),t>0&&E(n,n+m-1,w))}let D=new Uint8Array(m*h*4),ee=e=>Z(255*Y(1,J(0,e/Q)));for(let e=0;e<m*h;e++)D[e*4]=ee(C[e]/d),D[e*4+1]=255,D[e*4+3]=255;let O=new u(D,m,h,e,n);O.name=`Meadow / fur nooks`,O.magFilter=O.minFilter=a,O.needsUpdate=!0;let k=[0,0,m,h],A=(e,t,n)=>{let r=n+Q;return[J(0,he((e-r)*d)),J(0,he((t-r)*d)),Y(m,Math.ceil((e+r)*d)),Y(h,Math.ceil((t+r)*d))]},te=new T(3,(e,t)=>A(e[t],e[t+1],e[t+2]),k);function ne(e){let t=te.redo(e);for(let[n,r,i,a]of t){for(let e=r;e<a;e++)for(let t=e*m+n;t<e*m+i;t++)D[t*4+1]=255;for(let t=0;t+2<e.length;t+=3){let o=e[t],s=e[t+1],c=e[t+2],l=A(o,s,c),u=J(n,l[0]),f=Y(i,l[2]),p=J(r,l[1]),h=Y(a,l[3]);for(let e=p;e<h;e++)for(let t=u;t<f;t++){let n=(e*m+t)*4+1,r=(t+.5)/d-o,i=(e+.5)/d-s,a=c+D[n]/255*Q;if(r*r+i*i>=a*a)continue;let l=ee(Math.hypot(r,i)-c);l<D[n]&&(D[n]=l)}}}t.length&&(O.needsUpdate=!0)}let j=Array.from({length:o*c},()=>({pos:[],index:[],seen:new Map})),re=K*f,ie=q*f,M=d/f;for(let e=0;e<ie;e++)for(let n=0;n<re;n++){let r=NaN;for(let t=0;t<M&&Number.isNaN(r);t++)for(let i=0;i<M;i++){let a=(e*M+t)*m+n*M+i;if(v[a*4]>0){r=_[a];break}}if(Number.isNaN(r))continue;let i=Y(o-1,he((n+.5)*o/re)),a=j[Y(c-1,he((e+.5)*c/ie))*o+i],s=(e,n)=>{let i=e/f,o=n/f,s=t(i*2,o*2),c=[i,(X(s-r)<.13?s:r)/2+.004,o],l=Math.fround(c[0])+`,`+Math.fround(c[1])+`,`+Math.fround(c[2]),u=a.seen.get(l);return u===void 0&&(u=a.pos.length/3,a.seen.set(l,u),a.pos.push(...c)),u},l=s(n,e),u=s(n+1,e),d=s(n,e+1),p=s(n+1,e+1);a.index.push(l,d,u,u,d,p)}let N=j.filter(e=>e.index.length).map(e=>{let t=new s;return t.setAttribute(`position`,new r(e.pos,3)),t.setIndex(e.index),t.computeBoundingBox(),t.boundingBox.max.y+=.8,t.boundingBox.expandByVector(new p(.5,0,.5)),t.boundingSphere=t.boundingBox.getBoundingSphere(new l),t.instanceCount=1,t});return{texture:b,spill:S,nooks:O,nearProps:ne,chunks:N,dispose:()=>{b.dispose(),S.dispose(),O.dispose();for(let e of N)e.dispose()}}}var Te=`
  uniform vec4 furShape, furShape2, furColour, furTint, furWind, furWind2, furClump, furClump2, furTrim, furFlower, furFlower2;
  uniform sampler2D furMap, furPool, furNooks;
  varying vec3 here;
  varying vec2 furRoot;
  varying float furH, furLen, furGust, rootY, furWet;
  varying vec3 contactLight;
  varying vec2 furBend;
  uvec4 furPcg(uvec4 v){
    v=v*1664525u+1013904223u;
    v.x+=v.y*v.w; v.y+=v.z*v.x; v.z+=v.x*v.y; v.w+=v.y*v.z;
    v^=v>>16u;
    v.x+=v.y*v.w; v.y+=v.z*v.x; v.z+=v.x*v.y; v.w+=v.y*v.z;
    return v;
  }
  vec4 furHash(vec2 id,uint seed){
    return vec4(furPcg(uvec4(uvec2(ivec2(id)+32768),seed,0x9e37u)))*(1./4294967295.);
  }
`,Ee=`
  const vec2 furBox=vec2(${v.w}.,${v.d}.);
  vec3 furLiquid(sampler2D field,vec2 rootBlocks,float groundWorld){
    vec2 raw=texture2D(field,rootBlocks*2./furBox).rg;
    if(abs(raw.r-groundWorld)>.31)return vec3(0.);
    return vec3(smoothstep(-.17,-.006,raw.g),max(raw.g,0.),step(-.195,raw.g));
  }
`,De=`
  float furNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    float a=furHash(i,11u).x,b=furHash(i+vec2(1.,0.),11u).x;
    float c=furHash(i+vec2(0.,1.),11u).x,d=furHash(i+vec2(1.),11u).x;
    return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }
`,Oe=`
  vec2 fieldSize=vec2(${K}.,${q}.);
  vec2 uvRoot=position.xz/fieldSize;
  vec4 fur=texture2D(furMap,uvRoot);
  float shells=max(1.,furShape2.z);
  // Top shell first: instances draw in ID order, so the depth test can skip
  // the lower layers wherever an upper one already covers the pixel.
  float h=(shells-float(gl_InstanceID))/shells;
  // Broad drifts of longer and shorter grass; none off the shelf.
  float len=furShape.x*fur.r*furGreen(uvRoot)*mix(1.,.35+1.3*fur.g,furShape2.y);
  // Feet, crawlers, pipes, foundations and props comb the coat aside.
  vec4 pad=texture2D(pads,uvRoot);
  float pressed=smoothstep(.015,.84,pad.r);
  vec2 push=(pad.ba*255.-128.)/127.;
  contactLight=${F(`pad`,`push`)};
  // The goo's edge combs the coat outward too.
  vec4 front=napFront(position);
  float film=texture2D(uDamp,uvRoot).g;
  // Nothing erases the coat (D410): near things it trims to a short turf,
  // and a liquid's shore shortens it the same way, so the grass recedes
  // with the goo, water or good goo and stays there under it.
  float groundWorld=(position.y-.004)*2.;
  vec3 goo=furLiquid(flood,position.xz,groundWorld);
  vec3 pool=furLiquid(furPool,position.xz,groundWorld);
  float shore=max(goo.x,pool.x);
  float depth=max(goo.y,pool.y)/2.;
  float turf=min(len,furTrim.x);
  len=mix(len,turf,max(smoothstep(0.,.6,pressed),max(shore,max(film,front.w))));
  // Rigid foundations stamp near-max R and G together. Short grass
  // still reads around the seam, but tall fur never pierces a thin deck.
  // Tracks, pipes and props do not use that pair. No extra mask or sampler.
  len*=1.-smoothstep(.955,.997,pad.r)*smoothstep(.89,.94,pad.g);
  // Under a liquid the turf sits below the surface; in the shallows a few
  // clumps keep their tips out (the fragment picks which).
  if(depth>0.)len=min(len,max(0.,depth*.85-.0015)+furTrim.x*(furTrim.y>0.?1.-smoothstep(.05,.16,depth):0.));
  // Near any liquid each pixel checks the surface itself (the shell mesh is
  // coarser than the liquid's edge).
  furWet=max(goo.z,pool.z);
  // Gusts are soft bands rolling downwind, broken up across the wind.
  vec2 dir=furWind.xy;
  float along=dot(position.xz,dir), across=dot(position.xz,vec2(-dir.y,dir.x));
  float size=max(.5,furWind2.x);
  vec2 g=vec2(along-furClock*furWind2.y,across*.42)/size;
  float gust=smoothstep(.38,.86,.66*furNoise(g)+.34*furNoise(g*2.3+vec2(7.1,3.7)));
  float sway=furWind2.w*.07*sin(furClock*4.1+dot(position.xz,vec2(2.9,1.7)))
            +furWind2.w*.04*sin(furClock*6.7+dot(position.xz,vec2(-1.3,3.1)));
  // Spray and splashes comb the coat outward from where the water landed:
  // strands lean down the damp patch's slope, so a fresh splash's fringe
  // lies back like grass under a hose (the patch itself is already trimmed).
  vec2 wetX=vec2(.5/${K}.,0.), wetZ=vec2(0.,.5/${q}.);
  vec2 splash=vec2(texture2D(uDamp,uvRoot-wetX).g-texture2D(uDamp,uvRoot+wetX).g,
                   texture2D(uDamp,uvRoot-wetZ).g-texture2D(uDamp,uvRoot+wetZ).g);
  // At a shelf's lip the coat leans out over the edge. Its quads' outer
  // corners have no grass of their own, so they lean as far as the grass
  // behind them would: the shells drape over the lip instead of ending.
  vec4 lip=texture2D(furSpill,uvRoot);
  vec2 spill=(lip.rg*2.-1.)*lip.b*furTrim.w;
  vec2 bend=dir*(furWind.z+furWind.w*gust+sway)+push*pressed*1.3+front.xy*front.z*.9+splash*furTrim.z+spill;
  float rise=h*len*(1.-.32*min(1.,dot(bend,bend)));
  vec2 lean=bend*max(len,furShape.x*lip.b*step(.001,furTrim.w))*h*h;
  vec3 transformed=position+vec3(lean.x,rise,lean.y);
  here=transformed;
  furRoot=position.xz;
  furH=h;
  furLen=len;
  furGust=gust;
  furBend=bend;
  rootY=position.y;
`,ke=`
  float furBloomNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    float a=furHash(i,13u).x,b=furHash(i+vec2(1.,0.),13u).x;
    float c=furHash(i+vec2(0.,1.),13u).x,d=furHash(i+vec2(1.),13u).x;
    return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }
  float furBloom(vec2 p){
    vec2 uv=p/vec2(${K}.,${q}.);
    float chance=smoothstep(.32,.68,texture2D(furMap,uv).b);
    vec2 nook=texture2D(furNooks,uv).rg*${Q.toFixed(2)};
    float near=1.-smoothstep(.1,1.5,min(nook.x,nook.y));
    // On the islands the sandy trails painted into the turf are edges too.
    if(furPaintMask>.5&&albedoReady>.5){
      vec2 a=.6/vec2(${K}.,${q}.), b=2.2*a;
      float bare=1.-min(min(furGreen(uv+vec2(a.x,0.)),furGreen(uv-vec2(a.x,0.))),min(furGreen(uv+vec2(0.,a.y)),furGreen(uv-vec2(0.,a.y))));
      float nearBy=1.-min(min(furGreen(uv+vec2(b.x,0.)),furGreen(uv-vec2(b.x,0.))),min(furGreen(uv+vec2(0.,b.y)),furGreen(uv-vec2(0.,b.y))));
      near=max(near,max(bare,.55*nearBy));
    }
    vec2 q=p/max(.3,furFlower2.z);
    float spot=.65*furBloomNoise(q+vec2(17.3,-4.1))+.35*furBloomNoise(q*2.3+vec2(-3.7,9.2));
    spot+=.5*furFlower2.y*(near-.35);
    chance*=mix(1.,2.6*smoothstep(.5,.64,spot),furFlower2.x);
    return chance*mix(1.,.06+2.3*near,furFlower2.y);
  }
`,Ae=`
  void furSquare(vec2 id,vec2 cp,inout float d1,inout float d2,inout vec2 toCentre,inout vec2 won){
    vec2 o=id+.5+(furHash(id,5u).xy-.5)*.8-cp;
    float d=dot(o,o);
    if(d<d1){d2=d1;d1=d;toCentre=o;won=id;}else if(d<d2)d2=d;
  }
`;function je(e){return`
  vec2 furOff=vec2(0.);
  float furD2=1., furR=1., furCover=1.;
  if(furLen<.012)discard;
  {
    // Two interleaved strand grids, so strands can be fat and round
    // without squaring off at a cell edge.
    float spacing=max(.005,furShape.y);
    float h=furH, best=-1.;
    // Strands gather in clumps (nearest of a jittered grid). A clump leans
    // its own way, its tips draw in toward its middle, and a dark parting
    // opens between clumps toward the top: the coat reads as soft tufts.
    float size=max(.05,furClump.x);
    // A gentle warp keeps the clump edges from reading as straight lines.
    vec2 cp=furRoot/size+.22*sin(furRoot.yx*(2.7/size)+vec2(1.3,4.1));
    vec2 ci=floor(cp), toCentre=vec2(0.), won=ci;
    float d1=8.,d2=8.;
    // The four squares around the pixel first. A middle sits up to .4 off its
    // square's own, so the far five can't come nearer than this gap: they are
    // searched only where they could still change the two nearest.
    vec2 cf=cp-ci, toward=vec2(cf.x<.5?-1.:1.,cf.y<.5?-1.:1.);
    for(int j=0;j<=1;j++)for(int i=0;i<=1;i++)furSquare(ci+vec2(i,j)*toward,cp,d1,d2,toCentre,won);
    vec2 gap=max(cf,1.-cf)+.099;
    float far=min(gap.x,gap.y);
    if(far*far<d2)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++)if(i<0||j<0)furSquare(ci+vec2(i,j)*toward,cp,d1,d2,toCentre,won);
    vec4 clump=furHash(won,5u);
    // Near a liquid, every pixel of the coat stays under its surface, bar
    // the few clumps that peek out of the shallows.
    if(furWet>.001){
      float gw=(rootY-.004)*2.;
      vec3 goo=furLiquid(flood,furRoot,gw), pool=furLiquid(furPool,furRoot,gw);
      float depth=max(goo.y,pool.y)/2.;
      bool peeker=clump.y<furTrim.y&&depth<.16;
      if(max(goo.x,pool.x)>.98&&!peeker&&furH*furLen>max(0.,depth*.85-.0015))discard;
    }
    float seam=(sqrt(d2)-sqrt(d1))*size;
    float pull=furClump.y*h;
    vec2 root=furRoot-toCentre*size*pull/(1.-pull)-(clump.zw-.5)*2.*furClump2.x*furLen*h*h;
    vec2 cell=root/spacing;
    // Pixels per strand: far zooms blur the strands into a soft coat.
    float px=1./max(length(fwidth(furRoot/spacing)),1e-4);
    float detail=smoothstep(1.,3.2,px);
    float open=mix(1.,smoothstep(0.,.07,seam),furClump.z*h);
    float clumpTop=1.-furClump.w*clump.x;
    vec2 uvRoot=furRoot/vec2(${K}.,${q}.);
    vec4 fur=texture2D(furMap,uvRoot);
    float green=furGreen(uvRoot);
    vec4 seed=vec4(0.);
    for(int k=0;k<2;k++){
      vec2 c=cell+(k==1?vec2(.5):vec2(0.));
      vec4 q=furHash(floor(c),k==1?3u:1u);
      // Single strand lengths vary; a short one's tip sits low in the coat.
      float top=(1.-furShape2.x*q.z*q.z)*clumpTop;
      if(h>top)continue;
      float along=h/top;
      // Pointed blade or round tuft, then a little curl near the tip.
      float width=mix(1.-along,sqrt(max(0.,1.-along*along)),furShape.w);
      float radius=.5*furShape.z*width*mix(1.7,1.,detail)*(.8+.4*q.w)*smoothstep(0.,.6,fur.r*green)*open;
      vec2 centre=(q.xy-.5)*.36+(fract(q.zw*7.31)-.5)*.5*along*along;
      vec2 o=fract(c)-.5-centre;
      float d=dot(o,o)/max(radius*radius,1e-5);
      if(d<1.&&along>best){best=along;seed=q;furD2=d;furR=radius;furOff=o/max(radius,1e-3);}
    }
    // Flowers (D415): a few strands end in a small flower head, drawn as a
    // five-petal disc in the top layers of the coat, so it leans and sways
    // with the strands. One spot per square; whole drifts bloom together,
    // in one colour with a few strays. None where the coat is trimmed.
    float flower=0.;
    vec3 petal=vec3(0.);
    if(furFlower.x>0.&&furLen>.6*furShape.x&&green>.5){
      float grid=max(.08,furFlower.z);
      vec2 fp=furRoot/grid, fi=floor(fp);
      vec4 fq=furHash(fi,9u);
      // On top of the coat: lower down, the fluffy strands around hide it.
      float band=max(.05,1.3/max(1.,furShape2.z));
      float head=1.-.5*band*fq.w;
      if(h<=head&&h>head-band&&fq.x<furFlower.x*furBloom((fi+.5)*grid)){
        vec2 fo=(fract(fp)-.5-(fq.yz-.5)*.45)*grid/max(.005,.5*furFlower.y);
        float r=length(fo);
        float edge=.62+.38*cos(5.*atan(fo.y,fo.x)+6.2832*fq.w);
        edge*=mix(.75,1.,(h-head+band)/band);
        if(r<edge){
          flower=1.;
          // Soft petal edges, like the strands' (furCover below).
          furD2=(r/edge)*(r/edge);
          furR=.5*furFlower.y*edge/spacing;
          vec4 kind=furHash(floor(fi/6.),11u);
          float pick=fq.y<.8?kind.x:fq.z;
          petal=pick<.4?vec3(.93,.91,.84):pick<.65?vec3(.96,.78,.22):pick<.85?vec3(.95,.5,.18):vec3(.74,.62,.93);
          petal=mix(petal,vec3(.95,.72,.12),step(r,.28)*step(.4,pick));
          petal=mix(petal,vec3(.6,.4,.1),step(r,.24)*step(pick,.4));
          petal*=.9+.2*r;
        }
      }
    }
    if(flower>0.){best=1.;furOff=vec2(0.);}
    if(best<0.)discard;
    // Soft strand edges (glossary: alpha to coverage): the last pixel of a
    // strand's edge is partly covered, so the MSAA target blends it with
    // what is behind instead of a hard cut-out that crawls in the wind. Far
    // zooms, where strands blur into a coat, keep their solid look.
    furCover=mix(1.,clamp((1.-sqrt(furD2))*furR*px*2.,0.,1.),detail);
    vec3 ground=${e};
    if(albedoReady>.5){
      vec3 baked=texture2D(grassAlbedo,vec2(uvRoot.x,1.-uvRoot.y)).rgb;
      ground=baked*baked;
    }
    // Dark in the depth of the coat, lighter and a touch warmer at the tips.
    float contrast=mix(.45,1.,detail);
    // The shade deep in the coat is lit by sky, so it cools as it darkens.
    float deep=furColour.x*contrast*(1.-pow(h,.85));
    vec3 col=ground*(1.-deep)*mix(vec3(1.),vec3(.86,1.,1.12),deep);
    float tip=smoothstep(.45,1.,best)*smoothstep(.25,.9,h);
    vec3 warm=vec3(1.+.09*furColour.z,1.+.05*furColour.z,1.-.16*furColour.z);
    col=mix(col,col*(1.+furColour.y)*warm,tip*contrast);
    col*=1.+furColour.w*((seed.w*2.-1.)*contrast+.6*(clump.y*2.-1.));
    // Broad drifts, and the gusts' sheen on bent tips.
    col*=mix(vec3(1.),vec3(1.1,1.09,.9),furTint.w*(fur.b*2.-1.));
    col*=1.+furWind2.z*furGust*smoothstep(.35,1.,h);
    // Whole-coat grade: hue turn round the grey axis, saturation, brightness.
    float turn=furTint.x, ct=cos(turn), st=sin(turn);
    vec3 axis=vec3(.57735);
    col=col*ct+cross(axis,col)*st+axis*dot(axis,col)*(1.-ct);
    float luma=dot(col,vec3(.2126,.7152,.0722));
    col=max(vec3(0.),mix(vec3(luma),col,furTint.y))*furTint.z;
    diffuseColor.rgb=mix(col,petal,flower)*contactLight;
    diffuseColor.a=furCover;
  }
`}var Me=`
  uniform sampler2D grassAlbedo;
  uniform float albedoReady, furPaintMask;
  float furGreen(vec2 uvRoot){
    if(furPaintMask<.5||albedoReady<.5)return 1.;
    vec3 c=texture2D(grassAlbedo,vec2(uvRoot.x,1.-uvRoot.y)).rgb;
    return smoothstep(.015,.07,c.g-max(c.r,c.b));
  }
`,Ne=`
  uniform float furGlow;
  float furThrough(vec3 n,vec3 toLight,vec3 toEye){
    float back=.5*max(0.,-dot(n,toLight))+pow(max(0.,dot(-toEye,toLight)),4.);
    return furGlow*back*smoothstep(.3,1.,furH);
  }
`,Pe=g.lights_physical_pars_fragment.replace(`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );`,`reflectedLight.directDiffuse += ( irradiance * ( 1.0 - F ) + furThrough( geometryNormal, directLight.direction, geometryViewDir ) * directLight.color ) * diffuseBRDF;`),Fe=`
  #include <normal_fragment_begin>
  {
    vec3 side=vec3(furOff.x,0.,furOff.y)*.75*sqrt(max(0.,1.-furD2));
    vec3 n=normalize(vec3(side.x+.55*furBend.x*furH,1.,side.z+.55*furBend.y*furH));
    n=normalize(mix(n,vec3(0.,1.,0.),furShape2.w));
    normal=normalize((viewMatrix*vec4(n,0.)).xyz);
  }
`,Ie=new u(new Uint8Array([255,255,255,255]),1,1);Ie.needsUpdate=!0;var Le=new u(new Uint8Array([128,128,0,255]),1,1);Le.needsUpdate=!0;function Re(e,t,n=`vec3(.16,.29,.07)`){let r=new f({roughness:.88,metalness:0});return r.alphaToCoverage=!0,r.name=`Meadow / fur`,r.customProgramCacheKey=()=>r.name,r.onBeforeCompile=r=>{if(Object.assign(r.uniforms,$,{furMap:{value:e},furSpill:{value:t.spill??Le},furNooks:{value:t.nooks??Ie},furPaintMask:{value:+!!t.paintMask},pads:{value:t.pads},flood:t.flood,floodTime:t.floodTime,furPool:t.pool,furClock:t.clock,grassAlbedo:{value:t.albedo?.texture??null},albedoReady:t.albedo?.ready??{value:0}}),r.vertexShader=Te+Me+L+Ee+De+`uniform sampler2D pads, uDamp, furSpill; uniform float furClock;
`+r.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=vec3(0.,1.,0.);`).replace(`#include <begin_vertex>`,Oe),!Pe.includes(`furThrough`))throw Error(`Fur: unexpected direct light chunk`);r.fragmentShader=Te+Me+Ne+ke+Ae+`uniform sampler2D flood;
`+Ee+r.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,Pe).replace(`#include <color_fragment>`,je(n)).replace(`#include <normal_fragment_begin>`,Fe),A(r,t.damp,K,q),S(r,!0,!0)},r}function ze(e,t=be.shells){let n=Y(t,J(4,Z(t*.4)));return Z(n+(t-n)*Ce(.025,.11,e))}export{Re as a,$ as c,L as d,I as f,A as g,k as h,be as i,pe as l,F as m,Se as n,ze as o,le as p,we as r,xe as s,ye as t,me as u};