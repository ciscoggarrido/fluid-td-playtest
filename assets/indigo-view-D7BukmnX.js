//# allFunctionsCalledOnLoad
import{Ba as e,Er as t,La as n,Lt as r,O as i,Pt as a,U as o,Z as s,ar as c,ct as l,ir as u,j as d,jr as f,jt as p,mr as m,or as h,qi as g,qt as _,ra as v,ro as y,sn as b,ta as x,tr as S,z as ee}from"./three.core-DYovrwfO.js";import{X as C}from"./tuning-jv1TaWwd.js";import{t as te}from"./rounded-box-B1ZhUrcu.js";import{d as w,m as T,n as E,o as D,s as O,t as k,u as ne}from"./indigo-grid-DCGvKgPq.js";import"./world-7sc-y2TZ.js";import{B as re}from"./surface-Bi5ZE7gA.js";var A=new te(1,1,1,1,.072);A.computeVertexNormals();var j={value:0};function ie(e){j.value+=e}var M=new x({uniforms:{phase:j},vertexShader:`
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
    }`}),ae=M.clone();ae.uniforms=M.uniforms;function N(){let e=new c(A,ae);return e.userData.indigoShared=!0,e}var oe=new m({vertexColors:!0,side:2,roughness:.83}),se=new x({uniforms:{phase:j},transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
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
    }`}),ce=new f(1,1);function le(e){e.removeFromParent(),e.traverse(e=>{e instanceof b&&e.dispose(),e instanceof c&&!e.userData.indigoShared&&e.geometry.dispose()})}function ue(e,t){let n=new _;n.name=`Indigo Bloom / wall deposits`;let i=re(e,t);for(let e of t){let t=[],a=[],s=[],l=[],f=(e,t,n,r)=>{s.push(...e,...t,...n);let i=new o(r);for(let e=0;e<3;e++)l.push(i.r,i.g,i.b)};for(let{wall:n,pocket:r,i:o,low:s,high:c}of i){if(n.vein!==e)continue;let{x:i,z:l,dx:d,dz:m}=n,h=Math.abs(m),g=Math.abs(d),_=new u().makeRotationY(Math.atan2(d,m));_.setPosition(i+.5+d*.5,0,l+.5+m*.5);let v=(e,t,n)=>[i+.5+d*(.5+n)+h*e,t,l+.5+m*(.5+n)+g*e],b=(e,t,n,r,i,a,o,s=0,c=0,l=0)=>{let f=new u().makeRotationFromEuler(new p(s,c,l));f.scale(new y(i,a,o)),f.setPosition(t*(m-d),n,r),e.push(f.premultiply(_))},{centre:x,height:ee,outline:C}=r,te=i*31.7+l*13.4,w=e=>.5+.5*Math.sin(te+e*71.52),T=Math.min(1,(c-s)/1.94);for(let e of[-1,1]){let t=[-.5,-.31-w(e)*.13,.09-w(e+2)*.23,.27+w(e+3)*.1,.5].map((t,n)=>{let i=C(t,e),a=e*T,o=n===0||n===4,l=o&&r.depth(t,x)<.03?-.016:(e<0?.215:.093)*(o?.73:.51+.52*w(n+e)),u=(o?.185:.125+.147*w(n+e*3))*a,d=e=>S.clamp(e,s+.02,c-.03);return[v(t,d(i+u),-.045),v(t,d(i+u*.45),l),v(t,d(i-.041*a),l+.019),v(t,d(i-.3*a),-.241)]});for(let n=1;n<t.length;n++){let r=t[n-1],i=t[n],a=w(n)>.5?`#cc7950`:`#e08e5f`;f(r[0],r[1],i[1],a),f(r[0],i[1],i[0],`#cd6841`),f(r[1],i[1],r[2],e>0?`#ab503c`:`#ffb877`),f(i[1],r[2],i[2],e>0?`#954438`:`#e99065`),f(r[2],i[2],i[3],e>0?`#542441`:`#804468`),f(r[2],r[3],i[3],`#623260`)}}for(let e of[-1,1]){let t=w(20+e)>.4?1:-1,n=(.09+w(8+e)*.12)*t,r=C(n,e),i=(e>0?c-r:r-s)-.111;if(i<.3)continue;let a=[0,.23,.49,.59,1].map((a,o)=>{let s=n+t*[0,.023,.121,.042,.213][o],c=r+e*a*Math.min(.789,i),l=(1-a)*.031;return[v(s-l,c,.049),v(s+l,c,.049),v(s+l*1.72,c,.049)]});for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e];f(t[0],t[1],n[1],`#672f35`),f(t[0],n[0],n[1],`#71303a`),f(t[1],t[2],n[2],`#f49b5c`),f(t[1],n[2],n[1],`#f49b5c`)}}let E=o%2==0,D=x+(E?-.09:.06)*T,O=(E?.14:-.05)+.1*(w(4)-.5),k=(E?.865:.52)*T,ne=E?.23:-.31;b(t,O,D,E?.16:.09,k,k,k,-.2,.12+.17*w(5),ne),b(a,O,x,.213,1.78*T,1.78*T,1),E&&b(a,O+k*.292,D+.648*k,.225+k*.56,.35*T,.356*T,1);for(let e=0;e<6;e++){let n=e%2==0?-1:1,r=e===0?E?-.32:.33:e===1?-.24:w(8+e)*.798-.399,i=e<2?x+(e===0?E?.18:.14:.46)*ee:C(r,n)-n*(.091+.012*w(e))*T,o=(e===0?E?.337:.39:e===1?.24:.08+w(14+e)*.118)*T,s=e<2?.029:n<0?.097:.022;b(t,r,i,s,o,o,o,-.09-w(e+17)*.4,w(e+6)*.55-.17,w(e)*.85-.4),e===0&&!E&&b(a,r-.142*T,i+.158*T,s+.26*T,.17*T,.21*T,1)}}if(!t.length)continue;let m=new d;m.setAttribute(`position`,new r(s,3)),m.setAttribute(`color`,new r(l,3)),m.computeVertexNormals();let h=new c(m,oe);h.receiveShadow=!0,h.castShadow=!0,n.add(h);function g(e,t,r){let i=new b(e,t,r.length);r.forEach((e,t)=>i.setMatrixAt(t,e)),i.userData.indigoShared=!0,i.castShadow=t===M,n.add(i)}g(A,M,t),g(ce,se,a)}return n}var P=(e,t=.37,n=.1)=>new m({color:e,roughness:t,metalness:n}),F=P(`#fff1d9`,.27),I=P(`#00b8bc`,.22,.14),L=P(`#9251d2`,.33),de=P(`#5dedd1`,.23),R=P(`#146b7b`),z=P(`#ff5930`,.26),B=P(`#27314c`,.48),V=P(`#ffbf16`,.27),fe=P(`#fffdf3`),H=P(`#a5a9bd`,.31,.53),U=P(`#666a86`,.31,.32),W=P(`#181d34`,.67,.02),G=P(`#586079`,.59),pe=P(`#e1b8ff`,.29),K=P(`#ce8ef9`,.31),me=new t(1,0),he=new h({color:new o(.72,.36,1.08),transparent:!0,opacity:.76,depthWrite:!1}),q=new m({color:`#d5b8ff`,emissive:`#8770f6`,emissiveIntensity:.65,roughness:.28}),ge=new x({transparent:!0,depthWrite:!1,vertexShader:`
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
    }`}),_e=new m({vertexColors:!0});_e.onBeforeCompile=e=>{e.vertexShader=`varying vec2 coat;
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
    `)};function ve(e){let t=[],n=[],i=[],a=[];e.traverse(e=>{if(!(e instanceof c))return;if(!(e.material instanceof m))throw Error(`Only solid Indigo parts can be batched`);let r=e.material,o=e.geometry,s=r.color;e.updateWorldMatrix(!0,!1),o.applyMatrix4(e.matrixWorld);let l=o.getAttribute(`position`),u=o.getAttribute(`normal`);for(let e=0;e<(o.index?.count??l.count);e++){let c=o.index?.getX(e)??e;t.push(l.getX(c),l.getY(c),l.getZ(c)),n.push(u.getX(c),u.getY(c),u.getZ(c)),i.push(s.r,s.g,s.b),a.push(r.roughness,r.metalness)}o.dispose()});let o=new d;o.setAttribute(`position`,new r(t,3)),o.setAttribute(`normal`,new r(n,3)),o.setAttribute(`color`,new r(i,3)),o.setAttribute(`uv`,new r(a,2));let s=new c(o,_e);return s.castShadow=!0,s.receiveShadow=!0,s}function J(e,t,n,r,i,a){let o=new c(t,n);return o.position.set(r,i,a),o.castShadow=!n.transparent,o.receiveShadow=!0,e.add(o),o}var ye=(e,t,n,r=Math.min(.09,t*.22,e*.22,n*.22))=>new te(e,t,n,r>.13?3:1,r);function Y(e,t,n,r,i,a=0,o=0,s=0,c){return J(e,ye(t,n,r,c),i,a,o,s)}function X(e,t,n,r,i=0,a=0,o=0){return J(e,new l(t,t,n,t>.28?32:16),r,i,a,o)}function be(e,t,r,i,a,o,s){return J(e,new n(t,r,8,36),i,a,o,s)}function xe(e){let t=new v;t.moveTo(-.92,0),t.lineTo(-.92,.38),t.quadraticCurveTo(-.92,.94,-.39,.94),t.lineTo(.38,.94),t.quadraticCurveTo(.92,.94,.92,.38),t.lineTo(.92,-.04),t.lineTo(.66,-.04),t.lineTo(.66,.34),t.quadraticCurveTo(.66,.69,.34,.69),t.lineTo(-.34,.69),t.quadraticCurveTo(-.66,.69,-.66,.36),t.lineTo(-.66,0),J(e,new a(t,{depth:.26,bevelSegments:3,bevelSize:.052,bevelThickness:.052,curveSegments:8}),V,.1,2.606,-.16).rotation.y=-.37;let n=Y(e,.57,.35,.55,B,-.65,2.515,-.31);n.rotation.y=-.37,X(e,.184,.13,U,-.914,2.551,-.31).rotation.z=Math.PI/2;for(let[t,n,r,i]of[[.56,.226,.32,V],[.739,.151,.078,U],[.79,.106,.059,H]])X(e,n,r,i,.84,2.721,t).rotation.x=Math.PI/2}var Se=new Map;function Z(e,t){let n=Se.get(e);return n||(Se.set(e,n=t()),n.userData.shared=!0),n}var Ce=new y(-.65,1.437,1.075),we=-.37,Te=.36,Q=new ee([new y(-1.22,1.86,.52),new y(-1.58,1.91,.54),new y(-1.733,1.97,.16),new y(-1.62,2.08,-.64),new y(-1.24,2.08,-1.38),new y(-.96,2.01,-1.94)]),Ee=new y(0,0,1);function De(t){let n=Te;Y(t,3.16,.41,2.7,B,.02,.47,-.02,.198),Y(t,2.02,.72,2.54,R,-.51,.75,-.1,.28);let r=Y(t,1.97,1.94,2.35,I,-.52,1.37,-.1,.436),i=r.geometry.getAttribute(`position`);for(let e=0;e<i.count;e++){let t=1-.145*S.smoothstep(i.getY(e),-.38,.99);i.setXYZ(e,i.getX(e)*t,i.getY(e),i.getZ(e)*t)}r.geometry.normalizeNormals(),Y(t,1.32,.19,1.48,R,-.55,2.23,-.15,.093),Y(t,1.34,.29,1.52,F,-.55,2.287,-.15,.14),Y(t,.87,.82,1.7,F,-1.15,.96,-.04,.22);for(let e of[.79,.99,1.19])Y(t,.053,.092,.66,B,-1.59,e,.12,.026);for(let e of[-1.065,-.25])X(t,.096,.06,H,e,.81,1.115).rotation.x=Math.PI/2,Y(t,.13,.029,.03,U,e,.81,1.146).rotation.z=.73;let a=new _;a.position.copy(Ce),a.rotation.x=we,t.add(a),X(a,.514,.195,R,0,0,-.045).rotation.x=Math.PI/2,X(a,.482,.149,V,0,0,.033).rotation.x=Math.PI/2,be(a,.438,.057,V,0,0,.115),X(a,.396,.063,fe,0,0,.087).rotation.x=Math.PI/2;for(let[e,t,n]of[[z,.23,.7],[V,.93,.91],[I,1.84,1.07]])J(a,new g(.265,.33,24,1,t,n),e,0,0,.122);for(let e=0;e<7;e++){let t=.23+e*.447;Y(a,.021,.109,.008,B,.3*Math.cos(t),.3*Math.sin(t),.13).rotation.z=t-Math.PI/2}X(a,.083,.05,z,0,0,.166).rotation.x=Math.PI/2,X(a,.037,.026,H,0,0,.193).rotation.x=Math.PI/2;for(let e of[-.187,.187])X(a,.029,.018,U,e,-.18,.124).rotation.x=Math.PI/2;for(let e of[-.076,0,.076])Y(a,.046,.023,.009,R,e,-.21,.121);xe(t),J(t,new e(Q,36,.245,16,!1),L,0,0,0);for(let[e,n,r]of[[-1.27,.382,R],[-1.4,.33,B]])X(t,n,.16,r,e,1.86,.52).rotation.z=Math.PI/2;Y(t,1.64,.57,1.95,F,.96,.676,.28,.256),Y(t,1.17,.23,1.25,B,1,.594,1.32,.109),Y(t,.82,.06,1.1,G,1,.689,1.4);for(let e=0;e<5;e++)Y(t,.83,.021,.039,W,1,.727,.98+e*.206);for(let e of[.5,1.5])Y(t,.164,.3,1.01,I,e,.633,1.45,.077),Y(t,.117,.075,.92,H,e,.773,1.41),X(t,.128,.21,H,e,.599,1.806).rotation.z=Math.PI/2,X(t,.075,.221,V,e,.599,1.806).rotation.z=Math.PI/2;for(let[e,r,i,a]of[[.7,.2,.87,U],[.656,.075,.978,H],[.656,.077,2.18,H],[.699,.147,2.266,U],[.671,.159,2.39,F],[.511,.129,2.519,F],[.299,.091,2.611,B]])X(t,e,r,a,1,i,n);for(let[e,r,i]of[[.626,2.401,F],[.468,2.532,F],[.631,.932,U]])be(t,e,.057,i,1,r,n).rotation.x=Math.PI/2;for(let e of[.583,1.417])Y(t,.098,1.2,.105,U,e,1.57,-.105)}function Oe(e,t){$(e,`lift base`,e=>{Y(e,3.72,.23,3.65,B,0,.135,0,.11),Y(e,3.53,.125,3.42,U,0,.227,0,.06),Y(e,3.35,.105,3.27,W,0,.281,0);for(let t of[-1.57,1.57])for(let n of[-1.55,1.55])Y(e,.51,.23,.49,F,t,.226,n,.105),X(e,.118,.043,U,t,.352,n),Y(e,.13,.025,.029,B,t,.38,n).rotation.y=t*n*.32});let r=new _,i=new _;r.position.copy(Ce),r.rotation.x=we,t.add(r),r.add(i);let a=J(i,Z(`hand`,()=>new s(.053,.302,8)),z,0,.15,.166);a.castShadow=!1,i.rotation.z=-.66;let c=q.clone(),u=[];for(let e=1;e<=12;e++){let r=e/13,i=Q.getPointAt(r),a=J(t,Z(`rib`,()=>new n(.23,.069,8,18)),e%3?L:K,i.x,i.y,i.z);a.quaternion.setFromUnitVectors(Ee,Q.getTangentAt(r).normalize()),u.push(a)}let d=new _;d.position.copy(Q.points[5]),t.add(d),J(d,Z(`collar`,()=>new l(.414,.414,.17,32)),F,0,0,.065).rotation.x=Math.PI/2,J(d,Z(`collar rim`,()=>new l(.355,.355,.11,32)),U,0,0,-.026).rotation.x=Math.PI/2,J(d,Z(`collar light`,()=>new n(.288,.053,8,36)),c,0,0,-.095).castShadow=!1,$(t,`lift shells`,De);let f=Te,p=J(t,Z(`tube`,()=>new l(.61,.61,1.16,40,1,!0)),ge,1,1.575,f);p.renderOrder=5;let m=new _;m.position.set(1,1.004,f),t.add(m),$(m,`lift rotor`,e=>{X(e,.51,.053,R);for(let t=0;t<5;t++){let n=t*Math.PI*.4;Y(e,.162,.042,.28,de,Math.sin(n)*.35,.04,Math.cos(n)*.35).rotation.y=n+.4}});let g=N();g.visible=!1,t.add(g);let v=Array.from({length:3},()=>{let e=new h({color:new o(.35,.21,1.09),transparent:!0,opacity:0,depthWrite:!1,blending:2}),r=J(t,Z(`halo`,()=>new n(.514,.016,8,36)),e,1,1.058,f);return r.rotation.x=Math.PI/2,r.renderOrder=3,r.visible=!1,r}),y=[-.198,.198].map(e=>J(t,Z(`shutter`,()=>ye(.387,.095,.244)),R,1+e,.818,1.213)),b=Array.from({length:7},()=>{let e=J(t,me,he,0,0,0);return e.userData.indigoShared=!0,e.visible=!1,e}),x=new h({color:new o(.59,.32,1),transparent:!0,opacity:0,depthWrite:!1,blending:2}),S=J(t,Z(`flash`,()=>new n(.323,.023,8,36)),x,1,.825,1.53);return S.rotation.x=Math.PI/2,S.visible=!1,{lamp:J(t,Z(`lamp`,()=>new l(.19,.19,.076,16)),q,1.1,2.665,.32),rig:{needle:i,rings:v,shutters:y,ribs:u,dots:b,impeller:m,collar:d,flash:S,growing:g,glow:c,active:0,motion:0,charge:0,itemAge:-1,blocked:!1,dispose:()=>{v.forEach(e=>e.material.dispose()),x.dispose(),c.dispose()}}}}function ke(e,t,n,r){n>0&&(e.motion+=n*(.7+e.active*.77));let i=e.active>0&&!e.blocked,a=e.charge;e.growing.visible=i&&e.itemAge<0&&a>.05,e.growing.position.set(1,1.22+.162*a,.4),e.growing.scale.setScalar(.534*a**.59),e.growing.rotation.y=r?0:.73+(1-a)*1.3;let o=e.itemAge<0?0:S.smoothstep(e.itemAge,.42,.68),s=e.motion,c=Math.min(1,t*22);e.needle.rotation.z=S.lerp(e.needle.rotation.z,.82-1.6*a+(e.blocked?.19:0),c),!r&&i&&(e.impeller.rotation.y-=n*(3+7*a));let l=r||!i?0:Math.sin(s*14)*.09;e.collar.scale.set(1+l,1+l,1),e.glow.emissiveIntensity=e.blocked?.25:i?.45+a*.72:.08;for(let t=0;t<e.ribs.length;t++)e.ribs[t].scale.setScalar(1+(!r&&i?.16*Math.max(0,Math.sin(s*10+t*.69)):0));e.shutters.forEach((e,t)=>e.position.x=S.lerp(e.position.x,1+(t===0?-1:1)*(.19+.29*o),c)),e.rings.forEach((t,n)=>{let a=(s*1.6+n/3)%1;t.visible=!r&&i&&e.itemAge<.76,t.position.y=1.064+a*1.03,t.scale.setScalar(.85+a*.15),t.material.opacity=t.visible?.45*Math.sin(a*Math.PI):0}),e.dots.forEach((t,n)=>{let o=(s*1.85+n/7)%1,c=.35*(1-o),l=n*2.39+s*.9;t.visible=!r&&i&&e.itemAge<0&&a>.08,t.position.set(-.96+Math.cos(l)*c,2.01+Math.sin(l)*c,-2.62+o*.56),t.scale.setScalar(.069*(.3+Math.sin(o*Math.PI)))});let u=!r&&!e.blocked&&e.itemAge>.83&&e.itemAge<1;e.flash.visible=u,e.flash.material.opacity=u?.55*(1-S.smoothstep(e.itemAge,.83,1)):0,e.flash.scale.setScalar(.67+.53*Math.max(0,e.itemAge))}var Ae=new Map;function $(e,t,n){let r=Ae.get(t);if(!r){let e=new _;n(e),r=ve(e).geometry,Ae.set(t,r)}let i=J(e,r,_e,0,0,0);return i.userData.indigoShared=!0,i}var je=new h({color:`#e2b4ff`,transparent:!0,opacity:.78,depthWrite:!1}),Me;function Ne(e){if(!Me){let e=new _;for(let t of[-1,1])for(let n of[-1,1])Y(e,.3,.03,.075,K,t*.74,.045,n*.85),Y(e,.075,.03,.3,K,t*.85,.045,n*.74);for(let t of[-1,1]){let n=Y(e,.5,.03,.11,K,t*.16,.045,.06);n.rotation.y=t*.785}Me=ve(e).geometry}let t=J(e,Me,je,0,0,0);return t.userData.indigoShared=!0,t.renderOrder=2,t.name=`Planned conveyor`,t}function Pe(e,t,n){let r=T(n.x,n.z),a=[],o=[],s=[];$(e,`shoes`,e=>{for(let t of[-.47,.47])for(let n of[-.47,.47])Y(e,.16,.53,.17,U,t,.303,n),Y(e,.21,.128,.21,B,t,.077,n)});let c=new _;c.position.y=k,t.add(c),$(c,`junction`,e=>{Y(e,1.119,.135,1.119,B,0,-.077,0,.065),Y(e,.974,.065,.974,W,0,-.001,0),Y(e,.867,.056,.867,G,0,.013,0);for(let t of[-1,1]){let n=Y(e,.336,.026,.097,pe,t*.122,.055,.092);n.rotation.y=t*.651;let r=Y(e,.265,.022,.055,K,t*.098,.055,-.125);r.rotation.y=t*.651}});for(let e=0;e<4;e++){let[t,l]=E[e],u=new _,d=e===(n.rotation??0),f=n.id<0?0:T(n.x+t*.98,n.z+l*.98)-r;u.rotation.y=-((e-(n.rotation??0)+4)%4)*Math.PI/2,c.add(u),a.push(u);let p=new _;p.rotation.x=-Math.atan2(f,1),u.add(p);let m=Math.hypot(1,f),h=$(p,`arm`,e=>{Y(e,1.07,.116,.545,B,0,-.074,.73),Y(e,.887,.046,.563,W,0,-.001,.715);for(let t of[-.515,.515])Y(e,.146,.18,.529,F,t,-.007,.741,.053),Y(e,.152,.19,.168,I,t,-.002,.911,.043),Y(e,.115,.029,.164,H,t,.091,.627)});h.scale.z=m;let g=$(p,`slats`,e=>{for(let t=0;t<3;t++)Y(e,.839,.029,.134,G,0,.029,.434+t*.168),J(e,new i(.765,.008,.015),U,0,.044,.381+t*.168)});g.scale.z=m,g.position.z=m*.083,s.push({mesh:g,span:m,out:d});let v=$(c,`guard`,e=>{Y(e,.978,.19,.144,F,0,-.006,.516,.055),Y(e,.556,.196,.153,R,0,-.009,.522,.05),Y(e,.36,.031,.067,K,0,.082,.516);for(let t of[-.391,.391])X(e,.105,.17,U,t,-.018,.523).rotation.x=Math.PI/2,X(e,.059,.19,V,t,-.018,.522).rotation.x=Math.PI/2});v.rotation.y=u.rotation.y,o.push(v),u.visible=d||e===((n.rotation??0)+2)%4,v.visible=!u.visible}let l=Y(c,.077,.034,.159,q,.517,.094,.703),u=!!n.joint;u&&!n.conveyor&&$(c,`joint`,e=>{for(let t of[-.72,.72])Y(e,.24,k+.42,.3,F,t,(.42-k)/2,0,.06),Y(e,.3,.12,.36,L,t,.44,0,.05),Y(e,.16,.06,.2,I,t,.52,0,.03);Y(e,1.2,.1,.22,B,0,-.15,0,.04)}),n.conveyor&&$(c,`node`,e=>{Y(e,1.84,.12,1.84,R,0,.06-k,0,.05);for(let t of[-.72,.72])for(let n of[-.72,.72])Y(e,.26,k+.5,.26,F,t,(.5-k)/2,n,.06),Y(e,.32,.12,.32,L,t,.52,n,.05),Y(e,.17,.07,.17,I,t,.61,n,.03)});let d=Ne(e);return d.visible=!1,{lamp:l,belt:{lanes:a,caps:o,slats:s,n,rolling:!1,feed:0,ghost:d,joint:u}}}function Fe(e,t){let n=e.n.rotation??0;e.lanes.forEach((r,i)=>{r.visible=i===n||(t?.size?t.has(i):i===(n+2)%4),e.caps[i].visible=!r.visible})}function Ie(e,t,n){if(!(n||!e.rolling||t<=0)){e.feed=(e.feed+t*6.6)%1;for(let t of e.slats)t.mesh.position.z=(t.out?e.feed:1-e.feed)*t.span*.168}}function Le(e){let t=new Map,n=new Map;for(let n of e)n.kind===`belt`&&t.set(n.x+`:`+n.z,n.id);for(let r of e){if(r.kind!==`belt`&&!C(r.kind))continue;let e=r.rotation??0,[i,a]=E[e],o=C(r.kind)?ne(r,`out`):{x:r.x+i*2,z:r.z+a*2},s=t.get(o.x+`:`+o.z);if(s===void 0)continue;let c=n.get(s)??new Set;c.add((e+2)%4),n.set(s,c)}return n}var Re=class{entries=new Map;receivers=new Map;root;constructor(e){this.root=e}*objects(){for(let e of this.entries.values())yield e.mesh,e.second&&(yield e.second);yield*this.receivers.values()}set(e,t){let n=new Set,r=new Set,i=t.get(0);if(i&&e)for(let e of t.values()){if(e.kind!==`belt`)continue;let t=O(e);if(!w(t,i)||!D(e,t)||(r.add(e.id),this.receivers.has(e.id)))continue;let n=new _;n.name=`HQ Indigo receiver`;let[a,o]=E[e.rotation??0];n.position.set(e.x+a*1.32,T(t.x,t.z),e.z+o*1.32),n.rotation.y=-(e.rotation??0)*Math.PI/2,$(n,`receiver`,e=>{Y(e,1.14,.152,.66,B,0,k-.025,0);for(let t of[-.492,.492])Y(e,.18,.76,.71,F,t,k+.29,0),Y(e,.13,.43,.11,I,t,k+.3,-.332);Y(e,1.16,.205,.604,R,0,k+.729,.034),Y(e,.755,.151,.517,L,0,k+.76,-.065)}),Y(n,.447,.06,.212,q,0,k+.85,-.125),this.root.add(n),this.receivers.set(e.id,n)}for(let[e,t]of this.receivers)r.has(e)||(t.removeFromParent(),t.traverse(e=>{e instanceof c&&!e.userData.indigoShared&&e.geometry.dispose()}),this.receivers.delete(e));for(let r of e?.cargo??[]){let e=t.get(r.from);if(!e)continue;n.add(r.id);let i=this.entries.get(r.id);if(!i){let t=N();t.scale.setScalar(.534),this.root.add(t),i={mesh:t,kind:e.kind,progress:0,target:new y,ready:!1},this.entries.set(r.id,i)}let a=e.rotation??0,[o,s]=E[a],c=r.progress;if(C(e.kind)){let t=S.smoothstep(c,.49,.93),n=e.kind===`foundry`?0:1,r=.4+t*(e.kind===`foundry`?2.32:1.32),a=S.smoothstep(c,0,.37),l=e.x+n*s+o*r,u=e.z-n*o+s*r,d=S.lerp(1.38,1.571,a)-(1.571-k-.291)*S.smoothstep(c,.48,.94);i.target.set(l,T(e.x,e.z)+d,u),i.mesh.visible=!0}else{let[t,n]=E[r.incoming??a],l=Math.min(1,c*2),u=Math.max(0,c*2-1),d=e.x-+t*(1-l)+o*1*u,f=e.z-+n*(1-l)+s*1*u;i.target.set(d,T(e.x+(d-e.x)*.97,e.z+(f-e.z)*.97)+k+.296,f),i.mesh.visible=!0}(r.count??1)>1?(i.second||(i.second=N(),this.root.add(i.second)),i.second.visible=!0,i.mesh.scale.setScalar(.43),i.second.scale.setScalar(.43),i.target.x-=s*.27,i.target.z+=o*.27,(i.gap??=new y).set(s*.54,0,-o*.54)):(i.second&&(i.second.visible=!1),i.mesh.scale.setScalar(.534)),i.ready||(i.mesh.position.copy(i.target),i.ready=!0),i.second?.visible&&i.second.position.copy(i.mesh.position).add(i.gap),i.kind=e.kind,i.progress=c}for(let[e,t]of this.entries)n.has(e)||(t.mesh.removeFromParent(),t.second?.removeFromParent(),this.entries.delete(e))}animate(e,t,n){n||ie(t);for(let t of this.entries.values())t.mesh.position.lerp(t.target,1-Math.exp(-e*28)),t.mesh.rotation.y=!n&&C(t.kind)?(1-t.progress)*.73:0,t.second?.visible&&t.second.position.copy(t.mesh.position).add(t.gap),t.mesh.rotation.z=!n&&C(t.kind)?.12*Math.sin(Math.PI*t.progress):0}};export{Oe as a,Ne as c,Le as i,le as l,Ie as n,Pe as o,ke as r,Fe as s,Re as t,ue as u};