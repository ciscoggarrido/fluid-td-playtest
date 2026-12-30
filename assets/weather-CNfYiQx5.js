//# allFunctionsCalledOnLoad
import{n as e,r as t}from"./three.module-CZOQEqxN.js";import{n}from"./wind-BTusD0r-.js";import{t as r}from"./Pass-1SyHT_ae.js";import{F as i,Rn as a,Yt as o,ar as s,do as c,io as l,jr as u,ro as d,ta as ee,zi as f}from"./three.core-DYovrwfO.js";import{i as p,t as m}from"./shader-noise-BpngFJIe.js";var h=new u(2,2).deleteAttribute(`normal`);function g(e,t,n){let r=e.getRenderTarget();e.setRenderTarget(n);try{return e.compileAsync(new s(h,t),new i)}finally{e.setRenderTarget(r)}}function _(e,t){let[n]=t.passes,r=n.enabled,i=e.render,a=[];n.enabled=!1,e.render=(t,n)=>{a.push(e.compileAsync(t,n))};try{t.render(0)}finally{e.render=i,n.enabled=r}return Promise.all(a)}function v(e,t,n){y=b(n);let r=new c(1,1),a=e.getRenderTarget();e.setRenderTarget(r);try{return e.compileAsync(t,new i,n)}finally{e.setRenderTarget(a),r.dispose()}}var y=0,b=e=>{let t=0;return e.traverseVisible(e=>{t+=Number(!!e.isPointLight)}),t};function x(e){let t=b(e);t!==y&&console.warn(`The ground's shaders were built for ${y} lamps, and the match has ${t}`)}var S=`
${m(`cloudHash`)}
${p(`cloudNoise`,`cloudHash`)}
float cloudDensity(vec2 q) {
  q += 1.1 * vec2(cloudNoise(q * .43 + 3.1), cloudNoise(q * .43 + 7.7));
  return .58 * cloudNoise(q) + .28 * cloudNoise(q * 2.11 + 11.3) + .14 * cloudNoise(q * 4.37 + 23.9);
}
`,C=4,w=2048,T=12,E=new c(1,1,{type:o,format:f,depthBuffer:!1,minFilter:a,magFilter:a}),D=E.texture;D.name=`Cloud layer`,D.isRenderTargetTexture=!1,D.clone=()=>D;var O={x:0,y:0,z:1,w:1},k=new l(0,0,1,0),A=new r(new ee({name:`Cloud layer`,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{stretch:{value:k}},vertexShader:`void main() { gl_Position = vec4(position.xy, 1., 1.); }`,fragmentShader:`uniform vec4 stretch;\n${S}
void main() { gl_FragColor = vec4(cloudDensity((stretch.xy + gl_FragCoord.xy * stretch.z) * stretch.w) - .5, 0., 0., 1.); }`})),j=0,M=new WeakMap;function te(e,t){let n=Math.min(C,w/(Math.max(e,t)+172));E.setSize(Math.ceil((e+172)*n),Math.ceil((t+172)*n)),k.set(0,0,1/n,0),O.z=n/E.width,O.w=n/E.height}function ne(e,t,n){let r=k.z,i=e-E.width*r/2,a=t-E.height*r/2;(n.z!==k.w||Math.abs(i-k.x)>T||Math.abs(a-k.y)>T)&&(k.set(Math.round(i/r)*r,Math.round(a/r)*r,r,n.z),j++),O.x=n.x-k.x,O.y=n.y-k.y}var re=e=>g(e,A.material,E);function ie(e){if(!j||M.get(e)===j)return;M.set(e,j);let t=e.getRenderTarget();e.setRenderTarget(E),A.render(e),e.setRenderTarget(t)}var N={x:0,y:0,z:1/36,w:0},P={x:.6,y:.08,z:60,w:0},F={x:0,y:0,z:0,w:0},I={x:0,y:0,z:0,w:0},L={x:0,y:1,z:0,w:0},R={x:0,y:0,z:0,w:0},z={cloudShadow:{value:N},cloudForm:{value:P},meadowWeather:{value:F},shipShadow:{value:I},shipShade:{value:L},coreBeat:{value:R},cloudLayer:{value:D},cloudWindow:{value:O}},B=`
uniform vec4 shipShadow, shipShade;
float shipDark = 0.;
float shipBox(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
float shipOver(vec2 q) {
  if (shipShade.x <= 0.) return 0.;
  vec2 d = q - shipShadow.xy, p = vec2(abs(d.x * shipShadow.w - d.y * shipShadow.z), dot(d, shipShadow.zw));
  float hull = max(p.x - mix(14., 9., smoothstep(-24., 8., p.y)), abs(p.y + 8.) - 34.);
  float head = shipBox(p - vec2(0., 31. - .14 * p.x), vec2(28., 6.)) - 4., engines = shipBox(p - vec2(15.5, -37.), vec2(4.5, 6.)) - 1.;
  return shipShade.x * (1. - smoothstep(-shipShade.y, shipShade.y, min(hull, min(head, engines))));
}
`,V=`
uniform vec4 coreBeat;
float beatLit = 0.;
float beatOver(vec2 p) {
  if (coreBeat.w <= 0.) return 0.;
  float d = length(p - coreBeat.xy) - coreBeat.z;
  return coreBeat.w * (d > 0. ? exp(-1.4 * d * d) : .72 * exp(d / 1.5) + .28 * exp(d / 9.));
}
`,H=e=>B+V+`
uniform vec4 cloudForm;
float cloudLightWorld(vec3 world, vec3 sun) {
  vec2 q = world.xz + sun.xz * (cloudForm.z - world.y) / max(sun.y, .2);
  float n = ${e}, left = 1. - cloudForm.w * smoothstep(cloudForm.x - cloudForm.y, cloudForm.x + cloudForm.y, n);
  if (shipShade.z <= 0.) return left;
  shipDark = shipOver(q); beatLit = beatOver(world.xz);
  return left * (1. - shipDark) * (1. - .6 * beatLit);
}
`,U=`uniform vec4 cloudShadow;`+H(`cloudDensity((q + cloudShadow.xy) * cloudShadow.z)`),W=`
uniform sampler2D cloudLayer;
uniform vec4 cloudWindow;`+H(`textureLod(cloudLayer, (q + cloudWindow.xy) * cloudWindow.zw, 0.).r + .5`),G=`defined( STANDARD ) || defined( PHONG ) || defined( LAMBERT ) || defined( TOON )`,K=`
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
`,q=S+`uniform vec4 meadowWeather;
`+K,J=S+`uniform vec4 meadowWeather;
#if ${G}
#ifdef CLOUDS_ANYWHERE
${U}
#else
${W}
#endif
/** Sun left at a point (view space) once the cloud layer has taken its share. */
float cloudLight(vec3 viewPosition, vec3 viewToSun) {
  vec3 world = (viewPosition - viewMatrix[3].xyz) * mat3(viewMatrix);
  return cloudLightWorld(world, viewToSun * mat3(viewMatrix));
}
#else
float cloudLight(vec3 viewPosition, vec3 viewToSun) { return 1.; }
#endif
`+K,Y=!1;function ae(){if(Y)return;Y=!0;let n=e,r=n.lights_fragment_begin,i=r.indexOf(`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`),a=r.indexOf(`#if ( NUM_RECT_AREA_LIGHTS > 0 )`,i),o=r.indexOf(`RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );`,i);if(i<0||a<0||o<0||o>a)throw Error(`Cloud shadows: unexpected directional light loop`);n.lights_fragment_begin=r.slice(0,o)+`#if ( UNROLLED_LOOP_INDEX == 0 )
		directLight.color *= cloudLight( geometryPosition, directLight.direction );
		#endif
		`+r.slice(o)+`
#if defined( RE_IndirectDiffuse ) && ( ${G} )
	irradiance *= 1. - .5 * shipDark;
	irradiance *= 1. - .6 * beatLit;
	totalEmissiveRadiance += beatLit * vec3(.05, .36, .62);
#endif
`,n.lights_pars_begin+=J;let s=t;for(let e of[`standard`,`physical`,`lambert`,`phong`,`toon`])Object.assign(s[e].uniforms,z)}var X={value:new d(0,1,0)};function oe(e){let{cloudShadow:t,cloudForm:n,shipShadow:r,shipShade:i,coreBeat:a}=z;if(Object.assign(e.uniforms,{cloudShadow:t,cloudForm:n,shipShadow:r,shipShade:i,coreBeat:a,cloudSun:X}),e.vertexShader=`varying vec3 seaWorld;
`+e.vertexShader.replace(`p = position.xz;`,`p = position.xz;
  seaWorld = (modelMatrix * vec4(position, 1.)).xyz;`),e.fragmentShader=S+U+`uniform vec3 cloudSun;
varying vec3 seaWorld;
`+e.fragmentShader.replace(`gl_FragColor = vec4(water,1.);`,`water *= 1. - (1. - cloudLightWorld(seaWorld, cloudSun)) * vec3(.85, .75, .6);
  water *= 1. - .4 * shipDark;
  water += beatLit * vec3(.05, .5, .62);
  gl_FragColor = vec4(water,1.);`),!e.vertexShader.includes(`seaWorld =`)||!e.fragmentShader.includes(`cloudLightWorld(seaWorld`))throw Error(`Cloud shadows: unexpected sea shader`);e.needsUpdate=!0}function Z(e){let t=Math.min(.95,Math.max(.05,e));return Q+se*(.5-t)+ce*(.5-t)**3}var Q=.5,se=.373,ce=.576;function le(e,t){N.z=1/(e.cloudSize*2),P.x=Z(e.cloudCover),P.y=e.cloudSoftness,P.w=e.cloudShade;let r=Math.hypot(e.cloudDrift[0],e.cloudDrift[1])*2*t;N.x=-n.x*r,N.y=-n.y*r,F.x=e.groundVariation;let i=X.value,a=(P.z-20)/Math.max(i.y,.2);ne(i.x*a+N.x,i.z*a+N.y,N)}function ue(e){if(L.x=e?.takes??0,$(),!e)return;let t=X.value,n=(P.z-e.at.y)/Math.max(t.y,.2);L.y=e.soft,I.x=e.at.x+t.x*n,I.y=e.at.z+t.z*n,I.z=e.way[0]/e.square,I.w=e.way[1]/e.square}function de(e){R.w=e?.bright??0,$(),e&&(R.x=e.at.x,R.y=e.at.z,R.z=e.far)}var $=()=>{L.z=+(L.x>0||R.w>0)};export{g as _,Z as a,x as b,de as c,z as d,re as f,te as g,ie as h,X as i,le as l,O as m,q as n,ae as o,D as p,B as r,ue as s,G as t,oe as u,_ as v,v as y};