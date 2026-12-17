import{At as e,Cr as t,Dr as n,Et as r,Gn as i,H as a,Ir as o,J as s,L as c,Lr as l,Lt as u,O as d,Or as f,Ot as p,Rr as m,T as ee,U as te,Ur as ne,Yn as re,Yt as ie,_ as h,_t as ae,at as g,c as oe,et as se,ft as ce,kt as _,l as le,ln as ue,m as de,nt as fe,rr as pe,s as me,tt as he,u as ge,ur as _e,zt as ve}from"./three.core-CEy7EBSR.js";import{i as ye,r as be}from"./three.module-BFX8vMDv.js";import{t as xe}from"./RoundedBoxGeometry-woj28LFr.js";import{f as Se}from"./surface-C9_i2PwL.js";import{i as Ce,n as we}from"./headquarters-CTFghMrd.js";import{t as v}from"./world-BQ_UR_Jy.js";import{A as Te,D as Ee,E as De,F as Oe,G as ke,I as Ae,L as je,M as Me,W as Ne,_ as Pe,c as y,d as Fe,f as Ie,j as Le,k as Re,m as ze,o as b,p as Be,s as x,t as Ve,w as He}from"./variant-network-acQ0lRym.js";import{g as Ue,p as We}from"./sky-BIAycihT.js";import{n as Ge}from"./BufferGeometryUtils-fteRzKw8.js";ye.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new o},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},be.line={uniforms:n.merge([ye.common,ye.fog,ye.line]),vertexShader:`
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
		`};var Ke=class extends pe{constructor(e){super({type:`LineMaterial`,uniforms:n.clone(be.line.uniforms),vertexShader:be.line.vertexShader,fragmentShader:be.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},qe=new me,Je=new l,Ye=class extends se{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new a([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new a([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new he(t,6,1);return this.setAttribute(`instanceStart`,new g(n,3,0)),this.setAttribute(`instanceEnd`,new g(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new he(t,6,1);return this.setAttribute(`instanceColorStart`,new g(n,3,0)),this.setAttribute(`instanceColorEnd`,new g(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ne(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new me);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),qe.setFromBufferAttribute(t),this.boundingBox.union(qe))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _e),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)Je.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(Je)),Je.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(Je));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}},Xe=new m,Ze=new l,Qe=new l,S=new m,C=new m,w=new m,$e=new l,et=new p,T=new ce,tt=new l,nt=new me,rt=new _e,E=new m,D,O;function it(e,t,n){return E.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),E.multiplyScalar(1/E.w),E.x=O/n.width,E.y=O/n.height,E.applyMatrix4(e.projectionMatrixInverse),E.multiplyScalar(1/E.w),Math.abs(Math.max(E.x,E.y))}function at(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){T.start.fromBufferAttribute(i,r),T.end.fromBufferAttribute(a,r),T.applyMatrix4(n);let o=new l,s=new l;D.distanceSqToSegment(T.start,T.end,s,o),s.distanceTo(o)<O*.5&&t.push({point:s,pointOnLine:o,distance:D.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function ot(e,t,n){let i=t.projectionMatrix,a=e.material.resolution,o=e.matrixWorld,s=e.geometry,c=s.attributes.instanceStart,u=s.attributes.instanceEnd,d=Math.min(s.instanceCount,c.count),f=-t.near;D.at(1,w),w.w=1,w.applyMatrix4(t.matrixWorldInverse),w.applyMatrix4(i),w.multiplyScalar(1/w.w),w.x*=a.x/2,w.y*=a.y/2,w.z=0,$e.copy(w),et.multiplyMatrices(t.matrixWorldInverse,o);for(let t=0,s=d;t<s;t++){if(S.fromBufferAttribute(c,t),C.fromBufferAttribute(u,t),S.w=1,C.w=1,S.applyMatrix4(et),C.applyMatrix4(et),S.z>f&&C.z>f)continue;if(S.z>f){let e=S.z-C.z,t=(S.z-f)/e;S.lerp(C,t)}else if(C.z>f){let e=C.z-S.z,t=(C.z-f)/e;C.lerp(S,t)}S.applyMatrix4(i),C.applyMatrix4(i),S.multiplyScalar(1/S.w),C.multiplyScalar(1/C.w),S.x*=a.x/2,S.y*=a.y/2,C.x*=a.x/2,C.y*=a.y/2,T.start.copy(S),T.start.z=0,T.end.copy(C),T.end.z=0;let s=T.closestPointToPointParameter($e,!0);T.at(s,tt);let d=r.lerp(S.z,C.z,s),p=d>=-1&&d<=1,m=$e.distanceTo(tt)<O*.5;if(p&&m){T.start.fromBufferAttribute(c,t),T.end.fromBufferAttribute(u,t),T.start.applyMatrix4(o),T.end.applyMatrix4(o);let r=new l,i=new l;D.distanceSqToSegment(T.start,T.end,i,r),n.push({point:i,pointOnLine:r,distance:D.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var st=class extends _{constructor(e=new Ye,t=new Ke({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)Ze.fromBufferAttribute(t,e),Qe.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+Ze.distanceTo(Qe);let i=new he(r,2,1);return e.setAttribute(`instanceDistanceStart`,new g(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new g(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;D=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;O=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),rt.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?O*.5:it(r,Math.max(r.near,rt.distanceToPoint(D.origin)),s.resolution),rt.radius+=c,D.intersectsSphere(rt)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),nt.copy(o.boundingBox).applyMatrix4(a);let l;l=n?O*.5:it(r,Math.max(r.near,nt.distanceToPoint(D.origin)),s.resolution),nt.expandByScalar(l),D.intersectsBox(nt)!==!1&&(n?at(this,t):ot(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Xe),this.material.uniforms.resolution.value.set(Xe.z,Xe.w))}},ct={},lt=new Map;function ut(e,t=0){let n=Oe(e),r=De(e,t),i=e+`:`+(e===`bloom`||e===`foundry`||e===`belt`?t:e===`heliport`||n||r?t%2:0),a=lt.get(i);if(a)return a;let o=[],s=Le(e);for(let i=0;i<b;i++){let a=Be(i)-(s||n&&t%2==1||r&&r.w%2==0?1:0),c=ze(i)-(s||n&&t%2==0||r&&r.d%2==0?1:0),l=Pe(e,a,c,0,[],()=>!1,t);if(l.reason||l.pad?.x!==a||l.pad.z!==c)continue;let u=He(e,a,c,t),d=Ee(e)?Te(e,a,c,t):e===`heliport`?ke(a,c,t):n?je(a,c,t):s?Me(a,c):[{x:a,z:c}];o.push({i,foot:d.map(e=>Ie(e.x,e.z)),ink:u&&u.high-u.low>.045?2:1})}return lt.set(i,o),o}function dt(e,t,n,r){let i=new Uint8Array(b);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<y*2&&t.z<x*2&&(i[Ie(t.x,t.z)]=1);let a=new Int8Array(b),o=new Uint8Array(b),s=0,c=0;for(let{i:n,foot:l,ink:u}of ut(e,t))l.some(e=>i[e]||(a[e]||=r(Be(e),ze(e))?1:-1)===1)||(o[n]=u,s++,u===2&&c++);return{field:o,available:s,leveling:c,dots:Le(e)||e===`heliport`||Oe(e)||Ee(e)}}var ft=new Uint8Array(b),k=new d(ft,y,x,i,f);k.minFilter=k.magFilter=ve,k.generateMipmaps=!1,k.needsUpdate=!0;var pt={value:k},mt={value:0};function ht(e,t,n=0){let r=t?De(t,n):null;if(mt.value=e?r?r.w%2?r.d%2?2:4:r.d%2?5:3:e.dots?t===`heliport`?2:Oe(t??``)?4+n%2:3:1:0,e)for(let t=0;t<b;t++){let n=e.field[t]*105;if(ft[t]!==n){for(let n=t;n<b;n++)ft[n]=e.field[n]*105;k.needsUpdate=!0;break}}}var gt=`
uniform sampler2D surveyInk;
uniform float surveyShape;
void paintBuildSurvey(inout vec3 lit,vec3 world){
  if(surveyShape<.5||world.y<.04)return;
  vec2 p=world.xz;
  vec2 extent=vec2(${y}.,${x}.);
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
`,A={none:0,starved:1,offline:2,paused:3,waiting:4,dry:5},_t=class{critical=!1;building=!1;starving=!1;offline=!1;paused=!1;speed=1;waiting=!1;dry=!1;read(e,t,n){this.critical=e.health>0&&e.health<.3,this.building=e.progress<1,this.starving=!!e.starved,this.offline=!e.online,this.paused=e.mode===`hold`||n===`off`,this.dry=t===`offline`&&e.online,this.waiting=t===`queued`,this.speed=this.offline||this.paused?0:We(e)}showBuild(e){return this.building&&(e||!this.critical&&!this.starving)}dial(e,t){if(e.x=e.y=e.z=A.none,this.critical&&!t||this.building&&!this.starving)return!1;if(this.starving&&(e.x=A.starved),this.offline||this.dry){let n=this.offline?A.offline:A.dry;e.x?t&&(e.y=n):e.x=n}return this.paused&&(e.x?t&&!e.y?e.y=A.paused:t&&(e.z=A.paused):e.x=A.paused),!e.x&&this.waiting&&(e.x=A.waiting),!!e.x}lamp(e){if(!this.building&&(this.offline||this.starving)){if(this.offline)e.color.setHex(2701129),e.emissiveIntensity=0;else{let t=Math.max(e.color.r,e.color.g,e.color.b);t>.21&&e.color.multiplyScalar(.21/t),e.emissiveIntensity=Math.min(e.emissiveIntensity,.025)}}}},j={queued:new h(`#ffc367`),building:new h(`#71f6e1`),powered:new h(`#5ed3b3`),offline:new h(`#abc5e2`),damage:new h(`#ff866a`),starved:new h(`#e3e9f1`)},vt=new h(`#fff4bf`);function yt(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var bt=new ie(1,1),xt=`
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
`,St=`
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
    vec3 hue=glyph==${A.starved}.?vec3(.78,.84,.94):
             glyph==${A.offline}.?vec3(.38,.65,1.):
             glyph==${A.dry}.?vec3(.08,.74,.85):vec3(1.,.60,.13);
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
    if(glyph==${A.waiting}.) {
      // The unfilled arcs and three dots are still legible with motion off.
      accent=.11+.89*soft(.134-abs(fract(arc*4.+.5)-.5),aa);
      vec2 dotAt=vec2(abs(p.x)-.132,p.y);
      icon=soft(min(r,length(dotAt))-.044-.008*wide,aa);
    }else if(glyph==${A.paused}.){
      icon=stroke(vec2(abs(p.x),p.y),vec2(.079,-.102),vec2(.079,.102),.046,aa);
    }else if(glyph==${A.dry}.){
      // An empty water feed can still have power. Draw a hollow drop.
      vec2 q=p+vec2(0.,.062);
      float drop=q.y<.065?length(q)-.136:.88*abs(q.x)+.48*q.y-.137;
      icon=soft(abs(drop)-.035,aa);
    }else if(glyph==${A.offline}.){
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
`;function Ct(e){let t={signs:{value:new l},lift:{value:0},raised:{value:0},delivered:{value:0}},n=new _(bt,new pe({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:xt,fragmentShader:St}));return ct.reserve?.(n.material),n.visible=!1,n.frustumCulled=!1,n.renderOrder=3,{badge:n,meter:t,height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08,state:new _t}}var wt={place:j.queued,ready:j.building,damage:j.damage,offline:j.offline,loss:j.damage},Tt=new re(.68,1.14,40);function Et(e){let t=new pe({uniforms:{tint:{value:wt[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),n=new _(Tt,t);return n.rotation.x=-Math.PI*.5,n}var Dt=`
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
`,M=new Uint8Array(b*4),N=new Uint8Array(b*4),Ot=new d(M,y,x),kt=new Float32Array(b*8),At=new d(kt,y*2,x,ue,te);for(let e of[Ot,At])e.minFilter=e.magFilter=ve,e.generateMipmaps=!1,e.needsUpdate=!0;var P={idle:0,pylon:1,place:2,selected:3,hover:4,view:5,invalid:6},F={round:0,cone:0,shield:1,field:2,close:3,roam:4,spot:5,repair:6,ring:7},jt={value:0},Mt={value:0},Nt={value:0},Pt={value:0},Ft={value:new m(0,0,0,0)},It={value:new l},Lt={value:new l},Rt={planVisible:jt,planField:{value:Ot},rangeAtlas:{value:At},rangeMode:Mt,rangeCount:Nt,rangeClock:Pt,rangeTarget:Ft,targetStatus:It,gateLink:Lt};function zt(e){e?Lt.value.set(e.x/2,e.z/2,6):Lt.value.set(0,0,0)}var Bt=32,Vt=.045;function Ht(e,t=0,n=0,r=-1,i=!0,a=!1){Ft.value.set((e?.x??0)/2,(e?.z??0)/2,t/2,n/2),It.value.set(r,+i,+a)}var I=`idle`,Ut=``,Wt=!1,L=0,R=[],Gt,Kt=()=>!Wt&&(I===`place`||I===`selected`||I===`hover`);function qt(e,t){Wt=t,L=Kt()?L+e:0,Pt.value=Kt()?L:-1}function Jt(e,t,n){(I!==e||Ut!==n)&&(L=0),Ut=n,I=e,R=t,jt.value=Number(e!==`idle`),Mt.value=P[e],Nt.value=t.length,qt(0,Wt)}function Yt(){Jt(`idle`,[],``)}function Xt(e){Gt=void 0;for(let t=0;t<e.length;t++)if(e[t]!==M[t]){M.set(e),Ot.needsUpdate=!0;break}}function Zt(e){Jt(`pylon`,[],``),Xt(e)}function Qt(e,t,n=``,r){if(!t.length){Yt();return}Jt(e,t,n);let i=t[0].hidden;if(e===`place`&&r){Mt.value=P.pylon;for(let e=0;e<r.length;e+=4)N[e]=r[e],N[e+1]=r[e+1],N[e+2]=0;for(let e of i)N[e*4+2]=255;Xt(N)}else if(e!==`view`&&Gt!==i){Gt=i,M.fill(0);for(let e of i)M[e*4+2]=255;Ot.needsUpdate=!0}let a=0,o=!1,s=e=>{let t=Math.fround(e);kt[a]!==t&&(kt[a]=t,o=!0),a++};for(let{kind:e,x:n,z:r,reach:i,facing:a,shape:o}of t)s(n/2),s(r/2),s(i/2),s(o.blind/2),s(a),s((o.width??0)*Ue*.5),s(o.type===`cone`&&!o.locked?(o.turn??0)*Ue:0),s(F[e===`bulwark`?`shield`:e===`shield`||e===`repair`?e:o.type]);o&&(At.needsUpdate=!0)}function $t(){let e=Nt.value,{x:t,y:n,z:r,w:i}=Ft.value;return{planVisible:jt.value,mode:I,count:e,reduced:Wt,animated:Kt(),elapsed:L,target:I===`selected`&&r>0?{x:t*2,z:n*2,radius:r*2,hunt:i*2,reload:It.value.x}:null,ring:0,wash:I===`view`?e:0,focus:I===`selected`||I===`place`?e:0,blind:R.filter(e=>e.shape.blind>0).length,strong:0,hidden:R[0]?.hidden.length??0,outline:I===`hover`?e:0,field:R.filter(e=>e.shape.type===`field`).length,ranges:R.map(({kind:e,x:t,z:n,reach:r,facing:i,shape:a})=>({kind:e,x:t,z:n,reach:r,facing:i,blind:a.blind,width:a.width??0,turn:a.type===`cone`&&!a.locked?a.turn??0:0}))}}var en=`
  if(rangeMode==${P.pylon}){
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
`,tn=`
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
${Dt}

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
      float phase=abs(fract(atan(v.x,v.y)*${Bt}./6.28318531)-.5);
      float dash=1.-smoothstep(.29-aa,.29+aa,phase);
      float width=max(${Vt},aa);
      float edge=(1.-smoothstep(width,width+aa*2.+.045,rim))*dash;
      float strip=(1.-smoothstep(width-aa,width+aa,rim))*dash;
      GUIDE_STROKE(edge);
      lit=mix(lit,vec3(.035,.025,.12),.78*edge);
      lit=mix(lit,vec3(1.18,.85,1.63),strip);
    }
  }
  if(rangeCount==0)return;
  bool view=rangeMode==${P.view}, hover=rangeMode==${P.hover}, invalid=rangeMode==${P.invalid};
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
    ivec2 cell=ivec2(2*(i%${y}),i/${y});
    vec4 site=texelFetch(rangeAtlas,cell,0);
    vec4 shape=texelFetch(rangeAtlas,cell+ivec2(1,0),0);
    vec2 v=p-site.xy;
    bool shield=shape.w==${F.shield}.;
    bool field=shape.w==${F.field}.||shape.w==${F.repair}.;
    bool roam=shape.w==${F.roam}.||shape.w==${F.repair}., spot=shape.w==${F.spot}.;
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
    float shade=texture2D(planField,p/vec2(${y}.,${x}.)).b;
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
        if(shape.w==${F.close}.)ripple+=.25*rangeCrest(travel-.26/period,d-blind,span,aa);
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
      else if(shape.w==${F.ring}.){
        if(gap<1.4)light=mortarDrops(angle+.92,gap,reach,aa);
        if(blind>0. && d-blind<1.4)light+=mortarDrops(.88-angle,d-blind,blind,aa);
      }else if(shape.w==${F.close}. && gap<2.3)light=waterCrests(angle,gap,reach,aa);
      else if(shape.w==${F.round}. && gap<2.5)light=pulseCrescents(angle,gap,reach,aa);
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
  if(rangeMode==${P.selected} && rangeTarget.z>0.){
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
`;function nn(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`|quarry-range-v3`,e.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,Rt),e.fragmentShader=tn+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      paintRange(outgoingLight,vBoxPos.xz/2.);
      #include <opaque_fragment>
    `),ct.project?.(e)}}var z=new Uint8Array(b*4),B=new d(z,y,x,ue,f);B.minFilter=B.magFilter=ae,B.generateMipmaps=!1,B.needsUpdate=!0;var rn={value:B},an={value:0},on=[`Claimed Turf`,`Survey Mesh`,`Signal Seeds`,`Stitched Border`],sn={value:0},cn={value:0};function ln(e){let t=on.indexOf(e);t>=0&&(sn.value=t)}var un=new Uint8Array(b),dn,V=new Uint8Array(b),fn=new Float32Array(b).fill(-10),H=new Float32Array(b).fill(-10),pn=1.8,U=0,mn=0,hn=new Uint8Array(b);function gn(e){let t=new Float32Array(b).fill(1/0);for(let n of e.nodes)if(Ve(n.kind)&&n.online&&n.progress===1)for(let e of Fe(n.x,n.z,n.kind))t[e]=Math.min(t[e],Math.hypot(Be(e)-n.x,ze(e)-n.z));return t}function _n(e,t){H[e]<-9&&mn++,H[e]=U+(Number.isFinite(t)?t:0)*.09,fn[e]=U}function vn(){if(!dn)return;let e=gn(dn);for(let t=0;t<b;t++)V[t]&&_n(t,e[t]);xn()}function yn(e){dn=e;let t=!1,n;for(let r=0;r<b;r++){let i=e.wetTiles[r];un[r]!==i&&(un[r]=i,t=!0);let a=e.claimedTiles[r];V[r]!==a&&(a&&U-fn[r]>pn&&_n(r,(n??=gn(e))[r]),!a&&H[r]>-9&&(H[r]=-10,mn--),V[r]=a,t=!0)}t&&xn()}function bn(e){U+=e,cn.value=U,mn>0&&xn()}function xn(){an.value=Number(V.includes(1)||hn.includes(1));for(let e=0;e<b;e++){let t=U-H[e],n=e*4,r=.83;H[e]>-9&&t>=r&&(H[e]=-10,mn--),z[n]=V[e]*255,z[n+1]=hn[e]*255,z[n+2]=V[e]&&t>=0&&t<r?Math.round(255*Math.sin(t/r*Math.PI)**1.65):0,z[n+3]=un[e]*255}B.needsUpdate=!0}var Sn={warmth:`vec3 warm=turf*vec3(1.34,1.10,.64)+vec3(.118,.045,.009);
          turf=mix(turf,warm,area*.72);`,survey:`turf=mix(turf,vec3(.67,.77,.25),area*.14);`,seed:`turf=mix(turf,turf*vec3(1.18,1.075,.73)+vec3(.035,.025,0.),area*.58);`,pulse:`turf+=vec3(.119,.083,.012)*glint*area;`},Cn=`
      // Visuals are filtered in world space; all four share one authoritative mask.
      vec2 sizeClaim=vec2(${y}.0,${x}.0);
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
          ${Sn.warmth}
          turf=mix(turf,amber,outline*.23);
          ${Sn.pulse}
        } else if(harvestStyle<1.5){
          // Matte chalk grid, with brighter corner pins and a sweep on capture.
          ${Sn.survey}
          turf=mix(turf,vec3(.84,.9,.48),gridInk*area*.27);
          turf=mix(turf,amber,tipMarks*outline*.76+outline*.11);
          float scan=sin(p.y*4.8+harvestClock*3.1)*.5+.5;
          turf+=vec3(.28,.28,.09)*area*gridInk*pow(scan,9.)*glint;
        } else if(harvestStyle<2.5){
          // Orderly ground-level seeds, not airborne particles; a wider traveling pulse.
          ${Sn.seed}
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
        ${en}
        diffuseColor.rgb=turf;
      }
`,wn={value:1},Tn=e=>{wn.value=+e},W=v.cols+1,En=v.rows+1;function Dn(){let e=new Uint8Array(W*En*4),t=new Uint8Array(e.length),n=new d(e,W,En);n.generateMipmaps=!1,n.needsUpdate=!0;let r={value:0},i=!1;function a({x:e,y:n,z:r},a){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=v.cols||s<0||s>=v.rows||n<0)return;let c=4*(s*W+o),l=a===`damage`?64:a===`offline`?32:a===`building`?128:0,u=1+Math.round(n/(2*Se))+l;t[c]=t[c+4+1]=t[c+W*4+2]=t[c+(W+1)*4+3]=u,i=!0}function o(){if(i||r.value){r.value=Number(i);for(let r=0;r<e.length;r++)if(e[r]!==t[r]){e.set(t),n.needsUpdate=!0;break}t.fill(0),i=!1}}return{texture:n,visible:r,stamp:a,finish:o}}var On=Dn(),kn={value:0},An={value:1},jn={value:new m(0,0,0,0)};function Mn(e,t=[]){let n=0,r=An.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3){let t=Math.floor((i.x-e.x)/2)+r,a=Math.floor((i.z-e.z)/2)+r,o=a===-1?t:a===6?6+t:t===-1?12+a:18+a;n|=1<<o;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?jn.value.set(e.x/2,e.y/2,e.z/2,n):jn.value.w=0,n}var Nn={value:new m},Pn={value:new h};function Fn(e,t){!e||!t?Nn.value.w=0:(Nn.value.set(e.x/2,e.y/2,e.z/2,1),Pn.value.set(t))}var In=`
${tn}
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
    vec4 codes=floor(texture2D(siteCorners,(k+.5)/vec2(${W}.,${En}.))*255.+.5);
    // Reject a different shelf, even a blade overlapping a lower ledge.
    vec4 tier=(mod(codes,16.)-1.)*${Se};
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
`;function Ln(e,t=!1,n=!1){Object.assign(e.uniforms,{grid:wn,harvestField:rn,harvestStyle:sn,harvestClock:cn,harvestVisible:an,...Rt,siteCorners:{value:On.texture},siteVisible:On.visible,siteClock:kn,siteMint:{value:j.building},siteAmber:{value:j.queued},cursorPad:Nn,cursorHue:Pn,shore:jn,shoreSize:An,siteLost:{value:j.offline},siteDamage:{value:j.damage}}),n&&Object.assign(e.uniforms,{surveyInk:pt,surveyShape:mt});let r=n&&!t?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=(n?In.replace(`codes*=step(abs(tier-shelf),vec4(.03));`,``).replace(`abs(shelf-cursorPad.y)<.04`,`abs(shelf-cursorPad.y)<.28`)+gt:In)+e.fragmentShader.replace(r,`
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
          ${Cn}
        }
      }
    `).replace(`#include <opaque_fragment>`,`
      ${n?`paintBuildSurvey(outgoingLight, here); if(shelf>=.04)`:``}castFloorLight(outgoingLight, receiver, shelf);
      if(shelf>=-.01)paintRange(outgoingLight,receiver);
      #include <opaque_fragment>
    `),ct.project?.(e)}function Rn(e,t){if(e===`hq`)return{x:Ce,z:Ce};if(Ee(e))return Re(e,t);if(e===`heliport`)return Ne(t);if(Oe(e))return Ae(t);let n=Le(e)?2:1;return{x:n,z:n}}var zn=[new Map,new Map];function Bn(e,t=0){let n=zn[t%2],r=n.get(e);return r||(r=Rn(e,t),n.set(e,r)),r}function Vn(e){let t=Bn(e);return e===`hq`?1.26:.7+.06*(Math.max(t.x,t.z)-1)}var Hn=8,Un=class{lost=new Map;lastId=0;matrix=new p;fade=new h;mesh;constructor(e){let t=new pe({transparent:!0,depthWrite:!1,vertexShader:`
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
        }`}),n=this.mesh=new fe(new ie(2,2).rotateX(-Math.PI/2),t,v.cols*v.rows);n.count=0,n.visible=n.frustumCulled=!1,n.raycast=()=>{},n.name=`Lost foundations`,n.renderOrder=2,e.add(n)}set(e,t,n,r=!1){r&&(this.lost.clear(),this.lastId=0);for(let n of t??[]){if(n.id<=this.lastId||(this.lastId=n.id,n.kind===`pipe`))continue;let{x:t,y:r,z:i}=n,a=Bn(n.kind,n.rotation);this.lost.set(n.id,{x:t,y:r,z:i,halfX:a.x,halfZ:a.z,start:e-n.age+Vn(n.kind)})}let i=this.mesh;i.count=0;for(let[t,r]of this.lost){let a=e-r.start;a>=Hn||n.some(e=>{if(e.health<=0||e.motion)return!1;let t=Bn(e.kind,e.rotation);return Math.abs(e.x-r.x)<r.halfX+t.x&&Math.abs(e.z-r.z)<r.halfZ+t.z})?this.lost.delete(t):a<0||i.count>=i.instanceMatrix.count||(this.matrix.makeScale(r.halfX,1,r.halfZ).setPosition(r.x,r.y+.085,r.z),i.setMatrixAt(i.count,this.matrix),i.setColorAt(i.count++,this.fade.setScalar(Math.min(1,Hn-a))))}if(i.visible=i.count>0,i.visible)for(let e of[i.instanceMatrix,i.instanceColor])e.clearUpdateRanges(),e.addUpdateRange(0,i.count*e.itemSize),e.needsUpdate=!0}},G=(e,t=.43,n=.17)=>new u({color:e,roughness:t,metalness:n}),K=G(`#fff4df`),q=G(`#c9c4b8`),Wn=G(`#dc443a`),Gn=G(`#922d2a`),J=G(`#ff9c33`),Y=G(`#ffc269`),X=G(`#374857`,.47,.26),Z=G(`#23364e`,.38,.22),Kn=G(`#2469be`,.29,.34),qn=G(`#4caffb`,.34,.2);Kn.emissive.setHex(469856);var Q=new u({color:`#ffbb42`,emissive:`#ff8d0e`,emissiveIntensity:1.04}),Jn=new u({color:`#76f5d2`,emissive:`#43d7a4`,emissiveIntensity:.75}),Yn=new h(`#ffb344`),Xn=.54,Zn=1.08,Qn=-.8,$n=new u({vertexColors:!0,roughness:.43,metalness:.17}),er=.33,tr=1.04,nr=`Dockrunner jet `;function rr(e){let t=r.smootherstep(e,2.52,3.57),n=r.smootherstep(e,3.42,4.35),i=r.smootherstep(e,3.55,4.32);return{arm:1.067*t,travel:er+tr*n,height:.64+.57*i,pitch:-.14*i}}function ir(e,t,n,i=0){let a=r.smootherstep(n,3.68,4.42);e.position.y=1.06-.45*r.smootherstep(n,3.55,4.32),e.rotation.x=-.44*(1-a)-.2*i,e.rotation.z=(t===0?-1:1)*(.18*(1-a)+.035*a)-.13*i}var ar=2.49,or=.2,sr=[-1,1].flatMap(e=>[-1,1].map(t=>{let n=e*Math.SQRT1_2,r=t*Math.SQRT1_2,i=e*ar,a=t*ar;return{x:i,z:a,dx:n,dz:r,tip:{x:(i+n*or)*we,y:Xn*we,z:(a+r*or)*we}}}));function cr(e,t){let n=1/0,r=sr[0].tip;for(let{tip:i}of sr){let a=(e-i.x)**2+(t-i.z)**2;a<n&&(n=a,r=i)}return r}function $(e){let t=new Map;function n(e,n,r=0,i=0,a=0,o=0,s=0,l=0){let d=e.index?e.toNonIndexed():e;if(d!==e&&e.dispose(),(o||s||l)&&d.applyMatrix4(new p().makeRotationFromEuler(new c(o,s,l))),d.translate(r,i,a),n instanceof u&&n!==Kn&&n!==Q&&n!==Jn){let e=new Float32Array(d.attributes.position.count*3);for(let t=0;t<e.length;t+=3)n.color.toArray(e,t);d.setAttribute(`color`,new le(e,3)),n=$n}let f=t.get(n);f?f.push(d):t.set(n,[d])}return{box:(e,t,r,i,a=0,o=0,s=0,c=0,l=0,u=0)=>n(new xe(e,t,r,1,Math.min(.15,.23*Math.min(e,t,r))),i,a,o,s,c,l,u),cylinder:(e,t,r,i,a=0,o=0,s=0,c=0,l=0,u=0)=>n(new ee(e,t,r,16),i,a,o,s,c,l,u),add:n,finish:()=>{for(let[n,r]of t){let t=r.length===1?r[0]:Ge(r);if(r.length>1)for(let e of r)e.dispose();let i=new _(t,n);i.castShadow=i.receiveShadow=!0,e.add(i)}}}}function lr(e){let t=e.map(({z:e,w:t,bottom:n,top:r})=>{let i=r-n;return[[-.63*t,n,e],[.63*t,n,e],[t,n+.32*i,e],[.95*t,r-.24*i,e],[.62*t,r,e],[-.62*t,r,e],[-.95*t,r-.24*i,e],[-t,n+.32*i,e]]}),n=[],r=[];function i(e,t,i){n.push(...e,...t,...i),r.push(e[0],e[2],t[0],t[2],i[0],i[2])}for(let e=0;e<t.length-1;e++)for(let n=0;n<8;n++){let r=t[e],a=t[e+1],o=(n+1)%8;i(r[n],r[o],a[n]),i(r[o],a[o],a[n])}let o=t[0],s=t.at(-1);for(let e=1;e<7;e++)i(o[0],o[e+1],o[e]),i(s[0],s[e],s[e+1]);let c=new ge;return c.setAttribute(`position`,new a(n,3)),c.setAttribute(`uv`,new a(r,2)),c.computeVertexNormals(),c}function ur(n,r){n.scale.setScalar(we),r.name=`Dockrunner command ship`;let i=$(n);i.box(5.18,.37,5.18,X,0,.185),i.box(5.04,.34,4.96,Wn,0,.43),i.box(3.43,.22,4.63,q,0,.64,.04),i.box(2.46,.08,4.62,Z,0,.773,.07),i.box(.66,.34,1.26,X,0,.973,.89),i.box(.43,.11,.08,Y,0,1.012,1.51);for(let e of[-.9,.9])i.box(.34,.18,4.22,X,e,.8,.24),i.box(.135,.035,3.95,Y,e,.91,.24),i.box(.06,.018,2.86,Q,e,.933,.3);for(let e of[-1,1]){let t=e*2.08;i.box(.81,.4,3.36,Gn,t,.66,.65),i.box(.66,.24,2.77,X,t,.88,.57),i.box(.75,.37,.45,K,t,.84,2.09),i.box(.54,.17,.13,Q,t,1.05,2.22),i.box(.72,1.81,1.16,q,t,1.5,-1.74),i.box(.79,.85,1.25,X,t,1.87,-1.74),i.box(.71,.81,1.03,K,t,2.57,-1.82,-.12),i.box(.46,.19,.59,X,t,3,-1.81);for(let t of[-1.57,-1.91])i.box(.08,.47,.14,Q,e*2.48,1.9,t);i.cylinder(.48,.48,.73,X,t,Zn,Qn,0,0,Math.PI/2),i.cylinder(.35,.35,.13,Y,e*2.46,Zn,Qn,0,0,Math.PI/2),i.cylinder(.22,.22,.11,Z,e*2.52,Zn,Qn,0,0,Math.PI/2)}let a=-1.87;i.box(2.42,1.23,1.31,Z,0,1.33,a),i.box(2.16,.83,.14,q,0,1.38,-1.19);for(let e of[1.18,1.42,1.66])i.box(1.33,.115,.16,X,0,e,-1.16);i.cylinder(.91,.97,.45,X,0,2.12,a),i.cylinder(.84,.93,.12,Y,0,2.39,a),i.cylinder(.88,.9,.16,X,0,3.53,a),i.cylinder(.66,.74,.19,q,0,3.7,a),i.box(.93,.38,.55,X,0,3.8,a),i.box(.58,.14,.59,Q,0,3.83,a),i.box(.5,.07,.29,Y,0,4.01,a);for(let e of[-1,1]){let n=new de([[.4,3.82],[.96,3.82],[1.29,3.6],[1.35,3.26],[1.35,1.62]].map(([t,n])=>new l(t*e,n,a)));i.add(new t(n,16,.146,10,!1),Y),i.box(.41,.7,.58,X,e*1.35,1.85,a);for(let t of[2.28,3.04])i.cylinder(.196,.196,.16,q,e*1.35,t,a);i.cylinder(.18,.18,.13,K,e*.59,3.82,a,0,0,Math.PI/2),i.box(.095,1.11,.15,Y,e*.72,2.94,-1.53)}for(let e of sr){let t=Math.atan2(e.dx,e.dz),n=(n,r,a,o,s,c,u,d=0)=>{let f=new l(s,c,u).applyAxisAngle(new l(0,1,0),t);i.box(n,r,a,o,e.x+f.x,Xn+f.y,e.z+f.z,0,t,d)};n(.72,.61,.41,K,0,0,-.106),n(.59,.43,.12,X,0,0,.112),n(.42,.33,.06,Z,0,0,.174),n(.24,.041,.19,Jn,0,.287,-.045),n(.21,.065,.027,Jn,0,0,.192)}i.box(.94,.09,.26,X,0,.62,2.38),i.finish();let o=new _(new ee(.8,.8,1.04,24),Q);o.position.set(0,2.95,a),o.receiveShadow=!0,n.add(o);let c=[-1,1].map(e=>{let t=new s;t.name=`Dockrunner cradle arm`,t.position.set(e*2.08,Zn,Qn),n.add(t);let r=$(t);r.box(.72,2.17,.73,Gn,0,.86,.48,.49),r.box(.77,1.7,.69,Wn,0,1.11,.6,.49),r.box(.81,.68,.78,Wn,0,1.78,.98,.46),r.cylinder(.27,.27,.87,X,0,1.78,.98,0,0,Math.PI/2),r.cylinder(.17,.17,.9,q,0,1.78,.98,0,0,Math.PI/2),r.finish();let i=new s;i.name=`Dockrunner sliding sleeve`,n.add(i);let a=$(i);a.box(.62,.42,1,Gn,0,-.054,.5),a.box(.71,.46,.88,Wn,0,.072,.44),a.box(.19,.035,.23,Gn,0,.306,.23),a.box(.105,.04,.16,X,0,.315,.23);for(let e of[.61,.71])a.box(.51,.04,.049,K,0,.31,e);return a.finish(),{arm:t,sleeve:i}}),u=$(r);u.add(lr([{z:-1.3,w:.95,bottom:.83,top:1.91},{z:-1.18,w:1.32,bottom:.65,top:2.17},{z:-.44,w:1.44,bottom:.65,top:2.32},{z:.33,w:1.43,bottom:.67,top:2.18},{z:1.05,w:1.23,bottom:.7,top:1.67},{z:1.75,w:.97,bottom:.81,top:1.35},{z:1.9,w:.66,bottom:.91,top:1.25}]),K),u.add(lr([{z:-.36,w:1.12,bottom:1.96,top:2.315},{z:.4,w:1.13,bottom:1.83,top:2.232},{z:1.025,w:.95,bottom:1.565,top:1.84},{z:1.155,w:.825,bottom:1.49,top:1.64}]),Kn),u.box(.105,.026,.68,qn,-.42,2.11,.58,.575),u.add(lr([{z:-1.28,w:.85,bottom:1.75,top:2.005},{z:-.89,w:1.026,bottom:1.97,top:2.371},{z:-.33,w:.95,bottom:2.04,top:2.414},{z:.29,w:.81,bottom:1.97,top:2.286}]),J);for(let e of[-1,1]){let t=e*1.16;u.box(.31,.28,1.95,J,t,1.2,.03,.105,e*.155),u.box(.24,.56,.87,J,e*1.38,1.34,-.67,0,e*.09),u.box(.05,.2,.55,Z,e*1.515,1.37,-.67,0,e*.09),u.box(.77,.54,.49,Z,e*.392,1.1,1.79,.035,-e*.11),u.box(.29,.4,.87,J,e*1.22,1.27,.64,.22,-e*.22),u.box(.46,.046,.16,K,e*.34,2.387,-.22,.1)}u.box(.73,.18,1.02,X,0,.59,.53),u.box(1.37,.44,.28,Z,0,1.09,1.82),u.finish();let d=[-1,1].map((e,t)=>{let n=new s;n.name=nr+t,n.position.set(e*.78,.61,-.3),r.add(n);let i=$(n);return i.cylinder(.38,.47,.22,X,0,-.015),i.cylinder(.45,.43,.35,q,0,-.23),i.cylinder(.465,.48,.12,J,0,-.43),i.cylinder(.337,.335,.043,Q,0,-.509),i.cylinder(.215,.215,.047,Z,0,-.524),i.finish(),n}),f=e=>{let t=rr(e);r.position.set(0,t.height,t.travel),r.rotation.x=t.pitch;for(let{arm:e,sleeve:n}of c){e.rotation.x=t.arm;let r=Math.cos(t.arm),i=Math.sin(t.arm);n.position.set(e.position.x,Zn+1.78*r-.98*i,Qn+1.78*i+.98*r);let a=n.position.y-1.1,o=2.1-n.position.z;n.rotation.x=Math.atan2(a,o),n.scale.z=Math.hypot(a,o)}d.forEach((t,n)=>ir(t,n,e))},m=new fe(new oe(.23,.042,.17),new e({color:0xffffff}),3);m.name=`Dockrunner dispatch gauge`;let te=new p,ne=new h(`#aaffde`),re=new h(`#274655`);for(let e=0;e<3;e++)m.setMatrixAt(e,te.makeTranslation((e-1)*.28,.683,2.38));m.visible=!1,n.add(m);let ie=-1;function ae(e,t){if(m.visible=!!e,!e)return;let n=t?3:Math.min(3,Math.floor(e.progress*3+1e-6));if(n!==ie){ie=n;for(let e=0;e<3;e++)m.setColorAt(e,e<n?ne:re);m.instanceColor.needsUpdate=!0}}return f(0),{lamp:o,pose:f,setLaunch:ae}}export{bt as A,Ye as B,nn as C,zt as D,Ht as E,Ct as F,dt as I,ht as L,vt as M,j as N,Zt as O,Et as P,ct as R,qt as S,$t as T,Ke as V,on as _,rr as a,ln as b,Vn as c,Fn as d,Mn as f,On as g,kn as h,cr as i,yt as j,Qt as k,Bn as l,Tn as m,ur as n,ir as o,Ln as p,Yn as r,Un as s,nr as t,wn as u,bn as v,Yt as w,yn as x,vn as y,st as z};