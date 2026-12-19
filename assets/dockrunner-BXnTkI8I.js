import{A as e,Ba as t,E as n,Lt as r,O as i,U as a,an as o,ar as s,ct as c,fa as l,io as u,ir as d,j as f,jn as ee,jt as p,mo as m,mr as h,no as te,on as g,or as ne,pn as _,qa as v,qt as y,ro as b,sn as re,ta as ie,tr as x,z as ae}from"./three.core-DYovrwfO.js";import{i as S,r as C}from"./three.module-CVRIroUv.js";import{t as oe}from"./RoundedBoxGeometry-BB4F_xyc.js";import{n as w}from"./headquarters-CTFghMrd.js";import{n as se}from"./BufferGeometryUtils-BX4otj2p.js";S.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new te},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},C.line={uniforms:v.merge([S.common,S.fog,S.line]),vertexShader:`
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
		`};var ce=class extends ie{constructor(e){super({type:`LineMaterial`,uniforms:v.clone(C.line.uniforms),vertexShader:C.line.vertexShader,fragmentShader:C.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},le=new n,T=new b,ue=class extends o{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new r([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new r([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new g(t,6,1);return this.setAttribute(`instanceStart`,new _(n,3,0)),this.setAttribute(`instanceEnd`,new _(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new g(t,6,1);return this.setAttribute(`instanceColorStart`,new _(n,3,0)),this.setAttribute(`instanceColorEnd`,new _(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new m(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new n);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),le.setFromBufferAttribute(t),this.boundingBox.union(le))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new l),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)T.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(T)),T.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(T));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}},E=new u,de=new b,fe=new b,D=new u,O=new u,k=new u,A=new b,j=new d,M=new ee,pe=new b,N=new n,P=new l,F=new u,I,L;function me(e,t,n){return F.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),F.multiplyScalar(1/F.w),F.x=L/n.width,F.y=L/n.height,F.applyMatrix4(e.projectionMatrixInverse),F.multiplyScalar(1/F.w),Math.abs(Math.max(F.x,F.y))}function he(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){M.start.fromBufferAttribute(i,r),M.end.fromBufferAttribute(a,r),M.applyMatrix4(n);let o=new b,s=new b;I.distanceSqToSegment(M.start,M.end,s,o),s.distanceTo(o)<L*.5&&t.push({point:s,pointOnLine:o,distance:I.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function ge(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;I.at(1,k),k.w=1,k.applyMatrix4(t.matrixWorldInverse),k.applyMatrix4(r),k.multiplyScalar(1/k.w),k.x*=i.x/2,k.y*=i.y/2,k.z=0,A.copy(k),j.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(D.fromBufferAttribute(s,t),O.fromBufferAttribute(c,t),D.w=1,O.w=1,D.applyMatrix4(j),O.applyMatrix4(j),D.z>u&&O.z>u)continue;if(D.z>u){let e=D.z-O.z,t=(D.z-u)/e;D.lerp(O,t)}else if(O.z>u){let e=O.z-D.z,t=(O.z-u)/e;O.lerp(D,t)}D.applyMatrix4(r),O.applyMatrix4(r),D.multiplyScalar(1/D.w),O.multiplyScalar(1/O.w),D.x*=i.x/2,D.y*=i.y/2,O.x*=i.x/2,O.y*=i.y/2,M.start.copy(D),M.start.z=0,M.end.copy(O),M.end.z=0;let o=M.closestPointToPointParameter(A,!0);M.at(o,pe);let l=x.lerp(D.z,O.z,o),d=l>=-1&&l<=1,f=A.distanceTo(pe)<L*.5;if(d&&f){M.start.fromBufferAttribute(s,t),M.end.fromBufferAttribute(c,t),M.start.applyMatrix4(a),M.end.applyMatrix4(a);let r=new b,i=new b;I.distanceSqToSegment(M.start,M.end,i,r),n.push({point:i,pointOnLine:r,distance:I.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var _e=class extends s{constructor(e=new ue,t=new ce({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)de.fromBufferAttribute(t,e),fe.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+de.distanceTo(fe);let i=new g(r,2,1);return e.setAttribute(`instanceDistanceStart`,new _(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new _(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;I=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;L=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),P.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?L*.5:me(r,Math.max(r.near,P.distanceToPoint(I.origin)),s.resolution),P.radius+=c,I.intersectsSphere(P)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),N.copy(o.boundingBox).applyMatrix4(a);let l;l=n?L*.5:me(r,Math.max(r.near,N.distanceToPoint(I.origin)),s.resolution),N.expandByScalar(l),I.intersectsBox(N)!==!1&&(n?he(this,t):ge(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(E),this.material.uniforms.resolution.value.set(E.z,E.w))}},R=(e,t=.43,n=.17)=>new h({color:e,roughness:t,metalness:n}),z=R(`#fff4df`),B=R(`#c9c4b8`),V=R(`#dc443a`),H=R(`#922d2a`),U=R(`#ff9c33`),W=R(`#ffc269`),G=R(`#374857`,.47,.26),K=R(`#23364e`,.38,.22),q=R(`#2469be`,.29,.34),ve=R(`#4caffb`,.34,.2);q.emissive.setHex(469856);var J=new h({color:`#ffbb42`,emissive:`#ff8d0e`,emissiveIntensity:1.04}),Y=new h({color:`#76f5d2`,emissive:`#43d7a4`,emissiveIntensity:.75}),ye=new a(`#ffb344`),be=.54,X=1.08,Z=-.8,xe=new h({vertexColors:!0,roughness:.43,metalness:.17}),Se=.33,Ce=1.04,we=`Dockrunner jet `;function Te(e){let t=x.smootherstep(e,2.52,3.57),n=x.smootherstep(e,3.42,4.35),r=x.smootherstep(e,3.55,4.32);return{arm:1.067*t,travel:Se+Ce*n,height:.64+.57*r,pitch:-.14*r}}function Ee(e,t,n,r=0){let i=x.smootherstep(n,3.68,4.42);e.position.y=1.06-.45*x.smootherstep(n,3.55,4.32),e.rotation.x=-.44*(1-i)-.2*r,e.rotation.z=(t===0?-1:1)*(.18*(1-i)+.035*i)-.13*r}var De=2.49,Oe=.2,Q=[-1,1].flatMap(e=>[-1,1].map(t=>{let n=e*Math.SQRT1_2,r=t*Math.SQRT1_2,i=e*De,a=t*De;return{x:i,z:a,dx:n,dz:r,tip:{x:(i+n*Oe)*w,y:be*w,z:(a+r*Oe)*w}}}));function ke(e,t){let n=1/0,r=Q[0].tip;for(let{tip:i}of Q){let a=(e-i.x)**2+(t-i.z)**2;a<n&&(n=a,r=i)}return r}function $(t){let n=new Map;function r(t,r,i=0,a=0,o=0,s=0,c=0,l=0){let u=t.index?t.toNonIndexed():t;if(u!==t&&t.dispose(),(s||c||l)&&u.applyMatrix4(new d().makeRotationFromEuler(new p(s,c,l))),u.translate(i,a,o),r instanceof h&&r!==q&&r!==J&&r!==Y){let t=new Float32Array(u.attributes.position.count*3);for(let e=0;e<t.length;e+=3)r.color.toArray(t,e);u.setAttribute(`color`,new e(t,3)),r=xe}let f=n.get(r);f?f.push(u):n.set(r,[u])}return{box:(e,t,n,i,a=0,o=0,s=0,c=0,l=0,u=0)=>r(new oe(e,t,n,1,Math.min(.15,.23*Math.min(e,t,n))),i,a,o,s,c,l,u),cylinder:(e,t,n,i,a=0,o=0,s=0,l=0,u=0,d=0)=>r(new c(e,t,n,16),i,a,o,s,l,u,d),add:r,finish:()=>{for(let[e,r]of n){let n=r.length===1?r[0]:se(r);if(r.length>1)for(let e of r)e.dispose();let i=new s(n,e);i.castShadow=i.receiveShadow=!0,t.add(i)}}}}function Ae(e){let t=e.map(({z:e,w:t,bottom:n,top:r})=>{let i=r-n;return[[-.63*t,n,e],[.63*t,n,e],[t,n+.32*i,e],[.95*t,r-.24*i,e],[.62*t,r,e],[-.62*t,r,e],[-.95*t,r-.24*i,e],[-t,n+.32*i,e]]}),n=[],i=[];function a(e,t,r){n.push(...e,...t,...r),i.push(e[0],e[2],t[0],t[2],r[0],r[2])}for(let e=0;e<t.length-1;e++)for(let n=0;n<8;n++){let r=t[e],i=t[e+1],o=(n+1)%8;a(r[n],r[o],i[n]),a(r[o],i[o],i[n])}let o=t[0],s=t.at(-1);for(let e=1;e<7;e++)a(o[0],o[e+1],o[e]),a(s[0],s[e],s[e+1]);let c=new f;return c.setAttribute(`position`,new r(n,3)),c.setAttribute(`uv`,new r(i,2)),c.computeVertexNormals(),c}function je(e,n){e.scale.setScalar(w),n.name=`Dockrunner command ship`;let r=$(e);r.box(5.18,.37,5.18,G,0,.185),r.box(5.04,.34,4.96,V,0,.43),r.box(3.43,.22,4.63,B,0,.64,.04),r.box(2.46,.08,4.62,K,0,.773,.07),r.box(.66,.34,1.26,G,0,.973,.89),r.box(.43,.11,.08,W,0,1.012,1.51);for(let e of[-.9,.9])r.box(.34,.18,4.22,G,e,.8,.24),r.box(.135,.035,3.95,W,e,.91,.24),r.box(.06,.018,2.86,J,e,.933,.3);for(let e of[-1,1]){let t=e*2.08;r.box(.81,.4,3.36,H,t,.66,.65),r.box(.66,.24,2.77,G,t,.88,.57),r.box(.75,.37,.45,z,t,.84,2.09),r.box(.54,.17,.13,J,t,1.05,2.22),r.box(.72,1.81,1.16,B,t,1.5,-1.74),r.box(.79,.85,1.25,G,t,1.87,-1.74),r.box(.71,.81,1.03,z,t,2.57,-1.82,-.12),r.box(.46,.19,.59,G,t,3,-1.81);for(let t of[-1.57,-1.91])r.box(.08,.47,.14,J,e*2.48,1.9,t);r.cylinder(.48,.48,.73,G,t,X,Z,0,0,Math.PI/2),r.cylinder(.35,.35,.13,W,e*2.46,X,Z,0,0,Math.PI/2),r.cylinder(.22,.22,.11,K,e*2.52,X,Z,0,0,Math.PI/2)}let o=-1.87;r.box(2.42,1.23,1.31,K,0,1.33,o),r.box(2.16,.83,.14,B,0,1.38,-1.19);for(let e of[1.18,1.42,1.66])r.box(1.33,.115,.16,G,0,e,-1.16);r.cylinder(.91,.97,.45,G,0,2.12,o),r.cylinder(.84,.93,.12,W,0,2.39,o),r.cylinder(.88,.9,.16,G,0,3.53,o),r.cylinder(.66,.74,.19,B,0,3.7,o),r.box(.93,.38,.55,G,0,3.8,o),r.box(.58,.14,.59,J,0,3.83,o),r.box(.5,.07,.29,W,0,4.01,o);for(let e of[-1,1]){let n=new ae([[.4,3.82],[.96,3.82],[1.29,3.6],[1.35,3.26],[1.35,1.62]].map(([t,n])=>new b(t*e,n,o)));r.add(new t(n,16,.146,10,!1),W),r.box(.41,.7,.58,G,e*1.35,1.85,o);for(let t of[2.28,3.04])r.cylinder(.196,.196,.16,B,e*1.35,t,o);r.cylinder(.18,.18,.13,z,e*.59,3.82,o,0,0,Math.PI/2),r.box(.095,1.11,.15,W,e*.72,2.94,-1.53)}for(let e of Q){let t=Math.atan2(e.dx,e.dz),n=(n,i,a,o,s,c,l,u=0)=>{let d=new b(s,c,l).applyAxisAngle(new b(0,1,0),t);r.box(n,i,a,o,e.x+d.x,be+d.y,e.z+d.z,0,t,u)};n(.72,.61,.41,z,0,0,-.106),n(.59,.43,.12,G,0,0,.112),n(.42,.33,.06,K,0,0,.174),n(.24,.041,.19,Y,0,.287,-.045),n(.21,.065,.027,Y,0,0,.192)}r.box(.94,.09,.26,G,0,.62,2.38),r.finish();let l=new s(new c(.8,.8,1.04,24),J);l.position.set(0,2.95,o),l.receiveShadow=!0,e.add(l);let u=[-1,1].map(t=>{let n=new y;n.name=`Dockrunner cradle arm`,n.position.set(t*2.08,X,Z),e.add(n);let r=$(n);r.box(.72,2.17,.73,H,0,.86,.48,.49),r.box(.77,1.7,.69,V,0,1.11,.6,.49),r.box(.81,.68,.78,V,0,1.78,.98,.46),r.cylinder(.27,.27,.87,G,0,1.78,.98,0,0,Math.PI/2),r.cylinder(.17,.17,.9,B,0,1.78,.98,0,0,Math.PI/2),r.finish();let i=new y;i.name=`Dockrunner sliding sleeve`,e.add(i);let a=$(i);a.box(.62,.42,1,H,0,-.054,.5),a.box(.71,.46,.88,V,0,.072,.44),a.box(.19,.035,.23,H,0,.306,.23),a.box(.105,.04,.16,G,0,.315,.23);for(let e of[.61,.71])a.box(.51,.04,.049,z,0,.31,e);return a.finish(),{arm:n,sleeve:i}}),f=$(n);f.add(Ae([{z:-1.3,w:.95,bottom:.83,top:1.91},{z:-1.18,w:1.32,bottom:.65,top:2.17},{z:-.44,w:1.44,bottom:.65,top:2.32},{z:.33,w:1.43,bottom:.67,top:2.18},{z:1.05,w:1.23,bottom:.7,top:1.67},{z:1.75,w:.97,bottom:.81,top:1.35},{z:1.9,w:.66,bottom:.91,top:1.25}]),z),f.add(Ae([{z:-.36,w:1.12,bottom:1.96,top:2.315},{z:.4,w:1.13,bottom:1.83,top:2.232},{z:1.025,w:.95,bottom:1.565,top:1.84},{z:1.155,w:.825,bottom:1.49,top:1.64}]),q),f.box(.105,.026,.68,ve,-.42,2.11,.58,.575),f.add(Ae([{z:-1.28,w:.85,bottom:1.75,top:2.005},{z:-.89,w:1.026,bottom:1.97,top:2.371},{z:-.33,w:.95,bottom:2.04,top:2.414},{z:.29,w:.81,bottom:1.97,top:2.286}]),U);for(let e of[-1,1]){let t=e*1.16;f.box(.31,.28,1.95,U,t,1.2,.03,.105,e*.155),f.box(.24,.56,.87,U,e*1.38,1.34,-.67,0,e*.09),f.box(.05,.2,.55,K,e*1.515,1.37,-.67,0,e*.09),f.box(.77,.54,.49,K,e*.392,1.1,1.79,.035,-e*.11),f.box(.29,.4,.87,U,e*1.22,1.27,.64,.22,-e*.22),f.box(.46,.046,.16,z,e*.34,2.387,-.22,.1)}f.box(.73,.18,1.02,G,0,.59,.53),f.box(1.37,.44,.28,K,0,1.09,1.82),f.finish();let ee=[-1,1].map((e,t)=>{let r=new y;r.name=we+t,r.position.set(e*.78,.61,-.3),n.add(r);let i=$(r);return i.cylinder(.38,.47,.22,G,0,-.015),i.cylinder(.45,.43,.35,B,0,-.23),i.cylinder(.465,.48,.12,U,0,-.43),i.cylinder(.337,.335,.043,J,0,-.509),i.cylinder(.215,.215,.047,K,0,-.524),i.finish(),r}),p=e=>{let t=Te(e);n.position.set(0,t.height,t.travel),n.rotation.x=t.pitch;for(let{arm:e,sleeve:n}of u){e.rotation.x=t.arm;let r=Math.cos(t.arm),i=Math.sin(t.arm);n.position.set(e.position.x,X+1.78*r-.98*i,Z+1.78*i+.98*r);let a=n.position.y-1.1,o=2.1-n.position.z;n.rotation.x=Math.atan2(a,o),n.scale.z=Math.hypot(a,o)}ee.forEach((t,n)=>Ee(t,n,e))},m=new re(new i(.23,.042,.17),new ne({color:0xffffff}),3);m.name=`Dockrunner dispatch gauge`;let h=new d,te=new a(`#aaffde`),g=new a(`#274655`);for(let e=0;e<3;e++)m.setMatrixAt(e,h.makeTranslation((e-1)*.28,.683,2.38));m.visible=!1,e.add(m);let _=-1;function v(e,t){if(m.visible=!!e,!e)return;let n=t?3:Math.min(3,Math.floor(e.progress*3+1e-6));if(n!==_){_=n;for(let e=0;e<3;e++)m.setColorAt(e,e<n?te:g);m.instanceColor.needsUpdate=!0}}return p(0),{lamp:l,pose:p,setLaunch:v}}export{Te as a,ue as c,ke as i,ce as l,je as n,Ee as o,ye as r,_e as s,we as t};