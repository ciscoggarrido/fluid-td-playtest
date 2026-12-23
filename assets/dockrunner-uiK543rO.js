//# allFunctionsCalledOnLoad
import{i as e,r as t}from"./three.module-DywH7xFp.js";import{A as n,Ba as r,E as i,Lt as a,O as o,U as s,an as c,ar as l,ct as u,fa as d,io as f,ir as p,j as m,jn as h,jt as ee,mo as te,mr as g,no as _,on as v,or as ne,pn as y,qa as re,qt as b,ro as x,sn as ie,ta as ae,tr as S,z as oe}from"./three.core-DYovrwfO.js";import{t as se}from"./rounded-box-B1ZhUrcu.js";import{n as C}from"./headquarters-CTFghMrd.js";import{n as ce}from"./BufferGeometryUtils-BX4otj2p.js";e.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new _},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},t.line={uniforms:re.merge([e.common,e.fog,e.line]),vertexShader:`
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
		`};var le=class extends ae{constructor(e){super({type:`LineMaterial`,uniforms:re.clone(t.line.uniforms),vertexShader:t.line.vertexShader,fragmentShader:t.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},ue=new i,w=new x,de=class extends c{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new a([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new a([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new v(t,6,1);return this.setAttribute(`instanceStart`,new y(n,3,0)),this.setAttribute(`instanceEnd`,new y(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new v(t,6,1);return this.setAttribute(`instanceColorStart`,new y(n,3,0)),this.setAttribute(`instanceColorEnd`,new y(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new te(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new i);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ue.setFromBufferAttribute(t),this.boundingBox.union(ue))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new d),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)w.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(w)),w.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(w));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}},T=new f,fe=new x,pe=new x,E=new f,D=new f,O=new f,k=new x,A=new p,j=new h,me=new x,M=new i,N=new d,P=new f,F,I;function he(e,t,n){return P.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),P.multiplyScalar(1/P.w),P.x=I/n.width,P.y=I/n.height,P.applyMatrix4(e.projectionMatrixInverse),P.multiplyScalar(1/P.w),Math.abs(Math.max(P.x,P.y))}function ge(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){j.start.fromBufferAttribute(i,r),j.end.fromBufferAttribute(a,r),j.applyMatrix4(n);let o=new x,s=new x;F.distanceSqToSegment(j.start,j.end,s,o),s.distanceTo(o)<I*.5&&t.push({point:s,pointOnLine:o,distance:F.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function _e(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;F.at(1,O),O.w=1,O.applyMatrix4(t.matrixWorldInverse),O.applyMatrix4(r),O.multiplyScalar(1/O.w),O.x*=i.x/2,O.y*=i.y/2,O.z=0,k.copy(O),A.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(E.fromBufferAttribute(s,t),D.fromBufferAttribute(c,t),E.w=1,D.w=1,E.applyMatrix4(A),D.applyMatrix4(A),E.z>u&&D.z>u)continue;if(E.z>u){let e=E.z-D.z,t=(E.z-u)/e;E.lerp(D,t)}else if(D.z>u){let e=D.z-E.z,t=(D.z-u)/e;D.lerp(E,t)}E.applyMatrix4(r),D.applyMatrix4(r),E.multiplyScalar(1/E.w),D.multiplyScalar(1/D.w),E.x*=i.x/2,E.y*=i.y/2,D.x*=i.x/2,D.y*=i.y/2,j.start.copy(E),j.start.z=0,j.end.copy(D),j.end.z=0;let o=j.closestPointToPointParameter(k,!0);j.at(o,me);let l=S.lerp(E.z,D.z,o),d=l>=-1&&l<=1,f=k.distanceTo(me)<I*.5;if(d&&f){j.start.fromBufferAttribute(s,t),j.end.fromBufferAttribute(c,t),j.start.applyMatrix4(a),j.end.applyMatrix4(a);let r=new x,i=new x;F.distanceSqToSegment(j.start,j.end,i,r),n.push({point:i,pointOnLine:r,distance:F.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var ve=class extends l{constructor(e=new de,t=new le({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)fe.fromBufferAttribute(t,e),pe.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+fe.distanceTo(pe);let i=new v(r,2,1);return e.setAttribute(`instanceDistanceStart`,new y(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new y(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;F=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;I=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),N.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?I*.5:he(r,Math.max(r.near,N.distanceToPoint(F.origin)),s.resolution),N.radius+=c,F.intersectsSphere(N)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),M.copy(o.boundingBox).applyMatrix4(a);let l;l=n?I*.5:he(r,Math.max(r.near,M.distanceToPoint(F.origin)),s.resolution),M.expandByScalar(l),F.intersectsBox(M)!==!1&&(n?ge(this,t):_e(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(T),this.material.uniforms.resolution.value.set(T.z,T.w))}},L=(e,t=.43,n=.17)=>new g({color:e,roughness:t,metalness:n}),R=L(`#fff4df`),z=L(`#c9c4b8`),B=L(`#dc443a`),V=L(`#922d2a`),H=L(`#ff9c33`),U=L(`#ffc269`),W=L(`#374857`,.47,.26),G=L(`#23364e`,.38,.22),K=L(`#2469be`,.29,.34),ye=L(`#4caffb`,.34,.2);K.emissive.setHex(469856);var q=new g({color:`#ffbb42`,emissive:`#ff8d0e`,emissiveIntensity:1.04}),J=new g({color:`#76f5d2`,emissive:`#43d7a4`,emissiveIntensity:.75}),be=new s(`#ffb344`),xe=.54,Y=1.08,X=-.8,Se=new g({vertexColors:!0,roughness:.43,metalness:.17}),Ce=.33,we=1.04,Te=`Dockrunner jet `;function Ee(e){let t=S.smootherstep(e,2.52,3.57),n=S.smootherstep(e,3.42,4.35),r=S.smootherstep(e,3.55,4.32);return{arm:1.067*t,travel:Ce+we*n,height:.64+.57*r,pitch:-.14*r}}function De(e,t,n,r=0){let i=S.smootherstep(n,3.68,4.42);e.position.y=1.06-.45*S.smootherstep(n,3.55,4.32),e.rotation.x=-.44*(1-i)-.2*r,e.rotation.z=(t===0?-1:1)*(.18*(1-i)+.035*i)-.13*r}var Oe=2.49,ke=.2,Z=[-1,1].flatMap(e=>[-1,1].map(t=>{let n=e*Math.SQRT1_2,r=t*Math.SQRT1_2,i=e*Oe,a=t*Oe;return{x:i,z:a,dx:n,dz:r,tip:{x:(i+n*ke)*C,y:xe*C,z:(a+r*ke)*C}}}));function Ae(e,t){let n=1/0,r=Z[0].tip;for(let{tip:i}of Z){let a=(e-i.x)**2+(t-i.z)**2;a<n&&(n=a,r=i)}return r}function Q(e){let t=new Map;function r(e,r,i=0,a=0,o=0,s=0,c=0,l=0){let u=e.index?e.toNonIndexed():e;if(u!==e&&e.dispose(),(s||c||l)&&u.applyMatrix4(new p().makeRotationFromEuler(new ee(s,c,l))),u.translate(i,a,o),r instanceof g&&r!==K&&r!==q&&r!==J){let e=new Float32Array(u.attributes.position.count*3);for(let t=0;t<e.length;t+=3)r.color.toArray(e,t);u.setAttribute(`color`,new n(e,3)),r=Se}let d=t.get(r);d?d.push(u):t.set(r,[u])}return{box:(e,t,n,i,a=0,o=0,s=0,c=0,l=0,u=0)=>r(new se(e,t,n,1,Math.min(.15,.23*Math.min(e,t,n))),i,a,o,s,c,l,u),cylinder:(e,t,n,i,a=0,o=0,s=0,c=0,l=0,d=0)=>r(new u(e,t,n,16),i,a,o,s,c,l,d),add:r,finish:()=>{for(let[n,r]of t){let t=r.length===1?r[0]:ce(r);if(r.length>1)for(let e of r)e.dispose();let i=new l(t,n);i.castShadow=i.receiveShadow=!0,e.add(i)}}}}function $(e){let t=e.map(({z:e,w:t,bottom:n,top:r})=>{let i=r-n;return[[-.63*t,n,e],[.63*t,n,e],[t,n+.32*i,e],[.95*t,r-.24*i,e],[.62*t,r,e],[-.62*t,r,e],[-.95*t,r-.24*i,e],[-t,n+.32*i,e]]}),n=[],r=[];function i(e,t,i){n.push(...e,...t,...i),r.push(e[0],e[2],t[0],t[2],i[0],i[2])}for(let e=0;e<t.length-1;e++)for(let n=0;n<8;n++){let r=t[e],a=t[e+1],o=(n+1)%8;i(r[n],r[o],a[n]),i(r[o],a[o],a[n])}let o=t[0],s=t.at(-1);for(let e=1;e<7;e++)i(o[0],o[e+1],o[e]),i(s[0],s[e],s[e+1]);let c=new m;return c.setAttribute(`position`,new a(n,3)),c.setAttribute(`uv`,new a(r,2)),c.computeVertexNormals(),c}function je(e,t){e.scale.setScalar(C),t.name=`Dockrunner command ship`;let n=Q(e);n.box(5.18,.37,5.18,W,0,.185),n.box(5.04,.34,4.96,B,0,.43),n.box(3.43,.22,4.63,z,0,.64,.04),n.box(2.46,.08,4.62,G,0,.773,.07),n.box(.66,.34,1.26,W,0,.973,.89),n.box(.43,.11,.08,U,0,1.012,1.51);for(let e of[-.9,.9])n.box(.34,.18,4.22,W,e,.8,.24),n.box(.135,.035,3.95,U,e,.91,.24),n.box(.06,.018,2.86,q,e,.933,.3);for(let e of[-1,1]){let t=e*2.08;n.box(.81,.4,3.36,V,t,.66,.65),n.box(.66,.24,2.77,W,t,.88,.57),n.box(.75,.37,.45,R,t,.84,2.09),n.box(.54,.17,.13,q,t,1.05,2.22),n.box(.72,1.81,1.16,z,t,1.5,-1.74),n.box(.79,.85,1.25,W,t,1.87,-1.74),n.box(.71,.81,1.03,R,t,2.57,-1.82,-.12),n.box(.46,.19,.59,W,t,3,-1.81);for(let t of[-1.57,-1.91])n.box(.08,.47,.14,q,e*2.48,1.9,t);n.cylinder(.48,.48,.73,W,t,Y,X,0,0,Math.PI/2),n.cylinder(.35,.35,.13,U,e*2.46,Y,X,0,0,Math.PI/2),n.cylinder(.22,.22,.11,G,e*2.52,Y,X,0,0,Math.PI/2)}let i=-1.87;n.box(2.42,1.23,1.31,G,0,1.33,i),n.box(2.16,.83,.14,z,0,1.38,-1.19);for(let e of[1.18,1.42,1.66])n.box(1.33,.115,.16,W,0,e,-1.16);n.cylinder(.91,.97,.45,W,0,2.12,i),n.cylinder(.84,.93,.12,U,0,2.39,i),n.cylinder(.88,.9,.16,W,0,3.53,i),n.cylinder(.66,.74,.19,z,0,3.7,i),n.box(.93,.38,.55,W,0,3.8,i),n.box(.58,.14,.59,q,0,3.83,i),n.box(.5,.07,.29,U,0,4.01,i);for(let e of[-1,1]){let t=new oe([[.4,3.82],[.96,3.82],[1.29,3.6],[1.35,3.26],[1.35,1.62]].map(([t,n])=>new x(t*e,n,i)));n.add(new r(t,16,.146,10,!1),U),n.box(.41,.7,.58,W,e*1.35,1.85,i);for(let t of[2.28,3.04])n.cylinder(.196,.196,.16,z,e*1.35,t,i);n.cylinder(.18,.18,.13,R,e*.59,3.82,i,0,0,Math.PI/2),n.box(.095,1.11,.15,U,e*.72,2.94,-1.53)}for(let e of Z){let t=Math.atan2(e.dx,e.dz),r=(r,i,a,o,s,c,l,u=0)=>{let d=new x(s,c,l).applyAxisAngle(new x(0,1,0),t);n.box(r,i,a,o,e.x+d.x,xe+d.y,e.z+d.z,0,t,u)};r(.72,.61,.41,R,0,0,-.106),r(.59,.43,.12,W,0,0,.112),r(.42,.33,.06,G,0,0,.174),r(.24,.041,.19,J,0,.287,-.045),r(.21,.065,.027,J,0,0,.192)}n.box(.94,.09,.26,W,0,.62,2.38),n.finish();let a=new l(new u(.8,.8,1.04,24),q);a.position.set(0,2.95,i),a.receiveShadow=!0,e.add(a);let c=[-1,1].map(t=>{let n=new b;n.name=`Dockrunner cradle arm`,n.position.set(t*2.08,Y,X),e.add(n);let r=Q(n);r.box(.72,2.17,.73,V,0,.86,.48,.49),r.box(.77,1.7,.69,B,0,1.11,.6,.49),r.box(.81,.68,.78,B,0,1.78,.98,.46),r.cylinder(.27,.27,.87,W,0,1.78,.98,0,0,Math.PI/2),r.cylinder(.17,.17,.9,z,0,1.78,.98,0,0,Math.PI/2),r.finish();let i=new b;i.name=`Dockrunner sliding sleeve`,e.add(i);let a=Q(i);a.box(.62,.42,1,V,0,-.054,.5),a.box(.71,.46,.88,B,0,.072,.44),a.box(.19,.035,.23,V,0,.306,.23),a.box(.105,.04,.16,W,0,.315,.23);for(let e of[.61,.71])a.box(.51,.04,.049,R,0,.31,e);return a.finish(),{arm:n,sleeve:i}}),d=Q(t);d.add($([{z:-1.3,w:.95,bottom:.83,top:1.91},{z:-1.18,w:1.32,bottom:.65,top:2.17},{z:-.44,w:1.44,bottom:.65,top:2.32},{z:.33,w:1.43,bottom:.67,top:2.18},{z:1.05,w:1.23,bottom:.7,top:1.67},{z:1.75,w:.97,bottom:.81,top:1.35},{z:1.9,w:.66,bottom:.91,top:1.25}]),R),d.add($([{z:-.36,w:1.12,bottom:1.96,top:2.315},{z:.4,w:1.13,bottom:1.83,top:2.232},{z:1.025,w:.95,bottom:1.565,top:1.84},{z:1.155,w:.825,bottom:1.49,top:1.64}]),K),d.box(.105,.026,.68,ye,-.42,2.11,.58,.575),d.add($([{z:-1.28,w:.85,bottom:1.75,top:2.005},{z:-.89,w:1.026,bottom:1.97,top:2.371},{z:-.33,w:.95,bottom:2.04,top:2.414},{z:.29,w:.81,bottom:1.97,top:2.286}]),H);for(let e of[-1,1]){let t=e*1.16;d.box(.31,.28,1.95,H,t,1.2,.03,.105,e*.155),d.box(.24,.56,.87,H,e*1.38,1.34,-.67,0,e*.09),d.box(.05,.2,.55,G,e*1.515,1.37,-.67,0,e*.09),d.box(.77,.54,.49,G,e*.392,1.1,1.79,.035,-e*.11),d.box(.29,.4,.87,H,e*1.22,1.27,.64,.22,-e*.22),d.box(.46,.046,.16,R,e*.34,2.387,-.22,.1)}d.box(.73,.18,1.02,W,0,.59,.53),d.box(1.37,.44,.28,G,0,1.09,1.82),d.finish();let f=[-1,1].map((e,n)=>{let r=new b;r.name=Te+n,r.position.set(e*.78,.61,-.3),t.add(r);let i=Q(r);return i.cylinder(.38,.47,.22,W,0,-.015),i.cylinder(.45,.43,.35,z,0,-.23),i.cylinder(.465,.48,.12,H,0,-.43),i.cylinder(.337,.335,.043,q,0,-.509),i.cylinder(.215,.215,.047,G,0,-.524),i.finish(),r}),m=e=>{let n=Ee(e);t.position.set(0,n.height,n.travel),t.rotation.x=n.pitch;for(let{arm:e,sleeve:t}of c){e.rotation.x=n.arm;let r=Math.cos(n.arm),i=Math.sin(n.arm);t.position.set(e.position.x,Y+1.78*r-.98*i,X+1.78*i+.98*r);let a=t.position.y-1.1,o=2.1-t.position.z;t.rotation.x=Math.atan2(a,o),t.scale.z=Math.hypot(a,o)}f.forEach((t,n)=>De(t,n,e))},h=new ie(new o(.23,.042,.17),new ne({color:0xffffff}),3);h.name=`Dockrunner dispatch gauge`;let ee=new p,te=new s(`#aaffde`),g=new s(`#274655`);for(let e=0;e<3;e++)h.setMatrixAt(e,ee.makeTranslation((e-1)*.28,.683,2.38));h.visible=!1,e.add(h);let _=-1;function v(e,t){if(h.visible=!!e,!e)return;let n=t?3:Math.min(3,Math.floor(e.progress*3+1e-6));if(n!==_){_=n;for(let e=0;e<3;e++)h.setColorAt(e,e<n?te:g);h.instanceColor.needsUpdate=!0}}return m(0),{lamp:a,pose:m,setLaunch:v}}export{Ee as a,de as c,Ae as i,le as l,je as n,De as o,be as r,ve as s,Te as t};