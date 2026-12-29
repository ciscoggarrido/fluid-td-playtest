//# allFunctionsCalledOnLoad
import{io as e,ro as t}from"./three.core-DYovrwfO.js";import{t as n}from"./art-pass-BnT88r0_.js";var r=.5,i=(e,t,n)=>e<t?t:e>n?n:e;function a(e,t,n){let r=i((n-e)/(t-e),0,1);return r*r*(3-2*r)}function o(e,t,n=0){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n+7,0x4bf19f61);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}function s(e,t,n,r,i,a,o=0){let s=Math.abs(e-n)-i+o,c=Math.abs(t-r)-a+o;return Math.hypot(Math.max(s,0),Math.max(c,0))+Math.min(Math.max(s,c),0)-o}var c=e=>{let t=e.slice(1).map((t,n)=>[e[n],t]).filter(([e,t])=>{let n=Math.abs(t[0]-e[0]),r=Math.abs(t[1]-e[1]);return Math.hypot(n,r)>.3||n<.001!=r<.001});if(!t.length)return[e[0],e[e.length-1]];let n=[t[0][0]];for(let e=1;e<t.length;e++){let[r,i]=t[e-1],[a,o]=t[e],s=i[0]-r[0],c=i[1]-r[1],l=o[0]-a[0],u=o[1]-a[1],d=s*u-c*l;if(Math.abs(d)>.3*Math.hypot(s,c)*Math.hypot(l,u)){let e=((a[0]-r[0])*u-(a[1]-r[1])*l)/d;n.push([r[0]+s*e,r[1]+c*e])}else Math.abs(d)>.001&&n.push(i)}return[...n,t[t.length-1][1]]},l=.8,u=.18,d=1.6,f=.55,p=20,m=new Uint32Array,h=new Float32Array;function g(e,t,n){let r=1/0;for(let[i,a,o,s]of e){let e=Math.max(0,Math.abs(t-i)-o),c=Math.max(0,Math.abs(n-a)-s);r=Math.min(r,e*e+c*c)}return Math.sqrt(r)}var _=class{t=0;secs;hurry=!1;from;back;far;turfs=[];step=-1;constructor(e,t,n,r){this.from=e,this.back=t,this.far=Math.max(n,1),this.secs=i(.55+.075*this.far,.8,2.3);for(let e of r)this.sort(e)}since(e){let t=i(e/this.far,0,1)**+l;return this.t-this.secs*(this.back?1-t:t)}get over(){return this.t>this.secs+(this.back?2.1500000000000004:1.5)}sort(e){let{shown:t,goal:n,wide:r}=e,i=new Uint32Array(t.buffer,t.byteOffset,t.length/4),a=new Uint32Array(n.buffer,n.byteOffset,n.length/4),o=r/16;m.length<i.length&&(m=new Uint32Array(i.length),h=new Float32Array(i.length));let s=0,c=0;for(let t=0;t<r;t+=2)for(let n=0;n<r;n+=2){let l=-1;for(let u=0;u<4;u++){let d=(t+(u>>1))*r+n+(u&1);i[d]!==a[d]&&(l<0&&(s=Math.max(s,l=-this.since(g(this.from,e.x+(n+1)/o,e.z+(t+1)/o)))),m[c]=d,h[c++]=l)}}if(!c)return;let l=e=>Math.floor(Math.max(0,e)*60),u=new Uint32Array(l(s)+2),d=new Uint32Array(c),f=new Float32Array(c);for(let e=0;e<c;e++)u[l(h[e])+1]++;for(let e=1;e<u.length;e++)u[e]+=u[e-1];for(let e=0;e<c;e++){let t=u[l(h[e])]++;d[t]=m[e],f[t]=h[e]}this.turfs.push({it:e,order:d,at:f,old:t.slice(),done:0})}run(e,t){this.t+=e*(this.hurry?3:1);let n=Math.floor(this.t*p);if(n===this.step)return;this.step=n;let{t:r}=this;for(let e of this.turfs){let{order:n,at:o,old:s,it:{shown:c,goal:l}}=e,p=!1,m=!0;for(let t=e.done;t<n.length&&o[t]-.1<r;t++){let h=n[t]*4,g=r-o[t],_=l[h]<s[h];if(p=!0,_){let n=i((g-f)/d,0,1);if(n<1?m=!1:m&&(e.done=t+1),g<f)continue;c[h]=l[h],c[h+1]=Math.max(l[h+1],225*(1-a(0,1,n))),c[h+2]=l[h+2]*n,c[h+3]=n<1?0:l[h+3]}else{let n=i((g+.1)/u,0,1);n<1?m=!1:m&&(e.done=t+1);for(let e=0;e<4;e++)c[h+e]=s[h+e]+(l[h+e]-s[h+e])*n}}p&&t(e.it)}}end(e){for(let{it:t}of this.turfs)t.shown.set(t.goal),e(t)}size(e,t){let n=i((this.since(g(this.from,e.x,e.z))-(t?.3:0))/(t?.36:.22),0,1);if(!t)return 1-n*n;let r=n-1;return 1+2.4*r*r*r+1.4*r*r}},v=new URLSearchParams(typeof location<`u`?location.search:``),y=v.get(`basefloor`),b=n(`floor`),x=typeof location<`u`&&y!==`0`,S=Number(v.get(`floorage`))||0,C=x&&v.get(`ruins`)!==`0`,w=y===`military`||y===`natural`||y===`civic`?y:void 0,T=v.get(`biome`)===`desert`?`desert`:v.get(`biome`)===`snow`?`snow`:`meadow`,E=x&&v.get(`floorin`)!==`0`,D={floorColour:{value:null},floorPages:{value:new Uint32Array(256)},floorGrass:{value:null},floorGarden:{value:0},...E?{floorWas:{value:new Uint32Array(256)},floorTurn:{value:new e},floorFrom:{value:Array.from({length:8},()=>new e(1e4,1e4,0,0))},floorGlow:{value:new t}}:{}};function O(e){x&&Object.assign(e.uniforms,D)}var k=(16+2*r).toFixed(1),A=(e,t)=>`
  vec4 ${e}(vec2 at,vec2 alongX,vec2 alongY){
    ivec2 page=clamp(ivec2(floor(at/16.)),ivec2(0),ivec2(31));
    int n=page.y*32+page.x;
    uint layer=(${t}[n>>4][(n>>2)&3]>>uint(8*(n&3)))&255u;
    vec2 inPage=(at-vec2(page)*16.+${r.toFixed(2)})/${k};
    vec4 paint=textureGrad(floorColour,vec3(inPage,float(max(layer,1u)-1u)),alongX/${k},alongY/${k});
    return layer==0u?vec4(0.):paint;
  }
`,j=`
  uniform uvec4 floorWas[64]; uniform vec4 floorTurn,floorFrom[8]; uniform vec3 floorGlow;
  ${A(`floorBefore`,`floorWas`)}
  float floorSince(vec2 at){
    float d=1e8;
    for(int n=0;n<8;n++){vec2 q=max(abs(at-floorFrom[n].xy)-floorFrom[n].zw,0.);d=min(d,dot(q,q));}
    float f=pow(clamp(sqrt(d)/abs(floorTurn.w),0.,1.),${l});
    return floorTurn.y-floorTurn.z*(floorTurn.w<0.?1.-f:f);
  }
  float floorApart(vec4 a,vec4 b){vec3 d=abs(a.rgb*a.a-b.rgb*b.a);return max(abs(a.a-b.a),2.*max(d.r,max(d.g,d.b)));}
  vec4 floorMix(vec4 a,vec4 b,float u){float solid=mix(a.a,b.a,u);return vec4(mix(a.rgb*a.a,b.rgb*b.a,u)/max(solid,.0001),solid);}
  float floorDice(vec2 at){return fract(sin(dot(at,vec2(41.3,289.1)))*43758.55);}
  /** The floor as it is now. \`glow\`: light of its own. */
  vec4 floorTurned(vec2 at,vec2 alongX,vec2 alongY,float crisp,vec4 grain,out vec3 glow){
    vec4 now=floorPaint(at,alongX,alongY),was=floorBefore(at,alongX,alongY),nowWide=floorPaint(at,3.*alongX,3.*alongY),wasWide=floorBefore(at,3.*alongX,3.*alongY);
    now=clamp(now+.6*crisp*(now-nowWide),0.,1.);was=clamp(was+.6*crisp*(was-wasWide),0.,1.);
    bool back=floorTurn.w<0.;
    float apart=smoothstep(.03,.12,floorApart(now,was));
    float loose=.5*(grain.b-.5)+.18*sin(at.x*1.9+2.*sin(at.y*1.3))+.18*sin(at.y*2.3+1.7*sin(at.x*1.1)),s=floorSince(at)+.10*loose;
    // Light first: the lines of the floor are drawn, then the surface comes in between them.
    vec4 it=back?wasWide:nowWide,soft=back?floorBefore(at,7.*alongX,7.*alongY):floorPaint(at,7.*alongX,7.*alongY);
    float line=smoothstep(.04,.13,floorApart(it,soft)),block=floorDice(floor(at*2.));
    if(back){
      glow=floorGlow*apart*line*smoothstep(-.12,.06,s)*(1.-smoothstep(.40,.40+.45*block+.1,s))*1.5;
      return floorMix(was,now,smoothstep(.02,.30,s-.12*block));
    }
    float first=step(0.,s);
    glow=floorGlow*apart*(line*first*1.7*exp(-2.6*max(0.,s-.18))+.45*exp(-30.*abs(s))+.14*first*exp(-6.*s));
    return floorMix(was,now,smoothstep(.30,.62,s-.22*block));
  }
`,M={head:x?`
  uniform mediump sampler2DArray floorColour; uniform uvec4 floorPages[64]; float floorLaid=0.;
  ${A(`floorPaint`,`floorPages`)}${E?j:``}`:``,shade:x?`grassShade*=1.-floorLaid;`:``,bare:x?`1.-floorLaid`:`1.`,paint:e=>x?`
    {
      // Drawn larger than it is a picture goes soft. So its edges get a grain of their own, and what differs from its surroundings
      // differs a little more; from further off neither.
      vec2 floorX=dFdx(here.xz),floorY=dFdy(here.xz);
      float floorPer=float(textureSize(floorColour,0).x)/${k},floorClose=1.-smoothstep(.45,1.4,(abs(floorX.x)+abs(floorY.x))*floorPer);
      vec2 floorAt=here.xz+floorClose*1.44/floorPer*(${e?`fsSpeck.ab`:`fsGrain.ab`}-.5);
      vec4 laid;
      ${E?`vec3 floorShine=vec3(0.);
      if(floorTurn.x>.5)laid=floorTurned(floorAt,floorX,floorY,floorClose,fsGrain,floorShine);
      else`:``}{
        laid=floorPaint(floorAt,floorX,floorY);
        vec4 wide=floorPaint(here.xz,3.*floorX,3.*floorY);
        laid=clamp(laid+.6*floorClose*(laid-wide),0.,1.);
      }
      laid.a*=step(fsKind,.5);
      floorLaid=laid.a;${b?`
      // Compress the value of the painted floor, not the land, its alpha or the construction light.
      // Keep dark grooves and bright curbs distinct; only strongly saturated cyan inlays take a second reduction.
      float floorSolid=smoothstep(.72,.97,laid.a),floorValue=dot(laid.rgb,vec3(.2126,.7152,.0722));
      float floorGain=clamp((.72*floorValue+.28*.23)/max(floorValue,.001),.80,1.22);
      laid.rgb*=mix(1.,floorGain,floorSolid);
      float floorLamp=smoothstep(.18,.48,min(laid.g,laid.b)-laid.r)*smoothstep(.20,.50,max(laid.g,laid.b));
      laid.rgb=mix(laid.rgb,vec3(dot(laid.rgb,vec3(.2126,.7152,.0722))),.12*floorLamp*floorSolid)*(1.-.10*floorLamp*floorSolid);`:``}
      ${e?`diffuseColor.rgb=mix(diffuseColor.rgb,laid.rgb*(1.+${b?`.13`:`.20`}*(fsGrain.b-.5)+${b?`.13`:`.20`}*(fsRough.b-.5)+${b?`.22`:`.34`}*(fsSpeck.a-.5)+${b?`.14`:`.22`}*(fsGrain.a-.5)),laid.a);
      fsBump=mix(fsBump,.0032*fsSpeck.a+.0026*fsRough.b,laid.a);
      roughnessFactor=mix(roughnessFactor,.86,laid.a);`:`diffuseColor.rgb=mix(diffuseColor.rgb,laid.rgb*(1.+${b?`.12`:`.18`}*(fsGrain.b-.5)+${b?`.16`:`.24`}*(fsGrain.a-.5)),laid.a);
      paintedTurf*=1.-laid.a;`}
      ${E?`totalEmissiveRadiance+=floorShine*step(fsKind,.5);`:``}
    }
`:``},N=x?`
  uniform sampler2D floorGrass; uniform float floorGarden;
  float floorLeft(vec2 at){return 1.-textureLod(floorGrass,at,0.).r;}
  float floorLength(vec2 at){vec2 v=textureLod(floorGrass,at,0.).gb;return 1.-v.x+.5*v.y;}
  // A garden is a deeper green than the meadow, and mown grass a paler one.
  vec3 floorTint(vec2 at){
    // What comes up in a ruin is darker: only there grass is said to be shorter and longer at once.
    vec2 own=textureLod(floorGrass,at,0.).gb,v=own*floorGarden;
    float wild=smoothstep(.05,.3,min(own.x,own.y));
    return mix(mix(vec3(1.),vec3(1.20,1.10,.78),min(1.,1.7*v.x))*mix(vec3(1.),vec3(.62,.86,.78),min(1.,2.*v.y)),vec3(.66,.80,.62),wild);
  }
`:`
  float floorLeft(vec2 at){return 1.;}
  float floorLength(vec2 at){return 1.;}
`,P={redraw:0},F=x?`furBed=texelFetch(furBlooms,ivec2(fi),0).r;fo*=furBed>.5&&furBed<.95?.5+.4*furHash(fi,23u).x:1.;`:``,I=x?`furBed`:`texelFetch(furBlooms,ivec2(fi),0).r`,L=x?`
  float furBed=1.;
  vec3 floorPetal(vec2 square,vec4 own,float r){
    if(furBed>.95)return furPetal(square,own,r);
    vec3 petal=furBed<.65?vec3(.95,.93,.86):furBed<.75?vec3(.92,.48,.62):furBed<.85?vec3(.50,.36,.86):vec3(.96,.76,.26);
    return mix(petal,vec3(.96,.80,.30),step(r,.26))*(.88+.2*r)*(.92+.16*own.z);
  }
`:``,R=e=>x?`
  float bed=textureLod(floorGrass,(square+.5)*furFlower.z/${e},0.).a;
  if(blooms.r<.5&&furHash(square,19u).x<bed){
    vec2 p=square*furFlower.z*.16;
    float hue=.65*furBloomNoise(p+31.)+.35*furBloomNoise(p*2.7+7.)+.16*(furHash(square,19u).y-.5);
    blooms.r=hue<.45?.6:hue<.56?.7:hue<.93?.8:.9;
  }
`:``;export{r as S,g as _,P as a,o as b,R as c,M as d,L as f,_ as g,O as h,F as i,N as l,w as m,D as n,T as o,C as p,I as r,E as s,x as t,S as u,s as v,a as x,c as y};