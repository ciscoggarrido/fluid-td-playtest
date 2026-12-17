import{Bn as e,Et as t,Gn as n,Gt as r,H as i,Lr as a,Lt as o,O as s,Or as c,Rr as l,Vr as u,_ as d,_t as f,et as p,ln as m,ur as h}from"./three.core-CEy7EBSR.js";import{n as g,t as _}from"./world-BQ_UR_Jy.js";import{a as v}from"./surface-C9_i2PwL.js";import{r as y,s as b}from"./structure-footprints-c5ISVZC9.js";import{t as x}from"./headquarters-CTFghMrd.js";import{o as S,t as C}from"./surface-CmfQKO5a.js";var{cols:ee,rows:w}=_,{abs:T,ceil:E,floor:D,max:O,min:k,sqrt:te,round:A}=Math,j=4,M=ee*j,ne=w*j,N=M*ne,{smoothstep:re}=t,ie=1.65;function P(e,t){return`(1.+vec3(.144,.102,.018)*${e}.r*(.5+.5*dot(${t},vec2(.78,-.62))))
         *(1.-vec3(.51,.42,.27)*${e}.g)`}function F(){let e=new Uint8Array(N*4),t=new Uint8Array(e.length);for(let t=0;t<e.length;t+=4)e[t+2]=e[t+3]=128;t.set(e);let n=new s(e,M,ne,m);n.name=`Whistlepine / pressure and nap`,n.magFilter=n.minFilter=f,n.needsUpdate=!0;let r=new(N>65535?Uint32Array:Uint16Array)(N),i=new Uint8Array(N),a=0;function o(e){i[e]||(i[e]=1,r[a++]=e)}function c(){let t=new Uint8Array(e.length),n=new(N>65535?Uint32Array:Uint16Array)(N),r=0;function i(){for(;r;){let e=n[--r];t[e*4]=t[e*4+1]=0,o(e)}}function a(e,i,a,s,c,l,u,d,f){if(a<0)return;let p=O(0,D((e-s-u)*j)),m=k(M,E((e+s+u)*j)),h=O(0,D((i-c-u)*j)),g=k(ne,E((i+c+u)*j));for(let _=h;_<g;_++)for(let h=p;h<m;h++){let p=_*M+h,m=p*4;if(L&&T(L((h+.5)/j,(_+.5)/j)-a)>.12)continue;let g=(h+.5)/j-e,v=(_+.5)/j-i,y=T(g)-s+l,b=T(v)-c+l,x=O(y,0),S=O(b,0),C=te(x*x+S*S),ee=k(0,O(y,b))+C-l,w=A(255*d*(1-re(ee,-.045,u)));if(w<1||(t[m]||(n[r++]=p,o(p)),t[m+1]=O(t[m+1],A(f*(1-re(ee,-.23,.29)))),w<=t[m]))continue;t[m]=w;let E=k(1,w/136)*127/O(.01,C);t[m+2]=128+A((g<0?-x:x)*E),t[m+3]=128+A((v<0?-S:S)*E)}}function s(e,i,a,s,c,l,u,d){if(a<0)return;let f=O(0,D((e-s-u)*j)),p=k(M,E((e+s+u)*j)),m=O(0,D((i-c-u)*j)),h=k(ne,E((i+c+u)*j));for(let g=m;g<h;g++)for(let m=f;m<p;m++){let f=g*M+m,p=f*4;if(L&&T(L((m+.5)/j,(g+.5)/j)-a)>.12)continue;let h=(m+.5)/j-e,_=(g+.5)/j-i,v=T(h)-s+l,y=T(_)-c+l,b=O(v,0),x=O(y,0),S=1-re(k(0,O(v,y))+te(b*b+x*x)-l,-.1,u),C=k(255,A(d*S*Math.sqrt(S)));C<1||C<=t[p+1]||(!t[p]&&!t[p+1]&&(n[r++]=f),o(f),t[p+1]=C)}}return{bytes:t,clear:i,stamp:a,shade:s}}let l=c(),u=c(),d=c(),p=c(),h=c(),g=c(),_=[l,u,d,p,h,g],b=new(N>65535?Uint32Array:Uint16Array)(N),S=new Float32Array(N),C=new Uint8Array(e.length),P=0;function F(){let o=!1;for(;a;){let n=r[--a],s=n*4;i[n]=0;let c=0,l=0,u=128,d=128;for(let{bytes:e}of _)l=O(l,e[s+1]),e[s]>c&&(c=e[s],u=e[s+2],d=e[s+3]);(c!==t[s]||u!==t[s+2]||d!==t[s+3]||l!==e[s+1])&&(o=!0,e[s+1]=t[s+1]=l,t[s]=c,t[s+2]=u,t[s+3]=d,c<e[s]?(S[n]||(b[P++]=n),S[n]=ie,C[s]=e[s],C[s+2]=e[s+2],C[s+3]=e[s+3]):(e[s]=c,e[s+2]=u,e[s+3]=d,S[n]&&(S[n]=-1)))}o&&(n.needsUpdate=!0)}function I(r){if(!P||r<=0)return;let i=!1;for(let n=P-1;n>=0;n--){let a=b[n],o=a*4,s=S[a]=O(0,S[a]-r);s||(b[n]=b[--P]);let c=s/ie,l=c*c*(2-c);for(let n=o;n<=o+3;n++)if(n!==o+1){let r=A(t[n]+(C[n]-t[n])*l);e[n]!==r&&(e[n]=r,i=!0)}}i&&(n.needsUpdate=!0)}let L,R=(e,t)=>L?.(k(ee-.001,O(0,e)),k(w-.001,O(0,t)))??0,z=[];function oe(e){z=e,l.clear();for(let{kind:e,at:[t,n]}of z){if(e===`Lake`)continue;let[r,i]=e===`Base`?[x,x]:v(e)??[.75,.75];l.stamp(t,n,R(t,n),r/2,i/2,.2,.53,1,247)}F()}let B=[],V=0,H=!1;function U(e){let t=!1,n=0,r=0;for(let i of e){if(i.motion?.phase===`jump`)continue;if(i.motion&&i.motion.lift>.03){r++;continue}let e=A(i.x*j/2)+A(i.z*j/2)*(M+1);B[n]!==e&&(B[n]=e,t=!0),n++}if(r!==V&&(V=r,H=!0),t||n!==B.length){B.length=n,d.clear();for(let e of B){let t=e%(M+1)/j,n=D(e/(M+1))/j;d.stamp(t,n,R(t,n),.465,.465,.17,.51,1,242)}F()}}let W=NaN;function G(e){let t=0;for(let n of e??[])if(!((n.health??1)<=0)){t=(t*31+n.points.length)%1e9;for(let e of n.points)t=(t*17+A(e.x*8)*3+A(e.z*8)*7)%1e9}if(t!==W){W=t,g.clear();for(let t of e??[]){if((t.health??1)<=0)continue;let e=t.points;for(let t=1;t<e.length;t++){let n=e[t-1],r=e[t],i=n.x/2,a=n.z/2,o=r.x/2,s=r.z/2,c=O(1,E(Math.hypot(o-i,s-a)/.2));for(let e=t===1?0:1;e<=c;e++){let t=e/c,n=i+(o-i)*t,r=a+(s-a)*t;g.stamp(n,r,R(n,r),.2,.2,.2,.42,.9,70)}}}F()}}let K=[],q=0;function J(e,t=1){let n=0,r=t!==q;q=t;let i=e=>{K[n]!==e&&(K[n]=e,r=!0),n++};if(t>0)for(let t of e){if(t.health<=0||t.kind===`belt`||t.motion)continue;let e=y(t.kind,t.rotation);i(t.x),i(t.z),i(e.x),i(e.z)}if(r||n!==K.length){K.length=n,h.clear();for(let e=0;e<n;e+=4){let n=K[e]/2,r=K[e+1]/2,i=K[e+2]/2,a=K[e+3]/2,o=k(i,a);h.shade(n,r,R(n,r),i,a,k(.3,o*.4),.4+.45*o,t*k(215,160+16*o))}F()}}let Y=!1,se=!1,ce={bind(e){L=e,oe(z),I(1/0)},begin:u.clear,prop(e,t,n,r,i){let a=r*.51;u.stamp(e,t,n,a,a,a,k(.51,.28+.16*a),k(1,i/178),0)},end:F,step(e,t,n,r,i=.125+.075*r){Y||=(p.clear(),!0);let a=i;p.stamp(e/2,t/2,n/2,a,a,a,.31+.12*r,.84+.16*r,31+29*r)}};function le(){p.clear(),se=Y=!1,H=V>0,F(),I(1/0)}let X=e=>e>0||H?ce.step:void 0;function Z(e,t=!1){return(e>0||H)&&(Y||se)&&(Y||p.clear(),se=Y,Y=!1,F()),H=!1,I(t?1/0:e),P>0}let ue={texture:n,pins:oe,occupy:U,lines:G,shadeBuildings:J,advance:Z,sole:ce,sampleFeet:X,reset:le};return ae.set(n,J),ue}var ae=new WeakMap;function I(e,t,n=1){e&&ae.get(e)?.(t,n)}var L={cut:.01,fade:6.5,fringe:.51,step:.36},R=class{texture;damp;ink;last=NaN;drying=!1;width;terrain;constructor(t,n,r){this.width=t,this.terrain=r,this.damp=new Float32Array(t*n),this.ink=new Uint8Array(t*n*2),this.texture=new s(this.ink,t,n,e),this.texture.magFilter=this.texture.minFilter=f,this.texture.needsUpdate=!0}update(e,t,n,r){let{damp:i,ink:a,terrain:o,width:s}=this;if(e===this.last)return;let c=e<this.last,l=!c&&Number.isFinite(this.last)?(e-this.last)/L.fade:0;if(this.last=e,c&&(i.fill(0),a.fill(0),this.drying=!1,this.texture.needsUpdate=!0),!t&&!this.drying)return;let u=e=>!!t&&t[e]>=L.cut&&!n?.[e]&&!r?.[e],d=!1;for(let e=0;e<i.length;e++){let c=u(e),f=c?1:Math.max(0,i[e]-l);if(!c&&t&&!n?.[e]&&f<L.fringe){let t=o[e];(e%s>0&&u(e-1)&&Math.abs(o[e-1]-t)<L.step||e%s<s-1&&u(e+1)&&Math.abs(o[e+1]-t)<L.step||u(e-s)&&Math.abs(o[e-s]-t)<L.step||u(e+s)&&Math.abs(o[e+s]-t)<L.step)&&(f=L.fringe)}(n?.[e]||r?.[e])&&(f=0),f>0&&(d=!0),i[e]=f,a[2*e]=Math.round(255*f),a[2*e+1]=c?255:0}this.drying=d,this.texture.needsUpdate=!0}};function z(e,t,n,r,i=`1.`){e.uniforms.uDamp=t,e.fragmentShader=`uniform sampler2D uDamp;
`+e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      vec2 spillUV=here.xz/vec2(${n}.,${r}.);
      vec2 dampMask=texture2D(uDamp,spillUV).rg;
      float wetSoil=smoothstep(.015,.84,dampMask.r)*${i};
      diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.52,.56),wetSoil);
      roughnessFactor=mix(roughnessFactor,.32,wetSoil);
    `)}var oe=`
  uniform sampler2D flood;
  uniform float floodTime;
  const vec2 uBox=vec2(${g.w}.,${g.d}.);
  const vec2 uTexel=1./(uBox*2.);
  #define uField flood
  #define uTime floodTime
  ${C}
  ${S}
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
`,{cols:B,rows:V}=_,{floor:H,max:U,min:W,cos:G,sin:K}=Math;function q(e,t,n){let r=Math.imul(e,668265261)^Math.imul(t,374761393)^n;return r=Math.imul(r^r>>>15,0x85ebca6b),r=Math.imul(r^r>>>13,0xc2b2ae35),((r^r>>>16)>>>0)/0x80000000-1}function J(e,t,n){let r=H(e),i=H(t),a=e-r,o=t-i,s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=q(r,i,n),u=q(r+1,i,n),d=q(r,i+1,n),f=q(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}var Y=(e,t,n)=>{let r=W(1,U(0,(n-e)/(t-e)));return r*r*(3-2*r)};function se(e,t){let n=.52,r=-.93,i=J((e*G(n)-t*K(n))/4.6+17.3,(e*K(n)+t*G(n))/4.6-3.1,5369127),a=J((e*G(r)-t*K(r))/2.1-8.7,(e*K(r)+t*G(r))/2.1+11.9,461845907);return .72*i+.36*a}function ce(e,t,r){let i=B*4,a=V*4,o=new Float32Array(i*a),l=new Uint8Array(i*a),u=(e,t,n)=>{if(!r)return 0;let i=W(r.width-1,U(0,H(e*r.width/B))),a=W(r.height-1,U(0,H(t*r.height/V)));return r.data[(a*r.width+i)*4+n]/255};for(let n=0;n<a;n++)for(let r=0;r<i;r++){let a=(r+.5)/4,s=(n+.5)/4;if(e(a*2,s*2)<=.22||t(a*2,s*2)!==`shelf`)continue;let c=Y(.08,.62,u(a,s,0)),d=Y(.12,.55,u(a,s,1)),f=Y(.05,.43,se(a,s)+.34*c+.22*d);o[n*i+r]=f,l[n*i+r]=Math.round(255*f)}let d=new s(l,i,a,n,c);return d.name=`Meadow / grass height field`,d.magFilter=d.minFilter=f,d.needsUpdate=!0,{at:(e,t)=>{let n=W(i-1.001,U(0,e*4-.5)),r=W(a-1.001,U(0,t*4-.5)),s=H(n),c=H(r),l=n-s,u=r-c,d=c*i+s,f=o[d],p=o[d+1],m=o[d+i],h=o[d+i+1];return(f+(p-f)*l)*(1-u)+(m+(h-m)*l)*u},texture:d,dispose:()=>d.dispose()}}function le(){let e=new u(B*4,V*4,{minFilter:f,magFilter:f,depthBuffer:!0,generateMipmaps:!1});e.texture.name=`Meadow / ground albedo under the grass`;let t={value:0},n={value:0},i=new r(0,1,0,-1,1,600);i.up.set(0,0,-1);function o(e){e.uniforms.grassBake=t,e.fragmentShader=`uniform float grassBake;
`+e.fragmentShader.replace(`#include <lights_fragment_begin>`,`
      if(grassBake>.5){ gl_FragColor=vec4(sqrt(clamp(diffuseColor.rgb,0.,1.)),1.); return; }
      #include <lights_fragment_begin>`)}function s(r,o,s){let c=new a(0,0,0).applyMatrix4(s),l=new a(B,0,V).applyMatrix4(s);i.position.set(0,c.y+300,0),i.lookAt(0,c.y,0),i.left=c.x,i.right=l.x,i.top=-c.z,i.bottom=-l.z,i.updateProjectionMatrix(),i.updateMatrixWorld();let u=r.getRenderTarget(),f=r.getClearColor(new d),p=r.getClearAlpha(),m=r.autoClear;r.autoClear=!1,t.value=1,r.setRenderTarget(e),r.setClearColor(0,0),r.clear();for(let e of o)r.render(e,i);t.value=0,r.setRenderTarget(u),r.setClearColor(f,p),r.autoClear=m,n.value=1}return{texture:e.texture,ready:n,compile:o,render:s,dispose:()=>e.dispose()}}var{cols:X,rows:Z}=_,{floor:ue,max:de,min:Q,abs:fe,round:$,cos:pe,sin:me,PI:he}=Math,ge={length:.61,spacing:.05,thickness:1.37,fluff:.95,uneven:.8,patches:1,clumpSize:.4,tuft:.35,parting:.6,clumpVary:.2,clumpLean:.2,shells:46,rootShade:0,tipLight:.4,tipWarm:.89,hue:5,saturation:1,brightness:1,jitter:.105,drift:.9,softness:.6,groundShade:.4,windAngle:-21,lean:.4,gust:.52,gustSize:7,gustSpeed:3.2,sheen:.22,flutter:.35,trim:.07,peek:.12,velvet:0,seedheads:0},_e={furShape:{value:new l},furShape2:{value:new l},furColour:{value:new l},furTint:{value:new l},furWind:{value:new l},furWind2:{value:new l},furClump:{value:new l},furClump2:{value:new l},furTrim:{value:new l},groundShade:{value:.4}},ve={...ge},ye={hidden:!1};function be(e={}){Object.assign(ve,e);let t=ve,n=_e,r=t.windAngle*he/180;n.furShape.value.set(t.length,t.spacing,t.thickness,t.fluff),n.furShape2.value.set(t.uneven,t.patches,n.furShape2.value.z||t.shells,t.softness),n.furColour.value.set(t.rootShade,t.tipLight,t.tipWarm,t.jitter),n.furTint.value.set(t.hue*he/180,t.saturation,t.brightness,t.drift),n.furWind.value.set(pe(r),me(r),t.lean,t.gust),n.furWind2.value.set(t.gustSize,t.gustSpeed,t.sheen,t.flutter),n.furClump.value.set(t.clumpSize,Q(.7,t.tuft),t.parting,t.clumpVary),n.furClump2.value.set(t.clumpLean,0,0,0),n.furTrim.value.set(t.trim,t.peek,0,0),n.groundShade.value=ye.hidden?0:t.groundShade}be();var xe=(e,t,n)=>{let r=Q(1,de(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Se(e,t,n=5,r=4){let o=X*4,l=Z*4,u=new Uint8Array(o*l),d=new Float32Array(o*l);for(let n=0;n<l;n++)for(let r=0;r<o;r++){let i=(r+.5)/4,a=(n+.5)/4,s=n*o+r;d[s]=e(i*2,a*2),u[s]=+!!t(i,a)}let g=new Uint8Array(o*l*4),_=(e,t,n,r)=>[(e*pe(n)-t*me(n))/r,(e*me(n)+t*pe(n))/r];for(let e=0;e<l;e++)for(let t=0;t<o;t++){let n=e*o+t;if(!u[n])continue;let r=0,i=0;for(let a=-1;a<=1;a++)for(let s=-1;s<=1;s++){let c=(2-fe(s))*(2-fe(a)),f=t+s,p=e+a;if(i+=c,f<0||p<0||f>=o||p>=l)continue;let m=p*o+f;u[m]&&fe(d[m]-d[n])<.13&&(r+=c)}let a=(t+.5)/4,s=(e+.5)/4,[c,f]=_(a,s,.61,3.9),[p,m]=_(a,s,-1.1,1.7),[h,v]=_(a,s,2.3,8.5),y=.5+.5*(.72*J(c+5.1,f-2.7,3107613)+.38*J(p-9.3,m+4.4,7455653)),b=.5+.6*J(h+1.9,v+7.7,4973267);g[n*4]=$(255*xe(.6,1,r/i)),g[n*4+1]=$(255*Q(1,de(0,y))),g[n*4+2]=$(255*Q(1,de(0,b))),g[n*4+3]=255}let v=new s(g,o,l,m,c);v.name=`Meadow / fur map`,v.magFilter=v.minFilter=f,v.needsUpdate=!0;let y=Array.from({length:n*r},()=>[]),b=X*2,x=Z*2;for(let t=0;t<x;t++)for(let i=0;i<b;i++){let a=NaN;for(let e=0;e<2&&Number.isNaN(a);e++)for(let n=0;n<2;n++){let r=(t*2+e)*o+i*2+n;if(g[r*4]>0){a=d[r];break}}if(Number.isNaN(a))continue;let s=(t,n)=>{let r=t/2,i=n/2,o=e(r*2,i*2);return[r,(fe(o-a)<.13?o:a)/2+.004,i]},c=s(i,t),l=s(i+1,t),u=s(i,t+1),f=s(i+1,t+1),p=Q(n-1,ue((i+.5)*n/b));y[Q(r-1,ue((t+.5)*r/x))*n+p].push(...c,...u,...l,...l,...u,...f)}let S=y.filter(e=>e.length).map(e=>{let t=new p;return t.setAttribute(`position`,new i(e,3)),t.computeBoundingBox(),t.boundingBox.max.y+=.8,t.boundingBox.expandByVector(new a(.5,0,.5)),t.boundingSphere=t.boundingBox.getBoundingSphere(new h),t.instanceCount=1,t});return{texture:v,chunks:S,dispose:()=>{v.dispose();for(let e of S)e.dispose()}}}var Ce=`
  uniform vec4 furShape, furShape2, furColour, furTint, furWind, furWind2, furClump, furClump2, furTrim;
  uniform sampler2D furMap, furPool;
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
`,we=`
  const vec2 furBox=vec2(${g.w}.,${g.d}.);
  vec3 furLiquid(sampler2D field,vec2 rootBlocks,float groundWorld){
    vec2 raw=texture2D(field,rootBlocks*2./furBox).rg;
    if(abs(raw.r-groundWorld)>.31)return vec3(0.);
    return vec3(smoothstep(-.17,-.006,raw.g),max(raw.g,0.),step(-.195,raw.g));
  }
`,Te=`
  float furNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    float a=furHash(i,11u).x,b=furHash(i+vec2(1.,0.),11u).x;
    float c=furHash(i+vec2(0.,1.),11u).x,d=furHash(i+vec2(1.),11u).x;
    return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }
`,Ee=`
  vec2 fieldSize=vec2(${X}.,${Z}.);
  vec2 uvRoot=position.xz/fieldSize;
  vec4 fur=texture2D(furMap,uvRoot);
  float shells=max(1.,furShape2.z);
  // Top shell first: instances draw in ID order, so the depth test can skip
  // the lower layers wherever an upper one already covers the pixel.
  float h=(shells-float(gl_InstanceID))/shells;
  // Broad drifts of longer and shorter grass; none off the shelf.
  float len=furShape.x*fur.r*mix(1.,.35+1.3*fur.g,furShape2.y);
  // Feet, crawlers, pipes, foundations and props comb the coat aside.
  vec4 pad=texture2D(pads,uvRoot);
  float pressed=smoothstep(.015,.84,pad.r);
  vec2 push=(pad.ba*255.-128.)/127.;
  contactLight=${P(`pad`,`push`)};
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
  vec2 bend=dir*(furWind.z+furWind.w*gust+sway)+push*pressed*1.3+front.xy*front.z*.9;
  float rise=h*len*(1.-.32*min(1.,dot(bend,bend)));
  vec2 lean=bend*len*h*h;
  vec3 transformed=position+vec3(lean.x,rise,lean.y);
  here=transformed;
  furRoot=position.xz;
  furH=h;
  furLen=len;
  furGust=gust;
  furBend=bend;
  rootY=position.y;
`;function De(e){return`
  vec2 furOff=vec2(0.);
  float furD2=1.;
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
    vec2 uvRoot=furRoot/vec2(${X}.,${Z}.);
    vec4 fur=texture2D(furMap,uvRoot);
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
      float radius=.5*furShape.z*width*mix(1.7,1.,detail)*(.8+.4*q.w)*smoothstep(0.,.6,fur.r)*open;
      vec2 centre=(q.xy-.5)*.36+(fract(q.zw*7.31)-.5)*.5*along*along;
      vec2 o=fract(c)-.5-centre;
      float d=dot(o,o)/max(radius*radius,1e-5);
      if(d<1.&&along>best){best=along;seed=q;furD2=d;furOff=o/max(radius,1e-3);}
    }
    if(best<0.)discard;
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
    diffuseColor.rgb=col*contactLight;
  }
`}var Oe=`
  #include <normal_fragment_begin>
  {
    vec3 side=vec3(furOff.x,0.,furOff.y)*.75*sqrt(max(0.,1.-furD2));
    vec3 n=normalize(vec3(side.x+.55*furBend.x*furH,1.,side.z+.55*furBend.y*furH));
    n=normalize(mix(n,vec3(0.,1.,0.),furShape2.w));
    normal=normalize((viewMatrix*vec4(n,0.)).xyz);
  }
`;function ke(e,t,n=`vec3(.16,.29,.07)`){let r=new o({roughness:.88,metalness:0});return r.name=`Meadow / fur`,r.customProgramCacheKey=()=>r.name,r.onBeforeCompile=r=>{Object.assign(r.uniforms,_e,{furMap:{value:e},pads:{value:t.pads},flood:t.flood,floodTime:t.floodTime,furPool:t.pool,furClock:t.clock,grassAlbedo:{value:t.albedo?.texture??null},albedoReady:t.albedo?.ready??{value:0}}),r.vertexShader=Ce+oe+we+Te+`uniform sampler2D pads, uDamp; uniform float furClock;
`+r.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=vec3(0.,1.,0.);`).replace(`#include <begin_vertex>`,Ee),r.fragmentShader=Ce+`uniform sampler2D flood;
`+we+`uniform sampler2D grassAlbedo; uniform float albedoReady;
`+r.fragmentShader.replace(`#include <color_fragment>`,De(n)).replace(`#include <normal_fragment_begin>`,Oe),z(r,t.damp,X,Z),b(r,!0,!0)},r}function Ae(e,t=ve.shells){let n=Q(t,de(4,$(t*.4)));return $(n+(t-n)*xe(.025,.11,e))}export{ke as a,_e as c,oe as d,R as f,P as g,I as h,ve as i,ce as l,F as m,be as n,Ae as o,z as p,Se as r,ye as s,ge as t,le as u};