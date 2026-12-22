import{n as e}from"./three.module-CVRIroUv.js";import{$r as t,A as n,Dt as r,Hn as i,Ja as a,Rn as o,U as s,V as c,Wi as l,Yt as u,ar as d,ft as f,jr as p,mt as m,no as h,pr as g,ro as _,tr as v}from"./three.core-DYovrwfO.js";function y(e){e.fragmentShader=`
    uniform sampler2D uLiquid;
    uniform float uGoodClock;
    uniform float uGoodMotion;
    vec4 liquidWeights(vec2 xz,vec2 boxSize){return texture2D(uLiquid,xz/boxSize);}
  `+e.fragmentShader.replace(`vec2 cHash`,`
      float ggHash(vec2 x){return fract(sin(dot(x,vec2(71.37,129.15)))*17251.13);}
      mat2 ggRot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
      float fern(vec2 p){
        vec2 i=floor(p),f=fract(p)-.5;
        float id=ggHash(i);
        vec2 q=ggRot(id*6.283)*f;
        q.x-=.33*q.y*q.y;
        float tip=(1.-smoothstep(.23,.32,abs(q.y)));
        float crown=max(0.,.24*(.38-q.y));
        float spine=(1.-smoothstep(.005,.013,abs(q.x)));
        float barbs=(1.-smoothstep(.035,.19,abs(fract((q.y-abs(q.x)*1.03)*27.)-.5)));
        return tip*max(spine,barbs*(1.-smoothstep(crown*.66,crown+.0001,abs(q.x))))*step(.30,id);
      }
      vec2 cHash`).replace(`if (uFoam > 0.0) {`,`
      vec2 gPos=vBoxPos.xz;
      vec4 good=liquidWeights(gPos,uBox);
      float maxGood=max(good.r,max(good.g,good.b));
      bool activeGoo=maxGood>.055 && maxGood>good.a;
      vec3 goodGlow=vec3(0.);
      // Approximate distance to the rim in world units. The painted
      // shoulder stays the same width as the camera moves in and out.
      float slope=length(vec2(dFdx(vDepth),dFdy(vDepth))) /
                  max(.0001,length(vec2(length(dFdx(gPos)),length(dFdy(gPos)))));
      float margin=max(0.,vDepth-uCut)/max(.009,slope);
      if(activeGoo){
        vec2 p=gPos*.31;
        float t=uGoodClock;
        // Nested curl in world space, not in solver sample space.
        vec2 wind=vec2(snoise(vec3(p*.40,.12*t)),snoise(vec3(p*.40+9.3,.14*t)));
        vec2 fold=vec2(snoise(vec3(p*.82+wind*.82,.09*t)),snoise(vec3(p*.76-wind*1.1,23.2-.08*t)));
        float sw=snoise(vec3(vec2(.88,1.31)*(p*.83+wind*.96+fold*.43),.055*t));
        float lace=sin(sw*15.+fold.x*2.1+.27*t)*.5+.5;
        float band=smoothstep(.12,.53,sw+lace*.075);
        float ink=smoothstep(.32,.68,sw+lace*.035);
        float rim=(1.-smoothstep(.056,.20,vDepth))*(.63+.37*lace);
        if(good.r>=good.g&&good.r>=good.b){
          vec3 pink=vec3(.91,.017,.127), orange=vec3(1.,.23,.022), honey=vec3(1.,.64,.019);
          diffuseColor.rgb=mix(mix(pink,orange,band),honey,ink);
          diffuseColor.rgb=mix(diffuseColor.rgb,orange,.27*rim);
          float heat=.08*uGoodMotion*sin(9.*sw+2.7*t)*smoothstep(.17,.65,ink);
          goodGlow=diffuseColor.rgb * (.07 + .10*ink + heat);
        }else if(good.g>=good.b){
          vec3 teal=vec3(.027,.37,.31), lime=vec3(.42,.70,.043), lemon=vec3(.9,.89,.075);
          diffuseColor.rgb=mix(mix(teal,lime,band),lemon,ink);
          goodGlow=diffuseColor.rgb*(.06+.12*ink);
        }else{
          vec3 pearl=vec3(.71,.775,.98), periwinkle=vec3(.18,.28,.76), ultramarine=vec3(.013,.029,.55);
          diffuseColor.rgb=mix(mix(pearl,periwinkle,smoothstep(.015,.39,sw)),ultramarine,ink);
          float frosted=fern(ggRot(.21)*gPos*.71)*smoothstep(.065,.17,vDepth);
          diffuseColor.rgb=mix(diffuseColor.rgb,pearl,.80*max(rim,frosted));
          goodGlow=diffuseColor.rgb*.05+frosted*.10;
        }
        float shoulder=smoothstep(.02,.47,margin);
        float edgeLight=1.-smoothstep(.035,.145,abs(margin-.28));
        float veinLight=smoothstep(.72,.99,lace)*smoothstep(.03,.78,sw);
        diffuseColor.rgb*=mix(.45,1.,shoulder)*(.91+.09*lace);
        goodGlow+=vec3(.76,.87,.94)*(.24*edgeLight*(.18+.82*lace)+.09*veinLight);
        diffuseColor.a=smoothstep(.011,.026,vDepth);
        sheen=.84+.3*lace;
      }else if (uFoam > 0.0) {`).replace(`float k = uRippleK * smoothstep(0.0, 0.25, vDepth);`,`float k = uRippleK * smoothstep(0.0, 0.25, vDepth) * (activeGoo ? .16 : 1.);`).replace(`totalEmissiveRadiance *= (1.0 - foamK) * glow;`,`if(activeGoo){
        vec3 viewDir=normalize(vViewPosition);
        vec3 lightDir=normalize((viewMatrix*vec4(.47,.81,.35,0.)).xyz);
        float highlight=pow(max(0.,dot(normal,normalize(viewDir+lightDir))),26.);
        float lip=pow(1.-clamp(dot(viewDir,normal),0.,1.),3.);
        totalEmissiveRadiance=goodGlow+vec3(.92,.97,1.)*(highlight*.53+lip*.19);
      }else totalEmissiveRadiance *= (1.0 - foamK) * glow;`)}function b(t,n){t.uniforms.uEnvMin={value:n.min},t.uniforms.uEnvMax={value:n.max},t.uniforms.uEnvCentre={value:n.centre};let r=e.envmap_physical_pars_fragment.replace(`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );`,`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
     {
       vec3 rmax = ( uEnvMax - vEnvWorld ) / reflectVec;
       vec3 rmin = ( uEnvMin - vEnvWorld ) / reflectVec;
       vec3 rf = max( rmax, rmin );
       float fa = min( min( rf.x, rf.y ), rf.z );
       reflectVec = normalize( vEnvWorld + reflectVec * fa - uEnvCentre );
     }`);t.fragmentShader=`uniform vec3 uEnvMin; uniform vec3 uEnvMax; uniform vec3 uEnvCentre; varying vec3 vEnvWorld;
`+t.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,r)}var x=.62,S=.36,C=.46,w=.42,T=v.smoothstep,E={drop:.68,step:.36,wet:.028,full:.23,reach:2.24,neck:.22},D={depth:.32,dent:.19,lip:.096,footprint:2.1,minimum:.73},O={radius:1.38,depth:.39,rise:.075,release:.32,lip:.21},k=class{texture;field;surge={value:new h};w;d;spacing;waves=[];contacts=[];ledges;terrain;depth;lip;displayedLip;front;edgeCount=0;deep;deepCount=0;dirty=!1;lastDirty=!1;constructor(e,n,r){this.w=e,this.d=n,this.spacing=r,this.lip=new Uint8Array(e*n),this.displayedLip=new Float32Array(e*n),this.front=new Int32Array(e*n),this.deep=new Int32Array(e*n),this.field=new Uint8Array(e*n*4),this.texture=new f(this.field,e,n,t,a),this.texture.magFilter=this.texture.minFilter=o,this.texture.needsUpdate=!0}drape(e,t,n,r){if(e!==this.terrain||!this.ledges){this.terrain=e;let t=[],n=(n,r)=>{e[n]>e[r]+.35&&t.push(n,r),e[r]>e[n]+.35&&t.push(r,n)};for(let t=0;t<e.length;t++)t%this.w&&n(t,t-1),t>=this.w&&n(t,t-this.w);this.ledges=new Int32Array(t)}let i=this.ledges;for(let a=0;a<i.length;a+=2){let o=i[a],s=i[a+1];if(n[o]<=.004||n[s]<=.004||r[o]<=0||r[s]<=0)continue;let c=e[o]+r[o]-e[s]-r[s],l=.82*T(Math.min(n[o],n[s]),.004,.045);if(t[s]=Math.max(t[s],e[s]+c*l),c<E.drop)continue;let u=(s-o===1||o-s===1?Math.floor(o/this.w):o%this.w)*this.spacing,d=T(Math.sin(u*2.7+.9*Math.sin(u*1.35))+.34*Math.cos(u*4.83),-.32,1.08);if(!d)continue;let f=E.reach*d;for(let i=1;i*this.spacing<f;i++){let a=s+i*(s-o);if(a<0||a>=e.length||Math.abs(a%this.w-s%this.w)>i||n[a]<E.wet||r[a]<=0||e[a]-e[s]>E.step)break;let c=l*(1-T(i*this.spacing/f,E.neck,1))*T(n[a],E.wet,E.full),u=e[o]+r[o]-e[a]-r[a];t[a]=Math.max(t[a],e[a]+u*c)}}}rollFront(e,t,n,r){if(this.depth=t,this.deepCount=0,this.lip.fill(0),!r)return;let{w:i,d:a,lip:o}=this,s=Math.max(1,Math.round(1.5/this.spacing));for(let r=0;r<t.length;r++){let c=n[r];if(c>D.depth&&t[r]>D.depth&&(this.deep[this.deepCount++]=r),c<=-.1||c>=.77)continue;let l=r%i,u=e[r],d=t[r],f=l>=s&&Math.abs(e[r-s]-u)<.2?t[r-s]:d,p=l+s<i&&Math.abs(e[r+s]-u)<.2?t[r+s]:d,m=r>=i*s&&Math.abs(e[r-i*s]-u)<.2?t[r-i*s]:d,h=r<i*(a-s)&&Math.abs(e[r+i*s]-u)<.2?t[r+i*s]:d,g=T(Math.max(f,p,m,h)-Math.max(0,c),.04,.33)*(1-T(c,.29,.77));g<.004||(o[r]=Math.round(255*g))}}presentFront(e,t){let{displayedLip:n,lip:r,front:i}=this;this.edgeCount=0;for(let a=0;a<e.length;a+=2)for(let o=e[a];o<e[a+1];o++)(n[o]=t===1?r[o]:n[o]+(r[o]-n[o])*t)>=.5&&(i[this.edgeCount++]=o)}impact(e,t,n,r){if(!(n>0)||!Number.isFinite(e+t+n))return;let{w:i,d:a,spacing:o,depth:s,terrain:c}=this,l=Math.floor(e/o),u=Math.floor(t/o),d=u*i+l;if(l<0||l>=i||u<0||u>=a)return;let f=c?.[d]??0,p=0,m=0;if(s&&s[d]<.16){let n=1/0,r=Math.ceil(2.1/o);for(let d=Math.max(0,u-r);d<=Math.min(a-1,u+r);d++)for(let a=Math.max(0,l-r);a<=Math.min(i-1,l+r);a++){let r=d*i+a;if(s[r]<.08||c&&Math.abs(c[r]-f)>.35)continue;let l=(a+.5)*o-e,u=(d+.5)*o-t,h=l*l+u*u;if(h>2.1**2)continue;let g=h+2.7*(1-T(s[r],.08,.38));g>=n||(p=l,m=u,n=g)}if(n===1/0)return}this.waves.length>=32&&this.waves.shift(),this.waves.push({x:e,z:t,dx:p,dz:m,age:0,floor:f,amplitude:(r?.78:1)*(.67+.33*T(n,0,6))})}tear(e,t,n,r){let{w:i,d:a,spacing:o,terrain:s}=this,c=Math.floor(e/o),l=Math.floor(t/o);!Number.isFinite(e+t+n+r)||c<0||c>=i||l<0||l>=a||(this.waves.length>=32&&this.waves.shift(),this.waves.push({x:e,z:t,dx:0,dz:0,age:0,floor:s?.[l*i+c]??0,amplitude:.8,line:{x:n-e,z:r-t}}))}press(e,t,n,r=1){let i=this.contacts[e]??={x:t,z:n,strength:0,held:!1,weight:r};(t-i.x)**2+(n-i.z)**2>O.radius**2&&(i.strength=0),i.x=t,i.z=n,i.held=!0,i.weight=r}bubbleSite(e){return this.deepCount?this.deep[Math.floor(e*this.deepCount)]:-1}dimple(e,t,n,r){this.cup(e,t,Math.max(D.minimum,D.footprint*n),r,D.dent,D.lip)}pressure(e){for(let t of this.contacts)t&&(t.held||t.strength)&&(t.strength=v.clamp(t.strength+(t.held?e/O.rise:-e/O.release),0,1),t.held=!1,this.cup(t.x,t.z,O.radius,t.strength*t.weight,O.depth,O.lip))}cup(e,t,n,r,i,a){let{w:o,d:s,spacing:c,depth:l,field:u}=this;if(!r||!l)return;let d=e/c-.5,f=t/c-.5,p=n/c;for(let e=Math.max(0,Math.ceil(f-p));e<=Math.min(s-1,f+p);e++)for(let t=Math.max(0,Math.ceil(d-p));t<=Math.min(o-1,d+p);t++){let n=e*o+t,s=n*4,c=((t-d)**2+(e-f)**2)/(p*p);if(c>=1||l[n]<=.004)continue;let m=255*r*T(l[n],.004,.32);u[s+2]=Math.max(u[s+2],m*i*(1-c)**3),u[s+1]=Math.max(u[s+1],m*a*4*c*(1-c)),this.dirty=!0}}reset(){this.contacts.length=this.deepCount=0,this.surge.value.set(0,0),this.waves.length=this.edgeCount=0,this.lip.fill(0),this.displayedLip.fill(0),this.field.fill(0),this.dirty=this.lastDirty=!1,this.texture.needsUpdate=!0}begin(e){let{w:t,d:n,spacing:r,field:i}=this;this.lastDirty&&i.fill(0),this.dirty=this.edgeCount>0;for(let e=0;e<this.edgeCount;e++){let t=this.front[e];i[t*4+3]=Math.round(this.displayedLip[t])}this.pressure(e);let a=0;for(let o of this.waves){let s=o.age+=e;if(s>=.92)continue;this.waves[a++]=o;let c=T(s,.16,.89),l=T(s,0,.105),u=o.line,d=u?x:1-.27*T(o.dx**2+o.dz**2,.16,3.8),f=(1.03+.7*T(s,0,.13)-1.23*c)*d,p=(.85-.36*c)*(u?x:1),m=255*o.amplitude*(1-T(s,.17,.92)),h=(o.x+o.dx*l)/r-.5,g=(o.z+o.dz*l)/r-.5,_=(f+p)/r,v=(u?.x??0)/r,y=(u?.z??0)/r,b=v*v+y*y,S=Math.max(0,Math.ceil(h-_+Math.min(0,v))),C=Math.min(t-1,Math.floor(h+_+Math.max(0,v))),w=Math.max(0,Math.ceil(g-_+Math.min(0,y))),E=Math.min(n-1,Math.floor(g+_+Math.max(0,y)));for(let e=w;e<=E;e++)for(let n=S;n<=C;n++){let a=b>0?Math.max(0,Math.min(1,((n-h)*v+(e-g)*y)/b)):0,s=Math.sqrt((n-h-v*a)**2+(e-g-y*a)**2)*r;if(s>f+p)continue;let c=e*t+n,l=c*4;if(this.depth&&this.depth[c]<.003||this.terrain&&Math.abs(this.terrain[c]-o.floor)>.42)continue;let u=m*(1-T(Math.abs(s-f),0,p)),d=m*(1-T(s,0,f));i[l+1]=Math.max(i[l+1],u),i[l+2]=Math.max(i[l+2],d)}this.dirty=!0}this.waves.length=a}crown(e,t,n,r,i){let{field:a,w:o,d:s,spacing:c}=this,l=n/c,u=e/c-.5,d=t/c-.5,f=Math.max(0,Math.ceil(u-l)),p=Math.min(o-1,Math.floor(u+l)),m=Math.max(0,Math.ceil(d-l)),h=Math.min(s-1,Math.floor(d+l));for(let e=m;e<=h;e++)for(let t=f;t<=p;t++){let n=((t-u)**2+(e-d)**2)/(l*l);if(n>=1)continue;let s=(e*o+t)*4,c=(1-n)**2;a[s]=Math.max(a[s],255*r*c*c),a[s+3]=Math.max(a[s+3],88*i*c)}this.dirty=!0}finish(){(this.lastDirty||this.dirty)&&(this.texture.needsUpdate=!0),this.lastDirty=this.dirty}displacement(e,t){let{spacing:n,w:r,d:i,field:a}=this,o=v.clamp(e/n-.5,0,r-1.001),s=v.clamp(t/n-.5,0,i-1.001),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=((l+e)*r+c+t)*4;f+=(a[n+1]*C-a[n+2]*w+a[n+3]*S)*(t?u:1-u)*(e?d:1-d)}return f/255}};function A(e,t,n){let r=e*.36+t*.29+n*.21,i=t*.51-e*.17-n*.29,a=Math.sin(r+Math.sin(i)*1.45),o=Math.cos(i+.65*Math.cos(r*1.3)),s=Math.sin(e*.45-t*.36+a*1.38+o*.72+n*.15);return a*.068+o*.048+(Math.sqrt(s*s+.0225)-.65)*.149}function j(e,t,n,r,i,a,o,s){if(n<=0)return n*4;let c=s?.x??0;r+=s?.y??0;let l=T(Math.sqrt(i*i+a*a),.03,.62),u=1-T(n,.14,.45),d=T(n,.07,.37),f=(1-Math.exp(-n*16))*(.11+u*(.15+.055*Math.sin(e*.96+t*.72+r*.41)+.045*l)),p=Math.min(.58,Math.max(-.58,i))*3.8,m=Math.min(.58,Math.max(-.58,a))*3.8,h=r/3.8%1,g=(h+.5)%1,_=Math.abs(2*h-1),v=A(e-p*h,t-m*h,r)*(1-_)+A(e-p*g,t-m*g,r)*_;return n+f*(1+.28*c*u)+d*v*(1+.64*c)+Math.max(-.7*n,o*(1+.27*c))*T(n,0,.15)}var M=`
  // Warp only the last fraction of a cell. Broad, slow curls break up grid
  // symmetry. Do not bend a cliff or move visible threats to another shelf.
  vec4 bodyAt(vec2 p) {
    vec4 f=field(p);
    if(f.g<=-.15||f.g>=.40)return f;
    vec2 shift=vec2(sin(p.y*1.02+sin(p.x*.62+uTime*.41)),
                    cos(p.x*.93+sin(p.y*.54-uTime*.37)));
    shift+=vec2(.33*sin(p.y*1.63-p.x*.83+uTime*.28),.38*cos(p.x*1.68+p.y*.63+uTime*.34));
    vec4 curled=field(p+shift*.49);
    float amount=smoothstep(-.15,-.02,f.g)*(1.-smoothstep(.13,.40,f.g));
    amount*=1.-smoothstep(.04,.24,abs(curled.r-f.r));
    return mix(f,curled,amount);
  }
`,N=`
  uniform sampler2D uResponse;
  uniform float uTime;
  uniform vec2 uSurge;
  varying vec3 vBoxPos, vEnvWorld;
  varying float vDepth;
  varying vec2 vFlow;
  float fold(vec2 p){
    float t=uTime+uSurge.y;
    float a=dot(p,vec2(.36,.29))+t*.21;
    float b=dot(p,vec2(-.17,.51))-t*.29;
    float lobe=sin(a+sin(b)*1.45);
    float wave=cos(b+.65*cos(a*1.3));
    float dip=sin(dot(p,vec2(.45,-.36))+lobe*1.38+wave*.72+t*.15);
    return lobe*.068+wave*.048+(sqrt(dip*dip+.0225)-.65)*.149;
  }
  float skin(vec2 p, vec4 f) {
    float depth=f.g;
    if(depth<=0.)return f.r+depth*4.;
    float speed=smoothstep(.03,.62,length(f.ba));
    float rim=1.-smoothstep(.14,.45,depth);
    float body=smoothstep(.07,.37,depth);
    float t=uTime+uSurge.y;
    float rolled=(1.-exp(-depth*16.))*(.11+rim*(.15+.055*sin(dot(p,vec2(.96,.72))+t*.41)+.045*speed));
    // Dual phased displacement follows the worker's real current. Each
    // advected fold wraps only when the other one is fully visible.
    vec2 shift=clamp(f.ba,vec2(-.58),vec2(.58))*3.8;
    float a=fract(t/3.8),b=fract(a+.5);
    float motion=mix(fold(p-shift*a),fold(p-shift*b),abs(2.*a-1.));
    vec4 hit=cubicField(uResponse,p);
    float response=dot(hit.gba,vec3(${C},-${w},${S}));
    return f.r+depth+rolled*(1.+.28*uSurge.x*rim)+body*motion*(1.+.64*uSurge.x)
      +max(-.7*depth,response*(1.+.27*uSurge.x))*smoothstep(0.,.15,depth);
  }
  ${M}
`,P=`
  uniform sampler2D uResponse;
  uniform vec2 uBox;
  uniform float uTime, uCut;
  varying vec3 vBoxPos;
  varying float vDepth;
  varying vec2 vFlow;
`,ee=`
  // Let the physical sky and cliffs reflect, but don't let a grass wall
  // turn the whole pool olive. Keep an inky body even in bright sunlight.
  vec3 refl=outgoingLight;
  float y=dot(refl,vec3(.25,.62,.13));
  refl=mix(refl,vec3(.69,.78,1.06)*y,.78);
  refl*=.43/(1.+y*.67);
  vec3 n=normalize(normal);
  vec3 viewDir=normalize(vViewPosition);
  vec3 ray=reflect(-viewDir,n);
  vec3 worldN=transpose(mat3(viewMatrix))*n;
  float fres=pow(1.-clamp(dot(n,viewDir),0.,1.),2.);
  float rim=1.-smoothstep(.06,.40,vDepth);
  // Long softboxes broken into arcs by the normals, not a glowing outline.
  float tilt=length(worldN.xz);
  float sweep=dot(ray,normalize(vec3(-.26,.90,.35)));
  float band=1.-smoothstep(.006,.072,abs(sweep-.64));
  // Filter the sharpest glint in screen space; at long range the
  // highlight spans less than a pixel and otherwise sparkles on camera pans.
  float width=min(.22,.047+.52*fwidth(sweep));
  float glint=(1.-smoothstep(.003,width,abs(sweep-.65)))*sqrt(.035/width);
  float side=dot(ray,normalize(vec3(.67,.53,.52)));
  float stripe=1.-smoothstep(.01,.085,abs(side-.83));
  vec3 body=vec3(.008,.007,.015)+vec3(.004,.004,.009)*smoothstep(.0,.28,tilt);
  body*=.65+.35*smoothstep(.008,.08,vDepth);
  vec3 shine=vec3(.105,.16,.34)*(.69*band+.36*stripe)+vec3(.42,.54,.91)*glint*glint*.65;
  shine*=.06+.94*smoothstep(.075,.35,tilt)*(.23+.77*smoothstep(-.4,.74,-n.x));
  shine+=vec3(.09,.12,.21)*fres;
  shine+=vec3(.28,.29,.34)*pow(max(0.,dot(ray,normalize(vec3(.48,.75,.45)))),54.);
  shine+=vec3(.055,.078,.15)*rim*smoothstep(.17,.55,tilt)*(.21+.79*max(0.,-n.x));
  float velvet=1.-smoothstep(.0,.12,abs(tilt-.25));
  shine+=vec3(.035,.045,.080)*velvet*(.5+.5*worldN.z);
  vec4 wake=texture2D(uResponse,vBoxPos.xz/uBox);
  // Light from the hot tips is caught in short broken pools in the folds;
  // never a circular red halo painted underneath every single thorn.
  float catchLight=smoothstep(.08,.35,tilt)*(.3+.7*max(0.,-n.x));
  vec3 glow=vec3(.58,.095,.006)*wake.r*(.075+.74*catchLight+.81*glint);
  // A cool pinprick inside the strike; white sky arcs along the rim.
  // This is on the displaced black surface, not a decal over cleared ground.
  float focal=wake.b*wake.b;
  glow+=vec3(.012,.68,.94)*focal*(.57+3.1*focal*focal);
  shine+=vec3(.12,.21,.39)*wake.g*(.12+band*.69+stripe+2.*glint);
  // Softboxes break across the convex, pressure-fed bead. Let its toe
  // roll back to black to seat it against the ground.
  float bead=smoothstep(.24,.75,wake.a)*smoothstep(.018,.19,vDepth);
  float rollArc=smoothstep(-.4,.62,dot(normalize(vec2(-.84,.5)),worldN.xz));
  float cut=1.-smoothstep(.20,.45,vDepth);
  // The grazing light travels over the broad shoulder; the very front
  // is a soft black turn, not an emissive hairline around the map.
  float gloss=cut*(1.-wake.g);
  shine*=1.-.975*gloss;
  refl*=1.-.79*gloss;
  float lobe=sin(dot(vBoxPos.xz,vec2(1.14,.91))+uTime*.29+
                 .65*cos(dot(vBoxPos.xz,vec2(.51,-.85))-uTime*.21));
  float arc=abs(vDepth-(.23+.065*lobe));
  float wash=1.-smoothstep(.0,.22,arc);
  float glimmer=1.-smoothstep(.0,.084,arc);
  vec3 shoulder=vec3(.037,.068,.14)*wash*(.83+.41*lobe);
  shoulder+=vec3(.34,.32,.38)*rollArc*smoothstep(.5,.99,lobe)*glimmer;
  shine+=bead*shoulder;
  shine*=.27+.73*smoothstep(.012,.13,vDepth);
  // Moving folds catch low, cool light. Surface detail follows flow and
  // slows with it; the centres of still pools are quiet.
  float speed=length(vFlow);
  vec2 flow=vFlow/max(speed,.001);
  float rib=sin(dot(vBoxPos.xz,vec2(.78,-.31))-uTime*.67+dot(flow,worldN.xz)*3.);
  shine+=vec3(.025,.037,.07)*smoothstep(.1,.75,speed)*smoothstep(.25,1.,rib)*(.3+tilt);
  // Short, dark folds catch the root of a thorn. Only the existing
  // reflection mask can reveal them, so they die with the hot tip.
  float roots=smoothstep(.012,.097,wake.r)*(1.-smoothstep(.24,.8,wake.r));
  vec2 rootP=vBoxPos.xz;
  float grain=sin(rootP.x*5.7+rootP.y*3.1+2.7*sin(rootP.y*3.5+rootP.x+.34*sin(rootP.x*6.)));
  float vein=1.-smoothstep(.055,.37,abs(grain+worldN.z*.77));
  outgoingLight=(body+refl+shine+glow)*(1.-.26*roots*vein);
  #include <opaque_fragment>
`;function F(e,t,n,r){e.uniforms.uResponse={value:t.texture},e.uniforms.uSurge=t.surge,e.vertexShader=`uniform sampler2D uField; uniform vec2 uTexel, uBox;
`+n+N+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
      vec2 p=position.xz;
      vec4 f=bodyAt(p);
      float h=skin(p,f);
      vDepth=f.g; vFlow=f.ba;
      vec3 objectNormal=vec3(0.,1.,0.);
      if(f.g>-.12){
        // A broad finite difference at the curved toe keeps the glint
        // from breaking up into the edges of individual grid triangles.
        vec2 e=vec2(.11+.13*(1.-smoothstep(.15,.43,f.g)),0.);
        float dx=skin(p+e.xy,bodyAt(p+e.xy))-skin(p-e.xy,bodyAt(p-e.xy));
        float dz=skin(p+e.yx,bodyAt(p+e.yx))-skin(p-e.yx,bodyAt(p-e.yx));
        objectNormal=normalize(vec3(-dx,2.*e.x,-dz));
      }`).replace(`#include <begin_vertex>`,`
      vec3 transformed=vec3(p.x,h,p.y);
      vBoxPos=transformed; vEnvWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=P+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
 if(vDepth<uCut)discard;`).replace(`#include <lights_fragment_end>`,`
      #include <lights_fragment_end>
      reflectedLight.directSpecular*=.032;
      #ifdef USE_CLEARCOAT
        clearcoatSpecularDirect*=.028;
      #endif`).replace(`#include <opaque_fragment>`,ee),r&&b(e,r)}var I=e=>e-Math.floor(1/289*e)*289,L=e=>I((e*34+10)*e);function R(e,t,n){let r=1/6,i=1/3,a=(e+t+n)*i,o=Math.floor(e+a),s=Math.floor(t+a),c=Math.floor(n+a),l=(o+s+c)*r,u=e-o+l,d=t-s+l,f=n-c+l,p=+(u>=d),m=+(d>=f),h=+(f>=u),g=1-p,_=1-m,v=1-h,y=Math.min(p,v),b=Math.min(m,g),x=Math.min(h,_),S=Math.max(p,v),C=Math.max(m,g),w=Math.max(h,_),T=[u,u-y+r,u-S+i,u-.5],E=[d,d-b+r,d-C+i,d-.5],D=[f,f-x+r,f-w+i,f-.5];o=I(o),s=I(s),c=I(c);let O=[0,y,S,1],k=[0,b,C,1],A=[0,x,w,1],j=2/7,M=.5/7-1,N=1/7,P=0;for(let e=0;e<4;e++){let t=L(L(L(c+A[e])+s+k[e])+o+O[e]),n=t-49*Math.floor(t*N*N),r=Math.floor(n*N),i=Math.floor(n-7*r),a=r*j+M,l=i*j+M,u=1-Math.abs(a)-Math.abs(l),d=u<=0?-1:0,f=a+(Math.floor(a)*2+1)*d,p=l+(Math.floor(l)*2+1)*d,m=u,h=1/Math.sqrt(f*f+p*p+m*m);f*=h,p*=h,m*=h;let g=Math.max(.5-(T[e]*T[e]+E[e]*E[e]+D[e]*D[e]),0);g*=g,P+=g*g*(f*T[e]+p*E[e]+m*D[e])}return 105*P}var z=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)};function B(e,t,n,r,i){let a=i*z(n,.04,.6);return a===0?0:a*(R(e*.2,t*.2,r*.16)+.25*R(e*.55+7,t*.55+7,r*.27))}var V=e=>e-Math.floor(e),H=4;function U(e,t,n){let r=R(e*.45,t*.45,n*.05),i=R(e*.45+11,t*.45+11,n*.05);return R(e+r*.35,t+i*.35,n*.07)}function W(e,t,n,r,i,a=0,o=0){let s=i*z(n,.1,.65);if(s===0)return 0;let c=e*.22,l=t*.22,u=e=>Math.max(-1.5,Math.min(1.5,e))*.22*H,d=u(a),f=u(o),p=V(r/H),m=V(r/H+.5),h=1-Math.abs(2*p-1),g=U(c-d*p,l-f*p,r)*h+U(c-d*m,l-f*m,r)*(1-h),_=1-Math.sqrt(g*g+.05);return s*(1-_*_-.45)}var G=.07;function K(e,t){return t<=0?e:e>0?Math.sqrt(e*(e+t)+G*G)-G:e*t/(2*G)}var te=[1,-1,0,0,1,-1,1,-1],ne=[0,0,1,-1,1,1,-1,-1],re=[7,3,6,1,0,5,2,4],q=[1,2,1,2,2,1,2,1],J=new WeakMap;function ie(e,t,n){let r=J.get(n);if(r?.w===e&&r.d===t)return r;let i=e*t,a=new Int32Array(i*8).fill(-1),o=new Int32Array(i*4).fill(-1),s=new Int32Array(i*8).fill(-1),c=new Uint8Array(i),l=new Uint8Array(i);for(let r=0;r<i;r++){let i=r%e,u=Math.floor(r/e),d=n[r],f=r*8,p=r*4;c[r]=l[r]=4;for(let s=0;s<8;s++){let l=i+te[s],m=u+ne[s];if(l<0||m<0||l>=e||m>=t)continue;let h=m*e+l;a[f+s]=h,s<4&&Math.abs(n[h]-d)<=.2&&(o[p+s]=h,c[r]++)}for(let e=0;e<8;e++){let t=a[f+re[e]];t>=0&&Math.abs(n[t]-d)<=.2&&(s[f+e]=t,l[r]+=q[e])}}let u={w:e,d:t,bounds:a,cardinal:o,blur:s,depthDiv:c,blurDiv:l};return J.set(n,u),u}function ae(e,t,n){let r=e.length/t;for(let e=0;e<r;e++)n[e*2]=(e+1)*t,n[e*2+1]=e*t;for(let i=0;i<r;i++){let a=i*t,o=0,s=t;for(;o<s&&e[a+o]===0;)o++;if(o!==s){for(;e[a+s-1]===0;)s--;o=Math.max(0,o-5),s=Math.min(t,s+5);for(let e=Math.max(0,i-5);e<=Math.min(r-1,i+5);e++)n[e*2]=Math.min(n[e*2],e*t+o),n[e*2+1]=Math.max(n[e*2+1],e*t+s)}}}var oe=class{table;scratch;terrain;wetFloor;dryBase;all;constructor(e,t,n){this.terrain=n,this.table=ie(e,t,n),this.scratch=new Float32Array(e*t),this.all=Int32Array.of(0,e*t)}bake(e,t,n,r,i=this.all){let{bounds:a,cardinal:o,blur:s,depthDiv:c,blurDiv:l}=this.table,{base:u,signed:d,height:f,depth:p}=r,m=p.length,h=this.terrain;if(t){h=this.wetFloor??=new Float64Array(m);for(let e=0;e<m;e++)h[e]=this.terrain[e]+t[e]}if(i!==this.all){if(ae(e,this.table.w,i),t)for(let e=0;e<m;e++)u[e]=h[e]-.2;else u.set(this.dryBase??=this.terrain.map(e=>e-.2));p.fill(0),d.fill(-.2),f.fill(-1/0),this.scratch.fill(-.2)}let g=!1;for(let t=0;t<i.length;t+=2)for(let n=i[t],r=i[t+1];n<r;n++){let t=e[n],r=t*4;for(let t=n*4,i=t+4;t<i;t++){let n=o[t];n>=0&&(r+=e[n])}let i=r/c[n];p[n]=t>0?i:Math.min(i,0),p[n]!==0&&(g=!0)}for(let e=0;e<i.length;e+=2)for(let t=i[e],r=i[e+1];t<r;t++){let e=h[t],r=p[t];if(r>.004){u[t]=e,d[t]=r,f[t]=e+K(r,n);continue}let i=-1/0,o=1/0,s=0;for(let e=t*8,n=e+8;e<n;e++){let t=a[e];t<0||p[t]<=.004||(i=Math.max(i,h[t]+p[t]),o=Math.min(o,h[t]),s=Math.max(s,p[t]))}i===-1/0?(u[t]=e-.2,d[t]=-.2):e>=i?(u[t]=o,d[t]=Math.max(.005,i-o-.04)):(u[t]=e,d[t]=-Math.max(s,.12)),f[t]=Math.min(e,i)-.12}let _=d,v=this.scratch;for(let e=0;e<4;e++){for(let e=0;e<i.length;e+=2)for(let t=i[e],n=i[e+1];t<n;t++){let e=_[t]*4,n=t*8;for(let t=0;t<8;t++){let r=s[n+t];r>=0&&(e+=_[r]*q[t])}v[t]=e/l[t]}let e=_;_=v,v=e}for(let e=0;e<i.length;e+=2)for(let t=i[e],r=i[e+1];t<r;t++)d[t]>0&&(f[t]=u[t]+K(d[t],n));return g}},Y={start:.18,trace:.025,wall:.32,reach:10,buried:.12,diagonal:Math.SQRT2},X=m.toHalfFloat,se=class{highBank;inset;width;spacing;constructor(e,t,n){this.highBank=new Uint8Array(e*t),this.width=e,this.spacing=n,this.inset=new Float32Array(e*t)}bake(e,t,n,r){let{width:i,spacing:a,inset:o,highBank:s}=this,c=n.length;s.fill(0);let l=!1;for(let e=0;e<c;e++){if(n[e]<Y.start||r?.[e]){o[e]=0;continue}l=!0;let t=e%i,a=t?Math.min(Y.reach,o[e-1]+1):1;e>=i?(a=Math.min(a,o[e-i]+1),t&&(a=Math.min(a,o[e-i-1]+Y.diagonal)),t<i-1&&(a=Math.min(a,o[e-i+1]+Y.diagonal))):a=1,o[e]=a}if(l)for(let l=c-1;l>=0;l--){if(!o[l]){let i=l*4;!n[l]&&!r?.[l]&&e[i+1]<32768&&e[i]===X(t[l]-.2)&&(e[i+1]=X(-Y.buried));continue}let u=l%i,d=u<i-1?Math.min(o[l],o[l+1]+1):1;l<c-i?(d=Math.min(d,o[l+i]+1),u&&(d=Math.min(d,o[l+i-1]+Y.diagonal)),u<i-1&&(d=Math.min(d,o[l+i+1]+Y.diagonal))):d=1,o[l]=d;let f=4*l;if(e[f+2]=X((d-.5)*a),e[f+3]=X(t[l]+n[l]),d>Y.diagonal)continue;let p=t[l]+n[l];for(let o=l>=i?l-i:l;o<=Math.min(c-1,l+i);o+=i)for(let l=u?o-1:o;l<=(u<i-1?o+1:o);l++){if(r?.[l]||n[l]>Y.trace||t[l]-p<Y.wall)continue;if(!e[4*l+3]){let o=Math.ceil(2.5/a),u=l%i;for(let a=-o;a<=o;a++){let d=l+a*i;if(!(d<0||d>=c))for(let c=Math.max(-u,-o);c<=Math.min(i-1-u,o);c++){let i=d+c;s[i]||n[i]>Y.trace||r?.[i]||t[i]-p<Y.wall||c*c+a*a>o*o||(s[i]=1,e[4*i+1]=X(-Y.buried))}}}let o=4*l;e[o+3]&&m.fromHalfFloat(e[o+3])>=p||(e[o]=X(p+Y.buried),e[o+1]=X(-Y.buried),e[o+3]=X(p))}}}};function ce(e,t,i,a){let o=e.index.array,s=new n(o.slice(),1).setUsage(r),c=new Int32Array(Math.ceil(i/8)*2).fill(-1);return e.setIndex(s),n=>{let r=!1,l=-1;for(let e=0,a=0;e<i;e+=8,a+=2){let o=t,s=0;for(let r=Math.max(0,e-3);r<Math.min(i,e+8+3);r++)o=Math.min(o,n[r*2]-r*t),s=Math.max(s,n[r*2+1]-r*t);o>=s?o=s=0:(o=Math.max(0,Math.floor((o-3)/8)*8),s=Math.min(t,Math.ceil((s+3)/8)*8)),(o!==c[a]||s!==c[a+1])&&(r=!0,l<0&&(l=a)),c[a]=o,c[a+1]=s}if(!r)return;let u=0,d=0;for(let e=0,n=0;e<i;e+=8,n+=2){n===l&&(d=u);let r=(c[n+1]-c[n])*a*6;if(r)for(let l=e*a;l<Math.min(i,e+8)*a;l++){let e=(l*t+c[n])*a*6;s.array.set(o.subarray(e,e+r),u),u+=r}}e.setDrawRange(0,u),u>d&&(s.updateRanges.length>=32&&(s.clearUpdateRanges(),d=0),s.addUpdateRange(d,u-d),s.needsUpdate=!0)}}var le=class{target;rows;visible;strips;terrain;out;skin;velocity=null;remaining=0;wet=!1;constructor(e,t,n,r,i,a,o){let s=e*t;this.terrain=i,this.out=a,this.skin=o,this.strips=ce(r,e,t,n),this.target={depth:new Float32Array(s),base:new Float32Array(s),signed:new Float32Array(s),height:a.height},this.rows=new Int32Array(t*2),this.visible=new Int32Array(t*2);for(let n=0;n<t;n++)this.visible[2*n]=(n+1)*e,this.visible[2*n+1]=n*e;let c=m.toHalfFloat;for(let e=0;e<s;e++)a.base[e]=i[e]-.2,a.signed[e]=-.2,a.data[4*e]=c(a.base[e]),a.data[4*e+1]=c(a.signed[e])}accept(e,t,n,r,i,a){let{target:o,terrain:s,skin:c,rows:l,visible:u}=this;this.velocity=r,this.wet=e.bake(t,n,i,o,l),this.wet&&c.drape(s,o.base,o.depth,o.signed),c.rollFront(s,o.depth,o.signed,this.wet);for(let e=0;e<l.length;e+=2){u[e]=Math.min(u[e],l[e]),u[e+1]=Math.max(u[e+1],l[e+1]);for(let t=l[e];t<l[e+1];t++)o.depth[t]<=.004&&o.signed[t]>0&&o.base[t]===Math.fround(s[t]-.2)&&(o.signed[t]=0,o.height[t]=o.base[t])}return this.remaining=Math.min(.05,this.remaining+1/30),a&&this.wet?this.strips(u):this.advance(1/0),this.wet}advance(e){if(this.remaining<=0||!(e>0))return!1;let t=e+1e-8>=this.remaining,n=t?1:e/this.remaining;this.remaining=t?0:this.remaining-e;let{target:r,visible:i,velocity:a,out:o}=this,{base:s,signed:c,velX:l,velZ:u,data:d,depth:f}=o,p=m.toHalfFloat;for(let e=0;e<i.length;e+=2)for(let o=i[e],m=i[e+1];o<m;o++){let e=a?a[2*o]:0,i=a?a[2*o+1]:0;t?(s[o]=r.base[o],c[o]=r.signed[o],f[o]=r.depth[o],l[o]=e,u[o]=i):(s[o]+=(r.base[o]-s[o])*n,c[o]+=(r.signed[o]-c[o])*n,f[o]+=(r.depth[o]-f[o])*n,l[o]+=(e-l[o])*n,u[o]+=(i-u[o])*n),d[4*o]=p(s[o]),d[4*o+1]=p(c[o]),d[4*o+2]=p(l[o]),d[4*o+3]=p(u[o])}return this.skin.presentFront(i,n),t&&(i.set(this.rows),this.strips(i)),!0}},Z=`
vec3 _m289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 _m289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 _perm(vec4 x){return _m289(((x*34.0)+10.0)*x);}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=_m289(i);
  vec4 p=_perm(_perm(_perm(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=inversesqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`,Q=`
         // Smooth (cubic B-spline) read of the field from 4 bilinear reads (Sigg and Hadwiger). A plain
         // bilinear read bends at every sample, which shows as jagged lines in a mirror-glossy surface.
         vec4 cubicField(sampler2D map,vec2 xz){
           vec2 tex = xz / uBox / uTexel - 0.5;
           vec2 i = floor(tex);
           vec2 f = tex - i;
           vec2 f2 = f * f, f3 = f2 * f;
           vec2 w0 = (-f3 + 3.0 * f2 - 3.0 * f + 1.0) / 6.0;
           vec2 w1 = (3.0 * f3 - 6.0 * f2 + 4.0) / 6.0;
           vec2 w2 = (-3.0 * f3 + 3.0 * f2 + 3.0 * f + 1.0) / 6.0;
           vec2 w3 = f3 / 6.0;
           vec2 g0 = w0 + w1, g1 = w2 + w3;
           vec2 h0 = (i - 0.5 + w1 / g0) * uTexel;
           vec2 h1 = (i + 1.5 + w3 / g1) * uTexel;
           return g0.y * (g0.x * texture2D(map, h0) + g1.x * texture2D(map, vec2(h1.x, h0.y)))
                + g1.y * (g0.x * texture2D(map, vec2(h0.x, h1.y)) + g1.x * texture2D(map, h1));
         }
         vec4 field(vec2 xz){return cubicField(uField,xz);}
`,ue={color:263432,roughness:.1,clearcoat:1,envMapIntensity:2.6,opacity:1,emissive:0,emissiveIntensity:0,swell:.14,fold:.24,ripple:.06,flow:1,veins:1,cut:.012,sunGlint:.06,round:.3,res:3},de={color:2280392,roughness:.05,clearcoat:1,envMapIntensity:2.2,opacity:.78,emissive:0,emissiveIntensity:.12,shallow:1423273,deep:22859,foam:1,swell:.05,fold:0,ripple:.45,flow:2.2,veins:0,cut:.01,sunGlint:.3,round:0,res:2},$=null;function fe(){if($)return $;let e=new Float32Array(65536),n=3,r=()=>(n=n*1664525+0x3c6ef35f>>>0)/4294967296,a=[];for(let e=0;e<24;e++){let e=Math.round((r()-.5)*14),t=Math.round((r()-.5)*14);(e!==0||t!==0)&&a.push([e,t,r()*Math.PI*2,1/Math.hypot(e,t)**1.2])}for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=0;for(let[e,i,o,s]of a)r+=s*Math.sin((e*n+i*t)/256*Math.PI*2+o);e[t*256+n]=r}let s=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=e[t*256+(n+1)%256]-e[t*256+(n+256-1)%256],i=e[(t+1)%256*256+n]-e[(t+256-1)%256*256+n],a=new _(-r*2,1,-i*2).normalize(),o=(t*256+n)*4;s[o]=(a.x*.5+.5)*255,s[o+1]=(a.z*.5+.5)*255,s[o+2]=(a.y*.5+.5)*255,s[o+3]=255}return $=new f(s,256,256,t),$.wrapS=$.wrapT=l,$.magFilter=o,$.minFilter=i,$.generateMipmaps=!0,$.needsUpdate=!0,$}var pe=class{w;d;spacing;terrain;mesh;field;data;height;depth;hasDepth=!1;velX;velZ;base;signed;baker;motion;banks;rows;halves;floatBits;get highBank(){return this.hasDepth?this.banks?.highBank:void 0}uniforms;pigment;liquidTexture;round;look;obsidian;envBox=null;constructor(e,n,r,i,a,l=null,m){this.obsidian=m,this.w=e,this.d=n,this.spacing=r,this.terrain=i,this.round=a.round,this.look=a,this.baker=new oe(e,n,i),a.foam&&(this.banks=new se(e,n,r)),this.velX=new Float32Array(e*n),this.velZ=new Float32Array(e*n),this.data=new Uint16Array(e*n*4),this.height=new Float32Array(e*n),this.depth=new Float32Array(e*n),this.base=new Float32Array(e*n),this.signed=new Float32Array(e*n),this.field=new f(this.data,e,n,t,u),this.field.magFilter=this.field.minFilter=o,this.field.wrapS=this.field.wrapT=c,this.field.needsUpdate=!0;let _=e*r,v=n*r,x=new p(_,v,e*a.res,n*a.res);x.rotateX(-Math.PI/2),x.translate(_/2,0,v/2),m&&(this.motion=new le(e,n,a.res,x,i,{base:this.base,signed:this.signed,height:this.height,depth:this.depth,velX:this.velX,velZ:this.velZ,data:this.data},m));let S=new g({color:a.color,roughness:a.roughness,metalness:0,clearcoat:a.clearcoat,clearcoatRoughness:.06,envMap:l,envMapIntensity:a.envMapIntensity,transparent:a.opacity<1,opacity:a.opacity,emissive:a.emissive,emissiveIntensity:a.emissiveIntensity});this.uniforms={uField:{value:this.field},uBlack:{value:null},uRipple:{value:fe()},uBox:{value:new h(_,v)},uTexel:{value:new h(1/e,1/n)},uTime:{value:0},uSwell:{value:a.swell},uFold:{value:a.fold},uRippleK:{value:a.ripple},uFlow:{value:a.flow},uVeins:{value:a.veins},uCut:{value:a.cut},uSunGlint:{value:a.sunGlint},uRound:{value:a.round},uShallow:{value:new s(a.shallow??a.color)},uDeep:{value:new s(a.deep??a.color)},uFoam:{value:a.foam??0},uJetCount:{value:0},uJets:{value:Array.from({length:12},()=>new h)},uEmber:{value:new s(0xf2701f)},uEmberDeep:{value:new s(0xc2361b)}},S.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms),m?F(e,m,Q,this.envBox):(e.vertexShader=`uniform sampler2D uField; uniform vec2 uBox; uniform vec2 uTexel; uniform float uTime; uniform float uSwell; uniform float uFold; uniform float uRound;
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel; varying vec3 vEnvWorld;
         ${Z}
         float swellAt(vec2 xz, float depth){
           float a = uSwell * smoothstep(0.04, 0.6, depth);
           return a * (snoise(vec3(xz * 0.2, uTime * 0.16)) + 0.25 * snoise(vec3(xz * 0.55 + 7.0, uTime * 0.27)));
         }
         // Rolling folds: round pillows split by creases (noise.ts has the same on the CPU). They ride
         // the goo's flow: two copies drift with it, each restarting while it is faded out (a flow map).
         float foldNoise(vec2 p){
           vec2 w = vec2(snoise(vec3(p * 0.45, uTime * 0.05)), snoise(vec3(p * 0.45 + 11.0, uTime * 0.05)));
           return snoise(vec3(p + w * 0.35, uTime * 0.07));
         }
         const float FOLD_T = 4.0;
         float foldAt(vec2 xz, float depth, vec2 vel){
           if (uFold <= 0.0) return 0.0;
           float a = uFold * smoothstep(0.1, 0.65, depth);
           vec2 p = xz * 0.22;
           vec2 v = clamp(vel, vec2(-1.5), vec2(1.5)) * 0.22 * FOLD_T;
           float ph0 = fract(uTime / FOLD_T);
           float ph1 = fract(uTime / FOLD_T + 0.5);
           float w0 = 1.0 - abs(2.0 * ph0 - 1.0);
           float n = foldNoise(p - v * ph0) * w0 + foldNoise(p - v * ph1) * (1.0 - w0);
           float b = 1.0 - sqrt(n * n + 0.05); // a rounded crease, not a cusp (a cusp ruffles the normals)
           return a * (1.0 - b * b - 0.45);
         }
         const float BEAD_FOOT = ${G.toFixed(3)};
         float bead(float s){ if (uRound <= 0.0) return s; return s > 0.0 ? sqrt(s * (s + uRound) + BEAD_FOOT * BEAD_FOOT) - BEAD_FOOT : s * uRound / (2.0 * BEAD_FOOT); }
         ${Q}
         float surfAt(vec2 xz){ vec4 f = field(xz); return f.r + bead(f.g) + swellAt(xz, f.g) + foldAt(xz, f.g, f.ba); }
        `+e.vertexShader.replace(`#include <beginnormal_vertex>`,`vec2 xz = position.xz;
             vec4 fld = field(xz);
             vDepth = fld.g; vVel = ${this.banks?`vec2(0.)`:`fld.ba`}; vBoxPos = vec3(xz.x, 0.0, xz.y);
             float e = 0.1;
             float h0 = fld.r + bead(fld.g) + swellAt(xz, fld.g) + foldAt(xz, fld.g, fld.ba);
             float hx = surfAt(xz + vec2(e, 0.0)) - h0;
             float hz = surfAt(xz + vec2(0.0, e)) - h0;
             vec3 objectNormal = normalize(vec3(-hx, e, -hz));`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(position.x, h0, position.z);
             vBoxPos.y = transformed.y;
             vEnvWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=`uniform sampler2D uRipple; uniform sampler2D uField; uniform sampler2D uBlack; uniform vec2 uBox; uniform float uTime; uniform float uRippleK; uniform float uFlow; uniform float uVeins; uniform float uCut; uniform float uSunGlint;
         uniform vec3 uEmber; uniform vec3 uEmberDeep; uniform vec3 uShallow; uniform vec3 uDeep; uniform float uFoam; uniform int uJetCount; uniform vec2 uJets[12];
         varying float vDepth; varying vec3 vBoxPos; varying vec2 vVel;
         ${Z}
         // Caustics: the light net on the bed of clear water (concept 01's stream). Two drifting cell
         // networks (the edges between Voronoi cells), warped so the cells are rounded, not polygons;
         // faint alone and brightest where they cross, like sunlight focused by a rippling surface.
         vec2 cHash(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
         float cellEdge(vec2 p, float t){
           vec2 i = floor(p), f = fract(p);
           float d1 = 8.0, d2 = 8.0;
           for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
             vec2 g = vec2(float(x), float(y));
             vec2 o = 0.5 + 0.42 * sin(t + 6.2831 * cHash(i + g));
             vec2 r = g + o - f;
             float d = dot(r, r);
             if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
           }
           return sqrt(d2) - sqrt(d1);
         }
         float causticAt(vec2 p, float t){
           // two octaves of warp bend the straight Voronoi edges into rounded, wobbly cells
           vec2 w = vec2(snoise(vec3(p * 0.35, t * 0.15)), snoise(vec3(p * 0.35 + 7.7, t * 0.15))) * 0.6
                  + vec2(snoise(vec3(p * 0.9 + 2.0, t * 0.25)), snoise(vec3(p * 0.9 + 5.3, t * 0.25))) * 0.22;
           float e1 = cellEdge(p * 1.25 + w, t * 0.8);
           float e2 = cellEdge(p * 1.65 - w * 0.9 + 3.1, t * 1.0 + 2.0);
           // a sharp bright core with a soft glow round it
           float l1 = exp(-e1 * 16.0) * 0.8 + exp(-e1 * 5.0) * 0.25;
           float l2 = exp(-e2 * 18.0) * 0.7 + exp(-e2 * 5.0) * 0.2;
           return l1 * 0.55 + l2 * 0.4 + l1 * l2 * 1.2;
         }
        `+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
 if (texture2D(uField, vBoxPos.xz / uBox).g < uCut) discard;`).replace(`#include <color_fragment>`,`#include <color_fragment>
             vec3 poolLight=vec3(0.);
             float pool = 0.0;
             float spark = 0.0;
             float foamK = 0.0;
             float glow = 1.0;
             float sheen = 1.0;
             float caus = 0.0;
             if (uFoam > 0.0) {
               const float filmDepth=.24;
               const float deepDepth=.94;
               const float beachWidth=4.2;
               vec2 p=vBoxPos.xz;
               vec4 sampleWater=texture2D(uField,p/uBox);
               float film=1.-smoothstep(.15,filmDepth,vDepth);
               float tint=smoothstep(.01,filmDepth,vDepth);
               vec3 glass=mix(vec3(.021,.53,.52),vec3(.008,.32,.38),tint);
               // The lip is clear even in a steep sided, flat-bottomed bowl.
               float chop=snoise(vec3(p*vec2(.69,2.1),uTime*.43))*.33
                        +snoise(vec3(p*vec2(1.7,4.6),uTime*.56))*.13;
               // A dry high sample beside a pool may carry interpolated
               // depth. Don't let it draw a polygon up the rock face.
               float grade=abs(normalize(cross(dFdx(vBoxPos),dFdy(vBoxPos))).y);
               if(grade<.64 && (sampleWater.a>0.||sampleWater.g<.12))discard;
               if(sampleWater.g<.12 && vBoxPos.y>sampleWater.r+sampleWater.g+.19)discard;
               // At a puddle the bank height can interpolate against zero.
               // Use the surface grade above to identify steep faces.
               float inset=sampleWater.b;
               float bank=smoothstep(.0,beachWidth,inset+.46*chop);
               float dk=smoothstep(.12,deepDepth,vDepth)*(.16+.84*bank);
               float shade=(1.-smoothstep(.0,1.05,inset))*smoothstep(.34,.81,vDepth);
               pool=1.-film;
               diffuseColor.rgb=mix(glass,mix(uShallow,uDeep,dk)*(1.-.33*shade),pool);
               diffuseColor.a=mix(.276+.19*tint,.38+.55*smoothstep(.0,.92,dk),pool);
               glow=0.;
               vec3 toCam=transpose(mat3(viewMatrix))*normalize(vViewPosition);
               vec2 bed=p-toCam.xz/max(toCam.y,.3)*max(vDepth,0.)*.75;
               float shallows=pool*(1.-smoothstep(.18,.65,dk));
               if(shallows>.002)caus=causticAt(bed*.82,uTime)*shallows*.19;
               sheen=mix(.64,.36,pool);

               // Distance to the actual cut in world units. Even a very
               // shallow interior stays clear. A broad foam band would
               // paint the entire spill white as it soaks away.
               float raw=sampleWater.g;
               float edgeDist=(raw-uCut)*length(fwidth(p))/max(fwidth(raw),.00001);
               float wind=snoise(vec3(p*2.7,uTime*.46));
               float line=1.-smoothstep(.013,.072+.032*wind,edgeDist);
               float lace=smoothstep(-.22,.41,wind);
               foamK=uFoam*line*(.09+.83*lace)*film;
               // Fizz follows the adjacent black field. Only test near a
               // shoreline, leaving the full bubble ring to WaterSeam.
               if(edgeDist<.5){
                 vec2 dx=vec2(.89,0.);
                 float black=max(max(texture2D(uBlack,(p+dx.xy)/uBox).g,texture2D(uBlack,(p-dx.xy)/uBox).g),
                                 max(texture2D(uBlack,(p+dx.yx)/uBox).g,texture2D(uBlack,(p-dx.yx)/uBox).g));
                 float touch=smoothstep(.003,.056,black)*(1.-smoothstep(.03,.25,edgeDist));
                 float foam=snoise(vec3(p*14.,uTime*2.6));
                 foamK=max(foamK,touch*(.48+.52*smoothstep(-.25,.25,foam)));
               }
               // Each patch has a different start and centre. The ripple
               // reaches zero before its cell boundary or the next drop.
               const float patchSize=3.8;
               vec2 cell=floor(p/patchSize);
               vec2 seed=cHash(cell);
               vec2 local=fract(p/patchSize)-.5-(seed-.5)*.49;
               float cycle=fract(seed.y+uTime*.61);
               float dist=length(local);
               float ring=1.-smoothstep(.003,.016,abs(dist-.21*cycle));
               float ripple=ring*smoothstep(.04,.19,cycle)*(1.-smoothstep(.46,1.,cycle));
               float sky=smoothstep(.34,.83,snoise(vec3(p*vec2(.92,2.7),uTime*.33)));
               float glint=smoothstep(.80,.92,snoise(vec3(p*vec2(2.4,6.1),uTime*.85)))*sky;
               // Broken sky reflections and a few bright pinpoints. Height
               // and distance come from the water field, never the screen.
               spark=film*(.28*ripple+.095*sky+3.1*glint);
               if(pool>0.){
                 const float mirrorReach=6.;
                 vec2 reflectedAt=p-toCam.xz*mirrorReach*(1.+chop);
                 float bankY=texture2D(uField,reflectedAt/uBox).r-vBoxPos.y;
                 float wall=smoothstep(.15,2.4,bankY);
                 float reflection=smoothstep(-.16,.33,chop);
                 float sunPatch=smoothstep(.51,.76,snoise(vec3(p*.32,uTime*.17)));
                 vec3 tintSky=mix(vec3(.005,.051,.056),vec3(.028,.155,.31),
                                  smoothstep(.02,.58,sky+.52*chop));
                 vec3 echo=mix(tintSky,vec3(.16,.073,.026),wall);
                 float cloud=smoothstep(.03,.72,snoise(vec3(p*vec2(.12,.085)+chop*.24,uTime*.056)));
                 poolLight=pool*echo*reflection*(.16+.91*wall+.34*sky+.96*cloud);
                 float fleck=smoothstep(.73,.92,snoise(vec3(p*vec2(1.13,3.8),uTime*.68)));
                 spark+=pool*(.012*ripple+5.3*fleck*sunPatch*sunPatch);
                 // Worn stones under the clear margin. Bound to the bed,
                 // so ripples shift the highlights without moving the rock.
                 // A Mortar can land directly on top of a moving black
                 // layer. There is no visible stone bed on that surface.
                 if(shallows>.12&&texture2D(uBlack,p/uBox).g<uCut){
                   vec2 pebble=bed*vec2(1.71,2.13)+.18*wind;
                   vec2 key=cHash(floor(pebble));
                   vec2 offset=fract(pebble)-.5+.27*(key-.5);
                   float stone=length(offset)*mix(2.4,4.,key.x);
                   float cover=(1.-smoothstep(.76,1.,stone))*smoothstep(.24,.91,key.y);
                   float sunward=.19+.26*dot(offset,vec2(-1.,-1.));
                   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.95,.58)*sunward,cover*shallows*.73);
                 }
               }
               if(pool>.0&&inset<.65){
                 float wetLine=1.-smoothstep(.045,.15,inset);
                 spark+=wetLine*pool*(.06+.19*lace);
               }
               diffuseColor.a=max(diffuseColor.a,clamp(spark,0.,.86));
               // white water where the jet lands (concept 02): churning foam, thickest in the middle
               // Share a single foam response where several nozzles overlap.
               float nearest=1.69;
               for(int i=0;i<uJetCount;i++){
                 vec2 delta=vBoxPos.xz-uJets[i];
                 nearest=min(nearest,dot(delta,delta));
               }
               if(nearest<1.69){
                 float jd=sqrt(nearest)/1.3;
                 float churn = snoise(vec3(vBoxPos.xz * 2.6, uTime * 2.2)) * 0.5 + 0.5;
                 float churn2 = snoise(vec3(vBoxPos.xz * 5.5 + 3.0, uTime * 3.1)) * 0.5 + 0.5;
                 float core = 1.0 - smoothstep(0.15, 1.0, jd);
                 float jetFoam = core * smoothstep(0.25, 0.6, churn * 0.65 + churn2 * 0.35 + core * 0.35);
                 foamK = max(foamK, jetFoam * 0.95);
                 caus *= 1.0 - core;
               }
               diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97, 0.99, 1.0), foamK);
               diffuseColor.a = max(diffuseColor.a, foamK * 0.9);
               // Let the last trace dissolve into the damp grass. Keep
               // a real contact with goo white right down to the cut.
               const float traceDepth=.021;
               diffuseColor.a*=mix(max(.08,foamK),1.,smoothstep(uCut,traceDepth,raw));
             }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
             // the sun on a mirror-smooth swell is hundreds of times brighter than the screen; keep a few glints, not a carpet
             float sun=uSunGlint*(1.-.87*pool);
             reflectedLight.directSpecular *= sun;
             reflectedLight.indirectSpecular *= sheen;
             #ifdef USE_CLEARCOAT
               clearcoatSpecularDirect *= sun;
               clearcoatSpecularIndirect *= sheen;
             #endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
             {
               // ripples that drift with the flow (two phases, cross-faded)
               vec2 vel = clamp(vVel, vec2(-3.0), vec2(3.0)) * uFlow;
               float t = uTime * 0.35;
               float p0 = fract(t), p1 = fract(t + 0.5);
               vec2 uv = vBoxPos.xz * 0.12;
               vec3 r0 = texture2D(uRipple, uv - vel * p0 * 0.35).xzy * 2.0 - 1.0;
               vec3 r1 = texture2D(uRipple, uv * 1.0 + 0.37 - vel * p1 * 0.35).xzy * 2.0 - 1.0;
               vec3 r = mix(r0, r1, abs(p0 * 2.0 - 1.0));
               vec3 r2 = texture2D(uRipple, vBoxPos.xz * 0.3 + vec2(uTime * 0.013, -uTime * 0.009)).xzy * 2.0 - 1.0;
               float k = uRippleK * smoothstep(0.0, 0.25, vDepth);
               k*=1.-.72*pool;
               vec3 dW = vec3(r.x + r2.x * 0.4, 0.0, r.z + r2.z * 0.4) * k;
               normal = normalize(normal + (viewMatrix * vec4(dW, 0.0)).xyz);
             }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
             totalEmissiveRadiance *= (1.0 - foamK) * glow;
             totalEmissiveRadiance += poolLight+vec3(.83,.97,1.)*spark;
             totalEmissiveRadiance += vec3(0.85, 0.97, 1.0) * caus * (1.0 - foamK) * 0.62;
             if (uVeins > 0.0) {
               // faint ember veins under the surface of deep goo
               float n = snoise(vec3(vBoxPos.xz * 0.21, uTime * 0.04));
               float vein = pow(1.0 - abs(n), 40.0);
               float patchy = smoothstep(0.25, 0.7, snoise(vec3(vBoxPos.xz * 0.11 + 5.0, uTime * 0.02)));
               float deep = smoothstep(0.45, 1.2, vDepth);
               totalEmissiveRadiance += mix(uEmberDeep, uEmber, vein) * vein * patchy * deep * 0.5 * uVeins;
             }`),this.pigment&&y(e),this.envBox&&b(e,this.envBox))},S.customProgramCacheKey=()=>`fluid-surface-${m?`obsidian`:a.veins>0?`goo`:`water`}${this.envBox?`-box`:``}${this.pigment?`-friendly`:``}`,this.mesh=new d(x,S),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=a.opacity<1?2:0}colorLiquids(e,t,n,r){if(!e&&!this.pigment)return;this.pigment||(this.pigment=new Uint8Array(this.w*this.d*4),this.liquidTexture=new f(this.pigment,this.w,this.d),this.liquidTexture.magFilter=this.liquidTexture.minFilter=o,this.uniforms.uLiquid={value:this.liquidTexture},this.uniforms.uGoodClock={value:0},this.uniforms.uGoodMotion={value:1},this.mesh.material.needsUpdate=!0);let i=this.pigment;if(i.fill(0),e)for(let n=0;n<e.length;n++){let r=e[n];t[n]>.001&&(i[4*n+(r===0?3:r-1)]=255)}this.liquidTexture.needsUpdate=!0,this.uniforms.uGoodClock.value=r?0:n,this.uniforms.uGoodMotion.value=+!r}animateLiquids(e,t){this.pigment&&(this.uniforms.uGoodClock.value=t?0:e,this.uniforms.uGoodMotion.value=+!t)}setEnv(e,t=null){let n=this.mesh.material;n.envMap=e,this.envBox=t,n.needsUpdate=!0}contactWith(e){this.uniforms.uBlack.value=e.field}setJet(e,t,n){this.uniforms.uJetCount.value=0,e&&this.addJet(t,n)}addJet(e,t){let n=this.uniforms.uJets.value,r=this.uniforms.uJetCount;r.value<n.length&&n[r.value++].set(e,t)}set time(e){this.uniforms.uTime.value=e}bake(e,t,n,r=!1,i){if(this.motion){this.hasDepth=this.motion.accept(this.baker,e,t,n,this.round,r),r&&this.hasDepth||(this.field.needsUpdate=!0);return}let{w:a,d:o,base:s,signed:c,data:l}=this,u=this.rows??=new Int32Array(o*2);this.hasDepth=this.baker.bake(e,t,this.round,{depth:this.depth,base:s,signed:c,height:this.height},u);let d=this.halves??={bits:new Int32Array(a*o*4).fill(0x7fc00001),half:new Uint16Array(a*o*4)},f=m.toHalfFloat,p=d.bits,h=d.half,g=this.floatBits??={base:new Int32Array(s.buffer),signed:new Int32Array(c.buffer),velX:new Int32Array(this.velX.buffer),velZ:new Int32Array(this.velZ.buffer)};for(let t=0;t<a*o;t++){let r=t*4;if(this.banks&&e[t]>.004){let e=this.depth[t],n=i?.[t]?.335*e/(e+.048):.048*e/(e+.058)*Math.max(0,1-e/.24);s[t]+=n,this.height[t]+=n}this.velX[t]=n?n[t*2]:0,this.velZ[t]=n?n[t*2+1]:0;let a=g.base[t];p[r]!==a&&(p[r]=a,h[r]=f(s[t])),a=g.signed[t],p[r+1]!==a&&(p[r+1]=a,h[r+1]=f(c[t])),a=g.velX[t],p[r+2]!==a&&(p[r+2]=a,h[r+2]=f(this.velX[t])),a=g.velZ[t],p[r+3]!==a&&(p[r+3]=a,h[r+3]=f(this.velZ[t]))}l.set(h),this.hasDepth&&this.banks?.bake(l,this.terrain,e,i),this.field.needsUpdate=!0}present(e){this.motion?.advance(e)&&(this.field.needsUpdate=!0)}drawnThickness(e){for(let t=0;t<e.length;t++)e[t]=this.depth[t]>.004?Math.max(0,this.height[t]-this.terrain[t]):0;return e}topAt(e,t){let n=this.uniforms.uTime.value,r=this.sample(this.signed,e,t),i=this.sample(this.velX,e,t),a=this.sample(this.velZ,e,t);return this.obsidian?this.sample(this.base,e,t)+j(e,t,r,n,i,a,this.obsidian.displacement(e,t),this.obsidian.surge.value):this.sample(this.height,e,t)+B(e,t,r,n,this.look.swell)+W(e,t,r,n,this.look.fold,i,a)}flowAt(e,t,n){return n.set(this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}foldShare(e,t){return this.look.fold<=0?0:W(e,t,1,this.uniforms.uTime.value,1,this.sample(this.velX,e,t),this.sample(this.velZ,e,t))}sample(e,t,n){let r=Math.min(Math.max(t/this.spacing-.5,0),this.w-1.001),i=Math.min(Math.max(n/this.spacing-.5,0),this.d-1.001),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*this.w+a,u=e[l],d=e[l+1],f=e[l+this.w],p=e[l+this.w+1];if(e===this.height&&!Number.isFinite(u+d+f+p)){let e=this.sample(this.terrain,t,n)-.2;return((Number.isFinite(u)?u:e)*(1-s)+(Number.isFinite(d)?d:e)*s)*(1-c)+((Number.isFinite(f)?f:e)*(1-s)+(Number.isFinite(p)?p:e)*s)*c}return u*(1-s)*(1-c)+d*s*(1-c)+f*(1-s)*c+p*s*c}};export{k as a,de as i,pe as n,M as o,ue as r,N as s,Q as t};