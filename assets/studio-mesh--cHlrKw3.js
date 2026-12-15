import{$ as e,At as t,B as n,C as r,D as i,Et as a,Ft as o,G as s,Gt as c,H as l,Ht as u,Jt as d,Kt as f,L as p,M as m,Nt as h,P as g,Pt as _,R as v,S as y,U as b,Ut as x,V as S,W as C,Wt as w,X as T,Yt as E,Z as D,Zt as O,bt as k,c as A,et as j,g as M,i as N,j as P,k as F,l as I,m as ee,mt as te,nt as ne,ot as L,p as re,pt as ie,qt as ae,r as oe,s as se,st as ce,tt as R,u as z,wt as le,z as ue}from"./three.module-CsR5_zU9.js";import{t as de}from"./RoundedBoxGeometry-BvZFg_JL.js";import{B as fe,E as pe,H as me,N as he,O as ge,R as _e,V as ve,_ as ye,f as be,h as xe,l as Se,w as Ce,y as we}from"./lake-site-BNygLS3H.js";import{d as B,f as Te,w as Ee}from"./indigo-grid-CA0KKNjT.js";import{A as De,B as Oe,F as ke,I as Ae,K as je,P as Me,R as Ne,S as Pe,_ as Fe,at as Ie,c as Le,f as V,g as Re,ht as ze,j as Be,k as Ve,m as He,p as Ue,r as We,u as Ge,v as Ke,y as qe}from"./sky-CrTaQ6Sm.js";import{f as Je}from"./demo-hp-Xf0FK.js";import{A as Ye,C as Xe,M as Ze,N as Qe,S as $e,T as et,_ as tt,a as nt,c as rt,d as it,f as at,g as ot,h as st,i as ct,j as lt,k as ut,l as dt,n as ft,o as pt,p as mt,r as ht,s as gt,t as _t,u as vt,v as yt,w as bt,y as xt}from"./pines-DNi_I1LO.js";N.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ae},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},oe.line={uniforms:c.merge([N.common,N.fog,N.line]),vertexShader:`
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
		`};var St=class extends t{constructor(e){super({type:`LineMaterial`,uniforms:c.clone(oe.line.uniforms),vertexShader:oe.line.vertexShader,fragmentShader:oe.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},Ct=new se,wt=new d,Tt=class extends ue{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new P([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new P([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let r=new n(t,6,1);return this.setAttribute(`instanceStart`,new l(r,3,0)),this.setAttribute(`instanceEnd`,new l(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let r=new n(t,6,1);return this.setAttribute(`instanceColorStart`,new l(r,3,0)),this.setAttribute(`instanceColorEnd`,new l(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new O(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new se);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ct.setFromBufferAttribute(t),this.boundingBox.union(Ct))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)wt.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(wt)),wt.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(wt));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}},Et=new E,Dt=new d,Ot=new d,H=new E,U=new E,kt=new E,At=new d,jt=new j,W=new s,Mt=new d,Nt=new se,Pt=new _,Ft=new E,It,Lt;function Rt(e,t,n){return Ft.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Ft.multiplyScalar(1/Ft.w),Ft.x=Lt/n.width,Ft.y=Lt/n.height,Ft.applyMatrix4(e.projectionMatrixInverse),Ft.multiplyScalar(1/Ft.w),Math.abs(Math.max(Ft.x,Ft.y))}function zt(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){W.start.fromBufferAttribute(i,r),W.end.fromBufferAttribute(a,r),W.applyMatrix4(n);let o=new d,s=new d;It.distanceSqToSegment(W.start,W.end,s,o),s.distanceTo(o)<Lt*.5&&t.push({point:s,pointOnLine:o,distance:It.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function Bt(t,n,r){let i=n.projectionMatrix,a=t.material.resolution,o=t.matrixWorld,s=t.geometry,c=s.attributes.instanceStart,l=s.attributes.instanceEnd,u=Math.min(s.instanceCount,c.count),f=-n.near;It.at(1,kt),kt.w=1,kt.applyMatrix4(n.matrixWorldInverse),kt.applyMatrix4(i),kt.multiplyScalar(1/kt.w),kt.x*=a.x/2,kt.y*=a.y/2,kt.z=0,At.copy(kt),jt.multiplyMatrices(n.matrixWorldInverse,o);for(let n=0,s=u;n<s;n++){if(H.fromBufferAttribute(c,n),U.fromBufferAttribute(l,n),H.w=1,U.w=1,H.applyMatrix4(jt),U.applyMatrix4(jt),H.z>f&&U.z>f)continue;if(H.z>f){let e=H.z-U.z,t=(H.z-f)/e;H.lerp(U,t)}else if(U.z>f){let e=U.z-H.z,t=(U.z-f)/e;U.lerp(H,t)}H.applyMatrix4(i),U.applyMatrix4(i),H.multiplyScalar(1/H.w),U.multiplyScalar(1/U.w),H.x*=a.x/2,H.y*=a.y/2,U.x*=a.x/2,U.y*=a.y/2,W.start.copy(H),W.start.z=0,W.end.copy(U),W.end.z=0;let s=W.closestPointToPointParameter(At,!0);W.at(s,Mt);let u=e.lerp(H.z,U.z,s),p=u>=-1&&u<=1,m=At.distanceTo(Mt)<Lt*.5;if(p&&m){W.start.fromBufferAttribute(c,n),W.end.fromBufferAttribute(l,n),W.start.applyMatrix4(o),W.end.applyMatrix4(o);let e=new d,i=new d;It.distanceSqToSegment(W.start,W.end,i,e),r.push({point:i,pointOnLine:e,distance:It.origin.distanceTo(i),object:t,face:null,faceIndex:n,uv:null,uv1:null})}}}var Vt=class extends R{constructor(e=new Tt,t=new St({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,r=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let e=0,n=0,a=t.count;e<a;e++,n+=2)Dt.fromBufferAttribute(t,e),Ot.fromBufferAttribute(r,e),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Dt.distanceTo(Ot);let a=new n(i,2,1);return e.setAttribute(`instanceDistanceStart`,new l(a,1,0)),e.setAttribute(`instanceDistanceEnd`,new l(a,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;It=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;Lt=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),Pt.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?Lt*.5:Rt(r,Math.max(r.near,Pt.distanceToPoint(It.origin)),s.resolution),Pt.radius+=c,It.intersectsSphere(Pt)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Nt.copy(o.boundingBox).applyMatrix4(a);let l;l=n?Lt*.5:Rt(r,Math.max(r.near,Nt.distanceToPoint(It.origin)),s.resolution),Nt.expandByScalar(l),It.intersectsBox(Nt)!==!1&&(n?zt(this,t):Bt(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Et),this.material.uniforms.resolution.value.set(Et.z,Et.w))}},Ht=new Map;function Ut(e,t=0){let n=Ne(e),r=De(e,t),i=e+`:`+(e===`bloom`||e===`belt`?t:e===`heliport`||n||r?t%2:0),a=Ht.get(i);if(a)return a;let o=[],s=ke(e);for(let i=0;i<V;i++){let a=Ke(i)-(s||n&&t%2==1||r&&r.w%2==0?1:0),c=qe(i)-(s||n&&t%2==0||r&&r.d%2==0?1:0),l=Pe(e,a,c,0,[],()=>!1,t);if(l.reason||l.pad?.x!==a||l.pad.z!==c)continue;let u=Ve(e,a,c,t),d=Be(e)?Me(e,a,c,t):e===`heliport`?je(a,c,t):n?Oe(a,c,t):s?Ae(a,c):[{x:a,z:c}];o.push({i,foot:d.map(e=>Fe(e.x,e.z)),ink:u&&u.high-u.low>.045?2:1})}return Ht.set(i,o),o}function Wt(e,t,n,r){let i=new Uint8Array(V);for(let t of n)t.health>0&&!(e===`belt`&&t.pipe)&&t.x>=0&&t.z>=0&&t.x<He*2&&t.z<Ue*2&&(i[Fe(t.x,t.z)]=1);let a=new Int8Array(V),o=new Uint8Array(V),s=0,c=0;for(let{i:n,foot:l,ink:u}of Ut(e,t))l.some(e=>i[e]||(a[e]||=r(Ke(e),qe(e))?1:-1)===1)||(o[n]=u,s++,u===2&&c++);return{field:o,available:s,leveling:c,dots:ke(e)||e===`heliport`||Ne(e)||Be(e)}}var Gt=new Uint8Array(V),Kt=new r(Gt,He,Ue,le,f);Kt.minFilter=Kt.magFilter=ce,Kt.generateMipmaps=!1,Kt.needsUpdate=!0;var qt={value:Kt},Jt={value:0};function Yt(e,t,n=0){let r=t?De(t,n):null;if(Jt.value=e?r?r.w%2?r.d%2?2:4:r.d%2?5:3:e.dots?t===`heliport`?2:Ne(t??``)?4+n%2:3:1:0,e)for(let t=0;t<V;t++){let n=e.field[t]*105;if(Gt[t]!==n){for(let n=t;n<V;n++)Gt[n]=e.field[n]*105;Kt.needsUpdate=!0;break}}}var Xt=`
uniform sampler2D surveyInk;
uniform float surveyShape;
void paintBuildSurvey(inout vec3 lit,vec3 world){
  if(surveyShape<.5||world.y<.04)return;
  vec2 p=world.xz;
  vec2 extent=vec2(${He}.,${Ue}.);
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
    lit=mix(lit,tone,.23+.06*band);
    lit=mix(lit,rim,border*.44+pin*.22);
  }else{
    float diamond=1.-smoothstep(.18,.19+aa,local.x+local.y);
    lit=mix(lit,rim,diamond*.82);
  }
}
`,Zt={queued:new M(`#ffc367`),building:new M(`#71f6e1`),powered:new M(`#5ed3b3`),offline:new M(`#abc5e2`),damage:new M(`#ff866a`)},Qt=new M(`#fff4bf`);function $t(e){e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 iris;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 iris=position/vec3(.8,.52,.8);`),e.fragmentShader=`varying vec3 iris;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float centre = 1.-smoothstep(.15,.95,abs(iris.y));
        float bar = 1.-smoothstep(.03,.10,abs(iris.x+.28));
        float line = 1.-smoothstep(.03,.09,abs(iris.y+.15));
        outgoingLight = .42 * outgoingLight + totalEmissiveRadiance *
          (vec3(1.70, .83, .20) + vec3(.87, 1.49, .20)*centre + vec3(.8, 1.5, 2.)*(line+.95*bar));
        #include <opaque_fragment>
      `)}}var en=new te(1,1),tn=`
  uniform float lift, glyph;
  varying vec2 mark;
  void main(){
    vec4 origin=modelViewMatrix[3];
    vec4 top=origin+modelViewMatrix[1]*(lift/length(modelViewMatrix[1].xyz));
    float viewHeight=2.*max(.01,-top.z)/projectionMatrix[1][1];
    float scale=clamp(1.23,.024*viewHeight,.072*viewHeight);
    mark=vec2(uv.x-.5,uv.y*1.37-.87);
    top.x=origin.x*top.z/min(origin.z,-.01);
    if(glyph>3.5){
      scale=clamp(1.82,.039*viewHeight,.095*viewHeight);
      top.xy+=scale*vec2(mark.x,mark.y+.27);
    }else top.xy+=scale*vec2(mark.x,mark.y+.71);
    gl_Position=projectionMatrix*top;
  }
`,nn=`
  uniform vec3 hue;
  uniform float delivered, inbound, hit, glyph, clock;
  varying vec2 mark;
  float soft(float d,float w){return 1.-smoothstep(-w,w,d);}
  float stroke(vec2 p,vec2 a,vec2 b,float radius,float w){
    vec2 v=b-a;
    vec2 near=a+v*clamp(dot(p-a,v)/dot(v,v),0.,1.);
    return soft(length(p-near)-radius,w);
  }
  void main(){
    vec2 p=mark;
    float r=length(p);
    float px=clamp(fwidth(p.x),.004,.105);
    float aa=.63*px;
    if(glyph>3.5){
      // A damaged defense has a gauge, not a second disc competing with
      // its firing animation. Preserve a small pause mark for a broken link.
      float halfWidth=glyph>4.5?.377:.467;
      vec2 q=vec2(p.x+.467-halfWidth,p.y);
      float capsule=length(vec2(max(0.,abs(q.x)-halfWidth+.08),q.y));
      float ink=soft(capsule-.091,aa);
      float level=clamp(delivered,0.,1.);
      float fill=soft(capsule-.057,aa)*soft(q.x-(2.*level-1.)*(halfWidth-.027),aa);
      float tick=soft(abs(fract(2.*q.x/(halfWidth-.027)+.5)-.5)-.056,aa);
      vec3 life=mix(vec3(1.8,.081,.035),vec3(1.65,.71,.041),smoothstep(.21,.56,level));
      life=mix(life,vec3(.11,1.34,.57),smoothstep(.58,.8,level));
      vec3 color=mix(vec3(.012,.009,.031),life*(1.+p.y*4.-.34*tick+.56*hit),fill);
      color+=vec3(.6,.22,.11)*hit;
      if(glyph>4.5){
        float pause=stroke(vec2(abs(p.x-.383),p.y),vec2(.042,-.047),vec2(.042,.047),.023,aa);
        ink=max(ink,soft(length(p-vec2(.383,0.))-.101,aa));
        color=mix(color,vec3(1.9,.75,.19),pause);
      }
      gl_FragColor=vec4(color,ink);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return;
    }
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
    float accent=0., icon=0.;
    if(glyph<.5) {
      // The unfilled arcs and three dots are still legible with motion off.
      accent=.11+.89*soft(.134-abs(fract(arc*4.+.5)-.5),aa);
      // A paused or disconnected build keeps the delivered arc, in amber.
      if(delivered>0.)accent=.15+.85*soft(arc-delivered,aa*.47);
      vec2 dotAt=vec2(abs(p.x)-.132,p.y);
      icon=soft(min(r,length(dotAt))-.044-.008*wide,aa);
    } else {
      float tip=clamp(delivered,0.,1.);
      float reserve=clamp(tip+inbound,0.,1.);
      float span=soft(arc-tip,aa*.47);
      float flight=soft(arc-reserve,aa*.47);
      float glint=pow(.5+.5*cos((arc-tip)*6.2831853-clock*4.),4.);
      accent=mix(.14,.43+.28*glint,flight);
      accent=mix(accent,1.,span);
      if(glyph<1.5) {
        // Rising pair; only an actual packet can kick the leading chevron.
        vec2 u=vec2(abs(p.x),p.y-.023*hit);
        icon=stroke(u,vec2(0.,.114),vec2(.125,.021),.039,aa);
        icon=max(icon,stroke(u,vec2(0.,-.032),vec2(.125,-.125),.039,aa)*(.74+.26*hit));
      }else if(glyph<2.5) {
        icon=stroke(vec2(abs(p.x),p.y),vec2(.079,-.102),vec2(.079,.102),.042,aa);
        if(delivered==0.)accent=.26+.53*soft(abs(p.y)-.19,aa);
      }else {
        icon=max(stroke(p,vec2(0.,.141),vec2(0.,-.015),.047,aa),
                 soft(length(p+vec2(0.,.144))-.05,aa));
      }
    }
    vec3 ink=vec3(.009,.027,.049)+hue*(.012+.048*smoothstep(-.19,.34,p.y));
    vec3 color=mix(hue,ink,glass);
    color=mix(color,hue*(1.24+.34*hit),core*accent);
    color=mix(color,pearl*1.08,icon);
    color+=hue*(.72*disk+.68*ray)+pearl*.72*well;
    float alpha=max(glass*.97,max(halo*(.26+.08*hit),.18*stem+.16*ray+.71*well+.69*disk));
    gl_FragColor=vec4(color,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function rn(e){let n={hue:{value:Zt.queued},lift:{value:0},glyph:{value:0},delivered:{value:0},inbound:{value:0},hit:{value:0},clock:{value:0}},r=new R(en,new t({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:tn,fragmentShader:nn}));return r.visible=!1,r.frustumCulled=!1,r.renderOrder=3,{badge:r,meter:n,height:e===`heliport`?2.98:e===`turret`?1.24:e===`water`?1.86:e===`mortar`?3.28:e===`powercell`?2.46:e===`booster`?3.91:e===`pole`?3.38:2.08}}var an={place:Zt.queued,ready:Zt.building,damage:Zt.damage,offline:Zt.offline,loss:Zt.damage},on=new a(.68,1.14,40);function sn(e){let n=new t({uniforms:{tint:{value:an[e]},fade:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),r=new R(on,n);return r.rotation.x=-Math.PI*.5,r}var cn=`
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
`,ln=new Uint8Array(V*4),un=new r(ln,He,Ue),dn=new Float32Array(V*8),fn=new r(dn,He*2,Ue,k,m);for(let e of[un,fn])e.minFilter=e.magFilter=ce,e.generateMipmaps=!1,e.needsUpdate=!0;var pn={idle:0,pylon:1,place:2,selected:3,hover:4,view:5,invalid:6},mn={round:0,cone:0,shield:1,field:2,close:3,roam:4,spot:5,repair:6,ring:7},hn={value:0},gn={value:0},_n={value:0},vn={value:0},yn={value:new E(0,0,0,0)},bn={value:new d},xn={planVisible:hn,planField:{value:un},rangeAtlas:{value:fn},rangeMode:gn,rangeCount:_n,rangeClock:vn,rangeTarget:yn,targetStatus:bn};function Sn(e,t=0,n=0,r=-1,i=!0,a=!1){yn.value.set((e?.x??0)/2,(e?.z??0)/2,t/2,n/2),bn.value.set(r,+i,+a)}var Cn=`idle`,wn=``,Tn=!1,En=0,Dn=[],On,kn=()=>!Tn&&(Cn===`place`||Cn===`selected`||Cn===`hover`);function An(e,t){Tn=t,En=kn()?En+e:0,vn.value=kn()?En:-1}function jn(e,t,n){(Cn!==e||wn!==n)&&(En=0),wn=n,Cn=e,Dn=t,hn.value=Number(e!==`idle`),gn.value=pn[e],_n.value=t.length,An(0,Tn)}function Mn(){jn(`idle`,[],``)}function Nn(e){jn(`pylon`,[],``),On=void 0,e.some((e,t)=>e!==ln[t])&&(ln.set(e),un.needsUpdate=!0)}function Pn(e,t,n=``){if(!t.length){Mn();return}jn(e,t,n);let r=t[0].hidden;if(e!==`view`&&On!==r){On=r,ln.fill(0);for(let e of r)ln[e*4+2]=255;un.needsUpdate=!0}let i=0,a=!1,o=e=>{let t=Math.fround(e);dn[i]!==t&&(dn[i]=t,a=!0),i++};for(let{kind:e,x:n,z:r,reach:i,facing:a,shape:s}of t)o(n/2),o(r/2),o(i/2),o(s.blind/2),o(a),o((s.width??0)*Ie*.5),o(s.type===`cone`&&!s.locked?(s.turn??0)*Ie:0),o(mn[e===`shield`||e===`repair`?e:s.type]);a&&(fn.needsUpdate=!0)}function Fn(){let e=_n.value,{x:t,y:n,z:r,w:i}=yn.value;return{planVisible:hn.value,mode:Cn,count:e,reduced:Tn,animated:kn(),elapsed:En,target:Cn===`selected`&&r>0?{x:t*2,z:n*2,radius:r*2,hunt:i*2,reload:bn.value.x}:null,ring:0,wash:Cn===`view`?e:0,focus:Cn===`selected`||Cn===`place`?e:0,blind:Dn.filter(e=>e.shape.blind>0).length,strong:0,hidden:Dn[0]?.hidden.length??0,outline:Cn===`hover`?e:0,field:Dn.filter(e=>e.shape.type===`field`).length,ranges:Dn.map(({kind:e,x:t,z:n,reach:r,facing:i,shape:a})=>({kind:e,x:t,z:n,reach:r,facing:i,blind:a.blind,width:a.width??0,turn:a.type===`cone`&&!a.locked?a.turn??0:0}))}}var In=`
  if(rangeMode==${pn.pylon}){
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
    float overlap=1.-step(.60,ink.g);
    float newGround=step(.29,ink.g);
    vec3 cyan=mix(vec3(.44,1.,.88),vec3(.64,.82,1.),overlap);
    turf=mix(turf,cyan,newGround*min(1.,.19+.66*lip.g+.41*bracket+.31*overlap*crossHatch));
  }
`,Ln=`
uniform float planVisible, rangeClock;
uniform int rangeCount, rangeMode;
uniform sampler2D planField, rangeAtlas;
uniform vec4 rangeTarget;
uniform vec3 targetStatus;
${cn}

float rangeCrest(float t,float d,float span,float aa){
  if(t<0. || t>1.)return 0.;
  float e=abs(d-span*t);
  return (1.-t*.87)*(.41*(1.-smoothstep(.023,.06+aa,e))+.17*(1.-smoothstep(.04,.38+aa,e)));
}
void paintRange(inout vec3 lit, vec2 p){
  if(rangeCount==0)return;
  bool view=rangeMode==${pn.view}, hover=rangeMode==${pn.hover}, invalid=rangeMode==${pn.invalid};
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
    ivec2 cell=ivec2(2*(i%${He}),i/${He});
    vec4 site=texelFetch(rangeAtlas,cell,0);
    vec4 shape=texelFetch(rangeAtlas,cell+ivec2(1,0),0);
    vec2 v=p-site.xy;
    bool shield=shape.w==${mn.shield}.;
    bool field=shape.w==${mn.field}.||shape.w==${mn.repair}.;
    bool roam=shape.w==${mn.roam}.||shape.w==${mn.repair}., spot=shape.w==${mn.spot}.;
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
    float shade=texture2D(planField,p/vec2(${He}.,${Ue}.)).b;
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
        if(shape.w==${mn.close}.)ripple+=.25*rangeCrest(travel-.26/period,d-blind,span,aa);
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
      else if(shape.w==${mn.ring}.){
        if(gap<1.4)light=mortarDrops(angle+.92,gap,reach,aa);
        if(blind>0. && d-blind<1.4)light+=mortarDrops(.88-angle,d-blind,blind,aa);
      }else if(shape.w==${mn.close}. && gap<2.3)light=waterCrests(angle,gap,reach,aa);
      else if(shape.w==${mn.round}. && gap<2.5)light=pulseCrescents(angle,gap,reach,aa);
      // Like the threshold, the ornament survives a terrain shadow. The
      // fill and ripples stay absent there so the shadow is still readable.
      float mask=inside*(1.-.25*shade)*smoothstep(.03,.13,dist)*smoothstep(.65,1.,grow);
      lit=rangeLight(lit,hue,light*mask);
    }
    lit=mix(lit,navy,.63*dark*reveal);
    lit=mix(lit,mix(hue,vec3(1.65),glint),.96*line*reveal);
    lit+=hue*glint*glow*activeArea;
  }
  if(view){
    lit=mix(lit,mint,.071*wash);
    lit=mix(lit,navy,.53*under);
    lit=mix(lit,mix(mix(mint,sky,skyEdge),primrose,shieldEdge),.87*edge);
  }
  if(rangeMode==${pn.selected} && rangeTarget.z>0.){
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
      lit=mix(lit,vec3(1.23),.78*(1.-smoothstep(.058,.081+aa,dotRadius)));
    }
    lit=mix(lit,hue,.14*(1.-smoothstep(r-aa,r+aa,d)));
    lit=mix(lit,navy,.66*(1.-smoothstep(.09,.14+aa,abs(d-r))));
    lit=mix(lit,hue,1.-smoothstep(.043,.062+aa,abs(d-r)));
    if(targetStatus.y>.5 && d<r){
      float light=targetStatus.z>.5
        ?patrolWakes(cycle*rangeTau,d,r,max(0.,rangeClock),aa)
        :spotPearl(v,d,r,targetStatus.x,aa);
      lit=rangeLight(lit,hue,light*smoothstep(.04,.13,r-d));
    }
  }
}
`;function Rn(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+`|quarry-range-v3`,e.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,xn),e.fragmentShader=Ln+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      paintRange(outgoingLight,vBoxPos.xz/2.);
      #include <opaque_fragment>
    `)}}var zn=new Uint8Array(V*4),Bn=new r(zn,He,Ue,k,f);Bn.minFilter=Bn.magFilter=T,Bn.generateMipmaps=!1,Bn.needsUpdate=!0;var Vn={value:Bn},Hn={value:0},Un=[`Claimed Turf`,`Survey Mesh`,`Signal Seeds`,`Stitched Border`],Wn={value:0},Gn={value:0};function Kn(e){let t=Un.indexOf(e);t>=0&&(Wn.value=t)}var qn=new Uint8Array(V),Jn,Yn=new Uint8Array(V),Xn=new Float32Array(V).fill(-10),Zn=new Float32Array(V).fill(-10),Qn=1.8,$n=0,er=0,tr=new Uint8Array(V);function nr(e){let t=new Float32Array(V).fill(Math.SQRT2*Ge);for(let n of e.nodes)if(n.kind===`pylon`&&n.online&&n.progress===1)for(let e of Re(n.x,n.z))t[e]=Math.min(t[e],Math.hypot(Ke(e)-n.x,qe(e)-n.z));return t}function rr(e,t){Zn[e]<-9&&er++,Zn[e]=$n+t*.09,Xn[e]=$n}function ir(){if(!Jn)return;let e=nr(Jn);for(let t=0;t<V;t++)Yn[t]&&rr(t,e[t]);sr()}function ar(e){Jn=e;let t=!1,n;for(let r=0;r<V;r++){let i=e.wetTiles[r];qn[r]!==i&&(qn[r]=i,t=!0);let a=e.claimedTiles[r];Yn[r]!==a&&(a&&$n-Xn[r]>Qn&&rr(r,(n??=nr(e))[r]),!a&&Zn[r]>-9&&(Zn[r]=-10,er--),Yn[r]=a,t=!0)}t&&sr()}function or(e){$n+=e,Gn.value=$n,er>0&&sr()}function sr(){Hn.value=Number(Yn.includes(1)||tr.includes(1));for(let e=0;e<V;e++){let t=$n-Zn[e],n=e*4,r=.83;Zn[e]>-9&&t>=r&&(Zn[e]=-10,er--),zn[n]=Yn[e]*255,zn[n+1]=tr[e]*255,zn[n+2]=Yn[e]&&t>=0&&t<r?Math.round(255*Math.sin(t/r*Math.PI)**1.65):0,zn[n+3]=qn[e]*255}Bn.needsUpdate=!0}var cr={warmth:`vec3 warm=turf*vec3(1.34,1.10,.64)+vec3(.118,.045,.009);
          turf=mix(turf,warm,area*.72);`,survey:`turf=mix(turf,vec3(.67,.77,.25),area*.14);`,seed:`turf=mix(turf,turf*vec3(1.18,1.075,.73)+vec3(.035,.025,0.),area*.58);`,pulse:`turf+=vec3(.119,.083,.012)*glint*area;`},lr=`
      // Visuals are filtered in world space; all four share one authoritative mask.
      vec2 sizeClaim=vec2(${He}.0,${Ue}.0);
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
          ${cr.warmth}
          turf=mix(turf,amber,outline*.23);
          ${cr.pulse}
        } else if(harvestStyle<1.5){
          // Matte chalk grid, with brighter corner pins and a sweep on capture.
          ${cr.survey}
          turf=mix(turf,vec3(.84,.9,.48),gridInk*area*.27);
          turf=mix(turf,amber,tipMarks*outline*.76+outline*.11);
          float scan=sin(p.y*4.8+harvestClock*3.1)*.5+.5;
          turf+=vec3(.28,.28,.09)*area*gridInk*pow(scan,9.)*glint;
        } else if(harvestStyle<2.5){
          // Orderly ground-level seeds, not airborne particles; a wider traveling pulse.
          ${cr.seed}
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
        ${In}
        diffuseColor.rgb=turf;
      }
`,ur={value:1},dr=e=>{ur.value=+e},fr=B.cols+1,pr=B.rows+1;function mr(){let e=new Uint8Array(fr*pr*4),t=new Uint8Array(e.length),n=new r(e,fr,pr);n.generateMipmaps=!1,n.needsUpdate=!0;let i={value:0},a=!1;function o({x:e,y:n,z:r},i){let o=Math.floor(e/2),s=Math.floor(r/2);if(o<0||o>=B.cols||s<0||s>=B.rows||n<0)return;let c=4*(s*fr+o),l=i===`damage`?64:i===`offline`?32:i===`building`?128:0,u=1+Math.round(n/(2*we))+l;t[c]=t[c+4+1]=t[c+fr*4+2]=t[c+(fr+1)*4+3]=u,a=!0}function s(){if(a||i.value){i.value=Number(a);for(let r=0;r<e.length;r++)if(e[r]!==t[r]){e.set(t),n.needsUpdate=!0;break}t.fill(0),a=!1}}return{texture:n,visible:i,stamp:o,finish:s}}var hr=mr(),gr={value:0},_r={value:1},vr={value:new E(0,0,0,0)};function yr(e,t=[]){let n=0,r=_r.value=e?.halfBlocks??1;if(e)for(let i of t){if(r===3){let t=Math.floor((i.x-e.x)/2)+r,a=Math.floor((i.z-e.z)/2)+r,o=a===-1?t:a===6?6+t:t===-1?12+a:18+a;n|=1<<o;continue}let t=2+Math.floor((i.x-e.x)/2),a=2+Math.floor((i.z-e.z)/2);t>=0&&t<4&&a>=0&&a<4&&(n|=1<<t+4*a)}return e?vr.value.set(e.x/2,e.y/2,e.z/2,n):vr.value.w=0,n}var br={value:new E},xr={value:new M};function Sr(e,t){!e||!t?br.value.w=0:(br.value.set(e.x/2,e.y/2,e.z/2,1),xr.value.set(t))}var Cr=`
${Ln}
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
        lit=mix(lit,vec3(.245,1.19,1.24),idle*(.056*fill+.69*corner));
      }
    }
  }
  if(siteVisible>.5) {
    vec2 k=floor(p+.5);
    vec4 codes=floor(texture2D(siteCorners,(k+.5)/vec2(${fr}.,${pr}.))*255.+.5);
    // Reject a different shelf, even a blade overlapping a lower ledge.
    vec4 tier=(mod(codes,16.)-1.)*${we};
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
      lit*=1.-bloom*.24;
      lit+=hue*bloom*(.08+.21*weight);
      lit=mix(lit,nap*mix(hue,vec3(1.),.14*corner+.12*pulse)*1.48,line*weight*.89);
    }
  }
  if(cursorPad.w>.5 && abs(shelf-cursorPad.y)<.04) {
    float radius=abs(length(p-cursorPad.xz)-.466);
    float ring=1.-smoothstep(.033-aa,.049+aa,radius);
    lit+=cursorHue*(1.-smoothstep(.03,.121,radius))*.23;
    lit=mix(lit,cursorHue*1.14,.77*ring);
  }
}
`;function wr(e,t=!1,n=!1){Object.assign(e.uniforms,{grid:ur,harvestField:Vn,harvestStyle:Wn,harvestClock:Gn,harvestVisible:Hn,...xn,siteCorners:{value:hr.texture},siteVisible:hr.visible,siteClock:gr,siteMint:{value:Zt.building},siteAmber:{value:Zt.queued},cursorPad:br,cursorHue:xr,shore:vr,shoreSize:_r,siteLost:{value:Zt.offline},siteDamage:{value:Zt.damage}}),n&&Object.assign(e.uniforms,{surveyInk:qt,surveyShape:Jt});let r=n&&!t?`#include <normal_fragment_begin>`:`#include <alphamap_fragment>`;e.fragmentShader=(n?Xt+Cr.replace(`codes*=step(abs(tier-shelf),vec4(.03));`,``).replace(`abs(shelf-cursorPad.y)<.04`,`abs(shelf-cursorPad.y)<.28`):Cr)+e.fragmentShader.replace(r,`
      ${r}
      float shelf=${t?`rootY`:`here.y`};
      vec2 receiver=here.xz;
      ${t?`
        if(grid+harvestVisible+planVisible+siteVisible+cursorPad.w+shore.w>.5) {
          vec3 ray=vViewPosition*mat3(viewMatrix);
          receiver-=ray.xz*(.923*clamp(here.y-shelf,0.,.20)/max(ray.y,.25*length(ray)));
        }
      `:``}
      if(grid+harvestVisible+planVisible>.5) {
        vec2 p=receiver;
        vec2 a=abs(fract(p-.5)-.5)/max(fwidth(p),vec2(.0001));
        float line=1.-smoothstep(.1,1.,min(a.x,a.y));
        diffuseColor.rgb*=1.-grid*line*(shelf==0.?.22:.14);
        if(harvestVisible>.5 || (planVisible>.5 && rangeCount==0)) {
          ${lr}
        }
      }
    `).replace(`#include <opaque_fragment>`,`
      ${n?`paintBuildSurvey(outgoingLight, here); if(shelf>=.04)`:``}castFloorLight(outgoingLight, receiver, shelf);
      if(shelf>=-.01)paintRange(outgoingLight,receiver);
      #include <opaque_fragment>
    `)}var Tr=-1.35;function Er(e){ur.value=Number(e)}var Dr=`      float wave=sin(p.x*1.6+p.y*.8)*sin(p.y*2.3)+.6*sin(p.x*4.3-p.y);
      float grain=fract(52.982*fract(dot(floor(p*12.),vec2(.06711,.005837))));
      diffuseColor.rgb*=1.+.026*wave+.045*(grain-.5);
      if(here.y<-.1) {
        diffuseColor.rgb*=1.+.12*sin(p.y*4.+.4*wave)+.08*wave;
        diffuseColor.rgb+=.28*smoothstep(.95,1.,sin(p.y*8.+wave*.4))*smoothstep(.72,1.,sin(p.x*3.4+p.y));
      }`;function Or(e,t){let n=new L({vertexColors:!0,roughness:.92,side:2});return(e||t)&&(n.customProgramCacheKey=()=>(e?.key??`quarry`)+(t?`-recess`:``)),n.onBeforeCompile=n=>{t&&(n.uniforms.recess={value:t}),e&&(n.uniforms.finishMask={value:e.mask}),e?.pigment&&(n.uniforms.groundPigment={value:e.pigment}),e?.footprint&&(n.uniforms.footprint={value:e.footprint}),n.vertexShader=`varying vec3 here;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
here=position;`),n.fragmentShader=(t?`uniform vec3 recess;
`:``)+(e?.footprint?`uniform sampler2D footprint;
`:``)+(e?.pigment?`uniform sampler2D groundPigment;
`:``)+(e?`uniform sampler2D finishMask;
`:``)+`varying vec3 here;
`+n.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 p=here.xz;
      ${t?`if(dot(p-recess.xy,p-recess.xy)<recess.z*recess.z) discard;`:``}
      ${e?.paint??Dr}
    `),wr(n)},n}var kr=Or(),Ar=new L({vertexColors:!0,side:2,roughness:1}),G=(e,t)=>new d(e[0],t,e[1]),jr=e=>new M(e).toArray(),Mr=class{positions=[];colours=[];tri(e,t,n,r){this.positions.push(...e.toArray(),...t.toArray(),...n.toArray());let i=jr(r);this.colours.push(...i,...i,...i)}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}mesh(e){let t=new z;t.setAttribute(`position`,new P(this.positions,3)),t.setAttribute(`color`,new P(this.colours,3)),t.computeVertexNormals();let n=new R(t,e);return n.receiveShadow=!0,n.castShadow=!0,n}},Nr=[`#995044`,`#cc6540`,`#e78443`,`#f8ac5c`,`#f6c27b`,`#d87a44`,`#f49a54`,`#ffc47c`];function Pr(e,t,n,r,i,a){let o=[Tr,-.88,-.47,-.23,.14,.25,.66,1,1.38,1.82,2,2.56,2.78,3.2,3.65,3.85,4.3,4.66,4.93,5.42,5.87,6.1,6.6],s=.22,c=Tr,l=Tr;for(let a=1;a<o.length&&(c<r-s||l<i-s);a++){let u=Math.min(r-s,o[a]),d=Math.min(i-s,o[a]);e.quad(G(t,c),G(n,l),G(n,d),G(t,u),Nr[(a-1)%Nr.length]),c=u,l=d}e.quad(G(t,r-s),G(n,i-s),G(n,i-.11),G(t,r-.11),r>0?`#955730`:`#c78451`),e.quad(G(t,r-.11),G(n,i-.11),G(n,i),G(t,r),a)}function Fr(e,t=Ar,n=!1){let r=new Mr,i=[],a=()=>{for(;i.length/2<r.positions.length/3;)i.push(-1,-1)};for(let t=1;t<e.length;t++){let o=e[t-1],s=e[t],c=(e,t)=>G(e.left,e.y).lerp(G(e.right,e.y),t),l=(e,t,l)=>{n&&(a(),i.push(e,o.t,e,s.t,t,s.t,e,o.t,t,s.t,t,o.t)),r.quad(c(o,e),c(s,e),c(s,t),c(o,t),l)};l(0,.045,`#ad6140`),l(.045,.095,`#fff1ab`),l(.095,.905,`#f8b955`),l(.905,.955,`#fff1ab`),l(.955,1,`#ad6140`),Pr(r,o.left,s.left,o.y,s.y,`#ffcd77`),Pr(r,o.right,s.right,o.y,s.y,`#ffcd77`)}let o=Math.sign(e.at(-1).y-e[0].y),s=Math.max(1,Math.round(e.length/Math.max(2,Math.round(e.length/22))));if(o&&e.length>18)for(let t=s;t<e.length-5;t+=s){let n=e[t],i=G(n.right,0).sub(G(n.left,0)).multiplyScalar(.5),a=G(e[t+1].centre,e[t+1].y).sub(G(e[t-1].centre,e[t-1].y)).normalize().multiplyScalar(o*Math.min(1,i.length())),s=(e,t)=>G(n.centre,n.y+.035).addScaledVector(i,e).addScaledVector(a,t);for(let e of[-1,1]){let t=[s(0,.08),s(e*.38,-.32),s(e*.38,-.08),s(0,.32)];e*o>0&&t.reverse(),r.quad(...t,`#fff5ce`)}}for(let t of[e[0],e.at(-1)])Pr(r,t.left,t.right,t.y,t.y,`#ffcd77`);let c=r.mesh(t);return n&&(a(),c.geometry.setAttribute(`uv`,new P(i,2))),c}function Ir(e,t,n){let r=new g,i=new Mr,a=new Mr,o=e.ramps.map(t=>_e(e,t)),s=ze(e,o.map(Ce));for(let e of s){let t=ge(e.tier),n=e.polygons,r=e.tier===-1?`#17c7d1`:e.tier===0?`#edc692`:[`#94d659`,`#78cb55`,`#a2db4e`,`#8dd752`,`#76ca51`,`#a3d84a`,`#91d647`,`#89da52`,`#afe25a`][e.tier-1];for(let o of n){let n=o.map(e=>e.slice(0,-1).map(([e,t])=>new ae(e,t))),s=h.triangulateShape(n[0],n.slice(1)),c=n.flat().map(e=>new d(e.x,t,e.y));for(let[e,t,n]of s)i.tri(c[e],c[n],c[t],r);for(let n of o)for(let i=1;i<n.length;i++)Pr(a,n[i-1],n[i],t,t,e.tier>0?`#57ac3d`:r)}}let c=i.mesh(t||n?Or(t,n):kr),l=a.mesh(t?.walls??Ar);l.name=`Quarry wall faces`,r.add(c,l),o.forEach((e,n)=>{let i=Fr(e,t?.road,t?.laneUV);i.userData.ramp=n,r.add(i)});let u=xe(e);if(u.length){let e=new Mr;for(let{a:t,b:n,c:r}of u)e.tri(G(t.p,t.y),G(n.p,n.y),G(r.p,r.y),`#9e5746`);let n=e.mesh(t?.walls??Ar);n.userData.flareStamps=u.map(e=>e.stamp),r.add(n)}return t?.detail&&r.add(t.detail(s,o)),r}function Lr(e){e.traverse(e=>{(e instanceof R||e instanceof C)&&e.geometry.dispose()}),e.clear()}var{hypot:Rr,floor:zr,min:Br,max:Vr}=Math,Hr=d,K=e=>new M(e),Ur,Wr;function Gr(e){let t=new ne({vertexColors:!0,side:2});return t.name=e?`Whistlepine / split facets`:`Whistlepine / silk`,t.customProgramCacheKey=()=>t.name,t.onBeforeCompile=e?e=>{e.uniforms.pigment={value:Ye()},e.vertexShader=`varying vec2 shale;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
shale=uv;`),e.fragmentShader=`varying vec2 shale; uniform sampler2D pigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // A single unwrapped coordinate follows the entire exposed contour.
      // A corner cannot smear the grain to zero width as a planar decal can.
      vec4 striae=texture2D(pigment,vec2(.148*shale.x,.22*shale.y+.012*shale.x));
      vec4 flaw=texture2D(pigment,shale*vec2(.36,.489)+.35);
      // Broad tilt and pigment stay visible a little longer than the small
      // flakes. Avoid printing the grass's high-contrast comb onto rock.
      float tooth = (flaw.r-.5)*.062 + (flaw.g-.5)*.075 + (flaw.a-.5)*.31 +
        (striae.b-.51)*1.23 + (flaw.b-.51)*.48 + (striae.g-.5)*.12;
      diffuseColor.rgb *= max(.26,1.+tooth);
      float lens=abs(shale.y-.17*shale.x+.32*sin(shale.x*.39)+.17*striae.g);
      float oxide=1.-smoothstep(.019,.093,abs(fract(.62*lens)-.5));
      diffuseColor.rgb *= mix(vec3(1.),vec3(.99,.83,.68),oxide*smoothstep(.22,.74,striae.g)*.42);
      diffuseColor.rgb += vec3(.34,.207,.102) * max(0.,striae.b-.60);
    `)}:e=>{e.uniforms.pigment={value:Ye()},e.vertexShader=`varying vec3 sodP;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
sodP=position;`),e.fragmentShader=`varying vec3 sodP; uniform sampler2D pigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Fine marks roll down the front of a lock rather than ending at
      // the horizontal surface. Same mip chain as the painted sward.
      vec2 uv = vec2(sodP.x+.35*sodP.z, sodP.z-.71*sodP.y);
      vec4 ink=texture2D(pigment,uv*vec2(.18,.29));
      diffuseColor.rgb *= 1.+(ink.r-.5)*.37 + (ink.g-.5)*.27;
    `)},t}function Kr(e){let t=new Float32Array(e.length*2);return t.set(e),t}var qr=class{mineral;verts=0;count=0;pos=new Float32Array(12288);col=new Float32Array(12288);idx=new Uint32Array(12288);uv;jade;constructor(e=!1,t=!1){this.jade=t,this.mineral=e,e&&(this.uv=new Float32Array(8192))}push(e,t,n,r=0,i=0){let a=this.verts++,o=a*3;return o===this.pos.length&&(this.pos=Kr(this.pos),this.col=Kr(this.col),this.uv&&=Kr(this.uv)),this.uv&&(this.uv[2*a]=n??e.x-.78*e.z,this.uv[2*a+1]=e.y+.51*r+i),this.pos[o]=e.x,this.pos[o+1]=e.y,this.pos[o+2]=e.z,this.col[o]=t.r,this.col[o+1]=t.g,this.col[o+2]=t.b,a}tri(e,t,n){if(this.count===this.idx.length){let e=this.idx;this.idx=new Uint32Array(e.length*2),this.idx.set(e)}this.idx[this.count++]=e,this.idx[this.count++]=t,this.idx[this.count++]=n}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}mesh(){let e=this.mineral,t=new z;t.setAttribute(`position`,new I(this.pos.subarray(0,this.verts*3),3)),t.setAttribute(`color`,new I(this.col.subarray(0,this.verts*3),3)),this.uv&&t.setAttribute(`uv`,new I(this.uv.subarray(0,this.verts*2),2));let n=this.idx.subarray(0,this.count);t.setIndex(new I(this.verts<=65535?new Uint16Array(n):n,1)),t.computeBoundingSphere();let r=e?Wr??=Gr(!0):Ur??=Gr(!1),i=new R(t,r);return i.name=e?`Whistlepine / slab mantle`:`Whistlepine / wind-combed hem`,i.raycast=()=>{},i}},Jr=class{path;length;constructor(e){let t=e[0].s;this.path=e.map(e=>({...e,s:e.s-t})),this.length=this.path.at(-1).s}at(e){let t=this.path,n=0,r=t.length-1;for(e=Br(this.length,Vr(0,e));r-n>1;){let i=zr((n+r)*.5);t[i].s>e?r=i:n=i}let i=t[n],a=t[r],o=(e-i.s)/(a.s-i.s||1),s=i.nx+(a.nx-i.nx)*o,c=i.nz+(a.nz-i.nz)*o,l=Rr(s,c)||1;return{x:i.x+(a.x-i.x)*o,z:i.z+(a.z-i.z)*o,nx:s/l,nz:c/l,s:e,y:i.y+(a.y-i.y)*o,floor:i.floor+(a.floor-i.floor)*o}}};function q(e,t,n,r=0){return new Hr(e.x+e.nx*t-e.nz*r,e.y+n,e.z+e.nz*t+e.nx*r)}var{cols:Yr,rows:Xr}=B,{sin:Zr,abs:Qr,min:J,max:$r,hypot:ei,ceil:ti}=Math,{lerp:ni,clamp:ri,smoothstep:ii}=e;function ai(e,t){let n=[],r=[],i=e.at(-1),a=t(i);for(let o of e){let e=t(o);if(a*e<0){let t=a/(a-e),s=[ni(i[0],o[0],t),ni(i[1],o[1],t)];n.push(s),r.push(s)}e>=0&&n.push(o),e<=0&&r.push(o),i=o,a=e}for(let t of[n,r]){let n=0;for(let e=0,r=t.length-1;e<t.length;r=e++)n+=(t[e][0]-t[r][0])*(t[e][1]+t[r][1]);if(Qr(n)<.074)return[e]}return[n,r]}var oi={recess:K(`#532e42`),shale:K(`#7a4d66`),iron:K(`#b35646`),coral:K(`#f2824b`),apricot:K(`#ffb666`),quartz:K(`#ffdda5`)},si={recess:K(`#766657`),shale:K(`#ae9b8b`),iron:K(`#d8b697`),coral:K(`#ffe0ba`),apricot:K(`#fff0d3`),quartz:K(`#fff9ec`)};function ci(e,t,n,r=0){let i=e.x+e.nx*n-e.nz*r,a=e.z+e.nz*n+e.nx*r;return i>.01&&i<Yr-.01&&a>.01&&a<Xr-.01&&Qr(t.heightAt(i*2,a*2)/2-e.floor)<.012}function li(e,t,n){let r=ti(e.length/.17),i=new Float32Array(r+1);for(let a=0;a<=r;a++){let o=e.at(e.length*a/r),s=t([o.x,o.z],[o.nx,o.nz],o.floor),c=.43;if(!n)c=.14;else if(o.floor<-.99)c=.095;else if(o.floor>0&&Qr(o.floor/.75-Math.round(o.floor/.75))>.002)c=.032;else if(s>.01)c=J(.42,s+.03);else for(let e of[.105,.21,.33,.495])if(!ci(o,n,e)){c=$r(.018,e-.136);break}i[a]=c}return t=>{let n=ri(t*r/e.length,0,r),a=J(r-1,Math.floor(n));return ni(i[a],i[a+1],n-a)}}function ui(e,t,n,r,i=!1){let{batch:a,rim:o,offset:s,rng:c,limit:l,site:u}=e,{recess:d,shale:f,iron:p,coral:m,apricot:h,quartz:g}=a.jade?si:oi,_=0,v=0;for(let[e,n]of t)_+=e,v+=n;_/=t.length,v/=t.length;let y=o.at(_),b=y.y-y.floor,x=(c()-.26)*.236,S=(c()-.5)*.17,C=ri(.26+.44*(.57*y.nz-.72*y.nx)+r+.28*(c()-.5),0,1),w=ii(C,.147,.88),T=f.clone().lerp(p,.18+.44*C).lerp(m,.81*w).multiplyScalar(.83+.224*c()),E=y.x*.47-y.z*.56+2.89*Zr(_*2.7+v*4.8),D=2.27*Zr(y.z*1.52+y.x*.72+v*7.37+_*.42),O=_+v*1.6,k=(e,t)=>{let r=o.at(e),a=r.y-r.floor,c=.031*Zr(e*3.1+t*5.6)+.012*Zr(e*9.68-t*4.6),u=ni(r.y-J(.054,a*.17),r.floor-.003,t)+c*t*(1-t)*4*J(1,a),d=i?.068*(t-v)-.025*(e-_):ri((t-v)*x+(e-_)*S,-.079,.079),f=ii(J(e,o.length-e),0,.46),p=ii(r.y-u,.07,J(.36,.99*a)),m=$r(.025,n+d+.075*(t-.34))*(.36+.64*f)*(.18+.82*p),h=s([r.x,r.z],[r.nx,r.nz],u),g=J(m,l(e),r.floor<-.99?.004+.095*(1-ii(t,.32,1)):i?.43:.312),y=1-.984*ii(h,0,.35)*ii(t,.63,.988),b=.032*ii(h,.04,.48)*ii(t,.48,.93);return{at:e=>q(r,h+b+e*y,u-r.y),raise:g,u:E+e,slope:ii(h,0,.71)*(1-.59*t)}},A=e=>{let t=.8*(1-ii(e,.025,.31))+.55*ii(e,.72,1);return T.clone().lerp(d,t).multiplyScalar(1-.12*e)},j=k(_,v),M=j.at(j.raise);T.lerp(h,.25*j.slope);let N=t.at(-1);for(let e of t){let t=e[0]-N[0],r=e[1]-N[1],o=ei(t,r*b);if(o<1e-4){N=e;continue}let s=ri(t/o,-1,1),l=s>.47&&N[1]+e[1]>.17,x=l?ii(n,.179,.31)*ii(s,.46,.91):0,S=ri(.57*C+.24*s+.13*r,.03,.95),E=$r(x*(.13+.84*w),l?.23*S:.052*S),P=d.clone().lerp(p,.15+.24*E).lerp(m,.31*E),F=T.clone().lerp(f,.36*(1-S)).lerp(h,E*.86),I=F.clone().lerp(g,E*(.48+.38*w));N[1]>.99&&e[1]>.99&&(F.lerp(d,.64),I.lerp(d,.55));let ee=.89+.114*s+.17*r+c()*.129,te=a.push(M,A(v).multiplyScalar(.982+.018*ee),j.u,j.raise,D),ne=j.slope>0&&$r(N[1],e[1])>.72,L=$r(o>.57?3:1,ti($r(Qr(t)/(ne?.223:.48),Qr(r)*b/.79))),re=.049+.021*v,ie=-1,ae=-1,oe=-1;for(let t=0;t<=L;t++){let n=J(.28,.164/o),r=L<3||t===0||t===L?t/L:ni(n,1-n,(t-1)/(L-2)),s=ni(N[0],e[0],r),c=ni(N[1],e[1],r),l=k(s,c),d=.5+.5*Zr(s*9.3+c*17.4+O),f=+(t===0||t===L)*(.59+.41*d),p=re*(.41+.71*d+1.37*f),m=ni(c,v,p),h=k(ni(s,_,p),m),g=J(i?.044:.084,h.raise*.38)*f,b=J(l.raise*.74,.017+(.019+.005*x)*d+g),S=a.push(l.at(-.008),P,l.u,0,D),C=a.push(l.at(l.raise-b),F.clone().multiplyScalar(.74+.29*d),l.u,.51*l.raise,D),w=h.at(h.raise-g),T=a.push(w,I.clone().multiplyScalar(.72+.5*d-.31*f),h.u,h.raise,D),E=A(m).multiplyScalar(ee-.135*f).lerp(I,x*.16+.043),j=a.push(w,E,h.u,h.raise,D),M=k(ni(s,_,.47),ni(c,v,.47)),ne=a.push(M.at(M.raise),A(ni(c,v,.47)).multiplyScalar(.69+.31*ee),M.u,M.raise,D);if(t&&(a.quad(ie,S,C,ae),a.quad(ae,C,T,oe),a.quad(j-5,j,ne,ne-5),a.tri(te,ne-5,ne)),u&&c>=.999&&y.floor>=0&&l.raise>.16){let e=l.at(l.raise);u.contact(e.x,e.z,y.floor,.38,151)}ie=S,ae=C,oe=T}N=e}}function di(e,t,n){let{site:r,batch:i}=e,{recess:a,shale:o,iron:s,coral:c,apricot:l,quartz:u}=i.jade?si:oi;if(!r||t.floor<0||t.y-t.floor<.85||!pi(t,e))return;for(let e of[-.61,-.3,0,.3,.61])for(let n of[.14,.39,.61])if(!ci(t,r,n,e))return;let d=lt(Math.round(t.x*17683+t.z*72787+t.s*103)),f=.24+d()*.117;for(let e=0;e<3;e++){let p=e===0?f:(.32+.26*d())*f,m=p*(.6+.43*d()),h=e===0?0:(e===1?-.34:.279)*n,g=e===0?.267:.41+.05*d(),_=(e,n,r)=>q(t,g+n*p,r*m-(t.y-t.floor),h+e*p),v=s.clone().lerp(l,.174+.26*d()),y=s.clone().lerp(o,.06+.36*d()),b=y.clone().lerp(a,.65),x=_(0,0,0);r.contact(x.x,x.z,t.floor,p*1.63+.13,196);let S=i.push(_(-.13,0,1.05),v),C=[[-1,-.38],[.49,-.55],[.95,-.22],[.88,.41],[-.61,.62],[-1,.29]],w=-1;for(let e=0;e<=C.length;e++){let[t,r]=C[e%C.length],a=.81-.28*t*n+.15*r,o=v.clone().multiplyScalar(.86+.14*t+.15*r),s=y.clone().lerp(c,.19+.17*t),l=_(t*.63+.13,r*.67,a),d=i.push(_(t,r,-.11),b);i.push(_(t*.88+.09,r*.97,a-.12),s),i.push(l,v.clone().lerp(u,.43)),i.push(l,o),e&&(i.quad(w,d,d+1,w+1),i.quad(w+1,d+1,d+2,w+2),i.tri(S,d+3,w+3)),w=d}}}function fi(e,t,n,r,i){let a=t.length;if(a<.11)return;let o={batch:e,rim:t,offset:n,rng:r,site:i,limit:li(t,n,i)},s=r()*9,c=e=>.5+.109*Zr(s+e*.78)+.09*Zr(2*s-.28*e),l=0,u=0,d=2.1+r()*4,f=1.2+s*.18;for(;l<a-1e-4;){let e=t.at(l),n=e.y-e.floor,p=.94+.31*J(n,2.4)+r()**1.14*1.94,m=J(a,l+p);for(let n=l+.66;n<m;n+=.18){let r=t.at(n);if(r.nx*e.nx+r.nz*e.nz<.812){m=n;break}}a-m<.57&&(m=a);let h=Zr(s+.59*m),g=ri((.38+.35*h+.45*(r()-.5))*n,$r(-.19*(m-l),u-m+.26),J(.46*(m-l),.51*(a-m))),_=m===a?m:J(a-.25,m+g),v=(l+m)*.5,y=[[l,0],[m,0],[_,1],[u,1]],b=.237*Zr(s+l*.89)+.09*Zr(m*3.1),x=ri(.46+.95*(c(v)-.5)+.38*(r()-.5),.18,.79),S=(c(m)-c(l))/(m-l)+(.134+.54*(r()-.52))/$r(1,n),C=n>.74&&m-l>.5&&(r()<.74||n>2.42)?ai(y,([e,t])=>t-x-(e-v)*S):[y],w=mi(n)*(.226+r()*.121),T=.079+r()*.091,E=C.length===2&&r()<.57,D=v+(r()-.5)*(m-l)*.49;for(let[e,t]of C.entries()){let i=e===0,a=E?i?w:T:i?.079+.182*r():.114+.098*r(),s=m-l>.97&&n>1.25&&r()<.52,c=i?.19:-.226,u=s?n>2.02&&r()<.58?ai(t,([e,t])=>t-(x+c)-(e-v)*(S-.041)):ai(t,([e,t])=>e-D-(.55+.24*h)*(t-.5)):[t];for(let[e,t]of u.entries())ui(o,t,a*(1-e*.34),b+.134*(.5-e))}if(v>f&&m-l>1.28&&n>=1.15&&i){let e=t.at(v),r=(m-l)*.468;if(e.floor>=0&&[l,v-r*.5,v,v+r*.5,m].every(e=>{let n=t.at(e);return ci(n,i,.09)&&pi(n,o)})){let t=.232+.406*(.5+.5*Zr(v*3.1+s)),i=.04+.13*Qr(h),a=[[v-r,t+.035],[v-r*.84,t-i],[v+.36*r,t+.018],[v+r*.63,t+.108],[v+r*1.05,1],[v-r*.54,1]],c={...o,rng:lt(Math.round(e.x*73727+e.z*29873))},l=.036+.274*Zr(v*1.86+s),u=r>1.17&&n>1.4&&h>.02?ai(a,([e,t])=>e-v-r*(.6*t-.16)):[a];for(let[e,t]of u.entries())ui(c,t,.415-e*.041,l-.166*e,!0);f=v+2.4+3.06*Qr(h)}}v>d&&v<a-.83&&(di(o,t.at(v),r()<.5?-1:1),d=v+3.8+5.4*r()),l=m,u=_}}function pi(e,t){return t.limit(e.s)>.414&&t.offset([e.x,e.z],[e.nx,e.nz],e.floor)<.001}function mi(e){return .34+.66*ii(e,.31,1.41)}var{cols:hi,rows:gi}=B,{sin:Y,cos:_i,min:vi,max:yi}=Math,{clamp:bi}=e,xi=d,Si={under:K(`#41401a`),ivy:K(`#64751d`),moss:K(`#9ca926`),grass:K(`#b6bf39`),reed:K(`#d8bf34`),tip:K(`#ecda53`)},Ci={under:K(`#285633`),ivy:K(`#518d39`),moss:K(`#77b043`),grass:K(`#90cf52`),reed:K(`#a8dd5d`),tip:K(`#c5ed76`)};function wi(e){return bi(.295+.39*Y(e.x*1.42+e.z*.66)+.29*_i(e.z*2.7-e.x*.74)+.31*Y(e.x*.62-e.z*.89)+.11*yi(0,e.nz-e.nx*.4),0,1)}function Ti(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c}=e.jade?Ci:Si,l=Math.ceil(t.length/n),u=-1;for(let n=0;n<=l;n++){let d=t.at(n/l*t.length),f=d.s,p=wi(d),m=.096+.061*p+.047*Y(f*5)+.011*r(),h=vi(.91*(d.y-d.floor),.148+.044*Y(f*12.7)+.077*Y(f*4.4)+r()*.064),g=o.clone().lerp(a,.44-.33*p).multiplyScalar(.82+.26*r()),_=s.clone().lerp(c,p*p*.61).multiplyScalar(.66+.26*r()),v=e.push(q(d,-.12-r()*.062,-.01),g);if(e.push(q(d,.013+.052*Y(f*4.1),.009+p*.013+.019*Y(f*4.85)),_),e.push(q(d,m,-.022-r()*.042),g),e.push(q(d,m+.014,-h*.83),g.multiplyScalar(.55)),e.push(q(d,.004,-h),i),n>0)for(let t=0;t<4;t++)e.quad(u+t,v+t,v+t+1,u+t+1);u=v}}function Ei(e,t,n,r,i,a,o,s){let c=i.clone().multiplyScalar(.73),l=e.push(t.clone().sub(i),a),u=e.push(t.clone().add(i),a),d=e.push(n.clone().sub(c),o),f=e.push(n.clone().add(c),o),p=e.push(r,s);e.quad(l,u,f,d),e.tri(d,f,p)}function Di(e,t,n,r){let{under:i,ivy:a,moss:o,grass:s,reed:c,tip:l}=e.jade?Ci:Si,u=wi(t),d=Y(t.x*3.47-t.z*2.35+.7*_i(t.x*5.2+t.z*6.4)),f=.5+.5*_i(t.z*5.91+t.x*5.19+1.15*Y(t.z*5.6-t.x*1.83)),p=u**1.5,m=.24+.76*f,h=.108+.043*m+.044*u+.026*n(),g=Y(5.9*t.s+2.7*d+1.6*f),_=Y(21.3*t.s+2.8*g),v=.057*g+.027*_,y=(.64+.47*n())*(.097+.232*m+.061*u),b=vi(.89*(t.y-t.floor),y),x=.128*d-.039-.147*t.nz-.089*t.nx+.117*(n()-.5)+.101*g,S=.029+.06*f+.044*u+.046*(n()-.3)+.014*_,C=(.057+n()*.039)*(.96+.17*u+.06*_),w=a.clone().lerp(o,.28+.44*u),T=s.clone().lerp(l,p*(e.jade?.61:.67)).multiplyScalar(.67+.34*n()+.114*u),E=w.clone().lerp(s,.7).multiplyScalar(.76+n()*.25),D=w.clone().lerp(T,.15+.31*p),O=i.clone().lerp(w,.33+.19*u),k=(n,r,i,a,o)=>{let s=e.push(q(t,n,r-C*.15,i-a),o);return e.push(q(t,n+C*.17,r+.008,i+a),o.clone().multiplyScalar(.88+.21*u)),s},A=k(-.146-n()*.24,-.018,-x*.22,C*.84,E);k(-.006+v,S,.16*x+.027*_,C,T),k(h+.052+.41*v,-b*.2,x*.55+.035*_,C*.69,D),e.push(q(t,h+.071+.046*Y(t.s*16),-b,x+.046*g),O),e.quad(A,A+1,A+3,A+2),e.quad(A+2,A+3,A+5,A+4),e.tri(A+4,A+5,A+6);let j=.41+.24*d+.25*(n()-.5)+.29*g,M=_i(j),N=-Y(j),P=.14+.36*p+.14*n(),F=(r,i,a)=>{let s=q(t,-r,-.014),l=P*(.65+.54*n())*i,d=(.032+n()*.033)*i,f=.095*_+.076*g,m=s.clone().add(new xi(l*(M*.45-N*f),S*.67,l*(N*.45+M*f))),h=s.clone().add(new xi(M*l,.041+u*.128*n(),N*l)),v=o.clone().lerp(c,p*.79).multiplyScalar(.81+.3*n());Ei(e,s,m,h,new xi(-N*d,a*d,M*d),E,v.lerp(T,.56),T)};F(.12+.22*n(),1,.35),n()<.94*r*p&&F(.21+.51*n(),.82,.21);let I=.5+.5*Y(t.s*27.4+t.x*11-t.z*7),ee=T.clone().lerp(l,.104+.17*I);for(let n of[-1,1]){if(n===1?I>.78*r:I<1-.61*r)continue;let i=(.72+.35*I)*n,a=new xi(-t.nz*C*.29,.009,t.nx*C*.29),o=.52+.43*I+.235*i,s=w.clone().lerp(T,.11+.27*I);Ei(e,q(t,-.036+v,S*1.12,.032*i),q(t,h+.078+.4*v,-.064*b,x*.48+.055*i+.036*_),q(t,h+.122+.033*i,-b*o,x*1.07+.082*i+.05*g),a,ee,T.clone().lerp(D,.24),s)}if(f>.48){let r=new xi(-t.nz*C*.45,.032,t.nx*C*.45);Ei(e,q(t,.042+v,S*1.14,.018),q(t,h+.107,-.109*b,x*.49+.024*_),q(t,h+.143,-b*(.45+.56*n()),x*1.21+.085*d+.025*g),r,T,D,w.clone().lerp(i,.19))}}function Oi(e,t,n,r){let i=q(t,.074,-.039),a=K(e.jade?`#aff063`:`#c6d637`),o=K(e.jade?`#489437`:`#79a52a`),s=K(e.jade?`#204f25`:`#304418`);for(let c=0;c<5;c++){let l=(c-2)*.49+n()*.11-.04,u=r*(1.03-.42*l*l)*(.73+.49*n()),d=Math.sin(l*1.32),f=new xi(t.nx,0,t.nz),p=new xi(-t.nz,0,t.nx),m=f.clone().multiplyScalar(.65-.2*Math.abs(l)).addScaledVector(p,d*.83),h=p.clone().multiplyScalar(.93).addScaledVector(f,-d).normalize(),g=e=>i.clone().addScaledVector(m,u*(e+.36*Y(e*Math.PI))).addScaledVector(p,l*u*e*e*.31).add(new xi(.047*e*e,u*(.59*e-1.42*e*e),0)),_=s.clone().lerp(o,.38+.32*n()),v=-1,y=-1;for(let t=0;t<=10;t++){let r=.9*(t/10)**.8,i=g(r),c=.017*u*(1-r*.79),l=e.push(i.clone().addScaledVector(h,-c),_),d=e.push(i.clone().addScaledVector(h,c),_);if(t&&e.quad(v,l,d,y),v=l,y=d,!(t<1||t===10))for(let t of[-1,1]){let i=g(r+(t>0?.022:0)),c=(.028+.175*Y((r+.1)*2.83))*(1-.22*r)*u,l=g(r+.104).addScaledVector(h,c*t),d=g(r+.064).addScaledVector(h,c*.67*t);d.y+=c*.22,l.y-=c*.069,d.addScaledVector(f,c*.28),l.addScaledVector(f,c*.18);let p=o.clone().lerp(a,.06+.71*n()).multiplyScalar((1-.56*r)*(.75+.17*t)),m=g(r+.052).sub(g(r)).normalize().multiplyScalar(u*(.062+.016*r)),v=e.push(i.clone().addScaledVector(m,-.42),s);e.push(d.clone().sub(m),p.clone().multiplyScalar(.52)),e.push(l,p.clone().multiplyScalar(.64)),e.push(d.clone().add(m),p.clone().multiplyScalar(.62)),e.push(i.clone().addScaledVector(m,.7),_),e.push(d.addScaledVector(f,.025*u),p.clone().multiplyScalar(1.38)),e.tri(v,v+1,v+5),e.tri(v+1,v+2,v+5),e.tri(v+2,v+3,v+5),e.tri(v+3,v+4,v+5),e.tri(v+4,v,v+5)}}}}function ki(e,t,n,r,i,a,o){let{ivy:s,moss:c}=e.jade?Ci:Si,l=K(e.jade?`#817a71`:`#553d3e`),u=K(e.jade?`#235331`:`#344522`),d=K(e.jade?`#ffedcd`:`#ffa261`),f=K(e.jade?`#fffef4`:`#ffa51f`),p=K(e.jade?`#fff5ce`:`#fbd656`);for(let m=.8+3.1*n();m<t.length-.51;m+=(3.1+4*n())/r){let r=t.at(m),h=r.y-r.floor;if(h<.71||r.floor<-.01||r.x<.6||r.z<.6||r.x>hi-.6||r.z>gi-.6)continue;let g=a([r.x,r.z],[r.nx,r.nz],r.floor),_=.13*bi(g/.38,0,1),v=(e,t,n)=>q(r,g+n-_,t-h,e),y=(e,t)=>{let n=v(e,0,t);return n.x>.05&&n.z>.05&&n.x<hi-.05&&n.z<gi-.05&&Math.abs(i(n.x*2,n.z*2)/2-r.floor)<.012};if(![-.53,0,.53].every(e=>y(e,.24)&&y(e,.62)))continue;let b=n()<.5?-1:1,x=.106+.081*n();for(let t=0;t<3;t++){let i=t===0?0:t===1?-.22*b:.255*b,a=.3+.066*n(),s=x*(t===0?1:.4+.27*n()),c=v(i,0,a);o(c.x,c.z,r.floor,.165+1.57*s,187);let u=l.clone().lerp(d,.21+n()*.33),f=e.push(v(i-.046,s*1.14,a),u.clone().lerp(d,.44)),p=-1;for(let t=0;t<=6;t++){let n=t*Math.PI/3,r=_i(n)*s*1.32,o=Y(n)*s,c=u.clone().lerp(l,.24+.22*Y(n*2)),d=e.push(v(i+r,-.03,a+o),l);e.push(v(i+.78*r-.025,s*(.77+.22*_i(n*3)),a+.81*o),c),t&&(e.quad(p,d,d+1,p+1),e.tri(f,d+1,p+1)),p=d}}let S=-.19*b,C=v(S,0,.4);o(C.x,C.z,r.floor,.51,154);for(let t=0;t<17;t++){let t=S+.48*(n()-.5),i=(n()-.5)*.51,a=(.11+.22*n())*(1-Math.abs(i)),o=v(t+i*.54,.76*a,.42),l=v(t+i,.97*a,.415+.091*n()),d=new xi(-r.nz,.29,r.nx).multiplyScalar(.034+n()*.027);Ei(e,v(t,-.018,.27),o,l,d,u,s,c.clone().multiplyScalar(.58+n()*.61))}if(n()<.66)for(let t=0;t<3;t++){let i=S+.16*(t-1),a=v(i,.16+.126*n(),.49),o=new xi(-r.nz,0,r.nx),c=e.push(v(i-.016,-.014,.39),u);e.push(v(i+.016,-.014,.39),u),e.push(a.clone().addScaledVector(o,.011),s),e.push(a.clone().addScaledVector(o,-.011),s),e.quad(c,c+1,c+2,c+3);let l=e.push(a,p),d=new xi(-r.nx*.75,.67,-r.nz*.75);for(let n=0;n<=10;n++){let r=n*Math.PI*.2+1.7*t,i=n%2?.031:.057,s=a.clone().addScaledVector(o,_i(r)*i).addScaledVector(d,Y(r)*i);s.y+=n%2?0:.012,e.push(s,n%2?f:p),n&&e.tri(l,l+n,l+n+1)}}}}function Ai(e,t,n,r){Ti(e,t,.117/r,n);for(let i=.021;i<t.length;i+=(.062+n()*.081)/r)Di(e,t.at(i),n,r);for(let i=.73+n()*3.8;i<t.length-.41;i+=(6.8+n()*9.1)/r){let a=t.at(i);a.floor<-.97||vi(a.x,hi-a.x,a.z,gi-a.z)<1.36||a.y-a.floor<.72||n()>.88*r||Oi(e,a,n,vi((a.y-a.floor)*.87,.77+n()*.56))}}var{cols:ji,rows:Mi}=B,{abs:Ni,ceil:Pi,floor:Fi,max:Ii,min:Li,sqrt:Ri,round:zi}=Math,Bi=4,Vi=ji*Bi,Hi=Mi*Bi,Ui=Vi*Hi,{smoothstep:Wi}=e,Gi=1.65;function Ki(e,t){return`(1.+vec3(.144,.102,.018)*${e}.r*(.5+.5*dot(${t},vec2(.78,-.62))))
         *(1.-vec3(.51,.42,.27)*${e}.g)`}function qi(){let e=new Uint8Array(Ui*4),t=new Uint8Array(e.length);for(let t=0;t<e.length;t+=4)e[t+2]=e[t+3]=128;t.set(e);let n=new r(e,Vi,Hi,k);n.name=`Whistlepine / pressure and nap`,n.magFilter=n.minFilter=T,n.needsUpdate=!0;let i=new(Ui>65535?Uint32Array:Uint16Array)(Ui),a=new Uint8Array(Ui),o=0;function s(e){a[e]||(a[e]=1,i[o++]=e)}function c(){let t=new Uint8Array(e.length),n=new(Ui>65535?Uint32Array:Uint16Array)(Ui),r=0;function i(){for(;r;){let e=n[--r];t[e*4]=t[e*4+1]=0,s(e)}}function a(e,i,a,o,c,l,u,d,f){if(a<0)return;let p=Ii(0,Fi((e-o-u)*Bi)),m=Li(Vi,Pi((e+o+u)*Bi)),h=Ii(0,Fi((i-c-u)*Bi)),g=Li(Hi,Pi((i+c+u)*Bi));for(let _=h;_<g;_++)for(let h=p;h<m;h++){let p=_*Vi+h,m=p*4;if(b&&Ni(b((h+.5)/Bi,(_+.5)/Bi)-a)>.12)continue;let g=(h+.5)/Bi-e,v=(_+.5)/Bi-i,y=Ni(g)-o+l,x=Ni(v)-c+l,S=Ii(y,0),C=Ii(x,0),w=Ri(S*S+C*C),T=Li(0,Ii(y,x))+w-l,E=zi(255*d*(1-Wi(T,-.045,u)));if(E<1||(t[m]||(n[r++]=p,s(p)),t[m+1]=Ii(t[m+1],zi(f*(1-Wi(T,-.23,.29)))),E<=t[m]))continue;t[m]=E;let D=Li(1,E/136)*127/Ii(.01,w);t[m+2]=128+zi((g<0?-S:S)*D),t[m+3]=128+zi((v<0?-C:C)*D)}}return{bytes:t,clear:i,stamp:a}}let l=c(),u=c(),d=c(),f=c(),p=[l,u,d,f],m=new(Ui>65535?Uint32Array:Uint16Array)(Ui),h=new Float32Array(Ui),g=new Uint8Array(e.length),_=0;function v(){let r=!1;for(;o;){let n=i[--o],s=n*4;a[n]=0;let c=0,l=0,u=128,d=128;for(let{bytes:e}of p)l=Ii(l,e[s+1]),e[s]>c&&(c=e[s],u=e[s+2],d=e[s+3]);(c!==t[s]||u!==t[s+2]||d!==t[s+3]||l!==e[s+1])&&(r=!0,e[s+1]=t[s+1]=l,t[s]=c,t[s+2]=u,t[s+3]=d,c<e[s]?(h[n]||(m[_++]=n),h[n]=Gi,g[s]=e[s],g[s+2]=e[s+2],g[s+3]=e[s+3]):(e[s]=c,e[s+2]=u,e[s+3]=d,h[n]&&(h[n]=-1)))}r&&(n.needsUpdate=!0)}function y(r){if(!_||r<=0)return;let i=!1;for(let n=_-1;n>=0;n--){let a=m[n],o=a*4,s=h[a]=Ii(0,h[a]-r);s||(m[n]=m[--_]);let c=s/Gi,l=c*c*(2-c);for(let n=o;n<=o+3;n++)if(n!==o+1){let r=zi(t[n]+(g[n]-t[n])*l);e[n]!==r&&(e[n]=r,i=!0)}}i&&(n.needsUpdate=!0)}let b,x=(e,t)=>b?.(Li(ji-.001,Ii(0,e)),Li(Mi-.001,Ii(0,t)))??0,S=[];function C(e){S=e,l.clear();for(let{kind:e,at:[t,n]}of S){if(e===`Lake`)continue;let[r,i]=e===`Base`?[ve,ve]:be(e)??[.75,.75];l.stamp(t,n,x(t,n),r/2,i/2,.2,.53,1,247)}v()}let w=[],E=0,D=!1;function O(e){let t=!1,n=0,r=0;for(let i of e){if(i.motion?.phase===`jump`)continue;if(i.motion&&i.motion.lift>.03){r++;continue}let e=zi(i.x*Bi/2)+zi(i.z*Bi/2)*(Vi+1);w[n]!==e&&(w[n]=e,t=!0),n++}if(r!==E&&(E=r,D=!0),t||n!==w.length){w.length=n,d.clear();for(let e of w){let t=e%(Vi+1)/Bi,n=Fi(e/(Vi+1))/Bi;d.stamp(t,n,x(t,n),.465,.465,.17,.51,1,242)}v()}}let A=!1,j=!1,M={bind(e){b=e,C(S),y(1/0)},begin:u.clear,prop(e,t,n,r,i){let a=r*.51;u.stamp(e,t,n,a,a,a,Li(.51,.28+.16*a),Li(1,i/178),0)},end:v,step(e,t,n,r){A||=(f.clear(),!0);let i=.125+.075*r;f.stamp(e/2,t/2,n/2,i,i,i,.31+.12*r,.84+.16*r,31+29*r)}};function N(){f.clear(),j=A=!1,D=E>0,v(),y(1/0)}let P=e=>e>0||D?M.step:void 0;function F(e,t=!1){return(e>0||D)&&(A||j)&&(A||f.clear(),j=A,A=!1,v()),D=!1,y(t?1/0:e),_>0}return{texture:n,pins:C,occupy:O,advance:F,sole:M,sampleFeet:P,reset:N}}var Ji=`
  uniform sampler2D flood;
  uniform float floodTime;
  const vec2 uBox=vec2(${Te.w}.,${Te.d}.);
  const vec2 uTexel=1./(uBox*2.);
  #define uField flood
  #define uTime floodTime
  ${We}
  ${Le}
  #undef uField
  #undef uTime

  // Input: a planted foot in Studio units. XY points away from the pool,
  // Z bunches the dry pile, W lays it flat and buries it under the lip.
  vec4 napFront(vec3 foot) {
    vec3 p=foot*2.;
    vec2 uv=p.xz/uBox;
    vec2 raw=texture2D(flood,uv).rg;
    if(raw.g<=-.18 || raw.r<p.y-.31)return vec4(0.);
    float shelf=smoothstep(-.30,-.10,raw.r-p.y);
    if(raw.g>=.26)return vec4(0.,0.,0.,shelf);
    vec2 edge=bodyAt(p.xz).rg;
    // Keep an extrapolated pool below a wall from shaving the dry top.
    float seat=smoothstep(-.30,-.10,edge.r-p.y);
    float nearBand=smoothstep(-.18,-.12,raw.g)*(1.-smoothstep(.17,.26,raw.g));
    float wet=mix(shelf*smoothstep(-.004,.053,raw.g),
                  seat*smoothstep(-.004,.053,edge.g),nearBand);
    float ridge=nearBand*seat*smoothstep(-.139,-.030,edge.g)*(1.-wet);
    if(ridge<=0.)return vec4(0.,0.,0.,wet);
    // A flat remnant should only mat the grass, not stand it on end.
    vec2 e=vec2(uTexel.x,0.), n=vec2(0.,uTexel.y);
    vec2 g=vec2(texture2D(flood,uv-e).g-texture2D(flood,uv+e).g,
                texture2D(flood,uv-n).g-texture2D(flood,uv+n).g);
    float slope=length(g);
    return vec4(g/max(.045,slope),ridge*smoothstep(.024,.13,slope),wet);
  }
`,{cols:Yi,rows:Xi}=B,{max:Zi,min:Qi,sin:$i,cos:ea,floor:ta}=Math,na=class{roots=[];shapes=[];phases=[];bounds=new se;plant(e,t,n,r,i,a,o,s){this.roots.push(e,t,n,r),this.shapes.push(i,a,o,s);let c=1.12*e-.37*n+.66*$i(n*1.67+e*.69),l=1.87*c+n*1.72;this.phases.push($i(c)*32767,ea(c)*32767,$i(l)*32767,ea(l)*32767);let{min:u,max:d}=this.bounds;u.set(Qi(u.x,e),Qi(u.y,t),Qi(u.z,n)),d.set(Zi(d.x,e),Zi(d.y,t),Zi(d.z,n))}batch(e,t,n){let r=new ue;r.setIndex(e.idx),r.setAttribute(`position`,new P(e.pos,3)),r.setAttribute(`color`,new P(e.colour,3)),r.setAttribute(`normal`,new P(e.normals,3)),r.setAttribute(`tier`,new w(e.tiers,1)),r.setAttribute(`foot`,new P(e.feet,2)),r.setAttribute(`gustPhase`,new v(new Int16Array(this.phases),4,!0)),r.instanceCount=this.roots.length/4,r.setAttribute(`tuft`,new v(new Float32Array(this.roots),4)),r.setAttribute(`sweep`,new v(new Float32Array(this.shapes),4)),r.boundingBox=this.bounds.expandByScalar(1.3),r.boundingSphere=r.boundingBox.getBoundingSphere(new _);let i=new R(r,t);return i.name=n,i.receiveShadow=!0,i.raycast=()=>{},i}},ra=class{pos=[];colour=[];normals=[];idx=[];tier=0;tiers=[];feet=[];footX=0;footZ=0;point(e,t,n,r,i,a){return this.feet.push(this.footX,this.footZ),this.tiers.push(this.tier),this.pos.push(e,t,n),this.colour.push(r,i,a),this.normals.push(-.05*r,1,.08*(i-.5)*r),this.pos.length/3-1}leaf(e,t,n,r,i,a,o,s){this.footX=e,this.footZ=t;let c=this.point(e,-.055,t-r*.79,0,0,o);this.point(e+.14*n,.12*i,t+r*.9,.1,1,o),s&&(this.point(e+.34*n,.68*i,t+.29*a-r*.94,.48,0,o),this.point(e+.43*n,.76*i,t+.33*a+r*.84,.58,1,o),this.idx.push(c,c+1,c+2,c+2,c+1,c+3));let l=this.point(e+n,i,t+a,1,.58,o);this.idx.push(l-2,l-1,l)}};function ia(){let e=new ra,t=lt(230167);for(let[n,r]of[[0,6,9,15],[3,12,5,10],[8,14,1,7],[2,4,11,13]].entries()){e.tier=n;for(let n of r){let r=ta(n/4),i=(n%4-1.5+.7*(t()-.5))*.46-.23,a=(r-1.5+.73*(t()-.5))*.46;e.leaf(i,a,.72+.55*t(),.072+.038*t(),.68+.46*t(),(t()-.5)*.27,.1+.81*t(),n===0||n===10)}}return e}function aa(){let e=new ra;function t(t,n,r,i,a){let o=e=>({x:t+r*e*(.24+.76*e),y:i*(1.75*e-.75*e*e)-.014,z:n+a*e}),s=-1;for(let t=0;t<=10;t++){let n=t*.1,r=o(n),i=.016-.009*n,a=e.point(r.x-i,r.y+i*.3,r.z,n,.24,2);if(e.point(r.x+i*.62,r.y-i*.6,r.z-i,n,.54,2),e.point(r.x+i*.62,r.y-i*.6,r.z+i,n,.9,2),s>=0)for(let t=0;t<3;t++){let n=(t+1)%3;e.idx.push(s+t,s+n,a+t,a+t,s+n,a+n)}if(s=a,t<7)continue;let c=t%2==0?1:-1,l=t===10?.84:1,u=c*l*(t===10?.033:.113),d=(t,i,a,o)=>e.point(r.x+t*l,r.y+i*l,r.z+u*a,n,o,3),f=d(0,0,0,.4);d(.084,.024,.72,.26),d(.108,.06,.48,1),d(.12,.022,.13,.73),d(.209,.025,.97,.61),e.idx.push(f,f+1,f+2,f,f+2,f+3,f+1,f+4,f+2,f+2,f+4,f+3)}}t(-.18,-.086,.81,.98,-.161),t(.014,.103,.9,.72,.122);for(let t=0;t<7;t++)e.leaf((t%3-1)*.14,(t-3)*.06,.54+.21*$i(t*4.4),.04,.42+.14*ea(t*2),.12*$i(t),.72,!0);return e}function oa(e,t,n,r=!1){let i=new na,a=new na,o=r?128:112,s=r?88:75;for(let c=0;c<s;c++)for(let l=0;l<o;l++){let u=c*o+l,d=Math.imul(u+66,0x9e3779b1),f=lt(Math.imul(d^d>>>16,569420461)),p=(l+.5+.38*(f()-.5))*Yi/o,m=(c+.5+.38*(f()-.5))*Xi/s,h=e(p*2,m*2);if(h<=(r?.22:0)||!r&&h/2%.75!=0||t(p*2,m*2)!==`shelf`)continue;let g=h/2,_=(n,i)=>n>=0&&n<Yi&&i>=0&&i<Xi&&Math.abs(e(n*2,i*2)-h)<=(r?.127:0)&&t(n*2,i*2)===`shelf`,v=e=>_(p-e,m-e)&&_(p+e,m-e)&&_(p-e,m+e)&&_(p+e,m+e);if(!v(.21))continue;let y=.42*$i(.74*p+.4*m)+.27*ea(1.59*m-.5*p)+.38*ea(.65*m-.52*p),b=.5+.24*$i(.67*p+.84*m+2*y)+.26*ea(1.44*m-.57*p),x=.5+.5*$i(3.2*(m+.4*p+y)+.56*$i(1.8*p-m)),S=.49*b+.51*x,C=(.045+.038*S)*(.9+.2*f()),w=-.36+.245*y+.2*(f()-.5)+.07*$i(p*2.7+m),T=(.91+.18*f())*(f()<.5?1:-1),E=v(.54)?.216+.021*S:v(.37)?.164:.099,D=ea(w),O=$i(w);i.plant(p,g,m,C,E*D,E*O,T,S*.83+.17*f());let k=ta(c/8)*(o/8)+ta(l/8),A=Math.imul(k+141,0x7183bba3)>>>0;if(l%8!=1+A%6||c%8!=1+(A>>>8)%6||!v(.44)||v(1.62)&&f()>(r?.21:.135))continue;let j=.4+.23*f(),M=.47+.27*f(),N=p+j*1.27*D,P=m+j*1.27*O;_(N,P)&&_(N+.34*O,P-.34*D)&&_(N-.34*O,P+.34*D)&&(a.plant(p,g,m,M,j*D,j*O,T,.35+.65*f()),n(p,m,g,.33,82))}return{lawn:i,oats:a}}function sa(e,t){let n=t.matrixWorld.elements,r=e.matrixWorld.elements,i=t.projectionMatrix.elements,a=Math.abs(i[0]*r[0]);if(i[15]===1)return a;let o=Math.abs(n[13]-r[13]);return a*Math.abs(n[9])/Zi(.01,o)}var ca=`
  vec2 fieldSize=vec2(${Yi}.,${Xi}.);
  vec2 uvRoot=tuft.xz/fieldSize;
  float t=color.r;
  float wind=dot(gustPhase,air);
  float detail=tier<.5 ? 1. : smoothstep(tier,tier+1.,pileLevel);
  vec2 blade=position.xz;
  blade.y*=sweep.z;
  blade.x+=.085*wind*t*t;
  blade.y+=t*t*dot(gustPhase.xy,crosswind);

  // One pressure tap per vertex for the short pile. A pair of taller
  // stems can extend a further block; only those need to look ahead.
  vec4 pad=texture2D(pads,uvRoot);
  float load=pad.r;
  if(tuft.w>.3)load=max(load,texture2D(pads,uvRoot+.88*sweep.xy/fieldSize).r);
  float pressed=smoothstep(.015,.84,load);
  vec2 push=(pad.ba*255.-128.)/127.;
  contactLight=${Ki(`pad`,`push`)};
  float clip=1.-smoothstep(.67,.93,load);
  mat2 lay=mat2(sweep.xy,-sweep.y,sweep.x);
  vec2 reach=lay*blade;
  vec2 anchor=lay*(foot*vec2(1.,sweep.z));
  vec4 front=napFront(tuft.xyz+clip*vec3(anchor.x,0.,anchor.y));
  // Tip sweep follows the nearest edge; the roots remain planted. Sink
  // under the sole only at the end so we don't open holes in the fringe.
  reach+=push*t*t*min(.32,.078+tuft.w*.69);
  float rise=position.y*tuft.w*(1.-wind*.075*t)*(1.-.91*pressed);
  // First the approaching bead combs the pile out. Some stiffer blades
  // catch and climb its toe; soft ones give way. Keep roots anchored as
  // they fold under, so a retreat uncovers tips in place, not in clumps.
  if(front.z>0.) {
    float stiff=smoothstep(.05,.81,color.b+.31*(sweep.w-.5));
    float tufting=front.z*(1.-pressed);
    vec2 outward=front.xy;
    if(tuft.w<.3) {
      vec2 tangent=vec2(outward.y,-outward.x);
      float catchTip=smoothstep(.28,.92,front.z);
      float lift=tufting*catchTip*(.32+.68*stiff);
      float rake=.38*dot(tangent,sweep.xy)+.12*(sweep.w-.5)+.07*(color.b-.5);
      reach+=outward*t*tufting*(.080-.185*catchTip);
      reach+=lift*(tangent*(rake*t+(.103-.042*t)*(color.g-.5))-.78*(reach-anchor));
      rise*=1.-.50*tufting;
      rise+=lift*position.y*(.113+tuft.w);
    }else {
      reach+=tufting*t*outward*.16;
      rise*=1.-.6*tufting;
    }
    contactLight*=1.-tufting*(.28-.23*t);
  }
  reach=mix(reach,anchor,front.w);
  rise=mix(rise,-.018,front.w);
  // Newly visible fibres emerge in place instead of sliding out from
  // a patch centre as we zoom. Keep dormant leaves below the surface.
  vec3 transformed=tuft.xyz+clip*vec3(reach.x,mix(-.003,rise,detail),reach.y);
  here=transformed;
  rootY=tuft.y;
  fiber=vec4(color,clamp(sweep.w+.09*wind,0.,1.));
`,la=`
  #include <project_vertex>
  // Use the vertex already projected by Three, not a second MVP product.
  float span=projectionMatrix[0][0]*length(modelMatrix[0].xyz)*length(sweep.xy)/max(gl_Position.w,.1);
  // Judge the pair of seedheads by their husks rather than their
  // much longer stems, or they look like lit pixels in the wide shot.
  fidelity=smoothstep(.003,.020,span*(tuft.w>.3 ? .49 : 1.))*clip*detail;
`;function ua(e,t){return`
  vec2 p=here.xz;
  ${t}
  float turn=fiber.g-.5;
  float tip=fiber.r;
  float sheenTip=fiber.a;
  vec3 turf=diffuseColor.rgb;
  vec3 light=${e?`vec3(.494,.894,.222)`:`vec3(.834,.822,.134)`};
  // Start at the local pigment, not a row of dark cut ends. A muted
  // fold just above the root rolls over to a small sunlit brush tip.
  float turnUp=smoothstep(.05,.52,tip);
  float flick=smoothstep(.24,1.,tip);
  float fold=.13*turn+.17*(fiber.b-.5)+.11*(sheenTip-.5);
  vec3 blade=turf*(1.+turnUp*(fold-.072+.086*flick));
  blade=mix(blade,light,flick*(.12+.32*sheenTip));
  if(fiber.b>1.5){
    float gold=smoothstep(.05,.94,tip);
    blade=mix(turf*.55,vec3(1.31,1.07,.15),.12+.82*gold);
    if(fiber.b>2.5)blade=${e?`vec3(1.27,1.28,.61)`:`vec3(1.43,1.1,.19)`}*(.9+.74*turn);
  }
  turf=mix(turf,blade,.08+.92*fidelity)*contactLight;
  diffuseColor.rgb=turf;
`}function da(t,n,r=!1,i=Qe(r),a=!1){let o=qi();o.pins(t.pins);let s={value:0},c={value:null},l={value:0},u=new L({roughness:.92,side:2,vertexColors:!0}),d={value:new E},f={value:new ae},p={value:4};u.name=`Whistlepine / velvet sward`+(r?` / jade`:``),u.customProgramCacheKey=()=>u.name+(a?` / sculpted`:``),u.onBeforeCompile=e=>{Object.assign(e.uniforms,{air:d,crosswind:f,pileLevel:p,flood:c,floodTime:l,pads:{value:o.texture},finishMask:{value:n},groundPigment:{value:Ye()}});let t=`varying vec3 here; varying vec4 fiber; varying float fidelity; varying vec3 contactLight; varying float rootY;
`;e.vertexShader=t+Ji+`attribute vec4 tuft, sweep, gustPhase; attribute float tier; uniform vec4 air; uniform vec2 crosswind;
attribute vec2 foot; uniform float pileLevel; uniform sampler2D pads;
`+e.vertexShader.replace(`#include <begin_vertex>`,ca).replace(`#include <project_vertex>`,la),e.fragmentShader=t+`uniform sampler2D finishMask, groundPigment;
`+e.fragmentShader.replace(`#include <color_fragment>`,ua(r,i)).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),wr(e,!0,a)};function m(t,n,r){let{lawn:i,oats:o}=oa(t,n,r,a);if(!i.roots.length)return;let c=i.batch(ia(),u,u.name),l=NaN;function m(t,n,r){let i=s.value;i!==l&&(d.value.set(.66*ea(1.95*i),-.66*$i(1.95*i),.34*ea(3.2*i),-.34*$i(3.2*i)),f.value.set(.073*ea(.8*i),.073*$i(.8*i)),l=i);let a=sa(c,r),o=p.value=1+e.clamp((a-.043)/.019,0,3);c.geometry.setDrawRange(0,o<=1?18:o<=2?36:o<=3?48:60)}if(c.onBeforeRender=m,o.roots.length){let e=o.batch(aa(),u,`Whistlepine / seedheads`);e.onBeforeRender=m,c.add(e)}return c}return{plant:m,clock:s,flood:c,floodTime:l,footprint:o.texture,occupy:o.occupy,pins:o.pins,advance:o.advance,sole:o.sole,sampleFeet:o.sampleFeet,reset:o.reset,dispose:()=>{u.dispose(),o.texture.dispose()}}}var{cols:fa,rows:pa}=B,{cos:ma,sin:ha,round:ga,max:_a,min:va,PI:ya}=Math,ba={arch:[-5.49,5.49].map(e=>[e,0,1.24,1.3,.09]),aqueduct:[-8.34,-2.78,2.78,8.34].map(e=>[e,0,1.05,1.25,.09]),column:[[0,0,1.58,1.36,.1]],crescent:[[-2.67,0,1.46,1.38,.1],[.96,.44,.77,.71,.67],[-.24,.12,.52,.56,.47]],seawall:[[-.045,0,4.135,1.09,.1],[4.13,.32,.6,.77,.58]],turf:[[0,0,1.97,1.425,.14]],rock:[[-.48,-.22,1.16,.94,.87],[.88,.37,.9,.72,.68],[-1.34,.66,.48,.5,.46]],tree:[[0,0,.4,.4,.4],[-.65,.14,.53,.51,.5],[.68,.1,.414,.43,.4]],bush:[[-.65,-.26,.53,.4,.39],[.12,.39,.35,.3,.3]],buoy:[[-.33,0,.71,.68,.67],[.61,.12,.51,.51,.5]]},xa={Base:[0,0,ve,ve,.092],"Evac pylon":[0,0,1.45,1.05,.06],pylon:[0,0,1.025*.84,1.025*.84,.026],turret:[0,0,.8645,.8645,.023]},Sa=.32,Ca=.4,wa=12;function Ta(e){let t=[],r=[],a=[],o=[],s=[];function c(e,n,i,o,s){t.push(e,n,i),a.push(0,1,0),r.push(o,s,0)}for(let[e,n,r,i,a,l]of[[-.083,.036,.51,.019,-.026,.24],[-.061,.014,.66,.022,-.003,.79],[-.031,.019,.88,.025,.022,.62],[.003,.008,1.1,.023,.024,.94],[.036,.021,.89,.028,.044,.48],[.077,.047,.55,.018,.051,.37]]){let u=t.length/3,d=.089-.034*l;c(e-i*.46,-.013,d,0,l),c(e+i*.54,-.007,d+.005,0,l),c(e+.21*a-i*.81,.52*r,.016+.54*n,.5,l-.18),c(e+.27*a+i*.78,.6*r,.02+.59*n,.56,l+.1),c(e+a,r,n,1,l),s.push(u,u+1,u+4),o.push(u,u+1,u+2,u+2,u+1,u+3,u+2,u+3,u+4)}let u=new ue;u.setIndex([...s,...o]),u.setDrawRange(s.length,o.length),u.setAttribute(`position`,new P(t,3)),u.setAttribute(`color`,new P(r,3)),u.setAttribute(`normal`,new P(a,3));let f=new n(new Float32Array(wa*e),wa);return f.setUsage(i),u.setAttribute(`bunch`,new l(f,4,0)),u.setAttribute(`comb`,new l(f,4,4)),u.setAttribute(`age`,new l(f,4,8)),u.instanceCount=0,u.boundingBox=new se(new d,new d(fa,8,pa)),u.boundingSphere=u.boundingBox.getBoundingSphere(new _),{g:u,data:f,wide:s.length,near:o.length}}var Ea=`
  vec2 normalOut=comb.xy;
  vec2 along=vec2(-normalOut.y,normalOut.x);
  float tip=color.r;
  float t=clamp((seatTime-age.x)/${Sa},0.,1.);
  float spring=t*(1.-t);
  float contact=age.y<0.?1.:1.-smoothstep(0.,${Ca},seatTime-age.y);
  float wet=napFront(bunch.xyz+vec3(normalOut.x,0.,normalOut.y)*.065).w;
  float load=contact*(1.-wet);
  float wind=.008*sin(1.95*breeze+age.z);
  float drift=tip*tip*(comb.w+wind+.014*spring);
  vec2 local=normalOut*(position.z*age.w+tip*.054*(1.-contact))
           +along*(comb.z*position.x+drift);
  float rise=position.y*(.92+.14*sin(11.*color.g+age.z))*bunch.w*(.89+.11*t+.65*spring);
  vec3 transformed=bunch.xyz+vec3(local.x,mix(-.005,rise,load),local.y);
  here=transformed;
  rootY=bunch.y;
  fleece=vec2(tip,color.g+.14*cos(age.z));
`;function Da(e,t,n,r,i,a=!1){let o=new L({roughness:.92,side:2,vertexColors:!0});return o.name=`Whistlepine / gathered velvet`+(r?` / jade`:``),o.customProgramCacheKey=()=>o.name+(a?` / sculpted`:``),o.onBeforeCompile=o=>{Object.assign(o.uniforms,{breeze:e.clock,flood:e.flood,floodTime:e.floodTime,seatTime:i,finishMask:{value:t},groundPigment:{value:Ye()},pads:{value:e.footprint}}),o.vertexShader=`varying vec3 here; varying vec2 fleece; varying float rootY;
`+Ji+`
      attribute vec4 bunch, comb, age;
      uniform float seatTime, breeze;
    `+o.vertexShader.replace(`#include <begin_vertex>`,Ea),o.fragmentShader=`varying vec3 here; varying vec2 fleece; varying float rootY;

      uniform sampler2D finishMask, groundPigment, pads;
    `+o.fragmentShader.replace(`#include <color_fragment>`,`
      vec2 p=here.xz;
      ${n}
      vec2 uvPad=p/vec2(${fa}.,${pa}.);
      vec4 pressure=texture2D(pads,uvPad);
      vec2 napDir=(pressure.ba*255.-128.)/127.;
      float raised=smoothstep(.03,.93,fleece.x);
      vec3 turf=diffuseColor.rgb*${Ki(`pressure`,`napDir`)};
      turf*=1.+raised*(.38*(fleece.y-.58)-.19);
      turf=mix(turf,${r?`vec3(.42,.82,.16)`:`vec3(.46,.69,.047)`},raised*(.12+.31*fleece.y));
      diffuseColor.rgb=turf;
    `).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`),wr(o,!0,a)},o}function Oa(e,t,n,r,i,a,o,s,c=!1){let l=e(r*2,i*2)/2,u=[];if(l<=0||r<0||i<0||r>=fa||i>=pa)return u;let d=ma(a),f=ha(a),p=(n,r)=>n>=0&&n<fa&&r>=0&&r<pa&&t(n*2,r*2)===`shelf`&&Math.abs(e(n*2,r*2)-l*2)<=(c?.096:0),m=lt(Math.imul(ga(r*311),40777)^ga(i*1293));for(let[t,a,h,g,_]of n){let n=r+(t*d+a*f)*o,v=i+(a*d-t*f)*o,y=(h-_)*o,b=(g-_)*o,x=_*o,S=x*ya*.5;for(let t=0;t<4;t++){let r=[1,0,-1,0][t],i=[0,1,0,-1][t],a=t%2?y:b,o=t%2?b:y,h=2*a+S;if(h<.01)continue;let g=_a(1,ga(h/.176)),_=h/g;for(let t=0;t<g;t++){let h=_*(t+.37+.26*m()),g=_a(0,h-2*a)/x,y=r*ma(g)-i*ha(g),b=i*ma(g)+r*ha(g),S=va(h,2*a)-a,C=o*r-S*i+y*x,w=o*i+S*r+b*x,T=n+C*d+w*f,E=v+w*d-C*f,D=y*d+b*f,O=b*d-y*f,k=m()*ya*2,A=.79+.35*m(),j=(m()-.5)*.088+.058*(-O-.36*D),M=.36+.56*(.5+.24*ha(T*8.92+E*5.7)+.26*ha(E*9.7-T*11.3))+.29*m(),N=s*M*(1+.3*(1.3-M));p(T,E)&&p(T+.16*D,E+.16*O)&&p(T+.14*D-.14*O,E+.14*O+.14*D)&&p(T+.14*D+.14*O,E+.14*O-.14*D)&&u.push(T,c?e(T*2,E*2)/2:l,E,N,D,O,va(1.13,_/.18)*(.84+.32*m()),j,0,-1,k,A)}}}return u}function ka(e,t,n,r,i,a,o,s=!1){let c={value:0},l=Da(e,n,o,a,c,s),u=Ta(512),d=!1,f=1/0,p=0,m=!0,h=new R(u.g,l);h.name=l.name,h.receiveShadow=!0,h.visible=!1,h.raycast=()=>{},h.onBeforeRender=(e,t,n)=>{let{g:r,wide:i,near:a}=u;sa(h,n)<.055?r.setDrawRange(0,i):r.setDrawRange(i,a)};let g=new Map,_=new Map,v=new Map,y=[v,g,_];function b(e,t){let n=new Set,a=c.value;t((t,o,c,l,u,f,h)=>{if(!o)return;n.add(t);let g=e.get(t);if(g&&g.until<0)return;let _=g?.sites??Oa(r,i,o,c,l,u,f,h,s);e.set(t,{sites:_,since:m?a-Sa:a,until:-1}),m||(p=a+Sa),d=!0});for(let[t,r]of e)r.until<0&&!n.has(t)&&(m?e.delete(t):(r.until=a,f=va(f,a+Ca)),d=!0)}function x(t){e.pins(t),b(g,e=>{for(let{kind:n,at:[r,i]}of t)(n===`Base`||n===`Evac pylon`)&&e(n+`:`+r+`:`+i,[xa[n]],r,i,0,.5,n===`Base`?.174:.127)})}function S(e){b(_,t=>{for(let{kind:n,at:[r,i],yaw:a,lift:o,scale:s}of e)!ba[n]||o>.035*s||o<-.22*s||t([n,r,i,a,s].join(`:`),ba[n],r,i,a*ya/180,s/2,va(.175,.145*s))})}let C=[];function w(t){e.occupy(t);let n=0,r=!1;for(let e of t){if(e.kind===`hq`||e.motion&&(e.motion.phase===`jump`||e.motion.lift>.03))continue;let t=(e.x+fa*2*e.z)*2+Number(e.kind===`turret`||e.kind===`water`);C[n]!==t&&(C[n]=t,r=!0),n++}(r||n!==C.length)&&(C.length=n,b(v,e=>{for(let t of C){let n=Math.floor(t/2),r=t%2?`turret`:`pylon`;e(String(t),[xa[r]],n%(fa*2)/2,Math.floor(n/(fa*2))/2,0,.5,r===`turret`?.118:.133)}}))}function T(){let e=0;for(let t of y)for(let n of t.values())e+=n.sites.length/wa;e>u.data.count&&(u.g.dispose(),u=Ta(2**Math.ceil(Math.log2(e))),h.geometry=u.g);let{g:t,data:n}=u,r=0;for(let e of y)for(let t of e.values()){n.array.set(t.sites,r);for(let e=r;e<r+t.sites.length;e+=wa)n.array[e+8]=t.since,n.array[e+9]=t.until;r+=t.sites.length}h.visible=e>0,t.instanceCount=e,n.clearUpdateRanges(),r&&(n.addUpdateRange(0,r),n.needsUpdate=!0),d=!1}function E(e,t=!1){if(t||f<=e){f=1/0;for(let n of y)for(let[r,i]of n)i.until>=0?t||e>=i.until+Ca?(n.delete(r),d=!0):f=va(f,i.until+Ca):t&&i.since>e-Sa&&(i.since=e-Sa,d=!0);t&&(p=0)}d&&T()}function D(t,n=!1){let r=e.advance(t,n),i=c.value+=_a(0,t);return m=n||t<=0,E(i,m&&d||n&&(p>0||f<1/0)),r||p>i||f<1/0}return x(t),{...e,mesh:h,pins:x,place:S,occupy:w,advance:D,reset:()=>{e.reset(),E(c.value,!0)},dispose:()=>{l.dispose(),e.dispose()}}}var{cols:Aa,rows:ja}=B,{hypot:Ma,ceil:Na,min:Pa,max:Fa}=Math,Ia=()=>0;function La(e,t,n,r){let i=ge(n),a=[],o=0;function s(){a.length>1&&r.push({rim:new Jr(a),tier:n}),a=[]}for(let n=1;n<t.length;n++){let r=t[n-1],c=t[n],l=pe(r,c);if(l<1e-5)continue;let u=(c[1]-r[1])/l,d=(r[0]-c[0])/l,f=Na(l/.14);for(let t=0;t<f;t++){let[n,p]=he(r,c,(t+.5)/f),m=n+.043*u,h=p+.043*d,g=m<0||m>Aa||h<0||h>ja?-1.35:e(m*2,h*2)/2,_=e=>{let[t,n]=he(r,c,e/f);return{x:t,z:n,nx:u,nz:d,y:i,floor:g,s:o+l*e/f}},v=a.at(-1);if(v&&(v.nx*u+v.nz*d<.83||Math.abs(v.floor-g)>.39)&&s(),i-g<.19)s();else{if(!a.length)a.push(_(t));else if(v){let e=Ma(v.nx+u,v.nz+d);v.nx=(v.nx+u)/e,v.nz=(v.nz+d)/e}a.push(_(t+1))}}o+=l}s()}function Ra(t,n,r,i){let a=K(`#ffedc8`),o=K(r.jade?`#9b7955`:`#954f38`),s=K(r.jade?`#e7c696`:`#e99b67`),c=K(`#fff9dc`).multiplyScalar(1.16);for(let l of[`left`,`right`]){let u=l===`left`?`right`:`left`,f=[0];for(let e=1;e<n.length;e++){let t=pe(n[e-1][l],n[e][l]);f.push(f[e-1]+t)}let p=f.at(-1);if(p<1e-4)continue;let m=p/Fa(1,Math.round(p/1.44)),h=[],g=-1,_=()=>{h.length>1&&i.push({rim:new Jr(h),tier:0,road:!0}),h=[]};for(let i=0;i<n.length;i++){let v=n[i],y=v[l],b=v[u],x=pe(y,b);if(x<.001){_(),g=-1;continue}let[S,C]=y,w=(S-b[0])/x,T=(C-b[1])/x,E=ge(fe(t,[S+w*.04,C+T*.04]));v.y-E>.12?h.push({s:f[i],x:S,z:C,nx:w,nz:T,y:v.y,floor:E}):_();let D=n[i-1]??v,O=f[i-1]??0,k=t=>{let n=(t-O)/(f[i]-O||1),h=he(D[l],y,n),_=he(D[u],b,n),S=D.y+(v.y-D.y)*n,C=(e,n,i)=>{let[a,o]=he(h,_,e);return r.push(new d(a,S+n,o),i,t,e*x)},w=Pa(t,p-t),T=e.smoothstep(w,0,.62),E=Math.abs(t-m*Math.round(t/m)),k=1-e.smoothstep(E,.005,Pa(.032,.19*m)),A=.006+T*Pa(.146,.039*x)*(1-.26*k),j=.973+.044*Math.sin(37*Math.floor(t/m)),M=a.clone().multiplyScalar(j).lerp(o,.63*k),N=c.clone().lerp(s,.79*k),P=s.clone().multiplyScalar(l===`right`?.93:.75).lerp(o,.58*k),F=C(.031,.002,o);if(C(.035,A*.8,P),C(.043,A*.972,N),C(.048,A,M),C(.082,A,M),C(.09,A*.955,N),C(.096,A*.78,P),C(.099,.002,o),g>=0)for(let e=0;e<7;e++)r.quad(g+e,F+e,F+e+1,g+e+1);g=F};for(let e=Math.max(1,Math.floor(O/m));e*m<f[i]+.032&&e*m<p-.001;e++){let t=Pa(.032,m*.19);for(let n of[e*m-t,e*m,e*m+t])n>O+1e-4&&n<f[i]-1e-4&&k(n)}(!i||f[i]>O+1e-4)&&k(f[i])}_()}}function za(e,t,n=Se(e).quarryShelf,r=!1){let i=e.stamps.some(e=>e.flare),a=i?Se(e,!1,!1).quarryHeight:t,o=i?ye(e):void 0,{tex:s,contact:c,shadeProps:l,floorAt:u}=ut(t),d=Qe(r),f=ka(da(e,s,r,d),e.pins,s,t,n,r,d);return f.sole.bind(u),{key:r?`orchard-jade-v1`:`whistlepine-v4`,mask:s,pigment:Ye(),footprint:f.footprint,turf:f,shadeProps:e=>{f.sole.begin(),l(e,f.sole.prop),f.sole.end(),f.place(e)},paint:d+`
      vec4 pressure=texture2D(footprint,p/vec2(${Aa}.,${ja}.));
      // A soft change of sheen, not a second shadow. It remains readable
      // when the individual blades recede at the strategy camera distance.
      if(here.y>.01){
        vec2 napDir=(pressure.ba*255.-128.)/127.;
        diffuseColor.rgb *= ${Ki(`pressure`,`napDir`)};
      } else diffuseColor.rgb *= 1.-vec3(.51,.42,.27)*pressure.g;
    `,walls:Ze(!1,r),road:Ze(!0,r),laneUV:!0,detail(i,s){let l=new g,u=new qr(!0,r),d=new qr(!1,r);l.name=(r?`Orchard Jade`:`Whistlepine`)+` / contour relief`;let p=[];for(let{tier:e,polygons:t}of i)if(!(e<=0))for(let n of t)for(let t of n)La(a,t,e,p);for(let t of s)Ra(e,t,u,p);let m=Fa(.12,Pa(1,370/(p.reduce((e,t)=>e+t.rim.length,0)||1)));for(let{rim:e,tier:n,road:r}of p){let i=e.path[0],a=Math.round(i.x*18223+i.z*52089+n*78897),s=o&&!r?(e,t,r)=>o(e,t,n,r):Ia;if(fi(u,e,s,lt(a),r?void 0:{heightAt:t,contact:c}),!r){if(Ai(d,e,lt(a+2297),m),o)for(let t=.08;t<e.length;t+=.18){let n=e.at(t);if(n.floor<-.01)continue;let r=s([n.x,n.z],[n.nx,n.nz],n.floor);r>.03&&c(n.x+n.nx*r,n.z+n.nz*r,n.floor,.57,Pa(111,r*131))}ki(d,e,lt(a+5327),m,t,s,c)}}u.count&&l.add(u.mesh()),d.count&&l.add(d.mesh());let h=f.plant(t,n,c);return h&&(h.add(f.mesh),l.add(h)),l}}}function Ba(){return new t({name:`Tidecut · mineral wash`,fog:!0,uniforms:c.clone(N.fog),vertexShader:`
      #include <fog_pars_vertex>
      attribute vec4 bed;
      varying vec3 p, axis;
      varying vec4 layer;
      void main() {
        p = position;
        axis = normal;
        layer = bed;
        vec4 mvPosition = modelViewMatrix * vec4(position,1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec3 p, axis;
      varying vec4 layer;

      float grain(vec2 x) {
        vec3 a = fract(x.xyx * vec3(.1031,.1030,.0973));
        a += dot(a, a.yzx + 33.33);
        return fract((a.x + a.y) * a.z);
      }
      float noise(vec2 q){
        vec2 i = floor(q), t = fract(q);
        t = t * t * (3.-2.*t);
        return mix(mix(grain(i),grain(i+vec2(1,0)),t.x),
                   mix(grain(i+vec2(0,1)),grain(i+1.),t.x), t.y) - .5;
      }

      void main(){
        vec3 nf = normalize(cross(dFdx(p),dFdy(p)));
        vec2 q = p.xz + p.y * vec2(.37,.84);
        float brush = noise(q*.63) + .36*noise(q*1.83);
        float grit = noise(q*7.) + .42*grain(floor(q*22.))-.21;
        float turf = smoothstep(-.012,.011,layer.y + .024*brush + .017*grit);
        float sand = step(1.5,layer.y); // ochre shallows and stepping stones
        turf *= 1.-sand;
        vec3 n = normalize(mix(axis,nf, .57-.51*turf));
        float sun = dot(n, normalize(vec3(-.62,1.15,.50)));
        float warmth = smoothstep(-.49,.62,sun);
        float top = smoothstep(.08,1.,n.y);

        float stratum = layer.x + .028*brush + .005*grit;
        float w = min(.08, .004 + .45*fwidth(stratum));
        float bank = smoothstep(.22-w,.22+w,stratum);
        float vein = smoothstep(.51-w,.51+w,stratum) - smoothstep(.66-w,.66+w,stratum);
        float shell = smoothstep(.50-w,.50+w,stratum) - smoothstep(.527-w,.527+w,stratum);
        float cap = smoothstep(.82-w,.82+w,stratum);
        vec3 stone = mix(vec3(.858,.419,.247),vec3(1.,.606,.325),bank);
        stone = mix(stone,vec3(1.,.796,.515),vein);
        stone = mix(stone,vec3(1.,.486,.288),cap);
        stone += shell * vec3(.063,.13,.148);
        // Keep a warm glow under the stone. Dark occlusion is carried by
        // form, particularly under the grass overhang and inside the crown.
        stone = mix(stone * vec3(.595,.496,.62) + vec3(.081,.071,.104),
          stone * vec3(1.055,1.092,1.09) + vec3(.016,.03,.021),warmth);
        stone += top * vec3(.027,.112,.129);
        stone *= layer.w + .09*brush + .05*grit;
        vec3 moss = mix(vec3(.276,.419,.068),vec3(.684,.841,.148),
            clamp(.12*warmth + .89*top,0.,1.));
        moss *= layer.w + .078*brush + .12*grit;
        vec3 face = mix(stone,moss,turf);
        float highTide = layer.x + .007*brush;
        vec3 shore = mix(vec3(.914,.637,.243),vec3(1.03,.878,.557),
                         smoothstep(.016,.14,highTide));
        shore -= vec3(.021,.083,.087)*smoothstep(.162,.188,highTide);
        shore += .051*brush+.034*grit;
        face = mix(face,shore,sand);
        float waterline = 1.-smoothstep(-.78,1.36,p.y+.13*brush);
        face = mix(face, face*vec3(.46,.51,.72) + vec3(.075,.132,.225), waterline*(1.-sand));
        vec3 pebble = mix(vec3(.212,.552,.398),vec3(.622,.602,.23),
                   smoothstep(-1.04,-.34,p.y+.13*brush));
        pebble += vec3(.354,.218,.097)*clamp(.74*sun+.26*n.y,0.,1.)+.031*brush+.046*grit;
        face = mix(face,pebble,step(2.5,layer.y));
        face = mix(face,vec3(.631,.798,.934),layer.z);
        gl_FragColor = vec4(pow(max(face,vec3(0.)),vec3(2.18)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `})}var{sin:X,cos:Va,PI:Ha}=Math,{lerp:Ua,smoothstep:Wa}=e,Ga=Ha*2,Ka=-2.8,qa=(e,t)=>Math.sign(e)*Math.abs(e)**+t,Ja={x:8.5,y:9,z:-10,width:7.5},Ya=class{xyz=[];bed=[];tris=[];add(e,t,n,r,i=!1){let a=this.xyz.length/3;for(let o=0;o<e;o++)for(let e=0;e<t;e++){let[s,c,l,u,d,f]=r(o,e*Ga/t);if(this.xyz.push(s,c,l),this.bed.push(u,d,n,f),!o)continue;let p=a+(o-1)*t+e,m=a+(o-1)*t+(e+1)%t;i?this.tris.push(p,m,p+t,m,m+t,p+t):this.tris.push(p,p+t,m,m,p+t,m+t)}if(!i){let n=a+(e-1)*t;for(let e=1;e<t-1;e++)this.tris.push(n,n+e+1,n+e)}}mesh(e,t){let n=new z;n.setAttribute(`position`,new P(this.xyz,3)),n.setAttribute(`bed`,new P(this.bed,4)),n.setIndex(this.tris),n.computeVertexNormals(),n.computeBoundingSphere();let r=new R(n,t);return r.name=e,r}},Xa=[[8,-3,21.2,-3,-14.1,3.8],[9,2.5,21.5,.4,-14,3.6],[11,6.7,23.8,4,-13.6,3.5],[15,10.2,26.4,7.3,-13.2,3.7],[19,12.6,29.5,9.7,-12.9,3.5],[24,15.1,33.2,11.9,-12.4,3.4],[31,17.5,37,13.3,-12.1,3.1],[39,19.5,41,13.9,-11.4,3],[45,19.6,45,13.3,-11.1,2.95],[50,18.3,48,11.8,-10.9,3.1],[53,15.7,50,9.5,-11,3.3],[55,11.7,51,6.4,-12.1,3.2],[55,6.8,50,3.1,-13.4,3.1],[56,1.8,48,-.6,-14.1,3.35],[58,-3,45,-3,-14.4,3.9]],Za=[[90,-3,96,-3,-17,2.5],[90.5,1.9,96,.1,-17,2.4],[92,4.9,97,3.1,-17,2.3],[95,6.4,98,4.4,-16.5,2.1],[99,7.9,100,4.9,-16,1.9],[103,9.1,102,4.2,-16,1.8],[105,8.5,103,3.1,-16.2,1.95],[106,4,104,.5,-16.6,2.05],[108,-3,104,-3,-17.2,2.35]];function Qa(e,t,n,r){let i=(t.length-1)*4,a=t===Xa,o=a?36:24,s=e=>new re(t.map(t=>new d(t[e],t[e+1],t[4]))).getPoints(i),c=s(0),l=s(2);e.add(i+1,o,n,(e,n)=>{let o=e/i,s=Math.min(t.length-2,Math.floor(e/4)),u=Ua(t[s][5],t[s+1][5],e/4-s),d=.5+.5*qa(Va(n),.84),f=qa(X(n),.81),p=.45*X(o*27+f*1.6)+.29*X(11*o-2*n)+.26*X(47*o+n),m=.29*p+.14*Va(o*23-4*n),{x:h,y:g,z:_}=l[e].clone().lerp(c[e],d),v=Wa(o,.145,.255)*(1-Wa(o,.68,.81)),y=.142+.046*p-.203*Math.exp(-((o-.41)**2)/.0048),b=d-1+y-(1-v)*.5,x=Wa(b,-.042,.016),S=.27*x-.09*Math.exp(-((b+.054)**2)*450),C=.97*d+.126*Va(11*o-2.7*d)+.056*p+.063*f+.046*X(33*o+3*d),w=.765+.235*Wa(d,.09,.43)-.17*Math.exp(-((b+.039)**2)*700),T=a?Math.max(0,g-4):0,E=r?h*r.span+r.east:h,D=g+m+x*.21-.35*T,O=_+(u+m+S)*f-.15*(1-d)-.53*T;return[E+m,r?(D-Xe)*r.rise+Xe:D,O+(r?.forward??0)*T,C,b,w*(a?eo(E,g,_,void 0,r?.cliffs):1)]},!0)}var $a=[[-1,1.14],[.02,1.07],[.18,1.01],[.3,.99],[.53,.968],[.61,.96],[.76,.901],[.85,.87],[.89,.873],[.925,.925],[.964,.904],[1,.821],[1.035,.63],[1.054,.31],[1.057,.07]];function eo(e,t,n,r,i=ro){let a=0;for(let o of i){if(o===r||t>=o[4])continue;let i=(e-o[0])/o[2],s=(n-o[1])/o[3],c=1-Wa(i*i+s*s,.69,1.58);a=Math.max(a,c*Wa(o[4]-t,0,3.4))}return 1-.225*a}function to(e,t,n=ro){let[r,i,a,o,s,c,l,u=0,d=`grass`]=t,f=r*.63+i*.93,p=Math.min(1,a/3,o/3),m=Va(c),h=X(c),g=d===`grass`,_=p<.8?12:u>.3?20:32,v=g?$a:[[-1,1.24],[.03,1.01],[.42,.85],[.79,.65],[.96,.43],[1,.09]];e.add(v.length,_,u,(e,c)=>{let[p,_]=v[e],y=.08*X(3*c+f)+.038*X(5*c+f*2+p*.65)+.021*X(7*c-1.6*p),b=.022*X(8*c+f)*X(9*p+f),x=g&&s<5?.3:0,S=_*(1+y+b)*(1-x*Math.max(0,p)),C=a*S*qa(Va(c),.83),w=o*S*qa(X(c),.83),T=C/a,E=.5*X(5*c+f)+.3*X(7*c-f)+.2*Va(11*c),D=.102*X(c*2+p*1.5+f)-.04*X(c*4+p*2),O=Wa(p,.72,1.04),k=p+p*(T*l+.053*X(3*c+f)*_+(1-O)*D-O*_*.027*E),A=(g?1-.22*Math.exp(-((p-.865)**2)*470):1)+.033*E,j=g?p-.918+.032*E:d===`pebble`?3:-1,M=r+C*m-w*h+.045*a*p*X(f),N=e===0?Ka:-1.05+(s+1.05)*k,P=i+C*h+w*m+.06*o*p*Va(f);return[M,N,P,p+.124*T+.094*X(2*c+f+p*1.5)+.025*E,j,A*(u>.2?1:eo(M,N,P,t,n))]})}function no(e,t){let{x:n,y:r,z:i,width:a}=t,o=a/2+.24,s=r-.15,c=[[Ka,.8,1.06],[1,.07,1.04],[s-.5,-.35,1],[s-.15,-.32,1],[s,-.35,.97],[s,-.63,.93]];e.add(c.length,16,0,(e,t)=>{let[r,a,l]=c[e],u=qa(Va(t),.12),d=qa(X(t),.12);return[n+u*o*l,r,i+a+(d-1)*9*.5,r/s-.1,-1,.86]})}var ro=[[-5.65,-17.75,9.33,8.35,12.3,.12,-.05],[1.52,-14.4,3.26,5.85,9.54,-.07,-.06],[14.9,-15.1,2.8,6,10.2,.09,-.06],[5,-25.5,17,7.3,15.2,.12,-.16],[-15.6,-13.9,11.7,10.3,17,.14,-.29],[-13.65,-2.6,6.45,10.6,9.5,-.17,-.27],[-18.3,9,10.4,13.1,12.9,-.08,.02],[-17.2,20.2,8.4,11.5,9.25,.25,-.086],[-27.5,4.2,11.5,24.5,18.7,-.18,.12],[-20.5,28.2,8.6,8.4,4.75,.29,-.16],[57.9,-15.9,3.3,3.9,5.1,-.2,-.25,.04],[51.96,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[55.4,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[58.9,-13.6,2,2.1,1.6,-.2,-.2,.05,`stone`]],io=[[79,-17.5,3.15,2.85,2.45,.19,-.24,.32],[81.1,-17.1,1.91,2.11,1.25,-.15,-.13,.32,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[35.3,-27.1,3.48,2.93,1.84,.15,.13,.41],[59,-37,6.1,4.1,3.1,.02,-.21,.43],[87,-37,2.9,3.25,2.4,.1,-.11,.48],[20.4,-31,9.6,6.8,6,-.19,-.22,.39],[-19,-34,24,16,21,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]];function ao(e){let t=[[Ka,1.06],[-1.05,1],[-.93,.958],[-.74,.905],[-.51,.844],[-.15,.713],[.42,.51],[.72,.34],[.86,.09]];e.add(t.length,80,0,(e,n)=>{let[r,i]=t[e],a=55+29*X(n);return[-27+(14.36+1.08*Va((a-42)*.38)+9.5*Wa(a,59,80))*qa(Va(n),.54)*i,r,55+(a-55)*i,1-i,2,1]})}var oo=[[-24,68.9,10.7,8.1,3.76,.18,-.15],[-9.9,43,1.16,1.18,-.19,.31,.16,0,`pebble`],[-8.35,48.6,2.19,1.65,.43,.6,-.21,0,`pebble`],[-8.23,53.3,1.14,.91,-.36,-.23,.04,0,`pebble`],[-10.19,55.8,.74,.56,-.58,.54,-.27,0,`pebble`],[-7.74,61.1,1.66,1.3,.06,.62,.18,0,`pebble`]];function so(e=Ba(),t,n=!0){let r=new g;r.name=`Tidecut coast`;let i=t?.lip??Ja;r.userData.tidecutLip={...i};let a=new Ya;Qa(a,Xa,0,t),r.add(a.mesh(`Great arch`,e));let o=new Ya;no(o,i);let s=t?.cliffs??ro;for(let e of s)to(o,e,s);r.add(o.mesh(`Cascade cliffs`,e));let c=new Ya;n&&Qa(c,Za,.36);for(let e of t?.islands??io)to(c,e,s);if(r.add(c.mesh(`Distant arcades`,e)),n){let t=new Ya;ao(t);for(let e of oo)to(t,e,s);r.add(t.mesh(`Golden strand`,e))}return r}var{sin:co,cos:lo,min:uo,max:fo,hypot:po,PI:mo}=Math,{lerp:ho,clamp:go}=e,_o=[[0,6,9,20,26,34,37,44,55,60],[0,10,14,21,30,34,44,51,60,64,69,82,88,96],[0,9,14,19,30,33,40,52,60],[0,7,18,23,37,44,48,55,65,68,76,80,89,96]],vo=[[[8,7.2,2.1],[29,13,2.9],[42,4,1.52],[53,8,2.2]],[[8.9,10,2.36],[19,4.7,1.23],[27,10.45,3.07],[33,4.9,2.15],[48,18.75,3.22],[57.5,7.2,1.07],[71,8.5,2.87],[85,5.6,1.5]],[[5,5,1.51],[16,8,2.28],[34,13,2.68],[51,6,1.61]],[[8,11,2.1],[26,7.3,2.74],[42,4.9,1.53],[57,14,3.19],[70,6,1.46],[82,9,2.42]]],yo=[[16,45],[14,36.5,65,88.4],[23,47],[16,33,72]];function bo(e,t,n,r){let i=(e,n)=>new M(t?n:e),a=i(6369090,8416349),o=i(8602713,0xb19982),s=i(0xb75b40,0xd3b697),c=i(0xe17a46,0xf0d8bc),l=i(0xffb978,0xfff2d6),u=i(0xffda90,0xfffaeb),f=i(7832358,4363052),p=i(0xdac547,0x9aca34),m=i(5329186,1925168),h=i(0xffe682,0xfffbed).multiplyScalar(1.47),{w:g,d:_}=Te,v=[[0,0],[0,_],[g,_],[g,0]];for(let[t,i]of _o.entries()){let[g,_]=v[t],[y,b]=v[(t+1)%4],x=new d(y-g,0,b-_).normalize(),S=new d(-x.z,0,x.x),C=(e,t,n)=>new d(g+x.x*e+S.x*t,n,_+x.z*e+S.z*t),w=S.dot(r),T=x.dot(r),E=lt(58614+t*214751),D=E()*mo*2,O=(t,n,r)=>e.point(t,n,.016,-2-r),k=i.map((e,t)=>t===0||t===i.length-1?0:uo((e-i[t-1])*.64,1.25+1.57*E()+.54*co(e+D))),A=e=>1.06+.38*co(.32*e+D)+.27*co(.61*e+1.39),j=(e,t)=>C(e,ho(-.13,A(e),t),-.556-3.98*t-.24*(.52+.47*co(.46*e+D))*(1-t));function M(t,n,r,i){let d=t[0],f=t[3],p=(d[0]+f[0]+t[1][0]+t[2][0])*.25,m=(d[1]+f[1]+t[1][1]+t[2][1])*.25,h=E(),g=go(.65+.45*w+r*.51+.22*(E()-.5),.065,1),_=o.clone().lerp(s,go(g*1.35,0,1)).lerp(c,g**2).multiplyScalar(.82+.26*E()),v=e=>_.clone().lerp(o,.55*fo(0,(e-.44)/.56)).lerp(a,.35*fo(0,1-e*6)),y=.17*(E()-.41),b=(e,t)=>n+.18*t+go(y*(e-p),-.27,.27),x=O(j(p,m).addScaledVector(S,b(p,m)+.084),v(m),h);for(let n=0;n<4;n++){let[r,c]=t[n],[d,f]=t[(n+1)%4],y=(f-c)*3.98,C=d-r,w=po(C,y),D=go((C*.89-T*y)/w,0,1),k=n===0,A=k?.74+.22*g:D*.54,M=go(.89+.22*(C-y*T)/w+.12*(E()-.42),.46,1.32),N=k?_.clone().lerp(l,A).multiplyScalar(1.02):o.clone().lerp(s,.34+D*.6),P=w>2.65?[0,.28+.44*E(),1]:[0,1],F=-1;for(let t of P){let n=t===0||t===1,o=ho(r,d,t),g=ho(c,f,t),_=.5+.5*co(o*26.7+g*7.9+h*3.1),y=(n?.064:.052)+.052*_,C=ho(o,p,y),w=ho(g,m,y),T=(n?.154:.035)*(.36+.84*_),E=j(C,w).addScaledVector(S,b(C,w)-T),D=j(o,g),k=D.clone().addScaledVector(S,fo(.045,b(o,g)-.18-T)),P=O(D,(g===0?s:a).clone().multiplyScalar(.82),h);O(k,N.clone().multiplyScalar(.79+.17*_),h),O(E,N.clone().lerp(u,A*(n?.47:.82)).multiplyScalar(.9+.15*_),h),O(E,v(w).multiplyScalar(M*(n?.93:1.04)).lerp(l,(i?.25:.12)*A),h),F!==-1&&(e.join(F,P,P+1,F+1),e.join(F+1,P+1,P+2,F+2),e.tris.push(x,F+3,P+3)),F=P}}}for(let t=1;t<i.length;t++){let r=i[t-1],o=i[t],c=O(C(r,0,-.55),s,0);O(C(o,0,-.55),s,0),O(C(o,.39,n-1.6),a,0),O(C(r,.39,n-1.6),a,0),e.join(c,c+1,c+2,c+3);let l=e=>[r-e*k[t-1],e],u=e=>[o-e*k[t],e],d=1.04+.48*co(D+t*1.62)+.48*E(),f=.56*co(r*.47+D)+.18*(E()-.5);if(o-r<4.2||E()<.34)M([l(0),u(0),u(1),l(1)],d,f,!1);else{let e=.29+.42*E(),t=(E()-.32)*.65,n=go(e+t,.19,.85),r=go(e-t,.16,.84),i=E()<.72;M([l(0),u(0),u(r),l(n)],d*(i?.53:1),f-.35,!1),M([l(n),u(r),u(1),l(1)],d*(i?1.18:.57),f+.32,!0)}}let N=lt(t*93+9158);for(let t=1;t<i.length;t++){let n=i[t-1],r=i[t]-n,a=N(),d=r*(.45+.53*N()),f=n+d*.43+(r-d)*N(),p=.72+N()*1.08,m=N()-.34,h=s.clone().lerp(c,.46+.49*N()),g=0;for(let t of[0,.16,.53,.9,1]){let n=f+(t-.5)*d,r=t===0||t===1,i=p*(r?.18:.75+.22*N()),s=.57+.23*N()+.43*(1-t)*m+(r?.37:0),_=O(C(n+.17,-.05,-.563),h,a);if(O(C(n+.08,i,-s),h.clone().lerp(l,r?.05:.54),a),O(C(n,i+.04,-s-.054),c.clone().lerp(u,r?.07:.66),a),O(C(n-.115,i+.13,-s-.177),h,a),O(C(n-.81,.23,-s-1.04),o,a),g)for(let t=0;t<4;t++)e.join(g+t,_+t,_+t+1,g+t+1);g=_}}function P(t,i,a,d,f,p){let m=E(),h=.79+.23*E(),g=.36*E(),_=f-n>1.3?1.26:.14+.13*E(),v=s.clone().lerp(l,.29),y=l.clone().lerp(c,.64).multiplyScalar(h),b=[[-.78,-.91],[.41,-1],[1,-.38],[.94,.37],[.61,.71],[-.35,1],[-.88,.78],[-1,.35]].map(([e,r])=>{e+=.096*(E()-.5),r+=.14*(E()-.5);let o=uo(-.57,f+p*e-.23*r+.09*(E()-.5)),s=t+a*.5*e,c=i+d*r;return{cap:C(s,c,o),lip:C(s-a*.012,c+.046*d,o-.084),root:C(s-_,c+g*d,n-.68)}}),x=O(C(t,i,uo(-.56,f+.11)),y,m);for(let[t,n]of b.entries()){let i=b[(t+1)%b.length],a=i.cap.clone().sub(n.cap).setY(0).normalize(),s=go(.76+(a.z*r.x-a.x*r.z),.1,1),c=v.clone().lerp(o,1-s).multiplyScalar(h),l=y.clone().lerp(u,s*.86),d=e=>{let t=O(e.root,o.clone().multiplyScalar(.72*h),m);return O(e.lip,c,m),O(e.cap,l,m),O(e.cap,y.clone().multiplyScalar(.9+.19*E()),m),t},f=d(n),p=d(i);e.join(f,p,p+1,f+1),e.join(f+1,p+1,p+2,f+2),e.tris.push(x,f+3,p+3)}}function F(t,r,i){let d=r>14,f=r<6,p=d?4:r>9?3:f?1:2,m=.36+.61*E(),h=d?3.4:f?2.84:2.63+.58*E(),g=0,_=[0];for(let e=1;e<p;e++)_.push((e+.57*(E()-.5))/p);_.push(1);let v=_.map((e,a)=>{let o=d?.45+2.84*e:i*(.72+.41*e)+.55*(E()-.5),s=d?.23:m*.77,c=4*e*(1-e),l=t+r*(e-.5),u=h+(.42+.64*m)*c-(d?1.32:.67)*e+.77*(E()-.5),f=d?.46-.12*e:go(u-.65-1.07*m,.23,1.2),g=d?.32:1,_=(a>0&&a<p?.91:.58)+.39*E();return{back:C(l+_,f,uo(-.567,n+o+s)),lip:C(l,u,uo(-.63,n+o-.27*g)),foot:C(l-1.53*_,u+.64,n-.69)}});for(let t=1;t<=p;t++){let r=v[t-1],i=v[t],f=E(),m=t===1||t===p,h=d?.23:1,_=.84+.26*E(),y=.91+.18*E(),b=c.clone().lerp(l,(d?.84:.46)+.14*E()).multiplyScalar(y),x=s.clone().lerp(c,.27+.58*E()).multiplyScalar(y),C=b.clone().lerp(u,.8),w=x.clone().lerp(o,.66),T=(E()-.33)*.57;for(let[t,l]of[0,.068,.26+.46*E(),.925,1].entries()){let u=l===0||l===1,d=t===2,p=(d?.29:u?-.1:.12)+.13*E(),v=r.lip.clone().lerp(i.lip,l).addScaledVector(S,p+T);v.y=uo(-.605,v.y+.16*(E()-.51)+(u?-.11:0));let y=r.back.clone().lerp(i.back,l),D=v.clone().addScaledVector(S,.041+.057*E());D.y-=.023+.083*E();let k=r.foot.clone().lerp(i.foot,l).addScaledVector(S,d?.28:u?-.47:.02),A=D.clone().lerp(k,.65+.21*(E()-.5)).addScaledVector(S,.09),j=(u?.65:d?1.15:1.07)*_,M=O(y,b.clone().multiplyScalar(u?.78:.97),f);if(O(y.clone().lerp(v,.47+.26*(E()-.5)).addScaledVector(S,u?0:.081),b.clone().multiplyScalar((u?.95:1.09)*_),f),O(v,b.clone().multiplyScalar(u?.91:1.02),f),O(v,C.clone().multiplyScalar(u?.69:d?1.07:.93),f),O(D,C.clone().lerp(c,.42),f),O(D,x.clone().multiplyScalar(j),f),O(A,x.clone().lerp(w,.37*h).multiplyScalar(j),f),O(k,o,f),t)for(let t of[0,1,3,5,6])e.join(g+t,M+t,M+t+1,g+t+1);if(u){let t=O(y.clone().addScaledVector(S,-1.14).setY(n-.81),a,f),r=w.clone().lerp(c,l===1?.06:.32),i=O(y,r,f);O(v,m?x:s,f),O(D,r,f),O(A,o,f),O(k,o,f);for(let n=0;n<4;n++)e.tris.push(t,i+n,i+n+1)}g=M}}}for(let[e,n,r]of vo[t])F(e,n,r);for(let r of yo[t]){let t=2.19+E()*.68,i=2.6+2.7*E();P(r,t,i,1.47,n+.46,.17);for(let e of[-1,1])P(r+e*(.39*i+E()*.42),t+.42+.52*E(),.83+1.24*E(),.41+.36*E(),n+.19+.4*E(),-.16);let a=r===36.5||r===45||r===23||r===72,o=a?1.24:r===65?.84:1;for(let s=0;s<6;s++){let c=r+(E()-.5)*i*.64*o,l=t+.32+.41*E(),d=n+.39,g=(.57+.49*E())*o,_=e.point(C(c,l,d),m,.035,.43);for(let t=0;t<8;t++){let n=t*mo*.25+E()*.19,r=g*(.67+.55*E()),i=lo(n)*r,o=co(n)*r,s=r*(.54+.73*E())*(a?.54:1),u=f.clone().lerp(p,.16+.71*E()),m=e.point(C(c+i*.48-o*.28,l+o*.48+i*.28,d+s*.54),f,.025,.5);if(e.point(C(c+i*.47+o*.32,l+o*.47-i*.32,d+s*.55),u,.025,.5),e.point(C(c+i,l+o,d+s),u,.025,.5),e.tris.push(_,m,m+1),a){let t=u.clone().lerp(p,.21);e.point(C(c+.78*i-.24*o,l+.78*o+.24*i,d+s*.96),t,.025,.49),e.point(C(c+.78*i+.25*o,l+.78*o-.25*i,d+s*.81),t,.025,.49),e.join(m,m+1,m+4,m+3),e.tris.push(m+3,m+4,m+2)}else e.tris.push(m,m+1,m+2)}if(s%2==0||a&&s===3){let t=e.point(C(c+.068,l,d-.03),f,.028,.4),n=d+(a?1.29:1.55)*g,r=e.point(C(c+.081,l,n),p,.027,.31);e.tris.push(_,t,r);let i=e.point(C(c+.081,l+.012,n-.014),u,.027,.31);for(let t=0;t<10;t++){let r=t*mo*.2,a=g*(t%2?.089:.181);e.point(C(c+.081+a*lo(r),l+.75*a*co(r),n-.67*a*co(r)),h,.027,.31),t&&e.tris.push(i,i+t,i+t+1)}e.tris.push(i,i+10,i+1)}}}t===1&&(P(47.94,3.87,3.58,.81,n+2.18,.32),P(52.4,3.28,5.12,.74,n+.94,.69),P(23.86,3.51,2.47,.73,n+.88,.53),P(61.64,2.83,2.72,.94,n+.47,.21),P(34.15,3.61,1.23,.54,n+.31,.13),P(33.54,3.19,.86,.54,n+.21,.13))}}var{sin:xo,cos:So,max:Co,min:wo,PI:To}=Math,{lerp:Eo}=e,Do=To*2,Oo=Te.w/2,ko=Te.d/2,Ao=-3.8,jo=d,Mo=e=>new M(e);function No(e,t){let n=(t,n)=>Mo(e?n:t);return{inland:t,sunk:n(9655116,9016977),shadow:n(9191757,0xaa988a),face:n(0xd86b44,0xe6c9aa),cap:n(0xffb275,0xfff5dc),sod:n(0x98983b,6532194),sun:n(0xe0c959,0xadce5b),brush:n(6378542,2578753),bark:n(7422251,7426626),leaf:n(7437857,2261573),leafTip:n(0xb3bc30,7717701),ridge:n(0xa886a4,7386786),haze:n(0xf3c3a2,0xb0e9dd),sky:n(0xb2c6ed,8969462),horizon:n(0xfce1d4,0xe0fff5),deep:n(4286338,556418),shallow:n(9677744,4311472),reflection:n(0xe8a166,0xf5dfb9),foam:n(0xffebcc,0xf0ffff)}}var Po=896,Fo=class{shadows;shadow(e,t,n,r){let i=this.shadows??=new Uint8Array(Po*Po),a=(e.x+48)*Po/192,o=(e.z+44)*Po/148,s=t*Po/192,c=n*Po/148;for(let e=Co(0,Math.floor(o-c));e<=wo(895,o+c);e++)for(let t=Co(0,Math.floor(a-s));t<=wo(895,a+s);t++){let n=((e-o)/c)**2+((t-a)/s)**2,l=e*Po+t;n<1&&(i[l]=Co(i[l],r*255*(1-n*n)))}}xyz=[];rgb=[];wash=[];tris=[];point(e,t,n,r){return n<.1&&(e.y=wo(e.y,-.54)),this.xyz.push(e.x,e.y,e.z),this.rgb.push(t.r,t.g,t.b),this.wash.push(n,r),this.xyz.length/3-1}join(e,t,n,r){this.tris.push(e,t,n,e,n,r)}close(e,t){for(let n=0;n<t;n++){let r=e+n,i=e+(n+1)%t;this.join(r,i,i+t,r+t)}}geometry(){let e=new z;return e.setAttribute(`position`,new P(this.xyz,3)),e.setAttribute(`color`,new P(this.rgb,3)),e.setAttribute(`uv`,new P(this.wash,2)),e.setIndex(this.tris),e.computeBoundingSphere(),e}};function Io(e,t){let n=new Fo,r=lt(0x927c548f),i=new jo(-.62,1.15,.5).normalize(),a=(e,a,o,s,c,l,u)=>{let d=new jo(-a.z,0,a.x),f=c+l,p=(r()-.18)*o*.81,m=(r()-.42)*l*.4,h=.63+r()*.43;n.shadow(e,o*.83+s*.5,s*1.53,.61);let g=[[-.82,-.81],[.63,-.83],[1,-.38],[.94,.69],[.43,1],[-.65,.91],[-1,.55],[-1,-.42]].map(([e,t])=>[e*(.87+.28*r()),t*(.9+.2*r())]),_=t.cap.clone().multiplyScalar(h),v=n.point(new jo(e.x+a.x*p,f+.035,e.z+a.z*p),_,u,-1);for(let r=0;r<8;r++){let l=g[r],y=g[(r+1)%8],b=a.clone().multiplyScalar((y[1]-l[1])*s).addScaledVector(d,-(y[0]-l[0])*o).normalize(),x=t.shadow.clone().lerp(t.face,.47+.91*b.dot(i)).multiplyScalar(h*(.91+.1*xo(r*3.1+p))),S=(t,r,i,l)=>{let h=e.clone().addScaledVector(a,t[0]*o*i+p*r).addScaledVector(d,t[1]*s*i+s*.45*(1-r));return h.y=Eo(c,f,r)+m*t[0]*r,n.point(h,l,u,-1)},C=t.shadow.clone().multiplyScalar(.39*h),w=S(l,0,1.04,C),T=S(y,0,1.04,C),E=S(l,.69,.94,x.clone().multiplyScalar(.77)),D=S(y,.69,.94,x),O=x.clone().lerp(_,.55).multiplyScalar(1+.21*b.dot(i)),k=S(l,.925,.8,O),A=S(y,.925,.8,O),j=S(l,1,.63,_.clone().multiplyScalar(.86)),M=S(y,1,.63,_);n.join(w,T,D,E),n.join(E,D,A,k),n.join(k,A,M,j),n.tris.push(j,M,v)}};function o(e,t,i,a,o,s){e.y<1&&t>.3&&n.shadow(e,t*1.42,t*1.04,.45);let c=t<.39?4:a>.38?5:7,l=r()*Do,u=0;for(let[d,f]of[[-.7,.46],[-.13,1],[.51,.79],[.94,.34]]){let p=n.xyz.length/3;for(let u=0;u<c;u++){let p=u*Do/c+l,m=So(p),h=xo(p),g=f*t*(.91+.19*r()),_=new jo(e.x+g*m,e.y+i*(d+r()*.13),e.z+g*h*.83),v=Co(0,wo(1,.15+d*.94-m*.24+h*.17));n.point(_,o.clone().lerp(s,v),a,.7)}u&&n.close(u,c),u=p}for(let e=1;e<c-1;e++)n.tris.push(u,u+e,u+e+1)}function s(e,r,a,o){let s=r.clone().sub(e).normalize(),c=s.clone().cross(new jo(0,0,1)).normalize(),l=s.clone().cross(c),u=n.xyz.length/3;for(let s of[e,r])for(let r=0;r<5;r++){let u=c.clone().multiplyScalar(So(Do*r/5)).addScaledVector(l,xo(Do*r/5));n.point(s.clone().addScaledVector(u,s===e?a:a*.54),t.bark.clone().multiplyScalar(.85+.6*u.dot(i)),o,0)}n.close(u,5)}function c(i,a,c){let l=e?.6:1.11,u=(e,t,n)=>new jo(i.x+e*a,i.y+t*a,i.z+n*a),d=u(l*.24,1.19,.08),f=u(l*1.52,2.38,.22);s(u(0,-.52,0),d,.37*a,c),s(d,f,.27*a,c);let p=e?.81:.54;n.shadow(i,a*1.17,a*.89,.93),n.shadow(u(1.7,-.5,-1),a*2.7,a*1.94,.76),n.shadow(u(2.86,-.5,-1.7),a*2.4,a*1.45,.65);for(let[e,n,i,m]of[[-1.09,1.86,.42,.98],[1.37,2.06,0,1.18],[.77,2.34,-.89,1.13],[-.72,2.59,-.41,1.36],[.12,2.53,.81,1.07],[.54,3.06,.02,1.24]]){let h=u(e+l*1.44,n+.14*r(),i);s(n<2.1?d:f,h,.15*a,c);let g=t.leaf.clone().lerp(t.leafTip,.19+.62*r());o(h,a*m,a*m*p,c,t.brush,g)}o(u(.25,.23,-.27),a*.92,a*.48,c,t.brush,t.leaf)}if(bo(n,e,Ao,i),!t.inland)return Lo(n);let l=t=>{let n=So(t),r=xo(t),i=(n**8+r**8)**(-1/8),a=e?.92:0,o=xo(t*5+a)+.6*So(t*8-.4)+.43*xo(t*13)+.18*So(t*22),s=Co(0,So(t*3+1.86))**18,c=Co(0,So(t*3+1.86))**170,l=9.4+o*1.42+s*3.1+(e?1.56+1.1*So(t*4):0);return{point:(e,a)=>{let o=wo(1,Co(0,e*.055)),s=3.31*xo(t*4+e*.33)*o,u=c*wo(8,Co(0,5.9+.18*e))*Co(0,1-.0049*e*e);return new jo(Oo+n*i*(Oo+l+e)+s*r,a-u,ko+r*i*(ko+l+e)-s*n)},mouth:s,cliff:1.53+1.18*(.5+.5*xo(t*7+a))+.52*o,crown:1.5+1.4*So(t*5+a)+1.2*xo(t*3+1.41)+.68*xo(t*13),sweep:1.35*xo(t*9+1.91)+1.2*xo(t*4+.28),channel:c}},u=0,d=0;for(let e=0;e<=288;e++){let r=Do*e/288,{point:i,mouth:a,cliff:o,crown:s,sweep:c}=l(r),f=Ao+o,p=f+2.54+.92*s-1.4*a,m=n.xyz.length/3,h=(e,t,a,o,s=1)=>{let c=i(e,t),l=.83+.11*xo(2*r+.19*e)+.087*So(11*r+.7*e)+.059*xo(31*r);n.point(c,a.clone().multiplyScalar(l),o,s)};if(h(-1.22,-5.8,t.sunk,.13,-1),h(-.42,f-.27,t.face,.17,-1),h(.13,f,t.sun,.15),h(1.33,f+.35,t.sun,.14),h(3.49,f+.58+.17*s,t.sod,.18),h(4.44+.25*c,f+.73+.22*s,t.brush,.23),h(4.78+.25*c,p-.48,t.face,.21,-1),h(5.41+.25*c,p,t.cap,.22,-1),h(5.66+.25*c,p+.08,t.sun,.23),h(7.85+.32*c,p+.34,t.sun,.29),h(10.24+.4*c,p+.84+.32*s,t.sod,.35),h(12.51+.7*c,p+.75+.59*s,t.sun,.42),h(15.82+c,p+.61*s,t.sod,.47),h(19.76+c,.78*c-.28*s,t.sod,.53),h(20.37+c,2+.98*c-.28*s,t.face,.54,-1),h(20.94+c,2.52+c-.28*s,t.sun,.54),h(23.12+c,2+s+c,t.sun,.56),h(28.35+c,1.67*c+3,t.sod,.61),h(36,1.23*s+2,t.sun,.67),h(48,4+c,t.sod,.72),h(68,6+s,t.ridge,.87),h(250,11,t.ridge,1),d=n.xyz.length/3-m,e)for(let e=1;e<d;e++)n.join(u+e-1,u+e,m+e,m+e-1);u=m}let f=(e,t)=>{let n=0,i=e*.42;for(let a=0;a<288;a++){let o=a*Do/288,s=Do/288,c=l(o+s).point(0,0).sub(l(o).point(0,0)),u=c.length();for(;i<n+u;){let a=e*(.67+.79*r());t(o+s*(i-n)/u,c.clone().normalize(),a),i+=a}n+=u}};return f(4.3,(e,n,i)=>{let{point:s,cliff:u,crown:d,mouth:f,sweep:p,channel:m}=l(e);if(m>.13)return;let h=Ao+u,g=h+2.54+.92*d-1.4*f;if(a(s(-.34,0),n,i*.68,.95+r()*.91,-4.58,u+.85+r()*.38,.15),d>-.13&&r()<.91&&a(s(5.16+p*.25,0),n,i*.67,1.22,h-.4,2.89+.88*d-1.35*f,.24),r()<.47){let e=s(2,h+.46);for(let i=0;i<4;i++)o(e.clone().addScaledVector(n,i*.63),.56+r()*.53,.49+r()*.55,.18,t.brush,t.leafTip)}if(r()<.48)for(let e=0;e<7;e++)o(s(1.42+r()*1.91,h+.48).addScaledVector(n,r()*2.2),.13+r()*.13,.18,.16,t.sod,t.foam);d>.88&&r()<.54&&c(s(7.2+.33*p,g+.19),.82+r()*.65,.22)}),f(e?9.8:12.4,(t,n)=>{let{point:i,cliff:a,crown:o,mouth:s}=l(t);if(s>.58)return;let u=i(2.94,Ao+a+.58+.15*o);c(u,.83+r()*.67,.15),r()<(e?.78:.41)&&c(u.clone().addScaledVector(n,3.21),.69+r()*.35,.17)}),f(13.5,(e,i)=>{let{point:a,mouth:c,crown:u,sweep:d}=l(e);if(c>.45)return;let f=a(22.7+d,2+u+d-.19),p=Math.floor(2+r()*3);for(let e=0;e<p;e++){let a=f.clone().addScaledVector(i,1.46*e),c=.62+r()*.58;n.shadow(a,1.94*c,c,.65);let l=a.clone().add(new jo(.58*c,1.39*c,0));s(a.clone().add(new jo(0,-1.62,0)),l,.25*c,.54),o(l,1.42*c,.92*c,.54,t.brush,t.leaf)}}),Lo(n)}function Lo(e){let t=e.shadows?Po:1,n=new r(e.shadows??new Uint8Array(1),t,t,le);return n.magFilter=T,n.generateMipmaps=!!e.shadows,n.minFilter=e.shadows?D:T,n.needsUpdate=!0,{geometry:e.geometry(),shade:n}}var Ro=`
attribute vec3 color;
varying vec3 paint;
varying vec4 view;
varying vec2 marks;
varying vec3 local;
void main(){
  paint = color;
  local = position;
  marks = uv;
  // At Studio's lowest 18 degree orbit keep near-side crowns beneath
  // the sightline to the lowest playable corner.
  vec3 q = position;
  vec2 outer = max(vec2(0.),abs(position.xz-vec2(48.,30.))-vec2(48.,30.));
  float slope = viewMatrix[1][2];
  q.y -= (1.-smoothstep(.31,.59,slope))*max(0.,q.y+.5-length(outer)*.28);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(q,1.);
  float span = 2.*gl_Position.w/projectionMatrix[0][0]/length(modelMatrix[0].xyz);
  view = vec4(gl_Position.xy,gl_Position.w,(1.-smoothstep(.77,.96,slope))*smoothstep(66.,108.,span));
}`,zo=`
uniform vec3 haze, sky, horizon, ridge;
varying vec4 view;
uniform sampler2D shade;
uniform sampler2D ink;
varying vec3 paint;
varying vec2 marks;
varying vec3 local;
// A compressed horizon at game pitch. The silhouettes travel around
// the valley with yaw instead of sliding when the player drags the map.
vec3 uplands(vec2 ndc) {
  float h=.92 + (ndc.y-.92)*1.84;
  vec2 dir=vec2(viewMatrix[0][2],viewMatrix[2][2]);
  float a=atan(dir.x,dir.y)+ndc.x*.53;
  float u=a*13.;
  float cloud=.62+.18*sin(u*3.)+.09*cos(u*8.)+.16*sin(u*4.);
  vec3 c=mix(horizon,sky,smoothstep(.69,1.01,h));
  float puff=smoothstep(.828,.843,h)*(1.-smoothstep(.827,.838,h-.127*cloud));
  c=mix(c,horizon*1.21,.82*puff*smoothstep(-.4,.75,sin(a*22.)));
  float edges=.04*abs(ndc.x);
  float near=.717+edges+.069*sin(a*18.)+.018*cos(u*4.);
  float mid=.754+edges+.037*sin(u*2.)+.021*cos(u*5.)+.014*sin(u*8.);
  float far=.792+edges+.039*sin(u*3.)+.016*cos(u*6.)+.012*cos(u*12.);
  c=mix(c,mix(ridge,sky,.55),.69*(1.-smoothstep(far,far+.005,h)));
  c=mix(c,mix(ridge,sky,.21),.55*(1.-smoothstep(mid,mid+.005,h)));
  c=mix(c,mix(haze,ridge,.85),.74*(1.-smoothstep(near,near+.01,h)));
  return c;
}
void main() {
  vec2 bed = vec2(local.x-.71*local.z,local.y+.23*local.z);
  vec4 pigment = texture2D(ink,mix(local.xz*.107,bed*vec2(.107,.21),step(marks.y,-.5)));
  vec3 c = paint;
  if(marks.y < -1.5) {
    // Mineral wash follows the fault, not the camera. Narrow oxide lenses
    // under the torn upper lip; fade grain before it reaches subpixel size.
    float split=-2.-marks.y;
    float s=bed.x;
    // Two independent projections: when the wall turns over into a roof
    // the first projection would smear its grain along the top. Weight the
    // same two samples by the area of each projection on the actual facet.
    // Neither the coordinate nor the relative weight depends on view yaw.
    vec3 face=cross(dFdx(local),dFdy(local));
    float wall=abs(dot(face,vec3(.71,-.23,1.)));
    float roof=abs(dot(face,vec3(-.72,.964,1.)));
    float tilt=smoothstep(.12,.78,roof/max(1e-8,wall+roof));
    vec2 other=vec2(local.x+.72*local.z,local.y+.20*local.x-.82*local.z);
    vec4 chip=texture2D(ink,other*vec2(.079,.125)+split);
    float h=local.y+2.2-.84*(split-.5)-.38*sin(.32*s+split);
    float cut=h-.23*sin(.86*s+6.6*split)-.27*(chip.g-.5);
    float band=(1.-smoothstep(.05,.17,abs(cut)))*smoothstep(.23,.66,chip.g+.18*split);
    vec4 grain=mix(pigment,chip,tilt);
    float flex=1.36*(grain.b-.51)+.21*(grain.g-.5)+.32*(grain.a-.5);
    flex+=.081*(pigment.r-.5)+.125*(chip.g-.5)+.29*(mix(chip.b,pigment.b,tilt)-.51);
    // Warm grazed ridges and cool contact shade are baked to the stone,
    // never to the orbit camera. Only a narrow wet strip meets the surf.
    float wet=1.-smoothstep(-3.78,-3.47,local.y+.116*(chip.g-.5));
    c *= mix(vec3(1.),vec3(.69,.73,.85),wet);
    c *= max(.26,1.+flex)*mix(vec3(1.),vec3(1.05,.72,.56),.83*band);
    c += vec3(.27,.168,.077)*max(0.,grain.b-.58);
  } else {
    float tooth = dot(pigment-.5,vec4(.119,.218,.76,.19));
    c *= 1. + tooth*min(1.,abs(marks.y));
  }
  if (marks.y > .9) {
    float contact=texture2D(shade,(local.xz+vec2(48.,44.))/vec2(192.,148.)).r;
    c *= 1.-contact*vec3(.75,.68,.49);
  }
  float air = marks.x;
  c = mix(c,haze,min(.59,.54*air));
  c = mix(c,sky,smoothstep(.46,1.,air)*.78);
  vec2 ndc = view.xy / view.z;
  float veil=view.w*smoothstep(.71,.91,ndc.y);
  if(veil>0.)c=mix(c,uplands(ndc),veil*smoothstep(.08,.14,air));
  gl_FragColor = vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Bo=`
varying vec2 site;
void main(){
  site = position.xz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}`,Vo=`
uniform float clock, span;
uniform vec3 deep, shallow, foam, reflection;
uniform vec4 rect;
uniform sampler2D line, ink;
varying vec2 site;
void main() {
  float d = texture2D(line,(site-rect.xy)/rect.zw).r*span;
  float aa = max(.035,.76*fwidth(d));
  vec2 drift = vec2(-.008,.014)*clock;
  vec3 swell = texture2D(ink,site*.037 + drift).rgb;
  vec3 curl = texture2D(ink,site*vec2(.079,.174)+swell.gb*.046-drift).rga;
  float t = .5+.5*sin(clock*1.35+site.x*.31+site.y*.54+2.*swell.g);
  float nearRock = 1.-smoothstep(.05,2.4,d+.45*curl.r);
  vec3 c = mix(deep,shallow,.16+.55*swell.g+.39*nearRock);
  c = mix(c,reflection,.32*nearRock*smoothstep(.19,.62,swell.r));
  c += vec3(.1,.14,.15) * smoothstep(.44,.8,.53*curl.g+.47*curl.r);
  float bank = 1.-smoothstep(.025,.055+aa+.139*t,d+.12*(curl.g-.5));
  float ripple = 1.-smoothstep(.016,.03+aa,abs(d-.24-.33*t-.23*curl.g));
  c = mix(c,foam,min(1.,bank*(.48+.42*curl.g)+.65*ripple*smoothstep(.42,.75,swell.g)));
  gl_FragColor = vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Ho(e,n=!1){let r=No(e,n),i={value:Ye()},{geometry:a,shade:o}=Io(e,r),s=new R(a,new t({side:2,uniforms:{ink:i,shade:{value:o},ridge:{value:r.ridge},haze:{value:r.haze},sky:{value:r.sky},horizon:{value:r.horizon}},vertexShader:Ro,fragmentShader:zo}));return s.name=n?`Whistlepine / uplands`:`Whistlepine / wave-cut banks`,s.renderOrder=9,s.raycast=()=>{},{banks:s,p:r,ink:i,shade:o}}function Uo(e=!1){let n=new g,r={value:0};n.name=e?`Orchard Jade / valley`:`Apricot Daylight / valley`;let{banks:i,p:a,ink:o,shade:s}=Ho(e,!0),{texture:c,rect:l}=et([i],Ao),u=new R(new te(192,148).rotateX(-To*.5).translate(Oo,Ao,ko),new t({uniforms:{ink:o,clock:r,rect:{value:l},span:{value:bt},line:{value:c},deep:{value:a.deep},shallow:{value:a.shallow},foam:{value:a.foam},reflection:{value:a.reflection}},vertexShader:Bo,fragmentShader:Vo}));return u.name=`Whistlepine / river`,u.renderOrder=10,u.raycast=()=>{},n.add(i,u),{group:n,update(e){r.value=e},dispose(){n.removeFromParent(),n.clear();for(let e of[i,u])e.geometry.dispose(),e.material.dispose();c.dispose(),s.dispose()}}}function Wo(e,n=new ae(48,30),r=!1){return new t({name:e?`Orchard / chalk headland`:`Apricot / red sandstone headland`,fog:!0,defines:{...e?{LIMESTONE:1}:{},...r?{SPILLWAY_MANTLE:1}:{}},uniforms:{...c.clone(N.fog),pigment:{value:Ye()},boardHalf:{value:n}},vertexShader:`
      #include <fog_pars_vertex>
      attribute vec4 bed;
      uniform vec2 boardHalf;
      varying vec3 p, axis;
      varying vec4 layer;
      void main() {
        p=position;
        axis=normal;
        layer=bed;
        // Only non-playable tops recede at Studio's shallowest pitch.
        // Leave the actual waterline and the complete spillway pinned.
        vec2 delta=max(abs(p.xz-boardHalf)-boardHalf,vec2(0.));
        float slope=viewMatrix[1][2];
        vec3 q=p;
        float clearance=.96*slope*inversesqrt(max(.01,1.-slope*slope));
        q.y=min(q.y,2.+length(delta)*clearance);
        vec4 mvPosition=modelViewMatrix*vec4(q,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform sampler2D pigment;
      varying vec3 p, axis;
      varying vec4 layer;

      void main() {
        vec3 nf=normalize(cross(dFdx(p),dFdy(p)));
        vec2 bed=vec2(p.x-.71*p.z,p.y+.23*p.z);
        vec4 cut=texture2D(pigment,bed*vec2(.107,.21));
        vec4 fleck=texture2D(pigment,bed*vec2(.185,.237)+.52);
        vec4 silk=texture2D(pigment,vec2(p.x+.35*p.z,p.z-.71*p.y)*vec2(.095,.153));
        float tooth=dot(cut-.5,vec4(.119,.218,.76,.19))+(fleck.b-.5)*.51;
        float turf=smoothstep(-.051,-.017,layer.y+.062*(silk.g-.5)+.043*(silk.r-.5));
        float sand=step(1.5,layer.y);
        turf*=1.-sand;
        vec3 n=normalize(mix(axis,nf,.78-.65*turf));
        float sun=dot(n,normalize(vec3(-.62,1.15,.5)));
        float warmth=smoothstep(-.61,.68,sun);
        float top=smoothstep(.02,.98,n.y);

        // A diagonal break occludes one side of the cleft and catches
        // bounced light on the other. The arch keeps its pale central vein.
        float strata=layer.x+.043*(cut.g-.5)+.014*(fleck.r-.5);
        vec2 fault=vec2(.124*bed.x-.092*p.y,.287*p.y+.039*bed.x);
        fault+=.13*sin(vec2(.26*bed.x+.24*p.y,.38*bed.x))+.055*sin(9.*strata);
        fault+=.027*(cut.gr-.5)+.011*(fleck.rg-.5);
        vec2 bevel=fract(fault);
        vec2 aa=min(vec2(.14),.57*fwidth(fault));
        vec2 fissure=1.-smoothstep(vec2(.005),vec2(.035,.025)+aa,min(bevel,1.-bevel));
        float split=.21*fissure.x*smoothstep(-.45,.64,sin(1.47*bed.y+.29*bed.x));
        split+=.142*fissure.y*smoothstep(.03,.61,cos(.73*bed.x-.41*p.y));
        float edge=smoothstep(.01,.06,bevel.x)*(1.-smoothstep(.07,.18+aa.x,bevel.x));
        float tilt=smoothstep(.03,.62,strata+.11*bevel.x);
        float vein=smoothstep(.48,.53,strata)-smoothstep(.62,.67,strata);
        #ifdef LIMESTONE
          vec3 warm=vec3(1.,.823,.615), cool=vec3(.482,.338,.29);
          vec3 lip=vec3(1.,.937,.79);
          vec3 moss=mix(vec3(.069,.234,.036),vec3(.265,.631,.059),top);
          vec3 mist=vec3(.38,.738,.756);
        #else
          vec3 warm=vec3(.945,.287,.104), cool=vec3(.257,.061,.084);
          vec3 lip=vec3(1.,.635,.315);
          vec3 moss=mix(vec3(.126,.184,.023),vec3(.528,.548,.036),top);
          vec3 mist=vec3(.46,.606,.82);
        #endif
        vec3 stone=mix(cool,warm,.59*warmth+.38*tilt);
        stone=mix(stone,lip,.27*top+.57*vein+.1*edge);
        stone*=layer.w*(.68+.12*bevel.x+.09*bevel.y+.198*warmth+tooth)*(1.-split);
        #ifdef SPILLWAY_MANTLE
          // Big oblique planes interrupt the horizontal band. Vary relief
          // from face to face rather than darkening the whole waterline.
          float plane=bed.x*.122+p.y*.21+.21*sin(.33*bed.x-.51*p.y)+.07*(cut.g-.5);
          float f=fract(plane);
          float feather=min(.21,.60*fwidth(plane));
          float hew=(1.-smoothstep(.007,.062+feather,min(f,1.-f)))*smoothstep(.23,.66,silk.g);
          float blade=smoothstep(.02,.13+feather,f)*(1.-smoothstep(.14,.46,f));
          float planeLight=.5+.5*sin(floor(plane)*2.399+.8);
          float mica=smoothstep(.69,.86,silk.r+.16*dot(cut.rgb,vec3(.2126,.7152,.0722)));
          stone*=.91+.14*planeLight+.12*blade-.31*hew;
          stone=mix(stone,lip,(.085+.15*vein)*mica+.11*blade);
        #endif
        float damp=1.-smoothstep(-.84,.93,p.y+.19*(fleck.g-.5));
        stone=mix(stone,stone*vec3(.42,.49,.59)+vec3(.032,.067,.089),damp);
        moss*=layer.w*(.88+.14*warmth+.37*(silk.r-.5)+.43*(silk.g-.5));
        vec3 face=mix(stone,moss,turf);
        vec3 strand=mix(vec3(.709,.354,.083),vec3(.988,.751,.366),smoothstep(.012,.148,strata));
        strand*=1.+.39*tooth;
        #ifdef SPILLWAY_MANTLE
          strand=mix(strand,lip,.23+.14*top)*(.85+.15*warmth);
        #endif
        face=mix(face,strand,sand);
        face=mix(face,stone,step(2.5,layer.y));
        face=mix(face,mist,layer.z*.76);
        gl_FragColor=vec4(face,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`})}function Go(t,n){let r=[],i=[],a=[],o=[],s=lt(53443),{lerp:c}=e,l=new d,u=new d,f=new d,p=new d;function m(e){let t=u.distanceTo(l),n=Math.floor(t*5.7+s());for(let t=0;t<n;t++){p.lerpVectors(l,u,(t+.17+.66*s())/n);let c=.5+.5*Math.sin(p.x*2.7+p.z*2.1),d=.11+.115*s(),m=-.228+.12*c+.19*s(),h=.156+.14*c+.137*s(),g=.74+.25*s(),_=r.length/3;function v(t,n,o,s){r.push(p.x+t*f.z+o*f.x,p.y+n,p.z-t*f.x+o*f.z),i.push(f.x*.45,.9,f.z*.45),a.push(1,.17,e,s*g)}v(-d,.022,-.042,.87),v(d,.022,-.042,.87),v(m*.42-d*.61,h*.26,.15,1.21),v(m*.42+d*.61,h*.26,.15,1.21),v(m,-h,.256,.61),o.push(_,_+2,_+1,_+1,_+2,_+3,_+2,_+4,_+3)}}for(let e of t.children){if(!(e instanceof R))continue;let t=e.geometry,{position:n,normal:r,bed:i}=t.attributes,a=t.index;for(let e=0;e<a.count;e+=3){let t=a.getX(e),o=i.getZ(t);if(o>.18||i.getY(t)>1.5)continue;let s=0;f.set(0,0,0);for(let t=0;t<3;t++){let o=a.getX(e+t),d=a.getX(e+(t+1)%3);f.x+=r.getX(o),f.z+=r.getZ(o);let p=i.getY(o),m=i.getY(d);if(p<0==m<0)continue;let h=-p/(m-p);(s++===0?l:u).set(c(n.getX(o),n.getX(d),h),c(n.getY(o),n.getY(d),h),c(n.getZ(o),n.getZ(d),h))}s!==2||f.lengthSq()<.04||(f.normalize(),m(o))}}let h=new z;h.setAttribute(`position`,new P(r,3)),h.setAttribute(`normal`,new P(i,3)),h.setAttribute(`bed`,new P(a,4)),h.setIndex(o);let g=new R(h,n);return g.name=`Whistlepine / sea cliff velvet`,g}var Ko={east:29,span:.9,rise:.68,forward:.526,lip:{x:32,y:6.03,z:-13.65,width:7.5},cliffs:[[17.6,-22,9.33,8.35,9.72,.12,-.05],[25,-18.05,3.26,5.85,7.36,-.07,-.06],[38.4,-18.75,2.8,6,7.42,.09,-.06],[28.5,-29.3,17,7.3,12.6,.12,-.16],[3.1,-19.5,11.4,9.5,7.34,-.03,.22],[7.6,-15.1,7.1,4.7,3.4,.15,-.14],[-13.7,-16,11.7,10.3,11.4,.14,-.29],[-15.6,-2.6,6.45,10.6,7.8,-.17,-.27],[-20.3,9,10.4,13.1,9.1,-.08,.02],[-18.8,20.2,8.4,11.5,6.25,.25,-.086],[-27.5,4.2,11.5,24.5,12.7,-.18,.12],[-20.5,28.2,8.6,8.4,3.75,.29,-.16],[81.4,-15.9,3.3,3.9,4.6,-.2,-.25,.04],[75.4,-12,4.35,2.37,2.56,-.29,.57,0,`stone`],[78.9,-12.34,2.67,2.4,3.22,.16,-.21,0,`stone`],[82.5,-13.6,2.5,2.1,1.6,-.2,-.2,.05,`stone`],[84.9,-13.1,1.32,1.1,.42,.3,-.24,.05,`stone`],[20.4,-13.4,3.3,2.22,2.25,.28,.42,0,`stone`],[23.9,-14.1,2.56,1.56,1.21,.06,-.25,0,`stone`],[40.7,-10.65,2.59,1.54,1.11,-.26,.24,0,`stone`],[-10.65,3,2.6,4.3,2.76,.18,-.21,0,`stone`],[-11.2,6.3,2.45,2.57,3.41,-.49,-.41,0,`stone`],[-10.2,8.3,1.31,1.63,.65,-.27,-.23,0,`stone`],[-11.4,17.3,2.86,3.51,2.64,.51,.22,0,`stone`],[-9.88,20.6,1.31,2.32,1.48,.45,-.11,0,`stone`]],islands:[[61.4,-15.75,2.76,2.31,1.42,.19,-.24,.29],[63.4,-15.1,1.49,1.41,.63,-.15,-.13,.29,`stone`],[114.7,-18.7,2.65,2.1,1.7,-.12,-.16,.47],[91,-26.3,2.9,3.25,2.4,.1,-.11,.38],[82,-35,6.1,4.1,3.1,.02,-.21,.43],[-19,-34,24,16,19,.11,.08,.23],[11,-48,25,11,16.9,.29,-.18,.44],[41,-48,19.5,10,10.4,.17,-.37,.46],[55,-55,19,11,7.8,-.25,-.28,.56],[86,-66,18.3,9.4,4.1,.12,-.22,.64],[-19,-70,51,22,22,.24,-.24,.57],[39,-81,35,17,15,.27,-.28,.64],[76,-95,54,23,11,-.18,-.42,.72]]};function qo(e=!1,t=null){if(t===`valley`)return Uo(e);let n=new g,r=new g;n.name=e?`Orchard Jade / coast`:`Apricot Daylight / coast`;let{banks:i,shade:a}=Ho(e),o=Wo(e),s=so(o,Ko);s.add(Go(s,o));for(let e of s.children)e.raycast=()=>{};r.position.y=Ao-Xe,i.position.y=-r.position.y;let c=$e(i,s);return e&&(c.surface.material.defines.ORCHARD_WATER=1),r.add(i,s,c.group),n.add(r),{group:n,update:c.update,dispose(){n.removeFromParent(),n.clear(),i.geometry.dispose(),i.material.dispose(),a.dispose(),o.dispose();for(let e of s.children)e instanceof R&&e.geometry.dispose();c.dispose()}}}var Jo=0,Yo=1,Xo=new d,Zo=new s,Qo=new ie,$o=new d,es=new u,ts=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new as,this.unassigned=new as,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new is(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new d;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,Xo)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===Jo){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new d,t=new d,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,Zo.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){Zo.closestPointToPoint(n.point,!0,$o);let e=$o.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,Qo.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(Qo.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(Qo.distanceToPoint(l.point)<0){u.push(ns.create(o,s,c),ns.create(l,s,o),ns.create(l,c,s),ns.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(ns.create(o,c,s),ns.create(l,o,s),ns.create(l,s,c),ns.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===Jo&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=Yo;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===Jo&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=ns.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},ns=class e{constructor(){this.normal=new d,this.midpoint=new d,this.area=0,this.constant=0,this.outside=null,this.mark=Jo,this.edge=null}static create(t,n,r){let i=new e,a=new rs(t,i),o=new rs(n,i),s=new rs(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return es.set(e.point,t.point,n.point),es.getNormal(this.normal),es.getMidpoint(this.midpoint),this.area=es.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},rs=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},is=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},as=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},os=class extends z{constructor(e=[]){super();let t=[],n=[],r=new ts().setFromPoints(e).faces;for(let e=0;e<r.length;e++){let i=r[e],a=i.edge;do{let e=a.head().point;t.push(e.x,e.y,e.z),n.push(i.normal.x,i.normal.y,i.normal.z),a=a.next}while(a!==i.edge)}this.setAttribute(`position`,new P(t,3)),this.setAttribute(`normal`,new P(n,3))}},ss=Math.PI*2,cs=2.47;function ls(){let e=[],t=[],n=[];function r(r,i,a,o,s,c){let l=r*Math.PI/180,u=Math.cos(l),f=Math.sin(l),p=(e,t,n)=>new d(u*e-f*t*o,n,f*e+u*t*o),m=s-Math.abs(c),h=new os([p(i-.09,-.42,-.22),p(i-.12,.49,-.25),p(a-.34,-.44,-.16),p(a-.22,.39,-.13),p(a,-.27,.3*m),p(a-.06,.37,.45*m),p(a-.31,-.48,.67*m-.47*c),p(a-.38,.46,.74*m+.45*c),p(i+.23,-.52,.86*m-.75*c),p(i+.13,.34,m+c),p(i-.03,-.21,m-.85*c),p(i-.18,.16,.53*m)]),g=h.getAttribute(`position`),_=h.getAttribute(`normal`);for(let r=0;r<g.count;r++){let o=g.getX(r),c=g.getY(r),l=g.getZ(r);e.push(o,c,l),t.push(_.getX(r),_.getY(r),_.getZ(r));let d=-(_.getX(r)*u+_.getZ(r)*f);n.push(.03+.22*d+.47*(a-Math.hypot(o,l))/(a-i)-.23*c/s)}h.dispose()}r(211,1.31,2.44,1.77,3.82,-.5),r(184,1.39,2.53,1.19,3.12,.33),r(160,1.49,2.5,1.15,2.65,.2),r(139,1.38,2.27,.99,1.75,.15),r(243,1.13,2.1,.96,1.32,-.17),r(-37,1.23,2.19,1.37,1.66,.08),r(-10,1.42,2.46,1.37,2.66,-.42),r(17,1.4,2.4,1.09,2.18,-.22),r(40,1.23,2.21,1.15,1.94,.27),r(69,1.22,2.21,1.12,1.55,-.14),r(174,1.92,2.59,.66,.72,-.06),r(144,1.95,2.57,.54,.52,.11),r(124,1.6,2.3,.65,.82,.08),r(57,1.91,2.41,.84,.42,-.05),r(25,1.84,2.5,.66,.72,.15);let i=new p(1,1).scale(1.95,.28,1.87).translate(0,-.058,0);i.computeVertexNormals();let a=i.getAttribute(`position`),o=i.getAttribute(`normal`);for(let r=0;r<a.count;r++){let i=a.getX(r),s=a.getZ(r);e.push(i,a.getY(r),s),t.push(o.getX(r),o.getY(r),o.getZ(r)),n.push(.46-.18*Math.hypot(i,s))}i.dispose();let s=new z;return s.setAttribute(`position`,new P(e,3)),s.setAttribute(`normal`,new P(t,3)),s.setAttribute(`aHeat`,new P(n,1)),s}function us(e){let t=[],n=[];function r(r,i){let a=t.length/3;for(let o=0;o<=r;o++){let s=o===0||o===r?1:e,c=t.length/3;for(let n=0;n<s;n++)t.push(...i(o/r,n*ss/e));if(o>0)for(let t=0;t<e;t++){let i=(t+1)%e,s=a+(o===1?0:t),l=c+(o===r?0:t);o>1&&n.push(s,l,a+i),o<r&&n.push(l,c+i,o===1?a:a+i)}a=c}}function i(){let e=new z;return e.setIndex(n),e.setAttribute(`position`,new P(t,3)),e.computeVertexNormals(),e}return{strand:r,finish:i}}function ds(){let e=us(32);return e.strand(24,(e,t)=>{let n=.838*Math.sin(Math.PI*e**.68)**.85;return[n*Math.cos(t)+.08*e*e,e*cs,n*Math.sin(t)-.27*e*e]}),e.finish()}function fs(){let e=us(20);for(let t of[-1,1])e.strand(22,(e,n)=>{let r=(1-e)**6,i=e===0||e===1?0:.072+.95*r+.195*e**7+.015*Math.cos(8*e),a=t*(.47+.14*Math.sin(e*3.1))+(t<0?.29*r:.35*(1-e)**2),o=t<0?.29+.72*(1-e)**2+.51*r:.17-.17*(1-e)**2-.32*r;return[a+i*Math.cos(n),e,o+i*Math.sin(n)]});return e.finish()}function ps(e,n){return new t({uniforms:{uTime:e},defines:n===`basalt`?{BASALT:1}:n===`ink`?{INK:1}:{},vertexShader:`
      #ifdef BASALT
        attribute float aHeat;
        varying float vHeat;
      #endif
      varying vec3 vLocal,vEye,vN;
      void main(){
        #ifdef BASALT
          vHeat=aHeat;
        #endif
        vec4 p=modelMatrix*vec4(position,1.);
        vLocal=position;
        vN=transpose(mat3(viewMatrix))*normalMatrix*normal;
        vEye=cameraPosition-p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform float uTime;
      #ifdef BASALT
        varying float vHeat;
      #endif
      varying vec3 vLocal,vEye,vN;

      float hash(vec3 p){
        p=fract(p*vec3(.1031,.1030,.0973));
        p+=dot(p,p.yxz+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float grain(vec3 p){
        vec3 i=floor(p),u=fract(p);
        u=u*u*(3.-2.*u);
        vec3 x=vec3(1.,0.,0.),y=x.yxz,z=x.yzx;
        return mix(mix(mix(hash(i),hash(i+x),u.x),mix(hash(i+y),hash(i+x+y),u.x),u.y),
                   mix(mix(hash(i+z),hash(i+x+z),u.x),mix(hash(i+y+z),hash(i+x+y+z),u.x),u.y),u.z);
      }
      vec3 furnace(float t){
        vec3 c=mix(vec3(.031,.009,.027),vec3(.75,.036,.003),smoothstep(.10,.56,t));
        c=mix(c,vec3(1.44,.27,.005),smoothstep(.53,.80,t));
        return mix(c,vec3(1.80,.81,.014),smoothstep(.79,1.14,t));
      }

      void main(){
        vec3 n=normalize(vN),e=normalize(vEye),p=vLocal;
        float rim=1.-clamp(dot(n,e),0.,1.);
        float pulse=.5+.5*sin(uTime*1.17);
        float fine=1.-smoothstep(.018,.083,length(fwidth(p)));
        vec3 sun=normalize(vec3(-.62,1.15,.50));
        vec3 c;
        #ifdef BASALT
          float light=clamp(.24+.78*dot(n,sun)+.21*n.y,0.,1.);
          float ash=grain(p*4.4);
          float pits=grain(p*15.);
          vec3 crust=mix(vec3(.019,.016,.036),vec3(.108,.077,.101),light);
          crust+=vec3(.032,.026,.057)*pow(rim,3.);
          crust*=.79+.31*ash+.18*fine*pits;
          crust*=1.-.47*fine*smoothstep(.756,.84,pits);
          float cut=abs(grain(2.57*p+.18*ash+.08*pits)-.50);
          float vein=1.-smoothstep(.006,.018+.4*fwidth(cut),cut);
          float heat=vHeat+.105*ash+.069*pulse+.41*vein*fine-.08*(.5+fine*(pits-.5));
          float vent=1.-smoothstep(.85,1.73,length(p.xz));
          heat+=.10*vent*(1.-smoothstep(.29,1.38,p.y));
          c=crust+furnace(heat)*smoothstep(.35,.91,heat);
        #elif defined(INK)
          // Long thin sky ribbons and a warm reflection at the hot joint.
          vec3 refl=reflect(-e,n);
          float glint=refl.x+.12*sin(10.*p.y+uTime*1.17);
          float sky=pow(max(0.,1.-abs(glint+.37)),6.);
          float line=pow(max(0.,1.-abs(glint+.37)),30.)*(.35+.65*fine);
          float band=smoothstep(.1,.60,refl.y);
          c=vec3(.009,.007,.024)+vec3(.046,.055,.17)*sky+vec3(.43,.50,.92)*line;
          c+=vec3(.13,.16,.33)*pow(rim,2.2)+vec3(.043,.047,.096)*band;
          c+=vec3(.68,.15,.008)*smoothstep(.68,.95,p.y)*(.24+.76*sky);
          c=mix(vec3(.029,.008,.024),c,smoothstep(.06,.32,p.y));
        #else
          float h=p.y/${cs};
          vec3 flow=vec3(p.x,p.y-.17*uTime,p.z);
          float warp=grain(flow*1.72);
          float ribbon=grain(p*3.+vec3(warp*1.8,-uTime*.13+warp,p.y*.84));
          float winding=sin(4.6*p.y-5.8*p.x-4.9*p.z-5.6*warp-2.8*ribbon-.46*uTime);
          float seam=smoothstep(.924,.999,winding);
          float veins=grain(9.18*p+.49*warp);
          float vein=abs(grain(4.32*p+.27*warp+.11*veins)-.50);
          float fracture=(1.-smoothstep(.007,.03+.18*fwidth(vein),vein))*fine;
          // A hot nucleus seen through a layer of cooler, viscous glass.
          float body=1.-smoothstep(.23,.89,h);
          float ray=length(cross(p-vec3(.09,.84,0.),e));
          float core=1.-smoothstep(.04,.62,ray+.38*ribbon-.15+.11*winding);
          float heat=.04+.33*body+.39*warp+.09*pulse-.34*ribbon+.15*winding;
          heat+=.10*seam+.21*rim+.31*smoothstep(.91,1.,h)+.17*fracture+.655*core+.13*fine*(veins-.5);
          // At the strategy camera, trade subpixel veins for a broader flame.
          heat+=(1.-fine)*(.088+.107*body);
          c=furnace(heat);
          c+=vec3(.61,.13,.012)*fracture*body*body;
          c+=vec3(.27,.015,.001)*fine*smoothstep(.775,.88,veins);
          // Hard glints against a broad, cool skylight reflection.
          vec3 refl=reflect(-e,n);
          float spec=max(dot(refl,sun),0.);
          c+=vec3(.052,.038,.077)*smoothstep(.38,.93,refl.y);
          c+=vec3(1.,.80,.56)*(pow(spec,295.)*2.7+.17*pow(spec,45.));
          c+=vec3(2.1,.71,.023)*pow(rim,3.45);
        #endif
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function ms(){let e=new g;e.name=`Cinder Heart`;let t={value:0},n=new R(ls(),ps(t,`basalt`)),r=new R(ds(),ps(t,`core`)),i=new R(fs(),ps(t,`ink`));n.name=`Broken basalt`,r.name=`Heart`,i.name=`Goo tethers`,e.add(n,r,i);function a(n,a){t.value=n;let o=Math.min(1.44,Math.max(0,a/e.scale.y)),s=Math.sin(n*1.17);r.position.y=1.46+o*.55+.105*s,r.scale.set(1-.009*s,1+.018*s,1-.009*s),i.position.y=o-.155,i.scale.y=r.position.y+.5*r.scale.y-i.position.y,i.rotation.y=.065*Math.sin(n*1.17-.7)}return a(0,0),{group:e,update:a}}var hs=.43,gs=[`#f2edee`,`#dddce0`,`#fff7e8`,`#ebe6e5`,`#fffdfa`,`#e6e0db`,`#f5f1e9`],_s=new L({color:`#484752`,roughness:1}),vs=new L({vertexColors:!0,roughness:.97}),ys=new j().makeScale(0,0,0),{PI:bs,sin:xs,cos:Ss,abs:Cs}=Math;function ws(e){let t=[],n=[],r=new M,i=(e,i,a,o,s=o,c=o)=>{t.push(...e,...i,...a);for(let e of[o,s,c])r.setHex(e),n.push(r.r,r.g,r.b)},a=e*.034,o=[[-.37+a,-.5,.86,.07],[-.5,-.32-a,.71,.13],[-.5,.29+a,.9,.06],[-.31-a,.5,.84,.12],[.08-2*a,.49,.91,.055],[.15-2*a,.41+a*.6,.69,.12],[.21-2*a,.5,.9,.07],[.39-a,.48,.86,.05],[.5,.38-a,.56,.22],[.49,-.36+a,.88,.06],[.32,-.49,.81,.11]],s=o.map(([e,t,,n])=>[e*(1-n),1,t*(1-n)]);for(let t=0;t<o.length;t++){let n=(t+1)%o.length,[r,a,c]=o[t],[l,u,d]=o[n],f=[r,c,a],p=[l,d,u],m=(t+e)%3==0?9604239:0xa39a92,h=t===7||t===4?0xffe0b2:0xe9d7bc;i([r,0,a],[l,0,u],p,4407627,4999504,m),i([r,0,a],p,f,4407627,m,m),i(f,p,s[n],t===8?0xc5ac94:h),i(f,s[n],s[t],h),i([0,1,0],s[t],s[n],0xdacebb,0xc8bbaf,0xc8bbaf)}if(e===1){let e=(e,t,n,r,a,o)=>{let s=[e,1.016,t],c=[n,1.016,r],l=[n+o,1.016,r],u=[e+a,1.016,t];i(s,u,l,5326666),o>0&&i(s,l,c,6444633),i(s,c,[e-a*.56,1.016,t],0xffe4bb)};e(.054,.37,-.049,.13,.057,.045),e(-.049,.13,-.011,.028,.045,.028),e(-.011,.028,-.23,-.24,.028,0),e(-.026,.14,.24,-.065,.032,0)}if(e>=2){let t=(e,t,n,r,a)=>{let o=[],s=[];for(let i=0;i<6;i++){let c=i*bs/3,l=Ss(c)*n,u=-xs(c)*n*.82;o.push([e+l,.97-(u>0?a:0),Math.min(.5,t+u)]),s.push([e+l*.76,1+r*.56,Math.min(.497,t+u*.6)])}for(let n=0;n<6;n++){let a=(n+1)%6;i(o[n],o[a],s[a],3753249,4609056,0xa4b42d),i(o[n],s[a],s[n],3753249,0xa4b42d,9479713),i(s[n],s[a],[e+.018,1+r,t],0x9eb326,0xc3d332,0xe0ef4d)}};e===2?(t(-.24,.38,.16,.27,.31),t(-.045,.39,.19,.34,.43),t(.12,.41,.14,.24,.25)):(t(.27,.34,.16,.26,.42),t(.11,.38,.12,.21,.38),t(.17,.22,.14,.19,.08),t(.3,.13,.092,.13,.02))}let c=new z;return c.setAttribute(`position`,new P(t,3)),c.setAttribute(`color`,new P(n,3)),c.computeVertexNormals(),c}var Ts=[0,1,2,3].map(ws),Es=new A(3.89,.38,3.89),Ds=e=>gs[e%gs.length];function Os(e,t){let n=[];for(let[r,i]of Ts.entries()){let a=t.filter(e=>e.variant===r);if(!a.length)continue;let o=new S(i,vs,a.length);o.castShadow=o.receiveShadow=!0,o.raycast=()=>{},o.name=`Weathered graystone`;for(let[e,t]of a.entries()){let r=t.taper??1,i=new j().makeRotationY(t.yaw).scale(new d(t.w*r,t.h,t.d*r));i.setPosition(t.x,t.y,t.z),o.setMatrixAt(e,i),o.setColorAt(e,new M(t.color)),t.tall&&n.push({x:t.x,z:t.z,radius:Math.hypot(t.w,t.d)/2,object:o,index:e,matrix:i,shown:!0})}o.computeBoundingSphere(),e.add(o)}return n}function ks(){let e=new g;e.name=`Old Gate foundation`;let t=new R(Es,_s);t.position.y=.19,t.castShadow=t.receiveShadow=!0,e.add(t);let n=[];for(let e=0;e<4;e++)for(let t=0;t<4;t++){if(e>0&&e<3&&t>0&&t<3)continue;let r=e*4+t;n.push({x:t-1.5,z:e-1.5,y:0,w:1,h:hs,d:1,yaw:(r+e)%4*bs/2,color:Ds(r*3+e+4),tall:!1,variant:0})}return Os(e,n),e}function As(e,t,n){let r=xs(e*21.17+t*13.53+n*4.531)*43758.5453;return r-Math.floor(r)}function js(e,t,n,r){let i=Cs(t.x-e.x)>Cs(t.z-e.z),a=i?(t.x<e.x?-1:1)*bs/2:t.z<e.z?bs:0,o=t=>As(e.x,e.z,t),s=[];function c(t,i,a,c,l,u,d,f){let p=e.x+t,m=e.z+i,h=n.quarryHeight(p,m);if(Cs(h-e.y)>.11)return;for(let e of[-1,0,1])for(let t of[-1,0,1]){let i=p+e*a*.5*Ss(l)+t*c*.5*xs(l),o=m-e*a*.5*xs(l)+t*c*.5*Ss(l);if(r(i,o)||n.quarryShelf(i,o)!==`shelf`||Cs(n.quarryHeight(i,o)-h)>.045)return}let g=!!f,_=h+(g?-.035:-.086+o(u+1)*.026),v=f??[.18];for(let[e,t]of v.entries()){let n=e===v.length-1;s.push({x:p,y:_,z:m,w:a,h:t,d:c,yaw:n?l:l+(e+1)*bs,tall:g,variant:n?d:0,color:Ds(Math.floor(o(u+23+e)*gs.length)),taper:n&&e>0?.78+.17*o(u+15):1}),_+=t-.04}}for(let[e,[t,n,r,i,s]]of[[-2.15,3.26,.83,.75,2],[-1.01,3.33,1.31,1.04,0],[.57,3.54,1.73,1.44,1],[2.1,3.24,1.12,.8,0],[-1.75,4.34,.72,.65,0],[-.61,4.5,1.38,1.12,2],[.89,4.74,1.38,.78,0],[1.98,4.23,.65,.58,1],[-.32,5.5,1.08,.73,1],[.68,5.46,.67,.45,0],[-2.38,4.01,.37,.3,0],[1.86,4.91,.34,.38,0]].entries()){let l=t+(o(e)-.5)*.11,u=n+(o(e+12)-.5)*.12,d=a+(o(e+6)-.5)*.24+(e%2?bs:0);c(l*Ss(a)+u*xs(a),-l*xs(a)+u*Ss(a),r,i,d,e,s)}for(let e of[-1,1]){let t=e<0?70:120,n=(o(t)-.5)*.16,r=e*2.55;c(r,-2.13,1,1.23,n,t,+(e<0),e<0?[.86,.83,.78]:[.72,.77]),c(r,-.94,.94,1.04,-n,t+1,e<0?3:2,e<0?[.75,.68]:[.78]),c(e*2.43,.2,.78,1.12,e<0?n:n+bs,t+2,e<0?2:1,[.48]),c(e*2.42,1.47,.77,1.29,-n,t+3,0,[.38]),c(e*2.28,2.42,.91,.64,e*.24,t+4,e<0?0:3,[.32]),c(e*1.22,2.38,1.16,.72,n,t+5,e<0?2:0,[.31]),i&&Math.sign(a)===e||(c(e*3.42,-1.78,.61,.67,-.19*e,t+6,e<0?2:1,[.53]),c(e*3.48,-.89,.49,.46,.21*e,t+7,e<0?0:3,[.31]),c(e*3.11,.35,.42,.57,-.25*e,t+8,e<0?3:0,[.25]),c(e*3.28,1.64+.33*e,.53,.44,.38*e,t+9,0,[.24]))}return c(0,2.39,1.2,.72,.018,44,1,[.28]),s}function Ms(e,t,n,r){let i=new g;i.name=`Gate ruins`;let a=Os(i,e.flatMap(e=>js(e,t,n,r))),o=new Set;function s(e){o.clear();for(let t of a){let n=!e.some(e=>Cs(e.x-t.x)<t.radius+.92&&Cs(e.z-t.z)<t.radius+.92);n!==t.shown&&(t.shown=n,t.object.setMatrixAt(t.index,n?t.matrix:ys),o.add(t.object))}for(let e of o)e.instanceMatrix.needsUpdate=!0}return{group:i,occupy:s}}var Z={lilac:`#c98bff`,mint:`#69f6d0`,warning:`#ff886e`,dark:`#202741`,pulseSeconds:.9,warningSeconds:.8,beamSeconds:2,chargeMoment:1.5,cellLockSeconds:.4,beamRiseSeconds:.3,deliverySeconds:.55,mapAcross:100};function Ns(e){let t=Math.max(0,Math.min(1,e.charge/e.goal)),n=e.clear?e.linked?t>=1?`ready`:e.enabled?e.attacked?`attacked`:`charging`:`off`:`link`:`goo`,r=Math.floor(t*100);return{lock:n,percent:r,label:{goo:`Flooded`,link:`No link`,ready:`Ready`,off:`Off`,charging:r+`%`,attacked:`Attacked`}[n],progress:t,lit:Math.floor(t*12+1e-8),attacked:!!e.attacked}}function Ps(){return`<svg class="q-gate-dial" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="13"/><path class="q-gate-dial-core" d="M18 10l5 8-5 8-5-8z"/>`+Array.from({length:12},(e,t)=>`<rect data-segment="`+t+`" x="16.5" y="1" width="3" height="6" rx="1" transform="rotate(`+t*30+` 18 18)"/>`).join(``)+`</svg>`}function Fs(e,t){let n=e.querySelector(`svg`);n&&n.getAttribute(`data-lit`)!==String(t)&&(n.setAttribute(`data-lit`,String(t)),n.querySelectorAll(`[data-segment]`).forEach((e,n)=>e.classList.toggle(`on`,n<t)))}var Is={x:-1.55,y:.51,z:1.87},Ls={y:2.13,z:.31,rake:-.27,bore:1.105},Rs={y:3.78,z:Ls.z+1.64*Math.sin(Ls.rake)},{PI:zs,cos:Bs,sin:Vs}=Math,Hs=`#fff0ce`,Us=`#fff7df`,Ws=`#ffac20`,Gs=`#af5827`,Ks=`#203751`,qs=`#1a2336`,Js=`#d5bfa5`;function Q(...e){let t=[];for(let[n,r,i,a,o=0,s=0]of e){let e=r/2,c=i/2;for(let[r,i]of[[-e+a,-c],[-e,-c+a],[-e,c-a],[-e+a,c],[e-a,c],[e,c-a],[e,-c+a],[e-a,-c]])t.push(o+r,n,s+i)}let n=[],r=(e.length-1)*8;for(let e=1;e<7;e++)n.push(0,e+1,e,r,r+e,r+e+1);for(let e=0;e<r;e+=8)for(let t=0;t<8;t++){let r=e+t,i=e+(t+1)%8;n.push(r,i,i+8,r,i+8,r+8)}let i=new z;return i.setAttribute(`position`,new P(t,3)),i.setIndex(n),i}function Ys(){let e=[],t=[];function n(n,r,i=0,a=0,o=0,s=1){let c=n.getAttribute(`position`),l=new M(r).multiplyScalar(s);for(let r=0;r<(n.index?.count??c.count);r++){let s=n.index?.getX(r)??r;e.push(c.getX(s)+i,c.getY(s)+a,c.getZ(s)+o),t.push(l.r,l.g,l.b)}}function r(){let n=new z;return n.setAttribute(`position`,new P(e,3)),n.setAttribute(`color`,new P(t,3)),n.computeVertexNormals(),n}return{add:n,finish:r}}function Xs(){let e=Ys(),t=Ys();e.add(Q([.01,3.87,3.87,.32],[.09,4,4,.32],[.35,4,4,.32],[.43,3.88,3.88,.3]),Ks),e.add(Q([.11,3.995,3.995,.3],[.16,3.995,3.995,.3]),qs),e.add(Q([.43,1.24,1.07,.16],[.58,1.24,1.07,.16],[.715,.98,.77,.12]),Hs,0,0,1.06),e.add(Q([.44,.84,.18,.025],[.64,.76,.18,.025]),qs,0,0,1.55);for(let e of[-.22,0,.22])t.add(new A(.155,.104,.036),`#ffffff`,e,.55,1.645);for(let n of[-1,1]){for(let t of[-1.76,1.76])e.add(Q([.36,.43,.43,.134],[.55,.43,.43,.134],[.64,.31,.31,.09]),Hs,n*1.76,0,t);e.add(new A(.29,.055,.1),Ws,n*1.14,.455,1.27),e.add(new A(.43,.055,.1).rotateY(n*.78),Ws,n*.88,.455,1.409);let r=n*1.57;e.add(Q([.42,.84,1.44,.19],[.55,.84,1.44,.19],[.61,.76,1.35,.14]),Js,r,0,.2),e.add(Q([.55,.78,1.34,.14],[1.33,.689,1.18,.13],[1.62,.48,.88,.1,.08*n,-.06],[1.95,.62,.96,.16,.075*n,-.07],[2.17,.6,.92,.14,.075*n,-.07],[2.27,.48,.72,.12,.075*n,-.07]),Hs,r,0,.2),e.add(Q([.55,.119,1.32,.026],[1.33,.119,1.17,.026,n*.05],[1.62,.119,.91,.026,n*.235,-.056],[2.1,.119,1.03,.026,n*.18,-.07]),Ws,r-n*.356,0,.2);for(let i of[-1,1]){let a=Q([.7,.29,.08,.031],[1.26,.27,.08,.031,n*.011,-i*.06],[1.37,.175,.08,.03,n*.04,-i*.08]);e.add(a,qs,r+n*.054,0,.2+i*.65),t.add(Q([.77,.142,.036,.015],[1.25,.14,.036,.015,n*.01,-i*.05]),`#ffffff`,r+n*.054,0,.2+i*.695)}let i=r+n*.12;e.add(new y(.19,.215,.11,12),Gs,i,2.31,.13),e.add(new y(.195,.19,.067,12),Ws,i,2.398,.13),e.add(new y(.176,.195,.046,12),Us,i,2.45,.13),t.add(new y(.139,.151,.23,12),`#bcdbec`,i,2.581,.13),t.add(new o(.14,12,5,0,2*zs,0,zs/2).scale(1,.68,1),`#ffffff`,i,2.693,.13),t.add(new A(.032,.15,.024),`#ffffff`,i-.046,2.595,.268,3.4)}let{x:n,y:r,z:i}=Is;return e.add(new y(.205,.2,.22,12).rotateX(zs/2),qs,n,r,i-.159),e.add(new y(.176,.185,.097,12).rotateX(zs/2),Ws,n,r,i-.025),t.add(new o(.135,12,8).scale(1,1,.88),`#ffffff`,n,r,i),{shell:e.finish(),lights:t.finish()}}function Zs(){let e=Ys(),t=Ys(),n=e=>new b(e.map(([e,t])=>new ae(e,t)),48).rotateX(zs/2);e.add(n([[1.1,-.134],[1.185,-.245],[1.482,-.245],[1.56,-.142],[1.56,.142],[1.482,.245],[1.185,.245],[1.1,.134],[1.1,-.134]]),Hs);for(let t of[-1,1])e.add(n([[1.401,-.018],[1.38,.015],[1.295,.015],[1.27,-.018]]).rotateY(t===1?0:zs),Ws,0,0,t*.25);for(let e of[-1,1]){let n=t=>t.rotateX(e*zs/2);t.add(n(Q([0,.293,.423,.036],[.043,.293,.423,.036],[.075,.232,.367,.027])),`#81c0c7`,0,0,e*.365),t.add(n(Q([.075,.232,.367,.027],[.082,.213,.345,.022])),`#ffffff`,0,0,e*.365,1.5),t.add(new A(.145,.026,.008),`#ffffff`,0,.133,e*.451,4.2)}for(let t=0;t<12;t++){let n=t*2*zs/12,r=Q([1.05,.31,.62,.057],[1.109,.394,.75,.062],[1.57,.438,.75,.08],[1.623,.403,.639,.076]);e.add(r.rotateZ(-n),qs);let i=Q([1.566,.47,.608,.072],[1.643,.46,.61,.073],[1.695,.365,.476,.058]);e.add(i.rotateZ(-n),t%3==0?Us:Js)}let r=Q([1.643,.263,.42,.04],[1.778,.205,.29,.032]);return e.add(r,Ws),{shell:e.finish(),glass:t.finish()}}var Qs=Xs(),$s=Zs(),ec=new L({vertexColors:!0,roughness:.36,metalness:.13}),tc=new ne({vertexColors:!0,toneMapped:!1});function nc(){let e=new g,t=new g;e.name=`Evacuation Gate`,t.position.set(0,Ls.y,Ls.z),t.rotation.x=Ls.rake;let n=new R(Qs.shell,ec),r=new R($s.shell,ec);for(let e of[n,r])e.castShadow=e.receiveShadow=!0;let i=new R(Qs.lights,tc.clone()),a=new j,o=new S($s.glass,tc,12);o.name=`Gate charge cells`;for(let e=0;e<12;e++){let t=e*2*zs/12;a.makeRotationZ(-t).setPosition(1.34*Vs(t),1.34*Bs(t),0),o.setMatrixAt(e,a)}return t.add(r,o),e.add(n,i,t),{machine:e,ring:t,lamps:i.material,cells:o}}function rc(){let e=new t({uniforms:{uTime:{value:0},uCharge:{value:0},uReady:{value:0},uWave:{value:0},uFlash:{value:0},uTint:{value:new M(Z.lilac)}},side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
      varying vec2 vUV;
      void main(){
        vUV=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 vUV;
      uniform float uTime,uCharge,uReady,uWave,uFlash;
      uniform vec3 uTint;
      void main(){
        vec2 p=vUV*2.-1.;
        float r=length(p);
        float a=atan(p.y,p.x+.00001);
        // Two broad, tapered streams converge around a dark eye. The lip
        // moves out of phase with the tips, breaking up a rigid disc spin.
        float turn=a+.88*uTime+4.2*r+.21*sin(3.*a+5.*r+1.13*uTime)+.065*sin(7.*a+18.*r-.96*uTime);
        float curl=.5+.5*cos(2.*turn);
        float fold=.5+.5*cos(4.*turn+6.*r-.72*uTime);
        float width=smoothstep(.06,.41,r)*(1.-smoothstep(.72,1.02,r));
        float stream=width*(.38*curl*curl+.48*smoothstep(.84,1.,curl)*fold);
        float crest=width*smoothstep(.974,1.,curl)*(.30+.44*fold);
        float thread=.5+.5*cos(8.*turn+10.*r+2.4*fold+.55*uTime);
        float filaments=width*curl*smoothstep(.93,1.,thread);
        float lip=smoothstep(.78,.98,r);
        float wake=(1.-smoothstep(.018,.136,abs(r-uWave)))*uWave;
        float charge=mix(uCharge,1.,uReady);
        vec3 ink=mix(vec3(.049,.007,.147),vec3(.001,.070,.064),uReady);
        vec3 rim=mix(vec3(.58,.108,.93),vec3(.003,.75,.435),uReady);
        vec3 color=ink*(.55+.60*r)+rim*(.10+.23*curl)*width;
        color=mix(color,uTint,stream+.66*lip+.35*wake);
        color+=rim*filaments*.57+vec3(crest+.35*smoothstep(.945,1.,r)+.38*uFlash);
        // A delivery ripples inward over the exposed deck. The Ready seal
        // is solid jade even when viewed over bright grass or the sea.
        float veil=.26+.52*charge+charge*(stream+.28*lip)+.38*wake;
        float alpha=mix(min(.94,veil),1.,uReady);
        gl_FragColor=vec4(color,alpha);
        #include <colorspace_fragment>
      }`}),n=new R(new ee(Ls.bore,48),e);n.name=`Gate aperture`,n.renderOrder=2;let r=new t({uniforms:{uTime:{value:0},uFlash:{value:0},uMint:{value:new M(Z.mint)}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 vNormal;
      varying float vHeight;
      void main(){
        vNormal=normalMatrix*normal;
        vHeight=uv.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 vNormal;
      varying float vHeight;
      uniform float uTime,uFlash;
      uniform vec3 uMint;
      void main(){
        float x=abs(normalize(vNormal).x);
        float edge=clamp(fwidth(x)*.55,.09,.33);
        float centre=1.-smoothstep(.21-edge,.21+edge,x);
        float haze=1.-smoothstep(.13,1.,x);
        float run=.5+.5*cos(19.*vHeight-5.*uTime);
        float fade=1.-smoothstep(.64,1.,vHeight);
        vec3 glow=mix(vec3(.01,.76,.46),uMint,centre);
        glow+=vec3(centre*(.32+.33*run)+.12*uFlash);
        float alpha=(.74*centre+.27*haze*haze+.24*uFlash*haze)*fade;
        gl_FragColor=vec4(glow,min(1.,alpha));
        #include <colorspace_fragment>
      }`}),i=new R(new y(.23,.34,1,24,1,!0),r);return i.name=`Gate beacon`,i.position.set(0,Rs.y+.5,Rs.z),n.visible=i.visible=!1,{field:n,beam:i}}var ic=new M(Z.lilac),ac=new M(Z.mint),oc=new M(Z.warning),sc=new M(Z.dark),cc=new M(`#ffffff`),lc=Math.PI*2;function uc(){let e=new g,{machine:t,ring:n,cells:r,lamps:i}=nc(),{field:a,beam:o}=rc(),s=a.material.uniforms,c=o.material.uniforms;n.add(a),t.add(o),t.position.y=hs,e.add(ks(),t);let l=new M,u={lock:`link`,progress:0,lit:0,delivered:0,attacked:!1},d=0,f=1/0,p=1/0,m=!0;function h(e,t){u.progress<1&&e.progress>=1&&e.lock===`ready`&&(f=0),e.delivered>u.delivered+1e-6&&(p=0),e.progress<u.progress&&(f=p=1/0);let n=t?{...e,lock:`off`}:e;(u.lock!==n.lock||u.lit!==n.lit)&&(m=!0),u=n}function _(e,t){d+=e,f+=e,p+=e;let{lock:n,lit:h,progress:g,attacked:_}=u,v=n===`ready`,y=n===`off`,b=n===`goo`,x=n===`charging`||n===`attacked`,S=v?ac:b?oc:ic,C=v&&!t&&f<Z.cellLockSeconds,w=t?1:.64+.36*Math.cos(d*lc/Z.warningSeconds),T=t||!x?0:Math.max(0,1-p/Z.deliverySeconds),E=v&&!t?Math.max(0,1-f/Z.chargeMoment):0;if(m||C||b||x){for(let e=0;e<12;e++)l.copy(sc),C&&f<e/12*Z.cellLockSeconds?l.copy(cc):b?l.lerp(oc,w):e<h?l.lerp(S,y?.5:n===`link`?.38:1):e===h&&x&&l.lerp(ic,t?.35:.29+.21*Math.sin(d*lc/Z.pulseSeconds)),r.setColorAt(e,l);r.instanceColor.needsUpdate=!0,m=C}if(i.color.copy(sc).lerp(_?oc:S,b||_?w:y?.27:x||v?1:0),!b&&!_&&i.color.lerp(cc,.65*T+.5*E),a.visible=v||x||y&&g>0,s.uCharge.value=y?.2*g:g,s.uTime.value=t||y?0:d,s.uReady.value=+!!v,s.uTint.value.copy(S),s.uWave.value=T,s.uFlash.value=E,o.visible=v,v){let e=t?1:Math.min(1,f/Z.beamRiseSeconds),n=Math.max(.001,(12+2*E)*e),r=1+E*.55+(t?0:.08*Math.sin(d*lc/Z.beamSeconds));o.scale.set(r,n,r),o.position.y=Rs.y+n*.5,c.uTime.value=t?0:d,c.uFlash.value=E}}return _(0,!0),{root:e,sync:h,animate:_}}function dc(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new z;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=fc(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=fc(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function fc(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new I(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var pc=(e,t=.43,n=.17)=>new L({color:e,roughness:t,metalness:n}),mc=pc(`#fff4df`),hc=pc(`#c9c4b8`),gc=pc(`#dc443a`),_c=pc(`#922d2a`),vc=pc(`#ff9c33`),yc=pc(`#ffc269`),$=pc(`#374857`,.47,.26),bc=pc(`#23364e`,.38,.22),xc=pc(`#2469be`,.29,.34),Sc=pc(`#4caffb`,.34,.2);xc.emissive.setHex(469856);var Cc=new L({color:`#ffbb42`,emissive:`#ff8d0e`,emissiveIntensity:1.04}),wc=new L({color:`#76f5d2`,emissive:`#43d7a4`,emissiveIntensity:.75}),Tc=new M(`#ffb344`),Ec=.54,Dc=Ec,Oc=1.08,kc=-.8,Ac=new L({vertexColors:!0,roughness:.43,metalness:.17}),jc=.33,Mc=1.04,Nc=`Dockrunner jet `;function Pc(t){let n=e.smootherstep(t,2.52,3.57),r=e.smootherstep(t,3.42,4.35),i=e.smootherstep(t,3.55,4.32);return{arm:1.067*n,travel:jc+Mc*r,height:.64+.57*i,pitch:-.14*i}}function Fc(t,n,r,i=0){let a=e.smootherstep(r,3.68,4.42);t.position.y=1.06-.45*e.smootherstep(r,3.55,4.32),t.rotation.x=-.44*(1-a)-.2*i,t.rotation.z=(n===0?-1:1)*(.18*(1-a)+.035*a)-.13*i}var Ic=2.49,Lc=.2,Rc=[-1,1].flatMap(e=>[-1,1].map(t=>{let n=e*Math.SQRT1_2,r=t*Math.SQRT1_2,i=e*Ic,a=t*Ic;return{x:i,z:a,dx:n,dz:r,tip:{x:(i+n*Lc)*me,y:Dc*me,z:(a+r*Lc)*me}}}));function zc(e,t){let n=1/0,r=Rc[0].tip;for(let{tip:i}of Rc){let a=(e-i.x)**2+(t-i.z)**2;a<n&&(n=a,r=i)}return r}function Bc(e){let t=new Map;function n(e,n,r=0,i=0,a=0,o=0,s=0,c=0){let l=e.index?e.toNonIndexed():e;if(l!==e&&e.dispose(),(o||s||c)&&l.applyMatrix4(new j().makeRotationFromEuler(new F(o,s,c))),l.translate(r,i,a),n instanceof L&&n!==xc&&n!==Cc&&n!==wc){let e=new Float32Array(l.attributes.position.count*3);for(let t=0;t<e.length;t+=3)n.color.toArray(e,t);l.setAttribute(`color`,new I(e,3)),n=Ac}let u=t.get(n);u?u.push(l):t.set(n,[l])}return{box:(e,t,r,i,a=0,o=0,s=0,c=0,l=0,u=0)=>n(new de(e,t,r,1,Math.min(.15,.23*Math.min(e,t,r))),i,a,o,s,c,l,u),cylinder:(e,t,r,i,a=0,o=0,s=0,c=0,l=0,u=0)=>n(new y(e,t,r,16),i,a,o,s,c,l,u),add:n,finish:()=>{for(let[n,r]of t){let t=r.length===1?r[0]:dc(r);if(r.length>1)for(let e of r)e.dispose();let i=new R(t,n);i.castShadow=i.receiveShadow=!0,e.add(i)}}}}function Vc(e){let t=e.map(({z:e,w:t,bottom:n,top:r})=>{let i=r-n;return[[-.63*t,n,e],[.63*t,n,e],[t,n+.32*i,e],[.95*t,r-.24*i,e],[.62*t,r,e],[-.62*t,r,e],[-.95*t,r-.24*i,e],[-t,n+.32*i,e]]}),n=[],r=[];function i(e,t,i){n.push(...e,...t,...i),r.push(e[0],e[2],t[0],t[2],i[0],i[2])}for(let e=0;e<t.length-1;e++)for(let n=0;n<8;n++){let r=t[e],a=t[e+1],o=(n+1)%8;i(r[n],r[o],a[n]),i(r[o],a[o],a[n])}let a=t[0],o=t.at(-1);for(let e=1;e<7;e++)i(a[0],a[e+1],a[e]),i(o[0],o[e],o[e+1]);let s=new z;return s.setAttribute(`position`,new P(n,3)),s.setAttribute(`uv`,new P(r,2)),s.computeVertexNormals(),s}function Hc(e,t){e.scale.setScalar(me),t.name=`Dockrunner command ship`;let n=Bc(e);n.box(5.18,.37,5.18,$,0,.185),n.box(5.04,.34,4.96,gc,0,.43),n.box(3.43,.22,4.63,hc,0,.64,.04),n.box(2.46,.08,4.62,bc,0,.773,.07),n.box(.66,.34,1.26,$,0,.973,.89),n.box(.43,.11,.08,yc,0,1.012,1.51);for(let e of[-.9,.9])n.box(.34,.18,4.22,$,e,.8,.24),n.box(.135,.035,3.95,yc,e,.91,.24),n.box(.06,.018,2.86,Cc,e,.933,.3);for(let e of[-1,1]){let t=e*2.08;n.box(.81,.4,3.36,_c,t,.66,.65),n.box(.66,.24,2.77,$,t,.88,.57),n.box(.75,.37,.45,mc,t,.84,2.09),n.box(.54,.17,.13,Cc,t,1.05,2.22),n.box(.72,1.81,1.16,hc,t,1.5,-1.74),n.box(.79,.85,1.25,$,t,1.87,-1.74),n.box(.71,.81,1.03,mc,t,2.57,-1.82,-.12),n.box(.46,.19,.59,$,t,3,-1.81);for(let t of[-1.57,-1.91])n.box(.08,.47,.14,Cc,e*2.48,1.9,t);n.cylinder(.48,.48,.73,$,t,Oc,kc,0,0,Math.PI/2),n.cylinder(.35,.35,.13,yc,e*2.46,Oc,kc,0,0,Math.PI/2),n.cylinder(.22,.22,.11,bc,e*2.52,Oc,kc,0,0,Math.PI/2)}let r=-1.87;n.box(2.42,1.23,1.31,bc,0,1.33,r),n.box(2.16,.83,.14,hc,0,1.38,-1.19);for(let e of[1.18,1.42,1.66])n.box(1.33,.115,.16,$,0,e,-1.16);n.cylinder(.91,.97,.45,$,0,2.12,r),n.cylinder(.84,.93,.12,yc,0,2.39,r),n.cylinder(.88,.9,.16,$,0,3.53,r),n.cylinder(.66,.74,.19,hc,0,3.7,r),n.box(.93,.38,.55,$,0,3.8,r),n.box(.58,.14,.59,Cc,0,3.83,r),n.box(.5,.07,.29,yc,0,4.01,r);for(let e of[-1,1]){let t=new re([[.4,3.82],[.96,3.82],[1.29,3.6],[1.35,3.26],[1.35,1.62]].map(([t,n])=>new d(t*e,n,r)));n.add(new x(t,16,.146,10,!1),yc),n.box(.41,.7,.58,$,e*1.35,1.85,r);for(let t of[2.28,3.04])n.cylinder(.196,.196,.16,hc,e*1.35,t,r);n.cylinder(.18,.18,.13,mc,e*.59,3.82,r,0,0,Math.PI/2),n.box(.095,1.11,.15,yc,e*.72,2.94,-1.53)}for(let e of Rc){let t=Math.atan2(e.dx,e.dz),r=(r,i,a,o,s,c,l,u=0)=>{let f=new d(s,c,l).applyAxisAngle(new d(0,1,0),t);n.box(r,i,a,o,e.x+f.x,Dc+f.y,e.z+f.z,0,t,u)};r(.72,.61,.41,mc,0,0,-.106),r(.59,.43,.12,$,0,0,.112),r(.42,.33,.06,bc,0,0,.174),r(.24,.041,.19,wc,0,.287,-.045),r(.21,.065,.027,wc,0,0,.192)}n.box(.94,.09,.26,$,0,.62,2.38),n.finish();let i=new R(new y(.8,.8,1.04,24),Cc);i.position.set(0,2.95,r),i.receiveShadow=!0,e.add(i);let a=[-1,1].map(t=>{let n=new g;n.name=`Dockrunner cradle arm`,n.position.set(t*2.08,Oc,kc),e.add(n);let r=Bc(n);r.box(.72,2.17,.73,_c,0,.86,.48,.49),r.box(.77,1.7,.69,gc,0,1.11,.6,.49),r.box(.81,.68,.78,gc,0,1.78,.98,.46),r.cylinder(.27,.27,.87,$,0,1.78,.98,0,0,Math.PI/2),r.cylinder(.17,.17,.9,hc,0,1.78,.98,0,0,Math.PI/2),r.finish();let i=new g;i.name=`Dockrunner sliding sleeve`,e.add(i);let a=Bc(i);a.box(.62,.42,1,_c,0,-.054,.5),a.box(.71,.46,.88,gc,0,.072,.44),a.box(.19,.035,.23,_c,0,.306,.23),a.box(.105,.04,.16,$,0,.315,.23);for(let e of[.61,.71])a.box(.51,.04,.049,mc,0,.31,e);return a.finish(),{arm:n,sleeve:i}}),o=Bc(t);o.add(Vc([{z:-1.3,w:.95,bottom:.83,top:1.91},{z:-1.18,w:1.32,bottom:.65,top:2.17},{z:-.44,w:1.44,bottom:.65,top:2.32},{z:.33,w:1.43,bottom:.67,top:2.18},{z:1.05,w:1.23,bottom:.7,top:1.67},{z:1.75,w:.97,bottom:.81,top:1.35},{z:1.9,w:.66,bottom:.91,top:1.25}]),mc),o.add(Vc([{z:-.36,w:1.12,bottom:1.96,top:2.315},{z:.4,w:1.13,bottom:1.83,top:2.232},{z:1.025,w:.95,bottom:1.565,top:1.84},{z:1.155,w:.825,bottom:1.49,top:1.64}]),xc),o.box(.105,.026,.68,Sc,-.42,2.11,.58,.575),o.add(Vc([{z:-1.28,w:.85,bottom:1.75,top:2.005},{z:-.89,w:1.026,bottom:1.97,top:2.371},{z:-.33,w:.95,bottom:2.04,top:2.414},{z:.29,w:.81,bottom:1.97,top:2.286}]),vc);for(let e of[-1,1]){let t=e*1.16;o.box(.31,.28,1.95,vc,t,1.2,.03,.105,e*.155),o.box(.24,.56,.87,vc,e*1.38,1.34,-.67,0,e*.09),o.box(.05,.2,.55,bc,e*1.515,1.37,-.67,0,e*.09),o.box(.77,.54,.49,bc,e*.392,1.1,1.79,.035,-e*.11),o.box(.29,.4,.87,vc,e*1.22,1.27,.64,.22,-e*.22),o.box(.46,.046,.16,mc,e*.34,2.387,-.22,.1)}o.box(.73,.18,1.02,$,0,.59,.53),o.box(1.37,.44,.28,bc,0,1.09,1.82),o.finish();let s=[-1,1].map((e,n)=>{let r=new g;r.name=Nc+n,r.position.set(e*.78,.61,-.3),t.add(r);let i=Bc(r);return i.cylinder(.38,.47,.22,$,0,-.015),i.cylinder(.45,.43,.35,hc,0,-.23),i.cylinder(.465,.48,.12,vc,0,-.43),i.cylinder(.337,.335,.043,Cc,0,-.509),i.cylinder(.215,.215,.047,bc,0,-.524),i.finish(),r}),c=e=>{let n=Pc(e);t.position.set(0,n.height,n.travel),t.rotation.x=n.pitch;for(let{arm:e,sleeve:t}of a){e.rotation.x=n.arm;let r=Math.cos(n.arm),i=Math.sin(n.arm);t.position.set(e.position.x,Oc+1.78*r-.98*i,kc+1.78*i+.98*r);let a=t.position.y-1.1,o=2.1-t.position.z;t.rotation.x=Math.atan2(a,o),t.scale.z=Math.hypot(a,o)}s.forEach((t,n)=>Fc(t,n,e))},l=new S(new A(.23,.042,.17),new ne({color:0xffffff}),3);l.name=`Dockrunner dispatch gauge`;let u=new j,f=new M(`#aaffde`),p=new M(`#274655`);for(let e=0;e<3;e++)l.setMatrixAt(e,u.makeTranslation((e-1)*.28,.683,2.38));l.visible=!1,e.add(l);let m=-1;function h(e,t){if(l.visible=!!e,!e)return;let n=t?3:Math.min(3,Math.floor(e.progress*3+1e-6));if(n!==m){m=n;for(let e=0;e<3;e++)l.setColorAt(e,e<n?f:p);l.instanceColor.needsUpdate=!0}}return c(0),{lamp:i,pose:c,setLaunch:h}}function Uc(t=!1){let{w:n,d:r}=Te,{smoothstep:i}=e,a=[],o=[],s=[],c=Math.PI*2,l=[[0,0,0,0],[.29,.69,.01,.07],[.47,1,.035,.165],[.62,.96,.13,.26],[.72,1,.3,.41],[.83,1,.56,.64],[.9,1,.84,.83],[1,1,1.15,1],[1.12,1,2.9,1.5]];function u(e,n,r,a){let o=e+r*1.6,c=n+a*1.6,u=.61*Math.sin(.31*o-.19*c)+.43*Math.sin(.12*o+.46*c),f=.29*Math.cos(.82*o+.67*c)+.19*Math.sin(1.47*o-1.11*c),p=1-.5*(1-i(n,0,3))*(1-i(Math.abs(e-9),5,12)),m=i(a,0,1),h=Math.cos(.27*o-.39*c)+.36*Math.sin(.67*o+.81*c),g=(2.71+u+f)*p+m*(1.71+.56*h),_=.91*i(e,66,70),v=m*Math.min(.28*g,1.34+.42*h+.23*f),y=1.05+_+v,b=l.map(([i,s,l],u)=>{let p=Math.sin(u*1.14+.42*o-.37*c)*.039+Math.sin(.78*u)*h*.051,m=i+Math.min(i,.8)*(p+.04*f),b=l+Math.min(l,.42)*(.16*Math.sin(.41*o+.45*c+u*.83)+.18*f)+.12*Math.sin(Math.min(1,l)*Math.PI)*h;return new d(e+r*g*m,t&&u===0?0:_+v*s-y*b,n+a*g*m)});s.push(b)}let f=[[0,0],[n,0],[n,r],[0,r]];for(let e=0;e<4;e++){let[t,n]=f[e],[r,i]=f[(e+1)%4],a=Math.round(Math.hypot(r-t,i-n)/1.12),o=c*(e-1)/4;for(let e=0;e<a;e++)u(t+(r-t)*e/a,n+(i-n)*e/a,Math.cos(o),Math.sin(o));for(let e=0;e<7;e++){let t=o+c*e/28;u(r,i,Math.cos(t),Math.sin(t))}}for(let e=0;e<s.length;e++){let n=s[e],r=s[(e+1)%s.length],i=1+.11*Math.sin(e*.47)+.095*Math.cos(e*1.22),c=(e,t)=>{a.push(e[t].x,e[t].y,e[t].z),o.push(l[t][3],i)};if(t&&!n[0].equals(r[0])){let e=n[0].x,t=n[0].z,s=r[0].x,c=r[0].z;a.push(e,-.44,t,s,-.44,c,s,0,c,e,-.44,t,s,0,c,e,0,t);for(let e=0;e<6;e++)o.push(0,i)}for(let e=0;e<l.length-1;e++)n[e].equals(r[e])||(c(n,e),c(r,e),c(r,e+1)),c(n,e),c(r,e+1),c(n,e+1)}let p=new z;p.setAttribute(`position`,new P(a,3)),p.setAttribute(`sediment`,new P(o,2)),p.computeVertexNormals();let m=p.getAttribute(`normal`);for(let e=0;e<m.count;e++)o[e*2]===0&&m.setXYZ(e,0,1,0);let h=new L({roughness:1});h.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 sediment; varying vec2 bed; varying vec3 stone;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
stone=position; bed=sediment;`),e.fragmentShader=`varying vec2 bed; varying vec3 stone;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec2 q=stone.xz+stone.y*vec2(.72,.49);
      float grit=fract(52.982*fract(dot(floor(q*21.),vec2(.06711,.005837))))-.5;
      float fold=sin(.22*stone.x+.4*stone.z);
      float drift=.23*fold+.126*cos(.52*q.x-.49*q.y)+.017*grit;
      // Let the fossil seam ebb into and out of the gold, crossing the facets
      // rather than painting one stripe per quad. A damp tide mark follows y.
      float layer=bed.x+drift*smoothstep(.0,.24,bed.x);
      float aa=min(.062,max(.012,.43*fwidth(layer)));
      float width=.25+.11*sin(.3*stone.x-.43*stone.z);
      float shell=smoothstep(.159-aa,.18+aa,layer)-smoothstep(width-aa,width+.02+aa,layer);
      vec3 hue=mix(vec3(1.,.616,.295),vec3(1.,.295,.114),smoothstep(.13,.41,layer));
      hue=mix(hue,vec3(1.,.762,.40),max(.0,shell)*.91);
      hue=mix(hue,vec3(.81,.184,.078),smoothstep(.58-aa,.63+aa,layer));
      float wet=1.-smoothstep(-1.06,.08,stone.y+.33*drift+.04*grit);
      hue=mix(hue,vec3(.41,.172,.181),wet*.76);
      diffuseColor.rgb=hue*(mix(1.,bed.y,smoothstep(.01,.21,bed.x))+.055*grit);
    `).replace(`#include <opaque_fragment>`,`
      outgoingLight+=diffuseColor.rgb*vec3(.198,.138,.101)*smoothstep(.0,.12,bed.x)
        +vec3(.034,.083,.117)*wet;
      #include <opaque_fragment>
    `)};let g=new R(p,h);return g.name=`Tidecut shoreline`,g.receiveShadow=!0,g}function Wc(t){let n=B.cols*12,i=B.rows*12,a=new Float32Array(n*i),o=new Uint8Array(n*i*4);for(let e=0;e<i;++e)for(let r=0;r<n;++r)a[e*n+r]=t((r+.5)*2/12,(e+.5)*2/12);let s=79834,c=[1,2,4,8,14],l=()=>(s=Math.imul(1664525,s)+0x3c6ef35f>>>0)>>>24;for(let e=0;e<i;++e)for(let t=0;t<n;++t){let r=e*n+t,s=a[r],u=0,d=0;for(let o of c){let c=t>=o?a[r-o]:-1,l=e>=o?a[r-o*n]:-1,f=t+o<n?a[r+o]:-1,p=e+o<i?a[r+o*n]:-1;o<=4&&s-Math.min(c,l,f,p)>.55&&(u+=o===1?142:o===2?80:33);let m=Math.max(c,l,f,p)-s;m>Math.max(.45,o*.06)&&(d+=Math.min(1,m*.65)*(o<4?72:37))}o[r*4]=u,o[r*4+1]=Math.min(255,d),o[r*4+2]=l(),o[r*4+3]=128}let u=(t,r,a,s,c)=>{let l=Math.max(0,Math.floor(6*(t-a))),u=Math.min(n,6*(t+a)),d=Math.max(0,Math.floor(6*(r-a))),f=Math.min(i,6*(r+a)),p=Math.cos(s),m=Math.sin(s);for(let i=d;i<f;i++)for(let s=l;s<u;s++){let l=((s+.5)/6-t)/a,u=((i+.5)/6-r)/a,d=l*p+u*m,f=u*p-l*m+.11*d*d,h=1-e.smoothstep(d*d+f*f*6.4,.15,1),g=(i*n+s)*4+3;o[g]=Math.round(e.clamp(o[g]+c*h,0,255))}};for(let[e,t,n,r,i]of[[10,11,6.6,-.42,-1],[32,15,5.6,-.47,1],[9,32,8.7,-.29,1],[30,35,7,.28,-1],[46,24,7,-.93,-1],[20,45,7,-.48,-1],[35,52,5,-.51,1],[4,53,4,-.14,-1],[85,11,4,.34,1],[72,53,6,-.51,-1],[90,50,5,.36,1]])u(e,t,n,r,i*103),u(e+n*.36,t+n*.39,n*.52,r-.13,i*82);let d=new r(o,n,i);return d.generateMipmaps=!0,d.minFilter=D,d.magFilter=T,d.needsUpdate=!0,d}var Gc=`
  vec2 lawnUV = p/vec2(${B.cols}.0, ${B.rows}.0);
  vec4 blade = texture2D(finishMask, lawnUV);
  float felt = blade.b-.5;
  float tuft = texture2D(finishMask, lawnUV*.26+.27).b-.5;
  float dapple = texture2D(finishMask, lawnUV*.057+.45).b-.5;
  float meadow = sin(.23*p.x+.47*p.y)+.65*cos(.41*p.x-.15*p.y);
  float sun = meadow*.013 + .034*dapple + .046*tuft + felt*.108;
  float ambient = blade.g*(.38 + tuft*.08);
  float roll = blade.r*(.81 + felt*.28);
  if (here.y > .01) {
    vec3 clip = mix(vec3(.563,.872,.034), vec3(.425,.768,.026), here.y/4.);
    clip += vec3(.018,.014,.002)*cos(.22*p.x+.12*p.y);
    clip += (blade.a-.502)*vec3(.087,.077,.003);
    diffuseColor.rgb = clip*(1.+sun)+vec3(.243,.147,.031)*roll;
  } else if (here.y < -.1) {
    // Negative-tier stamps are inset, unbuildable tidal pools, not sand.
    float glint = smoothstep(.83,1.,sin(p.y*8.+sin(2.4*p.x)+.31*cos(4.2*p.y)));
    float foam = smoothstep(.37,.84,blade.g+.09*felt);
    vec3 tide = mix(vec3(.006,.50,.61),vec3(.039,.82,.78),blade.g);
    diffuseColor.rgb = mix(tide*(1.+sun)+vec3(.029,.073,.072)*glint,vec3(.82,1.,.989),foam*.88);
    ambient = 0.;
  } else {
    diffuseColor.rgb = vec3(1.,.616,.295)*(1.+sun+.041*tuft);
  }
  diffuseColor.rgb *= 1.-ambient*vec3(1.05,.87,.54);
`;function Kc(e){let t=new L({vertexColors:!0,roughness:.94,side:2});return t.customProgramCacheKey=()=>e?`tidecut-lane`:`tidecut-deck`,t.onBeforeCompile=t=>{t.vertexShader=`varying vec3 cut; varying float lane;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>\ncut = position; lane = ${e?`abs(normal.y)`:`0.0`};`),t.fragmentShader=`varying vec3 cut; varying float lane;
`+t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float cutAxis = cut.x + cut.z*.82;
      float grain = fract(52.982*fract(dot(floor((cut.xz+cut.y)*24.),vec2(.06711,.005837))));
      float dust = (grain-.5)*.064;
      if (lane>.5) {
        diffuseColor.rgb*= vec3(1.28,1.14,1.1)*(1.+dust);
      } else if (diffuseColor.g > diffuseColor.r) {
        diffuseColor.rgb=vec3(.196,.413,.023)*(1.+2.*dust);
      } else if (abs(diffuseColor.r-.30054)<.002 && diffuseColor.g<.11) {
        diffuseColor.rgb=vec3(.48,.169,.052)*(1.+dust);
      } else {
        float s = cut.y+.075*sin(.89*cutAxis+.8*cut.y)+.058*sin(.31*cutAxis-.6*cut.y)+.014*sin(3.12*cutAxis+cut.y);
        float b = fract(.67*s+.31);
        float e = min(.08, .5*fwidth(s));
        vec3 hue = vec3(.86,.202,.084);
        hue=mix(hue,vec3(1.,.378,.135),smoothstep(.185-e,.23+e,b));
        hue=mix(hue,vec3(1.,.624,.283),smoothstep(.505-e,.54+e,b));
        hue=mix(hue,vec3(1.,.471,.178),smoothstep(.69-e,.73+e,b));
        hue=mix(hue,vec3(.86,.202,.084),smoothstep(.94-e,.99+e,b));
        diffuseColor.rgb=hue*(1.+dust+.024*sin(s*36.));
      }
    `).replace(`#include <opaque_fragment>`,`
      // Sunlit sandstone bounces warm light into its own carved sides.
      if (lane < .5) outgoingLight += diffuseColor.rgb*vec3(.32,.259,.215);
      #include <opaque_fragment>
    `)},t}var qc;function Jc(){return qc??=Yc(Ee)}function Yc(e){return{key:`tidecut-turf-v1`,mask:Wc(e),paint:Gc,walls:Kc(!1),road:Kc(!0)}}function Xc(e){vt(e,-4.13,-.2,2.92,.91,1.36),vt(e,-3.76,.71,2.25,1.06,1.07),vt(e,-3.87,1.77,2.57,.56,1.25);let t=(e,t)=>[1.71-t*Math.cos(e),2.33+t*Math.sin(e)];for(let n=0;n<9;n++){let r=n*.205,i=r+.205;dt(e,[t(r,5.38),t(r,3.28),t(i,3.28),t(i,5.38)],1.04)}dt(e,[t(1.845,5.38),t(1.845,3.28),t(1.97,3.28),t(2.07,4.2),t(2.01,5.26)],1.03,0xcb7162),it(e,e=>t(.62+1.26*e,5.37),35,1.24),at(e,2.52,7.94,1.18,1.45),at(e,2.91,7.61,-1.13,.93),at(e,-1.69,6.63,1.2,.58),pt(e,.96,.44,.85,.55,.81),pt(e,-.24,.12,.58,.69,.65),nt(e,-.62,.68,.68)}function Zc(e){vt(e,-1.58,-.21,3.16,.86,1.34),dt(e,[[-1.42,.65],[1.42,.65],[1.21,1.56],[-1.21,1.56]],1.18),vt(e,-1.43,1.56,2.86,.36,1.26);for(let t of[-1.22,.59])vt(e,t,1.92,.63,.82,.93),vt(e,t,2.74,.63,.85,.91);dt(e,[[-1.25,3.59],[1.25,3.59],[1.57,4.11],[-1.57,4.11]],1.15,0xe59a6b),vt(e,-1.68,4.11,3.36,.44,1.34),it(e,e=>[3.39*e-1.7,4.52+.08*e],16,1.44),at(e,-.99,4.73,1.41,.83),at(e,1.3,4.77,-1.33,.71),pt(e,1.44,.98,.58,.53,.58),nt(e,1.35,1.56,.64)}function Qc(e){for(let[t,n,r,i]of[[-.4,.94,1.06,[-4.18,-1.89,.13,2.38,4.09]],[.54,.82,.97,[-4.09,-2.61,-.87,1.28,3.04]],[1.36,.77,.94,[-4.04,-1.8,.14,1.87]],[2.13,.61,1.06,[-4.17,-2.33,-.41]]])for(let a=1;a<i.length;a++)vt(e,i[a-1],t,i[a]-i[a-1],n,r);it(e,e=>[-4.17+3.75*e,2.73-.12*e],19,1.2),at(e,-1.23,2.86,1.17,.77),at(e,-3.39,2.95,-1.11,1.13),pt(e,3.19,.97,.74,.92,.72),pt(e,4.13,.32,.67,.68,.91),nt(e,2.72,1.29,.79),_t(e,2.71,1.44,.68,!0)}function $c(e){dt(e,[[-1.86,-.38],[.65,-.28],[.28,.47],[-2.1,.71]],1.37,8934241),dt(e,[[.65,-.28],[1.87,-.23],[2.12,.32],[.28,.47]],1.42,0xab625e),dt(e,[[-2.19,.7],[-.65,.53],[-.34,1.21],[-2.04,1.32]],1.55,0xd58464),dt(e,[[-.65,.53],[2.09,.31],[2.36,.88],[-.34,1.21]],1.58,0xcc6c5a),dt(e,[[-2.13,1.32],[2.39,.86],[2.2,1.29],[1.52,1.48],[-2.29,1.87]],1.62,0xf5ab77),it(e,e=>[-2.26+4.49*e,1.85-.52*e],21,1.73),at(e,-1.76,1.97,1.66,.72),at(e,1.32,1.57,-1.68,.64),pt(e,1.74,1.68,.68,.43,.58),nt(e,1.04,1.68,.63)}function el(e,t,n){let r=[];for(let[i,[a,o,s]]of n.entries()){let c=[];for(let n=0;n<16;n++){let r=n*ot/16;c.push(e.vertex(t+Math.cos(r)*o,a,Math.sin(r)*o,s,1-.16*Math.cos(2*r)))}i?e.band(r,c):e.cap(c,e.vertex(t,a,0,s)),i===n.length-1&&e.cap(c,e.vertex(t,a,0,s),!0),r=c}}function tl(e){pt(e,-.33,0,.78,.82,.77),pt(e,.61,.12,.58,.52,.57),pt(e,.12,.56,.42,.39,.45),st(e,[[-.48,.21,.03,.19],[-.41,1.67,.02,.14],[-.54,2.68,0,.15],[-.34,3.23,0,.1]],9),st(e,[[-.91,2.52,0,.13],[.03,2.74,0,.11],[.88,2.68,0,.09],[1.15,2.85,0,.058]],7),st(e,[[-.49,1.82,.02,.087],[.04,2.41,0,.081],[.31,2.72,0,.062]],6),e.grain=`satin`,el(e,.68,[[1.27,.05,0xdc7044],[1.38,.13,0xff9632],[1.57,.04,0x9c5c37],[1.71,.04,5451835],[1.57,.38,7683635],[1.51,.44,0xffbd3d],[1.6,.45,0xffda73],[1.71,.35,0xd17927],[2.18,.27,0xffc241],[2.26,.09,0xffdb74],[2.68,.044,8931883]]),el(e,.68,[[2.04,.42,1394521],[2.1,.44,2192238],[2.29,.21,4103307],[2.32,.08,0xffc241]]),dt(e,[[-1.63,2.31],[-1.05,2.58],[-.59,2.86],[-.56,3.14],[-1.15,2.99],[-1.84,2.89],[-1.38,2.66]],.11,0xd74732),e.grain=`leaves`,nt(e,-.69,.55,.72),_t(e,-.71,.59,.78,!1),_t(e,-.95,.43,.58,!0)}function nl(e,t){e.grain=`stone`;let n=t?1.37:1.04,r=t?.89:1.04,i=[[-.7,-1],[.58,-1],[1,-.58],[1,.52],[.61,1],[-.65,1],[-1,.54],[-1,-.55]],a=[0xab625e,0xd58464,0xe29260,0xe59a6b],o=[[-.85,.61],[-.51,1.04],[.18,.98],[.52,.68]],s;for(let c=0;c<o.length;c++){let[l,u]=o[c],d=i.map(([i,o],s)=>{let d=.94+.085*Math.sin(1.37*s+(t?.9:1.7));return e.vertex(n*i*u*d+.14*l,l+.12*i-.055*o,r*o*u*d-.065*l,a[c],.91+.14*(1+Math.cos(s*.79))*.5)});s&&e.band(s,d),s=d}e.cap(s,e.vertex(.15,.55,-.11,0xf5ab77),!0),e.grain=`leaves`}function rl(e,t,n=!1){let r=new mt(n);switch(e){case`aqueduct`:gt(r);break;case`arch`:rt(r);break;case`tree`:ct(r,!!(t&1));break;case`rock`:ht(r);break;case`mesa-stone`:nl(r,!!(t&1));break;case`bush`:ft(r,!!(t&1));break;case`crescent`:Xc(r);break;case`column`:Zc(r);break;case`seawall`:Qc(r);break;case`turf`:$c(r);break;case`buoy`:tl(r);break;default:return null}return r.finish((n?`Orchard Jade `:`Whistlepine `)+e)}var il=new WeakMap;function al(t,n=!1,r=Je()){let i=new g;i.name=n?`Orchard Jade grove`:`Whistlepine grove`;let a=new Map;for(let e of r){let t=e.kind+`:`+yt(e);a.has(t)||a.set(t,[]),a.get(t).push(e)}let o=[];for(let r of a.values()){let a=rl(r[0].kind,yt(r[0]),n),s=new S(a.geometry,a.material,r.length);s.name=a.name,s.receiveShadow=s.castShadow=!0,s.raycast=()=>{};let c=a.geometry.boundingBox,l=r.map((n,r)=>{let{at:[i,a],lift:o,yaw:l,scale:u}=n,f=i*2,p=a*2,m=e.degToRad(l),h=new j().makeRotationY(m).scale(new d(u,u,u)).setPosition(f,t(f,p)+o*2,p);s.setMatrixAt(r,h);let g=c.getCenter(new d).applyMatrix4(h),_=c.getSize(new d).multiplyScalar(u*.5),v=Math.cos(m),y=Math.sin(m),b=Math.abs(v)+Math.abs(y)+.1;return{prop:n,matrix:h,x:g.x,z:g.z,cos:v,sin:y,halfX:_.x+b,halfZ:_.z+b,visible:!0}});s.computeBoundingSphere(),i.add(s),o.push({mesh:s,pieces:l})}return il.set(i,o),i}function ol(e,t,n){let r=il.get(e);if(!r)return;let i=!1;for(let{mesh:e,pieces:n}of r){let r=!1;for(let e of n){let n=!0;for(let r of t){if(r.motion?.phase===`jump`)continue;let t=r.x-e.x,i=r.z-e.z;if(Math.abs(e.cos*t-e.sin*i)<=e.halfX&&Math.abs(e.sin*t+e.cos*i)<=e.halfZ){n=!1;break}}e.visible!==n&&(e.visible=n,r=!0)}if(r){i=!0,e.count=0;for(let t of n)t.visible&&e.setMatrixAt(e.count++,t.matrix);e.instanceMatrix.needsUpdate=!0}}if(i&&n){let e=[];for(let{pieces:t}of r)for(let n of t)n.visible&&e.push(n.prop);n(e)}}var sl=new Map,cl=new WeakMap;function ll(t,n,r=2,i=!1,a=!1){let o=(i?a?`jade:`:`pine:`:``)+t.kind+`:`+yt(t),s=sl.get(o);if(!s){let e=i?rl(t.kind,yt(t),a):null;if(!e){let n=new tt;xt(n,t),e=n.finish(t.kind)}s={mesh:e,refs:0},sl.set(o,s)}let c=new g,l=s.mesh.clone();return l.material=s.mesh.material.clone(),c.name=(i?a?`Orchard Jade `:`Whistlepine `:`Tidecut `)+t.kind,c.userData.studioPropId=t.id,l.userData.studioPropId=t.id,c.position.set(t.at[0]*r,n+t.lift*r,t.at[1]*r),c.rotation.y=e.degToRad(t.yaw),c.scale.setScalar(t.scale*r/2),c.add(l),s.refs++,cl.set(c,{template:s,material:l.material}),c}function ul(e){let t=cl.get(e);t&&(cl.delete(e),t.material.dispose(),--t.template.refs===0&&t.template.mesh.geometry.dispose())}export{Nn as $,za as A,dr as B,hs as C,Wo as D,qo as E,Er as F,ir as G,hr as H,Ir as I,An as J,Kn as K,Sr as L,da as M,Ki as N,Go as O,Lr as P,Sn as Q,yr as R,Fs as S,ms as T,Un as U,gr as V,or as W,Mn as X,Rn as Y,Fn as Z,uc as _,Yc as a,sn as at,Ps as b,Nc as c,Yt as ct,Hc as d,St as dt,Pn as et,Tc as f,dc as g,Fc as h,al as i,Zt as it,ka as j,so as k,Rc as l,Vt as lt,Pc as m,ul as n,$t as nt,Jc as o,rn as ot,zc as p,ar as q,ol as r,Qt as rt,Uc as s,Wt as st,ll as t,en as tt,Ec as u,Tt as ut,Is as v,Ms as w,Ns as x,Z as y,wr as z};