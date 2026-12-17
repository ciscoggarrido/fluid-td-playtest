import{J as e,Lr as t,Lt as n,Ot as r,a as i,cn as a,jt as o,kt as s,nt as c,rr as l,u}from"./three.core-CEy7EBSR.js";import{t as d}from"./coastal-air-B0YKXGhn.js";function f(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey,a=i.call(e)+`-shelves-`+t;return e.customProgramCacheKey=()=>a,e.onBeforeCompile=function(e,t){r.call(this,e,t),n.call(this,e,t)},e.needsUpdate=!0,()=>{e.dispose(),e.onBeforeCompile=r,e.customProgramCacheKey=i,e.needsUpdate=!0}}var p=`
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
`;function m(e,t,n){let r=new o({depthPacking:a}),i=e.customDepthMaterial,s=e=>{e.uniforms.saTime=n,e.uniforms.saFlex={value:t},e.vertexShader=`uniform float saTime;uniform vec3 saFlex;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+p)};e.customDepthMaterial=r;let c=f(e.material,`wind`,s),l=f(r,`wind`,s);return()=>{c(),l(),e.customDepthMaterial=i}}function h(e){let t=e.instanceMatrix.count,n=e.geometry.clone();n.computeBoundingSphere(),n.boundingSphere.radius+=.16;let a=new i(t,n.attributes.position.count,n.index.count,e.material),o=a.addGeometry(n);n.dispose();for(let e=0;e<t;e++)a.addInstance(o);a.name=e.name+` / culled`,a.sortObjects=!1,a.castShadow=e.castShadow,a.receiveShadow=e.receiveShadow,a.customDepthMaterial=e.customDepthMaterial,a.raycast=e.raycast,e.visible=!1,e.parent.add(a);let s=new r,c=-1;function l(){if(c!==e.instanceMatrix.version){c=e.instanceMatrix.version;for(let n=0;n<t;n++)a.setVisibleAt(n,n<e.count),n<e.count&&(e.getMatrixAt(n,s),a.setMatrixAt(n,s));a.computeBoundingSphere()}}return l(),{sync:l,dispose(){a.removeFromParent(),a.dispose(),e.visible=!0}}}function g(t){let n=t.getObjectByName(`Fused Shelves / falling silk`);if(!(n instanceof s)||!n.parent)return;n.parent.updateMatrix();let r=n.parent.matrix.clone(),i=new u,a=n.geometry.getAttribute(`position`).clone();i.setAttribute(`position`,a.applyMatrix4(r));let o=new e,c=new s(i,n.material);return c.name=`Watercourse and falls`,o.add(c),{field:o,facade:r}}var _=`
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
`;function v(i,a,o,u,p=!1){let v=o.getObjectByName(`Fused Shelves / groves and fallen masonry`),y=g(u),b=d({map:`small`,x:0,z:0},i,a,v instanceof e?v:new e,y?.field);if(!b)return;let x=[],S={value:0},C=[];for(let e of v?.children.slice()??[])if(e instanceof c&&!Array.isArray(e.material)&&(/\/ (oak|cypress)$/.test(e.name)&&x.push(m(e,new t(.69,4.2,.106),S)),/\/ (sorrel|bloom)$/.test(e.name)&&x.push(m(e,new t(.05,.81,.051),S)),p&&e.visible&&e.geometry.index)){let t=h(e);C.push(t),x.push(t.dispose)}let w=u.getObjectByName(`Fused Shelves / limestone arcade and spring`);if(y&&w instanceof s&&w.material instanceof n){let{texture:e,origin:t,span:n}=b.spray,i=new r().makeScale(1/n.x,1/n.y,1/n.z).multiply(new r().makeTranslation(-t.x,-t.y,-t.z)).multiply(y.facade);x.push(f(w.material,`damp-2`,t=>{Object.assign(t.uniforms,{saTime:S,saLocal:{value:i},saSpray:{value:e}}),t.fragmentShader=`uniform highp sampler3D saSpray;uniform mat4 saLocal;uniform float saTime;
`+t.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+_)}))}let T;return u.traverse(e=>{if(!(e instanceof s)||!(e.material instanceof l))return;let t=e.material;T??=t.uniforms.clock;let n=t.defines;t.defines={...n,COASTAL_SHELVES:1},t.needsUpdate=!0,x.push(()=>{t.defines=n,t.needsUpdate=!0})}),{update(e){for(let e of C)e.sync();S.value=e,T&&(T.value=e),b.update(e,y?.field)},dispose(){for(let e of x.splice(0))e();b.dispose()}}}export{v as t};