//# allFunctionsCalledOnLoad
import{Dt as e,U as t,ct as n,ir as r,sn as i,ta as a}from"./three.core-DYovrwfO.js";import{t as o}from"./water-ink-QiVVVxMf.js";import{t as s}from"./palette-C4cx_Vsy.js";var{water:c}=s,l=()=>({core:{value:new t(c.core)},body:{value:new t(c.body)},rim:{value:new t(c.rim)},clock:{value:0},ink:{value:o()},shine:{value:0},deep:{value:0}}),u={mouth:.169,spread:.217,speed:.88,crest:.21,echo:.1};function d(e,t){let n=e-t*u.speed,r=Math.max(0,Math.sin(n*15+.72*Math.sin(n*9)))**4,i=Math.max(0,Math.cos(n*29+1.6))**4;return(u.mouth+u.spread*e**1.55)*(1+(u.crest*r+u.echo*i)*Math.sqrt(e))}function f(){return new a({uniforms:l(),transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 tube;
      varying vec3 eye;
      void main(){
        tube=uv;
        eye=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform vec3 core,body,rim;
      uniform float clock,shine;
      uniform sampler2D ink;
      varying vec2 tube;
      varying vec3 eye;
      void main(){
        vec3 n=normalize(eye);
        float front=clamp(n.z,0.,1.);
        float u=tube.x,run=u-clock*${u.speed};
        // Long threads pulled out along the flow, two layers at two speeds. They wrap whole times round the tube.
        vec4 slow=texture2D(ink,vec2(run*.42,tube.y*2.+.05*sin(run*9.)));
        vec4 fast=texture2D(ink,vec2(run*.75-clock*.31,tube.y*3.+.31));
        float thread=.55*fast.g+.45*slow.a;
        // The body is clear teal, deepest through the middle. The threads are air: white, thicker the further it has flown.
        float air=smoothstep(.55-.12*u,.72-.10*u,thread);
        float deep=smoothstep(.25,.95,front)*(.55+.9*(slow.r-.3));
        vec3 color=mix(body*vec3(.62,1.02,.98),body*vec3(.06,.42,.48),clamp(deep,0.,1.));
        // Sky on the upper side, and one broken line of sun.
        float top=smoothstep(.1,.85,dot(n,normalize(vec3(-.35,.75,.55))));
        color+=core*.16*top;
        float sun=smoothstep(.90,.985,dot(n,normalize(vec3(-.42,.38,.82))))*smoothstep(.42,.58,fast.r);
        float white=clamp(air*.88+sun,0.,1.);
        color=mix(color,mix(core,vec3(1.),.6)*1.12,white);
        // No outline: the side tears into threads, more and more toward the hit, and a thin bright film is left.
        float skin=1.-smoothstep(.12,.55,front);
        color=mix(color,mix(body,core,.62),skin*.7*(1.-white));
        float torn=smoothstep(.0,.14,front-(.12+1.15*u)*max(0.,.86-1.3*thread));
        float cover=mix(mix(.70,.86,deep),.97,white)*mix(1.,.72,skin)*torn;
        // Bright water: lit from inside, most where it is deep.
        color+=shine*(body*.75+core*.35*white);
        gl_FragColor=vec4(color,cover*smoothstep(0.,.02,u));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function p(){return new a({uniforms:l(),transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 eye,tint;
      void main(){
        tint=instanceColor;
        mat3 m=mat3(instanceMatrix);
        eye=normalMatrix*m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
        // Its long side lies along the flight: round in front, drawn out to a tail behind.
        vec3 p=position;
        p.xz*=.82*(1.-.72*smoothstep(-.1,1.,-p.y));
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform vec3 core,body;
      varying vec3 eye,tint;
      void main(){
        vec3 n=normalize(eye);
        float skin=1.-smoothstep(.0,.95,n.z);
        float sun=smoothstep(.70,.86,dot(n,normalize(vec3(-.42,.52,.74))));
        float glow=smoothstep(.2,.9,dot(n,normalize(vec3(.4,-.7,.45))));
        vec3 color=mix(mix(body*vec3(.25,.75,.78),tint,.45+.4*glow),core,.35+.45*skin);
        gl_FragColor=vec4(mix(color,mix(core,vec3(1.),.7)*1.4,sun),max(.55+.25*skin,sun));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}var m=`
  vec4 clearWater(vec3 n,vec3 body,vec3 core,vec3 dark){
    float facing=clamp(n.z,0.,1.);
    float skin=1.-smoothstep(.10,.62,facing);
    float top=smoothstep(.05,.85,dot(n,normalize(vec3(-.35,.75,.55))));
    float glint=smoothstep(.90,.97,dot(n,normalize(vec3(-.42,.50,.76))));
    float bounce=smoothstep(.45,.95,dot(n,normalize(vec3(.36,-.70,.56))));
    vec3 deep=mix(body*vec3(.10,.55,.60),dark,.25);
    vec3 surface=mix(deep,body*vec3(.62,1.06,1.),clamp(.18+.45*top+.75*bounce,0.,1.));
    surface=mix(surface,mix(body,core,.72),skin*.72)+core*.14*top;
    surface=mix(surface,mix(core,vec3(1.),.7)*1.35,glint);
    return vec4(surface,mix(.70,.97,clamp(.6*skin+.5*top+glint,0.,1.)));
  }
`,h={capacity:64,sides:192,rows:6},g=class extends i{pose=new r;constructor(){let t=new a({uniforms:l(),side:2,transparent:!0,depthWrite:!1,vertexShader:`
        uniform float clock;
        varying vec3 sheet;
        void main(){
          float t=uv.y, a=uv.x*6.2831853;
          float seed=dot(instanceMatrix[3].xz,vec2(.73,.41));
          float beat=clock*6.7+seed;
          // A low wall of water that leans outward and curls over, higher where a few heavy tongues break out of it.
          float tongue=pow(max(0.,sin(7.*a+.9*sin(a*3.+beat*.6)+seed)),2.)*(.55+.45*sin(beat+2.*a));
          float height=.42+.10*sin(4.*a-beat)+.06*sin(11.*a+beat)+.62*tongue;
          float r=.07+.75*t+.05*sin(4.*a+beat)*t+(.34+.22*tongue)*t*t;
          vec3 point=vec3(position.x*r,height*(1.72*t-.72*t*t),position.z*r);
          sheet=vec3(uv.x,t,seed);
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(point,1.);
        }`,fragmentShader:`
        uniform vec3 core,body;
        uniform float clock,deep;
        uniform sampler2D ink;
        varying vec3 sheet;
        void main(){
          float t=sheet.y;
          // Water thrown up and out: threads along the throw that the air tears apart, first holes, then strands, then drops.
          float strand=texture2D(ink,vec2(sheet.x*4.+sheet.z,t*.16-clock*.55)).g;
          float clot=texture2D(ink,vec2(sheet.x*3.+.4,t*.55-clock*.95+sheet.z)).g;
          float water=.58*strand+.42*clot;
          float tear=mix(.20,.60,pow(t,.8));
          float cover=smoothstep(tear,tear+.09,water);
          float white=clamp(smoothstep(.40,.62,water)*.75+(1.-smoothstep(.02,.38,t))*.8+.5*smoothstep(.5,.9,t),0.,1.);
          // A wide one would be a white patch: clear water, with foam only on its edges.
          float edge=1.-smoothstep(tear+.05,tear+.2,water);
          white=mix(white,.7*edge*smoothstep(.1,.5,t),deep);
          vec3 color=mix(mix(mix(body,core,.35),body*vec3(.2,.62,.66),deep),mix(core,vec3(1.),.6)*1.15,white);
          gl_FragColor=vec4(color,cover*(.42+.52*white)*(1.-smoothstep(.86,1.,t))*(1.-.35*deep));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});t.forceSinglePass=!0,super(new n(1,1,1,h.sides,h.rows,!0),t,h.capacity),this.instanceMatrix.setUsage(e),this.frustumCulled=!1,this.renderOrder=4,this.count=0,this.visible=!1}set deep(e){this.material.uniforms.deep.value=e}begin(e){this.count=0,this.visible=!1,this.material.uniforms.clock.value=e}addHit(e,t,n,r,i){this.count>=this.instanceMatrix.count||i<=0||(this.setMatrixAt(this.count++,this.pose.makeScale(r,i,r).setPosition(e,t,n)),this.visible=!0,this.instanceMatrix.needsUpdate=!0)}},_=[new t(0),new t(1,0,0),new t(0,1,0),new t(0,0,1)],v=.53;function y(e,t){let n=(e-t*v)*14,r=.5+.5*Math.cos(n+.41*Math.sin(n*.6));return .24+.278*e+.115*r*r*Math.sqrt(e)}var b=`
  vec4 gooSpray(vec3 n,vec3 kind,vec2 flow){
    float face=clamp(n.z,0.,1.);
    float x=flow.x,y=flow.y;
    float curl=sin(x+y*2.)+.5*sin(x*1.83-y*3.);
    float vein=sin(y*4.+1.47*curl+.57*sin(x*2.7));
    float warm=smoothstep(-.44,.68,vein);
    vec3 base;
    if(kind.r>.5){
      base=mix(vec3(.86,.011,.13),vec3(1.,.22,.013),warm);
      base=mix(base,vec3(1.34,.73,.021),smoothstep(.72,1.,vein+.17*curl));
    }else if(kind.g>.5){
      float bolt=1.-smoothstep(.025,.19,abs(sin(y*3.+.84*asin(sin(4.5*x))+.31*curl)));
      base=mix(vec3(.008,.22,.33),vec3(.016,.54,.39),warm);
      base=mix(base,vec3(.41,.89,.036),smoothstep(.28,.99,vein));
      base=mix(base,vec3(.92,.97,.09),bolt*.82);
    }else{
      base=mix(vec3(.19,.28,.8),vec3(.72,.79,.97),warm);
      base=mix(base,vec3(.021,.055,.65),smoothstep(.69,.98,-vein+.22*curl));
      base+=.18*smoothstep(.86,.99,cos(y*8.+curl));
    }
    float light=smoothstep(-.9,.52,n.y+.31*n.z);
    float rim=1.-smoothstep(.04,.44,face);
    float line=smoothstep(.79,.995,dot(n,normalize(vec3(-.49,.52,.73))));
    float streak=smoothstep(.89,1.,1.-abs(face-.7+.03*curl))*smoothstep(-.5,.9,n.y-n.x);
    vec3 color=base*mix(.5,1.18,light)*(1.-.56*rim);
    color+=vec3(1.,.98,.93)*(.48*line*line+.34*streak)+base*.25*smoothstep(.79,.99,-n.y);
    return vec4(color,1.);
  }`;function x(e){return new a({uniforms:{kind:{value:_[e]},clock:{value:0}},vertexShader:`
      varying vec3 eye;
      varying vec2 tube;
      void main(){
        eye=normalMatrix*normal;
        tube=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${b}
      uniform vec3 kind;
      uniform float clock;
      varying vec3 eye;
      varying vec2 tube;
      void main(){
        gl_FragColor=gooSpray(normalize(eye),kind,vec2(11.*(tube.x-clock*${v}),tube.y*6.2831853));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function S(){return new a({vertexShader:`
      varying vec3 eye,kind;
      varying float seed;
      void main(){
        seed=dot(instanceMatrix[3].xz,vec2(.73,1.15));
        mat3 m=mat3(instanceMatrix);
        vec3 n=normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
        eye=normalize(normalMatrix*m*n);
        kind=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${b}
      varying vec3 eye,kind;
      varying float seed;
      void main(){
        vec3 n=normalize(eye);
        // Keep one broad fold on a bead. Offset it for each impact lobe.
        gl_FragColor=gooSpray(n,kind,n.xy*.54+vec2(seed,.53*seed));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}export{_ as a,p as c,b as i,f as l,x as n,g as o,y as r,m as s,S as t,d as u};