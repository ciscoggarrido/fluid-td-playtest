//# allFunctionsCalledOnLoad
import{Dt as e,U as t,ct as n,ir as r,sn as i,ta as a}from"./three.core-DYovrwfO.js";import{t as o}from"./palette-BhU9ivHS.js";var{water:s}=o,c=()=>({core:{value:new t(s.core)},body:{value:new t(s.body)},rim:{value:new t(s.rim)},clock:{value:0}}),l={mouth:.169,spread:.217,speed:.88,crest:.21,echo:.1};function u(e,t){let n=e-t*l.speed,r=Math.max(0,Math.sin(n*15+.72*Math.sin(n*9)))**4,i=Math.max(0,Math.cos(n*29+1.6))**4;return(l.mouth+l.spread*e**1.55)*(1+(l.crest*r+l.echo*i)*Math.sqrt(e))}function d(){return new a({uniforms:c(),transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 tube;
      varying vec3 eye;
      void main(){
        tube=uv;
        eye=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform vec3 core,body,rim;
      uniform float clock;
      varying vec2 tube;
      varying vec3 eye;
      void main(){
        vec3 n=normalize(eye);
        float front=clamp(n.z,0.,1.);
        float arc=tube.y*6.2831853;
        float p=tube.x-clock*${l.speed};
        float w=sin(p*31.+sin(arc*4.))+.38*sin(p*78.+arc*2.);
        // Several fine, broken axial glints, with a wider streak on the
        // inside of the tube. No second shell or additive halo.
        float vein=sin(arc*7.+.97*w+sin(arc*3.+p*17.));
        float thread=smoothstep(.56,.98,vein)*smoothstep(-.84,.32,cos(p*38.+arc*3.)+.32*w);
        float ribbon=smoothstep(.94,.997,front)*smoothstep(-.32,.82,w+.35);
        float sky=smoothstep(.33,.56,front)*(1.-smoothstep(.59,.77,front));
        float shine=clamp(.024+.065*n.y+.44*sky+thread+.67*ribbon,0.,1.);
        float edge=1.-smoothstep(.13,.41,front);
        vec3 color=mix(body*vec3(.8,.71,.83),core*1.22,shine);
        color=mix(color,rim,edge*.94);
        gl_FragColor=vec4(color,mix(.67,.96,max(shine,edge)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}var f=`
  vec4 clearWater(vec3 n,vec3 body,vec3 core,vec3 dark){
    float facing=clamp(n.z,0.,1.);
    float edge=1.-smoothstep(.19,.46,facing);
    float band=1.-smoothstep(.024,.135,abs(facing-.58));
    float glint=smoothstep(.86,.99,dot(n,normalize(vec3(-.44,.55,.69))));
    float bounce=smoothstep(.55,.98,dot(n,normalize(vec3(.33,-.74,.51))));
    float arc=1.-smoothstep(.0,.075,abs(n.y-.59+.35*n.x*n.x));
    float light=clamp(.095*max(0.,n.y)+.39*band+.41*bounce+.57*arc*max(0.,-n.x+.22),0.,1.);
    vec3 surface=mix(body*vec3(.36,.68,.75),core,light);
    surface=mix(surface,dark,edge*.94)+glint*core*1.6;
    return vec4(surface,mix(.64,.97,clamp(light+edge+glint,0.,1.)));
  }
`,p={capacity:64,sides:192,rows:6},m=class extends i{pose=new r;constructor(){let t=new a({uniforms:c(),side:2,transparent:!0,depthWrite:!1,vertexShader:`
        uniform float clock;
        varying vec2 sheet;
        varying float lip;
        void main(){
          float t=uv.y, a=uv.x*6.2831853;
          float seed=dot(instanceMatrix[3].xz,vec2(.73,.41));
          float beat=clock*6.7+seed;
          float fold=sin(10.*a+.83*sin(a*4.+beat)+seed);
          float spur=pow(max(0.,fold),3.)*(.43+.32*sin(beat+3.*a));
          float spray=.044*sin(19.*a+beat)+.027*sin(31.*a-1.6*beat);
          float height=.47+.093*sin(5.*a-beat)+.086*fold+.78*spur+spray;
          float r=.22+.68*t+.064*sin(4.*a+beat)*t+(.27*spur+spray)*t*t;
          vec3 point=vec3(position.x*r,height*(1.46*t-.46*t*t),position.z*r);
          sheet=vec2(a,t);
          lip=spur;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(point,1.);
        }`,fragmentShader:`
        uniform vec3 core,body;
        uniform float clock;
        varying vec2 sheet;
        varying float lip;
        void main(){
          float t=sheet.y;
          float lace=sin(sheet.x*43.+sin(sheet.x*7.+t*9.)-clock*8.);
          float foam=smoothstep(.83+.07*lace,.99,t)+1.-smoothstep(.04,.44,t);
          float streak=smoothstep(.63,1.,sin(sheet.x*21.+t*4.-clock*4.));
          float white=clamp(foam+.27*streak+.86*lip+.13*lace,0.,1.);
          float hole=smoothstep(.73,.97,lace)*smoothstep(.1,.73,t)*(1.-smoothstep(.76,.92,t));
          gl_FragColor=vec4(mix(mix(body,core,.43),core*1.39,white),(.21+.76*white)*(1.-hole));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});t.forceSinglePass=!0,super(new n(1,1,1,p.sides,p.rows,!0),t,p.capacity),this.instanceMatrix.setUsage(e),this.frustumCulled=!1,this.renderOrder=4,this.count=0,this.visible=!1}begin(e){this.count=0,this.visible=!1,this.material.uniforms.clock.value=e}addHit(e,t,n,r,i){this.count>=this.instanceMatrix.count||i<=0||(this.setMatrixAt(this.count++,this.pose.makeScale(r,i,r).setPosition(e,t,n)),this.visible=!0,this.instanceMatrix.needsUpdate=!0)}},h=[new t(0),new t(1,0,0),new t(0,1,0),new t(0,0,1)],g=.53;function _(e,t){let n=(e-t*g)*14,r=.5+.5*Math.cos(n+.41*Math.sin(n*.6));return .24+.278*e+.115*r*r*Math.sqrt(e)}var v=`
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
  }`;function y(e){return new a({uniforms:{kind:{value:h[e]},clock:{value:0}},vertexShader:`
      varying vec3 eye;
      varying vec2 tube;
      void main(){
        eye=normalMatrix*normal;
        tube=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${v}
      uniform vec3 kind;
      uniform float clock;
      varying vec3 eye;
      varying vec2 tube;
      void main(){
        gl_FragColor=gooSpray(normalize(eye),kind,vec2(11.*(tube.x-clock*${g}),tube.y*6.2831853));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function b(){return new a({vertexShader:`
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
      ${v}
      varying vec3 eye,kind;
      varying float seed;
      void main(){
        vec3 n=normalize(eye);
        // Keep one broad fold on a bead. Offset it for each impact lobe.
        gl_FragColor=gooSpray(n,kind,n.xy*.54+vec2(seed,.53*seed));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}export{h as a,d as c,v as i,u as l,y as n,m as o,_ as r,f as s,b as t};