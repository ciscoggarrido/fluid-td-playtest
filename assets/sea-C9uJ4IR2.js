//# allFunctionsCalledOnLoad
import{i as e}from"./three.module-D_XAK0-V.js";import{i as t,r as n}from"./reacts-DgdbJJZb.js";import{E as r,Hn as i,Lt as a,Rn as o,Wi as s,ar as c,ft as l,in as u,ir as d,j as f,jr as p,no as m,pa as h,qa as g,qt as _,ro as v,sn as y,ta as b,tr as x,z as S}from"./three.core-DYovrwfO.js";import{f as C}from"./big-small-Bpqolwmc.js";import{c as w,o as T,s as E}from"./studio-kit-DQods1FU.js";function D(e){for(let t of e){let e;if(t.traverse(t=>{let n=t.userData.tidecutLip;n&&!e&&[n.x,n.z,n.y,n.width].every(Number.isFinite)&&n.width>0&&n.y>-1.05&&(e=n)}),e)return e}return null}function O(e){let t=new S([[-.02,-8.75],[.06,-3],[.08,-.8],[.02,-.05],[-.15,.45],[-.55,.7],[-1.4,.95],[-4,1.2],[-7,1.35],[-10.65,1.55]].map(([t,n])=>new v(e.x,e.y+t*(e.y-T+.6)/10.65,e.z+n))),n=[],r=[],i=[];for(let a=0;a<=54;a++){let o=a/54,s=t.getPointAt(o),c=t.getTangentAt(o);for(let t=0;t<=42;t++){let l=t/42*2-1,u=l*(e.width/2+.05+.14*o+.25*o**6+.07*Math.cos(o*10)),d=.082*Math.cos(13*l+o*3)+.038*Math.sin(29*l-o*4)-.078*l*l-.51*l**20;if(n.push(s.x+u,s.y+d*c.z,s.z-d*c.y),r.push(t/42,o),a&&t){let e=a*43+t,n=e-42-2;i.push(n,e-1,e,n,e,n+1)}}}let o=new f;return o.setAttribute(`position`,new a(n,3)),o.setAttribute(`uv`,new a(r,2)),o.setIndex(i),o}var k=`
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
}`,A=`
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
}`;function j(t,n,r){let i=new b({fog:!0,uniforms:{...g.clone(e.fog),clock:t},vertexShader:`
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
      }`}),a=new h(1,12,8),o=new y(a,i,62),s=new u(new Float32Array(248),4),c=new d,l=e=>x.euclideanModulo(Math.sin(e*83.03+16)*11487,1);for(let e=0;e<62;e++){let t=e>=34,n=e>=12&&!t,i=t?l(e+80):n?(e-12)/21:e/11,a=t?.045+.064*l(e):n?.22+.42*l(e):.56+.59*l(e),u=(i-.5)*(r+1.52)+.36*(l(e+8)-.5);c.makeScale(a,a*(t?1.32:n?.66:1.03),a*.88),c.setPosition(u,t?-.18:(n?.03:.19)+.43*l(e+70),(n?.72:.05)+l(e+40)*.66),o.setMatrixAt(e,c),s.setXYZW(e,l(e+2),(t?.89:.44)+.35*l(e+1),t?1.2+1.55*l(e+7):0,u*.28)}return a.setAttribute(`beat`,s),o.name=`Tidecut · tumbling spray`,o.position.set(n.x,T,n.y),o.computeBoundingSphere(),o.boundingSphere.radius+=3,o}function M(t,n,r){let i=D(r);if(!i)return null;let a=new m(i.x,i.z+1.55),o=new c(O(i),new b({fog:!0,side:2,uniforms:{...g.clone(e.fog),clock:t,ink:n},vertexShader:k,fragmentShader:A}));return o.name=`Tidecut · arcade falls`,{curtain:o,spray:j(t,a,i.width),pool:a}}var N=`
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
`,P=`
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
`;function F(){let e=new Uint8Array(262144),t=12341,n=e=>e*e*(3-2*e);for(let r=0;r<3;r++){let i=16<<r,a=Uint8Array.from({length:i*i},()=>(t=Math.imul(t,1664525)+0x3c6ef35f|0,t>>>24));for(let t=0;t<256;t++){let o=t*i/256,s=Math.floor(o)*i,c=(s+i)%(i*i),l=n(o-Math.floor(o));for(let o=0;o<256;o++){let u=o*i/256,d=Math.floor(u),f=(d+1)%i,p=n(u-d),m=a[s+d]*(1-p)+a[s+f]*p,h=a[c+d]*(1-p)+a[c+f]*p;e[(t*256+o)*4+r]=Math.round(m*(1-l)+h*l)}}}let r=new l(e,256,256);return r.name=`Tidecut · ripples`,r.wrapS=r.wrapT=s,r.minFilter=i,r.magFilter=o,r.generateMipmaps=r.needsUpdate=!0,r}var I=`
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
}`,L=`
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
${N}
#endif
#ifdef REACTS
${n}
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
${P}  // SEABED END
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
}`;function R(...e){return U(e,T,48,30)}function z(e,t,n,...r){let i=e.getObjectByName(`XL terrain chunks`),a=i??e.getObjectByName(`Quarry wall faces`),o=new _;o.scale.copy(e.scale),o.add(a.clone(!!i));let s=i?{spanX:t+64,spanZ:n+64,resolution:2}:void 0;return U([o,...r],-.34,t/2,n/2,s,s?void 0:H(o,t/2,n/2))}function B(e,t,n){let{texture:r,rect:i,span:a}=w(t,-.34,n.left,n.back,{spanX:n.spanX,spanZ:n.spanZ,resolution:3});e.defines.OUTER_LANDS=1,Object.assign(e.uniforms,{outerCoast:{value:r},outerBounds:{value:i},outerSpan:{value:a}})}var V=C?14:0;function H(e,t,n){let i=new r().setFromObject(e),a=(e,t)=>2*Math.ceil(Math.max(t,e+E+1+V));if(i.isEmpty())return;let o=a(Math.max(t-i.min.x,i.max.x-t),128),s=a(Math.max(n-i.min.z,i.max.z-n),104);return o>256||s>208?{spanX:o,spanZ:s,resolution:8}:void 0}function U(n,r,i,a,o,s){let l=new _;l.name=`Tidecut · sea`;let u={value:0},d={value:F()},{texture:f,rect:h,span:v}=w(n,r,o?-32:i-(s?.spanX??256)/2,o?-32:a-(s?.spanZ??208)/2,o??s),y=M(u,d,n),x=new c(new p(o?6e3:1600,o?6e3:1600).rotateX(-Math.PI/2).translate(i,r,a),new b({fog:!0,uniforms:{...g.clone(e.fog),clock:u,ink:d,boardHalf:{value:new m(i,a)},seaDrops:t.seaDrops,bounds:{value:h},coastline:{value:f},impact:{value:y?.pool??new m},span:{value:v}},defines:y?{TIDECUT_FALL:1}:{},vertexShader:I,fragmentShader:L}));x.name=`Tidecut · sheltered shelf`,x.renderOrder=10;let S=y?[x,y.curtain,y.spray]:[x];for(let e of S)e.raycast=()=>{},l.add(e);return{group:l,surface:x,shore:{texture:f,rect:h,span:v},update(e){u.value=e},dispose(){f.dispose(),d.value.dispose(),y?.spray.dispose();for(let e of S)e.geometry.dispose(),e.material.dispose()}}}export{R as n,B as r,z as t};