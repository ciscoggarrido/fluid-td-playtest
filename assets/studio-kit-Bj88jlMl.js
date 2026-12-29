//# allFunctionsCalledOnLoad
import{d as e}from"./big-small-CfzY1TYF.js";import"./surface-DyXZc0-4.js";import{i as t}from"./three.module-Cl2s3u88.js";import{E as n,Hn as r,La as i,Lt as a,Ni as o,Or as s,Pt as c,Qt as l,Rn as u,U as d,Wi as f,Yt as p,ar as m,ct as h,ft as g,in as _,io as v,ir as y,j as b,jr as x,mr as S,mt as C,no as w,pa as T,qa as E,qt as D,ra as O,ro as k,sn as ee,ta as A,tr as te,z as ne,zi as re}from"./three.core-DYovrwfO.js";import{t as ie}from"./water-ink-QiVVVxMf.js";import{a as ae,c as j,d as M,f as N,i as oe,l as P,o as se,s as ce,u as F}from"./lake-site-DwdmRqmb.js";import{t as le}from"./rounded-box-B1ZhUrcu.js";import{r as ue}from"./nap-tone-ChVKhOSz.js";import{t as de}from"./ground-pigment-D7O7lGwD.js";import{m as I,p as fe}from"./pines-BoAeXr8L.js";import{i as pe,r as me}from"./reacts-DZadOP4Y.js";var L=-1.05,he={spanX:256,spanZ:208,resolution:8},R=3,ge=4,_e=255/(R*he.resolution);function ve(e,t=L,n=-80,r=-104,{spanX:i,spanZ:a,resolution:o}=he){let s=i*o,c=a*o,l=new Uint8Array(s*c).fill(255),d=s,f=0,p=c,h=0;function _(e,t){let i=(e.x-n)*o-.5,a=(e.z-r)*o-.5,u=(t.x-e.x)*o,m=(t.z-e.z)*o,g=Math.ceil(Math.max(Math.abs(u),Math.abs(m))/3);if(!g)return;let _=1/(u*u+m*m),v=-9,y=-9;for(let e=0;e<=g;e++){let t=Math.round(i+e/g*u),n=Math.round(a+e/g*m);d=Math.min(d,t-3),f=Math.max(f,t+3),p=Math.min(p,n-3),h=Math.max(h,n+3);for(let e=Math.max(1,n-3),r=Math.min(c-2,n+3);e<=r;e++){let n=Math.abs(e-y)<=3,r=Math.max(1,n&&t>=v?Math.max(t-3,v+4):t-3),o=Math.min(s-2,n&&t<v?Math.min(t+3,v-4):t+3);for(let t=r;t<=o;t++){let n=Math.max(0,Math.min(1,((t-i)*u+(e-a)*m)*_)),r=t-i-u*n,o=e-a-m*n,c=e*s+t,d=Math.round(Math.sqrt(r*r+o*o)*R);d<l[c]&&(l[c]=d)}}v=t,y=n}}let b=new k,x=new k,S=new k,C=new k,w=new k;function T(e,n){let{index:r,attributes:{position:i}}=e.geometry;if(!i)return;let a=new Uint8Array(i.count),o=0;for(let e=0;e<i.count;e++)o+=a[e]=+(b.fromBufferAttribute(i,e).applyMatrix4(n).y>=t);if(!o||o===i.count)return;let s=r?.array,c=r?.count??i.count;for(let e=0;e+2<c;e+=3){let r=s?s[e]:e,o=s?s[e+1]:e+1,c=s?s[e+2]:e+2,l=a[r],u=a[o],d=a[c];if(l===u&&u===d)continue;b.fromBufferAttribute(i,r).applyMatrix4(n),x.fromBufferAttribute(i,o).applyMatrix4(n),S.fromBufferAttribute(i,c).applyMatrix4(n);let f=l===u?S:l===d?x:b,p=f===b?x:b,m=f===S?x:S;C.lerpVectors(f,p,(t-f.y)/(p.y-f.y)),w.lerpVectors(f,m,(t-f.y)/(m.y-f.y)),_(C,w)}}function E(e,t){if(!e.visible)return;let n=new y;if(e.matrixAutoUpdate?n.compose(e.position,e.quaternion,e.scale):n.copy(e.matrix),n.premultiply(t),e instanceof ee){let t=new y;for(let r=0;r<e.count;r++)e.getMatrixAt(r,t),T(e,t.premultiply(n))}else e instanceof m&&T(e,n);for(let t of e.children)E(t,n)}for(let t of e)E(t,new y);let D=Math.ceil(255/R);d=Math.max(1,d-D),f=Math.min(s-2,f+D),p=Math.max(1,p-D),h=Math.min(c-2,h+D);for(let e of[1,-1]){let t=e*s;for(let n=e===1?p:h;n>=p&&n<=h;n+=e){let r=n*s+(e===1?d:f),i=l[r-e],a=l[r-t-e],o=l[r-t];for(let n=d;n<=f;n++,r+=e){let n=l[r-t+e],s=l[r];i+R<s&&(s=i+R),o+R<s&&(s=o+R),a+ge<s&&(s=a+ge),n+ge<s&&(s=n+ge),l[r]=i=s,a=o,o=n}}}let O=new g(l,s,c,re);return O.name=`Tidecut · cliff waterline`,O.minFilter=O.magFilter=u,O.needsUpdate=!0,{texture:O,rect:new v(n,r,i,a),span:255/(R*o)}}function ye(e){for(let t of e){let e;if(t.traverse(t=>{let n=t.userData.tidecutLip;n&&!e&&[n.x,n.z,n.y,n.width].every(Number.isFinite)&&n.width>0&&n.y>-1.05&&(e=n)}),e)return e}return null}function be(e){let t=new ne([[-.02,-8.75],[.06,-3],[.08,-.8],[.02,-.05],[-.15,.45],[-.55,.7],[-1.4,.95],[-4,1.2],[-7,1.35],[-10.65,1.55]].map(([t,n])=>new k(e.x,e.y+t*(e.y-L+.6)/10.65,e.z+n))),n=[],r=[],i=[];for(let a=0;a<=54;a++){let o=a/54,s=t.getPointAt(o),c=t.getTangentAt(o);for(let t=0;t<=42;t++){let l=t/42*2-1,u=l*(e.width/2+.05+.14*o+.25*o**6+.07*Math.cos(o*10)),d=.082*Math.cos(13*l+o*3)+.038*Math.sin(29*l-o*4)-.078*l*l-.51*l**20;if(n.push(s.x+u,s.y+d*c.z,s.z-d*c.y),r.push(t/42,o),a&&t){let e=a*43+t,n=e-42-2;i.push(n,e-1,e,n,e,n+1)}}}let o=new b;return o.setAttribute(`position`,new a(n,3)),o.setAttribute(`uv`,new a(r,2)),o.setIndex(i),o}var xe=`
#include <fog_pars_vertex>
uniform float clock;
varying vec2 vUV;
void main(){
  vUV = uv;
  vec3 p = position;
  // A tiny flutter, not a flapping ribbon; pin the current to its ledge.
  float s = smoothstep(.40,.58,uv.y);
  p.z += s * (.051*sin(uv.x*22. - uv.y*14. + clock*4.) + .037*sin(uv.x*31. + uv.y*27. - clock*7.));
  p.x += s * .068*sin(uv.y*13. + uv.x*7. - clock*3.1);
  vec4 mvPosition = modelViewMatrix * vec4(p,1.);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Se=`
#include <fog_pars_fragment>
uniform float clock;
uniform sampler2D ink;
varying vec2 vUV;
void main(){
  float v = vUV.y;
  // Compression of this coordinate as the stream falls stretches and
  // accelerates the individual white ribbons through the lower curtain.
  float run = 1.6*v - .70*v*v;
  float x = vUV.x + .010*sin(28.*vUV.x - 6.*v + clock*1.3) + .005*sin(14.*vUV.x + 19.*v - clock*4.);
  vec3 broad = texture2D(ink,vec2(.55*x,run*.28-clock*.074)).rgb;
  vec3 streaks = texture2D(ink,vec2(x*2.,run*.76-clock*.215)).rgb;
  float flow = .52*broad.r + .27*broad.b + .21*streaks.r;
  float edge = smoothstep(.425,.505,abs(vUV.x-.5));
  float ridge = abs(v-.435 + .068*(broad.g-.5)+.028*(streaks.b-.5));
  float crest = (1.-smoothstep(.004,.056,ridge)) * (.34+.73*streaks.r);
  float foot = smoothstep(.77,1.,v+.12*(broad.r-.5));
  float thin = smoothstep(.62,.81,streaks.r*.78+streaks.b*.22);
  float thick = smoothstep(.57,.74,flow);
  // Long, broken specular threads give the bright sheet its sense of speed.
  float ridgeA = sin(x*119. + 2.8*sin(x*17.) + .42*sin(16.*v-clock*2.7));
  float ridgeB = sin(x*63. + 1.4*cos(x*23.) - .39*sin(13.*v-clock*3.));
  float filament = smoothstep(.68,.994,ridgeA)*smoothstep(.24,.76,streaks.g) +
    .84*smoothstep(.72,.987,ridgeB)*smoothstep(.28,.65,broad.g);
  float froth = clamp(.11*thin + .28*thick + .44*filament + (.25+.39*broad.g)*edge + .43*crest + .52*foot
    + .72*smoothstep(.70,.89,streaks.g) * smoothstep(.36,.65,broad.g),0.,1.);
  vec3 clear = mix(vec3(.012,.33,.41),vec3(.082,.83,.88),smoothstep(.19,.75,flow));
  clear *= .88 + .13*cos(x*9.-v*4.) + .12*smoothstep(.4,.6,v);
  clear += vec3(.024,.068,.071)*smoothstep(.11,.36,v);
  gl_FragColor = vec4(mix(clear,vec3(1.08,1.28,1.34),froth),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function Ce(e,n,r){let i=new A({fog:!0,uniforms:{...E.clone(t.fog),clock:e},vertexShader:`
      #include <fog_pars_vertex>
      uniform float clock;
      attribute vec4 beat;
      varying vec3 tint;
      void main(){
        float phase = fract(clock * beat.y + beat.x);
        float arc = 4.*phase*(1.-phase);
        float drop = step(1.,beat.z);
        vec3 p = position;
        float crest = sin(6.283*phase);
        float whorl = sin(4.*p.x+3.*p.y+5.*p.z+6.283*phase);
        p *= mix(1.+.14*crest+.125*whorl,.38+.66*arc,drop);
        p = (instanceMatrix * vec4(p,1.)).xyz;
        p.y += mix(.22*crest,arc*beat.z,drop);
        p.xz += vec2(beat.w,1.21) * phase * drop;
        p.z += .14*(1.-drop)*cos(6.283*phase);
        vec4 mvPosition = modelViewMatrix * vec4(p,1.);
        gl_Position = projectionMatrix * mvPosition;
        float light = smoothstep(-.25,.84,dot(normal,vec3(-.54,.8,.18)) + .11*whorl);
        tint = mix(vec3(.17,.57,.83),vec3(1.11,1.17,1.20),.80*light+.20*drop);
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec3 tint;
      void main(){
        gl_FragColor=vec4(tint,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`}),a=new T(1,12,8),o=new ee(a,i,62),s=new _(new Float32Array(248),4),c=new y,l=e=>te.euclideanModulo(Math.sin(e*83.03+16)*11487,1);for(let e=0;e<62;e++){let t=e>=34,n=e>=12&&!t,i=t?l(e+80):n?(e-12)/21:e/11,a=t?.045+.064*l(e):n?.22+.42*l(e):.56+.59*l(e),u=(i-.5)*(r+1.52)+.36*(l(e+8)-.5);c.makeScale(a,a*(t?1.32:n?.66:1.03),a*.88),c.setPosition(u,t?-.18:(n?.03:.19)+.43*l(e+70),(n?.72:.05)+l(e+40)*.66),o.setMatrixAt(e,c),s.setXYZW(e,l(e+2),(t?.89:.44)+.35*l(e+1),t?1.2+1.55*l(e+7):0,u*.28)}return a.setAttribute(`beat`,s),o.name=`Tidecut · tumbling spray`,o.position.set(n.x,L,n.y),o.computeBoundingSphere(),o.boundingSphere.radius+=3,o}function we(e,n,r){let i=ye(r);if(!i)return null;let a=new w(i.x,i.z+1.55),o=new m(be(i),new A({fog:!0,side:2,uniforms:{...E.clone(t.fog),clock:e,ink:n},vertexShader:xe,fragmentShader:Se}));return o.name=`Tidecut · arcade falls`,{curtain:o,spray:Ce(e,a,i.width),pool:a}}var Te=`
varying float eyeUp;
vec2 bedHash(vec2 p){
  vec3 v = fract(p.xyx*vec3(.1031,.1030,.0973));
  v += dot(v,v.yzx+33.33);
  return fract((v.xx+v.yz)*v.zy);
}
// How deep it is at a place, so far from the shore.
float bedAt(vec2 at, float far) {
  // Turned and bent, or the swatches' own squares show in the banks.
  vec2 turned = mat2(.82,-.57,.57,.82)*at + 5.*sin(at.yx*.071 + vec2(.4,1.9)) + 2.2*sin(at.yx*.19 + vec2(2.1,.3));
  vec3 broad = texture2D(ink, turned*vec2(.0041,.0047) + vec2(.37,.12)).rgb, fine = texture2D(ink, turned*.0137 + vec2(.61,.23)).rgb;
  float bank = smoothstep(.53,.72,.66*broad.r + .34*fine.r);
  float deep = .10 + .40*far + 4.2*smoothstep(5.5,10.4,far);
  deep *= 1. - .70*bank*smoothstep(3.,9.,far);
  deep += (.9*(fine.g-.5) + .35*(fine.b-.5))*smoothstep(.4,3.,far);
  return max(deep,.06);
}
// How much of a reef is at a place, and the number that gives it its colour. One at most to a square this wide, well inside it.
vec2 bedReef(vec2 at) {
  vec2 home = floor(at/19.), r = bedHash(home+9.), s = bedHash(home+23.), from = at - (home+.5+.40*(r-.5))*19.;
  if (s.y>.55) return vec2(0.);
  float turn = atan(from.y,from.x), wide = 3.6 + 3.2*s.x;
  float off = length(from*vec2(1.,1.2)) + .55*sin(turn*2.+6.*r.x) + .45*sin(turn*5.+6.*r.y);
  return vec2(1.-smoothstep(wide-2.2,wide+.4,off),bedHash(home+40.).x);
}
// Heads of coral, smaller and further apart where a reef thins out (much, 0 to 1): colour, and how high one stands.
vec4 bedCoral(vec2 at, float much, float size, float mood) {
  vec2 uv = at/size, id = floor(uv), f = fract(uv);
  float best = 0.; vec2 who = id, off = vec2(0.);
  for (int i=-1;i<=1;i++) for (int j=-1;j<=1;j++) {
    vec2 to = vec2(float(i),float(j)), r = bedHash(id+to+3.), o = to+.5+.66*(r-.5)-f;
    float wide = (.34+.36*r.y)*smoothstep(.0,.8,much-.35*r.x), high = 1.-length(o)/max(wide,.01);
    if (high>best) { best = high; who = id+to; off = o/max(wide,.01); }
  }
  vec2 r = bedHash(who+51.);
  // Every reef has a pink of its own, with some of another colour in it.
  vec3 tint = mix(vec3(1.75,.20,.42),vec3(1.80,.42,.34),mood);
  tint = r.x<.14 ? vec3(1.70,.85,.75) : r.x<.26 ? vec3(.80,.34,.90) : r.x<.36 ? vec3(.34,.46,.20) : tint*(.75+.5*r.y);
  // A frill of branches, round a paler heart, lit from one side like everything on land.
  float turn = atan(off.y,off.x), away = length(off), frill = .5+.5*sin(turn*(7.+floor(5.*r.y))+3.*r.x+2.*away);
  float dome = smoothstep(.0,.35,best);
  vec3 colour = tint*(.55+.55*sqrt(best))*(1.-.30*frill*smoothstep(.2,.8,away)) + tint*.30*(1.-smoothstep(.0,.45,away));
  colour *= 1.-.38*dot(off,vec2(.62,.44));
  return vec4(colour,dome);
}
// Threads of light: where two slow swells are equally high.
float bedLight(vec2 at, vec2 bend) {
  float a = texture2D(ink, at*vec2(.034,.039) + .035*bend + clock*vec2(.0052,.0031)).r;
  float b = texture2D(ink, mat2(.79,-.61,.61,.79)*at*.037 - .035*bend - clock*vec2(.0035,.0056)).r;
  float ridge = max(0.,1.-2.7*abs(a-b));
  return ridge*ridge*ridge*ridge*ridge*ridge;
}
`,Ee=`
  {
    vec3 sparkle = max(water-calm,vec3(0.));
    vec2 bend = strokes.gb-.5;
    // Light bends on its way in: the line of sight is steeper under water.
    vec2 slant = -.62*eye/max(eyeUp,.35*length(eye));
    vec2 at = p + slant*bedAt(p,d) + .22*bend + .10*(ripples.rg-.5);
    #ifdef REACTS
    // What fell in: its rings bend the light on its way down.
    vec3 rung = seaRings(p);
    at += 1.1*rung.xy;
    #endif
    float farther = shore(at);
    float bed = bedAt(at,farther);
    // The reefs lie steadier: looked for at one depth, or the uneven bottom would pull them out of shape.
    vec2 still = p + slant*2.1 + .10*bend;
    #ifdef REACTS
    still += 1.1*rung.xy;
    #endif
    vec2 reef = bedReef(still);
    reef.x *= smoothstep(.8,1.4,bed)*(1.-smoothstep(4.8,6.4,bed));
    bed -= .5*reef.x;
    float px = max(fwidth(p.x),fwidth(p.y));
    // Ribs of sand, and coarser grain.
    vec3 grit = texture2D(ink, at*.061 + vec2(.17,.71)).rgb;
    float ribs = sin(dot(at,vec2(1.9,2.7)) + 7.*grit.r + 2.6*sin(at.x*.31));
    // Greener than sand is: under blue water a warm one turns grey.
    vec3 ground = vec3(.86,.82,.52)*(.90 + .10*ribs*(1.-smoothstep(.12,.5,px)) + .30*(grit.g-.5));
    // Weed and stones make darker ground of some of it.
    ground = mix(ground, vec3(.23,.31,.22), .62*smoothstep(.56,.68,grit.b*.45+.55*texture2D(ink,at*.021+vec2(.9,.4)).g)*smoothstep(.9,2.,bed));
    if (reef.x>.01) {
      vec4 small = bedCoral(still+4.7,reef.x,.85,reef.y), big = bedCoral(still,reef.x,1.75,reef.y);
      ground *= 1.-.5*smoothstep(.1,.8,reef.x);
      ground = mix(mix(ground,.70*small.rgb,small.a),big.rgb,big.a);
    }
    float threads = bedLight(at,bend)*smoothstep(.1,.9,bed)*exp(-.22*bed)*(1.-smoothstep(.35,1.1,px));
    vec3 through = exp(-bed*mix(vec3(.80,.15,.17),vec3(.30,.20,.17),reef.x));
    vec3 body = mix(vec3(.00,.60,.55),vec3(.000,.125,.215),smoothstep(.8,6.,bed));
    water = ground*(.80 + .95*threads)*through + body*(1.-through);
    water *= 1. + .20*(roll-.5) + .16*chop;
    water = mix(water,vec3(.03,.25,.26),.42*mirror*(1.-smoothstep(3.,8.,d)));
    water += .55*sparkle;
    #ifdef REACTS
    float facing = dot(rung.xy,vec2(.6,-.8));
    water *= 1. + .55*facing;
    water += vec3(.07,.21,.20)*rung.z + vec3(.55,.68,.66)*smoothstep(.22,.80,facing);
    #endif
  }
`;function De(){let e=new Uint8Array(262144),t=12341,n=e=>e*e*(3-2*e);for(let r=0;r<3;r++){let i=16<<r,a=Uint8Array.from({length:i*i},()=>(t=Math.imul(t,1664525)+0x3c6ef35f|0,t>>>24));for(let t=0;t<256;t++){let o=t*i/256,s=Math.floor(o)*i,c=(s+i)%(i*i),l=n(o-Math.floor(o));for(let o=0;o<256;o++){let u=o*i/256,d=Math.floor(u),f=(d+1)%i,p=n(u-d),m=a[s+d]*(1-p)+a[s+f]*p,h=a[c+d]*(1-p)+a[c+f]*p;e[(t*256+o)*4+r]=Math.round(m*(1-l)+h*l)}}}let i=new g(e,256,256);return i.name=`Tidecut · ripples`,i.wrapS=i.wrapT=f,i.minFilter=r,i.magFilter=u,i.generateMipmaps=i.needsUpdate=!0,i}var Oe=`
#include <fog_pars_vertex>
varying vec2 p;
varying vec2 eye;
#ifdef SEABED
varying float eyeUp;
#endif
void main(){
  #ifdef SEABED
  eyeUp = cameraPosition.y - (modelMatrix * vec4(position,1.)).y;
  #endif
  p = position.xz;
  eye = cameraPosition.xz - (modelMatrix * vec4(position,1.)).xz;
  vec4 mvPosition = modelViewMatrix * vec4(position,1.);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,ke=`
#include <fog_pars_fragment>
uniform float clock;
uniform sampler2D ink;
uniform sampler2D coastline;
uniform vec4 bounds;
uniform vec2 boardHalf;
uniform vec2 impact;
uniform float span;
varying vec2 p;
varying vec2 eye;
#ifdef OUTER_LANDS
uniform sampler2D outerCoast;
uniform vec4 outerBounds;
uniform float outerSpan;
#endif

float ownShore(vec2 at) {
  #ifdef ISLAND_LIGHT
  // A 128-block Game window can end exactly at the surf texture edge.
  // Its outer guard texel is deliberately deep. Continue the nearest
  // interior distance into open sea instead of drawing that guard as a line.
  vec2 stepIn=1.6/vec2(textureSize(coastline,0));
  vec2 uv=(at-bounds.xy)/bounds.zw;
  vec2 sampleUV=clamp(uv,stepIn,1.-stepIn);
  float nearEdge=texture2D(coastline,sampleUV).r*span;
  return min(span,length(vec3((uv-sampleUV)*bounds.zw,nearEdge)));
  #else
  return texture2D(coastline, (at - bounds.xy) / bounds.zw).r * span;
  #endif
}
float shore(vec2 at) {
  float d = ownShore(at);
  #ifdef OUTER_LANDS
  // The lands around have a coarser map of their own coasts.
  d = min(d, min(span, texture2D(outerCoast, (at - outerBounds.xy) / outerBounds.zw).r * outerSpan));
  #endif
  return d;
}
#ifdef SEABED
${Te}
#endif
#ifdef REACTS
${me}
#endif
float line(float d, float halfWidth, float aa) {
  return 1. - smoothstep(halfWidth, halfWidth + aa, abs(d));
}
void main() {
  // Long lazy shapes painted across a faster, narrow wind ripple.
  vec3 swell = texture2D(ink, p * vec2(.0038,.0055) + clock * vec2(.0013,-.0017)).rgb;
  vec2 q = p + (swell.gb-.5)*vec2(1.7,1.10) + .12*sin(p.yx*1.6 + clock*.45);
  vec3 strokes = texture2D(ink, q * vec2(.010,.033) + clock * vec2(-.0038,.0066)).rgb;
  vec3 ripples = texture2D(ink, (q + .22*strokes.rg) * vec2(.027,.098) - clock*vec2(.007,.017)).rgb;
  float roll = .61*swell.r + .39*swell.g;
  float chop = dot(strokes-.5,vec3(.48,.27,.25)) + dot(ripples-.5,vec3(.30,.16,.12));
  float d = shore(p);
  float aa = max(.032, fwidth(d)*.8);

  #ifdef WATERSIDE
  // Follow each inlet's own waterline. Fade the shoal variation before
  // the distance field saturates so the open sea has no contour seam.
  float depth = d + (roll-.5)*min(.43*d, .83*(span-d)) + .86*chop*(1.-smoothstep(6.,span,d));
  float lagoon = 1.-smoothstep(2.2,8.3,depth);
  vec3 water = mix(vec3(.000,.098,.182), vec3(.001,.262,.318), 1.-smoothstep(2.,span,depth));
  water = mix(water,vec3(.009,.540,.489),lagoon);
  water = mix(water,vec3(.181,.769,.589),1.-smoothstep(-.3,3.8,depth));
  water *= 1. + .62*(roll-.5) + .34*chop;

  // A fixed, oblique grain beneath the water. Only the slight refraction
  // moves. Broad sand patches give way to darker submerged reef shelves.
  vec2 bed = p + .19*(strokes.gb-.5) + .08*(ripples.rg-.5);
  vec2 strata = mat2(.87,-.49,.49,.87)*bed*vec2(.011,.018) + vec2(.31,.47);
  vec3 stone = texture2D(ink, strata).rgb;
  float grain = dot(stone,vec3(.47,.32,.21));
  float shelf = smoothstep(.38,2.,d) * (1.-smoothstep(4.5,8.4,depth));
  float reef = smoothstep(.535,.65,grain);
  float sand = 1.-smoothstep(.26,.45,grain);
  water = mix(water,vec3(.004,.142,.206),shelf*reef*.42);
  water += shelf*(vec3(.068,.091,.040)*sand + vec3(.022,.084,.049)*smoothstep(.63,.75,grain));

  // A quiet reflected bank behind the brighter water over the shelf.
  vec2 view = eye/max(length(eye),.01);
  float reflected = shore(p - view*(2.35 + 1.42*chop) + .59*(strokes.gb-.5));
  float mirror = (1.-smoothstep(.15,3.8,reflected)) * (1.-smoothstep(1.,5.,d));
  water = mix(water,vec3(.015,.237,.263),.33*mirror + .19*(1.-smoothstep(.0,1.3,d)));

  // Refract the broad strokes into short sunlit threads in shallow water.
  // Fade fine marks as they become smaller than a pixel.
  float detail = 1.-smoothstep(.10,.43,max(fwidth(p.x),fwidth(p.y)));
  vec3 lace = texture2D(ink, (q + .69*strokes.gb)*.039 + clock*vec2(.004,.003)).rgb;
  float ridge = abs(lace.g-.5 + .32*(strokes.r-.5));
  float ray = (1.-smoothstep(.008,.045+.048*lace.b+.19*aa,ridge)) * smoothstep(.26,.77,lace.r);
  float flash = smoothstep(.51,.81,lace.b+.24*chop) * (1.-smoothstep(.0,.046+.13*aa,ridge));
  vec3 sunlit = vec3(.079,.111,.065) + vec3(.17,.18,.112)*flash;
  water += sunlit*ray*lagoon*smoothstep(.25,1.6,d)*detail;

  // Low sky colour between occasional glints on the wind-facing crests.
  float sky = .54*strokes.r + .33*swell.b + .13*ripples.g;
  water += vec3(.004,.045,.060)*smoothstep(.44,.84,sky);
  float sun = dot(ripples.rg,vec2(.49,.29)) + .22*strokes.g;
  float glint = smoothstep(.70,.89,sun) * smoothstep(.37,.74,swell.b);
  water += vec3(.40,.60,.58)*glint*(1.-smoothstep(.07,.53,abs(ripples.b-.54)))*detail;

  // Short, staggered swashes. The inner curl runs up the bank as the
  // outer thread draws back. Leave gaps even at the point of contact.
  float phase = clock*1.07 + dot(p,vec2(.19,-.14)) + 3.1*swell.r;
  float surge = .5+.5*sin(phase);
  float ebb = .5+.5*sin(phase-2.7 + 1.4*(swell.g-.5));
  float broken = .48*lace.r + .29*lace.b + .23*swell.b;
  float surf = d + .17*chop + .14*(lace.b-.5);
  float edge = 1.-smoothstep(.02,.08+aa+.32*surge,surf);
  float curl = surf - (.16 + .60*surge + .22*strokes.r);
  float trail = surf - (1.04 + 1.02*ebb + .36*strokes.g + .18*stone.g);
  float wash = line(curl,.025+.072*lace.g,aa) * smoothstep(.32,.68,broken);
  float fringe = smoothstep(.46,.79,.63*strokes.r+.37*lace.g);
  float thread = line(trail,.015+.045*lace.r,aa) * fringe;
  // A low milky wake widens as the outer crest folds back into the wash.
  float wake = line(trail-.13,.06,.24+.26*surge+aa)*fringe;
  float foam = edge*smoothstep(.30,.75,broken+.19*chop)*.44
             + (.52+.21*surge)*wash + (.49-.21*ebb)*thread;
  water += vec3(.057,.107,.115)*(line(curl,.04,.62+aa)*broken + .63*wake);
  water = mix(water,vec3(.89,1.05,1.06),foam*(.30+.70*detail));
  #else
  // The sheltered south-west shelf is the only broad sand flat. At the
  // exposed rock edges the water turns turquoise and then deep teal again.
  float cove = 1.-smoothstep(.42,1.03,length((p-vec2(-20.,55.))/vec2(21.,29.)) + (roll-.5)*.24);
  float beach = 1.-smoothstep(-12.2,-7.2,p.x + .7*chop + .76*sin(p.y*.51));
  float sand = cove * beach * (1.-smoothstep(0.,4.8,d + chop*.72 + (swell.b-.5)*.8));
  float stones = cove * (1.-beach);
  float shallows = 1.-smoothstep(2.4,9.8,d + (roll-.5)*3.2 + 1.4*chop);
  float offshore = smoothstep(9.,75.,length(max(abs(p-boardHalf)-boardHalf,vec2(0.))) + (roll-.5)*13.);
  vec3 water = mix(vec3(.006,.327,.437),vec3(.013,.286,.546),offshore);
  water = mix(water, vec3(.019,.71,.504), .70*shallows);
  #ifdef FUSED_WATER
  // A narrow band of luminous lagoon over a much deeper blue sea.
  float shelf = 1.-smoothstep(1.4,8.5,d+1.1*chop+2.0*(roll-.5));
  water = mix(vec3(.000,.112,.190),vec3(.001,.262,.300),.31+.64*shallows);
  water = mix(water,vec3(.014,.58,.48),.83*shelf);
  water *= 1. + .62*(roll-.5) + .36*chop;
  #endif
  #ifdef ORCHARD_WATER
  // Green reflected light below limestone without grading the white surf.
  water *= vec3(.84,1.08,.82);
  #endif
  water = mix(water, vec3(.081,.793,.568), cove*.81);
  water = mix(water, vec3(.93,.801,.324), pow(sand,.76));
  water *= 1. + .22*(roll-.5) + .19*chop;

  // View-relative, softly broken reflection under the cliffs. Reflected
  // openings are driven by the very same waterline as the foam.
  vec2 view = eye/max(length(eye),.01);
  float waviness = chop*1.63 + (ripples.r-.5)*.45;
  float reflected = shore(p - view*(2.35 + waviness) + .47*(strokes.gb-.5));
  float occlusion = 1.-smoothstep(.05,3.8,d + .48*chop);
  float mirror = (1.-smoothstep(.2,4.7,reflected)) * (1.-smoothstep(2.,6.5,d));
  water *= 1.-(.37*occlusion + .23*mirror)*(1.-.75*cove);
  water += vec3(.17,.089,.059)*mirror*smoothstep(.48,.89,roll + .9*chop);

  #ifdef SEABED
  vec3 calm = water;
  #endif
  // Sparse bright reflections. No caustic web or particle field.
  float sky = .50*strokes.r + .35*swell.b + .15*ripples.g;
  #ifdef FUSED_WATER
  float lull = texture2D(ink, q*.021 + clock*vec2(.003,-.002)).r;
  water += vec3(.010,.105,.120) * smoothstep(.49,.85,sky);
  #else
  water += vec3(.042,.10,.135) * smoothstep(.49,.85,sky);
  #endif
  float sun = .49*ripples.r + .29*ripples.g + .22*strokes.g;
  float sheen = smoothstep(.48,.82,strokes.r*.74+strokes.g*.26);
  water += vec3(.11,.18,.21)*sheen*smoothstep(.54,.84,sun);
  float tip = 1.-smoothstep(.04,.44,abs(ripples.b-.54));
  float glint = smoothstep(.68,.884,sun) * smoothstep(.39,.73,swell.b) * (.17+.94*tip);
  #ifdef FUSED_WATER
  // Short and few, or they read as scratches on the open sea.
  water += vec3(.95,1.25,1.2) * glint*smoothstep(.50,.62,lull);
  #else
  water += vec3(1.65,1.83,1.77) * glint;
  #endif

  // Distinct white contact, a broken outer lace and a quiet receding wave.
  vec3 breakUp = texture2D(ink, p*.071 + clock*vec2(.033,.016)).rgb;
  float surge = .5+.5*sin(clock*1.43 + swell.r*6. + p.x*.38 + p.y*.24);
  float ragged = .42*breakUp.r + .36*breakUp.g + .22*breakUp.b;
  float surf = d + .23*chop + .23*(ragged-.5);
  float contact = 1.-smoothstep(.03,.16+aa+.63*surge*ragged,surf);
  float curl = .18 + .62*surge*(.24+.92*ragged);
  float wash = line(surf - curl,.013+.054*breakUp.r,aa) *
    smoothstep(.31,.82,ragged + .23*chop);
  float thread = line(surf - .68 - .94*surge - .23*strokes.r,.016,aa) *
    smoothstep(.48,.89,strokes.r + chop*.32) * smoothstep(.29,.64,breakUp.r);
  float beads = smoothstep(.62,.85,ripples.b*.60+breakUp.b*.40)*(1.-smoothstep(.30,1.39,surf));
  float foam = contact*(.31+.64*ragged) + .76*wash + .44*thread + .85*beads;
  foam *= 1.-.94*stones;
  water += vec3(.081,.174,.21)*smoothstep(.47,.67,ragged+.1*chop)*(1.-smoothstep(.05,1.1,surf));

  #ifdef TIDECUT_FALL
  // Whitewater under the falling sheet and ripples radiating out of it.
  float hit = length((p-impact)*vec2(.31,1.)) + chop*.42 + .17*(ragged-.5);
  float ring = fract(.74*hit - clock*.49);
  float plume = 1.-smoothstep(.67,2.95,hit+.22*ragged);
  water += vec3(.17,.30,.34)*plume;
  float froth = smoothstep(.44,.78,ragged + .32*chop)*(1.-smoothstep(1.3,2.93,hit));
  foam = max(foam, plume + .71*froth + (.19+.48*chop)*line(ring-.5,.012,.052)*(1.-smoothstep(1.,4.6,hit)));
  #endif
  #ifdef FUSED_WATER
  #ifdef SEABED
  // SEABED
${Ee}  // SEABED END
  #else
  water *= mix(vec3(.38,.70,.80),vec3(.82,1.02,1.),shallows);
  water = mix(water,vec3(.008,.28,.29),.38*mirror);
  #ifdef DROWNED
  // The drowned country (D923): a warm, shallow sea over land that went under, with banks of pale sand in it.
  vec3 sunk = texture2D(ink, p*vec2(.0031,.0043) + .011*(strokes.gb-.5) + vec2(.37,.12)).rgb;
  float shoal = smoothstep(.50,.78,.62*sunk.r + .38*sunk.g) * smoothstep(2.,9.,d+.01);
  water = mix(water, water*vec3(1.2,1.25,1.12) + vec3(.002,.088,.092), 1.-.7*shallows);
  water = mix(water, vec3(.050,.50,.44)*(1.+.5*chop), .62*shoal);
  #endif
  #endif
  #endif
  water = mix(water, vec3(.97,1.09,1.13), clamp(foam,0.,1.));
  #endif
  gl_FragColor = vec4(water,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function Ae(...e){return Fe(e,L,48,30)}function je(e,t,n,...r){let i=e.getObjectByName(`XL terrain chunks`),a=i??e.getObjectByName(`Quarry wall faces`),o=new D;o.scale.copy(e.scale),o.add(a.clone(!!i));let s=i?{spanX:t+64,spanZ:n+64,resolution:2}:void 0;return Fe([o,...r],-.34,t/2,n/2,s,s?void 0:Pe(o,t/2,n/2))}function Me(e,t,n){let{texture:r,rect:i,span:a}=ve(t,-.34,n.left,n.back,{spanX:n.spanX,spanZ:n.spanZ,resolution:3});e.defines.OUTER_LANDS=1,Object.assign(e.uniforms,{outerCoast:{value:r},outerBounds:{value:i},outerSpan:{value:a}})}var Ne=e?14:0;function Pe(e,t,r){let i=new n().setFromObject(e),a=(e,t)=>2*Math.ceil(Math.max(t,e+_e+1+Ne));if(i.isEmpty())return;let o=a(Math.max(t-i.min.x,i.max.x-t),128),s=a(Math.max(r-i.min.z,i.max.z-r),104);return o>256||s>208?{spanX:o,spanZ:s,resolution:8}:void 0}function Fe(e,n,r,i,a,o){let s=new D;s.name=`Tidecut · sea`;let c={value:0},l={value:De()},{texture:u,rect:d,span:f}=ve(e,n,a?-32:r-(o?.spanX??256)/2,a?-32:i-(o?.spanZ??208)/2,a??o),p=we(c,l,e),h=new m(new x(a?6e3:1600,a?6e3:1600).rotateX(-Math.PI/2).translate(r,n,i),new A({fog:!0,uniforms:{...E.clone(t.fog),clock:c,ink:l,boardHalf:{value:new w(r,i)},seaDrops:pe.seaDrops,bounds:{value:d},coastline:{value:u},impact:{value:p?.pool??new w},span:{value:f}},defines:p?{TIDECUT_FALL:1}:{},vertexShader:Oe,fragmentShader:ke}));h.name=`Tidecut · sheltered shelf`,h.renderOrder=10;let g=p?[h,p.curtain,p.spray]:[h];for(let e of g)e.raycast=()=>{},s.add(e);return{group:s,surface:h,shore:{texture:u,rect:d,span:f},update(e){c.value=e},dispose(){u.dispose(),l.value.dispose(),p?.spray.dispose();for(let e of g)e.geometry.dispose(),e.material.dispose()}}}var{cos:z,sin:B,PI:Ie}=Math,V=96,H=Ie*2,Le=-.105,U=new w(-.82,-.67);function Re(e,t,n,r={value:0}){let i=[],o=[],s=[],c=[],l=(e,t,n,r,a=1,c=0)=>(i.push(e,t,n),o.push(r.r,r.g,r.b),s.push(a,c),i.length/3-1);function u(e,t,n){for(let r=0;r<n;r++){let i=(r+1)%n;c.push(e+r,t+r,t+i,e+r,t+i,e+i)}}let f=(e,t)=>new d(n?t:e),p=f(0xd38f4e,0xe6be82),h=f(0xffdf8b,0xffebb5),g=f(7557166,7821378),_=f(8225824,6132262),v=f(0xb7d336,0x99dc3f),y=new d(0xfffcde),x=e=>[z(e)*ae(e),B(e)*ae(e)],S=e=>t(e)/ae(e),C=Array.from({length:V},(e,t)=>S(H*t/V)),w=Math.min(...C)-.05,T=new k(e.x/2,e.z/2,w/2),E=(e,t)=>Math.min(w-.044,e*.85+.031*B(4*t+.24)),D=l(0,Le,0,y,0,0);for(let e=0;e<V;e++){let t=H*e/V,n=E(C[e],t),[r,i]=x(t),a=l(r*n,Le,i*n,y,0,1);c.push(D,a,e===95?1:a+1)}let O=i.length/3;for(let e=0;e<V;e++){let t=H*e/V,[n,r]=x(t),i=C[e],a=E(i,t),o=.77+.19*z(t)-.16*B(t)+.042*z(5*t),s=p.clone().lerp(h,.45+.25*B(3*t+.9)),c=Math.min(w-.012,a+(i-a)*(.32+.15*B(5*t))),u=Math.max(c+.025,a+(i-a)*(.65+.16*B(4*t)+.15*z(9*t))),d=(e,t,i,a)=>l(n*e,t,r*e,i.clone().multiplyScalar(a));d(a,Le,g,.9),d(a+(c-a)*.52,-.054,p,o),d(c,.013,s,o+.07),d(u,.016+.006*B(6*t),h,o+.1),d(u+(i-u)*.42,.022,_,.69),d(i,.011,v,.78)}for(let e=0;e<V;e++){let t=O+e*6,n=O+(e+1)%V*6;for(let e=0;e<5;e++)c.push(t+e,n+e,t+e+1,n+e,n+e+1,t+e+1)}let ee=new d(1472897),te=new d(1198939),ne=new d(0xf4af42),re=i.length/3;for(let[e,t,n]of[[.16,-.042,te],[.219,.018,ee],[.21,.078,y],[.186,.104,y],[.131,.105,ne],[.109,.091,te]]){let r=i.length/3;for(let r=0;r<24;r++){let i=r/24*H;l(U.x+z(i)*e,Le+t,U.y+B(i)*e,n.clone().multiplyScalar(.88+.21*B(i)-.17*z(i)),2)}r>re&&u(r-24,r,24)}let j=l(U.x,-.013999999999999999,U.y,te,2);for(let e=0;e<24;e++)c.push(j,j-24+e,j-24+(e+1)%24);for(let e of[-.052,0,.052]){let t=i.length/3;for(let t of[-.088,.088])for(let n of[-.012,.012])l(U.x+e+n,-.007999999999999993,U.y+t,ne,2);c.push(t,t+1,t+2,t+2,t+1,t+3)}let M=ue(33968);for(let e of[-1.04,2.38])for(let t=0;t<15;t++){let t=e+.32*M(),[n,r]=x(t),i=S(t)-.068,a=.023+.031*M(),o=.13+.33*M(),s=.104+M()*.15,u=(e,t,i,a)=>l(n*e-r*t,i,r*e+n*t,a),d=u(i,-a,.016,_);u(i,a,.016,_),u(i-s*.26,-a*.82,o*.69,v),u(i-s*.26,a*.82,o*.69,v),u(i-s,.079*(M()-.5),o,v.clone().lerp(h,.38)),c.push(d,d+1,d+2,d+1,d+2,d+3,d+2,d+3,d+4)}for(let e=0;e<31;e++){let e=H*M(),[t,n]=x(e),r=.4+.6*M();for(let i=0;i<6;i++){let i=S(e)-.031+.072*M(),a=.01+.018*M(),o=.18*(M()-.5),s=(.042+.088*M())*r,u=.031+M()*.086,d=l(t*i-n*(o+a),.014,n*i+t*(o+a),_);l(t*i-n*(o-a),.014,n*i+t*(o-a),v.clone().multiplyScalar(.62)),l(t*(i-u)-n*o+.062,s,n*(i-u)+t*o-.04,v.clone().lerp(h,.28*M())),c.push(d,d+1,d+2)}}let N=new b;N.setAttribute(`position`,new a(i,3)),N.setAttribute(`color`,new a(o,3)),N.setAttribute(`uv`,new a(s,2)),N.setIndex(c);let oe=new A({side:2,uniforms:{clock:r,eye:{value:U},ink:{value:de()},waves:{value:ie()},shallows:{value:f(6744270,7795392)},deep:{value:f(553889,556434)},body:{value:f(1359056,1557688)},glint:{value:f(0xfff8d7,0xf2ffff)}},vertexShader:ze,fragmentShader:Be}),P=new m(N,oe);return P.name=`Quarry / spring intake`,P.position.set(e.x,e.y,e.z).divideScalar(2),P.scale.setScalar(.5),P.raycast=()=>{},{mesh:P,cut:T}}var ze=`
uniform float clock;
attribute vec3 color;
varying vec3 tint;
varying vec2 p,band;
void main(){
  vec3 q=position;
  if(uv.x>1.5)q.y+=.015*sin(clock*2.7+.3);
  tint=color;
  p=q.xz;
  band=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
}`,Be=`
uniform float clock;
uniform vec3 deep,body,shallows,glint;
uniform sampler2D ink,waves;
uniform vec2 eye;
varying vec3 tint;
varying vec2 p,band;
void main(){
  vec3 c=tint;
  vec2 drift=vec2(-.017,.014)*clock;
  vec3 stroke=texture2D(ink,p*vec2(.111,.16)+drift).rga;
  float aa=clamp(fwidth(band.y),.004,.088);
  if(band.x<.5) {
    float rim=band.y;
    float wave=.021*sin(7.*p.y+3.*p.x-clock*1.22)+.028*(stroke.g-.5);
    float r=rim+wave;
    // As square as the shore, only softer.
    vec2 e=p+vec2(.09,.11);e*=e;
    float depth=sqrt(length(e))*.61+wave;
    c=mix(deep,body,smoothstep(.04,.77,depth));
    c=mix(c,shallows,smoothstep(.61,.95,r));
    c*=1.+.20*(stroke.g-.5)+.08*(stroke.r-.5);
    c*=1.-.19*smoothstep(.83,1.,r)*smoothstep(-.4,.86,-p.y+.42*p.x);
    vec2 d=p-eye;
    c*=1.-.54*(1.-smoothstep(.15,.43,length(d-vec2(.095,-.054))));
    // Faint concentric draw and a narrow, broken catchlight; never a
    // caustic web. Use the actual radius, not the four block edges.
    float fall=length(d);
    float phase=fract(fall*1.92+clock*.46+.06*stroke.r);
    float draw=1.-smoothstep(.014,.032+.9*aa,abs(phase-.5));
    float foam=1.-smoothstep(.006,.026+aa,abs(1.-rim-.37*wave));
    float inner=1.-smoothstep(.002,.011+aa,abs(r-.926));
    // The same clear water as in the pools (water-look.ts): the sky in soft patches, the net of light on the shallow
    // bed, and the sun in a few glints. No long bristles: they read as scratches.
    vec2 q=p;
    vec4 broad=texture2D(waves,q*vec2(.050,.081)+clock*vec2(.006,-.004));
    vec4 fine=texture2D(waves,q*vec2(.11,.17)+.05*(broad.rg-.5)+clock*vec2(-.011,.013));
    c*=.84+.36*broad.r;
    c+=body*.34*smoothstep(.47,.66,.6*broad.a+.4*fine.a);
    float net=min(texture2D(waves,q*.10+.05*(fine.rg-.5)+clock*vec2(.012,.007)).b,
                  texture2D(waves,q*vec2(-.079,.089)+.05*(fine.ga-.5)+clock*vec2(-.009,.011)).b);
    c+=shallows*.42*smoothstep(.10,.55,net)*smoothstep(.36,.80,r);
    float sun=smoothstep(1.36,1.54,texture2D(waves,q*vec2(.20,.42)+clock*vec2(.031,.012)).g+
                                   texture2D(waves,q*vec2(.24,.36)-clock*vec2(.024,.017)).g)*smoothstep(.40,.60,broad.a);
    float shine=.65*foam+.49*inner*smoothstep(.37,.69,stroke.r)+
      .4*draw*(1.-smoothstep(.23,1.1,fall))+.8*sun;
    c=mix(c,glint,clamp(shine,0.,.94));
  } else if(band.x<1.5) {
    vec3 dry=texture2D(ink,p*.074).rga;
    c*=1.+.68*(dry.b-.5)+.24*(dry.g-.5);
  }
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,{sin:W,min:Ve,max:G,floor:K,hypot:He,abs:Ue}=Math,q=(e,t=0)=>{let n=W(e*127.1+t*74.7+3.1)*43758.5453;return n-K(n)},We=class{pos=[];rgb=[];uv=[];add(e,t,n,r,i,a,o){let s=new l(1,o===2?3:o),c=s.attributes.position,u=Array.from({length:o?9:3},(e,t)=>{let n=t*2.4+q(a,t)*1.6,r=-.45+1.4*q(a,t+20),i=Math.sqrt(G(0,1-Ve(1,r*r)));return{n:new k(i*Math.cos(n),r,i*Math.sin(n)).normalize(),far:.6+.26*q(a,t+40)}}),f=q(a,60)*6.28,p=Math.cos(f),m=W(f),h=new d(i),g=[new k,new k,new k],_=new k,v=.86+.24*q(a,61);for(let i=0;i<c.count;i+=3){if(g.forEach((o,s)=>{o.fromBufferAttribute(c,i+s),o.multiplyScalar(1+.07*W(3.1*o.x+a)+.06*W(4.3*o.y+2*a)+.05*W(5.2*o.z+a*.7));for(let{n:e,far:t}of u){let n=o.dot(e)-t;n>0&&o.addScaledVector(e,-n)}let l=o.x*r[0],d=o.z*r[2];o.set(e+l*p-d*m,t+o.y*r[1],n+l*m+d*p)}),_.subVectors(g[1],g[0]).cross(new k().subVectors(g[2],g[0])),_.lengthSq()<1e-12)continue;_.normalize();let o=Ue(_.y)>.62,s=Ue(_.x)>Ue(_.z);for(let e of g){this.pos.push(e.x,e.y,e.z);let t=v*(.9+.14*_.y);this.rgb.push(h.r*t,h.g*t,h.b*t),this.uv.push((o||!s?e.x:e.z)*.55+q(a,71),(o?e.z:e.y)*.55+q(a,72))}}s.dispose()}finish(e,t){let n=new b;n.setAttribute(`position`,new a(this.pos,3)),n.setAttribute(`color`,new a(this.rgb,3)),n.setAttribute(`uv`,new a(this.uv,2)),n.setIndex(this.pos.length/3>65535?Array.from({length:this.pos.length/3},(e,t)=>t):[...Array(this.pos.length/3).keys()]),n.computeVertexNormals();let r=new m(n,new Ke(t,Ge));return r.name=e,r.castShadow=r.receiveShadow=!0,r}},Ge=`
  c*=(.80+.66*(near.r-.5)+.26*(fine.r-.5)+.07*(fine.a-.5))*1.18;
  c*=1.-.18*pit-.26*crack;
  float lichen=smoothstep(.58,.66,fine.r*.55+wide.r*.5)*flatTop;
  c=mix(c,vec3(.40,.41,.33)*(.7+.6*fine.a),.34*lichen);
  float moss=smoothstep(.56,.70,wide.r+.35*(near.r-.5)+.16*crack-.10*(1.-flatTop)-.2*max(0.,at.y-.3));
  c=mix(c,mix(vec3(.050,.072,.020),vec3(.125,.150,.045),fine.r*.7+fine.a*.4),.66*moss);
  c*=mix(.74,1.,smoothstep(-.12,.14,at.y));`,Ke=class extends S{level;look;constructor(e=0,t=Ge){super({vertexColors:!0,roughness:.94}),this.level={value:e},this.look=t,this.defines={...this.defines,USE_UV:``}}customProgramCacheKey(){return`weathered`+this.look.length+this.look.slice(0,60)}onBeforeCompile(e){let t=this.look!==Ge;Object.assign(e.uniforms,{grain:{value:qe()},waterline:this.level}),e.vertexShader=(t?`attribute vec2 bank;varying vec2 extra;
`:``)+`varying vec3 at;varying float upward;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
at=position;upward=normal.y;`+(t?`extra=bank;`:``)),e.fragmentShader=(t?`varying vec2 extra;
`:``)+`uniform sampler2D grain;uniform float waterline;varying vec3 at;varying float upward;
    float wearHeight(vec2 q){vec4 near=texture2D(grain,q),fine=texture2D(grain,q*2.7+.31);return .55*near.r+.3*fine.r-.35*near.g-.12*fine.g-.28*near.b;}
    `+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      vec4 near=texture2D(grain,vUv),fine=texture2D(grain,vUv*2.7+.31),wide=texture2D(grain,at.xz*.083+at.y*.05);
      float flatTop=smoothstep(.6,.9,upward),pit=near.g*.65+fine.g*.22,crack=near.b,wet=1.-smoothstep(.02,.17,at.y-waterline+.10*(near.r-.5)),rough=1.;
      vec3 c=diffuseColor.rgb;
      ${this.look}
      c=mix(c,c*vec3(.42,.45,.42),wet);
      diffuseColor.rgb=c;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.42,wet);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      {
        vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);
        float det=dot(sx,r1),here=wearHeight(vUv);
        vec2 rise=.17*rough*vec2(wearHeight(vUv+dFdx(vUv))-here,wearHeight(vUv+dFdy(vUv))-here);
        normal=normalize(abs(det)*normal-sign(det)*(rise.x*r1+rise.y*r2));
      }`)}},J;function qe(){if(J)return J;let e=new Uint8Array(262144),t=(e,t,n)=>q(e*1.31+t*57.7,n),n=(e,n,r,i)=>{let a=e*r,o=n*r,s=K(a),c=K(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(s+1)%r,m=(c+1)%r,h=t(s,c,i)+(t(p,c,i)-t(s,c,i))*d;return h+(t(s,m,i)+(t(p,m,i)-t(s,m,i))*d-h)*f};for(let r=0;r<256;r++)for(let i=0;i<256;i++){let a=i/256,o=r/256,s=.42*n(a,o,5,1)+.27*n(a,o,11,2)+.17*n(a,o,23,3)+.14*n(a,o,47,4),c=0,l=K(a*17),u=K(o*17);for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let r=(l+e+17)%17,i=(u+n+17)%17,s=.34*t(r,i,8)**5;if(s<.05)continue;let d=He(a*17-(l+e+.2+.6*t(r,i,6)),o*17-(u+n+.2+.6*t(r,i,7)));c=G(c,1-d/s)}let d=Ue(.72*n(a,o,3,11)+.18*n(a,o,9,12)+.1*n(a,o,31,13)-.5),f=G(0,Ve(1,(n(a,o,3,14)-.6)*5)),p=(r*256+i)*4;e[p]=255*G(0,Ve(1,(s-.5)*1.7+.5)),e[p+1]=255*Ve(1,G(0,c)*1.1),e[p+2]=255*G(0,1-d/.011)*f,e[p+3]=255*(.5*n(a,o,97,15)+.5*q(i+r*256,16))}return J=new g(e,256,256),J.wrapS=J.wrapT=f,J.magFilter=u,J.minFilter=r,J.generateMipmaps=!0,J.anisotropy=4,J.needsUpdate=!0,J}var{sin:Y,cos:X,PI:Je,min:Ye,max:Xe,hypot:Ze,sqrt:Qe,floor:$e}=Math,Z=Je*2,Q=(e,t=0)=>{let n=Y(e*127.1+t*74.7+3.1)*43758.5453;return n-$e(n)},{level:$}=se,et=`
  float sand=smoothstep(.25,.62,extra.x+.22*(near.r-.5)),deep=-at.y+.07*(wide.r-.5)+.05*(near.r-.5);
  vec3 clay=mix(vec3(.235,.125,.070),vec3(.400,.225,.125),near.r*.7+.3*fine.r);
  // Layers in the cut, never quite level.
  clay=mix(clay,vec3(.47,.31,.19),.55*smoothstep(.10,.13,deep)*smoothstep(.19,.15,deep));
  clay*=1.-.35*pit-.3*crack;
  clay=mix(vec3(.085,.055,.030)*(.7+.6*fine.r),clay,smoothstep(.05,.11,deep));
  vec3 beach=mix(vec3(.50,.385,.235),vec3(.66,.535,.345),near.r*.6+.25*fine.r+.25*fine.a);
  beach*=1.-.10*near.g-.05*fine.g;
  c=mix(clay,beach,sand);
  // Turf runs out over it in tongues.
  float turf=smoothstep(.10,-.05,extra.y+.30*(near.r-.5)+.22*(fine.r-.5)+.1*sand);
  c=mix(c,mix(vec3(.100,.165,.026),vec3(.230,.330,.060),fine.r),turf);
  rough=mix(1.,.35,sand);`;function tt(){let e=[-3,-2,-1,0,.04,.09,.15,.22,.31,.43,.6,.85,1.2,1.6,2.1],t=[],n=[],r=[],i=[];M(132).forEach((a,o)=>e.forEach((s,c)=>{let l=P(a)-F(a),u=c===0?-l-.22:c===1?-l-.06:c===2?-l*.45:s,d=u>0&&u<.6?.05*(Q(o,c)-.5)*(1-j(a)):0,f=F(a)-u-d,p=c===0?-.05:c===1?.008:ce(a,u)+(u>0?.022*(Q(o,c+30)-.5):.006);if(t.push(X(a)*f,p,Y(a)*f),n.push(o/132*13,c<4?u*.5:u*.45-p*.5),r.push(j(a),u),c){let t=(o+1)%132,n=e.length;i.push(o*n+c-1,o*n+c,t*n+c-1,t*n+c-1,o*n+c,t*n+c)}}));let o=t.length/3,s=e.length;for(let e=0;e<s;e++)t.push(...t.slice(e*3,e*3+3)),n.push(13,n[e*2+1]),r.push(r[e*2],r[e*2+1]);for(let e=0;e<i.length;e++)e>=131*(s-1)*6&&i[e]<s&&(i[e]+=o);let c=new b;c.setAttribute(`position`,new a(t,3)),c.setAttribute(`uv`,new a(n,2)),c.setAttribute(`bank`,new a(r,2)),c.setAttribute(`color`,new a(t.map(()=>1),3)),c.setIndex(i),c.computeVertexNormals();let l=new m(c,new Ke($,et));return l.name=`Lake / bank`,l.receiveShadow=!0,l}var nt=0xb39c7c,rt=0xa39a8a,it=0x9c7355,at=e=>[nt,rt,nt,it,rt][$e(Q(e,31)*5)];function ot(){let e=new We;for(let[t,n,r,i,a]of[[-4.55,-4.25,.86,.66,1],[-3.45,-4.72,.5,.42,2],[-4.95,-3.05,.5,.36,3],[4.35,4.1,.8,.58,4],[3.3,4.68,.46,.32,5],[4.9,3.1,.42,.34,6],[1.5,-4.75,.5,.36,7]])e.add(t,-.2,n,[r,i+.14,r*.8],at(a),a,2);for(let[t,n,r,i]of[[-3.85,-3.75,.3,11],[-2.75,-4.65,.26,12],[-4.55,-2.35,.26,13],[3.75,3.55,.28,14],[2.6,4.72,.22,15],[4.7,2.35,.24,16],[2.2,-4.65,.26,17],[.75,-4.85,.22,18],[-4.98,.2,.28,19],[4.95,.4,.26,20],[-.3,4.85,.24,21],[-1.5,3.8,.17,22],[-4.25,2,.2,23]])e.add(t,$+.06,n,[r,r*.72,r*.8],at(i),i,1);for(let t=0;t<72;t++){let n=t<52?2.3+(Q(t,1)-.5)*1.25:Q(t,1)*Z,r=j(n),i=F(n)-N(n),a=r>.4?i*(.25+.85*Q(t,2)):i*(.7+.5*Q(t,2)),o=F(n)-a,s=.035+.055*Q(t,3)**2;e.add(X(n)*o,ce(n,a)+s*.25,Y(n)*o,[s*1.2,s*.7,s],[0xd6c3a0,0xbdb4a4,0x9a8e7c,0xe0d2b4][t%4],t+100,0)}return e.finish(`Lake / rocks`,$)}var st=[6586927,7903804,5534251,9414222];function ct(e,t,n,r,i,a,o=[0,0]){e.grain=`leaves`;for(let s=0;s<11;s++){let c=s*2.4+a,l=i*.6*Q(s,a),u=i*(.45+.8*Q(s,a+3)),d=i*(.25+.6*Q(s,a+5)),f=[t+l*X(c),n-.03,r+l*Y(c)],p=.017+.012*Q(s,a+7);I(e,f,[f[0]+d*X(c)+o[0]*i*.6,n+u*(o[0]||o[1]?.6:1),f[2]+d*Y(c)+o[1]*i*.6],[-p*Y(c),0,p*X(c)],st[(s+a)%4])}}function lt(e,t,n,r,i,a,o){e.grain=`leaves`;for(let s=0;s<r;s++){let r=s*2.4+o,c=a*Qe(Q(s,o)),l=i*(.5+.6*Q(s,o+1)),u=[t+c*X(r),$-.03,n+c*Y(r)*.7],d=r+1.4*(Q(s,o+4)-.5),f=l*(.1+.28*Q(s,o+3)**2),p=.02+.014*Q(s,o+2),m=[u[0]+f*.35*X(d),u[1]+l*.62,u[2]+f*.35*Y(d)],h=[7309882,6126128,8820554,0x9a9a58][s%4],g=[-p*Y(r),0,p*X(r)];if(I(e,u,[u[0]+f*X(d),u[1]+l,u[2]+f*Y(d)],g,h),s%5==2){let t=.028;e.grain=`wood`;for(let n of[0,1.05,2.1])I(e,[m[0],m[1]+l*.3,m[2]],[m[0]+.01,m[1]+l*.3+.17,m[2]],[t*X(n),0,t*Y(n)],7029799);e.grain=`leaves`,I(e,u,[m[0],m[1]+l*.32,m[2]],[g[0]*.5,0,g[2]*.5],8820554)}}}function ut(e,t,n,r,i,a){e.grain=`leaves`;let o=[];for(let s=0;o.length<i&&s<i*8;s++){let i=Z*Q(s,a),c=r*Qe(Q(s,a+1)),l=.1+.13*Q(s,a+2),u=t+c*X(i),d=n+c*Y(i)*.7;if(Ze(u,d)>N(Math.atan2(d,u))-.25||o.some(([e,t,n])=>Ze(e-u,t-d)<(n+l)*.92))continue;o.push([u,d,l]);let f=Z*Q(s,a+3),p=[6060597,7178816,5008180,8359241][s%4],m=e.vertex(u,$+.018,d,p,.95),h=Array.from({length:11},(t,n)=>{let r=f+.18+(Z-.36)*n/10;return e.vertex(u+l*X(r),$+.022,d+l*Y(r),p,.8+.16*Q(n,s))});for(let t=0;t<10;t++)e.face(m,h[t+1],h[t]);if(o.length%6==2)for(let t=0;t<9;t++){let n=t*2.4,r=t<5?.085:.05;I(e,[u,$+.03,d],[u+r*X(n),$+.05+(t<5?.05:.085),d+r*Y(n)],[-r*.3*Y(n),0,r*.3*X(n)],t<5?0xe9dcd6:0xf6efe2)}}}function dt(){let e=new fe;for(let t=0;t<54;t++){let n=(t+.7*Q(t,1))/54*Z;if(j(n)>.5||Q(t,2)<.12)continue;let r=F(n)+.05*Q(t,4);ct(e,X(n)*r,.02,Y(n)*r,.14+.12*Q(t,3),t,[-X(n),-Y(n)])}for(let[t,n,r]of[[-4.4,-3.4,.2],[-3.9,-4.45,.22],[3.75,4.35,.22],[4.75,3.55,.2],[1.95,-4.62,.2]])ct(e,t,-.12,n,r,$e(t*7)+40);return lt(e,-2.75,-4.15,26,.95,.62,1),lt(e,-4.35,-2,18,.8,.45,2),lt(e,4.35,1.9,24,.9,.55,3),lt(e,2.45,4.15,14,.6,.45,4),ut(e,-3,-2.75,.95,13,2),ut(e,3.2,2.35,.95,13,9),ut(e,.4,-3.7,.5,5,14),e.finish(`Lake / plants`)}function ft(){let e=M(180).map(e=>[X(e)*N(e),Y(e)*N(e)]),t=new Uint16Array(18432);for(let n=0;n<96;n++)for(let r=0;r<96;r++){let i=(r+.5)/96*12-6,a=(n+.5)/96*12-6,o=Math.atan2(a,i),s=99;for(let t=0;t<e.length;t++){let[n,r]=e[t],[o,c]=e[(t+1)%e.length],l=o-n,u=c-r,d=Xe(0,Ye(1,((i-n)*l+(a-r)*u)/(l*l+u*u)));s=Ye(s,Ze(i-n-d*l,a-r-d*u))}Ze(i,a)>N(o)&&(s=-s),t[(n*96+r)*2]=C.toHalfFloat(s),t[(n*96+r)*2+1]=C.toHalfFloat(j(o))}let n=new g(t,96,96,o,p);return n.magFilter=n.minFilter=u,n.needsUpdate=!0,n}function pt(e){let n=[0,$,0],r=[];M(90).forEach((e,t)=>{let i=N(e)+.14;n.push(X(e)*i,$,Y(e)*i),r.push(0,1+(t+1)%90,1+t)});let i=new b;i.setAttribute(`position`,new a(n,3)),i.setAttribute(`normal`,new a(n.map((e,t)=>+(t%3==1)),3)),i.setIndex(r);let o=ft(),s=new A({lights:!0,uniforms:{...E.clone(t.lights),waves:{value:ie()},bed:{value:o},grain:{value:qe()},deep:{value:new d(541778)},body:{value:new d(821903)},shallows:{value:new d(5424820)},glint:{value:new d(0xf1f3e4)}},vertexShader:`
      varying vec2 p;
      #include <common>
      #include <shadowmap_pars_vertex>
      void main(){
        p=position.xz;
        #include <beginnormal_vertex>
        #include <defaultnormal_vertex>
        #include <begin_vertex>
        #include <project_vertex>
        #include <worldpos_vertex>
        #include <shadowmap_vertex>
      }`,fragmentShader:`
      uniform float clock; uniform vec3 deep,body,shallows,glint; uniform sampler2D waves,bed,grain;
      varying vec2 p;
      #include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      void main(){
        // How far the edge is, in blocks, and whether it is a beach.
        vec2 here=texture2D(bed,p/12.+.5).rg;float wall=here.x,flatBed=smoothstep(.12,.75,here.y);
        vec4 broad=texture2D(waves,p*vec2(.052,.083)+clock*vec2(.006,-.004));
        vec4 fine=texture2D(waves,p*vec2(.115,.176)+.05*(broad.rg-.5)+clock*vec2(-.011,.013));
        float lap=.10*(fine.g-.5)+.03*sin(3.*p.x+2.*p.y-1.3*clock);
        float near=1.-smoothstep(0.,1.55,wall+2.*lap);
        vec3 c=mix(deep,body,1.-smoothstep(.6,3.4,wall+.8*(broad.r-.5)));
        c=mix(c,shallows,.80*near*near);
        c*=.84+.36*broad.r;
        c+=body*.24*smoothstep(.47,.66,.6*broad.a+.4*fine.a);
        // The bed shows where it is shallow: sand far out on a beach, dark stones right under the bank.
        vec4 stones=texture2D(grain,p*.42+.02*(fine.rg-.5));
        vec3 under=mix(vec3(.10,.085,.055),vec3(.40,.33,.20),flatBed)*(.65+.7*stones.r)*(1.-.4*stones.g);
        float clear=exp(-max(0.,wall+.5*lap)*mix(5.5,2.1,flatBed));
        c=mix(c,under*vec3(.72,1.02,.94)+shallows*.05,.86*clear);
        float net=min(texture2D(waves,p*.105+.05*(fine.rg-.5)+clock*vec2(.012,.007)).b,texture2D(waves,p*vec2(-.082,.093)+.05*(fine.ga-.5)+clock*vec2(-.009,.011)).b);
        c+=shallows*.24*smoothstep(.10,.55,net)*smoothstep(2.6,.3,wall);
        float aa=fwidth(wall);
        // On the sand a thin line of foam comes and goes.
        float reach=.05+.05*sin(clock*.9+2.*p.x-p.y);
        float foam=(1.-smoothstep(.012,.035+aa,abs(wall-reach-.6*lap)))*smoothstep(.40,.62,fine.r+.2*sin(p.x*2.1+p.y*1.7))*mix(.25,1.,flatBed);
        float sun=smoothstep(1.36,1.54,texture2D(waves,p*vec2(.21,.44)+clock*vec2(.031,.012)).g+texture2D(waves,p*vec2(.25,.37)-clock*vec2(.024,.017)).g)*smoothstep(.40,.60,broad.a);
        float lit=getShadowMask();
        c*=mix(vec3(.46,.58,.74),vec3(1.),lit);
        c=mix(c,glint,clamp(.42*foam*mix(.4,1.,lit)+.5*sun*lit,0.,.85));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});s.uniforms.clock=e,s.addEventListener(`dispose`,()=>o.dispose());let c=new m(i,s);return c.name=`Quarry / spring intake`,c.receiveShadow=!0,c}function mt(e,t){let n=new D;return n.name=`Lake`,n.add(tt(),ot(),dt(),pt(t)),n.scale.setScalar(e/6),n.traverse(e=>{e.raycast=()=>{}}),n}function ht(e,t,n={value:0}){if(!e.halfBlocks){let{mesh:r,cut:i}=Re(e,oe,t,n);return{group:r,cut:i,dispose:()=>gt(r)}}let r=mt(e.halfBlocks,n);return r.position.set(e.x,e.y,e.z).divideScalar(2),{group:r,cut:new k(r.position.x,r.position.z,se.hole*e.halfBlocks),dispose:()=>gt(r)}}function gt(e){e.traverse(e=>{if(e instanceof m){e.geometry.dispose();for(let t of[e.material].flat())t.dispose()}})}var _t=class{positions=[];normals=[];colors=[];pose=new y;at(e,t,n,r,i=1){this.pose.makeRotationY(r).scale(new k(i,i,i)).setPosition(e,t,n)}part(e,t,n,r,i,a=0){let o=this.pose.clone().multiply(new y().makeRotationZ(a).setPosition(t,n,r));e.applyMatrix4(o);let{index:s,attributes:{position:c,normal:l}}=e,u=s?.array,f=c.array,p=l.array,{r:m,g:h,b:g}=new d(i);for(let e=0;e<(u?.length??c.count);e++){let t=3*(u?u[e]:e),n=.91+.09*p[t+1];this.positions.push(f[t],f[t+1],f[t+2]),this.normals.push(p[t],p[t+1],p[t+2]),this.colors.push(n*m,n*h,n*g)}e.dispose()}cake(e,t,n,r,i,a,o,s,c=0){this.part(new le(r,i,a,2,o),e,t,n,s,c)}fruit(e,t,n,r,i,a,o,s=0){this.part(new T(1,9,6).scale(r,i,a),e,t,n,o,s)}finish(e){let t=new b;for(let[e,n]of[[`position`,this.positions],[`normal`,this.normals],[`color`,this.colors]])t.setAttribute(e,new a(n,3));let n=new m(t,new S({vertexColors:!0,roughness:.89}));return n.name=e,n.castShadow=n.receiveShadow=!0,n}};function vt(e){let t=new O;t.moveTo(-8.68,0),t.lineTo(8.68,0),t.lineTo(8.46,8.94),t.lineTo(-8.46,8.94),t.closePath();let n=1.81,r=5.56;for(let e of[-5.47,0,5.47]){let i=new s;i.moveTo(e-n,2.88),i.lineTo(e-n,r),i.absarc(e,r,n,Math.PI,0,!0),i.lineTo(e+n,2.88),i.closePath(),t.holes.push(i)}e.part(new c(t,{depth:1.75,curveSegments:11,bevelSegments:3,bevelSize:.146,bevelThickness:.14}),0,0,-.875,0xffac65),e.cake(0,1.3,0,17.92,2.85,2.36,.27,0xd97540),e.cake(0,2.61,0,17.89,.52,2.42,.18,0xffc778);for(let t of[-5.47,0,5.47]){let i=new O;i.moveTo(-2.39,2.86),i.lineTo(-2.39,r),i.absarc(0,r,2.39,Math.PI,0,!0),i.lineTo(2.39,2.86),i.lineTo(n,2.86),i.lineTo(n,r),i.absarc(0,r,n,0,Math.PI,!1),i.lineTo(-1.81,2.86),i.closePath(),e.part(new c(i,{depth:.12,curveSegments:9,bevelSegments:2,bevelSize:.055,bevelThickness:.07}),t,0,.98,0xffdd9b),e.cake(t,7.77,1.19,.88,.86,.37,.11,0xf88642)}for(let t of[-8.11,-2.735,2.735,8.11])e.cake(t,5.49,1.15,1.42,.4,.42,.13,0xffca79),e.cake(t,3.21,1.14,1.6,.65,.51,.12,0xffb56b);e.cake(0,8.57,0,17.5,.4,2.38,.13,0xe4753c),e.cake(0,8.92,0,17.8,.38,2.52,.12,0xffd989),e.cake(0,9.28,0,17.96,.58,2.68,.22,8830759),e.cake(0,9.54,0,17.89,.39,2.64,.18,0xbce638)}function yt(e){e.cake(0,-.62,0,8.57,2.1,2.88,.75,0xcc6c45),e.cake(0,.64,0,8.48,1.67,2.76,.71,0xf19658),e.cake(0,1.43,0,8.29,.49,2.43,.22,0xffc282);let t=(t,n,r,i)=>{let a=new O;a.absarc(0,0,n,-.06,2.78,!1),a.absarc(0,0,t,2.78,-.06,!0),a.closePath(),e.part(new c(a,{depth:i*2,bevelSegments:2,bevelSize:.082,bevelThickness:.07,curveSegments:15}),0,1.58,-i,r)};t(2.25,3.35,0xf89543,.74),t(2.71,3.05,0xffcb72,.8),t(3.35,3.77,9819957,.91),e.cake(3.01,1.87,0,1.89,.8,1.95,.28,0xffc37b)}function bt(e,t){if(e.fruit(0,.01,0,1.18,.24,.71,7843377),e.fruit(-.42,.37,-.08,.32,.68,.26,7713572,.78),e.fruit(.02,.53,-.19,.28,.7,.25,0x9aca25,.22),e.fruit(.41,.44,-.06,.31,.64,.26,6728993,-.74),t){for(let t=0;t<5;t++){let n=t*Math.PI*.4;e.fruit(.25*Math.sin(n)-.11,.48+.19*Math.cos(n),.33+.13*Math.cos(n),.171,.162,.148,0xfffaeb)}e.fruit(-.11,.521,.401,.159,.156,.154,0xffb324)}}function xt(e,t,n){n&&e.cake(0,-.91,0,1.99,2.1,1.88,.72,0xe58747),e.fruit(0,.03,0,1.13,.37,1.03,9484587),e.part(new h(.161,.294,1.68,9),0,.87,0,9916458,-.06),e.cake(0,1.86,0,2.03,1.55,1.88,.69,5414434,-.064),e.cake(-.21,2.55,-.03,1.62,1.31,1.47,.61,8244004,.09),e.fruit(.64,2.22,.36,.53,.49,.59,6929699),e.fruit(-.21,3.19,.03,.33,.13,.16,0xb1de31,.51),t&&(e.fruit(-.36,2.26,.76,.211,.216,.214,0xffb32d),e.fruit(.32,1.93,.89,.158,.171,.16,0xffd650))}function St(e){let t=(t,n,r,i)=>{let a=new O,o=2.48;a.moveTo(-n,0),a.lineTo(-n,o),a.absarc(0,o,n,Math.PI,0,!0),a.lineTo(n,0),a.lineTo(t,0),a.lineTo(t,o),a.absarc(0,o,t,0,Math.PI,!1),a.lineTo(-t,0),a.closePath(),e.part(new c(a,{depth:r,bevelSegments:2,bevelSize:.082,bevelThickness:.085,curveSegments:18}),0,0,-r*.5,i)};t(4.49,6.51,2.1,0xf2914f),t(4.46,5.08,2.32,0xffdb94),t(5.89,6.32,2.22,0xffb76b);for(let t of[-1,1]){let n=5.58*t;e.cake(n,.37,0,2.56,1.08,2.69,.29,0xd97540),e.cake(n,1,0,2.44,.47,2.61,.14,0xffb769),e.cake(n,2.43,0,2.43,.44,2.67,.17,0xffcf86)}let n=new O;n.absarc(0,0,6.91,.73,2.48,!1),n.absarc(0,0,6.48,2.48,.73,!0),n.closePath(),e.part(new c(n,{depth:2.26,curveSegments:18,bevelSegments:3,bevelSize:.18,bevelThickness:.18}),0,2.48,-1.13,0xace12e),e.cake(0,7.63,0,1.34,1.46,2.82,.25,0xffae51);for(let t of[-1,1])e.cake(0,7.68,1.426*t,.61,.61,.154,.09,0xffedb5,Math.PI*.25)}function Ct(e){e.cake(0,.12,0,2.65,.88,2.56,.28,0xd97540),e.cake(0,.6,0,2.48,.47,2.42,.16,0xffbc68),e.cake(0,1.5,0,2.05,1.87,2.03,.22,0xf08a48);for(let t of[-1,1])e.cake(0,1.51,t,.46,1.41,.2,.08,0xffac65),e.cake(t,1.51,0,.2,1.41,.46,.08,0xffac65);e.cake(0,2.36,0,2.36,.41,2.32,.14,0xdf7039),e.cake(0,2.74,0,2.64,.52,2.63,.18,0xffd989)}function wt(e){e.cake(0,.29,0,8.29,1.52,2.03,.31,0xcb6840),e.cake(0,1.17,0,8.14,.42,1.84,.16,0xffb96d),e.cake(0,1.84,0,8.02,1.13,1.65,.25,0xf88d4c);for(let t of[-3.24,0,3.24])e.cake(t,1.29,0,.78,2.45,2.11,.22,0xe57941),e.cake(t,2.25,0,1.03,.46,2.32,.13,0xffac65);e.cake(0,2.68,0,8.28,.58,2.28,.19,0xffd989)}function Tt(e){e.cake(0,.03,0,3.17,.73,3.03,.3,0xe57d41),e.cake(0,.38,0,3.24,.39,3.14,.17,0xffbf78),e.cake(0,.56,0,3.44,.46,3.29,.21,7911458),e.cake(0,.79,0,3.39,.51,3.24,.25,0xbce638)}function Et(e){for(let[t,n,r,i,a,o,s,c]of[[-.45,.21,-.16,2.24,2.26,1.86,.24,0xd47e53],[.76,.02,.29,1.69,1.63,1.83,-.23,0xee9a60],[-1.21,.06,.65,1.21,.94,1.06,-.31,0xffc478],[1.71,-.02,-.43,.83,1.09,.86,.27,0xd37f4b]])e.cake(t,n,r,i,a,o,Math.min(i,a,o)*.38,c,s)}function Dt(e){let t=(t,n,r,i,a)=>e.part(new h(r,n,i,20),0,t,0,a);t(-.06,.53,.86,.67,1473923),t(.42,.85,.66,.33,0xff5e31),t(.71,.66,.57,.27,0xfff0cc),t(.98,.57,.44,.28,0xed431f),e.part(new i(.87,.098,7,24).rotateX(Math.PI/2),0,.26,0,0xffe6a3);for(let t of[-.32,.32])e.cake(t,1.56,0,.12,.98,.15,.06,1466738);e.cake(0,2,0,.84,.18,.27,.08,1466738),t(1.69,.24,.13,.39,0xffbc26),e.fruit(0,1.46,0,.1,.11,.1,0xfa7a1f),e.part(new i(.156,.052,6,16),0,2.21,0,0xffcf4d)}function Ot(e){return e.kind===`tree`?Number(e.scale>1)+2*Number(e.at[0]>48):e.kind===`bush`?Number(e.scale>.7):0}function kt(e,t){switch(t.kind){case`aqueduct`:return vt(e);case`crescent`:return yt(e);case`tree`:return xt(e,!!(Ot(t)&1),!!(Ot(t)&2));case`bush`:return bt(e,!!Ot(t));case`arch`:return St(e);case`column`:return Ct(e);case`seawall`:return wt(e);case`turf`:return Tt(e);case`rock`:return Et(e);case`buoy`:return Dt(e);default:throw Error(`Unknown Tidecut kit piece.`)}}export{Re as a,Me as c,ve as d,ht as i,L as l,Ot as n,je as o,kt as r,Ae as s,_t as t,_e as u};