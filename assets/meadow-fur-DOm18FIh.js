import{$r as e,Dr as t,Ja as n,Lt as r,Ni as i,Rn as a,U as o,an as s,do as c,fa as l,ft as u,io as d,mr as f,ro as p,tr as m,zi as h}from"./three.core-DYovrwfO.js";import{n as g}from"./three.module-CVRIroUv.js";import{d as _,n as v,t as y}from"./world-BCCW9z7h.js";import{i as b,o as x}from"./surface-B6AeJc9j.js";import{r as S,s as C}from"./structure-footprints-C3NGaj65.js";import{t as w}from"./headquarters-CTFghMrd.js";import{o as T,t as E}from"./surface-CEYRGveQ.js";import{t as D}from"./wind-BTusD0r-.js";var{cols:ee,rows:te}=y,{abs:O,ceil:k,floor:ne,max:A,min:j,sqrt:re,round:M}=Math,N=4,P=ee*N,ie=te*N,F=P*ie,{smoothstep:ae}=m,oe=1.65;function I(e,t){return`(1.+vec3(.144,.102,.018)*${e}.r*(.5+.5*dot(${t},vec2(.78,-.62))))
         *(1.-vec3(.51,.42,.27)*${e}.g)`}function se(){let t=new Uint8Array(F*4),n=new Uint8Array(t.length);for(let e=0;e<t.length;e+=4)t[e+2]=t[e+3]=128;n.set(t);let r=new u(t,P,ie,e);r.name=`Whistlepine / pressure and nap`,r.magFilter=r.minFilter=a,r.needsUpdate=!0;let i=new(F>65535?Uint32Array:Uint16Array)(F),o=new Uint8Array(F),s=0;function c(e){o[e]||(o[e]=1,i[s++]=e)}function l(){let e=new Uint8Array(t.length),n=new(F>65535?Uint32Array:Uint16Array)(F),r=0;function i(){for(;r;){let t=n[--r];e[t*4]=e[t*4+1]=0,c(t)}}function a(t,i,a,o,s,l,u,d,f){if(a<0)return;let p=A(0,ne((t-o-u)*N)),m=j(P,k((t+o+u)*N)),h=A(0,ne((i-s-u)*N)),g=j(ie,k((i+s+u)*N));for(let _=h;_<g;_++)for(let h=p;h<m;h++){let p=_*P+h,m=p*4;if(D&&O(D((h+.5)/N,(_+.5)/N)-a)>.12)continue;let g=(h+.5)/N-t,v=(_+.5)/N-i,y=O(g)-o+l,b=O(v)-s+l,x=A(y,0),S=A(b,0),C=re(x*x+S*S),w=j(0,A(y,b))+C-l,T=M(255*d*(1-ae(w,-.045,u)));if(T<1||(e[m]||(n[r++]=p,c(p)),e[m+1]=A(e[m+1],M(f*(1-ae(w,-.23,.29)))),T<=e[m]))continue;e[m]=T;let E=j(1,T/136)*127/A(.01,C);e[m+2]=128+M((g<0?-x:x)*E),e[m+3]=128+M((v<0?-S:S)*E)}}function o(t,i,a,o,s,l,u,d){if(a<0)return;let f=A(0,ne((t-o-u)*N)),p=j(P,k((t+o+u)*N)),m=A(0,ne((i-s-u)*N)),h=j(ie,k((i+s+u)*N));for(let g=m;g<h;g++)for(let m=f;m<p;m++){let f=g*P+m,p=f*4;if(D&&O(D((m+.5)/N,(g+.5)/N)-a)>.12)continue;let h=(m+.5)/N-t,_=(g+.5)/N-i,v=O(h)-o+l,y=O(_)-s+l,b=A(v,0),x=A(y,0),S=1-ae(j(0,A(v,y))+re(b*b+x*x)-l,-.1,u),C=j(255,M(d*S*Math.sqrt(S)));C<1||C<=e[p+1]||(!e[p]&&!e[p+1]&&(n[r++]=f),c(f),e[p+1]=C)}}return{bytes:e,clear:i,stamp:a,shade:o}}let d=l(),f=l(),p=l(),m=l(),h=l(),g=l(),_=[d,f,p,m,h,g],v=new(F>65535?Uint32Array:Uint16Array)(F),y=new Float32Array(F),b=new Uint8Array(t.length),C=0;function T(){let e=!1;for(;s;){let r=i[--s],a=r*4;o[r]=0;let c=0,l=0,u=128,d=128;for(let{bytes:e}of _)l=A(l,e[a+1]),e[a]>c&&(c=e[a],u=e[a+2],d=e[a+3]);(c!==n[a]||u!==n[a+2]||d!==n[a+3]||l!==t[a+1])&&(e=!0,t[a+1]=n[a+1]=l,n[a]=c,n[a+2]=u,n[a+3]=d,c<t[a]?(y[r]||(v[C++]=r),y[r]=oe,b[a]=t[a],b[a+2]=t[a+2],b[a+3]=t[a+3]):(t[a]=c,t[a+2]=u,t[a+3]=d,y[r]&&(y[r]=-1)))}e&&(r.needsUpdate=!0)}function E(e){if(!C||e<=0)return;let i=!1;for(let r=C-1;r>=0;r--){let a=v[r],o=a*4,s=y[a]=A(0,y[a]-e);s||(v[r]=v[--C]);let c=s/oe,l=c*c*(2-c);for(let e=o;e<=o+3;e++)if(e!==o+1){let r=M(n[e]+(b[e]-n[e])*l);t[e]!==r&&(t[e]=r,i=!0)}}i&&(r.needsUpdate=!0)}let D,I=(e,t)=>D?.(j(ee-.001,A(0,e)),j(te-.001,A(0,t)))??0,se=[];function le(e){se=e,d.clear();for(let{kind:e,at:[t,n]}of se){if(e===`Lake`)continue;let[r,i]=e===`Base`?[w,w]:x(e)??[.75,.75];d.stamp(t,n,I(t,n),r/2,i/2,.2,.53,1,247)}T()}let L=[],ue=0,R=!1;function de(e){let t=!1,n=0,r=0;for(let i of e){if(i.motion?.phase===`jump`)continue;if(i.motion&&i.motion.lift>.03){r++;continue}let e=M(i.x*N/2)+M(i.z*N/2)*(P+1);L[n]!==e&&(L[n]=e,t=!0),n++}if(r!==ue&&(ue=r,R=!0),t||n!==L.length){L.length=n,p.clear();for(let e of L){let t=e%(P+1)/N,n=ne(e/(P+1))/N;p.stamp(t,n,I(t,n),.465,.465,.17,.51,1,242)}T()}}let z=NaN;function B(e){let t=0;for(let n of e??[])if(!((n.health??1)<=0)){t=(t*31+n.points.length)%1e9;for(let e of n.points)t=(t*17+M(e.x*8)*3+M(e.z*8)*7)%1e9}if(t!==z){z=t,g.clear();for(let t of e??[]){if((t.health??1)<=0)continue;let e=t.points;for(let t=1;t<e.length;t++){let n=e[t-1],r=e[t],i=n.x/2,a=n.z/2,o=r.x/2,s=r.z/2,c=A(1,k(Math.hypot(o-i,s-a)/.2));for(let e=t===1?0:1;e<=c;e++){let t=e/c,n=i+(o-i)*t,r=a+(s-a)*t;g.stamp(n,r,I(n,r),.2,.2,.2,.42,.9,70)}}}T()}}let V=[],H=0;function U(e,t=1){let n=0,r=t!==H;H=t;let i=e=>{V[n]!==e&&(V[n]=e,r=!0),n++};if(t>0)for(let t of e){if(t.health<=0||t.kind===`belt`||t.motion)continue;let e=S(t.kind,t.rotation);i(t.x),i(t.z),i(e.x),i(e.z)}if(r||n!==V.length){V.length=n,h.clear();for(let e=0;e<n;e+=4){let n=V[e]/2,r=V[e+1]/2,i=V[e+2]/2,a=V[e+3]/2,o=j(i,a);h.shade(n,r,I(n,r),i,a,j(.3,o*.4),.4+.45*o,t*j(215,160+16*o))}T()}}let W=!1,G=!1,K={bind(e){D=e,le(se),E(1/0)},begin:f.clear,prop(e,t,n,r,i){let a=r*.51;f.stamp(e,t,n,a,a,a,j(.51,.28+.16*a),j(1,i/178),0)},end:T,step(e,t,n,r,i=.125+.075*r){W||=(m.clear(),!0);let a=i;m.stamp(e/2,t/2,n/2,a,a,a,.31+.12*r,.84+.16*r,31+29*r)}};function q(){m.clear(),G=W=!1,R=ue>0,T(),E(1/0)}let fe=e=>e>0||R?K.step:void 0;function pe(e,t=!1){return(e>0||R)&&(W||G)&&(W||m.clear(),G=W,W=!1,T()),R=!1,E(t?1/0:e),C>0}let me={texture:r,pins:le,occupy:de,lines:B,shadeBuildings:U,advance:pe,sole:K,sampleFeet:fe,reset:q};return ce.set(r,U),me}var ce=new WeakMap;function le(e,t,n=1){e&&ce.get(e)?.(t,n)}var L={cut:.01,fade:6.5,fringe:.51,step:.36},ue=class{texture;damp;ink;last=NaN;drying=!1;width;terrain;wetRow;dampRow;constructor(e,t,n){this.width=e,this.terrain=n,this.damp=new Float32Array(e*t),this.wetRow=new Uint8Array(t),this.dampRow=new Uint8Array(t),this.ink=new Uint8Array(e*t*2),this.texture=new u(this.ink,e,t,i),this.texture.magFilter=this.texture.minFilter=a,this.texture.needsUpdate=!0}update(e,t,n,r){let{damp:i,ink:a,terrain:o,width:s,wetRow:c,dampRow:l}=this;if(e===this.last)return;let u=e<this.last,d=!u&&Number.isFinite(this.last)?(e-this.last)/L.fade:0;if(this.last=e,u&&(i.fill(0),a.fill(0),l.fill(0),this.drying=!1,this.texture.needsUpdate=!0),!t&&!this.drying)return;let f=e=>!!t&&t[e]>=L.cut&&!n?.[e]&&!r?.[e],p=c.length;for(let e=0;e<p;e++){let n=0;if(t){for(let t=e*s,r=t+s;t<r;t++)if(f(t)){n=1;break}}c[e]=n}let m=!1,h=!1;for(let e=0;e<p;e++){if(!l[e]&&!c[e]&&!(e>0&&c[e-1])&&!(e+1<p&&c[e+1]))continue;let u=!1;for(let c=e*s,l=c+s;c<l;c++){let e=f(c),l=e?1:Math.max(0,i[c]-d);if(!e&&t&&!n?.[c]&&l<L.fringe){let e=o[c];(c%s>0&&f(c-1)&&Math.abs(o[c-1]-e)<L.step||c%s<s-1&&f(c+1)&&Math.abs(o[c+1]-e)<L.step||f(c-s)&&Math.abs(o[c-s]-e)<L.step||f(c+s)&&Math.abs(o[c+s]-e)<L.step)&&(l=L.fringe)}(n?.[c]||r?.[c])&&(l=0),l>0&&(u=!0),i[c]=l;let p=Math.round(255*l),m=e?255:0;(a[2*c]!==p||a[2*c+1]!==m)&&(a[2*c]=p,a[2*c+1]=m,h=!0)}l[e]=+!!u,u&&(m=!0)}this.drying=m,h&&(this.texture.needsUpdate=!0)}};function R(e,t,n,r,i=`1.`){e.uniforms.uDamp=t,e.fragmentShader=`uniform sampler2D uDamp;
`+e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      vec2 spillUV=here.xz/vec2(${n}.,${r}.);
      vec2 dampMask=texture2D(uDamp,spillUV).rg;
      float wetSoil=smoothstep(.015,.84,dampMask.r)*${i};
      diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.52,.56),wetSoil);
      roughnessFactor=mix(roughnessFactor,.32,wetSoil);
    `)}var de=`
  uniform sampler2D flood;
  uniform float floodTime;
  const vec2 uBox=vec2(${v.w}.,${v.d}.);
  const vec2 uTexel=1./(uBox*${b(_).toFixed(2)});
  #define uField flood
  #define uTime floodTime
  ${E}
  ${T}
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
`,{cols:z,rows:B}=y,{floor:V,max:H,min:U,cos:W,sin:G}=Math;function K(e,t,n){let r=Math.imul(e,668265261)^Math.imul(t,374761393)^n;return r=Math.imul(r^r>>>15,0x85ebca6b),r=Math.imul(r^r>>>13,0xc2b2ae35),((r^r>>>16)>>>0)/0x80000000-1}function q(e,t,n){let r=V(e),i=V(t),a=e-r,o=t-i,s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=K(r,i,n),u=K(r+1,i,n),d=K(r,i+1,n),f=K(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}var fe=(e,t,n)=>{let r=U(1,H(0,(n-e)/(t-e)));return r*r*(3-2*r)};function pe(e,t){let n=.52,r=-.93,i=q((e*W(n)-t*G(n))/4.6+17.3,(e*G(n)+t*W(n))/4.6-3.1,5369127),a=q((e*W(r)-t*G(r))/2.1-8.7,(e*G(r)+t*W(r))/2.1+11.9,461845907);return .72*i+.36*a}function me(e,t,r){let i=z*4,o=B*4,s=new Float32Array(i*o),c=new Uint8Array(i*o),l=(e,t,n)=>{if(!r)return 0;let i=U(r.width-1,H(0,V(e*r.width/z))),a=U(r.height-1,H(0,V(t*r.height/B)));return r.data[(a*r.width+i)*4+n]/255};for(let n=0;n<o;n++)for(let r=0;r<i;r++){let a=(r+.5)/4,o=(n+.5)/4;if(e(a*2,o*2)<=.22||t(a*2,o*2)!==`shelf`)continue;let u=fe(.08,.62,l(a,o,0)),d=fe(.12,.55,l(a,o,1)),f=fe(.05,.43,pe(a,o)+.34*u+.22*d);s[n*i+r]=f,c[n*i+r]=Math.round(255*f)}let d=new u(c,i,o,h,n);return d.name=`Meadow / grass height field`,d.magFilter=d.minFilter=a,d.needsUpdate=!0,{at:(e,t)=>{let n=U(i-1.001,H(0,e*4-.5)),r=U(o-1.001,H(0,t*4-.5)),a=V(n),c=V(r),l=n-a,u=r-c,d=c*i+a,f=s[d],p=s[d+1],m=s[d+i],h=s[d+i+1];return(f+(p-f)*l)*(1-u)+(m+(h-m)*l)*u},texture:d,dispose:()=>d.dispose()}}function he(){let e=new c(z*4,B*4,{minFilter:a,magFilter:a,depthBuffer:!0,generateMipmaps:!1});e.texture.name=`Meadow / ground albedo under the grass`;let n={value:0},r={value:0},i=new t(0,1,0,-1,1,600);i.up.set(0,0,-1);function s(e){e.uniforms.grassBake=n,e.fragmentShader=`#define GRASS_BAKE
uniform float grassBake;
`+e.fragmentShader.replace(`#include <lights_fragment_begin>`,`
      if(grassBake>.5){ gl_FragColor=vec4(sqrt(clamp(diffuseColor.rgb,0.,1.)),1.); return; }
      #include <lights_fragment_begin>`)}function l(t,a,s){let c=new p(0,0,0).applyMatrix4(s),l=new p(z,0,B).applyMatrix4(s);i.position.set(0,c.y+300,0),i.lookAt(0,c.y,0),i.left=c.x,i.right=l.x,i.top=-c.z,i.bottom=-l.z,i.updateProjectionMatrix(),i.updateMatrixWorld();let u=t.getRenderTarget(),d=t.getClearColor(new o),f=t.getClearAlpha(),m=t.autoClear;t.autoClear=!1,n.value=1,t.setRenderTarget(e),t.setClearColor(0,0),t.clear();for(let e of a)t.render(e,i);n.value=0,t.setRenderTarget(u),t.setClearColor(d,f),t.autoClear=m,r.value=1}function u(t,n){let r=t.getRenderTarget();t.setRenderTarget(e);try{return Promise.all(n.map(e=>t.compileAsync(e,i)))}finally{t.setRenderTarget(r)}}return{texture:e.texture,ready:r,compile:s,render:l,warm:u,dispose:()=>e.dispose()}}var{cols:J,rows:Y}=y,{floor:ge,max:X,min:Z,abs:Q,round:$,cos:_e,sin:ve,PI:ye}=Math,be=2.5,xe={length:.61,spacing:.05,thickness:1.37,fluff:.95,uneven:.8,patches:1,clumpSize:.4,tuft:.35,parting:.6,clumpVary:.2,clumpLean:.2,shells:46,rootShade:0,tipLight:.4,tipWarm:.89,hue:5,saturation:1,brightness:1,jitter:.105,drift:.9,softness:.6,groundShade:.4,glow:.4,windAngle:-21,lean:.4,gust:.52,gustSize:7,gustSpeed:3.2,sheen:.22,flutter:.35,trim:.07,peek:.12,splash:1.2,spill:1.5,flowers:.3,flowerSize:.08,flowerSpacing:.32,flowerClusters:.75,flowerNooks:.75,flowerPatch:2.2,velvet:0,seedheads:0},Se={furShape:{value:new d},furShape2:{value:new d},furColour:{value:new d},furTint:{value:new d},furWind:{value:new d},furWind2:{value:new d},furClump:{value:new d},furClump2:{value:new d},furTrim:{value:new d},furFlower:{value:new d},furFlower2:{value:new d},groundShade:{value:.4},furGlow:{value:.4}},Ce={...xe},we={hidden:!1};function Te(e={}){Object.assign(Ce,e);let t=Ce,n=Se,r=t.windAngle*ye/180;D(t.windAngle),n.furShape.value.set(t.length,t.spacing,t.thickness,t.fluff),n.furShape2.value.set(t.uneven,t.patches,n.furShape2.value.z||t.shells,t.softness),n.furColour.value.set(t.rootShade,t.tipLight,t.tipWarm,t.jitter),n.furTint.value.set(t.hue*ye/180,t.saturation,t.brightness,t.drift),n.furWind.value.set(_e(r),ve(r),t.lean,t.gust),n.furWind2.value.set(t.gustSize,t.gustSpeed,t.sheen,t.flutter),n.furClump.value.set(t.clumpSize,Z(.7,t.tuft),t.parting,t.clumpVary),n.furClump2.value.set(t.clumpLean,0,0,0),n.furTrim.value.set(t.trim,t.peek,t.splash,t.spill),n.furFlower.value.set(t.flowers,t.flowerSize,t.flowerSpacing,0),n.furFlower2.value.set(t.flowerClusters,t.flowerNooks,t.flowerPatch,0),n.groundShade.value=we.hidden?0:t.groundShade,n.furGlow.value=t.glow}Te();var Ee=(e,t,n)=>{let r=Z(1,X(0,(n-e)/(t-e)));return r*r*(3-2*r)};function De(t,i,o=5,c=4){let d=J*4,f=Y*4,m=new Uint8Array(d*f),h=new Float32Array(d*f);for(let e=0;e<f;e++)for(let n=0;n<d;n++){let r=(n+.5)/4,a=(e+.5)/4,o=e*d+n;h[o]=t(r*2,a*2),m[o]=+!!i(r,a)}let g=new Uint8Array(d*f*4),_=(e,t,n,r)=>[(e*_e(n)-t*ve(n))/r,(e*ve(n)+t*_e(n))/r];for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=e*d+t;if(!m[n])continue;let r=0,i=0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=(2-Q(o))*(2-Q(a)),c=t+o,l=e+a;if(i+=s,c<0||l<0||c>=d||l>=f)continue;let u=l*d+c;m[u]&&Q(h[u]-h[n])<.13&&(r+=s)}let a=(t+.5)/4,o=(e+.5)/4,[s,c]=_(a,o,.61,3.9),[l,u]=_(a,o,-1.1,1.7),[p,v]=_(a,o,2.3,8.5),y=.5+.5*(.72*q(s+5.1,c-2.7,3107613)+.38*q(l-9.3,u+4.4,7455653)),b=.5+.6*q(p+1.9,v+7.7,4973267);g[n*4]=$(255*Ee(.6,1,r/i)),g[n*4+1]=$(255*Z(1,X(0,y))),g[n*4+2]=$(255*Z(1,X(0,b))),g[n*4+3]=255}let v=new u(g,d,f,e,n);v.name=`Meadow / fur map`,v.magFilter=v.minFilter=a,v.needsUpdate=!0;let y=new Uint8Array(d*f*4);for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=e*d+t,r=m[n]?h[n]:-1/0,i=0,a=0,o=0,s=0,c=0;for(let l=-2;l<=2;l++)for(let u=-2;u<=2;u++){if(!u&&!l)continue;let p=t+u,g=e+l,_=1/(u*u+l*l),v=g*d+p,y=p>=0&&g>=0&&p<d&&g<f;if(!(m[n]&&y&&h[v]>r+.13)){if(s+=_,m[n]){if(y&&m[v]&&Q(h[v]-r)<.13){o+=_;continue}i+=u*_,a+=l*_}else y&&m[v]&&h[v]>=h[n]-.02&&(i-=u*_,a-=l*_,c=X(c,1-(Q(u)+Q(l)-1)/3))}}let l=Math.hypot(i,a);if(l<1e-6)continue;let u=m[n]?Ee(.97,.5,o/s):c;u<=0||(y[n*4]=$(127.5+127.5*i/l),y[n*4+1]=$(127.5+127.5*a/l),y[n*4+2]=$(255*Z(1,u)),y[n*4+3]=255)}let b=new u(y,d,f,e,n);b.name=`Meadow / fur lip spill`,b.magFilter=b.minFilter=a,b.needsUpdate=!0;let x=new Float32Array(d*f).fill(1e9);for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=e*d+t;if(!m[n])x[n]=0;else for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=t+r,o=e+i;if(a<0||o<0||a>=d||o>=f)continue;let s=o*d+a;if(m[s]&&Q(h[s]-h[n])>=.13){x[n]=0;break}}}let S=Math.SQRT2,C=(e,t,n)=>{x[t]+n<x[e]&&(x[e]=x[t]+n)};for(let e=0;e<f;e++)for(let t=0;t<d;t++){let n=e*d+t;t>0&&C(n,n-1,1),e>0&&(C(n,n-d,1),t>0&&C(n,n-d-1,S),t<d-1&&C(n,n-d+1,S))}for(let e=f-1;e>=0;e--)for(let t=d-1;t>=0;t--){let n=e*d+t;t<d-1&&C(n,n+1,1),e<f-1&&(C(n,n+d,1),t<d-1&&C(n,n+d+1,S),t>0&&C(n,n+d-1,S))}let w=new Uint8Array(d*f*4),T=e=>$(255*Z(1,X(0,e/be)));for(let e=0;e<d*f;e++)w[e*4]=T(x[e]/4),w[e*4+1]=255,w[e*4+3]=255;let E=new u(w,d,f,e,n);E.name=`Meadow / fur nooks`,E.magFilter=E.minFilter=a,E.needsUpdate=!0;function D(e){for(let e=0;e<d*f;e++)w[e*4+1]=255;for(let t=0;t+2<e.length;t+=3){let n=e[t],r=e[t+1],i=e[t+2],a=i+be,o=X(0,ge((n-a)*4)),s=Z(d,Math.ceil((n+a)*4)),c=X(0,ge((r-a)*4)),l=Z(f,Math.ceil((r+a)*4));for(let e=c;e<l;e++)for(let t=o;t<s;t++){let a=(e*d+t)*4+1,o=T(Math.hypot((t+.5)/4-n,(e+.5)/4-r)-i);o<w[a]&&(w[a]=o)}}E.needsUpdate=!0}let ee=Array.from({length:o*c},()=>({pos:[],index:[],seen:new Map})),te=J*2,O=Y*2;for(let e=0;e<O;e++)for(let n=0;n<te;n++){let r=NaN;for(let t=0;t<2&&Number.isNaN(r);t++)for(let i=0;i<2;i++){let a=(e*2+t)*d+n*2+i;if(g[a*4]>0){r=h[a];break}}if(Number.isNaN(r))continue;let i=Z(o-1,ge((n+.5)*o/te)),a=ee[Z(c-1,ge((e+.5)*c/O))*o+i],s=(e,n)=>{let i=e/2,o=n/2,s=t(i*2,o*2),c=[i,(Q(s-r)<.13?s:r)/2+.004,o],l=Math.fround(c[0])+`,`+Math.fround(c[1])+`,`+Math.fround(c[2]),u=a.seen.get(l);return u===void 0&&(u=a.pos.length/3,a.seen.set(l,u),a.pos.push(...c)),u},l=s(n,e),u=s(n+1,e),f=s(n,e+1),p=s(n+1,e+1);a.index.push(l,f,u,u,f,p)}let k=ee.filter(e=>e.index.length).map(e=>{let t=new s;return t.setAttribute(`position`,new r(e.pos,3)),t.setIndex(e.index),t.computeBoundingBox(),t.boundingBox.max.y+=.8,t.boundingBox.expandByVector(new p(.5,0,.5)),t.boundingSphere=t.boundingBox.getBoundingSphere(new l),t.instanceCount=1,t});return{texture:v,spill:b,nooks:E,nearProps:D,chunks:k,dispose:()=>{v.dispose(),b.dispose(),E.dispose();for(let e of k)e.dispose()}}}var Oe=`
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
`,ke=`
  const vec2 furBox=vec2(${v.w}.,${v.d}.);
  vec3 furLiquid(sampler2D field,vec2 rootBlocks,float groundWorld){
    vec2 raw=texture2D(field,rootBlocks*2./furBox).rg;
    if(abs(raw.r-groundWorld)>.31)return vec3(0.);
    return vec3(smoothstep(-.17,-.006,raw.g),max(raw.g,0.),step(-.195,raw.g));
  }
`,Ae=`
  float furNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    float a=furHash(i,11u).x,b=furHash(i+vec2(1.,0.),11u).x;
    float c=furHash(i+vec2(0.,1.),11u).x,d=furHash(i+vec2(1.),11u).x;
    return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }
`,je=`
  vec2 fieldSize=vec2(${J}.,${Y}.);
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
  contactLight=${I(`pad`,`push`)};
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
  vec2 wetX=vec2(.5/${J}.,0.), wetZ=vec2(0.,.5/${Y}.);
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
`,Me=`
  float furBloomNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    float a=furHash(i,13u).x,b=furHash(i+vec2(1.,0.),13u).x;
    float c=furHash(i+vec2(0.,1.),13u).x,d=furHash(i+vec2(1.),13u).x;
    return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }
  float furBloom(vec2 p){
    vec2 uv=p/vec2(${J}.,${Y}.);
    float chance=smoothstep(.32,.68,texture2D(furMap,uv).b);
    vec2 nook=texture2D(furNooks,uv).rg*${be.toFixed(2)};
    float near=1.-smoothstep(.1,1.5,min(nook.x,nook.y));
    // On the islands the sandy trails painted into the turf are edges too.
    if(furPaintMask>.5&&albedoReady>.5){
      vec2 a=.6/vec2(${J}.,${Y}.), b=2.2*a;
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
`;function Ne(e){return`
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
    vec2 ci=floor(cp), toCentre=vec2(0.);
    float d1=8.,d2=8.;
    vec4 clump=vec4(.5);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 id=ci+vec2(i,j);
      vec4 q=furHash(id,5u);
      vec2 o=id+.5+(q.xy-.5)*.8-cp;
      float d=dot(o,o);
      if(d<d1){d2=d1;d1=d;toCentre=o;clump=q;}else if(d<d2)d2=d;
    }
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
    vec2 uvRoot=furRoot/vec2(${J}.,${Y}.);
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
`}var Pe=`
  uniform sampler2D grassAlbedo;
  uniform float albedoReady, furPaintMask;
  float furGreen(vec2 uvRoot){
    if(furPaintMask<.5||albedoReady<.5)return 1.;
    vec3 c=texture2D(grassAlbedo,vec2(uvRoot.x,1.-uvRoot.y)).rgb;
    return smoothstep(.015,.07,c.g-max(c.r,c.b));
  }
`,Fe=`
  uniform float furGlow;
  float furThrough(vec3 n,vec3 toLight,vec3 toEye){
    float back=.5*max(0.,-dot(n,toLight))+pow(max(0.,dot(-toEye,toLight)),4.);
    return furGlow*back*smoothstep(.3,1.,furH);
  }
`,Ie=g.lights_physical_pars_fragment.replace(`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );`,`reflectedLight.directDiffuse += ( irradiance * ( 1.0 - F ) + furThrough( geometryNormal, directLight.direction, geometryViewDir ) * directLight.color ) * diffuseBRDF;`),Le=`
  #include <normal_fragment_begin>
  {
    vec3 side=vec3(furOff.x,0.,furOff.y)*.75*sqrt(max(0.,1.-furD2));
    vec3 n=normalize(vec3(side.x+.55*furBend.x*furH,1.,side.z+.55*furBend.y*furH));
    n=normalize(mix(n,vec3(0.,1.,0.),furShape2.w));
    normal=normalize((viewMatrix*vec4(n,0.)).xyz);
  }
`,Re=new u(new Uint8Array([255,255,255,255]),1,1);Re.needsUpdate=!0;var ze=new u(new Uint8Array([128,128,0,255]),1,1);ze.needsUpdate=!0;function Be(e,t,n=`vec3(.16,.29,.07)`){let r=new f({roughness:.88,metalness:0});return r.alphaToCoverage=!0,r.name=`Meadow / fur`,r.customProgramCacheKey=()=>r.name,r.onBeforeCompile=r=>{if(Object.assign(r.uniforms,Se,{furMap:{value:e},furSpill:{value:t.spill??ze},furNooks:{value:t.nooks??Re},furPaintMask:{value:+!!t.paintMask},pads:{value:t.pads},flood:t.flood,floodTime:t.floodTime,furPool:t.pool,furClock:t.clock,grassAlbedo:{value:t.albedo?.texture??null},albedoReady:t.albedo?.ready??{value:0}}),r.vertexShader=Oe+Pe+de+ke+Ae+`uniform sampler2D pads, uDamp, furSpill; uniform float furClock;
`+r.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=vec3(0.,1.,0.);`).replace(`#include <begin_vertex>`,je),!Ie.includes(`furThrough`))throw Error(`Fur: unexpected direct light chunk`);r.fragmentShader=Oe+Pe+Fe+Me+`uniform sampler2D flood;
`+ke+r.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,Ie).replace(`#include <color_fragment>`,Ne(n)).replace(`#include <normal_fragment_begin>`,Le),R(r,t.damp,J,Y),C(r,!0,!0)},r}function Ve(e,t=Ce.shells){let n=Z(t,X(4,$(t*.4)));return $(n+(t-n)*Ee(.025,.11,e))}export{Be as a,Se as c,de as d,ue as f,I as g,le as h,Ce as i,me as l,se as m,Te as n,Ve as o,R as p,De as r,we as s,xe as t,he as u};