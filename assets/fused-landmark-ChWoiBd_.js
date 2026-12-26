//# allFunctionsCalledOnLoad
import{i as e}from"./three.module-DywH7xFp.js";import{A as t,Dt as n,E as r,Lt as i,Pt as a,Qr as o,Qt as s,U as c,ar as l,fa as u,in as d,ir as f,j as p,jr as m,lr as h,mr as g,or as _,qa as v,qt as y,ra as b,ro as x,sn as S,sr as C,ta as w,tr as T,z as ee}from"./three.core-DYovrwfO.js";import{t as te}from"./rounded-box-B1ZhUrcu.js";import{_ as ne,l as re,r as E}from"./big-small-CdUGrVSo.js";import{z as ie}from"./surface-SZrFF5sx.js";import{D,O as ae,b as oe,h as O,x as se}from"./voxels-g5Q24wRR.js";import{a as ce}from"./headquarters-DZIk4USI.js";import{t as le}from"./land-sites-DzzpuEvk.js";import{Gt as ue,Ht as de,Jt as k,Ut as A,Wt as fe,qt as pe}from"./tuning-BkrjXdzR.js";import{a as me,i as he,r as ge,t as _e}from"./polish-BSWycq19.js";import{t as j}from"./fused-level-BlOFDOI_.js";import{n as ve,t as ye}from"./waterside-plan-i6gRyOrU.js";import{o as be}from"./withered-C9mP-8S8.js";import{_ as M,a as xe,f as Se,g as N,h as Ce,m as we,o as P,p as Te,t as Ee,u as F,v as De}from"./pines-CY_GCbvf.js";import{t as Oe}from"./coastal-air-CtuLtB5p.js";var{sin:I,cos:L,PI:ke}=Math,R=(e,t=1)=>new c(e).multiplyScalar(t);function Ae(e){let t=[],n=[];function r(e,r,i,a,o=a,s=a){t.push(...e,...r,...i),n.push(...a.toArray(),...o.toArray(),...s.toArray())}function a(){let t=e===`reef`,n=e===`pebble`,i=t?6772584:n?0xcfa77a:8811128,a=[[-.88,-.36],[-.44,-.64],[.36,-.62],[.88,-.39],[1,.08],[.65,.53],[-.13,.68],[-.83,.41],[-.97,.1]],o=[[-.6,.7,0,4469564],[0,1,0,t?2180181:6307913],[.18,.94,-.02,t?3950171:i],[.43,.86,-.05,i],[.48,.84,-.07,t?9732224:0xaa8e77],[.7,.58,-.2,n?0xf0cd91:0xbba38d]],s=[];for(let[e,[t,n,i,c]]of o.entries()){let o=a.map(([r,a],o)=>{let s=1-e/5*(o===3?.24:o===6?.1:.035);return[(r*n*s+i)*.96,t+(e>=2?-.25*r+.08*a+.073*I(o*7):0),a*n*s]});if(e)for(let[t,n]of o.entries()){let i=(t+1)%o.length,a=.93+.21*I(t*13.9),l=R(c,a),u=R(c,a*(e===5?1.18:.85));r(s[t],n,o[i],u,l,l),r(s[t],o[i],s[i],u,l,u)}s=o}let c=[-.26,.83,.03],l=n?0xe5c589:t?9736860:0xc2a483;for(let e=0;e<s.length;e++)r(c,s[(e+1)%s.length],s[e],R(l,1.08),R(l),R(l));if(t)for(let[e,t,n,i]of[[-.48,.881,.04,.082],[-.36,.851,.16,.057],[-.57,.899,.15,.046]]){let a=r=>[e+i*L(r),t-.42*i*L(r),n+i*I(r)];for(let i=0;i<6;i++){let o=a(i*ke/3),s=a((i+1)*ke/3),c=[e,t-.21,n],l=R(0xffe6b3);r(c,o,s,R(0xa18668),l,l),r([e,t-.014,n],s,o,R(6111552),l,l)}}}function o(e,t,n,i,a,o,s){let c=L(e),l=I(e),u=(e,t,n)=>[c*e-l*n,t,l*e+c*n],d=u(.015,-.27,0),f=u(t*.46,i*.76,0),p=u(t,i-a,0),m=u(t*.47,i*.61,-n),h=u(t*.47,i*.61,n),g=R(o,.48),_=R(o,1.16),v=R(s);r(d,m,f,g,_,v),r(d,f,h,g,_,R(o)),r(m,p,f,_,v,v),r(f,p,h,_,v,R(o))}function s(e,t){let n=.46*L(e),i=.46*I(e),a=[n,t,i],o=R(9857321);r([0,-.08,0],[.052,0,.043],a,o),r([0,-.08,0],a,[n-.043,t,i-.021],o);let s=R(0xfff1bc),c=R(0xff6d22);for(let o=0;o<5;o++){let l=o*ke*.4+e,u=[n+.265*L(l),t+.11,i+.265*I(l)],d=[n+.24*L(l+.9),t+.13,i+.24*I(l+.9)];r(a,u,d,c,s,s),r(a,d,[n+.13*L(l+.6),t-.06,i+.13*I(l+.6)],c,s,c)}}if(e===`reef`||e===`slate`||e===`pebble`)a();else{let t=e===`oat`,n=e===`iris`;for(let e=0;e<(t?17:11);e++){let r=e*2.3999,i=.5+.5*L(e*4.62),a=e%3/3;t?o(r,.48+.4*i,.086,1+.49*a,.62*i,7967257,0xffe382):o(r,.92-.34*a,.175+.073*i,.53+.8*a,.21*i,n?2654825:1271120,e%3==0?0xdbed63:n?0xadf341:8320687)}if(n)for(let e=0;e<3;e++)s(2.093*e,1.22+.24*e)}let c=new p;return c.setAttribute(`position`,new i(t,3)),c.setAttribute(`color`,new i(n,3)),c.computeVertexNormals(),c.computeBoundingBox(),c.computeBoundingSphere(),c}var z=(e,t,n)=>({x:e,z:t,width:n}),je={source:z(106.23,33.66,.68),reach:[z(106.13,34.32,.68),z(105.85,34.78,.65),z(105.54,35.16,.65),z(105.39,35.49,.62),z(105.42,35.73,.54),z(105.5,35.97,.49),z(105.65,36.25,.6),z(106.72,36.88,.71),z(107.32,37.57,1),z(107.78,38.33,1.01),z(107.91,38.99,1.05),z(107.95,39.22,1.16)],lip:z(108.03,39.97,1.31),catch:z(108.29,41.73,1.23)},Me=-.17,Ne=.075,Pe=30;function Fe(e,t){let{x:n,z:r,width:i}=t,a=D(e,n,r);return Array.from({length:72},(t,o)=>{let s=2*Math.PI*o/72,c=Math.cos(s),l=Math.sin(s),u=i*(2.36+.32*Math.sin(s*3-.4)+.2*Math.cos(s*5+.2)-.59*l+.13*Math.sin(s*7)),d=.01;for(;d+.025<u&&Math.abs(D(e,n+c*(d+.025),r+l*(d+.025))-a)<.04;)d+=.025;return d})}function Ie(e,t){if(!(`size`in e)||!e.size)throw Error(`Use an explicitly sized terrain board.`);let{cols:n,rows:r}=e.size,i=[t.source,...t.reach,t.lip];if(i.length>32)throw Error(`Too many river handles.`);let a=e=>[e.x,e.z,e.width].every(Number.isFinite)&&e.width>0&&e.width<=4&&e.x-e.width>=0&&e.x+e.width<n&&e.z>=0&&e.z<r;if(![...i,t.catch].every(a))throw Error(`Water handle outside the terrain.`);let o=[],s=0;for(let t=1;t<i.length;t++){let n=i[t-1],r=i[t],a=Math.hypot(r.x-n.x,r.z-n.z);if(a<.1||a>40)throw Error(`Invalid river reach length.`);let c=Math.ceil(a/.045);for(let i=t===1?0:1;i<=c;i++){let t=i/c,l=n.x+(r.x-n.x)*t,u=n.z+(r.z-n.z)*t,d=n.width+(r.width-n.width)*t,f=Array.from({length:17},(t,n)=>D(e,l+d*(2*n/16-1),u)+Ne),p=Math.max(...f);if(p-Math.min(...f)>1.15||Math.min(...f)<0)throw Error(`River crosses an unsupported bank at `+[l,u]);o.push({x:l,z:u,width:d,y:p,heights:f,distance:s+t*a})}s+=a}for(let e=o.length-2;e>=0;e--){let t=o[e],n=o[e+1],r=Math.max(t.y,n.y);if(r-t.y>.24)throw Error(`River points uphill at `+[t.x,t.z]);t.y=r;for(let e=0;e<=16;e++)t.heights[e]=Math.max(t.heights[e],n.heights[e])}for(let e=0;e<=16;e++){let t=0,n=0,r=-1;for(let i of o){let a=i.heights[e];t-a>.45&&(r=i.distance,n=t),t=a;let o=i.distance-r;o<.4&&(i.heights[e]=Math.max(a,n-16*o*o))}}for(let e of o)e.y=Math.max(...e.heights);o[0].head=Fe(e,t.source);let c=o.at(-1),l=t.catch,u=Array.from({length:17},(t,n)=>D(e,l.x+l.width*(2*n/16-1),l.z)),d=Math.hypot(c.x-l.x,c.z-l.z);if(u.some(e=>e>=0)||c.y<1||d<.1||d>2)throw Error(`Fall must end in a nearby open catch below the lip.`);if(c.y-Math.min(...c.heights)>.15)throw Error(`Fall lip must be level across the channel.`);for(let t=1;t<=Pe;t++){let n=t/Pe,r=c.x+(l.x-c.x)*n,i=c.z+(l.z-c.z)*n,a=c.y+(-.20500000000000002-c.y)*n*n,u=c.width+(l.width-c.width)*n-.13*Math.sin(n*Math.PI)*Math.min(c.width,l.width);for(let t=0;t<=16;t++)if(D(e,r+u*(2*t/16-1),i)>a)throw Error(`Waterfall intersects its cliff.`);let d=o.at(-1);s+=Math.hypot(r-d.x,i-d.z,a-d.y),o.push({x:r,z:i,y:a,width:u,distance:s,flight:n})}return o}var Le=`
  float threads(float u, float flight, float travel, float eddy){
    float swept=u+.042*sin(4.7*travel+3.*u)+.09*(eddy-.5);
    float strand=33.*swept+2.7*sin(swept*8.-travel*3.1);
    // Filter in screen space as the stream shrinks to a few pixels.
    float fade=1.-smoothstep(.85,3.8,fwidth(strand));
    float ribbons=pow(.5+.5*cos(strand),4.)*fade;
    return ribbons*smoothstep(.04,.44,flight)*(.66+.34*eddy);
  }
`,Re=`
  // x runs across the current. y follows the stream towards open water.
  float wakes(vec2 p,float time,float chop){
    float spread=smoothstep(.02,.85,p.y);
    float offset=.09*sin(6.5*p.y-1.6*time)+.045*(chop-.5);
    vec2 lobe=vec2(abs(p.x+offset)-(.11+.13*spread),p.y);
    float r=length(lobe*vec2(1.19,.89))+.045*(chop-.5);
    float release=6.283185*(2.76*r-.74*time+.06*chop);
    float wave=pow(.5+.5*cos(release),5.)*(1.-smoothstep(1.,3.,fwidth(release)));
    float torn=sin(24.*p.x+8.*p.y+2.*time)+sin(11.*p.y-9.*p.x-2.7*time);
    float stitch=smoothstep(-1.06,.53,torn+1.6*chop-.9);
    float edge=1.-smoothstep(.61,.96,length(p));
    return wave*edge*stitch*smoothstep(.06,.22,r)*(.56+.44*spread);
  }
`,ze=`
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
`,Be=`
  ${Le}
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
  }`,Ve=`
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
  }`,He=`
  ${Re}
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
  }`;function Ue(e){let t=new y;t.name=`Crown Lagoon spring`;let n={value:0},r=[],a=e[0],o=e.at(-1),s=e.filter(e=>e.flight);function c(e,a,o,s,c,u,d,f){let m=new p;m.setAttribute(`position`,new i(a,3)),m.setAttribute(`uv`,new i(o,2)),d&&m.setAttribute(`section`,new i(d,2)),m.setIndex(s);let h=new w({transparent:!0,depthWrite:!1,side:2,uniforms:{clock:n},vertexShader:f??`
        attribute vec2 section;
        varying vec2 profile;
        varying vec2 coord;
        void main(){
          coord=uv;
          profile=section;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:ze+c});h.forceSinglePass=!0;let g=new l(m,h);return g.name=e,g.renderOrder=u,g.raycast=()=>{},t.add(g),r.push(()=>{h.dispose(),m.dispose()}),g}if(a.head){let e=[a.x,a.y-.053,a.z],t=[0,0],n=[],r=a.head.length;a.head.forEach((i,o)=>{let s=Math.cos(2*Math.PI*o/r),c=Math.sin(2*Math.PI*o/r);e.push(a.x+s*i,a.y-.053,a.z+c*i),t.push(s*i/a.width,c*i/a.width),n.push(0,1+(o+1)%r,o+1)}),c(`Spring basin`,e,t,n,Ve,3)}let u=[],d=[],f=[],m=[],h=0,g=0;e.forEach((t,n)=>{let r=e[n-1]??t,i=t.flight??0,a=Math.max(0,r.y-t.y),o=t.distance-r.distance;h+=i?1/s.length:Math.hypot(o,a)/(2.65+Math.min(3,a*45)),g=Math.max(g-o*1.6,Math.min(1,a*4));for(let e=0;e<=16;e++){let r=e/16,a=t.heights?.[e]??t.y;if(u.push(t.x+(2*r-1)*t.width,a+.022*Math.sin(r*Math.PI),t.z),d.push(r,h),f.push(i,g),n&&e){let e=u.length/3-1,t=e-16-2;m.push(t,e-1,t+1,t+1,e-1,e)}}});for(let e of[-1,1]){let t=0;for(let n of s){let r=n.flight,i=n.x+e*n.width*(.79+.41*r),a=.093*n.width*(1-.38*r);for(let o of[-1,0,1])if(u.push(i+o*a,n.y,n.z+(.35+.16*e)*r),d.push((o+1)/2,h-1+r+.31*e),f.push(2+r,1),t&&o>-1){let e=u.length/3-1;m.push(e-4,e-1,e-3,e-3,e-1,e)}t++}}c(`Watercourse and falls`,u,d,m,Be,4,f);let _=o.width;c(`Tidal splash rings`,[-2*_,0,-1.84*_,2*_,0,-1.84*_,2*_,0,1.84*_,-2*_,0,1.84*_],[-1,-1,1,-1,1,1,-1,1],[0,2,1,0,3,2],He,5).position.set(o.x,Me+.022,o.z+.22*_);let v=[],b=[],x=[],S=[];for(let e=0;e<48;e++){let t=e<16,n=t?e:e-16,r=n*2.399963;for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])v.push(o.x+.68*_*Math.sin(r),Me+.04,o.z+.16*_*Math.cos(r)),b.push(e,i),x.push(n*.617%1,(t?2:0)+(n*.391+.13)%1);let i=4*e;S.push(i,i+1,i+2,i,i+2,i+3)}let C=c(`Plunge spray`,v,b,S,`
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
    }`,6,x,`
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
      }`);return C.geometry.computeBoundingSphere(),C.geometry.boundingSphere.radius+=4.2,{group:t,update:e=>{n.value=e},dispose:()=>r.forEach(e=>e())}}var We=-.17;function Ge(e,t,a){let o=new y;o.name=`XL coastal springs`;let{cols:d,rows:m}=ae(e),h=[],v=[],b=[],C=[],te={value:0},ne=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),re=[],E=[];function ie(n){let r=(e,r)=>(n?e:r)-t,i=(e,t)=>(n?t:e)-a,o=(t,n)=>D(e,r(t,n),i(t,n)),s=(e,t,n)=>r(e,t)>n&&i(e,t)>n&&r(e,t)<d-n&&i(e,t)<m-n;if(n?!s(427,236,2)||!s(440,238,3):!s(160,121,2)||!s(166,122,3))return;let c=[h.length,v.length,b.length,C.length,E.length],l=!0,u=0;function f(e,t,n,a,s,c,d=0,f=0,p=0){let m=h.length/3;for(let g=0;g<=21;g++){let _=2*g/21-1,y=Math.max(0,s),x=1-_*_,S=a*Math.sin(y*Math.PI*.86)*(.52*x+.14*Math.sin(_*5+u*2)+.08*Math.sin(_*9-u)),C=e+_*a*d+S,w=t+a*_;if(n<0&&o(C,w)>=0&&(l=!1),h.push(r(C,w),n+x*.027,i(C,w)),v.push(_,u,y,s>=0?1+p:f),c&&g<21){let e=m+g,t=e-21-1;b.push(t,e,t+1,t+1,e,e+1)}}}function p(e,t){let n=new ee(t.map(e=>new x(...e))),r=(t.length-1)*7,i=n.getPoint(0);for(let a=0;a<=r;a++){let s=n.getPoint(a/r),{x:c,y:d,z:p}=s;for(let t of[-.93,-.45,0,.45,.93]){let n=o(c-(a===r?.008:0),d+p*t);Math.abs(n-e)>.13&&(l=!1)}u+=Math.hypot(c-i.x,d-i.y)/2.8;let m=T.smoothstep(c-t[t.length-1][0],-.44,0);f(c,d,e+.046,p,-1,a>0,0,m),i=s}}function g(e,t,a,s,c,d,p=0){let m=s-c,h=14+Math.ceil(m*3),g=Math.sqrt(m/9);for(let n of[-.8,0,.8]){let r=e+p*a*n,i=t+a*n;(o(r-.07,i)<s-.1||o(r+.07,i)>c+.1)&&(l=!1)}let _=u;_===0&&E.push({x:r(e,t),y:s+.046,z:i(e,t),east:n});let v=m>1.8,y=t+(n?-.045:.11),b=e+d;(c===We?o(b,y)>0:Math.abs(o(b,y)-c)>.1)&&(l=!1);for(let n of v?[1,0]:[0])for(let r=0;r<=h;r++){let i=r/h,o=Math.sin(i*Math.PI),l=i*i*i;u=_+g*i;let v=a*(1-.24*o+.57*l),b=_===0?.077*(1-i)**3:0,x=e+d*i-b,S=t+(y-t)*i*i,C=s+.046-m*i*i-(c===We?.12:0)*l;if(n){let e=(c===We?-1:1)*a*(.58+.91*i+.28*o);f(x-.29*d*i,S+e,C,a*(.29-.13*o),i,r>0,0,0,n)}else f(x,S,C,v,i,r>0,p*(1-i))}C.push({x:r(b,y),y:c+.067,z:i(b,y),radius:c===We?a*4.25:a*1.98,sea:c===We,east:n,reach:d,height:m,width:a,airTime:g})}n?(g(427.46,236.46,.29,10.43,9,.73,1),p(9,[[428.04,236.46,.27],[428.53,236.48,.57],[429.12,236.29,.5],[429.94,235.89,.36],[430.57,235.94,.39],[431.45,236.43,.49],[432,236.5,.48]]),g(432,236.5,.48,9,5,1.03),p(5,[[432.87,236.5,.36],[433.39,236.49,.71],[434.15,236.26,.55],[434.76,235.94,.4],[435.32,236.14,.42],[436,236.55,.55]]),g(436,236.55,.55,5,3,.75),p(3,[[436.6,236.56,.36],[437.08,236.66,.65],[437.7,237.06,.53],[438.36,237.43,.38],[439,237.5,.47]]),g(439,237.5,.47,3,We,1.73)):(g(160,121.47,.29,8.48,7,.64),p(7,[[160.51,121.46,.35],[160.96,121.4,.61],[161.55,120.93,.48],[162.1,120.46,.38],[162.67,120.58,.44],[163.51,121.34,.53],[164,121.49,.47]]),g(164,121.49,.47,7,We,2.01)),l||([h.length,v.length,b.length,C.length,E.length]=c)}ie(!1),ie(!0);let oe;if(C.length){let d=new p;d.setAttribute(`position`,new i(h,3)),d.setAttribute(`current`,new i(v,4)),d.setIndex(b);let m=new w({transparent:!0,depthWrite:!1,side:2,uniforms:{clock:te},vertexShader:Ke,fragmentShader:qe});m.forceSinglePass=!0;let y=new l(d,m);y.name=`Spring run and falling sheets`,y.renderOrder=12,o.add(y);let T=new p,ee=[],ne=[],ie=[],ae=[],O=[[-1,-1],[-1,1],[1,1],[1,-1]];for(let{x:e,y:t,z:n,radius:r,sea:i,east:a,height:o}of C){let s=ee.length/3;for(let[c,l]of O)ee.push(e+r*c,t,n+r*l),ne.push(a?c:l,a?l:c,+!!i,s*.71),ae.push(0,0,0,Math.sqrt(o/7.17));ie.push(s,s+1,s+2,s,s+2,s+3)}for(let e of C){let t=Math.sqrt(e.height/7.17),n=7+Math.round(17*t);for(let r=0;r<n;r++){let n=ee.length/3,i=r*2.39996+e.x*.45,a=e.height>1.8&&r%4==0,o=a?-.29*e.reach:.08,s=e.width*(a?e.sea?-1.49:1.49:1.23*Math.sin(i)),c=t*(.55+.6*Math.cos(i)),l=1.15*Math.sin(i)*t,u=t*(1.25+.81*Math.cos(i*7)),d=(r*.61803+e.z*.131)%1;for(let[n,r]of O)ee.push(e.x+(e.east?o:s),e.y,e.z+(e.east?s:o)),ne.push(n,-r,2,d),ae.push(e.east?c:l,u,e.east?l:c,t);ie.push(n,n+1,n+2,n,n+2,n+3)}}T.setAttribute(`drift`,new i(ae,4)),T.setAttribute(`position`,new i(ee,3)),T.setAttribute(`impact`,new i(ne,4)),T.setIndex(ie),T.computeBoundingSphere(),T.boundingSphere.radius+=3.8;let se=new w({transparent:!0,depthWrite:!1,uniforms:{clock:te},vertexShader:Je,fragmentShader:Ye}),ce=new l(T,se);ce.name=`Broken foam and expanding wakes`,ce.renderOrder=13,o.add(ce);let le=C.flatMap(e=>Array.from({length:e.sea?46:27},(t,n)=>{let r=n*2.39996+e.x*.45,i=n%3==0,a=n%4!=0,o=Math.sqrt(e.height/7.17),s=e.radius*(.24+.19*Math.sin(r*3)+(a?.38*o:0)),c=Math.sin(r)*e.width,l=e.x+(e.east?0:c),u=e.z+(e.east?c:0);if(i){let t=e.reach*(.47+.57*Math.abs(Math.cos(r*2))),i=c*(.53+.74*Math.cos(r*3));return{x:l-(e.east?e.reach:0),z:u-(e.east?0:e.reach),y:e.y+e.height,dx:e.east?t:i,dz:e.east?i:t,phase:n*.61803%1,height:.11+.045*Math.cos(r),descent:e.height*Math.min(1,(t/e.reach)**2*.91),speed:1.04/(e.airTime*t/e.reach),size:a?.022:.036}}let d=(a?.9:.15)*o*(.91+.48*Math.sin(r*7));return{x:l,z:u,y:e.y,dx:Math.cos(r)*s,dz:Math.sin(r)*s,phase:n*.61803%1,height:d,speed:Math.sqrt(9/(4*d)),descent:0,size:(a?.032:.082)*(e.sea?1.19:.84)*(.94+.26*Math.cos(r*5))}})),ue=new s(1,0),de=new _({color:0xe9fffa,transparent:!0,opacity:.91,depthWrite:!1}),k=new S(ue,de,le.length);k.instanceMatrix.setUsage(n),k.name=`Cliff spray`,k.renderOrder=14,o.add(k);for(let e of[y,ce,k])e.raycast=()=>{};let A=new f;oe=e=>{for(let t=0;t<le.length;t++){let{x:n,y:r,z:i,dx:a,dz:o,phase:s,speed:c,height:l,descent:u,size:d}=le[t],f=(e*c+s)%1,p=4*f*(1-f),m=d*Math.min(1,p*3),h=u?f:.26+.74*f;A.makeScale(m,m*(u?1+2.7*f:1.47-.77*p),m),A.setPosition(n+a*h,r+l*p-u*f*f,i+o*h),k.setMatrixAt(t,A)}k.instanceMatrix.needsUpdate=!0};let fe=new r,pe=new x;for(let{x:e,y:t,z:n,dx:r,dz:i,height:a,descent:o}of le)fe.expandByPoint(pe.set(e,t+a,n)),fe.expandByPoint(pe.set(e+r,t-o,n+i));k.boundingSphere=fe.expandByScalar(.24).getBoundingSphere(new u);let me=[];C.some(e=>e.east)&&me.push([428.77,237.13,9,.34],[429.19,237.01,9,.16],[433.78,235.56,5,.36],[433.24,235.63,5,.24],[434.27,235.53,5,.12],[433.41,237.32,5,.22],[437.26,237.58,3,.32],[436.98,237.34,3,.14]),C.some(e=>!e.east)&&me.push([120.66,160.94,7,.31],[120.7,160.52,7,.15],[122,160.76,7,.29]);let he=Ae(`reef`),ge=new g({vertexColors:!0,roughness:.48}),_e=[[-.42,-.03,.32,.23],[.41,-.09,.22,.19],[-.16,.19,.32,.37],[.24,.15,.25,.24]],j=new S(he,ge,me.length+_e.length*E.length);j.name=`Basin stones`,j.castShadow=j.receiveShadow=!0,j.count=0;for(let[n,r,i,o]of me)Math.abs(D(e,n-t,r-a)-i)>.12||(A.makeRotationY(n+r*2).scale(new x(o*1.14,o*.76,o)),A.setPosition(n-t,i+.028,r-a),j.setMatrixAt(j.count++,A));for(let e of E){let t=e.east?Math.PI*.75:0,n=Math.cos(t),r=Math.sin(t);for(let[i,a,o,s]of _e)A.makeRotationY(t).scale(new x(s,.19,o)),A.setPosition(e.x+n*i,e.y+a,e.z-r*i),j.setMatrixAt(j.count,A),j.setColorAt(j.count++,new c(.55,.65,.76))}j.raycast=()=>{},o.add(j),re.push(()=>{j.dispose(),ge.dispose(),he.dispose(),d.dispose(),m.dispose(),T.dispose(),se.dispose(),k.dispose(),ue.dispose(),de.dispose()})}let O=-1;function se(e){let t=ne?.matches?.43:Math.max(0,e);O!==t&&oe&&(O=te.value=t,oe(t))}return se(0),{group:o,update:se,dispose(){oe=void 0,o.removeFromParent(),o.clear();for(let e of re.splice(0))e()}}}var Ke=`
  attribute vec4 current;
  varying vec4 v;
  void main(){
    v=current;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,qe=`
  ${Le}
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
  }`,Je=`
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
`,Ye=`
  ${Re}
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
  }`,{abs:Xe,sin:Ze}=Math,Qe=()=>{};function $e(e){return et(e,e.sculpt?.voxels?.version===3?e=>Ue(Ie(e,je)):Ge)}function et(e,t){let n=ye(e);if(!n)return;let r=ve(e,n),i=new y,a=new y;i.name=`Waterside`,a.name=`Surf contacts`,i.add(a);let o=t?.(e.sculpt.voxels,n.x,n.z);o&&i.add(o.group);let s=new Map;for(let e of r)s.has(e.kind)||s.set(e.kind,[]),s.get(e.kind).push(e);let l=Array.from(s,([e,t])=>{let n=e===`reef`||e===`slate`||e===`pebble`,r=Ae(e),o=new g({vertexColors:!0,roughness:e===`reef`?.48:.88,side:n?0:2});n||be(o);let s=new S(r,o,t.length);s.castShadow=s.receiveShadow=!0,s.name=`Bank • `+e,s.raycast=Qe;let l=t.map(({x:t,y:r,z:i,seed:a,yaw:o,r:l},u)=>{let d=n?(e===`pebble`?.45:.9)+.34*Ze(a):1.12+.21*Ze(a),p=n?.87+.19*Ze(a*4.63):1,m=new f().makeRotationY(-o).scale(new x(l,l*d,l*p)).setPosition(t,r,i),h=.91+.105*Ze(a*3.13),g=new c(1,1,1);return n&&e!==`pebble`&&(e===`reef`&&Ze(a*9)<-.25?g.setRGB(.69,.81,.94):Ze(a*9)>.28&&g.setRGB(.88,.9,.98)),s.setMatrixAt(u,m),s.setColorAt(u,g.multiplyScalar(h)),{x:t,z:i,r:l,m,colour:g}});return s.computeBoundingSphere(),(e===`reef`?a:i).add(s),{mesh:s,instances:l,wet:e===`reef`}}),u=[];function d(e){let t=u.length!==2*e.length,n=0;for(let r of e){let e=r.x/2,i=r.z/2;(e!==u[n]||i!==u[n+1])&&(t=!0),u[n++]=e,u[n++]=i}if(t){u.length=n;for(let{mesh:e,instances:t,wet:r}of l){if(r)continue;let i=0;e:for(let{x:r,z:a,r:o,m:s,colour:c}of t){for(let e=0;e<n;e+=2)if(Xe(u[e]-r)<o+.59&&Xe(u[e+1]-a)<o+.59)continue e;e.setMatrixAt(i,s),e.setColorAt(i++,c)}e.count=i,e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}}let p;return{group:i,reef:a,occupy:d,bind(e,t,r){p?.dispose(),p=Oe(n,e,t,i,r??o?.group)},hasStream:!!o?.group.children.length,update(e,t){p?.update(e,t??o?.group),o?.update(e)},dispose:()=>{p?.dispose(),o?.dispose();for(let{mesh:e}of l)e.dispose(),e.geometry.dispose(),e.material.dispose();i.removeFromParent()}}}var{cos:tt,sin:nt,PI:rt,sqrt:it,max:at}=Math,B={well:0,limp:1,falls:2,sprouts:3,grows:4},V={tree:1.3,break:.66,sheds:[.9,3.3],falls:3.7,lies:5.1,sinks:5.7,gone:9.6,limp:2.8,grown:7},ot={depth:.1,small:.5,tree:1.3,look:.2,step:1.3},st=1e3,ct=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],lt={value:0},H=e=>e.toFixed(3),ut=`vec3(.045,.036,.032)+fateLuma*vec3(.58,.47,.39)`,dt={wood:ut,petals:`vec3(.10,.055,.06)+fateLuma*vec3(.86,.62,.58)`,crowns:`mix(${ut},vec3(.15,.092,.038)+fateLuma*vec3(1.05,.74,.36),step(2.5,mediumID))`},ft={wood:``,petals:`#define FATE_PETAL
`,crowns:`#define FATE_CROWN
`},U={stump:[0,0,0,0,0],foot:[.25,0,0,0,0],falls:[1,0,0,0,0]},pt=`
  attribute vec3 fate; // when it began, which way it falls (in the plant's own frame), what happens to it
  #ifdef FATE_PETAL
    attribute vec4 petal; // where it grows, and when it lets go, 0 to 1
  #else
    attribute float limb; // 1 above the break, .25 a small plant at the foot
  #endif
  #ifdef FATE_CROWN
    attribute vec4 clump; // see PART
  #endif
  uniform float fateClock;
  float fateDry;
  void fateTip(inout vec3 v,vec2 way,float a){
    float off=dot(v.xz,way),up=v.y;
    v.xz+=way*(off*cos(a)+up*sin(a)-off);
    v.y=up*cos(a)-off*sin(a);
  }
  // A petal or a leaf curls, lets go of its base and sails down, rocking to the side it tips to.
  void fateSail(inout vec3 p,inout vec3 n,vec3 base,float order,float t){
    float go=mix(${H(V.sheds[0])},${H(V.sheds[1])},order),s=max(0.,t-go),own=6.283*fract(order*7.3);
    vec3 q=p-base;
    float curl=smoothstep(go-1.1,go+.5,t);
    q*=(1.-.3*curl)*(1.-smoothstep(2.7,3.5,s));
    q.y-=.13*curl*dot(q.xz,q.xz);
    float turn=.8*s*sin(own),rock=.62*sin(2.4*s)*min(1.,1.4*s);
    fateTip(q,vec2(cos(own),sin(own)),rock);fateTip(n,vec2(cos(own),sin(own)),rock);
    float c=cos(turn),d=sin(turn);
    q.xz=mat2(c,d,-d,c)*q.xz;n.xz=mat2(c,d,-d,c)*n.xz;
    p=base+q;
    p.y-=1.45*s*s/(1.+.55*s);
    p.xz+=vec2(cos(own),sin(own))*(.5*sin(2.4*s-.6)*min(1.,s)+.25*s);
  }
  void fated(inout vec3 p,inout vec3 n){
    fateDry=0.;
    #ifndef USE_INSTANCING
      return; // a study that draws them another way (small-air.ts) has plants that live
    #else
    if(fate.z<.5)return;
    float t=max(0.,fateClock-fate.x);
    if(fate.z<1.5){
      float limp=smoothstep(0.,1.5,t);
      fateDry=smoothstep(0.,.9,t);
      p*=vec3(1.+.2*limp,1.-.78*limp,1.+.2*limp);
      p.y-=.5*smoothstep(1.2,${H(V.limp)},t);
      return;
    }
    vec3 foot=vec3(0.,${H(V.break)},0.);
    if(fate.z>2.5){
      float g=smoothstep(0.,${H(V.grown)},t);
      if(fate.z<3.5){p*=g;return;}
      #ifdef FATE_PETAL
        p=petal.xyz+(p-petal.xyz)*smoothstep(.45,1.,g);
      #else
        // The dead stump turns green wood again while the new tree comes out of it.
        fateDry=(1.-limb)*(1.-g);
        if(limb<.5){if(limb>.1)p.y*=g;return;}
      #endif
      p=foot+(p-foot)*g;
      return;
    }
    t/=sqrt(max(.4,length(instanceMatrix[1].xyz)/${H(V.tree)}));
    // The life goes out of it from the root up.
    fateDry=smoothstep(0.,1.3,t-.36*max(0.,p.y));
    #ifdef FATE_PETAL
      fateSail(p,n,petal.xyz,petal.w,t);
    #else
      if(limb<.1)return;
      if(limb<.5){
        p.y=p.y*(1.-.8*smoothstep(0.,1.5,t))-.5*smoothstep(1.2,${H(V.limp)},t);
        return;
      }
      #ifdef FATE_CROWN
        if(clump.w>0.){fateSail(p,n,clump.xyz,clump.w,t);return;}
        if(clump.w<0.){
          // A head of leaves shrivels to a few dry tufts on its branch.
          float own=fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5),dry=smoothstep(0.,1.9,t-1.5*(-clump.w)-.3);
          p=clump.xyz+(p-clump.xyz)*(1.-dry*(.6+.32*own));
          p.y-=.12*dry;
        }
      #endif
      vec2 way=vec2(cos(fate.y),sin(fate.y));
      // The ribs hang once the petals are off.
      float far=length(p.xz);
      p.y-=.16*far*far*smoothstep(1.,3.6,t);
      float u=clamp((t-${H(V.falls)})/${H(V.lies-V.falls)},0.,1.);
      float a=.075*smoothstep(${H(V.falls-1)},${H(V.falls)},t)+1.44*u*u*(.3+.7*u)-.07*sin(3.1416*clamp((t-${H(V.lies)})/.55,0.,1.));
      p-=foot;fateTip(p,way,a);fateTip(n,way,a);p+=foot;
      p.y-=.42*u*u;
      float down=clamp((t-${H(V.sinks)})/${H(V.gone-V.sinks)},0.,1.);
      p.y-=2.3*down*sqrt(down);
      if(down==1.)p=vec3(0.,-1.,0.);
    #endif
    #endif
  }
`,mt=e=>{e.uniforms.fateClock=lt},ht=(e,t,n)=>{if(!e.includes(t))throw Error(`Plants: no `+t);return e.replace(t,n)};function gt(e,t){let n=e.onBeforeCompile,r=t===`petals`;e.onBeforeCompile=function(i,a){n.call(e,i,a),mt(i),i.vertexShader=`varying float fateDead;
`+ft[t]+pt+ht(ht(i.vertexShader,`#include <defaultnormal_vertex>`,`vec3 fatePoint=position;fated(fatePoint,objectNormal);fateDead=fateDry;
#include <defaultnormal_vertex>`),`#include <project_vertex>`,`transformed+=fatePoint-position;
#include <project_vertex>`),i.fragmentShader=`varying float fateDead;
`+ht(i.fragmentShader,`#include <metalnessmap_fragment>`,`
      float fateLuma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      diffuseColor.rgb=mix(diffuseColor.rgb,${dt[t]},.92*fateDead*(1.-step(.5,mediumID)*step(mediumID,1.5))); // stones stay as they are
      ${r?`diffuseColor.a=mix(diffuseColor.a,1.,.7*fateDead);`:``}
      #include <metalnessmap_fragment>`)},e.customProgramCacheKey=()=>`plant fate `+t}function _t(e,t=new C({depthPacking:o})){let n=t.onBeforeCompile;return t.onBeforeCompile=(r,i)=>{n.call(t,r,i),mt(r),r.vertexShader=ft[e]+pt+ht(r.vertexShader,`#include <project_vertex>`,`vec3 fatePoint=position,fateNormal=vec3(0.,1.,0.);fated(fatePoint,fateNormal);transformed+=fatePoint-position;
#include <project_vertex>`)},t.customProgramCacheKey=()=>`plant fate shade `+e,t}var vt=`
  attribute vec3 fate; uniform float fateClock;
  float fateWell(){
    float t=fateClock-fate.x;
    return fate.z<.5?1.:fate.z>2.5?smoothstep(${H(.6*V.grown)},${H(V.grown)},t):1.-smoothstep(.2,${H(V.sheds[1]-.6)},t);
  }
`,yt=e=>e.since+.2+(e.tree?V.gone*it(at(.4,e.size/V.tree)):V.limp),bt=class{plants=[];at=new Map;last=NaN;shown=0;unit;constructor(e){this.unit=e}add(e){let t=e.x+` `+e.z+` `+e.tree,n=this.at.get(t);return n||(this.at.set(t,n={...e,wet:0,kind:B.well,since:0,way:0,gone:!1}),this.plants.push(n)),n}update(e,t,n,r=!1){let i=!(e>=this.last),a=e-this.last,o=t<this.shown;if(o)for(let e of this.plants)e.since=t-st;if(this.shown=t,!i&&!o&&a<ot.look)return!1;this.last=e;for(let e of this.plants){let{soaked:s,drained:c,blooms:l}=this.foot(e,n),u=e.kind===B.limp||e.kind===B.falls,d=e.kind,f=r?t-st:t;i?(d=s||c?e.tree?B.falls:B.limp:B.well,f=t-st,e.wet=0):u?e.gone&&l&&!s&&(d=e.tree?B.grows:B.sprouts):(e.wet=s?e.wet+a:0,e.wet>=(e.tree?ot.tree:ot.small)&&(d=e.tree?B.falls:B.limp)),d!==e.kind&&(e.kind=d,e.since=f,e.wet=0,d===B.falls&&(e.way=this.way(e,n)+e.yaw),o=!0);let p=(d===B.limp||d===B.falls)&&t>=yt(e);p!==e.gone&&(e.gone=p,o=!0)}return o}foot(e,{goo:t,terrain:n,width:r,spacing:i,ink:a}){let{unit:o}=this,s=o*(e.tree?.25*e.size:.3),c=o*e.y,l=!1,u=!1,d=!1;for(let[f,p]of ct){let m=Math.floor((o*e.z+p*s)/i)*r+Math.floor((o*e.x+f*s)/i);!(m>=0&&m<t.length)||Math.abs(n[m]-c)>ot.step||(l||=t[m]>=ot.depth,u||=a[4*m+2]>127,d||=!a[4*m+2]&&a[4*m+3]>60)}return{soaked:l,drained:u,blooms:d}}way(e,{goo:t,terrain:n,width:r,spacing:i}){let{unit:a}=this,o=1.7*e.x+2.3*e.z,s=a*e.y,c=-1/0,l=0,u=0,d=0,f=0;for(let p=0;p<12;p++){let m=o+p*rt/6,h=0;for(let o of[1,2,3]){let c=a*e.size*o,l=Math.floor((a*e.z+c*nt(m))/i)*r+Math.floor((a*e.x+c*tt(m))/i);h+=l>=0&&l<t.length?Math.abs(n[l]-s)>ot.step?-.5:Math.min(1.2,t[l]):-1}u+=h*tt(m),d+=h*nt(m),f+=Math.abs(h),h>c+1e-4&&(c=h,l=m)}return Math.hypot(u,d)>.2*f?Math.atan2(d,u):l}},{cos:W,sin:G,PI:xt,hypot:St}=Math,Ct=(e,t,n)=>e+(t-e)*n,wt=(e,t,n)=>[16,8,0].reduce((r,i)=>r|Math.round(Ct(e>>i&255,t>>i&255,n))<<i,0),Tt=(e,t)=>{let n=1;for(;n<e.length-1&&t>e[n][0];)n++;let[r,i]=e[n-1],[a,o]=e[n];return wt(i,o,Math.min(1,Math.max(0,(t-r)/(a-r))))},Et=0xffe3bf,Dt=6,Ot=e=>W(Dt*e+.6*G(2*e)),kt=([e,t,n,r,i],a,o=1)=>{let s=M*a/24+t*.12,c=o*r*(1+i*Ot(s));return[e+c*W(s),t,n+c*G(s)]};function At(e,t,n){e.grain=`wood`;let r=[],i=-1;for(let a of t){let t=[],o=a[1];for(let r=0;r<24;r++){let i=wt(wt(0xcfa38c,0xfff4e0,.5+.5*Ot(M*r/24+o*.12)),0xf3a08c,Math.max(0,(o/n-.72)*1.5));t.push(e.vertex(...kt(a,r),i,o>-.1?1.45:1))}r.length?e.band(r,t):i=t[0],r=t}let[a,o,s]=t.at(-1);return o===n&&e.cap(r,e.vertex(a,o+.05,s,0xffd9bd),!0),e.grain=`leaves`,i}function jt(e,t,n,r,i){e.grain=`wood`;let a=i?1:-1,o=[],s=[],c=e.vertex(...t(0,0,-.35*r*a),0xc99a72,.8);for(let i=0;i<n;i++){let c=.5-.5*a*W(M*i/n-.5),l=[.9,.7,.15,.4,1,.6,.1,.3][i%8];o.push(e.vertex(...t(i,.99,0),0xdcb48e,1.2)),s.push(e.vertex(...t(i+.5,.68,a*r*(.1+l*c)),Et,1.25))}let l=(t,n,r)=>i?e.face(t,n,r):e.face(t,r,n);for(let e=0;e<n;e++){let t=(e+1)%n;l(o[e],s[e],o[t]),l(s[e],s[t],o[t]),l(c,s[t],s[e])}e.grain=`leaves`}var Mt=.34,Nt=e=>Mt*e;function Pt(e,t,n,r,i=5){e.grain=`wood`;let a=St(n[0]-t[0],n[2]-t[2])||1,o=(n[0]-t[0])/a,s=(n[2]-t[2])/a,c=[];for(let l=0;l<=5;l++){let u=l/5,d=a*(.25*u+.75*u*u),f=Ct(t[1],n[1],1-(1-u)**1.35),p=t[0]+o*d,m=t[2]+s*d,h=r*(1-.72*u),g=[],_=f+Nt(s*d),v=.35+.5*u;for(let t=0;t<i;t++){let n=M*t/i,r=W(n)*h,a=G(n)*h;g.push(e.vertex(p-s*r-o*a*(1-v),_+a*v,m+o*r-s*a*(1-v),wt(0xffecd2,0xf07f72,u*u),1.4+.12*G(n)))}l&&e.band(g,c),c=g}e.grain=`leaves`}var Ft=[[0,0x9c0a20],[.16,0xc91f33],[.36,0xee4a4e],[.62,0xfb7a7a],[.84,0xff9c9f],[1,0xf6a3ba]];function It(e,{alpha:t,sun:n,petal:r},i,a,o,s,c,l,u,d){let f=o>1.8?25:o>1?17:9,p=[.16,.36,.58,.78,.925,.965,1],m=[W(a),G(a)],h=(e,t)=>{let n=e/o,r=s*.2*(1-(t/s)**2),a=m[1]*e+m[0]*t;return[i[0]+m[0]*e-m[1]*t,i[1]+c*G(xt*.62*n)-l*n*n*n+r*G(xt*Math.min(1,n+.12))+Nt(a),i[2]+a]},g=e.vertex(...h(0,0),Ft[0][1],.92);t.push(1),n.push(d?0:2);let _=[];for(let[r,i]of p.entries()){let a=[];for(let c=0;c<f;c++){let l=xt*(2*c/(f-1)-1),p=o*(.5+.5*W(l)),m=s*G(l)*(.62+.38*W(l*.5)),g=c%2==0,_=r>=5,v=St(i*p/o,.5*i*m/s),y=_?0xffe9e2:g&&r>0?wt(Tt(Ft,v),0xffe0d6,.5-.2*v):Tt(Ft,v);a.push(e.vertex(...h(p*i,m*i),y,_?1.3:g?1.2:1.12)),t.push(_?1:Ct(1,g?Math.min(1,u+.08):u,Math.min(1,v*1.25))),n.push(d?Math.max(0,1-.5*((i*p/o-.63)/.23)**2-.5*(i*m/s/.42)**2):2)}for(let t=0;t<f-1;t++)r?(e.face(_[t],_[t+1],a[t]),e.face(a[t],_[t+1],a[t+1])):e.face(g,a[t+1],a[t]);_=a}let v=2.7*a,y=.72*(v-Math.floor(v))+.28*Math.min(1,Math.max(0,(i[1]-3.7)/.9));for(;r&&r.length<4*t.length;)r.push(...i,y)}var Lt=3,Rt={parasol:{top:[.16,2.5,.04],wood:[[0,-.22,0,.86,.42],[0,.02,0,.66,.4],[.02,.24,0,.47,.3],[.03,.62,.01,.35,.18],[.02,1.2,.02,.285,.1],[.07,1.86,.03,.265,.09],[.14,2.3,.04,.29,.16],[.16,2.52,.04,.2,.2]],whorls:[[5,3.96,2.5,1.3,.34,.86,.35,.88],[4,4.5,1.42,.84,.3,.44,.95,.92],[4,4.72,.46,.3,.24,-.08,.3,1]]},parasolYoung:{top:[-.07,2.55,.02],wood:[[0,-.22,0,.7,.4],[0,.02,0,.52,.36],[-.02,.26,0,.35,.26],[-.04,.7,.01,.25,.14],[-.07,1.5,.02,.2,.08],[-.08,2.2,.02,.2,.12],[-.07,2.55,.02,.15,.2]],whorls:[[4,3.72,2.25,1.4,.3,.78,.9,.88],[5,4.16,1.25,.68,.26,.38,.2,.92],[3,4.34,.4,.27,.2,-.08,.6,1]]}},zt=(e,[t,n,r,i,,,a])=>Array.from({length:t},(o,s)=>({a:a+M*s/t+.16*(e.rand()-.5),y:n+(s%2?.12:0)*r/2.4,long:r*(.9+.2*e.rand()),wide:i*(.94+.12*e.rand())})).sort((e,t)=>e.y-t.y);function Bt(e,t){let{top:[n,r,i],wood:a,whorls:o}=Rt[t],s=a.at(-1)[1],c=a[Lt],l=(e,t,n)=>{let[r,i,a]=kt(c,e,t);return[r,i+n,a]};At(e,a.slice(Lt),s),jt(e,l,24,.4,!1);for(let[t,a]of o.slice(0,2).entries())for(let o of zt(e,a))for(let a of t?[0]:[-.5,0,.5]){let s=o.a+a*.72,c=o.long*(t?.42:a?.56:.66),l=r-(a?.36:.14);Pt(e,[n+.12*W(s),l,i+.12*G(s)],[n+c*W(s),o.y+(t?.06:a?.02:.1),i+c*G(s)],t?.075:.092)}let u=At(e,a.slice(0,4),s);return jt(e,l,24,.4,!0),u}function Vt(e,t,n){let{top:[r,,i],whorls:a}=Rt[t];for(let[t,o]of a.entries())for(let a of zt(e,o))It(e,n,[r,a.y,i],a.a,a.long,a.wide,o[4],o[5],o[7],!t)}function Ht(e,t,n,r,i,a){let o=[W(r),G(r)],s=i*.27,c=[];for(let e=0;e<4;e++){let t=e/4;c.push([-.1*i*G(xt*t),i*.74*t,a*(1-.2*t)])}for(let e=0;e<=13;e++){let t=xt-e/13*M*1.32,n=s*(1-.78*e/13);c.push([s+n*W(t),i*.74+n*G(t),a*(.8-.42*e/13)])}let l=[];for(let[r,[i,a,s]]of c.entries()){let[u,d]=[c[Math.max(0,r-1)],c[Math.min(c.length-1,r+1)]],f=St(d[0]-u[0],d[1]-u[1])||1,p=-(d[1]-u[1])/f,m=(d[0]-u[0])/f,h=[];for(let l=0;l<5;l++){let u=M*l/5,d=W(u)*s,f=G(u)*s*1.15,g=i+p*d;h.push(e.vertex(t+o[0]*g-o[1]*f,a+m*d,n+o[1]*g+o[0]*f,wt(6266666,0xdcee4e,.25+.75*r/c.length),(r%2?1.35:1.12)+.15*W(u)))}r&&e.band(h,l),l=h}let[u,d]=c.at(-1);e.cap(l,e.vertex(t+o[0]*u,d,n+o[1]*u,0xe6f36a,1.3))}function Ut(e,t,n,r,i,a=!1){e.grain=`satin`;let o=[];for(let s=0;s<=4;s++){let c=xt*(.94-.86*s/4),l=[];for(let o=0;o<8;o++){let u=M*o/8;l.push(e.vertex(t+i*G(c)*W(u),n+i*.95*W(c),r+i*G(c)*G(u),wt(a?0xd98f6c:0xd9566a,a?0xffedd2:0xffc9c6,s/4),1.18))}s&&e.band(o,l),o=l}e.cap(o,e.vertex(t,n+i*.96,r,a?0xfff6e4:0xffe2dc,1.2),!0),e.grain=`leaves`}function Wt(e,t,n,r,i,a){for(let o=0;o<r;o++){let s=a+M*o/r+.3*e.rand(),c=i*(.8+.4*e.rand()),l=W(s),u=G(s),d=c*.2,f=c*(.42+o%2*.2),p=[t+l*c*.55,f,n+u*c*.55];we(e,[t+l*.05,.02,n+u*.05],p,[-u*d,.02,l*d],3833136),we(e,[t+l*c*.34,f*.72,n+u*c*.34],[t+l*c,f*.42,n+u*c],[-u*d*1.15,.02,l*d*1.15],o%2?7647802:5215284)}}function Gt(e){Wt(e,-.1,-.06,8,.82,.2),Wt(e,.42,.3,6,.52,1.1),Ht(e,-.16,-.16,.5,1.25,.085),Ht(e,.3,-.1,2.7,.86,.064),Ut(e,-.5,.16,.42,.2),Ut(e,-.17,.13,.58,.15,!0),Ut(e,.62,.12,.02,.14)}function Kt(e){Wt(e,.02,-.05,6,.62,.5),Ut(e,.24,.2,.26,.27),Ut(e,-.26,.15,.3,.2,!0),Ut(e,.02,.11,.52,.14)}function qt(e,t){for(let n=0;n<4;n++){let r=(n+.5)/4,i=e.vertex(0,.05,0,0xff8d92,1.2),a=[];for(let t=0;t<6;t++){let n=M*t/6;a.push(e.vertex(.19*W(n),0,.12*G(n),0xffb3b8,1.2))}e.cap(a,i,!0);for(let e=0;e<7;e++)t.push(r)}}var{cos:K,sin:q}=Math,Jt=e=>e-Math.floor(e),Yt=(e,t,n)=>e+(t-e)*n;function J(e,t,n,r,i,a,o){e.grain=`leaves`;let s=e.tag,c=(i,a,o)=>{s===U.falls&&(e.tag=[1,...i,a*(.05+.95*Jt(3.7*t+5.3*r+1.9*n+.618*o))])};c([t,n,r],-1,0);let l=e.rand()*M,u=i<.55,d=u?8:15,f=u?2:8,p=u?[[-.52,.85,1062458],[.22,1,3371060],[.84,.57,9547056]]:[[-.82,.6,1125430],[-.34,.98,934465],[.18,1,1989695],[.54,.84,4356924],[.86,.57,0x98b32a]],m=[];for(let[s,[c,u,f]]of p.entries()){let p=[];for(let m=0;m<d;m++){let h=M*m/d,g=l+h,_=.13*K(5*g)+.071*q(3*g)+.045*q(7*g+s*.46),v=u*(1+_),y=.17*q(5*g+.87)+.13*q(2*g);p.push(e.vertex(t+i*(v*K(h)+c*.12),n+a*(c+y*u),r+.92*i*v*q(h),f,o*(1.04+1.38*_-.19*K(h))))}s?e.band(m,p):e.cap(p,e.vertex(t,n-a,r,1060658)),m=p}e.cap(m,e.vertex(t+.16*i,n+a,r,0xe8ce48,o),!0);for(let o=0;o<f;o++){let s=l+M*o/f,u=K(s),d=q(s),p=o%2==0?.35:.77,m=p<.5?.99:.62,h=[t+u*i*m*.74,n+a*p,r+d*i*m*.72],g=[t+i*(u*m*1.09+.09),n+a*(p+.18*e.rand()),r+d*i*m*1.08];c(h,1,o+1),we(e,h,g,[-d*i*.131,a*.056,u*i*.132],p<.5?6922297:0xc1c737)}e.tag=s}function Xt(e,t,n,r){let[i,a]=N(e,t,n,!0,{knot:r,tag:U.falls}),[o,s,c]=t[r];for(let a of[!1,!0]){let[l,u,d]=t[a?r+1:r-1],f=[(l-o)/(u-s),(d-c)/(u-s)];e.tag=a?U.stump:U.falls,jt(e,(t,r,a)=>{let l=e.at(i[Math.floor(t)%n]),u=e.at(i[Math.ceil(t)%n]),d=t%1;return[o+r*(Yt(l[0],u[0],d)-o)+f[0]*a,s+r*(Yt(l[1],u[1],d)-s)+a,c+r*(Yt(l[2],u[2],d)-c)+f[1]*a]},n,1.1*t[r][3],a)}return e.tag=U.falls,i.map((e,t)=>[e,a[t]])}function Zt(e){e.tag=U.stump;for(let t of[.36,1.31,2.19,3.25,4.18,5.61]){let n=K(t),r=q(t);N(e,[[-.06,.82,0,.22],[.23*n,.32,.23*r,.19],[.48*n,.13,.45*r,.13],[.83*n,-.06,.8*r,.04]],6)}let t=Xt(e,[[0,-.15,0,.48],[-.11,.36,0,.33],[-.06,.68,.03,.27],[.22,1.24,.09,.22],[.43,1.65,.01,.17],[.3,2.09,-.1,.15],[.12,2.37,0,.1],[.14,2.85,.03,.067]],10,2);for(let[t,[n,r,i,a]]of[[-1.54,1.93,.16,.76],[1.58,2.05,.18,.71],[.43,2.26,-.96,.84],[-.74,2.47,-.77,.8],[-.76,2.32,.84,.81],[.78,2.46,.81,.76],[-.85,2.84,.06,.91],[1.05,2.94,-.14,.81],[.17,3.31,.27,.85]].entries()){N(e,[[t<2?-.05:.3,t<2?.56:t<6?1.25:1.87,0,.145],[.37*n,r-.97,.29*i,.115],[.81*n,r-.75,.82*i,.096],[n,r-.31,i,.058]],7);let o=.51+t*.075;J(e,n,r,i,a,a*.79,o),J(e,n-a*.64,r-.09,i+a*.36,a*.59,a*.51,o*.88),J(e,n+a*.71,r-.23,i+a*.31,a*.57,a*.53,o*.94),t>4&&J(e,n+a*.23,r+a*.29,i+a*.48,a*.53,a*.37,o*1.04);for(let o=0;o<6;o++){let s=o*M/6+2.6*t,c=K(s),l=q(s),u=[n+.78*a*c,r+.06,i+.71*a*l];e.tag=[1,...u,.05+.95*Jt(.618*(6*t+o))],we(e,u,[n+1.15*a*c,r-.52*a,i+1.09*a*l],[-.11*l,.026,.11*c],t<5?1466705:5735729)}e.tag=U.falls}return e.tag=U.stump,P(e,-.43,.29,.42,.32,.34),e.tag=U.foot,xe(e,.47,.4,.49),Ee(e,.58,.45,.36,!0),t}function Qt(e){e.tag=U.stump;let t=Xt(e,[[0,-.09,0,.21],[.02,.75,0,.12],[-.09,1.96,.02,.063],[.04,2.74,0,.034]],7,1);for(let t=0;t<5;t++){let n=.48+.51*t,r=.056*q(2*t),i=.7-.104*t;e.tag=[1,r,n+.45,0,-.05-.23*t];let a=[];for(let[o,[s,c,l]]of[[.06,.22,1195064],[-.02,1,1331527],[.47,.68,3438142],[.77,.36,6852908]].entries()){let u=[];for(let a=0;a<14;a++){let o=M*(a/14+.37*t),d=a%2==0?.77:1+.22*q(3*o+.3);u.push(e.vertex(r+c*i*d*K(o),n+s+.36*c*(.89-d),c*i*d*q(o),l,(.74+t*.105)*(1-.21*K(o))))}o?e.band(a,u):e.cap(u,e.vertex(r,n,0,733233)),a=u}e.cap(a,e.vertex(r-.07,n+1.23,0,t===4?0xb7bd36:8559909),!0)}return e.tag=U.foot,xe(e,-.29,.22,.37),t}function Y(e,t,n,r,i,a,o,s=!1){e.grain=`stone`;let c=[[-.98,-.71],[-.81,-1],[.83,-1],[1,-.74],[1,.79],[.81,1],[-.86,.94],[-1,.77]],l=e.rand()*.28-.14,u=e.rand()*.16-.08,d=.85+.23*e.rand(),f=s?[[-.42,1.26,2179671],[.07,1.19,4734284],[.26,1,8477012],[.44,1.04,0xb4674d],[.47,.946,8211013],[.49,1,0xc2724e],[.92,.91,0xe99861],[.98,.81,0xffbe82]]:[[-.36,.94,6964548],[.21,1.06,8016720],[.66,.99,0xb77852],[.88,.98,0xe09662],[.98,.77,0xffbc7b]],p=f.map(([s,d],f)=>c.map(([c,p],m)=>{let h=d*(1+.03*q(m*2+f*.2)+.03*e.rand());return[t+i*(c*h+l*s),n+a*(s+.018*p+.014*c)+c*i*.11,r+o*(p*h+u*s)]})),m=[];for(let t=0;t<8;t++){let n=0,r=0,i=d*(.91+.16*q(t*4.1+l*18));for(let[a,o]of p.entries()){let s=e.vertex(...o[t],f[a][2],i),c=e.vertex(...o[(t+1)%8],f[a][2],i*1.04);a&&(e.face(n,s,r),e.face(r,s,c)),n=s,r=c}m.push(e.vertex(...p.at(-1)[t],0xfdbc7c,d))}e.cap(m,e.vertex(t+i*l,n+a,r+o*u,0xffcf87,d),!0),e.grain=`leaves`}function $t(e){Y(e,-.21,0,-.27,.53,2.85,.64,!0),Y(e,-.17,0,.47,.51,2.55,.47,!0),Y(e,-.81,0,.14,.41,1.68,.62,!0),Y(e,.66,0,.04,.47,2.19,.66,!0),Y(e,.53,0,.68,.51,1.29,.42,!0),Y(e,1.23,0,.59,.39,.73,.46,!0),Y(e,-1.26,0,.4,.36,.62,.41,!0),Y(e,-.37,0,1.1,.36,.73,.3,!0)}function en(e){Y(e,-.12,0,-.07,.51,3.54,.47,!0),Y(e,.25,0,.27,.24,3.09,.29,!0),Y(e,-.37,0,.41,.27,1.45,.25,!0),Y(e,.48,0,-.21,.29,1.84,.41,!0),Y(e,.58,0,.47,.23,.58,.33,!0),N(e,[[-.18,3.34,.4,.05],[.05,2.82,.45,.07],[-.03,1.49,.52,.03]],4,!1)}function tn(e){Y(e,-.11,0,-.1,.57,1.23,.5,!0),P(e,.41,.21,.33,.65,.41),P(e,-.33,.46,.31,.51,.29)}function nn(e){e.tag=U.stump,Y(e,.03,0,-.04,.66,1.37,.65),Y(e,-.62,0,.07,.47,.79,.42),Y(e,.47,0,.32,.33,.58,.39),P(e,-.17,.54,.24,.34,.31),e.tag=U.foot,J(e,-.54,.21,.43,.41,.23,.94),xe(e,.24,.59,.28)}function rn(e){e.tag=U.stump,F(e,-.59,-.21,1.17,.79,.46),F(e,-.57,.58,1.13,.55,.44),F(e,.58,-.13,.82,.72,.41),e.tag=U.foot,xe(e,-.56,.52,.39),e.tag=U.stump,P(e,.49,.53,.32,.42,.35),e.tag=U.foot,Se(e,-.25,1.13,.44,.27),J(e,.94,.28,.47,.43,.29,.86)}function an(e){e.tag=U.stump,F(e,-1.21,-.29,.84,.95,.47),F(e,-.37,-.17,.96,.86,.53),F(e,.59,-.14,.76,.63,.46),F(e,-.41,.69,1.04,.67,.46),Y(e,-1.11,0,.47,.36,.42,.32),e.tag=U.foot,J(e,.82,.32,.39,.48,.27,.96),xe(e,-.41,.44,.35),Ee(e,-.61,.62,.39,!1)}function on(e){P(e,-.52,.17,.26,.29,.25),Y(e,.09,0,0,.36,.39,.36),P(e,.57,.06,.21,.23,.19),P(e,-.15,.45,.17,.13,.16)}function sn(e){J(e,-.22,.22,-.06,.44,.31,1.15),J(e,.24,.27,0,.37,.39,.97),J(e,.06,.14,.34,.28,.19,1.2)}function cn(e){xe(e,.05,.08,.84),Ee(e,.08,.21,.83,!0),Ee(e,.52,.05,.59,!1)}function ln(e){J(e,.04,.03,-.08,.39,.14,1.24),J(e,.36,.04,-.09,.26,.13,.96),J(e,-.38,.02,-.14,.47,.13,1.03);for(let[t,n]of[[-.54,.52],[-.33,1.23],[-.16,1.98],[.03,1.51],[.17,.86],[.29,1.17],[.52,.38]]){let r=17*t,i=e=>[t+.104*q(e*4+r),.13-n*e,.13+.086*q(3.1*e)+.06*q(r)];N(e,[[...i(0),.04],[...i(.46),.026],[...i(.93),.014]],4,!1);let a=Math.ceil(n*5);for(let t=0;t<a;t++){let n=t/a,[r,o,s]=i(n),c=(1-.45*n)*.127,l=n<.22?0x9db520:n<.64?6586924:4880165;we(e,[r,o,s],[r+(t%2?.11:-.11),o-.32,s+.063],[c,.03,.04],l)}}}function un(e){N(e,[[-.26,.02,-.78,.21],[.02,.21,-.4,.19],[.18,.19,-.03,.18],[.17,-.12,.21,.17],[.07,-.55,.29,.14],[-.4,-1.29,.26,.11],[-.58,-1.65,.19,.063],[-.71,-2.61,.16,.031]],7),N(e,[[.12,-.22,.19,.13],[.25,-.61,.16,.11],[.63,-1.12,.14,.067],[.49,-1.98,.17,.031]],6),N(e,[[.11,-.35,.31,.1],[-.39,-.78,.17,.075],[-.81,-1.08,.13,.028]],5),N(e,[[-.48,-1.47,.22,.08],[-.31,-1.68,.11,.046],[-.38,-2.25,.09,.023]],5),N(e,[[-.13,.23,-.37,.18],[-.29,.15,-.05,.17],[-.52,-.13,.23,.11],[-.79,-.56,.13,.09],[-1.14,-.99,.18,.033]],7),J(e,-.2,.15,-.26,.57,.31,.84),J(e,.43,.09,-.14,.46,.22,.83),xe(e,.59,-.24,.41)}var dn={oak:(e,t)=>{t.seam=Zt(e)},cypress:(e,t)=>{t.seam=Qt(e)},rubble:rn,coping:an,talus:nn,scree:on,sorrel:sn,ivy:ln,roots:un,skerry:$t,spire:en,reef:tn,bloom:cn,chip:e=>P(e,0,0,.44,.46,.38),parasol:(e,t)=>{t.stump=Bt(e,`parasol`)},parasolYoung:(e,t)=>{t.stump=Bt(e,`parasolYoung`)},parasolPetals:(e,t)=>Vt(e,`parasol`,t),parasolYoungPetals:(e,t)=>Vt(e,`parasolYoung`,t),parasolLight:(e,t)=>Vt(e,`parasol`,t),parasolYoungLight:(e,t)=>Vt(e,`parasolYoung`,t),parasolFall:(e,t)=>qt(e,t.sun),fern:Gt,pods:Kt},fn;function pn(){return fn||(fn=new C({depthPacking:o}),fn.onBeforeCompile=e=>{e.vertexShader=`attribute float sunlit;varying float falls;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
falls=sunlit;`),e.fragmentShader=`varying float falls;
`+e.fragmentShader.replace(`#include <map_fragment>`,`if(falls>.5)discard;
#include <map_fragment>`)},fn.customProgramCacheKey=()=>`stained shade`,fn)}var mn,hn;function gn(){return mn||(mn=new _({color:0xff7a92,transparent:!0,opacity:.36,depthWrite:!1,side:2}),mn.onBeforeCompile=e=>{e.uniforms.sunWay={value:new x(..._e)},e.uniforms.fateClock=lt,e.vertexShader=`uniform vec3 sunWay;attribute float sunlit;varying float falls,well;
`+vt+e.vertexShader.replace(`#include <project_vertex>`,`
      falls=sunlit;well=fateWell();
      // A hand over the turf, so that the grass coat doesn't swallow it.
      vec4 spot=instanceMatrix*vec4(transformed,1.);
      float ground=instanceMatrix[3].y+.32;
      spot.xyz-=sunWay*(spot.y-ground)/sunWay.y;
      vec4 mvPosition=modelViewMatrix*spot;
      gl_Position=projectionMatrix*mvPosition;`),e.fragmentShader=`varying float falls,well;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`diffuseColor.a*=well*smoothstep(.38,.62,falls)*step(falls,1.5);
#include <opaque_fragment>`)},mn.customProgramCacheKey=()=>`light through petals`,mn)}function _n(){return hn||(hn=new h({vertexColors:!0,side:2}),hn.onBeforeCompile=e=>{Object.assign(e.uniforms,{leafClock:Ce.clock,fateClock:lt}),e.vertexShader=`uniform float leafClock;attribute float sunlit;
`+vt+e.vertexShader.replace(`#include <begin_vertex>`,`
      float own=fract(sin(dot(instanceMatrix[3].xz,vec2(12.99,78.23))+sunlit*91.7)*43758.5);
      float hour=fract(leafClock/(13.+7.*own)+own+sunlit),turn=leafClock*(.9+own)+40.*own;
      float c=cos(turn),s=sin(turn),way=6.2832*fract(own*7.3);
      vec3 transformed=position*fateWell()*smoothstep(0.,.06,hour)*(1.-smoothstep(.95,1.,hour));
      transformed.xy=mat2(c,s,-s,c)*transformed.xy;
      transformed.yz=mat2(s,c,-c,s)*transformed.yz;
      transformed+=vec3(2.1*cos(way)-3.4*hour+.5*sin(turn*.7),3.7*(1.-hour)+.12,2.1*sin(way)+1.1*hour+.4*cos(turn*.6));`)},hn.customProgramCacheKey=()=>`falling petals`,hn)}function vn(e,t){let n=e.getAttribute(`normal`),r=new x,i=new x;for(let[e,a]of t)r.fromBufferAttribute(n,e).add(i.fromBufferAttribute(n,a)).normalize(),n.setXYZ(e,r.x,r.y,r.z),n.setXYZ(a,r.x,r.y,r.z)}function yn(e,t){let n=e.getAttribute(`position`),r=new x,i=new x,a=[];for(let e=0;e<24;e++)for(let o=t;o<n.count;o++)r.fromBufferAttribute(n,e).distanceToSquared(i.fromBufferAttribute(n,o))<=1e-10&&a.push([e,o]);return a}var bn=new Set([`oak`,`cypress`,`sorrel`,`bloom`,`parasol`,`parasolYoung`,`parasolPetals`,`parasolYoungPetals`,`fern`,`pods`]);function xn(e){let n=new Te(e===`rubble`||e===`coping`),a={alpha:[],sun:[],petal:[]};n.sway=bn.has(e),dn[e](n,a);let o=n.finish(`Fused Shelves / `+e),{geometry:s}=o;if(a.sun.length&&s.setAttribute(`sunlit`,new i(a.sun,1)),a.petal.length&&s.setAttribute(`petal`,new i(a.petal,4)),a.stump!==void 0){let e=s.getAttribute(`position`).count;s.setAttribute(`limb`,new i(Array.from({length:e},(e,t)=>Number(t<a.stump)),1)),vn(s,yn(s,a.stump))}let{tags:c}=n;if(c.length&&(s.setAttribute(`limb`,new i(c.filter((e,t)=>t%5==0),1)),s.setAttribute(`clump`,new i(c.filter((e,t)=>t%5>0),4))),a.seam&&vn(s,a.seam),e===`parasolFall`)o.material=_n();else if(e.endsWith(`Light`))o.material=gn();else if(a.alpha.length){let e=s.getAttribute(`color`),n=new Float32Array(a.alpha.length*4);for(let t=0;t<a.alpha.length;t++)n.set([e.getX(t),e.getY(t),e.getZ(t),a.alpha[t]],t*4);s.setAttribute(`color`,new t(n,4)),s.getAttribute(`uv`).array.fill(.5),o.customDepthMaterial=pn(),Object.assign(o.material,{transparent:!0,depthWrite:!1,shadowSide:2,roughness:.55})}return e.startsWith(`parasol`)&&(s.boundingBox=new r(new x(-1.5,-.2,-1.5),new x(1.5,4.9,1.5))),o}var{cos:X,sin:Z,hypot:Sn,PI:Q}=Math,Cn={oak:[`tree`,.69],cypress:[`tree`,.29],rubble:[`rock`,.46],coping:[`rock`,.63],scree:[`rock`,.41],sorrel:[`bush`,.59],bloom:[`bush`,1],talus:[`rock`,.44],chip:[`bush`,.29],parasol:[`tree`,.42],parasolYoung:[`tree`,.34],fern:[`bush`,.72],pods:[`bush`,.6]},wn,Tn,En=/^(parasol|oak|cypress|sorrel|bloom|fern|pods|ivy|roots)/,Dn=/^(parasol|oak|cypress)/,On=/^(rubble|coping|talus)/,kn=ge?`wood`:`crowns`,An,jn;function Mn(e,t){return he&&gt(e,t),e}var Nn=8;function Pn(e,t,n){let r=new y,i=new Map;for(let t of e)i.has(t.shape)||i.set(t.shape,[]),i.get(t.shape).push(t);let a=Array.from(i,([e,t])=>{let i=xn(e),a=/(Light|Fall)$/.test(e),o=e.endsWith(`Petals`),s=i.material;o?s=Tn??=Mn(s,`petals`):a||(s=wn??=Mn(s,kn)),o&&t.sort((e,t)=>e.z-t.z);let c=new S(i.geometry,s,t.length);i.customDepthMaterial&&(c.customDepthMaterial=i.customDepthMaterial);let l=!a&&!o&&(Dn.test(e)||On.test(e)),u=!!n&&(l||En.test(e));u&&(i.geometry.setAttribute(`fate`,new d(new Float32Array(3*t.length),3)),a||(c.customDepthMaterial=o?jn??=_t(`petals`,i.customDepthMaterial):An??=_t(kn))),c.castShadow=!a,c.receiveShadow=!a&&!o,c.name=i.name,c.raycast=()=>{};let p=t.map(({x:t,y:r,z:a,yaw:o,size:s},d)=>{let p=new f().makeRotationY(o).scale(new x(s,s,s)).setPosition(t,r,a);c.setMatrixAt(d,p);let m=Cn[e],h=m?2*s*m[1]:0,g=m&&(h>.54||m[0]===`tree`)?{id:e+d,kind:m[0],at:[t,a],lift:0,yaw:o*180/Q,scale:h}:void 0;return{matrix:p,box:i.geometry.boundingBox.clone().applyMatrix4(p),visible:!0,free:!0,prop:g,fate:u?n.add({x:t,y:r,z:a,size:s,yaw:o,tree:l||Dn.test(e)}):void 0,lasts:l}});return c.computeBoundingSphere(),r.add(c),{mesh:c,instances:p}});function o(){if(!t)return;let e=[];for(let{instances:t}of a)for(let{visible:n,prop:r}of t)n&&r&&e.push(r);t(e)}o();function s({mesh:e,instances:t},n=!0){let r=e.geometry.getAttribute(`fate`),i=0;for(let{matrix:a,visible:o,fate:s}of t)o&&(s&&r.setXYZ(i,s.since,s.way,s.kind),n&&e.setMatrixAt(i,a),i++);e.count=i,n&&(e.instanceMatrix.needsUpdate=!0),r&&(r.needsUpdate=!0)}let c=[];function l(e){let t=c.length,n=0,r=0;for(let t of e){if(t.motion?.phase===`jump`)continue;let e=t.x/2,i=t.z/2;r===n&&c[n]===e&&c[n+1]===i&&(r+=2),c[n++]=e,c[n++]=i}if(r===t&&r===n)return;c.length=n;let i=r===t?t:0,l=!1;for(let e of a){let t=!1;for(let r of e.instances){let{min:e,max:a}=r.box,o=!i||r.free;for(let t=i;o&&t<n;t+=2){let n=c[t],r=c[t+1];n>e.x-.57&&n<a.x+.57&&r>e.z-.57&&r<a.z+.57&&(o=!1)}r.free!==o&&(r.free=o,t=u(r)||t)}t&&(s(e),l=!0)}l&&o()}let u=e=>{let t=e.free&&!(e.fate?.gone&&!e.lasts);return e.visible!==t&&(e.visible=t,!0)},p=NaN;function m(e,t,r,i=!1){if(n){if(n.update(e,t,r,i))for(let t of a){if(!t.instances[0].fate)continue;let n=!1;for(let e of t.instances)n=u(e)||n;n&&Number.isNaN(p)&&(p=e+Nn),s(t,n)}e>=p&&(p=NaN,o())}}return Object.assign(r,{updateDressing:l,updateGoo:n&&m})}var Fn=ne(2),In=e=>re?[e[0],e[1]*E,e[2]*E,e[3]*Fn,e[4]]:e,Ln=(e,t,n)=>t<n*E&&e>38*E&&e<54*E,Rn=[[`oak`,31.91,6.22,.72,-.86],[`sorrel`,32.88,6.22,.76,.68],[`coping`,35.24,4.88,1.07,-.17],[`rubble`,37.41,5.73,1.16,-.72],[`rubble`,38.02,6.88,.85,.14],[`coping`,60.52,8.12,.77,.39],[`coping`,32.42,17.16,.83,-.17],[`rubble`,30.91,17.46,.66,-.49],[`sorrel`,32.56,18.15,.93,1.2],[`scree`,35.23,19.31,.63,-.8],[`talus`,26.17,20.85,1.17,-.1],[`sorrel`,29.13,21.18,1.21,.3],[`scree`,27.91,21.5,1,-.6],[`scree`,23.97,25.07,.54,1.48],[`rubble`,25.18,34.55,.73,.14],[`sorrel`,24.44,35.08,.64,1.19],[`talus`,28.27,35.27,.56,.42],[`scree`,26.72,36.7,.72,1.1],[`sorrel`,24.55,36.58,.89,.47],[`scree`,31.9,37.94,.64,-.67],[`rubble`,30.12,37.58,.65,-.52],[`sorrel`,28.64,37.31,.57,2],[`scree`,14.42,18.37,.33,.7],[`sorrel`,22.42,17.58,.58,.84],[`sorrel`,14.18,19.61,.91,.7],[`scree`,21.44,19.64,.61,-.34],[`rubble`,49.44,24.22,.91,.29],[`sorrel`,50.64,24.14,.92,1.3],[`rubble`,52.42,31.65,.65,.21],[`scree`,54.61,31.26,.6,-.55],[`rubble`,59.74,18.35,.89,-.48],[`sorrel`,60.13,19.13,.65,-.9],[`scree`,58.68,21.22,.74,.51],[`cypress`,54.66,49.27,.69,-.9],[`cypress`,55.27,49.44,.45,.39],[`rubble`,30.32,45.26,.79,.37],[`sorrel`,28.81,45.03,.95,-.72],[`rubble`,35.18,49.36,.75,-.14],[`oak`,6.5,16.45,1.31,-.36],[`oak`,8.51,14.11,1.01,.3],[`oak`,10.5,13.53,.76,-.69],[`oak`,5.49,15.13,.74,-.09],[`oak`,10.95,17.22,.5,.85],[`cypress`,5.2,18.93,.64,.4],[`rubble`,9.2,16.99,1.05,.22],[`sorrel`,10.4,17.15,.88,2.2],[`oak`,21.79,19.58,.65,.58],[`coping`,24.32,19.75,1.04,-.06],[`rubble`,26.1,19.79,.73,.11],[`scree`,12.48,16.64,.84,-.04],[`sorrel`,13.86,17.14,.96,.88],[`talus`,13.11,17.32,.66,.01],[`cypress`,24.83,8.5,1.08,0],[`cypress`,23.57,8.48,.65,1.3],[`cypress`,24.45,6.9,.74,1],[`oak`,30.58,4.02,.65,-.11],[`coping`,32.43,3.69,1.31,-.24],[`rubble`,34.66,4.35,1,-.24],[`rubble`,37.59,5.39,1.13,-.51],[`rubble`,29.75,14.34,.98,.33],[`sorrel`,28.72,14.2,.92,-.15],[`oak`,31.52,21.11,.49,-.19],[`sorrel`,36.31,12.77,1.04,.74],[`cypress`,54.55,5.9,.89,3],[`sorrel`,54.52,7.65,.94,1.8],[`rubble`,56.78,10.84,1.08,.85],[`oak`,65.73,8.12,.89,-.96],[`oak`,67.94,9.48,1.37,.45],[`oak`,70.46,10.53,1.06,-.18],[`oak`,70.61,13.83,.83,.19],[`coping`,67,12.95,.9,.33],[`sorrel`,65.31,12.51,.81,1.67],[`oak`,64.58,7.57,.72,.08],[`oak`,68.1,16.83,.57,-.67],[`cypress`,73.51,17.15,1.04,1.9],[`cypress`,72.4,16.49,.65,-.7],[`oak`,73.77,19.15,.71,.54],[`rubble`,69.32,16.47,1.18,.47],[`sorrel`,68,17.66,1.3,.09],[`rubble`,59.72,26.43,.8,-.78],[`oak`,48.71,21.33,.55,.27],[`rubble`,48.44,32.24,.82,1.2],[`oak`,3.67,31.4,.73,.89],[`cypress`,4.54,30.87,.85,-.05],[`coping`,6.29,32.43,1.19,.59],[`cypress`,3.86,29.98,1.08,.75],[`oak`,4.07,29.13,.52,-.18],[`oak`,8.4,40.42,.56,.53],[`cypress`,10.3,41.69,.96,0],[`cypress`,11.37,42.16,.61,1.3],[`rubble`,9.53,42.39,.87,-.45],[`coping`,22.81,47.78,.99,-.67],[`rubble`,24.9,49.45,.94,-.35],[`rubble`,26.06,50.35,.64,-.34],[`sorrel`,27.2,50.02,.96,-.04],[`coping`,34.6,37.44,.93,.46],[`rubble`,46.59,40.8,1.13,.74],[`sorrel`,41.28,35.48,.57,.22],[`coping`,44.53,34.08,.68,.75],[`talus`,50.15,39.21,.89,1],[`sorrel`,51.12,38.87,.83,.88],[`cypress`,46.91,50.57,.87,1.16],[`cypress`,48.08,50.37,1.12,3],[`cypress`,47.38,51.49,.58,-1],[`rubble`,49.55,50.81,.95,-.13],[`cypress`,64.67,46.87,.85,1.26],[`cypress`,65.9,46.21,.63,-.8],[`rubble`,68.14,39.73,.82,.59],[`oak`,71.77,38.66,1.29,-.32],[`oak`,69.16,37.8,1.03,.81],[`oak`,74.32,39.76,.86,-.91],[`oak`,69.67,40.22,.55,.08],[`coping`,71.7,43.19,1.07,-.23],[`sorrel`,69.44,41.26,1.24,-.18],[`oak`,73.23,36.96,.74,.64]];function $(e,t,n){let r=Z(e*12.9898+t*78.233+n*42.62)*43758.5453;return r-Math.floor(r)}function zn(e){let t=e.sculpt.voxels,n=[],r=le[e.name],i=r?()=>!1:Ln,a=r?[...e.pins.map(e=>e.at),...r.villages.map(e=>[e.x,e.z]),...r.camps.map(e=>[e.x,e.z]),...r.dam?r.stones.map(e=>fe(e,ue(e),0)):[]]:[],o=(e,t)=>a.some(([n,r])=>Math.abs(e-n)<9&&t-r>-6&&t-r<13),s=(e,n)=>D(t,e,n),c=(e.crystalVeins??[]).flatMap(e=>ie(e).map(e=>[e.x+.5+e.dx*.71,e.z+.5+e.dz*.71])),l=(e,t,n)=>c.every(([r,i])=>Sn(e-r,t-i)>=n),u=(t,n,r)=>e.pins.every(({kind:e,at:[i,a]})=>{let o=e===`Base`?.08+ce/2:e===`Lake`?2.42*E:e===`Meteor`?2.58:1.8;return Sn(t-i,n-a)>o+r});function d(e,n,r,i){for(let a=0;a<8;a++){let o=e+i*X(a*Q/4),c=n+i*Z(a*Q/4);if(s(o,c)!==r||O(t,o,c).shape===`ramp`)return!1}return!0}function f(e,r,i,a,o){let c=s(r,i),f=O(t,r,i);return c<=0||f.shape===`ramp`||oe(f,`cap`)!==`turf`||!u(r,i,a)||!l(r,i,.78+a*(e===`oak`?1.9:1.55))||!d(r,i,c,a*(e===`oak`?.83:e===`coping`||e===`rubble`?1.34:e===`talus`||e===`scree`?1:.64))?!1:(n.push({shape:e,x:r,y:c,z:i,size:a,yaw:o}),!0)}for(let[e,t,n,i,a]of r?[]:Rn.map(In))for(let r=0;r<34;r++){let o=r*2.4,s=.24*Math.sqrt(r),c=t+s*X(o),l=n+s*Z(o);if(f(e,c,l,i,a)){if(e===`oak`||e===`rubble`||e===`coping`||e===`cypress`){let e=e=>$(t,n,e);for(let t=1;t<7;t++){let n=e(2*t)*Q*1.65+.17,r=i*(.62+e(2*t+1)*.86),a=t<3?`sorrel`:t===3?`scree`:t<6?`bloom`:`chip`,o=i*(a===`sorrel`?.45:a===`scree`?.58:.16)*(.59+e(20+t));f(a,c+X(n)*r,l+Z(n)*r,o,n)}}break}}if(me){let{cols:e,rows:r}=ae(t),a=n.filter(e=>e.shape===`oak`||e.shape===`cypress`).map(e=>[e.x,e.z]),c=(e,t,n,r)=>{let i=0;for(let a=0;a<12;a++)i+=Number(Math.abs(s(e+r*X(a*Q/6),t+r*Z(a*Q/6))-n)>1.5);return i};for(let t=0;t<5200&&a.length<150;t++){let n=$(t,3,71)*e,l=$(t,5,72)*r,u=s(n,l);if(u<=0||i(n,l,23)||o(n,l)||a.some(([e,t])=>Sn(e-n,t-l)<8.5)||!c(n,l,u,3.4)||c(n,l,u,1.7))continue;let d=$(n,l,73)<.42,p=d?`cypress`:`oak`,m=(d?1.75:1.5)+.75*$(n,l,74);if(f(p,n,l,m,6.28*$(n,l,75))){a.push([n,l]);for(let e=0;e<(d?5:4);e++){let t=6.28*$(n,l,80+e),r=m*(.95+.8*$(n,l,90+e));f(e<3?p:`sorrel`,n+r*X(t),l+r*Z(t),m*(e<3?.38+.3*$(n,l,100+e):.5),t*2)}for(let e=0;e<9;e++){let t=6.28*$(n,l,110+e),r=m*(.9+1.3*$(n,l,120+e));f(e%3?`bloom`:`sorrel`,n+r*X(t),l+r*Z(t),e%3?.5:.7,t)}}}}se(t,()=>{},(e,r,a,o,c)=>{if(e[1]!==r[1]||a!==o||c.shape===`ramp`)return;let d=(e[0]+r[0])/2,p=(e[2]+r[2])/2,m=e[1],h=Math.atan2(r[2]-e[2],e[0]-r[0]),g=Z(h),_=X(h),v=e=>$(d,p,e),y=.5+.25*Z(.71*d+.42*p)+.25*X(.64*p-.26*d);if(!u(d,p,.76)||!l(d,p,1.27)||i(d,p,13))return;if(oe(c,`cap`)===`turf`){if(m-a>2&&v(0)<.083+.18*y){let e=.69+.54*v(1),t=v(11)<.21?`roots`:`ivy`;s(d-g*.12,p-_*.12)===m&&n.push({shape:t,x:d-.06*g,y:m-.046,z:p-.06*_,size:e,yaw:h}),t===`roots`&&f(`sorrel`,d-.57*g,p-.57*_,.84*e,h)}v(2)<.079+.28*y&&(f(v(3)<.34?`scree`:v(3)<.57?`bloom`:`sorrel`,d-.62*g,p-.62*_,.28+.41*v(4),h),v(12)>.3&&f(`bloom`,d-.49*g+.42*_,p-.49*_-.42*g,.27+.17*v(13),h+2))}if(a<1||v(5)>.24+.63*y)return;let b=d+.26*g,x=p+.26*_;if(s(b,x)!==a||oe(O(t,b,x),`cap`)!==`turf`)return;let S=(.61+.73*v(6))*(m-a<2?.61:1),C=v(7)<.49?`talus`:v(7)<.66?`scree`:`sorrel`;l(b,x,.96+S*1.38)&&[-1,0,1].every(e=>{let n=b+(.51*g+e*.73*_)*S,r=x+(.51*_-e*.73*g)*S;return s(n,r)===a&&O(t,n,r).shape!==`ramp`})&&n.push({shape:C,x:b,y:a,z:x,size:S,yaw:h+.43*(v(8)-.5)});for(let e=0;e<2+4*v(14);e++){let t=(v(15+e)-.5)*(1+1.65*S),n=.31+.49*v(20+e),r=v(27+e)<.38?`bloom`:v(27+e)<.81?`sorrel`:`scree`,i=(r===`bloom`?.31:.58)*(.49+.95*v(32+e));f(r,b+_*t+g*n,x-g*t+_*n,i,h+t)}});let p=pe(t);if(p&&!r)for(let[e,t,n]of[[81.2,33.4,1.75],[78.9,35.2,.95],[83.6,36.2,.8]])f(`oak`,e,t,n,0);if(p)for(let e of A)for(let t=1;t<ue(e)/1.7;t++){let n=1.7*(t+.7*($(t,e.r,141)-.5)),r=$(t,e.to,142)<.5?-1:1;if(!($(t,e.from,143)<.4))for(let i=0;i<3;i++){let[a,o]=fe(e,n+.8*($(t,i,144)-.5),r*(e.half+de+.5+.55*i*$(t,i,145)));f(i===0?`sorrel`:i===1?`bloom`:$(t,i,146)<.5?`scree`:`bloom`,a,o,i===0?.62:.42,6.28*$(t,i,147))}}let m=ge?n.flatMap(e=>Bn(e,d)):n;return p?m.filter(e=>!k(e.x,e.z,e.shape.startsWith(`parasol`)||e.shape===`rubble`||e.shape===`coping`||e.shape===`talus`?.55*e.size:.1)):m}function Bn(e,t){let{shape:n,x:r,y:i,z:a,size:o}=e;if(n===`sorrel`)return $(r,a,131)<.3?[]:[{...e,shape:`fern`,size:o*(1.5+.7*$(r,a,132))}];if(n===`bloom`)return $(r,a,131)<.25?[]:[{...e,shape:`pods`,size:o*1.7}];if(n!==`oak`&&n!==`cypress`)return[e];let s=n===`oak`&&o>1.3,c={...e,shape:s?`parasol`:`parasolYoung`,size:s?o*(.94+.16*$(r,a,130)):Math.max(.8,o*1.25),yaw:1.1*($(r,a,133)-.5)},l=[c,{...c,shape:s?`parasolPetals`:`parasolYoungPetals`}],u=3.7*c.size/_e[1],d=r-u*_e[0],f=a-u*_e[2];return t(d,f,i,1.6*c.size)&&t(d,f,i,.8*c.size)&&l.push({...c,shape:s?`parasolLight`:`parasolYoungLight`}),s&&l.push({...c,shape:`parasolFall`}),l}function Vn(e,t){let n=Pn(zn(e),t,he?new bt(2):void 0);return n.name=`Fused Shelves / groves and fallen masonry`,n}var Hn=[[`skerry`,.8,-17.7,1.62,-.34],[`reef`,-1.7,-18.1,.92,.4],[`reef`,-3.2,-14.8,.61,.6],[`reef`,9.43,-20.2,1.48,.24],[`reef`,8.19,-19.8,.66,.09],[`spire`,83.81,-10.18,1.56,.58],[`reef`,82.94,-9.11,1.07,.25],[`reef`,85.11,-9.46,.86,-.44],[`skerry`,76.98,-19.91,.86,-.17],[`reef`,79.57,-19.2,.68,.31],[`reef`,-.84,12.9,.62,-.53],[`reef`,82.11,16.1,.81,1.27],[`reef`,.86,23.91,.8,.25],[`reef`,-.21,24.14,.45,.82],[`reef`,77.56,34.56,.9,.37],[`reef`,79.2,34.64,.51,1.15],[`spire`,6.33,48.5,1.32,-.35],[`reef`,5.71,49.06,1.2,.46],[`spire`,8.84,49.03,.7,.38],[`reef`,13.62,52.86,1.12,-.14],[`reef`,12.24,52.44,.7,-.05],[`skerry`,72.67,51.37,1.11,.4],[`reef`,71.09,52.38,.62,.43],[`spire`,68.73,53.82,.68,.56],[`reef`,62.19,52.64,.72,.49],[`reef`,40.32,55.31,.71,-.1]];function Un(e){let t=[];function n(n,r,i,a,o){let s=a*(n===`skerry`?1.83:.87);for(let t=0;t<9;t++){let n=t*Q/4,a=t===8?0:s;if(D(e,r+X(n)*a,i+Z(n)*a)>=0)return}t.push({shape:n,x:r,y:-.17,z:i,size:a,yaw:o})}for(let[e,t,r,i,a]of Hn.map(In)){n(e,t,r,i,a);for(let a=0;a<(e===`reef`?2:6);a++){let o=a*2.4+$(t,r,0)*Q,s=(e===`skerry`?1.64:.76)+$(t,r,4+a)*1.12;n(`reef`,t+X(o)*i*s,r+Z(o)*i*s,i*(.12+.41*$(t,r,15+a)),o)}}se(e,()=>{},(e,t,r,i)=>{if(r>=0||i>=0)return;let a=(e[0]+t[0])/2,o=(e[2]+t[2])/2;if(Ln(a,o,23)||$(a,o,1)>.23)return;let s=Math.atan2(t[2]-e[2],e[0]-t[0]),c=.43+.99*$(a,o,2);n(`reef`,a+c*Z(s),o+c*X(s),.23+.53*$(a,o,3),s+.66),n(`reef`,a+(c+.44)*Z(s)+.56*X(s),o+(c+.44)*X(s)-.56*Z(s),.12+.24*$(a,o,4),s-.22)});let r=Pn(t);return r.name=`Fused Shelves / tidal stacks`,r.scale.setScalar(2),r}var Wn=`
  float fallHash(vec2 p){
    vec3 q=fract(p.xyx*.1031);
    q+=dot(q,q.yzx+31.32);
    return fract((q.x+q.y)*q.z);
  }
  float fallNoise(vec2 p){
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(fallHash(i),fallHash(i+vec2(1,0)),f.x),
      mix(fallHash(i+vec2(0,1)),fallHash(i+1.),f.x),f.y);
  }
`,Gn=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
`,Kn=t=>({...v.clone(e.fog),clock:t});function qn(e,t,n,r){let a=[],o=[],s=[];function c(e,t,n,r,i){let c=new ee(e.map(([e,t,n])=>new x(e,t,n)));for(let e=0;e<=56;e++){let l=e/56,u=c.getPointAt(l),d=c.getTangentAt(l),f=T.clamp((t-u.y)/(t-n),0,1);for(let t=0;t<=40;t++){let n=t/40*2-1,c=.048*Math.sin(n*17+2*l)+.025*Math.cos(n*38-5*l)-.25*n**12,p=i*(.92+.15*l+.25*f**5),m=a.length/3;a.push(u.x+p*n,u.y+c*d.z,u.z-c*d.y),o.push(n,l,f,u.z-r),t&&e&&s.push(m-40-2,m-1,m,m-40-2,m,m-40-1)}}}c([[1.09,t,-5.38],[1.01,t,-3.46],[.95,t-.12,-2.88],[.82,t-.84,-2.45],[.65,t-3.6,-1.91],[.43,n-.05,-1.36]],t,n,-3.11,1.43),c([[.39,n,-2.15],[.19,n,-.12],[-.05,n,1.22],[-.12,n-.13,1.62],[-.24,n-.54,1.92],[-.41,n-2.18,2.38],[-.55,r-.23,2.98]],n,r,1.53,.93);let u=new p;u.setAttribute(`position`,new i(a,3)),u.setAttribute(`flow`,new i(o,4)),u.setIndex(s);let d=new l(u,new w({uniforms:Kn(e),fog:!0,side:2,vertexShader:`
      #include <fog_pars_vertex>
      uniform float clock;
      attribute vec4 flow;
      varying vec4 stream;
      void main(){
        stream=flow;
        vec3 p=position;
        float phase=21.*flow.y-4.7*clock;
        float wave=smoothstep(.01,.39,flow.z);
        p.x+=wave*.041*sin(phase+8.*flow.x);
        p.z+=wave*.045*sin(phase+17.*flow.x);
        #ifdef COASTAL_SHELVES
          // Folds tighten over the brink and spread into separate fans
          // at impact. Stay in facade space as the camera turns.
          float peel=wave*sin(3.14159*flow.z);
          float drift=sin(14.*flow.x+.6*phase);
          p.x+=peel*(.042*drift-.13*flow.x)+.085*wave*flow.x*flow.z;
          p.z+=peel*(.21+.068*drift+.11*(1.-abs(flow.x)));
          // The upper spill lands on the recessed shelf behind the
          // arch. Turn its outer strand inward to clear the right pier.
          float upper=1.-smoothstep(-1.18,-.83,position.z);
          p.x-=.32*upper*smoothstep(.57,.94,flow.z)*smoothstep(.35,1.,flow.x);
        #endif
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float clock;
      varying vec4 stream;
      ${Wn}
      #ifdef COASTAL_SHELVES
        ${Le}
      #endif
      void main(){
        float x=stream.x, v=stream.y, down=stream.z;
        float side=abs(x);
        float crest=1.-smoothstep(.02,.51,abs(stream.w));
        float run=v-.24*down*down-.29*clock;
        float u=x+.012*sin(17.*x+7.*v-2.*clock)+.011*sin(11.*x-15.*v+clock*3.);
        float deep=fallNoise(vec2(4.*u,5.*run));
        float streak=fallNoise(vec2(u*17.+deep*.64,run*8.));
        float sparks=fallNoise(vec2(u*40.+deep,run*17.));
        float edge=.855+.093*deep+.031*sparks+.061*streak;
        #ifdef COASTAL_SHELVES
          // A narrow jet breaks away on each free edge. Keep these holes
          // away from the head pool and the final tenth of each strike.
          float split=threads(u,down,run*1.93,deep);
          float peel=smoothstep(.04,.31,down)*(1.-smoothstep(.76,.97,down));
          float lane=abs(u)-.78-.07*sin(8.*run+4.*x);
          float rip=1.-smoothstep(.024,.068,abs(lane));
          float slit=peel*rip*(1.-smoothstep(.38,.72,streak));
          if(side>edge+.08*peel*(sparks-.54)||slit>.32)discard;
        #else
          if(side>edge)discard;
        #endif
        float glints=smoothstep(.53,.96,sparks)*smoothstep(.34,.77,streak);
        float ice=.18+.25*deep+.32*streak+.27*glints;
        vec3 water=mix(vec3(.008,.14,.26),vec3(.21,.59,.77),ice);
        float lace=.68*smoothstep(.43,.81,.65*streak+.35*deep)+.50*glints;
        float white=lace+.44*crest+.61*smoothstep(.68,1.,down+.15*(deep-.5))
          +.31*smoothstep(.74,.99,side);
        vec3 color=mix(water,vec3(.84,1.06,1.14),clamp(white,0.,1.));
        #ifdef COASTAL_SHELVES
          // The core stays transparent blue-green. Narrow, diverging
          // filaments aerate the edges and fan out just before impact.
          float froth=smoothstep(.22,.96,down+.12*(deep-.5));
          float comb=fallNoise(vec2(31.*u+1.25*deep,5.*run-.27*clock));
          float fibre=smoothstep(.51,.89,comb+.15*streak);
          float seaGlass=clamp(.045+.55*deep+.31*streak+.16*glints,.0,1.);
          vec3 jade=mix(vec3(.004,.109,.154),vec3(.102,.65,.59),seaGlass);
          float aeration=.31*white+.29*crest+.145*froth+.46*split
            +(.21+.39*froth+.23*side)*fibre+.20*glints+.37*slit;
          // Dense water stays translucent at the centre of a fall.
          // White tongues fork out into the mist below the lip.
          float chute=(1.-smoothstep(.11,.7,abs(u+.21*(deep-.5))))
            *smoothstep(.05,.34,down)*(1.-smoothstep(.58,.93,down));
          aeration*=1.-.56*chute;
          jade+=vec3(.0,.118,.10)*chute;
          float tongue=smoothstep(.34,.79,comb+.27*(streak-.5));
          aeration+=(.33+.36*tongue)*smoothstep(.69,.98,down+.24*(sparks-.5));
          color=mix(jade,vec3(.89,1.08,1.12),clamp(aeration,0.,1.));
        #endif
        color+=.27*glints;
        color*=.92-.17*sin(8.*x+2.*v)+.09*deep;
        gl_FragColor=vec4(color,1.);
        ${Gn}
      }`}));return d.name=`Fused Shelves / falling silk`,d}function Jn(e,t,n){let r=new y,i=new l(new m(10,13).rotateX(-Math.PI/2),new w({uniforms:Kn(e),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
        #include <fog_pars_vertex>
        varying vec2 pool;
        void main(){
          pool=position.xz;
          vec4 mvPosition=modelViewMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        #include <fog_pars_fragment>
        uniform float clock;
        varying vec2 pool;
        ${Wn}
        #ifdef COASTAL_SHELVES
          ${Re}
        #endif
        void main(){
          float wash=fallNoise(pool*vec2(2.,4.)-vec2(.17,.68)*clock);
          float froth=fallNoise(pool*7.+wash*.82-clock*.8);
          float radius=length(pool*vec2(.73,1.))+.45*(wash-.5);
          float hit=1.-smoothstep(.55,1.59,radius-.57*froth);
          float ring=abs(fract(radius*.94-.71*clock+.11*froth)-.5);
          float fizz=(1.-smoothstep(.02,.11,ring))*(1.-smoothstep(1.1,3.3,radius))*wash;
          float trail=length(pool*vec2(.7,.43));
          vec3 blue=mix(vec3(.006,.14,.225),vec3(.01,.56,.72),.43*wash+.56*froth);
          float foam=clamp(hit*(.61+.45*froth)+fizz,0.,1.);
          float alpha=max(.72*(1.-smoothstep(1.,2.77,trail)),foam);
          #ifdef COASTAL_SHELVES
            // The central strike folds into two interrupted wakes. Leave
            // transparent seams in the trail so the seabed shows through.
            float outflow=smoothstep(.1,2.4,pool.y);
            float fork=abs(abs(pool.x+.34*wash)-(.42+.79*outflow));
            float stream=fallNoise(pool*vec2(4.6,2.7)+wash-vec2(0.,1.03*clock));
            float lace=smoothstep(.42,.79,.64*stream+.36*froth);
            float tails=(1.-smoothstep(.0,.54,fork))*outflow*lace;
            float breakup=smoothstep(.48,.78,froth+.19*stream);
            float edge=1.-smoothstep(1.13,3.06,trail+.44*(stream-.46));
            float bubble=1.-smoothstep(.18,.97,abs(pool.y)+.41*abs(pool.x));
            float waves=wakes(pool*vec2(.315,.245),clock,stream);
            foam=clamp(hit*(.18+.48*breakup)+.56*bubble+.3*fizz+tails+.88*waves,.0,1.);
            blue=mix(vec3(.008,.20,.27),vec3(.06,.68,.62),.44*wash+.56*froth);
            alpha=edge*clamp(.23+.28*stream+foam,.0,1.);
          #endif
          gl_FragColor=vec4(mix(blue,vec3(.94,1.16,1.21),foam),alpha);
          ${Gn}
        }`}));i.position.set(-.55,n+.025,2.98),r.add(i);let a=new s(1,0),o=new S(a,new w({fog:!0,uniforms:Kn(e),vertexShader:`
      #include <fog_pars_vertex>
      uniform float clock;
      attribute vec4 seed;
      varying float light;
      void main(){
        float phase=fract(seed.x+clock*seed.y);
        float arc=4.*phase*(1.-phase);
        float drop=step(.01,seed.z);
        vec3 p=position*mix(.91+.12*sin(6.283*phase),.21+.79*arc,drop);
        #ifdef COASTAL_SHELVES
          // A low, flat raft of bubbles and the spray rebounding above
          // it share one batch. Fine drops narrow at both ends of flight.
          p*=mix(vec3(.88,.52,.86),vec3(.97,1.4-.78*arc,.97)*min(1.,4.*arc),drop);
        #endif
        p=(instanceMatrix*vec4(p,1.)).xyz;
        p.y+=mix(.082*cos(6.283*phase),arc*seed.z,drop);
        #ifdef COASTAL_SHELVES
          p.xz+=vec2(seed.w*1.39,.7+.45*seed.x)*phase*drop;
          p.y+=.36*arc*seed.z;
        #else
          p.xz+=vec2(seed.w,1.03)*phase*drop;
        #endif
        light=.55+.31*normal.y+.17*normal.x+.19*arc;
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying float light;
      void main(){
        gl_FragColor=vec4(mix(vec3(.18,.58,.76),vec3(1.33,1.51,1.57),light),1.);
        ${Gn}
      }`}),136),c=new d(new Float32Array(544),4),u=e=>T.euclideanModulo(Math.sin(e*64.09+13)*12675,1);for(let e=0;e<136;e++){let r=e<54,i=e%3!=0,a=i?.018+.034*u(e):.19+.21*u(e),s=(u(e+4)-.5)*(r?2.5:2.09),l=new f().makeScale(a,a*(i?1.54:.78),a);l.setPosition((r?.43:-.55)+s,(r?t:n)+(i?-.13:.04),(r?-1.34:2.98)+u(e+15)*.58),o.setMatrixAt(e,l),c.setXYZW(e,u(e+6),.95+u(e+11)*.48,i?.31+u(e+7)*.79:0,s*.67)}return a.setAttribute(`seed`,c),o.computeBoundingSphere(),o.boundingSphere.radius+=2,r.add(o,Yn(e,t,n)),r.name=`Fused Shelves / plunge pool and spray`,r}function Yn(e,t,n){let r=new S(new m(1,1),new w({uniforms:Kn(e),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
      #include <fog_pars_vertex>
      uniform float clock;
      varying vec2 mistUV;
      varying float density;
      void main(){
        float key=float(gl_InstanceID);
        float age=fract(key*.618+clock*(.52+.12*cos(key*7.)));
        float size=length(modelMatrix[0].xyz);
        vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        #ifdef COASTAL_SHELVES
          // The taller strike throws a higher plume. Keep the trajectories
          // in facade space as the camera turns, facing only the soft discs.
          float energy=gl_InstanceID<10?1.43:1.21;
          float lift=age*(2.-age);
          vec3 drift=vec3(age*(.85*sin(key*2.4)+.48),
            .12+lift*(1.12+.58*cos(7.*key)),age*(.61+.42*sin(4.*key)));
          mvPosition.xyz+=mat3(modelViewMatrix)*drift*energy;
          mvPosition.xy+=size*position.xy*vec2(1.93,1.47)*energy*(.56+.73*age);
          density=.41*smoothstep(.0,.13,age)*(1.-smoothstep(.28,1.,age));
        #else
          mvPosition.xy+=size*vec2(age*.49*sin(key*21.),.27+age*.88);
          mvPosition.xy+=size*position.xy*vec2(2.13,1.27)*(.65+age*.67);
          density=.29*sin(age*3.14159);
        #endif
        mistUV=position.xy;
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float clock;
      varying vec2 mistUV;
      varying float density;
      ${Wn}
      void main(){
        float fog=1.-smoothstep(.02,.51,length(mistUV));
        float roll=fallNoise(mistUV*4.+vec2(.21,-.64)*clock);
        #ifdef COASTAL_SHELVES
          float wisps=fallNoise(mistUV*9.+roll+vec2(.13,-.87)*clock);
          fog*=1.24*smoothstep(.17,.64,.52*roll+.48*wisps);
        #endif
        gl_FragColor=vec4(.61,.87,1.,density*fog*(.55+.65*roll));
        ${Gn}
      }`}),24);for(let e=0;e<r.count;e++){let i=e<10;r.setMatrixAt(e,new f().makeTranslation((i?.3:-.55)+Math.sin(e*2.4)*(i?.85:1.35),i?t:n,(i?-.77:3.5)+.39*Math.cos(e*1.4)))}return r.computeBoundingSphere(),r.boundingSphere.radius+=5,r}var Xn=-.17,Zn=5.4,Qn=21.2,$n=me?8746876:4605268,er=me?`vec3(.80,.86,.94)`:`vec3(.54,.63,.75)`;function tr(e){let t=new De,n=152,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=e=>e[Math.floor(r()*e.length)],o=[0xe6c6a4,0xf4d6b4,0xe4c8aa,0xffdfb3,0xe6c8b1],c=[0xffebcb,0xffddb7,0xffe6c0,0xf7d4b7],l=[9209486,9800579,8287351,9733507],u=new s(1),d=new s(1,1),f=(e,n,r,i,a,o,s,c=.054,l=0)=>t.part(new te(i,a,o,1,c),e,n,r,s,l);function p(e,n,a,o,s){let c=(e,n,r,i,a,o,s)=>t.part(u.clone().scale(i,a,i*.85),e,n,r,o,s);for(let t=0;t<5;t++){let l=e+(t/4-.5)*s,u=o*(t===2?1:.28+.54*r()),d=Math.ceil(u/.155);for(let e=0;e<d;e++){let o=e/d,s=(.12+.06*r())*(1-.74*o);c(l+.064*Math.sin(8*o+t),n-u*o,a+.035*Math.sin(9*o)-.06*o,s,.19,i(e<2?[0xa8c13c,9611561]:[4744990,7046434,5469735]),e%2?.32:-.32)}for(let e=0;e<4;e++)c(l+.2*(r()-.5),n+.065+r()*.08,a-e*.14,.14,.17,i([0xa2b52c,0xd3db4a,9546534,0xcbbd27]),r()-.5)}}let m=e/5,h=j.west[1]+.22,g=m*.469,_=m*.352,v=h+g,y=v+.46;for(let e=0;e<=5;e++){let t=(e-2.5)*m,n=e===0||e===5,a=n?1.29:m-2*_,s=(h+1)/16;for(let c=0;c<16;c++){let u=-1+c*s,d=.99+.06*r()+(n?.22:0),p=u<2?6446185:i(u<5?l:o),m=a+.024*r()+.17*Math.max(0,1-c/10);if(c%4==e%3&&u>4)for(let e of[-1,1])f(t+e*m*.25,u+s*.5,0,m/2,s,d+e*.015,p,.032);else f(t,u+s*.5,0,m,s,d,p,.041)}if(f(t,h-.22,0,a+.13,.13,1.2,0xb18e78,.025),f(t,h-.075,0,a+.27,.18,1.36,0xffdbad,.032),n){f(t,h+g*.5,0,a,g,1.21,i(o)),f(t,v+.21,0,a+.12,.48,1.32,i(c));for(let e of[-1,1])f(t+e*.307,y+.19,0,.61,.5,1.2,i(o)),f(t+e*.327,y+.5,0,.65,.22,1.34,i(c));f(t+(e?.23:-.22),y+.68,-.16,.57,.24,.88,0xeac9aa)}}for(let e=-2;e<=2;e++){let n=e*m,s=m*.5,c=new b;c.moveTo(-s,0),c.lineTo(-s,g),c.lineTo(s,g),c.lineTo(s,0),c.absarc(0,0,g-.06,0,Math.PI,!1),c.closePath(),t.part(new a(c,{depth:.86,bevelEnabled:!1,curveSegments:12}),n,h,-.43,0xceaa95);for(let e=0;e<9;e++){let s=Math.PI*(e+.045)/9,c=Math.PI*(e+.955)/9,l=e===4,u=_-(l?.079:0),d=g+(l?.07:0),f=new b;f.moveTo(Math.cos(s)*u,Math.sin(s)*u);for(let[e,t]of[[s,d],[c,d],[c,u]])f.lineTo(Math.cos(e)*t,Math.sin(e)*t);f.closePath();let p=l?1.16:1+.038*r();t.part(new a(f,{depth:p,bevelThickness:.024,bevelSize:.022,bevelSegments:1}),n,h,-p*.5,l?0xffedca:i(o))}}for(let t=0;t<13;t++){let n=e/13,r=(t-6)*n;f(r,v+.11,0,n,.24,1.09,i(o),.027),f(r,v+.34,0,n,.23,1.27,i(c),.028)}f(0,y+.001,0,e-1.05,.04,.43,6657164,.01);for(let t of[-1,1])for(let n=-5;n<=5;n++){let r=(e-1.05)/11;f(n*r,y+.06,t*.39,r,.14,.37,i(c),.021)}for(let[e,t,n]of[[-6.58,2.85,.89],[-5.66,1.29,.51],[-1.52,2.02,1.22],[3.97,1.3,.68],[4.48,2.6,.73]])p(e,y+.12,.68,t,n);function x(e,t,n,a,o,s){let c=Math.ceil((o+1)/1.6),l=-1;for(let u=0;u<c;u++){let d=(o-l)/(c-u)*(u===c-1?1:.86+r()*.28),p=.99+.07*r()+.18*(1-u/c),m=l<1.5?$n:i(s?[7625834,8809331,6706021,7890539]:[0xad6245,0xcb7752,0xc57253,0xdf8d58]),h=(1-u/c)**2;f(e+(r()-.5)*.17+h*Math.sign(e)*n*.27,l+d/2,t+(r()-.5)*.19,n*p,d+.109,a*p,m,Math.min(.24,n*.26),.139*(r()-.5)),l+=d}}function S(e,n,a,o){for(let s=0;s<9;s++){let c=s*2.4,l=o*(.39+r()*.27),u=o*Math.sqrt(s/9);t.part(d.clone().scale(l,l*.79,l*.84),e+u*Math.cos(c),n+l*.42,a+u*.66*Math.sin(c),i([4089125,8034602,8892201,5799201]))}for(let c=0;c<12;c++){let c=.12*o;t.part(new s(c),e+(r()-.5)*o,n+(.52+.24*r())*o,a+.6*r()*o,i([0xf6bd36,0xe3b627,0xe2d658,0xb1c832]))}}x(1.08,-4.65,3.42,2.86,21.02,!0),x(-.75,-4.91,1.06,2.09,21.71,!0),x(-1.43,-4.48,.85,1.74,17.599999999999998,!1),x(2.83,-4.96,1.19,2.54,21.36,!0),x(3.65,-4.82,1.17,1.85,14.5,!1),x(2.91,-3.35,1.21,1.38,16.6,!0),x(-.89,-3.53,.92,.88,14.29,!0),S(-1.43,17.599999999999998,-4.45,.48),S(2.91,16.6,-3.27,.56),p(-1.46,17.59,-3.58,4.3,.61),p(2.83,16.53,-2.59,3.1,.7),x(1.14,-5.79,2.9,1.13,21.669999999999998,!0),S(2.86,21.32,-4.45,.61),S(-.65,21.7,-4.37,.45),p(-.81,21.71,-3.78,2.23,.87),p(2.9,21.36,-3.59,1.78,.69),x(.23,-.75,2.89,4.2,5.2,!0),x(-1.32,1.15,.82,1.41,5.53,!0),x(1.26,1.06,.68,1.13,5.630000000000001,!0),p(-1.38,5.53,1.92,1.72,.52),p(1.26,5.630000000000001,1.72,.89,.43),S(1.26,5.6000000000000005,1.04,.48),S(-1.41,5.5,1.31,.33),x(-2.04,.42,.94,2,3.6,!0),x(1.82,1.36,.86,1.17,2.8,!0),S(-2.04,3.55,.74,.51),p(-2.07,3.56,1.54,1.91,.55),S(1.87,2.78,1.46,.43);for(let[e,t,n,r]of[[-2.45,1.72,.8,1.4],[-1.92,2.2,.62,.88],[-2.19,3.27,.51,.24],[1.43,2.7,.77,.61],[1.24,3.37,.38,.14],[2.48,2.27,.92,1.34],[2.2,3.2,.57,.3],[1.69,4.9,.5,.15]])x(e,t,n,n*1.1,r,!0);for(let[t,n]of[[-e/2,j.west[1]],[e/2,j.east[1]]])S(t+.34,n-.02,.67,.34),S(t-.48,n-.02,.71,.27),f(t-.08,n+.08,.73,.51,.29,.42,i(o),.052,.14);let C=t.finish(`Fused Shelves / limestone arcade and spring`);return C.material.customProgramCacheKey=()=>`fused-limestone`,C.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 stoneAt;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
stoneAt=position;`),e.fragmentShader=Wn+`
varying vec3 stoneAt;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 plane = stoneAt.xy + stoneAt.z * vec2(.52,-.43);
      float grain = fallNoise(plane * vec2(7.,14.));
      float veil = fallNoise(plane * vec2(1.74,2.16));
      float tooth = smoothstep(.58,.81,grain) * smoothstep(.4,.72,veil);
      diffuseColor.rgb *= .87 + .18*veil + .12*grain - .19*tooth;
      diffuseColor.rgb *= mix(${er},vec3(1.),smoothstep(0.,10.,stoneAt.y));
    `).replace(`#include <opaque_fragment>`,`
      // Cool water bounce on the shaded channel wall and beneath the
      // masonry. Fade before reaching the open sunlit crowns.
      float reach=abs(stoneAt.x+.22)+.27*abs(stoneAt.z-1.42);
      float inlet=(1.-smoothstep(.58,4.38,reach))*(1.-smoothstep(2.,9.,stoneAt.y));
      float spring=1.-smoothstep(1.,5.,abs(stoneAt.x-.9)+.54*abs(stoneAt.z+3.));
      float blue=inlet+.40*spring;
      outgoingLight+=vec3(.024,.069,.104)*blue*(.8+.32*veil);
      #include <opaque_fragment>
    `)},C}function nr(e){let[t,n,r]=[j.west[0]*E,j.west[1],j.west[2]*E],[i,a,o]=[j.east[0]*E,j.east[1],j.east[2]*E],s=new y,c={value:0},l={group:s,tick:e=>{c.value=e}},u=(t+i)/2,d=(r+o)/2;s.name=`Fused Shelves / high falls`;let f=Math.atan2(r-o,i-t),p=Math.sin(f),m=Math.cos(f);for(let[s,c,u]of[[t,n,r],[i,a,o]]){if(D(e,s,u)!==c)return l;for(let t of[-.62,.62])for(let n of[-.56,.84])if(D(e,s+t*m+n*p,u-t*p+n*m)!==c)return l}for(let t=u-2.75;t<u+3;t+=.5)for(let n=d-5.75;n<d+4;n+=.5)if(D(e,t,n)>=0)return l;let h=new y;return h.position.set(u,0,d),h.rotation.y=f,h.scale.set(E,1,E),s.add(h),h.add(tr(Math.hypot(i-t,o-r)/E),qn(c,Qn,Zn,Xn),Jn(c,Zn,Xn)),s.traverse(e=>{e.raycast=()=>{}}),l}export{lt as a,Un as i,Wn as n,$e as o,Vn as r,nr as t};