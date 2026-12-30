//# allFunctionsCalledOnLoad
import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{t}from"./art-pass-BnT88r0_.js";import{a as n,d as r,i,l as a,r as o,t as s}from"./goo-look-BdFvHigt.js";import{n as c}from"./three.module-Ba7bXTEe.js";import{a as l,c as u,i as d,n as f,o as p,r as m,s as h,t as g}from"./part-texture-DLaOCVhQ.js";import{$r as _,A as v,Dt as y,Ht as b,Ja as x,Rn as S,U as C,V as w,Yt as T,an as E,ar as D,ft as O,in as ee,ir as te,mt as ne,no as k,pr as A,ro as re,tr as j}from"./three.core-DYovrwfO.js";import{l as ie,n as ae,o as oe,s as se,u as ce}from"./snapshot-memory-C-z4-5hV.js";import{r as M}from"./polish-CSwFPsBQ.js";import{i as le,n as ue}from"./detail-FA1W4rBr.js";import{t as de}from"./blight-BYv2yEu-.js";import{n as fe,t as pe}from"./water-ink-QiVVVxMf.js";var me=`
#ifndef GOO_EMBER
#define GOO_EMBER
  vec3 gooEmber(float h){
    vec3 c=${r?`vec3(.21,.008,.034)`:`vec3(.21,.012,.004)`}*smoothstep(.0,.20,h);
    c=mix(c,${r?`vec3(.63,.038,.040)`:`vec3(.62,.045,.003)`},smoothstep(.15,.38,h));
    c=mix(c,vec3(1.10,.25,.004),smoothstep(.34,.60,h));
    c=mix(c,vec3(1.40,.62,.016),smoothstep(.57,.80,h));
    return mix(c,vec3(1.52,1.03,.015),smoothstep(.79,.97,h));
  }
  // The same for the eyes of creatures, whose heat runs from .24 to 1.10.
  vec3 gooEmberColor(float heat){return gooEmber(.22+.78*clamp((heat-.24)/.86,0.,1.));}
#endif
`,he=me+`
  float gooPane(vec3 r,vec3 axis,float from,float soft){
    float d=dot(r,axis),w=max(soft,1.6*fwidth(d));
    return smoothstep(from+.5*(soft-w),from+.5*(soft+w),d);
  }
  // A long lamp at a height of the sky: a thin line along every crest that turns under it.
  float gooLamp(vec3 r,float at,float wide){
    float w=fwidth(r.y),broad=wide+.5*w,d=abs(r.y-at);
    return (1.-smoothstep(broad,broad+.018+w,d))*min(1.,1.6*wide/broad);
  }
  // lines 1: with the thin lamps. 0: only the soft sheen, for wide low shapes, where a thin line closes into a hollow ring.
  vec3 gooSheen(vec3 n,vec3 v,float lines){
    vec3 r=reflect(-v,n);
    float edge=1.-clamp(dot(n,v),0.,1.),side=dot(r.xz/max(length(r.xz),1e-3),vec2(-.80,.60));
    float lamp=smoothstep(.05,.75,side);
    return vec3(.031,.041,.076)*gooPane(r,vec3(-.560,.822,-.100),.30,.62)
      +vec3(.040,.054,.092)*gooPane(r,vec3(-.620,.740,.260),.80,.18)
      +vec3(.27,.335,.49)*lines*lamp*gooLamp(r,.80,.018)+vec3(.075,.095,.150)*lamp*(1.-smoothstep(.02,.17,abs(r.y-.80)))
      +vec3(.050,.066,.112)*lines*lamp*gooLamp(r,.60,.030)
      +vec3(.050,.074,.150)*gooPane(r,vec3(.743,.502,-.442),.86,.12)
      +vec3(.055,.068,.115)*edge*edge*edge*smoothstep(-.35,.6,n.y);
  }
  vec3 gooWet(vec3 n,vec3 v){return gooSheen(n,v,1.);}
  // How hot something still is at a power of 0 to 1.
  float gooHeat(float h,float power){return min(1.,h*1.03*power*power/(power*power+.014));}
  // A gleam on something hot is warm.
  vec3 gooWarm(vec3 gloss,float hot){return mix(gloss,vec3(1.30,.86,.46)*dot(gloss,vec3(.33)),hot);}
  // Folds that run down a body like wax: p is where on it, deep how much they turn the normal.
  vec3 gooFolds(vec3 n,vec3 p,float deep){
    float a=dot(p,vec3(2.1,.32,1.35))+1.5*sin(dot(p,vec3(-.62,.55,.83))),b=dot(p,vec3(-1.25,.42,2.3))+1.3*sin(dot(p,vec3(.71,.48,.44))+1.7);
    vec3 g=(cos(a)-.45*cos(2.*a+.6))*vec3(1.,.1,.62)+(cos(b)-.4*cos(2.*b))*vec3(-.5,.12,.95);
    return normalize(n-deep*(g-n*dot(g,n)));
  }
`,ge=`
  {vec3 lit=max(vec3(0.),outgoingLight-totalEmissiveRadiance);float l=max(lit.r,max(lit.g,lit.b));outgoingLight=totalEmissiveRadiance+lit/(1.+1.7*l*l/(.12+l));}`,_e=(e=`0.`)=>`
  {vec3 own=max(vec3(0.),outgoingLight-totalEmissiveRadiance);outgoingLight+=(dot(own,vec3(.30,.50,.20))*vec3(.80,.86,1.62)-own)*(1.-${e});}`,ve=r&&t(`gloom`),ye=[`lights_physical_fragment`,`lights_fragment_begin`,`lights_fragment_maps`,`lights_fragment_end`],be=e=>ye.reduce((e,t)=>e.replace(`#include <${t}>`,``),e),xe=(e,t)=>`
  vec3 viewDir=normalize(vViewPosition),n=normal,worldN=transpose(mat3(viewMatrix))*n;
  float dense=smoothstep(${e},${t},vDepth),facing=clamp(dot(n,viewDir),0.,1.),tilt=length(worldN.xz);
  // The sky, looked up once, as a wet film gives it back.
  float film=.04+.96*pow(1.-facing,5.),sky=.5;
  #ifdef USE_ENVMAP
    sky=dot(getIBLRadiance(viewDir,n,.1),vec3(.25,.62,.13));
  #endif
  sky*=film*(2.-film);
  vec3 refl=vec3(.75,.82,1.05)*sky*(.43-.17*dense)/(1.+sky*(.67+1.9*dense));
  // Red: hot tips. Green: a dent. Blue: a strike.
  vec3 wake=texture2D(uResponse,vBoxPos.xz/uBox).rgb;
  // Where the skin breaks faster than a pixel can show it takes no gleam.
  float whole=1.-smoothstep(.10,.42,length(fwidth(worldN)));
  vec3 shine=vec3(.09,.12,.21)*(1.-facing)*(1.-facing)*(1.-.45*dense)
    +vec3(.035,.045,.080)*(1.-smoothstep(0.,.12,abs(tilt-.25)))*(.5+.5*worldN.z)
    +gooWet(worldN,transpose(mat3(viewMatrix))*viewDir)*smoothstep(.05,.24,tilt)*whole*vLevel*vLevel*smoothstep(0.,.05,vDepth)*(.75-.3*dense)
    +vec3(.024,.042,.078)*wake.g;
  shine*=(.30+.70*whole)*(.25+.75*vLevel);refl*=.55+.45*whole;
  // One thick round lip on every bank: a calm light along its shoulder, dark where it turns under.
  float lip=smoothstep(.05,.30,vBank.z)*(1.-wake.g)*vLevel,shoulder=${ve?`(vBank.z-.34)/.195`:`(vBank.z-.36)/.17`};
  shine=mix(shine,${ve?`vec3(.155,.172,.222)*exp(-shoulder*shoulder)*(.76-.24*dot(vBank.xy,vec2(.75,.66)))`:`vec3(.175,.200,.285)*exp(-shoulder*shoulder)*(.62-.38*dot(vBank.xy,vec2(.75,.66)))`},.90*lip);refl*=1.-.8*lip;
  vec3 cool=gooNavy(refl+.8*shine)+1.8*gooSatin(worldN)*smoothstep(.02,.16,vDepth)*whole*vLevel*(1.-.85*lip);
  // A step of the ground doesn't show in the pool, nor does its level ground as a pale patch.
  cool*=1.-.90*max((1.-vLevel)*smoothstep(.10,.30,vDepth)*smoothstep(.62,.88,worldN.y),dense*smoothstep(.93,.998,worldN.y));
  // Over a cliff it falls in folds.
  float steep=1.-smoothstep(.34,.66,worldN.y),run=dot(vBoxPos.xz,vec2(.83,.56));
  if(steep>0.)cool+=steep*(1.-vLevel)*smoothstep(0.,.06,vDepth)*pow(.5+.5*sin(run*1.9+2.3*sin(run*.61)),6.)*vec3(.028,.036,.063);
  vec3 body=vec3(.0110,.0130,.0240);
  if(dense>0.)body=mix(body,gooPool(vBoxPos.xz),dense);
${ve?`  // Same calm shoulder and seated toe as the full material; no extra lookups or pass.
  // A small isolated bead can be all bank: the old narrow shoulder was sampled only at its black toe.
  // High dry-neighbour count with balanced directions identifies its enclosed cap, not an ordinary long coast.
  float compact=smoothstep(.48,.82,vBank.z)*(1.-smoothstep(.28,.78,length(vBank.xy)))*(1.-smoothstep(.34,.62,vDepth));
  float quiet=1.-smoothstep(.02,.24,max(max(wake.r,wake.g),wake.b));
  compact*=quiet*whole*vLevel*vLevel;
  // The card catches the upper-left half of the roll, not a closed ring of light.
  float slant=smoothstep(-.08,.72,dot(vBank.xy+.5*worldN.xz,vec2(-.76,.65)));
  float toe=1.-.55*lip*smoothstep(.64,.92,vBank.z);
  body*=toe;cool*=toe;
  // A broad, one-sided skylight catches its rolled cap. No luminous outline, no change to depth or movement.
  float wetCap=smoothstep(.018,.075,vDepth)*(1.-smoothstep(.32,.54,vDepth));
  float card=smoothstep(.12,.82,dot(worldN,normalize(vec3(-.58,.65,.49))))*(.40+.60*smoothstep(.045,.32,tilt));
  float wetPatch=max(compact,.30*lip*quiet*whole*vLevel*vLevel);
  cool+=vec3(.092,.105,.126)*wetPatch*wetCap*card*(.12+.88*slant);
  // Keep the large flat resting skin, cliffs, flow, struck skin and fire as before.
  cool*=1.-.22*dense*(1.-smoothstep(.06,.30,tilt))*(1.-lip)*(1.-wake.g);
`:``}  float struck=wake.b*wake.b;
  vec3 glow=vec3(.176,.046,.002)*wake.r*wake.r*(.06+1.05*smoothstep(.08,.35,tilt)*(.3+.7*max(0.,-n.x)))+vec3(.012,.68,.94)*struck*(.57+3.1*struck*struck);
  ${n}outgoingLight=(body+cool)*(.50+.50*sunlit)+glow;
  #include <opaque_fragment>
`;function Se(e,t){e.uniforms.uEnvMin={value:t.min},e.uniforms.uEnvMax={value:t.max},e.uniforms.uEnvCentre={value:t.centre};let n=c.envmap_physical_pars_fragment.replace(`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );`,`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
     {
       vec3 rmax = ( uEnvMax - vEnvWorld ) / reflectVec;
       vec3 rmin = ( uEnvMin - vEnvWorld ) / reflectVec;
       vec3 rf = max( rmax, rmin );
       float fa = min( min( rf.x, rf.y ), rf.z );
       reflectVec = normalize( vEnvWorld + reflectVec * fa - uEnvCentre );
     }`);e.fragmentShader=`uniform vec3 uEnvMin; uniform vec3 uEnvMax; uniform vec3 uEnvCentre; varying vec3 vEnvWorld;
`+e.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,n)}var Ce=10,we=class{seen;across;down;side;low;high;hit;planes=new Float64Array(24);whole=!0;constructor(e,t,n,r){let i=h(e,t),a=this.across=Math.ceil(e/8);this.down=i/a,this.side=8*n,this.seen=new Uint8Array(i).fill(1),this.hit=new Uint8Array(i),this.low=new Float32Array(i).fill(1/0),this.high=new Float32Array(i).fill(-1/0);for(let n=0;n<i;n++){let i=n%a*8,o=Math.floor(n/a)*8;for(let a=Math.max(0,o-1),s=Math.min(t-1,o+8);a<=s;a++)for(let t=a*e+Math.max(0,i-1),o=a*e+Math.min(e-1,i+8);t<=o;t++)this.low[n]=Math.min(this.low[n],r[t]-1),this.high[n]=Math.max(this.high[n],r[t]+Ce)}}look(e){let{seen:t,hit:n,planes:r,low:i,high:a,across:o,down:s,side:c}=this,l=!e===this.whole;if(this.whole=!e,e)for(let t=0;t<6;t++){let{normal:{x:n,y:i,z:a},constant:o}=e.planes[t],s=4*t;l&&=r[s]===n&&r[s+1]===i&&r[s+2]===a&&r[s+3]===o,r[s]=n,r[s+1]=i,r[s+2]=a,r[s+3]=o}if(l)return!1;if(!e)return t.fill(1),!0;n.fill(1);for(let e=0;e<24;e+=4){let t=r[e],l=r[e+1],u=r[e+2],d=r[e+3],f=l>0?a:i;for(let e=0,r=0;e<s;e++){let i=u*c*(u>0?e+1:e)+d+(t>0?t*c:0);for(let e=0;e<o;e++,r++)i+t*c*e+l*f[r]<0&&(n[r]=0)}}t.fill(0);for(let e=0,r=0;e<s;e++)for(let i=0;i<o;i++,r++){if(!n[r])continue;let a=Math.max(0,i-1),c=Math.min(o,i+2);for(let n=Math.max(0,e-1),r=Math.min(s-1,e+1);n<=r;n++)for(let e=a;e<c;e++)t[n*o+e]=1}return!0}},Te=13932,Ee=1.5,De=e=>e>0&&e<32768;function Oe(e){let t=e+1,n=new Float32Array(3*t*t),r=new Uint16Array(6*e*e),i=Math.min(8,e);for(let e=0,r=0;e<t;e++)for(let i=0;i<t;i++)n[r++]=i,n[r++]=0,n[r++]=e;let a=0;for(let n=0;n<e;n+=i)for(let o=0;o<e;o++)for(let s=n;s<Math.min(e,n+i);s++){let e=o*t+s,n=e+t;r[a++]=e,r[a++]=n,r[a++]=e+1,r[a++]=n,r[a++]=n+1,r[a++]=e+1}let o=new E;return o.setAttribute(`position`,new v(n,3)),o.setIndex(new v(r,1)),o.setAttribute(`normal`,new v(new Int8Array(n.length).map((e,t)=>t%3==1?127:0),3,!0)),o.instanceCount=0,o}var ke=`
  attribute vec4 aTile;
  uniform vec2 uTile;
  #define tileDeep (aTile.z>.5)
  #define tileCalm (aTile.w>.5)
  vec2 tileAt(){return min((aTile.xy*uTile.x+position.xz)*uTile.y,uBox);}
`,Ae=class{size;shapes=new Map;shape;w;d;spacing;across;texels;marks;reach;looksFar;holds;deep;shows;n=0;stale=!0;view;seeing=!1;bounds;planes=new b;matrix=new te;list;constructor(e,t,n,r,i,a,o,s){let c=h(e,t);this.w=e,this.d=t,this.spacing=n,this.across=Math.ceil(e/8),this.texels=i,this.marks=s,this.reach=Math.ceil(1.5+o/n),this.looksFar=2+Ee/n>8,this.holds=new Uint8Array(4*c),this.deep=new Uint8Array(c),this.shows=new Int32Array(c),this.list=new ee(new Float32Array(4*c),4).setUsage(y),this.view=new we(e,t,n,r),this.size={value:{x:0,y:0}},this.detail(a)}detail(e){let t=Math.max(1,Math.round(8*e)),n=this.shapes.get(t);return n||this.shapes.set(t,n=Oe(t)),this.shape&&(n.instanceCount=this.shape.instanceCount),this.shape=n.setAttribute(`aTile`,this.list),Object.assign(this.size.value,{x:t,y:8*this.spacing/t}),n}changed(e){let{w:t,d:n,across:r,texels:i,holds:a,deep:o}=this;for(let s=0;s<o.length;s++){if(e&&!e[s])continue;let c=s%r*8,l=(s-s%r)/r*8,u=Math.min(t,c+8),d=Math.min(n,l+8),f=8,p=0,m=8,h=0,g=65535;for(let e=l;e<d;e++)for(let n=c,r=4*(e*t+c)+1;n<u;n++,r+=4){let t=i[r];De(t)?(t<g&&(g=t),n-c<f&&(f=n-c),n-c>=p&&(p=n-c+1),e-l<m&&(m=e-l),h=e-l+1):g=0}let _=4*s,v=+(g>=Te);(a[_]!==f||a[_+1]!==p||a[_+2]!==m||a[_+3]!==h)&&(a[_]=f,a[_+1]=p,a[_+2]=m,a[_+3]=h,this.stale=!0),o[s]=v}}find(){let{across:e,holds:t,shows:n,reach:r}=this,i=n.length/e,a=8-r,o=0;for(let s=0,c=0;s<i;s++)for(let l=0;l<e;l++,c++){let u=t[4*c+1]>0;for(let n=s?-1:0;!u&&n<=1&&s+n<i;n++)for(let i=l?-1:0;i<=1&&l+i<e;i++){let o=4*(c+n*e+i);if(t[o+1]&&(i<0?t[o+1]>a:i===0||t[o]<r)&&(n<0?t[o+3]>a:n===0||t[o+2]<r)){u=!0;break}}u&&(n[o++]=c)}this.n=o,this.stale=!1}sampled(){let{across:e,view:{hit:t}}=this,n=t.length/e,r=Math.ceil(16/(this.spacing*8)),i=e,a=0,o=n,s=0;for(let r=0,c=0;r<n;r++)for(let n=0;n<e;n++,c++)t[c]&&(i=Math.min(i,n),a=Math.max(a,n+1),o=Math.min(o,r),s=r+1);if(s)return{left:i-r,right:a+r,top:o-r,bottom:s+r}}aim(e,t){let{across:n,view:r,marks:i,deep:a,shows:o}=this,s=a.length/n;this.stale&&this.find(),e&&(this.matrix.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),t&&this.matrix.multiply(t),r.look(this.planes.setFromProjectionMatrix(this.matrix,e.coordinateSystem,e.reversedDepth))&&(this.bounds=this.sampled())),this.seeing=!!e;let c=this.list.array,{hit:l}=r,u=0,d=!1;for(let t=0;t<this.n;t++){let r=o[t];if(e&&!l[r])continue;let f=r%n,p=(r-f)/n,m=this.looksFar?0:a[r],h=1;for(let e=Math.max(0,p-1);e<=Math.min(s-1,p+1);e++)for(let t=e*n+Math.max(0,f-1),r=e*n+Math.min(n-1,f+1);t<=r;t++)m&=a[t],i?.[t]&&(h=0);let g=4*u++;(c[g]!==f||c[g+1]!==p||c[g+2]!==m||c[g+3]!==h)&&(c[g]=f,c[g+1]=p,c[g+2]=m,c[g+3]=h,d=!0)}return d&&(this.list.clearUpdateRanges(),this.list.addUpdateRange(0,4*u),this.list.needsUpdate=!0),this.shape.instanceCount=u,e&&this.bounds}settle(){this.seeing||this.aim()}},je=e=>e+8+Me,Me=512,N=new Uint16Array(512),P=new Uint8Array(512);for(let e=0;e<256;e++){let t=e-127;t<-27?(N[e]=0,N[e|256]=32768,P[e]=P[e|256]=24):t<-14?(N[e]=1024>>-t-14,N[e|256]=1024>>-t-14|32768,P[e]=P[e|256]=-t-1):t<=15?(N[e]=t+15<<10,N[e|256]=t+15<<10|32768,P[e]=P[e|256]=13):t<128?(N[e]=31744,N[e|256]=64512,P[e]=P[e|256]=24):(N[e]=31744,N[e|256]=64512,P[e]=P[e|256]=13)}var Ne=new Uint32Array(2048),F=new Uint32Array(64),Pe=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,Ne[e]=t|n}for(let e=1024;e<2048;++e)Ne[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)F[e]=e<<23;F[31]=0x47800000,F[32]=0x80000000;for(let e=33;e<63;++e)F[e]=0x80000000+(e-32<<23);F[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(Pe[e]=1024);var Fe=new Float32Array(1),Ie=new Uint32Array(Fe.buffer);function I(e){Fe[0]=Math.max(-65504,Math.min(65504,e));let t=Ie[0],n=t>>23&511;return N[n]+((t&8388607)>>P[n])}function Le(e){let t=e>>10;return Ie[0]=Ne[Pe[t]+(e&1023)]+F[t],Fe[0]}function Re(e,t){if((e&0x7fffffff)>0x477fe000)return I(t);let n=e>>23&511;return N[n]+((e&8388607)>>P[n])}var ze=class{changed;across;known;sent;now;w;d;fast;constructor(e,t,n,r,i=null){let{sent:a,changed:o,known:s}=r??{sent:new Uint8Array(e.byteLength),changed:new Uint8Array(h(t,n)),known:new Uint8Array(h(t,n))};this.now=e,this.w=t,this.d=n,this.across=Math.ceil(t/8),this.sent=a,this.changed=o,this.known=s,this.fast=i}forget(){this.known.fill(0)}sift(){if(this.fast)return this.fast();let{changed:e,known:t,across:n,w:r,d:i}=this,a=e=>new Int32Array(e.buffer,e.byteOffset,e.byteLength/4),o=a(this.now),s=a(this.sent),c=o.length/i,l=8*c/r;for(let r=0;r<e.length;r++){if(!e[r])continue;let a=r%n,u=(r-a)/n*8,d=u*c+a*l,f=Math.min(i,u+8)*c,p=Math.min(l,c-a*l),m=t[r]===1;for(let e=d;m&&e<f;e+=c)for(let t=e;t<e+p;t++)if(o[t]!==s[t]){m=!1;break}if(m)e[r]=0;else{for(let e=d;e<f;e+=c)for(let t=e;t<e+p;t++)s[t]=o[t];t[r]=1}}}},Be=e({CODE:()=>He,FROM:()=>Ve,SHARED_AT:()=>56}),Ve=`855803dcc3dd14593a9dfffbd86bf84a1272dadc31747d43ba5c0cddf23df258`,He=`AGFzbQEAAAABHwJgEX9/fH9/f39/f39/f39/f39/AGAGf398f39/AX8CEgEDZW52Bm1lbW9yeQIBAYCABAMDAgABBAUBcAEBAQYNAn8BQYAoC38AQYAoCwchAwdzdXJmYWNlAAAFZnJvbnQAAQtfX2hlYXBfYmFzZQMBCosZAosSDQF7FX8EfQF8A3sBfgF7AX8CewF/AnsBfwV7AkAgAUEBSA0AIAL9FCERQQAhEkEAIARrIRMDQCAAIBJBAnRqIhQoAgAiFSAEbSEWAkAgFEEEaigCACIXIBVMDQAgBiAWQQN1IAVsaiEYIBVBA3QhGSAXIBVrIRogFUECdCEUIBMgFmwhGyAMIRwgECEWIAchHSAIIR4gCSEfIAohICALISEgDSEiIA4hIyAPISQDQAJAIBpBA0oNACAVIBdODQIgHSAUaiElICIgFGohJiAeIBRqIR0gIyAUaiEiIB8gFGohHyAkIBRqISMgICAUaiEeICEgFGohIEEAIRQDQCAWIBlqIhoqAgAhJyAaQQRqKgIAISgCQAJAICUgFGoiGioCACIpICYgFGoqAgAiKlwNACAdIBRqKgIAICIgFGoqAgBcDQAgHyAUaioCACAjIBRqKgIAXA0AIB4gFGoqAgAgJ1wNACAgIBRqKgIAIChbDQELAkACQCADRQ0AIBogKjgCACAdIBRqICIgFGoqAgA4AgAgHyAUaiAjIBRqKgIAOAIAIB4gFGogJzgCACAgIBRqICg4AgAMAQsgGiAquyApuyIroSACoiAroLY4AgAgHSAUaiIhICIgFGoqAgC7ICEqAgC7IiuhIAKiICugtjgCACAfIBRqIiEgIyAUaioCALsgISoCALsiK6EgAqIgK6C2OAIAIB4gFGoiISAnuyAhKgIAuyIroSACoiAroLY4AgAgICAUaiIhICi7ICEqAgC7IiuhIAKiICugtiIoOAIACyAa/QkCACAdIBRqKgIA/SABIB4gFGoqAgD9IAIgKP0gAyIs/eABIi39DADgf0cA4H9HAOB/RwDgf0f9tgEiLv0MAACASwAAgEsAAIBLAACAS/3mAf34ASAuQQ39rQH9DABA/v8AQP7/AED+/wBA/v/9rgEgLf0MAACAOAAAgDgAAIA4AACAOP06/VIgLEEQ/a0B/QwAgAAAAIAAAACAAAAAgAAA/U79UCIsICz9hgH9HQAiLyAcIBlqIhopAwBRDQAgGiAvNwAAIBggGyAVakEDdWpBAToAAAsgGUEIaiEZIBRBBGohFCAVQQFqIhUgF0gNAAwDCwsCQCAeIBRqIib9AAAAIjAgIyAUav0AAAAiLv1BIB0gFGoiMf0AAAAiMiAiIBRq/QAAACIz/UH9TiAfIBRqIjT9AAAAIjUgJCAUav0AAAAiNv1B/U4gICAUaiI3/QAAACI4IBYgGWoiJf0AAAAiLCAlQRBq/QAAACIt/Q0AAQIDCAkKCxAREhMYGRobIjn9Qf1OICEgFGoiJf0AAAAiOiAsIC39DQQFBgcMDQ4PFBUWFxwdHh8iLf1B/U4iLP2jAQ0AAkAgAw0AIBEgLf1fIDr9XyI7/fEB/fIBIDv98AH9XiARIC0gLf0NCAkKCwwNDg8ICQoLDA0OD/1fIDogOv0NCAkKCwwNDg8ICQoLDA0OD/1fIi398QH98gEgLf3wAf1e/Q0AAQIDBAUGBxAREhMUFRYXIS0gESA5/V8gOP1fIjv98QH98gEgO/3wAf1eIBEgOSA5/Q0ICQoLDA0ODwgJCgsMDQ4P/V8gOCA4/Q0ICQoLDA0ODwgJCgsMDQ4P/V8iOf3xAf3yASA5/fAB/V79DQABAgMEBQYHEBESExQVFhchOSARIDb9XyA1/V8iO/3xAf3yASA7/fAB/V4gESA2IDb9DQgJCgsMDQ4PCAkKCwwNDg/9XyA1IDX9DQgJCgsMDQ4PCAkKCwwNDg/9XyI2/fEB/fIBIDb98AH9Xv0NAAECAwQFBgcQERITFBUWFyE2IBEgLv1fIDD9XyI7/fEB/fIBIDv98AH9XiARIC4gLv0NCAkKCwwNDg8ICQoLDA0OD/1fIDAgMP0NCAkKCwwNDg8ICQoLDA0OD/1fIi798QH98gEgLv3wAf1e/Q0AAQIDBAUGBxAREhMUFRYXIS4gESAz/V8gMv1fIjv98QH98gEgO/3wAf1eIBEgMyAz/Q0ICQoLDA0ODwgJCgsMDQ4P/V8gMiAy/Q0ICQoLDA0ODwgJCgsMDQ4P/V8iM/3xAf3yASAz/fAB/V79DQABAgMEBQYHEBESExQVFhchMwsgMSAyIDMgLP1SIjP9CwAAICYgMCAuICz9UiIw/QsAACA0IDUgNiAs/VL9CwAAIDcgOCA5ICz9UiIy/QsAACAlIDogLSAs/VIiNf0LAAAgHCAZaiIl/QAAACI4IDNBEP2tAf0MAIAAAACAAAAAgAAAAIAAACI6/U4gMP0MAAAAgAAAAIAAAACAAAAAgCI7/U79UCAz/Qz///9/////f////3////9/Ii39TiI8/QwA4H9HAOB/RwDgf0cA4H9HIi79tgEiNv0MAACASwAAgEsAAIBLAACASyIz/eYB/fgBIDZBDf2tAf0MAED+/wBA/v8AQP7/AED+/yI2/a4BIDz9DAAAgDgAAIA4AACAOAAAgDgiOf06/VL9UCAwIC39TiIwIC79tgEiPCAz/eYB/fgBIDxBDf2tASA2/a4BIDAgOf06/VJBEP2rAf1QIjAgMkEQ/a0BIDr9TiA1IDv9Tv1QIDIgLf1OIjIgLv22ASI6IDP95gH9+AEgOkEN/a0BIDb9rgEgMiA5/Tr9Uv1QIDUgLf1OIi0gLv22ASIuIDP95gH9+AEgLkEN/a0BIDb9rgEgLSA5/Tr9UkEQ/asB/VAiLf0NAAECAxAREhMEBQYHFBUWFyAsICz9DQABAgMAAQIDBAUGBwQFBgf9UiIzIDj9USAlQRBqIib9AAAAIi4gMCAt/Q0ICQoLGBkaGwwNDg8cHR4fICwgLP0NCAkKCwgJCgsMDQ4PDA0OD/1SIiwgLv1R/VD9U0UNACAlIDP9CwAAICYgLP0LAAAgGCAbIBVqIiVBA2pBA3VqQQE6AAAgGCAlQQN1akEBOgAACyAcQSBqIRwgFkEgaiEWIBpBfGohGiAdQRBqIR0gHkEQaiEeIB9BEGohHyAgQRBqISAgIUEQaiEhICJBEGohIiAjQRBqISMgJEEQaiEkIBVBBGoiFSAXSA0ACwsgEkECaiISIAFIDQALCwv7BgYBfwF7BX8DewF/AXwCQAJAIAFBAU4NAEEAIQYMAQsgAv0UIQdBACEGQQAhCANAAkAgACAIQQJ0aiIJKAIAIgpBBGogCUEEaigCACILSg0AIAMgCkECdGohDANAAkAgBCAKIglq/VwAACINIAz9AAAAIg79UP1TRQ0AIA39iQH9qQH9+wEhDQJAAkAgAkQAAAAAAADwP2INACAN/V8hDyANIA39DQgJCgsMDQ4PCAkKCwwNDg/9XyENDAELIAcgDf1fIA79XyIP/fEB/fIBIA/98AEhDyAHIA0gDf0NCAkKCwwNDg8ICQoLDA0OD/1fIA4gDv0NCAkKCwwNDg8ICQoLDA0OD/1fIg398QH98gEgDf3wASENCyAMIA/9XiAN/V79DQABAgMEBQYHEBESExQVFhf9CwAAIA39DAAAAAAAAOA/AAAAAAAA4D8iDv1M/cQBQQJ0IRACQCAPIA79TP3EASIKQQFxRQ0AIAUgBkECdGogCTYCACAGQQFqIQYLIBAgCnIhEAJAIApBAnFFDQAgBSAGQQJ0aiAJQQFqNgIAIAZBAWohBgsCQCAQQQRxRQ0AIAUgBkECdGogCUECajYCACAGQQFqIQYLIBBBCHFFDQAgBSAGQQJ0aiAJQQNqNgIAIAZBAWohBgsgDEEQaiEMIAlBBGohCiAJQQhqIAtMDQALCwJAIAsgCkwNAAJAIAJEAAAAAAAA8D9hDQAgAyAKQQJ0aiEJA0AgCSAEIApqLQAAuCAJKgIAuyIRoSACoiARoCIRtjgCAAJAIBFEAAAAAAAA4D9mRQ0AIAUgBkECdGogCjYCACAGQQFqIQYLIAlBBGohCSALIApBAWoiCkcNAAwCCwsgCkEBaiEJAkAgCyAKa0EBcUUNACADIApBAnRqIAQgCmotAAAiDLM4AgACQCAMRQ0AIAUgBkECdGogCjYCACAGQQFqIQYLIAkhCgsgCyAJRg0AIApBAWohCUEAIAtrIQsgAyAKQQJ0aiEMA0AgDCAJQX9qIhAgBGotAAAiCrM4AgACQCAKRQ0AIAUgBkECdGogEDYCACAGQQFqIQYLIAxBBGogBCAJai0AACIKszgCAAJAIApFDQAgBSAGQQJ0aiAJNgIAIAZBAWohBgsgDEEIaiEMIAsgCUECaiIJakEBRw0ACwsgCEECaiIIIAFIDQALCyAGCw==`,Ue=e({CODE:()=>Ge,FROM:()=>We,SHARED_AT:()=>44}),We=`c5108b914eecce8f3d1455cedfddb53c333293a1ab16f17463d14cbf860347a0`,Ge=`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`,Ke=e({CODE:()=>Je,FROM:()=>qe,SHARED_AT:()=>37}),qe=`4ee39be739c6f097ab15beacea3fcbb52093b2c1988edff77bb72f0f6d33fe0e`,Je=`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`,Ye=65536,Xe=.42,Ze=.46,Qe=.36,$e=3,et=e=>{try{let t=[Be,Ue,Ke].map(({CODE:t,SHARED_AT:n})=>{let r=Uint8Array.from(atob(t),e=>e.charCodeAt(0));return e&&(r[n]=3),r});return t.every(e=>WebAssembly.validate(e))?t.map(e=>new WebAssembly.Module(e)):null}catch{return null}},tt=new Map,nt=e=>(tt.has(e)||tt.set(e,et(e)),tt.get(e)),rt=class{base;signed;depth;velX;velZ;data;lip;toBase;toSigned;toDepth;toVel;toLip;runs;edge;texels;marks;feet;sent;touched;snapshots=[];bench;to;w;d;across;loops=null;bits;constructor(e,t,n=!0){this.w=e,this.d=t,this.across=Math.ceil(e/8);let r=e*t,i=[[Float64Array,768],[Float32Array,r],[Float32Array,r],[Float32Array,r],[Float32Array,r],[Float32Array,r],[Uint16Array,4*r],[Float32Array,r],[Float32Array,r],[Float32Array,r],[Float32Array,r],[Float32Array,2*r],[Uint8Array,r],[Uint8Array,4*r],[Uint8Array,h(e,t)],[Int32Array,p(e,t)],[Int32Array,r],[Uint8Array,h(e,t)],[Uint8Array,4*r],[Uint8Array,h(e,t)],[Uint8Array,h(e,t)]],a=i.length,o=ce(),s=n?nt(o):null;if(s&&o){i.push([Float32Array,r],[Int32Array,2*t],[Float32Array,r],[Uint8Array,r],[Float32Array,r],[Int32Array,p(e,t)],[Float64Array,je(e)]);for(let n=0;n<$e;n++)i.push([Float32Array,r],[Float32Array,r],[Float32Array,r],[Float32Array,r],[Int32Array,2*t],[Uint8Array,h(e,t)],[Uint8Array,r],[Int32Array,r],[Float32Array,2*r],[Int32Array,2*t])}let c=([e,t])=>e.BYTES_PER_ELEMENT*t+15&-16,l=null,u=null,d=0;if(s){let e=Math.ceil((Ye+i.reduce((e,t)=>e+c(t),0))/Ye),t=l=new WebAssembly.Memory({initial:e,maximum:e,shared:o}),n=s.map(e=>new WebAssembly.Instance(e,{env:{memory:t}}).exports);d=Math.max(...n.map(e=>e.__heap_base.value))+15&-16,this.loops=Object.assign({},...n),u=l.buffer}let f=i.map(e=>{let[t,n]=e,r=new t(u??new ArrayBuffer(t.BYTES_PER_ELEMENT*n),u?d:0,n);return d+=c(e),r});[this.feet,this.base,this.signed,this.depth,this.velX,this.velZ,this.data,this.lip,this.toBase,this.toSigned,this.toDepth,this.toVel,this.toLip,this.texels,this.marks,this.runs,this.edge]=f,this.to={base:this.toBase,signed:this.toSigned,depth:this.toDepth,vel:this.toVel,lip:this.toLip};let{loops:m,across:g,texels:_}=this,[v,y,b,x]=f.slice(a-4);if(this.touched=v,this.sent=new ze(_,e,t,{sent:y,changed:b,known:x},m&&(()=>m.sift(b.byteOffset,x.byteOffset,_.byteOffset,y.byteOffset,4*e,t,g,32))),l&&o){let[e,t,n,r,i,o,s,...c]=f.slice(a);this.bench={memory:l,input:{field:e,held:t},terrain:n,shelves:r,scratch:i,runs:o,own:s},this.snapshots=Array.from({length:$e},(e,t)=>{let[n,r,i,a,o,s,l,u,d,f]=c.slice(10*t);return{depth:n,base:r,signed:i,height:a,rows:o,near:s,lip:l,deep:u,deepCount:0,wet:!1,dry:!1,flow:{field:d,held:f}}})}let S=e=>new Int32Array(e.buffer,e.byteOffset,e.length);this.bits={base:S(this.base),signed:S(this.signed),velX:S(this.velX),velZ:S(this.velZ)}}get fast(){return!!this.loops}aim({base:e,signed:t,depth:n,lip:r},i){let a=e=>!!this.loops&&e?.buffer===this.base.buffer,o=!a(e),s=!a(i),{toBase:c,toSigned:l,toDepth:u,toVel:d,toLip:f}=this;return this.to={...o?{base:c,signed:l,depth:u,lip:f}:{base:e,signed:t,depth:n,lip:r},vel:s?d:i},{fields:o,flow:s}}flatten(){this.lip.fill(0),this.toLip.fill(0),this.to.lip=this.toLip}surface(e,t,n){let{runs:r,base:i,signed:a,depth:o,velX:s,velZ:c,data:l,touched:u,to:{base:d,signed:f,depth:p,vel:m},loops:h}=this;if(h){h.surface(r.byteOffset,e,t,+n,this.w,this.across,u.byteOffset,i.byteOffset,a.byteOffset,o.byteOffset,s.byteOffset,c.byteOffset,l.byteOffset,d.byteOffset,f.byteOffset,p.byteOffset,m.byteOffset);return}let g=Re,{base:_,signed:v,velX:y,velZ:b}=this.bits;for(let h=0;h<e;h+=2)for(let e=r[h],x=r[h+1];e<x;e++){let r=m[2*e],h=m[2*e+1];if(i[e]===d[e]&&a[e]===f[e]&&o[e]===p[e]&&s[e]===r&&c[e]===h)continue;n?(i[e]=d[e],a[e]=f[e],o[e]=p[e],s[e]=r,c[e]=h):(i[e]+=(d[e]-i[e])*t,a[e]+=(f[e]-a[e])*t,o[e]+=(p[e]-o[e])*t,s[e]+=(r-s[e])*t,c[e]+=(h-c[e])*t);let x=g(_[e],i[e]),S=g(v[e],a[e]),C=g(y[e],s[e]),w=g(b[e],c[e]),T=4*e;if(l[T]===x&&l[T+1]===S&&l[T+2]===C&&l[T+3]===w)continue;l[T]=x,l[T+1]=S,l[T+2]=C,l[T+3]=w;let E=Math.floor(e/this.w);u[Math.floor(E/8)*this.across+Math.floor((e-E*this.w)/8)]=1}}front(e,t){let{runs:n,lip:r,to:{lip:i},edge:a,loops:o}=this;if(o)return o.front(n.byteOffset,e,t,r.byteOffset,i.byteOffset,a.byteOffset);let s=0;for(let o=0;o<e;o+=2)for(let e=n[o],c=n[o+1];e<c;e++)(r[e]=t===1?i[e]:r[e]+(i[e]-r[e])*t)>=.5&&(a[s++]=e);return s}wipe(){let{texels:e,marks:t,runs:n,w:r,d:i,across:a,loops:o}=this;if(o)o.wipe(e.byteOffset,t.byteOffset,r,i,a);else for(let a=0,o=l(t,r,i,n);a<o;a+=2)e.fill(0,4*n[a],4*n[a+1])}edges(e){let{texels:t,marks:n,edge:r,lip:i,w:a,across:o,loops:s}=this;if(s)return s.edges(r.byteOffset,e,i.byteOffset,t.byteOffset,n.byteOffset,a,o);for(let s=0;s<e;s++){let e=r[s],c=Math.floor(e/a);t[4*e+3]=Math.round(i[e]),n[Math.floor(c/8)*o+Math.floor((e-c*a)/8)]=1}}press(e){let{texels:t,marks:n,feet:r,w:i,d:a,across:o,loops:s}=this;if(s)return s.press(t.byteOffset,n.byteOffset,i,a,o,r.byteOffset,e);for(let s=0;s<e*12;s+=12){let e=r[s],c=r[s+1],l=r[s+2],u=r[s+3],d=r[s+4],f=Math.max(0,Math.ceil(e-l)),p=Math.min(i-1,Math.floor(e+l)),m=Math.max(0,Math.ceil(c-l)),h=Math.min(a-1,Math.floor(c+l));for(let e=m>>3;e<=h>>3;e++)for(let t=f>>3;t<=p>>3;t++)n[e*o+t]=1;for(let n=m;n<=h;n++)for(let r=f;r<=p;r++){let a=((r-e)**2+(n-c)**2)/(l*l);if(a>=1)continue;let o=4*(n*i+r),s=(1-a)**2;t[o]=Math.max(t[o],255*u*s*s),t[o+3]=Math.max(t[o+3],88*d*s)}r[s+8]=it(t,i,r[s+5],r[s+6],r[s+7])}}};function it(e,t,n,r,i){let a=0;for(let o=0;o<2;o++)for(let s=0;s<2;s++){let c=(n+o*t+s)*4;a+=(e[c+1]*Ze-e[c+2]*Xe+e[c+3]*Qe)*(s?r:1-r)*(o?i:1-i)}return a/255}function at(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}var L=at,R={drop:.68,step:.36,wet:.028,full:.23,reach:2.24,neck:.22},ot=.32;function st(e,t){let n=[],r=(t,r)=>{e[t]>e[r]+.35&&n.push(t,r),e[r]>e[t]+.35&&n.push(r,t)};for(let n=0;n<e.length;n++)n%t&&r(n,n-1),n>=t&&r(n,n-t);return new Int32Array(n)}function ct(e,t,n,r,i,a,o){for(let s=0;s<e.length;s+=2){let c=e[s],l=e[s+1];if(a[c]<=.004||a[l]<=.004||o[c]<=0||o[l]<=0)continue;let u=r[c]+o[c]-r[l]-o[l],d=.82*L(Math.min(a[c],a[l]),.004,.045);if(i[l]=Math.max(i[l],r[l]+u*d),u<R.drop)continue;let f=(l-c===1||c-l===1?Math.floor(c/t):c%t)*n,p=L(Math.sin(f*2.7+.9*Math.sin(f*1.35))+.34*Math.cos(f*4.83),-.32,1.08);if(!p)continue;let m=R.reach*p;for(let e=1;e*n<m;e++){let s=l+e*(l-c);if(s<0||s>=r.length||Math.abs(s%t-l%t)>e||a[s]<R.wet||o[s]<=0||r[s]-r[l]>R.step)break;let u=d*(1-L(e*n/m,R.neck,1))*L(a[s],R.wet,R.full),f=r[c]+o[c]-r[s]-o[s];i[s]=Math.max(i[s],r[s]+f*u)}}}var lt=e=>Math.max(1,Math.round(1.5/e));function ut(e,t,n,r,i,a,o,s,c,l=c.length){let u=0,d=lt(n);for(let n=0;n<l;n+=2)for(let l=c[n],f=c[n+1];l<f;l++){let n=a[l];if(n>.32&&i[l]>.32&&(s[u++]=l),n<=-.1||n>=.77)continue;let c=l%e,f=r[l],p=i[l],m=c>=d&&Math.abs(r[l-d]-f)<.2?i[l-d]:p,h=c+d<e&&Math.abs(r[l+d]-f)<.2?i[l+d]:p,g=l>=e*d&&Math.abs(r[l-e*d]-f)<.2?i[l-e*d]:p,_=l<e*(t-d)&&Math.abs(r[l+e*d]-f)<.2?i[l+e*d]:p,v=L(Math.max(m,h,g,_)-Math.max(0,n),.04,.33)*(1-L(n,.29,.77));v<.004||(o[l]=Math.round(255*v))}return u}var dt=.62,z=j.smoothstep,ft={depth:ot,dent:.19,lip:.096,footprint:2.1,minimum:.73},B={from:.36,to:.6,step:.2,calm:.6},pt=M?.34:.15,V={radius:1.38,depth:.39,rise:.075,release:.32,lip:.21},mt=class{texture;field;surge={value:new k};w;d;spacing;waves=[];contacts=[];ledges;terrain;depth;ease;edgeCount=0;marks;parts;deep;deepCount=0;dirty=!1;lastDirty=!1;constructor(e,t,n){this.w=e,this.d=t,this.spacing=n,this.ease=new rt(e,t),this.field=this.ease.texels,this.texture=new O(this.field,e,t,_,x),this.texture.magFilter=this.texture.minFilter=S,this.texture.needsUpdate=!0,this.parts=new g(this.texture,this.ease.sent),this.marks=this.ease.marks}drape(e,t,n,r){e===this.terrain&&this.ledges||(this.terrain=e,this.ledges=st(e,this.w)),ct(this.ledges,this.w,this.spacing,e,t,n,r)}rollFront(e,t,n,r){let i=this.ease.toLip.fill(0),a=this.deep=new Int32Array(t.length);this.depth=t,this.deepCount=r?ut(this.w,this.d,this.spacing,e,t,n,i,a,Int32Array.of(0,t.length)):0}takeFront(e,{depth:t,wet:n,deep:r,deepCount:i}){n&&e!==this.terrain&&(this.terrain=e,this.ledges=void 0),this.depth=t,this.deep=r,this.deepCount=i}presentFront(e,t){this.edgeCount=this.ease.front(e,t)}impact(e,t,n,r){if(!(n>0)||!Number.isFinite(e+t+n))return;let{w:i,d:a,spacing:o,depth:s,terrain:c}=this,l=Math.floor(e/o),u=Math.floor(t/o),d=u*i+l;if(l<0||l>=i||u<0||u>=a)return;let f=c?.[d]??0,p=0,m=0;if(s&&s[d]<.16){let n=1/0,r=Math.ceil(2.1/o);for(let d=Math.max(0,u-r);d<=Math.min(a-1,u+r);d++)for(let a=Math.max(0,l-r);a<=Math.min(i-1,l+r);a++){let r=d*i+a;if(s[r]<.08||c&&Math.abs(c[r]-f)>.35)continue;let l=(a+.5)*o-e,u=(d+.5)*o-t,h=l*l+u*u;if(h>2.1**2)continue;let g=h+2.7*(1-z(s[r],.08,.38));g>=n||(p=l,m=u,n=g)}if(n===1/0)return}this.waves.length>=32&&this.waves.shift(),this.waves.push({x:e,z:t,dx:p,dz:m,age:0,floor:f,amplitude:(r?.78:1)*(.67+.33*z(n,0,6))})}tear(e,t,n,r){let{w:i,d:a,spacing:o,terrain:s}=this,c=Math.floor(e/o),l=Math.floor(t/o);!Number.isFinite(e+t+n+r)||c<0||c>=i||l<0||l>=a||(this.waves.length>=32&&this.waves.shift(),this.waves.push({x:e,z:t,dx:0,dz:0,age:0,floor:s?.[l*i+c]??0,amplitude:.8,line:{x:n-e,z:r-t}}))}press(e,t,n,r=1){let i=this.contacts[e]??={x:t,z:n,strength:0,held:!1,weight:r};(t-i.x)**2+(n-i.z)**2>V.radius**2&&(i.strength=0),i.x=t,i.z=n,i.held=!0,i.weight=r}bubbleSite(e){return this.deepCount?this.deep[Math.floor(e*this.deepCount)]:-1}dimple(e,t,n,r){this.cup(e,t,Math.max(ft.minimum,ft.footprint*n),r,ft.dent,ft.lip)}pressure(e){for(let t of this.contacts)t&&(t.held||t.strength)&&(t.strength=j.clamp(t.strength+(t.held?e/V.rise:-e/V.release),0,1),t.held=!1,this.cup(t.x,t.z,V.radius,t.strength*t.weight,V.depth,V.lip))}cup(e,t,n,r,i,a){let{w:o,d:s,spacing:c,depth:l,field:u}=this;if(!r||!l)return;let d=e/c-.5,f=t/c-.5,p=n/c,m=Math.max(0,Math.ceil(d-p)),h=Math.min(o-1,d+p),g=Math.max(0,Math.ceil(f-p)),_=Math.min(s-1,f+p);this.note(m,h,g,_);for(let e=g;e<=_;e++)for(let t=m;t<=h;t++){let n=e*o+t,s=n*4,c=((t-d)**2+(e-f)**2)/(p*p);if(c>=1||l[n]<=.004)continue;let m=255*r*z(l[n],.004,.32);u[s+2]=Math.max(u[s+2],m*i*(1-c)**3),u[s+1]=Math.max(u[s+1],m*a*4*c*(1-c)),this.dirty=!0}}reset(){this.contacts.length=this.deepCount=0,this.surge.value.set(0,0),this.waves.length=this.edgeCount=0,this.ease.flatten(),this.field.fill(0),this.marks.fill(0),this.dirty=this.lastDirty=!1,this.parts.whole()}note(e,t,n,r){let{marks:i,parts:{across:a}}=this,o=Math.floor(e/8),s=Math.floor(t/8)+1;if(s>o)for(let e=Math.floor(n/8);e<=Math.floor(r/8);e++)i.fill(1,e*a+o,e*a+s)}begin(e){let{w:t,d:n,spacing:r,field:i,marks:a,parts:o,ease:s}=this;this.lastDirty&&(s.wipe(),o.mark(a),a.fill(0)),this.dirty=this.edgeCount>0,s.edges(this.edgeCount),this.pressure(e);let c=0;for(let a of this.waves){let o=a.age+=e;if(o>=.92)continue;this.waves[c++]=a;let s=z(o,.16,.89),l=z(o,0,.105),u=a.line,d=u?dt:1-.27*z(a.dx**2+a.dz**2,.16,3.8),f=(1.03+.7*z(o,0,.13)-1.23*s)*d,p=(.85-.36*s)*(u?dt:1),m=255*a.amplitude*(1-z(o,.17,.92)),h=(a.x+a.dx*l)/r-.5,g=(a.z+a.dz*l)/r-.5,_=(f+p)/r,v=(u?.x??0)/r,y=(u?.z??0)/r,b=v*v+y*y,x=Math.max(0,Math.ceil(h-_+Math.min(0,v))),S=Math.min(t-1,Math.floor(h+_+Math.max(0,v))),C=Math.max(0,Math.ceil(g-_+Math.min(0,y))),w=Math.min(n-1,Math.floor(g+_+Math.max(0,y)));this.note(x,S,C,w);for(let e=C;e<=w;e++)for(let n=x;n<=S;n++){let o=b>0?Math.max(0,Math.min(1,((n-h)*v+(e-g)*y)/b)):0,s=Math.sqrt((n-h-v*o)**2+(e-g-y*o)**2)*r;if(s>f+p)continue;let c=e*t+n,l=c*4;if(this.depth&&this.depth[c]<.003||this.terrain&&Math.abs(this.terrain[c]-a.floor)>.42)continue;let u=m*(1-z(Math.abs(s-f),0,p)),d=m*(1-z(s,0,f));i[l+1]=Math.max(i[l+1],u),i[l+2]=Math.max(i[l+2],d)}this.dirty=!0}this.waves.length=c}crowns(e){this.ease.press(e),this.dirty=!0}crown(e,t,n,r,i){let{spacing:a}=this;this.ease.feet.set([e/a-.5,t/a-.5,n/a,r,i,0,0,0]),this.crowns(1)}finish(){(this.lastDirty||this.dirty)&&this.parts.mark(this.marks),this.lastDirty=this.dirty}displacement(e,t){let{spacing:n,w:r,d:i}=this,a=j.clamp(e/n-.5,0,r-1.001),o=j.clamp(t/n-.5,0,i-1.001),s=Math.floor(a),c=Math.floor(o);return it(this.field,r,c*r+s,a-s,o-c)}};function ht(e,t,n){let r=e*.36+t*.29+n*.21,i=t*.51-e*.17-n*.29,a=Math.sin(r+Math.sin(i)*1.45),o=Math.cos(i+.65*Math.cos(r*1.3)),s=Math.sin(e*.45-t*.36+a*1.38+o*.72+n*.15);return a*.068+o*.048+(Math.sqrt(s*s+.0225)-.65)*.149}function gt(e,t,n,r,i){let a=i?.x??0;r+=i?.y??0;let o=r/3.8%1,s=(o+.5)%1,c=Math.abs(2*o-1);for(let i=0;i<n;i++){let n=t[i],l=e[n+5],u=e[n+6],d=e[n+7],f=e[n+8],p=e[n+9],m=e[n+10];if(l<=0){e[n+11]+=l*4;continue}let h=z(Math.sqrt(u*u+d*d),.03,.62),g=1-z(l,.14,.45),_=z(l,.07,.37),v=(1-Math.exp(-l*16))*(.11+g*(pt+.055*Math.sin(p*.96+m*.72+r*.41)+.045*h)),y=Math.min(.58,Math.max(-.58,u))*3.8,b=Math.min(.58,Math.max(-.58,d))*3.8,x=ht(p-y*o,m-b*o,r)*(1-c)+ht(p-y*s,m-b*s,r)*c,S=z(l,B.from,B.to);e[n+11]+=l+v*(1+.28*a*g)+S*B.step+_*x*(1-B.calm*S)*(1+.64*a)+Math.max(-.7*l,f*(1+.27*a))*z(l,0,.15)}}var H=new Float64Array(12),_t=Int32Array.of(0);function vt(e,t,n,r,i,a,o,s){return H[5]=n,H[6]=i,H[7]=a,H[8]=o,H[9]=e,H[10]=t,H[11]=0,gt(H,_t,1,r,s),H[11]}var yt=`
  // Warp only the last fraction of a cell. Broad, slow curls break up grid
  // symmetry. Do not bend a cliff or move visible threats to another shelf.
  vec4 bodyAt(vec2 p) {
    vec4 f=field(p);
    if(f.g<=-.15||f.g>=.40)return f;
    vec2 shift=vec2(sin(p.y*1.02+sin(p.x*.62+uTime*.41)),
                    cos(p.x*.93+sin(p.y*.54-uTime*.37)));
    shift+=vec2(.33*sin(p.y*1.63-p.x*.83+uTime*.28),.38*cos(p.x*1.68+p.y*.63+uTime*.34));
    vec4 curled=field(p+shift*.49);
    float amount=smoothstep(-.15,-.02,f.g)*(1.-smoothstep(.13,.40,f.g));
    amount*=1.-smoothstep(.04,.24,abs(curled.r-f.r));
    return mix(f,curled,amount);
  }
`,bt={reach:1.5,high:.2},xt=`
  uniform sampler2D uResponse;
  uniform float uTime;
  uniform vec2 uSurge;
  // Only the surface itself comes in tiles that know (tiles.ts).
  #ifndef tileCalm
  #define tileCalm false
  #endif
  varying vec3 vBoxPos, vEnvWorld;
  varying float vDepth;
  varying vec2 vFlow;
  // 1 where the ground under it is level, 0 on a ramp or a cliff.
  varying float vLevel;
  float fold(vec2 p){
    float t=uTime+uSurge.y;
    float a=dot(p,vec2(.36,.29))+t*.21;
    float b=dot(p,vec2(-.17,.51))-t*.29;
    float lobe=sin(a+sin(b)*1.45);
    float wave=cos(b+.65*cos(a*1.3));
    float dip=sin(dot(p,vec2(.45,-.36))+lobe*1.38+wave*.72+t*.15);
    return lobe*.068+wave*.048+(sqrt(dip*dip+.0225)-.65)*.149;
  }
  float skin(vec2 p, vec4 f) {
    float depth=f.g;
    if(depth<=0.)return f.r+depth*4.;
    float speed=smoothstep(.03,.62,length(f.ba));
    float rim=1.-smoothstep(.14,.45,depth);
    float body=smoothstep(.07,.37,depth);
    float t=uTime+uSurge.y;
    float rolled=(1.-exp(-depth*16.))*(.11+rim*(${pt}+.055*sin(dot(p,vec2(.96,.72))+t*.41)+.045*speed));
    // Dual phased displacement follows the worker's real current. Each
    // advected fold wraps only when the other one is fully visible.
    vec2 shift=clamp(f.ba,vec2(-.58),vec2(.58))*3.8;
    float a=fract(t/3.8),b=fract(a+.5);
    float motion=mix(fold(p-shift*a),fold(p-shift*b),abs(2.*a-1.));
    float response=0.;
    if(!tileCalm)response=dot(cubicField(uResponse,p).gba,vec3(${Ze},-${Xe},${Qe}));
    float dense=smoothstep(${B.from},${B.to},depth);
    return f.r+depth+rolled*(1.+.28*uSurge.x*rim)+dense*${B.step}+body*motion*(1.-${B.calm}*dense)*(1.+.64*uSurge.x)
      +max(-.7*depth,response*(1.+.27*uSurge.x))*smoothstep(0.,.15,depth);
  }
  ${yt}
`,St=`
  uniform sampler2D uResponse;
  uniform vec2 uBox;
  uniform float uTime, uCut;
  varying vec3 vBoxPos;
  varying float vDepth,vLevel;
  varying vec2 vFlow;
${r?`  varying vec3 vBank;
`:``}`,Ct=r&&t(`gloom`),wt=`
  // Let the physical sky and cliffs reflect, but don't let a grass wall
  // turn the whole pool olive. Keep an inky body even in bright sunlight.
  vec3 refl=outgoingLight;
  float y=dot(refl,vec3(.25,.62,.13));
  refl=mix(refl,vec3(.69,.78,1.06)*y,.78);
  // Dense goo is ink with a blue heart and never turns milky under a bright sky; the thin stuff round it is a dull film.
  float dense=smoothstep(${B.from},${B.to},vDepth);
  refl*=(.43-.17*dense)/(1.+y*(.67+1.9*dense));
  vec3 n=normalize(normal);
  vec3 viewDir=normalize(vViewPosition);
  vec3 ray=reflect(-viewDir,n);
  vec3 worldN=transpose(mat3(viewMatrix))*n;
  float fres=pow(1.-clamp(dot(n,viewDir),0.,1.),2.);
  float rim=1.-smoothstep(.06,.40,vDepth);
  // Long softboxes broken into arcs by the normals, not a glowing outline.
  float tilt=length(worldN.xz);
  float sweep=dot(ray,normalize(vec3(-.26,.90,.35)));
  float band=1.-smoothstep(.006,.072,abs(sweep-.64));
  // Filter the sharpest glint in screen space; at long range the
  // highlight spans less than a pixel and otherwise sparkles on camera pans.
  float width=min(.22,.047+.52*fwidth(sweep));
  float glint=(1.-smoothstep(.003,width,abs(sweep-.65)))*sqrt(.035/width);
  float side=dot(ray,normalize(vec3(.67,.53,.52)));
  float stripe=1.-smoothstep(.01,.085,abs(side-.83));
  vec3 body=mix(vec3(.016,.016,.026),vec3(.0055,.0065,.0135),dense)+vec3(.004,.005,.012)*smoothstep(.0,.28,tilt);
  body*=.65+.35*smoothstep(.008,.08,vDepth);
  vec3 shine=vec3(.105,.16,.34)*(.69*band+.36*stripe)+vec3(.42,.54,.91)*glint*glint*.65;
  shine*=.06+.94*smoothstep(.075,.35,tilt)*(.23+.77*smoothstep(-.4,.74,-n.x));
  shine*=1.-.58*dense;
  shine+=vec3(.09,.12,.21)*fres*(1.-.45*dense);
  shine+=vec3(.28,.29,.34)*pow(max(0.,dot(ray,normalize(vec3(.48,.75,.45)))),54.);
  shine+=vec3(.055,.078,.15)*rim*smoothstep(.17,.55,tilt)*(.21+.79*max(0.,-n.x));
  float velvet=1.-smoothstep(.0,.12,abs(tilt-.25));
  shine+=vec3(.035,.045,.080)*velvet*(.5+.5*worldN.z);
  // Long, slow reflections of the sky lie on the calm, and a cool edge runs along the bank of
  // dense goo.
  float drift=sin(dot(vBoxPos.xz,vec2(.085,.21))+1.7*sin(dot(vBoxPos.xz,vec2(.11,-.045))+uTime*.05)+uTime*.07);
  float reach=.5+.5*sin(dot(vBoxPos.xz,vec2(.052,-.071))+1.9*sin(dot(vBoxPos.xz,vec2(-.031,.043)))+uTime*.03);
  shine+=vec3(.021,.030,.056)*(.30+.70*dense)*smoothstep(-.1,1.,drift)*reach*reach;
  shine+=vec3(.05,.085,.17)*dense*(1.-dense)*4.*smoothstep(.12,.5,tilt)*(.25+.75*max(0.,-n.x));
  vec4 wake=texture2D(uResponse,vBoxPos.xz/uBox);
  // Light from the hot tips is caught in short broken pools in the folds;
  // never a circular red halo painted underneath every single thorn.
  float catchLight=smoothstep(.08,.35,tilt)*(.3+.7*max(0.,-n.x));
  vec3 glow=vec3(.80,.21,.009)*wake.r*wake.r*(.06+1.05*catchLight+.95*glint)${r?`*.22`:``};
  // A cool pinprick inside the strike; white sky arcs along the rim.
  // This is on the displaced black surface, not a decal over cleared ground.
  float focal=wake.b*wake.b;
  glow+=vec3(.012,.68,.94)*focal*(.57+3.1*focal*focal);
  shine+=vec3(.12,.21,.39)*wake.g*(.12+band*.69+stripe+2.*glint);
  // Softboxes break across the convex, pressure-fed bead. Let its toe
  // roll back to black to seat it against the ground.
  float bead=smoothstep(.24,.75,wake.a)*smoothstep(.018,.19,vDepth);
  float rollArc=smoothstep(-.4,.62,dot(normalize(vec2(-.84,.5)),worldN.xz));
  float cut=1.-smoothstep(.20,.45,vDepth);
  // The grazing light travels over the broad shoulder; the very front
  // is a soft black turn, not an emissive hairline around the map.
  float gloss=cut*(1.-wake.g);
  shine*=1.-.975*gloss;
  refl*=1.-.79*gloss;
  float lobe=sin(dot(vBoxPos.xz,vec2(1.14,.91))+uTime*.29+
                 .65*cos(dot(vBoxPos.xz,vec2(.51,-.85))-uTime*.21));
  float arc=abs(vDepth-(.23+.065*lobe));
  float wash=1.-smoothstep(.0,.22,arc);
  float glimmer=1.-smoothstep(.0,.084,arc);
  vec3 shoulder=vec3(.037,.068,.14)*wash*(.83+.41*lobe);
  shoulder+=vec3(.34,.32,.38)*rollArc*smoothstep(.5,.99,lobe)*glimmer;
  shine+=bead*shoulder;
${M?`  // Try 06G: the lip is round and wet. The sky's window lies along its shoulder, broken where the lip bends, and its foot is black.
  float lipTop=smoothstep(.03,.16,vDepth)*(1.-smoothstep(.26,.52,vDepth))*(1.-wake.g);
  float pane=smoothstep(.80,.93,dot(ray,normalize(vec3(-.52,.77,.37))))+.35*smoothstep(.55,.95,dot(ray,normalize(vec3(.45,.80,.40))));
  shine+=lipTop*smoothstep(.10,.40,tilt)*pane*vec3(.42,.47,.56)*(.55+.45*lobe);
`:``}  shine*=.27+.73*smoothstep(.012,.13,vDepth);
  // Moving folds catch low, cool light. Surface detail follows flow and
  // slows with it; the centres of still pools are quiet.
  float speed=length(vFlow);
  vec2 flow=vFlow/max(speed,.001);
  float rib=sin(dot(vBoxPos.xz,vec2(.78,-.31))-uTime*.67+dot(flow,worldN.xz)*3.);
  shine+=vec3(.025,.037,.07)*smoothstep(.1,.75,speed)*smoothstep(.25,1.,rib)*(.3+tilt);
  // A wall of goo is streams side by side, no two as wide, and dark between them: never an even curtain.
  float steep=1.-smoothstep(.34,.66,worldN.y),run=dot(vBoxPos.xz,vec2(.83,.56));
  float stream=.5+.5*sin(run*.95+1.9*sin(run*.33)+.5*sin(vBoxPos.y*.55+run));
  float wall=mix(1.,.30+.95*stream*stream,steep);
  refl*=wall;shine*=wall;
${M?`  // Where a blast bites into deep goo its wall is a step of the grid, and every facet of it caught the light like a tooth.
  // The skin's own normals run smoothly over that step, so ask the facet itself.
  float bite=vLevel*max(steep,1.-smoothstep(.40,.75,abs(normalize(cross(dFdx(vBoxPos),dFdy(vBoxPos))).y)));
  shine*=1.-.9*bite;refl*=1.-.6*bite;
`:``}  // Where the skin breaks faster than a pixel can show, at the foot of a step, it takes no gleam: that drew torn white lines.
  float whole=1.-smoothstep(.10,.42,length(fwidth(worldN)));
  shine*=(.30+.70*whole)*(.25+.75*vLevel);refl*=.55+.45*whole;
  // The gleam that all the goo shares, on whatever rises out of the flat.
  shine+=gooWet(worldN,transpose(mat3(viewMatrix))*viewDir)*smoothstep(.05,.24,tilt)*whole*vLevel*vLevel*smoothstep(.0,.05,vDepth)*(.75-.3*dense)${M?`*(1.-.9*bite)`:``};
  // Short, dark folds catch the root of a thorn. Only the existing
  // reflection mask can reveal them, so they die with the hot tip.
  float roots=smoothstep(.012,.097,wake.r)*(1.-smoothstep(.24,.8,wake.r));
  vec2 rootP=vBoxPos.xz;
  float grain=sin(rootP.x*5.7+rootP.y*3.1+2.7*sin(rootP.y*3.5+rootP.x+.34*sin(rootP.x*6.)));
  float vein=1.-smoothstep(.055,.37,abs(grain+worldN.z*.77));
${r?`  // Try 1 of docs/goo-aaa.md: the same lights in pure navy, a satin sheen along the folds, and the Spires' fire mirrored.
  float laid=smoothstep(.02,.16,vDepth)*whole;
  body=mix(vec3(.0110,.0130,.0240),gooPool(vBoxPos.xz),dense);
  // The goo ends in one thick round lip, the same on every bank: one calm light along its shoulder, dark where it turns under.
  float lipZone=smoothstep(.05,.30,vBank.z)*(1.-wake.g)*vLevel;
  vec3 lipShine=${Ct?`vec3(.155,.172,.222)*exp(-pow((vBank.z-.34)/.195,2.))*(.76-.24*dot(vBank.xy,vec2(.75,.66)))`:`vec3(.175,.200,.285)*exp(-pow((vBank.z-.36)/.17,2.))*(.62-.38*dot(vBank.xy,vec2(.75,.66)))`};
  shine=mix(shine,lipShine,.90*lipZone);refl*=1.-.8*lipZone;
  vec3 cool=gooNavy(refl+.8*shine)+1.8*gooSatin(worldN)*laid*vLevel*(1.-.85*lipZone)${M?`*(1.-.9*bite)`:``};
  float clear=gooLevel(worldN)*laid;
  // A step of the ground under it drew its own outline in the pool: over it, and where deep goo bends too sharply for goo, the skin stays dark.
  float buried=(1.-vLevel)*smoothstep(.10,.30,vDepth)*smoothstep(.62,.88,worldN.y);
  // Where it lies calm it mirrors as little on level ground as over a slope, or the level ground shows as a pale patch.
  float sharp=smoothstep(.7,4.,length(fwidth(worldN))/max(1e-4,length(fwidth(vBoxPos))));
  buried=max(buried,dense*smoothstep(.93,.998,worldN.y));
  cool*=(1.-.90*buried)*(1.-.75*smoothstep(.16,.40,vDepth)*sharp);
  // Down a step the surface is a row of facets, and each caught the light like the teeth of a zip: where they part from the smooth slope it stays dark.
  float facet=1.-abs(dot(normalize(cross(dFdx(vBoxPos),dFdy(vBoxPos))),worldN));
  cool*=1.-.85*dense*smoothstep(.06,.25,facet);clear*=(1.-smoothstep(.25,.8,sharp))*(1.-smoothstep(.03,.12,facet));
  // Over a cliff it falls in thick folds that slide down slowly, dark between them: without them a fall is one flat sheet.
  float strand=pow(.5+.5*sin(run*1.9+2.3*sin(run*.61)+.35*sin(vBoxPos.y*.9+run)),6.)*(.45+.55*sin(run*.37+1.));
  float slide=.5+.5*sin(vBoxPos.y*.9+uTime*1.3+4.*sin(run*.9));
  cool+=steep*(1.-vLevel)*smoothstep(0.,.06,vDepth)*max(0.,strand)*(.35+.65*slide)*vec3(.050,.064,.112);
${Ct?`  // A soft shoulder and black toe seat the same edge into the ground. Keep the dent/strike channels and fire reflections intact.
  // A small isolated bead can be all bank: the old narrow shoulder was sampled only at its black toe.
  // High dry-neighbour count with balanced directions identifies its enclosed cap, not an ordinary long coast.
  float compact=smoothstep(.48,.82,vBank.z)*(1.-smoothstep(.28,.78,length(vBank.xy)))*(1.-smoothstep(.34,.62,vDepth));
  float quiet=1.-smoothstep(.02,.24,max(max(wake.r,wake.g),wake.b));
  compact*=quiet*whole*vLevel*vLevel;
  // The card catches the upper-left half of the roll, not a closed ring of light.
  float slant=smoothstep(-.08,.72,dot(vBank.xy+.5*worldN.xz,vec2(-.76,.65)));
  float toe=1.-.55*lipZone*smoothstep(.64,.92,vBank.z);
  body*=toe;cool*=toe;
  // A broad, one-sided skylight catches its rolled cap. No luminous outline, no change to depth or movement.
  float wetCap=smoothstep(.018,.075,vDepth)*(1.-smoothstep(.32,.54,vDepth));
  float card=smoothstep(.12,.82,dot(worldN,normalize(vec3(-.58,.65,.49))))*(.40+.60*smoothstep(.045,.32,tilt));
  float wetPatch=max(compact,.30*lipZone*quiet*whole*vLevel*vLevel);
  cool+=vec3(.092,.105,.126)*wetPatch*wetCap*card*(.12+.88*slant);
  // Keep the large flat resting skin, cliffs, flow, struck skin and fire as before.
  cool*=1.-.22*dense*(1.-smoothstep(.06,.30,tilt))*(1.-lipZone)*(1.-wake.g);
`:``}  ${n}outgoingLight=(gooReflect((body+cool)*(.50+.50*sunlit)*(1.-.45*gooStood(vBoxPos)),gooMirrored(vBoxPos,worldN),clear)+glow)*(1.-.26*roots*vein);
`:`  outgoingLight=(body+refl+shine+glow)*(1.-.26*roots*vein);
`}  #include <opaque_fragment>
`,Tt=1.6,Et={value:Tt};function Dt(e,t,n,c,l=!1){e.uniforms.uResponse={value:t.texture},e.uniforms.uSurge=t.surge,e.vertexShader=(r?`varying vec3 vBank;
`:``)+`uniform sampler2D uField; uniform vec2 uTexel, uBox;
`+ke+n+xt+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
      vec2 p=tileAt();
      vec4 f=bodyAt(p);
      float h=skin(p,f);
      vDepth=f.g; vFlow=f.ba;
      vec3 objectNormal=vec3(0.,1.,0.);
      vLevel=1.;
${r?`      vBank=vec3(0.);
`:``}      if(f.g>-.12){
        // A broad finite difference at the curved toe keeps the glint
        // from breaking up into the edges of individual grid triangles.
        vec2 e=vec2(.11+.13*(1.-smoothstep(.15,.43,f.g)),0.);
        vec4 east=bodyAt(p+e.xy),west=bodyAt(p-e.xy),south=bodyAt(p+e.yx),north=bodyAt(p-e.yx);
        float dx=skin(p+e.xy,east)-skin(p-e.xy,west);
        float dz=skin(p+e.yx,south)-skin(p-e.yx,north);
        vLevel=1.-smoothstep(.12,.42,length(vec2(east.r-west.r,south.r-north.r))/(2.*e.x));
${r?`        // How near the end of the goo is, from the goo ${bt.reach.toFixed(1)} to each side: a round lip rises there, whatever the bank under it.
        if(!tileDeep){
        const float reach=${bt.reach.toFixed(1)};
        vec4 round4=vec4(field(p+vec2(reach,0.)).g,field(p-vec2(reach,0.)).g,field(p+vec2(0.,reach)).g,field(p-vec2(0.,reach)).g);
        vec4 slant=vec4(field(p+.7*vec2(reach)).g,field(p-.7*vec2(reach)).g,field(p+.7*vec2(reach,-reach)).g,field(p+.7*vec2(-reach,reach)).g);
        vec4 dry=1.-smoothstep(vec4(-.02),vec4(.22),round4),skew=1.-smoothstep(vec4(-.02),vec4(.22),slant);
        vec2 out1=vec2(dry.x-dry.y,dry.z-dry.w)+.7*vec2(skew.x-skew.y+skew.z-skew.w,skew.x-skew.y-skew.z+skew.w);
        vBank=vec3(out1/max(1.,length(out1)),clamp((dot(dry,vec4(1.))+dot(skew,vec4(1.)))/4.,0.,1.));
        float hump=vBank.z*(1.-vBank.z)*4.;
        h+=${bt.high.toFixed(2)}*hump*smoothstep(.02,.16,f.g)*vLevel;
        }
`:``}        objectNormal=normalize(vec3(-dx,2.*e.x,-dz));
      }`).replace(`#include <begin_vertex>`,`
      vec3 transformed=vec3(p.x,h,p.y);
      vBoxPos=transformed; vEnvWorld=(modelMatrix*vec4(transformed,1.)).xyz;`).replace(`#include <project_vertex>`,`
      #include <project_vertex>
${r?`      // Down a cliff the skin runs a hand behind the rock's uneven face, which came through it in hard-edged holes, like a
      // torn curtain. There it counts as ${Tt.toFixed(1)} nearer than it is: it stays where it stands, and lies over the rock.
      float falls=uOverRock*(1.-smoothstep(.40,.78,objectNormal.y))*(1.-vLevel)*smoothstep(0.,.05,vDepth);
      // Only where there is goo at the top as well: beside a dry cliff the skin's edge lies inside the rock, and has to stay there.
      if(falls>0.)falls*=smoothstep(.01,.06,field(p-1.6*normalize(objectNormal.xz)).g);
      vec4 nearer=projectionMatrix*vec4(mvPosition.xyz*(1.-falls/max(1.,length(mvPosition.xyz))),1.);
      gl_Position.z=nearer.z/nearer.w*gl_Position.w;
`:``}`),r&&(a(e),e.uniforms.uOverRock=Et,e.vertexShader=`uniform float uOverRock;
`+e.vertexShader),e.fragmentShader=St+he+(r?i+s+o:``)+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
 if(vDepth<uCut)discard;`),e.fragmentShader=l?be(e.fragmentShader).replace(`#include <opaque_fragment>`,xe(B.from,B.to)):e.fragmentShader.replace(`#include <lights_fragment_end>`,`
      #include <lights_fragment_end>
      reflectedLight.directSpecular*=.032;
      #ifdef USE_CLEARCOAT
        clearcoatSpecularDirect*=.028;
      #endif`).replace(`#include <opaque_fragment>`,wt),c&&Se(e,c)}function Ot(e){e.fragmentShader=`
    uniform sampler2D uLiquid;
    uniform float uGoodClock;
    uniform float uGoodMotion;
    vec4 liquidWeights(vec2 xz,vec2 boxSize){return texture2D(uLiquid,xz/boxSize);}
  `+e.fragmentShader.replace(`vec2 cHash`,`
      float ggHash(vec2 x){return fract(sin(dot(x,vec2(71.37,129.15)))*17251.13);}
      mat2 ggRot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
      float fern(vec2 p){
        vec2 i=floor(p),f=fract(p)-.5;
        float id=ggHash(i);
        vec2 q=ggRot(id*6.283)*f;
        q.x-=.33*q.y*q.y;
        float tip=(1.-smoothstep(.23,.32,abs(q.y)));
        float crown=max(0.,.24*(.38-q.y));
        float spine=(1.-smoothstep(.005,.013,abs(q.x)));
        float barbs=(1.-smoothstep(.035,.19,abs(fract((q.y-abs(q.x)*1.03)*27.)-.5)));
        return tip*max(spine,barbs*(1.-smoothstep(crown*.66,crown+.0001,abs(q.x))))*step(.30,id);
      }
      vec2 cHash`).replace(`if (uFoam > 0.0) {`,`
      vec2 gPos=vBoxPos.xz;
      vec4 good=liquidWeights(gPos,uBox);
      float maxGood=max(good.r,max(good.g,good.b));
      bool activeGoo=maxGood>.055 && maxGood>good.a;
      vec3 goodGlow=vec3(0.);
      // Approximate distance to the rim in world units. The painted
      // shoulder stays the same width as the camera moves in and out.
      float slope=length(vec2(dFdx(vDepth),dFdy(vDepth))) /
                  max(.0001,length(vec2(length(dFdx(gPos)),length(dFdy(gPos)))));
      float margin=max(0.,vDepth-uCut)/max(.009,slope);
      if(activeGoo){
        vec2 p=gPos*.31;
        float t=uGoodClock;
        // Nested curl in world space, not in solver sample space.
        vec2 wind=vec2(snoise(vec3(p*.40,.12*t)),snoise(vec3(p*.40+9.3,.14*t)));
        vec2 fold=vec2(snoise(vec3(p*.82+wind*.82,.09*t)),snoise(vec3(p*.76-wind*1.1,23.2-.08*t)));
        float sw=snoise(vec3(vec2(.88,1.31)*(p*.83+wind*.96+fold*.43),.055*t));
        float lace=sin(sw*15.+fold.x*2.1+.27*t)*.5+.5;
        float band=smoothstep(.12,.53,sw+lace*.075);
        float ink=smoothstep(.32,.68,sw+lace*.035);
        float rim=(1.-smoothstep(.056,.20,vDepth))*(.63+.37*lace);
        if(good.r>=good.g&&good.r>=good.b){
          vec3 pink=vec3(.91,.017,.127), orange=vec3(1.,.23,.022), honey=vec3(1.,.64,.019);
          diffuseColor.rgb=mix(mix(pink,orange,band),honey,ink);
          diffuseColor.rgb=mix(diffuseColor.rgb,orange,.27*rim);
          float heat=.08*uGoodMotion*sin(9.*sw+2.7*t)*smoothstep(.17,.65,ink);
          goodGlow=diffuseColor.rgb * (.07 + .10*ink + heat);
        }else if(good.g>=good.b){
          vec3 teal=vec3(.027,.37,.31), lime=vec3(.42,.70,.043), lemon=vec3(.9,.89,.075);
          diffuseColor.rgb=mix(mix(teal,lime,band),lemon,ink);
          goodGlow=diffuseColor.rgb*(.06+.12*ink);
        }else{
          vec3 pearl=vec3(.71,.775,.98), periwinkle=vec3(.18,.28,.76), ultramarine=vec3(.013,.029,.55);
          diffuseColor.rgb=mix(mix(pearl,periwinkle,smoothstep(.015,.39,sw)),ultramarine,ink);
          float frosted=fern(ggRot(.21)*gPos*.71)*smoothstep(.065,.17,vDepth);
          diffuseColor.rgb=mix(diffuseColor.rgb,pearl,.80*max(rim,frosted));
          goodGlow=diffuseColor.rgb*.05+frosted*.10;
        }
        float shoulder=smoothstep(.02,.47,margin);
        float edgeLight=1.-smoothstep(.035,.145,abs(margin-.28));
        float veinLight=smoothstep(.72,.99,lace)*smoothstep(.03,.78,sw);
        diffuseColor.rgb*=mix(.45,1.,shoulder)*(.91+.09*lace);
        goodGlow+=vec3(.76,.87,.94)*(.24*edgeLight*(.18+.82*lace)+.09*veinLight);
        diffuseColor.a=smoothstep(.011,.026,vDepth);
        sheen=.84+.3*lace;
      }else if (uFoam > 0.0) {`).replace(`float k = uRippleK * smoothstep(0.0, 0.25, vDepth);`,`float k = uRippleK * smoothstep(0.0, 0.25, vDepth) * (activeGoo ? .16 : 1.);`).replace(`totalEmissiveRadiance *= (1.0 - foamK) * glow;`,`if(activeGoo){
        vec3 viewDir=normalize(vViewPosition);
        vec3 lightDir=normalize((viewMatrix*vec4(.47,.81,.35,0.)).xyz);
        float highlight=pow(max(0.,dot(normal,normalize(viewDir+lightDir))),26.);
        float lip=pow(1.-clamp(dot(viewDir,normal),0.,1.),3.);
        totalEmissiveRadiance=goodGlow+vec3(.92,.97,1.)*(highlight*.53+lip*.19);
      }else totalEmissiveRadiance *= (1.0 - foamK) * glow;`)}var U=e=>e-Math.floor(1/289*e)*289,kt=e=>U((e*34+10)*e);function W(e,t,n){let r=1/6,i=1/3,a=(e+t+n)*i,o=Math.floor(e+a),s=Math.floor(t+a),c=Math.floor(n+a),l=(o+s+c)*r,u=e-o+l,d=t-s+l,f=n-c+l,p=+(u>=d),m=+(d>=f),h=+(f>=u),g=1-p,_=1-m,v=1-h,y=Math.min(p,v),b=Math.min(m,g),x=Math.min(h,_),S=Math.max(p,v),C=Math.max(m,g),w=Math.max(h,_),T=[u,u-y+r,u-S+i,u-.5],E=[d,d-b+r,d-C+i,d-.5],D=[f,f-x+r,f-w+i,f-.5];o=U(o),s=U(s),c=U(c);let O=[0,y,S,1],ee=[0,b,C,1],te=[0,x,w,1],ne=2/7,k=.5/7-1,A=1/7,re=0;for(let e=0;e<4;e++){let t=kt(kt(kt(c+te[e])+s+ee[e])+o+O[e]),n=t-49*Math.floor(t*A*A),r=Math.floor(n*A),i=Math.floor(n-7*r),a=r*ne+k,l=i*ne+k,u=1-Math.abs(a)-Math.abs(l),d=u<=0?-1:0,f=a+(Math.floor(a)*2+1)*d,p=l+(Math.floor(l)*2+1)*d,m=u,h=1/Math.sqrt(f*f+p*p+m*m);f*=h,p*=h,m*=h;let g=Math.max(.5-(T[e]*T[e]+E[e]*E[e]+D[e]*D[e]),0);g*=g,re+=g*g*(f*T[e]+p*E[e]+m*D[e])}return 105*re}var At=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)};function jt(e,t,n,r,i){let a=i*At(n,.04,.6);return a===0?0:a*(W(e*.2,t*.2,r*.16)+.25*W(e*.55+7,t*.55+7,r*.27))}var Mt=e=>e-Math.floor(e),Nt=4;function Pt(e,t,n){let r=W(e*.45,t*.45,n*.05),i=W(e*.45+11,t*.45+11,n*.05);return W(e+r*.35,t+i*.35,n*.07)}function Ft(e,t,n,r,i,a=0,o=0){let s=i*At(n,.1,.65);if(s===0)return 0;let c=e*.22,l=t*.22,u=e=>Math.max(-1.5,Math.min(1.5,e))*.22*Nt,d=u(a),f=u(o),p=Mt(r/Nt),m=Mt(r/Nt+.5),h=1-Math.abs(2*p-1),g=Pt(c-d*p,l-f*p,r)*h+Pt(c-d*m,l-f*m,r)*(1-h),_=1-Math.sqrt(g*g+.05);return s*(1-_*_-.45)}function It(e){let t=3,n=()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296,r=[];for(let e=0;e<24;e++){let e=Math.round((n()-.5)*14),t=Math.round((n()-.5)*14);(e!==0||t!==0)&&r.push([e,t,n()*Math.PI*2,1/Math.hypot(e,t)**1.2])}let i=new Float64Array(e*e);for(let[t,n,a,o]of r){let r=(e-1)*(Math.min(t,0)+Math.min(n,0)),s=(e-1)*(Math.max(t,0)+Math.max(n,0)),c=Float64Array.from({length:s-r+1},(t,n)=>o*Math.sin((n+r)/e*Math.PI*2+a));for(let a=0,o=0;a<e;a++)for(let s=0,l=n*a-r;s<e;s++,o++,l+=t)i[o]+=c[l]}let a=Float32Array.from(i),o=new Uint8Array(e*e*4),s=new re;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=a[t*e+(n+1)%e]-a[t*e+(n+e-1)%e],i=a[(t+1)%e*e+n]-a[(t+e-1)%e*e+n];s.set(-r*2,1,-i*2).normalize();let c=(t*e+n)*4;o[c]=(s.x*.5+.5)*255,o[c+1]=(s.z*.5+.5)*255,o[c+2]=(s.y*.5+.5)*255,o[c+3]=255}return o}var G={start:.18,trace:.025,wall:.32,reach:10,buried:.12,diagonal:Math.SQRT2},K=I,Lt=class{highBank;reach;inset;width;spacing;constructor(e,t,n){this.highBank=new Uint8Array(e*t),this.reach=1+Math.ceil(2.5/n),this.width=e,this.spacing=n}bake(e,t,n,r,i=this.highBank,a=Int32Array.of(0,n.length),o=a.length){let{width:s,spacing:c}=this,l=n.length,u=this.inset??=new Float32Array(l);for(let e=0;e<o;e+=2)i.fill(0,a[e],a[e+1]);let d=!1;for(let e=0;e<o;e+=2)for(let t=a[e],i=a[e+1];t<i;t++){if(n[t]<G.start||r?.[t])continue;d=!0;let e=t%s,i=e?Math.min(G.reach,u[t-1]+1):1;t>=s?(i=Math.min(i,u[t-s]+1),e&&(i=Math.min(i,u[t-s-1]+G.diagonal)),e<s-1&&(i=Math.min(i,u[t-s+1]+G.diagonal))):i=1,u[t]=i}if(d){for(let d=o-2;d>=0;d-=2)for(let o=a[d+1]-1;o>=a[d];o--){if(!u[o]){let i=o*4;!n[o]&&!r?.[o]&&e[i+1]<32768&&e[i]===K(t[o]-.2)&&(e[i+1]=K(-G.buried));continue}let a=o%s,d=a<s-1?Math.min(u[o],u[o+1]+1):1;o<l-s?(d=Math.min(d,u[o+s]+1),a&&(d=Math.min(d,u[o+s-1]+G.diagonal)),a<s-1&&(d=Math.min(d,u[o+s+1]+G.diagonal))):d=1,u[o]=d;let f=4*o;if(e[f+2]=K((d-.5)*c),e[f+3]=K(t[o]+n[o]),d>G.diagonal)continue;let p=t[o]+n[o];for(let c=o>=s?o-s:o;c<=Math.min(l-1,o+s);c+=s)for(let o=a?c-1:c;o<=(a<s-1?c+1:c);o++){if(r?.[o]||n[o]>G.trace||t[o]-p<G.wall)continue;if(!e[4*o+3]){let a=this.reach-1,c=o%s;for(let u=-a;u<=a;u++){let d=o+u*s;if(!(d<0||d>=l))for(let o=Math.max(-c,-a);o<=Math.min(s-1-c,a);o++){let s=d+o;i[s]||n[s]>G.trace||r?.[s]||t[s]-p<G.wall||o*o+u*u>a*a||(i[s]=1,e[4*s+1]=K(-G.buried))}}}let a=4*o;e[a+3]&&Le(e[a+3])>=p||(e[a]=K(p+G.buried),e[a+1]=K(-G.buried),e[a+3]=K(p))}}for(let e=0;e<o;e+=2)u.fill(0,a[e],a[e+1])}}};function Rt(e,t,n={}){let r=e*t;return{depth:n.depth??new Float32Array(r),base:n.base??new Float32Array(r),signed:n.signed??new Float32Array(r),height:n.height??new Float32Array(r),velX:n.velX??new Float32Array(r),velZ:n.velZ??new Float32Array(r),data:n.data??new Uint16Array(4*r),highBank:n.highBank??new Uint8Array(r),wet:!1}}var zt=1,Bt=2,Vt=3,Ht=class{w;d;terrain;round;did;rows;baker;banks;reach;near;runs;stood=!1;flowed=!1;constructor(e,t,n,r,i,a,o=new m(e,t,r)){this.w=e,this.d=t,this.terrain=r,this.round=i,this.baker=o,a&&(this.banks=new Lt(e,t,n)),this.reach=Math.max(5,this.banks?.reach??0),this.rows=new Int32Array(2*t),this.did=new Uint8Array(h(e,t)),this.near=this.did.slice(),this.runs=new Int32Array(p(e,t))}bake(e,t,n,r,i,a,o){let{w:s,d:c,terrain:f,baker:p,rows:m,near:h,did:g,runs:_}=this,{base:v,height:y,depth:b,data:x}=i,S=i.by!==this||!!n||this.flowed,C=!!t||this.stood,w=t&&this.stood?o:void 0;i.by=this,this.flowed=!!n,this.stood=!!t,u(e,s,m,a),d(e,s,m,h,this.reach);for(let e=0;e<g.length;e++)g[e]=h[e]?Vt:S||g[e]===Vt?Bt:C&&(!w||w[e])?zt:0;for(let e=0,n=l(g,s,c,_,zt);e<n;e+=2)for(let n=_[e],r=_[e+1];n<r;n++)v[n]=(t?f[n]+t[n]:f[n])-.2,x[4*n]=I(v[n]);for(let e=0,r=l(g,s,c,_,Bt);e<r;e+=2)p.dry(t,i,_[e],_[e+1]),i.highBank.fill(0,_[e],_[e+1]),this.texels(n,i,_[e],_[e+1]);let T=l(g,s,c,_,Vt),E=i.wet=p.over(e,t,this.round,i,_,T);for(let t=0;t<T;t+=2){if(this.banks){for(let n=_[t],i=_[t+1];n<i;n++)if(e[n]>.004){let e=b[n],t=r?.[n]?.335*e/(e+.048):.048*e/(e+.058)*Math.max(0,1-e/.24);v[n]+=t,y[n]+=t}}this.texels(n,i,_[t],_[t+1])}return E&&this.banks?.bake(x,f,e,r,i.highBank,_,T),E}texels(e,t,n,r){let{base:i,signed:a,velX:o,velZ:s,data:c}=t;for(let t=n,l=4*n;t<r;t++,l+=4)o[t]=e?e[2*t]:0,s[t]=e?e[2*t+1]:0,c[l]=I(i[t]),c[l+1]=I(a[t]),c[l+2]=I(o[t]),c[l+3]=I(s[t])}},Ut=64;function Wt(e,t,n,r){let i=n+r,a=Ut*(4*n+r),o=8*t+4*i,s=o+4*a;return{rows:new Int32Array(e,0,2*t),squares:new Int32Array(e,8*t,i),floats:new Float32Array(e,o,a),halves:new Uint16Array(e,s,a),banks:new Uint8Array(e,s+2*a,Ut*n)}}function Gt({wet:e,all:t,floors:n,packed:r},i,a,o,s){let c=Math.ceil(i/8),{rows:l,squares:u,floats:d,halves:f,banks:p}=Wt(r,a,t,n),{depth:m,base:h,signed:g,height:_,data:v,highBank:y}=o,b=0,x=0;for(let e=0;e<u.length;e++){let n=u[e],r=n%c*8,o=Math.floor(n/c)*8,l=Math.min(8,i-r),S=e<t,C=0;for(let e=o,t=Math.min(a,o+8);e<t;e++)for(let t=e*i+r,n=t+l;t<n;t++)if(S){h[t]=d[b],m[t]=d[b+1],g[t]=d[b+2],_[t]=d[b+3];for(let e=0;e<4;e++){let n=f[b++];C|=v[4*t+e]^n,v[4*t+e]=n}y[t]=p[x++]}else{h[t]=d[b];let e=f[b++];C|=v[4*t]^e,v[4*t]=e}C&&(s[n]=1)}return o.wet=e,o.by=void 0,l}function Kt(e,t,n=e=>new ArrayBuffer(e)){let r=e*t,i=()=>new Float32Array(n(4*r));return{depth:i(),base:i(),signed:i(),height:i(),rows:new Int32Array(n(8*t)),near:new Uint8Array(n(h(e,t))),lip:new Uint8Array(n(r)),deep:new Int32Array(n(4*r)),deepCount:0,wet:!1,dry:!1}}function qt(e){return[e.depth,e.base,e.signed,e.height,e.rows,e.near,e.lip,e.deep].map(e=>e.buffer)}var Jt=class{ledges;w;d;spacing;terrain;baker;fast;runs;constructor(e,t,n,r,i=new m(e,t,r),a){this.w=e,this.d=t,this.spacing=n,this.terrain=r,this.baker=i,this.fast=a,this.runs=a?.room.runs??new Int32Array(p(e,t))}bake(e,t,n,r,i){let{w:a,d:o,spacing:s,terrain:c,baker:f,fast:p,runs:m}=this,{rows:h,near:g,depth:_,base:v,signed:y,height:b,lip:x}=r;if(r.dry&&!t)for(let e=0,t=l(g,a,o,m);e<t;e+=2)f.dry(null,r,m[e],m[e+1]),x.fill(0,m[e],m[e+1]);else f.dry(t,r,0,a*o),x.fill(0);r.dry=!t,u(e,a,h,i),d(e,a,h,g);let S=l(g,a,o,m),C=!t&&p?.reaches(r)?p:void 0,w=r.wet=C?C.over(e,n,r,S,i):f.over(e,t,n,r,m,S);if(r.deepCount=0,!w)return w;if(ct(this.ledges??=st(c,a),a,s,c,v,_,y),C)r.deepCount=C.roll(r,S);else{r.deepCount=ut(a,o,s,c,_,y,x,r.deep,m,S);for(let e=0;e<S;e+=2)for(let t=m[e];t<m[e+1];t++)_[t]<=.004&&y[t]>0&&v[t]===Math.fround(c[t]-.2)&&(y[t]=0,b[t]=v[t])}return w}},Yt=16,Xt=class{target;velocity=null;own;shown;moved;view;late;caught;turn=0;ease;apart={fields:!0,flow:!0};w;d;terrain;skin;remaining=0;constructor(e,t,n,r,i){let a=e*t,o=this.ease=i.ease,{base:s,signed:c,height:l}=this.target=this.own=Kt(e,t);this.terrain=r,this.skin=i,this.w=e,this.d=t,this.shown={on:new Uint8Array(h(e,t)),across:Math.ceil(e/8),version:0},this.moved=this.shown.on.slice(),this.late=this.moved.slice(),this.caught=this.moved.slice(),this.view=new we(e,t,n,r);let u=ne.toHalfFloat;for(let e=0;e<a;e++)s[e]=o.base[e]=r[e]-.2,c[e]=o.signed[e]=-.2,l[e]=-1/0,o.data[4*e]=u(o.base[e]),o.data[4*e+1]=u(o.signed[e]);this.own.dry=!0}get height(){return this.target.height}accept(e,t,n,r,i,a){let o=this.own??=Kt(this.w,this.d);return e.bake(t,n,i,o),this.show(o,r,a)}adopt(e,t,n){return this.own=void 0,this.show(e,t,n)}show(e,t,n){let{shown:r,moved:i,late:a,view:{seen:o}}=this,{on:s}=r,{near:c,wet:l}=e;this.target=e,this.velocity=t,this.apart=this.ease.aim(e,t);for(let e=0;e<s.length;e++)s[e]|=c[e],i[e]=s[e]&o[e],a[e]=s[e]^i[e];return r.version++,this.take(i),this.skin.takeFront(this.terrain,e),this.remaining=Math.min(.05,this.remaining+1/30),n&&l||this.advance(1/0),l}take(e){let{target:{depth:t,base:n,signed:r,lip:i},velocity:a,ease:{runs:o,toDepth:s,toBase:c,toSigned:u,toLip:d,toVel:f},apart:p}=this,m=l(e,this.w,this.d,o);if(p.fields)for(let e=0;e<m;e+=2)for(let a=o[e],l=o[e+1];a<l;a++)s[a]=t[a],c[a]=n[a],u[a]=r[a],d[a]=i[a];if(p.flow)for(let e=0;e<m;e+=2){let t=2*o[e],n=2*o[e+1];if(!a)f.fill(0,t,n);else if(n-t<256)for(let e=t;e<n;e++)f[e]=a[e];else f.set(a.subarray(t,n),t)}return m}advance(e,t){let n=this.view.look(t),r=this.remaining>0&&e>0;if(!r&&!n)return!1;let i=r&&e+1e-8>=this.remaining,a=i?1:r?e/this.remaining:0;r&&(this.remaining=i?0:this.remaining-e);let{target:{near:o},ease:s,moved:c,late:u,caught:d,shown:f,turn:p}=this,{on:m,across:h}=f,{seen:g}=this.view,_=m.length,v=e=>Math.floor(e*_/h/Yt)*h,y=v(p),b=r?v(p+1):y;r&&(this.turn=(p+1)%Yt);let x=0;for(let e=0;e<_;e++)c[e]=m[e]&g[e],x|=d[e]=m[e]&(g[e]?u[e]:+(e>=y&&e<b));if(x){let e=this.take(d);s.surface(e,1,!0),s.front(e,1)}let S=l(c,this.w,this.d,s.runs);r&&s.surface(S,a,i),this.skin.presentFront(S,a);let C=!1;for(let e=0;e<_;e++)d[e]?(c[e]=1,u[e]=0):r?c[e]||(u[e]=m[e]):c[e]=0,m[e]&&!o[e]&&!u[e]&&(i||d[e])&&(m[e]=0,C=!0);return C&&f.version++,r||x>0}},q={cut:.01,fade:6.5,fringe:.51,step:.36},J={seconds:14,steps:14,turns:4},Y={rise:4,seconds:45,steps:30},Zt={cut:.02,reach:4.4,step:.42,rise:2.2,fall:9,mark:38,round:.24},Qt=120,$t=(e,t)=>({lo:new Int32Array(t).fill(e),hi:new Int32Array(t).fill(-1)}),en=class{ink;marks;land;across;damp;last=NaN;drying=!1;wetLo;wetHi;dampLo;dampHi;shown=new Uint8Array;left=new Float64Array;turn=0;stain;constructor(e,t=new Uint8Array(4*e.w*e.d)){let{w:n,d:r}=this.land=e;this.ink=t,this.marks=new Uint8Array(h(n,r)),this.across=Math.ceil(n/8),this.damp=new Float32Array(n*r),this.wetLo=new Int32Array(r),this.wetHi=new Int32Array(r),this.dampLo=new Int32Array(r).fill(n),this.dampHi=new Int32Array(r).fill(-1)}bake({time:e,goo:t,gooRows:n,water:r,waterRows:i,kinds:a,blight:o,burns:s},c){for(let e of s)this.burn(e);this.land.seeps&&this.seep(e,t,n),o&&this.blight(e,o,t,n),this.update(e,r,a,c,i)}update(e,t,n,r,i){let{damp:a,ink:o,land:{w:s,terrain:c},wetLo:l,wetHi:u,dampLo:d,dampHi:f,marks:p,across:m}=this;if(e===this.last)return;let h=e<this.last,g=!h&&Number.isFinite(this.last)?(e-this.last)/q.fade:0;if(this.last=e,h&&(a.fill(0),o.fill(0),this.stain=void 0,d.fill(s),f.fill(-1),this.drying=!1,this.shown.fill(0),p.fill(1)),!t&&!this.drying)return;let _=e=>!!t&&t[e]>=q.cut&&!n?.[e]&&!r?.[e],v=l.length;for(let e=0;e<v;e++){if(l[e]=s,u[e]=-1,!t)continue;let n=i?i.lo[e]:0,r=i?i.hi[e]:s-1;for(;n<=r&&!_(e*s+n);)n++;for(;r>=n&&!_(e*s+r);)r--;n<=r&&(l[e]=n,u[e]=r)}let y=!1;for(let e=0;e<v;e++){let i=d[e],h=f[e];for(let t=Math.max(0,e-1);t<=e+1&&t<v;t++)u[t]>=0&&(i=Math.min(i,l[t]-1),h=Math.max(h,u[t]+1));if(h<i)continue;i=Math.max(0,i),h=Math.min(s-1,h);let b=s,x=-1;for(let l=i,u=e*s+l;l<=h;l++,u++){let i=_(u),d=i?1:Math.max(0,a[u]-g);if(!i&&t&&!n?.[u]&&d<q.fringe){let e=c[u];(l>0&&_(u-1)&&Math.abs(c[u-1]-e)<q.step||l<s-1&&_(u+1)&&Math.abs(c[u+1]-e)<q.step||_(u-s)&&Math.abs(c[u-s]-e)<q.step||_(u+s)&&Math.abs(c[u+s]-e)<q.step)&&(d=q.fringe)}(n?.[u]||r?.[u])&&(d=0),d>0&&(x<0&&(b=l),x=l),a[u]=d;let f=Math.round(255*d),h=i?255:o[4*u+1]===255?0:o[4*u+1];(o[4*u]!==f||o[4*u+1]!==h)&&(o[4*u]=f,o[4*u+1]=h,p[Math.floor(e/8)*m+Math.floor(l/8)]=1)}d[e]=b,f[e]=x,x>=0&&(y=!0)}this.drying=y}seep(e,t,n){let{land:{w:r,d:i,spacing:a,terrain:o},ink:s,marks:c,across:l}=this,u=Zt,d=this.stain??={now:new Float32Array(r*i),goal:new Float32Array(r*i),burn:new Float32Array(r*i),goals:$t(r,i),stained:$t(r,i),time:e,seen:e,gap:0,line:0,any:!1,busy:!1,left:!1},{now:f,goal:p,burn:m,goals:{lo:h,hi:g},stained:_}=d,v=a/u.reach,y=v*Math.SQRT2,b=(e,t,n)=>{let r=p[t]-n;r>p[e]&&Math.abs(o[t]-o[e])<u.step&&(p[e]=r)},x=Math.min(4*i,Math.ceil(4*i*Math.max(0,e-d.seen)/u.round));for(d.seen=e;x>0;x--){let a=Math.floor(d.line/i),o=a===2?i-1-d.line%i:d.line%i;if(d.line||(d.any=!1),a===0){g[o]>=0&&p.fill(0,o*r+h[o],o*r+g[o]+1);let e=r,i=-1;for(let a=n?n.lo[o]:0,s=n?n.hi[o]:r-1,c=o*r+a;a<=s;a++,c++)t[c]>u.cut&&(p[c]=1,i<0&&(e=a),i=a);h[o]=e,g[o]=i,d.any||=i>=0}else if(a===1){if(o){let e=h[o],t=g[o],n=Math.max(t,g[o-1]+1);for(let i=Math.max(1,Math.min(e,h[o-1]-1)),a=o*r+i;i<r-1&&(i<=n||p[a-1]>0);i++,a++)p[a]<1&&(b(a,a-1,v),b(a,a-r,v),b(a,a-r-1,y),b(a,a-r+1,y)),p[a]>0&&(i<e&&(e=i),i>t&&(t=i));h[o]=e,g[o]=t}}else if(a===2){if(o<i-1){let e=h[o],t=g[o],n=Math.min(e,h[o+1]-1);for(let i=Math.min(r-2,Math.max(t,g[o+1]+1)),a=o*r+i;i>0&&(i>=n||p[a+1]>0);i--,a--)p[a]<1&&(b(a,a+1,v),b(a,a+r,v),b(a,a+r+1,y),b(a,a+r-1,y)),p[a]>0&&(i<e&&(e=i),i>t&&(t=i));h[o]=e,g[o]=t}}else{o||(d.gap=Math.max(0,e-d.time),d.time=e,d.left=!1);let t=d.gap/u.rise,n=d.gap/u.fall,i=d.gap/u.mark,a=Math.floor(o/8)*l,v=r,y=-1;for(let e=Math.min(h[o],_.lo[o]),l=Math.max(g[o],_.hi[o]),u=o*r+e;e<=l;e++,u++){if(!p[u]&&!f[u]&&!m[u])continue;f[u]=p[u]>f[u]?Math.min(p[u],f[u]+t):Math.max(p[u],f[u]-n),m[u]&&(m[u]=Math.max(0,m[u]-i)),(f[u]||m[u])&&(y<0&&(v=e),y=e),d.left=!0;let r=4*u+1,o=Math.round(Qt*Math.max(f[u],m[u]));s[r]!==255&&s[r]!==o&&(s[r]=o,c[a+Math.floor(e/8)]=1)}_.lo[o]=v,_.hi[o]=y}if(++d.line===4*i)d.line=0,d.busy=d.left;else if(d.line===i&&!d.any&&!d.busy){d.line=0,d.time=e;break}}}burn({x:e,y:t,z:n,radius:r,power:i}){let{land:{w:a,d:o,spacing:s,terrain:c},stain:l}=this;if(!l)return;let u=e/s-.5,d=n/s-.5,f=r/s;for(let e=Math.max(0,Math.ceil(d-f));e<=Math.min(o-1,d+f);e++)for(let n=Math.max(0,Math.ceil(u-f));n<=Math.min(a-1,u+f);n++){let r=e*a+n,o=Math.hypot(n-u,e-d)/f;o>=1||Math.abs(c[r]-t)>1.2||(l.burn[r]=Math.max(l.burn[r],i*(1-o*o)),l.stained.lo[e]=Math.min(l.stained.lo[e],n),l.stained.hi[e]=Math.max(l.stained.hi[e],n))}l.busy=l.left=!0}blight(e,{w:t,d:n,map:r},i,a){let{land:{w:o,d:s},ink:c,marks:l,across:u}=this,d=Math.max(1,Math.round(o/t));this.shown.length!==2*r.length&&(this.shown=new Uint8Array(2*r.length),this.left=new Float64Array(r.length).fill(-1e9));let{shown:f,left:p}=this,m=[];for(let c=this.turn;c<n;c+=J.turns)for(let n=0,l=c*t;n<t;n++,l++){if(!r[l]&&!f[2*l]&&!f[2*l+1])continue;let t=!r[l]&&f[2*l]>0,u=!1;for(let e=c*d;e<Math.min(s,(c+1)*d)&&!u;e++)for(let t=a?Math.max(n*d,a.lo[e]):n*d,r=Math.min(o,(n+1)*d,a?a.hi[e]+1:o);t<r;t++)if(i[e*o+t]>=de.depth){u=!0;break}u||p[l]>e?p[l]=u?e:-1e9:t&&(p[l]=e);let h=e-p[l],g=h/J.seconds,_=r[l]&&g<1?Math.round(255*Math.ceil((1-g)*J.steps)/J.steps):0;if(!r[l]&&!u&&h<Y.seconds){let e=Math.min(1,h/Y.rise)*Math.min(1,(Y.seconds-h)/(Y.seconds-Y.rise));_=Math.max(1,Math.round(255*Math.ceil(e*Y.steps)/Y.steps))}(f[2*l]!==r[l]||f[2*l+1]!==_)&&(f[2*l]=r[l],f[2*l+1]=_,m.push(n,c))}this.turn=(this.turn+1)%J.turns;for(let e=0;e<m.length;e+=2){let r=m[e],i=m[e+1],a=d>>1,p=Math.max(0,r*d-a),h=Math.min(o,(r+1)*d+a),g=Math.max(0,i*d-a),_=Math.min(s,(i+1)*d+a);for(let e=g;e<_;e++){let r=Math.max(0,Math.min(n-1,(e+.5)/d-.5)),i=Math.min(n-2,Math.floor(r)),a=r-i;for(let n=p;n<h;n++){let r=Math.max(0,Math.min(t-1,(n+.5)/d-.5)),s=Math.min(t-2,Math.floor(r)),l=r-s,u=2*(i*t+s),p=4*(e*o+n)+2;for(let e=0;e<2;e++)c[p+e]=Math.round((1-a)*((1-l)*f[u+e]+l*f[u+2+e])+a*((1-l)*f[u+2*t+e]+l*f[u+2*t+2+e]))}}for(let e=Math.floor(g/8);e<=Math.floor((_-1)/8);e++)for(let t=Math.floor(p/8);t<=Math.floor((h-1)/8);t++)l[e*u+t]=1}}},tn=64;function nn(e,t,n,r){let i=Math.ceil(t/8),a=e.length/t,o=h(t,a),s=0;for(let e=0;e<o;e++)(!n||n[e])&&s++;r.which.length<s&&(r.which=new Int32Array(Math.ceil(1.25*s)),r.samples=new r.samples.constructor(tn*r.which.length)),r.count=s;let c=0,l=0;for(let s=0;s<o;s++){if(n&&!n[s])continue;r.which[c++]=s;let o=s%i*8,u=Math.floor(s/i)*8,d=Math.min(8,t-o);for(let n=u,i=Math.min(a,u+8);n<i;n++)for(let i=n*t+o,a=i+d;i<a;i++)r.samples[l++]=e[i]}}function rn({count:e,which:t,samples:n},r,i,a){let o=Math.ceil(i/8),s=r.length/i;a.fill(0);let c=0;for(let l=0;l<e;l++){let e=t[l],u=e%o*8,d=Math.floor(e/o)*8,f=Math.min(8,i-u);a[e]=1;for(let e=d,t=Math.min(s,d+8);e<t;e++)for(let t=e*i+u,a=t+f;t<a;t++)r[t]=n[c++]}}var an=e=>[e.field.buffer,e.held.buffer],on=e=>[e.which.buffer,e.samples.buffer],sn=e=>[...an(e.depth),e.kinds.buffer,...on(e.under)];function cn(){if(typeof MessageEvent.prototype.initMessageEvent!=`function`)return()=>{};let e;return t=>{e&&(e.initMessageEvent(e.type,!1,!1,null),e.data),e=t}}var ln=class{worker;w;d;terrain;jobs=[];room;spares;last;inputs=[];fieldJobs=[];fieldSpares=[];fieldInputs=[];squares=[];inkJobs=[];inkSpares=[];inkMarks;changed;checks;checker;fieldChecker;constructor(e,t,n,r,i=!1,a=[],o){this.w=e,this.d=t,this.terrain=r,this.room=a,this.spares=[...a],this.inkMarks=new Uint8Array(h(e,t)),i&&(this.checks={checked:0,water:0,differ:0,fields:[]},this.checker={baker:new Jt(e,t,n,r),out:Kt(e,t)});try{this.worker=new Worker(new URL(new URL(`surface-baker-B_N4tHxI.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`goo-surface`})}catch{return}let s=cn();this.worker.onmessage=n=>{s(n);let r=n.data;if(r.type===`ink`){this.inkJobs.shift()?.done(r.squares,this.inkMarks),this.inkSpares.length<2&&this.inkSpares.push(r.squares);return}if(r.type===`field`){let{parts:n,inputs:i}=r;un(i.depth)&&this.fieldInputs.length<2&&this.fieldInputs.push({depth:i.depth,kinds:i.kinds}),this.squares.length<2&&this.squares.push(i.under);let a=this.fieldJobs.shift();if(!a)return;let o=this.changed.fill(0),s=Gt(n,e,t,a.into,o);a.check?.(),a.done(s,o),this.fieldSpares.length<2&&this.fieldSpares.push(n.packed);return}let{input:i,into:o,flows:c}=r,l=o===void 0?r.baked:Object.assign(a[o],r.baked);un(i)&&this.inputs.length<2&&this.inputs.push(i);let u=this.jobs.shift();u&&(this.checker&&this.check(u,l,c),u.done(l,c?l.flow.field:void 0),this.last&&(a.length?a.includes(this.last):this.spares.length<2)&&this.spares.push(this.last),this.last=l)},this.worker.onerror=e=>{e.preventDefault(),this.fail()},this.post({type:`init`,w:e,d:t,spacing:n,terrain:r,room:a,bench:o})}get pending(){return this.jobs.length}bake(e,t,n,r,i,a,o){if(!this.worker)return i();this.jobs.push({done:r,here:i,depth:e,under:t,round:n,flow:o});let s=se(e,a),c=!!s;s||ae(e,s=this.inputs.pop()??ie(this.w,this.d),a);let l=this.spares.pop(),u=l&&this.room.length?this.room.indexOf(l):void 0,d=u===void 0?l:void 0;this.post({type:`bake`,input:s,flow:c&&o?.buffer===e.buffer?o:void 0,under:t?.slice()??null,round:n,into:u,spare:d},[...an(s),...d?qt(d):[]])}fields(e,t,n,r,i,a){if(!this.worker||this.changed||r!==this.terrain)return;this.checks&&(this.fieldChecker={baker:new Ht(e,t,n,r,i,a),out:Rt(e,t)}),this.changed=new Uint8Array(h(e,t)),this.post({type:`field-init`,round:i,banks:a});let o=this;return{get pending(){return o.fieldJobs.length},bake:(e,t,n,r,i,a,o,s)=>this.bakeField(e,t,n,r,i,a,o,s)}}bakeField(e,t,n,r,i,a,o,s){if(!this.worker)return a();let{w:c,d:l}=this,u=this.squares.pop()??{count:0,which:new Int32Array,samples:new Float32Array},d=n&&n.buffer!==e.buffer?void 0:se(e,o),f;d?f={depth:d,kinds:n??new Uint8Array}:(f=this.fieldInputs.pop()??{depth:ie(c,l),kinds:new Uint8Array(c*l)},ae(e,f.depth,o),n&&f.kinds.set(n)),u.count=0,t&&nn(t,c,s,u);let p={...f,liquids:!!n,floats:!!t,under:u},m={into:r,done:i,here:a};if(this.fieldChecker){let i=[e.slice(),t?.slice()??null,n?.slice()];m.check=()=>this.checkField(...i,r)}this.fieldJobs.push(m);let h=this.fieldSpares.pop();this.post({type:`field`,inputs:p,spare:h},[...sn(p),...h?[h]:[]])}ink(e){if(this.worker&&ce())return this.post({type:`ink-init`,land:e}),{bake:(e,t,n)=>{if(!this.worker)return n();this.inkJobs.push({done:t,here:n});let r=this.inkSpares.pop();this.post({type:`ink`,inputs:e,spare:r},r&&on(r))}}}check(e,t,n){let{baker:r,out:i}=this.checker;i.dry=!1,r.bake(e.depth,e.under,e.round,i);let a=[`depth`,`base`,`signed`,`height`,`rows`,`near`,`lip`].filter(e=>!Z(X(i[e]),X(t[e])));i.wet!==t.wet&&a.push(`wet`),n&&!Z(X(e.flow),X(t.flow.field))&&a.push(`flow`),i.deepCount===t.deepCount&&Z(X(i.deep,i.deepCount),X(t.deep,t.deepCount))||a.push(`deep`),this.tally(a)}checkField(e,t,n,r){let{baker:i,out:a}=this.fieldChecker;a.by=void 0,i.bake(e,t,null,n,a);let o=[`depth`,`base`,`signed`,`height`,`velX`,`velZ`,`data`,`highBank`].filter(e=>!Z(X(a[e]),X(r[e]))).map(e=>`water.`+e);a.wet!==r.wet&&o.push(`water.wet`),this.checks.water++,this.tally(o)}tally(e){let t=this.checks;t.checked++,e.length&&(t.differ++,t.fields=[...new Set([...t.fields,...e])])}post(e,t=[]){try{this.worker.postMessage(e,oe(t))}catch{this.fail()}}fail(){this.worker?.terminate(),this.worker=void 0;for(let e of this.inkJobs.splice(0))e.here();for(let e of this.fieldJobs.splice(0))e.here();for(let e of this.jobs.splice(0))e.here()}},un=e=>e.field.buffer instanceof ArrayBuffer,X=(e,t=e.length)=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength*t/e.length),Z=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),dn=10,fn=class{thickness;moved;held;sight;near;rows;w;d;spread;constructor(e,t,n){this.w=e,this.d=t,this.thickness=new Float32Array(e*t),this.moved=new Uint8Array(h(e,t)),this.held=this.moved.slice(),this.sight=this.moved.slice(),this.near=this.moved.slice(),this.rows=new Int32Array(2*t),this.spread=Math.ceil((dn/n+2)/8)}look(e,t,n){let{w:r,d:i,thickness:a,moved:o,held:s,sight:c,near:l,rows:f,spread:p}=this,{depth:m,height:h,terrain:g}=e,_=Math.ceil(r/8),v=e.shown?.on;u(t,r,f,n),d(t,r,f,l),c.fill(0);for(let e=0;e<l.length;e++)if(l[e]){let t=e%_,n=(e-t)/_;for(let e=Math.max(0,n-p),r=Math.min(l.length/_-1,n+p);e<=r;e++)c.fill(1,e*_+Math.max(0,t-p),e*_+Math.min(_,t+p+1))}for(let e=0;e<c.length;e++){if(o[e]=0,!c[e]||!s[e]&&v&&!v[e])continue;let t=e%_*8,n=Math.floor(e/_)*8,l=Math.min(8,r-t),u=0;for(let s=n,c=Math.min(i,n+8);s<c;s++)for(let n=s*r+t,i=n+l;n<i;n++){let t=a[n];a[n]=m[n]>.004?Math.max(0,h[n]-g[n]):0,a[n]!==t&&(o[e]=1),a[n]&&(u=1)}s[e]=u}return this}},Q={film:.24,deep:.95,lip:.26,fizz:.62,rings:5.2,sheet:.003,lobes:.022},$={looks:5,first:.7,step:1.9,waves:.8,ripples:.9,climb:.45},pn=`
  uniform sampler2D uInk;
  /** Where the light comes from on the map, and how the lip at a pixel leans (set by the paint, read by the normal). */
  const vec2 waterSun=vec2(-.62,-.78);
  vec2 waterLean=vec2(0.);
  // Rings that run out from where shots land. xy: how the surface leans there, z: how much of a crest it is.
  vec3 landingRings(vec2 p){
    vec3 sum=vec3(0.);
    for(int i=0;i<uJetCount;i++){
      vec2 d=p-uJets[i];
      float r=length(d);
      if(r>${Q.rings})continue;
      float wave=sin(r*5.4-uTime*11.),fade=(1.-smoothstep(1.,${Q.rings},r))*smoothstep(.2,1.1,r);
      sum+=vec3(d/max(r,.01)*cos(r*5.4-uTime*11.),max(0.,wave*wave*wave))*fade;
    }
    return sum;
  }
`,mn=`
  vec2 p=vBoxPos.xz;
  vec4 sampleWater=texture2D(uField,p/uBox);
  // A dry high sample beside a pool may carry interpolated depth. Don't let it draw a polygon up the rock face.
  float grade=abs(normalize(cross(dFdx(vBoxPos),dFdy(vBoxPos))).y);
  if(grade<.64&&(sampleWater.a>0.||sampleWater.g<.12))discard;
  if(sampleWater.g<.12&&vBoxPos.y>sampleWater.r+sampleWater.g+.19)discard;

  vec3 toCam=transpose(mat3(viewMatrix))*normalize(vViewPosition);
  vec4 broad=texture2D(uInk,p*vec2(.021,.034)+uTime*vec2(.006,-.004));
  vec4 fine=texture2D(uInk,p*vec2(.062,.097)+.05*(broad.rg-.5)+uTime*vec2(-.011,.013));
  float chop=(broad.g-.5)*.7+(fine.r-.5)*.9;

  float raw=sampleWater.g;
  // A spill lies as a wide sheet a few hundredths deep that thins out evenly. Drawn to its last trace it is a stain with
  // no shape. So the drawn edge lies a little up the sheet, bent by fixed patches of the ground: a puddle with lobes that
  // draws in and breaks up as it soaks away. What is thinner shows as wet ground (wet-ground.ts).
  float shore=raw-uCut-${Q.sheet}-${Q.lobes}*(texture2D(uInk,p*.043).r-.5)-${Q.lobes}*.4*(texture2D(uInk,p*.11).a-.5);
  // Distance to the drawn edge, and the way there.
  vec2 across=vec2(dFdx(shore),dFdy(shore)),px=dFdx(p),py=dFdy(p);
  float turn=px.x*py.y-px.y*py.x;
  vec2 slope=abs(turn)>1e-9?vec2(across.x*py.y-across.y*px.y,across.y*px.x-across.x*py.x)/turn:vec2(0.);
  float steep=max(length(slope),.004);
  float edgeDist=shore/steep;
  vec2 outward=-slope/steep;

  // 0 in the sheet, 1 in a pool.
  pool=smoothstep(.15,${Q.film},vDepth);
  float inset=sampleWater.b;
  float bank=smoothstep(0.,4.2,inset+1.1*chop);
  float dk=smoothstep(.12,${Q.deep},vDepth)*(.16+.84*bank);
  float body=max(smoothstep(.0,${Q.film},vDepth),.62*smoothstep(.0,.022,shore));

  vec3 sheet=mix(vec3(.0,.54,.47),vec3(.0,.35,.50),body)*(.8+.45*broad.r);
  vec3 depths=mix(vec3(.004,.58,.47),vec3(.0,.140,.098),smoothstep(0.,1.,dk));
  // Long soft patches of lighter and darker water.
  depths*=.82+.5*broad.r+.55*chop;
  diffuseColor.rgb=mix(sheet,depths,pool);
  diffuseColor.a=mix(.24+.44*body,.34+.63*smoothstep(.02,.70,dk),pool);
  glow=0.;

  // The lip: the sheet ends in the round edge of a drop.
  float lip=(1.-smoothstep(0.,${Q.lip},edgeDist))*(1.-pool);
  waterLean=outward*lip*1.15;
  float lit=dot(outward,waterSun);
  float rimWidth=.004+.034*fine.a*smoothstep(-.6,.7,lit);
  float rim=(1.-smoothstep(rimWidth,rimWidth+.045,abs(edgeDist-.07)))*(1.-pool);
  float shadeSide=(1.-smoothstep(.0,.3,edgeDist))*smoothstep(-.3,.7,-lit)*(1.-pool);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.0,.16,.19),.75*shadeSide);
  diffuseColor.a=max(diffuseColor.a,.55*shadeSide);
  float rimLight=rim*(.13+.47*smoothstep(-.25,.8,lit+.9*(fine.r-.5)));

  // The net of light on the bed, seen through the slanted surface.
  vec2 bed=p-toCam.xz/max(toCam.y,.3)*max(vDepth,0.)*.75;
  float shallows=smoothstep(.014,.05,vDepth)*(1.-smoothstep(.2,.75,dk));
  if(shallows>.002){
    float netA=texture2D(uInk,bed*.062+.05*(fine.rg-.5)+uTime*vec2(.012,.007)).b;
    float netB=texture2D(uInk,bed*vec2(-.049,.055)+.05*(fine.ga-.5)+uTime*vec2(-.009,.011)).b;
    caus=smoothstep(.10,.85,min(netA,netB)*1.6)*shallows*.35;
  }
  sheen=mix(.08,.11,pool);

  // Sky in soft bands, and the sun in a few glints that come and go.
  vec3 rings=landingRings(p);
  waterLean+=rings.xy*.22;
  float sky=smoothstep(.46,.60,.62*broad.a+.38*fine.a+.10*rings.z);
  // Two pictures drifting past each other: a glint is where both have a crest, small and gone again.
  float glint=smoothstep(1.47,1.62,texture2D(uInk,p*vec2(.19,.43)+uTime*vec2(.031,.012)).g+texture2D(uInk,p*vec2(.23,.37)-uTime*vec2(.024,.017)).g)*smoothstep(.48,.64,broad.a);
  spark=(1.-pool)*(.05*sky+1.5*glint)+.34*rings.z*(1.-.4*pool)+.9*rimLight;

  if(pool>0.){
    // The bank across stands in the water upside down: the look up from here, followed over the land until it is higher.
    // Waves pull the picture apart, up and down more than sideways.
    vec2 away=-normalize(vec2(viewMatrix[0][2],viewMatrix[2][2])+vec2(0.,1e-4));
    float climb=${$.climb}*toCam.y/max(length(toCam.xz),.25),wall=0.,crown=0.;
    vec2 along=vec2(dot(p,vec2(away.y,-away.x)),dot(p,away));
    vec4 wave=texture2D(uInk,along*vec2(.045,.21)+uTime*vec2(.004,.017));
    vec4 ripple=texture2D(uInk,along*vec2(.13,.62)+uTime*vec2(-.009,.031));
    float throwBy=${$.waves}*(wave.g-.5)+${$.ripples}*(ripple.g-.5);
    for(int i=0;i<${$.looks};i++){
      float far=min(${9 .toFixed(1)},(${$.first}+${$.step}*float(i))*(1.+throwBy));
      float over=texture2D(uField,(p+away*far+vec2(away.y,-away.x)*.5*(fine.g-.5))/uBox).r-vBoxPos.y-far*climb;
      float hit=smoothstep(-.1,.9,over);
      crown=mix(crown,1.-smoothstep(.5,1.2,over),hit*(1.-wall));
      wall=max(wall,hit);
    }
    // Sky between the banks: blue patches, drawn out along the waves.
    float open=smoothstep(.50,.62,.46*broad.a+.24*wave.r+.30*ripple.a)*(1.-wall);
    diffuseColor.rgb*=1.-.8*wall;
    diffuseColor.a=mix(diffuseColor.a,.96,.7*wall);
    poolLight=pool*(mix(vec3(.31,.095,.026),vec3(.12,.17,.02),crown)*wall*(.35+.7*wave.a+.6*ripple.r)+vec3(.0,.105,.20)*open);
    spark+=pool*2.4*glint;
    // Where the pool laps at its bank: a thin bright line, and a second one that comes and goes behind it.
    float lap=inset+.55*(fine.r-.5)+.18*sin(uTime*1.3+6.*broad.r);
    float line=(1.-smoothstep(.05,.14,abs(lap-.16)))*smoothstep(.34,.62,fine.a+.25*broad.g);
    float after=(1.-smoothstep(.05,.22,abs(lap-.95-.3*sin(uTime*.9+4.*broad.a))))*smoothstep(.52,.72,fine.g);
    spark+=pool*(.50*line+.10*after);
    // Worn stones under the clear margin. A Mortar can land on top of black goo: there is no bed to see there.
    float margin=pool*(1.-smoothstep(.18,.65,dk));
    if(margin>.12&&texture2D(uBlack,p/uBox).g<uCut){
      vec2 pebble=bed*vec2(1.71,2.13)+.5*(fine.rg-.5);
      vec2 key=cHash(floor(pebble)),offset=fract(pebble)-.5+.27*(key-.5);
      float stone=length(offset)*mix(2.4,4.,key.x);
      float cover=(1.-smoothstep(.76,1.,stone))*smoothstep(.24,.91,key.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.95,.58)*(.19+.26*dot(offset,vec2(-1.))),cover*margin*.55);
    }
  }
  diffuseColor.a=max(diffuseColor.a,clamp(spark,0.,.86));

  // White fizz along the goo it eats at. Only looked for near an edge; WaterSeam draws the bubbles.
  if(edgeDist<${Q.fizz}){
    vec2 dx=vec2(.89,0.);
    float black=max(max(texture2D(uBlack,(p+dx.xy)/uBox).g,texture2D(uBlack,(p-dx.xy)/uBox).g),
                    max(texture2D(uBlack,(p+dx.yx)/uBox).g,texture2D(uBlack,(p-dx.yx)/uBox).g));
    float touch=smoothstep(.003,.056,black)*(1.-smoothstep(.05,${Q.fizz},edgeDist));
    float froth=texture2D(uInk,p*.31+uTime*vec2(.03,-.05)).g;
    foamK=touch*(.35+.65*smoothstep(.36,.62,froth));
  }
  // White water where a shot lands: churned, thickest in the middle, torn at its edge. One answer where several overlap.
  float nearest=2.6;
  for(int i=0;i<uJetCount;i++){vec2 delta=p-uJets[i];nearest=min(nearest,dot(delta,delta));}
  if(nearest<2.6){
    float core=1.-smoothstep(.1,1.6,sqrt(nearest));
    float churn=texture2D(uInk,p*.19+uTime*vec2(.21,-.13)).g*.55+texture2D(uInk,p*.33-uTime*vec2(.17,.24)).r*.45;
    foamK=max(foamK,smoothstep(.62,.95,churn+.62*core));
    caus*=1.-core;
  }
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.99,1.),foamK);
  diffuseColor.a=max(diffuseColor.a,foamK*.92);
  // A clean edge, one pixel soft.
  diffuseColor.a*=smoothstep(0.,1.5*length(px),edgeDist);
`,hn=`
  if(uFoam>0.)normal=normalize(normal+(viewMatrix*vec4(waterLean.x,0.,waterLean.y,0.)).xyz);
`,gn=`
vec3 _m289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 _m289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 _perm(vec4 x){return _m289(((x*34.0)+10.0)*x);}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=_m289(i);
  vec4 p=_perm(_perm(_perm(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=inversesqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`,_n=`
         // Smooth (cubic B-spline) read of the field from 4 bilinear reads (Sigg and Hadwiger). A plain
         // bilinear read bends at every sample, which shows as jagged lines in a mirror-glossy surface.
         vec4 cubicField(sampler2D map,vec2 xz){
           vec2 tex = xz / uBox / uTexel - 0.5;
           vec2 i = floor(tex);
           vec2 f = tex - i;
           vec2 f2 = f * f, f3 = f2 * f;
           vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0;
           vec2 w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0;
           vec2 w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0;
           vec2 w3 = f3 / 6.0;
           vec2 g0 = w0 + w1, g1 = w2 + w3;
           vec2 h0 = (i - 0.5 + w1 / g0) * uTexel;
           vec2 h1 = (i + 1.5 + w3 / g1) * uTexel;
           return g0.y * (g0.x * texture2D(map, h0) + g1.x * texture2D(map, vec2(h1.x, h0.y)))
                + g1.y * (g0.x * texture2D(map, vec2(h0.x, h1.y)) + g1.x * texture2D(map, h1));
         }
         vec4 field(vec2 xz){return cubicField(uField,xz);}
`,vn={color:263432,roughness:.1,clearcoat:1,envMapIntensity:2.6,opacity:1,emissive:0,emissiveIntensity:0,swell:.14,fold:.24,ripple:.06,flow:1,veins:1,cut:.012,sunGlint:.06,round:.3,res:3},yn={color:2280392,roughness:.05,clearcoat:1,envMapIntensity:2.2,opacity:.78,emissive:0,emissiveIntensity:.12,shallow:1423273,deep:22859,foam:1,swell:.05,fold:0,ripple:.45,flow:2.2,veins:0,cut:.01,sunGlint:.3,round:0,res:2},bn={gloom:[1,1.5,2,3],water:[1,1,2,2]},xn=.68,Sn=null,Cn=()=>Sn??=fe(It(256),256),wn=[0,1,2,3].map(e=>new Uint32Array(Uint8Array.from({length:4},(t,n)=>n===e?255:0).buffer)[0]);function Tn(e,t,n,r,i){return e[t]*(1-r)*(1-i)+e[t+1]*r*(1-i)+e[t+n]*(1-r)*i+e[t+n+1]*r*i}var En=class{w;d;spacing;terrain;mesh;field;data;depth;hasDepth=!1;velX;velZ;base;signed;baker;motion;parts;get shown(){return this.motion?.shown}snapshots;thread;fields;own;get height(){return(this.motion??this.own).height}tiles;fieldThread;latest;get highBank(){return this.hasDepth&&this.look.foam?this.own?.highBank:void 0}uniforms;pigment;card;round;look;obsidian;envBox=null;constructor(e,t,n,i,a,o=null,s){this.obsidian=s,this.w=e,this.d=t,this.spacing=n,this.terrain=i,this.round=a.round,this.look=a,this.baker=new m(e,t,i);let c=s?.ease;this.velX=c?.velX??new Float32Array(e*t),this.velZ=c?.velZ??new Float32Array(e*t),this.data=c?.data??new Uint16Array(e*t*4),this.depth=c?.depth??new Float32Array(e*t),this.base=c?.base??new Float32Array(e*t),this.signed=c?.signed??new Float32Array(e*t),this.field=new O(this.data,e,t,_,T),this.field.magFilter=this.field.minFilter=S,this.field.wrapS=this.field.wrapT=w,this.field.needsUpdate=!0;let l=e*n,u=t*n;this.tiles=new Ae(e,t,n,i,this.data,a.res,s?xn:0,s?.ease.marks),s?this.snapshots=new Jt(e,t,n,i,this.baker):(this.fields=new Ht(e,t,n,i,a.round,!!a.foam,this.baker),this.own=Rt(e,t,{depth:this.depth,base:this.base,signed:this.signed,velX:this.velX,velZ:this.velZ,data:this.data})),s&&(this.motion=new Xt(e,t,n,i,s)),this.parts=new g(this.field);let d=e=>!!s&&r&&e<=1,p=d(ue(`gloom`));le(`gloom`,e=>(this.detail(e),d(e)===p?void 0:`later`));let h=new A({color:a.color,roughness:a.roughness,metalness:0,clearcoat:p?0:a.clearcoat,clearcoatRoughness:.06,envMap:o,envMapIntensity:a.envMapIntensity,transparent:a.opacity<1,opacity:a.opacity,emissive:a.emissive,emissiveIntensity:a.emissiveIntensity});this.uniforms={uField:{value:this.field},uBlack:{value:null},uRipple:{value:Cn()},uInk:{value:a.foam?pe():null},uBox:{value:new k(l,u)},uTexel:{value:new k(1/e,1/t)},uTile:this.tiles.size,uTime:{value:0},uSwell:{value:a.swell},uFold:{value:a.fold},uRippleK:{value:a.ripple},uFlow:{value:a.flow},uVeins:{value:a.veins},uCut:{value:a.cut},uSunGlint:{value:a.sunGlint},uRound:{value:a.round},uShallow:{value:new C(a.shallow??a.color)},uDeep:{value:new C(a.deep??a.color)},uFoam:{value:a.foam??0},uJetCount:{value:0},uJets:{value:Array.from({length:12},()=>new k)},uEmber:{value:new C(0xf2701f)},uEmberDeep:{value:new C(0xc2361b)}},h.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms),s?Dt(e,s,_n,this.envBox,p):(e.vertexShader=`uniform sampler2D uField; uniform vec2 uBox; uniform vec2 uTexel; uniform float uTime; uniform float uSwell; uniform float uFold; uniform float uRound;
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel; varying vec3 vEnvWorld;
         ${ke}
         ${gn}
         float swellAt(vec2 xz, float depth){
           float a = uSwell * smoothstep(0.04, 0.6, depth);
           return a * (snoise(vec3(xz * 0.2, uTime * 0.16)) + 0.25 * snoise(vec3(xz * 0.55 + 7.0, uTime * 0.27)));
         }
         // Rolling folds: round pillows split by creases (noise.ts has the same on the CPU). They ride
         // the goo's flow: two copies drift with it, each restarting while it is faded out (a flow map).
         float foldNoise(vec2 p){
           vec2 w = vec2(snoise(vec3(p * 0.45, uTime * 0.05)), snoise(vec3(p * 0.45 + 11.0, uTime * 0.05)));
           return snoise(vec3(p + w * 0.35, uTime * 0.07));
         }
         const float FOLD_T = 4.0;
         float foldAt(vec2 xz, float depth, vec2 vel){
           if (uFold <= 0.0) return 0.0;
           float a = uFold * smoothstep(0.1, 0.65, depth);
           vec2 p = xz * 0.22;
           vec2 v = clamp(vel, vec2(-1.5), vec2(1.5)) * 0.22 * FOLD_T;
           float ph0 = fract(uTime / FOLD_T);
           float ph1 = fract(uTime / FOLD_T + 0.5);
           float w0 = 1.0 - abs(2.0 * ph0 - 1.0);
           float n = foldNoise(p - v * ph0) * w0 + foldNoise(p - v * ph1) * (1.0 - w0);
           float b = 1.0 - sqrt(n * n + 0.05); // a rounded crease, not a cusp (a cusp ruffles the normals)
           return a * (1.0 - b * b - 0.45);
         }
         const float BEAD_FOOT = ${f.toFixed(3)};
         float bead(float s){ if (uRound <= 0.0) return s; return s > 0.0 ? sqrt(s * (s + uRound) + BEAD_FOOT * BEAD_FOOT) - BEAD_FOOT : s * uRound / (2.0 * BEAD_FOOT); }
         ${_n}
         float surfAt(vec2 xz){ vec4 f = field(xz); return f.r + bead(f.g) + swellAt(xz, f.g) + foldAt(xz, f.g, f.ba); }
        `+e.vertexShader.replace(`#include <beginnormal_vertex>`,`vec2 xz = tileAt();
             vec4 fld = field(xz);
             vDepth = fld.g; vVel = ${this.look.foam?`vec2(0.)`:`fld.ba`}; vBoxPos = vec3(xz.x, 0.0, xz.y);
             float e = 0.1;
             float h0 = fld.r + bead(fld.g) + swellAt(xz, fld.g) + foldAt(xz, fld.g, fld.ba);
             float hx = surfAt(xz + vec2(e, 0.0)) - h0;
             float hz = surfAt(xz + vec2(0.0, e)) - h0;
             vec3 objectNormal = normalize(vec3(-hx, e, -hz));`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(xz.x, h0, xz.y);
             vBoxPos.y = transformed.y;
             vEnvWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=`uniform sampler2D uRipple; uniform sampler2D uField; uniform sampler2D uBlack; uniform vec2 uBox; uniform float uTime; uniform float uRippleK; uniform float uFlow; uniform float uVeins; uniform float uCut; uniform float uSunGlint;
         uniform vec3 uEmber; uniform vec3 uEmberDeep; uniform vec3 uShallow; uniform vec3 uDeep; uniform float uFoam; uniform int uJetCount; uniform vec2 uJets[12];
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel;
         ${gn}
         vec2 cHash(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
         ${pn}
        `+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
 if (texture2D(uField, vBoxPos.xz / uBox).g < uCut) discard;`).replace(`#include <color_fragment>`,`#include <color_fragment>
             vec3 poolLight=vec3(0.);
             float pool = 0.0;
             float spark = 0.0;
             float foamK = 0.0;
             float glow = 1.0;
             float sheen = 1.0;
             float caus = 0.0;
             if (uFoam > 0.0) {
               ${mn}
             }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
             // the sun on a mirror-smooth swell is hundreds of times brighter than the screen; keep a few glints, not a carpet
             float sun=uSunGlint*(1.-.87*pool);
             reflectedLight.directSpecular *= sun;
             reflectedLight.indirectSpecular *= sheen;
             #ifdef USE_CLEARCOAT
               clearcoatSpecularDirect *= sun;
               clearcoatSpecularIndirect *= sheen;
             #endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
             {
               // ripples that drift with the flow (two phases, cross-faded)
               vec2 vel = clamp(vVel, vec2(-3.0), vec2(3.0)) * uFlow;
               float t = uTime * 0.35;
               float p0 = fract(t), p1 = fract(t + 0.5);
               vec2 uv = vBoxPos.xz * 0.12;
               vec3 r0 = texture2D(uRipple, uv - vel * p0 * 0.35).xzy * 2.0 - 1.0;
               vec3 r1 = texture2D(uRipple, uv * 1.0 + 0.37 - vel * p1 * 0.35).xzy * 2.0 - 1.0;
               vec3 r = mix(r0, r1, abs(p0 * 2.0 - 1.0));
               vec3 r2 = texture2D(uRipple, vBoxPos.xz * 0.3 + vec2(uTime * 0.013, -uTime * 0.009)).xzy * 2.0 - 1.0;
               float k = uRippleK * smoothstep(0.0, 0.25, vDepth);
               k*=1.-.72*pool;
               vec3 dW = vec3(r.x + r2.x * 0.4, 0.0, r.z + r2.z * 0.4) * k;
               normal = normalize(normal + (viewMatrix * vec4(dW, 0.0)).xyz);
               ${hn}
             }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
             totalEmissiveRadiance *= (1.0 - foamK) * glow;
             totalEmissiveRadiance += poolLight+vec3(.83,.97,1.)*spark;
             totalEmissiveRadiance += vec3(0.85, 0.97, 1.0) * caus * (1.0 - foamK) * 0.62;
             if (uVeins > 0.0) {
               // faint ember veins under the surface of deep goo
               float n = snoise(vec3(vBoxPos.xz * 0.21, uTime * 0.04));
               float vein = pow(1.0 - abs(n), 40.0);
               float patchy = smoothstep(0.25, 0.7, snoise(vec3(vBoxPos.xz * 0.11 + 5.0, uTime * 0.02)));
               float deep = smoothstep(0.45, 1.2, vDepth);
               totalEmissiveRadiance += mix(uEmberDeep, uEmber, vein) * vein * patchy * deep * 0.5 * uVeins;
             }`),this.pigment&&Ot(e),this.envBox&&Se(e,this.envBox))},h.customProgramCacheKey=()=>`fluid-surface-${s?p?`light`:`obsidian`:a.veins>0?`goo`:`water`}${this.envBox?`-box`:``}${this.pigment?`-friendly`:``}`,this.mesh=new D(this.tiles.detail(this.corners(ue(`gloom`))),h),this.mesh.name=s?`Gloom / surface`:`Fluid / surface`,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=a.opacity<1?2:0}colorLiquids(e,t,n,r,i){if(!e&&!this.pigment)return;let{w:a,d:o}=this;if(!this.pigment){let e=new Uint32Array(a*o),t=new O(new Uint8Array(e.buffer),a,o),n=new g(t);t.magFilter=t.minFilter=S,t.needsUpdate=!0,this.card&&n.sendBy(this.card),this.pigment={texels:e,parts:n,marks:new Uint8Array(n.changed.length),held:{lo:new Int32Array(o).fill(a),hi:new Int32Array(o).fill(-1)}},this.uniforms.uLiquid={value:t},this.uniforms.uGoodClock={value:0},this.uniforms.uGoodMotion={value:1},this.mesh.material.needsUpdate=!0}let{texels:s,parts:c,marks:l,held:{lo:u,hi:d}}=this.pigment;for(let n=0;n<o;n++){let r=e?i?i.lo[n]:0:a,o=e?i?i.hi[n]:a-1:-1;for(let i=Math.min(r,u[n]),f=Math.max(o,d[n]),p=n*a+i;i<=f;i++,p++){let r=e&&t[p]>.001?wn[(e[p]+3)%4]:0;s[p]!==r&&(s[p]=r,l[Math.floor(n/8)*c.across+Math.floor(i/8)]=1)}u[n]=r,d[n]=o}c.mark(l),l.fill(0),this.uniforms.uGoodClock.value=r?0:n,this.uniforms.uGoodMotion.value=+!r}animateLiquids(e,t){this.pigment&&(this.uniforms.uGoodClock.value=t?0:e,this.uniforms.uGoodMotion.value=+!t)}setEnv(e,t=null){let n=this.mesh.material;n.envMap=e,this.envBox=t,n.needsUpdate=!0}contactWith(e){this.uniforms.uBlack.value=e.field}setJet(e,t,n){this.uniforms.uJetCount.value=0,e&&this.addJet(t,n)}addJet(e,t){let n=this.uniforms.uJets.value,r=this.uniforms.uJetCount;r.value<n.length&&n[r.value++].set(e,t)}set time(e){this.uniforms.uTime.value=e}bakeOffThread(e,t=!1){return this.motion?this.thread?!0:!e&&typeof Worker>`u`?!1:(this.thread=e??new ln(this.w,this.d,this.spacing,this.terrain,t,this.obsidian.ease.snapshots,this.obsidian.ease.bench),!0):this.fieldThread?!0:(this.fieldThread=e?.fields?.(this.w,this.d,this.spacing,this.terrain,this.round,!!this.look.foam),this.fieldThread&&this.bakeHere(new Float32Array(this.w*this.d),null,null),!!this.fieldThread)}whenBaked(e){let t=this.latest;!t||t.shown?e():t.then.push(e)}get bakes(){return this.thread}get bakeChecks(){return this.thread?.checks}get baking(){return(this.thread??this.fieldThread)?.pending??0}bake(e,t,n,r=!1,i,a,o={}){if(this.motion){let i=this.motion,s=this.snapshots,c=e=>{this.hasDepth=e,r&&e||this.publish(!0),a?.()},l=()=>c(i.accept(s,e,t,n,this.round,r));this.thread?this.thread.bake(e,t,this.round,(e,t=n??void 0)=>c(i.adopt(e,t??null,r)),l,o.at,n):l();return}let s=this.latest={shown:!1,then:[]},c=()=>{s.shown=!0,a?.();for(let e of s.then)e()},l=()=>{this.bakeHere(e,t,n,i,o),c()};this.fieldThread&&!n?this.fieldThread.bake(e,t,i,this.own,(e,t)=>{this.show(t),c()},l,o.at,o.moved):l()}bakeHere(e,t,n,r,i={}){let a=this.fields;a.bake(e,t,n,r,this.own,i.at,i.moved),this.show(a.did)}show(e){this.hasDepth=this.own.wet,this.parts.mark(e),this.tiles.changed(e),this.tiles.settle()}present(e,t){this.motion?.advance(e,t)&&this.publish()}publish(e=!1){let{touched:t}=this.obsidian.ease;this.parts.mark(t,e),this.tiles.changed(t),t.fill(0),this.tiles.settle()}sendBy(e){this.card=e,this.parts.sendBy(e),this.obsidian?.parts.sendBy(e),this.pigment?.parts.sendBy(e)}send(e){this.parts.send(e),this.obsidian?.parts.send(e),this.pigment?.parts.send(e)}corners(e){return Math.min(this.look.res,bn[this.obsidian?`gloom`:`water`][e])}detail(e){this.mesh.geometry=this.tiles.detail(this.corners(e))}aim(e){return this.tiles.aim(e,this.mesh.matrixWorld)}drawnThickness(e){for(let t=0;t<e.length;t++)e[t]=this.depth[t]>.004?Math.max(0,this.height[t]-this.terrain[t]):0;return e}topAt(e,t){let n=this.uniforms.uTime.value,r=this.sample(this.signed,e,t),i=this.sample(this.velX,e,t),a=this.sample(this.velZ,e,t);return this.obsidian?this.sample(this.base,e,t)+vt(e,t,r,n,i,a,this.obsidian.displacement(e,t),this.obsidian.surge.value):this.sample(this.height,e,t)+jt(e,t,r,n,this.look.swell)+Ft(e,t,r,n,this.look.fold,i,a)}tops(e,t,n){let{w:r,velX:i,velZ:a,signed:o}=this;for(let s=0;s<n;s++){let n=t[s],c=e[n+5]|0,l=e[n+6],u=e[n+7];e[n+5]=Tn(o,c,r,l,u),e[n+6]=Tn(i,c,r,l,u),e[n+7]=Tn(a,c,r,l,u)}gt(e,t,n,this.uniforms.uTime.value,this.obsidian.surge.value)}flowAt(e,t,n){return n.set(this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}foldShare(e,t){return this.look.fold<=0?0:Ft(e,t,1,this.uniforms.uTime.value,1,this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}sample(e,t,n){let r=Math.min(Math.max(t/this.spacing-.5,0),this.w-1.001),i=Math.min(Math.max(n/this.spacing-.5,0),this.d-1.001),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*this.w+a,u=e[l],d=e[l+1],f=e[l+this.w],p=e[l+this.w+1];if(!Number.isFinite(u+d+f+p)&&e===this.height){let e=this.sample(this.terrain,t,n)-.2;return((Number.isFinite(u)?u:e)*(1-s)+(Number.isFinite(d)?d:e)*s)*(1-c)+((Number.isFinite(f)?f:e)*(1-s)+(Number.isFinite(p)?p:e)*s)*c}return u*(1-s)*(1-c)+d*s*(1-c)+f*(1-s)*c+p*s*c}};export{Tn as a,rn as c,yt as d,xt as f,me as g,he as h,yn as i,en as l,_e as m,En as n,fn as o,ge as p,vn as r,cn as s,_n as t,mt as u};