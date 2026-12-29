//# allFunctionsCalledOnLoad
import{u as e}from"./big-small-CfzY1TYF.js";import{A as t,Ba as n,Dt as r,Er as i,Lt as a,Qt as o,Tn as s,U as c,fa as l,ir as u,j as d,jr as f,jt as p,mr as m,no as h,or as g,pa as _,qt as v,ro as y,sn as b,ta as x,tr as S,wr as C,z as w}from"./three.core-DYovrwfO.js";import{d as T,n as E,o as D,t as ee}from"./goo-look-BdFvHigt.js";import{t as O}from"./cinder-ember-DLsV-IeF.js";import{C as k,D as te,T as A,i as j,t as M,w as N}from"./camps-DqKLEQB5.js";import{r as P}from"./BufferGeometryUtils-CCmqC0ot.js";import"./cinder-threat-kA9E6ymF.js";import{i as ne,n as F,r as I,t as re}from"./goo-mesh-DiBPyFfv.js";import{r as ie}from"./far-shapes-CzCnHRA4.js";import{o as ae,s as oe}from"./goo-float-Dk9PZMd9.js";import{F as L}from"./painted-lights-X8QqUqf6.js";import{i as se,t as ce}from"./palette-C4cx_Vsy.js";import{n as le}from"./friendly-liquid-BfBWYKQO.js";import{M as ue}from"./coverage-view-DWs4QNxl.js";import{a as de,i as fe,n as pe,o as me,r as R,s as he,t as z}from"./cinder-bars-u5AmoIoa.js";import{n as ge,r as _e,t as ve}from"./snapshot-clock-BbzeheO5.js";import{n as ye}from"./room-CmCkUEw_.js";var be=[.62,2.5,.58];function xe(e){let t=[[-2.03,.04,.04],[-1.98,.68,.44],[-1.82,1.14,.95],[-1.58,1.39,1.39],[-1.32,1.53,1.64],[-1.08,1.57,1.73],[-.89,1.54,1.65],[-.85,1.51,1.62],[-.81,1.54,1.67],[-.55,1.65,1.91],[-.32,1.69,1.97],[-.13,1.69,1.92],[.06,1.64,1.77],[.1,1.62,1.73],[.14,1.64,1.76],[.39,1.64,1.81],[.64,1.57,1.67],[.89,1.41,1.41],[1.15,1.17,1.09],[1.42,.71,.6],[1.54,.03,.04]],n=[],r=[];t.forEach(([e,t,i],a)=>{for(let o=0;o<28;o++){let s=2*Math.PI*o/28,c=Math.cos(s),l=S.smoothstep(t,0,1.54);if(n.push(t*Math.sin(s),.24+(c>0?i:Math.min(.22,i))*c,e+.23*l*c*c),a){let e=(a-1)*28+o,t=(a-1)*28+(o+1)%28;r.push(e,e+28,t,t,e+28,t+28)}}});for(let e=1;e<27;e++){let n=(t.length-1)*28;r.push(0,e,e+1,n,n+e+1,n+e)}let i=new d;i.setAttribute(`position`,new a(n,3)),i.setIndex(r),i.computeVertexNormals(),e(i,0);for(let e of[7,13])for(let t=0;t<28;t++){let n=e*28+t,r=i.attributes.position.getY(n);i.attributes.heat.setX(n,.81*S.smoothstep(r,.75,1.55))}}function Se({ellipsoid:e,sweep:t,attach:n}){xe(n),e([0,.24,-.09],[1.69,.25,1.97],0,void 0,22),e([0,.71,1.26],[1.13,.735,.93],0,void 0,24),e([0,.28,1.98],[.55,.26,.23],0,[-.32,0,0],16);let[r,i,a]=be;for(let o of[-1,1]){let c=[[.55,-1.43],[.68,-1.03],[.64,-.89],[.53,-.65],[.49,-.39],[.51,-.22],[.565,-.1],[.565,-.045],[.536,0],[.48,.021],[.448,.006],[.423,-.026],[.406,-.062],[.39,-.104],[.36,-.23],[.29,-.5],[0,-.57]].map(([e,t])=>new h(e,t));n(new s(c,24),(e,t,n)=>Math.hypot(e,n)>.45?0:t<-.105?-.55:t<-.08?.23:+(t<-.01),[o*r,i,a],[.655,0,0]);let l=o*1.71,u=new _(1,20,10,0,2*Math.PI,0,Math.PI/2);u.scale(.146,.97,.61),n(u,(e,t)=>1.09-.6*t,[l,.08,-.36],[0,0,.16*o]);let d=[];for(let e=0;e<=12;e++){let t=e*Math.PI/12;d.push([l-.15*o*Math.sin(t),.08+.98*Math.sin(t),-.36+.64*Math.cos(t)])}t(d,.124,0,18),e([1.29*o,.64,.83],[.69,.62,.94],0,[.34,0,0],18),e([1.37*o,.45,1.38],[.66,.47,.68],0,void 0,16);for(let t of[-1,0,1]){let n=t===0;e([o*(1.36+.36*t),.3,n?1.93:1.81],[.266,n?.31:.3,.35],0,[.16,.14*o*t,0],12)}e([o*.405,1.017,2.052],[.303,.135,.097],(e,t)=>.87-.91*t,[-.61,.31*o,.31*o],16),e([o*.44,1.139,1.927],[.423,.116,.158],0,[-.45,.405*o,.34*o],16)}}var Ce=[0,1.065,-.295],we=.43,Te=[[.01,.02,.15,.02,.13,0],[.57,.025,.81,.025,-.54,0],[.7,.08,.96,.13,-.7,.018],[.78,.2,1.04,.28,-.85,.034],[.813,.35,1.062,.53,-.98,.052],[.815,.5,1.023,.84,-1.065,.085],[.785,.64,.942,1.12,-1.069,.118],[.728,.753,.82,1.354,-1.022,.158],[.662,.823,.67,1.476,-.948,.18],[.6,.854,.507,1.51,-.882,.19],[.552,.866,.37,1.49,-.814,.19],[.5,.865,.255,1.413,-.756,.18],[.46,.84,.17,1.254,-.733,.143],[.416,.766,.092,1.053,-.705,.088],[.338,.688,.015,.942,-.625,.041],[.235,.635,-.074,.744,-.542,.014],[.11,.601,-.2,.629,-.41,0],[.01,.595,-.29,.595,-.31,0]];function Ee({attach:e,sweep:t,ellipsoid:n}){let r=[],i=[];for(let[e,[t,n,a,o,s,c]]of Te.entries())for(let l=0;l<32;l++){let u=l*Math.PI*2/32,d=Math.sin(u),f=.5-.5*Math.cos(u);if(r.push(t*d,n+(o-n)*f-c*d*d,a+(s-a)*f),e){let t=(e-1)*32+l,n=(e-1)*32+(l+1)%32;i.push(t,n,t+32,n,n+32,t+32)}}let o=(Te.length-1)*32;for(let e=1;e<31;e++)i.push(0,e+1,e,o,o+e,o+e+1);let s=new d;s.setAttribute(`position`,new a(r,3)),s.setIndex(i),s.computeVertexNormals(),e(s,0),t([[0,.547,.94],[0,.632,.93],[0,.752,.815],[0,.819,.666],[0,.853,.507],[0,.865,.37],[0,.858,.258],[0,.796,.194]],.033,(e,t)=>.23+.68*S.smoothstep(t,.558,.823),16);for(let t of[-1,1]){let r=new _(1,14,7,0,Math.PI*2,Math.PI*.49,Math.PI*.51);r.scale(.185,.144,.064),e(r,(e,t)=>.73-1.85*t,[t*.255,.606,.918],[-.695,.385*t,.12*t]),n([t*.258,.63,.919],[.216,.035,.062],0,[-.695,.385*t,.12*t])}}var B=[0,0,0];function De(){let e=[];function r(n,r,i=B,a=B){let o=n.attributes.position,s=new Float32Array(o.count);if(typeof r==`number`)s.fill(r);else for(let e=0;e<o.count;e++)s[e]=r(o.getX(e),o.getY(e),o.getZ(e));n.setAttribute(`heat`,new t(s,1)),n.deleteAttribute(`uv`),n.applyMatrix4(new u().makeRotationFromEuler(new p(...a))),n.translate(...i),e.push(n)}function i(e,t,n=0,i=B,a=12){r(new _(1,a,Math.ceil(a*.68)).scale(...t),n,e,i)}function a(e,t,i=0,a=10){let o=new w(e.map(e=>new y(...e)));r(new n(o,a,t,7,!1),i)}function o(){let t=e.length===1?e[0]:P(e);if(e.length>1)for(let t of e)t.dispose();return t}return{ellipsoid:i,sweep:a,attach:r,finish:o}}function V(e){let t=De();if(e===`plug`)Ee(t);else if(e===`kilnback`)Se(t);else{let{ellipsoid:e,sweep:n}=t;e([0,.615,0],[.59,.58,.578],0,B,22);let r=.46,i=Math.cos(r),a=Math.sin(r),o=(e,t,n)=>[e,.615+i*t+a*n,i*n-a*t];e(o(0,0,.434),[.429,.393,.17],-.45,[-.46,0,.27],18);for(let t of[-1,1])e(o(.139*t,.048*t,.59),[.059,.119,.043],(e,t)=>.98-.135*t/.119,[-.46,.16*t,.37]);n([[.054,1.12,.012],[.071,1.231,0],[.129,1.345,-.044],[.201,1.414,-.078]],.044,(e,t)=>S.smoothstep(t,1.21,1.404)*.78,9),e([.22,1.432,-.084],[.087,.151,.091],(e,t)=>.84+1.56*t,[-.22,0,-.69],14)}return t.finish()}function Oe(){let{ellipsoid:e,finish:t}=De();return e(B,[1,1,1],(e,t)=>1-S.smoothstep(t,-.94,.17),B,14),t()}function ke(){let{ellipsoid:e,finish:t}=De();return e([0,.016,-.025],[.59,.78,.62],0,[-.38,0,0],8),e([0,-.38,.26],[.84,.49,1.04],0,B,10),t()}var Ae=await F(new URL(new URL(`goo-beast-mesh.bin-IEiVCVHh.gz`,import.meta.url).href,``+import.meta.url),{ram:{corners:3138,index:17274,lo:[-1.49546,0,-1.67061],size:[2.99492,2.20055,3.72586],bytes:71505},basher:{corners:7468,index:30168,lo:[-2.25923,0,-1.4034],size:[4.51847,3.54044,2.84373],bytes:158173},furnace:{corners:6001,index:32259,lo:[-1.99751,0,-1.96495],size:[3.98499,5.44061,3.93192],bytes:138678},tide:{corners:5611,index:31881,lo:[-2.32751,0,-2.63693],size:[4.70893,6.65057,5.03315],bytes:130360},scythe:{corners:2752,index:15177,lo:[-1.20675,0,-1.13747],size:[2.40788,3.85564,2.55794],bytes:62562},trampler:{corners:5461,index:30114,lo:[-3.26788,0,-2.28476],size:[6.53576,5.74082,4.80564],bytes:125865},fuse:{corners:2982,index:16761,lo:[-.99051,0,-1.135],size:[1.97955,2.21411,2.45365],bytes:68683},cage:{corners:2731,index:14508,lo:[-1.69372,0,-1.69372],size:[3.38632,1.53588,3.38831],bytes:61789},lantern:{corners:2383,index:14322,lo:[-1.17422,0,-1.31656],size:[2.29691,3.07507,2.47991],bytes:55869},skipper:{corners:1357,index:7710,lo:[-.89524,0,-1.31861],size:[1.7937,1.45959,3.27977],bytes:30926},crest:{corners:2957,index:16515,lo:[-.87858,0,-1.34947],size:[1.98329,4.10061,2.69947],bytes:67424},drinker:{corners:7351,index:28041,lo:[-1.23468,0,-1.74359],size:[2.52515,4.30075,3.54833],bytes:153542},mender:{corners:1751,index:9480,lo:[-1.55599,0,-1.56568],size:[2.96223,1.28,2.91265],bytes:39309},hood:{corners:1432,index:7998,lo:[-1.8953,0,-1.71862],size:[3.79061,2.02049,3.08816],bytes:32477},shieldback:{corners:5704,index:25131,lo:[-2.29859,0,-2.57984],size:[4.56571,1.85657,4.87961],bytes:122775},canopy:{corners:5265,index:30012,lo:[-2.96804,0,-3.24124],size:[5.92105,5.85134,6.11051],bytes:123426},lamp:{corners:572,index:3420,lo:[-.99452,-1,-1],size:[1.98904,2,2],bytes:13144}}),je=[0,2.62,.42],Me=.46,Ne={},Pe=e=>(Ne[e]??=ne(Ae[e])).clone(),Fe=e=>Pe(e),Ie=()=>Pe(`lamp`),Le=Math.PI*2,{sin:Re,cos:ze}=Math,{smoothstep:Be}=S,Ve={pip:{radius:.61,reach:1.7,drops:8,sparks:9},plug:{radius:.76,reach:2.4,drops:12,sparks:15},kilnback:{radius:1.6,reach:5,drops:30,sparks:46},ray:{radius:1.5,reach:4.6,drops:30,sparks:46},...Object.fromEntries(A.map(e=>{let t=.8*N[e],n=k[e].look===`giant`;return[e,{radius:t,reach:3*t,drops:n?30:Math.round(6+8*t),sparks:n?46:Math.round(7+10*t)}]}))},He=66;function Ue(e){let n=e!==`pip`&&e!==`plug`&&e!==`kilnback`,r=n?Fe(e):I(V(e)),i=r.toNonIndexed();n||r.dispose();let a=i.getAttribute(`position`),o=new Float32Array(a.count*4);for(let t=0;t<a.count;t+=3){let r=(a.getX(t)+a.getX(t+1)+a.getX(t+2))/3,i=(a.getZ(t)+a.getZ(t+1)+a.getZ(t+2))/3,s,c,l=0;if(e===`pip`||n){let e=(Math.floor(Math.atan2(r,i)*5/Le)+.5)*Le/5;s=Re(e),c=ze(e)}else if(e===`plug`)s=r<0?-1:1,c=0;else{let e=i<-.73?0:i<-.06?1:i<.78?2:3;s=(r<0?-1:1)*(e===3?.52:.93),c=(e-1.2)*.47,l=.045*e+(r<0?0:.028)}let u=.5+.5*Re(s*11+c*27);for(let e=4*t;e<4*t+12;e+=4)o[e]=s,o[e+1]=c,o[e+2]=u,o[e+3]=l}return i.setAttribute(`split`,new t(o,4)),i}var We=()=>new x({side:2,uniforms:{campInk:{value:new c(M)}},vertexShader:`
    attribute vec4 stuff;
    attribute vec4 split;
    varying vec3 n;
    varying float fire;
    varying float camp;
    varying float slate;
    varying float inside;
    vec3 rotateShard(vec3 v,vec3 axis,float angle){
      float c=cos(angle);
      return v*c+cross(axis,v)*sin(angle)+axis*dot(v,axis)*(1.-c);
    }
    void main(){
      float t=clamp((instanceColor.r-split.w)/.79,0.,1.);
      float size=instanceColor.g;
      vec3 dir=normalize(vec3(split.x,0.,split.y));
      vec3 axis=vec3(dir.z,0.,-dir.x);
      vec3 center=size*(dir*.49+vec3(0.,.82,0.));
      float tumble=(1.7+split.z*2.8)*t;
      float scale=1.-smoothstep(.29,.99,t);
      vec3 p=center+rotateShard(position-center,axis,tumble)*scale;
      camp=step(instanceColor.b,0.); // a camp's guard sends its reach below zero
      p+=dir*abs(instanceColor.b)*t*(.55+.25*split.z);
      p.y+=size*(4.*t*(1.-t)*(1.35+split.z)-.78*t*t);
      n=normalMatrix*mat3(instanceMatrix)*rotateShard(normal,axis,tumble);
      // A stone is cold; a horn, a pool and a ball of amber burn (goo-finish.ts).
      ${re(`stuff`)}
      slate=step(3.5,kind);
      fire=max(heat*(1.-slate),.78*(1.-smoothstep(.0,.24,t)));
      // Torn open it is hottest at its middle, deep red under the skin, and it cools as it flies.
      inside=(1.-.74*smoothstep(.1,1.2,length(position-vec3(0.,.8*size,0.))/size))*(1.-.62*smoothstep(.12,.8,t));
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
    }`,fragmentShader:`
    varying vec3 n;
    varying float fire;
    varying float camp;
    varying float slate;
    varying float inside;
    uniform vec3 campInk;
    ${O}
    void main(){
      vec3 N=normalize(n);
      float edge=pow(1.-abs(N.z),3.);
      // Wet and black as it was alive (goo-finish.ts): a soft cool light with a small hard one in it.
      float lamp=dot(N,vec3(-.54,.67,.51)),glint=smoothstep(.55,.98,lamp);
      vec3 lacquer=vec3(.010,.011,.024)+vec3(.050,.056,.095)*glint+vec3(.34,.33,.40)*smoothstep(.955,.985,lamp)+camp*campInk*.7;
      lacquer=mix(lacquer,vec3(.060,.062,.072)*(.5+glint),slate);
      float seam=gl_FrontFacing?max(smoothstep(.22,.89,fire),edge*.85*(1.-slate)):1.;
      vec3 molten=gooEmber(gl_FrontFacing?clamp(max(fire,.42*edge),0.,1.):inside*(.50+.50*abs(N.z)))*(gl_FrontFacing?1.:.45+.55*abs(N.z));
      gl_FragColor=vec4(mix(lacquer,molten,seam),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),Ge=()=>new x({transparent:!0,depthWrite:!1,vertexShader:`
    varying vec2 d;
    varying vec3 data;
    void main(){
      d=uv*2.-1.;data=instanceColor;
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec2 d;
    varying vec3 data;
    ${O}
    void main(){
      float t=data.r;
      float a=atan(d.y,d.x+.00001);
      float r=length(d);
      float lobes=sin(a*7.+data.g)+.55*sin(a*13.-data.g);
      float rim=r*(1.+.1*lobes);
      float aa=clamp(fwidth(rim),.012,.085);
      float ink=1.-smoothstep(.39,.42+aa,rim);
      float wave=.36+.45*(1.-pow(1.-t,3.));
      float crest=1.-smoothstep(.014,.04+aa,abs(rim-wave));
      float fire=crest*smoothstep(-.8,.07,lobes)+.77*(1.-smoothstep(.04,.51,r));
      float fade=(1.-smoothstep(.21,1.,t));
      if(data.b<.0){
        fire=.58*(1.-smoothstep(.02,.45,rim));
        fade=.8*(1.-t);
      }else if(data.b>1.){
        float echo=abs(rim-(.15+.66*t));
        fire+=smoothstep(.21,.39,t)*(1.-smoothstep(.015,.026+aa,echo));
      }
      vec3 col=mix(vec3(.02,.007,.036),gooEmber(clamp(fire*.95,0.,1.)),clamp(fire*2.4,0.,1.));
      gl_FragColor=vec4(col,fade*max(.84*ink,min(1.,fire)));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),H=new C,U=new c;function W(e,t,n,i,a){let o=new b(n,i,a);return o.name=`Cinder death `+t,o.frustumCulled=!1,o.instanceMatrix.setUsage(r),o.setColorAt(0,U),o.instanceColor.setUsage(r),o.count=0,e.add(o),o}function Ke(e,t,n,r,i,a,o,s,c){e.count>=e.instanceMatrix.count||(H.position.set(t,n,r),H.rotation.set(s,o,0,`YXZ`),H.scale.set(i,a,i),H.updateMatrix(),e.setMatrixAt(e.count,H.matrix),e.setColorAt(e.count++,c))}var qe=e=>{let{shape:t}=j(e.kind);return t===`kilnback`||k[t]?.look===`giant`},Je=class{root=new v;shell=We();pieces={pip:W(this.root,`pip`,Ue(`pip`),this.shell,64),plug:W(this.root,`plug`,Ue(`plug`),this.shell,64),kilnback:W(this.root,`kilnback`,Ue(`kilnback`),this.shell,18),...Object.fromEntries(A.map(e=>[e,W(this.root,e,Ue(e),this.shell,k[e].look===`giant`?6:24)]))};pools=W(this.root,`wake`,new f(2,2),Ge(),He);spray=W(this.root,`spray`,new o(1,1),new m({metalness:.14,roughness:.21}),828);sparks=W(this.root,`embers`,new i(1),new g,1052);batches=[...Object.values(this.pieces),this.pools,this.spray,this.sparks];last;reduced=!1;constructor(e){this.root.name=`Cinder destruction`,this.pools.renderOrder=2,e.add(this.root)}update(e,t){if(e!==this.last||t!==this.reduced){this.last=e,this.reduced=t;for(let e of this.batches)e.count=0;if(e){for(let t of e.impacts)t.event===`death`&&qe(t)&&this.kill(t);for(let t of e.impacts)t.event===`death`&&!qe(t)&&this.kill(t)}for(let e of this.batches)if(e.count)for(let t of[e.instanceMatrix,e.instanceColor])t.clearUpdateRanges(),t.addUpdateRange(0,e.count*t.itemSize),t.needsUpdate=!0}}kill(e){let{x:t,y:n,z:r,phase:i,id:a}=e,{shape:o,big:s,camp:c}=j(e.kind);if(o===`bubble`||o===`serpent`||i>=1||this.pools.count>=He)return;let{drops:l,sparks:u}=Ve[o],d=Ve[o].radius*s,f=Ve[o].reach*s,p=a*2.399963,m=e.yaw??p,h=o===`ray`||qe(e),g=o===`plug`,_=f*(this.reduced?.69:1);if(Ke(this.pools,t,n+.13,r,_,_,m,-Math.PI/2,U.setRGB(i,p%Le,this.reduced?-1:d)),!this.reduced){o!==`ray`&&i<(h?.96:.79)&&Ke(this.pieces[o],t,n,r,s,s,m,0,U.setRGB(i,Ve[o].radius,f/s*(c?-1:1)));for(let e=0;e<l+u;e++){let a=e>=l,o=h&&e%3==0,s=.5+.5*Re(p+31.7*e),c=.5+.5*ze(p*3+12.1*e),u=(i-((o?.29:0)+.087*s))/((o?.69:.88)*(.72+.28*c));if(u<=0||u>=1)continue;let m=p+2.4*e,_=f*(.49+.56*c)*(g?.73:1)*(o?.64:1),v=d*(1.32+s*(g?2.6:1.57))*(o?1.35:1),y=d*.19+_*u,b=.73*d*(1-u)+4*v*u*(1-u),x=Math.atan2(_,4*v*(1-2*u)-.73*d),S=(a?.047:.128)*(h?1.62:1)*(.74+.67*s)*(1-Be(u,.52,1)),C=S*(a?4.7-2.4*u:1.07+1.18*Math.abs(1-2*u));a?U.setRGB(1.52-.9*u,1.03*(1-u)**1.6*(.55+.45*c),.012):U.setRGB(.016+.28*(1-u)**5,.009,.036+.019*s),Ke(a?this.sparks:this.spray,t+Re(m)*y,n+.09+b,r+ze(m)*y,S,C,m,x,U)}}}},Ye={energy:1,water:2,blast:3},Xe=[0,ce.energy.body,ce.water.body,ce.blast.body,...L.slice(1).map(e=>e.body)],Ze=3+le.electro;function Qe(e){if(e.hitLiquid)return 3+e.hitLiquid;let t=se(e.hitSource??``,e.hitMode);return t?Ye[t]:0}var $e=.05,et=.1,tt=.2,nt=class{targets=new Map;now=0;frameTime=-1;end=0;clear(){this.targets.clear(),this.end=this.now=0,this.frameTime=-1}get animating(){return this.now<this.end}step(e,t,n){if((!e||t<this.frameTime)&&this.clear(),e){this.now+=n,this.frameTime=t;for(let n of e){let e=n.hitTime;if(e===void 0||n.hit<=0)continue;let r=this.targets.get(n.id);r||(r={stamp:-1/0,start:-1/0,ink:0,seen:t},this.targets.set(n.id,r)),r.seen=t,e<=r.stamp||(r.stamp=e,this.now-r.start<.19999999000000002||(r.start=this.now,r.ink=Qe(n),this.end=this.now+et))}for(let[e,n]of this.targets)n.seen!==t&&this.now-n.start>=tt&&this.targets.delete(e)}}ink(e){let t=this.targets.get(e);return t&&this.now-t.start<$e?t.ink:0}squash(e){let t=this.targets.get(e);if(!t)return 0;let n=this.now-t.start;return n<et?.1*(1-n/et)**2:0}},rt=Math.PI*2,{sin:G,cos:K,abs:it,min:q,max:J}=Math,{lerp:Y,smoothstep:X}=S,Z=186,at=40,ot={pip:.62,plug:.88,kilnback:2.05,bubble:.7,...N},st=()=>new _e(ve),ct=`#a98bff`,lt=()=>new x({uniforms:{shellInks:{value:Xe.map(e=>new c(e))},hitMix:{value:1},campInk:{value:new c(M)},oursInk:{value:new c(ct)},...T?{...E,low:{value:0}}:{}},vertexShader:`
      attribute vec4 stuff;
      varying vec3 n;
      varying vec3 eye;
      varying vec3 own;
      varying vec3 tint;
      varying vec4 made;
${T?`      uniform float gooFlip[2],low;
      varying float over;
`:``}      void main(){
        mat3 basis=mat3(instanceMatrix);
        vec3 local=normal/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
        n=normalize(mat3(modelMatrix)*(basis*local));
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
${T?`        // In the goo's mirror it stands on its head, about its own feet (goo-mirror.ts).
        over=p.y-(instanceMatrix[3].y+low*length(basis[1]));
        if(gooFlip[0]>.5){p.y-=2.*over;n.y=-n.y;}
`:``}        eye=cameraPosition-p.xyz; own=position; tint=instanceColor; made=stuff;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      varying vec3 n;
      varying vec3 eye;
      varying vec3 own;
      varying vec3 tint;
      varying vec4 made;
      uniform vec3 shellInks[${Xe.length}];
      uniform float hitMix;
      uniform vec3 campInk;
      uniform vec3 oursInk;
      ${oe}${T?ee+`
      uniform float gooFlip[2];
      uniform vec2 gooHome[1];
      varying float over;`:``}
      void main(){
        ${re(`made`)}
        // What is about to burst glows through its skin; what burns already burns hotter.
        if(tint.g>.04){
          float hot=.22+.78*clamp((tint.g-.24)/.86,0.,1.);
          if(kind<.5){kind=1.;heat=hot*smoothstep(.04,.40,tint.g);}else heat=min(1.,max(heat,heat*.5+hot));
        }
        vec3 N=normalize(n), V=normalize(eye);
        vec3 shade=gooFinish(kind,heat,sky,glow,n,V,own);
${T?`        {vec3 at=cameraPosition-eye;at.xz-=gooHome[0];
         shade=mix(gooWarmed(shade,gooFirelight(at,N)+1.2*gooRimlight(at,N,V)),shade,kind>1.5&&kind<5.5?1.:smoothstep(.02,.20,heat));}
`:``}        float edge=pow(1.-clamp(dot(N,V),0.,1.),3.), cold=kind<.5||kind>3.5?1.:1.-smoothstep(.02,.13,heat);
        // A camp's guard adds 2 to its charge: the same body in the camp's colour.
        // A copy that fights for us adds 4: see-through violet light over the body.
        float ours=step(3.5,tint.b), camp=step(1.5,tint.b)-ours, charge=tint.b-2.*camp-4.*ours;
        shade+=camp*cold*campInk*(.10+.50*smoothstep(-.35,.95,N.y)*sky+.3*edge);
        shade=mix(shade,oursInk*(.22+.75*edge+.30*sky*max(0.,N.y)),.86*ours);
        // Warm the rim and what burns, keeping the goo black.
        shade+=vec3(.94,.14,.009)*charge*(.022+.52*edge+.38*heat*(1.-cold));
        // Keep the hot parts and the attack windup legible during the hit.
        if(tint.r>.5){
          vec3 ink=shellInks[int(tint.r+.5)];
          float band=smoothstep(.025,.24,edge);
          shade=mix(shade,ink,band*hitMix);
        }
        gl_FragColor=vec4(shade,1.);
${T?`        vec3 outgoingLight=shade;float vOver=over;`+D(`4.`):``}        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),ut=()=>new x({transparent:!0,depthWrite:!1,uniforms:{cinderViewport:{value:900},cinderAtlas:{value:me()}},vertexShader:`
    varying vec2 d;
    varying vec3 tint;
    ${de}
    void main(){
      d=uv*2.-1.;tint=instanceColor;
      gauge=vec4(0.);
      if(tint.r>3.5){
        gl_Position=projectBar(d,tint.r-4.);
      }else gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec2 d;varying vec3 tint;
    ${z}
    void main(){
      if(tint.r>3.5){
        gl_FragColor=paintBar(d,tint);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        return;
      }
      float r=length(d), w=clamp(fwidth(r),.014,.14);
      float rim=1.-smoothstep(.022,.035+w,abs(r-.84));
      float ink=.0;
      vec3 shade=vec3(.013,.004,.029);
      if(tint.r<.5){
        ink=(1.-smoothstep(.16,.96,r))*.72;
      }else if(tint.r<1.5){
        // The goo it swims in gives way: a dark dip with a faint cool lip, no bright ring.
        shade=mix(vec3(.004,.005,.012),vec3(.085,.115,.200),rim);
        ink=max(rim*(.40+.30*d.y),.55*(1.-smoothstep(.45,.84,r)));
      }else{
        shade=mix(vec3(2.1,.19,.015),vec3(2.8,1.64,.25),tint.b);
        float blade=1.-smoothstep(.025,.055+w,min(abs(d.x),abs(d.y)));
        float marks=tint.r>2.5?0.:blade*smoothstep(.43,.58,r);
        ink=max(rim,marks)+.13*(1.-smoothstep(.65,.97,r));
      }
      gl_FragColor=vec4(shade,min(1.,ink*tint.g));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),dt=96,Q=new C,ft=new c,$=class{mesh;rare;most;constructor(e,t,n,i,a,o=!0,s=!1){this.rare=s,this.most=a;let c=this.mesh=new b(n,i,Math.min(a,32));c.name=`Cinder `+t,c.count=0,c.frustumCulled=!1,c.instanceMatrix.setUsage(r),c.setColorAt(0,ft),c.instanceColor.setUsage(r),c.castShadow=o,o&&ie(c,1),o||(c.renderOrder=1),e.add(c)}write(e,t,n,r,i,a,o,s,c,l,u,d){let f=this.mesh;if(!(f.count>=this.most))return ye(f),Q.position.set(e,t,n),Q.rotation.set(s,o,c,`YXZ`),Q.scale.set(r,i,a),Q.updateMatrix(),f.setMatrixAt(f.count,Q.matrix),f.setColorAt(f.count++,ft.setRGB(l,u,d)),Q.matrix}flush(){let e=this.mesh;if(this.rare&&(e.visible=e.count>0),!e.count)return;let t=e.instanceMatrix,n=e.instanceColor;t.clearUpdateRanges(),n.clearUpdateRanges(),t.addUpdateRange(0,e.count*16),n.addUpdateRange(0,e.count*3),t.needsUpdate=n.needsUpdate=!0}},pt=class{root=new v;finish=lt();bodies={pip:new $(this.root,`Pip`,I(V(`pip`)),this.finish,Z),plug:new $(this.root,`Plug`,I(V(`plug`)),this.finish,Z),kilnback:new $(this.root,`Kilnback`,I(V(`kilnback`)),this.finish,18),...Object.fromEntries(A.map(e=>[e,new $(this.root,k[e].name,Fe(e),this.finish,k[e].look===`giant`?18:56+at,!0,!0)]))};lamps=new $(this.root,`lamps`,Ie(),this.finish,56+at,!1,!0);feet=new $(this.root,`feet`,I(ke()),this.finish,Z*2);orbs=new $(this.root,`hot beads`,I(Oe()),this.finish,Z*9+2560,!1);ink=ut();quad=new f(2,2);decals=new $(this.root,`rings`,this.quad,this.ink,Z*4+256,!1);bars=new $(this.root,`health bars`,this.quad,this.ink,Z+dt,!1);anchor=new y;pose=new u;batches=[...Object.values(this.bodies),this.lamps,this.feet,this.orbs,this.decals,this.bars];from=new Map;drawn=new Map;shotsFrom=new Map;shotsDrawn=new Map;spare=[];hits=new nt;last;motion=st();reduced=!1;rankOf;structureTop;towerShots;rayView;serpentView;paths=new Map;constructor(e,t=R){if(this.rankOf=t,T)for(let{mesh:e}of Object.values(this.bodies)){e.geometry.computeBoundingBox();let t=e.geometry.boundingBox.min.y;e.layers.enable(8),e.onBeforeRender=()=>{E.gooFlip.value[0]&&(this.finish.uniforms.low.value=t,this.finish.uniformsNeedUpdate=!0)}}let n=new h;this.ink.onBeforeRender=e=>{this.ink.uniforms.cinderViewport.value=J(1,e.getSize(n).y)};for(let{mesh:{geometry:e}}of Object.values(this.bodies))e.computeBoundingSphere(),e.computeBoundingBox();if(this.bars.mesh.renderOrder=5,ue.reserve){let e=new x({vertexShader:this.ink.vertexShader,fragmentShader:this.ink.fragmentShader,transparent:!0,depthWrite:!1,uniforms:this.ink.uniforms});e.onBeforeRender=this.ink.onBeforeRender,this.bars.mesh.material=e,ue.reserve(e)}this.root.name=`Cinder school`,e.add(this.root)}get barsVisible(){return this.bars.mesh.count}bolts=!1;body(e){let{x:t,y:n,z:r}=this.drawn.get(e.id)??e;if(!(e.kind in this.bodies))return{x:t,y:n,z:r,r:1.6,h:1.6};let{shape:i,big:a}=j(e.kind),o=a*(e.size??1),s=i,c=ot[s]*o;return{x:t,y:n,z:r,r:c,h:q(this.bodies[s].mesh.geometry.boundingBox.max.y*o,1.7*c)}}pickBodies=Object.fromEntries(Object.keys(this.bodies).map(e=>[e,[]]));pick(e,t=1/0){let n,r=new l,i=new y,a=new u;this.root.updateWorldMatrix(!0,!1);for(let o of Object.keys(this.pickBodies)){let s=this.bodies[o].mesh;for(let c=0;c<s.count;c++){let l=this.pickBodies[o][c];if(!l||l.health<=0||l.motion===`burst`||(s.getMatrixAt(c,a),r.copy(s.geometry.boundingSphere).applyMatrix4(a).applyMatrix4(this.root.matrixWorld),!e.intersectSphere(r,i)))continue;let u=i.distanceTo(e.origin);u<t&&(n=l,t=u)}}let o=this.rayView?.pick(e,t);return this.serpentView?.pick(e,o?.distance??t)??o?.enemy??n}dispose(){this.root.removeFromParent(),this.dropPoses(),this.motion.reset(),this.paths.clear(),this.hits.clear(),this.last=void 0;for(let{mesh:e}of this.batches)e.count=0,e.dispose(),e.geometry!==this.quad&&e.geometry.dispose();this.quad.dispose(),this.ink.uniforms.cinderAtlas.value.dispose();let e=this.bars.mesh.material;!Array.isArray(e)&&e!==this.ink&&e.dispose(),this.ink.dispose(),this.finish.dispose()}update(e,t,n,r,i,a=n,o){let s=this.hits.animating&&a>0;this.hits.step(e?.enemies,t,a);let c=!!this.towerShots&&n>0&&!!e?.goo?.structures.length,l=e!==this.last,u=this.motion.t;if(l&&(this.motion.arrive(t,!!(this.last&&e))?this.beginBlend():this.dropPoses(),this.last=e),this.motion.advance(n),!l&&this.motion.t===u&&i===this.reduced&&!s&&!c)return;this.finish.uniforms.hitMix.value=i?.58:1,this.reduced=i;let d=this.motion.clock;for(let e of this.batches)e.mesh.count=0;if(this.serpentView){this.serpentView.blob.visible=!1;for(let e of this.serpentView.rings)this.ring(e.x,e.y,e.z,e.r,e.kind,e.opacity,e.heat)}if(e){for(let t of e.enemies)t.kind!==`bubble`&&t.kind!==`serpent`&&this.enemy(t,d,r);for(let t of e.friends??[])this.enemy(t,d,r);for(let t of e.projectiles)this.shot(t);for(let t of e.fires??[])this.fire(t,d);if(this.paths.size)for(let t of this.paths.keys())e.projectiles.some(e=>e.id===t)||this.paths.delete(t);for(let t of e.impacts)this.effect(t);for(let t of e.goo?.structures??[])(!o||o(t.x,t.z))&&this.structureBar(t)}for(let e of this.batches)e.flush()}beginBlend(){for(let e of this.from.values())this.spare.push(e);for(let e of this.shotsFrom.values())this.spare.push(e);this.from.clear(),this.shotsFrom.clear(),[this.from,this.drawn]=[this.drawn,this.from],[this.shotsFrom,this.shotsDrawn]=[this.shotsDrawn,this.shotsFrom]}dropPoses(){for(let e of[this.from,this.drawn,this.shotsFrom,this.shotsDrawn]){for(let t of e.values())this.spare.push(t);e.clear()}}record(e,t,n,r,i,a,o,s){let c=e.get(t);c||(c=this.spare.pop()??{x:n,y:r,z:i,yaw:a,phase:o,motion:s},e.set(t,c)),c.x=n,c.y=r,c.z=i,c.yaw=a,c.phase=o,c.motion=s}structureBar(e){if(e.dead!==void 0||!(e.health>0)||e.flying||e.domed)return;let t=this.structureTop?.(e)??e.y+2.4,n=e.health>=1&&!(e.hit>0);this.bars.write(e.x,t,e.z,he[e.kind]*(n?.55:1),e.kind===`blister`?.9:.3,0,0,0,0,fe.ordinary.ink,q(1,e.health),this.reduced?0:e.hit)}ring(e,t,n,r,i,a,o=0){this.decals.write(e,t+.045,n,r,r,1,0,-Math.PI/2,0,i,a,o)}bead(e,t,n,r,i,a=1){this.orbs.write(e,t,n,r,r*a,r,0,0,0,0,i,0)}enemy(t,n,r){if(t.kind===`bubble`||t.kind===`serpent`)return;let i=this.from.get(t.id)??t,a=t.yaw-i.yaw,o=t.kind===`kilnback`&&(t.x-i.x)**2+(t.z-i.z)**2>=1?1:this.motion.t,s=q(1,o),c=Y(i.x,t.x,o),l=Y(i.z,t.z,o),u=Y(i.y,t.y,o),d=i.yaw+Math.atan2(G(a),K(a))*s,f=i.motion===t.motion&&i.phase<=t.phase?Y(i.phase,t.phase,s):t.phase;if(this.record(this.drawn,t.id,c,u,l,d,f,t.motion),t.kind===`ray`){this.ray(t,c,u,l,d,f,n,r);return}let p=j(t.kind),{shape:m}=p,h=p.big*(t.size??1),g=m,_=t.ours?4:t.source===`camp`?2:0,v=te(g),y=ot[g]*h,b=g===`pip`,x=g===`kilnback`||v&&k[g].look===`giant`,S=t.motion===`swim`,C=t.motion===`jump`,w=t.motion===`walk`&&!t.stunned,T=t.motion===`charge`,E=t.motion===`burst`,D=t.motion===`lob`,ee=S||t.kind===`kilnback`?r.topAt(c,l):u,O=Number.isFinite(ee)&&it(ee-u)<.75?ee:u,A=n*(b?15:x?7:10)*e/h+t.id*2.39,M=w?G(A):0,N=C?G(Math.PI*f):0,P=D?X(f,0,.52)*(1-X(f,.65,.82)):T?1:+!!E,ne=D&&f>.65?G((f-.65)*Math.PI/.35):0,F=+!this.reduced,I=F*((x?.009:.027)*G(.43*A)+(b?.09:.025)*it(M)+.036*ne),re=this.hits.ink(t.id)||(t.stunned&&!this.bolts?Ze:0),ie=F*(.16*N-(x?.085:.13)*P+(x?.08:.17)*ne+.024*G(A*.5)-this.hits.squash(t.id)),ae=(1-ie*.42)*(E?1.32:1)*h,oe=(1+ie)*(E?1.3:1)*h,L=F*(C?-.46*G(rt*f):T?.22:D?-.12*P+.16*ne:w&&b?.05:0),se=F*((b?.112:.045)*M+(x?.012:.04)*G(.54*A)),ce=O+(S?-(b?.46:x?.51:.39):w&&b?.053:0)+y*I,le=y*.81,ue=-G(L)*le,de=c+ue*G(d),me=l+ue*K(d),R=this.bodies[g],he=R.write(de,ce+le*(1-K(L)),me,ae,oe,ae,d,L,se,re,E?.68:0,P+_);if(!he)return;this.pickBodies[g][R.mesh.count-1]=t.ours?void 0:t;let z=this.pose.copy(he),ge=this.rankOf(t);if(!E&&t.health>0&&(t.health<1||ge!==`ordinary`||t.source===`guard`)){let e=R.mesh.geometry.boundingSphere,n=v?this.anchor.set(0,R.mesh.geometry.boundingBox.max.y,0).applyMatrix4(z):this.anchor.copy(e.center).applyMatrix4(z),r=fe[ge],i=ge===`ordinary`&&!b?1.12:r.span,a=v?.25:e.radius*J(ae,oe)*(x?.78:.94);this.bars.write(n.x,n.y,n.z,i,a,q(1e3,pe(t)),0,0,0,r.ink,t.health,F*t.hit)}if(S||t.kind===`kilnback`){let e=F*(A/rt-Math.floor(A/rt));this.ring(c,O+.036,l,y*(1.51+.16*e),1,.86),this.ring(c-G(d)*y*.34,O+.026,l-K(d)*y*.34,y*(1.75+.68*e),1,.64*(1-e))}else C||this.ring(c,O+.022,l,y*1.52,0,1);if(b&&!S&&!E)for(let e=-1;e<=1;e+=2){let t=e*M,n=this.anchor.set(e*(.293-.065*N),.096+.12*(w?J(0,e*K(A)):.76*N),.025+.16*t-.2*N).applyMatrix4(z);this.feet.write(n.x,J(O+.084*h,n.y),n.z,.166*h,.132*h,.184*h,d+e*.22,L-t*.36+.27*N,se,0,0,P*.66+e)}if(g===`lantern`&&!E){let e=D&&f>=.65?.25*X(f,.75,1):D?1+.12*P:1;if(e>0){let t=this.anchor.set(...je).applyMatrix4(z),n=Me*h*e;this.lamps.write(t.x,t.y,t.z,n,n,n,d,L,se,re,0,P)}}else if(g===`plug`&&!E){let e=D&&f>=.65?X(f,.71,1):1;if(e>0){let[t,n,r]=Ce,i=this.anchor.set(t,n+.54*P-.22*(1-e),r+.42*P).applyMatrix4(z);this.bead(i.x,i.y,i.z,we*h*e*(1-.22*P),.06+.39*P,1+.18*P)}}else if(g===`kilnback`&&D&&f<.65&&P>0){let[e,t,n]=be,r=X(f,.48,.65);for(let i=-1;i<=1;i+=2){let a=this.anchor.set(i*e*(1-r),t+.16*P+.34*r,n+.14*P).applyMatrix4(z);this.bead(a.x,a.y,a.z,.355*P,.12+.56*P,1+.16*P)}}if(C&&!this.reduced)for(let e=1;e<=3;e++){let t=N*(.21*e+.24);this.bead(c-G(d)*t,u+.11+N*(.23-.13*e),l-K(d)*t,.013+.052*N*(4-e),e===2?.55:0,1.15)}else if(T){this.ring(c,O+.1,l,.9+.45*f,3,1,1-f);for(let e=1;e<=3;e++){let t=.31*e;this.bead(c-G(d)*t,u+.19,l-K(d)*t,.13-.023*e,.85-.21*e)}}}ray(e,t,n,r,i,a,o,s){this.rayView?.pose(e,t,n,r,i,a,o,this.reduced);let c=this.rayView?this.rayView.crown(e.id):this.anchor.set(t,n+1.4,r),l=fe[this.rankOf(e)];if(c&&e.health>0&&this.bars.write(c.x,c.y+2.1,c.z,l.span,.5,q(1e3,pe(e)),0,0,0,l.ink,e.health,this.reduced?0:e.hit),e.motion!==`swim`&&e.motion!==`dive`)return;let u=s.topAt(t,r),d=this.reduced?.4:o*1.6%1,f=e.motion===`dive`;Number.isFinite(u)&&(this.ring(t,u+.036,r,f?1.3+.5*d:3.1+.4*d,1,.8),this.ring(t-G(i)*2.2,u+.026,r-K(i)*2.2,2.2+2*d,1,.6*(1-d),f?.35:0))}path(e){let t=this.towerShots;if(!t||e.source!==`tower`)return;let n=this.paths.get(e.id);if(n!==void 0)return n??void 0;let r=t.rise(e.kind===`kilnback`?`tar`:`spitter`,e.from.x,e.from.z);if(e.phase<=0||e.phase>=1)return r>.02?{rise:r,settle:1,clear:0}:void 0;let i=r>.02?t.plan(e,r):null;return this.paths.set(e.id,i),i??void 0}fire(e,t){let n=this.reduced?.5:.5+.5*G(t*9+e.id);this.ring(e.x,e.y+.05,e.z,e.r*(.9+.05*n),3,.45+.4*e.left,.25+.5*e.left);for(let n=0;n<7;n++){let r=e.id+n*2.4,i=e.r*(.2+.62*(n*37%10/10)),a=this.reduced?.4:(t*1.3+n*.37)%1,o=(.2-.13*a)*(.4+.6*e.left);this.bead(e.x+i*G(r),e.y+.12+a*1.1,e.z+i*K(r),o,1-.55*a,1.6)}}shot(e){let t=this.shotsFrom.get(e.id)??e,n=q(this.motion.t,1+ge),r=Y(t.x,e.x,n),i=Y(t.y,e.y,n),a=Y(t.z,e.z,n),o=Y(t.phase,e.phase,q(1,n));this.record(this.shotsDrawn,e.id,r,i,a,0,o);let s=e.kind===`kilnback`||e.kind===`chief`||e.kind===`tide`||e.kind===`canopy`,c=e.size?e.size/2:s?.44:e.kind===`lantern`?.52:.285,l=this.path(e),u=(e,t,n,r)=>l?n+ae(l,e,t,n,r,this.towerShots.surface):n,d=c>2&&this.serpentView;d?d.throwAt(r,i,a,c,o):this.bead(r,u(Y(t.phase,e.phase,n),r,i,a),a,c,.06),this.ring(e.to.x,e.to.y+.08,e.to.z,e.size?(e.splash??3)*.8:s?2.75:e.splash??1.55,2,.75+.25*e.phase,e.phase);let f=e.phase;if(f<=0||f>=1||d)return;let p=(e.y-Y(e.from.y,e.to.y,f))/(f*(1-f));for(let t=1;t<=4;t++){let n=o-t*.024;if(n<0)break;let r=Y(e.from.x,e.to.x,n),i=Y(e.from.z,e.to.z,n);this.bead(r,u(n,r,Y(e.from.y,e.to.y,n)+p*n*(1-n),i),i,c*(.89-.16*t),1.06-.165*t)}}effect(e){if(e.event===`death`||e.kind===`serpent`)return;let t=e.event===`landing`||e.event===`takeoff`,n=j(e.kind).shape===`kilnback`||e.kind===`ray`||k[e.kind]?.look===`giant`,r=t?e.kind===`ray`?2.4:.84:n?2.75:1.55,i=e.phase,a=1-i;if(this.ring(e.x,e.y+.065,e.z,r*(.44+.69*(1-a*a)),t?1:3,a,.18+a*.76),i>=1)return;let o=this.reduced?3:t?6:10;for(let t=0;t<o;t++){let s=rt*t/o+e.id*2.4,c=.5+.5*G(e.id+t*19),l=r*(.22+.9*i)*(.64+.44*c);this.bead(e.x+l*G(s),e.y+.13+4*i*a*(.53+c)*q(r,1.5),e.z+l*K(s),(.086+.08*c)*a*(n?1.67:1),t%3==0?.97-i*.47:0,1.55-i*.73)}}};export{Je as n,pt as t};