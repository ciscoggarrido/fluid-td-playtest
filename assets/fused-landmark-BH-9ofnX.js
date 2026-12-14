import{$ as e,A as t,Dt as n,Et as r,F as i,I as a,M as o,Q as s,Vt as c,Wt as l,Z as u,dt as d,i as f,k as p,p as m,u as h,z as g}from"./three.module-Bz5WhOuD.js";import{t as _}from"./RoundedBoxGeometry-DA0SUi6k.js";import{ct as v,it as y,lt as b,ut as x}from"./lake-site-B1BBjHuv.js";import{t as S}from"./fused-level-CGoLgnNw.js";import{_ as C,a as w,f as T,g as E,h as D,m as O,o as k,p as ee,t as A,u as j}from"./pines-Bufvu_mb.js";var{cos:M,sin:N}=Math;function P(e,t,n,r,i,a,o){e.grain=`leaves`;let s=e.rand()*E,c=i<.55,l=c?8:15,u=c?2:8,d=c?[[-.52,.85,1062458],[.22,1,3371060],[.84,.57,9547056]]:[[-.82,.6,1125430],[-.34,.98,934465],[.18,1,1989695],[.54,.84,4356924],[.86,.57,0x98b32a]],f=[];for(let[c,[u,p,m]]of d.entries()){let d=[];for(let f=0;f<l;f++){let h=E*f/l,g=s+h,_=.13*M(5*g)+.071*N(3*g)+.045*N(7*g+c*.46),v=p*(1+_),y=.17*N(5*g+.87)+.13*N(2*g);d.push(e.vertex(t+i*(v*M(h)+u*.12),n+a*(u+y*p),r+.92*i*v*N(h),m,o*(1.04+1.38*_-.19*M(h))))}c?e.band(f,d):e.cap(d,e.vertex(t,n-a,r,1060658)),f=d}e.cap(f,e.vertex(t+.16*i,n+a,r,0xe8ce48,o),!0);for(let o=0;o<u;o++){let c=s+E*o/u,l=M(c),d=N(c),f=o%2==0?.35:.77,p=f<.5?.99:.62,m=[t+l*i*p*.74,n+a*f,r+d*i*p*.72],h=[t+i*(l*p*1.09+.09),n+a*(f+.18*e.rand()),r+d*i*p*1.08];O(e,m,h,[-d*i*.131,a*.056,l*i*.132],f<.5?6922297:0xc1c737)}}function F(e){for(let t of[.36,1.31,2.19,3.25,4.18,5.61]){let n=M(t),r=N(t);D(e,[[-.06,.82,0,.22],[.23*n,.32,.23*r,.19],[.48*n,.13,.45*r,.13],[.83*n,-.06,.8*r,.04]],6)}D(e,[[0,-.15,0,.48],[-.11,.36,0,.33],[-.06,.68,.03,.27],[.22,1.24,.09,.22],[.43,1.65,.01,.17],[.3,2.09,-.1,.15],[.12,2.37,0,.1],[.14,2.85,.03,.067]],10);for(let[t,[n,r,i,a]]of[[-1.54,1.93,.16,.76],[1.58,2.05,.18,.71],[.43,2.26,-.96,.84],[-.74,2.47,-.77,.8],[-.76,2.32,.84,.81],[.78,2.46,.81,.76],[-.85,2.84,.06,.91],[1.05,2.94,-.14,.81],[.17,3.31,.27,.85]].entries()){D(e,[[t<2?-.05:.3,t<2?.56:t<6?1.25:1.87,0,.145],[.37*n,r-.97,.29*i,.115],[.81*n,r-.75,.82*i,.096],[n,r-.31,i,.058]],7);let o=.51+t*.075;P(e,n,r,i,a,a*.79,o),P(e,n-a*.64,r-.09,i+a*.36,a*.59,a*.51,o*.88),P(e,n+a*.71,r-.23,i+a*.31,a*.57,a*.53,o*.94),t>4&&P(e,n+a*.23,r+a*.29,i+a*.48,a*.53,a*.37,o*1.04);for(let o=0;o<6;o++){let s=o*E/6+2.6*t,c=M(s),l=N(s),u=[n+.78*a*c,r+.06,i+.71*a*l];O(e,u,[n+1.15*a*c,r-.52*a,i+1.09*a*l],[-.11*l,.026,.11*c],t<5?1466705:5735729)}}k(e,-.43,.29,.42,.32,.34),w(e,.47,.4,.49),A(e,.58,.45,.36,!0)}function te(e){D(e,[[0,-.09,0,.21],[.02,.75,0,.12],[-.09,1.96,.02,.063],[.04,2.74,0,.034]],7);for(let t=0;t<5;t++){let n=.48+.51*t,r=.056*N(2*t),i=.7-.104*t,a=[];for(let[o,[s,c,l]]of[[.06,.22,1195064],[-.02,1,1331527],[.47,.68,3438142],[.77,.36,6852908]].entries()){let u=[];for(let a=0;a<14;a++){let o=E*(a/14+.37*t),d=a%2==0?.77:1+.22*N(3*o+.3);u.push(e.vertex(r+c*i*d*M(o),n+s+.36*c*(.89-d),c*i*d*N(o),l,(.74+t*.105)*(1-.21*M(o))))}o?e.band(a,u):e.cap(u,e.vertex(r,n,0,733233)),a=u}e.cap(a,e.vertex(r-.07,n+1.23,0,t===4?0xb7bd36:8559909),!0)}w(e,-.29,.22,.37)}function I(e,t,n,r,i,a,o,s=!1){e.grain=`stone`;let c=[[-.98,-.71],[-.81,-1],[.83,-1],[1,-.74],[1,.79],[.81,1],[-.86,.94],[-1,.77]],l=e.rand()*.28-.14,u=e.rand()*.16-.08,d=.85+.23*e.rand(),f=s?[[-.42,1.26,2179671],[.07,1.19,4734284],[.26,1,8477012],[.44,1.04,0xb4674d],[.47,.946,8211013],[.49,1,0xc2724e],[.92,.91,0xe99861],[.98,.81,0xffbe82]]:[[-.36,.94,6964548],[.21,1.06,8016720],[.66,.99,0xb77852],[.88,.98,0xe09662],[.98,.77,0xffbc7b]],p=f.map(([s,d],f)=>c.map(([c,p],m)=>{let h=d*(1+.03*N(m*2+f*.2)+.03*e.rand());return[t+i*(c*h+l*s),n+a*(s+.018*p+.014*c)+c*i*.11,r+o*(p*h+u*s)]})),m=[];for(let t=0;t<8;t++){let n=0,r=0,i=d*(.91+.16*N(t*4.1+l*18));for(let[a,o]of p.entries()){let s=e.vertex(...o[t],f[a][2],i),c=e.vertex(...o[(t+1)%8],f[a][2],i*1.04);a&&(e.face(n,s,r),e.face(r,s,c)),n=s,r=c}m.push(e.vertex(...p.at(-1)[t],0xfdbc7c,d))}e.cap(m,e.vertex(t+i*l,n+a,r+o*u,0xffcf87,d),!0),e.grain=`leaves`}function ne(e){I(e,-.21,0,-.27,.53,2.85,.64,!0),I(e,-.17,0,.47,.51,2.55,.47,!0),I(e,-.81,0,.14,.41,1.68,.62,!0),I(e,.66,0,.04,.47,2.19,.66,!0),I(e,.53,0,.68,.51,1.29,.42,!0),I(e,1.23,0,.59,.39,.73,.46,!0),I(e,-1.26,0,.4,.36,.62,.41,!0),I(e,-.37,0,1.1,.36,.73,.3,!0)}function re(e){I(e,-.12,0,-.07,.51,3.54,.47,!0),I(e,.25,0,.27,.24,3.09,.29,!0),I(e,-.37,0,.41,.27,1.45,.25,!0),I(e,.48,0,-.21,.29,1.84,.41,!0),I(e,.58,0,.47,.23,.58,.33,!0),D(e,[[-.18,3.34,.4,.05],[.05,2.82,.45,.07],[-.03,1.49,.52,.03]],4,!1)}function ie(e){I(e,-.11,0,-.1,.57,1.23,.5,!0),k(e,.41,.21,.33,.65,.41),k(e,-.33,.46,.31,.51,.29)}function ae(e){I(e,.03,0,-.04,.66,1.37,.65),I(e,-.62,0,.07,.47,.79,.42),I(e,.47,0,.32,.33,.58,.39),k(e,-.17,.54,.24,.34,.31),P(e,-.54,.21,.43,.41,.23,.94),w(e,.24,.59,.28)}function oe(e){j(e,-.59,-.21,1.17,.79,.46),j(e,-.57,.58,1.13,.55,.44),j(e,.58,-.13,.82,.72,.41),w(e,-.56,.52,.39),k(e,.49,.53,.32,.42,.35),T(e,-.25,1.13,.44,.27),P(e,.94,.28,.47,.43,.29,.86)}function se(e){j(e,-1.21,-.29,.84,.95,.47),j(e,-.37,-.17,.96,.86,.53),j(e,.59,-.14,.76,.63,.46),j(e,-.41,.69,1.04,.67,.46),I(e,-1.11,0,.47,.36,.42,.32),P(e,.82,.32,.39,.48,.27,.96),w(e,-.41,.44,.35),A(e,-.61,.62,.39,!1)}function ce(e){k(e,-.52,.17,.26,.29,.25),I(e,.09,0,0,.36,.39,.36),k(e,.57,.06,.21,.23,.19),k(e,-.15,.45,.17,.13,.16)}function L(e){P(e,-.22,.22,-.06,.44,.31,1.15),P(e,.24,.27,0,.37,.39,.97),P(e,.06,.14,.34,.28,.19,1.2)}function R(e){w(e,.05,.08,.84),A(e,.08,.21,.83,!0),A(e,.52,.05,.59,!1)}function z(e){P(e,.04,.03,-.08,.39,.14,1.24),P(e,.36,.04,-.09,.26,.13,.96),P(e,-.38,.02,-.14,.47,.13,1.03);for(let[t,n]of[[-.54,.52],[-.33,1.23],[-.16,1.98],[.03,1.51],[.17,.86],[.29,1.17],[.52,.38]]){let r=17*t,i=e=>[t+.104*N(e*4+r),.13-n*e,.13+.086*N(3.1*e)+.06*N(r)];D(e,[[...i(0),.04],[...i(.46),.026],[...i(.93),.014]],4,!1);let a=Math.ceil(n*5);for(let t=0;t<a;t++){let n=t/a,[r,o,s]=i(n),c=(1-.45*n)*.127,l=n<.22?0x9db520:n<.64?6586924:4880165;O(e,[r,o,s],[r+(t%2?.11:-.11),o-.32,s+.063],[c,.03,.04],l)}}}function B(e){D(e,[[-.26,.02,-.78,.21],[.02,.21,-.4,.19],[.18,.19,-.03,.18],[.17,-.12,.21,.17],[.07,-.55,.29,.14],[-.4,-1.29,.26,.11],[-.58,-1.65,.19,.063],[-.71,-2.61,.16,.031]],7),D(e,[[.12,-.22,.19,.13],[.25,-.61,.16,.11],[.63,-1.12,.14,.067],[.49,-1.98,.17,.031]],6),D(e,[[.11,-.35,.31,.1],[-.39,-.78,.17,.075],[-.81,-1.08,.13,.028]],5),D(e,[[-.48,-1.47,.22,.08],[-.31,-1.68,.11,.046],[-.38,-2.25,.09,.023]],5),D(e,[[-.13,.23,-.37,.18],[-.29,.15,-.05,.17],[-.52,-.13,.23,.11],[-.79,-.56,.13,.09],[-1.14,-.99,.18,.033]],7),P(e,-.2,.15,-.26,.57,.31,.84),P(e,.43,.09,-.14,.46,.22,.83),w(e,.59,-.24,.41)}var V={oak:F,cypress:te,rubble:oe,coping:se,talus:ae,scree:ce,sorrel:L,ivy:z,roots:B,skerry:ne,spire:re,reef:ie,bloom:R,chip:e=>k(e,0,0,.44,.46,.38)};function H(e){let t=new ee(e===`rubble`||e===`coping`);return V[e](t),t.finish(`Fused Shelves / `+e)}var{cos:U,sin:W,hypot:le,PI:G}=Math,ue={oak:[`tree`,.69],cypress:[`tree`,.29],rubble:[`rock`,.46],coping:[`rock`,.63],scree:[`rock`,.41],sorrel:[`bush`,.59],bloom:[`bush`,1],talus:[`rock`,.44],chip:[`bush`,.29]};function K(e,t){let n=new o,r=new Map;for(let t of e)r.has(t.shape)||r.set(t.shape,[]),r.get(t.shape).push(t);let i=Array.from(r,([e,t])=>{let r=H(e),i=new g(r.geometry,r.material,t.length);i.castShadow=i.receiveShadow=!0,i.name=r.name,i.raycast=()=>{};let a=t.map(({x:t,y:n,z:a,yaw:o,size:c},u)=>{let d=new s().makeRotationY(o).scale(new l(c,c,c)).setPosition(t,n,a);i.setMatrixAt(u,d);let f=ue[e],p=f?2*c*f[1]:0,m=f&&(p>.54||f[0]===`tree`)?{id:e+u,kind:f[0],at:[t,a],lift:0,yaw:o*180/G,scale:p}:void 0;return{matrix:d,box:r.geometry.boundingBox.clone().applyMatrix4(d),visible:!0,prop:m}});return i.computeBoundingSphere(),n.add(i),{mesh:i,instances:a}});function a(){if(!t)return;let e=[];for(let{instances:t}of i)for(let{visible:n,prop:r}of t)n&&r&&e.push(r);t(e)}a();let c=[];function u(e){let t=0,n=!1;for(let r of e){if(r.motion?.phase===`jump`)continue;let e=r.x/2,i=r.z/2;(c[t]!==e||c[t+1]!==i)&&(n=!0),c[t++]=e,c[t++]=i}if(!n&&c.length===t)return;c.length=t;let r=!1;for(let{mesh:e,instances:n}of i){let i=!1;for(let e of n){let{min:n,max:r}=e.box,a=!0;for(let e=0;e<t;e+=2){let t=c[e],i=c[e+1];if(t>n.x-.57&&t<r.x+.57&&i>n.z-.57&&i<r.z+.57){a=!1;break}}e.visible!==a&&(e.visible=a,i=!0)}if(i){e.count=0;for(let{matrix:t,visible:r}of n)r&&e.setMatrixAt(e.count++,t);e.instanceMatrix.needsUpdate=!0,r=!0}}r&&a()}return Object.assign(n,{updateDressing:u})}var de=[[`oak`,31.91,6.22,.72,-.86],[`sorrel`,32.88,6.22,.76,.68],[`coping`,35.24,4.88,1.07,-.17],[`rubble`,37.41,5.73,1.16,-.72],[`rubble`,38.02,6.88,.85,.14],[`coping`,60.52,8.12,.77,.39],[`coping`,32.42,17.16,.83,-.17],[`rubble`,30.91,17.46,.66,-.49],[`sorrel`,32.56,18.15,.93,1.2],[`scree`,35.23,19.31,.63,-.8],[`talus`,26.17,20.85,1.17,-.1],[`sorrel`,29.13,21.18,1.21,.3],[`scree`,27.91,21.5,1,-.6],[`scree`,23.97,25.07,.54,1.48],[`rubble`,25.18,34.55,.73,.14],[`sorrel`,24.44,35.08,.64,1.19],[`talus`,28.27,35.27,.56,.42],[`scree`,26.72,36.7,.72,1.1],[`sorrel`,24.55,36.58,.89,.47],[`scree`,31.9,37.94,.64,-.67],[`rubble`,30.12,37.58,.65,-.52],[`sorrel`,28.64,37.31,.57,2],[`scree`,14.42,18.37,.33,.7],[`sorrel`,22.42,17.58,.58,.84],[`sorrel`,14.18,19.61,.91,.7],[`scree`,21.44,19.64,.61,-.34],[`rubble`,49.44,24.22,.91,.29],[`sorrel`,50.64,24.14,.92,1.3],[`rubble`,52.42,31.65,.65,.21],[`scree`,54.61,31.26,.6,-.55],[`rubble`,59.74,18.35,.89,-.48],[`sorrel`,60.13,19.13,.65,-.9],[`scree`,58.68,21.22,.74,.51],[`cypress`,54.66,49.27,.69,-.9],[`cypress`,55.27,49.44,.45,.39],[`rubble`,30.32,45.26,.79,.37],[`sorrel`,28.81,45.03,.95,-.72],[`rubble`,35.18,49.36,.75,-.14],[`oak`,6.5,16.45,1.31,-.36],[`oak`,8.51,14.11,1.01,.3],[`oak`,10.5,13.53,.76,-.69],[`oak`,5.49,15.13,.74,-.09],[`oak`,10.95,17.22,.5,.85],[`cypress`,5.2,18.93,.64,.4],[`rubble`,9.2,16.99,1.05,.22],[`sorrel`,10.4,17.15,.88,2.2],[`oak`,21.79,19.58,.65,.58],[`coping`,24.32,19.75,1.04,-.06],[`rubble`,26.1,19.79,.73,.11],[`scree`,12.48,16.64,.84,-.04],[`sorrel`,13.86,17.14,.96,.88],[`talus`,13.11,17.32,.66,.01],[`cypress`,24.83,8.5,1.08,0],[`cypress`,23.57,8.48,.65,1.3],[`cypress`,24.45,6.9,.74,1],[`oak`,30.58,4.02,.65,-.11],[`coping`,32.43,3.69,1.31,-.24],[`rubble`,34.66,4.35,1,-.24],[`rubble`,37.59,5.39,1.13,-.51],[`rubble`,29.75,14.34,.98,.33],[`sorrel`,28.72,14.2,.92,-.15],[`oak`,31.52,21.11,.49,-.19],[`sorrel`,36.31,12.77,1.04,.74],[`cypress`,54.55,5.9,.89,3],[`sorrel`,54.52,7.65,.94,1.8],[`rubble`,56.78,10.84,1.08,.85],[`oak`,65.73,8.12,.89,-.96],[`oak`,67.94,9.48,1.37,.45],[`oak`,70.46,10.53,1.06,-.18],[`oak`,70.61,13.83,.83,.19],[`coping`,67,12.95,.9,.33],[`sorrel`,65.31,12.51,.81,1.67],[`oak`,64.58,7.57,.72,.08],[`oak`,68.1,16.83,.57,-.67],[`cypress`,73.51,17.15,1.04,1.9],[`cypress`,72.4,16.49,.65,-.7],[`oak`,73.77,19.15,.71,.54],[`rubble`,69.32,16.47,1.18,.47],[`sorrel`,68,17.66,1.3,.09],[`rubble`,59.72,26.43,.8,-.78],[`oak`,48.71,21.33,.55,.27],[`rubble`,48.44,32.24,.82,1.2],[`oak`,3.67,31.4,.73,.89],[`cypress`,4.54,30.87,.85,-.05],[`coping`,6.29,32.43,1.19,.59],[`cypress`,3.86,29.98,1.08,.75],[`oak`,4.07,29.13,.52,-.18],[`oak`,8.4,40.42,.56,.53],[`cypress`,10.3,41.69,.96,0],[`cypress`,11.37,42.16,.61,1.3],[`rubble`,9.53,42.39,.87,-.45],[`coping`,22.81,47.78,.99,-.67],[`rubble`,24.9,49.45,.94,-.35],[`rubble`,26.06,50.35,.64,-.34],[`sorrel`,27.2,50.02,.96,-.04],[`coping`,34.6,37.44,.93,.46],[`rubble`,46.59,40.8,1.13,.74],[`sorrel`,41.28,35.48,.57,.22],[`coping`,44.53,34.08,.68,.75],[`talus`,50.15,39.21,.89,1],[`sorrel`,51.12,38.87,.83,.88],[`cypress`,46.91,50.57,.87,1.16],[`cypress`,48.08,50.37,1.12,3],[`cypress`,47.38,51.49,.58,-1],[`rubble`,49.55,50.81,.95,-.13],[`cypress`,64.67,46.87,.85,1.26],[`cypress`,65.9,46.21,.63,-.8],[`rubble`,68.14,39.73,.82,.59],[`oak`,71.77,38.66,1.29,-.32],[`oak`,69.16,37.8,1.03,.81],[`oak`,74.32,39.76,.86,-.91],[`oak`,69.67,40.22,.55,.08],[`coping`,71.7,43.19,1.07,-.23],[`sorrel`,69.44,41.26,1.24,-.18],[`oak`,73.23,36.96,.74,.64]];function q(e,t,n){let r=W(e*12.9898+t*78.233+n*42.62)*43758.5453;return r-Math.floor(r)}function fe(e){let t=e.sculpt.voxels,n=[],r=(e,n)=>x(t,e,n),i=(t,n,r)=>e.pins.every(({kind:e,at:[i,a]})=>{let o=e===`Base`?3.58:e===`Lake`?2.42:e===`Meteor`?2.58:1.8;return le(t-i,n-a)>o+r});function a(e,n,i,a){for(let o=0;o<8;o++){let s=e+a*U(o*G/4),c=n+a*W(o*G/4);if(r(s,c)!==i||y(t,s,c).shape===`ramp`)return!1}return!0}function o(e,o,s,c,l){let u=r(o,s),d=y(t,o,s);return u<=0||d.shape===`ramp`||v(d,`cap`)!==`turf`||!i(o,s,c)||!a(o,s,u,c*(e===`oak`?.83:e===`coping`||e===`rubble`?1.34:e===`talus`||e===`scree`?1:.64))?!1:(n.push({shape:e,x:o,y:u,z:s,size:c,yaw:l}),!0)}for(let[e,t,n,r,i]of de)for(let a=0;a<34;a++){let s=a*2.4,c=.24*Math.sqrt(a),l=t+c*U(s),u=n+c*W(s);if(o(e,l,u,r,i)){if(e===`oak`||e===`rubble`||e===`coping`||e===`cypress`){let e=e=>q(t,n,e);for(let t=1;t<7;t++){let n=e(2*t)*G*1.65+.17,i=r*(.62+e(2*t+1)*.86),a=t<3?`sorrel`:t===3?`scree`:t<6?`bloom`:`chip`,s=r*(a===`sorrel`?.45:a===`scree`?.58:.16)*(.59+e(20+t));o(a,l+U(n)*i,u+W(n)*i,s,n)}}break}}for(let{kind:t,at:[n,i]}of e.pins)if(t===`Evac pylon`){let e=r(n,i);for(let t of[-1,1]){let a=n+t*2.69,s=i-.61;r(a,s)===e&&o(`rubble`,a,s,t<0?.86:.72,.13*t)&&(o(`sorrel`,a+.51*t,s+.59,.59,-t),o(`scree`,a+.83*t,s-.39,.57,.79))}}return b(t,()=>{},(e,a,s,c,l)=>{if(e[1]!==a[1]||s!==c||l.shape===`ramp`)return;let u=(e[0]+a[0])/2,d=(e[2]+a[2])/2,f=e[1],p=Math.atan2(a[2]-e[2],e[0]-a[0]),m=W(p),h=U(p),g=e=>q(u,d,e),_=.5+.25*W(.71*u+.42*d)+.25*U(.64*d-.26*u);if(!i(u,d,.76)||d<13&&u>38&&u<54)return;if(v(l,`cap`)===`turf`){if(f-s>2&&g(0)<.083+.18*_){let e=.69+.54*g(1),t=g(11)<.21?`roots`:`ivy`;r(u-m*.12,d-h*.12)===f&&n.push({shape:t,x:u-.06*m,y:f-.046,z:d-.06*h,size:e,yaw:p}),t===`roots`&&o(`sorrel`,u-.57*m,d-.57*h,.84*e,p)}g(2)<.079+.28*_&&(o(g(3)<.34?`scree`:g(3)<.57?`bloom`:`sorrel`,u-.62*m,d-.62*h,.28+.41*g(4),p),g(12)>.3&&o(`bloom`,u-.49*m+.42*h,d-.49*h-.42*m,.27+.17*g(13),p+2))}if(s<1||g(5)>.24+.63*_)return;let b=u+.26*m,x=d+.26*h;if(r(b,x)!==s||v(y(t,b,x),`cap`)!==`turf`)return;let S=(.61+.73*g(6))*(f-s<2?.61:1),C=g(7)<.49?`talus`:g(7)<.66?`scree`:`sorrel`;[-1,0,1].every(e=>{let n=b+(.51*m+e*.73*h)*S,i=x+(.51*h-e*.73*m)*S;return r(n,i)===s&&y(t,n,i).shape!==`ramp`})&&n.push({shape:C,x:b,y:s,z:x,size:S,yaw:p+.43*(g(8)-.5)});for(let e=0;e<2+4*g(14);e++){let t=(g(15+e)-.5)*(1+1.65*S),n=.31+.49*g(20+e),r=g(27+e)<.38?`bloom`:g(27+e)<.81?`sorrel`:`scree`,i=(r===`bloom`?.31:.58)*(.49+.95*g(32+e));o(r,b+h*t+m*n,x-m*t+h*n,i,p+t)}}),n}function pe(e,t){let n=K(fe(e),t);return n.name=`Fused Shelves / groves and fallen masonry`,n}var me=[[`skerry`,.8,-17.7,1.62,-.34],[`reef`,-1.7,-18.1,.92,.4],[`reef`,-3.2,-14.8,.61,.6],[`reef`,9.43,-20.2,1.48,.24],[`reef`,8.19,-19.8,.66,.09],[`spire`,83.81,-10.18,1.56,.58],[`reef`,82.94,-9.11,1.07,.25],[`reef`,85.11,-9.46,.86,-.44],[`skerry`,76.98,-19.91,.86,-.17],[`reef`,79.57,-19.2,.68,.31],[`reef`,-.84,12.9,.62,-.53],[`reef`,82.11,16.1,.81,1.27],[`reef`,.86,23.91,.8,.25],[`reef`,-.21,24.14,.45,.82],[`reef`,77.56,34.56,.9,.37],[`reef`,79.2,34.64,.51,1.15],[`spire`,6.33,48.5,1.32,-.35],[`reef`,5.71,49.06,1.2,.46],[`spire`,8.84,49.03,.7,.38],[`reef`,13.62,52.86,1.12,-.14],[`reef`,12.24,52.44,.7,-.05],[`skerry`,72.67,51.37,1.11,.4],[`reef`,71.09,52.38,.62,.43],[`spire`,68.73,53.82,.68,.56],[`reef`,62.19,52.64,.72,.49],[`reef`,40.32,55.31,.71,-.1]];function he(e){let t=[];function n(n,r,i,a,o){let s=a*(n===`skerry`?1.83:.87);for(let t=0;t<9;t++){let n=t*G/4,a=t===8?0:s;if(x(e,r+U(n)*a,i+W(n)*a)>=0)return}t.push({shape:n,x:r,y:-.17,z:i,size:a,yaw:o})}for(let[e,t,r,i,a]of me){n(e,t,r,i,a);for(let a=0;a<(e===`reef`?2:6);a++){let o=a*2.4+q(t,r,0)*G,s=(e===`skerry`?1.64:.76)+q(t,r,4+a)*1.12;n(`reef`,t+U(o)*i*s,r+W(o)*i*s,i*(.12+.41*q(t,r,15+a)),o)}}b(e,()=>{},(e,t,r,i)=>{if(r>=0||i>=0)return;let a=(e[0]+t[0])/2,o=(e[2]+t[2])/2;if(a>38&&a<54&&o<23||q(a,o,1)>.23)return;let s=Math.atan2(t[2]-e[2],e[0]-t[0]),c=.43+.99*q(a,o,2);n(`reef`,a+c*W(s),o+c*U(s),.23+.53*q(a,o,3),s+.66),n(`reef`,a+(c+.44)*W(s)+.56*U(s),o+(c+.44)*U(s)-.56*W(s),.12+.24*q(a,o,4),s-.22)});let r=K(t);return r.name=`Fused Shelves / tidal stacks`,r.scale.setScalar(2),r}var J=`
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
`,Y=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
`,X=e=>({...c.clone(f.fog),clock:e});function Z(n,i,a,o){let s=[],c=[],d=[];function f(e,t,n,r,i){let a=new m(e.map(([e,t,n])=>new l(e,t,n)));for(let e=0;e<=56;e++){let o=e/56,l=a.getPointAt(o),f=a.getTangentAt(o),p=u.clamp((t-l.y)/(t-n),0,1);for(let t=0;t<=40;t++){let n=t/40*2-1,a=.048*Math.sin(n*17+2*o)+.025*Math.cos(n*38-5*o)-.25*n**12,u=i*(.92+.15*o+.25*p**5),m=s.length/3;s.push(l.x+u*n,l.y+a*f.z,l.z-a*f.y),c.push(n,o,p,l.z-r),t&&e&&d.push(m-40-2,m-1,m,m-40-2,m,m-40-1)}}}f([[1.09,i,-5.38],[1.01,i,-3.46],[.95,i-.12,-2.88],[.82,i-.84,-2.45],[.65,i-3.6,-1.91],[.43,a-.05,-1.36]],i,a,-3.11,1.43),f([[.39,a,-2.15],[.19,a,-.12],[-.05,a,1.22],[-.12,a-.13,1.62],[-.24,a-.54,1.92],[-.41,a-2.18,2.38],[-.55,o-.23,2.98]],a,o,1.53,.93);let p=new h;p.setAttribute(`position`,new t(s,3)),p.setAttribute(`flow`,new t(c,4)),p.setIndex(d);let g=new e(p,new r({uniforms:X(n),fog:!0,side:2,vertexShader:`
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
      ${J}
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
        ${Y}
      }`}));return g.name=`Fused Shelves / falling silk`,g}function ge(t,n,c){let l=new o,f=new e(new d(10,13).rotateX(-Math.PI/2),new r({uniforms:X(t),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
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
        ${J}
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
          ${Y}
        }`}));f.position.set(-.55,c+.025,2.98),l.add(f);let p=new i(1,0),m=new g(p,new r({fog:!0,uniforms:X(t),vertexShader:`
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
        ${Y}
      }`}),136),h=new a(new Float32Array(544),4),_=e=>u.euclideanModulo(Math.sin(e*64.09+13)*12675,1);for(let e=0;e<136;e++){let t=e<54,r=e%3!=0,i=r?.018+.034*_(e):.19+.21*_(e),a=(_(e+4)-.5)*(t?2.5:2.09),o=new s().makeScale(i,i*(r?1.54:.78),i);o.setPosition((t?.43:-.55)+a,(t?n:c)+(r?-.13:.04),(t?-1.34:2.98)+_(e+15)*.58),m.setMatrixAt(e,o),h.setXYZW(e,_(e+6),.95+_(e+11)*.48,r?.31+_(e+7)*.79:0,a*.67)}return p.setAttribute(`seed`,h),m.computeBoundingSphere(),m.boundingSphere.radius+=2,l.add(m,_e(t,n,c)),l.name=`Fused Shelves / plunge pool and spray`,l}function _e(e,t,n){let i=new g(new d(1,1),new r({uniforms:X(e),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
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
      ${J}
      void main(){
        float fog=1.-smoothstep(.02,.51,length(mistUV));
        float roll=fallNoise(mistUV*4.+vec2(.21,-.64)*clock);
        gl_FragColor=vec4(.61,.87,1.,density*fog*(.55+.65*roll));
        ${Y}
      }`}),24);for(let e=0;e<i.count;e++){let r=e<10;i.setMatrixAt(e,new s().makeTranslation((r?.3:-.55)+Math.sin(e*2.4)*(r?.85:1.35),r?t:n,(r?-.77:3.5)+.39*Math.cos(e*1.4)))}return i.computeBoundingSphere(),i.boundingSphere.radius+=3,i}var Q=-.17,$=5.4,ve=21.2;function ye(e){let t=new C,r=152,a=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,o=e=>e[Math.floor(a()*e.length)],s=[0xe6c6a4,0xf4d6b4,0xe4c8aa,0xffdfb3,0xe6c8b1],c=[0xffebcb,0xffddb7,0xffe6c0,0xf7d4b7],l=[9209486,9800579,8287351,9733507],u=(e,n,r,i,a,o,s,c=.054,l=0)=>t.part(new _(i,a,o,1,c),e,n,r,s,l);function d(e,n,r,s,c){let l=(e,n,r,a,o,s,c)=>t.part(new i(1).scale(a,o,a*.85),e,n,r,s,c);for(let t=0;t<5;t++){let i=e+(t/4-.5)*c,u=s*(t===2?1:.28+.54*a()),d=Math.ceil(u/.155);for(let e=0;e<d;e++){let s=e/d,c=(.12+.06*a())*(1-.74*s);l(i+.064*Math.sin(8*s+t),n-u*s,r+.035*Math.sin(9*s)-.06*s,c,.19,o(e<2?[0xa8c13c,9611561]:[4744990,7046434,5469735]),e%2?.32:-.32)}for(let e=0;e<4;e++)l(i+.2*(a()-.5),n+.065+a()*.08,r-e*.14,.14,.17,o([0xa2b52c,0xd3db4a,9546534,0xcbbd27]),a()-.5)}}let f=e/5,m=S.west[1]+.22,h=f*.469,g=f*.352,v=m+h,y=v+.46;for(let e=0;e<=5;e++){let t=(e-2.5)*f,n=e===0||e===5,r=n?1.29:f-2*g,i=(m+1)/16;for(let c=0;c<16;c++){let d=-1+c*i,f=.99+.06*a()+(n?.22:0),p=d<2?6446185:o(d<5?l:s),m=r+.024*a()+.17*Math.max(0,1-c/10);if(c%4==e%3&&d>4)for(let e of[-1,1])u(t+e*m*.25,d+i*.5,0,m/2,i,f+e*.015,p,.032);else u(t,d+i*.5,0,m,i,f,p,.041)}if(u(t,m-.22,0,r+.13,.13,1.2,0xb18e78,.025),u(t,m-.075,0,r+.27,.18,1.36,0xffdbad,.032),n){u(t,m+h*.5,0,r,h,1.21,o(s)),u(t,v+.21,0,r+.12,.48,1.32,o(c));for(let e of[-1,1])u(t+e*.307,y+.19,0,.61,.5,1.2,o(s)),u(t+e*.327,y+.5,0,.65,.22,1.34,o(c));u(t+(e?.23:-.22),y+.68,-.16,.57,.24,.88,0xeac9aa)}}for(let e=-2;e<=2;e++){let r=e*f,i=f*.5,c=new n;c.moveTo(-i,0),c.lineTo(-i,h),c.lineTo(i,h),c.lineTo(i,0),c.absarc(0,0,h-.06,0,Math.PI,!1),c.closePath(),t.part(new p(c,{depth:.86,bevelEnabled:!1,curveSegments:12}),r,m,-.43,0xceaa95);for(let e=0;e<9;e++){let i=Math.PI*(e+.045)/9,c=Math.PI*(e+.955)/9,l=e===4,u=g-(l?.079:0),d=h+(l?.07:0),f=new n;f.moveTo(Math.cos(i)*u,Math.sin(i)*u);for(let[e,t]of[[i,d],[c,d],[c,u]])f.lineTo(Math.cos(e)*t,Math.sin(e)*t);f.closePath();let _=l?1.16:1+.038*a();t.part(new p(f,{depth:_,bevelThickness:.024,bevelSize:.022,bevelSegments:1}),r,m,-_*.5,l?0xffedca:o(s))}}for(let t=0;t<13;t++){let n=e/13,r=(t-6)*n;u(r,v+.11,0,n,.24,1.09,o(s),.027),u(r,v+.34,0,n,.23,1.27,o(c),.028)}u(0,y+.001,0,e-1.05,.04,.43,6657164,.01);for(let t of[-1,1])for(let n=-5;n<=5;n++){let r=(e-1.05)/11;u(n*r,y+.06,t*.39,r,.14,.37,o(c),.021)}for(let[e,t,n]of[[-6.58,2.85,.89],[-5.66,1.29,.51],[-1.52,2.02,1.22],[3.97,1.3,.68],[4.48,2.6,.73]])d(e,y+.12,.68,t,n);function b(e,t,n,r,i,s){let c=Math.ceil((i+1)/1.6),l=-1;for(let d=0;d<c;d++){let f=(i-l)/(c-d)*(d===c-1?1:.86+a()*.28),p=.99+.07*a()+.18*(1-d/c),m=l<1.5?4605268:o(s?[7625834,8809331,6706021,7890539]:[0xad6245,0xcb7752,0xc57253,0xdf8d58]),h=(1-d/c)**2;u(e+(a()-.5)*.17+h*Math.sign(e)*n*.27,l+f/2,t+(a()-.5)*.19,n*p,f+.109,r*p,m,Math.min(.24,n*.26),.139*(a()-.5)),l+=f}}function x(e,n,r,s){for(let c=0;c<9;c++){let l=c*2.4,u=s*(.39+a()*.27),d=s*Math.sqrt(c/9);t.part(new i(1,1).scale(u,u*.79,u*.84),e+d*Math.cos(l),n+u*.42,r+d*.66*Math.sin(l),o([4089125,8034602,8892201,5799201]))}for(let c=0;c<12;c++){let c=.12*s;t.part(new i(c),e+(a()-.5)*s,n+(.52+.24*a())*s,r+.6*a()*s,o([0xf6bd36,0xe3b627,0xe2d658,0xb1c832]))}}b(1.08,-4.65,3.42,2.86,21.02,!0),b(-.75,-4.91,1.06,2.09,21.71,!0),b(-1.43,-4.48,.85,1.74,17.599999999999998,!1),b(2.83,-4.96,1.19,2.54,21.36,!0),b(3.65,-4.82,1.17,1.85,14.5,!1),b(2.91,-3.35,1.21,1.38,16.6,!0),b(-.89,-3.53,.92,.88,14.29,!0),x(-1.43,17.599999999999998,-4.45,.48),x(2.91,16.6,-3.27,.56),d(-1.46,17.59,-3.58,4.3,.61),d(2.83,16.53,-2.59,3.1,.7),b(1.14,-5.79,2.9,1.13,21.669999999999998,!0),x(2.86,21.32,-4.45,.61),x(-.65,21.7,-4.37,.45),d(-.81,21.71,-3.78,2.23,.87),d(2.9,21.36,-3.59,1.78,.69),b(.23,-.75,2.89,4.2,5.2,!0),b(-1.32,1.15,.82,1.41,5.53,!0),b(1.26,1.06,.68,1.13,5.630000000000001,!0),d(-1.38,5.53,1.92,1.72,.52),d(1.26,5.630000000000001,1.72,.89,.43),x(1.26,5.6000000000000005,1.04,.48),x(-1.41,5.5,1.31,.33),b(-2.04,.42,.94,2,3.6,!0),b(1.82,1.36,.86,1.17,2.8,!0),x(-2.04,3.55,.74,.51),d(-2.07,3.56,1.54,1.91,.55),x(1.87,2.78,1.46,.43);for(let[e,t,n,r]of[[-2.45,1.72,.8,1.4],[-1.92,2.2,.62,.88],[-2.19,3.27,.51,.24],[1.43,2.7,.77,.61],[1.24,3.37,.38,.14],[2.48,2.27,.92,1.34],[2.2,3.2,.57,.3],[1.69,4.9,.5,.15]])b(e,t,n,n*1.1,r,!0);for(let[t,n]of[[-e/2,S.west[1]],[e/2,S.east[1]]])x(t+.34,n-.02,.67,.34),x(t-.48,n-.02,.71,.27),u(t-.08,n+.08,.73,.51,.29,.42,o(s),.052,.14);let w=t.finish(`Fused Shelves / limestone arcade and spring`);return w.material.customProgramCacheKey=()=>`fused-limestone`,w.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 stoneAt;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
stoneAt=position;`),e.fragmentShader=J+`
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
    `)},w}function be(e){let[t,n,r]=S.west,[i,a,s]=S.east,c=new o,l={value:0},u={group:c,tick:e=>{l.value=e}},d=(t+i)/2,f=(r+s)/2;c.name=`Fused Shelves / high falls`;let p=Math.atan2(r-s,i-t),m=Math.sin(p),h=Math.cos(p);for(let[o,c,l]of[[t,n,r],[i,a,s]]){if(x(e,o,l)!==c)return u;for(let t of[-.62,.62])for(let n of[-.56,.84])if(x(e,o+t*h+n*m,l-t*m+n*h)!==c)return u}for(let t=d-2.75;t<d+3;t+=.5)for(let n=f-5.75;n<f+4;n+=.5)if(x(e,t,n)>=0)return u;let g=new o;return g.position.set(d,0,f),g.rotation.y=p,c.add(g),g.add(ye(Math.hypot(i-t,s-r)),Z(l,ve,$,Q),ge(l,$,Q)),c.traverse(e=>{e.raycast=()=>{}}),u}export{pe as n,he as r,be as t};