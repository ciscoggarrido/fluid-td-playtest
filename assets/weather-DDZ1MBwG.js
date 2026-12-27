//# allFunctionsCalledOnLoad
import{n as e,r as t}from"./three.module-DywH7xFp.js";import{ro as n}from"./three.core-DYovrwfO.js";import{n as r}from"./wind-BTusD0r-.js";import{i,o as a,r as o,t as s}from"./cloud-layer-yoKZz7RV.js";var c={x:0,y:0,z:1/36,w:0},l={x:.6,y:.08,z:60,w:0},u={x:0,y:0,z:0,w:0},d={cloudShadow:{value:c},cloudForm:{value:l},meadowWeather:{value:u},cloudLayer:{value:o},cloudWindow:{value:i}},f=e=>`
uniform vec4 cloudForm;
float cloudLightWorld(vec3 world, vec3 sun) {
  vec2 q = world.xz + sun.xz * (cloudForm.z - world.y) / max(sun.y, .2);
  float n = ${e};
  return 1. - cloudForm.w * smoothstep(cloudForm.x - cloudForm.y, cloudForm.x + cloudForm.y, n);
}
`,p=`uniform vec4 cloudShadow;`+f(`cloudDensity((q + cloudShadow.xy) * cloudShadow.z)`),m=`
uniform sampler2D cloudLayer;
uniform vec4 cloudWindow;`+f(`textureLod(cloudLayer, (q + cloudWindow.xy) * cloudWindow.zw, 0.).r + .5`),h=`defined( STANDARD ) || defined( PHONG ) || defined( LAMBERT ) || defined( TOON )`,g=`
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
`,_=s+`uniform vec4 meadowWeather;
`+g,v=s+`uniform vec4 meadowWeather;
#if ${h}
#ifdef CLOUDS_ANYWHERE
${p}
#else
${m}
#endif
/** Sun left at a point (view space) once the cloud layer has taken its share. */
float cloudLight(vec3 viewPosition, vec3 viewToSun) {
  vec3 world = (viewPosition - viewMatrix[3].xyz) * mat3(viewMatrix);
  return cloudLightWorld(world, viewToSun * mat3(viewMatrix));
}
#else
float cloudLight(vec3 viewPosition, vec3 viewToSun) { return 1.; }
#endif
`+g,y=!1;function b(){if(y)return;y=!0;let n=e,r=n.lights_fragment_begin,i=r.indexOf(`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`),a=r.indexOf(`#if ( NUM_RECT_AREA_LIGHTS > 0 )`,i),o=r.indexOf(`RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );`,i);if(i<0||a<0||o<0||o>a)throw Error(`Cloud shadows: unexpected directional light loop`);n.lights_fragment_begin=r.slice(0,o)+`#if ( UNROLLED_LOOP_INDEX == 0 )
		directLight.color *= cloudLight( geometryPosition, directLight.direction );
		#endif
		`+r.slice(o),n.lights_pars_begin+=v;let s=t;for(let e of[`standard`,`physical`,`lambert`,`phong`,`toon`])Object.assign(s[e].uniforms,d)}var x={value:new n(0,1,0)};function S(e){if(Object.assign(e.uniforms,{cloudShadow:d.cloudShadow,cloudForm:d.cloudForm,cloudSun:x}),e.vertexShader=`varying vec3 seaWorld;
`+e.vertexShader.replace(`p = position.xz;`,`p = position.xz;
  seaWorld = (modelMatrix * vec4(position, 1.)).xyz;`),e.fragmentShader=s+p+`uniform vec3 cloudSun;
varying vec3 seaWorld;
`+e.fragmentShader.replace(`gl_FragColor = vec4(water,1.);`,`water *= 1. - (1. - cloudLightWorld(seaWorld, cloudSun)) * vec3(.85, .75, .6);
  gl_FragColor = vec4(water,1.);`),!e.vertexShader.includes(`seaWorld =`)||!e.fragmentShader.includes(`cloudLightWorld(seaWorld`))throw Error(`Cloud shadows: unexpected sea shader`);e.needsUpdate=!0}function C(e){let t=Math.min(.95,Math.max(.05,e));return w+T*(.5-t)+E*(.5-t)**3}var w=.5,T=.373,E=.576;function D(e,t){c.z=1/(e.cloudSize*2),l.x=C(e.cloudCover),l.y=e.cloudSoftness,l.w=e.cloudShade;let n=Math.hypot(e.cloudDrift[0],e.cloudDrift[1])*2*t;c.x=-r.x*n,c.y=-r.y*n,u.x=e.groundVariation;let i=x.value,o=(l.z-20)/Math.max(i.y,.2);a(i.x*o+c.x,i.z*o+c.y,c)}export{b as a,d as c,C as i,_ as n,D as o,x as r,S as s,h as t};