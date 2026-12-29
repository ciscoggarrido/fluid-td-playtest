//# allFunctionsCalledOnLoad
import{io as e,ir as t,no as n}from"./three.core-DYovrwfO.js";import{t as r}from"./art-pass-BnT88r0_.js";var i=(e=>!!e.document&&new URLSearchParams(e.location?.search??``).get(`goolook`)!==`0`)(globalThis),a=Array.from({length:6},()=>new e(0,0,0,0)),o={gooFires:{value:a},gooFirePower:{value:new Float32Array(6)},gooClock:{value:0},gooHome:{value:[new n]},gooFlip:{value:new Float32Array(2)},gooMirror:{value:null},gooMirrorView:{value:new t}},s=e=>`
  {vec3 up=viewMatrix[1].xyz;float over=dot(up,mvPosition.xyz-viewMatrix[3].xyz)-${e};vOver=over;
   if(gooFlip[0]>.5){mvPosition.xyz-=2.*over*up;gl_Position=projectionMatrix*mvPosition;
   #ifndef FLAT_SHADED
     vNormal-=2.*dot(vNormal,up)*up;
   #endif
   vViewPosition=-mvPosition.xyz;}}
`,c=e=>`
  if(gooFlip[0]>.5){
    if(vOver<0.)discard;
    float kept=1.-smoothstep(.20,.85,vOver/${e});
    gl_FragColor=vec4(min(outgoingLight,vec3(4.))*kept,kept);
  }
`;function l(e,t){o.gooClock.value=t;let n=e.filter(e=>e.power>.02&&e.tall>.5),r=o.gooFirePower.value;n.length>6&&(n.sort((e,t)=>t.tall*t.power-e.tall*e.power).length=6),a.forEach((e,t)=>{let i=n[t];i?e.set(i.x,i.y+i.tall*d.middle,i.z,i.tall):e.set(0,0,0,0),r[t]=i?.power??0})}var u=()=>a.flatMap((e,t)=>e.w>0?[{x:e.x,y:e.y-.2*e.w,z:e.z,r:1.4*e.w,power:1.7*o.gooFirePower.value[t]}]:[]),d={middle:.5},f=`
#ifndef GOO_NAVY
#define GOO_NAVY
  vec3 gooNavy(vec3 c){
    float l=dot(c,vec3(.25,.62,.13));
    return mix(vec3(.84,.95,1.53)*l*(.30+.70*smoothstep(.0,.05,l)),c,smoothstep(.10,.55,l));
  }
  // The navy of a calm pool: it drifts slowly between a deep and a fuller blue, so wide goo is never one flat tone.
  vec3 gooDeep(vec2 at){
    float drift=.5+.25*sin(at.x*.061+1.4*sin(at.y*.043+.6))+.25*sin(at.y*.079-at.x*.027+1.1*sin(at.x*.037));
    return mix(vec3(.0125,.0150,.0270),vec3(.0200,.0240,.0410),drift*drift*(3.-2.*drift));
  }
  vec3 gooSatin(vec3 n){
    // The slope that looks up and to the left takes the light, wide and soft, brightest a little below the crest.
    float s=dot(n.xz,vec2(-.72,-.69)),t=dot(n.xz,vec2(-.80,.60));
    return vec3(.030,.035,.057)*smoothstep(.02,.34,s)*(1.-.6*smoothstep(.45,.9,s))+vec3(.016,.019,.031)*smoothstep(.06,.40,t);
  }
#endif
`,p=r(`gloom`)?f.replace(`vec3(.0125,.0150,.0270),vec3(.0200,.0240,.0410)`,`vec3(.0105,.0125,.0225),vec3(.0170,.0200,.0340)`).replace(`vec3(.030,.035,.057)*smoothstep(.02,.34,s)*(1.-.6*smoothstep(.45,.9,s))+vec3(.016,.019,.031)*smoothstep(.06,.40,t)`,`vec3(.027,.034,.050)*smoothstep(.055,.38,s)*(1.-.70*smoothstep(.58,.94,s))+vec3(.011,.014,.021)*smoothstep(.12,.48,t)`):f,m=`
#ifndef GOO_FIRELIGHT
#define GOO_FIRELIGHT
  uniform vec4 gooFires[6];
  uniform float gooFirePower[6];
  // The light of the Spires' fire on a point of the match with the normal n, 0 to about 1: a tall flame, so what stands round it
  // is lit on its inner side from its foot to its tip.
  float gooFirelight(vec3 at,vec3 n){
    float sum=0.;
    for(int i=0;i<6;i++){
      vec4 f=gooFires[i];
      if(f.w<=0.)break;
      vec3 d=vec3(f.x,clamp(at.y+.10*f.w,f.y-.22*f.w,f.y+.22*f.w),f.z)-at;
      // The biggest Spire reaches no further than the one before it, or its whole pool turns red.
      float far=length(d)/min(f.w,17.);
      if(far>1.6)continue;
      sum+=gooFirePower[i]*smoothstep(-.40,.85,dot(n,d)/(length(d)+1e-4))*(1.-smoothstep(.5,1.6,far))/(1.+14.*far*far);
    }
    return sum;
  }
  // And round its edges, where the fire stands behind it.
  float gooRimlight(vec3 at,vec3 n,vec3 v){
    float sum=0.;
    for(int i=0;i<6;i++){
      vec4 f=gooFires[i];
      if(f.w<=0.)break;
      vec3 d=vec3(f.x,clamp(at.y,f.y-.22*f.w,f.y+.22*f.w),f.z)-at;
      float far=length(d)/f.w;
      if(far<.9)sum+=gooFirePower[i]*smoothstep(-.1,.7,-dot(v,d)/(far*f.w+1e-4))*smoothstep(-.75,.35,dot(n,d)/(far*f.w+1e-4))*(1.-smoothstep(.25,.9,far));
    }
    float edge=1.-clamp(dot(n,v),0.,1.);
    return sum*edge*edge*edge;
  }
  // As this goo gives it back: deep red first, orange only close by, and no navy under it, or it turns brown.
  vec3 gooWarmed(vec3 c,float light){light=max(0.,light-.07);return c*(1.-min(1.,2.*light))+gooEmber(clamp(.10+.70*light,0.,.80))*smoothstep(.0,.50,light);}
#endif
`,h=`
  uniform float gooClock,gooFlip[2];
  uniform sampler2D gooMirror;
  uniform mat4 gooMirrorView;
  // A steep little slope would catch one lost spark of a Spire far off: only what lies fairly level mirrors them.
  float gooLevel(vec3 n){return smoothstep(.80,.96,n.y);}
  float gooGrain(vec2 p){
    vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);
    vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5453);
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
  }
  vec2 gooTwice(vec2 u){return vec2(u.x*u.x-u.y*u.y,2.*u.x*u.y);}
  // The folds of a wide pool: a few broad ones run out of each Spire and swing on their way to the front. Each Spire has its own,
  // and between two Spires the nearer one's win. xy: which way the skin leans, z: 0 in a trough to 1 on a back.
  vec3 gooBands(vec2 at){
    vec2 p=at+vec2(2.9*sin(at.y*.090+.7+gooClock*.030)+1.1*sin(at.y*.21-at.x*.06),2.9*sin(at.x*.083+2.1-gooClock*.026)+1.1*sin(at.x*.19+at.y*.07));
    vec3 sum=vec3(0.);float all=1e-9;
    for(int i=0;i<6;i++){
      vec4 f=gooFires[i];
      if(f.w<=0.)break;
      vec2 d=p-f.xz;float r=max(.5,length(d)),near=gooFirePower[i]/(r*r*r*r);
      all+=near;
      // Nothing of it to see here: its folds end, or a far nearer Spire's cover them.
      if(r>95.||near<.002*all)continue;
      vec2 u=d/r,few=gooTwice(gooTwice(gooTwice(u))),many=gooTwice(few),most=gooTwice(many);
      // Twice as many far out, or they grow wider than a base.
      vec2 wave=mix(mix(few,many,smoothstep(11.,17.,r)),most,smoothstep(27.,37.,r));
      float swing=.9*sin(r*.13+float(i)*1.7),c=cos(swing),s=sin(swing);
      wave=vec2(wave.x*c-wave.y*s,wave.x*s+wave.y*c);
      sum+=near*vec3(vec2(-u.y,u.x)*-wave.x,.5+.5*wave.y)*smoothstep(.35*f.w,.9*f.w,r)*(1.-smoothstep(60.,95.,r));
    }
    sum/=all;
    // Not everywhere alike: a stretch of folds, then a calm one.
    float some=.55+.45*sin(at.x*.071-at.y*.052+1.3*sin(at.y*.047+1.9));
    return vec3(sum.xy*smoothstep(.15,.75,sum.z)*(.55+.45*some),sum.z);
  }
  // The pool's own skin where it lies calm: its navy, darker in a trough, with the satin light on the backs.
  vec3 gooPool(vec2 at){
    vec3 fold=gooBands(at);
    return gooDeep(at)*(.66+.34*fold.z)+1.9*gooSatin(normalize(vec3(.50*fold.x,1.,.50*fold.y)));
  }
  // What stands in the goo, as it lies mirrored at a point: colour, and how much of the goo's own it takes. Slow goo smears it down
  // the picture and breaks it into short soft dashes, more the higher the mirrored thing is; at its very foot it is clear.
  vec4 gooMirrored(vec3 at,vec3 n){
    if(gooFlip[1]<.5)return vec4(0.);
    vec4 c=gooMirrorView*vec4(at,1.);
    vec2 uv=.5+.5*c.xy/c.w+vec2(.05,-.05)*n.xz;
    float inside=smoothstep(0.,.03,uv.x)*smoothstep(1.,.97,uv.x)*smoothstep(1.,.93,uv.y);
    // Most of a pool has nothing standing near it: one look at the mirror's smallest pictures settles that.
    if(inside<=0.||textureLod(gooMirror,uv,6.).a<=0.)return vec4(0.);
    float a=gooGrain(vec2(at.x*.42+gooClock*.10,at.z*1.5+gooClock*.16)),b=gooGrain(vec2(at.x*.95-gooClock*.13,at.z*3.2-gooClock*.11));
    float wave=(.62*a+.38*b)-.5;
    vec4 foot=textureLod(gooMirror,uv,0.),sum=vec4(0.);
    float loose=.25+.75*(1.-foot.a);
    vec2 slip=vec2(.006*(b-.5),.034*wave)*loose;
    for(int i=0;i<6;i++){float t=(float(i)-2.5)*.4;sum+=textureLod(gooMirror,uv+slip+vec2(.0022*sin(float(i)*2.4),.014*t)*loose,max(0.,2.2*loose-1.6));}
    return sum/6.*inside;
  }
  // How much of the sky the things that stand there take from the goo at their foot: the same mirror, read very soft.
  float gooStood(vec3 at){
    if(gooFlip[1]<.5)return 0.;
    vec4 c=gooMirrorView*vec4(at,1.);
    return smoothstep(.02,.80,textureLod(gooMirror,.5+.5*c.xy/c.w,2.4).a);
  }
  // Laid over the goo: a dark arm only darkens it. Fire comes back on the goo's own ramp, deep red at its rim to yellow, never as
  // half a fire over navy: that is brown. Where the mirror fades its dashes get thinner, not paler.
  vec3 gooReflect(vec3 goo,vec4 seen,float much){
    float fire=seen.r*much;
    vec3 dim=goo*(1.-.62*much*seen.a)+.50*much*min(seen.rgb,vec3(seen.b));
    return mix(dim,.90*gooEmber(.16+.66*smoothstep(.10,1.1,fire)),smoothstep(.09,.30,fire));
  }
`,g=`
  float sunlit=1.;
  #if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
  if(receiveShadow&&gooFlip[0]<.5){DirectionalLightShadow s=directionalLightShadows[0];sunlit=getShadow(directionalShadowMap[0],s.shadowMapSize,s.shadowIntensity,s.shadowBias,s.shadowRadius,vDirectionalShadowCoord[0]);}
  #endif
`,_=(e,t,n=`0.`,r=`1.`)=>`
  {${g}vec3 own=max(vec3(0.),outgoingLight-totalEmissiveRadiance);
   vec3 deep=gooPool(${t}.xz),skin=mix(deep,.32*deep+.72*gooNavy(own)+.9*gooSatin(${e}),${r});
   skin*=(.50+.50*sunlit)*(1.-.45*gooStood(${t}));skin=gooReflect(skin,gooMirrored(${t},${e}),gooLevel(${e}));skin=gooWarmed(skin,${r}*gooFirelight(${t},${e}));
   outgoingLight=totalEmissiveRadiance+mix(skin,${n===`0.`?`own`:`own*(1.-`+n+`)`},${n});}
`;function v(e){Object.assign(e.uniforms,o)}var y=`
#ifndef GOO_EMBER
#define GOO_EMBER
  vec3 gooEmber(float h){
    vec3 c=${i?`vec3(.21,.008,.034)`:`vec3(.21,.012,.004)`}*smoothstep(.0,.20,h);
    c=mix(c,${i?`vec3(.63,.038,.040)`:`vec3(.62,.045,.003)`},smoothstep(.15,.38,h));
    c=mix(c,vec3(1.10,.25,.004),smoothstep(.34,.60,h));
    c=mix(c,vec3(1.40,.62,.016),smoothstep(.57,.80,h));
    return mix(c,vec3(1.52,1.03,.015),smoothstep(.79,.97,h));
  }
  // The same for the eyes of creatures, whose heat runs from .24 to 1.10.
  vec3 gooEmberColor(float heat){return gooEmber(.22+.78*clamp((heat-.24)/.86,0.,1.));}
#endif
`;export{p as a,s as c,u as d,i as f,h as i,_ as l,m as n,g as o,l as p,o as r,c as s,y as t,v as u};