//# allFunctionsCalledOnLoad
import{A as e,j as t}from"./three.core-DYovrwfO.js";import{d as n,i as r}from"./goo-look-BQtj_gA4.js";import{t as i}from"./cinder-ember-DYJ4qcLw.js";var a=1.82,o=e=>`float kind=floor(${e}.x*6.375+.5),heat=${e}.y,sky=${e}.z,glow=${e}.w*${a};`;function s(n){let r=atob(n.data),i=new Uint8Array(r.length);for(let e=0;e<i.length;e++)i[e]=r.charCodeAt(e);let a=new DataView(i.buffer),o=new Float32Array(n.corners*3),s=new Int16Array(n.corners*3),c=new Uint8Array(n.corners*4),l=n.corners>65535?new Uint32Array(n.index):new Uint16Array(n.index),u=0;for(let e=0;e<n.corners;e++){let t=a.getUint32(u,!0),r=a.getUint32(u+4,!0),l=t&4095,d=t>>>12&4095,f=t>>>24|(r&15)<<8;o[e*3]=n.lo[0]+l/4095*n.size[0],o[e*3+1]=n.lo[1]+d/4095*n.size[1],o[e*3+2]=n.lo[2]+f/4095*n.size[2];let p=(r>>>4&4095)/4095*2-1,m=(r>>>16&4095)/4095*2-1,h=1-Math.abs(p)-Math.abs(m);if(h<0){let e=p;p=(1-Math.abs(m))*(e<0?-1:1),m=(1-Math.abs(e))*(m<0?-1:1)}let g=32767/Math.hypot(p,h,m);s[e*3]=Math.round(p*g),s[e*3+1]=Math.round(h*g),s[e*3+2]=Math.round(m*g),c[e*4]=(r>>>28)*40,c[e*4+1]=i[u+8],c[e*4+2]=i[u+9],c[e*4+3]=i[u+10],u+=11}let d=0;for(let e=0;e<n.index;e++){let t=0,n=0,r;do r=i[u++],t|=(r&127)<<n,n+=7;while(r&128);l[e]=d-t,t||d++}let f=new t;return f.setAttribute(`position`,new e(o,3)),f.setAttribute(`normal`,new e(s,3,!0)),f.setAttribute(`stuff`,new e(c,4,!0)),f.setIndex(new e(l,1)),f}function c(t){let n=t.getAttribute(`heat`),r=new Uint8Array(n.count*4);for(let e=0;e<n.count;e++){let t=n.getX(e),i=t<.04?0:.12+.88*Math.min(1,Math.max(0,(t-.04)/.96));r[e*4]=40,r[e*4+1]=Math.round(255*i),r[e*4+2]=t<-.1?60:225}return t.setAttribute(`stuff`,new e(r,4,!0)),t}var l=i+(n?r:``)+`
  // 0 for a creature, 1 for a structure: the bigger a body, the broader and softer what it mirrors, and the calmer its fire.
  float finBig=0.;
  // 1 for a skin stretched in front of a light: no hard lamp on it, its folds are all it shows.
  float finSoft=0.;
  float finSwirl(vec3 p){
    vec3 q=p+.55*sin(p.yzx*1.7+vec3(.2,1.7,3.9));q+=.30*sin(q.zxy*2.9+vec3(2.3,.4,1.1));
    return .5+.25*(sin(q.x*2.1+q.y*1.3)+sin(q.z*2.3-q.y*.9+1.2));
  }
  float finSeam(float x){return smoothstep(.55,1.,x);}
  // The tone curve (Khronos neutral) swallows the greys near black. This is its way back: write the grey you want to see.
  vec3 finSeen(vec3 c){float m=min(c.r,min(c.g,c.b));return c+(m<.04?sqrt(m/6.25)-m:.04);}
  // What stands round a wet body: a cool sky that starts at a clear line, brightest there and on the left, one big soft window
  // up on the left with a hard bright heart, a narrow one behind on the right.
  vec3 finSky(vec3 r){
    float a=max(0.,dot(r,vec3(-.52,.77,.37))),b=max(0.,dot(r,vec3(.70,.52,-.49)));
    if(finBig>.5){
      // A structure mirrors no clear line, only soft lights: night all round, a glow up on the left with a small warm-white heart,
      // which its folds draw out into long streaks, and a violet one behind on the right.
      vec3 c=mix(vec3(.015,.018,.044),vec3(.0034,.0046,.0130),smoothstep(-.10,.75,r.y))*smoothstep(-.55,.25,r.y);
      c+=vec3(.034,.038,.078)*pow(a,7.)+vec3(.270,.240,.290)*pow(a,38.)+vec3(1.25,1.08,1.05)*pow(a,190.);
      return c+vec3(.040,.036,.074)*pow(b,6.)+vec3(.34,.28,.34)*pow(b,48.);
    }
    vec3 c=mix(vec3(.040,.054,.104),vec3(.0060,.0085,.0190),smoothstep(.02,.70,r.y))*smoothstep(-.12,.14,r.y)*(.62-.38*r.x);
    // The window is wide and has a cross in it: a highlight with an edge reads as wet, a round one as plastic.
    c+=vec3(.105,.122,.180)*smoothstep(.70,.97,a)+vec3(.30,.32,.38)*smoothstep(.905,.955,a)+vec3(.62,.62,.64)*smoothstep(.975,.992,a);
    return c+vec3(.050,.062,.100)*smoothstep(.70,.96,b)+vec3(.14,.16,.22)*smoothstep(.93,.975,b);
  }
  vec3 gooFinish(float kind,float heat,float sky,float glow,vec3 n,vec3 v,vec3 p){
    // Between two faces of a stone the slope is a blend of two, so it comes in shorter: that is a worn edge, and it is lighter.
    float worn=smoothstep(.004,.03,1.-dot(n,n));n=normalize(n);
    vec3 r=reflect(-v,n);
    float face=clamp(dot(n,v),0.,1.),edge=1.-face,open=smoothstep(.05,.85,sky);
    vec3 goo=vec3(0.);
    if(kind<1.5){
      vec3 c=mix(vec3(.0016,.0019,.0040),vec3(.0016,.0021,.0062),finBig)+mix(vec3(.0080,.0105,.0225),vec3(.0046,.0058,.0175),finBig)*max(0.,dot(n,vec3(-.52,.77,.37)))*open;
      vec3 shine=finSky(r)*(.62+1.2*edge*edge);
      // Seen from above, a steep side never mirrors that sky. A lamp stands low on the left for it: a long streak down every trunk and fold.
      float steep=max(0.,dot(n,vec3(-.64,.27,.72)));
      shine+=finBig*(vec3(.012,.014,.032)*pow(steep,5.)+vec3(.235,.220,.285)*pow(steep,130.));
      // Low down it mirrors the fire of its own horns and roots: there the lights turn copper, and a dim one lies along every fold.
      float foot=${n?`0.`:`finBig*(1.-finSoft)*smoothstep(1.5,.1,p.y)*smoothstep(.42,.80,finSwirl(p*vec3(.55,.2,.55)+3.))`};
      shine=mix(shine,shine*vec3(1.70,.78,.42)+vec3(.420,.115,.030)*pow(max(0.,dot(n,vec3(.10,.55,.83))),44.),.85*foot);
      shine*=1.-finSoft*(kind>.5?.72:.30);
      c+=shine*open;
${n?`      // Copper lights on navy are brown patches: a structure is navy all the way down, and duller there, so that it grows out of the pool.
      shine*=1.-finBig*.62*smoothstep(1.35,-.05,p.y);
`:``}      // And there it sinks into the goo it stands in: night blue, no light of its own, so no edge shows where the two meet.
      c=mix(c,vec3(.0010,.0013,.0046)+shine*open*mix(vec3(.42,.46,.66),vec3(1.1,.85,.75),foot),finBig*smoothstep(.75,-.15,p.y)*.8);
${n?`      // The same navy as the goo it rose from (goo-look.ts), from its foot to its lip.
      c=gooNavy(c)+finBig*(1.-finSoft)*.55*gooSatin(n)*open;
`:``}      // Fire next to it lies on it as a red gleam, hottest where it is nearest.
      goo=${n?`mix(finSeen(c),c*1.15,.80*finBig)`:`finSeen(c)`}+gooEmber(clamp(.06+.52*glow,0.,.62))*glow*(.12+.45*glow+.6*edge*glow);
      // Stretched thin over a warm root it turns to copper, along its back, and there the sky is warm too.
      if(kind<.5&&heat>.004${n?`&&finBig<.5`:``}){
        float thin=heat*smoothstep(-.25,.75,n.y)*(.62+.38*open);
        goo=mix(goo,goo*mix(vec3(2.3,1.05,.62),vec3(1.5,.90,.70),finBig)+mix(vec3(.150,.036,.010),vec3(.300,.075,.016),finBig)*pow(max(0.,dot(n,vec3(-.42,.85,.32))),mix(3.,9.,finBig))*(.70+.6*finSwirl(p*vec3(1.3,.5,1.3)))+vec3(.09,.022,.006)*edge,.85*thin);
      }
      if(kind<.5)return goo;
      // A horn: dark red at its foot, yellow at its point, redder where it turns away, with pale streaks inside.
      float streak=finSwirl(p*vec3(3.4,1.1,3.4))-.5;
      float h=.06+.94*heat*(.74+.26*face)+mix(.16,.08,finBig)*streak*smoothstep(.12,.4,heat)*smoothstep(1.,.7,heat);
      c=gooEmber(clamp(h,0.,1.))*(.60+.40*smoothstep(.0,.6,sky));
      c+=(vec3(1.10,.52,.22)*.55*(1.-finSoft)*smoothstep(.93,.985,dot(r,vec3(-.60,.66,.45)))+vec3(.045,.03,.03)*smoothstep(.3,.95,dot(r,vec3(-.50,.78,.38))))*(.35+.65*sky);
      // It grows out of the goo without a seam.
      return mix(goo${n?`*(1.-.9*finBig*smoothstep(.02,.15,heat))`:``},c,finBig>.5?smoothstep(.0,.34,heat):smoothstep(.015,.13,heat));
    }
    if(kind<2.5){
      // Broth: orange, red at the wall, yellow where it wells up in the middle, with bright seams folded round it.
      if(finBig>.5){
        // In a structure it lies still: a deep glow, darker toward its wall, with the sky on its skin.
        float w=finSwirl(p*.8);
        float h=clamp(.05+.76*heat+.12*smoothstep(.70,1.,heat)+.10*(w-.5)+.07*finSeam(sin(heat*7.+7.*w))*heat,0.,1.);
        // Not hot yet it is chestnut, as in the eggs, with amber gathering at the front; only real heat makes it fire.
        vec3 broth=vec3(.52,.135,.026)*h*(.42+.75*smoothstep(-2.6,2.4,p.z))*(.75+.5*w);
        return finSeen(vec3(.026,.012,.010)*(1.-h)+finSky(r)*.7*open)+mix(broth,gooEmber(h),smoothstep(.48,.74,h));
      }
      float w=finSwirl(p*2.3),seam=finSeam(sin(heat*10.+9.*w));
      return gooEmber(clamp(.20+.50*heat+.30*seam*(.30+.70*heat)+.24*smoothstep(.62,.98,heat)+.14*(w-.5),0.,1.))+vec3(.16,.30,.20)*smoothstep(.70,1.,heat+.25*seam-.1);
    }
    if(kind<3.5){
      // Amber, half full: through the glass lies the face of the light inside, turning in rings; above it only the red of the
      // far wall, below it the light itself, sinking to red.
      if(finBig>.5){
        // A lantern of the nest is as full as its heat says: brown glass above, amber below, quite calm, a bright line between.
        float full=mix(-1.05,1.05,heat),sunk=smoothstep(full+.05,full-.05,n.y),lit=mix(.46,.90,heat)*(.52+.50*face*face)-.10*smoothstep(.0,-.9,n.y);
        vec3 g=${n?`finSeen(gooNavy(vec3(.004,.006,.016)*(.5+.6*open)+finSky(r)*.55*open))+gooEmber(.16+.26*heat)*(.10+.75*edge*edge)*(.35+.65*heat)`:`finSeen(vec3(.050,.026,.026)*(.5+.6*open)+finSky(r)*.35*open)+gooEmber(.22+.16*heat)*(.10+.30*heat*edge)`};
        g=mix(g,gooEmber(clamp(lit+.10*smoothstep(.10,.0,abs(n.y-full+.05))*sunk,0.,1.))*(.70+.30*open),sunk);
        return g+vec3(1.,.94,.88)*(.62*smoothstep(.965,.992,dot(r,vec3(-.60,.66,.45)))+.07*smoothstep(.6,.95,dot(r,vec3(-.52,.74,.42))));
      }
      const float level=-.06;
      vec3 d=refract(-v,n,.86);float h,t=d.y<0.?(level-n.y)/d.y:-1.;
      vec3 q=n+d*t;float reach=dot(q.xz,q.xz);
      if(n.y>level&&t>0.&&reach<.9975){
        float w=finSwirl(vec3(q.x*1.9,heat*3.,q.z*1.9)),seam=finSeam(sin(sqrt(reach)*9.+8.*w+atan(q.x,q.z)));
        h=.56-.14*reach+.28*seam*(1.-.35*reach)+.30*smoothstep(.20,.0,reach)+.12*smoothstep(.88,.99,reach);
      }else{
        float w=finSwirl(n*2.4+p*.3),deep=smoothstep(level,-1.,n.y),seam=finSeam(sin(12.*w+3.*n.y));
        h=n.y>level?.25+.16*(w-.5)+.08*seam:.58-.22*deep+.32*seam*(1.-.6*deep)+.10*smoothstep(level-.07,level,n.y);
      }
      h=(h-.22*smoothstep(.15,1.,n.y))*(.35+.65*heat)*mix(.60,1.,smoothstep(.02,.50,face))*(.74+.26*smoothstep(.05,.7,sky));
      return gooEmber(clamp(h,0.,1.))+vec3(1.05,.92,.80)*(.80*smoothstep(.962,.985,dot(r,vec3(-.60,.66,.45)))+.13*smoothstep(.72,.90,dot(r,vec3(-.52,.74,.42))))
        +vec3(.55,.30,.12)*.5*edge*edge*smoothstep(.4,.9,dot(r,vec3(.72,.55,-.42)));
    }
    if(kind>4.5){
      // A sac: smoky glass, violet-black or chestnut (glow says how brown), over a light that lies at its foot. Seen
      // through its front the light is an amber floor, sinking to red up the walls; heat 0 is something dark behind the glass.
      float brown=min(1.,glow*1.55),low=smoothstep(.62,-.42,n.y+.26*edge);
      vec3 d=refract(-v,n,.80);float t=d.y<-.02?(-.50-n.y)/d.y:9.;vec2 q=n.xz+d.xz*t;
      float floorLight=t<2.4?exp(-1.7*dot(q,q)):0.,h=(.04+.66*low*low+.44*floorLight)*heat;
      vec3 c=mix(vec3(.017,.014,.026),vec3(.120,.030,.011),brown)*(.55+.45*open)*(.70+.45*max(0.,n.y))*(.55+.45*heat);
      c+=finSky(r)*(.13+1.1*edge*edge)*open*mix(vec3(1.),vec3(1.10,.66,.50),brown);
${n?`      if(finBig>.5){
        // The nest's bladders: night-blue glass, and the light at their foot goes down the one gradient, deep red to yellow-orange.
        c=gooNavy(vec3(.004,.006,.017)*(.55+.45*open)+finSky(r)*(.22+1.1*edge*edge)*open);
        float lit=clamp(1.25*h,0.,1.);
        return finSeen(c)*(1.-.8*smoothstep(.1,.4,lit))+gooEmber(lit)*smoothstep(.02,.30,lit)+vec3(.86,.90,1.)*(.40*pow(max(0.,dot(r,vec3(-.56,.72,.40))),170.)+.05*pow(max(0.,dot(r,vec3(-.56,.72,.40))),24.));
      }
`:``}      return finSeen(c)+vec3(.90,.285,.040)*pow(clamp(h,0.,1.),1.7)*1.35+vec3(1.,.90,.86)*(.40*pow(max(0.,dot(r,vec3(-.56,.72,.40))),170.)+.05*pow(max(0.,dot(r,vec3(-.56,.72,.40))),24.));
    }
    // Slate: chiselled, dull, every stone its own grey.
    float sun=max(0.,dot(n,normalize(vec3(-.55,.78,.30)))),grain=finSwirl(p*5.3)*.5+finSwirl(p*11.)*.5;
    vec3 c=mix(vec3(.064,.064,.073)*(.66+.62*heat),vec3(.040,.053,.088)*(.80+.40*heat),finBig)*(1.+mix(.55,.26,finBig)*worn)*(1.+(.28*grain-.14)*(1.-.5*finBig))*(open*(.34+.30*n.y)+1.10*sun*smoothstep(.1,.6,sky));
    c+=mix(vec3(.018,.020,.028),vec3(.030,.036,.052),finBig)*smoothstep(.4,.98,dot(r,vec3(-.50,.78,.38)))*open;
${n?`    // A structure's stones stand wet in the goo: navy slate that goes down into it, lighter only toward the top.
    if(finBig>.5)c=mix(vec3(.0125,.0150,.0270)+.35*c*vec3(.75,.88,1.15),c*vec3(.86,.92,1.04),smoothstep(-.1,1.5,p.y));
`:``}    return ${n?`mix(finSeen(c),c,.55*finBig*smoothstep(1.1,.0,p.y))`:`finSeen(c)`}+vec3(1.,.21,.018)*glow*.55;
  }
`,u={nest:.35,husk:.25,other:.12},d=.13,f=.25,p=.4,m=.8,h=.02,g=Array.from({length:6},(e,t)=>[Math.sin(t*Math.PI/3),Math.cos(t*Math.PI/3)]);function _(e,t,n,r){if(e.depth(t,n)<h)return;let i=e.top(t,n);if(!Number.isFinite(i))return;let a=i,o=i,s=1;for(let[c,l]of g){let u=t+c*r,d=n+l*r;if(e.depth(u,d)<h)continue;let f=Math.min(i+m,Math.max(i-m,e.top(u,d)));a+=f,s++,o=Math.max(o,f)}return(a/s+o)/2}function v(e,t,n,r,i){let a=n===void 0?t:Math.max(t,n-r);return Math.max(t,y(e,a,i))}function y(e,t,n){if(e===void 0)return t;let r=t+(e-t)*Math.exp(-Math.max(0,n)/f);return n>0?Math.min(t+p,Math.max(t-p,r)):r}var b=.15;function x(e,t,n,r,i){let{from:a,to:o}=e,s=e.phase,c=Math.hypot(o.x-a.x,o.z-a.z),l=(e.y-(a.y+(o.y-a.y)*s))/(s*(1-s)),u=Math.max(8,Math.ceil(c*12)),d=1,f=1,p=a;for(let e=1;e<=u&&(d===1||f===1);e++){let t=e/u,s={x:a.x+(o.x-a.x)*t,y:a.y+(o.y-a.y)*t+l*t*(1-t),z:a.z+(o.z-a.z)*t};d===1&&(s.y<n(s.x,s.z)+b||r?.(p,s))&&(d=(e-1)/u),f===1&&(i.depth(s.x,s.z)<h||s.y>=i.top(s.x,s.z))&&(f=t),p=s}return{rise:t,settle:Math.min(.45,d*.6),clear:f}}function S(e,t,n,r,i,a){let o=e.settle>0?Math.min(1,Math.max(0,t/e.settle)):1,s=e.rise*(1-o*o*(3-2*o));return t>=e.clear||a.depth(n,i)<h?s:Math.max(s,a.top(n,i)+.2*(1-t/e.clear)-r)}export{x as a,o as c,_ as i,c as l,d as n,S as o,v as r,l as s,u as t,s as u};