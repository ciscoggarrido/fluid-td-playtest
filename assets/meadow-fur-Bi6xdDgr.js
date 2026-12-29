//# allFunctionsCalledOnLoad
import{n as e}from"./three.module-Cl2s3u88.js";import{g as t,n,t as r}from"./world-jce15kb-.js";import{$r as i,A as a,Fi as o,Fr as s,Gt as c,Ja as l,Rn as u,Yt as d,_r as f,an as p,ar as m,do as h,ea as g,fa as _,ft as v,io as y,j as b,mr as x,ro as S,zi as C}from"./three.core-DYovrwfO.js";import{i as w,ot as ee,st as T}from"./surface-DyXZc0-4.js";import{a as E}from"./floor-light-B4D0Tmpn.js";import{t as D}from"./part-texture-DSbEUo2n.js";import{t as O}from"./blight-CSZ1f8Cj.js";import{r as k}from"./polish-BIcbsQXk.js";import{t as A}from"./withered-B-ujHndh.js";import{i as te,n as j}from"./shader-noise-BpngFJIe.js";import{i as ne,n as M}from"./nap-tone-ChVKhOSz.js";import{l as N,t as P}from"./surface-CU3uqEdt.js";import{t as re}from"./ahead-Ba-TC8Xv.js";import{t as ie}from"./wind-BTusD0r-.js";import{a as ae,i as oe,t as se}from"./reacts-DZadOP4Y.js";import{t as ce}from"./marks-C7A8iA23.js";import{a as le,c as ue,f as de,i as fe,l as pe,n as me,r as he,t as ge}from"./glsl-Ca--Ohoe.js";var F={cut:.01,fade:6.5,fringe:.51,step:.36},I={seconds:14,steps:14,turns:4},L={rise:4,seconds:45,steps:30},_e={cut:.02,reach:4.4,step:.42,rise:2.2,fall:9,mark:38,round:.24},ve=120,ye=(e,t)=>({lo:new Int32Array(t).fill(e),hi:new Int32Array(t).fill(-1)}),be=class{texture;parts;marks;damp;ink;last=NaN;drying=!1;width;terrain;wetLo;wetHi;dampLo;dampHi;shown=new Uint8Array;left=new Float32Array;turn=0;stain;constructor(e,t,n){this.width=e,this.terrain=n,this.damp=new Float32Array(e*t),this.wetLo=new Int32Array(t),this.wetHi=new Int32Array(t),this.dampLo=new Int32Array(t).fill(e),this.dampHi=new Int32Array(t).fill(-1),this.ink=new Uint8Array(e*t*4),this.texture=new v(this.ink,e,t,i),this.texture.magFilter=this.texture.minFilter=u,this.texture.needsUpdate=!0,this.parts=new D(this.texture),this.marks=new Uint8Array(this.parts.changed.length)}update(e,t,n,r,i){let{damp:a,ink:o,terrain:s,width:c,wetLo:l,wetHi:u,dampLo:d,dampHi:f,marks:p,parts:{across:m}}=this;if(e===this.last)return;let h=e<this.last,g=!h&&Number.isFinite(this.last)?(e-this.last)/F.fade:0;if(this.last=e,h&&(a.fill(0),o.fill(0),this.stain=void 0,d.fill(c),f.fill(-1),this.drying=!1,this.shown.fill(0),this.parts.whole()),!t&&!this.drying)return;let _=e=>!!t&&t[e]>=F.cut&&!n?.[e]&&!r?.[e],v=l.length;for(let e=0;e<v;e++){if(l[e]=c,u[e]=-1,!t)continue;let n=i?i.lo[e]:0,r=i?i.hi[e]:c-1;for(;n<=r&&!_(e*c+n);)n++;for(;r>=n&&!_(e*c+r);)r--;n<=r&&(l[e]=n,u[e]=r)}let y=!1,b=!1;for(let e=0;e<v;e++){let i=d[e],h=f[e];for(let t=Math.max(0,e-1);t<=e+1&&t<v;t++)u[t]>=0&&(i=Math.min(i,l[t]-1),h=Math.max(h,u[t]+1));if(h<i)continue;i=Math.max(0,i),h=Math.min(c-1,h);let x=c,S=-1;for(let l=i,u=e*c+l;l<=h;l++,u++){let i=_(u),d=i?1:Math.max(0,a[u]-g);if(!i&&t&&!n?.[u]&&d<F.fringe){let e=s[u];(l>0&&_(u-1)&&Math.abs(s[u-1]-e)<F.step||l<c-1&&_(u+1)&&Math.abs(s[u+1]-e)<F.step||_(u-c)&&Math.abs(s[u-c]-e)<F.step||_(u+c)&&Math.abs(s[u+c]-e)<F.step)&&(d=F.fringe)}(n?.[u]||r?.[u])&&(d=0),d>0&&(S<0&&(x=l),S=l),a[u]=d;let f=Math.round(255*d),h=i?255:o[4*u+1]===255?0:o[4*u+1];(o[4*u]!==f||o[4*u+1]!==h)&&(o[4*u]=f,o[4*u+1]=h,b=!0,p[Math.floor(e/8)*m+Math.floor(l/8)]=1)}d[e]=x,f[e]=S,S>=0&&(y=!0)}this.drying=y,b&&(this.parts.mark(p),p.fill(0))}seep(e,t,n,r){let{width:i,terrain:a,ink:o,marks:s,parts:{across:c}}=this,l=this.wetLo.length,u=_e,d=this.stain??={now:new Float32Array(i*l),goal:new Float32Array(i*l),burn:new Float32Array(i*l),goals:ye(i,l),stained:ye(i,l),time:e,seen:e,gap:0,line:0,any:!1,busy:!1,left:!1},{now:f,goal:p,burn:m,goals:{lo:h,hi:g},stained:_}=d,v=n/u.reach,y=v*Math.SQRT2,b=(e,t,n)=>{let r=p[t]-n;r>p[e]&&Math.abs(a[t]-a[e])<u.step&&(p[e]=r)},x=!1,S=Math.min(4*l,Math.ceil(4*l*Math.max(0,e-d.seen)/u.round));for(d.seen=e;S>0;S--){let n=Math.floor(d.line/l),a=n===2?l-1-d.line%l:d.line%l;if(d.line||(d.any=!1),n===0){g[a]>=0&&p.fill(0,a*i+h[a],a*i+g[a]+1);let e=i,n=-1;for(let o=r?r.lo[a]:0,s=r?r.hi[a]:i-1,c=a*i+o;o<=s;o++,c++)t[c]>u.cut&&(p[c]=1,n<0&&(e=o),n=o);h[a]=e,g[a]=n,d.any||=n>=0}else if(n===1){if(a){let e=h[a],t=g[a],n=Math.max(t,g[a-1]+1);for(let r=Math.max(1,Math.min(e,h[a-1]-1)),o=a*i+r;r<i-1&&(r<=n||p[o-1]>0);r++,o++)p[o]<1&&(b(o,o-1,v),b(o,o-i,v),b(o,o-i-1,y),b(o,o-i+1,y)),p[o]>0&&(r<e&&(e=r),r>t&&(t=r));h[a]=e,g[a]=t}}else if(n===2){if(a<l-1){let e=h[a],t=g[a],n=Math.min(e,h[a+1]-1);for(let r=Math.min(i-2,Math.max(t,g[a+1]+1)),o=a*i+r;r>0&&(r>=n||p[o+1]>0);r--,o--)p[o]<1&&(b(o,o+1,v),b(o,o+i,v),b(o,o+i+1,y),b(o,o+i-1,y)),p[o]>0&&(r<e&&(e=r),r>t&&(t=r));h[a]=e,g[a]=t}}else{a||(d.gap=Math.max(0,e-d.time),d.time=e,d.left=!1);let t=d.gap/u.rise,n=d.gap/u.fall,r=d.gap/u.mark,l=Math.floor(a/8)*c,v=i,y=-1;for(let e=Math.min(h[a],_.lo[a]),c=Math.max(g[a],_.hi[a]),u=a*i+e;e<=c;e++,u++){if(!p[u]&&!f[u]&&!m[u])continue;f[u]=p[u]>f[u]?Math.min(p[u],f[u]+t):Math.max(p[u],f[u]-n),m[u]&&(m[u]=Math.max(0,m[u]-r)),(f[u]||m[u])&&(y<0&&(v=e),y=e),d.left=!0;let i=4*u+1,a=Math.round(ve*Math.max(f[u],m[u]));o[i]!==255&&o[i]!==a&&(o[i]=a,x=!0,s[l+Math.floor(e/8)]=1)}_.lo[a]=v,_.hi[a]=y}if(++d.line===4*l)d.line=0,d.busy=d.left;else if(d.line===l&&!d.any&&!d.busy){d.line=0,d.time=e;break}}x&&(this.parts.mark(s),s.fill(0))}burn(e,t,n,r,i,a){let{width:o,terrain:s,stain:c}=this,l=this.wetLo.length;if(!c)return;let u=e/a-.5,d=t/a-.5,f=r/a;for(let e=Math.max(0,Math.ceil(d-f));e<=Math.min(l-1,d+f);e++)for(let t=Math.max(0,Math.ceil(u-f));t<=Math.min(o-1,u+f);t++){let r=e*o+t,a=Math.hypot(t-u,e-d)/f;a>=1||Math.abs(s[r]-n)>1.2||(c.burn[r]=Math.max(c.burn[r],i*(1-a*a)),c.stained.lo[e]=Math.min(c.stained.lo[e],t),c.stained.hi[e]=Math.max(c.stained.hi[e],t))}c.busy=c.left=!0}blight(e,{w:t,d:n,map:r},i,a){let{width:o,marks:s,parts:{across:c}}=this,l=this.wetLo.length,u=Math.max(1,Math.round(o/t));this.shown.length!==2*r.length&&(this.shown=new Uint8Array(2*r.length),this.left=new Float32Array(r.length).fill(-1e9));let{shown:d,left:f}=this,p=[];for(let s=this.turn;s<n;s+=I.turns)for(let n=0,c=s*t;n<t;n++,c++){if(!r[c]&&!d[2*c]&&!d[2*c+1])continue;let t=!r[c]&&d[2*c]>0,m=!1;for(let e=s*u;e<Math.min(l,(s+1)*u)&&!m;e++)for(let t=a?Math.max(n*u,a.lo[e]):n*u,r=Math.min(o,(n+1)*u,a?a.hi[e]+1:o);t<r;t++)if(i[e*o+t]>=O.depth){m=!0;break}m||f[c]>e?f[c]=m?e:-1e9:t&&(f[c]=e);let h=e-f[c],g=h/I.seconds,_=r[c]&&g<1?Math.round(255*Math.ceil((1-g)*I.steps)/I.steps):0;if(!r[c]&&!m&&h<L.seconds){let e=Math.min(1,h/L.rise)*Math.min(1,(L.seconds-h)/(L.seconds-L.rise));_=Math.max(1,Math.round(255*Math.ceil(e*L.steps)/L.steps))}(d[2*c]!==r[c]||d[2*c+1]!==_)&&(d[2*c]=r[c],d[2*c+1]=_,p.push(n,s))}this.turn=(this.turn+1)%I.turns;for(let e=0;e<p.length;e+=2){let r=p[e],i=p[e+1],a=u>>1,f=Math.max(0,r*u-a),m=Math.min(o,(r+1)*u+a),h=Math.max(0,i*u-a),g=Math.min(l,(i+1)*u+a);for(let e=h;e<g;e++){let r=Math.max(0,Math.min(n-1,(e+.5)/u-.5)),i=Math.min(n-2,Math.floor(r)),a=r-i;for(let n=f;n<m;n++){let r=Math.max(0,Math.min(t-1,(n+.5)/u-.5)),s=Math.min(t-2,Math.floor(r)),c=r-s,l=2*(i*t+s),f=4*(e*o+n)+2;for(let e=0;e<2;e++)this.ink[f+e]=Math.round((1-a)*((1-c)*d[l+e]+c*d[l+2+e])+a*((1-c)*d[l+2*t+e]+c*d[l+2*t+2+e]))}}for(let e=Math.floor(h/8);e<=Math.floor((g-1)/8);e++)for(let t=Math.floor(f/8);t<=Math.floor((m-1)/8);t++)s[e*c+t]=1}p.length&&(this.parts.mark(s),s.fill(0))}},xe={value:0},Se=A+`
  ${j(`sapDice`)}
  ${te(`sapNoise`,`sapDice`)}
  vec2 sapWind(vec2 p){return vec2(.934*p.x-.358*p.y,.358*p.x+.934*p.y);}
  float sapFray(vec2 p){vec2 w=sapWind(p);return .30*(sapNoise(p*1.3)+.5*sapNoise(w*vec2(2.1,6.3)+9.1)-.75);}
  float sapEdge(float blight,vec2 p){return smoothstep(.54,.70,blight+sapFray(p));}
  // Drained land that is only hinted at: no edge to it, and never the same all over.
  float sapHint(float blight,vec2 p){return smoothstep(.30,.95,blight+1.4*sapFray(p))*(.62+.55*sapNoise(p*.45+17.));}
  float sapStraw(float blight,vec2 p){return smoothstep(.02,.16,blight)*smoothstep(.22,.46,blight+sapFray(p));}
`,Ce=`
  uniform float sapClock;
  // Smoke-thin lines, where two slow noises meet: here and there, never still.
  float sapTrace(vec2 p){
    vec2 slow=vec2(sapClock*.05,-sapClock*.035);
    float bend=sapNoise(p*.55+slow+4.)-.5;
    float line=1.-abs(2.*sapNoise(p*.62+1.7*bend+slow)-1.), thin=1.-abs(2.*sapNoise(p*1.5-2.*bend-slow+40.)-1.);
    float place=smoothstep(.59,.80,sapNoise(p*.23+vec2(sapClock*.021,60.)));
    return place*(pow(line,9.)+.55*pow(line,3.)*pow(thin,10.));
  }
  // sapNoise with its slope: x how high, yz how steep.
  vec3 sapSlope(vec2 p){
    vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f),du=6.*f*(1.-f);
    float a=sapDice(i),b=sapDice(i+vec2(1.,0.)),c=sapDice(i+vec2(0.,1.)),k=a-b-c+sapDice(i+1.);
    return vec3(a+(b-a)*u.x+(c-a)*u.y+k*u.x*u.y,du*(vec2(b-a,c-a)+k*u.yx));
  }
  // The slow curls of marble: bent, and bent again by the first bend. Ash and leylines are drawn along the same ones.
  vec2 sapFold(vec2 p){
    vec2 a=vec2(sapNoise(p*.17+3.),sapNoise(p*.17+37.))-.5;
    vec2 b=vec2(sapNoise(p*.45+2.1*a+11.),sapNoise(p*.45+2.1*a+71.))-.5;
    return p+3.6*a+1.5*b+.22*(vec2(sapNoise(p*2.3+2.*b),sapNoise(p*2.3+9.))-.5);
  }
  // How far the line is on which a noise crosses its middle, in blocks, and on which side of it p lies.
  float sapLine(vec2 p,vec2 scale,float seed,float level){vec3 n=sapSlope(p*scale+seed);return (n.x-.5)/(length(n.yz*scale)+level);}
  // Leylines, veined like marble. q: p in its fold. x: the lines, y: the stain that bleeds from one side of them,
  // z: how far the nearest long one is, in blocks, w: how strong they are here.
  vec4 sapLey(vec2 p,vec2 q,float px){
    float strong=smoothstep(.25,.75,sapNoise(p*.21+51.)), some=smoothstep(.35,.70,sapNoise(p*.33+8.)), swell=sapNoise(p*.7+3.);
    // A few long ones that swell and thin out, hairlines that cross them, and finer ones that branch off near both.
    float along=sapLine(sapWind(q),vec2(.10,.24),2.7,.02), hair=sapLine(vec2(.8*q.x+.6*q.y,.8*q.y-.6*q.x),vec2(.33,.17),31.4,.03);
    float web=sapLine(vec2(.6*q.x-.8*q.y,.8*q.x+.6*q.y),vec2(.62,.30),12.3,.05), near=strong*exp(-.55*abs(along))+.25*exp(-1.2*abs(hair));
    float wide=.012+.05*swell*swell*strong;
    float line=(.35+.65*strong)*(1.-smoothstep(wide*.3,wide+px+.02,abs(along)));
    line=max(line,.55*some*(1.-smoothstep(0.,px+.022,abs(hair))));
    line=max(line,.55*smoothstep(.15,.75,near)*(1.-smoothstep(0.,px+.014,abs(web))));
    float stain=(.3+.7*strong)*exp(-abs(along)*mix(7.,1.6,step(0.,along)))+.30*some*exp(-abs(hair)*mix(12.,3.,step(0.,hair)))+.22*near*exp(-abs(web)*mix(14.,4.,step(0.,web)));
    return vec4(line,stain,abs(along),strong);
  }
  // Sparks that lie on the ash and glint now and then, most of them on a leyline. px: a pixel, in blocks.
  float sapSpark(vec2 p,float ley,float px){
    vec2 cell=floor(p/.62), seed=vec2(sapDice(cell+7.9),sapDice(cell+63.1));
    float dice=sapDice(cell+29.), far=length(p-.62*(cell+.2+.6*seed)), size=max(.020+.018*seed.x,.8*px);
    float beat=pow(.5+.5*sin(sapClock*(.7+1.1*seed.y)+6.2832*dice),7.);
    float lit=step(dice,mix(.10,.62,1.-smoothstep(.15,.55,ley)))*(.10+.90*beat);
    return lit*(1.-smoothstep(size*.6,size*1.5,far)+.16*exp(-far*far/.010));
  }
  // Soot that has settled: smudges, and single flakes on and round them. No violet in it.
  float sapSoot(vec2 p,float px){
    float smudge=smoothstep(.44,.86,.62*sapNoise(sapWind(p)*vec2(.30,.62)+71.)+.26*sapNoise(p*1.7+13.)+.12*sapNoise(p*5.1+29.));
    vec2 cell=floor(p/.36), seed=vec2(sapDice(cell+17.3),sapDice(cell+83.9)), q=p-.36*(cell+.25+.5*seed);
    float size=.022+.045*seed.x*seed.x, far=length(vec2(q.x+q.y*(seed.y-.5),q.y*(1.+seed.x)));
    float flake=step(sapDice(cell+5.5),.06+.45*smudge)*(1.-smoothstep(size*.7,size+px,far));
    return max(.72*smudge,.85*flake);
  }
  // Clumps of dead grass, a few blocks apart, flat on the ash with their tips leaning downwind. x: blades, y: the dark at their feet.
  vec2 sapClump(vec2 p,float px){
    // Every column of cells starts somewhere else, and a small clump has more room to stand in: they form no rows.
    p.y+=3.6*sapDice(vec2(floor(p.x/3.6),5.7));
    vec2 cell=floor(p/3.6), seed=vec2(sapDice(cell+3.1),sapDice(cell+47.7));
    if(sapDice(cell+91.3)>.62)return vec2(0.);
    float size=.42+.62*sapDice(cell+23.9);
    vec2 q=p-3.6*cell-size*vec2(.95,1.05)-seed*(3.6-size*vec2(2.7,1.55));
    float wide=.95*size, tall=1.05*size, up=-q.y/tall;
    float foot=exp(-3.2*(q.x*q.x/(wide*wide)+5.*q.y*q.y/(tall*tall)));
    if(up<-.45||up>1.)return vec2(0.,foot);
    // Two rows of blades, each with its own foot and length, bent a little more toward its tip.
    float blades=0.;
    for(int k=0;k<2;k++){
      float u=(q.x-tall*up*(.30+.45*max(up,0.))+.05*float(k))/.115, id=floor(u), key=cell.x*7.+cell.y+31.*float(k);
      float mine=sapDice(vec2(id,key)), low=-.42*sapDice(vec2(id+.5,key+13.)), root=id*.115/wide;
      float high=(1.-root*root)*(.40+.60*mine), rise=(up-low)/max(high-low,.05);
      float thick=.5*(1.-rise), soft=.10+px/.115;
      blades=max(blades,step(rise,1.)*step(0.,high)*smoothstep(0.,.35,rise)*(1.-smoothstep(thick-soft*.5,thick+soft*.5,abs(u-id-.5))));
    }
    return vec2(blades,foot);
  }
`;function we(e,t,n,r,i=`1.`,a=i,o=`soil`,s,c=k){let l=o===`soil`;e.uniforms.uDamp=t,l&&(e.uniforms.sapClock=xe),e.fragmentShader=`uniform sampler2D uDamp;
`+Se+(l?Ce:``)+e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`
      #include <metalnessmap_fragment>
      vec2 spillUV=here.xz/vec2(${n}.,${r}.);
      vec4 dampMask=texture2D(uDamp,spillUV);
      // Taken out here: Direct3D would work out all of the blight for every pixel for one derivative inside it.
      ${l?`float sapPixel=length(fwidth(here.xz));`:``}
      // The living goo dries the grass beside it a little, as the land it leaves behind is dried.
      float drained=${c?`max(dampMask.b,drainedBeside(dampMask))`:`dampMask.b`};
      if(drained>0.){
        float sap=${c?`sapHint`:`sapEdge`}(drained,here.xz)*${a}*SAP_ASH, sapLuma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
        diffuseColor.rgb=mix(diffuseColor.rgb,sapLuma*vec3(1.62,1.09,.20),SAP_STRAW*sapStraw(drained,here.xz)*${a}*(1.-sapEdge(drained,here.xz)*(1.-${a})));
        vec2 lain=sapWind(here.xz);
        // Warm where the wind has swept it, charcoal between, with the grain of grass that has lain down in it.
        ${l?`
        vec2 fold=sapFold(here.xz), drift=sapWind(fold);
        float swept=smoothstep(.30,.72,.62*sapNoise(drift*vec2(.13,.40)+3.3)+.38*sapNoise(drift*vec2(.36,1.35)+8.)), curl=sapNoise(drift*vec2(.55,2.6)+61.);
        float grain=.6*sapNoise(lain*vec2(1.7,9.))+.4*sapNoise(lain*vec2(4.5,27.)+7.);
        vec3 ash=mix(vec3(.094,.079,.074),vec3(.225,.172,.140),swept)*(.78+.40*grain)*(.90+.20*curl)*(.88+.40*min(sapLuma,.5));
        vec2 clump=sapClump(here.xz,sapPixel);
        ash*=(1.-.30*clump.y)*(1.-.62*clump.x);
        // Cliffs beside it lose their colour too, in streaks.
        float wall=(1.-${a})*smoothstep(.06,.42,drained)*(.72+.28*sapNoise(vec2((here.x+here.z)*2.1,here.y*.55)+7.));
        ${s?`float runs=here.x*.83-here.z*.56, run=.25+2.3*sapNoise(vec2(runs*1.9,3.))*sapNoise(vec2(runs*5.3,here.y*.2+8.));
        wall*=1.-smoothstep(.35*run,run,${s});
        `:``}diffuseColor.rgb=mix(diffuseColor.rgb,sapLuma*vec3(.80,.66,.62),.88*SAP_ASH*wall);
        // Leylines run through it like the veins of marble: fine and dark, with a violet stain that bleeds from one side.
        vec4 ley=sapLey(here.xz,fold,sapPixel);
        ash=mix(ash,ash*vec3(1.16,1.10,1.34)+vec3(.012,.009,.022),.75*ley.y)*(1.-.46*ley.x);
        ash=mix(ash,vec3(.026,.025,.024),sapSoot(here.xz,sapPixel));
        // What is left of its life glows faintly in them, glints on the ash, and lifts off as smoke where the goo has only just gone.
        float fresh=dampMask.a*dampMask.b, pulse=smoothstep(.42,.78,sapNoise(here.xz*.31+vec2(-sapClock*.11,sapClock*.07)));
        totalEmissiveRadiance+=sap*(vec3(.34,.12,.80)*ley.x*ley.w*(.008+.055*pulse+.08*fresh)
          +vec3(.85,.42,1.75)*sapSpark(here.xz,ley.z+1.-ley.w,sapPixel)
          +vec3(.30,.13,.62)*sapTrace(here.xz)*(.10+.50*fresh));
        `:`
        ${o===`coat`&&!c?`if(sap>.25+.70*sapNoise(here.xz*vec2(9.,5.)))discard;`:``}
        float swept=smoothstep(.30,.78,.7*sapNoise(lain*vec2(.16,.42)+3.3)+.3*sapNoise(lain*vec2(.5,1.5)+8.));
        vec3 ash=${c?`sapLuma*mix(vec3(1.00,.90,.70),vec3(1.34,1.12,.74),swept)`:`mix(vec3(.094,.079,.074),vec3(.225,.172,.140),swept)*(.30+.9*min(sapLuma,.4))`};
        `}
        diffuseColor.rgb=mix(diffuseColor.rgb,ash,sap);
        roughnessFactor=mix(roughnessFactor,1.,sap);
      }
      ${l?``:`
      // Where a Siphon has restored the land it blooms for a while: young green, and small flowers that open and close again.
      float regrown=dampMask.a-drained;
      if(regrown>0.){
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.02,1.26,.62)+vec3(.010,.045,.0),.62*regrown);
        ${o===`coat`?`
        vec2 bed=floor(here.xz/.62), seed=vec2(sapDice(bed+37.1),sapDice(bed+5.3)), off=here.xz-.62*(bed+.25+.5*seed);
        float mine=sapDice(bed+77.7), open=smoothstep(.45*mine,.45*mine+.2,regrown)*step(sapDice(bed+11.9),.62+.38*sapNoise(here.xz*.4));
        float size=(.075+.055*seed.x)*open, far=length(off), petals=size*(.74+.26*cos(5.*atan(off.y,off.x)+6.28*mine));
        vec3 flower=mine<.45?vec3(.92,.90,.80):mine<.75?vec3(.95,.62,.08):vec3(.90,.38,.55);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(flower,vec3(.95,.55,.05),step(far,.3*size)),(1.-smoothstep(petals-.012,petals+.012,far))*step(.01,open));
        `:``}
      }`}
      float wetSoil=smoothstep(.015,.84,dampMask.r)*${i};
      // Under standing water the ground keeps its light, or the water over it reads as mud.
      diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.46,.54,.55),vec3(.78,.86,.84),${c?`smoothstep(.5,1.,dampMask.g)`:`dampMask.g`}),wetSoil);
      roughnessFactor=mix(roughnessFactor,.32,wetSoil);
    `)}var Te=`
  uniform sampler2D flood;
  uniform float floodTime;
  const vec2 uBox=vec2(${n.w}.,${n.d}.);
  const vec2 uTexel=1./(uBox*${w(t).toFixed(2)});
  #define uField flood
  #define uTime floodTime
  ${P}
  ${N}
  #undef uField
  #undef uTime

  // Input: a planted foot in Studio units. XY points away from the pool,
  // Z bunches the dry pile, W lays it flat and buries it under the lip.
  vec4 napFront(vec3 foot) {
    vec3 p=foot*2.;
    vec2 uv=p.xz/uBox;
    vec2 raw=texture2D(flood,uv).rg;
    if(raw.g<=-.18 || raw.r<p.y-.31)return vec4(0.);
    float shelf=smoothstep(-.30,-.10,raw.r-p.y);
    if(raw.g>=.26)return vec4(0.,0.,0.,shelf);
    vec2 edge=bodyAt(p.xz).rg;
    // Keep an extrapolated pool below a wall from shaving the dry top.
    float seat=smoothstep(-.30,-.10,edge.r-p.y);
    float nearBand=smoothstep(-.18,-.12,raw.g)*(1.-smoothstep(.17,.26,raw.g));
    float wet=mix(shelf*smoothstep(-.004,.053,raw.g),
                  seat*smoothstep(-.004,.053,edge.g),nearBand);
    float ridge=nearBand*seat*smoothstep(-.139,-.030,edge.g)*(1.-wet);
    if(ridge<=0.)return vec4(0.,0.,0.,wet);
    // A flat remnant should only mat the grass, not stand it on end.
    vec2 e=vec2(uTexel.x,0.), n=vec2(0.,uTexel.y);
    vec2 g=vec2(texture2D(flood,uv-e).g-texture2D(flood,uv+e).g,
                texture2D(flood,uv-n).g-texture2D(flood,uv+n).g);
    float slope=length(g);
    return vec4(g/max(.045,slope),ridge*smoothstep(.024,.13,slope),wet);
  }
`,{floor:Ee,max:R,min:z,abs:B,round:V,cos:De,sin:Oe}=Math,H=2.5,U=(e,t,n)=>{let r=z(1,R(0,(n-e)/(t-e)));return r*r*(3-2*r)},ke=e=>V(255*z(1,R(0,e/H))),W=T?7.5:1.5,Ae=e=>z(255,1+R(0,V(e*4))),je=(e,t)=>(n,r)=>e(n*2,r*2)>.22&&t(n*2,r*2)===`shelf`,Me={across:5,down:4,furPitch:4,shellPitch:2},Ne=(e,t,{across:n,down:r,furPitch:i,shellPitch:a})=>`fur ${e}x${t} by ${i}, ${n}x${r} shells by ${a}`;function Pe(e,t,n,r,{across:i,down:a,furPitch:o,shellPitch:s}){let c=n*o,l=r*o,u=e=>T?.13+ee*2/o*e:.13,d=[[0,1,2],[1,Math.SQRT2,Math.sqrt(5)],[2,Math.sqrt(5),2*Math.SQRT2]].map(e=>e.map(u)),f=d[0][1],p=u(Math.SQRT2*o/s),m=new Uint8Array(c*l),h=new Float32Array(c*l);for(let n=0;n<l;n++)for(let r=0;r<c;r++){let i=(r+.5)/o,a=(n+.5)/o,s=n*c+r;h[s]=e(i*2,a*2),m[s]=+!!t(i,a)}let g=new Uint8Array(c*l*4),_=(e,t,n,r,i)=>{let a=De(e),o=Oe(e);return(e,s)=>ne((e*a-s*o)/t+n,(e*o+s*a)/t+r,i)},v=_(.61,3.9,5.1,-2.7,3107613),y=_(-1.1,1.7,-9.3,4.4,7455653),b=_(2.3,8.5,1.9,7.7,4973267);for(let e=0;e<l;e++)for(let t=0;t<c;t++){let n=e*c+t;if(!m[n])continue;let r=0,i=0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=(2-B(o))*(2-B(a)),u=t+o,f=e+a;if(i+=s,u<0||f<0||u>=c||f>=l)continue;let p=f*c+u;m[p]&&B(h[p]-h[n])<d[B(a)][B(o)]&&(r+=s)}let a=(t+.5)/o,s=(e+.5)/o,u=.5+.5*(.72*v(a,s)+.38*y(a,s)),f=.5+.6*b(a,s);g[n*4]=V(255*U(.6,1,r/i)),g[n*4+1]=V(255*z(1,R(0,u))),g[n*4+2]=V(255*z(1,R(0,f)))}let x=new Uint8Array(c*l*4),S=new Uint8Array(c*l);for(let e=0;e<c*l;e++)S[e]=e%c&&m[e]===m[e-1]&&(!m[e]||h[e]===h[e-1])?z(5,S[e-1]+1):1;let C=(e,t,n)=>{if(e<2||t<2||e>=c-2||t>=l-2)return!1;for(let e=n-2*c;e<=n+2*c;e+=c)if(S[e+2]<5||m[e]!==m[n]||m[n]&&h[e]!==h[n])return!1;return!0};for(let e=0;e<l;e++)for(let t=0;t<c;t++){let n=e*c+t,r=m[n]?h[n]:-1/0;if(C(t,e,n))continue;let i=0,a=0,o=0,s=0,u=0;for(let f=-2;f<=2;f++)for(let p=-2;p<=2;p++){if(!p&&!f)continue;let g=t+p,_=e+f,v=1/(p*p+f*f),y=_*c+g,b=g>=0&&_>=0&&g<c&&_<l;if(!(m[n]&&b&&h[y]>r+d[B(f)][B(p)])){if(s+=v,m[n]){if(b&&m[y]&&B(h[y]-r)<d[B(f)][B(p)]){o+=v;continue}i+=p*v,a+=f*v}else b&&m[y]&&h[y]>=h[n]-.02&&(i-=p*v,a-=f*v,u=R(u,1-(B(p)+B(f)-1)/3))}}let f=Math.hypot(i,a);if(f<1e-6)continue;let p=m[n]?U(.97,.5,o/s):u;p<=0||(x[n*4]=V(127.5+127.5*i/f),x[n*4+1]=V(127.5+127.5*a/f),x[n*4+2]=V(255*z(1,p)),x[n*4+3]=255)}let w=new Float32Array(c*l),E=(e,t)=>m[t]&&B(h[t]-h[e])>=f;for(let e=0;e<l;e++)for(let t=0;t<c;t++){let n=e*c+t;m[n]&&!(t<c-1&&E(n,n+1)||t>0&&E(n,n-1)||e<l-1&&E(n,n+c)||e>0&&E(n,n-c))&&(w[n]=1e9)}let D=Math.SQRT2,O=(e,t,n)=>{w[t]+n<w[e]&&(w[e]=w[t]+n)};for(let e=0;e<l;e++)for(let t=0;t<c;t++){let n=e*c+t;w[n]&&(t>0&&O(n,n-1,1),e>0&&(O(n,n-c,1),t>0&&O(n,n-c-1,D),t<c-1&&O(n,n-c+1,D)))}for(let e=l-1;e>=0;e--)for(let t=c-1;t>=0;t--){let n=e*c+t;w[n]&&(t<c-1&&O(n,n+1,1),e<l-1&&(O(n,n+c,1),t<c-1&&O(n,n+c+1,D),t>0&&O(n,n+c-1,D)))}let k=new Uint8Array(c*l*4);new Uint32Array(k.buffer).fill(0xff00ff00);for(let e=0;e<c*l;e++)w[e]&&(k[e*4]=ke(w[e]/o));let A=Array.from({length:i*a},()=>({pos:[],index:[],tilt:[]})),te=(t,n,r,i)=>{let a=(e((t+r)*2,(n+i)*2)-e((t-r)*2,(n-i)*2))/2;return B(a)<1.45?a:0},j=n*s,M=r*s,N=o/s,P=new Int32Array(4*(j+1)*(M+1));for(let t=0;t<M;t++)for(let n=0;n<j;n++){let r=NaN;for(let e=0;e<N&&Number.isNaN(r);e++)for(let i=0;i<N;i++){let a=(t*N+e)*c+n*N+i;if(g[a*4]>0){r=h[a];break}}if(Number.isNaN(r))continue;for(let e=0;e<N;e++)for(let i=0;i<N;i++)g[((t*N+e)*c+n*N+i)*4+3]=Ae(r);let o=z(i-1,Ee((n+.5)*i/j)),l=z(a-1,Ee((t+.5)*a/M))*i+o,u=A[l],d=(t,n)=>{let i=t/s,a=n/s,o=e(i*2,a*2),c=(B(o-r)<p?o:r)/2+.004,d=4*(n*(j+1)+t);for(;P[d];d++){let e=Ee((P[d]-1)/A.length);if((P[d]-1)%A.length===l&&Math.fround(u.pos[3*e+1])===Math.fround(c))return e}let f=u.pos.length/3;return P[d]=1+l+f*A.length,u.pos.push(i,c,a),T&&u.tilt.push(te(i,a,.5,0),te(i,a,0,.5)),f},f=d(n,t),m=d(n+1,t),_=d(n,t+1),v=d(n+1,t+1);u.index.push(f,_,m,m,_,v)}return{map:g,lip:x,nooks:k,shells:A.filter(e=>e.index.length).map(({pos:e,index:t,tilt:n})=>({position:new Float32Array(e),index:new(e.length/3>65535?Uint32Array:Uint16Array)(t),tilt:T?new Float32Array(n):void 0}))}}var Fe=`layout(depth_greater) out highp float gl_FragDepth;
`,Ie=`#version 300 es
`,Le=new WeakMap;function Re(e){if(!e)return``;let t=Le.get(e);if(t===void 0&&(t=e.getExtension(`EXT_conservative_depth`)?Fe:``,Le.set(e,t),t)){let t=e.shaderSource.bind(e);e.shaderSource=(e,n)=>t(e,n.includes(Fe)?n.replace(Ie,Ie+`#extension GL_EXT_conservative_depth : require
`):n)}return t}function ze(e,t,n,r){let i=e.map((e,r)=>{let i=Math.max(e.minX-t,0,t-e.maxX),a=Math.max(e.minZ-n,0,n-e.maxZ);return{i:r,d:i*i+a*a}}).sort((e,t)=>e.d-t.d||e.i-t.i),a=Math.max(0,Math.min(r,i.length));return{indices:i.slice(0,a).map(e=>e.i),radius:a<i.length?Math.sqrt(i[a].d):-1}}function Be(e,t,n,r){let i=new Float32Array(t*n),a=new Uint8Array(i.length),o=0,s=0,c=0;for(let n of e)for(let e=0;e<n.length;e+=3){s++;let l=Math.round(n[e]*r),u=Math.round(n[e+2]*r)*t+l,d=Math.fround(n[e+1]);a[u]?i[u]!==d&&a[u]===1&&(a[u]=2,c++):(o++,a[u]=1),i[u]=d}let l=new Float32Array(o*3),u=new Uint8Array(o),d=0;for(let e=0;e<a.length;e++)a[e]&&(l[3*d]=e%t/r,l[3*d+1]=i[e],l[3*d+2]=Math.floor(e/t)/r,u[d]=+(a[e]===2),d++);return{position:l,joint:u,height:i,input:s,ambiguous:c}}var{cols:G,rows:K}=r,{floor:q,max:J,min:Y,round:Ve,cos:He,sin:Ue,PI:We}=Math,Ge={length:.48,spacing:.05,thickness:1.37,fluff:.95,uneven:.8,patches:1,clumpSize:.4,tuft:.35,parting:.6,clumpVary:.2,clumpLean:.2,shells:40,rootShade:0,tipLight:.4,tipWarm:.89,hue:5,saturation:1,brightness:1,jitter:.105,drift:.9,softness:.6,groundShade:.4,glow:.4,windAngle:-21,lean:.4,gust:.52,gustSize:7,gustSpeed:3.2,sheen:.22,flutter:.35,trim:.07,peek:.12,splash:1.2,spill:1.5,flowers:.3,flowerSize:.08,flowerSpacing:.32,flowerClusters:.75,flowerNooks:.75,flowerPatch:2.2,velvet:0,seedheads:0},X={furShape:{value:new y},furShape2:{value:new y},furColour:{value:new y},furTint:{value:new y},furWind:{value:new y},furWind2:{value:new y},furClump:{value:new y},furClump2:{value:new y(0,1)},furTrim:{value:new y},furFlower:{value:new y},furFlower2:{value:new y},furRange:{value:new y(0,0,-1,5)},furZoom:{value:1},groundShade:{value:.4},furGlow:{value:.4}},Z={...Ge},Ke={hidden:!1};function qe(e={}){Object.assign(Z,e);let t=Z,n=X,r=t.windAngle*We/180;ie(t.windAngle),n.furShape.value.set(t.length,t.spacing,t.thickness,t.fluff),n.furShape2.value.set(t.uneven,t.patches,n.furShape2.value.z||t.shells,t.softness),n.furColour.value.set(t.rootShade,t.tipLight,t.tipWarm,t.jitter),n.furTint.value.set(t.hue*We/180,t.saturation,t.brightness,t.drift),n.furWind.value.set(He(r),Ue(r),t.lean,t.gust),n.furWind2.value.set(t.gustSize,t.gustSpeed,t.sheen,t.flutter),n.furClump.value.set(t.clumpSize,Y(.7,t.tuft),t.parting,t.clumpVary),n.furClump2.value.set(t.clumpLean,n.furClump2.value.y,0,0),n.furTrim.value.set(t.trim,t.peek,t.splash,t.spill),n.furFlower.value.set(t.flowers,t.flowerSize,J(.08,t.flowerSpacing),0),n.furFlower2.value.set(t.flowerClusters,t.flowerNooks,t.flowerPatch,0),n.groundShade.value=Ke.hidden?0:t.groundShade,n.furGlow.value=t.glow}qe();function Je(e,t,n=Me.across,r=Me.down,o=4,s=2){let c=G*o,d=K*o,f={across:n,down:r,furPitch:o,shellPitch:s},m=re(Ne(G,K,f),()=>Pe(e,t,G,K,f)),h=m.nooks,g=new v(m.map,c,d,i,l);g.name=`Meadow / fur map`,g.magFilter=g.minFilter=u,g.needsUpdate=!0;let y=new v(m.lip,c,d,i,l);y.name=`Meadow / fur lip spill`,y.magFilter=y.minFilter=u,y.needsUpdate=!0;let b=new v(h,c,d,i,l);b.name=`Meadow / fur nooks`,b.magFilter=b.minFilter=u,b.needsUpdate=!0;let x=[0,0,c,d],C=(e,t,n)=>{let r=n+H;return[J(0,q((e-r)*o)),J(0,q((t-r)*o)),Y(c,Math.ceil((e+r)*o)),Y(d,Math.ceil((t+r)*o))]},w=new ce(3,(e,t)=>C(e[t],e[t+1],e[t+2]),x);function ee(e){let t=w.redo(e);for(let[n,r,i,a]of t){for(let e=r;e<a;e++)for(let t=e*c+n;t<e*c+i;t++)h[t*4+1]=255;for(let t=0;t+2<e.length;t+=3){let s=e[t],l=e[t+1],u=e[t+2],d=C(s,l,u),f=J(n,d[0]),p=Y(i,d[2]),m=J(r,d[1]),g=Y(a,d[3]);for(let e=m;e<g;e++)for(let t=f;t<p;t++){let n=(e*c+t)*4+1,r=(t+.5)/o-s,i=(e+.5)/o-l,a=u+h[n]/255*H;if(r*r+i*i>=a*a)continue;let d=ke(Math.hypot(r,i)-u);d<h[n]&&(h[n]=d)}}}t.length&&(b.needsUpdate=!0)}let T=m.shells.map(({position:e,index:t,tilt:n})=>{let r=new p;return r.setAttribute(`position`,new a(e,3)),n&&r.setAttribute(`furTilt`,new a(n,2)),r.setIndex(new a(t,1)),r.computeBoundingBox(),r.boundingBox.max.y+=.8,r.boundingBox.expandByVector(new S(.5,0,.5)),r.boundingSphere=r.boundingBox.getBoundingSphere(new _),r.instanceCount=1,r});return{texture:g,spill:y,nooks:b,nearProps:ee,chunks:T,dispose:()=>{g.dispose(),y.dispose(),b.dispose();for(let e of T)e.dispose()}}}var Ye=`
  uniform vec4 furShape, furShape2, furColour, furTint, furWind, furWind2, furClump, furClump2, furTrim, furFlower, furFlower2, furRange;
  uniform sampler2D furMap, furPool;
  uvec4 furPcg(uvec4 v){
    v=v*1664525u+1013904223u;
    v.x+=v.y*v.w; v.y+=v.z*v.x; v.z+=v.x*v.y; v.w+=v.y*v.z;
    v^=v>>16u;
    v.x+=v.y*v.w; v.y+=v.z*v.x; v.z+=v.x*v.y; v.w+=v.y*v.z;
    return v;
  }
  vec4 furHash(vec2 id,uint seed){
    return vec4(furPcg(uvec4(uvec2(ivec2(id)+32768),seed,0x9e37u)))*(1./4294967295.);
  }
`,Xe=Ye+`
  varying vec2 furRoot, furLeans;
  // furRoot is read at the pixel's middle, which may lie past its triangle's
  // edge; this one stays on the triangle, so it says which one is drawn.
  centroid varying vec2 furInside;
  varying float furH, furLen, furRises, furGust, rootY, furWet;
  varying vec3 contactLight;
  varying vec2 furBend;
`,Ze=`
  const vec2 furBox=vec2(${n.w}.,${n.d}.);
  vec3 furLiquid(sampler2D field,vec2 rootBlocks,float groundWorld){
    vec2 raw=texture2D(field,rootBlocks*2./furBox).rg;
    if(abs(raw.r-groundWorld)>.31)return vec3(0.);
    return vec3(smoothstep(-.17,-.006,raw.g),max(raw.g,0.),step(-.195,raw.g));
  }
`,Qe=`
  float furNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    float a=furHash(i,11u).x,b=furHash(i+vec2(1.,0.),11u).x;
    float c=furHash(i+vec2(0.,1.),11u).x,d=furHash(i+vec2(1.),11u).x;
    return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }
`,$e=`
  vec2 fieldSize=vec2(${G}.,${K}.);
  vec2 uvRoot=position.xz/fieldSize;
  vec4 fur=texture2D(furMap,uvRoot);
  float shells=max(1.,furShape2.z);
  // Top shell first: instances draw in ID order, so the depth test can skip
  // the lower layers wherever an upper one already covers the pixel. Each is
  // drawn as the uppermost of the layers it stands for (furClump2.y of them):
  // where long grass ends, none of them reaches further.
  float top=shells-float(gl_InstanceID)*furClump2.y;
  float h=top/shells;
  // Broad drifts of longer and shorter grass; none off the shelf.
  float len=furShape.x*fur.r*furTurf(uvRoot)*floorLength(uvRoot)*mix(1.,.35+1.3*fur.g,furShape2.y);
  // Feet, crawlers, pipes, low pads and props comb the coat aside.
  vec4 pad=texture2D(pads,uvRoot);
  float pressed=smoothstep(.015,.84,pad.r);
  vec2 push=(pad.ba*255.-128.)/127.;
  contactLight=${M(`pad`,`push`)};
  // The goo's edge combs the coat outward too.
  vec4 front=napFront(position);
  vec4 soaked=texture2D(uDamp,uvRoot);
  float film=${k?`smoothstep(.5,1.,soaked.g)`:`soaked.g`};
  // Nothing erases the coat (D410): near things it trims to a short turf,
  // and a liquid's shore shortens it the same way, so the grass recedes
  // with the goo, water or good goo and stays there under it.
  // A continuous distance fade, independent of atlas chunk boundaries.
  // The full and Light coats share the same world-space root calculation.
  if(furRange.z>=0.)len*=1.-smoothstep(max(0.,furRange.z-furRange.w),max(.001,furRange.z),length(position.xz-furRange.xy));
  if(furRange.z==0.)len=0.;
  len*=furZoom;
  float groundWorld=(position.y-.004)*2.;
  vec3 goo=furLiquid(flood,position.xz,groundWorld);
  vec3 pool=furLiquid(furPool,position.xz,groundWorld);
  float shore=max(goo.x,pool.x);
  float depth=max(goo.y,pool.y)/2.;
  float turf=min(len,furTrim.x);
  len=mix(len,turf,max(smoothstep(0.,.6,pressed),max(shore,max(film,front.w))));
  // On land the goo has drained the coat is gone: the ash shows.
  if(soaked.b>0.)len*=1.-${k?`.45*`:``}sapEdge(soaked.b,position.xz);
  // Where it has just come back it shoots up a little higher than it was.
  len*=1.+.30*max(0.,soaked.a-soaked.b);
  // Rigid foundations stamp near-max R and G together. Short grass
  // still reads around the seam, but tall fur never pierces a thin deck.
  // Tracks, pipes and props do not use that pair. No extra mask or sampler.
  len*=1.-smoothstep(.955,.997,pad.r)*smoothstep(.89,.94,pad.g);
  // Under a liquid the turf sits below the surface; in the shallows a few
  // clumps keep their tips out (the fragment picks which).
  if(depth>0.)len=min(len,max(0.,depth*.85-.0015)+furTrim.x*(furTrim.y>0.?1.-smoothstep(.05,.16,depth):0.));
  // Near any liquid each pixel checks the surface itself (the shell mesh is
  // coarser than the liquid's edge).
  furWet=max(goo.z,pool.z);
  // Gusts are soft bands rolling downwind, broken up across the wind.
  vec2 dir=furWind.xy;
  float along=dot(position.xz,dir), across=dot(position.xz,vec2(-dir.y,dir.x));
  float size=max(.5,furWind2.x);
  vec2 g=vec2(along-furClock*furWind2.y,across*.42)/size;
  float gust=smoothstep(.38,.86,.66*furNoise(g)+.34*furNoise(g*2.3+vec2(7.1,3.7)));
  float sway=furWind2.w*.07*sin(furClock*4.1+dot(position.xz,vec2(2.9,1.7)))
            +furWind2.w*.04*sin(furClock*6.7+dot(position.xz,vec2(-1.3,3.1)));
  // Spray and splashes comb the coat outward from where the water landed:
  // strands lean down the damp patch's slope, so a fresh splash's fringe
  // lies back like grass under a hose (the patch itself is already trimmed).
  vec2 wetX=vec2(.5/${G}.,0.), wetZ=vec2(0.,.5/${K}.);
  vec2 splash=vec2(texture2D(uDamp,uvRoot-wetX).g-texture2D(uDamp,uvRoot+wetX).g,
                   texture2D(uDamp,uvRoot-wetZ).g-texture2D(uDamp,uvRoot+wetZ).g);
  // At a shelf's lip the coat leans out over the edge. Its quads' outer
  // corners have no grass of their own, so they lean as far as the grass
  // behind them would: the shells drape over the lip instead of ending.
  vec4 lip=texture2D(furSpill,uvRoot);
  vec2 spill=(lip.rg*2.-1.)*lip.b*furTrim.w;
  vec2 bend=dir*(furWind.z+furWind.w*gust+sway)+push*pressed*1.3+front.xy*front.z*.9+splash*furTrim.z+spill;
${ae?`  // A shot's ring runs through: grass that leans away from the sun shows its pale side.
  vec3 ring=grassRing(position.xz);
  bend+=ring.xy;
  contactLight*=1.+clamp(.4*ring.z+.1*dot(ring.xy,vec2(-.76,.65)),-.2,.35)*vec3(.92,.95,.85);
  // A wake (pressure.ts) is dark where the grass is parted. A pipe's shade is lighter than this, a building's darker at its walls;
  // further out that one fades through the same shades, but the grass stands there.
  float trod=smoothstep(.28,.52,pad.g)*(1.-smoothstep(.72,.86,pad.g))*smoothstep(0.,.1,pad.r);
  contactLight*=1.-.44*trod;
  bend+=push*pressed*trod;
`:``}  furRises=len*(1.-.32*min(1.,dot(bend,bend)));
  furLeans=bend*max(len,furShape.x*lip.b*step(.001,furTrim.w));
  vec3 transformed=position+vec3(furLeans.x*h*h,furRises*h,furLeans.y*h*h);
  furRoot=position.xz;
  furInside=furRoot;
  furH=h;
  furLen=len;
  furGust=gust;
  furBend=bend;
  rootY=position.y;
`,et=`
  uniform sampler2D furNooks;
  float furBloomNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    float a=furHash(i,13u).x,b=furHash(i+vec2(1.,0.),13u).x;
    float c=furHash(i+vec2(0.,1.),13u).x,d=furHash(i+vec2(1.),13u).x;
    return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }
  float furBloom(vec2 p){
    vec2 uv=p/vec2(${G}.,${K}.);
    float chance=smoothstep(.32,.68,textureLod(furMap,uv,0.).b);
    vec2 nook=textureLod(furNooks,uv,0.).rg*${H.toFixed(2)};
    float near=1.-smoothstep(.1,1.5,min(nook.x,nook.y));
    // On the islands the sandy trails painted into the turf are edges too.
    if(furPaintMask>.5&&albedoReady>.5){
      vec2 a=.6/vec2(${G}.,${K}.), b=2.2*a;
      float bare=1.-min(min(furGreen(uv+vec2(a.x,0.)),furGreen(uv-vec2(a.x,0.))),min(furGreen(uv+vec2(0.,a.y)),furGreen(uv-vec2(0.,a.y))));
      float nearBy=1.-min(min(furGreen(uv+vec2(b.x,0.)),furGreen(uv-vec2(b.x,0.))),min(furGreen(uv+vec2(0.,b.y)),furGreen(uv-vec2(0.,b.y))));
      near=max(near,max(bare,.55*nearBy));
    }
    vec2 q=p/max(.3,furFlower2.z);
    float spot=.65*furBloomNoise(q+vec2(17.3,-4.1))+.35*furBloomNoise(q*2.3+vec2(-3.7,9.2));
    spot+=.5*furFlower2.y*(near-.35);
    chance*=mix(1.,2.6*smoothstep(.5,.64,spot),furFlower2.x);
    return chance*mix(1.,.06+2.3*near,furFlower2.y);
  }
`,tt=`
  vec2 furWarp(vec2 root,float size){return root/size+.22*sin(root.yx*(2.7/size)+vec2(1.3,4.1));}
  vec2 furMiddle(vec2 id,vec4 clump){return id+.5+(clump.xy-.5)*.8;}
  struct FurClump{float away;vec2 middle;vec4 own;}; // how far (squared), where, and its four random numbers
  void furSquare(vec2 id,vec2 cp,inout FurClump first,inout FurClump second,inout FurClump third){
    vec4 own=furHash(id,5u);
    vec2 middle=furMiddle(id,own), o=middle-cp;
    float away=dot(o,o);
    if(away<first.away){third=second;second=first;first=FurClump(away,middle,own);}
    else if(away<second.away){third=second;second=FurClump(away,middle,own);}
    else if(away<third.away)third=FurClump(away,middle,own);
  }
`,nt=`
  vec3 furPetal(vec2 square,vec4 own,float r){
    float pick=own.y<.8?furHash(floor(square/6.),11u).x:own.z;
    vec3 petal=pick<.4?vec3(.93,.91,.84):pick<.65?vec3(.96,.78,.22):pick<.85?vec3(.95,.5,.18):vec3(.74,.62,.93);
    petal=mix(petal,vec3(.95,.72,.12),step(r,.28)*step(.4,pick));
    petal=mix(petal,vec3(.6,.4,.1),step(r,.24)*step(pick,.4));
    return petal*(.9+.2*r);
  }
`+de,rt=ge?`floorPetal`:`furPetal`,it=2,at=13,ot=6,st=16;function ct(e){return`
  float furCover=0.;
  vec2 furSide=vec2(0.);
  if(furLen<.012&&furClump2.y<1.5)discard;
  {
    // Two interleaved strand grids, so strands can be fat and round
    // without squaring off at a cell edge.
    float spacing=max(.005,furShape.y), size=max(.05,furClump.x), shells=max(1.,furShape2.z);
    // Pixels per strand: far zooms blur the strands into a soft coat.
    float px=1./max(length(fwidth(furRoot/spacing)),1e-4);
    float detail=smoothstep(1.,3.2,px);
    vec3 toEye=isOrthographic?vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z):vViewPosition*mat3(viewMatrix);
    // How many layers this one stands for, itself the uppermost.
    float count=min(furClump2.y,floor(furH*shells+.5));
    vec2 uvRoot=furRoot/vec2(${G}.,${K}.);
    here=vec3(furRoot+furLeans*furH*furH,rootY+furRises*furH).xzy;
    vec4 fur=texture2D(furMap,uvRoot);
    float green=furGreen(uvRoot);
    // The layers under it lie a little further along the line of sight. The way there is worked out for the lowest and
    // for the one halfway, and those between lie on a curve through them. Where the coat falls away so steeply that they
    // don't (turns), each layer is worked out by itself.
    float lowest=furH-(count-1.)/shells, thick=smoothstep(0.,.6,fur.r*green), thickLow=thick;
    vec4 stands=vec4(furLeans,furRises,furLen), standsLow=stands;
    vec2 low=furRoot, halfway=furRoot, bow=vec2(0.), across=vec2(0.), down=vec2(0.);
    FurFlat lies=FurFlat(furRoot,stands,vec4(0.),vec4(0.),rootY,vec2(0.));
    vec3 mine=vec3(0.), other=mine;
    FurFlat lastPlane=lies;
    bool lastPlaneReady=false;
    float reach=.5;
    bool edge=false, turns=false;
    if(count>1.5){
      furSight=toEye.xz/max(toEye.y,.2*length(toEye));
      furFoot=furRoot+furLeans*furH*furH-furSight*furRises*furH;
      // From change per pixel to change per block.
      vec4 sx=dFdx(stands), sy=dFdy(stands);
      vec2 rx=dFdx(furRoot), ry=dFdy(furRoot), rise=vec2(dFdx(rootY),dFdy(rootY));
      float turned=rx.x*ry.y-rx.y*ry.x, faces;
      if(abs(turned)>1e-12){across=vec2(ry.y,-rx.y)/turned;down=vec2(-ry.x,rx.x)/turned;}
      furSlope=vec2(dot(rise,across),dot(rise,down));
      lies.slope=furSlope;
      lies.across=sx*across.x+sy*across.y;
      lies.down=sx*down.x+sy*down.y;
      low=furStep(lies,lowest,faces);
      halfway=furStep(lies,.5*(furH+lowest),faces);
      bow=4.*halfway-2.*(furRoot+low);
      vec2 uv=low/vec2(${G}.,${K}.);
      vec4 there=textureLod(furMap,uv,0.);
      thickLow=smoothstep(0.,.6,there.r*furGreen(uv));
      // An edge is near, where the shelf and with it the layer ends.
      edge=abs(there.a*255.-1.-(rootY-.004)*${8 .toFixed(1)})>${W.toFixed(1)};
      mine=furTriangle(furInside);
      other=furTriangle(low);
      // A triangle boundary is not a boundary in the meadow. The approximate
      // curve is useful within one triangle, but can jump to an unrelated
      // plane when a ray crosses a quad (especially along moving folds).
      // Walk the actual planes for every crossing, even a gentle one.
      turns=other!=mine||furTriangle(halfway)!=mine;
      if(other!=mine)lastPlaneReady=furRead(other,lastPlane);
      if(lastPlaneReady){
        low=furStep(lastPlane,lowest,faces);
        standsLow=furStands(lastPlane,low);
        // Not there to be met: the coat falls away before the line of sight gets down to it.
        if(faces<.01||furTriangle(low)!=other)reach=0.;
      }else{
        if(other!=mine)reach=0.;
        standsLow=furStands(lies,low);
      }
      if(!turns&&max(furLen,standsLow.w)<.012)discard;
    }
    // Strands gather in clumps (nearest of a jittered grid). A clump leans
    // its own way, its tips draw in toward its middle, and a dark parting
    // opens between clumps toward the top: the coat reads as soft tufts.
    // The three nearest are looked for once, from the middle of the layers: two of them are any layer's nearest.
    vec2 cp=furWarp(turns?mix(furRoot,low,reach):halfway,size);
    vec2 ci=floor(cp);
    FurClump first=FurClump(8.,ci,vec4(0.)), second=first, third=first;
    // The four squares around the pixel first. A middle sits up to .4 off its
    // square's own, so the far five can't come nearer than this gap: they are
    // searched only where they could still change the three nearest.
    // (No loop in here says how often it goes round at most. Windows' compiler
    // writes out one that does, turn by turn: longer to build, and slower.)
    vec2 cf=cp-ci, toward=vec2(cf.x<.5?-1.:1.,cf.y<.5?-1.:1.), gap=max(cf,1.-cf)+.099;
    float far=min(gap.x,gap.y);
    int squares=4;
    for(int k=0;k<squares;k++){
      vec2 to=k<4?vec2(k&1,k>>1):k<7?vec2(k-5,-1):vec2(-1,k-7);
      furSquare(ci+to*toward,cp,first,second,third);
      if(k==3&&far*far<third.away)squares=9;
    }
    // Near a liquid, every pixel of the coat stays under its surface, bar
    // the few clumps that peek out of the shallows.
    float under=1e3;
    bool peek=false;
    if(furWet>.001){
      float gw=(rootY-.004)*2.;
      vec3 goo=furLiquid(flood,halfway,gw), pool=furLiquid(furPool,halfway,gw);
      float depth=max(goo.y,pool.y)/2.;
      // Through clear water the whole coat shows anyway: only black goo leaves clumps standing out of it.
      peek=depth<.16&&goo.x>=pool.x;
      if(max(goo.x,pool.x)>.98)under=max(0.,depth*.85-.0015);
    }
    float bulk=.5*furShape.z*mix(1.7,1.,detail);
    // Dark in the depth of the coat, lighter and a touch warmer at the tips.
    float contrast=mix(.45,1.,detail);
    vec3 warm=vec3(1.+.09*furColour.z,1.+.05*furColour.z,1.-.16*furColour.z);
    // Flowers (D415): a few strands end in a small flower head, drawn as a
    // five-petal disc in the top layers of the coat, so it leans and sways
    // with the strands. One spot per square; whole drifts bloom together,
    // in one colour with a few strays. None where the coat is trimmed.
    bool blooms=furFlower.x>0.&&furLen>.6*furShape.x&&green>.5;
    float band=max(.05,1.3/shells);
    // Where the grass ends, strands thin out to nothing in a quarter of a block. Each layer looks that up for itself, or
    // the tips of some that aren't there hang loose past a shelf's edge.
    bool thins=min(thick,thickLow)<1.;

    // Down the line of sight, layer by layer, until the pixel is covered.
    vec3 strands=vec3(0.), petals=vec3(0.);
    vec2 grows=vec2(0.);
    float shown=0., high=0.;
    vec3 there=mine;
    FurFlat walking=lies;
    // The first layers down are above every tip of the three clumps, all but a flower's: past them without a look.
    float from=0.;
    if(!turns){
      float buds=1.6*band*shells;
      bool atop=blooms&&furH*shells>shells-buds;
      if(atop){
        // The squares of the meadow that this short way goes through. None has a flower in most of it.
        float way=min(1.,buds/max(count-1.,1.));
        ivec2 a=ivec2(floor(furRoot/furFlower.z)), b=ivec2(floor((mix(furRoot,low,way)+bow*(way*(1.-way)))/furFlower.z));
        atop=max(max(texelFetch(furBlooms,a,0).r,texelFetch(furBlooms,b,0).r),
          max(texelFetch(furBlooms,ivec2(a.x,b.y),0).r,texelFetch(furBlooms,ivec2(b.x,a.y),0).r))>.5;
        blooms=atop;
      }
      if(!atop)from=max(0.,ceil((furH-1.+furClump.w*min(min(first.own.x,second.own.x),third.own.x))*shells-.01));
    }
    for(float below=from;below<count;below++){
      float h=furH-below/shells, way=below/max(count-1.,1.);
      vec2 at=mix(furRoot,low,way)+bow*(way*(1.-way));
      vec4 pose=mix(stands,standsLow,way);
      float groundDelta=count>1.5?dot(furSlope,at-furRoot):0.;
      if(turns&&below>0.){
        // On the triangle where the layer above was met, or on the one or two the way leads on to, or not there to be
        // met. What is met far from here lies behind the fall: the drawn layer is seen there by itself. Then the
        // walk is over: a layer further down is hardly ever met again.
        vec3 next=there;
        FurFlat on=walking;
        bool met=false;
        for(float k=0.;k<min(count+1.,3.);k++){ // three
          float faces;
          // Reuse the current triangle until we really enter another one.
          at=furStep(on,h,faces);
          vec3 to=furTriangle(at);
          met=faces>.01&&to==next;
          if(met)pose=furStands(on,at);
          if(met||faces<.01)break;
          if(lastPlaneReady&&to==other)on=lastPlane;
          else if(!furRead(to,on))break;
          next=to;
        }
        vec2 far=at-furRoot;
        if(!met||dot(far,far)>.2)break;
        there=next;
        walking=on;
        groundDelta=on.ground-rootY+dot(on.slope,at-on.from);
      }
      float len=pose.w;
      if(len<.012)continue;
      // By an edge, only what grows on the drawn layer's own shelf. (Direct3D works out both sides of an && or an ||: what
      // reads a texture is asked for in an if of its own.)
      if(edge){if(!furShelf(furTriangle(at)))continue;}
      vec2 warped=furWarp(at,size), to1=first.middle-warped, to2=second.middle-warped, to3=third.middle-warped;
      float r1=length(to1), r2=length(to2), r3=length(to3);
      FurClump near=first;
      vec2 toCentre=to1;
      if(r2<r1){near=second;toCentre=to2;float r=r1;r1=r2;r2=r;}
      if(r3<r1){near=third;toCentre=to3;r2=r1;r1=r3;}
      else r2=min(r2,r3);
      bool inBloom=blooms&&h>1.-1.6*band;
      vec4 clump=near.own;
      float clumpTop=1.-furClump.w*clump.x;
      if(h>clumpTop&&!inBloom||h*len>under&&!(peek&&clump.y<furTrim.y))continue;
      float seam=(r2-r1)*size;
      float pull=furClump.y*h;
      vec2 root=at-toCentre*size*pull/(1.-pull)-(clump.zw-.5)*2.*furClump2.x*len*h*h;
      vec2 cell=root/spacing;
      float open=mix(1.,smoothstep(0.,.07,seam),furClump.z*h);
      if(thins){
        vec2 uv=at/vec2(${G}.,${K}.);
        thick=smoothstep(0.,.6,textureLod(furMap,uv,0.).r*furGreen(uv));
      }
      // A strand of each grid.
      vec2 cell2=cell+.5;
      vec4 q1=furHash(floor(cell),1u), q2=furHash(floor(cell2),3u);
      // Single strand lengths vary; a short one's tip sits low in the coat.
      vec2 rank=vec2(q1.z,q2.z), tops=(1.-furShape2.x*rank*rank)*clumpTop, along=h/tops;
      // Pointed blade or round tuft, then a little curl near the tip.
      vec2 radius=bulk*thick*mix(1.-along,sqrt(max(vec2(0.),1.-along*along)),furShape.w)*(.8+.4*vec2(q1.w,q2.w))*open;
      vec4 centre=(vec4(q1.xy,q2.xy)-.5)*.36+(fract(vec4(q1.zw,q2.zw)*7.31)-.5)*.5*along.xxyy*along.xxyy;
      vec4 o=vec4(fract(cell),fract(cell2))-.5-centre;
      vec2 r=vec2(dot(o.xy,o.xy),dot(o.zw,o.zw))/max(radius*radius,1e-5);
      // The one that is nearer its tip there shows.
      bool in1=h<=tops.x&&r.x<1., in2=h<=tops.y&&r.y<1.&&(!in1||along.y>along.x);
      float best=in2?along.y:in1?along.x:-1., d=in2?r.y:in1?r.x:1., wide=in2?radius.y:in1?radius.x:1.;
      vec2 off=in2?o.zw/max(radius.y,1e-3):in1?o.xy/max(radius.x,1e-3):vec2(0.);
      vec4 seed=in2?q2:q1;
      vec3 petal=vec3(0.);
      bool flower=false;
      if(inBloom){
        float grid=furFlower.z;
        vec2 fp=at/grid, fi=floor(fp);
        vec4 fq=furHash(fi,9u);
        // On top of the coat: lower down, the fluffy strands around hide it.
        float head=1.-.5*band*fq.w;
        vec2 fo=(fract(fp)-.5-(fq.yz-.5)*.45)*grid/max(.005,.5*furFlower.y);${fe}
        float r=length(fo);
        if(h<=head&&h>head-band&&r<1.){
          float rim=.62+.38*cos(5.*atan(fo.y,fo.x)+6.2832*fq.w);
          rim*=mix(.75,1.,(h-head+band)/band);
          // Only what a petal would cover asks whether the meadow blooms here (FurBlooms).
          if(r<rim){if(${he}>.5){
            flower=true;
            // Soft petal edges, like the strands' (the cover below).
            best=1.;
            off=vec2(0.);
            d=(r/rim)*(r/rim);
            wide=.5*furFlower.y*rim/spacing;
            petal=${rt}(fi,fq,r);
          }}
        }
      }
      if(best<0.)continue;
      // Soft strand edges (glossary: alpha to coverage): the last pixel of a
      // strand's edge is partly covered, so the MSAA target blends it with
      // what is behind instead of a hard cut-out that crawls in the wind. Far
      // zooms, where strands blur into a coat, keep their solid look.
      float cover=mix(1.,clamp((1.-sqrt(d))*wide*px*2.,0.,1.),detail);
      // A sample the layers above have covered is theirs.
      float share=max(0.,furSamples(cover)-furSamples(furCover))+.001*max(0.,cover-furCover);
      if(share<=0.)continue;
      furCover=max(furCover,cover);
      shown+=share;
      furHit+=share*h;
      high+=share*(h*pose.z+groundDelta);
      grows+=share*at;
      furSide+=share*off*.75*sqrt(max(0.,1.-d));
      if(flower)petals+=share*petal;
      else{
        // The shade deep in the coat is lit by sky, so it cools as it darkens.
        float deep=furColour.x*contrast*(1.-pow(h,.85));
        vec3 col=(1.-deep)*mix(vec3(1.),vec3(.86,1.,1.12),deep);
        float tip=smoothstep(.45,1.,best)*smoothstep(.25,.9,h);
        col=mix(col,col*(1.+furColour.y)*warm,tip*contrast);
        col*=1.+furColour.w*((seed.w*2.-1.)*contrast+.6*(clump.y*2.-1.));
        // The gusts' sheen on bent tips.
        col*=1.+furWind2.z*furGust*smoothstep(.35,1.,h);
        strands+=share*col;
      }
      if(furSamples(furCover)>=1.)break;
    }
    if(shown<=0.)discard;
    furHit/=shown;
    grows/=shown;
    // What the drawn layer's corners tell, at the root of what shows.
    vec2 aside=grows-furRoot, bend=furBend;
    vec3 contact=contactLight;
    if(count>1.5){
      aside=clamp(aside,-.3,.3);
      vec2 on=vec2(dot(aside,vec2(across.x,down.x)),dot(aside,vec2(across.y,down.y)));
      bend+=dFdx(furBend)*on.x+dFdy(furBend)*on.y;
      contact+=dFdx(contactLight)*on.x+dFdy(contactLight)*on.y;
      furOn=vec4(furSight.x,1.,furSight.y,0.)*((high/shown-furRises*furH)*2.);
    }
    furSide=furSide/shown+.55*bend*furHit;
    vec3 ground=${e};
    if(albedoReady>.5){
      // The ground under what shows: the drawn layer's own root can lie in a pond beside it.
      vec2 uv=grows/vec2(${G}.,${K}.);
      vec3 baked=textureLod(grassAlbedo,vec2(uv.x,1.-uv.y),0.).rgb;
      ground=baked*baked;
    }
    vec3 col=ground*strands/shown;
    // Broad drifts.
    col*=mix(vec3(1.),vec3(1.1,1.09,.9),furTint.w*(fur.b*2.-1.));${ge?`col*=floorTint(uvRoot);`:``}
    // Whole-coat grade: hue turn round the grey axis, saturation, brightness.
    float turn=furTint.x, ct=cos(turn), st=sin(turn);
    vec3 axis=vec3(.57735);
    col=col*ct+cross(axis,col)*st+axis*dot(axis,col)*(1.-ct);
    float luma=dot(col,vec3(.2126,.7152,.0722));
    col=max(vec3(0.),mix(vec3(luma),col,furTint.y))*furTint.z;
    diffuseColor.rgb=(col+petals/shown)*contact;
    diffuseColor.a=furCover;
  }
`}var Q=`
  uniform sampler2D grassAlbedo;
  uniform float albedoReady, furPaintMask;
  ${pe}
  float furTurf(vec2 uvRoot){
    if(furPaintMask<.5||albedoReady<.5)return 1.;
    vec3 c=textureLod(grassAlbedo,vec2(uvRoot.x,1.-uvRoot.y),0.).rgb;
    return smoothstep(.015,.07,c.g-max(c.r,c.b));
  }
  float furGreen(vec2 uvRoot){return furTurf(uvRoot)*floorLeft(uvRoot);}
`,lt=`
  uniform sampler2D furPose, furBlooms;
  uniform float furPitch; // the mesh's squares to a block
  // Where the line of sight comes down to the ground, its way on for a block down, and how the ground rises there.
  vec2 furFoot, furSight, furSlope;
  // How the coat stands at a root: its lean at the tips, its rise and its length, flat across each triangle of its mesh
  // as in the layers that are drawn. A pixel knows how the triangle lies that it is on, the corners of another are read
  // when the walk comes to it.
  struct FurFlat{vec2 from;vec4 there,across,down;float ground;vec2 slope;}; // at one root on it, and how it changes per block
  vec3 furTriangle(vec2 root){
    vec2 p=root*furPitch, square=floor(p);
    return vec3(square,step(1.,p.x-square.x+p.y-square.y));
  }
  // The lower half is the moving RGBA16F pose, the upper half holds the
  // exact static Float32 ground height as three integer bit groups. Each
  // group fits in 11 bits, exactly representable by a half float. This
  // avoids a seventeenth fragment sampler (D3D11 only guarantees 16).
  ivec2 furSize(){return textureSize(furPose,0)/ivec2(1,2);}
  float furGroundAt(ivec2 i){
    uvec3 b=uvec3(texelFetch(furPose,i+ivec2(0,furSize().y),0).xyz);
    return uintBitsToFloat(b.x|(b.y<<11u)|(b.z<<22u));
  }
  // Resolve the cached triangle only when a ray actually changes planes.
  // Never read beyond the map or step to a different shelf. At a cliff,
  // a negative length marks a shared XZ corner with different heights.
  bool furRead(vec3 triangle,out FurFlat on){
    float half2=triangle.z;
    ivec2 i=ivec2(triangle.xy), size=furSize()-ivec2(1);
    if(any(lessThan(i,ivec2(0)))||any(greaterThanEqual(i,size)))return false;
    float shelf=texelFetch(furMap,i*2,0).a*255.;
    if(shelf<1.||abs(shelf-1.-(rootY-.004)*${8 .toFixed(1)})>=${W.toFixed(1)})return false;
    vec4 corner=texelFetch(furPose,i+ivec2(half2),0), right=texelFetch(furPose,i+ivec2(1,0),0), below=texelFetch(furPose,i+ivec2(0,1),0);
    if(min(corner.w,min(right.w,below.w))<0.)return false;
    // The ground plane also changes at a triangle edge. Reusing the first
    // triangle's slope across the whole ray made moving rectangular folds
    // stand out especially on gently rolling terrain.
    float y=furGroundAt(i+ivec2(half2)), yr=furGroundAt(i+ivec2(1,0)), yb=furGroundAt(i+ivec2(0,1));
    vec2 slope=vec2(half2>.5?y-yb:yr-y,half2>.5?y-yr:yb-y)*furPitch;
    on=FurFlat((triangle.xy+half2)/furPitch,corner,(half2>.5?corner-below:right-corner)*furPitch,(half2>.5?corner-right:below-corner)*furPitch,y,slope);
    return true;
  }
  bool furShelf(vec3 triangle){
    // For the per-layer edge mask only: the walk itself has already checked its pose.
    ivec2 i=ivec2(triangle.xy), size=furSize()-ivec2(1);
    if(any(lessThan(i,ivec2(0)))||any(greaterThanEqual(i,size)))return false;
    float shelf=texelFetch(furMap,i*2,0).a*255.;
    return shelf>=1.&&abs(shelf-1.-(rootY-.004)*${8 .toFixed(1)})<${W.toFixed(1)};
  }
  vec4 furStands(FurFlat on,vec2 at){return on.there+on.across*(at.x-on.from.x)+on.down*(at.y-on.from.y);}
  // Where the line of sight comes to the layer at height h, on the plane of a triangle. That is flat, so it is one step.
  // faces: how much of it is turned to the eye there, nothing or less if it is turned away.
  vec2 furStep(FurFlat on,float h,out float faces){
    vec2 off=on.from+on.there.xy*h*h-furSight*(on.ground-rootY+on.there.z*h)-furFoot, up=on.slope+h*vec2(on.across.z,on.down.z);
    vec2 a=vec2(1.,0.)+h*h*on.across.xy-furSight*up.x, b=vec2(0.,1.)+h*h*on.down.xy-furSight*up.y;
    faces=a.x*b.y-b.x*a.y;
    return on.from-vec2(b.y*off.x-b.x*off.y,a.x*off.y-a.y*off.x)/max(faces,.01);
  }
  // The point that was drawn. The ink of plans and ranges goes there: it asks how fast its place changes from pixel to
  // pixel, and what shows jumps up and down between two of them.
  vec3 here=vec3(0.);
  float furHit=0.;
  // From the point that was drawn to what shows, in the world.
  vec4 furOn=vec4(0.);
  // How many of the picture's samples so much cover takes.
  float furSamples(float cover){return floor(cover*2.+.5)*.5;}
`,ut=`
  #include <dithering_fragment>
  {
    float z=dot(vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z),furOn.xyz)-vViewPosition.z;
    vec2 clip=vec2(projectionMatrix[2].z,projectionMatrix[2].w)*z+vec2(projectionMatrix[3].z,projectionMatrix[3].w);
    gl_FragDepth=max(gl_FragCoord.z,.5*clip.x/clip.y+.5);
  }
`,dt=`
  #include <project_vertex>
  float within=.5*(min(furClump2.y,top)-1.)/shells;
  if(within>0.){
    vec3 away=isOrthographic?vec3(0.,0.,-1.):normalize(mvPosition.xyz);
    vec4 further=projectionMatrix*vec4(mvPosition.xyz+away*(within*furRises*2./max(.2,-dot(away,viewMatrix[1].xyz))),1.);
    gl_Position.z=further.z/further.w*gl_Position.w;
  }
`,ft=`
  uniform float furGlow;
  float furThrough(vec3 n,vec3 toLight,vec3 toEye){
    float back=.5*max(0.,-dot(n,toLight))+pow(max(0.,dot(-toEye,toLight)),4.);
    return furGlow*back*smoothstep(.3,1.,furHit);
  }
`,pt=e.lights_physical_pars_fragment.replace(`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );`,`reflectedLight.directDiffuse += ( irradiance * ( 1.0 - F ) + furThrough( geometryNormal, directLight.direction, geometryViewDir ) * directLight.color ) * diffuseBRDF;`),mt=`
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    vec4 furSun[ NUM_DIR_LIGHT_SHADOWS ];
    for ( int k = 0; k < NUM_DIR_LIGHT_SHADOWS; k ++ ) furSun[ k ] = vDirectionalShadowCoord[ k ] + directionalShadowMatrix[ k ] * furOn;
    #define vDirectionalShadowCoord furSun
  #endif
  #include <lights_fragment_begin>
  #undef vDirectionalShadowCoord
`,ht=`
  #include <shadowmap_pars_fragment>
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
  #endif
`,gt=`
  #include <normal_fragment_begin>
  {
    vec3 n=normalize(vec3(furSide.x,1.,furSide.y));
    n=normalize(mix(n,${T?`normalize(vec3(-furTilts.x,1.,-furTilts.y))`:`vec3(0.,1.,0.)`},furShape2.w));
    normal=normalize((viewMatrix*vec4(n,0.)).xyz);
  }
`,_t=new v(new Uint8Array([255,255,255,255]),1,1);_t.needsUpdate=!0;var vt=new v(new Uint8Array([128,128,0,255]),1,1);vt.needsUpdate=!0;var yt=(e,t)=>({...X,...ge?me:{},...ae?{grassRings:oe.grassRings}:{},furMap:{value:e},furSpill:{value:t.spill??vt},furNooks:{value:t.nooks??_t},furPaintMask:{value:+!!t.paintMask},pads:{value:t.pads},uDamp:t.damp,flood:t.flood,floodTime:t.floodTime,furPool:t.pool,furClock:t.clock,grassAlbedo:{value:t.albedo?.texture??null},albedoReady:t.albedo?.ready??{value:0}}),bt=(ae?se:``)+Xe+Q+Te+Ze+Qe+Se+`uniform sampler2D pads, uDamp, furSpill; uniform float furClock, furZoom;
`;function xt(e,t,n=`vec3(.16,.29,.07)`){let r=new x({roughness:.88,metalness:0});return r.alphaToCoverage=!0,r.name=`Meadow / fur`,r.customProgramCacheKey=()=>r.name,r.onBeforeCompile=(r,i)=>{let a=Re(i?.getContext());Object.assign(r.uniforms,yt(e,t),t.pose,t.blooms);let o=T?`varying vec2 furTilts;
`:``;if(r.vertexShader=(o&&`attribute vec2 furTilt;
`+o)+bt+r.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=vec3(0.,1.,0.);`+(o&&`furTilts=furTilt;`)).replace(`#include <begin_vertex>`,$e).replace(`#include <project_vertex>`,a?`#include <project_vertex>`:dt),!pt.includes(`furThrough`))throw Error(`Fur: unexpected direct light chunk`);r.fragmentShader=a+o+Xe+Q+tt+nt+lt+ft+`uniform sampler2D flood;
uniform mat4 projectionMatrix;
`+Ze+r.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,pt).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=0.;`).replace(`#include <color_fragment>`,ct(n)).replace(`#include <normal_fragment_begin>`,gt).replace(`#include <shadowmap_pars_fragment>`,ht).replace(`#include <lights_fragment_begin>`,mt).replace(`#include <dithering_fragment>`,a?ut:`#include <dithering_fragment>`),we(r,t.damp,G,K,`1.`,`1.`,`coat`),E(r,!0,!0)},r}function $(e,t,n,r){let i=t.getRenderTarget(),{autoClear:a}=t;t.autoClear=!1,t.setRenderTarget(e),t.render(n,r),t.setRenderTarget(i),t.autoClear=a}var St=class{reads;target;scene=new g;corners=new b;paint;frame=-1;heightReady=!1;heightPass={value:0};renderer;restored=()=>{this.heightReady=!1,this.frame=-1};constructor(e,t,n=2){let r=G*n+1,i=K*n+1;this.target=new h(r,i*2,{type:d,minFilter:f,magFilter:f,depthBuffer:!1,generateMipmaps:!1}),this.target.texture.name=`Meadow / fur pose`;let l=Be(e.chunks.map(e=>e.attributes.position.array),r,i,n);this.reads={furPose:{value:this.target.texture},furPitch:{value:n}},this.corners.setAttribute(`position`,new a(l.position,3)),this.corners.setAttribute(`furJoint`,new a(l.joint,1)),this.paint=new o({name:`Meadow / fur pose`,glslVersion:c,uniforms:{...t,poseHeightPass:this.heightPass},blending:0,depthTest:!1,depthWrite:!1,vertexShader:`
        precision highp float;
        precision highp int;
        #define varying out
        #define texture2D texture
        in vec3 position;
        in float furJoint;
        uniform float poseHeightPass;
        flat out float poseJoint;
        ${bt}
        void main(){
          poseJoint=furJoint;
          gl_Position=vec4((position.xz*${n.toFixed(1)}+.5+vec2(0.,poseHeightPass*${i}.))/vec2(${r}.,${i*2}.)*2.-1.,0.,1.);
          gl_PointSize=1.;
          // This passes over the upper half only once. The position is a
          // Float32 attribute: retain every bit, not a rounded half height.
          if(poseHeightPass>.5){
            uint bits=floatBitsToUint(position.y);
            furLeans=vec2(float(bits&2047u),float((bits>>11u)&2047u));
            furRises=float(bits>>22u);furLen=0.;poseJoint=0.;return;
          }
          // On the atlas only a small window wears the coat. Write zero
          // instead of doing wind, liquid, pressure and lighting reads for
          // corners well outside it. A two-block apron keeps the walk into
          // the last rendered shell's neighbouring triangles unchanged.
          if(furRange.z>=0.&&distance(position.xz,furRange.xy)>furRange.z+2.){
            furLeans=vec2(0.);furRises=0.;furLen=0.;return;
          }
          ${$e}
        }`,fragmentShader:`
        precision highp float;
        in vec2 furLeans;
        in float furRises, furLen;
        flat in float poseJoint;
        out vec4 pose;
        void main(){pose=vec4(furLeans,furRises,poseJoint>.5?-1.:furLen);}`});let u=new s(this.corners,this.paint);u.frustumCulled=!1,this.scene.add(u)}draw(e,t){this.renderer!==e&&(this.renderer?.domElement?.removeEventListener(`webglcontextrestored`,this.restored),this.renderer=e,e.domElement?.addEventListener(`webglcontextrestored`,this.restored),this.restored());let{render:n}=e.info;if(n.frame!==this.frame){if(!this.heightReady){this.heightPass.value=1;try{$(this.target,e,this.scene,t),this.heightReady=!0}finally{this.heightPass.value=0}}$(this.target,e,this.scene,t),this.frame=n.frame}}dispose(){this.renderer?.domElement?.removeEventListener(`webglcontextrestored`,this.restored),this.target.dispose(),this.corners.dispose(),this.paint.dispose()}},Ct=class{reads;paint;target=new h(1,1,{format:C,minFilter:f,magFilter:f,depthBuffer:!1,generateMipmaps:!1});all=new b().setAttribute(`position`,new a(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));quad;nooks=-1;ground=-1;beds=-1;some=new y;where=new y;constructor(e){this.target.texture.name=`Meadow / fur blooms`,this.reads={furBlooms:{value:this.target.texture}},this.paint=new o({name:`Meadow / fur blooms`,glslVersion:c,uniforms:e,blending:0,depthTest:!1,depthWrite:!1,vertexShader:`in vec3 position; void main(){gl_Position=vec4(position,1.);}`,fragmentShader:`
        precision highp float;
        precision highp int;
        #define texture2D texture
        ${Ye+Q+et}
        out vec4 blooms;
        void main(){
          vec2 square=floor(gl_FragCoord.xy);
          blooms=vec4(furHash(square,9u).x<furFlower.x*furBloom((square+.5)*furFlower.z)?1.:0.);${ue(`vec2(${G}.,${K}.)`)}
        }`}),this.quad=new m(this.all,this.paint),this.quad.frustumCulled=!1}draw(e,t){let{furFlower:{value:n},furFlower2:{value:r}}=X,{furNooks:i,albedoReady:a}=this.paint.uniforms,o=i.value.version,s=a.value;o===this.nooks&&s===this.ground&&le.redraw===this.beds&&n.equals(this.some)&&r.equals(this.where)||(this.nooks=o,this.ground=s,this.beds=le.redraw,this.some.copy(n),this.where.copy(r),this.target.setSize(q(G/n.z)+1,q(K/n.z)+1),$(this.target,e,this.quad,t))}dispose(){this.target.dispose(),this.all.dispose(),this.paint.dispose()}};function wt(e,t=Z.shells){let n=Y(t,J(4,Ve(t*.4)));return Ve(n+(t-n)*U(.025,.11,e))}var Tt=Number(new URLSearchParams(globalThis.location?.search??``).get(`furdraws`));function Et(e,t,n=Tt){return J(1,n?Y(st,Math.ceil(e/n)):Y(t?at:ot,Math.ceil(e/it)))}var Dt=class{material;pose;constructor(e,t,n,r,i){this.pose=new St(e,t,i),this.material=xt(e.texture,{...n,pose:this.pose.reads,blooms:r.reads})}get paint(){return this.pose.paint}layers(e,t,n){let r=Et(e,!!Re(t.getContext()));return X.furShape2.value.z=e,X.furClump2.value.y=r,r>1&&this.pose.draw(t,n),Math.ceil(e/r)}dispose(){this.pose.dispose(),this.material.dispose()}};export{ze as C,xe as D,be as E,we as O,rt as S,Te as T,ht as _,$ as a,Ke as b,Je as c,Z as d,$e as f,yt as g,nt as h,qe as i,mt as l,Q as m,Dt as n,Xe as o,gt as p,Ct as r,Ye as s,Ge as t,Ze as u,wt as v,je as w,X as x,bt as y};