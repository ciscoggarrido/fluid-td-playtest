//# allFunctionsCalledOnLoad
import{i as e}from"./headquarters-BpxuWcW2.js";import{_ as t,a as n,c as r,t as i}from"./mortar-footprint-CBbFpLxm.js";import{Dt as a,U as o,ir as s,jr as c,sn as l,ta as u}from"./three.core-DYovrwfO.js";import{a as d,r as f}from"./rect-pads-CdvFgyZX.js";import"./surface-xKHZPBA4.js";import{n as p}from"./room-CmCkUEw_.js";import"./world-Bys_RkEW.js";var m=new Set;function h(a,o){if(a===`hq`)return{x:e,z:e};if(f(a))return d(a,o);if(a===`heliport`)return t(o);if(n(a))return r(o);let s=i(a)?2:1;return{x:s,z:s}}var g=[new Map,new Map];function _(e,t=0){let n=g[t%2],r=n.get(e);return r||(r=h(e,t),n.set(e,r)),r}function v(e){let t=_(e);return e===`hq`?1.26:.7+.06*(Math.max(t.x,t.z)-1)}var y=8,b=class{lost=new Map;lastId=0;matrix=new s;fade=new o;mesh;ownHqRuin;constructor(e,t=!1){this.ownHqRuin=t;let n=new u({transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}),r=this.mesh=new l(new c(2,2).rotateX(-Math.PI/2),n,32);r.setColorAt(0,this.fade.setScalar(0)),r.instanceMatrix.setUsage(a),r.instanceColor.setUsage(a),r.count=0,r.visible=r.frustumCulled=!1,r.raycast=()=>{},r.name=`Lost foundations`,r.renderOrder=2,e.add(r)}set(e,t,n,r=!1){r&&(this.lost.clear(),this.lastId=0);for(let n of t??[]){if(n.id<=this.lastId||(this.lastId=n.id,n.kind===`pipe`||this.ownHqRuin&&n.kind===`hq`))continue;let{x:t,y:r,z:i}=n,a=_(n.kind,n.rotation);this.lost.set(n.id,{x:t,y:r,z:i,halfX:a.x,halfZ:a.z,start:e-n.age+v(n.kind)})}let i=this.mesh;i.count=0;for(let[t,r]of this.lost){let a=e-r.start;a>=y||m.has(t)||n.some(e=>{if(e.health<=0||e.motion)return!1;let t=_(e.kind,e.rotation);return Math.abs(e.x-r.x)<r.halfX+t.x&&Math.abs(e.z-r.z)<r.halfZ+t.z})?this.lost.delete(t):a<0||(this.matrix.makeScale(r.halfX,1,r.halfZ).setPosition(r.x,r.y+.085,r.z),p(i),i.setMatrixAt(i.count,this.matrix),i.setColorAt(i.count++,this.fade.setScalar(Math.min(1,y-a))))}if(i.visible=i.count>0,i.visible)for(let e of[i.instanceMatrix,i.instanceColor])e.clearUpdateRanges(),e.addUpdateRange(0,i.count*e.itemSize),e.needsUpdate=!0}};export{m as i,v as n,_ as r,b as t};