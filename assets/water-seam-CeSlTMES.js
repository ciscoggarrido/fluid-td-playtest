//# allFunctionsCalledOnLoad
import{A as e,Dt as t,Fr as n,Lt as r,an as i,ar as a,in as o,j as s,jr as c,no as l,pa as u,pr as d,ro as f,sn as p,ta as m,tr as h,wr as g}from"./three.core-DYovrwfO.js";import{i as _}from"./friendly-liquid-BmbYwTDp.js";import"./cinder-threat-kA9E6ymF.js";import{a as v,l as y,t as b}from"./surface-EA8j3VTh.js";import{d as x,i as S,l as C,o as w,s as T}from"./goo-look-BUORbmQS.js";import{t as E}from"./cinder-ember-DYJ4qcLw.js";var D=13,O=5,k=2,A=h.smoothstep,j=()=>new o(new Float32Array(144),4).setUsage(t),M=()=>({age:1,life:0,points:Array.from({length:19},()=>new f)});function N(){return new m({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec4 aStart, aEnd;
      varying vec3 vArc;
      varying float vLight;
      void main(){
        vec4 a=modelViewMatrix*vec4(aStart.xyz,1.);
        vec4 b=modelViewMatrix*vec4(aEnd.xyz,1.);
        vec2 along=b.xy-a.xy;
        float span=max(length(along),.0001);
        vec2 dir=along/span;
        vec4 at=mix(a,b,position.x);
        float viewHeight=2.*max(.01,-at.z)/projectionMatrix[1][1];
        float width=clamp(viewHeight*.004,.18,.35)*aStart.w;
        float cap=position.x*2.-1.;
        at.xy+=width*(position.y*vec2(-dir.y,dir.x)+dir*cap);
        vArc=vec3(cap*(1.+.5*span/width),.5*span/width,position.y);
        vLight=aEnd.w;
        gl_Position=projectionMatrix*at;
      }`,fragmentShader:`
      varying vec3 vArc;
      varying float vLight;
      void main(){
        float r=length(vec2(max(0.,abs(vArc.x)-vArc.y),vArc.z));
        float aa=clamp(.45*fwidth(r),.03,.46);
        float core=1.-smoothstep(.07-aa,.18+aa,r);
        float glow=1.-smoothstep(.02,1.,r);
        vec3 tint=vec3(1.26,.007,.74)*glow*glow+vec3(1.8,.92,2.2)*core;
        gl_FragColor=vec4(tint,vLight);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function P(e,t,n){return t>.15&&n>.15&&t<e.w*e.spacing-.15&&n<e.d*e.spacing-.15&&e.sample(e.depth,t,n)>.125}var F=class{mesh;starts=j();ends=j();paths=Array.from({length:k},M);candidates;flow=new l;used=0;next=0;seed=742;count=0;constructor(e){this.candidates=new Float32Array(2*e);let t=new i;t.setAttribute(`position`,new r([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute(`aStart`,this.starts),t.setAttribute(`aEnd`,this.ends),t.instanceCount=0;let n=this.mesh=new a(t,N());n.name=`Cinder surge arcs`,n.visible=!1,n.frustumCulled=!1,n.renderOrder=3}offer(e,t){this.candidates[this.used++]=e,this.candidates[this.used++]=t}random(){return this.seed=Math.imul(this.seed,1664525)+0x3c6ef35f>>>0,this.seed/4294967296}strike(e,t){for(let n=0;n<10;n++){let n=Math.floor(this.random()*this.used*.5)*2,r=this.used?this.candidates[n]:this.random()*t.w*t.spacing,i=this.used?this.candidates[n+1]:this.random()*t.d*t.spacing;if(!P(t,r,i))continue;let a=t.flowAt(r,i,this.flow),o=a.lengthSq()>.01?Math.atan2(a.y,a.x)+(this.random()-.5)*2.6:this.random()*Math.PI*2,s=.34+.19*this.random();if(P(t,r+Math.cos(o)*s*5,i+Math.sin(o)*s*5)){e.points[0].set(r,0,i);for(let t=1;t<=18;t++){t===14&&(o+=(this.random()<.5?1:-1)*1.12);let n=e.points[t===14?O:t-1],r=o+(this.random()-.5)*1.8,i=s*(.68+.61*this.random())*(t>D?.74:1);e.points[t].set(n.x+Math.cos(r)*i,0,n.z+Math.sin(r)*i)}e.life=.52+.19*this.random(),e.age=0;return}}}update(e,t,n){let r=this.mesh.geometry;if(this.mesh.visible=!1,r.instanceCount=this.count=0,!n){this.used=this.next=0,this.seed=742;for(let e of this.paths)e.life=0}else{this.next-=e;for(let n of this.paths){if(n.age>=n.life&&this.next<=0&&e>0&&(this.strike(n,t),this.next=.44+.42*this.random()),n.age>=n.life)continue;n.age+=e;let i=n.age/n.life,a=A(i,0,.18)*(1-A(i,.67,1)),o=D*(.09+1.31*i),s=r.instanceCount;for(let e=0;e<=18;e++){let s=n.points[e];if(s.y=P(t,s.x,s.z)?t.topAt(s.x,s.z)+.16+.08*Math.sin(e*1.72-i*4):NaN,!e)continue;let c=e>D,l=n.points[e===14?O:e-1],u=o-(c?O+(e-D)*.83:e),d=a*A(u,-1,1)*(1-A(u,2,9));if(d<.01||!Number.isFinite(l.y+s.y)||Math.abs(s.y-l.y)>.82||!P(t,(l.x+s.x)*.5,(l.z+s.z)*.5))continue;let f=r.instanceCount++;this.starts.setXYZW(f,l.x,l.y,l.z,c?.62:1),this.ends.setXYZW(f,s.x,s.y,s.z,d*(c?.48:.77))}r.instanceCount>s&&this.count++}this.used=0,this.count&&(this.starts.needsUpdate=this.ends.needsUpdate=!0,this.mesh.visible=!0)}}},I=0,L=1,R=2,z=3,ee=4,B=8,V=9,te=10,ne=11,H=12,U=13,re=14,ie=15,W=16,ae=0,oe=1,se=2,ce=3,le=4,ue=5,de=6,fe=7,pe=8,me=9,he=10,ge=11,G=32,K=5,q=12,J=15,Y=17,_e=19,X=21,ve=23,ye=e=>e.arrival??(e.arrivalThreat?1/0:0),be={ground:46,family:[.42,.68,.84,.93,.975,.992]},xe=Math.PI*2,Z=h.smoothstep,Q=e=>()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,$=6,Se=7.7,Ce={rest:.07,stagger:.26,hold:.81,holdRange:.13,skip:.14};function we(e,t,n,r){let i=n[r+q+1],a=n[r+q+2];return Math.min(v(e,n[r+J]|0,t,n[r+J+1],a),v(e,n[r+Y]|0,t,n[r+Y+1],a),v(e,n[r+_e]|0,t,i,n[r+_e+1]),v(e,n[r+X]|0,t,i,n[r+X+1]))}function Te(){let e=[],t=[],n=[],i=[[-.16,0],[-.07,.79],[-.012,.745],[.005,.68],[.018,.598],[.043,.52],[.081,.455],[.144,.396],[.232,.35],[.35,.306],[.485,.264],[.625,.215],[.75,.163],[.842,.124],[.927,.081],[.968,.053],[.99,.031],[1,0]];for(let r=0;r<i.length;r++){let[a,o]=i[r];for(let s=0;s<24;s++){let c=Math.PI*2*s/24,l=o*(1+(Math.cos(5*c+.7*a)*.042+Math.sin(3*c-1.6*a)*.037)*(1-h.smoothstep(a,.04,.73)));if(e.push(Math.cos(c)*l+.027*a*a,a,Math.sin(c)*l*.96),t.push(a),r===i.length-1)continue;let u=r*24+s,d=r*24+(s+1)%24;r&&n.push(u,u+24,d),r<i.length-2&&n.push(u+24,d+24,d)}}let a=new s;a.setAttribute(`position`,new r(e,3)),a.setAttribute(`aHeight`,new r(t,1)),a.setIndex(n),a.computeVertexNormals();let o=a.getAttribute(`normal`);for(let e=0;e<24;e++)o.setXYZ((i.length-1)*24+e,0,1,0);return a}function Ee(e,t,n){let r=new d({color:1052195,roughness:.16,clearcoat:1,clearcoatRoughness:.085,envMap:e,envMapIntensity:1.55,transparent:!0}),i={uField:{value:null},uTime:{value:0},uResponse:{value:n.texture},uSurge:n.surge,uBox:{value:new l(t.w,t.d)},uTexel:{value:new l}};return r.customProgramCacheKey=()=>`quarry-ember-crown-flare-2`,r.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=`
      attribute float aHeight,aHeat;
      varying vec2 vFire;
      uniform sampler2D uField;
      uniform vec2 uBox, uTexel;
      `+b+y+e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        vFire=vec2(aHeight,aHeat);
        if(aHeight<.35) {
          vec3 point=(instanceMatrix*vec4(position,1.)).xyz;
          vec4 f=bodyAt(point.xz);
          float ground=skin(point.xz,f);
          float join=1.-smoothstep(.025,.35,aHeight);
          float rise=instanceMatrix[1].y;
          float shift=ground-instanceMatrix[3].y;
          // Sink the rolled-under edge. Don't stretch a shoulder across
          // an adjacent dry shelf or waterfall.
          float valid=smoothstep(.012,.13,f.g)*(1.-smoothstep(.33,.85,abs(shift)));
          float level=mix(-.42,min(.33,shift),valid);
          transformed.y+=join*level/max(rise,.001);
        }`),x&&(C(e),e.vertexShader=`uniform float gooFlip[2];
varying float vOver;
`+e.vertexShader.replace(`#include <fog_vertex>`,T(`instanceMatrix[3].y`)+`#include <fog_vertex>`)),e.fragmentShader=`varying vec2 vFire;
`+E+(x?S:``)+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        vec3 V=normalize(vViewPosition);
        vec3 N=normalize(normal);
        float edge=pow(1.-clamp(dot(N,V),0.,1.),2.);
        vec3 ray=reflect(-V,N);
        float catchSky=dot(ray,normalize(vec3(-.72,.44,.53)));
        float width=.08+.49*fwidth(catchSky);
        float glint=(1.-smoothstep(.003,width,abs(catchSky-.71)))*sqrt(.08/width);
        float plane=dot(ray,normalize(vec3(.71,.41,.69)));
        float stripe=1.-smoothstep(.015,.23,abs(plane-.79));
        float h=clamp(vFire.x,0.,1.);
        float heat=vFire.y;
        vec3 shell=vec3(.010,.009,.021);
        vec3 envTint=outgoingLight/(1.+outgoingLight);
        shell+=mix(envTint,vec3(.76,.85,1.3)*dot(envTint,vec3(.25,.62,.13)),.72)*.26;
        shell+=vec3(.04,.065,.132)*edge+vec3(.025,.037,.086)*stripe;
        shell+=vec3(.084,.102,.136)*glint*glint*(.32+.52*edge);
        // A little orange on the curving flank, but leave a dark stretch
        // of stem separating the Flare from its reflection.
        ${x?`shell=.8*gooNavy(shell);`:`shell+=vec3(.21,.045,.005)*heat*(glint*glint+.22*edge)*smoothstep(.0,.13,h);`}
        float temp=h+.028*edge+.025*stripe-.10*(1.-heat);
        vec3 ember=gooEmber(clamp((temp-.36)/.54,0.,1.)*(.45+.55*heat))+vec3(.12,.32,.30)*smoothstep(.93,1.01,temp);
        shell=mix(${x?`vec3(.0125,.0150,.0270)`:`vec3(.016,.017,.041)`},shell,.38+.62*smoothstep(.008,.20,h));
        // Feather the skirt into the pool's actual reflected highlights,
        // instead of leaving a circular join between two glossy materials.
        diffuseColor.a=smoothstep(.004,.135,h);
        if(diffuseColor.a<.004)discard;
        float lit=smoothstep(.385,.52,temp);
        outgoingLight=shell*(1.-lit*heat*.92)+min(1.,1.6*heat)*ember*lit;
        #include <opaque_fragment>`),x&&(e.fragmentShader=`uniform float gooFlip[2];
varying float vOver;
`+e.fragmentShader.replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
`+w(`4.`)))},{mat:r,uniforms:i}}var De=192,Oe=new f(0,1,0);function ke(){let e=new u(1,10,8),n=new o(new Float32Array(De),1).setUsage(t);e.setAttribute(`aHeat`,n);let r=new m({vertexShader:`
      attribute float aHeat;
      varying vec3 vEyeNormal;
      varying vec2 vDrop;
      void main(){
        #include <beginnormal_vertex>
        #include <defaultnormal_vertex>
        vEyeNormal=normalize(transformedNormal);
        vDrop=vec2(position.y,aHeat);
        vec3 p=position;
        p.xz*=.88+.26*p.y;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 vEyeNormal;
      varying vec2 vDrop;
      void main(){
        vec3 n=normalize(vEyeNormal);
        float rim=1.-clamp(n.z,0.,1.);
        float glint=pow(max(0.,dot(n,normalize(vec3(-.5,.62,.61)))),19.);
        vec3 ink=vec3(.012,.008,.036)+vec3(.16,.21,.5)*rim*rim+vec3(.66,.8,1.4)*glint;
        float fire=smoothstep(.25,1.,vDrop.x+.39*rim)*vDrop.y;
        vec3 magma=mix(vec3(1.6,.07,.005),vec3(3.1,1.34,.07),fire);
        gl_FragColor=vec4(ink+fire*magma,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=new p(e,r,De);i.name=`Cinder meteor outflow`,i.count=0,i.visible=i.frustumCulled=!1,i.instanceMatrix.setUsage(t);let a=new g,s=new f;function c(e,t,r,o,c,l){let u=c%8,d=Z(u,0,.11)*(1-Z(u,1.55,2)),f=e.topAt(t,r);for(let u=0;u<8;u++){let p=u<4?1:d;if(!p)continue;let m=u%2*.41+u*.036+o%3*.075;for(let h=0;h<3;h++){if(i.count===De)return;let g=c-m-.085*h,_=Math.floor(g),v=g-_;if(g<0||v>l)continue;let y=Z(v,0,.085)*(1-Z(v,.78,1))*p;if(y<.01)continue;let b=u*2.4+_*1.77+o*.86,x=Math.cos(b),S=Math.sin(b),C=2.4+1.83*d+.52*Math.sin(b*3+u),w=2.53+1.43*d+.4*Math.cos(b*2),T=.62+v*w,E=t+x*T,D=r+S*T;if(E<0||D<0||E>=e.w*e.spacing||D>=e.d*e.spacing)continue;let O=f+.93*(1-v)+4*C*v*(1-v),k=y*(.3+.16*d)*(1-.23*h);s.set(x*w,4*C*(1-2*v)-.93,S*w).normalize(),a.position.set(E,O,D),a.quaternion.setFromUnitVectors(Oe,s),a.scale.set(k,k*(1.24+2.45*Math.abs(s.y)),k),a.updateMatrix(),i.setMatrixAt(i.count,a.matrix),n.setX(i.count++,h===0?.74+.25*d:.17)}}}function l(){i.visible=i.count>0,i.visible&&(i.instanceMatrix.needsUpdate=n.needsUpdate=!0)}return{mesh:i,erupt:c,finish:l}}var Ae=class{mesh;arcs;outflow=ke();active=!1;get surgeActive(){return this.active}get zapCount(){return this.arcs.count}get outflowCount(){return this.outflow.mesh.count}sites=[];life;tips;near;nears=0;up;drawn=new Int32Array(64);still;squares;ground;seen=-1;clock=0;heat;pose=new g;skin;vents;delayed;sources;uniforms;planes=new Float64Array(24);constructor(e,n,r,i){this.skin=i,this.vents=Array.isArray(r)?r:[r],this.delayed=this.vents.filter(e=>e.arrivalThreat);let a=Q(594),s=Math.max(16,Math.floor(n.w*n.d/be.ground)),c=0,u=Math.ceil(n.w/$),d=Math.ceil(n.d/$),f=Array.from({length:u*d},()=>[]),m=(e,t)=>Math.min(t-1,Math.max(0,Math.floor(e/$))),h=(e,t,n)=>{let r=m(e,u),i=m(t,d);for(let a=Math.max(0,i-1);a<=Math.min(d-1,i+1);a++)for(let i=Math.max(0,r-1);i<=Math.min(u-1,r+1);i++)for(let r of f[a*u+i])if((e-r.anchorX)**2+(t-r.anchorZ)**2<(1.04+.66*(r.span+n))**2)return!0;return!1},g=[],_=(e,t,n,r,i=!1,o)=>{let s=i?7.4:6.5+3.45*a(),p=i?(c?.65:.16)*s:a()*s,h=o?.arrivalThreat?new l(e-o.x,t-o.z):void 0,_={anchorX:e,anchorZ:t,span:n,seed:Math.floor(a()*4294967296),source:i,vent:o,mount:h,first:c,slots:r};this.sites.push(_),g.push(p,s),h||f[m(t,d)*u+m(e,u)].push(_),c+=r};for(let e of this.vents){if(c+6>s)break;_(e.x-4.45,e.z+.7,1.81,3,!0,e),_(e.x+4.25,e.z-1.42,1.68,3,!0,e)}this.sources=this.sites.length;for(let e=0;e<n.w*n.d*.24&&c<s;e++){let e=1.55+a()*(n.w-3.1),t=1.55+a()*(n.d-3.1),r=a(),i=Math.min(s-c,1+be.family.filter(e=>r>=e).length),o=(i>=6?3.22:i>=3?2.16:1.26)+a()*(i>=6?.47:.91);this.vents.some(n=>!n.arrivalThreat&&Math.hypot(e-n.x,t-n.z)<4.2+o*.85)||h(e,t,o)||_(e,t,o,i)}this.near=new Int32Array(this.sites.length),this.up=new Int32Array(this.sites.length),this.ground=new Float64Array(4*this.sites.length),this.still=new Uint8Array(this.sites.length),this.life=new Float64Array(W*this.sites.length),this.tips=new Float64Array(G*c),this.sites.forEach(({first:e},t)=>{let n=W*t;this.life[n+I]=g[2*t],this.life[n+L]=g[2*t+1],this.life[n+R]=-1,this.life[n+re]=e});let v=Te(),{mat:y,uniforms:b}=Ee(e,n,i);this.uniforms=b,this.heat=new o(new Float32Array(c),1),v.setAttribute(`aHeat`,this.heat),this.mesh=new p(v,y,c),this.arcs=new F(this.vents.length+this.sites.length),this.mesh.add(this.arcs.mesh,this.outflow.mesh),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.count=0,x&&this.mesh.layers.enable(8),this.mesh.instanceMatrix.setUsage(t),this.heat.setUsage(t),this.pose.rotation.order=`YXZ`}hush(e){this.sites.forEach((t,n)=>{this.still[n]=n>=this.sources&&e(t.anchorX,t.anchorZ,t.span)?1:0})}gather(e,{on:t,across:n,version:r}){let{sites:i,near:a}=this;this.squares||this.survey(e);let o=this.squares??=Int32Array.from(i,t=>{let r=(t,n)=>Math.floor(Math.min(n-1,Math.max(0,Math.floor(t/e.spacing)))/8);return t.mount?-1:r(t.anchorZ,e.d)*n+r(t.anchorX,e.w)});for(let e=0;e<this.nears;e++)o[a[e]]<0||t[o[a[e]]]||this.rest(a[e]);this.nears=0;for(let e=0;e<o.length;e++)(o[e]<0||t[o[e]])&&(a[this.nears++]=e);this.seen=r}span(e){return Se+2*e.spacing}survey(e){let{w:t,d:n,spacing:r}=e,i=this.span(e),a=e=>Math.max(0,Math.floor((e-i)/r)),o=(e,t)=>Math.min(t-1,Math.floor((e+i)/r));this.sites.forEach(({anchorX:r,anchorZ:i},s)=>{let c=1/0,l=-1/0;for(let s=a(i);s<=o(i,n);s++)for(let n=a(r);n<=o(r,t);n++){let r=e.terrain[s*t+n];r<c&&(c=r),r>l&&(l=r)}this.ground.set([r,i,c,l],4*s)})}rest(e){this.life.fill(0,W*e+B,W*e+H+1)}renew(e,t,{w:n,d:r,spacing:i}){let{life:a,tips:o,pose:s}=this,c=this.sites[e],l=W*e,u=G*c.first,d=Q(c.seed^Math.imul(t+1,0x9e3779b9));a[l+R]=t;let f=d()*xe,p=c.source?.19:.14+c.span*.21*d(),m=c.anchorX+Math.cos(f)*p,h=c.anchorZ+Math.sin(f)*p,g=c.span*(.76+.31*d());a[l+z]=Ce.rest+Ce.stagger*d();let _=a[l+ee]=a[l+L]*(Ce.hold+Ce.holdRange*d()),v=c.slots,y=a[l+U]=v>2&&d()<Ce.skip?v-1:v,b=d()*xe,x=(e,t)=>Math.min(Math.max(e/i-.5,0),t-1.001);for(let e=0,t=u;e<y;e++,t+=G){let a=e?Math.max(.65,g*(.26+.33*d())):g,c=(e?1.06:.93)*(.86+.26*d()),l=m,p=h,v=f;if(e)for(let e=0;e<12;e++){v=b+(d()-.5)*(e<4?3.9:xe);let n=g*(.52+.47*d())+.12;l=m+Math.cos(v)*n,p=h+Math.sin(v)*n;let r=!0;for(let e=u;e<t;e+=G)if((l-o[e+he])**2+(p-o[e+ge])**2<(.49*(a+o[e+le]))**2){r=!1;break}if(r)break}o[t+le]=a,o[t+ue]=c,o[t+he]=l,o[t+ge]=p,o[t+de]=v,o[t+pe]=Math.cos(v),o[t+me]=Math.sin(v),o[t+fe]=e?.045+.16*d():.026+.091*d(),o[t+ae]=e?.075*e+.24*d():0,o[t+ce]=(e?.31:.43)+.24*d();let y=1.1+.59*d(),S=o[t+oe]=_-y-(e?.07+.44*d():0);o[t+se]=l<=.12||p<=.12||l>=n*i-.12||p>=r*i-.12?-1/0:S+y,s.rotation.set(0,v,0),s.updateMatrix();let C=s.matrix.elements;for(let e=0;e<3;e++)o[t+ve+e]=C[e],o[t+ve+3+e]=C[8+e];let w=.3*a,T=x(l,n),E=x(p,r),D=Math.floor(T),O=Math.floor(E)*n;o[t+q]=O+D,o[t+q+1]=T-D,o[t+q+2]=E-Math.floor(E);for(let[e,i,a]of[[J,-w,0],[Y,w,0],[_e,0,-w],[X,0,w]]){let s=x(l+i,n),c=x(p+a,r);o[t+e]=Math.floor(c)*n+Math.floor(s),o[t+e+1]=i?s-Math.floor(s):c-Math.floor(c)}}for(let e=0;e<3;e++)a[l+K+e]=o[u+q+e]}within(e,t){let{planes:n,ground:r}=this,i=r[4*e],a=r[4*e+1],o=r[4*e+2]-1,s=r[4*e+3]+24;for(let e=0;e<24;e+=4){let r=n[e],c=n[e+1],l=n[e+2];if(r*(r>0?i+t:i-t)+c*(c>0?s:o)+l*(l>0?a+t:a-t)+n[e+3]<0)return!1}return!0}inView(e,t,n,r){let{planes:i}=this;for(let a=0;a<24;a+=4)if(i[a]*e+i[a+1]*t+i[a+2]*n+i[a+3]<-r)return!1;return!0}grow(e,t,n,r,i,a){let{life:o,tips:s,near:c,nears:l,up:u,clock:d,sources:f}=this,{w:p,depth:m,velX:h,velZ:g}=e,{rise:_,fall:y,flinchIn:b,flinchOut:x,follow:S}=a,C=this.span(e),w=this.delayed.filter(e=>t+1e-8>=ye(e)),T=0;for(let a=0;a<l;a++){let l=c[a],E=W*l;if(l<f){let e=this.sites[l],n=e.vent;if(t+1e-8<ye(n)){this.rest(l);continue}if(e.mount){let t=n.x+e.mount.x,r=n.z+e.mount.y;(t!==e.anchorX||r!==e.anchorZ)&&(e.anchorX=t,e.anchorZ=r,o[E+R]=-1,this.rest(l))}}else if(w.length){let{anchorX:e,anchorZ:t,span:n}=this.sites[l];if(w.some(r=>(e-r.x)**2+(t-r.z)**2<(4.2+n*.85)**2)){this.rest(l);continue}}if(this.still[l]){this.rest(l);continue}let D=d+o[E+I],O=o[E+L],k=Math.floor(D/O);k!==o[E+R]&&this.renew(l,k,e);let A=o[E+K]|0,j=o[E+K+1],M=o[E+K+2],N=o[E+ie]=v(m,A,p,j,M);if(N<.05){this.rest(l);continue}let P=v(h,A,p,j,M),F=v(g,A,p,j,M),U=Math.sqrt(P*P+F*F),ae=Z(U,.055,.41),oe=.55/Math.max(.55,U);o[E+te]+=(P*oe-o[E+te])*S,o[E+ne]+=(F*oe-o[E+ne])*S;let se=n?v(n,A,p,j,M):0,ce=o[E+H]+=(Z(se,.03,.44)-o[E+H])*(se>.035?b:x),le=Z(N,.12,.43)*(.8+.2*ae);if(r&&le>.2){let e=G*o[E+re];this.arcs.offer(s[e+he],s[e+ge])}let ue=le*(1-.96*ce),de=o[E+B],fe=o[E+B]=de+(ue-de)*(ue>de?_:y);o[E+V]+=(Z(fe,.19,.76)*(1-ce)-o[E+V])*(ce>.12?b:_);let pe=D-k*O-o[E+z];fe<.035||pe<0||pe>=o[E+ee]||(!i||l<f&&this.sites[l].mount||this.within(l,C))&&(u[T++]=l)}return T}stand(e,t,n,r,i){let{life:a,tips:o,up:s,clock:c,skin:l,drawn:u}=this,{w:d,spacing:f,depth:p,base:m}=e,{feet:h}=l.ease,g=l.surge.value.x,_=this.mesh.instanceMatrix.array,y=this.heat.array,b=0,x=0,S=0;for(let l=0;l<t;l++){let t=W*s[l],C=a[t+ie],w=a[t+V],T=a[t+U],E=c+a[t+I]-a[t+R]*a[t+L]-a[t+z],D=Z(a[t+B],.06,.93),O=1;for(let s=0,l=G*a[t+re]|0;s<T;s++,l+=G){let k=!s,A=o[l+oe],j=o[l+se],M=E-o[l+ae];if(M<0||E>j)continue;let N=o[l+q]|0,P=o[l+q+1],F=o[l+q+2],I=k?C:v(p,N,d,P,F);if(I<.08){if(k)break;continue}let L=Z(we(p,d,o,l),.015,.25)*Z(I,.08,.28);k&&(O=Z(L,0,.57));let R=M/o[l+ce],z=E>A?Z(E,A,j):0,ee=1,B=0,V=0;R<2.1&&(ee=Z(R,0,1),B=Z(R,.52,1)*(1-Z(R,1,1.49))*n,V=Z(R,1.1,1.55)*(1-Z(R,1.55,2.1))*n);let H=D*L*(k?1:O)*ee*(1-z);if(H<.005)continue;let U=Math.sin(c*1.65+o[l+de]+.81*s)*n,re=1+.14*B-.047*V+.052*U+.16*g+r*(.25*B-.1*V+.061*U),ie=o[l+le],W=ie*o[l+ue]*H**.52*(1-.1*B+.09*z),G=w*(k?1:.86)*(.97+.03*U+.17*B)*Z(H,.11,.68),K=o[l+he],J=o[l+ge];b===64&&(this.raise(e,b,x,S),b=x=0);let Y=12*b++,_e=v(m,N,d,P,F);h[Y]=K/f-.5,h[Y+1]=J/f-.5,h[Y+2]=W*(1.09-.13*ee+.15*z)/f,h[Y+3]=Math.min(1,G),h[Y+4]=H,h[Y+5]=N,h[Y+6]=P,h[Y+7]=F;let X=ie*H*re*(k&&T>=5?1.245:1.14);if(i&&!this.inView(K,_e+I+.5*X,J,W+X+2))continue;h[Y+9]=K,h[Y+10]=J,h[Y+11]=_e,u[x++]=Y;let ye=o[l+fe]+(.048*U+.071*B-.045*V)*(1+.53*r),be=o[l+pe]*ye+a[t+te]*.17,xe=o[l+me]*ye+a[t+ne]*.17,Q=16*S,$=l+ve;_[Q]=o[$]*W,_[Q+1]=o[$+1]*W,_[Q+2]=o[$+2]*W,_[Q+3]=0,_[Q+4]=be*X,_[Q+5]=X,_[Q+6]=xe*X,_[Q+7]=0,_[Q+8]=o[$+3]*W,_[Q+9]=o[$+4]*W,_[Q+10]=o[$+5]*W,_[Q+11]=0,_[Q+12]=K,_[Q+14]=J,_[Q+15]=1,y[S++]=G}}return b&&this.raise(e,b,x,S),S}raise(e,t,n,r){let{skin:i,drawn:a}=this,{feet:o}=i.ease,s=this.mesh.instanceMatrix.array;i.crowns(t),e.tops(o,a,n);for(let e=0,t=16*(r-n)+13;e<n;e++,t+=16)s[t]=o[a[e]+11]}update(e,t,n,r=!1,i,a=e,o=!1,s=t,c=!1,l=!0,u=s,d){this.uniforms.uTime.value=t,this.uniforms.uField.value=n.field,this.uniforms.uTexel.value.set(1/n.w,1/n.d),this.active=c;let f=this.skin.surge.value;!c||!n.hasDepth?f.set(0,0):(f.x+=((o?.22:1)-f.x)*(r?1:1-Math.exp(-e*4.5)),o||(f.y+=e*f.x*.84));let p=o?0:f.x,m=1+.61*p;this.skin.begin(a*m);let h=r?1:1-Math.exp(-e*3.1*m),g=r?1:1-Math.exp(-e*4.8*m),_=r?1:1-Math.exp(-e*25*m),v=r?1:1-Math.exp(-e*2.35*m),y=r?1:1-Math.exp(-e*4.5);this.outflow.mesh.count=0;for(let e=0;e<this.vents.length;e++){let{x:r,z:i}=this.vents[e],a=ye(this.vents[e]);if(s+1e-8<a||n.sample(n.depth,r,i)<=.02)continue;p&&this.arcs.offer(r,i);let d=.5+.5*Math.sin(t*1.17+e*2.4);this.skin.crown(r,i,3.8,.78+.19*d,.5+.36*d),c&&n.hasDepth&&l&&!o&&u>0&&this.outflow.erupt(n,r,i,e,u,s-a)}this.outflow.finish(),n.hasDepth?r?this.clock=t:this.clock+=e*(o?.28:1+.55*p):this.clock=0;let b=+!o,x=n.shown;x.version!==this.seen&&this.gather(n,x),d?.planes.forEach(({normal:e,constant:t},n)=>this.planes.set([e.x,e.y,e.z,t],4*n));let S=this.grow(n,s,i,p>0,!!d,{rise:h,fall:g,flinchIn:_,flinchOut:v,follow:y}),C=this.stand(n,S,b,p,!!d);if(this.mesh.count=C,C)for(let e of[this.heat,this.mesh.instanceMatrix])e.clearUpdateRanges(),e.addUpdateRange(0,C*e.itemSize),e.needsUpdate=!0;this.skin.finish(),this.arcs.update(a,n,p>0)}},je=128,Me=e=>{let t=Math.sin(e*72.719+23.17)*43758.5453;return t-Math.floor(t)},Ne=class{spots=[];xyz=new e(new Float32Array(384),3).setUsage(t);param=new e(new Float32Array(384),3).setUsage(t);geo=new s().setAttribute(`position`,this.xyz).setAttribute(`fx`,this.param);mat=new m({transparent:!0,depthWrite:!1,uniforms:{uPixels:{value:1}},vertexShader:`
      attribute vec3 fx; uniform float uPixels; varying vec3 vFx;
      void main(){vFx=fx;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(fx.y*uPixels*projectionMatrix[1][1]/max(1.,-p.z),1.,56.);}
    `,fragmentShader:`
      varying vec3 vFx;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;float a;vec3 c;
        if(vFx.x<1.5){
          a=exp(-dot(p,p)*9.)+.36*exp(-dot(p,p)*3.);
          c=mix(vec3(1.,.092,.031),vec3(1.,.75,.16),exp(-dot(p,p)*20.));
        }else if(vFx.x<2.5){
          float stroke=abs(p.y-.34*sin(p.x*7.+vFx.z*7.)-.13*sin(p.x*18.));
          a=(exp(-stroke*20.)+.28*exp(-stroke*6.))*(1.-smoothstep(.49,.98,abs(p.x)));
          c=mix(vec3(.48,.91,.12),vec3(1.,1.,.54),exp(-stroke*14.));
        }else{
          a=.23*exp(-(p.x*p.x*2.7+p.y*p.y*9.5))*(1.-smoothstep(.60,1.,length(p)));
          c=vec3(.76,.87,1.);
        }
        gl_FragColor=vec4(c,a*abs(vFx.z));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});mesh=new n(this.geo,this.mat);constructor(){this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1}seed(e,t,n,r){if(this.spots.length=0,e)for(let i=0,a=0;a<e.length;i++,a+=n)for(let o=a+(r?r.lo[i]:0),s=a+(r?r.hi[i]:n-1);o<=s;o++){let r=e[o];!r||t[o]<.06||Me(o)>.145||(t[o]<.25||o%n===0||o%n===n-1||!t[o-1]||!t[o+1]||!t[o-n]||!t[o+n]||r===_.pyro||Me(o+44)<.3)&&this.spots.push(o,r)}}update(e,t,n,r){if(this.mesh.visible=!r&&this.spots.length>0,!this.mesh.visible)return;let i=0,a=this.spots.length/2,o=Math.max(1,Math.ceil(a/je));for(let t=0;t<o&&i<je;t++)for(let r=t;r<a&&i<je;r+=o){let t=this.spots[2*r],a=this.spots[2*r+1],o=Me(t+33),s=(e*(a===_.electro?1.7:a===_.pyro?.52:.3)+o*13)%1,c=a===_.electro?Math.max(0,1-s*8)*(.44+.51*o):Math.sin(s*Math.PI)**2;if(c<.034)continue;let l=(t%n.w+.5)*n.spacing,u=(Math.floor(t/n.w)+.5)*n.spacing,d=(o-.5)*s,f=a===_.pyro?.18+s*1.25:a===_.cryo?.12+s*.28:.2+.14*o;this.xyz.setXYZ(i,l+d,n.topAt(l,u)+f,u+d*.48),this.param.setXYZ(i,a,a===_.cryo?1.62+s*.52:a===_.electro?.49+o*.28:.11+o*.135,c),i++}this.mat.uniforms.uPixels.value=t,this.xyz.needsUpdate=this.param.needsUpdate=!0,this.geo.setDrawRange(0,i),this.mesh.visible=i>0}};function Pe(e,t,n){let r=new c(14,14);r.rotateX(-Math.PI/2);let i=new m({transparent:!0,depthWrite:!0,vertexShader:`varying vec2 p; void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec2 p;
      vec2 h(vec2 v){return fract(sin(vec2(dot(v,vec2(91.4,127.1)),dot(v,vec2(63.3,217.2))))*17641.304);}
      void main(){
        float rim=length(p)+.37*sin(2.2*p.x+.8*p.y)+.27*sin(2.9*p.y);
        if(rim>6.70)discard;
        vec2 u=p*.55,b=floor(u),f=fract(u); float d1=9.,d2=9.;vec2 cell=vec2(0.);
        for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
          vec2 n=vec2(float(i),float(j));vec2 d=n+h(b+n)-f;
          float d0=dot(d,d);
          if(d0<d1){d2=d1;d1=d0;cell=h(b+n);}else d2=min(d2,d0);
        }
        float crack=1.-smoothstep(.005,.057,d2-d1);
        float dust=h(floor(p*95.)).y;
        float snow=smoothstep(5.3,6.6,rim)*.95+smoothstep(.66,1.,sin(p.x*.9)*sin(p.y*.82))*.38;
        vec3 ice=mix(vec3(.29,.64,.85),vec3(.65,.83,.94),cell.x);
        ice=mix(ice,vec3(.90,.96,1.),.43*crack+snow*(1.-.43*crack));
        gl_FragColor=vec4(ice*(.95+.08*dust),1.-smoothstep(6.48,6.70,rim));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),o=new a(r,i);return o.position.set(e,t+.048,n),o.renderOrder=1,o}var Fe=96,Ie=.34,Le=384,Re=()=>new o(new Float32Array(Le*4),4).setUsage(t),ze=e=>Math.max(0,Math.min(1,e)),Be=e=>Math.imul(e^e>>>11,0x9e3779b1)>>>0;function Ve(){return new m({transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 anchor, effect;
      attribute float liquid;
      varying vec2 p;
      varying vec4 cue;
      varying float ink;
      void main(){
        p=position.xy;
        cue=effect;
        ink=liquid;
        vec4 eye=modelViewMatrix*vec4(anchor.xyz,1.);
        float span=max(.001,-2.*eye.z/projectionMatrix[1][1]);
        float size=anchor.w*clamp(span/58.,1.,1.48);
        if(effect.x<.5||effect.x>2.5){
          vec2 axis=vec2(cos(effect.w),sin(effect.w));
          vec2 shift=size*(axis*p.x+vec2(axis.y,-axis.x)*p.y*(effect.x<.5?.54:1.));
          eye+=modelViewMatrix*vec4(shift.x,0.,shift.y,0.);
        }else{
          float squash=.82+.18*smoothstep(.04,.44,effect.z);
          eye.xy+=size*p*(effect.x<1.5?vec2(1.,squash):vec2(.42,1.));
        }
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec2 p;
      varying vec4 cue;
      varying float ink;
      void main(){
        float t=cue.z;
        vec3 body=vec3(.055,.54,.56), glint=vec3(.85,1.,1.);
        if(ink>2.5){body=vec3(.16,.29,.88);glint=vec3(.83,.88,1.);}
        else if(ink>1.5){body=vec3(.01,.47,.35);glint=vec3(.82,.98,.18);}
        else if(ink>.5){body=vec3(.97,.02,.14);glint=vec3(1.,.51,.055);}
        vec3 tint;
        float alpha;
        if(cue.x<.5){
          // A broken meniscus curls round the base. Draw the film as
          // small overlapping arcs instead of one solid glowing puddle.
          float curl=.29*sin(t+p.x*4.)+.11*sin(p.x*11.-t);
          vec2 at=vec2(p.x,p.y+curl);
          float d=length(at*vec2(1.,1.4));
          float edge=1.-smoothstep(.0,.32,abs(d-.43));
          float froth=smoothstep(-.4,.72,sin(5.*p.x+t)+.36*cos(t*2.+at.y));
          float lace=1.-smoothstep(.36,.88,d);
          tint=mix(body,glint,.24+.48*froth);
          float bead=length(at-vec2(.43*sin(t),.27));
          float fleck=1.-smoothstep(.04,.18,abs(bead-.19));
          alpha=(.09+.51*froth)*(.31*lace+.47*edge)+.24*fleck;
        }else if(cue.x<1.5){
          vec2 q=p;
          q.x+=.052*sin(t*8.+p.y*4.)*(1.-abs(p.x));
          float r=length(q);
          float aa=clamp(fwidth(r)*.57,.026,.29);
          float film=1.-smoothstep(.82-aa,.82+aa,r);
          float rim=smoothstep(.55-aa,.81,r);
          float sky=smoothstep(.17,.79,q.y-q.x*.46);
          float bounce=smoothstep(.29,.83,q.x*.61-q.y);
          float crescent=(1.-smoothstep(.025,.11+aa,abs(r-.64)))*sky;
          float sun=1.-smoothstep(.015,.16+aa,length(q-vec2(-.34,.42)));
          float pin=1.-smoothstep(.0,.079+aa,length(q-vec2(.46,-.36)));
          float split=smoothstep(.71,.95,t);
          float cracks=smoothstep(-.4,.46,sin(5.*atan(q.y,q.x+.0001)+t*7.));
          tint=mix(body,glint,.24+.65*max(sky,bounce));
          tint+=vec3(.91,.96,1.)*(.46*crescent+.82*sun+.52*pin);
          alpha=film*clamp(.042+rim*(.36+.56*bounce)+crescent+sun+pin,0.,1.)*mix(1.,cracks,split);
        }else if(cue.x>2.5){
          // A disappearing bubble leaves a broken capillary ring at its
          // foot. Fade before the ring reaches the edge of the quad.
          float r=length(p);
          float angle=atan(p.y,p.x+.0001);
          float arc=smoothstep(-.46,.57,sin(3.*angle+.9)+.53*cos(5.*angle));
          float aa=clamp(fwidth(r),.025,.18);
          float line=1.-smoothstep(.0,.051+aa,abs(r-(.29+.48*t)));
          tint=mix(body,glint,.65+.21*arc);
          alpha=line*(.17+.77*arc);
        }else{
          float curl=p.x+.22*sin(p.y*3.-t*4.);
          float width=.49+.18*p.y;
          alpha=(1.-smoothstep(.0,width,abs(curl)))*(1.-smoothstep(.22,1.,abs(p.y)));
          tint=glint;
        }
        gl_FragColor=vec4(tint,alpha*cue.y);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}var He=class{mesh;stats={cells:0,foam:0,bubbles:0,wisps:0};anchor=Re();effect=Re();liquid=new o(new Float32Array(Le),1).setUsage(t);active=new Map;strongest=new Map;order=[];fading=[];free=Array.from({length:Fe},()=>({x:0,z:0,angle:0,seed:0,born:0,last:0,dose:0,liquid:0}));last=-1;calm=!1;used=0;constructor(e){let t=new i;t.setAttribute(`position`,new r([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute(`anchor`,this.anchor),t.setAttribute(`effect`,this.effect),t.setAttribute(`liquid`,this.liquid),t.instanceCount=0,this.mesh=new a(t,Ve()),this.mesh.name=`Water cancellation seam`,this.mesh.visible=this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,e.add(this.mesh)}stamp(e,t,n,r,i,a,o,s,c=0){this.liquid.setX(this.used,e),this.anchor.setXYZW(this.used,t,n,r,i),this.effect.setXYZW(this.used++,a,o,s,c)}read(e,t,n,r,i){let{w:a,d:o,spacing:s}=n,c=Math.max(.68,s),l=Math.ceil(a*s/c),u=this.last>=0&&e>this.last?e-this.last:1/30,d=1/(s*s*u),{strongest:f,order:p,fading:m}=this;f.clear(),p.length=m.length=0;for(let e=0;e+2<t.length;e+=3){let n=t[e],r=t[e+1],u=t[e+2];if(!(u>0)||!Number.isFinite(u)||!Number.isInteger(n)||!Number.isInteger(r)||n<0||r<0||n>=a*o||r>=a*o)continue;let d=(n%a+r%a+1)*.5*s,m=(Math.floor(n/a)+Math.floor(r/a)+1)*.5*s,h=4*(Math.floor(d/c)+l*Math.floor(m/c))+(i?.[e/3]??0),g=f.get(h);if(g===void 0)p.push(h);else if(u<t[g+2]||u===t[g+2]&&n>=t[g])continue;f.set(h,e)}if(p.length>Fe){p.sort((e,t)=>Be(e)-Be(t));for(let e=Fe;e<p.length;e++)f.delete(p[e]);p.length=Fe}for(let e of this.active.keys())f.has(e)||m.push(e);if(m.length+p.length>Fe){m.sort((e,t)=>this.active.get(e).last-this.active.get(t).last);for(let e=0;e<m.length+p.length-Fe;e++)this.free.push(this.active.get(m[e])),this.active.delete(m[e])}for(let n of p){let i=f.get(n),o=t[i],c=t[i+1],l=c%a-o%a,p=Math.floor(c/a)-Math.floor(o/a),m=(o%a+.5+l*.5)*s,h=(Math.floor(o/a)+.5+p*.5)*s,g=this.active.get(n);if(!g)g=this.free.pop(),g.born=e,g.seed=Be((n>>>2)+17+n%4*131)/4294967296,g.liquid=n%4,g.x=m,g.z=h,this.active.set(n,g);else{let e=r?1:1-Math.exp(-u*29);g.x+=(m-g.x)*e,g.z+=(h-g.z)*e}g.last=e,g.dose=t[i+2]*d,g.angle=l?Math.PI/2:p?0:g.seed*Math.PI}}update(e,t,n,r,i,a){if(e===this.last&&this.calm===i)return;for(let[t,n]of this.active)(e<this.last||e-n.last>=Ie)&&(this.active.delete(t),this.free.push(n));e!==this.last&&t?.length&&this.read(e,t,n,i,a),this.last=e,this.calm=i,this.used=0;let o=this.stats;o.cells=this.active.size,o.foam=o.bubbles=o.wisps=0;for(let t of this.active.values()){let{x:a,z:s,seed:c,liquid:l}=t,u=e-t.born,d=1-h.smoothstep(e-t.last,.065,Ie),f=ze(Math.sqrt(t.dose/.375)),p=(.66+.34*f)*d,m=Math.max(n.topAt(a,s),r.topAt(a,s))+.078;if(!Number.isFinite(m))continue;let g=c*6.28+(i?0:u*(4.4+1.73*c));if(this.stamp(l,a,m,s,(.25+.29*c)*(.74+.26*f),0,p,g,t.angle),o.foam++,i)continue;let _=(.62+.55*c)*(l?1.24:1),v=(u+Math.abs(c-.5)*1.82*_)%_,y=Math.sin(c*103.7),b=t.angle+y*.71,x=(.42+.074*y)*(l?1.14:1);for(let n=0;n<(y>.25?2:1);n++){let r=v-n*(.093+.084*c),i=r/(n?.24+.074*y:x);if(i<0||i>=1||e-r>t.last+.035)continue;let u=(n?.079:.132+.058*Math.cos(c*51.7))*(.91+.26*f)*(l?1.16:1)*(.54+.51*h.smoothstep(i,0,.49)+.23*ze((i-.75)*5)),d=(n?-.18:.16)*y+.12*Math.sin(g+i*4.3),_=.123*Math.cos(83*c)+.12*y*i,S=u*.56+i*(.26+.43*c)*(l?.72:1),C=p*(1-h.smoothstep(i,.79,1));this.stamp(l,a+Math.cos(b)*d-Math.sin(b)*_,m+S,s+Math.sin(b)*d+Math.cos(b)*_,u,1,C,i),o.bubbles++}let S=(v-.82*x)/.23;if(S>0&&S<1&&e-v<=t.last+.035){let e=(.28+.17*f)*(l?.84:1);this.stamp(l,a,m-.02,s,e,3,p*.63*Math.sin(S*Math.PI),S,b)}else if(c<.14&&v>.105&&v<.61&&e-v<=t.last+.035){let e=(v-.105)/.505;this.stamp(l,a+.11*e,m+.29+.73*e,s,.31+.19*e,2,.19*p*Math.sin(e*Math.PI),e),o.wisps++}}if(this.mesh.visible=this.used>0,this.mesh.geometry.instanceCount=this.used,this.used)for(let e of[this.anchor,this.effect,this.liquid])e.clearUpdateRanges(),e.addUpdateRange(0,this.used*e.itemSize),e.needsUpdate=!0}};export{Ae as i,Ne as n,Pe as r,He as t};