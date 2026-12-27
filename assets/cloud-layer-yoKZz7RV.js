//# allFunctionsCalledOnLoad
import{Rn as e,Yt as t,do as n,io as r,ta as i,zi as a}from"./three.core-DYovrwfO.js";import{t as o}from"./Pass-1SyHT_ae.js";import{t as s}from"./pass-warm-DvvX2k0K.js";var c=`
float cloudHash(vec2 p) {
  vec3 v = fract(p.xyx * vec3(.1031, .1030, .0973));
  v += dot(v, v.yzx + 33.33);
  return fract((v.x + v.y) * v.z);
}
float cloudNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(cloudHash(i), cloudHash(i + vec2(1., 0.)), f.x),
             mix(cloudHash(i + vec2(0., 1.)), cloudHash(i + vec2(1., 1.)), f.x), f.y);
}
float cloudDensity(vec2 q) {
  q += 1.1 * vec2(cloudNoise(q * .43 + 3.1), cloudNoise(q * .43 + 7.7));
  return .58 * cloudNoise(q) + .28 * cloudNoise(q * 2.11 + 11.3) + .14 * cloudNoise(q * 4.37 + 23.9);
}
`,l=4,u=2048,d=12,f=new n(1,1,{type:t,format:a,depthBuffer:!1,minFilter:e,magFilter:e}),p=f.texture;p.name=`Cloud layer`,p.isRenderTargetTexture=!1,p.clone=()=>p;var m={x:0,y:0,z:1,w:1},h=new r(0,0,1,0),g=new o(new i({name:`Cloud layer`,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{stretch:{value:h}},vertexShader:`void main() { gl_Position = vec4(position.xy, 1., 1.); }`,fragmentShader:`uniform vec4 stretch;\n${c}
void main() { gl_FragColor = vec4(cloudDensity((stretch.xy + gl_FragCoord.xy * stretch.z) * stretch.w) - .5, 0., 0., 1.); }`})),_=0,v=new WeakMap;function y(e,t){let n=Math.min(l,u/(Math.max(e,t)+172));f.setSize(Math.ceil((e+172)*n),Math.ceil((t+172)*n)),h.set(0,0,1/n,0),m.z=n/f.width,m.w=n/f.height}function b(e,t,n){let r=h.z,i=e-f.width*r/2,a=t-f.height*r/2;(n.z!==h.w||Math.abs(i-h.x)>d||Math.abs(a-h.y)>d)&&(h.set(Math.round(i/r)*r,Math.round(a/r)*r,r,n.z),_++),m.x=n.x-h.x,m.y=n.y-h.y}var x=e=>s(e,g.material,f);function S(e){if(!_||v.get(e)===_)return;v.set(e,_);let t=e.getRenderTarget();e.setRenderTarget(f),g.render(e),e.setRenderTarget(t)}export{S as a,m as i,x as n,b as o,p as r,y as s,c as t};