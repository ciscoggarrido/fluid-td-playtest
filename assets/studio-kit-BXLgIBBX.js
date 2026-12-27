//# allFunctionsCalledOnLoad
import{i as e}from"./three.module-DywH7xFp.js";import{E as t,Hn as n,La as r,Lt as i,Or as a,Pt as o,Rn as s,U as c,Wi as l,ar as u,ct as d,ft as f,in as p,io as m,ir as h,j as g,jr as _,mr as v,no as y,pa as b,qa as x,qt as S,ra as C,ro as w,sn as T,ta as E,tr as D,z as O,zi as k}from"./three.core-DYovrwfO.js";import{t as A}from"./rounded-box-B1ZhUrcu.js";import{d as j}from"./big-small-CfzY1TYF.js";import"./surface-BmPaMeOa.js";import{a as M}from"./lake-site-B-0jGV3y.js";import{t as ee}from"./water-ink-QiVVVxMf.js";import{t as N}from"./noise-DF4vWvkU.js";import{t as te}from"./ground-pigment-31PnzmxH.js";import"./pines-BDHmaSYC.js";import{i as P,r as F}from"./reacts-BMsWMJRZ.js";var I=-1.05,L={spanX:256,spanZ:208,resolution:8},R=3,z=4,B=255/(R*L.resolution);function V(e,t=I,n=-80,r=-104,{spanX:i,spanZ:a,resolution:o}=L){let c=i*o,l=a*o,d=new Uint8Array(c*l).fill(255),p=c,g=0,_=l,v=0;function y(e,t){let i=(e.x-n)*o-.5,a=(e.z-r)*o-.5,s=(t.x-e.x)*o,u=(t.z-e.z)*o,f=Math.ceil(Math.max(Math.abs(s),Math.abs(u))/3);if(!f)return;let m=1/(s*s+u*u),h=-9,y=-9;for(let e=0;e<=f;e++){let t=Math.round(i+e/f*s),n=Math.round(a+e/f*u);p=Math.min(p,t-3),g=Math.max(g,t+3),_=Math.min(_,n-3),v=Math.max(v,n+3);for(let e=Math.max(1,n-3),r=Math.min(l-2,n+3);e<=r;e++){let n=Math.abs(e-y)<=3,r=Math.max(1,n&&t>=h?Math.max(t-3,h+4):t-3),o=Math.min(c-2,n&&t<h?Math.min(t+3,h-4):t+3);for(let t=r;t<=o;t++){let n=Math.max(0,Math.min(1,((t-i)*s+(e-a)*u)*m)),r=t-i-s*n,o=e-a-u*n,l=e*c+t,f=Math.round(Math.sqrt(r*r+o*o)*R);f<d[l]&&(d[l]=f)}}h=t,y=n}}let b=new w,x=new w,S=new w,C=new w,E=new w;function D(e,n){let{index:r,attributes:{position:i}}=e.geometry;if(!i)return;let a=new Uint8Array(i.count),o=0;for(let e=0;e<i.count;e++)o+=a[e]=+(b.fromBufferAttribute(i,e).applyMatrix4(n).y>=t);if(!o||o===i.count)return;let s=r?.array,c=r?.count??i.count;for(let e=0;e+2<c;e+=3){let r=s?s[e]:e,o=s?s[e+1]:e+1,c=s?s[e+2]:e+2,l=a[r],u=a[o],d=a[c];if(l===u&&u===d)continue;b.fromBufferAttribute(i,r).applyMatrix4(n),x.fromBufferAttribute(i,o).applyMatrix4(n),S.fromBufferAttribute(i,c).applyMatrix4(n);let f=l===u?S:l===d?x:b,p=f===b?x:b,m=f===S?x:S;C.lerpVectors(f,p,(t-f.y)/(p.y-f.y)),E.lerpVectors(f,m,(t-f.y)/(m.y-f.y)),y(C,E)}}function O(e,t){if(!e.visible)return;let n=new h;if(e.matrixAutoUpdate?n.compose(e.position,e.quaternion,e.scale):n.copy(e.matrix),n.premultiply(t),e instanceof T){let t=new h;for(let r=0;r<e.count;r++)e.getMatrixAt(r,t),D(e,t.premultiply(n))}else e instanceof u&&D(e,n);for(let t of e.children)O(t,n)}for(let t of e)O(t,new h);let A=Math.ceil(255/R);p=Math.max(1,p-A),g=Math.min(c-2,g+A),_=Math.max(1,_-A),v=Math.min(l-2,v+A);for(let e of[1,-1]){let t=e*c;for(let n=e===1?_:v;n>=_&&n<=v;n+=e){let r=n*c+(e===1?p:g),i=d[r-e],a=d[r-t-e],o=d[r-t];for(let n=p;n<=g;n++,r+=e){let n=d[r-t+e],s=d[r];i+R<s&&(s=i+R),o+R<s&&(s=o+R),a+z<s&&(s=a+z),n+z<s&&(s=n+z),d[r]=i=s,a=o,o=n}}}let j=new f(d,c,l,k);return j.name=`Tidecut · cliff waterline`,j.minFilter=j.magFilter=s,j.needsUpdate=!0,{texture:j,rect:new m(n,r,i,a),span:255/(R*o)}}function H(e){for(let t of e){let e;if(t.traverse(t=>{let n=t.userData.tidecutLip;n&&!e&&[n.x,n.z,n.y,n.width].every(Number.isFinite)&&n.width>0&&n.y>-1.05&&(e=n)}),e)return e}return null}function ne(e){let t=new O([[-.02,-8.75],[.06,-3],[.08,-.8],[.02,-.05],[-.15,.45],[-.55,.7],[-1.4,.95],[-4,1.2],[-7,1.35],[-10.65,1.55]].map(([t,n])=>new w(e.x,e.y+t*(e.y-I+.6)/10.65,e.z+n))),n=[],r=[],a=[];for(let i=0;i<=54;i++){let o=i/54,s=t.getPointAt(o),c=t.getTangentAt(o);for(let t=0;t<=42;t++){let l=t/42*2-1,u=l*(e.width/2+.05+.14*o+.25*o**6+.07*Math.cos(o*10)),d=.082*Math.cos(13*l+o*3)+.038*Math.sin(29*l-o*4)-.078*l*l-.51*l**20;if(n.push(s.x+u,s.y+d*c.z,s.z-d*c.y),r.push(t/42,o),i&&t){let e=i*43+t,n=e-42-2;a.push(n,e-1,e,n,e,n+1)}}}let o=new g;return o.setAttribute(`position`,new i(n,3)),o.setAttribute(`uv`,new i(r,2)),o.setIndex(a),o}var re=`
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
}`,ie=`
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
}`;function ae(t,n,r){let i=new E({fog:!0,uniforms:{...x.clone(e.fog),clock:t},vertexShader:`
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
      }`}),a=new b(1,12,8),o=new T(a,i,62),s=new p(new Float32Array(248),4),c=new h,l=e=>D.euclideanModulo(Math.sin(e*83.03+16)*11487,1);for(let e=0;e<62;e++){let t=e>=34,n=e>=12&&!t,i=t?l(e+80):n?(e-12)/21:e/11,a=t?.045+.064*l(e):n?.22+.42*l(e):.56+.59*l(e),u=(i-.5)*(r+1.52)+.36*(l(e+8)-.5);c.makeScale(a,a*(t?1.32:n?.66:1.03),a*.88),c.setPosition(u,t?-.18:(n?.03:.19)+.43*l(e+70),(n?.72:.05)+l(e+40)*.66),o.setMatrixAt(e,c),s.setXYZW(e,l(e+2),(t?.89:.44)+.35*l(e+1),t?1.2+1.55*l(e+7):0,u*.28)}return a.setAttribute(`beat`,s),o.name=`Tidecut · tumbling spray`,o.position.set(n.x,I,n.y),o.computeBoundingSphere(),o.boundingSphere.radius+=3,o}function oe(t,n,r){let i=H(r);if(!i)return null;let a=new y(i.x,i.z+1.55),o=new u(ne(i),new E({fog:!0,side:2,uniforms:{...x.clone(e.fog),clock:t,ink:n},vertexShader:re,fragmentShader:ie}));return o.name=`Tidecut · arcade falls`,{curtain:o,spray:ae(t,a,i.width),pool:a}}var U=`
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
`,se=`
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
`;function ce(){let e=new Uint8Array(262144),t=12341,r=e=>e*e*(3-2*e);for(let n=0;n<3;n++){let i=16<<n,a=Uint8Array.from({length:i*i},()=>(t=Math.imul(t,1664525)+0x3c6ef35f|0,t>>>24));for(let t=0;t<256;t++){let o=t*i/256,s=Math.floor(o)*i,c=(s+i)%(i*i),l=r(o-Math.floor(o));for(let o=0;o<256;o++){let u=o*i/256,d=Math.floor(u),f=(d+1)%i,p=r(u-d),m=a[s+d]*(1-p)+a[s+f]*p,h=a[c+d]*(1-p)+a[c+f]*p;e[(t*256+o)*4+n]=Math.round(m*(1-l)+h*l)}}}let i=new f(e,256,256);return i.name=`Tidecut · ripples`,i.wrapS=i.wrapT=l,i.minFilter=n,i.magFilter=s,i.generateMipmaps=i.needsUpdate=!0,i}var W=`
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
}`,le=`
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
${U}
#endif
#ifdef REACTS
${F}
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
${se}  // SEABED END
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
}`;function ue(...e){return G(e,I,48,30)}function de(e,t,n,...r){let i=e.getObjectByName(`XL terrain chunks`),a=i??e.getObjectByName(`Quarry wall faces`),o=new S;o.scale.copy(e.scale),o.add(a.clone(!!i));let s=i?{spanX:t+64,spanZ:n+64,resolution:2}:void 0;return G([o,...r],-.34,t/2,n/2,s,s?void 0:me(o,t/2,n/2))}function fe(e,t,n){let{texture:r,rect:i,span:a}=V(t,-.34,n.left,n.back,{spanX:n.spanX,spanZ:n.spanZ,resolution:3});e.defines.OUTER_LANDS=1,Object.assign(e.uniforms,{outerCoast:{value:r},outerBounds:{value:i},outerSpan:{value:a}})}var pe=j?14:0;function me(e,n,r){let i=new t().setFromObject(e),a=(e,t)=>2*Math.ceil(Math.max(t,e+B+1+pe));if(i.isEmpty())return;let o=a(Math.max(n-i.min.x,i.max.x-n),128),s=a(Math.max(r-i.min.z,i.max.z-r),104);return o>256||s>208?{spanX:o,spanZ:s,resolution:8}:void 0}function G(t,n,r,i,a,o){let s=new S;s.name=`Tidecut · sea`;let c={value:0},l={value:ce()},{texture:d,rect:f,span:p}=V(t,n,a?-32:r-(o?.spanX??256)/2,a?-32:i-(o?.spanZ??208)/2,a??o),m=oe(c,l,t),h=new u(new _(a?6e3:1600,a?6e3:1600).rotateX(-Math.PI/2).translate(r,n,i),new E({fog:!0,uniforms:{...x.clone(e.fog),clock:c,ink:l,boardHalf:{value:new y(r,i)},seaDrops:P.seaDrops,bounds:{value:f},coastline:{value:d},impact:{value:m?.pool??new y},span:{value:p}},defines:m?{TIDECUT_FALL:1}:{},vertexShader:W,fragmentShader:le}));h.name=`Tidecut · sheltered shelf`,h.renderOrder=10;let g=m?[h,m.curtain,m.spray]:[h];for(let e of g)e.raycast=()=>{},s.add(e);return{group:s,surface:h,shore:{texture:d,rect:f,span:p},update(e){c.value=e},dispose(){d.dispose(),l.value.dispose(),m?.spray.dispose();for(let e of g)e.geometry.dispose(),e.material.dispose()}}}var{cos:K,sin:q,PI:J}=Math,Y=96,X=J*2,Z=-.105,Q=new y(-.82,-.67);function he(e,t,n,r={value:0}){let a=[],o=[],s=[],l=[],d=(e,t,n,r,i=1,c=0)=>(a.push(e,t,n),o.push(r.r,r.g,r.b),s.push(i,c),a.length/3-1);function f(e,t,n){for(let r=0;r<n;r++){let i=(r+1)%n;l.push(e+r,t+r,t+i,e+r,t+i,e+i)}}let p=(e,t)=>new c(n?t:e),m=p(0xd38f4e,0xe6be82),h=p(0xffdf8b,0xffebb5),_=p(7557166,7821378),v=p(8225824,6132262),y=p(0xb7d336,0x99dc3f),b=new c(0xfffcde),x=e=>[K(e)*M(e),q(e)*M(e)],S=e=>t(e)/M(e),C=Array.from({length:Y},(e,t)=>S(X*t/Y)),T=Math.min(...C)-.05,D=new w(e.x/2,e.z/2,T/2),O=(e,t)=>Math.min(T-.044,e*.85+.031*q(4*t+.24)),k=d(0,Z,0,b,0,0);for(let e=0;e<Y;e++){let t=X*e/Y,n=O(C[e],t),[r,i]=x(t),a=d(r*n,Z,i*n,b,0,1);l.push(k,a,e===95?1:a+1)}let A=a.length/3;for(let e=0;e<Y;e++){let t=X*e/Y,[n,r]=x(t),i=C[e],a=O(i,t),o=.77+.19*K(t)-.16*q(t)+.042*K(5*t),s=m.clone().lerp(h,.45+.25*q(3*t+.9)),c=Math.min(T-.012,a+(i-a)*(.32+.15*q(5*t))),l=Math.max(c+.025,a+(i-a)*(.65+.16*q(4*t)+.15*K(9*t))),u=(e,t,i,a)=>d(n*e,t,r*e,i.clone().multiplyScalar(a));u(a,Z,_,.9),u(a+(c-a)*.52,-.054,m,o),u(c,.013,s,o+.07),u(l,.016+.006*q(6*t),h,o+.1),u(l+(i-l)*.42,.022,v,.69),u(i,.011,y,.78)}for(let e=0;e<Y;e++){let t=A+e*6,n=A+(e+1)%Y*6;for(let e=0;e<5;e++)l.push(t+e,n+e,t+e+1,n+e,n+e+1,t+e+1)}let j=new c(1472897),P=new c(1198939),F=new c(0xf4af42),I=a.length/3;for(let[e,t,n]of[[.16,-.042,P],[.219,.018,j],[.21,.078,b],[.186,.104,b],[.131,.105,F],[.109,.091,P]]){let r=a.length/3;for(let r=0;r<24;r++){let i=r/24*X;d(Q.x+K(i)*e,Z+t,Q.y+q(i)*e,n.clone().multiplyScalar(.88+.21*q(i)-.17*K(i)),2)}r>I&&f(r-24,r,24)}let L=d(Q.x,-.013999999999999999,Q.y,P,2);for(let e=0;e<24;e++)l.push(L,L-24+e,L-24+(e+1)%24);for(let e of[-.052,0,.052]){let t=a.length/3;for(let t of[-.088,.088])for(let n of[-.012,.012])d(Q.x+e+n,-.007999999999999993,Q.y+t,F,2);l.push(t,t+1,t+2,t+2,t+1,t+3)}let R=N(33968);for(let e of[-1.04,2.38])for(let t=0;t<15;t++){let t=e+.32*R(),[n,r]=x(t),i=S(t)-.068,a=.023+.031*R(),o=.13+.33*R(),s=.104+R()*.15,c=(e,t,i,a)=>d(n*e-r*t,i,r*e+n*t,a),u=c(i,-a,.016,v);c(i,a,.016,v),c(i-s*.26,-a*.82,o*.69,y),c(i-s*.26,a*.82,o*.69,y),c(i-s,.079*(R()-.5),o,y.clone().lerp(h,.38)),l.push(u,u+1,u+2,u+1,u+2,u+3,u+2,u+3,u+4)}for(let e=0;e<31;e++){let e=X*R(),[t,n]=x(e),r=.4+.6*R();for(let i=0;i<6;i++){let i=S(e)-.031+.072*R(),a=.01+.018*R(),o=.18*(R()-.5),s=(.042+.088*R())*r,c=.031+R()*.086,u=d(t*i-n*(o+a),.014,n*i+t*(o+a),v);d(t*i-n*(o-a),.014,n*i+t*(o-a),y.clone().multiplyScalar(.62)),d(t*(i-c)-n*o+.062,s,n*(i-c)+t*o-.04,y.clone().lerp(h,.28*R())),l.push(u,u+1,u+2)}}if(e.halfBlocks)for(let e=0;e<78;e++){let t=Math.round(e/19.5),n=t*J/2+Math.atan((e/19.5-t)*2);if(e%12==0||R()<.16)continue;let r=S(n)-.07-R()*.11,i=.054+R()*.103,[o,s]=x(n),c=.13+R()*.54,u=e%8==0?v:m.clone().lerp(h,.08+R()*.47),p=a.length/3;for(let e=0;e<4;e++)for(let t=0;t<8;t++){let a=X*(t+.5)/8,l=i*[.87,1.06,.96,.72][e]*(.92+.16*R()),f=l*K(a),p=.83*l*q(a),m=[-.12,.04,.74*c,c][e]+.022*R();d((r+p)*o-f*s,m,(r+p)*s+f*o,u.clone().multiplyScalar([.22,.48,.81,1.17][e]*(.87+.28*q(a+n))))}for(let e=0;e<3;e++)f(p+e*8,p+(e+1)*8,8);let g=d(r*o,c+.03,r*s,u.clone().lerp(h,.58));for(let e=0;e<8;e++)l.push(g,p+24+e,p+24+(e+1)%8)}let z=new g;z.setAttribute(`position`,new i(a,3)),z.setAttribute(`color`,new i(o,3)),z.setAttribute(`uv`,new i(s,2)),z.setIndex(l);let B=new E({side:2,uniforms:{clock:r,eye:{value:Q},ink:{value:te()},waves:{value:ee()},reach:{value:e.halfBlocks??1},shallows:{value:p(6744270,7795392)},deep:{value:p(553889,556434)},body:{value:p(1359056,1557688)},glint:{value:p(0xfff8d7,0xf2ffff)}},vertexShader:ge,fragmentShader:_e}),V=new u(z,B);V.name=`Quarry / spring intake`,V.position.set(e.x,e.y,e.z).divideScalar(2);let H=e.halfBlocks??1;return V.scale.set(H/2,.5,H/2),e.halfBlocks&&(B.uniforms.deep.value.setHex(345944),B.uniforms.body.value.setHex(301467),B.uniforms.shallows.value.setHex(5299394)),D.z*=H,V.raycast=()=>{},{mesh:V,cut:D}}var ge=`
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
}`,_e=`
uniform float clock;
uniform vec3 deep,body,shallows,glint;
uniform sampler2D ink,waves;
uniform float reach;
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
    vec2 q=p*reach;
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
}`,ve=class{positions=[];normals=[];colors=[];pose=new h;at(e,t,n,r,i=1){this.pose.makeRotationY(r).scale(new w(i,i,i)).setPosition(e,t,n)}part(e,t,n,r,i,a=0){let o=this.pose.clone().multiply(new h().makeRotationZ(a).setPosition(t,n,r));e.applyMatrix4(o);let{index:s,attributes:{position:l,normal:u}}=e,d=s?.array,f=l.array,p=u.array,{r:m,g,b:_}=new c(i);for(let e=0;e<(d?.length??l.count);e++){let t=3*(d?d[e]:e),n=.91+.09*p[t+1];this.positions.push(f[t],f[t+1],f[t+2]),this.normals.push(p[t],p[t+1],p[t+2]),this.colors.push(n*m,n*g,n*_)}e.dispose()}cake(e,t,n,r,i,a,o,s,c=0){this.part(new A(r,i,a,2,o),e,t,n,s,c)}fruit(e,t,n,r,i,a,o,s=0){this.part(new b(1,9,6).scale(r,i,a),e,t,n,o,s)}finish(e){let t=new g;for(let[e,n]of[[`position`,this.positions],[`normal`,this.normals],[`color`,this.colors]])t.setAttribute(e,new i(n,3));let n=new u(t,new v({vertexColors:!0,roughness:.89}));return n.name=e,n.castShadow=n.receiveShadow=!0,n}};function ye(e){let t=new C;t.moveTo(-8.68,0),t.lineTo(8.68,0),t.lineTo(8.46,8.94),t.lineTo(-8.46,8.94),t.closePath();let n=1.81,r=5.56;for(let e of[-5.47,0,5.47]){let i=new a;i.moveTo(e-n,2.88),i.lineTo(e-n,r),i.absarc(e,r,n,Math.PI,0,!0),i.lineTo(e+n,2.88),i.closePath(),t.holes.push(i)}e.part(new o(t,{depth:1.75,curveSegments:11,bevelSegments:3,bevelSize:.146,bevelThickness:.14}),0,0,-.875,0xffac65),e.cake(0,1.3,0,17.92,2.85,2.36,.27,0xd97540),e.cake(0,2.61,0,17.89,.52,2.42,.18,0xffc778);for(let t of[-5.47,0,5.47]){let i=new C;i.moveTo(-2.39,2.86),i.lineTo(-2.39,r),i.absarc(0,r,2.39,Math.PI,0,!0),i.lineTo(2.39,2.86),i.lineTo(n,2.86),i.lineTo(n,r),i.absarc(0,r,n,0,Math.PI,!1),i.lineTo(-1.81,2.86),i.closePath(),e.part(new o(i,{depth:.12,curveSegments:9,bevelSegments:2,bevelSize:.055,bevelThickness:.07}),t,0,.98,0xffdd9b),e.cake(t,7.77,1.19,.88,.86,.37,.11,0xf88642)}for(let t of[-8.11,-2.735,2.735,8.11])e.cake(t,5.49,1.15,1.42,.4,.42,.13,0xffca79),e.cake(t,3.21,1.14,1.6,.65,.51,.12,0xffb56b);e.cake(0,8.57,0,17.5,.4,2.38,.13,0xe4753c),e.cake(0,8.92,0,17.8,.38,2.52,.12,0xffd989),e.cake(0,9.28,0,17.96,.58,2.68,.22,8830759),e.cake(0,9.54,0,17.89,.39,2.64,.18,0xbce638)}function be(e){e.cake(0,-.62,0,8.57,2.1,2.88,.75,0xcc6c45),e.cake(0,.64,0,8.48,1.67,2.76,.71,0xf19658),e.cake(0,1.43,0,8.29,.49,2.43,.22,0xffc282);let t=(t,n,r,i)=>{let a=new C;a.absarc(0,0,n,-.06,2.78,!1),a.absarc(0,0,t,2.78,-.06,!0),a.closePath(),e.part(new o(a,{depth:i*2,bevelSegments:2,bevelSize:.082,bevelThickness:.07,curveSegments:15}),0,1.58,-i,r)};t(2.25,3.35,0xf89543,.74),t(2.71,3.05,0xffcb72,.8),t(3.35,3.77,9819957,.91),e.cake(3.01,1.87,0,1.89,.8,1.95,.28,0xffc37b)}function xe(e,t){if(e.fruit(0,.01,0,1.18,.24,.71,7843377),e.fruit(-.42,.37,-.08,.32,.68,.26,7713572,.78),e.fruit(.02,.53,-.19,.28,.7,.25,0x9aca25,.22),e.fruit(.41,.44,-.06,.31,.64,.26,6728993,-.74),t){for(let t=0;t<5;t++){let n=t*Math.PI*.4;e.fruit(.25*Math.sin(n)-.11,.48+.19*Math.cos(n),.33+.13*Math.cos(n),.171,.162,.148,0xfffaeb)}e.fruit(-.11,.521,.401,.159,.156,.154,0xffb324)}}function Se(e,t,n){n&&e.cake(0,-.91,0,1.99,2.1,1.88,.72,0xe58747),e.fruit(0,.03,0,1.13,.37,1.03,9484587),e.part(new d(.161,.294,1.68,9),0,.87,0,9916458,-.06),e.cake(0,1.86,0,2.03,1.55,1.88,.69,5414434,-.064),e.cake(-.21,2.55,-.03,1.62,1.31,1.47,.61,8244004,.09),e.fruit(.64,2.22,.36,.53,.49,.59,6929699),e.fruit(-.21,3.19,.03,.33,.13,.16,0xb1de31,.51),t&&(e.fruit(-.36,2.26,.76,.211,.216,.214,0xffb32d),e.fruit(.32,1.93,.89,.158,.171,.16,0xffd650))}function Ce(e){let t=(t,n,r,i)=>{let a=new C,s=2.48;a.moveTo(-n,0),a.lineTo(-n,s),a.absarc(0,s,n,Math.PI,0,!0),a.lineTo(n,0),a.lineTo(t,0),a.lineTo(t,s),a.absarc(0,s,t,0,Math.PI,!1),a.lineTo(-t,0),a.closePath(),e.part(new o(a,{depth:r,bevelSegments:2,bevelSize:.082,bevelThickness:.085,curveSegments:18}),0,0,-r*.5,i)};t(4.49,6.51,2.1,0xf2914f),t(4.46,5.08,2.32,0xffdb94),t(5.89,6.32,2.22,0xffb76b);for(let t of[-1,1]){let n=5.58*t;e.cake(n,.37,0,2.56,1.08,2.69,.29,0xd97540),e.cake(n,1,0,2.44,.47,2.61,.14,0xffb769),e.cake(n,2.43,0,2.43,.44,2.67,.17,0xffcf86)}let n=new C;n.absarc(0,0,6.91,.73,2.48,!1),n.absarc(0,0,6.48,2.48,.73,!0),n.closePath(),e.part(new o(n,{depth:2.26,curveSegments:18,bevelSegments:3,bevelSize:.18,bevelThickness:.18}),0,2.48,-1.13,0xace12e),e.cake(0,7.63,0,1.34,1.46,2.82,.25,0xffae51);for(let t of[-1,1])e.cake(0,7.68,1.426*t,.61,.61,.154,.09,0xffedb5,Math.PI*.25)}function we(e){e.cake(0,.12,0,2.65,.88,2.56,.28,0xd97540),e.cake(0,.6,0,2.48,.47,2.42,.16,0xffbc68),e.cake(0,1.5,0,2.05,1.87,2.03,.22,0xf08a48);for(let t of[-1,1])e.cake(0,1.51,t,.46,1.41,.2,.08,0xffac65),e.cake(t,1.51,0,.2,1.41,.46,.08,0xffac65);e.cake(0,2.36,0,2.36,.41,2.32,.14,0xdf7039),e.cake(0,2.74,0,2.64,.52,2.63,.18,0xffd989)}function Te(e){e.cake(0,.29,0,8.29,1.52,2.03,.31,0xcb6840),e.cake(0,1.17,0,8.14,.42,1.84,.16,0xffb96d),e.cake(0,1.84,0,8.02,1.13,1.65,.25,0xf88d4c);for(let t of[-3.24,0,3.24])e.cake(t,1.29,0,.78,2.45,2.11,.22,0xe57941),e.cake(t,2.25,0,1.03,.46,2.32,.13,0xffac65);e.cake(0,2.68,0,8.28,.58,2.28,.19,0xffd989)}function Ee(e){e.cake(0,.03,0,3.17,.73,3.03,.3,0xe57d41),e.cake(0,.38,0,3.24,.39,3.14,.17,0xffbf78),e.cake(0,.56,0,3.44,.46,3.29,.21,7911458),e.cake(0,.79,0,3.39,.51,3.24,.25,0xbce638)}function De(e){for(let[t,n,r,i,a,o,s,c]of[[-.45,.21,-.16,2.24,2.26,1.86,.24,0xd47e53],[.76,.02,.29,1.69,1.63,1.83,-.23,0xee9a60],[-1.21,.06,.65,1.21,.94,1.06,-.31,0xffc478],[1.71,-.02,-.43,.83,1.09,.86,.27,0xd37f4b]])e.cake(t,n,r,i,a,o,Math.min(i,a,o)*.38,c,s)}function Oe(e){let t=(t,n,r,i,a)=>e.part(new d(r,n,i,20),0,t,0,a);t(-.06,.53,.86,.67,1473923),t(.42,.85,.66,.33,0xff5e31),t(.71,.66,.57,.27,0xfff0cc),t(.98,.57,.44,.28,0xed431f),e.part(new r(.87,.098,7,24).rotateX(Math.PI/2),0,.26,0,0xffe6a3);for(let t of[-.32,.32])e.cake(t,1.56,0,.12,.98,.15,.06,1466738);e.cake(0,2,0,.84,.18,.27,.08,1466738),t(1.69,.24,.13,.39,0xffbc26),e.fruit(0,1.46,0,.1,.11,.1,0xfa7a1f),e.part(new r(.156,.052,6,16),0,2.21,0,0xffcf4d)}function $(e){return e.kind===`tree`?Number(e.scale>1)+2*Number(e.at[0]>48):e.kind===`bush`?Number(e.scale>.7):0}function ke(e,t){switch(t.kind){case`aqueduct`:return ye(e);case`crescent`:return be(e);case`tree`:return Se(e,!!($(t)&1),!!($(t)&2));case`bush`:return xe(e,!!$(t));case`arch`:return Ce(e);case`column`:return we(e);case`seawall`:return Te(e);case`turf`:return Ee(e);case`rock`:return De(e);case`buoy`:return Oe(e);default:throw Error(`Unknown Tidecut kit piece.`)}}export{de as a,I as c,he as i,B as l,$ as n,ue as o,ke as r,fe as s,ve as t,V as u};