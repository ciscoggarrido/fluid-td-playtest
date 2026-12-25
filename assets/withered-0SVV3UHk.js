//# allFunctionsCalledOnLoad
import{io as e}from"./three.core-DYovrwfO.js";var t={map:{value:null},place:{value:new e(0,0,0,0)}},n=`
  #ifdef USE_INSTANCING
    mat4 leafPlace=modelMatrix*instanceMatrix;
  #else
    mat4 leafPlace=modelMatrix;
  #endif
  vec2 leafAt=((leafPlace*vec4(position,1.)).xz+leafLand.xy)*leafLand.zw;
  leafDry=smoothstep(.4,.75,texture2D(leafGround,leafAt).b);
`,r=`
  // After the vertex paint.
  float leafLuma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.036,.036)+leafLuma*vec3(.78,.66,.60),.94*leafDry);
`,i=`varying float leafDry;
uniform sampler2D leafGround; uniform vec4 leafLand;
`;function a(e){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{leafGround:t.map,leafLand:t.place}),e.vertexShader=i+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>`+n),e.fragmentShader=`varying float leafDry;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>`+r)},e}export{a,t as i,r as n,i as r,n as t};