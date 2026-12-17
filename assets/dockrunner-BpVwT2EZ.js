import{$ as e,B as t,Br as n,C as r,Dt as i,E as a,Et as o,F as s,Fr as c,Ft as l,Hn as u,K as d,Kn as f,Lt as p,Nr as ee,Ot as te,Pr as m,Q as ne,Tr as re,V as ie,a as ae,br as oe,c as se,er as ce,et as le,f as ue,h,ht as de,o as fe,on as pe,qt as me,rt as g,s as he,sr as ge,ut as _e,wr as ve,wt as _}from"./three.core-D42tRjW_.js";import{i as ye,r as be}from"./three.module-CjWtNW4X.js";import{t as xe}from"./RoundedBoxGeometry-DYUnbirj.js";import{g as Se}from"./voxels-llCgoCqk.js";import{f as Ce}from"./surface-CI7McjZm.js";import{t as we}from"./world-Cxqisj8Y.js";import{A as Te,D as Ee,E as De,F as Oe,G as ke,L as Ae,M as je,_ as Me,c as v,d as Ne,f as Pe,j as Fe,m as Ie,o as y,p as Le,s as b,t as Re,w as ze}from"./variant-network-C_A_W3Ak.js";import{g as Be,p as Ve}from"./sky-BcBZDZHc.js";import{t as He}from"./BufferGeometryUtils-CjswBaS4.js";ye.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ee},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},be.line={uniforms:ve.merge([ye.common,ye.fog,ye.line]),vertexShader:`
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
		`};var Ue=class extends ce{constructor(e){super({type:`LineMaterial`,uniforms:ve.clone(be.line.uniforms),vertexShader:be.line.vertexShader,fragmentShader:be.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},We=new ae,Ge=new m,Ke=class extends ne{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new t([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new t([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));let r=new e(n,6,1);return this.setAttribute(`instanceStart`,new g(r,3,0)),this.setAttribute(`instanceEnd`,new g(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));let r=new e(n,6,1);return this.setAttribute(`instanceColorStart`,new g(r,3,0)),this.setAttribute(`instanceColorEnd`,new g(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new n(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ae);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),We.setFromBufferAttribute(t),this.boundingBox.union(We))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ge),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)Ge.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(Ge)),Ge.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(Ge));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}},qe=new c,Je=new m,Ye=new m,x=new c,S=new c,C=new c,Xe=new m,Ze=new o,w=new _e,Qe=new m,$e=new ae,et=new ge,T=new c,E,D;function tt(e,t,n){return T.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),T.multiplyScalar(1/T.w),T.x=D/n.width,T.y=D/n.height,T.applyMatrix4(e.projectionMatrixInverse),T.multiplyScalar(1/T.w),Math.abs(Math.max(T.x,T.y))}function nt(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){w.start.fromBufferAttribute(i,r),w.end.fromBufferAttribute(a,r),w.applyMatrix4(n);let o=new m,s=new m;E.distanceSqToSegment(w.start,w.end,s,o),s.distanceTo(o)<D*.5&&t.push({point:s,pointOnLine:o,distance:E.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function rt(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;E.at(1,C),C.w=1,C.applyMatrix4(t.matrixWorldInverse),C.applyMatrix4(r),C.multiplyScalar(1/C.w),C.x*=i.x/2,C.y*=i.y/2,C.z=0,Xe.copy(C),Ze.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(x.fromBufferAttribute(s,t),S.fromBufferAttribute(c,t),x.w=1,S.w=1,x.applyMatrix4(Ze),S.applyMatrix4(Ze),x.z>u&&S.z>u)continue;if(x.z>u){let e=x.z-S.z,t=(x.z-u)/e;x.lerp(S,t)}else if(S.z>u){let e=S.z-x.z,t=(S.z-u)/e;S.lerp(x,t)}x.applyMatrix4(r),S.applyMatrix4(r),x.multiplyScalar(1/x.w),S.multiplyScalar(1/S.w),x.x*=i.x/2,x.y*=i.y/2,S.x*=i.x/2,S.y*=i.y/2,w.start.copy(x),w.start.z=0,w.end.copy(S),w.end.z=0;let o=w.closestPointToPointParameter(Xe,!0);w.at(o,Qe);let l=_.lerp(x.z,S.z,o),d=l>=-1&&l<=1,f=Xe.distanceTo(Qe)<D*.5;if(d&&f){w.start.fromBufferAttribute(s,t),w.end.fromBufferAttribute(c,t),w.start.applyMatrix4(a),w.end.applyMatrix4(a);let r=new m,i=new m;E.distanceSqToSegment(w.start,w.end,i,r),n.push({point:i,pointOnLine:r,distance:E.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var it=class extends i{constructor(e=new Ke,t=new Ue({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let t=this.geometry,n=t.attributes.instanceStart,r=t.attributes.instanceEnd,i=new Float32Array(2*n.count);for(let e=0,t=0,a=n.count;e<a;e++,t+=2)Je.fromBufferAttribute(n,e),Ye.fromBufferAttribute(r,e),i[t]=t===0?0:i[t-1],i[t+1]=i[t]+Je.distanceTo(Ye);let a=new e(i,2,1);return t.setAttribute(`instanceDistanceStart`,new g(a,1,0)),t.setAttribute(`instanceDistanceEnd`,new g(a,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;E=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;D=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),et.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?D*.5:tt(r,Math.max(r.near,et.distanceToPoint(E.origin)),s.resolution),et.radius+=c,E.intersectsSphere(et)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),$e.copy(o.boundingBox).applyMatrix4(a);let l;l=n?D*.5:tt(r,Math.max(r.near,$e.distanceToPoint(E.origin)),s.resolution),$e.expandByScalar(l),E.intersectsBox($e)!==!1&&(n?nt(this,t):rt(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(qe),this.material.uniforms.resolution.value.set(qe.z,qe.w))}},at={},ot=new Map;function st(e,t=0){let n=Oe(e),r=De(e,t),i=e+`:`+(e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||n||r?t%2:0),a=ot.get(i);if(a)return a;let o=[],s=Fe(e);for(let i=0;i<y;i++){let a=Le(i)-(s||n&&t%2==1||r&&r.w%2==0?1:0),c=Ie(i)-(s||n&&t%2==0||r&&r.d%2==0?1:0),l=Me(e,a,c,0,[],()=>!1,t);if(l.reason||l.pad?.x!==a||l.pad.z!==c)continue;let u=ze(e,a,c,t),d=Ee(e)?Te(e,a,c,t):e===`heliport`?ke(a,c,t):n?Ae(a,c,t):s?je(a,c):[{x:a,z:c}];o.push({i,foot:d.map(e=>Pe(e.x,e.z)),ink:u&&u.high-u.low>.045?2:1})}return ot.set(i,o),o}function ct(e,t,n,r){let i=new Uint8Array(y);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<v*2&&t.z<b*2&&(i[Pe(t.x,t.z)]=1);let a=new Int8Array(y),o=new Uint8Array(y),s=0,c=0;for(let{i:n,foot:l,ink:u}of st(e,t))l.some(e=>i[e]||(a[e]||=r(Le(e),Ie(e))?1:-1)===1)||(o[n]=u,s++,u===2&&c++);return{field:o,available:s,leveling:c,dots:Fe(e)||e===`heliport`||Oe(e)||Ee(e)}}var lt=new Uint8Array(y),O=new a(lt,v,b,u,re);O.minFilter=O.magFilter=p,O.generateMipmaps=!1,O.needsUpdate=!0;var ut={value:O},dt={value:0};function ft(e,t,n=0){let r=t?De(t,n):null;if(dt.value=e?r?r.w%2?r.d%2?2:4:r.d%2?5:3:e.dots?t===`heliport`?2:Oe(t??``)?4+n%2:3:1:0,e)for(let t=0;t<y;t++){let n=e.field[t]*105;if(lt[t]!==n){for(let n=t;n<y;n++)lt[n]=e.field[n]*105;O.needsUpdate=!0;break}}}var pt=`
uniform sampler2D surveyInk;
uniform float surveyShape;
void paintBuildSurvey(inout vec3 lit,vec3 world){
  if(surveyShape<.5||world.y<.04)return;
  vec2 p=world.xz;
  vec2 extent=vec2(${v}.,${b}.);
  vec2 seam=surveyShape>4.5?vec2(.5,0.):surveyShape>3.5?vec2(0.,.5):surveyShape>2.5?vec2(.5):vec2(0.);
  vec2 tile=floor(p+seam);
  if(any(lessThan(tile,vec2(0.)))||any(greaterThanEqual(tile,extent)))return;
  float info=texture2D(surveyInk,(tile+.5)/extent).r;
  if(info<.2)return;
  vec2 local=abs(p-tile-vec2(.5)+seam);
  float aa=clamp(max(fwidth(p.x),fwidth(p.y)),.015,.13);
  float support=step(.6,info);
  vec3 tone=mix(vec3(.085,.55,.44),vec3(.85,.47,.105),support);
  vec3 rim=mix(vec3(.51,1.0,.87),vec3(1.,.82,.48),support);
  float edge=max(local.x,local.y);
  float border=1.-smoothstep(.032,.038+aa,.5-edge);
  float pin=1.-smoothstep(.085,.105+aa,max(local.x,local.y));
  float band=step(.65,fract((p.x+p.y)*2.6))*support;
  if(surveyShape<1.5){
    #ifdef DISPLAY_GUIDES
      guideCoverage=max(guideCoverage,max(border,pin));
    #endif
    lit=mix(lit,tone,.23+.06*band);
    lit=mix(lit,rim,border*.44+pin*.22);
  }else{
    float diamond=1.-smoothstep(.18,.19+aa,local.x+local.y);
    #ifdef DISPLAY_GUIDES
      guideCoverage=max(guideCoverage,diamond);
    #endif
    lit=mix(lit,rim,diamond*.82);
  }
}
`,k={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},mt=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:Ve(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=k.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=k.starved),this.offline||this.dry){let n=this.offline?k.offline:k.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=k.paused:t&&(e.z=k.paused):e.x=k.paused),!e.x&&this.waiting&&(e.x=k.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},A={queued:new h(`#ffc367`),building:new h(`#71f6e1`),powered:new h(`#5ed3b3`),offline:new h(`#abc5e2`),damage:new h(`#ff866a`),starved:new h(`#e3e9f1`)},ht=new h(`#fff4bf`);function gt(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var _t=new me(1,1),vt=`
  uniform float lift, raised;
  uniform vec3 signs;
  varying vec2 mark;
  void main(){
    vec4 origin=modelViewMatrix[3];
    vec4 top=origin+modelViewMatrix[1]*(lift/length(modelViewMatrix[1].xyz));
    float viewHeight=2.*max(.01,-top.z)/projectionMatrix[1][1];
    float scale=clamp(1.23,.028*viewHeight,.065*viewHeight);
    float count=1.+step(.5,signs.y)+step(.5,signs.z);
    mark=vec2(uv.x*count,uv.y*1.37-.87);
    top.x=origin.x*top.z/min(origin.z,-.01);
    top.xy+=scale*vec2(mark.x-.5*count,mark.y+.71+.5*raised);
    gl_Position=projectionMatrix*top;
  }
`,yt=`
  uniform vec3 signs;
  uniform float delivered;
  varying vec2 mark;
  float soft(float d,float w){return 1.-smoothstep(-w,w,d);}
  float stroke(vec2 p,vec2 a,vec2 b,float radius,float w){
    vec2 v=b-a;
    vec2 near=a+v*clamp(dot(p-a,v)/dot(v,v),0.,1.);
    return soft(length(p-near)-radius,w);
  }
  void main(){
    float glyph=mark.x<1.?signs.x:mark.x<2.?signs.y:signs.z;
    vec2 p=vec2(fract(mark.x)-.5, mark.y);
    float r=length(p);
    float px=clamp(fwidth(mark.x),.004,.105);
    float aa=.63*px;
    vec3 hue=glyph==${k.starved}.?vec3(.78,.84,.94):
             glyph==${k.offline}.?vec3(.38,.65,1.):
             glyph==${k.dry}.?vec3(.08,.74,.85):vec3(1.,.60,.13);
    float wide=smoothstep(.03,.085,px);
    float arc=fract(atan(p.x,p.y+.00001)/6.2831853+1.);
    float line=.031+.022*wide;
    float core=soft(abs(r-.345)-line,aa);
    float glass=soft(r-.39,aa);
    float halo=soft(abs(r-.345)-.044,.105);
    vec3 pearl=mix(hue,vec3(1.),.66);
    // Faint tapered column, brightest where it meets the projector.
    float fall=clamp((p.y+.71)/.37,0.,1.);
    float stem=soft(abs(p.x)-mix(.027,.22,fall),aa+.028)*step(p.y,-.34)*step(-.71,p.y);
    float ray=soft(abs(p.x)-.011,aa+.012)*stem;
    float seat=length((p+vec2(0.,.684))*vec2(1.,2.));
    float well=soft(seat-.054,aa+.024);
    float disk=soft(abs(seat-.155)-.019,aa+.007);
    float accent=1., icon=0.;
    if(glyph==${k.waiting}.) {
      // The unfilled arcs and three dots are still legible with motion off.
      accent=.11+.89*soft(.134-abs(fract(arc*4.+.5)-.5),aa);
      vec2 dotAt=vec2(abs(p.x)-.132,p.y);
      icon=soft(min(r,length(dotAt))-.044-.008*wide,aa);
    }else if(glyph==${k.paused}.){
      icon=stroke(vec2(abs(p.x),p.y),vec2(.079,-.102),vec2(.079,.102),.046,aa);
    }else if(glyph==${k.dry}.){
      // An empty water feed can still have power. Draw a hollow drop.
      vec2 q=p+vec2(0.,.062);
      float drop=q.y<.065?length(q)-.136:.88*abs(q.x)+.48*q.y-.137;
      icon=soft(abs(drop)-.035,aa);
    }else if(glyph==${k.offline}.){
      // Match the broken link on an isolated foundation.
      icon=max(stroke(p,vec2(-.197,-.113),vec2(-.062,.026),.043,aa),
               stroke(p,vec2(.062,-.026),vec2(.197,.113),.043,aa));
      icon=max(icon,stroke(vec2(p.x*sign(p.y),abs(p.y)),vec2(.019,.10),vec2(-.024,.197),.032,aa));
      accent=.26+.67*soft(abs(p.y)-.19,aa);
    } else {
      // D282: the bolt stays white as the debuff drains its ring.
      accent=mix(.23,1.,soft(arc-clamp(delivered,0.,1.),aa*.47));
      icon=max(stroke(p,vec2(.075,.19),vec2(-.07,.0),.043,aa),stroke(p,vec2(-.07,.0),vec2(.07,.0),.043,aa));
      icon=max(icon,stroke(p,vec2(.07,.0),vec2(-.075,-.19),.043,aa));
    }
    vec3 ink=vec3(.009,.027,.049)+hue*(.012+.048*smoothstep(-.19,.34,p.y));
    vec3 color=mix(hue,ink,glass);
    color=mix(color,hue*1.24,core*accent);
    color=mix(color,pearl*1.08,icon);
    color+=hue*(.72*disk+.68*ray)+pearl*.72*well;
    float alpha=max(glass*.97,max(halo*.26,.18*stem+.16*ray+.71*well+.69*disk));
    gl_FragColor=vec4(color,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function bt(e){let t={signs:{value:new m},lift:{value:0},raised:{value:0},delivered:{value:0}},n=new i(_t,new ce({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:vt,fragmentShader:yt}));return at.reserve?.(n.material),n.visible=!1,n.frustumCulled=!1,n.renderOrder=3,{badge:n,meter:t,height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new mt}}var xt={place:A.queued,ready:A.building,damage:A.damage,offline:A.offline,loss:A.damage},St=new f(.68,1.14,40);function Ct(e){let t=new ce({uniforms:{tint:{value:xt[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 pos;
      void main(){pos=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      uniform vec3 tint; uniform float fade;
      varying vec2 pos;
      void main(){
        float d=abs(length(pos)-.93);
        float px=clamp(fwidth(d),.012,.11);
        float edge=1.-smoothstep(.032-px,.058+px,d);
        float glow=1.-smoothstep(.016,.195,d);
        gl_FragColor=vec4(tint*(1.+.22*edge),fade*(.74*edge+.24*glow));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),n=new i(St,t);return n.rotation.x=-Math.PI*.5,n}var wt=`
const float rangeTau=6.28318530718;

// A soft shoulder and a narrow, bright centre. Suppress sub-pixel tails
// gradually instead of expanding a faint point into a solid stroke.
float rangeSilk(float distanceToSpine,float width,float aa){
  float w=max(.001,width);
  float core=1.-smoothstep(max(0.,w-aa),w+aa,abs(distanceToSpine));
  float halo=1.-smoothstep(0.,w*2.9+aa,abs(distanceToSpine));
  return (.72*core+.28*halo)*clamp(width/aa,0.,1.);
}
float rangePearl(vec2 v,float radius,float aa){
  float d=length(v);
  return rangeSilk(d,radius,aa)+.46*(1.-smoothstep(0.,radius+.5*aa,d));
}

// 60. Three cushions of light, each with a much finer inside echo.
float pulseCrescents(float angle,float gap,float radius,float aa){
  float arc=max(0.,(-cos(3.*angle)-.14)/.86);
  float depth=min(radius*.12,1.25);
  float crest=gap-depth*(.46+.33*(1.-arc));
  return .88*rangeSilk(crest,.41*depth*arc,aa)
        +.57*rangeSilk(crest-depth*(.45+.45*arc),.085*depth*arc,aa);
}

// 61. Water beads held between the threshold and a soft, triple wave.
float waterCrests(float angle,float gap,float radius,float aa){
  float depth=min(radius*.14,1.4);
  float wave=.5+.5*cos(4.*angle);
  float spine=gap-depth*(.31+.47*wave);
  float light=rangeSilk(spine,.071*depth,aa)
             +.49*rangeSilk(spine-depth*.27,.062*depth,aa)
             +.31*rangeSilk(spine-depth*.55,.054*depth,aa);
  float arc=(fract(4.*angle/rangeTau+.5)-.5)*1.57079633*radius;
  vec2 q=vec2(arc,gap-.375*depth);
  return .76*light+rangePearl(q*vec2(.73,1.),.149*depth,aa)
          +rangePearl(q-vec2(.369,-.048)*depth,.082*depth,aa)
          +rangePearl(q+vec2(.36,.03)*depth,.066*depth,aa);
}

// 62. Opposing drops with tapered tails. The inner pair curls the other
// way, outside the blind edge. Their width stays small on map-wide ranges.
float mortarDrops(float angle,float gap,float radius,float aa){
  float scale=min(radius*.16,1.42);
  float x=(fract(angle/3.14159265+.5)-.5)*3.14159265*radius;
  float t=clamp(1.+x/(3.2*scale),0.,1.);
  float y=gap-(.19+.27*t)*scale;
  return rangeSilk(length(vec2(max(0.,x),y)),scale*.225*t*t,aa);
}

// 63. A rolling lip of water. Its tail hugs the true front arc. Only
// the fill changes at the radial limits, even while the nozzle turns.
float turningCurl(float u,float gap,float span,float aa){
  float size=min(1.,span/3.5);
  vec2 q=vec2((u-.48)*span,gap)/size;
  float px=aa/size;
  float t=clamp(1.+q.x/2.5,0.,1.);
  float y=.235+.16*t*t;
  float tail=rangeSilk(q.y-y,.13*t*t,px)*(1.-smoothstep(-.05,.08,q.x));
  vec2 bend=q-vec2(0.,.78);
  float along=atan(bend.x,-bend.y);
  // Continue the bend through its crown, then dissolve the inward tip.
  if(along< -1.57)along+=rangeTau;
  float hook=rangeSilk(length(bend)-.385,(.13+.052*sin(along))*(1.-smoothstep(2.17,3.55,along)),px);
  hook*=smoothstep(-.08,.04,along);
  float beads=rangePearl(q+vec2(2.78,-.31),.103,px)+rangePearl(q+vec2(3.13,-.39),.072,px);
  return max(tail,hook)+beads;
}

// 64. Mirror two round clasps at the far end of the fixed sector.
float fixedClasps(float u,float gap,float span,float aa){
  float unit=min(2.45,span*.38);
  vec2 p=vec2(abs(u)*span,gap)/unit;
  float px=aa/unit;
  vec2 q=p-vec2(.78,.68);
  float a=clamp(atan(q.x,-q.y),0.,2.62);
  float hook=rangeSilk(length(q-.46*vec2(sin(a),-cos(a))),.135+.067*sin(a),px);
  return hook+rangePearl(p*vec2(.79,1.)-vec2(0.,.43),.173,px);
}

// The four broad lens reflections from 67 now follow the circular dome.
float fieldFilm(float angle,float gap,float radius,float aa){
  float lens=smoothstep(-.38,1.,cos(4.*angle));
  float sag=min(.65,radius*.14)*lens;
  return lens*(.46*rangeSilk(gap-sag,.024+radius*.006,aa)
              +.25*(1.-smoothstep(.0,.08+aa+2.*sag,abs(gap-sag)*2.)));
}

// 65. Show charge inside the impact disk. End caps are round and the
// arc occupies exactly the available fraction, including at the seam.
float spotPearl(vec2 v,float d,float r,float progress,float aa){
  float bead=min(.18,.087*r);
  float light=rangePearl(v,bead,aa)+.28*rangeSilk(d-2.8*bead,.047,aa);
  if(progress<=0. || d<.5*r)return light;
  float a=progress*rangeTau*.5;
  float mid=.54+a;
  float relative=mod(atan(v.x,-v.y)-mid+3.14159265,rangeTau)-3.14159265;
  float theta=mid+clamp(relative,-a,a);
  vec2 p=v-.872*r*vec2(sin(theta),-cos(theta));
  float thickness=min(.124,.035*r);
  return light+rangeSilk(length(p),thickness,aa)*(.74+.26*cos(relative));
}

// 66. Two opposing wakes follow the actual patrol pool. The third, shorter
// one orbits inside it. The glints describe movement, not a unit count.
float patrolWakes(float angle,float d,float r,float clock,float aa){
  float width=min(.17,r*.032);
  float orbit=angle-clock*.52;
  float t=fract(orbit/3.14159265+.5)-.5;
  float s=clamp(1.+t*2.9,0.,1.);
  float wake=rangeSilk(d-r*(.71+.14*s),width*.65*s,aa)*(1.-smoothstep(-.018,.006,t));
  float head=rangePearl(vec2(t*3.14159265*r,d-r*.85),width,aa);
  float b=fract(orbit/rangeTau+.23)-.5;
  float inner=rangeSilk(d-.52*r,width*.47*clamp(1.+b*6.,0.,1.),aa)*(1.-smoothstep(-.02,.0,b));
  return max(wake,head)+max(inner,rangePearl(vec2(b*rangeTau*.52*r,d-.52*r),width*.8,aa));
}

vec3 rangeLight(vec3 ground,vec3 hue,float light){
  vec3 highlight=mix(hue,vec3(1.53,1.72,1.68),.54*smoothstep(.35,1.08,light));
  return mix(ground,highlight,clamp(light,0.,1.));
}
`,j=new Uint8Array(y*4),M=new Uint8Array(y*4),Tt=new a(j,v,b),Et=new Float32Array(y*8),Dt=new a(Et,v*2,b,pe,ie);for(let e of[Tt,Dt])e.minFilter=e.magFilter=p,e.generateMipmaps=!1,e.needsUpdate=!0;var N={idle:0,pylon:1,place:2,selected:3,hover:4,view:5,invalid:6},P={round:0,cone:0,shield:1,field:2,close:3,roam:4,spot:5,repair:6,ring:7},Ot={value:0},kt={value:0},At={value:0},jt={value:0},Mt={value:new c(0,0,0,0)},Nt={value:new m},Pt={value:new m},Ft={planVisible:Ot,planField:{value:Tt},rangeAtlas:{value:Dt},rangeMode:kt,rangeCount:At,rangeClock:jt,rangeTarget:Mt,targetStatus:Nt,gateLink:Pt};function It(e){e?Pt.value.set(e.x/2,e.z/2,6):Pt.value.set(0,0,0)}var Lt=32,Rt=.045;function zt(e,t=0,n=0,r=-1,i=!0,a=!1){Mt.value.set((e?.x??0)/2,(e?.z??0)/2,t/2,n/2),Nt.value.set(r,+i,+a)}var F=`idle`,Bt=``,Vt=!1,I=0,L=[],Ht,Ut=()=>!Vt&&(F===`place`||F===`selected`||F===`hover`);function Wt(e,t){Vt=t,I=Ut()?I+e:0,jt.value=Ut()?I:-1}function Gt(e,t,n){(F!==e||Bt!==n)&&(I=0),Bt=n,F=e,L=t,Ot.value=Number(e!==`idle`),kt.value=N[e],At.value=t.length,Wt(0,Vt)}function Kt(){Gt(`idle`,[],``)}function qt(e){Ht=void 0;for(let t=0;t<e.length;t++)if(e[t]!==j[t]){j.set(e),Tt.needsUpdate=!0;break}}function Jt(e){Gt(`pylon`,[],``),qt(e)}function Yt(e,t,n=``,r){if(!t.length){Kt();return}Gt(e,t,n);let i=t[0].hidden;if(e===`place`&&r){kt.value=N.pylon;for(let e=0;e<r.length;e+=4)M[e]=r[e],M[e+1]=r[e+1],M[e+2]=0;for(let e of i)M[e*4+2]=255;qt(M)}else if(e!==`view`&&Ht!==i){Ht=i,j.fill(0);for(let e of i)j[e*4+2]=255;Tt.needsUpdate=!0}let a=0,o=!1,s=e=>{let t=Math.fround(e);Et[a]!==t&&(Et[a]=t,o=!0),a++};for(let{kind:e,x:n,z:r,reach:i,facing:a,shape:o}of t)s(n/2),s(r/2),s(i/2),s(o.blind/2),s(a),s((o.width??0)*Be*.5),s(o.type===`cone`&&!o.locked?(o.turn??0)*Be:0),s(P[e===`bulwark`?`shield`:e===`shield`||e===`repair`?e:o.type]);o&&(Dt.needsUpdate=!0)}function Xt(){let e=At.value,{x:t,y:n,z:r,w:i}=Mt.value;return{planVisible:Ot.value,mode:F,count:e,reduced:Vt,animated:Ut(),elapsed:I,target:F===`selected`&&r>0?{x:t*2,z:n*2,radius:r*2,hunt:i*2,reload:Nt.value.x}:null,ring:0,wash:F===`view`?e:0,focus:F===`selected`||F===`place`?e:0,blind:L.filter(e=>e.shape.blind>0).length,strong:0,hidden:L[0]?.hidden.length??0,outline:F===`hover`?e:0,field:L.filter(e=>e.shape.type===`field`).length,ranges:L.map(({kind:e,x:t,z:n,reach:r,facing:i,shape:a})=>({kind:e,x:t,z:n,reach:r,facing:i,blind:a.blind,width:a.width??0,turn:a.type===`cone`&&!a.locked?a.turn??0:0}))}}var Zt=`
  if(rangeMode==${N.pylon}){
    vec2 ink=texture2D(planField,cellUV).rg;
    vec2 nearX=texture2D(planField,cellUV+vec2(f.x<.5?-1.:1.,0.)/sizeClaim).rg;
    vec2 nearY=texture2D(planField,cellUV+vec2(0.,f.y<.5?-1.:1.)/sizeClaim).rg;
    vec2 lip=max(step(vec2(.2),ink-nearX)*(1.-smoothstep(.055,.105,seam.x)),
                 step(vec2(.2),ink-nearY)*(1.-smoothstep(.055,.105,seam.y)));
    float thinHatch=1.-smoothstep(.035,.115,abs(fract(p.x+p.y)-.5));
    float crossHatch=1.-smoothstep(.035,.115,abs(fract(p.x-p.y)-.5));
    float stitch=step(.24,fract((p.x+p.y)*2.8));
    float survey=step(.22,ink.r);
    float isolated=step(.8,ink.r);
    vec3 goldInk=vec3(.99,.74,.28);
    turf=mix(turf,goldInk,area*.08+outline*.34);
    vec3 honey=mix(goldInk,vec3(.99,.60,.34),isolated);
    turf=mix(turf,honey,survey*min(1.,.16+.40*thinHatch+.22*isolated*crossHatch+.67*lip.r*stitch));
    GUIDE_STROKE(survey*max(lip.r*stitch,max(.4*thinHatch,.22*isolated*crossHatch)));
    float overlap=1.-step(.60,ink.g);
    float newGround=step(.29,ink.g);
    GUIDE_STROKE(newGround*max(max(lip.g,bracket),.31*overlap*crossHatch));
    vec3 cyan=mix(vec3(.44,1.,.88),vec3(.64,.82,1.),overlap);
    turf=mix(turf,cyan,newGround*min(1.,.19+.66*lip.g+.41*bracket+.31*overlap*crossHatch));
  }
`,Qt=`
// Keep the lines sharp while the world behind a translucent wash
// still receives depth haze and lens effects.
#ifdef DISPLAY_GUIDES
  float guideCoverage=0.;
  #define GUIDE_STROKE(x) guideCoverage=max(guideCoverage,(x))
#else
  #define GUIDE_STROKE(x)
#endif
uniform float planVisible, rangeClock;
uniform int rangeCount, rangeMode;
uniform sampler2D planField, rangeAtlas;
uniform vec4 rangeTarget;
uniform vec3 targetStatus, gateLink;
${wt}

float rangeCrest(float t,float d,float span,float aa){
  if(t<0. || t>1.)return 0.;
  float e=abs(d-span*t);
  return (1.-t*.87)*(.41*(1.-smoothstep(.023,.06+aa,e))+.17*(1.-smoothstep(.04,.38+aa,e)));
}
void paintRange(inout vec3 lit, vec2 p){
  if(gateLink.z>0.){
    vec2 v=p-gateLink.xy;
    float rim=abs(length(v)-gateLink.z);
    float aa=clamp(fwidth(rim)*.55,.009,.12);
    if(rim<.5){
      float phase=abs(fract(atan(v.x,v.y)*${Lt}./6.28318531)-.5);
      float dash=1.-smoothstep(.29-aa,.29+aa,phase);
      float width=max(${Rt},aa);
      float edge=(1.-smoothstep(width,width+aa*2.+.045,rim))*dash;
      float strip=(1.-smoothstep(width-aa,width+aa,rim))*dash;
      GUIDE_STROKE(edge);
      lit=mix(lit,vec3(.035,.025,.12),.78*edge);
      lit=mix(lit,vec3(1.18,.85,1.63),strip);
    }
  }
  if(rangeCount==0)return;
  bool view=rangeMode==${N.view}, hover=rangeMode==${N.hover}, invalid=rangeMode==${N.invalid};
  bool animate=rangeClock>=0.;
  float grow=animate?1.-pow(1.-min(1.,rangeClock/.33),3.):1.;
  float aa=clamp(max(length(dFdx(p)),length(dFdy(p)))*.55,.009,.095);
  const vec3 navy=vec3(.009,.029,.078);
  const vec3 mint=vec3(.20,1.31,.92);
  const vec3 sky=vec3(.33,.86,1.48);
  const vec3 primrose=vec3(1.54,1.29,.33);
  const vec3 coral=vec3(1.38,.18,.124);
  float wash=0.,edge=0.,under=0.,skyEdge=0.,shieldEdge=0.;
  for(int i=0;i<rangeCount;i++){
    ivec2 cell=ivec2(2*(i%${v}),i/${v});
    vec4 site=texelFetch(rangeAtlas,cell,0);
    vec4 shape=texelFetch(rangeAtlas,cell+ivec2(1,0),0);
    vec2 v=p-site.xy;
    bool shield=shape.w==${P.shield}.;
    bool field=shape.w==${P.field}.||shape.w==${P.repair}.;
    bool roam=shape.w==${P.roam}.||shape.w==${P.repair}., spot=shape.w==${P.spot}.;
    float d=length(v);
    float blind=site.w;
    float reach=hover?site.z:mix(blind,site.z,grow);
    // Both edge glows are clipped to the hittable annulus. Even during
    // growth the interior of the blind radius stays clear.
    float dist=reach-d;
    if(blind>0.)dist=min(dist,d-blind);
    if(dist<-.35)continue;
    float side=999., across=0., forward=0.;
    if(shape.y>0.){
      // atan2(dx,dz) is the game bearing. Clip the fill on the true angular
      // planes, with no bright rails along them.
      vec2 axis=vec2(sin(shape.x),cos(shape.x));
      forward=dot(v,axis);
      across=dot(v,vec2(axis.y,-axis.x));
      side=forward*sin(shape.y)-abs(across)*cos(shape.y);
      if(side<-.2)continue;
    }
    float sector=smoothstep(-aa,aa,side);
    float inside=smoothstep(-aa,aa,dist)*sector;
    float rim=abs(dist);
    float stroke=max(view||hover||spot||shield?.031:.054,aa*(view||hover?.84:1.28));
    float line=(1.-smoothstep(stroke-aa,stroke+aa,rim))*sector;
    float dark=(1.-smoothstep(stroke,stroke+aa*2.+.046,rim))*sector;
    if(view){
      GUIDE_STROKE(dark);
      // A shared tint independent of overlap count, thin stationary rims.
      wash=max(wash,inside);
      under=max(under,dark);
      edge=max(edge,line);
      if(field)skyEdge=max(skyEdge,line);
      if(shield)shieldEdge=max(shieldEdge,line);
      continue;
    }
    vec3 hue=invalid?coral:shield?primrose:field?sky:mint;
    float angle=d>.0001?atan(v.x,v.y):0.;
    float cycle=fract(.5+angle/6.28318531);
    float reveal=hover&&grow<1.?1.-smoothstep(grow-.02,grow,cycle):1.;
    float shade=texture2D(planField,p/vec2(${v}.,${b}.)).b;
    float activeArea=inside*(1.-shade);
    float glow=1.-smoothstep(.0,min(1.32,.22+site.z*.09),max(0.,dist));
    float tint=hover?0.:spot?.022:roam||shield?.047:.105;
    float glint=0., ripple=0., sweep=0.;
    if(invalid){
      float dash=fract(cycle*max(8.,floor(site.z*5.)));
      line*=1.-smoothstep(.56,.69,dash);
      tint=.05+.12*(1.-smoothstep(.055,.13,abs(fract((p.x+p.y)*1.45)-.5)));
    }else if(animate){
      float period=min(5.,2.6+site.z*2./30.);
      float t=max(0.,rangeClock-.24)/period;
      if(!hover||t<1.){
        float phase=fract(t);
        float span=site.z-blind;
        float travel=phase/.885;
        ripple=rangeCrest(travel,d-blind,span,aa)+.4*rangeCrest(travel-.13/period,d-blind,span,aa);
        if(shape.w==${P.close}.)ripple+=.25*rangeCrest(travel-.26/period,d-blind,span,aa);
        glint=.32*(1.-smoothstep(.0,.095,abs(phase-.885)));
      }
      if(!hover){
        float shine=cos(angle-.8975979*rangeClock);
        glint+=.24*smoothstep(.76,1.,shine);
        if(shape.z>0.){
          float offset=abs(mod(rangeClock*shape.z,4.*shape.y)-2.*shape.y)-shape.y;
          float bearing=atan(across,max(.001,forward));
          sweep=.155*(1.-smoothstep(0.,.38*shape.y,abs(bearing-offset)))*d/site.z;
        }
      }
    }
    float fog=(hover||invalid||spot)?0.:.22*glow*glow;
    lit=mix(lit,navy,inside*shade*(hover?0.:.24));
    lit=mix(lit,hue,(tint+fog+sweep)*activeArea);
    lit=mix(lit,shield?primrose:vec3(1.13,1.32,1.27),ripple*activeArea);
    // Apply the approved accents before the crisp threshold. Clip every
    // shape to the true footprint, including both sides of the blind edge.
    if(!hover && !invalid && inside>0. && grow>.65){
      float gap=reach-d;
      float light=0.;
      if(shape.y>0.){
        if(gap<3.6){
          float u=atan(across,max(.001,forward))/shape.y;
          float span=reach*shape.y;
          light=shape.z>0.?turningCurl(u,gap,span,aa):fixedClasps(u,gap,span,aa);
        }
      }else if(shield)light=fieldFilm(angle,gap,reach,aa);
      else if(shape.w==${P.ring}.){
        if(gap<1.4)light=mortarDrops(angle+.92,gap,reach,aa);
        if(blind>0. && d-blind<1.4)light+=mortarDrops(.88-angle,d-blind,blind,aa);
      }else if(shape.w==${P.close}. && gap<2.3)light=waterCrests(angle,gap,reach,aa);
      else if(shape.w==${P.round}. && gap<2.5)light=pulseCrescents(angle,gap,reach,aa);
      // Like the threshold, the ornament survives a terrain shadow. The
      // fill and ripples stay absent there so the shadow is still readable.
      float mask=inside*(1.-.25*shade)*smoothstep(.03,.13,dist)*smoothstep(.65,1.,grow);
      GUIDE_STROKE(light*mask);
      lit=rangeLight(lit,hue,light*mask);
    }
    GUIDE_STROKE(dark*reveal);
    lit=mix(lit,navy,.63*dark*reveal);
    lit=mix(lit,mix(hue,vec3(1.65),glint),.96*line*reveal);
    lit+=hue*glint*glow*activeArea;
  }
  if(view){
    lit=mix(lit,mint,.071*wash);
    lit=mix(lit,navy,.53*under);
    lit=mix(lit,mix(mix(mint,sky,skyEdge),primrose,shieldEdge),.87*edge);
  }
  if(rangeMode==${N.selected} && rangeTarget.z>0.){
    vec2 v=p-rangeTarget.xy;
    float d=length(v),r=rangeTarget.z;
    vec3 hue=targetStatus.y>.5?mint:coral;
    float cycle=d>.0001?fract(.5+atan(v.x,v.y)/6.28318531):0.;
    if(rangeTarget.w>0.){
      float hunt=rangeTarget.w;
      float dots=max(12.,floor(hunt*11.));
      float along=abs(fract(cycle*dots)-.5)*6.28318531*hunt/dots;
      float dotRadius=length(vec2(d-hunt,along));
      lit=mix(lit,hue,.043*(1.-smoothstep(hunt-aa,hunt+aa,d)));
      GUIDE_STROKE(1.-smoothstep(.058,.081+aa,dotRadius));
      lit=mix(lit,vec3(1.23),.78*(1.-smoothstep(.058,.081+aa,dotRadius)));
    }
    lit=mix(lit,hue,.14*(1.-smoothstep(r-aa,r+aa,d)));
    GUIDE_STROKE(1.-smoothstep(.09,.14+aa,abs(d-r)));
    lit=mix(lit,navy,.66*(1.-smoothstep(.09,.14+aa,abs(d-r))));
    lit=mix(lit,hue,1.-smoothstep(.043,.062+aa,abs(d-r)));
    if(targetStatus.y>.5 && d<r){
      float light=targetStatus.z>.5
        ?patrolWakes(cycle*rangeTau,d,r,max(0.,rangeClock),aa)
        :spotPearl(v,d,r,targetStatus.x,aa);
      GUIDE_STROKE(light*smoothstep(.04,.13,r-d));
      lit=rangeLight(lit,hue,light*smoothstep(.04,.13,r-d));
    }
  }
}
`;function $t(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`|quarry-range-v3`,e.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,Ft),e.fragmentShader=Qt+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      paintRange(outgoingLight,vBoxPos.xz/2.);
      #include <opaque_fragment>
    `),at.project?.(e)}}var R=new Uint8Array(y*4),z=new a(R,v,b,pe,re);z.minFilter=z.magFilter=de,z.generateMipmaps=!1,z.needsUpdate=!0;var en={value:z},tn={value:0},nn=[`Claimed Turf`,`Survey Mesh`,`Signal Seeds`,`Stitched Border`],rn={value:0},an={value:0};function on(e){let t=nn.indexOf(e);t>=0&&(rn.value=t)}var sn=new Uint8Array(y),cn,B=new Uint8Array(y),ln=new Float32Array(y).fill(-10),V=new Float32Array(y).fill(-10),un=1.8,H=0,dn=0,fn=new Uint8Array(y);function pn(e){let t=new Float32Array(y).fill(1/0);for(let n of e.nodes)if(Re(n.kind)&&n.online&&n.progress===1)for(let e of Ne(n.x,n.z,n.kind))t[e]=Math.min(t[e],Math.hypot(Le(e)-n.x,Ie(e)-n.z));return t}function mn(e,t){V[e]<-9&&dn++,V[e]=H+(Number.isFinite(t)?t:0)*.09,ln[e]=H}function hn(){if(!cn)return;let e=pn(cn);for(let t=0;t<y;t++)B[t]&&mn(t,e[t]);vn()}function gn(e){cn=e;let t=!1,n;for(let r=0;r<y;r++){let i=e.wetTiles[r];sn[r]!==i&&(sn[r]=i,t=!0);let a=e.claimedTiles[r];B[r]!==a&&(a&&H-ln[r]>un&&mn(r,(n??=pn(e))[r]),!a&&V[r]>-9&&(V[r]=-10,dn--),B[r]=a,t=!0)}t&&vn()}function _n(e){H+=e,an.value=H,dn>0&&vn()}function vn(){tn.value=Number(B.includes(1)||fn.includes(1));for(let e=0;e<y;e++){let t=H-V[e],n=e*4,r=.83;V[e]>-9&&t>=r&&(V[e]=-10,dn--),R[n]=B[e]*255,R[n+1]=fn[e]*255,R[n+2]=B[e]&&t>=0&&t<r?Math.round(255*Math.sin(t/r*Math.PI)**1.65):0,R[n+3]=sn[e]*255}z.needsUpdate=!0}var yn={warmth:`vec3 warm=turf*vec3(1.34,1.10,.64)+vec3(.118,.045,.009);
          turf=mix(turf,warm,area*.72);`,survey:`turf=mix(turf,vec3(.67,.77,.25),area*.14);`,seed:`turf=mix(turf,turf*vec3(1.18,1.075,.73)+vec3(.035,.025,0.),area*.58);`,pulse:`turf+=vec3(.119,.083,.012)*glint*area;`},bn=`
      // Visuals are filtered in world space; all four share one authoritative mask.
      vec2 sizeClaim=vec2(${v}.0,${b}.0);
      vec2 cellUV=(floor(p)+.5)/sizeClaim;
      if(shelf>=-.01){
        vec2 uv=p/sizeClaim;
        // Most receivers are inside or outside a solid patch. Only where
        // bilinear coverage straddles a claim boundary can this short filter
        // change its contour. These are level-zero, non-mipmapped fields.
        vec4 claimTile=texture2D(harvestField,cellUV);
        vec4 field=harvestVisible>.5 ? texture2D(harvestField,uv) : vec4(0.);
        float left=field.r, right=field.r, back=field.r, front=field.r;
        if(field.r>0. && field.r<1.){
          left=textureLod(harvestField,uv-vec2(.31,0.)/sizeClaim,0.).r;
          right=textureLod(harvestField,uv+vec2(.31,0.)/sizeClaim,0.).r;
          back=textureLod(harvestField,uv-vec2(0.,.31)/sizeClaim,0.).r;
          front=textureLod(harvestField,uv+vec2(0.,.31)/sizeClaim,0.).r;
        }
        float bled=field.r*.58+(left+right+back+front)*.105;
        float dry=1.-step(.55,claimTile.a);
        float area=smoothstep(.43,.64,bled)*dry;
        float edgeWidth=max(fwidth(bled),.017);
        float outline=(1.-smoothstep(.032,.096+edgeWidth,abs(bled-.51)))*dry;
        float dangerNear=smoothstep(.08,.47,field.a);
        vec3 amber=mix(vec3(1.,.84,.32),vec3(1.,.36,.1),dangerNear);
        vec3 turf=diffuseColor.rgb;
        vec2 f=fract(p);
        vec2 seam=min(f,1.-f);
        float edge=min(seam.x,seam.y);
        float gridInk=1.-smoothstep(.023,.055+min(.045,max(fwidth(p.x),fwidth(p.y))),edge);
        float tipMarks=gridInk*(1.-smoothstep(.105,.207,max(seam.x,seam.y)));
        float glint=field.b;
        if(harvestStyle<.5){
          // Sunlit grass rather than an additive overlay. A very fine straw lip defines the union.
          ${yn.warmth}
          turf=mix(turf,amber,outline*.23);
          ${yn.pulse}
        } else if(harvestStyle<1.5){
          // Matte chalk grid, with brighter corner pins and a sweep on capture.
          ${yn.survey}
          turf=mix(turf,vec3(.84,.9,.48),gridInk*area*.27);
          turf=mix(turf,amber,tipMarks*outline*.76+outline*.11);
          float scan=sin(p.y*4.8+harvestClock*3.1)*.5+.5;
          turf+=vec3(.28,.28,.09)*area*gridInk*pow(scan,9.)*glint;
        } else if(harvestStyle<2.5){
          // Orderly ground-level seeds, not airborne particles; a wider traveling pulse.
          ${yn.seed}
          vec2 offset=vec2(.07*sin(floor(p.y)*3.),.055*cos(floor(p.x)*2.));
          float d=length(f-(.5+offset));
          float seed=(1.-smoothstep(.032,.079+min(.04,fwidth(d)),d))*area;
          float halo=(1.-smoothstep(.04,.185,d))*area*glint;
          float breathe=.87+.13*sin(floor(p.x)*.81+floor(p.y)*1.17+harvestClock*1.6);
          turf=mix(turf,vec3(1.,.91,.54),seed*(.71+.20*glint)*breathe);
          turf+=vec3(.55,.38,.07)*halo;
        } else {
          // A dashed thread without fill. Switch to the longer tangent axis at bends.
          vec2 grad=vec2(right-left,front-back);
          float tangent=abs(grad.x)>abs(grad.y)?p.y:p.x;
          float dashPhase=fract(tangent*2.03+.09);
          float dash=smoothstep(.065,.14,dashPhase)*(1.-smoothstep(.7,.82,dashPhase));
          float threatBreak=mix(1.,step(.27,fract(tangent*3.13)),dangerNear);
          turf=mix(turf,turf*.58,outline*dash*.24);
          turf=mix(turf,amber,outline*dash*threatBreak*(.78+.18*glint));
        }
        // Keep placement forecasting distinct from existing income, in any style.
        float future=claimTile.g*dry*(1.-claimTile.r);
        float forecastLine=1.-smoothstep(.07,.12+min(.035,fwidth(edge)),edge);
        // Placement preview uses cool corner brackets while established territory stays warm.
        float bracket=forecastLine*(1.-smoothstep(.17,.30,max(seam.x,seam.y)));
        GUIDE_STROKE(future*bracket);
        turf=mix(turf,vec3(.51,.96,.89),future*(.09+.13*gridInk+.61*bracket));
        // Dew-like pinpricks on earned territory. One subtly jittered candidate per
        // 3 x 2 patch, with independent slow breaths to avoid a whole field blinking.
        // Derivatives stay outside the per-tile eligibility test to keep the tiny
        // four-point silhouettes stable when the camera moves across tile edges.
        vec2 dewCell=floor(p);
        vec2 dewPatch=floor(dewCell/vec2(3.,2.));
        vec3 dewRand=fract(vec3(16.719,37.137,71.231)*fract(dot(dewPatch+vec2(9.4,2.1),vec2(.12731,.14863))));
        vec2 dewSite=floor(dewRand.xy*vec2(3.,2.));
        float dewEligible=1.-step(.5,length(dewCell-dewPatch*vec2(3.,2.)-dewSite));
        vec2 dewCenter=vec2(.5)+(dewRand.yz-.5)*.24;
        float dewFootprint=max(length(dFdx(p)),length(dFdy(p)));
        float dewPixel=clamp(dewFootprint,.012,.15);
        float dewPhase=fract(harvestClock/(4.1+dewRand.z*2.7)+dewRand.x+.38*dewRand.y);
        float dewBreathe=smoothstep(.02,.14,dewPhase)*(1.-smoothstep(.19,.41,dewPhase));
        float dewZoom=1.-smoothstep(.128,.25,dewFootprint);
        vec2 dewPos=abs(f-dewCenter);
        float dewLong=max(dewPos.x,dewPos.y);
        float dewThin=min(dewPos.x,dewPos.y);
        float dewLen=.162+.068*dewBreathe;
        float dewRays=(1.-smoothstep(dewLen-dewPixel*.23,dewLen+dewPixel*.44,dewLong))
          *(1.-smoothstep(.028,.028+dewPixel*.45,dewThin+dewLong*.22));
        float dewCore=1.-smoothstep(.036,.054+dewPixel*.40,length(dewPos));
        float dewHalo=1.-smoothstep(.041,.20+dewPixel*.37,length(dewPos));
        // Use the nearest tile's authoritative bits, never the filtered visual
        // union or the cursor mask, so there is no seepage over a goo/claim boundary.
        float dewOn=step(.5,claimTile.r)*dry*dewEligible*dewZoom*dewBreathe;
        float dewAmount=dewOn*(max(dewCore*.79,dewRays*.61)+dewHalo*.20);
        vec3 dewTint=mix(vec3(.94,1.,.72),vec3(1.,.90,.57),dewRand.z);
        turf=mix(turf,dewTint,dewAmount);
        ${Zt}
        diffuseColor.rgb=turf;
      }
`,xn={value:1},Sn=e=>{xn.value=+e},U=we.cols+1,Cn=we.rows+1;function wn(){let e=new Uint8Array(U*Cn*4),t=new Uint8Array(e.length),n=new a(e,U,Cn);n.generateMipmaps=!1,n.needsUpdate=!0;let r={value:0},i=!1;function o({x:e,y:n,z:r},a){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=we.cols||s<0||s>=we.rows||n<0)return;let c=4*(s*U+o),l=a===`damage`?64:a===`offline`?32:a===`building`?128:0,u=1+Math.round(n/(2*Ce))+l;t[c]=t[c+4+1]=t[c+U*4+2]=t[c+(U+1)*4+3]=u,i=!0}function s(){if(i||r.value){r.value=Number(i);for(let r=0;r<e.length;r++)if(e[r]!==t[r]){e.set(t),n.needsUpdate=!0;break}t.fill(0),i=!1}}return{texture:n,visible:r,stamp:o,finish:s}}var Tn=wn(),En={value:0},Dn={value:1},On={value:new c(0,0,0,0)};function kn(e,t=[]){let n=0,r=Dn.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3){let t=Math.floor((i.x-e.x)/2)+r,a=Math.floor((i.z-e.z)/2)+r,o=a===-1?t:a===6?6+t:t===-1?12+a:18+a;n|=1<<o;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?On.value.set(e.x/2,e.y/2,e.z/2,n):On.value.w=0,n}var An={value:new c},jn={value:new h};function Mn(e,t){!e||!t?An.value.w=0:(An.value.set(e.x/2,e.y/2,e.z/2,1),jn.value.set(t))}var Nn=`
${Qt}
uniform float grid, harvestStyle, harvestClock, harvestVisible;
uniform sampler2D harvestField;
uniform sampler2D siteCorners;
uniform float siteVisible, siteClock;
uniform vec4 cursorPad, shore;
uniform float shoreSize;
uniform vec3 cursorHue, siteMint, siteAmber, siteLost, siteDamage;

void castFloorLight(inout vec3 lit, vec2 p, float shelf) {
  if(siteVisible + cursorPad.w + shore.w < .5) return;
  vec2 du=fwidth(p);
  float aa=clamp(max(du.x,du.y)*.58,.005,.044);
  if(shore.w>.5 && abs(shelf-shore.y)<.03) {
    vec2 v=p-shore.xz;
    vec2 cell=floor(v)+shoreSize;
    vec2 side=step(vec2(shoreSize),abs(v));
    if(max(abs(v.x),abs(v.y))<shoreSize+1. && side.x+side.y==1.) {
      float index=cell.x+1.+4.*(cell.y+1.);
      if(shoreSize>1.)index=cell.y<0.?cell.x:cell.y>=6.?6.+cell.x:cell.x<0.?12.+cell.y:18.+cell.y;
      float bit=exp2(index);
      if(mod(floor(shore.w/bit),2.)>.5) {
        // Four soft brackets, not a second selection ring. The hover
        // cursor takes over as soon as the player picks a pad.
        vec2 a=abs(fract(v)-.5);
        float edge=max(a.x,a.y);
        float foot=smoothstep(.15-aa,.24+aa,min(a.x,a.y));
        float corner=foot*(1.-smoothstep(.013-aa,.033+aa,abs(edge-.36)));
        float fill=1.-smoothstep(.28,.44,edge);
        float idle=cursorPad.w>.5 && length(p-cursorPad.xz)<.71 ? 0. : 1.;
        GUIDE_STROKE(idle*corner);
        lit=mix(lit,vec3(.245,1.19,1.24),idle*(.056*fill+.69*corner));
      }
    }
  }
  if(siteVisible>.5) {
    vec2 k=floor(p+.5);
    vec4 codes=floor(texture2D(siteCorners,(k+.5)/vec2(${U}.,${Cn}.))*255.+.5);
    // Reject a different shelf, even a blade overlapping a lower ledge.
    vec4 tier=(mod(codes,16.)-1.)*${Ce};
    codes*=step(abs(tier-shelf),vec4(.03));
    if(dot(codes,vec4(1.))>0.) {
      vec2 q=p-k;
      if(q.x<0.) codes=codes.yxwz;
      if(q.y<0.) codes=codes.zwxy;
      // Our cell first, then the closer of the two edge neighbours,
      // then the diagonally opposite one.
      vec2 side=step(vec2(0.),q)-.5;
      float code=codes.r;
      if(code<.5) {
        if(codes.g>.5 && (codes.b<.5 || abs(q.x)<abs(q.y))) {
          side.x=-side.x; code=codes.g;
        } else if(codes.b>.5) {
          side.y=-side.y; code=codes.b;
        } else {
          side=-side; code=codes.a;
        }
      }
      vec2 v=q-side;
      vec2 a=abs(v);
      // A softly focused reticle projected through the pile, with no solid
      // backing. Broaden the strokes at strategy distance instead of letting
      // the dots beat against pixel centres when the camera moves.
      float edge=length(max(a-.387,vec2(0.)))-.124;
      float corner=smoothstep(.285,.39,min(a.x,a.y));
      float tangent=a.x>a.y?v.y:v.x;
      float tick=abs(fract(tangent*5.+.5)-.5);
      float dots=1.-smoothstep(.115-aa*2.,.18+aa*2.,tick);
      float farView=smoothstep(.015,.039,aa);
      float building=step(128.,code);
      vec3 hue=code>=128.?siteMint:code>=64.?siteDamage:code>=32.?siteLost:siteAmber;
      float line=1.-smoothstep(.018-aa*.5,.030+aa,abs(edge));
      float bloom=1.-smoothstep(.018,.119+aa,abs(edge));
      float pulse=building*(.5+.5*cos((v.x+v.y)*7.-siteClock*3.1));
      float weight=mix(.19+.76*mix(dots,.52,farView),.71+.20*pulse,building);
      weight=mix(weight,1.,corner);
      float nap=.84+.24*smoothstep(.27,.65,dot(lit,vec3(.33,.56,.11)));
      // Retain some luminance contrast where amber lands on sunlit grass.
      GUIDE_STROKE(line);
      lit*=1.-bloom*.24;
      lit+=hue*bloom*(.08+.21*weight);
      lit=mix(lit,nap*mix(hue,vec3(1.),.14*corner+.12*pulse)*1.48,line*weight*.89);
    }
  }
  if(cursorPad.w>.5 && abs(shelf-cursorPad.y)<.04) {
    float radius=abs(length(p-cursorPad.xz)-.466);
    float ring=1.-smoothstep(.033-aa,.049+aa,radius);
    GUIDE_STROKE(ring);
    lit+=cursorHue*(1.-smoothstep(.03,.121,radius))*.23;
    lit=mix(lit,cursorHue*1.14,.77*ring);
  }
}
`;function Pn(e,t=!1,n=!1){Object.assign(e.uniforms,{grid:xn,harvestField:en,harvestStyle:rn,harvestClock:an,harvestVisible:tn,...Ft,siteCorners:{value:Tn.texture},siteVisible:Tn.visible,siteClock:En,siteMint:{value:A.building},siteAmber:{value:A.queued},cursorPad:An,cursorHue:jn,shore:On,shoreSize:Dn,siteLost:{value:A.offline},siteDamage:{value:A.damage}}),n&&Object.assign(e.uniforms,{surveyInk:ut,surveyShape:dt});let r=n&&!t?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=(n?Nn.replace(`codes*=step(abs(tier-shelf),vec4(.03));`,``).replace(`abs(shelf-cursorPad.y)<.04`,`abs(shelf-cursorPad.y)<.28`)+pt:Nn)+e.fragmentShader.replace(r,`
      ${r}
      float shelf=${t?`rootY`:`here.y`};
      vec2 receiver=here.xz;
      ${t?`
        if(grid+harvestVisible+planVisible+siteVisible+cursorPad.w+shore.w+gateLink.z>.5) {
          vec3 ray=vViewPosition*mat3(viewMatrix);
          receiver-=ray.xz*(.923*clamp(here.y-shelf,0.,.20)/max(ray.y,.25*length(ray)));
        }
      `:``}
      if(grid+harvestVisible+planVisible>.5) {
        vec2 p=receiver;
        vec2 a=abs(fract(p-.5)-.5)/max(fwidth(p),vec2(.0001));
        float line=1.-smoothstep(.1,1.,min(a.x,a.y));
        GUIDE_STROKE(grid*line);
        diffuseColor.rgb*=1.-grid*line*(shelf==0.?.22:.14);
        if(harvestVisible>.5 || (planVisible>.5 && rangeCount==0)) {
          ${bn}
        }
      }
    `).replace(`#include <opaque_fragment>`,`
      ${n?`paintBuildSurvey(outgoingLight, here); if(shelf>=.04)`:``}castFloorLight(outgoingLight, receiver, shelf);
      if(shelf>=-.01)paintRange(outgoingLight,receiver);
      #include <opaque_fragment>
    `),at.project?.(e)}var W=(e,t=.43,n=.17)=>new l({color:e,roughness:t,metalness:n}),G=W(`#fff4df`),K=W(`#c9c4b8`),Fn=W(`#dc443a`),In=W(`#922d2a`),q=W(`#ff9c33`),J=W(`#ffc269`),Y=W(`#374857`,.47,.26),X=W(`#23364e`,.38,.22),Ln=W(`#2469be`,.29,.34),Rn=W(`#4caffb`,.34,.2);Ln.emissive.setHex(469856);var Z=new l({color:`#ffbb42`,emissive:`#ff8d0e`,emissiveIntensity:1.04}),zn=new l({color:`#76f5d2`,emissive:`#43d7a4`,emissiveIntensity:.75}),Bn=new h(`#ffb344`),Vn=.54,Q=1.08,$=-.8,Hn=new l({vertexColors:!0,roughness:.43,metalness:.17}),Un=.33,Wn=1.04,Gn=`Dockrunner jet `;function Kn(e){let t=_.smootherstep(e,2.52,3.57),n=_.smootherstep(e,3.42,4.35),r=_.smootherstep(e,3.55,4.32);return{arm:1.067*t,travel:Un+Wn*n,height:.64+.57*r,pitch:-.14*r}}function qn(e,t,n,r=0){let i=_.smootherstep(n,3.68,4.42);e.position.y=1.06-.45*_.smootherstep(n,3.55,4.32),e.rotation.x=-.44*(1-i)-.2*r,e.rotation.z=(t===0?-1:1)*(.18*(1-i)+.035*i)-.13*r}var Jn=2.49,Yn=.2,Xn=[-1,1].flatMap(e=>[-1,1].map(t=>{let n=e*Math.SQRT1_2,r=t*Math.SQRT1_2,i=e*Jn,a=t*Jn;return{x:i,z:a,dx:n,dz:r,tip:{x:(i+n*Yn)*Se,y:Vn*Se,z:(a+r*Yn)*Se}}}));function Zn(e,t){let n=1/0,r=Xn[0].tip;for(let{tip:i}of Xn){let a=(e-i.x)**2+(t-i.z)**2;a<n&&(n=a,r=i)}return r}function Qn(e){let t=new Map;function n(e,n,r=0,i=0,a=0,c=0,u=0,d=0){let f=e.index?e.toNonIndexed():e;if(f!==e&&e.dispose(),(c||u||d)&&f.applyMatrix4(new o().makeRotationFromEuler(new s(c,u,d))),f.translate(r,i,a),n instanceof l&&n!==Ln&&n!==Z&&n!==zn){let e=new Float32Array(f.attributes.position.count*3);for(let t=0;t<e.length;t+=3)n.color.toArray(e,t);f.setAttribute(`color`,new he(e,3)),n=Hn}let p=t.get(n);p?p.push(f):t.set(n,[f])}return{box:(e,t,r,i,a=0,o=0,s=0,c=0,l=0,u=0)=>n(new xe(e,t,r,1,Math.min(.15,.23*Math.min(e,t,r))),i,a,o,s,c,l,u),cylinder:(e,t,i,a,o=0,s=0,c=0,l=0,u=0,d=0)=>n(new r(e,t,i,16),a,o,s,c,l,u,d),add:n,finish:()=>{for(let[n,r]of t){let t=r.length===1?r[0]:He(r);if(r.length>1)for(let e of r)e.dispose();let a=new i(t,n);a.castShadow=a.receiveShadow=!0,e.add(a)}}}}function $n(e){let n=e.map(({z:e,w:t,bottom:n,top:r})=>{let i=r-n;return[[-.63*t,n,e],[.63*t,n,e],[t,n+.32*i,e],[.95*t,r-.24*i,e],[.62*t,r,e],[-.62*t,r,e],[-.95*t,r-.24*i,e],[-t,n+.32*i,e]]}),r=[],i=[];function a(e,t,n){r.push(...e,...t,...n),i.push(e[0],e[2],t[0],t[2],n[0],n[2])}for(let e=0;e<n.length-1;e++)for(let t=0;t<8;t++){let r=n[e],i=n[e+1],o=(t+1)%8;a(r[t],r[o],i[t]),a(r[o],i[o],i[t])}let o=n[0],s=n.at(-1);for(let e=1;e<7;e++)a(o[0],o[e+1],o[e]),a(s[0],s[e],s[e+1]);let c=new se;return c.setAttribute(`position`,new t(r,3)),c.setAttribute(`uv`,new t(i,2)),c.computeVertexNormals(),c}function er(e,t){e.scale.setScalar(Se),t.name=`Dockrunner command ship`;let n=Qn(e);n.box(5.18,.37,5.18,Y,0,.185),n.box(5.04,.34,4.96,Fn,0,.43),n.box(3.43,.22,4.63,K,0,.64,.04),n.box(2.46,.08,4.62,X,0,.773,.07),n.box(.66,.34,1.26,Y,0,.973,.89),n.box(.43,.11,.08,J,0,1.012,1.51);for(let e of[-.9,.9])n.box(.34,.18,4.22,Y,e,.8,.24),n.box(.135,.035,3.95,J,e,.91,.24),n.box(.06,.018,2.86,Z,e,.933,.3);for(let e of[-1,1]){let t=e*2.08;n.box(.81,.4,3.36,In,t,.66,.65),n.box(.66,.24,2.77,Y,t,.88,.57),n.box(.75,.37,.45,G,t,.84,2.09),n.box(.54,.17,.13,Z,t,1.05,2.22),n.box(.72,1.81,1.16,K,t,1.5,-1.74),n.box(.79,.85,1.25,Y,t,1.87,-1.74),n.box(.71,.81,1.03,G,t,2.57,-1.82,-.12),n.box(.46,.19,.59,Y,t,3,-1.81);for(let t of[-1.57,-1.91])n.box(.08,.47,.14,Z,e*2.48,1.9,t);n.cylinder(.48,.48,.73,Y,t,Q,$,0,0,Math.PI/2),n.cylinder(.35,.35,.13,J,e*2.46,Q,$,0,0,Math.PI/2),n.cylinder(.22,.22,.11,X,e*2.52,Q,$,0,0,Math.PI/2)}let a=-1.87;n.box(2.42,1.23,1.31,X,0,1.33,a),n.box(2.16,.83,.14,K,0,1.38,-1.19);for(let e of[1.18,1.42,1.66])n.box(1.33,.115,.16,Y,0,e,-1.16);n.cylinder(.91,.97,.45,Y,0,2.12,a),n.cylinder(.84,.93,.12,J,0,2.39,a),n.cylinder(.88,.9,.16,Y,0,3.53,a),n.cylinder(.66,.74,.19,K,0,3.7,a),n.box(.93,.38,.55,Y,0,3.8,a),n.box(.58,.14,.59,Z,0,3.83,a),n.box(.5,.07,.29,J,0,4.01,a);for(let e of[-1,1]){let t=new ue([[.4,3.82],[.96,3.82],[1.29,3.6],[1.35,3.26],[1.35,1.62]].map(([t,n])=>new m(t*e,n,a)));n.add(new oe(t,16,.146,10,!1),J),n.box(.41,.7,.58,Y,e*1.35,1.85,a);for(let t of[2.28,3.04])n.cylinder(.196,.196,.16,K,e*1.35,t,a);n.cylinder(.18,.18,.13,G,e*.59,3.82,a,0,0,Math.PI/2),n.box(.095,1.11,.15,J,e*.72,2.94,-1.53)}for(let e of Xn){let t=Math.atan2(e.dx,e.dz),r=(r,i,a,o,s,c,l,u=0)=>{let d=new m(s,c,l).applyAxisAngle(new m(0,1,0),t);n.box(r,i,a,o,e.x+d.x,Vn+d.y,e.z+d.z,0,t,u)};r(.72,.61,.41,G,0,0,-.106),r(.59,.43,.12,Y,0,0,.112),r(.42,.33,.06,X,0,0,.174),r(.24,.041,.19,zn,0,.287,-.045),r(.21,.065,.027,zn,0,0,.192)}n.box(.94,.09,.26,Y,0,.62,2.38),n.finish();let s=new i(new r(.8,.8,1.04,24),Z);s.position.set(0,2.95,a),s.receiveShadow=!0,e.add(s);let c=[-1,1].map(t=>{let n=new d;n.name=`Dockrunner cradle arm`,n.position.set(t*2.08,Q,$),e.add(n);let r=Qn(n);r.box(.72,2.17,.73,In,0,.86,.48,.49),r.box(.77,1.7,.69,Fn,0,1.11,.6,.49),r.box(.81,.68,.78,Fn,0,1.78,.98,.46),r.cylinder(.27,.27,.87,Y,0,1.78,.98,0,0,Math.PI/2),r.cylinder(.17,.17,.9,K,0,1.78,.98,0,0,Math.PI/2),r.finish();let i=new d;i.name=`Dockrunner sliding sleeve`,e.add(i);let a=Qn(i);a.box(.62,.42,1,In,0,-.054,.5),a.box(.71,.46,.88,Fn,0,.072,.44),a.box(.19,.035,.23,In,0,.306,.23),a.box(.105,.04,.16,Y,0,.315,.23);for(let e of[.61,.71])a.box(.51,.04,.049,G,0,.31,e);return a.finish(),{arm:n,sleeve:i}}),l=Qn(t);l.add($n([{z:-1.3,w:.95,bottom:.83,top:1.91},{z:-1.18,w:1.32,bottom:.65,top:2.17},{z:-.44,w:1.44,bottom:.65,top:2.32},{z:.33,w:1.43,bottom:.67,top:2.18},{z:1.05,w:1.23,bottom:.7,top:1.67},{z:1.75,w:.97,bottom:.81,top:1.35},{z:1.9,w:.66,bottom:.91,top:1.25}]),G),l.add($n([{z:-.36,w:1.12,bottom:1.96,top:2.315},{z:.4,w:1.13,bottom:1.83,top:2.232},{z:1.025,w:.95,bottom:1.565,top:1.84},{z:1.155,w:.825,bottom:1.49,top:1.64}]),Ln),l.box(.105,.026,.68,Rn,-.42,2.11,.58,.575),l.add($n([{z:-1.28,w:.85,bottom:1.75,top:2.005},{z:-.89,w:1.026,bottom:1.97,top:2.371},{z:-.33,w:.95,bottom:2.04,top:2.414},{z:.29,w:.81,bottom:1.97,top:2.286}]),q);for(let e of[-1,1]){let t=e*1.16;l.box(.31,.28,1.95,q,t,1.2,.03,.105,e*.155),l.box(.24,.56,.87,q,e*1.38,1.34,-.67,0,e*.09),l.box(.05,.2,.55,X,e*1.515,1.37,-.67,0,e*.09),l.box(.77,.54,.49,X,e*.392,1.1,1.79,.035,-e*.11),l.box(.29,.4,.87,q,e*1.22,1.27,.64,.22,-e*.22),l.box(.46,.046,.16,G,e*.34,2.387,-.22,.1)}l.box(.73,.18,1.02,Y,0,.59,.53),l.box(1.37,.44,.28,X,0,1.09,1.82),l.finish();let u=[-1,1].map((e,n)=>{let r=new d;r.name=Gn+n,r.position.set(e*.78,.61,-.3),t.add(r);let i=Qn(r);return i.cylinder(.38,.47,.22,Y,0,-.015),i.cylinder(.45,.43,.35,K,0,-.23),i.cylinder(.465,.48,.12,q,0,-.43),i.cylinder(.337,.335,.043,Z,0,-.509),i.cylinder(.215,.215,.047,X,0,-.524),i.finish(),r}),f=e=>{let n=Kn(e);t.position.set(0,n.height,n.travel),t.rotation.x=n.pitch;for(let{arm:e,sleeve:t}of c){e.rotation.x=n.arm;let r=Math.cos(n.arm),i=Math.sin(n.arm);t.position.set(e.position.x,Q+1.78*r-.98*i,$+1.78*i+.98*r);let a=t.position.y-1.1,o=2.1-t.position.z;t.rotation.x=Math.atan2(a,o),t.scale.z=Math.hypot(a,o)}u.forEach((t,n)=>qn(t,n,e))},p=new le(new fe(.23,.042,.17),new te({color:0xffffff}),3);p.name=`Dockrunner dispatch gauge`;let ee=new o,ne=new h(`#aaffde`),re=new h(`#274655`);for(let e=0;e<3;e++)p.setMatrixAt(e,ee.makeTranslation((e-1)*.28,.683,2.38));p.visible=!1,e.add(p);let ie=-1;function ae(e,t){if(p.visible=!!e,!e)return;let n=t?3:Math.min(3,Math.floor(e.progress*3+1e-6));if(n!==ie){ie=n;for(let e=0;e<3;e++)p.setColorAt(e,e<n?ne:re);p.instanceColor.needsUpdate=!0}}return f(0),{lamp:s,pose:f,setLaunch:ae}}export{A,zt as C,_t as D,Yt as E,at as F,it as I,Ke as L,bt as M,ct as N,gt as O,ft as P,Ue as R,Xt as S,Jt as T,on as _,Kn as a,$t as b,Mn as c,Sn as d,En as f,hn as g,_n as h,Zn as i,Ct as j,ht as k,kn as l,nn as m,er as n,qn as o,Tn as p,Bn as r,xn as s,Gn as t,Pn as u,gn as v,It as w,Kt as x,Wt as y};