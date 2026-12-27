//# allFunctionsCalledOnLoad
import{Dt as e,E as t,Lt as n,Pt as r,Qt as i,U as a,ar as o,fa as s,ir as c,j as l,mr as u,or as d,qt as f,ra as p,ro as m,sn as h,ta as g,tr as _,z as v}from"./three.core-DYovrwfO.js";import{t as y}from"./rounded-box-B1ZhUrcu.js";import{a as b}from"./big-small-CfzY1TYF.js";import{M as x,N as S}from"./curved-land-sdywK6uw.js";import"./surface-vw92-PEJ.js";import{a as C}from"./polish-Qq2eXiXb.js";import{t as w}from"./fused-level-CQOlIkwM.js";import{n as T,t as E}from"./waterside-plan-B1TQw9Bf.js";import{o as D}from"./withered-Ws3wLQmX.js";import{t as O}from"./studio-kit-Cor3gZYF.js";import{r as k}from"./far-shapes-B12YIigW.js";import{t as A}from"./coastal-air-C8ZzhxqT.js";import{f as j,i as M,p as N,r as P,t as F}from"./fused-cascade-DmOdHvpy.js";var{sin:I,cos:L,PI:R}=Math,z=(e,t=1)=>new a(e).multiplyScalar(t);function B(e){let t=[],r=[];function i(e,n,i,a,o=a,s=a){t.push(...e,...n,...i),r.push(...a.toArray(),...o.toArray(),...s.toArray())}function a(){let t=e===`reef`,n=e===`pebble`,r=t?6772584:n?0xcfa77a:8811128,a=[[-.88,-.36],[-.44,-.64],[.36,-.62],[.88,-.39],[1,.08],[.65,.53],[-.13,.68],[-.83,.41],[-.97,.1]],o=[[-.6,.7,0,4469564],[0,1,0,t?2180181:6307913],[.18,.94,-.02,t?3950171:r],[.43,.86,-.05,r],[.48,.84,-.07,t?9732224:0xaa8e77],[.7,.58,-.2,n?0xf0cd91:0xbba38d]],s=[];for(let[e,[t,n,r,c]]of o.entries()){let o=a.map(([i,a],o)=>{let s=1-e/5*(o===3?.24:o===6?.1:.035);return[(i*n*s+r)*.96,t+(e>=2?-.25*i+.08*a+.073*I(o*7):0),a*n*s]});if(e)for(let[t,n]of o.entries()){let r=(t+1)%o.length,a=.93+.21*I(t*13.9),l=z(c,a),u=z(c,a*(e===5?1.18:.85));i(s[t],n,o[r],u,l,l),i(s[t],o[r],s[r],u,l,u)}s=o}let c=[-.26,.83,.03],l=n?0xe5c589:t?9736860:0xc2a483;for(let e=0;e<s.length;e++)i(c,s[(e+1)%s.length],s[e],z(l,1.08),z(l),z(l));if(t)for(let[e,t,n,r]of[[-.48,.881,.04,.082],[-.36,.851,.16,.057],[-.57,.899,.15,.046]]){let a=i=>[e+r*L(i),t-.42*r*L(i),n+r*I(i)];for(let r=0;r<6;r++){let o=a(r*R/3),s=a((r+1)*R/3),c=[e,t-.21,n],l=z(0xffe6b3);i(c,o,s,z(0xa18668),l,l),i([e,t-.014,n],s,o,z(6111552),l,l)}}}function o(e,t,n,r,a,o,s){let c=L(e),l=I(e),u=(e,t,n)=>[c*e-l*n,t,l*e+c*n],d=u(.015,-.27,0),f=u(t*.46,r*.76,0),p=u(t,r-a,0),m=u(t*.47,r*.61,-n),h=u(t*.47,r*.61,n),g=z(o,.48),_=z(o,1.16),v=z(s);i(d,m,f,g,_,v),i(d,f,h,g,_,z(o)),i(m,p,f,_,v,v),i(f,p,h,_,v,z(o))}function s(e,t){let n=.46*L(e),r=.46*I(e),a=[n,t,r],o=z(9857321);i([0,-.08,0],[.052,0,.043],a,o),i([0,-.08,0],a,[n-.043,t,r-.021],o);let s=z(0xfff1bc),c=z(0xff6d22);for(let o=0;o<5;o++){let l=o*R*.4+e,u=[n+.265*L(l),t+.11,r+.265*I(l)],d=[n+.24*L(l+.9),t+.13,r+.24*I(l+.9)];i(a,u,d,c,s,s),i(a,d,[n+.13*L(l+.6),t-.06,r+.13*I(l+.6)],c,s,c)}}if(e===`reef`||e===`slate`||e===`pebble`)a();else{let t=e===`oat`,n=e===`iris`;for(let e=0;e<(t?17:11);e++){let r=e*2.3999,i=.5+.5*L(e*4.62),a=e%3/3;t?o(r,.48+.4*i,.086,1+.49*a,.62*i,7967257,0xffe382):o(r,.92-.34*a,.175+.073*i,.53+.8*a,.21*i,n?2654825:1271120,e%3==0?0xdbed63:n?0xadf341:8320687)}if(n)for(let e=0;e<3;e++)s(2.093*e,1.22+.24*e)}let c=new l;return c.setAttribute(`position`,new n(t,3)),c.setAttribute(`color`,new n(r,3)),c.computeVertexNormals(),c.computeBoundingBox(),c.computeBoundingSphere(),c}var V=(e,t,n)=>({x:e,z:t,width:n}),H={source:V(106.23,33.66,.68),reach:[V(106.13,34.32,.68),V(105.85,34.78,.65),V(105.54,35.16,.65),V(105.39,35.49,.62),V(105.42,35.73,.54),V(105.5,35.97,.49),V(105.65,36.25,.6),V(106.72,36.88,.71),V(107.32,37.57,1),V(107.78,38.33,1.01),V(107.91,38.99,1.05),V(107.95,39.22,1.16)],lip:V(108.03,39.97,1.31),catch:V(108.29,41.73,1.23)},U=-.17,W=.075,G=30;function K(e,t){let{x:n,z:r,width:i}=t,a=x(e,n,r);return Array.from({length:72},(t,o)=>{let s=2*Math.PI*o/72,c=Math.cos(s),l=Math.sin(s),u=i*(2.36+.32*Math.sin(s*3-.4)+.2*Math.cos(s*5+.2)-.59*l+.13*Math.sin(s*7)),d=.01;for(;d+.025<u&&Math.abs(x(e,n+c*(d+.025),r+l*(d+.025))-a)<.04;)d+=.025;return d})}function q(e,t){if(!(`size`in e)||!e.size)throw Error(`Use an explicitly sized terrain board.`);let{cols:n,rows:r}=e.size,i=[t.source,...t.reach,t.lip];if(i.length>32)throw Error(`Too many river handles.`);let a=e=>[e.x,e.z,e.width].every(Number.isFinite)&&e.width>0&&e.width<=4&&e.x-e.width>=0&&e.x+e.width<n&&e.z>=0&&e.z<r;if(![...i,t.catch].every(a))throw Error(`Water handle outside the terrain.`);let o=[],s=0;for(let t=1;t<i.length;t++){let n=i[t-1],r=i[t],a=Math.hypot(r.x-n.x,r.z-n.z);if(a<.1||a>40)throw Error(`Invalid river reach length.`);let c=Math.ceil(a/.045);for(let i=t===1?0:1;i<=c;i++){let t=i/c,l=n.x+(r.x-n.x)*t,u=n.z+(r.z-n.z)*t,d=n.width+(r.width-n.width)*t,f=Array.from({length:17},(t,n)=>x(e,l+d*(2*n/16-1),u)+W),p=Math.max(...f);if(p-Math.min(...f)>1.15||Math.min(...f)<0)throw Error(`River crosses an unsupported bank at `+[l,u]);o.push({x:l,z:u,width:d,y:p,heights:f,distance:s+t*a})}s+=a}for(let e=o.length-2;e>=0;e--){let t=o[e],n=o[e+1],r=Math.max(t.y,n.y);if(r-t.y>.24)throw Error(`River points uphill at `+[t.x,t.z]);t.y=r;for(let e=0;e<=16;e++)t.heights[e]=Math.max(t.heights[e],n.heights[e])}for(let e=0;e<=16;e++){let t=0,n=0,r=-1;for(let i of o){let a=i.heights[e];t-a>.45&&(r=i.distance,n=t),t=a;let o=i.distance-r;o<.4&&(i.heights[e]=Math.max(a,n-16*o*o))}}for(let e of o)e.y=Math.max(...e.heights);o[0].head=K(e,t.source);let c=o.at(-1),l=t.catch,u=Array.from({length:17},(t,n)=>x(e,l.x+l.width*(2*n/16-1),l.z)),d=Math.hypot(c.x-l.x,c.z-l.z);if(u.some(e=>e>=0)||c.y<1||d<.1||d>2)throw Error(`Fall must end in a nearby open catch below the lip.`);if(c.y-Math.min(...c.heights)>.15)throw Error(`Fall lip must be level across the channel.`);for(let t=1;t<=G;t++){let n=t/G,r=c.x+(l.x-c.x)*n,i=c.z+(l.z-c.z)*n,a=c.y+(-.20500000000000002-c.y)*n*n,u=c.width+(l.width-c.width)*n-.13*Math.sin(n*Math.PI)*Math.min(c.width,l.width);for(let t=0;t<=16;t++)if(x(e,r+u*(2*t/16-1),i)>a)throw Error(`Waterfall intersects its cliff.`);let d=o.at(-1);s+=Math.hypot(r-d.x,i-d.z,a-d.y),o.push({x:r,z:i,y:a,width:u,distance:s,flight:n})}return o}var J=`
  uniform float clock;
  varying vec2 coord;
  float hash(vec2 p){
    vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
               mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
  }
  const vec3 spray=vec3(.84,1.,.98);
`,Y=`
  ${j}
  varying vec2 profile;
  void main(){
    float u=coord.x, flow=coord.y-clock;
    float flight=profile.x>1.5 ? profile.x-2. : profile.x;
    float fall=min(1.,flight*2.6);
    float surge=profile.y;
    // Broad travelling strokes under finer, broken streaks. Travel time
    // increases more slowly per metre as the descending sheet speeds up.
    float distortion=noise(vec2(3.*u,flow*1.7))-.5;
    float lane=u+(.072-.048*fall)*distortion;
    float film=threads(2.*lane-1.,flight,flow,distortion+.5);
    float current=noise(vec2(11.*lane+1.6*distortion,flow*1.92));
    float ribbon=smoothstep(.47,.83,current);
    float flume=noise(vec2(6.*lane,flow*3.1));
    float foam=noise(vec2(25.*lane,flow*7.));
    float fleck=noise(vec2(41.*lane,flow*17.));
    float rim=abs(u*2.-1.);
    float edge=smoothstep(.70,.98,rim+.18*distortion);
    float holes=smoothstep(.77,1.,rim+.12*(foam-.5));
    float wash=clamp(.63*surge+.38*fall+.30*edge,0.,1.);
    vec3 col=mix(vec3(.002,.102,.136),vec3(.01,.60,.58),
      clamp(.05+flume*.77+.16*edge+.23*ribbon,0.,1.));
    col=mix(col,vec3(.23,.82,.86),.25*foam+.49*wash);
    float white=smoothstep(.65,.83,.47*foam+.26*flume+.27*fleck+.21*wash);
    float curl=smoothstep(.59,.78,edge*.49+.45*foam+.25*fleck);
    col=mix(col,spray,clamp(.90*white+.63*curl+.28*wash,0.,1.));
    float thread=smoothstep(.30,.86,foam+.23*fleck);
    col=mix(col,spray,.12*thread*fall+.086*edge+.11*ribbon*thread+.51*film);
    float alpha=(.88+.09*wash)*(1.-holes)*smoothstep(0.,.52,coord.y);
    alpha*=1.-.53*fall*(1.-thread)*smoothstep(.32,.89,rim);
    // Let the last fraction of the falling sheet dissolve into the foam.
    alpha*=1.-.32*smoothstep(.87,1.,min(profile.x,1.))*fall;
    if(profile.x>1.5){
      // Narrow curling ribbons peel away from the curtain and break up
      // before reaching the catch. Their fork starts at the same lip.
      float shuttle=noise(vec2(1.7*u,flow*7.));
      float vapor=smoothstep(.04,.44,profile.x-2.);
      alpha*=vapor*smoothstep(.41,.78,shuttle)*.70;
      col=mix(col,spray,.60);
    }
    gl_FragColor=vec4(col,alpha);
    #include <colorspace_fragment>
  }`,X=`
  void main(){
    vec2 p=coord;
    float swash=noise(1.7*p+vec2(.17,-.37)*clock);
    float eddy=noise(3.12*p+vec2(.28,-.43)*clock);
    // Ripple fragments around an off-centre upwelling. UV is measured in
    // tiles, independent of the irregular cuts where rock meets the water.
    float r=length((p+vec2(.33,.51))*vec2(.79,1.08));
    float cycle=fract(r-.38*clock+.18*swash);
    float flash=smoothstep(.86,.95,cycle)*(1.-smoothstep(.95,1.,cycle));
    float glint=flash*smoothstep(.39,.8,eddy)*(1.-smoothstep(.5,1.58,r));
    float depth=1.-smoothstep(.13,2.1,r+.33*eddy);
    vec3 c=mix(vec3(.002,.106,.145),vec3(.012,.43,.39),depth*.47+swash*.36+.15*eddy);
    c=mix(c,spray,.49*glint+.12*smoothstep(.75,.91,eddy));
    gl_FragColor=vec4(c,.86);
    #include <colorspace_fragment>
  }`,ee=`
  ${N}
  void main(){
    vec2 p=coord;
    float a=atan(p.y,p.x+.00001);
    float chop=noise(5.1*p+vec2(.4,-1.4)*clock);
    // Expand with the outgoing current. Keep the impact bright and narrow,
    // with dissolving arcs and a short, translucent run into the inlet.
    float r=length(p*vec2(1.05,1.))+.024*sin(a*5.+2.*clock)+.055*(chop-.5);
    float front=fract(2.4*r-clock*.79+.032*sin(a*7.));
    float wave=smoothstep(.57,.79,front)*(1.-smoothstep(.79,.99,front));
    float breaks=smoothstep(.23,.71,noise(vec2(p.x*7.,p.y*5.-clock*.49)));
    float arcs=wave*breaks*(1.-smoothstep(.19,.62,fwidth(r)*2.4));
    float burst=1.-smoothstep(.13,.41,length((p+vec2(0.,.065))*vec2(.81,1.61))+.17*(chop-.47));
    float eddy=noise(12.*p+vec2(1.34,-1.83)*clock);
    float bubbles=smoothstep(.53,.82,eddy)*(1.-smoothstep(.21,.76,r));
    float wake=(1.-smoothstep(.09,.55,abs(p.x+.09*(chop-.5))))*smoothstep(.05,.42,p.y);
    float lace=smoothstep(.44,.8,noise(vec2(p.x*18.,p.y*5.-clock*1.6)))*wake;
    float blend=1.-smoothstep(.37,.99,r+.08*(chop-.5));
    float roller=wakes(p,clock,chop);
    float whites=clamp(burst*.91+arcs*.51+bubbles+.54*lace+.71*roller,0.,1.);
    vec3 col=mix(vec3(.016,.54,.53),spray,whites);
    float alpha=blend*clamp(.15+.19*chop+burst+.51*arcs+.76*bubbles+.38*lace+.74*roller,0.,1.);
    gl_FragColor=vec4(col,alpha);
    #include <colorspace_fragment>
  }`;function te(e){let t=new f;t.name=`Crown Lagoon spring`;let r={value:0},i=[],a=e[0],s=e.at(-1),c=e.filter(e=>e.flight);function u(e,a,s,c,u,d,f,p){let m=new l;m.setAttribute(`position`,new n(a,3)),m.setAttribute(`uv`,new n(s,2)),f&&m.setAttribute(`section`,new n(f,2)),m.setIndex(c);let h=new g({transparent:!0,depthWrite:!1,side:2,uniforms:{clock:r},vertexShader:p??`
        attribute vec2 section;
        varying vec2 profile;
        varying vec2 coord;
        void main(){
          coord=uv;
          profile=section;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:J+u});h.forceSinglePass=!0;let _=new o(m,h);return _.name=e,_.renderOrder=d,_.raycast=()=>{},t.add(_),i.push(()=>{h.dispose(),m.dispose()}),_}if(a.head){let e=[a.x,a.y-.053,a.z],t=[0,0],n=[],r=a.head.length;a.head.forEach((i,o)=>{let s=Math.cos(2*Math.PI*o/r),c=Math.sin(2*Math.PI*o/r);e.push(a.x+s*i,a.y-.053,a.z+c*i),t.push(s*i/a.width,c*i/a.width),n.push(0,1+(o+1)%r,o+1)}),u(`Spring basin`,e,t,n,X,3)}let d=[],p=[],m=[],h=[],_=0,v=0;e.forEach((t,n)=>{let r=e[n-1]??t,i=t.flight??0,a=Math.max(0,r.y-t.y),o=t.distance-r.distance;_+=i?1/c.length:Math.hypot(o,a)/(2.65+Math.min(3,a*45)),v=Math.max(v-o*1.6,Math.min(1,a*4));for(let e=0;e<=16;e++){let r=e/16,a=t.heights?.[e]??t.y;if(d.push(t.x+(2*r-1)*t.width,a+.022*Math.sin(r*Math.PI),t.z),p.push(r,_),m.push(i,v),n&&e){let e=d.length/3-1,t=e-16-2;h.push(t,e-1,t+1,t+1,e-1,e)}}});for(let e of[-1,1]){let t=0;for(let n of c){let r=n.flight,i=n.x+e*n.width*(.79+.41*r),a=.093*n.width*(1-.38*r);for(let o of[-1,0,1])if(d.push(i+o*a,n.y,n.z+(.35+.16*e)*r),p.push((o+1)/2,_-1+r+.31*e),m.push(2+r,1),t&&o>-1){let e=d.length/3-1;h.push(e-4,e-1,e-3,e-3,e-1,e)}t++}}u(`Watercourse and falls`,d,p,h,Y,4,m);let y=s.width;u(`Tidal splash rings`,[-2*y,0,-1.84*y,2*y,0,-1.84*y,2*y,0,1.84*y,-2*y,0,1.84*y],[-1,-1,1,-1,1,1,-1,1],[0,2,1,0,3,2],ee,5).position.set(s.x,U+.022,s.z+.22*y);let b=[],x=[],S=[],C=[];for(let e=0;e<48;e++){let t=e<16,n=t?e:e-16,r=n*2.399963;for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.push(s.x+.68*y*Math.sin(r),U+.04,s.z+.16*y*Math.cos(r)),x.push(e,i),S.push(n*.617%1,(t?2:0)+(n*.391+.13)%1);let i=4*e;C.push(i,i+1,i+2,i,i+2,i+3)}let w=u(`Plunge spray`,b,x,C,`
    varying vec3 plume;
    void main(){
      float radius=length(coord);
      float opacity=.86*(1.-smoothstep(.42,1.,radius));
      vec3 color=spray;
      if(plume.x>.5){
        float wisp=noise(coord*2.1+vec2(plume.z*13.,-plume.y*2.2));
        float airy=1.-smoothstep(.08,.98,radius+.24*(wisp-.5));
        float fade=smoothstep(0.,.25,plume.y)*(1.-smoothstep(.34,1.,plume.y));
        opacity=.18*fade*airy*(.55+.70*wisp);
        color=mix(vec3(.48,.84,.91),spray,wisp);
      }
      gl_FragColor=vec4(color,opacity);
      #include <colorspace_fragment>
    }`,6,S,`
      attribute vec2 section;
      varying vec2 coord;
      varying vec3 plume;
      uniform float clock;
      void main(){
        float mist=step(1.5,section.y);
        float speed=fract(section.y);
        float t=fract(clock*mix(1.24+.83*speed,.46+.21*speed,mist)+section.x);
        float a=section.x*57.1;
        vec3 p=position;
        vec2 size;
        if(mist>.5){
          // Slow rising air, spreading away from the curtain and drifting
          // toward the open water before dissipating over the catch.
          p.x+=(.22+sin(a)*.87)*t+.13*sin(4.*t+a);
          p.y+=.13+t*(2.-t)*(1.23+.82*speed);
          p.z+=.12+t*(.63+.32*cos(a));
          size=vec2(1.22,1.04)*(.39+.61*t+.22*speed);
        }else{
          p+=vec3(sin(a)*.70*t,4.*t*(1.-t)*(.25+.86*speed),(.36+.6*cos(a))*t);
          size=vec2(.062,.134-.078*(4.*t*(1.-t)))*(.6+.52*section.x)*min(1.,9.*t*(1.-t));
        }
        vec4 v=modelViewMatrix*vec4(p,1.);
        v.xy+=uv*size;
        coord=uv;
        plume=vec3(mist,t,section.x);
        gl_Position=projectionMatrix*v;
      }`);return w.geometry.computeBoundingSphere(),w.geometry.boundingSphere.radius+=4.2,{group:t,update:e=>{r.value=e},dispose:()=>i.forEach(e=>e())}}var Z=-.17;function ne(r,p,y){let b=new f;b.name=`XL coastal springs`;let{cols:C,rows:w}=S(r),T=[],E=[],D=[],O=[],k={value:0},A=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),j=[],M=[];function N(e){let t=(t,n)=>(e?t:n)-p,n=(t,n)=>(e?n:t)-y,i=(e,i)=>x(r,t(e,i),n(e,i)),a=(e,r,i)=>t(e,r)>i&&n(e,r)>i&&t(e,r)<C-i&&n(e,r)<w-i;if(e?!a(427,236,2)||!a(440,238,3):!a(160,121,2)||!a(166,122,3))return;let o=[T.length,E.length,D.length,O.length,M.length],s=!0,c=0;function l(e,r,a,o,l,u,d=0,f=0,p=0){let m=T.length/3;for(let h=0;h<=21;h++){let g=2*h/21-1,_=Math.max(0,l),v=1-g*g,y=o*Math.sin(_*Math.PI*.86)*(.52*v+.14*Math.sin(g*5+c*2)+.08*Math.sin(g*9-c)),b=e+g*o*d+y,x=r+o*g;if(a<0&&i(b,x)>=0&&(s=!1),T.push(t(b,x),a+v*.027,n(b,x)),E.push(g,c,_,l>=0?1+p:f),u&&h<21){let e=m+h,t=e-21-1;D.push(t,e,t+1,t+1,e,e+1)}}}function u(e,t){let n=new v(t.map(e=>new m(...e))),r=(t.length-1)*7,a=n.getPoint(0);for(let o=0;o<=r;o++){let u=n.getPoint(o/r),{x:d,y:f,z:p}=u;for(let t of[-.93,-.45,0,.45,.93]){let n=i(d-(o===r?.008:0),f+p*t);Math.abs(n-e)>.13&&(s=!1)}c+=Math.hypot(d-a.x,f-a.y)/2.8;let m=_.smoothstep(d-t[t.length-1][0],-.44,0);l(d,f,e+.046,p,-1,o>0,0,m),a=u}}function d(r,a,o,u,d,f,p=0){let m=u-d,h=14+Math.ceil(m*3),g=Math.sqrt(m/9);for(let e of[-.8,0,.8]){let t=r+p*o*e,n=a+o*e;(i(t-.07,n)<u-.1||i(t+.07,n)>d+.1)&&(s=!1)}let _=c;_===0&&M.push({x:t(r,a),y:u+.046,z:n(r,a),east:e});let v=m>1.8,y=a+(e?-.045:.11),b=r+f;(d===Z?i(b,y)>0:Math.abs(i(b,y)-d)>.1)&&(s=!1);for(let e of v?[1,0]:[0])for(let t=0;t<=h;t++){let n=t/h,i=Math.sin(n*Math.PI),s=n*n*n;c=_+g*n;let v=o*(1-.24*i+.57*s),b=_===0?.077*(1-n)**3:0,x=r+f*n-b,S=a+(y-a)*n*n,C=u+.046-m*n*n-(d===Z?.12:0)*s;if(e){let r=(d===Z?-1:1)*o*(.58+.91*n+.28*i);l(x-.29*f*n,S+r,C,o*(.29-.13*i),n,t>0,0,0,e)}else l(x,S,C,v,n,t>0,p*(1-n))}O.push({x:t(b,y),y:d+.067,z:n(b,y),radius:d===Z?o*4.25:o*1.98,sea:d===Z,east:e,reach:f,height:m,width:o,airTime:g})}e?(d(427.46,236.46,.29,10.43,9,.73,1),u(9,[[428.04,236.46,.27],[428.53,236.48,.57],[429.12,236.29,.5],[429.94,235.89,.36],[430.57,235.94,.39],[431.45,236.43,.49],[432,236.5,.48]]),d(432,236.5,.48,9,5,1.03),u(5,[[432.87,236.5,.36],[433.39,236.49,.71],[434.15,236.26,.55],[434.76,235.94,.4],[435.32,236.14,.42],[436,236.55,.55]]),d(436,236.55,.55,5,3,.75),u(3,[[436.6,236.56,.36],[437.08,236.66,.65],[437.7,237.06,.53],[438.36,237.43,.38],[439,237.5,.47]]),d(439,237.5,.47,3,Z,1.73)):(d(160,121.47,.29,8.48,7,.64),u(7,[[160.51,121.46,.35],[160.96,121.4,.61],[161.55,120.93,.48],[162.1,120.46,.38],[162.67,120.58,.44],[163.51,121.34,.53],[164,121.49,.47]]),d(164,121.49,.47,7,Z,2.01)),s||([T.length,E.length,D.length,O.length,M.length]=o)}N(!1),N(!0);let P;if(O.length){let f=new l;f.setAttribute(`position`,new n(T,3)),f.setAttribute(`current`,new n(E,4)),f.setIndex(D);let _=new g({transparent:!0,depthWrite:!1,side:2,uniforms:{clock:k},vertexShader:re,fragmentShader:ie});_.forceSinglePass=!0;let v=new o(f,_);v.name=`Spring run and falling sheets`,v.renderOrder=12,b.add(v);let S=new l,C=[],w=[],A=[],N=[],F=[[-1,-1],[-1,1],[1,1],[1,-1]];for(let{x:e,y:t,z:n,radius:r,sea:i,east:a,height:o}of O){let s=C.length/3;for(let[c,l]of F)C.push(e+r*c,t,n+r*l),w.push(a?c:l,a?l:c,+!!i,s*.71),N.push(0,0,0,Math.sqrt(o/7.17));A.push(s,s+1,s+2,s,s+2,s+3)}for(let e of O){let t=Math.sqrt(e.height/7.17),n=7+Math.round(17*t);for(let r=0;r<n;r++){let n=C.length/3,i=r*2.39996+e.x*.45,a=e.height>1.8&&r%4==0,o=a?-.29*e.reach:.08,s=e.width*(a?e.sea?-1.49:1.49:1.23*Math.sin(i)),c=t*(.55+.6*Math.cos(i)),l=1.15*Math.sin(i)*t,u=t*(1.25+.81*Math.cos(i*7)),d=(r*.61803+e.z*.131)%1;for(let[n,r]of F)C.push(e.x+(e.east?o:s),e.y,e.z+(e.east?s:o)),w.push(n,-r,2,d),N.push(e.east?c:l,u,e.east?l:c,t);A.push(n,n+1,n+2,n,n+2,n+3)}}S.setAttribute(`drift`,new n(N,4)),S.setAttribute(`position`,new n(C,3)),S.setAttribute(`impact`,new n(w,4)),S.setIndex(A),S.computeBoundingSphere(),S.boundingSphere.radius+=3.8;let I=new g({transparent:!0,depthWrite:!1,uniforms:{clock:k},vertexShader:ae,fragmentShader:oe}),L=new o(S,I);L.name=`Broken foam and expanding wakes`,L.renderOrder=13,b.add(L);let R=O.flatMap(e=>Array.from({length:e.sea?46:27},(t,n)=>{let r=n*2.39996+e.x*.45,i=n%3==0,a=n%4!=0,o=Math.sqrt(e.height/7.17),s=e.radius*(.24+.19*Math.sin(r*3)+(a?.38*o:0)),c=Math.sin(r)*e.width,l=e.x+(e.east?0:c),u=e.z+(e.east?c:0);if(i){let t=e.reach*(.47+.57*Math.abs(Math.cos(r*2))),i=c*(.53+.74*Math.cos(r*3));return{x:l-(e.east?e.reach:0),z:u-(e.east?0:e.reach),y:e.y+e.height,dx:e.east?t:i,dz:e.east?i:t,phase:n*.61803%1,height:.11+.045*Math.cos(r),descent:e.height*Math.min(1,(t/e.reach)**2*.91),speed:1.04/(e.airTime*t/e.reach),size:a?.022:.036}}let d=(a?.9:.15)*o*(.91+.48*Math.sin(r*7));return{x:l,z:u,y:e.y,dx:Math.cos(r)*s,dz:Math.sin(r)*s,phase:n*.61803%1,height:d,speed:Math.sqrt(9/(4*d)),descent:0,size:(a?.032:.082)*(e.sea?1.19:.84)*(.94+.26*Math.cos(r*5))}})),z=new i(1,0),V=new d({color:0xe9fffa,transparent:!0,opacity:.91,depthWrite:!1}),H=new h(z,V,R.length);H.instanceMatrix.setUsage(e),H.name=`Cliff spray`,H.renderOrder=14,b.add(H);for(let e of[v,L,H])e.raycast=()=>{};let U=new c;P=e=>{for(let t=0;t<R.length;t++){let{x:n,y:r,z:i,dx:a,dz:o,phase:s,speed:c,height:l,descent:u,size:d}=R[t],f=(e*c+s)%1,p=4*f*(1-f),m=d*Math.min(1,p*3),h=u?f:.26+.74*f;U.makeScale(m,m*(u?1+2.7*f:1.47-.77*p),m),U.setPosition(n+a*h,r+l*p-u*f*f,i+o*h),H.setMatrixAt(t,U)}H.instanceMatrix.needsUpdate=!0};let W=new t,G=new m;for(let{x:e,y:t,z:n,dx:r,dz:i,height:a,descent:o}of R)W.expandByPoint(G.set(e,t+a,n)),W.expandByPoint(G.set(e+r,t-o,n+i));H.boundingSphere=W.expandByScalar(.24).getBoundingSphere(new s);let K=[];O.some(e=>e.east)&&K.push([428.77,237.13,9,.34],[429.19,237.01,9,.16],[433.78,235.56,5,.36],[433.24,235.63,5,.24],[434.27,235.53,5,.12],[433.41,237.32,5,.22],[437.26,237.58,3,.32],[436.98,237.34,3,.14]),O.some(e=>!e.east)&&K.push([120.66,160.94,7,.31],[120.7,160.52,7,.15],[122,160.76,7,.29]);let q=B(`reef`),J=new u({vertexColors:!0,roughness:.48}),Y=[[-.42,-.03,.32,.23],[.41,-.09,.22,.19],[-.16,.19,.32,.37],[.24,.15,.25,.24]],X=new h(q,J,K.length+Y.length*M.length);X.name=`Basin stones`,X.castShadow=X.receiveShadow=!0,X.count=0;for(let[e,t,n,i]of K)Math.abs(x(r,e-p,t-y)-n)>.12||(U.makeRotationY(e+t*2).scale(new m(i*1.14,i*.76,i)),U.setPosition(e-p,n+.028,t-y),X.setMatrixAt(X.count++,U));for(let e of M){let t=e.east?Math.PI*.75:0,n=Math.cos(t),r=Math.sin(t);for(let[i,o,s,c]of Y)U.makeRotationY(t).scale(new m(c,.19,s)),U.setPosition(e.x+n*i,e.y+o,e.z-r*i),X.setMatrixAt(X.count,U),X.setColorAt(X.count++,new a(.55,.65,.76))}X.raycast=()=>{},b.add(X),j.push(()=>{X.dispose(),J.dispose(),q.dispose(),f.dispose(),_.dispose(),S.dispose(),I.dispose(),H.dispose(),z.dispose(),V.dispose()})}let F=-1;function I(e){let t=A?.matches?.43:Math.max(0,e);F!==t&&P&&(F=k.value=t,P(t))}return I(0),{group:b,update:I,dispose(){P=void 0,b.removeFromParent(),b.clear();for(let e of j.splice(0))e()}}}var re=`
  attribute vec4 current;
  varying vec4 v;
  void main(){
    v=current;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,ie=`
  ${j}
  varying vec4 v;
  uniform float clock;
  float hash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float dab(vec2 p){
    vec2 i=floor(p),d=fract(p);d=d*d*(3.-2.*d);
    vec2 s=vec2(1.,0.);
    return mix(mix(hash(i),hash(i+s),d.x),mix(hash(i+s.yx),hash(i+1.),d.x),d.y);
  }
  void main(){
    // Time of flight stretches marks as the falling water accelerates.
    float fall=min(v.w,1.),split=max(0.,v.w-1.);
    float p=v.y-clock+.22*split;
    float u=v.x+.09*(dab(vec2(2.*v.x,p*6.))-.5)+.028*sin(21.*p-v.x*5.);
    float rim=abs(u),aa=clamp(fwidth(v.x)*.75,.026,.29);
    float broad=dab(vec2(2.4*u,p*3.3));
    float sweep=dab(vec2(4.*u+.45*broad,p*5.2+.49*v.y));
    float fleck=dab(vec2(9.*u+broad,12.*p+.5*sweep));
    float shape=1.-smoothstep(.88-aa,1.+aa,rim+(fleck-.5)*.12);
    float fringe=smoothstep(.71,.95,rim);
    float crest=fall*(1.-smoothstep(.0,.28,v.z));
    float impact=smoothstep(.68,1.,v.z);
    // Wet contact at the seated edge, dark depths, then irregular blades
    // of brighter water that open towards the sea.
    vec3 stream=mix(vec3(.003,.084,.093),vec3(.021,.6,.51),
      clamp(.08+.45*broad+.41*sweep+.3*(fleck-.5),0.,1.));
    vec3 glass=mix(vec3(.002,.146,.214),vec3(.25,.78,.70),.62*broad+.38*sweep);
    float silk=threads(u,v.z,p,sweep);
    // The cleft is in shadow. Light only catches the front of the lip.
    float shade=smoothstep(.015,.18,v.y);
    vec3 water=mix(stream,glass,fall);
    water*=1.-.69*(1.-fall)*fringe-.12*split;
    float edge=smoothstep(.72-aa,.82,rim)*(1.-smoothstep(.81,.88+aa,rim));
    float glint=smoothstep(.54,.77,sweep)*smoothstep(.34,.59,fleck);
    float white=.69*silk+.64*glint+.21*edge*(.2+.8*broad)+.56*fall*fringe*sweep
      +(.44*crest+.68*impact)*(.18+.82*fleck)+.37*split;
    // The crumbling foot aerates before it reaches the pool.
    float air=impact*smoothstep(.22,.74,dab(vec2(12.*u+p,23.*p+sweep)));
    water=mix(water,vec3(.94,1.08,1.08),clamp(white+.48*air,0.,1.));
    float gaps=fall*smoothstep(.24,.9,v.z)*smoothstep(.25,.55,rim);
    shape*=1.-.92*gaps*(1.-smoothstep(.31,.53,.76*sweep+.24*fleck));
    shape*=mix(1.,smoothstep(.24,.57,fleck+.17*sweep),split);
    water*=mix(vec3(.19,.35,.47),vec3(1.),shade);
    gl_FragColor=vec4(water,shape*(.96-.08*fall-.16*split));
    #include <colorspace_fragment>
  }`,ae=`
  attribute vec4 impact;
  attribute vec4 drift;
  uniform float clock;
  varying vec4 v;
  varying vec2 plume;
  void main(){
    v=impact;
    plume=vec2(0.,drift.w);
    vec3 center=position;
    float size=0.;
    if(impact.z>1.5){
      float age=fract(impact.w+clock*(.69+.38*impact.w));
      float lift=age*(2.-age);
      center+=drift.xyz*vec3(lift,.75*lift, lift);
      center.y+=.036;
      size=drift.w*(.36+.73*age);
      plume.x=smoothstep(.0,.13,age)*(1.-smoothstep(.16,1.,age));
    }
    vec4 eye=modelViewMatrix*vec4(center,1.);
    // The local block scale differs between the Studio and Game cameras.
    eye.xy+=impact.xy*size*length(modelViewMatrix[0].xyz);
    gl_Position=projectionMatrix*eye;
  }
`,oe=`
  ${N}
  varying vec4 v;
  varying vec2 plume;
  uniform float clock;
  void main(){
    float t=clock+v.w;
    if(v.z>1.5){
      vec2 p=v.xy;
      float curl=sin(5.*p.x+8.*v.w+t*2.)*cos(6.*p.y-3.*t);
      float body=1.-smoothstep(.03,.93,dot(p,p)+.13*curl);
      float feather=.5+.5*sin(p.x*11.+t)*cos(p.y*9.-t*3.);
      float alpha=(.12+.21*plume.y)*plume.x*body*body*(.59+.54*feather);
      gl_FragColor=vec4(.8+.09*curl,1.,.98,alpha);
    }else{
      // The glassy depression underneath the broken foam darkens the
      // contact. Big drops sweep longer-lived bubbles out into the sea.
      float a=atan(v.y,v.x+.00001);
      // Fade angular detail at the pole to avoid a flickering pinwheel.
      float radius=length(v.xy),polar=smoothstep(.04,.31,radius);
      float r=radius+polar*(.038*sin(a*5.+t*2.)+.025*sin(a*9.-t*3.));
      float scatter=.5+.5*polar*sin(7.*a+sin(11.*a+4.*t)+r*8.);
      vec2 d=v.xy;
      d.y*=.82;
      float lobe=min(length(d-vec2(.02,.17)),length(d+vec2(.17,.21)));
      float foam=1.-smoothstep(.10,.29+.16*scatter+.05*plume.y,lobe+.022*polar*sin(13.*a+4.*t));
      foam=max(foam,1.-smoothstep(.06,.22,radius));
      float crest=pow(.5+.5*cos(r*24.-t*6.2),7.)*smoothstep(.12,.79,scatter);
      float ring=crest*smoothstep(.14,.37,r)*(1.-smoothstep(.55,1.,r));
      ring=mix(ring,wakes(v.yx,t,scatter),.47+.38*v.z);
      float bank=1.-smoothstep(.56,.91,r);
      float bubbles=smoothstep(.68,.89,scatter)*bank*plume.y*(.48+.38*sin(42.*r-6.*t));
      vec3 deep=mix(vec3(.008,.23,.27),vec3(.012,.43,.42),smoothstep(.25,.68,r));
      vec3 col=mix(deep,vec3(.92,1.11,1.07),clamp(foam+1.24*ring+bubbles,0.,1.));
      float alpha=max(foam,max(ring+bubbles,bank*(.94-.36*v.z)));
      gl_FragColor=vec4(col,min(1.,alpha)*(1.-smoothstep(.89,.99,r)));
    }
    #include <colorspace_fragment>
  }`,{abs:Q,sin:$}=Math,se=()=>{};function ce(e){return le(e,e.sculpt?.voxels?.version===3?e=>te(q(e,H)):ne)}function le(e,t){let n=E(e);if(!n)return;let r=T(e,n),i=new f,o=new f;i.name=`Waterside`,o.name=`Surf contacts`,i.add(o);let s=t?.(e.sculpt.voxels,n.x,n.z);s&&i.add(s.group);let l=new Map;for(let e of r)l.has(e.kind)||l.set(e.kind,[]),l.get(e.kind).push(e);let d=Array.from(l,([e,t])=>{let n=e===`reef`||e===`slate`||e===`pebble`,r=B(e),s=new u({vertexColors:!0,roughness:e===`reef`?.48:.88,side:n?0:2});n||D(s);let l=new h(r,s,t.length);l.castShadow=l.receiveShadow=!0,l.name=`Bank • `+e,l.raycast=se;let d=t.map(({x:t,y:r,z:i,seed:o,yaw:s,r:u},d)=>{let f=n?(e===`pebble`?.45:.9)+.34*$(o):1.12+.21*$(o),p=n?.87+.19*$(o*4.63):1,h=new c().makeRotationY(-s).scale(new m(u,u*f,u*p)).setPosition(t,r,i),g=.91+.105*$(o*3.13),_=new a(1,1,1);return n&&e!==`pebble`&&(e===`reef`&&$(o*9)<-.25?_.setRGB(.69,.81,.94):$(o*9)>.28&&_.setRGB(.88,.9,.98)),l.setMatrixAt(d,h),l.setColorAt(d,_.multiplyScalar(g)),{x:t,z:i,r:u,m:h,colour:_}});return l.computeBoundingSphere(),(e===`reef`?o:i).add(l),{mesh:l,instances:d,wet:e===`reef`}}),p=[];function g(e){let t=p.length!==2*e.length,n=0;for(let r of e){let e=r.x/2,i=r.z/2;(e!==p[n]||i!==p[n+1])&&(t=!0),p[n++]=e,p[n++]=i}if(t){p.length=n;for(let{mesh:e,instances:t,wet:r}of d){if(r)continue;let i=0;e:for(let{x:r,z:a,r:o,m:s,colour:c}of t){for(let e=0;e<n;e+=2)if(Q(p[e]-r)<o+.59&&Q(p[e+1]-a)<o+.59)continue e;e.setMatrixAt(i,s),e.setColorAt(i++,c)}e.count=i,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}}let _;return{group:i,reef:o,occupy:g,bind(e,t,r){_?.dispose(),_=A(n,e,t,i,r??s?.group)},hasStream:!!s?.group.children.length,update(e,t){_?.update(e,t??s?.group),s?.update(e)},dispose:()=>{_?.dispose(),s?.dispose();for(let{mesh:e}of d)e.dispose(),e.geometry.dispose(),e.material.dispose();i.removeFromParent()}}}var ue=-.17,de=5.4,fe=21.2,pe=C?8746876:4605268,me=C?`vec3(.80,.86,.94)`:`vec3(.54,.63,.75)`;function he(e){let t=new O,n=152,a=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,o=e=>e[Math.floor(a()*e.length)],s=[0xe6c6a4,0xf4d6b4,0xe4c8aa,0xffdfb3,0xe6c8b1],c=[0xffebcb,0xffddb7,0xffe6c0,0xf7d4b7],l=[9209486,9800579,8287351,9733507],u=new i(1),d=new i(1,1),f=(e,n,r,i,a,o,s,c=.054,l=0)=>t.part(new y(i,a,o,1,c),e,n,r,s,l);function m(e,n,r,i,s){let c=(e,n,r,i,a,o,s)=>t.part(u.clone().scale(i,a,i*.85),e,n,r,o,s);for(let t=0;t<5;t++){let l=e+(t/4-.5)*s,u=i*(t===2?1:.28+.54*a()),d=Math.ceil(u/.155);for(let e=0;e<d;e++){let i=e/d,s=(.12+.06*a())*(1-.74*i);c(l+.064*Math.sin(8*i+t),n-u*i,r+.035*Math.sin(9*i)-.06*i,s,.19,o(e<2?[0xa8c13c,9611561]:[4744990,7046434,5469735]),e%2?.32:-.32)}for(let e=0;e<4;e++)c(l+.2*(a()-.5),n+.065+a()*.08,r-e*.14,.14,.17,o([0xa2b52c,0xd3db4a,9546534,0xcbbd27]),a()-.5)}}let h=e/5,g=w.west[1]+.22,_=h*.469,v=h*.352,b=g+_,x=b+.46;for(let e=0;e<=5;e++){let t=(e-2.5)*h,n=e===0||e===5,r=n?1.29:h-2*v,i=(g+1)/16;for(let c=0;c<16;c++){let u=-1+c*i,d=.99+.06*a()+(n?.22:0),p=u<2?6446185:o(u<5?l:s),m=r+.024*a()+.17*Math.max(0,1-c/10);if(c%4==e%3&&u>4)for(let e of[-1,1])f(t+e*m*.25,u+i*.5,0,m/2,i,d+e*.015,p,.032);else f(t,u+i*.5,0,m,i,d,p,.041)}if(f(t,g-.22,0,r+.13,.13,1.2,0xb18e78,.025),f(t,g-.075,0,r+.27,.18,1.36,0xffdbad,.032),n){f(t,g+_*.5,0,r,_,1.21,o(s)),f(t,b+.21,0,r+.12,.48,1.32,o(c));for(let e of[-1,1])f(t+e*.307,x+.19,0,.61,.5,1.2,o(s)),f(t+e*.327,x+.5,0,.65,.22,1.34,o(c));f(t+(e?.23:-.22),x+.68,-.16,.57,.24,.88,0xeac9aa)}}for(let e=-2;e<=2;e++){let n=e*h,i=h*.5,c=new p;c.moveTo(-i,0),c.lineTo(-i,_),c.lineTo(i,_),c.lineTo(i,0),c.absarc(0,0,_-.06,0,Math.PI,!1),c.closePath(),t.part(new r(c,{depth:.86,bevelEnabled:!1,curveSegments:12}),n,g,-.43,0xceaa95);for(let e=0;e<9;e++){let i=Math.PI*(e+.045)/9,c=Math.PI*(e+.955)/9,l=e===4,u=v-(l?.079:0),d=_+(l?.07:0),f=new p;f.moveTo(Math.cos(i)*u,Math.sin(i)*u);for(let[e,t]of[[i,d],[c,d],[c,u]])f.lineTo(Math.cos(e)*t,Math.sin(e)*t);f.closePath();let m=l?1.16:1+.038*a();t.part(new r(f,{depth:m,bevelThickness:.024,bevelSize:.022,bevelSegments:1}),n,g,-m*.5,l?0xffedca:o(s))}}for(let t=0;t<13;t++){let n=e/13,r=(t-6)*n;f(r,b+.11,0,n,.24,1.09,o(s),.027),f(r,b+.34,0,n,.23,1.27,o(c),.028)}f(0,x+.001,0,e-1.05,.04,.43,6657164,.01);for(let t of[-1,1])for(let n=-5;n<=5;n++){let r=(e-1.05)/11;f(n*r,x+.06,t*.39,r,.14,.37,o(c),.021)}for(let[e,t,n]of[[-6.58,2.85,.89],[-5.66,1.29,.51],[-1.52,2.02,1.22],[3.97,1.3,.68],[4.48,2.6,.73]])m(e,x+.12,.68,t,n);function S(e,t,n,r,i,s){let c=Math.ceil((i+1)/1.6),l=-1;for(let u=0;u<c;u++){let d=(i-l)/(c-u)*(u===c-1?1:.86+a()*.28),p=.99+.07*a()+.18*(1-u/c),m=l<1.5?pe:o(s?[7625834,8809331,6706021,7890539]:[0xad6245,0xcb7752,0xc57253,0xdf8d58]),h=(1-u/c)**2;f(e+(a()-.5)*.17+h*Math.sign(e)*n*.27,l+d/2,t+(a()-.5)*.19,n*p,d+.109,r*p,m,Math.min(.24,n*.26),.139*(a()-.5)),l+=d}}function C(e,n,r,s){for(let i=0;i<9;i++){let c=i*2.4,l=s*(.39+a()*.27),u=s*Math.sqrt(i/9);t.part(d.clone().scale(l,l*.79,l*.84),e+u*Math.cos(c),n+l*.42,r+u*.66*Math.sin(c),o([4089125,8034602,8892201,5799201]))}for(let c=0;c<12;c++){let c=.12*s;t.part(new i(c),e+(a()-.5)*s,n+(.52+.24*a())*s,r+.6*a()*s,o([0xf6bd36,0xe3b627,0xe2d658,0xb1c832]))}}S(1.08,-4.65,3.42,2.86,21.02,!0),S(-.75,-4.91,1.06,2.09,21.71,!0),S(-1.43,-4.48,.85,1.74,17.599999999999998,!1),S(2.83,-4.96,1.19,2.54,21.36,!0),S(3.65,-4.82,1.17,1.85,14.5,!1),S(2.91,-3.35,1.21,1.38,16.6,!0),S(-.89,-3.53,.92,.88,14.29,!0),C(-1.43,17.599999999999998,-4.45,.48),C(2.91,16.6,-3.27,.56),m(-1.46,17.59,-3.58,4.3,.61),m(2.83,16.53,-2.59,3.1,.7),S(1.14,-5.79,2.9,1.13,21.669999999999998,!0),C(2.86,21.32,-4.45,.61),C(-.65,21.7,-4.37,.45),m(-.81,21.71,-3.78,2.23,.87),m(2.9,21.36,-3.59,1.78,.69),S(.23,-.75,2.89,4.2,5.2,!0),S(-1.32,1.15,.82,1.41,5.53,!0),S(1.26,1.06,.68,1.13,5.630000000000001,!0),m(-1.38,5.53,1.92,1.72,.52),m(1.26,5.630000000000001,1.72,.89,.43),C(1.26,5.6000000000000005,1.04,.48),C(-1.41,5.5,1.31,.33),S(-2.04,.42,.94,2,3.6,!0),S(1.82,1.36,.86,1.17,2.8,!0),C(-2.04,3.55,.74,.51),m(-2.07,3.56,1.54,1.91,.55),C(1.87,2.78,1.46,.43);for(let[e,t,n,r]of[[-2.45,1.72,.8,1.4],[-1.92,2.2,.62,.88],[-2.19,3.27,.51,.24],[1.43,2.7,.77,.61],[1.24,3.37,.38,.14],[2.48,2.27,.92,1.34],[2.2,3.2,.57,.3],[1.69,4.9,.5,.15]])S(e,t,n,n*1.1,r,!0);for(let[t,n]of[[-e/2,w.west[1]],[e/2,w.east[1]]])C(t+.34,n-.02,.67,.34),C(t-.48,n-.02,.71,.27),f(t-.08,n+.08,.73,.51,.29,.42,o(s),.052,.14);let T=t.finish(`Fused Shelves / limestone arcade and spring`);return k(T),T.material.customProgramCacheKey=()=>`fused-limestone`,T.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 stoneAt;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
stoneAt=position;`),e.fragmentShader=M+`
varying vec3 stoneAt;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 plane = stoneAt.xy + stoneAt.z * vec2(.52,-.43);
      float grain = fallNoise(plane * vec2(7.,14.));
      float veil = fallNoise(plane * vec2(1.74,2.16));
      float tooth = smoothstep(.58,.81,grain) * smoothstep(.4,.72,veil);
      diffuseColor.rgb *= .87 + .18*veil + .12*grain - .19*tooth;
      diffuseColor.rgb *= mix(${me},vec3(1.),smoothstep(0.,10.,stoneAt.y));
    `).replace(`#include <opaque_fragment>`,`
      // Cool water bounce on the shaded channel wall and beneath the
      // masonry. Fade before reaching the open sunlit crowns.
      float reach=abs(stoneAt.x+.22)+.27*abs(stoneAt.z-1.42);
      float inlet=(1.-smoothstep(.58,4.38,reach))*(1.-smoothstep(2.,9.,stoneAt.y));
      float spring=1.-smoothstep(1.,5.,abs(stoneAt.x-.9)+.54*abs(stoneAt.z+3.));
      float blue=inlet+.40*spring;
      outgoingLight+=vec3(.024,.069,.104)*blue*(.8+.32*veil);
      #include <opaque_fragment>
    `)},T}function ge(e){let[t,n,r]=[w.west[0]*b,w.west[1],w.west[2]*b],[i,a,o]=[w.east[0]*b,w.east[1],w.east[2]*b],s=new f,c={value:0},l={group:s,tick:e=>{c.value=e}},u=(t+i)/2,d=(r+o)/2;s.name=`Fused Shelves / high falls`;let p=Math.atan2(r-o,i-t),m=Math.sin(p),h=Math.cos(p);for(let[s,c,u]of[[t,n,r],[i,a,o]]){if(x(e,s,u)!==c)return l;for(let t of[-.62,.62])for(let n of[-.56,.84])if(x(e,s+t*h+n*m,u-t*m+n*h)!==c)return l}for(let t=u-2.75;t<u+3;t+=.5)for(let n=d-5.75;n<d+4;n+=.5)if(x(e,t,n)>=0)return l;let g=new f;return g.position.set(u,0,d),g.rotation.y=p,g.scale.set(b,1,b),s.add(g),g.add(he(Math.hypot(i-t,o-r)/b),F(c,fe,de,ue),P(c,de,ue)),s.traverse(e=>{e.raycast=()=>{}}),l}export{ce as n,ge as t};