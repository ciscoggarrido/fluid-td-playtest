//# allFunctionsCalledOnLoad
import{A as e,B as t,La as n,Lt as r,O as i,Tn as a,U as o,ar as s,ct as c,ir as l,j as u,jr as d,mr as f,no as ee,or as p,pa as m,ro as h}from"./three.core-DYovrwfO.js";import{v as te,y as g}from"./big-small-CfzY1TYF.js";import{i as _}from"./roster-Chsd5vGQ.js";import{s as v}from"./floor-light-DlZ_1lCj.js";import{S as y}from"./rigid-fuse-kshY1q_1.js";import{l as b,s as x,u as S}from"./dress-BqDOvZwQ.js";var C={powercell:{small:[2,2],model:[3,3]},reactor:{small:[3,3],model:[4,4]},shield:{small:[2,2],model:[3,3]},booster:{small:[3,4],model:[4,5]},lab:{small:[3,3],model:[4,4]},teleporter:{small:[3,3],model:[6,6]},radar:{small:[2,2],model:[3,3]},silo:{small:[2,2],model:[3,3]},burner:{small:[2,2],model:[3,3]},alternator:{small:[2,2],model:[3,3]},siphon:{small:[2,2],model:[3,3]}},w=e=>Object.hasOwn(C,e),T=e=>e===`teleporter`?[_.teleporter.width,_.teleporter.depth]:te(C[e].small[0],C[e].small[1]);function E(e){let[t,n]=T(e),{model:r}=C[e];return 2*Math.min(t/r[0],n/r[1])}var D={powercell:.7,reactor:2.4,shield:.6,booster:.7,lab:1.2,teleporter:1,radar:2.1,silo:1.3,burner:1.2,alternator:1.5,siphon:1},O=e=>D[e]*E(e)/2;function k(e){let[t,n]=T(e),{small:r}=C[e];return E(e)/(e===`teleporter`?Math.min(t/r[0],n/r[1]):g(r[0],r[1]))}function A(e,t,n,r){let i=k(e);return x(t,n,i),r*i}var j={transparent:!0,depthWrite:!1,blending:5,blendSrc:204,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201};function M(e,t,n={},r={}){let i=Object.entries(r).map(([e,t])=>[e,typeof t==`number`?{value:t}:t]),a=new p({color:0xffffff,...n});return a.name=n.name??e,a.customProgramCacheKey=()=>`look-shine/`+e,a.onBeforeCompile=e=>{e.uniforms.uTime=v;for(let[t,n]of i)e.uniforms[t]=n;e.vertexShader=`varying vec3 vAt, vOut, vSee, vTurned; varying vec2 vWay;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAt = position; vOut = normal; vWay = uv;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec3 turned = normal;
        #ifdef USE_INSTANCING
          turned = mat3(instanceMatrix) * turned;
        #endif
        vTurned = normalize(normalMatrix * turned); vSee = -mvPosition.xyz;`),e.fragmentShader=`uniform float uTime; varying vec3 vAt, vOut, vSee, vTurned; varying vec2 vWay;
`+i.map(([e])=>`uniform float ${e};\n`).join(``)+P+(t.includes(`mineral3(`)?F:``)+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      { vec3 at = vAt, out3 = normalize(vOut), c = vec3(0.); vec2 way = vWay; float time = uTime, a = diffuseColor.a, eye = abs(dot(normalize(vSee), normalize(vTurned)));
        ${t}
        outgoingLight = c; diffuseColor.a = a; }
      #include <opaque_fragment>`)},a}function N(e,t,n={}){let r=Object.keys(t),i=r.map((e,n)=>`${n<r.length-1?`if (uState < ${n}.5) `:``}{ ${t[e]} }`).join(` else `);return Object.fromEntries(r.map((t,r)=>[t,M(e,i,{...n,name:t},{uState:r})]))}var P=`
float hash3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float noise3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z); }
`,F=`
vec3 inward3() {
  vec3 ax = dFdx(vAt), ay = dFdy(vAt), px = -dFdx(vSee), py = -dFdy(vSee), d = -normalize(vSee);
  float E = dot(px, px), F = dot(px, py), G = dot(py, py), det = max(E * G - F * F, 1e-18), u = dot(d, px), v = dot(d, py);
  vec3 way = ((u * G - v * F) * ax + (v * E - u * F) * ay) / det + dot(d, normalize(cross(px, py) + 1e-12)) * normalize(cross(ax, ay) + 1e-12) * sqrt(dot(ax, ax) / max(E, 1e-18));
  return normalize(way + 1e-9);
}
vec3 mineral3(vec3 at, vec3 out3, float eye, float glow, float fine) {
  vec3 go = inward3(), p = at * fine, q = p + .2 * go; float t = uTime, lit = .5 + .5 * dot(out3, normalize(vec3(-.35, .85, .4)));
  float wave = .5 + .5 * sin(t * 1.5 - dot(p, vec3(.9, 1.3, .7)));
  // A nebula: ink, then a stream of light winding through it, blue where it is far and violet where it is near, with a hot core.
  float gas = noise3(q * 2.3 + vec3(0., -t * .06, 0.)) * .62 + noise3(q * 5.1 + 3.) * .38, billow = noise3(q * 8.7 + gas * 3. + vec3(t * .08, 0., 0.));
  float stream = abs(fract(dot(q, vec3(.31, .74, .27)) + .62 * (gas - .5) + .1 * (billow - .5)) - .5), hot = exp(-stream * 25.), haze = exp(-stream * 4.6);
  vec3 deep = p + .42 * go; float far = noise3(deep * 3.4 + 9.), pink = smoothstep(.3, .56, noise3(q * 1.5 + 7.) + .1 * wave);
  vec3 c = mix(vec3(.012, .004, .085), vec3(.075, .008, .27), gas) + vec3(.03, .05, .5) * far * far * far;
  c += mix(vec3(.05, .13, 1.15), vec3(.62, .045, 1.02), pink) * (haze * (.16 + 1.25 * billow * billow) + hot * (.7 + 2.3 * gas)) * (.7 + .7 * wave);
  c += vec3(2.5, 1., 3.2) * hot * hot * smoothstep(.36, .62, gas) * (.6 + 1.1 * wave);
  c *= .55 + .85 * lit;
  // Stars at two depths, each twinkling in its own time.
  for (int i = 0; i < 2; i++) {
    vec3 s = (p + go * (.16 + .2 * float(i))) * (i == 0 ? 5.3 : 9.7), id = floor(s); float seed = hash3(id + float(i) * 17.);
    float near = length(fract(s) - .3 - .4 * vec3(seed, fract(seed * 7.), fract(seed * 13.)));
    c += vec3(2.6, 2., 3.2) * step(.86, seed) * smoothstep(.2, .03, near) * (.55 + .45 * sin(t * (1.3 + 3. * fract(seed * 31.)) + seed * 90.));
  }
  // From afar its streams are finer than a pixel: there the whole stone burns, in a purer violet.
  float small = smoothstep(.05, .2, length(fwidth(p))), edge = pow(1. - eye, 3.), bend = clamp(length(fwidth(out3)) / max(length(fwidth(p)), 1e-6) * .14, 0., 1.);
  float rim = (edge * .5 + bend * (.35 + .75 * lit)) * (1. - .6 * small), sky = pow(lit, 5.);
  c += vec3(.52, .17, 1.) * rim * (.45 + 1.1 * billow) + vec3(.07, .03, .17) * sky;
  c = c * mix(vec3(1.), vec3(1.3, .62, 1.6), small) + vec3(.3, .02, .75) * small * (.35 + .5 * wave) * (.3 + .7 * lit);
  // Cold it is dark stone that only the sky lights.
  vec3 dull = mix(vec3(.02, .008, .06), vec3(.085, .032, .19), lit) * (.7 + .6 * gas) + vec3(.1, .06, .17) * rim + vec3(.05, .02, .12) * haze;
  return mix(dull, c, min(glow, 1.)) * max(glow, 1.);
}
`,I=(e,t=1)=>`vec3(${new o(e).multiplyScalar(t).toArray().map(e=>e.toFixed(3)).join(`, `)})`,L=b(`amber`).clone();L.name=`red lamp`,L.color.set(3803910),L.emissive.set(0xff2a14),L.emissiveIntensity=.95;var R=b(`cyan`).clone();R.name=`dark lamp`,R.color.set(1317148),R.emissiveIntensity=.02;function z(e,t,n){return{lampFrame(){S(e,n()?t:L)},idleFrame(){S(e,L)}}}function B(t,n){n.updateMatrixWorld(!0);let r=t.geometry.clone().applyMatrix4(new l().copy(n.matrixWorld).invert().multiply(t.matrixWorld));r.attributes.uv||r.setAttribute(`uv`,new e(new Float32Array(2*r.attributes.position.count),2));let i=new s(r,t.material);return i.name=t.name,i.castShadow=t.castShadow,i.receiveShadow=t.receiveShadow,i.userData.pulseShared=!0,t.removeFromParent(),n.add(i),i}function V(e,t,n,r=0){let i=e.getObjectByName(t);return i.material=n,i.castShadow=i.receiveShadow=!1,i.renderOrder=r,i}var H=(e,t,n,r={})=>M(`ember/`+e,`c = mix(${I(t)}, ${I(n)}, eye * eye * (.75 + .5 * noise3(at * 6. + vec3(0., 0., time * 2.)))) * diffuse;`,r),U=y();function W(e,t,n,[r,a,o],[c,l,u]){let d=new s(new i(r,a,o),new f({color:n}));return d.name=t,d.position.set(c,l,u),e.add(d),d}function G(e,t,n,r,i=5){let a=new s(n,r);return a.name=t,a.renderOrder=i,a.userData.pulseShared=!0,e.add(a),a}var K=new Map,q=(e,t)=>K.get(e)??K.set(e,t()).get(e),J=new m(1,20,14),Y=(e,t)=>M(`halo`,`c = diffuse * pow(eye, 5.);`,{name:`halo`,color:new o(e).multiplyScalar(t),...j});function X(e,t,n,r,i,a=q(`halo ${r} ${i}`,()=>Y(r,i))){let o=G(e,`halo`,J,a);return o.position.set(...t),o.scale.setScalar(n),o}var Z=(e,t,n)=>`
    { float n1 = noise3(vec3((${t}) * 2.6, ${n}, time * 1.3)), n2 = noise3(vec3((${t}) * 8.3, ${n} + 4., time * 2.7)), n3 = noise3(vec3((${t}) * 23., ${n} + 9., time * 4.1));
      float off = abs((${e}) - ((n1 - .5) * 1.1 + (n2 - .5) * .75 + (n3 - .5) * .35)), live = .55 + .45 * noise3(vec3(time * 5., ${n}, 2.));
      bolt = max(bolt, live * (exp(-off * off * 260.) + .30 * exp(-off * 7.))); }`,Q=(()=>{let e=new u,t=[],n=[],i=[];for(let[e,r]of[[1,0],[0,1]])for(let[a,o]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])t.push(.09*a*e,o,.09*a*r),n.push(a,o),i.push(r,0,e);return e.setAttribute(`position`,new r(t,3)).setAttribute(`normal`,new r(i,3)).setAttribute(`uv`,new r(n,2))})();function ne(e){let t={value:1},n={value:1},r=M(`string sparks`,`
    float bolt = 0., y = way.y * uLong, ends = smoothstep(0., .1, way.y) * smoothstep(1., .9, way.y);
    ${Z(`way.x / max(.08, ends)`,`y`,`1.`)} ${Z(`way.x / max(.08, ends)`,`y`,`7.`)}
    float some = .25 + .75 * smoothstep(.42, .62, noise3(vec3(y * 1.4, time * .8, 5.)));
    c = (${I(4182271)} * bolt * 1.3 + vec3(.5) * bolt * bolt) * some * uLevel * smoothstep(1., .75, abs(way.x)) * smoothstep(.02, .45, eye);`,{name:`string sparks`,side:2,toneMapped:!1,...j},{uLevel:t,uLong:n});return{all:[G(e,`sparks-left`,Q,r,3),G(e,`sparks-right`,Q,r,3)],level:t,long:n,dispose:()=>r.dispose()}}var re=e=>q(`hot ball `+e,()=>M(`hot ball`,`
  float beat = .5 + .5 * sin(time * 2.1), swirl = noise3(at * 9. + vec3(0., time * .8, 0.));
  c = diffuse * (.35 + .75 * eye + .5 * swirl * eye) + vec3(.85, .95, 1.) * pow(eye, 7.) * (.8 + .4 * beat);`,{name:`hot ball`,color:e,toneMapped:!1}));function ie(e){let n=new t(.68,40).rotateX(-Math.PI/2).translate(0,2.55,0),r=q(`whirl`,()=>M(`reactor whirl`,`
    float r = length(at.xz) / .68, turn = atan(at.z, at.x), in2 = smoothstep(1., .80, r);
    float wind = turn + 2.8 * log(r + .10) - time * .55, soft = noise3(vec3(cos(turn) * r * 5., time * .25, sin(turn) * r * 5.));
    float arms = pow(.5 + .5 * sin(wind * 3. + soft * 2.4), 2.5), fine = pow(.5 + .5 * sin(wind * 7. + soft * 4.), 5.), heart = exp(-r * r * 11.);
    c = vec3(.12, .025, .38) + vec3(.55, .16, 1.15) * (arms * .85 + fine * .35) * (1.1 - .5 * r) + vec3(1., .78, 1.) * (heart * 1.1 + arms * fine * .9);
    a = in2 * .97;`,{name:`reactor whirl`,toneMapped:!1,transparent:!0,depthWrite:!1})),i=new c(.8,.98,1.86,64,1,!0).translate(0,1.72,0),a=q(`slit lightning`,()=>M(`slit lightning`,`
    float turn = atan(at.x, at.z) * .9549297 + .5, slit = floor(turn + 9.), x = (fract(turn + .5) - .5) * 7.2, bolt = 0.;
    ${Z(`x`,`at.y`,`slit * 3.7`)}
    c = (vec3(.62, .26, 1.3) * bolt * 1.7 + vec3(.95, .85, 1.) * bolt * bolt * 1.5 + vec3(.20, .05, .42) * exp(-x * x * 1.6) * (.7 + .3 * sin(time * 1.7 + slit * 2.))) * smoothstep(1.35, .9, abs(x));`,{name:`slit lightning`,toneMapped:!1,...j})),o=new c(.34,.46,1.5,32,1,!0).translate(0,3.45,0),s=q(`reactor haze`,()=>M(`reactor haze`,`
    float h = clamp((at.y - 2.7) / 1.5, 0., 1.), turn = atan(at.z, at.x), wisp = noise3(vec3(cos(turn) * 2.2, at.y * 1.6 - time * .5, sin(turn) * 2.2)), fine = noise3(vec3(cos(turn) * 7., at.y * 4.5 - time * 1.1, sin(turn) * 7.));
    c = vec3(.40, .15, .85) * pow(eye, 1.6) * pow(1. - h, 1.7) * smoothstep(.0, .12, h) * smoothstep(.25, .75, wisp * .7 + fine * .3) * 1.1;`,{name:`reactor haze`,side:2,toneMapped:!1,...j}));return[G(e,`whirl`,n,r),G(e,`slit lightning`,i,a),G(e,`reactor haze`,o,s,6)]}function ae(e){let t=new a([[1.03,.35],[.97,.275],[.91,.158],[.85,.05],[.75,-.035],[.63,-.12],[.5,-.18],[.37,-.224]].map(([e,t])=>new ee(e-.012,t+.014)).reverse(),48).rotateX(Math.PI/2),n=q(`bowl light`,()=>M(`bowl light`,`
    float r = length(at.xy), far = length(vec3(at.xy, at.z - .58)), flick = .9 + .1 * sin(time * 2.4);
    c = vec3(.44, .25, .86); a = flick * smoothstep(1.02, .72, r) * .30 / (.30 + far * far);`,{name:`bowl light`,side:2,transparent:!0,depthWrite:!1})),r=q(`lamp arcs`,()=>M(`lamp arcs`,`
    vec3 d = normalize(at - vec3(0., 0., .52)); float t = time * .9, n1 = noise3(d * 3.1 + vec3(t, 0., 7.)), n2 = noise3(d * 7.3 + vec3(0., t * 1.6, 3.));
    float line = abs(n1 + .35 * n2 - .67), on = smoothstep(.45, .7, noise3(d * 1.7 + vec3(3., t * .8, 0.)));
    c = (vec3(.6, .3, 1.2) * exp(-line * 40.) * .6 + vec3(.7, .55, .9) * exp(-line * 150.)) * on * smoothstep(.02, .3, eye) * smoothstep(.96, .6, eye);`,{name:`lamp arcs`,side:2,toneMapped:!1,...j})),i=new m(.36,24,16).translate(0,0,.52);return[G(e,`bowl light`,t,n,3),G(e,`lamp arcs`,i,r),X(e,[0,0,.58],.5,8008959,.11)]}function oe(e){let t=((...e)=>e.slice(1).flatMap(([t,n,r],i)=>{let[a,o,s]=e[i];return[[-1,a,o,s],[1,a,o,s],[1,t,n,r],[-1,a,o,s],[1,t,n,r],[-1,t,n,r]]}))([.178,.02,-1],[.186,.53,0],[.052,.99,1]),n=t.flatMap(([e,t,n])=>[.33*e,t,n]).map(t=>t*e),i=new u;return i.setAttribute(`position`,new r(n,3)).setAttribute(`normal`,new r(n.map((e,t)=>+(t%3==1)),3)).setAttribute(`uv`,new r(t.flatMap(([e,,,t])=>[e,t]),2)),{g:i,paint:e=>M(`ramp light`,`float far = length(vec2(way.x * .9, max(0., way.y) * 1.15 + max(0., -way.y) * 1.4)); c = (vec3(.02, .42, .55) * exp(-far * far * 3.) + vec3(.12, .35, .38) * exp(-far * far * 26.)) * uLevel * smoothstep(1., .75, abs(way.x));`,{name:`ramp light`,side:2,toneMapped:!1,...j},{uLevel:e})}}var se=(e,t,n,r)=>G(e,t,n,r,3),ce=(e,t)=>U?`
  { vec2 w = p / ${e.toFixed(2)}; float r2 = length(w), wind = atan(w.y, w.x) + 1.9 * log(r2 + .16) + time * .28; vec3 q = vec3(cos(wind) * r2 * 3.4, sin(wind) * r2 * 3.4, time * .12); q += .55 * noise3(q * 1.3 + 3.);
    float n = noise3(q), m = noise3(q * 2.6 + 7.), vein = abs(n + .4 * m - .68);
    c = c * (.62 + .5 * smoothstep(.3, .8, n)) + (${I(6281471,.8)} * exp(-vein * 11.) * .7 + ${I(0xe6fbff,1)} * exp(-vein * 44.) * .8) * ${t} * (1.1 - .6 * r2); }`:``,le=(e,...t)=>(...n)=>[n[e]-t[0],t.length>1?n[e]-t[1]:100];function ue(e,t,n,r,i={value:1},a=1){let o=G(e,`arcs`,J,M(`arc shell`,`
    vec3 d = normalize(at); float t = time * 1.1, n1 = noise3(d * 2.6 * uFine + vec3(t, 0., 7.)), n2 = noise3(d * 6.3 * uFine + vec3(0., t * 1.7, 3.));
    float line = abs(n1 + .35 * n2 - .67), on = smoothstep(.35, .65, noise3(d * 1.9 + vec3(3., t * .9, 0.)));
    c = (diffuse * exp(-line * 34.) * .8 + vec3(1., .92, 1.1) * exp(-line * 120.) * 1.1) * on * smoothstep(.02, .35, eye) * uLevel;`,{name:`arc shell`,color:r,side:2,toneMapped:!1,...j},{uLevel:i,uFine:a}));return o.position.set(...t),o.scale.setScalar(n),o}function de(e,t,n,r,i,a){return X(e,t,n,r,1,M(`charged halo`,`c = diffuse * uLevel * pow(eye, 4.);`,{name:`charged halo`,color:new o(r).multiplyScalar(i),...j},{uLevel:a}))}function fe(e,t){let n={value:0},r=M(`tesla plate`,`
    vec2 p = vec2(at.z, at.y - 1.022); vec2 d = abs(p) - vec2(.084, .153); float rim = -max(d.x, d.y);
    float n = noise3(vec3(p * 17., time * .7)), m = noise3(vec3(p * 41., time * 1.5 + 4.)), vein = abs(n + .35 * m - .66), beat = .85 + .15 * sin(time * 3.1 + sign(at.x));
    vec3 cold = vec3(.055, .02, .11), hot = vec3(.24, .05, .62) + vec3(.55, .22, 1.15) * exp(-vein * 11.) * .9 + vec3(.9, .75, 1.) * exp(-vein * 46.) * .9;
    hot += vec3(.75, .38, 1.35) * smoothstep(.026, .010, rim) * beat;
    c = mix(cold, hot, uLevel);`,{name:`tesla plate`,toneMapped:!1},{uLevel:n}),i=M(`tesla smoke`,`
    float h = way.y, x = way.x * 2. - 1., n = noise3(vec3(way.x * 3.2, h * 3.4 - time * .9, at.z * 20. + time * .2)), m = noise3(vec3(way.x * 9., h * 8. - time * 1.9, at.z * 31.)), bolt = 0.;
    { float n1 = noise3(vec3(way.x * 2.3, at.z * 40., time * 1.9)), n2 = noise3(vec3(way.x * 8., at.z * 40. + 5., time * 3.7)), off = abs(h - .42 - ((n1 - .5) * .75 + (n2 - .5) * .3)); bolt = (exp(-off * 60.) + .35 * exp(-off * 11.)) * smoothstep(.35, .6, noise3(vec3(time * 2.6, at.z * 40., 1.))); }
    float body = (1. - smoothstep(.25, 1., h)) * smoothstep(.25, .85, n * .7 + m * .45), side = .55 + .45 * x * x;
    c = (vec3(.34, .09, .85) * body * side * .75 + (vec3(.6, .26, 1.2) + vec3(.4, .5, .3) * bolt) * bolt) * uLevel * smoothstep(1., .8, h);`,{name:`tesla smoke`,side:2,toneMapped:!1,...j},{uLevel:n}),a=[-.05,0,.05].map(n=>G(e,`tesla smoke`,new d(2*t,.46).translate(0,1.045,n),i,3)),o=G(e,`tesla floor`,new d(2*t,.24).rotateX(-Math.PI/2).translate(0,.818,0),M(`tesla floor`,`c = vec3(.36, .10, .85) * uLevel * (.55 + .45 * abs(way.x * 2. - 1.)) * smoothstep(0., .25, way.y) * smoothstep(1., .75, way.y);`,{name:`tesla floor`,toneMapped:!1,...j},{uLevel:n}),2);return{level:n,plate:r,all:[...a,o],dispose:()=>{r.dispose(),i.dispose(),o.material.dispose()}}}var pe={name:`crawling light`,side:2,toneMapped:!1,...j},me=new m(1,12,8),$=new t(1,48).rotateX(-Math.PI/2),he=new d(1,1).rotateX(-Math.PI/2);function ge(e={value:0}){let t=[],r=(n,r,i,a,s={},c={})=>{let l=M(n,r,{name:n,color:new o(i).multiplyScalar(a),...j,...s},{uLevel:e,...c});return t.push(l),l},i=(e,[t,n,r],[i,a,o])=>(e.position.set(t,n,r),e.scale.set(i,a,o),e);return{level:e,crawl:(e,t,n,a,o=1,s=J)=>i(G(e,`arcs`,s,r(`arc shell`,`
      vec3 d = normalize(at); float t = time * 1.1, n1 = noise3(d * 2.6 * uFine + vec3(t, 0., 7.)), n2 = noise3(d * 6.3 * uFine + vec3(0., t * 1.7, 3.));
      float line = abs(n1 + .35 * n2 - .67), on = smoothstep(.35, .65, noise3(d * 1.9 + vec3(3., t * .9, 0.)));
      c = (diffuse * exp(-line * 34.) * .8 + vec3(1., .92, 1.1) * exp(-line * 120.) * 1.1) * on * smoothstep(.02, .35, eye) * uLevel;`,a,1,pe,{uFine:o})),t,n),soft:(e,t,n,a,o)=>i(G(e,`halo`,J,r(`charged halo`,`c = diffuse * uLevel * pow(eye, 4.);`,a,o)),t,n),hoop:(e,t,a,o,s,c)=>i(G(e,`halo`,new n(a,o,10,48).rotateY(Math.PI/2),r(`charged halo`,`c = diffuse * uLevel * pow(eye, 4.);`,s,c)),t,[1,1,1]),floor(e,[t,n,a],o,s,c,l,u){let d=i(G(e,`floor light`,he,r(`gate light`,`
        float out2 = 1. - way.y, side = abs(way.x * 2. - 1.);
        c = diffuse * uLevel * exp(-out2 * out2 * 3.4) * smoothstep(1., .55 - .25 * out2, side) * (.88 + .12 * sin(time * 1.9));`,l,u,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),3),[t,n-c/2,a+s/2],[o,1,Math.hypot(s,c)]);return d.rotation.x=Math.atan2(c,s),d},pad:(e,t,n,a,o)=>i(G(e,`pad light`,$,r(`pad light`,`
      float r = length(at.xz), turn = atan(at.z, at.x), px = fwidth(r) + .004;
      float rings = 0.;
      rings += smoothstep(.030 + px, .012, abs(r - .90)) * 1.1 + smoothstep(.016 + px, .004, abs(r - .66)) * .8 + smoothstep(.014 + px, .004, abs(r - .34)) * .7;
      float dash = smoothstep(.05, .02, abs(fract(turn * 12. / 6.2832) - .5) - .40) * smoothstep(.020 + px, .006, abs(r - .78)) * .55;
      float sweep = pow(.5 + .5 * sin(turn - time * 1.4), 8.) * smoothstep(1., .2, r) * .22;
      c = diffuse * uLevel * ((rings + dash) + sweep + .30 * exp(-pow((r - .92) / .16, 2.)) + .07) * smoothstep(1., .97, r) + vec3(.35, .4, .4) * uLevel * rings * rings * .22;`,a,o),3),t,[n,1,n]),embers:(e,t,n,a,o)=>i(G(e,`embers`,$,r(`embers`,`
      float r = length(at.xz), turn = atan(at.z, at.x); vec2 p = vec2(cos(turn), sin(turn)) * r * 6.;
      float n = noise3(vec3(p, time * .5)), m = noise3(vec3(p * 2.6, time * 1.1 + 4.)), vein = abs(n + .4 * m - .68), ray = pow(.5 + .5 * sin(turn * 12. + n * 2.), 6.);
      float hot = smoothstep(.35, .85, n * .8 + ray * .25);
      c = (mix(vec3(.10, .016, .003), diffuse, hot * hot * (1.2 - .6 * r)) + vec3(1., .62, .22) * exp(-vein * 34.) * .8) * uLevel; a = smoothstep(1., .94, r) * .92;`,a,o,{toneMapped:!1,blending:1}),3),t,[n,1,n]),streaks:(e,t,n,i,a)=>G(e,`streaks`,t,r(`window streaks`,`
      float x = at.x / uHalf * 4.5, n = noise3(vec3(x * 1.7, at.y * 5. + at.z * 4. - time * .9, 2.)), m = noise3(vec3(x * 5.3, at.y * 14. + at.z * 11. - time * 2.2, 7.));
      float bar = smoothstep(.42, .80, n * .65 + m * .45), edge = smoothstep(1., .84, abs(at.x) / uHalf);
      c = (diffuse * (.20 + .9 * bar) + vec3(.55, .6, .6) * bar * bar) * uLevel * edge;`,i,a,{toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},{uHalf:n}),3),marble(e,t,n,a,o,s){let l=G(e,`marble`,new c(1,1,1,40,1,!0),r(`tank marble`,`
        float turn = atan(at.x, at.z), h = at.y + .5; vec3 p = vec3(cos(turn + h * 1.6 + time * .16) * 1.5, h * 2.4 - time * .16, sin(turn + h * 1.6 + time * .16) * 1.5);
        p += .8 * vec3(noise3(p * 1.3 + 3.), noise3(p * 1.3 + 9.), noise3(p * 1.3 + 15.)); float n = noise3(p), m = noise3(p * 2.6 + 5.), vein = abs(n + .35 * m - .66);
        c = (diffuse * (.22 + .55 * exp(-vein * 9.) + .35 * smoothstep(.5, .9, n)) + vec3(.85, .65, 1.) * exp(-vein * 40.) * .55) * uLevel * smoothstep(1., .72, h) * (.55 + .45 * eye);`,o,s,{toneMapped:!1,side:2}),1);return i(l,t,[n,a,n])},column(e,t,n,a,o,s){let l=G(e,`light column`,new c(1,1,1,24,1,!0),r(`light column`,`
        float h = at.y + .5, ends = smoothstep(0., .06, h) * smoothstep(1., .72, h), side = sqrt(max(0., 1. - eye * eye)) , bolt = 0., y = h * uLong;
        float run = noise3(vec3(at.x * 5., y * 1.1 - time * 3.2, at.z * 5.)), fine = noise3(vec3(at.x * 11., y * 3.2 - time * 6.1, at.z * 11.));
        { float a = (noise3(vec3(y * 1.3, time * 1.6, 1.)) - .5) * .9 + (noise3(vec3(y * 4.1, time * 3.1, 5.)) - .5) * .5, off = abs(side - abs(a)); bolt = exp(-off * 16.) * .5 + exp(-off * 60.) * .8; }
        c = (diffuse * (pow(eye, 3.) * (.55 + .5 * run) + .25 * eye * fine + bolt * .8) + vec3(.7, .85, .85) * (pow(eye, 14.) * .55 + bolt * .45)) * ends * uLevel;`,o,s,{toneMapped:!1},{uLong:a}),6);return i(l,t,[n,a,n])},along(e,t,n,i,a,o,s){let l=G(e,`blade light`,new c(1,1,1,12,1,!0),r(`blade light`,`
        float h = at.y + .5, y = h * 1.6, bolt = 0., x = atan(at.x, at.z) / 1.6;
        ${Z(`x`,`y`,`uSeed`)}
        c = (diffuse * (pow(eye, 3.) * .5 + bolt * 1.1) + vec3(.6, .7, .7) * bolt * bolt) * uLevel * smoothstep(0., .12, h) * smoothstep(1., .85, h);`,a,o,{toneMapped:!1},{uSeed:s}),5),u=n.clone().sub(t);return l.position.copy(t).add(n).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new h(0,1,0),u.clone().normalize()),l.scale.set(i,u.length(),i),l},weld(e,t,n,a){return i(G(e,`weld`,J,r(`weld`,`
        float f = step(.38, noise3(vec3(time * 13., uSeed, 1.))) * (.6 + .6 * noise3(vec3(time * 31., uSeed, 4.))), rays = noise3(normalize(at) * 9. + vec3(0., time * 23., uSeed));
        c = (vec3(.35, .75, 1.) * pow(eye, 5.) * .5 + vec3(1.6, 1.5, 1.3) * pow(eye, 60.) + vec3(1., .62, .22) * step(.70, rays) * pow(eye, 7.) * 1.4) * f * uLevel;`,0xffffff,1,{toneMapped:!1},{uSeed:a})),t,[n,n,n])},dispose(){for(let e of t)e.dispose()}}}var _e=[{body:2267566,glow:4775658},{body:0xfc3f75,glow:0xfc8540},{body:3581846,glow:0xb4db3d},{body:0x9db1e2,glow:0xf5f9ff}];export{B as A,O as C,w as D,I as E,V as F,N as M,z as N,A as O,E as P,j as S,H as T,ie as _,ue as a,F as b,X as c,le as d,ae as f,ne as g,W as h,U as i,M as j,L as k,Y as l,oe as m,me as n,Z as o,se as p,ge as r,de as s,_e as t,re as u,fe as v,R as w,P as x,ce as y};