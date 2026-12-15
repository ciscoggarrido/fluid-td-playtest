import{$ as e,A as t,At as n,Et as r,Gt as i,Jt as a,L as o,P as s,R as c,S as l,Ut as u,V as d,Vt as f,c as p,et as m,g as h,i as g,j as _,jt as v,k as y,lt as b,mt as x,nt as S,ot as C,p as ee,tt as w,u as T,v as E}from"./three.module-CsR5_zU9.js";import{t as D}from"./RoundedBoxGeometry-BvZFg_JL.js";import{$ as O,Q as k,ht as A,lt as j,mt as te,pt as ne}from"./lake-site-BNygLS3H.js";import{a as re,c as ie,l as ae,n as oe,o as se,t as M,w as ce}from"./indigo-grid-CA0KKNjT.js";import{t as le}from"./fused-level-BGglLwrb.js";import{_ as ue,a as N,f as de,g as fe,h as P,m as pe,o as F,p as me,t as he,u as I}from"./pines-DNi_I1LO.js";var ge=new D(1,1,1,1,.072);ge.computeVertexNormals();var _e={value:0};function ve(e){_e.value+=e}var ye=new n({uniforms:{phase:_e},vertexShader:`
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
    }`});function be(){let e=new w(ge,ye);return e.userData.indigoShared=!0,e}var xe=new C({vertexColors:!0,side:2,roughness:.83}),Se=new n({uniforms:{phase:_e},transparent:!0,blending:2,depthWrite:!1,side:2,vertexShader:`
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
    }`}),Ce=new x(1,1);function we(e){e.removeFromParent(),e.traverse(e=>{e instanceof d&&e.dispose(),e instanceof w&&!e.userData.indigoShared&&e.geometry.dispose()})}function Te(t,n){let r=new s;r.name=`Indigo Bloom / wall deposits`;let i=O(t,n);for(let t of n){let n=[],o=[],s=[],c=[],l=(e,t,n,r)=>{s.push(...e,...t,...n);let i=new h(r);for(let e=0;e<3;e++)c.push(i.r,i.g,i.b)};for(let{wall:r,pocket:s,i:c,low:u,high:d}of i){if(r.vein!==t)continue;let{x:i,z:f,dx:p,dz:h}=r,g=Math.abs(h),_=Math.abs(p),v=new m().makeRotationY(Math.atan2(p,h));v.setPosition(i+.5+p*.5,0,f+.5+h*.5);let b=(e,t,n)=>[i+.5+p*(.5+n)+g*e,t,f+.5+h*(.5+n)+_*e],x=(e,t,n,r,i,o,s,c=0,l=0,u=0)=>{let d=new m().makeRotationFromEuler(new y(c,l,u));d.scale(new a(i,o,s)),d.setPosition(t*(h-p),n,r),e.push(d.premultiply(v))},{centre:S,height:C,outline:ee}=s,w=i*31.7+f*13.4,T=e=>.5+.5*Math.sin(w+e*71.52),E=Math.min(1,(d-u)/1.94);for(let t of[-1,1]){let n=[-.5,-.31-T(t)*.13,.09-T(t+2)*.23,.27+T(t+3)*.1,.5].map((n,r)=>{let i=ee(n,t),a=t*E,o=r===0||r===4,c=o&&s.depth(n,S)<.03?-.016:(t<0?.215:.093)*(o?.73:.51+.52*T(r+t)),l=(o?.185:.125+.147*T(r+t*3))*a,f=t=>e.clamp(t,u+.02,d-.03);return[b(n,f(i+l),-.045),b(n,f(i+l*.45),c),b(n,f(i-.041*a),c+.019),b(n,f(i-.3*a),-.241)]});for(let e=1;e<n.length;e++){let r=n[e-1],i=n[e],a=T(e)>.5?`#cc7950`:`#e08e5f`;l(r[0],r[1],i[1],a),l(r[0],i[1],i[0],`#cd6841`),l(r[1],i[1],r[2],t>0?`#ab503c`:`#ffb877`),l(i[1],r[2],i[2],t>0?`#954438`:`#e99065`),l(r[2],i[2],i[3],t>0?`#542441`:`#804468`),l(r[2],r[3],i[3],`#623260`)}}for(let e of[-1,1]){let t=T(20+e)>.4?1:-1,n=(.09+T(8+e)*.12)*t,r=ee(n,e),i=(e>0?d-r:r-u)-.111;if(i<.3)continue;let a=[0,.23,.49,.59,1].map((a,o)=>{let s=n+t*[0,.023,.121,.042,.213][o],c=r+e*a*Math.min(.789,i),l=(1-a)*.031;return[b(s-l,c,.049),b(s+l,c,.049),b(s+l*1.72,c,.049)]});for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e];l(t[0],t[1],n[1],`#672f35`),l(t[0],n[0],n[1],`#71303a`),l(t[1],t[2],n[2],`#f49b5c`),l(t[1],n[2],n[1],`#f49b5c`)}}let D=c%2==0,O=S+(D?-.09:.06)*E,k=(D?.14:-.05)+.1*(T(4)-.5),A=(D?.865:.52)*E,j=D?.23:-.31;x(n,k,O,D?.16:.09,A,A,A,-.2,.12+.17*T(5),j),x(o,k,S,.213,1.78*E,1.78*E,1),D&&x(o,k+A*.292,O+.648*A,.225+A*.56,.35*E,.356*E,1);for(let e=0;e<6;e++){let t=e%2==0?-1:1,r=e===0?D?-.32:.33:e===1?-.24:T(8+e)*.798-.399,i=e<2?S+(e===0?D?.18:.14:.46)*C:ee(r,t)-t*(.091+.012*T(e))*E,a=(e===0?D?.337:.39:e===1?.24:.08+T(14+e)*.118)*E,s=e<2?.029:t<0?.097:.022;x(n,r,i,s,a,a,a,-.09-T(e+17)*.4,T(e+6)*.55-.17,T(e)*.85-.4),e===0&&!D&&x(o,r-.142*E,i+.158*E,s+.26*E,.17*E,.21*E,1)}}if(!n.length)continue;let u=new T;u.setAttribute(`position`,new _(s,3)),u.setAttribute(`color`,new _(c,3)),u.computeVertexNormals();let f=new w(u,xe);f.receiveShadow=!0,f.castShadow=!0,r.add(f);function p(e,t,n){let i=new d(e,t,n.length);n.forEach((e,t)=>i.setMatrixAt(t,e)),i.userData.indigoShared=!0,i.castShadow=t===ye,r.add(i)}p(ge,ye,n),p(Ce,Se,o)}return r}var L=(e,t=.37,n=.1)=>new C({color:e,roughness:t,metalness:n}),R=L(`#fff1d9`,.27),Ee=L(`#00b8bc`,.22,.14),De=L(`#9251d2`,.33),Oe=L(`#5dedd1`,.23),z=L(`#146b7b`),ke=L(`#ff5930`,.26),B=L(`#27314c`,.48),V=L(`#ffbf16`,.27),Ae=L(`#fffdf3`),H=L(`#a5a9bd`,.31,.53),U=L(`#666a86`,.31,.32),je=L(`#181d34`,.67,.02),Me=L(`#586079`,.59),Ne=L(`#e1b8ff`,.29),Pe=L(`#ce8ef9`,.31),Fe=new b(1,0),Ie=new S({color:new h(.72,.36,1.08),transparent:!0,opacity:.76,depthWrite:!1}),Le=new C({color:`#d5b8ff`,emissive:`#8770f6`,emissiveIntensity:.65,roughness:.28}),Re=new n({transparent:!0,depthWrite:!1,vertexShader:`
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
    }`}),ze=new C({vertexColors:!0});ze.onBeforeCompile=e=>{e.vertexShader=`varying vec2 coat;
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
    `)};function Be(e){let t=[],n=[],r=[],i=[];e.traverse(e=>{if(!(e instanceof w))return;if(!(e.material instanceof C))throw Error(`Only solid Indigo parts can be batched`);let a=e.material,o=e.geometry,s=a.color;e.updateWorldMatrix(!0,!1),o.applyMatrix4(e.matrixWorld);let c=o.getAttribute(`position`),l=o.getAttribute(`normal`);for(let e=0;e<(o.index?.count??c.count);e++){let u=o.index?.getX(e)??e;t.push(c.getX(u),c.getY(u),c.getZ(u)),n.push(l.getX(u),l.getY(u),l.getZ(u)),r.push(s.r,s.g,s.b),i.push(a.roughness,a.metalness)}o.dispose()});let a=new T;a.setAttribute(`position`,new _(t,3)),a.setAttribute(`normal`,new _(n,3)),a.setAttribute(`color`,new _(r,3)),a.setAttribute(`uv`,new _(i,2));let o=new w(a,ze);return o.castShadow=!0,o.receiveShadow=!0,o}function W(e,t,n,r,i,a){let o=new w(t,n);return o.position.set(r,i,a),o.castShadow=!n.transparent,o.receiveShadow=!0,e.add(o),o}function G(e,t,n,r,i,a=0,o=0,s=0,c=Math.min(.09,n*.22,t*.22,r*.22)){return W(e,new D(t,n,r,c>.13?3:1,c),i,a,o,s)}function K(e,t,n,r,i=0,a=0,o=0){return W(e,new l(t,t,n,t>.28?32:16),r,i,a,o)}function Ve(e,t,n,r,i,a,o){return W(e,new f(t,n,8,36),r,i,a,o)}function He(e){let n=new v;n.moveTo(-.92,0),n.lineTo(-.92,.38),n.quadraticCurveTo(-.92,.94,-.39,.94),n.lineTo(.38,.94),n.quadraticCurveTo(.92,.94,.92,.38),n.lineTo(.92,-.04),n.lineTo(.66,-.04),n.lineTo(.66,.34),n.quadraticCurveTo(.66,.69,.34,.69),n.lineTo(-.34,.69),n.quadraticCurveTo(-.66,.69,-.66,.36),n.lineTo(-.66,0),W(e,new t(n,{depth:.26,bevelSegments:3,bevelSize:.052,bevelThickness:.052,curveSegments:8}),V,.1,2.606,-.16).rotation.y=-.37;let r=G(e,.57,.35,.55,B,-.65,2.515,-.31);r.rotation.y=-.37,K(e,.184,.13,U,-.914,2.551,-.31).rotation.z=Math.PI/2;for(let[t,n,r,i]of[[.56,.226,.32,V],[.739,.151,.078,U],[.79,.106,.059,H]])K(e,n,r,i,.84,2.721,t).rotation.x=Math.PI/2}function Ue(t,n){let i=new s,o=new s;G(i,3.72,.23,3.65,B,0,.135,0,.11),G(i,3.53,.125,3.42,U,0,.227,0,.06),G(i,3.35,.105,3.27,je,0,.281,0);for(let e of[-1.57,1.57])for(let t of[-1.55,1.55])G(i,.51,.23,.49,R,e,.226,t,.105),K(i,.118,.043,U,e,.352,t),G(i,.13,.025,.029,B,e,.38,t).rotation.y=e*t*.32;t.add(Be(i)),G(o,3.16,.41,2.7,B,.02,.47,-.02,.198),G(o,2.02,.72,2.54,z,-.51,.75,-.1,.28);let c=G(o,1.97,1.94,2.35,Ee,-.52,1.37,-.1,.436),d=c.geometry.getAttribute(`position`);for(let t=0;t<d.count;t++){let n=1-.145*e.smoothstep(d.getY(t),-.38,.99);d.setXYZ(t,d.getX(t)*n,d.getY(t),d.getZ(t)*n)}c.geometry.normalizeNormals(),G(o,1.32,.19,1.48,z,-.55,2.23,-.15,.093),G(o,1.34,.29,1.52,R,-.55,2.287,-.15,.14),G(o,.87,.82,1.7,R,-1.15,.96,-.04,.22);for(let e of[.79,.99,1.19])G(o,.053,.092,.66,B,-1.59,e,.12,.026);for(let e of[-1.065,-.25])K(o,.096,.06,H,e,.81,1.115).rotation.x=Math.PI/2,G(o,.13,.029,.03,U,e,.81,1.146).rotation.z=.73;let p=new s;p.position.set(-.65,1.437,1.075),p.rotation.x=-.37,o.add(p),K(p,.514,.195,z,0,0,-.045).rotation.x=Math.PI/2,K(p,.482,.149,V,0,0,.033).rotation.x=Math.PI/2,Ve(p,.438,.057,V,0,0,.115),K(p,.396,.063,Ae,0,0,.087).rotation.x=Math.PI/2;for(let[e,t,n]of[[ke,.23,.7],[V,.93,.91],[Ee,1.84,1.07]])W(p,new r(.265,.33,24,1,t,n),e,0,0,.122);for(let e=0;e<7;e++){let t=.23+e*.447;G(p,.021,.109,.008,B,.3*Math.cos(t),.3*Math.sin(t),.13).rotation.z=t-Math.PI/2}K(p,.083,.05,ke,0,0,.166).rotation.x=Math.PI/2,K(p,.037,.026,H,0,0,.193).rotation.x=Math.PI/2;for(let e of[-.187,.187])K(p,.029,.018,U,e,-.18,.124).rotation.x=Math.PI/2;for(let e of[-.076,0,.076])G(p,.046,.023,.009,z,e,-.21,.121);let m=new s,g=new s;m.position.copy(p.position),m.rotation.copy(p.rotation),n.add(m),m.add(g);let _=W(g,new E(.053,.302,8),ke,0,.15,.166);_.castShadow=!1,g.rotation.z=-.66,He(o);let v=[new a(-1.22,1.86,.52),new a(-1.58,1.91,.54),new a(-1.733,1.97,.16),new a(-1.62,2.08,-.64),new a(-1.24,2.08,-1.38),new a(-.96,2.01,-1.94)],y=new ee(v),b=new a(0,0,1);W(o,new u(y,36,.245,16,!1),De,0,0,0);for(let[e,t,n]of[[-1.27,.382,z],[-1.4,.33,B]])K(o,t,.16,n,e,1.86,.52).rotation.z=Math.PI/2;let x=Le.clone(),C=[];for(let e=1;e<=12;e++){let t=e/13,r=y.getPointAt(t),i=W(n,new f(.23,.069,8,18),e%3?De:Pe,r.x,r.y,r.z);i.quaternion.setFromUnitVectors(b,y.getTangentAt(t).normalize()),C.push(i)}let w=new s;w.position.copy(v[5]),n.add(w),K(w,.414,.17,R,0,0,.065).rotation.x=Math.PI/2,K(w,.355,.11,U,0,0,-.026).rotation.x=Math.PI/2,Ve(w,.288,.053,x,0,0,-.095).castShadow=!1,G(o,1.64,.57,1.95,R,.96,.676,.28,.256),G(o,1.17,.23,1.25,B,1,.594,1.32,.109),G(o,.82,.06,1.1,Me,1,.689,1.4);for(let e=0;e<5;e++)G(o,.83,.021,.039,je,1,.727,.98+e*.206);for(let e of[.5,1.5])G(o,.164,.3,1.01,Ee,e,.633,1.45,.077),G(o,.117,.075,.92,H,e,.773,1.41),K(o,.128,.21,H,e,.599,1.806).rotation.z=Math.PI/2,K(o,.075,.221,V,e,.599,1.806).rotation.z=Math.PI/2;let T=.36;for(let[e,t,n,r]of[[.7,.2,.87,U],[.656,.075,.978,H],[.656,.077,2.18,H],[.699,.147,2.266,U],[.671,.159,2.39,R],[.511,.129,2.519,R],[.299,.091,2.611,B]])K(o,e,t,r,1,n,T);for(let[e,t,n]of[[.626,2.401,R],[.468,2.532,R],[.631,.932,U]])Ve(o,e,.057,n,1,t,T).rotation.x=Math.PI/2;for(let e of[.583,1.417])G(o,.098,1.2,.105,U,e,1.57,-.105);n.add(Be(o));let D=W(n,new l(.61,.61,1.16,40,1,!0),Re,1,1.575,T);D.renderOrder=5;let O=new s;O.position.set(1,1.004,T),n.add(O);let k=new s;K(k,.51,.053,z);for(let e=0;e<5;e++){let t=e*Math.PI*.4;G(k,.162,.042,.28,Oe,Math.sin(t)*.35,.04,Math.cos(t)*.35).rotation.y=t+.4}O.add(Be(k));let A=be();A.visible=!1,n.add(A);let j=Array.from({length:3},()=>{let e=Ve(n,.514,.016,new S({color:new h(.35,.21,1.09),transparent:!0,opacity:0,depthWrite:!1,blending:2}),1,1.058,T);return e.rotation.x=Math.PI/2,e.renderOrder=3,e.visible=!1,e}),te=[-.198,.198].map(e=>G(n,.387,.095,.244,z,1+e,.818,1.213)),ne=Array.from({length:7},()=>{let e=W(n,Fe,Ie,0,0,0);return e.userData.indigoShared=!0,e.visible=!1,e}),re=new S({color:new h(.59,.32,1),transparent:!0,opacity:0,depthWrite:!1,blending:2}),ie=Ve(n,.323,.023,re,1,.825,1.53);return ie.rotation.x=Math.PI/2,ie.visible=!1,{lamp:K(n,.19,.076,Le,1.1,2.665,.32),rig:{needle:g,rings:j,shutters:te,ribs:C,dots:ne,impeller:O,collar:w,flash:ie,growing:A,glow:x,active:0,motion:0,charge:0,itemAge:-1,blocked:!1,dispose:()=>{j.forEach(e=>e.material.dispose()),re.dispose(),x.dispose()}}}}function We(t,n,r,i){r>0&&(t.motion+=r*(.7+t.active*.77));let a=t.active>0&&!t.blocked,o=t.charge;t.growing.visible=a&&t.itemAge<0&&o>.05,t.growing.position.set(1,1.22+.162*o,.4),t.growing.scale.setScalar(.534*o**.59),t.growing.rotation.y=i?0:.73+(1-o)*1.3;let s=t.itemAge<0?0:e.smoothstep(t.itemAge,.42,.68),c=t.motion,l=Math.min(1,n*22);t.needle.rotation.z=e.lerp(t.needle.rotation.z,.82-1.6*o+(t.blocked?.19:0),l),!i&&a&&(t.impeller.rotation.y-=r*(3+7*o));let u=i||!a?0:Math.sin(c*14)*.09;t.collar.scale.set(1+u,1+u,1),t.glow.emissiveIntensity=t.blocked?.25:a?.45+o*.72:.08;for(let e=0;e<t.ribs.length;e++)t.ribs[e].scale.setScalar(1+(!i&&a?.16*Math.max(0,Math.sin(c*10+e*.69)):0));t.shutters.forEach((t,n)=>t.position.x=e.lerp(t.position.x,1+(n===0?-1:1)*(.19+.29*s),l)),t.rings.forEach((e,n)=>{let r=(c*1.6+n/3)%1;e.visible=!i&&a&&t.itemAge<.76,e.position.y=1.064+r*1.03,e.scale.setScalar(.85+r*.15),e.material.opacity=e.visible?.45*Math.sin(r*Math.PI):0}),t.dots.forEach((e,n)=>{let r=(c*1.85+n/7)%1,s=.35*(1-r),l=n*2.39+c*.9;e.visible=!i&&a&&t.itemAge<0&&o>.08,e.position.set(-.96+Math.cos(l)*s,2.01+Math.sin(l)*s,-2.62+r*.56),e.scale.setScalar(.069*(.3+Math.sin(r*Math.PI)))});let d=!i&&!t.blocked&&t.itemAge>.83&&t.itemAge<1;t.flash.visible=d,t.flash.material.opacity=d?.55*(1-e.smoothstep(t.itemAge,.83,1)):0,t.flash.scale.setScalar(.67+.53*Math.max(0,t.itemAge))}var Ge=new Map;function Ke(e,t,n){let r=Ge.get(t);if(!r){let e=new s;n(e),r=Be(e).geometry,Ge.set(t,r)}let i=W(e,r,ze,0,0,0);return i.userData.indigoShared=!0,i}function qe(e,t,n){let r=ce(n.x,n.z),i=[],a=[],o=[];Ke(e,`shoes`,e=>{for(let t of[-.47,.47])for(let n of[-.47,.47])G(e,.16,.53,.17,U,t,.303,n),G(e,.21,.128,.21,B,t,.077,n)});let c=new s;c.position.y=M,t.add(c),Ke(c,`junction`,e=>{G(e,1.119,.135,1.119,B,0,-.077,0,.065),G(e,.974,.065,.974,je,0,-.001,0),G(e,.867,.056,.867,Me,0,.013,0);for(let t of[-1,1]){let n=G(e,.336,.026,.097,Ne,t*.122,.055,.092);n.rotation.y=t*.651;let r=G(e,.265,.022,.055,Pe,t*.098,.055,-.125);r.rotation.y=t*.651}});for(let e=0;e<4;e++){let[t,l]=oe[e],u=new s,d=e===(n.rotation??0),f=n.id<0?0:ce(n.x+t*.98,n.z+l*.98)-r;u.rotation.y=-((e-(n.rotation??0)+4)%4)*Math.PI/2,c.add(u),i.push(u);let m=new s;m.rotation.x=-Math.atan2(f,1),u.add(m);let h=Math.hypot(1,f),g=Ke(m,`arm`,e=>{G(e,1.07,.116,.545,B,0,-.074,.73),G(e,.887,.046,.563,je,0,-.001,.715);for(let t of[-.515,.515])G(e,.146,.18,.529,R,t,-.007,.741,.053),G(e,.152,.19,.168,Ee,t,-.002,.911,.043),G(e,.115,.029,.164,H,t,.091,.627)});g.scale.z=h;let _=Ke(m,`slats`,e=>{for(let t=0;t<3;t++)G(e,.839,.029,.134,Me,0,.029,.434+t*.168),W(e,new p(.765,.008,.015),U,0,.044,.381+t*.168)});_.scale.z=h,_.position.z=h*.083,o.push({mesh:_,span:h,out:d});let v=Ke(c,`guard`,e=>{G(e,.978,.19,.144,R,0,-.006,.516,.055),G(e,.556,.196,.153,z,0,-.009,.522,.05),G(e,.36,.031,.067,Pe,0,.082,.516);for(let t of[-.391,.391])K(e,.105,.17,U,t,-.018,.523).rotation.x=Math.PI/2,K(e,.059,.19,V,t,-.018,.522).rotation.x=Math.PI/2});v.rotation.y=u.rotation.y,a.push(v),u.visible=d||e===((n.rotation??0)+2)%4,v.visible=!u.visible}return{lamp:G(c,.077,.034,.159,Le,.517,.094,.703),belt:{lanes:i,caps:a,slats:o,n,rolling:!1,feed:0}}}function Je(e,t){let n=e.n.rotation??0;e.lanes.forEach((r,i)=>{r.visible=i===n||(t?.size?t.has(i):i===(n+2)%4),e.caps[i].visible=!r.visible})}function Ye(e,t,n){if(!(n||!e.rolling||t<=0)){e.feed=(e.feed+t*6.6)%1;for(let t of e.slats)t.mesh.position.z=(t.out?e.feed:1-e.feed)*t.span*.168}}function Xe(e){let t=new Map,n=new Map;for(let n of e)n.kind===`belt`&&t.set(n.x+`:`+n.z,n.id);for(let r of e){if(r.kind!==`belt`&&r.kind!==`bloom`)continue;let e=r.rotation??0,[i,a]=oe[e],o=r.kind===`bloom`?ie(r,`out`):{x:r.x+i*2,z:r.z+a*2},s=t.get(o.x+`:`+o.z);if(s===void 0)continue;let c=n.get(s)??new Set;c.add((e+2)%4),n.set(s,c)}return n}var Ze=class{entries=new Map;receivers=new Map;root;constructor(e){this.root=e}set(t,n){let r=new Set,i=new Set,o=n.get(0);if(o&&t)for(let e of n.values()){if(e.kind!==`belt`)continue;let t=se(e);if(!ae(t,o)||!re(e,t)||(i.add(e.id),this.receivers.has(e.id)))continue;let n=new s;n.name=`HQ Indigo receiver`;let[r,a]=oe[e.rotation??0];n.position.set(e.x+r*1.32,ce(t.x,t.z),e.z+a*1.32),n.rotation.y=-(e.rotation??0)*Math.PI/2,Ke(n,`receiver`,e=>{G(e,1.14,.152,.66,B,0,M-.025,0);for(let t of[-.492,.492])G(e,.18,.76,.71,R,t,M+.29,0),G(e,.13,.43,.11,Ee,t,M+.3,-.332);G(e,1.16,.205,.604,z,0,M+.729,.034),G(e,.755,.151,.517,De,0,M+.76,-.065)}),G(n,.447,.06,.212,Le,0,M+.85,-.125),this.root.add(n),this.receivers.set(e.id,n)}for(let[e,t]of this.receivers)i.has(e)||(t.removeFromParent(),t.traverse(e=>{e instanceof w&&!e.userData.indigoShared&&e.geometry.dispose()}),this.receivers.delete(e));for(let i of t?.cargo??[]){let t=n.get(i.from);if(!t)continue;r.add(i.id);let o=this.entries.get(i.id);if(!o){let e=be();e.scale.setScalar(.534),this.root.add(e),o={mesh:e,kind:t.kind,progress:0,target:new a,ready:!1},this.entries.set(i.id,o)}let s=t.rotation??0,[c,l]=oe[s],u=i.progress;if(t.kind===`bloom`){let n=.4+e.smoothstep(u,.49,.93)*1.32,r=e.smoothstep(u,0,.37),i=t.x+l+c*n,a=t.z-c+l*n,s=e.lerp(1.38,1.571,r)-(1.571-M-.291)*e.smoothstep(u,.48,.94);o.target.set(i,ce(t.x,t.z)+s,a),o.mesh.visible=!0}else{let[e,n]=oe[i.incoming??s],r=Math.min(1,u*2),a=Math.max(0,u*2-1),d=t.x-+e*(1-r)+c*1*a,f=t.z-+n*(1-r)+l*1*a;o.target.set(d,ce(t.x+(d-t.x)*.97,t.z+(f-t.z)*.97)+M+.296,f),o.mesh.visible=!0}o.ready||(o.mesh.position.copy(o.target),o.ready=!0),o.kind=t.kind,o.progress=u}for(let[e,t]of this.entries)r.has(e)||(t.mesh.removeFromParent(),this.entries.delete(e))}animate(e,t,n){n||ve(t);for(let t of this.entries.values())t.mesh.position.lerp(t.target,1-Math.exp(-e*28)),t.mesh.rotation.y=!n&&t.kind===`bloom`?(1-t.progress)*.73:0,t.mesh.rotation.z=!n&&t.kind===`bloom`?.12*Math.sin(Math.PI*t.progress):0}},{cos:q,sin:J}=Math;function Y(e,t,n,r,i,a,o){e.grain=`leaves`;let s=e.rand()*fe,c=i<.55,l=c?8:15,u=c?2:8,d=c?[[-.52,.85,1062458],[.22,1,3371060],[.84,.57,9547056]]:[[-.82,.6,1125430],[-.34,.98,934465],[.18,1,1989695],[.54,.84,4356924],[.86,.57,0x98b32a]],f=[];for(let[c,[u,p,m]]of d.entries()){let d=[];for(let f=0;f<l;f++){let h=fe*f/l,g=s+h,_=.13*q(5*g)+.071*J(3*g)+.045*J(7*g+c*.46),v=p*(1+_),y=.17*J(5*g+.87)+.13*J(2*g);d.push(e.vertex(t+i*(v*q(h)+u*.12),n+a*(u+y*p),r+.92*i*v*J(h),m,o*(1.04+1.38*_-.19*q(h))))}c?e.band(f,d):e.cap(d,e.vertex(t,n-a,r,1060658)),f=d}e.cap(f,e.vertex(t+.16*i,n+a,r,0xe8ce48,o),!0);for(let o=0;o<u;o++){let c=s+fe*o/u,l=q(c),d=J(c),f=o%2==0?.35:.77,p=f<.5?.99:.62,m=[t+l*i*p*.74,n+a*f,r+d*i*p*.72],h=[t+i*(l*p*1.09+.09),n+a*(f+.18*e.rand()),r+d*i*p*1.08];pe(e,m,h,[-d*i*.131,a*.056,l*i*.132],f<.5?6922297:0xc1c737)}}function Qe(e){for(let t of[.36,1.31,2.19,3.25,4.18,5.61]){let n=q(t),r=J(t);P(e,[[-.06,.82,0,.22],[.23*n,.32,.23*r,.19],[.48*n,.13,.45*r,.13],[.83*n,-.06,.8*r,.04]],6)}P(e,[[0,-.15,0,.48],[-.11,.36,0,.33],[-.06,.68,.03,.27],[.22,1.24,.09,.22],[.43,1.65,.01,.17],[.3,2.09,-.1,.15],[.12,2.37,0,.1],[.14,2.85,.03,.067]],10);for(let[t,[n,r,i,a]]of[[-1.54,1.93,.16,.76],[1.58,2.05,.18,.71],[.43,2.26,-.96,.84],[-.74,2.47,-.77,.8],[-.76,2.32,.84,.81],[.78,2.46,.81,.76],[-.85,2.84,.06,.91],[1.05,2.94,-.14,.81],[.17,3.31,.27,.85]].entries()){P(e,[[t<2?-.05:.3,t<2?.56:t<6?1.25:1.87,0,.145],[.37*n,r-.97,.29*i,.115],[.81*n,r-.75,.82*i,.096],[n,r-.31,i,.058]],7);let o=.51+t*.075;Y(e,n,r,i,a,a*.79,o),Y(e,n-a*.64,r-.09,i+a*.36,a*.59,a*.51,o*.88),Y(e,n+a*.71,r-.23,i+a*.31,a*.57,a*.53,o*.94),t>4&&Y(e,n+a*.23,r+a*.29,i+a*.48,a*.53,a*.37,o*1.04);for(let o=0;o<6;o++){let s=o*fe/6+2.6*t,c=q(s),l=J(s),u=[n+.78*a*c,r+.06,i+.71*a*l];pe(e,u,[n+1.15*a*c,r-.52*a,i+1.09*a*l],[-.11*l,.026,.11*c],t<5?1466705:5735729)}}F(e,-.43,.29,.42,.32,.34),N(e,.47,.4,.49),he(e,.58,.45,.36,!0)}function $e(e){P(e,[[0,-.09,0,.21],[.02,.75,0,.12],[-.09,1.96,.02,.063],[.04,2.74,0,.034]],7);for(let t=0;t<5;t++){let n=.48+.51*t,r=.056*J(2*t),i=.7-.104*t,a=[];for(let[o,[s,c,l]]of[[.06,.22,1195064],[-.02,1,1331527],[.47,.68,3438142],[.77,.36,6852908]].entries()){let u=[];for(let a=0;a<14;a++){let o=fe*(a/14+.37*t),d=a%2==0?.77:1+.22*J(3*o+.3);u.push(e.vertex(r+c*i*d*q(o),n+s+.36*c*(.89-d),c*i*d*J(o),l,(.74+t*.105)*(1-.21*q(o))))}o?e.band(a,u):e.cap(u,e.vertex(r,n,0,733233)),a=u}e.cap(a,e.vertex(r-.07,n+1.23,0,t===4?0xb7bd36:8559909),!0)}N(e,-.29,.22,.37)}function X(e,t,n,r,i,a,o,s=!1){e.grain=`stone`;let c=[[-.98,-.71],[-.81,-1],[.83,-1],[1,-.74],[1,.79],[.81,1],[-.86,.94],[-1,.77]],l=e.rand()*.28-.14,u=e.rand()*.16-.08,d=.85+.23*e.rand(),f=s?[[-.42,1.26,2179671],[.07,1.19,4734284],[.26,1,8477012],[.44,1.04,0xb4674d],[.47,.946,8211013],[.49,1,0xc2724e],[.92,.91,0xe99861],[.98,.81,0xffbe82]]:[[-.36,.94,6964548],[.21,1.06,8016720],[.66,.99,0xb77852],[.88,.98,0xe09662],[.98,.77,0xffbc7b]],p=f.map(([s,d],f)=>c.map(([c,p],m)=>{let h=d*(1+.03*J(m*2+f*.2)+.03*e.rand());return[t+i*(c*h+l*s),n+a*(s+.018*p+.014*c)+c*i*.11,r+o*(p*h+u*s)]})),m=[];for(let t=0;t<8;t++){let n=0,r=0,i=d*(.91+.16*J(t*4.1+l*18));for(let[a,o]of p.entries()){let s=e.vertex(...o[t],f[a][2],i),c=e.vertex(...o[(t+1)%8],f[a][2],i*1.04);a&&(e.face(n,s,r),e.face(r,s,c)),n=s,r=c}m.push(e.vertex(...p.at(-1)[t],0xfdbc7c,d))}e.cap(m,e.vertex(t+i*l,n+a,r+o*u,0xffcf87,d),!0),e.grain=`leaves`}function et(e){X(e,-.21,0,-.27,.53,2.85,.64,!0),X(e,-.17,0,.47,.51,2.55,.47,!0),X(e,-.81,0,.14,.41,1.68,.62,!0),X(e,.66,0,.04,.47,2.19,.66,!0),X(e,.53,0,.68,.51,1.29,.42,!0),X(e,1.23,0,.59,.39,.73,.46,!0),X(e,-1.26,0,.4,.36,.62,.41,!0),X(e,-.37,0,1.1,.36,.73,.3,!0)}function tt(e){X(e,-.12,0,-.07,.51,3.54,.47,!0),X(e,.25,0,.27,.24,3.09,.29,!0),X(e,-.37,0,.41,.27,1.45,.25,!0),X(e,.48,0,-.21,.29,1.84,.41,!0),X(e,.58,0,.47,.23,.58,.33,!0),P(e,[[-.18,3.34,.4,.05],[.05,2.82,.45,.07],[-.03,1.49,.52,.03]],4,!1)}function nt(e){X(e,-.11,0,-.1,.57,1.23,.5,!0),F(e,.41,.21,.33,.65,.41),F(e,-.33,.46,.31,.51,.29)}function rt(e){X(e,.03,0,-.04,.66,1.37,.65),X(e,-.62,0,.07,.47,.79,.42),X(e,.47,0,.32,.33,.58,.39),F(e,-.17,.54,.24,.34,.31),Y(e,-.54,.21,.43,.41,.23,.94),N(e,.24,.59,.28)}function it(e){I(e,-.59,-.21,1.17,.79,.46),I(e,-.57,.58,1.13,.55,.44),I(e,.58,-.13,.82,.72,.41),N(e,-.56,.52,.39),F(e,.49,.53,.32,.42,.35),de(e,-.25,1.13,.44,.27),Y(e,.94,.28,.47,.43,.29,.86)}function at(e){I(e,-1.21,-.29,.84,.95,.47),I(e,-.37,-.17,.96,.86,.53),I(e,.59,-.14,.76,.63,.46),I(e,-.41,.69,1.04,.67,.46),X(e,-1.11,0,.47,.36,.42,.32),Y(e,.82,.32,.39,.48,.27,.96),N(e,-.41,.44,.35),he(e,-.61,.62,.39,!1)}function ot(e){F(e,-.52,.17,.26,.29,.25),X(e,.09,0,0,.36,.39,.36),F(e,.57,.06,.21,.23,.19),F(e,-.15,.45,.17,.13,.16)}function st(e){Y(e,-.22,.22,-.06,.44,.31,1.15),Y(e,.24,.27,0,.37,.39,.97),Y(e,.06,.14,.34,.28,.19,1.2)}function ct(e){N(e,.05,.08,.84),he(e,.08,.21,.83,!0),he(e,.52,.05,.59,!1)}function lt(e){Y(e,.04,.03,-.08,.39,.14,1.24),Y(e,.36,.04,-.09,.26,.13,.96),Y(e,-.38,.02,-.14,.47,.13,1.03);for(let[t,n]of[[-.54,.52],[-.33,1.23],[-.16,1.98],[.03,1.51],[.17,.86],[.29,1.17],[.52,.38]]){let r=17*t,i=e=>[t+.104*J(e*4+r),.13-n*e,.13+.086*J(3.1*e)+.06*J(r)];P(e,[[...i(0),.04],[...i(.46),.026],[...i(.93),.014]],4,!1);let a=Math.ceil(n*5);for(let t=0;t<a;t++){let n=t/a,[r,o,s]=i(n),c=(1-.45*n)*.127,l=n<.22?0x9db520:n<.64?6586924:4880165;pe(e,[r,o,s],[r+(t%2?.11:-.11),o-.32,s+.063],[c,.03,.04],l)}}}function ut(e){P(e,[[-.26,.02,-.78,.21],[.02,.21,-.4,.19],[.18,.19,-.03,.18],[.17,-.12,.21,.17],[.07,-.55,.29,.14],[-.4,-1.29,.26,.11],[-.58,-1.65,.19,.063],[-.71,-2.61,.16,.031]],7),P(e,[[.12,-.22,.19,.13],[.25,-.61,.16,.11],[.63,-1.12,.14,.067],[.49,-1.98,.17,.031]],6),P(e,[[.11,-.35,.31,.1],[-.39,-.78,.17,.075],[-.81,-1.08,.13,.028]],5),P(e,[[-.48,-1.47,.22,.08],[-.31,-1.68,.11,.046],[-.38,-2.25,.09,.023]],5),P(e,[[-.13,.23,-.37,.18],[-.29,.15,-.05,.17],[-.52,-.13,.23,.11],[-.79,-.56,.13,.09],[-1.14,-.99,.18,.033]],7),Y(e,-.2,.15,-.26,.57,.31,.84),Y(e,.43,.09,-.14,.46,.22,.83),N(e,.59,-.24,.41)}var dt={oak:Qe,cypress:$e,rubble:it,coping:at,talus:rt,scree:ot,sorrel:st,ivy:lt,roots:ut,skerry:et,spire:tt,reef:nt,bloom:ct,chip:e=>F(e,0,0,.44,.46,.38)};function ft(e){let t=new me(e===`rubble`||e===`coping`);return dt[e](t),t.finish(`Fused Shelves / `+e)}var{cos:Z,sin:Q,hypot:pt,PI:mt}=Math,ht={oak:[`tree`,.69],cypress:[`tree`,.29],rubble:[`rock`,.46],coping:[`rock`,.63],scree:[`rock`,.41],sorrel:[`bush`,.59],bloom:[`bush`,1],talus:[`rock`,.44],chip:[`bush`,.29]};function gt(e,t){let n=new s,r=new Map;for(let t of e)r.has(t.shape)||r.set(t.shape,[]),r.get(t.shape).push(t);let i=Array.from(r,([e,t])=>{let r=ft(e),i=new d(r.geometry,r.material,t.length);i.castShadow=i.receiveShadow=!0,i.name=r.name,i.raycast=()=>{};let o=t.map(({x:t,y:n,z:o,yaw:s,size:c},l)=>{let u=new m().makeRotationY(s).scale(new a(c,c,c)).setPosition(t,n,o);i.setMatrixAt(l,u);let d=ht[e],f=d?2*c*d[1]:0,p=d&&(f>.54||d[0]===`tree`)?{id:e+l,kind:d[0],at:[t,o],lift:0,yaw:s*180/mt,scale:f}:void 0;return{matrix:u,box:r.geometry.boundingBox.clone().applyMatrix4(u),visible:!0,prop:p}});return i.computeBoundingSphere(),n.add(i),{mesh:i,instances:o}});function o(){if(!t)return;let e=[];for(let{instances:t}of i)for(let{visible:n,prop:r}of t)n&&r&&e.push(r);t(e)}o();let c=[];function l(e){let t=0,n=!1;for(let r of e){if(r.motion?.phase===`jump`)continue;let e=r.x/2,i=r.z/2;(c[t]!==e||c[t+1]!==i)&&(n=!0),c[t++]=e,c[t++]=i}if(!n&&c.length===t)return;c.length=t;let r=!1;for(let{mesh:e,instances:n}of i){let i=!1;for(let e of n){let{min:n,max:r}=e.box,a=!0;for(let e=0;e<t;e+=2){let t=c[e],i=c[e+1];if(t>n.x-.57&&t<r.x+.57&&i>n.z-.57&&i<r.z+.57){a=!1;break}}e.visible!==a&&(e.visible=a,i=!0)}if(i){e.count=0;for(let{matrix:t,visible:r}of n)r&&e.setMatrixAt(e.count++,t);e.instanceMatrix.needsUpdate=!0,r=!0}}r&&o()}return Object.assign(n,{updateDressing:l})}var _t=[[`oak`,31.91,6.22,.72,-.86],[`sorrel`,32.88,6.22,.76,.68],[`coping`,35.24,4.88,1.07,-.17],[`rubble`,37.41,5.73,1.16,-.72],[`rubble`,38.02,6.88,.85,.14],[`coping`,60.52,8.12,.77,.39],[`coping`,32.42,17.16,.83,-.17],[`rubble`,30.91,17.46,.66,-.49],[`sorrel`,32.56,18.15,.93,1.2],[`scree`,35.23,19.31,.63,-.8],[`talus`,26.17,20.85,1.17,-.1],[`sorrel`,29.13,21.18,1.21,.3],[`scree`,27.91,21.5,1,-.6],[`scree`,23.97,25.07,.54,1.48],[`rubble`,25.18,34.55,.73,.14],[`sorrel`,24.44,35.08,.64,1.19],[`talus`,28.27,35.27,.56,.42],[`scree`,26.72,36.7,.72,1.1],[`sorrel`,24.55,36.58,.89,.47],[`scree`,31.9,37.94,.64,-.67],[`rubble`,30.12,37.58,.65,-.52],[`sorrel`,28.64,37.31,.57,2],[`scree`,14.42,18.37,.33,.7],[`sorrel`,22.42,17.58,.58,.84],[`sorrel`,14.18,19.61,.91,.7],[`scree`,21.44,19.64,.61,-.34],[`rubble`,49.44,24.22,.91,.29],[`sorrel`,50.64,24.14,.92,1.3],[`rubble`,52.42,31.65,.65,.21],[`scree`,54.61,31.26,.6,-.55],[`rubble`,59.74,18.35,.89,-.48],[`sorrel`,60.13,19.13,.65,-.9],[`scree`,58.68,21.22,.74,.51],[`cypress`,54.66,49.27,.69,-.9],[`cypress`,55.27,49.44,.45,.39],[`rubble`,30.32,45.26,.79,.37],[`sorrel`,28.81,45.03,.95,-.72],[`rubble`,35.18,49.36,.75,-.14],[`oak`,6.5,16.45,1.31,-.36],[`oak`,8.51,14.11,1.01,.3],[`oak`,10.5,13.53,.76,-.69],[`oak`,5.49,15.13,.74,-.09],[`oak`,10.95,17.22,.5,.85],[`cypress`,5.2,18.93,.64,.4],[`rubble`,9.2,16.99,1.05,.22],[`sorrel`,10.4,17.15,.88,2.2],[`oak`,21.79,19.58,.65,.58],[`coping`,24.32,19.75,1.04,-.06],[`rubble`,26.1,19.79,.73,.11],[`scree`,12.48,16.64,.84,-.04],[`sorrel`,13.86,17.14,.96,.88],[`talus`,13.11,17.32,.66,.01],[`cypress`,24.83,8.5,1.08,0],[`cypress`,23.57,8.48,.65,1.3],[`cypress`,24.45,6.9,.74,1],[`oak`,30.58,4.02,.65,-.11],[`coping`,32.43,3.69,1.31,-.24],[`rubble`,34.66,4.35,1,-.24],[`rubble`,37.59,5.39,1.13,-.51],[`rubble`,29.75,14.34,.98,.33],[`sorrel`,28.72,14.2,.92,-.15],[`oak`,31.52,21.11,.49,-.19],[`sorrel`,36.31,12.77,1.04,.74],[`cypress`,54.55,5.9,.89,3],[`sorrel`,54.52,7.65,.94,1.8],[`rubble`,56.78,10.84,1.08,.85],[`oak`,65.73,8.12,.89,-.96],[`oak`,67.94,9.48,1.37,.45],[`oak`,70.46,10.53,1.06,-.18],[`oak`,70.61,13.83,.83,.19],[`coping`,67,12.95,.9,.33],[`sorrel`,65.31,12.51,.81,1.67],[`oak`,64.58,7.57,.72,.08],[`oak`,68.1,16.83,.57,-.67],[`cypress`,73.51,17.15,1.04,1.9],[`cypress`,72.4,16.49,.65,-.7],[`oak`,73.77,19.15,.71,.54],[`rubble`,69.32,16.47,1.18,.47],[`sorrel`,68,17.66,1.3,.09],[`rubble`,59.72,26.43,.8,-.78],[`oak`,48.71,21.33,.55,.27],[`rubble`,48.44,32.24,.82,1.2],[`oak`,3.67,31.4,.73,.89],[`cypress`,4.54,30.87,.85,-.05],[`coping`,6.29,32.43,1.19,.59],[`cypress`,3.86,29.98,1.08,.75],[`oak`,4.07,29.13,.52,-.18],[`oak`,8.4,40.42,.56,.53],[`cypress`,10.3,41.69,.96,0],[`cypress`,11.37,42.16,.61,1.3],[`rubble`,9.53,42.39,.87,-.45],[`coping`,22.81,47.78,.99,-.67],[`rubble`,24.9,49.45,.94,-.35],[`rubble`,26.06,50.35,.64,-.34],[`sorrel`,27.2,50.02,.96,-.04],[`coping`,34.6,37.44,.93,.46],[`rubble`,46.59,40.8,1.13,.74],[`sorrel`,41.28,35.48,.57,.22],[`coping`,44.53,34.08,.68,.75],[`talus`,50.15,39.21,.89,1],[`sorrel`,51.12,38.87,.83,.88],[`cypress`,46.91,50.57,.87,1.16],[`cypress`,48.08,50.37,1.12,3],[`cypress`,47.38,51.49,.58,-1],[`rubble`,49.55,50.81,.95,-.13],[`cypress`,64.67,46.87,.85,1.26],[`cypress`,65.9,46.21,.63,-.8],[`rubble`,68.14,39.73,.82,.59],[`oak`,71.77,38.66,1.29,-.32],[`oak`,69.16,37.8,1.03,.81],[`oak`,74.32,39.76,.86,-.91],[`oak`,69.67,40.22,.55,.08],[`coping`,71.7,43.19,1.07,-.23],[`sorrel`,69.44,41.26,1.24,-.18],[`oak`,73.23,36.96,.74,.64]];function $(e,t,n){let r=Q(e*12.9898+t*78.233+n*42.62)*43758.5453;return r-Math.floor(r)}function vt(e){let t=e.sculpt.voxels,n=[],r=(e,n)=>A(t,e,n),i=(e.crystalVeins??[]).flatMap(e=>k(e).map(e=>[e.x+.5+e.dx*.71,e.z+.5+e.dz*.71])),a=(e,t,n)=>i.every(([r,i])=>pt(e-r,t-i)>=n),o=(t,n,r)=>e.pins.every(({kind:e,at:[i,a]})=>{let o=e===`Base`?3.58:e===`Lake`?2.42:e===`Meteor`?2.58:1.8;return pt(t-i,n-a)>o+r});function s(e,n,i,a){for(let o=0;o<8;o++){let s=e+a*Z(o*mt/4),c=n+a*Q(o*mt/4);if(r(s,c)!==i||j(t,s,c).shape===`ramp`)return!1}return!0}function c(e,i,c,l,u){let d=r(i,c),f=j(t,i,c);return d<=0||f.shape===`ramp`||ne(f,`cap`)!==`turf`||!o(i,c,l)||!a(i,c,.78+l*(e===`oak`?1.9:1.55))||!s(i,c,d,l*(e===`oak`?.83:e===`coping`||e===`rubble`?1.34:e===`talus`||e===`scree`?1:.64))?!1:(n.push({shape:e,x:i,y:d,z:c,size:l,yaw:u}),!0)}for(let[e,t,n,r,i]of _t)for(let a=0;a<34;a++){let o=a*2.4,s=.24*Math.sqrt(a),l=t+s*Z(o),u=n+s*Q(o);if(c(e,l,u,r,i)){if(e===`oak`||e===`rubble`||e===`coping`||e===`cypress`){let e=e=>$(t,n,e);for(let t=1;t<7;t++){let n=e(2*t)*mt*1.65+.17,i=r*(.62+e(2*t+1)*.86),a=t<3?`sorrel`:t===3?`scree`:t<6?`bloom`:`chip`,o=r*(a===`sorrel`?.45:a===`scree`?.58:.16)*(.59+e(20+t));c(a,l+Z(n)*i,u+Q(n)*i,o,n)}}break}}return te(t,()=>{},(e,i,s,l,u)=>{if(e[1]!==i[1]||s!==l||u.shape===`ramp`)return;let d=(e[0]+i[0])/2,f=(e[2]+i[2])/2,p=e[1],m=Math.atan2(i[2]-e[2],e[0]-i[0]),h=Q(m),g=Z(m),_=e=>$(d,f,e),v=.5+.25*Q(.71*d+.42*f)+.25*Z(.64*f-.26*d);if(!o(d,f,.76)||!a(d,f,1.27)||f<13&&d>38&&d<54)return;if(ne(u,`cap`)===`turf`){if(p-s>2&&_(0)<.083+.18*v){let e=.69+.54*_(1),t=_(11)<.21?`roots`:`ivy`;r(d-h*.12,f-g*.12)===p&&n.push({shape:t,x:d-.06*h,y:p-.046,z:f-.06*g,size:e,yaw:m}),t===`roots`&&c(`sorrel`,d-.57*h,f-.57*g,.84*e,m)}_(2)<.079+.28*v&&(c(_(3)<.34?`scree`:_(3)<.57?`bloom`:`sorrel`,d-.62*h,f-.62*g,.28+.41*_(4),m),_(12)>.3&&c(`bloom`,d-.49*h+.42*g,f-.49*g-.42*h,.27+.17*_(13),m+2))}if(s<1||_(5)>.24+.63*v)return;let y=d+.26*h,b=f+.26*g;if(r(y,b)!==s||ne(j(t,y,b),`cap`)!==`turf`)return;let x=(.61+.73*_(6))*(p-s<2?.61:1),S=_(7)<.49?`talus`:_(7)<.66?`scree`:`sorrel`;a(y,b,.96+x*1.38)&&[-1,0,1].every(e=>{let n=y+(.51*h+e*.73*g)*x,i=b+(.51*g-e*.73*h)*x;return r(n,i)===s&&j(t,n,i).shape!==`ramp`})&&n.push({shape:S,x:y,y:s,z:b,size:x,yaw:m+.43*(_(8)-.5)});for(let e=0;e<2+4*_(14);e++){let t=(_(15+e)-.5)*(1+1.65*x),n=.31+.49*_(20+e),r=_(27+e)<.38?`bloom`:_(27+e)<.81?`sorrel`:`scree`,i=(r===`bloom`?.31:.58)*(.49+.95*_(32+e));c(r,y+g*t+h*n,b-h*t+g*n,i,m+t)}}),n}function yt(e,t){let n=gt(vt(e),t);return n.name=`Fused Shelves / groves and fallen masonry`,n}var bt=[[`skerry`,.8,-17.7,1.62,-.34],[`reef`,-1.7,-18.1,.92,.4],[`reef`,-3.2,-14.8,.61,.6],[`reef`,9.43,-20.2,1.48,.24],[`reef`,8.19,-19.8,.66,.09],[`spire`,83.81,-10.18,1.56,.58],[`reef`,82.94,-9.11,1.07,.25],[`reef`,85.11,-9.46,.86,-.44],[`skerry`,76.98,-19.91,.86,-.17],[`reef`,79.57,-19.2,.68,.31],[`reef`,-.84,12.9,.62,-.53],[`reef`,82.11,16.1,.81,1.27],[`reef`,.86,23.91,.8,.25],[`reef`,-.21,24.14,.45,.82],[`reef`,77.56,34.56,.9,.37],[`reef`,79.2,34.64,.51,1.15],[`spire`,6.33,48.5,1.32,-.35],[`reef`,5.71,49.06,1.2,.46],[`spire`,8.84,49.03,.7,.38],[`reef`,13.62,52.86,1.12,-.14],[`reef`,12.24,52.44,.7,-.05],[`skerry`,72.67,51.37,1.11,.4],[`reef`,71.09,52.38,.62,.43],[`spire`,68.73,53.82,.68,.56],[`reef`,62.19,52.64,.72,.49],[`reef`,40.32,55.31,.71,-.1]];function xt(e){let t=[];function n(n,r,i,a,o){let s=a*(n===`skerry`?1.83:.87);for(let t=0;t<9;t++){let n=t*mt/4,a=t===8?0:s;if(A(e,r+Z(n)*a,i+Q(n)*a)>=0)return}t.push({shape:n,x:r,y:-.17,z:i,size:a,yaw:o})}for(let[e,t,r,i,a]of bt){n(e,t,r,i,a);for(let a=0;a<(e===`reef`?2:6);a++){let o=a*2.4+$(t,r,0)*mt,s=(e===`skerry`?1.64:.76)+$(t,r,4+a)*1.12;n(`reef`,t+Z(o)*i*s,r+Q(o)*i*s,i*(.12+.41*$(t,r,15+a)),o)}}te(e,()=>{},(e,t,r,i)=>{if(r>=0||i>=0)return;let a=(e[0]+t[0])/2,o=(e[2]+t[2])/2;if(a>38&&a<54&&o<23||$(a,o,1)>.23)return;let s=Math.atan2(t[2]-e[2],e[0]-t[0]),c=.43+.99*$(a,o,2);n(`reef`,a+c*Q(s),o+c*Z(s),.23+.53*$(a,o,3),s+.66),n(`reef`,a+(c+.44)*Q(s)+.56*Z(s),o+(c+.44)*Z(s)-.56*Q(s),.12+.24*$(a,o,4),s-.22)});let r=gt(t);return r.name=`Fused Shelves / tidal stacks`,r.scale.setScalar(2),r}var St=`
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
`,Ct=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
`,wt=e=>({...i.clone(g.fog),clock:e});function Tt(t,r,i,o){let s=[],c=[],l=[];function u(t,n,r,i,o){let u=new ee(t.map(([e,t,n])=>new a(e,t,n)));for(let t=0;t<=56;t++){let a=t/56,d=u.getPointAt(a),f=u.getTangentAt(a),p=e.clamp((n-d.y)/(n-r),0,1);for(let e=0;e<=40;e++){let n=e/40*2-1,r=.048*Math.sin(n*17+2*a)+.025*Math.cos(n*38-5*a)-.25*n**12,u=o*(.92+.15*a+.25*p**5),m=s.length/3;s.push(d.x+u*n,d.y+r*f.z,d.z-r*f.y),c.push(n,a,p,d.z-i),e&&t&&l.push(m-40-2,m-1,m,m-40-2,m,m-40-1)}}}u([[1.09,r,-5.38],[1.01,r,-3.46],[.95,r-.12,-2.88],[.82,r-.84,-2.45],[.65,r-3.6,-1.91],[.43,i-.05,-1.36]],r,i,-3.11,1.43),u([[.39,i,-2.15],[.19,i,-.12],[-.05,i,1.22],[-.12,i-.13,1.62],[-.24,i-.54,1.92],[-.41,i-2.18,2.38],[-.55,o-.23,2.98]],i,o,1.53,.93);let d=new T;d.setAttribute(`position`,new _(s,3)),d.setAttribute(`flow`,new _(c,4)),d.setIndex(l);let f=new w(d,new n({uniforms:wt(t),fog:!0,side:2,vertexShader:`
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
      ${St}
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
        ${Ct}
      }`}));return f.name=`Fused Shelves / falling silk`,f}function Et(t,r,i){let a=new s,l=new w(new x(10,13).rotateX(-Math.PI/2),new n({uniforms:wt(t),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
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
        ${St}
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
          ${Ct}
        }`}));l.position.set(-.55,i+.025,2.98),a.add(l);let u=new o(1,0),f=new d(u,new n({fog:!0,uniforms:wt(t),vertexShader:`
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
        ${Ct}
      }`}),136),p=new c(new Float32Array(544),4),h=t=>e.euclideanModulo(Math.sin(t*64.09+13)*12675,1);for(let e=0;e<136;e++){let t=e<54,n=e%3!=0,a=n?.018+.034*h(e):.19+.21*h(e),o=(h(e+4)-.5)*(t?2.5:2.09),s=new m().makeScale(a,a*(n?1.54:.78),a);s.setPosition((t?.43:-.55)+o,(t?r:i)+(n?-.13:.04),(t?-1.34:2.98)+h(e+15)*.58),f.setMatrixAt(e,s),p.setXYZW(e,h(e+6),.95+h(e+11)*.48,n?.31+h(e+7)*.79:0,o*.67)}return u.setAttribute(`seed`,p),f.computeBoundingSphere(),f.boundingSphere.radius+=2,a.add(f,Dt(t,r,i)),a.name=`Fused Shelves / plunge pool and spray`,a}function Dt(e,t,r){let i=new d(new x(1,1),new n({uniforms:wt(e),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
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
      ${St}
      void main(){
        float fog=1.-smoothstep(.02,.51,length(mistUV));
        float roll=fallNoise(mistUV*4.+vec2(.21,-.64)*clock);
        gl_FragColor=vec4(.61,.87,1.,density*fog*(.55+.65*roll));
        ${Ct}
      }`}),24);for(let e=0;e<i.count;e++){let n=e<10;i.setMatrixAt(e,new m().makeTranslation((n?.3:-.55)+Math.sin(e*2.4)*(n?.85:1.35),n?t:r,(n?-.77:3.5)+.39*Math.cos(e*1.4)))}return i.computeBoundingSphere(),i.boundingSphere.radius+=3,i}var Ot=-.17,kt=5.4,At=21.2;function jt(e){let n=new ue,r=152,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=e=>e[Math.floor(i()*e.length)],s=[0xe6c6a4,0xf4d6b4,0xe4c8aa,0xffdfb3,0xe6c8b1],c=[0xffebcb,0xffddb7,0xffe6c0,0xf7d4b7],l=[9209486,9800579,8287351,9733507],u=(e,t,r,i,a,o,s,c=.054,l=0)=>n.part(new D(i,a,o,1,c),e,t,r,s,l);function d(e,t,r,s,c){let l=(e,t,r,i,a,s,c)=>n.part(new o(1).scale(i,a,i*.85),e,t,r,s,c);for(let n=0;n<5;n++){let o=e+(n/4-.5)*c,u=s*(n===2?1:.28+.54*i()),d=Math.ceil(u/.155);for(let e=0;e<d;e++){let s=e/d,c=(.12+.06*i())*(1-.74*s);l(o+.064*Math.sin(8*s+n),t-u*s,r+.035*Math.sin(9*s)-.06*s,c,.19,a(e<2?[0xa8c13c,9611561]:[4744990,7046434,5469735]),e%2?.32:-.32)}for(let e=0;e<4;e++)l(o+.2*(i()-.5),t+.065+i()*.08,r-e*.14,.14,.17,a([0xa2b52c,0xd3db4a,9546534,0xcbbd27]),i()-.5)}}let f=e/5,p=le.west[1]+.22,m=f*.469,h=f*.352,g=p+m,_=g+.46;for(let e=0;e<=5;e++){let t=(e-2.5)*f,n=e===0||e===5,r=n?1.29:f-2*h,o=(p+1)/16;for(let c=0;c<16;c++){let d=-1+c*o,f=.99+.06*i()+(n?.22:0),p=d<2?6446185:a(d<5?l:s),m=r+.024*i()+.17*Math.max(0,1-c/10);if(c%4==e%3&&d>4)for(let e of[-1,1])u(t+e*m*.25,d+o*.5,0,m/2,o,f+e*.015,p,.032);else u(t,d+o*.5,0,m,o,f,p,.041)}if(u(t,p-.22,0,r+.13,.13,1.2,0xb18e78,.025),u(t,p-.075,0,r+.27,.18,1.36,0xffdbad,.032),n){u(t,p+m*.5,0,r,m,1.21,a(s)),u(t,g+.21,0,r+.12,.48,1.32,a(c));for(let e of[-1,1])u(t+e*.307,_+.19,0,.61,.5,1.2,a(s)),u(t+e*.327,_+.5,0,.65,.22,1.34,a(c));u(t+(e?.23:-.22),_+.68,-.16,.57,.24,.88,0xeac9aa)}}for(let e=-2;e<=2;e++){let r=e*f,o=f*.5,c=new v;c.moveTo(-o,0),c.lineTo(-o,m),c.lineTo(o,m),c.lineTo(o,0),c.absarc(0,0,m-.06,0,Math.PI,!1),c.closePath(),n.part(new t(c,{depth:.86,bevelEnabled:!1,curveSegments:12}),r,p,-.43,0xceaa95);for(let e=0;e<9;e++){let o=Math.PI*(e+.045)/9,c=Math.PI*(e+.955)/9,l=e===4,u=h-(l?.079:0),d=m+(l?.07:0),f=new v;f.moveTo(Math.cos(o)*u,Math.sin(o)*u);for(let[e,t]of[[o,d],[c,d],[c,u]])f.lineTo(Math.cos(e)*t,Math.sin(e)*t);f.closePath();let g=l?1.16:1+.038*i();n.part(new t(f,{depth:g,bevelThickness:.024,bevelSize:.022,bevelSegments:1}),r,p,-g*.5,l?0xffedca:a(s))}}for(let t=0;t<13;t++){let n=e/13,r=(t-6)*n;u(r,g+.11,0,n,.24,1.09,a(s),.027),u(r,g+.34,0,n,.23,1.27,a(c),.028)}u(0,_+.001,0,e-1.05,.04,.43,6657164,.01);for(let t of[-1,1])for(let n=-5;n<=5;n++){let r=(e-1.05)/11;u(n*r,_+.06,t*.39,r,.14,.37,a(c),.021)}for(let[e,t,n]of[[-6.58,2.85,.89],[-5.66,1.29,.51],[-1.52,2.02,1.22],[3.97,1.3,.68],[4.48,2.6,.73]])d(e,_+.12,.68,t,n);function y(e,t,n,r,o,s){let c=Math.ceil((o+1)/1.6),l=-1;for(let d=0;d<c;d++){let f=(o-l)/(c-d)*(d===c-1?1:.86+i()*.28),p=.99+.07*i()+.18*(1-d/c),m=l<1.5?4605268:a(s?[7625834,8809331,6706021,7890539]:[0xad6245,0xcb7752,0xc57253,0xdf8d58]),h=(1-d/c)**2;u(e+(i()-.5)*.17+h*Math.sign(e)*n*.27,l+f/2,t+(i()-.5)*.19,n*p,f+.109,r*p,m,Math.min(.24,n*.26),.139*(i()-.5)),l+=f}}function b(e,t,r,s){for(let c=0;c<9;c++){let l=c*2.4,u=s*(.39+i()*.27),d=s*Math.sqrt(c/9);n.part(new o(1,1).scale(u,u*.79,u*.84),e+d*Math.cos(l),t+u*.42,r+d*.66*Math.sin(l),a([4089125,8034602,8892201,5799201]))}for(let c=0;c<12;c++){let c=.12*s;n.part(new o(c),e+(i()-.5)*s,t+(.52+.24*i())*s,r+.6*i()*s,a([0xf6bd36,0xe3b627,0xe2d658,0xb1c832]))}}y(1.08,-4.65,3.42,2.86,21.02,!0),y(-.75,-4.91,1.06,2.09,21.71,!0),y(-1.43,-4.48,.85,1.74,17.599999999999998,!1),y(2.83,-4.96,1.19,2.54,21.36,!0),y(3.65,-4.82,1.17,1.85,14.5,!1),y(2.91,-3.35,1.21,1.38,16.6,!0),y(-.89,-3.53,.92,.88,14.29,!0),b(-1.43,17.599999999999998,-4.45,.48),b(2.91,16.6,-3.27,.56),d(-1.46,17.59,-3.58,4.3,.61),d(2.83,16.53,-2.59,3.1,.7),y(1.14,-5.79,2.9,1.13,21.669999999999998,!0),b(2.86,21.32,-4.45,.61),b(-.65,21.7,-4.37,.45),d(-.81,21.71,-3.78,2.23,.87),d(2.9,21.36,-3.59,1.78,.69),y(.23,-.75,2.89,4.2,5.2,!0),y(-1.32,1.15,.82,1.41,5.53,!0),y(1.26,1.06,.68,1.13,5.630000000000001,!0),d(-1.38,5.53,1.92,1.72,.52),d(1.26,5.630000000000001,1.72,.89,.43),b(1.26,5.6000000000000005,1.04,.48),b(-1.41,5.5,1.31,.33),y(-2.04,.42,.94,2,3.6,!0),y(1.82,1.36,.86,1.17,2.8,!0),b(-2.04,3.55,.74,.51),d(-2.07,3.56,1.54,1.91,.55),b(1.87,2.78,1.46,.43);for(let[e,t,n,r]of[[-2.45,1.72,.8,1.4],[-1.92,2.2,.62,.88],[-2.19,3.27,.51,.24],[1.43,2.7,.77,.61],[1.24,3.37,.38,.14],[2.48,2.27,.92,1.34],[2.2,3.2,.57,.3],[1.69,4.9,.5,.15]])y(e,t,n,n*1.1,r,!0);for(let[t,n]of[[-e/2,le.west[1]],[e/2,le.east[1]]])b(t+.34,n-.02,.67,.34),b(t-.48,n-.02,.71,.27),u(t-.08,n+.08,.73,.51,.29,.42,a(s),.052,.14);let x=n.finish(`Fused Shelves / limestone arcade and spring`);return x.material.customProgramCacheKey=()=>`fused-limestone`,x.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 stoneAt;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
stoneAt=position;`),e.fragmentShader=St+`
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
    `)},x}function Mt(e){let[t,n,r]=le.west,[i,a,o]=le.east,c=new s,l={value:0},u={group:c,tick:e=>{l.value=e}},d=(t+i)/2,f=(r+o)/2;c.name=`Fused Shelves / high falls`;let p=Math.atan2(r-o,i-t),m=Math.sin(p),h=Math.cos(p);for(let[s,c,l]of[[t,n,r],[i,a,o]]){if(A(e,s,l)!==c)return u;for(let t of[-.62,.62])for(let n of[-.56,.84])if(A(e,s+t*h+n*m,l-t*m+n*h)!==c)return u}for(let t=d-2.75;t<d+3;t+=.5)for(let n=f-5.75;n<f+4;n+=.5)if(A(e,t,n)>=0)return u;let g=new s;return g.position.set(d,0,f),g.rotation.y=p,c.add(g),g.add(jt(Math.hypot(i-t,o-r)),Tt(l,At,kt,Ot),Et(l,kt,Ot)),c.traverse(e=>{e.raycast=()=>{}}),u}export{Ye as a,Ue as c,we as d,Te as f,Ze as i,qe as l,yt as n,We as o,xt as r,Xe as s,Mt as t,Je as u};