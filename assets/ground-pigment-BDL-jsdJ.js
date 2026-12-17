import{Hn as e,Rn as t,Wi as n,ft as r}from"./three.core-DYovrwfO.js";import{t as i}from"./veins-DrbY3LBh.js";function a(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function o(i,a,o,s=!1){let c=new r(i,a,o);return c.magFilter=t,c.minFilter=e,c.generateMipmaps=!0,c.anisotropy=4,s&&(c.wrapS=c.wrapT=n),c.needsUpdate=!0,c}var s;function c(){if(s)return s;let e=1024,t=1023,n=a(65123),r=new Uint8Array(e*e*4).fill(128),c=(n,i,a,o,s,c,l,u)=>{let d=l===0?2.75:1.55,f=Math.round(u);for(let p=0;p<a;p++){let m=p/a,h=4*m*(1-m),g=o*Math.min(1,.52+6*m)*(1-m*m)+.47,_=i+s*p-c*h,v=(n+p&t)*4+l,y=d/g;for(let n=Math.ceil(_-g);n<=_+g;n++){let i=(n&t)*e*4+v,a=d-y*Math.abs(_-n);r[i]=a>=1?f:r[i]+(u-r[i])*a+.5}}};for(let t=0;t<2700;t++){let t=Math.floor(e*n()),r=Math.floor(e*n()),i=-.38+.21*Math.sin((t+r)*Math.PI/256)+.26*(n()-.5),a=28+201*n();for(let e=0;e<4;e++)c(t+Math.floor(18*n()),r+8*e,30+n()*76,6+n()*14,i,n()*8,1,a+24*(n()-.5))}for(let t=0;t<14800;t++){let t=Math.floor(e*n()),r=Math.floor(e*n()),i=-.38+.23*Math.sin((t+r)*Math.PI/256)+.4*(n()-.5),a=28+201*n();for(let e=0;e<3;e++)c(t+Math.floor(6*n()),r+3.2*e,6+n()*28,.96+n()*2.5,i,n()*2.8,0,a+24*(n()-.5))}i(r,e,a(55635));for(let t=0;t<2e4;t++){let r=Math.floor(e*n()),i=Math.floor(e*n()),a=n()**5,o=t<11800?1:.46;c(r,i,o*(2+8*a),o*(1.2+2*a),-.24,0,3,41+n()*68),a>.2&&c(r,i-2*o,o*(2+4*a),o*(.9+2*a),-.25,0,3,159+n()*95)}return s=o(r,e,e,!0),s.name=`Whistlepine / pulled brush and sandstone flecks`,s}function l(e,t,n=`here.y`){return`
  vec4 boundary = ${t};
  vec2 comb = p + .21*vec2(sin(p.y*1.6+p.x*.18),sin(p.x*.92-p.y*.17))
                + .51*vec2(sin(p.x*.29+p.y*.46),sin(p.y*.51+p.x*.41));
  vec4 stroke = texture2D(groundPigment,comb*.074);
  vec4 bloom = texture2D(groundPigment,comb*.028+.19);
  // High frequency nap runs in the same +X,-Z direction as the blades;
  // the mipped value stands in for subpixel tips when the camera pulls out.
  vec2 pile = .18*comb + .82*p;
  vec4 stubble = texture2D(groundPigment,pile*vec2(.151,.182)+.29);
  // Keep the coarse comb, but let actual tips carry the brightest
  // accents instead of superimposing a fourth set of tiny strokes.
  float weather = .51*sin(.76*p.x+.47*p.y) + .28*cos(.67*p.y-.32*p.x) + .18*sin(2.2*comb.y+comb.x);
  float gust = mix(stroke.g,bloom.g,.58);
  float bristle = (stroke.r-.5)*.226 + (stubble.r-.5)*.223 + (stroke.g-.5)*.137;
  float shelter = min(pow(boundary.g,.8)*.58 + boundary.b*.26,.82);
  if(here.y>.01){
    // Broad breaks in the light across several build tiles. They stay put
    // under an orbit and sit below the brush relief and the placement ink.
    // The lee end of each patch turns leaf-green before it loses value.
    float wash = sin(.23*comb.x+.44*comb.y+.88*weather) + .61*cos(.32*p.x-.21*p.y);
    float gold = clamp(.4 + .156*weather + .28*(gust-.5) + .111*wash + ${n}*.018,0.,1.);
    vec3 mass = ${e?`mix(vec3(.055,.269,.079),vec3(.258,.691,.086),gold)`:`mix(vec3(.184,.289,.039),vec3(.583,.622,.051),gold)`};
    mass += ${e?`vec3(.163,.342,.084)`:`vec3(.36,.345,.056)`}*(bristle+(bloom.r-.5)*.127);
    // A few hand-sized whisked shapes emerge at inspection zoom. Footprint
    // filtering in the atlas, not a screen-locked detail layer, handles minification.
    float fleck = smoothstep(.57,.84,stroke.r+.25*(stubble.g-.5));
    mass = mix(mass,${e?`vec3(.415,.824,.154)`:`vec3(.78,.716,.11)`},fleck*(.068+.047*gust));
    float wind = clamp(.295+.39*sin(p.x*1.42+p.y*.66)+.29*cos(p.y*2.7-p.x*.74)
       +.31*sin(p.x*.62-p.y*.89),0.,1.);
    float brush = .42*(stubble.r-.5)+.78*(stroke.r-.5)+.57*(stroke.g-.5);
    float rim = clamp((boundary.r+.18*(gust-.5))*(.56+.9*wind+brush),0.,1.);
    vec3 fringe = mix(${e?`vec3(.192,.55,.084),vec3(.44,.846,.143)`:`vec3(.435,.541,.052),vec3(.79,.730,.093)`},clamp(.09+wind*.8+bristle,0.,1.));
    mass = mix(mass,fringe,min(1.,rim*(.66+bristle)));
    #ifdef MEADOW_MACRO
    // E1 (try 03E): broad cool and warm patches several tiers across, on
    // the ground and the blades alike. Defined by meadow/weather.ts.
    mass *= meadowMacro(p);
    #endif
    // Protect the cool hue in double shade (under the bank AND out of the
    // sun): otherwise the tone mapper crushes it almost to the goo's black.
    diffuseColor.rgb = mix(mass, ${e?`vec3(.032,.162,.083)`:`vec3(.085,.124,.044)`},shelter);
  } else if (here.y<-.1) {
    float wake = smoothstep(.83,1.,sin(p.y*8.+sin(2.4*p.x)+.31*cos(4.2*p.y)));
    vec3 basin = mix(vec3(.006,.50,.61),vec3(.039,.82,.78),boundary.g);
    diffuseColor.rgb = mix(basin + .058*wake,vec3(.82,1.,.989),smoothstep(.42,.82,boundary.g+.12*bristle));
  } else {
    vec4 chip = texture2D(groundPigment, p*.181);
    float fine=sin(p.x*3.1+14.*p.y+weather*3.4+bristle);
    float grit = .39*(chip.a-.5)+.26*(chip.b-.5)+bristle*.85+weather*.108+.05*fine;
    vec3 sand = ${e?`vec3(1.082,.777,.512)`:`vec3(1.07,.542,.267)`}*(1.+grit);
    diffuseColor.rgb = mix(sand, ${e?`vec3(.438,.336,.252)`:`vec3(.443,.225,.262)`},shelter);
  }
  diffuseColor.rgb *= mix(vec3(.21,.21,.53), vec3(1.),boundary.a);
`}export{a as i,l as n,o as r,c as t};