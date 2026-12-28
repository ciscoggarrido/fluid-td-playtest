//# allFunctionsCalledOnLoad
import{n as e,r as t}from"./three.module-DywH7xFp.js";import{ro as n}from"./three.core-DYovrwfO.js";import{n as r}from"./wind-BTusD0r-.js";import{i,o as a,r as o,t as s}from"./cloud-layer-BMDCxWmJ.js";var c={x:0,y:0,z:1/36,w:0},l={x:.6,y:.08,z:60,w:0},u={x:0,y:0,z:0,w:0},d={x:0,y:0,z:0,w:0},f={x:0,y:1,z:0,w:0},p={x:0,y:0,z:0,w:0},m={cloudShadow:{value:c},cloudForm:{value:l},meadowWeather:{value:u},shipShadow:{value:d},shipShade:{value:f},coreBeat:{value:p},cloudLayer:{value:o},cloudWindow:{value:i}},h=`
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
`,g=`
uniform vec4 coreBeat;
float beatLit = 0.;
float beatOver(vec2 p) {
  if (coreBeat.w <= 0.) return 0.;
  float d = length(p - coreBeat.xy) - coreBeat.z;
  return coreBeat.w * (d > 0. ? exp(-1.4 * d * d) : .72 * exp(d / 1.5) + .28 * exp(d / 9.));
}
`,_=e=>h+g+`
uniform vec4 cloudForm;
float cloudLightWorld(vec3 world, vec3 sun) {
  vec2 q = world.xz + sun.xz * (cloudForm.z - world.y) / max(sun.y, .2);
  float n = ${e}, left = 1. - cloudForm.w * smoothstep(cloudForm.x - cloudForm.y, cloudForm.x + cloudForm.y, n);
  if (shipShade.z <= 0.) return left;
  shipDark = shipOver(q); beatLit = beatOver(world.xz);
  return left * (1. - shipDark) * (1. - .6 * beatLit);
}
`,v=`uniform vec4 cloudShadow;`+_(`cloudDensity((q + cloudShadow.xy) * cloudShadow.z)`),y=`
uniform sampler2D cloudLayer;
uniform vec4 cloudWindow;`+_(`textureLod(cloudLayer, (q + cloudWindow.xy) * cloudWindow.zw, 0.).r + .5`),b=`defined( STANDARD ) || defined( PHONG ) || defined( LAMBERT ) || defined( TOON )`,x=`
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
`,S=s+`uniform vec4 meadowWeather;
`+x,C=s+`uniform vec4 meadowWeather;
#if ${b}
#ifdef CLOUDS_ANYWHERE
${v}
#else
${y}
#endif
/** Sun left at a point (view space) once the cloud layer has taken its share. */
float cloudLight(vec3 viewPosition, vec3 viewToSun) {
  vec3 world = (viewPosition - viewMatrix[3].xyz) * mat3(viewMatrix);
  return cloudLightWorld(world, viewToSun * mat3(viewMatrix));
}
#else
float cloudLight(vec3 viewPosition, vec3 viewToSun) { return 1.; }
#endif
`+x,w=!1;function T(){if(w)return;w=!0;let n=e,r=n.lights_fragment_begin,i=r.indexOf(`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`),a=r.indexOf(`#if ( NUM_RECT_AREA_LIGHTS > 0 )`,i),o=r.indexOf(`RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );`,i);if(i<0||a<0||o<0||o>a)throw Error(`Cloud shadows: unexpected directional light loop`);n.lights_fragment_begin=r.slice(0,o)+`#if ( UNROLLED_LOOP_INDEX == 0 )
		directLight.color *= cloudLight( geometryPosition, directLight.direction );
		#endif
		`+r.slice(o)+`
#if defined( RE_IndirectDiffuse ) && ( ${b} )
	irradiance *= 1. - .5 * shipDark;
	irradiance *= 1. - .6 * beatLit;
	totalEmissiveRadiance += beatLit * vec3(.05, .36, .62);
#endif
`,n.lights_pars_begin+=C;let s=t;for(let e of[`standard`,`physical`,`lambert`,`phong`,`toon`])Object.assign(s[e].uniforms,m)}var E={value:new n(0,1,0)};function D(e){let{cloudShadow:t,cloudForm:n,shipShadow:r,shipShade:i,coreBeat:a}=m;if(Object.assign(e.uniforms,{cloudShadow:t,cloudForm:n,shipShadow:r,shipShade:i,coreBeat:a,cloudSun:E}),e.vertexShader=`varying vec3 seaWorld;
`+e.vertexShader.replace(`p = position.xz;`,`p = position.xz;
  seaWorld = (modelMatrix * vec4(position, 1.)).xyz;`),e.fragmentShader=s+v+`uniform vec3 cloudSun;
varying vec3 seaWorld;
`+e.fragmentShader.replace(`gl_FragColor = vec4(water,1.);`,`water *= 1. - (1. - cloudLightWorld(seaWorld, cloudSun)) * vec3(.85, .75, .6);
  water *= 1. - .4 * shipDark;
  water += beatLit * vec3(.05, .5, .62);
  gl_FragColor = vec4(water,1.);`),!e.vertexShader.includes(`seaWorld =`)||!e.fragmentShader.includes(`cloudLightWorld(seaWorld`))throw Error(`Cloud shadows: unexpected sea shader`);e.needsUpdate=!0}function O(e){let t=Math.min(.95,Math.max(.05,e));return k+A*(.5-t)+j*(.5-t)**3}var k=.5,A=.373,j=.576;function M(e,t){c.z=1/(e.cloudSize*2),l.x=O(e.cloudCover),l.y=e.cloudSoftness,l.w=e.cloudShade;let n=Math.hypot(e.cloudDrift[0],e.cloudDrift[1])*2*t;c.x=-r.x*n,c.y=-r.y*n,u.x=e.groundVariation;let i=E.value,o=(l.z-20)/Math.max(i.y,.2);a(i.x*o+c.x,i.z*o+c.y,c)}function N(e){if(f.x=e?.takes??0,F(),!e)return;let t=E.value,n=(l.z-e.at.y)/Math.max(t.y,.2);f.y=e.soft,d.x=e.at.x+t.x*n,d.y=e.at.z+t.z*n,d.z=e.way[0]/e.square,d.w=e.way[1]/e.square}function P(e){p.w=e?.bright??0,F(),e&&(p.x=e.at.x,p.y=e.at.z,p.z=e.far)}var F=()=>{f.z=+(f.x>0||p.w>0)};export{O as a,P as c,m as d,E as i,M as l,S as n,T as o,h as r,N as s,b as t,D as u};