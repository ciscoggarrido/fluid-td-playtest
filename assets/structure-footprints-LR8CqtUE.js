//# allFunctionsCalledOnLoad
import{Dt as e,U as t,ir as n,jr as r,sn as i,ta as a}from"./three.core-DYovrwfO.js";import{_ as o,c as s,o as c,t as l}from"./mortar-footprint-DkZZseg7.js";import{a as u,r as d}from"./rect-pads-B6VI21xF.js";import{i as f}from"./headquarters-Cg0uv2EZ.js";import"./surface-vw92-PEJ.js";import{n as p}from"./room-CmCkUEw_.js";import"./world-tvgFXndl.js";var m=new Set;function h(e,t){if(e===`hq`)return{x:f,z:f};if(d(e))return u(e,t);if(e===`heliport`)return o(t);if(c(e))return s(t);let n=l(e)?2:1;return{x:n,z:n}}var g=[new Map,new Map];function _(e,t=0){let n=g[t%2],r=n.get(e);return r||(r=h(e,t),n.set(e,r)),r}function v(e){let t=_(e);return e===`hq`?1.26:.7+.06*(Math.max(t.x,t.z)-1)}var y=8,b=class{lost=new Map;lastId=0;matrix=new n;fade=new t;mesh;ownHqRuin;constructor(t,n=!1){this.ownHqRuin=n;let o=new a({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 edge;
        varying float alpha;
        void main(){
          edge=position.xz;
          alpha=instanceColor.r;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 edge;
        varying float alpha;
        void main(){
          vec2 d=(1.-abs(edge))/max(fwidth(edge),vec2(.0001));
          float dist=min(d.x,d.y);
          float rim=1.-smoothstep(.8,2.,abs(dist-2.));
          vec3 ink=mix(vec3(.01,.04,.08),vec3(.86,.84,.72),smoothstep(2.,3.,dist));
          gl_FragColor=vec4(ink,alpha*(.36*rim+.09));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),s=this.mesh=new i(new r(2,2).rotateX(-Math.PI/2),o,32);s.setColorAt(0,this.fade.setScalar(0)),s.instanceMatrix.setUsage(e),s.instanceColor.setUsage(e),s.count=0,s.visible=s.frustumCulled=!1,s.raycast=()=>{},s.name=`Lost foundations`,s.renderOrder=2,t.add(s)}set(e,t,n,r=!1){r&&(this.lost.clear(),this.lastId=0);for(let n of t??[]){if(n.id<=this.lastId||(this.lastId=n.id,n.kind===`pipe`||this.ownHqRuin&&n.kind===`hq`))continue;let{x:t,y:r,z:i}=n,a=_(n.kind,n.rotation);this.lost.set(n.id,{x:t,y:r,z:i,halfX:a.x,halfZ:a.z,start:e-n.age+v(n.kind)})}let i=this.mesh;i.count=0;for(let[t,r]of this.lost){let a=e-r.start;a>=y||m.has(t)||n.some(e=>{if(e.health<=0||e.motion)return!1;let t=_(e.kind,e.rotation);return Math.abs(e.x-r.x)<r.halfX+t.x&&Math.abs(e.z-r.z)<r.halfZ+t.z})?this.lost.delete(t):a<0||(this.matrix.makeScale(r.halfX,1,r.halfZ).setPosition(r.x,r.y+.085,r.z),p(i),i.setMatrixAt(i.count,this.matrix),i.setColorAt(i.count++,this.fade.setScalar(Math.min(1,y-a))))}if(i.visible=i.count>0,i.visible)for(let e of[i.instanceMatrix,i.instanceColor])e.clearUpdateRanges(),e.addUpdateRange(0,i.count*e.itemSize),e.needsUpdate=!0}};export{m as i,v as n,_ as r,b as t};