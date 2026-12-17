import{B as e,Dt as t,Et as n,K as r,Pr as i,R as a,Y as o,Z as s,c,er as l,et as u,f as d,qt as f,tr as p,wr as m,wt as h}from"./three.core-D42tRjW_.js";import{i as g}from"./three.module-CjWtNW4X.js";import{t as _}from"./RoundedBoxGeometry-DYUnbirj.js";import{d as v,o as y,p as b,u as x}from"./voxels-llCgoCqk.js";import{R as S}from"./surface-CI7McjZm.js";import{t as C}from"./fused-level-DDcfl2bM.js";import{_ as w,a as T,f as E,g as D,h as O,m as k,o as A,p as ee,t as j,u as M}from"./pines-Claob5OV.js";var{cos:N,sin:P}=Math;function F(e,t,n,r,i,a,o){e.grain=`leaves`;let s=e.rand()*D,c=i<.55,l=c?8:15,u=c?2:8,d=c?[[-.52,.85,1062458],[.22,1,3371060],[.84,.57,9547056]]:[[-.82,.6,1125430],[-.34,.98,934465],[.18,1,1989695],[.54,.84,4356924],[.86,.57,0x98b32a]],f=[];for(let[c,[u,p,m]]of d.entries()){let d=[];for(let f=0;f<l;f++){let h=D*f/l,g=s+h,_=.13*N(5*g)+.071*P(3*g)+.045*P(7*g+c*.46),v=p*(1+_),y=.17*P(5*g+.87)+.13*P(2*g);d.push(e.vertex(t+i*(v*N(h)+u*.12),n+a*(u+y*p),r+.92*i*v*P(h),m,o*(1.04+1.38*_-.19*N(h))))}c?e.band(f,d):e.cap(d,e.vertex(t,n-a,r,1060658)),f=d}e.cap(f,e.vertex(t+.16*i,n+a,r,0xe8ce48,o),!0);for(let o=0;o<u;o++){let c=s+D*o/u,l=N(c),d=P(c),f=o%2==0?.35:.77,p=f<.5?.99:.62,m=[t+l*i*p*.74,n+a*f,r+d*i*p*.72],h=[t+i*(l*p*1.09+.09),n+a*(f+.18*e.rand()),r+d*i*p*1.08];k(e,m,h,[-d*i*.131,a*.056,l*i*.132],f<.5?6922297:0xc1c737)}}function te(e){for(let t of[.36,1.31,2.19,3.25,4.18,5.61]){let n=N(t),r=P(t);O(e,[[-.06,.82,0,.22],[.23*n,.32,.23*r,.19],[.48*n,.13,.45*r,.13],[.83*n,-.06,.8*r,.04]],6)}O(e,[[0,-.15,0,.48],[-.11,.36,0,.33],[-.06,.68,.03,.27],[.22,1.24,.09,.22],[.43,1.65,.01,.17],[.3,2.09,-.1,.15],[.12,2.37,0,.1],[.14,2.85,.03,.067]],10);for(let[t,[n,r,i,a]]of[[-1.54,1.93,.16,.76],[1.58,2.05,.18,.71],[.43,2.26,-.96,.84],[-.74,2.47,-.77,.8],[-.76,2.32,.84,.81],[.78,2.46,.81,.76],[-.85,2.84,.06,.91],[1.05,2.94,-.14,.81],[.17,3.31,.27,.85]].entries()){O(e,[[t<2?-.05:.3,t<2?.56:t<6?1.25:1.87,0,.145],[.37*n,r-.97,.29*i,.115],[.81*n,r-.75,.82*i,.096],[n,r-.31,i,.058]],7);let o=.51+t*.075;F(e,n,r,i,a,a*.79,o),F(e,n-a*.64,r-.09,i+a*.36,a*.59,a*.51,o*.88),F(e,n+a*.71,r-.23,i+a*.31,a*.57,a*.53,o*.94),t>4&&F(e,n+a*.23,r+a*.29,i+a*.48,a*.53,a*.37,o*1.04);for(let o=0;o<6;o++){let s=o*D/6+2.6*t,c=N(s),l=P(s),u=[n+.78*a*c,r+.06,i+.71*a*l];k(e,u,[n+1.15*a*c,r-.52*a,i+1.09*a*l],[-.11*l,.026,.11*c],t<5?1466705:5735729)}}A(e,-.43,.29,.42,.32,.34),T(e,.47,.4,.49),j(e,.58,.45,.36,!0)}function ne(e){O(e,[[0,-.09,0,.21],[.02,.75,0,.12],[-.09,1.96,.02,.063],[.04,2.74,0,.034]],7);for(let t=0;t<5;t++){let n=.48+.51*t,r=.056*P(2*t),i=.7-.104*t,a=[];for(let[o,[s,c,l]]of[[.06,.22,1195064],[-.02,1,1331527],[.47,.68,3438142],[.77,.36,6852908]].entries()){let u=[];for(let a=0;a<14;a++){let o=D*(a/14+.37*t),d=a%2==0?.77:1+.22*P(3*o+.3);u.push(e.vertex(r+c*i*d*N(o),n+s+.36*c*(.89-d),c*i*d*P(o),l,(.74+t*.105)*(1-.21*N(o))))}o?e.band(a,u):e.cap(u,e.vertex(r,n,0,733233)),a=u}e.cap(a,e.vertex(r-.07,n+1.23,0,t===4?0xb7bd36:8559909),!0)}T(e,-.29,.22,.37)}function I(e,t,n,r,i,a,o,s=!1){e.grain=`stone`;let c=[[-.98,-.71],[-.81,-1],[.83,-1],[1,-.74],[1,.79],[.81,1],[-.86,.94],[-1,.77]],l=e.rand()*.28-.14,u=e.rand()*.16-.08,d=.85+.23*e.rand(),f=s?[[-.42,1.26,2179671],[.07,1.19,4734284],[.26,1,8477012],[.44,1.04,0xb4674d],[.47,.946,8211013],[.49,1,0xc2724e],[.92,.91,0xe99861],[.98,.81,0xffbe82]]:[[-.36,.94,6964548],[.21,1.06,8016720],[.66,.99,0xb77852],[.88,.98,0xe09662],[.98,.77,0xffbc7b]],p=f.map(([s,d],f)=>c.map(([c,p],m)=>{let h=d*(1+.03*P(m*2+f*.2)+.03*e.rand());return[t+i*(c*h+l*s),n+a*(s+.018*p+.014*c)+c*i*.11,r+o*(p*h+u*s)]})),m=[];for(let t=0;t<8;t++){let n=0,r=0,i=d*(.91+.16*P(t*4.1+l*18));for(let[a,o]of p.entries()){let s=e.vertex(...o[t],f[a][2],i),c=e.vertex(...o[(t+1)%8],f[a][2],i*1.04);a&&(e.face(n,s,r),e.face(r,s,c)),n=s,r=c}m.push(e.vertex(...p.at(-1)[t],0xfdbc7c,d))}e.cap(m,e.vertex(t+i*l,n+a,r+o*u,0xffcf87,d),!0),e.grain=`leaves`}function re(e){I(e,-.21,0,-.27,.53,2.85,.64,!0),I(e,-.17,0,.47,.51,2.55,.47,!0),I(e,-.81,0,.14,.41,1.68,.62,!0),I(e,.66,0,.04,.47,2.19,.66,!0),I(e,.53,0,.68,.51,1.29,.42,!0),I(e,1.23,0,.59,.39,.73,.46,!0),I(e,-1.26,0,.4,.36,.62,.41,!0),I(e,-.37,0,1.1,.36,.73,.3,!0)}function ie(e){I(e,-.12,0,-.07,.51,3.54,.47,!0),I(e,.25,0,.27,.24,3.09,.29,!0),I(e,-.37,0,.41,.27,1.45,.25,!0),I(e,.48,0,-.21,.29,1.84,.41,!0),I(e,.58,0,.47,.23,.58,.33,!0),O(e,[[-.18,3.34,.4,.05],[.05,2.82,.45,.07],[-.03,1.49,.52,.03]],4,!1)}function ae(e){I(e,-.11,0,-.1,.57,1.23,.5,!0),A(e,.41,.21,.33,.65,.41),A(e,-.33,.46,.31,.51,.29)}function oe(e){I(e,.03,0,-.04,.66,1.37,.65),I(e,-.62,0,.07,.47,.79,.42),I(e,.47,0,.32,.33,.58,.39),A(e,-.17,.54,.24,.34,.31),F(e,-.54,.21,.43,.41,.23,.94),T(e,.24,.59,.28)}function se(e){M(e,-.59,-.21,1.17,.79,.46),M(e,-.57,.58,1.13,.55,.44),M(e,.58,-.13,.82,.72,.41),T(e,-.56,.52,.39),A(e,.49,.53,.32,.42,.35),E(e,-.25,1.13,.44,.27),F(e,.94,.28,.47,.43,.29,.86)}function ce(e){M(e,-1.21,-.29,.84,.95,.47),M(e,-.37,-.17,.96,.86,.53),M(e,.59,-.14,.76,.63,.46),M(e,-.41,.69,1.04,.67,.46),I(e,-1.11,0,.47,.36,.42,.32),F(e,.82,.32,.39,.48,.27,.96),T(e,-.41,.44,.35),j(e,-.61,.62,.39,!1)}function le(e){A(e,-.52,.17,.26,.29,.25),I(e,.09,0,0,.36,.39,.36),A(e,.57,.06,.21,.23,.19),A(e,-.15,.45,.17,.13,.16)}function ue(e){F(e,-.22,.22,-.06,.44,.31,1.15),F(e,.24,.27,0,.37,.39,.97),F(e,.06,.14,.34,.28,.19,1.2)}function L(e){T(e,.05,.08,.84),j(e,.08,.21,.83,!0),j(e,.52,.05,.59,!1)}function R(e){F(e,.04,.03,-.08,.39,.14,1.24),F(e,.36,.04,-.09,.26,.13,.96),F(e,-.38,.02,-.14,.47,.13,1.03);for(let[t,n]of[[-.54,.52],[-.33,1.23],[-.16,1.98],[.03,1.51],[.17,.86],[.29,1.17],[.52,.38]]){let r=17*t,i=e=>[t+.104*P(e*4+r),.13-n*e,.13+.086*P(3.1*e)+.06*P(r)];O(e,[[...i(0),.04],[...i(.46),.026],[...i(.93),.014]],4,!1);let a=Math.ceil(n*5);for(let t=0;t<a;t++){let n=t/a,[r,o,s]=i(n),c=(1-.45*n)*.127,l=n<.22?0x9db520:n<.64?6586924:4880165;k(e,[r,o,s],[r+(t%2?.11:-.11),o-.32,s+.063],[c,.03,.04],l)}}}function z(e){O(e,[[-.26,.02,-.78,.21],[.02,.21,-.4,.19],[.18,.19,-.03,.18],[.17,-.12,.21,.17],[.07,-.55,.29,.14],[-.4,-1.29,.26,.11],[-.58,-1.65,.19,.063],[-.71,-2.61,.16,.031]],7),O(e,[[.12,-.22,.19,.13],[.25,-.61,.16,.11],[.63,-1.12,.14,.067],[.49,-1.98,.17,.031]],6),O(e,[[.11,-.35,.31,.1],[-.39,-.78,.17,.075],[-.81,-1.08,.13,.028]],5),O(e,[[-.48,-1.47,.22,.08],[-.31,-1.68,.11,.046],[-.38,-2.25,.09,.023]],5),O(e,[[-.13,.23,-.37,.18],[-.29,.15,-.05,.17],[-.52,-.13,.23,.11],[-.79,-.56,.13,.09],[-1.14,-.99,.18,.033]],7),F(e,-.2,.15,-.26,.57,.31,.84),F(e,.43,.09,-.14,.46,.22,.83),T(e,.59,-.24,.41)}var B={oak:te,cypress:ne,rubble:se,coping:ce,talus:oe,scree:le,sorrel:ue,ivy:R,roots:z,skerry:re,spire:ie,reef:ae,bloom:L,chip:e=>A(e,0,0,.44,.46,.38)};function V(e){let t=new ee(e===`rubble`||e===`coping`);return B[e](t),t.finish(`Fused Shelves / `+e)}var{cos:H,sin:U,hypot:W,PI:G}=Math,de={oak:[`tree`,.69],cypress:[`tree`,.29],rubble:[`rock`,.46],coping:[`rock`,.63],scree:[`rock`,.41],sorrel:[`bush`,.59],bloom:[`bush`,1],talus:[`rock`,.44],chip:[`bush`,.29]};function K(e,t){let a=new r,o=new Map;for(let t of e)o.has(t.shape)||o.set(t.shape,[]),o.get(t.shape).push(t);let s=Array.from(o,([e,t])=>{let r=V(e),o=new u(r.geometry,r.material,t.length);o.castShadow=o.receiveShadow=!0,o.name=r.name,o.raycast=()=>{};let s=t.map(({x:t,y:a,z:s,yaw:c,size:l},u)=>{let d=new n().makeRotationY(c).scale(new i(l,l,l)).setPosition(t,a,s);o.setMatrixAt(u,d);let f=de[e],p=f?2*l*f[1]:0,m=f&&(p>.54||f[0]===`tree`)?{id:e+u,kind:f[0],at:[t,s],lift:0,yaw:c*180/G,scale:p}:void 0;return{matrix:d,box:r.geometry.boundingBox.clone().applyMatrix4(d),visible:!0,prop:m}});return o.computeBoundingSphere(),a.add(o),{mesh:o,instances:s}});function c(){if(!t)return;let e=[];for(let{instances:t}of s)for(let{visible:n,prop:r}of t)n&&r&&e.push(r);t(e)}c();let l=[];function d(e){let t=0,n=!1;for(let r of e){if(r.motion?.phase===`jump`)continue;let e=r.x/2,i=r.z/2;(l[t]!==e||l[t+1]!==i)&&(n=!0),l[t++]=e,l[t++]=i}if(!n&&l.length===t)return;l.length=t;let r=!1;for(let{mesh:e,instances:n}of s){let i=!1;for(let e of n){let{min:n,max:r}=e.box,a=!0;for(let e=0;e<t;e+=2){let t=l[e],i=l[e+1];if(t>n.x-.57&&t<r.x+.57&&i>n.z-.57&&i<r.z+.57){a=!1;break}}e.visible!==a&&(e.visible=a,i=!0)}if(i){e.count=0;for(let{matrix:t,visible:r}of n)r&&e.setMatrixAt(e.count++,t);e.instanceMatrix.needsUpdate=!0,r=!0}}r&&c()}return Object.assign(a,{updateDressing:d})}var fe=[[`oak`,31.91,6.22,.72,-.86],[`sorrel`,32.88,6.22,.76,.68],[`coping`,35.24,4.88,1.07,-.17],[`rubble`,37.41,5.73,1.16,-.72],[`rubble`,38.02,6.88,.85,.14],[`coping`,60.52,8.12,.77,.39],[`coping`,32.42,17.16,.83,-.17],[`rubble`,30.91,17.46,.66,-.49],[`sorrel`,32.56,18.15,.93,1.2],[`scree`,35.23,19.31,.63,-.8],[`talus`,26.17,20.85,1.17,-.1],[`sorrel`,29.13,21.18,1.21,.3],[`scree`,27.91,21.5,1,-.6],[`scree`,23.97,25.07,.54,1.48],[`rubble`,25.18,34.55,.73,.14],[`sorrel`,24.44,35.08,.64,1.19],[`talus`,28.27,35.27,.56,.42],[`scree`,26.72,36.7,.72,1.1],[`sorrel`,24.55,36.58,.89,.47],[`scree`,31.9,37.94,.64,-.67],[`rubble`,30.12,37.58,.65,-.52],[`sorrel`,28.64,37.31,.57,2],[`scree`,14.42,18.37,.33,.7],[`sorrel`,22.42,17.58,.58,.84],[`sorrel`,14.18,19.61,.91,.7],[`scree`,21.44,19.64,.61,-.34],[`rubble`,49.44,24.22,.91,.29],[`sorrel`,50.64,24.14,.92,1.3],[`rubble`,52.42,31.65,.65,.21],[`scree`,54.61,31.26,.6,-.55],[`rubble`,59.74,18.35,.89,-.48],[`sorrel`,60.13,19.13,.65,-.9],[`scree`,58.68,21.22,.74,.51],[`cypress`,54.66,49.27,.69,-.9],[`cypress`,55.27,49.44,.45,.39],[`rubble`,30.32,45.26,.79,.37],[`sorrel`,28.81,45.03,.95,-.72],[`rubble`,35.18,49.36,.75,-.14],[`oak`,6.5,16.45,1.31,-.36],[`oak`,8.51,14.11,1.01,.3],[`oak`,10.5,13.53,.76,-.69],[`oak`,5.49,15.13,.74,-.09],[`oak`,10.95,17.22,.5,.85],[`cypress`,5.2,18.93,.64,.4],[`rubble`,9.2,16.99,1.05,.22],[`sorrel`,10.4,17.15,.88,2.2],[`oak`,21.79,19.58,.65,.58],[`coping`,24.32,19.75,1.04,-.06],[`rubble`,26.1,19.79,.73,.11],[`scree`,12.48,16.64,.84,-.04],[`sorrel`,13.86,17.14,.96,.88],[`talus`,13.11,17.32,.66,.01],[`cypress`,24.83,8.5,1.08,0],[`cypress`,23.57,8.48,.65,1.3],[`cypress`,24.45,6.9,.74,1],[`oak`,30.58,4.02,.65,-.11],[`coping`,32.43,3.69,1.31,-.24],[`rubble`,34.66,4.35,1,-.24],[`rubble`,37.59,5.39,1.13,-.51],[`rubble`,29.75,14.34,.98,.33],[`sorrel`,28.72,14.2,.92,-.15],[`oak`,31.52,21.11,.49,-.19],[`sorrel`,36.31,12.77,1.04,.74],[`cypress`,54.55,5.9,.89,3],[`sorrel`,54.52,7.65,.94,1.8],[`rubble`,56.78,10.84,1.08,.85],[`oak`,65.73,8.12,.89,-.96],[`oak`,67.94,9.48,1.37,.45],[`oak`,70.46,10.53,1.06,-.18],[`oak`,70.61,13.83,.83,.19],[`coping`,67,12.95,.9,.33],[`sorrel`,65.31,12.51,.81,1.67],[`oak`,64.58,7.57,.72,.08],[`oak`,68.1,16.83,.57,-.67],[`cypress`,73.51,17.15,1.04,1.9],[`cypress`,72.4,16.49,.65,-.7],[`oak`,73.77,19.15,.71,.54],[`rubble`,69.32,16.47,1.18,.47],[`sorrel`,68,17.66,1.3,.09],[`rubble`,59.72,26.43,.8,-.78],[`oak`,48.71,21.33,.55,.27],[`rubble`,48.44,32.24,.82,1.2],[`oak`,3.67,31.4,.73,.89],[`cypress`,4.54,30.87,.85,-.05],[`coping`,6.29,32.43,1.19,.59],[`cypress`,3.86,29.98,1.08,.75],[`oak`,4.07,29.13,.52,-.18],[`oak`,8.4,40.42,.56,.53],[`cypress`,10.3,41.69,.96,0],[`cypress`,11.37,42.16,.61,1.3],[`rubble`,9.53,42.39,.87,-.45],[`coping`,22.81,47.78,.99,-.67],[`rubble`,24.9,49.45,.94,-.35],[`rubble`,26.06,50.35,.64,-.34],[`sorrel`,27.2,50.02,.96,-.04],[`coping`,34.6,37.44,.93,.46],[`rubble`,46.59,40.8,1.13,.74],[`sorrel`,41.28,35.48,.57,.22],[`coping`,44.53,34.08,.68,.75],[`talus`,50.15,39.21,.89,1],[`sorrel`,51.12,38.87,.83,.88],[`cypress`,46.91,50.57,.87,1.16],[`cypress`,48.08,50.37,1.12,3],[`cypress`,47.38,51.49,.58,-1],[`rubble`,49.55,50.81,.95,-.13],[`cypress`,64.67,46.87,.85,1.26],[`cypress`,65.9,46.21,.63,-.8],[`rubble`,68.14,39.73,.82,.59],[`oak`,71.77,38.66,1.29,-.32],[`oak`,69.16,37.8,1.03,.81],[`oak`,74.32,39.76,.86,-.91],[`oak`,69.67,40.22,.55,.08],[`coping`,71.7,43.19,1.07,-.23],[`sorrel`,69.44,41.26,1.24,-.18],[`oak`,73.23,36.96,.74,.64]];function q(e,t,n){let r=U(e*12.9898+t*78.233+n*42.62)*43758.5453;return r-Math.floor(r)}function pe(e){let t=e.sculpt.voxels,n=[],r=(e,n)=>b(t,e,n),i=(e.crystalVeins??[]).flatMap(e=>S(e).map(e=>[e.x+.5+e.dx*.71,e.z+.5+e.dz*.71])),a=(e,t,n)=>i.every(([r,i])=>W(e-r,t-i)>=n),o=(t,n,r)=>e.pins.every(({kind:e,at:[i,a]})=>{let o=e===`Base`?3.58:e===`Lake`?2.42:e===`Meteor`?2.58:1.8;return W(t-i,n-a)>o+r});function s(e,n,i,a){for(let o=0;o<8;o++){let s=e+a*H(o*G/4),c=n+a*U(o*G/4);if(r(s,c)!==i||y(t,s,c).shape===`ramp`)return!1}return!0}function c(e,i,c,l,u){let d=r(i,c),f=y(t,i,c);return d<=0||f.shape===`ramp`||x(f,`cap`)!==`turf`||!o(i,c,l)||!a(i,c,.78+l*(e===`oak`?1.9:1.55))||!s(i,c,d,l*(e===`oak`?.83:e===`coping`||e===`rubble`?1.34:e===`talus`||e===`scree`?1:.64))?!1:(n.push({shape:e,x:i,y:d,z:c,size:l,yaw:u}),!0)}for(let[e,t,n,r,i]of fe)for(let a=0;a<34;a++){let o=a*2.4,s=.24*Math.sqrt(a),l=t+s*H(o),u=n+s*U(o);if(c(e,l,u,r,i)){if(e===`oak`||e===`rubble`||e===`coping`||e===`cypress`){let e=e=>q(t,n,e);for(let t=1;t<7;t++){let n=e(2*t)*G*1.65+.17,i=r*(.62+e(2*t+1)*.86),a=t<3?`sorrel`:t===3?`scree`:t<6?`bloom`:`chip`,o=r*(a===`sorrel`?.45:a===`scree`?.58:.16)*(.59+e(20+t));c(a,l+H(n)*i,u+U(n)*i,o,n)}}break}}return v(t,()=>{},(e,i,s,l,u)=>{if(e[1]!==i[1]||s!==l||u.shape===`ramp`)return;let d=(e[0]+i[0])/2,f=(e[2]+i[2])/2,p=e[1],m=Math.atan2(i[2]-e[2],e[0]-i[0]),h=U(m),g=H(m),_=e=>q(d,f,e),v=.5+.25*U(.71*d+.42*f)+.25*H(.64*f-.26*d);if(!o(d,f,.76)||!a(d,f,1.27)||f<13&&d>38&&d<54)return;if(x(u,`cap`)===`turf`){if(p-s>2&&_(0)<.083+.18*v){let e=.69+.54*_(1),t=_(11)<.21?`roots`:`ivy`;r(d-h*.12,f-g*.12)===p&&n.push({shape:t,x:d-.06*h,y:p-.046,z:f-.06*g,size:e,yaw:m}),t===`roots`&&c(`sorrel`,d-.57*h,f-.57*g,.84*e,m)}_(2)<.079+.28*v&&(c(_(3)<.34?`scree`:_(3)<.57?`bloom`:`sorrel`,d-.62*h,f-.62*g,.28+.41*_(4),m),_(12)>.3&&c(`bloom`,d-.49*h+.42*g,f-.49*g-.42*h,.27+.17*_(13),m+2))}if(s<1||_(5)>.24+.63*v)return;let b=d+.26*h,S=f+.26*g;if(r(b,S)!==s||x(y(t,b,S),`cap`)!==`turf`)return;let C=(.61+.73*_(6))*(p-s<2?.61:1),w=_(7)<.49?`talus`:_(7)<.66?`scree`:`sorrel`;a(b,S,.96+C*1.38)&&[-1,0,1].every(e=>{let n=b+(.51*h+e*.73*g)*C,i=S+(.51*g-e*.73*h)*C;return r(n,i)===s&&y(t,n,i).shape!==`ramp`})&&n.push({shape:w,x:b,y:s,z:S,size:C,yaw:m+.43*(_(8)-.5)});for(let e=0;e<2+4*_(14);e++){let t=(_(15+e)-.5)*(1+1.65*C),n=.31+.49*_(20+e),r=_(27+e)<.38?`bloom`:_(27+e)<.81?`sorrel`:`scree`,i=(r===`bloom`?.31:.58)*(.49+.95*_(32+e));c(r,b+g*t+h*n,S-h*t+g*n,i,m+t)}}),n}function me(e,t){let n=K(pe(e),t);return n.name=`Fused Shelves / groves and fallen masonry`,n}var he=[[`skerry`,.8,-17.7,1.62,-.34],[`reef`,-1.7,-18.1,.92,.4],[`reef`,-3.2,-14.8,.61,.6],[`reef`,9.43,-20.2,1.48,.24],[`reef`,8.19,-19.8,.66,.09],[`spire`,83.81,-10.18,1.56,.58],[`reef`,82.94,-9.11,1.07,.25],[`reef`,85.11,-9.46,.86,-.44],[`skerry`,76.98,-19.91,.86,-.17],[`reef`,79.57,-19.2,.68,.31],[`reef`,-.84,12.9,.62,-.53],[`reef`,82.11,16.1,.81,1.27],[`reef`,.86,23.91,.8,.25],[`reef`,-.21,24.14,.45,.82],[`reef`,77.56,34.56,.9,.37],[`reef`,79.2,34.64,.51,1.15],[`spire`,6.33,48.5,1.32,-.35],[`reef`,5.71,49.06,1.2,.46],[`spire`,8.84,49.03,.7,.38],[`reef`,13.62,52.86,1.12,-.14],[`reef`,12.24,52.44,.7,-.05],[`skerry`,72.67,51.37,1.11,.4],[`reef`,71.09,52.38,.62,.43],[`spire`,68.73,53.82,.68,.56],[`reef`,62.19,52.64,.72,.49],[`reef`,40.32,55.31,.71,-.1]];function ge(e){let t=[];function n(n,r,i,a,o){let s=a*(n===`skerry`?1.83:.87);for(let t=0;t<9;t++){let n=t*G/4,a=t===8?0:s;if(b(e,r+H(n)*a,i+U(n)*a)>=0)return}t.push({shape:n,x:r,y:-.17,z:i,size:a,yaw:o})}for(let[e,t,r,i,a]of he){n(e,t,r,i,a);for(let a=0;a<(e===`reef`?2:6);a++){let o=a*2.4+q(t,r,0)*G,s=(e===`skerry`?1.64:.76)+q(t,r,4+a)*1.12;n(`reef`,t+H(o)*i*s,r+U(o)*i*s,i*(.12+.41*q(t,r,15+a)),o)}}v(e,()=>{},(e,t,r,i)=>{if(r>=0||i>=0)return;let a=(e[0]+t[0])/2,o=(e[2]+t[2])/2;if(a>38&&a<54&&o<23||q(a,o,1)>.23)return;let s=Math.atan2(t[2]-e[2],e[0]-t[0]),c=.43+.99*q(a,o,2);n(`reef`,a+c*U(s),o+c*H(s),.23+.53*q(a,o,3),s+.66),n(`reef`,a+(c+.44)*U(s)+.56*H(s),o+(c+.44)*H(s)-.56*U(s),.12+.24*q(a,o,4),s-.22)});let r=K(t);return r.name=`Fused Shelves / tidal stacks`,r.scale.setScalar(2),r}var J=`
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
`,X=e=>({...m.clone(g.fog),clock:e});function _e(n,r,a,o){let s=[],u=[],f=[];function p(e,t,n,r,a){let o=new d(e.map(([e,t,n])=>new i(e,t,n)));for(let e=0;e<=56;e++){let i=e/56,c=o.getPointAt(i),l=o.getTangentAt(i),d=h.clamp((t-c.y)/(t-n),0,1);for(let t=0;t<=40;t++){let n=t/40*2-1,o=.048*Math.sin(n*17+2*i)+.025*Math.cos(n*38-5*i)-.25*n**12,p=a*(.92+.15*i+.25*d**5),m=s.length/3;s.push(c.x+p*n,c.y+o*l.z,c.z-o*l.y),u.push(n,i,d,c.z-r),t&&e&&f.push(m-40-2,m-1,m,m-40-2,m,m-40-1)}}}p([[1.09,r,-5.38],[1.01,r,-3.46],[.95,r-.12,-2.88],[.82,r-.84,-2.45],[.65,r-3.6,-1.91],[.43,a-.05,-1.36]],r,a,-3.11,1.43),p([[.39,a,-2.15],[.19,a,-.12],[-.05,a,1.22],[-.12,a-.13,1.62],[-.24,a-.54,1.92],[-.41,a-2.18,2.38],[-.55,o-.23,2.98]],a,o,1.53,.93);let m=new c;m.setAttribute(`position`,new e(s,3)),m.setAttribute(`flow`,new e(u,4)),m.setIndex(f);let g=new t(m,new l({uniforms:X(n),fog:!0,side:2,vertexShader:`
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
      }`}));return g.name=`Fused Shelves / falling silk`,g}function ve(e,i,a){let c=new r,d=new t(new f(10,13).rotateX(-Math.PI/2),new l({uniforms:X(e),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}));d.position.set(-.55,a+.025,2.98),c.add(d);let p=new o(1,0),m=new u(p,new l({fog:!0,uniforms:X(e),vertexShader:`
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
      }`}),136),g=new s(new Float32Array(544),4),_=e=>h.euclideanModulo(Math.sin(e*64.09+13)*12675,1);for(let e=0;e<136;e++){let t=e<54,r=e%3!=0,o=r?.018+.034*_(e):.19+.21*_(e),s=(_(e+4)-.5)*(t?2.5:2.09),c=new n().makeScale(o,o*(r?1.54:.78),o);c.setPosition((t?.43:-.55)+s,(t?i:a)+(r?-.13:.04),(t?-1.34:2.98)+_(e+15)*.58),m.setMatrixAt(e,c),g.setXYZW(e,_(e+6),.95+_(e+11)*.48,r?.31+_(e+7)*.79:0,s*.67)}return p.setAttribute(`seed`,g),m.computeBoundingSphere(),m.boundingSphere.radius+=2,c.add(m,Z(e,i,a)),c.name=`Fused Shelves / plunge pool and spray`,c}function Z(e,t,r){let i=new u(new f(1,1),new l({uniforms:X(e),fog:!0,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),24);for(let e=0;e<i.count;e++){let a=e<10;i.setMatrixAt(e,new n().makeTranslation((a?.3:-.55)+Math.sin(e*2.4)*(a?.85:1.35),a?t:r,(a?-.77:3.5)+.39*Math.cos(e*1.4)))}return i.computeBoundingSphere(),i.boundingSphere.radius+=3,i}var Q=-.17,$=5.4,ye=21.2;function be(e){let t=new w,n=152,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=e=>e[Math.floor(r()*e.length)],s=[0xe6c6a4,0xf4d6b4,0xe4c8aa,0xffdfb3,0xe6c8b1],c=[0xffebcb,0xffddb7,0xffe6c0,0xf7d4b7],l=[9209486,9800579,8287351,9733507],u=(e,n,r,i,a,o,s,c=.054,l=0)=>t.part(new _(i,a,o,1,c),e,n,r,s,l);function d(e,n,a,s,c){let l=(e,n,r,i,a,s,c)=>t.part(new o(1).scale(i,a,i*.85),e,n,r,s,c);for(let t=0;t<5;t++){let o=e+(t/4-.5)*c,u=s*(t===2?1:.28+.54*r()),d=Math.ceil(u/.155);for(let e=0;e<d;e++){let s=e/d,c=(.12+.06*r())*(1-.74*s);l(o+.064*Math.sin(8*s+t),n-u*s,a+.035*Math.sin(9*s)-.06*s,c,.19,i(e<2?[0xa8c13c,9611561]:[4744990,7046434,5469735]),e%2?.32:-.32)}for(let e=0;e<4;e++)l(o+.2*(r()-.5),n+.065+r()*.08,a-e*.14,.14,.17,i([0xa2b52c,0xd3db4a,9546534,0xcbbd27]),r()-.5)}}let f=e/5,m=C.west[1]+.22,h=f*.469,g=f*.352,v=m+h,y=v+.46;for(let e=0;e<=5;e++){let t=(e-2.5)*f,n=e===0||e===5,a=n?1.29:f-2*g,o=(m+1)/16;for(let c=0;c<16;c++){let d=-1+c*o,f=.99+.06*r()+(n?.22:0),p=d<2?6446185:i(d<5?l:s),m=a+.024*r()+.17*Math.max(0,1-c/10);if(c%4==e%3&&d>4)for(let e of[-1,1])u(t+e*m*.25,d+o*.5,0,m/2,o,f+e*.015,p,.032);else u(t,d+o*.5,0,m,o,f,p,.041)}if(u(t,m-.22,0,a+.13,.13,1.2,0xb18e78,.025),u(t,m-.075,0,a+.27,.18,1.36,0xffdbad,.032),n){u(t,m+h*.5,0,a,h,1.21,i(s)),u(t,v+.21,0,a+.12,.48,1.32,i(c));for(let e of[-1,1])u(t+e*.307,y+.19,0,.61,.5,1.2,i(s)),u(t+e*.327,y+.5,0,.65,.22,1.34,i(c));u(t+(e?.23:-.22),y+.68,-.16,.57,.24,.88,0xeac9aa)}}for(let e=-2;e<=2;e++){let n=e*f,o=f*.5,c=new p;c.moveTo(-o,0),c.lineTo(-o,h),c.lineTo(o,h),c.lineTo(o,0),c.absarc(0,0,h-.06,0,Math.PI,!1),c.closePath(),t.part(new a(c,{depth:.86,bevelEnabled:!1,curveSegments:12}),n,m,-.43,0xceaa95);for(let e=0;e<9;e++){let o=Math.PI*(e+.045)/9,c=Math.PI*(e+.955)/9,l=e===4,u=g-(l?.079:0),d=h+(l?.07:0),f=new p;f.moveTo(Math.cos(o)*u,Math.sin(o)*u);for(let[e,t]of[[o,d],[c,d],[c,u]])f.lineTo(Math.cos(e)*t,Math.sin(e)*t);f.closePath();let _=l?1.16:1+.038*r();t.part(new a(f,{depth:_,bevelThickness:.024,bevelSize:.022,bevelSegments:1}),n,m,-_*.5,l?0xffedca:i(s))}}for(let t=0;t<13;t++){let n=e/13,r=(t-6)*n;u(r,v+.11,0,n,.24,1.09,i(s),.027),u(r,v+.34,0,n,.23,1.27,i(c),.028)}u(0,y+.001,0,e-1.05,.04,.43,6657164,.01);for(let t of[-1,1])for(let n=-5;n<=5;n++){let r=(e-1.05)/11;u(n*r,y+.06,t*.39,r,.14,.37,i(c),.021)}for(let[e,t,n]of[[-6.58,2.85,.89],[-5.66,1.29,.51],[-1.52,2.02,1.22],[3.97,1.3,.68],[4.48,2.6,.73]])d(e,y+.12,.68,t,n);function b(e,t,n,a,o,s){let c=Math.ceil((o+1)/1.6),l=-1;for(let d=0;d<c;d++){let f=(o-l)/(c-d)*(d===c-1?1:.86+r()*.28),p=.99+.07*r()+.18*(1-d/c),m=l<1.5?4605268:i(s?[7625834,8809331,6706021,7890539]:[0xad6245,0xcb7752,0xc57253,0xdf8d58]),h=(1-d/c)**2;u(e+(r()-.5)*.17+h*Math.sign(e)*n*.27,l+f/2,t+(r()-.5)*.19,n*p,f+.109,a*p,m,Math.min(.24,n*.26),.139*(r()-.5)),l+=f}}function x(e,n,a,s){for(let c=0;c<9;c++){let l=c*2.4,u=s*(.39+r()*.27),d=s*Math.sqrt(c/9);t.part(new o(1,1).scale(u,u*.79,u*.84),e+d*Math.cos(l),n+u*.42,a+d*.66*Math.sin(l),i([4089125,8034602,8892201,5799201]))}for(let c=0;c<12;c++){let c=.12*s;t.part(new o(c),e+(r()-.5)*s,n+(.52+.24*r())*s,a+.6*r()*s,i([0xf6bd36,0xe3b627,0xe2d658,0xb1c832]))}}b(1.08,-4.65,3.42,2.86,21.02,!0),b(-.75,-4.91,1.06,2.09,21.71,!0),b(-1.43,-4.48,.85,1.74,17.599999999999998,!1),b(2.83,-4.96,1.19,2.54,21.36,!0),b(3.65,-4.82,1.17,1.85,14.5,!1),b(2.91,-3.35,1.21,1.38,16.6,!0),b(-.89,-3.53,.92,.88,14.29,!0),x(-1.43,17.599999999999998,-4.45,.48),x(2.91,16.6,-3.27,.56),d(-1.46,17.59,-3.58,4.3,.61),d(2.83,16.53,-2.59,3.1,.7),b(1.14,-5.79,2.9,1.13,21.669999999999998,!0),x(2.86,21.32,-4.45,.61),x(-.65,21.7,-4.37,.45),d(-.81,21.71,-3.78,2.23,.87),d(2.9,21.36,-3.59,1.78,.69),b(.23,-.75,2.89,4.2,5.2,!0),b(-1.32,1.15,.82,1.41,5.53,!0),b(1.26,1.06,.68,1.13,5.630000000000001,!0),d(-1.38,5.53,1.92,1.72,.52),d(1.26,5.630000000000001,1.72,.89,.43),x(1.26,5.6000000000000005,1.04,.48),x(-1.41,5.5,1.31,.33),b(-2.04,.42,.94,2,3.6,!0),b(1.82,1.36,.86,1.17,2.8,!0),x(-2.04,3.55,.74,.51),d(-2.07,3.56,1.54,1.91,.55),x(1.87,2.78,1.46,.43);for(let[e,t,n,r]of[[-2.45,1.72,.8,1.4],[-1.92,2.2,.62,.88],[-2.19,3.27,.51,.24],[1.43,2.7,.77,.61],[1.24,3.37,.38,.14],[2.48,2.27,.92,1.34],[2.2,3.2,.57,.3],[1.69,4.9,.5,.15]])b(e,t,n,n*1.1,r,!0);for(let[t,n]of[[-e/2,C.west[1]],[e/2,C.east[1]]])x(t+.34,n-.02,.67,.34),x(t-.48,n-.02,.71,.27),u(t-.08,n+.08,.73,.51,.29,.42,i(s),.052,.14);let S=t.finish(`Fused Shelves / limestone arcade and spring`);return S.material.customProgramCacheKey=()=>`fused-limestone`,S.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 stoneAt;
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
    `)},S}function xe(e){let[t,n,i]=C.west,[a,o,s]=C.east,c=new r,l={value:0},u={group:c,tick:e=>{l.value=e}},d=(t+a)/2,f=(i+s)/2;c.name=`Fused Shelves / high falls`;let p=Math.atan2(i-s,a-t),m=Math.sin(p),h=Math.cos(p);for(let[r,c,l]of[[t,n,i],[a,o,s]]){if(b(e,r,l)!==c)return u;for(let t of[-.62,.62])for(let n of[-.56,.84])if(b(e,r+t*h+n*m,l-t*m+n*h)!==c)return u}for(let t=d-2.75;t<d+3;t+=.5)for(let n=f-5.75;n<f+4;n+=.5)if(b(e,t,n)>=0)return u;let g=new r;return g.position.set(d,0,f),g.rotation.y=p,c.add(g),g.add(be(Math.hypot(a-t,s-i)),_e(l,ye,$,Q),ve(l,$,Q)),c.traverse(e=>{e.raycast=()=>{}}),u}export{me as n,ge as r,xe as t};