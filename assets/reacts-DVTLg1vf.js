//# allFunctionsCalledOnLoad
import{lt as e}from"./surface-C4hrLLwt.js";import{$r as t,A as n,Yt as r,an as i,ar as a,ft as o,in as s,io as c,mt as ee,no as te,qt as ne,ro as l,ta as u,tr as d}from"./three.core-DYovrwfO.js";import{a as re}from"./polish-C-6bFKgB.js";import{i as f,o as p,r as m,t as h}from"./cloud-layer-D2SJCwU_.js";import{n as ie,r as ae}from"./three.module-DywH7xFp.js";import{n as g}from"./wind-DZHt4ymH.js";var _=1024,v=Math.fround,y=e=>Float32Array.from({length:_},(t,n)=>e(n<_/2?n:n-_)),b=2048,x=Uint16Array.from({length:2049},(e,t)=>ee.toHalfFloat(t/b)),S=e=>y(t=>{let n=v(t*v(e));return n-Math.floor(n)});function oe(){let e=S(.1031),t=S(.103),n=S(.0973),r=new Uint16Array(_*_);for(let i=0,a=0;i<_;i++)for(let o=0;o<_;o++,a++){let s=v(v(v(e[o]*v(t[i]+v(33.33)))+v(t[i]*v(n[o]+v(33.33))))+v(n[o]*v(e[o]+v(33.33)))),c=v(v(v(e[o]+s)+v(t[i]+s))*v(n[o]+s));r[a]=x[b*(c-Math.floor(c))+.5|0]}return r}function C(){let e=S(123.34),t=S(456.21),n=new Uint16Array(_*_);for(let r=0,i=0;r<_;r++){let a=t[r],o=v(a*v(a+v(45.32)));for(let t=0;t<_;t++,i++){let r=v(v(e[t]*v(e[t]+v(45.32)))+o),s=v(v(e[t]+r)*v(a+r));n[i]=x[b*(s-Math.floor(s))+.5|0]}}return n}function w(e,n){let i=new Uint16Array(4*_*_),a=1023;for(let e=0,t=0;e<_;e++){let r=e*_,o=(e+1&a)*_;for(let e=0;e<_;e++,t+=4){let s=e+1&a;i[t]=n[r+e],i[t+1]=n[r+s],i[t+2]=n[o+e],i[t+3]=n[o+s]}}let s=new o(i,_,_,t,r);return s.name=e,s.needsUpdate=!0,s}var se,ce,le=()=>({cloudGrid:{value:se??=w(`Cloud noise`,oe())}}),ue=()=>({gritGrid:{value:ce??=w(`Grit noise`,C())}}),T=(e,t)=>`
uniform highp sampler2D ${t};
float ${e}(vec2 p) {
  vec2 i = floor(p), f = p - i;
  f = f * f * (3. - 2. * f);
  vec4 h = texelFetch(${t}, ivec2(i) & 1023, 0);
  vec2 along = mix(h.xz, h.yw, f.x);
  return mix(along.x, along.y, f.y);
}
`,E={x:0,y:0,z:1/36,w:0},D={x:.6,y:.08,z:60,w:0},O={x:0,y:0,z:0,w:0},k={cloudShadow:{value:E},cloudForm:{value:D},meadowWeather:{value:O},cloudLayer:{value:m},cloudWindow:{value:f}},A=e=>`
uniform vec4 cloudForm;
float cloudLightWorld(vec3 world, vec3 sun) {
  vec2 q = world.xz + sun.xz * (cloudForm.z - world.y) / max(sun.y, .2);
  float n = ${e};
  return 1. - cloudForm.w * smoothstep(cloudForm.x - cloudForm.y, cloudForm.x + cloudForm.y, n);
}
`,j=`uniform vec4 cloudShadow;`+A(`cloudDensity((q + cloudShadow.xy) * cloudShadow.z)`),de=`
uniform sampler2D cloudLayer;
uniform vec4 cloudWindow;`+A(`textureLod(cloudLayer, (q + cloudWindow.xy) * cloudWindow.zw, 0.).r + .5`),M=`defined( STANDARD ) || defined( PHONG ) || defined( LAMBERT ) || defined( TOON )`,N=h+`
uniform vec4 meadowWeather;
#if ${M}
#ifdef CLOUDS_ANYWHERE
${j}
#else
${de}
#endif
/** Sun left at a point (view space) once the cloud layer has taken its share. */
float cloudLight(vec3 viewPosition, vec3 viewToSun) {
  vec3 world = (viewPosition - viewMatrix[3].xyz) * mat3(viewMatrix);
  return cloudLightWorld(world, viewToSun * mat3(viewMatrix));
}
#else
float cloudLight(vec3 viewPosition, vec3 viewToSun) { return 1.; }
#endif
#define MEADOW_MACRO
/** Broad patches in the grass, p in blocks: -1 cool and darker, +1 warm and lighter. */
float meadowPatch(vec2 p) {
  vec2 q = p / 21.;
  q += .9 * vec2(cloudNoise(q * .7 + 5.3), cloudNoise(q * .7 + 9.1));
  float n = .66 * cloudNoise(q) + .34 * cloudNoise(q * 2.3 + 17.2);
  return clamp((n - .5) * 3.3, -1., 1.);
}
/** Multiplies the grass colour; 1 where the variation is off. */
vec3 meadowMacro(vec2 p) {
  if (meadowWeather.x <= 0.) return vec3(1.);
  float m = meadowPatch(p) * meadowWeather.x;
  return m < 0. ? mix(vec3(1.), vec3(.74, .85, .94), -m) : mix(vec3(1.), vec3(1.09, 1.07, .94), m);
}
`,P=!1;function F(){if(P)return;P=!0;let e=ie,t=e.lights_fragment_begin,n=t.indexOf(`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`),r=t.indexOf(`#if ( NUM_RECT_AREA_LIGHTS > 0 )`,n),i=t.indexOf(`RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );`,n);if(n<0||r<0||i<0||i>r)throw Error(`Cloud shadows: unexpected directional light loop`);e.lights_fragment_begin=t.slice(0,i)+`#if ( UNROLLED_LOOP_INDEX == 0 )
		directLight.color *= cloudLight( geometryPosition, directLight.direction );
		#endif
		`+t.slice(i),e.lights_pars_begin+=N;let a=ae;for(let e of[`standard`,`physical`,`lambert`,`phong`,`toon`])Object.assign(a[e].uniforms,k)}var I={value:new l(0,1,0)};function L(e){if(Object.assign(e.uniforms,{cloudShadow:k.cloudShadow,cloudForm:k.cloudForm,cloudSun:I}),e.vertexShader=`varying vec3 seaWorld;
`+e.vertexShader.replace(`p = position.xz;`,`p = position.xz;
  seaWorld = (modelMatrix * vec4(position, 1.)).xyz;`),e.fragmentShader=h+j+`uniform vec3 cloudSun;
varying vec3 seaWorld;
`+e.fragmentShader.replace(`gl_FragColor = vec4(water,1.);`,`water *= 1. - (1. - cloudLightWorld(seaWorld, cloudSun)) * vec3(.85, .75, .6);
  gl_FragColor = vec4(water,1.);`),!e.vertexShader.includes(`seaWorld =`)||!e.fragmentShader.includes(`cloudLightWorld(seaWorld`))throw Error(`Cloud shadows: unexpected sea shader`);e.needsUpdate=!0}function R(e){let t=Math.min(.95,Math.max(.05,e));return z+B*(.5-t)+V*(.5-t)**3}var z=.5,B=.373,V=.576;function H(e,t){E.z=1/(e.cloudSize*2),D.x=R(e.cloudCover),D.y=e.cloudSoftness,D.w=e.cloudShade;let n=Math.hypot(e.cloudDrift[0],e.cloudDrift[1])*2*t;E.x=-g.x*n,E.y=-g.y*n,O.x=e.groundVariation;let r=I.value,i=(D.z-20)/Math.max(r.y,.2);p(r.x*i+E.x,r.z*i+E.y,E)}var U=re&&!!globalThis.document&&e(location.search),fe={sunColor:0xffd9a6,sunIntensity:4.35,skyColor:8825343,groundColor:0xdcae8c,fillIntensity:1.2},pe={cloudShade:.86,cloudCover:.32,cloudSize:22,cloudSoftness:.1,cloudDrift:[1,.4],lowHaze:0,farHaze:0},me={airOn:{value:new c(.9,.3,.16,0)},airLay:{value:new c(.42,.3,1,0)},airView:{value:new c(0,-1,0,100)},airLand:{value:new te(200,120)},airClock:{value:0},airFalls:{value:new c(0,0,0,0)},airEye:{value:new l},airPool:{value:null},airPoolBox:{value:new c(0,0,0,0)},airBase:{value:null},airBaseBox:{value:new c(0,0,0,0)},airCalm:{value:0},airWind:{value:g},airSun:I,cloudLayer:{value:m},cloudWindow:{value:f},cloudForm:k.cloudForm,...U?le():{}},he=T(`cloudNoise`,`cloudGrid`)+`
uniform vec4 airOn, airLay, airView;
uniform vec2 airLand;
uniform float airClock;
uniform vec4 airFalls;
uniform vec3 airEye;
uniform vec2 airWind;
uniform vec3 airSun;
uniform sampler2D cloudLayer;
uniform vec4 cloudWindow;
uniform vec4 cloudForm;
uniform sampler2D airPool;
uniform vec4 airPoolBox;
uniform sampler2D airBase;
uniform vec4 airBaseBox;
uniform float airCalm;
const float AIR_SEA = -.34, AIR_LEAST = .0002;
// How much of this air there is at a place: none over dense goo.
float airFree(vec2 p) { return 1. - smoothstep(.20, .75, textureLod(airPool, (p + airPoolBox.xy) * airPoolBox.zw, 0.).r); }
float airBank(vec2 p) {
  vec2 drift = airWind * airClock;
  vec2 q = (p - drift * 1.1) / 62.;
  q += .7 * vec2(cloudNoise(q * .7 + 2.7), cloudNoise(q * .7 + 8.3));
  // Drawn out along the wind, as thin sheets are.
  q = vec2(dot(q, airWind) * .55, dot(q, vec2(-airWind.y, airWind.x)));
  return .62 * cloudNoise(q) + .27 * cloudNoise(q * 2.3 - drift * .006) + .11 * cloudNoise(q * 5.3 + drift * .012);
}
vec3 airOver(vec3 rgb, vec3 at) {
  if (airOn.w <= 0.) return rgb;
  vec3 ray = at - airEye;
  float far = length(ray);
  ray /= far;
  // How far out at sea, from the edge of the land's own oval.
  float out_ = max(0., length(at.xz / airLand) - .82) * min(airLand.x, airLand.y);
  float away = 1. - exp(-out_ / 95.);
  // The distance takes contrast and warmth first.
  vec3 pale = mix(vec3(.04,.40,.50), vec3(.16,.66,.74), away);
  rgb = mix(rgb, pale, airOn.w * airOn.y * away * away);
  vec2 over = at.xz + airSun.xz * (cloudForm.z - at.y) / max(airSun.y, .2);
  float sun = 1. - smoothstep(cloudForm.x - .1, cloudForm.x + .08, textureLod(cloudLayer, (over + cloudWindow.xy) * cloudWindow.zw, 0.).r + .5);
  float bright = dot(rgb, vec3(.2126, .7152, .0722));
  // On the goo air would only be grey: dark things take less of it.
  float free_ = airFree(at.xz);
  float seen = smoothstep(.012, .11, bright) * free_;
  // Sun that has come through leaves and thin cloud: pools of it, warm, with cool deep green between them.
  float land = smoothstep(.2, 1.2, at.y);
  // The player's base: x in it, y a building, z close beside one.
  vec3 base = airCalm * textureLod(airBase, (at.xz + airBaseBox.xy) * airBaseBox.zw, 0.).rgb;
  // A cloud lets some of it through too, so that no shore lies in one flat grey.
  float open_ = sun;
  if (land > 0.) {
    vec2 spot = (over - airWind * airClock * .5) / 11.;
    spot += .45 * vec2(cloudNoise(spot * 1.3 + 3.), cloudNoise(spot * 1.3 + 7.));
    float pool = smoothstep(.34, .68, .68 * cloudNoise(spot) + .32 * cloudNoise(spot * 2.3 + 11.));
    sun = mix(sun, mix(.55, 1., sun) * pool, land);
  }
  // One even daylight over a base: hardly a pool, and a cloud only dims it.
  sun = mix(sun, .52, .78 * base.x);
  rgb *= 1. + .42 * base.x * (1. - open_);
  // White stays white on a building, and the ground at its foot is darker, so that its outline reads.
  float grey = dot(rgb, vec3(.2126, .7152, .0722));
  rgb = mix(rgb, max(vec3(0.), grey + 1.12 * (rgb - grey)), base.y);
  rgb *= 1. - .30 * base.z * (1. - base.y);
  rgb *= mix(vec3(1.), mix(mix(vec3(.72, .88, .95), vec3(1.27, 1.17, .93), sun), vec3(1.30, 1.36, 1.60), .9 * base.y), free_ * airOn.w * airLay.z * mix(.3, 1., seen) * mix(.15, 1., land));
  // Layers: the top of the picture is further off than its foot, and low ground lies under more air than a high shelf.
  float depth = smoothstep(.96, 1.42, far * dot(ray, airView.xyz) / airView.w);
  float deep = exp(-max(0., at.y) / 5.);
  float layer = 1. - (1. - .8 * depth) * (1. - .18 * deep * (.3 + depth));
  layer *= mix(.3, 1., land);
  rgb = mix(rgb, mix(vec3(.05, .30, .30), vec3(.42, .60, .40), sun), airOn.w * airLay.x * layer * (1. - .85 * base.y) * mix(.45, 1., open_) * mix(.06, 1., seen));
  // Mist has a height: look it up where the ray enters it, so that banks lie over the water, and rocks stand out of them.
  float low = exp(-max(0., at.y - AIR_SEA) / 2.6);
  vec2 top = at.xz - ray.xz / max(-ray.y, .2) * max(0., 3. - at.y);
  float bank = smoothstep(34., 130., out_);
  if (bank * low > AIR_LEAST) bank *= .06 + .94 * smoothstep(.40, .92, airBank(top));
  float falls = airFalls.w > 0. ? exp(-dot(at.xz - airFalls.xz, at.xz - airFalls.xz) / (airFalls.w * airFalls.w))
    * exp(-max(0., at.y - airFalls.y) / 5.) : 0.;
  if (falls > AIR_LEAST) falls *= .75 + .75 * airBank(top * 3.1 + airWind * airClock * 2.);
  float mist = 1. - (1. - airOn.x * bank * low) * (1. - .8 * airOn.x * falls);
  // Wisps over the low land.
  float wisp = airLay.y * exp(-max(0., at.y - 3.) / 5.) * (1. - .8 * base.x) * mix(.3, 1., open_) * mix(.04, 1., seen);
  if (wisp > AIR_LEAST) {
    vec2 lane = (at.xz - ray.xz / max(-ray.y, .2) * max(0., 7. - at.y) - airWind * airClock * 1.9) / 34.;
    lane += .5 * vec2(cloudNoise(lane * .9 + 5.1), cloudNoise(lane * .9 + 1.7));
    lane = vec2(dot(lane, airWind) * .42, dot(lane, vec2(-airWind.y, airWind.x)));
    wisp *= smoothstep(.50, .84, .7 * cloudNoise(lane) + .3 * cloudNoise(lane * 2.7 + 3.));
  }
  mist = 1. - (1. - mist) * (1. - wisp);
  rgb = mix(rgb, mix(vec3(.38,.76,.82), mix(vec3(.56,.88,.88), vec3(.74,.88,.76), land), sun), airOn.w * mist);
  // Sun in the air: how much of it the last stretch of the ray goes through. A gap in the clouds is a slanted column.
  float lit = 0.;
  vec3 step_ = -ray * (30. / 6.) / max(-ray.y, .35);
  vec3 p = at + step_ * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584))));
  for (int i = 0; i < 6; i++) {
    vec2 q = p.xz + airSun.xz * (cloudForm.z - p.y) / max(airSun.y, .2);
    float n = textureLod(cloudLayer, (q + cloudWindow.xy) * cloudWindow.zw, 0.).r + .5;
    float open = 1. - smoothstep(cloudForm.x - .16, cloudForm.x + .02, n);
    if (open > 0.) {
      // Thin places in the cloud: the shafts.
      float shaft = cloudNoise(q * .16 + 4.) * .62 + cloudNoise(q * .43 + 9.) * .38;
      lit += open * mix(.1, 1.6, smoothstep(.46, .74, shaft)) * exp(-max(0., p.y) / 26.);
    }
    p += step_;
  }
  return rgb + airOn.w * airOn.z * (1. - .8 * max(base.x, base.y)) * (lit / 6.) * mix(vec3(.10, .34, .34), vec3(1., .80, .50), smoothstep(-.2, .6, at.y)) * mix(.2, 1., seen);
}
// AIR END
`,ge=U&&new URLSearchParams(location.search).get(`react`)!==`0`,W={rings:10,dust:10,drops:6},G={ring:1,dust:1.1,drop:5},_e=1.5,K=e=>({value:Array.from({length:e},()=>new c)}),q={grassRings:K(W.rings),seaDrops:K(W.drops)},J=K(W.dust),Y={value:new Float32Array(W.dust)},ve=`
  uniform vec4 grassRings[${W.rings}];
  vec3 grassRing(vec2 at){
    vec3 sum=vec3(0.);
    for(int i=0;i<${W.rings};i++){
      vec4 ring=grassRings[i];
      if(ring.w<=0.)continue;
      vec2 to=at-ring.xy;
      float r=length(to), d=r-ring.z;
      if(abs(d)>3.)continue;
      float crest=exp(-d*d/.32), back=exp(-(d+1.35)*(d+1.35)/.5);
      sum+=ring.w*vec3(to/max(r,.2)*(1.2*crest-.5*back),crest-.45*back);
    }
    return sum;
  }
`,ye=`
uniform vec4 seaDrops[${W.drops}];
vec3 seaRings(vec2 at){
  vec3 sum=vec3(0.);
  for(int i=0;i<${W.drops};i++){
    vec4 drop=seaDrops[i];
    if(drop.w<=0.)continue;
    vec2 to=(at-drop.xy)/(${2 .toFixed(1)}*drop.w);
    float r=length(to), age=drop.z, R=1.55*age;
    if(r>R+1.5)continue;
    float off=(r-R*.72)/(.25+.42*age), s=sin((r-R)*9.5*(1.-.09*age));
    float f=exp(-off*off-.34*age)*smoothstep(0.,.12,age)*(1.-smoothstep(3.6,${G.drop.toFixed(1)},age));
    sum+=vec3(to/max(r,.05)*s,max(0.,s))*f;
  }
  return sum;
}
`;function X(e,t,n,r){if(e.length>=t){let t=0,i=e=>e.power*(1-e.age/n);if(e.forEach((n,r)=>{i(n)<i(e[t])&&(t=r)}),i(e[t])>r.power)return;e.splice(t,1)}e.push(r)}var be={siege:1,artillerista:1,carpet:.9,missile:.8,railgun:.9,bastion:.8,mortar:.75,turret:.5,gatling:.4},xe=class{rings=[];dust=[];drops=[];group=new ne;fired=new Map;rested=new Map;seen=new Map;clock=0;ground;sea;constructor(e,t=-.34){this.ground=e,this.sea=t,this.group.name=`Drowned country / dust and spray`,this.group.add(Se(),Ce(t))}ring(e,t=1,n=1){X(this.rings,W.rings,G.ring,{...e,y:0,age:0,size:n,power:t})}land(e,t){X(this.dust,W.dust,G.dust,{...e,age:0,size:t,power:1}),this.ring(e,.8,t)}splash(e,t=1){X(this.drops,W.drops,G.drop,{...e,y:this.sea,age:0,size:t,power:t})}shot(e,t,n,r=1){this.clock-(this.rested.get(e)??-1.5)<_e||(this.rested.set(e,this.clock),this.ring(t,n,r))}set(e){let t=!this.fired.size,n=new Map(e.nodes.map(e=>[e.id,e]));for(let r of[...e.strikes??[],...e.pitches??[],...e.compacts??[],...e.artillery??[],...e.mortars??[]]){let e=`kind`in r?r.kind:`mortar`,i=e+r.id,a=this.fired.get(i),o=n.get(r.id);if(this.fired.set(i,r.shots),a!==void 0&&r.shots>a&&o&&e!==`bomber`&&e!==`drift`&&this.shot(r.id,o,be[e]??.45),`kind`in r)for(let e of r.impacts){let n=i+`:`+e.id,r=this.seen.has(n);this.seen.set(n,this.clock),r||t||(this.ground(e.x,e.z)<this.sea?this.splash(e,Math.min(1.6,.6+e.radius*.2)):this.ring(e,Math.min(1,.35+.16*e.radius),Math.min(3,e.radius*.5)))}}if(this.seen.size>300)for(let[e,t]of this.seen)this.clock-t>5&&this.seen.delete(e)}update(e,t=!1){this.clock+=e;for(let[n,r]of[[this.rings,G.ring],[this.dust,G.dust],[this.drops,G.drop]]){for(let t of n)t.age+=e;for(let e=n.length-1;e>=0;e--)(t||n[e].age>=r)&&n.splice(e,1)}q.grassRings.value.forEach((e,t)=>{let n=this.rings[t];n?e.set(n.x/2,n.z/2,n.size/2+3*(1-Math.exp(-2.8*n.age)),n.power*(1-d.smoothstep(n.age,.3,G.ring))):e.w=0}),q.seaDrops.value.forEach((e,t)=>{let n=this.drops[t];n?e.set(n.x,n.z,n.age,n.size):e.w=0}),J.value.forEach((e,t)=>{let n=this.dust[t];n&&e.set(n.x,n.y,n.z,n.age),Y.value[t]=n?.size??0}),this.group.children[0].visible=!!this.dust.length,this.group.children[1].visible=!!this.drops.length}reset(){this.rings.length=this.dust.length=this.drops.length=0,this.fired.clear(),this.rested.clear(),this.seen.clear()}};function Z(e,t){let r=new i,a=new Float32Array(e*t*4),o=7,c=()=>(o=Math.imul(o^o>>>15,739982445)+0x9e3779b9|0,((o^o>>>13)>>>0)/4294967296);for(let n=0;n<e*t;n++)a.set([Math.floor(n/t),n%t/t,c(),c()],n*4);return r.setAttribute(`position`,new n(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute(`own`,new s(a,4)),r.instanceCount=e*t,r}var Q=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`;function $(e,t){let n=new a(e,t);return n.name=t.name,n.frustumCulled=!1,n.raycast=()=>{},n.visible=!1,n}function Se(){let e=$(Z(W.dust,40),new u({name:`Drowned country / dust`,transparent:!0,depthWrite:!1,uniforms:{dustAt:J,dustSize:Y},vertexShader:`
      attribute vec4 own;
      uniform vec4 dustAt[${W.dust}];
      uniform float dustSize[${W.dust}];
      varying vec2 at;
      varying float shown, seed;
      void main(){
        int slot=int(own.x+.5);
        vec4 ring=dustAt[slot];
        float wide=dustSize[slot], age=ring.w;
        at=position.xy; seed=own.z*17.+own.w;
        shown=.80*(1.-smoothstep(.30,1.05,age))*smoothstep(0.,.05,age);
        gl_Position=vec4(2.,2.,2.,1.);
        if(wide<=0.||shown<=.003)return;
        float turn=6.2832*(own.y+.02*own.z), go=1.-exp(-3.6*age), size=(.72+.50*own.w)*(.70+1.05*smoothstep(0.,.8,age))*mix(.85,1.25,clamp((wide-1.)/5.,0.,1.));
        // A square building pushes it out from its walls, further out it is round.
        vec2 dir=vec2(cos(turn),sin(turn));
        vec2 from=dir*wide/max(abs(dir.x),abs(dir.y));
        vec2 p=mix(from,dir*wide*1.15,go)+dir*(2.6+1.3*own.z)*go;
        vec4 view=viewMatrix*modelMatrix*vec4(ring.x+p.x,ring.y+size*.45,ring.z+p.y,1.);
        view.xy+=position.xy*size*vec2(1.25,.80);
        // Towards the eye by its own size, or the ground would cut it in a straight line.
        view.xyz*=1.-(size*.8+1.4)/length(view.xyz);
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      varying vec2 at;
      varying float shown, seed;
      void main(){
        // A puff is a heap of round lumps, each lit from the upper right.
        float body=0., light=0.;
        for(int i=0;i<6;i++){
          float a=float(i)*1.2566+seed*6., r=i==5?0.:.38+.10*sin(seed*31.+float(i)*2.4), wide=i==5?.62:.46+.10*sin(seed*13.+float(i)*4.1);
          vec2 o=(at-r*vec2(cos(a),sin(a)))/wide;
          float in_=1.-dot(o,o);
          if(in_<=0.)continue;
          body=1.-(1.-body)*(1.-.85*smoothstep(0.,.85,in_));
          light=max(light,(.5+.5*dot(vec3(o,sqrt(in_)),vec3(.50,.62,.60)))*smoothstep(-.1,.5,in_));
        }
        if(body<=0.)discard;
        vec3 colour=mix(vec3(.36,.22,.12),vec3(.90,.66,.38),smoothstep(.30,.95,light));
        gl_FragColor=vec4(colour,body*shown);${Q}
      }`}));return e.renderOrder=40,e}function Ce(e){let t=$(Z(W.drops,16),new u({name:`Drowned country / spray`,transparent:!0,depthWrite:!1,uniforms:{seaDrops:q.seaDrops},vertexShader:`
      attribute vec4 own;
      uniform vec4 seaDrops[${W.drops}];
      varying vec2 at;
      void main(){
        vec4 drop=seaDrops[int(own.x+.5)];
        at=position.xy;
        gl_Position=vec4(2.,2.,2.,1.);
        float age=drop.z, up=(4.6+4.2*own.w)*sqrt(drop.w), high=up*age-9.*age*age;
        if(drop.w<=0.||high<0.)return;
        float turn=6.2832*(own.y+.05*own.z), out_=(.25+(1.3+2.1*own.z)*age)*sqrt(drop.w);
        vec4 view=viewMatrix*modelMatrix*vec4(drop.x+cos(turn)*out_,${e.toFixed(2)}+high,drop.y+sin(turn)*out_,1.);
        view.xy+=position.xy*(.10+.13*own.z)*sqrt(drop.w);
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      varying vec2 at;
      void main(){
        float r=dot(at,at);
        if(r>1.)discard;
        gl_FragColor=vec4(vec3(.86,1.02,1.05),.95*(1.-smoothstep(.55,1.,r)));${Q}
      }`}));return t.renderOrder=41,t}export{k as _,ge as a,pe as c,M as d,I as f,L as g,H as h,q as i,U as l,F as m,xe as n,fe as o,R as p,ye as r,he as s,ve as t,me as u,T as v,ue as y};