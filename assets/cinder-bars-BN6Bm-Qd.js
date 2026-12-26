//# allFunctionsCalledOnLoad
import{Rn as e,ft as t,tr as n,zi as r}from"./three.core-DYovrwfO.js";import{f as i,g as a}from"./camps-CvvOE-hz.js";function o(e){return e.kind===`serpent`?`boss`:e.kind===`kilnback`||e.kind===`ray`||e.kind===`chief`||a(e.kind)&&i[e.kind].look===`giant`?`miniboss`:`ordinary`}function s(e){let t=e.level;return t!=null&&Number.isFinite(t)&&t>=1?Math.floor(t):e.kind===`serpent`?20:1}var c={nest:4.2,muster:2.5,blister:2.2,rim:2.4,spitter:2,tar:2.3,bladder:2.9,raypool:4.2,harvester:2,sling:3.3,kiln:4.2,digester:3.6,husk:2.2,mediumdome:4.5,largedome:6,seeppod:1.8},l={ordinary:{ink:4,span:1},miniboss:{ink:5,span:1.78},boss:{ink:6,span:2.56}},u=[0,3.4,1.2,3,1.8,1.8,1.8,-1.8,1.2,-3,0,-3.4,-1.2,-3,-1.8,-1.8,-1.8,1.8,-1.2,3,0,3.4],d=[1.4,3.1,.3,3.4,-1,2.9,-1.75,1.4,-1.75,-1.9,-1.15,-3,0,-3.4,1.2,-3,1.75,-2,1.75,-1,1.1,0,0,.35,-1.65,-.3],f=[[u],[[-1.45,2.2,.35,3.35,.35,-3.35],[-1.4,-3.35,1.95,-3.35]],[[-1.7,2.1,-1,3.1,.15,3.4,1.25,3,1.77,1.95,1.6,.9,-1.72,-2.58,-1.72,-3.3,1.85,-3.3]],[[-1.68,2.72,-.6,3.36,.84,3.24,1.68,2.35,1.58,1.05,.6,.24,-.48,.16,.6,.16,1.75,-.86,1.75,-2.2,.8,-3.23,-.58,-3.36,-1.75,-2.69]],[[1.07,-3.4,1.07,3.36,.56,3.36,-2.18,-.8,-2.18,-1.21,2.05,-1.21]],[[1.61,3.3,-1.45,3.3,-1.71,.23,-.13,.64,1.16,.32,1.78,-.84,1.7,-2.23,.81,-3.21,-.52,-3.38,-1.74,-2.7]],[d],[[-1.8,3.3,1.86,3.3,1.86,2.91,-.99,-3.34]],[[0,.15,1.55,1.14,1.58,2.43,.74,3.32,-.74,3.32,-1.58,2.43,-1.55,1.14,0,.15,1.72,-.88,1.75,-2.28,.78,-3.32,-.78,-3.32,-1.75,-2.28,-1.72,-.88,0,.15]],[d.map(e=>-e)],[[0,-1.95,0,1.95],[-1.95,0,1.95,0]]];function p(){let i=24*f.length,a=new Uint8Array(i*36);for(let[e,t]of f.entries())for(let r=0;r<36;r++)for(let o=0;o<24;o++){let s=(o+.5)/3-4,c=(r+.5)/3-6,l=9;for(let e of t)for(let t=2;t<e.length;t+=2){let r=s-e[t-2],i=c-e[t-1],a=e[t]-e[t-2],o=e[t+1]-e[t-1],u=n.clamp((r*a+i*o)/(a*a+o*o),0,1);l=Math.min(l,(r-a*u)**2+(i-o*u)**2)}a[r*i+e*24+o]=Math.round(255*n.clamp(.5+(.83-Math.sqrt(l))/4,0,1))}let o=new t(a,i,36,r);return o.minFilter=o.magFilter=e,o.needsUpdate=!0,o}var m=`
  uniform float cinderViewport;
  varying vec4 gauge;
  vec4 projectBar(inout vec2 p,float grade){
    vec4 at=modelViewMatrix*instanceMatrix[3];
    float viewHeight=2.*max(.01,-at.z)/projectionMatrix[1][1];
    float scale=clamp(.087*cinderViewport/viewHeight,1.,1.25)*(1.+.14*grade);
    float unit=viewHeight*scale/cinderViewport;
    float level=instanceMatrix[2].z;
    float slots=1.+step(10.,level)+step(100.,level)+step(1000.,level);
    // Level 0: a goo structure, which has no level, so no badge.
    float badge=level<.5?0.:6.7+3.25*(slots-1.);
    float span=21.*instanceMatrix[0].x;
    float elite=step(.5,grade);
    float halfWidth=badge+.5*span+2.+3.*elite;
    p*=vec2(halfWidth,9.+6.*elite);
    gauge=vec4(badge,span,level,slots);
    at.y+=instanceMatrix[1].y+9.*unit;
    at.xy+=p*unit;
    p.x+=halfWidth-badge-1.;
    return projectionMatrix*at;
  }
`,h=`
  uniform sampler2D cinderAtlas;
  varying vec4 gauge;
  float bevel(vec2 p,vec2 halfSize,float cut){
    vec2 q=abs(p)-halfSize;
    return max(max(q.x,q.y),(q.x+q.y+cut)*.7071);
  }
  float digitsAt(vec2 p,float level,float slots){
    float index=clamp(floor(p.x/6.5+.5*slots),0.,slots-1.);
    float place=slots-index-1.-step(1000.,level);
    float div=place>1.5?100.:place>.5?10.:1.;
    float digit=place<0.?10.:mod(floor(min(level,999.)/div),10.);
    float x=clamp(p.x-6.5*(index-.5*(slots-1.)),-3.75,3.75);
    vec2 uv=vec2((digit+.5+x/8.)/11.,.5+clamp(p.y,-5.75,5.75)/12.);
    return 4.*(.5-texture2D(cinderAtlas,uv).r);
  }
  vec4 paintBar(vec2 p,vec3 data){
    float aa=.56*fwidth(p.x);
    float grade=data.r-4.,elite=step(.5,grade);
    float badge=gauge.x,span=gauge.y;
    vec3 night=vec3(.008,.004,.022);
    vec3 silver=vec3(.53,.72,.92),gold=vec3(1.,.53,.055);
    vec3 trim=grade>1.5?gold:grade>.5?silver:vec3(.72,.245,.074);
    float bevelLight=.44+.5*smoothstep(-4.,2.,p.y)+.37*smoothstep(2.,5.,p.y);
    vec3 metal=trim*bevelLight+vec3(.24,.22,.16)*smoothstep(2.,5.,p.y);
    // The trough tucks under the badge. A dark outer keyline separates
    // the warm fill from both black goo and bright grass.
    float x=p.x-badge;
    // A goo structure nobody has hurt yet.
    float calm=step(gauge.z,.5)*step(.999,data.g)*(1.-data.b);
    float halfTrack=(1.74+.86*elite+.28*grade)*(1.-.45*calm);
    float track=bevel(vec2(x-.5*span,p.y),vec2(.5*span,halfTrack),1.);
    float edge=span*data.g;
    float fill=1.-smoothstep(edge-aa,edge+aa,x);
    float stepSize=span/(4.+2.*grade);
    float tick=abs(fract(x/stepSize+.5)-.5)*stepSize;
    vec3 ruby=mix(vec3(1.,.026,.052),vec3(1.,.39,.028),smoothstep(.16,.92,data.g));
    ruby*=.98+.34*p.y/halfTrack;
    ruby=mix(ruby,vec3(.30,.105,.045),calm);
    ruby+=vec3(.52,.41,.26)*data.b*(1.-smoothstep(.45,2.,abs(x-edge)));
    vec3 color=mix(vec3(.13,.035,.059),ruby,fill);
    color*=1.-.54*(1.-calm)*(1.-smoothstep(.12,.12+aa,tick));
    float outside=track-1.38-2.05*elite+.5*calm;
    vec3 frame=night;
    if(elite>.5){
      float rail=1.-smoothstep(1.-aa,1.+aa,abs(track-1.92));
      frame=mix(night,metal,rail);
      // A jewel closes the far end of the silver or gold rail.
      float stone=abs(x-span-3.)+abs(p.y);
      outside=min(outside,(stone-4.5)*.7071);
      frame=mix(frame,metal,1.-smoothstep(3.-aa,3.+aa,stone));
      frame=mix(frame,night,1.-smoothstep(1.5-aa,1.5+aa,stone));
    }
    color=mix(color,frame,smoothstep(-aa,aa,track));

    // Enamel number shield. Leave the same dark field behind the digits
    // for every rank so changing the trim never reduces text contrast.
    float shield=badge<.5?1e3:bevel(p,vec2(badge,6.97),3.);
    outside=min(outside,shield);
    vec3 face=mix(night,vec3(.034,.031,.08),smoothstep(-4.,5.,p.y));
    float rim=1.-smoothstep(.58-aa,.58+aa,abs(shield+1.55));
    face=mix(face,metal,rim);
    if(abs(p.x)<badge&&abs(p.y)<5.3){
      // Restore integer values after interpolation before extracting tens.
      float pen=digitsAt(p,floor(gauge.z+.5),floor(gauge.w+.5));
      face=mix(face,vec3(1.12,1.08,.95),1.-smoothstep(-aa,aa,pen));
    }
    color=mix(color,face,1.-smoothstep(-aa,aa,shield));
    if(elite>.5){
      // Broad three-point crown with an embossed band and inset gem.
      float dx=abs(p.x);
      float top=max(12.9-1.68*dx,6.25+.92*dx);
      float crown=max(max(6.55-p.y,p.y-top),dx-4.7-.23*(p.y-6.55));
      outside=min(outside,crown-1.);
      vec3 crest=trim*(.71+.52*smoothstep(7.,10.,p.y))+.15;
      crest=mix(crest,night,.58*(1.-smoothstep(.22,.22+aa,abs(p.y-7.92))));
      crest=mix(crest,night,1.-smoothstep(1.-aa,1.+aa,dx+abs(p.y-9.34)));
      vec3 cap=mix(crest,night,smoothstep(-aa,aa,crown));
      color=mix(color,cap,1.-smoothstep(1.-aa,1.+aa,crown));
    }
    return vec4(color,1.-smoothstep(-aa,aa,outside));
  }
`;export{m as a,l as i,s as n,p as o,o as r,c as s,h as t};