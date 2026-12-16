import{B as e,C as t,Dt as n,Et as r,F as i,Ft as a,Ht as o,K as s,Kn as c,Ot as l,Pr as u,R as d,_ as f,br as p,c as m,er as h,et as g,f as _,h as v,o as y,qt as b,tr as x,vr as ee,wt as S}from"./three.core-DpIUNcn0.js";import{G as C}from"./tuning-teRmHUrx.js";import{t as w}from"./RoundedBoxGeometry-BRWqXiUf.js";import{d as T,n as E,o as D,s as O,t as k,u as A}from"./indigo-grid-I1tVwk0J.js";import{m as j}from"./world-B7YrRnmt.js";import{z as te}from"./surface-BFdxxv20.js";var M=new w(1,1,1,1,.072);M.computeVertexNormals();var N={value:0};function P(e){N.value+=e}var ne=new h({uniforms:{phase:N},vertexShader:`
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
    }`});function re(){let e=new n(M,ne);return e.userData.indigoShared=!0,e}var ie=new a({vertexColors:!0,side:2,roughness:.83}),ae=new h({uniforms:{phase:N},transparent:!0,blending:2,depthWrite:!1,side:2,vertexShader:`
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
    }`}),oe=new b(1,1);function se(e){e.removeFromParent(),e.traverse(e=>{e instanceof g&&e.dispose(),e instanceof n&&!e.userData.indigoShared&&e.geometry.dispose()})}function ce(t,a){let o=new s;o.name=`Indigo Bloom / wall deposits`;let c=te(t,a);for(let t of a){let a=[],s=[],l=[],d=[],f=(e,t,n,r)=>{l.push(...e,...t,...n);let i=new v(r);for(let e=0;e<3;e++)d.push(i.r,i.g,i.b)};for(let{wall:e,pocket:n,i:o,low:l,high:d}of c){if(e.vein!==t)continue;let{x:c,z:p,dx:m,dz:h}=e,g=Math.abs(h),_=Math.abs(m),v=new r().makeRotationY(Math.atan2(m,h));v.setPosition(c+.5+m*.5,0,p+.5+h*.5);let y=(e,t,n)=>[c+.5+m*(.5+n)+g*e,t,p+.5+h*(.5+n)+_*e],b=(e,t,n,a,o,s,c,l=0,d=0,f=0)=>{let p=new r().makeRotationFromEuler(new i(l,d,f));p.scale(new u(o,s,c)),p.setPosition(t*(h-m),n,a),e.push(p.premultiply(v))},{centre:x,height:ee,outline:C}=n,w=c*31.7+p*13.4,T=e=>.5+.5*Math.sin(w+e*71.52),E=Math.min(1,(d-l)/1.94);for(let e of[-1,1]){let t=[-.5,-.31-T(e)*.13,.09-T(e+2)*.23,.27+T(e+3)*.1,.5].map((t,r)=>{let i=C(t,e),a=e*E,o=r===0||r===4,s=o&&n.depth(t,x)<.03?-.016:(e<0?.215:.093)*(o?.73:.51+.52*T(r+e)),c=(o?.185:.125+.147*T(r+e*3))*a,u=e=>S.clamp(e,l+.02,d-.03);return[y(t,u(i+c),-.045),y(t,u(i+c*.45),s),y(t,u(i-.041*a),s+.019),y(t,u(i-.3*a),-.241)]});for(let n=1;n<t.length;n++){let r=t[n-1],i=t[n],a=T(n)>.5?`#cc7950`:`#e08e5f`;f(r[0],r[1],i[1],a),f(r[0],i[1],i[0],`#cd6841`),f(r[1],i[1],r[2],e>0?`#ab503c`:`#ffb877`),f(i[1],r[2],i[2],e>0?`#954438`:`#e99065`),f(r[2],i[2],i[3],e>0?`#542441`:`#804468`),f(r[2],r[3],i[3],`#623260`)}}for(let e of[-1,1]){let t=T(20+e)>.4?1:-1,n=(.09+T(8+e)*.12)*t,r=C(n,e),i=(e>0?d-r:r-l)-.111;if(i<.3)continue;let a=[0,.23,.49,.59,1].map((a,o)=>{let s=n+t*[0,.023,.121,.042,.213][o],c=r+e*a*Math.min(.789,i),l=(1-a)*.031;return[y(s-l,c,.049),y(s+l,c,.049),y(s+l*1.72,c,.049)]});for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e];f(t[0],t[1],n[1],`#672f35`),f(t[0],n[0],n[1],`#71303a`),f(t[1],t[2],n[2],`#f49b5c`),f(t[1],n[2],n[1],`#f49b5c`)}}let D=o%2==0,O=x+(D?-.09:.06)*E,k=(D?.14:-.05)+.1*(T(4)-.5),A=(D?.865:.52)*E,j=D?.23:-.31;b(a,k,O,D?.16:.09,A,A,A,-.2,.12+.17*T(5),j),b(s,k,x,.213,1.78*E,1.78*E,1),D&&b(s,k+A*.292,O+.648*A,.225+A*.56,.35*E,.356*E,1);for(let e=0;e<6;e++){let t=e%2==0?-1:1,n=e===0?D?-.32:.33:e===1?-.24:T(8+e)*.798-.399,r=e<2?x+(e===0?D?.18:.14:.46)*ee:C(n,t)-t*(.091+.012*T(e))*E,i=(e===0?D?.337:.39:e===1?.24:.08+T(14+e)*.118)*E,o=e<2?.029:t<0?.097:.022;b(a,n,r,o,i,i,i,-.09-T(e+17)*.4,T(e+6)*.55-.17,T(e)*.85-.4),e===0&&!D&&b(s,n-.142*E,r+.158*E,o+.26*E,.17*E,.21*E,1)}}if(!a.length)continue;let p=new m;p.setAttribute(`position`,new e(l,3)),p.setAttribute(`color`,new e(d,3)),p.computeVertexNormals();let h=new n(p,ie);h.receiveShadow=!0,h.castShadow=!0,o.add(h);function _(e,t,n){let r=new g(e,t,n.length);n.forEach((e,t)=>r.setMatrixAt(t,e)),r.userData.indigoShared=!0,r.castShadow=t===ne,o.add(r)}_(M,ne,a),_(oe,ae,s)}return o}var F=(e,t=.37,n=.1)=>new a({color:e,roughness:t,metalness:n}),I=F(`#fff1d9`,.27),L=F(`#00b8bc`,.22,.14),R=F(`#9251d2`,.33),le=F(`#5dedd1`,.23),z=F(`#146b7b`),B=F(`#ff5930`,.26),V=F(`#27314c`,.48),H=F(`#ffbf16`,.27),ue=F(`#fffdf3`),U=F(`#a5a9bd`,.31,.53),W=F(`#666a86`,.31,.32),G=F(`#181d34`,.67,.02),de=F(`#586079`,.59),et=F(`#e1b8ff`,.29),K=F(`#ce8ef9`,.31),tt=new o(1,0),nt=new l({color:new v(.72,.36,1.08),transparent:!0,opacity:.76,depthWrite:!1}),q=new a({color:`#d5b8ff`,emissive:`#8770f6`,emissiveIntensity:.65,roughness:.28}),rt=new h({transparent:!0,depthWrite:!1,vertexShader:`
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
    }`}),it=new a({vertexColors:!0});it.onBeforeCompile=e=>{e.vertexShader=`varying vec2 coat;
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
    `)};function J(t){let r=[],i=[],o=[],s=[];t.traverse(e=>{if(!(e instanceof n))return;if(!(e.material instanceof a))throw Error(`Only solid Indigo parts can be batched`);let t=e.material,c=e.geometry,l=t.color;e.updateWorldMatrix(!0,!1),c.applyMatrix4(e.matrixWorld);let u=c.getAttribute(`position`),d=c.getAttribute(`normal`);for(let e=0;e<(c.index?.count??u.count);e++){let n=c.index?.getX(e)??e;r.push(u.getX(n),u.getY(n),u.getZ(n)),i.push(d.getX(n),d.getY(n),d.getZ(n)),o.push(l.r,l.g,l.b),s.push(t.roughness,t.metalness)}c.dispose()});let c=new m;c.setAttribute(`position`,new e(r,3)),c.setAttribute(`normal`,new e(i,3)),c.setAttribute(`color`,new e(o,3)),c.setAttribute(`uv`,new e(s,2));let l=new n(c,it);return l.castShadow=!0,l.receiveShadow=!0,l}function Y(e,t,r,i,a,o){let s=new n(t,r);return s.position.set(i,a,o),s.castShadow=!r.transparent,s.receiveShadow=!0,e.add(s),s}function X(e,t,n,r,i,a=0,o=0,s=0,c=Math.min(.09,n*.22,t*.22,r*.22)){return Y(e,new w(t,n,r,c>.13?3:1,c),i,a,o,s)}function Z(e,n,r,i,a=0,o=0,s=0){return Y(e,new t(n,n,r,n>.28?32:16),i,a,o,s)}function Q(e,t,n,r,i,a,o){return Y(e,new ee(t,n,8,36),r,i,a,o)}function at(e){let t=new x;t.moveTo(-.92,0),t.lineTo(-.92,.38),t.quadraticCurveTo(-.92,.94,-.39,.94),t.lineTo(.38,.94),t.quadraticCurveTo(.92,.94,.92,.38),t.lineTo(.92,-.04),t.lineTo(.66,-.04),t.lineTo(.66,.34),t.quadraticCurveTo(.66,.69,.34,.69),t.lineTo(-.34,.69),t.quadraticCurveTo(-.66,.69,-.66,.36),t.lineTo(-.66,0),Y(e,new d(t,{depth:.26,bevelSegments:3,bevelSize:.052,bevelThickness:.052,curveSegments:8}),H,.1,2.606,-.16).rotation.y=-.37;let n=X(e,.57,.35,.55,V,-.65,2.515,-.31);n.rotation.y=-.37,Z(e,.184,.13,W,-.914,2.551,-.31).rotation.z=Math.PI/2;for(let[t,n,r,i]of[[.56,.226,.32,H],[.739,.151,.078,W],[.79,.106,.059,U]])Z(e,n,r,i,.84,2.721,t).rotation.x=Math.PI/2}function ot(e,n){let r=new s,i=new s;X(r,3.72,.23,3.65,V,0,.135,0,.11),X(r,3.53,.125,3.42,W,0,.227,0,.06),X(r,3.35,.105,3.27,G,0,.281,0);for(let e of[-1.57,1.57])for(let t of[-1.55,1.55])X(r,.51,.23,.49,I,e,.226,t,.105),Z(r,.118,.043,W,e,.352,t),X(r,.13,.025,.029,V,e,.38,t).rotation.y=e*t*.32;e.add(J(r)),X(i,3.16,.41,2.7,V,.02,.47,-.02,.198),X(i,2.02,.72,2.54,z,-.51,.75,-.1,.28);let a=X(i,1.97,1.94,2.35,L,-.52,1.37,-.1,.436),o=a.geometry.getAttribute(`position`);for(let e=0;e<o.count;e++){let t=1-.145*S.smoothstep(o.getY(e),-.38,.99);o.setXYZ(e,o.getX(e)*t,o.getY(e),o.getZ(e)*t)}a.geometry.normalizeNormals(),X(i,1.32,.19,1.48,z,-.55,2.23,-.15,.093),X(i,1.34,.29,1.52,I,-.55,2.287,-.15,.14),X(i,.87,.82,1.7,I,-1.15,.96,-.04,.22);for(let e of[.79,.99,1.19])X(i,.053,.092,.66,V,-1.59,e,.12,.026);for(let e of[-1.065,-.25])Z(i,.096,.06,U,e,.81,1.115).rotation.x=Math.PI/2,X(i,.13,.029,.03,W,e,.81,1.146).rotation.z=.73;let d=new s;d.position.set(-.65,1.437,1.075),d.rotation.x=-.37,i.add(d),Z(d,.514,.195,z,0,0,-.045).rotation.x=Math.PI/2,Z(d,.482,.149,H,0,0,.033).rotation.x=Math.PI/2,Q(d,.438,.057,H,0,0,.115),Z(d,.396,.063,ue,0,0,.087).rotation.x=Math.PI/2;for(let[e,t,n]of[[B,.23,.7],[H,.93,.91],[L,1.84,1.07]])Y(d,new c(.265,.33,24,1,t,n),e,0,0,.122);for(let e=0;e<7;e++){let t=.23+e*.447;X(d,.021,.109,.008,V,.3*Math.cos(t),.3*Math.sin(t),.13).rotation.z=t-Math.PI/2}Z(d,.083,.05,B,0,0,.166).rotation.x=Math.PI/2,Z(d,.037,.026,U,0,0,.193).rotation.x=Math.PI/2;for(let e of[-.187,.187])Z(d,.029,.018,W,e,-.18,.124).rotation.x=Math.PI/2;for(let e of[-.076,0,.076])X(d,.046,.023,.009,z,e,-.21,.121);let m=new s,h=new s;m.position.copy(d.position),m.rotation.copy(d.rotation),n.add(m),m.add(h);let g=Y(h,new f(.053,.302,8),B,0,.15,.166);g.castShadow=!1,h.rotation.z=-.66,at(i);let y=[new u(-1.22,1.86,.52),new u(-1.58,1.91,.54),new u(-1.733,1.97,.16),new u(-1.62,2.08,-.64),new u(-1.24,2.08,-1.38),new u(-.96,2.01,-1.94)],b=new _(y),x=new u(0,0,1);Y(i,new p(b,36,.245,16,!1),R,0,0,0);for(let[e,t,n]of[[-1.27,.382,z],[-1.4,.33,V]])Z(i,t,.16,n,e,1.86,.52).rotation.z=Math.PI/2;let C=q.clone(),w=[];for(let e=1;e<=12;e++){let t=e/13,r=b.getPointAt(t),i=Y(n,new ee(.23,.069,8,18),e%3?R:K,r.x,r.y,r.z);i.quaternion.setFromUnitVectors(x,b.getTangentAt(t).normalize()),w.push(i)}let T=new s;T.position.copy(y[5]),n.add(T),Z(T,.414,.17,I,0,0,.065).rotation.x=Math.PI/2,Z(T,.355,.11,W,0,0,-.026).rotation.x=Math.PI/2,Q(T,.288,.053,C,0,0,-.095).castShadow=!1,X(i,1.64,.57,1.95,I,.96,.676,.28,.256),X(i,1.17,.23,1.25,V,1,.594,1.32,.109),X(i,.82,.06,1.1,de,1,.689,1.4);for(let e=0;e<5;e++)X(i,.83,.021,.039,G,1,.727,.98+e*.206);for(let e of[.5,1.5])X(i,.164,.3,1.01,L,e,.633,1.45,.077),X(i,.117,.075,.92,U,e,.773,1.41),Z(i,.128,.21,U,e,.599,1.806).rotation.z=Math.PI/2,Z(i,.075,.221,H,e,.599,1.806).rotation.z=Math.PI/2;let E=.36;for(let[e,t,n,r]of[[.7,.2,.87,W],[.656,.075,.978,U],[.656,.077,2.18,U],[.699,.147,2.266,W],[.671,.159,2.39,I],[.511,.129,2.519,I],[.299,.091,2.611,V]])Z(i,e,t,r,1,n,E);for(let[e,t,n]of[[.626,2.401,I],[.468,2.532,I],[.631,.932,W]])Q(i,e,.057,n,1,t,E).rotation.x=Math.PI/2;for(let e of[.583,1.417])X(i,.098,1.2,.105,W,e,1.57,-.105);n.add(J(i));let D=Y(n,new t(.61,.61,1.16,40,1,!0),rt,1,1.575,E);D.renderOrder=5;let O=new s;O.position.set(1,1.004,E),n.add(O);let k=new s;Z(k,.51,.053,z);for(let e=0;e<5;e++){let t=e*Math.PI*.4;X(k,.162,.042,.28,le,Math.sin(t)*.35,.04,Math.cos(t)*.35).rotation.y=t+.4}O.add(J(k));let A=re();A.visible=!1,n.add(A);let j=Array.from({length:3},()=>{let e=Q(n,.514,.016,new l({color:new v(.35,.21,1.09),transparent:!0,opacity:0,depthWrite:!1,blending:2}),1,1.058,E);return e.rotation.x=Math.PI/2,e.renderOrder=3,e.visible=!1,e}),te=[-.198,.198].map(e=>X(n,.387,.095,.244,z,1+e,.818,1.213)),M=Array.from({length:7},()=>{let e=Y(n,tt,nt,0,0,0);return e.userData.indigoShared=!0,e.visible=!1,e}),N=new l({color:new v(.59,.32,1),transparent:!0,opacity:0,depthWrite:!1,blending:2}),P=Q(n,.323,.023,N,1,.825,1.53);return P.rotation.x=Math.PI/2,P.visible=!1,{lamp:Z(n,.19,.076,q,1.1,2.665,.32),rig:{needle:h,rings:j,shutters:te,ribs:w,dots:M,impeller:O,collar:T,flash:P,growing:A,glow:C,active:0,motion:0,charge:0,itemAge:-1,blocked:!1,dispose:()=>{j.forEach(e=>e.material.dispose()),N.dispose(),C.dispose()}}}}function st(e,t,n,r){n>0&&(e.motion+=n*(.7+e.active*.77));let i=e.active>0&&!e.blocked,a=e.charge;e.growing.visible=i&&e.itemAge<0&&a>.05,e.growing.position.set(1,1.22+.162*a,.4),e.growing.scale.setScalar(.534*a**.59),e.growing.rotation.y=r?0:.73+(1-a)*1.3;let o=e.itemAge<0?0:S.smoothstep(e.itemAge,.42,.68),s=e.motion,c=Math.min(1,t*22);e.needle.rotation.z=S.lerp(e.needle.rotation.z,.82-1.6*a+(e.blocked?.19:0),c),!r&&i&&(e.impeller.rotation.y-=n*(3+7*a));let l=r||!i?0:Math.sin(s*14)*.09;e.collar.scale.set(1+l,1+l,1),e.glow.emissiveIntensity=e.blocked?.25:i?.45+a*.72:.08;for(let t=0;t<e.ribs.length;t++)e.ribs[t].scale.setScalar(1+(!r&&i?.16*Math.max(0,Math.sin(s*10+t*.69)):0));e.shutters.forEach((e,t)=>e.position.x=S.lerp(e.position.x,1+(t===0?-1:1)*(.19+.29*o),c)),e.rings.forEach((t,n)=>{let a=(s*1.6+n/3)%1;t.visible=!r&&i&&e.itemAge<.76,t.position.y=1.064+a*1.03,t.scale.setScalar(.85+a*.15),t.material.opacity=t.visible?.45*Math.sin(a*Math.PI):0}),e.dots.forEach((t,n)=>{let o=(s*1.85+n/7)%1,c=.35*(1-o),l=n*2.39+s*.9;t.visible=!r&&i&&e.itemAge<0&&a>.08,t.position.set(-.96+Math.cos(l)*c,2.01+Math.sin(l)*c,-2.62+o*.56),t.scale.setScalar(.069*(.3+Math.sin(o*Math.PI)))});let u=!r&&!e.blocked&&e.itemAge>.83&&e.itemAge<1;e.flash.visible=u,e.flash.material.opacity=u?.55*(1-S.smoothstep(e.itemAge,.83,1)):0,e.flash.scale.setScalar(.67+.53*Math.max(0,e.itemAge))}var ct=new Map;function $(e,t,n){let r=ct.get(t);if(!r){let e=new s;n(e),r=J(e).geometry,ct.set(t,r)}let i=Y(e,r,it,0,0,0);return i.userData.indigoShared=!0,i}var lt=new l({color:`#e2b4ff`,transparent:!0,opacity:.78,depthWrite:!1}),ut;function dt(e){if(!ut){let e=new s;for(let t of[-1,1])for(let n of[-1,1])X(e,.3,.03,.075,K,t*.74,.045,n*.85),X(e,.075,.03,.3,K,t*.85,.045,n*.74);for(let t of[-1,1]){let n=X(e,.5,.03,.11,K,t*.16,.045,.06);n.rotation.y=t*.785}ut=J(e).geometry}let t=Y(e,ut,lt,0,0,0);return t.userData.indigoShared=!0,t.renderOrder=2,t.name=`Planned conveyor`,t}function en(e,t,n){let r=j(n.x,n.z),i=[],a=[],o=[];$(e,`shoes`,e=>{for(let t of[-.47,.47])for(let n of[-.47,.47])X(e,.16,.53,.17,W,t,.303,n),X(e,.21,.128,.21,V,t,.077,n)});let c=new s;c.position.y=k,t.add(c),$(c,`junction`,e=>{X(e,1.119,.135,1.119,V,0,-.077,0,.065),X(e,.974,.065,.974,G,0,-.001,0),X(e,.867,.056,.867,de,0,.013,0);for(let t of[-1,1]){let n=X(e,.336,.026,.097,et,t*.122,.055,.092);n.rotation.y=t*.651;let r=X(e,.265,.022,.055,K,t*.098,.055,-.125);r.rotation.y=t*.651}});for(let e=0;e<4;e++){let[t,l]=E[e],u=new s,d=e===(n.rotation??0),f=n.id<0?0:j(n.x+t*.98,n.z+l*.98)-r;u.rotation.y=-((e-(n.rotation??0)+4)%4)*Math.PI/2,c.add(u),i.push(u);let p=new s;p.rotation.x=-Math.atan2(f,1),u.add(p);let m=Math.hypot(1,f),h=$(p,`arm`,e=>{X(e,1.07,.116,.545,V,0,-.074,.73),X(e,.887,.046,.563,G,0,-.001,.715);for(let t of[-.515,.515])X(e,.146,.18,.529,I,t,-.007,.741,.053),X(e,.152,.19,.168,L,t,-.002,.911,.043),X(e,.115,.029,.164,U,t,.091,.627)});h.scale.z=m;let g=$(p,`slats`,e=>{for(let t=0;t<3;t++)X(e,.839,.029,.134,de,0,.029,.434+t*.168),Y(e,new y(.765,.008,.015),W,0,.044,.381+t*.168)});g.scale.z=m,g.position.z=m*.083,o.push({mesh:g,span:m,out:d});let _=$(c,`guard`,e=>{X(e,.978,.19,.144,I,0,-.006,.516,.055),X(e,.556,.196,.153,z,0,-.009,.522,.05),X(e,.36,.031,.067,K,0,.082,.516);for(let t of[-.391,.391])Z(e,.105,.17,W,t,-.018,.523).rotation.x=Math.PI/2,Z(e,.059,.19,H,t,-.018,.522).rotation.x=Math.PI/2});_.rotation.y=u.rotation.y,a.push(_),u.visible=d||e===((n.rotation??0)+2)%4,_.visible=!u.visible}let l=X(c,.077,.034,.159,q,.517,.094,.703),u=!!n.joint;u&&$(c,`joint`,e=>{for(let t of[-.72,.72])X(e,.24,k+.42,.3,I,t,(.42-k)/2,0,.06),X(e,.3,.12,.36,R,t,.44,0,.05),X(e,.16,.06,.2,L,t,.52,0,.03);X(e,1.2,.1,.22,V,0,-.15,0,.04)});let d=dt(e);return d.visible=!1,{lamp:l,belt:{lanes:i,caps:a,slats:o,n,rolling:!1,feed:0,ghost:d,joint:u}}}function tn(e,t){let n=e.n.rotation??0;e.lanes.forEach((r,i)=>{r.visible=i===n||(t?.size?t.has(i):i===(n+2)%4),e.caps[i].visible=!r.visible})}function nn(e,t,n){if(!(n||!e.rolling||t<=0)){e.feed=(e.feed+t*6.6)%1;for(let t of e.slats)t.mesh.position.z=(t.out?e.feed:1-e.feed)*t.span*.168}}function rn(e){let t=new Map,n=new Map;for(let n of e)n.kind===`belt`&&t.set(n.x+`:`+n.z,n.id);for(let r of e){if(r.kind!==`belt`&&!C(r.kind))continue;let e=r.rotation??0,[i,a]=E[e],o=C(r.kind)?A(r,`out`):{x:r.x+i*2,z:r.z+a*2},s=t.get(o.x+`:`+o.z);if(s===void 0)continue;let c=n.get(s)??new Set;c.add((e+2)%4),n.set(s,c)}return n}var an=class{entries=new Map;receivers=new Map;root;constructor(e){this.root=e}*objects(){for(let e of this.entries.values())yield e.mesh,e.second&&(yield e.second);yield*this.receivers.values()}set(e,t){let r=new Set,i=new Set,a=t.get(0);if(a&&e)for(let e of t.values()){if(e.kind!==`belt`)continue;let t=O(e);if(!T(t,a)||!D(e,t)||(i.add(e.id),this.receivers.has(e.id)))continue;let n=new s;n.name=`HQ Indigo receiver`;let[r,o]=E[e.rotation??0];n.position.set(e.x+r*1.32,j(t.x,t.z),e.z+o*1.32),n.rotation.y=-(e.rotation??0)*Math.PI/2,$(n,`receiver`,e=>{X(e,1.14,.152,.66,V,0,k-.025,0);for(let t of[-.492,.492])X(e,.18,.76,.71,I,t,k+.29,0),X(e,.13,.43,.11,L,t,k+.3,-.332);X(e,1.16,.205,.604,z,0,k+.729,.034),X(e,.755,.151,.517,R,0,k+.76,-.065)}),X(n,.447,.06,.212,q,0,k+.85,-.125),this.root.add(n),this.receivers.set(e.id,n)}for(let[e,t]of this.receivers)i.has(e)||(t.removeFromParent(),t.traverse(e=>{e instanceof n&&!e.userData.indigoShared&&e.geometry.dispose()}),this.receivers.delete(e));for(let n of e?.cargo??[]){let e=t.get(n.from);if(!e)continue;r.add(n.id);let i=this.entries.get(n.id);if(!i){let t=re();t.scale.setScalar(.534),this.root.add(t),i={mesh:t,kind:e.kind,progress:0,target:new u,ready:!1},this.entries.set(n.id,i)}let a=e.rotation??0,[o,s]=E[a],c=n.progress;if(C(e.kind)){let t=S.smoothstep(c,.49,.93),n=e.kind===`foundry`?0:1,r=.4+t*(e.kind===`foundry`?2.32:1.32),a=S.smoothstep(c,0,.37),l=e.x+n*s+o*r,u=e.z-n*o+s*r,d=S.lerp(1.38,1.571,a)-(1.571-k-.291)*S.smoothstep(c,.48,.94);i.target.set(l,j(e.x,e.z)+d,u),i.mesh.visible=!0}else{let[t,r]=E[n.incoming??a],l=Math.min(1,c*2),u=Math.max(0,c*2-1),d=e.x-+t*(1-l)+o*1*u,f=e.z-+r*(1-l)+s*1*u;i.target.set(d,j(e.x+(d-e.x)*.97,e.z+(f-e.z)*.97)+k+.296,f),i.mesh.visible=!0}(n.count??1)>1?(i.second||(i.second=re(),this.root.add(i.second)),i.second.visible=!0,i.mesh.scale.setScalar(.43),i.second.scale.setScalar(.43),i.target.x-=s*.27,i.target.z+=o*.27,(i.gap??=new u).set(s*.54,0,-o*.54)):(i.second&&(i.second.visible=!1),i.mesh.scale.setScalar(.534)),i.ready||(i.mesh.position.copy(i.target),i.ready=!0),i.second?.visible&&i.second.position.copy(i.mesh.position).add(i.gap),i.kind=e.kind,i.progress=c}for(let[e,t]of this.entries)r.has(e)||(t.mesh.removeFromParent(),t.second?.removeFromParent(),this.entries.delete(e))}animate(e,t,n){n||P(t);for(let t of this.entries.values())t.mesh.position.lerp(t.target,1-Math.exp(-e*28)),t.mesh.rotation.y=!n&&C(t.kind)?(1-t.progress)*.73:0,t.second?.visible&&t.second.position.copy(t.mesh.position).add(t.gap),t.mesh.rotation.z=!n&&C(t.kind)?.12*Math.sin(Math.PI*t.progress):0}};export{ot as a,dt as c,rn as i,se as l,nn as n,en as o,st as r,tn as s,an as t,ce as u};