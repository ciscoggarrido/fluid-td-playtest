import{Bn as e,Et as t,Gn as n,Gt as r,H as i,Lr as a,Lt as o,O as s,Or as c,Rr as l,Vr as u,_ as d,_t as f,et as p,ln as m,ur as h}from"./three.core-CEy7EBSR.js";import{n as g}from"./three.module-BFX8vMDv.js";import{n as _,t as v}from"./world-BQ_UR_Jy.js";import{a as y}from"./surface-C9_i2PwL.js";import{r as b,s as x}from"./structure-footprints-c5ISVZC9.js";import{t as S}from"./headquarters-CTFghMrd.js";import{o as C,t as w}from"./surface-CWWVykFe.js";import{t as T}from"./wind-BTusD0r-.js";var{cols:E,rows:ee}=v,{abs:D,ceil:O,floor:k,max:A,min:j,sqrt:te,round:M}=Math,N=4,P=E*N,ne=ee*N,F=P*ne,{smoothstep:re}=t,ie=1.65;function ae(e,t){return`(1.+vec3(.144,.102,.018)*${e}.r*(.5+.5*dot(${t},vec2(.78,-.62))))
         *(1.-vec3(.51,.42,.27)*${e}.g)`}function I(){let e=new Uint8Array(F*4),t=new Uint8Array(e.length);for(let t=0;t<e.length;t+=4)e[t+2]=e[t+3]=128;t.set(e);let n=new s(e,P,ne,m);n.name=`Whistlepine / pressure and nap`,n.magFilter=n.minFilter=f,n.needsUpdate=!0;let r=new(F>65535?Uint32Array:Uint16Array)(F),i=new Uint8Array(F),a=0;function o(e){i[e]||(i[e]=1,r[a++]=e)}function c(){let t=new Uint8Array(e.length),n=new(F>65535?Uint32Array:Uint16Array)(F),r=0;function i(){for(;r;){let e=n[--r];t[e*4]=t[e*4+1]=0,o(e)}}function a(e,i,a,s,c,l,u,d,f){if(a<0)return;let p=A(0,k((e-s-u)*N)),m=j(P,O((e+s+u)*N)),h=A(0,k((i-c-u)*N)),g=j(ne,O((i+c+u)*N));for(let _=h;_<g;_++)for(let h=p;h<m;h++){let p=_*P+h,m=p*4;if(I&&D(I((h+.5)/N,(_+.5)/N)-a)>.12)continue;let g=(h+.5)/N-e,v=(_+.5)/N-i,y=D(g)-s+l,b=D(v)-c+l,x=A(y,0),S=A(b,0),C=te(x*x+S*S),w=j(0,A(y,b))+C-l,T=M(255*d*(1-re(w,-.045,u)));if(T<1||(t[m]||(n[r++]=p,o(p)),t[m+1]=A(t[m+1],M(f*(1-re(w,-.23,.29)))),T<=t[m]))continue;t[m]=T;let E=j(1,T/136)*127/A(.01,C);t[m+2]=128+M((g<0?-x:x)*E),t[m+3]=128+M((v<0?-S:S)*E)}}function s(e,i,a,s,c,l,u,d){if(a<0)return;let f=A(0,k((e-s-u)*N)),p=j(P,O((e+s+u)*N)),m=A(0,k((i-c-u)*N)),h=j(ne,O((i+c+u)*N));for(let g=m;g<h;g++)for(let m=f;m<p;m++){let f=g*P+m,p=f*4;if(I&&D(I((m+.5)/N,(g+.5)/N)-a)>.12)continue;let h=(m+.5)/N-e,_=(g+.5)/N-i,v=D(h)-s+l,y=D(_)-c+l,b=A(v,0),x=A(y,0),S=1-re(j(0,A(v,y))+te(b*b+x*x)-l,-.1,u),C=j(255,M(d*S*Math.sqrt(S)));C<1||C<=t[p+1]||(!t[p]&&!t[p+1]&&(n[r++]=f),o(f),t[p+1]=C)}}return{bytes:t,clear:i,stamp:a,shade:s}}let l=c(),u=c(),d=c(),p=c(),h=c(),g=c(),_=[l,u,d,p,h,g],v=new(F>65535?Uint32Array:Uint16Array)(F),x=new Float32Array(F),C=new Uint8Array(e.length),w=0;function T(){let o=!1;for(;a;){let n=r[--a],s=n*4;i[n]=0;let c=0,l=0,u=128,d=128;for(let{bytes:e}of _)l=A(l,e[s+1]),e[s]>c&&(c=e[s],u=e[s+2],d=e[s+3]);(c!==t[s]||u!==t[s+2]||d!==t[s+3]||l!==e[s+1])&&(o=!0,e[s+1]=t[s+1]=l,t[s]=c,t[s+2]=u,t[s+3]=d,c<e[s]?(x[n]||(v[w++]=n),x[n]=ie,C[s]=e[s],C[s+2]=e[s+2],C[s+3]=e[s+3]):(e[s]=c,e[s+2]=u,e[s+3]=d,x[n]&&(x[n]=-1)))}o&&(n.needsUpdate=!0)}function ae(r){if(!w||r<=0)return;let i=!1;for(let n=w-1;n>=0;n--){let a=v[n],o=a*4,s=x[a]=A(0,x[a]-r);s||(v[n]=v[--w]);let c=s/ie,l=c*c*(2-c);for(let n=o;n<=o+3;n++)if(n!==o+1){let r=M(t[n]+(C[n]-t[n])*l);e[n]!==r&&(e[n]=r,i=!0)}}i&&(n.needsUpdate=!0)}let I,se=(e,t)=>I?.(j(E-.001,A(0,e)),j(ee-.001,A(0,t)))??0,L=[];function ce(e){L=e,l.clear();for(let{kind:e,at:[t,n]}of L){if(e===`Lake`)continue;let[r,i]=e===`Base`?[S,S]:y(e)??[.75,.75];l.stamp(t,n,se(t,n),r/2,i/2,.2,.53,1,247)}T()}let R=[],z=0,B=!1;function le(e){let t=!1,n=0,r=0;for(let i of e){if(i.motion?.phase===`jump`)continue;if(i.motion&&i.motion.lift>.03){r++;continue}let e=M(i.x*N/2)+M(i.z*N/2)*(P+1);R[n]!==e&&(R[n]=e,t=!0),n++}if(r!==z&&(z=r,B=!0),t||n!==R.length){R.length=n,d.clear();for(let e of R){let t=e%(P+1)/N,n=k(e/(P+1))/N;d.stamp(t,n,se(t,n),.465,.465,.17,.51,1,242)}T()}}let V=NaN;function H(e){let t=0;for(let n of e??[])if(!((n.health??1)<=0)){t=(t*31+n.points.length)%1e9;for(let e of n.points)t=(t*17+M(e.x*8)*3+M(e.z*8)*7)%1e9}if(t!==V){V=t,g.clear();for(let t of e??[]){if((t.health??1)<=0)continue;let e=t.points;for(let t=1;t<e.length;t++){let n=e[t-1],r=e[t],i=n.x/2,a=n.z/2,o=r.x/2,s=r.z/2,c=A(1,O(Math.hypot(o-i,s-a)/.2));for(let e=t===1?0:1;e<=c;e++){let t=e/c,n=i+(o-i)*t,r=a+(s-a)*t;g.stamp(n,r,se(n,r),.2,.2,.2,.42,.9,70)}}}T()}}let U=[],W=0;function G(e,t=1){let n=0,r=t!==W;W=t;let i=e=>{U[n]!==e&&(U[n]=e,r=!0),n++};if(t>0)for(let t of e){if(t.health<=0||t.kind===`belt`||t.motion)continue;let e=b(t.kind,t.rotation);i(t.x),i(t.z),i(e.x),i(e.z)}if(r||n!==U.length){U.length=n,h.clear();for(let e=0;e<n;e+=4){let n=U[e]/2,r=U[e+1]/2,i=U[e+2]/2,a=U[e+3]/2,o=j(i,a);h.shade(n,r,se(n,r),i,a,j(.3,o*.4),.4+.45*o,t*j(215,160+16*o))}T()}}let K=!1,q=!1,ue={bind(e){I=e,ce(L),ae(1/0)},begin:u.clear,prop(e,t,n,r,i){let a=r*.51;u.stamp(e,t,n,a,a,a,j(.51,.28+.16*a),j(1,i/178),0)},end:T,step(e,t,n,r,i=.125+.075*r){K||=(p.clear(),!0);let a=i;p.stamp(e/2,t/2,n/2,a,a,a,.31+.12*r,.84+.16*r,31+29*r)}};function de(){p.clear(),q=K=!1,B=z>0,T(),ae(1/0)}let fe=e=>e>0||B?ue.step:void 0;function pe(e,t=!1){return(e>0||B)&&(K||q)&&(K||p.clear(),q=K,K=!1,T()),B=!1,ae(t?1/0:e),w>0}let J={texture:n,pins:ce,occupy:le,lines:H,shadeBuildings:G,advance:pe,sole:ue,sampleFeet:fe,reset:de};return oe.set(n,G),J}var oe=new WeakMap;function se(e,t,n=1){e&&oe.get(e)?.(t,n)}var L={cut:.01,fade:6.5,fringe:.51,step:.36},ce=class{texture;damp;ink;last=NaN;drying=!1;width;terrain;wetRow;dampRow;constructor(t,n,r){this.width=t,this.terrain=r,this.damp=new Float32Array(t*n),this.wetRow=new Uint8Array(n),this.dampRow=new Uint8Array(n),this.ink=new Uint8Array(t*n*2),this.texture=new s(this.ink,t,n,e),this.texture.magFilter=this.texture.minFilter=f,this.texture.needsUpdate=!0}update(e,t,n,r){let{damp:i,ink:a,terrain:o,width:s,wetRow:c,dampRow:l}=this;if(e===this.last)return;let u=e<this.last,d=!u&&Number.isFinite(this.last)?(e-this.last)/L.fade:0;if(this.last=e,u&&(i.fill(0),a.fill(0),l.fill(0),this.drying=!1,this.texture.needsUpdate=!0),!t&&!this.drying)return;let f=e=>!!t&&t[e]>=L.cut&&!n?.[e]&&!r?.[e],p=c.length;for(let e=0;e<p;e++){let n=0;if(t){for(let t=e*s,r=t+s;t<r;t++)if(f(t)){n=1;break}}c[e]=n}let m=!1,h=!1;for(let e=0;e<p;e++){if(!l[e]&&!c[e]&&!(e>0&&c[e-1])&&!(e+1<p&&c[e+1]))continue;let u=!1;for(let c=e*s,l=c+s;c<l;c++){let e=f(c),l=e?1:Math.max(0,i[c]-d);if(!e&&t&&!n?.[c]&&l<L.fringe){let e=o[c];(c%s>0&&f(c-1)&&Math.abs(o[c-1]-e)<L.step||c%s<s-1&&f(c+1)&&Math.abs(o[c+1]-e)<L.step||f(c-s)&&Math.abs(o[c-s]-e)<L.step||f(c+s)&&Math.abs(o[c+s]-e)<L.step)&&(l=L.fringe)}(n?.[c]||r?.[c])&&(l=0),l>0&&(u=!0),i[c]=l;let p=Math.round(255*l),m=e?255:0;(a[2*c]!==p||a[2*c+1]!==m)&&(a[2*c]=p,a[2*c+1]=m,h=!0)}l[e]=+!!u,u&&(m=!0)}this.drying=m,h&&(this.texture.needsUpdate=!0)}};function R(e,t,n,r,i=`1.`){e.uniforms.uDamp=t,e.fragmentShader=`uniform sampler2D uDamp;
`+e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      vec2 spillUV=here.xz/vec2(${n}.,${r}.);
      vec2 dampMask=texture2D(uDamp,spillUV).rg;
      float wetSoil=smoothstep(.015,.84,dampMask.r)*${i};
      diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.52,.56),wetSoil);
      roughnessFactor=mix(roughnessFactor,.32,wetSoil);
    `)}var z=`
  uniform sampler2D flood;
  uniform float floodTime;
  const vec2 uBox=vec2(${_.w}.,${_.d}.);
  const vec2 uTexel=1./(uBox*2.);
  #define uField flood
  #define uTime floodTime
  ${w}
  ${C}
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
`,{cols:B,rows:le}=v,{floor:V,max:H,min:U,cos:W,sin:G}=Math;function K(e,t,n){let r=Math.imul(e,668265261)^Math.imul(t,374761393)^n;return r=Math.imul(r^r>>>15,0x85ebca6b),r=Math.imul(r^r>>>13,0xc2b2ae35),((r^r>>>16)>>>0)/0x80000000-1}function q(e,t,n){let r=V(e),i=V(t),a=e-r,o=t-i,s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=K(r,i,n),u=K(r+1,i,n),d=K(r,i+1,n),f=K(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}var ue=(e,t,n)=>{let r=U(1,H(0,(n-e)/(t-e)));return r*r*(3-2*r)};function de(e,t){let n=.52,r=-.93,i=q((e*W(n)-t*G(n))/4.6+17.3,(e*G(n)+t*W(n))/4.6-3.1,5369127),a=q((e*W(r)-t*G(r))/2.1-8.7,(e*G(r)+t*W(r))/2.1+11.9,461845907);return .72*i+.36*a}function fe(e,t,r){let i=B*4,a=le*4,o=new Float32Array(i*a),l=new Uint8Array(i*a),u=(e,t,n)=>{if(!r)return 0;let i=U(r.width-1,H(0,V(e*r.width/B))),a=U(r.height-1,H(0,V(t*r.height/le)));return r.data[(a*r.width+i)*4+n]/255};for(let n=0;n<a;n++)for(let r=0;r<i;r++){let a=(r+.5)/4,s=(n+.5)/4;if(e(a*2,s*2)<=.22||t(a*2,s*2)!==`shelf`)continue;let c=ue(.08,.62,u(a,s,0)),d=ue(.12,.55,u(a,s,1)),f=ue(.05,.43,de(a,s)+.34*c+.22*d);o[n*i+r]=f,l[n*i+r]=Math.round(255*f)}let d=new s(l,i,a,n,c);return d.name=`Meadow / grass height field`,d.magFilter=d.minFilter=f,d.needsUpdate=!0,{at:(e,t)=>{let n=U(i-1.001,H(0,e*4-.5)),r=U(a-1.001,H(0,t*4-.5)),s=V(n),c=V(r),l=n-s,u=r-c,d=c*i+s,f=o[d],p=o[d+1],m=o[d+i],h=o[d+i+1];return(f+(p-f)*l)*(1-u)+(m+(h-m)*l)*u},texture:d,dispose:()=>d.dispose()}}function pe(){let e=new u(B*4,le*4,{minFilter:f,magFilter:f,depthBuffer:!0,generateMipmaps:!1});e.texture.name=`Meadow / ground albedo under the grass`;let t={value:0},n={value:0},i=new r(0,1,0,-1,1,600);i.up.set(0,0,-1);function o(e){e.uniforms.grassBake=t,e.fragmentShader=`#define GRASS_BAKE
uniform float grassBake;
`+e.fragmentShader.replace(`#include <lights_fragment_begin>`,`
      if(grassBake>.5){ gl_FragColor=vec4(sqrt(clamp(diffuseColor.rgb,0.,1.)),1.); return; }
      #include <lights_fragment_begin>`)}function s(r,o,s){let c=new a(0,0,0).applyMatrix4(s),l=new a(B,0,le).applyMatrix4(s);i.position.set(0,c.y+300,0),i.lookAt(0,c.y,0),i.left=c.x,i.right=l.x,i.top=-c.z,i.bottom=-l.z,i.updateProjectionMatrix(),i.updateMatrixWorld();let u=r.getRenderTarget(),f=r.getClearColor(new d),p=r.getClearAlpha(),m=r.autoClear;r.autoClear=!1,t.value=1,r.setRenderTarget(e),r.setClearColor(0,0),r.clear();for(let e of o)r.render(e,i);t.value=0,r.setRenderTarget(u),r.setClearColor(f,p),r.autoClear=m,n.value=1}return{texture:e.texture,ready:n,compile:o,render:s,dispose:()=>e.dispose()}}var{cols:J,rows:Y}=v,{floor:me,max:X,min:Z,abs:Q,round:$,cos:he,sin:ge,PI:_e}=Math,ve=2.5,ye={length:.61,spacing:.05,thickness:1.37,fluff:.95,uneven:.8,patches:1,clumpSize:.4,tuft:.35,parting:.6,clumpVary:.2,clumpLean:.2,shells:46,rootShade:0,tipLight:.4,tipWarm:.89,hue:5,saturation:1,brightness:1,jitter:.105,drift:.9,softness:.6,groundShade:.4,glow:.4,windAngle:-21,lean:.4,gust:.52,gustSize:7,gustSpeed:3.2,sheen:.22,flutter:.35,trim:.07,peek:.12,splash:1.2,spill:1.5,flowers:.3,flowerSize:.08,flowerSpacing:.32,flowerClusters:.75,flowerNooks:.75,flowerPatch:2.2,velvet:0,seedheads:0},be={furShape:{value:new l},furShape2:{value:new l},furColour:{value:new l},furTint:{value:new l},furWind:{value:new l},furWind2:{value:new l},furClump:{value:new l},furClump2:{value:new l},furTrim:{value:new l},furFlower:{value:new l},furFlower2:{value:new l},groundShade:{value:.4},furGlow:{value:.4}},xe={...ye},Se={hidden:!1};function Ce(e={}){Object.assign(xe,e);let t=xe,n=be,r=t.windAngle*_e/180;T(t.windAngle),n.furShape.value.set(t.length,t.spacing,t.thickness,t.fluff),n.furShape2.value.set(t.uneven,t.patches,n.furShape2.value.z||t.shells,t.softness),n.furColour.value.set(t.rootShade,t.tipLight,t.tipWarm,t.jitter),n.furTint.value.set(t.hue*_e/180,t.saturation,t.brightness,t.drift),n.furWind.value.set(he(r),ge(r),t.lean,t.gust),n.furWind2.value.set(t.gustSize,t.gustSpeed,t.sheen,t.flutter),n.furClump.value.set(t.clumpSize,Z(.7,t.tuft),t.parting,t.clumpVary),n.furClump2.value.set(t.clumpLean,0,0,0),n.furTrim.value.set(t.trim,t.peek,t.splash,t.spill),n.furFlower.value.set(t.flowers,t.flowerSize,t.flowerSpacing,0),n.furFlower2.value.set(t.flowerClusters,t.flowerNooks,t.flowerPatch,0),n.groundShade.value=Se.hidden?0:t.groundShade,n.furGlow.value=t.glow}Ce();var we=(e,t,n)=>{let r=Z(1,X(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Te(e,t,n=5,r=4){let o=J*4,l=Y*4,u=new Uint8Array(o*l),d=new Float32Array(o*l);for(let n=0;n<l;n++)for(let r=0;r<o;r++){let i=(r+.5)/4,a=(n+.5)/4,s=n*o+r;d[s]=e(i*2,a*2),u[s]=+!!t(i,a)}let g=new Uint8Array(o*l*4),_=(e,t,n,r)=>[(e*he(n)-t*ge(n))/r,(e*ge(n)+t*he(n))/r];for(let e=0;e<l;e++)for(let t=0;t<o;t++){let n=e*o+t;if(!u[n])continue;let r=0,i=0;for(let a=-1;a<=1;a++)for(let s=-1;s<=1;s++){let c=(2-Q(s))*(2-Q(a)),f=t+s,p=e+a;if(i+=c,f<0||p<0||f>=o||p>=l)continue;let m=p*o+f;u[m]&&Q(d[m]-d[n])<.13&&(r+=c)}let a=(t+.5)/4,s=(e+.5)/4,[c,f]=_(a,s,.61,3.9),[p,m]=_(a,s,-1.1,1.7),[h,v]=_(a,s,2.3,8.5),y=.5+.5*(.72*q(c+5.1,f-2.7,3107613)+.38*q(p-9.3,m+4.4,7455653)),b=.5+.6*q(h+1.9,v+7.7,4973267);g[n*4]=$(255*we(.6,1,r/i)),g[n*4+1]=$(255*Z(1,X(0,y))),g[n*4+2]=$(255*Z(1,X(0,b))),g[n*4+3]=255}let v=new s(g,o,l,m,c);v.name=`Meadow / fur map`,v.magFilter=v.minFilter=f,v.needsUpdate=!0;let y=new Uint8Array(o*l*4);for(let e=0;e<l;e++)for(let t=0;t<o;t++){let n=e*o+t,r=u[n]?d[n]:-1/0,i=0,a=0,s=0,c=0,f=0;for(let p=-2;p<=2;p++)for(let m=-2;m<=2;m++){if(!m&&!p)continue;let h=t+m,g=e+p,_=1/(m*m+p*p),v=g*o+h,y=h>=0&&g>=0&&h<o&&g<l;if(!(u[n]&&y&&d[v]>r+.13)){if(c+=_,u[n]){if(y&&u[v]&&Q(d[v]-r)<.13){s+=_;continue}i+=m*_,a+=p*_}else y&&u[v]&&d[v]>=d[n]-.02&&(i-=m*_,a-=p*_,f=X(f,1-(Q(m)+Q(p)-1)/3))}}let p=Math.hypot(i,a);if(p<1e-6)continue;let m=u[n]?we(.97,.5,s/c):f;m<=0||(y[n*4]=$(127.5+127.5*i/p),y[n*4+1]=$(127.5+127.5*a/p),y[n*4+2]=$(255*Z(1,m)),y[n*4+3]=255)}let b=new s(y,o,l,m,c);b.name=`Meadow / fur lip spill`,b.magFilter=b.minFilter=f,b.needsUpdate=!0;let x=new Float32Array(o*l).fill(1e9);for(let e=0;e<l;e++)for(let t=0;t<o;t++){let n=e*o+t;if(!u[n])x[n]=0;else for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=t+r,s=e+i;if(a<0||s<0||a>=o||s>=l)continue;let c=s*o+a;if(u[c]&&Q(d[c]-d[n])>=.13){x[n]=0;break}}}let S=Math.SQRT2,C=(e,t,n)=>{x[t]+n<x[e]&&(x[e]=x[t]+n)};for(let e=0;e<l;e++)for(let t=0;t<o;t++){let n=e*o+t;t>0&&C(n,n-1,1),e>0&&(C(n,n-o,1),t>0&&C(n,n-o-1,S),t<o-1&&C(n,n-o+1,S))}for(let e=l-1;e>=0;e--)for(let t=o-1;t>=0;t--){let n=e*o+t;t<o-1&&C(n,n+1,1),e<l-1&&(C(n,n+o,1),t<o-1&&C(n,n+o+1,S),t>0&&C(n,n+o-1,S))}let w=new Uint8Array(o*l*4),T=e=>$(255*Z(1,X(0,e/ve)));for(let e=0;e<o*l;e++)w[e*4]=T(x[e]/4),w[e*4+1]=255,w[e*4+3]=255;let E=new s(w,o,l,m,c);E.name=`Meadow / fur nooks`,E.magFilter=E.minFilter=f,E.needsUpdate=!0;function ee(e){for(let e=0;e<o*l;e++)w[e*4+1]=255;for(let t=0;t+2<e.length;t+=3){let n=e[t],r=e[t+1],i=e[t+2],a=i+ve,s=X(0,me((n-a)*4)),c=Z(o,Math.ceil((n+a)*4)),u=X(0,me((r-a)*4)),d=Z(l,Math.ceil((r+a)*4));for(let e=u;e<d;e++)for(let t=s;t<c;t++){let a=(e*o+t)*4+1,s=T(Math.hypot((t+.5)/4-n,(e+.5)/4-r)-i);s<w[a]&&(w[a]=s)}}E.needsUpdate=!0}let D=Array.from({length:n*r},()=>({pos:[],index:[],seen:new Map})),O=J*2,k=Y*2;for(let t=0;t<k;t++)for(let i=0;i<O;i++){let a=NaN;for(let e=0;e<2&&Number.isNaN(a);e++)for(let n=0;n<2;n++){let r=(t*2+e)*o+i*2+n;if(g[r*4]>0){a=d[r];break}}if(Number.isNaN(a))continue;let s=Z(n-1,me((i+.5)*n/O)),c=D[Z(r-1,me((t+.5)*r/k))*n+s],l=(t,n)=>{let r=t/2,i=n/2,o=e(r*2,i*2),s=[r,(Q(o-a)<.13?o:a)/2+.004,i],l=Math.fround(s[0])+`,`+Math.fround(s[1])+`,`+Math.fround(s[2]),u=c.seen.get(l);return u===void 0&&(u=c.pos.length/3,c.seen.set(l,u),c.pos.push(...s)),u},u=l(i,t),f=l(i+1,t),p=l(i,t+1),m=l(i+1,t+1);c.index.push(u,p,f,f,p,m)}let A=D.filter(e=>e.index.length).map(e=>{let t=new p;return t.setAttribute(`position`,new i(e.pos,3)),t.setIndex(e.index),t.computeBoundingBox(),t.boundingBox.max.y+=.8,t.boundingBox.expandByVector(new a(.5,0,.5)),t.boundingSphere=t.boundingBox.getBoundingSphere(new h),t.instanceCount=1,t});return{texture:v,spill:b,nooks:E,nearProps:ee,chunks:A,dispose:()=>{v.dispose(),b.dispose(),E.dispose();for(let e of A)e.dispose()}}}var Ee=`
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
`,De=`
  const vec2 furBox=vec2(${_.w}.,${_.d}.);
  vec3 furLiquid(sampler2D field,vec2 rootBlocks,float groundWorld){
    vec2 raw=texture2D(field,rootBlocks*2./furBox).rg;
    if(abs(raw.r-groundWorld)>.31)return vec3(0.);
    return vec3(smoothstep(-.17,-.006,raw.g),max(raw.g,0.),step(-.195,raw.g));
  }
`,Oe=`
  float furNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    float a=furHash(i,11u).x,b=furHash(i+vec2(1.,0.),11u).x;
    float c=furHash(i+vec2(0.,1.),11u).x,d=furHash(i+vec2(1.),11u).x;
    return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }
`,ke=`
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
  contactLight=${ae(`pad`,`push`)};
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
`,Ae=`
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
    vec2 nook=texture2D(furNooks,uv).rg*${ve.toFixed(2)};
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
`,Ie=new s(new Uint8Array([255,255,255,255]),1,1);Ie.needsUpdate=!0;var Le=new s(new Uint8Array([128,128,0,255]),1,1);Le.needsUpdate=!0;function Re(e,t,n=`vec3(.16,.29,.07)`){let r=new o({roughness:.88,metalness:0});return r.alphaToCoverage=!0,r.name=`Meadow / fur`,r.customProgramCacheKey=()=>r.name,r.onBeforeCompile=r=>{if(Object.assign(r.uniforms,be,{furMap:{value:e},furSpill:{value:t.spill??Le},furNooks:{value:t.nooks??Ie},furPaintMask:{value:+!!t.paintMask},pads:{value:t.pads},flood:t.flood,floodTime:t.floodTime,furPool:t.pool,furClock:t.clock,grassAlbedo:{value:t.albedo?.texture??null},albedoReady:t.albedo?.ready??{value:0}}),r.vertexShader=Ee+Me+z+De+Oe+`uniform sampler2D pads, uDamp, furSpill; uniform float furClock;
`+r.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=vec3(0.,1.,0.);`).replace(`#include <begin_vertex>`,ke),!Pe.includes(`furThrough`))throw Error(`Fur: unexpected direct light chunk`);r.fragmentShader=Ee+Me+Ne+Ae+`uniform sampler2D flood;
`+De+r.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,Pe).replace(`#include <color_fragment>`,je(n)).replace(`#include <normal_fragment_begin>`,Fe),R(r,t.damp,J,Y),x(r,!0,!0)},r}function ze(e,t=xe.shells){let n=Z(t,X(4,$(t*.4)));return $(n+(t-n)*we(.025,.11,e))}export{Re as a,be as c,z as d,ce as f,ae as g,se as h,xe as i,fe as l,I as m,Ce as n,ze as o,R as p,Te as r,Se as s,ye as t,pe as u};