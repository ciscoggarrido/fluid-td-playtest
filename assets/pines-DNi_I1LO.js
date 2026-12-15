import{$ as e,A as t,At as n,C as r,Ft as i,Gt as a,I as o,Jt as s,P as c,R as l,S as u,T as d,Tt as f,V as p,Vt as m,Wt as h,X as g,Yt as _,Z as v,bt as y,dt as b,et as x,g as S,i as C,j as w,jt as T,mt as E,ot as ee,p as te,qt as D,tt as O,u as ne,wt as re}from"./three.module-CsR5_zU9.js";import{t as ie}from"./RoundedBoxGeometry-BvZFg_JL.js";import"./lake-site-BNygLS3H.js";import{d as k}from"./indigo-grid-CA0KKNjT.js";import{t as A}from"./veins-DrbY3LBh.js";var{cols:j,rows:M}=k;function ae(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function N(e,t,n,i=!1){let a=new r(e,t,n);return a.magFilter=g,a.minFilter=v,a.generateMipmaps=!0,a.anisotropy=4,i&&(a.wrapS=a.wrapT=f),a.needsUpdate=!0,a}var P;function oe(){if(P)return P;let e=1024,t=1023,n=ae(65123),r=new Uint8Array(e*e*4).fill(128),i=(n,i,a,o,s,c,l,u)=>{let d=l===0?2.75:1.55,f=Math.round(u);for(let p=0;p<a;p++){let m=p/a,h=4*m*(1-m),g=o*Math.min(1,.52+6*m)*(1-m*m)+.47,_=i+s*p-c*h,v=(n+p&t)*4+l,y=d/g;for(let n=Math.ceil(_-g);n<=_+g;n++){let i=(n&t)*e*4+v,a=d-y*Math.abs(_-n);r[i]=a>=1?f:r[i]+(u-r[i])*a+.5}}};for(let t=0;t<2700;t++){let t=Math.floor(e*n()),r=Math.floor(e*n()),a=-.38+.21*Math.sin((t+r)*Math.PI/256)+.26*(n()-.5),o=28+201*n();for(let e=0;e<4;e++)i(t+Math.floor(18*n()),r+8*e,30+n()*76,6+n()*14,a,n()*8,1,o+24*(n()-.5))}for(let t=0;t<14800;t++){let t=Math.floor(e*n()),r=Math.floor(e*n()),a=-.38+.23*Math.sin((t+r)*Math.PI/256)+.4*(n()-.5),o=28+201*n();for(let e=0;e<3;e++)i(t+Math.floor(6*n()),r+3.2*e,6+n()*28,.96+n()*2.5,a,n()*2.8,0,o+24*(n()-.5))}A(r,e,ae(55635));for(let t=0;t<2e4;t++){let r=Math.floor(e*n()),a=Math.floor(e*n()),o=n()**5,s=t<11800?1:.46;i(r,a,s*(2+8*o),s*(1.2+2*o),-.24,0,3,41+n()*68),o>.2&&i(r,a-2*s,s*(2+4*o),s*(.9+2*o),-.25,0,3,159+n()*95)}return P=N(r,e,e,!0),P.name=`Whistlepine / pulled brush and sandstone flecks`,P}function se(t){let n=j*12,r=M*12,i=new Float32Array(n*r),a=new Uint8ClampedArray(n*r*4);for(let e=0;e<r;e++)for(let r=0;r<n;r++)i[r+n*e]=t((r+.5)*2/12,(e+.5)*2/12)/2;for(let e=0;e<r;e++)for(let t=0;t<n;t++){let o=e*n+t,s=i[o],c=0,l=0,u=0;for(let a=1;a<=16;a*=2){let d=t>=a?i[o-a]:-1.35,f=t+a<n?i[o+a]:-1.35,p=e>=a?i[o-a*n]:-1.35,m=e+a<r?i[o+a*n]:-1.35,h=s-Math.min(d,f,p,m),g=Math.max(d,f,p,m)-s;h>.18+.024*a&&(c+=a===16?22:a===8?47:62),g>.16+.024*a&&(l+=Math.min(1,g*.89)*(a===16?82:78)),a<=8&&g>.18&&(u+=92)}let d=o*4;a[d]=c,a[d+1]=l,a[d+2]=u,a[d+3]=255}let o=new Uint8Array(a.buffer);for(let e of[4,n*4]){let t=o.slice();for(let r=e*2;r<o.length-e*2;r++)e===4&&(r%(4*n)<8||r%(4*n)>=4*n-8)||(o[r]=(t[r-2*e]+2*t[r-e]+3*t[r]+2*t[r+e]+t[r+2*e])/9)}let s=N(o,n,r);s.name=`Whistlepine / windward and sheltered edges`;let c=(e,t,o,s,c)=>{let l=e*12-.5,u=t*12-.5,d=s*12,f=Math.max(0,Math.ceil(l-d)),p=Math.min(n-1,Math.floor(l+d)),m=Math.max(0,Math.ceil(u-d)),h=Math.min(r-1,Math.floor(u+d));for(let e=m;e<=h;e++)for(let t=f;t<=p;t++){let r=e*n+t;if(Math.abs(i[r]-o)>.023)continue;let s=1-((l-t)**2+(u-e)**2)/(d*d);s>0&&(a[r*4+3]=Math.min(a[r*4+3],255-c*s*s))}},l;return{tex:s,contact:c,shadeProps:(i,o)=>{if(l)for(let e=0;e<l.length;e++)a[4*e+3]=l[e];else{if(!i.length)return;l=new Uint8Array(n*r);for(let e=0;e<l.length;e++)l[e]=a[4*e+3]}for(let{kind:n,at:[r,a],lift:s,scale:l,yaw:u}of i){if(r<0||r>=j||a<0||a>=M)continue;let i=t(r*2,a*2)/2,d=1-e.smoothstep(s/l,0,.54);if(i<0||!d)continue;let f=e.degToRad(u),p=l/2,m=Math.cos(f)*p,h=-Math.sin(f)*p;for(let[e,t,s,l]of ce[n]??[])c(r+e*m,a+e*h,i,t*p,s*d),l||o?.(r+e*m,a+e*h,i,t*p,s*d)}s.needsUpdate=!0},floorAt:(e,t)=>i[Math.floor(e*12)+Math.floor(t*12)*n]}}var ce={tree:[[0,4.14,102,1],[0,2.1,221]],rock:[[-.55,2.49,206],[.84,2.17,191]],bush:[[0,1.85,175]],aqueduct:[-8.34,-2.78,2.78,8.34].map(e=>[e,2.94,221]),arch:[[-5.49,2.88,212],[5.49,2.88,212]],crescent:[[-2.67,2.98,205],[.62,1.42,154]],column:[[0,3.12,208]],seawall:[-3,-1,1,3].map(e=>[e,2.52,195]),turf:[[-.9,2.45,204],[.93,2.46,204]],buoy:[[0,1.89,182]]};function le(e=!1){return`
  vec4 boundary = texture2D(finishMask, p/vec2(${j}.,${M}.));
  vec2 comb = p + .21*vec2(sin(p.y*1.6+p.x*.18),sin(p.x*.92-p.y*.17))
                + .51*vec2(sin(p.x*.29+p.y*.46),sin(p.y*.51+p.x*.41));
  vec4 stroke = texture2D(groundPigment,comb*.074);
  vec4 bloom = texture2D(groundPigment,comb*.028+.19);
  // High frequency nap runs in the same +X,-Z direction as the blades;
  // the mipped value stands in for subpixel tips when the camera pulls out.
  vec2 pile = .18*comb + .82*p;
  vec4 stubble = texture2D(groundPigment,pile*vec2(.151,.182)+.29);
  // Keep the coarse comb, but let actual tips carry the brightest
  // accents instead of superimposing a fourth set of tiny strokes.
  float weather = .51*sin(.76*p.x+.47*p.y) + .28*cos(.67*p.y-.32*p.x) + .18*sin(2.2*comb.y+comb.x);
  float gust = mix(stroke.g,bloom.g,.58);
  float bristle = (stroke.r-.5)*.226 + (stubble.r-.5)*.223 + (stroke.g-.5)*.137;
  float shelter = min(pow(boundary.g,.8)*.58 + boundary.b*.26,.82);
  if(here.y>.01){
    // Broad breaks in the light across several build tiles. They stay put
    // under an orbit and sit below the brush relief and the placement ink.
    // The lee end of each patch turns leaf-green before it loses value.
    float wash = sin(.23*comb.x+.44*comb.y+.88*weather) + .61*cos(.32*p.x-.21*p.y);
    float gold = clamp(.4 + .156*weather + .28*(gust-.5) + .111*wash + here.y*.018,0.,1.);
    vec3 mass = ${e?`mix(vec3(.055,.269,.079),vec3(.258,.691,.086),gold)`:`mix(vec3(.184,.289,.039),vec3(.583,.622,.051),gold)`};
    mass += ${e?`vec3(.163,.342,.084)`:`vec3(.36,.345,.056)`}*(bristle+(bloom.r-.5)*.127);
    // A few hand-sized whisked shapes emerge at inspection zoom. Footprint
    // filtering in the atlas, not a screen-locked detail layer, handles minification.
    float fleck = smoothstep(.57,.84,stroke.r+.25*(stubble.g-.5));
    mass = mix(mass,${e?`vec3(.415,.824,.154)`:`vec3(.78,.716,.11)`},fleck*(.068+.047*gust));
    float wind = clamp(.295+.39*sin(p.x*1.42+p.y*.66)+.29*cos(p.y*2.7-p.x*.74)
       +.31*sin(p.x*.62-p.y*.89),0.,1.);
    float brush = .42*(stubble.r-.5)+.78*(stroke.r-.5)+.57*(stroke.g-.5);
    float rim = clamp((boundary.r+.18*(gust-.5))*(.56+.9*wind+brush),0.,1.);
    vec3 fringe = mix(${e?`vec3(.192,.55,.084),vec3(.44,.846,.143)`:`vec3(.435,.541,.052),vec3(.79,.730,.093)`},clamp(.09+wind*.8+bristle,0.,1.));
    mass = mix(mass,fringe,min(1.,rim*(.66+bristle)));
    // Protect the cool hue in double shade (under the bank AND out of the
    // sun): otherwise the tone mapper crushes it almost to the goo's black.
    diffuseColor.rgb = mix(mass, ${e?`vec3(.032,.162,.083)`:`vec3(.085,.124,.044)`},shelter);
  } else if (here.y<-.1) {
    float wake = smoothstep(.83,1.,sin(p.y*8.+sin(2.4*p.x)+.31*cos(4.2*p.y)));
    vec3 basin = mix(vec3(.006,.50,.61),vec3(.039,.82,.78),boundary.g);
    diffuseColor.rgb = mix(basin + .058*wake,vec3(.82,1.,.989),smoothstep(.42,.82,boundary.g+.12*bristle));
  } else {
    vec4 chip = texture2D(groundPigment, p*.181);
    float fine=sin(p.x*3.1+14.*p.y+weather*3.4+bristle);
    float grit = .39*(chip.a-.5)+.26*(chip.b-.5)+bristle*.85+weather*.108+.05*fine;
    vec3 sand = ${e?`vec3(1.082,.777,.512)`:`vec3(1.07,.542,.267)`}*(1.+grit);
    diffuseColor.rgb = mix(sand, ${e?`vec3(.438,.336,.252)`:`vec3(.443,.225,.262)`},shelter);
  }
  diffuseColor.rgb *= mix(vec3(.21,.21,.53), vec3(1.),boundary.a);
`}function ue(e,t=!1){let n=new ee({vertexColors:!0,roughness:1,side:2});return n.name=(t?`Orchard Jade / `:`Whistlepine / `)+(e?`packed ochre`:`stone backing`),n.customProgramCacheKey=()=>n.name,n.onBeforeCompile=n=>{n.uniforms.pigment={value:oe()},n.vertexShader=`varying vec3 rockP; varying vec2 grade; varying float onLane;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
rockP=position; grade=uv; onLane=abs(normal.y);`),n.fragmentShader=`varying vec3 rockP; varying vec2 grade; varying float onLane; uniform sampler2D pigment;
`+n.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 q = vec2(rockP.x-rockP.z,rockP.y);
      vec4 chip = texture2D(pigment,q*vec2(.24,.29));
      if (${e?`onLane>.01`:`false`}) {
        vec4 grit = texture2D(pigment,rockP.xz*.147);
        vec4 scratch = texture2D(pigment, rockP.xz*.076);
        float lane=min(grade.x,1.-grade.x);
        float ends=smoothstep(.0,.114,min(grade.y,1.-grade.y));
        float wheel=lane-.258-.027*(grit.g-.5)-.007*sin(grade.y*21.);
        float sweep=1.-smoothstep(.0,.13,abs(wheel));
        float dust = .74*(grit.a-.5) + .39*(grit.b-.5)+.38*(scratch.a-.5)
          + .18*(scratch.g-.5) + .21*(grit.g-.5)+.044*sin(rockP.x*1.6+rockP.z*3.6);
        float chalk=.18*sweep+.078*scratch.g+.18*(1.-ends)+.13*(scratch.b-.5);
        // Rolled clay: sun-bleached sweeps between quieter banks of fines.
        // Leave the marker and dressed curb independent from these marks.
        dust += .049*(scratch.g-.5) + .093*(1.-smoothstep(.07,.41,lane))*(grit.r-.5);
        vec3 amber=mix(${t?`vec3(1.31,.689,.215),vec3(1.64,.976,.39)`:`vec3(1.26,.473,.084),vec3(1.60,.91,.274)`},chalk);
        // Keep the embedded uphill marker separate from the packed bed.
        // Narrow contact shadow below each lip opens out at the landing.
        float seam=1.-smoothstep(.085,.157,lane+.007*(grit.a-.5));
        if(grade.x<0.) diffuseColor.rgb=vec3(1.22,1.,.75)*(1.+dust*.33);
        else if(lane<.095) diffuseColor.rgb=${t?`vec3(.57,.423,.244)`:`vec3(.55,.21,.076)`}*(1.+dust*.64);
        else diffuseColor.rgb=amber*(1.+dust)*(1.-seam*(.21+.42*ends));
      } else {
        vec3 seam = ${t?`vec3(.284,.245,.21)`:`vec3(.244,.061,.071)`};
        vec3 stone = mix(seam,${t?`vec3(.62,.496,.364)`:`vec3(.43,.11,.087)`},chip.g);
        if(diffuseColor.g>diffuseColor.r && diffuseColor.g>diffuseColor.b) stone=${t?`vec3(.042,.151,.034)`:`vec3(.104,.164,.015)`};
        if(rockP.y<0.) {
          float sun=smoothstep(-1.35,.045,rockP.y+.12*(chip.g-.5));
          float vein=q.x*.384-.22*rockP.y;
          float fault=abs(fract(vein+.104*sin(q.x*.62)+.025*chip.g)-.5);
          float cleft=1.-smoothstep(.0,.017+.4*fwidth(vein),fault);
          float bias=floor(vein+.104*sin(q.x*.62)+.025*chip.g+.5);
          float seamDepth=.045+.26*fract(sin(bias*1.73)*17.12);
          float strata=.64+.18*sin(2.6*bias)+.09*(chip.g-.4);
          strata += .12*smoothstep(-seamDepth,.0,rockP.y-.058*fract(vein));
          stone=mix(seam,${t?`vec3(.99,.78,.56)`:`vec3(.85,.31,.108)`},
              sun*strata*(1.-.49*cleft));
        }
        diffuseColor.rgb = stone*(.85+.22*chip.r+.56*(chip.b-.5));
      }
    `).replace(`#include <opaque_fragment>`,`
      if (${e?`onLane<=.01`:`true`}) outgoingLight+=diffuseColor.rgb*vec3(.41,.37,.57);
      #include <opaque_fragment>
    `)},n}var de=()=>new s(-.62,1.15,.5).normalize();function fe(e){return e?9889005:0xb9c9ed}function pe(e,t=!1,n=!1){let r=new d,i=new o;e.add(r,r.target,i);function a(e,t=!1){let n=e&&t;r.color.setHex(n?0xfff6df:e?0xffefc6:0xfff1dc),r.intensity=n?2.48:e?2.8:2.6,r.shadow.radius=e?1.75:1,i.color.setHex(n?0xb7e6ff:e?0xb8c8ff:0xcfe6ff),i.groundColor.setHex(n?0xa2c8a9:e?0xf0bc9d:8363850),i.intensity=n?1.37:e?1.42:.7}return a(t,n),{sun:r,setWhistlepine:a}}var F=-1.05,me=256,he=208,I=8,L=me*I,ge=1664,_e=3,ve=4,ye=10.625;function be(e,t=F,n=-80,i=-104){let a=new Uint8Array(L*ge).fill(255);function o(e,t){let r=(e.x-n)*I-.5,o=(e.z-i)*I-.5,s=(t.x-e.x)*I,c=(t.z-e.z)*I,l=Math.ceil(Math.max(Math.abs(s),Math.abs(c))/3);if(!l)return;let u=1/(s*s+c*c);for(let e=0;e<=l;e++){let t=Math.round(r+e/l*s),n=Math.round(o+e/l*c);for(let e=Math.max(1,n-3);e<=Math.min(1662,n+3);e++)for(let n=Math.max(1,t-3);n<=Math.min(2046,t+3);n++){let t=Math.max(0,Math.min(1,((n-r)*s+(e-o)*c)*u)),i=n-r-s*t,l=e-o-c*t,d=e*L+n;a[d]=Math.min(a[d],Math.round(Math.sqrt(i*i+l*l)*_e))}}}let c=new s,l=new s,u=new s,d=new s,f=new s;function m(e,n){let{index:r,attributes:{position:i}}=e.geometry;if(!i)return;let a=r?.count??i.count;for(let e=0;e+2<a;e+=3){c.fromBufferAttribute(i,r?r.getX(e):e).applyMatrix4(n),l.fromBufferAttribute(i,r?r.getX(e+1):e+1).applyMatrix4(n),u.fromBufferAttribute(i,r?r.getX(e+2):e+2).applyMatrix4(n);let a=c.y>=t,s=l.y>=t,p=u.y>=t;if(a===s&&s===p)continue;let m=a===s?u:a===p?l:c,h=m===c?l:c,g=m===u?l:u;d.lerpVectors(m,h,(t-m.y)/(h.y-m.y)),f.lerpVectors(m,g,(t-m.y)/(g.y-m.y)),o(d,f)}}function h(e,t){if(!e.visible)return;let n=new x;if(e.matrixAutoUpdate?n.compose(e.position,e.quaternion,e.scale):n.copy(e.matrix),n.premultiply(t),e instanceof p){let t=new x;for(let r=0;r<e.count;r++)e.getMatrixAt(r,t),m(e,t.premultiply(n))}else e instanceof O&&m(e,n);for(let t of e.children)h(t,n)}for(let t of e)h(t,new x);for(let e of[1,-1]){let t=e*L;for(let n=e===1?1:1662;n>=1&&n<1663;n+=e)for(let r=e===1?1:2046;r>=1&&r<2047;r+=e){let i=n*L+r;a[i]=Math.min(a[i],a[i-e]+_e,a[i-t]+_e,a[i-t-1]+ve,a[i-t+1]+ve)}}let v=new r(a,L,ge,re);return v.name=`Tidecut · cliff waterline`,v.minFilter=v.magFilter=g,v.needsUpdate=!0,{texture:v,rect:new _(n,i,me,he)}}function xe(e){for(let t of e){let e;if(t.traverse(t=>{let n=t.userData.tidecutLip;n&&!e&&[n.x,n.z,n.y,n.width].every(Number.isFinite)&&n.width>0&&n.y>-1.05&&(e=n)}),e)return e}return null}function Se(e){let t=new te([[-.02,-8.75],[.06,-3],[.08,-.8],[.02,-.05],[-.15,.45],[-.55,.7],[-1.4,.95],[-4,1.2],[-7,1.35],[-10.65,1.55]].map(([t,n])=>new s(e.x,e.y+t*(e.y-F+.6)/10.65,e.z+n))),n=[],r=[],i=[];for(let a=0;a<=54;a++){let o=a/54,s=t.getPointAt(o),c=t.getTangentAt(o);for(let t=0;t<=42;t++){let l=t/42*2-1,u=l*(e.width/2+.05+.14*o+.25*o**6+.07*Math.cos(o*10)),d=.082*Math.cos(13*l+o*3)+.038*Math.sin(29*l-o*4)-.078*l*l-.51*l**20;if(n.push(s.x+u,s.y+d*c.z,s.z-d*c.y),r.push(t/42,o),a&&t){let e=a*43+t,n=e-42-2;i.push(n,e-1,e,n,e,n+1)}}}let a=new ne;return a.setAttribute(`position`,new w(n,3)),a.setAttribute(`uv`,new w(r,2)),a.setIndex(i),a}var Ce=`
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
}`,we=`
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
}`;function Te(t,r,o){let s=new n({fog:!0,uniforms:{...a.clone(C.fog),clock:t},vertexShader:`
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
      }`}),c=new i(1,12,8),u=new p(c,s,62),d=new l(new Float32Array(248),4),f=new x,m=t=>e.euclideanModulo(Math.sin(t*83.03+16)*11487,1);for(let e=0;e<62;e++){let t=e>=34,n=e>=12&&!t,r=t?m(e+80):n?(e-12)/21:e/11,i=t?.045+.064*m(e):n?.22+.42*m(e):.56+.59*m(e),a=(r-.5)*(o+1.52)+.36*(m(e+8)-.5);f.makeScale(i,i*(t?1.32:n?.66:1.03),i*.88),f.setPosition(a,t?-.18:(n?.03:.19)+.43*m(e+70),(n?.72:.05)+m(e+40)*.66),u.setMatrixAt(e,f),d.setXYZW(e,m(e+2),(t?.89:.44)+.35*m(e+1),t?1.2+1.55*m(e+7):0,a*.28)}return c.setAttribute(`beat`,d),u.name=`Tidecut · tumbling spray`,u.position.set(r.x,F,r.y),u.computeBoundingSphere(),u.boundingSphere.radius+=3,u}function Ee(e,t,r){let i=xe(r);if(!i)return null;let o=new D(i.x,i.z+1.55),s=new O(Se(i),new n({fog:!0,side:2,uniforms:{...a.clone(C.fog),clock:e,ink:t},vertexShader:Ce,fragmentShader:we}));return s.name=`Tidecut · arcade falls`,{curtain:s,spray:Te(e,o,i.width),pool:o}}function De(){let e=new Uint8Array(262144),t=12341,n=e=>e*e*(3-2*e);for(let r=0;r<3;r++){let i=16<<r,a=Uint8Array.from({length:i*i},()=>(t=Math.imul(t,1664525)+0x3c6ef35f|0,t>>>24));for(let t=0;t<256;t++){let o=t*i/256,s=Math.floor(o)*i,c=(s+i)%(i*i),l=n(o-Math.floor(o));for(let o=0;o<256;o++){let u=o*i/256,d=Math.floor(u),f=(d+1)%i,p=n(u-d),m=a[s+d]*(1-p)+a[s+f]*p,h=a[c+d]*(1-p)+a[c+f]*p;e[(t*256+o)*4+r]=Math.round(m*(1-l)+h*l)}}}let i=new r(e,256,256);return i.name=`Tidecut · ripples`,i.wrapS=i.wrapT=f,i.minFilter=v,i.magFilter=g,i.generateMipmaps=i.needsUpdate=!0,i}var Oe=`
#include <fog_pars_vertex>
varying vec2 p;
varying vec2 eye;
void main(){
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

float shore(vec2 at) {
  return texture2D(coastline, (at - bounds.xy) / bounds.zw).r * span;
}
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
  water = mix(vec3(.002,.076,.148),vec3(.002,.208,.260),.31+.64*shallows);
  water = mix(water,vec3(.014,.58,.48),.83*shelf);
  water *= 1. + .24*(roll-.5) + .24*chop;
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

  // Sparse bright reflections. No caustic web or particle field.
  float sky = .50*strokes.r + .35*swell.b + .15*ripples.g;
  water += vec3(.042,.10,.135) * smoothstep(.49,.85,sky);
  float sun = .49*ripples.r + .29*ripples.g + .22*strokes.g;
  float sheen = smoothstep(.48,.82,strokes.r*.74+strokes.g*.26);
  water += vec3(.11,.18,.21)*sheen*smoothstep(.54,.84,sun);
  float tip = 1.-smoothstep(.04,.44,abs(ripples.b-.54));
  float glint = smoothstep(.68,.884,sun) * smoothstep(.39,.73,swell.b) * (.17+.94*tip);
  water += vec3(1.65,1.83,1.77) * glint;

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
  water *= mix(vec3(.42,.61,.78),vec3(.82,1.02,1.),shallows);
  water = mix(water,vec3(.008,.28,.29),.38*mirror);
  #endif
  water = mix(water, vec3(.97,1.09,1.13), clamp(foam,0.,1.));
  gl_FragColor = vec4(water,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function Ae(...e){return Me(e,F,48,30)}function je(e,t,n,...r){let i=e.getObjectByName(`Quarry wall faces`),a=new c;return a.scale.copy(e.scale),a.add(i.clone(!1)),Me([a,...r],-.34,t/2,n/2)}function Me(e,t,r,i){let o=new c;o.name=`Tidecut · sea`;let s={value:0},l={value:De()},{texture:u,rect:d}=be(e,t,r-128,i-104),f=Ee(s,l,e),p=new O(new E(1600,1600).rotateX(-Math.PI/2).translate(r,t,i),new n({fog:!0,uniforms:{...a.clone(C.fog),clock:s,ink:l,boardHalf:{value:new D(r,i)},bounds:{value:d},coastline:{value:u},impact:{value:f?.pool??new D},span:{value:ye}},defines:f?{TIDECUT_FALL:1}:{},vertexShader:Oe,fragmentShader:ke}));p.name=`Tidecut · sheltered shelf`,p.renderOrder=10;let m=f?[p,f.curtain,f.spray]:[p];for(let e of m)e.raycast=()=>{},o.add(e);return{group:o,surface:p,shore:{texture:u,rect:d,span:ye},update(e){s.value=e},dispose(){u.dispose(),l.value.dispose(),f?.spray.dispose();for(let e of m)e.geometry.dispose(),e.material.dispose()}}}var{cos:R,sin:z,PI:Ne}=Math,B=96,V=Ne*2,Pe=-.105,H=new D(-.82,-.67);function Fe(e,t,r,i={value:0}){let a=[],o=[],c=[],l=[],u=(e,t,n,r,i=1,s=0)=>(a.push(e,t,n),o.push(r.r,r.g,r.b),c.push(i,s),a.length/3-1);function d(e,t,n){for(let r=0;r<n;r++){let i=(r+1)%n;l.push(e+r,t+r,t+i,e+r,t+i,e+i)}}let f=(e,t)=>new S(r?t:e),p=f(0xd38f4e,0xe6be82),m=f(0xffdf8b,0xffebb5),h=f(7557166,7821378),g=f(8225824,6132262),_=f(0xb7d336,0x99dc3f),v=new S(0xfffcde),y=Array.from({length:B},(e,n)=>t(V*n/B)),b=Math.min(...y)-.05,x=new s(e.x/2,e.z/2,b/2),C=(e,t)=>Math.min(b-.044,e*.85+.031*z(4*t+.24)),T=u(0,Pe,0,v,0,0);for(let e=0;e<B;e++){let t=V*e/B,n=C(y[e],t),r=u(R(t)*n,Pe,z(t)*n,v,0,1);l.push(T,r,e===95?1:r+1)}let E=a.length/3;for(let e=0;e<B;e++){let t=V*e/B,n=R(t),r=z(t),i=y[e],a=C(i,t),o=.77+.19*n-.16*r+.042*R(5*t),s=p.clone().lerp(m,.45+.25*z(3*t+.9)),c=Math.min(b-.012,a+(i-a)*(.32+.15*z(5*t))),l=Math.max(c+.025,a+(i-a)*(.65+.16*z(4*t)+.15*R(9*t))),d=(e,t,i,a)=>u(n*e,t,r*e,i.clone().multiplyScalar(a));d(a,Pe,h,.9),d(a+(c-a)*.52,-.054,p,o),d(c,.013,s,o+.07),d(l,.016+.006*z(6*t),m,o+.1),d(l+(i-l)*.42,.022,g,.69),d(i,.011,_,.78)}for(let e=0;e<B;e++){let t=E+e*6,n=E+(e+1)%B*6;for(let e=0;e<5;e++)l.push(t+e,n+e,t+e+1,n+e,n+e+1,t+e+1)}let ee=new S(1472897),te=new S(1198939),D=new S(0xf4af42),re=a.length/3;for(let[e,t,n]of[[.16,-.042,te],[.219,.018,ee],[.21,.078,v],[.186,.104,v],[.131,.105,D],[.109,.091,te]]){let r=a.length/3;for(let r=0;r<24;r++){let i=r/24*V;u(H.x+R(i)*e,Pe+t,H.y+z(i)*e,n.clone().multiplyScalar(.88+.21*z(i)-.17*R(i)),2)}r>re&&d(r-24,r,24)}let ie=u(H.x,-.013999999999999999,H.y,te,2);for(let e=0;e<24;e++)l.push(ie,ie-24+e,ie-24+(e+1)%24);for(let e of[-.052,0,.052]){let t=a.length/3;for(let t of[-.088,.088])for(let n of[-.012,.012])u(H.x+e+n,-.007999999999999993,H.y+t,D,2);l.push(t,t+1,t+2,t+2,t+1,t+3)}let k=ae(33968);for(let e of[-1.04,2.38])for(let n=0;n<15;n++){let n=e+.32*k(),r=R(n),i=z(n),a=t(n)-.068,o=.023+.031*k(),s=.13+.33*k(),c=.104+k()*.15,d=(e,t,n,a)=>u(r*e-i*t,n,i*e+r*t,a),f=d(a,-o,.016,g);d(a,o,.016,g),d(a-c*.26,-o*.82,s*.69,_),d(a-c*.26,o*.82,s*.69,_),d(a-c,.079*(k()-.5),s,_.clone().lerp(m,.38)),l.push(f,f+1,f+2,f+1,f+2,f+3,f+2,f+3,f+4)}for(let e=0;e<31;e++){let e=V*k(),n=R(e),r=z(e),i=.4+.6*k();for(let a=0;a<6;a++){let a=t(e)-.031+.072*k(),o=.01+.018*k(),s=.18*(k()-.5),c=(.042+.088*k())*i,d=.031+k()*.086,f=u(n*a-r*(s+o),.014,r*a+n*(s+o),g);u(n*a-r*(s-o),.014,r*a+n*(s-o),_.clone().multiplyScalar(.62)),u(n*(a-d)-r*s+.062,c,r*(a-d)+n*s-.04,_.clone().lerp(m,.28*k())),l.push(f,f+1,f+2)}}if(e.halfBlocks)for(let e=0;e<66;e++){let n=V*e/66;if(e%12==0||k()<.16)continue;let r=t(n)-.07-k()*.11,i=.054+k()*.103,o=R(n),s=z(n),c=.13+k()*.54,f=e%8==0?g:p.clone().lerp(m,.08+k()*.47),h=a.length/3;for(let e=0;e<4;e++)for(let t=0;t<8;t++){let a=V*(t+.5)/8,l=i*[.87,1.06,.96,.72][e]*(.92+.16*k()),d=l*R(a),p=.83*l*z(a),m=[-.12,.04,.74*c,c][e]+.022*k();u((r+p)*o-d*s,m,(r+p)*s+d*o,f.clone().multiplyScalar([.22,.48,.81,1.17][e]*(.87+.28*z(a+n))))}for(let e=0;e<3;e++)d(h+e*8,h+(e+1)*8,8);let _=u(r*o,c+.03,r*s,f.clone().lerp(m,.58));for(let e=0;e<8;e++)l.push(_,h+24+e,h+24+(e+1)%8)}let A=new ne;A.setAttribute(`position`,new w(a,3)),A.setAttribute(`color`,new w(o,3)),A.setAttribute(`uv`,new w(c,2)),A.setIndex(l);let j=new n({side:2,uniforms:{clock:i,eye:{value:H},ink:{value:oe()},shallows:{value:f(6744270,7795392)},deep:{value:f(553889,556434)},body:{value:f(1359056,1557688)},glint:{value:f(0xfff8d7,0xf2ffff)}},vertexShader:Ie,fragmentShader:Le}),M=new O(A,j);M.name=`Quarry / spring intake`,M.position.set(e.x,e.y,e.z).divideScalar(2);let N=e.halfBlocks??1;return M.scale.set(N/2,.5,N/2),e.halfBlocks&&(j.uniforms.deep.value.setHex(345944),j.uniforms.body.value.setHex(301467),j.uniforms.shallows.value.setHex(5299394)),x.z*=N,M.raycast=()=>{},{mesh:M,cut:x}}var Ie=`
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
}`,Le=`
uniform float clock;
uniform vec3 deep,body,shallows,glint;
uniform sampler2D ink;
uniform vec2 eye;
varying vec3 tint;
varying vec2 p,band;
void main(){
  vec3 c=tint;
  vec2 drift=vec2(-.017,.014)*clock;
  vec3 stroke=texture2D(ink,p*vec2(.111,.16)+drift).rga;
  float aa=clamp(fwidth(band.y),.004,.088);
  if(band.x<.5) {
    float wave=.021*sin(7.*p.y+3.*p.x-clock*1.22)+.028*(stroke.g-.5);
    float r=band.y+wave;
    float depth=length(p+vec2(.09,.11))*.61+wave;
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
    float foam=1.-smoothstep(.006,.026+aa,abs(1.-band.y-.37*wave));
    float inner=1.-smoothstep(.002,.011+aa,abs(r-.926));
    // Compress the broad, soft comb channel along the horizon. Keep
    // the bristle pattern on the bank, not on the surface of the water.
    vec2 slip=vec2(.114*p.x,.19*p.y+wave*.26)+drift*.61;
    float gleam=smoothstep(.64,.86,.61*texture2D(ink,slip).g+.39*stroke.g);
    float shine=.65*foam+.49*inner*smoothstep(.37,.69,stroke.r)+
      .4*draw*(1.-smoothstep(.23,1.1,fall))+.51*gleam;
    c=mix(c,glint,clamp(shine,0.,.94));
  } else if(band.x<1.5) {
    vec3 dry=texture2D(ink,p*.074).rga;
    c*=1.+.68*(dry.b-.5)+.24*(dry.g-.5);
  }
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Re=class{positions=[];normals=[];colors=[];pose=new x;at(e,t,n,r,i=1){this.pose.makeRotationY(r).scale(new s(i,i,i)).setPosition(e,t,n)}part(e,t,n,r,i,a=0){let o=this.pose.clone().multiply(new x().makeRotationZ(a).setPosition(t,n,r));e.applyMatrix4(o);let{index:s,attributes:{position:c,normal:l}}=e,u=new S(i);for(let e=0;e<(s?.count??c.count);e++){let t=s?s.getX(e):e,n=.91+.09*l.getY(t);this.positions.push(c.getX(t),c.getY(t),c.getZ(t)),this.normals.push(l.getX(t),l.getY(t),l.getZ(t)),this.colors.push(n*u.r,n*u.g,n*u.b)}e.dispose()}cake(e,t,n,r,i,a,o,s,c=0){this.part(new ie(r,i,a,2,o),e,t,n,s,c)}fruit(e,t,n,r,a,o,s,c=0){this.part(new i(1,9,6).scale(r,a,o),e,t,n,s,c)}finish(e){let t=new ne;for(let[e,n]of[[`position`,this.positions],[`normal`,this.normals],[`color`,this.colors]])t.setAttribute(e,new w(n,3));let n=new O(t,new ee({vertexColors:!0,roughness:.89}));return n.name=e,n.castShadow=n.receiveShadow=!0,n}};function ze(e){let n=new T;n.moveTo(-8.68,0),n.lineTo(8.68,0),n.lineTo(8.46,8.94),n.lineTo(-8.46,8.94),n.closePath();let r=1.81,i=5.56;for(let e of[-5.47,0,5.47]){let t=new b;t.moveTo(e-r,2.88),t.lineTo(e-r,i),t.absarc(e,i,r,Math.PI,0,!0),t.lineTo(e+r,2.88),t.closePath(),n.holes.push(t)}e.part(new t(n,{depth:1.75,curveSegments:11,bevelSegments:3,bevelSize:.146,bevelThickness:.14}),0,0,-.875,0xffac65),e.cake(0,1.3,0,17.92,2.85,2.36,.27,0xd97540),e.cake(0,2.61,0,17.89,.52,2.42,.18,0xffc778);for(let n of[-5.47,0,5.47]){let a=new T;a.moveTo(-2.39,2.86),a.lineTo(-2.39,i),a.absarc(0,i,2.39,Math.PI,0,!0),a.lineTo(2.39,2.86),a.lineTo(r,2.86),a.lineTo(r,i),a.absarc(0,i,r,0,Math.PI,!1),a.lineTo(-1.81,2.86),a.closePath(),e.part(new t(a,{depth:.12,curveSegments:9,bevelSegments:2,bevelSize:.055,bevelThickness:.07}),n,0,.98,0xffdd9b),e.cake(n,7.77,1.19,.88,.86,.37,.11,0xf88642)}for(let t of[-8.11,-2.735,2.735,8.11])e.cake(t,5.49,1.15,1.42,.4,.42,.13,0xffca79),e.cake(t,3.21,1.14,1.6,.65,.51,.12,0xffb56b);e.cake(0,8.57,0,17.5,.4,2.38,.13,0xe4753c),e.cake(0,8.92,0,17.8,.38,2.52,.12,0xffd989),e.cake(0,9.28,0,17.96,.58,2.68,.22,8830759),e.cake(0,9.54,0,17.89,.39,2.64,.18,0xbce638)}function Be(e){e.cake(0,-.62,0,8.57,2.1,2.88,.75,0xcc6c45),e.cake(0,.64,0,8.48,1.67,2.76,.71,0xf19658),e.cake(0,1.43,0,8.29,.49,2.43,.22,0xffc282);let n=(n,r,i,a)=>{let o=new T;o.absarc(0,0,r,-.06,2.78,!1),o.absarc(0,0,n,2.78,-.06,!0),o.closePath(),e.part(new t(o,{depth:a*2,bevelSegments:2,bevelSize:.082,bevelThickness:.07,curveSegments:15}),0,1.58,-a,i)};n(2.25,3.35,0xf89543,.74),n(2.71,3.05,0xffcb72,.8),n(3.35,3.77,9819957,.91),e.cake(3.01,1.87,0,1.89,.8,1.95,.28,0xffc37b)}function Ve(e,t){if(e.fruit(0,.01,0,1.18,.24,.71,7843377),e.fruit(-.42,.37,-.08,.32,.68,.26,7713572,.78),e.fruit(.02,.53,-.19,.28,.7,.25,0x9aca25,.22),e.fruit(.41,.44,-.06,.31,.64,.26,6728993,-.74),t){for(let t=0;t<5;t++){let n=t*Math.PI*.4;e.fruit(.25*Math.sin(n)-.11,.48+.19*Math.cos(n),.33+.13*Math.cos(n),.171,.162,.148,0xfffaeb)}e.fruit(-.11,.521,.401,.159,.156,.154,0xffb324)}}function He(e,t,n){n&&e.cake(0,-.91,0,1.99,2.1,1.88,.72,0xe58747),e.fruit(0,.03,0,1.13,.37,1.03,9484587),e.part(new u(.161,.294,1.68,9),0,.87,0,9916458,-.06),e.cake(0,1.86,0,2.03,1.55,1.88,.69,5414434,-.064),e.cake(-.21,2.55,-.03,1.62,1.31,1.47,.61,8244004,.09),e.fruit(.64,2.22,.36,.53,.49,.59,6929699),e.fruit(-.21,3.19,.03,.33,.13,.16,0xb1de31,.51),t&&(e.fruit(-.36,2.26,.76,.211,.216,.214,0xffb32d),e.fruit(.32,1.93,.89,.158,.171,.16,0xffd650))}function Ue(e){let n=(n,r,i,a)=>{let o=new T,s=2.48;o.moveTo(-r,0),o.lineTo(-r,s),o.absarc(0,s,r,Math.PI,0,!0),o.lineTo(r,0),o.lineTo(n,0),o.lineTo(n,s),o.absarc(0,s,n,0,Math.PI,!1),o.lineTo(-n,0),o.closePath(),e.part(new t(o,{depth:i,bevelSegments:2,bevelSize:.082,bevelThickness:.085,curveSegments:18}),0,0,-i*.5,a)};n(4.49,6.51,2.1,0xf2914f),n(4.46,5.08,2.32,0xffdb94),n(5.89,6.32,2.22,0xffb76b);for(let t of[-1,1]){let n=5.58*t;e.cake(n,.37,0,2.56,1.08,2.69,.29,0xd97540),e.cake(n,1,0,2.44,.47,2.61,.14,0xffb769),e.cake(n,2.43,0,2.43,.44,2.67,.17,0xffcf86)}let r=new T;r.absarc(0,0,6.91,.73,2.48,!1),r.absarc(0,0,6.48,2.48,.73,!0),r.closePath(),e.part(new t(r,{depth:2.26,curveSegments:18,bevelSegments:3,bevelSize:.18,bevelThickness:.18}),0,2.48,-1.13,0xace12e),e.cake(0,7.63,0,1.34,1.46,2.82,.25,0xffae51);for(let t of[-1,1])e.cake(0,7.68,1.426*t,.61,.61,.154,.09,0xffedb5,Math.PI*.25)}function We(e){e.cake(0,.12,0,2.65,.88,2.56,.28,0xd97540),e.cake(0,.6,0,2.48,.47,2.42,.16,0xffbc68),e.cake(0,1.5,0,2.05,1.87,2.03,.22,0xf08a48);for(let t of[-1,1])e.cake(0,1.51,t,.46,1.41,.2,.08,0xffac65),e.cake(t,1.51,0,.2,1.41,.46,.08,0xffac65);e.cake(0,2.36,0,2.36,.41,2.32,.14,0xdf7039),e.cake(0,2.74,0,2.64,.52,2.63,.18,0xffd989)}function Ge(e){e.cake(0,.29,0,8.29,1.52,2.03,.31,0xcb6840),e.cake(0,1.17,0,8.14,.42,1.84,.16,0xffb96d),e.cake(0,1.84,0,8.02,1.13,1.65,.25,0xf88d4c);for(let t of[-3.24,0,3.24])e.cake(t,1.29,0,.78,2.45,2.11,.22,0xe57941),e.cake(t,2.25,0,1.03,.46,2.32,.13,0xffac65);e.cake(0,2.68,0,8.28,.58,2.28,.19,0xffd989)}function Ke(e){e.cake(0,.03,0,3.17,.73,3.03,.3,0xe57d41),e.cake(0,.38,0,3.24,.39,3.14,.17,0xffbf78),e.cake(0,.56,0,3.44,.46,3.29,.21,7911458),e.cake(0,.79,0,3.39,.51,3.24,.25,0xbce638)}function qe(e){for(let[t,n,r,i,a,o,s,c]of[[-.45,.21,-.16,2.24,2.26,1.86,.24,0xd47e53],[.76,.02,.29,1.69,1.63,1.83,-.23,0xee9a60],[-1.21,.06,.65,1.21,.94,1.06,-.31,0xffc478],[1.71,-.02,-.43,.83,1.09,.86,.27,0xd37f4b]])e.cake(t,n,r,i,a,o,Math.min(i,a,o)*.38,c,s)}function Je(e){let t=(t,n,r,i,a)=>e.part(new u(r,n,i,20),0,t,0,a);t(-.06,.53,.86,.67,1473923),t(.42,.85,.66,.33,0xff5e31),t(.71,.66,.57,.27,0xfff0cc),t(.98,.57,.44,.28,0xed431f),e.part(new m(.87,.098,7,24).rotateX(Math.PI/2),0,.26,0,0xffe6a3);for(let t of[-.32,.32])e.cake(t,1.56,0,.12,.98,.15,.06,1466738);e.cake(0,2,0,.84,.18,.27,.08,1466738),t(1.69,.24,.13,.39,0xffbc26),e.fruit(0,1.46,0,.1,.11,.1,0xfa7a1f),e.part(new m(.156,.052,6,16),0,2.21,0,0xffcf4d)}function Ye(e){return e.kind===`tree`?Number(e.scale>1)+2*Number(e.at[0]>48):e.kind===`bush`?Number(e.scale>.7):0}function Xe(e,t){switch(t.kind){case`aqueduct`:return ze(e);case`crescent`:return Be(e);case`tree`:return He(e,!!(Ye(t)&1),!!(Ye(t)&2));case`bush`:return Ve(e,!!Ye(t));case`arch`:return Ue(e);case`column`:return We(e);case`seawall`:return Ge(e);case`turf`:return Ke(e);case`rock`:return qe(e);case`buoy`:return Je(e);default:throw Error(`Unknown Tidecut kit piece.`)}}var U;function Ze(){if(U)return U;let{image:e}=oe(),t=e.data,n=e.width/2,i=n-1,a=new Float32Array(n*n).fill(.77),o=21752,s=()=>(o=Math.imul(o,1664525)+0x3c6ef35f>>>0)/4294967296;for(let[e,t,r,o]of[[95,62,40,.17],[660,32,12,.22],[1700,18,7.6,.26],[2700,12,3.8,.27],[5200,6,1.4,.15]])for(let c=0;c<e;++c){let e=s()*n,c=s()*n,l=r*(.62+s()*.6),u=t*(.56+.61*s()),d=(s()-.51)*o,f=.34*Math.sin(6*Math.PI*e/n-4*Math.PI*c/n)+.26*(s()-.5);for(let t=Math.floor(e-u);t<=e+u;++t){let r=(t-e)/u,o=1-r*r;if(o<=0)continue;let s=c+r*u*f+.24*l*o,p=l*Math.sqrt(o)*(.92-.22*r);for(let e=Math.floor(s-p);e<=s+p;++e){let r=(e-s)/p,o=Math.min(1,Math.max(0,2.4*(1-r*r)));a[(e&i)*n+(t&i)]+=d*o}}}let c=new Uint8Array(n*n*4),l=4*e.width,u=e=>t[e]+t[e+4]+t[e+l]+t[e+l+4]+2>>2;for(let e=0;e<a.length;e++){let t=Math.min(1,Math.max(.39,.765+.73*(a[e]-.765)+.076*(s()-.5))),r=8*(e&i)+2*l*Math.floor(e/n);c[e*4]=Math.round(255*t),c[e*4+1]=u(r+2),c[e*4+2]=u(r+3),c[e*4+3]=255}return U=new r(c,n,n,y),U.name=`Whistlepine dry brush`,U.wrapS=U.wrapT=f,U.magFilter=g,U.minFilter=v,U.anisotropy=4,U.generateMipmaps=!0,U.needsUpdate=!0,U}var W=Math.PI*2,Qe={0xdd806e:0xd9c4a4,0xe68c72:0xead6b9,0xe1786a:0xe9ceac,0xcb6c68:0xc9bca6,0xe28b7a:0xe6d5bd,0xe58a70:0xe8cda9,0xf59a75:0xfff6df,0xe29260:0xf5c996,0xcb7162:0xb8a789,0xe59a6b:0xe7be96,8934241:8747636,0xab625e:0xb39c89,0xd58464:0xead6be,0xcc6c5a:0xd8bc9c,0xf5ab77:0xf7e5cd,7691361:7498087,9532537:0x9d958b,0xbb9483:0xc3b9ab,0xf1c5a1:0xf2e5d1,0xe7bf99:0xebdfcc,0xc1bd2a:7850043,0xf5ce34:0xb7e44c,0xe7b82a:9818950,0x9db520:7058986,0xcacb22:9359407,8691228:5939503,0xffce33:0xb2ef42,0xc9d034:8508728,4215586:1985579,7967014:4425e3,9940257:6600502,0xb0c527:8769840,9808674:5747762,0xa9bb23:7390517,0xcadc39:9886771,8953113:5282353,5071138:2711590,9872678:6073145,9215777:5678648,0xcad536:9492292,0xadc52b:7916853,9218604:5810993,6984488:3247674,7247403:3969329,7444014:5805368,7571992:3306798,0x9bae24:6005044,3432277:1068601,3569754:1665094,4491080:2652727,6396982:4230450,9416745:6337064,0xb9c737:8768043,0xdacb41:0x9cdb39,0xdbce45:0xa4db39,0xa9bf35:7912493,6788667:3443002,0xbcbe35:9488690,8363823:4757288,0xffbe24:0xffe6de,0xfffadc:0xfffcef},$e=class extends ee{onBeforeCompile(e){e.vertexShader=`attribute float finishType; varying float mediumID;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
mediumID=finishType;`),e.fragmentShader=`varying float mediumID;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      vec3 wear=texture2D(map,vMapUv).rgb;
      float flake=max(.23,.76+.34*(wear.r-.75)+1.15*(wear.g-.51)+.33*(wear.b-.5));
      float satin=step(1.5,mediumID);
      float organic=mix(wear.r,flake,step(.5,mediumID));
      diffuseColor.rgb *= mix(organic,.76,satin);
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.33,satin);
    `)}},et=class{jade;constructor(e=!1){this.jade=e}grain=`leaves`;medium=[];uv=[];positions=[];colors=[];indices=[];palette=new Map;seed=742;rand(){return this.seed=Math.imul(this.seed,1664525)+0x3c6ef35f>>>0,this.seed/4294967296}vertex(e,t,n,r,i=1){let a=this.palette.get(r);return a||this.palette.set(r,a=new S(this.jade?Qe[r]??r:r)),this.medium.push(this.grain===`satin`?2:+(this.grain===`stone`)),this.grain===`leaves`?this.uv.push(.53*e+.12*t,.57*n-.34*t+.1*e):this.grain===`wood`?this.uv.push(2.1*e+.99*n,.27*t+.06*e):this.uv.push(.148*e+.104*n,.193*t+.143*n-.019*e),i*=1.33,this.colors.push(a.r*i,a.g*i,a.b*i),this.positions.push(e,t,n),this.positions.length/3-1}face(e,t,n){this.indices.push(e,t,n)}band(e,t){for(let n=0;n<e.length;n++){let r=(n+1)%e.length;this.face(e[n],t[n],e[r]),this.face(e[r],t[n],t[r])}}cap(e,t,n=!1){for(let r=0;r<e.length;++r){let i=e[r],a=e[(r+1)%e.length];this.face(t,n?a:i,n?i:a)}}finish(e){let t=new ne;t.setAttribute(`position`,new w(this.positions,3)),t.setAttribute(`color`,new w(this.colors,3)),t.setAttribute(`uv`,new w(this.uv,2)),t.setAttribute(`finishType`,new h(this.medium,1)),t.setIndex(this.indices),t.computeVertexNormals(),t.computeBoundingBox(),t.computeBoundingSphere();let n=new O(t,new $e({vertexColors:!0,map:Ze(),roughness:.92}));return n.name=e,n.receiveShadow=n.castShadow=!0,n}};function G(e,t,n,r=!0){let i=e.grain;r&&(e.grain=`wood`);let a=t.map(([e,t,n])=>new s(e,t,n)),o=new s(0,0,1),c=r?8864553:7444014,l=[];for(let i=0;i<a.length;++i){let s=a[Math.min(i+1,a.length-1)].clone().sub(a[Math.max(i-1,0)]).normalize();Math.abs(o.dot(s))>.96&&o.set(1,0,0);let u=s.clone().cross(o).normalize();o.crossVectors(u,s);let d=[];for(let s=0;s<n;s++){let l=W*s/n+i*.145,f=t[i][3]*(1+.082*Math.cos(s*2.7+i*.26)),p=a[i].clone().addScaledVector(u,Math.cos(l)*f).addScaledVector(o,Math.sin(l)*f),m=r?[7682607,0xb36a44,5383715,0xc17a45,7684403][s%5]:c;d.push(e.vertex(p.x,p.y,p.z,m,i===0?.73:r?1.18:1))}i?e.band(l,d):e.cap(d,e.vertex(...a[i].toArray(),c)),i===a.length-1&&e.cap(d,e.vertex(...a[i].toArray(),c),!0),l=d}e.grain=i}function K(e,t,n,r,i){let[a,o,c]=t,[l,u,d]=n,[f,p,m]=r,h=new s(a*.41+l*.59,o*.41+u*.59,c*.41+d*.59),g=new s(...r).cross(new s(l-a,u-o,d-c)).normalize().multiplyScalar(Math.hypot(f,p,m)*.46);g.y<0&&g.negate();let _=e.vertex(a,o,c,i,.61),v=e.vertex(h.x+f,h.y+p,h.z+m,i,1.02),y=e.vertex(l,u,d,i,1.15),b=e.vertex(h.x-f,h.y-p,h.z-m,i),x=e.vertex(h.x+g.x,h.y+g.y,h.z+g.z,i,1.07),S=m*(l-a)-f*(d-c)>=0;e.cap(S?[_,v,y,b]:[_,b,y,v],x);let C=e.vertex(a,o,c,i,.6),w=e.vertex(h.x+f,h.y+p,h.z+m,i,.86),T=e.vertex(l,u,d,i),E=e.vertex(h.x-f,h.y-p,h.z-m,i,.92);e.face(C,S?T:w,S?w:T),e.face(T,S?C:E,S?E:C)}var tt=[0xdd806e,0xe68c72,0xe1786a,0xcb6c68,0xe28b7a,0xe58a70];function q(e,t,n,r){let i=e.grain;i!==`satin`&&(e.grain=`stone`);let a=r??tt[Math.floor(e.rand()*tt.length)],o=t.reduce((e,t)=>e+t[0],0)/t.length,s=t.reduce((e,t)=>e+t[1],0)/t.length,c=n+e.rand()*.052,l=[];for(let[n,[r,i]]of t.entries()){let a=.041+e.rand()*.071;for(let e of[-1,1]){let[o,s]=t[(n+t.length+e)%t.length],c=Math.min(.18,a/Math.hypot(o-r,s-i));l.push([r+(o-r)*c,i+(s-i)*c])}}let u=[];for(let[t,[n,r,i]]of[[-c,.072,.97],[-c+.087,0,.79],[c-.095,0,.79],[c,.082,1.09]].entries()){let d=l.map(([t,c])=>{let l=(c-s)*.26-.09*(t-o),u=l>.11&&r?0xf59a75:a;return e.vertex(t+(o-t)*r,c+(s-c)*r,n,u,i*(1.1+l+e.rand()*.068))});t===0?e.cap(d,e.vertex(o,s,-c,a,.92),!0):e.band(d,u),u=d}e.cap(u,e.vertex(o,s,c+.008,a,.97)),e.grain=i}function J(e,t,n,r,i,a){q(e,[[t,n],[t+r,n],[t+r,n+i],[t,n+i]],a)}function nt(e,t,n,r,i,a){let o=(e,r)=>[t+Math.cos(e)*r,n+Math.sin(e)*r];for(let t=0;t<a;++t){let n=t*Math.PI/a,s=(t+1)*Math.PI/a,c=t===(a-1)/2,l=c?r-.085:r,u=c?i+.12:i;q(e,[o(n,l),o(n,u),o(s,u),o(s,l)],c?1.26:1.13,c?0xe29260:void 0)}}function rt(e,t,n,r,i,a,o){let s=.29+.42*e.rand()+.17*a,c=.15+.36*e.rand(),l=.056+.07*e.rand(),u=.83+.32*e.rand(),d=o?[0xc1bd2a,0xf5ce34,0xe7b82a]:[0x9db520,0xcacb22,8691228],f=[[t-.23,n-.055,r*.64,l*.56],[t-.08,n+.03+.11*e.rand(),r*(.81+.14*e.rand()),l],[t+.34*c,n-.072,r+.1,l*.74]],p=0,m=0;for(let[t,[n,r,a,o]]of f.entries()){let s=e.vertex(n-i*o,r-.023,i*a,d[t],u*.92),c=e.vertex(n+i*o,r,i*a,d[t],u);t&&(e.face(p,s,m),e.face(s,c,m)),p=s,m=c}let h=e.vertex(t+c,n-s,i*(r+.18+.23*e.rand()),o?0xffce33:0xc9d034,u);e.face(p,h,m)}function it(e,t,n,r){e.grain=`leaves`;let i=[];for(let a=0;a<=n;++a){let o=a/n,[s,c]=t(o),l=.095*Math.sin(16*o)+.068*Math.sin(31*o)+.025*Math.cos(95*o),u=c+.45+l,d=r+.044*Math.sin(44*o),f=[e.vertex(s,c-.19,-d*.84,4215586),e.vertex(s,c+.075,-d,7967014),e.vertex(s,u-.14,-d,9940257),e.vertex(s,u+.03,-d*.8,0xb0c527),e.vertex(s,u+.096,0,9808674),e.vertex(s,u,d*.74,0xa9bb23),e.vertex(s,u-.11,d,0xcadc39),e.vertex(s,c+.024,d,8953113),e.vertex(s,c-.19,d*.84,5071138)];a?e.band(f,i):e.cap(f,e.vertex(s,c+.15,0,9872678),!0),a===n&&e.cap(f,e.vertex(s,c+.15,0,9215777)),i=f;for(let t of[-1,1]){let n=Math.sin(23*o+t),r=Math.cos(27*o-8*t)>.66&&n>-.33;if(rt(e,s,u,d,t,n,r),n>-.79&&rt(e,s+.114,u+.04,d+.06,t,n,r),n>.44&&rt(e,s-.096,u+.019,d+.13,t,n,r),e.rand()>.65){let n=(.18+.65*e.rand())*t;K(e,[s-.27,u-.035,n],[s+.52+e.rand()*.23,u+.044+.15*e.rand(),n+.18*t],[-.041,.083,t*.17],e.rand()>.5?0xcad536:0xadc52b)}}}}function Y(e,t,n,r,i){let a=Math.sign(r);for(let[o,s]of[[-.73,1.18],[.16,1.89],[.72,.96]]){let c=e=>[t+o*i*Math.sin(1.48*e),n-s*i*e**1.48,r+a*i*(.32*Math.sin(2.42*e)+.07*e)];G(e,[[...c(0),.043*i],[...c(.4),.036*i],[...c(.88),.018*i]],4,!1);for(let t=0;t<7;++t){let n=t/8,[r,s,l]=c(n),u=(.3-.16*n)*i;for(let n of[-1,1])K(e,[r,s,l],[r+n*u+o*.13*i,s-1.42*u,l+a*.075],[.085*i,n*.053*i,.056],t%3==0?9218604:6984488)}}}function at(e){let t=5.56,n=4.22,r=2.61;for(let n of[-1.5,-.5,.5,1.5]){let r=n*t;for(let[t,n,i,a]of[[-.12,.78,2.1,1.23],[.66,.94,1.84,1.11],[1.6,.91,1.78,1.08],[2.51,.94,1.8,1.07],[3.45,.7699999999999996,1.94,1.15]])J(e,r-i/2,t,i,n,a)}for(let i of[-5.56,0,t])nt(e,i,n,1.89,r,9);for(let[i,a]of[[-1/0,-5.56],[-5.56,0],[0,t],[t,1/0]]){let t=n,o=Math.max(i+r,-9.24),s=Math.min(a-r,9.24);for(let c=1;c<=4;++c){let l=c*Math.PI/9,u=n+r*Math.sin(l),d=Math.max(-9.24,i+r*Math.cos(l)),f=Math.min(9.24,a-r*Math.cos(l));if(c<3)q(e,[[o,t],[s,t],[f,u],[d,u]],1.03);else{let n=(o+s)*.5+(c===3?.24:-.34);q(e,[[o,t],[n,t],[n,u],[d,u]],.99),q(e,[[n,t],[s,t],[f,u],[n,u]],1.015)}t=u,o=d,s=f}}for(let t=0;t<7;++t)J(e,-9.24+2.64*t,n+r*Math.sin(4*Math.PI/9),2.64,.42,1.04);for(let t=0;t<9;++t)J(e,-9.27+2.06*t,7.21,2.06,.81,1.11);for(let t=0;t<7;++t)J(e,-9.45+2.7*t,8.02,2.7,.54,1.25);it(e,e=>[-9.46+e*18.92,8.5+.17*Math.sin(8*e)],84,1.46);for(let t of[-9.1,-3.06,2.52,8.52])for(let n=0;n<5;++n){let r=(n-2)*.11;K(e,[t+r,.73,1.18],[t+.39*r+.11,.8099999999999999+.18*e.rand(),1.42+.2*e.rand()],[.1,.05,-.015],n%2?0xa9bb23:7247403)}for(let[t,n]of[[-8.99,1.39],[-8.26,.94],[-6.84,.49],[-1.28,.49],[7.38,.63],[8.65,1.61],[9.24,.92]])Y(e,t,8.71,1.42,n);Y(e,-8.59,8.72,-1.45,1.32),Y(e,7.88,8.76,-1.4,1.17)}function ot(e){for(let t of[-1,1]){let n=t*5.49;J(e,n-1.24,-.12,2.48,.89,1.27),J(e,n-.99,.77,1.98,.93,1.13),J(e,n-1.09,1.7,2.18,.78,1.18)}nt(e,0,2.48,4.49,6.48,15);let t=e=>[6.39*Math.sin(2*e-1.06),2.48+6.39*Math.cos(2*e-1.06)];it(e,t,52,1.29);for(let[n,r]of[[.13,.91],[.24,.63],[.85,1.15]]){let[i,a]=t(n);Y(e,i,a+.21,1.3,r)}}function X(e,t,n,r,i,a,o,s,c){e.grain=`leaves`,e.jade&&(a*=1.24,i*=.94,o*=1.05,c*=.61);let l=e.rand()*W,u=[[-.79,.65,3432277],[-.42,.94,3569754],[-.04,1,4491080],[.37,.94,6396982],[.7,.73,9416745],[.92,.41,0xb9c737],[.99,.2,0xdacb41]],d=[];for(let[f,[p,m,h]]of u.entries()){let u=[];for(let d=0;d<24;d++){let g=d*W/24,_=g+l+p*.065,v=.086*Math.cos(5*_)+.048*Math.sin(9*_)+.011*Math.sin(13*_),y=Math.sin(11*_+1.36*Math.sin(3*g)+.18*f),b=m*(1+v+.064*Math.sin(3*g-l)),x=Math.cos(g)*b,S=Math.sin(g)*b,C=p+m*(1.15*v+.101*Math.sin(2*g+l)+.13*y),w=(.99+m*(v*1.91+.2*y-.095*x))*s;u.push(e.vertex(t+i*(x+.19*p),n+a*C+c*x,r+o*S,h,w))}f?e.band(d,u):e.cap(u,e.vertex(t-.1*i,n-a,r,2310950)),d=u}e.cap(d,e.vertex(t+.2*i,n+a,r,0xdbce45,s),!0);let f=e.jade?6:10;for(let u=0;u<f;u++){let d=l+u*W/f,p=Math.cos(d),m=Math.sin(d),h=(e.jade?.985:1.04)+.095*Math.sin(5*d+l);for(let l of[-1,1]){let u=d+l*.072,f=Math.cos(u)*h,g=Math.sin(u)*h,_=.22+.14*Math.cos(u*7);K(e,[t+(.58*f+.11)*i,n+.45*a+c*p,r+.56*o*g],[t+(f+.08)*i,n+_*a+c*p,r+o*g],[-.095*i*m,.103*a,.095*o*p],l===-1?s>.97?0xa9bf35:6788667:s>.97?0xbcbe35:8363823)}}e.grain=`leaves`}function Z(e,t,n,r,i,a){let o=e.grain;e.grain=`stone`;let s=e.rand()*W,c=[];for(let t=0;t<7;t++){let n=s+W*(t+.23*e.rand())/7,i=.84+e.rand()*.27;c.push([r*i*Math.cos(n),.68+.19*e.rand()+.12*Math.cos(n),a*i*Math.sin(n)])}let l=.84+e.rand()*.32,u=e.vertex(t-.13*r,i,n+.14*a,0xe7bf99,l);for(let o=0;o<7;++o){let s=.79+.34*e.rand(),[d,f]=[c[o],c[(o+1)%7]].map(([o,c,u])=>[e.vertex(t+o*.88,-i*.23,n+u*.88,7691361,l),e.vertex(t+o,i*c*.58,n+u,9532537,s*l),e.vertex(t+o*.79-.12*r,i*c,n+u*.79+.06*a,0xbb9483,s*l),e.vertex(t+o*.69-.12*r,i*(c+.07),n+u*.69+.06*a,0xf1c5a1,l)]);for(let t=0;t<3;++t)e.face(d[t],d[t+1],f[t]),e.face(f[t],d[t+1],f[t+1]);e.face(u,f[3],d[3])}e.grain=o}function Q(e,t,n,r,i){let a=r*(1+.45*e.rand()),o=r*.35;G(e,[[t-.1,0,n,.023],[t,a,n,.018]],4,!1);for(let r=0;r<5;++r){let s=r*W/5+.33,c=Math.sin(s)*o,l=Math.cos(s)*o;K(e,[t,a,n],[t+c,a+l*.82,n-l*.57+.12*o],[.41*l,-.31*c,.22*c],i?0xffbe24:0xfffadc)}let s=e.vertex(t,a+o*.24,n+o*.32,0xffdb40),c=[];for(let r=0;r<6;++r){let i=r*W/6;c.push(e.vertex(t+.33*o*Math.cos(i),a+.23*o*Math.sin(i),n-.23*o*Math.sin(i),0xf98a0a))}e.cap(c,s)}function $(e,t,n,r){for(let i=0;i<7;++i){let a=i*W/7,o=Math.cos(a),s=Math.sin(a),c=r*(.68+.46*e.rand());K(e,[t,0,n],[t+o*c*.62,c*(.63+.32*Math.sin(i*3.94)),n+s*c*.68],[-s*c*.14,c*.03,o*c*.14],i%2==0?7571992:0x9bae24)}}function st(e,t){for(let[n,r,i]of[[-.43,.12,.87],[.22,.04,.69],[.64,-.25,.84]])$(e,n,r,i),Q(e,n,r,i*1.02,t),Q(e,n+.25,r+.15,i*.68,!t);Z(e,.12,.39,.39,.31,.32),Z(e,-.65,-.26,.59,.56,.45)}function ct(e){Z(e,-.48,-.22,1.31,1.38,1.05),Z(e,.88,.37,1.01,.92,.78),Z(e,-1.34,.66,.54,.48,.56),Z(e,.04,.78,.42,.49,.4),$(e,-.58,.85,.7),$(e,1.37,-.43,.68),Q(e,-.68,1.06,.72,!0),Q(e,-.44,1,.48,!1)}function lt(e,t){let n=t?1:-.8;for(let t of[-2.7,-.85,.75,2.4]){let n=Math.cos(t),r=Math.sin(t);G(e,[[-.09,.46,0,.19],[.32*n,.19,.3*r,.15],[.78*n,.025,.79*r,.059]],6)}G(e,[[0,-.06,0,.43],[-.12*n,.37,0,.34],[-.08*n,.66,.02,.28],[.39*n,1.09,.05,.255],[.52*n,1.28,.01,.215],[.55*n,1.61,0,.18],[.93*n,1.96,-.09,.125],[1.02*n,2.39,-.06,.09]],13),G(e,[[.27*n,1.06,.04,.16],[-.11*n,1.28,0,.124],[-.59*n,1.31,.08,.105],[-.96*n,1.52,.17,.086],[-1.1*n,1.85,.12,.067]],7),G(e,[[.46*n,1.32,0,.135],[.98*n,1.47,.12,.121],[1.38*n,1.37,.14,.088],[1.73*n,1.55,.09,.067],[1.91*n,1.99,.12,.045]],7),G(e,[[.64*n,1.71,0,.105],[.14*n,1.94,-.11,.085],[-.23*n,2.34,-.24,.059]],7),G(e,[[.52*n,1.5,0,.12],[.48*n,1.81,.42,.089],[.4*n,1.87,.65,.065],[.25*n,2.12,.82,.055]],6);for(let[t,r,i,a]of[[-.67,1.351,.04,.39],[1.39,1.43,.15,.4],[.88,1.98,-.1,.37],[-1.01,1.53,.1,.4],[1.72,1.55,.09,.38]])for(let o of[-1,1])G(e,[[t*n,r,i,.072],[(t+a*o)*n,r+.16,i+o*.29,.044],[(t+a*o*1.28)*n,r+.53,i+o*.54,.025]],5);let r=t?.145:-.091;X(e,-.94*n,1.99,.1,1.12,.43,.84,.82,r),X(e,1.77*n,1.94,.11,1.11,.418,.85,.84,r),X(e,.92*n,2.44,-.69,1.09,.52,.8,.93,r),X(e,-.22*n,2.47,-.32,1.24,.49,.86,.98,r),X(e,.37*n,2.36,.7,1.04,.47,.74,.93,r),X(e,.92*n,t?3.08:2.93,.06,t?1.31:1.04,.58,.97,1.17,r),Z(e,-.65,.14,.57,.45,.56),Z(e,.68,.1,.45,.36,.48),Z(e,.38,.55,.31,.3,.32),Z(e,-.31,.65,.25,.23,.26),Z(e,.85,.66,.16,.15,.15),Z(e,-.53,.81,.11,.14,.16),$(e,-.98,.49,.51),$(e,.04,.57,.3),$(e,.73,.6,.36),$(e,.89,.23,.54),Q(e,.98,.46,.47,!0),Q(e,.77,.79,.27,!0),Q(e,1.19,.28,.36,!0),Q(e,-.84,.62,.39,!1)}export{oe as A,F as C,pe as D,de as E,ue as M,le as N,fe as O,Ae as S,be as T,Re as _,$ as a,Fe as b,ot as c,it as d,Y as f,W as g,G as h,lt as i,ae as j,se as k,q as l,K as m,st as n,Z as o,et as p,ct as r,at as s,Q as t,J as u,Ye as v,ye as w,je as x,Xe as y};