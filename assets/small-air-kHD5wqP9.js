//# allFunctionsCalledOnLoad
import{Qr as e,ar as t,ir as n,j as r,mr as i,qt as a,ro as o,sn as s,sr as c,ta as l,x as u}from"./three.core-DYovrwfO.js";import{t as d}from"./coastal-air-B-PjmbUn.js";function f(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey,a=i.call(e)+`-shelves-`+t;return e.customProgramCacheKey=()=>a,e.onBeforeCompile=function(e,t){r.call(this,e,t),n.call(this,e,t)},e.needsUpdate=!0,()=>{e.dispose(),e.onBeforeCompile=r,e.customProgramCacheKey=i,e.needsUpdate=!0}}var p=`
  #if defined(USE_INSTANCING) || defined(USE_BATCHING)
    #ifdef USE_BATCHING
      mat4 saMatrix=batchingMatrix;
    #else
      mat4 saMatrix=instanceMatrix;
    #endif
    // Resolve the breeze in each tree's rotated frame. The root stays
    // pinned even when build-pad clearing compacts the instance array.
    vec2 grove=saMatrix[3].xz;
    vec3 draft=vec3(.92,.0,-.39);
    float h=max(.0,position.y);
    float bend=smoothstep(saFlex.x,saFlex.y,h);
    float gust=sin(dot(grove,vec2(.61,.43))-1.91*saTime);
    float flicker=sin(dot(grove,vec2(1.64,-.91))-3.01*saTime+h);
    vec2 axis=vec2(dot(normalize(saMatrix[0].xyz),draft),
      dot(normalize(saMatrix[2].xyz),draft));
    transformed.xz+=axis*(saFlex.z*bend*(gust+.37*flicker));
  #endif
`;function m(t,n,r){let i=new c({depthPacking:e}),a=t.customDepthMaterial;a&&(i.onBeforeCompile=a.onBeforeCompile,i.customProgramCacheKey=a.customProgramCacheKey);let o=e=>{e.uniforms.saTime=r,e.uniforms.saFlex={value:n},e.vertexShader=`uniform float saTime;uniform vec3 saFlex;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+p)};t.customDepthMaterial=i;let s=t.material,l=s.clone();l.onBeforeCompile=s.onBeforeCompile,l.customProgramCacheKey=s.customProgramCacheKey,t.material=l;let u=f(l,`wind`,o),d=f(i,`wind`,o);return()=>{u(),d(),t.material=s,t.customDepthMaterial=a}}function h(e){let t=e.instanceMatrix.count,r=e.geometry.clone();r.deleteAttribute(`fate`),r.computeBoundingSphere(),r.boundingSphere.radius+=.16;let i=new u(t,r.attributes.position.count,r.index.count,e.material),a=i.addGeometry(r);r.dispose();for(let e=0;e<t;e++)i.addInstance(a);i.name=e.name+` / culled`,i.sortObjects=!1,i.castShadow=e.castShadow,i.receiveShadow=e.receiveShadow,i.customDepthMaterial=e.customDepthMaterial,i.raycast=e.raycast,e.visible=!1,e.parent.add(i);let o=new n,s=-1;function c(){if(s!==e.instanceMatrix.version){s=e.instanceMatrix.version;for(let n=0;n<t;n++)i.setVisibleAt(n,n<e.count),n<e.count&&(e.getMatrixAt(n,o),i.setMatrixAt(n,o));i.computeBoundingSphere()}}return c(),{sync:c,dispose(){i.removeFromParent(),i.dispose(),e.visible=!0}}}function g(e){let n=e.getObjectByName(`Fused Shelves / falling silk`);if(!(n instanceof t)||!n.parent)return;n.parent.updateMatrix();let i=n.parent.matrix.clone(),o=new r,s=n.geometry.getAttribute(`position`).clone();o.setAttribute(`position`,s.applyMatrix4(i));let c=new a,l=new t(o,n.material);return l.name=`Watercourse and falls`,c.add(l),{field:c,facade:i}}var _=`
  // Wet seams follow the falling sheets on the recessed rock, and fade
  // over the dry limestone arch. Knee-high spray wets the outer piers.
  vec3 saAt=(saLocal*vec4(stoneAt,1.)).xyz;
  float saField=texture(saSpray,saAt).r;
  float saDrip=smoothstep(.03,.89,saField)*smoothstep(.0,.32,saField+.29*(grain-.53));
  float saFoot=1.-smoothstep(-.06,.53,stoneAt.y+.22*(veil-.5));
  float saWet=max(saDrip,.79*saFoot);
  float saMineral=smoothstep(.32,.68,.57*grain+.43*veil);
  float saPlant=smoothstep(.0,.08,diffuseColor.g-diffuseColor.r);
  diffuseColor.rgb*=mix(vec3(1.),vec3(.43,.64,.72),saWet);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.044,.144,.078)*(.74+.62*veil),
    saDrip*saMineral*(1.-saPlant)*.57);
  float saBounce=sin(4.1*stoneAt.y+1.24*stoneAt.x+.94*stoneAt.z+1.61*saTime+3.*veil);
  diffuseColor.rgb+=vec3(.034,.079,.089)*saWet*smoothstep(.49,1.,saBounce)*saMineral;
  // Scattered light from the cascade catches the recessed stone.
  float saGlow=saDrip*(1.-saPlant)*(.5+.5*saMineral);
  diffuseColor.rgb+=vec3(.015,.092,.102)*saGlow*(.77+.23*saBounce);
  roughnessFactor=mix(roughnessFactor,.39,saWet);
`;function v(e,r,c,u,p=!1){let v=c.getObjectByName(`Fused Shelves / groves and fallen masonry`),y=g(u),b=d({map:`small`,x:0,z:0},e,r,v instanceof a?v:new a,y?.field);if(!b)return;let x=[],S={value:0},C=[];for(let e of v?.children.slice()??[])if(e instanceof s&&!Array.isArray(e.material)&&(/\/ (oak|cypress)$/.test(e.name)&&x.push(m(e,new o(.69,4.2,.106),S)),/\/ (sorrel|bloom)$/.test(e.name)&&x.push(m(e,new o(.05,.81,.051),S)),p&&e.visible&&e.geometry.index)){let t=h(e);C.push(t),x.push(t.dispose)}let w=u.getObjectByName(`Fused Shelves / limestone arcade and spring`);if(y&&w instanceof t&&w.material instanceof i){let{texture:e,origin:t,span:r}=b.spray,i=new n().makeScale(1/r.x,1/r.y,1/r.z).multiply(new n().makeTranslation(-t.x,-t.y,-t.z)).multiply(y.facade);x.push(f(w.material,`damp-2`,t=>{Object.assign(t.uniforms,{saTime:S,saLocal:{value:i},saSpray:{value:e}}),t.fragmentShader=`uniform highp sampler3D saSpray;uniform mat4 saLocal;uniform float saTime;
`+t.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+_)}))}let T;return u.traverse(e=>{if(!(e instanceof t)||!(e.material instanceof l))return;let n=e.material;T??=n.uniforms.clock;let r=n.defines;n.defines={...r,COASTAL_SHELVES:1},n.needsUpdate=!0,x.push(()=>{n.defines=r,n.needsUpdate=!0})}),{update(e){for(let e of C)e.sync();S.value=e,T&&(T.value=e),b.update(e,y?.field)},dispose(){for(let e of x.splice(0))e();b.dispose()}}}export{v as t};