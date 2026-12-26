//# allFunctionsCalledOnLoad
import{io as e}from"./three.core-DYovrwfO.js";import{n as t}from"./polish-GFR3CEtE.js";var n={map:{value:null},place:{value:new e(0,0,0,0)}},r=`
  const float SAP_ASH=${t?`.24`:`1.`}, SAP_STRAW=${t?`.34`:`.92`};
  float drainedBeside(vec4 damp){return damp.g<.5?.40*min(1.,2.13*damp.g)*(1.-smoothstep(.18,.45,damp.r)):0.;}
`,i=`
  #ifdef USE_INSTANCING
    mat4 leafPlace=modelMatrix*instanceMatrix;
  #else
    mat4 leafPlace=modelMatrix;
  #endif
  vec2 leafAt=((leafPlace*vec4(position,1.)).xz+leafLand.xy)*leafLand.zw;
  vec4 leafSoil=texture2D(leafGround,leafAt);
  leafDry=SAP_ASH*smoothstep(.4,.75,leafSoil.b);
`,a=`
  // After the vertex paint.
  float leafLuma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.036,.036)+leafLuma*vec3(.78,.66,.60),.94*leafDry);
`,o=`varying float leafDry;
uniform sampler2D leafGround; uniform vec4 leafLand;
`+r;function s(e){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{leafGround:n.map,leafLand:n.place}),e.vertexShader=o+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>`+i),e.fragmentShader=`varying float leafDry;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>`+a)},e}export{n as a,o as i,i as n,s as o,a as r,r as t};