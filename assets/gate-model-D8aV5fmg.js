//# allFunctionsCalledOnLoad
import{B as e,Fr as t,Lt as n,O as r,Qt as i,Tn as a,U as o,ar as s,ct as c,fa as l,io as u,ir as d,j as f,mr as p,no as m,or as h,pa as g,qt as _,ro as v,sn as y,ta as b,tr as x}from"./three.core-DYovrwfO.js";import{t as S}from"./surface-D8_465zG.js";var{PI:C,cos:w,sin:T}=Math,E=[0xd9bd9d,0xc8b199,0xe0c8a9,0xd2ba9d,0xcbb79c],D=9916704,O=0xffb841,ee=0xffe5a2,te=7756604,k=.43,A={span:1.88,return:1.36,rear:2.54,depth:.86,end:1.5},ne={riser:k/4,run:.46,width:2.98},j={sill:1.03,pane:.66,eave:1.73},re=[0,1].map(e=>new i(1,e).getAttribute(`position`)),M=class{vertices=[];colors=[];paint=new o;vertex(e,t,n){let r=this.paint.setHex(t);this.vertices.push(...e),this.colors.push(r.r*n,r.g*n,r.b*n)}triangle(e,t,n,r,i=1,a=i,o=i){this.vertex(e,r,i),this.vertex(t,r,a),this.vertex(n,r,o)}slab(e,t,n,r,i,a,o,s=.06,c=0,l=1){let u=r/2,d=a/2,f=Math.min(s,u*.47,d*.47,i*.37),p=l*T(e*37+t*81+n*9),m=[[-u+f*(1.6+p*.33),-d],[-u,-d+f*(1.5-p*.5)],[-u,d-f*(1.4+p*.54)],[-u+f*(1.5-p*.48),d],[u-f*(1.55+p*.55),d],[u,d-f*(1.45-p*.4)],[u,-d+f*(1.6+p*.41)],[u-f*(1.5-p*.31),-d]],h=(r,i,a=!1)=>m.map(([o,s],c)=>[e+o*(1-i/u),t+r+(a?p*f*.35*T(c*31.71):0),n+s*(1-i/d)]),g=[h(0,f*.65),h(f*.7,0),h(i-f,c,!0),h(i,f+c)],_=[.24,.44,.92,1.19];for(let r=0;r<m.length;r++){let a=(r+1)%m.length;for(let e=0;e<3;e++){let t=g[e],n=g[e+1],i=_[e],s=_[e+1];this.triangle(t[r],t[a],n[a],o,i,i,s),this.triangle(t[r],n[a],n[r],o,i,s,s)}this.triangle([e,t+i,n],g[3][r],g[3][a],o,1.03,.91,.91)}}pebble(e,t,n,r,i,a,o,s=0){let c=re[s];for(let s=0;s<c.count;s++){let l=c.getX(s),u=c.getY(s),d=c.getZ(s);this.vertex([e+r*l,t+i*u,n+a*d],o,.76+u*.46)}}moss(e,t,n,r){this.pebble(e,t,n,r,r*.5,r*.79,8953900),this.pebble(e+.69*r,t+.08*r,n-.28*r,r*.56,r*.42,r*.56,0xa5bd35),this.pebble(e-.66*r,t-.11*r,n+.35*r,r*.65,r*.45,r*.6,8557346),this.pebble(e+.24*r,t+.16*r,n+.39*r,r*.48,r*.36,r*.52,0xc0cb39)}finish(e){let t=new f;if(e){let t=this.vertices;for(let n=0;n<t.length;n+=3)[t[n],t[n+2]]=e(t[n],t[n+2])}return t.setAttribute(`position`,new n(this.vertices,3)),t.setAttribute(`color`,new n(this.colors,3)),t.computeVertexNormals(),t}};function ie(){let e=new M;e.slab(0,-.035,0,3.98,.24,3.98,E[1]);for(let t of[-1,1]){for(let n of[-1.32,0,1.32])e.slab(n,.184,t*1.72,1.317,.246,.56,E[n===0?2:0],.044);for(let n of[-.96,0,.96])e.slab(t*1.72,.184,n,.56,.246,.96,E[n===0?3:1],.04)}return e.finish()}function N(e){let t=new M,n=A.depth,r=e?A.return*C/2:A.span;t.slab(0,-.05,.018,r,.35,n-.03,E[1]);for(let e of[-1,1])t.slab(r*.25*e,.27,0,r*.5,.46,n-.08,E[e===1?4:0]),t.slab(r*.36*e,.72,0,r*.28,.4,n-.065,E[e===1?1:3],.045),t.slab(r*.25*e,1.105,0,r*.5,.3,n,E[e===1?0:2],.058);if(t.slab(0,.72,0,r*.44,.4,n-.065,E[0]),t.moss(.09,.046,.383,.245),t.moss(-.42,1.39,.31,.205),t.moss(-.59,1.39,.056,.135),t.moss(-.3,1.29,.411,.1),t.pebble(-.43,1.23,.418,.12,.21,.042,9413164),!e)return t.finish();t.slab(0,1.34,0,1.03,.36,.94,E[1],.09,.035),t.slab(0,1.68,0,.96,1.11,.86,E[0],.14,.08,1.71);let i=[[-.165,1.72,.423],[-.034,2.06,.42],[-.098,2.19,.41],[.117,2.44,.394],[.19,2.67,.362]];for(let e=0;e<i.length-1;e++){let n=i[e],r=i[e+1];t.triangle(n,[n[0]+.045,n[1],n[2]],r,5917766),t.triangle(n,r,[n[0]-.037,n[1],n[2]],0xe9c991)}return t.slab(0,2.66,0,.86,.11,.79,te,.028),t.slab(0,2.745,0,.88,.14,.81,O,.05,.054),t.slab(0,2.86,0,.69,.17,.63,E[2],.055,.048),t.slab(0,2.49,.39,.17,.31,.064,O,.026),t.moss(-.27,1.71,.38,.21),t.moss(.45,1.42,.115,.25),t.moss(-.63,1.445,-.13,.18),t.moss(.25,2.91,-.18,.115),t.finish((e,t)=>{let n=C/4+e/A.return,r=A.return-t;return[T(n)*r,-w(n)*r]})}function ae(){let e=new M,{width:t,run:n,riser:r}=ne;for(let i=0;i<3;i++){let a=(i+.5)*n,o=(3-i)*r;e.slab(0,-.043,a,t,o+.043,n+.022,E[2-i],.038);for(let t of[-1,1])e.slab(t*1.71,-.04,a,.451,o+.17,n+.024,E[3-i],.052)}return e.moss(-1.58,.02,1.31,.14),e.moss(1.34,.113,1.26,.09),e.moss(-1.46,.244,.71,.15),e.finish()}function oe(){let e=new M;e.slab(0,-.045,0,1.1,.29,1.12,E[1]),e.slab(0,.23,0,.96,.47,.98,E[0],.075),e.slab(0,.68,0,1,.2,.99,E[2],.048),e.slab(0,.86,0,.82,.13,.82,D,.025),e.slab(0,.96,0,.88,.095,.86,O,.024);for(let t of[-1,1]){for(let n of[-1,1])e.slab(.324*t,1,.324*n,.091,.765,.091,O,.015);e.slab(0,.72,t*.495,.13,.15,.058,O,.012),e.slab(t*.495,.72,0,.058,.15,.13,O,.012)}e.slab(0,1.7,0,.83,.105,.83,D,.021),e.slab(0,1.76,0,.992,.115,.992,O,.032),e.slab(0,1.84,0,.927,.31,.927,0xffe5b7,.035,.255,0);for(let t of[-1,1])e.slab(0,1.823,t*.439,.125,.11,.099,O,.019),e.slab(t*.439,1.823,0,.099,.11,.125,O,.019);e.slab(0,2.12,0,.404,.12,.404,D,.029),e.pebble(0,2.33,0,.181,.177,.181,0xe8932e,1),e.pebble(.044,2.41,.121,.054,.052,.05,ee);for(let t of[-1,1])e.moss(.35*t,.044,.48,.205),e.moss(.455*t,.24,-.15,.103);return e.finish()}function se(){let e=new M,t=j.pane*.5;for(let n=0;n<4;n++){let r=n*C/2,i=(e,n)=>[e*w(r)+t*T(r),n,t*w(r)-e*T(r)],a=i(0,(j.sill+j.eave)/2),o=[i(-t,j.sill),i(t,j.sill),i(t,j.eave),i(-t,j.eave)];for(let t=0;t<4;t++)e.triangle(o[t],o[(t+1)%4],a,0xffffff,.37,.37,2.45)}return e.finish()}function ce(){let e=new M,t=[[-.27,-.48],[-.48,-.21],[-.49,.13],[-.35,.33],[-.09,.49],[.23,.43],[.46,.22],[.48,-.15],[.3,-.46]],n=(e,n,r)=>[t[e][0]*n,r,t[e][1]*n];for(let r=0;r<t.length;r++){let i=(r+1)%t.length,a=n(r,1,.046),o=n(i,1,.046),s=n(r,.91,.078),c=n(i,.91,.078);e.triangle(n(r,1,-.032),n(i,1,-.032),o,E[3],.28,.28,.83),e.triangle(n(r,1,-.032),o,a,E[3],.28,.83,.83),e.triangle(a,o,c,E[2],.81,.87,1.24),e.triangle(a,c,s,E[2],.81,1.24,1.24),e.triangle([0,.083,0],s,c,E[2],1.12,.94,.93)}return e.finish()}function le(){let e=new M;e.pebble(-.16,.123,-.1,.325,.267,.3,E[4]),e.moss(.088,.056,.132,.285),e.moss(-.255,.064,.083,.166);for(let t=0;t<6;t++){let n=t*2.4,r=.21+.215*w(n),i=-.09+.19*T(n);e.pebble(r,.175,i,.065,.18,.069,0x9bb92c),e.pebble(r,.321+T(n)*.05,i,.084,.069,.08,t%2?0xffcd41:0xfff4c0)}return e.finish()}var P={dais:ie(),wall:N(!1),corner:N(!0),lantern:oe(),glass:se(),stair:ae(),flag:ce(),flowers:le()};function ue(){let{run:e,riser:t}=ne,r=.13,i=[[-.63,.04,.97,.23,.12],[.98,.09,.62,.23,.13],[-.68,.23,.19,.36,.11],[-1.19,.18,.44,.32,.26],[-1.28,.61,.31,.52,.19],[-1.21,1.08,.25,.44,.16],[-1.5,.91,.23,.29,.18],[-1.36,1.42,.37,.22,.16],[-.96,.83,.25,.14,.1],[1.24,.25,.37,.4,.24],[1.37,.61,.26,.48,.17],[1.27,1.01,.19,.38,.12],[1.31,1.41,.31,.35,.17],[.87,1.57,.54,.26,.24],[.21,1.59,.53,.16,.16],[.86,1.25,.25,.26,.11],[1.57,.49,.19,.23,.19],[1.72,.65,.1,.27,.19],[-.66,1.62,.65,.21,.16],[-1.27,1.57,.44,.21,.18],[-.64,1.79,.22,.105,.12],[1.69,1.59,.17,.09,.105],[-1.84,1.65,.094,.073,.098],[.34,1.88,.1,.055,.114]],a=[],o=[];for(let n=0;n<=40;n++)for(let s=0;s<=68;s++){let c=4*s/68-2,l=2.23*n/40-.26,u=0;for(let n=0;n<=3;n++)u+=t*(1-x.smoothstep(l,n*e-.08,n*e+.2));let d=-1;for(let[e,t,n,a,o]of i){let i=1-((c-e)/n)**2-((l-t)/a)**2,s=o*Math.sqrt(Math.max(0,i))+Math.min(0,i)*.21,u=Math.max(0,r-Math.abs(d-s));d=Math.max(d,s)+u*u/(4*r)}let f=a.length/3;if(a.push(c,u+Math.max(-.22,d),l),n&&s){let e=f-68-2;Math.max(a[e*3+1],a[e*3+4],a[f*3-2],a[f*3+1])>u-.06&&o.push(e,f-1,f,e,f,e+1)}}let s=new f;return s.setAttribute(`position`,new n(a,3)),s.setIndex(o),s.computeVertexNormals(),s}var F=ue(),I={lilac:`#c98bff`,mint:`#69f6d0`,warning:`#ff886e`,dark:`#202741`,pulseSeconds:.9,warningSeconds:.8,beamSeconds:2,chargeMoment:1.5,cellLockSeconds:.4,beamRiseSeconds:.3,deliverySeconds:.55,mapAcross:100};function de(e){let t=Math.max(0,Math.min(1,e.charge/e.goal)),n=e.clear?e.linked?t>=1?`ready`:e.enabled?e.attacked?`attacked`:`charging`:`off`:`link`:`goo`,r=Math.floor(t*100);return{lock:n,percent:r,label:{goo:`Flooded`,link:`No link`,ready:`Ready`,off:`Off`,charging:r+`%`,attacked:`Attacked`}[n],progress:t,lit:Math.floor(t*12+1e-8),attacked:!!e.attacked}}function fe(e){let t=[];return e.clear||t.push(`Clear the goo`),e.linked||t.push(`Link a Pylon`),!e.enabled&&e.charge<e.goal&&t.push(`Turn Gates on at HQ`),e.linked&&e.attacked&&t.push(`Protect its Pylon`),t}function pe(){return`<svg class="q-gate-dial" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="13"/><path class="q-gate-dial-core" d="M18 10l5 8-5 8-5-8z"/>`+Array.from({length:12},(e,t)=>`<rect data-segment="`+t+`" x="16.5" y="1" width="3" height="6" rx="1" transform="rotate(`+t*30+` 18 18)"/>`).join(``)+`</svg>`}function me(e,t){let n=e.querySelector(`svg`);n&&n.getAttribute(`data-lit`)!==String(t)&&(n.setAttribute(`data-lit`,String(t)),n.querySelectorAll(`[data-segment]`).forEach((e,n)=>e.classList.toggle(`on`,n<t)))}var{sin:he,cos:ge,PI:_e,abs:L}=Math,ve=new d().makeScale(0,0,0),R=new p({vertexColors:!0,roughness:.79}),ye=new h({vertexColors:!0,toneMapped:!1}),be=new p({color:3749441,roughness:.3,metalness:.08,envMapIntensity:1.9}),xe=new o(I.dark),Se=.11,Ce=.045,we=.5,Te=2,Ee=2.52,De=2.37;function Oe(){let e=new _;e.name=`Old Gate foundation`;let t=new s(P.dais,R);return t.name=`Gate dais`,t.castShadow=t.receiveShadow=!0,e.add(t),e}function ke(e,t,n){let r=[];function i(i,a,o,s=0,c=1,l=1,u=1){let d=P[i];d.boundingBox||d.computeBoundingBox();let f=d.boundingBox;i===`stair`&&(F.boundingBox||F.computeBoundingBox(),f=f.clone().union(F.boundingBox));let{min:p,max:m}=f,h=(p.x+m.x)*.5*c,g=(p.z+m.z)*.5*l,_=ge(s),v=he(s),y=e.x+a+h*_+g*v,b=e.z+o-h*v+g*_,x=t.quarryHeight(y,b);if(L(x-e.y)>Se)return;let S=(m.x-p.x)*.5*c,C=(m.z-p.z)*.5*l,w=S*L(_)+C*L(v),T=S*L(v)+C*L(_),E=Math.ceil(w/we),D=Math.ceil(T/we);for(let e=-E;e<=E;e++)for(let r=-D;r<=D;r++){let i=y+e*w/E,a=b+r*T/D;if(n(i,a)||t.quarryShelf(i,a)!==`shelf`||L(t.quarryHeight(i,a)-x)>Ce)return}r.push({kind:i,x:y,y:x,z:b,yaw:s,w:c,d:l,halfX:w,halfZ:T,light:u,anchorX:e.x+a,anchorZ:e.z+o})}let a=A.return-A.rear,o=(A.end-a)*.5;for(let e of[-1,1]){i(`wall`,e*A.span*.5,-A.rear,0,1,1,e===1?1:.94),i(`corner`,e*A.span,a,e===1?0:_e/2);let t=e*(A.span+A.return);for(let n=0;n<2;n++)i(`wall`,t,a+(n+.5)*o,-e*_e/2,o/A.span,1,n?.92:1);i(`lantern`,e*Ee,De),i(`flowers`,e*3.23,1.82,e*1.06),i(`flowers`,e*2.55,-1.34,e*.47,.82,.82),i(`flowers`,e*2.71,.18,e*1.91,.68,.68),i(`flowers`,e*3.3,2.64,-e*.38,.75,.75)}i(`stair`,0,Te);for(let[t,[n,a,o,s,c]]of[[-2.39,3.31,.67,.51,-.18],[-1.78,3.94,1.04,.82,.33],[-.585,4,1.1,.92,-.04],[.65,4,1.24,.91,.06],[1.85,3.88,1,.72,-.25],[2.5,3.27,.68,.51,.15],[-1.23,4.66,.75,.56,-.21],[-.1,4.95,1.28,.83,.09],[1.04,4.66,.68,.59,.26],[1.65,4.5,.41,.32,-.2],[.64,5.33,.45,.33,-.31],[-.09,5.69,.66,.46,.15],[-2.98,3.12,.36,.31,.16],[3.05,3.13,.36,.29,-.32]].entries()){let l=r.length;i(`flag`,n,a,c,o,s,.95+.105*he(e.x+e.z+t*1.9)),l===r.length&&L(n)<1&&a===4&&i(`flag`,n,3.66,c,o,.46)}return r}function Ae(e){let{anchorX:t,y:n,anchorZ:r,yaw:i,w:a,d:o}=e;return new d().makeRotationY(i).scale(new v(a,1,o)).setPosition(t,n,r)}function je(e,t,n){let r=new _;r.name=`Gate altars`;let i=e.flatMap((e,r)=>ke(e,t,n).map(e=>({...e,site:r,matrix:Ae(e),shown:!0}))),a=e.map(()=>!1),s=e.map(()=>xe.clone());function c(e,t,n,i){let a=new y(t,n,i);return a.name=e,a.castShadow=a.receiveShadow=n===R,a.raycast=()=>{},r.add(a),a}let l=e=>i.filter(t=>t.kind===e).length,u=c(`Gate lantern glass`,P.glass,ye,l(`lantern`)),d=c(`Gate stair goo`,F,be,l(`stair`)),f=[...new Set(i.map(e=>e.kind))].map(e=>{let t=i.filter(t=>t.kind===e),n=c(`Gate `+e,P[e],R,t.length);return t.forEach((t,r)=>{n.setMatrixAt(r,t.matrix),n.setColorAt(r,new o().setScalar(t.light)),e===`lantern`&&(u.setMatrixAt(r,t.matrix),u.setColorAt(r,s[t.site])),e===`stair`&&d.setMatrixAt(r,t.matrix)}),n.computeBoundingSphere(),{kind:e,mesh:n,seats:t}}),p=f.find(e=>e.kind===`lantern`)?.seats??[],m=f.find(e=>e.kind===`stair`)?.seats??[];u.visible=p.length>0,u.computeBoundingSphere(),d.visible=!1,d.computeBoundingSphere();function h(){d.visible=!1,m.forEach((e,t)=>{let n=e.shown&&a[e.site];d.setMatrixAt(t,n?e.matrix:ve),n&&(d.visible=!0)}),d.instanceMatrix.needsUpdate=!0}function g(e,t,n){n!==a[e]&&(a[e]=n,h()),s[e].equals(t)||(s[e].copy(t),p.forEach((n,r)=>{n.site===e&&u.setColorAt(r,t)}),u.instanceColor&&(u.instanceColor.needsUpdate=!0))}let v=[],b=e=>{if(e.length*2!==v.length)return!1;for(let t=0;t<e.length;t++)if(v[2*t]!==e[t].x||v[2*t+1]!==e[t].z)return!1;return!0},x=e=>{let t=e.halfX+S,n=e.halfZ+S;for(let r=0;r<v.length;r+=2)if(L(v[r]-e.x)<t&&L(v[r+1]-e.z)<n)return!0;return!1};function C(e){if(!b(e)){v=e.flatMap(e=>[e.x,e.z]);for(let{kind:e,mesh:t,seats:n}of f)n.forEach((n,r)=>{let i=!x(n);if(i===n.shown)return;let a=i?n.matrix:ve;n.shown=i,t.setMatrixAt(r,a),t.instanceMatrix.needsUpdate=!0,e===`lantern`&&(u.setMatrixAt(r,a),u.instanceMatrix.needsUpdate=!0),e===`stair`&&h()})}}return{group:r,occupy:C,update:g}}var Me={x:-1.55,y:.51,z:1.87},z={y:2.13,z:.31,rake:-.27,bore:1.105},B={y:3.78,z:z.z+1.64*Math.sin(z.rake)},{PI:V,cos:Ne,sin:Pe}=Math,H=`#fff0ce`,U=`#fff7df`,W=`#efb54e`,G=`#a65524`,Fe=`#203751`,K=`#1a2336`,Ie=`#d5bfa5`;function q(...e){let t=[];for(let[n,r,i,a,o=0,s=0]of e){let e=r/2,c=i/2;for(let[r,i]of[[-e+a,-c],[-e,-c+a],[-e,c-a],[-e+a,c],[e-a,c],[e,c-a],[e,-c+a],[e-a,-c]])t.push(o+r,n,s+i)}let r=[],i=(e.length-1)*8;for(let e=1;e<7;e++)r.push(0,e+1,e,i,i+e,i+e+1);for(let e=0;e<i;e+=8)for(let t=0;t<8;t++){let n=e+t,i=e+(t+1)%8;r.push(n,i,i+8,n,i+8,n+8)}let a=new f;return a.setAttribute(`position`,new n(t,3)),a.setIndex(r),a}function J(){let e=[],t=[];function r(n,r,i=0,a=0,s=0,c=1){let l=n.getAttribute(`position`),u=new o(r).multiplyScalar(c);for(let r=0;r<(n.index?.count??l.count);r++){let o=n.index?.getX(r)??r;e.push(l.getX(o)+i,l.getY(o)+a,l.getZ(o)+s),t.push(u.r,u.g,u.b)}}function i(){let r=new f;return r.setAttribute(`position`,new n(e,3)),r.setAttribute(`color`,new n(t,3)),r.computeVertexNormals(),r}return{add:r,finish:i}}function Le(){let e=J(),t=J();e.add(q([.01,3.87,3.87,.32],[.09,4,4,.32],[.35,4,4,.32],[.43,3.88,3.88,.3]),Fe),e.add(q([.11,3.995,3.995,.3],[.16,3.995,3.995,.3]),K),e.add(q([.345,3.997,3.997,.31],[.385,3.968,3.968,.32]),W),e.add(q([.43,1.32,1.26,.24],[.55,1.3,1.3,.22],[.68,1,.91,.14]),H,0,0,1.15);let n=(e,t)=>new c(e*.9,e,t,4).rotateX(V/2);e.add(n(.355,.14),G,0,.51,1.92),e.add(n(.3,.09),W,0,.51,1.949),t.add(n(.171,.036),`#ffffff`,0,.51,1.982);for(let n of[-1,1]){for(let t of[-1.73,1.73])e.add(q([.31,.45,.45,.14],[.47,.45,.45,.14],[.56,.31,.31,.1]),G,n*1.73,0,t),e.add(q([.47,.37,.37,.11],[.55,.32,.32,.09],[.59,.235,.235,.07]),W,n*1.73,0,t);e.add(new r(1.1,.053,.08),W,n*.89,.455,1.81),e.add(new r(.38,.055,.08).rotateY(n*.63),W,n*1.56,.455,1.71);let i=n*1.57;e.add(q([.42,.84,1.44,.19],[.55,.84,1.44,.19],[.61,.76,1.35,.14]),Ie,i,0,.2),e.add(q([.55,.78,1.34,.14],[1.33,.689,1.18,.13],[1.62,.48,.88,.1,.08*n,-.06],[1.95,.62,.96,.16,.075*n,-.07],[2.17,.6,.92,.14,.075*n,-.07],[2.27,.48,.72,.12,.075*n,-.07]),H,i,0,.2),e.add(q([.55,.119,1.32,.026],[1.33,.119,1.17,.026,n*.05],[1.62,.119,.91,.026,n*.235,-.056],[2.1,.119,1.03,.026,n*.18,-.07]),W,i-n*.356,0,.2);for(let r of[-1,1]){let a=q([.7,.29,.08,.031],[1.26,.27,.08,.031,n*.011,-r*.06],[1.37,.175,.08,.03,n*.04,-r*.08]);e.add(a,K,i+n*.054,0,.2+r*.65),t.add(q([.77,.142,.036,.015],[1.25,.14,.036,.015,n*.01,-r*.05]),`#ffffff`,i+n*.054,0,.2+r*.695)}let a=i+n*.12;e.add(new c(.19,.215,.11,12),G,a,2.31,.13),e.add(new c(.195,.19,.067,12),W,a,2.398,.13),e.add(new c(.176,.195,.046,12),U,a,2.45,.13),t.add(new c(.139,.151,.23,12),`#bcdbec`,a,2.581,.13),t.add(new g(.14,12,5,0,2*V,0,V/2).scale(1,.68,1),`#ffffff`,a,2.693,.13),t.add(new r(.032,.15,.024),`#ffffff`,a-.046,2.595,.268,3.4)}let{x:i,y:a,z:o}=Me;return e.add(new c(.205,.2,.22,12).rotateX(V/2),K,i,a,o-.159),e.add(new c(.176,.185,.097,12).rotateX(V/2),W,i,a,o-.025),t.add(new g(.135,12,8).scale(1,1,.88),`#ffffff`,i,a,o),{shell:e.finish(),lights:t.finish()}}function Re(){let e=J(),t=J(),n=e=>new a(e.map(([e,t])=>new m(e,t)),48).rotateX(V/2);e.add(n([[1.1,-.134],[1.185,-.245],[1.482,-.245],[1.56,-.142],[1.56,.142],[1.482,.245],[1.185,.245],[1.1,.134],[1.1,-.134]]),H);for(let t of[-1,1])e.add(n([[1.401,-.018],[1.38,.015],[1.295,.015],[1.27,-.018]]).rotateY(t===1?0:V),W,0,0,t*.25);function i(e,t,n,r,i){let a=q([0,e,t,n],[i,e-.055,t-.055,n*.74]).rotateX(V/2),o=a.getAttribute(`position`);for(let e=0;e<o.count;e++)o.setX(e,o.getX(e)*(1+.58*o.getY(e)));return a.translate(0,0,r)}let o=1.375;for(let e of[-1,1]){let n=t=>t.rotateY(e===1?0:V);t.add(n(i(.435,.46,.053,.363,.025)),`#82a1c0`),t.add(n(i(.383,.407,.045,.387,.024)),`#ffffff`,0,0,0,1.38),t.add(n(i(.329,.353,.039,.41,.012)),`#ffffff`,0,0,0,1.76),t.add(n(new r(.166,.026,.009).translate(-.035,.115,.425)),`#ffffff`,0,0,0,4.2)}for(let t=0;t<12;t++){let n=t*2*V/12,r=q([1.095,.52,.505,.072],[1.17,.59,.562,.062],[1.62,.809,.562,.08],[1.692,.777,.515,.076]);e.add(r.rotateZ(-n),t%3==0?U:H);for(let r of[-1,1]){let a=e=>e.rotateY(r===1?0:V).translate(0,o,0).rotateZ(-n);e.add(a(i(.7,.652,.076,.254,.063)),H),e.add(a(i(.594,.57,.071,.313,.037)),t%3==0?W:Ie),e.add(a(i(.47,.485,.067,.345,.017)),G)}}let s=q([1.643,.263,.42,.04],[1.778,.205,.29,.032]);return e.add(s,W),{shell:e.finish(),glass:t.finish(),centre:o}}var ze=Le(),Y=Re(),Be=new p({vertexColors:!0,roughness:.36,metalness:.13}),Ve=new h({vertexColors:!0,toneMapped:!1});function He(){let e=new _,t=new _;e.name=`Evacuation Gate`,t.position.set(0,z.y,z.z),t.rotation.x=z.rake;let n=new s(ze.shell,Be),r=new s(Y.shell,Be);for(let e of[n,r])e.castShadow=e.receiveShadow=!0;let i=new s(ze.lights,Ve.clone()),a=new d,o=new y(Y.glass,Ve,12);o.name=`Gate charge cells`;for(let e=0;e<12;e++){let t=e*2*V/12;a.makeRotationZ(-t).setPosition(Y.centre*Pe(t),Y.centre*Ne(t),0),o.setMatrixAt(e,a)}return t.add(r,o),e.add(n,i,t),{machine:e,ring:t,lamps:i.material,cells:o}}function Ue(){let t=new b({uniforms:{uTime:{value:0},uCharge:{value:0},uReady:{value:0},uWave:{value:0},uFlash:{value:0},uTint:{value:new o(I.lilac)},uFlood:{value:0},uOff:{value:0}},side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
      varying vec2 vUV;
      void main(){
        vUV=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 vUV;
      uniform float uTime,uCharge,uReady,uWave,uFlash,uFlood,uOff;
      uniform vec3 uTint;
      void main(){
        vec2 p=vUV*2.-1.;
        float r=length(p);
        float a=atan(p.y,p.x+.00001);
        // Two broad, tapered streams converge around a dark eye. The lip
        // moves out of phase with the tips, breaking up a rigid disc spin.
        float turn=a+.88*uTime+4.2*r+.21*sin(3.*a+5.*r+1.13*uTime)+.065*sin(7.*a+18.*r-.96*uTime);
        float curl=.5+.5*cos(2.*turn);
        float fold=.5+.5*cos(4.*turn+6.*r-.72*uTime);
        float width=smoothstep(.06,.41,r)*(1.-smoothstep(.72,1.02,r));
        float stream=width*(.38*curl*curl+.48*smoothstep(.84,1.,curl)*fold);
        float crest=width*smoothstep(.974,1.,curl)*(.30+.44*fold);
        float thread=.5+.5*cos(8.*turn+10.*r+2.4*fold+.55*uTime);
        float filaments=width*curl*smoothstep(.93,1.,thread);
        float lip=smoothstep(.78,.98,r);
        float wake=(1.-smoothstep(.018,.136,abs(r-uWave)))*uWave;
        float charge=mix(uCharge,1.,uReady);
        vec3 ink=mix(vec3(.049,.007,.147),vec3(.001,.070,.064),uReady);
        vec3 rim=mix(vec3(.58,.108,.93),vec3(.003,.75,.435),uReady);
        vec3 color=ink*(.55+.60*r)+rim*(.10+.23*curl)*width;
        color=mix(color,uTint,stream+.66*lip+.35*wake);
        color+=rim*filaments*.57+vec3(crest+.35*smoothstep(.945,1.,r)+.38*uFlash);
        // A delivery ripples inward over the exposed deck. The Ready seal
        // is solid jade even when viewed over bright grass or the sea.
        float veil=.26+.52*charge+charge*(stream+.28*lip)+.38*wake;
        float alpha=mix(min(.94,veil),1.,uReady);
        color=mix(color,vec3(.078,.041,.008)+uTint*(.13+.8*stream+.4*lip),uOff);
        // A narrow coral eddy in a dark pool while the steps are flooded.
        float coal=(1.-smoothstep(.01,.16,r))+.7*crest+.18*stream;
        color=mix(color,vec3(.018,.012,.032)+vec3(1.,.095,.04)*coal,uFlood);
        alpha=mix(alpha,.98,uFlood);
        gl_FragColor=vec4(color,alpha);
        #include <colorspace_fragment>
      }`}),n=new s(new e(z.bore,48),t);return n.name=`Gate aperture`,n.renderOrder=2,n.visible=!1,n}var We={height:36,core:.7,coreAlpha:.6,ribbon:.16,ribbonAlpha:.38,radius:.62,minPx:2,near:[8,24],far:[240,340],endOn:[.86,.97],motes:18,guide:.5},Ge={height:9,core:.9,coreAlpha:.16,ribbon:0,ribbonAlpha:0,radius:0,minPx:1.5,near:[6,18],far:[200,300],endOn:[.86,.97],motes:6,guide:0},X={minimum:.06,charging:.62,flooded:.3,beadSpeed:1.1,waveSeconds:.9},Ke={link:`#eee7ff`,charging:`#c377ff`,attacked:`#c377ff`,ready:`#36ffcb`,off:`#ffcb32`,goo:`#ff6248`},qe=32,Je=96,Ye=64,Xe=192,Ze=1344,Z={none:0,wisp:1,halos:2,helix:3};function Qe(e){let t=[],r=[];function i(e,n){for(let i=0;i<=e;i++){let a=t.length/3;t.push(i/e,-1,n,i/e,1,n),i<e&&r.push(a,a+1,a+2,a+1,a+3,a+2)}}i(qe,0),e.guide&&(i(Je,1),i(Je,2),i(Ye,3));let a=new f;return a.setAttribute(`position`,new n(t,3)),a.setIndex(r),a.boundingSphere=new l(new v(0,e.height/2,0),e.height/2+(e.guide?8:1)),a}var Q=`
  uniform vec2 uNear, uFar, uEndOn;
  uniform float uTime, uHeight, uFull, uPixels, uDetail, uPillar;
  uniform vec3 uColor;
  varying vec3 vWorld;
  // Per fragment, including halos, motes and the faint line above the fill.
  float safeFade(){
    vec3 ray=cameraPosition-vWorld;
    float d=length(ray);
    float endOn=abs(ray.y)/max(.0001,d);
    return smoothstep(uNear.x,uNear.y,d)*(1.-smoothstep(uEndOn.x,uEndOn.y,endOn));
  }
  float detailFade(){
    return uDetail*(1.-smoothstep(uFar.x,uFar.y,distance(cameraPosition,vWorld)));
  }
`,$e=`
  ${Q}
  float pixelsPerUnit(vec4 clip){ return projectionMatrix[1][1]*.5*uPixels/max(.001,clip.w); }
`,et=`
  ${$e}
  uniform float uWidth, uMinPx, uRibbon, uRadius, uMode, uWave, uGround;
  varying float vSide, vStrand, vT, vFade, vEdge;
  void main(){
    float t=position.x, side=position.y, strand=position.z;
    vT=t; vSide=side; vStrand=strand; vFade=1.;
    vec3 p=modelMatrix[3].xyz;
    vec3 across=cross(vec3(0.,1.,0.),cameraPosition-p);
    across=length(across)<.0001?vec3(1.,0.,0.):normalize(across);
    float width=uWidth, minimum=uMinPx;
    float phase=(strand-1.)*3.141593;
    float h=t*uFull;
    if(strand<.5){
      p.y+=h*length(modelMatrix[1].xyz);
    }else if(strand>2.5 || uMode==2.){
      // Both charging halos climb the tip. The last strip is a single
      // expanding wave, measured from terrain, independent of the plinth.
      bool wave=strand>2.5;
      float f=wave?uWave:fract(uTime*.55+(strand-1.)*.5);
      float r=wave?1.5+8.*f:.34+.45*f;
      p.y+=wave?uGround:uHeight-min(uHeight*.72,.22+1.65*(1.-f));
      across=vec3(sin(t*6.283185),0.,cos(t*6.283185));
      p+=r*across;
      width=wave?.28:.11; minimum=2.5;
      vFade=wave?.72*(1.-f):.68*sin(f*3.14159);
    }else if(uMode==1.){
      // Two soft veils twist into a single pale wisp just above the crown.
      p.y+=4.5*t;
      p+=across*(.64*sin(8.*t-1.8*uTime+phase*.4)*t);
      width=.12+.36*t; minimum=2.;
      vFade=.53*(1.-t)*(.85+.15*sin(uTime+phase+6.*t));
    }else{
      float spin=strand<1.5?1.:-1.;
      float a=phase+spin*(h*.58-uTime*.84)+.38;
      float r=uRadius*(1.-.4*t)*(.94+.16*sin(.9*h+phase));
      p+=vec3(cos(a)*r,h,sin(a)*r);
      width=uRibbon*(1.15+.43*sin(a+phase)); minimum=2.3;
      vFade=smoothstep(.0,1.2,h)*(1.-smoothstep(.44,.94,t))*(.84+.16*cos(2.*a));
    }
    float px=pixelsPerUnit(projectionMatrix*viewMatrix*vec4(p,1.));
    // The inner quarter is the needle. Reserve at least two actual pixels
    // for it even on the widest map. The remaining width feathers the edge.
    float body=strand<.5 && uPillar<.5?.24:.62;
    width=max(width,minimum/(body*px));
    vEdge=body;
    vWorld=p+across*side*width*.5;
    gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }
`,tt=`
  ${Q}
  varying float vSide, vStrand, vT, vFade, vEdge;
  uniform float uGuide, uAlpha, uRibbonAlpha, uMode, uDash, uBase, uFlash, uStill;
  uniform vec4 uBeads;
  uniform vec3 uWarning;
  float square(float x){return x*x;}
  float pulse(float k){return fract(sin(k*21.23)*3734.47);}
  void main(){
    float x=abs(vSide), h=vT*uFull;
    vec3 color=uColor;
    float alpha;
    if(vStrand>.5){
      float trim=1.-smoothstep(.22,1.,x);
      color=mix(color,vec3(1.),.38*trim);
      alpha=trim*vFade;
      if(vStrand<2.5){
        alpha*=detailFade();
        if(uMode==3.) alpha*=uRibbonAlpha;
      }
    }else if(uPillar>.5){
      // No hard core on a relic. Two pearly edges catch stray light.
      float veil=exp(-3.8*x*x)+.34*exp(-square((x-.62)*9.));
      float fall=smoothstep(0.,.14,vT)*(1.-smoothstep(.24,1.,vT));
      color=mix(color,vec3(1.),.44+.26*x);
      alpha=uAlpha*fall*veil;
    }else{
      float needle=1.-smoothstep(vEdge*.6,vEdge*1.36,x);
      float skirt=exp(-5.*x*x)*(1.-smoothstep(.7,1.,x));
      float profile=.73*needle+.27*skirt;
      float lit=1.-smoothstep(uHeight-.48,uHeight+.05,h);
      if(uDash>.5){
        float k=h/2.35;
        float blink=uStill>.5?1.:.6+.4*pulse(floor(k)+floor(uTime*6.));
        lit=(1.-smoothstep(.15,.22,abs(fract(k)-.5)))*blink;
      }
      float strength=mix(uGuide,1.,lit);
      float sparkle=0.;
      for(int i=0;i<4;i++){
        if(uBeads[i]>=0.)sparkle+=exp(-square((h-uBeads[i]*uHeight)/.43));
      }
      float cap=uMode==2.?exp(-square((h-uHeight)/.2)):0.;
      float light=lit*(.86+.14*cos(.72*h-3.2*uTime));
      color=mix(color,vec3(1.),min(.85,.38*light*needle+.6*sparkle+.58*cap+.25*uFlash));
      alpha=uAlpha*profile*strength+skirt*(.65*sparkle+.69*cap+.32*uFlash);
      // A bright broken edge keeps each dash distinct from the continuous
      // coral guide after downsampling against bright grass and water.
      alpha+=uDash*lit*skirt*.68;
      float warning=uBase*(1.-smoothstep(1.4,4.6,h))*(uStill>.5?1.:.72+.28*pulse(floor(uTime*9.)));
      color=mix(color,uWarning,warning);
      alpha+=.24*warning*skirt;
      alpha*=smoothstep(0.,.33,h)*(1.-smoothstep(.58,1.,vT));
    }
    alpha*=safeFade();
    if(alpha<.003) discard;
    gl_FragColor=vec4(color,min(alpha,.94));
    #include <colorspace_fragment>
  }
`;function nt(e,r,i){let a=[];for(let t=0;t<e;t++)a.push((t+.5)/e,t*2.39996,.7+.6*(t*.618%1));let o=new f;o.setAttribute(`position`,new n(a,3)),o.boundingSphere=new l(new v(0,r/2,0),r/2+2);let s=new b({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`
      ${$e}
      varying float vA;
      void main(){
        float f=fract(position.x+uTime*(uPillar>.5?.17:.22)*position.z);
        float a=position.y+.6*uTime;
        float r=(.36+.65*f)*(1.-.48*uPillar);
        float h=f*uHeight*length(modelMatrix[1].xyz);
        vWorld=modelMatrix[3].xyz+vec3(cos(a)*r,h,sin(a)*r);
        gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
        gl_PointSize=clamp(.2*position.z*pixelsPerUnit(gl_Position),2.,7.);
        vA=sin(3.14159*f)*(1.-.52*uPillar);
      }`,fragmentShader:`
      ${Q}
      varying float vA;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float alpha=vA*exp(-3.*dot(p,p))*safeFade()*detailFade();
        gl_FragColor=vec4(mix(uColor,vec3(1.),.62),alpha);
        #include <colorspace_fragment>
      }`});return new t(o,s)}var rt=class{root=new _;look;shared={uTime:{value:0},uHeight:{value:0},uFull:{value:0},uGuide:{value:0},uNear:{value:new m},uFar:{value:new m},uEndOn:{value:new m},uColor:{value:new o},uWarning:{value:new o(Ke.goo)},uAlpha:{value:0},uPixels:{value:1e3},uMinPx:{value:0},uWidth:{value:0},uRibbon:{value:0},uRibbonAlpha:{value:0},uRadius:{value:0},uPillar:{value:0},uWave:{value:1},uGround:{value:0},uMode:{value:0},uDetail:{value:1},uStill:{value:0},uBase:{value:0},uDash:{value:0},uFlash:{value:0},uBeads:{value:new u(-1,-1,-1,-1)}};core;motes;origin=new v;viewport=new m;nextBead=0;moment=1/0;start=0;attacked=!1;lock=`link`;progress=0;reduced=!1;constructor(e){this.look=e;let t=this.shared;t.uNear.value.fromArray(e.near),t.uFar.value.fromArray(e.far),t.uEndOn.value.fromArray(e.endOn),t.uPillar.value=+!e.guide,t.uFull.value=e.height,t.uWidth.value=e.core,t.uMinPx.value=e.minPx,t.uRibbon.value=e.ribbon,t.uRibbonAlpha.value=e.ribbonAlpha,t.uRadius.value=e.radius,this.core=new s(Qe(e),new b({uniforms:t,vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0})),this.core.name=e.guide?`Gate beacon`:`Relic veil`,this.motes=nt(e.motes,e.height,t),this.core.renderOrder=5,this.motes.renderOrder=6,this.core.raycast=this.motes.raycast=()=>{},this.root.add(this.core,this.motes)}set(e,t,n=e===`attacked`){this.look.guide&&e===`ready`&&this.progress<1&&t>=1&&(this.moment=0,this.start=this.shared.uHeight.value),e!==`ready`&&(this.moment=1/0),this.progress=x.clamp(t,0,1),this.lock=e,this.attacked=n,e!==`charging`&&e!==`attacked`&&this.shared.uBeads.value.set(-1,-1,-1,-1)}deliver(){(this.lock===`charging`||this.lock===`attacked`)&&(this.shared.uBeads.value.setComponent(this.nextBead,0),this.nextBead=(this.nextBead+1)%4)}update(e,t,n,r=0){let i=this.shared,a=this.look,o=!a.guide,s=this.lock===`ready`,c=this.lock!==`link`,l=this.lock===`goo`,u=this.lock===`charging`||this.lock===`attacked`,d=this.reduced||this.lock===`off`&&!this.attacked;t&&(i.uPixels.value=t.getDrawingBufferSize(this.viewport).y,i.uMinPx.value=a.minPx*t.getPixelRatio()),this.moment=this.reduced?1/0:this.moment+e,i.uTime.value=d?0:i.uTime.value+e,i.uStill.value=+!!d,i.uGuide.value=s?0:a.guide,i.uColor.value.set(o?I.lilac:Ke[this.lock]),i.uAlpha.value=a.coreAlpha*(o?s?1.7:1:s?1.16:1.34),i.uBase.value=+!!this.attacked,i.uDash.value=+!!l,i.uFlash.value=Math.max(0,1-this.moment/I.chargeMoment),i.uWave.value=Math.min(1,this.moment/X.waveSeconds);let f=Math.max(X.minimum,X.charging*this.progress),p=Math.min(1,this.moment/I.beamRiseSeconds);i.uHeight.value=o?a.height:s?x.lerp(this.start,a.height,p):c?(l?Math.max(f,X.flooded):f)*a.height:0;let m=i.uBeads.value;for(let t=0;t<4;t++){let n=m.getComponent(t);if(n<0)continue;let r=n+e*X.beadSpeed;m.setComponent(t,d||r>=1?-1:r)}let h=n?n.position.distanceTo(this.root.getWorldPosition(this.origin)):0;i.uDetail.value=1-x.smoothstep(r,I.mapAcross,1.45*I.mapAcross);let g=i.uDetail.value>0&&h<a.far[1]+a.height,_=o||!g||this.reduced?Z.none:s?Z.helix:c?u?Z.halos:Z.none:Z.wisp;i.uMode.value=_,this.motes.visible=g&&!d&&(s||u),this.core.geometry.setDrawRange(0,i.uWave.value<1?1728:_?Ze:Xe)}dispose(){this.core.geometry.dispose(),this.core.material.dispose(),this.motes.geometry.dispose(),this.motes.material.dispose()}},it=new o(I.lilac),at=new o(I.mint),$=new o(I.warning),ot=new o(I.dark),st=new o(`#ffffff`),ct=Math.PI*2,lt=new o(`#ffca42`),ut=.07;function dt(){let e=new _,{machine:t,ring:n,cells:r,lamps:i}=He(),a=Ue(),s=new rt(We),c=a.material.uniforms;n.add(a),s.root.position.set(0,B.y+k,B.z),s.shared.uGround.value=ut-s.root.position.y,t.position.y=k,e.add(Oe(),t,s.root);let l=new o,u={lock:`link`,progress:0,lit:0,delivered:0,attacked:!1},d=0,f=1/0,p=1/0,m=!0;function h(e,t){u.progress<1&&e.progress>=1&&e.lock===`ready`&&(f=0),e.progress<u.progress&&(f=p=1/0);let n=t?{...e,lock:`off`,attacked:!1}:e;n.lock!==`ready`&&(f=1/0),s.set(n.lock,n.progress,n.attacked),e.delivered>u.delivered+1e-6&&v(),(u.lock!==n.lock||u.lit!==n.lit)&&(m=!0),u=n}function g(e,t,n,o,h=0){d+=e,f+=e,p+=e;let{lock:g,lit:_,progress:v,attacked:y}=u,b=g===`ready`,x=g===`off`,S=g===`goo`,C=g===`charging`||g===`attacked`,w=b?at:S?$:x?lt:it,T=b&&!t&&f<I.cellLockSeconds,E=t?1:.64+.36*Math.cos(d*ct/I.warningSeconds);t&&(f=p=1/0);let D=t||!C?0:Math.max(0,1-p/I.deliverySeconds),O=b&&!t?Math.max(0,1-f/I.chargeMoment):0;if(m||T||S||C){for(let e=0;e<12;e++)l.copy(ot),T&&f<e/12*I.cellLockSeconds?l.copy(st):S?l.lerp($,E):e<_?l.lerp(w,x?.5:g===`link`?.38:1):e===_&&C&&l.lerp(it,t?.35:.29+.21*Math.sin(d*ct/I.pulseSeconds)),r.setColorAt(e,l);r.instanceColor.needsUpdate=!0,m=T}i.color.copy(ot).lerp(w,S?E:x?.5:C||b?1:0),y&&i.color.lerp($,E),!S&&!y&&i.color.lerp(st,.65*D+.5*O),a.visible=b||C||S||x&&v>0,c.uFlood.value=+!!S,c.uOff.value=+!!x,c.uCharge.value=x?.2*v:v,c.uTime.value=t||x?0:d,c.uReady.value=+!!b,c.uTint.value.copy(w),c.uWave.value=D,c.uFlash.value=O,s.reduced=t,s.update(e,n,o,h)}g(0,!0);function v(){p=0,s.deliver()}return{root:e,sync:h,animate:g,take:v,machine:t,ring:n,cells:r,beam:s,lamps:i,get flooded(){return u.lock===`goo`}}}export{z as a,pe as c,me as d,k as f,B as i,fe as l,Ge as n,Me as o,rt as r,je as s,dt as t,de as u};