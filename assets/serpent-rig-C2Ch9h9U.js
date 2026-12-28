//# allFunctionsCalledOnLoad
import{s as e}from"./three.module-DywH7xFp.js";import{$r as t,Lt as n,Rt as r,ar as i,fa as a,ft as o,io as s,j as c,qt as l,ro as u,rr as d,sr as f,tr as p}from"./three.core-DYovrwfO.js";import{r as m}from"./far-shapes-CqHKmHWH.js";function h(e,t,n={}){let r=e,i=new r.Group,a={value:new r.Vector3(0,1,1)};i.userData.tick=e=>{a.value.x=e,a.value.z=1+.042*Math.sin(e*1.83)+.018*Math.sin(e*3.1)},Object.defineProperty(i.userData,"heat",{enumerable:!0,get:()=>a.value.y,set:e=>{a.value.y=r.MathUtils.clamp(e,0,2)}});function o(e,t,n,r,i,o){return e.customProgramCacheKey=()=>`ray-glass-1-`+t,e.onBeforeCompile=e=>{e.uniforms.rayDrive=a;let s=`uniform vec3 rayDrive;
`+n+`
`;e.vertexShader=(t===`skin`?`attribute vec4 flow;`:`attribute float charge;`)+s+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
`+r),e.fragmentShader=s+i+`
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,o),(t===`well`||t===`cut`)&&(e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight=totalEmissiveRadiance;
#include <opaque_fragment>`))},e}let s=`
    float rayPower(){
      return rayDrive.y*rayDrive.z;
    }
  `,c=o(new r.MeshPhysicalMaterial({color:526607,roughness:.197,specularIntensity:.5,anisotropy:.249,specularColor:0xe0eeff,clearcoat:.8,envMapIntensity:.62,clearcoatRoughness:.13}),`skin`,`
    varying vec4 vFlow;
    varying vec3 vGlass;
    varying vec2 vSlant;
  `,`
    vFlow=flow;
    vGlass=position;

    vec3 eyeDir=isOrthographic
      ? vec3(0.,0.,1.)
      : normalize(-mvPosition.xyz);

    vec3 side=eyeDir-vNormal*dot(eyeDir,vNormal);

    vSlant=vec2(
      dot(side,normalize(modelViewMatrix[0].xyz)),
      dot(side,normalize(modelViewMatrix[2].xyz))
    );
  `,s+`
    // Smooth deterministic value noise with four parallel corner hashes.
    float river(vec2 p){
      vec2 k=floor(p), f=fract(p);
      f=f*f*(3.-2.*f);

      vec4 x=fract((k.x+vec4(0,1,0,1))*.1031);
      vec4 y=fract((k.y+vec4(0,0,1,1))*.11369);
      vec4 n=fract((x+y)*(x*y+31.71));
      n=fract(n*(n+18.19));

      return mix(
        mix(n.x,n.y,f.x),
        mix(n.z,n.w,f.x),
        f.y
      );
    }

    // Three advected samples per stream, at two optical depths.
    float glassFlow(vec2 p,float slant){
      p.x-=rayDrive.x*.063;

      float w=river(p*vec2(1.62,2.48))-.5;
      float y=p.y+.18*w+.033*sin(5.1*p.x+7.*p.y+3.*w);

      float a=river(vec2(p.x*1.98,(y+slant*.031)*16.));
      float v=(y+slant*.009+.024*a)*62.;
      float b=river(vec2(p.x*2.125+7.3,v));

      // Remove frequencies that the current pixel cannot resolve.
      float aa=1.-smoothstep(.24,1.1,fwidth(v));
      float soft=1.-smoothstep(
        .31,1.15,fwidth(y)*16.+2.*fwidth(p.x)
      );

      return soft*(
        pow(a,4.)*.045+
        aa*pow(b,8.)*(.16+3.*a*a*a)
      );
    }
  `,`
    float s=vFlow.x;
    float wing=smoothstep(.57,1.02,s);

    float back=glassFlow(
      vec2(4.-vGlass.z,vFlow.z),
      vSlant.x
    );

    // Different portions of the noise field on the two wings.
    float fin=glassFlow(
      vec2(s+step(0.,vGlass.x)*13.31,vFlow.y),
      vSlant.y
    );

    float silk=mix(back,fin,wing)
      *(1.-smoothstep(2.63,3.09,s))
      *smoothstep(.27,.58,vGlass.y)
      *(1.-.72*smoothstep(1.05,1.77,vGlass.z));

    float glow=rayPower();

    totalEmissiveRadiance=(
      vec3(.036,.108,.28)*silk*(1.-.45*wing)
      +glow*vec3(.151,.029,.005)*exp2(-82.*vFlow.w)
    );
  `),l=o(new r.MeshPhysicalMaterial({color:724247,roughness:.29,clearcoat:1,clearcoatRoughness:.235}),`lip`,`varying float vIn;`,`vIn=charge;`,s,`
    totalEmissiveRadiance=rayPower()
      *vec3(.22,.038,.007)*vIn*vIn*vIn;
  `);function u(e){return o(new r.MeshStandardMaterial({color:0,roughness:1,polygonOffset:!e,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),e?`well`:`cut`,`varying float vIn;`,`vIn=charge;`,s,`
      // More heat climbs the ramp (red to orange to yellow) instead of
      // multiplying it, so a dash glows hotter and keeps its colours.
      float hot=rayPower();
      float k=pow(clamp(vIn,0.,1.),1./max(hot,.25));
      vec3 heatColor;

      ${e?`
        // Ember lip, orange wall, yellow floor. The game's Neutral tone
        // mapping washes colours out above 1, so only the floor goes there.
        heatColor=mix(vec3(.10,.008,.001),vec3(.42,.032,.0),smoothstep(0.,.22,k));
        heatColor=mix(heatColor,vec3(.80,.16,.0),smoothstep(.14,.36,k));
        heatColor=mix(heatColor,vec3(.92,.50,.010),smoothstep(.32,.52,k));
        heatColor=mix(heatColor,vec3(1.04,.86,.20),smoothstep(.50,.80,k));
      `:`
        heatColor=mix(vec3(.30,.018,.0),vec3(.82,.125,.0),smoothstep(0.,.34,k));
        heatColor=mix(heatColor,vec3(.98,.62,.012),smoothstep(.34,.96,k));
      `}

      totalEmissiveRadiance=heatColor*min(hot,1.+.12*(hot-1.));
    `)}let d=u(!1),f=u(!0),p=(e,t,n)=>e+(t-e)*n,m=(e,t,n)=>r.MathUtils.smoothstep(n,e,t);function h(e,t){let n=1;for(;n<e.length-1&&t>e[n][0];)n++;let r=e[n-1],i=e[n],a=e[n-2]||r,o=e[n+1]||i,s=i[0]-r[0],c=(t-r[0])/s;return r.slice(1).map((e,t)=>{let n=t+1,l=(i[n]-a[n])/(i[0]-a[0]),u=(o[n]-e)/(o[0]-r[0]);return p(e,i[n],c*c*(3-2*c))+s*c*(1-c)*((1-c)*l-c*u)})}function g(){return{p:[],f:[],c:[]}}function _(e,t,n){let r=e.p.length/3;return e.p.push(...t),n!==void 0&&e.c.push(n),r}function v(e,t,n,r,i,a=!1){a&&([n,i]=[i,n]),t!==n&&n!==r&&r!==t&&e.f.push(t,n,r),t!==r&&r!==i&&i!==t&&e.f.push(t,r,i)}function y(e,t,n,a=i){let o=new r.BufferGeometry;o.setIndex(t.f),o.setAttribute(`position`,new r.Float32BufferAttribute(t.p,3)),t.c.length&&o.setAttribute(`charge`,new r.Float32BufferAttribute(t.c,1)),o.computeVertexNormals();let s=new r.Mesh(o,n);return s.name=e,a.add(s),s}let b=[[0,0,0,1.91,-1.19,.15,.935],[.2,.2,.2,1.89,-1.13,.15,.928],[.4,.4,.4,1.82,-.97,.153,.917],[.56,.56,.56,1.735,-.83,.16,.902],[.68,.68,.68,1.62,-.76,.171,.873],[.8,.8,.8,1.49,-.7,.182,.813],[1,1,1,1.28,-.61,.207,.88],[1.2,1.2,1.2,1.11,-.54,.236,.89],[1.5,1.5,1.5,.9,-.465,.28,.819],[1.72,1.72,1.72,.76,-.45,.32,.782],[1.92,1.92,1.92,.6,-.48,.37,.78],[2.04,2.068,2.02,.472,-.55,.427,.777],[2.16,2.253,2.068,.26,-.64,.505,.826],[2.28,2.407,2.143,.019,-.752,.64,.902],[2.4,2.48,2.176,-.218,-.855,.81,1.005],[2.52,2.5,2.19,-.394,-.955,1.017,1.094],[2.64,2.44,2.173,-.558,-1.034,1.181,1.172],[2.76,2.32,2.111,-.751,-1.059,1.289,1.209]],x=.076,S=new r.Vector3(-.902,.421,-.106).normalize(),C=new r.Vector3(S.y,-S.x,0).normalize(),w=C.clone().cross(S),T=new r.Vector3(2.143,1.2453699999999999,-.971);function E(e,t){let n=Math.PI*(t<=8?t/8:1+(t-8)/4),r=(e-73)*Math.PI/10;return T.clone().addScaledVector(S,x*Math.sin(r)).addScaledVector(w,x*Math.cos(r)*Math.cos(n)).addScaledVector(C,-.076*Math.cos(r)*Math.sin(n)).toArray()}let D=[[.39,.6,.284],[.38,0,.278],[.36,-.6,.264]];function O(e){let[t,n,r,i,a,o]=h(b,e),s=m(.6,.98,e),c=m(.22,.7,e),l=m(0,.203,e),u=.21-.056*l+.025*c,d=[[-1,.017+.039*c,.03],[0,0,u],[1,.017+.039*c,.406-.218*l+.192*c],[2,.063+.052*c,.585-.119*l+.127*c],[3,.166,.763],[4,.32,.891],[5,.526,.98],[6,.74,1],[6.68,.88,.963],[7,.934,.888],[8,1,.49],[9,.934,.213],[10,.636,.055],[11,.27,0],[11.65,.034,.04],[12,0,u],[13,.029,.305]],f=[[-1,.064,.125],[0,0,.355],[1,.035,.544],[2,.123,.625],[3,.267,.669],[4,.438,.78],[5,.609,.936],[6,.783,.958],[6.68,.884,.954],[7,.933,.877],[8,1,.505],[9,.91,.294],[10,.636,.089],[11,.237,0],[11.65,.024,.185],[12,0,.355],[13,.035,.544]];for(let e=0;e<d.length;e++)for(let t=1;t<=2;t++)d[e][t]=p(d[e][t],f[e][t],s);function g(s){let[c,l]=h(d,s),u=m(2.08,2.61,e),f=Math.PI*(s<=8?s/8:1+(s-8)/4);c=p(c,.5-.5*Math.cos(f),u),l=p(l,.5+.5*Math.sin(f),u);let g=p(r,i,c),_=.046*Math.exp(-((e/.12)**2+((g+.76)/.55)**2)),v=.054*Math.exp(-(((e-.768)/.11)**2+((g-1.11)/.44)**2)),y=e>2.08?.024*Math.exp(-(((e-2.413)/.126)**2+((s-4.95)/2.5)**2)):0;return[p(t,n,l)-y,Math.max(.15,p(a,o,l)+(_-v)*l+.087*u*(.5-c)*(r-i)),g]}function _(e){let t=0,n=8;for(let a=0;a<16;a++){let a=(t+n)/2;p(r,i,h(d,a)[0])>e?t=a:n=a}return(t+n)/2}return{at:g,param:_,F:r,B:i}}function k(e,t){let n=O(e);return n.at(n.param(t))[1]}let A=[[.84,1.04,.43,.015],[.92,.77,.26,-.128],[1.04,.563,.132,-.22],[1.2,.43,.054,-.264],[1.38,.374,.043,-.25],[1.64,.35,.072,-.21],[1.8,.296,.056,-.218],[1.96,.204,-.025,-.278],[2.08,.083,-.14,-.38]],j=D.map(([e,t,n],r)=>[e,t,n,k(e,t)+(r===2?.015:.003),(k(e+.05,t)-k(e-.05,t))*7,(k(e,t+.05)-k(e,t-.05))*1.6]),M=O(2.52),N=O(2.56),P=g(),F=[],I=[],L=new Set,R=e=>P.p.slice(3*e,3*e+3),z=[[5,16,2,.464],[22,49,9,.081],[21,51,16,.071],[21,52,23,.057]];function B(e,t,n,r,i){if(t>=12||e>=.84)return;let a=1-m(.64,.84,e),o=.915-.14*e*e;if(e<.2&&t<=6){let r=e/.2,a=t/6;n[1]=p(.294-.024*r*r,.393-.097*r*r,a),n[2]=i-(.046+.005*r*r)*a*a}if(t<=6&&e<=.64)return;let s=e<=.64?R(r[6]):[e,.436+.62*(e-.64),1.53-1.08*(e-.64)];if(t<=6){let r=t/6;n[2]=p(n[2],p(i,s[2],r*r),a),n[1]=p(n[1],p(.298+.29*(e-.64),s[1],r),a);return}let c=(t-6)/6,l=p(s[2],.854,c*(.59+.41*c)),u=(s[2]-l)/(s[2]-.5),d=o-(o-s[1])*(1-u)**3.1-.052*Math.exp(-((e/.115)**2))*Math.sin(Math.PI*c);n[1]=p(n[1],d,a),n[2]=p(n[2],l,a)}for(let e of[1,-1]){let t=e>0?`R`:`L`,n=z.map(g),i=[],a=[],o;for(let t=0;t<=78;t++){let s=Math.min(2.56,t*.04),{at:c,param:l,F:u,B:d}=O(s),f=Array.from({length:48},(e,t)=>t/4),g=new Float64Array(48),y=h(A,r.MathUtils.clamp(s,.84,2.08)),b=[],x=[[0,0]];z.forEach(([e,n,r,i],a)=>{let o=(t-e)/(n-e),s=a?1.52-1.13*o:1,c=1-m(0,5,Math.max(e-t,t-n));if(!c)return;let u=o>0&&o<1?i*s*Math.sin(Math.PI*o)**(a?.78:.86):0,d=a?l(y[a-1]+u):1-u,f=a?l(y[a-1]-u):1+u;x.push([r,p(r/4,d,c)],[r+4,p(r/4+1,f,c)]),o>=0&&o<=1&&b.push([r,o,a])}),t<=16&&x.push([12,4],[28,7]),x.push([32,8]);for(let e=1;e<x.length;e++){let[t,n]=x[e-1],[r,i]=x[e];for(let e=t;e<=r;e++)f[e]=p(n,i,(e-t)/(r-t))}for(let[e,t]of b)for(let n=1;n<4;n++)g[e+n]=.0025*Math.sin(Math.PI*t)*Math.sin(Math.PI*n/4);let C=[];for(let n=0;n<48;n++){if(t<10&&n>28&&n<36)continue;if(t===0&&e<0){C[n]=F[0][n];continue}if(t===78&&n||t>=60&&n<32&&n&1||n&&f[n]===f[n-1]){C[n]=C[n-1];continue}let r=c(f[n]);if(t>=73)r=E(t,f[n]);else if(t>=65){let e=(t-64)/9,i=e*e*(3-2*e),a=E(73,f[n]),o=N.at(f[n]),s=M.at(f[n]);r=a.map((t,n)=>p(o[n],t,i)+e*(1-e)*(7*(1-e)*(o[n]-s[n])-e*(.224*S.getComponent(n))))}if(s<.84&&n>=12&&n<=32){let e=1-m(.64,.84,s),t=d+.012+.05*(1-m(.375,.62,s)),i=n<=28?p(.854,t,(n-12)/16):p(t,d,Math.sin((n-28)*Math.PI/8));r[2]=p(r[2],i,e),n<28&&(r[1]=p(r[1],c(l(i))[1],e))}s<.84&&B(s,n,r,C,u),r[1]-=g[n],r[0]*=e,C[n]=_(P,r)}if(e>0?F.push(C):C.forEach((e,n)=>I[e]=F[t][n]),o)for(let t=0;t<48;t++){let n=(t+1)%48;o[t]!=null&&o[n]!=null&&v(P,o[t],C[t],C[n],o[n],e<0)}for(let[t,r,i]of b){let o=n[i],s=[];for(let n=0;n<=4;n++){L.add(C[t+n]);let c=(1-Math.abs(n-2)/2)*Math.min(1,1.23*Math.sin(Math.PI*r)**.38);s[n]=n&&C[t+n]===C[t+n-1]?s[n-1]:_(o,R(C[t+n]),c),n&&a[i]&&v(o,a[i][n-1],s[n-1],s[n],a[i][n],e<0)}a[i]=s}t<=10&&i.push(C),o=C}n.forEach((e,n)=>y(n?`rib-`+t+n:`eye-`+t,e,d));let s=[...i.map(e=>e[28]),...i[10].slice(29,36),...i.reverse().map(e=>e[36])],c=s.map(R);for(let t=1;t<=24;t++){let n=t/24,r=1-n,i=Math.exp(-10*n),a=r*(.105+.182*i+.09*Math.exp(-4*n))+.012*n,o=r*(.099+.13*i)+.011*n,l=[];for(let s=0;s<=28;s++){if(t===24&&s){l[s]=l[0];continue}if(e<0&&(s===0||s===28)){l[s]=F[78+t][s];continue}let[u,d,f]=c[s],m=Math.PI*s/28;l[s]=_(P,[p(s===28?0:e*a*Math.sin(m),u*r,i),t===24?.527:p(.527+o*Math.cos(m),d,i),t===24?-3.62000176:p(-.947,-3.62,n)+(f+.947)*i])}for(let t=0;t<28;t++)v(P,s[t],l[t],l[t+1],s[t+1],e>0);e>0?F.push(l):l.forEach((e,n)=>I[e]=F[78+t][n]),s=l}}let{p:V,f:H}=P,U=Array.from({length:V.length/3},()=>[]);for(let e=0;e<H.length;e+=3)for(let t=0;t<3;t++)U[H[e+t]].push(H[e+(t+1)%3]);function W(e,t,n,r,i){let a=U[t],o=3*t;for(let t=0;t<3;t++){let s=0;for(let n of a)s+=e[n*3+t];V[o+t]=p(e[o+t],s/a.length,n*(t===0?r:t===2?i:1))}}for(let e=0;e<4;e++){let e=V.slice();for(let t=0;t<V.length;t+=3){let n=Math.abs(e[t]),r=-e[t+2];if(r<.69||n>.61||r>1.6)continue;let i=.66*m(.72,.93,r)*(1-m(.45,.61,n)),a=U[t/3].length;W(e,t/3,i*a/(1+a),1,1),Math.abs(V[t])<1e-8&&(V[t]=0)}}for(let e=0;e<7;e++){let e=V.slice();for(let t=0;t<68;t++){let n=t*.04;for(let r=0;r<48;r++){let i=F[t][r];if(i==null||L.has(i)||i===F[t][r-1])continue;let a=e[3*i+2],o=(1-m(.62,.95,n))*m(.55,1.26,a),s=m(.52,.75,n)*(1-m(.92,1.29,n)),c=m(1.76,2.1,n)*(1-m(2.4,2.7,n)),l=Math.max(.44*o,.74*s,.55*c);r>33&&t<42||l&&W(e,i,l,c,Math.min(1,Math.min(r,48-r,Math.abs(r-32))*.4))}}I.forEach((e,t)=>{for(let n=0;n<3;n++)V[t*3+n]=V[e*3+n]*(n?1:-1)})}let G=0;for(let e=0;e<V.length;e+=3)G=Math.max(G,V[e]);for(let e=0;e<V.length;e+=3)V[e]*=p(1,2.5/G,m(2.25,2.48,Math.abs(V[e])));let K=0;for(let e=1;e<V.length;e+=3)K=Math.max(K,V[e]);for(let e=1;e<V.length;e+=3)V[e]+=(1.32136679-K)*m(1,1.25,V[e]);let q=new Map;for(let e=0;e<=20;e++)for(let t=9;t<=32;t++){let n=F[e][t];if(n==null)continue;let r=3*n,i=V[r],a=V[r+2],o=V[r+1],s=0,c=0,l=0;for(let[e,r,o,u,d,f]of j){let p=Math.hypot(i-e,a-r)/o,h=u+d*(i-e)+f*(a-r),g=(1-m(1.045,1.77,p))*(1-m(.678,.831,i)),_=r<0?1-m(28.7,32,t):1,v=g*_/(.01+p**11);s+=v*(h+.021-.004*(p-1)),c+=v,l=Math.max(l,g*_),p<.741&&q.set(n,.145*(1-m(.421,.741,p)))}c&&(V[r+1]=p(o,s/c,l))}let ee=[];for(let[e,t,n,r,i,a]of j)for(let o=0;o<40;o++){let s=o*Math.PI/20,c=e+1.02*n*Math.cos(s),l=t+1.02*n*Math.sin(s),u=r+i*(c-e)+a*(l-t)+.019;for(let e=0;e<H.length&&H[e]<=F[22][0];e+=3){let t=3*H[e],n=3*H[e+1],r=3*H[e+2];if(Math.abs(V[t]-c)>.06||V[t+1]<.5)continue;let i=V[n]-V[t],a=V[n+2]-V[t+2],o=V[r]-V[t],s=V[r+2]-V[t+2],d=i*s-a*o;if(d>=-1e-8)continue;let f=((c-V[t])*s-(l-V[t+2])*o)/d,p=(i*(l-V[t+2])-a*(c-V[t]))/d;if(!(f<0||p<0||f+p>1)){ee.push([u,t+1,n+1,r+1,1-f-p,f,p]);break}}}for(let e=0;e<3;e++)for(let[e,t,n,r,i,a,o]of ee){let s=.87*(e-V[t]*i-V[n]*a-V[r]*o);V[t]+=s*i,V[n]+=s*a,V[r]+=s*o}I.forEach((e,t)=>{V[t*3+1]=V[e*3+1]});let J=y(`skin`,P,c).geometry,{position:Y,normal:X}=J.attributes;for(let e=0;e<6;e++){let e=X.array.slice(),t=new r.Vector3;for(let n=0;n<U.length;n++){let r=3*n;if(V[r+2]<-1.4)continue;let i=.72*(1-m(1.04,1.34,V[r+1])),a=0;t.set(0,0,0);for(let i of U[n]){let n=3*i,o=1/(1+210*((V[r]-V[n])**2+(V[r+1]-V[n+1])**2+(V[r+2]-V[n+2])**2));t.x+=o*e[n],t.y+=o*e[n+1],t.z+=o*e[n+2],a+=o}t.multiplyScalar(i/a),t.x+=(1-i)*e[r],t.y+=(1-i)*e[r+1],t.z+=(1-i)*e[r+2],t.normalize().toArray(X.array,r)}}let Z=new r.Vector3,Q=new r.Vector3;for(let e=0;e<Y.count;e++){let t=V[3*e],n=V[3*e+1],r=V[3*e+2];if(t<0||r<.92)continue;let i=m(.92,1.42,r)*(1-m(.52,.79,t))*m(.165,.295,n);if(i>0){let a=t/.1;Z.set(1.28*t-.106*a*Math.exp(.5-.5*a*a),3.12*(n-.236),r-.61).normalize(),Q.fromBufferAttribute(X,e).lerp(Z,i).normalize().toArray(X.array,3*e)}}for(let e=69;e<=78;e++)for(let t of F[e])Z.fromBufferAttribute(Y,t).sub(T),e<73&&Z.addScaledVector(S,-Z.dot(S)),Q.fromBufferAttribute(X,t).lerp(Z.normalize(),m(68,73,e)).normalize().toArray(X.array,3*t);let te=X.clone();I.forEach((e,t)=>{q.has(e)&&q.set(t,q.get(e))});for(let[e,t]of q)Y.setY(e,Y.getY(e)-t);J.computeVertexNormals();for(let e=0;e<Y.count;e++)q.has(e)||X.copyAt(e,te,e);I.forEach((e,t)=>X.setXYZ(t,t===e?0:-X.getX(e),X.getY(e),X.getZ(e))),J.computeBoundingBox();let $=new r.BufferAttribute(new Float32Array(4*Y.count),4),ne=[...L].map(R).filter(e=>e[0]>0);for(let e=0;e<Y.count;e++){let[t,n,r]=R(e),i=t*(1+.56*m(.78,1.85,r)),a=.14**2;for(let[e,n,a]of D){let o=Math.abs(t)-e;i-=Math.sign(t)*.92*o*m(0,.23,Math.abs(t))*Math.exp(-(o*o+(r-n)**2)/(1.48*a*a))}if(t>0&&n>.2&&r>-.54&&t<2.24)for(let e of ne)Math.abs(t-e[0])<.14&&(a=Math.min(a,(t-e[0])**2+(n-e[1])**2+(r-e[2])**2));$.setXYZW(e,0,r,i,Math.sqrt(a))}F.slice(0,79).forEach((e,t)=>{let n=t*.04,i=h(b,Math.min(n,2.56))[2],a=h(A,r.MathUtils.clamp(n,.84,2.08))[1];e.forEach((e,t)=>{let[,r,o]=R(e),s=o-p(1.32-1.05*n,a,m(.68,1.26,n)),c=m(.04,.64,s),l=.64+.81*(o-i)-.37*(r-.52),u=p(s,l,c),d=Math.PI*(t<=32?t/32:1+(t-32)/16);$.setXY(e,n,p(u,.49*Math.cos(d),m(1.76,2.29,n)))})}),I.forEach((e,t)=>$.setXYZW(t,$.getX(e),$.getY(e),-$.getZ(e),$.getW(e))),J.setAttribute(`flow`,$);let re=new r.BufferAttribute(new Float32Array(4*Y.count),4);for(let e=0;e<Y.count;e++){let t=$.getX(e),n=.21+1.11*m(.42,1.53,t)-2.46*m(1.81,2.93,t);Q.fromBufferAttribute(X,e),Z.set(r.MathUtils.clamp(V[3*e]*4,-1,1)*Math.sin(n),.92*m(1.81,2.53,t),-Math.cos(n)),Z.addScaledVector(Q,-Z.dot(Q)).normalize(),re.setXYZW(e,Z.x,Z.y,Z.z,1)}J.setAttribute(`tangent`,re);for(let e of[1,-1])j.forEach(([t,n,r,i,a,o],s)=>{let c=g(),u=g();function d(s,c){let l;for(let[d,f]of c){let c=[];for(let l=0;l<32;l++){if(!d&&l){c[l]=c[0];continue}let p=2*Math.PI*l/32,h=r*d*Math.cos(p),g=r*d*Math.sin(p),v=i+a*h+o*g;c[l]=_(s,[e*(t+h),v+f,n+g],s===u?1-d/.776:1-m(.777,.902,d))}if(l)for(let t=0;t<32;t++){let n=(t+1)%32;v(s,l[t],c[t],c[n],l[n],e<0)}l=c}}d(c,[[1.015,-.075],[1.025,.012],[1,.039],[.958,.067],[.878,.089],[.812,.083],[.776,.068]]),d(u,[[.776,.068],[.728,.048],[.65,.022],[.52,-.014],[.3,-.051],[0,-.068]]);let p=y(`vent-`+(e>0?`R`:`L`)+(s+1),c,l);y(p.name+`-bowl`,u,f,p)});return i}var g=()=>({beat:0,beatAt:0,left:0,right:0,ripple:0,rippleAt:0,sweep:0,stretch:1,tailUp:0,tailSide:0}),_=`
uniform vec4 rayWing, rayEdge, rayTail;
vec3 rayBend(vec3 p) {
  float side = p.x < 0. ? -1. : 1., d = max(0., abs(p.x) - .5), thin = inversesqrt(rayEdge.w);
  p.z *= rayEdge.w; p.x *= thin; d *= thin;
  float k = rayWing.x * sin(rayWing.y - 1.05 * d + .35 * p.z) + (side < 0. ? rayWing.w : rayWing.z);
  k += step(abs(k), 1e-3) * 2e-3;
  float h = p.y - .75 + rayEdge.x * smoothstep(.25, 2.1, d) * sin(rayEdge.y + 2.5 * p.z);
  if (d > 0.) {
    float a = k * d;
    p.x = side * (.5 * thin + sin(a) / k - h * sin(a));
    p.y = .75 + (1. - cos(a)) / k + h * cos(a);
    p.x -= side * rayEdge.z * d * .42;
    p.z -= rayEdge.z * d * .75;
  }
  float t = max(0., -p.z - .9);
  if (t > 0.) {
    float u = rayTail.x + step(abs(rayTail.x), 1e-3) * 2e-3, v = rayTail.y + step(abs(rayTail.y), 1e-3) * 2e-3;
    float a = u * t, y = p.y - .5, back = sin(a) / u - y * sin(a), b = v * back, x = p.x;
    p.y = .5 + (1. - cos(a)) / u + y * cos(a);
    p.x = (1. - cos(b)) / v + x * cos(b);
    p.z = -.9 - sin(b) / v + x * sin(b);
  }
  return p;
}
`,v=`#include <beginnormal_vertex>
{
  vec3 rn = objectNormal, ra = normalize(abs(rn.y) < .9 ? cross(rn, vec3(0., 1., 0.)) : cross(rn, vec3(1., 0., 0.))), rb = cross(rn, ra);
  vec3 r0 = rayBend(position);
  objectNormal = normalize(cross(rayBend(position + ra * .012) - r0, rayBend(position + rb * .012) - r0));
  #ifdef USE_TANGENT
    objectTangent = normalize(rayBend(position + tangent.xyz * .012) - r0);
  #endif
}`,y=class{root;wing={value:new s};edge={value:new s(0,0,0,1)};tail={value:new s};constructor(){this.root=h(e,null,{});let t=(e,t)=>{Object.assign(e.uniforms,{rayWing:this.wing,rayEdge:this.edge,rayTail:this.tail}),e.vertexShader=_+(t?e.vertexShader.replace(`#include <beginnormal_vertex>`,v):e.vertexShader).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = rayBend(position);`)},n=new f;n.onBeforeCompile=e=>t(e,!1),n.customProgramCacheKey=()=>`ray-shadow`;let r=new Set;this.root.traverse(e=>{if(e instanceof i){e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e.customDepthMaterial=n;for(let n of[e.material].flat()){if(r.has(n))continue;r.add(n);let e=n.onBeforeCompile,i=n.customProgramCacheKey();n.onBeforeCompile=(r,i)=>{e.call(n,r,i),t(r,!0)},n.customProgramCacheKey=()=>i+`-bent`}}})}bend(e){this.wing.value.set(e.beat,e.beatAt,e.left,e.right),this.edge.value.set(e.ripple,e.rippleAt,e.sweep,e.stretch),this.tail.value.set(e.tailUp,e.tailSide,0,0)}glow(e,t=1){this.root.userData.heat=t,this.root.userData.tick(e)}};function b(e,t,n={}){let r=e,i=r.Vector3,a=new r.Group,{PI:o,sin:s,cos:c,abs:l,sqrt:u,exp:d,floor:f,min:p,max:m}=Math,h=2*o,g=h/5,_=(e,t,n)=>e+(t-e)*n,v=e=>p(1,m(0,e));function y(e){return e=v(e),e*e*(3-2*e)}let b=(e,t)=>e+`-`+String(t+1).padStart(2,`0`),x={value:new r.Vector2(0,1)};a.userData.tick=e=>{x.value.x=e},Object.defineProperty(a.userData,"heat",{enumerable:!0,get:()=>x.value.y,set:e=>{x.value.y=m(0,p(2,e))}});function S(e,t){let n=new r.MeshPhysicalMaterial({color:592403,roughness:.295,metalness:.28,clearcoat:1,clearcoatRoughness:.236});return n.customProgramCacheKey=()=>`serpent-glass-2-`+e,n.onBeforeCompile=n=>{n.uniforms.gooState=x,n.vertexShader=`attribute vec4 goo; varying vec4 vGoo;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGoo=goo;`),n.fragmentShader=`
    varying vec4 vGoo;
    uniform vec2 gooState;

    #define clockG gooState.x
    #define heatG gooState.y

    float pulseG(float a) {
      float p=.5+.5*cos(a-1.42*clockG);
      return p*p*p;
    }

    vec3 coal(float t) {
      vec3 r=mix(
        vec3(.006,.0003,0.),
        vec3(.35,.02,0.),
        smoothstep(0.,.32,t)
      );
      r=mix(r,vec3(.95,.22,.02),smoothstep(.32,.68,t));
      return mix(r,vec3(1.,.62,.12),smoothstep(.68,1.,t));
    }

    vec3 hashG(float k) {
      vec3 h=fract(k*vec3(.1031,.11369,.13787));
      h+=dot(h,h.yzx+19.19);
      return fract((h.xxy+h.yzz)*h.zyx);
    }

    float fogG(vec2 p) {
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);

      vec4 h=fract(
        (dot(i,vec2(1.,71.))+vec4(0.,1.,71.,72.))*.1031
      );

      h*=h+33.33;
      h=fract(h*(h+h));

      return mix(
        mix(h.x,h.y,f.x),
        mix(h.z,h.w,f.x),
        f.y
      )-.5;
    }

    // Two scales of winding fibres under the clear coat.
    // The finer layer disappears as its screen footprint grows.
    float silk(float x,float y,float seed,float footprint) {
      vec2 p=vec2(x-.048*clockG,y+seed*3.71);

      float n=fogG(p*vec2(.72,2.1));
      float m=fogG(p*vec2(1.41,4.7)+11.6);

      float a=y+.235*n+.065*m
              +.065*sin(x*1.42+seed+.13*clockG);

      float wisps=fogG(vec2(.56*p.x,7.*a+seed));

      float d=abs(fract(a*3.1+.08*wisps+seed*.8)-.5);
      float e=abs(fract(a*5.9+.62*m+seed)-.5);

      footprint=max(footprint,fwidth(a));

      float fade=1.-smoothstep(.035,.138,footprint);

      return (.15+1.35*smoothstep(-.3,.47,wisps))*
        (.165*exp(-19.*d*d)+fade*(
          .84*exp(-450.*d*d)
          +.34*exp(-280.*e*e)
          *(1.-smoothstep(.012,.06,footprint))
        ));
    }
  `+(e===`petal`?`
    vec3 veins(float x,float v,float seed,bool smallG,float widthG) {
      float countG=smallG ? 3. : 3.+floor(mod(seed,3.));
      float reach=smallG ? .44 : .624;
      float u=max(x,0.)/reach;
      float growth=.54+.46*heatG;

      float y=.5*(1.+v)*countG;

      vec2 p=vec2(x*6.8+seed*1.33,y*1.19+seed);

      y+=(.31*fogG(p)+.095*fogG(2.65*p+8.7))
         *(.36+smoothstep(0.,.32,u));

      float aa=max(.005,.24*widthG*countG);
      float beat=pulseG(14.*x+seed*2.7);

      float lava=0., halo=0.;

      for(int j=0;j<5;j++) {
        float i=float(j);

        if(i>=countG) break;
        float win=1.-smoothstep(1.05,1.5,abs(y-i-.5));
        if(win<=0.) continue;

        vec3 h=hashG(71.*seed+13.*i+7.);
        float signG=h.x>.5 ? 1. : -1.;

        float leader=1.-smoothstep(
          .01,.37,abs((i+.5)/countG-.5)
        );

        float t=u/(.67+.28*h.y+.16*leader);

        // Independent, curved primary vessel.
        float trunk=i+.5+.34*(h.x-.5)
                    +.16*sin(5.5*t+15.*h.z)
                    +.06*sin(12.4*t+9.*h.y);

        // Two primary forks and a daughter of the first fork.
        float a=max(0.,t-.14-.24*h.z);
        float b=max(0.,t-.37-.21*h.x);
        float c=max(0.,a-.15-.14*h.y);

        float fork=signG*a*(
          2.36-1.61*a+.42*sin(9.*a+9.*h.y)
        );

        float spur=signG*b*(
          2.25-1.54*b+.43*sin(11.*b+7.*h.z)
        );

        vec4 paths=trunk+vec4(
          0.,
          fork,
          -spur,
          fork-signG*c*1.83
        );

        vec4 age=vec4(
          t,
          a/(.34+.23*h.y),
          b/(.39+.2*h.z),
          c/.27
        )/growth;

        age=max(age,.88*age.x);

        vec4 sizeG=vec4(1.,.60,.53,.32)
          *(1.-smoothstep(.08,1.04,age));

        // The small flowers have simpler vascular trees.
        if(smallG) sizeG.zw=vec2(0.);

        float powerG=.64+.43*h.z+.76*leader;

        vec4 r=(smallG ? .225 : .182)
          *powerG*sizeG*(1.-.51*min(1.,age.x));

        vec4 d=abs(y-paths);

        vec4 visible=smoothstep(
          0.,.045,vec4(1.,a,b,c)
        )*win;

        visible*=1.-smoothstep(.8,1.12,age);

        // Narrow luminous cores and wider, softer tissue glow.
        vec4 core=(1.-smoothstep(r*.16,r+aa,d))
          *min(vec4(1.),r/aa)*visible;

        vec4 haze=exp(-d/(.069+1.91*r))*visible*sizeG;

        float g=max(
          max(haze.x,haze.y),
          max(haze.z,haze.w)
        );

        g=.84*g+.185*dot(haze,vec4(.94,.8,.67,.5));

        float peak=max(
          max(core.x,.83*core.y),
          max(.78*core.z,.61*core.w)
        );

        halo=max(halo,min(1.2,g*(.62+.42*powerG)));

        lava=max(
          lava,
          peak*(.73+.20*powerG)
          *(1.-.82*smoothstep(.04,1.,age.x))
        );
      }

      float flesh=(1.-smoothstep(.0,.78,u/growth))
        *(.81+.19*cos(y*6.28));

      float baseG=1.-smoothstep(0.,.24,x);

      float temp=.134*flesh+.085*baseG
                +.47*halo+lava*(.43+.235*beat);

      temp*=smallG ? .81 : 1.;
      temp*=.26+.74*min(heatG,1.)+.32*max(heatG-1.,0.);

      vec3 hot=coal(temp*(.98+.035*sin(1.73*clockG)));

      hot.g*=.47+.53*smoothstep(.25,.68,temp);

      hot+=min(1.,heatG)
        *(flesh+.4*baseG)*vec3(.038,.011,.006);

      return hot*smoothstep(-.1,0.,x)
        *(1.-smoothstep(.96,1.28,u/growth));
    }
  `:``)+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace(`#include <lights_physical_fragment>`,`
          float breathG=.975+.025*sin(1.73*clockG);
          float viewG=abs(dot(normal,normalize(vViewPosition)));

          vec3 fireG=vec3(0.);
          float blueG=0., maskG=0.;

          ${t}

          // Blue fibres participate in the lighting beneath the gloss.
          vec3 fibreG=vec3(.06,.118,.211)
            *blueG*(.58+.42*viewG);

          diffuseColor.rgb+=fibreG;
          totalEmissiveRadiance+=fibreG*.50;

          #include <lights_physical_fragment>
        `).replace(`#include <opaque_fragment>`,`
          // Keep the fire within the linear colour budget.
          outgoingLight=outgoingLight*(1.-maskG)
            +clamp(fireG,0.,1.);

          #include <opaque_fragment>
        `)},n}let C=S(`body`,`
    float s=vGoo.x;
    float rib=atan(vGoo.z,vGoo.y)*1.59154943;
    float f=length(fwidth(vGoo.yz))*1.59155;
    float q=fract(rib);

    blueG=.83*silk(s,q,10.+floor(rib),f)
      *smoothstep(0.,.24,min(q,1.-q));

    float glow=vGoo.w*(.73+.27*pulseG(s*1.14));

    fireG=vec3(.31,.076,.013)*glow*heatG*breathG;
  `),w=S(`seam`,`
    float d=abs(vGoo.y), t=vGoo.z;
    float p=pulseG(vGoo.x*1.14);
    float core=1.-smoothstep(.16,1.,d);

    float T=.51+.41*core+.16*p+.05*sin(.9*vGoo.x);

    fireG=coal(
      T*min(1.37,.245+.755*heatG)*breathG
    )*smoothstep(0.,.27,t);

    maskG=.86*smoothstep(0.,.18,t);
  `),T=S(`petal`,`
    float x=vGoo.x, y=vGoo.y;
    float id=floor(abs(vGoo.z)+.5);
    float seamG=clamp(4.*(abs(vGoo.z)-id),0.,1.);

    bool mini=vGoo.z<0.;

    float inside=smoothstep(.04,1.,vGoo.w);
    float f=fwidth(y);

    blueG=.80*silk(x*9.,y,id,f)
      *(1.-inside)*(1.-smoothstep(.69,.97,x));

    vec3 net=vec3(0.);

    if(inside>0. && x>-.1)
      net=veins(x,y,id*1.37+6.6,mini,f);

    float joint=seamG
      *(1.-smoothstep(.0,.062,vGoo.w))
      *smoothstep(.925,1.,abs(y));

    fireG=inside*net
      +joint*coal(.56+.1*pulseG(12.*x)+.35*(heatG-1.));

    float backG=(1.-inside)
      *smoothstep(.74,1.,abs(y))
      *(1.-smoothstep(.05,.46,x));

    fireG+=vec3(.072,.009,.002)*backG
      *smoothstep(mini ? 0. : -.15,.07,x)*heatG;

    maskG=.96*inside*(1.-smoothstep(.10,.56,x));
  `),E=S(`throat`,`
    float u=vGoo.x;
    float roll=.5-.5*cos(43.982297*u);

    float T=(.182+.944*u+.107*roll)
      *(.24+.76*min(1.,heatG))
      +.2*max(heatG-1.,0.);

    float mini=vGoo.y;

    float lightG=1.-(.61-.34*u)
      *(1.-roll)*(1.-smoothstep(.79,.99,u));

    vec3 flame=coal((T-.087*mini)*breathG);

    flame.g*=.34+.66*smoothstep(.12,.72,u);
    flame.r+=.13*(1.-u)*min(heatG,1.);

    // Cream is reserved for the bottom of the main throat.
    fireG=lightG*mix(
      flame,
      vec3(1.,.945,.602),
      (1.-mini)*smoothstep(.74,.988,u)
      *smoothstep(.56,1.,heatG)
    );

    maskG=.95;
  `);function D(e,t,n,i,a,o,s=[]){let c=new r.BufferGeometry;c.setAttribute(`position`,new r.Float32BufferAttribute(n,3)),c.setAttribute(`goo`,new r.Float32BufferAttribute(a,4)),c.setIndex(i.concat(s)),c.computeVertexNormals();let l=new r.Mesh(c,o);return l.name=t,e.add(l),c}function O(e,t,n,r,i){e.push(t,n,r),r!==i&&e.push(n,i,r)}let k=n.curve??new r.LineCurve3(new i(0,6,0),new i(0,6,-70)),A=[],j=new r.Quaternion,M=n.up?new i().copy(n.up).normalize():new i(0,1,0);for(let e=0;e<=140;e++){let t=e/140,n=k.getTangentAt(t).clone().normalize().negate();e?M.applyQuaternion(j.setFromUnitVectors(A[e-1].z,n)):(l(M.dot(n))>.99999||!M.lengthSq())&&(M=l(n.x)<.8?new i(1,0,0):new i(0,0,1));let r=M.clone().cross(n).normalize();M=n.clone().cross(r),A.push({o:k.getPointAt(t).clone(),x:r,y:M.clone(),z:n})}let N=[[7,13.5,1,.065],[1,11,3,.083],[5,18,6,.052],[3,15,8,.079],[23,29,0,.063],[15,26,5,.079],[19,34.5,4,.065],[23,33,9,.087],[22,43,7,.074],[33,46,8,.06],[38,54,3,.09],[31,49,6,.057],[49,64,9,.09],[49,62,5,.075],[53,69,2,.076],[55,67,7,.069]],P=[[10,5,1],[14,7,-1],[20,8,-1],[23,6,-1],[25,1,1],[31,5,-1],[39,9,1],[41,5,1],[48,7,-1],[47,2,-1],[55,6,1],[61,4,-1]];function F(e,t){let n=70*e/140,r=A[e],i=t*h/10-g/2,a=(1-c(i))*.5,u=i+y(n/3)*((.29+.063*a)*s(.76*n+.53*s(2*i+.13*n))+.105*s(.43*n-2*i)+.15*s(.21*n+i)+.085*a*s(1.02*n+i)),f=r.y.clone().multiplyScalar(c(u)).addScaledVector(r.x,s(u)),p=n<5?2.63+.33*y(n/5):2.96*((70-n)/65)**.88,m=1-.132*(.5+.5*c(h*t))**1.08+s(o*t)**2*(.014*s(3*i+.87*n)+.007*c(2*h*t+.65*s(n+2*i)));for(let[e,r,i]of P){let a=(n-e)/5;if(l(a)>=1)continue;let o=(t-r+15)%10-5,s=o-i*.87*a,c=d(-2.3*s*s)*y(3*(1-l(a)))*y(3*(.91-l(o)));m=_(m,.86+.18*d(-7*s*s),c)}return{p:r.o.clone().addScaledVector(f,p*m),dir:f}}let I=[],L=[],R=[],z=[],B=[],V=N.map(()=>[]),H=N.map(([e,t,n,r])=>[Math.ceil(e*140/70),f(t*140/70),n,r]);for(let e=0;e<140;e++){let t=70*e/140,n=Array(10).fill(.1),r=[],i=[];H.forEach(([a,c,l,u],d)=>{if(e<a||e>c)return;let f=v(s(o*((e-a)/(c-a))));n[l]=.006+u*f**.68*(1.28+.11*s(1.7*t)),r[l]=e<c,i[l]=f,V[d].push([e*100+l*10,f])});for(let a=0;a<100;a++){let o=Math.round(a/10),u=a-10*o,f=o+(l(u)===1?u*n[o%10]:u*.1),m=F(e,f).p;e||L.push(m.distanceTo(A[0].o)),R.push(...m.toArray());let g=f*h/10;I.push(t,c(g),s(g),(i[o%10]||0)**.6*d(-.51*u*u));let _=e*100+a,v=e*100+(a+1)%100;O(r[o%10]&&(u===-1||u===0)?B:z,_,v,p(_+100,14e3),p(v+100,14e3))}}R.push(...A[140].o.toArray()),I.push(70,1,0,0);let U=D(a,`skin`,R,z.concat(B),I,C);U.setDrawRange(0,z.length),V.forEach((e,t)=>{let n=[],r=[],i=[],o=[];e.forEach(([e,a],s)=>{for(let i=-1;i<=1;i++){let s=e+i+(i<0&&e%100==0?100:0);o.push(s),n.push(...R.slice(3*s,3*s+3)),r.push(I[4*s],i,a,t)}if(s)for(let e=s*3;e<s*3+2;e++)O(i,e-3,e-2,e,e+1)});let s=D(a,b(`crease`,t),n,i,r,w);o.forEach((e,t)=>s.attributes.normal.copyAt(t,U.attributes.normal,e))});let W=[[2.65,0,1.35,0,1,0,2.65,0,0],[2.62,1.9,1.54,4,1,0,2.55,2,-.18],[3.28,3.8,1.72,7.7,1,0,2.86,4,-.23],[4.91,5.48,1.89,9.3,1,0,3.65,6.35,.04],[6.25,7.32,2.39,10.14,.861,-.064,3.99,8.5,.24],[7.56,9.16,3.84,11.44,.522,-.147,3.8,10.5,.18],[8.06,11.38,5.9,12.46,.267,-.048,2.84,12.55,.02],[7.94,13.47,7.02,13.14,.11,.193,1.48,14.4,-.12],[6.86,14.09,6.86,14.09,0,.334,0,15.95,-.14],[5.36,13.95,5.36,13.95,-.084,.326,-1.45,17.4,-.17]];function G(e){let t=p(f(e),7),n=e-t;return W[t].map((e,r)=>{let i=W[m(0,t-1)][r],a=W[t+1][r],o=W[t+2][r];return e+.5*n*(a-i+n*(2*i-5*e+4*a-o+n*(3*(e-a)+o-i)))})}function K(e,t,n){let[r,a,o,l,,u,d,f,p]=G(e),h=t===2||t===3,v=y((e-4.9)/2.1),b=m(0,(e-6.45)/1.55),x=y((e-5.8)/1.22),S=h?.81*u+.51*b**1.65*(1-b)-.076*b**2:u+.102*b**1.38,C=t*g+p*(1-n)+(t<3?1:-1)*n*S,w=h?.34*b**3.6+.084*v:.22*b**2,T=h?1.24*v-.85*b**3.2:.5*b**2+(t===0?1.15*b**3:0),E=_(.9*d,(r+o)/2+.084*x-w,n),D=_(f,(a+l)/2-T+.422*x,n);return new i(E*s(C),E*c(C),D)}let q=[0,1,2,2.55,3,3.66,4.3,4.95,5.5,6,6.4,6.75,7.04,7.31,7.56,7.79,8];function ee(e,t,n,a,o,l){let d=n.z.clone().cross(t),f=l.clone().cross(d),_=new r.Ray,v=new i,y=[],b=new i,x=Math.ceil(a*140/70)+1,S=-a;for(let t=m(0,o-x)*100;t<p(140,o+x+1)*100;t++){let n=new i().fromArray(R,3*t);y.push(n),b.subVectors(n,e);let r=b.dot(l),o=u(m(0,b.lengthSq()-r*r));o<.55*a&&(S=m(S,r-.88*m(0,o-.32*a)))}let C=m(0,y.length-100),w=new Float64Array(4*C);for(let e=0;e<C;e++){let t=(e+1)%100?e+1:e+1-100,n=[y[e],y[t],y[e+100],y[t+100]];v.copy(n[0]).add(n[1]).add(n[2]).add(n[3]).multiplyScalar(.25),v.toArray(w,4*e),w[4*e+3]=(1.001*m(...n.map(e=>e.distanceTo(v)))+1e-5*a)**2}function T(e,t){_.origin.copy(e).addScaledVector(t,a),_.direction.copy(t).negate();let{x:n,y:r,z:i}=_.origin,{x:o,y:s,z:c}=_.direction,l=1.6*a;for(let e=0;e<C;e++){let t=w[4*e]-n,a=w[4*e+1]-r,u=w[4*e+2]-i;if((a*c-u*s)**2+(u*o-t*c)**2+(t*s-a*o)**2>w[4*e+3]*1.001)continue;let d=(e+1)%100?e+1:e+1-100,f=y[e],m=y[d],h=y[e+100],g=y[d+100];(_.intersectTriangle(f,m,h,!0,v)||_.intersectTriangle(m,g,h,!0,v))&&(l=p(l,v.distanceTo(_.origin)))}return _.at(l,e)}let E=p(.415*a,.64*e.distanceTo(n.o));return{base:Array.from({length:50},(r,i)=>{let o=h*i/50-g/2,u=1-.065*c(10*o)+.035*s(3*o),p=e.clone().addScaledVector(d,.32*a*s(o)).addScaledVector(f,.32*a*c(o));return S=m(S,T(p,l).sub(e).dot(l)),T(e.clone().addScaledVector(d,E*u*s(o)).addScaledVector(n.z,a*.46*u*c(o)),t)}),o:e.clone().addScaledVector(l,S-.216*a)}}function J(e,t,n,l,d,f,v){let b=!!v,x=new r.Group,S=l.clone().cross(n).normalize(),C=n.clone().cross(S);x.name=e,x.position.copy(t),x.quaternion.setFromRotationMatrix(new r.Matrix4().makeBasis(S,C,n)),x.scale.set(d,d,d*(b?.71:1)),a.add(x);let w=b?10:20,k=b?6:16,A=b?q.length-1:40,j=w+k+2,M=e=>e*j-(b?p(e,4)*(k+1):0),N=e=>e===A?1:b&&e<4?w+1:j;if(v){let e=x.quaternion.clone().invert();v.forEach(n=>n.sub(t).applyQuaternion(e).divide(x.scale))}for(let t=0;t<5;t++){let a=[],l=[],d=[],E=[],P=b?-(5*Number(e.slice(-2))+t+1):t+1,F=t<3?1:-1,I=t===2||t===3;for(let e=0;e<=A;e++){let n=(e-15)/25,x=b?q[e]:e<15?e/5:3+5*n*(1.4-.4*n),[S,C,T,D,R,z,B,V,H]=G(x),U=y((x-4.9)/2.1),W=y((x-6.1)/1.9),ee=I?.81*z:z,J=y((x-1.1)/3.35),Y=1-y(x/1.6),X=y((x-5.4)/1.46)*y(f/.52),Z=K(x,t,f),Q=K(p(8,x+.01),t,f).sub(K(m(0,x-.01),t,f)).normalize(),te=new r.Quaternion().setFromUnitVectors(new i(0,0,1),Q),$=(8-x)*.565*(.43+.57*y((8-x)/1.95)),ne=g*t+H*(1-f)+F*ee*f*y(x-3);for(let n=0;n<N(e);n++){let r=n<=w,d=r?2*n/w-1:1-2*(n-w-1)/k,E=u(m(0,1-d*d)),O=r?1-.49*J*(1-E):.49*y((x-3)/1.7)*(1-E),A=(.17*c(o*(3.45*d+.22*s(x*1.6+d)))+.03*c(o*5*d))*(1-Y)*(1-y((x-4.9)/2.4))*(1-d**6)*(b?.075:1),j=r?B*(1-.076*(1-E)*(1-Y)):p(T,B*.8),M=_(j,_(T,S,O),f),N=_(V,_(D,C,O),f),z=_(d,s(d*o/2),(.32*J*f+.24*(1-Y))*(r?1:y(x-3))),H=_(B,S*p(1,R),f)/m(.001,_(B,S,f)),G=ne+z*g*.5*H;if(r){if(M+=A,b){let e=1-y((x-1.6)/1.65);M+=e*(2.1-.62*c(h*d+.72*s(2*x))),N+=e*(.56-.55*c(h*d+.72*s(2*x)))}else M+=(L[(20*t+n)%100]-2.65)*Y}else N+=.095*d*d*(1-d*d)*f*y(x-3);let K=U*f;I&&(M+=f*(.1*U-.37*W),N-=.49*K),N-=F*d*K*p(1,8-x)*.56;let q=new i(M*s(G),M*c(G),N);if(b&&r&&e<4){let r=v[(t*w+n)%v.length];e===0?q.copy(r).lerp(new i(0,0,-13),.21):q.lerp(r,[0,.91,.47,.12][e])}if(X){let e=d*(o/2-.055),t=new i(s(e),(r?.96:-.96)*c(e),0);t.applyAxisAngle(new i(0,0,1),-ne).applyQuaternion(te),q.lerp(t.multiplyScalar($).add(Z),X)}a.push(...q.toArray());let ee=y(x/1.36)*y(7.95-x)*(1-f*y((x-1.48)/1.82)),Q=b?.39*y((x-2.92)/.95):1;l.push((x-3)/5,d,P+Math.sign(P)*.25*ee*Q,+!r)}if(e===A)break;for(let t=0;t<(b&&e<4?w:j);t++){let n=M(e),r=M(e+1),i=(t+1)%j;O(t<2||t>=w-2?E:d,n+i,n+t,r+i%N(e+1),r+t%N(e+1))}}let R=D(x,`petal-`+(t+1),a,d,l,T,E);if(b){let e=R.attributes.normal,t=e.array.slice(),n=new i,r=new i;for(let i=1;i<A;i++)for(let a=0;a<N(i);a++){let o=M(i)+a;n.fromArray(t,3*o).multiplyScalar(4),a<N(i-1)&&n.add(r.fromArray(t,3*(M(i-1)+a))),n.add(r.fromArray(t,3*(M(i+1)+a%N(i+1)))),(i>=4||a>0&&a<w)&&(n.add(r.fromArray(t,3*(M(i)+(a+1)%j))),n.add(r.fromArray(t,3*(M(i)+(a+j-1)%j)))),e.setXYZ(o,...n.normalize().toArray())}}else for(let e=0;e<=w;e++){let r=new i().fromBufferAttribute(U.attributes.normal,(20*t+e)%100);R.attributes.normal.setXYZ(e,r.dot(S),r.dot(C),r.dot(n))}}if(b)for(let e=0;e<5;e++){let t=x.children[e].geometry.attributes.normal,n=x.children[(e+1)%5].geometry.attributes.normal;for(let e=0;e<4;e++){let r=M(e),a=r+w,o=new i().fromBufferAttribute(t,a).add(new i().fromBufferAttribute(n,r)).normalize();t.setXYZ(a,o.x,o.y,o.z),n.setXYZ(r,o.x,o.y,o.z)}}let P=[],F=[],I=[],R=b?30:80,z=b?2:4;for(let e=0;e<=7*z;e++){let t=e/(7*z),n=s(o*e/z)**2,r=1.89*(1-.91*t)-.062*n,i=_(6.35,9.3,f),a=i-1.58*t-(b?1.35:i-1.28)*t**9+.085*n;for(let n=0;n<R;n++){let i=h*n/R-g/2+.04*(1-f);P.push(r*s(i),r*c(i)-.59*t,a),F.push(t,+b,0,0);let o=e*R+n,l=e*R+(n+1)%R,u=(7*z+1)*R;O(I,l,o,p(u,l+R),p(u,o+R))}}P.push(0,-.59,P[P.length-1]-.12),F.push(1,+b,0,0),D(x,`throat`,P,I,F,E)}let Y=A[0];return J(`head`,Y.o,Y.z,Y.y,1,v(n.open??1),!1),[[4.1,1,4.5,1],[8.2,9.4,3.25,.04],[13.2,2.4,3.9,.8],[16.4,.74,4.12,1],[21,8.95,2.85,0],[26.5,1.68,3.25,.57],[31,.14,2.55,1],[36.4,2.88,2.25,0],[41.8,1.16,2.56,.91],[47.5,9.31,1.73,.12],[52.4,1.76,1.65,1],[59,.22,1.04,.76]].forEach(([e,t,r,i],a)=>{let o=Math.round(e*140/70),{p:c,dir:l}=F(o,t),u=A[o],d=l.clone().addScaledVector(u.z,.41+.12*s(4*a)).normalize(),f=Array.isArray(n.mawOpen)?n.mawOpen[a]:n.mawOpen,{base:p,o:m}=ee(c,l,u,r,o,d);J(b(`maw`,a),m,d,u.z,r/15.9,v(f??i),p)}),a}var x=[1,1,.04,.8,1,0,.57,1,0,.91,.12,1,.76],S=[4.1,8.2,13.2,16.4,21,26.5,31,36.4,41.8,47.5,52.4,59],C=101,w=6,T=new u,E=`
uniform sampler2D ribs;
uniform float maws[13];
#ifdef OPENS
  attribute vec3 shutAt, shutOut, halfAt, halfOut;
  attribute float maw;
#endif
// The three shapes GPT's code gives a mouth (shut, half, open), one smooth way through them.
vec3 mawWay() { 
  #ifdef OPENS
    float o = maws[int(maw + .5)];
    return vec3(2. * (o - .5) * (o - 1.), 4. * o * (1. - o), 2. * o * (o - .5));
  #else
    return vec3(0., 0., 1.);
  #endif
}
vec3 restAt() {
  #ifdef OPENS
    vec3 k = mawWay(); return shutAt * k.x + halfAt * k.y + position * k.z;
  #else
    return position;
  #endif
}
mat4 rib(float z) {
  float f = clamp(-z / ${70 .toFixed(1)}, 0., 1.) * ${100 .toFixed(1)}, i = min(floor(f), ${99 .toFixed(1)});
  vec4 o = mix(texelFetch(ribs, ivec2(i, 0), 0), texelFetch(ribs, ivec2(i + 1., 0), 0), f - i);
  vec3 x = normalize(mix(texelFetch(ribs, ivec2(i, 1), 0).xyz, texelFetch(ribs, ivec2(i + 1., 1), 0).xyz, f - i));
  vec3 y = normalize(mix(texelFetch(ribs, ivec2(i, 2), 0).xyz, texelFetch(ribs, ivec2(i + 1., 2), 0).xyz, f - i));
  return mat4(vec4(x, 0.), vec4(y, 0.), vec4(cross(x, y), 0.), o);
}
vec3 serpentAt(vec3 p) {
  mat4 r = rib(p.z); float wide = r[3].w;
  return r[3].xyz + r[0].xyz * p.x * wide + r[1].xyz * (p.y - ${w.toFixed(1)}) * wide + r[2].xyz * (p.z - clamp(p.z, -${70 .toFixed(1)}, 0.));
}
`,D=`#include <beginnormal_vertex>
{
  #ifdef OPENS
    vec3 k = mawWay(); objectNormal = shutOut * k.x + halfOut * k.y + objectNormal * k.z;
  #endif
  objectNormal = normalize(mat3(rib(restAt().z)) * objectNormal);
}`,O=class{root=new l;maws=[...x];data=new Float32Array(1212);ribs=new o(this.data,C,3,t,r);model;rib={at:new u,up:new u,wide:1};girth=new Float32Array(C);around=new a;constructor(){this.root.name=`Serpent`;let t=t=>b(e,null,{open:t,mawOpen:t}),n=this.model=t(1),r=[t(0),t(.5)],a={ribs:{value:this.ribs},maws:{value:this.maws}},o=(e,t)=>{Object.assign(e.uniforms,a),e.vertexShader=E+(t?e.vertexShader.replace(`#include <beginnormal_vertex>`,D):e.vertexShader).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = serpentAt(restAt());`)},s=e=>{let t=new f;return e&&(t.defines={OPENS:``}),t.onBeforeCompile=e=>o(e,!1),t.customProgramCacheKey=()=>`serpent-shadow`,t};for(let[e,t]of k(n,r)){let n=t.hasAttribute(`maw`),r=e.onBeforeCompile,a=e.customProgramCacheKey();n&&(e.defines={...e.defines,OPENS:``}),e.onBeforeCompile=(t,n)=>{r.call(e,t,n),o(t,!0)},e.customProgramCacheKey=()=>a+`-bent`;let c=Object.assign(new i(t,e),{boundingSphere:this.around});c.name=`Serpent `+a.split(`-`).pop(),c.receiveShadow=!0,c.raycast=()=>{},c.castShadow=!c.name.endsWith(`seam`),c.customDepthMaterial=s(n),m(c,1,this.nearest);let{array:l}=t.attributes.position;for(let e=0;e<l.length;e+=3){let t=Math.round(p.clamp(-l[e+2]/70,0,1)*100);this.girth[t]=Math.max(this.girth[t],Math.hypot(l[e],l[e+1]-w,Math.max(0,l[e+2])))}this.root.add(c)}this.lay((e,t)=>{t.at.set(0,w,-e)})}nearest=e=>{let{data:t,girth:n}=this,{x:r,y:i,z:a}=this.root.worldToLocal(T.copy(e)),o=1/0;for(let e=0,s=0;e<C;e++,s+=4)o=Math.min(o,Math.hypot(t[s]-r,t[s+1]-i,t[s+2]-a)-n[e]*t[s+3]);return Math.max(0,o)*this.root.matrixWorld.getMaxScaleOnAxis()};lay(e){let{data:t,rib:n}=this,r=Array.from({length:C},()=>new u),i=[];for(let a=0;a<C;a++)n.up.set(0,1,0),n.wide=1,e(a/100*70,n),r[a].copy(n.at),i.push(n.up.clone()),t[a*4+3]=n.wide;let a=new u,o=new u,s=new u(1,0,0);for(let e=0;e<C;e++)a.subVectors(r[Math.max(0,e-1)],r[Math.min(100,e+1)]).normalize(),o.crossVectors(i[e],a),o.lengthSq()<1e-4&&o.crossVectors(s,a),o.normalize(),s.crossVectors(a,o),r[e].toArray(t,e*4),o.toArray(t,(C+e)*4),s.toArray(t,(202+e)*4);this.ribs.needsUpdate=!0,this.around.setFromPoints(r);let c=0;for(let e=0;e<C;e++)c=Math.max(c,r[e].distanceTo(this.around.center)+this.girth[e]*Math.max(1,t[e*4+3]));this.around.radius=c}glow(e,t=1){this.model.userData.heat=t,this.model.userData.tick(e)}};function k(e,[t,r]){let[a,o,s]=[e,t,r].map(e=>{let t=[];return e.updateMatrixWorld(!0),e.traverse(e=>{e instanceof i&&t.push(e)}),t}),l=new Map,f=e.children.filter(e=>!(e instanceof i));return a.forEach((e,t)=>{let n=e.material,r=l.get(n)??[];r.push({mesh:e,shut:o[t],half:s[t],maw:f.indexOf(e.parent)}),l.set(n,r)}),[...l].map(([e,t])=>{let r=t.reduce((e,t)=>e+t.mesh.geometry.attributes.position.count,0),i=t[0].maw>=0,a={position:3,normal:3,goo:4,...i?{shutAt:3,shutOut:3,halfAt:3,halfOut:3,maw:1}:{}},o=Object.fromEntries(Object.entries(a).map(([e,t])=>[e,new Float32Array(r*t)])),s=[],l=new u,f=new d,p=0;for(let e of t){let t=e.mesh.geometry.attributes.position.count,n=(e,n,r)=>{f.getNormalMatrix(e.matrixWorld);for(let i=0;i<t;i++)l.fromBufferAttribute(e.geometry.attributes.position,i).applyMatrix4(e.matrixWorld).toArray(o[n],(p+i)*3),l.fromBufferAttribute(e.geometry.attributes.normal,i).applyMatrix3(f).normalize().toArray(o[r],(p+i)*3)};n(e.mesh,`position`,`normal`),i&&(n(e.shut,`shutAt`,`shutOut`),n(e.half,`halfAt`,`halfOut`),o.maw.fill(e.maw,p,p+t)),o.goo.set(e.mesh.geometry.attributes.goo.array,p*4);let{index:r,drawRange:a}=e.mesh.geometry,c=Math.min(r.count,a.start+a.count);for(let e=a.start;e<c;e++)s.push(r.getX(e)+p);p+=t}let m=new c;for(let[e,t]of Object.entries(a))m.setAttribute(e,new n(o[e],t));return m.setIndex(s),[e,m]})}export{g as a,y as i,S as n,O as r,x as t};