//# allFunctionsCalledOnLoad
import{Gt as e,Rn as t,Yt as n,_r as r,do as i,ft as a,no as o,ta as s}from"./three.core-DYovrwfO.js";import{n as c,r as l,t as u}from"./UnrealBloomPass-iKQvJbF4.js";import{n as d,t as f}from"./Pass-1SyHT_ae.js";import{n as p}from"./detail-rr6SNaa4.js";var m=3,h=()=>({veilOn:{value:0},veilKeep:{value:null},veilAdd:{value:null},veilDepth:{value:null},veilFrom:{value:new o}});function g(e,t){e.veilOn.value=+!!t,t&&(e.veilKeep.value=t.keep,e.veilAdd.value=t.add,e.veilDepth.value=t.depth,e.veilFrom.value.copy(t.from))}var _=`
  uniform highp float veilOn;
  uniform highp sampler2D veilKeep, veilAdd, veilDepth;
  uniform highp vec2 veilFrom; // 1 / distance = x - y * depth
  highp vec4 veiled(highp vec4 colour, highp vec2 uv) {
    if (veilOn < .5) return colour;
    highp float depth = textureLod(veilDepth, uv, 0.).r;
    if (depth >= 1.) return colour;
    highp float far = 1. / (veilFrom.x - veilFrom.y * depth);
    ivec2 size = textureSize(veilAdd, 0);
    highp vec2 at = uv * vec2(size) - .5, f = fract(at);
    ivec2 low = ivec2(floor(at));
    highp vec3 keep = vec3(0.), add = vec3(0.);
    highp float all = 0.;
    for (int i = 0; i < 4; i++) {
      ivec2 step_ = ivec2(i & 1, i >> 1), p = clamp(low + step_, ivec2(0), size - 1);
      highp vec4 here = texelFetch(veilAdd, p, 0);
      highp vec2 side = mix(1. - f, f, vec2(step_));
      highp float weight = (side.x * side.y + .01) / (.004 + abs(here.a - far) / far);
      keep += weight * texelFetch(veilKeep, p, 0).rgb; add += weight * here.rgb; all += weight;
    }
    return vec4(mix(colour.rgb, (colour.rgb * keep + add) / all, 1. + clamp(colour.a, -1., 0.)), colour.a);
  }`,v=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,y=(t,n,r)=>new s({name:t,uniforms:n,vertexShader:v,fragmentShader:r,glslVersion:e,depthTest:!1,depthWrite:!1,blending:0}),b=()=>new i(1,1,{type:n,depthBuffer:!1,minFilter:t,magFilter:t}),x=class extends d{picture;camera;layers;look=b();black=new a(new Uint8Array(4),1,1);onLook=[b(),b()];onBlack=[b(),b()];out=new i(1,1,{type:n,depthBuffer:!1,count:2,minFilter:r,magFilter:r});asked=!1;quad=new f;from=new o;shrink=y(`Veil / small picture`,{tDiffuse:{value:null},texel:{value:new o}},`
    uniform sampler2D tDiffuse;
    uniform vec2 texel;
    in vec2 vUv;
    layout(location = 0) out vec4 colour;
    // The glow starts from this picture too (picture.ts): a thin bright line counts for more than the dark beside it, or
    // it would go out, and one glaring pixel for no more than the glow allows, or it would stand for nine.
    vec4 look(vec2 side) {
      vec3 c = clamp(textureLod(tDiffuse, vUv + texel * side, 0.).rgb, 0., 2.5);
      return vec4(c, 1.) * (1. + 2. * smoothstep(.8, 1.6, dot(c, vec3(.2126, .7152, .0722))));
    }
    void main() {
      // Four looks between the pixels take in all nine.
      vec4 sum = look(vec2(-.75, -.75)) + look(vec2(.75, -.75)) + look(vec2(-.75, .75)) + look(vec2(.75, .75));
      colour = vec4(sum.rgb / sum.a, 0.);
    }`);split=y(`Veil / keep and add`,{tLook:{value:null},tLaid:{value:null},tAdded:{value:null},tDepth:{value:null},from:{value:this.from}},`
    uniform sampler2D tLook, tLaid, tAdded;
    uniform highp sampler2D tDepth;
    uniform vec2 from;
    in vec2 vUv;
    layout(location = 0) out vec4 keep;
    layout(location = 1) out vec4 add;
    void main() {
      ivec2 p = ivec2(gl_FragCoord.xy);
      vec3 look = texelFetch(tLook, p, 0).rgb, laid = texelFetch(tLaid, p, 0).rgb, added = texelFetch(tAdded, p, 0).rgb;
      // Next to nothing divided by next to nothing says nothing: a black pixel keeps what it has.
      keep = vec4(clamp((laid - added + .0005) / (look + .0005), 0., 4.), 1.);
      add = vec4(added, 1. / (from.x - from.y * textureLod(tDepth, vUv, 0.).r));
    }`);constructor(e,t,n){super(),this.camera=e,this.picture=t,this.layers=n,this.needsSwap=!1,this.black.needsUpdate=!0}width=0;height=0;setSize(e,t){this.width=e,this.height=t;let n=Math.max(1,Math.ceil(e/m)),r=Math.max(1,Math.ceil(t/m));for(let e of[this.look,...this.onLook,...this.onBlack,this.out])e.setSize(n,r);this.shrink.uniforms.texel.value.set(1/e,1/t)}render(e,t,n){let r=n.depthTexture;if(!r||this.asked&&p(`passes`)>2)return;this.asked=!0,(this.width!==n.width||this.height!==n.height)&&this.setSize(n.width,n.height);let{camera:i,shrink:a,split:o}=this,{autoClear:s}=e;this.from.set(1/i.near,1/i.near-1/i.far),e.autoClear=!1;for(let t of this.layers)t.ready?.(e);a.uniforms.tDiffuse.value=this.picture.from(n),this.draw(e,a,this.look),o.uniforms.tLook.value=this.look.texture,o.uniforms.tDepth.value=r;let c=this.laid(e,this.look.texture,r,this.onLook);o.uniforms.tLaid.value=c,o.uniforms.tAdded.value=this.laid(e,this.black,r,this.onBlack),this.draw(e,o,this.out),e.autoClear=s;let[l,u]=this.out.textures;this.picture.veil={keep:l,add:u,depth:r,from:this.from},p(`passes`)<=1&&(this.picture.soft=c)}laid(e,t,n,[r,i]){for(let a of this.layers)a.lay(e,t,n,r)&&(t=r.texture,[r,i]=[i,r]);return t}draw(e,t,n){e.setRenderTarget(n),this.quad.material=t,this.quad.render(e)}dispose(){for(let e of[this.look,...this.onLook,...this.onBlack,this.out])e.dispose();this.black.dispose(),this.shrink.dispose(),this.split.dispose(),this.quad.dispose()}},S=class{at=null;glow=null;veil=null;soft=null;spare=null;from(e){return(this.at??e).texture}spent(e){return this.at?this.at:(this.spare??=new i(1,1,{type:n,depthBuffer:!1}),this.spare.setSize(e.width,e.height),this.spare)}dispose(){this.spare?.dispose()}},C=class extends l{picture=new S;render(e){try{super.render(e)}finally{this.picture.at=this.picture.glow=this.picture.veil=this.picture.soft=null}}dispose(){super.dispose(),this.picture.dispose()}},w=new o(1,0),T=new o(0,1),E=class extends u{picture;quad=new f;constructor(e,...t){super(...t),this.picture=e,this.needsSwap=!1;let{materialHighPassFilter:n}=this,r=`float v = luminance( texel.xyz );`,i=`void main() {`;if(![r,i].every(e=>n.fragmentShader.includes(e)))throw Error(`Missing the bloom's bright picture`);Object.assign(n.uniforms,h()),n.fragmentShader=n.fragmentShader.replace(i,`${_}\n${i}`).replace(r,`texel = veiled( texel, vUv );\n${r}`)}draw(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}render(e,t,n){let{autoClear:r}=e,{materialHighPassFilter:i,compositeMaterial:a}=this;e.autoClear=!1;let{soft:o}=this.picture,s=+!!o,c=o?this.renderTargetsVertical[s]:this.renderTargetBright;i.uniforms.tDiffuse.value=o??this.picture.from(n),i.uniforms.luminosityThreshold.value=this.threshold,g(i.uniforms,o?null:this.picture.veil),this.draw(e,i,c);let l=c;for(let t=s;t<this.nMips;t++){let n=this.separableBlurMaterials[t],r=this.renderTargetsHorizontal[t],i=this.renderTargetsVertical[t];n.uniforms.colorTexture.value=l.texture,n.uniforms.direction.value=w,this.draw(e,n,r),n.uniforms.colorTexture.value=r.texture,n.uniforms.direction.value=T,this.draw(e,n,i),l=i}a.uniforms.bloomStrength.value=this.strength,a.uniforms.bloomRadius.value=this.radius,a.uniforms.bloomTintColors.value=this.bloomTintColors,a.uniforms.blurTexture1.value=this.renderTargetsVertical[s].texture;let u=this.renderTargetsHorizontal[s];this.draw(e,a,u),this.picture.glow=u.texture,e.autoClear=r}dispose(){super.dispose(),this.quad.dispose()}},D=`gl_FragColor = picture( vUv );`,O=class extends c{picture;constructor(e){super(),this.picture=e,this.needsSwap=!1,this.uniforms.glow={value:null};let{material:t}=this,n=`uniform sampler2D tDiffuse;`,r=`gl_FragColor = texture2D( tDiffuse, vUv );`;if(![n,r].every(e=>t.fragmentShader.includes(e)))throw Error(`Missing OutputPass picture`);t.fragmentShader=t.fragmentShader.replace(n,`${n}
      uniform sampler2D glow;
      vec4 picture(vec2 uv) {
        vec4 at = texture2D(tDiffuse, uv);
        vec3 light = texture2D(glow, uv).rgb;
        // The glow of a fire turns red as it thins out. Thin yellow light over something black reads as olive green.
        float fire = clamp(1.6 * (light.r - light.b) / max(light.r, 1e-4) - .6, 0., 1.) * step(light.g, light.r);
        light.g *= 1. - .62 * fire * (1. - smoothstep(.02, .22, dot(at.rgb, vec3(.2126, .7152, .0722))));
        return vec4(at.rgb + light, at.a);
      }`).replace(r,D)}render(...[e,t,n,r,i]){this.uniforms.glow.value=this.picture.glow,super.render(e,t,this.picture.at??n,r,i)}};export{O as a,g as c,C as i,h as l,D as n,_ as o,S as r,x as s,E as t};