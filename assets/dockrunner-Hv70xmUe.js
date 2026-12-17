import{At as e,Cr as t,Dr as n,Et as r,H as i,Ir as a,J as o,L as s,Lr as c,Lt as l,Ot as u,Rr as d,T as f,Ur as p,_ as m,at as h,c as ee,et as g,ft as te,kt as _,l as ne,m as re,nt as ie,rr as ae,s as v,tt as y,u as oe,ur as se}from"./three.core-CEy7EBSR.js";import{i as b,r as x}from"./three.module-BFX8vMDv.js";import{t as ce}from"./RoundedBoxGeometry-woj28LFr.js";import{n as S}from"./headquarters-CTFghMrd.js";import{n as le}from"./BufferGeometryUtils-fteRzKw8.js";b.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new a},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},x.line={uniforms:n.merge([b.common,b.fog,b.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ue=class extends ae{constructor(e){super({type:`LineMaterial`,uniforms:n.clone(x.line.uniforms),vertexShader:x.line.vertexShader,fragmentShader:x.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},de=new v,C=new c,fe=class extends g{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new i([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new i([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new y(t,6,1);return this.setAttribute(`instanceStart`,new h(n,3,0)),this.setAttribute(`instanceEnd`,new h(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new y(t,6,1);return this.setAttribute(`instanceColorStart`,new h(n,3,0)),this.setAttribute(`instanceColorEnd`,new h(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new p(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new v);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),de.setFromBufferAttribute(t),this.boundingBox.union(de))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new se),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)C.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(C)),C.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(C));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}},w=new d,pe=new c,me=new c,T=new d,E=new d,D=new d,O=new c,k=new u,A=new te,he=new c,j=new v,M=new se,N=new d,P,F;function ge(e,t,n){return N.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),N.multiplyScalar(1/N.w),N.x=F/n.width,N.y=F/n.height,N.applyMatrix4(e.projectionMatrixInverse),N.multiplyScalar(1/N.w),Math.abs(Math.max(N.x,N.y))}function _e(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){A.start.fromBufferAttribute(i,r),A.end.fromBufferAttribute(a,r),A.applyMatrix4(n);let o=new c,s=new c;P.distanceSqToSegment(A.start,A.end,s,o),s.distanceTo(o)<F*.5&&t.push({point:s,pointOnLine:o,distance:P.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function ve(e,t,n){let i=t.projectionMatrix,a=e.material.resolution,o=e.matrixWorld,s=e.geometry,l=s.attributes.instanceStart,u=s.attributes.instanceEnd,d=Math.min(s.instanceCount,l.count),f=-t.near;P.at(1,D),D.w=1,D.applyMatrix4(t.matrixWorldInverse),D.applyMatrix4(i),D.multiplyScalar(1/D.w),D.x*=a.x/2,D.y*=a.y/2,D.z=0,O.copy(D),k.multiplyMatrices(t.matrixWorldInverse,o);for(let t=0,s=d;t<s;t++){if(T.fromBufferAttribute(l,t),E.fromBufferAttribute(u,t),T.w=1,E.w=1,T.applyMatrix4(k),E.applyMatrix4(k),T.z>f&&E.z>f)continue;if(T.z>f){let e=T.z-E.z,t=(T.z-f)/e;T.lerp(E,t)}else if(E.z>f){let e=E.z-T.z,t=(E.z-f)/e;E.lerp(T,t)}T.applyMatrix4(i),E.applyMatrix4(i),T.multiplyScalar(1/T.w),E.multiplyScalar(1/E.w),T.x*=a.x/2,T.y*=a.y/2,E.x*=a.x/2,E.y*=a.y/2,A.start.copy(T),A.start.z=0,A.end.copy(E),A.end.z=0;let s=A.closestPointToPointParameter(O,!0);A.at(s,he);let d=r.lerp(T.z,E.z,s),p=d>=-1&&d<=1,m=O.distanceTo(he)<F*.5;if(p&&m){A.start.fromBufferAttribute(l,t),A.end.fromBufferAttribute(u,t),A.start.applyMatrix4(o),A.end.applyMatrix4(o);let r=new c,i=new c;P.distanceSqToSegment(A.start,A.end,i,r),n.push({point:i,pointOnLine:r,distance:P.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var ye=class extends _{constructor(e=new fe,t=new ue({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)pe.fromBufferAttribute(t,e),me.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+pe.distanceTo(me);let i=new y(r,2,1);return e.setAttribute(`instanceDistanceStart`,new h(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new h(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;P=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;F=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),M.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?F*.5:ge(r,Math.max(r.near,M.distanceToPoint(P.origin)),s.resolution),M.radius+=c,P.intersectsSphere(M)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),j.copy(o.boundingBox).applyMatrix4(a);let l;l=n?F*.5:ge(r,Math.max(r.near,j.distanceToPoint(P.origin)),s.resolution),j.expandByScalar(l),P.intersectsBox(j)!==!1&&(n?_e(this,t):ve(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(w),this.material.uniforms.resolution.value.set(w.z,w.w))}},I=(e,t=.43,n=.17)=>new l({color:e,roughness:t,metalness:n}),L=I(`#fff4df`),R=I(`#c9c4b8`),z=I(`#dc443a`),B=I(`#922d2a`),V=I(`#ff9c33`),H=I(`#ffc269`),U=I(`#374857`,.47,.26),W=I(`#23364e`,.38,.22),G=I(`#2469be`,.29,.34),be=I(`#4caffb`,.34,.2);G.emissive.setHex(469856);var K=new l({color:`#ffbb42`,emissive:`#ff8d0e`,emissiveIntensity:1.04}),q=new l({color:`#76f5d2`,emissive:`#43d7a4`,emissiveIntensity:.75}),xe=new m(`#ffb344`),Se=.54,J=1.08,Y=-.8,Ce=new l({vertexColors:!0,roughness:.43,metalness:.17}),we=.33,Te=1.04,Ee=`Dockrunner jet `;function De(e){let t=r.smootherstep(e,2.52,3.57),n=r.smootherstep(e,3.42,4.35),i=r.smootherstep(e,3.55,4.32);return{arm:1.067*t,travel:we+Te*n,height:.64+.57*i,pitch:-.14*i}}function X(e,t,n,i=0){let a=r.smootherstep(n,3.68,4.42);e.position.y=1.06-.45*r.smootherstep(n,3.55,4.32),e.rotation.x=-.44*(1-a)-.2*i,e.rotation.z=(t===0?-1:1)*(.18*(1-a)+.035*a)-.13*i}var Oe=2.49,ke=.2,Z=[-1,1].flatMap(e=>[-1,1].map(t=>{let n=e*Math.SQRT1_2,r=t*Math.SQRT1_2,i=e*Oe,a=t*Oe;return{x:i,z:a,dx:n,dz:r,tip:{x:(i+n*ke)*S,y:Se*S,z:(a+r*ke)*S}}}));function Ae(e,t){let n=1/0,r=Z[0].tip;for(let{tip:i}of Z){let a=(e-i.x)**2+(t-i.z)**2;a<n&&(n=a,r=i)}return r}function Q(e){let t=new Map;function n(e,n,r=0,i=0,a=0,o=0,c=0,d=0){let f=e.index?e.toNonIndexed():e;if(f!==e&&e.dispose(),(o||c||d)&&f.applyMatrix4(new u().makeRotationFromEuler(new s(o,c,d))),f.translate(r,i,a),n instanceof l&&n!==G&&n!==K&&n!==q){let e=new Float32Array(f.attributes.position.count*3);for(let t=0;t<e.length;t+=3)n.color.toArray(e,t);f.setAttribute(`color`,new ne(e,3)),n=Ce}let p=t.get(n);p?p.push(f):t.set(n,[f])}return{box:(e,t,r,i,a=0,o=0,s=0,c=0,l=0,u=0)=>n(new ce(e,t,r,1,Math.min(.15,.23*Math.min(e,t,r))),i,a,o,s,c,l,u),cylinder:(e,t,r,i,a=0,o=0,s=0,c=0,l=0,u=0)=>n(new f(e,t,r,16),i,a,o,s,c,l,u),add:n,finish:()=>{for(let[n,r]of t){let t=r.length===1?r[0]:le(r);if(r.length>1)for(let e of r)e.dispose();let i=new _(t,n);i.castShadow=i.receiveShadow=!0,e.add(i)}}}}function $(e){let t=e.map(({z:e,w:t,bottom:n,top:r})=>{let i=r-n;return[[-.63*t,n,e],[.63*t,n,e],[t,n+.32*i,e],[.95*t,r-.24*i,e],[.62*t,r,e],[-.62*t,r,e],[-.95*t,r-.24*i,e],[-t,n+.32*i,e]]}),n=[],r=[];function a(e,t,i){n.push(...e,...t,...i),r.push(e[0],e[2],t[0],t[2],i[0],i[2])}for(let e=0;e<t.length-1;e++)for(let n=0;n<8;n++){let r=t[e],i=t[e+1],o=(n+1)%8;a(r[n],r[o],i[n]),a(r[o],i[o],i[n])}let o=t[0],s=t.at(-1);for(let e=1;e<7;e++)a(o[0],o[e+1],o[e]),a(s[0],s[e],s[e+1]);let c=new oe;return c.setAttribute(`position`,new i(n,3)),c.setAttribute(`uv`,new i(r,2)),c.computeVertexNormals(),c}function je(n,r){n.scale.setScalar(S),r.name=`Dockrunner command ship`;let i=Q(n);i.box(5.18,.37,5.18,U,0,.185),i.box(5.04,.34,4.96,z,0,.43),i.box(3.43,.22,4.63,R,0,.64,.04),i.box(2.46,.08,4.62,W,0,.773,.07),i.box(.66,.34,1.26,U,0,.973,.89),i.box(.43,.11,.08,H,0,1.012,1.51);for(let e of[-.9,.9])i.box(.34,.18,4.22,U,e,.8,.24),i.box(.135,.035,3.95,H,e,.91,.24),i.box(.06,.018,2.86,K,e,.933,.3);for(let e of[-1,1]){let t=e*2.08;i.box(.81,.4,3.36,B,t,.66,.65),i.box(.66,.24,2.77,U,t,.88,.57),i.box(.75,.37,.45,L,t,.84,2.09),i.box(.54,.17,.13,K,t,1.05,2.22),i.box(.72,1.81,1.16,R,t,1.5,-1.74),i.box(.79,.85,1.25,U,t,1.87,-1.74),i.box(.71,.81,1.03,L,t,2.57,-1.82,-.12),i.box(.46,.19,.59,U,t,3,-1.81);for(let t of[-1.57,-1.91])i.box(.08,.47,.14,K,e*2.48,1.9,t);i.cylinder(.48,.48,.73,U,t,J,Y,0,0,Math.PI/2),i.cylinder(.35,.35,.13,H,e*2.46,J,Y,0,0,Math.PI/2),i.cylinder(.22,.22,.11,W,e*2.52,J,Y,0,0,Math.PI/2)}let a=-1.87;i.box(2.42,1.23,1.31,W,0,1.33,a),i.box(2.16,.83,.14,R,0,1.38,-1.19);for(let e of[1.18,1.42,1.66])i.box(1.33,.115,.16,U,0,e,-1.16);i.cylinder(.91,.97,.45,U,0,2.12,a),i.cylinder(.84,.93,.12,H,0,2.39,a),i.cylinder(.88,.9,.16,U,0,3.53,a),i.cylinder(.66,.74,.19,R,0,3.7,a),i.box(.93,.38,.55,U,0,3.8,a),i.box(.58,.14,.59,K,0,3.83,a),i.box(.5,.07,.29,H,0,4.01,a);for(let e of[-1,1]){let n=new re([[.4,3.82],[.96,3.82],[1.29,3.6],[1.35,3.26],[1.35,1.62]].map(([t,n])=>new c(t*e,n,a)));i.add(new t(n,16,.146,10,!1),H),i.box(.41,.7,.58,U,e*1.35,1.85,a);for(let t of[2.28,3.04])i.cylinder(.196,.196,.16,R,e*1.35,t,a);i.cylinder(.18,.18,.13,L,e*.59,3.82,a,0,0,Math.PI/2),i.box(.095,1.11,.15,H,e*.72,2.94,-1.53)}for(let e of Z){let t=Math.atan2(e.dx,e.dz),n=(n,r,a,o,s,l,u,d=0)=>{let f=new c(s,l,u).applyAxisAngle(new c(0,1,0),t);i.box(n,r,a,o,e.x+f.x,Se+f.y,e.z+f.z,0,t,d)};n(.72,.61,.41,L,0,0,-.106),n(.59,.43,.12,U,0,0,.112),n(.42,.33,.06,W,0,0,.174),n(.24,.041,.19,q,0,.287,-.045),n(.21,.065,.027,q,0,0,.192)}i.box(.94,.09,.26,U,0,.62,2.38),i.finish();let s=new _(new f(.8,.8,1.04,24),K);s.position.set(0,2.95,a),s.receiveShadow=!0,n.add(s);let l=[-1,1].map(e=>{let t=new o;t.name=`Dockrunner cradle arm`,t.position.set(e*2.08,J,Y),n.add(t);let r=Q(t);r.box(.72,2.17,.73,B,0,.86,.48,.49),r.box(.77,1.7,.69,z,0,1.11,.6,.49),r.box(.81,.68,.78,z,0,1.78,.98,.46),r.cylinder(.27,.27,.87,U,0,1.78,.98,0,0,Math.PI/2),r.cylinder(.17,.17,.9,R,0,1.78,.98,0,0,Math.PI/2),r.finish();let i=new o;i.name=`Dockrunner sliding sleeve`,n.add(i);let a=Q(i);a.box(.62,.42,1,B,0,-.054,.5),a.box(.71,.46,.88,z,0,.072,.44),a.box(.19,.035,.23,B,0,.306,.23),a.box(.105,.04,.16,U,0,.315,.23);for(let e of[.61,.71])a.box(.51,.04,.049,L,0,.31,e);return a.finish(),{arm:t,sleeve:i}}),d=Q(r);d.add($([{z:-1.3,w:.95,bottom:.83,top:1.91},{z:-1.18,w:1.32,bottom:.65,top:2.17},{z:-.44,w:1.44,bottom:.65,top:2.32},{z:.33,w:1.43,bottom:.67,top:2.18},{z:1.05,w:1.23,bottom:.7,top:1.67},{z:1.75,w:.97,bottom:.81,top:1.35},{z:1.9,w:.66,bottom:.91,top:1.25}]),L),d.add($([{z:-.36,w:1.12,bottom:1.96,top:2.315},{z:.4,w:1.13,bottom:1.83,top:2.232},{z:1.025,w:.95,bottom:1.565,top:1.84},{z:1.155,w:.825,bottom:1.49,top:1.64}]),G),d.box(.105,.026,.68,be,-.42,2.11,.58,.575),d.add($([{z:-1.28,w:.85,bottom:1.75,top:2.005},{z:-.89,w:1.026,bottom:1.97,top:2.371},{z:-.33,w:.95,bottom:2.04,top:2.414},{z:.29,w:.81,bottom:1.97,top:2.286}]),V);for(let e of[-1,1]){let t=e*1.16;d.box(.31,.28,1.95,V,t,1.2,.03,.105,e*.155),d.box(.24,.56,.87,V,e*1.38,1.34,-.67,0,e*.09),d.box(.05,.2,.55,W,e*1.515,1.37,-.67,0,e*.09),d.box(.77,.54,.49,W,e*.392,1.1,1.79,.035,-e*.11),d.box(.29,.4,.87,V,e*1.22,1.27,.64,.22,-e*.22),d.box(.46,.046,.16,L,e*.34,2.387,-.22,.1)}d.box(.73,.18,1.02,U,0,.59,.53),d.box(1.37,.44,.28,W,0,1.09,1.82),d.finish();let p=[-1,1].map((e,t)=>{let n=new o;n.name=Ee+t,n.position.set(e*.78,.61,-.3),r.add(n);let i=Q(n);return i.cylinder(.38,.47,.22,U,0,-.015),i.cylinder(.45,.43,.35,R,0,-.23),i.cylinder(.465,.48,.12,V,0,-.43),i.cylinder(.337,.335,.043,K,0,-.509),i.cylinder(.215,.215,.047,W,0,-.524),i.finish(),n}),h=e=>{let t=De(e);r.position.set(0,t.height,t.travel),r.rotation.x=t.pitch;for(let{arm:e,sleeve:n}of l){e.rotation.x=t.arm;let r=Math.cos(t.arm),i=Math.sin(t.arm);n.position.set(e.position.x,J+1.78*r-.98*i,Y+1.78*i+.98*r);let a=n.position.y-1.1,o=2.1-n.position.z;n.rotation.x=Math.atan2(a,o),n.scale.z=Math.hypot(a,o)}p.forEach((t,n)=>X(t,n,e))},g=new ie(new ee(.23,.042,.17),new e({color:0xffffff}),3);g.name=`Dockrunner dispatch gauge`;let te=new u,ne=new m(`#aaffde`),ae=new m(`#274655`);for(let e=0;e<3;e++)g.setMatrixAt(e,te.makeTranslation((e-1)*.28,.683,2.38));g.visible=!1,n.add(g);let v=-1;function y(e,t){if(g.visible=!!e,!e)return;let n=t?3:Math.min(3,Math.floor(e.progress*3+1e-6));if(n!==v){v=n;for(let e=0;e<3;e++)g.setColorAt(e,e<n?ne:ae);g.instanceColor.needsUpdate=!0}}return h(0),{lamp:s,pose:h,setLaunch:y}}export{De as a,fe as c,Ae as i,ue as l,je as n,X as o,xe as r,ye as s,Ee as t};