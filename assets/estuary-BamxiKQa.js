//# allFunctionsCalledOnLoad
import{Hn as e,Lt as t,Rn as n,U as r,ar as i,ft as a,j as o,jr as s,qt as c,ro as l,ta as u,tr as d,zi as f}from"./three.core-DYovrwfO.js";import{c as p,l as m,u as h}from"./studio-mesh-DWh7qPyg.js";import{n as g}from"./sea-BP4Xl2WH.js";import{r as _}from"./nap-tone-ChVKhOSz.js";import{t as v}from"./ground-pigment-bI56zsyb.js";import{c as y,o as b,s as x}from"./studio-kit-48t5Ak-z.js";import{n as S}from"./world-Bys_RkEW.js";import"./pines-DFUky75s.js";var{sin:C,cos:w,min:T,max:E,hypot:D,PI:O}=Math,{lerp:k,clamp:A}=d,j=[[0,6,9,20,26,34,37,44,55,60],[0,10,14,21,30,34,44,51,60,64,69,82,88,96],[0,9,14,19,30,33,40,52,60],[0,7,18,23,37,44,48,55,65,68,76,80,89,96]],M=[[[8,7.2,2.1],[29,13,2.9],[42,4,1.52],[53,8,2.2]],[[8.9,10,2.36],[19,4.7,1.23],[27,10.45,3.07],[33,4.9,2.15],[48,18.75,3.22],[57.5,7.2,1.07],[71,8.5,2.87],[85,5.6,1.5]],[[5,5,1.51],[16,8,2.28],[34,13,2.68],[51,6,1.61]],[[8,11,2.1],[26,7.3,2.74],[42,4.9,1.53],[57,14,3.19],[70,6,1.46],[82,9,2.42]]],N=[[16,45],[14,36.5,65,88.4],[23,47],[16,33,72]];function P(e,t,n,i){let a=(e,n)=>new r(t?n:e),o=a(6369090,8416349),s=a(8602713,0xb19982),c=a(0xb75b40,0xd3b697),u=a(0xe17a46,0xf0d8bc),d=a(0xffb978,0xfff2d6),f=a(0xffda90,0xfffaeb),p=a(7832358,4363052),m=a(0xdac547,0x9aca34),h=a(5329186,1925168),g=a(0xffe682,0xfffbed).multiplyScalar(1.47),{w:v,d:y}=S,b=[[0,0],[0,y],[v,y],[v,0]];for(let[t,r]of j.entries()){let[a,v]=b[t],[y,x]=b[(t+1)%4],S=new l(y-a,0,x-v).normalize(),j=new l(-S.z,0,S.x),P=(e,t,n)=>new l(a+S.x*e+j.x*t,n,v+S.z*e+j.z*t),F=j.dot(i),I=S.dot(i),L=_(58614+t*214751),R=L()*O*2,z=(t,n,r)=>e.point(t,n,.016,-2-r),B=r.map((e,t)=>t===0||t===r.length-1?0:T((e-r[t-1])*.64,1.25+1.57*L()+.54*C(e+R))),V=e=>1.06+.38*C(.32*e+R)+.27*C(.61*e+1.39),H=(e,t)=>P(e,k(-.13,V(e),t),-.556-3.98*t-.24*(.52+.47*C(.46*e+R))*(1-t));function U(t,n,r,i){let a=t[0],l=t[3],p=(a[0]+l[0]+t[1][0]+t[2][0])*.25,m=(a[1]+l[1]+t[1][1]+t[2][1])*.25,h=L(),g=A(.65+.45*F+r*.51+.22*(L()-.5),.065,1),_=s.clone().lerp(c,A(g*1.35,0,1)).lerp(u,g**2).multiplyScalar(.82+.26*L()),v=e=>_.clone().lerp(s,.55*E(0,(e-.44)/.56)).lerp(o,.35*E(0,1-e*6)),y=.17*(L()-.41),b=(e,t)=>n+.18*t+A(y*(e-p),-.27,.27),x=z(H(p,m).addScaledVector(j,b(p,m)+.084),v(m),h);for(let n=0;n<4;n++){let[r,a]=t[n],[l,u]=t[(n+1)%4],y=(u-a)*3.98,S=l-r,w=D(S,y),T=A((S*.89-I*y)/w,0,1),O=n===0,M=O?.74+.22*g:T*.54,N=A(.89+.22*(S-y*I)/w+.12*(L()-.42),.46,1.32),P=O?_.clone().lerp(d,M).multiplyScalar(1.02):s.clone().lerp(c,.34+T*.6),F=w>2.65?[0,.28+.44*L(),1]:[0,1],R=-1;for(let t of F){let n=t===0||t===1,s=k(r,l,t),g=k(a,u,t),_=.5+.5*C(s*26.7+g*7.9+h*3.1),y=(n?.064:.052)+.052*_,S=k(s,p,y),w=k(g,m,y),T=(n?.154:.035)*(.36+.84*_),D=H(S,w).addScaledVector(j,b(S,w)-T),O=H(s,g),A=O.clone().addScaledVector(j,E(.045,b(s,g)-.18-T)),F=z(O,(g===0?c:o).clone().multiplyScalar(.82),h);z(A,P.clone().multiplyScalar(.79+.17*_),h),z(D,P.clone().lerp(f,M*(n?.47:.82)).multiplyScalar(.9+.15*_),h),z(D,v(w).multiplyScalar(N*(n?.93:1.04)).lerp(d,(i?.25:.12)*M),h),R!==-1&&(e.join(R,F,F+1,R+1),e.join(R+1,F+1,F+2,R+2),e.tris.push(x,R+3,F+3)),R=F}}}for(let t=1;t<r.length;t++){let i=r[t-1],a=r[t],s=z(P(i,0,-.55),c,0);z(P(a,0,-.55),c,0),z(P(a,.39,n-1.6),o,0),z(P(i,.39,n-1.6),o,0),e.join(s,s+1,s+2,s+3);let l=e=>[i-e*B[t-1],e],u=e=>[a-e*B[t],e],d=1.04+.48*C(R+t*1.62)+.48*L(),f=.56*C(i*.47+R)+.18*(L()-.5);if(a-i<4.2||L()<.34)U([l(0),u(0),u(1),l(1)],d,f,!1);else{let e=.29+.42*L(),t=(L()-.32)*.65,n=A(e+t,.19,.85),r=A(e-t,.16,.84),i=L()<.72;U([l(0),u(0),u(r),l(n)],d*(i?.53:1),f-.35,!1),U([l(n),u(r),u(1),l(1)],d*(i?1.18:.57),f+.32,!0)}}let W=_(t*93+9158);for(let t=1;t<r.length;t++){let n=r[t-1],i=r[t]-n,a=W(),o=i*(.45+.53*W()),l=n+o*.43+(i-o)*W(),p=.72+W()*1.08,m=W()-.34,h=c.clone().lerp(u,.46+.49*W()),g=0;for(let t of[0,.16,.53,.9,1]){let n=l+(t-.5)*o,r=t===0||t===1,i=p*(r?.18:.75+.22*W()),c=.57+.23*W()+.43*(1-t)*m+(r?.37:0),_=z(P(n+.17,-.05,-.563),h,a);if(z(P(n+.08,i,-c),h.clone().lerp(d,r?.05:.54),a),z(P(n,i+.04,-c-.054),u.clone().lerp(f,r?.07:.66),a),z(P(n-.115,i+.13,-c-.177),h,a),z(P(n-.81,.23,-c-1.04),s,a),g)for(let t=0;t<4;t++)e.join(g+t,_+t,_+t+1,g+t+1);g=_}}function G(t,r,a,o,l,p){let m=L(),h=.79+.23*L(),g=.36*L(),_=l-n>1.3?1.26:.14+.13*L(),v=c.clone().lerp(d,.29),y=d.clone().lerp(u,.64).multiplyScalar(h),b=[[-.78,-.91],[.41,-1],[1,-.38],[.94,.37],[.61,.71],[-.35,1],[-.88,.78],[-1,.35]].map(([e,i])=>{e+=.096*(L()-.5),i+=.14*(L()-.5);let s=T(-.57,l+p*e-.23*i+.09*(L()-.5)),c=t+a*.5*e,u=r+o*i;return{cap:P(c,u,s),lip:P(c-a*.012,u+.046*o,s-.084),root:P(c-_,u+g*o,n-.68)}}),x=z(P(t,r,T(-.56,l+.11)),y,m);for(let[t,n]of b.entries()){let r=b[(t+1)%b.length],a=r.cap.clone().sub(n.cap).setY(0).normalize(),o=A(.76+(a.z*i.x-a.x*i.z),.1,1),c=v.clone().lerp(s,1-o).multiplyScalar(h),l=y.clone().lerp(f,o*.86),u=e=>{let t=z(e.root,s.clone().multiplyScalar(.72*h),m);return z(e.lip,c,m),z(e.cap,l,m),z(e.cap,y.clone().multiplyScalar(.9+.19*L()),m),t},d=u(n),p=u(r);e.join(d,p,p+1,d+1),e.join(d+1,p+1,p+2,d+2),e.tris.push(x,d+3,p+3)}}function K(t,r,i){let a=r>14,l=r<6,p=a?4:r>9?3:l?1:2,m=.36+.61*L(),h=a?3.4:l?2.84:2.63+.58*L(),g=0,_=[0];for(let e=1;e<p;e++)_.push((e+.57*(L()-.5))/p);_.push(1);let v=_.map((e,o)=>{let s=a?.45+2.84*e:i*(.72+.41*e)+.55*(L()-.5),c=a?.23:m*.77,l=4*e*(1-e),u=t+r*(e-.5),d=h+(.42+.64*m)*l-(a?1.32:.67)*e+.77*(L()-.5),f=a?.46-.12*e:A(d-.65-1.07*m,.23,1.2),g=a?.32:1,_=(o>0&&o<p?.91:.58)+.39*L();return{back:P(u+_,f,T(-.567,n+s+c)),lip:P(u,d,T(-.63,n+s-.27*g)),foot:P(u-1.53*_,d+.64,n-.69)}});for(let t=1;t<=p;t++){let r=v[t-1],i=v[t],l=L(),m=t===1||t===p,h=a?.23:1,_=.84+.26*L(),y=.91+.18*L(),b=u.clone().lerp(d,(a?.84:.46)+.14*L()).multiplyScalar(y),x=c.clone().lerp(u,.27+.58*L()).multiplyScalar(y),S=b.clone().lerp(f,.8),C=x.clone().lerp(s,.66),w=(L()-.33)*.57;for(let[t,a]of[0,.068,.26+.46*L(),.925,1].entries()){let d=a===0||a===1,f=t===2,p=(f?.29:d?-.1:.12)+.13*L(),v=r.lip.clone().lerp(i.lip,a).addScaledVector(j,p+w);v.y=T(-.605,v.y+.16*(L()-.51)+(d?-.11:0));let y=r.back.clone().lerp(i.back,a),E=v.clone().addScaledVector(j,.041+.057*L());E.y-=.023+.083*L();let D=r.foot.clone().lerp(i.foot,a).addScaledVector(j,f?.28:d?-.47:.02),O=E.clone().lerp(D,.65+.21*(L()-.5)).addScaledVector(j,.09),k=(d?.65:f?1.15:1.07)*_,A=z(y,b.clone().multiplyScalar(d?.78:.97),l);if(z(y.clone().lerp(v,.47+.26*(L()-.5)).addScaledVector(j,d?0:.081),b.clone().multiplyScalar((d?.95:1.09)*_),l),z(v,b.clone().multiplyScalar(d?.91:1.02),l),z(v,S.clone().multiplyScalar(d?.69:f?1.07:.93),l),z(E,S.clone().lerp(u,.42),l),z(E,x.clone().multiplyScalar(k),l),z(O,x.clone().lerp(C,.37*h).multiplyScalar(k),l),z(D,s,l),t)for(let t of[0,1,3,5,6])e.join(g+t,A+t,A+t+1,g+t+1);if(d){let t=z(y.clone().addScaledVector(j,-1.14).setY(n-.81),o,l),r=C.clone().lerp(u,a===1?.06:.32),i=z(y,r,l);z(v,m?x:c,l),z(E,r,l),z(O,s,l),z(D,s,l);for(let n=0;n<4;n++)e.tris.push(t,i+n,i+n+1)}g=A}}}for(let[e,n,r]of M[t])K(e,n,r);for(let r of N[t]){let t=2.19+L()*.68,i=2.6+2.7*L();G(r,t,i,1.47,n+.46,.17);for(let e of[-1,1])G(r+e*(.39*i+L()*.42),t+.42+.52*L(),.83+1.24*L(),.41+.36*L(),n+.19+.4*L(),-.16);let a=r===36.5||r===45||r===23||r===72,o=a?1.24:r===65?.84:1;for(let s=0;s<6;s++){let c=r+(L()-.5)*i*.64*o,l=t+.32+.41*L(),u=n+.39,d=(.57+.49*L())*o,_=e.point(P(c,l,u),h,.035,.43);for(let t=0;t<8;t++){let n=t*O*.25+L()*.19,r=d*(.67+.55*L()),i=w(n)*r,o=C(n)*r,s=r*(.54+.73*L())*(a?.54:1),f=p.clone().lerp(m,.16+.71*L()),h=e.point(P(c+i*.48-o*.28,l+o*.48+i*.28,u+s*.54),p,.025,.5);if(e.point(P(c+i*.47+o*.32,l+o*.47-i*.32,u+s*.55),f,.025,.5),e.point(P(c+i,l+o,u+s),f,.025,.5),e.tris.push(_,h,h+1),a){let t=f.clone().lerp(m,.21);e.point(P(c+.78*i-.24*o,l+.78*o+.24*i,u+s*.96),t,.025,.49),e.point(P(c+.78*i+.25*o,l+.78*o-.25*i,u+s*.81),t,.025,.49),e.join(h,h+1,h+4,h+3),e.tris.push(h+3,h+4,h+2)}else e.tris.push(h,h+1,h+2)}if(s%2==0||a&&s===3){let t=e.point(P(c+.068,l,u-.03),p,.028,.4),n=u+(a?1.29:1.55)*d,r=e.point(P(c+.081,l,n),m,.027,.31);e.tris.push(_,t,r);let i=e.point(P(c+.081,l+.012,n-.014),f,.027,.31);for(let t=0;t<10;t++){let r=t*O*.2,a=d*(t%2?.089:.181);e.point(P(c+.081+a*w(r),l+.75*a*C(r),n-.67*a*C(r)),g,.027,.31),t&&e.tris.push(i,i+t,i+t+1)}e.tris.push(i,i+10,i+1)}}}t===1&&(G(47.94,3.87,3.58,.81,n+2.18,.32),G(52.4,3.28,5.12,.74,n+.94,.69),G(23.86,3.51,2.47,.73,n+.88,.53),G(61.64,2.83,2.72,.94,n+.47,.21),G(34.15,3.61,1.23,.54,n+.31,.13),G(33.54,3.19,.86,.54,n+.21,.13))}}var{sin:F,cos:I,max:L,min:R,PI:z}=Math,{lerp:B}=d,V=z*2,H=S.w/2,U=S.d/2,W=-3.8,G=l,K=e=>new r(e);function q(e,t){let n=(t,n)=>K(e?n:t);return{inland:t,sunk:n(9655116,9016977),shadow:n(9191757,0xaa988a),face:n(0xd86b44,0xe6c9aa),cap:n(0xffb275,0xfff5dc),sod:n(0x98983b,6532194),sun:n(0xe0c959,0xadce5b),brush:n(6378542,2578753),bark:n(7422251,7426626),leaf:n(7437857,2261573),leafTip:n(0xb3bc30,7717701),ridge:n(0xa886a4,7386786),haze:n(0xf3c3a2,0xb0e9dd),sky:n(0xb2c6ed,8969462),horizon:n(0xfce1d4,0xe0fff5),deep:n(4286338,556418),shallow:n(9677744,4311472),reflection:n(0xe8a166,0xf5dfb9),foam:n(0xffebcc,0xf0ffff)}}var J=896,Y=class{shadows;shadow(e,t,n,r){let i=this.shadows??=new Uint8Array(J*J),a=(e.x+48)*J/192,o=(e.z+44)*J/148,s=t*J/192,c=n*J/148;for(let e=L(0,Math.floor(o-c));e<=R(895,o+c);e++)for(let t=L(0,Math.floor(a-s));t<=R(895,a+s);t++){let n=((e-o)/c)**2+((t-a)/s)**2,l=e*J+t;n<1&&(i[l]=L(i[l],r*255*(1-n*n)))}}xyz=[];rgb=[];wash=[];tris=[];point(e,t,n,r){return n<.1&&(e.y=R(e.y,-.54)),this.xyz.push(e.x,e.y,e.z),this.rgb.push(t.r,t.g,t.b),this.wash.push(n,r),this.xyz.length/3-1}join(e,t,n,r){this.tris.push(e,t,n,e,n,r)}close(e,t){for(let n=0;n<t;n++){let r=e+n,i=e+(n+1)%t;this.join(r,i,i+t,r+t)}}geometry(){let e=new o;return e.setAttribute(`position`,new t(this.xyz,3)),e.setAttribute(`color`,new t(this.rgb,3)),e.setAttribute(`uv`,new t(this.wash,2)),e.setIndex(this.tris),e.computeBoundingSphere(),e}};function X(e,t){let n=new Y,r=_(0x927c548f),i=new G(-.62,1.15,.5).normalize(),a=(e,a,o,s,c,l,u)=>{let d=new G(-a.z,0,a.x),f=c+l,p=(r()-.18)*o*.81,m=(r()-.42)*l*.4,h=.63+r()*.43;n.shadow(e,o*.83+s*.5,s*1.53,.61);let g=[[-.82,-.81],[.63,-.83],[1,-.38],[.94,.69],[.43,1],[-.65,.91],[-1,.55],[-1,-.42]].map(([e,t])=>[e*(.87+.28*r()),t*(.9+.2*r())]),_=t.cap.clone().multiplyScalar(h),v=n.point(new G(e.x+a.x*p,f+.035,e.z+a.z*p),_,u,-1);for(let r=0;r<8;r++){let l=g[r],y=g[(r+1)%8],b=a.clone().multiplyScalar((y[1]-l[1])*s).addScaledVector(d,-(y[0]-l[0])*o).normalize(),x=t.shadow.clone().lerp(t.face,.47+.91*b.dot(i)).multiplyScalar(h*(.91+.1*F(r*3.1+p))),S=(t,r,i,l)=>{let h=e.clone().addScaledVector(a,t[0]*o*i+p*r).addScaledVector(d,t[1]*s*i+s*.45*(1-r));return h.y=B(c,f,r)+m*t[0]*r,n.point(h,l,u,-1)},C=t.shadow.clone().multiplyScalar(.39*h),w=S(l,0,1.04,C),T=S(y,0,1.04,C),E=S(l,.69,.94,x.clone().multiplyScalar(.77)),D=S(y,.69,.94,x),O=x.clone().lerp(_,.55).multiplyScalar(1+.21*b.dot(i)),k=S(l,.925,.8,O),A=S(y,.925,.8,O),j=S(l,1,.63,_.clone().multiplyScalar(.86)),M=S(y,1,.63,_);n.join(w,T,D,E),n.join(E,D,A,k),n.join(k,A,M,j),n.tris.push(j,M,v)}};function o(e,t,i,a,o,s){e.y<1&&t>.3&&n.shadow(e,t*1.42,t*1.04,.45);let c=t<.39?4:a>.38?5:7,l=r()*V,u=0;for(let[d,f]of[[-.7,.46],[-.13,1],[.51,.79],[.94,.34]]){let p=n.xyz.length/3;for(let u=0;u<c;u++){let p=u*V/c+l,m=I(p),h=F(p),g=f*t*(.91+.19*r()),_=new G(e.x+g*m,e.y+i*(d+r()*.13),e.z+g*h*.83),v=L(0,R(1,.15+d*.94-m*.24+h*.17));n.point(_,o.clone().lerp(s,v),a,.7)}u&&n.close(u,c),u=p}for(let e=1;e<c-1;e++)n.tris.push(u,u+e,u+e+1)}function s(e,r,a,o){let s=r.clone().sub(e).normalize(),c=s.clone().cross(new G(0,0,1)).normalize(),l=s.clone().cross(c),u=n.xyz.length/3;for(let s of[e,r])for(let r=0;r<5;r++){let u=c.clone().multiplyScalar(I(V*r/5)).addScaledVector(l,F(V*r/5));n.point(s.clone().addScaledVector(u,s===e?a:a*.54),t.bark.clone().multiplyScalar(.85+.6*u.dot(i)),o,0)}n.close(u,5)}function c(i,a,c){let l=e?.6:1.11,u=(e,t,n)=>new G(i.x+e*a,i.y+t*a,i.z+n*a),d=u(l*.24,1.19,.08),f=u(l*1.52,2.38,.22);s(u(0,-.52,0),d,.37*a,c),s(d,f,.27*a,c);let p=e?.81:.54;n.shadow(i,a*1.17,a*.89,.93),n.shadow(u(1.7,-.5,-1),a*2.7,a*1.94,.76),n.shadow(u(2.86,-.5,-1.7),a*2.4,a*1.45,.65);for(let[e,n,i,m]of[[-1.09,1.86,.42,.98],[1.37,2.06,0,1.18],[.77,2.34,-.89,1.13],[-.72,2.59,-.41,1.36],[.12,2.53,.81,1.07],[.54,3.06,.02,1.24]]){let h=u(e+l*1.44,n+.14*r(),i);s(n<2.1?d:f,h,.15*a,c);let g=t.leaf.clone().lerp(t.leafTip,.19+.62*r());o(h,a*m,a*m*p,c,t.brush,g)}o(u(.25,.23,-.27),a*.92,a*.48,c,t.brush,t.leaf)}if(P(n,e,W,i),!t.inland)return Z(n);let l=t=>{let n=I(t),r=F(t),i=(n**8+r**8)**(-1/8),a=e?.92:0,o=F(t*5+a)+.6*I(t*8-.4)+.43*F(t*13)+.18*I(t*22),s=L(0,I(t*3+1.86))**18,c=L(0,I(t*3+1.86))**170,l=9.4+o*1.42+s*3.1+(e?1.56+1.1*I(t*4):0);return{point:(e,a)=>{let o=R(1,L(0,e*.055)),s=3.31*F(t*4+e*.33)*o,u=c*R(8,L(0,5.9+.18*e))*L(0,1-.0049*e*e);return new G(H+n*i*(H+l+e)+s*r,a-u,U+r*i*(U+l+e)-s*n)},mouth:s,cliff:1.53+1.18*(.5+.5*F(t*7+a))+.52*o,crown:1.5+1.4*I(t*5+a)+1.2*F(t*3+1.41)+.68*F(t*13),sweep:1.35*F(t*9+1.91)+1.2*F(t*4+.28),channel:c}},u=0,d=0;for(let e=0;e<=288;e++){let r=V*e/288,{point:i,mouth:a,cliff:o,crown:s,sweep:c}=l(r),f=W+o,p=f+2.54+.92*s-1.4*a,m=n.xyz.length/3,h=(e,t,a,o,s=1)=>{let c=i(e,t),l=.83+.11*F(2*r+.19*e)+.087*I(11*r+.7*e)+.059*F(31*r);n.point(c,a.clone().multiplyScalar(l),o,s)};if(h(-1.22,-5.8,t.sunk,.13,-1),h(-.42,f-.27,t.face,.17,-1),h(.13,f,t.sun,.15),h(1.33,f+.35,t.sun,.14),h(3.49,f+.58+.17*s,t.sod,.18),h(4.44+.25*c,f+.73+.22*s,t.brush,.23),h(4.78+.25*c,p-.48,t.face,.21,-1),h(5.41+.25*c,p,t.cap,.22,-1),h(5.66+.25*c,p+.08,t.sun,.23),h(7.85+.32*c,p+.34,t.sun,.29),h(10.24+.4*c,p+.84+.32*s,t.sod,.35),h(12.51+.7*c,p+.75+.59*s,t.sun,.42),h(15.82+c,p+.61*s,t.sod,.47),h(19.76+c,.78*c-.28*s,t.sod,.53),h(20.37+c,2+.98*c-.28*s,t.face,.54,-1),h(20.94+c,2.52+c-.28*s,t.sun,.54),h(23.12+c,2+s+c,t.sun,.56),h(28.35+c,1.67*c+3,t.sod,.61),h(36,1.23*s+2,t.sun,.67),h(48,4+c,t.sod,.72),h(68,6+s,t.ridge,.87),h(250,11,t.ridge,1),d=n.xyz.length/3-m,e)for(let e=1;e<d;e++)n.join(u+e-1,u+e,m+e,m+e-1);u=m}let f=(e,t)=>{let n=0,i=e*.42;for(let a=0;a<288;a++){let o=a*V/288,s=V/288,c=l(o+s).point(0,0).sub(l(o).point(0,0)),u=c.length();for(;i<n+u;){let a=e*(.67+.79*r());t(o+s*(i-n)/u,c.clone().normalize(),a),i+=a}n+=u}};return f(4.3,(e,n,i)=>{let{point:s,cliff:u,crown:d,mouth:f,sweep:p,channel:m}=l(e);if(m>.13)return;let h=W+u,g=h+2.54+.92*d-1.4*f;if(a(s(-.34,0),n,i*.68,.95+r()*.91,-4.58,u+.85+r()*.38,.15),d>-.13&&r()<.91&&a(s(5.16+p*.25,0),n,i*.67,1.22,h-.4,2.89+.88*d-1.35*f,.24),r()<.47){let e=s(2,h+.46);for(let i=0;i<4;i++)o(e.clone().addScaledVector(n,i*.63),.56+r()*.53,.49+r()*.55,.18,t.brush,t.leafTip)}if(r()<.48)for(let e=0;e<7;e++)o(s(1.42+r()*1.91,h+.48).addScaledVector(n,r()*2.2),.13+r()*.13,.18,.16,t.sod,t.foam);d>.88&&r()<.54&&c(s(7.2+.33*p,g+.19),.82+r()*.65,.22)}),f(e?9.8:12.4,(t,n)=>{let{point:i,cliff:a,crown:o,mouth:s}=l(t);if(s>.58)return;let u=i(2.94,W+a+.58+.15*o);c(u,.83+r()*.67,.15),r()<(e?.78:.41)&&c(u.clone().addScaledVector(n,3.21),.69+r()*.35,.17)}),f(13.5,(e,i)=>{let{point:a,mouth:c,crown:u,sweep:d}=l(e);if(c>.45)return;let f=a(22.7+d,2+u+d-.19),p=Math.floor(2+r()*3);for(let e=0;e<p;e++){let a=f.clone().addScaledVector(i,1.46*e),c=.62+r()*.58;n.shadow(a,1.94*c,c,.65);let l=a.clone().add(new G(.58*c,1.39*c,0));s(a.clone().add(new G(0,-1.62,0)),l,.25*c,.54),o(l,1.42*c,.92*c,.54,t.brush,t.leaf)}}),Z(n)}function Z(t){let r=t.shadows?J:1,i=new a(t.shadows??new Uint8Array(1),r,r,f);return i.magFilter=n,i.generateMipmaps=!!t.shadows,i.minFilter=t.shadows?e:n,i.needsUpdate=!0,{geometry:t.geometry(),shade:i}}var Q=`
attribute vec3 color;
varying vec3 paint;
varying vec4 view;
varying vec2 marks;
varying vec3 local;
void main(){
  paint = color;
  local = position;
  marks = uv;
  // At Studio's lowest 18 degree orbit keep near-side crowns beneath
  // the sightline to the lowest playable corner.
  vec3 q = position;
  vec2 outer = max(vec2(0.),abs(position.xz-vec2(48.,30.))-vec2(48.,30.));
  float slope = viewMatrix[1][2];
  q.y -= (1.-smoothstep(.31,.59,slope))*max(0.,q.y+.5-length(outer)*.28);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(q,1.);
  float span = 2.*gl_Position.w/projectionMatrix[0][0]/length(modelMatrix[0].xyz);
  view = vec4(gl_Position.xy,gl_Position.w,(1.-smoothstep(.77,.96,slope))*smoothstep(66.,108.,span));
}`,ee=`
uniform vec3 haze, sky, horizon, ridge;
varying vec4 view;
uniform sampler2D shade;
uniform sampler2D ink;
varying vec3 paint;
varying vec2 marks;
varying vec3 local;
// A compressed horizon at game pitch. The silhouettes travel around
// the valley with yaw instead of sliding when the player drags the map.
vec3 uplands(vec2 ndc) {
  float h=.92 + (ndc.y-.92)*1.84;
  vec2 dir=vec2(viewMatrix[0][2],viewMatrix[2][2]);
  float a=atan(dir.x,dir.y)+ndc.x*.53;
  float u=a*13.;
  float cloud=.62+.18*sin(u*3.)+.09*cos(u*8.)+.16*sin(u*4.);
  vec3 c=mix(horizon,sky,smoothstep(.69,1.01,h));
  float puff=smoothstep(.828,.843,h)*(1.-smoothstep(.827,.838,h-.127*cloud));
  c=mix(c,horizon*1.21,.82*puff*smoothstep(-.4,.75,sin(a*22.)));
  float edges=.04*abs(ndc.x);
  float near=.717+edges+.069*sin(a*18.)+.018*cos(u*4.);
  float mid=.754+edges+.037*sin(u*2.)+.021*cos(u*5.)+.014*sin(u*8.);
  float far=.792+edges+.039*sin(u*3.)+.016*cos(u*6.)+.012*cos(u*12.);
  c=mix(c,mix(ridge,sky,.55),.69*(1.-smoothstep(far,far+.005,h)));
  c=mix(c,mix(ridge,sky,.21),.55*(1.-smoothstep(mid,mid+.005,h)));
  c=mix(c,mix(haze,ridge,.85),.74*(1.-smoothstep(near,near+.01,h)));
  return c;
}
void main() {
  vec2 bed = vec2(local.x-.71*local.z,local.y+.23*local.z);
  vec4 pigment = texture2D(ink,mix(local.xz*.107,bed*vec2(.107,.21),step(marks.y,-.5)));
  vec3 c = paint;
  if(marks.y < -1.5) {
    // Mineral wash follows the fault, not the camera. Narrow oxide lenses
    // under the torn upper lip; fade grain before it reaches subpixel size.
    float split=-2.-marks.y;
    float s=bed.x;
    // Two independent projections: when the wall turns over into a roof
    // the first projection would smear its grain along the top. Weight the
    // same two samples by the area of each projection on the actual facet.
    // Neither the coordinate nor the relative weight depends on view yaw.
    vec3 face=cross(dFdx(local),dFdy(local));
    float wall=abs(dot(face,vec3(.71,-.23,1.)));
    float roof=abs(dot(face,vec3(-.72,.964,1.)));
    float tilt=smoothstep(.12,.78,roof/max(1e-8,wall+roof));
    vec2 other=vec2(local.x+.72*local.z,local.y+.20*local.x-.82*local.z);
    vec4 chip=texture2D(ink,other*vec2(.079,.125)+split);
    float h=local.y+2.2-.84*(split-.5)-.38*sin(.32*s+split);
    float cut=h-.23*sin(.86*s+6.6*split)-.27*(chip.g-.5);
    float band=(1.-smoothstep(.05,.17,abs(cut)))*smoothstep(.23,.66,chip.g+.18*split);
    vec4 grain=mix(pigment,chip,tilt);
    float flex=1.36*(grain.b-.51)+.21*(grain.g-.5)+.32*(grain.a-.5);
    flex+=.081*(pigment.r-.5)+.125*(chip.g-.5)+.29*(mix(chip.b,pigment.b,tilt)-.51);
    // Warm grazed ridges and cool contact shade are baked to the stone,
    // never to the orbit camera. Only a narrow wet strip meets the surf.
    float wet=1.-smoothstep(-3.78,-3.47,local.y+.116*(chip.g-.5));
    c *= mix(vec3(1.),vec3(.69,.73,.85),wet);
    c *= max(.26,1.+flex)*mix(vec3(1.),vec3(1.05,.72,.56),.83*band);
    c += vec3(.27,.168,.077)*max(0.,grain.b-.58);
  } else {
    float tooth = dot(pigment-.5,vec4(.119,.218,.76,.19));
    c *= 1. + tooth*min(1.,abs(marks.y));
  }
  if (marks.y > .9) {
    float contact=texture2D(shade,(local.xz+vec2(48.,44.))/vec2(192.,148.)).r;
    c *= 1.-contact*vec3(.75,.68,.49);
  }
  float air = marks.x;
  c = mix(c,haze,min(.59,.54*air));
  c = mix(c,sky,smoothstep(.46,1.,air)*.78);
  vec2 ndc = view.xy / view.z;
  float veil=view.w*smoothstep(.71,.91,ndc.y);
  if(veil>0.)c=mix(c,uplands(ndc),veil*smoothstep(.08,.14,air));
  gl_FragColor = vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,te=`
varying vec2 site;
void main(){
  site = position.xz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}`,ne=`
uniform float clock, span;
uniform vec3 deep, shallow, foam, reflection;
uniform vec4 rect;
uniform sampler2D line, ink;
varying vec2 site;
void main() {
  float d = texture2D(line,(site-rect.xy)/rect.zw).r*span;
  float aa = max(.035,.76*fwidth(d));
  vec2 drift = vec2(-.008,.014)*clock;
  vec3 swell = texture2D(ink,site*.037 + drift).rgb;
  vec3 curl = texture2D(ink,site*vec2(.079,.174)+swell.gb*.046-drift).rga;
  float t = .5+.5*sin(clock*1.35+site.x*.31+site.y*.54+2.*swell.g);
  float nearRock = 1.-smoothstep(.05,2.4,d+.45*curl.r);
  vec3 c = mix(deep,shallow,.16+.55*swell.g+.39*nearRock);
  c = mix(c,reflection,.32*nearRock*smoothstep(.19,.62,swell.r));
  c += vec3(.1,.14,.15) * smoothstep(.44,.8,.53*curl.g+.47*curl.r);
  float bank = 1.-smoothstep(.025,.055+aa+.139*t,d+.12*(curl.g-.5));
  float ripple = 1.-smoothstep(.016,.03+aa,abs(d-.24-.33*t-.23*curl.g));
  c = mix(c,foam,min(1.,bank*(.48+.42*curl.g)+.65*ripple*smoothstep(.42,.75,swell.g)));
  gl_FragColor = vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function $(e,t=!1){let n=q(e,t),r={value:v()},{geometry:a,shade:o}=X(e,n),s=new i(a,new u({side:2,uniforms:{ink:r,shade:{value:o},ridge:{value:n.ridge},haze:{value:n.haze},sky:{value:n.sky},horizon:{value:n.horizon}},vertexShader:Q,fragmentShader:ee}));return s.name=t?`Whistlepine / uplands`:`Whistlepine / wave-cut banks`,s.renderOrder=9,s.raycast=()=>{},{banks:s,p:n,ink:r,shade:o}}function re(e=!1){let t=new c,n={value:0};t.name=e?`Orchard Jade / valley`:`Apricot Daylight / valley`;let{banks:r,p:a,ink:o,shade:l}=$(e,!0),{texture:d,rect:f}=y([r],W),p=new i(new s(192,148).rotateX(-z*.5).translate(H,W,U),new u({uniforms:{ink:o,clock:n,rect:{value:f},span:{value:x},line:{value:d},deep:{value:a.deep},shallow:{value:a.shallow},foam:{value:a.foam},reflection:{value:a.reflection}},vertexShader:te,fragmentShader:ne}));return p.name=`Whistlepine / river`,p.renderOrder=10,p.raycast=()=>{},t.add(r,p),{group:t,update(e){n.value=e},dispose(){t.removeFromParent(),t.clear();for(let e of[r,p])e.geometry.dispose(),e.material.dispose();d.dispose(),l.dispose()}}}var ie={east:29,span:.9,rise:.68,forward:.526,lip:{x:32,y:6.03,z:-13.65,width:7.5},cliffs:[[17.6,-22,9.33,8.35,9.72,.12,-.05],[25,-18.05,3.26,5.85,7.36,-.07,-.06],[38.4,-18.75,2.8,6,7.42,.09,-.06],[28.5,-29.3,17,7.3,12.6,.12,-.16],[3.1,-19.5,11.4,9.5,7.34,-.03,.22],[7.6,-15.1,7.1,4.7,3.4,.15,-.14],[-13.7,-16,11.7,10.3,11.4,.14,-.29],[-15.6,-2.6,6.45,10.6,7.8,-.17,-.27],[-20.3,9,10.4,13.1,9.1,-.08,.02],[-18.8,20.2,8.4,11.5,6.25,.25,-.086],[-27.5,4.2,11.5,24.5,12.7,-.18,.12],[-20.5,28.2,8.6,8.4,3.75,.29,-.16],[81.4,-15.9,3.3,3.9,4.6,-.2,-.25,.04],[75.4,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[78.9,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[82.5,-13.6,2.5,2.1,1.6,-.2,-.2,.05,`stone`],[84.9,-13.1,1.32,1.1,.42,.3,-.24,.05,`stone`],[20.4,-13.4,3.3,2.22,2.25,.28,.42,0,`stone`],[23.9,-14.1,2.56,1.56,1.21,.06,-.25,0,`stone`],[40.7,-10.65,2.59,1.54,1.11,-.26,.24,0,`stone`],[-10.65,3,2.6,4.3,2.76,.18,-.21,0,`stone`],[-11.2,6.3,2.45,2.57,3.41,-.49,-.41,0,`stone`],[-10.2,8.3,1.31,1.63,.65,-.27,-.23,0,`stone`],[-11.4,17.3,2.86,3.51,2.64,.51,.22,0,`stone`],[-9.88,20.6,1.31,2.32,1.48,.45,-.11,0,`stone`]],islands:[[61.4,-15.75,2.76,2.31,1.42,.19,-.24,.29],[63.4,-15.1,1.49,1.41,.63,-.15,-.13,.29,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[91,-26.3,2.9,3.25,2.4,.1,-.11,.38],[82,-35,6.1,4.1,3.1,.02,-.21,.43],[-19,-34,24,16,19,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]]};function ae(e=!1,t=null){if(t===`valley`)return re(e);let n=new c,r=new c;n.name=e?`Orchard Jade / coast`:`Apricot Daylight / coast`;let{banks:a,shade:o}=$(e),s=p(e),l=h(s,ie);l.add(m(l,s));for(let e of l.children)e.raycast=()=>{};r.position.y=W-b,a.position.y=-r.position.y;let u=g(a,l);return e&&(u.surface.material.defines.ORCHARD_WATER=1),r.add(a,l,u.group),n.add(r),{group:n,update:u.update,dispose(){n.removeFromParent(),n.clear(),a.geometry.dispose(),a.material.dispose(),o.dispose(),s.dispose();for(let e of l.children)e instanceof i&&e.geometry.dispose();u.dispose()}}}export{ae as t};