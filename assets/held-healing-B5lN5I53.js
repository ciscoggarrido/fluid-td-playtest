//# allFunctionsCalledOnLoad
import"./surface-q3IH6K6p.js";import{A as e,Dt as t,Lt as n,Rn as r,Tt as i,U as a,Yt as o,an as s,ar as c,ft as l,in as u,j as d,jr as f,mt as p,no as m,or as h,qt as g,ro as _,ta as v,zi as y}from"./three.core-DYovrwfO.js";import{d as b}from"./goo-look-BdFvHigt.js";import{st as ee}from"./level5-works-CwL0BupW.js";import{i as x,t as S}from"./palette-C4cx_Vsy.js";import{n as te}from"./friendly-liquid-BfBWYKQO.js";import{p as ne}from"./rect-pads-zZjOm6Oz.js";import"./world-BLW_YpnW.js";import{U as re,ut as C}from"./roster-Cm5RPCFT.js";import{r as ie}from"./structure-footprints-CVQZ4O5b.js";var w=10,T=`
  float sat(float x) { return clamp(x, 0., 1.); }
  float sq(float x) { return x*x; }
  float hash(float x) {
    vec3 p = fract(vec3(x)*vec3(.1031,.1030,.0973));
    p += dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  // Linear sRGB: gun gold / HQ core and the shared blue-grey smoke.
  vec3 core(float h) { return mix(vec3(1.,.922,.624),vec3(.807,.965,1.),h); }
  vec3 body(float h) { return mix(vec3(1.,.539,.069),vec3(.0194,.584,1.),h); }
  vec3 rim(float h) { return mix(vec3(.195,.068,.0037),vec3(.004,.045,.217),h); }
  const vec3 ash = vec3(.118,.13,.152);
  // The match lifts everything by its light and its grade: tuned there, not in the lab.
  const float MATCH = .6;
`,E=T+`
  uniform vec4 sources[${w}], moments[${w}];
  uniform int pieces, stride;
  uniform bool calm;
  // Offsets and speeds use the blast diameter. Only the flash uses real
  // seconds. Debris and gas use the square root scale, extinction uses life.
  vec3 origin;
  float id, diameter, seed, age, time, life, hue, shell, siege;
  void readBlast() {
    int b = gl_InstanceID / pieces;
    id = float((gl_InstanceID - b*pieces)*stride);
    origin = sources[b].xyz;
    diameter = sources[b].w;
    age = moments[b].x;
    seed = moments[b].y;
    hue = moments[b].z;
    life = moments[b].w;
    time = age * inversesqrt(.25*diameter);
    shell = 1.-smoothstep(2.,4.,diameter);
    siege = smoothstep(4.,8.,diameter);
  }
  vec2 polar(float a) { return vec2(cos(a),sin(a)); }
  mat2 turn(float a) { float c=cos(a), s=sin(a); return mat2(c,s,-s,c); }
  vec4 view(vec3 p) { return modelViewMatrix * vec4(origin + diameter*p,1.); }
  vec3 face(vec2 offset) { return vec3(offset,0.) * mat3(modelViewMatrix); }
  void place(vec3 p) { gl_Position = projectionMatrix * view(p); }
  void hide() { gl_Position = vec4(2.,2.,2.,1.); }
`,ae=`
  // Evaluate the gradient at each sample as well. A screen-space difference
  // on the warped field would light the smoke in visible 2x2 pixel blocks.
  float field(vec3 p, out vec3 gradient) {
    vec3 i=floor(p), f=fract(p);
    vec3 rate=6.*f*(1.-f);
    f=f*f*(3.-2.*f);
    float k = dot(i,vec3(1.,37.,113.));
    vec4 lo = vec4(hash(k),hash(k+1.),hash(k+37.),hash(k+38.));
    vec4 hi = vec4(hash(k+113.),hash(k+114.),hash(k+150.),hash(k+151.));
    vec4 n = mix(lo,hi,f.z);
    vec2 rows=mix(n.xz,n.yw,f.x);
    vec4 delta=hi-lo;
    vec2 dz=mix(delta.xz,delta.yw,f.x);
    gradient=rate*vec3(mix(n.y-n.x,n.w-n.z,f.y),rows.y-rows.x,mix(dz.x,dz.y,f.y));
    return mix(rows.x,rows.y,f.y);
  }
  float noise3(vec3 p) {
    vec3 unused;
    return field(p,unused);
  }
`,oe=`
  // The first pairs are the big hot pieces. Low keeps one of each pair.
  float launch(float k) { return .031+.043*hash(seed+19.*k); }
  float span(float k) { return .51+.41*hash(seed+31.*k+8.)+.16*float(k<8.); }
  float width(float k) { return (.014+.014*hash(seed+16.*k+1.))*(k<8.?1.63:1.); }
  vec3 track(float k, float t) {
    float a = seed+k*2.4+.32*hash(k+seed);
    float distanceOut = (.428+.203*hash(seed+3.*k+6.)) * (k<8.?1.:.74);
    float u = sat(t), hop = sat((t-1.)/.26);
    // Horizontal drag, constant gravity, then 26% restitution for one hop.
    float r = .062+distanceOut*((1.-exp(-4.*u))/(1.-exp(-4.))+.061*hop);
    float high = 1.34*sq(span(k));
    float y = .09*(1.-u) + high*u*(1.-u)+(high+.09)*sq(.26)*hop*(1.-hop);
    return vec3(r*polar(a), y+width(k)*.47).xzy;
  }
`,se=E+oe+`
  varying vec3 vMetal;
  void main() {
    readBlast();
    float t = (time-launch(id))/span(id);
    if(t<0. || id>=mix(14.+6.*siege,0.,shell)) { hide(); return; }
    float shrink = 1.-smoothstep(.825+.032*hash(seed+id),.915,life);
    if(shrink<=0.) { hide(); return; }
    float k = seed + 9.*id;
    float spin = (1.-sat(t))*(8.+hash(k)*14.)+3.141593*(1.-sat((t-1.)/.26));
    vec3 scale = vec3(1.37,.78,.62+.71*hash(k+1.));
    vec3 p = position*scale;
    vec3 n = normalize(normal/scale);
    mat2 roll=turn(spin), yaw=turn(k+.46*spin);
    p.xy=roll*p.xy; p.xz=yaw*p.xz;
    n.xy=roll*n.xy; n.xz=yaw*n.xz;
    vec3 at = track(id,t);
    at.y -= width(id)*.47*(1.-shrink);
    place(at+p*width(id)*shrink);
    vec3 paint = mix(vec3(.107,.093,.089),vec3(.227,.202,.195),step(.4,hash(k+3.)));
    paint = mix(paint,vec3(.799),step(.79,hash(k+3.)));
    float light = .43+.68*max(0.,dot(n,vec3(-.54,.77,.35)));
    float heat = (1.-smoothstep(.05,.46,t))*(.48+.38*max(0.,dot(n,-normalize(at))));
    vMetal = min(vec3(.799),paint*light+body(hue)*heat);
  }
`,ce=`
  varying vec3 vMetal;
  void main() { gl_FragColor = vec4(vMetal*.6,1.); }
`,le=`
  varying vec3 vCloud, vTint;
  varying float vOpacity, vHeight;
`,ue=E+le+`
  void main() {
    readBlast();
    // Soft contact under the column, at the same ground height as the dust.
    if(id==0.) {
      vec3 floorPoint=vec3(position.x,.0,-position.y)*(.18+.21*(1.-exp(-5.*time)));
      place(floorPoint+vec3(0.,.006,0.));
      vHeight=1.;
      vOpacity=mix(.36,.18,shell)*smoothstep(.12,.37,time)*(1.-smoothstep(.46,.79,life));
      vCloud=vec3(position.xy,seed+time*.15);
      vTint=ash*.59;
      return;
    }
    float k=seed+6.*id;
    float t=time-.057-.039*hash(k+1.);
    if(t<=0. || shell>.9 || t>.91) { hide(); return; }
    vec2 d=polar(seed+id*2.4);
    float travel=1.-exp(-6.3*t);
    float r=.069+(.31+.118*hash(k))*travel;
    float w=(.044+.069*hash(k+2.))*(.58+.88*travel);
    vec2 edge=d*(r+w*.65*position.y)+vec2(-d.y,d.x)*w*1.38*position.x;
    vec3 p=vec3(edge,.034+w*position.y*.18).xzy;
    place(p);
    vHeight=p.y;
    vCloud=vec3(position.xy,fract(k*.39)*19.+t*.55);
    vOpacity=(.45+.40*hash(k+6.))*smoothstep(0.,.064,t)*(1.-smoothstep(.14,.46+.45*hash(k+4.),t));
    vTint=vec3(.59,.51,.405)+body(hue)*.15*(1.-travel);
  }
`,de=E+oe+le+`
  void main() {
    readBlast();
    float k=mod(id,8.);
    float t=(time-launch(k))/span(k);
    // Evenly seed the fast part of the arc, then drift each puff independently.
    float station=floor(id/8.)/24.;
    float u=.035+.90*station*(.36+.64*station);
    float lag=t-u;
    if(shell>.9 || lag<0. || lag>.57 || (siege<.5 && k>=6.)) { hide(); return; }
    float drift=hash(seed+id*3.);
    vec3 p=track(k,u);
    p.y+=lag*(.10+.081*drift);
    p.xz+=polar(seed+id)*lag*.059;
    // Keep the far trajectories behind the rising cap in projection.
    vec3 cap=vec3(0.,.135+.58*(1.-exp(-1.88*time)),0.);
    vec3 delta=mat3(modelViewMatrix)*(p-cap);
    float cover=smoothstep(.22,.37,length(delta.xy))+smoothstep(-.05,.08,delta.z);
    float w=(width(k)*.47+.01+lag*.091)*(.86+.51*drift);
    p+=face(w*position.xy);
    place(p);
    vCloud=vec3(position.xy,fract((seed+id)*.61)*18.+time*.91);
    vHeight=p.y;
    vOpacity=min(1.,cover)*.95*smoothstep(0.,.024,lag)*(1.-smoothstep(.12,.56,lag))*(1.-smoothstep(.48,.98,u));
    vTint=ash*(.57+.52*drift)+body(hue)*(.62*exp(-22.*lag)+.12)*exp(-2.*u);
  }
`,fe=T+ae+le+`
  void main() {
    float r=dot(vCloud.xy,vCloud.xy);
    if(r>1.) discard;
    float f=noise3(vCloud*3.)+.46*noise3(vCloud*7.);
    float a=smoothstep(.04,.84,1.-r+.69*(f-.79))*vOpacity;
    a*=smoothstep(0.,.04,vHeight)*(1.-smoothstep(.76,1.,r));
    gl_FragColor=vec4(min(vec3(.79),vTint*(.85+.22*f))*a,a); gl_FragColor.rgb *= MATCH;
  }
`,pe=`
  varying vec2 vUV;
  varying vec2 vHeat;
  varying vec4 vRoll;
  varying vec4 vState;
  varying float vHeight;
`,me=E+pe+`
  void main() {
    readBlast();
    float k = seed+id*13.;
    float t = time-.012-.037*hash(k);
    if(t<=0. || (id>=8. && (calm || shell>.9))) { hide(); return; }
    float lift = 1.-exp(-2.16*t);
    float swell = 1.-exp(-23.*t);
    float a = seed+id*2.4+.52*hash(k+1.)+lift*.62;
    float roll = 4.3*lift+hash(k+2.);
    float r, y, w, hot;
    if(calm || shell>.9) {
      r=.095*lift+.046;
      y=.074+.31*lift;
      w=.142+.099*hash(k+3.);
      hot=calm ? 0. : .94-smoothstep(.193,.53,t);
      if(calm) { w*=.73; y*=.74; }
    } else if(id<6.) {
      // Feed the underside of the cap with a ragged stem.
      float level = id/6.;
      r=.018+.024*hash(k);
      y=.065+level*(.11+(.61+.09*siege)*lift);
      w=.092+.061*hash(k+3.);
      hot=1.-smoothstep(.14,.66,t);
      hot+=siege*.67*smoothstep(.26,.39,t)*(1.-smoothstep(.39,.66,t));
    } else if(id<18.) {
      // Rolled outer lip. Particles crest, widen, then fold back under.
      r=.162+.036*sin(roll)+.049*hash(k+7.)+.054*lift;
      y=.131+(.56+.09*siege)*lift+.045*cos(roll)+.07*hash(k+6.);
      w=.094+.096*hash(k+3.);
      hot=.72+.18*hash(k+8.)-smoothstep(.08,.58+.23*hash(k+5.),t);
    } else {
      r=.08+.039*sin(roll);
      y=.18+(.63+.085*siege)*lift+.066*hash(k+6.);
      w=.146+.08*hash(k+3.);
      hot=.87+.13*hash(k+5.)-smoothstep(.19,.62+.15*hash(k+5.),t);
    }
    // Gone early enough to see the fight again: the wakes and the dust stay a little longer.
    float fade=smoothstep(.24+.13*hash(k+8.),.55+.25*hash(k+9.),life);
    float grow=calm?smoothstep(0.,.31,t):swell;
    w*=grow*(.85+.40*lift)*(1.-.35*fade)*(1.-.19*shell*lift);
    vec3 p=vec3(r*polar(a),y).xzy*grow;
    // Ease the rise as the buoyant cap cools. Spread its remnants in the wind.
    p.y*=1.-.09*siege*smoothstep(.33,.68,life);
    p.xz+=polar(seed+1.)*lift*lift*.086+polar(a)*(.18*fade+.047*lift*lift);
    float aspect = mix(1.,.79,(1.-shell)*lift);
    p+=face(position.xy*w*vec2(1.,aspect));
    place(p);
    vUV=position.xy;
    // Each vortex rotates about the tangent to the cap, carried into view space.
    vec3 tangent=mat3(modelViewMatrix)*vec3(sin(a),0.,-cos(a));
    vRoll=vec4(normalize(tangent)*sin(.5*roll),cos(.5*roll));
    vHeight=p.y;
    float opacity=calm?.31:.98;
    if(id<6. && !calm) opacity*=1.-smoothstep(.25,.68,life)*.57;
    float backlight=(1.-smoothstep(.28,.65+.12*siege,t))*(1.-shell*.56);
    vHeat=vec2(calm?0.:backlight,fade);
    vState=vec4(clamp(hot,0.,1.),hue,hash(k+4.)*32.,(1.-fade)*opacity);
  }
`,he=T+ae+pe+`
  vec3 rotateGas(vec4 q, vec3 p) {
    return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);
  }
  void main() {
    vec2 p=vUV;
    float rr=dot(p,p);
    float pixel=length(dFdx(p));
    if(rr>=1.) discard;
    vec3 local=vec3(p,sqrt(1.-rr));
    float z=local.z;
    vec3 q=rotateGas(vRoll,local)*2.08+vState.z;
    // Keep fine curls at siege scale, softening to broader shapes for shells.
    float detail=1.-smoothstep(.019,.115,pixel);
    vec3 broad, ridge, grain;
    float f=field(q,broad);
    float folds=field(q*2.15+1.24*f,ridge);
    float fine=mix(.5,field(q*4.63+.94*folds,grain),.41+.59*detail);
    float density=.49*f+.31*folds+.20*fine;
    float depth=1.-rr+1.37*(density-.675)-vHeat.y*(.8-density)*1.69;
    if(depth<=0.) discard;
    // Filter the highest frequencies out of the normal, then rotate back
    // into the light's frame. Only the tangential gradient bends the normal.
    ridge=2.15*ridge+1.24*dot(ridge,vec3(1.))*broad;
    vec3 slope=.49*broad+.27*ridge+.44*detail*grain;
    slope=rotateGas(vec4(-vRoll.xyz,vRoll.w),slope);
    vec3 n=normalize(local-.71*(slope-local*dot(local,slope)));
    float diffuse=dot(n,vec3(-.59,.67,.45));
    float lit=.54+1.20*max(diffuse,0.)+.47*(1.-z);
    float hot=vState.x;
    float hue=vState.y;
    float thick=smoothstep(0.,.29,depth)*smoothstep(0.,.22,1.-rr);
    float a=thick*vState.w*smoothstep(0.,.075,vHeight);
    float pore=1.-smoothstep(.012,.165,abs(folds+.71*(fine-.5)-.49));
    float temp=hot+.64*(z-.84)+1.08*(.5-density)+.295*pore-.117;
    temp+=.053*(1.-detail);
    float alive=smoothstep(.07,.35,hot);
    float fire=smoothstep(.44,.77,temp)*alive;
    float gold=smoothstep(.585,.952,temp);
    vec3 radiant=mix(rim(hue),body(hue)*1.19,gold);
    radiant=mix(radiant,core(hue)*3.3,smoothstep(1.04,1.33,temp));
    float within=.028+.46*max(0.,-n.y)+.18*pore;
    vec3 smoke=min(vec3(.79),ash*lit+body(hue)*vHeat.x*within);
    vec3 emission=radiant*fire;
    gl_FragColor=vec4((smoke*(1.-fire)+emission)*a,a); gl_FragColor.rgb *= MATCH;
  }
`,ge=E+`
  varying vec4 vFlash;
  varying float vHue;
  void main() {
    readBlast();
    float w=.56, y=.18, power=1.-smoothstep(.021,.078,age);
    if(calm) {
      power=.39*smoothstep(0.,.18,time)*(1.-smoothstep(.21,.76,time));
      w=.35+.15*smoothstep(0.,.55,time);
    } else if(age>.078 && siege>0.) {
      power=siege*.37*smoothstep(.29,.34,time)*(1.-smoothstep(.34,.45,time));
      w=.209;
      y=.155;
    }
    if(power<=0.) { hide(); return; }
    vec3 p=vec3(0.,y,0.)+face(position.xy*w);
    place(p);
    vFlash=vec4(position.xy,p.y,power);
    vHue=hue;
  }
`,_e=T+`
  varying vec4 vFlash;
  varying float vHue;
  uniform bool calm;
  void main() {
    float r=length(vFlash.xy);
    float a=vFlash.w*(1.-smoothstep(.39,1.,r))*smoothstep(0.,.06,vFlash.z);
    vec3 c=mix(body(vHue),core(vHue)*4.8,1.-smoothstep(.23,.77,r));
    if(calm) c=body(vHue)*(1.-smoothstep(0.,.86,r));
    gl_FragColor=vec4(a*c,a); gl_FragColor.rgb *= MATCH;
  }
`,ve=E+`
  varying vec4 vSpark;
  void main() {
    readBlast();
    float k=seed+17.*id;
    bool late=id>=78.;
    float t=time-.019-.057*hash(k)-(late?.22:0.);
    float end=.27+.54*hash(k+1.);
    if(t<0. || t>=end || id>=mix(64.+40.*siege,14.,shell)) { hide(); return; }
    vec2 d=polar(seed+id*2.4+hash(k+2.));
    float speed=(.27+.374*hash(k+5.))*(late?.65:1.);
    float rise=-.28+2.01*hash(k+4.);
    float drag=exp(-8.*t);
    vec3 head=vec3(d*(.093+speed*(1.-drag)),.115+rise*t-1.91*t*t).xzy;
    vec3 velocity=vec3(d*(8.*speed*drag),rise-3.82*t).xzy;
    if(head.y<0.) { hide(); return; }
    vec2 delta=(mat3(modelViewMatrix)*velocity).xy;
    vec2 along=delta/max(.0001,length(delta));
    float u=.5-.5*position.x;
    float w=(.004+.006*hash(k+8.))*(1.+.38*shell-.19*siege);
    float len=w*3.1+min(.23,length(delta)*(.037+.09*hash(k+3.)));
    vec2 offset=along*(w-u*len)+vec2(-along.y,along.x)*position.y*w;
    vec3 p=head+face(offset);
    place(p);
    float a=(1.-smoothstep(.57,1.,t/end))*smoothstep(0.,.024,p.y)*smoothstep(0.,.03,t);
    vSpark=vec4(u,position.y,a,hue);
  }
`,ye=T+`
  varying vec4 vSpark;
  void main() {
    float u=vSpark.x;
    float head=smoothstep(0.,.083,u);
    float a=(1.-smoothstep(.08,1.,abs(vSpark.y)+u*.51))*head*(1.-u)*vSpark.z;
    vec3 c=mix(core(vSpark.w)*2.94,body(vSpark.w)*1.64,smoothstep(0.,.54,u));
    gl_FragColor=vec4(c*a,a); gl_FragColor.rgb *= MATCH;
  }
`;function be(){let e=new g;e.name=`Film`;let t=new Float32Array(40),n=new Float32Array(40),r=[];function a(a,o,l,u,d,p=!1){let m=d===0,h=m?new i(.63):new f(2,2),g=new s;g.setAttribute(`position`,h.attributes.position),m&&g.setAttribute(`normal`,h.attributes.normal),g.setIndex(h.index),g.instanceCount=0;let _=new v({name:`Film / `+a,vertexShader:l,fragmentShader:u,blending:d,transparent:!m,premultipliedAlpha:!m,depthWrite:m,depthTest:!0,uniforms:{sources:{value:t},moments:{value:n},pieces:{value:o},stride:{value:1},calm:{value:!1}}}),y=new c(g,_);y.frustumCulled=!1,y.renderOrder=r.length,e.add(y),r.push({mesh:y,count:o,quiet:p})}return a(`Shrapnel`,20,se,ce,0),a(`Dust`,32,ue,fe,1),a(`Rolling fire and smoke`,24,me,he,1,!0),a(`Wakes`,192,de,fe,1),a(`Flash`,1,ge,_e,2,!0),a(`Sparks`,104,ve,ye,2),{root:e,show(e,i,a){let o=0;for(let r=0;r<e.length&&o<w;++r){let i=e[r],a=.9+.2*Math.min(i.size,8);if(i.age<0||i.age>=a||i.size<=0)continue;let s=4*o++;t[s]=i.x,t[s+1]=i.y,t[s+2]=i.z,t[s+3]=i.size*1.35,n[s]=i.age,n[s+1]=i.seed%1024+Math.trunc(i.seed/1024)*.61803398875%1,n[s+2]=+(i.hue===`core`),n[s+3]=i.age/a}for(let e=0;e<r.length;++e){let t=r[e],n=t.mesh,s=a===0&&t.count>1?2:1,c=t.count/s;n.visible=o>0&&(!i||t.quiet),n.geometry.instanceCount=o*c;let l=n.material.uniforms;l.pieces.value=c,l.stride.value=s,l.calm.value=i}},dispose(){for(let{mesh:e}of r)e.geometry.dispose(),e.material.dispose();e.clear()}}}var D={most:64,grid:16,lift:.22,near:1.05,flash:.22,full:5.5},xe={blast:[1,.5,.13],energy:[.5,.4,1],ember:[1,.21,.02],core:[.08,.55,1],water:[.05,.75,.8],pyro:[1,.2,.28],electro:[.45,.85,.2],cryo:[.5,.7,1]};function Se(e){let t=e.map(e=>e.power),n=Math.log(1+D.full),r=[];for(let i of e.map((e,t)=>t).filter(t=>!e[t].dry).sort((t,n)=>e[n].power-e[t].power)){let a=e[i],o=0;for(let n of r){let r=e[n],i=((a.x-r.x)**2+(a.z-r.z)**2)/(r.r*r.r);if(i>=1)continue;let s=(1-i)**2;o+=Math.log(1+t[n]*s*(.45+.55*s))}o>0&&(t[i]=Math.min(a.power,Math.max(0,Math.exp(n-o)-1))),r.push(i)}return t}var Ce=class{mesh;place=new u(new Float32Array(D.most*4),4);glow=new u(new Float32Array(D.most*3),3);steady=[];flashes=[];marked=new Map;scorch;constructor(e,n){this.scorch=n;let i=D.grid,a=new f(2,2,i,i).rotateX(-Math.PI/2),u=new s;u.setIndex(a.getIndex()),u.setAttribute(`position`,a.getAttribute(`position`));for(let e of[this.place,this.glow])e.setUsage(t);u.setAttribute(`place`,this.place),u.setAttribute(`glow`,this.glow),u.instanceCount=0;let d=new Uint16Array(e.terrain.length);for(let t=0;t<d.length;t++)d[t]=p.toHalfFloat(e.terrain[t]);let h=new l(d,e.w,e.d,y,o);h.magFilter=h.minFilter=r,h.needsUpdate=!0;let g=new v({name:`Fight light`,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,blending:5,blendEquation:100,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{ground:{value:h},goo:{value:e.goo},box:{value:new m(e.w*e.spacing,e.d*e.spacing)}},vertexShader:`
        attribute vec4 place;
        attribute vec3 glow;
        uniform sampler2D ground,goo;
        uniform vec2 box;
        varying vec3 vGlow,vOff;
${b?`        varying vec2 vUv;varying float vDry;
`:``}        void main(){
          float wide=abs(place.w);
          vec2 at=place.xz+position.xz*wide,uv=at/box;
          float deep=max(0.,texture2D(goo,uv).g);
          float y=texture2D(ground,uv).r+deep+.3*smoothstep(0.,.3,deep);
          vOff=(vec3(at.x,y,at.y)-place.xyz)*vec3(1.,.3,1.)/wide;
          vGlow=glow;
${b?`          vUv=uv;vDry=place.w<0.?1.:0.;
`:``}          vec4 seen=modelViewMatrix*vec4(at.x,y+${D.lift.toFixed(2)},at.y,1.);
          gl_Position=projectionMatrix*seen;
          vec4 nearer=projectionMatrix*vec4(seen.xyz*(1.-${D.near.toFixed(2)}/length(seen.xyz)),1.);
          gl_Position.z=nearer.z/nearer.w*gl_Position.w;
        }`,fragmentShader:`
        varying vec3 vGlow,vOff;
${b?`        uniform sampler2D goo;varying vec2 vUv;varying float vDry;
`:``}        void main(){
          float far=dot(vOff,vOff);
          if(far>=1.)discard;
          float fall=(1.-far)*(1.-far);
${b?`          // A fire that stands in the goo (hearths) lights the land round it. The goo mirrors it instead: light on navy is purple.
          if(vDry>.5)fall*=1.-smoothstep(.0,.05,texture2D(goo,vUv).g);
`:``}          gl_FragColor=vec4(1.+vGlow*fall*(.45+.55*fall),1.);
        }`});this.mesh=new c(u,g),this.mesh.name=`Fight light`,this.mesh.frustumCulled=!1,this.mesh.raycast=()=>{},this.mesh.renderOrder=-4}hearths=[];held;own={};get land(){let{ground:e,goo:t,box:n}=this.mesh.material.uniforms;return{ground:e,goo:t,box:n}}flash(e,t,n,r,i=D.flash){this.flashes.push({x:e.x,y:e.y,z:e.z,r:t,power:n,hue:r,age:0,life:i})}set(e,t,n){let{steady:r}=this;r.length=0;let i=(e,t,n,i)=>{n>.03&&r.push({x:e.x,y:e.y,z:e.z,r:t,power:n,hue:i})},a=(e,t,r,a,o,s=0)=>{let c=1-t.phase;i({x:t.x,y:t.y+.5,z:t.z},r*(1.05-.25*t.phase),a*c*c,o),s>0&&!this.marked.has(e)&&this.scorch?.(t,r*.42,s),this.marked.set(e,n)};for(let t of[...e.strikes??[],...e.pitches??[],...e.compacts??[],...e.artillery??[]]){let e=x(t.kind);if(e!==`blast`&&e!==`energy`)continue;let[n,r]=this.own[t.kind]??[1,1],o=t.kind===`siege`||t.kind===`artillerista`||t.kind===`bomber`;if(`beams`in t)for(let r of t.beams){let t=1-r.phase;i(r.from,e===`energy`?3.6:3,1.5*n*t*t,e),i(r.to,e===`energy`?4:2.4,(e===`energy`?2.1:1)*n*t*t,e)}for(let n of t.shells)i(n,o?4.5:2.6,(o?1.1:.6)*r,e);for(let r of t.impacts)a(t.kind+t.id+`:`+r.id,r,Math.max(4,r.radius*2.1),(o?5.5:3.4)*n,e,e===`blast`?o?1:.72:0)}if(t){for(let e of t.projectiles)i(e,2.6,.7,`ember`);for(let e of t.impacts)e.event!==`takeoff`&&e.event!==`landing`&&a(`goo`+e.id,e,e.size?e.size*1.6:e.event===`burst`?5.5:4,e.event===`death`?1.5:3,`ember`,e.event===`burst`||e.event===`impact`?.7:0);for(let e of t.fires??[])i({x:e.x,y:e.y+.4,z:e.z},e.r*2.1,2.2*Math.min(1,e.left*3)*(.82+.18*Math.sin(n*13+e.id)),`ember`)}if(this.marked.size>400)for(let[e,t]of this.marked)(n-t>5||n<t)&&this.marked.delete(e)}update(e,t=!1){let{flashes:n,steady:r,place:i,glow:a}=this,{most:o}=D;for(let t of n)t.age+=e;for(let e=n.length-1;e>=0;e--)n[e].age>=n[e].life&&n.splice(e,1);let s=[...this.hearths.map(e=>({...e,hue:`ember`,dry:!0})),...r,...n.map(e=>({...e,power:e.power*(1-e.age/e.life)**2}))];this.held&&s.push({...this.held,hue:`core`}),s.length>o&&(s.sort((e,t)=>t.power*t.r-e.power*e.r).length=o);let c=t?.3:1,l=Se(s);s.forEach((e,t)=>{let[n,r,o]=xe[e.hue],s=l[t]*(e.dry?1:c);i.setXYZW(t,e.x,e.y,e.z,e.dry?-e.r:e.r),a.setXYZ(t,n*s,r*s,o*s)}),this.mesh.geometry.instanceCount=s.length,s.length&&(i.needsUpdate=a.needsUpdate=!0)}get count(){return this.mesh.geometry.instanceCount}reset(){this.steady.length=this.flashes.length=0,this.marked.clear()}},we={blast:`gold`,energy:`violet`,water:`water`},O=Math.PI*2,k=[`water`,`pyro`,`electro`,`cryo`],Te=.11,A=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},Ee=class{puffs;land;light;hits=new Map;seen=new Map;due=new Map;clock=0;turn=0;share=1;air=0;units=!1;strong;constructor(e,t,n,r=!0){this.puffs=e,this.land=t,this.light=n,this.strong=r}once(e){let t=this.seen.has(e);return this.seen.set(e,this.clock),!t}every(e,t){return(this.due.get(e)??-1)>this.clock?!1:(this.due.set(e,this.clock+t),!0)}many(e){let t=Math.round(e*this.share*Math.max(.25,Math.min(1,1.3-this.air/600))+A(++this.turn)*.5);return this.air+=t,t}crawl(e,t,n){let r=A(++this.turn)*O;for(let i=0;i<this.many(n);i++){let a=r+(i+A(this.turn+i*3.1)*.7)/n*O,o=t*(.55+.6*A(this.turn+i*7.7)),s=e.x+Math.cos(a)*o,c=e.z+Math.sin(a)*o,l=this.land(e.x,e.z).top+.16,u=this.land(s,c).top+.16;Math.abs(u-l)>1.2||this.puffs.add(`arc`,{at:{x:e.x,y:l,z:e.z},speed:{x:s-e.x,y:u-l,z:c-e.z},size:1.5,life:.3+.3*A(this.turn+i),strength:1.3,hue:`violet`},i*.02)}}sparks(e,t,n,r,i){for(let a=0;a<this.many(n);a++){let n=++this.turn,a=A(n)*O,o=2.5+6*A(n*1.7);this.puffs.add(`spark`,{at:e,speed:{x:Math.cos(a)*o+(i?.x??0)*4,y:2+5.5*A(n*2.3),z:Math.sin(a)*o+(i?.z??0)*4},brake:2,fall:15,size:.15*t**.35,life:.28+.4*A(n*3.9),hue:r})}}drops(e,t,n,r,i,a){for(let o=0;o<this.many(n);o++){let n=++this.turn,o=A(n)*O,s=t*(.7+1.9*A(n*1.3)),c=r*(.55+.75*A(n*2.9)),l=1.6+4.2*A(n*5.3),u=(.17+.34*A(n*4.1)**2)*(.6+.4*t);this.puffs.add(`gloom`,{at:{x:e.x+Math.cos(o)*t*.25,y:e.y,z:e.z+Math.sin(o)*t*.25},speed:{x:Math.cos(o)*s+(a?.x??0)*l,y:c,z:Math.sin(o)*s+(a?.z??0)*l},fall:15,size:u,grown:u*.7,life:2*c/15+.1,hue:i??`gold`},A(n*6.7)*.04)}}mist(e,t,n,r){let i=this.land(e.x,e.z).top;for(let a=0;a<this.many(n);a++){let n=++this.turn,a=A(n)*O,o=t*(.5+1.1*A(n*1.9));this.puffs.add(`smoke`,{at:{x:e.x,y:Math.max(e.y,i+.3*t),z:e.z},speed:{x:Math.cos(a)*o,y:.5+.9*A(n*2.1),z:Math.sin(a)*o},brake:2.6,size:t*.5,grown:t*(1.1+.5*A(n*3.3)),life:.5+.5*A(n*4.7),strength:.42,floor:i,hue:r})}}sheets(e,t,n,r,i,a){let o=A(++this.turn)*O,s=this.many(r);for(let r=0;r<s;r++){let c=++this.turn,l=o+(r+.6*A(c))/s*O,u=.3+.5*A(c*1.7),d=n*(.65+.5*A(c*2.9));this.puffs.add(`sheet`,{at:{x:e.x+Math.cos(l)*t*.22,y:e.y-.05,z:e.z+Math.sin(l)*t*.22},speed:{x:Math.cos(l)*u*d+(a?.x??0)*d*.7,y:d,z:Math.sin(l)*u*d+(a?.z??0)*d*.7},size:t*.5,grown:t*(1.1+.5*A(c*3.7)),life:.3+.11*Math.sqrt(d)+.12*A(c*4.3),hue:i},A(c*5.9)*.05)}}wave(e,t,n,r=0){let i=this.land(e.x,e.z).top,a={x:e.x,y:i,z:e.z};this.puffs.add(`wave`,{at:a,size:t*.3,grown:t*2,life:.45+.13*t,strength:.85,hue:n},r),this.puffs.add(`web`,{at:a,size:t*1.8,grown:t*2.7,life:.8+.12*t,strength:.3+.5*this.dry(e),hue:n},r)}shine(e,t,n,r,i){this.strong&&(i===`water`||i===`pyro`||i===`electro`||i===`cryo`)&&this.light?.({...e,y:e.y+.4},t,n*this.dry(e),i,r)}dry(e){return(this.land(e.x,e.z).pool??0)>.03?.3:1}splash(e,t,n){if(this.drops(e,1.3*t,16+9*t,4.5+2.4*t,n),this.mist(e,1.3*t,(4+1.5*t)*(this.strong?.4:1),n),!this.strong){this.puffs.add(`flash`,{at:{...e,y:e.y+.2},size:t*.9,grown:t*1.6,life:.16,strength:.8,hue:n});return}let r=t>2;if(this.sheets(e,1.5*t,1.6+1.5*t,r?10:4,n),r){for(let r=0;r<this.many(3);r++)this.puffs.add(`sheet`,{at:e,speed:{x:A(++this.turn)-.5,y:2.3*t+A(this.turn)*t,z:A(this.turn*1.9)-.5},size:.5*t,grown:.9*t,life:.75,hue:n},.08+.05*r);for(let r=0;r<this.many(12);r++){let i=r/12*O,a=t*(2+A(++this.turn));this.puffs.add(`smoke`,{at:{x:e.x,y:this.land(e.x,e.z).top+.35,z:e.z},speed:{x:Math.cos(i)*a,y:.4,z:Math.sin(i)*a},brake:2.8,size:.5*t,grown:1.2*t,life:.7+.4*A(this.turn),strength:.5,floor:this.land(e.x,e.z).top,hue:n},.03)}this.wave(e,1.1*t,n,.16)}this.wave(e,(r?1.9:1.5)*t,n),this.puffs.add(`flash`,{at:{...e,y:e.y+.3},size:t*1.2,grown:t*2.1,life:.15,strength:1.1,hue:n}),this.shine(e,3+2.6*t,1.1+.45*t,.35+.1*t,n)}lands(e,t,n,r){this.sheets(t,1.7*n,3.3*n,2.4*n,r),this.every(`wash`+e,.42)&&this.wave(t,2.6*n,r),this.every(`lit`+e,.15)&&this.shine(t,6.5*n,.95,.45,r)}streams(e,t){if(!t&&this.strong)for(let t of e){if(!this.every(`stream`+t.source,.035))continue;let e=k[t.liquid],n=t.impactScale,r=t.curve.v0,i=t.curve.v2,a=Math.hypot(i.x-r.x,i.z-r.z),o=Math.max(6,a*1.1);for(let r=0;r<this.many(2);r++){let r=++this.turn,i=Math.sqrt(.03+.9*A(r)),a=t.curve.getPoint(i),s=t.curve.getTangent(i);this.puffs.add(`smoke`,{at:{x:a.x,y:a.y-.1*i,z:a.z},speed:{x:s.x*o*.55,y:s.y*o*.55+.2,z:s.z*o*.55},brake:2.2,fall:1.6,size:n*(.3+.35*i),grown:n*(.7+.8*i),life:.25+.2*A(r*2.3),strength:.14+.16*i,hue:e})}for(let r=0;r<this.many(2);r++){let r=++this.turn,i=.05+.8*A(r*1.3),a=t.curve.getPoint(i),s=t.curve.getTangent(i),c=A(r*2.9)*O,l=n*(.12+.2*i);this.puffs.add(`spark`,{at:{x:a.x+Math.cos(c)*l,y:a.y+Math.sin(c)*l,z:a.z},speed:{x:s.x*o*1.2,y:s.y*o*1.2,z:s.z*o*1.2},fall:4,size:.09*n,life:.22+.14*A(r*3.1),hue:e})}if(t.source%8&&this.every(`land`+t.source,.16)&&this.lands(`p`+t.source,{x:i.x,y:i.y+.25,z:i.z},.7*n,e),t.age>.1&&this.every(`shine`+t.source,.12))for(let r of[.3,.65]){let i=t.curve.getPoint(r);this.shine({x:i.x,y:this.land(i.x,i.z).top,z:i.z},3.6*n,.7,.3,e)}}}update(e,t,n,r,i){if(this.clock+=e,this.air*=Math.exp(-1.6*e),this.share=i?.45:1,r)this.note(n);else{for(let e of n?.enemies??[]){if(e.hitTime===void 0)continue;let n=this.hits.get(e.id);if(n?.stamp===e.hitTime||n&&this.clock-n.shown<Te||(this.hits.set(e.id,{stamp:e.hitTime,shown:this.clock}),!n&&e.hitTime<=0))continue;let r=this.units&&e.hitSource===`barracks`?`blast`:x(e.hitSource??``,e.hitMode)??`blast`,i=e.size??1,a,o=1/0,s=t=>{let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);i<o&&i>.1&&(o=i,a={x:n/i,z:r/i})};if(this.units){for(let n of t.support??[])if(n.kind===e.hitSource)for(let e of n.units)s(e)}if(!a)for(let n of t.nodes)n.kind===e.hitSource&&s(n);let c={x:e.x-(a?.x??0)*.45*i,y:e.y+.75*i,z:e.z-(a?.z??0)*.45*i};if(this.drops(c,.9*i,9,5.4,void 0,a),r===`water`){let t=k[e.hitLiquid??0];this.drops(c,1.5*i,16,6.5,t,a),this.mist(c,2.2*i,this.strong?1.2:3.4,t),this.strong&&(this.sheets(c,1.3*i,2.5*i,4,t,a),this.shine(c,5*i,.8,.3,t),this.every(`wash`+e.id,.4)&&this.wave(e,1.7*i,t))}else this.sparks(c,i,r===`energy`?12:8,we[r],a&&{x:-a.x,z:-a.z}),this.puffs.add(`flash`,{at:c,size:1.5*i,grown:2.3*i,life:.11,strength:r===`energy`?.4:.7,hue:we[r]}),r===`energy`&&(this.crawl(e,3.6*i,5),this.light?.(c,6*i,1.1,`energy`,.22))}for(let e of n?.impacts??[])e.event===`death`&&this.once(`death`+e.id)&&e.phase<.3&&this.death(e,e.size??1);for(let e of t.compacts??[]){let t=x(e.kind);if(t===`water`)for(let t of e.impacts)this.once(e.kind+e.id+`:`+t.id)&&this.splash(t,Math.min(2,.5+t.radius*.35),k[e.liquid??0]);else if(t===`energy`)for(let t of e.beams)this.every(`beam`+e.id+`:`+(e.kind===`laser`?``:t.id),e.kind===`laser`?.07:9)&&(this.sparks(t.to,1.4,e.kind===`laser`?4:10,`violet`),(e.kind!==`laser`||A(++this.turn)<.4)&&this.crawl(t.to,4,e.kind===`laser`?2:5))}for(let e of t.mortars??[])for(let t of e.impacts)this.once(`mortar`+e.id+`:`+t.id)&&this.splash(t,3,k[t.liquid]);for(let e of t.jets??[])if(this.every(`jet`+e.from,.09)){let t={x:e.x,y:this.land(e.x,e.z).top+.25,z:e.z},n=k[e.liquid??0];this.drops(t,2,9,6.5,n),this.mist(t,2.4,this.strong?.5:1.6,n),this.strong&&this.lands(``+e.from,t,1,n)}if(this.strong){for(let e of t.support??[])for(let t of e.units)if(t.raining&&this.every(`rain`+e.id,.06))for(let e=0;e<this.many(3);e++){let e=++this.turn,n=A(e)*O,r=C.hurricane.radius*2*Math.sqrt(A(e*1.7)),i={x:t.x+Math.cos(n)*r,y:0,z:t.z+Math.sin(n)*r};i.y=this.land(i.x,i.z).top+.05,this.drops(i,.5,3,3.2,`water`),this.wave(i,.7+.5*A(e*2.3),`water`),A(e*4.7)<.12&&this.shine(i,4,.9,.4,`water`)}}for(let e of t.nodes)e.health>0&&e.health<.6&&(e.progress??1)>=1&&this.wound(e);if(this.hits.size>300)for(let[e,t]of this.hits)this.clock-t.shown>8&&this.hits.delete(e);for(let e of[this.seen,this.due])if(e.size>300)for(let[t,n]of e)this.clock-n>12&&e.delete(t)}}note(e){for(let t of e?.enemies??[])t.hitTime!==void 0&&this.hits.set(t.id,{stamp:t.hitTime,shown:this.clock});for(let t of e?.impacts??[])this.once(`death`+t.id)}death(e,t){let n=e.kind===`kilnback`||t>=1.8,r=t*(n?1.7:1),i=this.land(e.x,e.z).top;for(let t=0;t<(n?3:1);t++){let n=t*2.1,a={x:e.x+(t?Math.cos(n)*r*.7:0),y:e.y+.5*r,z:e.z+(t?Math.sin(n)*r*.7:0)};this.drops(a,1.9*r,34,8.5+1.8*r),this.sparks(a,2*r,20,`ember`),this.puffs.add(`flash`,{at:a,size:3.4*r,grown:5.6*r,life:.16,strength:.75,hue:`ember`},t*.16);for(let e=0;e<this.many(9);e++){let n=++this.turn,o=A(n)*O,s=r*(.8+1.2*A(n*1.7));this.puffs.add(`smoke`,{at:a,speed:{x:Math.cos(o)*s,y:r*(.9+1.5*A(n*2.3)),z:Math.sin(o)*s},brake:1.7,size:r*.9,grown:r*(2.1+.9*A(n*3.1)),life:.7+.6*A(n*4.3),heat:1,strength:.75,floor:i,hue:`ember`},t*.16+e*.012)}}for(let t=0;t<this.many(12*Math.min(2,r));t++){let n=++this.turn,a=t/12*O,o=r*(4.4+1.6*A(n));this.puffs.add(`dust`,{at:{x:e.x,y:i+.2*r,z:e.z},speed:{x:Math.cos(a)*o,y:.3,z:Math.sin(a)*o},brake:3.6,size:.6*r,grown:1.6*r,life:.55+.3*A(n*2.3),strength:.45,floor:i})}this.light?.({...e,y:e.y+.6*r},6+3.5*r,2,`ember`,.4)}wound(e){let t=e.health<.3,n=ie(e.kind),r=`hurt`+e.id,i=this.land(e.x,e.z).top,a=Math.min(4.2,1.6+1.2*Math.max(n.x,n.z));if(this.every(r,t?.11:.3)){let r=++this.turn,o={x:e.x+(A(e.id)-.5)*n.x,y:i+a*.85,z:e.z+(.15+.4*A(e.id*3.7))*n.z};this.puffs.add(`smoke`,{at:{x:o.x+(A(r)-.5)*.4,y:o.y,z:o.z+(A(r*1.9)-.5)*.4},speed:{x:.5+.3*A(r*2.7),y:t?2.3:1.6,z:-.25},brake:.35,size:t?.75:.55,grown:t?3:1.7,life:t?2:1.6,heat:t?1:.1,strength:t?.8:.5})}if(t&&this.every(r+`spark`,.55+.9*A(this.turn+e.id))){let t=A(++this.turn)*O,r={x:e.x+Math.cos(t)*n.x*.8,y:i+a*(.35+.4*A(this.turn*1.3)),z:e.z+Math.sin(t)*n.z*.8};this.sparks(r,1,9,`gold`),this.puffs.add(`flash`,{at:r,size:1.8,grown:3,life:.14,hue:`violet`});for(let e=0;e<this.many(2);e++){let t=A(++this.turn)*O;this.puffs.add(`arc`,{at:r,speed:{x:Math.cos(t)*2.1,y:1.6*A(this.turn*2.1)-.6,z:Math.sin(t)*2.1},size:1.2,life:.26,strength:1.4,hue:`violet`},e*.05)}this.light?.(r,3.6,1.2,`energy`,.16)}}reset(){this.hits.clear(),this.seen.clear(),this.due.clear(),this.air=0}},De=150,Oe=`
  attribute vec4 gun, hit, look;
  attribute vec3 ink;
  uniform float clock;
  varying vec2 at;
  varying vec4 run;
  varying vec3 body;
  void main(){
    float t = clock - gun.w, far = length(hit.xyz - gun.xyz), gone = hit.w * t, linger = look.y, tail = max(0., gone - hit.w * linger);
    if (t < 0. || tail >= far || far < .01) { gl_Position = vec4(0., 0., 2., 1.); return; }
    float head = min(far, gone), wide = look.x * .5, along = mix(tail, head + wide * (gone < far ? 1. : .3), position.x);
    vec3 way = (hit.xyz - gun.xyz) / far;
    vec4 eye = modelViewMatrix * vec4(gun.xyz + way * along, 1.);
    // Its band faces the camera. Seen from behind the gun it keeps a little length.
    vec2 dir = (modelViewMatrix * vec4(way, 0.)).xy;
    dir = length(dir) > .001 ? normalize(dir) : vec2(0., 1.);
    // From far off a round is never thinner than the eye can follow.
    wide *= max(1., -eye.z * .0085);
    eye.xy += vec2(-dir.y, dir.x) * position.y * wide;
    at = vec2((gone - along) / hit.w, position.y);
    run = vec4(linger, look.z, (along - head) / wide, gone < far ? 1. : 0.);
    body = ink;
    gl_Position = projectionMatrix * eye;
  }`,ke=`
  varying vec2 at;
  varying vec4 run;
  varying vec3 body;
  void main(){
    float d = abs(at.y), old = clamp(at.x / run.x, 0., 1.), burn = pow(1. - old, 1.5);
    // The line is thinnest where it is oldest.
    float line = smoothstep(.36 * (.45 + .55 * burn), 0., d), glow = exp(-d * d * 5.) * (1. - smoothstep(.75, 1., d));
    float tip = run.w * exp(-(d * d * 3.2 + pow(run.z + .35, 2.) * (run.z > -.35 ? 2.2 : .5)));
    vec3 light = body * (1.3 * glow * burn * burn + 3.2 * line * burn) + mix(body, vec3(1.), .72) * (3.4 * line * pow(burn, 4.) + 4.2 * tip * tip);
    // Its core covers a little, so it stays a colour on bright grass and doesn't turn white.
    float cover = clamp(.62 * line * burn + .5 * tip, 0., .8);
    gl_FragColor = vec4(light, cover) * run.y;
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,Ae=new a,je=class{mesh;rows=[[`gun`,4],[`hit`,4],[`look`,4],[`ink`,3]].map(([e,t])=>({name:e,wide:t,at:new u(new Float32Array(360*t),t)}));fired=new Map;next=0;clock=1;until=0;calm=!1;constructor(){let e=new s;e.setAttribute(`position`,new n([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let{name:n,at:r}of this.rows)r.setUsage(t),e.setAttribute(n,r);e.instanceCount=0,this.mesh=new c(e,new v({name:`Tracers`,vertexShader:Oe,fragmentShader:ke,uniforms:{clock:{value:0}},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201})),this.mesh.name=`Tracers`,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.raycast=()=>{},this.mesh.renderOrder=52}fire({from:e,to:t,family:n=`blast`,color:r,speed:i=De,size:a=.5,linger:o=.24,strength:s=1,age:c=0},l){if(l!==void 0){if(this.fired.has(l))return;this.fired.set(l,this.clock)}this.calm&&(o=Math.min(o,.05),s*=.7);let u=this.next,d=this.clock-c,[f,p,m,h]=this.rows,g=Ae.set(r??S[n].body);this.next=(u+1)%360,f.at.setXYZW(u,e.x,e.y,e.z,d),p.at.setXYZW(u,t.x,t.y,t.z,i),m.at.setXYZW(u,a,o,s,0),h.at.setXYZ(u,g.r,g.g,g.b);for(let{at:e,wide:t}of this.rows)e.addUpdateRange(u*t,t),e.needsUpdate=!0;let _=this.mesh.geometry;_.instanceCount=Math.max(_.instanceCount,u+1),this.until=Math.max(this.until,d+Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)/i+o)}update(e){if(this.clock+=e,this.mesh.material.uniforms.clock.value=this.clock,this.mesh.visible=this.clock<this.until,this.mesh.visible||(this.next=this.mesh.geometry.instanceCount=0),this.fired.size>400)for(let[e,t]of this.fired)this.clock-t>1&&this.fired.delete(e)}reset(){this.fired.clear(),this.next=this.until=this.mesh.geometry.instanceCount=0,this.mesh.visible=!1}},j=Math.PI*2,M=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},N=(e,t,n)=>{let r=Math.hypot(e,t,n)||1;return{x:e/r,y:t/r,z:n/r}};function Me(e){let t=Math.hypot(e.x,e.z)<.05?{x:1,y:0,z:0}:N(-e.z,0,e.x);return[t,{x:t.y*e.z-t.z*e.y,y:t.z*e.x-t.x*e.z,z:t.x*e.y-t.y*e.x}]}var Ne=class{share=1;puffs;top;turn=0;constructor(e,t){this.puffs=e,this.top=t}many(e){return Math.round(e*this.share+M(++this.turn)*.5)}gather(e,t,n,r){this.puffs.add(`flash`,{at:e,size:n*(.7+1.5*t*t),life:.15,strength:.5+.8*t,hue:r});for(let i=0;i<this.many(1+2.6*t);i++){let i=M(++this.turn)*j,a=M(this.turn*1.7)*1.4-.5,o=n*(1+.7*M(this.turn*2.3)),s=N(Math.cos(i),a,Math.sin(i)),c=.2+.08*M(this.turn*3.1);this.puffs.add(`spark`,{at:{x:e.x+s.x*o,y:e.y+s.y*o,z:e.z+s.z*o},speed:{x:-s.x*o/c,y:-s.y*o/c,z:-s.z*o/c},size:.06*n+.06,life:c,strength:.7+.7*t,hue:r})}}ring(e,t,n,r=`gold`,i=.9,a=0){let o=N(t.x-e.x,t.y-e.y,t.z-e.z),[s,c]=Me(o),l=Math.max(8,this.many(18));for(let t=0;t<l;t++){let u=t/l*j,d=Math.cos(u),f=Math.sin(u),p={x:s.x*d+c.x*f,y:s.y*d+c.y*f,z:s.z*d+c.z*f},m=n*5.2;this.puffs.add(`smoke`,{at:{x:e.x+p.x*n*.22,y:e.y+p.y*n*.22,z:e.z+p.z*n*.22},speed:{x:p.x*m+o.x*n*3.2,y:p.y*m+o.y*n*3.2,z:p.z*m+o.z*n*3.2},brake:5,size:n*.3,grown:n*(.62+.16*M(++this.turn)),life:.55+.2*M(this.turn*1.9),heat:i,strength:.6,hue:r},a)}}shock(e,t,n=0){let r=this.top(e.x,e.z);for(let i=0,a=this.many(16+3*t);i<a;i++){let o=(i+.6*M(++this.turn))/a*j,s=t*(3.2+.9*M(this.turn*1.7)),c=Math.cos(o),l=Math.sin(o);this.puffs.add(`dust`,{at:{x:e.x+c*t*.3,y:r+.16*t,z:e.z+l*t*.3},speed:{x:c*s,y:.35*t,z:l*s},brake:3.2,size:t*.3,grown:t*(.75+.3*M(this.turn*2.3)),life:.6+.45*M(this.turn*3.7),strength:.6,floor:r},n)}for(let i=0;i<this.many(5+2*t);i++){let i=M(++this.turn)*j,a=5+5*M(this.turn*1.3),o=t*(1+1.6*M(this.turn*2.9));this.puffs.add(`spark`,{at:{x:e.x,y:r+.3,z:e.z},speed:{x:Math.cos(i)*o,y:a,z:Math.sin(i)*o},brake:.6,fall:16,size:.13,life:a/9,strength:1},n)}}tear(e,t,n,r=.12){let i=t.x-e.x,a=t.z-e.z,o=Math.hypot(i,a)||1,s=this.many(Math.min(26,o*1.5));for(let c=0;c<s;c++){let l=(c+.5)/s,u=c%2?1:-1,d=e.x+i*l,f=e.z+a*l,p=this.top(d,f),m=e.y+(t.y-e.y)*l-p;if(m<-.5||m>4)continue;let h=u*n*(2+1.6*M(++this.turn));this.puffs.add(`dust`,{at:{x:d-a/o*u*.15,y:p+.12*n,z:f+i/o*u*.15},speed:{x:-a/o*h+i/o*1.6,y:.5*n,z:i/o*h+a/o*1.6},brake:3.6,size:n*.4,grown:n*(1.05+.5*M(this.turn*1.9)),life:.5+.4*M(this.turn*2.7),strength:.55,floor:p},l*r)}}vent(e,t,n,r,i=0){let a=N(t.x,t.y,t.z);for(let t=0,o=this.many(9*r+3);t<o;t++){let s=t/o,c=n*(7-4*s)*(.8+.4*M(++this.turn)),l=(M(this.turn*1.9)-.5)*n;this.puffs.add(`smoke`,{at:e,speed:{x:a.x*c+l*a.z,y:a.y*c+.5,z:a.z*c-l*a.x},brake:4,size:n*.22,grown:n*(.75+.3*M(this.turn*2.3)),life:.45+.35*M(this.turn*3.3),strength:.5*(1-.6*s),hue:`cryo`},i+s*r)}}},Pe={small:[`bolts`,`beams`,`sparks`],crawler:[`cross`,`link`,`stings`],marine:[`last`,`grenade`,`bounce`],tank:[`cannon`,`slug`,`lob`],big:[`twin`,`lance`,`comet`],salvo:[`over`,`fan`,`straight`]},P={small:`sparks`,crawler:`cross`,marine:`last`,tank:`cannon`,big:`twin`,salvo:`fan`};function Fe(e){let t={...P},n=e.split(`,`);for(let[e,r]of Object.entries(Pe)){let i=r.find(e=>n.includes(e));i&&(t[e]=i)}return t}var F=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},I=4e3,Ie={water:`water`,pyro:`pyro`,cryo:`cryo`,electro:`electro`};function L(e){let t=e.tankPick??`energy`;return{hue:t===`energy`?`violet`:Ie[t],wet:t===`water`||t===`pyro`||t===`cryo`,quick:t===`water`||t===`pyro`,glow:t===`energy`?`energy`:Ie[t],color:t===`energy`?S.energy.body:t===`water`?S.water.body:ee[te[t]][t===`pyro`?`body`:`glow`]}}var Le=class{ways;to;later=[];flying=[];tips=new Map;packs=new Map;closed=new Map;clock=0;turn=0;share=1;calm=!1;held;constructor(e,t={...P}){this.to={...e,heavy:new Ne(e.puffs,e.top)},this.ways=t}fire(e,t){if(t.kind===`sword`||t.kind===`beam`||t.kind===`repair`)return this.held?.fire(e,t,this.calm)??!1;if(this.calm)return!1;if(e.kind===`mech`?this.learn(e,t,e.yaw):e.kind===`bigtank`&&this.learn(e,t,e.aimYaw??e.yaw),t.kind===`laser`&&e.kind===`crawler`)this.pack(e,t);else if(t.kind===`laser`&&!t.ray){let n=e.member===void 0?(t.index??0)*.04:0,r=e.kind===`spider`?1.25:1;n?this.after(n,()=>this.small(t,r)):this.small(t,r)}else if(t.kind!==`salvo`)return!1;else if(e.kind===`marine`)this.rifle(t,e);else if(e.kind===`tank`)this.tank(t);else if(e.kind===`bigtank`)this.big(t,e);else if(e.kind===`mech`)this.salvo(t);else return!1;return!0}puff(e,t,n=0){this.to.puffs.add(e,t,n)}after(e,t){this.later.push({at:this.clock+e,do:t})}many(e){return Math.round(e*this.share+F(++this.turn)*.5)}way({from:e,to:t}){let n=t.x-e.x,r=t.y-e.y,i=t.z-e.z,a=Math.hypot(n,r,i)||1,o=Math.hypot(n,i)||1;return{x:n/a,y:r/a,z:i/a,far:a,side:{x:-i/o,z:n/o}}}cone(e,t,n,r,i,a,o,s,c=.22){for(let l=0;l<this.many(r);l++){let r=++this.turn,l=a*(.45+.75*F(r)),u=(F(r*1.7)-.5)*o*a;this.puff(`spark`,{at:e,speed:{x:t*l-n*u,y:a*(.05+.3*F(r*2.3)),z:n*l+t*u},brake:3,fall:9,size:s,life:c*(.7+.8*F(r*3.1)),hue:i})}}dust(e,t,n){let r=this.to.top(e.x,e.z);if(!(e.y-r>t*2.4+1))for(let i=0;i<this.many(n);i++){let a=++this.turn,o=i/n*Math.PI*2+F(a),s=t*(1.4+1.3*F(a*1.9));this.puff(`dust`,{at:{x:e.x,y:r+.12*t,z:e.z},speed:{x:Math.cos(o)*s,y:.25*t,z:Math.sin(o)*s},brake:3.4,size:t*.3,grown:t*.8,life:.4+.35*F(a*2.7),strength:.42,floor:r})}}small(e,t){let{from:n,to:r}=e,i=this.way(e),{rounds:a,light:o,strikes:s}=this.to;this.puff(`flash`,{at:n,size:.6*t,grown:1.05*t,life:.08,strength:.6,hue:`violet`});let c=()=>{this.puff(`flash`,{at:r,size:.6*t,grown:1.1*t,life:.1,strength:.4,hue:`violet`}),this.cone(r,-i.x,-i.z,3*t,`violet`,7,1.4,.1)};if(this.ways.small===`bolts`)a.fire({from:n,to:r,family:`energy`,speed:78,size:.36*t,linger:.05}),this.after(i.far/78,c),t>1&&o?.flash(n,2.2,.7,`energy`,.1);else if(this.ways.small===`beams`)a.fire({from:n,to:r,family:`energy`,speed:I,size:.46*t,linger:.2}),o?.flash(r,2.6*t,.8,`energy`,.16),c();else{let e={x:r.x-n.x,y:r.y-n.y,z:r.z-n.z};this.puff(`arc`,{at:n,speed:e,size:.8*t,life:.16,strength:.75,hue:`violet`}),this.puff(`arc`,{at:n,speed:e,size:.45*t,life:.1,strength:.6,hue:`violet`},.02),s.crawl(r,1.5*t,1),o?.flash(r,2.6*t,.8,`energy`,.16),c()}}pack(e,t){let n=t.index??0,r=e.member!==void 0;if(this.ways.crawler===`stings`){this.after(n*.045,()=>{let e=this.way(t),r=(n%2?1:-1)*(.5+.3*n);this.puff(`flash`,{at:t.from,size:.7,grown:1.2,life:.09,strength:.8,hue:`violet`}),this.fly(t.from,t.to,.8+n%3*.3,.24,.42,`violet`,.5,t=>{this.puff(`flash`,{at:t,size:1,grown:1.8,life:.12,strength:.8,hue:`violet`}),this.cone(t,-e.x,-e.z,5,`violet`,8,1.6,.11)},{x:e.side.x*r,z:e.side.z*r})});return}let i=e.id,a=this.packs.get(i);if(a){a.push(t);return}let o=[t];this.packs.set(i,o),this.after(0,()=>{this.packs.delete(i),this.ways.crawler===`link`&&!r?this.linked(o):this.crossed(o)})}crossed(e){let t=e[0].to;e.forEach((n,r)=>this.after(r*.05,()=>{let i=this.way(n),a=r===e.length-1;this.puff(`flash`,{at:n.from,size:.8,grown:1.4,life:.09,strength:.8,hue:`violet`}),this.to.rounds.fire({from:n.from,to:t,family:`energy`,speed:70,size:.5,linger:.1}),this.after(i.far/70,()=>{a&&e.length>1?this.burst(t,1):(this.puff(`flash`,{at:t,size:.8,grown:1.4,life:.1,strength:.6,hue:`violet`}),this.cone(t,-i.x,-i.z,3,`violet`,7,1.4,.1))})}))}linked(e){let t=e[0].to,n=[...e].sort((e,n)=>Math.hypot(n.from.x-t.x,n.from.z-t.z)-Math.hypot(e.from.x-t.x,e.from.z-t.z)),r=n.at(-1),i=this.way(r);for(let e=0;e+1<n.length;e++){let t=n[e].from,r=n[e+1].from;this.puff(`arc`,{at:t,speed:{x:r.x-t.x,y:r.y-t.y,z:r.z-t.z},size:.9,life:.2,strength:1.5,hue:`violet`},e*.025),this.puff(`flash`,{at:t,size:.6,grown:.9,life:.1,strength:.7,hue:`violet`},e*.025)}this.after((n.length-1)*.025+.01,()=>{this.puff(`flash`,{at:r.from,size:1.3,grown:2.2,life:.1,strength:1,hue:`violet`}),this.to.rounds.fire({from:r.from,to:t,family:`energy`,speed:85,size:.5+.13*n.length,linger:.14}),this.after(i.far/85,()=>this.burst(t,.55+.15*n.length))})}burst(e,t){this.puff(`flash`,{at:e,size:1.5*t,grown:2.8*t,life:.13,strength:.9,hue:`violet`}),this.to.strikes.sparks(e,1,7*t,`violet`),this.to.strikes.crawl(e,1.7*t,3),this.to.light?.flash(e,3*t,.9,`energy`,.16)}rifle(e,t){let{from:n,to:r}=e,i=this.way(e),{blasts:a,light:o,heavy:s}=this.to,c=this.ways.marine,l=(t.cooldown??0)>1.4*re.spacing&&this.clock>(this.closed.get(t.id)??0);l&&(this.closed.size>200&&this.closed.clear(),this.closed.set(t.id,this.clock+.5*re.recovery)),c!==`bounce`&&this.puff(`spark`,{at:{x:n.x-i.x*.7,y:n.y,z:n.z-i.z*.7},speed:{x:i.side.x*2.6,y:3.2+F(++this.turn),z:i.side.z*2.6},fall:13,size:.09,life:.5,strength:.9}),l&&c===`last`?(a.muzzle(n,r,.95,e.id*3.1),this.to.rounds.fire({from:n,to:r,speed:130,size:1.15,linger:.3}),this.after(i.far/130,()=>{a.add(`marine${e.id}`,r,1.7),this.cone(r,-i.x,-i.z,9,`gold`,10,1.6,.12,.3),s.shock(r,.7),o?.flash({...r,y:r.y+.4},3.4,1.5,`blast`)})):(l&&c===`grenade`&&(this.puff(`smoke`,{at:n,speed:{x:i.x*2,y:1,z:i.z*2},brake:3,size:.3,grown:1.1,life:.5,heat:.6,strength:.6}),this.fly(n,r,1.6+.09*i.far,.42,.5,`gold`,.55,t=>{a.add(`marine${e.id}`,t,2),o?.flash({...t,y:t.y+.4},4,1.8,`blast`),s.shock(t,.9)})),this.to.rounds.fire({from:n,to:r,size:.45}),this.puff(`flash`,{at:n,size:1.1,grown:1.8,life:.08}),this.cone(n,i.x,i.z,4,`gold`,10,.5,.1,.14),o?.flash(n,2,.7,`blast`,.09),this.after(i.far/150,()=>{if(this.cone(r,-i.x,-i.z,4,`gold`,7,1.5,.1),this.puff(`flash`,{at:r,size:.7,grown:1.2,life:.08,strength:.6}),this.dust(r,.5,3),c!==`bounce`)return;let e=Math.atan2(i.z,i.x)+(F(++this.turn)-.5)*2.4,t=3.5+2.5*F(this.turn*1.7);this.to.rounds.fire({from:r,to:{x:r.x+Math.cos(e)*t,y:r.y+1.5+2.5*F(this.turn*2.3),z:r.z+Math.sin(e)*t},speed:70,size:.32,linger:.2}),this.cone(r,Math.cos(e),Math.sin(e),5,`gold`,9,.8,.11,.25)}))}tank(e){let{from:t,to:n}=e,r=this.way(e),{blasts:i,rounds:a,light:o}=this.to,s=e.id*7.3;if(this.ways.tank===`cannon`)i.muzzle(t,n,1.7,s),a.fire({from:t,to:n,speed:120,size:1.25,linger:.16}),this.after(r.far/120,()=>{i.add(`tank${e.id}`,n,2.1),o?.flash({...n,y:n.y+.4},4.6,2.2,`blast`)});else if(this.ways.tank===`slug`){i.onMuzzle?.(t,1.2),this.puff(`flash`,{at:t,size:1.5,grown:2.6,life:.1,strength:1.2});for(let e of[-1,1])for(let n=0;n<this.many(3);n++){let n=3+4*F(++this.turn);this.puff(`smoke`,{at:t,speed:{x:e*r.side.x*n-r.x,y:.5,z:e*r.side.z*n-r.z},brake:4.4,size:.3,grown:.9+.4*F(this.turn*1.7),life:.35+.25*F(this.turn*2.9),heat:1.1,strength:.6})}a.fire({from:t,to:n,speed:I,size:.95,linger:.34}),this.cone(n,-r.x,-r.z,12,`gold`,11,1.1,.13,.3),this.puff(`flash`,{at:n,size:1.3,grown:2.4,life:.11}),this.dust(n,1.3,7),o?.flash(n,3.4,1.6,`blast`,.16)}else i.muzzle(t,n,1.5,s),this.fly(t,n,2.4+.06*r.far,.3,1,`gold`,.5,t=>{i.add(`tank${e.id}`,t,2.9),o?.flash({...t,y:t.y+.4},5.6,2.6,`blast`)})}big(e,t){let{from:n,to:r}=e,i=this.way(e),{rounds:a,light:o,strikes:s,heavy:c}=this.to,{hue:l,wet:u,color:d,glow:f,quick:p}=L(t),m=p?.72:1;if(e.index===void 0){let e={x:r.x-n.x,y:r.y-n.y,z:r.z-n.z};for(let t of[0,.05])this.puff(`arc`,{at:n,speed:e,size:1.7,life:.3,strength:1.5,hue:l},t);s.crawl(r,2.4,3),o?.flash(r,3.6,1.4,f,.22);return}let h=(e,t=0,r=0)=>({x:n.x+i.x*i.far*e+i.side.x*t,y:n.y+i.y*i.far*e+r,z:n.z+i.z*i.far*e+i.side.z*t}),g=e=>{if(this.puff(`flash`,{at:n,size:e*1.5*m,grown:e*2.6*m,life:.14,strength:1.2,hue:l}),this.cone(n,i.x,i.z,9*m,l,13,.55,.14,.24),o?.flash(n,5.5,1.2*m,f,.2),p)this.dust(n,1.4,5);else{c.ring(n,r,e*.8,u?l:`cryo`,0),c.shock({x:n.x-i.x*2.4,y:n.y,z:n.z-i.z*2.4},1.5);for(let e of[-1,1])c.vent({x:n.x-i.x*2.9+e*i.side.x*.9,y:n.y+.1,z:n.z-i.z*2.9+e*i.side.z*.9},{x:e*i.side.x,y:.45,z:e*i.side.z},.8,.3,.12)}},_=(e,t)=>{u?s.splash(e,t*m*1.25,l):(s.sparks(e,1.6,20,l),s.crawl(e,3.4*t,7),this.puff(`flash`,{at:e,size:2*t,grown:3.8*t,life:.18,strength:1.1,hue:l})),p||c.shock(e,1.15*t,.03),o?.flash({...e,y:e.y+.4},5+2*t,1.5*m,f,.3)};if(this.ways.big===`twin`){let e=.34;g(1.8);for(let t of[-1,1]){let o=(e,n)=>({x:e.x+t*i.side.x*n,y:e.y,z:e.z+t*i.side.z*n});a.fire({from:o(n,e),to:o(r,e),color:d,speed:I,size:1.15*m,linger:.5*m})}p||c.tear(n,r,1.2);for(let t=1,n=p?5:13;t<n;t++){let r=h((t-.5*F(++this.turn))/n,-.34),a=t%3?2*e:4*e;this.puff(`arc`,{at:r,speed:{x:a*i.side.x+i.x*.9,y:t%3?0:.5,z:a*i.side.z+i.z*.9},size:.8,life:.22,strength:1.25*m,hue:l},p?t*.012:t*.034*F(this.turn*1.7)+.02)}_(r,1.5)}else if(this.ways.big===`lance`){g(2.1),a.fire({from:n,to:r,color:d,speed:I,size:2.5*m,linger:.32}),a.fire({from:n,to:r,color:d,speed:I,size:.9*m,linger:.6*m});let e=i.far/3,t=Math.round(e*8*(p?.5:1)*Math.max(.6,this.share)),o=p?.45:.72,s=n=>h(n/t,Math.cos(n/t*e*6.283)*o,Math.sin(n/t*e*6.283)*o);for(let e=0;e<t;e++){let n=s(e),r=s(e+1);this.puff(`arc`,{at:n,speed:{x:r.x-n.x,y:r.y-n.y,z:r.z-n.z},size:.62,life:.34*m+.16*e/t,strength:1.5,hue:l},e/t*.1)}p||c.tear(n,r,.8),_(r,1.7)}else g(1.7),this.fly(n,r,p?.7:1.5,Math.min(p?.3:.36,i.far/50),p?1.2:2.6,l,u?.8:.6,e=>{_(e,p?1.6:2.5),p||c.ring({...e,y:e.y+.4},{x:e.x,y:e.y+9,z:e.z},2,l,u?0:.8)})}salvo(e){let{from:t,to:n}=e,r=this.way(e),{blasts:i,light:a,heavy:o}=this.to,s=e.index??0,c=s%2?1:-1,l=s===C.mech.salvoShells-1,u=this.ways.salvo,d=e=>{this.puff(`flash`,{at:t,size:1.2,grown:2.1,life:.1});for(let n=0;n<this.many(4);n++)this.puff(`smoke`,{at:t,speed:{x:(F(++this.turn)-.5)*4+5*e.x,y:1.4*F(this.turn*1.7)+5*e.y,z:(F(this.turn*2.3)-.5)*4+5*e.z},brake:3.4,size:.4,grown:1.5,life:.7+.5*F(this.turn*3.1),heat:1,strength:.65});a?.flash(t,6,2,`blast`,.2),s||o.shock({x:t.x,y:0,z:t.z},1.9)},f=(t,n)=>{i.add(`salvo${e.id}`,t,n),a?.flash({...t,y:t.y+.4},3+1.4*n,2.4,`blast`)},p=e=>{f(e,4.4),o.shock(e,3),o.ring({...e,y:e.y+.6},{x:e.x,y:e.y+9,z:e.z},2.6,`gold`,.7,.05)};u===`over`?this.after(s*.055,()=>{d({x:0,y:-.4,z:0}),this.fly(t,n,4+.16*r.far,.5,1,`gold`,.6,e=>l?p(e):f(e,2.1),{x:r.side.x*.7*c,z:r.side.z*.7*c},{hang:!0})}):u===`fan`?this.after(s*.02,()=>{let e=(2+1.5*Math.floor(s/2))*(1+.03*r.far)*c,i={x:n.x,y:n.y,z:n.z};d({x:-r.x,y:0,z:-r.z}),this.fly(t,i,1.4+s%3*.8,.52,.95,`gold`,.5,e=>l?p(e):this.puff(`flash`,{at:e,size:2,grown:3,life:.1}),{x:r.side.x*e,z:r.side.z*e},{curl:1.1,turn:s})}):this.after(s*.1,()=>{d({x:-r.x,y:0,z:-r.z}),o.ring(t,n,.75),this.fly(t,n,.35,.2,1.15,`gold`,.55,e=>l?p(e):f(e,2.2+.22*s))})}ready(e,t){let n=this.tips.get(e.id),r=e.cooldown??0,i=e.kind===`mech`,a=i?1:.5;if(this.calm||!n||!r||r>a||!i&&(e.aimYaw===void 0||L(e).quick)||this.clock<n.next)return;n.next=this.clock+.05;let o=i?e.yaw:e.aimYaw,s=Math.sin(o),c=Math.cos(o),l=1-r/a,u=e=>({x:t.x+e.x*c+e.z*s,y:t.y+e.y,z:t.z-e.x*s+e.z*c});i?n.at.forEach((e,t)=>{let n=l*7-t;if(n<=0)return;let r=u(e);if(this.puff(`flash`,{at:r,size:n<.4?1.9:1.05,life:.15,strength:n<.4?1.3:1}),n<.4)for(let e=0;e<this.many(2);e++)this.puff(`spark`,{at:r,speed:{x:(F(++this.turn)-.5)*5,y:3+3*F(this.turn*1.7),z:(F(this.turn*2.1)-.5)*5},fall:12,size:.1,life:.35})}):this.to.heavy.gather(u(n.at[0]),l,1.35,L(e).hue)}learn(e,{from:t,index:n},r){if(n===void 0)return;let i=this.tips.get(e.id);i||(this.tips.size>40&&this.tips.clear(),this.tips.set(e.id,i={next:0,at:[]}));let a=Math.sin(r),o=Math.cos(r),s=t.x-e.x,c=t.z-e.z;i.at[e.kind===`mech`?n:0]={x:s*o-c*a,y:t.y-e.y,z:s*a+c*o}}fly(e,t,n,r,i,a,o,s,c={x:0,z:0},l={}){this.flying.push({...l,a:e,c:t,b:{x:(e.x+t.x)/2+2*c.x,y:Math.max(e.y,t.y)+2*n,z:(e.z+t.z)/2+2*c.z},born:this.clock,takes:r,seen:0,shines:0,size:i,hue:a,wake:o,lands:s})}at({a:e,b:t,c:n,hang:r,curl:i,turn:a=0},o){r&&(o=.5+(o<.5?-.5*(1-2*o)**2:.5*(2*o-1)**2.2));let s=1-o,c=s*s,l=2*o*s,u=o*o;if(i){let r=n.x-e.x,s=n.z-e.z,d=Math.hypot(r,s)||1,f=i*Math.sin(Math.PI*o),p=a*1.05+o*11,m=Math.cos(p)*f;return{x:c*e.x+l*t.x+u*n.x-s/d*m,y:c*e.y+l*t.y+u*n.y+Math.sin(p)*f,z:c*e.z+l*t.z+u*n.z+r/d*m}}return{x:c*e.x+l*t.x+u*n.x,y:c*e.y+l*t.y+u*n.y,z:c*e.z+l*t.z+u*n.z}}update(e,t,n){this.clock+=e,this.calm=t,this.share=this.to.heavy.share=n?.45:1,this.held?.update(e,t,n),t&&(this.later.length=this.flying.length=0,this.packs.clear());for(let e=this.later.length-1;e>=0;e--)this.later[e].at<=this.clock&&this.later.splice(e,1)[0].do();for(let t=this.flying.length-1;t>=0;t--){let n=this.flying[t],r=Math.min(1,(this.clock-n.born)/n.takes);if(r<=n.seen)continue;let i=this.at(n,n.seen),a=this.at(n,r),o=Math.hypot(a.x-i.x,a.y-i.y,a.z-i.z),s=Math.min(22,Math.max(1,Math.round(o/(.34+.32*n.wake*n.size)*this.share)));for(let t=1;t<=s;t++){let i=n.seen+(r-n.seen)*t/s,a=this.at(n,i),o=F(++this.turn),c=(t/s-1)*e;this.puff(`smoke`,{at:a,speed:{x:(o-.5)*.8,y:.3,z:(F(this.turn*1.9)-.5)*.8},brake:1.5,size:.7*n.wake*n.size,grown:(1.7+.8*o)*n.wake*n.size,life:.3+.5*o,heat:.95,strength:.45,hue:n.hue},c)}let c=this.at(n,Math.min(1,r+.02)),l=.16/(n.takes*.02),u={x:(c.x-a.x)*l,y:(c.y-a.y)*l,z:(c.z-a.z)*l},d=Math.max(this.share<1?.1:.06,e*1.6);r<1&&this.clock>=n.shines&&(n.shines=this.clock+(this.share<1?.09:.042),this.puff(`flash`,{at:a,speed:{x:u.x*4,y:u.y*4,z:u.z*4},size:1.35*n.size,life:d,strength:1.3,hue:n.hue}),this.puff(`spark`,{at:a,speed:u,size:.3*n.size,life:d,strength:1.4,hue:n.hue})),n.seen=r,r>=1&&(this.flying.splice(t,1),n.lands(n.c))}}reset(){this.later.length=this.flying.length=0;for(let e of[this.tips,this.packs,this.closed])e.clear();this.held?.reset?.()}},{core:Re,body:ze,rim:Be}=S.energy,R=new a(Re),z=new a(ze),B=new a(Be),Ve=Math.PI*2,V=e=>Math.min(1,Math.max(0,e)),H=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},He=16,Ue=26,U=65536,We=new _(-.195,-.566,.814).normalize(),Ge=[new _(-.135,.18,.274),new _(.095,-.108,.11)];function Ke(e,t){t.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!1);let n=t.matrixWorld.clone().invert().multiply(e.matrixWorld),r=(e,t)=>({root:Ge[e].clone().applyMatrix4(n),tip:Ge[e].clone().addScaledVector(We,t).applyMatrix4(n)});return[r(0,.84),r(1,.9)]}function qe(e){return{root:e[0].root.clone().lerp(e[1].root,.5),tip:e[0].tip.clone().lerp(e[1].tip,.5)}}function Je([e,t,n,r],i){let a=i*i,o=a*i;return t.clone().multiplyScalar(1-2.5*a+1.5*o).addScaledVector(e,-.5*i+a-.5*o).addScaledVector(n,.5*i+2*a-1.5*o).addScaledVector(r,-.5*a+.5*o)}var Ye=[{at:.45,color:z,alpha:0},{at:.8,color:z,alpha:.75},{at:1.02,color:z,alpha:1},{at:1.06,color:R,alpha:1},{at:1.26,color:R,alpha:1},{at:1.32,color:B,alpha:.9},{at:1.36,color:B,alpha:0}],Xe=[{at:.92,color:B,alpha:0},{at:.95,color:z,alpha:1},{at:1.1,color:z,alpha:1},{at:1.13,color:R,alpha:1},{at:1.27,color:R,alpha:1},{at:1.31,color:B,alpha:0}],Ze=Xe.map(e=>({...e,at:e.at+.72})),Qe=[{at:.55,color:B,alpha:0},{at:.95,color:B,alpha:.35},{at:1.55,color:z,alpha:.95},{at:1.95,color:z,alpha:1},{at:2,color:R,alpha:1},{at:2.26,color:R,alpha:1},{at:2.34,color:B,alpha:.9},{at:2.4,color:B,alpha:0}],$e=[{at:-.14,color:B,alpha:0},{at:.01,color:z,alpha:.76},{at:.47,color:R,alpha:.96},{at:.89,color:z,alpha:.76},{at:1.12,color:B,alpha:0}];function et(n,r){let i=new Float32Array(U*3),a=new Float32Array(U*4),o=new e(i,3).setUsage(t),s=new e(a,4).setUsage(t),l=new d().setAttribute(`position`,o).setAttribute(`color`,s);l.setDrawRange(0,0);let u=new h({vertexColors:!0,transparent:!0,side:2,depthWrite:!1,toneMapped:!1,forceSinglePass:!0}),f=new c(l,u);f.name=`Pooled living sword light`,f.renderOrder=45,f.frustumCulled=!1,f.visible=!1,n.root.add(f);let p=new Map,m=0,g=0,v=!1;function y(e,t,n){if(g>=U)return;let r=g*3,o=g*4;i[r]=e.x,i[r+1]=e.y,i[r+2]=e.z,a[o]=t.r,a[o+1]=t.g,a[o+2]=t.b,a[o+3]=V(n)*.95,g++}function b(e,t,n,r,i,a=1,o=1){let s=n[n.length-1].at,c=(e,t)=>s+(e.at-s)*t;for(let s=1;s<n.length;s++){if(g+6>U)return;let l=n[s-1],u=n[s],d=e.root.clone().lerp(e.tip,c(l,a)),f=e.root.clone().lerp(e.tip,c(u,a)),p=t.root.clone().lerp(t.tip,c(l,o)),m=t.root.clone().lerp(t.tip,c(u,o));y(d,l.color,l.alpha*r),y(f,u.color,u.alpha*r),y(p,l.color,l.alpha*i),y(p,l.color,l.alpha*i),y(f,u.color,u.alpha*r),y(m,u.color,u.alpha*i)}}function ee(e,t,i){let a=r===`c`,o=r===`b`,s=v?.42:1,c=Math.max(2,Math.floor((a?16:o?10:12)*s));n.puffs.add(`flash`,{at:t,size:a?.95:.64,life:.13,hue:`violet`,strength:a?.92:.82});for(let r=0;r<c;r++){let i=e.seed+17*r+31*e.targets.length,o=e.yaw+(H(i)-.5)*Math.PI*1.6,s=(a?5.8:5)*(.52+.8*H(i+4));n.puffs.add(`spark`,{at:t,speed:{x:Math.sin(o)*s,y:1.2+3.3*H(i+8),z:Math.cos(o)*s},brake:2.6,fall:10,size:a?.12:.09,life:.22+.18*H(i+13),hue:`violet`,strength:.8},r%3==0?.12:.025)}let l=n.top(t.x,t.z),u=Number.isFinite(l)?l:Math.min(t.y,e.place.y),d=(t,r,i,a)=>{let o=n.top(t.x,t.z);if(Number.isFinite(o))for(let s=0;s<i;s++){let c=Ve*(s+.45)/i,l=r*(1.9+H(e.seed+s));n.puffs.add(`dust`,{at:{x:t.x+.14*Math.sin(c),y:o+.09,z:t.z+.14*Math.cos(c)},floor:o,speed:{x:l*Math.sin(c),y:.38,z:l*Math.cos(c)},brake:3.8,size:.22*r,grown:.66*r,life:.6+.3*H(e.seed+s+7),strength:.48},a)}};i&&d(e.place,a?1.18:.82,Math.max(3,Math.floor((a?12:7)*s)),0),d(t,a?1.35:.75,Math.max(2,Math.floor((a?9:5)*s)),.12);for(let r=0;r<Math.max(1,Math.floor((a?6:3)*s));r++){let i=e.yaw+(r-1)*.52;n.puffs.add(`smoke`,{at:{x:t.x,y:u+.19,z:t.z},speed:{x:.45*Math.sin(i),y:.45+.15*r,z:.45*Math.cos(i)},brake:1.8,size:a?.31:.23,grown:a?.8:.52,life:.72+.16*r,heat:.17,strength:.26,hue:`violet`},.19+.13*r)}}function x(e,t,r,i){if(t<.08||t>(i?.64:.4))return;let a=V((t-.08)/(i?.56:.32)),o=(1-a)*(i?.78:.52),s=(i?.58:.45)+(i?1.65:1.02)*Math.sqrt(a),c=(i?.48:.2)*(1-.55*a),l=t=>{let i=r.x+s*Math.sin(t),a=r.z+s*Math.cos(t),o=n.top(i,a),l=n.top(i+c*Math.sin(t),a+c*Math.cos(t));return{root:new _(i,Number.isFinite(o)?o+.1:e.place.y+.1,a),tip:new _(i+c*Math.sin(t),Number.isFinite(l)?l+.1:e.place.y+.1,a+c*Math.cos(t))}},u=i?12:9,d=i?1.06:.84;for(let t=0;t<u;t++){if(i&&t%4==3)continue;let n=t/u,r=(t+1)/u,a=e.yaw-d+n*d*2,s=e.yaw-d+r*d*2;b(l(a),l(s),$e,o*Math.sin(Math.PI*n),o*Math.sin(Math.PI*r))}}return{mesh:f,fire(e,t,r){if(e.kind!==`mech`||t.kind!==`sword`||r)return!1;let i=n.actor(e.id);if(!i?.model.getObjectByName(`blades`)||!i?.model.visible)return!1;let a=p.get(e.id),o=!a||m-a.born>.07;if(o){if(!p.has(e.id)&&p.size>=He)return!1;a={unit:e.id,born:m,seed:t.id,samples:[],targets:[],place:{x:e.x,y:e.y,z:e.z},yaw:e.yaw,lastSample:0},p.set(e.id,a)}if(!a)return!1;if(!a.targets.some(e=>Math.hypot(e.x-t.to.x,e.y-t.to.y,e.z-t.to.z)<.06)&&a.targets.length<3){let e={...t.to};a.targets.push(e),ee(a,e,o)}return!0},update(e,t,i){if(v=i,m+=Math.max(0,e),p.size||g){g=0,t&&p.clear();for(let[e,t]of p){let a=m-t.born,o=n.actor(e),s=o?.model.getObjectByName(`blades`);if(!o||!o.model.visible||!s||a>1.18){p.delete(e);continue}let c=Ke(s,n.root);a<=.54&&a-t.lastSample>=.012&&(t.lastSample=a,t.samples.push({age:a,edges:c}),t.samples.length>Ue&&t.samples.shift());let l=r===`a`?.26:r===`b`?.32:.4,u=r===`a`?Ye:r===`b`?Xe:Qe,d=V(1-(a-.3)/.22),f=e=>{let t=V(1-(a-e)/l);return t*(2-t)*d},h=i?3:1;for(let e=t.samples.length-1;e>0;e-=h){let n=t.samples[Math.max(0,e-h)],o=t.samples[e],s=f(n.age),c=f(o.age);if(s+c<.004)continue;let d=t.samples[Math.max(0,e-2*h)],p=t.samples[Math.min(t.samples.length-1,e+h)],m=i?1:Math.min(5,Math.ceil(n.edges[0].tip.distanceTo(o.edges[0].tip)/.45)),g=(e,i)=>{let u=[d,n,o,p].map(t=>e(t.edges)),f=e=>({root:Je(u.map(e=>e.root),e),tip:Je(u.map(e=>e.tip),e)}),h=e=>{let i=a-(n.age+(o.age-n.age)*e),s=Math.sqrt(V(1-i/l)),c=V((a-i-t.samples[0].age)/.05+.04)*s;return r===`a`?c:c*V(.12+i/.07)};for(let e=0;e<m;e++){let t=e/m,n=(e+1)/m;b(f(t),f(n),i,s+(c-s)*t,s+(c-s)*n,h(t),h(n))}};r===`b`?(g(e=>e[0],u),g(e=>e[1],Ze)):g(qe,u)}if(!i&&r!==`a`)for(let e of t.targets)x(t,a,e,r===`c`);let g=o.u.cooldown??0;if(a>.73&&g>0&&g<.3){let e=V(1-g/.3)*.6,t=i?[qe(c)]:c;for(let n of t){let t=new _().subVectors(c[1].root,c[0].root).normalize().multiplyScalar(.042);b({root:n.root.clone().sub(t),tip:n.tip.clone().sub(t)},{root:n.root.clone().add(t),tip:n.tip.clone().add(t)},Ye,e,e)}}}if(l.setDrawRange(0,g),f.visible=g!==0,g)for(let e of[o,s])e.clearUpdateRanges(),e.addUpdateRange(0,g*e.itemSize),e.needsUpdate=!0}},reset(){p.clear()},dispose(){p.clear(),f.removeFromParent(),l.dispose(),u.dispose()}}}function tt(e,t){let n=e,r=e.shots,i=et({root:e.root.children[0],actor:e=>n.units.units.get(e),puffs:r.to.puffs,top:r.to.top},t),a=e.shots.held;e.shots.held={fire:(e,t,n)=>i.fire(e,t,n)||a?.fire(e,t,n)||!1,update:(e,t,n)=>{i.update(e,t,n),a?.update(e,t,n)}}}var W=C.mech.beamDelay,nt=C.shotTime,G=2*Math.PI,rt=new _(0,1,0),K=new _(0,0,1),q=e=>Math.min(1,Math.max(0,e)),J=e=>{let t=q(e);return t*t*(3-2*t)},it=e=>{let t=Math.sin(e*83.17)*43758.5453;return t-Math.floor(t)},Y=e=>new _(e.x,e.y,e.z),{core:at,body:ot,rim:st}=S.energy,X=new a(at),Z=new a(ot),ct=new a(st),Q=48e3,lt=16,ut=`
attribute vec3 along;
attribute float across;
attribute vec4 ink;
varying vec4 shade;
void main(){
  vec4 eye = modelViewMatrix * vec4(position,1.);
  vec2 aim = (modelViewMatrix * vec4(along,0.)).xy;
  float span = length(aim);
  vec2 sideways = span > .00001 ? vec2(-aim.y,aim.x)/span : vec2(1.,0.);
  eye.xy += sideways * across;
  shade = ink;
  gl_Position = projectionMatrix * eye;
}`,dt=`
varying vec4 shade;
void main(){
  if(shade.a < .002)discard;
  gl_FragColor=shade;
  #include <colorspace_fragment>
}`,ft=class{n=0;g=new d;xyz=new e(new Float32Array(Q*3),3);axis=new e(new Float32Array(Q*3),3);gap=new e(new Float32Array(Q),1);tint=new e(new Float32Array(Q*4),4);mesh;exposure;constructor(e,n){this.exposure=n;for(let[e,n]of[[`position`,this.xyz],[`along`,this.axis],[`across`,this.gap],[`ink`,this.tint]])this.g.setAttribute(e,n),n.setUsage(t);let r=new v({vertexShader:ut,fragmentShader:dt,transparent:!0,depthWrite:!1,blending:1,side:2,toneMapped:!1});r.forceSinglePass=!0,this.mesh=new c(this.g,r),this.mesh.name=`Held chest light`,this.mesh.renderOrder=43,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.raycast=()=>{},this.g.setDrawRange(0,0),e.add(this.mesh)}begin(){this.n=0}end(){this.g.setDrawRange(0,this.n),this.mesh.visible=this.n>0;for(let e of[this.xyz,this.axis,this.gap,this.tint])e.clearUpdateRanges(),this.n&&(e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0)}put(e,t,n,r,i,a){let o=this.n++;this.xyz.setXYZ(o,e.x,e.y,e.z),this.axis.setXYZ(o,t.x,t.y,t.z),this.gap.setX(o,n);let s=this.exposure*i;this.tint.setXYZW(o,r.r*s,r.g*s,r.b*s,q(a))}strip(e,t,n,r,i,a=1,o=!1){let s=t.clone().sub(e);if(i<=.002||s.lengthSq()<1e-8||this.n+36>Q)return;let c=[-1,-.52,-.13,.13,.52,1],l=[ct,Z,X,X,Z,ct],u=[0,.96,1,1,.96,0],d=o?1.15:1.3,f=[.8,1.1,d,d,1.1,.8];for(let o=0;o<c.length-1;o++){let d=(e,t,n)=>this.put(e,s,t*c[n],l[n],a*f[n],u[n]*i);d(e,n,o),d(t,r,o),d(t,r,o+1),d(e,n,o),d(t,r,o+1),d(e,n,o+1)}}ring(e,t,n,r,i,a,o,s=0){if(r<.025||a<=.002)return;let c=e.clone().addScaledVector(t,r*Math.cos(s)).addScaledVector(n,r*Math.sin(s));for(let l=1;l<=o;l++){let u=s+l*G/o,d=e.clone().addScaledVector(t,r*Math.cos(u)).addScaledVector(n,r*Math.sin(u));this.strip(c,d,i,i,a,.82,!0),c=d}}disc(e,t,n,r,i,a){if(r<.015||i<=.002||this.n+9*a>Q)return;let o=e.clone().addScaledVector(t,r),s=e.clone();for(let c=1;c<=a;c++){let l=c*G/a;s.copy(e).addScaledVector(t,r*Math.cos(l)).addScaledVector(n,r*Math.sin(l));let u=e.clone().lerp(o,.44),d=e.clone().lerp(s,.44);this.put(e,K,0,X,1.45,i),this.put(u,K,0,X,1.2,i),this.put(d,K,0,X,1.2,i),this.put(u,K,0,X,1.2,i),this.put(o,K,0,Z,.9,0),this.put(s,K,0,Z,.9,0),this.put(u,K,0,X,1.2,i),this.put(s,K,0,Z,.9,0),this.put(d,K,0,X,1.2,i),o=s.clone()}}};function $(e,t){let n=t.clone().sub(e).normalize(),r=new _().crossVectors(n,rt);return r.lengthSq()<1e-4?r.set(1,0,0):r.normalize(),{way:n,side:r,high:new _().crossVectors(r,n).normalize()}}function pt(e,t){return ne&&e.walker?(e.model.updateMatrix(),e.walker.muzzle(0,!1,`beam`).applyMatrix4(e.model.matrix)):t.local.clone().applyAxisAngle(rt,e.u.yaw).add(e.model.position)}var mt=class{has=new Map;batch;heavy;lighter=!1;calm=!1;serial=0;access;way;constructor(e,t){this.access=e,this.way=t,this.batch=new ft(e.root,e.ink??.6),this.heavy=new Ne(e.puffs,e.top)}fire(e,t,n){if(e.kind!==`mech`)return!1;if(t.kind!==`beam`){let t=this.has.get(e.id);return t&&(t.charge=!1),!1}if(n||this.calm||this.has.size>=lt&&!this.has.has(e.id))return!1;let r=Y(t.from),i=Y(t.to),a=r.clone().sub(Y(e)).applyAxisAngle(rt,-e.yaw);return r.distanceToSquared(i)<1e-4?!1:(this.has.get(e.id)?.shot.id===t.id||(this.has.set(e.id,{shot:{...t,from:{...t.from},to:{...t.to}},elapsed:q(t.phase)*nt,local:a,charge:!0,hasActor:!1,at:r}),q(t.phase)*nt<.14&&this.breakout(t,e)),!0)}reset(){this.has.clear()}breakout(e,t){let{puffs:n,top:r}=this.access,{from:i,to:a}=e,o=$(Y(i),Y(a)).way,s=`violet`,c=this.lighter,l=c?.39:1,u=this.access.ink??.6;this.heavy.share=l,n.add(`flash`,{at:i,size:1.05,grown:1.5,life:.13,strength:.8*u,hue:s}),n.add(`flash`,{at:a,size:.95,grown:1.7,life:.13,strength:.75*u,hue:s}),n.add(`flash`,{at:a,size:1.65,grown:2.45,life:.2,strength:u,hue:s},.075),c||(this.heavy.ring(i,a,.6,s,.6),this.heavy.shock({x:t.x,y:t.y,z:t.z},.65),this.heavy.ring(a,i,.85,s,.6,.08));let d=Math.min(a.y,r(a.x,a.z)),f=c?7:20;for(let e=0;e<f;e++){let t=++this.serial,r=it(t)*G,i=.3+.58*it(t+.5),c=it(t+.86),l={x:a.x+i*Math.cos(r),y:Math.max(d+.15,a.y-.2+c*.65),z:a.z+i*Math.sin(r)};n.add(`smoke`,{at:l,size:.42+.18*c,grown:.95+.65*c,life:.8+.6*c,strength:.42*u,heat:.5+.4*(1-c),hue:s,brake:2.8,floor:d,speed:{x:i*Math.cos(r)*1.7+.25*o.x,y:1.1+1.8*c,z:i*Math.sin(r)*1.7+.25*o.z}},.1+.44*c),e%2==0&&n.add(`spark`,{at:l,size:.1,life:.25+.22*c,strength:.7*u,hue:s,fall:4,brake:1.2,speed:{x:i*Math.cos(r)*6,y:2+3*c,z:i*Math.sin(r)*6}},.055+.12*c)}c||this.heavy.vent(i,{x:-o.x,y:1.5,z:-o.z},.42,1.15,.2)}update(e,t,n){if(this.lighter=n,this.calm=t,!this.has.size&&!this.batch.mesh.visible)return;if(this.batch.begin(),t){this.has.clear(),this.batch.end();return}let r=new Map;for(let e of this.access.actors())e.u.kind===`mech`&&e.u.hp>0&&e.model.visible&&r.set(e.u.id,e);for(let[t,i]of this.has){i.elapsed+=Math.max(0,e);let a=r.get(t),o=Y(i.shot.to);if(a){let e=a.home?.shots.filter(e=>e.unit===t).at(-1);e&&e.kind!==`beam`&&(i.charge=!1);let n=pt(a,i);i.at.distanceToSquared(n)<16?i.at.copy(n):i.charge=!1,i.hasActor=!0}else i.hasActor&&(i.charge=!1);let s=a?.u.cooldown??0,c=i.charge&&s>0&&s<=W+.025&&i.elapsed>.48?J(1-s/W):0,l=i.elapsed,u=1-J((l-.12)/.3);u>.002&&this.ray(i.at,o,l,u,n);let d=Math.max(c,.85*(1-J(l/.7)));a&&d>.003&&this.lens(i.at,o,d,c,l,n),l>.8&&(!a||!i.charge||s<=0||l>W+.5)&&this.has.delete(t)}this.batch.end()}lens(e,t,n,r,i,a){let{way:o,side:s,high:c}=$(e,t),l=a?8:24,u=e.clone().addScaledVector(o,.075),d=.14+.3*n;if(this.batch.disc(u,s,c,d,.65*n,l),(r>.01||n>.1)&&this.batch.ring(u,s,c,.32+.12*n,.045+.06*n,.7*n,l),!a&&this.way!==`a`&&r>.02){let e=i*1.8%1;this.batch.ring(u.clone().addScaledVector(o,.16+.4*(1-e)),s,c,.34+.4*(1-e),.055,.38*r*Math.sin(Math.PI*e),l,i*1.6)}}ray(e,t,n,r,i){if(e.distanceToSquared(t)<1e-4)return;let{way:a,side:o,high:s}=$(e,t),c=this.batch,l=r**.68,u=(.55+.45*(1-J(n/.29)))*(i?.75:1),d=i?3:10,f=n=>e.clone().lerp(t,n),p=e=>this.way===`a`?(1.05-.5*e)*u:this.way===`b`?(.16+.16*e)*u:.34*u;for(let e=0;e<d;e++){let t=e/d,r=(e+1)/d,i=1+.24*Math.max(0,Math.cos(G*((t+r)*.5*2-n*8)));c.strip(f(t),f(r),p(t),p(r),l,i)}if(!i&&this.way===`b`){c.strip(e,t,.1*u,1.75*u,.42*r,.8,!0);for(let e of[-1,-.5,.5,1])for(let t=0;t<6;t++){let n=t/6,i=(t+1)/6,a=t=>f(t).addScaledVector(o,e*1.5*t);c.strip(a(n),a(i),(.1+.16*n)*u,(.1+.16*i)*u,r,.95,!0)}}if(!i&&this.way===`c`)for(let e of[0,Math.PI]){let t=t=>{let r=e+G*(t*2.8-n*5),i=.95*u*Math.sin(Math.PI*t)**.5;return f(t).addScaledVector(o,i*Math.cos(r)).addScaledVector(s,i*Math.sin(r))};for(let e=0;e<42;e++)c.strip(t(e/42),t((e+1)/42),.2*u,.2*u,l,.96,!0)}if(!i){let e=this.way===`a`?1:this.way===`b`?2:3;for(let t=0;t<e;t++){let e=(n*8+t*.31)%1;e>.08&&e<.94&&c.ring(f(e),o,s,(this.way===`b`?.72:.5)*u*Math.sin(Math.PI*e),.085*u,.55*l,this.way===`b`?6:16,n*2+t)}}let m=t.clone().addScaledVector(a,-.035),h=J(n/.16);c.disc(m,o,s,(.48+.68*h)*u,.8*l,i?8:24),i||c.ring(m,o,s,.48+1.2*h,.105*(1-.5*h),.65*r,this.way===`b`?8:24,.2)}};function ht(e,t){let n=e,r=e.shots,i=new mt({root:n.root.children[0],puffs:r.to.puffs,top:r.to.top,actors:()=>n.units.units.values(),ink:.92},t);e.shots.held=i}var gt=96,_t={a:0,b:1,c:2};function vt(){let e=new s,t=[],r=[],i=0;for(let e=0;e<11;e++){let n=e===0?12:e===3||e===4?32:1;for(let i=0;i<=n;i++){let a=t.length/3;t.push(i/n,-1,e,i/n,1,e),i<n&&r.push(a,a+1,a+2,a+2,a+1,a+3)}e===2&&(i=r.length)}return e.setAttribute(`position`,new n(t,3)),e.setIndex(r),e.instanceCount=0,{shape:e,lightCount:i,fullCount:r.length}}var yt=`
  attribute vec4 lamp;
  attribute vec4 patchEnd;
  uniform float way, calm, lighter;
  varying vec2 uvLight;
  varying float part, weight, phase;
  void main() {
    vec3 a = (modelViewMatrix * vec4(lamp.xyz, 1.)).xyz;
    vec3 b = (modelViewMatrix * vec4(patchEnd.xyz, 1.)).xyz;
    vec3 axis = b-a;
    vec2 side = length(axis.xy) > .0001 ? normalize(vec2(-axis.y,axis.x)) : vec2(1.,0.);
    vec2 along = vec2(side.y,-side.x);
    float dist = min(1.,length(axis)*.38);
    float t = position.x, p = lamp.w;
    float move = mix(p,.32,calm), scale = patchEnd.w;
    float curve = 4.*t*(1.-t);
    part = position.z;
    uvLight = vec2(t*2.-1.,position.y);
    // A held link is already visible on the snapshot that established it. The
    // middle is quiet and sustained; only the outer light breathes with progress.
    weight = (1.-.78*smoothstep(.72,1.,p)) * mix(.72,1.,scale);
    phase = move;
    vec3 eye;
    if (part < .5 || (part > 2.5 && part < 4.5)) {
      float leaf = part < .5 ? 0. : part < 3.5 ? -1. : 1.;
      float bow=0., width=.19, taper=mix(.48,1.,curve);
      if (way < .5) {
        // A: the original folded light, two luminous leaves winding into
        // a straight filament, but quieter and a little narrower.
        float fold = sin(8.9*t-3.1*move+.62);
        bow = leaf*(.39-.16*move)*fold*dist*curve;
        width = leaf == 0. ? .19 : .115+.063*abs(fold);
        taper *= 1.-.24*move;
      } else if (way < 1.5) {
        // B: a broad, softly bounded diagnostic sheet. Its ribs scan
        // along the width; unlike a shot its full length stays open.
        float fan = .065+.55*t*t;
        bow = leaf*.76*fan*dist;
        width = leaf == 0. ? fan : .115;
        taper = 1.;
      } else {
        // C: two taut suturing threads hold the seam from opposite
        // sides, then draw together without crossing or spinning.
        bow = leaf*(.30-.12*move)*curve*dist*(.8+.2*sin(3.1416*t));
        width = leaf == 0. ? .095 : .067;
        taper = mix(.7,1.,curve);
      }
      if (leaf == 0. && calm > .5) { bow=0.; width=.09; taper=1.; }
      eye = mix(a,b,t);
      eye.xy += side*(bow+position.y*width*taper)*scale;
      eye.z += .06*leaf*curve;
      if (leaf != 0.) weight *= (1.-calm)*(1.-lighter);
    } else if (part < 2.5) {
      bool contact = part < 1.5;
      eye = contact ? b : a;
      float radius = contact ? (way < .5 ? .68 : way < 1.5 ? .96 : .83) : .29;
      // The patch meets the last point rather than fleeing the target.
      // Contact is above the surface a hair; opaque armour still occludes it.
      eye.xy += uvLight*radius*scale*(calm>.5 ? .55 : 1.);
      eye.z += contact ? .10 : .035;
    } else {
      float j=part-5., signY=mod(j,2.)*2.-1.;
      if (way < .5) {
        // The small paired stitches in the original folded leaf treatment.
        float f=fract(.283*floor(.5*j)+move*.73+.065);
        float lift=(.24+.17*f)*4.*f*(1.-f)*dist;
        eye=mix(a,b,f);
        eye.xy+=side*signY*lift*scale + uvLight*(.055+.027*f)*scale;
        weight *= smoothstep(0.,.26,f)*(1.-smoothstep(.72,1.,f));
      } else if (way < 1.5) {
        // Scan marks are confined to the patch and close inward.
        float ang=j*1.0472+.3;
        float reach=.68-.22*move;
        vec2 radial=vec2(cos(ang),sin(ang)), tangent=vec2(-radial.y,radial.x);
        eye=b; eye.xy+=(radial*(reach+uvLight.y*.09)+tangent*uvLight.x*.16)*scale;
        eye.z+=.13;
      } else {
        // Three pairs of closure stitches: slide toward the centre of the seam.
        float rank=floor(j*.5)-1.;
        eye=b; eye.xy+=(along*rank*.225+side*signY*(.37-.24*smoothstep(.06,.9,move)))*scale;
        eye.xy+=(along*uvLight.x*.15+side*uvLight.y*.085)*scale;
        eye.z+=.13;
      }
      weight *= (1.-calm)*(1.-lighter);
    }
    gl_Position=projectionMatrix*vec4(eye,1.);
  }`,bt=`
  uniform float way, calm, lighter;
  varying vec2 uvLight;
  varying float part, weight, phase;
  float soft(float d,float w){return 1.-smoothstep(-w,w,d);}
  void main(){
    vec2 p=uvLight;
    // The existing heal green (#83ff76), with mint shadows and warm ivory
    // on only the smallest highlights. No violent lightning or white blast.
    vec3 dark=vec3(.025,.25,.115), green=vec3(.22,.91,.18), light=vec3(.73,1.,.58);
    vec3 color=green;
    float alpha=0.;
    if (part < .5 || (part > 2.5 && part < 4.5)) {
      bool core=part<.5;
      float v=abs(p.y), aa=clamp(fwidth(p.y)*.57,.013,.32), u=p.x*.5+.5;
      if (calm>.5) {
        alpha=soft(v-.78,aa+.12)*.76;
        color=mix(green,light,.53*soft(v-.34,aa));
      } else if (way < .5) {
        if (core) {
          float seam=soft(v-.17,aa+.025);
          alpha=max(.40*exp(-3.2*v*v),.80*seam);
          color=mix(mix(dark,green,.78),light,seam);
        } else {
          float edge=soft(abs(v-.57)-.075,aa);
          color=mix(mix(green,vec3(.42,.91,.17),.5+.5*p.y),light,.68*edge);
          alpha=.31*exp(-2.2*v*v)+.46*edge;
        }
      } else if (way < 1.5) {
        // A solid sheet with a travelling diagnostic band, never a packet
        // flying away from the gun. Edge and width remain continuous.
        float scanAt=u-(.18+.68*phase), band=exp(-92.*scanAt*scanAt);
        float lines=soft(abs(fract(p.y*2.35+.5)-.5)-.055,aa);
        float seam=soft(v-.12,aa);
        if (core) {
          color=mix(dark,green,.34+.43*band+.16*lines);
          color=mix(color,light,.56*seam+.20*band);
          alpha=(.23+.25*band+.13*lines+.21*seam)*soft(v-.86,aa);
        } else {
          color=mix(green,light,.18+.48*band);
          alpha=.46*soft(v-.40,aa)*(.7+.3*band);
        }
      } else {
        float seam=soft(v-.32,aa);
        color=mix(green,light,.86*seam);
        alpha=.73*seam+.18*exp(-2.6*v*v);
        if(core)alpha*=.54;
      }
    } else if (part < 2.5) {
      bool contact=part<1.5;
      float d=dot(p,p), r=sqrt(d), aa=clamp(fwidth(r)*.65,.006,.12);
      float bounce=exp(-4.3*d);
      float core=exp(-52.*d);
      alpha=.42*bounce+.48*core;
      if(calm>.5 && !contact)alpha=0.;
      color=mix(green,light,core);
      if (contact && calm<.5) {
        vec2 q=abs(p); float big=max(q.x,q.y),small=min(q.x,q.y);
        if (way < .5) {
          // Four short, soft closing corners. Enamel shows between them.
          float plus=max(max(big-.245,small-.087),.71*(big+small-.327));
          float cut=max(big-.44,(big+small-.695)*.71)+.038*phase;
          float corner=soft(abs(cut)-.026,aa)*smoothstep(.045,.15,small);
          float mark=soft(plus,aa)*.73;
          alpha=max(alpha,.55*corner+.44*mark);
          color=mix(color,light,max(corner,mark));
        } else if (way < 1.5) {
          // A ring of contact, over and not instead of the armour.
          float ring=soft(abs(r-(.57-.14*phase))-.032,aa);
          float arc=soft(abs(r-.76)-.028,aa)*smoothstep(.14,.37,small);
          float scan=soft(abs(p.y-(.56-1.08*phase))-.038,aa)*soft(r-.58,aa);
          color=mix(color,light,max(ring,scan));
          alpha=max(alpha,.67*ring+.32*arc+.43*scan);
        } else {
          // A quiet disk of closed tissue around the tightened seam.
          float oval=length(vec2(p.x,p.y*.82));
          float ring=soft(abs(oval-(.48-.15*phase))-.034,aa);
          color=mix(color,light,ring);
          alpha=max(.30*bounce,.67*ring+.32*core);
        }
      }
    } else {
      float r=abs(p.x)+abs(p.y);
      if (way < .5) alpha=soft(r-.66,clamp(fwidth(r)*.5,.07,.45))*.67;
      else alpha=soft(max(abs(p.x)-.83,abs(p.y)-.35),clamp(fwidth(r)*.5,.07,.26))*.73;
      color=mix(light,green,smoothstep(.35,1.,r));
    }
    alpha*=weight*(lighter>.5?.82:1.);
    if(alpha<.006)discard;
    gl_FragColor=vec4(color,min(1.,alpha));
    #include <colorspace_fragment>
  }`,xt=e=>Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z),St=class{mesh;start=new u(new Float32Array(384),4).setUsage(t);end=new u(new Float32Array(384),4).setUsage(t);contacts=[];active=new Set;work=vt();lighter=!1;constructor(e,t){let{shape:n}=this.work;this.mesh=new c(n,new v({name:`Held healing light`,transparent:!0,depthWrite:!1,toneMapped:!1,side:2,forceSinglePass:!0,uniforms:{way:{value:_t[t]},calm:{value:0},lighter:{value:0}},vertexShader:yt,fragmentShader:bt})),n.setAttribute(`lamp`,this.start),n.setAttribute(`patchEnd`,this.end),n.setDrawRange(0,this.work.fullCount),this.mesh.name=`Held healing light`,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.raycast=()=>{},this.mesh.renderOrder=46,e.add(this.mesh)}fire(e,t,n){if(t.kind!==`repair`||n)return!1;if(this.active.has(t.id))return!0;if(this.contacts.length>=gt||!xt(t.from)||!xt(t.to)||!Number.isFinite(t.phase)||t.phase>=1||Math.hypot(t.to.x-t.from.x,t.to.y-t.from.y,t.to.z-t.from.z)<.001)return!1;let r=this.contacts.length,i=Math.max(0,t.phase);return this.contacts.push({id:t.id,age:i*C.shotTime}),this.active.add(t.id),this.start.setXYZW(r,t.from.x,t.from.y,t.from.z,i),this.end.setXYZW(r,t.to.x,t.to.y,t.to.z,e.kind===`spider`?.74:1),this.start.needsUpdate=this.end.needsUpdate=!0,this.mesh.geometry.instanceCount=r+1,this.mesh.visible=!0,!0}update(e,t,n){let{contacts:r,mesh:i,start:a,end:o}=this,s=n||t;if(i.material.uniforms.calm.value=+t,i.material.uniforms.lighter.value=+s,this.lighter!==s&&(this.lighter=s,i.geometry.setDrawRange(0,s?this.work.lightCount:this.work.fullCount)),!r.length)return;let c=!1,l=Number.isFinite(e)?Math.max(0,e):0;for(let e=0;e<r.length;){let t=r[e];if(t.age+=l,t.age>=C.shotTime){this.active.delete(t.id);let n=r.length-1,i=r.pop();e!==n&&(r[e]=i,a.copyAt(e,a,n),o.copyAt(e,o,n),c=!0)}else a.setW(e,Math.min(1,t.age/C.shotTime)),e++}a.needsUpdate=!0,c&&(o.needsUpdate=!0),i.geometry.instanceCount=r.length,i.visible=r.length>0}reset(){this.contacts.length=0,this.active.clear(),this.mesh.geometry.instanceCount=0,this.mesh.visible=!1}dispose(){this.contacts.length=0,this.active.clear(),this.mesh.geometry.instanceCount=0,this.mesh.visible=!1,this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function Ct(e,t){let n=e.root.children[0];if(!(n instanceof g))throw Error(`Repair light needs the fight board`);e.shots.held=new St(n,t)}export{et as a,Le as c,Ee as d,Ce as f,ht as i,Fe as l,Ct as n,tt as o,be as p,mt as r,P as s,St as t,je as u};