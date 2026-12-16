import{Dt as e,F as t,K as n,Kt as r,M as i,Mt as a,N as o,R as s,U as c,V as l,Xt as u,Zt as d,b as f,bn as p,bt as m,f as h,fn as g,gn as _,gt as v,h as y,ht as b,i as x,mn as ee,mt as S,pt as C,u as w,v as T,w as E}from"./three.module-BPJUeKdQ.js";import{t as D}from"./RoundedBoxGeometry-CJT2W8jl.js";import{Q as O,Z as k,ct as A,ft as te,mt as ne,pt as re}from"./lake-site-ZIUXb6DA.js";import{V as j,at as M}from"./tuning-qc6YZJId.js";import{l as ie,n as ae,o as oe,s as se,t as N,u as ce}from"./indigo-grid-5amFsx34.js";import{t as le}from"./canvas-lab-BDtrm_U_.js";import{_ as ue,a as de,f as fe,g as pe,h as P,m as me,o as F,p as he,t as ge,u as I}from"./pines-BXk5MO-I.js";var _e=new D(1,1,1,1,.072);_e.computeVertexNormals();var ve={value:0};function ye(e){ve.value+=e}var be=new u({uniforms:{phase:ve},vertexShader:`
    varying vec3 local, nrm, sight, inward;
    varying float seed;
    void main(){
      mat4 frame=modelViewMatrix;
      seed=.37;
      #ifdef USE_INSTANCING
        frame*=instanceMatrix;
        seed=fract(dot(instanceMatrix[3].xyz,vec3(54.7,31.29,11.1)));
      #endif
      local=position;
      vec4 view=frame*vec4(position,1.);
      mat3 axes=mat3(normalize(frame[0].xyz),normalize(frame[1].xyz),normalize(frame[2].xyz));
      nrm=normalize(axes*normal);
      sight=normalize(-view.xyz);
      inward=-sight*axes;
      gl_Position=projectionMatrix*view;
    }`,fragmentShader:`
    varying vec3 local, nrm, sight, inward;
    varying float seed;
    uniform float phase;
    float hash(vec2 p){
      vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
      v+=dot(v,v.yzx+33.33);
      return fract((v.x+v.y)*v.z);
    }
    float noise2(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    float mist(vec2 q){
      mat2 spin=mat2(1.63,1.31,-1.31,1.63);
      return .54*noise2(q)+.26*noise2(spin*q)+.14*noise2(spin*spin*q)+.06*noise2(q*15.3);
    }
    float stars(vec2 p,float density,float threshold){
      vec2 uv=p*density,id=floor(uv);
      float t=hash(id);
      vec2 d=abs(fract(uv)-(.16+.68*vec2(hash(id+9.),hash(id-3.))));
      float px=clamp(fwidth(uv.x)+fwidth(uv.y),.016,1.);
      float spark=1.-smoothstep(.0,.046+px*.35,length(d));
      float streak=exp(-min(d.x,d.y)*63.-max(d.x,d.y)*9.);
      return step(threshold,t)*(spark+.84*step(.91,t)*streak)*(.83+.17*sin(phase*2.+53.*t))/(1.+px*1.6);
    }
    void main(){
      vec3 normal=normalize(nrm),view=normalize(sight);
      vec3 a=abs(local);
      float largest=max(a.x,max(a.y,a.z)),smallest=min(a.x,min(a.y,a.z));
      float edge=a.x+a.y+a.z-largest-smallest;
      // The two depth samples shift independently as the camera orbits.
      vec3 p=local+.20*inward;
      vec2 q=vec2(p.x-.55*p.z,p.y+.36*p.z);
      float gas=mist(q*4.4+seed*3.1);
      float billow=mist(q*11.4+gas*2.7+seed*7.);
      float stream=q.y-.19-.35*abs(q.x+.12)+.32*(gas-.48)+.09*(billow-.5);
      float hot=exp(-abs(stream)*39.);
      float haze=exp(-abs(stream)*4.7);
      float pink=smoothstep(-.4,.06,q.x+gas*.19);
      vec3 col=mix(vec3(.006,.003,.055),vec3(.043,.006,.173),gas);
      col+=mix(vec3(.01,.29,1.17),vec3(.61,.064,.94),pink)*(haze*(.11+billow*billow*1.2)+hot*(.08+gas*.67));
      col+=vec3(.067,.016,.15)*smoothstep(.0,.57,local.y+.36*local.x);
      float sparkle=stars(q+seed,6.1,.81)+.67*stars(q+.24*inward.xy,21.,.85);
      col+=vec3(.95,.83,1.)*sparkle;
      // Reflect a small strip of the sky on the cut top, not a milky overlay.
      float sky=smoothstep(.15,.86,normal.y);
      col=col*(.76+.33*normal.z)+vec3(.028,.014,.078)*sky;
      float aa=clamp(fwidth(edge)*.66,.004,.046);
      float facets=smoothstep(.425-aa,.435+aa,edge);
      float rim=1.-smoothstep(.0,aa+.006,abs(edge-.428));
      float core=1.-smoothstep(.0,aa+.002,abs(edge-.383));
      float flash=pow(max(0.,dot(normal,normalize(vec3(-.44,.68,.67)))),14.);
      float tip=smoothstep(.34,.48,smallest);
      float sheen=facets*(.073+.303*sky+.184*gas+flash*.72);
      col+=vec3(.68,.31,1.)*(sheen+.30*rim+.071*core);
      col+=vec3(1.,.68,.92)*(tip*(.58+flash)+.62*rim*sky+flash*.18);
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});function xe(){let e=new b(_e,be);return e.userData.indigoShared=!0,e}var Se=new m({vertexColors:!0,side:2,roughness:.83}),Ce=new u({uniforms:{phase:ve},transparent:!0,blending:2,depthWrite:!1,side:2,vertexShader:`
    varying vec2 uv0;
    varying float kind;
    void main(){
      uv0=uv*2.-1.;vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
      kind=instanceMatrix[1][1];
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`
    varying vec2 uv0;
    varying float kind;
    uniform float phase;
    void main(){
      float r=length(uv0);
      float soft=pow(max(0.,1.-r),2.);
      float rays=exp(-min(abs(uv0.x),abs(uv0.y))*31.-r*2.8);
      float pulse=.79+.21*sin(phase*2.+kind*63.);
      vec3 light=kind>.5?vec3(.134,.021,.41)*soft:vec3(.95,.74,1.)*(soft*.29+rays*2.4);
      gl_FragColor=vec4(light*pulse,1.);
      #include <colorspace_fragment>
    }`}),we=new a(1,1);function Te(e){e.removeFromParent(),e.traverse(e=>{e instanceof n&&e.dispose(),e instanceof b&&!e.userData.indigoShared&&e.geometry.dispose()})}function Ee(e,r){let a=new s;a.name=`Indigo Bloom / wall deposits`;let o=O(e,r);for(let e of r){let r=[],s=[],c=[],l=[],u=(e,t,n,r)=>{c.push(...e,...t,...n);let i=new T(r);for(let e=0;e<3;e++)l.push(i.r,i.g,i.b)};for(let{wall:t,pocket:n,i:a,low:c,high:l}of o){if(t.vein!==e)continue;let{x:o,z:d,dx:f,dz:m}=t,h=Math.abs(m),g=Math.abs(f),_=new S().makeRotationY(Math.atan2(f,m));_.setPosition(o+.5+f*.5,0,d+.5+m*.5);let v=(e,t,n)=>[o+.5+f*(.5+n)+h*e,t,d+.5+m*(.5+n)+g*e],y=(e,t,n,r,a,o,s,c=0,l=0,u=0)=>{let d=new S().makeRotationFromEuler(new i(c,l,u));d.scale(new p(a,o,s)),d.setPosition(t*(m-f),n,r),e.push(d.premultiply(_))},{centre:b,height:x,outline:ee}=n,w=o*31.7+d*13.4,T=e=>.5+.5*Math.sin(w+e*71.52),E=Math.min(1,(l-c)/1.94);for(let e of[-1,1]){let t=[-.5,-.31-T(e)*.13,.09-T(e+2)*.23,.27+T(e+3)*.1,.5].map((t,r)=>{let i=ee(t,e),a=e*E,o=r===0||r===4,s=o&&n.depth(t,b)<.03?-.016:(e<0?.215:.093)*(o?.73:.51+.52*T(r+e)),u=(o?.185:.125+.147*T(r+e*3))*a,d=e=>C.clamp(e,c+.02,l-.03);return[v(t,d(i+u),-.045),v(t,d(i+u*.45),s),v(t,d(i-.041*a),s+.019),v(t,d(i-.3*a),-.241)]});for(let n=1;n<t.length;n++){let r=t[n-1],i=t[n],a=T(n)>.5?`#cc7950`:`#e08e5f`;u(r[0],r[1],i[1],a),u(r[0],i[1],i[0],`#cd6841`),u(r[1],i[1],r[2],e>0?`#ab503c`:`#ffb877`),u(i[1],r[2],i[2],e>0?`#954438`:`#e99065`),u(r[2],i[2],i[3],e>0?`#542441`:`#804468`),u(r[2],r[3],i[3],`#623260`)}}for(let e of[-1,1]){let t=T(20+e)>.4?1:-1,n=(.09+T(8+e)*.12)*t,r=ee(n,e),i=(e>0?l-r:r-c)-.111;if(i<.3)continue;let a=[0,.23,.49,.59,1].map((a,o)=>{let s=n+t*[0,.023,.121,.042,.213][o],c=r+e*a*Math.min(.789,i),l=(1-a)*.031;return[v(s-l,c,.049),v(s+l,c,.049),v(s+l*1.72,c,.049)]});for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e];u(t[0],t[1],n[1],`#672f35`),u(t[0],n[0],n[1],`#71303a`),u(t[1],t[2],n[2],`#f49b5c`),u(t[1],n[2],n[1],`#f49b5c`)}}let D=a%2==0,O=b+(D?-.09:.06)*E,k=(D?.14:-.05)+.1*(T(4)-.5),A=(D?.865:.52)*E,te=D?.23:-.31;y(r,k,O,D?.16:.09,A,A,A,-.2,.12+.17*T(5),te),y(s,k,b,.213,1.78*E,1.78*E,1),D&&y(s,k+A*.292,O+.648*A,.225+A*.56,.35*E,.356*E,1);for(let e=0;e<6;e++){let t=e%2==0?-1:1,n=e===0?D?-.32:.33:e===1?-.24:T(8+e)*.798-.399,i=e<2?b+(e===0?D?.18:.14:.46)*x:ee(n,t)-t*(.091+.012*T(e))*E,a=(e===0?D?.337:.39:e===1?.24:.08+T(14+e)*.118)*E,o=e<2?.029:t<0?.097:.022;y(r,n,i,o,a,a,a,-.09-T(e+17)*.4,T(e+6)*.55-.17,T(e)*.85-.4),e===0&&!D&&y(s,n-.142*E,i+.158*E,o+.26*E,.17*E,.21*E,1)}}if(!r.length)continue;let d=new h;d.setAttribute(`position`,new t(c,3)),d.setAttribute(`color`,new t(l,3)),d.computeVertexNormals();let f=new b(d,Se);f.receiveShadow=!0,f.castShadow=!0,a.add(f);function m(e,t,r){let i=new n(e,t,r.length);r.forEach((e,t)=>i.setMatrixAt(t,e)),i.userData.indigoShared=!0,i.castShadow=t===be,a.add(i)}m(_e,be,r),m(we,Ce,s)}return a}var L=(e,t=.37,n=.1)=>new m({color:e,roughness:t,metalness:n}),R=L(`#fff1d9`,.27),De=L(`#00b8bc`,.22,.14),Oe=L(`#9251d2`,.33),ke=L(`#5dedd1`,.23),z=L(`#146b7b`),Ae=L(`#ff5930`,.26),B=L(`#27314c`,.48),V=L(`#ffbf16`,.27),je=L(`#fffdf3`),H=L(`#a5a9bd`,.31,.53),U=L(`#666a86`,.31,.32),Me=L(`#181d34`,.67,.02),Ne=L(`#586079`,.59),Pe=L(`#e1b8ff`,.29),Fe=L(`#ce8ef9`,.31),Ie=new e(1,0),Le=new v({color:new T(.72,.36,1.08),transparent:!0,opacity:.76,depthWrite:!1}),Re=new m({color:`#d5b8ff`,emissive:`#8770f6`,emissiveIntensity:.65,roughness:.28}),ze=new u({transparent:!0,depthWrite:!1,vertexShader:`
    varying vec3 n,v; varying vec2 pt;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      n=normalMatrix*normal;v=-p.xyz;pt=uv;
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`
    varying vec3 n,v; varying vec2 pt;
    void main(){
      vec3 a=normalize(n);
      float rim=1.-abs(dot(a,normalize(v)));
      float ends=pow(abs(pt.y-.5)*2.,5.);
      float stripe=1.-smoothstep(.022,.069,abs(a.x+.66));
      stripe+=.64*(1.-smoothstep(.012,.029,abs(a.x-.76)));
      stripe*=smoothstep(.13,.23,pt.y)*(1.-smoothstep(.77,.89,pt.y));
      vec3 tint=mix(vec3(.26,.64,.96),vec3(.70,.40,1.),ends);
      gl_FragColor=vec4(mix(tint,vec3(.98,1.,1.),stripe),.075+.38*rim*rim+.27*ends+.51*stripe);
      #include <colorspace_fragment>
    }`}),Be=new m({vertexColors:!0});Be.onBeforeCompile=e=>{e.vertexShader=`varying vec2 coat;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
coat=uv;`),e.fragmentShader=`varying vec2 coat;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=coat.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=coat.y;`).replace(`#include <opaque_fragment>`,`
      // A soft studio strip across the sun-facing shoulders helps the satin
      // read from the play camera even on the shaded side of the cliff.
      float sheen=1.-smoothstep(.23,.64,coat.x);
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      float shine=pow(max(0.,dot(normal,normalize(vec3(-.44,.68,.77)))),24.);
      outgoingLight+=diffuseColor.rgb*(.087+.105*sheen)+vec3(.80,.91,1.)*sheen*(.084*edge+.335*shine);
      #include <opaque_fragment>
    `)};function Ve(e){let n=[],r=[],i=[],a=[];e.traverse(e=>{if(!(e instanceof b))return;if(!(e.material instanceof m))throw Error(`Only solid Indigo parts can be batched`);let t=e.material,o=e.geometry,s=t.color;e.updateWorldMatrix(!0,!1),o.applyMatrix4(e.matrixWorld);let c=o.getAttribute(`position`),l=o.getAttribute(`normal`);for(let e=0;e<(o.index?.count??c.count);e++){let u=o.index?.getX(e)??e;n.push(c.getX(u),c.getY(u),c.getZ(u)),r.push(l.getX(u),l.getY(u),l.getZ(u)),i.push(s.r,s.g,s.b),a.push(t.roughness,t.metalness)}o.dispose()});let o=new h;o.setAttribute(`position`,new t(n,3)),o.setAttribute(`normal`,new t(r,3)),o.setAttribute(`color`,new t(i,3)),o.setAttribute(`uv`,new t(a,2));let s=new b(o,Be);return s.castShadow=!0,s.receiveShadow=!0,s}function W(e,t,n,r,i,a){let o=new b(t,n);return o.position.set(r,i,a),o.castShadow=!n.transparent,o.receiveShadow=!0,e.add(o),o}function G(e,t,n,r,i,a=0,o=0,s=0,c=Math.min(.09,n*.22,t*.22,r*.22)){return W(e,new D(t,n,r,c>.13?3:1,c),i,a,o,s)}function K(e,t,n,r,i=0,a=0,o=0){return W(e,new E(t,t,n,t>.28?32:16),r,i,a,o)}function He(e,t,n,r,i,a,o){return W(e,new g(t,n,8,36),r,i,a,o)}function Ue(e){let t=new d;t.moveTo(-.92,0),t.lineTo(-.92,.38),t.quadraticCurveTo(-.92,.94,-.39,.94),t.lineTo(.38,.94),t.quadraticCurveTo(.92,.94,.92,.38),t.lineTo(.92,-.04),t.lineTo(.66,-.04),t.lineTo(.66,.34),t.quadraticCurveTo(.66,.69,.34,.69),t.lineTo(-.34,.69),t.quadraticCurveTo(-.66,.69,-.66,.36),t.lineTo(-.66,0),W(e,new o(t,{depth:.26,bevelSegments:3,bevelSize:.052,bevelThickness:.052,curveSegments:8}),V,.1,2.606,-.16).rotation.y=-.37;let n=G(e,.57,.35,.55,B,-.65,2.515,-.31);n.rotation.y=-.37,K(e,.184,.13,U,-.914,2.551,-.31).rotation.z=Math.PI/2;for(let[t,n,r,i]of[[.56,.226,.32,V],[.739,.151,.078,U],[.79,.106,.059,H]])K(e,n,r,i,.84,2.721,t).rotation.x=Math.PI/2}function We(e,t){let n=new s,i=new s;G(n,3.72,.23,3.65,B,0,.135,0,.11),G(n,3.53,.125,3.42,U,0,.227,0,.06),G(n,3.35,.105,3.27,Me,0,.281,0);for(let e of[-1.57,1.57])for(let t of[-1.55,1.55])G(n,.51,.23,.49,R,e,.226,t,.105),K(n,.118,.043,U,e,.352,t),G(n,.13,.025,.029,B,e,.38,t).rotation.y=e*t*.32;e.add(Ve(n)),G(i,3.16,.41,2.7,B,.02,.47,-.02,.198),G(i,2.02,.72,2.54,z,-.51,.75,-.1,.28);let a=G(i,1.97,1.94,2.35,De,-.52,1.37,-.1,.436),o=a.geometry.getAttribute(`position`);for(let e=0;e<o.count;e++){let t=1-.145*C.smoothstep(o.getY(e),-.38,.99);o.setXYZ(e,o.getX(e)*t,o.getY(e),o.getZ(e)*t)}a.geometry.normalizeNormals(),G(i,1.32,.19,1.48,z,-.55,2.23,-.15,.093),G(i,1.34,.29,1.52,R,-.55,2.287,-.15,.14),G(i,.87,.82,1.7,R,-1.15,.96,-.04,.22);for(let e of[.79,.99,1.19])G(i,.053,.092,.66,B,-1.59,e,.12,.026);for(let e of[-1.065,-.25])K(i,.096,.06,H,e,.81,1.115).rotation.x=Math.PI/2,G(i,.13,.029,.03,U,e,.81,1.146).rotation.z=.73;let c=new s;c.position.set(-.65,1.437,1.075),c.rotation.x=-.37,i.add(c),K(c,.514,.195,z,0,0,-.045).rotation.x=Math.PI/2,K(c,.482,.149,V,0,0,.033).rotation.x=Math.PI/2,He(c,.438,.057,V,0,0,.115),K(c,.396,.063,je,0,0,.087).rotation.x=Math.PI/2;for(let[e,t,n]of[[Ae,.23,.7],[V,.93,.91],[De,1.84,1.07]])W(c,new r(.265,.33,24,1,t,n),e,0,0,.122);for(let e=0;e<7;e++){let t=.23+e*.447;G(c,.021,.109,.008,B,.3*Math.cos(t),.3*Math.sin(t),.13).rotation.z=t-Math.PI/2}K(c,.083,.05,Ae,0,0,.166).rotation.x=Math.PI/2,K(c,.037,.026,H,0,0,.193).rotation.x=Math.PI/2;for(let e of[-.187,.187])K(c,.029,.018,U,e,-.18,.124).rotation.x=Math.PI/2;for(let e of[-.076,0,.076])G(c,.046,.023,.009,z,e,-.21,.121);let l=new s,u=new s;l.position.copy(c.position),l.rotation.copy(c.rotation),t.add(l),l.add(u);let d=W(u,new f(.053,.302,8),Ae,0,.15,.166);d.castShadow=!1,u.rotation.z=-.66,Ue(i);let m=[new p(-1.22,1.86,.52),new p(-1.58,1.91,.54),new p(-1.733,1.97,.16),new p(-1.62,2.08,-.64),new p(-1.24,2.08,-1.38),new p(-.96,2.01,-1.94)],h=new y(m),_=new p(0,0,1);W(i,new ee(h,36,.245,16,!1),Oe,0,0,0);for(let[e,t,n]of[[-1.27,.382,z],[-1.4,.33,B]])K(i,t,.16,n,e,1.86,.52).rotation.z=Math.PI/2;let b=Re.clone(),x=[];for(let e=1;e<=12;e++){let n=e/13,r=h.getPointAt(n),i=W(t,new g(.23,.069,8,18),e%3?Oe:Fe,r.x,r.y,r.z);i.quaternion.setFromUnitVectors(_,h.getTangentAt(n).normalize()),x.push(i)}let S=new s;S.position.copy(m[5]),t.add(S),K(S,.414,.17,R,0,0,.065).rotation.x=Math.PI/2,K(S,.355,.11,U,0,0,-.026).rotation.x=Math.PI/2,He(S,.288,.053,b,0,0,-.095).castShadow=!1,G(i,1.64,.57,1.95,R,.96,.676,.28,.256),G(i,1.17,.23,1.25,B,1,.594,1.32,.109),G(i,.82,.06,1.1,Ne,1,.689,1.4);for(let e=0;e<5;e++)G(i,.83,.021,.039,Me,1,.727,.98+e*.206);for(let e of[.5,1.5])G(i,.164,.3,1.01,De,e,.633,1.45,.077),G(i,.117,.075,.92,H,e,.773,1.41),K(i,.128,.21,H,e,.599,1.806).rotation.z=Math.PI/2,K(i,.075,.221,V,e,.599,1.806).rotation.z=Math.PI/2;let w=.36;for(let[e,t,n,r]of[[.7,.2,.87,U],[.656,.075,.978,H],[.656,.077,2.18,H],[.699,.147,2.266,U],[.671,.159,2.39,R],[.511,.129,2.519,R],[.299,.091,2.611,B]])K(i,e,t,r,1,n,w);for(let[e,t,n]of[[.626,2.401,R],[.468,2.532,R],[.631,.932,U]])He(i,e,.057,n,1,t,w).rotation.x=Math.PI/2;for(let e of[.583,1.417])G(i,.098,1.2,.105,U,e,1.57,-.105);t.add(Ve(i));let D=W(t,new E(.61,.61,1.16,40,1,!0),ze,1,1.575,w);D.renderOrder=5;let O=new s;O.position.set(1,1.004,w),t.add(O);let k=new s;K(k,.51,.053,z);for(let e=0;e<5;e++){let t=e*Math.PI*.4;G(k,.162,.042,.28,ke,Math.sin(t)*.35,.04,Math.cos(t)*.35).rotation.y=t+.4}O.add(Ve(k));let A=xe();A.visible=!1,t.add(A);let te=Array.from({length:3},()=>{let e=He(t,.514,.016,new v({color:new T(.35,.21,1.09),transparent:!0,opacity:0,depthWrite:!1,blending:2}),1,1.058,w);return e.rotation.x=Math.PI/2,e.renderOrder=3,e.visible=!1,e}),ne=[-.198,.198].map(e=>G(t,.387,.095,.244,z,1+e,.818,1.213)),re=Array.from({length:7},()=>{let e=W(t,Ie,Le,0,0,0);return e.userData.indigoShared=!0,e.visible=!1,e}),j=new v({color:new T(.59,.32,1),transparent:!0,opacity:0,depthWrite:!1,blending:2}),M=He(t,.323,.023,j,1,.825,1.53);return M.rotation.x=Math.PI/2,M.visible=!1,{lamp:K(t,.19,.076,Re,1.1,2.665,.32),rig:{needle:u,rings:te,shutters:ne,ribs:x,dots:re,impeller:O,collar:S,flash:M,growing:A,glow:b,active:0,motion:0,charge:0,itemAge:-1,blocked:!1,dispose:()=>{te.forEach(e=>e.material.dispose()),j.dispose(),b.dispose()}}}}function Ge(e,t,n,r){n>0&&(e.motion+=n*(.7+e.active*.77));let i=e.active>0&&!e.blocked,a=e.charge;e.growing.visible=i&&e.itemAge<0&&a>.05,e.growing.position.set(1,1.22+.162*a,.4),e.growing.scale.setScalar(.534*a**.59),e.growing.rotation.y=r?0:.73+(1-a)*1.3;let o=e.itemAge<0?0:C.smoothstep(e.itemAge,.42,.68),s=e.motion,c=Math.min(1,t*22);e.needle.rotation.z=C.lerp(e.needle.rotation.z,.82-1.6*a+(e.blocked?.19:0),c),!r&&i&&(e.impeller.rotation.y-=n*(3+7*a));let l=r||!i?0:Math.sin(s*14)*.09;e.collar.scale.set(1+l,1+l,1),e.glow.emissiveIntensity=e.blocked?.25:i?.45+a*.72:.08;for(let t=0;t<e.ribs.length;t++)e.ribs[t].scale.setScalar(1+(!r&&i?.16*Math.max(0,Math.sin(s*10+t*.69)):0));e.shutters.forEach((e,t)=>e.position.x=C.lerp(e.position.x,1+(t===0?-1:1)*(.19+.29*o),c)),e.rings.forEach((t,n)=>{let a=(s*1.6+n/3)%1;t.visible=!r&&i&&e.itemAge<.76,t.position.y=1.064+a*1.03,t.scale.setScalar(.85+a*.15),t.material.opacity=t.visible?.45*Math.sin(a*Math.PI):0}),e.dots.forEach((t,n)=>{let o=(s*1.85+n/7)%1,c=.35*(1-o),l=n*2.39+s*.9;t.visible=!r&&i&&e.itemAge<0&&a>.08,t.position.set(-.96+Math.cos(l)*c,2.01+Math.sin(l)*c,-2.62+o*.56),t.scale.setScalar(.069*(.3+Math.sin(o*Math.PI)))});let u=!r&&!e.blocked&&e.itemAge>.83&&e.itemAge<1;e.flash.visible=u,e.flash.material.opacity=u?.55*(1-C.smoothstep(e.itemAge,.83,1)):0,e.flash.scale.setScalar(.67+.53*Math.max(0,e.itemAge))}var Ke=new Map;function qe(e,t,n){let r=Ke.get(t);if(!r){let e=new s;n(e),r=Ve(e).geometry,Ke.set(t,r)}let i=W(e,r,Be,0,0,0);return i.userData.indigoShared=!0,i}function Je(e,t,n){let r=M(n.x,n.z),i=[],a=[],o=[];qe(e,`shoes`,e=>{for(let t of[-.47,.47])for(let n of[-.47,.47])G(e,.16,.53,.17,U,t,.303,n),G(e,.21,.128,.21,B,t,.077,n)});let c=new s;c.position.y=N,t.add(c),qe(c,`junction`,e=>{G(e,1.119,.135,1.119,B,0,-.077,0,.065),G(e,.974,.065,.974,Me,0,-.001,0),G(e,.867,.056,.867,Ne,0,.013,0);for(let t of[-1,1]){let n=G(e,.336,.026,.097,Pe,t*.122,.055,.092);n.rotation.y=t*.651;let r=G(e,.265,.022,.055,Fe,t*.098,.055,-.125);r.rotation.y=t*.651}});for(let e=0;e<4;e++){let[t,l]=ae[e],u=new s,d=e===(n.rotation??0),f=n.id<0?0:M(n.x+t*.98,n.z+l*.98)-r;u.rotation.y=-((e-(n.rotation??0)+4)%4)*Math.PI/2,c.add(u),i.push(u);let p=new s;p.rotation.x=-Math.atan2(f,1),u.add(p);let m=Math.hypot(1,f),h=qe(p,`arm`,e=>{G(e,1.07,.116,.545,B,0,-.074,.73),G(e,.887,.046,.563,Me,0,-.001,.715);for(let t of[-.515,.515])G(e,.146,.18,.529,R,t,-.007,.741,.053),G(e,.152,.19,.168,De,t,-.002,.911,.043),G(e,.115,.029,.164,H,t,.091,.627)});h.scale.z=m;let g=qe(p,`slats`,e=>{for(let t=0;t<3;t++)G(e,.839,.029,.134,Ne,0,.029,.434+t*.168),W(e,new w(.765,.008,.015),U,0,.044,.381+t*.168)});g.scale.z=m,g.position.z=m*.083,o.push({mesh:g,span:m,out:d});let _=qe(c,`guard`,e=>{G(e,.978,.19,.144,R,0,-.006,.516,.055),G(e,.556,.196,.153,z,0,-.009,.522,.05),G(e,.36,.031,.067,Fe,0,.082,.516);for(let t of[-.391,.391])K(e,.105,.17,U,t,-.018,.523).rotation.x=Math.PI/2,K(e,.059,.19,V,t,-.018,.522).rotation.x=Math.PI/2});_.rotation.y=u.rotation.y,a.push(_),u.visible=d||e===((n.rotation??0)+2)%4,_.visible=!u.visible}return{lamp:G(c,.077,.034,.159,Re,.517,.094,.703),belt:{lanes:i,caps:a,slats:o,n,rolling:!1,feed:0}}}function Ye(e,t){let n=e.n.rotation??0;e.lanes.forEach((r,i)=>{r.visible=i===n||(t?.size?t.has(i):i===(n+2)%4),e.caps[i].visible=!r.visible})}function Xe(e,t,n){if(!(n||!e.rolling||t<=0)){e.feed=(e.feed+t*6.6)%1;for(let t of e.slats)t.mesh.position.z=(t.out?e.feed:1-e.feed)*t.span*.168}}function Ze(e){let t=new Map,n=new Map;for(let n of e)n.kind===`belt`&&t.set(n.x+`:`+n.z,n.id);for(let r of e){if(r.kind!==`belt`&&!j(r.kind))continue;let e=r.rotation??0,[i,a]=ae[e],o=j(r.kind)?ie(r,`out`):{x:r.x+i*2,z:r.z+a*2},s=t.get(o.x+`:`+o.z);if(s===void 0)continue;let c=n.get(s)??new Set;c.add((e+2)%4),n.set(s,c)}return n}var Qe=class{entries=new Map;receivers=new Map;root;constructor(e){this.root=e}set(e,t){let n=new Set,r=new Set,i=t.get(0);if(i&&e)for(let e of t.values()){if(e.kind!==`belt`)continue;let t=se(e);if(!ce(t,i)||!oe(e,t)||(r.add(e.id),this.receivers.has(e.id)))continue;let n=new s;n.name=`HQ Indigo receiver`;let[a,o]=ae[e.rotation??0];n.position.set(e.x+a*1.32,M(t.x,t.z),e.z+o*1.32),n.rotation.y=-(e.rotation??0)*Math.PI/2,qe(n,`receiver`,e=>{G(e,1.14,.152,.66,B,0,N-.025,0);for(let t of[-.492,.492])G(e,.18,.76,.71,R,t,N+.29,0),G(e,.13,.43,.11,De,t,N+.3,-.332);G(e,1.16,.205,.604,z,0,N+.729,.034),G(e,.755,.151,.517,Oe,0,N+.76,-.065)}),G(n,.447,.06,.212,Re,0,N+.85,-.125),this.root.add(n),this.receivers.set(e.id,n)}for(let[e,t]of this.receivers)r.has(e)||(t.removeFromParent(),t.traverse(e=>{e instanceof b&&!e.userData.indigoShared&&e.geometry.dispose()}),this.receivers.delete(e));for(let r of e?.cargo??[]){let e=t.get(r.from);if(!e)continue;n.add(r.id);let i=this.entries.get(r.id);if(!i){let t=xe();t.scale.setScalar(.534),this.root.add(t),i={mesh:t,kind:e.kind,progress:0,target:new p,ready:!1},this.entries.set(r.id,i)}let a=e.rotation??0,[o,s]=ae[a],c=r.progress;if(j(e.kind)){let t=C.smoothstep(c,.49,.93),n=e.kind===`foundry`?0:1,r=.4+t*(e.kind===`foundry`?2.32:1.32),a=C.smoothstep(c,0,.37),l=e.x+n*s+o*r,u=e.z-n*o+s*r,d=C.lerp(1.38,1.571,a)-(1.571-N-.291)*C.smoothstep(c,.48,.94);i.target.set(l,M(e.x,e.z)+d,u),i.mesh.visible=!0}else{let[t,n]=ae[r.incoming??a],l=Math.min(1,c*2),u=Math.max(0,c*2-1),d=e.x-+t*(1-l)+o*1*u,f=e.z-+n*(1-l)+s*1*u;i.target.set(d,M(e.x+(d-e.x)*.97,e.z+(f-e.z)*.97)+N+.296,f),i.mesh.visible=!0}(r.count??1)>1?(i.second||(i.second=xe(),this.root.add(i.second)),i.second.visible=!0,i.mesh.scale.setScalar(.43),i.second.scale.setScalar(.43),i.target.x-=s*.27,i.target.z+=o*.27,(i.gap??=new p).set(s*.54,0,-o*.54)):(i.second&&(i.second.visible=!1),i.mesh.scale.setScalar(.534)),i.ready||(i.mesh.position.copy(i.target),i.ready=!0),i.second?.visible&&i.second.position.copy(i.mesh.position).add(i.gap),i.kind=e.kind,i.progress=c}for(let[e,t]of this.entries)n.has(e)||(t.mesh.removeFromParent(),t.second?.removeFromParent(),this.entries.delete(e))}animate(e,t,n){n||ye(t);for(let t of this.entries.values())t.mesh.position.lerp(t.target,1-Math.exp(-e*28)),t.mesh.rotation.y=!n&&j(t.kind)?(1-t.progress)*.73:0,t.second?.visible&&t.second.position.copy(t.mesh.position).add(t.gap),t.mesh.rotation.z=!n&&j(t.kind)?.12*Math.sin(Math.PI*t.progress):0}},{cos:q,sin:J}=Math;function Y(e,t,n,r,i,a,o){e.grain=`leaves`;let s=e.rand()*pe,c=i<.55,l=c?8:15,u=c?2:8,d=c?[[-.52,.85,1062458],[.22,1,3371060],[.84,.57,9547056]]:[[-.82,.6,1125430],[-.34,.98,934465],[.18,1,1989695],[.54,.84,4356924],[.86,.57,0x98b32a]],f=[];for(let[c,[u,p,m]]of d.entries()){let d=[];for(let f=0;f<l;f++){let h=pe*f/l,g=s+h,_=.13*q(5*g)+.071*J(3*g)+.045*J(7*g+c*.46),v=p*(1+_),y=.17*J(5*g+.87)+.13*J(2*g);d.push(e.vertex(t+i*(v*q(h)+u*.12),n+a*(u+y*p),r+.92*i*v*J(h),m,o*(1.04+1.38*_-.19*q(h))))}c?e.band(f,d):e.cap(d,e.vertex(t,n-a,r,1060658)),f=d}e.cap(f,e.vertex(t+.16*i,n+a,r,0xe8ce48,o),!0);for(let o=0;o<u;o++){let c=s+pe*o/u,l=q(c),d=J(c),f=o%2==0?.35:.77,p=f<.5?.99:.62,m=[t+l*i*p*.74,n+a*f,r+d*i*p*.72],h=[t+i*(l*p*1.09+.09),n+a*(f+.18*e.rand()),r+d*i*p*1.08];me(e,m,h,[-d*i*.131,a*.056,l*i*.132],f<.5?6922297:0xc1c737)}}function $e(e){for(let t of[.36,1.31,2.19,3.25,4.18,5.61]){let n=q(t),r=J(t);P(e,[[-.06,.82,0,.22],[.23*n,.32,.23*r,.19],[.48*n,.13,.45*r,.13],[.83*n,-.06,.8*r,.04]],6)}P(e,[[0,-.15,0,.48],[-.11,.36,0,.33],[-.06,.68,.03,.27],[.22,1.24,.09,.22],[.43,1.65,.01,.17],[.3,2.09,-.1,.15],[.12,2.37,0,.1],[.14,2.85,.03,.067]],10);for(let[t,[n,r,i,a]]of[[-1.54,1.93,.16,.76],[1.58,2.05,.18,.71],[.43,2.26,-.96,.84],[-.74,2.47,-.77,.8],[-.76,2.32,.84,.81],[.78,2.46,.81,.76],[-.85,2.84,.06,.91],[1.05,2.94,-.14,.81],[.17,3.31,.27,.85]].entries()){P(e,[[t<2?-.05:.3,t<2?.56:t<6?1.25:1.87,0,.145],[.37*n,r-.97,.29*i,.115],[.81*n,r-.75,.82*i,.096],[n,r-.31,i,.058]],7);let o=.51+t*.075;Y(e,n,r,i,a,a*.79,o),Y(e,n-a*.64,r-.09,i+a*.36,a*.59,a*.51,o*.88),Y(e,n+a*.71,r-.23,i+a*.31,a*.57,a*.53,o*.94),t>4&&Y(e,n+a*.23,r+a*.29,i+a*.48,a*.53,a*.37,o*1.04);for(let o=0;o<6;o++){let s=o*pe/6+2.6*t,c=q(s),l=J(s),u=[n+.78*a*c,r+.06,i+.71*a*l];me(e,u,[n+1.15*a*c,r-.52*a,i+1.09*a*l],[-.11*l,.026,.11*c],t<5?1466705:5735729)}}F(e,-.43,.29,.42,.32,.34),de(e,.47,.4,.49),ge(e,.58,.45,.36,!0)}function et(e){P(e,[[0,-.09,0,.21],[.02,.75,0,.12],[-.09,1.96,.02,.063],[.04,2.74,0,.034]],7);for(let t=0;t<5;t++){let n=.48+.51*t,r=.056*J(2*t),i=.7-.104*t,a=[];for(let[o,[s,c,l]]of[[.06,.22,1195064],[-.02,1,1331527],[.47,.68,3438142],[.77,.36,6852908]].entries()){let u=[];for(let a=0;a<14;a++){let o=pe*(a/14+.37*t),d=a%2==0?.77:1+.22*J(3*o+.3);u.push(e.vertex(r+c*i*d*q(o),n+s+.36*c*(.89-d),c*i*d*J(o),l,(.74+t*.105)*(1-.21*q(o))))}o?e.band(a,u):e.cap(u,e.vertex(r,n,0,733233)),a=u}e.cap(a,e.vertex(r-.07,n+1.23,0,t===4?0xb7bd36:8559909),!0)}de(e,-.29,.22,.37)}function X(e,t,n,r,i,a,o,s=!1){e.grain=`stone`;let c=[[-.98,-.71],[-.81,-1],[.83,-1],[1,-.74],[1,.79],[.81,1],[-.86,.94],[-1,.77]],l=e.rand()*.28-.14,u=e.rand()*.16-.08,d=.85+.23*e.rand(),f=s?[[-.42,1.26,2179671],[.07,1.19,4734284],[.26,1,8477012],[.44,1.04,0xb4674d],[.47,.946,8211013],[.49,1,0xc2724e],[.92,.91,0xe99861],[.98,.81,0xffbe82]]:[[-.36,.94,6964548],[.21,1.06,8016720],[.66,.99,0xb77852],[.88,.98,0xe09662],[.98,.77,0xffbc7b]],p=f.map(([s,d],f)=>c.map(([c,p],m)=>{let h=d*(1+.03*J(m*2+f*.2)+.03*e.rand());return[t+i*(c*h+l*s),n+a*(s+.018*p+.014*c)+c*i*.11,r+o*(p*h+u*s)]})),m=[];for(let t=0;t<8;t++){let n=0,r=0,i=d*(.91+.16*J(t*4.1+l*18));for(let[a,o]of p.entries()){let s=e.vertex(...o[t],f[a][2],i),c=e.vertex(...o[(t+1)%8],f[a][2],i*1.04);a&&(e.face(n,s,r),e.face(r,s,c)),n=s,r=c}m.push(e.vertex(...p.at(-1)[t],0xfdbc7c,d))}e.cap(m,e.vertex(t+i*l,n+a,r+o*u,0xffcf87,d),!0),e.grain=`leaves`}function tt(e){X(e,-.21,0,-.27,.53,2.85,.64,!0),X(e,-.17,0,.47,.51,2.55,.47,!0),X(e,-.81,0,.14,.41,1.68,.62,!0),X(e,.66,0,.04,.47,2.19,.66,!0),X(e,.53,0,.68,.51,1.29,.42,!0),X(e,1.23,0,.59,.39,.73,.46,!0),X(e,-1.26,0,.4,.36,.62,.41,!0),X(e,-.37,0,1.1,.36,.73,.3,!0)}function nt(e){X(e,-.12,0,-.07,.51,3.54,.47,!0),X(e,.25,0,.27,.24,3.09,.29,!0),X(e,-.37,0,.41,.27,1.45,.25,!0),X(e,.48,0,-.21,.29,1.84,.41,!0),X(e,.58,0,.47,.23,.58,.33,!0),P(e,[[-.18,3.34,.4,.05],[.05,2.82,.45,.07],[-.03,1.49,.52,.03]],4,!1)}function rt(e){X(e,-.11,0,-.1,.57,1.23,.5,!0),F(e,.41,.21,.33,.65,.41),F(e,-.33,.46,.31,.51,.29)}function it(e){X(e,.03,0,-.04,.66,1.37,.65),X(e,-.62,0,.07,.47,.79,.42),X(e,.47,0,.32,.33,.58,.39),F(e,-.17,.54,.24,.34,.31),Y(e,-.54,.21,.43,.41,.23,.94),de(e,.24,.59,.28)}function at(e){I(e,-.59,-.21,1.17,.79,.46),I(e,-.57,.58,1.13,.55,.44),I(e,.58,-.13,.82,.72,.41),de(e,-.56,.52,.39),F(e,.49,.53,.32,.42,.35),fe(e,-.25,1.13,.44,.27),Y(e,.94,.28,.47,.43,.29,.86)}function ot(e){I(e,-1.21,-.29,.84,.95,.47),I(e,-.37,-.17,.96,.86,.53),I(e,.59,-.14,.76,.63,.46),I(e,-.41,.69,1.04,.67,.46),X(e,-1.11,0,.47,.36,.42,.32),Y(e,.82,.32,.39,.48,.27,.96),de(e,-.41,.44,.35),ge(e,-.61,.62,.39,!1)}function st(e){F(e,-.52,.17,.26,.29,.25),X(e,.09,0,0,.36,.39,.36),F(e,.57,.06,.21,.23,.19),F(e,-.15,.45,.17,.13,.16)}function ct(e){Y(e,-.22,.22,-.06,.44,.31,1.15),Y(e,.24,.27,0,.37,.39,.97),Y(e,.06,.14,.34,.28,.19,1.2)}function lt(e){de(e,.05,.08,.84),ge(e,.08,.21,.83,!0),ge(e,.52,.05,.59,!1)}function ut(e){Y(e,.04,.03,-.08,.39,.14,1.24),Y(e,.36,.04,-.09,.26,.13,.96),Y(e,-.38,.02,-.14,.47,.13,1.03);for(let[t,n]of[[-.54,.52],[-.33,1.23],[-.16,1.98],[.03,1.51],[.17,.86],[.29,1.17],[.52,.38]]){let r=17*t,i=e=>[t+.104*J(e*4+r),.13-n*e,.13+.086*J(3.1*e)+.06*J(r)];P(e,[[...i(0),.04],[...i(.46),.026],[...i(.93),.014]],4,!1);let a=Math.ceil(n*5);for(let t=0;t<a;t++){let n=t/a,[r,o,s]=i(n),c=(1-.45*n)*.127,l=n<.22?0x9db520:n<.64?6586924:4880165;me(e,[r,o,s],[r+(t%2?.11:-.11),o-.32,s+.063],[c,.03,.04],l)}}}function dt(e){P(e,[[-.26,.02,-.78,.21],[.02,.21,-.4,.19],[.18,.19,-.03,.18],[.17,-.12,.21,.17],[.07,-.55,.29,.14],[-.4,-1.29,.26,.11],[-.58,-1.65,.19,.063],[-.71,-2.61,.16,.031]],7),P(e,[[.12,-.22,.19,.13],[.25,-.61,.16,.11],[.63,-1.12,.14,.067],[.49,-1.98,.17,.031]],6),P(e,[[.11,-.35,.31,.1],[-.39,-.78,.17,.075],[-.81,-1.08,.13,.028]],5),P(e,[[-.48,-1.47,.22,.08],[-.31,-1.68,.11,.046],[-.38,-2.25,.09,.023]],5),P(e,[[-.13,.23,-.37,.18],[-.29,.15,-.05,.17],[-.52,-.13,.23,.11],[-.79,-.56,.13,.09],[-1.14,-.99,.18,.033]],7),Y(e,-.2,.15,-.26,.57,.31,.84),Y(e,.43,.09,-.14,.46,.22,.83),de(e,.59,-.24,.41)}var ft={oak:$e,cypress:et,rubble:at,coping:ot,talus:it,scree:st,sorrel:ct,ivy:ut,roots:dt,skerry:tt,spire:nt,reef:rt,bloom:lt,chip:e=>F(e,0,0,.44,.46,.38)};function pt(e){let t=new he(e===`rubble`||e===`coping`);return ft[e](t),t.finish(`Fused Shelves / `+e)}var{cos:Z,sin:Q,hypot:mt,PI:ht}=Math,gt={oak:[`tree`,.69],cypress:[`tree`,.29],rubble:[`rock`,.46],coping:[`rock`,.63],scree:[`rock`,.41],sorrel:[`bush`,.59],bloom:[`bush`,1],talus:[`rock`,.44],chip:[`bush`,.29]};function _t(e,t){let r=new s,i=new Map;for(let t of e)i.has(t.shape)||i.set(t.shape,[]),i.get(t.shape).push(t);let a=Array.from(i,([e,t])=>{let i=pt(e),a=new n(i.geometry,i.material,t.length);a.castShadow=a.receiveShadow=!0,a.name=i.name,a.raycast=()=>{};let o=t.map(({x:t,y:n,z:r,yaw:o,size:s},c)=>{let l=new S().makeRotationY(o).scale(new p(s,s,s)).setPosition(t,n,r);a.setMatrixAt(c,l);let u=gt[e],d=u?2*s*u[1]:0,f=u&&(d>.54||u[0]===`tree`)?{id:e+c,kind:u[0],at:[t,r],lift:0,yaw:o*180/ht,scale:d}:void 0;return{matrix:l,box:i.geometry.boundingBox.clone().applyMatrix4(l),visible:!0,prop:f}});return a.computeBoundingSphere(),r.add(a),{mesh:a,instances:o}});function o(){if(!t)return;let e=[];for(let{instances:t}of a)for(let{visible:n,prop:r}of t)n&&r&&e.push(r);t(e)}o();let c=[];function l(e){let t=0,n=!1;for(let r of e){if(r.motion?.phase===`jump`)continue;let e=r.x/2,i=r.z/2;(c[t]!==e||c[t+1]!==i)&&(n=!0),c[t++]=e,c[t++]=i}if(!n&&c.length===t)return;c.length=t;let r=!1;for(let{mesh:e,instances:n}of a){let i=!1;for(let e of n){let{min:n,max:r}=e.box,a=!0;for(let e=0;e<t;e+=2){let t=c[e],i=c[e+1];if(t>n.x-.57&&t<r.x+.57&&i>n.z-.57&&i<r.z+.57){a=!1;break}}e.visible!==a&&(e.visible=a,i=!0)}if(i){e.count=0;for(let{matrix:t,visible:r}of n)r&&e.setMatrixAt(e.count++,t);e.instanceMatrix.needsUpdate=!0,r=!0}}r&&o()}return Object.assign(r,{updateDressing:l})}var vt=[[`oak`,31.91,6.22,.72,-.86],[`sorrel`,32.88,6.22,.76,.68],[`coping`,35.24,4.88,1.07,-.17],[`rubble`,37.41,5.73,1.16,-.72],[`rubble`,38.02,6.88,.85,.14],[`coping`,60.52,8.12,.77,.39],[`coping`,32.42,17.16,.83,-.17],[`rubble`,30.91,17.46,.66,-.49],[`sorrel`,32.56,18.15,.93,1.2],[`scree`,35.23,19.31,.63,-.8],[`talus`,26.17,20.85,1.17,-.1],[`sorrel`,29.13,21.18,1.21,.3],[`scree`,27.91,21.5,1,-.6],[`scree`,23.97,25.07,.54,1.48],[`rubble`,25.18,34.55,.73,.14],[`sorrel`,24.44,35.08,.64,1.19],[`talus`,28.27,35.27,.56,.42],[`scree`,26.72,36.7,.72,1.1],[`sorrel`,24.55,36.58,.89,.47],[`scree`,31.9,37.94,.64,-.67],[`rubble`,30.12,37.58,.65,-.52],[`sorrel`,28.64,37.31,.57,2],[`scree`,14.42,18.37,.33,.7],[`sorrel`,22.42,17.58,.58,.84],[`sorrel`,14.18,19.61,.91,.7],[`scree`,21.44,19.64,.61,-.34],[`rubble`,49.44,24.22,.91,.29],[`sorrel`,50.64,24.14,.92,1.3],[`rubble`,52.42,31.65,.65,.21],[`scree`,54.61,31.26,.6,-.55],[`rubble`,59.74,18.35,.89,-.48],[`sorrel`,60.13,19.13,.65,-.9],[`scree`,58.68,21.22,.74,.51],[`cypress`,54.66,49.27,.69,-.9],[`cypress`,55.27,49.44,.45,.39],[`rubble`,30.32,45.26,.79,.37],[`sorrel`,28.81,45.03,.95,-.72],[`rubble`,35.18,49.36,.75,-.14],[`oak`,6.5,16.45,1.31,-.36],[`oak`,8.51,14.11,1.01,.3],[`oak`,10.5,13.53,.76,-.69],[`oak`,5.49,15.13,.74,-.09],[`oak`,10.95,17.22,.5,.85],[`cypress`,5.2,18.93,.64,.4],[`rubble`,9.2,16.99,1.05,.22],[`sorrel`,10.4,17.15,.88,2.2],[`oak`,21.79,19.58,.65,.58],[`coping`,24.32,19.75,1.04,-.06],[`rubble`,26.1,19.79,.73,.11],[`scree`,12.48,16.64,.84,-.04],[`sorrel`,13.86,17.14,.96,.88],[`talus`,13.11,17.32,.66,.01],[`cypress`,24.83,8.5,1.08,0],[`cypress`,23.57,8.48,.65,1.3],[`cypress`,24.45,6.9,.74,1],[`oak`,30.58,4.02,.65,-.11],[`coping`,32.43,3.69,1.31,-.24],[`rubble`,34.66,4.35,1,-.24],[`rubble`,37.59,5.39,1.13,-.51],[`rubble`,29.75,14.34,.98,.33],[`sorrel`,28.72,14.2,.92,-.15],[`oak`,31.52,21.11,.49,-.19],[`sorrel`,36.31,12.77,1.04,.74],[`cypress`,54.55,5.9,.89,3],[`sorrel`,54.52,7.65,.94,1.8],[`rubble`,56.78,10.84,1.08,.85],[`oak`,65.73,8.12,.89,-.96],[`oak`,67.94,9.48,1.37,.45],[`oak`,70.46,10.53,1.06,-.18],[`oak`,70.61,13.83,.83,.19],[`coping`,67,12.95,.9,.33],[`sorrel`,65.31,12.51,.81,1.67],[`oak`,64.58,7.57,.72,.08],[`oak`,68.1,16.83,.57,-.67],[`cypress`,73.51,17.15,1.04,1.9],[`cypress`,72.4,16.49,.65,-.7],[`oak`,73.77,19.15,.71,.54],[`rubble`,69.32,16.47,1.18,.47],[`sorrel`,68,17.66,1.3,.09],[`rubble`,59.72,26.43,.8,-.78],[`oak`,48.71,21.33,.55,.27],[`rubble`,48.44,32.24,.82,1.2],[`oak`,3.67,31.4,.73,.89],[`cypress`,4.54,30.87,.85,-.05],[`coping`,6.29,32.43,1.19,.59],[`cypress`,3.86,29.98,1.08,.75],[`oak`,4.07,29.13,.52,-.18],[`oak`,8.4,40.42,.56,.53],[`cypress`,10.3,41.69,.96,0],[`cypress`,11.37,42.16,.61,1.3],[`rubble`,9.53,42.39,.87,-.45],[`coping`,22.81,47.78,.99,-.67],[`rubble`,24.9,49.45,.94,-.35],[`rubble`,26.06,50.35,.64,-.34],[`sorrel`,27.2,50.02,.96,-.04],[`coping`,34.6,37.44,.93,.46],[`rubble`,46.59,40.8,1.13,.74],[`sorrel`,41.28,35.48,.57,.22],[`coping`,44.53,34.08,.68,.75],[`talus`,50.15,39.21,.89,1],[`sorrel`,51.12,38.87,.83,.88],[`cypress`,46.91,50.57,.87,1.16],[`cypress`,48.08,50.37,1.12,3],[`cypress`,47.38,51.49,.58,-1],[`rubble`,49.55,50.81,.95,-.13],[`cypress`,64.67,46.87,.85,1.26],[`cypress`,65.9,46.21,.63,-.8],[`rubble`,68.14,39.73,.82,.59],[`oak`,71.77,38.66,1.29,-.32],[`oak`,69.16,37.8,1.03,.81],[`oak`,74.32,39.76,.86,-.91],[`oak`,69.67,40.22,.55,.08],[`coping`,71.7,43.19,1.07,-.23],[`sorrel`,69.44,41.26,1.24,-.18],[`oak`,73.23,36.96,.74,.64]];function $(e,t,n){let r=Q(e*12.9898+t*78.233+n*42.62)*43758.5453;return r-Math.floor(r)}function yt(e){let t=e.sculpt.voxels,n=[],r=(e,n)=>ne(t,e,n),i=(e.crystalVeins??[]).flatMap(e=>k(e).map(e=>[e.x+.5+e.dx*.71,e.z+.5+e.dz*.71])),a=(e,t,n)=>i.every(([r,i])=>mt(e-r,t-i)>=n),o=(t,n,r)=>e.pins.every(({kind:e,at:[i,a]})=>{let o=e===`Base`?3.58:e===`Lake`?2.42:e===`Meteor`?2.58:1.8;return mt(t-i,n-a)>o+r});function s(e,n,i,a){for(let o=0;o<8;o++){let s=e+a*Z(o*ht/4),c=n+a*Q(o*ht/4);if(r(s,c)!==i||A(t,s,c).shape===`ramp`)return!1}return!0}function c(e,i,c,l,u){let d=r(i,c),f=A(t,i,c);return d<=0||f.shape===`ramp`||te(f,`cap`)!==`turf`||!o(i,c,l)||!a(i,c,.78+l*(e===`oak`?1.9:1.55))||!s(i,c,d,l*(e===`oak`?.83:e===`coping`||e===`rubble`?1.34:e===`talus`||e===`scree`?1:.64))?!1:(n.push({shape:e,x:i,y:d,z:c,size:l,yaw:u}),!0)}for(let[e,t,n,r,i]of vt)for(let a=0;a<34;a++){let o=a*2.4,s=.24*Math.sqrt(a),l=t+s*Z(o),u=n+s*Q(o);if(c(e,l,u,r,i)){if(e===`oak`||e===`rubble`||e===`coping`||e===`cypress`){let e=e=>$(t,n,e);for(let t=1;t<7;t++){let n=e(2*t)*ht*1.65+.17,i=r*(.62+e(2*t+1)*.86),a=t<3?`sorrel`:t===3?`scree`:t<6?`bloom`:`chip`,o=r*(a===`sorrel`?.45:a===`scree`?.58:.16)*(.59+e(20+t));c(a,l+Z(n)*i,u+Q(n)*i,o,n)}}break}}return re(t,()=>{},(e,i,s,l,u)=>{if(e[1]!==i[1]||s!==l||u.shape===`ramp`)return;let d=(e[0]+i[0])/2,f=(e[2]+i[2])/2,p=e[1],m=Math.atan2(i[2]-e[2],e[0]-i[0]),h=Q(m),g=Z(m),_=e=>$(d,f,e),v=.5+.25*Q(.71*d+.42*f)+.25*Z(.64*f-.26*d);if(!o(d,f,.76)||!a(d,f,1.27)||f<13&&d>38&&d<54)return;if(te(u,`cap`)===`turf`){if(p-s>2&&_(0)<.083+.18*v){let e=.69+.54*_(1),t=_(11)<.21?`roots`:`ivy`;r(d-h*.12,f-g*.12)===p&&n.push({shape:t,x:d-.06*h,y:p-.046,z:f-.06*g,size:e,yaw:m}),t===`roots`&&c(`sorrel`,d-.57*h,f-.57*g,.84*e,m)}_(2)<.079+.28*v&&(c(_(3)<.34?`scree`:_(3)<.57?`bloom`:`sorrel`,d-.62*h,f-.62*g,.28+.41*_(4),m),_(12)>.3&&c(`bloom`,d-.49*h+.42*g,f-.49*g-.42*h,.27+.17*_(13),m+2))}if(s<1||_(5)>.24+.63*v)return;let y=d+.26*h,b=f+.26*g;if(r(y,b)!==s||te(A(t,y,b),`cap`)!==`turf`)return;let x=(.61+.73*_(6))*(p-s<2?.61:1),ee=_(7)<.49?`talus`:_(7)<.66?`scree`:`sorrel`;a(y,b,.96+x*1.38)&&[-1,0,1].every(e=>{let n=y+(.51*h+e*.73*g)*x,i=b+(.51*g-e*.73*h)*x;return r(n,i)===s&&A(t,n,i).shape!==`ramp`})&&n.push({shape:ee,x:y,y:s,z:b,size:x,yaw:m+.43*(_(8)-.5)});for(let e=0;e<2+4*_(14);e++){let t=(_(15+e)-.5)*(1+1.65*x),n=.31+.49*_(20+e),r=_(27+e)<.38?`bloom`:_(27+e)<.81?`sorrel`:`scree`,i=(r===`bloom`?.31:.58)*(.49+.95*_(32+e));c(r,y+g*t+h*n,b-h*t+g*n,i,m+t)}}),n}function bt(e,t){let n=_t(yt(e),t);return n.name=`Fused Shelves / groves and fallen masonry`,n}var xt=[[`skerry`,.8,-17.7,1.62,-.34],[`reef`,-1.7,-18.1,.92,.4],[`reef`,-3.2,-14.8,.61,.6],[`reef`,9.43,-20.2,1.48,.24],[`reef`,8.19,-19.8,.66,.09],[`spire`,83.81,-10.18,1.56,.58],[`reef`,82.94,-9.11,1.07,.25],[`reef`,85.11,-9.46,.86,-.44],[`skerry`,76.98,-19.91,.86,-.17],[`reef`,79.57,-19.2,.68,.31],[`reef`,-.84,12.9,.62,-.53],[`reef`,82.11,16.1,.81,1.27],[`reef`,.86,23.91,.8,.25],[`reef`,-.21,24.14,.45,.82],[`reef`,77.56,34.56,.9,.37],[`reef`,79.2,34.64,.51,1.15],[`spire`,6.33,48.5,1.32,-.35],[`reef`,5.71,49.06,1.2,.46],[`spire`,8.84,49.03,.7,.38],[`reef`,13.62,52.86,1.12,-.14],[`reef`,12.24,52.44,.7,-.05],[`skerry`,72.67,51.37,1.11,.4],[`reef`,71.09,52.38,.62,.43],[`spire`,68.73,53.82,.68,.56],[`reef`,62.19,52.64,.72,.49],[`reef`,40.32,55.31,.71,-.1]];function St(e){let t=[];function n(n,r,i,a,o){let s=a*(n===`skerry`?1.83:.87);for(let t=0;t<9;t++){let n=t*ht/4,a=t===8?0:s;if(ne(e,r+Z(n)*a,i+Q(n)*a)>=0)return}t.push({shape:n,x:r,y:-.17,z:i,size:a,yaw:o})}for(let[e,t,r,i,a]of xt){n(e,t,r,i,a);for(let a=0;a<(e===`reef`?2:6);a++){let o=a*2.4+$(t,r,0)*ht,s=(e===`skerry`?1.64:.76)+$(t,r,4+a)*1.12;n(`reef`,t+Z(o)*i*s,r+Q(o)*i*s,i*(.12+.41*$(t,r,15+a)),o)}}re(e,()=>{},(e,t,r,i)=>{if(r>=0||i>=0)return;let a=(e[0]+t[0])/2,o=(e[2]+t[2])/2;if(a>38&&a<54&&o<23||$(a,o,1)>.23)return;let s=Math.atan2(t[2]-e[2],e[0]-t[0]),c=.43+.99*$(a,o,2);n(`reef`,a+c*Q(s),o+c*Z(s),.23+.53*$(a,o,3),s+.66),n(`reef`,a+(c+.44)*Q(s)+.56*Z(s),o+(c+.44)*Z(s)-.56*Q(s),.12+.24*$(a,o,4),s-.22)});let r=_t(t);return r.name=`Fused Shelves / tidal stacks`,r.scale.setScalar(2),r}var Ct=`
  float fallHash(vec2 p){
    vec3 q=fract(p.xyx*.1031);
    q+=dot(q,q.yzx+31.32);
    return fract((q.x+q.y)*q.z);
  }
  float fallNoise(vec2 p){
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(fallHash(i),fallHash(i+vec2(1,0)),f.x),
      mix(fallHash(i+vec2(0,1)),fallHash(i+1.),f.x),f.y);
  }
`,wt=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
`,Tt=e=>({..._.clone(x.fog),clock:e});function Et(e,n,r,i){let a=[],o=[],s=[];function c(e,t,n,r,i){let c=new y(e.map(([e,t,n])=>new p(e,t,n)));for(let e=0;e<=56;e++){let l=e/56,u=c.getPointAt(l),d=c.getTangentAt(l),f=C.clamp((t-u.y)/(t-n),0,1);for(let t=0;t<=40;t++){let n=t/40*2-1,c=.048*Math.sin(n*17+2*l)+.025*Math.cos(n*38-5*l)-.25*n**12,p=i*(.92+.15*l+.25*f**5),m=a.length/3;a.push(u.x+p*n,u.y+c*d.z,u.z-c*d.y),o.push(n,l,f,u.z-r),t&&e&&s.push(m-40-2,m-1,m,m-40-2,m,m-40-1)}}}c([[1.09,n,-5.38],[1.01,n,-3.46],[.95,n-.12,-2.88],[.82,n-.84,-2.45],[.65,n-3.6,-1.91],[.43,r-.05,-1.36]],n,r,-3.11,1.43),c([[.39,r,-2.15],[.19,r,-.12],[-.05,r,1.22],[-.12,r-.13,1.62],[-.24,r-.54,1.92],[-.41,r-2.18,2.38],[-.55,i-.23,2.98]],r,i,1.53,.93);let l=new h;l.setAttribute(`position`,new t(a,3)),l.setAttribute(`flow`,new t(o,4)),l.setIndex(s);let d=new b(l,new u({uniforms:Tt(e),fog:!0,side:2,vertexShader:`
      #include <fog_pars_vertex>
      uniform float clock;
      attribute vec4 flow;
      varying vec4 stream;
      void main(){
        stream=flow;
        vec3 p=position;
        float phase=21.*flow.y-4.7*clock;
        float wave=smoothstep(.01,.39,flow.z);
        p.x+=wave*.041*sin(phase+8.*flow.x);
        p.z+=wave*.045*sin(phase+17.*flow.x);
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float clock;
      varying vec4 stream;
      ${Ct}
      void main(){
        float x=stream.x, v=stream.y, down=stream.z;
        float side=abs(x);
        float crest=1.-smoothstep(.02,.51,abs(stream.w));
        float run=v-.24*down*down-.29*clock;
        float u=x+.012*sin(17.*x+7.*v-2.*clock)+.011*sin(11.*x-15.*v+clock*3.);
        float deep=fallNoise(vec2(4.*u,5.*run));
        float streak=fallNoise(vec2(u*17.+deep*.64,run*8.));
        float sparks=fallNoise(vec2(u*40.+deep,run*17.));
        float edge=.855+.093*deep+.031*sparks+.061*streak;
        if(side>edge)discard;
        float glints=smoothstep(.53,.96,sparks)*smoothstep(.34,.77,streak);
        float ice=.18+.25*deep+.32*streak+.27*glints;
        vec3 water=mix(vec3(.008,.14,.26),vec3(.21,.59,.77),ice);
        float lace=.68*smoothstep(.43,.81,.65*streak+.35*deep)+.50*glints;
        float white=lace+.44*crest+.61*smoothstep(.68,1.,down+.15*(deep-.5))
          +.31*smoothstep(.74,.99,side);
        vec3 color=mix(water,vec3(.84,1.06,1.14),clamp(white,0.,1.));
        color+=.27*glints;
        color*=.92-.17*sin(8.*x+2.*v)+.09*deep;
        gl_FragColor=vec4(color,1.);
        ${wt}
      }`}));return d.name=`Fused Shelves / falling silk`,d}function Dt(e,t,r){let i=new s,o=new b(new a(10,13).rotateX(-Math.PI/2),new u({uniforms:Tt(e),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
        #include <fog_pars_vertex>
        varying vec2 pool;
        void main(){
          pool=position.xz;
          vec4 mvPosition=modelViewMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        #include <fog_pars_fragment>
        uniform float clock;
        varying vec2 pool;
        ${Ct}
        void main(){
          float wash=fallNoise(pool*vec2(2.,4.)-vec2(.17,.68)*clock);
          float froth=fallNoise(pool*7.+wash*.82-clock*.8);
          float radius=length(pool*vec2(.73,1.))+.45*(wash-.5);
          float hit=1.-smoothstep(.55,1.59,radius-.57*froth);
          float ring=abs(fract(radius*.94-.71*clock+.11*froth)-.5);
          float fizz=(1.-smoothstep(.02,.11,ring))*(1.-smoothstep(1.1,3.3,radius))*wash;
          float trail=length(pool*vec2(.7,.43));
          vec3 blue=mix(vec3(.006,.14,.225),vec3(.01,.56,.72),.43*wash+.56*froth);
          float foam=clamp(hit*(.61+.45*froth)+fizz,0.,1.);
          float alpha=max(.72*(1.-smoothstep(1.,2.77,trail)),foam);
          gl_FragColor=vec4(mix(blue,vec3(.94,1.16,1.21),foam),alpha);
          ${wt}
        }`}));o.position.set(-.55,r+.025,2.98),i.add(o);let d=new l(1,0),f=new n(d,new u({fog:!0,uniforms:Tt(e),vertexShader:`
      #include <fog_pars_vertex>
      uniform float clock;
      attribute vec4 seed;
      varying float light;
      void main(){
        float phase=fract(seed.x+clock*seed.y);
        float arc=4.*phase*(1.-phase);
        float drop=step(.01,seed.z);
        vec3 p=position*mix(.91+.12*sin(6.283*phase),.21+.79*arc,drop);
        p=(instanceMatrix*vec4(p,1.)).xyz;
        p.y+=mix(.082*cos(6.283*phase),arc*seed.z,drop);
        p.xz+=vec2(seed.w,1.03)*phase*drop;
        light=.55+.31*normal.y+.17*normal.x+.19*arc;
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying float light;
      void main(){
        gl_FragColor=vec4(mix(vec3(.18,.58,.76),vec3(1.33,1.51,1.57),light),1.);
        ${wt}
      }`}),136),p=new c(new Float32Array(544),4),m=e=>C.euclideanModulo(Math.sin(e*64.09+13)*12675,1);for(let e=0;e<136;e++){let n=e<54,i=e%3!=0,a=i?.018+.034*m(e):.19+.21*m(e),o=(m(e+4)-.5)*(n?2.5:2.09),s=new S().makeScale(a,a*(i?1.54:.78),a);s.setPosition((n?.43:-.55)+o,(n?t:r)+(i?-.13:.04),(n?-1.34:2.98)+m(e+15)*.58),f.setMatrixAt(e,s),p.setXYZW(e,m(e+6),.95+m(e+11)*.48,i?.31+m(e+7)*.79:0,o*.67)}return d.setAttribute(`seed`,p),f.computeBoundingSphere(),f.boundingSphere.radius+=2,i.add(f,Ot(e,t,r)),i.name=`Fused Shelves / plunge pool and spray`,i}function Ot(e,t,r){let i=new n(new a(1,1),new u({uniforms:Tt(e),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
      #include <fog_pars_vertex>
      uniform float clock;
      varying vec2 mistUV;
      varying float density;
      void main(){
        float key=float(gl_InstanceID);
        float age=fract(key*.618+clock*(.52+.12*cos(key*7.)));
        float size=length(modelMatrix[0].xyz);
        vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        mvPosition.xy+=size*vec2(age*.49*sin(key*21.),.27+age*.88);
        mvPosition.xy+=size*position.xy*vec2(2.13,1.27)*(.65+age*.67);
        mistUV=position.xy;
        density=.29*sin(age*3.14159);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float clock;
      varying vec2 mistUV;
      varying float density;
      ${Ct}
      void main(){
        float fog=1.-smoothstep(.02,.51,length(mistUV));
        float roll=fallNoise(mistUV*4.+vec2(.21,-.64)*clock);
        gl_FragColor=vec4(.61,.87,1.,density*fog*(.55+.65*roll));
        ${wt}
      }`}),24);for(let e=0;e<i.count;e++){let n=e<10;i.setMatrixAt(e,new S().makeTranslation((n?.3:-.55)+Math.sin(e*2.4)*(n?.85:1.35),n?t:r,(n?-.77:3.5)+.39*Math.cos(e*1.4)))}return i.computeBoundingSphere(),i.boundingSphere.radius+=3,i}var kt=-.17,At=5.4,jt=21.2;function Mt(e){let t=new ue,n=152,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=e=>e[Math.floor(r()*e.length)],a=[0xe6c6a4,0xf4d6b4,0xe4c8aa,0xffdfb3,0xe6c8b1],s=[0xffebcb,0xffddb7,0xffe6c0,0xf7d4b7],c=[9209486,9800579,8287351,9733507],u=(e,n,r,i,a,o,s,c=.054,l=0)=>t.part(new D(i,a,o,1,c),e,n,r,s,l);function f(e,n,a,o,s){let c=(e,n,r,i,a,o,s)=>t.part(new l(1).scale(i,a,i*.85),e,n,r,o,s);for(let t=0;t<5;t++){let l=e+(t/4-.5)*s,u=o*(t===2?1:.28+.54*r()),d=Math.ceil(u/.155);for(let e=0;e<d;e++){let o=e/d,s=(.12+.06*r())*(1-.74*o);c(l+.064*Math.sin(8*o+t),n-u*o,a+.035*Math.sin(9*o)-.06*o,s,.19,i(e<2?[0xa8c13c,9611561]:[4744990,7046434,5469735]),e%2?.32:-.32)}for(let e=0;e<4;e++)c(l+.2*(r()-.5),n+.065+r()*.08,a-e*.14,.14,.17,i([0xa2b52c,0xd3db4a,9546534,0xcbbd27]),r()-.5)}}let p=e/5,m=le.west[1]+.22,h=p*.469,g=p*.352,_=m+h,v=_+.46;for(let e=0;e<=5;e++){let t=(e-2.5)*p,n=e===0||e===5,o=n?1.29:p-2*g,l=(m+1)/16;for(let s=0;s<16;s++){let d=-1+s*l,f=.99+.06*r()+(n?.22:0),p=d<2?6446185:i(d<5?c:a),m=o+.024*r()+.17*Math.max(0,1-s/10);if(s%4==e%3&&d>4)for(let e of[-1,1])u(t+e*m*.25,d+l*.5,0,m/2,l,f+e*.015,p,.032);else u(t,d+l*.5,0,m,l,f,p,.041)}if(u(t,m-.22,0,o+.13,.13,1.2,0xb18e78,.025),u(t,m-.075,0,o+.27,.18,1.36,0xffdbad,.032),n){u(t,m+h*.5,0,o,h,1.21,i(a)),u(t,_+.21,0,o+.12,.48,1.32,i(s));for(let e of[-1,1])u(t+e*.307,v+.19,0,.61,.5,1.2,i(a)),u(t+e*.327,v+.5,0,.65,.22,1.34,i(s));u(t+(e?.23:-.22),v+.68,-.16,.57,.24,.88,0xeac9aa)}}for(let e=-2;e<=2;e++){let n=e*p,s=p*.5,c=new d;c.moveTo(-s,0),c.lineTo(-s,h),c.lineTo(s,h),c.lineTo(s,0),c.absarc(0,0,h-.06,0,Math.PI,!1),c.closePath(),t.part(new o(c,{depth:.86,bevelEnabled:!1,curveSegments:12}),n,m,-.43,0xceaa95);for(let e=0;e<9;e++){let s=Math.PI*(e+.045)/9,c=Math.PI*(e+.955)/9,l=e===4,u=g-(l?.079:0),f=h+(l?.07:0),p=new d;p.moveTo(Math.cos(s)*u,Math.sin(s)*u);for(let[e,t]of[[s,f],[c,f],[c,u]])p.lineTo(Math.cos(e)*t,Math.sin(e)*t);p.closePath();let _=l?1.16:1+.038*r();t.part(new o(p,{depth:_,bevelThickness:.024,bevelSize:.022,bevelSegments:1}),n,m,-_*.5,l?0xffedca:i(a))}}for(let t=0;t<13;t++){let n=e/13,r=(t-6)*n;u(r,_+.11,0,n,.24,1.09,i(a),.027),u(r,_+.34,0,n,.23,1.27,i(s),.028)}u(0,v+.001,0,e-1.05,.04,.43,6657164,.01);for(let t of[-1,1])for(let n=-5;n<=5;n++){let r=(e-1.05)/11;u(n*r,v+.06,t*.39,r,.14,.37,i(s),.021)}for(let[e,t,n]of[[-6.58,2.85,.89],[-5.66,1.29,.51],[-1.52,2.02,1.22],[3.97,1.3,.68],[4.48,2.6,.73]])f(e,v+.12,.68,t,n);function y(e,t,n,a,o,s){let c=Math.ceil((o+1)/1.6),l=-1;for(let d=0;d<c;d++){let f=(o-l)/(c-d)*(d===c-1?1:.86+r()*.28),p=.99+.07*r()+.18*(1-d/c),m=l<1.5?4605268:i(s?[7625834,8809331,6706021,7890539]:[0xad6245,0xcb7752,0xc57253,0xdf8d58]),h=(1-d/c)**2;u(e+(r()-.5)*.17+h*Math.sign(e)*n*.27,l+f/2,t+(r()-.5)*.19,n*p,f+.109,a*p,m,Math.min(.24,n*.26),.139*(r()-.5)),l+=f}}function b(e,n,a,o){for(let s=0;s<9;s++){let c=s*2.4,u=o*(.39+r()*.27),d=o*Math.sqrt(s/9);t.part(new l(1,1).scale(u,u*.79,u*.84),e+d*Math.cos(c),n+u*.42,a+d*.66*Math.sin(c),i([4089125,8034602,8892201,5799201]))}for(let s=0;s<12;s++){let s=.12*o;t.part(new l(s),e+(r()-.5)*o,n+(.52+.24*r())*o,a+.6*r()*o,i([0xf6bd36,0xe3b627,0xe2d658,0xb1c832]))}}y(1.08,-4.65,3.42,2.86,21.02,!0),y(-.75,-4.91,1.06,2.09,21.71,!0),y(-1.43,-4.48,.85,1.74,17.599999999999998,!1),y(2.83,-4.96,1.19,2.54,21.36,!0),y(3.65,-4.82,1.17,1.85,14.5,!1),y(2.91,-3.35,1.21,1.38,16.6,!0),y(-.89,-3.53,.92,.88,14.29,!0),b(-1.43,17.599999999999998,-4.45,.48),b(2.91,16.6,-3.27,.56),f(-1.46,17.59,-3.58,4.3,.61),f(2.83,16.53,-2.59,3.1,.7),y(1.14,-5.79,2.9,1.13,21.669999999999998,!0),b(2.86,21.32,-4.45,.61),b(-.65,21.7,-4.37,.45),f(-.81,21.71,-3.78,2.23,.87),f(2.9,21.36,-3.59,1.78,.69),y(.23,-.75,2.89,4.2,5.2,!0),y(-1.32,1.15,.82,1.41,5.53,!0),y(1.26,1.06,.68,1.13,5.630000000000001,!0),f(-1.38,5.53,1.92,1.72,.52),f(1.26,5.630000000000001,1.72,.89,.43),b(1.26,5.6000000000000005,1.04,.48),b(-1.41,5.5,1.31,.33),y(-2.04,.42,.94,2,3.6,!0),y(1.82,1.36,.86,1.17,2.8,!0),b(-2.04,3.55,.74,.51),f(-2.07,3.56,1.54,1.91,.55),b(1.87,2.78,1.46,.43);for(let[e,t,n,r]of[[-2.45,1.72,.8,1.4],[-1.92,2.2,.62,.88],[-2.19,3.27,.51,.24],[1.43,2.7,.77,.61],[1.24,3.37,.38,.14],[2.48,2.27,.92,1.34],[2.2,3.2,.57,.3],[1.69,4.9,.5,.15]])y(e,t,n,n*1.1,r,!0);for(let[t,n]of[[-e/2,le.west[1]],[e/2,le.east[1]]])b(t+.34,n-.02,.67,.34),b(t-.48,n-.02,.71,.27),u(t-.08,n+.08,.73,.51,.29,.42,i(a),.052,.14);let x=t.finish(`Fused Shelves / limestone arcade and spring`);return x.material.customProgramCacheKey=()=>`fused-limestone`,x.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 stoneAt;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
stoneAt=position;`),e.fragmentShader=Ct+`
varying vec3 stoneAt;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 plane = stoneAt.xy + stoneAt.z * vec2(.52,-.43);
      float grain = fallNoise(plane * vec2(7.,14.));
      float veil = fallNoise(plane * vec2(1.74,2.16));
      float tooth = smoothstep(.58,.81,grain) * smoothstep(.4,.72,veil);
      diffuseColor.rgb *= .87 + .18*veil + .12*grain - .19*tooth;
      diffuseColor.rgb *= mix(vec3(.54,.63,.75),vec3(1.),smoothstep(0.,10.,stoneAt.y));
    `).replace(`#include <opaque_fragment>`,`
      // Cool water bounce on the shaded channel wall and beneath the
      // masonry. Fade before reaching the open sunlit crowns.
      float reach=abs(stoneAt.x+.22)+.27*abs(stoneAt.z-1.42);
      float inlet=(1.-smoothstep(.58,4.38,reach))*(1.-smoothstep(2.,9.,stoneAt.y));
      float spring=1.-smoothstep(1.,5.,abs(stoneAt.x-.9)+.54*abs(stoneAt.z+3.));
      float blue=inlet+.40*spring;
      outgoingLight+=vec3(.024,.069,.104)*blue*(.8+.32*veil);
      #include <opaque_fragment>
    `)},x}function Nt(e){let[t,n,r]=le.west,[i,a,o]=le.east,c=new s,l={value:0},u={group:c,tick:e=>{l.value=e}},d=(t+i)/2,f=(r+o)/2;c.name=`Fused Shelves / high falls`;let p=Math.atan2(r-o,i-t),m=Math.sin(p),h=Math.cos(p);for(let[s,c,l]of[[t,n,r],[i,a,o]]){if(ne(e,s,l)!==c)return u;for(let t of[-.62,.62])for(let n of[-.56,.84])if(ne(e,s+t*h+n*m,l-t*m+n*h)!==c)return u}for(let t=d-2.75;t<d+3;t+=.5)for(let n=f-5.75;n<f+4;n+=.5)if(ne(e,t,n)>=0)return u;let g=new s;return g.position.set(d,0,f),g.rotation.y=p,c.add(g),g.add(Mt(Math.hypot(i-t,o-r)),Et(l,jt,At,kt),Dt(l,At,kt)),c.traverse(e=>{e.raycast=()=>{}}),u}export{Xe as a,We as c,Te as d,Ee as f,Qe as i,Je as l,bt as n,Ge as o,St as r,Ze as s,Nt as t,Ye as u};