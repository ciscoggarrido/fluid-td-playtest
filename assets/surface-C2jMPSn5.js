//# allFunctionsCalledOnLoad
import{$r as e,A as t,Ja as n,Rn as r,T as i,U as a,V as o,Yt as s,ar as c,ft as l,io as u,j as d,jr as f,mt as p,no as m,pr as h,ro as g,tr as _}from"./three.core-DYovrwfO.js";import{t as v}from"./cinder-ember-DYJ4qcLw.js";import{c as y,n as b}from"./three.module-DywH7xFp.js";import{c as x,l as S,n as C,o as w,s as T}from"./snapshot-memory-BwsDppZc.js";import{n as E}from"./polish-GFR3CEtE.js";import{n as D,t as ee}from"./water-ink-QiVVVxMf.js";function te(){let e;return t=>{e&&(e.initMessageEvent(e.type,!1,!1,null),e.data),e=t}}function ne(e){e.fragmentShader=`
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
      }else totalEmissiveRadiance *= (1.0 - foamK) * glow;`)}var O=(e=>!!e.document&&new URLSearchParams(e.location?.search??``).get(`goolook`)===`1`)(globalThis),re=Array.from({length:6},()=>new u(0,0,0,0)),k={gooFires:{value:re},gooFirePower:{value:new Float32Array(6)},gooClock:{value:0}};function ie(e,t){k.gooClock.value=t;let n=e.filter(e=>e.power>.02&&e.tall>.5),r=k.gooFirePower.value;n.length>6&&(n.sort((e,t)=>t.tall*t.power-e.tall*e.power).length=6),re.forEach((e,t)=>{let i=n[t];i?e.set(i.x,i.y+i.tall*ae.middle,i.z,i.tall):e.set(0,0,0,0),r[t]=i?.power??0})}var ae={middle:.5,high:.46,wide:.17},oe=e=>e.toFixed(3),se=`
#ifndef GOO_NAVY
#define GOO_NAVY
  vec3 gooNavy(vec3 c){
    float l=dot(c,vec3(.25,.62,.13));
    return mix(vec3(.62,.80,2.0)*l*(.30+.70*smoothstep(.0,.05,l)),c,smoothstep(.10,.55,l));
  }
  // The navy of a calm pool: it drifts slowly between a deep and a fuller blue, so wide goo is never one flat tone.
  vec3 gooDeep(vec2 at){
    float drift=.5+.25*sin(at.x*.061+1.4*sin(at.y*.043+.6))+.25*sin(at.y*.079-at.x*.027+1.1*sin(at.x*.037));
    return mix(vec3(.0012,.0034,.0150),vec3(.0031,.0090,.0370),drift*drift*(3.-2.*drift));
  }
  vec3 gooSatin(vec3 n){
    // The slope that looks up and to the left takes the light, wide and soft, brightest a little below the crest.
    float s=dot(n.xz,vec2(-.72,-.69)),t=dot(n.xz,vec2(-.80,.60));
    return vec3(.009,.018,.066)*smoothstep(.02,.34,s)*(1.-.6*smoothstep(.45,.9,s))+vec3(.005,.010,.040)*smoothstep(.06,.40,t);
  }
#endif
`,ce=`
  uniform vec4 gooFires[6];
  uniform float gooFirePower[6],gooClock;
  // A steep little slope would catch one lost spark of a Spire far off: only what lies fairly level mirrors them.
  float gooLevel(vec3 n){return smoothstep(.80,.96,n.y);}
  // What mirrors a fire is the lie of the goo, not its small folds: they broke loose sparks off the streak.
  // Where fire shows, the navy under it goes out, or its dim red ends turn purple.
  vec3 gooOver(vec3 navy,vec3 fire){return navy*(1.-min(1.,7.*fire.r))+fire;}
  vec3 gooLie(vec3 n){return normalize(vec3(.35*n.x,max(.2,n.y),.35*n.z));}
  float gooGrain(vec2 p){
    vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);
    vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5453);
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
  }
  vec3 gooFireIn(vec3 at,vec3 r){
    vec3 sum=vec3(0.);
    for(int i=0;i<6;i++){
      vec4 f=gooFires[i];
      if(f.w<=0.)break;
      vec3 d=f.xyz-at;float far=length(d.xz);
      if(far>2.4*f.w)continue;
      vec3 hit=(at+r*max(0.,dot(d,r))-f.xyz)/f.w;
      float across=length(hit.xz)/${oe(ae.wide)},up=hit.y/${oe(ae.high)};
      float hot=exp(-1.5*across*across)*(1.-smoothstep(.30,1.05,abs(up)))*(1.-smoothstep(1.3*f.w,2.4*f.w,far));
      if(hot<.02)continue;
      // Broken into short soft dashes across the way to the Spire. They stand round it, so they don't swim when the camera moves.
      float turn=atan(d.z,d.x)*max(f.w,far)*.5;
      float dash=.62*gooGrain(vec2(turn*.42+gooClock*.10,far*2.1+gooClock*.16))+.38*gooGrain(vec2(turn*.95-gooClock*.13,far*4.6-gooClock*.11));
      float lit=hot*smoothstep(.62-.42*hot,.98-.42*hot,dash);
      sum+=gooEmber(.10+.80*lit)*smoothstep(.0,.55,lit)*gooFirePower[i];
    }
    return sum;
  }
`,le=(e,t,n=`0.`,r=`1.`)=>`
  {vec3 own=max(vec3(0.),outgoingLight-totalEmissiveRadiance),eye=transpose(mat3(viewMatrix))*normalize(vViewPosition);
   vec3 deep=gooDeep(${t}.xz),skin=mix(deep,.32*deep+.72*gooNavy(own)+.9*gooSatin(${e}),${r});
   outgoingLight=totalEmissiveRadiance+mix(gooOver(skin,${r}*gooFireIn(${t},reflect(-eye,gooLie(${e})))*gooLevel(${e})),${n===`0.`?`own`:`own*(1.-`+n+`)`},${n});}
`;function ue(e){Object.assign(e.uniforms,k)}var de=v+`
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
`,fe=`
  {vec3 lit=max(vec3(0.),outgoingLight-totalEmissiveRadiance);float l=max(lit.r,max(lit.g,lit.b));outgoingLight=totalEmissiveRadiance+lit/(1.+1.7*l*l/(.12+l));}`,pe=(e=`0.`)=>`
  {vec3 own=max(vec3(0.),outgoingLight-totalEmissiveRadiance);outgoingLight+=(dot(own,vec3(.30,.50,.20))*vec3(.80,.86,1.62)-own)*(1.-${e});}`;function me(e,t){e.uniforms.uEnvMin={value:t.min},e.uniforms.uEnvMax={value:t.max},e.uniforms.uEnvCentre={value:t.centre};let n=b.envmap_physical_pars_fragment.replace(`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );`,`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
     {
       vec3 rmax = ( uEnvMax - vEnvWorld ) / reflectVec;
       vec3 rmin = ( uEnvMin - vEnvWorld ) / reflectVec;
       vec3 rf = max( rmax, rmin );
       float fa = min( min( rf.x, rf.y ), rf.z );
       reflectVec = normalize( vEnvWorld + reflectVec * fa - uEnvCentre );
     }`);e.fragmentShader=`uniform vec3 uEnvMin; uniform vec3 uEnvMax; uniform vec3 uEnvCentre; varying vec3 vEnvWorld;
`+e.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,n)}var A=.07;function he(e,t){return t<=0?e:e>0?Math.sqrt(e*(e+t)+A*A)-A:e*t/(2*A)}var ge=2,_e=8,ve=16,ye=64,be=90,xe=255,Se=new WeakMap;function Ce(e,t,n){let r=Se.get(n);if(r?.w===e)return r.shelves;let i=new Uint8Array(e*t),a=(e,t,r)=>{Math.abs(n[t]-n[e])<=.2&&(i[e]|=1<<r,i[t]|=1<<7-r)};for(let n=0,r=0;n<t;n++)for(let i=0;i<e;i++,r++)i+1<e&&a(r,r+1,4),n+1!==t&&(i&&a(r,r+e-1,5),a(r,r+e,6),i+1<e&&a(r,r+e+1,7));return Se.set(n,{w:e,shelves:i}),i}var j=5;function M(e,t,n,r){let i=n.length/2;for(let e=0;e<i;e++)n[e*2]=(e+1)*t,n[e*2+1]=e*t;for(let a=0;a<i;a++){let o=a*t,s=r?r.lo[a]:0,c=r?r.hi[a]+1:t;for(;s<c&&e[o+s]===0;)s++;if(!(s>=c)){for(;e[o+c-1]===0;)c--;s=Math.max(0,s-j),c=Math.min(t,c+j);for(let e=Math.max(0,a-j);e<=Math.min(i-1,a+j);e++)n[e*2]=Math.min(n[e*2],e*t+s),n[e*2+1]=Math.max(n[e*2+1],e*t+c)}}}var N=3,P=(e,t)=>Math.ceil(e/8)*Math.ceil(t/8);function we(e,t,n,r,i=j){let a=e.length/t,o=Math.ceil(t/8),s=new Uint8Array(o);r.fill(0);for(let c=0;c<a;c++){let l=c*t,u=!1;for(let r=n[2*c],a=n[2*c+1];r<a;r++){if(e[r]===0)continue;let n=r-l;s[Math.max(0,n-i)>>N]=s[n>>N]=s[Math.min(t-1,n+i)>>N]=1,u=!0}if(u){for(let e=Math.max(0,c-i)>>N,t=Math.min(a-1,c+i)>>N;e<=t;e++)for(let t=0;t<o;t++)r[e*o+t]|=s[t];s.fill(0)}}}function F(e,t,n,r,i=1){let a=Math.ceil(t/8),o=0;for(let s=0,c=0;s<n;s+=8,c+=a){let l=o;for(let n=0;n<a;n++)if(e[c+n]===i){for(r[o++]=s*t+n*8;n+1<a&&e[c+n+1]===i;)n++;r[o++]=s*t+Math.min(t,(n+1)*8)}let u=o-l;for(let e=s+1;e<Math.min(n,s+8);e++)for(let e=0;e<u;e++,o++)r[o]=r[o-u]+t}return o}var Te=(e,t)=>2*t*Math.ceil(Math.ceil(e/8)/2),Ee=class{w;d;terrain;shelves;scratch;whole;constructor(e,t,n){this.w=e,this.d=t,this.terrain=n}bake(e,t,n,r,i){let{w:a,d:o}=this;i&&(M(e,a,i),this.dry(t,r,0,a*o));let s=i??(this.whole??=Int32Array.from({length:2*o},(e,t)=>(t+1>>1)*a));return this.over(e,t,n,r,s,s.length)}dry(e,t,n,r){let{terrain:i}=this,{base:a}=t;if(e)for(let t=n;t<r;t++)a[t]=i[t]+e[t]-.2;else for(let e=n;e<r;e++)a[e]=i[e]-.2;t.depth.fill(0,n,r),t.signed.fill(-.2,n,r),t.height.fill(-1/0,n,r)}over(e,t,n,r,i,a){if(!a)return!1;let{w:o,d:s,terrain:c}=this,{base:l,signed:u,height:d,depth:f}=r,p=o*s,m=this.shelves??=Ce(o,s,c),h=this.scratch??=new Float32Array(p).fill(-.2),g=!1;for(let t=0;t<a;t+=2)for(let n=i[t],r=i[t+1];n<r;n++){let t=e[n],r=m[n],i;if((r&be)===be)i=(t*4+e[n+1]+e[n-1]+e[n+o]+e[n-o])*.125;else{let a=t*4,s=4;r&ve&&(a+=e[n+1],s++),r&_e&&(a+=e[n-1],s++),r&ye&&(a+=e[n+o],s++),r&ge&&(a+=e[n-o],s++),i=a/s}f[n]=t>0?i:Math.min(i,0),f[n]!==0&&(g=!0)}for(let e=0;e<a;e+=2)for(let r=i[e],a=i[e+1],s=Math.floor(r/o)*o;r<a;r++){let e=t?c[r]+t[r]:c[r],i=f[r];if(i>.004){l[r]=e,u[r]=i,d[r]=e+he(i,n);continue}let a=-1/0,m=1/0,h=0,g=r>s?-1:0,_=+(r<s+o-1);for(let e=s?r-o:r,n=s<p-o?r+o:r;e<=n;e+=o)for(let n=e+g;n<=e+_;n++){if(f[n]<=.004)continue;let e=t?c[n]+t[n]:c[n];a=Math.max(a,e+f[n]),m=Math.min(m,e),h=Math.max(h,f[n])}a===-1/0?(l[r]=e-.2,u[r]=-.2):e>=a?(l[r]=m,u[r]=Math.max(.005,a-m-.04)):(l[r]=e,u[r]=-Math.max(h,.12)),d[r]=Math.min(e,a)-.12}let _=u,v=h;for(let e=0;e<4;e++){for(let e=0;e<a;e+=2)for(let t=i[e],n=i[e+1];t<n;t++){let e=t-o,n=t+o,r=m[t];if(r===xe){v[t]=(_[t]*4+_[e-1]+_[e]*2+_[e+1]+_[t-1]*2+_[t+1]*2+_[n-1]+_[n]*2+_[n+1])*.0625;continue}let i=_[t]*4,a=4;r&1&&(i+=_[e-1],a++),r&ge&&(i+=_[e]*2,a+=2),r&4&&(i+=_[e+1],a++),r&_e&&(i+=_[t-1]*2,a+=2),r&ve&&(i+=_[t+1]*2,a+=2),r&32&&(i+=_[n-1],a++),r&ye&&(i+=_[n]*2,a+=2),r&128&&(i+=_[n+1],a++),v[t]=i/a}let e=_;_=v,v=e}for(let e=0;e<a;e+=2){for(let t=i[e],r=i[e+1];t<r;t++)u[t]>0&&(d[t]=l[t]+he(u[t],n));h.fill(-.2,i[e],i[e+1])}return g}},De=48;function Oe(e,t,n){let r=e.length/t,i=0,a=0;for(let o=0,s=0;o<r;o++,s+=t)for(let r=0;r<t;r++){if(!e[s+r])continue;let c=r;for(;r+1<t&&e[s+r+1];)r++;let l=r+1,u=-1,d=l-c+De;for(let e=0;e<i;e+=4){let t=Math.min(n[e],c),r=(Math.max(n[e+2],l)-t)*(o+1-n[e+1])-(n[e+2]-n[e])*(n[e+3]-n[e+1]);r<d&&(d=r,u=e)}if(u<0?(n[i]=c,n[i+1]=o,n[i+2]=l,n[i+3]=o+1,i+=4):(n[u]=Math.min(n[u],c),n[u+2]=Math.max(n[u+2],l),n[u+3]=o+1),a+=d,a>=e.length+De)return-1}return i}var I=class{texture;changed;across;any=!1;memory;renderer=null;boxes=[];box=new i;constructor(e){let{data:t,width:n,height:r}=e.image;this.texture=e,this.memory=new l(t,n,r,e.format,e.type),this.across=Math.ceil(n/8),this.changed=new Uint8Array(P(n,r))}sendBy(e){this.renderer=e}mark(e){if(this.any=!0,!this.renderer){this.texture.needsUpdate=!0;return}let{changed:t}=this;for(let n=0;n<t.length;n++)t[n]|=e[n]}whole(){this.texture.needsUpdate=!0,this.any=!1,this.changed.fill(0)}send(){let{renderer:e,texture:t,memory:n,changed:r,boxes:i,box:a}=this;if(!this.any||!e)return;let o=Oe(r,this.across,i),{width:s,height:c}=t.image;if(o<0)this.whole();else{for(let r=0;r<o;r+=4)a.min.set(i[r]*8,i[r+1]*8),a.max.set(Math.min(s,i[r+2]*8),Math.min(c,i[r+3]*8)),e.copyTextureToTexture(n,t,a,a.min);this.any=!1,r.fill(0)}}},L=new Uint16Array(512),R=new Uint8Array(512);for(let e=0;e<256;e++){let t=e-127;t<-27?(L[e]=0,L[e|256]=32768,R[e]=R[e|256]=24):t<-14?(L[e]=1024>>-t-14,L[e|256]=1024>>-t-14|32768,R[e]=R[e|256]=-t-1):t<=15?(L[e]=t+15<<10,L[e|256]=t+15<<10|32768,R[e]=R[e|256]=13):t<128?(L[e]=31744,L[e|256]=64512,R[e]=R[e|256]=24):(L[e]=31744,L[e|256]=64512,R[e]=R[e|256]=13)}var ke=new Uint32Array(2048),z=new Uint32Array(64),Ae=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,ke[e]=t|n}for(let e=1024;e<2048;++e)ke[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)z[e]=e<<23;z[31]=0x47800000,z[32]=0x80000000;for(let e=33;e<63;++e)z[e]=0x80000000+(e-32<<23);z[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(Ae[e]=1024);var je=new Float32Array(1),Me=new Uint32Array(je.buffer);function B(e){je[0]=Math.max(-65504,Math.min(65504,e));let t=Me[0],n=t>>23&511;return L[n]+((t&8388607)>>R[n])}function Ne(e){let t=e>>10;return Me[0]=ke[Ae[t]+(e&1023)]+z[t],je[0]}function Pe(e,t){if((e&0x7fffffff)>0x477fe000)return B(t);let n=e>>23&511;return L[n]+((e&8388607)>>R[n])}var Fe=y({CODE:()=>Le,FROM:()=>Ie,SHARED_AT:()=>53}),Ie=`0e7be5a030c5be6679a2696da646eb36ea7332cfafe2b833a67536799feeced8`,Le=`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`,Re=y({CODE:()=>Be,FROM:()=>ze,SHARED_AT:()=>44}),ze=`c5108b914eecce8f3d1455cedfddb53c333293a1ab16f17463d14cbf860347a0`,Be=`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`,Ve=65536,He=.42,Ue=.46,We=.36,Ge=3,Ke=e=>{try{let t=[Fe,Re].map(({CODE:t,SHARED_AT:n})=>{let r=Uint8Array.from(atob(t),e=>e.charCodeAt(0));return e&&(r[n]=3),r});return t.every(e=>WebAssembly.validate(e))?t.map(e=>new WebAssembly.Module(e)):null}catch{return null}},qe=new Map,Je=e=>(qe.has(e)||qe.set(e,Ke(e)),qe.get(e)),Ye=class{base;signed;depth;velX;velZ;data;lip;toBase;toSigned;toDepth;toVel;toLip;runs;edge;texels;marks;feet;snapshots=[];to;w;d;across;loops=null;bits;constructor(e,t,n=!0){this.w=e,this.d=t,this.across=Math.ceil(e/8);let r=e*t,i=[[Float64Array,768],[Float32Array,r],[Float32Array,r],[Float32Array,r],[Float32Array,r],[Float32Array,r],[Uint16Array,4*r],[Float32Array,r],[Float32Array,r],[Float32Array,r],[Float32Array,r],[Float32Array,2*r],[Uint8Array,r],[Uint8Array,4*r],[Uint8Array,P(e,t)],[Int32Array,Te(e,t)],[Int32Array,r]],a=i.length,o=S(),s=n?Je(o):null;if(s&&o)for(let n=0;n<Ge;n++)i.push([Float32Array,r],[Float32Array,r],[Float32Array,r],[Float32Array,r],[Int32Array,2*t],[Uint8Array,P(e,t)],[Uint8Array,r],[Int32Array,r],[Float32Array,2*r],[Int32Array,2*t]);let c=([e,t])=>e.BYTES_PER_ELEMENT*t+15&-16,l=null,u=0;if(s){let e=Math.ceil((Ve+i.reduce((e,t)=>e+c(t),0))/Ve),t=new WebAssembly.Memory({initial:e,maximum:e,shared:o}),n=s.map(e=>new WebAssembly.Instance(e,{env:{memory:t}}).exports);u=Math.max(...n.map(e=>e.__heap_base.value))+15&-16,this.loops=Object.assign({},...n),l=t.buffer}let d=i.map(e=>{let[t,n]=e,r=new t(l??new ArrayBuffer(t.BYTES_PER_ELEMENT*n),l?u:0,n);return u+=c(e),r});[this.feet,this.base,this.signed,this.depth,this.velX,this.velZ,this.data,this.lip,this.toBase,this.toSigned,this.toDepth,this.toVel,this.toLip,this.texels,this.marks,this.runs,this.edge]=d,this.to={base:this.toBase,signed:this.toSigned,depth:this.toDepth,vel:this.toVel,lip:this.toLip},s&&o&&(this.snapshots=Array.from({length:Ge},(e,t)=>{let[n,r,i,o,s,c,l,u,f,p]=d.slice(a+10*t);return{depth:n,base:r,signed:i,height:o,rows:s,near:c,lip:l,deep:u,deepCount:0,wet:!1,dry:!1,flow:{field:f,held:p}}}));let f=e=>new Int32Array(e.buffer,e.byteOffset,e.length);this.bits={base:f(this.base),signed:f(this.signed),velX:f(this.velX),velZ:f(this.velZ)}}get fast(){return!!this.loops}aim({base:e,signed:t,depth:n,lip:r},i){let a=e=>!!this.loops&&e?.buffer===this.base.buffer,o=!a(e),s=!a(i),{toBase:c,toSigned:l,toDepth:u,toVel:d,toLip:f}=this;return this.to={...o?{base:c,signed:l,depth:u,lip:f}:{base:e,signed:t,depth:n,lip:r},vel:s?d:i},{fields:o,flow:s}}flatten(){this.lip.fill(0),this.toLip.fill(0),this.to.lip=this.toLip}surface(e,t,n){let{runs:r,base:i,signed:a,depth:o,velX:s,velZ:c,data:l,to:{base:u,signed:d,depth:f,vel:p},loops:m}=this;if(m){m.surface(r.byteOffset,e,t,+n,i.byteOffset,a.byteOffset,o.byteOffset,s.byteOffset,c.byteOffset,l.byteOffset,u.byteOffset,d.byteOffset,f.byteOffset,p.byteOffset);return}let h=Pe,{base:g,signed:_,velX:v,velZ:y}=this.bits;for(let m=0;m<e;m+=2)for(let e=r[m],b=r[m+1];e<b;e++){let r=p[2*e],m=p[2*e+1];(i[e]!==u[e]||a[e]!==d[e]||o[e]!==f[e]||s[e]!==r||c[e]!==m)&&(n?(i[e]=u[e],a[e]=d[e],o[e]=f[e],s[e]=r,c[e]=m):(i[e]+=(u[e]-i[e])*t,a[e]+=(d[e]-a[e])*t,o[e]+=(f[e]-o[e])*t,s[e]+=(r-s[e])*t,c[e]+=(m-c[e])*t),l[4*e]=h(g[e],i[e]),l[4*e+1]=h(_[e],a[e]),l[4*e+2]=h(v[e],s[e]),l[4*e+3]=h(y[e],c[e]))}}front(e,t){let{runs:n,lip:r,to:{lip:i},edge:a,loops:o}=this;if(o)return o.front(n.byteOffset,e,t,r.byteOffset,i.byteOffset,a.byteOffset);let s=0;for(let o=0;o<e;o+=2)for(let e=n[o],c=n[o+1];e<c;e++)(r[e]=t===1?i[e]:r[e]+(i[e]-r[e])*t)>=.5&&(a[s++]=e);return s}wipe(){let{texels:e,marks:t,runs:n,w:r,d:i,across:a,loops:o}=this;if(o)o.wipe(e.byteOffset,t.byteOffset,r,i,a);else for(let a=0,o=F(t,r,i,n);a<o;a+=2)e.fill(0,4*n[a],4*n[a+1])}edges(e){let{texels:t,marks:n,edge:r,lip:i,w:a,across:o,loops:s}=this;if(s)return s.edges(r.byteOffset,e,i.byteOffset,t.byteOffset,n.byteOffset,a,o);for(let s=0;s<e;s++){let e=r[s],c=Math.floor(e/a);t[4*e+3]=Math.round(i[e]),n[Math.floor(c/8)*o+Math.floor((e-c*a)/8)]=1}}press(e){let{texels:t,marks:n,feet:r,w:i,d:a,across:o,loops:s}=this;if(s)return s.press(t.byteOffset,n.byteOffset,i,a,o,r.byteOffset,e);for(let s=0;s<e*12;s+=12){let e=r[s],c=r[s+1],l=r[s+2],u=r[s+3],d=r[s+4],f=Math.max(0,Math.ceil(e-l)),p=Math.min(i-1,Math.floor(e+l)),m=Math.max(0,Math.ceil(c-l)),h=Math.min(a-1,Math.floor(c+l));for(let e=m>>3;e<=h>>3;e++)for(let t=f>>3;t<=p>>3;t++)n[e*o+t]=1;for(let n=m;n<=h;n++)for(let r=f;r<=p;r++){let a=((r-e)**2+(n-c)**2)/(l*l);if(a>=1)continue;let o=4*(n*i+r),s=(1-a)**2;t[o]=Math.max(t[o],255*u*s*s),t[o+3]=Math.max(t[o+3],88*d*s)}r[s+8]=Xe(t,i,r[s+5],r[s+6],r[s+7])}}};function Xe(e,t,n,r,i){let a=0;for(let o=0;o<2;o++)for(let s=0;s<2;s++){let c=(n+o*t+s)*4;a+=(e[c+1]*Ue-e[c+2]*He+e[c+3]*We)*(s?r:1-r)*(o?i:1-i)}return a/255}function Ze(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}var V=Ze,H={drop:.68,step:.36,wet:.028,full:.23,reach:2.24,neck:.22},Qe=.32;function $e(e,t){let n=[],r=(t,r)=>{e[t]>e[r]+.35&&n.push(t,r),e[r]>e[t]+.35&&n.push(r,t)};for(let n=0;n<e.length;n++)n%t&&r(n,n-1),n>=t&&r(n,n-t);return new Int32Array(n)}function et(e,t,n,r,i,a,o){for(let s=0;s<e.length;s+=2){let c=e[s],l=e[s+1];if(a[c]<=.004||a[l]<=.004||o[c]<=0||o[l]<=0)continue;let u=r[c]+o[c]-r[l]-o[l],d=.82*V(Math.min(a[c],a[l]),.004,.045);if(i[l]=Math.max(i[l],r[l]+u*d),u<H.drop)continue;let f=(l-c===1||c-l===1?Math.floor(c/t):c%t)*n,p=V(Math.sin(f*2.7+.9*Math.sin(f*1.35))+.34*Math.cos(f*4.83),-.32,1.08);if(!p)continue;let m=H.reach*p;for(let e=1;e*n<m;e++){let s=l+e*(l-c);if(s<0||s>=r.length||Math.abs(s%t-l%t)>e||a[s]<H.wet||o[s]<=0||r[s]-r[l]>H.step)break;let u=d*(1-V(e*n/m,H.neck,1))*V(a[s],H.wet,H.full),f=r[c]+o[c]-r[s]-o[s];i[s]=Math.max(i[s],r[s]+f*u)}}}function tt(e,t,n,r,i,a,o,s,c,l=c.length){let u=0,d=Math.max(1,Math.round(1.5/n));for(let n=0;n<l;n+=2)for(let l=c[n],f=c[n+1];l<f;l++){let n=a[l];if(n>.32&&i[l]>.32&&(s[u++]=l),n<=-.1||n>=.77)continue;let c=l%e,f=r[l],p=i[l],m=c>=d&&Math.abs(r[l-d]-f)<.2?i[l-d]:p,h=c+d<e&&Math.abs(r[l+d]-f)<.2?i[l+d]:p,g=l>=e*d&&Math.abs(r[l-e*d]-f)<.2?i[l-e*d]:p,_=l<e*(t-d)&&Math.abs(r[l+e*d]-f)<.2?i[l+e*d]:p,v=V(Math.max(m,h,g,_)-Math.max(0,n),.04,.33)*(1-V(n,.29,.77));v<.004||(o[l]=Math.round(255*v))}return u}var nt=.62,U=_.smoothstep,rt={depth:Qe,dent:.19,lip:.096,footprint:2.1,minimum:.73},W={from:.36,to:.6,step:.2,calm:.6},it=E?.34:.15,G={radius:1.38,depth:.39,rise:.075,release:.32,lip:.21},at=class{texture;field;surge={value:new m};w;d;spacing;waves=[];contacts=[];ledges;terrain;depth;ease;edgeCount=0;marks;parts;deep;deepCount=0;dirty=!1;lastDirty=!1;constructor(t,i,a){this.w=t,this.d=i,this.spacing=a,this.ease=new Ye(t,i),this.field=this.ease.texels,this.texture=new l(this.field,t,i,e,n),this.texture.magFilter=this.texture.minFilter=r,this.texture.needsUpdate=!0,this.parts=new I(this.texture),this.marks=this.ease.marks}drape(e,t,n,r){e===this.terrain&&this.ledges||(this.terrain=e,this.ledges=$e(e,this.w)),et(this.ledges,this.w,this.spacing,e,t,n,r)}rollFront(e,t,n,r){let i=this.ease.toLip.fill(0),a=this.deep=new Int32Array(t.length);this.depth=t,this.deepCount=r?tt(this.w,this.d,this.spacing,e,t,n,i,a,Int32Array.of(0,t.length)):0}takeFront(e,{depth:t,wet:n,deep:r,deepCount:i}){n&&e!==this.terrain&&(this.terrain=e,this.ledges=void 0),this.depth=t,this.deep=r,this.deepCount=i}presentFront(e,t){this.edgeCount=this.ease.front(e,t)}impact(e,t,n,r){if(!(n>0)||!Number.isFinite(e+t+n))return;let{w:i,d:a,spacing:o,depth:s,terrain:c}=this,l=Math.floor(e/o),u=Math.floor(t/o),d=u*i+l;if(l<0||l>=i||u<0||u>=a)return;let f=c?.[d]??0,p=0,m=0;if(s&&s[d]<.16){let n=1/0,r=Math.ceil(2.1/o);for(let d=Math.max(0,u-r);d<=Math.min(a-1,u+r);d++)for(let a=Math.max(0,l-r);a<=Math.min(i-1,l+r);a++){let r=d*i+a;if(s[r]<.08||c&&Math.abs(c[r]-f)>.35)continue;let l=(a+.5)*o-e,u=(d+.5)*o-t,h=l*l+u*u;if(h>2.1**2)continue;let g=h+2.7*(1-U(s[r],.08,.38));g>=n||(p=l,m=u,n=g)}if(n===1/0)return}this.waves.length>=32&&this.waves.shift(),this.waves.push({x:e,z:t,dx:p,dz:m,age:0,floor:f,amplitude:(r?.78:1)*(.67+.33*U(n,0,6))})}tear(e,t,n,r){let{w:i,d:a,spacing:o,terrain:s}=this,c=Math.floor(e/o),l=Math.floor(t/o);!Number.isFinite(e+t+n+r)||c<0||c>=i||l<0||l>=a||(this.waves.length>=32&&this.waves.shift(),this.waves.push({x:e,z:t,dx:0,dz:0,age:0,floor:s?.[l*i+c]??0,amplitude:.8,line:{x:n-e,z:r-t}}))}press(e,t,n,r=1){let i=this.contacts[e]??={x:t,z:n,strength:0,held:!1,weight:r};(t-i.x)**2+(n-i.z)**2>G.radius**2&&(i.strength=0),i.x=t,i.z=n,i.held=!0,i.weight=r}bubbleSite(e){return this.deepCount?this.deep[Math.floor(e*this.deepCount)]:-1}dimple(e,t,n,r){this.cup(e,t,Math.max(rt.minimum,rt.footprint*n),r,rt.dent,rt.lip)}pressure(e){for(let t of this.contacts)t&&(t.held||t.strength)&&(t.strength=_.clamp(t.strength+(t.held?e/G.rise:-e/G.release),0,1),t.held=!1,this.cup(t.x,t.z,G.radius,t.strength*t.weight,G.depth,G.lip))}cup(e,t,n,r,i,a){let{w:o,d:s,spacing:c,depth:l,field:u}=this;if(!r||!l)return;let d=e/c-.5,f=t/c-.5,p=n/c,m=Math.max(0,Math.ceil(d-p)),h=Math.min(o-1,d+p),g=Math.max(0,Math.ceil(f-p)),_=Math.min(s-1,f+p);this.note(m,h,g,_);for(let e=g;e<=_;e++)for(let t=m;t<=h;t++){let n=e*o+t,s=n*4,c=((t-d)**2+(e-f)**2)/(p*p);if(c>=1||l[n]<=.004)continue;let m=255*r*U(l[n],.004,.32);u[s+2]=Math.max(u[s+2],m*i*(1-c)**3),u[s+1]=Math.max(u[s+1],m*a*4*c*(1-c)),this.dirty=!0}}reset(){this.contacts.length=this.deepCount=0,this.surge.value.set(0,0),this.waves.length=this.edgeCount=0,this.ease.flatten(),this.field.fill(0),this.marks.fill(0),this.dirty=this.lastDirty=!1,this.parts.whole()}note(e,t,n,r){let{marks:i,parts:{across:a}}=this,o=Math.floor(e/8),s=Math.floor(t/8)+1;if(s>o)for(let e=Math.floor(n/8);e<=Math.floor(r/8);e++)i.fill(1,e*a+o,e*a+s)}begin(e){let{w:t,d:n,spacing:r,field:i,marks:a,parts:o,ease:s}=this;this.lastDirty&&(s.wipe(),o.mark(a),a.fill(0)),this.dirty=this.edgeCount>0,s.edges(this.edgeCount),this.pressure(e);let c=0;for(let a of this.waves){let o=a.age+=e;if(o>=.92)continue;this.waves[c++]=a;let s=U(o,.16,.89),l=U(o,0,.105),u=a.line,d=u?nt:1-.27*U(a.dx**2+a.dz**2,.16,3.8),f=(1.03+.7*U(o,0,.13)-1.23*s)*d,p=(.85-.36*s)*(u?nt:1),m=255*a.amplitude*(1-U(o,.17,.92)),h=(a.x+a.dx*l)/r-.5,g=(a.z+a.dz*l)/r-.5,_=(f+p)/r,v=(u?.x??0)/r,y=(u?.z??0)/r,b=v*v+y*y,x=Math.max(0,Math.ceil(h-_+Math.min(0,v))),S=Math.min(t-1,Math.floor(h+_+Math.max(0,v))),C=Math.max(0,Math.ceil(g-_+Math.min(0,y))),w=Math.min(n-1,Math.floor(g+_+Math.max(0,y)));this.note(x,S,C,w);for(let e=C;e<=w;e++)for(let n=x;n<=S;n++){let o=b>0?Math.max(0,Math.min(1,((n-h)*v+(e-g)*y)/b)):0,s=Math.sqrt((n-h-v*o)**2+(e-g-y*o)**2)*r;if(s>f+p)continue;let c=e*t+n,l=c*4;if(this.depth&&this.depth[c]<.003||this.terrain&&Math.abs(this.terrain[c]-a.floor)>.42)continue;let u=m*(1-U(Math.abs(s-f),0,p)),d=m*(1-U(s,0,f));i[l+1]=Math.max(i[l+1],u),i[l+2]=Math.max(i[l+2],d)}this.dirty=!0}this.waves.length=c}crowns(e){this.ease.press(e),this.dirty=!0}crown(e,t,n,r,i){let{spacing:a}=this;this.ease.feet.set([e/a-.5,t/a-.5,n/a,r,i,0,0,0]),this.crowns(1)}finish(){(this.lastDirty||this.dirty)&&this.parts.mark(this.marks),this.lastDirty=this.dirty}displacement(e,t){let{spacing:n,w:r,d:i}=this,a=_.clamp(e/n-.5,0,r-1.001),o=_.clamp(t/n-.5,0,i-1.001),s=Math.floor(a),c=Math.floor(o);return Xe(this.field,r,c*r+s,a-s,o-c)}};function ot(e,t,n){let r=e*.36+t*.29+n*.21,i=t*.51-e*.17-n*.29,a=Math.sin(r+Math.sin(i)*1.45),o=Math.cos(i+.65*Math.cos(r*1.3)),s=Math.sin(e*.45-t*.36+a*1.38+o*.72+n*.15);return a*.068+o*.048+(Math.sqrt(s*s+.0225)-.65)*.149}function st(e,t,n,r,i){let a=i?.x??0;r+=i?.y??0;let o=r/3.8%1,s=(o+.5)%1,c=Math.abs(2*o-1);for(let i=0;i<n;i++){let n=t[i],l=e[n+5],u=e[n+6],d=e[n+7],f=e[n+8],p=e[n+9],m=e[n+10];if(l<=0){e[n+11]+=l*4;continue}let h=U(Math.sqrt(u*u+d*d),.03,.62),g=1-U(l,.14,.45),_=U(l,.07,.37),v=(1-Math.exp(-l*16))*(.11+g*(it+.055*Math.sin(p*.96+m*.72+r*.41)+.045*h)),y=Math.min(.58,Math.max(-.58,u))*3.8,b=Math.min(.58,Math.max(-.58,d))*3.8,x=ot(p-y*o,m-b*o,r)*(1-c)+ot(p-y*s,m-b*s,r)*c,S=U(l,W.from,W.to);e[n+11]+=l+v*(1+.28*a*g)+S*W.step+_*x*(1-W.calm*S)*(1+.64*a)+Math.max(-.7*l,f*(1+.27*a))*U(l,0,.15)}}var K=new Float64Array(12),ct=Int32Array.of(0);function lt(e,t,n,r,i,a,o,s){return K[5]=n,K[6]=i,K[7]=a,K[8]=o,K[9]=e,K[10]=t,K[11]=0,st(K,ct,1,r,s),K[11]}var ut=`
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
`,dt=`
  uniform sampler2D uResponse;
  uniform float uTime;
  uniform vec2 uSurge;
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
    float rolled=(1.-exp(-depth*16.))*(.11+rim*(${it}+.055*sin(dot(p,vec2(.96,.72))+t*.41)+.045*speed));
    // Dual phased displacement follows the worker's real current. Each
    // advected fold wraps only when the other one is fully visible.
    vec2 shift=clamp(f.ba,vec2(-.58),vec2(.58))*3.8;
    float a=fract(t/3.8),b=fract(a+.5);
    float motion=mix(fold(p-shift*a),fold(p-shift*b),abs(2.*a-1.));
    vec4 hit=cubicField(uResponse,p);
    float response=dot(hit.gba,vec3(${Ue},-${He},${We}));
    float dense=smoothstep(${W.from},${W.to},depth);
    return f.r+depth+rolled*(1.+.28*uSurge.x*rim)+dense*${W.step}+body*motion*(1.-${W.calm}*dense)*(1.+.64*uSurge.x)
      +max(-.7*depth,response*(1.+.27*uSurge.x))*smoothstep(0.,.15,depth);
  }
  ${ut}
`,ft=`
  uniform sampler2D uResponse;
  uniform vec2 uBox;
  uniform float uTime, uCut;
  varying vec3 vBoxPos;
  varying float vDepth,vLevel;
  varying vec2 vFlow;
`,pt=`
  // Let the physical sky and cliffs reflect, but don't let a grass wall
  // turn the whole pool olive. Keep an inky body even in bright sunlight.
  vec3 refl=outgoingLight;
  float y=dot(refl,vec3(.25,.62,.13));
  refl=mix(refl,vec3(.69,.78,1.06)*y,.78);
  // Dense goo is ink with a blue heart and never turns milky under a bright sky; the thin stuff round it is a dull film.
  float dense=smoothstep(${W.from},${W.to},vDepth);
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
  vec3 glow=vec3(.80,.21,.009)*wake.r*wake.r*(.06+1.05*catchLight+.95*glint)${O?`*.22`:``};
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
${E?`  // Try 06G: the lip is round and wet. The sky's window lies along its shoulder, broken where the lip bends, and its foot is black.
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
${E?`  // Where a blast bites into deep goo its wall is a step of the grid, and every facet of it caught the light like a tooth.
  // The skin's own normals run smoothly over that step, so ask the facet itself.
  float bite=vLevel*max(steep,1.-smoothstep(.40,.75,abs(normalize(cross(dFdx(vBoxPos),dFdy(vBoxPos))).y)));
  shine*=1.-.9*bite;refl*=1.-.6*bite;
`:``}  // Where the skin breaks faster than a pixel can show, at the foot of a step, it takes no gleam: that drew torn white lines.
  float whole=1.-smoothstep(.10,.42,length(fwidth(worldN)));
  shine*=(.30+.70*whole)*(.25+.75*vLevel);refl*=.55+.45*whole;
  // The gleam that all the goo shares, on whatever rises out of the flat.
  shine+=gooWet(worldN,transpose(mat3(viewMatrix))*viewDir)*smoothstep(.05,.24,tilt)*whole*vLevel*vLevel*smoothstep(.0,.05,vDepth)*(.75-.3*dense)${E?`*(1.-.9*bite)`:``};
  // Short, dark folds catch the root of a thorn. Only the existing
  // reflection mask can reveal them, so they die with the hot tip.
  float roots=smoothstep(.012,.097,wake.r)*(1.-smoothstep(.24,.8,wake.r));
  vec2 rootP=vBoxPos.xz;
  float grain=sin(rootP.x*5.7+rootP.y*3.1+2.7*sin(rootP.y*3.5+rootP.x+.34*sin(rootP.x*6.)));
  float vein=1.-smoothstep(.055,.37,abs(grain+worldN.z*.77));
${O?`  // Try 1 of docs/goo-aaa.md: the same lights in pure navy, a satin sheen along the folds, and the Spires' fire mirrored.
  float laid=smoothstep(.02,.16,vDepth)*whole;
  body=mix(vec3(.0030,.0060,.0170),gooDeep(vBoxPos.xz),dense);
  vec3 cool=gooNavy(refl+.8*shine)+1.8*gooSatin(worldN)*laid*vLevel${E?`*(1.-.9*bite)`:``};
  vec3 fire=gooFireIn(vBoxPos,reflect(-transpose(mat3(viewMatrix))*viewDir,gooLie(worldN)))*gooLevel(worldN)*laid;
  // A step of the ground under it drew its own outline in the pool: over it, and where deep goo bends too sharply for goo, the skin stays dark.
  float buried=(1.-vLevel)*smoothstep(.10,.30,vDepth)*smoothstep(.62,.88,worldN.y);
  // Where it lies calm it mirrors as little on level ground as over a slope, or the level ground shows as a pale patch.
  float sharp=smoothstep(.7,4.,length(fwidth(worldN))/max(1e-4,length(fwidth(vBoxPos))));
  buried=max(buried,dense*smoothstep(.93,.998,worldN.y));
  cool*=(1.-.90*buried)*(1.-.75*smoothstep(.16,.40,vDepth)*sharp);
  // Down a step the surface is a row of facets, and each caught the light like the teeth of a zip: where they part from the smooth slope it stays dark.
  float facet=1.-abs(dot(normalize(cross(dFdx(vBoxPos),dFdy(vBoxPos))),worldN));
  cool*=1.-.85*dense*smoothstep(.06,.25,facet);fire*=(1.-smoothstep(.25,.8,sharp))*(1.-smoothstep(.03,.12,facet));
  outgoingLight=(gooOver(body+cool,fire)+glow)*(1.-.26*roots*vein);
`:`  outgoingLight=(body+refl+shine+glow)*(1.-.26*roots*vein);
`}  #include <opaque_fragment>
`;function mt(e,t,n,r){e.uniforms.uResponse={value:t.texture},e.uniforms.uSurge=t.surge,e.vertexShader=`uniform sampler2D uField; uniform vec2 uTexel, uBox;
`+n+dt+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
      vec2 p=position.xz;
      vec4 f=bodyAt(p);
      float h=skin(p,f);
      vDepth=f.g; vFlow=f.ba;
      vec3 objectNormal=vec3(0.,1.,0.);
      vLevel=1.;
      if(f.g>-.12){
        // A broad finite difference at the curved toe keeps the glint
        // from breaking up into the edges of individual grid triangles.
        vec2 e=vec2(.11+.13*(1.-smoothstep(.15,.43,f.g)),0.);
        vec4 east=bodyAt(p+e.xy),west=bodyAt(p-e.xy),south=bodyAt(p+e.yx),north=bodyAt(p-e.yx);
        float dx=skin(p+e.xy,east)-skin(p-e.xy,west);
        float dz=skin(p+e.yx,south)-skin(p-e.yx,north);
        vLevel=1.-smoothstep(.12,.42,length(vec2(east.r-west.r,south.r-north.r))/(2.*e.x));
        objectNormal=normalize(vec3(-dx,2.*e.x,-dz));
      }`).replace(`#include <begin_vertex>`,`
      vec3 transformed=vec3(p.x,h,p.y);
      vBoxPos=transformed; vEnvWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),O&&ue(e),e.fragmentShader=ft+de+(O?se+ce:``)+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
 if(vDepth<uCut)discard;`).replace(`#include <lights_fragment_end>`,`
      #include <lights_fragment_end>
      reflectedLight.directSpecular*=.032;
      #ifdef USE_CLEARCOAT
        clearcoatSpecularDirect*=.028;
      #endif`).replace(`#include <opaque_fragment>`,pt),r&&me(e,r)}var ht=e=>e-Math.floor(1/289*e)*289,gt=e=>ht((e*34+10)*e);function q(e,t,n){let r=1/6,i=1/3,a=(e+t+n)*i,o=Math.floor(e+a),s=Math.floor(t+a),c=Math.floor(n+a),l=(o+s+c)*r,u=e-o+l,d=t-s+l,f=n-c+l,p=+(u>=d),m=+(d>=f),h=+(f>=u),g=1-p,_=1-m,v=1-h,y=Math.min(p,v),b=Math.min(m,g),x=Math.min(h,_),S=Math.max(p,v),C=Math.max(m,g),w=Math.max(h,_),T=[u,u-y+r,u-S+i,u-.5],E=[d,d-b+r,d-C+i,d-.5],D=[f,f-x+r,f-w+i,f-.5];o=ht(o),s=ht(s),c=ht(c);let ee=[0,y,S,1],te=[0,b,C,1],ne=[0,x,w,1],O=2/7,re=.5/7-1,k=1/7,ie=0;for(let e=0;e<4;e++){let t=gt(gt(gt(c+ne[e])+s+te[e])+o+ee[e]),n=t-49*Math.floor(t*k*k),r=Math.floor(n*k),i=Math.floor(n-7*r),a=r*O+re,l=i*O+re,u=1-Math.abs(a)-Math.abs(l),d=u<=0?-1:0,f=a+(Math.floor(a)*2+1)*d,p=l+(Math.floor(l)*2+1)*d,m=u,h=1/Math.sqrt(f*f+p*p+m*m);f*=h,p*=h,m*=h;let g=Math.max(.5-(T[e]*T[e]+E[e]*E[e]+D[e]*D[e]),0);g*=g,ie+=g*g*(f*T[e]+p*E[e]+m*D[e])}return 105*ie}var _t=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)};function vt(e,t,n,r,i){let a=i*_t(n,.04,.6);return a===0?0:a*(q(e*.2,t*.2,r*.16)+.25*q(e*.55+7,t*.55+7,r*.27))}var yt=e=>e-Math.floor(e),bt=4;function xt(e,t,n){let r=q(e*.45,t*.45,n*.05),i=q(e*.45+11,t*.45+11,n*.05);return q(e+r*.35,t+i*.35,n*.07)}function St(e,t,n,r,i,a=0,o=0){let s=i*_t(n,.1,.65);if(s===0)return 0;let c=e*.22,l=t*.22,u=e=>Math.max(-1.5,Math.min(1.5,e))*.22*bt,d=u(a),f=u(o),p=yt(r/bt),m=yt(r/bt+.5),h=1-Math.abs(2*p-1),g=xt(c-d*p,l-f*p,r)*h+xt(c-d*m,l-f*m,r)*(1-h),_=1-Math.sqrt(g*g+.05);return s*(1-_*_-.45)}function Ct(e){let t=3,n=()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296,r=[];for(let e=0;e<24;e++){let e=Math.round((n()-.5)*14),t=Math.round((n()-.5)*14);(e!==0||t!==0)&&r.push([e,t,n()*Math.PI*2,1/Math.hypot(e,t)**1.2])}let i=new Float64Array(e*e);for(let[t,n,a,o]of r){let r=(e-1)*(Math.min(t,0)+Math.min(n,0)),s=(e-1)*(Math.max(t,0)+Math.max(n,0)),c=Float64Array.from({length:s-r+1},(t,n)=>o*Math.sin((n+r)/e*Math.PI*2+a));for(let a=0,o=0;a<e;a++)for(let s=0,l=n*a-r;s<e;s++,o++,l+=t)i[o]+=c[l]}let a=Float32Array.from(i),o=new Uint8Array(e*e*4),s=new g;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=a[t*e+(n+1)%e]-a[t*e+(n+e-1)%e],i=a[(t+1)%e*e+n]-a[(t+e-1)%e*e+n];s.set(-r*2,1,-i*2).normalize();let c=(t*e+n)*4;o[c]=(s.x*.5+.5)*255,o[c+1]=(s.z*.5+.5)*255,o[c+2]=(s.y*.5+.5)*255,o[c+3]=255}return o}function wt(e,n,r,i){r=Math.floor(r),i=Math.floor(i);let a=t=>t.rotateX(-Math.PI/2).translate(e/2,0,n/2).attributes,o=a(new f(e,n,r,1)),s=a(new f(e,n,1,i)),c=r+1,l=c*(i+1),u=new Float32Array(3*l),p=new Float32Array(3*l),m=new Float32Array(2*l);for(let e=0,t=0;e<=i;e++)for(let n=0;n<c;n++,t++)u[3*t]=o.position.array[3*n],u[3*t+1]=s.position.array[6*e+1],u[3*t+2]=s.position.array[6*e+2],p[3*t]=o.normal.array[0],p[3*t+1]=o.normal.array[1],p[3*t+2]=o.normal.array[2],m[2*t]=o.uv.array[2*n],m[2*t+1]=s.uv.array[4*e+1];let h=l>65535?new Uint32Array(6*r*i):new Uint16Array(6*r*i);for(let e=0,t=0;e<i;e++)for(let n=0;n<r;n++,t+=6){let r=n+c*e,i=r+c,a=i+1,o=r+1;h[t]=r,h[t+1]=i,h[t+2]=o,h[t+3]=i,h[t+4]=a,h[t+5]=o}return new d().setIndex(new t(h,1)).setAttribute(`position`,new t(u,3)).setAttribute(`normal`,new t(p,3)).setAttribute(`uv`,new t(m,2))}var J={start:.18,trace:.025,wall:.32,reach:10,buried:.12,diagonal:Math.SQRT2},Y=B,Tt=class{highBank;reach;inset;width;spacing;constructor(e,t,n){this.highBank=new Uint8Array(e*t),this.reach=1+Math.ceil(2.5/n),this.width=e,this.spacing=n}bake(e,t,n,r,i=this.highBank,a=Int32Array.of(0,n.length),o=a.length){let{width:s,spacing:c}=this,l=n.length,u=this.inset??=new Float32Array(l);for(let e=0;e<o;e+=2)i.fill(0,a[e],a[e+1]);let d=!1;for(let e=0;e<o;e+=2)for(let t=a[e],i=a[e+1];t<i;t++){if(n[t]<J.start||r?.[t])continue;d=!0;let e=t%s,i=e?Math.min(J.reach,u[t-1]+1):1;t>=s?(i=Math.min(i,u[t-s]+1),e&&(i=Math.min(i,u[t-s-1]+J.diagonal)),e<s-1&&(i=Math.min(i,u[t-s+1]+J.diagonal))):i=1,u[t]=i}if(d){for(let d=o-2;d>=0;d-=2)for(let o=a[d+1]-1;o>=a[d];o--){if(!u[o]){let i=o*4;!n[o]&&!r?.[o]&&e[i+1]<32768&&e[i]===Y(t[o]-.2)&&(e[i+1]=Y(-J.buried));continue}let a=o%s,d=a<s-1?Math.min(u[o],u[o+1]+1):1;o<l-s?(d=Math.min(d,u[o+s]+1),a&&(d=Math.min(d,u[o+s-1]+J.diagonal)),a<s-1&&(d=Math.min(d,u[o+s+1]+J.diagonal))):d=1,u[o]=d;let f=4*o;if(e[f+2]=Y((d-.5)*c),e[f+3]=Y(t[o]+n[o]),d>J.diagonal)continue;let p=t[o]+n[o];for(let c=o>=s?o-s:o;c<=Math.min(l-1,o+s);c+=s)for(let o=a?c-1:c;o<=(a<s-1?c+1:c);o++){if(r?.[o]||n[o]>J.trace||t[o]-p<J.wall)continue;if(!e[4*o+3]){let a=this.reach-1,c=o%s;for(let u=-a;u<=a;u++){let d=o+u*s;if(!(d<0||d>=l))for(let o=Math.max(-c,-a);o<=Math.min(s-1-c,a);o++){let s=d+o;i[s]||n[s]>J.trace||r?.[s]||t[s]-p<J.wall||o*o+u*u>a*a||(i[s]=1,e[4*s+1]=Y(-J.buried))}}}let a=4*o;e[a+3]&&Ne(e[a+3])>=p||(e[a]=Y(p+J.buried),e[a+1]=Y(-J.buried),e[a+3]=Y(p))}}for(let e=0;e<o;e+=2)u.fill(0,a[e],a[e+1])}}};function Et(e,t,n={}){let r=e*t;return{depth:n.depth??new Float32Array(r),base:n.base??new Float32Array(r),signed:n.signed??new Float32Array(r),height:n.height??new Float32Array(r),velX:n.velX??new Float32Array(r),velZ:n.velZ??new Float32Array(r),data:n.data??new Uint16Array(4*r),highBank:n.highBank??new Uint8Array(r),wet:!1}}var Dt=1,Ot=2,kt=3,At=class{w;d;terrain;round;did;rows;baker;banks;reach;near;runs;stood=!1;flowed=!1;constructor(e,t,n,r,i,a,o=new Ee(e,t,r)){this.w=e,this.d=t,this.terrain=r,this.round=i,this.baker=o,a&&(this.banks=new Tt(e,t,n)),this.reach=Math.max(5,this.banks?.reach??0),this.rows=new Int32Array(2*t),this.did=new Uint8Array(P(e,t)),this.near=this.did.slice(),this.runs=new Int32Array(Te(e,t))}bake(e,t,n,r,i,a,o){let{w:s,d:c,terrain:l,baker:u,rows:d,near:f,did:p,runs:m}=this,{base:h,height:g,depth:_,data:v}=i,y=i.by!==this||!!n||this.flowed,b=!!t||this.stood,x=t&&this.stood?o:void 0;i.by=this,this.flowed=!!n,this.stood=!!t,M(e,s,d,a),we(e,s,d,f,this.reach);for(let e=0;e<p.length;e++)p[e]=f[e]?kt:y||p[e]===kt?Ot:b&&(!x||x[e])?Dt:0;for(let e=0,n=F(p,s,c,m,Dt);e<n;e+=2)for(let n=m[e],r=m[e+1];n<r;n++)h[n]=(t?l[n]+t[n]:l[n])-.2,v[4*n]=B(h[n]);for(let e=0,r=F(p,s,c,m,Ot);e<r;e+=2)u.dry(t,i,m[e],m[e+1]),i.highBank.fill(0,m[e],m[e+1]),this.texels(n,i,m[e],m[e+1]);let S=F(p,s,c,m,kt),C=i.wet=u.over(e,t,this.round,i,m,S);for(let t=0;t<S;t+=2){if(this.banks){for(let n=m[t],i=m[t+1];n<i;n++)if(e[n]>.004){let e=_[n],t=r?.[n]?.335*e/(e+.048):.048*e/(e+.058)*Math.max(0,1-e/.24);h[n]+=t,g[n]+=t}}this.texels(n,i,m[t],m[t+1])}return C&&this.banks?.bake(v,l,e,r,i.highBank,m,S),C}texels(e,t,n,r){let{base:i,signed:a,velX:o,velZ:s,data:c}=t;for(let t=n,l=4*n;t<r;t++,l+=4)o[t]=e?e[2*t]:0,s[t]=e?e[2*t+1]:0,c[l]=B(i[t]),c[l+1]=B(a[t]),c[l+2]=B(o[t]),c[l+3]=B(s[t])}},jt=64;function Mt(e,t,n,r){let i=n+r,a=jt*(4*n+r),o=8*t+4*i,s=o+4*a;return{rows:new Int32Array(e,0,2*t),squares:new Int32Array(e,8*t,i),floats:new Float32Array(e,o,a),halves:new Uint16Array(e,s,a),banks:new Uint8Array(e,s+2*a,jt*n)}}function Nt({wet:e,all:t,floors:n,packed:r},i,a,o,s){let c=Math.ceil(i/8),{rows:l,squares:u,floats:d,halves:f,banks:p}=Mt(r,a,t,n),{depth:m,base:h,signed:g,height:_,data:v,highBank:y}=o,b=0,x=0;for(let e=0;e<u.length;e++){let n=u[e],r=n%c*8,o=Math.floor(n/c)*8,l=Math.min(8,i-r),S=e<t,C=0;for(let e=o,t=Math.min(a,o+8);e<t;e++)for(let t=e*i+r,n=t+l;t<n;t++)if(S){h[t]=d[b],m[t]=d[b+1],g[t]=d[b+2],_[t]=d[b+3];for(let e=0;e<4;e++){let n=f[b++];C|=v[4*t+e]^n,v[4*t+e]=n}y[t]=p[x++]}else{h[t]=d[b];let e=f[b++];C|=v[4*t]^e,v[4*t]=e}C&&(s[n]=1)}return o.wet=e,o.by=void 0,l}function Pt(e,t,n=e=>new ArrayBuffer(e)){let r=e*t,i=()=>new Float32Array(n(4*r));return{depth:i(),base:i(),signed:i(),height:i(),rows:new Int32Array(n(8*t)),near:new Uint8Array(n(P(e,t))),lip:new Uint8Array(n(r)),deep:new Int32Array(n(4*r)),deepCount:0,wet:!1,dry:!1}}function Ft(e){return[e.depth,e.base,e.signed,e.height,e.rows,e.near,e.lip,e.deep].map(e=>e.buffer)}var It=class{ledges;w;d;spacing;terrain;baker;runs;constructor(e,t,n,r,i=new Ee(e,t,r)){this.w=e,this.d=t,this.spacing=n,this.terrain=r,this.baker=i,this.runs=new Int32Array(Te(e,t))}bake(e,t,n,r,i){let{w:a,d:o,spacing:s,terrain:c,baker:l,runs:u}=this,{rows:d,near:f,depth:p,base:m,signed:h,height:g,lip:_}=r;if(r.dry&&!t)for(let e=0,t=F(f,a,o,u);e<t;e+=2)l.dry(null,r,u[e],u[e+1]),_.fill(0,u[e],u[e+1]);else l.dry(t,r,0,a*o),_.fill(0);r.dry=!t,M(e,a,d,i),we(e,a,d,f);let v=F(f,a,o,u),y=r.wet=l.over(e,t,n,r,u,v);if(r.deepCount=0,!y)return y;et(this.ledges??=$e(c,a),a,s,c,m,p,h),r.deepCount=tt(a,o,s,c,p,h,_,r.deep,u,v);for(let e=0;e<v;e+=2)for(let t=u[e];t<u[e+1];t++)p[t]<=.004&&h[t]>0&&m[t]===Math.fround(c[t]-.2)&&(h[t]=0,g[t]=m[t]);return y}},Lt=10,Rt=class{seen;across;down;side;low;high;hit;planes=new Float64Array(24);whole=!0;constructor(e,t,n,r){let i=P(e,t),a=this.across=Math.ceil(e/8);this.down=i/a,this.side=8*n,this.seen=new Uint8Array(i).fill(1),this.hit=new Uint8Array(i),this.low=new Float32Array(i).fill(1/0),this.high=new Float32Array(i).fill(-1/0);for(let n=0;n<i;n++){let i=n%a*8,o=Math.floor(n/a)*8;for(let a=Math.max(0,o-1),s=Math.min(t-1,o+8);a<=s;a++)for(let t=a*e+Math.max(0,i-1),o=a*e+Math.min(e-1,i+8);t<=o;t++)this.low[n]=Math.min(this.low[n],r[t]-1),this.high[n]=Math.max(this.high[n],r[t]+Lt)}}look(e){let{seen:t,hit:n,planes:r,low:i,high:a,across:o,down:s,side:c}=this,l=!e===this.whole;if(this.whole=!e,e)for(let t=0;t<6;t++){let{normal:{x:n,y:i,z:a},constant:o}=e.planes[t],s=4*t;l&&=r[s]===n&&r[s+1]===i&&r[s+2]===a&&r[s+3]===o,r[s]=n,r[s+1]=i,r[s+2]=a,r[s+3]=o}if(l)return!1;if(!e)return t.fill(1),!0;n.fill(1);for(let e=0;e<24;e+=4){let t=r[e],l=r[e+1],u=r[e+2],d=r[e+3],f=l>0?a:i;for(let e=0,r=0;e<s;e++){let i=u*c*(u>0?e+1:e)+d+(t>0?t*c:0);for(let e=0;e<o;e++,r++)i+t*c*e+l*f[r]<0&&(n[r]=0)}}t.fill(0);for(let e=0,r=0;e<s;e++)for(let i=0;i<o;i++,r++){if(!n[r])continue;let a=Math.max(0,i-1),c=Math.min(o,i+2);for(let n=Math.max(0,e-1),r=Math.min(s-1,e+1);n<=r;n++)for(let e=a;e<c;e++)t[n*o+e]=1}return!0}},zt=16,Bt=class{target;velocity=null;own;visible;shown;moved;view;late;caught;turn=0;ease;apart={fields:!0,flow:!0};w;d;strips;terrain;skin;remaining=0;constructor(e,t,n,r,i,a){let o=e*t,s=this.ease=a.ease,{base:c,signed:l,height:u}=this.target=this.own=Pt(e,t);this.terrain=i,this.skin=a,this.w=e,this.d=t,this.shown={on:new Uint8Array(P(e,t)),across:Math.ceil(e/8),version:0},this.moved=this.shown.on.slice(),this.late=this.moved.slice(),this.caught=this.moved.slice(),this.view=new Rt(e,t,n,i),this.strips=r,this.visible=new Int32Array(t*2);for(let n=0;n<t;n++)this.visible[2*n]=(n+1)*e,this.visible[2*n+1]=n*e;let d=p.toHalfFloat;for(let e=0;e<o;e++)c[e]=s.base[e]=i[e]-.2,l[e]=s.signed[e]=-.2,u[e]=-1/0,s.data[4*e]=d(s.base[e]),s.data[4*e+1]=d(s.signed[e]);this.own.dry=!0}get height(){return this.target.height}accept(e,t,n,r,i,a){let o=this.own??=Pt(this.w,this.d);return e.bake(t,n,i,o),this.show(o,r,a)}adopt(e,t,n){return this.own=void 0,this.show(e,t,n)}show(e,t,n){let{visible:r,shown:i,moved:a,late:o,view:{seen:s}}=this,{on:c}=i,{rows:l,near:u,wet:d}=e;this.target=e,this.velocity=t,this.apart=this.ease.aim(e,t);for(let e=0;e<l.length;e+=2)r[e]=Math.min(r[e],l[e]),r[e+1]=Math.max(r[e+1],l[e+1]);for(let e=0;e<c.length;e++)c[e]|=u[e],a[e]=c[e]&s[e],o[e]=c[e]^a[e];return i.version++,this.take(a),this.skin.takeFront(this.terrain,e),this.remaining=Math.min(.05,this.remaining+1/30),n&&d?this.strips.show(r):this.advance(1/0),d}take(e){let{target:{depth:t,base:n,signed:r,lip:i},velocity:a,ease:{runs:o,toDepth:s,toBase:c,toSigned:l,toLip:u,toVel:d},apart:f}=this,p=F(e,this.w,this.d,o);if(f.fields)for(let e=0;e<p;e+=2)for(let a=o[e],d=o[e+1];a<d;a++)s[a]=t[a],c[a]=n[a],l[a]=r[a],u[a]=i[a];if(f.flow)for(let e=0;e<p;e+=2){let t=2*o[e],n=2*o[e+1];if(!a)d.fill(0,t,n);else if(n-t<256)for(let e=t;e<n;e++)d[e]=a[e];else d.set(a.subarray(t,n),t)}return p}advance(e,t){let n=this.view.look(t),r=this.remaining>0&&e>0;if(!r&&!n)return!1;let i=r&&e+1e-8>=this.remaining,a=i?1:r?e/this.remaining:0;r&&(this.remaining=i?0:this.remaining-e);let{target:{rows:o,near:s},visible:c,ease:l,moved:u,late:d,caught:f,shown:p,turn:m}=this,{on:h,across:g}=p,{seen:_}=this.view,v=h.length,y=e=>Math.floor(e*v/g/zt)*g,b=y(m),x=r?y(m+1):b;r&&(this.turn=(m+1)%zt);let S=0;for(let e=0;e<v;e++)u[e]=h[e]&_[e],S|=f[e]=h[e]&(_[e]?d[e]:+(e>=b&&e<x));if(S){let e=this.take(f);l.surface(e,1,!0),l.front(e,1)}let C=F(u,this.w,this.d,l.runs);r&&l.surface(C,a,i),this.skin.presentFront(C,a);let w=!1;for(let e=0;e<v;e++)f[e]?(u[e]=1,d[e]=0):r?u[e]||(d[e]=h[e]):u[e]=0,h[e]&&!s[e]&&!d[e]&&(i||f[e])&&(h[e]=0,w=!0);return w&&p.version++,i&&(c.set(o),this.strips.show(c)),r||S>0}},X=8,Vt=class{geo;w;d;res;last;starts;counts;offsets;pieces=0;constructor(e,t,n,r){let i=e.index.array,a=t*r+1,o=Math.ceil(n/X);this.geo=e,this.w=t,this.d=n,this.res=r,this.last=new Int32Array(2*o).fill(-1),this.starts=new Int32Array(o),this.counts=new Int32Array(o),this.offsets=new Int32Array(o);let s=0;for(let e=0;e<n;e+=X)for(let o=0;o<t;o+=X){let c=Math.min(n,e+X)*r,l=Math.min(t,o+X)*r;for(let t=e*r;t<c;t++)for(let e=t*a+o*r,n=t*a+l;e<n;e++,s+=6){let t=e+a;i[s]=e,i[s+1]=t,i[s+2]=e+1,i[s+3]=t,i[s+4]=t+1,i[s+5]=e+1}}}show(e){let{w:t,d:n,res:r,last:i,starts:a,counts:o,offsets:s}=this,c=!1;for(let r=0,a=0;r<n;r+=X,a+=2){let o=t,s=0;for(let i=Math.max(0,r-3);i<Math.min(n,r+X+3);i++)o=Math.min(o,e[i*2]-i*t),s=Math.max(s,e[i*2+1]-i*t);o>=s?o=s=0:(o=Math.max(0,Math.floor((o-3)/X)*X),s=Math.min(t,Math.ceil((s+3)/X)*X)),(o!==i[a]||s!==i[a+1])&&(i[a]=o,i[a+1]=s,c=!0)}if(!c)return;let l=0;for(let e=0,s=0;e<n;e+=X,s+=2){let c=i[s],u=i[s+1],d=Math.min(X,n-e);if(c===u)continue;let f=6*r*r*(e*t+d*c),p=6*r*r*d*(u-c);l&&a[l-1]+o[l-1]===f?o[l-1]+=p:(a[l]=f,o[l++]=p)}let{BYTES_PER_ELEMENT:u}=this.geo.index.array;for(let e=0;e<l;e++)s[e]=u*a[e];this.pieces=l,this.geo.setDrawRange(l&&a[0],l&&o[0])}drawRest=e=>{let{pieces:t,counts:n,offsets:r}=this;if(t<2)return;let{info:i,extensions:a}=e,o=e.getContext(),s=a.get(`WEBGL_multi_draw`),c=this.geo.index.array.BYTES_PER_ELEMENT===4?o.UNSIGNED_INT:o.UNSIGNED_SHORT,l=0;for(let e=1;e<t;e++)l+=n[e];if(s)s.multiDrawElementsWEBGL(o.TRIANGLES,n,1,c,r,1,t-1);else for(let e=1;e<t;e++)o.drawElements(o.TRIANGLES,n[e],c,r[e]);i.update(l,o.TRIANGLES,1)}},Ht=64;function Ut(e,t,n,r){let i=Math.ceil(t/8),a=e.length/t,o=P(t,a),s=0;for(let e=0;e<o;e++)(!n||n[e])&&s++;r.which.length<s&&(r.which=new Int32Array(Math.ceil(1.25*s)),r.samples=new Float32Array(Ht*r.which.length)),r.count=s;let c=0,l=0;for(let s=0;s<o;s++){if(n&&!n[s])continue;r.which[c++]=s;let o=s%i*8,u=Math.floor(s/i)*8,d=Math.min(8,t-o);for(let n=u,i=Math.min(a,u+8);n<i;n++)for(let i=n*t+o,a=i+d;i<a;i++)r.samples[l++]=e[i]}}var Wt=e=>[e.field.buffer,e.held.buffer],Gt=e=>[...Wt(e.depth),e.kinds.buffer,e.under.which.buffer,e.under.samples.buffer],Kt=class{worker;w;d;terrain;jobs=[];room;spares;last;inputs=[];fieldJobs=[];fieldSpares=[];fieldInputs=[];squares=[];changed;checks;checker;fieldChecker;constructor(e,t,n,r,i=!1,a=[]){this.w=e,this.d=t,this.terrain=r,this.room=a,this.spares=[...a],i&&(this.checks={checked:0,water:0,differ:0,fields:[]},this.checker={baker:new It(e,t,n,r),out:Pt(e,t)});try{this.worker=new Worker(new URL(new URL(`surface-baker-CwM24fVV.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`goo-surface`})}catch{return}let o=te();this.worker.onmessage=n=>{o(n);let r=n.data;if(r.type===`field`){let{parts:n,inputs:i}=r;qt(i.depth)&&this.fieldInputs.length<2&&this.fieldInputs.push({depth:i.depth,kinds:i.kinds}),this.squares.length<2&&this.squares.push(i.under);let a=this.fieldJobs.shift();if(!a)return;let o=this.changed.fill(0),s=Nt(n,e,t,a.into,o);a.check?.(),a.done(s,o),this.fieldSpares.length<2&&this.fieldSpares.push(n.packed);return}let{input:i,into:s,flows:c}=r,l=s===void 0?r.baked:Object.assign(a[s],r.baked);qt(i)&&this.inputs.length<2&&this.inputs.push(i);let u=this.jobs.shift();u&&(this.checker&&this.check(u,l,c),u.done(l,c?l.flow.field:void 0),this.last&&(a.length?a.includes(this.last):this.spares.length<2)&&this.spares.push(this.last),this.last=l)},this.worker.onerror=e=>{e.preventDefault(),this.fail()},this.post({type:`init`,w:e,d:t,spacing:n,terrain:r,room:a})}get pending(){return this.jobs.length}bake(e,t,n,r,i,a,o){if(!this.worker)return i();this.jobs.push({done:r,here:i,depth:e,under:t,round:n,flow:o});let s=T(e,a),c=!!s;s||C(e,s=this.inputs.pop()??x(this.w,this.d),a);let l=this.spares.pop(),u=l&&this.room.length?this.room.indexOf(l):void 0,d=u===void 0?l:void 0;this.post({type:`bake`,input:s,flow:c&&o?.buffer===e.buffer?o:void 0,under:t?.slice()??null,round:n,into:u,spare:d},[...Wt(s),...d?Ft(d):[]])}fields(e,t,n,r,i,a){if(!this.worker||this.changed||r!==this.terrain)return;this.checks&&(this.fieldChecker={baker:new At(e,t,n,r,i,a),out:Et(e,t)}),this.changed=new Uint8Array(P(e,t)),this.post({type:`field-init`,round:i,banks:a});let o=this;return{get pending(){return o.fieldJobs.length},bake:(e,t,n,r,i,a,o,s)=>this.bakeField(e,t,n,r,i,a,o,s)}}bakeField(e,t,n,r,i,a,o,s){if(!this.worker)return a();let{w:c,d:l}=this,u=this.squares.pop()??{count:0,which:new Int32Array,samples:new Float32Array},d=n&&n.buffer!==e.buffer?void 0:T(e,o),f;d?f={depth:d,kinds:n??new Uint8Array}:(f=this.fieldInputs.pop()??{depth:x(c,l),kinds:new Uint8Array(c*l)},C(e,f.depth,o),n&&f.kinds.set(n)),u.count=0,t&&Ut(t,c,s,u);let p={...f,liquids:!!n,floats:!!t,under:u},m={into:r,done:i,here:a};if(this.fieldChecker){let i=[e.slice(),t?.slice()??null,n?.slice()];m.check=()=>this.checkField(...i,r)}this.fieldJobs.push(m);let h=this.fieldSpares.pop();this.post({type:`field`,inputs:p,spare:h},[...Gt(p),...h?[h]:[]])}check(e,t,n){let{baker:r,out:i}=this.checker;i.dry=!1,r.bake(e.depth,e.under,e.round,i);let a=[`depth`,`base`,`signed`,`height`,`rows`,`near`,`lip`].filter(e=>!Jt(Z(i[e]),Z(t[e])));i.wet!==t.wet&&a.push(`wet`),n&&!Jt(Z(e.flow),Z(t.flow.field))&&a.push(`flow`),i.deepCount===t.deepCount&&Jt(Z(i.deep,i.deepCount),Z(t.deep,t.deepCount))||a.push(`deep`),this.tally(a)}checkField(e,t,n,r){let{baker:i,out:a}=this.fieldChecker;a.by=void 0,i.bake(e,t,null,n,a);let o=[`depth`,`base`,`signed`,`height`,`velX`,`velZ`,`data`,`highBank`].filter(e=>!Jt(Z(a[e]),Z(r[e]))).map(e=>`water.`+e);a.wet!==r.wet&&o.push(`water.wet`),this.checks.water++,this.tally(o)}tally(e){let t=this.checks;t.checked++,e.length&&(t.differ++,t.fields=[...new Set([...t.fields,...e])])}post(e,t=[]){try{this.worker.postMessage(e,w(t))}catch{this.fail()}}fail(){this.worker?.terminate(),this.worker=void 0;for(let e of this.fieldJobs.splice(0))e.here();for(let e of this.jobs.splice(0))e.here()}},qt=e=>e.field.buffer instanceof ArrayBuffer,Z=(e,t=e.length)=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength*t/e.length),Jt=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),Yt=10,Xt=class{thickness;moved;held;sight;near;rows;w;d;spread;constructor(e,t,n){this.w=e,this.d=t,this.thickness=new Float32Array(e*t),this.moved=new Uint8Array(P(e,t)),this.held=this.moved.slice(),this.sight=this.moved.slice(),this.near=this.moved.slice(),this.rows=new Int32Array(2*t),this.spread=Math.ceil((Yt/n+2)/8)}look(e,t,n){let{w:r,d:i,thickness:a,moved:o,held:s,sight:c,near:l,rows:u,spread:d}=this,{depth:f,height:p,terrain:m}=e,h=Math.ceil(r/8),g=e.shown?.on;M(t,r,u,n),we(t,r,u,l),c.fill(0);for(let e=0;e<l.length;e++)if(l[e]){let t=e%h,n=(e-t)/h;for(let e=Math.max(0,n-d),r=Math.min(l.length/h-1,n+d);e<=r;e++)c.fill(1,e*h+Math.max(0,t-d),e*h+Math.min(h,t+d+1))}for(let e=0;e<c.length;e++){if(o[e]=0,!c[e]||!s[e]&&g&&!g[e])continue;let t=e%h*8,n=Math.floor(e/h)*8,l=Math.min(8,r-t),u=0;for(let s=n,c=Math.min(i,n+8);s<c;s++)for(let n=s*r+t,i=n+l;n<i;n++){let t=a[n];a[n]=f[n]>.004?Math.max(0,p[n]-m[n]):0,a[n]!==t&&(o[e]=1),a[n]&&(u=1)}s[e]=u}return this}},Q={film:.24,deep:.95,lip:.26,fizz:.62,rings:5.2,sheet:.003,lobes:.022},$={looks:5,first:.7,step:1.9,waves:.8,ripples:.9,climb:.45},Zt=`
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
`,Qt=`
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
`,$t=`
  if(uFoam>0.)normal=normalize(normal+(viewMatrix*vec4(waterLean.x,0.,waterLean.y,0.)).xyz);
`,en=`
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
`,tn=`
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
`,nn={color:263432,roughness:.1,clearcoat:1,envMapIntensity:2.6,opacity:1,emissive:0,emissiveIntensity:0,swell:.14,fold:.24,ripple:.06,flow:1,veins:1,cut:.012,sunGlint:.06,round:.3,res:3},rn={color:2280392,roughness:.05,clearcoat:1,envMapIntensity:2.2,opacity:.78,emissive:0,emissiveIntensity:.12,shallow:1423273,deep:22859,foam:1,swell:.05,fold:0,ripple:.45,flow:2.2,veins:0,cut:.01,sunGlint:.3,round:0,res:2},an=null,on=()=>an??=D(Ct(256),256),sn=[0,1,2,3].map(e=>new Uint32Array(Uint8Array.from({length:4},(t,n)=>n===e?255:0).buffer)[0]);function cn(e,t,n,r,i){return e[t]*(1-r)*(1-i)+e[t+1]*r*(1-i)+e[t+n]*(1-r)*i+e[t+n+1]*r*i}var ln=class{w;d;spacing;terrain;mesh;field;data;depth;hasDepth=!1;velX;velZ;base;signed;baker;motion;parts;get shown(){return this.motion?.shown}snapshots;thread;fields;own;get height(){return(this.motion??this.own).height}strips;fieldThread;latest;get highBank(){return this.hasDepth&&this.look.foam?this.own?.highBank:void 0}uniforms;pigment;card;round;look;obsidian;envBox=null;constructor(t,n,i,u,d,f=null,p){this.obsidian=p,this.w=t,this.d=n,this.spacing=i,this.terrain=u,this.round=d.round,this.look=d,this.baker=new Ee(t,n,u);let g=p?.ease;this.velX=g?.velX??new Float32Array(t*n),this.velZ=g?.velZ??new Float32Array(t*n),this.data=g?.data??new Uint16Array(t*n*4),this.depth=g?.depth??new Float32Array(t*n),this.base=g?.base??new Float32Array(t*n),this.signed=g?.signed??new Float32Array(t*n),this.field=new l(this.data,t,n,e,s),this.field.magFilter=this.field.minFilter=r,this.field.wrapS=this.field.wrapT=o,this.field.needsUpdate=!0;let _=t*i,v=n*i,y=wt(_,v,t*d.res,n*d.res);this.strips=new Vt(y,t,n,d.res),p?this.snapshots=new It(t,n,i,u,this.baker):(this.fields=new At(t,n,i,u,d.round,!!d.foam,this.baker),this.own=Et(t,n,{depth:this.depth,base:this.base,signed:this.signed,velX:this.velX,velZ:this.velZ,data:this.data})),p&&(this.motion=new Bt(t,n,i,this.strips,u,p)),this.parts=new I(this.field);let b=new h({color:d.color,roughness:d.roughness,metalness:0,clearcoat:d.clearcoat,clearcoatRoughness:.06,envMap:f,envMapIntensity:d.envMapIntensity,transparent:d.opacity<1,opacity:d.opacity,emissive:d.emissive,emissiveIntensity:d.emissiveIntensity});this.uniforms={uField:{value:this.field},uBlack:{value:null},uRipple:{value:on()},uInk:{value:d.foam?ee():null},uBox:{value:new m(_,v)},uTexel:{value:new m(1/t,1/n)},uTime:{value:0},uSwell:{value:d.swell},uFold:{value:d.fold},uRippleK:{value:d.ripple},uFlow:{value:d.flow},uVeins:{value:d.veins},uCut:{value:d.cut},uSunGlint:{value:d.sunGlint},uRound:{value:d.round},uShallow:{value:new a(d.shallow??d.color)},uDeep:{value:new a(d.deep??d.color)},uFoam:{value:d.foam??0},uJetCount:{value:0},uJets:{value:Array.from({length:12},()=>new m)},uEmber:{value:new a(0xf2701f)},uEmberDeep:{value:new a(0xc2361b)}},b.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms),p?mt(e,p,tn,this.envBox):(e.vertexShader=`uniform sampler2D uField; uniform vec2 uBox; uniform vec2 uTexel; uniform float uTime; uniform float uSwell; uniform float uFold; uniform float uRound;
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel; varying vec3 vEnvWorld;
         ${en}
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
         const float BEAD_FOOT = ${A.toFixed(3)};
         float bead(float s){ if (uRound <= 0.0) return s; return s > 0.0 ? sqrt(s * (s + uRound) + BEAD_FOOT * BEAD_FOOT) - BEAD_FOOT : s * uRound / (2.0 * BEAD_FOOT); }
         ${tn}
         float surfAt(vec2 xz){ vec4 f = field(xz); return f.r + bead(f.g) + swellAt(xz, f.g) + foldAt(xz, f.g, f.ba); }
        `+e.vertexShader.replace(`#include <beginnormal_vertex>`,`vec2 xz = position.xz;
             vec4 fld = field(xz);
             vDepth = fld.g; vVel = ${this.look.foam?`vec2(0.)`:`fld.ba`}; vBoxPos = vec3(xz.x, 0.0, xz.y);
             float e = 0.1;
             float h0 = fld.r + bead(fld.g) + swellAt(xz, fld.g) + foldAt(xz, fld.g, fld.ba);
             float hx = surfAt(xz + vec2(e, 0.0)) - h0;
             float hz = surfAt(xz + vec2(0.0, e)) - h0;
             vec3 objectNormal = normalize(vec3(-hx, e, -hz));`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(position.x, h0, position.z);
             vBoxPos.y = transformed.y;
             vEnvWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=`uniform sampler2D uRipple; uniform sampler2D uField; uniform sampler2D uBlack; uniform vec2 uBox; uniform float uTime; uniform float uRippleK; uniform float uFlow; uniform float uVeins; uniform float uCut; uniform float uSunGlint;
         uniform vec3 uEmber; uniform vec3 uEmberDeep; uniform vec3 uShallow; uniform vec3 uDeep; uniform float uFoam; uniform int uJetCount; uniform vec2 uJets[12];
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel;
         ${en}
         vec2 cHash(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
         ${Zt}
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
               ${Qt}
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
               ${$t}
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
             }`),this.pigment&&ne(e),this.envBox&&me(e,this.envBox))},b.customProgramCacheKey=()=>`fluid-surface-${p?`obsidian`:d.veins>0?`goo`:`water`}${this.envBox?`-box`:``}${this.pigment?`-friendly`:``}`,this.mesh=new c(y,b),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.onAfterRender=this.strips.drawRest,this.mesh.renderOrder=d.opacity<1?2:0}colorLiquids(e,t,n,i,a){if(!e&&!this.pigment)return;let{w:o,d:s}=this;if(!this.pigment){let e=new Uint32Array(o*s),t=new l(new Uint8Array(e.buffer),o,s),n=new I(t);t.magFilter=t.minFilter=r,t.needsUpdate=!0,this.card&&n.sendBy(this.card),this.pigment={texels:e,parts:n,marks:new Uint8Array(n.changed.length),held:{lo:new Int32Array(s).fill(o),hi:new Int32Array(s).fill(-1)}},this.uniforms.uLiquid={value:t},this.uniforms.uGoodClock={value:0},this.uniforms.uGoodMotion={value:1},this.mesh.material.needsUpdate=!0}let{texels:c,parts:u,marks:d,held:{lo:f,hi:p}}=this.pigment;for(let n=0;n<s;n++){let r=e?a?a.lo[n]:0:o,i=e?a?a.hi[n]:o-1:-1;for(let a=Math.min(r,f[n]),s=Math.max(i,p[n]),l=n*o+a;a<=s;a++,l++){let r=e&&t[l]>.001?sn[(e[l]+3)%4]:0;c[l]!==r&&(c[l]=r,d[Math.floor(n/8)*u.across+Math.floor(a/8)]=1)}f[n]=r,p[n]=i}u.mark(d),d.fill(0),this.uniforms.uGoodClock.value=i?0:n,this.uniforms.uGoodMotion.value=+!i}animateLiquids(e,t){this.pigment&&(this.uniforms.uGoodClock.value=t?0:e,this.uniforms.uGoodMotion.value=+!t)}setEnv(e,t=null){let n=this.mesh.material;n.envMap=e,this.envBox=t,n.needsUpdate=!0}contactWith(e){this.uniforms.uBlack.value=e.field}setJet(e,t,n){this.uniforms.uJetCount.value=0,e&&this.addJet(t,n)}addJet(e,t){let n=this.uniforms.uJets.value,r=this.uniforms.uJetCount;r.value<n.length&&n[r.value++].set(e,t)}set time(e){this.uniforms.uTime.value=e}bakeOffThread(e,t=!1){return this.motion?this.thread?!0:!e&&typeof Worker>`u`?!1:(this.thread=e??new Kt(this.w,this.d,this.spacing,this.terrain,t,this.obsidian.ease.snapshots),!0):this.fieldThread?!0:(this.fieldThread=e?.fields?.(this.w,this.d,this.spacing,this.terrain,this.round,!!this.look.foam),this.fieldThread&&this.bakeHere(new Float32Array(this.w*this.d),null,null),!!this.fieldThread)}whenBaked(e){let t=this.latest;!t||t.shown?e():t.then.push(e)}get bakes(){return this.thread}get bakeChecks(){return this.thread?.checks}get baking(){return(this.thread??this.fieldThread)?.pending??0}bake(e,t,n,r=!1,i,a,o={}){if(this.motion){let i=this.motion,s=this.snapshots,c=e=>{this.hasDepth=e,r&&e||this.parts.whole(),a?.()},l=()=>c(i.accept(s,e,t,n,this.round,r));this.thread?this.thread.bake(e,t,this.round,(e,t=n??void 0)=>c(i.adopt(e,t??null,r)),l,o.at,n):l();return}let s=this.latest={shown:!1,then:[]},c=()=>{s.shown=!0,a?.();for(let e of s.then)e()},l=()=>{this.bakeHere(e,t,n,i,o),c()};this.fieldThread&&!n?this.fieldThread.bake(e,t,i,this.own,(e,t)=>{this.show(e,t),c()},l,o.at,o.moved):l()}bakeHere(e,t,n,r,i={}){let a=this.fields;a.bake(e,t,n,r,this.own,i.at,i.moved),this.show(a.rows,a.did)}show(e,t){this.hasDepth=this.own.wet,this.strips.show(e),this.parts.mark(t)}present(e,t){this.motion?.advance(e,t)&&this.parts.mark(this.motion.moved)}sendBy(e){this.card=e,this.parts.sendBy(e),this.obsidian?.parts.sendBy(e),this.pigment?.parts.sendBy(e)}send(){this.parts.send(),this.obsidian?.parts.send(),this.pigment?.parts.send()}drawnThickness(e){for(let t=0;t<e.length;t++)e[t]=this.depth[t]>.004?Math.max(0,this.height[t]-this.terrain[t]):0;return e}topAt(e,t){let n=this.uniforms.uTime.value,r=this.sample(this.signed,e,t),i=this.sample(this.velX,e,t),a=this.sample(this.velZ,e,t);return this.obsidian?this.sample(this.base,e,t)+lt(e,t,r,n,i,a,this.obsidian.displacement(e,t),this.obsidian.surge.value):this.sample(this.height,e,t)+vt(e,t,r,n,this.look.swell)+St(e,t,r,n,this.look.fold,i,a)}tops(e,t,n){let{w:r,velX:i,velZ:a,signed:o}=this;for(let s=0;s<n;s++){let n=t[s],c=e[n+5]|0,l=e[n+6],u=e[n+7];e[n+5]=cn(o,c,r,l,u),e[n+6]=cn(i,c,r,l,u),e[n+7]=cn(a,c,r,l,u)}st(e,t,n,this.uniforms.uTime.value,this.obsidian.surge.value)}flowAt(e,t,n){return n.set(this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}foldShare(e,t){return this.look.fold<=0?0:St(e,t,1,this.uniforms.uTime.value,1,this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}sample(e,t,n){let r=Math.min(Math.max(t/this.spacing-.5,0),this.w-1.001),i=Math.min(Math.max(n/this.spacing-.5,0),this.d-1.001),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*this.w+a,u=e[l],d=e[l+1],f=e[l+this.w],p=e[l+this.w+1];if(!Number.isFinite(u+d+f+p)&&e===this.height){let e=this.sample(this.terrain,t,n)-.2;return((Number.isFinite(u)?u:e)*(1-s)+(Number.isFinite(d)?d:e)*s)*(1-c)+((Number.isFinite(f)?f:e)*(1-s)+(Number.isFinite(p)?p:e)*s)*c}return u*(1-s)*(1-c)+d*s*(1-c)+f*(1-s)*c+p*s*c}};export{ue as _,cn as a,te as b,ut as c,fe as d,pe as f,le as g,se as h,rn as i,dt as l,ce as m,ln as n,Xt as o,de as p,nn as r,at as s,tn as t,I as u,O as v,ie as y};