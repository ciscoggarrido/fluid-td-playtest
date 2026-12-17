import{At as e,B as t,Cr as n,Et as r,H as i,J as a,L as o,Lr as s,Lt as c,Ot as l,T as u,Wt as d,Yn as f,Yt as p,_ as m,c as h,ir as g,kt as _,m as v,nt as y,rr as b,u as x,xr as S,y as ee}from"./three.core-CEy7EBSR.js";import{G as C}from"./tuning-CqmeTLIv.js";import{t as w}from"./RoundedBoxGeometry-woj28LFr.js";import{d as T,m as E,n as D,o as O,s as k,t as A,u as j}from"./indigo-grid-GjApp71z.js";import"./world-BQ_UR_Jy.js";import{z as te}from"./surface-C9_i2PwL.js";var M=new w(1,1,1,1,.072);M.computeVertexNormals();var N={value:0};function P(e){N.value+=e}var ne=new b({uniforms:{phase:N},vertexShader:`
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
    }`});function re(){let e=new _(M,ne);return e.userData.indigoShared=!0,e}var ie=new c({vertexColors:!0,side:2,roughness:.83}),ae=new b({uniforms:{phase:N},transparent:!0,blending:2,depthWrite:!1,side:2,vertexShader:`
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
    }`}),oe=new p(1,1);function se(e){e.removeFromParent(),e.traverse(e=>{e instanceof y&&e.dispose(),e instanceof _&&!e.userData.indigoShared&&e.geometry.dispose()})}function ce(e,t){let n=new a;n.name=`Indigo Bloom / wall deposits`;let c=te(e,t);for(let e of t){let t=[],a=[],u=[],d=[],f=(e,t,n,r)=>{u.push(...e,...t,...n);let i=new m(r);for(let e=0;e<3;e++)d.push(i.r,i.g,i.b)};for(let{wall:n,pocket:i,i:u,low:d,high:p}of c){if(n.vein!==e)continue;let{x:c,z:m,dx:h,dz:g}=n,_=Math.abs(g),v=Math.abs(h),y=new l().makeRotationY(Math.atan2(h,g));y.setPosition(c+.5+h*.5,0,m+.5+g*.5);let b=(e,t,n)=>[c+.5+h*(.5+n)+_*e,t,m+.5+g*(.5+n)+v*e],x=(e,t,n,r,i,a,c,u=0,d=0,f=0)=>{let p=new l().makeRotationFromEuler(new o(u,d,f));p.scale(new s(i,a,c)),p.setPosition(t*(g-h),n,r),e.push(p.premultiply(y))},{centre:S,height:ee,outline:C}=i,w=c*31.7+m*13.4,T=e=>.5+.5*Math.sin(w+e*71.52),E=Math.min(1,(p-d)/1.94);for(let e of[-1,1]){let t=[-.5,-.31-T(e)*.13,.09-T(e+2)*.23,.27+T(e+3)*.1,.5].map((t,n)=>{let a=C(t,e),o=e*E,s=n===0||n===4,c=s&&i.depth(t,S)<.03?-.016:(e<0?.215:.093)*(s?.73:.51+.52*T(n+e)),l=(s?.185:.125+.147*T(n+e*3))*o,u=e=>r.clamp(e,d+.02,p-.03);return[b(t,u(a+l),-.045),b(t,u(a+l*.45),c),b(t,u(a-.041*o),c+.019),b(t,u(a-.3*o),-.241)]});for(let n=1;n<t.length;n++){let r=t[n-1],i=t[n],a=T(n)>.5?`#cc7950`:`#e08e5f`;f(r[0],r[1],i[1],a),f(r[0],i[1],i[0],`#cd6841`),f(r[1],i[1],r[2],e>0?`#ab503c`:`#ffb877`),f(i[1],r[2],i[2],e>0?`#954438`:`#e99065`),f(r[2],i[2],i[3],e>0?`#542441`:`#804468`),f(r[2],r[3],i[3],`#623260`)}}for(let e of[-1,1]){let t=T(20+e)>.4?1:-1,n=(.09+T(8+e)*.12)*t,r=C(n,e),i=(e>0?p-r:r-d)-.111;if(i<.3)continue;let a=[0,.23,.49,.59,1].map((a,o)=>{let s=n+t*[0,.023,.121,.042,.213][o],c=r+e*a*Math.min(.789,i),l=(1-a)*.031;return[b(s-l,c,.049),b(s+l,c,.049),b(s+l*1.72,c,.049)]});for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e];f(t[0],t[1],n[1],`#672f35`),f(t[0],n[0],n[1],`#71303a`),f(t[1],t[2],n[2],`#f49b5c`),f(t[1],n[2],n[1],`#f49b5c`)}}let D=u%2==0,O=S+(D?-.09:.06)*E,k=(D?.14:-.05)+.1*(T(4)-.5),A=(D?.865:.52)*E,j=D?.23:-.31;x(t,k,O,D?.16:.09,A,A,A,-.2,.12+.17*T(5),j),x(a,k,S,.213,1.78*E,1.78*E,1),D&&x(a,k+A*.292,O+.648*A,.225+A*.56,.35*E,.356*E,1);for(let e=0;e<6;e++){let n=e%2==0?-1:1,r=e===0?D?-.32:.33:e===1?-.24:T(8+e)*.798-.399,i=e<2?S+(e===0?D?.18:.14:.46)*ee:C(r,n)-n*(.091+.012*T(e))*E,o=(e===0?D?.337:.39:e===1?.24:.08+T(14+e)*.118)*E,s=e<2?.029:n<0?.097:.022;x(t,r,i,s,o,o,o,-.09-T(e+17)*.4,T(e+6)*.55-.17,T(e)*.85-.4),e===0&&!D&&x(a,r-.142*E,i+.158*E,s+.26*E,.17*E,.21*E,1)}}if(!t.length)continue;let p=new x;p.setAttribute(`position`,new i(u,3)),p.setAttribute(`color`,new i(d,3)),p.computeVertexNormals();let h=new _(p,ie);h.receiveShadow=!0,h.castShadow=!0,n.add(h);function g(e,t,r){let i=new y(e,t,r.length);r.forEach((e,t)=>i.setMatrixAt(t,e)),i.userData.indigoShared=!0,i.castShadow=t===ne,n.add(i)}g(M,ne,t),g(oe,ae,a)}return n}var F=(e,t=.37,n=.1)=>new c({color:e,roughness:t,metalness:n}),I=F(`#fff1d9`,.27),L=F(`#00b8bc`,.22,.14),R=F(`#9251d2`,.33),le=F(`#5dedd1`,.23),z=F(`#146b7b`),ue=F(`#ff5930`,.26),B=F(`#27314c`,.48),V=F(`#ffbf16`,.27),de=F(`#fffdf3`),H=F(`#a5a9bd`,.31,.53),U=F(`#666a86`,.31,.32),W=F(`#181d34`,.67,.02),fe=F(`#586079`,.59),pe=F(`#e1b8ff`,.29),G=F(`#ce8ef9`,.31),me=new d(1,0),he=new e({color:new m(.72,.36,1.08),transparent:!0,opacity:.76,depthWrite:!1}),K=new c({color:`#d5b8ff`,emissive:`#8770f6`,emissiveIntensity:.65,roughness:.28}),ge=new b({transparent:!0,depthWrite:!1,vertexShader:`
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
    }`}),q=new c({vertexColors:!0});q.onBeforeCompile=e=>{e.vertexShader=`varying vec2 coat;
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
    `)};function J(e){let t=[],n=[],r=[],a=[];e.traverse(e=>{if(!(e instanceof _))return;if(!(e.material instanceof c))throw Error(`Only solid Indigo parts can be batched`);let i=e.material,o=e.geometry,s=i.color;e.updateWorldMatrix(!0,!1),o.applyMatrix4(e.matrixWorld);let l=o.getAttribute(`position`),u=o.getAttribute(`normal`);for(let e=0;e<(o.index?.count??l.count);e++){let c=o.index?.getX(e)??e;t.push(l.getX(c),l.getY(c),l.getZ(c)),n.push(u.getX(c),u.getY(c),u.getZ(c)),r.push(s.r,s.g,s.b),a.push(i.roughness,i.metalness)}o.dispose()});let o=new x;o.setAttribute(`position`,new i(t,3)),o.setAttribute(`normal`,new i(n,3)),o.setAttribute(`color`,new i(r,3)),o.setAttribute(`uv`,new i(a,2));let s=new _(o,q);return s.castShadow=!0,s.receiveShadow=!0,s}function Y(e,t,n,r,i,a){let o=new _(t,n);return o.position.set(r,i,a),o.castShadow=!n.transparent,o.receiveShadow=!0,e.add(o),o}function X(e,t,n,r,i,a=0,o=0,s=0,c=Math.min(.09,n*.22,t*.22,r*.22)){return Y(e,new w(t,n,r,c>.13?3:1,c),i,a,o,s)}function Z(e,t,n,r,i=0,a=0,o=0){return Y(e,new u(t,t,n,t>.28?32:16),r,i,a,o)}function Q(e,t,n,r,i,a,o){return Y(e,new S(t,n,8,36),r,i,a,o)}function _e(e){let n=new g;n.moveTo(-.92,0),n.lineTo(-.92,.38),n.quadraticCurveTo(-.92,.94,-.39,.94),n.lineTo(.38,.94),n.quadraticCurveTo(.92,.94,.92,.38),n.lineTo(.92,-.04),n.lineTo(.66,-.04),n.lineTo(.66,.34),n.quadraticCurveTo(.66,.69,.34,.69),n.lineTo(-.34,.69),n.quadraticCurveTo(-.66,.69,-.66,.36),n.lineTo(-.66,0),Y(e,new t(n,{depth:.26,bevelSegments:3,bevelSize:.052,bevelThickness:.052,curveSegments:8}),V,.1,2.606,-.16).rotation.y=-.37;let r=X(e,.57,.35,.55,B,-.65,2.515,-.31);r.rotation.y=-.37,Z(e,.184,.13,U,-.914,2.551,-.31).rotation.z=Math.PI/2;for(let[t,n,r,i]of[[.56,.226,.32,V],[.739,.151,.078,U],[.79,.106,.059,H]])Z(e,n,r,i,.84,2.721,t).rotation.x=Math.PI/2}function ve(t,i){let o=new a,c=new a;X(o,3.72,.23,3.65,B,0,.135,0,.11),X(o,3.53,.125,3.42,U,0,.227,0,.06),X(o,3.35,.105,3.27,W,0,.281,0);for(let e of[-1.57,1.57])for(let t of[-1.55,1.55])X(o,.51,.23,.49,I,e,.226,t,.105),Z(o,.118,.043,U,e,.352,t),X(o,.13,.025,.029,B,e,.38,t).rotation.y=e*t*.32;t.add(J(o)),X(c,3.16,.41,2.7,B,.02,.47,-.02,.198),X(c,2.02,.72,2.54,z,-.51,.75,-.1,.28);let l=X(c,1.97,1.94,2.35,L,-.52,1.37,-.1,.436),d=l.geometry.getAttribute(`position`);for(let e=0;e<d.count;e++){let t=1-.145*r.smoothstep(d.getY(e),-.38,.99);d.setXYZ(e,d.getX(e)*t,d.getY(e),d.getZ(e)*t)}l.geometry.normalizeNormals(),X(c,1.32,.19,1.48,z,-.55,2.23,-.15,.093),X(c,1.34,.29,1.52,I,-.55,2.287,-.15,.14),X(c,.87,.82,1.7,I,-1.15,.96,-.04,.22);for(let e of[.79,.99,1.19])X(c,.053,.092,.66,B,-1.59,e,.12,.026);for(let e of[-1.065,-.25])Z(c,.096,.06,H,e,.81,1.115).rotation.x=Math.PI/2,X(c,.13,.029,.03,U,e,.81,1.146).rotation.z=.73;let p=new a;p.position.set(-.65,1.437,1.075),p.rotation.x=-.37,c.add(p),Z(p,.514,.195,z,0,0,-.045).rotation.x=Math.PI/2,Z(p,.482,.149,V,0,0,.033).rotation.x=Math.PI/2,Q(p,.438,.057,V,0,0,.115),Z(p,.396,.063,de,0,0,.087).rotation.x=Math.PI/2;for(let[e,t,n]of[[ue,.23,.7],[V,.93,.91],[L,1.84,1.07]])Y(p,new f(.265,.33,24,1,t,n),e,0,0,.122);for(let e=0;e<7;e++){let t=.23+e*.447;X(p,.021,.109,.008,B,.3*Math.cos(t),.3*Math.sin(t),.13).rotation.z=t-Math.PI/2}Z(p,.083,.05,ue,0,0,.166).rotation.x=Math.PI/2,Z(p,.037,.026,H,0,0,.193).rotation.x=Math.PI/2;for(let e of[-.187,.187])Z(p,.029,.018,U,e,-.18,.124).rotation.x=Math.PI/2;for(let e of[-.076,0,.076])X(p,.046,.023,.009,z,e,-.21,.121);let h=new a,g=new a;h.position.copy(p.position),h.rotation.copy(p.rotation),i.add(h),h.add(g);let _=Y(g,new ee(.053,.302,8),ue,0,.15,.166);_.castShadow=!1,g.rotation.z=-.66,_e(c);let y=[new s(-1.22,1.86,.52),new s(-1.58,1.91,.54),new s(-1.733,1.97,.16),new s(-1.62,2.08,-.64),new s(-1.24,2.08,-1.38),new s(-.96,2.01,-1.94)],b=new v(y),x=new s(0,0,1);Y(c,new n(b,36,.245,16,!1),R,0,0,0);for(let[e,t,n]of[[-1.27,.382,z],[-1.4,.33,B]])Z(c,t,.16,n,e,1.86,.52).rotation.z=Math.PI/2;let C=K.clone(),w=[];for(let e=1;e<=12;e++){let t=e/13,n=b.getPointAt(t),r=Y(i,new S(.23,.069,8,18),e%3?R:G,n.x,n.y,n.z);r.quaternion.setFromUnitVectors(x,b.getTangentAt(t).normalize()),w.push(r)}let T=new a;T.position.copy(y[5]),i.add(T),Z(T,.414,.17,I,0,0,.065).rotation.x=Math.PI/2,Z(T,.355,.11,U,0,0,-.026).rotation.x=Math.PI/2,Q(T,.288,.053,C,0,0,-.095).castShadow=!1,X(c,1.64,.57,1.95,I,.96,.676,.28,.256),X(c,1.17,.23,1.25,B,1,.594,1.32,.109),X(c,.82,.06,1.1,fe,1,.689,1.4);for(let e=0;e<5;e++)X(c,.83,.021,.039,W,1,.727,.98+e*.206);for(let e of[.5,1.5])X(c,.164,.3,1.01,L,e,.633,1.45,.077),X(c,.117,.075,.92,H,e,.773,1.41),Z(c,.128,.21,H,e,.599,1.806).rotation.z=Math.PI/2,Z(c,.075,.221,V,e,.599,1.806).rotation.z=Math.PI/2;let E=.36;for(let[e,t,n,r]of[[.7,.2,.87,U],[.656,.075,.978,H],[.656,.077,2.18,H],[.699,.147,2.266,U],[.671,.159,2.39,I],[.511,.129,2.519,I],[.299,.091,2.611,B]])Z(c,e,t,r,1,n,E);for(let[e,t,n]of[[.626,2.401,I],[.468,2.532,I],[.631,.932,U]])Q(c,e,.057,n,1,t,E).rotation.x=Math.PI/2;for(let e of[.583,1.417])X(c,.098,1.2,.105,U,e,1.57,-.105);i.add(J(c));let D=Y(i,new u(.61,.61,1.16,40,1,!0),ge,1,1.575,E);D.renderOrder=5;let O=new a;O.position.set(1,1.004,E),i.add(O);let k=new a;Z(k,.51,.053,z);for(let e=0;e<5;e++){let t=e*Math.PI*.4;X(k,.162,.042,.28,le,Math.sin(t)*.35,.04,Math.cos(t)*.35).rotation.y=t+.4}O.add(J(k));let A=re();A.visible=!1,i.add(A);let j=Array.from({length:3},()=>{let t=Q(i,.514,.016,new e({color:new m(.35,.21,1.09),transparent:!0,opacity:0,depthWrite:!1,blending:2}),1,1.058,E);return t.rotation.x=Math.PI/2,t.renderOrder=3,t.visible=!1,t}),te=[-.198,.198].map(e=>X(i,.387,.095,.244,z,1+e,.818,1.213)),M=Array.from({length:7},()=>{let e=Y(i,me,he,0,0,0);return e.userData.indigoShared=!0,e.visible=!1,e}),N=new e({color:new m(.59,.32,1),transparent:!0,opacity:0,depthWrite:!1,blending:2}),P=Q(i,.323,.023,N,1,.825,1.53);return P.rotation.x=Math.PI/2,P.visible=!1,{lamp:Z(i,.19,.076,K,1.1,2.665,.32),rig:{needle:g,rings:j,shutters:te,ribs:w,dots:M,impeller:O,collar:T,flash:P,growing:A,glow:C,active:0,motion:0,charge:0,itemAge:-1,blocked:!1,dispose:()=>{j.forEach(e=>e.material.dispose()),N.dispose(),C.dispose()}}}}function ye(e,t,n,i){n>0&&(e.motion+=n*(.7+e.active*.77));let a=e.active>0&&!e.blocked,o=e.charge;e.growing.visible=a&&e.itemAge<0&&o>.05,e.growing.position.set(1,1.22+.162*o,.4),e.growing.scale.setScalar(.534*o**.59),e.growing.rotation.y=i?0:.73+(1-o)*1.3;let s=e.itemAge<0?0:r.smoothstep(e.itemAge,.42,.68),c=e.motion,l=Math.min(1,t*22);e.needle.rotation.z=r.lerp(e.needle.rotation.z,.82-1.6*o+(e.blocked?.19:0),l),!i&&a&&(e.impeller.rotation.y-=n*(3+7*o));let u=i||!a?0:Math.sin(c*14)*.09;e.collar.scale.set(1+u,1+u,1),e.glow.emissiveIntensity=e.blocked?.25:a?.45+o*.72:.08;for(let t=0;t<e.ribs.length;t++)e.ribs[t].scale.setScalar(1+(!i&&a?.16*Math.max(0,Math.sin(c*10+t*.69)):0));e.shutters.forEach((e,t)=>e.position.x=r.lerp(e.position.x,1+(t===0?-1:1)*(.19+.29*s),l)),e.rings.forEach((t,n)=>{let r=(c*1.6+n/3)%1;t.visible=!i&&a&&e.itemAge<.76,t.position.y=1.064+r*1.03,t.scale.setScalar(.85+r*.15),t.material.opacity=t.visible?.45*Math.sin(r*Math.PI):0}),e.dots.forEach((t,n)=>{let r=(c*1.85+n/7)%1,s=.35*(1-r),l=n*2.39+c*.9;t.visible=!i&&a&&e.itemAge<0&&o>.08,t.position.set(-.96+Math.cos(l)*s,2.01+Math.sin(l)*s,-2.62+r*.56),t.scale.setScalar(.069*(.3+Math.sin(r*Math.PI)))});let d=!i&&!e.blocked&&e.itemAge>.83&&e.itemAge<1;e.flash.visible=d,e.flash.material.opacity=d?.55*(1-r.smoothstep(e.itemAge,.83,1)):0,e.flash.scale.setScalar(.67+.53*Math.max(0,e.itemAge))}var be=new Map;function $(e,t,n){let r=be.get(t);if(!r){let e=new a;n(e),r=J(e).geometry,be.set(t,r)}let i=Y(e,r,q,0,0,0);return i.userData.indigoShared=!0,i}var xe=new e({color:`#e2b4ff`,transparent:!0,opacity:.78,depthWrite:!1}),Se;function Ce(e){if(!Se){let e=new a;for(let t of[-1,1])for(let n of[-1,1])X(e,.3,.03,.075,G,t*.74,.045,n*.85),X(e,.075,.03,.3,G,t*.85,.045,n*.74);for(let t of[-1,1]){let n=X(e,.5,.03,.11,G,t*.16,.045,.06);n.rotation.y=t*.785}Se=J(e).geometry}let t=Y(e,Se,xe,0,0,0);return t.userData.indigoShared=!0,t.renderOrder=2,t.name=`Planned conveyor`,t}function we(e,t,n){let r=E(n.x,n.z),i=[],o=[],s=[];$(e,`shoes`,e=>{for(let t of[-.47,.47])for(let n of[-.47,.47])X(e,.16,.53,.17,U,t,.303,n),X(e,.21,.128,.21,B,t,.077,n)});let c=new a;c.position.y=A,t.add(c),$(c,`junction`,e=>{X(e,1.119,.135,1.119,B,0,-.077,0,.065),X(e,.974,.065,.974,W,0,-.001,0),X(e,.867,.056,.867,fe,0,.013,0);for(let t of[-1,1]){let n=X(e,.336,.026,.097,pe,t*.122,.055,.092);n.rotation.y=t*.651;let r=X(e,.265,.022,.055,G,t*.098,.055,-.125);r.rotation.y=t*.651}});for(let e=0;e<4;e++){let[t,l]=D[e],u=new a,d=e===(n.rotation??0),f=n.id<0?0:E(n.x+t*.98,n.z+l*.98)-r;u.rotation.y=-((e-(n.rotation??0)+4)%4)*Math.PI/2,c.add(u),i.push(u);let p=new a;p.rotation.x=-Math.atan2(f,1),u.add(p);let m=Math.hypot(1,f),g=$(p,`arm`,e=>{X(e,1.07,.116,.545,B,0,-.074,.73),X(e,.887,.046,.563,W,0,-.001,.715);for(let t of[-.515,.515])X(e,.146,.18,.529,I,t,-.007,.741,.053),X(e,.152,.19,.168,L,t,-.002,.911,.043),X(e,.115,.029,.164,H,t,.091,.627)});g.scale.z=m;let _=$(p,`slats`,e=>{for(let t=0;t<3;t++)X(e,.839,.029,.134,fe,0,.029,.434+t*.168),Y(e,new h(.765,.008,.015),U,0,.044,.381+t*.168)});_.scale.z=m,_.position.z=m*.083,s.push({mesh:_,span:m,out:d});let v=$(c,`guard`,e=>{X(e,.978,.19,.144,I,0,-.006,.516,.055),X(e,.556,.196,.153,z,0,-.009,.522,.05),X(e,.36,.031,.067,G,0,.082,.516);for(let t of[-.391,.391])Z(e,.105,.17,U,t,-.018,.523).rotation.x=Math.PI/2,Z(e,.059,.19,V,t,-.018,.522).rotation.x=Math.PI/2});v.rotation.y=u.rotation.y,o.push(v),u.visible=d||e===((n.rotation??0)+2)%4,v.visible=!u.visible}let l=X(c,.077,.034,.159,K,.517,.094,.703),u=!!n.joint;u&&$(c,`joint`,e=>{for(let t of[-.72,.72])X(e,.24,A+.42,.3,I,t,(.42-A)/2,0,.06),X(e,.3,.12,.36,R,t,.44,0,.05),X(e,.16,.06,.2,L,t,.52,0,.03);X(e,1.2,.1,.22,B,0,-.15,0,.04)});let d=Ce(e);return d.visible=!1,{lamp:l,belt:{lanes:i,caps:o,slats:s,n,rolling:!1,feed:0,ghost:d,joint:u}}}function Te(e,t){let n=e.n.rotation??0;e.lanes.forEach((r,i)=>{r.visible=i===n||(t?.size?t.has(i):i===(n+2)%4),e.caps[i].visible=!r.visible})}function Ee(e,t,n){if(!(n||!e.rolling||t<=0)){e.feed=(e.feed+t*6.6)%1;for(let t of e.slats)t.mesh.position.z=(t.out?e.feed:1-e.feed)*t.span*.168}}function De(e){let t=new Map,n=new Map;for(let n of e)n.kind===`belt`&&t.set(n.x+`:`+n.z,n.id);for(let r of e){if(r.kind!==`belt`&&!C(r.kind))continue;let e=r.rotation??0,[i,a]=D[e],o=C(r.kind)?j(r,`out`):{x:r.x+i*2,z:r.z+a*2},s=t.get(o.x+`:`+o.z);if(s===void 0)continue;let c=n.get(s)??new Set;c.add((e+2)%4),n.set(s,c)}return n}var Oe=class{entries=new Map;receivers=new Map;root;constructor(e){this.root=e}*objects(){for(let e of this.entries.values())yield e.mesh,e.second&&(yield e.second);yield*this.receivers.values()}set(e,t){let n=new Set,i=new Set,o=t.get(0);if(o&&e)for(let e of t.values()){if(e.kind!==`belt`)continue;let t=k(e);if(!T(t,o)||!O(e,t)||(i.add(e.id),this.receivers.has(e.id)))continue;let n=new a;n.name=`HQ Indigo receiver`;let[r,s]=D[e.rotation??0];n.position.set(e.x+r*1.32,E(t.x,t.z),e.z+s*1.32),n.rotation.y=-(e.rotation??0)*Math.PI/2,$(n,`receiver`,e=>{X(e,1.14,.152,.66,B,0,A-.025,0);for(let t of[-.492,.492])X(e,.18,.76,.71,I,t,A+.29,0),X(e,.13,.43,.11,L,t,A+.3,-.332);X(e,1.16,.205,.604,z,0,A+.729,.034),X(e,.755,.151,.517,R,0,A+.76,-.065)}),X(n,.447,.06,.212,K,0,A+.85,-.125),this.root.add(n),this.receivers.set(e.id,n)}for(let[e,t]of this.receivers)i.has(e)||(t.removeFromParent(),t.traverse(e=>{e instanceof _&&!e.userData.indigoShared&&e.geometry.dispose()}),this.receivers.delete(e));for(let i of e?.cargo??[]){let e=t.get(i.from);if(!e)continue;n.add(i.id);let a=this.entries.get(i.id);if(!a){let t=re();t.scale.setScalar(.534),this.root.add(t),a={mesh:t,kind:e.kind,progress:0,target:new s,ready:!1},this.entries.set(i.id,a)}let o=e.rotation??0,[c,l]=D[o],u=i.progress;if(C(e.kind)){let t=r.smoothstep(u,.49,.93),n=e.kind===`foundry`?0:1,i=.4+t*(e.kind===`foundry`?2.32:1.32),o=r.smoothstep(u,0,.37),s=e.x+n*l+c*i,d=e.z-n*c+l*i,f=r.lerp(1.38,1.571,o)-(1.571-A-.291)*r.smoothstep(u,.48,.94);a.target.set(s,E(e.x,e.z)+f,d),a.mesh.visible=!0}else{let[t,n]=D[i.incoming??o],r=Math.min(1,u*2),s=Math.max(0,u*2-1),d=e.x-+t*(1-r)+c*1*s,f=e.z-+n*(1-r)+l*1*s;a.target.set(d,E(e.x+(d-e.x)*.97,e.z+(f-e.z)*.97)+A+.296,f),a.mesh.visible=!0}(i.count??1)>1?(a.second||(a.second=re(),this.root.add(a.second)),a.second.visible=!0,a.mesh.scale.setScalar(.43),a.second.scale.setScalar(.43),a.target.x-=l*.27,a.target.z+=c*.27,(a.gap??=new s).set(l*.54,0,-c*.54)):(a.second&&(a.second.visible=!1),a.mesh.scale.setScalar(.534)),a.ready||(a.mesh.position.copy(a.target),a.ready=!0),a.second?.visible&&a.second.position.copy(a.mesh.position).add(a.gap),a.kind=e.kind,a.progress=u}for(let[e,t]of this.entries)n.has(e)||(t.mesh.removeFromParent(),t.second?.removeFromParent(),this.entries.delete(e))}animate(e,t,n){n||P(t);for(let t of this.entries.values())t.mesh.position.lerp(t.target,1-Math.exp(-e*28)),t.mesh.rotation.y=!n&&C(t.kind)?(1-t.progress)*.73:0,t.second?.visible&&t.second.position.copy(t.mesh.position).add(t.gap),t.mesh.rotation.z=!n&&C(t.kind)?.12*Math.sin(Math.PI*t.progress):0}};export{ve as a,Ce as c,De as i,se as l,Ee as n,we as o,ye as r,Te as s,Oe as t,ce as u};