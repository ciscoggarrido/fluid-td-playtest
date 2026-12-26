//# allFunctionsCalledOnLoad
import{i as e,n as t}from"./three.module-DywH7xFp.js";import{$r as n,E as r,Hn as i,La as a,Lt as o,Or as s,Pt as c,Rn as l,U as u,Ua as d,Wi as f,ar as p,ct as m,ft as h,in as g,io as _,ir as v,j as y,jr as b,mr as x,no as S,pa as C,qa as w,qt as T,ra as E,ro as D,sn as ee,ta as O,tr as k,z as te,zi as ne}from"./three.core-DYovrwfO.js";import{t as re}from"./rounded-box-B1ZhUrcu.js";import{l as ie}from"./big-small-CkSXzu-W.js";import"./surface-BUO6HBBt.js";import{at as A}from"./tuning-Ccs2ZFN6.js";import{t as ae}from"./water-ink-QiVVVxMf.js";import{t as j}from"./ahead-ihpYBMTT.js";import{a as M,i as N,n as oe,r as se}from"./withered-DiVG7g76.js";import{t as ce}from"./noise-DF4vWvkU.js";import{a as le,i as ue,n as de,r as fe,t as pe}from"./ground-pigment-Cyfuq0b9.js";import{n as me,r as he}from"./wind-DZHt4ymH.js";var ge=(e,t,n)=>`edges ${e}x${t} by ${n}`;function _e(e,t,n,r,i=()=>!1){let a=t*r,o=n*r,s=new Float32Array(a*o),c=new Uint8ClampedArray(a*o*4);for(let o=0;o<n;o++)for(let n=0;n<t;n++){let t=(t,n)=>e((t+.5)*2/r,(n+.5)*2/r)/2,c=i(n,o),l=c?t(n*r,o*r):0;for(let e=o*r;e<(o+1)*r;e++)if(c)s.fill(l,n*r+a*e,(n+1)*r+a*e);else for(let i=n*r;i<(n+1)*r;i++)s[i+a*e]=t(i,e)}new Uint32Array(c.buffer).fill(0xff000000);let{busy:l,near:u}=ve(s,t,n,r,16,2),d=(e,n,i,s)=>{for(let c=i;c<o-i;c++){let i=Math.floor(c/r)*t;for(let o=0;o<t;o++)if(e[i+o]){let l=Math.max(n,o*r);for(;o<t&&e[i+o];)o++;let u=Math.min(a-n,o*r);l<u&&s(c*a+l,c*a+u,l,c)}}};d(l,0,0,(e,t,n,r)=>{for(let i=e;i<t;i++,n++){let e=s[i],t=0,l=0,u=0;for(let c=1;c<=16;c*=2){let d=n>=c?s[i-c]:-1.35,f=n+c<a?s[i+c]:-1.35,p=r>=c?s[i-c*a]:-1.35,m=r+c<o?s[i+c*a]:-1.35,h=e-Math.min(d,f,p,m),g=Math.max(d,f,p,m)-e;h>.18+.024*c&&(t+=c===16?22:c===8?47:62),g>.16+.024*c&&(l+=Math.min(1,g*.89)*(c===16?82:78)),c<=8&&g>.18&&(u+=92)}let d=i*4;c[d]=t,c[d+1]=l,c[d+2]=u}});let f=new Uint8Array(c.buffer);for(let e of[4,a*4]){let t=f.slice(),n=e===4?2:0;d(u,n,2-n,(n,r)=>{for(let i=n*4;i<r*4;i+=4)for(let n=i;n<i+3;n++)f[n]=(t[n-2*e]+2*t[n-e]+3*t[n]+2*t[n+e]+t[n+2*e])/9})}return{y:s,bytes:c}}function ve(e,t,n,r,i,a){let o=t*r,s=Math.ceil(i/r),c=Math.ceil(a/r),l=new Float32Array(t*n),u=new Uint8Array(t*n).fill(1),d=new Uint8Array(t*n);if(r<4)return{busy:u,near:u};for(let i=0;i<n;i++)for(let n=0;n<t;n++){let a=(i*o+n)*r,s=e[a];for(let t=0;t<r;t++)for(let n=a+t*o,i=n+r;n<i;n++)e[n]!==s&&(s=NaN);l[i*t+n]=s}for(let e=s;e<n-s;e++)for(let n=s;n<t-s;n++){let r=e*t+n,i=l[r],a=-s;for(;a<=s&&l[r+a]===i&&l[r+a*t]===i;)a++;a>s&&(u[r]=0)}for(let e=0;e<n;e++)for(let r=0;r<t;r++)if(u[e*t+r])for(let i=Math.max(0,e-c);i<=Math.min(n-1,e+c);i++)d.fill(1,i*t+Math.max(0,r-c),i*t+Math.min(t,r+c+1));return{busy:u,near:d}}var{cols:P,rows:F}=A;function ye(e,t=12){let n=P*t,r=F*t,{y:i,bytes:a}=j(ge(P,F,t),()=>_e(e,P,F,t)),o=fe(new Uint8Array(a.buffer),n,r);o.name=`Whistlepine / windward and sheltered edges`;let s=(e,i,a)=>{let o=e*t-.5,s=i*t-.5,c=a*t;return[Math.max(0,Math.ceil(o-c)),Math.max(0,Math.ceil(s-c)),Math.min(n,Math.floor(o+c)+1),Math.min(r,Math.floor(s+c)+1)]},c=[0,0,n,r];function l(e,r,o,c,l,u){let d=e*t-.5,f=r*t-.5,p=c*t,[m,h,g,_]=s(e,r,c),v=Math.max(u[0],m),y=Math.min(u[2],g),b=Math.max(u[1],h),x=Math.min(u[3],_);for(let e=b;e<x;e++)for(let t=v;t<y;t++){let r=e*n+t;if(Math.abs(i[r]-o)>.023)continue;let s=1-((d-t)**2+(f-e)**2)/(p*p);s>0&&(a[r*4+3]=Math.min(a[r*4+3],255-l*s*s))}}let u=!1,d=(e,t,n,r,i)=>{u=!0,l(e,t,n,r,i,c)},f,p=new he(5,(e,t)=>s(e[t],e[t+1],e[t+3]),c);return{tex:o,contact:d,shadeProps:(t,i)=>{if(!f){if(!t.length)return;f=new Uint8Array(n*r);for(let e=0;e<f.length;e++)f[e]=a[4*e+3]}let s=[];for(let{kind:n,at:[r,a],lift:o,scale:c,yaw:l}of t){if(r<0||r>=P||a<0||a>=F)continue;let t=e(r*2,a*2)/2,u=1-k.smoothstep(o/c,0,.54);if(t<0||!u)continue;let d=k.degToRad(l),f=c/2,p=Math.cos(d)*f,m=-Math.sin(d)*f;for(let[e,o,c,l]of be[n]??[])s.push(r+e*p,a+e*m,t,o*f,c*u),l||i?.(r+e*p,a+e*m,t,o*f,c*u)}let c=p.redo(s,u);for(let e of c){let[t,r,i,o]=e;for(let e=r;e<o;e++)for(let r=e*n+t;r<e*n+i;r++)a[4*r+3]=f[r];for(let t=0;t<s.length;t+=5)l(s[t],s[t+1],s[t+2],s[t+3],s[t+4],e)}c.length&&(o.needsUpdate=!0),u=!1},floorAt:(e,r)=>i[Math.floor(e*t)+Math.floor(r*t)*n]}}var be={tree:[[0,4.14,102,1],[0,2.1,221]],rock:[[-.55,2.49,206],[.84,2.17,191]],bush:[[0,1.85,175]],aqueduct:[-8.34,-2.78,2.78,8.34].map(e=>[e,2.94,221]),arch:[[-5.49,2.88,212],[5.49,2.88,212]],crescent:[[-2.67,2.98,205],[.62,1.42,154]],column:[[0,3.12,208]],seawall:[-3,-1,1,3].map(e=>[e,2.52,195]),turf:[[-.9,2.45,204],[.93,2.46,204]],buoy:[[0,1.89,182]]};function xe(e=!1){return de(e,`texture2D(finishMask, p/vec2(${P}.,${F}.))`)}function Se(e,t=!1){let n=new x({vertexColors:!0,roughness:1,side:2});return n.name=(t?`Orchard Jade / `:`Whistlepine / `)+(e?`packed ochre`:`stone backing`),n.customProgramCacheKey=()=>n.name,n.onBeforeCompile=n=>{n.uniforms.pigment={value:pe()},n.vertexShader=`varying vec3 rockP; varying vec2 grade; varying float onLane;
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
    `)},n}var I=-1.05,Ce={spanX:256,spanZ:208,resolution:8},L=3,we=4,Te=255/(L*Ce.resolution);function Ee(e,t=I,n=-80,r=-104,{spanX:i,spanZ:a,resolution:o}=Ce){let s=i*o,c=a*o,u=new Uint8Array(s*c).fill(255),d=s,f=0,m=c,g=0;function y(e,t){let i=(e.x-n)*o-.5,a=(e.z-r)*o-.5,l=(t.x-e.x)*o,p=(t.z-e.z)*o,h=Math.ceil(Math.max(Math.abs(l),Math.abs(p))/3);if(!h)return;let _=1/(l*l+p*p),v=-9,y=-9;for(let e=0;e<=h;e++){let t=Math.round(i+e/h*l),n=Math.round(a+e/h*p);d=Math.min(d,t-3),f=Math.max(f,t+3),m=Math.min(m,n-3),g=Math.max(g,n+3);for(let e=Math.max(1,n-3),r=Math.min(c-2,n+3);e<=r;e++){let n=Math.abs(e-y)<=3,r=Math.max(1,n&&t>=v?Math.max(t-3,v+4):t-3),o=Math.min(s-2,n&&t<v?Math.min(t+3,v-4):t+3);for(let t=r;t<=o;t++){let n=Math.max(0,Math.min(1,((t-i)*l+(e-a)*p)*_)),r=t-i-l*n,o=e-a-p*n,c=e*s+t,d=Math.round(Math.sqrt(r*r+o*o)*L);d<u[c]&&(u[c]=d)}}v=t,y=n}}let b=new D,x=new D,S=new D,C=new D,w=new D;function T(e,n){let{index:r,attributes:{position:i}}=e.geometry;if(!i)return;let a=new Uint8Array(i.count),o=0;for(let e=0;e<i.count;e++)o+=a[e]=+(b.fromBufferAttribute(i,e).applyMatrix4(n).y>=t);if(!o||o===i.count)return;let s=r?.array,c=r?.count??i.count;for(let e=0;e+2<c;e+=3){let r=s?s[e]:e,o=s?s[e+1]:e+1,c=s?s[e+2]:e+2,l=a[r],u=a[o],d=a[c];if(l===u&&u===d)continue;b.fromBufferAttribute(i,r).applyMatrix4(n),x.fromBufferAttribute(i,o).applyMatrix4(n),S.fromBufferAttribute(i,c).applyMatrix4(n);let f=l===u?S:l===d?x:b,p=f===b?x:b,m=f===S?x:S;C.lerpVectors(f,p,(t-f.y)/(p.y-f.y)),w.lerpVectors(f,m,(t-f.y)/(m.y-f.y)),y(C,w)}}function E(e,t){if(!e.visible)return;let n=new v;if(e.matrixAutoUpdate?n.compose(e.position,e.quaternion,e.scale):n.copy(e.matrix),n.premultiply(t),e instanceof ee){let t=new v;for(let r=0;r<e.count;r++)e.getMatrixAt(r,t),T(e,t.premultiply(n))}else e instanceof p&&T(e,n);for(let t of e.children)E(t,n)}for(let t of e)E(t,new v);let O=Math.ceil(255/L);d=Math.max(1,d-O),f=Math.min(s-2,f+O),m=Math.max(1,m-O),g=Math.min(c-2,g+O);for(let e of[1,-1]){let t=e*s;for(let n=e===1?m:g;n>=m&&n<=g;n+=e){let r=n*s+(e===1?d:f),i=u[r-e],a=u[r-t-e],o=u[r-t];for(let n=d;n<=f;n++,r+=e){let n=u[r-t+e],s=u[r];i+L<s&&(s=i+L),o+L<s&&(s=o+L),a+we<s&&(s=a+we),n+we<s&&(s=n+we),u[r]=i=s,a=o,o=n}}}let k=new h(u,s,c,ne);return k.name=`Tidecut · cliff waterline`,k.minFilter=k.magFilter=l,k.needsUpdate=!0,{texture:k,rect:new _(n,r,i,a),span:255/(L*o)}}function De(e){for(let t of e){let e;if(t.traverse(t=>{let n=t.userData.tidecutLip;n&&!e&&[n.x,n.z,n.y,n.width].every(Number.isFinite)&&n.width>0&&n.y>-1.05&&(e=n)}),e)return e}return null}function Oe(e){let t=new te([[-.02,-8.75],[.06,-3],[.08,-.8],[.02,-.05],[-.15,.45],[-.55,.7],[-1.4,.95],[-4,1.2],[-7,1.35],[-10.65,1.55]].map(([t,n])=>new D(e.x,e.y+t*(e.y-I+.6)/10.65,e.z+n))),n=[],r=[],i=[];for(let a=0;a<=54;a++){let o=a/54,s=t.getPointAt(o),c=t.getTangentAt(o);for(let t=0;t<=42;t++){let l=t/42*2-1,u=l*(e.width/2+.05+.14*o+.25*o**6+.07*Math.cos(o*10)),d=.082*Math.cos(13*l+o*3)+.038*Math.sin(29*l-o*4)-.078*l*l-.51*l**20;if(n.push(s.x+u,s.y+d*c.z,s.z-d*c.y),r.push(t/42,o),a&&t){let e=a*43+t,n=e-42-2;i.push(n,e-1,e,n,e,n+1)}}}let a=new y;return a.setAttribute(`position`,new o(n,3)),a.setAttribute(`uv`,new o(r,2)),a.setIndex(i),a}var ke=`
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
}`,Ae=`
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
}`;function je(t,n,r){let i=new O({fog:!0,uniforms:{...w.clone(e.fog),clock:t},vertexShader:`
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
      }`}),a=new C(1,12,8),o=new ee(a,i,62),s=new g(new Float32Array(248),4),c=new v,l=e=>k.euclideanModulo(Math.sin(e*83.03+16)*11487,1);for(let e=0;e<62;e++){let t=e>=34,n=e>=12&&!t,i=t?l(e+80):n?(e-12)/21:e/11,a=t?.045+.064*l(e):n?.22+.42*l(e):.56+.59*l(e),u=(i-.5)*(r+1.52)+.36*(l(e+8)-.5);c.makeScale(a,a*(t?1.32:n?.66:1.03),a*.88),c.setPosition(u,t?-.18:(n?.03:.19)+.43*l(e+70),(n?.72:.05)+l(e+40)*.66),o.setMatrixAt(e,c),s.setXYZW(e,l(e+2),(t?.89:.44)+.35*l(e+1),t?1.2+1.55*l(e+7):0,u*.28)}return a.setAttribute(`beat`,s),o.name=`Tidecut · tumbling spray`,o.position.set(n.x,I,n.y),o.computeBoundingSphere(),o.boundingSphere.radius+=3,o}function Me(t,n,r){let i=De(r);if(!i)return null;let a=new S(i.x,i.z+1.55),o=new p(Oe(i),new O({fog:!0,side:2,uniforms:{...w.clone(e.fog),clock:t,ink:n},vertexShader:ke,fragmentShader:Ae}));return o.name=`Tidecut · arcade falls`,{curtain:o,spray:je(t,a,i.width),pool:a}}function Ne(){let e=new Uint8Array(262144),t=12341,n=e=>e*e*(3-2*e);for(let r=0;r<3;r++){let i=16<<r,a=Uint8Array.from({length:i*i},()=>(t=Math.imul(t,1664525)+0x3c6ef35f|0,t>>>24));for(let t=0;t<256;t++){let o=t*i/256,s=Math.floor(o)*i,c=(s+i)%(i*i),l=n(o-Math.floor(o));for(let o=0;o<256;o++){let u=o*i/256,d=Math.floor(u),f=(d+1)%i,p=n(u-d),m=a[s+d]*(1-p)+a[s+f]*p,h=a[c+d]*(1-p)+a[c+f]*p;e[(t*256+o)*4+r]=Math.round(m*(1-l)+h*l)}}}let r=new h(e,256,256);return r.name=`Tidecut · ripples`,r.wrapS=r.wrapT=f,r.minFilter=i,r.magFilter=l,r.generateMipmaps=r.needsUpdate=!0,r}var Pe=`
#include <fog_pars_vertex>
varying vec2 p;
varying vec2 eye;
void main(){
  p = position.xz;
  eye = cameraPosition.xz - (modelMatrix * vec4(position,1.)).xz;
  vec4 mvPosition = modelViewMatrix * vec4(position,1.);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Fe=`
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
  water *= mix(vec3(.38,.70,.80),vec3(.82,1.02,1.),shallows);
  water = mix(water,vec3(.008,.28,.29),.38*mirror);
  #endif
  water = mix(water, vec3(.97,1.09,1.13), clamp(foam,0.,1.));
  #endif
  gl_FragColor = vec4(water,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function Ie(...e){return Be(e,I,48,30)}function Le(e,t,n,...r){let i=e.getObjectByName(`XL terrain chunks`),a=i??e.getObjectByName(`Quarry wall faces`),o=new T;o.scale.copy(e.scale),o.add(a.clone(!!i));let s=i?{spanX:t+64,spanZ:n+64,resolution:2}:void 0;return Be([o,...r],-.34,t/2,n/2,s,s?void 0:ze(o,t/2,n/2))}var Re=ie?14:0;function ze(e,t,n){let i=new r().setFromObject(e),a=(e,t)=>2*Math.ceil(Math.max(t,e+Te+1+Re));if(i.isEmpty())return;let o=a(Math.max(t-i.min.x,i.max.x-t),128),s=a(Math.max(n-i.min.z,i.max.z-n),104);return o>256||s>208?{spanX:o,spanZ:s,resolution:8}:void 0}function Be(t,n,r,i,a,o){let s=new T;s.name=`Tidecut · sea`;let c={value:0},l={value:Ne()},{texture:u,rect:d,span:f}=Ee(t,n,a?-32:r-(o?.spanX??256)/2,a?-32:i-(o?.spanZ??208)/2,a??o),m=Me(c,l,t),h=new p(new b(a?6e3:1600,a?6e3:1600).rotateX(-Math.PI/2).translate(r,n,i),new O({fog:!0,uniforms:{...w.clone(e.fog),clock:c,ink:l,boardHalf:{value:new S(r,i)},bounds:{value:d},coastline:{value:u},impact:{value:m?.pool??new S},span:{value:f}},defines:m?{TIDECUT_FALL:1}:{},vertexShader:Pe,fragmentShader:Fe}));h.name=`Tidecut · sheltered shelf`,h.renderOrder=10;let g=m?[h,m.curtain,m.spray]:[h];for(let e of g)e.raycast=()=>{},s.add(e);return{group:s,surface:h,shore:{texture:u,rect:d,span:f},update(e){c.value=e},dispose(){u.dispose(),l.value.dispose(),m?.spray.dispose();for(let e of g)e.geometry.dispose(),e.material.dispose()}}}var{cos:R,sin:z,PI:Ve}=Math,B=96,V=Ve*2,H=-.105,U=new S(-.82,-.67),He=1.05;function Ue(e,t,n,r={value:0},i=!1){let a=[],s=[],c=[],l=[],d=(e,t,n,r,i=1,o=0)=>(a.push(e,t,n),s.push(r.r,r.g,r.b),c.push(i,o),a.length/3-1);function f(e,t,n){for(let r=0;r<n;r++){let i=(r+1)%n;l.push(e+r,t+r,t+i,e+r,t+i,e+i)}}let m=(e,t)=>new u(n?t:e),h=m(0xd38f4e,0xe6be82),g=m(0xffdf8b,0xffebb5),_=m(7557166,7821378),v=m(8225824,6132262),b=m(0xb7d336,0x99dc3f),x=new u(0xfffcde),S=Array.from({length:B},(e,n)=>t(V*n/B)),C=Math.min(...S)-.05,w=new D(e.x/2,e.z/2,C/2),T=(e,t)=>Math.min(C-.044,e*.85+.031*z(4*t+.24)),E=d(0,H,0,x,0,0);for(let e=0;e<B;e++){let t=V*e/B,n=T(S[e],t),r=d(R(t)*n,H,z(t)*n,x,0,1);l.push(E,r,e===95?1:r+1)}if(i){let e=new u(4147781),t=new u(0xa98a5e),n=d(0,-1.155,0,e,3,0);for(let r=1;r<=6;r++){let i=r/6,o=a.length/3;for(let n=0;n<B;n++){let r=V*n/B,a=T(S[n],r)*i;d(R(r)*a,H-He*(1-i*i)-.004,z(r)*a,e.clone().lerp(t,i*i*(.8+.2*z(7*r))),3,i)}if(r===1)for(let e=0;e<B;e++)l.push(n,o+e,o+(e+1)%B);else f(n,o,B);n=o}}let ee=a.length/3;for(let e=0;e<B;e++){let t=V*e/B,n=R(t),r=z(t),i=S[e],a=T(i,t),o=.77+.19*n-.16*r+.042*R(5*t),s=h.clone().lerp(g,.45+.25*z(3*t+.9)),c=Math.min(C-.012,a+(i-a)*(.32+.15*z(5*t))),l=Math.max(c+.025,a+(i-a)*(.65+.16*z(4*t)+.15*R(9*t))),u=(e,t,i,a)=>d(n*e,t,r*e,i.clone().multiplyScalar(a));u(a,H,_,.9),u(a+(c-a)*.52,-.054,h,o),u(c,.013,s,o+.07),u(l,.016+.006*z(6*t),g,o+.1),u(l+(i-l)*.42,.022,v,.69),u(i,.011,b,.78)}for(let e=0;e<B;e++){let t=ee+e*6,n=ee+(e+1)%B*6;for(let e=0;e<5;e++)l.push(t+e,n+e,t+e+1,n+e,n+e+1,t+e+1)}let k=new u(1472897),te=new u(1198939),ne=new u(0xf4af42),re=a.length/3;for(let[e,t,n]of[[.16,-.042,te],[.219,.018,k],[.21,.078,x],[.186,.104,x],[.131,.105,ne],[.109,.091,te]]){let r=a.length/3;for(let r=0;r<24;r++){let i=r/24*V;d(U.x+R(i)*e,H+t,U.y+z(i)*e,n.clone().multiplyScalar(.88+.21*z(i)-.17*R(i)),2)}r>re&&f(r-24,r,24)}let ie=d(U.x,-.013999999999999999,U.y,te,2);for(let e=0;e<24;e++)l.push(ie,ie-24+e,ie-24+(e+1)%24);for(let e of[-.052,0,.052]){let t=a.length/3;for(let t of[-.088,.088])for(let n of[-.012,.012])d(U.x+e+n,-.007999999999999993,U.y+t,ne,2);l.push(t,t+1,t+2,t+2,t+1,t+3)}let A=ce(33968);for(let e of[-1.04,2.38])for(let n=0;n<15;n++){let n=e+.32*A(),r=R(n),i=z(n),a=t(n)-.068,o=.023+.031*A(),s=.13+.33*A(),c=.104+A()*.15,u=(e,t,n,a)=>d(r*e-i*t,n,i*e+r*t,a),f=u(a,-o,.016,v);u(a,o,.016,v),u(a-c*.26,-o*.82,s*.69,b),u(a-c*.26,o*.82,s*.69,b),u(a-c,.079*(A()-.5),s,b.clone().lerp(g,.38)),l.push(f,f+1,f+2,f+1,f+2,f+3,f+2,f+3,f+4)}for(let e=0;e<31;e++){let e=V*A(),n=R(e),r=z(e),i=.4+.6*A();for(let a=0;a<6;a++){let a=t(e)-.031+.072*A(),o=.01+.018*A(),s=.18*(A()-.5),c=(.042+.088*A())*i,u=.031+A()*.086,f=d(n*a-r*(s+o),.014,r*a+n*(s+o),v);d(n*a-r*(s-o),.014,r*a+n*(s-o),b.clone().multiplyScalar(.62)),d(n*(a-u)-r*s+.062,c,r*(a-u)+n*s-.04,b.clone().lerp(g,.28*A())),l.push(f,f+1,f+2)}}if(e.halfBlocks)for(let e=0;e<66;e++){let n=V*e/66;if(e%12==0||A()<.16)continue;let r=t(n)-.07-A()*.11,i=.054+A()*.103,o=R(n),s=z(n),c=.13+A()*.54,u=e%8==0?v:h.clone().lerp(g,.08+A()*.47),p=a.length/3;for(let e=0;e<4;e++)for(let t=0;t<8;t++){let a=V*(t+.5)/8,l=i*[.87,1.06,.96,.72][e]*(.92+.16*A()),f=l*R(a),p=.83*l*z(a),m=[-.12,.04,.74*c,c][e]+.022*A();d((r+p)*o-f*s,m,(r+p)*s+f*o,u.clone().multiplyScalar([.22,.48,.81,1.17][e]*(.87+.28*z(a+n))))}for(let e=0;e<3;e++)f(p+e*8,p+(e+1)*8,8);let m=d(r*o,c+.03,r*s,u.clone().lerp(g,.58));for(let e=0;e<8;e++)l.push(m,p+24+e,p+24+(e+1)%8)}let j=new y;j.setAttribute(`position`,new o(a,3)),j.setAttribute(`color`,new o(s,3)),j.setAttribute(`uv`,new o(c,2)),j.setIndex(l);let M=new O({side:2,uniforms:{clock:r,drop:{value:0},eye:{value:U},ink:{value:pe()},waves:{value:ae()},reach:{value:e.halfBlocks??1},shallows:{value:m(6744270,7795392)},deep:{value:m(553889,556434)},body:{value:m(1359056,1557688)},glint:{value:m(0xfff8d7,0xf2ffff)}},vertexShader:We,fragmentShader:Ge}),N=new p(j,M);N.name=`Quarry / spring intake`,N.position.set(e.x,e.y,e.z).divideScalar(2);let oe=e.halfBlocks??1;return N.scale.set(oe/2,.5,oe/2),e.halfBlocks&&(M.uniforms.deep.value.setHex(345944),M.uniforms.body.value.setHex(301467),M.uniforms.shallows.value.setHex(5299394)),w.z*=oe,N.raycast=()=>{},{mesh:N,cut:w,setLevel:e=>{M.uniforms.drop.value=i?.86*(1-Math.min(1,Math.max(0,e))):0}}}var We=`
uniform float clock,drop;
attribute vec3 color;
varying vec3 tint;
varying vec2 p,band;
void main(){
  vec3 q=position;
  // The skimmer rides the water down and settles on the bed.
  if(uv.x>1.5&&uv.x<2.5)q.y+=.015*sin(clock*2.7+.3)-min(drop,.52)*${He};
  if(uv.x<.5)q.y-=drop*${He};
  tint=color;
  p=q.xz;
  band=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
}`,Ge=`
uniform float clock,drop;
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
    // Where the lowered water meets the bed is its rim now.
    float rim=band.y/sqrt(1.-drop);
    float wave=.021*sin(7.*p.y+3.*p.x-clock*1.22)+.028*(stroke.g-.5);
    float r=rim+wave;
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
  } else if(band.x>2.5) {
    // Damp close to the water, with the lines the falling level left.
    float rim=band.y/sqrt(1.-drop),line=abs(fract(band.y*7.)-.5);
    c*=(.62+.38*smoothstep(1.,1.5,rim))*(1.-.16*smoothstep(.09,.0,line))*(1.+.4*(stroke.g-.5));
  }
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ke=class{positions=[];normals=[];colors=[];pose=new v;at(e,t,n,r,i=1){this.pose.makeRotationY(r).scale(new D(i,i,i)).setPosition(e,t,n)}part(e,t,n,r,i,a=0){let o=this.pose.clone().multiply(new v().makeRotationZ(a).setPosition(t,n,r));e.applyMatrix4(o);let{index:s,attributes:{position:c,normal:l}}=e,d=s?.array,f=c.array,p=l.array,{r:m,g:h,b:g}=new u(i);for(let e=0;e<(d?.length??c.count);e++){let t=3*(d?d[e]:e),n=.91+.09*p[t+1];this.positions.push(f[t],f[t+1],f[t+2]),this.normals.push(p[t],p[t+1],p[t+2]),this.colors.push(n*m,n*h,n*g)}e.dispose()}cake(e,t,n,r,i,a,o,s,c=0){this.part(new re(r,i,a,2,o),e,t,n,s,c)}fruit(e,t,n,r,i,a,o,s=0){this.part(new C(1,9,6).scale(r,i,a),e,t,n,o,s)}finish(e){let t=new y;for(let[e,n]of[[`position`,this.positions],[`normal`,this.normals],[`color`,this.colors]])t.setAttribute(e,new o(n,3));let n=new p(t,new x({vertexColors:!0,roughness:.89}));return n.name=e,n.castShadow=n.receiveShadow=!0,n}};function qe(e){let t=new E;t.moveTo(-8.68,0),t.lineTo(8.68,0),t.lineTo(8.46,8.94),t.lineTo(-8.46,8.94),t.closePath();let n=1.81,r=5.56;for(let e of[-5.47,0,5.47]){let i=new s;i.moveTo(e-n,2.88),i.lineTo(e-n,r),i.absarc(e,r,n,Math.PI,0,!0),i.lineTo(e+n,2.88),i.closePath(),t.holes.push(i)}e.part(new c(t,{depth:1.75,curveSegments:11,bevelSegments:3,bevelSize:.146,bevelThickness:.14}),0,0,-.875,0xffac65),e.cake(0,1.3,0,17.92,2.85,2.36,.27,0xd97540),e.cake(0,2.61,0,17.89,.52,2.42,.18,0xffc778);for(let t of[-5.47,0,5.47]){let i=new E;i.moveTo(-2.39,2.86),i.lineTo(-2.39,r),i.absarc(0,r,2.39,Math.PI,0,!0),i.lineTo(2.39,2.86),i.lineTo(n,2.86),i.lineTo(n,r),i.absarc(0,r,n,0,Math.PI,!1),i.lineTo(-1.81,2.86),i.closePath(),e.part(new c(i,{depth:.12,curveSegments:9,bevelSegments:2,bevelSize:.055,bevelThickness:.07}),t,0,.98,0xffdd9b),e.cake(t,7.77,1.19,.88,.86,.37,.11,0xf88642)}for(let t of[-8.11,-2.735,2.735,8.11])e.cake(t,5.49,1.15,1.42,.4,.42,.13,0xffca79),e.cake(t,3.21,1.14,1.6,.65,.51,.12,0xffb56b);e.cake(0,8.57,0,17.5,.4,2.38,.13,0xe4753c),e.cake(0,8.92,0,17.8,.38,2.52,.12,0xffd989),e.cake(0,9.28,0,17.96,.58,2.68,.22,8830759),e.cake(0,9.54,0,17.89,.39,2.64,.18,0xbce638)}function Je(e){e.cake(0,-.62,0,8.57,2.1,2.88,.75,0xcc6c45),e.cake(0,.64,0,8.48,1.67,2.76,.71,0xf19658),e.cake(0,1.43,0,8.29,.49,2.43,.22,0xffc282);let t=(t,n,r,i)=>{let a=new E;a.absarc(0,0,n,-.06,2.78,!1),a.absarc(0,0,t,2.78,-.06,!0),a.closePath(),e.part(new c(a,{depth:i*2,bevelSegments:2,bevelSize:.082,bevelThickness:.07,curveSegments:15}),0,1.58,-i,r)};t(2.25,3.35,0xf89543,.74),t(2.71,3.05,0xffcb72,.8),t(3.35,3.77,9819957,.91),e.cake(3.01,1.87,0,1.89,.8,1.95,.28,0xffc37b)}function Ye(e,t){if(e.fruit(0,.01,0,1.18,.24,.71,7843377),e.fruit(-.42,.37,-.08,.32,.68,.26,7713572,.78),e.fruit(.02,.53,-.19,.28,.7,.25,0x9aca25,.22),e.fruit(.41,.44,-.06,.31,.64,.26,6728993,-.74),t){for(let t=0;t<5;t++){let n=t*Math.PI*.4;e.fruit(.25*Math.sin(n)-.11,.48+.19*Math.cos(n),.33+.13*Math.cos(n),.171,.162,.148,0xfffaeb)}e.fruit(-.11,.521,.401,.159,.156,.154,0xffb324)}}function Xe(e,t,n){n&&e.cake(0,-.91,0,1.99,2.1,1.88,.72,0xe58747),e.fruit(0,.03,0,1.13,.37,1.03,9484587),e.part(new m(.161,.294,1.68,9),0,.87,0,9916458,-.06),e.cake(0,1.86,0,2.03,1.55,1.88,.69,5414434,-.064),e.cake(-.21,2.55,-.03,1.62,1.31,1.47,.61,8244004,.09),e.fruit(.64,2.22,.36,.53,.49,.59,6929699),e.fruit(-.21,3.19,.03,.33,.13,.16,0xb1de31,.51),t&&(e.fruit(-.36,2.26,.76,.211,.216,.214,0xffb32d),e.fruit(.32,1.93,.89,.158,.171,.16,0xffd650))}function Ze(e){let t=(t,n,r,i)=>{let a=new E,o=2.48;a.moveTo(-n,0),a.lineTo(-n,o),a.absarc(0,o,n,Math.PI,0,!0),a.lineTo(n,0),a.lineTo(t,0),a.lineTo(t,o),a.absarc(0,o,t,0,Math.PI,!1),a.lineTo(-t,0),a.closePath(),e.part(new c(a,{depth:r,bevelSegments:2,bevelSize:.082,bevelThickness:.085,curveSegments:18}),0,0,-r*.5,i)};t(4.49,6.51,2.1,0xf2914f),t(4.46,5.08,2.32,0xffdb94),t(5.89,6.32,2.22,0xffb76b);for(let t of[-1,1]){let n=5.58*t;e.cake(n,.37,0,2.56,1.08,2.69,.29,0xd97540),e.cake(n,1,0,2.44,.47,2.61,.14,0xffb769),e.cake(n,2.43,0,2.43,.44,2.67,.17,0xffcf86)}let n=new E;n.absarc(0,0,6.91,.73,2.48,!1),n.absarc(0,0,6.48,2.48,.73,!0),n.closePath(),e.part(new c(n,{depth:2.26,curveSegments:18,bevelSegments:3,bevelSize:.18,bevelThickness:.18}),0,2.48,-1.13,0xace12e),e.cake(0,7.63,0,1.34,1.46,2.82,.25,0xffae51);for(let t of[-1,1])e.cake(0,7.68,1.426*t,.61,.61,.154,.09,0xffedb5,Math.PI*.25)}function Qe(e){e.cake(0,.12,0,2.65,.88,2.56,.28,0xd97540),e.cake(0,.6,0,2.48,.47,2.42,.16,0xffbc68),e.cake(0,1.5,0,2.05,1.87,2.03,.22,0xf08a48);for(let t of[-1,1])e.cake(0,1.51,t,.46,1.41,.2,.08,0xffac65),e.cake(t,1.51,0,.2,1.41,.46,.08,0xffac65);e.cake(0,2.36,0,2.36,.41,2.32,.14,0xdf7039),e.cake(0,2.74,0,2.64,.52,2.63,.18,0xffd989)}function $e(e){e.cake(0,.29,0,8.29,1.52,2.03,.31,0xcb6840),e.cake(0,1.17,0,8.14,.42,1.84,.16,0xffb96d),e.cake(0,1.84,0,8.02,1.13,1.65,.25,0xf88d4c);for(let t of[-3.24,0,3.24])e.cake(t,1.29,0,.78,2.45,2.11,.22,0xe57941),e.cake(t,2.25,0,1.03,.46,2.32,.13,0xffac65);e.cake(0,2.68,0,8.28,.58,2.28,.19,0xffd989)}function et(e){e.cake(0,.03,0,3.17,.73,3.03,.3,0xe57d41),e.cake(0,.38,0,3.24,.39,3.14,.17,0xffbf78),e.cake(0,.56,0,3.44,.46,3.29,.21,7911458),e.cake(0,.79,0,3.39,.51,3.24,.25,0xbce638)}function tt(e){for(let[t,n,r,i,a,o,s,c]of[[-.45,.21,-.16,2.24,2.26,1.86,.24,0xd47e53],[.76,.02,.29,1.69,1.63,1.83,-.23,0xee9a60],[-1.21,.06,.65,1.21,.94,1.06,-.31,0xffc478],[1.71,-.02,-.43,.83,1.09,.86,.27,0xd37f4b]])e.cake(t,n,r,i,a,o,Math.min(i,a,o)*.38,c,s)}function nt(e){let t=(t,n,r,i,a)=>e.part(new m(r,n,i,20),0,t,0,a);t(-.06,.53,.86,.67,1473923),t(.42,.85,.66,.33,0xff5e31),t(.71,.66,.57,.27,0xfff0cc),t(.98,.57,.44,.28,0xed431f),e.part(new a(.87,.098,7,24).rotateX(Math.PI/2),0,.26,0,0xffe6a3);for(let t of[-.32,.32])e.cake(t,1.56,0,.12,.98,.15,.06,1466738);e.cake(0,2,0,.84,.18,.27,.08,1466738),t(1.69,.24,.13,.39,0xffbc26),e.fruit(0,1.46,0,.1,.11,.1,0xfa7a1f),e.part(new a(.156,.052,6,16),0,2.21,0,0xffcf4d)}function rt(e){return e.kind===`tree`?Number(e.scale>1)+2*Number(e.at[0]>48):e.kind===`bush`?Number(e.scale>.7):0}function it(e,t){switch(t.kind){case`aqueduct`:return qe(e);case`crescent`:return Je(e);case`tree`:return Xe(e,!!(rt(t)&1),!!(rt(t)&2));case`bush`:return Ye(e,!!rt(t));case`arch`:return Ze(e);case`column`:return Qe(e);case`seawall`:return $e(e);case`turf`:return et(e);case`rock`:return tt(e);case`buoy`:return nt(e);default:throw Error(`Unknown Tidecut kit piece.`)}}var W;function at(){if(W)return W;let e=ue/2,t=j(`brush`,()=>le(pe().image.data));return W=new h(t,e,e,n),W.name=`Whistlepine dry brush`,W.wrapS=W.wrapT=f,W.magFilter=l,W.minFilter=i,W.anisotropy=4,W.generateMipmaps=!0,W.needsUpdate=!0,W}var G=Math.PI*2,ot={0xdd806e:0xd9c4a4,0xe68c72:0xead6b9,0xe1786a:0xe9ceac,0xcb6c68:0xc9bca6,0xe28b7a:0xe6d5bd,0xe58a70:0xe8cda9,0xf59a75:0xfff6df,0xe29260:0xf5c996,0xcb7162:0xb8a789,0xe59a6b:0xe7be96,8934241:8747636,0xab625e:0xb39c89,0xd58464:0xead6be,0xcc6c5a:0xd8bc9c,0xf5ab77:0xf7e5cd,7691361:7498087,9532537:0x9d958b,0xbb9483:0xc3b9ab,0xf1c5a1:0xf2e5d1,0xe7bf99:0xebdfcc,0xc1bd2a:7850043,0xf5ce34:0xb7e44c,0xe7b82a:9818950,0x9db520:7058986,0xcacb22:9359407,8691228:5939503,0xffce33:0xb2ef42,0xc9d034:8508728,4215586:1985579,7967014:4425e3,9940257:6600502,0xb0c527:8769840,9808674:5747762,0xa9bb23:7390517,0xcadc39:9886771,8953113:5282353,5071138:2711590,9872678:6073145,9215777:5678648,0xcad536:9492292,0xadc52b:7916853,9218604:5810993,6984488:3247674,7247403:3969329,7444014:5805368,7571992:3306798,0x9bae24:6005044,3432277:1068601,3569754:1665094,4491080:2652727,6396982:4230450,9416745:6337064,0xb9c737:8768043,0xdacb41:0x9cdb39,0xdbce45:0xa4db39,0xa9bf35:7912493,6788667:3443002,0xbcbe35:9488690,8363823:4757288,0xffbe24:0xffe6de,0xfffadc:0xfffcef},st={clock:{value:0},sway:{value:1},glow:{value:.5}},ct=oe+`
  leafDry*=max(step(2.5,finishType),.88*step(.5,finishType)*step(finishType,1.5));
  if(finishType>3.5){
    transformed*=1.-vec3(.05,.13,.05)*leafDry;
    vec3 downwind=normalize(transpose(mat3(leafPlace))*vec3(leafWind.x,0.,leafWind.y)+1e-6);
    float phase=dot(leafPlace[3].xz,vec2(.37,.21));
    float sway=leafSwayAmount*(.6+.4*sin(.9*leafClock+.5*phase))
      *(.012+.01*sin(1.7*leafClock+phase)+.005*sin(3.1*leafClock+1.7*phase+2.*position.x));
    transformed.xz+=downwind.xz*max(0.,position.y)*sway;
  }
`,lt=t.lights_physical_pars_fragment.replace(`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );`,`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F )
    + leafGlow * step( 2.5, mediumID ) * ( .35 * max( 0., -dot( geometryNormal, directLight.direction ) )
    + .6 * pow( max( 0., dot( -geometryViewDir, directLight.direction ) ), 4. ) ) * directLight.color * diffuseBRDF;`),ut=class extends x{onBeforeCompile(e){if(Object.assign(e.uniforms,{leafWind:{value:me},leafClock:st.clock,leafSwayAmount:st.sway,leafGlow:st.glow,leafGround:M.map,leafLand:M.place}),!lt.includes(`leafGlow`))throw Error(`Leaves: unexpected direct light chunk`);e.vertexShader=N+`attribute float finishType; varying float mediumID;
uniform vec2 leafWind; uniform float leafClock, leafSwayAmount;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
mediumID=finishType-4.*step(3.5,finishType);
`+ct),e.fragmentShader=`varying float mediumID, leafDry;
uniform float leafGlow;
`+e.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,lt).replace(`#include <map_fragment>`,`
      vec3 wear=texture2D(map,vMapUv).rgb;
      float flake=max(.23,.76+.34*(wear.r-.75)+1.15*(wear.g-.51)+.33*(wear.b-.5));
      // 0 bark, 1 stone, 2 enamel, 3 leaves (bark and leaves share a finish).
      float enamel=step(1.5,mediumID)*step(mediumID,2.5);
      float satin=enamel;
      float organic=mix(wear.r,flake,step(.5,mediumID)*step(mediumID,2.5));
      diffuseColor.rgb *= mix(organic,.76,satin);
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.33,satin);
    `+se)}},dt=class{jade;constructor(e=!1){this.jade=e}grain=`leaves`;sway=!1;tag;tags=[];medium=[];uv=[];positions=[];colors=[];indices=[];palette=new Map;seed=742;rand(){return this.seed=Math.imul(this.seed,1664525)+0x3c6ef35f>>>0,this.seed/4294967296}vertex(e,t,n,r,i=1){let a=this.palette.get(r);a||this.palette.set(r,a=new u(this.jade?ot[r]??r:r));let o=this.grain===`satin`?2:this.grain===`stone`?1:this.grain===`leaves`?3:0;return this.medium.push(o+(this.sway&&(o===0||o===3)?4:0)),this.grain===`leaves`?this.uv.push(.53*e+.12*t,.57*n-.34*t+.1*e):this.grain===`wood`?this.uv.push(2.1*e+.99*n,.27*t+.06*e):this.uv.push(.148*e+.104*n,.193*t+.143*n-.019*e),i*=1.33,this.colors.push(a.r*i,a.g*i,a.b*i),this.positions.push(e,t,n),this.tag&&this.tags.push(...this.tag),this.positions.length/3-1}at(e){return this.positions.slice(3*e,3*e+3)}face(e,t,n){this.indices.push(e,t,n)}band(e,t){for(let n=0;n<e.length;n++){let r=(n+1)%e.length;this.face(e[n],t[n],e[r]),this.face(e[r],t[n],t[r])}}cap(e,t,n=!1){for(let r=0;r<e.length;++r){let i=e[r],a=e[(r+1)%e.length];this.face(t,n?a:i,n?i:a)}}finish(e){let t=new y;t.setAttribute(`position`,new o(this.positions,3)),t.setAttribute(`color`,new o(this.colors,3)),t.setAttribute(`uv`,new o(this.uv,2)),t.setAttribute(`finishType`,new d(this.medium,1)),t.setIndex(this.indices),t.computeVertexNormals(),t.computeBoundingBox(),t.computeBoundingSphere();let n=new p(t,new ut({vertexColors:!0,map:at(),roughness:.92}));return n.name=e,n.receiveShadow=n.castShadow=!0,n}};function K(e,t,n,r=!0,i){let a=e.grain;r&&(e.grain=`wood`);let o=t.map(([e,t,n])=>new D(e,t,n)),s=new D(0,0,1),c=r?8864553:7444014,l=[],u=[],d=[];for(let a=0;a<o.length;++a){let f=o[Math.min(a+1,o.length-1)].clone().sub(o[Math.max(a-1,0)]).normalize();Math.abs(s.dot(f))>.96&&s.set(1,0,0);let p=f.clone().cross(s).normalize();s.crossVectors(p,f);let m=()=>Array.from({length:n},(i,l)=>{let u=G*l/n+a*.145,d=t[a][3]*(1+.082*Math.cos(l*2.7+a*.26)),f=o[a].clone().addScaledVector(p,Math.cos(u)*d).addScaledVector(s,Math.sin(u)*d),m=r?[7682607,0xb36a44,5383715,0xc17a45,7684403][l%5]:c;return e.vertex(f.x,f.y,f.z,m,a===0?.73:r?1.18:1)}),h=m();a?e.band(l,h):e.cap(h,e.vertex(...o[a].toArray(),c)),a===o.length-1&&e.cap(h,e.vertex(...o[a].toArray(),c),!0),a===i?.knot&&(u=h,e.tag=i.tag,d=h=m()),l=h}return e.grain=a,[u,d]}function q(e,t,n,r,i){let[a,o,s]=t,[c,l,u]=n,[d,f,p]=r,m=new D(a*.41+c*.59,o*.41+l*.59,s*.41+u*.59),h=new D(...r).cross(new D(c-a,l-o,u-s)).normalize().multiplyScalar(Math.hypot(d,f,p)*.46);h.y<0&&h.negate();let g=e.vertex(a,o,s,i,.61),_=e.vertex(m.x+d,m.y+f,m.z+p,i,1.02),v=e.vertex(c,l,u,i,1.15),y=e.vertex(m.x-d,m.y-f,m.z-p,i),b=e.vertex(m.x+h.x,m.y+h.y,m.z+h.z,i,1.07),x=p*(c-a)-d*(u-s)>=0;e.cap(x?[g,_,v,y]:[g,y,v,_],b);let S=e.vertex(a,o,s,i,.6),C=e.vertex(m.x+d,m.y+f,m.z+p,i,.86),w=e.vertex(c,l,u,i),T=e.vertex(m.x-d,m.y-f,m.z-p,i,.92);e.face(S,x?w:C,x?C:w),e.face(w,x?S:T,x?T:S)}var ft=[0xdd806e,0xe68c72,0xe1786a,0xcb6c68,0xe28b7a,0xe58a70];function J(e,t,n,r){let i=e.grain;i!==`satin`&&(e.grain=`stone`);let a=r??ft[Math.floor(e.rand()*ft.length)],o=t.reduce((e,t)=>e+t[0],0)/t.length,s=t.reduce((e,t)=>e+t[1],0)/t.length,c=n+e.rand()*.052,l=[];for(let[n,[r,i]]of t.entries()){let a=.041+e.rand()*.071;for(let e of[-1,1]){let[o,s]=t[(n+t.length+e)%t.length],c=Math.min(.18,a/Math.hypot(o-r,s-i));l.push([r+(o-r)*c,i+(s-i)*c])}}let u=[];for(let[t,[n,r,i]]of[[-c,.072,.97],[-c+.087,0,.79],[c-.095,0,.79],[c,.082,1.09]].entries()){let d=l.map(([t,c])=>{let l=(c-s)*.26-.09*(t-o),u=l>.11&&r?0xf59a75:a;return e.vertex(t+(o-t)*r,c+(s-c)*r,n,u,i*(1.1+l+e.rand()*.068))});t===0?e.cap(d,e.vertex(o,s,-c,a,.92),!0):e.band(d,u),u=d}e.cap(u,e.vertex(o,s,c+.008,a,.97)),e.grain=i}function Y(e,t,n,r,i,a){J(e,[[t,n],[t+r,n],[t+r,n+i],[t,n+i]],a)}function pt(e,t,n,r,i,a){let o=(e,r)=>[t+Math.cos(e)*r,n+Math.sin(e)*r];for(let t=0;t<a;++t){let n=t*Math.PI/a,s=(t+1)*Math.PI/a,c=t===(a-1)/2,l=c?r-.085:r,u=c?i+.12:i;J(e,[o(n,l),o(n,u),o(s,u),o(s,l)],c?1.26:1.13,c?0xe29260:void 0)}}function mt(e,t,n,r,i,a,o){let s=.29+.42*e.rand()+.17*a,c=.15+.36*e.rand(),l=.056+.07*e.rand(),u=.83+.32*e.rand(),d=o?[0xc1bd2a,0xf5ce34,0xe7b82a]:[0x9db520,0xcacb22,8691228],f=[[t-.23,n-.055,r*.64,l*.56],[t-.08,n+.03+.11*e.rand(),r*(.81+.14*e.rand()),l],[t+.34*c,n-.072,r+.1,l*.74]],p=0,m=0;for(let[t,[n,r,a,o]]of f.entries()){let s=e.vertex(n-i*o,r-.023,i*a,d[t],u*.92),c=e.vertex(n+i*o,r,i*a,d[t],u);t&&(e.face(p,s,m),e.face(s,c,m)),p=s,m=c}let h=e.vertex(t+c,n-s,i*(r+.18+.23*e.rand()),o?0xffce33:0xc9d034,u);e.face(p,h,m)}function ht(e,t,n,r){e.grain=`leaves`;let i=[];for(let a=0;a<=n;++a){let o=a/n,[s,c]=t(o),l=.095*Math.sin(16*o)+.068*Math.sin(31*o)+.025*Math.cos(95*o),u=c+.45+l,d=r+.044*Math.sin(44*o),f=[e.vertex(s,c-.19,-d*.84,4215586),e.vertex(s,c+.075,-d,7967014),e.vertex(s,u-.14,-d,9940257),e.vertex(s,u+.03,-d*.8,0xb0c527),e.vertex(s,u+.096,0,9808674),e.vertex(s,u,d*.74,0xa9bb23),e.vertex(s,u-.11,d,0xcadc39),e.vertex(s,c+.024,d,8953113),e.vertex(s,c-.19,d*.84,5071138)];a?e.band(f,i):e.cap(f,e.vertex(s,c+.15,0,9872678),!0),a===n&&e.cap(f,e.vertex(s,c+.15,0,9215777)),i=f;for(let t of[-1,1]){let n=Math.sin(23*o+t),r=Math.cos(27*o-8*t)>.66&&n>-.33;if(mt(e,s,u,d,t,n,r),n>-.79&&mt(e,s+.114,u+.04,d+.06,t,n,r),n>.44&&mt(e,s-.096,u+.019,d+.13,t,n,r),e.rand()>.65){let n=(.18+.65*e.rand())*t;q(e,[s-.27,u-.035,n],[s+.52+e.rand()*.23,u+.044+.15*e.rand(),n+.18*t],[-.041,.083,t*.17],e.rand()>.5?0xcad536:0xadc52b)}}}}function gt(e,t,n,r,i){let a=Math.sign(r);for(let[o,s]of[[-.73,1.18],[.16,1.89],[.72,.96]]){let c=e=>[t+o*i*Math.sin(1.48*e),n-s*i*e**1.48,r+a*i*(.32*Math.sin(2.42*e)+.07*e)];K(e,[[...c(0),.043*i],[...c(.4),.036*i],[...c(.88),.018*i]],4,!1);for(let t=0;t<7;++t){let n=t/8,[r,s,l]=c(n),u=(.3-.16*n)*i;for(let n of[-1,1])q(e,[r,s,l],[r+n*u+o*.13*i,s-1.42*u,l+a*.075],[.085*i,n*.053*i,.056],t%3==0?9218604:6984488)}}}function _t(e){let t=5.56,n=4.22,r=2.61;for(let n of[-1.5,-.5,.5,1.5]){let r=n*t;for(let[t,n,i,a]of[[-.12,.78,2.1,1.23],[.66,.94,1.84,1.11],[1.6,.91,1.78,1.08],[2.51,.94,1.8,1.07],[3.45,.7699999999999996,1.94,1.15]])Y(e,r-i/2,t,i,n,a)}for(let i of[-5.56,0,t])pt(e,i,n,1.89,r,9);for(let[i,a]of[[-1/0,-5.56],[-5.56,0],[0,t],[t,1/0]]){let t=n,o=Math.max(i+r,-9.24),s=Math.min(a-r,9.24);for(let c=1;c<=4;++c){let l=c*Math.PI/9,u=n+r*Math.sin(l),d=Math.max(-9.24,i+r*Math.cos(l)),f=Math.min(9.24,a-r*Math.cos(l));if(c<3)J(e,[[o,t],[s,t],[f,u],[d,u]],1.03);else{let n=(o+s)*.5+(c===3?.24:-.34);J(e,[[o,t],[n,t],[n,u],[d,u]],.99),J(e,[[n,t],[s,t],[f,u],[n,u]],1.015)}t=u,o=d,s=f}}for(let t=0;t<7;++t)Y(e,-9.24+2.64*t,n+r*Math.sin(4*Math.PI/9),2.64,.42,1.04);for(let t=0;t<9;++t)Y(e,-9.27+2.06*t,7.21,2.06,.81,1.11);for(let t=0;t<7;++t)Y(e,-9.45+2.7*t,8.02,2.7,.54,1.25);ht(e,e=>[-9.46+e*18.92,8.5+.17*Math.sin(8*e)],84,1.46);for(let t of[-9.1,-3.06,2.52,8.52])for(let n=0;n<5;++n){let r=(n-2)*.11;q(e,[t+r,.73,1.18],[t+.39*r+.11,.8099999999999999+.18*e.rand(),1.42+.2*e.rand()],[.1,.05,-.015],n%2?0xa9bb23:7247403)}for(let[t,n]of[[-8.99,1.39],[-8.26,.94],[-6.84,.49],[-1.28,.49],[7.38,.63],[8.65,1.61],[9.24,.92]])gt(e,t,8.71,1.42,n);gt(e,-8.59,8.72,-1.45,1.32),gt(e,7.88,8.76,-1.4,1.17)}function vt(e){for(let t of[-1,1]){let n=t*5.49;Y(e,n-1.24,-.12,2.48,.89,1.27),Y(e,n-.99,.77,1.98,.93,1.13),Y(e,n-1.09,1.7,2.18,.78,1.18)}pt(e,0,2.48,4.49,6.48,15);let t=e=>[6.39*Math.sin(2*e-1.06),2.48+6.39*Math.cos(2*e-1.06)];ht(e,t,52,1.29);for(let[n,r]of[[.13,.91],[.24,.63],[.85,1.15]]){let[i,a]=t(n);gt(e,i,a+.21,1.3,r)}}function X(e,t,n,r,i,a,o,s,c){e.grain=`leaves`,e.jade&&(a*=1.24,i*=.94,o*=1.05,c*=.61);let l=e.rand()*G,u=[[-.79,.65,3432277],[-.42,.94,3569754],[-.04,1,4491080],[.37,.94,6396982],[.7,.73,9416745],[.92,.41,0xb9c737],[.99,.2,0xdacb41]],d=[];for(let[f,[p,m,h]]of u.entries()){let u=[];for(let d=0;d<24;d++){let g=d*G/24,_=g+l+p*.065,v=.086*Math.cos(5*_)+.048*Math.sin(9*_)+.011*Math.sin(13*_),y=Math.sin(11*_+1.36*Math.sin(3*g)+.18*f),b=m*(1+v+.064*Math.sin(3*g-l)),x=Math.cos(g)*b,S=Math.sin(g)*b,C=p+m*(1.15*v+.101*Math.sin(2*g+l)+.13*y),w=(.99+m*(v*1.91+.2*y-.095*x))*s;u.push(e.vertex(t+i*(x+.19*p),n+a*C+c*x,r+o*S,h,w))}f?e.band(d,u):e.cap(u,e.vertex(t-.1*i,n-a,r,2310950)),d=u}e.cap(d,e.vertex(t+.2*i,n+a,r,0xdbce45,s),!0);let f=e.jade?6:10;for(let u=0;u<f;u++){let d=l+u*G/f,p=Math.cos(d),m=Math.sin(d),h=(e.jade?.985:1.04)+.095*Math.sin(5*d+l);for(let l of[-1,1]){let u=d+l*.072,f=Math.cos(u)*h,g=Math.sin(u)*h,_=.22+.14*Math.cos(u*7);q(e,[t+(.58*f+.11)*i,n+.45*a+c*p,r+.56*o*g],[t+(f+.08)*i,n+_*a+c*p,r+o*g],[-.095*i*m,.103*a,.095*o*p],l===-1?s>.97?0xa9bf35:6788667:s>.97?0xbcbe35:8363823)}}e.grain=`leaves`}function Z(e,t,n,r,i,a){let o=e.grain;e.grain=`stone`;let s=e.rand()*G,c=[];for(let t=0;t<7;t++){let n=s+G*(t+.23*e.rand())/7,i=.84+e.rand()*.27;c.push([r*i*Math.cos(n),.68+.19*e.rand()+.12*Math.cos(n),a*i*Math.sin(n)])}let l=.84+e.rand()*.32,u=e.vertex(t-.13*r,i,n+.14*a,0xe7bf99,l);for(let o=0;o<7;++o){let s=.79+.34*e.rand(),[d,f]=[c[o],c[(o+1)%7]].map(([o,c,u])=>[e.vertex(t+o*.88,-i*.23,n+u*.88,7691361,l),e.vertex(t+o,i*c*.58,n+u,9532537,s*l),e.vertex(t+o*.79-.12*r,i*c,n+u*.79+.06*a,0xbb9483,s*l),e.vertex(t+o*.69-.12*r,i*(c+.07),n+u*.69+.06*a,0xf1c5a1,l)]);for(let t=0;t<3;++t)e.face(d[t],d[t+1],f[t]),e.face(f[t],d[t+1],f[t+1]);e.face(u,f[3],d[3])}e.grain=o}function Q(e,t,n,r,i){let a=r*(1+.45*e.rand()),o=r*.35;K(e,[[t-.1,0,n,.023],[t,a,n,.018]],4,!1);for(let r=0;r<5;++r){let s=r*G/5+.33,c=Math.sin(s)*o,l=Math.cos(s)*o;q(e,[t,a,n],[t+c,a+l*.82,n-l*.57+.12*o],[.41*l,-.31*c,.22*c],i?0xffbe24:0xfffadc)}let s=e.vertex(t,a+o*.24,n+o*.32,0xffdb40),c=[];for(let r=0;r<6;++r){let i=r*G/6;c.push(e.vertex(t+.33*o*Math.cos(i),a+.23*o*Math.sin(i),n-.23*o*Math.sin(i),0xf98a0a))}e.cap(c,s)}function $(e,t,n,r){for(let i=0;i<7;++i){let a=i*G/7,o=Math.cos(a),s=Math.sin(a),c=r*(.68+.46*e.rand());q(e,[t,0,n],[t+o*c*.62,c*(.63+.32*Math.sin(i*3.94)),n+s*c*.68],[-s*c*.14,c*.03,o*c*.14],i%2==0?7571992:0x9bae24)}}function yt(e,t){for(let[n,r,i]of[[-.43,.12,.87],[.22,.04,.69],[.64,-.25,.84]])$(e,n,r,i),Q(e,n,r,i*1.02,t),Q(e,n+.25,r+.15,i*.68,!t);Z(e,.12,.39,.39,.31,.32),Z(e,-.65,-.26,.59,.56,.45)}function bt(e){Z(e,-.48,-.22,1.31,1.38,1.05),Z(e,.88,.37,1.01,.92,.78),Z(e,-1.34,.66,.54,.48,.56),Z(e,.04,.78,.42,.49,.4),$(e,-.58,.85,.7),$(e,1.37,-.43,.68),Q(e,-.68,1.06,.72,!0),Q(e,-.44,1,.48,!1)}function xt(e,t){let n=t?1:-.8;for(let t of[-2.7,-.85,.75,2.4]){let n=Math.cos(t),r=Math.sin(t);K(e,[[-.09,.46,0,.19],[.32*n,.19,.3*r,.15],[.78*n,.025,.79*r,.059]],6)}K(e,[[0,-.06,0,.43],[-.12*n,.37,0,.34],[-.08*n,.66,.02,.28],[.39*n,1.09,.05,.255],[.52*n,1.28,.01,.215],[.55*n,1.61,0,.18],[.93*n,1.96,-.09,.125],[1.02*n,2.39,-.06,.09]],13),K(e,[[.27*n,1.06,.04,.16],[-.11*n,1.28,0,.124],[-.59*n,1.31,.08,.105],[-.96*n,1.52,.17,.086],[-1.1*n,1.85,.12,.067]],7),K(e,[[.46*n,1.32,0,.135],[.98*n,1.47,.12,.121],[1.38*n,1.37,.14,.088],[1.73*n,1.55,.09,.067],[1.91*n,1.99,.12,.045]],7),K(e,[[.64*n,1.71,0,.105],[.14*n,1.94,-.11,.085],[-.23*n,2.34,-.24,.059]],7),K(e,[[.52*n,1.5,0,.12],[.48*n,1.81,.42,.089],[.4*n,1.87,.65,.065],[.25*n,2.12,.82,.055]],6);for(let[t,r,i,a]of[[-.67,1.351,.04,.39],[1.39,1.43,.15,.4],[.88,1.98,-.1,.37],[-1.01,1.53,.1,.4],[1.72,1.55,.09,.38]])for(let o of[-1,1])K(e,[[t*n,r,i,.072],[(t+a*o)*n,r+.16,i+o*.29,.044],[(t+a*o*1.28)*n,r+.53,i+o*.54,.025]],5);let r=t?.145:-.091;X(e,-.94*n,1.99,.1,1.12,.43,.84,.82,r),X(e,1.77*n,1.94,.11,1.11,.418,.85,.84,r),X(e,.92*n,2.44,-.69,1.09,.52,.8,.93,r),X(e,-.22*n,2.47,-.32,1.24,.49,.86,.98,r),X(e,.37*n,2.36,.7,1.04,.47,.74,.93,r),X(e,.92*n,t?3.08:2.93,.06,t?1.31:1.04,.58,.97,1.17,r),Z(e,-.65,.14,.57,.45,.56),Z(e,.68,.1,.45,.36,.48),Z(e,.38,.55,.31,.3,.32),Z(e,-.31,.65,.25,.23,.26),Z(e,.85,.66,.16,.15,.15),Z(e,-.53,.81,.11,.14,.16),$(e,-.98,.49,.51),$(e,.04,.57,.3),$(e,.73,.6,.36),$(e,.89,.23,.54),Q(e,.98,.46,.47,!0),Q(e,.77,.79,.27,!0),Q(e,1.19,.28,.36,!0),Q(e,-.84,.62,.39,!1)}export{Ie as C,ye as D,Ee as E,Se as O,Le as S,Te as T,G as _,$ as a,it as b,vt as c,ht as d,gt as f,K as g,st as h,xt as i,xe as k,J as l,q as m,yt as n,Z as o,dt as p,bt as r,_t as s,Q as t,Y as u,Ke as v,I as w,Ue as x,rt as y};